import {test,expect} from '@playwright/test';
import {launch} from './helpers';

for(const failure of ['missing','denied'])test('skate with Web Audio '+failure,async({page},info)=>{
 await page.addInitScript(reason=>{
  const denied=class {
   constructor(){throw new DOMException('Output disabled','NotSupportedError')}
  };
  Object.defineProperty(window,'AudioContext',{configurable:true,value:reason==='missing'?undefined:denied});
 },failure);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 await page.keyboard.down('w');
 await expect(page.locator('#speed')).not.toHaveText('0');
 await page.keyboard.up('w');
 const sound=page.locator('#btn-sound');
 await expect(sound).toHaveAccessibleName(/Sound unavailable/);
 await sound.click();
 await expect(page.locator('#notice')).toContainText('Sound unavailable');
 await page.keyboard.press('Space');
 await expect(page.locator('#style')).toHaveText('Air');
 await page.keyboard.press('Escape');
 await page.locator('[data-act=tab-Settings]').click();
 await expect(page.locator('.silent')).toContainText('Web Audio');
 await expect(page.locator('[data-act=mute]')).toHaveCount(0);
 await expect(page.locator('[data-act=backup]')).toBeVisible();
 expect(errors).toEqual([]);
});
