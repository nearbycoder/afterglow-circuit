// Compare the visible root shared by camera and skeleton with the actual
// rail contact. Hits must stay immediate, even if a jump follows next tick.
import assert from 'node:assert/strict';
import {engine,storage} from './bench';
import {R,R0} from '../game/schema';
import {Profile} from '../game/save';
import {Action} from '../game/bindings';
import {Playback} from '../game/playback';
const k=await engine(),p=k.rider,profile=new Profile(storage());
const playback=new Playback();
const at=(q:Float32Array)=>[q[R.x]+q[R.recoil_x],q[R.y]+q[R.recoil_y]];
const matrix=[
 [1,.89,1.04,0], // ordinary, wide and forced catches
 [2,1.46,1.07,0],
 [0,1.58,1.64,0],
 [0,1.55,.72,1.16], // diving off a roof, grab the rail below
 [1,.34,.42,.48],
 [0,.19,.12,0]
];
// A rising rail at boost speed can move the skater more than 16 cm
// vertically per tick. That is real velocity and must reach the pose.
for(const grade of [.49,.61,.78]){
 p.set(R0);p[R.mode]=2;p[R.y]=5;p[R.speed]=30;p[R.grade_z]=-grade;
 p[R.rail_tz]=-1;p[R.rail_length]=74;
 k.count=0;k.step(1,0,0,Action.Jump,0);
 assert.equal(p[R.mode],1);
 assert.ok(p[R.vy]>19.2);
 assert.ok(at(p)[1]>5.16,'uphill jump incorrectly smoothed');
}

const samples:number[]=[];
const frames=new Map<number,number>();
let slips=0,soon=0,cases=0;
for(let i=0;i<12;i++)for(const [assist,x,h,drop] of matrix)for(const side of [-1,1])for(const speed of [7,19,31]){
 const init=()=>{
  p.set(R0);
  profile.data.skater=i;profile.apply(p,k.outfit);
  p[R.x]=x*side;p[R.speed]=speed;p[R.assist]=assist;
  if(drop){p[R.mode]=1;p[R.y]=h+drop;p[R.vy]=-1.9}
  k.world.set([1,0,-1,0,50,2,200,0, 3,0,h,5,0,h,-75,0]);k.count=2;
  playback.ready=false;
 };
 const held=assist?0:Action.Grind;
 for(const hz of [30,60,90,120,144,240]){
  init();cases++;
  let prev=at(p),pos=0,peak=0;
  const endY=h+.063;
  for(let j=1;j<=Math.ceil(hz*.208);j++){
   const time=j*120/hz;
   while(pos<Math.floor(time)){
    playback.capture(p);k.step(1,0,held,0,0);pos++;
    assert.ok(p[R.mode]===2&&p[R.rail_count]===1&&Math.abs(p[R.x])<.001&&Math.abs(p[R.y]-endY)<.002,'immediate lock');
   }
   const q=playback.present(p,time-pos),now=at(q);
   const d=Math.hypot(now[0]-prev[0],now[1]-prev[1]);
   peak=Math.max(peak,d);
   const error=(a:number[])=>Math.hypot(a[0],a[1]-endY);
   assert.ok(error(now)<=error(prev)+.0001,'no overshoot');
   prev=now;
  }
  assert.ok(Math.abs(prev[0])<.009&&Math.abs(prev[1]-endY)<.009);
  frames.set(hz,Math.max(peak,frames.get(hz)??0));
  if(hz===60)samples.push(peak);
 }
 for(const delay of [1,2,4,8,13,17]){
  init();soon++;
  for(let j=0;j<delay;j++)k.step(1,0,held,0,0);
  const old=at(p)[1],v=p[R.speed];
  k.step(1,0,0,Action.Jump,0);
  assert.ok(p[R.mode]===1&&p[R.vy]>8&&p[R.speed]>v-.05&&p[R.jump_count]===1,'pop at speed');
  if(at(p)[1]<=old)slips++;
 }
}
samples.sort((a,b)=>a-b);
assert.equal(slips,0,'a rail pop must start lifting immediately');
for(const [hz,max] of frames)assert.ok(max*hz<23.5,hz+' Hz catches must ease into the line');
const fmt=(sizes:number[])=>sizes.map(d=>d.toFixed(3)).join('/');
console.log(cases+' rail catches, peak shift in m at '+[...frames.keys()].join('/')+' Hz '+fmt([...frames.values()]));
console.log('60 Hz p50/p95 '+fmt([samples[samples.length>>1],samples[Math.floor(.95*samples.length)]])+', '+slips+' descending frames on '+soon+' immediate rail jumps');
