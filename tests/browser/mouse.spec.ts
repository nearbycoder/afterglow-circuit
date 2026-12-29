import {expect,test} from '@playwright/test';
import {launch} from './helpers';
import {xbox} from './pad';

test('steer and jump with separate mouse buttons, capture the pointer and switch to a pad',async({page},info)=>{
 const {sample}=await xbox(page);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const stats=page.locator('#stats'),status=page.locator('.device-notice');
 const held=(value:number)=>expect(stats).toContainText('held '+value);
 const heading=()=>stats.evaluate(el=>Number(el.textContent!.match(/θ ([-.0-9]+)/)?.[1]));
 const locked=()=>page.evaluate(()=>!!document.pointerLockElement);
 await page.keyboard.press('F3');
 await page.mouse.move(466,345);await page.mouse.down({button:'left'});
 await page.mouse.move(498,340,{steps:3});
 await page.mouse.down({button:'middle'});
 await held(1);
 await expect(stats).toContainText('jumps 1');
 await page.mouse.up({button:'middle'});await held(0);
 const first=await heading();await page.mouse.move(585,342,{steps:4});
 await expect.poll(heading).toBeGreaterThan(first+.22);
 await page.mouse.up({button:'left'});
 await expect(stats).toContainText('jumps 1');

 await page.keyboard.press('F8');
 await expect(status).toContainText(/Mouse (steering|capture unavailable)/);
 const captured=await locked();
 console.log('Pointer capture',captured);
 if(captured){
  await page.mouse.down({button:'left'});await expect(stats).toContainText('push 1.00');
  await page.keyboard.down('s');await expect(stats).toContainText('push -1.00');
  await page.keyboard.up('s');await expect(stats).toContainText('push 1.00');
  await page.mouse.up({button:'left'});await expect(stats).toContainText('push 0.00');
  const before=await heading();
  // Relative motion has no client coordinates at the screen boundary.
  const pan=(buttons:number)=>page.evaluate(b=>document.dispatchEvent(new MouseEvent('mousemove',
   {buttons:b,movementX:92,movementY:-18,bubbles:true})),buttons);
  await pan(2);await sample([],[],3);expect(await heading()).toBe(before);
  await pan(0);await expect.poll(heading).toBeGreaterThan(before+.27);
  await page.keyboard.press('F8');
  await expect.poll(locked).toBe(false);
  await expect(page.locator('#pause')).toBeHidden();
  await page.keyboard.press('F8');
  await expect.poll(locked).toBe(true);
  await sample([],[0,-1,0,0]);
  await expect.poll(locked).toBe(false);
  await expect(page.locator('#ui')).toHaveAttribute('data-device','xbox');
  await expect(stats).toContainText('push 1.00');
  await sample();
  await page.keyboard.press('F8');await expect.poll(locked).toBe(true);
  await page.evaluate(()=>document.exitPointerLock());
  await expect(page.locator('#pause')).toBeVisible();
  await page.keyboard.press('Escape');
 }else{
  await expect(status).toContainText('Left drag to steer');
 }
 // Restricted embeds can reject a request even on a supported browser.
 await page.evaluate(()=>Object.defineProperty(HTMLCanvasElement.prototype,'requestPointerLock',{
  configurable:true,value:()=>Promise.reject(new DOMException('Permission denied','SecurityError'))
 }));
 await page.keyboard.press('F8');await expect(status).toContainText('Left drag to steer');
 await expect.poll(locked).toBe(false);
 await page.keyboard.down('w');await expect(stats).toContainText('push 1.00');await page.keyboard.up('w');
 expect(errors).toEqual([]);
});
