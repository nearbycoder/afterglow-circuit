import {readFileSync} from "node:fs";
const pieces=JSON.parse(readFileSync("assets/generated/meshes.json","utf8")) as {name:string,triangles:number}[];
import assert from 'node:assert/strict';
import {Bench,engine} from './bench';
import {campaign} from '../worlds/courses';
import {crew} from '../website/lib/catalog';
import {L,R,R0} from '../game/schema';
import {closet,options,color} from '../game/save';
import {tricks} from '../game/tricks';
const k=await engine(),b=new Bench(k);
b.start(campaign[0]);
let poses=0,largest=0;
function inspect(){
 const draw=k.figure();
 assert.ok(draw.length>=20*60&&draw.length<20*384&&draw.every(Number.isFinite));
 for(let i=0;i<draw.length;i+=20){
  assert.ok(draw[i+19]>=0&&draw[i+19]<pieces.length&&Number.isInteger(draw[i+19]));
  for(const a of [0,4,8])assert.ok(Math.hypot(draw[i+a],draw[i+a+1],draw[i+a+2])>.00001);
 }
 largest=Math.max(largest,draw.length/20);poses++;
 return draw.slice();
}
for(let i=0;i<crew.length;i++){
 b.player.data.skater=i;
 b.player.apply(k.rider,k.outfit);
 for(const [slot] of closet){
  const before=k.outfit[L[slot]];
  for(let j=0;j<options(slot).length;j++){
   k.outfit[L[slot]]=color(slot,j)??j;inspect();
  }
  k.outfit[L[slot]]=before;
 }
 for(let id=1;id<=50;id++){
  if(id>32&&id<43)continue;
  const mode=id<=32?1:id<=46?2:3;
  for(let frame=0;frame<4;frame++){
   const p=k.rider;p.set(R0);p[R.mode]=mode;p[R.trick]=id;p[R.pose_time]=.48;p[R.trick_left]=.48-.12*frame;
   p[R.speed]=22;p[R.effort]=.82;p[R.nx]=1;p[R.age]=id+.12*frame;p[R.lean]=Math.sin(id);
   p[R.spin]=id>8&&id<=32?frame*Math.PI/2:0;p[R.flip]=id>16&&id<=32?frame*Math.PI/2:0;
   assert.ok(tricks[id]);inspect();
  }
 }
}
const delta=(i:number,j:number)=>{
 k.outfit[L.gear]=i;const a=inspect();
 k.outfit[L.gear]=j;const other=inspect();
 assert.notDeepEqual(a,other);
};
delta(0,1);delta(0,2);delta(2,3);
console.log(poses+' wardrobe and pose checks across '+crew.length+' riders. Largest rig '+largest+' of 384 parts.');
