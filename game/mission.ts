import { C,C0,R } from './schema';
import { type Activity,goals } from '../worlds/courses';
import type {Profile} from './save';
import type {Kernel} from './kernel';
import type {Queue} from './mesh';
import {suggestion} from '../worlds/approach';
import {districts,tracks} from '../website/lib/catalog';

export type Result={event:Activity,win:boolean,why:string,personal:boolean,elapsed:number,score:number,chain:number,rep:number};
export const outcomes=['Over time','The package broke','Drone caught up','Chain dropped','Run ended'];
export class Run {
 address:number;
 course:number;
 count=0;
 event?:Activity;
 trail:number[]=[];
 ghost:number[]=[];
 samples=0;
 newChips=new Set<number>();
 replay=false;
 approachStep=0;
 get guide(){
  const a=this.event;
  if(!a||!this.player.settings.hints||!this.gate)return;
  return suggestion(a.zone,this.gate[4]);
 }
 approach(i=this.approachStep){
  const a=this.event,point=this.guide?.via[i];if(!a||!point)return;
  const d=districts[a.zone];
  return [d.x+point[0],point[2]??0,d.z+point[1],5,0] as [number,number,number,number,number];
 }
 constructor(readonly k:Kernel,readonly player:Profile){
  this.address=k.reserve(512);
  this.course=k.reserve(2000);
 }
 get state(){return new Float32Array(this.k.e.memory.buffer,this.address,C0.length)}
 get pending(){return this.event!==undefined&&this.state[C.launch]===0}
 get gate(){return this.event?.gates[this.state[C.reached]]}
 get key(){return 'afterglow:ghost:'+(this.event?.id||'')}
 start(event:Activity,replay=false){
  this.approachStep=0;this.event=event;this.trail=[];this.ghost=[];this.samples=0;this.newChips.clear();this.replay=replay;
  const c=this.state;c.set(C0);
  c[C.kind]=event.kind;c[C.goal]=event.goal;c[C.target]=event.target;
  c[C.limit]=event.seconds*([1.55,1,.8][this.player.settings.difficulty]||1);
  c[C.pressure]=this.player.settings.difficulty;
  c[C.rhythm]=tracks[event.zone+7].bpm;
  c[C.drone_x]=event.start[0]-Math.sin(event.yaw)*14;
  c[C.drone_z]=event.start[2]+Math.cos(event.yaw)*14;
  const gates=event.gates.flat();
  new Float32Array(this.k.e.memory.buffer,this.course,gates.length).set(gates);
  this.count=event.gates.length;
  try{
   const past=JSON.parse(this.player.storage?.getItem(this.key)||'[]');
   if(Array.isArray(past)&&past.length<90000&&past.every(Number.isFinite))this.ghost=past;
  }catch{}
  const old=this.player.data.records[event.id];
  if((replay||event.kind===5)&&old&&old.time>0)c[C.limit]=old.time;
 }
 chip(id:number){
  this.newChips.add(id);this.state[C.chips]=this.newChips.size;
 }
 tick(mask:number,go:boolean){
  if(!this.event)return;
  const state=this.state;
  if(go)state[C.launch]=1;
  if(!state[C.launch])return;
  const before=state[C.reached];
  this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,mask);
  if(state[C.reached]>before)this.approachStep=0;
  if(state[C.reached]>before&&state[C.reached]%3===0)this.k.e.ac_reward(this.k.p,56,86);
  if(this.samples++%12===0 && this.trail.length<89000){
   const p=this.k.rider;
   this.trail.push(Math.round(p[R.x]*50),Math.round(p[R.y]*50),Math.round(p[R.z]*50),Math.round(p[R.yaw]*100),p[R.mode]);
  }
 }
 finish():Result|undefined {
  const a=this.event;
  if(!a)return;
  const c=this.state;
  if(!c[C.outcome])return;
  this.k.e.ac_bank(this.k.p);
  const data=this.player.data,win=c[C.outcome]===1;
  const elapsed=c[C.elapsed],score=Math.floor(this.k.rider[R.bank]),chain=c[C.best_chain];
  const old=data.records[a.id];
  const personal=win&&(!old||(a.gates.length>0?elapsed<old.time:score>old.score));
  const rep=this.player.rep;
  if(personal){
   data.records[a.id]={score,time:elapsed,chain,skater:this.player.active};
   if(a.gates.length){
    try{this.player.storage?.setItem(this.key,JSON.stringify(this.trail))}catch{}
   }
  }
  if(win&&a.index===51)data.story=true;
  this.player.save();
  this.event=undefined;
  return {event:a,win,personal,why:win?a.ending:outcomes[-c[C.outcome]-1],elapsed,score,chain,rep:this.player.rep-rep};
 }
 describe(){
  const a=this.event,c=this.state;if(!a)return '';
  let line=a.gates.length?((a.kind===3||a.kind===4)?'Wall ':'Gate ')+Math.min(a.gates.length,c[C.reached]+1)+' / '+a.gates.length:'';
  if(a.goal)line+=(line?'   •   ':'')+goals[a.goal]+' '+Math.floor(c[C.value])+' / '+a.target;
  if(a.kind===2)line+='   •   Parcel '+(3-c[C.damage])+'/3';
  if(a.kind===7)line+='   •   Scan '+Math.round(c[C.alert]*100)+'%';
  return line;
 }
 draw(q:Queue,p:Float32Array,t:number){
  if(!this.event)return;
  const c=this.state,a=this.event;
  // Optional directions. Skip any earlier stops the moment a player
  // takes a shortcut and never require them to complete the installation.
  const route=this.guide;
  if(route&&this.gate){
   const wall=this.gate;
   if(Math.hypot(wall[0]-p[R.x],wall[2]-p[R.z])<12&&Math.abs(wall[1]-p[R.y])<3.5)this.approachStep=route.via.length;
   for(let j=this.approachStep;j<route.via.length;j++){
    const [x,y,z]=this.approach(j)!;
    if(Math.hypot(x-p[R.x],z-p[R.z])<6.4&&Math.abs(p[R.y]-y)<6)this.approachStep=j+1;
   }
   const spot=this.approach();
   if(spot){
    const [x,y,z]=spot,next=this.approach(this.approachStep+1)??wall;
    const angle=Math.atan2(x-next[0],z-next[2]);
    for(const side of [-1,1]){
     const offset=side*.43;
     q.part(0,x+Math.cos(angle)*offset,y+.53+.13*Math.sin(t*3),z-Math.sin(angle)*offset,1.36,.23,.36,0x3affeb,12,angle-side*.79);
    }
    q.part(7,x,y+.095,z,3,.46,3,0x3affeb,12);
   }
  }
  for(let i=c[C.reached];i<Math.min(a.gates.length,c[C.reached]+3);i++){
   const [x,y,z]=a.gates[i];
   const near=i===c[C.reached];
   const floor=y===-1?(a.zone===6&&z<-475&&z>-675?16:0):y;
   const color=near?0xffec00:0x20eaff;
   const heading=Math.atan2(p[R.x]-x,p[R.z]-z);
   const size=near?1.5:.79;
   const top=floor+2.1+Math.sin(t*4+i)*.21;
   q.part(21,x,top,z,size,size,.39,color,12,heading,0,t*.88);
   q.part(7,x,floor+.115,z,near?5.2:3.2,.52,near?5.2:3.2,color,12);
   if(near){
    for(const sign of [-1,1])q.part(5,x+Math.cos(heading)*sign*2.77,floor+1.87,z-Math.sin(heading)*sign*2.77,.09,3.78,.09,color,12);
    q.part(7,x,top,z,3.15,2.1,3.15,color,12,heading,Math.PI/2);
   }
  }
  if(a.kind===7){
   const x=c[C.drone_x],z=c[C.drone_z],y=p[R.y]+2.24+Math.cos(t*4)*.35;
   q.part(1,x,y,z,1.57,.73,.97,0x342847);
   q.part(4,x,y,z,1.22,.24,1.22,0xff133c,12);
   for(const s of [-1,1])q.part(7,x+s,y+.16,z,1.08,1.37,1.08,0xff284a,12,0,.09);
  }
  const k=Math.floor(c[C.elapsed]*10)*5;
  if(k+4<this.ghost.length){
   const x=this.ghost[k]/50,y=this.ghost[k+1]/50,z=this.ghost[k+2]/50;
   if(Math.hypot(x-p[R.x],z-p[R.z])>1.13){
    q.part(2,x,y+1.67,z,.39,.44,.42,0x75feff,12);
    q.part(12,x,y+1.17,z,.49,.67,.334,0x26b8ff,12,-this.ghost[k+3]/100);
    for(const side of [-1,1])q.part(14,x+side*.125,y+.47,z,.162,.84,.19,0x69faff,12);
    q.part(21,x,y+2.35,z,.45,.45,.32,0xffffff,12);
   }
  }
 }
}
