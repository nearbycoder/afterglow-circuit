import {Queue,kit} from '../../game/mesh';
import {Kernel} from '../../game/kernel';
import {webgl} from '../../game/webgl';
import {webgpu} from '../../game/webgpu';
import {prints} from '../../game/prints';
import {facePlates} from '../../game/faces';
import {Profile,defaults,emptySave} from '../../game/save';
import {configure} from '../../game/effects';
import {City,Zone} from '../../game/space';
import {crew,districts} from '../../website/lib/catalog';
import {R,R0} from '../../game/schema';
import {controls} from '../../game/bindings';
import {kinds,validate,encode,type Item} from '../drafts';
import bank from '../../assets/generated/meshes.json';
import source from '../../worlds/additions.json';

const get=(id:string)=>document.getElementById(id)!;
const field=(id:string)=>get(id) as HTMLInputElement;
const button=(id:string)=>get(id) as HTMLButtonElement;
const select=(id:string,items:readonly string[])=>{
 const el=get(id) as HTMLSelectElement;
 el.replaceChildren(...items.map((v,i)=>new Option(v,String(i))));return el;
};
const press=(node:HTMLElement,on:boolean)=>node.setAttribute('aria-pressed',String(on));
const view=get('view') as HTMLCanvasElement,plan=get('plan') as HTMLCanvasElement;
const showError=(e:unknown)=>get('message').textContent=e instanceof Error?e.message:String(e);
const aim=(id:number)=>((id%14)/13*100)+'% '+(Math.floor(id/14)/(Math.ceil(bank.length/14)-1)*100)+'%';
const entry=(parent:HTMLElement,label:string,action:()=>void)=>{
 const el=document.createElement('button');el.textContent=label;el.onclick=action;parent.append(el);return el;
};
const district=select('district',districts.map(d=>d.name));
const kind=select('kind',kinds),rider=select('rider',crew.map(x=>x.name));
kind.value='1';
async function start(){
 const [k,meshes,sheets]=await Promise.all([Kernel.load(),kit(),prints()]);
 const gpu=await webgpu(view,meshes,sheets).catch(()=>undefined);
 const gfx=gpu||webgl(view,meshes,sheets);
 const faces=facePlates(gfx,sheets);
 const player=new Profile();player.data=emptySave();
 const city=new City(),q=new Queue();
 const pieces=k.reserve(48000*80),shapes=k.reserve(5000*32),meta=k.reserve(8),props=k.reserve(960*4);
 const e=k.e as typeof k.e & {ac_layout:(...args:number[])=>number};
 const controlsDown=new Set<string>();
 type Snapshot={draft:Item[],selected:number,zone:number,x:number,y:number,z:number};
 const history:Snapshot[]=[],future:Snapshot[]=[];
 const snapshot=()=>({draft,selected,zone,x,y,z});
 let selected=-1,part=92,streets=false,zone=0,draft=validate(source,bank.length);
 let x=0,y=0,z=96,theta=-.56,phi=.25,dist=1,dirty=true,ready=false,riding=false,step=false,taps=0;
 const stock=()=>districts[zone];
 const preview=()=>{dirty=true};
 const message=(text:string)=>get('status').textContent=gfx.name+' / '+text;
 const current=()=>draft[selected];
 function frame(){
  theta=-.56;phi=streets?.43:.18;dist=1;dirty=true;
 }
 function shelf(){
  const group=get('shelf'),search=field('search').value.trim().toLowerCase();
  group.replaceChildren();
  for(const [id,model] of bank.entries()){
   if(search&&!(id+' '+model.name).toLowerCase().includes(search))continue;
   const btn=entry(group,model.name,()=>{part=id;showPart();frame()});
   const photo=document.createElement('i');photo.style.backgroundPosition=aim(id);btn.prepend(photo);
   btn.title=String(id)+' • '+model.name;btn.dataset.id=String(id);press(btn,id===part);
  }
  get('found').textContent=group.children.length+' / '+bank.length;
 }
 function showPart(){
  const m=bank[part];get('code').textContent='MESH / '+String(part).padStart(3,'0');
  get('title').textContent=m.name.replaceAll('_',' ');
  get('geometry').innerHTML=[
   ['Vertices',m.vertices.toLocaleString()],['Triangles',m.triangles.toLocaleString()],
   ['Distant LOD',m.lodTriangles.toLocaleString()],
   ...m.min.map((v,i)=>['XYZ'[i]+' span',(m.max[i]-v).toFixed(3)])
  ].map(([title,value])=>'<div><dt>'+title+'</dt><dd>'+value+'</dd></div>').join('');
  get('still').style.backgroundPosition=aim(part);
  for(const btn of get('shelf').querySelectorAll('button'))press(btn,btn.dataset.id===String(part));
  message('ACK2 / Packed mesh');dirty=true;
 }
 function map(){
  const ctx=plan.getContext('2d')!,s=city.zones.get(zone)!.data.shapes;
  ctx.setTransform(2,0,0,2,288,288);ctx.fillStyle='#1a1827';ctx.fillRect(-144,-144,288,288);
  for(let i=8;i<s.length;i+=8){
   const kind=s[i],px=s[i+1]-stock().x,pz=s[i+3]-stock().z,w=s[i+4],d=s[i+6];
   if(kind===3){
    ctx.beginPath();ctx.moveTo(px,pz);ctx.lineTo(w-stock().x,d-stock().z);ctx.lineWidth=.8;ctx.strokeStyle='#7c78c8';ctx.stroke();
   }else if(kind===1||kind===2||kind===4){
    ctx.fillStyle=kind===1?'#4a4964':'#e75580';ctx.fillRect(px-w*.5,pz-d*.5,w,d);
   }else if(kind>=10){
    ctx.fillStyle=kind===10?'#ff613d':'#39bbae';ctx.fillRect(px-1.5,pz-1.5,3,3);
   }
  }
  for(const item of draft)if(item.zone===zone){ctx.fillStyle='#ffe133';ctx.fillRect(item.x-2.5,item.z-2.5,5,5)}
  ctx.strokeStyle='#fff';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(x,z,7,0,2*Math.PI);ctx.stroke();
 }
 function compile(){
  const values=encode(draft,zone);
  new Float32Array(k.e.memory.buffer,props,values.length).set(values);
  const n=e.ac_layout(zone,props,values.length,pieces,48000,shapes,5000,meta,2);
  if(!n)throw Error('Scene capacity exceeded');
  const memory=k.e.memory.buffer,count=new Uint32Array(memory,meta,2)[1];
  const data={index:zone,pieces:new Float32Array(memory,pieces,n*20).slice(),shapes:new Float32Array(memory,shapes,count*8).slice()};
  city.zones.clear();city.zones.set(zone,new Zone(data));city.key=Infinity;
  const now=current();
  if(now){
   x=now.x;y=now.y;z=now.z;
   if(now.kind!==3)y+=now.h*.5;
  }
  message(n+' draws / '+count+' shapes');
  get('title').textContent=now?kinds[now.kind]:stock().name;
  get('code').textContent=stock().short+' / X '+x.toFixed(1)+'   Z '+z.toFixed(1);
  map();dirty=true;
 }
 function setRide(on:boolean){
  riding=on;get('ride').textContent=on?'Pause':'Ride here';
  get('tips').textContent=on?'WASD • Space • R reset':'Drag to orbit • Scroll to zoom';
  if(on)view.focus({preventScroll:true});
  else {controlsDown.clear();taps=0}
  dirty=true;
 }
 function edit(){
  setRide(false);ready=false;get('meter').textContent='';get('message').textContent='';
  const group=get('items');group.replaceChildren();
  for(const [id,m] of draft.entries()){
   if(m.zone!==zone)continue;
   const b=entry(group,String(id+1).padStart(2,'0')+' / '+kinds[m.kind]+'  ('+m.x+', '+m.z+')',()=>{selected=id;edit();frame()});
   press(b,selected===id);
  }
  button('remove').disabled=button('clone').disabled=button('clear').disabled=selected===-1;
  button('undo').disabled=!history.length;button('redo').disabled=!future.length;
  const fields=get('fields'),p=current();
  fields.replaceChildren();
  if(!p){
   const tip=document.createElement('p');tip.textContent='Pick a point on the map, then add a structure. X runs east and Z runs south. Heights are in metres.';fields.append(tip);
  }else{
   const rail=p.kind===3,palm=p.kind===4;
   for(const [key,label] of Object.entries({x:'X',z:'Z',y:'Base Y',w:rail?'End X':'Width',d:rail?'End Z':'Depth',h:rail?'End Y':'Height',turn:'Facing',tint:'Color',mesh:'Prism kit mesh'})){
    if((key==='mesh'&&p.kind!==5)||(key==='turn'&&(rail||p.kind===0))||(palm&&['w','d','tint'].includes(key)))continue;
    const line=document.createElement('label');line.textContent=label;fields.append(line);
    const mult=key==='turn'||key==='mesh';
    const input=document.createElement(mult?'select':'input');
    if(mult){
     line.className='wide';
     const choices=key==='turn'?['North','East','South','West']:bank.map((m,i)=>i+' / '+m.name);
     choices.forEach((v,i)=>input.append(new Option(v,String(i))));
    }else if(input instanceof HTMLInputElement){input.type=key==='tint'?'color':'number';input.step='0.1'}
    const value=String(p[key as keyof Item]);
    input.name=key;input.value=value;line.append(input);
    input.onchange=()=>{
     const next=structuredClone(draft);
     Object.assign(next[selected],{[key]:key==='tint'?input.value:input.value===''?NaN:Number(input.value)});
     if(!update(next,selected))input.value=value;
     else get('fields').querySelector<HTMLElement>('[name="'+key+'"]')?.focus({preventScroll:true});
    };
   }
  }
  compile();
 }
 function update(next:Item[],id:number){
  try{
   const checked=validate(next,meshes.length);
   history.push(snapshot());future.length=0;if(history.length>64)history.shift();
   draft=checked;selected=id;edit();return true;
  }catch(error){showError(error);return false}
 }
 function rewind(from:Snapshot[],to:Snapshot[]){
  const state=from.pop();if(!state)return;
  to.push(snapshot());({draft,selected,zone,x,y,z}=state);district.value=String(zone);edit();
 }
 get('undo').onclick=()=>rewind(history,future);
 get('redo').onclick=()=>rewind(future,history);
 get('clear').onclick=()=>{selected=-1;edit()};
 get('remove').onclick=()=>update(draft.filter((_,i)=>i!==selected),-1);
 get('clone').onclick=()=>{
  const p=current(),n={...p,x:p.x+4};if(n.kind===3)n.w+=4;
  update([...draft,n],draft.length);
 };
 get('add').onclick=()=>{
  const k=Number(kind.value);
  const p={zone,kind:k,x,y:0,z,w:4,h:k===0?.7:k===4?6:2,d:8,turn:0,tint:'#ffb022',mesh:part};
  if(k===3)Object.assign(p,{w:x,h:.92,d:z-10,y:.92});
  if(k===5)Object.assign(p,{w:3,h:3,d:3});
  update([...draft,p],draft.length);
 };
 plan.onpointerdown=ev=>{
  const a=plan.getBoundingClientRect();
  const px=Math.round((ev.clientX-a.left)/a.width*288-144),pz=Math.round((ev.clientY-a.top)/a.height*288-144);
  if(selected<0){x=px;z=pz;y=0;edit();return}
  const next=structuredClone(draft),p=next[selected];
  if(p.kind===3){p.w+=px-p.x;p.d+=pz-p.z}
  p.x=px;p.z=pz;update(next,selected);
 };
 district.onchange=()=>{zone=Number(district.value);selected=-1;x=y=0;z=96;edit();frame()};
 get('save').onclick=()=>{
  const a=document.createElement('a');
  a.download='additions.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)+'\n'],{type:'application/json'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 };
 get('import').onclick=()=>field('file').click();
 field('file').onchange=async()=>{
  const f=field('file').files?.[0];if(!f)return;
  try{
   if(f.size>256000)throw Error('Draft is larger than 256 KB');
   update(JSON.parse(await f.text()),-1);
  }catch(e){showError(e)}finally{field('file').value=''}
 };
 function mode(street:boolean){
  streets=street;press(get('parts'),!street);press(get('streets'),street);
  get('catalog').hidden=get('model').hidden=street;
  get('city').hidden=get('layout').hidden=!street;
  if(street)edit();else{setRide(false);ready=false;get('meter').textContent='';get('message').textContent='';showPart()}
  frame();
 }
 get('parts').onclick=()=>mode(false);get('streets').onclick=()=>mode(true);
 field('search').oninput=shelf;field('color').oninput=preview;
 get('home').onclick=frame;
 view.onwheel=ev=>{ev.preventDefault();dist=Math.max(.22,Math.min(8,dist*Math.exp(ev.deltaY*.001)));preview()};
 let previous:[number,number]|undefined;
 view.onpointerdown=ev=>{view.setPointerCapture(ev.pointerId);previous=[ev.clientX,ev.clientY]};
 view.onlostpointercapture=()=>previous=undefined;
 view.onpointermove=ev=>{
  if(!previous)return;
  theta-=(ev.clientX-previous[0])*.008;phi=Math.max(-1.45,Math.min(1.54,phi+(ev.clientY-previous[1])*.008));
  previous=[ev.clientX,ev.clientY];preview();
 };
 const keys=['push','steer','lift','glide'] as const;
 function tune(){
  const pane=get('tuning');pane.replaceChildren();
  for(const [i,name] of keys.entries()){
   const l=document.createElement('label'),span=document.createElement('span'),input=document.createElement('input');
   input.type='range';input.min='.5';input.max='1.6';input.step='.01';input.value=String(crew[+rider.value].stats[i]);
   input.name=name;input.oninput=()=>{span.textContent=name+' × '+Number(input.value).toFixed(2)};
   input.dispatchEvent(new Event('input'));l.append(span,input);pane.append(l);
  }
 }
 function reset(){
  ready=true;dirty=true;taps=0;
  const r=k.rider,p=current(),face=p?.kind===3?Math.atan2(p.w-p.x,p.z-p.d):(p?.turn??0)*Math.PI/2;
  r.set(R0);r[R.x]=stock().x+x-Math.sin(face)*12;r[R.y]=p?.kind===3?Math.max(0,y-.92):p?.y??y;r[R.z]=stock().z+z+Math.cos(face)*12;r[R.yaw]=r[R.travel]=face;
  player.data.skater=Number(rider.value);player.apply(r,k.outfit);faces(k.outfit);
  theta=0;phi=.24;dist=1;
 }
 get('ride').onclick=()=>{if(!ready)reset();setRide(!riding)};
 get('tick').onclick=()=>{if(!ready)reset();setRide(false);step=true};
 get('reset').onclick=()=>{setRide(false);reset()};
 rider.onchange=()=>{tune();if(ready)reset()};
 addEventListener('keydown',e=>{
  if(!streets||!ready||['INPUT','SELECT','TEXTAREA'].includes((e.target as HTMLElement).tagName))return;
  if(e.code==='KeyR')reset();
  if(e.code==='Escape')setRide(false);
  if(!controls[e.code]&&!['KeyW','KeyA','KeyS','KeyD'].includes(e.code))return;
  if(e.code==='Space'&&e.target instanceof HTMLButtonElement)return;
  e.preventDefault();controlsDown.add(e.code);
  if(!e.repeat)taps|=controls[e.code]??0;
 });
 addEventListener('keyup',e=>controlsDown.delete(e.code));
 addEventListener('blur',()=>{controlsDown.clear();taps=0;setRide(false)});
 function advance(){
  const r=k.rider;
  for(const name of keys)r[R[name]]=Number(get('tuning').querySelector<HTMLInputElement>('[name="'+name+'"]')!.value);
  const key=(c:string)=>+controlsDown.has('Key'+c);
  let held=0;for(const c of controlsDown)held|=controls[c]??0;
  city.collisions(k,r[R.x],r[R.z]);k.step(key('W')-key('S'),key('D')-key('A'),held,taps);
  taps=0;
  if(r[R.y]< -12||Math.abs(r[R.x]-stock().x)>145||Math.abs(r[R.z]-stock().z)>145){reset();setRide(false)}
 }
 let t=0,acc=0;
 function draw(now:number){
  const dt=Math.min((now-t)*.001,.07);t=now;
  if(riding)acc+=dt*120;else acc=step?1:0;
  if(acc>=1){
   while(acc>=1){advance();acc--}
   step=false;dirty=true;
  }
  if(dirty){
   dirty=false;q.clear();
   const s=Math.min(devicePixelRatio,(gfx.software?720:1440)/Math.max(1,view.clientWidth));
   const w=Math.max(1,Math.round(view.clientWidth*s)),h=Math.max(1,Math.round(view.clientHeight*s));
   if(view.width!==w||view.height!==h){view.width=w;view.height=h}
   let px=0,py=0,pz=0,a=theta,range=15*dist;
   if(streets){
    px=stock().x+x;py=y;pz=stock().z+z;
    if(ready){
     const r=k.rider;px=r[R.x];py=1+r[R.y];pz=r[R.z];a+=r[R.yaw];range=5.6*dist;
     get('meter').textContent='X '+(px-stock().x).toFixed(2)+'   Y '+r[R.y].toFixed(2)+'   Z '+(pz-stock().z).toFixed(2)+'\n'+(3.6*r[R.speed]).toFixed(1)+' km/h   mode '+r[R.mode]+'   vy '+r[R.vy].toFixed(2)+'   t '+r[R.age].toFixed(3);
    }
   }else{
    const m=bank[part],scale=2/Math.max(...m.max.map((v,i)=>v-m.min[i]));
    const [cx,cy,cz]=m.max.map((v,i)=>-(v+m.min[i])*scale*.5);
    q.part(part,cx,cy,cz,scale,scale,scale,parseInt(field('color').value.slice(1),16));
    q.part(0,0,-1.12,0,16,.16,16,0x232765);
    range=dist*3.95*Math.max(1,h/w);
   }
   const b=range*Math.cos(phi);
   const camera=k.frame(px-b*Math.sin(a),py+range*Math.sin(phi),pz+b*Math.cos(a),a,phi,w/h,streets?1.02:.81,streets?25:4);
   camera[35]=3;camera[44]=w;camera[45]=h;camera[46]=gfx.software?512:1536;camera[47]=1;
   if(streets){
    city.draw(q,camera,173);
    if(ready)q.add(k.figure());
   }
   configure(camera,defaults,gfx.software?1:3,!streets);gfx.draw(camera,q);
  }
  requestAnimationFrame(draw);
 }
 new ResizeObserver(preview).observe(view);
 tune();shelf();mode(false);requestAnimationFrame(draw);
}
start().catch(showError);
