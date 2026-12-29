// Reproduce the three input chapters from a running copy of the game.
import {graphicsBrowser} from './capture.mjs';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const base=process.env.AC_URL||'http://localhost:3000/';
const browser=await graphicsBrowser(),out='.tools/control-cuts';
mkdirSync(out,{recursive:true});
const deck=[
 {mode:'keys',label:'Keyboard + mouse',zone:0,id:0,weather:1},
 {mode:'pad',label:'Xbox layout',zone:1,id:4,weather:2},
 {mode:'touch',label:'Touchscreen',zone:2,id:5,weather:1}
];
try{
for(const [index,c] of deck.entries()){
 const {mode,label,zone,id,weather}=c,touch=mode==='touch',pad=mode==='pad';
 const duration=[480,450,524][index];
 const scale=touch?1.5:1;
 const page=await browser.newPage({viewport:touch?{width:864,height:486}:{width:1296,height:729},hasTouch:touch,isMobile:touch,deviceScaleFactor:scale,serviceWorkers:'block'});
 page.on('pageerror',e=>console.log('Error',e.message));
 const session=await page.context().newCDPSession(page);
 await page.addInitScript(({touch,pad,id,weather})=>{
  const settings={renderer:'webgpu',quality:4,touch,weather,exposure:100,volume:30,hints:true,fx:25};
  localStorage.setItem('afterglow-circuit:1',JSON.stringify({v:1,skater:id,settings}));
  if(pad){
   window.controlPad={id:'Xbox test controller',mapping:'standard',index:0,connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,touched:false,value:0}))};
   Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[window.controlPad]});
  }
  // Take one display step after sending all edges for a frame. The
  // production game still runs its ordinary fixed-step accumulator.
  const next=requestAnimationFrame.bind(window),queue=new Map();
  let hold=false,t=0,counter=490000;
  window.requestAnimationFrame=f=>{
   const id=counter++;
   if(hold){queue.set(id,f);return id}
   next(now=>{if(hold)queue.set(id,f);else f(now)});
   return id;
  };
  window.cancelAnimationFrame=id=>queue.delete(id);
  window.freeze=()=>new Promise(resolve=>{
   next(now=>{hold=true;t=now;next(()=>resolve())});
  });
  window.showFrame=()=>{
   t+=1000/60;
   const callbacks=Array.from(queue.values());queue.clear();
   callbacks.forEach(f=>f(t));
  };
 },{touch,pad,id,weather});
 await page.goto(base+'play/#zone-'+zone,{waitUntil:'domcontentloaded'});
 await page.locator('#hud').waitFor();
 await page.locator('#loader').waitFor({state:'hidden'});
 await page.evaluate(()=>document.fonts.ready);
 await page.evaluate(()=>window.freeze());
 await page.evaluate(({index,label,touch})=>{
  const tag=document.createElement('section');tag.id='motionCard';
  tag.innerHTML=`<span>0${index+1}</span><strong>${label}</strong>`;
  document.querySelector('#hud').append(tag);
  const style=document.createElement('style');
  style.innerHTML=`#motionCard{display:flex;position:absolute;top:var(--top);left:50%;transform:translateX(-50%) skewX(-9deg) rotate(-1deg);box-shadow:4px 4px #0e0c19;background:#0e0c19;color:#fffef2;white-space:nowrap;align-items:center;font-size:${touch?'1.13em':'1.45em'};line-height:1.1;border:2px solid #10101d;letter-spacing:.025em}
   #motionCard span{padding:.31em .5em;color:#100c1c;background:${['#ffed08','#39ffdc','#ff699d'][index]}}
   #motionCard strong{padding:0 .68em 0 .62em;font-weight:800}
  `;document.head.append(style);
 },{label,index,touch});
 const pts={};
 if(touch){
  for(const k of ['stick','jump','spin','flip','grab','boost']){
   const box=await page.locator(k==='stick'?'#stick':'[data-move='+k+']').boundingBox();
   assert.ok(box,'Missing touch control '+k);
   pts[k]={x:box.x+box.width/2,y:box.y+box.height*(k==='stick'?.09:.5)};
  }
 }
 const touchSend=(type,cmd)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:[{id:1,...pts.stick},...cmd?[{id:2,...pts[cmd]}]:[]]});
 for(let i=0;i<12;i++)await page.evaluate(()=>window.showFrame());
 let prev=[],button='',touching=false;
 const keys={push:'w',jump:'Space',spin:'k',flip:'l',grab:'j',boost:'Shift'};
 const buttons={jump:0,spin:1,flip:3,grind:10,boost:7};
 for(let f=0;f<duration;f++){
  const on=(t,n=7)=>f>=t&&f<t+n;
  const cmds=['push'];
  if(!pad&&!touch){
   if(on(59)||on(246)||on(281))cmds.push('jump');
   if(on(69))cmds.push('spin');
   if(on(263))cmds.push('grab');
   if(on(292))cmds.push('flip');
   if(on(183,34))cmds.push('boost');
   if(f===239)await page.mouse.move(665,319);
   if(f===240)await page.mouse.down({button:'right'});
   if(on(240,63))await page.mouse.move(665+339*Math.sin((f-240)/63*Math.PI/2),319+48*Math.sin((f-240)/63*Math.PI));
   if(f===303)await page.mouse.up({button:'right'});
   for(const k of cmds)if(!prev.includes(k))await page.keyboard.down(keys[k]);
   for(const k of prev)if(!cmds.includes(k))await page.keyboard.up(keys[k]);
  }else if(pad){
   if(on(43)||on(74)||on(232))cmds.push('jump');
   if(on(52)||on(242))cmds.push('flip');
   if(on(81))cmds.push('spin');
   if(on(137,66))cmds.push('grind');
   if(on(278,45))cmds.push('boost');
   await page.evaluate(({list,right})=>{
    const p=window.controlPad;p.axes=[.028,-1,right,0];
    p.buttons.forEach((b,i)=>{b.value=+(b.pressed=b.touched=list.includes(i))});
   },{list:cmds.slice(1).map(k=>buttons[k]),right:on(34,43)?-.7:0});
  }else{
   const current=on(54,9)||on(191,9)||on(328,9)?'jump':on(63,17)?'spin':on(200,16)?'grab':on(247,49)?'boost':on(337,18)?'flip':'';
   if(f===0||current!==button){
    const event=current&&touching?'touchMove':current||!f?'touchStart':'touchEnd';
    await touchSend(event,current);button=current;touching=!!current;
   }
  }
  prev=cmds;
  await page.evaluate(f=>{
   const tag=document.querySelector('#motionCard');
   if(tag){
    const slide=Math.pow(Math.min(1,Math.max(0,(f-122)/12)),2);
    tag.style.translate='0 -'+slide*280+'%';tag.style.opacity=1-slide;
   }
   window.showFrame();
  },f);
  await page.screenshot({type:'jpeg',quality:95,path:out+'/'+mode+'-'+f+'.jpg'});
 }
 const device=await page.locator('#ui').getAttribute('data-device');
 assert.equal(device,pad?'xbox':touch?'touch':'keyboard');
 console.log(device,duration,'frames');
 await page.close();
}
}finally{await browser.close()}
