import {bindings} from './bindings';
import {touchSlots,type TouchMove} from './layout';

const name=(id:TouchMove)=>bindings[id].touch;
export function swapTouch(order:readonly TouchMove[],from:number,to:number){
 const changed=order.slice();
 if(order[from]&&order[to])[changed[to],changed[from]]=[order[from],order[to]];
 return changed;
}
export function touchPage(){
 return `<div class="thumb-page">
  <div class="thumb-mat"><div class="thumb-keys" role="group" aria-label="Touch actions">
   ${touchSlots.map((_,i)=>`<button data-act="cell-${i}" data-cell="${i}" aria-pressed="false"></button>`).join('')}
  </div></div>
  <div class="thumb-settings">
   <h2>Touch layout</h2>
   <p class="swap-tip" role="status" aria-live="polite"></p>
   <p>Drag a button onto another, or select two to swap. The center button has the largest target. Keep a favorite trick beside Jump to slide between them.</p>
   <div class="row"><button data-act="undoorder" disabled>Undo</button><button data-act="stockorder">Reset grid</button></div>
   <button data-act="touchback" class="main-action">Done</button>
  </div>
 </div>`;
}

export class TouchGrid {
 private buttons:HTMLButtonElement[];
 private status:HTMLElement;
 private selected=-1;
 private history:TouchMove[][]=[];
 private order:TouchMove[];
 private undo:HTMLButtonElement;
 private reset:HTMLButtonElement;
 constructor(root:HTMLElement,initial:readonly TouchMove[],private commit:(order:TouchMove[])=>void){
  this.order=initial.slice();
  this.buttons=Array.from(root.querySelectorAll('[data-cell]'));
  this.status=root.querySelector('.swap-tip')!;
  this.undo=root.querySelector('[data-act=undoorder]')!;
  this.reset=root.querySelector('[data-act=stockorder]')!;
  this.paint();
  this.drag();
 }
 private paint(note=''){
  this.buttons.forEach((el,i)=>{
   const id=this.order[i];
   el.textContent=name(id);
   el.dataset.choice=id;
   el.setAttribute('aria-pressed',String(this.selected===i));
   el.setAttribute('aria-label',bindings[id].title+', row '+(1+Math.floor(i/3))+', column '+(i%3+1));
  });
  this.undo.disabled=!this.history.length;
  this.reset.disabled=this.order.every((id,i)=>touchSlots[i]===id);
  this.status.textContent=note||'Center   /   '+name(this.order[4]);
 }
 private save(order:TouchMove[],note:string,remember=true){
  if(remember){
   if(this.history.length>=24)this.history.shift();
   this.history.push(this.order);
  }
  this.order=order;
  this.selected=-1;
  this.commit(order.slice());
  this.paint(note);
 }
 private swap(from:number,to:number){
  this.save(swapTouch(this.order,from,to),name(this.order[from])+' ↔ '+name(this.order[to]));
 }
 act(action:string,index:number){
  if(action==='cell'&&this.order[index]){
   if(this.selected===index){this.selected=-1;this.paint()}
   else if(this.selected<0){this.selected=index;this.paint(name(this.order[index])+'   /   Pick a new spot')}
   else this.swap(this.selected,index);
  }else if(action==='stockorder')this.save(touchSlots.slice(),'Original touch layout');
  else if(action==='undoorder'&&this.history.length)this.save(this.history.pop()!,'Swap undone',false);
 }
 private drag(){
  // Single taps, keyboard activation and controller A all use the menu's
  // click path. Only a deliberate drag handles pointerup itself.
  let pointer=-1,x=0,y=0,moving=false,cancelClick=false,over=-1;
  const clear=()=>{
   this.buttons.forEach(el=>el.classList.remove('carrying','receiving'));
   pointer=-1;moving=false;over=-1;
  };
  const cellAt=(e:PointerEvent)=>{
   const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLButtonElement>('[data-cell]');
   return dest?this.buttons.indexOf(dest):-1;
  };
  this.buttons.forEach((el,i)=>{
   el.onpointerdown=e=>{
    if(pointer!==-1||e.button!==0)return;
    cancelClick=false;pointer=e.pointerId;x=e.clientX;y=e.clientY;
    el.setPointerCapture(pointer);
   };
   el.onpointermove=e=>{
    if(e.pointerId!==pointer)return;
    if(!moving&&Math.hypot(e.clientX-x,e.clientY-y)<7)return;
    moving=true;el.classList.add('carrying');
    const to=cellAt(e);
    if(to===over)return;
    this.buttons[over]?.classList.remove('receiving');
    over=to;
    if(i!==to)this.buttons[to]?.classList.add('receiving');
   };
   el.onpointerup=e=>{
    if(e.pointerId!==pointer)return;
    if(moving){
     cancelClick=true;
     const to=cellAt(e);
     if(to>=0&&to!==i)this.swap(i,to);
    }
    clear();
   };
   el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId===pointer)clear()};
   el.onclick=e=>{if(e.detail>0&&cancelClick){cancelClick=false;e.stopPropagation()}};
  });
 }
}
