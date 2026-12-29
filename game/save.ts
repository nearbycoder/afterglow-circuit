import {corrected,exact,originalTicks} from './race-clock';
import {moveIds} from './moves';
import {drills} from '../worlds/lessons';
import {layoutDefaults,validLayout,type LayoutData} from './layout';
import { crew,tracks,districts } from '../website/lib/catalog';
import { L, L0, R } from './schema';
import { activities,campaign, safeCourse, type Course } from '../worlds/courses';
import { type Design, safeDesign } from './studio';
export type RecordRun={time:number,score:number,chain:number,skater:number,signals?:number,splits?:number[],ticks?:number};
export type Settings={
 lessonSpeed:number; difficulty:number; assist:number; autoBalance:boolean; reduced:boolean; contrast:boolean;
 renderer:'auto'|'webgpu'|'webgl'; quality:number; volume:number; fx:number; fov:number;
 hints:boolean; touch:boolean; invert:boolean; sensitivity:number; cap:number; weather:number; effects:number; exposure:number; deadzone:number; viewDeadzone:number; response:number; steering:number; keyCurve:number; straight:number; vibration:boolean; smoothing:boolean; autoPush:boolean; floating:boolean; stickRight:boolean; touchScale:number; touchOpacity:number;
};
export type Save={
 v:1; stamps:number[]; layout:LayoutData; skater:number; outfits:Record<string,Record<string,number>>; chips:number[]; visits:number[];
 murals:Record<string,Design>; designs:Design[]; courses:Course[];
 records:Record<string,RecordRun>; settings:Settings; total:number; best:number; far:number;
 latestZone:number; seen:string[]; minutes:number; story:boolean; lastTrack:number;
};
export const defaults:Settings={lessonSpeed:0,difficulty:1,assist:1,autoBalance:false,reduced:false,contrast:false,
 renderer:'auto',quality:0,volume:44,fx:65,fov:66,hints:true,touch:false,invert:false,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,viewDeadzone:15,response:0,steering:1,keyCurve:0,straight:0,vibration:true,smoothing:true,autoPush:false,floating:false,stickRight:false,touchScale:100,touchOpacity:100};
