// Compare the complete first call across the browser input paths. Use the
// saved race clock for parity. Wall time includes browser and GPU scheduling.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {graphicsBrowser} from './capture.mjs';

const url=new URL('play/',process.env.AC_URL||'http://localhost:3000/');
const browser=await graphicsBrowser(),runs=[];
const cases=[
 ['keyboard'],['mouse'],['xbox'],['touch'],
 ['xbox',.05], // 2.86 degrees to the right of a full push
 ['touch',-3] // three CSS pixels to the left on a high-density screen
];
try{
 for(const [device,offset=0] of cases){
  const pad=device==='xbox',touch=device==='touch';
  const page=await browser.newPage({
   hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1,serviceWorkers:'block',
   viewport:touch?{width:844,height:390}:{width:1280,height:720}
  });
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  if(pad)await page.addInitScript(()=>{
   window.controls={index:0,id:'Xbox test controller',mapping:'standard',connected:true,axes:[0,0,0,0],
    buttons:Array.from({length:17},()=>({value:0,touched:false,pressed:false})),rumbles:[],
    vibrationActuator:{playEffect(mode,e){window.controls.rumbles.push({mode,...e});return Promise.resolve('complete')}}};
   Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[window.controls]});
  });
  const press=n=>page.evaluate(async n=>{
   const b=window.controls.buttons[n];
   b.pressed=b.touched=true;b.value=1;
   await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
   b.pressed=b.touched=false;b.value=0;await new Promise(requestAnimationFrame);
  },n);
  const select=async(button,n)=>{
   await button.waitFor();
   if(touch)await button.tap();
   else if(pad)await press(n);
   else if(device==='mouse')await button.click();
   else await page.keyboard.press('Enter');
  };
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.locator('#loader').waitFor({state:'hidden'});
  await select(page.locator('#job'),13); // D-pad down
  if(pad)await page.locator('.pad-guide .xb-A').waitFor();
  await select(page.locator('[data-act=start]'),0);
  await page.locator('#pause').waitFor({state:'hidden'});
  if(touch){
   const b=await page.locator('#stick').boundingBox();
   const session=await page.context().newCDPSession(page);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[
    {id:1,x:b.x+b.width*.5+offset,y:b.y+b.height*.07}
   ]});
  }else if(pad){
   await page.locator('#btn-pause .xb-Menu').waitFor();
   await page.evaluate(x=>window.controls.axes=[x,-1,0,0],offset);
  }else if(device==='mouse'){
   await page.locator('#btn-pause').click();
   await page.locator('[data-act=tab-Settings]').click();
   await page.locator('[data-act=mouselock]').click();
   await page.waitForFunction(()=>document.pointerLockElement!==null);
   await page.mouse.down({button:'left'});
  }else await page.keyboard.down('w');
  const data=await page.evaluate(async()=>{
   const started=performance.now(),pause=document.querySelector('#pause');
   let frames=0;
   while(pause.hidden&&performance.now()-started<45000){
    await new Promise(requestAnimationFrame);frames++;
   }
   const record=JSON.parse(localStorage.getItem('afterglow-circuit:1')).records['chapter-0-0'];
   return {ticks:record?.ticks,splits:record?.splits,rumbles:window.controls?.rumbles,
    frames,wallMs:Math.round(performance.now()-started)};
  });
  assert.deepEqual(errors,[]);
  assert.equal(data.splits?.length,10,device+' missed a gate');
  if(pad){
   assert.ok(data.rumbles.length);
   assert.ok(data.rumbles.every(p=>p.mode==='dual-rumble'&&p.duration>0&&p.weakMagnitude>0&&p.strongMagnitude>0));
  }
  if(runs.length){
   assert.equal(data.ticks,runs[0].ticks,device+' finish time');
   assert.deepEqual(data.splits,runs[0].splits,device+' split times');
  }
  runs.push({device,offset,...data});
  console.log(device,offset,data.ticks+' ticks, '+data.splits.length+' gates, '+data.frames+' frames'+(pad?', '+data.rumbles.length+' haptic requests':''));
  await page.close();
 }
 if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify(runs,null,2)+'\n');
}finally{await browser.close()}
