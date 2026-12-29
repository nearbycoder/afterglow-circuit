import { tracks } from '../website/lib/catalog';
import {asset} from './kernel';
import {clamp} from './camera';
import {R} from './schema';
import type {Profile} from './save';

type Deck={media:HTMLAudioElement,volume:GainNode};
function gain(ctx:AudioContext,parent:AudioNode,value=1){
 const node=ctx.createGain();node.gain.value=value;node.connect(parent);return node;
}
export class Radio{
 ctx?:AudioContext;
 effects?:GainNode;music?:GainNode;wheels?:GainNode;lift?:GainNode;ambience?:GainNode;
 rumble?:BiquadFilterNode;
 analyze?:AnalyserNode; bins=new Uint8Array(64);
 noise?:AudioBuffer;
 decks:Deck[]=[];
 side=0;index=0;stopped=false;manual=false;muted=false;
 tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;
 peak=0;zone=0;task=false;paused=false;fault=typeof globalThis.AudioContext!=='function';
 song=(_n:number)=>{};
 blocked=()=>{};
 unavailable=()=>{};
 private needsTap=false;
 private session=0;
 constructor(public player:Profile,id:number){this.index=this.zone=id}
 unlock(trusted=true){
  if(this.stopped||this.fault)return;
  if(this.ctx){
   if(!trusted)return;
   if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
   if(this.needsTap){this.needsTap=false;this.tune(this.index,true)}
   return;
  }
  try{
   const c=this.ctx=new AudioContext({latencyHint:'interactive'});
   const limiter=c.createDynamicsCompressor();limiter.threshold.value=-7;limiter.ratio.value=5;limiter.connect(c.destination);
   this.effects=gain(c,limiter,0);this.music=gain(c,limiter,0);
   const mix=gain(c,this.music,.84);
   // A parallel, compressed high band brings the record's percussion forward at speed.
   const filter=c.createBiquadFilter();filter.type='highpass';filter.frequency.value=740;
   const squash=c.createDynamicsCompressor();squash.threshold.value=-37;squash.ratio.value=6;
   this.lift=gain(c,this.music,0);
   this.ambience=gain(c,this.music,0);
   const echo=c.createDelay(.5);echo.delayTime.value=.18;
   const venue=c.createBiquadFilter();venue.type='lowpass';venue.frequency.value=790;
   mix.connect(filter).connect(squash).connect(this.lift);
   mix.connect(echo).connect(venue).connect(this.ambience);
   this.analyze=c.createAnalyser();this.analyze.fftSize=128;mix.connect(this.analyze);
   this.decks=[0,1].map(()=>{
    const media=new Audio();media.preload='none';media.setAttribute('playsinline','');
    const volume=gain(c,mix,0);
    c.createMediaElementSource(media).connect(volume);
    media.onended=()=>{if(media===this.decks[this.side].media)this.next(1,false)};
    return {media,volume};
   });
   const buffer=this.noise=c.createBuffer(1,2*c.sampleRate,c.sampleRate),data=buffer.getChannelData(0);
   let seed=317;
   for(let i=0;i<data.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    data[i]=(seed/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*i/c.sampleRate));
   }
   const loop=c.createBufferSource();loop.buffer=buffer;loop.loop=true;
   const f=this.rumble=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.8;
   this.wheels=gain(c,this.effects,0);
   loop.connect(f).connect(this.wheels);loop.start();
   this.tune(this.index,true);this.settings();
  }catch{
   // A browser can advertise Web Audio and still reject the first graph.
   this.fault=true;this.close();this.ctx=undefined;this.unavailable();
  }
 }
 settings(){
  const ctx=this.ctx;if(!ctx||!this.music||!this.effects)return;
  const s=this.player.settings;
  this.music.gain.setTargetAtTime(this.muted?0:s.volume/100*(this.paused?.39:.85),ctx.currentTime,.08);
  this.effects.gain.setTargetAtTime(this.muted||this.paused?0:s.fx/100,ctx.currentTime,.04);
 }
 pause(state:boolean){this.paused=state;this.settings()}
 toggle(){this.unlock();if(!this.fault){this.muted=!this.muted;this.settings()}}
 follow(zone:number,task:boolean,force=false){
  if(!force&&zone===this.zone&&task===this.task)return;
  this.zone=zone;this.task=task;
  if(this.manual&&!force)return;
  this.manual=false;
  this.tune(zone+(task?7:this.player.lights[zone]===7?14:0));
 }
 next(dir:number,manual=true){
  if(manual)this.manual=true;
  this.tune(manual||this.manual?(this.index+tracks.length+dir)%tracks.length:(this.index+7)%tracks.length)
 }
 tune(index:number,first=false){
  if(index===this.index&&!first&&this.ctx)return;
  this.index=this.player.data.lastTrack=index;
  const c=this.ctx;if(!c||this.decks.length!==2)return;
  const out=this.decks[this.side];
  this.side=1-this.side;
  const into=this.decks[this.side],t=tracks[index];
  into.media.src=asset('../radio/'+t.file+'.mp3');
  into.volume.gain.cancelScheduledValues(c.currentTime);
  into.volume.gain.setValueAtTime(0,c.currentTime);
  const last=this.side,session=++this.session;
  into.media.play().then(()=>{
   if(this.stopped||session!==this.session)return;
   const now=c.currentTime,fade=first?.36:1.35;
   into.volume.gain.linearRampToValueAtTime(1,now+fade);
   out.volume.gain.cancelScheduledValues(now);out.volume.gain.setValueAtTime(out.volume.gain.value,now);
   out.volume.gain.linearRampToValueAtTime(0,now+fade);
   this.song(index);
   window.setTimeout(()=>{if(!this.stopped&&session===this.session)out.media.pause()},(fade+.12)*1000);
  }).catch((err:Error)=>{
   if(this.stopped||session!==this.session||last!==this.side)return;
   if(err.name==='NotAllowedError'){
    // Gamepad button presses do not count as user activation in every
    // browser. Retry on the next keyboard, mouse or touch gesture.
    if(!this.needsTap)this.blocked();
    this.needsTap=true;
   }
  });
 }
 // Short filtered-noise transients and impact resonances, independent of the radio.
 hit(hz:number,level:number,duration:number,tone=false,fall=.48){
  const c=this.ctx;if(!c||!this.noise||!this.effects||this.muted)return;
  const g=gain(c,this.effects,0),t=c.currentTime;
  g.gain.linearRampToValueAtTime(.001,t);g.gain.linearRampToValueAtTime(level,t+.007);
  g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  if(tone){
   const n=c.createOscillator();n.frequency.setValueAtTime(hz,t);
   n.frequency.exponentialRampToValueAtTime(hz*fall,t+duration);
   n.connect(g);n.start(t);n.stop(t+duration+.01);
  }else{
   const n=c.createBufferSource();n.buffer=this.noise;
   const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.6;f.frequency.value=hz;
   f.frequency.exponentialRampToValueAtTime(hz*fall,t+duration);
   n.connect(f).connect(g);n.start(t,Math.random());n.stop(t+duration+.01);
  }
 }
 sparkle(){this.hit(2630,.28,.17);this.hit(947,.049,.2,true,2.8)}
 update(p:Float32Array,dt:number,gate:number,venue:number){
  const c=this.ctx;if(!c||this.fault||this.stopped)return;
  if(c.state!=='running')return;
  const now=c.currentTime,mode=p[R.mode],speed=clamp(p[R.speed]/26,0,1),ground=mode!==1&&mode!==6;
  this.wheels!.gain.setTargetAtTime(ground?speed*(mode===2?.25:mode===5?.33:.115):0,now,.05);
  this.rumble!.frequency.setTargetAtTime(mode===2?2630:mode===5?1470:140+speed*270+this.zone*17,now,.06);
  this.lift!.gain.setTargetAtTime(speed*speed*.39+p[R.flow]*.0022,now,.15);
  this.ambience!.gain.setTargetAtTime(venue*.68,now,.26);
  this.analyze!.getByteFrequencyData(this.bins);
  this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765;
  if(this.lastJump<p[R.jump_count])this.hit(410,.25,.26,false,4);
  if(this.lastLand<p[R.land_count]){
   this.hit(108,.185,.165,true,.34);this.hit(1590,.19,.137);
  }
  if(this.lastFail<p[R.fail_count])this.hit(4210,.49,.37,false,.06);
  if(this.lastSerial<p[R.serial]&&p[R.last]!==39){
   if(p[R.last]===58||p[R.last]===55)this.sparkle();
   else if(p[R.last]===35)this.hit(5410,.33,.36);
   else this.hit(1970,.135,.19,false,1.82);
  }
  if(gate>this.lastGate)this.hit(573,.068,.18,true,1.79);
  this.lastGate=gate;this.lastLand=p[R.land_count];this.lastFail=p[R.fail_count];this.lastJump=p[R.jump_count];this.lastSerial=p[R.serial];
  const deck=this.decks[this.side].media;
  if(this.decks[1-this.side].media!==deck&&deck.duration-deck.currentTime<1.68&&!deck.paused)this.next(1,false);
  this.tempo+=dt;
  if(ground&&this.tempo>.79/(speed+.15)){
   this.tempo=0;this.hit(970,.092*speed,.055)
  }
 }
 close(){
  this.stopped=true;
  this.decks.forEach(({media})=>{media.pause();media.onended=null;media.removeAttribute('src');media.load()});
  this.decks=[];this.ctx?.close().catch(()=>{});
 }
}
