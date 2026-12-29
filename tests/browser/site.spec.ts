import {test,expect,type Page} from '@playwright/test';
import {crew,districts,tracks} from '../../website/lib/catalog';
import {xbox} from './pad';
import {Button as B} from '../../game/bindings';

test.use({reducedMotion:'reduce'});
async function cover(page:Page){
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url())});
 await page.goto('./',{waitUntil:'load'});
 await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator('.brand')).toBeVisible();
 await page.locator('main[data-ready]').waitFor();
 await expect(page.locator('.switcher button').first()).toHaveAttribute('aria-pressed','true');
 return errors;
}
const saved=(page:Page)=>page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')||'{}'));
test('cover, handsets, live skater viewer and deep links to the street',async({page},info)=>{
 const errors=await cover(page);
 const take=(name:string)=>page.screenshot({path:info.outputPath(name+'.png')});
 for(const [width,height] of [[320,675],[390,844],[600,880],[820,380],[768,1024],[1366,850]]){
  await page.setViewportSize({width,height});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  const x=await page.locator('.watch').boundingBox();expect(x!.x+x!.width).toBeLessThan(width+1);
  if(width===390){
   await take('cover-phone');
   await page.locator('.burger').click();
   await page.locator('nav [href="#city"]').click();
   await expect(page.locator('.burger')).toHaveAttribute('aria-expanded','false');
   await expect(page.locator('#city')).toBeInViewport();
   await page.locator('.flipSide').click();
   await page.locator('.bayNet button').nth(6).click();
   await expect(page.locator('.bayCaption h3')).toHaveText(districts[6].local);
   await take('mobile-map');
   await page.locator('.flipSide').click();
   await page.locator('.bayFrame .cityShot').click();
   await expect(page.locator('dialog img')).toHaveAttribute('src',/district-6.webp$/);
   await page.keyboard.press('ArrowRight');
   await expect(page.locator('dialog img')).toHaveAttribute('src',/district-0.webp$/);
   await page.keyboard.press('Escape');await expect(page.locator('dialog')).toHaveCount(0);
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  }
 }
 for(let i=0;i<7;i++){
  await page.locator('.districtIndex button').nth(i).click();
  await expect(page.locator('.bayCaption .stamp')).toHaveAttribute('href',new RegExp('#zone-'+i+'$'));
  await expect(page.locator('.bayCaption h3')).toHaveText(districts[i].local);
 }
 await page.locator('.contactStrip button').nth(3).click();
 await expect(page.locator('.storyBit h2')).toHaveText('Remix the city');
 await page.locator('.storyBit [data-prev]').click();
 await expect(page.locator('.storyBit h2')).toHaveText('Beat your ghost');
 await page.locator('.features .cityShot').click();
 await page.locator('dialog [data-next]').click();
 await expect(page.locator('dialog img')).toHaveAttribute('src',/ride-3.webp$/);
 await page.locator('[data-close]').click();
 await page.locator('.mast [href="#skaters"]').click();
 const turn=page.locator('.skaterStage');
 await page.locator('.switcher button').nth(1).click();
 await expect(turn.locator('canvas')).toHaveCSS('opacity','1');
 await expect(turn).toContainText('Drag to rotate');
 await page.locator('.magnify button').nth(1).click();
 for(let i=0;i<crew.length;i++){
  await page.locator('.rosterIndex button').nth(i).click();
  await expect(page.locator('.castDetails h3')).toHaveText(crew[i].name);
  await expect(page.locator('.castDetails .stamp')).toHaveAttribute('href',new RegExp('#skater-'+i+'$'));
 }
 await page.locator('.rosterIndex button').nth(7).click();
 await page.locator('.magnify button').nth(1).click();
 await turn.locator('canvas').press('ArrowLeft');
 await page.waitForTimeout(350);
 await take('rig-site');
 expect((await saved(page)).skater).toBeUndefined();
 await page.locator('.castDetails .stamp').click();
 await expect(page.locator('#hud')).toBeVisible({timeout:30000});
 await expect(page.locator('#loader')).toBeHidden({timeout:30000});
 expect((await saved(page)).skater).toBe(7);
 await page.goto('./');
 await page.locator('.districtIndex button').nth(6).click();
 await page.locator('.bayCaption .stamp').click();
 await expect(page.locator('#hud')).toBeVisible({timeout:30000});
 await expect(page.locator('#loader')).toBeHidden({timeout:30000});
 expect((await saved(page)).latestZone).toBe(6);
 expect(errors).toEqual([]);
});
test('one radio, real media, captions, clean pause and resume',async({page},info)=>{
 const media:string[]=[];
 page.on('request',r=>{if(/\.(?:mp3|mp4|webm|wasm)$/.test(r.url()))media.push(r.url())});
 const errors=await cover(page);
 expect(media).toEqual([]);
 await page.locator('.audioToggle').click();
 const audio=page.locator('audio');
 await expect.poll(()=>audio.evaluate((a:HTMLAudioElement)=>a.currentTime)).toBeGreaterThan(0);
 await page.locator('.player button').last().click();
 await expect(page.locator('.track strong')).toHaveText(tracks[1].title);
 await page.locator('.watch').click();
 await expect(audio).toHaveJSProperty('paused',true);
 const video=page.locator('dialog video');
 await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime)).toBeGreaterThan(.2);
 expect(await video.evaluate((v:HTMLVideoElement)=>v.duration)).toBeCloseTo(34,0);
 await video.evaluate((v:HTMLVideoElement)=>{v.textTracks[0].mode='showing';v.currentTime=15});
 await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.textTracks[0].cues?.length)).toBeGreaterThan(8);
 await page.screenshot({path:info.outputPath('trailer.png')});
 await page.keyboard.press('Escape');
 await expect(audio).toHaveJSProperty('paused',false);
 await page.locator('.sides button').last().click();
 await page.locator('.playlist button').last().click();
 await expect(page.locator('audio')).toHaveAttribute('src',/stratus.mp3$/);
 await expect(page.locator('.scrub input')).toBeEnabled();
 await page.locator('.scrub input').press('ArrowRight');
 await page.locator('.cue button').last().click();
 await expect(page.locator('audio')).toHaveAttribute('src',/sunskip.mp3$/);
 await page.locator('.cue button').nth(1).click();
 await expect(audio).toHaveJSProperty('paused',true);
 expect(errors).toEqual([]);
});
test('controller navigation from the cover to the game',async({page})=>{
 const {tap,sample}=await xbox(page,B.A);
 const errors=await cover(page);await page.waitForTimeout(500);
 await tap(B.Right);
 await expect(page.locator('.watch')).toBeFocused();
 await tap(B.A);await expect(page.locator('dialog')).toBeVisible();
 await tap(B.B);await expect(page.locator('dialog')).not.toBeAttached();
 await tap(B.RB);await expect(page.locator('#city')).toBeInViewport();
 await tap(B.B);await expect(page.locator('.hero .go')).toBeFocused();
 await sample([B.A]).catch(e=>{if(!String(e).includes('navigation')&&!String(e).includes('destroyed'))throw e});
 await expect(page.locator('#hud')).toBeVisible({timeout:30000});
 await expect(page.locator('#loader')).toBeHidden({timeout:30000});
 await expect(page.locator('#ui')).toHaveAttribute('data-device','xbox');
 await expect(page.locator('#hint .xb-A')).toBeVisible();
 expect(await page.locator('#style').textContent()).toBe('Skate');
 await expect(page.locator('#pause')).toBeHidden();
 expect(await page.evaluate(()=>sessionStorage.getItem('afterglow-circuit:launch'))).toBeNull();
 await sample([],[0,-1,0,0],10);
 await expect(page.locator('#ui')).toHaveAttribute('data-device','xbox');
 await tap(B.A);await expect(page.locator('#style')).toHaveText('Air');
 expect(errors).toEqual([]);
});
