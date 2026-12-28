import {shaders} from './glsl.mjs';
import {build} from 'esbuild';
import {mkdirSync,cpSync} from 'node:fs';
const out='target/workshop';
mkdirSync(out+'/game',{recursive:true});
for(const [src,dest] of [
 ['tools/workshop/index.html','index.html'],['tools/workshop/paper.css','paper.css'],
 ['assets/generated/parts.webp','parts.webp'],['website/public/art','art'],
 ['website/node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2','anton.woff2'],
 ...['prismkit.bin','circuit.wasm','finish.png'].map(p=>['website/public/game/'+p,'game/'+p])
])cpSync(src,out+'/'+dest,{recursive:true});
await build({entryPoints:['tools/workshop/app.ts'],bundle:true,format:'esm',target:'es2022',outfile:out+'/game/workshop.js',plugins:[shaders],sourcemap:true});
if(!process.argv.includes('--build-only')){
 process.env.AC_PORT??='4823';process.argv.push('--workshop');
 await import('./serve.mjs');
}
