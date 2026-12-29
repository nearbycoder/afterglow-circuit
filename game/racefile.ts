import {frameLimit,frameWidth,validMotion,type Clip} from './ghost';
import {L} from './schema';
import {exact} from './race-clock';
import {standardLook,type RecordRun} from './save';
import {activities,customEvent,safeCourse,type Activity,type Course} from '../worlds/courses';
import {crew} from '../website/lib/catalog';

// ACG1. Length-prefixed metadata plus little-endian packed poses. The file
// supplies no mesh IDs, profile data, rule overrides, links or custom art.
const tag=0x31474341,headerLimit=8192;
export const maxRaceBytes=8+headerLimit+frameLimit*2;
export interface Opponent {
 event:Activity;skater:number;clip:Clip;splits:number[];course?:Course;
}
export const officialLines=activities.filter(a=>a.gates.length>0);
const bad=()=>Error('This ghost is incomplete or uses an incompatible route.');
function cleanCourse(value:unknown){
 if(!safeCourse(value))throw bad();
 // Version 1 route IDs use the original JSON key order, including on
 // lines made in older editors. Strip unrelated keys without reordering.
 const fields=['name','points','seconds','kind','target'];
 return Object.fromEntries(Object.entries(value).filter(([key])=>fields.includes(key))) as Course;
}
export function writeRace(event:Activity,record:RecordRun,clip:Clip,course?:Course){
 const ticks=record.ticks??Math.round(record.time*120);
 if(!record.splits||!event.gates.length||clip.hz!==20||record.skater!==clip.outfit[L.person]||
    Math.abs(record.time-clip.duration)>.001)throw bad();
 if(course&&customEvent(course).id!==event.id)throw bad();
 const line=course?cleanCourse(course):undefined;
 const id=line?customEvent(line).id:event.id;
 const head=new TextEncoder().encode(JSON.stringify({id,ticks,skater:record.skater,
  splits:record.splits.map(t=>Math.round(t*120)),course:line}));
 if(head.length>headerLimit||clip.frames.length>frameLimit)throw bad();
 const data=new ArrayBuffer(8+head.length+clip.frames.length*2),v=new DataView(data);
 v.setUint32(0,tag,true);v.setUint32(4,head.length,true);
 new Uint8Array(data,8,head.length).set(head);
 for(let i=0;i<clip.frames.length;i++)v.setInt16(8+head.length+i*2,clip.frames[i],true);
 // The same import checks catch old truncated local recordings on export.
 readRace(data);
 return data;
}
export function readRace(data:ArrayBuffer):Opponent {
 if(data.byteLength<10||data.byteLength>maxRaceBytes)throw bad();
 const view=new DataView(data),size=view.getUint32(4,true),offset=8+size;
 if(view.getUint32(0,true)!==tag||size>headerLimit||offset>=data.byteLength)throw bad();
 let header:unknown;
 try{header=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(data,8,size)))}
 catch{throw bad()}
 if(!header||typeof header!=='object')throw bad();
 const {id,skater,ticks,splits,course}=header as Record<string,unknown>;
 if(typeof id!=='string'||typeof skater!=='number'||!Number.isInteger(skater)||!crew[skater]||
    typeof ticks!=='number'||!Number.isInteger(ticks)||ticks<1||ticks>24*60*120||
    !Array.isArray(splits)||data.byteLength-offset!==Math.ceil(ticks/6)*frameWidth*2)throw bad();
 const line=course===undefined?undefined:cleanCourse(course);
 const event=line?customEvent(line):officialLines.find(a=>a.id===id);
 if(!event||id!==event.id||splits.length!==event.gates.length||
    splits.some((n,i)=>!Number.isInteger(n)||n<=0||n>ticks||i>0&&n<=splits[i-1]))throw bad();
 const frames=new Int16Array((data.byteLength-offset)/2);
 for(let i=0;i<frames.length;i++)frames[i]=view.getInt16(offset+i*2,true);
 if(!validMotion(frames))throw bad();
 // Verify that this edition of the street still matches the recording.
 // Sampling every six ticks leaves room for a fast skater between poses.
 const distance=(index:number,x:number,z:number)=>Math.hypot(frames[index]/32-x,frames[index+2]/32-z);
 if(distance(0,event.start[0],event.start[2])>5)throw bad();
 for(const [i,[x,,z,r]] of event.gates.entries()){
  const near=Math.floor((splits[i]-1)/6)*frameWidth;
  if(distance(near,x,z)>r+4&&
   (near+frameWidth>=frames.length||distance(near+frameWidth,x,z)>r+4))throw bad();
 }
 const clip:Clip={version:2,frames,hz:20,duration:exact(ticks),outfit:standardLook(skater)};
 return {event,course:line,skater,clip,splits:splits.map(exact)};
}
