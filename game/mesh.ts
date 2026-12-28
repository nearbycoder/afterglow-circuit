import { binary } from './kernel';
export interface Mesh { vertices:Float32Array, indices:Uint16Array, tris:number }
export async function kit():Promise<Mesh[]>{
 const b=await binary('prismkit.glb'), view=new DataView(b);
 if(view.getUint32(0,true)!==0x46546c67 || view.getUint32(4,true)!==2)throw Error('Unsupported glTF version');
 const length=view.getUint32(12,true),offset=28+length;
 const j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,length)));
 if(j.asset.generator!=='bloodshot')throw Error('Missing Bloodshot mesh bank');
 return j.nodes.map((node:{mesh:number})=>{
  const p=j.meshes[node.mesh].primitives[0];
  const items=Object.values<number>([p.attributes.POSITION,p.attributes.NORMAL,p.attributes.TEXCOORD_0,p.indices]).map(index=>{
   const a=j.accessors[index], bv=j.bufferViews[a.bufferView];
   return {n:a.count,start:offset+(bv.byteOffset||0)+(a.byteOffset||0),step:bv.byteStride||4};
  });
  const [pos,norm,uv,idx]=items;
  if(pos.n>65535||pos.n!==norm.n||norm.n!==uv.n)throw Error('Kit section requires a split');
  const vertices=new Float32Array(pos.n*8), indices=new Uint16Array(idx.n);
  let dest=0;
  for(let i=0;i<pos.n;i++) for(const a of [pos,norm,uv]){
   const count=a===uv?2:3;
   for(let j=0;j<count;j++)vertices[dest++]=view.getFloat32(a.start+i*a.step+4*j,true);
  }
  for(let i=0;i<idx.n;i++)indices[i]=view.getUint32(idx.start+4*i,true);
  return {vertices,indices,tris:idx.n/3};
 });
}

// Geometry is grouped once per mesh for hardware instancing. No allocations in steady state.
export class Batch {
 data=new Float32Array(20*32)
 n=0;
 room(records:number){
  const size=(this.n+records)*20;
  if(size>this.data.length){ const a=new Float32Array(Math.max(size,this.data.length*2));a.set(this.data);this.data=a; }
 }
 append(src:Float32Array,i:number){
  this.room(1);
  let j=this.n++*20;
  const end=i+20;
  while(i<end)this.data[j++]=src[i++];
 }
}
export class Queue {
 groups=Array.from({length:192},()=>new Batch());
 clear(){for(const b of this.groups)b.n=0}
 add(items:Float32Array){
  for(let i=0;i<items.length;i+=20)this.groups[items[i+19]].append(items,i)
 }
 part(mesh:number,x:number,y:number,z:number,sx:number,sy:number,sz:number,color:number,mat=0,yaw=0,pitch=0,roll=0,layer=0){
  const b=this.groups[mesh]; b.room(1);const a=b.data;
  const si=Math.sin(yaw),co=Math.cos(yaw),u=Math.cos(pitch),v=Math.sin(pitch),l=Math.cos(roll),r=Math.sin(roll);
  let j=b.n++*20;
  a[j++]=(co*l+si*v*r)*sx;a[j++]=u*r*sx;a[j++]=(co*v*r-si*l)*sx;a[j++]=x;
  a[j++]=(si*v*l-co*r)*sy;a[j++]=u*l*sy;a[j++]=(si*r+co*v*l)*sy;a[j++]=y;
  a[j++]=si*u*sz;a[j++]=-v*sz;a[j++]=co*u*sz;a[j++]=z;
  a[j++]=((color>>16)&255)/255;a[j++]=((color>>8)&255)/255;a[j++]=(color&255)/255;a[j++]=mat;
  a[j++]=1;a[j++]=1;a[j++]=layer;a[j++]=mesh;
 }
}
export interface Renderer {
 readonly name: string
 readonly software:boolean
 update(layer:number,sheet:HTMLCanvasElement):void
 draw(view:Float32Array, q:Queue):void
 dispose():void
}
