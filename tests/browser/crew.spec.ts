import {test,expect,type Page} from '@playwright/test';
import {PNG} from 'pngjs';
import {launch} from './helpers';
import {crew} from '../../website/lib/catalog';
const saved=(page:Page)=>page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!));
test('wardrobe rotates, frames facial features, tracks skates and retains edits',async({page},info)=>{
 const errors=await launch(page,['vulkan','dawn'].includes(info.project.name)?'webgpu':'webgl');
 const click=(name:string)=>page.locator('[data-act="'+name+'"]').last().click({timeout:7000});
 await page.keyboard.press('Escape');
 await click('tab-Crew');
 const turn=page.locator('#model'),stage=page.locator('#stage');
 await expect(turn).toBeVisible();
 const rack=await page.locator('.gear-page .rack').boundingBox(),frame=await turn.boundingBox();
 expect(frame!.x+frame!.width,'model must not cover outfit buttons').toBeLessThanOrEqual(rack!.x+1);
 await expect(page.locator('[data-act=skater-5]')).toBeInViewport({ratio:.95});
 await expect(page.locator('.faces button')).toHaveCount(crew.length);
 const settle=()=>page.evaluate(()=>new Promise<void>(res=>{
  const start=performance.now();
  function paint(){if(performance.now()-start>132)res();else requestAnimationFrame(paint)}
  requestAnimationFrame(paint);
 }));
 await settle();await page.screenshot({path:info.outputPath('wardrobe.png')});
 await click('focus-1');
 await expect(page.locator('[data-act=focus-1]')).toHaveAttribute('aria-pressed','true');
 await settle();const face=PNG.sync.read(await stage.screenshot());
 const r=(await turn.boundingBox())!;
 await page.mouse.move(r.x+r.width*.27,r.y+r.height*.52);
 await page.mouse.down();await page.mouse.move(r.x+r.width*.74,r.y+r.height*.59,{steps:4});await page.mouse.up();await settle();
 const other=PNG.sync.read(await stage.screenshot());
 let different=0;
 for(let i=0;i<face.data.length;i+=4)if(Math.abs(face.data[i]-other.data[i])>14)different++;
 expect(different/(face.width*face.height)).toBeGreaterThan(.05);
 for(const i of [1,2,3,4,5,6,7,8,9,10,11,0]){
  await click('skater-'+i);await expect(page.locator('.rack h2')).toHaveText(crew[i].name);
 }
 await settle();await page.screenshot({path:info.outputPath('face.png')});
 const select=page.locator('[data-select=slot]');
 await select.selectOption({label:'Wheels'});
 await expect(page.locator('[data-act=focus-3]')).toHaveAttribute('aria-pressed','true');
 await click('wear-2');
 const data=await saved(page);expect(data.outfits[0].wheels).toBe(2);
 await click('right');
 await settle();await page.screenshot({path:info.outputPath('skates.png')});
 await page.setViewportSize({width:390,height:844});
 await settle();await page.screenshot({path:info.outputPath('small.png')});
 await click('skater-5');await click('focus-1');await settle();
 await page.screenshot({path:info.outputPath('mobile.png')});
 await click('resume');
 await expect(page.locator('#pause')).toBeHidden();
 expect(await stage.getAttribute('style')).toBeFalsy();
 await page.reload({waitUntil:'domcontentloaded'});
 await expect(page.locator('#hud')).toBeVisible();
 expect((await saved(page)).skater).toBe(5);
 expect((await saved(page)).outfits[0].wheels).toBe(2);
 expect(errors).toEqual([]);
});
