import assert from 'node:assert/strict';
import {PadReader} from '../game/bindings';
import {RestReading} from '../game/sticks';
import {readSave,emptySave} from '../game/save';

const measure=(hz:number,a:number[],moved?:number[])=>{
 const reading=new RestReading(2);
 const dt=1/hz;
 for(let tick=0;tick<3*hz;tick++){
  const axes=Float32Array.from(tick>=hz&&moved?moved:a);
  const v=reading.add(2,axes,dt);
  if(v!==undefined)return v;
 }
 throw Error('Reading never finished');
};
for(const hz of [10,30,45,60,90,120,165,240]){
 assert.deepEqual(measure(hz,[.08,.06,-.15,.08]),[13,20]);
 assert.deepEqual(measure(hz,[0,0,0,0]),[6,6]);
 assert.deepEqual(measure(hz,[.18,0,.02,0],[.2,0,.09,0]),[23,12]);
 assert.equal(measure(hz,[0,0,0,0],[.12,0,0,0]),'moved');
 assert.equal(measure(hz,[0,0,0,.67]),'moved');
 const lost=new RestReading(0);
 assert.equal(lost.add(1,new Float32Array(4),1/hz),'disconnected');
}
const old=emptySave();
old.settings.deadzone=23;
const base=readSave(JSON.stringify(old,(k,v)=>k==='viewDeadzone'||k==='response'?undefined:v),true);
assert.equal(base.settings.deadzone,23);
assert.equal(base.settings.viewDeadzone,23);
assert.equal(base.settings.response,0);
const oldSettings={...base.settings};
for(const invalid of [{viewDeadzone:0},{viewDeadzone:39},{response:1.2},{response:3}]){
 const profile={...base,settings:{...oldSettings,...invalid}};
 assert.throws(()=>readSave(JSON.stringify(profile),true));
}
const pad=new PadReader();
pad.dead=.1;pad.viewDead=.19;
const value=(x:number,y=0)=>{
 pad.poll([{index:0,connected:true,buttons:Array.from({length:16},()=>({pressed:false,value:0})),
 axes:[x,y,x,y],mapping:'standard'} as unknown as Gamepad],1/120);
 return pad.value;
};
const u=value(.11,.12);
assert.ok(u.x>0&&u.y>0);assert.equal(u.rx,0);assert.equal(u.ry,0);
const mid=[0,1,2].map(mode=>{
 pad.response=mode;
 let px=0,rx=0;
 for(let i=0;i<=100;i++){
  const v=value(i*.01);
  assert.ok(v.x>=px&&v.rx>=rx);px=v.x;rx=v.rx;
 }
 assert.equal(px,1);assert.equal(rx,1);
 const m=value(.55);return [m.x,m.rx];
});
for(const i of [0,1])assert.ok(mid[1][i]>mid[0][i]&&mid[0][i]>mid[2][i]);
const bad=value(NaN,Infinity);
assert.equal(bad.x,0);assert.equal(bad.ry,0);
console.log('Both sticks, three response curves, noise, motion rejection and migration at eight polling rates passed');
