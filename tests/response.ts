import assert from 'node:assert/strict';
import {Action,Button} from '../game/bindings';
import {Input,keyRise} from '../game/input';
import {R,R0} from '../game/schema';
import {engine,storage} from './bench';
import {arrival,leavingCover} from '../game/arrival';

// Dispatch real input listeners at known points between polls. These are
// simulation timings. Browser presentation and physical I/O add latency.
const win=new EventTarget(),surface=new EventTarget(),thumb=new EventTarget();
const pad={
 index:0,connected:true,mapping:'standard',axes:[0,0,0,0],
 buttons:Array.from({length:16},()=>({pressed:false,value:0}))
};
Object.assign(globalThis,{window:win,document:{hidden:false},matchMedia:()=>({matches:false})});
Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>pad.connected?[pad]:[]}});
Object.assign(surface,{setPointerCapture(){},focus(){}});
Object.assign(thumb,{setPointerCapture(){},classList:{add(){},remove(){}}});
// The link press on the cover carries over to the first gamepad poll.
Object.assign(globalThis,{sessionStorage:storage()});
const launch=new AbortController();
for(const key of [Button.A,Button.Menu]){
 leavingCover('xbox',1<<key);
 const ride=new Input(surface as HTMLCanvasElement,launch.signal);
 assert.equal(ride.device,'xbox');assert.equal(arrival(),undefined);
 let pauses=0;ride.command=code=>{if(code==='Escape')pauses++};
 pad.buttons[key]={value:1,pressed:true};ride.poll(1/60);
 assert.equal(ride.held,0);assert.equal(ride.pressed,0);assert.equal(pauses,0);
 pad.buttons[key]={value:0,pressed:false};ride.poll(1/60);
 pad.buttons[key]={value:1,pressed:true};ride.poll(1/60);
 if(key===Button.A)assert.equal(ride.pressed,Action.Jump);
 else assert.equal(pauses,1);
 pad.buttons[key]={value:0,pressed:false};
}
launch.abort();
leavingCover('touch');assert.equal(arrival()?.device,'touch');assert.equal(arrival(),undefined);
sessionStorage.setItem('afterglow-circuit:launch','broken');
assert.equal(arrival(),undefined);
sessionStorage.setItem('afterglow-circuit:launch',JSON.stringify({device:'xbox',buttons:1,at:Date.now()-70000}));
assert.equal(arrival(),undefined);
const abort=new AbortController();
const input=new Input(surface as HTMLCanvasElement,abort.signal);
input.touchButton(thumb as HTMLElement,'Space');
const send=(el:EventTarget,name:string,data:object)=>el.dispatchEvent(Object.assign(new Event(name,{cancelable:true}),data));
const down=(code:string,repeat=false)=>send(win,'keydown',{code,repeat});
const up=(code:string)=>send(win,'keyup',{code});
const set=(b:Button,pressed:boolean)=>{pad.buttons[b]={pressed,value:+pressed}};
const tick=()=>input.poll(1/120);
const contact=(el:EventTarget,type:string,button=0)=>{
 const data={button,pointerId:1,pointerType:type,clientX:30,clientY:42};
 send(win,'pointerdown',data);send(el,'pointerdown',data);send(el,'pointerup',data);send(win,'pointerup',data);
};

pad.axes[1]=-1;set(Button.A,true);tick();
assert.equal(input.pressed,Action.Jump);input.consume();
contact(surface,'mouse');tick();
assert.equal(input.device,'keyboard');
assert.equal(input.gas,1);
assert.equal(input.held,Action.Jump);
down('KeyS');tick();assert.equal(input.gas,-1);
up('KeyS');tick();assert.equal(input.gas,1);
set(Button.X,true);tick();
assert.equal(input.pressed,Action.Grab,'focus changed with A already held');input.consume();
down('KeyW',true);tick();assert.equal(input.device,'xbox');
set(Button.A,false);set(Button.X,false);tick();
down('ShiftLeft');down('ShiftRight');tick();input.consume();
up('ShiftLeft');tick();assert.equal(input.held,Action.Boost);
up('ShiftRight');tick();assert.equal(input.held,0);
down('KeyZ');tick();input.consume();down('KeyJ');tick();
assert.equal(input.pressed,Action.Grab,'a deliberate new tap on an alias is a separate trick');
up('KeyJ');tick();assert.equal(input.held,Action.Grab);up('KeyZ');tick();
let lost=0;
input.disconnected=()=>{lost++};
pad.connected=false;tick();assert.equal(lost,1);
assert.equal(input.gas,0);assert.equal(input.held,0);assert.equal(input.pressed,0);
pad.connected=true;pad.axes[1]=0;tick();
set(Button.A,true);tick();input.clear();tick();
assert.equal(input.pressed,0);assert.equal(input.held,0);
set(Button.A,false);tick();

