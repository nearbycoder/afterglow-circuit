// Run producers in dependency order. Fingerprint both sides of each edge so
// a deleted or edited output is repaired, even when inputs did not change.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {globSync,readFileSync,writeFileSync,mkdirSync,existsSync,renameSync} from 'node:fs';
const cache='.tools/build-cache.json',force=process.argv.includes('--force');
mkdirSync('.tools',{recursive:true});
const old=existsSync(cache)?JSON.parse(readFileSync(cache,'utf8')):{};
function digest(patterns){
 const h=createHash('sha256');
 for(const pattern of patterns){
  const names=globSync(pattern).sort();
  if(!names.length)return '';
  for(const name of names)h.update(name+'\0').update(readFileSync(name));
 }
 return h.digest('hex');
}
function build(name,deps,outputs,command){
 const inputs=digest(['tools/rebuild.mjs','package-lock.json',...deps]);
 if(!inputs)throw Error('Missing input for '+name);
 if(!force&&old[name]?.inputs===inputs&&old[name].outputs===digest(outputs)){
  console.log('Cached',name);return;
 }
 console.log('Building',name);
 const [file,...args]=command;
 execFileSync(file,args,{stdio:'inherit'});
 const fresh=digest(outputs);
 if(!fresh)throw Error('Missing output for '+name);
 old[name]={inputs,outputs:fresh};
 writeFileSync(cache+'.part',JSON.stringify(old,null,2));renameSync(cache+'.part',cache);
}
const blood=['tools/setup.sh','tools/env.sh'];
const kit=['assets/generated/prismkit.glb','assets/generated/meshes.json','engine/meshes.blood','website/public/game/prismkit.bin'];
build('Prism kit',[...blood,'bloodshot/prismkit/*.blood','tools/kit.sh','tools/mesh-index.mjs','tools/mesh-pack.mjs'],kit,['bash','tools/kit.sh']);
build('Simulation and city',[...blood,'tools/install-blood.sh','engine/*.blood','tools/wasm-toolchain.sh','tools/drafts.ts','worlds/additions.json','assets/generated/meshes.json','tools/engine.sh','tools/levels.mjs','tools/audit-zones.mjs','tools/surfaces.mjs'],[
 'game/schema.ts','worlds/landmarks.json','website/public/game/circuit.wasm','website/public/game/finish.png',
 ...Array.from({length:7},(_,i)=>'website/public/game/city/'+i+'.bin')],['bash','tools/engine.sh']);
build('Crew race recordings',['website/public/game/circuit.wasm','website/public/game/city/*.bin','tools/rivals.ts','tests/bench.ts',
 'game/*.ts','worlds/*.ts','worlds/landmarks.json','website/lib/catalog.ts','tools/node.mjs','package-lock.json'],[
 'worlds/pace.json',...Array.from({length:12},(_,i)=>'website/public/game/rivals/'+i+'.bin')],['node','tools/node.mjs','tools/rivals.ts']);
build('Printed art',['assets/source/art/*.png','tools/images.sh'],['website/public/icon*.png','website/public/art/*.webp'],['bash','tools/images.sh']);
if(!process.argv.includes('--skip-stills')){
 build('Parts contact sheet',[...kit,'tools/catalog.mjs','bloodshot/prismkit/main.blood'],['assets/generated/parts.webp'],
 ['bash','-c','source tools/env.sh && node tools/catalog.mjs'+(force?' --force':'')]);
}
build('Browser game',['game/*.ts','worlds/*.ts','worlds/*.json','shaders/*.*','website/lib/*.ts','tools/bundle.mjs','tools/glsl.mjs'],
 ['website/public/game/start.js'],['node','tools/bundle.mjs']);

