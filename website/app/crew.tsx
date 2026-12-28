'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {ArrowUpRight,Box,Rotate3D,Image as Art} from 'lucide-react';
import {base,play,two,wrap} from '@/lib/root';
import {districts,crew} from '@/lib/catalog';

type Pose={angle:number,elevation:number,zoom:number};
type Renderer=(n:number,p:Pose)=>void;
const initial=()=>({angle:2.85,elevation:.045,zoom:0});
const looks=['Full look','Face','Jacket','Skates'];

function Turntable({id}:{id:number}){
 const ref=useRef<HTMLCanvasElement>(null);
 const draw=useRef<Renderer|undefined>(undefined);
 const [pose,set]=useState<Pose>(initial);
 const [status,state]=useState('Fitting the skates…');
 const latest=useRef({id,pose});
 const drag=useRef<{x:number,y:number,id:number}|null>(null);
 useEffect(()=>{
  const p=initial();set(p);latest.current={id,pose:p};
  draw.current?.(id,p);
 },[id]);
 useEffect(()=>{
  latest.current={id,pose};draw.current?.(id,pose);
 },[id,pose]);
 useEffect(()=>{
  const controller=new AbortController(),canvas=ref.current!;
  const url=new URL(base+'game/start.js',document.baseURI);
  function fail(){
   if(!controller.signal.aborted)state('3D unavailable   /   Game still');
   controller.abort();
  }
  canvas.addEventListener('graphics-lost',fail,{signal:controller.signal});
  canvas.addEventListener('webglcontextlost',fail,{signal:controller.signal});
  import(/* @vite-ignore */url.href).then(async ({showroom})=>{
   if(controller.signal.aborted)return;
   const paint=await showroom(canvas,controller.signal);
   if(!paint||controller.signal.aborted)return;
   draw.current=paint;paint(latest.current.id,latest.current.pose);
   state('');
  }).catch(fail);
  return ()=>{controller.abort();draw.current=undefined};
 },[]);
 function turn(x:number,y:number){
  set(p=>({...p,angle:p.angle+x,elevation:Math.min(.51,Math.max(-.24,p.elevation+y))}));
 }
 return <div className="skaterStage">
  <img alt={crew[id].name+' in the game'} src={base+'stills/crew-'+id+'.webp'}/>
  <canvas ref={ref} aria-label={'Rotate '+crew[id].nick+' with the arrow keys or drag'} aria-hidden={!!status} tabIndex={status?-1:0} style={{opacity:status?0:1}}
   onPointerDown={e=>{
    if(e.button||drag.current)return;
    e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};
   }}
   onPointerMove={e=>{
    const d=drag.current;if(!d||e.pointerId!==d.id)return;
    turn((e.clientX-d.x)*6/e.currentTarget.clientWidth,(e.clientY-d.y)*.004);
    d.x=e.clientX;d.y=e.clientY;
   }}
   onLostPointerCapture={()=>drag.current=null}
   onKeyDown={e=>{
    if(e.key==='Home'){set(initial());e.preventDefault()}
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();turn(e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0,e.key==='ArrowDown'?-.08:e.key==='ArrowUp'?.08:0);
   }}
  />
  <span className="spinNote" role="status">{status||<><Rotate3D/> Drag to rotate</>}</span>
  {!status&&<div className="magnify">{looks.map((label,zoom)=><button key={label} aria-pressed={zoom===pose.zoom} onClick={()=>set({...initial(),zoom,elevation:zoom===3?.195:.045})}>{label}</button>)}</div>}
 </div>
}
export function Profiles(){
 const [id,set]=useState(0),[live,view]=useState(false);
 const s=crew[id],z=districts[s.home];
 const art=base+'art/skater-'+id+'.webp';
 const group=useRef<HTMLDivElement>(null);
 return <section className="roster" id="skaters" style={{'--spot':z.color} as CSSProperties}>
  <div className="spread">
   <div className="deckHead"><h2>Meet the <em>crew</em></h2>
    <div className="switcher"><button aria-pressed={!live} onClick={()=>view(false)}><Art/>Artwork</button><button aria-pressed={live} onClick={()=>view(true)}><Box/>In game</button></div>
   </div>
   <div className="crewPage">
    <div className="printFrame">
     {live?<Turntable id={id}/>:<img key={art} loading="lazy" width="623" height="623" src={art} alt={'Illustration of '+s.name}/>}
     {!live&&<span className="printTag">No. {two(id)}</span>}
    </div>
    <div className="cast">
     <div className="castDetails" aria-live="polite">
      <div className="overline">{z.name} &nbsp; / &nbsp; {s.role}</div>
      <h3>{s.name}</h3>
      <blockquote>“{s.line}”</blockquote><p>{s.bio}</p>
      <a className="stamp" href={play+'#skater-'+id}>Play as {s.nick} <ArrowUpRight/></a>
     </div>
     <div className="rosterIndex" ref={group} role="group" aria-label="Skaters">
      {crew.map((sk,n)=><button key={sk.name} aria-pressed={id===n} aria-label={sk.name} title={sk.name} onClick={()=>set(n)}
        onKeyDown={e=>{
         const offset=({'ArrowLeft':-1,'ArrowRight':1,'ArrowUp':-6,'ArrowDown':6} as Record<string,number>)[e.key];
         if(!offset)return;
         e.preventDefault();const to=wrap(n+offset,crew.length);
         set(to);group.current?.querySelectorAll('button')[to].focus({preventScroll:true});
        }}><img src={base+'art/skater-'+n+'.webp'} loading="lazy" alt="" width="623" height="623"/></button>)}
     </div>
    </div>
   </div>
  </div>
 </section>
}
