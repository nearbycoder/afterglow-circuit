import {Chase,screen} from '../game/camera';
import {R} from '../game/schema';
import type {Kernel} from '../game/kernel';
import type {Input} from '../game/input';

// Independently query the static and moving collision surfaces. Positions on
// the exact skin of a surface are acceptable, positions inside it are not.
export function blocked(s:Float32Array,n:number,x:number,y:number,z:number){
 for(let i=0;i<n*8;i+=8){
  const type=s[i];
  if(type!==1&&type!==2&&type!==4&&type!==6)continue;
  const width=s[i+4],height=s[i+5],depth=s[i+6],dx=x-s[i+1],dz=z-s[i+3],bottom=s[i+2]-height*.5;
  if(Math.abs(dx)>=width*.5-.001||Math.abs(dz)>=depth*.5-.001||y<=bottom+.001||y>=bottom+height-.001)continue;
  if(type===1||type===6)return i;
  const turn=s[i+7]%4;
  const t=.5+(turn===0?-dz/depth:turn===1?dx/width:turn===2?dz/depth:-dx/width);
  if(y<bottom+height*(type===2?t:t*t)-.001)return i;
 }
 return -1;
}
const idle={orbit:0,tilt:0,zoom:0,orbiting:false} as Input;
export class CameraTest {
 camera=new Chase();frames=0;inside=0;lost=0;short=0;jerk=0;
 minArm=9;worstDrop=0;maxPitch=0;maxLift=0;maxPan=0;maxStep=0;previous=new Float32Array(6);
 examples=new Map<string,string>();
 cutaways=0;
 constructor(readonly path:'follow'|'sweep'|'portrait'='follow'){}

 reset(){this.camera=new Chase()}
 sample(k:Kernel,name:string,t:number){
  const before=this.camera.arm;
  const portrait=this.path==='portrait';
  const input=this.path==='follow'?idle:{
   orbiting:true,
   orbit:portrait?-Math.sin(2.67*t)*2.85:Math.sin(1.7*t)*1.87,
   tilt:portrait?.11+.38*Math.sin(t*1.61):.07+.21*Math.sin(t*1.4),
   zoom:portrait?1.38*Math.sin(t*1.04):1.3*Math.sin(t*.7)
  } as Input;
  const view=this.camera.update(k,input,1/30,portrait?390/844:16/9);
  if(view[55]<0)this.cutaways++;
  const r=k.rider,x=r[R.x],y=r[R.y],z=r[R.z];
  const mid=screen(view,x,y+1,z);
  if(!view.every(Number.isFinite)||!Number.isFinite(mid.x+mid.y))throw Error(name+' produced a non-finite camera frame.');
  const i=blocked(k.world,k.count,view[32],view[33],view[34]);
  const flag=(key:string)=>{
   if(!this.examples.has(key))this.examples.set(key,name+' @ '+t.toFixed(2)+' rider '+[x,y,z].map(v=>v.toFixed(2)).join(',')+' view '+[...view.slice(32,35)].map(v=>v.toFixed(2)).join(',')+' arm '+this.camera.arm.toFixed(2));
  };
  if(i>=0){this.inside++;flag('inside '+k.world[i])}
  if(mid.w<.01||mid.x<0||mid.x>1||mid.y<0||mid.y>1){this.lost++;flag('lost')}
  this.minArm=Math.min(this.minArm,this.camera.arm);
  if(this.camera.arm<1.2){this.short++;flag('tight')}
  if(t>.05){
   const prev=this.previous;
   const dy=Math.abs(view[33]-prev[1]);
   const pan=Math.abs(Math.atan2(Math.sin(view[36]-prev[3]),Math.cos(view[36]-prev[3])));
   const pitch=Math.abs(view[37]-prev[4]);
   const delta=Math.hypot(view[32]-prev[0],dy,view[34]-prev[2]);
   if(process.env.CAM_CHANGE&&(dy>1||pan>.5||pitch>.17||delta>3))console.log('shift',name,t.toFixed(2),[dy,pan,pitch,delta,this.camera.arm,this.camera.lift].map(v=>+v.toFixed(2)).join(' '));
   this.maxStep=Math.max(this.maxStep,delta);
   this.maxLift=Math.max(this.maxLift,dy);
   this.maxPan=Math.max(this.maxPan,pan);
   this.maxPitch=Math.max(this.maxPitch,pitch);
   this.worstDrop=Math.max(this.worstDrop,before-this.camera.arm);
   if(before-this.camera.arm>2){this.jerk++;flag('drop')}
   if(this.path!=='follow'&&pan>.31){this.jerk++;flag('turn')}
  }
  this.previous.set(view.subarray(32,35));this.previous[3]=view[36];this.previous[4]=view[37];
  this.frames++;
 }
 report(){
  console.log('Chase camera',JSON.stringify({path:this.path,cutaways:this.cutaways,frames:this.frames,inside:this.inside,lost:this.lost,short:this.short,jerk:this.jerk,minArm:this.minArm,worstDrop:this.worstDrop,pan:this.maxPan,pitch:this.maxPitch,vert:this.maxLift,step:this.maxStep}));
  if(this.inside||this.lost||this.jerk||this.short){
   console.error('Chase lost framing, crossed scenery or pulled in too fast',Object.fromEntries(this.examples));
   process.exitCode=1;
  }
  if(process.env.TRACE_CAMERA)for(const [problem,example] of this.examples)console.log(problem,example);
 }
}
