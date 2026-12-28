import type { Mesh, Queue, Renderer } from './mesh';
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
 gl.bufferData(gl.UNIFORM_BUFFER,52*4,gl.DYNAMIC_DRAW);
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
  return {vao,v,e,instances,size:indices.length,capacity:0};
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
 gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
 gl.useProgram(opaque);gl.uniform1i(gl.getUniformLocation(opaque,'atlas'),0);gl.uniform1i(gl.getUniformLocation(opaque,'shadows'),1);
 gl.useProgram(post);gl.uniform1i(gl.getUniformLocation(post,'sceneColor'),2);gl.uniform1i(gl.getUniformLocation(post,'sceneDepth'),3);
 const shadowFbo=gl.createFramebuffer(),fbo=gl.createFramebuffer();
 const map=gl.createTexture(),color=gl.createTexture(),zbuf=gl.createTexture();
 const target=(texture:WebGLTexture|null,w:number,h:number,depth:boolean,shadow:boolean)=>{
  gl!.bindTexture(gl!.TEXTURE_2D,texture);
  gl!.texImage2D(gl!.TEXTURE_2D,0,depth?gl!.DEPTH_COMPONENT24:gl!.RGBA8,w,h,0,depth?gl!.DEPTH_COMPONENT:gl!.RGBA,depth?gl!.UNSIGNED_INT:gl!.UNSIGNED_BYTE,null);
  gl!.texParameteri(gl!.TEXTURE_2D,gl!.TEXTURE_MIN_FILTER,shadow?gl!.LINEAR:gl!.NEAREST);
  gl!.texParameteri(gl!.TEXTURE_2D,gl!.TEXTURE_MAG_FILTER,shadow?gl!.LINEAR:gl!.NEAREST);
  gl!.texParameteri(gl!.TEXTURE_2D,gl!.TEXTURE_WRAP_S,gl!.CLAMP_TO_EDGE);
  gl!.texParameteri(gl!.TEXTURE_2D,gl!.TEXTURE_WRAP_T,gl!.CLAMP_TO_EDGE);
  gl!.framebufferTexture2D(gl!.FRAMEBUFFER,depth?gl!.DEPTH_ATTACHMENT:gl!.COLOR_ATTACHMENT0,gl!.TEXTURE_2D,texture,0);
 };
 let width=0,height=0,resolution=0;
 const drawMeshes=(q:Queue)=>{
  for(let i=0;i<geom.length;i++){
   const count=q.groups[i].n;
   if(!count)continue;
   gl.bindVertexArray(geom[i].vao);
   gl.drawElementsInstanced(gl.TRIANGLES,geom[i].size,gl.UNSIGNED_SHORT,0,count);
  }
 };
 return {
  name:'WebGL 2',
  update(layer,sheet){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);upload(sheet,layer);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)},
  draw(view,q){
   const w=canvas.width,h=canvas.height,shadow=Math.max(view[46],1);
   if(w!==width||h!==height){
    width=w;height=h;
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
    gl.activeTexture(gl.TEXTURE2);target(color,w,h,false,false);
    gl.activeTexture(gl.TEXTURE3);target(zbuf,w,h,true,false);
   }
   if(resolution!==shadow){
    resolution=shadow;
    gl.activeTexture(gl.TEXTURE1);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);target(map,shadow,shadow,true,true);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
    gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
   }
   gl.bindBuffer(gl.UNIFORM_BUFFER,matrices);gl.bufferSubData(gl.UNIFORM_BUFFER,0,view);
   for(let i=0;i<geom.length;i++){
    const g=geom[i],group=q.groups[i];
    if(!group.n)continue;
    gl.bindBuffer(gl.ARRAY_BUFFER,g.instances);
    if(group.data.length>g.capacity){
     g.capacity=group.data.length;
     gl.bufferData(gl.ARRAY_BUFFER,g.capacity*4,gl.DYNAMIC_DRAW);
    }
    gl.bufferSubData(gl.ARRAY_BUFFER,0,group.data,0,group.n*20);
   }
   gl.enable(gl.DEPTH_TEST);
   gl.depthFunc(gl.LEQUAL);
   if(shadow>1){
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.viewport(0,0,shadow,shadow);gl.useProgram(depth);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.1,2);
    drawMeshes(q);
    gl.disable(gl.POLYGON_OFFSET_FILL);
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.useProgram(opaque);drawMeshes(q);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);
   gl.disable(gl.DEPTH_TEST);gl.useProgram(post);
   gl.drawArrays(gl.TRIANGLES,0,3);
  },
  dispose(){
   for(const p of [opaque,depth,post])gl.deleteProgram(p);
   gl.deleteBuffer(matrices);
   geom.forEach(g=>{gl.deleteBuffer(g.instances);gl.deleteBuffer(g.v);gl.deleteBuffer(g.e);gl.deleteVertexArray(g.vao)});
   for(const t of [map,color,atlas,zbuf])gl.deleteTexture(t);
   gl.deleteFramebuffer(fbo);gl.deleteFramebuffer(shadowFbo);
  }
 };
}
