// Only contacts that start on the street participate. Thumbstick and trick
// buttons keep their own pointer captures, even during a pinch.
type Contact=Pick<PointerEvent,'pointerId'|'pointerType'|'clientX'|'clientY'>;
type Point={id:number,x:number,y:number,touch:boolean};
const point=(e:Contact):Point=>({id:e.pointerId,x:e.clientX,y:e.clientY,touch:e.pointerType==='touch'});
const gap=(a:Point,b:Point)=>Math.max(26,Math.hypot(a.x-b.x,a.y-b.y));
export class CameraGesture {
 private a?:Point;
 private b?:Point;
 get active(){return !!this.a}
 get pinching(){return !!this.b}
 begin(e:Contact){
  if(!this.a)this.a=point(e);
  else if(!this.b&&this.a.touch&&e.pointerType==='touch'&&e.pointerId!==this.a.id)this.b=point(e);
  else return false;
  return true;
 }
 move(e:Contact){
  const {a,b}=this;
  if(!a)return;
  const target=a.id===e.pointerId?a:b?.id===e.pointerId?b:null;
  if(!target)return;
  const before=b?gap(a,b):1;
  const x=e.clientX-target.x,y=e.clientY-target.y;
  target.x=e.clientX;target.y=e.clientY;
  // Both fingers dispatch their own events. Log ratios add independently
  // of the event order, rate, device scale or current camera distance.
  return b?{x:0,y:0,zoom:Math.log(before/gap(a,b))}:{x,y,zoom:0};
 }
 end(id:number){
  if(this.a?.id===id){this.a=this.b;this.b=undefined}
  else if(this.b?.id===id)this.b=undefined;
 }
 clear(){this.a=this.b=undefined}
}

// A floating stick starts at rest under the finger. Once the finger moves
// beyond full throw the center follows, so reversing takes the same travel
// after a short nudge and a long swipe.
export class Thumb {
 static accepts(x:number,y:number,w:number,h:number,right:boolean){
  const near=right?w-x:x;
  return y>=h*.56&&near<Math.min(w*.43,Math.max(224,w*.33));
 }
 constructor(public x:number,public y:number,private radius:number,readonly floating:boolean){}
 drag(px:number,py:number){
  const x=(px-this.x)/this.radius,y=(py-this.y)/this.radius;
  const len=Math.max(1,Math.hypot(x,y));
  if(this.floating&&len>1){this.x=px-x/len*this.radius;this.y=py-y/len*this.radius}
  return {x:x/len,y:y/len};
 }
}
