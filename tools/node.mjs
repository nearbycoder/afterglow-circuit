// Execute a TS tool with the same JSON and shader loader as the browser bundle.
import {build} from 'esbuild';
import {shaders} from './glsl.mjs';
import {pathToFileURL} from 'node:url';
import {basename,resolve} from 'node:path';
import {rmSync} from 'node:fs';
const entry=process.argv[2];
if(!entry)throw Error('Pass a TypeScript entry path.');
const outfile=resolve('.tools',basename(entry)+'.'+process.pid+'.mjs');
await build({entryPoints:[entry],outfile,platform:'node',format:'esm',bundle:true,packages:'external',target:'node22',plugins:[shaders],sourcemap:'inline'});
try{await import(pathToFileURL(outfile).href)}finally{rmSync(outfile,{force:true})}

