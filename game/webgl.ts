import {on,bloomPass,lightPass,mirrorPass,smoothPass} from './effects';
import { distant, type Mesh, type Queue, type Renderer } from './mesh';
import meshVertex from '../shaders/mesh.vert.glsl';
import meshFragment from '../shaders/mesh.frag.glsl';
import postVertex from '../shaders/post.vert.glsl';
import postFragment from '../shaders/post.frag.glsl';

type GL = WebGL2RenderingContext;
function program(gl: GL, vert: string, frag: string){
 const p=gl.createProgram()!;
 for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]] as const) {
  const s=gl.createShader(type)!;gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'Shader rejected');
  gl.attachShader(p,s);gl.deleteShader(s);
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'Shader link failed');
 gl.uniformBlockBinding(p,gl.getUniformBlockIndex(p,'Camera'),0);
 return p;
}

export function webgl(canvas:HTMLCanvasElement, meshes:Mesh[], sheets:HTMLCanvasElement[]):Renderer {
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
 if(!gl)throw Error('WebGL 2 could not start. Enable hardware acceleration or try another browser.');
 const opaque=program(gl,meshVertex,meshFragment);
 const depth=program(gl,meshVertex.replace('#version 300 es','#version 300 es\n#define SHADOW'),'#version 300 es\nprecision mediump float;void main(){}');
 const post=program(gl,postVertex,postFragment);
 const matrices=gl.createBuffer();
 gl.bindBuffer(gl.UNIFORM_BUFFER,matrices);
 gl.bufferData(gl.UNIFORM_BUFFER,56*4,gl.DYNAMIC_DRAW);
 gl.bindBufferBase(gl.UNIFORM_BUFFER,0,matrices);
 const geom=meshes.map(({vertices,indices})=>{
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const v=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?2:3,gl.FLOAT,false,32,i*12)}
  const instances=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,instances);
  for(let i=0;i<5;i++){
   gl.enableVertexAttribArray(3+i);gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(i+3,1);
  }
  return {vao,v,e,instances,capacity:0,small:false};
 });
 gl.bindVertexArray(null);
 const atlas=gl.createTexture();
 gl.activeTexture(gl.TEXTURE0);
 gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);
 gl.texStorage3D(gl.TEXTURE_2D_ARRAY,9,gl.RGBA8,256,256,sheets.length);
 const upload=(sheet:HTMLCanvasElement,layer:number)=>{
  gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,layer,256,256,1,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
 };
 sheets.forEach(upload);
 gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 if(aniso)gl.texParameterf(gl.TEXTURE_2D_ARRAY,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
 // WebGL regenerates every layer of an array on generateMipmap.
 // Keep one 2D staging texture for edits, and copy just its nine levels
 // to the changed slice. The original atlas stays bound on unit zero.
 const edit=gl.createTexture(),read=gl.createFramebuffer();
 gl.bindTexture(gl.TEXTURE_2D,edit);
 gl.texStorage2D(gl.TEXTURE_2D,9,gl.RGBA8,256,256);
 gl.bindTexture(gl.TEXTURE_2D,null);
 const update=(layer:number,...tiles:HTMLCanvasElement[])=>{
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);
  gl.bindTexture(gl.TEXTURE_2D,edit);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,read);
  for(const tile of tiles){
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,tile);
   gl.generateMipmap(gl.TEXTURE_2D);
   for(let mip=0;mip<=8;mip++){
    const size=256>>mip;
    gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,edit,mip);
    gl.copyTexSubImage3D(gl.TEXTURE_2D_ARRAY,mip,0,0,layer,0,0,size,size);
   }
   layer++;
  }
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
  gl.bindTexture(gl.TEXTURE_2D,null);
 };
 const variant=(src:string,name:string)=>src.replace('#version 300 es','#version 300 es\n#define '+name);
 const mirror=program(gl,variant(meshVertex,'REFLECT'),variant(meshFragment,'REFLECT'));
 const lighting=program(gl,postVertex,variant(postFragment,'AIR'));
 const glow=program(gl,postVertex,variant(postFragment,'GLOW'));
 const across=program(gl,postVertex,variant(postFragment,'CROSS'));
 const down=program(gl,postVertex,variant(postFragment,'DOWN'));
 const edges=program(gl,postVertex,variant(postFragment,'EDGES'));
 const samplers=['atlas','shadows','sceneColor','sceneDepth','bay','air','blur','halo'];
 for(const pass of [opaque,mirror,post,lighting,glow,across,down,edges]){
  gl.useProgram(pass);
  samplers.forEach((name,i)=>{const loc=gl.getUniformLocation(pass,name);if(loc!==null)gl.uniform1i(loc,i)});
 }
 function createTarget(z:boolean,color:boolean){
  return {fbo:gl!.createFramebuffer(),width:0,height:0,z:z?gl!.createTexture():null,color:color?gl!.createTexture():null};
 }
 type Target=ReturnType<typeof createTarget>;
 const map=createTarget(true,false),image=createTarget(true,true),bay=createTarget(true,true),
  air=createTarget(false,true),halo=createTarget(false,true),temp=createTarget(false,true),finish=createTarget(false,true),empty=createTarget(false,true);
 const surfaces=[map,image,bay,air,halo,temp,finish,empty];
 const bind=(id:number,tex:WebGLTexture|null)=>{
  gl.activeTexture(gl.TEXTURE0+id);gl.bindTexture(gl.TEXTURE_2D,tex);
 };
 const resize=(target:Target,w:number,h:number)=>{
  if(target.width===w&&target.height===h)return;
  target.width=w;target.height=h;
  gl.bindFramebuffer(gl.FRAMEBUFFER,target.fbo);
  for(const tex of [target.color,target.z]){
   if(!tex)continue;
   const z=tex===target.z;
   bind(9,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,z?gl.DEPTH_COMPONENT24:gl.RGBA8,w,h,0,z?gl.DEPTH_COMPONENT:gl.RGBA,z?gl.UNSIGNED_INT:gl.UNSIGNED_BYTE,null);
   const filter=target===map||!z&&target!==image?gl.LINEAR:gl.NEAREST;
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,z?gl.DEPTH_ATTACHMENT:gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
  }
  if(target===map){
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
   gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  }
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('The browser cannot allocate the lighting buffers.');
  bind(9,null);
 };
 resize(empty,1,1);
 const begin=(a:Target)=>{
  gl.bindFramebuffer(gl.FRAMEBUFFER,a.fbo);gl.viewport(0,0,a.width,a.height);
 };
 const drawMeshes=(q:Queue,aux=false)=>{
  for(let i=0;i<geom.length;i++){
   const count=q.groups[i].n;
   if(!count)continue;
   gl.bindVertexArray(geom[i].vao);
   const mesh=meshes[i],low=mesh.low>0&&(aux||geom[i].small);
   gl.drawElementsInstanced(gl.TRIANGLES,low?mesh.low:mesh.count,gl.UNSIGNED_SHORT,low?mesh.count*2:0,count);
  }
 };
 const quad=(a:Target,program:WebGLProgram)=>{
  begin(a);gl.useProgram(program);gl.drawArrays(gl.TRIANGLES,0,3);
 };
 const ext=gl.getExtension('WEBGL_debug_renderer_info');
 return {
  name:'WebGL 2',
  software:!!ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)),
  update,
  draw(view,q){
   const w=canvas.width,h=canvas.height,shadow=Math.max(view[46],1);
   const bright=on(view,bloomPass),volume=on(view,lightPass),reflect=on(view,mirrorPass);
   const smooth=on(view,smoothPass);
   if(smooth)resize(finish,w,h);
   const blurScale=view[49]===4?3:4;
   resize(map,shadow,shadow);resize(image,w,h);
   if(reflect)resize(bay,Math.ceil(w/2),Math.ceil(h/2));
   if(volume)resize(air,Math.ceil(w/2),Math.ceil(h/2));
   if(bright){resize(halo,Math.ceil(w/blurScale),Math.ceil(h/blurScale));resize(temp,halo.width,halo.height)}
   gl.bindBuffer(gl.UNIFORM_BUFFER,matrices);gl.bufferSubData(gl.UNIFORM_BUFFER,0,view);
   for(let i=0;i<geom.length;i++){
    const g=geom[i],group=q.groups[i];
    if(!group.n)continue;
    g.small=distant(meshes[i],group,view);
    gl.bindBuffer(gl.ARRAY_BUFFER,g.instances);
    if(group.data.length>g.capacity){
     g.capacity=group.data.length;
     gl.bufferData(gl.ARRAY_BUFFER,g.capacity*4,gl.DYNAMIC_DRAW);
    }
    gl.bufferSubData(gl.ARRAY_BUFFER,0,group.data,0,group.n*20);
   }
   gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
   if(shadow>1){
    begin(map);gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(depth);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.1,2);
    drawMeshes(q,true);gl.disable(gl.POLYGON_OFFSET_FILL);
   }
   bind(1,map.z);bind(4,empty.color);
   if(reflect){
    begin(bay);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(mirror);drawMeshes(q,true);
    bind(4,bay.color);
   }
   begin(image);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.useProgram(opaque);drawMeshes(q);
   gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);
   bind(2,image.color);bind(3,image.z);
   if(volume)quad(air,lighting);
   if(bright){
    quad(halo,glow);
    bind(6,halo.color);quad(temp,across);
    bind(6,temp.color);quad(halo,down);
   }
   bind(5,volume?air.color:empty.color);bind(7,bright?halo.color:empty.color);
   if(smooth){quad(finish,post);bind(6,finish.color)}
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(smooth?edges:post);
   gl.drawArrays(gl.TRIANGLES,0,3);
  },
  dispose(){
   for(const p of [opaque,depth,mirror,post,lighting,glow,across,down,edges])gl.deleteProgram(p);
   gl.deleteBuffer(matrices);
   geom.forEach(g=>{gl.deleteBuffer(g.instances);gl.deleteBuffer(g.v);gl.deleteBuffer(g.e);gl.deleteVertexArray(g.vao)});
   gl.deleteTexture(edit);gl.deleteFramebuffer(read);gl.deleteTexture(atlas);
   for(const out of surfaces){gl.deleteTexture(out.color);gl.deleteTexture(out.z);gl.deleteFramebuffer(out.fbo)}
  }
 };
}

