import {binary} from './kernel';
import {readRace,type Opponent} from './racefile';
import {exact} from './race-clock';
import {races,type Activity} from '../worlds/courses';
import type {Profile} from './save';
import times from '../worlds/pace.json';

export const pace=(a:Activity)=>exact(times[a.rival!]);
export const beaten=(a:Activity,time?:number)=>time!==undefined&&time<=pace(a);
export function nextRace(a:Activity,p:Profile){
 const i=races.indexOf(a);
 return [...races.slice(i+1),...races.slice(0,i)].find(t=>!beaten(t,p.data.records[t.id]?.time));
}
const crewRuns=new Map<number,Opponent>();

// A missing clip must never block a start, even on a poor connection.
// Keep successful loads only. Retrying later can restore a lost tape.
export async function loadPacer(a:Activity){
 const id=a.rival!;
 const previous=crewRuns.get(id);
 if(previous?.event.id===a.id)return previous;
 const ctrl=new AbortController();
 const timer=setTimeout(()=>ctrl.abort(),3500);
 try{
  const recording=readRace(await binary('rivals/'+id+'.bin',ctrl.signal));
  if(recording.event.id===a.id&&recording.skater===id&&recording.clip.duration===pace(a)){
   crewRuns.set(id,recording);
   return recording;
  }
 }catch{ /* Keep the local time trial playable. */ }
 finally{clearTimeout(timer)}
}
