import assert from 'node:assert/strict';
import {Bench,engine} from './bench';
import {C,R} from '../game/schema';
import {stick} from '../game/bindings';
import {pushZone} from '../game/input';
import {campaign} from '../worlds/courses';

const b=new Bench(await engine()),job=campaign[0];
b.dynamic=true;
function ride(delta:number,setting:number,touch=false){
 const a=delta*Math.PI/180;
 const {x,y}=stick(Math.sin(a),Math.cos(a),touch?.088:.15,touch?1.08:1.17);
 b.start(job);b.p[R.push_zone]=pushZone(setting,touch);
 let miss=0;
 for(let t=0;t<1800&&!b.run.state[C.outcome];t+=4){
  b.step([y,x],4);
  if(t===236)miss=b.p[R.x]-job.start[0];
 }
 const c=b.run.state;
 return {miss,time:c[C.ticks],passed:c[C.reached],won:c[C.outcome]===1,splits:b.run.splits.slice()};
}
let count=0;
for(let i=0;i<12;i++){
 b.player.data.skater=i;
 const reference=ride(0,1);
 assert.ok(reference.won);
 assert.equal(reference.passed,10);
 for(const [angle,setting,touch] of [[3,0,false],[6,0,true],[3,2,true],[6,3,false],[9,4,true]] as const){
  for(const side of [-1,1]){
   const trial=ride(side*angle,setting,touch);
   assert.deepEqual(trial,reference,`Rider ${i}, ${side*angle}°, setting ${setting}${touch?' on touch':''}`);
   count++;
  }
 }
}
b.player.data.skater=0;
const raw=ride(3,1),cut=ride(-4,0);
assert.ok(raw.miss>3);
assert.ok(cut.miss<0);
console.log(count+' straight pushes held all 10 splits at 3°, 6° and 9°. Unassisted drift at 3° in two seconds '+raw.miss.toFixed(2)+' m');
