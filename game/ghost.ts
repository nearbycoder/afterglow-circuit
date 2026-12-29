import {corrected} from './race-clock';
import type {Kernel} from './kernel';
import type {Queue} from './mesh';
import {R,R0,L,L0} from './schema';
import type {Profile,RecordRun} from './save';

// Clip only the channels used by the IK rig. Full-precision score, ownership,
// assist and live controls never enter a replay.
const motion=[
 [R.x,32],[R.y,128],[R.z,32],[R.speed,384],[R.vy,384],[R.lean,5000],[R.balance,5000],
 [R.effort,8000],[R.squash,8000],[R.bail,8000],[R.thrust,8000],[R.nx,8000],[R.nz,8000],
 [R.grade_x,4000],[R.grade_z,4000],[R.recoil_x,5000],[R.recoil_y,5000],[R.recoil_z,5000],
 [R.trick_left,4000],[R.pose_time,4000],[R.blend,16000],
 [R.from_nx,8000],[R.from_nz,8000],[R.from_vy,384],[R.from_squash,8000],
 [R.from_left,4000],[R.from_duration,4000],[R.prev_grade_x,4000],[R.prev_grade_z,4000]
] as const;
const turns=[R.yaw,R.stride,R.spin,R.flip,R.from_yaw,R.from_turn,R.from_flip,R.from_stride,R.wheel_angle];
const states=[R.mode,R.trick,R.ledge,R.from_mode,R.from_trick];
const width=motion.length+turns.length+states.length;
const tau=Math.PI*2,hz=20;
const max=60*24*hz*width;
export const frameWidth=width;
export const frameLimit=max;
const angle=(x:number)=>x-tau*Math.round(x/tau);
export type Clip={version:2;outfit:Uint32Array;frames:Int16Array;duration:number;hz:number};
const valid=(d?:Clip)=>d?.version===2&&d.frames instanceof Int16Array&&d.frames.length>=width&&
 d.frames.length<=max&&d.frames.length%width===0&&d.outfit instanceof Uint32Array&&
 d.outfit.length===L0.length&&d.outfit[L.person]<12&&d.outfit[L.style]<12&&d.outfit[L.build]<4&&
 (d.hz===10||d.hz===hz)&&d.duration>0&&Number.isFinite(d.duration);

// Imported recordings are data only. Check the channels used as branch
// selectors by the native and Wasm rigs before sampling any foreign frame.
export function validMotion(frames:Int16Array){
 if(!frames.length||frames.length>max||frames.length%width)return false;
 const tag=width-states.length;
 const mode=(n:number)=>n>=0&&n<=6;
 const trick=(n:number)=>n>=0&&n<=32||n>=43&&n<=50;
 for(let i=0;i<frames.length;i+=width){
  if(Math.abs(frames[i])>512*32||frames[i+2]<-810*32||frames[i+2]>221*32||
     frames[i+1]<-12*128||frames[i+1]>160*128||frames[i+3]<0)return false;
  if(!mode(frames[i+tag])||!mode(frames[i+tag+3])||!trick(frames[i+tag+1])||!trick(frames[i+tag+4]))return false;
  if(frames[i+tag+2]<-12||frames[i+tag+2]>160)return false;
 }
 return true;
}

export class Tape {
 frames=new Int16Array(width*hz*24);
 n=0;
 append(p:Float32Array){
  if(this.n>=max)return;
  if(this.n===this.frames.length){
   const growth=new Int16Array(Math.min(max,this.n*2));growth.set(this.frames);this.frames=growth;
  }
  const data=this.frames;
  let i=this.n;
  for(const [field,q] of motion)data[i++]=Math.min(32767,Math.max(-32767,Math.round(p[field]*q)));
  for(const field of turns)data[i++]=Math.round(angle(p[field])*8192);
  for(const field of states)data[i++]=p[field];
  this.n=i;
 }
 clip(look:Uint32Array,duration:number):Clip{
  return {version:2,outfit:look.slice(),frames:this.frames.slice(0,this.n),duration,hz};
 }
}

export function sample(track:Clip,t:number,p:Float32Array){
 const frames=track.frames,frame=Math.max(0,t*track.hz),i=Math.floor(frame);
 let a=i*width,b=a+width;
 if(a>=frames.length||t>track.duration)return false;
 if(b>=frames.length)b=a;
 // A respawn is a cut. Sweeping the body through a wall would hide the route.
 let f=frame-i;
 if(Math.abs(frames[a]-frames[b])>108||Math.abs(frames[a+1]-frames[b+1])>480||Math.abs(frames[a+2]-frames[b+2])>108)f=0;
 p[R.age]=t;
 const mode=width-states.length;
 const transition=frames[a+mode]!==frames[b+mode];
 for(const [field,q] of motion){
  p[field]=(frames[a]+(frames[b]-frames[a])*f)/q;
  if(transition&&field===R.blend)p[field]=1-f+frames[b]/q*f;
  a++;b++;
 }
 for(const field of turns){
  p[field]=frames[a]/8192+angle((frames[b]-frames[a])/8192)*f;
  a++;b++;
 }
 for(const field of states){p[field]=frames[(transition&&f>0)||f>.5?b:a];a++;b++}
 return true;
}

