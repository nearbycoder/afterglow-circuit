// External browser probe. The production loop updates F3 and submits the
// scene in the same animation callback. A MutationObserver runs after that
// callback. These timings exclude the hardware, compositor and panel.
import {graphicsBrowser} from './capture.mjs';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const base=new URL(process.env.AC_URL||'http://localhost:3000/');
const rounds=Number(process.env.SAMPLES||30);
const renderer=process.env.AC_GL?'webgl':'webgpu';
const browser=await graphicsBrowser();
const output=[];
try{
 for(const device of ['keyboard','mouse','xbox','touch']){
  const touch=device==='touch';
  const viewport=touch?{width:844,height:390}:{width:1920,height:1080};
  const page=await browser.newPage({viewport,hasTouch:touch,serviceWorkers:'block'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(({renderer,touch,gamepad})=>{
   localStorage.setItem('afterglow-circuit:1',JSON.stringify({v:1,settings:{touch,renderer,quality:3}}));
   let frame=0;
   function mark(){frame++;requestAnimationFrame(mark)}
   requestAnimationFrame(mark);
   const pad={id:'Xbox timing probe',mapping:'standard',connected:true,index:0,axes:[0,0,0,0],
    buttons:Array.from({length:17},()=>({pressed:false,touched:false,value:0}))};
   if(gamepad)Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]});
   let start;
   const press=()=>{start={time:performance.now(),frame}};
   addEventListener('keydown',e=>{if(e.code==='Space')press()},true);
   addEventListener('mousedown',e=>{if(e.button===1&&!start)press()},true);
   addEventListener('pointerdown',e=>{if(e.button===1||e.target.closest?.('[data-move=jump]'))press()},true);
   window.probe={
    pad(i,on){
     if(i===0&&on)press();
     pad.buttons[i]={pressed:on,touched:on,value:+on};
    },
    watch(){
     const stats=document.querySelector('#stats');
     const observer=new MutationObserver(()=>{
      if(!start||!stats.textContent.includes('jumps 1 '))return;
      this.samples.push({ms:performance.now()-start.time,frames:frame-start.frame});start=undefined;
     });
     observer.observe(stats,{childList:true,subtree:true,characterData:true});
    },
    samples:[]
   };
  },{renderer,touch,gamepad:device==='xbox'});
  await page.goto(new URL('play#zone-0',base).href,{waitUntil:'domcontentloaded'});
  await page.locator('#loader').waitFor({state:'hidden'});
  await page.locator('#hud').waitFor();
  await page.keyboard.press('F3');
  const stats=page.locator('#stats');
  await page.waitForFunction(()=>/[1-9]\d* fps/.test(document.querySelector('#stats')?.textContent||''));
  const backend=(await stats.innerText()).split('  /  ')[0];
  assert.ok(backend.toLowerCase().includes(renderer),backend);
  await page.evaluate(()=>window.probe.watch());
  const pad=(key,held)=>page.evaluate(([i,on])=>window.probe.pad(i,on),[key,held]);
  const center=async selector=>{
   const r=await page.locator(selector).boundingBox();
   assert.ok(r,selector);
   return [r.x+r.width/2,r.y+r.height/2];
  };
  const jump=touch?await center('[data-move=jump]'):[],reset=touch?await center('#touch-reset'):[];
  const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const warmup=3;
  for(let i=0;i<rounds+warmup;i++){
   // Vary phase within the refresh period. The time under test starts
   // inside the page after the browser has dispatched the input.
   await page.evaluate(t=>new Promise(resolve=>setTimeout(resolve,t)),i*7%17);
   if(touch)await page.touchscreen.tap(...jump);
   else if(device==='xbox')await pad(0,true);
   else if(device==='mouse')await page.mouse.click(860,484,{button:'middle'});
   else await page.keyboard.press('Space');
   await page.waitForFunction(n=>window.probe.samples.length>n,i,{timeout:3500});
   if(device==='xbox')await pad(0,false);
   await settle();
   assert.match(await stats.textContent(),/jumps 1 /,'a single input must take off exactly once');
   if(touch)await page.touchscreen.tap(...reset);
   else if(device==='xbox')await pad(11,true);
   else await page.keyboard.press('r');
   await page.waitForFunction(()=>document.querySelector('#stats')?.textContent.includes('jumps 0 '),null,{timeout:3500});
   if(device==='xbox')await pad(11,false);
   await settle();
  }
  assert.deepEqual(errors,[]);
  const samples=await page.evaluate(n=>window.probe.samples.slice(n),warmup);
  assert.equal(samples.length,rounds);
  const ms=samples.map(s=>s.ms).sort((a,b)=>a-b);
  const pct=q=>+ms[Math.ceil(ms.length*q)-1].toFixed(2);
  const result={backend,device,viewport,rounds,firstFrame:samples.filter(s=>s.frames<=1).length,
   worstFrames:Math.max(...samples.map(s=>s.frames)),medianMs:pct(.5),p95ms:pct(.95),maxMs:pct(1)};
  console.log(JSON.stringify(result));
  output.push({...result,samples});await page.close();
 }
 if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify(output,null,2)+'\n');
}finally{await browser.close()}