export const colors=[0x121126,0xfff6e4,0x474d75,0xe02b3f,0x60e8ff,0xffec17,0x04d49a,0xff6927,0xab6dff,0x0063f2,0xf2298b,0xa0ef3b,0x633954,0xf5b2c2,0x57a19a,0x743cf9,0xd26b3f,0xa9bed2,0x6029b0,0x34bbc0,0xb13d29,0xdef38a,0x214aa7,0xffb90c];
export const swatches=['Ink','Rice','Slate','Hot sauce','Glacier','Volt','Cactus','Clementine','Wisteria','Lagoon','Punch','Lime','Plum','Sakura','Jade','Ultraviolet','Cinnamon','Chrome','Grape','Pool','Paprika','Pear','Denim','Honey'];
export const closet=[
 ['jacket','Jacket'],['cut','Jacket cut'],['hem','Legwear'],['graphic','Back print'],['pants','Trousers'],['boots','Skates'],['wheels','Wheels'],
 ['stripe','Trim'],['shirt','Shirt'],['gloves','Gloves'],['trail','Trail'],['phones','Headphones'],['hair','Hair dye'],
 ['style','Hairstyle'],['eyes','Eye color'],['hat','Headwear'],['bag','Backpack'],['gear','Eyewear'],['skin','Skin tone'],['expression','Expression'],['pins','Accessories']
] as const;
export type Slot=typeof closet[number][0];
const styles:Partial<Record<Slot,string[]>>={
 cut:['Open shell','Jersey','Crop jacket','Track top','Long hoodie','Tank top','Bomber','Windshirt'],
 hem:['Parachute','Joggers','Running shorts','Cuffed denim','Shorts over tights','Utility'],
 expression:['Grin','Relaxed','Wink','Focused','Steady','Smirk'],
 pins:['None','Star pin','Chain','Belt pouch','Canister','Key ring'],
 style:['Comet','Twists','Bob','Buzz','Mohawk','Puffs','Long','Wrap','Spikes','Curls','Turban','Braids'],
 graphic:['AC','Sunskip','Pixel Punch','Chain Wake','Terrarium','Underflow','Last Train','Vapour Trail','48','47','46','45','44','43','42','Your print'],
 hat:['Off','Beanie','Cap','Bucket'],bag:['Off','Courier'],gear:['Off','Visor','Sunglasses','Goggles'],
 skin:['Porcelain','Honey','Ochre','Umber','Cocoa','Mahogany','Amber','Sienna'],
};
const skin=[0xffdab4,0xf8b987,0xd48347,0x88462e,0x66342c,0x542c24,0xe9986d,0xae5e42];
export function options(slot:Slot){return styles[slot]||swatches}
export const countOptions=closet.reduce((a,[k])=>a+options(k).length,0);
export const hex=(n:number)=>'#'+n.toString(16).padStart(6,'0');
export function color(slot:Slot,idx:number){
 if(slot==='skin')return skin[idx];
 if(styles[slot])return undefined;
 return colors[idx];
}
export function requirement(slot:Slot,i:number){
 if(slot==='skin'||slot==='expression'||slot==='eyes'||slot==='style'||i<3||(slot==='graphic'&&i===15))return 0;
 const group=closet.findIndex(([name])=>name===slot);
 return Math.max(1,Math.round((i-2)*(.89+(group%5)*.27)+(group%3)));
}
export function emptySave():Save {
 return {v:1,stamps:[],layout:layoutDefaults(),skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},
  settings:{...defaults},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:false,lastTrack:0};
}
const key='afterglow-circuit:1';
const dict=(v:unknown):v is Record<string,unknown>=>typeof v==='object'&&v!==null&&!Array.isArray(v);
const index=(n:unknown,size:number):n is number=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<size;
const amount=(n:unknown):n is number=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=Number.MAX_SAFE_INTEGER;
const bounds:Partial<Record<keyof Settings,[number,number,boolean?]>>={
 lessonSpeed:[0,2],difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],
 sensitivity:[.3,2.5,true],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],
 deadzone:[4,38],viewDeadzone:[4,38],response:[0,2],keyCurve:[0,2],straight:[0,4],steering:[.4,1.6,true],touchScale:[85,115],touchOpacity:[35,100]
};
function validSetting(key:keyof Settings,v:unknown){
 if(key==='renderer')return v==='webgl'||v==='auto'||v==='webgpu';
 const limits=bounds[key];
 if(!limits)return typeof v==='boolean';
 const [min,max,continuous]=limits;
 return typeof v==='number'&&(continuous||Number.isInteger(v))&&v>=min&&v<=max;
}
const activityNames=new Set([...activities.map(a=>a.id),...drills.map(a=>a.id),...districts.map((_,i)=>'endless-'+i)]);
function record(id:string,r:unknown):r is RecordRun{
 if(!activityNames.has(id)&&!/^custom-\d{1,10}$/.test(id))return false;
 if(!dict(r)||!amount(r.score)||!amount(r.time)||!amount(r.chain)||!index(r.skater,crew.length))return false;
 if(r.ticks!==undefined&&(!amount(r.ticks)||!Number.isInteger(r.ticks)||exact(r.ticks)!==r.time))return false;
 if(r.signals!==undefined){
  const stops=activities.find(a=>a.id===id)?.stations;
  if(!stops||!index(r.signals,stops.length+1))return false;
 }
 const splits=r.splits;
 return splits===undefined||Array.isArray(splits)&&splits.length<=96&&
  splits.every((n,i)=>amount(n)&&(!i||n>=splits[i-1])&&n<=(r.time as number)+.05);
}

