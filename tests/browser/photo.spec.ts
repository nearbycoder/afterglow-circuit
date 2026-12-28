import {test,expect} from '@playwright/test';
import {launch} from './helpers';
import {PNG} from 'pngjs';
import {readFile} from 'node:fs/promises';
import {effects} from '../../game/effects';

test('freeze and export a photo, verify each lighting pass on a fixed scene',async({page},info)=>{
 test.setTimeout(150000);
 const gpu=['vulkan','dawn'].includes(info.project.name);
 const errors=await launch(page,gpu?'webgpu':'webgl','breakwater');
 await page.keyboard.press('o');
 const panel=page.locator('#photo');
 await expect(panel).toBeVisible();
 await panel.locator('[data-photo=lens]').click();
 await panel.getByText('Lighting & materials').click();
 await panel.locator('select').selectOption('1');
 const photo=async(name:string)=>{
  const request=page.waitForEvent('download',{timeout:18000});
  await page.locator('[data-photo=capture]').click();
  const img=await request;
  expect(img.suggestedFilename()).toMatch(/^prism-bay-\d+.png$/);
  const file=info.outputPath(name+'.png');
  await img.saveAs(file);
  return PNG.sync.read(await readFile(file));
 };
 const base=await photo('original');
 const {width,height}=base;
 expect(width).toBeGreaterThan(760);
 const changed=(next:PNG)=>{
  expect(next.width).toBe(width);expect(next.height).toBe(height);
  let count=0;
  for(let i=0;i<next.data.length;i+=4)if(next.data[i]!==base.data[i]||next.data[i+1]!==base.data[i+1]||next.data[i+2]!==base.data[i+2])count++;
  return count;
 };
 // A UI overlay, motion blur, moving clouds, or a blank readback should fail.
 await panel.locator('[data-photo=grid]').click();
 expect(changed(await photo('repeat'))).toBe(0);
 const deltas:Record<string,number>={};
 for(let i=0;i<effects.length;i++){
  const item=panel.locator('[data-effect="'+i+'"]');
  await item.uncheck();
  deltas[effects[i]]=changed(await photo('without-'+i));
  await item.check();
 }
 console.log('Pixels affected at '+width+'×'+height,deltas);
 for(const name of effects)expect(deltas[name],name).toBeGreaterThan(12);
 await panel.locator('input[name=subject]').uncheck();
 expect(changed(await photo('empty-pier'))).toBeGreaterThan(2000);
 await page.keyboard.press('Escape');
 await expect(panel).toBeHidden();
 await expect(page.locator('#hud')).toBeVisible();
 expect(errors).toEqual([]);
});

