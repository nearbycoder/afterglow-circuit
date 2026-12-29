import assert from 'node:assert/strict';
import {engine,Bench,bytes} from './bench';
import {R,R0} from '../game/schema';
import {Chase,angle,screen} from '../game/camera';
import {decodeBank} from '../game/mesh';
import type {Input} from '../game/input';

const k=await engine(),b=new Bench(k),meshes=decodeBank(bytes('prismkit.bin'));
const p=k.rider;
b.city.collisions(k,0,11.5);
// Cross the Old Quarter tram span on the center line at 97 km/h.
// The blue trim and yellow sign extend past the structural collider.
// The crossing is at the center of the 84 m span, so project each ray
// from an animated vertex to the eye onto the YZ plane.
function covered(y:number,z:number,ey:number,ez:number){
 if(Math.max(y,ey)<5||Math.min(y,ey)>5.58)return false;
 const a=(5-y)/(ey-y),b=(5.58-y)/(ey-y);
 const first=z+(ez-z)*Math.max(0,Math.min(a,b));
 const last=z+(ez-z)*Math.min(1,Math.max(a,b));
 return Math.max(first,last)>=8.50&&Math.min(first,last)<=14.71;
}
let seen=0,miss=0,frames=0,backstep=0,pan=0,closing=0;
for(const hz of [30,60,90,120,144,240])for(const side of [-1,1])for(const aspect of [16/9,390/844]){
 for(const zoom of [-1.5,0,1.5]){
  const camera=new Chase();
  p.set(R0);
  p[R.speed]=27;p[R.mode]=1;p[R.trick]=4;p[R.pose_time]=.355;
  let last=0;
  for(let i=0;i<hz;i++){
   const t=i/hz;
   const time=t-.45;
   p[R.age]=4.05+t;p[R.z]=12-27*time;
   p[R.y]=Math.max(0,2.32-13.9*time*time);p[R.vy]=-27.8*time;
   p[R.airtime]=t;p[R.trick_left]=Math.max(0,.69-t);
   const orbit=Math.sin(t*1.49)*1.8*side;
   const input={zoom,orbit,orbiting:true,tilt:.158*Math.sin(t*2.98)} as Input;
   const prior=camera.arm;
   const view=camera.update(k,input,1/hz,aspect);
   const turn=side*angle(view[36]-last);
   last=view[36];
   if(Math.abs(time)>.26)continue;
   frames++;
   assert.ok(view[55]>=0,'a clear underpass should never need an opening');
   closing=Math.max(closing,(prior-camera.arm)*hz);
   backstep=Math.max(backstep,-turn);pan=Math.max(pan,turn*hz);
   // Cycle the crew with the camera samples and inspect the actual
   // Bloodshot meshes. Center-screen framing alone misses a covered head.
   b.player.data.skater=i%12;b.player.apply(p,k.outfit);
   const pose=k.figure();
   for(let j=0;j<pose.length;j+=20){
    const verts=meshes[pose[j+19]].vertices;
    for(let n=0;n<verts.length;n+=8*41){
     const u=verts[n],v=verts[n+1],w=verts[n+2];
     const x=pose[j]*u+pose[j+1]*v+pose[j+2]*w+pose[j+3];
     const y=pose[j+4]*u+pose[j+5]*v+pose[j+6]*w+pose[j+7];
     const z=pose[j+8]*u+pose[j+9]*v+pose[j+10]*w+pose[j+11];
     const point=screen(view,x,y,z);
     if(covered(y,z,view[33],view[34])||point.w<=0||point.x<=0||point.x>=1||point.y<=0||point.y>=1)miss++;
     seen++;
    }
   }
  }
 }
}
console.log(frames,'passing views,',seen,'vertex rays,',miss,'covered or off screen. Reverse turn',backstep,'rad, fastest pan',pan.toFixed(2),'rad/s');
assert.ok(seen>1e6);
assert.equal(miss,0);
assert.ok(backstep<.00001&&pan<4);
assert.ok(closing<26,'avoid snapping inward on a glancing post at full portrait zoom');
