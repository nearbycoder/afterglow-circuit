// Record the home crew using the shipping simulation. Inputs change every four
// physics ticks. The only variation at spawn is a lane beside the player.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'fflate';
import {Bench,engine} from '../tests/bench';
import {Action} from '../game/bindings';
import {angle,clamp} from '../game/camera';
import {C,R} from '../game/schema';
import {writeRace} from '../game/racefile';
import {races} from '../worlds/courses';
import {crew} from '../website/lib/catalog';

const Grab=Action.Grab,Spin=Action.Spin,Flip=Action.Flip,Special=Action.Special;
const Jump=Action.Jump,Manual=Action.Manual;
type Line=[lane:number,cruise:number,moves:Record<number,Action>];
// Each key is the number of gates already passed. Riders break out of
// a manual at the next gate, or earlier if they lose their line.
const lines:Line[]=[
 [-2.7,16.8,{1:Flip,6:Special}],
 [ 2.6,16.6,{2:Grab,4:Manual,7:Flip}],
 [-2.8,16.4,{2:Spin,6:Grab}],
 [ 2.5,16.1,{1:Flip,3:Special,7:Spin}],
 [-2.4,17.1,{2:Spin,5:Grab,8:Special}],
 [ 2.7,15.7,{1:Manual,3:Flip,6:Special}],
 [-2.6,16.8,{1:Spin,7:Jump}],
 [ 2.5,17.8,{1:Special,4:Spin,7:Flip}],
 [-2.6,11.9,{2:Special,5:Flip,8:Grab}],
 [ 2.6,14.27,{1:Grab,4:Spin,6:Manual}],
 [-2.7,17.2,{2:Grab,5:Manual,8:Spin}],
 [ 2.5,14.8,{1:Flip,3:Manual,6:Spin}]
];
const b=new Bench(await engine());
b.dynamic=true;
const path='website/public/game/rivals';
const tapes:Uint8Array[]=[],ticks:number[]=[];
for(const a of races){
 const id=a.rival!,name=crew[id].nick;
 const [lane,max,moves]=lines[id];
 b.player.data.skater=id;
 b.start({...a,start:[a.start[0]+lane,a.start[1],a.start[2]]});
 let popped=-1;
 for(let i=0;i<a.seconds*30&&!b.run.state[C.outcome];i++){
  const p=b.p,g=b.run.gate!,n=b.run.state[C.reached],after=a.gates[n+1];
  const mode=p[R.mode],speed=p[R.speed];
  // Shallow outside line for the sprints. Don't aim down the player's
  // centreline, so the opponent remains readable when almost level.
  const dx=g[0]+(a.kind===5?lane*(n%4<2?.82:-.52):0)-p[R.x],dz=g[2]-p[R.z];
  const diff=angle(Math.atan2(dx,-dz)-p[R.yaw]),yaw=Math.abs(diff);
  const bend=after?Math.abs(angle(Math.atan2(after[0]-g[0],g[2]-after[2])-p[R.yaw])):0;
  const corner=bend<.52?max:Math.sqrt(Math.max(0,Math.hypot(dx,dz)-7)*35+65);
  const target=Math.min(max,corner);
  const gas=yaw>1.03?-1:yaw>.63&&speed<target?0:clamp((target-speed)*.64,-1,1);
  const steer=clamp(diff*3.95,-1,1),unit=Math.max(1,Math.hypot(gas,steer));
  let tap=0,hold=0;
  if(mode===2&&(yaw>.42||Math.abs(p[R.balance])>.7)||mode===3&&yaw>.7||
     i>25&&speed<2.4&&yaw<1.05&&i%13===0)tap=Jump;
  else if(moves[n]===Manual&&yaw<.48)hold=Manual;
  else if(moves[n]&&moves[n]!==Manual&&mode===0&&yaw<.34&&popped!==n){
   tap=moves[n];popped=n;
  }
  if(process.env.TRACE===name&&(i%15===0||tap)){
   console.log(name,(i/30).toFixed(1),n,mode,tap,Math.round(speed),yaw.toFixed(1),Math.round(dx),Math.round(dz));
  }
  // Light backward pressure trims speed on a rail. Pulling further
  // would dismount before the jump into the next turn.
  const throttle=gas/unit;
  const trim=mode===2&&throttle<-.1?Math.min(-.101,throttle/3):throttle;
  b.step([trim,steer/unit,hold,tap]);
 }
 const result=b.run.finish();
 const p=b.p;
 console.log(a.id,name,result?.elapsed.toFixed(3),p[R.jump_count]+' jumps',
  Math.round(p[R.rail_m])+' m grind',Math.round(p[R.manual_m])+' m manual',p[R.fail_count]+' falls');
 assert.ok(result?.win,name+' did not finish');
 assert.equal(p[R.fail_count],0,name+' fell during the recording');
 const record=b.player.data.records[a.id];
 const clip=await b.run.ghost.best(a.id,record);
 assert.ok(clip&&record.ticks&&record.skater===id);
 ticks[id]=record.ticks;
 tapes[id]=gzipSync(new Uint8Array(writeRace(a,record,clip)),{level:9,mtime:0});
}
assert.equal(tapes.filter(Boolean).length,crew.length);
mkdirSync(path,{recursive:true});
for(const [i,data] of tapes.entries())writeFileSync(path+'/'+i+'.bin',data);
writeFileSync('worlds/pace.json',JSON.stringify(ticks)+'\n');
