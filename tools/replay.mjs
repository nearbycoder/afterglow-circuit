import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {R,R0} from '../game/schema.ts';
export async function simulator(){
 const {instance:{exports:e}}=await WebAssembly.instantiate(readFileSync('website/public/game/circuit.wasm'));
 e.__wasm_call_ctors();
 const p=e.blood_alloc(2048,16), b=e.blood_alloc(4000*32,16);
 const blocks=[];
 for(let id=0;id<7;id++){
  const z=gunzipSync(readFileSync('website/public/game/city/'+id+'.bin'));
  blocks.push(z.subarray(16+80*z.readUInt32LE(8)));
 }
 const shapes=Buffer.concat(blocks);
 new Uint8Array(e.memory.buffer,b,shapes.length).set(shapes);
 const r=new Float32Array(e.memory.buffer,p,R0.length);
 return {e,p,b,r,blocks,reset(x,z,y=0,dir=0){
   r.set(R0);r[R.x]=x;r[R.z]=z;r[R.y]=y;r[R.yaw]=r[R.travel]=dir;
  },step(gas=1,turn=0,held=0,pressed=0,look=0){
   e.ac_step(p,b,shapes.length/32,gas,turn,held,pressed,look);
  }};
}

