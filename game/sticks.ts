import {Button,glyph,type PadReader} from './bindings';
import {b,heads,select,slider} from './book';
import type {Settings} from './save';

// Sample both centers independently. Adapt to ordinary drift, leave room
// for noise and reject a tilted stick or a handoff during the reading.
export type Centers=[number,number];
export class RestReading {
 private elapsed=0;
 private count=0;
 private peak:Centers=[0,0];
 private origin?:Float32Array;
 constructor(private index:number){}
 add(id:number,raw:Float32Array,dt:number):Centers|'moved'|'disconnected'|undefined{
  if(id!==this.index||id<0)return 'disconnected';
  this.elapsed+=Math.max(0,Math.min(.1,dt));
  if(this.elapsed<.45)return;
  this.origin??=raw.slice();
  for(let i=0;i<2;i++){
   const a=2*i,b=a+1;
   const tilt=Math.hypot(raw[a],raw[b]);
   if(tilt>.35||Math.hypot(raw[a]-this.origin[a],raw[b]-this.origin[b])>.105)return 'moved';
   this.peak[i]=Math.max(tilt,this.peak[i]);
  }
  this.count++;
  if(this.count<10||this.elapsed<1.6)return;
  const percent=(value:number)=>Math.max(6,Math.ceil(value*100-1e-5)+3);
  return [percent(this.peak[0]),percent(this.peak[1])];
 }
 get progress(){return Math.min(1,this.elapsed/1.6,this.count/10+.27)}
}

export function stickPage(s:Settings){
 const dial=(i:number,name:string,zone:'deadzone'|'viewDeadzone')=>`<article>
   <header>${glyph(i?Button.RS:Button.LS)} ${name} <strong data-level>0%</strong></header>
   <div class="stick-readout">
    <div class="stick-disc" aria-hidden="true">
     <i class="stick-rest"></i><i class="stick-raw"></i><i class="stick-output"></i>
    </div>
    <div class="stick-numbers"><span>Input</span><b>0%</b><span>Output</span><b>0%</b>
     <div>${glyph(i?Button.RT:Button.LT)}<i><span></span></i><b>0%</b></div>
    </div>
   </div>
   ${slider(s,name+' dead zone (%)',zone,4,38)}
  </article>`;
 return heads('Test sticks','Move both sticks freely. Use the D-pad for menus.')+`
  <div class="stick-test">
   <div class="stick-pair">${dial(0,'Steering','deadzone')}${dial(1,'Camera','viewDeadzone')}</div>
   <div class="stick-options">
    ${select('Stick response',['Standard','Direct','Fine control'],s.response,'set-response')}
    <p data-curve></p>
   </div>
   <div class="rest-scan">
    <span class="rest-signal"></span>
    <p role="status"></p><progress hidden max="1" value="0" aria-label="Measuring neutral position"></progress>
   </div>
   <div class="row">
    ${b('measure','Measure rest','main-action')}
    <button class="main-action" data-act="accept" hidden>Apply</button>
    ${b('stocksticks','Reset sticks')} ${b('stickback','Back')}
   </div>
   <p class="stick-tip">The white ring shows the physical stick. The yellow dot shows the response before Straight pushes. Motion inside the turquoise circle is ignored.</p>
  </div>`;
}

function meter(el:HTMLElement){
 const find=(q:string)=>el.querySelector<HTMLElement>(q)!;
 const raw=find('.stick-raw'),dot=find('.stick-output'),dead=find('.stick-rest');
 const [input,output,trigger]=el.querySelectorAll<HTMLElement>('.stick-numbers b');
 const fill=find('.stick-numbers div i span'),level=find('[data-level]');
 const text=(el:HTMLElement,value:string)=>{if(el.textContent!==value)el.textContent=value};
 const move=(el:HTMLElement,x:number,y:number)=>{
  const r=Math.max(1,Math.hypot(x,y));
  const left=+(50+49*x/r).toFixed(2)+'%',top=+(50+49*y/r).toFixed(2)+'%';
  if(el.style.left!==left)el.style.left=left;
  if(el.style.top!==top)el.style.top=top;
 };
 const pct=(x:number)=>Math.round(Math.min(1,x)*100)+'%';
 return (ax:number,ay:number,x:number,y:number,lt:number,zone:number)=>{
  move(raw,ax,ay);move(dot,x,y);
  const size=pct(zone);
  if(dead.style.width!==size)dead.style.width=size;
  const out=pct(Math.hypot(x,y));
  text(input,pct(Math.hypot(ax,ay)));text(output,out);text(level,'X '+Math.round(x*100)+'   Y '+Math.round(-y*100));
  text(trigger,pct(lt));
  if(fill.style.width!==pct(lt))fill.style.width=pct(lt);
 };
}

