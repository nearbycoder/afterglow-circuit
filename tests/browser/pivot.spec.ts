import {test,expect} from '@playwright/test';
import {Button} from '../../game/bindings';
import {launch} from './helpers';
import {xbox} from './pad';

test.use({hasTouch:true,viewport:{width:844,height:390}});
test('a switchback reverses the line by keyboard, Xbox stick and two thumbs',async({page,context,browserName},info)=>{
 const {sample}=await xbox(page);
 const errors=await launch(page,['dawn','vulkan'].includes(info.project.name)?'webgpu':'webgl');
 await page.keyboard.press('F3');
 // Capture all three readings during the same animation callback, including
 // on a 4 FPS software renderer. Separate RPCs can observe seconds of coast.
 await page.evaluate(()=>{
  const samples:{speed:number,angle:number,move:string,at:number}[]=[];
  Object.assign(window,{turnSamples:samples});
  function record(at:number){
   const angle=Number(document.querySelector('#stats')?.textContent?.match(/θ ([-.0-9]+)/)?.[1]);
   const speed=Number(document.querySelector('#speed')?.textContent);
   const move=document.querySelector('#move')?.textContent||'';
   if(!speed)samples.length=0;
   samples.push({angle,speed,move,at:Math.round(at)});
   if(samples.length>160)samples.shift();
   requestAnimationFrame(record);
  }
  requestAnimationFrame(record);
 });
 const check=async()=>{
  await expect(page.locator('#move')).toContainText('Switchback',{timeout:6000});
  await expect.poll(async()=>page.locator('#stats').evaluate(el=>Math.abs(Number(el.textContent!.match(/θ ([-.0-9]+)/)?.[1])))).toBeCloseTo(Math.PI,1);
  const values=await page.evaluate(()=>(window as unknown as {turnSamples:{speed:number,angle:number,move:string,at:number}[]}).turnSamples);
  const exit=values.find(v=>Math.abs(v.angle)>3.09);
  expect(exit?.speed,JSON.stringify(values.slice(-18))).toBeGreaterThan(9);
  await page.keyboard.press('r');await expect(page.locator('#speed')).toHaveText('0');
 };
 const fast=()=>expect.poll(async()=>Number(await page.locator('#speed').textContent())).toBeGreaterThan(31);
 await page.keyboard.down('w');await fast();await page.keyboard.up('w');
 await page.keyboard.down('s');await page.keyboard.down('q');
 await page.waitForTimeout(64);await page.keyboard.up('q');await page.keyboard.up('s');
 await check();
 // Send the complete chord between two frame callbacks. No hold remains
 // for polling, so the selected direction must survive with the action.
 await page.evaluate(()=>{
  const send=(type:string,code:string)=>window.dispatchEvent(new KeyboardEvent(type,{code}));
  send('keydown','KeyA');send('keydown','KeyL');send('keyup','KeyL');send('keyup','KeyA');
 });
 await expect(page.locator('#move')).toContainText('Sidewinder');
 await page.keyboard.press('r');await expect(page.locator('#speed')).toHaveText('0');
 await sample([],[0,-1,0,0]);await fast();
 await sample([Button.LB],[0,.96,0,0],1);
 await sample();await check();
 if(browserName==='chromium'){
  await page.touchscreen.tap(420,160);
  const b=(await page.locator('#stick').boundingBox())!;
  const a=(await page.locator('[data-move=slide]').boundingBox())!;
  const driver=await context.newCDPSession(page);
  const stick={id:1,x:b.x+b.width/2,y:b.y+b.height*.13};
  await driver.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[stick]});
  await fast();
  const down={...stick,y:b.y+b.height*.86};
  // Deliver both thumbs together, without waiting for a complete GPU round
  // trip between the move and the press on the same device.
  await Promise.all([
   driver.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[down]}),
   driver.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[down,{id:2,x:a.x+a.width/2,y:a.y+a.height/2}]})
  ]);
  await page.waitForTimeout(64);
  await driver.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await driver.detach();await check();
 }
 expect(errors).toEqual([]);
});
