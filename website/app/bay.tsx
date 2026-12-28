'use client';
import {useState, useRef, useEffect, type CSSProperties} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Compass,Expand,Map as MapIcon,MapPin,Camera,X} from 'lucide-react';
import {districts} from '@/lib/catalog';
import {base,play,two,wrap} from '@/lib/root';

const shots=[
 ['Juno balances on a gold rail beside the market stalls.', 'Keep the line', 'Ride the first rail, pop into a grab and land in a manual. Mix it up to build Flow and spend it on a boost.'],
 ['Lux jumps past the luminous storefronts of Coin-op Square.', 'Own the air', 'Throw a double jump, spin off a wall or tuck into a grab. Each skater has a signature move. Give yourself room to land it.'],
 ['Bo clears a stack of freight containers at the docks.', 'Beat your ghost', 'Steal a few seconds on the rooftop route. Your best race leaves a ghost so you can see exactly where it got away.'],
 ['Val activates a glowing star mural at a Remix wall.', 'Remix the city', 'Layer brushes, stencils and type in your sketchbook. Install the design at a Remix wall to switch on a new way across town.'],
 ['Rafi grinds along the rail over the water at the Breakwater.', 'Take the long way', 'Go looking for chips under the bridges and behind the signs. Pick up new gear and colors for the crew as your reputation grows.'],
 ['Oz skates through a series of neon checkpoint arches.', 'Call your shots', 'Drop a start and mark your own gates as you skate. Share a route code with a friend and see who finds the fastest line.'],
 ['Pip vaults through the bunting between two rooftops in Cloudline.', 'Throw a festival', 'The city sold the stages for ad space. Deliver the speakers, dodge the security bots and get seven neighborhoods back on the air.'],
 ['Juno in a yellow jacket, headphones and orange high ponytail above the Old Quarter.', 'Freeze the frame', 'Pause mid-trick, swing the camera around and frame a shot. Pick the light, hide the interface and save the picture.']
] as const;
const places=[
 'Juno skates into Lowlight Market under a string of festival flags.',
 'Emi weaves among illuminated arcades after dark.',
 'A Ferris wheel reflected in the water at the Breakwater.',
 'Dani grinds beside the rooftop greenhouses.',
 'Teo launches over the flood channel at Reservoir 3.',
 'Nix jumps between the rails at Platform Zero.',
 'Yara catches the rising curve of a suspension cable.'
];
type Panel={type:'district'|'ride',index:number}|{type:'trailer'};
export type Show=(item:Panel)=>void;
function path(type:string,i:number,small=false){
 return base+'stills/'+type+'-'+i+(small?'-sm':'')+'.webp';
}
function Step({onStep,label}:{onStep:(dir:number)=>void,label:string}){
 return <div className="advance">
  <button onClick={()=>onStep(-1)} aria-label={'Previous '+label} data-prev><ArrowLeft/></button>
  <button onClick={()=>onStep(1)} aria-label={'Next '+label} data-next><ArrowRight/></button>
 </div>
}
export function City({show}:{show:Show}){
 const [i,set]=useState(0),[map,change]=useState(false);
 const d=districts[i];
 const style={'--spot':d.color} as CSSProperties;
 return <section id="city" className="coast" style={style}>
  <div className="spread">
   <div className="deckHead"><h2>Prism <em>Bay</em></h2>
    <p>Seven districts, connected from the waterline to the rooftops. Pick a place to drop in.</p>
   </div>
   <div className="districtGuide">
    <div className="districtIndex">
     {districts.map((z,n)=><button key={z.short} aria-pressed={i===n} onClick={()=>set(n)}>
      <small>{two(n)}</small>{z.name}<ArrowUpRight/>
     </button>)}
    </div>
    <div className="locator">
     <div className="bayFrame">
      {map?<div className="gridMap" role="group" aria-label="District map">
       <div className="bayNet">
        <svg aria-hidden="true" viewBox="0 0 300 300">
         <path d="M50 50H150V250H50ZM50 150H250" fill="none" stroke="#07091d" strokeWidth="14"/>
         <path d="M50 50H150V250H50ZM50 150H250" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="9 5"/>
        </svg>
        {districts.map((z,n)=><button key={z.short} onClick={()=>set(n)} title={z.name} aria-label={'Locate '+z.name} aria-pressed={n===i}
          style={{gridArea:(z.z/288+3)+'/'+(z.x/288+2),'--zone':z.color} as CSSProperties}><span>{two(n)}</span></button>)}
        <Compass aria-label="North is up"/>
       </div>
      </div>:<button className="cityShot" aria-label={'Enlarge '+d.name} onClick={()=>show({type:'district',index:i})}>
       <img key={i} src={path('district',i)} loading="lazy" alt={places[i]} width={1920} height={1080}/><Expand/>
      </button>}
      <button className="flipSide" onClick={()=>change(!map)} aria-pressed={map}>{map?<><Camera/>Street view</>:<><MapIcon/>View map</>}</button>
     </div>
     <div className="bayCaption">
      <div aria-live="polite"><h3><MapPin/>{d.local}</h3><p>{d.bio}</p></div>
      <a className="stamp" href={play+'#zone-'+i}>Skate here <ArrowUpRight/></a>
     </div>
    </div>
   </div>
  </div>
 </section>
}

