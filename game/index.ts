import { City,nearest } from './space';
import { MovingCity,Sparks } from './living';
import { districts } from '../website/lib/catalog';
import { Kernel } from './kernel';
import { R,R0 } from './schema';
import { Queue,kit } from './mesh';
import { webgl } from './webgl';
import { prints } from './prints';
import { Input } from './input';
import { Chase } from './camera';
import { tricks,modes,number } from './tricks';

export async function start(root:HTMLElement) {
 const canvas=root.querySelector('canvas')!;
 const ui=root.querySelector<HTMLElement>('#ui')!;
 const load=root.querySelector<HTMLElement>('#loader')!;
 const progress=(pct:number,msg:string)=>{
  load.querySelector('output')!.textContent=msg;
  load.querySelector('progress')!.value=pct;
 };
 progress(15,'Threading the wheel frames…');
 const city=new City();
 const initial=Number(location.hash.match(/^#zone-(\d)$/)?.[1]||0)%7;
 const [k,meshes,,sheets]=await Promise.all([Kernel.load(),kit(),city.load(initial),prints()]);
 const living=new MovingCity(k), sparks=new Sparks();
 progress(76,'Warming the pavement…');
 const gfx=webgl(canvas,meshes,sheets);
 const q=new Queue(),camera=new Chase(),events=new AbortController();
 const input=new Input(canvas,events.signal);
 const ctx=canvas.getContext('webgl2')!;
 const debug=ctx.getExtension('WEBGL_debug_renderer_info');
 const soft=!!debug&&/swiftshader|llvmpipe|software/i.test(ctx.getParameter(debug.UNMASKED_RENDERER_WEBGL));
 let time=0,here=initial;
 const spawn=()=>{
  k.rider.set(R0);k.rider[R.z]=districts[here].z+(here===6?93:97);k.rider[R.x]=districts[here].x;k.rider[R.y]=here===6?16:0;
  camera.first=true;
 };
 spawn();
 input.command=key=>{if(key==='KeyR')spawn()};
 ui.innerHTML='<div id="first-hud">Old Quarter <div>Prism Bay</div></div>';
 const hud=ui.querySelector<HTMLElement>('div div')!;
 let last=performance.now(),debt=0,handle=0,frames=0,elapsed=0,fps=0;
 const tick=(now:number)=>{
  const size=soft?Math.min(1,880/canvas.clientWidth):Math.min(1.6,devicePixelRatio);
  const w=Math.max(1,Math.round(canvas.clientWidth*size)),h=Math.max(1,Math.round(canvas.clientHeight*size));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const dt=Math.max(0,Math.min(.15,(now-last)/1000));
  elapsed+=now-last;frames++;
  if(elapsed>700){fps=Math.round(frames*1000/elapsed);frames=elapsed=0}
  last=now;debt+=dt;
  input.poll(dt);time+=dt;
  here=city.stream(k.rider[R.x],k.rider[R.z]);
  q.clear();
  const limit=soft?145:260;
  living.sample(city,q,time,[],limit);
  while(debt>=1/120){
   k.step(input.gas,input.turn,input.held,input.pressed,input.look);
   input.pressed=input.look=0;
   debt-=1/120;
  }
  if(k.rider[R.y]<-15)spawn();
  const p=k.rider;
  const view=camera.update(k,input,dt,w/h);
  view[35]=now/1000;view[42]=p[R.boosted];
  view[44]=w;view[45]=h;view[46]=soft?512:2048;view[47]=soft?.78:1;
  city.draw(q,view,limit);q.add(k.figure());
  sparks.update(dt,q,p,k.outfit[12],false);
  gfx.draw(view,q);
  hud.parentElement!.firstChild!.textContent=districts[here].name;
  hud.textContent=modes[p[R.mode]]+' • '+Math.round(p[R.speed]*3.6)+' km/h  '+number(p[R.combo]+p[R.bank])+'  '+tricks[p[R.last]]+' '+fps+' fps';
  handle=requestAnimationFrame(tick);
 };
 tick(performance.now());
 load.hidden=true;
 canvas.focus({preventScroll:true});
 return ()=>{cancelAnimationFrame(handle);events.abort();gfx.dispose()};
}
