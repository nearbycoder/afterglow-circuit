import assert from 'node:assert/strict';
import {R,R0} from '../game/schema';
import {Playback,FrameGate} from '../game/playback';
import {Action,Button,controls,button,PadReader,bindings,stick,padBits,padCommand} from '../game/bindings';
import {CameraGesture,Thumb} from '../game/gesture';
import {IntentQueue} from '../game/intent';
import {engine} from './bench';
const eps=(a:number,b:number,t=.0001)=>assert.ok(Math.abs(a-b)<t,`${a} ≠ ${b}`);

const queue=new IntentQueue();
queue.push(Action.Slide,-1,.1);
queue.brake(0,0);
assert.deepEqual(queue.first,{bits:Action.Slide,gas:-1,turn:.1});
queue.consume();
queue.push(Action.Slide,0,0);queue.brake(-1,.71);queue.brake(0,0);
assert.deepEqual(queue.first,{bits:Action.Slide,gas:-1,turn:.71});
queue.consume();
queue.push(Action.Jump,1,0);queue.push(Action.Flip,0,-1);queue.push(Action.Grab,1,1);
assert.deepEqual(queue.first,{bits:Action.Jump|Action.Flip,gas:0,turn:-1});
queue.consume();assert.deepEqual(queue.first,{bits:Action.Grab,gas:1,turn:1});
queue.clear();assert.equal(queue.pressed,0);

const reader=new PadReader();
const device=(index:number,axes:number[]=[],pressed:number[]=[],rt=0)=>({
 axes:[axes[0]||0,axes[1]||0,axes[2]||0,axes[3]||0],index,mapping:'standard',connected:true,
 buttons:Array.from({length:16},(_,i)=>({pressed:pressed.includes(i),value:pressed.includes(i)?1:i===Button.RT?rt:0}))
} as unknown as Gamepad);
for(const val of [-.08,0,.1]){
 const input=stick(val,.03,.16);
 assert.deepEqual(input,{x:0,y:0});
}
eps(Math.hypot(...Object.values(stick(.98,-.98))),1);
eps(stick(.91,0).x,stick(0,-.91).y*-1);
assert.equal(controls.KeyJ,controls.KeyZ);
assert.equal(controls.KeyV,Action.Special);
assert.equal(controls.ShiftLeft,padBits[Button.RT]);
for(const v of Object.values(bindings)){
 if('bit' in v){assert.equal(controls[v.key],v.bit);assert.equal(padBits[v.pad],v.bit)}
 else if(v.key!=='KeyP')assert.equal(padCommand[v.pad],v.key);
}
const poll=(...pads:(Gamepad|null)[])=>{reader.poll(pads,1/60);return reader.value};
const idle=device(0);
poll(null,idle);assert.equal(reader.moved,false);
const push=device(2,[.72,-.72],[Button.X,Button.A]);
const s=poll(idle,null,push);
assert.equal(s.id,2);assert.ok(button(s.edge,Button.X)&&button(s.edge,Button.A));
eps(s.x,-s.y);
assert.equal(poll(idle,null,push).edge,0);
for(let i=0;i<40;i++)poll(idle,null,push);
assert.equal(reader.moved,false,'a held direction must not steal keyboard focus');
assert.equal(poll(null,device(2,[],[],.33)).bits,0);
assert.ok(button(poll(device(2,[],[],.8)).edge,Button.RT));
assert.ok(button(poll(device(2,[],[],.23)).bits,Button.RT));
assert.ok(button(poll(device(2,[],[],.17)).released,Button.RT));
assert.equal(poll(idle).bits,0);assert.ok(reader.unplugged);
poll(null);assert.equal(reader.active,false);
// A stick moved gently over 2 s must register at high poll rates. A
// controller held still afterwards must leave the keyboard in control.
for(const hz of [60,120,165,240]){
 const test=new PadReader();
 let first=2;
 for(let i=0;i<=hz*2;i++){
  const amount=i/(hz*2);
  test.poll([device(0,[0,-amount])],1/hz);
  if(test.moved)first=Math.min(amount,first);
 }
 assert.ok(first>.15&&first<.27,'slow push lost at '+hz+' Hz');
 for(let i=0;i<20;i++){
  test.poll([device(0,[.005*(i%2),-.998])],1/hz);
  assert.equal(test.moved,false,'held stick stole focus');
 }
}
const gesture=new CameraGesture();
const at=(pointerId:number,clientX:number,clientY=40,pointerType='touch')=>({pointerId,clientX,clientY,pointerType});
assert.ok(gesture.begin(at(1,50)));
assert.deepEqual(gesture.move(at(1,56,44)),{x:6,y:4,zoom:0});
assert.equal(gesture.begin(at(2,130,44,'mouse')),false);
assert.ok(gesture.begin(at(3,156,44)));
assert.equal(gesture.begin(at(4,250)),false);
const inward=gesture.move(at(3,206,44))!;
const outward=gesture.move(at(1,6,44))!;
eps(inward.zoom+outward.zoom,-Math.log(2));
assert.equal(inward.x,0);assert.equal(outward.y,0);
gesture.end(1);
assert.deepEqual(gesture.move(at(3,210,50)),{x:4,y:6,zoom:0});
gesture.end(1);assert.ok(gesture.active);gesture.end(3);assert.equal(gesture.active,false);
assert.ok(gesture.begin(at(1,50)));assert.ok(gesture.begin(at(2,50)));assert.equal(gesture.move(at(1,50))?.zoom,0);
gesture.clear();assert.ok(!gesture.active&&!gesture.pinching);
for(const [w,h] of [[320,568],[390,844],[844,390],[768,1024],[1200,900]]){
 for(const right of [true,false]){
  const x=right?w*.8:w*.2,y=h*.8;
  assert.ok(Thumb.accepts(x,y,w,h,right));
  assert.ok(!Thumb.accepts(x,y,w,h,!right));
  assert.ok(!Thumb.accepts(w*.5,y,w,h,right));
  assert.ok(!Thumb.accepts(x,h*.3,w,h,right));
  const pad=new Thumb(x,y,36,true);
  assert.deepEqual(pad.drag(x,y),{x:0,y:0});
  for(let i=1;i<32;i++)eps(pad.drag(x,y-i*9).y,Math.max(-1,-i*.25));
  eps(pad.drag(x,y-279+72).y,1);
  const old=new Thumb(x,y,36,false);
  eps(old.drag(x,y-279).y,-1);eps(old.drag(x,y-279+72).y,-1);
  const diag=pad.drag(x+500,0);eps(Math.hypot(diag.x,diag.y),1);
 }
}
const probe=new Playback(),a=Float32Array.from(R0);
a[R.x]=2;a[R.yaw]=Math.PI-.12;probe.capture(a);
a[R.x]=3;a[R.yaw]=-Math.PI+.12;
const half=probe.present(a,.5);
eps(half[R.x],2.5);eps(Math.abs(half[R.yaw]),Math.PI);
a[R.x]=220;assert.equal(probe.present(a,0)[R.x],220);
assert.deepEqual(Array.from(probe.before.slice(0,3)),[2,0,0]);

