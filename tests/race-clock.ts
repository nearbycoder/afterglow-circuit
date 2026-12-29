import assert from 'node:assert/strict';
import {corrected,exact,originalTicks} from '../game/race-clock';
import {emptySave,readSave} from '../game/save';

const legacy:number[]=[],reference:number[]=[];
let clock=0;
const dt=Math.fround(1/120);
for(let tick=1;tick<=172800;tick++){
 clock=Math.fround(clock+dt);
 if(tick%2400)continue;
 legacy.push(clock);reference.push(exact(tick));
}
const original=emptySave(),id='chapter-0-0';
original.records[id]={score:10,chain:1,skater:3,time:legacy.at(-1)!,splits:legacy};
const current=readSave(JSON.stringify(original),true);
assert.equal(current.records[id].time,1440);
assert.equal(current.records[id].ticks,172800);
assert.deepEqual(current.records[id].splits,reference);
assert.deepEqual(readSave(JSON.stringify(current),true),current);
assert.deepEqual(legacy.map(corrected),reference);
assert.equal(originalTicks(8.12345),undefined);
assert.equal(corrected(8.12345),8.12345);
assert.ok(legacy[47]-reference[47]>1.4);
original.records[id]={score:1,chain:1,skater:0,time:legacy[47],splits:[legacy[47]-.0001]};
const mixed=readSave(JSON.stringify(original),true);
assert.equal(mixed.records[id].time,960);
assert.equal(mixed.records[id].splits,undefined);
assert.deepEqual(readSave(JSON.stringify(mixed),true),mixed);
console.log('24 minutes of legacy playback and 72 gate times resynchronized without altering unrelated times');