// A best line is larger than a save slot. Use a transactional store for the
// optional recording so it cannot crowd the player's murals out of localStorage.
let database:Promise<IDBDatabase>|undefined;
function library(){
 return database??=new Promise<IDBDatabase>((resolve,reject)=>{
  const req=indexedDB.open('afterglow-runs',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('tapes');
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error);
  req.onblocked=()=>reject(Error('Another window is updating the replay library.'));
 });
}
async function load(id:string):Promise<Clip|undefined>{
 const db=await library();
 return new Promise((resolve,reject)=>{
  const request=db.transaction('tapes').objectStore('tapes').get(id);
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
async function store(id:string,clip:Clip){
 const db=await library();
 return new Promise<void>((resolve,reject)=>{
  const tx=db.transaction('tapes','readwrite');
  tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);
  tx.objectStore('tapes').put(clip,id);
 });
}
export class Ghost {
 readonly tape=new Tape();
 private serial=0;
 private look:number;
 private pose=new Float32Array(R0);
 private current?:Clip;
 private recent?:{id:string,clip:Clip};
 write?:Promise<void>;
 constructor(readonly k:Kernel){this.look=k.reserve(256)}
 async best(id:string,record:RecordRun){
  const {time:duration,skater}=record;
  const track=this.recent?.id===id?this.recent.clip:await load(id).catch(()=>undefined);
  if(!track||!valid(track)||track.hz!==hz||track.outfit[L.person]!==skater||
     (track.duration!==duration&&corrected(track.duration)!==duration))return;
  return {...track,duration};
 }
 private crew=false;
 open(id:string,profile:Profile,duration?:number,opponent?:Clip,crew=false){
  this.crew=crew;
  const serial=++this.serial;
  this.tape.n=0;this.current=undefined;
  if(!duration)return;
  const use=(c?:Clip)=>{
   if(c&&this.serial===serial&&valid(c)&&
      (opponent||c.hz===10||c.outfit[L.person]===profile.data.records[id]?.skater)&&
      (Math.abs(c.duration-duration)<.001||corrected(c.duration)===duration)){
    this.current={...c,duration};
    new Uint32Array(this.k.e.memory.buffer,this.look,L0.length).set(c.outfit);
    return true;
   }
   return false;
  };
  if(opponent){use(opponent);return}
  if(this.recent?.id===id&&use(this.recent.clip))return;
  const legacy=()=>{
   if(this.serial!==serial)return;
   try{
    const raw=profile.storage?.getItem('afterglow:ghost:'+id);
    if(!raw||raw.length>700000)return;
    const past=JSON.parse(raw);
    if(!Array.isArray(past)||past.length>89000||past.length%5||!past.every(Number.isFinite))return;
    const p=new Float32Array(R0),out=new Tape();
    for(let i=0;i<past.length;i+=5){
     p[R.x]=past[i]/50;p[R.y]=past[i+1]/50;p[R.z]=past[i+2]/50;p[R.yaw]=past[i+3]/100;p[R.mode]=past[i+4];
     if(i>0)p[R.speed]=Math.min(33,Math.hypot(past[i]-past[i-5],past[i+2]-past[i-3])/5);
     p[R.stride]+=p[R.speed]*.086;out.append(p);
    }
    use({...out.clip(this.k.outfit,duration),hz:10});
   }catch{/* damaged legacy recording */}
  };
  if(typeof indexedDB==='undefined'){legacy();return}
  void load(id).then(c=>{if(!use(c))legacy()}).catch(legacy);
 }
 save(id:string,profile:Profile,duration:number){
  const clip=this.tape.clip(this.k.outfit,duration);
  if(!valid(clip))return;
  this.recent={id,clip};
  if(typeof indexedDB==='undefined')return;
  this.write=store(id,clip).then(()=>profile.storage?.removeItem('afterglow:ghost:'+id))
   .catch(()=>{profile.error='The ghost is available for this session. Race records are saved separately.'});
 }
 draw(q:Queue,p:Float32Array,t:number){
  const g=this.pose;
  if(!this.current||!sample(this.current,t,g))return false;
  const x=g[R.x],y=g[R.y],z=g[R.z];
  const d=Math.hypot(x-p[R.x],y-p[R.y],z-p[R.z]);
  if(d<.73||d>94)return false;
  const ink=this.k.figure(g,this.look,d<16?1:0);
  const fade=Math.min(1,(d-.72)/1.35,(94-d)/15);
  for(let i=0;i<ink.length;i+=20){
   ink[i+15]=24;ink[i+16]=this.crew?1:0;ink[i+18]=fade;
  }
  q.add(ink);
  if(d>1.45)q.part(21,x,y+2.52,z,.34,.34,.15,this.crew?0xff7ede:0x74ffff,12,t*3.5);
  return true;
 }
}
