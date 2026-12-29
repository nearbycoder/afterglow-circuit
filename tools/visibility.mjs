// Compare a forced crossing with the original render on the same device.
// Each shot uses identical clock, world, rig and lighting for both passes.
import assert from 'node:assert/strict';
import {PNG} from 'pngjs';
import {studio} from './capture.mjs';

const shots=[
 {name:'Neon ramps',zone:1,position:[.7,0,7.84],from:[4.69,4.16,5.57],speed:19.8,light:.4},
 {name:'Tram fascia',zone:0,position:[0,2.3,12.1],from:[-4.4,5.58,15.86],speed:26.67,
  pose:{mode:1,airtime:.35,pose_time:.355,trick:4,trick_left:.23}},
 {name:'Open street',zone:0,position:[0,0,97],from:[0,2.16,101.85],clear:true}
];
await studio(640,360,async page=>{
 const capture=async(shot,cutaway)=>{
  const data=await page.evaluate(s=>window.stage.save(s).png,{...shot,fov:72,chase:true,quality:3,time:4.5,live:false,cutaway});
  return PNG.sync.read(Buffer.from(data,'base64')).data;
 };
 for(const shot of shots){
  const a=await capture(shot,false),b=await capture(shot,true);
  let changed=0,far=0,hair=0;
  for(let y=0;y<360;y++)for(let x=0;x<640;x++){
   const i=4*(y*640+x);
   const delta=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
   if(delta<=18)continue;
   changed++;
   if(Math.hypot(x-320,y-180)>125)far++;
   if(Math.abs(x-320)<35&&y>125&&y<200&&b[i]>152&&b[i+1]<125&&b[i+2]<70)hair++;
  }
  console.log(shot.name,changed,'pixels changed,',hair,'orange pixels revealed,',far,'outside the window');
  if(shot.clear)assert.equal(changed,0,'clothing and skate parts sharing world materials must stay visible');
  else{
   assert.ok(hair>110,'a blocked skater should be visible');
   assert.ok(far<30&&changed<24000,'preserve the rest of the view');
  }
 }
});
