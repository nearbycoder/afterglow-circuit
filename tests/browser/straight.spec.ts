import {test,expect} from '@playwright/test';
import {launch} from './helpers';
import {xbox} from './pad';

test.use({hasTouch:true,viewport:{width:844,height:390}});
test('a forward push resists thumb drift, hands off between sticks and can be set to direct',async({page,context,browserName},info)=>{
 const {sample}=await xbox(page);
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const stats=page.locator('#stats');
 const pad=(angle:number,frames=6)=>sample([],[Math.tan(angle*Math.PI/180),-1,0,0],frames);
 const straight=()=>expect(stats).toContainText('θ 0.00');
 const set=async(value:string,previous:string)=>{
  await page.keyboard.press('Escape');await page.locator('[data-act=tab-Settings]').click();
  const choice=page.locator('[data-select=set-straight]');
  await expect(choice).toHaveValue(previous);await choice.selectOption(value);
  await page.keyboard.press('Escape');
 };
 await page.keyboard.press('F3');
 await pad(2.85,9);
 await expect(stats).toContainText('turn 0.05');await straight();
 await sample();
 if(browserName==='chromium'){
  // A little over 5 degrees lies between the controller and touch defaults.
  await page.keyboard.press('Escape');await page.locator('[data-act=tab-Settings]').click();
  await page.locator('[data-set=touch]').check();
  await page.keyboard.press('Escape');
  const box=(await page.locator('#stick').boundingBox())!;
  const session=await context.newCDPSession(page);
  const finger={id:1,x:box.x+box.width*.539,y:box.y+box.height*.07};
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]});
  await expect(stats).toContainText(/turn 0\.0[89]|turn 0\.10/);
  await sample([],undefined,8);await straight();
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }
 await set('4','0');
 await pad(-8,10);await expect(stats).toContainText('turn -0.14');await straight();await sample();
 await set('1','4');
 await pad(2.85,10);await expect(stats).not.toContainText('θ 0.00');
 await sample();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).settings.straight)).toBe(1);
 expect(errors).toEqual([]);
});
