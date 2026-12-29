import {nextRace} from './pacer';
import {nextRelay} from '../worlds/relays';
import {nextLesson} from '../worlds/lessons';
import {menuTaps} from './input';
import {TouchGrid,touchPage} from './touch-grid';
import {Capture,controlPage} from './rebind';
import {layoutDefaults} from './layout';
import {attachPack} from './offline';
import {StickTest,stickPage} from './sticks';
import {feedback} from './controller';
import {button,Button,promptRow,type PadState,type Device} from './bindings';
import {moveFocus,nav,aim,focusFirst,pointCursor,scroll,PadKeyboard} from './navigation';
import type {Opponent} from './racefile';
import {Exchange} from './exchange';
import {TrickBook} from './trickbook';
import {campaign,activities,customEvent,endless,safeCourse,spawn,walls,type Activity,type Course} from '../worlds/courses';
import {districts} from '../website/lib/catalog';
import {type Profile,type Save,readSave,closet,defaults,requirement} from './save';
import {type Result} from './mission';
import {icon,type HUD} from './hud';
import {studio,fresh,type Design} from './studio';
import {heads,dialogue,collection,settings,instructions} from './book';
import {ride,gear,lines,jobs,cityPage} from './pages';
import {decodeCode,encodeCode} from './share';
import {asset} from './kernel';
import {R} from './schema';