// Simulate a steady cruise on level concrete. Mileage, orientation and
// score stay invariant at every refresh rate and every graphics cap.
const k=await engine(),p=k.rider;
k.world.set([1,0,-1,0,500,2,500,0]);k.count=1;
const hz=[30,50,60,75,90,100,120,144,165,240];
let reference:Float32Array|undefined;
for(const rate of hz){
 for(const cap of [0,30,60,120]){
  const frame=new Playback(),gate=new FrameGate();
  let steps=0,draws=0,priorT=0,priorZ=0,first=true;
  p.set(R0);p[R.speed]=17;
  const duration=6;
  for(let i=0;i<rate*duration;i++){
   const seconds=(i+1)/rate;
   const scaled=seconds*120;
   while(steps+1<=scaled+1e-8){
    frame.capture(p);
    k.step(steps<240?0:1,steps>360&&steps<450?.29:0,steps>=510&&steps<548?Action.Slide:0,
     steps===260?Action.Jump|Action.Spin:steps===297?Action.Grab:steps===334?Action.Jump:0);
    steps++;
   }
   if(!gate.due(i*1000/rate,cap))continue;
   draws++;
   const render=frame.present(p,scaled-steps);
   assert.ok(render.every(Number.isFinite));
   if(!first&&steps<220){
    const speed=(priorZ-render[R.z])/(seconds-priorT);
    eps(speed,render[R.speed],.049);
   }
   priorT=seconds;priorZ=render[R.z];first=steps<1;
  }
  assert.equal(draws,duration*Math.min(rate,cap||rate),`${rate} Hz at ${cap} FPS`);
  assert.equal(steps,720);
  if(reference)assert.deepEqual(p,reference);
  else reference=p.slice();
 }
}
console.log('Input edges, hot swap, trigger hysteresis, axis curves and 40 display/cap combinations passed.');