export class StickTest {
 private dials;
 private status;
 private progress;
 private signal;
 private curve;
 private accept;
 private reading?:RestReading;
 private pending?:Centers;
 private last=-2;
 constructor(private el:HTMLElement,private reader:PadReader,private settings:Settings,private save:()=>void){
  this.dials=Array.from(el.querySelectorAll('article'),meter);
  this.status=el.querySelector<HTMLElement>('[role=status]')!;
  this.progress=el.querySelector('progress')!;
  this.signal=el.querySelector<HTMLElement>('.rest-signal')!;
  this.curve=el.querySelector<HTMLElement>('[data-curve]')!;
  this.accept=el.querySelector<HTMLButtonElement>('[data-act=accept]')!;
  this.refresh();
 }
 private message(text:string){
  this.status.textContent=text;
  this.progress.hidden=!this.reading;
  this.accept.hidden=!this.pending;
 }
 private clear(){
  this.reading=undefined;this.pending=undefined;
 }
 private apply(d:Centers){
  this.settings.deadzone=d[0];this.settings.viewDeadzone=d[1];this.save();
  for(const k of ['deadzone','viewDeadzone'] as const){
   const input=this.el.querySelector<HTMLInputElement>('[data-set='+k+']')!;
   input.value=String(this.settings[k]);input.nextElementSibling!.textContent=input.value;
  }
  this.el.querySelector<HTMLSelectElement>('[data-select=set-response]')!.value=String(this.settings.response);
  this.clear();
 }
 action(cmd:string){
  if(cmd==='measure'){
   this.clear();
   if(!this.reader.active){this.message('Connect a controller and press a button first.');return}
   this.reading=new RestReading(this.reader.value.id);
   this.progress.value=0;this.message('Let go of both sticks and keep them still…');
  }
  if(cmd==='accept'&&this.pending&&this.reader.value.id===this.last){
   this.apply(this.pending);
   this.message('Dead zones saved. Move both sticks to test them.');
   this.el.querySelector<HTMLElement>('[data-act=measure]')!.focus();
  }
  if(cmd==='stocksticks'){
   this.settings.response=0;this.apply([15,15]);this.message('Standard response and both 15% dead zones restored.');
  }
 }
 refresh(){
  const {raw:a,value:s}=this.reader;
  if(s.id!==this.last){
   this.clear();this.last=s.id;
   this.signal.classList.toggle('on',s.id>=0);
   this.signal.textContent=s.id<0?'Waiting':'Pad '+(s.id+1);
   this.message(s.id<0?'Connect a controller and press a button.':'If either stick drifts, measure it at rest.');
  }
  const descriptions=['A gentle center and quick full turns.','A straight response from center to edge.','Smaller corrections near the center. Full reach at the edge.'];
  const line=descriptions[this.settings.response];
  if(this.curve.textContent!==line)this.curve.textContent=line;
  this.dials[0](a[0],a[1],s.x,s.y,s.lt,this.settings.deadzone*.01);
  this.dials[1](a[2],a[3],s.rx,s.ry,s.rt,this.settings.viewDeadzone*.01);
  if(!this.reading)return;
  const result=this.reading.add(s.id,a,s.dt);
  this.progress.value=this.reading.progress;
  if(result===undefined)return;
  this.reading=undefined;
  if(typeof result==='string'){this.message('Stick moved too far. Let go and try again.');return}
  this.pending=result;
  this.accept.textContent='Apply '+result[0]+'% / '+result[1]+'%';
  this.message('Suggested dead zones   /   Steering '+result[0]+'%   •   Camera '+result[1]+'%');
  if(document.activeElement===this.el.querySelector('[data-act=measure]'))this.accept.focus();
 }
}
