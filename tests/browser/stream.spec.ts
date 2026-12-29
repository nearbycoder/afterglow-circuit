import {test,expect} from '@playwright/test';
import {launch} from './helpers';

declare global {
 interface Window {bayLink:{requests:number,blocked:boolean}}
}
// Suppress just the next neighborhood. Everything else uses the real loader,
// running skater, audio, service worker (on a release) and graphics backend.
test('a lost connection at a district border preserves motion and recovers in place',async({page},info)=>{
 test.setTimeout(165000);
 await page.addInitScript(()=>{
  window.bayLink={requests:0,blocked:true};
  const request=window.fetch.bind(window);
  window.fetch=(target,opts)=>{
   const path=target instanceof Request?target.url:String(target);
   if(path.split('?')[0].endsWith('/game/city/1.bin')){
    window.bayLink.requests++;
    if(window.bayLink.blocked)return Promise.reject(new TypeError('Test link down'));
   }
   return request(target,opts);
  };
 });
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 await page.keyboard.press('F3');await page.keyboard.down('w');
 await expect(page.locator('#notice')).toContainText('Reconnecting to Neon Mile',{timeout:121000});
 const z=()=>page.locator('#stats').evaluate(e=>Number(e.textContent?.match(/ z ([-.\d]+)/)?.[1]));
 const at=await z();
 expect(at).toBeLessThanOrEqual(-144);
 expect(await page.evaluate(()=>window.bayLink.requests)).toBeLessThanOrEqual(12);
 const speed=await page.locator('#speed').innerText();
 await page.keyboard.press('Space');await page.keyboard.press('Space');
 await page.evaluate(async()=>{for(let i=0;i<6;i++)await new Promise(requestAnimationFrame)});
 expect(await z()).toBe(at);await expect(page.locator('#speed')).toHaveText(speed);
 await page.screenshot({path:info.outputPath('boundary.png')});
 await page.evaluate(()=>{window.bayLink.blocked=false;window.dispatchEvent(new Event('online'))});
 await expect(page.locator('#district')).toHaveText('Neon Mile');
 await expect.poll(z).toBeLessThan(at-2);
 await expect(page.locator('#speed')).not.toHaveText('0');
 await page.keyboard.up('w');
 expect(errors).toEqual([]);
});
