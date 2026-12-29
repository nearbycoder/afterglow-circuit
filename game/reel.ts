import {moveDetail} from './moves';
import type {Kernel} from './kernel';
import type {Queue} from './mesh';
import {R,R0} from './schema';

// Simulate the move on a private strip of concrete. The rider, collision
// buffers, clock, score and live ghost being paused are never overwritten.
export class Reel {
 readonly poses:Float32Array[]=[];
 private rider:number;
 private floor:number;
 private frame=Float32Array.from(R0);
 private base=0;
 private row=0;
 private width=0;
 private last=0;
 fraction=0;
 playing=true;
 rate=.5;
 apex=0;
 constructor(readonly k:Kernel){
  this.rider=k.reserve(2048);this.floor=k.reserve(64);
 }
 load(id:number){
  const k=this.k,{gas,turn,bit,row}=moveDetail(id);
  this.row=row;
  // Keep a single distance for the whole clip. In a narrow viewer, flips
  // need room for the hair and boots to sweep past the hips.
  this.width=row===8?3.02:row===9?3.48:id<=16?3.58:4.31;
  const p=new Float32Array(k.e.memory.buffer,this.rider,R0.length);
  const shapes=new Float32Array(k.e.memory.buffer,this.floor,16);
  p.set(R0);
  for(const field of [R.lift,R.push,R.glide,R.steer,R.style,R.surefoot,R.tolerance])p[field]=k.rider[field];
  shapes.set([1,0,-1,0,120,2,120,0, 1,1.28,2,0,2,7,120,0]);
  p[R.speed]=12;
  if(row===8){
   p[R.mode]=2;p[R.y]=.71;
   p[R.rail_y]=.647;p[R.rail_length]=90;p[R.rail_tz]=-1;
  }
  if(row===9){p[R.mode]=3;p[R.nx]=-1;p[R.y]=2.7}
  this.base=p[R.y];this.poses.length=0;
  const begin=18;
  for(let i=0;i<(row<8?137:99);i++){
   const press=i===begin;
   k.e.ac_step(this.rider,this.floor,row===9?2:1,press?gas:0,press?turn:0,press?bit:0,press?bit:0,0);
   const state=new Float32Array(k.e.memory.buffer,this.rider,R0.length);
   if(press)this.apex=begin+Math.round(state[R.pose_time]*60);
   this.poses.push(state.slice());
  }
  this.seek(this.playing?0:this.apex/(this.poses.length-1));
 }
 seek(f:number){
  this.fraction=Math.min(1,Math.max(0,f));this.last=0;
 }
 advance(now:number){
  const dt=this.last?Math.max(0,Math.min(.1,(now-this.last)/1000)):0;
  this.last=now;
  if(this.playing)this.fraction=(this.fraction+dt*this.rate*120/this.poses.length)%1;
 }
 get sample(){
  return this.poses[Math.round(this.fraction*(this.poses.length-1))];
 }
 draw(q:Queue,aspect:number,angle:number,elevation:number){
  const k=this.k,p=this.frame;p.set(this.sample);
  const wall=this.row===9,rail=this.row===8;
  const lift=p[R.y]-this.base;
  const x=Math.cos(angle),z=Math.sin(angle);
  // Orbit the skater and the contact together, with the camera tracking the
  // jump. Keep the wall cut away on its reverse side.
  p[R.yaw]+=angle;p[R.travel]+=angle;
  p[R.x]=0;p[R.y]=lift*.12;p[R.z]=0;
  if(wall){p[R.nx]=-x;p[R.nz]=-z;p[R.x]=x*.56;p[R.z]=z*.56}
  const bottom=p[R.y]-lift-(rail?.71:wall?2.7:0);
  const yellow=0xffde00,blue=0x0b55dd,ink=0x141337;
  q.part(0,0,bottom-.13,0,10,.25,10,yellow);
  q.part(0,0,1,-3.35,18,13,.1,blue,12);
  q.part(21,-.06,1.19,-2.94,3.65,3.65,.08,0x1be4ce,12,0,0,.32);
  const shift=p[R.distance]%1.4;
  const strip=(a:number,y:number,b:number,w:number,h:number,d:number,c:number)=>{
   q.part(0,p[R.x]+x*a-z*b,y,p[R.z]+z*a+x*b,w,h,d,c,0,-angle);
  };
  if(rail){
   strip(0,-.067,0,.151,.14,6,ink);
   strip(0,-.066,0,.163,.069,6,0xff166a);
   for(let j=-3;j<=2;j++)if(Math.abs(j*1.4+shift)<2.94)strip(0,-.41,j*1.4+shift,.117,.61,.105,ink);
  }else if(wall){
   const height=z>.17?-.07:.58;
   strip(.367,height-.67,0,.14,1.34,5.5,ink);
   strip(.359,height-.155,0,.166,.219,5.5,0xff176f);
   for(let j=-2;j<=2;j++)if(Math.abs(j*1.4+shift)<2.68)strip(.36,height-.157,j*1.4+shift,.179,.223,.12,yellow);
  }else{
   q.part(7,0,bottom+.01,0,1.6,.4,1.6,ink);
   for(const s of [-1,1])for(let j=-3;j<=2;j++)strip(s*.82,bottom+.01,j*1.4+shift,.052,.018,.57,ink);
  }
  q.add(k.figure(p));
  const range=Math.max(wall?3.92:rail?3.56:3.89,this.width/aspect);
  const view=k.frame(0,(wall?.758:rail?.932:1.106)+Math.sin(elevation)*range,Math.cos(elevation)*range,0,elevation,aspect,.741,4);
  view[40]=view[41]=view[42]=0;
  return view;
 }
}
