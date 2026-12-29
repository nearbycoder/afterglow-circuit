import {bindings,type Device} from './bindings';
import type {Layout} from './layout';
import {R} from './schema';
import {tricks} from './tricks';

// The first 32 are four families with eight stick directions each. The
// last eight use those same buttons during a rail grind or wall ride.
export const families=['grab','spin','flip','special'] as const;
export const symbols=['•','←','→','↑','↓','↖','↗','↙ ↘','Rail','Wall'];
export const directions=['Neutral','Left','Right','Up','Down','Up + left','Up + right','Down + either side','On a rail','On a wall'];
export const moveIds=Array.from({length:40},(_,i)=>i<32?i+1:i+11);
export const moveId=(group:number,row:number)=>row<8?1+group*8+row:43+(row-8)*4+group;
export function moveDetail(id:number){
 const row=id<33?(id-1)%8:8+Math.floor((id-43)/4);
 const group=id<33?Math.floor((id-1)/8):(id-43)%4;
 const key=families[group];
 const gas=row===3||row===5||row===6?1:row===4||row===7?-1:0;
 const turn=row===1||row===5||row===7?-1:row===2||row===6?1:0;
 return {id,row,group,key,gas,turn,bit:bindings[key].bit,name:tricks[id]};
}
export function commandFor(id:number,device:Device,layout:Layout){
 const {row,key,turn,gas}=moveDetail(id);
 let prefix='';
 if(row===0)prefix='Neutral';
 else if(row<8){
  const side=turn?layout.direction(turn<0?'left':'right'):'';
  const push=gas?layout.direction(gas<0?'brake':'push'):'';
  prefix=device==='keyboard'?push+side:layout.movement(device)+' '+symbols[row];
 }
 return (prefix?prefix+' + ':'')+layout.prompt(key,device);
}
export const inPose=(p:Float32Array,id:number)=>{
 const index=id<=32?id-1:id-11;
 return !!(p[index<20?R.pending_a:R.pending_b]&(1<<(index%20)));
};
export function collectMoves(p:Float32Array,list:number[]){
 const a=p[R.clean_a],b=p[R.clean_b];
 let added=0;
 for(const hi of [0,1]){
  let bits=hi?b:a;
  while(bits){
   const i=31-Math.clz32(bits),id=moveIds[i+hi*20];
   if(!list.includes(id)){list.push(id);added++}
   bits&=~(1<<i);
  }
 }
 return added;
}
