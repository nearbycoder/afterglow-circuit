import {Layout} from './layout';
import {MouseSteer} from './mouse';
import {CameraGesture,Thumb} from './gesture';
import {IntentQueue} from './intent';
import {arrival} from './arrival';
import {Action,Button,PadReader,button,controls,padBits,padCommand,stick,type Device,type PadState} from './bindings';

const clip=(n:number)=>Math.max(-1,Math.min(1,n));
const activeFields='input,select,textarea,[contenteditable=true]';
// A click on a visible touch control is intentional even on a hybrid
// device. Keep that surface alive until the gesture can reach its neighbor.
const pointerMode=(e:PointerEvent)=>e.pointerType==='touch'||e.pointerType==='pen'||
 (e.target as Element|null)?.closest?.('#pad')?'touch':'keyboard';
const tiltLimit=(v:number)=>Math.min(.64,Math.max(-.42,v));
export const keyRise=[.1,0,1/6] as const;
// Half-angles relative to forward. Keep both axes raw for tricks and balance.
const cone=[0,0,3,6,9].map(degrees=>Math.tan(degrees*Math.PI/180));
export function pushZone(setting:number,touch:boolean){
 return cone[setting===0?(touch?3:2):setting]??0;
}
const steerKeys=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
function controllers(){
 try{return navigator.getGamepads?.()??[]}
 catch{return []} // Embeds can explicitly disable Gamepad via Permissions Policy.
}
// A fast tap after a swipe can have no synthesized click. Commit a
// stationary tap during touchend while activation is still live. Let
// browser scrolling, fields, canvases and non-button gestures pass through.
export function menuTaps(panel:HTMLElement){
 let button:HTMLButtonElement|undefined,start:Touch|undefined,drag=false;
 panel.addEventListener('touchstart',e=>{
  button=e.touches.length===1?(e.target as Element).closest<HTMLButtonElement>('button:enabled')??undefined:undefined;
  start=button?e.touches[0]:undefined;drag=false;
 },{passive:true});
 const moved=(end:Touch)=>start&&Math.hypot(end.clientX-start.clientX,end.clientY-start.clientY)>=7;
 panel.addEventListener('touchmove',e=>{
  if(button&&moved(e.changedTouches[0]))drag=true;
 },{passive:true});
 panel.addEventListener('touchcancel',()=>{button=start=undefined});
 panel.addEventListener('touchend',e=>{
  const target=button,down=start,up=e.changedTouches[0];
  const movedAway=drag||moved(up);
  button=start=undefined;
  if(!target||!e.cancelable||up.identifier!==down?.identifier)return;
  if(movedAway||!target.isConnected||!target.contains(document.elementFromPoint(up.clientX,up.clientY)))return;
  e.preventDefault();target.click();
 },{passive:false});
}
export class Input {
 private keys=new Set<string>();
 private keyboard=new Map<string,string>();
 touch=new Map<number,string>();
 buttons=new Map<number,HTMLElement>();
 reader=new PadReader();
 readonly mouse:MouseSteer;
 layout=new Layout();
 captureKey?:(code:string)=>void;
 device:Device=matchMedia('(pointer:coarse)').matches?'touch':'keyboard';
 held=0;gas=0;turn=0;look=0;
 orbit=0;tilt=0;orbitTime=0;
 zoom=0;
 joyX=0;joyY=0;
 stickId=-1;
 private gesture=new CameraGesture();
 private viewHeld=false;
 private viewAdjusted=false;
 get changingDistance(){return this.viewHeld||this.gesture.pinching}
 private dolly(delta:number){this.zoom=Math.max(-1.5,Math.min(2,this.zoom+delta))}
 invert=false;
 sensitivity=1;
 private byKey=false;
 private tap?:{bits:0,gas:number,turn:number,keys:boolean};
 private pulse={bits:0 as const,turn:0,gas:0};
 private flick:'idle'|'fresh'|'sampled'='idle';
 get keySteering(){return this.byKey||!!this.tap?.keys}
 straight(setting:number){
  if(this.keySteering)return 0;
  if(this.stickId!==-1||this.device==='touch'&&!this.padRiding)return pushZone(setting,true);
  return this.padRiding?pushZone(setting,false):0;
 }
 vibration=true;autoPush=false;cruising=false;floating=false;stickRight=false;
 isMenu=()=>false;
 tracing=()=>false;
 command:(code:string)=>void=()=>{};
 navigate:(s:PadState)=>void=()=>{};
 deviceChange:(next:Device)=>void=()=>{};
 disconnected=()=>{};
 unlock:()=>void=()=>{};
 private padRiding=false;
 private padSuppress=0;
 private queued=new IntentQueue();
 get pending(){return this.queued.first??this.tap??(this.flick==='fresh'&&!this.gas&&!this.turn?this.pulse:undefined)}
 get pressed(){return this.queued.pressed}
 private middle=false;
 private actuator?:GamepadHapticActuator;
 private resetStick:()=>void=()=>{};
 private floatStart?:(e:PointerEvent)=>boolean;
 get gamepad(){return this.device==='xbox'}
 get orbiting(){return this.gesture.active||this.orbitTime>0}
 private using(next:Device){
  if(this.device===next)return;
  if(next!=='touch')this.cruising=false;
  if(next!=='keyboard')this.mouse.release();
  this.viewHeld=this.viewAdjusted=false;
  this.device=next;this.flick='idle';
  this.deviceChange(next);
 }
 private sampleAxes(){
  const {x,y}=this.reader.value;
  // A physical hold survives a change of HUD glyphs. Override just the
  // axis with a key down, so a keyboard brake can cut a held stick push.
  const down=(a:string,b:string)=>+(this.keys.has(a)||this.keys.has(b));
  const left=down('KeyA','ArrowLeft'),right=down('KeyD','ArrowRight');
  const forward=down('KeyW','ArrowUp'),back=down('KeyS','ArrowDown');
  const push=this.device==='touch'&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;
  this.byKey=!!(left||right);
  this.turn=this.byKey?right-left:clip((this.padRiding?x:0)+this.joyX);
  this.gas=forward||back?forward-back:this.mouse.pushing?1:clip(push-(this.padRiding?y:0));
  // A stick may return to center between ticks, especially in a lesson
  // at half speed. Keep one unsampled deflection. A live direction, key
  // press or the direction of a trick always takes precedence.
  if(this.byKey||forward||back||this.mouse.pushing)this.flick='idle';
  else if(Math.abs(this.turn)>.1||Math.abs(this.gas)>.1){
   if(this.flick==='idle'||this.pulse.gas*this.gas+this.pulse.turn*this.turn<0)this.flick='fresh';
   this.pulse.gas=this.gas;this.pulse.turn=this.turn;
  }else if(this.flick==='sampled')this.flick='idle';
  this.queued.brake(this.gas,this.turn);
 }
 private push(bits:number){
  if(!bits)return;
  this.sampleAxes();this.queued.push(bits,this.gas,this.turn);
 }
 consume(){
  this.queued.consume();this.tap=undefined;
  if(this.flick==='fresh')this.flick=this.gas||this.turn?'sampled':'idle';
 }
 discardEdges(){this.queued.clear();this.tap=undefined;this.look=0;this.flick='idle'}
 private aim(x:number,y:number,orbit:boolean,touch=false){
  if(touch||orbit){
   this.orbit+=x*(touch?4.7/Math.max(320,this.canvas.clientWidth):.0053)*this.sensitivity;
   this.orbitTime=.42;
  }else this.look+=x*.0049*this.sensitivity;
  const rate=touch?1.12/Math.max(240,this.canvas.clientHeight):.0033;
  this.tilt=tiltLimit(this.tilt+(this.invert?-1:1)*y*rate*this.sensitivity);
 }
 toggleMouse(){
  this.using('keyboard');this.gesture.clear();this.middle=false;
  this.mouse.toggle();
 }
 constructor(public canvas:HTMLCanvasElement,signal:AbortSignal){
  const opts={signal};
  const handoff=arrival();
  if(handoff){
   this.device=handoff.device;
   // A freshly loaded page sees a held Play or Menu button as a new
   // press. Consume just those same switches until their first release.
   this.padSuppress=handoff.buttons;
  }
  this.mouse=new MouseSteer(canvas,signal);
  this.mouse.pause=()=>{if(!this.isMenu())this.command('Escape')};
  this.mouse.move=(x,y,orbit)=>{if(!this.isMenu())this.aim(x,y,orbit)};
  const jump=()=>{
   if(!this.middle){this.middle=true;this.push(Action.Jump)}
  };
  // Pointer events only send down on the first physical button and up
  // on the last. Listen to the actual middle switch while dragging too.
  window.addEventListener('mousedown',e=>{
   if(e.button!==1||this.isMenu()||e.target!==canvas&&!this.mouse.active)return;
   e.preventDefault();this.using('keyboard');jump();
  },opts);
  window.addEventListener('mouseup',e=>{if(e.button===1)this.middle=false},opts);
  window.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey)return;
   const menu=this.isMenu();
   if(!e.repeat)this.using('keyboard');
   if(menu&&this.captureKey){
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)this.captureKey(e.code);
    return;
   }
   const code=menu?e.code:this.layout.code(e.code);
   if(!code)return;
   if(e.code==='F11'||e.code==='F3'||e.code==='F8')e.preventDefault();
   if(menu&&e.target instanceof HTMLElement){
    if(e.target.matches(activeFields)&&e.code!=='Escape')return;
    if((e.code==='Enter'||e.code==='Space')&&e.target.matches('button,a,summary'))return;
    if(e.code.startsWith('Arrow'))e.preventDefault();
   }
   if(!menu&&(steerKeys.has(code)||controls[code]||code==='Tab'||code==='Enter'))e.preventDefault();
   if(!e.repeat||(menu&&code.startsWith('Arrow'))){
    this.unlock();this.command(code);
    if(!menu&&!this.isMenu()){
     if(!this.keyboard.has(e.code))this.push(controls[code]);
     this.keyboard.set(e.code,code);
     this.keys.add(code);
     if(steerKeys.has(code)){
      this.sampleAxes();
      // A short correction can begin and end between display frames.
      // Keep one simulation sample, even if there's no trick in the queue.
      this.tap={bits:0,gas:this.gas,turn:this.turn,keys:this.byKey};
     }
    }
   }
  },opts);
  window.addEventListener('keyup',e=>{
   const code=this.keyboard.get(e.code);
   if(!code)return;
   this.keyboard.delete(e.code);
   // Both Shift keys and the alternate trick bindings can share one action.
   for(const held of this.keyboard.values())if(held===code)return;
   this.keys.delete(code);
  },opts);
  window.addEventListener('blur',()=>this.clear(),opts);
  window.addEventListener('resize',()=>{if(this.stickId!==-1){this.resetStick();this.flick='idle'}},opts);
  // Removing the gamepad footer on pointerdown can move a button out
  // from under a finger before click is delivered. Finish the gesture first.
  let menuPointer=-1;
  window.addEventListener('pointerdown',e=>{
   if(this.gamepad&&this.isMenu())menuPointer=e.pointerId;
   else this.using(pointerMode(e));
   this.unlock();
  },{...opts,capture:true});
  const settle=(e:PointerEvent)=>{
   if(e.pointerId!==menuPointer)return;
   menuPointer=-1;
   const next=pointerMode(e);
   window.setTimeout(()=>{if(!signal.aborted)this.using(next)},0);
  };
  window.addEventListener('pointerup',settle,{...opts,capture:true});
  window.addEventListener('pointercancel',()=>{menuPointer=-1},opts);
  canvas.addEventListener('pointerdown',e=>{
   if(this.isMenu()||this.mouse.active)return;
   if(this.floating&&!this.gesture.active&&e.pointerType==='touch'&&
      Thumb.accepts(e.clientX,e.clientY,canvas.clientWidth,canvas.clientHeight,this.stickRight)&&this.floatStart?.(e))return;
   if(!this.gesture.begin(e))return;
   canvas.focus({preventScroll:true});
   canvas.setPointerCapture(e.pointerId);
   if(e.button===1){e.preventDefault();jump()}
  },opts);
  canvas.addEventListener('contextmenu',e=>e.preventDefault(),opts);
  window.addEventListener('pointermove',e=>{
   if(this.isMenu()||this.mouse.active||!this.gesture.active)return;
   if(e.pointerType==='mouse'&&!e.buttons){
    this.gesture.end(e.pointerId);this.middle=false;return;
   }
   const drag=this.gesture.move(e);
   if(!drag)return;
   this.using(pointerMode(e));
   const {x,y,zoom}=drag;
   if(this.gesture.pinching){this.dolly(zoom*2.65);return}
   const touch=e.pointerType!=='mouse';
   if(!touch){
    if(e.buttons&4)jump();else this.middle=false;
    if(!(e.buttons&3))return;
   }
   this.aim(x,y,!!(e.buttons&2),touch);
  },opts);
  const release=(e:PointerEvent)=>{
   // Chromium may drop capture after releasing just the middle switch.
   // The same physical drag is still in progress. Keep its last point.
   if(e.type==='lostpointercapture'&&e.pointerType==='mouse'&&e.buttons)return;
   this.gesture.end(e.pointerId);
   if(!this.gesture.active)this.middle=false;
  };
  for(const event of ['pointerup','pointercancel','lostpointercapture'] as const)window.addEventListener(event,release,opts);
  canvas.addEventListener('wheel',e=>{
   if(this.isMenu()||e.ctrlKey)return;
   this.using('keyboard');e.preventDefault();
   const pixels=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?360:1);
   this.dolly(Math.max(-.45,Math.min(.45,pixels*.003)));
  },{...opts,passive:false});
 }
 // Mobile browsers can suppress the compatibility click immediately after
 // a swipe. Handle the physical release and consume a later click once.
 // Keyboard and assistive activation still use click without a pointer.
 hudButton(el:HTMLElement,code:string,canMark?:()=>boolean){
  let owner=-1,timer=0,used=false,consume=false;
  const cancel=()=>{owner=-1;clearTimeout(timer)};
  const inside=(e:PointerEvent)=>{
   const box=el.getBoundingClientRect();
   return box.width>0&&e.clientX>=box.left-3&&e.clientX<=box.right+3&&
    e.clientY>=box.top-3&&e.clientY<=box.bottom+3;
  };
  // The panel opened by pointerup may already be under the finger when
  // a browser synthesizes a click. Suppress it at the touch source so
  // the new panel cannot receive the initiating tap.
  el.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  const activate=()=>{
   if(this.isMenu()||document.hidden)return;
   this.unlock();this.command(code);
  };
  el.addEventListener('pointerdown',e=>{
   if(owner!==-1||e.button!==0)return;
   used=consume=false;
   if(this.isMenu()||e.pointerType==='mouse'&&!canMark)return;
   el.setPointerCapture(e.pointerId);owner=e.pointerId;
   if(canMark?.())timer=window.setTimeout(()=>{
    if(owner===e.pointerId&&!this.isMenu()&&!document.hidden&&canMark()){
     used=true;this.command('KeyP');
    }
   },460);
  });
  el.addEventListener('pointermove',e=>{
   if(e.pointerId===owner&&canMark&&!inside(e))clearTimeout(timer);
  });
  el.addEventListener('pointerup',e=>{
   if(owner!==e.pointerId)return;
   cancel();consume=true;
   if(!used&&inside(e))activate();
  });
  for(const ev of ['pointercancel','lostpointercapture'] as const)el.addEventListener(ev,e=>{
   if(owner===e.pointerId){cancel();consume=true}
  });
  el.addEventListener('click',e=>{
   if(e.detail===0||!consume)activate();
   else e.preventDefault();
  });
  el.addEventListener('contextmenu',e=>e.preventDefault());
 }
 touchButton(el:HTMLElement,code:string){
  const hold=(id:number,target:HTMLElement,next:string)=>{
   const old=this.buttons.get(id);
   if(old===target)return;
   this.touch.set(id,next);this.buttons.set(id,target);
   if(old&&![...this.buttons.values()].includes(old))old.classList.remove('held');
   this.push(controls[next]);target.classList.add('held');
  };
  el.addEventListener('pointerdown',e=>{
   if(this.isMenu())return;
   e.preventDefault();el.setPointerCapture(e.pointerId);
   hold(e.pointerId,el,code);
  });
  // Slide from jump to a trick with one thumb. A second thumb on a different
  // button keeps its own capture even when the two pointers cross.
  el.addEventListener('pointermove',e=>{
   if(!this.touch.has(e.pointerId))return;
   const next=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-touch]');
   if(next?.dataset.touch)hold(e.pointerId,next,next.dataset.touch);
  });
  const release=(e:PointerEvent)=>{
   if(!this.touch.has(e.pointerId))return;
   const target=this.buttons.get(e.pointerId);
   this.touch.delete(e.pointerId);this.buttons.delete(e.pointerId);
   if(target&&![...this.buttons.values()].includes(target))target.classList.remove('held');
  };
  for(const event of ['pointerup','pointercancel','lostpointercapture'] as const)el.addEventListener(event,release);
 }
 joystick(el:HTMLElement){
  const thumb=el.firstElementChild as HTMLElement;
  let anchor:Thumb|undefined,baseX=0,baseY=0,width=0;
  const move=(e:PointerEvent)=>{
   if(!anchor||e.pointerId!==this.stickId)return;
   const {x,y}=anchor.drag(e.clientX,e.clientY);
   const p=stick(x,-y,.088,1.08);
   this.joyX=p.x;this.joyY=p.y;
   if(this.autoPush){
    if(p.y>.26)this.cruising=true;
    if(p.y<-.16)this.cruising=false;
   }
   this.sampleAxes();
   if(anchor.floating){
    // The visual pad stays in its half of the screen. Calculate the
    // actual throw from the finger even near the bezel.
    const w=this.canvas.clientWidth,h=this.canvas.clientHeight,r=width*.4;
    const cx=Math.max(r,Math.min(w*.5-r,this.stickRight?w-anchor.x:anchor.x));
    const cy=Math.max(h*.51,Math.min(h-r,anchor.y));
    el.style.translate=((this.stickRight?w-cx:cx)-baseX)+'px '+(cy-baseY)+'px';
   }
   thumb.style.transform='translate('+(x*width*.296)+'px,'+(y*width*.296)+'px)';
  };
  this.floatStart=el.onpointerdown=e=>{
   if(this.stickId!==-1||this.isMenu())return false;
   const box=el.getBoundingClientRect();
   if(!box.width)return false;
   width=box.width;baseX=box.x+width*.5;baseY=box.y+box.height*.5;
   const free=this.floating&&e.pointerType==='touch';
   anchor=new Thumb(free?e.clientX:baseX,free?e.clientY:baseY,width*(free?.29:.36),free);
   e.preventDefault();this.stickId=e.pointerId;el.setPointerCapture(e.pointerId);
   el.classList.add('engaged');el.classList.toggle('floating',free);move(e);
   return true;
  };
  el.onpointermove=move;
  this.resetStick=()=>{
   if(this.flick==='sampled')this.flick='idle';
   this.stickId=-1;anchor=undefined;this.joyX=this.joyY=0;
   el.style.translate='';thumb.style.transform='';el.classList.remove('engaged','floating');
  };
  const end=(e:PointerEvent)=>{
   if(e.pointerId!==this.stickId)return;
   if(e.type!=='pointerup')this.flick='idle';
   this.resetStick();
  };
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=end;
 }
 poll(dt:number){
  if(document.hidden)return;
  const pad=this.reader.poll(controllers(),dt),frame=this.reader.value;
  this.actuator=pad?.vibrationActuator;
  if(this.reader.unplugged&&(this.gamepad||this.padRiding)){
   this.clear();this.using(matchMedia('(pointer:coarse)').matches?'touch':'keyboard');this.disconnected();return;
  }
  if(this.reader.moved){this.using('xbox');this.unlock()}
  this.padSuppress&=frame.bits;
  let physical=frame.bits&~this.padSuppress;
  const mode=this.isMenu();
  if(mode){
   this.padRiding=false;
   if(pad&&this.gamepad)this.navigate(frame);
   return;
  }
  let held=0,buttons=0,pressed=0;
  const active=!!(physical||frame.x||frame.y||frame.rx||frame.ry);
  this.padRiding=!!pad&&(this.gamepad||this.padRiding&&active);
  if(this.padRiding){
   // Tap View for the map. A vertical stick movement while held instead
   // adjusts the camera and consumes the tap, including at the limits.
   if(button(frame.edge&physical,Button.View))this.viewHeld=true;
   if(this.viewHeld){
    if(!button(physical,Button.View)){
     const open=!this.viewAdjusted&&button(frame.released,Button.View);
     this.viewHeld=this.viewAdjusted=false;
     if(open){this.command('KeyM');return}
    }else if(button(frame.edge&physical,Button.Y)){
     this.viewAdjusted=true;this.padSuppress|=1<<Button.Y;
     physical&=~(1<<Button.Y);this.command('KeyP');
    }else if(Math.abs(frame.ry)>.095){
     this.dolly(frame.ry*dt*3.1);this.viewAdjusted=true;
    }
   }
   for(let i=0;i<16;i++){
    if(i===Button.View)continue;
    const slot=this.layout.buttons[i];
    if(button(physical,i))buttons|=padBits[slot];
    if(button(frame.edge&physical,i))pressed|=padBits[slot];
    if(!padCommand[slot]||!button(frame.edge&physical,i))continue;
    this.command(slot===Button.Down&&this.tracing()?'KeyP':padCommand[slot]);
    if(this.isMenu())return;
   }
   if(!this.viewHeld&&(frame.rx||frame.ry)){
    this.orbit+=frame.rx*dt*3.44*this.sensitivity;
    this.tilt=tiltLimit(this.tilt+frame.ry*dt*1.28*this.sensitivity*(this.invert?-1:1));
    this.orbitTime=.41;
   }
   this.push(pressed);
  }
  for(const code of this.keys)held|=controls[code]||0;
  for(const code of this.touch.values())held|=controls[code]||0;
  this.held=held|buttons|(this.middle?Action.Jump:0);
  this.sampleAxes();
  this.orbitTime=Math.max(0,this.orbitTime-dt);
  if(!this.orbiting){
   // Return along the short arc, even if the player swung all the way around.
   this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-dt*5.2);
   this.tilt*=Math.exp(-dt*4.7);
  }
 }
 rumble(strength:number,duration:number){
  if(!this.gamepad||!this.vibration||!this.actuator?.playEffect)return;
  try{this.actuator.playEffect('dual-rumble',{duration,startDelay:0,strongMagnitude:strength*.7,weakMagnitude:strength})?.catch(()=>{})}catch{}
 }
 clear(){
  this.mouse.release();
  this.keys.clear();this.keyboard.clear();this.touch.clear();
  for(const el of this.buttons.values())el.classList.remove('held');
  this.buttons.clear();this.resetStick();
  this.held=this.gas=this.look=this.turn=this.orbitTime=0;this.padRiding=false;
  this.gesture.clear();this.viewHeld=this.viewAdjusted=false;
  this.discardEdges();this.byKey=false;this.cruising=false;this.middle=false;this.padSuppress=this.reader.value.bits;
 }
}
