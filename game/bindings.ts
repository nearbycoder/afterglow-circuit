// Physical input names only live here. The hint strip, touch buttons, field
// guide and actual gamepad events read the same action definitions.
export type Device='keyboard'|'xbox'|'touch';
export const enum Action {Jump=1,Boost=2,Slide=4,Manual=8,Grind=16,Grab=32,Spin=64,Flip=128,Special=256}
export const enum Button {A=0,B=1,X=2,Y=3,LB=4,RB=5,LT=6,RT=7,View=8,Menu=9,LS=10,RS=11,Up=12,Down=13,Left=14,Right=15}
type Assignment={title:string,key:string,label:string,pad:Button,touch:string,bit?:number,alt?:string[]};
export const bindings={
 jump:{title:'Jump / double jump',key:'Space',label:'Space',pad:Button.A,touch:'Jump',bit:Action.Jump},
 grab:{title:'Grab',key:'KeyJ',label:'J',pad:Button.X,touch:'Grab',bit:Action.Grab,alt:['KeyZ','Digit1']},
 spin:{title:'Spin',key:'KeyK',label:'K',pad:Button.B,touch:'Spin',bit:Action.Spin,alt:['KeyX','Digit2']},
 flip:{title:'Flip',key:'KeyL',label:'L',pad:Button.Y,touch:'Flip',bit:Action.Flip,alt:['KeyC','Digit3']},
 special:{title:'Special',key:'KeyI',label:'I',pad:Button.RB,touch:'Pro',bit:Action.Special,alt:['KeyV','Digit4']},
 boost:{title:'Hold to boost',key:'ShiftLeft',label:'Shift',pad:Button.RT,touch:'Boost',bit:Action.Boost,alt:['ShiftRight']},
 slide:{title:'Slide and drift',key:'KeyQ',label:'Q',pad:Button.LB,touch:'Slide',bit:Action.Slide},
 manual:{title:'Manual',key:'KeyF',label:'F',pad:Button.LT,touch:'Manual',bit:Action.Manual},
 grind:{title:'Hold for rail assist',key:'KeyG',label:'G',pad:Button.LS,touch:'Grind',bit:Action.Grind},
 map:{title:'Map',key:'KeyM',label:'M',pad:Button.View,touch:'Minimap'},
 pause:{title:'Pause',key:'Escape',label:'Esc',pad:Button.Menu,touch:'Menu'},
 reset:{title:'Respawn / retry',key:'KeyR',label:'R',pad:Button.RS,touch:'Reset'},
 remix:{title:'Remix / sketchbook',key:'KeyE',label:'E',pad:Button.Up,touch:'Remix'},
 story:{title:'Story call / current job',key:'Enter',label:'Enter',pad:Button.Down,touch:'Job card'},
 gate:{title:'Place a route gate',key:'KeyP',label:'P',pad:Button.Down,touch:'+ Gate'},
 previous:{title:'Previous track',key:'BracketLeft',label:'[',pad:Button.Left,touch:'Radio'},
 next:{title:'Next track',key:'BracketRight',label:']',pad:Button.Right,touch:'Radio'}
} satisfies Record<string,Assignment>;
export type Binding=keyof typeof bindings;
export const controls:Record<string,number>={};
export const padBits=new Uint16Array(16);
export const padCommand:string[]=[];
for(const b of Object.values<Assignment>(bindings)){
 if(b.bit){
  for(const name of [b.key,...b.alt??[]])controls[name]=b.bit;
  padBits[b.pad]=b.bit;
 }else if(!padCommand[b.pad])padCommand[b.pad]=b.key;
}
const names=['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','Up','Down','Left','Right'] as const;
const directions=['M8 7h8v10H8zM12 4h8v10h-2','M5 7h14M5 12h14M5 17h14'];
export function glyph(button:Button){
 const name=names[button];
 const pictogram=(path:string)=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+path+'</svg>';
 let style=button<4?'face':button<6?'bumper':button<8?'trigger':button<10?'system':button<12?'stick':'cross';
 let mark:string=name;
 if(style==='system')mark=pictogram('<path d="'+directions[button-8]+'"/>');
 if(style==='cross'){
  const rotate=[0,180,270,90][button-12];
  mark=pictogram('<g transform="rotate('+rotate+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>');
 }
 const label=button>=12?'D-pad '+name.toLowerCase():name;
 return '<span class="xb '+style+' xb-'+name+'" aria-label="'+label+'" title="'+label+'">'+mark+'</span>';
}
export const promptFor=(action:Binding,device:Device)=>{
 const b=bindings[action];
 return device==='xbox'?glyph(b.pad):device==='touch'?'<strong>'+b.touch+'</strong>':'<kbd>'+b.label+'</kbd>';
};
export const promptRow=(button:Button,words:string)=>'<span>'+glyph(button)+' '+words+'</span>';
export const button=(bits:number,id:Button)=>(bits&(1<<id))!==0;
export const axis=(v:number,d=.15)=>Math.abs(v)>d?Math.sign(v)*Math.min(1,(Math.abs(v)-d)/(1-d)):0;

export function stick(x:number,y:number,dead=.15,curve=1){
 const len=Math.hypot(x,y);
 if(!Number.isFinite(len)||len<=dead)return {x:0,y:0};
 const scale=Math.pow(Math.min(1,(len-dead)/(1-dead)),curve)/len;
 return {x:x*scale,y:y*scale};
}
export interface PadState {
 id:number; bits:number; edge:number; released:number;
 x:number;y:number;rx:number;ry:number;lt:number;rt:number;
 dx:number;dy:number;dt:number;
}
export function emptyPad():PadState{
 return {id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0};
}
// Radial filtering keeps diagonal trick inputs symmetric. Hysteresis keeps a
// trigger hovering at its threshold from pulsing a command on alternate frames.
export class PadReader {
 value=emptyPad();
 repeat=0;
 direction=0;
 active=false;
 moved=false;
 unplugged=false;
 dead=.15;
 viewDead?:number;
 response=0;
 readonly raw=new Float32Array(4);
 private origin=emptyPad();
 poll(pads:readonly(Gamepad|null)[],dt:number){
  this.unplugged=this.active&&!pads.some(p=>p?.connected&&p.index===this.value.id);
  let pad:Gamepad|undefined,score=-1;
  const rightDead=this.viewDead??this.dead;
  for(const p of pads){
   if(!p?.connected||p.buttons.length<4)continue;
   const busy=p.buttons.some(b=>b.pressed||b.value>.33)||
    Math.hypot(p.axes[0]||0,p.axes[1]||0)>this.dead+.05||
    Math.hypot(p.axes[2]||0,p.axes[3]||0)>rightDead+.05;
   const rating=(busy?4:0)+(p.index===this.value.id?2:0)+(p.mapping==='standard'?1:0);
   if(rating>score){pad=p;score=rating}
  }
  this.moved=false;this.active=!!pad;
  for(let i=0;i<4;i++){
   const sample=pad?.axes[i]??0;
   this.raw[i]=Number.isFinite(sample)?Math.max(-1,Math.min(1,sample)):0;
  }
  if(!pad){this.repeat=this.direction=0;this.value=emptyPad();return}
  const last=this.value.id===pad.index?this.value:emptyPad();
  const a=this.raw;
  const left=stick(a[0],a[1],this.dead,this.response===1?1:this.response===2?1.57:1.17);
  const right=stick(a[2],a[3],rightDead,this.response===1?1:this.response===2?1.94:1.42);
  let bits=0;
  for(let i=0;i<Math.min(16,pad.buttons.length);i++){
   const b=pad.buttons[i];
   if(b.pressed||b.value>(button(last.bits,i)?.19:.34))bits|=1<<i;
  }
  const edge=bits&~last.bits;
  const px=+button(bits,Button.Right)-+button(bits,Button.Left);
  const py=+button(bits,Button.Down)-+button(bits,Button.Up);
  const x=px||(!py&&Math.abs(left.x)>.53?Math.sign(left.x):0);
  const y=py||(!px&&Math.abs(left.y)>.53?Math.sign(left.y):0);
  const vertical=py||(!px&&Math.abs(left.y)>Math.abs(left.x));
  const dir=vertical?2*y:x;
  let dx=0,dy=0;
  this.repeat-=dt;
  if(dir&&(!this.direction||dir!==this.direction||this.repeat<=0)){
   dx=Math.abs(dir)===1?dir:0;dy=dir===2?1:dir===-2?-1:0;
   this.repeat=this.direction===dir?.094:.317;
  }
  this.direction=dir;
  // Measure intent from the last deliberate movement. At 144+ Hz a slow
  // push can cross the entire stick without a large single-frame delta.
  const origin=last.id===pad.index?this.origin:last;
  const change=Math.max(Math.abs(origin.x-left.x),Math.abs(origin.y-left.y),Math.abs(origin.rx-right.x),Math.abs(origin.ry-right.y));
  const strength=Math.max(Math.hypot(left.x,left.y),Math.hypot(right.x,right.y));
  this.moved=!!edge||change>.046&&strength>.055;
  this.value={id:pad.index,bits,edge,released:last.bits&~bits,x:left.x,y:left.y,rx:right.x,ry:right.y,
   lt:pad.buttons[6]?.value??0,rt:pad.buttons[7]?.value??0,dx,dy,dt};
  if(this.moved||strength<.02||pad.index!==origin.id)this.origin=this.value;
  return pad;
 }
}
