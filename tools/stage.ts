import {compositor,type Card} from './titles';
import {facePlates} from '../game/faces';
// Capture tool, bundled independently. The shipping game has no replay globals
// or test APIs. Shots go through the normal Blood pose, lens and draw queues.
import {trafficWindow} from '../game/camera';
import {Kernel} from '../game/kernel';
import {City} from '../game/space';
import {MovingCity,Sparks} from '../game/living';
import {Queue,kit} from '../game/mesh';
import {prints,blankWall} from '../game/prints';
import {webgpu} from '../game/webgpu';
import {webgl} from '../game/webgl';
import {R,L,R0} from '../game/schema';
import {Profile} from '../game/save';
import {configure} from '../game/effects';
import {districts} from '../website/lib/catalog';
import {spawn} from '../worlds/courses';
import {paint,fresh} from '../game/studio';
type Point=[number,number,number];
export type Shot={
 name:string,zone:number,skater?:number,from?:Point,position?:Point,orbit?:[number,number,number],track?:Point,at?:Point,
 light?:number,rain?:number,exposure?:number,start?:number,fov?:number,angle?:number,speed?:number,live?:boolean,
 model?:boolean,portrait?:boolean,blackout?:boolean,theme?:number,pose?:Partial<Record<keyof typeof R,number>>,
 gear?:Partial<Record<keyof typeof L,number>>,input?:[ticks:number,gas:number,turn:number,held:number,tap:number][],
 time?:number,chase?:boolean,cutaway?:boolean,effects?:number,quality?:number,smoothing?:boolean
};
export async function setup(width:number,height:number,gpu=true){
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 canvas.style.display="none";document.body.append(canvas);
 const city=new City(),q=new Queue(),profile=new Profile(),sparks=new Sparks();
 const [k,meshes,sheets]=await Promise.all([Kernel.load(),kit(),prints(),Promise.all(districts.map((_,i)=>city.load(i)))]);
 const live=new MovingCity(k);
 const gfx=(gpu&&await webgpu(canvas,meshes,sheets,true))||webgl(canvas,meshes,sheets);
 const prepFace=facePlates(gfx,sheets);
 const cut=await compositor(width,height);
 const lights=districts.map(()=>0);
 let clock=0,initial=0;
 function begin(shot:Shot){
  const zone=shot.zone,area=districts[zone];
  const p=k.rider;
  p.set(R0);profile.data.skater=shot.skater??0;profile.apply(p,k.outfit);
  const [x,y,z]=shot.position??[0,spawn(zone)[1],spawn(zone)[2]-area.z];
  p[R.x]=x+area.x;p[R.y]=y;p[R.z]=z+area.z;p[R.speed]=shot.speed??0;
  p[R.yaw]=p[R.travel]=shot.angle??0;
  for(const [slot,value] of Object.entries(shot.pose??{}))p[R[slot as keyof typeof R]]=value;
  const look=k.outfit;
  for(const [slot,value] of Object.entries(shot.gear??{}))look[L[slot as keyof typeof L]]=value;
  prepFace(look);
  initial=shot.start??3;clock=0;sparks.particles=[];sparks.lastJump=sparks.lastLand=sparks.lastTrick=0;
  for(let id=0;id<lights.length;id++)applyInk(id,id===zone?shot.theme||0:0);
  let seed=29123;
  Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
 }
 function applyInk(zone:number,theme:number){
  const changed=lights[zone]^theme;
  if(!changed)return;
  lights[zone]=theme;
  for(let id=0;id<3;id++)if(changed&1<<id){
   const i=48+3*zone+id,tile=sheets[i];
   if(theme&1<<id)paint(tile,fresh(zone));else blankWall(tile.getContext('2d')!,i-48);
   gfx.update(i,tile);
  }
 }
 function advance(ticks:number,gas:number,turn:number,held:number,press:number){
  while(ticks>0){
   const n=Math.min(ticks,2);q.clear();
   live.sample(city,q,initial+clock,lights,265);
   for(let j=0;j<n;j++){k.step(gas,turn,held,press);press=0}
   clock+=n/120;ticks-=n;
   sparks.update(n/120,q,k.rider,k.outfit[L.trail],false);
  }
 }
 function render(shot:Shot){
  const time=shot.time??initial+clock,area=districts[shot.zone];
  const quality=shot.quality??4;
  q.clear();
  if(shot.portrait){
   q.part(0,0,-.155,0,35,.3,25,0xfcda00);
   q.part(0,0,4,-4.5,36,14,.1,0x1146bf,12);
   q.part(0,0,4,4.5,36,14,.1,0x1146bf,12);
  }else{
   if(shot.live!==false)live.sample(city,q,time,lights,320);
  }
  if(shot.model!==false)q.add(k.figure());
  const p=k.rider;
  if(shot.model!==false)sparks.update(0,q,p,k.outfit[L.trail],false);
  const [dx,dy,dz]=shot.track??[0,1,0];
  const [ax,ay,az]=shot.at??[p[R.x]+p[R.recoil_x]-area.x+dx,p[R.y]+p[R.recoil_y]+dy,p[R.z]+p[R.recoil_z]-area.z+dz];
  const [theta,phi,r]=shot.orbit??[0,.1,5];
  const [x,y,z]=shot.from??[ax-Math.sin(theta)*Math.cos(phi)*r,ay+Math.sin(phi)*r,az+Math.cos(theta)*Math.cos(phi)*r];
  const yaw=Math.atan2(ax-x,z-az),pitch=Math.atan2(y-ay,Math.hypot(ax-x,z-az));
  const span=shot.portrait?5:Math.max(30,Math.hypot(ax-x,ay-y,az-z)*1.58);
  const view=k.frame(area.x+x,y,area.z+z,yaw,pitch,width/height,(shot.fov??54)*Math.PI/180,span);
  if(shot.chase)trafficWindow(view,k.world,k.count,p[R.x]+p[R.recoil_x],p[R.y]+p[R.recoil_y]+1,p[R.z]+p[R.recoil_z],shot.cutaway);
  view[35]=time;view[40]=shot.light??0;view[41]=shot.rain??0;view[42]=p[R.thrust]+Math.max(0,p[R.speed]-18)*.036;
  view[43]=0;view[44]=width;view[45]=height;view[46]=[0,512,1024,2048,3072][quality];view[47]=1;
  const settings=profile.settings;settings.exposure=shot.exposure??100;settings.effects=shot.effects??4095;
  settings.smoothing=shot.smoothing??true;
  configure(view,settings,quality,shot.portrait);
  if(!shot.portrait){live.backdrop.draw(q,view,550);city.draw(q,view,320)}
  gfx.draw(view,q);
  return [p[R.x]-area.x,p[R.y],p[R.z]-area.z,p[R.speed],p[R.mode],p[R.trick],p[R.rail_count]].map(x=>+x.toFixed(2));
 }
 function still(shot:Shot){
  begin(shot);
  for(const ctrl of shot.input??[])advance(...ctrl);
  return render(shot);
 }
 function sheet(shots:Shot[],columns:number){
  const result=document.createElement('canvas');
  result.width=columns*width;result.height=height*Math.ceil(shots.length/columns);
  const ctx=result.getContext('2d')!;
  const info=shots.map((s,i)=>{
   const state=still(s),x=(i%columns)*width,y=Math.floor(i/columns)*height;
   ctx.drawImage(canvas,x,y,width,height);
   ctx.fillStyle='#101020dd';ctx.fillRect(x+8,y+8,Math.min(width-16,18+7*s.name.length),25);
   ctx.fillStyle='#fff';ctx.font='bold 12px monospace';ctx.fillText(s.name,x+15,y+25);
   return state;
  });
  return {png:result.toDataURL('image/png').split(',')[1],info};
 }
 function save(s:Shot){
  const info=still(s);
  return {png:canvas.toDataURL('image/png').split(',')[1],info};
 }
 function frame(s:Shot,reset=false,card?:Card){
  if(reset)begin(s);
  else applyInk(s.zone,s.theme||0);
  for(const ctrl of s.input??[])advance(...ctrl);
  const info=render(s);
  return {jpg:cut(canvas,card).toDataURL('image/jpeg',.974).split(',')[1],info};
 }
 return {name:gfx.name,sheet,save,frame};
}
