import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {decodeBank,distant,Batch} from '../game/mesh';
import {bytes,districts} from './bench';
import {parseDistrict} from '../game/kernel';
const src=readFileSync('assets/generated/prismkit.glb');
const gltf=JSON.parse(src.toString('utf8',20,20+src.readUInt32LE(12)));
const base=28+src.readUInt32LE(12);
const get=(id:number,components:number)=>{
 const a=gltf.accessors[id],v=gltf.bufferViews[a.bufferView];
 const pos=base+(v.byteOffset??0)+(a.byteOffset??0),step=v.byteStride||components*4;
 return (i:number,j=0)=>components===1?src.readUInt32LE(pos+i*step):src.readFloatLE(pos+i*step+j*4);
};
const bank=bytes('prismkit.bin'),meshes=decodeBank(bank);
assert.equal(gltf.asset.generator,'bloodshot');assert.equal(meshes.length,gltf.nodes.length);
const meta=JSON.parse(readFileSync('assets/generated/meshes.json','utf8'));
const quality=new Float32Array(52);quality[39]=.65;quality[45]=1080;quality[49]=3;
const group=new Batch();
group.data[0]=group.data[5]=group.data[10]=1;group.n=1;
let max=0,reduced=0,full=0,coarse=0;
for(const [i,m] of meshes.entries()){
 const p=gltf.meshes[gltf.nodes[i].mesh].primitives[0];
 assert.equal(m.vertices.length,meta[i].vertices*8);
 assert.equal(m.count,meta[i].triangles*3);
 const load=[get(p.attributes.POSITION,3),get(p.attributes.NORMAL,3),get(p.attributes.TEXCOORD_0,2)];
 let error=0;
 for(let k=0;k<m.vertices.length;k++){
  const channel=k%8,pos=k>>3;
  const sample=load[Math.floor(channel/3)](pos,channel%3);
  error=Math.max(error,Math.abs(sample-m.vertices[k]));
 }
 assert.ok(error<.00006,meta[i].name+' error '+error);
 max=Math.max(max,error);
 const idx=get(p.indices,1);
 for(let j=0;j<m.count;j++)assert.equal(m.indices[j],idx(j));
 assert.ok(m.indices.every(v=>v*8<m.vertices.length));
 group.data[11]=-1;
 assert.equal(distant(m,group,quality),false);
 if(m.low){
  assert.ok(m.low<m.count&&m.error>=0);
  group.data[11]=-100;
  assert.ok(distant(m,group,quality));
  reduced++;
 }
 full+=m.count/3;coarse+=(m.low||m.count)/3;
}
assert.ok(coarse<.60*full&&reduced>32);
assert.throws(()=>decodeBank(bank.slice(0,-24)));
assert.throws(()=>decodeBank(new ArrayBuffer(24)));
assert.throws(()=>parseDistrict(0,bank));
const city=districts();
assert.equal(city.zones.size,7);
for(const z of city.zones.values()){
 const {pieces,shapes}=z.data;
 assert.ok(pieces.length>20000&&shapes.length>700);
 assert.ok(pieces.every(Number.isFinite)&&shapes.every(Number.isFinite));
 for(let i=19;i<pieces.length;i+=20)assert.ok(Number.isInteger(pieces[i])&&meshes[pieces[i]]);
}
console.log(`${meshes.length} packed Bloodshot parts, ${reduced} LODs, ${full} source triangles, ${coarse} distant. Max quantization error ${max.toExponential(3)}. Seven valid city streams.`);
