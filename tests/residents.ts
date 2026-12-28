import assert from 'node:assert/strict';
import {districts} from '../website/lib/catalog';
import {Bench,engine} from './bench';
import {R} from '../game/schema';
import {liveCapacity} from '../game/living';
const b=new Bench(await engine()),k=b.k;
const bytes=k.reserve(8*12);
const p=b.p;
const problems=new Map<string,number>();
let sampled=0,peak=0;
for(const [id,zone] of districts.entries()){
 const shape=b.city.zones.get(id)!.data.shapes;
 const list=[];
 for(let i=0;i<shape.length;i+=8){
  const [kind,x,y,z,w,h,d]=shape.subarray(i,i+7);
  if(!kind||kind>5)continue;
  const a=x-zone.x,c=z-zone.z;
  const obstacle=kind===3? {kind,a,c,y,w:w-zone.x,h,d:d-zone.z}:{kind,a,c,y,w,h,d};
  list.push(obstacle);
 }
 const found=(g:number,issue:string,x:number,z:number)=>{
  const key=`Zone ${id} route ${g} ${issue}`;
  if(!problems.has(key))console.info(key,Math.round(x),Math.round(z));
  problems.set(key,(problems.get(key)||0)+1);
 };
 const station=2000;
 for(let step=0;step<station;step++){
  assert.equal(k.e.ac_walks(id,step/station,bytes,8),8);
  const points=new Float32Array(k.e.memory.buffer,bytes,24);
  for(let g=0;g<8;g++){
   const x=points[g*3],z=points[g*3+2],y=points[g*3+1];
   assert.ok([x,y,z].every(Number.isFinite));
   let supported=false;
   for(const q of list){
    if(q.kind===3){
     if(Math.min(q.y,q.h)>y+2.12||Math.max(q.y,q.h)<y+.25)continue;
     const dx=q.w-q.a,dz=q.d-q.c,len=dx*dx+dz*dz;
     const t=Math.min(1,Math.max(0,((x-q.a)*dx+(z-q.c)*dz)/(len||1)));
     const a=q.a+t*dx-x,c=q.c+t*dz-z,high=q.y+t*(q.h-q.y);
     if(a*a+c*c<.27*.27&&high>y+.25&&high<y+2.12)found(g,'rail '+[q.a,q.c].map(Math.round),x,z);
    }else{
     const dx=Math.abs(x-q.a)-q.w/2,dz=Math.abs(z-q.c)-q.d/2;
     if(dx>.23||dz>.23)continue;
     const top=q.y+q.h/2,bottom=q.y-q.h/2;
     if(q.kind===1&&Math.abs(y-top)<.152&&dx<.025&&dz<.025)supported=true;
     if(top-y>.164&&bottom-y<1.93)found(g,'solid '+[q.a,q.c].map(Math.round),x,z);
    }
   }
   if(!supported)found(g,'no foot contact',x,z);
   sampled++;
   if(step%250===0){
    p[R.x]=zone.x+x;p[R.y]=y;p[R.z]=zone.z+z;
    const n=k.e.ac_live(k.p,id,step/9,7,b.moving.pieces,liveCapacity,b.moving.bodies,120,b.moving.info,2);
    const [total]=new Uint32Array(k.e.memory.buffer,b.moving.info,2);
    assert.ok(n&&n===total,'Missing live data in '+zone.name+' '+total);
    const draws=new Float32Array(k.e.memory.buffer,b.moving.pieces,n*20);
    assert.ok(draws.every(Number.isFinite),'Non-finite live transform '+zone.name);
    peak=Math.max(n,peak);
   }
  }
 }
}
console.log(`${sampled} samples across ${districts.length*8} promenades, ${problems.size} conflicts, peak ${peak}/${liveCapacity} draws`);
assert.equal(problems.size,0);

