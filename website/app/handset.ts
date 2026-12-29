import {useEffect} from 'react';
import {PadReader,Button,button,type Device} from '../../game/bindings';
import {leavingCover} from '../../game/arrival';
import {play} from '@/lib/root';
import {moveFocus,aim,activate} from '../../game/navigation';

// Share the same analog filtering and direction repeat with the in-game menus.
// A connected controller can get from the cover to the street on its own.
export function useHandset(){
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('main')!;
  const reader=new PadReader(),cancel=new AbortController(),{signal}=cancel;
  let frame=0,then=performance.now(),hot=false;
  const release=()=>{
   hot=false;root.classList.remove('padMode');
  };
  let last:Device|undefined;
  document.addEventListener('pointerdown',e=>{
   release();last=e.pointerType==='touch'||e.pointerType==='pen'?'touch':'keyboard';
  },{signal});
  document.addEventListener('keydown',e=>{
   if(!e.isTrusted)return;
   release();last='keyboard';
  },{signal});
  root.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
   const a=(e.target as Element).closest('a');
   if(!a||a.origin!==location.origin||a.pathname!==play||a.target==='_blank')return;
   if(hot)leavingCover('xbox',reader.value.bits);
   else if(last)leavingCover(last);
  },{signal,capture:true});
  if(!navigator.getGamepads)return ()=>cancel.abort();
  const key=(n:HTMLElement,k:string)=>n.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
  const poll=(time:number)=>{
   const dt=Math.min(.06,(time-then)*.001);then=time;
   try{reader.poll(navigator.getGamepads(),dt)}catch{return}
   frame=requestAnimationFrame(poll);
   if(!reader.active){if(hot)release();return}
   if(!document.hasFocus())return;
   const s=reader.value;
   if(!reader.moved&&!s.dx&&!s.dy&&!s.ry&&!s.rx)return;
   const dialog=document.querySelector<HTMLDialogElement>('dialog[open]');
   const zone=dialog||root;
   const clicked=(b:Button)=>button(s.edge,b);
   const active=document.activeElement as HTMLElement;
   if(!hot||!zone.contains(active)){
    hot=true;root.classList.add('padMode');
    const primary=zone.querySelector<HTMLElement>('[data-close],.go');
    if(!zone.contains(active)||active===root)aim(primary);
   }
   if(clicked(Button.B)){
    if(dialog)dialog.querySelector<HTMLButtonElement>('[data-close]')?.click();
    else if(root.querySelector('.burger[aria-expanded="true"]'))root.querySelector<HTMLButtonElement>('.burger')?.click();
    else aim(root.querySelector<HTMLElement>('.go'));
    return;
   }
   if(dialog){
    const video=dialog.querySelector('video');
    if(video){
     if(clicked(Button.RB)||clicked(Button.LB)){
      const clips=[...dialog.querySelectorAll<HTMLButtonElement>('[data-chapter]')];
      const i=clips.findIndex(el=>el.getAttribute('aria-pressed')==='true');
      if(i>=0)clips[(i+clips.length+(clicked(Button.RB)?1:-1))%clips.length].click();
      return;
     }
     if(clicked(Button.A))video.paused?void video.play().catch(()=>{}):video.pause();
     if(s.dx&&video.readyState)video.currentTime=Math.max(0,Math.min(video.duration,video.currentTime+s.dx*3));
    }else if(s.dx||clicked(Button.RB)||clicked(Button.LB)){
     dialog.querySelector<HTMLButtonElement>(s.dx<0||clicked(Button.LB)?'[data-prev]':'[data-next]')?.click();
    }else if(clicked(Button.A))activate(dialog);
    return;
   }
   if(clicked(Button.LB)||clicked(Button.RB)){
    const links=[...root.querySelectorAll<HTMLAnchorElement>('.mast nav a')];
    const i=links.findIndex(a=>a.getAttribute('aria-current'));
    links[(i+links.length+(clicked(Button.RB)?1:-1))%links.length].click();
    return;
   }
   if(clicked(Button.X)){root.querySelector<HTMLButtonElement>('.audioToggle')!.click();return}
   if(clicked(Button.Y)){root.querySelector<HTMLButtonElement>('.watch')!.click();return}
   if(clicked(Button.Menu)){root.querySelector<HTMLAnchorElement>('.go')!.click();return}
   if(active instanceof HTMLCanvasElement&&(s.rx||s.ry)){
    if(Math.abs(s.rx)>.25)key(active,s.rx>0?'ArrowRight':'ArrowLeft');
    if(Math.abs(s.ry)>.25)key(active,s.ry>0?'ArrowDown':'ArrowUp');
   }else if(s.ry)window.scrollBy({top:s.ry*dt*innerHeight*1.4,behavior:'instant'});
   if(s.dx||s.dy)moveFocus(root,s.dx,s.dy);
   if(clicked(Button.A))activate(root);
  };
  frame=requestAnimationFrame(poll);
  return ()=>{cancel.abort();cancelAnimationFrame(frame);release()};
 },[]);
}
