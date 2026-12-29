import {test,expect} from '@playwright/test';
import {xbox} from './pad';
import {Button as B} from '../../game/bindings';

test.use({reducedMotion:'reduce',hasTouch:true});
test('real footage switches between trailer and input chapters on bumper presses',async({page},info)=>{
 const {tap}=await xbox(page),media:string[]=[];
 // A controller button alone may leave audible playback blocked.
 await page.addInitScript(()=>{
  const start=HTMLVideoElement.prototype.play;
  HTMLVideoElement.prototype.play=function(){
   if(!this.muted)return Promise.reject(new DOMException('Gesture required','NotAllowedError'));
   return start.call(this);
  };
 });
 page.on('request',r=>{if(/\/film\//.test(r.url()))media.push(r.url())});
 await page.goto('./');
 await page.locator('main[data-ready]').waitFor();
 const video=page.locator('.cinema video');
 const current=page.locator('[data-chapter][aria-pressed=true]');
 const clock=()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime);
 await tap(B.Y);
 await expect.poll(clock).toBeGreaterThan(.12);
 await expect(video).toHaveJSProperty('muted',true);
 expect(await video.evaluate((v:HTMLVideoElement)=>v.textTracks[0].mode)).toBe('showing');
 expect(media.some(url=>url.includes('controls.'))).toBe(false);
 await tap(B.LB);
 await expect(current).toHaveAttribute('data-chapter','3');
 await expect.poll(clock).toBeGreaterThan(15.55);
 await expect(video).toHaveCount(1);
 expect(await video.evaluate((v:HTMLVideoElement)=>v.duration)).toBeCloseTo(24.24,1);
 await tap(B.LB);await expect(current).toHaveAttribute('data-chapter','2');
 await expect.poll(clock).toBeGreaterThan(8.05);
 await tap(B.A);
 await expect(video).toHaveJSProperty('paused',true);
 expect(await clock()).toBeLessThan(13);
 await page.screenshot({path:info.outputPath('film-pad.png')});
 await tap(B.Left);
 await expect(current).toHaveAttribute('data-chapter','1');
 await tap(B.RB);
 await expect(current).toHaveAttribute('data-chapter','2');
 await tap(B.B);
 await expect(video).toHaveCount(0);
});
test('controls link, caption track, touchscreen chapters and small displays',async({page},info)=>{
 await page.goto('./#controls');
 const video=page.locator('.cinema video');
 const current=page.locator('[data-chapter][aria-pressed=true]');
 await expect(current).toHaveAttribute('data-chapter','1');
 await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.readyState)).toBeGreaterThan(0);
 await video.evaluate((v:HTMLVideoElement)=>{v.pause();v.textTracks[0].mode='showing';v.currentTime=16.25});
 await expect(current).toHaveAttribute('data-chapter','3');
 await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.textTracks[0].cues?.length)).toBe(6);
 for(const [width,height] of [[320,650],[390,844],[568,320],[844,390],[1280,800]]){
  await page.setViewportSize({width,height});
  await expect(page.locator('[data-close]')).toBeInViewport({ratio:.95});
  const clips=await page.locator('[data-chapter]').evaluateAll(items=>items.map(item=>{
   const r=item.getBoundingClientRect();
   return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.height>=44&&item.scrollWidth<=item.clientWidth;
  }));
  expect(clips,width+' px').toEqual([true,true,true,true]);
  const film=await video.boundingBox(),chapter=await current.boundingBox();
  expect(chapter!.y).toBeGreaterThanOrEqual(film!.y+film!.height-1);
  if([390,844,1280].includes(width))await page.screenshot({path:info.outputPath('film-'+width+'.png')});
 }
 await page.setViewportSize({width:390,height:844});
 await page.getByRole('button',{name:'Xbox layout'}).tap();
 await expect(current).toHaveAttribute('data-chapter','2');
 await video.evaluate((v:HTMLVideoElement)=>v.muted=true);
 await page.getByRole('button',{name:'Gameplay trailer'}).tap();
 await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime)).toBeGreaterThan(0);
 await expect(video).toHaveJSProperty('muted',true);
 expect(await video.evaluate((v:HTMLVideoElement)=>v.textTracks[0].mode)).toBe('showing');
 await expect(video.locator('source').first()).toHaveAttribute('src',/ride\.mp4$/);
 await page.keyboard.press('Escape');
 await expect(video).toHaveCount(0);
 expect(new URL(page.url()).hash).toBe('');
});
