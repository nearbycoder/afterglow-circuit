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
