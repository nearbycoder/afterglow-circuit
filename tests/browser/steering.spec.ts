import {test,expect} from '@playwright/test';
import {launch} from './helpers';

test('a tap between frames carves once, uses the selected curve and respects the steering slider',async({page},info)=>{
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const stats=page.locator('#stats');
 const key=(code:string)=>page.evaluate(id=>{
  for(const type of ['keydown','keyup'])window.dispatchEvent(new KeyboardEvent(type,{code:id}));
 },code);
 const turn=page.locator('[data-select=set-keyCurve]');
 await page.keyboard.press('F3');
 await expect(stats).toContainText('θ 0.00');
 await key('KeyD');await expect(stats).toContainText('θ 0.01');
 await key('ArrowLeft');await expect(stats).toContainText(/θ -?0\.00/);
 await page.keyboard.press('Escape');await page.locator('[data-act=tab-Settings]').click();
 await expect(turn).toHaveValue('0');
 await turn.selectOption('1');
 await page.locator('[data-set=steering]').evaluate((e:HTMLInputElement)=>{
  e.value='1.6';e.dispatchEvent(new Event('input',{bubbles:true}));
 });
 await page.keyboard.press('Escape');
 await key('KeyD');await expect(stats).toContainText('θ 0.04');
 await expect(stats).toContainText('turn 0.00');
 await page.keyboard.press('Escape');await page.locator('[data-act=tab-Settings]').click();
 await turn.selectOption('2');
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).settings))
  .toMatchObject({keyCurve:2,steering:1.6});
 expect(errors).toEqual([]);
});
