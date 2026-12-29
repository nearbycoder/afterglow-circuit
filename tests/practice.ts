import assert from 'node:assert/strict';
import {practiceMark} from '../game/practice';
import {R,R0} from '../game/schema';
import {Bench,engine} from './bench';
import {districts} from '../website/lib/catalog';

const b=new Bench(await engine()),p=b.p;
for(const mode of [1,3,6]){
 p.set(R0);p[R.mode]=mode;
 assert.equal(practiceMark(p,0),undefined);
}
p.set(R0);p[R.pivot]=.3;assert.equal(practiceMark(p,0),undefined);
p[R.pivot]=0;p[R.bail]=.1;assert.equal(practiceMark(p,0),undefined);
p[R.bail]=0;
assert.equal(practiceMark(p,-1),undefined);
const step=()=>{
 b.city.collisions(b.k,p[R.x],p[R.z]);
 b.k.step(1,0,0,0,0);
};
const axes=[R.x,R.y,R.z,R.yaw,R.travel,R.speed,R.wheel_angle];
let rails=0;
for(let id=0;id<12;id++){
 b.player.data.skater=id;
 for(const rail of [false,true]){
  p.set(R0);b.player.apply(p,b.k.outfit);
  if(rail){
   p[R.x]=-82;p[R.z]=districts[6].z+5.54;p[R.y]=16;p[R.yaw]=p[R.travel]=Math.PI/2;
   p[R.speed]=18;p[R.auto_balance]=1;
   for(let i=0;i<150;i++)step();
   assert.equal(p[R.mode],2);rails++;
  }else{
   p[R.z]=97;for(let i=0;i<91;i++)step();
   assert.equal(p[R.mode],0);
  }
  p[R.bank]=742;p[R.combo]=578;p[R.flow]=32;
  const mark=practiceMark(p,rail?6:0)!;
  for(const i of axes)assert.equal(mark.approach[i],p[i]);
  for(const i of [R.bank,R.combo,R.flow,R.trick_left,R.chain,R.best,R.distance,R.serial])assert.equal(mark.approach[i],0);
  for(let n=0;n<56;n++)step();
  const next=p.slice();
  p.set(mark.approach);b.player.apply(p,b.k.outfit);p[R.auto_balance]=1;
  for(let n=0;n<56;n++)step();
  for(const i of axes)assert.ok(Math.abs(p[i]-next[i])<.00001,'divergent approach, rider '+id+' channel '+i);
 }
}
console.log('24 repeatable approaches including '+rails+' mid-grind cable marks with clean scores and current outfits');
