import assert from 'node:assert/strict';
import {RideHistory,Replay,memoryTicks,hz} from '../game/history';
import {R,R0} from '../game/schema';
import {Action} from '../game/bindings';
import {City,Zone} from '../game/space';
import {framing} from '../game/snap';
import {campaign} from '../worlds/courses';
import {Bench,engine} from './bench';

const h=new RideHistory(),replay=new Replay(h),rider=new Float32Array(R0);
const stage=new City();
const neutral=new Float32Array(R0.length);
const angles=['Front','Side','Above','Follow'];
for(let i=0;i<8;i++){
 for(const aspect of [320/568,390/844,16/9,21/9]){
  const shot=framing(i,neutral,aspect,stage);
  assert.equal(shot.name,angles[i%4]);
  assert.ok(shot.range>=3.4&&shot.range<8&&Number.isFinite(shot.yaw));
 }
}
const front=framing(0,neutral,16/9,stage);
stage.zones.set(0,new Zone({index:0,pieces:new Float32Array(),
 shapes:new Float32Array([1,-1.65,1,-2.9,2,5,1,0])}));
const opposite=framing(0,neutral,16/9,stage);
assert.equal(opposite.yaw,-front.yaw,'find a clear shoulder before pulling into a wall');
assert.equal(opposite.range,front.range);
stage.zones.clear();neutral[R.mode]=1;neutral[R.spin]=1.42;neutral[R.flip]=Math.PI;
assert.ok(Math.abs(framing(0,neutral,16/9,stage).yaw-(front.yaw-1.42+Math.PI))<1e-5);
assert.equal(framing(3,neutral,16/9,stage).yaw,0);
replay.toggle();assert.ok(!replay.enabled);
const ticks=memoryTicks*4;
for(let i=0;i<=ticks;i++){
 rider[R.x]=i*.12;rider[R.age]=i/hz;
 h.push(rider,51+i/hz,.25,.125);
}
assert.equal(h.last,memoryTicks);
const oldest=ticks-memoryTicks;
for(let i=0;i<=memoryTicks*2;i++){
 const {pose,time,day,rain}=h.frame(i/2);
 assert.ok(Math.abs(pose[R.x]-(oldest+i/2)*.12)<.00006);
 assert.ok(Math.abs(time-51-(oldest+i/2)/hz)<1e-6);
 assert.equal(day,.25);assert.equal(rain,.125);
 pose.fill(-1); // Never hand the rendering code the stored state.
}
assert.equal(h.frame(0).pose[R.age],oldest/hz);
h.clear();assert.ok(!h.ready);
const b=new Bench(await engine());
b.start(campaign[0]);b.dynamic=true;
for(let i=0;i<4*hz;i++){
 const press=i===145?Action.Grab:i===198?Action.Spin:0;
 b.step([1,0,0,press],1);
 h.push(b.p,b.time,.58,.4);
}
const before=b.p.slice(),run=b.run.state.slice(),colliders=b.k.world.slice(),n=b.k.count;
replay.toggle();
assert.ok(replay.enabled&&replay.marks.length>=2&&replay.move());
assert.ok(h.frame(replay.cursor).pose[R.trick_left]>0,'start on a move');
replay.jump(-1);replay.seek(-20);assert.equal(replay.cursor,0);
for(const speed of [.5,1,.25]){
 assert.equal(replay.rate,speed);
 for(const rate of [30,60,90,120,144,240]){
  replay.seek(0);replay.play();
  for(let j=0;j<rate;j++){
   replay.tick(1/rate);
   const frame=h.frame(replay.cursor);
   assert.ok(Math.abs(frame.pose[R.age]-(replay.cursor+1)/hz)<.001);
   assert.ok(frame.pose.every(Number.isFinite));
  }
  assert.ok(Math.abs(replay.cursor-hz*speed)<.001);
  replay.seek(0);
 }
 replay.changeRate();
}
for(let i=0;i<replay.last;i+=9){
 replay.seek(i);
 const {pose,time}=h.frame(i);
 b.queue.clear();
 b.moving.sample(b.city,b.queue,time,b.lights,145,pose);
 assert.ok(b.k.figure(pose).length>1200);
 assert.ok(b.k.figure(pose).every(Number.isFinite));
}
assert.deepEqual(b.p,before);assert.deepEqual(b.run.state,run);
assert.equal(b.k.count,n);assert.deepEqual(b.k.world,colliders);
replay.seek(replay.last-1);replay.play();replay.tick(1);assert.ok(!replay.playing);
assert.equal(replay.lag,0);replay.play();assert.equal(replay.cursor,0);
replay.toggle();assert.ok(!replay.playing&&!replay.enabled);
console.log('Photo replay wraps after 960 ticks and keeps street, contracts and contacts isolated at all 18 speed and display pairings.');
