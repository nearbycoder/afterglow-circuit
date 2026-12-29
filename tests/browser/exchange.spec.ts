import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {launch} from './helpers';
import {emptySave} from '../../game/save';
import {readRace} from '../../game/racefile';
import {xbox} from './pad';
import {Button as B} from '../../game/bindings';

test.use({hasTouch:true});
test('trade a custom ghost, protect the local book, race and retry with an Xbox pad',async({page},info)=>{
 test.setTimeout(165000);
 const {tap,sample}=await xbox(page);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!));
 const act=(key:string)=>page.locator('[data-act="'+key+'"]').first();
 const open=async(buffer:Buffer)=>{
  const pending=page.waitForEvent('filechooser');await act('loadghost').click();
  await (await pending).setFiles({name:'guest.acghost',mimeType:'application/octet-stream',buffer});
 };
 const original=await saved();
 const base=emptySave();
 base.settings=original.settings;base.skater=1;
 base.courses.push({name:'Night bus <express>',kind:0,seconds:30,target:0,
  points:[[0,0,97],[0,0,87],[0,0,78],[0,0,64]]});
 const reload=async(data:typeof base)=>{
  // Use the same explicit confirmation path as two riders sharing a device.
  if(await page.locator('#pause').isHidden())await page.keyboard.press('Escape');
  await act('tab-Settings').click();
  const chooser=page.waitForEvent('filechooser');await act('restore').click();
  await (await chooser).setFiles({name:'friend.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
  await Promise.all([page.waitForEvent('load'),act('restoreApply').click()]);
  await page.locator('#hud').waitFor({timeout:35000});
  // WebGPU can still be compiling pipelines after the HUD is mounted.
  await expect(page.locator('#loader')).toBeHidden({timeout:35000});
 };
 await reload(base);
 await page.keyboard.press('u');await act('run-0').click();await act('start').click();
 await expect(page.locator('#pause')).toBeHidden();
 await sample([],[0,-.58,0,0]);
 await expect(act('saveghost')).toBeVisible({timeout:65000});await sample();
 const waiting=page.waitForEvent('download');
 await act('saveghost').click();const download=await waiting;
 expect(download.suggestedFilename()).toMatch(/^prism-custom-\d+\.acghost$/);
 const bytes=readFileSync(await download.path());
 const raw=Uint8Array.from(bytes).buffer;
 const guest=readRace(raw);
 expect(guest.course).toEqual(base.courses[0]);expect(guest.skater).toBe(1);
 expect(guest.splits).toHaveLength(3);
 await page.screenshot({path:info.outputPath('race-export.png')});
 await reload(original);
 await page.keyboard.press('u');
 await open(bytes.subarray(0,27));
 await expect(page.locator('.race-info')).toContainText('Can’t open');
 await expect(act('challenge')).toHaveCount(0);
 await open(bytes);
 await expect(page.locator('.guest-card')).toContainText('Night bus <express>');
 await expect(page.locator('.guest-card express')).toHaveCount(0);
 await expect(act('challenge')).toBeFocused();
 await page.screenshot({path:info.outputPath('race-guest.png')});
 expect((await saved()).courses).toHaveLength(0);
 await page.setViewportSize({width:390,height:844});await act('keepcourse').tap();
 expect((await saved()).courses).toEqual(base.courses);
 await page.screenshot({path:info.outputPath('race-mobile.png')});
 await page.setViewportSize({width:1024,height:640});
 await tap(B.A);await expect(page.locator('#pause')).toBeHidden();await expect(page.locator('#task')).toContainText('Vs Bo');
 await sample([],[0,-1,0,0]);
 await expect(page.locator('.conversation')).toContainText('Ghost beaten',{timeout:63000});await sample();
 await expect(act('saveghost')).toHaveCount(0);
 expect((await saved()).records).toEqual({});
 await page.locator('summary').first().click();
 await expect(page.locator('.breakdown')).toContainText('vs guest');
 await page.screenshot({path:info.outputPath('race-won.png')});
 await act('start').click();await expect(page.locator('#task')).toContainText('Vs Bo');
 await tap(B.RS);await expect(page.locator('#task')).toContainText('Vs Bo');
 await page.keyboard.press('u');await act('forget').click();
 await expect(act('challenge')).toHaveCount(0);
 expect((await saved()).courses).toEqual(base.courses);
 expect(errors).toEqual([]);
});
