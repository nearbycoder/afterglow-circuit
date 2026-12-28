import {R,R0} from './schema';

const vectors=[R.x,R.y,R.z,R.age,R.speed,R.vy,R.lean,R.balance,R.effort,R.squash,R.bail,R.airtime,R.thrust,R.recoil_x,R.recoil_y,R.recoil_z,R.grade_x,R.grade_z];
const angles=[R.yaw,R.travel,R.stride,R.spin,R.flip];
// Present the last pair of completed Blood ticks at the display refresh
// rate. Never blend state machines, score counters or fast-travel resets.
export class Playback {
 before=new Float32Array(R0);
 frame=new Float32Array(R0);
 ready=false;
 capture(p:Float32Array){
  this.before.set(p);this.ready=true;
 }
 present(p:Float32Array,mix:number) {
  const a=this.before,b=this.frame;
  b.set(p);
  if(!this.ready||mix>=1||Math.abs(p[R.age]-a[R.age])>.014||
   Math.abs(p[R.x]-a[R.x])>2||Math.abs(p[R.y]-a[R.y])>2||Math.abs(p[R.z]-a[R.z])>2)return b;
  const w=1-Math.max(0,mix);
  for(const key of vectors)b[key]+=(a[key]-b[key])*w;
  for(const key of angles){
   let d=a[key]-b[key];
   if(d>Math.PI)d-=Math.PI*2;
   if(d< -Math.PI)d+=Math.PI*2;
   b[key]+=d*w;
  }
  // Wheels can travel more than half a turn per tick at boost speed.
  const revolved=b[R.wheel_angle]-a[R.wheel_angle];
  b[R.wheel_angle]-=(revolved<0?revolved+Math.PI*2:revolved)*w;
  if(a[R.mode]===b[R.mode])b[R.blend]+=(a[R.blend]-b[R.blend])*w;
  else b[R.from_yaw]=a[R.yaw]-b[R.yaw];
  if(a[R.trick]===b[R.trick]&&a[R.trick_left]>=b[R.trick_left])
   b[R.trick_left]+=(a[R.trick_left]-b[R.trick_left])*w;
  return b;
 }
}

// Keep the scheduled phase when the display is not an integer multiple of
// the cap. A 144 Hz display capped at 60 alternates 2 and 3 refresh periods.
export class FrameGate {
 next=0;cap=-1;
 reset(){this.cap=-1}
 due(now:number,cap:number){
  if(!cap){this.cap=0;return true}
  const interval=1000/cap;
  if(this.cap!==cap||now-this.next>interval*2){this.next=now;this.cap=cap}
  if(now+.45<this.next)return false;
  this.next+=Math.max(1,Math.floor((now+.45-this.next)/interval)+1)*interval;
  return true;
 }
}
