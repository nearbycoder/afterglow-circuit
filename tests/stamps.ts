import assert from 'node:assert/strict';
import {Reel} from '../game/reel';
import {Bench,engine} from './bench';
import {Action} from '../game/bindings';
import {collectMoves,moveDetail,moveId,moveIds} from '../game/moves';
import {drills} from '../worlds/lessons';
import {R,C} from '../game/schema';
import {readSave,emptySave} from '../game/save';

const b=new Bench(await engine()),failures:string[]=[];
b.dynamic=true;
const reel=new Reel(b.k);
const stamps:number[]=[];
let total=0;
for(let athlete=0;athlete<(process.env.ROSTER?12:1);athlete++)for(const a of drills){
 b.player.data.skater=athlete;b.start(a);
 const p=b.p,id=a.drill!;
 const {row,group,gas,turn,bit}=moveDetail(id);
 const street=p.slice(),world=b.k.world.slice(0,64);
 reel.load(id);
 assert.deepEqual(b.p,street);
 assert.deepEqual(b.k.world.slice(0,64),world);
 assert.equal(reel.poses[reel.apex][R.trick],id,'wrong preview '+id);
 assert.equal(reel.poses[reel.apex][R.mode],row<8?1:row-6);
 const earned:number[]=[];
 collectMoves(reel.poses.at(-1)!,earned);assert.deepEqual(earned,[id],'incomplete preview '+id);
 for(let i=0;i<=10;i++){
  reel.seek(i*.1);b.queue.clear();
  const v=reel.draw(b.queue,(1+i)/5,i*.61,.05);
  assert.ok(v.every(Number.isFinite));
 }
 assert.equal(moveId(group,row),id);
 const wall=row===9,rail=row===8;
 let ready=-1;
 for(let i=0;i<180&&!b.run.state[C.outcome];i++){
  let held=0,edge=0;
  if(rail)held=Action.Grind;
  if(wall&&p[R.speed]>9.7&&p[R.mode]===0)edge=Action.Jump;
  if(ready<0&&(rail?p[R.mode]===2:wall?p[R.mode]===3:true))ready=i+6;
  const go=i===ready;
  b.step([go?gas:+(rail||wall),go?turn:0,held,go?bit:edge]);
 }
 total++;
 if(!b.run.finish()?.win){
  failures.push([a.id,athlete,ready,p[R.x],p[R.y],p[R.z],p[R.trick],p[R.fail_count]].join(' '));
  continue;
 }
 const clean:number[]=[];
 assert.equal(collectMoves(p,clean),1);
 assert.deepEqual(clean,[id]);
 collectMoves(p,stamps);
 assert.equal(collectMoves(p,stamps),0);
}
console.log(total-failures.length+'/'+total+' correct trick stamps after a clean landing, grind or wall contact');
if(failures.length)console.log(failures.slice(0,10));
assert.equal(failures.length,0);
assert.deepEqual(stamps,moveIds);
const s=emptySave();s.stamps=stamps;s.records=b.player.data.records;
assert.deepEqual(readSave(JSON.stringify(s),true),s);
assert.deepEqual(readSave(JSON.stringify({...s,stamps:undefined}),true).stamps,[]);
assert.throws(()=>readSave(JSON.stringify({...s,stamps:[35]}),true));
assert.deepEqual(readSave(JSON.stringify({...s,stamps:[1,7,50,1,70]})).stamps,[1,7,50]);
