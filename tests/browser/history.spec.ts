import {expect,test} from '@playwright/test';
import {Button as B} from '../../game/bindings';
import {launch} from './helpers';
import {xbox} from './pad';

test.use({hasTouch:true,viewport:{width:1100,height:670}});
test('replay an actual trick from another angle and return to the paused ride',async({page,browserName,context},info)=>{
 test.setTimeout(130000);
 const {tap,sample}=await xbox(page);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const shot=(name:string)=>page.screenshot({path:info.outputPath(name+'.png')});
 const key=(key:string)=>page.keyboard.press(key);
 const act=(id:string)=>page.locator('[data-photo="'+id+'"]');
 const seek=page.locator('[data-scrub]'),strip=page.locator('.filmbar');
 await key('Enter');await page.locator('[data-act=start]').click();
 await expect(page.locator('#pause')).toBeHidden();
 await page.keyboard.down('w');
 await expect(page.locator('#job-info')).toContainText('2 /');
 await key('k');await expect(page.locator('#style')).toHaveText('Air');
 await page.keyboard.up('w');
 await expect(page.locator('#style')).not.toHaveText('Air');
 await key('o');await expect(page.locator('#photo')).toBeVisible();
 const time=await page.locator('#task').textContent();
 await key('t');await expect(strip).toBeVisible();
 await expect(strip.locator('strong')).toContainText(/dial|rotor/i);
 await expect(page.locator('.cue-points i').first()).toBeAttached();
 const pos=Number(await seek.inputValue());
 expect(pos).toBeGreaterThan(0);
 await key('Period');expect(+await seek.inputValue()).toBe(pos+1);
 await key('Comma');expect(+await seek.inputValue()).toBe(pos);
 await key('c');await expect(act('angle')).toHaveText('Front');
 await sample();await shot('replay-spin');
 await key('BracketLeft');expect(+await seek.inputValue()).toBeLessThan(pos);
 await key('Space');await expect(act('play')).toHaveText('Pause');
 await expect.poll(async()=>+await seek.inputValue()).toBeGreaterThan(6);
 await key('Space');await expect(act('play')).toHaveText('Play');
 await tap(B.Up);await expect(act('rate')).toHaveText('1×');
 await sample([],[-.62,0,.5,0],4);await sample();
 await tap(B.Right);await expect(strip).toBeVisible();
 await tap(B.RS);await expect(act('angle')).toHaveText('Side');await shot('replay-pad');
 await tap(B.LS);await expect(strip).toBeHidden();
 await tap(B.LS);await expect(strip).toBeVisible();
 await page.setViewportSize({width:390,height:844});
 await act('rate').tap();await expect(act('rate')).toHaveText('¼×');
 await act('angle').tap();await expect(act('angle')).toHaveText('Above');
 await sample();await shot('replay-tall');
 await page.setViewportSize({width:844,height:390});
 await act('prev').tap();await act('next').tap();
 if(browserName==='chromium'){
  // Some browsers suppress the synthesized click on the first tap
  // immediately after a camera swipe. Exercise the physical touch path.
  const client=await context.newCDPSession(page);
  const send=(type:'touchStart'|'touchMove'|'touchEnd',...touchPoints:{id:number,x:number,y:number}[])=>
   client.send('Input.dispatchTouchEvent',{type,touchPoints});
  const rect=(await act('angle').boundingBox())!;
  const button={id:1,x:rect.x+rect.width/2,y:rect.y+rect.height/2};
  for(const label of ['Follow','Front','Side','Above','Follow']){
   await send('touchStart',{id:1,x:380,y:190});
   await send('touchMove',{id:1,x:512,y:190});await send('touchEnd');
   await send('touchStart',button);await send('touchEnd');
   await expect(act('angle')).toHaveText(label);
  }
  await client.detach();
 }else await act('angle').tap();
 await expect(act('angle')).toHaveText('Follow');await sample();await shot('replay-wide');
 await page.setViewportSize({width:320,height:568});
 await act('angle').tap();await expect(act('angle')).toHaveText('Front');await sample();await shot('replay-small');
 const misses=await page.locator('#photo').evaluate(bar=>Array.from(bar.querySelectorAll('.filmbar input,.filmbar button,.snap-strip button,.shutter button')).filter(el=>{
  const b=el.getBoundingClientRect();
  return !el.contains(document.elementFromPoint(b.x+b.width*.5,b.y+b.height*.5))||b.x<0||b.right>innerWidth;
 }).map(e=>e.getAttribute('data-photo')||e.tagName));
 expect(misses).toEqual([]);
 await act('hide').tap();await expect(page.locator('#photo')).toBeHidden();
 await page.touchscreen.tap(160,227);await expect(strip).toBeVisible();
 await expect(act('capture')).toBeInViewport();
 const download=page.waitForEvent('download');
 await act('capture').tap();expect((await download).suggestedFilename()).toMatch(/\.png$/);
 await expect(page.locator('#task')).toHaveText(time!);
 await act('close').tap();await expect(page.locator('#hud')).toBeVisible();
 await expect(page.locator('#job-info')).toContainText('Gate');
 await key('r');await expect(page.locator('#task')).toContainText('Ready');
 await key('o');await key('t');
 await expect(page.locator('.cue-points i')).toHaveCount(0);
 expect(errors).toEqual([]);
});
