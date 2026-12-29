import {test,expect,type Page} from '@playwright/test';
import {launch} from './helpers';
import {portraits} from '../../game/faces';

async function compare(page:Page){
 return page.evaluate(start=>{
  const gl=document.querySelector<HTMLCanvasElement>('#stage')!.getContext('webgl2')!;
  const unit=gl.getParameter(gl.ACTIVE_TEXTURE),prev=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
  const read=gl.createFramebuffer();
  gl.activeTexture(gl.TEXTURE0);
  const bank=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,read);
  const pixels=(layer:number,mip:number)=>{
   const size=256>>mip;
   gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,bank,mip,layer);
   if(gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Unreadable layer '+layer);
   const data=new Uint8Array(size*size*4);
   gl.readPixels(0,0,size,size,gl.RGBA,gl.UNSIGNED_BYTE,data);
   return data;
  };
  const layers=[start-1,start,start+1,start+2,start+3,start+4];
  const snapshot=()=>layers.map(layer=>Array.from({length:9},(_,mip)=>pixels(layer,mip)));
  const changed=snapshot();
  // The old full-atlas calculation provides a reference on the same GPU.
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,prev);
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,read);
  const whole=snapshot();
  let max=0,total=0;
  for(const [l,layer] of changed.entries())for(const [mip,data] of layer.entries()){
   const expected=whole[l][mip];
   for(let i=0;i<data.length;i++){
    const delta=Math.abs(data[i]-expected[i]);
    max=Math.max(max,delta);total+=delta;
   }
  }
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,prev);gl.deleteFramebuffer(read);gl.activeTexture(unit);
  const sums=changed.map(layer=>layer[0].reduce((n,c,i)=>n+c*(1+i%17),0));
  return {max,total,sums,error:gl.getError()};
 },portraits);
}
test('face edits keep all nine WebGL texture levels and neighboring materials intact',async({page})=>{
 const errors=await launch(page,'webgl');
 await page.keyboard.press('Escape');
 await page.locator('[data-act=tab-Crew]').click();
 const a=await compare(page);
 await page.locator('[data-act=skater-1]').click();
 const b=await compare(page);
 for(const check of [a,b]){
  expect(check.error).toBe(0);
  expect(check.max).toBeLessThanOrEqual(2);
  expect(check.total).toBeLessThan(256*256);
 }
 expect(b.sums[0]).toBe(a.sums[0]);
 expect(b.sums[5]).toBe(a.sums[5]);
 for(let i=1;i<=4;i++)expect(b.sums[i]).not.toBe(a.sums[i]);
 expect(errors).toEqual([]);
});
