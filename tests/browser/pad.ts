import type {Page} from '@playwright/test';
import {Button as B} from '../../game/bindings';

declare global {
 interface Window {
  testPad:{id:string,index:number,connected:boolean,buttons:{value:number,touched:boolean,pressed:boolean}[],axes:number[],mapping:string};
 }
}
export async function xbox(page:Page,heldOnPlay=-1){
 await page.addInitScript(heldOnPlay=>{
  const carry=location.pathname.match(/\/play\/?$/)?heldOnPlay:-1;
  window.testPad={id:'Xbox test controller',index:1,connected:true,
   buttons:Array.from({length:17},(_,i)=>({value:+(i===carry),pressed:i===carry,touched:i===carry})),
   axes:[0,0,0,0],mapping:'standard'};
  Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[null,window.testPad.connected?window.testPad:null]});
 },heldOnPlay);
 // Cross complete animation frames for each sample, including on software GPUs.
 const sample=(buttons:number[]=[],axes=[0,0,0,0],frames=2)=>page.evaluate(async({buttons,axes,frames})=>{
  const pad=window.testPad;pad.axes=axes;
  pad.buttons.forEach((b,i)=>{b.pressed=b.touched=buttons.includes(i);b.value=b.pressed?1:0});
  for(let i=0;i<frames;i++)await new Promise(requestAnimationFrame);
 },{buttons,axes,frames});
 const tap=async(button:B)=>{await sample([button]);await sample()};
 return {sample,tap};
}
