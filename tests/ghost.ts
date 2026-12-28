import assert from 'node:assert/strict';
import {engine,Bench} from './bench';
import {campaign} from '../worlds/courses';
import {R,R0,L,L0} from '../game/schema';
import {Queue} from '../game/mesh';
import {Tape,sample} from '../game/ghost';
const k=await engine(),p=k.rider,q=new Queue();
const tape=new Tape(),v=new Float32Array(R0);
p[R.yaw]=Math.PI-.13;p[R.x]=6;tape.append(p);
p[R.yaw]=-Math.PI+.13;p[R.x]=7;tape.append(p);
p[R.x]=108;tape.append(p);
const track=tape.clip(new Uint32Array(L0),.15);
assert.equal(sample(track,.025,v),true);
assert.ok(Math.abs(v[R.x]-6.5)<.001);
assert.ok(Math.abs(Math.abs(v[R.yaw])-Math.PI)<.001);
assert.ok(sample(track,.075,v));assert.equal(v[R.x],7);
assert.equal(sample(track,.16,v),false);
const live=new Bench(k);live.dynamic=true;
for(let skater=0;skater<12;skater++){
 live.player.data.skater=skater;live.start(campaign[0]);
 const job=live.run;
 let result;
 for(let i=0;i<1500&&!result;i++){
  live.step([1,0,0,i===92?1:i===96?64:0]);result=job.finish();
 }
 assert.ok(result?.win,'Finish on the real street');
 assert.equal(live.player.data.records[campaign[0].id].splits?.length,10);
 const outfit=k.outfit.slice();assert.equal(outfit[L.person],skater);
 live.player.data.skater=(skater+1)%12;live.start(campaign[0],false);
 const original=k.outfit.slice(),unchanged=k.rider.slice();
 for(let n=1;n<130;n++){
  q.clear();const t=n/30;
  const shown=job.ghost.draw(q,k.rider,t);
  if(!shown){assert.ok(t<1);continue}
  assert.ok(q.groups.reduce((m,b)=>m+b.n,0)>=48);
  for(const g of q.groups)for(let i=0;i<g.n*20;i++)assert.ok(Number.isFinite(g.data[i]));
 }
 assert.deepEqual(k.rider,unchanged);assert.deepEqual(k.outfit,original);
 for(let i=0;i<144&&job.splits.length===0;i++)live.step([.55,0]);
 assert.ok(job.gap>0&&job.gapUntil>job.splits[0]);
}
console.log('12 complete replays, short-arc steering, respawn cuts, splits, independent rig and equipment');
