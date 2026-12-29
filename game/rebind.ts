import {Button,button,glyph,type PadState} from './bindings';
import {heads,b} from './book';
import {moves,steer,moveName,layoutDefaults,type Move,type LayoutData,type Layout} from './layout';
import type {Input} from './input';

export function controlPage(layout:Layout){
 const rows=(ids:Move[])=>ids.map(id=>{
  const name=moveName(id);
  const key=`<button data-act="key-${id}" aria-label="${name} keyboard">${layout.key(id)}</button>`;
  let pad:string;
  if(id in steer){
   pad=glyph(Button.LS)+' '+steer[id as keyof typeof steer].axis;
  }else{
   const role=id as Exclude<Move,keyof typeof steer>;
   const icon=glyph(layout.pad(role));
   pad=id==='map'||id==='remix'?icon:`<button data-act="pad-${id}" aria-label="${name} controller">${icon}</button>`;
  }
  return `<div class="bind-row"><strong>${name}</strong>${key}<div>${pad}</div></div>`;
 }).join('');
 const column=(label:string,items:Move[])=>`<section><div class="bind-head"><h3>${label}</h3><span>Key</span><span>Xbox</span></div>${rows(items)}</section>`;
 return heads('Remap controls','Changes save on this device')+`
 <div class="bind-info"><p id="bind-status" role="status">Pick a key or an Xbox button, then press its replacement. Occupied slots swap.</p>
 <button data-act="cancelbind" hidden>Cancel</button></div>
 <div class="columns bind-grid">
 ${column('Skating',['push','brake','left','right','jump','boost','slide','manual'])}
 ${column('Style & city',['grab','spin','flip','special','grind','reset','remix','map'])}
 </div><p>Arrow keys, stick directions and menu shortcuts stay the same. Reserved buttons have no box.</p>
 <div class="row bind-actions">${b('bound','Done','main-action')}${b('unbind','Reset keys & pad')}${b('touchgrid','Touch layout ↗')}</div>`;
}

export class Capture {
 pending?:{kind:string,id:Move};
 constructor(private box:HTMLElement,private input:Input,private save:(layout:LayoutData)=>void){}
 private status(message:string){
  const el=this.box.querySelector('#bind-status');
  if(el)el.textContent=message;
 }
 cancel(message='Assignment canceled.'){
  if(!this.pending)return;
  this.pending=undefined;
  this.input.captureKey=undefined;
  this.box.querySelector('.listening')?.classList.remove('listening');
  const button=this.box.querySelector<HTMLElement>('[data-act=cancelbind]');
  if(button)button.hidden=true;
  this.status(message);
 }
 private set(value:string|Button){
  const target=this.pending;
  if(!target)return;
  const layout=this.input.layout.assign(target.id,value);
  if(!layout){
   this.status(target.kind==='key'?'Reserved key. Try another key or press Esc to cancel.':
    'Pick A, B, X, Y, a shoulder button, a trigger or a stick click. Menu cancels.');
   return;
  }
  this.cancel();
  this.save(layout);
  this.status(moveName(target.id)+' saved.');
 }
 action(cmd:string,arg:string){
  this.cancel();
  if(cmd==='unbind'){
   const touch=this.input.layout.data.touch;
   this.save(touch?{...layoutDefaults(),touch}:layoutDefaults());
   this.status('Original keyboard and Xbox controls restored.');
  }
  if(cmd!=='key'&&cmd!=='pad')return;
  const id=moves.find(m=>m===arg);
  if(!id)return;
  this.pending={kind:cmd,id};
  this.box.querySelector('[data-act="'+cmd+'-'+id+'"]')?.classList.add('listening');
  this.box.querySelector<HTMLElement>('[data-act=cancelbind]')!.hidden=false;
  this.status(moveName(id)+' · '+(cmd==='pad'?'Press an Xbox button. Menu cancels.':'Press a key. Esc cancels.'));
  this.input.captureKey=code=>{
   if(code==='Escape')this.cancel();
   else if(cmd==='key')this.set(code);
  };
 }
 poll(s:PadState){
  if(!this.pending)return false;
  if(button(s.edge,Button.Menu)||button(s.edge,Button.View)||this.pending.kind==='key'&&button(s.edge,Button.B))this.cancel();
  else if(this.pending.kind==='pad'){
   for(let i=0;i<16;i++)if(button(s.edge,i)){this.set(i);break}
  }
  return true;
 }
}
