import assert from 'node:assert/strict';
import {MeshoptSimplifier as S} from 'meshoptimizer';
import {gzipSync} from 'fflate';

await S.ready;
const channels=8;
const flexible=/^(mane|puff|wave|sweep|frost|lime|blunt|twists|ringlet|wisps|fade|comet|pagri|curtain|curls|wisp|locs|scarf|beard)$/;
const protectedSilhouettes=/^(face|angular|square|heart|eye|teeth|fingers|peace|grip|lens|ratchet|truss|zip)$/;

function reduce(name,positions,attrs,indices){
 if(indices.length<600||protectedSilhouettes.test(name))return [new Uint32Array(),0];
 const hair=flexible.test(name);
 const ratio=hair?.285:.49;
 const weight=hair?.006:.023;
 const attributes=[weight,weight,weight,hair?.003:.065,hair?.003:.065];
 const [small,err]=S.simplifyWithAttributes(indices,positions,3,attrs,5,attributes,null,
  Math.floor(indices.length/3*ratio)*3,hair?.021:.013,hair?['Permissive','RegularizeLight']:['RegularizeLight','PreserveFolds']);
 return small.length>0&&small.length<indices.length*.90?[small,err]:[new Uint32Array(),0];
}
function encode(indices,header,verts,norms,uv){
 const count=verts.length;
 const out=Buffer.alloc((count*channels+indices.length)*2);
 let at=0;
 // Split the bytes into planes. A repeated habit of generated meshes is
 // identical high bits across an entire run of points along a fabric seam.
 for(let axis=0;axis<channels;axis++){
  const values=axis<3?verts:axis<6?norms:uv;
  const arr=values.map(v=>v[axis%3]);
  let low=Math.min(...arr),step=(Math.max(...arr)-low)/65535;
  if(axis>=3&&axis<6){low=-32768/32767;step=1/32767}
  header.writeFloatLE(low,16+axis*8);
  header.writeFloatLE(step,20+axis*8);
  for(let i=0;i<count;i++){
   const quant=step===0?0:Math.max(0,Math.min(65535,Math.round((arr[i]-low)/step)));
   out[at+i]=quant;out[at+i+count]=quant>>8;
  }
  at+=2*count;
 }
 let prev=0;
 for(let i=0;i<indices.length;i++){
  const delta=(indices[i]-prev)&0xffff;prev=indices[i];
  out[at+i]=delta;out[at+i+indices.length]=delta>>8;
 }
 return out;
}

export function packBank(){
 const fields=[];
 let sum=0,low=0;
 return {
  add(name,verts,norms,uv,idx){
   assert.ok(verts.length>0&&verts.length<=65535);
   const high=Uint32Array.from(idx,([i])=>i);
   const attrs=new Float32Array(verts.length*5);
   for(let i=0;i<verts.length;i++){
    attrs.set(norms[i],i*5);attrs.set(uv[i],i*5+3);
   }
   const pos=new Float32Array(verts.flat());
   const [coarse,relative]=reduce(name,pos,attrs,high);
   assert.ok(coarse.length%3===0&&coarse.every(k=>k<verts.length));
   const lodError=relative*S.getScale(pos,3);
   const data=new Uint16Array(high.length+coarse.length);
   data.set(high);data.set(coarse,high.length);
   const header=Buffer.alloc(80);
   header.writeUInt32LE(verts.length,0);
   header.writeUInt32LE(high.length,4);header.writeUInt32LE(coarse.length,8);
   header.writeFloatLE(lodError,12);
   fields.push(header,encode(data,header,verts,norms,uv));
   sum+=high.length;
   low+=coarse.length||high.length;
   return {vertices:verts.length,lodTriangles:(coarse.length||high.length)/3,lodError:Number(lodError.toPrecision(5))};
  },
  build(){
   const head=Buffer.alloc(8);
   head.write('ACK2',0,'ascii');
   head.writeUInt32LE(fields.length/2,4);
   const packed=gzipSync(Buffer.concat([head,...fields]),{level:9,mtime:0});
   console.log('Draw bank ·',packed.length,'bytes,',sum/3,'full and',low/3,'distant triangles');
   return packed;
  }
 };
}
