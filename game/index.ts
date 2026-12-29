import type {Mark} from './practice';
import {facePlates} from './faces';
import { configure } from './effects';
import { City,inZone } from './space';
import { MovingCity,Sparks } from './living';
import { Kernel } from './kernel';
import { R,R0,C,L } from './schema';
import { Queue,kit,type Renderer } from './mesh';
import { webgpu } from './webgpu';
import { webgl } from './webgl';
import { prints } from './prints';
import {Playback,FrameGate} from './playback';
import {Layout} from './layout';
import { Input,keyRise } from './input';
import { Chase,clamp } from './camera';
import { Profile } from './save';
import { Run } from './mission';
import { Atlas } from './map';
import { Radio } from './audio';
import {RideHistory} from './history';
import { Photo } from './photo';
import {loadPacer} from './pacer';
import type {Opponent} from './racefile';
import { Menu } from './menu';
import { Markers } from './marks';
import { HUD } from './hud';
import { paint,type Design } from './studio';
import { spawn,type Activity } from '../worlds/courses';
export {showroom} from './showroom';
import {collectMoves} from './moves';
import {wardrobeView} from './showroom';
import { crew,districts } from '../website/lib/catalog';

const fixedStep=1/120;
export async function start(root:HTMLElement){
 const canvas=root.querySelector<HTMLCanvasElement>('#stage')!;
 const ui=root.querySelector<HTMLElement>('#ui')!;
 const load=root.querySelector<HTMLElement>('#loader')!;
 const progress=(pct:number,msg:string)=>{
  load.hidden=false;load.querySelector('output')!.textContent=msg;load.querySelector('progress')!.value=pct;
 };
 progress(8,'Threading the wheel frames…');
 const player=new Profile(),city=new City(),data=player.data;
 const select=location.hash.match(/^#skater-([0-9]|1[01])$/);
 if(select)data.skater=Number(select[1]);
 const pierStart=location.hash==='#breakwater';
 const initial=pierStart?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??data.latestZone);
 let pct=12;
 const stage=async<T>(p:Promise<T>,message:string)=>{
  const result=await p;progress(pct+=15,message);return result;
 };
 const [k,meshes,,sheets]=await Promise.all([
  stage(Kernel.load(),'Checking the bearings…'),stage(kit(),'Fitting the skates…'),
  stage(city.load(initial),'Opening '+districts[initial].name+'…'),stage(prints(),'Hanging the signs…')
 ]);
 const living=new MovingCity(k),sparks=new Sparks(),run=new Run(k,player),radio=new Radio(player,initial);
 const atlas=new Atlas(city,run),markers=new Markers(city,run,sparks);
 const q=new Queue(),camera=new Chase(),events=new AbortController();
 const history=new RideHistory();
 const playback=new Playback(),gate=new FrameGate(),wardrobe=new FrameGate();
 const input=new Input(canvas,events.signal),hud=new HUD(ui,input,radio,markers,atlas);
 const redraw=(sheet:number,d:Design)=>{
  sheets[sheet].getContext('2d')!.resetTransform();
  paint(sheets[sheet],d);
 };
 for(const [id,d] of Object.entries(data.murals))redraw(+id+48,d);
 if(data.designs.length)redraw(47,data.designs.at(-1)!);
 progress(81,'Preparing lights and outlines…');
 let driver:Renderer|undefined;
 if(player.settings.renderer!=='webgl'){
  try{driver=await webgpu(canvas,meshes,sheets,player.settings.renderer==='webgpu')}
  catch(e){console.warn('WebGPU setup failed. Retrying with WebGL 2.',e)}
 }
 if(!driver&&player.settings.renderer==='webgpu')hud.notice('WebGPU unavailable • using WebGL 2',5);
 const gfx=driver||webgl(canvas,meshes,sheets);
 const prepFace=facePlates(gfx,sheets);
 const soft=gfx.software;
 let worldTime=0,here=initial,day=0,rain=0,skyReady=false;
 let last=performance.now(),debt=0,handle=0,frames=0,elapsed=0,fps=0,stopped=false;
 let signedA=0,signedB=0;
 let savedAt=0,bank=0,distance=0,lights=player.lights,lastGood=[...spawn(initial),0],safeAge=0;
 const bankChanges=()=>{
  const p=k.rider;
  if(p[R.clean_a]!==signedA||p[R.clean_b]!==signedB){
   signedA=p[R.clean_a];signedB=p[R.clean_b];
   if(collectMoves(p,data.stamps))player.save();
  }
  data.total+=Math.max(0,p[R.bank]-bank);bank=p[R.bank];
  data.best=Math.max(data.best,p[R.best]);
  data.far+=Math.max(0,p[R.distance]-distance);distance=p[R.distance];
 };
 const set=()=>{
  const s=player.settings;
  player.apply(k.rider,k.outfit);
  prepFace(k.outfit);
  if(input.layout.data!==data.layout)input.layout=new Layout(data.layout);
  input.invert=s.invert;input.sensitivity=s.sensitivity;
  input.reader.dead=clamp(s.deadzone*.01,.04,.38);
  input.reader.viewDead=clamp(s.viewDeadzone*.01,.04,.38);
  input.reader.response=s.response;
  input.vibration=s.vibration&&!s.reduced;input.autoPush=s.autoPush;
  input.floating=s.floating;input.stickRight=s.stickRight;
  camera.fov=s.fov;camera.reduced=s.reduced;
  hud.settings();radio.settings();player.save();
 };
 const place=(pos:number[],yaw=0)=>{
  const p=k.rider;
  p[R.x]=pos[0];p[R.y]=pos[1];p[R.z]=pos[2];p[R.yaw]=p[R.travel]=yaw;
  lastGood=[pos[0],pos[1],pos[2],yaw];history.clear();
  playback.ready=false;camera.first=true;input.tilt=input.orbit=0;sparks.particles=[];
 };
 const reset=(zone:number,event?:Activity,replay:boolean|Opponent=false,initial=false,pier=false,mark?:Mark,pacer?:Opponent)=>{
  bankChanges();here=zone;hud.onZone(zone,true);
  bank=distance=0;k.rider.set(mark?.approach??R0);run.event=undefined;run.opponent=undefined;run.pacer=undefined;markers.practice=mark;
  if(event){run.start(event,replay,pacer);markers.tracing=false;markers.draft=[];markers.pin=undefined}
  if(mark){
   const p=mark.approach;
   place([p[R.x],p[R.y],p[R.z]],p[R.yaw]);
   k.rider[R.travel]=p[R.travel];
  }else if(pier)place([-296.5,0,101.8],-2.74);
  else place(event?.start??spawn(zone),event?.yaw);
  player.apply(k.rider,k.outfit);
  prepFace(k.outfit);
  player.visit(zone);radio.follow(zone,!!event);city.key=Infinity;
  safeAge=0;markers.near=-1;
  if(!initial)hud.notice(mark?'Back on your line':event?event.title:districts[zone].name,mark ? .9 : 2);
 };
 const go=async(zone:number,event?:Activity,ghost:boolean|Opponent=false,pier=false)=>{
  menu.busy=true;input.clear();
  if(!city.zones.has(zone))progress(57,'Catching the tram to '+districts[zone].name+'…');
  const challenge=event?.rival!==undefined&&!ghost?event:undefined;
  const delay=challenge&&city.zones.has(zone)?
   setTimeout(()=>progress(74,'Tuning in to '+crew[challenge.rival!].nick+'…'),200):undefined;
  try{
   const [,pacer]=await Promise.all([city.load(zone),challenge?loadPacer(challenge):undefined]);
   if(stopped)return;
   reset(zone,event,ghost,false,pier,undefined,pacer);
   if(challenge&&!pacer)hud.notice('Crew recording offline  /  Time trial');
   menu.busy=false;menu.close();last=performance.now();debt=0;
  }catch{
   menu.busy=false;menu.close();hud.notice('Travel failed. Check your connection and try again.');
  }finally{clearTimeout(delay);load.hidden=true}
 };
 // A retry uses an already loaded district. Keep live steering held, but
 // never feed buffered taps from the old line into the new one.
 const restart=()=>{
  const event=run.event,mark=event?undefined:markers.practice;
  reset(event?.zone??mark?.zone??here,event,run.opponent??run.replay,false,false,mark,run.pacer);
  if(menu.open)menu.close();
  else input.discardEdges();
  last=performance.now();debt=0;
 };
 const fullscreen=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen({navigationUI:'hide'})}
  catch{hud.notice('Fullscreen unavailable. Use your browser’s fullscreen control.')}
 };
 const print=(d:Design,index:number)=>{
  data.designs=data.designs.filter(p=>p.name!==d.name).slice(-11);
  data.designs.push(d);redraw(47,d);gfx.update(47,sheets[47]);
  if(index<0){hud.notice('Saved to sketchbook   /   Equip in Crew');player.save();return}
  const newWall=!data.murals[index];data.murals[index]=d;lights=player.lights;
  redraw(48+index,d);gfx.update(48+index,sheets[48+index]);
  if(newWall)k.e.ac_reward(k.p,55,325);
  const p=k.rider;
  sparks.burst(p[R.x],p[R.y]+1.32,p[R.z],0x1affcb,41,2.2);radio.sparkle();
  const done=lights[here]===7;
  hud.notice(done?'Circuit live  /  The neighborhood is back':newWall?'Light rail and lift active  /  +3 rep':'Remix updated',4);
  if(done&&!run.event)radio.follow(here,false,true);
  player.save();
 };
 const photo=new Photo(hud,camera,history,events.signal);
 const menu=new Menu(hud,{go,restart,set,fullscreen,print,photo:()=>photo.open(),renderer:()=>gfx.name});
 reset(initial,undefined,false,true,pierStart);set();
 if(player.error)hud.notice(player.error,8);
 input.isMenu=()=>menu.open||menu.busy||photo.active;
 input.command=key=>photo.active?photo.key(key):menu.command(key);
 input.tracing=()=>markers.tracing;
 input.unlock=()=>radio.unlock(!input.gamepad);
 radio.blocked=()=>hud.notice('Tap the street or press a key to enable sound',6);
 // The pause menu hides the HUD. Keep device status above either layer.
 const status=document.createElement('div');
 status.className='device-notice';status.hidden=true;status.setAttribute('role','status');
 ui.append(status);
 let dismiss=0;
 const announce=(message:string)=>{
  clearTimeout(dismiss);status.textContent=message;status.hidden=false;
  dismiss=window.setTimeout(()=>{status.hidden=true},4200);
 };
 events.signal.addEventListener('abort',()=>{clearTimeout(dismiss);status.remove()});
 input.mouse.report=announce;
 input.disconnected=()=>{
  if(!menu.open&&!photo.active)menu.show('Ride');
  announce('Controller disconnected. Reconnect or use another input.');
 };
 input.deviceChange=mode=>{
  if(mode==='xbox'&&!status.hidden)announce('Controller connected');
  hud.settings();menu.mode(mode);photo.controls();
 };
 input.navigate=s=>photo.active?photo.navigate(s):menu.navigate(s);
 const pause=()=>{
  if(!photo.active&&!menu.open&&!menu.busy&&k.rider[R.distance]>1)menu.show('Ride');
  player.save();input.clear();
 };
 const opts={signal:events.signal};
 window.addEventListener('online',()=>city.reconnect(),opts);
 window.addEventListener('pagehide',()=>player.save(),opts);
 window.addEventListener('resize',()=>menu.canvas(),opts);
 canvas.addEventListener('graphics-lost',()=>{
  player.settings.renderer='webgl';player.save();location.reload();
 },opts);
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();pause();progress(80,'Restoring graphics…')},opts);
 canvas.addEventListener('webglcontextrestored',()=>location.reload(),opts);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){pause();radio.ctx?.suspend().catch(()=>{})}
  else{radio.ctx?.resume().catch(()=>{});last=performance.now()}
 },opts);
 let rollingQuality=soft?1:3,slow=0,fast=0,compact=soft;
 let lastInput=last,sincePaint=0;
 const tick=(now:number)=>{
  if(stopped)return;
  handle=requestAnimationFrame(tick);
  const settings=player.settings;
  input.poll(clamp((now-lastInput)/1000,0,.096));lastInput=now;
  menu.sticks?.refresh();
  const cap=[0,30,60,120][settings.cap];
  let show=true;
  const wallDelta=Math.max(0,(now-last)/1000);
  const dt=Math.min(.125,wallDelta);
  if(photo.active){
   debt=0;last=now;sincePaint=0;gate.reset();
   if(document.hidden)return;
   photo.advance(dt);
   if(!photo.dirty)return;
  }else if(menu.open||menu.busy||document.hidden){
   debt=0;last=now;sincePaint=0;gate.reset();
   if(!menu.hasModel||document.hidden)return;
   if(!wardrobe.due(now,cap===30?30:60))return;
   menu.canvas();
  }else{
   // Poll and tick the skater at the display cadence, even with a low graphics cap.
   show=gate.due(now,cap);
   sincePaint+=dt;elapsed+=Math.max(0,now-last);if(show)frames++;last=now;
   if(elapsed>950){
    fps=Math.round(frames*1000/elapsed);frames=elapsed=0;
    if(!settings.quality){
     const expected=cap||60;
     slow=fps<Math.min(42,expected*.78)?slow+1:0;
     fast=fps>=Math.min(57,expected*.96)?fast+1:0;
     if(slow>=2&&rollingQuality>1){rollingQuality--;slow=0}
     if(fast>=10&&rollingQuality<3){rollingQuality++;fast=0}
     if(rollingQuality===1&&slow>=2&&fps<24)compact=true;
     if(fast>=6&&!soft)compact=false;
    }
   }
  }
  const quality=photo.active?Math.max(settings.quality,soft?2:3):settings.quality||rollingQuality;
  const conserve=compact&&quality===1&&!settings.quality&&!menu.hasModel&&!photo.active;
  const shadow=[0,conserve?256:512,1024,2048,3072][quality];
  const px=canvas.clientWidth||1,py=canvas.clientHeight||1;
  const scale=menu.hasModel&&!soft?Math.min(2.3,1680/Math.max(px,py)):Math.min([1,1,1,1.5,2][quality],devicePixelRatio,[0,conserve?640:1040,1480,2272,3240][quality]/Math.max(px,py));
  const w=Math.max(1,Math.round(px*scale)),h=Math.max(1,Math.round(py*scale));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  q.clear();
  let view:Float32Array,shotTime=worldTime;
  let p=k.rider;
  if(photo.active){
   const limit=conserve?108:[0,141,192,247,315][quality];
   const sample=photo.replay.enabled?history.frame(photo.replay.cursor):undefined;
   if(sample){p=sample.pose;shotTime=sample.time}
   living.sample(city,q,shotTime,lights,limit,p,photo.subject?photo.range+Math.abs(photo.pan)+2:0);
   if(photo.subject)q.add(k.figure(sample?.pose));
   view=photo.view(k,w/h,sample?.day??day,sample?.rain??rain,sample?.pose);
   living.crowd.draw(q,view,p,true);
   living.backdrop.draw(q,view,550);city.draw(q,view,limit);
   if(photo.subject&&!sample)sparks.update(0,q,k.rider,k.outfit[L.trail],settings.reduced);
  }else if(menu.hasModel){
   view=menu.tab==='Tricks'?menu.book.render(q,w/h,now,menu.angle,menu.elevation):wardrobeView(k,q,w,h,menu,settings.reduced?0:now*.001);
  }else{
   // Slow only the lesson clock. The controller, UI, camera and graphics
   // stay at the player's display cadence at every lesson speed.
   const pace=run.event?.steps?1-.25*settings.lessonSpeed:1;
   const zone=city.stream(p[R.x],p[R.z],p[R.speed],p[R.travel]);
   const crossed=inZone(p[R.x],p[R.z]);
   const waiting=crossed>=0&&!city.zones.has(crossed);
   if(waiting){
    debt=0;input.discardEdges();
    const title=districts[crossed].name;
    const key=hud.touch?'Minimap':input.gamepad?'View':input.layout.key('map');
    hud.notice(city.retrying(crossed)?'Reconnecting to '+title+'   /   '+key+' for travel':'Opening '+title+'…',.75);
   }else{worldTime+=dt*pace;data.minutes+=dt/60;debt+=dt*pace}
   if(zone!==here&&city.zones.has(zone)&&crossed>=0){
    here=zone;player.visit(here);hud.onZone(here);radio.follow(here,!!run.event);
    if(!data.seen.includes('district-'+zone)){data.seen.push('district-'+zone);k.e.ac_reward(k.p,56,242)}
   }
   const limit=conserve?108:[0,141,192,247,315][quality];
   living.sample(city,q,worldTime,lights,limit,undefined,show?13:0);
   if(!p.length)p=k.rider;
   const go=input.gas>0||(input.pending?.gas??0)>0||input.pressed!==0||input.held!==0;
   const ticks=Math.floor(debt/fixedStep);
   const steer=ticks?input.look/ticks:0;
   if(ticks)input.look=0;
   const land=p[R.land_count],trick=p[R.serial],fail=p[R.fail_count],rail=p[R.rail_count];
   const stops=run.signals.length;
   while(debt>=fixedStep){
    const next=inZone(p[R.x],p[R.z]);
    if(next>=0&&!city.zones.has(next)){debt=0;break}
    p[R.grip]=1-rain*.15;
    playback.capture(p);
    const action=input.pending;
    p[R.key_rise]=input.keySteering?keyRise[settings.keyCurve]:0;
    p[R.push_zone]=input.straight(settings.straight);
    k.step(action?.gas??input.gas,action?.turn??input.turn,input.held|input.pressed,input.pressed,steer);
    if(run.event)run.tick(lights[run.event.zone],go,p);
    input.consume();debt-=fixedStep;
    history.push(p,worldTime-debt,day,rain);
    if(run.event&&run.state[C.outcome])break;
   }
   if(stops<run.signals.length){
    if(run.signals[stops]){
     hud.notice(run.state[C.extension]?'+6s   /   Live signal':'Live signal',2.2);
     if(!settings.reduced)sparks.burst(p[R.x],p[R.y]+1.4,p[R.z],0x35ffbc,32,2.3);
     radio.sparkle();
    }else hud.notice('Missed signal   /   Keep rolling',1.9);
   }
   safeAge+=dt;
   if(p[R.mode]===0&&p[R.y]>=-.4&&inZone(p[R.x],p[R.z])>=0&&safeAge>1.8){
    lastGood=[p[R.x],p[R.y]+.1,p[R.z],p[R.yaw]];safeAge=0
   }
   if(p[R.y]<-5&&p[R.vy]<0){
    place(lastGood,lastGood[3]);p[R.vy]=p[R.mode]=p[R.speed]=p[R.trick_left]=p[R.flip]=p[R.spin]=p[R.airtime]=p[R.combo]=p[R.chain]=0;
    p[R.blend]=p[R.recoil_x]=p[R.recoil_y]=p[R.recoil_z]=p[R.chain_wait]=p[R.buffer]=p[R.grade_x]=p[R.grade_z]=0;
    p[R.pending_a]=p[R.pending_b]=0;
    p[R.pivot]=p[R.pivot_wait]=0;p[R.multiplier]=1;p[R.fail_count]++;hud.notice('Back on dry land');
   }
   const night=settings.weather?+(settings.weather===2):clamp((.25-.85*Math.cos(worldTime*.012))+(here===1?.93:0),0,1);
   const wet=settings.weather?+(settings.weather===3):clamp((Math.sin(worldTime*.033-1)-.69)*3.42,0,1);
   // A saved night ride opens in the dark. Reduced motion applies a
   // manual sky change immediately. Otherwise fade in real seconds,
   // independent of the cap on the amount of physics work in one frame.
   if(!skyReady||settings.reduced&&settings.weather){
    day=night;rain=wet;skyReady=true;
   }else{
    day+=(night-day)*-Math.expm1(-wallDelta*1.45);
    rain+=(wet-rain)*-Math.expm1(-wallDelta*.85);
   }
   if(p[R.fail_count]!==fail)input.rumble(.61,149);
   else if(p[R.rail_count]!==rail)input.rumble(.47,72);
   else if(p[R.land_count]!==land)input.rumble(.34,54);
   else if(p[R.serial]!==trick)input.rumble(.21,42);
   const smooth=playback.present(p,debt/fixedStep);
   view=camera.update(k,input,dt,w/h,smooth);
   view[40]=day;view[41]=rain;view[42]=settings.reduced?0:smooth[R.thrust]+Math.max(0,p[R.speed]-18)*.036;
   view[43]=settings.reduced?0:radio.peak;
   if(show){living.crowd.draw(q,view,smooth);living.backdrop.draw(q,view,550);city.draw(q,view,limit);q.add(k.figure(smooth))}
   if(!p.length){p=k.rider;view=k.camera}
   markers.sample(q,p,worldTime,dt,here);
   if(show)run.draw(q,smooth,worldTime,debt-fixedStep);
   if(p[R.y]<-1&&here===2&&p[R.y]>-1.35&&p[R.speed]>4&&!settings.reduced){
    sparks.burst(p[R.x],-.96,p[R.z],0x97f3ff,3,.56)
   }
   if(show)sparks.update(sincePaint*pace,q,smooth,k.outfit[L.trail],settings.reduced);
   radio.update(p,dt,run.event?run.state[C.reached]:0,markers.venue);
   if(show&&quality===1){
    view[45]=h;view[46]=shadow;
    q.cull(view,meshes,conserve?2.5:1.15);
   }
   if(show){hud.draw(p,view,sincePaint,fps,gfx.name,q.groups.reduce((n,b)=>n+b.n,0));sincePaint=0}
   const result=run.finish();bankChanges();
   if(result){radio.follow(here,false);menu.call(result.event,result)}
   if(worldTime-savedAt>11){player.save();savedAt=worldTime}
  }
  if(!show)return;
  view[35]=photo.active?shotTime:worldTime;
  view[44]=w;view[45]=h;view[46]=shadow;view[47]=[0,.78,.94,1,1.25][quality];
  configure(view,photo.active?{...settings,effects:photo.flags,exposure:photo.exposure}:settings,quality,menu.hasModel);
  gfx.draw(view,q);
  if(photo.active)photo.rendered();
 };
 const dispose=()=>{
  stopped=true;cancelAnimationFrame(handle);player.save();events.abort();radio.close();gfx.dispose();
  ui.replaceChildren();
 };
 try{tick(performance.now())}catch(e){dispose();throw e}
 load.hidden=true;canvas.focus({preventScroll:true});
 return dispose;
}

