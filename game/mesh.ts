import { binary } from './kernel';
export interface Mesh {
 vertices:Float32Array
 indices:Uint16Array
 count:number
 radius:number
 low:number
 error:number
}
export async function kit():Promise<Mesh[]>{
 return decodeBank(await binary('prismkit.bin'));
}
// The source GLB is preserved for editing. The browser bank has no JSON or
// dynamic shader data. It is range checked before any GPU buffer is allocated.
export function decodeBank(buffer:ArrayBuffer):Mesh[]{
 const data=new DataView(buffer),src=new Uint8Array(buffer);
 const bad=()=>Error('Damaged or incompatible Bloodshot mesh bank');
 if(src.length<8||data.getUint32(0,true)!==0x324b4341)throw bad();
 const total=data.getUint32(4,true);
 if(total===0||total>192)throw bad();
 const meshes:Mesh[]=[];
 let at=8;
 for(let m=0;m<total;m++){
  if(at+80>src.length)throw bad();
  const n=data.getUint32(at,true),count=data.getUint32(at+4,true),low=data.getUint32(at+8,true);
  const error=data.getFloat32(at+12,true),length=count+low;
  if(n>65535||n===0||!count||count%3||low%3||low>count||!(error>=0&&error<1e4)||at+80+n*16+2*length>src.length)throw bad();
  const vertices=new Float32Array(n*8),indices=new Uint16Array(length);
  const scales=at+16;at+=80;
  for(let j=0;j<8;j++){
   const min=data.getFloat32(scales+j*8,true),step=data.getFloat32(scales+j*8+4,true);
   if(!Number.isFinite(min)||!(step>=0&&step<1e4))throw bad();
   for(let i=0;i<n;i++)vertices[i*8+j]=min+(src[at+i]+256*src[at+i+n])*step;
   at+=2*n;
  }
  let value=0;
  for(let i=0;i<length;i++){
   value=(value+src[at+i]+256*src[at+i+length])&65535;
   if(value>=n)throw bad();
   indices[i]=value;
  }
  at+=2*length;
  let bound=0;
  for(let i=0;i<vertices.length;i+=8){
   bound=Math.max(bound,vertices[i]**2+vertices[i+1]**2+vertices[i+2]**2);
  }
  meshes.push({vertices,indices,count,low,error,radius:Math.sqrt(bound)+.002});
 }
 if(at!==src.length)throw bad();
 return meshes;
}

// An instanced group uses the highest detail needed by any one instance.
// Show the original mesh whenever simplification could displace a silhouette
// by more than the current screen-space error budget.
export function distant(mesh:Mesh,g:Batch,view:Float32Array){
 if(!mesh.low||!g.n)return false;
 const errorBudget=view[49]===4?.48:view[49]===3?.94:view[49]===2?1.29:1.85;
 const cutoff=mesh.error*view[45]/(2*view[39]*errorBudget);
 const d=g.data;
 for(let i=0;i<g.n*20;i+=20){
  const dx=d[i+3]-view[32],dy=d[i+7]-view[33],dz=d[i+11]-view[34];
  const sx=d[i]*d[i]+d[i+1]*d[i+1]+d[i+2]*d[i+2];
  const sy=d[i+4]*d[i+4]+d[i+5]*d[i+5]+d[i+6]*d[i+6];
  const sz=d[i+8]*d[i+8]+d[i+9]*d[i+9]+d[i+10]*d[i+10];
  const distance=dx*dx+dy*dy+dz*dz;
  if(distance<9||Math.max(sx,sy,sz)*cutoff*cutoff>distance)return false;
 }
 return true;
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
 // Low-power rendering. Keep casts into the sun frustum even if the
 // object is off screen. Physics, the HUD and the photo pass stay intact.
 cull(view:Float32Array,meshes:Mesh[],minPixels:number){
  const sy=1/view[39],sx=sy/view[38];
  const rx=Math.sqrt(1+sx*sx),ry=Math.sqrt(1+sy*sy);
  const light=Math.hypot(view[16],view[20],view[24]),shadow=view[46]>1;
  const threshold=minPixels*view[39]/view[45];
  for(let id=0;id<meshes.length;id++){
   const g=this.groups[id],d=g.data,r=meshes[id].radius;
   let next=0;
   for(let i=0;i<g.n*20;i+=20){
    const x=d[i+3],y=d[i+7],z=d[i+11];
    const depth=view[3]*x+view[7]*y+view[11]*z+view[15];
    const size=r*Math.sqrt(Math.max(
     d[i]**2+d[i+1]**2+d[i+2]**2,
     d[i+4]**2+d[i+5]**2+d[i+6]**2,
     d[i+8]**2+d[i+9]**2+d[i+10]**2));
    if(depth>21&&size<threshold*depth)continue;
    const sees=depth+size>.098&&
     Math.abs(view[0]*x+view[4]*y+view[8]*z+view[12])<=depth+size*rx&&
     Math.abs(view[1]*x+view[5]*y+view[9]*z+view[13])<=depth+size*ry;
    if(!sees&&(!shadow||size*light*view[46]<1||
     Math.abs(view[16]*x+view[20]*y+view[24]*z+view[28])>1+size*light||
     Math.abs(view[17]*x+view[21]*y+view[25]*z+view[29])>1+size*light))continue;
    if(next!==i)for(let c=0;c<20;c++)d[next+c]=d[i+c];
    next+=20;
   }
   g.n=next/20;
  }
 }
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
 update(layer:number,...sheets:HTMLCanvasElement[]):void
 draw(view:Float32Array, q:Queue):void
 dispose():void
}
