import {R,R0} from './schema';
import {Playback} from './playback';
import {modes,tricks} from './tricks';

export const hz=120;
export const memoryTicks=8*hz;
const slots=memoryTicks+1;
const width=R0.length;
const rates=[.25,.5,1] as const;

// One fixed block for eight seconds of positions and pose parameters.
// Recording costs a typed-array copy per tick. Nothing is serialized.
export class RideHistory {
 private poses=new Float32Array(slots*width);
 private clocks=new Float64Array(slots);
 private weather=new Float32Array(slots*2);
 private head=0;
 private count=0;
 private blend=new Playback();
 private get oldest(){return (this.head+slots-this.count)%slots}
 get last(){return Math.max(0,this.count-1)}
 get ready(){return this.count>1}
 clear(){this.count=this.head=0}
 push(p:Float32Array,world:number,day:number,rain:number){
  const i=this.head;
  this.poses.set(p,i*width);this.clocks[i]=world;
  this.weather[2*i]=day;this.weather[2*i+1]=rain;
  this.head=(i+1)%slots;this.count=Math.min(slots,this.count+1);
 }
 private at(i:number){
  return this.poses.subarray(i*width,(i+1)*width);
 }
 frame(tick:number){
  const t=Math.max(0,Math.min(this.last,tick)),whole=Math.floor(t),f=t-whole;
  const i=(this.oldest+whole)%slots,j=(i+1)%slots;
  const p=this.at(i);
  this.blend.capture(p);
  const pose=this.blend.present(f?this.at(j):p,f||1);
  const weather=(k:number)=>this.weather[2*i+k]+f*(this.weather[2*j+k]-this.weather[2*i+k]);
  return {pose,day:weather(0),rain:weather(1),
   time:this.clocks[i]+f*(this.clocks[j]-this.clocks[i])};
 }
 // Called once on opening the camera. Mark the pose at full extension
 // instead of the first frame of a takeoff. Prefer a named move to a
 // nearby generic jump, landing or rail catch.
 highlights(){
  const found:{tick:number;priority:number}[]=[];
  const pose=(t:number)=>this.at((this.oldest+t)%slots);
  const add=(t:number,priority:number)=>found.push({tick:Math.min(t,this.last),priority});
  for(let t=1;t<=this.last;t++){
   const p=pose(t),a=pose(t-1);
   if(p[R.trick_left]>a[R.trick_left]+.001&&p[R.trick]>0){
    add(t+Math.round(p[R.trick_left]*hz*.43),3);
   }else if(p[R.mode]===1&&a[R.vy]>0&&p[R.vy]<=0)add(t,2);
   else if(p[R.mode]!==a[R.mode]&&p[R.mode]>=2)add(t+10,1);
   else if(p[R.land_count]>a[R.land_count])add(t,0);
  }
  const keep:number[]=[];
  for(const candidate of found.sort((a,b)=>b.priority-a.priority)){
   if(keep.length<24&&keep.every(t=>Math.abs(t-candidate.tick)>24))keep.push(candidate.tick);
  }
  return keep.sort((a,b)=>a-b);
 }
}

export class Replay {
 enabled=false;
 playing=false;
 speed=1;
 cursor=0;
 marks:number[]=[];
 constructor(readonly history:RideHistory){}
 get last(){return this.history.last}
 get rate(){return rates[this.speed]}
 get lag(){return (this.last-this.cursor)/hz}
 move(p=this.history.frame(this.cursor).pose){
  return p[R.trick_left]>0&&p[R.trick]?tricks[p[R.trick]]:modes[p[R.mode]];
 }
 reset(){
  this.enabled=this.playing=false;
  this.cursor=this.last;this.marks=[];
 }
 toggle(){
  if(this.enabled||!this.history.ready){this.reset();return}
  this.enabled=true;this.playing=false;
  this.marks=this.history.highlights();
  this.cursor=this.marks.filter(t=>{
   const p=this.history.frame(t).pose;
   return p[R.trick_left]>p[R.pose_time]*.3;
  }).at(-1)??
   this.marks.at(-1)??Math.max(0,this.last-hz);
 }
 seek(t:number){
  this.playing=false;
  this.cursor=Math.max(0,Math.min(this.last,t));
 }
 jump(sign:number){
  const i=this.cursor;
  this.seek(sign<0?this.marks.filter(t=>t<i-1).at(-1)??0:
   this.marks.find(t=>t>i+1)??this.last);
 }
 changeRate(step=1){this.speed=(this.speed+step+rates.length)%rates.length}
 play(){
  if(!this.enabled)return;
  if(this.cursor>=this.last)this.cursor=0;
  this.playing=!this.playing;
 }
 tick(seconds:number){
  if(!this.playing||!this.enabled||seconds<=0)return false;
  this.cursor=Math.min(this.last,this.cursor+seconds*hz*this.rate);
  if(this.cursor>=this.last)this.playing=false;
  return true;
 }
}
