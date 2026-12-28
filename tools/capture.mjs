import {build} from 'esbuild';
import {shaders} from './glsl.mjs';
import {chromium} from '@playwright/test';
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

export function graphicsBrowser(){
 const args=['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-webgpu','--disable-gpu-compositing'];
 if(process.env.AC_SOFTWARE)args.push('--enable-unsafe-swiftshader','--use-angle=swiftshader');
 else if(process.platform==='linux')args.push('--enable-features=Vulkan','--use-angle=vulkan','--use-vulkan=native','--disable-features=SkiaGraphite');
 return chromium.launch({channel:'chromium',args,headless:true});
}
export async function studio(width,height,work){
 const js=await build({entryPoints:['tools/stage.ts'],write:false,bundle:true,format:'esm',target:'es2022',plugins:[shaders]});
 const browser=await graphicsBrowser();
 try{

  const page=await browser.newPage({viewport:{width,height},serviceWorkers:'block'});
  page.on('console',m=>{if(m.type()==='error')console.warn(m.text().slice(0,1000))});
  page.on('pageerror',e=>console.warn('Studio',e.message));
  const base=new URL(process.env.AC_URL||'http://localhost:3000/');
  await page.route(new URL('game/stage.mjs',base).href,r=>r.fulfill({contentType:'text/javascript',body:js.outputFiles[0].text}));
  await page.goto(base.href,{waitUntil:'domcontentloaded'});
  const name=await page.evaluate(async({width,height,base,webgpu})=>{
   const {setup}=await import(new URL('game/stage.mjs',base).href);
   window.stage=await setup(width,height,webgpu);
   return window.stage.name;
  },{width,height,base:base.href,webgpu:!process.env.AC_GL&&!process.env.AC_SOFTWARE});
  console.log('Studio',width,height,name);
  return await work(page);
 }finally{await browser.close()}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [,,infile,output='.tools/shoot',spec='1280x720',grid='0']=process.argv;
 const [w,h]=spec.split('x').map(Number);
 const shots=infile?JSON.parse(readFileSync(infile,'utf8')):Array.from({length:12},(_,i)=>({zone:0,name:'Crew '+i,position:[0,0,0],portrait:true,angle:2.87,orbit:[0,.1,3.37],track:[0,1.1,0],fov:43,skater:i,quality:2}));
 mkdirSync(output,{recursive:true});
 await studio(w,h,async page=>{
  if(+grid){
   const {png,info}=await page.evaluate(({shots,cols})=>window.stage.sheet(shots,cols),{shots,cols:+grid});
   writeFileSync(output+'/sheet.png',Buffer.from(png,'base64'));
   writeFileSync(output+'/report.json',JSON.stringify(info));
  }else for(const shot of shots){
   const {png,info}=await page.evaluate(s=>window.stage.save(s),shot);
   writeFileSync(output+'/'+shot.name+'.png',Buffer.from(png,'base64'));
   console.log(shot.name,info.join(' '));
  }
 });
}
