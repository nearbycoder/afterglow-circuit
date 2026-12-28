import {test,expect} from '@playwright/test';
import {Button} from '../../game/bindings';
import {launch} from './helpers';
import {xbox} from './pad';

test.use({hasTouch:true,viewport:{width:844,height:390}});
test('a switchback reverses the line by keyboard, Xbox stick and two thumbs',async({page,context,browserName},info)=>{
 const {sample}=await xbox(page);
 const errors=await launch(page,['dawn','vulkan'].includes(info.project.name)?'webgpu':'webgl');
 await page.keyboard.press('F3');
 const check=async()=>{
  await expect(page.locator('#move')).toContainText('Switchback',{timeout:6000});
  await expect.poll(async()=>page.locator('#stats').evaluate(el=>Math.abs(Number(el.textContent!.match(/θ ([-.0-9]+)/)?.[1])))).toBeCloseTo(Math.PI,1);
  expect(Number(await page.locator('#speed').textContent())).toBeGreaterThan(9);
  await page.keyboard.press('r');await expect(page.locator('#speed')).toHaveText('0');
 };
 const fast=()=>expect.poll(async()=>Number(await page.locator('#speed').textContent())).toBeGreaterThan(31);
 await page.keyboard.down('w');await fast();await page.keyboard.up('w');
 await page.keyboard.down('s');await page.keyboard.down('q');
 await page.waitForTimeout(64);await page.keyboard.up('q');await page.keyboard.up('s');
 await check();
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
  await driver.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[down]});
  await driver.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[down,{id:2,x:a.x+a.width/2,y:a.y+a.height/2}]});
  await page.waitForTimeout(64);
  await driver.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await driver.detach();await check();
 }
 expect(errors).toEqual([]);
});
