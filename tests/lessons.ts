import assert from 'node:assert/strict';
import {R,C} from '../game/schema';
import {Action} from '../game/bindings';
import {lessons,skillOf} from '../worlds/lessons';
import {districts} from '../website/lib/catalog';
import {Bench,engine} from './bench';

const b=new Bench(await engine()),run=b.run;
b.dynamic=true;
const trace=!!process.env.TRACE;
const delays=process.env.DELAY?[Number(process.env.DELAY)]:[4,7,12,17,23];
let total=0,passed=0;
for(const delay of delays)for(let id=0;id<(process.env.ROSTER?12:1);id++)for(const a of lessons){
 if(process.env.FILTER&&!a.id.match(process.env.FILTER))continue;
 b.player.data.skater=id;b.start(a);
 const p=b.p,c=run.state,d=districts[a.zone];
 // Give a player time to read the prompt and react. Use normal assist
 // and the same public inputs as an Xbox controller, in a live street.
 let last=-1,prev=-1,next=0,mode=-1;
 const position=()=>[c[C.reached],run.describe(),Math.round(p[R.x]-d.x),p[R.y].toFixed(1),Math.round(p[R.z]-d.z),p[R.mode],Math.round(p[R.speed]*3.6),p[R.last],'falls',p[R.fail_count]].join(' ');
 for(let i=0;i<30*Number(process.env.SECONDS_PER||14);i++){
  const step=run.step;
  if(!step||c[C.outcome])break;
  const s=skillOf(step);
  if(last!==c[C.reached]){last=c[C.reached];next=i+(i===0?0:delay)}
  if(trace&&(mode!==p[R.mode]||prev!==p[R.last]||i%12===0))console.log(a.id,(i/30).toFixed(2),position());
  mode=p[R.mode];prev=p[R.last];
  let gas=1,held=0,tap=0;
  const ready=i>=next&&p[R.bail]===0;
  if(s==='rail'||s==='transfer')held=Action.Grind;
  if(s==='slide'&&ready)held=Action.Slide;
  if(s==='manual'&&ready)held=Action.Manual;
  if(s==='boost'||s==='speed'&&a.speaker===8)held=Action.Boost;
  if(s==='bank')gas=0;
  if(ready){
   if(s==='jump'||s==='kick'||s==='pop'||s==='double')tap=Action.Jump;
   if(s==='switchback'){gas=-1;held=tap=Action.Slide}
   if(s==='wall'&&p[R.mode]===0)tap=Action.Jump;
   if(['grab','spin','flip','special','grindTrick','wallTrick','flow','chain'].includes(s)&&p[R.trick_cd]<.06){
    tap=s==='spin'?Action.Spin:s==='flip'?Action.Flip:s==='special'?Action.Special:Action.Grab;
   }
  }
  if(tap)next=i+9;
  b.step([gas,0,held,tap]);
 }
 total++;
 const result=run.finish();
 if(trace||!result?.win)console.log(result?.win?'OK':'NO',a.id,id,delay,b.time.toFixed(2),position());
 if(!result?.win)continue;
 assert.equal(c[C.reached],a.steps.length);
 assert.ok(b.player.data.records[a.id]&&result.elapsed>0&&result.personal);
 passed++;
}
console.log(passed+'/'+total+' guided lessons finished through live inputs');
assert.equal(passed,total);
