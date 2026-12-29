import {test,expect,type Page} from '@playwright/test';
import {launch} from './helpers';

test.use({hasTouch:true,viewport:{width:390,height:844}});
type Touch={id:number,x:number,y:number};
async function target(page:Page,id:number,selector:string,dx=.5,dy=.5):Promise<Touch>{
 const b=await page.locator(selector).boundingBox();
 if(!b)throw Error('Missing '+selector);
 return {id,x:b.x+b.width*dx,y:b.y+b.height*dy};
}

test('phone and landscape HUD, touch camera and simultaneous thumb transitions',async({page,context,browserName},info)=>{
 test.setTimeout(150000);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const hud=page.locator('#hud');
 await expect(hud).toHaveClass(/touch/);
 await expect(page.locator('#pad')).toBeVisible();
 const captures=(name:string)=>page.screenshot({path:info.outputPath(name+'.png')});
 const missing=()=>page.evaluate(()=>{
  const wanted='#stick,[data-move],#touch-reset,#btn-pause,#job,.local';
  const boxes=Array.from(document.querySelectorAll<HTMLElement>(wanted));
  return boxes.filter(el=>{
   const rect=el.getBoundingClientRect();
   const top=document.elementFromPoint(rect.left+rect.width*.5,rect.top+rect.height*.5);
   const clash=el.matches('#touch-reset')&&boxes.some(other=>{
    if(!other.matches('[data-move],#stick'))return false;
    const b=other.getBoundingClientRect();
    return Math.hypot((rect.x-b.x)+(rect.width-b.width)/2,(rect.y-b.y)+(rect.height-b.height)/2)<(rect.width+b.width)/2-1;
   });
   return clash||!el.contains(top)||rect.left<0||rect.top<0||rect.right>innerWidth+.1||rect.bottom>innerHeight+.1;
  }).map(e=>e.id||e.dataset.move||e.className);
 });
 for(const [width,height] of [[390,844],[320,568],[568,320],[844,390],[1024,768]]){
  await page.setViewportSize({width,height});await page.evaluate(()=>new Promise(requestAnimationFrame));
  await captures('size-'+width);expect(await missing()).toEqual([]);
 }
 await page.setViewportSize({width:844,height:390});
 await page.locator('#btn-pause').tap();await page.locator('[data-act=tab-Settings]').tap();
 await page.locator('[data-set=autoPush]').tap();
 await page.locator('[data-set=stickRight]').tap();
 const adjust=async(name:string,value:string)=>page.locator('[data-set='+name+']').evaluate((e:HTMLInputElement,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},value);
 await adjust('touchScale','115');await adjust('touchOpacity','65');
 await page.locator('.close-game').tap();
 await expect(hud).toHaveClass(/alternate-hands/);
 await expect(page.locator('#stick')).toHaveCSS('opacity','0.65');
 for(const [width,height] of [[390,844],[320,568],[568,320],[844,390],[1024,768]]){
  await page.setViewportSize({width,height});await page.evaluate(()=>new Promise(requestAnimationFrame));
  expect((await target(page,1,'#stick')).x).toBeGreaterThan(width*.66);
  await captures('southpaw-'+width);expect(await missing(),width+' alternate layout').toEqual([]);
 }
 await page.setViewportSize({width:844,height:390});
 const jump='[data-move=jump]';
 if(browserName==='chromium'){
  const driver=await context.newCDPSession(page);
  const send=(type:'touchStart'|'touchMove'|'touchEnd'|'touchCancel',...touchPoints:Touch[])=>driver.send('Input.dispatchTouchEvent',{type,touchPoints});
  const steer=await target(page,1,'#stick',.5,.16),leap=await target(page,2,jump),grab=await target(page,2,'[data-move=grab]');
  const look={id:3,x:380,y:156};
  await send('touchStart',steer);
  await expect(page.locator('#stick')).toHaveClass(/engaged/);
  await expect(page.locator('#speed')).not.toHaveText('0');
  await send('touchStart',steer,leap);
  await expect(page.locator(jump)).toHaveClass(/held/);
  await send('touchMove',steer,grab);
  await expect(page.locator('[data-move=grab]')).toHaveClass(/held/);
  await expect(page.locator(jump)).not.toHaveClass(/held/);
  await expect(page.locator('#move')).toContainText(/tuck/i);
  await send('touchStart',steer,grab,look);
  await send('touchMove',steer,grab,{...look,x:510,y:205});
  await captures('three-fingers');
  await send('touchEnd');
  await expect(page.locator('#stick')).toHaveClass(/cruising/);
  await expect(page.locator('#stick')).not.toHaveClass(/engaged/);
  await expect(page.locator('#pad .held')).toHaveCount(0);
  const stop=await target(page,4,'#stick',.5,.88);
  await send('touchStart',stop);
  await expect(page.locator('#stick')).not.toHaveClass(/cruising/);
  await expect(page.locator('#speed')).toHaveText('0');
  await send('touchCancel');
  await expect(page.locator('#stick')).not.toHaveClass(/engaged/);
  const left={id:7,x:368,y:188},right={id:8,x:452,y:188};
  await send('touchStart',left);
  await send('touchStart',left,right);
  await expect(page.locator('#hint')).toContainText('Follow distance');
  await send('touchMove',{...left,x:316},{...right,x:556});
  await expect(page.locator('#hint')).toContainText('3.35 m');
  await send('touchEnd');
  await expect(page.locator('#hint')).not.toContainText('Follow distance');
  await driver.detach();
 }else{
  await page.locator(jump).tap();await expect(page.locator('#style')).toHaveText('Air');
  await page.locator('[data-move=grab]').tap();
  await expect(page.locator('#move')).toContainText(/grab/i);
 }
 await page.locator('#touch-reset').tap();await expect(page.locator('#speed')).toHaveText('0');
 await page.locator('.local').tap();await expect(page.locator('.map-page')).toBeVisible();
 await page.locator('[data-act=tab-Help]').tap();await captures('guide-wide');
 await page.setViewportSize({width:390,height:844});await captures('guide-tall');
 await page.locator('.close-game').tap();await page.locator('#job').tap();
 await page.locator('[data-act=start]').tap();
 await expect(page.locator('#hint')).toHaveText(/stick up/i);
 await page.keyboard.press('ArrowUp');await expect(hud).not.toHaveClass(/touch/);
 await page.touchscreen.tap(215,417);await expect(hud).toHaveClass(/touch/);
 expect(errors).toEqual([]);
});
