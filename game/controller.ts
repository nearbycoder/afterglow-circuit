import {Button,glyph,button,type PadState} from './bindings';

import type {Layout} from './layout';
// The plate uses the same physical indices as the HUD and input reader.
export function padDiagram(layout:Layout){
 const mark=(i:Button,x:number,y:number)=>`<i data-pad="${i}" style="left:${x/3.8}%;top:${y/2.1}%">${glyph(i)}</i>`;
 const label=(id:'jump'|'grab'|'spin'|'flip'|'special'|'manual'|'slide'|'boost')=>{
  return `<span>${glyph(layout.pad(id))} ${id}</span>`;
 };
 return `<div class="diagram">
  <div>${label('manual')}${label('slide')}<span>${glyph(Button.LS)} Skate</span><span>${glyph(Button.View)} Map</span></div>
  <figure aria-label="Xbox controller layout">
   <svg viewBox="0 0 380 210" role="img" aria-label="Left stick to skate, right stick to look, mapped buttons below">
    <path fill="#656683" stroke="#080915" stroke-width="5" d="M65 43Q75 11 81 8L125 3L136 36 M315 43Q305 11 299 8L255 3L244 36"/>
    <path fill="#adaeca" stroke="#05040c" stroke-width="6" d="M72 33Q89 25 135 24L151 32H229L245 24Q291 25 308 33Q333 46 346 96Q379 199 344 202Q316 208 279 158L258 149H122L101 158Q64 208 36 202Q1 199 34 96Q47 46 72 33Z"/>
    <path fill="#f3f4ff" d="M75 35Q89 28 135 27L151 35H229L245 27Q295 29 308 35Q334 51 345 108L350 136L324 107L298 139L258 141H122L82 139L56 107L30 136L35 108Q46 52 75 35Z"/>
    <path fill="#18192d" d="m151 35 78 0-18 26h-42Z"/>
    <path fill="#ffeb00" d="m191 38-10 10 8-1-2 10 12-13-9 2 6-8z"/>
    <g fill="#1b1d2e" stroke="#9798bc" stroke-width="3">
     <circle cx="90" cy="83" r="28"/><circle cx="243" cy="120" r="28"/>
    </g>
    <path fill="#292a42" d="M127 100h18v15h15v18h-15v15h-18v-15h-15v-18h15z"/>
    <path fill="#9a9ebd" d="M132 105h8l-4-4zM132 143h8l-4 4zM117 120v8l-4-4zM155 120v8l4-4z"/>
   </svg>
   ${mark(Button.A,293,108)}${mark(Button.B,318,83)}${mark(Button.X,268,83)}${mark(Button.Y,293,59)}
   ${mark(Button.LS,90,83)}${mark(Button.RS,243,120)}
   ${mark(Button.View,160,76)}${mark(Button.Menu,220,76)}
   ${mark(Button.LT,116,14)}${mark(Button.RT,264,14)}
   ${mark(Button.LB,69,27)}${mark(Button.RB,311,27)}
  </figure>
  <div>${label('boost')}${label('special')}<span>${glyph(Button.RS)} Look</span><span>${glyph(Button.Menu)} Menu</span></div>
 </div><div class="face-guide">${label('jump')}${label('spin')}${label('grab')}${label('flip')}</div>`;
}
export function feedback(panel:HTMLElement,s:PadState){
 for(const el of panel.querySelectorAll<HTMLElement>('[data-pad]')){
  const i=+el.dataset.pad!;
  if((s.edge|s.released)&1<<i)el.classList.toggle('down',button(s.bits,i));
  if(i===Button.LS||i===Button.RS){
   const [x,y]=i===Button.LS?[s.x,s.y]:[s.rx,s.ry];
   const pos=x*32+'% '+y*32+'%';
   if(el.style.translate!==pos)el.style.translate=pos;
  }
 }
}
