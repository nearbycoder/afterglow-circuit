import {facePlates} from './faces';
import {configure} from './effects';
import {Kernel} from './kernel';
import {R,R0} from './schema';
import {Queue,kit,type Renderer} from './mesh';
import {webgpu} from './webgpu';
import {webgl} from './webgl';
import {prints} from './prints';
import {Profile,emptySave} from './save';
import {crew} from '../website/lib/catalog';

export interface Pose {angle:number,elevation:number,zoom:number}
export function wardrobeView(k:Kernel,q:Queue,w:number,h:number,menu:Pose,age:number){
 const p=k.rider;
 let view:Float32Array;
 const hold=p.slice();
 p.set(R0);p[R.yaw]=menu.angle;p[R.age]=age;
 const pose=k.figure();q.add(pose);k.rider.set(hold);
 q.part(0,0,-.13,0,8,.25,8,0xfbde00);
 q.part(0,0,2,-2.9,12,7,.1,0x0f53e5,12);
 q.part(7,0,.006,0,2.04,.4,2.04,0x201933);
 q.part(21,-.2,1.38,-2.4,3.28,3.28,.07,0xffea1b,12,0,0,.29);
 const z=menu.zoom,theta=menu.elevation;
 const range=Math.max([3.42,.984,1.91,1.35][z],[1.72,.99,1.73,1.36][z]*h/w);
 let cx=0,cy=[1.105,1.834,1.33,.384][z],cz=0;
 // Use the centre of the animated skull so a close-up follows the idle pose.
 if(z===1)for(let i=0;i<pose.length;i+=20){
  if(pose[i+15]!==18)continue;
  cx=pose[i+3];cy=pose[i+7]+.041;cz=pose[i+11];break;
 }
 view=k.frame(cx,cy+Math.sin(theta)*range,cz+Math.cos(theta)*range,0,theta,w/h,.741,4);
 view[40]=view[41]=view[42]=0;
 return view;
}

// The website only loads the rig when someone requests it. It has no live
// district, audio engine, frame input, or writes to the player's profile.
export async function showroom(canvas:HTMLCanvasElement,signal:AbortSignal){
 const [k,meshes,sheets]=await Promise.all([Kernel.load(),kit(),prints()]);
 if(signal.aborted)return;
 let gpu:Renderer|undefined;
 try{gpu=await webgpu(canvas,meshes,sheets)}catch{/* fall through to GL */}
 const gfx=gpu||webgl(canvas,meshes,sheets);
 if(signal.aborted){gfx.dispose();return}
 const q=new Queue(),profile=new Profile();
 profile.data=emptySave();
 const prep=facePlates(gfx,sheets),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let last=-1000,handle=0,visible=false,active=-1;
 const pose={angle:2.85,elevation:.045,zoom:0};
 let dirty=true;
 function draw(now:number){
  if(signal.aborted||!visible)return;
  handle=requestAnimationFrame(draw);
  if(!dirty&&(reduce.matches||now-last<(gfx.software?80:31)))return;
  if(active<0)return;
  dirty=false;last=now;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(gfx.software?1:2,(gfx.software?576:1160)/Math.max(w,h));
  const width=Math.round(w*scale),height=Math.round(h*scale);
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  q.clear();
  const age=reduce.matches?0:now*.001;
  const view=wardrobeView(k,q,width,height,pose,age);
  view[35]=age;view[44]=width;view[45]=height;view[46]=gfx.software?512:1536;view[47]=1;
  configure(view,profile.settings,gfx.software?1:3,true);
  gfx.draw(view,q);
 }
 const observe=new IntersectionObserver(entries=>{
  visible=entries.at(-1)!.isIntersecting;
  cancelAnimationFrame(handle);
  if(visible){dirty=true;handle=requestAnimationFrame(draw)}
 });
 const size=new ResizeObserver(()=>{dirty=true});
 observe.observe(canvas);size.observe(canvas);
 signal.addEventListener('abort',()=>{
  cancelAnimationFrame(handle);observe.disconnect();size.disconnect();gfx.dispose();
 },{once:true});
 return (id:number,update:Pose)=>{
  if(signal.aborted||!crew[id])return;
  if(id!==active){
   active=id;profile.data.skater=id;
   profile.apply(k.rider,k.outfit);prep(k.outfit);
  }
  Object.assign(pose,update);dirty=true;
 };
}
