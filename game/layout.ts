import {bindings,Button,glyph,promptFor,type Device,type Binding} from './bindings';

// Menu, photo and drawing inputs stay constant even if every ride action
// changes. The stick axes and arrow keys always provide a way to skate.
export const steer={
 push:{name:'Push',key:'KeyW',axis:'↑'},left:{name:'Turn left',key:'KeyA',axis:'←'},
 brake:{name:'Brake',key:'KeyS',axis:'↓'},right:{name:'Turn right',key:'KeyD',axis:'→'}
};
export const tricks=['jump','grab','spin','flip','special','slide','manual','grind','boost','reset'] as const;
export const moves=['push','brake','left','right',...tricks,'remix','map'] as const;
export type Move=typeof moves[number];
export type RidePad=typeof tricks[number];
// Row-major order in the nine-button cluster. Each action must keep
// exactly one reachable position, including after a save import.
export const touchSlots=['manual','spin','special','grab','jump','flip','grind','slide','boost'] as const;
export type TouchMove=typeof touchSlots[number];
export type LayoutData={keys:string[],pad:Button[],touch?:TouchMove[]};
const isAxis=(m:Move):m is keyof typeof steer=>Object.hasOwn(steer,m);
export const moveName=(m:Move)=>isAxis(m)?steer[m].name:bindings[m].title;
const original=moves.map(m=>isAxis(m)?steer[m].key:bindings[m].key);
const physical=tricks.map(m=>bindings[m].pad as Button);
const aliases=new Map<string,string>();
for(const id of tricks){
 const b=bindings[id];
 if('alt' in b)for(const k of b.alt)aliases.set(k,b.key);
}
export const layoutDefaults=():LayoutData=>({keys:original.slice(),pad:physical.slice()});
const labels:Record<string,string>={
 Space:'Space',ShiftLeft:'Shift',Backquote:'`',Minus:'−',Equal:'=',Backslash:'\\',Semicolon:'Semi',
 Quote:"'",Comma:',',Period:'.',Slash:'/',NumpadAdd:'Pad +',NumpadSubtract:'Pad −',NumpadMultiply:'Pad ×',NumpadDivide:'Pad ÷',NumpadDecimal:'Pad .'
};
export const keyName=(code:string)=>labels[code]??code.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Pad ');
const keyAllowed=(key:unknown):key is string=>typeof key==='string'&&
 (Object.hasOwn(labels,key)||/^(Key[ACDEFGIJKLMQRSVWXYZ]|Digit[0-9]|Numpad[0-9])$/.test(key));
export function validLayout(v:unknown):v is LayoutData{
 if(!v||typeof v!=='object')return false;
 const {keys,pad,touch}=v as LayoutData;
 return Array.isArray(keys)&&keys.length===original.length&&new Set(keys).size===keys.length&&keys.every(keyAllowed)
  &&Array.isArray(pad)&&pad.length===physical.length&&new Set(pad).size===pad.length&&pad.every(n=>physical.includes(n))
  &&(touch===undefined||Array.isArray(touch)&&touch.length===touchSlots.length&&
    new Set(touch).size===touchSlots.length&&touch.every(t=>touchSlots.includes(t)));
}
function swap<T>(list:T[],index:number,value:T){
 const i=list.indexOf(value),next=list.slice();
 if(i>=0)next[i]=list[index];
 next[index]=value;
 return next;
}
export class Layout {
 private codes=new Map<string,string>();
 readonly buttons=new Uint8Array(16);
 constructor(readonly data=layoutDefaults()){
  original.forEach((code,i)=>this.codes.set(data.keys[i],code));
  for(const [code,def] of aliases)if(!this.codes.has(code))this.codes.set(code,def);
  for(let b=0;b<16;b++)this.buttons[b]=b;
  data.pad.forEach((b,i)=>{this.buttons[b]=physical[i]});
 }
 // Translate physical input once, before the buffered actions and HUD.
 code(code:string){
  const key=code==='ShiftRight'?'ShiftLeft':code;
  return this.codes.get(key)??(original.includes(key)?'':key);
 }
 key(m:Move){return keyName(this.data.keys[moves.indexOf(m)])}
 keys(m:Move){
  const base=this.key(m);
  if(isAxis(m))return base;
  const b=bindings[m];
  if(!('alt' in b))return base;
  const alt=b.alt.find(k=>k!=='ShiftRight'&&!k.startsWith('Digit')&&this.code(k)===b.key&&keyName(k)!==base);
  return alt?base+' / '+keyName(alt):base;
 }
 get touch(){return this.data.touch??touchSlots}
 pad(m:Binding){
  const i=tricks.indexOf(m as RidePad);
  return i===-1?bindings[m].pad:this.data.pad[i];
 }
 prompt(m:Binding,d:Device){
  if(d==='xbox')return glyph(this.pad(m));
  if(d==='keyboard'&&moves.includes(m as Move))return '<kbd>'+this.key(m as Move)+'</kbd>';
  return promptFor(m,d);
 }
 direction(axis:keyof typeof steer){return '<kbd>'+this.key(axis)+'</kbd>'}
 movement(d:Device){
  if(d==='xbox')return glyph(Button.LS);
  if(d==='touch')return 'Stick';
  const names=(['push','left','brake','right'] as const).map(id=>this.key(id));
  return '<kbd>'+names.join(names.every(k=>k.length===1)?'':' ')+'</kbd>';
 }
 assign(m:Move,value:string|Button):LayoutData|undefined{
  if(typeof value==='string'){
   const key=value==='ShiftRight'?'ShiftLeft':value;
   if(keyAllowed(key))return {...this.data,keys:swap(this.data.keys,moves.indexOf(m),key)};
  }else{
   const i=tricks.indexOf(m as RidePad);
   if(i!==-1&&physical.includes(value))return {...this.data,pad:swap(this.data.pad,i,value)};
  }
 }
}
