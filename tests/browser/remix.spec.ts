import {PNG} from 'pngjs';
import {test,expect} from '@playwright/test';
import {launch} from './helpers';
import {encodeCode} from '../../game/share';
import {walls} from '../../worlds/courses';

test.use({hasTouch:true});
test('put a layered print on a wall, activate the circuit and revisit the installation',async({page},info)=>{
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const act=(key:string)=>page.locator('[data-act="'+key+'"]').first();
 const ink=(key:string)=>page.locator('[data-ink="'+key+'"]');
 const magenta=async(name:string)=>{
  // Count the custom ink in the wall area. The city beyond it has moving
  // traffic and the HUD can change when switching from touch to keys.
  const {data,width,height}=PNG.sync.read(await page.screenshot({path:info.outputPath(name+'.png')}));
  let count=0;
  for(let y=Math.round(height*.25);y<height*.44;y++)for(let x=Math.round(width*.39);x<width*.61;x++){
   const offset=(x+y*width)*4,r=data[offset],g=data[offset+1],b=data[offset+2];
   if(r>160&&b>95&&b>g+35&&r>g+40)count++;
  }
  return count;
 };
 const [x,y,z]=walls[0][0];
 const route=encodeCode('line',{name:'Street edition',kind:0,seconds:80,target:0,
  points:[[x-5,y,z],[x+35,y,z]]});
 const visit=async(load=false)=>{
  await page.keyboard.press('u');
  if(load){
   await page.getByLabel('Route code').fill(route);
   await act('import').click();
  }
  await act('run-0').click();await act('start').click();
  await expect(page.locator('#hint')).toContainText('Remix wall');
 };
 await visit(true);const blank=await magenta('blank-wall');
 await page.keyboard.press('e');
 await expect(ink('save')).toContainText('Light up wall 1');
 await page.getByLabel('Print name').fill('Electric lunch');
 await ink('add').tap();
 await page.locator('[data-color="#f2298b"]').tap();
 await page.locator('[data-tool="4"]').tap();
 const board=page.locator('.ink-board canvas');
 await board.scrollIntoViewIfNeeded();
 const r=(await board.boundingBox())!;
 await page.mouse.move(r.x+r.width*.22,r.y+r.height*.22);await page.mouse.down();
 await page.mouse.move(r.x+r.width*.39,r.y+r.height*.39,{steps:4});await page.mouse.up();
 await expect(ink('undo')).toBeEnabled();
 await ink('save').tap();
 await expect(page.locator('#pause')).toBeHidden();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!));
 expect(saved.murals[0]).toEqual(saved.designs.at(-1));
 expect(saved.murals[0].name).toBe('Electric lunch');
 expect(saved.murals[0].layers.at(-1).marks).toHaveLength(1);
 await expect(page.locator('#notice')).toContainText('Light rail');
 expect(await magenta('circuit')).toBeGreaterThan(blank+230);
 await page.reload({waitUntil:'domcontentloaded'});
 await expect(page.locator('#hud')).toBeVisible();
 await expect(page.locator('#loader')).toBeHidden();
 await visit();expect(await magenta('lit-wall')).toBeGreaterThan(blank+230);
 await page.keyboard.press('e');
 await expect(page.getByLabel('Print name')).toHaveValue('Electric lunch');
 await ink('save').click();
 await expect(page.locator('#notice')).toContainText('Remix updated');
 expect(errors).toEqual([]);
});
