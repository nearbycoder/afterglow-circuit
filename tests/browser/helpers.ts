import {expect,type Page} from '@playwright/test';
import {emptySave} from '../../game/save';
export async function launch(page:Page,mode:'webgpu'|'webgl'|'auto'='webgl',zone:number|string=0){
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{
  if(m.type()==='error'||m.type()==='warning'&&!/deprecated|software WebGL|available adapters/.test(m.text())){
   if(errors.length<6)console.log(m.type(),m.text().slice(0,1140));
   if(m.type()==='error'||/WebGPU setup|validation error/i.test(m.text()))errors.push(m.text());
  }
 });
 const data=emptySave();data.settings.renderer=mode;data.settings.reduced=true;
 await page.addInitScript(d=>{if(!localStorage.getItem('afterglow-circuit:1'))localStorage.setItem('afterglow-circuit:1',JSON.stringify(d))},data);
 await page.goto('./play#'+(typeof zone==='string'?zone:'zone-'+zone),{waitUntil:'domcontentloaded'});
 const startup=await page.evaluate(async()=>{
  const a=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'}).catch(()=>null);
  const gl=document.createElement('canvas').getContext('webgl2');
  const ext=gl?.getExtension('WEBGL_debug_renderer_info');
  return {gpu:a?.info?.description,software:a?.info?.isFallbackAdapter,webgl:ext?gl!.getParameter(ext.UNMASKED_RENDERER_WEBGL):!!gl}
 });
 console.log('Renderer capabilities',startup);
 await Promise.race([
  page.locator('#hud').waitFor({timeout:30000}),
  page.locator('#loader button').waitFor({timeout:30000}).then(async()=>{throw Error(await page.locator('#loader output').innerText())})
 ]);
 await expect(page.locator('#loader')).toBeHidden();
 return errors;
}

