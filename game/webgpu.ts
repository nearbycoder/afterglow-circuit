import {on,bloomPass,lightPass,mirrorPass,smoothPass} from './effects';
import sceneCode from '../shaders/scene.wgsl';
import postCode from '../shaders/print.wgsl';
import mipCode from '../shaders/mip.wgsl';
import {distant,type Mesh,type Queue,type Renderer} from './mesh';
const stride=80;
export async function webgpu(canvas:HTMLCanvasElement,meshes:Mesh[],sheets:HTMLCanvasElement[],force=false):Promise<Renderer|undefined>{
 if(!navigator.gpu)return;
 const adapter=await navigator.gpu.requestAdapter({powerPreference:'high-performance'});
 if(!adapter||(!force&&adapter.info?.isFallbackAdapter))return;
 const gpu=await adapter.requestDevice({label:'Prism Bay'});
 const format=navigator.gpu.getPreferredCanvasFormat();
 gpu.pushErrorScope('validation');
 const uniform=gpu.createBuffer({label:'Camera',size:56*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
 const shader=gpu.createShaderModule({label:'City ink',code:sceneCode});
 const post=gpu.createShaderModule({label:'Halftone edges',code:postCode});
 const mips=gpu.createShaderModule({label:'Paper mipmaps',code:mipCode});
 const buffer=(src:Uint16Array|Float32Array,usage:number)=>{
  const b=gpu.createBuffer({size:Math.ceil(src.byteLength/4)*4,usage,mappedAtCreation:true});
  new Uint8Array(b.getMappedRange()).set(new Uint8Array(src.buffer,src.byteOffset,src.byteLength));
  b.unmap();return b;
 };
 const geo=meshes.map(mesh=>({
  vertex:buffer(mesh.vertices,GPUBufferUsage.VERTEX),
  indices:buffer(mesh.indices,GPUBufferUsage.INDEX),
  count:mesh.count,low:mesh.low,offset:0,small:false
 }));
 const attributes:GPUVertexBufferLayout[]=[
  {arrayStride:32,stepMode:'vertex',attributes:[
    {shaderLocation:0,offset:0,format:'float32x3'},
    {shaderLocation:1,offset:12,format:'float32x3'},
    {shaderLocation:2,offset:24,format:'float32x2'}]},
  {arrayStride:80,stepMode:'instance',attributes:Array.from({length:5},(_,i)=>({shaderLocation:3+i,offset:i*16,format:'float32x4' as const}))}
 ];
 const depth:GPUDepthStencilState={format:'depth24plus',depthWriteEnabled:true,depthCompare:'less-equal'};
 const common=gpu.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:'uniform'}}]});
 const paint=gpu.createBindGroupLayout({entries:[
  {binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:'float',viewDimension:'2d-array'}},
  {binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:'filtering'}},
  {binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:'depth'}},
  {binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:'comparison'}},
  {binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:'float'}},
  {binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:'filtering'}}
 ]});
 const quadPipeline=(entryPoint:string)=>gpu.createRenderPipelineAsync({
  label:entryPoint,layout:'auto',vertex:{module:post,entryPoint:'screenVertex'},
  fragment:{module:post,entryPoint,targets:[{format:'rgba8unorm'}]}
 });
 const setup=await Promise.all([
  gpu.createRenderPipelineAsync({
   label:'Sun',layout:gpu.createPipelineLayout({bindGroupLayouts:[common]}),
   vertex:{module:shader,entryPoint:'shadowVertex',buffers:attributes},
   depthStencil:{...depth,depthBias:2,depthBiasSlopeScale:1.1}
  }),
  gpu.createRenderPipelineAsync({
   label:'Ink',layout:gpu.createPipelineLayout({bindGroupLayouts:[common,paint]}),
   vertex:{module:shader,entryPoint:'meshVertex',buffers:attributes},
   fragment:{module:shader,entryPoint:'meshColor',targets:[{format:'rgba8unorm'}]},depthStencil:depth
  }),
  gpu.createRenderPipelineAsync({
   label:'Outline',layout:'auto',vertex:{module:post,entryPoint:'screenVertex'},
   fragment:{module:post,entryPoint:'printColor',targets:[{format}]}
  }),
  gpu.createComputePipelineAsync({layout:'auto',compute:{module:mips,entryPoint:'reduce'}}),
  gpu.createRenderPipelineAsync({
   label:'Planar reflection',layout:gpu.createPipelineLayout({bindGroupLayouts:[common,paint]}),
   vertex:{module:shader,entryPoint:'mirrorVertex',buffers:attributes},
   fragment:{module:shader,entryPoint:'mirrorColor',targets:[{format:'rgba8unorm'}]},depthStencil:depth
  }),
  quadPipeline('ambientColor'),quadPipeline('glowColor'),quadPipeline('blurX'),quadPipeline('blurY'),
  gpu.createRenderPipelineAsync({
   label:'Subpixel coverage',layout:'auto',vertex:{module:post,entryPoint:'screenVertex'},
   fragment:{module:post,entryPoint:'edgeColor',targets:[{format}]}
  })
 ]).catch(async e=>{
  const info=await Promise.all([shader,post,mips].map(sh=>sh.getCompilationInfo()));
  const details=info.flatMap(a=>a.messages.map(m=>m.lineNum+':'+m.linePos+' '+m.message));
  gpu.destroy();throw Error(details.join('\n')||e.message);
 });
 const [sun,ink,screen,mipmap,mirror,ambient,glow,across,down,edges]=setup;
 const group=(layout:GPUBindGroupLayout,...resources:GPUBindingResource[])=>gpu.createBindGroup({layout,entries:resources.map((resource,binding)=>({binding,resource}))});
 const camera=group(common,{buffer:uniform});
 const textureUse=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT;
 const prints=gpu.createTexture({label:'Paper',size:[256,256,sheets.length],mipLevelCount:9,format:'rgba8unorm',usage:textureUse|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING});
 const texture=prints.createView({dimension:'2d-array',usage:GPUTextureUsage.TEXTURE_BINDING});
 const smooth=gpu.createSampler({minFilter:'linear',magFilter:'linear',mipmapFilter:'linear',maxAnisotropy:8,addressModeU:'repeat',addressModeV:'repeat'});
 const shadowSampler=gpu.createSampler({compare:'less-equal',magFilter:'linear',minFilter:'linear'});
 const upload=(i:number,sheet:HTMLCanvasElement)=>{
  const pixels=sheet.getContext('2d',{willReadFrequently:true})!.getImageData(0,0,256,256).data;
  gpu.queue.writeTexture({texture:prints,origin:[0,0,i]},pixels as Uint8ClampedArray<ArrayBuffer>,{bytesPerRow:1024},[256,256,1]);
 };
 const reduce=(start:number,count:number)=>{
  const encoder=gpu.createCommandEncoder();
  const pass=encoder.beginComputePass();pass.setPipeline(mipmap);
  const view=(mip:number,usage:number)=>prints.createView({dimension:'2d-array',baseMipLevel:mip,mipLevelCount:1,baseArrayLayer:start,arrayLayerCount:count,usage});
  for(let level=1;level<=8;level++){
   pass.setBindGroup(0,group(mipmap.getBindGroupLayout(0),view(level-1,GPUTextureUsage.TEXTURE_BINDING),view(level,GPUTextureUsage.STORAGE_BINDING)));
   const blocks=Math.ceil((256>>level)/8);
   pass.dispatchWorkgroups(blocks,blocks,count);
  }
  pass.end();gpu.queue.submit([encoder.finish()]);
 };
 sheets.forEach((s,i)=>upload(i,s));reduce(0,sheets.length);
 const error=await gpu.popErrorScope();
 if(error){gpu.destroy();throw Error(error.message)}
 // Wait until pipelines and texture formats validate before claiming the canvas.
 const ctx=canvas.getContext('webgpu');
 if(!ctx){gpu.destroy();return}
 ctx.configure({device:gpu,format,alphaMode:'opaque'});
 let closed=false;
 gpu.lost.then(reason=>{if(!closed&&reason.reason!=='destroyed')canvas.dispatchEvent(new Event('graphics-lost'))});
 type Target={color?:GPUTexture,z?:GPUTexture,view:GPUTextureView,depth?:GPUTextureView};
 const make=(w:number,h:number,format:GPUTextureFormat)=>gpu.createTexture({size:[w,h],format,usage:textureUse});
 const scaled=(w:number,h:number,d:number,z=false):Target=>{
  const width=Math.ceil(w/d),height=Math.ceil(h/d);
  const color=make(width,height,'rgba8unorm'),depth=z?make(width,height,'depth24plus'):undefined;
  return {color,z:depth,view:color.createView(),depth:depth?.createView()};
 };
 let shadow:GPUTexture,shadowView:GPUTextureView;
 let finished:GPUTexture|undefined,finalView:GPUTextureView,edgeGroup:GPUBindGroup;
 let image:Target,bay:Target,air:Target,halo:Target,ping:Target;
 const empty=scaled(1,1,1),linear=gpu.createSampler({minFilter:'linear',magFilter:'linear'});
 let materials:GPUBindGroup,water:GPUBindGroup,sky:GPUBindGroup,pages:GPUBindGroup;
 let seed:GPUBindGroup,row:GPUBindGroup,col:GPUBindGroup;
 let batches:GPUBuffer,staging=new Float32Array(0);
 let divisor=0;
 const release=(...list:Target[])=>list.forEach(t=>{t?.color?.destroy();t?.z?.destroy()});
 function passes(pipe:GPURenderPipeline,list:[number,GPUBindingResource][]){
  return gpu.createBindGroup({layout:pipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:uniform}},...list.map(([binding,resource])=>({binding,resource}))]});
 }
 function prepare(w:number,h:number,res:number,ratio:number){
  if(shadow?.width===res&&image?.color?.width===w&&image?.color?.height===h&&divisor===ratio)return;
  divisor=ratio;
  shadow?.destroy();shadow=make(res,res,'depth24plus');shadowView=shadow.createView();
  release(image,bay,air,halo,ping);
  image=scaled(w,h,1,true);bay=scaled(w,h,2,true);air=scaled(w,h,2);halo=scaled(w,h,ratio);ping=scaled(w,h,ratio);
  materials=group(paint,texture,smooth,shadowView,shadowSampler,bay.view,linear);
  water=group(paint,texture,smooth,shadowView,shadowSampler,empty.view,linear);
  sky=passes(ambient,[[2,image.depth!],[6,shadowView],[7,shadowSampler]]);
  seed=passes(glow,[[1,image.view]]);
  row=passes(across,[[5,linear],[8,halo.view]]);
  col=passes(down,[[5,linear],[8,ping.view]]);
  pages=passes(screen,[[1,image.view],[2,image.depth!],[3,air.view],[4,halo.view],[5,linear]]);
 }

 function gather(q:Queue,view:Float32Array){
  let n=0;
  for(let i=0;i<geo.length;i++){geo[i].offset=n*stride;n+=q.groups[i].n}
  if(staging.length<n*20){
   staging=new Float32Array(Math.max(n*30,32768));
   batches?.destroy();batches=gpu.createBuffer({size:staging.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});
  }
  for(let i=0;i<geo.length;i++){
   const g=q.groups[i];
   geo[i].small=distant(meshes[i],g,view);
   if(g.n)staging.set(g.data.subarray(0,g.n*20),geo[i].offset/4);
  }
  gpu.queue.writeBuffer(batches,0,staging.buffer as ArrayBuffer,0,n*stride);
 }
 function render(pass:GPURenderPassEncoder,q:Queue,shader:GPURenderPipeline){
  pass.setPipeline(shader);pass.setBindGroup(0,camera);
  if(shader!==sun)pass.setBindGroup(1,shader===mirror?water:materials);
  for(let i=0;i<geo.length;i++){
   const n=q.groups[i].n;
   if(n){
    const mesh=geo[i];
    pass.setVertexBuffer(0,mesh.vertex);pass.setVertexBuffer(1,batches,mesh.offset,n*stride);
    const low=mesh.low>0&&(shader!==ink||mesh.small);
    pass.setIndexBuffer(mesh.indices,'uint16');
    pass.drawIndexed(low?mesh.low:mesh.count,n,low?mesh.count:0);
   }
  }
  pass.end();
 }
 const depthTarget=(view:GPUTextureView):GPURenderPassDepthStencilAttachment=>({view,depthClearValue:1,depthLoadOp:'clear',depthStoreOp:'store'});
 const imageTarget=(view:GPUTextureView):GPURenderPassColorAttachment=>({view,clearValue:[0,0,0,0],loadOp:'clear',storeOp:'store'});
 return {
  name:'WebGPU',software:adapter.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(adapter.info?.description||''),
  update(layer,...tiles){
   tiles.forEach((sheet,i)=>upload(layer+i,sheet));
   if(tiles.length)reduce(layer,tiles.length);
  },
  draw(view,q){
   prepare(canvas.width,canvas.height,Math.max(1,view[46]),view[49]===4?3:4);
   gpu.queue.writeBuffer(uniform,0,view.buffer as ArrayBuffer,view.byteOffset,view.byteLength);
   gather(q,view);
   const encoder=gpu.createCommandEncoder();
   const quad=(view:GPUTextureView,pipeline:GPURenderPipeline,binds:GPUBindGroup)=>{
    const pass=encoder.beginRenderPass({colorAttachments:[imageTarget(view)]});
    pass.setPipeline(pipeline);pass.setBindGroup(0,binds);pass.draw(3);pass.end();
   };
   if(view[46]>1)render(encoder.beginRenderPass({colorAttachments:[],depthStencilAttachment:depthTarget(shadowView)}),q,sun);
   if(on(view,mirrorPass))render(encoder.beginRenderPass({colorAttachments:[imageTarget(bay.view)],depthStencilAttachment:depthTarget(bay.depth!)}),q,mirror);
   render(encoder.beginRenderPass({colorAttachments:[imageTarget(image.view)],depthStencilAttachment:depthTarget(image.depth!)}),q,ink);
   if(on(view,lightPass))quad(air.view,ambient,sky);
   if(on(view,bloomPass)){
    quad(halo.view,glow,seed);quad(ping.view,across,row);quad(halo.view,down,col);
   }
   const surface=ctx.getCurrentTexture().createView();
   if(on(view,smoothPass)){
    if(!finished||finished.width!==canvas.width||finished.height!==canvas.height){
     finished?.destroy();
     finished=make(canvas.width,canvas.height,format);
     finalView=finished.createView();
     edgeGroup=passes(edges,[[5,linear],[8,finalView]]);
    }
    quad(finalView,screen,pages);
    quad(surface,edges,edgeGroup);
   }else quad(surface,screen,pages);

   gpu.queue.submit([encoder.finish()]);
  },
  dispose(){
   closed=true;ctx.unconfigure();finished?.destroy();
   for(const m of geo){m.vertex.destroy();m.indices.destroy()}
   batches?.destroy();uniform.destroy();release(image,bay,air,halo,ping,empty);shadow?.destroy();prints.destroy();
   gpu.destroy();
  }
 };
}

