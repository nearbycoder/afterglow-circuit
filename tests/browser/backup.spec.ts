import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {launch} from './helpers';
import {readSave} from '../../game/save';
import {fresh} from '../../game/studio';

test('export, reject broken backup, cancel, import and reload without a stale district link',async({page})=>{
 const errors=await launch(page,'webgl',0);
 const act=(key:string)=>page.locator('[data-act="'+key+'"]').click();
 await page.keyboard.press('Escape');await act('tab-Settings');
 const downloading=page.waitForEvent('download');await act('backup');
 const current=readSave(readFileSync(await (await downloading).path(),'utf8'),true);
 const pick=async(text:string)=>{
  const chooser=page.waitForEvent('filechooser');
  await act('restore');
  await (await chooser).setFiles({name:'travel.json',mimeType:'application/json',buffer:Buffer.from(text)});
 };
 await pick('{"v":1}');
 await expect(page.locator('#setting-note')).toContainText('unchanged');
 await expect(page.locator('#save-check')).toBeHidden();
 current.skater=9;current.latestZone=4;current.settings.stickRight=true;current.settings.touchScale=115;
 current.murals[1]=fresh(2);current.chips=[42,45,70];
 await pick(JSON.stringify(current));await expect(page.locator('#save-info')).toContainText('3 chips');
 await act('restoreCancel');await expect(page.locator('#save-check')).toBeHidden();
 const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!));
 expect((await stored()).skater).toBe(0);
 await pick(JSON.stringify(current));
 await Promise.all([page.waitForEvent('load'),act('restoreApply')]);
 await page.locator('#hud').waitFor({timeout:35000});
 const after=await stored();expect(new URL(page.url()).hash).toBe('');
 expect(after.skater).toBe(9);expect(after.latestZone).toBe(4);
 expect(after.settings.stickRight).toBe(true);expect(after.settings.touchScale).toBe(115);
 expect(after.murals[1]).toEqual(current.murals[1]);expect(after.chips).toEqual(current.chips);
 expect(errors).toEqual([]);
});
