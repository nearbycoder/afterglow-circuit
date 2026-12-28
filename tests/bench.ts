import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {Kernel,parseDistrict,type Exports} from '../game/kernel';
import {Profile} from '../game/save';
import {R,R0,C} from '../game/schema';
import {City,Zone,nearest} from '../game/space';
import {Queue} from '../game/mesh';
import {Run} from '../game/mission';
import {Markers} from '../game/marks';
import {MovingCity,Sparks} from '../game/living';
import {type Activity} from '../worlds/courses';
import {fresh} from '../game/studio';

export function storage(){
 const records:Record<string,string>={};
 return {
  get length(){return Object.keys(records).length},
  setItem(k:string,v:string){records[k]=v},
  getItem(k:string){return records[k]??null},
  key(i:number){return Object.keys(records)[i]||null},
  removeItem(k:string){delete records[k]},
  clear(){for(const k of Object.keys(records))delete records[k]}
 } as Storage;
}
export function bytes(name:string){
 const raw=readFileSync('website/public/game/'+name);
 const b=raw[0]===0x1f?gunzipSync(raw):raw;
 return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength) as ArrayBuffer;
}
export async function engine(){
 const {instance}=await WebAssembly.instantiate(bytes('circuit.wasm'));
 return new Kernel(instance.exports as unknown as Exports);
}
export function districts(){
 const city=new City();
 for(let i=0;i<7;i++)city.zones.set(i,new Zone(parseDistrict(i,bytes('city/'+i+'.bin'))));
 return city;
}
export type Controls=[gas:number,steering:number,held?:number,pressed?:number,yaw?:number];
export class Bench {
 player=new Profile(storage());
 city=districts();
 run:Run;moving:MovingCity;markers:Markers;
 queue=new Queue();
 time=0;lights:number[]=[];
 dynamic=false;
 constructor(readonly k:Kernel){
  this.moving=new MovingCity(k);
  this.run=new Run(k,this.player);
  this.markers=new Markers(this.city,this.run,new Sparks());
 }
 get p(){return this.k.rider}
 start(job:Activity,reset=true){
  if(reset){this.player.data.records={};this.player.data.murals={};this.player.data.chips=[];this.player.storage!.clear();this.markers.collected.clear()}
  this.player.settings.assist=1;
  this.player.settings.autoBalance=false;
  const p=this.p;
  p.set(R0);p[R.x]=job.start[0];p[R.y]=job.start[1];p[R.z]=job.start[2];p[R.yaw]=p[R.travel]=job.yaw;
  this.player.apply(p,this.k.outfit);
  this.run.start(job);
  this.time=0;this.lights=this.player.lights;
  this.city.key=Infinity;
 }
 step([gas,turn,held=0,pressed=0,yaw=0]:Controls,dt=4){
  const r=this.run;
  this.queue.clear();
  if(this.dynamic)this.moving.sample(this.city,this.queue,this.time,this.lights,168);
  else this.city.collisions(this.k,this.p[R.x],this.p[R.z]);
  const p=this.p;
  const job=r.event!;
  for(let i=0;i<dt;i++){
   this.k.step(gas,turn,held,i?0:pressed,i?0:yaw);
   r.tick(this.lights[job.zone],true);
   if(r.state[C.outcome])break;
  }
  this.time+=dt/120;
  if(r.event){
   this.markers.sample(this.queue,p,this.time,dt/120,nearest(p[R.x],p[R.z]));
   const id=this.markers.near;
   if(id>=0&&r.gate?.[4]===id%3+1&&Math.floor(id/3)===job.zone&&!this.player.data.murals[id]){
    this.player.data.murals[id]=fresh(job.zone);
    this.lights=this.player.lights;
    this.k.e.ac_reward(this.k.p,55,325);
   }
  }
 }
}

