import {expect,test} from '@playwright/test';
import {launch} from './helpers';
import {xbox} from './pad';
import {Button as B} from '../../game/bindings';

test.use({hasTouch:true,viewport:{width:390,height:844}});
test('swap the touch grid by tap, drag and Xbox, then skate with the saved buttons',async({page,browserName,context},info)=>{
 test.setTimeout(110000);
 const {tap}=await xbox(page);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const act=(id:string)=>page.locator('[data-act="'+id+'"]').first();
 const cell=(n:number)=>act('cell-'+n);
 const shot=(file:string)=>page.screenshot({path:info.outputPath(file+'.png')});
 const order=()=>page.locator('[data-cell]').allTextContents();
 const open=async()=>{
  await page.locator('#btn-help').tap();
  await expect(act('tab-Help')).toHaveAttribute('aria-pressed','true');
  await act('touchgrid').tap();
  await expect(act('tab-Help')).toHaveAttribute('aria-pressed','true');
 };
 await open();
 const initial=await order();
 expect(initial).toEqual(['Manual','Spin','Pro','Grab','Jump','Flip','Grind','Slide','Boost']);
 await cell(0).tap();await cell(8).tap();
 await expect(cell(0)).toHaveText('Boost');await expect(cell(8)).toHaveText('Manual');
 await cell(3).tap();await shot('thumb-pick');
 await cell(3).tap();expect(await cell(3).getAttribute('aria-pressed')).toBe('false');
 await act('undoorder').tap();expect(await order()).toEqual(initial);
 for(const [width,height] of [[320,568],[568,320],[844,390],[1024,768]]){
  await page.setViewportSize({width,height});
  await page.locator('.menu-body').evaluate(el=>el.scrollTop=0);
  await shot('thumb-'+width);
  const hidden=await page.locator('[data-cell]').evaluateAll(keys=>keys.filter(el=>{
   const r=el.getBoundingClientRect();
   return Math.min(r.width,r.height)<43||document.elementFromPoint(r.left+r.width*.5,r.top+r.height*.5)!==el;
  }).map(e=>e.textContent));
  expect(hidden,width+' px across').toEqual([]);
 }
 const point=async(selector:string)=>{
  const rect=(await page.locator(selector).boundingBox())!;
  return {id:1,x:rect.x+rect.width/2,y:rect.y+rect.height/2};
 };
 const driver=browserName==='chromium'?await context.newCDPSession(page):undefined;
 const swipe=async(a:string,b:string,release=true)=>{
  const start=await point(a),end=await point(b);
  if(driver){
   await driver.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});
   await driver.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});
   if(release)await driver.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{
   await page.mouse.move(start.x,start.y);await page.mouse.down();await page.mouse.move(end.x,end.y,{steps:3});
   if(release)await page.mouse.up();
  }
 };
 await swipe('[data-cell="4"]','[data-cell="1"]');
 await expect(cell(4)).toHaveText('Spin');
 await expect(cell(1)).toHaveText('Jump');
 await expect(page.locator('[data-cell][aria-pressed=true]')).toHaveCount(0);
 await cell(3).focus();await tap(B.A);await tap(B.Right);await tap(B.A);
 await expect(cell(4)).toHaveText('Grab');
 await tap(B.B);await expect(act('touchgrid')).toBeVisible();
 await page.reload();await expect(page.locator('#loader')).toBeHidden({timeout:30000});
 const jump='[data-move=jump]',grab='[data-move=grab]';
 await expect(page.locator(grab)).toHaveAttribute('data-slot','jump');
 await expect(page.locator(jump)).toHaveAttribute('data-slot','spin');
 await shot('thumb-ride');
 await swipe(jump,grab,false);
 await expect(page.locator(grab)).toHaveClass(/held/);
 await expect(page.locator('#move')).toContainText(/grab/i);
 if(driver)await driver.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 else await page.mouse.up();
 await open();
 await act('stockorder').tap();expect(await order()).toEqual(initial);
 await act('touchback').tap();await page.locator('.close-game').tap();
 await expect(page.locator(jump)).toHaveAttribute('data-slot','jump');
 // A native click sometimes follows pointerup. Audio must only toggle once.
 const sound=page.locator('#btn-sound');
 const first=await sound.innerHTML();
 await sound.tap();await expect.poll(()=>sound.innerHTML()).not.toEqual(first);
 await sound.tap();await expect.poll(()=>sound.innerHTML()).toEqual(first);
 if(driver){
  const from=await point('#btn-help');
  await driver.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]});
  await driver.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...from,y:from.y+140}]});
  await driver.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await expect(page.locator('#pause')).toBeHidden();
  await page.locator('#btn-pause').tap();await act('tab-Jobs').tap();await act('races').tap();
  // Scrolling across selectable rows must not open the first one.
  const button=await point('[data-act=job-side-4-5]');
  await driver.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[button]});
  for(const dy of [18,59,107,161])await driver.send('Input.dispatchTouchEvent',{
   type:'touchMove',touchPoints:[{...button,y:button.y-dy}]
  });
  await driver.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await expect.poll(()=>page.locator('.menu-body').evaluate(el=>el.scrollTop)).toBeGreaterThan(10);
  await expect(page.locator('.jobs')).toBeVisible();
 }
 expect(errors).toEqual([]);
});
