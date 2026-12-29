import {challenge} from '../worlds/relays';
import {amountOf,skillIds,skillOf,stepName} from '../worlds/lessons';
import type {Opponent} from './racefile';
import {Ghost} from './ghost';
import { C,C0,R } from './schema';
import { type Activity,goals } from '../worlds/courses';
import type {Profile} from './save';
import type {Kernel} from './kernel';
import type {Queue} from './mesh';
import {suggestion} from '../worlds/approach';
import {districts,tracks} from '../website/lib/catalog';

export type RunDetail={distance:number,speed:number,air:number,jumps:number,landings:number,falls:number,grind:number,manual:number,wall:number,boost:number,styles:number,tricks:number};
export type Result={signals?:boolean[];pacer?:Opponent,opponent?:Opponent,detail:RunDetail,splits:number[],previous:number[],event:Activity,win:boolean,why:string,personal:boolean,elapsed:number,score:number,chain:number,rep:number};
export const outcomes=['Over time','The package broke','Drone caught up','Chain dropped','Run ended'];
export class Run {
 address:number;
 course:number;
 count=0;
 event?:Activity;
 ghost:Ghost;
 splits:number[]=[];
 gap=0;gapUntil=0;
 samples=0;
 signals:boolean[]=[];
 lastStop=0;
 get station(){return this.event?.stations?.[this.signals.length]}
 private tune(c:Float32Array){
  const stop=this.station;
  if(!stop)return;
  c[C.stop_at]=stop.end;c[C.goal]=stop.goal;c[C.target]=stop.target;c[C.value]=0;
 }
 newChips=new Set<number>();
 private styles=new Set<number>();
 replay=false;
 opponent?:Opponent;
 pacer?:Opponent;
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
  this.ghost=new Ghost(k);
  this.address=k.reserve(512);
  this.course=k.reserve(2000);
 }
 get state(){return new Float32Array(this.k.e.memory.buffer,this.address,C0.length)}
 get pending(){return this.event!==undefined&&this.state[C.launch]===0}
 get step(){return this.event?.steps?.[this.state[C.reached]]}
 private setStep(c:Float32Array){
  const step=this.event?.steps?.[c[C.reached]];
  if(!step)return;
  c[C.goal]=skillIds.indexOf(skillOf(step));
  c[C.target]=amountOf(step);
 }
 get gate(){return this.event?.gates[this.state[C.reached]]}
 start(event:Activity,replay:boolean|Opponent=false,pacer?:Opponent){
  const guest=typeof replay==='object'&&replay.event.id===event.id?replay:undefined;
  this.opponent=guest;
  this.pacer=!replay&&pacer?.event.id===event.id&&pacer.skater===event.rival?pacer:undefined;
  const rival=guest??this.pacer;
  this.signals=[];this.lastStop=0;
  this.styles.clear();this.approachStep=0;this.event=event;this.splits=[];this.gap=this.gapUntil=0;this.samples=0;this.newChips.clear();this.replay=!!replay;
  const c=this.state;c.set(C0);
  c[C.kind]=event.kind;c[C.goal]=event.goal;c[C.target]=event.target;
  c[C.limit]=event.seconds*([1.55,1,.8][this.player.settings.difficulty]||1);
  if(event.steps){c[C.stage_count]=event.steps.length;this.setStep(c)}
  c[C.pressure]=this.player.settings.difficulty;
  c[C.rhythm]=tracks[event.zone+7].bpm;
  c[C.drone_x]=event.start[0]-Math.sin(event.yaw)*14;
  c[C.drone_z]=event.start[2]+Math.cos(event.yaw)*14;
  const gates=event.gates.flat();
  new Float32Array(this.k.e.memory.buffer,this.course,gates.length).set(gates);
  this.count=event.gates.length;
  const old=this.player.data.records[event.id];
  this.ghost.open(event.id,this.player,rival?.clip.duration??(this.count?old?.time:undefined),rival?.clip,!!this.pacer);
  if(event.stations){
   c[C.extension]=guest||replay&&old?0:6;
   this.tune(c);
  }
  if(guest)c[C.limit]=guest.clip.duration;
  else if(replay&&old&&old.time>0)c[C.limit]=old.time;
 }
 chip(id:number){
  this.newChips.add(id);this.state[C.chips]=this.newChips.size;
 }
 tick(mask:number,go:boolean,rider=this.k.rider){
  if(!this.event)return;
  const state=this.state;
  if(go)state[C.launch]=1;
  if(!state[C.launch])return;
  const before=state[C.reached];
  const awards=rider[R.serial]-state[C.last_serial];
  if(awards>0)this.styles.add(rider[R.last]);
  if(awards>1)this.styles.add(rider[R.prev1]);
  if(awards>2)this.styles.add(rider[R.prev2]);
  if(awards>3)this.styles.add(rider[R.prev3]);
  this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,mask);
  if(state[C.reached]>before){
   if(this.event.steps){this.setStep(state);return}
   this.approachStep=0;
   const elapsed=state[C.elapsed],split=(this.opponent?.splits??this.pacer?.splits??this.player.data.records[this.event.id]?.splits)?.[before];
   this.splits[before]=elapsed;
   if(this.event.stations&&state[C.stage_count]>this.signals.length){
    const earned=state[C.value]>=state[C.target];
    this.signals.push(earned);this.lastStop=elapsed;
    if(earned)this.k.e.ac_reward(this.k.p,61,305);
    this.tune(state);
   }
   if(split&&Number.isFinite(split)){
    this.gap=elapsed-split;
    this.gapUntil=elapsed+2;
   }
  }
  if(state[C.reached]>before&&state[C.reached]%3===0&&state[C.elapsed]!==this.lastStop)this.k.e.ac_reward(this.k.p,56,86);
  if(this.count&&this.samples++%6===0)this.ghost.tape.append(this.k.rider);
 }
 finish():Result|undefined {
  const a=this.event;
  if(!a)return;
  const c=this.state;
  if(!c[C.outcome])return;
  this.k.e.ac_bank(this.k.p);
  const data=this.player.data,win=c[C.outcome]===1;
  const p=this.k.rider;
  const elapsed=c[C.elapsed],score=Math.floor(p[R.bank]),chain=c[C.best_chain];
  const detail:RunDetail={
   distance:p[R.distance],speed:p[R.max_speed]*3.6,air:c[C.in_air],jumps:p[R.jump_count],landings:p[R.land_count],
   falls:p[R.fail_count],grind:p[R.rail_m],manual:p[R.manual_m],wall:p[R.wall_m],boost:p[R.boost_m],
   styles:this.styles.size,tricks:c[C.tricks]
  };
  const old=data.records[a.id];
  const opponent=this.opponent,pacer=this.pacer;
  const personal=!opponent&&win&&(!old||(a.kind===11?chain>old.chain||chain===old.chain&&score>old.score:
   a.gates.length>0||a.steps?elapsed<old.time:score>old.score));
  const rep=this.player.rep;
  if(personal){
   data.records[a.id]={score,time:elapsed,ticks:c[C.ticks],chain,skater:this.player.active,splits:this.splits.slice()};
   if(a.gates.length)this.ghost.save(a.id,this.player,elapsed);
  }
  if(!opponent&&win&&a.stations){
   // The fastest tape and the cleanest set of signals can be different rides.
   data.records[a.id].signals=Math.max(old?.signals??0,c[C.signals]);
  }
  if(!opponent&&win&&a.index===51)data.story=true;
  this.player.save();
  this.event=undefined;this.opponent=undefined;this.pacer=undefined;
  return {opponent,pacer,signals:a.stations?this.signals.slice():undefined,detail,splits:this.splits.slice(),previous:opponent?.splits??pacer?.splits??old?.splits??[],event:a,win,personal,why:win?a.ending:outcomes[-c[C.outcome]-1],elapsed,score,chain,rep:this.player.rep-rep};
 }
 describe(){
  const a=this.event,c=this.state;if(!a)return '';
  if(a.steps){
   const step=a.steps[c[C.reached]];
   return step?stepName(step,c[C.value]):'Line complete';
  }
  const stop=this.station;
  if(stop){
   const n=Math.min(c[C.reached]+1,a.gates.length);
   return 'Gate '+n+'/'+a.gates.length+'   •   '+(c[C.value]>=stop.target?'✓ Signal ready':challenge(stop,c[C.value]));
  }
  if(a.kind===11){
   const best=this.player.data.records[a.id]?.chain;
   return (c[C.best_chain]?c[C.best_chain]+' in a row':'Land your first move')+(best?'   •   Best '+best:'');
  }
  let line=a.gates.length?((a.kind===3||a.kind===4)?'Wall ':'Gate ')+Math.min(a.gates.length,c[C.reached]+1)+' / '+a.gates.length:'';
  if(a.goal)line+=(line?'   •   ':'')+goals[a.goal]+' '+Math.floor(c[C.value])+' / '+a.target;
  if(a.kind===2)line+='   •   Parcel '+(3-c[C.damage])+'/3';
  if(a.kind===7)line+='   •   Scan '+Math.round(c[C.alert]*100)+'%';
  return line;
 }
 draw(q:Queue,p:Float32Array,t:number,phase=0){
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
   const floor=y===-1?(x>-110&&x<110&&z<-475&&z>-675?16:0):y;
   const stop=this.station;
   const live=stop&&stop.end===i+1;
   const color=live?(c[C.value]>=stop.target?0x35ffbc:0xff47aa):near?0xffec00:0x20eaff;
   const heading=Math.atan2(p[R.x]-x,p[R.z]-z);
   const size=near?1.5:.79;
   const top=floor+2.1+Math.sin(t*4+i)*.21;
   q.part(21,x,top,z,size,size,.39,color,12,heading,0,t*.88);
   if(live){
    for(let ring=0;ring<3;ring++){
     const phase=((this.player.settings.reduced?0:t*.76)+ring/3)%1;
     q.part(7,x,floor+3.95+phase*2.9,z,1+phase*3,.11,1+phase*3,color,12);
    }
   }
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
  if(this.count)this.ghost.draw(q,p,c[C.elapsed]+Math.min(0,Math.max(-1/120,phase)));
 }
}
