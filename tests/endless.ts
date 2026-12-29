import assert from 'node:assert/strict';
import {Action} from '../game/bindings';
import {R,C} from '../game/schema';
import {readSave} from '../game/save';
import {endless} from '../worlds/courses';
import {Bench,engine} from './bench';

const k=await engine(),live=new Bench(k),run=live.run;
live.dynamic=true;
for(let zone=0;zone<7;zone++)for(let skater=0;skater<12;skater++){
 const event=endless(zone);
 live.player.data.skater=skater;
 live.start(event);
 for(let i=0;i<48;i++)live.step([0,0]);
 assert.equal(run.state[C.elapsed],0);
 assert.equal(run.state[C.outcome],0);
 // Three standing grabs with a clear roll between them. Idle off the last
 // landing and let the real expiry window decide when the score is safe.
 let result;
 for(let i=0;i<246&&!result;i++){
  live.step([0,0,0,i%54===0&&i<124?Action.Grab:0]);
  result=run.finish();
 }
 assert.ok(result?.win&&result.personal,'successful open line '+event.id+' / '+skater);
 assert.ok(result.elapsed>4&&result.score>0&&result.chain>=3);
 assert.equal(result.detail.tricks,3);
 assert.equal(result.detail.landings,3);
 assert.ok(result.detail.styles>=2&&result.detail.air>1.2);
 const best=live.player.data.records[event.id];
 assert.deepEqual(readSave(JSON.stringify(live.player.data),true).records[event.id],best);
 live.start(event,false);
 let second;
 for(let i=0;i<153&&!second;i++){
  live.step([0,0,0,i===0?Action.Grab:0]);
  second=run.finish();
 }
 assert.ok(second?.win&&!second.personal);
 assert.equal(live.player.data.records[event.id],best);
 live.start(event,false);live.step([0,0,0,Action.Grab]);
 live.p[R.fail_count]++;live.p[R.combo]=live.p[R.chain]=0;
 live.step([0,0]);
 const failed=run.finish();
 assert.ok(failed&&!failed.win&&!failed.personal&&failed.score===0);
 assert.equal(live.player.data.records[event.id],best);
}
console.log('84 untimed chains, shorter retries, dropped scores and per-district records');
