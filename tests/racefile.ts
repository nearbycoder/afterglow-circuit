import assert from 'node:assert/strict';
import {Bench,engine} from './bench';
import {campaign,customEvent,type Course} from '../worlds/courses';
import {exact} from '../game/race-clock';
import {readRace,writeRace,maxRaceBytes} from '../game/racefile';
import {frameWidth,sample} from '../game/ghost';
import {R0,C} from '../game/schema';
import {standardLook} from '../game/save';

const k=await engine(),b=new Bench(k);
const course:Course={name:'Up <town>',kind:0,target:0,seconds:60,points:[[0,0,97],[0,0,82],[0,0,68]]};
const line=customEvent(course);
b.player.data.skater=8;
b.start(line);
function ride(gas:number){
 for(let tick=0;tick<1800;tick++){
  b.step([gas,0]);
  if(b.run.state[C.outcome])break;
 }
 return b.run.finish()!;
}
const win=ride(.59);
assert.ok(win?.win);
const best=b.player.data.records[line.id],clip=await b.run.ghost.best(line.id,best);
assert.ok(clip&&best.ticks);
const bytes=writeRace(line,best,clip,course);
const guest=readRace(bytes);
assert.equal(guest.event.id,line.id);
assert.equal(guest.skater,8);
assert.deepEqual(guest.clip.outfit,standardLook(8));
assert.deepEqual(guest.course,course);
assert.deepEqual(guest.splits,win.splits);
assert.equal(guest.clip.duration,exact(best.ticks));
assert.ok(sample(guest.clip,win.elapsed-1/120,new Float32Array(R0)));
assert.equal(await b.run.ghost.best('missing',best),undefined);
assert.equal(await b.run.ghost.best(line.id,{...best,skater:4}),undefined);
assert.throws(()=>writeRace(line,{...best,skater:4},clip,course));
assert.throws(()=>writeRace(campaign[0],best,clip,course));
assert.throws(()=>writeRace(campaign[0],best,clip));

b.player.data.skater=0;
for(const gas of [1,.18]){
 b.start(line);b.run.start(line,guest);
 assert.equal(b.run.state[C.limit],win.elapsed);
 const finish=ride(gas);
 assert.equal(finish.win,gas===1);
 assert.equal(finish.opponent,guest);
 assert.deepEqual(finish.previous,guest.splits);
 assert.equal(finish.personal,false);assert.equal(finish.rep,0);
 assert.deepEqual(b.player.data.records,{});
 assert.equal(b.player.data.courses.length,0);
}
b.player.data.skater=8;
b.start(line);b.run.start(line,guest);
const tied=ride(.59);
assert.ok(tied.win);assert.equal(tied.elapsed,guest.clip.duration);
assert.equal(b.player.stage,0);
const header=new DataView(bytes).getUint32(4,true);
const text=new TextDecoder().decode(new Uint8Array(bytes,8,header));
const broken=(changes:Record<string,unknown>)=>{
 const edited=new TextEncoder().encode(JSON.stringify({...JSON.parse(text),...changes}));
 const data=new ArrayBuffer(bytes.byteLength-header+edited.length);
 new Uint8Array(data).set(new Uint8Array(bytes,0,4));
 new DataView(data).setUint32(4,edited.length,true);
 new Uint8Array(data,8).set(edited);
 new Uint8Array(data,8+edited.length).set(new Uint8Array(bytes,8+header));
 return data;
};
for(const changes of [
 {id:'chapter-0-0'},{skater:-1},{skater:12},{skater:1.5},{ticks:0},{ticks:NaN},{ticks:188888},
 {splits:[0,1]},{splits:[28,28]},{splits:[4,1]},{splits:[1,2]},{splits:[1]},
 {course:{...course,points:[[0,0,0],[90,0,700]]}},{course:{...course,kind:55}}
])assert.throws(()=>readRace(broken(changes)));
for(const length of [0,5,8,header,bytes.byteLength-1,maxRaceBytes+1]){
 const bad=new Uint8Array(length);bad.set(new Uint8Array(bytes,0,Math.min(length,bytes.byteLength)));
 assert.throws(()=>readRace(bad.buffer));
}
for(const [at,value] of [[0,0],[4,65535],[8,0],[header+8,32767],[header+8+6,-9],
 [header+8+2*(frameWidth-5),7],[header+8+2*(frameWidth-4),42],[header+8+2*(frameWidth-1),-1]]){
 const bad=bytes.slice(0);new DataView(bad).setInt16(at,value,true);
 assert.throws(()=>readRace(bad));
}
console.log('Shared custom route, win, loss, exact tie, isolated profile and malformed recording checks passed');