const k=await engine(),p=k.rider;
k.world.set([1,0,-1,0,500,2,500,0]);k.count=1;
const devices={
 keyboard:()=>{down('Space');up('Space')},
 mouse:()=>contact(surface,'mouse',1),
 touch:()=>contact(thumb,'touch'),
 xbox:()=>set(Button.A,true)
};
let seen=0;
for(const hz of [30,50,60,75,90,100,120,144,165,240])for(const pace of [1,.75,.5])for(const [device,jump] of Object.entries(devices)){
 for(let phase=0;phase<12;phase++){
  p.set(R0);input.clear();
  let debt=0,elapsed=0,first=-1;
  for(let i=0;i<phase+10;i++){
   if(i===phase)jump();
   input.poll(1/hz);
   if(i===phase){assert.equal(input.device,device==='mouse'?'keyboard':device);set(Button.A,false)}
   debt+=pace/hz;
   if(i>=phase&&first===-1)elapsed+=1/hz;
   while(debt>=1/120){
    const edge=input.pending;
    k.step(edge?.gas??input.gas,edge?.turn??input.turn,input.pressed|input.held,input.pressed);
    if(i>=phase&&first===-1){first=i;assert.equal(p[R.jump_count],1,device+' missed first available tick at '+hz+' Hz')}
    input.consume();debt-=1/120;
   }
  }
  assert.equal(p[R.jump_count],1);
  assert.ok(elapsed<=1/hz+1/(120*pace)+1e-6);
  seen++;
 }
}
// One short turn may start and end before the next simulation tick.
const skate=()=>{
 const edge=input.pending;
 p[R.key_rise]=input.keySteering?keyRise[0]:0;
 k.step(edge?.gas??input.gas,edge?.turn??input.turn,input.pressed|input.held,input.pressed);
 input.consume();
};
for(const [code,sign] of [['KeyA',-1],['ArrowRight',1],['KeyD',1],['ArrowLeft',-1]] as const){
 input.clear();p.set(R0);
 down(code);up(code);
 input.poll(1/240);tick();skate();
 assert.ok(sign*p[R.yaw]>0&&Math.abs(p[R.yaw])<.02);
 const ended=p[R.yaw];
 for(let n=0;n<12;n++){tick();skate()}
 assert.equal(p[R.yaw],ended);
 down(code);up(code);input.discardEdges();tick();skate();assert.equal(p[R.yaw],ended);
}
input.clear();p.set(R0);down('KeyD');down('KeyJ');up('KeyD');up('KeyJ');tick();skate();
assert.equal(p[R.trick],3,'a buffered right grab keeps its selection');
input.clear();p.set(R0);pad.axes[0]=1;tick();skate();
const full=p[R.yaw];
assert.ok(full>.022&&p[R.key_rise]===0);
down('KeyA');tick();skate();assert.ok(p[R.yaw]<full);up('KeyA');
const left=p[R.yaw];tick();skate();assert.ok(p[R.yaw]-left>.022,'the held stick resumes at full speed');
assert.equal(p[R.key_rise],0);
pad.axes[0]=0;tick();input.clear();p.set(R0);
down('KeyD');up('KeyD');win.dispatchEvent(new Event('blur'));tick();skate();assert.equal(p[R.yaw],0);
// A flick can start and end before the next step on a touch panel.
const joystick=new EventTarget();
const style={transform:'',translate:''};
Object.assign(joystick,{setPointerCapture(){},style,firstElementChild:{style},
 classList:{add(){},remove(){},toggle(){}},
 getBoundingClientRect:()=>({x:0,y:0,width:100,height:100})});
Object.assign(surface,{clientWidth:800,clientHeight:400});
input.joystick(joystick as HTMLElement);
const flick=(sign:number,cancel=false)=>{
 const xyz={pointerType:'touch',pointerId:5,clientX:50+36*sign,clientY:50};
 send(win,'pointerdown',xyz);
 (joystick as HTMLElement).onpointerdown!(xyzWithEvent(xyz,'pointerdown'));
 const name=cancel?'onpointercancel':'onpointerup';
 (joystick as HTMLElement)[name]!(xyzWithEvent(xyz,name.slice(2)));
};
function xyzWithEvent(xyz:object,type:string){
 return Object.assign(new Event(type,{cancelable:true}),xyz) as PointerEvent;
}
for(const sign of [-1,1]){
 for(const device of ['touch','xbox']){
  p.set(R0);input.clear();
  if(device==='touch')flick(sign);
  else{pad.axes[0]=sign;input.poll(1/240);pad.axes[0]=0}
  input.poll(1/240);tick();skate();
  assert.ok(sign*p[R.yaw]>.022,device+' missed a short stick correction');
  const at=p[R.yaw];
  for(let n=0;n<12;n++){tick();skate()}
  assert.equal(p[R.yaw],at);
 }
 input.clear();p.set(R0);pad.axes[0]=sign;tick();skate();
 const at=p[R.yaw];input.poll(1/240);pad.axes[0]=0;tick();skate();
 assert.equal(p[R.yaw],at,'a direction already applied must stop as soon as it is released');
 input.clear();p.set(R0);flick(sign,true);tick();skate();assert.equal(p[R.yaw],0);
 flick(sign);input.discardEdges();tick();skate();assert.equal(p[R.yaw],0);
 flick(sign);down('KeyJ');up('KeyJ');tick();skate();
 assert.equal(p[R.trick],1,'a released direction cannot change a later grab');
}
abort.abort();
console.log(seen+' first-tick jumps at 30–240 Hz, mixed device holds, short stick flicks, key aliases, brake override and disconnect passed');
