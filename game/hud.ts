import {campaign} from '../worlds/courses';
import {districts,tracks} from '../website/lib/catalog';
import {angle,clamp,screen} from './camera';
import {R,C} from './schema';
import {modes,tricks,number} from './tricks';
import {label,shortTime} from './share';
import {asset} from './kernel';
import type {Input} from './input';
import type {Atlas} from './map';
import type {Markers} from './marks';
import type {Radio} from './audio';
const icons={
 pause:'M8 5v14m8-14v14', sound:'M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12',
 mute:'M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5', close:'M5 5l14 14M5 19L19 5',
 play:'M6 4l13 8-13 8z', help:'M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',
 next:'M4 5l11 7-11 7ZM19 5v14',back:'M20 5 9 12l11 7ZM5 5v14',
 flag:'M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0',
};
export const icon=(name:keyof typeof icons)=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
export const portrait=(i:number)=>asset('../art/skater-'+i+'.webp');
const bar=(el:HTMLElement,value:number)=>el.style.transform='scaleX('+clamp(value,0,1)+')';
function set(el:HTMLElement,s:string){if(el.textContent!==s)el.textContent=s}
const actions=[['help','Controls','KeyH'],['sound','Toggle sound','KeyN'],['full','Fullscreen','F11'],['pause','Pause','Escape']] as const;
export class HUD{
 readonly el:HTMLElement;readonly dialog:HTMLElement;
 fields:Record<string,HTMLElement>={};
 timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;
 lastSerial=0;lastBank=0;lastFail=0;state='';zone=-1;
 hide=false;profile=false;touch=false;
 constructor(readonly host:HTMLElement,readonly input:Input,readonly radio:Radio,readonly hints:Markers,readonly atlas:Atlas){
  host.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${actions.map(([symbol,name,key])=>`<button title="${name}" aria-label="${name}" id="btn-${symbol}" data-cmd="${key}">${icon(symbol)}</button>`).join('')}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b></button>
   <div id="pulse" hidden><span></span>★</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>▲</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick"><b></b></div>
    <div class="touch-actions">${[['KeyQ','Slide'],['KeyF','Manual'],['ShiftLeft','Boost'],['KeyX','Spin'],['KeyC','Flip'],['KeyZ','Grab'],['KeyV','Pro'],['Space','Jump']].map(([code,title])=>`<button data-touch="${code}">${title}</button>`).join('')}</div>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`;
  this.el=host.querySelector('#hud')!;
  this.dialog=host.querySelector('#pause')!;
  for(const el of this.el.querySelectorAll<HTMLElement>('[id]'))this.fields[el.id]=el;
  this.el.onclick=e=>{const key=(e.target as Element).closest<HTMLElement>('[data-cmd]')?.dataset.cmd;if(key){input.unlock();input.command(key)}};
  this.el.querySelectorAll<HTMLElement>('[data-touch]').forEach(b=>input.touchButton(b,b.dataset.touch!));
  input.joystick(this.fields.stick);
  radio.song=n=>this.record(n);
  hints.notify=s=>this.notice(s);
  this.settings();
 }
 settings(){
  const player=this.hints.run.player,s=player.settings;
  this.touch=s.touch||matchMedia('(pointer:coarse)').matches;
  this.el.classList.toggle('touch',this.touch);
  this.fields.pad.hidden=!this.touch;
  (this.fields.avatar as HTMLImageElement).src=portrait(player.active);
  this.host.classList.toggle('contrast',s.contrast);
  this.host.classList.toggle('reduce',s.reduced);
  this.fields['btn-sound'].innerHTML=icon(this.radio.muted?'mute':'sound');
 }
 record(i:number){
  const el=this.fields['on-air'];
  el.hidden=false;this.musicTimer=3.72;
  el.querySelector('img')!.src=asset('../art/'+tracks[i].art);el.querySelector('strong')!.textContent=tracks[i].title;
 }
 notice(s:string,duration=3){
  set(this.fields.notice,s);this.timer=duration;this.fields.notice.hidden=false;
 }
 pop(s:string,lost=false){
  const el=this.fields.combo;
  el.hidden=false;el.className=lost?'lost':'';
  set(el,s);this.hitTimer=1.05;
  el.getAnimations().forEach(a=>{a.currentTime=0;a.play()});
 }
 onZone(n:number,initial=false){
  set(this.fields.district,districts[n].name);this.zone=n;
  if(!initial)this.notice('Now skating  /  '+districts[n].name,2.45);
 }
 guide(p:Float32Array){
  const run=this.hints.run,gp=this.input.gamepad,a=run.event;
  if(this.hints.near>=0)return gp?'D-pad up   Remix wall':this.touch?'Tap Remix to paint the wall':'<kbd>E</kbd> Remix wall '+label(this.hints.near+1);
  if(this.hints.tracing)return '<kbd>P</kbd> Drop gate   •   <kbd>U</kbd> Edit route';
  if(!run.player.settings.hints||this.touch)return '';
  if(p[R.mode]===6)return gp?'A   Pull up':'<kbd>Space</kbd> Pull up';
  if(run.pending)return gp?'Left stick up starts the clock':'<kbd>W</kbd> Push off to start the clock';
  if(run.guide&&run.approach()&&(p[R.speed]<2||run.state[C.elapsed]-run.state[C.last_touch]<6))return run.guide.note;
  if(a?.kind===8)return gp?'Jump on the pulse with A':'<kbd>Space</kbd> Jump on the pulse';
  if(a?.goal===3)return gp?'Left trigger   Manual':'Hold <kbd>F</kbd> to manual  •  <kbd>A</kbd> <kbd>D</kbd> Balance';
  if(a?.goal===7)return gp?'Right trigger   Boost':'Build Flow, then hold <kbd>Shift</kbd> to boost';
  if(a?.goal===2||a?.goal===14)return gp?'Land on a rail to grind':'Land on a rail  •  Hold <kbd>G</kbd> for extra assist';
  if(a?.goal===5)return '<kbd>Q</kbd> Hold to slide';
  if((p[R.mode]===2||p[R.mode]===3)&&this.hintTime<75)return gp?'A   Jump away    X   Trick':'<kbd>Space</kbd> Jump off   <kbd>J</kbd> Trick';
  if(gp)return this.hintTime<17?'Left stick   Skate     A   Jump     X Y B RB   Tricks':'';
  if(a&&this.hintTime>4)return '';
  if(p[R.speed]<.5&&this.hintTime<45)return '<kbd>WASD</kbd> Skate   <kbd>Space</kbd> Jump   <kbd>H</kbd> Controls';
  if(this.hintTime<10)return '<kbd>Space</kbd> Jump twice   <kbd>J</kbd> Grab   <kbd>K</kbd> Spin';
  if(this.hintTime<18)return '<kbd>L</kbd> Flip   <kbd>I</kbd> Special   <kbd>Shift</kbd> Boost';
  if(this.hintTime<26)return '<kbd>M</kbd> Map   <kbd>R</kbd> Reset   <kbd>Esc</kbd> Menu';
  return '';
 }
 draw(p:Float32Array,view:Float32Array,dt:number,fps:number,device:string,count:number){
  this.el.hidden=this.hide;
  if(this.hide)return;
  const f=this.fields,n=this.hints,run=n.run,radio=this.radio,player=run.player;
  const a=run.event,hot=p[R.high_flow]>0,c=run.state;
  this.hintTime+=p[R.distance]>.5?dt:0;
  this.timer-=dt;this.mapWait-=dt;this.musicTimer-=dt;this.hitTimer-=dt;
  f['on-air'].hidden=this.musicTimer<=0||this.touch||!!a;
  f['touch-e'].hidden=n.near<0;f['touch-p'].hidden=!n.tracing;
  f.notice.hidden=this.timer<=0;f.combo.hidden=this.hitTimer<=0;
  if(p[R.serial]>this.lastSerial&&p[R.last]!==58&&p[R.last]!==39&&p[R.award]>70)this.pop(tricks[p[R.last]]+'!');
  if(p[R.combo_count]>this.lastBank)this.pop('+'+number(p[R.banked])+' banked');
  if(p[R.fail_count]>this.lastFail)this.pop('Rough landing',true);
  this.lastSerial=p[R.serial];this.lastBank=p[R.combo_count];this.lastFail=p[R.fail_count];
  bar(f.tank,p[R.flow]*.01);
  set(f.drive,hot?'On fire':'Flow');f.tank.classList.toggle('full',hot);
  set(f.percent,Math.floor(p[R.flow])+'%');
  set(f.score,number(p[R.bank]));
  set(f.speed,String(Math.round(p[R.speed]*3.6)));
  set(f.style,p[R.boosted]?'Boost':modes[p[R.mode]]);
  f.chain.hidden=p[R.combo]<=0;
  if(!f.chain.hidden){
   set(f.pot,number(p[R.combo]));set(f.multi,'×'+p[R.multiplier].toFixed(2));
   set(f.move,tricks[p[R.last]]+'  +'+number(p[R.award]));bar(f.timer,p[R.expiry]/(2.25*p[R.tolerance]))
  }
  f.balance.hidden=![2,4].includes(p[R.mode])||player.settings.autoBalance;
  if(!f.balance.hidden)f.balance.querySelector('i')!.style.left=clamp(50+p[R.balance]/p[R.tolerance]*50,1,99)+'%';
  if(this.mapWait<0){
   this.atlas.draw(f.radar as HTMLCanvasElement,p,55,view[36],-1,n.pin);
   f.compass.style.transform='rotate('+-view[36]+'rad) translateY(-415%) rotate('+view[36]+'rad)';
   this.mapWait=.08;
  }
  const next=campaign[player.stage];
  if(a){
   set(f.task,shortTime(c[C.limit]-c[C.elapsed])+(run.pending?'  /  Ready':''));
   set(f.mission,a.title);set(f['job-info'],run.describe());
   f.job.classList.toggle('urgent',c[C.limit]-c[C.elapsed]<10);
  }else{
   set(f.task,n.tracing?'Recording':next?'Story  '+label(player.stage+1)+' / 52':'Afterparty');
   set(f.mission,n.tracing?(n.draft.length-1)+' gates':next?.title||'Free roam');
   set(f['job-info'],n.tracing?'Edit route   ↗':this.touch?'Open   ↗':this.input.gamepad?'Menu   •   Jobs':'Enter   ↗');
   f.job.classList.remove('urgent');
  }
  f.pulse.hidden=a?.kind!==8;
  if(!f.pulse.hidden){
   const phase=c[C.elapsed]*c[C.rhythm]/60%1;
   f.pulse.querySelector('span')!.style.transform='scale('+(2.1-phase*1.1)+')';
   f.pulse.classList.toggle('lit',phase>.78||phase<.22);
  }
  const via=run.approach();
  const goal=via||n.target;
  f.arrow.classList.toggle('via',!!via);
  f.arrow.hidden=!goal;
  if(goal){
   const [x,y,z]=goal;
   const delta=angle(Math.atan2(x-p[R.x],p[R.z]-z)-view[36]);
   const distance=Math.hypot(x-p[R.x],z-p[R.z]);
   const floor=y===-1?(z< -475&&z> -675&&x> -110&&x<110?16:0):y;
   const loc=screen(view,x,floor+3.55,z);
   const on=loc.w>0&&loc.x>.17&&loc.x<.81&&loc.y>.14&&loc.y<.79;
   f.arrow.style.left=(on?loc.x:clamp(.5+delta*.31,.12,.88))*100+'%';
   f.arrow.style.top=(on?Math.max(.13,loc.y-.045):.29)*100+'%';
   f.arrow.querySelector('b')!.style.transform='rotate('+(on?Math.PI:delta)+'rad)';
   set(f.arrow.querySelector('span')!, (via?'Via  ':'')+Math.round(distance)+' m'+(y>=0&&y>p[R.y]+3?' ↑':''));
  }
  const hint=this.guide(p);
  if(hint!==this.state){f.hint.innerHTML=hint;this.state=hint}
  f.hint.hidden=!hint;
  f.stats.hidden=!this.profile;
  if(this.profile)set(f.stats,`${device}  /  ${fps} fps • ${count} instances • ${this.atlas.city.zones.size} districts\nx ${p[R.x].toFixed(2)} y ${p[R.y].toFixed(2)} z ${p[R.z].toFixed(2)}  θ ${p[R.yaw].toFixed(2)} • ${run.k.count} shapes\nvy ${p[R.vy].toFixed(1)} • phase ${p[R.mode]} • coyote ${p[R.coyote].toFixed(2)} • chain ${p[R.chain]}`);
 }
}

