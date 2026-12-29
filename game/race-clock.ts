// Older saves accumulated a float32 delta on each tick. Rebuild that
// clock lazily for the first legacy record. Accept only exact readouts
// that the old loop produced. Keep hand-authored times unchanged.
const dt=Math.fround(1/120);
const limit=24*60*120;
let ticks:Float32Array|undefined;
let through=0;
export function originalTicks(seconds:number){
 if(!(seconds>0&&seconds<1443)||Math.fround(seconds)!==seconds)return;
 const table=ticks??=new Float32Array(limit+1);
 while(through<limit&&table[through]<seconds){
  table[through+1]=Math.fround(table[through]+dt);
  through++;
 }
 let lo=0,hi=through;
 while(lo<hi){
  const i=(lo+hi)>>>1;
  if(table[i]<seconds)lo=i+1;
  else hi=i;
 }
 return table[lo]===seconds?lo:undefined;
}
export const exact=(ticks:number)=>Math.fround(ticks/120);
export function corrected(time:number){
 const n=originalTicks(time);
 return n===undefined?time:exact(n);
}
