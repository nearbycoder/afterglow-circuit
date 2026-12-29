import assert from 'node:assert/strict';
import {Bench,bytes,engine} from './bench';
import {Reel} from '../game/reel';
import {moveIds} from '../game/moves';
import {decodeBank} from '../game/mesh';

// Project the packed Bloodshot geometry through the same clip matrix as a
// live preview. Include the slanted edges of the comic panel and both
// extremes of the orbit control. Only the skater enters Queue.add here.
const k=await engine(),b=new Bench(k),q=b.queue,reel=new Reel(k);
const meshes=decodeBank(bytes('prismkit.bin'));
const faces=[0,.146,.19,.245,.28,.33,.38,.413,.47,.52,.565,.60,.68,.735,.81,.95];
let pose:Float32Array=Float32Array.from([]);
q.add=items=>{pose=items};
let views=0,missed=0,worst=0,where='';
function margin(m:Float32Array){
 let excess=-1;
 for(let j=0;j<pose.length;j+=20){
  const verts=meshes[pose[j+19]].vertices;
  for(let i=0;i<verts.length;i+=8*17){
   const u=verts[i],v=verts[i+1],w=verts[i+2];
   const x=pose[j]*u+pose[j+1]*v+pose[j+2]*w+pose[j+3];
   const y=pose[j+4]*u+pose[j+5]*v+pose[j+6]*w+pose[j+7];
   const z=pose[j+8]*u+pose[j+9]*v+pose[j+10]*w+pose[j+11];
   const depth=m[3]*x+m[7]*y+m[11]*z+m[15];
   const dx=(m[0]*x+m[4]*y+m[8]*z+m[12])/depth;
   const dy=(m[1]*x+m[5]*y+m[9]*z+m[13])/depth;
   excess=Math.max(excess,Math.abs(dx-.04*dy)-.96,Math.abs(dy)-1);
  }
 }
 return excess;
}
const all=!!process.env.ROSTER;
for(const rider of all?Array.from({length:12},(_,i)=>i):[0,7]){
 b.player.data.skater=rider;b.player.apply(k.rider,k.outfit);
 for(const id of moveIds){
  reel.load(id);
  for(const t of faces){
   reel.seek(t);
   for(const angle of all?[id>=47?3.92:2.55,0,1.52,3.14,4.72]:[id>=47?3.92:2.55]){
    for(const aspect of [.79,1.4])for(const tilt of [.094,-.24,.53]){
     q.clear();
     const miss=margin(reel.draw(q,aspect,angle,tilt));
     if(miss>0)missed++;
     if(miss>worst){worst=miss;where=JSON.stringify({rider,id,t,angle,aspect,tilt})}
     views++;
    }
   }
  }
 }
}
console.log(views+' trick book camera samples, '+missed+' clipped');
assert.equal(missed,0,where+' overflow '+worst);
