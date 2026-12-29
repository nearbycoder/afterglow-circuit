import {practiceMark,type Mark} from './practice';
import {inZone} from './space';
import {R} from './schema';
import type {Queue} from './mesh';
import type {City,Spot} from './space';
import type {Run} from './mission';
import type {Sparks} from './living';
import type {Point} from '../worlds/courses';
import {districts} from '../website/lib/catalog';
export type Waypoint=[...Point,number,number];
export class Markers{
 near=-1;venue=0;
 pin?:Waypoint;
 practice?:Mark;
 draft:Point[]=[];
 tracing=false;
 notify=(_s:string)=>{};
 collected=new Set<number>();
 constructor(readonly city:City,readonly run:Run,readonly sparks:Sparks){
  for(const id of run.player.data.chips)this.collected.add(id);
 }
 get target(){return this.run.gate||this.pin}
 setPin(x:number,y:number,z:number,r=5,wall=0){this.pin=[x,y,z,r,wall]}
 remember(){
  if(this.tracing||this.run.event){this.notify('Set a practice mark in free roam');return}
  const p=this.run.k.rider,zone=inZone(p[R.x],p[R.z]);
  const mark=this.city.zones.has(zone)?practiceMark(p,zone):undefined;
  if(!mark){this.notify('Set a mark on the ground or on a rail');return}
  this.practice=mark;
  this.notify('Practice mark   /   '+Math.round(p[R.speed]*3.6)+' km/h');
 }
 add(p:Float32Array){
  if(this.draft.length>=42){this.notify('Route full • open Routes to save');return}
  if(!this.tracing){this.notify('Start a route in the Routes menu first');return}
  const last=this.draft[this.draft.length-1];
  if(last&&Math.hypot(last[0]-p[R.x],last[2]-p[R.z])<3){this.notify('Move three metres between gates');return}
  this.draft.push([p[R.x],p[R.y],p[R.z]].map(n=>Math.round(n*100)/100) as Point);
  this.notify(this.draft.length===1?'Start marked  /  Skate three metres to place a gate':'Gate '+(this.draft.length-1)+' down');
 }
 collect(o:Spot,id:number,p:Float32Array){
  const run=this.run,player=run.player,newChip=!this.collected.has(id);
  run.k.e.ac_reward(run.k.p,58,o.type===12?246:78);
  this.sparks.burst(o.x,o.y,o.z,o.type===12?0xff139e:0xf8fb42,13);
  if(run.event&&(run.count||run.event.goal===11))run.chip(id);
  if(!newChip)return;
  this.collected.add(id);player.data.chips.push(id);
  const n=player.data.chips.length;
  if(o.type===12)this.notify('Secret pressing  /  '+player.secrets+' of 21');
  else if(n<=1||n%5===0)this.notify('Vinyl chips  /  '+n+' of 126   +1 rep');
  player.save();
 }
 sample(q:Queue,p:Float32Array,t:number,dt:number,here:number){
  this.near=-1;this.venue=0;
  const x=p[R.x],y=p[R.y],z=p[R.z],run=this.run,player=run.player;
  // A pickup feeds Flow. Give retries and ghost races the same opportunities
  // as a first ride, while a pressing enters the permanent collection once.
  const replay=!!run.event&&(!!run.count||run.event.goal===11),locals=districts[here];
  const distToStage=Math.hypot(x-locals.x-5,z-locals.z-94);
  if(player.lights[here])this.venue=Math.max(0,1-distToStage/32);
  if(this.pin&&!run.event){
   const [a,b,c,r,w]=this.pin;
   if(Math.hypot(x-a,z-c)<=r&&(b===-1||Math.abs(y-b)<3.5)){
    this.notify(w?'Remix wall  /  Ready to paint':'Waypoint reached');
    this.pin=undefined;
   }else{
    const h=b===-1?0:b;
    q.part(7,a,h+.15,c,4.5,.3,4.5,0xffeb00,12);
    q.part(21,a,h+2.1+Math.sin(t*3)*.17,c,1.22,1.22,.24,0xffeb00,12,t);
   }
  }
  for(const o of this.city.active){
   const dx=o.x-x,dz=o.z-z,dy=o.y-y;
   if(Math.abs(dx)>99||Math.abs(dz)>99)continue;
   const ds=dx*dx+dz*dz;
   if(o.type===10){
    const i=o.zone*3+o.id;
    if(ds<40&&Math.abs(dy)<3.48)this.near=i;
    const mural=player.data.murals[i];
    const phase=t*2.2+i;
    if(mural){
     if(mural.media===5||mural.media===3){
      q.part(21,o.x,o.y+2.72+.27*Math.sin(phase),o.z,1.44,1.17,.19,0x54ffed,12,t,.19,.28*Math.sin(phase));
      q.part(7,o.x,o.y+1.8,o.z,2.64,.66,2.64,0x35ffe6,12,0,0,Math.cos(phase)*.29);
     }
     if(ds<35&&dt>0&&p[R.speed]>7&&p[R.risk_cd]===0){
      run.k.e.ac_reward(run.k.p,55,115);p[R.risk_cd]=2.5;
     }
    }
    continue;
   }
   const id=o.zone*18+o.id;
   if(replay?run.newChips.has(id):this.collected.has(id))continue;
   if(ds<3.44&&Math.abs(dy-.95)<1.98&&dt>0){this.collect(o,id,p);continue}
   const h=o.y+Math.sin(t*2.6+o.id)*.115;
   const a=Math.atan2(x-o.x,z-o.z)+Math.sin(t*2.5+o.id*.77)*.92;
   const hue=this.collected.has(id)?0x35fcdc:o.type===12?0xff46b7:0xffea16;
   q.part(6,o.x,h,o.z,.81,.081,.81,0x101329,0,a,Math.PI/2);
   q.part(7,o.x,h,o.z,.81,.82,.81,hue,12,a,Math.PI/2);
   const front=o.z+.056*Math.cos(a),side=o.x+.056*Math.sin(a);
   q.part(21,side,h,front,.403,.403,.045,hue,12,a,0,t*1.2);
   if(ds<180)q.part(7,o.x,o.y-.85,o.z,.84,.43,.84,hue,5);
  }
  if(this.practice){
   const a=this.practice.approach;
   const px=a[R.x],py=a[R.y]+.065,pz=a[R.z],yaw=a[R.travel];
   if(Math.hypot(x-px,z-pz)<90){
    q.part(7,px,py,pz,2.4,.39,2.4,0x58ffd0,12);
    for(const sign of [-1,1])q.part(0,px+Math.cos(yaw)*sign*.28,py+.015,pz+Math.sin(yaw)*sign*.28,.86,.062,.185,0x58ffd0,12,-yaw-sign*.62);
   }
  }
  if(this.tracing)for(const [a,b,c] of this.draft)q.part(7,a,b+.15,c,4.2,.46,4.2,0x1bffee,12);
 }
}

