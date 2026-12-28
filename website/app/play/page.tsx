'use client';
import { useEffect, useRef } from 'react';
import {base} from '@/lib/root';
import './play.css';

export default function Play(){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let stopped=false;
  let close:(()=>void)|undefined;
  const mount=host.current!;
  const url=new URL(base+'game/start.js',document.baseURI);
  import(/* @vite-ignore */ url.href).then(async mod=>{
    if(stopped)return;
    const dispose=await mod.start(mount);
    if(stopped)dispose(); else close=dispose;
  }).catch((e:Error)=>{
    if(stopped)return;
    mount.querySelector('output')!.textContent=e.message;
    mount.querySelector('progress')!.hidden=true;
    mount.querySelector('button')!.hidden=false;
    console.error(e);
  });
  return ()=>{stopped=true;close?.()};
 },[]);
 return <div className="game" ref={host}>
   <canvas id="stage" aria-label="Afterglow Circuit 3D city" tabIndex={0} />
   <div id="ui"></div>
   <div id="loader"><img src={base+"art/title.webp"} alt="Afterglow Circuit"/><progress max={100} value={5}/><output>Opening Prism Bay…</output><button hidden onClick={()=>location.reload()}>Try again</button><a href={base}>Back to home</a></div>
 </div>
}
