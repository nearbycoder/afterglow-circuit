'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowDown, ArrowUpRight, AudioLines, ChevronsRight, CirclePlay, Menu, X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {home} from '@/lib/catalog';
import {base,play} from '@/lib/root';
import {City,Features,Lightbox,type Show} from './bay';
import {Profiles} from './crew';
import {Soundtrack,useStation,Vinyl} from './radio';
import {Notes} from './notes';
import {useHandset} from './handset';

const links=[['Home','home'],['The city','city'],['Skaters','skaters'],['Soundtrack','soundtrack'],['Updates','updates']];
export default function Home(){
 const [active,setActive]=useState('home'),[open,menu]=useState(false);
 const [panel,select]=useState<Parameters<Show>[0]|null>(null);
 const radio=useStation(),resume=useRef(false);
 useHandset();
 useEffect(()=>{
  document.querySelector('main')!.setAttribute('data-ready','');
  if(location.hash==='#controls')select({type:'trailer',controls:true});
  const sections=links.map(([,id])=>document.getElementById(id)!);
  const update=()=>{
   const line=Math.max(innerHeight*.27,116);
   const top=sections.filter(s=>s.getBoundingClientRect().top<=line).at(-1);
   setActive(top?.id||'home');
  };
  const tap=(e:Event)=>{if(!(e.target as Element).closest('.mast'))menu(false)};
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')menu(false)};
  const cancel=new AbortController(),{signal}=cancel;
  window.addEventListener('scroll',update,{passive:true,signal});
  window.addEventListener('resize',update,{signal});
  document.addEventListener('pointerdown',tap,{signal});
  document.addEventListener('keydown',escape,{signal});
  update();return ()=>cancel.abort();
 },[]);
 const show:Show=p=>{
  resume.current=p.type==='trailer'&&radio.playing;
  if(resume.current)radio.audio.current!.pause();
  select(p);
 };
 const close=()=>{
  select(null);
  if(location.hash==='#controls')history.replaceState(history.state,'',location.pathname+location.search);
  if(resume.current)radio.tune(radio.id);
  resume.current=false;
 };
 return <main>
   {radio.meter}
   <header className="mast">
    <a className="brand" aria-label="Afterglow Circuit home" onClick={()=>menu(false)} href="#home"><img src={base+'art/ac.webp'} alt="AC"/></a>
    <nav id="sections" aria-label="Main" data-open={open}>{links.map(([title,id])=>
      <a key={id} onClick={()=>menu(false)} className={active===id?'current':''} aria-current={active===id?'location':undefined} href={'#'+id}>{title}</a>)}
      <a className="mobileCode" href={home}>GitHub <ArrowUpRight size={19}/></a>
    </nav>
    <div className="utility">
     <Button variant="ghost" className="audioToggle" aria-pressed={radio.playing} onClick={()=>radio.toggle()}><AudioLines/>Sound {radio.playing?'on':'off'}</Button>
     <a href={home} target="_blank" rel="noopener">GitHub <ArrowUpRight size={19}/></a>
     <Button className="burger" aria-label={open?'Close menu':'Menu'} aria-controls="sections" aria-expanded={open} onClick={()=>menu(!open)}>{open?<X/>:<Menu/>}</Button>
    </div>
   </header>
   <section className="hero" id="home">
    <div className="cover" aria-hidden="true"><img src={base+'art/high-tide.webp'} alt="" fetchPriority="high"/><i/><i/><i/></div>
    <div className="heroInner">
     <h1><img src={base+'art/title.webp'} alt="Afterglow Circuit" fetchPriority="high"/></h1>
     <p>Open-world inline skating in Prism Bay.</p>
     <div className="actions">
      <a className="slab go" href={play}><span><b className="capKey keyA" aria-hidden="true">A</b>Play now <ChevronsRight strokeWidth={3.1}/></span></a>
      <Button className="slab watch" onClick={()=>show({type:'trailer'})}><span><b className="capKey keyY" aria-hidden="true">Y</b><CirclePlay/> Watch trailer</span></Button>
     </div>
    </div>
    <div className="heroFoot">
     <a href="#city" className="scroll"><ArrowDown size={20} strokeWidth={2.5}/>Scroll to explore</a>
     <Vinyl station={radio}/>
    </div>
   </section>
   <City show={show}/><Features show={show}/><Profiles/><Soundtrack station={radio}/><Notes/>
   {panel&&<Lightbox panel={panel} close={close}/>}
  </main>
}