// Validate the complete file before replacing a save. Locally stored profiles
// from earlier builds can omit new fields and keep their uncorrupted entries.
export function readSave(raw:string,strict=false):Save{
 const parsed:unknown=JSON.parse(raw);
 if(!dict(parsed)||parsed.v!==1)throw Error('Unknown save format');
 const o=parsed,d=emptySave();
 const valid=(ok:unknown)=>{
  if(!ok&&strict)throw Error('Incomplete or damaged save');
  return !!ok;
 };
 for(const k of ['skater','total','best','far','minutes','latestZone','lastTrack'] as const){
  const n=o[k],size=k==='skater'?crew.length:k==='latestZone'?districts.length:k==='lastTrack'?tracks.length:0;
  if(valid(size?index(n,size):amount(n)))d[k]=n as number;
 }
 function list<T>(name:string,length:number,accept:(value:unknown)=>boolean):T[]{
  const a=o[name];if(!Array.isArray(a)){valid(false);return []}
  const items=a.filter(accept);valid(items.length===a.length&&items.length<=length);
  return items.slice(-length) as T[];
 }
 if(o.stamps!==undefined)d.stamps=[...new Set(list<number>('stamps',40,n=>typeof n==='number'&&moveIds.includes(n)))];
 d.chips=[...new Set(list<number>('chips',126,n=>index(n,126)))];
 d.visits=[...new Set(list<number>('visits',7,n=>index(n,7)))];
 d.seen=[...new Set(list<string>('seen',7,s=>typeof s==='string'&&/^district-[0-6]$/.test(s)))];
 d.courses=list<Course>('courses',16,safeCourse);
 d.designs=list<Design>('designs',12,safeDesign);
 function entries(name:string){
  const v=o[name];
  if(!dict(v)){valid(false);return []}
  return Object.entries(v);
 }
 for(const [id,value] of entries('murals')){
  if(String(+id)===id&&index(+id,21)&&safeDesign(value))d.murals[id]=value;
  else valid(false);
 }
 for(const [id,value] of entries('outfits')){
  if(String(+id)!==id||!index(+id,crew.length)||!dict(value)){valid(false);continue}
  const copy:Record<string,number>={};
  for(const [slot] of closet)if(Object.hasOwn(value,slot)){
   const n=value[slot];if(index(n,options(slot).length))copy[slot]=n;else valid(false);
  }
  valid(Object.keys(value).length===Object.keys(copy).length);
  d.outfits[id]=copy;
 }
 for(const [id,value] of entries('records')){
  if(record(id,value)){
   const {time,score,chain,skater,splits,signals}=value;
   const ticks=value.ticks??originalTicks(time);
   const timing=ticks===undefined?{time}:{time:exact(ticks),ticks};
   let times=splits;
   if(ticks!==undefined&&value.ticks===undefined&&splits){
    const migrated=splits.map(corrected);
    // Drop inconsistent split data from mixed-clock saves. Keep the result
    // and ensure the migrated profile still passes strict import on reload.
    times=migrated.every((t,i)=>t<=timing.time+.05&&(!i||t>=migrated[i-1]))?migrated:undefined;
   }
   d.records[id]={...timing,score,chain,skater,...(signals!==undefined?{signals}:{}),...(times?{splits:times}:{})};
  }else valid(false);
 }
 if(o.layout!==undefined&&valid(validLayout(o.layout))){
  const {keys,pad,touch}=o.layout as LayoutData;
  d.layout=touch?{keys,pad,touch}:{keys,pad};
 }
 if(dict(o.settings)){
  for(const k of Object.keys(defaults) as (keyof Settings)[]){
   if(Object.hasOwn(o.settings,k)&&valid(validSetting(k,o.settings[k])))Object.assign(d.settings,{[k]:o.settings[k]});
  }
  // Older profiles applied a single dead zone to both sticks.
  if(!Object.hasOwn(o.settings,'viewDeadzone'))d.settings.viewDeadzone=d.settings.deadzone;
 }else valid(false);
 if(valid(typeof o.story==='boolean'))d.story=o.story===true;
 return d;
}
// A shared ghost uses the original outfit for the selected crew member.
// No imported mesh IDs, colors or artwork reach the renderer.
export function standardLook(id:number){
  const v=new Uint32Array(L0);
  const person=crew[id],palette=person.colors;
  for(const [i,key] of (['skin','hair','jacket','pants','boots','wheels','stripe','phones'] as const).entries())v[L[key]]=palette[i];
  v[L.style]=person.fit[0];v[L.hat]=person.fit[1];v[L.bag]=person.fit[2];v[L.build]=person.fit[3];
  v[L.graphic]=id%8;v[L.trail]=palette[5];v[L.gloves]=palette[6];
  const [cut,hem,expression,pins]=[
   [0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],
   [6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]
  ][id];
  v[L.person]=id;v[L.cut]=cut;v[L.hem]=hem;v[L.expression]=expression;v[L.pins]=pins;
  if(id===0||id===5)v[L.shirt]=0x161530;
  if(![0,7,10].includes(id))v[L.phones]=0;
  v[L.eyes]=[0x8e3e19,0x67371a,0x9c4d2c,0x662917,0x3eaeca,0x5f231a,0x855331,0x5b2c19,0x4b431f,0x743a11,0x66381c,0x4a656f][id];
  if(id===3)v[L.gear]=3;
  return v;
}
export class Profile {
 data=emptySave();
 available=true;
 error='';
 constructor(storage?:Storage){
  try{
   this.storage=storage??window.localStorage;
   const raw=this.storage.getItem(key);
   if(!raw){
    this.data.settings.reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    return;
   }
   this.data=readSave(raw);
  }catch{
   this.error='Local save could not be read. Playing in memory.';this.available=false;
  }
 }
 storage?:Storage;
 save(){
  if(!this.available||!this.storage)return;
  try{this.storage.setItem(key,JSON.stringify(this.data))}
  catch{this.error='Storage is full. Progress is kept for this session.';this.available=false}
 }
 restore(checked:Save){
  // A failed setItem leaves the prior on-disk and in-memory saves intact.
  if(!this.storage)throw Error('This browser has disabled local saves.');
  const json=JSON.stringify(checked);
  const next=readSave(json,true);
  this.storage.setItem(key,json);
  this.data=next;this.available=true;this.error='';
 }
 get settings(){return this.data.settings}
 get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}
 get stage(){const i=campaign.findIndex(a=>!this.data.records[a.id]);return i<0?campaign.length:i}
 get active(){return this.data.skater}
 get look(){
  const v=standardLook(this.active);
  for(const [slot] of closet){
   const idx=this.data.outfits[this.active]?.[slot];
   if(Number.isInteger(idx)&&idx>=0&&idx<options(slot).length&&this.rep>=requirement(slot,idx))v[L[slot]]=color(slot,idx)??idx;
  }
  return v;
 }
 apply(r:Float32Array,look:Uint32Array){
  look.set(this.look);
  const [push,steer,lift,glide,style,surefoot]=crew[this.active].stats;
  r[R.push]=push;r[R.steer]=steer;r[R.lift]=lift;r[R.glide]=glide;
  r[R.style]=style;r[R.surefoot]=surefoot;
  r[R.tolerance]=[1.43,1,.78][this.settings.difficulty]||1;
  r[R.assist]=this.settings.assist;
  r[R.auto_balance]=+this.settings.autoBalance;
  r[R.turn_gain]=this.settings.steering;
 }
 get lights(){
  return Array.from({length:7},(_,i)=>[0,1,2].reduce((mask,j)=>mask|(this.data.murals[i*3+j]?(1<<j):0),0));
 }
 get secrets(){return this.data.chips.filter(id=>id%18>=15).length}
 visit(id:number){
  if(!this.data.visits.includes(id))this.data.visits.push(id);
  this.data.latestZone=id;this.save();
 }
}
