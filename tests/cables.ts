// Start four metres before each suspension cable and skate across. The
// only assist is balance so a missed joint or a bonus catch fails the test.
import assert from 'node:assert/strict';
import {Bench,engine} from './bench';
import {R,R0} from '../game/schema';
import {districts} from '../website/lib/catalog';
const b=new Bench(await engine()),p=b.p;
const cloud=districts[6];
let runs=0;
for(const across of [true,false])for(const lane of [-84,0,84])for(const span of [-42,42]){
 for(const rail of [-1,1])for(const direction of [-1,1])for(const speed of [7,19,31]){
  const [x,z]=across?[span-40*direction,lane+5.54*rail]:[lane+5.54*rail,span-40*direction];
  p.set(R0);p[R.x]=cloud.x+x;p[R.z]=cloud.z+z;p[R.y]=16;
  p[R.yaw]=p[R.travel]=across?direction*Math.PI/2:direction>0?Math.PI:0;
  p[R.speed]=speed;p[R.auto_balance]=1;p[R.assist]=1;
  const label=`${across?'E/W':'N/S'} ${lane} ${span} edge ${rail} travel ${direction} speed ${speed}`;
  let joined=0,peak=0,maxStep=0;
  for(let tick=0;tick<970;tick++){
   const x=p[R.x],y=p[R.y],z=p[R.z];
   b.city.collisions(b.k,x,z);
   b.k.step(1,0,0,0,0);
   if(p[R.mode]===2){
    if(!joined)joined=tick;
    peak=Math.max(peak,p[R.y]);
    if(tick>joined)maxStep=Math.max(maxStep,Math.hypot(p[R.x]-x,p[R.y]-y,p[R.z]-z));
   }else if(joined)break;
  }
  const position=(across?p[R.x]-cloud.x:p[R.z]-cloud.z)-span;
  const result=label+' at '+position.toFixed(1)+' peak '+peak.toFixed(1)+' metres '+p[R.rail_m].toFixed(1)+' catches '+p[R.rail_count]+' step '+maxStep.toFixed(3);
  assert.ok(joined&&position*direction>36&&peak>28.9&&p[R.rail_m]>84,result);
  assert.ok(maxStep<0.286&&p[R.rail_count]===1,result);
  runs++;
 }
}
console.log(runs+' full cable rides, one catch each across all 14 segments, both directions');

