import assert from 'node:assert/strict';
import {readSave} from '../game/save';
import {relays} from '../worlds/relays';
import {districts} from '../website/lib/catalog';
import {engine,Bench,type Controls} from './bench';
import {angle,clamp} from '../game/camera';
import {R,C} from '../game/schema';
import {CameraTest,blocked} from './chase';
import {inZone} from '../game/space';
import {Action} from '../game/bindings';
import {keyRise,pushZone} from '../game/input';
import {readRace,writeRace} from '../game/racefile';

const b=new Bench(await engine());
b.dynamic=!!process.env.LIVE;
const lens=process.env.LENS?new CameraTest():undefined;
const skaters=process.env.ROSTER?Array.from({length:12},(_,k)=>k):[+(process.env.SKATER||0)];
const trace=!!process.env.TRACE,style=!!process.env.STYLE;
const keys=Number(process.env.KEYS||0);
const device=keys?'keyboard':process.env.STICK||'direct';
const steady=device!=='direct';
const zone=device==='xbox'?pushZone(0,false):device==='touch'?pushZone(0,true):device==='wide'?pushZone(4,true):0;
function apply(p:Float32Array){
 p[R.key_rise]=keys?keyRise[0]:0;
 p[R.push_zone]=zone;
}
let runs=0,wins=0,frames=0,hits=0,stops=0;
const street=(v:number)=>+v.toFixed(1);
for(const a of relays){
 if(process.env.FILTER&&!a.id.match(process.env.FILTER))continue;
 const districtsSeen=new Set<number>();
 let length=0,from=a.start;
 const risks=[];
 for(const [i,g] of a.gates.entries()){
  const [x,y,z]=g;
  const id=inZone(x,z);
  assert.ok(id>=0);
  districtsSeen.add(id);
  length+=Math.hypot(x-from[0],y-from[1],z-from[2]);from=[x,y,z];
  const shapes=b.city.zones.get(id)!.data.shapes;
  if(blocked(shapes,shapes.length/8,x,y+1.2,z)!==-1)risks.push(i+1);
 }
 if(!process.env.ROSTER||risks.length)console.log(a.id,a.title,a.gates.length,street(length)+'m',districtsSeen.size,'districts',risks.length?'embedded '+risks.join(','):'');
 assert.ok(a.gates.length<=96);
 assert.deepEqual(risks,[],'No gate may be buried in geometry');
 assert.equal(a.stations!.at(-1)!.end,a.gates.length);
 for(const id of skaters){
  b.player.data.skater=id;
  b.start(a);runs++;lens?.reset();
  let best=Infinity,at=0,start=0,was=-1,stamp=0;
  const p=b.p,c=b.run.state;
  const tape:Controls[]=[];
  let leftRight=0,forward=0;
  apply(p);
  const describe=()=>{
   const d=districts[Math.max(0,inZone(p[R.x],p[R.z]))],g=b.run.gate;
   return [street(b.time),'gate',c[C.reached]+1,d.short,'pos',street(p[R.x]-d.x),street(p[R.y]),street(p[R.z]-d.z),'target',g?[g[0]-d.x,g[2]-d.z].join(','):'end','heading',street(p[R.yaw]),'speed',street(p[R.speed]),'mode',p[R.mode],'bails',p[R.fail_count]].join(' ');
  };
  for(let i=0;i<a.seconds*30;i++){
   const g=b.run.gate!;
   const no=c[C.reached],mode=p[R.mode],speed=p[R.speed];
   const dx=g[0]-p[R.x],dz=g[2]-p[R.z],dist=Math.hypot(dx,dz);
   if(was!==no){was=no;start=i;best=dist;at=i}
   if(dist<best-.85){best=dist;at=i}
   // Four moving carriages can occupy a crossing for more than four
   // seconds. Keep looking for the exit within the actual event clock.
   if(i-at>225||i-start>299||p[R.y]<-5)break;
   const diff=angle(Math.atan2(dx,-dz)-p[R.yaw]);
   const aim=Math.abs(diff);
   const next=a.gates[no+1];
   const bend=next?Math.abs(angle(Math.atan2(next[0]-g[0],g[2]-next[2])-p[R.yaw])):0;
   const speedLimit=bend<.47?26:Math.sqrt(Math.max(0,dist-6)*42+105);
   let gas=aim>1.03||speed>speedLimit+.6?-1:aim>.63?.1:1;
   let turn=clamp(diff*3.95,-1,1),hold=0,tap=0;
   const jump=mode===2&&(aim>.42||p[R.balance]>.74)||mode===3&&aim>.7||
    mode===1&&p[R.airtime]>.32&&!p[R.double_used]&&g[1]>p[R.y]+1&&p[R.vy]<1.8||
    i>21&&speed<2.4&&aim<1.05&&i%13===0;
   if(jump)tap=Action.Jump;
   const s=b.run.station!;
   if(style&&c[C.value]<s.target){
    const straight=aim<.16&&gas>0&&(bend<.37||dist>21);
    if(s.skill==='grind'&&aim<.3)hold=Action.Grind;
    if(s.skill==='manual'&&speed>4&&aim<.45)hold=Action.Manual;
    if(s.skill==='drift'&&speed>9&&straight)hold=Action.Slide;
    if(s.skill==='boost'&&straight&&p[R.flow]>2)hold=Action.Boost;
    if(['score','tricks','air'].includes(s.skill)||s.skill==='boost'&&p[R.flow]<5){
     if(mode===0&&straight&&i-stamp>19&&speed>5){tap=Action.Jump;stamp=i}
     // The direct run stresses late presses. In the other passes
     // start the spin near takeoff so the rider can finish it.
     else if(mode===1&&i-stamp>4&&(!steady||p[R.vy]>-1.7)){tap|=i%2===0?Action.Flip:Action.Spin;stamp=i}
    }
   }
   const look=process.env.AIM?clamp(diff*.28,-.103,.103):0;
   const magnitude=Math.max(1,Math.hypot(gas,turn));
   const sample:Controls=[gas/magnitude,turn/magnitude,hold,tap,look];
   if(keys){
    // Reconsider full keyboard presses every N samples without sub-key
    // corrections. The default test uses 100 ms for each decision.
    if(i%keys===0){
     leftRight=aim>.015+keys*.014?Math.sign(diff):0;
     forward=gas===.1?0:gas;
    }
    sample[0]=forward;sample[1]=leftRight;
   }
   if(trace&&(i%15===0||start===i))console.log(describe());
   const previous=b.run.signals.length,amount=c[C.value];
   if(id===0&&style)tape.push(sample);
   b.step(sample);frames++;
   if(style&&previous<b.run.signals.length&&!b.run.signals[previous])console.log('Weak signal',a.id,id,s.name,s.skill,street(amount),s.target);
   lens?.sample(b.k,a.id+'@'+id,b.time);
   if(c[C.outcome])break;
  }
  if(c[C.outcome]!==1){
   console.log('MISS',a.id,id,describe());continue;
  }
  if(!process.env.ROSTER||trace)console.log('OK',a.id,id,describe());
  wins++;
  const result=b.run.finish()!;
  const record=b.player.data.records[a.id];
  const collected=result.signals!.filter(Boolean).length;
  assert.equal(c[C.stage_count],a.stations!.length);
  assert.equal(c[C.signals],collected);
  assert.equal(c[C.limit],a.seconds+6*collected);
  assert.equal(record.signals,collected);
  hits+=collected;stops+=a.stations!.length;
  assert.equal(result.splits.length,a.gates.length);
  const clip=await b.run.ghost.best(a.id,record);
  assert.ok(clip);
  const copy=readRace(writeRace(a,record,clip));
  assert.deepEqual(copy.splits,result.splits);assert.deepEqual(copy.clip.frames,clip.frames);
  if(id===0&&style){
   const saved=JSON.stringify(b.player.data);
   assert.equal(readSave(saved,true).records[a.id].signals,collected);
   b.start(a,false);b.run.start(a,copy);
   apply(p);
   for(const input of tape)b.step(input);
   assert.equal(c[C.limit],record.time);
   assert.equal(c[C.elapsed],record.time);
   assert.equal(c[C.outcome],1);
   assert.equal(c[C.signals],collected);
   assert.equal(b.run.finish()?.personal,false);
   assert.equal(JSON.stringify(b.player.data),saved);
  }
 }
}
console.log(wins+'/'+runs+' '+device+' radio relays, '+frames+' street samples, '+hits+'/'+stops+' signals');
lens?.report();
assert.equal(wins,runs);
if(style)assert.equal(hits,stops);
