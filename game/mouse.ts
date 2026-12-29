// Pointer lock is per ride. Only F8 or the explicit menu button can ask
// for it. An Escape handled by the browser still pauses the game.
export class MouseSteer {
 active=false;
 pushing=false;
 private pending=false;
 private generation=0;
 report=(line:string)=>{};
 pause=()=>{};
 move=(x:number,y:number,orbit:boolean)=>{};
 constructor(private canvas:HTMLCanvasElement,signal:AbortSignal){
  if(typeof canvas.requestPointerLock!=='function')return;
  const opts={signal};
  document.addEventListener('pointerlockchange',()=>{
   if(document.pointerLockElement===canvas){
    // An asynchronous request can finish after a menu opened, the player
    // switched devices or the canvas lost focus.
    this.enter();
   }else if(this.active){
    this.active=this.pushing=false;
    if(!document.hidden)this.pause();
   }
  },opts);
  document.addEventListener('pointerlockerror',()=>this.unavailable(),opts);
  document.addEventListener('mousemove',e=>{
   if(!this.active)return;
   this.pushing=!!(e.buttons&1);
   this.move(e.movementX,e.movementY,!!(e.buttons&2));
  },opts);
  window.addEventListener('mousedown',e=>{
   if(this.active&&e.button===0)this.pushing=true;
  },opts);
  window.addEventListener('mouseup',e=>{if(e.button===0)this.pushing=false},opts);
  signal.addEventListener('abort',()=>this.release(),{once:true});
 }
 private enter(){
  if(this.active)return;
  if(!this.pending){document.exitPointerLock();return}
  this.pending=false;this.active=true;
  this.report('Mouse steering   /   Hold left to skate   •   F8 to release');
 }
 private unavailable(){
  if(!this.pending)return;
  this.pending=false;
  this.report('Mouse capture unavailable   /   Left drag to steer');
 }
 toggle(){
  if(this.active||this.pending){
   this.release();
   this.report('Mouse released   /   Left drag to steer');
   return;
  }
  this.pending=true;
  const token=++this.generation;
  try{
   this.canvas.focus({preventScroll:true});
   const lock=this.canvas.requestPointerLock();
   lock?.then(()=>{
    // Chromium resolves before dispatching pointerlockchange. A release
    // between those events should still pause the ride.
    if(token===this.generation&&document.pointerLockElement===this.canvas)this.enter();
   },()=>{if(token===this.generation)this.unavailable()});
  }catch{this.unavailable()}
 }
 release(){
  if(!this.active&&!this.pending)return;
  this.pending=this.active=this.pushing=false;
  if(document.pointerLockElement===this.canvas)document.exitPointerLock();
 }
}
