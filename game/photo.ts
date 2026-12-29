import {Button,button,promptRow,type PadState} from './bindings';
import {CameraGesture} from './gesture';
import {menuTaps} from './input';
import {nav} from './navigation';
import {framing} from './snap';
import {nearest} from './space';
import {Replay,type RideHistory} from './history';
import { R } from './schema';
import {clamp,type Chase} from './camera';
import {effects} from './effects';
import type {HUD} from './hud';
import type {Kernel} from './kernel';
import {districts} from '../website/lib/catalog';

// This camera never writes to the rider. Only the view, lighting, and what gets
// drawn change, so a photograph cannot consume time, award points or move a gate.
export class Photo {
 active=false; dirty=false;
 panel=document.createElement('section');
 yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;
 subject=true;snap=false;
 private gesture=new CameraGesture();
 private angleIndex=0;
 readonly replay:Replay;
 constructor(readonly hud:HUD,readonly chase:Chase,history:RideHistory,signal:AbortSignal){
  this.replay=new Replay(history);
  const panel=this.panel;
  menuTaps(panel);
  panel.id='photo';panel.hidden=true;panel.setAttribute('aria-label','Photo mode');hud.host.append(panel);
  const canvas=hud.input.canvas;
  canvas.addEventListener('pointerdown',e=>{
   if(!this.active)return;
   if(this.panel.hidden&&e.pointerType!=='mouse'){this.toggle();return}
   if(!this.gesture.begin(e))return;
   canvas.setPointerCapture(e.pointerId);canvas.focus();
  },{signal});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'] as const)canvas.addEventListener(ev,e=>this.gesture.end(e.pointerId),{signal});
  canvas.addEventListener('pointermove',e=>{
   if(!this.active)return;
   const drag=this.gesture.move(e);
   if(!drag)return;
   if(this.gesture.pinching){this.range=clamp(this.range*Math.exp(drag.zoom),.75,45);this.sync();return}
   const dx=drag.x/canvas.clientWidth,dy=drag.y/canvas.clientHeight;
   if(e.buttons&2||e.shiftKey){
    this.pan=clamp(this.pan-dx*this.range*1.4,-12,12);
    this.lift=clamp(this.lift+dy*this.range,-1.5,15);this.sync();
   }else{
    this.yaw-=dx*5.1;this.pitch=clamp(this.pitch+dy*3.7,-1.34,1.52)
   }
   this.dirty=true;
  },{signal});
  canvas.addEventListener('wheel',e=>{
   if(!this.active)return;
   e.preventDefault();this.range=clamp(this.range*Math.exp(e.deltaY*.001),.75,45);this.sync();
  },{passive:false,signal});
  window.addEventListener('resize',()=>{this.dirty=true},{signal});
  panel.oninput=e=>{
   const target=e.target as HTMLInputElement;
   if(target.hasAttribute('data-scrub')){
    this.replay.seek(+target.value);this.readout();return;
   }
   if(target.dataset.param){
    Object.assign(this,{[target.dataset.param]:+target.value});
    this.sync();
   }
   if(target.name==='weather'){this.weather=+target.value;this.dirty=true}
   if(target.name==='subject'){this.subject=target.checked;this.dirty=true}
   if(target.dataset.effect!==undefined){
    const bit=1<<Number(target.dataset.effect);
    this.flags=target.checked?this.flags|bit:this.flags&~bit;this.dirty=true;
   }
  };
  panel.onclick=e=>{
   const action=(e.target as HTMLElement).closest('button')?.dataset.photo;
   if(action==='angle'){this.poseAngle();return}
   if(action==='replay'){this.review();return}
   if(action==='play'){this.replay.play();this.readout();return}
   if(action==='rate'){this.replay.changeRate();this.readout();return}
   if(action==='prev'||action==='next'){this.replay.jump(action==='next'?1:-1);this.readout();return}
   if(action==='close')this.exit();
   if(action==='capture')this.capture();
   if(action==='reset')this.open();
   if(action==='grid')panel.classList.toggle('thirds');
   if(action==='hide')this.toggle();
   if(action==='lens')panel.classList.toggle('with-lens');
  };
 }
 open(){
  const panel=this.panel,h=this.hud,p=h.hints.run.player;
  h.radio.pause(true);h.input.clear();this.gesture.clear();h.el.hidden=true;
  if(!this.active)this.replay.reset();
  this.replay.playing=false;
  this.active=this.dirty=true;this.subject=true;this.snap=false;
  this.range=clamp(this.chase.arm,.9,14);this.yaw=this.chase.yaw+this.chase.bias;this.pitch=.16;
  this.angleIndex=0;this.pan=0;this.fov=Math.min(61,p.settings.fov);this.lift=1.1;
  this.weather=0;this.exposure=p.settings.exposure;this.flags=p.settings.effects;
  const slider=(label:string,name:string,min:number,max:number,step:number)=>
   `<label>${label} <input aria-label="${label}" type="range" data-param="${name}" min="${min}" max="${max}" step="${step}"><output></output></label>`;
  panel.className='';panel.hidden=false;
  panel.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${districts[h.zone].name}</b>
   <button data-photo="angle" title="Cycle camera angles (C)">Angle</button><button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">×</button></div>
   <div class="lens">
    ${slider('Distance','range',.75,45,.05)}${slider('Height','lift',-1.5,15,.05)}${slider('Pan','pan',-12,12,.05)}
    ${slider('Field of view','fov',20,96,1)}${slider('Exposure','exposure',50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${effects.map((name,i)=>`<label>${name}<input type="checkbox" data-effect="${i}" ${this.flags&1<<i?'checked':''}></label>`).join('')}
    </details></div>
   <div class="filmbar" hidden>
    <div class="film-keys"><button data-photo="prev" aria-label="Previous move">◀</button><button data-photo="play">Play</button>
     <button data-photo="next" aria-label="Next move">▶</button><button data-photo="rate" aria-label="Replay speed">½×</button></div>
    <div class="film-track"><div class="cue-points"></div><input type="range" data-scrub min="0" step="1" max="${this.replay.last}" aria-label="Replay position"></div>
    <div class="film-readout"><strong></strong><output></output></div>
   </div>
   <div class="shutter"><button data-photo="reset">Reset</button>
   ${this.replay.history.ready?'<button data-photo="replay" title="Replay the last eight seconds (T)">Replay</button>':''}
   <button data-photo="capture">Save PNG ↗</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  C  Angle  /  B  Hide</span></div>`;
  this.sync();this.strip();
 }
 private poseAngle(){
  const h=this.hud,input=h.input,canvas=input.canvas;
  const p=this.replay.enabled?this.replay.history.frame(this.replay.cursor).pose:h.hints.run.k.rider;
  const {name,...shot}=framing(this.angleIndex++,p,canvas.clientWidth/Math.max(canvas.clientHeight,1),h.hints.city);
  Object.assign(this,shot);this.sync();
  const btn=this.panel.querySelector<HTMLButtonElement>('[data-photo=angle]')!;
  btn.textContent=name;btn.title='Change angle   /   '+name+'   /   C';
 }
 private review(){
  this.replay.toggle();this.strip();
 }
 private strip(){
  const r=this.replay,el=this.panel;
  el.classList.toggle('review',r.enabled);
  el.querySelector<HTMLElement>('.filmbar')!.hidden=!r.enabled;
  const toggle=el.querySelector<HTMLElement>('[data-photo=replay]');
  if(toggle){toggle.textContent=r.enabled?'Live pose':'Replay';toggle.setAttribute('aria-pressed',String(r.enabled))}
  const points=el.querySelector<HTMLElement>('.cue-points')!;
  points.innerHTML=r.marks.map(t=>'<i style="left:'+(t*100/r.last)+'%"></i>').join('');
  this.hud.input.canvas.focus({preventScroll:true});this.controls();this.readout();
 }
 private readout(){
  this.dirty=true;
  const r=this.replay;
  const el=this.panel;
  const title=el.querySelector<HTMLElement>('.snap-strip b')!;
  if(!r.enabled){title.textContent=districts[this.hud.zone].name;return}
  const pose=r.history.frame(r.cursor).pose;
  const district=districts[nearest(pose[R.x],pose[R.z])].name;
  if(title.textContent!==district)title.textContent=district;
  const label=r.move(pose)||'Skate';
  const time=r.lag>0?'−'+r.lag.toFixed(2)+' s':'Now';
  const slider=el.querySelector<HTMLInputElement>('[data-scrub]')!;
  slider.value=String(Math.round(r.cursor));
  slider.setAttribute('aria-valuetext',label+'  /  '+time);
  const update=(selector:string,value:string)=>{
   const node=el.querySelector<HTMLElement>(selector)!;
   if(node.textContent!==value)node.textContent=value;
  };
  update('.film-readout strong',label);update('.film-readout output',time);
  update('[data-photo=play]',r.playing?'Pause':'Play');
  update('[data-photo=rate]',['¼×','½×','1×'][r.speed]);
 }
 advance(dt:number){
  if(this.replay.tick(dt))this.readout();
 }
 sync(){
  this.dirty=true;
  for(const el of this.panel.querySelectorAll<HTMLInputElement>('[data-param]')){
   const key=el.dataset.param as 'lift'|'range'|'exposure'|'pan'|'fov';
   const value=this[key];
   el.value=String(value);
   el.nextElementSibling!.textContent=key==='fov'?value+'°':key==='exposure'?value+'%':value.toFixed(1)+' m';
  }
 }
 exit(){
  this.replay.reset();this.active=false;this.panel.hidden=true;this.snap=false;this.gesture.clear();
  const h=this.hud;h.el.hidden=h.hide;h.radio.pause(false);h.input.clear();
  h.input.canvas.focus({preventScroll:true});
 }
 controls(){
  const slot=this.panel.querySelector<HTMLElement>('[role=status]');
  if(!slot||!this.active)return;
  const r=this.replay;
  if(r.enabled){
   if(this.hud.input.gamepad)slot.innerHTML=promptRow(Button.LS,'Scrub')+promptRow(Button.A,'Play')+promptRow(Button.RS,'Angle')+promptRow(Button.Left,'Moves')+promptRow(Button.X,'Save')+promptRow(Button.B,'Back');
   else slot.textContent=this.hud.input.device==='touch'?'Slide through the ride. Swipe to orbit.':'Space  Play   /   , .  Step   /   [ ]  Moves   /   C  Angle';
  }else if(this.hud.input.gamepad)slot.innerHTML=(r.history.ready?promptRow(Button.LS,'Replay'):'')+promptRow(Button.RS,'Orbit')+promptRow(Button.LT,'Out')+promptRow(Button.RT,'In')+promptRow(Button.X,'Save')+promptRow(Button.Y,'Hide')+promptRow(Button.B,'Back');
  else slot.textContent=this.hud.input.device==='touch'?'Swipe to orbit. Pinch to zoom. Tap to show controls.':'Drag to orbit  /  Scroll to zoom  /  C  Angle  /  B  Hide';
 }
 navigate(s:PadState){
  if(button(s.edge,Button.B)||button(s.edge,Button.Menu)){this.exit();return}
  if(button(s.edge,Button.X))this.capture();
  if(button(s.edge,Button.Y))this.toggle();
  if(button(s.edge,Button.View))this.open();
  if(button(s.edge,Button.RB))this.panel.classList.toggle('with-lens');
  if(button(s.edge,Button.LB))this.panel.classList.toggle('thirds');
  const r=this.replay;
  if(button(s.edge,Button.RS)){this.poseAngle();return}
  if(button(s.edge,Button.LS)){this.review();return}
  if(r.enabled&&!this.panel.classList.contains('with-lens')){
   if(Math.abs(s.x)>.03){r.seek(r.cursor+s.x*s.dt*435);this.readout()}
   if(button(s.edge,Button.Left)||button(s.edge,Button.Right)){
    r.jump(button(s.edge,Button.Left)?-1:1);this.readout();
   }
   if(button(s.edge,Button.Up)||button(s.edge,Button.Down)){
    r.changeRate(button(s.edge,Button.Up)?1:-1);this.readout();
   }
   if(button(s.edge,Button.A)){r.play();this.readout()}
  }else if(!this.panel.hidden)nav(this.panel,s);
  if(s.rx||s.ry||s.rt||s.lt){
   this.yaw-=s.rx*s.dt*2.85;
   this.pitch=clamp(this.pitch+s.ry*s.dt*1.96,-1.34,1.52);
   this.range=clamp(this.range*Math.exp((s.lt-s.rt)*s.dt*1.52),.75,45);
   this.sync();this.dirty=true;
  }
 }
 toggle(){this.panel.hidden=!this.panel.hidden;this.hud.input.canvas.focus({preventScroll:true})}
 key(key:string){
  const r=this.replay;
  if(key==='KeyC'){this.poseAngle();return}
  if(key==='KeyT'){this.review();return}
  if(r.enabled){
   if(key==='Space'){r.play();this.readout();return}
   if(key==='Comma'||key==='Period'){
    r.seek(Math.round(r.cursor)+(key==='Comma'?-1:1));this.readout();return;
   }
   if(key==='BracketLeft'||key==='BracketRight'){r.jump(key==='BracketLeft'?-1:1);this.readout();return}
  }
  switch(key){
   case 'KeyO':case 'Escape':this.exit();return;
   case 'KeyR':this.open();return;
   case 'KeyB':this.toggle();return;
   case 'Enter':this.capture();return;
   case 'ArrowUp':this.pitch=clamp(this.pitch+.055,-1.34,1.52);break;
   case 'ArrowDown':this.pitch=clamp(this.pitch-.055,-1.34,1.52);break;
   case 'ArrowRight':this.yaw+=.10;break;
   case 'ArrowLeft':this.yaw-=.10;break;
  }
  this.dirty=true;
 }
 view(k:Kernel,aspect:number,day:number,rain:number,p=k.rider){
  const cos=Math.cos(this.yaw),sin=Math.sin(this.yaw);
  const arm=this.range*Math.cos(this.pitch);
  const x=p[R.x]+p[R.recoil_x]-sin*arm+cos*this.pan,z=p[R.z]+p[R.recoil_z]+cos*arm+sin*this.pan;
  const y=p[R.y]+p[R.recoil_y]+this.lift+this.range*Math.sin(this.pitch);
  const v=k.frame(x,y,z,this.yaw,this.pitch,aspect,this.fov*Math.PI/180,Math.max(27,this.range*2));
  v[40]=[day,0,.6,.48,1][this.weather];v[41]=[rain,0,0,1,0][this.weather];v[42]=v[43]=0;
  return v;
 }
 capture(){this.replay.playing=false;this.readout();this.dirty=this.snap=true}
 rendered(){
  this.dirty=false;
  if(!this.snap)return;
  this.snap=false;
  const canvas=this.hud.input.canvas;
  const show=(text:string)=>{const msg=this.panel.querySelector('[role=status]');if(msg)msg.textContent=text};
  show('Printing…');
  canvas.toBlob(blob=>{
   if(!blob){show('Could not save this frame.');return}
   const uri=URL.createObjectURL(blob);
   const a=document.createElement('a');a.href=uri;a.download='prism-bay-'+Date.now()+'.png';a.click();
   show('Saved  /  '+canvas.width+' × '+canvas.height);
   setTimeout(()=>URL.revokeObjectURL(uri),6000);
  },'image/png');
 }
}

