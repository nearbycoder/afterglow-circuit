import assert from 'node:assert/strict';
import {Foreground,obstruction,liveInfo} from '../game/crowd';
import {Bench,engine} from './bench';
import {liveCapacity} from '../game/living';
import {districts} from '../website/lib/catalog';
import {R} from '../game/schema';

const b=new Bench(await engine()),k=b.k,p=b.p;
const eye=new Float32Array(56),fg=new Foreground();
eye.set([0,2.45,5],32);p[R.x]=p[R.y]=p[R.z]=0;
assert.equal(obstruction(0,1.53,2,eye,p),1);
assert.equal(obstruction(0,1.53,-2,eye,p),0);
assert.equal(obstruction(0,7,2,eye,p),0);
assert.equal(obstruction(0,1.53,7,eye,p),0);
let previous=1,tones=0;
for(let j=0;j<200;j++){
 const coverage=obstruction(j/100,1.53,2,eye,p);
 assert.ok(coverage>=0&&coverage<=previous&&previous-coverage<.05);
 if(coverage>0&&coverage<1)tones++;
 previous=coverage;
}
assert.ok(tones>28&&previous===0);
const q=b.queue;
const total=()=>q.groups.reduce((n,g)=>n+g.n,0);
const guest=new Float32Array(20*1024);
for(let j=0;j<guest.length;j+=20){
 guest[j+3]=0;guest[j+7]=1.53;guest[j+11]=2;guest[j+19]=j%3;
}
// One object on either side of the crowd span belongs to the street.
const meta=new Uint32Array([1024,0,1,1,1023]);
for(const [x,photo,count] of [[0,0,2],[.98,1,2],[.98,0,1024],[5,1,1024],[35,0,1024]]){
 fg.clear();q.clear();guest[23]=x;
 fg.submit(q,guest,meta,p,13);fg.draw(q,eye,p,!!photo);
 assert.equal(total(),count);
 if(!photo&&x===.98){
  for(let i=0;i<3;i++){
   const tag=q.groups[i].data[59];
   assert.equal(Math.round(tag),i);
   assert.ok(tag>i&&tag<i+.25);
  }
 }
}
let actors=0;
for(const [id,d] of districts.entries()){
 for(const x of [-84,0,84])for(const z of [-84,0,84])for(const t of [1,15,120]){
  p[R.x]=x+d.x;p[R.y]=id===6?16:0;p[R.z]=z+d.z;
  const unit=b.moving;
  const render=(slots:number)=>k.e.ac_live(k.p,id,t,7,unit.pieces,liveCapacity,unit.bodies,120,unit.info,slots);
  const n=render(2);
  assert.ok(n>0);
  const orig=new Float32Array(k.e.memory.buffer,unit.pieces,n*20).slice();
  assert.equal(render(liveInfo),n);
  const info=new Uint32Array(k.e.memory.buffer,unit.info,liveInfo);
  const parts=new Float32Array(k.e.memory.buffer,unit.pieces,n*20);
  assert.deepEqual(parts,orig);
  assert.equal(info[0],n);assert.ok(info[2]<=64);
  for(let i=0;i<info[2];i++){
   assert.ok(info[3+i]<info[4+i]&&info[4+i]<=n);
   actors++;
  }
  q.clear();fg.clear();eye.set([p[R.x],p[R.y]+51,p[R.z]+1],32);
  const high=p.slice();high[R.y]+=48;
  fg.submit(q,parts,info,p,52);fg.draw(q,eye,high);
  assert.equal(total(),n);
 }
}
assert.ok(actors>=200);
console.log(`${actors} resident spans across all seven neighborhoods, 2-word ABI, whole silhouettes and screen-print transition OK.`);
