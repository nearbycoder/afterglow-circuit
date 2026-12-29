'use client';
import {useEffect,useRef,useState} from 'react';
import {AudioLines,Clapperboard,Gamepad2,Keyboard,Pointer,X} from 'lucide-react';
import {base} from '@/lib/root';

const chapters=[
 {title:'Gameplay trailer',short:'Trailer',icon:Clapperboard,at:0,track:'Sunskip'},
 {title:'Keyboard + mouse',short:'Keyboard',icon:Keyboard,at:0,track:'Sunskip'},
 {title:'Xbox layout',short:'Xbox',icon:Gamepad2,at:8,track:'Pixel Punch'},
 {title:'Touchscreen',short:'Touch',icon:Pointer,at:15.5,track:'Chain Wake'}
];

function Guide({index}:{index:number}){
 switch(index){
  case 1:return <><kbd>W</kbd> Push <kbd>Space</kbd> Jump <kbd>K</kbd> Spin</>;
  case 2:return <><kbd className="keyA">A</kbd> Jump <kbd className="keyY">Y</kbd> Flip <kbd>RT</kbd> Boost</>;
  case 3:return <>Slide from <kbd>Jump</kbd> to <kbd>Spin</kbd></>;
  default:return <>Afterglow Circuit &nbsp; / &nbsp; Gameplay trailer</>;
 }
}

// A physical controller may reach the player before the browser has
// received an activating click or keystroke. Keep the images accessible.
async function start(v:HTMLVideoElement){
 try{await v.play()}
 catch(e){
  if(!(e instanceof DOMException)||e.name!=='NotAllowedError'||!v.isConnected||v.muted)return;
  v.muted=true;
  if(v.textTracks[0])v.textTracks[0].mode='showing';
  await v.play().catch(()=>{});
 }
}

export function Movies({controls,close}:{controls:boolean,close:()=>void}){
 const [index,select]=useState(controls?1:0),[failed,fault]=useState(false);
 const ref=useRef<HTMLVideoElement>(null);
 const clip=index?'controls':'ride';
 const url=base+'film/'+clip;
 const pending=useRef<number|null>(null);
 const preferences=useRef<{muted:boolean,volume:number,cc:boolean}|null>(null);
 const seek=()=>{
  const v=ref.current;
  if(!v||!v.readyState||pending.current===null)return;
  v.currentTime=pending.current;pending.current=null;
 };
 const cue=(i:number)=>{
  const v=ref.current!;
  pending.current=chapters[i].at;
  if((i===0)!==(index===0)){
   preferences.current={muted:v.muted,volume:v.volume,cc:v.textTracks[0]?.mode==='showing'};
   v.pause();fault(false);
  }else{
   seek();
   void start(v);
  }
  select(i);
 };
 useEffect(()=>{
  const v=ref.current!,previous=preferences.current;
  if(previous){
   v.muted=previous.muted;v.volume=previous.volume;
   if(v.textTracks[0])v.textTracks[0].mode=previous.cc?'showing':'disabled';
  }
  seek();
  void start(v);
  return ()=>v.pause();
 },[clip]);
 const follow=(v:HTMLVideoElement)=>{
  if(v!==ref.current||!index||pending.current!==null||v.seeking)return;
  const next=v.currentTime>=chapters[3].at?3:v.currentTime>=chapters[2].at?2:1;
  if(next!==index)select(next);
 };
 return <>
  <div className="reelHead">
   <span className="filmGuide"><Guide index={index}/></span>
   <span className="filmTune"><AudioLines size={18}/> {chapters[index].track}</span>
   <button data-close aria-label="Close viewer" onClick={close}><X/></button>
  </div>
  <video ref={ref} key={clip} aria-label={index?'Three ways to skate':'Gameplay trailer'}
   controls playsInline preload="metadata" poster={base+'stills/ride-'+(index?0:7)+'.webp'}
   onError={()=>fault(true)} onLoadedMetadata={seek}
   onTimeUpdate={e=>follow(e.currentTarget)} onSeeked={e=>follow(e.currentTarget)}>
   <source src={url+'.mp4'} type="video/mp4"/>
   <source src={url+'.webm'} type="video/webm"/>
   <track kind="captions" label="English" srcLang="en" src={url+'.vtt'}/>
  </video>
  {failed&&<a className="reelDownload" href={url+'.mp4'}>Download video</a>}
  <div className="chapters" role="group" aria-label="Choose a clip">
   <kbd aria-hidden="true">LB</kbd>
   {chapters.map(({icon:Icon,title,short},i)=>
    <button key={i} data-chapter={i} aria-label={title} aria-pressed={index===i} onClick={()=>cue(i)}>
     <Icon size={20}/><span>{title}</span><strong>{short}</strong>
    </button>)}
   <kbd aria-hidden="true">RB</kbd>
  </div>
 </>;
}
