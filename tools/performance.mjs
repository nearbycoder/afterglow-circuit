// Run with the production site or local server. The measurement starts after
// loading, shader warmup and the first second of in-world animation.
import {graphicsBrowser} from './capture.mjs';
import {writeFileSync} from 'node:fs';
const base=new URL(process.env.AC_URL||'http://localhost:3000/');
const browser=await graphicsBrowser();
const [width,height]=(process.env.SIZE||'1280x720').split('x').map(Number);
const pairs=(process.env.PROBES||'0-0,0-9,2-1,1-6,6-11').split(',').map(s=>s.split('-').map(Number));
const render=process.env.AC_GL?'webgl':'webgpu';
const measure=+(process.env.TIMING||4);
const output=[];
try{
 for(const [district,skater] of pairs){
  const page=await browser.newPage({viewport:{width,height},serviceWorkers:'block'});
  page.on('pageerror',err=>console.error(err.message));
  await page.addInitScript(({skater,render,level})=>{
   localStorage.setItem('afterglow-circuit:1',JSON.stringify({v:1,skater,settings:{renderer:render,quality:level}}));
  },{skater,render,level:Number(process.env.LEVEL||3)});
  const start=Date.now();
  await page.goto(new URL('play#zone-'+district,base).href,{waitUntil:'domcontentloaded'});
  await page.locator('#hud').waitFor({timeout:35000});
  await page.locator('#loader').waitFor({state:'hidden'});
  const startup=Date.now()-start;
  await page.keyboard.press('F3');await page.waitForFunction(()=>/[1-9]\d* fps/.test(document.querySelector('#stats')?.textContent||''));
  await page.keyboard.down('w');
  const run=await page.evaluate(async(seconds)=>{
   let start=0,last=0;
   const ticks=[];
   const stats=document.querySelector('#stats');
   let action=0;
   const send=(code,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true}));
   await new Promise(resolve=>{
    function frame(t){
     if(!start)start=t;
     else ticks.push(t-last);
     last=t;
     const elapsed=(t-start)/1000;
     if(elapsed>=action*.79+.22){
      const key=['KeyK','KeyJ','KeyL','KeyI'][action++%4];
      send(key,true);send(key,false);
     }
     if(elapsed>=seconds)resolve();else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
   });
   ticks.sort((a,b)=>a-b);
   const round=n=>+n.toFixed(2);
   return {fps:round(1000*ticks.length/(last-start)),p50ms:round(ticks[Math.floor(ticks.length*.5)]),p95ms:round(ticks[Math.floor(ticks.length*.95)]),
    p99ms:round(ticks[Math.floor(ticks.length*.99)]),over33:ticks.filter(t=>t>33.6).length,frames:ticks.length,
    stage:document.querySelector('#stage').width+'×'+document.querySelector('#stage').height,status:stats.innerText.split('\n')[0]};
  },measure);
  output.push({district,skater,startup,...run});console.log(output.at(-1));
  await page.close();
 }
 if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify(output,null,2)+'\n');
}finally{await browser.close()}
