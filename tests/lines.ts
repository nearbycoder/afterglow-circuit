// Follow a route at normal difficulty with a virtual analogue stick and the
// public controls. No teleporting, time credits, position edits or gate skips.
import assert from 'node:assert/strict';
import {pace} from '../game/pacer';
import {readRace,writeRace} from '../game/racefile';
import {CameraTest} from './chase';
import {R,C} from '../game/schema';
import {angle,clamp} from '../game/camera';
import {campaign,sideEvents,type Activity} from '../worlds/courses';
import {districts} from '../website/lib/catalog';
import {engine,Bench,type Controls} from './bench';
import {course} from './rides';
import type {Stop} from '../worlds/approach';
let route:Stop[]=[],stage=-1,via=0;
const bench=new Bench(await engine());
const trace=process.env.TRACE;
const lenses=process.env.LENS?[new CameraTest(),new CameraTest('sweep'),new CameraTest('portrait')]:[];
const continuous=!!process.env.STORY;

bench.dynamic=!!process.env.LIVE;
function stick(job:Activity,i:number):Controls{
 const p=bench.p,c=bench.run.state;
 const center=districts[job.zone];
 const goal=bench.run.gate;
 const speed=p[R.speed],mode=p[R.mode],t=bench.time;
 let x=goal?.[0]??center.x,z=goal?.[2]??center.z-124;
 if(stage!==c[C.reached]){
  stage=c[C.reached];via=0;
  route=course(job,goal?.[4]||0);
 }
 let next=route[via];
 if(next&&Math.hypot(center.x+next[0]-p[R.x],center.z+next[1]-p[R.z])<2.45){
  via++;next=route[via];
 }
 if(next){x=next[0]+center.x;z=next[1]+center.z}
 const waypoints=route.length>0;
 const dx=x-p[R.x],dz=z-p[R.z],d=Math.hypot(dx,dz);
 const yaw=angle(Math.atan2(dx,-dz)-p[R.yaw]);
 const turn=clamp(yaw*4,-1,1);
 const rate=Math.abs(yaw);
 const slow=rate>.44&&d<20;
 let gas=rate>1.2||slow&&speed>9?-1:1;
 let hold=0,tap=0;
 let look=0;
 if(waypoints){
  look=clamp(yaw*.28,-.084,.084);
  if(next){
   const upcoming=route[via+1];
   const corner=Math.abs(angle(Math.atan2((upcoming?center.x+upcoming[0]:goal?.[0]??x)-x,z-(upcoming?center.z+upcoming[1]:goal?.[2]??z))-p[R.yaw]));
   if(corner>.67&&speed>Math.sqrt(38*Math.max(0,d-2)+38))gas=-1;
  }
  if([2,14].includes(job.goal)&&rate<.5)hold=16;
  if(job.goal===11&&mode!==2&&speed>14)gas=-.16;
  if(job.goal===11&&mode!==2&&speed>17)gas=-.96;
 }
 if(mode===2&&(Math.abs(yaw)>.46&&d>6||p[R.balance]>.77))tap=1;
 if(mode===3&&rate>.82)tap=1;
 if(speed<1.7&&t>1.5&&gas===1&&i%12===0)tap=1;
 if(mode===1&&p[R.double_used]===0&&p[R.airtime]>.33&&p[R.vy]<2.1&&(next?(next[2]??0)>p[R.y]+1:goal&&goal[1]>p[R.y]+1))tap=1;
 if(job.goal===6||job.goal===9||job.goal===8||job.goal===1||job.goal===7){
  if(mode===0||mode===2&&i%12===0)tap=32<<((i>>3)%4);
  if(mode===1&&p[R.trick_left]===0&&p[R.airtime]>.3)tap=32;
  if(mode===0)hold=8;
 }
 if(job.goal===7&&p[R.flow]>1)hold=2;
 if(job.goal===3)hold=8;
 if(job.goal===5&&speed>9)hold=4;
 if(job.goal===10&&t*c[C.rhythm]/60%1<.098)tap=1;
 return [gas,turn,hold,tap,look];
}
let passed=0,total=0,shared=0;
const riders=process.env.ROSTER?Array.from({length:12},(_,i)=>i):[Number(process.env.SKATER)||0];
for(const id of riders){
bench.player.data.skater=id;
let freshProfile=true;
for(const job of [...campaign,...sideEvents]){
 if(process.env.FILTER&&!job.id.match(process.env.FILTER))continue;
 total++;
 for(const lens of lenses)lens.reset();
 bench.start(job,!continuous||freshProfile);freshProfile=false;stage=-1;via=0;
 let p=bench.p,c=bench.run.state;
 const h=districts[job.zone];
 const state=()=>['pt'+via,'g'+c[C.reached]+'/'+job.gates.length,'v'+c[C.value].toFixed(1)+'/'+job.target,Math.round(p[R.x]-h.x),p[R.y].toFixed(1),Math.round(p[R.z]-h.z),'yaw',p[R.yaw].toFixed(2),'kmh',Math.round(p[R.speed]*3.6),'state',p[R.mode],c[C.outcome]].join(' ');
 let prev=0,old=0;
 for(let i=0;i<30*Math.min(job.seconds+1,Number(process.env.SECONDS_PER||70));i++){
  bench.step(stick(job,i));
  if(!p.length){p=bench.p;c=bench.run.state}
  for(const lens of lenses)lens.sample(bench.k,job.id+'@'+id,bench.time);
  if(trace&&(i%15===0||c[C.reached]>prev||via>old))console.log((i/30).toFixed(2),state());
  if(p[R.y]<-7||c[C.outcome])break;
  prev=c[C.reached];old=via;
 }
 const win=c[C.outcome]===1;
 if(win)passed++;
 if(trace||!win||process.env.ALL)console.log(win?'OK':'NO',job.id,'rider',id,job.title,bench.time.toFixed(1),state());
 if(win)bench.run.finish();
 if(win&&job.gates.length){
  const record=bench.player.data.records[job.id];
  if(job.rival!==undefined)assert.ok(record.time<pace(job),job.id+' too fast for rider '+id+' at '+record.time);
  const clip=await bench.run.ghost.best(job.id,record);
  assert.ok(clip,job.id);
  const copy=readRace(writeRace(job,record,clip));
  assert.equal(copy.event.id,job.id);
  assert.deepEqual(copy.splits,record.splits);
  assert.deepEqual(copy.clip.frames,clip.frames);
  shared++;
 }
 if(!p.every(Number.isFinite))throw Error('Non-finite motion: '+job.id);
}
if(continuous&&!process.env.FILTER){
 const data=bench.player.data;
 if(!data.story||bench.player.stage!==52||Object.keys(data.murals).length!==21||Object.keys(data.records).length!==157){
  console.log('Campaign stopped at',bench.player.stage,Object.keys(data.murals).length,'walls');process.exitCode=1;
 }
}
}
console.log(shared+' guest ghosts matched local routes, gates and animation frames');
console.log(passed+'/'+total+' rides finished with '+riders.length+' skater(s)');
if(passed!==total)process.exitCode=1;

for(const lens of lenses)lens.report();
