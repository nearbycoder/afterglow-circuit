import {test,expect,type Page} from '@playwright/test';
import {Button as B} from '../../game/bindings';
import {launch} from './helpers';

declare global {
 interface Window {
  testPad:{id:string,index:number,connected:boolean,buttons:{value:number,touched:boolean,pressed:boolean}[],axes:number[],mapping:string};
 }
}
async function xbox(page:Page){
 await page.addInitScript(()=>{
  window.testPad={id:'Xbox test controller',index:1,connected:true,
   buttons:Array.from({length:17},()=>({value:0,pressed:false,touched:false})),
   axes:[0,0,0,0],mapping:'standard'};
  Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[null,window.testPad.connected?window.testPad:null]});
 });
 // Cross complete animation frames for each sample, including on software GPUs.
 const sample=(buttons:number[]=[],axes=[0,0,0,0],frames=2)=>page.evaluate(async({buttons,axes,frames})=>{
  const pad=window.testPad;pad.axes=axes;
  pad.buttons.forEach((b,i)=>{b.pressed=b.touched=buttons.includes(i);b.value=b.pressed?1:0});
  for(let i=0;i<frames;i++)await new Promise(requestAnimationFrame);
 },{buttons,axes,frames});
 const tap=async(button:B)=>{await sample([button]);await sample()};
 return {sample,tap};
}
const mode=(project:string)=>['vulkan','dawn'].includes(project)?'webgpu':'webgl';
test('Xbox input, focus, right stick, map, studio, chapter, safe unplug and handoff',async({page},info)=>{
 const {sample,tap}=await xbox(page);
 const errors=await launch(page,mode(info.project.name));
 const hud=page.locator('#ui'),pause=page.locator('#pause');
 const pane=async(name:string)=>expect(page.locator('.menu-body')).toHaveAttribute('data-page',name,{timeout:4000});
 const capture=(name:string)=>page.screenshot({path:info.outputPath(name+'.png')});
 await sample([],[.05,-.06,.025,.04]);
 await expect(hud).toHaveAttribute('data-device','keyboard');
 await sample([],[0,0,.54,-.09]);
 await sample();
 await expect(hud).toHaveAttribute('data-device','xbox');
 await expect(page.locator('#hint .xb-A')).toBeVisible();
 await capture('hint');
 await tap(B.Menu);await pane('Ride');
 await expect(page.locator('.pad-guide .xb-B')).toBeVisible();
 await expect(page.locator('.menu-body [data-act="resume"]')).toBeFocused();
 await tap(B.Right);
 await expect(page.locator('.menu-body [data-act="next"]')).toBeFocused();
 await tap(B.LB);await pane('Help');
 await expect(page.locator('.diagram')).toBeVisible();await capture('help');
 await tap(B.LB);await pane('Settings');
 await expect(page.locator('[data-select=set-difficulty]')).toBeFocused();
 await tap(B.Right);await expect(page.locator('[data-select=set-difficulty]')).toHaveValue('2');
 await tap(B.Left);await expect(page.locator('[data-select=set-difficulty]')).toHaveValue('1');
 await tap(B.Menu);await expect(pause).toBeHidden();
 await tap(B.View);await pane('Map');
 const marker=page.locator('.aim-mark');
 await expect(marker).toBeVisible();const before=await marker.evaluate(e=>(e as HTMLElement).style.left);
 await sample([],[0,0,.87,-.38],6);await sample();
 expect(await marker.evaluate(e=>(e as HTMLElement).style.left)).not.toBe(before);
 await capture('aim');await tap(B.X);
 await expect(pause).toBeHidden();
 await expect(page.locator('#arrow')).toBeVisible();
 await tap(B.View);await tap(B.RB);await pane('Jobs');
 await tap(B.RB);await pane('Crew');await tap(B.Y);
 await sample([],[0,0,.91,.1],8);await sample();
 await expect(page.locator('[data-act=focus-1]')).toHaveAttribute('aria-pressed','true');
 await capture('turn');
 await tap(B.RB);await pane('Studio');
 const undo=page.locator('[data-ink=undo]');
 await expect(undo).toBeDisabled();
 await sample([B.RT],[0,0,-.71,.35],7);await sample();await expect(undo).toBeEnabled();
 await tap(B.X);await expect(undo).toBeDisabled();
 await sample([B.RT],[0,0,.81,.6],10);await sample();await expect(undo).toBeEnabled();
 await capture('studio');await tap(B.Y);
 await expect(pause).toBeHidden();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('afterglow-circuit:1')!).designs.length)).toBe(1);
 await tap(B.Down);await pane('Call');await capture('story');
 await sample([B.A],undefined,5);
 await expect(pause).toBeHidden();
 await sample();await expect(page.locator('#style')).toHaveText('Skate');
 await expect(page.locator('#task')).toContainText('Ready');
 await sample([],[0,-1,0,0]);
 await expect(page.locator('#speed')).not.toHaveText('0');
 await sample([B.A,B.X],[0,-1,0,0]);
 await expect(page.locator('#move')).toContainText(/Tuck|grab/i);
 await expect(page.locator('#style')).toHaveText('Air');
 await sample();
 await page.evaluate(()=>{window.testPad.connected=false});
 await pane('Ride');
 await expect(hud).toHaveAttribute('data-device','keyboard');
 await expect(page.locator('.device-notice')).toBeVisible();
 await expect(page.locator('.device-notice')).toContainText('disconnected');
 await page.keyboard.press('Escape');await expect(pause).toBeHidden();
 await page.keyboard.press('KeyR');await expect(page.locator('#task')).toContainText('Ready');
 await page.evaluate(()=>{window.testPad.connected=true});
 await tap(B.Menu);await pane('Ride');
 await tap(B.B);await expect(pause).toBeHidden();
 await page.keyboard.down('w');await expect(hud).toHaveAttribute('data-device','keyboard');
 await expect(page.locator('#speed')).not.toHaveText('0');await page.keyboard.up('w');
 expect(errors).toEqual([]);
});

