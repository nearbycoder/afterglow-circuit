import {readFileSync,writeFileSync} from 'node:fs';
import {PNG} from 'pngjs';
import assert from 'node:assert/strict';

const root='website/public/game';
const {instance:{exports:e}}=await WebAssembly.instantiate(readFileSync(root+'/circuit.wasm'));
e.__wasm_call_ctors();
const size=256*256*4,buffer=e.blood_alloc(size,16);
const packed=new PNG({width:256,height:8*256});
const names=['asphalt','concrete','brushed steel','glass','canvas','water','skin','leaf'];
for(let i=0;i<names.length;i++){
 assert.equal(e.ac_finish(i,256,buffer,size),size);
 const bytes=new Uint8Array(e.memory.buffer,buffer,size);
 packed.data.set(bytes,size*i);
 let low=255,high=0,rough=0;
 for(let j=0;j<size;j+=4){low=Math.min(low,bytes[j]);high=Math.max(high,bytes[j]);rough+=bytes[j+2];assert.ok(bytes[j+3]>0)}
 assert.ok(high>low);
 console.log(names[i], 'normal X',low,high,'mean roughness',(rough/65536/255).toFixed(3));
}
writeFileSync(root+'/finish.png',PNG.sync.write(packed,{colorType:6}));

