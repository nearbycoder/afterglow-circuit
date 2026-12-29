import {seaLevel} from './effects';
import {districts} from '../website/lib/catalog';
import {getDistrict, type District, type Kernel} from './kernel';
import type {Queue} from './mesh';

export type Spot = {zone:number,id:number,x:number,y:number,z:number,type:number,turn:number};
export const inZone=(x:number,z:number)=>districts.findIndex(d=>Math.abs(x-d.x)<=144.001&&Math.abs(z-d.z)<=144.001);
export function nearest(x:number,z:number) {
 let chosen=0,best=Infinity;
 districts.forEach((d,i)=>{const dist=(x-d.x)**2+(z-d.z)**2;if(dist<best){best=dist;chosen=i}});
 return chosen;
}
const CELL=24;
const code=(x:number,z:number)=>x*2048+z;
type Cluster={x:number,z:number,r:number,offsets:number[]};
export class Zone {
 groups:Cluster[]=[];
 cells=new Map<number,number[]>();
 spots:Spot[]=[];
 constructor(readonly data:District){
  const shapes=data.shapes,items=data.pieces;
  const grid=new Map<number,Cluster>();
  for(let off=0;off<items.length;off+=20){
   const gx=Math.floor(items[off+3]/CELL),gz=Math.floor(items[off+11]/CELL);
   const key=code(gx,gz);
   let cell=grid.get(key);
   if(!cell){
    cell={x:(gx+.5)*CELL,z:(gz+.5)*CELL,r:18,offsets:[]};
    grid.set(key,cell);
   }
   const maxSize=Math.max(
    Math.hypot(items[off],items[off+2]),
    Math.hypot(items[off+4],items[off+6]),
    Math.hypot(items[off+8],items[off+10]));
   cell.r=Math.max(cell.r,18+maxSize*.76);
   cell.offsets.push(off);
  }
  this.groups=[...grid.values()];
  for(let off=0;off<shapes.length;off+=8){
   const [type,x,y,z,w,h,d,tag]=shapes.subarray(off,off+8);
   if(type>=10){
    this.spots.push({zone:data.index,id:tag,x,y,z,type,turn:w});continue;
   }
   const xa=type===3?Math.min(x,w):x-w/2,xb=type===3?Math.max(x,w):x+w/2;
   const za=type===3?Math.min(z,d):z-d/2,zb=type===3?Math.max(z,d):z+d/2;
   for(let i=Math.floor((xa-10)/CELL);i<=Math.floor((xb+10)/CELL);i++)
    for(let j=Math.floor((za-10)/CELL);j<=Math.floor((zb+10)/CELL);j++){
     const id=code(i,j);let bucket=this.cells.get(id);
     if(!bucket){bucket=[];this.cells.set(id,bucket)}
     bucket.push(off);
    }
  }
 }
 draw(queue:Queue,view:Float32Array,limit:number){
  const it=this.data.pieces;
  const x=view[32],z=view[34],yaw=view[36],s=Math.sin(yaw),c=Math.cos(yaw);
  const half=Math.min(1.52,Math.atan(view[38]*view[39])+.12);
  const si=Math.sin(half),co=Math.cos(half);
  for(const g of this.groups){
   const dx=g.x-x,dz=g.z-z,d=Math.hypot(dx,dz),forward=dx*s-dz*c,right=dx*c+dz*s;
   if(d-g.r>limit||(d-g.r>26 && forward*si-Math.abs(right)*co< -g.r))continue;
   if(view[55]<0&&d<12+g.r){
    // Only architecture within reach of the lens may open up. Some
    // jackets and wheel hubs use the same material numbers as buildings.
    for(const i of g.offsets){
     const group=queue.groups[it[i+19]];
     group.append(it,i);
     group.data[group.n*20-5]+=32;
    }
   }else if(d<63+g.r){
    for(const i of g.offsets)queue.groups[it[i+19]].append(it,i)
   } else {
    const threshold=d*.0095;
    for(const i of g.offsets){
     const w=Math.abs(it[i])+Math.abs(it[i+1])+Math.abs(it[i+2]);
     const h=Math.abs(it[i+4])+Math.abs(it[i+5])+Math.abs(it[i+6]);
     const dep=Math.abs(it[i+8])+Math.abs(it[i+9])+Math.abs(it[i+10]);
     if(w+h+dep<3.2*threshold||Math.max(w,h,dep)<threshold)continue;
     queue.groups[it[i+19]].append(it,i)
    }
   }
  }
 }
}
export class City {
 zones=new Map<number,Zone>();
 pending=new Map<number,Promise<Zone>>();
 key=Infinity;size=0;
 active:Spot[]=[];
 lastZone=0;
 onload=(_zone:Zone)=>{};
 private failures=new Map<number,{count:number,next:number}>();
 constructor(private request=getDistrict,private now=()=>performance.now()){}
 reconnect(){this.failures.clear()}
 retrying(id:number){return this.failures.has(id)}
 async load(id:number):Promise<Zone>{
  if(id<0||id>=districts.length)throw Error('Unknown district');
  const ready=this.zones.get(id);if(ready)return ready;
  const existing=this.pending.get(id);if(existing)return existing;
  const request=this.request(id).then(data=>{
   const zone=new Zone(data);
   this.failures.delete(id);this.zones.set(id,zone);this.key=Infinity;this.onload(zone);
   return zone;
  }).catch(error=>{
   const count=(this.failures.get(id)?.count??0)+1;
   this.failures.set(id,{count,next:this.now()+Math.min(20000,1000*2**(count-1))});
   throw error;
  }).finally(()=>this.pending.delete(id));
  this.pending.set(id,request);
  return request;
 }
 stream(x:number,z:number,speed=0,yaw=0) {
  const here=nearest(x,z);this.lastZone=here;
  if(this.zones.size===districts.length)return here;
  // Keep a margin on every side and two extra seconds in front. Streaming
  // retries back off, while an explicit trip from the map can always retry.
  const lead=Math.min(68,speed*2),aheadX=x+Math.sin(yaw)*lead,aheadZ=z-Math.cos(yaw)*lead;
  const near=(dx:number,dz:number)=>Math.max(0,Math.abs(dx)-144)**2+Math.max(0,Math.abs(dz)-144)**2<188**2;
  districts.forEach((d,id)=>{
   if(this.zones.has(id)||this.pending.has(id))return;
   if(!near(x-d.x,z-d.z)&&!near(aheadX-d.x,aheadZ-d.z))return;
   const previous=this.failures.get(id);
   if(!previous||this.now()>=previous.next)this.load(id).catch(()=>{});
  });
  return here;
 }
 collisions(k:Kernel,x:number,z:number){
  const cell=code(Math.floor(x/CELL),Math.floor(z/CELL));
  if(cell!==this.key){
   this.key=cell;
   const world=k.world;
   let n=0;
   this.active=[];
   for(const zone of this.zones.values()){
    this.active.push(...zone.spots);
    const list=zone.cells.get(cell);
    if(list)for(const i of list){world.set(zone.data.shapes.subarray(i,i+8),n*8);n++}
   }
   this.size=n;
  }
  k.count=this.size;
 }
 draw(q:Queue,view:Float32Array,limit:number){
  for(const zone of this.zones.values())zone.draw(q,view,limit);
  q.part(0,0,seaLevel-.5,-288,1800,1,1800,0x139dd8,8);
 }
}
