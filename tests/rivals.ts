import assert from 'node:assert/strict';
import {Bench,bytes,engine} from './bench';
import {races,sideEvents} from '../worlds/courses';
import {crew} from '../website/lib/catalog';
import {pace,beaten,nextRace,loadPacer} from '../game/pacer';
import {readRace} from '../game/racefile';
import {sample} from '../game/ghost';
import {R,R0,C} from '../game/schema';

const b=new Bench(await engine());
const clips=races.map(a=>readRace(bytes('rivals/'+a.rival+'.bin')));
assert.equal(new Set(clips.map(r=>r.skater)).size,crew.length);
assert.equal(races.length,crew.length);
assert.equal(races.filter(a=>a.kind===5).length,7);
assert.equal(new Set(races.map(a=>a.zone)).size,7);
for(const r of clips){
 const a=r.event;
 assert.equal(r.skater,a.rival);
 assert.equal(a.zone,crew[r.skater].home);
 assert.equal(a.speaker,r.skater);
 assert.equal(r.clip.duration,pace(a));
 assert.equal(r.splits.length,a.gates.length);
 assert.ok(beaten(a,pace(a))&&!beaten(a,pace(a)+1/120)&&!beaten(a));
 assert.ok(sideEvents.includes(a)&&races.includes(a));
 const pose=new Float32Array(R0);
 assert.ok(sample(r.clip,0,pose));
 assert.ok(Math.abs(pose[R.x]-a.start[0])>1.85);
 assert.ok(sample(r.clip,pace(a)-1/120,pose));
 b.start(a);b.run.start(a,false,r);
 assert.equal(b.run.state[C.limit],a.seconds);
 assert.ok(b.run.pending&&b.run.ghost.draw(b.queue,b.p,0));
 assert.equal(b.run.state[C.elapsed],0);
 b.run.start(a,true,r);
 assert.ok(!b.run.pacer);
}
// A first finish behind the crew still banks a PB and awards reputation.
// A subsequent faster run compares against the home rider until the player
// explicitly selects the local ghost. Visiting ghosts never write a PB.
const a=races[0],crewRun=clips[0];
function ride(gas:number){
 for(let tick=0;tick<1700&&!b.run.state[C.outcome];tick++)b.step([gas,0]);
 return b.run.finish()!;
}
b.start(a);b.run.start(a,false,crewRun);
const slow=ride(.083);
assert.ok(slow.win&&slow.personal&&slow.rep>0&&!beaten(a,slow.elapsed));
assert.equal(slow.pacer,crewRun);
assert.deepEqual(slow.previous,crewRun.splits);
assert.equal(b.player.data.records[a.id].time,slow.elapsed);
b.start(a,false);b.run.start(a,false,crewRun);
assert.equal(b.run.state[C.limit],a.seconds);
const fast=ride(1);
assert.ok(fast.win&&fast.personal&&beaten(a,fast.elapsed));
assert.equal(b.player.data.records[a.id].time,fast.elapsed);
assert.equal(nextRace(a,b.player),races[1]);
assert.deepEqual(fast.previous,crewRun.splits);
b.start(a,false);b.run.start(a,true,crewRun);
assert.equal(b.run.state[C.limit],fast.elapsed);
const personal=ride(1);
assert.deepEqual(personal.previous,fast.splits);
assert.ok(!personal.pacer&&!personal.opponent);
b.start(a,false);b.run.start(a,crewRun,crewRun);
assert.equal(b.run.state[C.limit],pace(a));
const visitor=ride(1);
assert.ok(visitor.win&&visitor.opponent===crewRun&&!visitor.pacer&&!visitor.personal);
assert.equal(b.player.data.records[a.id].time,fast.elapsed);
for(const r of clips)b.player.data.records[r.event.id]={...b.player.data.records[a.id],time:r.clip.duration};
assert.equal(nextRace(a,b.player),undefined);

// Refuse a clip from a different course and retry a later load.
const previous=globalThis.fetch;
let attempts=0;
try{
 globalThis.fetch=async()=>new Response(bytes('rivals/'+clips[attempts++?0:1].skater+'.bin'));
 assert.equal(await loadPacer(a),undefined);
 assert.deepEqual((await loadPacer(a))?.clip.frames,crewRun.clip.frames);
 assert.ok(await loadPacer(a));
 assert.equal(attempts,2);
}finally{globalThis.fetch=previous}
console.log('12 crew opponents, pose playback, star times, late finishes, fallback and ghost isolation OK');
