'use client';
import {useEffect,useState,useRef} from 'react';
import {AudioLines,Pause,Play,SkipBack,SkipForward} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {tracks,districts} from '@/lib/catalog';
import {base,two,wrap} from '@/lib/root';

export function useStation(){
 const audio=useRef<HTMLAudioElement>(null);
 const [id,set]=useState(0),[playing,live]=useState(false),[error,fault]=useState('');
 const track=tracks[id];
 const tune=(to:number)=>{
  const a=audio.current!;
  const next=wrap(to,tracks.length);
  const path=base+'radio/'+tracks[next].file+'.mp3';
  fault('');
  if(a.getAttribute('src')!==path||a.error){a.src=path;set(next)}
  a.volume=.6;
  void a.play().catch(err=>{
   if(err.name!=='AbortError'){live(false);fault('Couldn’t play this track. Try again or skip ahead.')}
  });
 };
 function toggle(next=id){
  if(playing&&id===next)audio.current!.pause();
  else tune(next);
 }
 const meter=<audio preload="none" ref={audio} onPlay={()=>live(true)} onPause={()=>live(false)}
    onEnded={()=>tune(id+1)} onError={()=>{live(false);fault('Couldn’t play this track. Try again or skip ahead.')}}/>;
 return {id,audio,playing,error,track,tune,toggle,meter};
}
type Station=ReturnType<typeof useStation>;
export function Vinyl({station}:{station:Station}){
 const {playing,id,track,toggle,tune,error}=station;
 const Icon=playing?Pause:Play;
 return <div className="player" aria-label="Prism FM">
   <a className="sleeve" href="#soundtrack" aria-label="Browse tracks"><img alt="" src={base+'art/'+track.art}/></a>
   <a className="track" href="#soundtrack" aria-live="polite"><strong>{track.title}</strong><small>{error?'Try next track':'Prism FM'}</small></a>
   <Button aria-label={(playing?'Pause ':'Play ')+track.title} onClick={()=>toggle()}><Icon fill="currentColor"/></Button>
   <Button aria-label="Next track" onClick={()=>tune(id+1)}><SkipForward fill="currentColor"/></Button>
 </div>
}
function clock(t:number){
 return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
}
function Timeline({station}:{station:Station}){
 const ref=station.audio;
 const [now,time]=useState(0),[end,length]=useState(0);
 useEffect(()=>{
  const a=ref.current!;
  const update=()=>{time(a.currentTime||0);length(Number.isFinite(a.duration)?a.duration:0)};
  for(const e of ['timeupdate','durationchange','seeked','emptied'])a.addEventListener(e,update);
  update();
  return ()=>{for(const e of ['timeupdate','durationchange','seeked','emptied'])a.removeEventListener(e,update)};
 },[ref]);
 return <label className="scrub">{clock(now)}
  <input aria-label="Track position" aria-valuetext={clock(now)} type="range" min={0} max={end||1} step=".25"
   value={now} disabled={!end} onInput={e=>{const t=e.currentTarget.valueAsNumber;ref.current!.currentTime=t;time(t)}}/>
  {end?clock(end):'–:––'}
 </label>
}

export function Soundtrack({station}:{station:Station}){
 const {track,id,playing,tune,toggle,error}=station;
 const [side,show]=useState(0);
 useEffect(()=>show(Math.floor(id/7)),[id]);
 const Icon=playing?Pause:Play;
 return <section id="soundtrack" className="tuner"><div className="spread">
  <div className="deckHead"><h2>Prism <em>FM</em></h2>
   <p>Twenty-one original tracks. Three cuts from each neighborhood, from sunrise funk to last-train acid house.</p>
  </div>
  <div className="deck">
   <div className="turn">
    <div className="sleeved"><div className={'record'+(playing?' onAir':'')}><img loading="lazy" src={base+'art/'+track.art} alt=""/></div>
     <img className="coverArt" key={track.art} alt={districts[track.zone].name+' record cover'} loading="lazy" src={base+'art/'+track.art} width="600" height="600"/>
    </div>
    <div className="tape">
     <div><small>{track.genre}</small><strong>{track.title}</strong></div>
     <div className="cue">
      <button aria-label="Previous song" onClick={()=>tune(id-1)}><SkipBack fill="currentColor"/></button>
      <button aria-label={playing?'Pause song':'Play song'} onClick={()=>toggle()}><Icon fill="currentColor"/></button>
      <button aria-label="Next song" onClick={()=>tune(id+1)}><SkipForward fill="currentColor"/></button>
     </div>
    </div>
    <Timeline station={station}/>
    {error&&<p role="alert">{error}</p>}
   </div>
   <div className="schedule">
    <div className="sides">{['A','B','C'].map((s,i)=><button key={i} onClick={()=>show(i)} aria-pressed={side===i}>Side {s}</button>)}</div>
    <div className="playlist">{tracks.map((t,n)=>{
     if(Math.floor(n/7)!==side)return null;
     const current=id===n,active=playing&&current,Item=active?Pause:Play;
     return <button key={n} onClick={()=>toggle(n)} aria-pressed={active} aria-label={(active?'Pause ':'Listen to ')+t.title} className={current?'onDeck':''}>
      <small>{active?<AudioLines/>:two(n)}</small>
      <strong>{t.title}</strong><span>{districts[t.zone].name}</span><Item size={17} fill="currentColor"/>
     </button>
    })}</div>
   </div>
  </div>
 </div></section>
}
