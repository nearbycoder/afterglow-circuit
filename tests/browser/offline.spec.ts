import {test,expect} from '@playwright/test';
import {launch} from './helpers';

test('download the full city, start offline, seek a track and remove only the download',async({page,context,baseURL})=>{
 test.skip(!process.env.AC_URL,'The service worker ships with the static build.');
 const errors=await launch(page,'webgl');
 const settings=async()=>{
  await page.keyboard.press('Escape');
  await page.locator('[data-act=tab-Settings]').click();
 };
 await settings();
 const btn=page.locator('#pack-city');
 await expect(btn).toBeEnabled();
 await btn.click();
 await expect(btn).toHaveText('Remove offline download',{timeout:35000});
 const urls=await page.evaluate(async()=>{
  const key=(await caches.keys()).find(s=>s.startsWith('afterglow-'))!;
  const files=await (await caches.open(key)).keys();
  return files.map(r=>r.url);
 });
 expect(urls.filter(n=>n.endsWith('.mp3'))).toHaveLength(21);
 expect(urls.filter(n=>n.includes('/game/city/'))).toHaveLength(7);
 expect(urls.filter(n=>n.includes('/game/rivals/'))).toHaveLength(12);
 expect(urls.filter(n=>n.includes('/film/'))).toHaveLength(0);
 const url=new URL('play/#zone-6',baseURL);
 const fresh=await context.newPage();await page.close();
 await context.setOffline(true);
 await fresh.goto(url.href,{waitUntil:'domcontentloaded'});
 await expect(fresh.locator('#hud')).toBeVisible({timeout:35000});
 const seek=await fresh.evaluate(async()=>{
  const r=await fetch('../radio/balcony.mp3',{headers:{Range:'bytes=128-511'}});
  const tail=await fetch('../radio/balcony.mp3',{headers:{Range:'bytes=-100'}});
  return [r.status,(await r.arrayBuffer()).byteLength,r.headers.get('content-type'),(await tail.arrayBuffer()).byteLength];
 });
 expect(seek).toEqual([206,384,'audio/mpeg',100]);
 await fresh.keyboard.down('w');await fresh.waitForTimeout(750);await fresh.keyboard.up('w');
 await fresh.keyboard.press('Escape');
 await fresh.locator('[data-act=tab-Settings]').click();
 expect(await fresh.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).latestZone)).toBe(6);
 const second=await context.newPage();
 await second.goto(new URL('play/#skater-11',baseURL).href,{waitUntil:'domcontentloaded'});
 await expect(second.locator('#hud')).toBeVisible({timeout:35000});
 await second.keyboard.press('Escape');
 expect(await second.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).skater)).toBe(11);
 await second.locator('[data-act=tab-Jobs]').click();
 await second.locator('[data-act=races]').click();
 await second.locator('[data-act=job-side-6-5]').click();
 await second.locator('[data-act=start]').click();
 await expect(second.locator('#task')).toContainText('Vs Yara');
 await second.close();
 const remove=fresh.locator('#pack-city');
 await expect(remove).toHaveText('Remove offline download');
 await remove.click();
 await expect(remove).toHaveText('Download city + radio');
 await expect(remove).toBeEnabled();
 expect(await fresh.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).latestZone)).toBe(6);
 expect(await fresh.evaluate(async()=>{
  const key=(await caches.keys()).find(s=>s.startsWith('afterglow-'))!;
  return (await (await caches.open(key)).keys()).filter(r=>r.url.includes('/radio/')).length;
 })).toBe(0);
 expect(errors).toEqual([]);
});
