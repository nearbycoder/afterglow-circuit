import {test,expect} from '@playwright/test';
import {launch} from './helpers';

test('Endless Flow starts at the current spot, banks a chain and keeps the district record',async({page},info)=>{
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const act=(key:string)=>page.locator('[data-act="'+key+'"]').first();
 await page.keyboard.press('Escape');await act('endless').click();
 await expect(page.locator('.ticket')).toContainText('No time limit');
 await act('start').click();
 await expect(page.locator('#task')).toHaveText(/Open line/);
 await expect(page.locator('#job')).not.toHaveClass(/urgent/);
 await page.keyboard.press('j');
 await expect(page.locator('#job-info')).toContainText('in a row');
 await expect(page.locator('.results')).toBeVisible({timeout:50000});
 await expect(page.locator('.eyebrow')).toContainText('Personal best');
 await page.locator('.breakdown summary').click();
 await expect(page.locator('.breakdown dl')).toContainText('Air time');
 await page.screenshot({path:info.outputPath('breakdown.png')});
 await page.setViewportSize({width:375,height:667});
 await page.locator('.breakdown').scrollIntoViewIfNeeded();
 await page.screenshot({path:info.outputPath('line-phone.png')});
 expect(await page.locator('.menu-body').evaluate(box=>box.scrollWidth-box.clientWidth)).toBeLessThanOrEqual(2);
 await act('tab-Records').click();
 await expect(page.locator('[data-page=Records]')).toContainText('moves');
 const best=await page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).records['endless-0']);
 expect(best.chain).toBeGreaterThan(0);expect(best.score).toBeGreaterThan(0);
 expect(errors).toEqual([]);
});
