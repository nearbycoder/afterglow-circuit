import assert from 'node:assert/strict';
import {Profile,defaults,emptySave,readSave} from '../game/save';
import {storage} from './bench';
import {fresh,safeDesign} from '../game/studio';
import {activities} from '../worlds/courses';
import {validate,encode} from '../tools/drafts';

const slot=storage(),p=new Profile(slot);
const make=()=>{
 const d=emptySave();
 d.chips=[0,2,39,83,125];d.skater=11;d.latestZone=6;d.lastTrack=20;
 d.minutes=134.4;d.outfits[11]={style:9,gear:2,skin:4};
 d.designs=[fresh(0),fresh(4)];d.murals[6]=fresh(2);d.settings.touchOpacity=40;
 d.settings.steering=.75;d.settings.renderer='webgl';d.seen=['district-0'];
 d.courses.push({name:'High tide',points:[[0,0,75],[0,0,48]],seconds:150,kind:1,target:2025});
 for(const {id} of activities)d.records[id]={time:62.25,score:30040,chain:14,skater:11,splits:[12,27.5,62.25]};
 d.records['relay-7'].signals=9;
 d.records['custom-12345']={time:4,score:0,chain:0,skater:4};
 return d;
};
const sample=make();
p.restore(sample);
assert.deepEqual(readSave(JSON.stringify(sample),true),sample);
assert.deepEqual(new Profile(slot).data,sample);
assert.deepEqual(p.look,new Profile(slot).look);
const before=slot.getItem('afterglow-circuit:1');
const bad=[
 {records:{'relay-0':{...sample.records['relay-0'],signals:5}}},
 {records:{'custom-12345':{...sample.records['custom-12345'],signals:1}}},
 {v:2},{settings:{sensitivity:0}},{settings:{renderer:'javascript'}},{settings:{effects:8192}},
 {settings:{lessonSpeed:-1}},{settings:{lessonSpeed:3}},{settings:{keyCurve:-1}},{settings:{keyCurve:3}},{settings:{straight:5}},{settings:{straight:-1}},{settings:{cap:1.5}},{settings:{deadzone:100}},{outfits:{11:{gear:5}}},{lastTrack:400},
 {skater:-1},{visits:[4,9]},{latestZone:90},{murals:{23:fresh(1)}},
 {chips:[-1]},{seen:['x']},{designs:[null]},{courses:[{}]},{records:{'custom-12345':null}},
 {records:{bad:{time:2,score:2,chain:0,skater:1}}},{story:1},{settings:null},
 {records:{'chapter-0-0':{time:8,score:0,chain:0,skater:4,splits:[5,3]}}}
];
for(const change of bad){
 const raw=JSON.stringify({...sample,...change});
 assert.throws(()=>p.restore(readSave(raw,true)));
 assert.equal(slot.getItem('afterglow-circuit:1'),before);
 assert.deepEqual(p.data,sample);
 if("v" in change)continue;
 const d=readSave(raw);
 assert.ok(d.settings.deadzone<=38&&d.settings.sensitivity>0&&d.latestZone<7);
 assert.ok(Object.values(d.murals).every(safeDesign));
}
const missing=readSave('{"v":1,"settings":{"autoPush":true}}');
assert.deepEqual(missing.settings,{...defaults,autoPush:true});
slot.setItem=()=>{throw Error('quota')};
assert.throws(()=>p.restore(emptySave()),/quota/);
assert.deepEqual(p.data,sample);
const part={zone:0,kind:3,x:4,y:1,z:32,w:4,h:1,d:14,tint:'#123afc',turn:0,mesh:1};
assert.deepEqual([...encode(validate([part],126),0)],[3,4,1,32,4,1,14,0,0x123afc,1]);
for(const change of [{zone:8},{w:4,d:32},{mesh:126},{kind:9},{d:-112},{turn:999},{tint:'red'},{x:Infinity}])
 assert.throws(()=>validate([{...part,...change}],126));
assert.throws(()=>validate(Array(97).fill(part),126));
console.log('Save transfer, malformed files, quota rollback, equipment and district edits verified');
