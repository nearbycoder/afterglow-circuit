import {b,select} from './book';
import type {HUD} from './hud';
import {moveId,moveDetail,families,symbols,directions,commandFor} from './moves';
import {Reel} from './reel';
import type {Queue} from './mesh';
import {bindings} from './bindings';
import {drills} from '../worlds/lessons';

export class TrickBook {
 readonly reel:Reel;
 id=1;
 private slider?:HTMLInputElement;
 private play?:HTMLButtonElement;
 private cue?:HTMLElement;
 constructor(private hud:HUD){this.reel=new Reel(hud.hints.run.k)}
 get activity(){return drills.find(a=>a.drill===this.id)!}
 set(id:number,entering=false){
  if(entering)this.reel.playing=!this.hud.hints.run.player.settings.reduced;
  this.id=id;this.reel.load(id);
 }
 page(){
  const run=this.hud.hints.run,player=run.player,stamps=player.data.stamps;
  const {id,group,row,name}=moveDetail(this.id);
  const slow=this.reel.rate;
  const options=families.map((key,i)=>`<button data-act="move-${moveId(i,row)}" aria-pressed="${group===i}">${bindings[key].title}</button>`).join('');
  const moves=symbols.map((symbol,i)=>{
   const other=moveId(group,i),earned=stamps.includes(other),label=moveDetail(other).name;
   return `<button data-act="pick-${other}" aria-pressed="${row===i}" aria-label="${label}, ${directions[i]}${earned?', stamped':''}">
    <span class="${i>=8||i===7?'contact':'axis'}">${symbol}</span>${label}<i>${earned?'✓':''}</i></button>`;
  }).join('');
  return `<div class="trick-page">
   <div class="reel-stage">
    <div id="model" role="group" tabindex="0" aria-label="3D trick preview. Drag or use arrow keys to turn."></div>
    <div class="reel-controls">
     ${b('playback',this.reel.playing?'Pause':'Play')}
     <input type="range" min="0" max="1000" value="${Math.round(this.reel.fraction*1000)}" step="5" aria-label="Move timeline" id="reel-track">
     ${b('rate',slow+'×')}
    </div>
   </div>
   <div class="trick-list">
    <div class="trick-counter"><span>Trick book</span><b>${stamps.length} / 40 stamped</b></div>
    <div class="families">${options}</div>
    <div class="variations">${moves}</div>
    <div class="trick-detail">
     <h2>${name}</h2><div id="move-cue"></div>
     <p>${row>=8?row===8?'Tap during a grind. Hold the rail through the pose.':'Tap during a wall ride. Stay on through the pose.':
       'Tap on the ground or in the air. Land on both skates.'}${row===7?' Either lower diagonal works.':''}</p>
    </div>
    <div class="drill-bar">${select('Practice speed',['Full','75%','50%'],player.settings.lessonSpeed,'set-lessonSpeed')}
     ${b('try',run.event||this.hud.hints.tracing?'Switch to practice ↗':'Practice ↗','main-action')}${b('return','Back')}</div>
   </div>
  </div>`;
 }
 attach(panel:HTMLElement){
  this.slider=panel.querySelector<HTMLInputElement>('#reel-track')!;
  this.play=panel.querySelector<HTMLButtonElement>('[data-act=playback]')!;
  this.cue=panel.querySelector('#move-cue')!;
  this.slider.oninput=()=>{
   this.reel.seek(Number(this.slider!.value)/1000);this.toggle(false);
  };
  this.prompt();
 }
 detach(){this.slider=this.play=this.cue=undefined}
 prompt(){
  if(!this.cue)return;
  const input=this.hud.input;
  const {row}=moveDetail(this.id);
  this.cue.innerHTML=(row===8?'Rail + ':row===9?'Wall + ':'')+commandFor(this.id,input.device,input.layout);
 }
 toggle(on=!this.reel.playing){
  this.reel.playing=on;
  if(this.play)this.play.textContent=on?'Pause':'Play';
 }
 speed(){
  const r=this.reel;
  r.rate=r.rate===1?.25:r.rate===.5?1:.5;
  return r.rate+'×';
 }
 render(q:Queue,aspect:number,now:number,angle:number,elevation:number){
  this.reel.advance(now);
  if(this.reel.playing&&this.slider)this.slider.value=String(Math.round(this.reel.fraction*1000));
  return this.reel.draw(q,aspect,angle,elevation);
 }
}
