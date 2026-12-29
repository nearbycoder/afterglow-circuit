import {test,expect} from '@playwright/test';
import {launch} from './helpers';

test.use({hasTouch:true,viewport:{width:844,height:390}});
test('floating stick follows a long swipe, brakes, releases on cancel and shares the screen with tricks',async({page,browserName,context},info)=>{
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const pad=page.locator('#stick'),stats=page.locator('#stats');
 const settings=async()=>{
  await page.locator('#btn-pause').tap();
  await page.locator('[data-act=tab-Settings]').tap();
 };
 await settings();
 await page.locator('[data-set=floating]').tap();
 await page.locator('[data-act=profiler]').tap();
 await page.locator('.close-game').tap();
 await expect(stats).toBeVisible();
 await expect(page.locator('#hint')).toContainText('lower left');
 const testCorner=async(right:boolean)=>{
  const x=right?634:210,y=284;
  const isClear=await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.tagName,[x,y]);
  expect(isClear).toBe('CANVAS');
  if(browserName!=='chromium'){
   await page.touchscreen.tap(x,y);
   await expect(pad).not.toHaveClass(/engaged|floating/);
   await expect(stats).toContainText('push 0.00');return;
  }
  const client=await context.newCDPSession(page);
  type Contact={id:number,x:number,y:number};
  const send=(type:'touchStart'|'touchMove'|'touchEnd'|'touchCancel',...touchPoints:Contact[])=>client.send('Input.dispatchTouchEvent',{type,touchPoints});
  const down={x,y,id:1};
  await send('touchStart',down);
  await expect(pad).toHaveClass(/floating/);
  await expect(stats).toContainText('push 0.00');
  const up={...down,y:y-119};
  await send('touchMove',up);
  await expect(stats).toContainText('push 1.00');
  const position=(await pad.boundingBox())!;
  expect(Math.abs(position.x+position.width/2-x)).toBeLessThan(5);
  const jump=(await page.locator('[data-move=jump]').boundingBox())!;
  const tap={id:2,x:jump.x+jump.width/2,y:jump.y+jump.height/2};
  await send('touchStart',up,tap);
  await expect(stats).toContainText('held 1');
  await expect(stats).toContainText('push 1.00');
  await page.screenshot({path:info.outputPath('drift-'+(right?'right':'left')+'.png')});
  // A short return stroke, still above the original point, must reverse.
  await send('touchMove',{...up,y:up.y+86},tap);
  await expect(stats).toContainText('push -1.00');
  await send('touchCancel');
  await expect(pad).not.toHaveClass(/floating|engaged/);
  await expect(stats).toContainText('push 0.00');await expect(stats).toContainText('held 0');
  await client.detach();
 };
 await testCorner(false);
 await settings();await page.locator('[data-set=stickRight]').tap();await page.locator('.close-game').tap();
 await testCorner(true);
 await page.setViewportSize({width:390,height:844});
 await settings();await expect(page.locator('[data-set=floating]')).toBeChecked();
 await page.locator('[data-set=floating]').tap();await page.locator('.close-game').tap();
 await expect(pad).toBeVisible();
 expect(errors).toEqual([]);
});