export interface Host {
 restart:()=>void;
 go:(zone:number,event?:Activity,ghost?:boolean|Opponent,pier?:boolean)=>void;
 set:()=>void;
 print:(d:Design,wall:number)=>void;
 fullscreen:()=>void;
 photo:()=>void;
 renderer:()=>string;
}
const tabs=['Ride','Map','Jobs','Crew','Studio','Routes','Records','Settings','Help'] as const;
type Page=typeof tabs[number]|'Call'|'Controls'|'Tricks'|'Sticks'|'Touch';
export class Menu {
 box:HTMLElement;
 player:Profile;
 tab:Page='Ride';
 open=false;
 zone=0;chapter=0;category:'story'|'side'|'lessons'|'relays'|'races'='story';slot=0;
 angle=2.85; elevation=.045; zoom=0;
 busy=false;
 readonly book:TrickBook;
 private exchange:Exchange;
 private previous:'Ride'|'Help'|'Crew'='Ride';
 private board=new PadKeyboard();
 private capture:Capture;
 sticks?:StickTest;
 private grid?:TouchGrid;
 private back:'Help'|'Settings'='Settings';
 private incoming?:Save;
 private mapPin?:ReturnType<typeof pointCursor>;
 private painting?:ReturnType<typeof studio>;
 event?:Activity;result?:Result;
 confirmation='';
 constructor(readonly hud:HUD,readonly host:Host){
  this.exchange=new Exchange(hud.hints.run);
  this.book=new TrickBook(hud);
  this.box=hud.dialog;this.player=hud.hints.run.player;
  this.capture=new Capture(this.box,hud.input,layout=>{
   this.player.data.layout=layout;this.host.set();this.show('Controls',true);
  });
  menuTaps(this.box);
  this.box.onclick=e=>{
   const target=(e.target as Element).closest<HTMLElement>('[data-act]');
   if(target){this.act(target.dataset.act!,target);return}
   if(e.target===this.box&&this.tab!=='Studio')this.close();
  };
  this.box.onchange=e=>{
   const target=e.target as HTMLSelectElement;
   if(target.dataset.select)this.select(target.dataset.select,+target.value);
  };
  this.box.oninput=e=>{
   const target=e.target as HTMLInputElement;
   if(target.dataset.fx!==undefined){
    const bit=1<<Number(target.dataset.fx);
    const s=this.player.settings;
    s.effects=target.checked?s.effects|bit:s.effects&~bit;
    this.host.set();
   }
   const id=target.dataset.set;
   if(id){
    const value=target.type==='checkbox'?target.checked:+target.value;
    Object.assign(this.player.settings,{[id]:value});
    if(target.nextElementSibling)target.nextElementSibling.textContent=String(value);
    this.host.set();
   }
  };
 }
 get markers(){return this.hud.hints}
 get run(){return this.markers.run}
 get playerZone(){return this.hud.zone}
 get hasModel(){return this.open&&(this.tab==='Crew'||this.tab==='Tricks')}
 close(){
  if(this.busy)return;
  this.capture.cancel();this.board.close();this.mapPin=this.painting=undefined;
  this.book.detach();this.sticks=undefined;
  this.box.hidden=true;this.box.replaceChildren();this.open=false;
  this.hud.el.hidden=this.hud.hide;this.hud.radio.pause(false);this.hud.input.clear();
  this.canvas();
  this.hud.input.canvas.focus({preventScroll:true});this.host.set();
 }
 canvas(){
  const stage=this.hud.input.canvas;
  if(this.hasModel){
   const rect=this.box.querySelector('#model')?.getBoundingClientRect();
   if(rect&&rect.width&&rect.height){
    const bounds=this.box.querySelector('.menu-body')!.getBoundingClientRect();
    const top=Math.max(0,bounds.top-rect.top);
    const bottom=rect.height-Math.max(0,rect.bottom-bounds.bottom);
    stage.style.cssText=`top:${rect.top}px;left:${rect.left}px;width:${rect.width}px;height:${rect.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${top}px,100% ${top}px,96% ${Math.max(top,bottom)}px,0% ${Math.max(top,bottom)}px);`;
   }
  }else if(stage.hasAttribute('style'))stage.removeAttribute('style');
 }
 show(tab:Page,keep=false){
  if(this.busy)return;
  this.capture.cancel();
  if(!this.open){
   this.zone=this.playerZone;this.chapter=Math.min(7,Math.floor(this.player.stage/7));
   this.category=tab==='Call'&&this.event?.rival!==undefined?'races':tab==='Call'&&this.event?.stations?'relays':tab==='Call'&&this.event?.steps?'lessons':'story';
   this.hud.input.clear();this.hud.radio.pause(true);
   this.open=true;this.hud.el.hidden=true;this.box.hidden=false;
   this.player.save();
  }
  if(!keep)this.confirmation='';
  const prev=this.box.querySelector('.menu-body');
  const focus=prev&&keep?Array.from(prev.querySelectorAll('button,input,select,textarea')).indexOf(document.activeElement as Element):-1;
  this.incoming=undefined;this.sticks=undefined;this.grid=undefined;
  if(tab!=='Tricks')this.book.detach();
  this.tab=tab;this.mapPin=this.painting=undefined;
  const y=keep?(this.box.querySelector('.menu-body')?.scrollTop||0):0;
  const p=this.player;
  let body='';
  switch(tab){
   case 'Ride':body=ride(this.hud,this.playerZone);break;
   case 'Map':body=cityPage(this.hud,this.zone);break;
   case 'Jobs':body=jobs(p,this.zone,this.chapter,this.category);break;
   case 'Tricks':body=this.book.page();break;
   case 'Crew':body=gear(p,this.slot,this.zoom);break;
   case 'Studio':body=heads('Remix studio',this.markers.near>=0?'Wall '+(this.markers.near+1)+'   /   '+districts[this.playerZone].name:'Sketchbook   /   '+p.data.designs.length+' of 12')+'<div id="ink-panel"></div>';break;
   case 'Routes':body=lines(this.hud,this.exchange.panel());break;
   case 'Records':body=collection(p);break;
   case 'Settings':body=settings(p,this.hud.radio,this.host.renderer());break;
   case 'Help':body=instructions(this.hud.input.layout);break;
   case 'Touch':body=touchPage();break;
   case 'Sticks':body=stickPage(p.settings);break;
   case 'Controls':body=controlPage(this.hud.input.layout);break;
   case 'Call':body=dialogue(this.event!,p,this.result);break;
  }
  this.box.innerHTML=`<div class="menu-frame ${tab==='Call'?'scene':''}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${asset('../art/ac.webp')}">
   <nav aria-label="Game menu">${tabs.map(t=>`<button data-act="tab-${t}" aria-pressed="${t===(tab==='Controls'||tab==='Sticks'||tab==='Touch'?this.back:tab==='Tricks'?this.previous:tab)}">${t}</button>`).join('')}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${icon('close')}</button>
  </div><div class="menu-body" data-page="${tab}">${body}</div><footer class="pad-guide"></footer></div>`;
  const q=<T extends HTMLElement>(s:string)=>this.box.querySelector<T>(s)!;
  if(tab==='Controls')q('.menu-body').before(q('.bind-info'));
  q('.menu-body').scrollTop=y;
  q<HTMLElement>('nav [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
  if(tab==='Routes')this.exchange.attach(this.box,()=>this.show('Routes',true));
  if(tab==='Map')this.map();
  if(tab==='Settings')attachPack(this.box);
  if(tab==='Touch')this.grid=new TouchGrid(q('.thumb-page'),this.hud.input.layout.touch,touch=>{
   p.data.layout={...p.data.layout,touch};this.host.set();
  });
  if(tab==='Sticks')this.sticks=new StickTest(q('.stick-test'),this.hud.input.reader,p.settings,this.host.set);
  if(tab==='Tricks')this.book.attach(this.box);
  if(this.hasModel){
   const pad=q('#model');
   let drag:number|undefined,lastX=0,lastY=0;
   pad.onpointerdown=e=>{
    if(drag!==undefined||e.button!==0)return;
    drag=e.pointerId;pad.setPointerCapture(drag);
    lastX=e.clientX;lastY=e.clientY;
   };
   pad.onpointermove=e=>{
    if(drag!==e.pointerId)return;
    this.angle-=(e.clientX-lastX)*Math.PI*1.8/pad.clientWidth;
    this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(e.clientY-lastY)*.006));
    lastX=e.clientX;lastY=e.clientY;
   };
   pad.onlostpointercapture=()=>{drag=undefined};
   pad.onkeydown=e=>{
    if(!e.code.startsWith('Arrow'))return;
    e.preventDefault();e.stopPropagation();
    if(e.code==='ArrowLeft')this.angle-=.17;
    if(e.code==='ArrowRight')this.angle+=.17;
    if(e.code==='ArrowUp')this.elevation=Math.min(.53,this.elevation+.045);
    if(e.code==='ArrowDown')this.elevation=Math.max(-.24,this.elevation-.045);
   };
  }
  if(tab==='Studio'){
   const index=this.markers.near;
   const d=p.data.murals[index]||p.data.designs.at(-1)||fresh(this.playerZone);
   this.painting=studio(q('#ink-panel'),d,p.data.designs,index,(design:Design)=>{
    this.host.print(design,index);this.close()
   });
  }
  this.mode(this.hud.input.device);this.canvas();
  const primary=this.box.querySelector<HTMLElement>('.main-action')||q<HTMLElement>('button[aria-pressed=true]');
  if(keep&&focus>=0&&(this.hud.input.gamepad||this.hud.input.device==='keyboard')){
   const next=q('.menu-body').querySelectorAll<HTMLElement>('button,input,select,textarea')[focus];
   if(next&&!next.matches(':disabled'))next.focus({preventScroll:true});
  }else if(tab==='Controls'){
   if(!keep)aim(q(this.hud.input.gamepad?'[data-act=pad-jump]':'[data-act=key-push]'));
  }
  else if(this.hud.input.gamepad)focusFirst(q('.menu-body'));
  else if(!keep)primary?.focus({preventScroll:true});
  if(keep&&tab==='Tricks'&&this.hud.input.device==='touch'&&this.box.querySelector('#model')!.getBoundingClientRect().bottom<105)q('.menu-body').scrollTop=0;
  if(keep&&tab==='Controls')q('.menu-body').scrollTop=y;
 }
 mode(device:Device){
  this.box.dataset.device=device;this.book.prompt();
  if(!this.open)return;
  const help=this.box.querySelector<HTMLElement>('[data-pen-help]');
  if(help)help.textContent=device==='xbox'?'RT draws. Steer with the right stick. Hold LT to aim slowly.':'Draw with a finger or mouse. Shapes stretch as you drag.';
  const bar=this.box.querySelector('.pad-guide');
  const body=this.box.querySelector<HTMLElement>('.menu-body');
  if(device==='xbox'&&bar&&body){
   const extras=this.tab==='Sticks'?promptRow(Button.Up,'Navigate')+promptRow(Button.X,'Measure'):
    this.tab==='Studio'?promptRow(Button.RS,'Aim')+promptRow(Button.RT,'Draw')+promptRow(Button.X,'Undo')+promptRow(Button.Y,'Save'):
    this.tab==='Tricks'?promptRow(Button.RS,'Rotate')+promptRow(Button.Y,'Play')+promptRow(Button.X,'Practice'):
    this.tab==='Crew'?promptRow(Button.RS,'Rotate')+promptRow(Button.Y,'Zoom'):
    this.tab==='Map'?promptRow(Button.RS,'Aim')+promptRow(Button.X,'Pin'):promptRow(Button.RS,'Scroll');
   bar.innerHTML=promptRow(Button.LB,'')+promptRow(Button.RB,'Tabs')+extras+promptRow(Button.A,'Select')+promptRow(Button.B,'Back');
   if(!body.contains(document.activeElement)){
    if(this.tab==='Controls')aim(body.querySelector<HTMLElement>('[data-act=pad-jump]')!);
    else focusFirst(body);
   }
  }
 }
 navigate(s:PadState){
  if(this.busy||!this.open||this.capture.poll(s)||this.board.navigate(s))return;
  if(button(s.edge,Button.Menu)||button(s.edge,Button.B)){
   if(this.tab==='Tricks'&&button(s.edge,Button.B))this.show(this.previous);
   else if(this.tab==='Call'&&this.result?.opponent&&button(s.edge,Button.B))this.show('Routes');
   else if(this.tab==='Call'&&this.event?.drill&&button(s.edge,Button.B))this.act('trickbook');
   else if((this.tab==='Controls'||this.tab==='Sticks'||this.tab==='Touch')&&button(s.edge,Button.B))this.show(this.back);
   else if(this.tab==='Call'&&button(s.edge,Button.B))this.show('Jobs');
   else this.close();
   return;
  }
  if(button(s.edge,Button.View)){this.tab==='Map'?this.close():this.show('Map');return}
  if(button(s.edge,Button.LB)||button(s.edge,Button.RB)){
   const step=button(s.edge,Button.LB)?-1:1;
   const page=this.tab==='Call'?'Jobs':this.tab==='Controls'||this.tab==='Sticks'||this.tab==='Touch'?this.back:this.tab==='Tricks'?this.previous:this.tab;
   this.show(tabs[(tabs.indexOf(page)+tabs.length+step)%tabs.length]);
   return;
  }
  const panel=this.box.querySelector<HTMLElement>('.menu-body')!;
  if(this.sticks){
   // Keep both axes free to test. Only the D-pad moves focus here.
   if(button(s.edge,Button.X))this.sticks.action('measure');
   const dx=button(s.bits,Button.Left)||button(s.bits,Button.Right)?s.dx:0;
   const dy=button(s.bits,Button.Up)||button(s.bits,Button.Down)?s.dy:0;
   nav(panel,{...s,dx,dy});return;
  }
  if(this.tab==='Help')feedback(panel,s);
  if(this.hasModel){
   this.angle-=s.rx*s.dt*3.78;
   this.elevation=Math.min(.53,Math.max(-.24,this.elevation+s.ry*s.dt*1.52));
   if(this.tab==='Tricks'){
    if(button(s.edge,Button.Y))this.book.toggle();
    if(button(s.edge,Button.X)){this.act('try');return}
   }else if(button(s.edge,Button.Y))this.act('focus-'+((this.zoom+1)%4));
  }else if(this.painting){
   this.painting(s);
   if(!this.open)return;
  }else if(this.mapPin){
   const [x,y]=this.mapPin.move(s.rx,s.ry,s.dt);
   if(button(s.edge,Button.X)){
    const d=districts[this.zone];
    this.markers.setPin(d.x+(x-.5)*288,-1,d.z+(y-.5)*288);
    this.close();this.hud.notice('Waypoint set');return;
   }
  }else scroll(panel,s.ry,s.dt);
  const field=document.activeElement;
  if(button(s.edge,Button.A)&&(field instanceof HTMLTextAreaElement||field instanceof HTMLInputElement&&field.type==='text')){
   this.board.open(this.box,field);return;
  }
  nav(panel,s);
 }
 map(){
  const c=this.box.querySelector('canvas')!,d=districts[this.zone],id=this.zone,atlas=this.hud.atlas;
  this.mapPin=pointCursor(c);
  c.onclick=e=>{
   const r=c.getBoundingClientRect();
   this.markers.setPin(d.x+((e.clientX-r.x)/r.width-.5)*288,-1,d.z+((e.clientY-r.y)/r.height-.5)*288);
   this.close();this.hud.notice('Waypoint set');
  };
  c.style.opacity='.48';
  atlas.city.load(id).then(()=>{
   if(!c.isConnected)return;
   atlas.draw(c,this.run.k.rider,144,0,id,this.markers.pin);
   c.style.opacity='1';
  }).catch(()=>{if(c.isConnected)c.replaceWith('District unavailable. Try again once connected.')});
 }
 call(a:Activity,result?:Result){this.event=a;this.result=result;this.show('Call')}
 next(){const a=campaign[this.player.stage];if(a)this.call(a);else this.show('Jobs')}
 select(action:string,n:number){
  const s=this.player.settings;
  if(action==='chapter'){this.chapter=n;this.show('Jobs')}
  if(action==='events'){this.zone=n;this.show('Jobs')}
  if(action==='slot'){
   this.slot=n;
   const item=closet[n][0];
   this.zoom=['skin','hair','style','eyes','hat','phones','gear','expression'].includes(item)?1:
    ['stripe','jacket','shirt','bag','graphic','cut','pins','gloves'].includes(item)?2:['boots','wheels'].includes(item)?3:0;
   this.angle=['graphic','bag'].includes(item)?.2:2.85;this.elevation=this.zoom===3?.195:.045;
   this.show('Crew',true);
  }
  if(action==='radio'){this.hud.radio.manual=true;this.hud.radio.tune(n);this.show('Settings',true)}
  if(action==='kind')this.box.querySelector<HTMLElement>('#target-pref')!.hidden=n!==1;
  if(action==='renderer'){s.renderer=(['auto','webgpu','webgl'] as const)[n];this.box.querySelector<HTMLElement>('#reload-hint')!.hidden=false;this.host.set()}
  if(action.startsWith('set-')){Object.assign(s,{[action.slice(4)]:n});this.host.set()}
 }
 async act(action:string,button?:HTMLElement){
  if(this.busy)return;
  const h=this.hud,m=this.markers,p=this.player,d=p.data,r=this.run,radio=h.radio;
  const [cmd,arg]=action.split('-'),n=+arg;
  const q=<T extends HTMLElement=HTMLElement>(s:string)=>this.box.querySelector<T>(s)!;
  if(cmd==='tab'){this.show(arg as Page);return}
  if(cmd==='saveghost'||cmd==='saverace'){
   await this.exchange.download(this.box,cmd==='saveghost'?this.event?.id:undefined);return;
  }
  if(this.tab==='Routes'){
   if(cmd==='loadghost'){q<HTMLInputElement>('#race-file').click();return}
   if(cmd==='forget'){this.exchange.guest=undefined;this.show('Routes');aim(q('[data-act=loadghost]'));return}
   if(cmd==='keepcourse'){this.exchange.keep(this.box,()=>this.show('Routes',true));return}
   const g=this.exchange.guest;
   if(cmd==='challenge'&&g){this.host.go(g.event.zone,g.event,g);return}
  }
  if(cmd==='trickbook'){
   this.previous=this.tab==='Help'||this.tab==='Crew'?this.tab:'Ride';
   const id=this.tab==='Call'?this.event?.drill:undefined;
   this.book.set(id||this.book.id,true);
   this.angle=this.book.id>=47?3.92:2.55;this.elevation=.094;
   this.show('Tricks');return;
  }
  if(this.tab==='Tricks'){
   if(cmd==='return'){this.show(this.previous);return}
   if(cmd==='playback'){this.book.toggle();return}
   if(cmd==='rate'){q('[data-act=rate]').textContent=this.book.speed();return}
   if(cmd==='move'||cmd==='pick'){
    if(n>=47&&this.book.id<47)this.angle=3.92;
    if(n<47&&this.book.id>=47)this.angle=2.55;
    this.book.set(n);this.show('Tricks',true);return;
   }
   if(cmd==='try'){const a=this.book.activity;this.host.go(a.zone,a);return}
  }
  if(cmd==='touchgrid'){
   if(this.tab!=='Controls')this.back=this.tab==='Help'?'Help':'Settings';
   this.show('Touch');return;
  }
  if(cmd==='touchback'){this.show(this.back);return}
  if(this.grid&&['cell','stockorder','undoorder'].includes(cmd)){this.grid.act(cmd,n);return}
  if(cmd==='remap'||cmd==='sticks'){
   this.back=this.tab==='Help'?'Help':'Settings';this.show(cmd==='sticks'?'Sticks':'Controls');return;
  }
  if(cmd==='stickback'){this.show(this.back);return}
  if(this.sticks&&['measure','accept','stocksticks'].includes(cmd)){this.sticks.action(cmd);return}
  if(this.tab==='Controls'){
   if(cmd==='bound'){this.show(this.back);return}
   this.capture.action(cmd,arg);
  }
  if(cmd==='job'){
   const a=activities.find(e=>e.id===action.slice(4));
   if(a&&(a.index<0||a.index<=p.stage))this.call(a);
   return;
  }
  if(this.tab==='Routes'&&['store','import','delete','copy','code','remove','cancel','run','record'].includes(cmd)){
   const line=d.courses[n],out=q('output'),text=q<HTMLTextAreaElement>('textarea');
   if(cmd==='record'){
    m.tracing=true;m.draft=[];m.practice=undefined;r.event=undefined;r.opponent=undefined;r.pacer=undefined;
    m.add(r.k.rider);this.close();return;
   }
   if(cmd==='run'){this.call(customEvent(line));return}
   if(cmd==='code'){text.value=encodeCode('line',line);text.select();out.textContent='Share this code to send your route.';return}
   if(cmd==='copy'){
    if(!text.value){out.textContent='Choose Share on a saved line first.';return}
    text.select();try{await navigator.clipboard.writeText(text.value);out.textContent='Route code copied.'}catch{out.textContent='Use Copy on the selected code.'}
    return;
   }
   if(cmd==='remove'&&m.draft.length>1)m.draft.pop();
   if(cmd==='cancel'){m.tracing=false;m.draft=[]}
   if(cmd==='delete'){
    if(this.confirmation!==action){this.confirmation=action;button!.textContent='Confirm removal';return}
    d.courses.splice(n,1);this.confirmation='';
   }
   if(cmd==='import'||cmd==='store'){
    if(d.courses.length>=16){out.textContent='Your book is full. Save a code, then remove one line.';return}
    let data:unknown;
    if(cmd==='import'){try{data=decodeCode('line',text.value)}catch{}}
    else{
     if(m.draft.length<2){out.textContent='Drop one checkpoint after your starting point.';return}
     const v=(id:string)=>q<HTMLInputElement>(id).value;
     data={name:v('#route-name').trim(),points:m.draft,seconds:+v('#limit'),target:+v('#points'),kind:[0,1,2,5][+v('[data-select=kind]')]};
    }
    if(!safeCourse(data)){out.textContent='Check the code, route name, checkpoint positions and time (15–900s).';return}
    const line:Course={name:data.name,points:data.points,seconds:data.seconds,target:data.target,kind:data.kind};
    d.courses.push(line);
    if(cmd==='store'){m.tracing=false;m.draft=[]}
   }
   p.save();this.show('Routes',true);return;
  }
  switch(cmd){
   case 'resume':this.close();break;
   case 'reset':case 'restart':this.host.restart();break;
   case 'mark':this.close();m.remember();break;
   case 'unmark':m.practice=undefined;this.show('Ride',true);break;
   case 'quit':r.event=undefined;r.opponent=undefined;r.pacer=undefined;radio.follow(this.playerZone,false);this.close();h.notice('Back to free roam');break;
   case 'help':this.show('Help');break;
   case 'next':this.next();break;
   case 'endless':{
    const spot=r.k.rider;
    const zone=this.playerZone;
    const event=spot[R.y]<-1.5?endless(zone):endless(zone,[spot[R.x],spot[R.y],spot[R.z]],spot[R.yaw]);
    this.call(event);break;
   }
   case 'local':this.category='side';this.show('Jobs');break;
   case 'start':case 'ghost':this.host.go(this.event!.zone,this.event,this.result?.opponent??(cmd==='ghost'));break;
   case 'pier':this.host.go(2,undefined,false,true);break;
   case 'warp':this.host.go(this.zone);break;
   case 'zone':this.zone=n;this.show('Map',true);break;
   case 'story':case 'side':case 'races':case 'relays':case 'lessons':this.category=cmd;this.show('Jobs');break;
   case 'nextrace':{
    const next=this.event&&nextRace(this.event,p);
    if(next)this.call(next);
    else{this.category='races';this.show('Jobs')}
    break;
   }
   case 'nextrelay':{
    const next=this.event&&nextRelay(this.event);
    if(next)this.call(next);
    else{this.category='relays';this.show('Jobs')}
    break;
   }
   case 'advance':{
    const next=this.event&&nextLesson(this.event);
    if(next)this.call(next);
    else{this.category='lessons';this.show('Jobs')}
    break;
   }
   case 'pin':m.pin=walls[this.zone][n];this.close();h.notice('Remix wall pinned  /  '+districts[this.zone].name);break;
   case 'focus':{
    this.zoom=n;this.elevation=n===3?.196:.045;
    this.box.querySelectorAll<HTMLButtonElement>('.fitting [aria-pressed]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
    break;
   }
   case 'left':case 'right':this.angle+=cmd==='left'?-.55:.55;break;
   case 'patch':case 'skater':case 'wear':case 'factory':{
    if(cmd==='skater'){d.skater=n;this.angle=2.85}
    const look=d.outfits[p.active]??={};
    if(cmd==='factory')d.outfits[p.active]={};
    if(cmd==='patch'){
     if(!d.designs.length){this.show('Studio');return}
     look.graphic=15;this.angle=.21;this.zoom=2;
    }
    if(cmd==='wear'){
     const slot=closet[this.slot][0];
     if(requirement(slot,n)>p.rep)return;
     if(look[slot]===n)delete look[slot];else look[slot]=n;
     if(slot==='graphic'||slot==='bag')this.angle=.21;
    }
    this.host.set();this.show('Crew',true);break;
   }
   case 'auto':radio.follow(this.playerZone,!!r.event,true);this.show('Settings',true);break;
   case 'previous':case 'skip':radio.next(cmd==='previous'?-1:1);this.show('Settings',true);break;
   case 'mute':radio.toggle();h.settings();this.show('Settings',true);break;
   case 'photo':this.close();this.host.photo();break;
   case 'mouselock':this.close();h.input.toggleMouse();break;
   case 'fullscreen':this.host.fullscreen();break;
   case 'profiler':h.profile=!h.profile;q('#setting-note').textContent='Telemetry '+(h.profile?'on':'off')+'   /   F3';break;
   case 'backup':{
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));
    a.download='prism-bay-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);break;
   }
   case 'restore':{
    const file=q<HTMLInputElement>('#save-file'),note=q('#setting-note'),panel=q('#save-check');
    this.incoming=undefined;panel.hidden=true;file.value='';
    file.onchange=async()=>{
     const pick=file.files?.[0];if(!pick)return;
     try{
      if(pick.size>6*1024*1024)throw Error();
      const incoming=readSave(await pick.text(),true);
      if(!file.isConnected||pick!==file.files?.[0])return;
      this.incoming=incoming;
      const n=campaign.filter(a=>incoming.records[a.id]).length;
      q('#save-info').textContent=n+' story calls, '+incoming.chips.length+' chips and '+Object.keys(incoming.murals).length+' murals. Export the current save first if you want to keep it.';
      note.textContent='';panel.hidden=false;aim(panel.querySelector('button'));
     }catch{note.textContent='That file is incomplete or incompatible. Your current save is unchanged.'}
    };
    file.click();break;
   }
   case 'restoreCancel':{
    this.incoming=undefined;q('#save-check').hidden=true;aim(q('[data-act=restore]'));break;
   }
   case 'restoreApply':{
    if(!this.incoming)break;
    try{p.restore(this.incoming)}
    catch{q('#setting-note').textContent='Could not store this save. Check the space available on this device.';break}
    this.busy=true;
    // A character or district link should not overwrite the imported location.
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    location.reload();break;
   }
   case 'defaults':d.layout=layoutDefaults();d.settings={...defaults};this.host.set();this.show('Settings',true);break;
   case 'reload':p.save();location.reload();break;
  }
 }
 command(key:string){
  if(this.busy)return;
  const h=this.hud,r=this.run,radio=h.radio;
  if(key==='F11'){this.host.fullscreen();return}
  if(key==='F3'){h.profile=!h.profile;return}
  if(this.open){
   if(key==='Escape'){if(this.board.target)this.board.close(true);else if(this.tab==='Controls'||this.tab==='Sticks'||this.tab==='Touch')this.show(this.back);else if(this.tab==='Tricks')this.show(this.previous);else this.close();return}

   if(key.startsWith('Arrow')){
    moveFocus(this.board.target?this.board.root:this.box,+(key==='ArrowRight')-+(key==='ArrowLeft'),+(key==='ArrowDown')-+(key==='ArrowUp'));return;
   }
   if(key==='KeyM')this.tab==='Map'?this.close():this.show('Map');
   if(key==='KeyH')this.tab==='Help'?this.close():this.show('Help');
   return;
  }
  switch(key){
   case 'F8':h.input.toggleMouse();break;
   case 'Escape':case 'Tab':this.show('Ride');break;
   case 'KeyM':this.show('Map');break;
   case 'KeyT':this.show('Jobs');break;
   case 'KeyU':this.show('Routes');break;
   case 'KeyH':this.show('Help');break;
   case 'KeyE':if(this.markers.near<0)h.notice('Sketchbook  /  Pin a wall on the map to install');this.show('Studio');break;
   case 'KeyP':if(this.markers.tracing)this.markers.add(r.k.rider);else this.markers.remember();break;
   case 'KeyO':this.host.photo();break;
   case 'KeyB':h.hide=!h.hide;h.el.hidden=h.hide;break;
   case 'Enter':if(r.event)this.show('Ride');else if(this.markers.tracing)this.show('Routes');else this.next();break;
   case 'KeyR':this.host.restart();break;
   case 'KeyN':case 'BracketLeft':case 'BracketRight':
    if(radio.fault){h.notice('Sound unavailable   /   See Settings');break}
    if(key==='KeyN'){radio.toggle();h.settings();h.notice(radio.fault?'Sound unavailable':radio.muted?'Muted':'Sound on')}
    else radio.next(key==='BracketLeft'?-1:1);
    break;
  }
 }
}
