// Clip each complete grind against the expanded footprint of every solid.
// A linear ramp or parabolic bank has convex height along a line, so its
// highest point relative to the skates occurs at an end of the clipped span.
import {Bench,engine} from './bench';
import {R,R0} from '../game/schema';
import {districts} from '../website/lib/catalog';
type Shape=number[];

function obstructs([,ax,ay,az,bx,by,bz]:Shape,[kind,x,y,z,w,h,d,tag]:Shape){
 const bottom=y-h*.5;
 let near=0,far=1;
 function keep(a:number,b:number){
  if(a<0&&b<0)return false;
  if(a<0)near=Math.max(near,a/(a-b));
  if(b<0)far=Math.min(far,a/(a-b));
  return near<=far;
 }
 const margin=.21;
 if(!keep(ax-x+w*.5+margin,bx-x+w*.5+margin)||!keep(x-ax+w*.5+margin,x-bx+w*.5+margin)||
    !keep(az-z+d*.5+margin,bz-z+d*.5+margin)||!keep(z-az+d*.5+margin,z-bz+d*.5+margin)||
    !keep(ay+1.69-bottom,by+1.69-bottom))return false;
 const height=(xx:number,zz:number)=>.5+[(z-zz)/d,(xx-x)/w,(zz-z)/d,(x-xx)/w][tag%4];
 const a=height(ax,az),b=height(bx,bz);
 function hit(t:number){
  const u=kind===1?1:Math.min(1,Math.max(0,a+(b-a)*t));
  return bottom+h*(kind===4?u*u:u)>ay+(by-ay)*t+.116;
 }
 // The clamped crest is a third candidate when the rail extends past it.
 const crest=(1-a)/(b-a);
 return hit(near)||hit(far)||(kind!==1&&near<crest&&crest<far&&hit(crest));
}
const b=new Bench(await engine());
let rails=0,lights=0,errors=0,rides=0;
for(const [id,zone] of b.city.zones){
 const shapes=zone.data.shapes,d=districts[id];
 const track:Shape[]=[],terrain:Shape[]=[];
 for(let i=0;i<shapes.length;i+=8){
  const s=[...shapes.subarray(i,i+8)];
  if(s[0]===3)track.push(s);
  if([1,2,4].includes(s[0]))terrain.push(s);
 }
 b.p[R.x]=d.x;b.p[R.z]=d.z;b.queue.clear();
 b.moving.sample(b.city,b.queue,0,districts.map(()=>7),168);
 const w=b.k.world;
 for(let i=b.city.size*8;i<b.k.count*8;i+=8){
  if(w[i]===3&&w[i+7]===1&&Math.abs(w[i+1]-d.x)<144&&Math.abs(w[i+3]-d.z)<144){
   track.push([...w.subarray(i,i+8)]);lights++;
  }
 }
 const local=(s:Shape)=>s.map((n,i)=>+(n-(i===1||s[0]===3&&i===4?d.x:i===3||s[0]===3&&i===6?d.z:0)).toFixed(2)).join(',');
 for(const rail of track){
  rails++;
  if(rail[7]===1&&rail[2]<2+(id===6?16:0)){
   const second=track.find(t=>t[7]===1&&t[1]===rail[4]&&t[3]===rail[6]);
   if(!second)throw Error('Missing continuation on '+local(rail));
   for(const reverse of [false,true]){
    const first=reverse?second:rail,last=reverse?rail:second;
    const [a,c]=reverse?[4,1]:[1,4];
    const p=b.p;
    p.set(R0);p[R.x]=first[a];p[R.y]=first[a+1]+.07;p[R.z]=first[a+2];
    p[R.yaw]=p[R.travel]=Math.atan2(first[c]-first[a],first[a+2]-first[c+2]);
    p[R.mode]=1;p[R.speed]=18;p[R.auto_balance]=1;p[R.assist]=1;
    // Only the two actual Blood-authored segments can catch the rider.
    b.k.world.set(rail);b.k.world.set(second,8);b.k.count=2;
    for(let tick=0;tick<500;tick++){
     b.k.step(1,0,0,0,0);
     if(p[R.mode]!==2)break;
    }
    if(p[R.rail_count]!==1||Math.hypot(p[R.x]-last[c],p[R.z]-last[c+2])>.29){
     console.error('Lost light rail at bend',id,local(rail),reverse);errors++;
    }
    rides++;
   }
  }
  for(const surface of terrain)if(obstructs(rail,surface)){
   console.error(id,local(rail),'crosses',local(surface));errors++;
  }
 }
}
console.log(rails+' rails including '+lights+' Remix segments, '+rides+' full light runs, '+errors+' obstructions');
if(lights!==42||rides!==42||errors)process.exitCode=1;
