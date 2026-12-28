import {test,expect} from '@playwright/test';
import {PNG} from 'pngjs';
import {launch} from './helpers';

test('render the Old Quarter and move on skates',async({page},testInfo)=>{
 const gpu=['vulkan','dawn'].includes(testInfo.project.name);
 const errors=await launch(page,gpu?'webgpu':'webgl');
 await expect(page.locator('#district')).toHaveText('Old Quarter');
 await page.keyboard.press('F3');
 const stats=page.locator('#stats');
 await expect(stats).toBeVisible();
 await expect(stats).toContainText(gpu?'WebGPU':'WebGL 2');
 await expect(stats).toHaveText(/[1-9]\d* fps/, {timeout:15000});
 console.log((await stats.innerText()).split('\n')[0]);
 const frame=PNG.sync.read(await page.screenshot({path:testInfo.outputPath('opening.png')}));
 // A static title or a blank swap chain cannot pass by animating the HUD alone.
 const n=frame.width*frame.height;
 let street=0,sky=0;
 for(let i=0;i<n;i++){
  const [r,g,b]=frame.data.subarray(i*4,i*4+3);
  const y=i/n;
  if(y>.61&&y<.9&&r>61&&r<190&&Math.abs(r-g)<30&&b>=r&&b<r+85)street++;
  if(y<.34&&r>228&&g>226&&b>184)sky++;
 }
 expect(street/n,'pavement below the skater').toBeGreaterThan(.04);
 expect(sky/n,'daylight over Old Quarter').toBeGreaterThan(.013);
 await page.keyboard.down('w');
 await expect(page.locator('#speed')).not.toHaveText('0');
 await page.keyboard.press('Space');
 await expect(page.locator('#percent')).not.toHaveText('0%',{timeout:25000});
 await page.keyboard.up('w');
 await page.keyboard.press('Escape');
 await expect(page.locator('#pause')).toBeVisible();
 await page.getByRole('button',{name:'Crew',exact:true}).click();
 await expect(page.locator('#model')).toBeVisible();
 await page.getByRole('button',{name:'Dani Bello',exact:true}).click();
 await expect(page.locator('.rack h2')).toHaveText('Dani Bello');
 await page.getByRole('button',{name:'Map',exact:true}).click();
 await page.locator('[data-act=zone-6]').click();
 await page.locator('[data-act=warp]').click();
 await expect(page.locator('#district')).toHaveText('Cloudline');
 await expect(page.locator('#pause')).toBeHidden();
 await page.keyboard.press('Escape');
 expect(errors).toEqual([]);
});

