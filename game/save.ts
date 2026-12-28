import { crew } from '../website/lib/catalog';
import { L, L0, R } from './schema';
import { campaign, safeCourse, type Course } from '../worlds/courses';
import { type Design, safeDesign } from './studio';
export type RecordRun={time:number,score:number,chain:number,skater:number,splits?:number[]};
export type Settings={
 difficulty:number; assist:number; autoBalance:boolean; reduced:boolean; contrast:boolean;
 renderer:'auto'|'webgpu'|'webgl'; quality:number; volume:number; fx:number; fov:number;
 hints:boolean; touch:boolean; invert:boolean; sensitivity:number; cap:number; weather:number; effects:number; exposure:number; deadzone:number; steering:number; vibration:boolean; smoothing:boolean; autoPush:boolean; stickRight:boolean; touchScale:number; touchOpacity:number;
};
export type Save={
 v:1; skater:number; outfits:Record<string,Record<string,number>>; chips:number[]; visits:number[];
 murals:Record<string,Design>; designs:Design[]; courses:Course[];
 records:Record<string,RecordRun>; settings:Settings; total:number; best:number; far:number;
 latestZone:number; seen:string[]; minutes:number; story:boolean; lastTrack:number;
};
export const defaults:Settings={difficulty:1,assist:1,autoBalance:false,reduced:false,contrast:false,
 renderer:'auto',quality:0,volume:44,fx:65,fov:66,hints:true,touch:false,invert:false,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:true,smoothing:true,autoPush:false,stickRight:false,touchScale:100,touchOpacity:100};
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
 return {v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},
  settings:{...defaults},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:false,lastTrack:0};
}
const key='afterglow-circuit:1';
const dict=(v:unknown)=>typeof v==='object'&&v!==null&&!Array.isArray(v);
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
   const o=JSON.parse(raw);
   if(o.v!==1)throw Error('This save was written by a different version.');
   const d=emptySave();
   for(const field of ['skater','total','best','far','minutes','latestZone','lastTrack'] as const){
    if(Number.isFinite(o[field])&&o[field]>=0)d[field]=o[field]
   }
   if(!crew[d.skater])d.skater=0;
   if(d.latestZone>6||!Number.isInteger(d.latestZone))d.latestZone=0;
   if(Array.isArray(o.chips))d.chips=Array.from(new Set<number>(o.chips.filter((n:number)=>Number.isInteger(n)&&n>=0&&n<126)));
   if(Array.isArray(o.visits))d.visits=o.visits.filter((n:number)=>Number.isInteger(n)&&n>=0&&n<7);
   if(Array.isArray(o.seen))d.seen=o.seen.filter((s:unknown)=>typeof s==='string');
   if(Array.isArray(o.courses))d.courses=o.courses.filter(safeCourse).slice(-16);
   if(Array.isArray(o.designs))d.designs=o.designs.filter(safeDesign).slice(-12);
   if(dict(o.murals))d.murals=Object.fromEntries(Object.entries(o.murals as Record<string,Design>).filter(([k,v])=>Number.isInteger(+k)&&+k>=0&&+k<21&&safeDesign(v)));
   if(dict(o.outfits))d.outfits=o.outfits;
   if(dict(o.records))d.records=o.records;
   if(dict(o.settings))for(const k of Object.keys(defaults) as (keyof Settings)[]){
    const v=o.settings[k];
    if(typeof defaults[k]===typeof v&&(typeof v!=='number'||Number.isFinite(v)))Object.assign(d.settings,{[k]:v});
   }
   d.story=!!o.story;this.data=d;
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
 get settings(){return this.data.settings}
 get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}
 get stage(){const i=campaign.findIndex(a=>!this.data.records[a.id]);return i<0?campaign.length:i}
 get active(){return this.data.skater}
 get look(){
  const v=new Uint32Array(L0);
  const person=crew[this.active],palette=person.colors;
  for(const [i,key] of (['skin','hair','jacket','pants','boots','wheels','stripe','phones'] as const).entries())v[L[key]]=palette[i];
  v[L.style]=person.fit[0];v[L.hat]=person.fit[1];v[L.bag]=person.fit[2];v[L.build]=person.fit[3];
  v[L.graphic]=this.active%8;v[L.trail]=palette[5];v[L.gloves]=palette[6];
  const [cut,hem,expression,pins]=[
   [0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],
   [6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]
  ][this.active];
  v[L.person]=this.active;v[L.cut]=cut;v[L.hem]=hem;v[L.expression]=expression;v[L.pins]=pins;
  if(this.active===0||this.active===5)v[L.shirt]=0x161530;
  if(![0,7,10].includes(this.active))v[L.phones]=0;
  v[L.eyes]=[0x8e3e19,0x67371a,0x9c4d2c,0x662917,0x3eaeca,0x5f231a,0x855331,0x5b2c19,0x4b431f,0x743a11,0x66381c,0x4a656f][this.active];
  if(this.active===3)v[L.gear]=3;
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
