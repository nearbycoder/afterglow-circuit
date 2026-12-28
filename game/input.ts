export const enum Action { Jump=1,Boost=2,Slide=4,Manual=8,Grind=16,Grab=32,Spin=64,Flip=128,Special=256 }
export const controls:Record<string,number>={
 Space:1,ShiftLeft:2,ShiftRight:2,KeyQ:4,KeyF:8,KeyG:16,KeyZ:32,KeyX:64,KeyC:128,KeyV:256,
 KeyJ:32,KeyK:64,KeyL:128,KeyI:256,Digit1:32,Digit2:64,Digit3:128,Digit4:256,
};
export const pad=[1,64,32,128,4,256,8,2,0,0,0,0,0,0,0,0,0];
export const axis=(v:number,d=.15)=>Math.abs(v)>d?(v-Math.sign(v)*d)/(1-d):0;

export class Input {
 keys=new Set<string>();
 touch=new Map<number,string>();
 held=0;
 pressed=0;
 gas=0;
 turn=0;
 look=0;
 orbit=0;
 tilt=0;
 joyX=0;
 joyY=0;
 gamepad=false;
 previousPad=0;
 pointer=0;
 invert=false;
 sensitivity=1;
 touchBrake=false;
 isMenu=()=>false;
 command:(code:string)=>void=()=>{};
 unlock:()=>void=()=>{};
 constructor(public canvas:HTMLCanvasElement, signal:AbortSignal){
  const opts={signal};
  window.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.code==='F11'||e.code==='F3')e.preventDefault();
   if(e.code==='Enter'&&this.isMenu()&&e.target instanceof HTMLButtonElement)return;
   if(e.code.startsWith('Arrow')&&this.isMenu()&&e.target instanceof HTMLButtonElement)e.preventDefault();
   if(e.target instanceof HTMLElement && e.target.matches('input,select,textarea,[contenteditable=true]')&&e.code!=='Escape')return;
   if(!this.isMenu()&&(e.code.startsWith('Arrow')||controls[e.code]||e.code==='Tab'))e.preventDefault();
   if(!e.repeat) {
    const inMenu=this.isMenu();
    this.unlock();this.command(e.code);
    if(inMenu)return;
    if(!this.isMenu()){this.keys.add(e.code);this.pressed|=controls[e.code]||0;}
   }
  },opts);
  window.addEventListener('keyup',e=>this.keys.delete(e.code),opts);
  window.addEventListener('blur',()=>this.clear(),opts);
  canvas.addEventListener('pointerdown',e=>{
   this.unlock();
   if(this.isMenu())return;
   canvas.setPointerCapture(e.pointerId);
   this.pointer=e.pointerId;
  },opts);
  canvas.addEventListener('contextmenu',e=>e.preventDefault(),opts);
  canvas.addEventListener('pointermove',e=>{
   if(this.isMenu()||e.pointerId!==this.pointer)return;
   const delta=e.movementX*.0046*this.sensitivity;
   if(e.buttons&2)this.orbit+=delta;
   else this.look+=delta;
   this.tilt=Math.min(.64,Math.max(-.42,this.tilt+(this.invert?-1:1)*e.movementY*.0033));
  },opts);
  canvas.addEventListener('pointerup',()=>{this.pointer=0},opts);
  window.addEventListener('pointerdown',()=>this.unlock(),{...opts,once:true});
 }
 touchButton(el:HTMLElement,code:string){
  el.addEventListener('pointerdown',e=>{
   e.preventDefault();el.setPointerCapture(e.pointerId);
   this.touch.set(e.pointerId,code);this.command(code);this.pressed|=controls[code]||0;
   el.classList.add('held');
  });
  el.addEventListener('lostpointercapture',e=>{this.touch.delete(e.pointerId);el.classList.remove('held')});
 }
 joystick(el:HTMLElement){
  const stick=el.firstElementChild as HTMLElement;
  const move=(e:PointerEvent)=>{
   const r=el.getBoundingClientRect();
   const x=(e.clientX-r.x-r.width*.5)/(r.width*.37),y=(e.clientY-r.y-r.height*.5)/(r.height*.37);
   this.joyX=axis(Math.max(-1,Math.min(1,x)));this.joyY=axis(Math.max(-1,Math.min(1,-y)));
   const l=Math.max(1,Math.hypot(x,y));stick.style.transform='translate('+(x/l*r.width*.3)+'px,'+(y/l*r.height*.3)+'px)';
  };
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);move(e)};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)};
  el.onlostpointercapture=()=>{this.joyX=0;this.joyY=0;stick.style.transform=''};
 }
 poll(dt:number){
  const p=navigator.getGamepads?.()?.find(x=>x?.connected);
  let buttons=0,padBits=0;
  this.gamepad=!!p;
  if(p){
   p.buttons.forEach((b,i)=>{if(b.pressed){buttons|=pad[i]||0;padBits|=1<<i;}});
   const edge=padBits&~this.previousPad;
   const menu=this.isMenu();
   if(!menu)for(const [b,code] of [[9,'Escape'],[8,'KeyM'],[10,'KeyR'],[11,'KeyE'],[12,'KeyE'],[13,'KeyH'],[14,'BracketLeft'],[15,'BracketRight']] as const){
    if(edge&(1<<b))this.command(code);
   }
   if(menu){
    if(edge&1)this.command('Enter');
    if(edge&(2|512))this.command('Escape');
    if(edge&(1<<14))this.command('ArrowLeft');
    if(edge&(1<<15))this.command('ArrowRight');
    if(edge&(1<<12))this.command('ArrowUp');
    if(edge&(1<<13))this.command('ArrowDown');
   } else {
    this.look+=axis(p.axes[2]||0)*dt*2.63*this.sensitivity;
    this.tilt=Math.max(-.42,Math.min(.64,this.tilt+axis(p.axes[3]||0)*dt*(this.invert?-1:1)));
    if(edge)this.unlock();
   }
   this.previousPad=padBits;
  }else this.previousPad=0;
  if(this.isMenu())return;
  for(const code of this.keys)buttons|=controls[code]||0;
  for(const code of this.touch.values())buttons|=controls[code]||0;
  this.pressed|=buttons&~this.held;
  this.held=buttons;
  const down=(a:string,b:string)=>+(this.keys.has(a)||this.keys.has(b));
  this.turn=Math.min(1,Math.max(-1,down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+axis(p?.axes[0]||0)+this.joyX));
  this.gas=Math.min(1,Math.max(-1,down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-axis(p?.axes[1]||0)+this.joyY));
  if(!this.pointer){
   this.orbit*=Math.exp(-dt*7);
   this.tilt*=Math.exp(-dt*2.2)
  }
 }
 clear(){
  this.keys.clear();this.touch.clear();
  this.held=this.pressed=this.gas=this.look=this.turn=this.joyX=this.joyY=this.pointer=0;
 }
}
