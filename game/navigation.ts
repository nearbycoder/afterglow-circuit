import {Button,button,type PadState} from './bindings';

const interactive='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';
export function choices(root:HTMLElement) {
 return [...root.querySelectorAll<HTMLElement>(interactive)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest('[hidden]'));
}
export function aim(el?:HTMLElement|null){
 if(!el)return;
 el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',inline:'nearest'});
}
export function focusFirst(root:HTMLElement){
 const items=choices(root);
 const prime=items.find(b=>b.classList.contains('main-action'))??items.find(b=>b.getAttribute('aria-pressed')==='true')??items[0];
 aim(prime);
}
export function change(input:HTMLElement,dir:number){
 if(input instanceof HTMLSelectElement){
  if(!input.options.length)return true;
  input.selectedIndex=(input.selectedIndex+dir+input.length)%input.length;
  input.dispatchEvent(new Event('change',{bubbles:true}));
  return true;
 }
 if(input instanceof HTMLInputElement&&(input.type==='range'||input.type==='number')){
  try{dir>0?input.stepUp():input.stepDown()}catch{return true}
  input.dispatchEvent(new Event('input',{bubbles:true}));
  return true;
 }
 return false;
}
// Resolve neighbours from their actual positions. Dimensions can change
// mid-session with fullscreen, a rotated phone, or an opened detail panel.
export function moveFocus(root:HTMLElement,dx:number,dy:number){
 const items=choices(root);
 const from=document.activeElement as HTMLElement;
 if(!items.includes(from)){focusFirst(root);return}
 if(dx&&change(from,dx))return;
 const a=from.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;
 let best=Infinity,next:HTMLElement|undefined;
 for(const el of items){
  if(el===from)continue;
  const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
  const depth=(x-ax)*dx+(y-ay)*dy;
  if(depth<3)continue;
  const lateral=dx?Math.abs(y-ay):Math.abs(x-ax);
  const gap=dx?Math.max(a.top-b.bottom,b.top-a.bottom,0):Math.max(a.left-b.right,b.left-a.right,0);
  const overlap=gap===0;
  const score=depth+.28*lateral+gap*(2.7+Math.min(1.7,gap/depth))+(overlap?0:36);
  if(score<best){best=score;next=el}
 }
 if(next)aim(next);
}
export function activate(root:HTMLElement){
 const selected=document.activeElement as HTMLElement;
 if(!root.contains(selected)){focusFirst(root);return}
 if(selected instanceof HTMLSelectElement){change(selected,1);return}
 selected.click();
}
export function nav(root:HTMLElement,s:PadState){
 if(s.dx||s.dy)moveFocus(root,s.dx,s.dy);
 if(button(s.edge,Button.A))activate(root);
}

export function scroll(root:HTMLElement,v:number,dt:number){
 if(!v)return;
 root.scrollTop+=v*dt*Math.max(580,root.clientHeight*1.72);
}
export function pointCursor(canvas:HTMLCanvasElement){
 const parent=canvas.parentElement!;
 const marker=document.createElement('span');marker.className='aim-mark';marker.setAttribute('aria-hidden','true');parent.append(marker);
 let x=.5,y=.5;
 function position(){
  marker.style.left=canvas.offsetLeft+canvas.offsetWidth*x+'px';
  marker.style.top=canvas.offsetTop+canvas.offsetHeight*y+'px';
 }
 position();
 return {
  move(dx:number,dy:number,dt:number){
   x=Math.min(1,Math.max(0,x+dx*dt*.885));
   y=Math.min(1,Math.max(0,y+dy*dt*.885));
   position();
   return [x,y];
  },
  get x(){return x},get y(){return y}
 };
}

// Controller text input does not depend on a platform-specific OSK. It keeps
// native keyboard and touch entry available, including paste for long codes.
export class PadKeyboard {
 root=document.createElement('div');
 target?:HTMLInputElement|HTMLTextAreaElement;
 upper=true;
 original='';
 constructor(){
  this.root.className='console-keys';
  this.root.hidden=true;
  this.root.setAttribute('role','dialog');this.root.setAttribute('aria-label','On-screen keyboard');
  this.root.onclick=e=>{
   const k=(e.target as HTMLElement).closest('button')?.dataset.key;
   if(k!==undefined)this.type(k);
  };
 }
 open(container:HTMLElement,target:HTMLInputElement|HTMLTextAreaElement){
  this.target=target;this.original=target.value;
  container.append(this.root);
  this.root.hidden=false;this.render();
 }
 render(){
  const text='1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!';
  const chars=Array.from(this.upper?text:text.toLowerCase());
  this.root.innerHTML='<section><output></output><div>'+chars.map(c=>'<button data-key="'+c+'">'+c+'</button>').join('')+
   ['Case','Space','Delete','Clear','Done'].map(k=>'<button class="wide-key" data-key="'+k+'">'+k+'</button>').join('')+'</div></section>';
  this.show();aim(this.root.querySelector('[data-key="Space"]'));
 }
 show(){
  const out=this.root.querySelector('output')!;
  out.textContent=(this.target?.value??'')+'▏';out.scrollLeft=out.scrollWidth;
 }
 close(cancel=false){
  this.root.hidden=true;
  if(!this.target)return;
  if(cancel){this.target.value=this.original;this.target.dispatchEvent(new Event('input',{bubbles:true}))}
  aim(this.target);this.target=undefined;
 }
 type(k:string){
  const input=this.target;
  if(!input)return;
  if(k==='Done'){this.close();return}
  if(k==='Case'){this.upper=!this.upper;this.render();return}
  if(k==='Delete')input.value=Array.from(input.value).slice(0,-1).join('');
  else if(k==='Clear')input.value='';
  else if(input.maxLength<0||input.value.length<input.maxLength)input.value+=k==='Space'?' ':k;
  input.dispatchEvent(new Event('input',{bubbles:true}));this.show();
 }
 navigate(s:PadState){
  if(!this.target)return false;
  if(button(s.edge,Button.B))this.close(true);
  else if(button(s.edge,Button.Menu))this.close();
  else if(button(s.edge,Button.X))this.type('Delete');
  else if(button(s.edge,Button.Y))this.type('Space');
  else nav(this.root,s);
  return true;
 }
}