test('mouse steering, free look, middle jump, focus-safe keyboard and alternate tricks',async({page},info)=>{
 const errors=await launch(page,mode(info.project.name));
 await page.keyboard.press('F3');
 const heading=()=>page.locator('#stats').evaluate(el=>Number(el.textContent!.match(/θ ([-.0-9]+)/)?.[1]));
 const drag=async(button:'left'|'right')=>{
  await page.mouse.move(400,340);await page.mouse.down({button});
  await page.mouse.move(578,385,{steps:5});await page.mouse.up({button});
 };
 await expect(page.locator('#stats')).toBeVisible();
 const first=await heading();await drag('right');expect(await heading()).toBe(first);
 await drag('left');await expect.poll(heading).toBeGreaterThan(first+.35);
 await page.mouse.wheel(0,220);await page.mouse.click(410,285,{button:'middle'});
 await expect(page.locator('#style')).toHaveText('Air');
 await page.keyboard.press('z');await expect(page.locator('#move')).toContainText(/grab/i);
 await page.keyboard.press('Escape');
 await expect(page.locator('[data-act=resume].main-action')).toBeFocused();
 await page.keyboard.press('Enter');await expect(page.locator('#pause')).toBeHidden();
 await page.keyboard.press('u');
 await page.locator('[data-act=record]').click();
 await page.keyboard.down('w');
 await expect.poll(async()=>Number(await page.locator('#speed').innerText())).toBeGreaterThan(33);
 await page.keyboard.up('w');await page.keyboard.press('p');
 await expect(page.locator('#mission')).toHaveText('1 gate');
 await page.keyboard.press('u');
 const input=page.locator('#route-name');
 await input.fill('');await input.pressSequentially('wasd map reset');
 await expect(input).toHaveValue('wasd map reset');
 await page.keyboard.press('Escape');await expect(page.locator('#pause')).toBeHidden();
 expect(errors).toEqual([]);
});
