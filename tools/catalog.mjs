// Frame 120+i in the authoring scene is a lit, centred turntable still for part i.
// Preserve the per-part cache across changes to unrelated mesh constructors.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs';
import {resolve} from 'node:path';

const cache=resolve('.tools/catalog');
mkdirSync(cache,{recursive:true});
const dir=process.env.BLOODSHOT_HOME||resolve('.tools/bloodshot');
const path=cache+'/inputs.json';
const keys=existsSync(path)?JSON.parse(readFileSync(path,'utf8')):{};
const parts=JSON.parse(readFileSync('assets/generated/meshes.json','utf8'));
const raw=readFileSync('assets/generated/prismkit.glb');
const doc=JSON.parse(raw.toString('utf8',20,20+raw.readUInt32LE(12)));
const source=readFileSync('bloodshot/prismkit/main.blood','utf8');
const camera=source.slice(0,source.indexOf('priv fn build'))+source.slice(source.indexOf('impl bloodshot.Painter'));
const size=320,columns=14;
const pending=[],files=[],next={};
for(const [id,part] of parts.entries()){
 const frame='f'+(120+id),file=cache+'/'+frame+'.png';
 const prim=doc.meshes[part.mesh].primitives[0];
 const sum=createHash('sha256').update(camera).update(String(size)).update(part.name).update(String(id));
 for(const index of [prim.indices,...Object.values(prim.attributes)]){
  const view=doc.bufferViews[doc.accessors[index].bufferView];
  const offset=28+raw.readUInt32LE(12)+(view.byteOffset||0);
  sum.update(raw.subarray(offset,offset+view.byteLength));
 }
 const key=sum.digest('hex');
 if(!existsSync(file)||keys[frame]!==key||process.argv.includes('--force'))pending.push(frame);
 next[frame]=key;files.push(file);
}
if(pending.length){
 execFileSync(resolve(dir,'target/prismkit'),['--size',size+'x'+size,'--scale','1','--stills',cache,'--at',pending.join(',')],{
  cwd:dir,env:{...process.env,BLOODSHOT_SPP:'32'},stdio:['ignore','inherit','inherit']
 });
}
const tmp=cache+'/parts.webp';
execFileSync('magick',['montage',...files,'-strip','-tile',columns+'x','-geometry','192x192+0+0','-quality','88',tmp]);
renameSync(tmp,'assets/generated/parts.webp');
writeFileSync(path,JSON.stringify(next,null,2));
console.log(pending.length,'new Bloodshot renders in an atlas of',parts.length,'parts');