export function Features({show}:{show:Show}){
 const [i,set]=useState(0);
 const step=(dir:number)=>set(n=>wrap(n+dir,shots.length));
 const shot=shots[i];
 return <section className="features" aria-label="Gameplay and screenshots"><div className="spread">
  <div className="featureTop">
   <button className="cityShot" aria-label={'Enlarge '+shot[1]} onClick={()=>show({type:'ride',index:i})}>
    <img key={i} loading="lazy" src={path('ride',i)} alt={shot[0]} width={1920} height={1080}/><Expand/>
   </button>
   <div className="storyBit" aria-live="polite"><span className="overline">Gameplay &nbsp; / &nbsp; {two(i)} of 08</span>
    <h2>{shot[1]}</h2><p>{shot[2]}</p><Step onStep={step} label="feature"/>
   </div>
  </div>
  <div className="contactStrip">{shots.map((s,n)=>
   <button key={n} aria-label={s[1]} aria-pressed={n===i} onClick={()=>set(n)}><img src={path('ride',n,true)} alt="" loading="lazy" width="592" height="333"/></button>
  )}</div>
 </div></section>
}
export function Lightbox({panel,close}:{panel:Panel,close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 const film=panel.type==='trailer';
 const [i,set]=useState(film?0:panel.index);
 const n=panel.type==='ride'?shots.length:districts.length;
 const step=(dir:number)=>set(id=>wrap(id+dir,n));
 const [failed,fault]=useState(false);
 const alt=panel.type==='ride'?shots[i][0]:places[i];
 useEffect(()=>{
  const el=ref.current!;
  el.showModal();
  const video=el.querySelector('video');
  if(video)void video.play().catch(()=>{});
  return ()=>{video?.pause();el.close()};
 },[]);
 return <dialog ref={ref} className="lightbox" aria-label={film?'Gameplay trailer':'Screenshots'}
  onClick={e=>{if(e.target===ref.current)close()}} onCancel={e=>{e.preventDefault();close()}}
  onKeyDown={e=>{if(!film&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}>
  <div className="projector">
   <div className="reelHead"><span>{film?'Afterglow Circuit   /   Gameplay trailer':panel.type==='ride'?shots[i][1]:districts[i].name}</span>
    <button data-close aria-label="Close viewer" onClick={close}><X/></button>
   </div>
   {film?<video controls playsInline preload="metadata" onError={()=>fault(true)} poster={path('ride',7)}>
    <source src={base+'film/ride.mp4'} type="video/mp4"/>
    <source src={base+'film/ride.webm'} type="video/webm"/>
    <track kind="captions" label="English" srcLang="en" src={base+'film/ride.vtt'}/>
   </video>:<img src={path(panel.type,i)} alt={alt}/>}
   <div className="reelFoot">{film?failed?<a href={base+'film/ride.mp4'}>Download the trailer</a>:<span>On the stereo &nbsp; / &nbsp; Sunskip</span>:<><span>{two(i)} &nbsp; / &nbsp; {two(n-1)}</span><Step onStep={step} label="screenshot"/></>}</div>
  </div>
 </dialog>
}
