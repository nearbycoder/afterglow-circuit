// Replay the same lines as the trailer, freeze a simulation tick, export the raw stills
// to the local press kit, then encode the website sizes in a single batch.
import {copyFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {studio} from './capture.mjs';
import {capture,shots} from './shots.mjs';
const out='.tools/press',dest='website/public/stills';
mkdirSync(out,{recursive:true});mkdirSync(dest,{recursive:true});
const region=[[1,.47],[4,.58],[0,.76],[6,.67],[10,.47],[8,.21],[14,.25]];
const play=[[3,.61],[5,.32],[7,.59],[11,.48],[12,.47],[13,.22],[15,.71],[16,.93]];
function select(list,key){
 return list.map(([i,t],n)=>({...capture(shots[i],t),name:key+'-'+n}));
}
const scenes=[...select(region,'district'),...select(play,'ride')];
const crew=Array.from({length:12},(_,id)=>({name:'crew-'+id,zone:0,position:[0,0,0],portrait:true,angle:2.87,orbit:[0,.07,3.55],track:[0,1.11,0],fov:42,skater:id,quality:4}));
const files=[];
async function photograph(scenes,width,height){
 await studio(width,height,async page=>{
  for(const scene of scenes){
   const {png,info}=await page.evaluate(s=>window.stage.save(s),scene);
   if(!info.every(Number.isFinite)||png.length<30000)throw Error(scene.name);
   const path=out+'/'+scene.name;
   writeFileSync(path+'.png',Buffer.from(png,'base64'));
   console.log(scene.name,info.join(' '));
   files.push(scene.name);
  }
 });
}
await photograph(scenes,2560,1440);
await photograph(crew,1248,1248);
for(const name of files){
 const size=name.startsWith('crew')?804:1920;
 for(const w of name.startsWith('ride')?[size,592]:[size]){
  const file=name+(w===size?'':'-sm')+'.webp';
  execFileSync('ffmpeg',['-v','error','-y','-i',out+'/'+name+'.png','-vf','scale='+w+':-1:flags=lanczos','-c:v','libwebp','-quality',String(w===size?88:80),out+'/'+file]);
  copyFileSync(out+'/'+file,dest+'/'+file);
 }
}
