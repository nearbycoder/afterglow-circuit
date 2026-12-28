import {Button,button,type PadState} from './bindings';
import {pointCursor} from './navigation';
import {decodeCode, encodeCode, escapeHtml as esc} from './share';
import {colors,hex,swatches} from './save';

const tools=['Brush','Line','Circle','Block','Star','Bolt','Type','Cut'] as const;
const media=['Mural','Sticker','Stencil','Projection','Lightbox','Hologram','Crew print'];
const typefaces=['Anton','Barlow Condensed','Barlow'];
type Mark={tool:number,ink:string,size:number,coords:number[],text?:string,font?:number};
type Layer={visible:boolean,marks:Mark[]};
export type Design={name:string,bg:string,media:number,layers:Layer[]};
const ink=(s:unknown)=>typeof s==='string'&&/^#[0-9a-f]{6}$/i.test(s);
const safeIndex=(n:number,length:number)=>Number.isInteger(n)&&n>=0&&n<length;
export function safeDesign(o:unknown):o is Design{
 if(!o||typeof o!=='object')return false;
 const d=o as Design;
 if(typeof d.name!=='string'||d.name.length>28||!ink(d.bg)||!safeIndex(d.media,media.length)||
  !Array.isArray(d.layers)||!d.layers.length||d.layers.length>6)return false;
 let points=0;
 return d.layers.every(l=>l&&typeof l.visible==='boolean'&&Array.isArray(l.marks)&&l.marks.length<=200&&
  l.marks.every(m=>m&&safeIndex(m.tool,tools.length)&&ink(m.ink)&&Number.isFinite(m.size)&&m.size>0&&m.size<=88&&
    (!('text' in m)||typeof m.text==='string'&&m.text.length<=36)&&(!('font' in m)||safeIndex(m.font!,3))&&
    Array.isArray(m.coords)&&m.coords.length>=4&&m.coords.length%2===0&&
    (points+=m.coords.length)<=7200&&m.coords.every(n=>Number.isFinite(n)&&n>=-256&&n<=512)));
}
function burst(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number){
 c.beginPath();
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10-.19,m=i%2?.53:1;
  c.lineTo(x+Math.cos(a)*m*w,y+Math.sin(a)*m*h);
 }
 c.closePath();c.fill();
}
function mark(c:CanvasRenderingContext2D,m:Mark){
 const a=m.coords,[x,y,X,Y]=a,w=X-x,h=Y-y;
 c.save();c.fillStyle=c.strokeStyle=m.ink;
 c.lineWidth=m.size;c.lineCap='round';c.lineJoin='round';
 switch(m.tool){
 case 0:case 7:case 1:
  if(m.tool===7)c.globalCompositeOperation='destination-out';
  c.beginPath();c.moveTo(x,y);
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
  c.stroke();
  if(a.length===4&&Math.hypot(w,h)<1){c.beginPath();c.arc(x,y,m.size*.5,0,2*Math.PI);c.fill()}
  break;
 case 2:c.beginPath();c.ellipse(x,y,Math.abs(w)||m.size,Math.abs(h)||m.size,0,0,Math.PI*2);c.fill();break;
 case 3:c.fillRect(x,y,w||m.size*2,h||m.size*2);break;
 case 4:burst(c,x,y,Math.abs(w)||m.size*2,Math.abs(h)||m.size*2);break;
 case 5:
  c.translate(x,y);c.scale((Math.abs(w)||m.size)/32,(Math.abs(h)||m.size)/32);
  c.beginPath();c.moveTo(7,-39);c.lineTo(-30,9);c.lineTo(-3,7);c.lineTo(-16,47);
  c.lineTo(30,-11);c.lineTo(6,-8);c.lineTo(26,-39);c.fill();break;
 case 6:
  c.translate(x,y);c.rotate(Math.abs(w)>8?Math.atan2(h,w):0);
  c.font=(m.font?'italic 800 ':'400 ')+Math.floor(m.size*1.7)+'px "'+typefaces[m.font||0]+'"';
  c.textAlign='center';c.textBaseline='middle';c.fillText(m.text||'AC',0,0,242);break;
 }
 c.restore();
}
export function paint(canvas:HTMLCanvasElement,d:Design){
 const c=canvas.getContext('2d')!,s=canvas.width/256;
 c.save();c.resetTransform();c.scale(s,s);
 c.clearRect(0,0,256,256);c.fillStyle=d.bg;c.fillRect(0,0,256,256);
 const paper=document.createElement('canvas');paper.width=paper.height=canvas.width;
 const layer=paper.getContext('2d')!;layer.scale(s,s);
 for(const l of d.layers){
  if(!l.visible)continue;
  layer.clearRect(0,0,256,256);
  for(const m of l.marks)mark(layer,m);
  if(d.media===1){c.shadowColor='#fff';c.shadowBlur=s*3.8}
  if(d.media===4){c.shadowColor='#03edff';c.shadowBlur=s*9}
  c.drawImage(paper,0,0,256,256);
 }
 c.shadowBlur=0;
 if(d.media===2){
  c.fillStyle='rgba(0,0,0,.35)';
  for(let i=1;i<256;i+=4)for(let j=1;j<256;j+=4){c.beginPath();c.arc(i,j,1.2,0,7);c.fill()}
 }else if(d.media===3||d.media===5){
  c.fillStyle=d.media===3?'#1128b65c':'#13f9ea6b';
  for(let i=0;i<256;i+=6)c.fillRect(0,i,256,2);
 }else if(d.media===6){
  c.strokeStyle='#ffeb17';c.lineWidth=7;c.setLineDash([12,6]);c.strokeRect(6,6,244,244);
 }
 c.restore();
}
export function fresh(n=0):Design{
 const bg=['#0a46ef','#ff7a15','#ef2881','#10122f','#03cd92','#671afa','#c23428'][n%7];
 return {name:['Power cut','Big lunch','Spin cycle','Night train','Hot roof','Signal','After dark'][n%7],media:n%7,bg,layers:[
  {visible:true,marks:[{tool:4,ink:'#141229',size:18,coords:[129,132,261,255]},
    {tool:n%2?2:4,ink:'#ffed06',size:18,coords:[123,124,248,241]}]},
  {visible:true,marks:[{tool:5,ink:'#ff4b20',size:31,coords:[132,116,217,194]},
    {tool:6,ink:'#0f0b23',size:52,coords:[130,141,221,124],text:['GLØW','YUM!','360°','88.5','GROW','PING','OPEN'][n%7],font:1},
    {tool:6,ink:'#fffce5',size:52,coords:[126,135,217,118],text:['GLØW','YUM!','360°','88.5','GROW','PING','OPEN'][n%7],font:1}]}
 ]};
}
const opt=(labels:readonly string[],active:number)=>labels.map((s,i)=>`<option value="${i}" ${i===active?'selected':''}>${esc(s)}</option>`).join('');
export function studio(box:HTMLElement,source:Design,library:Design[],wall:number,apply:(d:Design)=>void){
 let d=structuredClone(source),active=d.layers.length-1,tool=0,stroke:Mark|undefined;
 let selected='#fff6e4',width=14,word='PRISM',font=1;
 const undo:Design[]=[],redo:Design[]=[];
 const remember=()=>{undo.push(structuredClone(d));if(undo.length>36)undo.shift();redo.length=0};
 box.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">↶ Undo</button><button data-ink="redo">↷ Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${esc(d.name)}"><select aria-label="Style">${opt(media,d.media)}</select></div>
  <div class="ink-tools">${tools.map((s,i)=>`<button data-tool="${i}">${s}</button>`).join('')}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${opt(typefaces,font)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${selected}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${colors.map((n,i)=>`<button data-color="${hex(n)}" title="${swatches[i]}" aria-label="${swatches[i]}" style="background:${hex(n)}"></button>`).join('')}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">↑</button><button data-ink="down">↓</button><button data-ink="delete">−</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${wall<0?'Save to sketchbook':'Light up wall '+(wall+1)} ↗</button>
  </div></div>`;
 const get=<T extends HTMLElement=HTMLElement>(s:string)=>box.querySelector<T>(s)!;
 const canvas=get<HTMLCanvasElement>('canvas'),status=get('output'),code=get<HTMLTextAreaElement>('textarea');
 const color=get<HTMLInputElement>('[type=color]'),name=get<HTMLInputElement>('[aria-label="Print name"]');
 const layers=get<HTMLSelectElement>('.layers'),style=get<HTMLSelectElement>('[aria-label=Style]'),picker=get<HTMLSelectElement>('.library');
 picker.innerHTML=opt([...library.map(a=>a.name),...Array.from({length:7},(_,i)=>'Sample • '+fresh(i).name)],0);
 const refresh=()=>{
  active=Math.min(active,d.layers.length-1);
  layers.innerHTML=opt(d.layers.map((l,i)=>'Layer '+(i+1)+(l.visible?'':' (hidden)')),active);
  name.value=d.name;style.value=String(d.media);
  get('[data-ink=visible]').textContent=d.layers[active].visible?'Hide':'Show';
  get('.words').hidden=tool!==6;
  for(const b of box.querySelectorAll<HTMLElement>('[data-tool]'))b.setAttribute('aria-pressed',String(Number(b.dataset.tool)===tool));
  for(const b of box.querySelectorAll<HTMLElement>('[data-color]'))b.setAttribute('aria-pressed',String(b.dataset.color===selected));
  get<HTMLButtonElement>('[data-ink=undo]').disabled=!undo.length;
  get<HTMLButtonElement>('[data-ink=redo]').disabled=!redo.length;
  paint(canvas,d);
 };
 name.oninput=()=>d.name=name.value;
 style.onchange=()=>{remember();d.media=+style.value;refresh()};
 color.oninput=()=>{selected=color.value;refresh()};
 layers.onchange=()=>{active=+layers.value;refresh()};
 const size=get<HTMLInputElement>('[type=range]');size.oninput=()=>width=+size.value;
 const caption=get<HTMLInputElement>('[aria-label=Caption]');caption.oninput=()=>word=caption.value;
 const type=get<HTMLSelectElement>('[aria-label=Font]');type.onchange=()=>font=+type.value;
 const xy=(e:PointerEvent)=>{
  const r=canvas.getBoundingClientRect();
  return [Math.max(-48,Math.min(304,Math.round(256*(e.clientX-r.left)/r.width))),Math.max(-48,Math.min(304,Math.round(256*(e.clientY-r.top)/r.height)))];
 };
 const cursor=pointCursor(canvas);
 let artist=-1;
 const press=(p:number[])=>{
  if(stroke)return;
  const l=d.layers[active];
  if(!l.visible){status.textContent='Show this layer to draw on it.';return}
  if(l.marks.length>=200||d.layers.flatMap(l=>l.marks).reduce((a,m)=>a+m.coords.length,0)>6300){status.textContent='This sheet is full. Try undoing a stroke.';return}
  remember();
  stroke={tool,ink:selected,size:width,coords:[...p,...p]};
  if(tool===6){stroke.text=word;stroke.font=font}
  l.marks.push(stroke);paint(canvas,d);
 };
 const trace=([x,y]:number[])=>{
  if(!stroke)return;
  const a=stroke.coords;
  if(stroke.tool===0||stroke.tool===7){
   if(a.length>=840||Math.hypot(x-a[a.length-2],y-a[a.length-1])<1.3)return;
   a.push(x,y);
  }else{a[2]=x;a[3]=y}
  paint(canvas,d);
 };
 const release=()=>{artist=-1;stroke=undefined;refresh()};
 canvas.onpointerdown=e=>{
  e.preventDefault();if(stroke)return;
  canvas.setPointerCapture(e.pointerId);artist=e.pointerId;press(xy(e));
 };
 canvas.onpointermove=e=>{if(artist===e.pointerId)trace(xy(e))};
 canvas.onlostpointercapture=e=>{if(artist===e.pointerId)release()};
 box.querySelector<HTMLElement>('.workshop')!.onclick=async e=>{
  const b=(e.target as Element).closest('button');
  if(!b||stroke)return;
  if(b.dataset.tool)tool=+b.dataset.tool;
  if(b.dataset.color)color.value=selected=b.dataset.color;
  const action=b.dataset.ink;
  if(action==='save'){
   d.name=d.name.trim()||'Bay print';
   if(safeDesign(d))apply(d);else status.textContent='This print is too large to save. Undo a few strokes.';
   return;
  }
  if(action==='code'){
   const panel=get('.exchange');panel.hidden=!panel.hidden;
   if(!panel.hidden){code.value=encodeCode('art',d);code.select()}
  }
  if(action==='copy'){
   code.select();try{await navigator.clipboard.writeText(code.value);status.textContent='Art code copied.'}catch{status.textContent='Use Copy on the selected code.'}
  }
  if(action==='paste'){
   try{
    const next=decodeCode('art',code.value);
    if(!safeDesign(next))throw Error();
    remember();d=next;active=d.layers.length-1;status.textContent='Print loaded.';
   }catch{status.textContent='That art code is invalid or incomplete.'}
  }
  if(action==='open'){remember();d=structuredClone(library[+picker.value]||fresh(+picker.value-library.length));active=d.layers.length-1}
  if(action==='undo'&&undo.length){redo.push(d);d=undo.pop()!}
  if(action==='redo'&&redo.length){undo.push(d);d=redo.pop()!}
  if(action==='fill'){remember();d.bg=selected}
  if(action==='clear'){remember();d.layers[active].marks=[]}
  if(action==='visible'){remember();const l=d.layers[active];l.visible=!l.visible}
  if(action==='add'&&d.layers.length<6){remember();d.layers.push({visible:true,marks:[]});active=d.layers.length-1}
  if(action==='delete'&&d.layers.length>1){remember();d.layers.splice(active,1)}
  const shift=action==='up'?1:action==='down'?-1:0;
  if(shift&&d.layers[active+shift]){remember();d.layers.splice(active+shift,0,d.layers.splice(active,1)[0]);active+=shift}
  refresh();
 };
 refresh();
 return (s:PadState)=>{
  const point=cursor.move(s.rx,s.ry,s.dt*(s.lt>.2?.24:1)).map(v=>Math.round(v*256));
  if(artist!==-1)return;
  if(button(s.edge,Button.RT))press(point);
  if(stroke){
   if(button(s.bits,Button.RT))trace(point);
   else release();
  }
  if(button(s.edge,Button.X))get('[data-ink=undo]').click();
  if(button(s.edge,Button.Y))get('[data-ink=save]').click();
 };
}
