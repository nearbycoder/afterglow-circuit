import assert from 'node:assert/strict';
import {engine,storage} from './bench';
import {Profile} from '../game/save';
import {keyRise} from '../game/input';
import {R,R0} from '../game/schema';
import {angle} from '../game/camera';

// Sample a player making discrete steering decisions, with both short
// corrections on a straight and bigger changes of direction across lanes.
// Each course starts at cruising speed. All turns use the Wasm controller.
const k=await engine(),p=k.rider,profile=new Profile(storage());
k.world.set([1,0,-1,0,800,2,800,0]);k.count=1;
const lanes=[
 [0,1.4,-2.2,1.1,-3.5,2,.5,3,1.2,-1.4,0],
 [3,5,0,-6,-3,2,4,8,2,-5,-2],
 [0,0,6,0,-4,0,4,0,5,0,6]
];
function measure(rise:number){
 const errors:number[]=[];
 let corrections=0;
 for(let rider=0;rider<12;rider++)for(const lane of lanes)for(const dwell of [6,8,10,12,14,16,18,20]){
  profile.data.skater=rider;
  p.set(R0);profile.apply(p,k.outfit);
  p[R.speed]=19.8;p[R.key_rise]=rise;
  let next=0,turn=0;
  for(const [i,x] of lane.entries()){
   const target=-(i+1)*29;
   for(let n=0;target<p[R.z]&&n<470;n++){
    if(next--<=0){
     next=dwell-1;
     const heading=Math.atan2(x-p[R.x],Math.max(8,p[R.z]-target));
     const delta=angle(heading-p[R.yaw]);
     const direction=Math.abs(delta)<dwell/120*.78?0:Math.sign(delta);
     if(direction&&turn!==direction)corrections++;
     turn=direction;
    }
    k.step(1,turn);
   }
   assert.ok(p[R.z]<=target,'lost the lane');
   errors.push(Math.abs(x-p[R.x]));
  }
 }
 errors.sort((a,b)=>a-b);
 return {mean:errors.reduce((a,b)=>a+b,0)/errors.length,p95:errors[Math.floor(.95*errors.length)],corrections,n:errors.length};
}
const [progressive,instant,fine]=keyRise.map(measure);
for(const result of [progressive,fine]){
 assert.ok(result.mean<.85*instant.mean);
 assert.ok(result.p95<instant.p95);
 assert.ok(result.corrections<.65*instant.corrections);
}
const report=({mean,p95,corrections}:typeof instant)=>[mean.toFixed(3),p95.toFixed(3),corrections].join('/');
console.log(instant.n+' gates per keyboard curve, mean and p95 error (m) and corrections. Instant '+report(instant)+', progressive '+report(progressive)+', fine '+report(fine));
