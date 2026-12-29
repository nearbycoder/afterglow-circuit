import {test,expect} from '@playwright/test';
import {launch} from './helpers';
test('a full race persists its animated ghost and gate splits',async({page},info)=>{
 test.setTimeout(180000);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 await page.keyboard.press('Enter');await page.locator('[data-act=start]').click();
 await expect(page.locator('#pause')).toBeHidden();
 await page.keyboard.down('w');
 await page.locator('[data-act=ghost]').waitFor({timeout:120000});
 await page.keyboard.up('w');
 await page.screenshot({path:info.outputPath('finish.png')});
 const first=await page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).records['chapter-0-0']);
 expect(first.splits).toHaveLength(10);
 await expect.poll(()=>page.evaluate(()=>new Promise<number>(resolve=>{
  const req=indexedDB.open('afterglow-runs',1);
  req.onsuccess=()=>{
   const tx=req.result.transaction('tapes').objectStore('tapes').get('chapter-0-0');
   tx.onsuccess=()=>{resolve(tx.result?.frames?.length||0);req.result.close()};
  };
 }))).toBeGreaterThan(3000);
 await page.reload();await expect(page.locator('#loader')).toBeHidden({timeout:30000});
 await page.keyboard.press('Escape');await page.locator('[data-act=tab-Jobs]').click();
 await page.locator('[data-act="job-chapter-0-0"]').click({timeout:5000});
 await page.locator('[data-act=ghost]').click();
 await page.keyboard.down('w');
 await expect(page.locator('#speed')).not.toHaveText('0');
 await page.keyboard.up('w');await page.waitForTimeout(610);
 await page.keyboard.down('w');
 await page.screenshot({path:info.outputPath('ghost.png')});
 await expect(page.locator('#split')).toContainText('ghost');
 await page.screenshot({path:info.outputPath('ghost-split.png')});
 await page.keyboard.up('w');
 expect(errors).toEqual([]);
});
