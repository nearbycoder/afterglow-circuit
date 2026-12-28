import type {Exports} from './kernel';

type Bridge=(op:number,buffer:ArrayBuffer,...args:number[])=>number;
declare global {
 interface Window {afterglowBlood?:Bridge}
}
// The desktop web process maps this fixed, private arena for each call. All
// addresses are byte offsets just as they are in wasm32, never native pointers.
export function nativeKernel(dispatch:Bridge):Exports{
 const buffer=new ArrayBuffer(4*1024*1024);
 let next=16;
 const fn=(id:number)=>(...args:number[])=>{
  const code=dispatch(id,buffer,...args);
  if(code<0)throw Error('Desktop simulation rejected call '+id+' ('+code+')');
  return code;
 };
 return {
  memory:{buffer,grow:()=>buffer.byteLength/65536},
  __wasm_call_ctors(){},
  blood_alloc(length,align){
   const start=Math.ceil(next/align)*align;
   if(!length||start+length>buffer.byteLength)return 0;
   next=start+length;
   return start;
  },
  ac_step:fn(0),ac_pose:fn(1),ac_view:fn(2),ac_live:fn(3),ac_harbor:fn(4),
  ac_contract:fn(5),ac_bank:fn(6),ac_reward:fn(7),ac_walks:fn(8)
 };
}
