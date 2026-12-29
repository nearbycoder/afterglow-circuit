import assert from 'node:assert/strict';
import {engine} from './bench';
import {Chase,screen,trafficWindow,angle} from '../game/camera';
import type {Input} from '../game/input';
import {R,R0} from '../game/schema';
import {blocked} from './chase';

const k=await engine();
const p=k.rider;
const shape=k.world;
p.set(R0);
k.count=1;
shape.set([7,0,1.81,3.5,3.26,3.1,12.2,0]);
const lens=new Chase();
const noLook={orbit:0,orbiting:false,tilt:0,zoom:0} as Input;
const view=lens.update(k,noLook,.016,16/9);
assert.ok(view[55]>2,'traffic that reaches the lens should open up');
shape[1]=9;
trafficWindow(view,shape,1,0,1,0);
assert.equal(view[55],0,'traffic outside the view corridor must keep its silhouette');
shape[1]=0;
shape[3]= -10;
trafficWindow(view,shape,1,0,1,0);
assert.equal(view[55],0,'a train beyond the skater stays opaque');
view[55]=1;
assert.equal(k.frame(0,2,5,0,0,1.6,1,36)[55],0,'a photo keeps the full carriage');

// Switchbacks, orbit release and high-speed approach to a bank. Repeat
// with the most compact and widest lenses in both display orientations.
let samples=0;
k.count=3;
shape.set([1,0,-1,0,80,2,80,0, 2,4.8,1.8,1,5,3.6,9,4, 4,-5.8,2.2,0,6,4.4,21,7]);
for(const fps of [30,60,90,120,144])for(const aspect of [390/844,16/9])for(const fov of [52,92]){
 const camera=new Chase();camera.fov=fov;
 p[R.speed]=24;
 let yaw=0;
 for(let i=0;i<fps*5;i++){
  const t=i/fps;
  const input={...noLook,orbiting:t>1&&t<4,orbit:t>1&&t<4?(t-1)*2.6:0,tilt:Math.sin(t*3)*.32,zoom:Math.cos(t*2)} as Input;
  p[R.yaw]=t>=.4&&t<2.8?Math.PI:0;
  p[R.z]=Math.sin(t*2)*3;
  const view=camera.update(k,input,1/fps,aspect);
  if(i)assert.ok(Math.abs(angle(camera.yaw-yaw))<=(input.orbiting?14:8.9)/fps+.00001);
  yaw=camera.yaw;
  assert.equal(blocked(shape,3,view[32],view[33],view[34]),-1,'orbit entered a ramp');
  const mid=screen(view,0,1,p[R.z]);
  assert.ok(mid.w>0&&mid.x>.04&&mid.x<.96&&mid.y>.02&&mid.y<.98,'skater lost during a camera move');
  samples++;
 }
}
console.log(samples+' camera samples across five refresh rates, two orientations and both field-of-view limits');
