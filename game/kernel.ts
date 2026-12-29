import {nativeKernel} from './native';
import { R0,L0,R } from './schema';

export interface Exports {
  memory: Pick<WebAssembly.Memory,'buffer'|'grow'>
  __wasm_call_ctors: () => void
  blood_alloc: (length: number, align: number) => number
  ac_view: (...args:number[])=>void
  ac_step: (...args:number[])=>void
  ac_pose: (...args:number[])=>number
  ac_live: (...args:number[])=>number
  ac_walks: (...args:number[])=>number
  ac_harbor: (...args:number[])=>number
  ac_reward: (...args:number[])=>void
  ac_bank: (address:number)=>void
  ac_contract: (...args:number[])=>void
}
export const root = new URL('./', import.meta.url);
export function asset(file: string) { return new URL(file,root).href }
export async function binary(path:string,signal?:AbortSignal) {
 const r=await fetch(asset(path),{signal});
 if(!r.ok)throw Error('Could not load '+path+' ('+r.status+')');
 const raw=await r.arrayBuffer();
 if(new Uint8Array(raw,0,Math.min(raw.byteLength,1))[0]!==0x1f)return raw;
 if(typeof DecompressionStream==='undefined')throw Error('This browser cannot unpack city assets. Update your browser and try again.');
 const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'));
 return new Response(stream).arrayBuffer();
}

export class Kernel {
 readonly e:Exports;
 readonly p:number;
 readonly look:number;
 readonly view:number;
 readonly pose:number;
 readonly display:number;
 readonly shapes:number;
 count=0;
 constructor(exports:Exports) {
  this.e=exports;
  this.e.__wasm_call_ctors?.();
  this.p=this.reserve(2048);
  this.look=this.reserve(256);
  this.view=this.reserve(256);
  this.pose=this.reserve(384*80);
  this.display=this.reserve(2048);
  this.shapes=this.reserve(32*12000);
  // Leave room for the live scene's temporary vectors. Subsequent growth
  // detaches typed arrays, so callers also refresh views after allocation.
  this.e.memory.grow(12);
  this.rider.set(R0);
  this.outfit.set(L0);
 }
 reserve(bytes:number) {
  const addr=this.e.blood_alloc(bytes,16)>>>0;
  if(!addr)throw Error('Simulation memory exhausted');
  return addr;
 }
 get rider(){return new Float32Array(this.e.memory.buffer,this.p,R0.length)}
 get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,L0.length)}
 get camera(){return new Float32Array(this.e.memory.buffer,this.view,56)}
 get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12000*8)}
 static async load(){
  if(location.protocol==='prism:'){
   if(!window.afterglowBlood)throw Error('Missing native Blood extension. Rebuild the desktop package.');
   return new Kernel(nativeKernel(window.afterglowBlood));
  }
  const {instance}=await WebAssembly.instantiate(await binary('circuit.wasm'));
  return new Kernel(instance.exports as unknown as Exports);
 }
 frame(x:number,y:number,z:number,yaw:number,pitch:number,aspect:number,fov:number,span:number){
  this.e.ac_view(this.view,56,x,y,z,yaw,pitch,aspect,fov,span);
  const view=this.camera;
  view.fill(0,52);
  return view;
 }
 figure(p?:Float32Array,look=this.look,detail=1){
  if(p)new Float32Array(this.e.memory.buffer,this.display,R0.length).set(p);
  const n=this.e.ac_pose(p?this.display:this.p,look,this.pose,384,detail);
  return new Float32Array(this.e.memory.buffer,this.pose,n*20);
 }
 step(gas:number,turn:number,held=0,pressed=0,look=0){
  this.e.ac_step(this.p,this.shapes,this.count,gas,turn,held,pressed,look);
 }
}

export interface District {
 index:number
 pieces:Float32Array
 shapes:Float32Array
}
export async function getDistrict(index:number):Promise<District>{
 const request=new AbortController();
 const timer=setTimeout(()=>request.abort(),15000);
 try{return parseDistrict(index,await binary('city/'+index+'.bin',request.signal))}
 finally{clearTimeout(timer)}
}
export function parseDistrict(index:number,b:ArrayBuffer):District{
 const [tag,ver,n,k]=new Uint32Array(b,0,4);
 if(tag!==0x54434741||ver!==1||16+n*80+k*32!==b.byteLength)throw Error('Incompatible city file');
 return {index,pieces:new Float32Array(b,16,n*20),shapes:new Float32Array(b,16+n*80,k*8)};
}
