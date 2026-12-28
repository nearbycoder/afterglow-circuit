import {build} from 'esbuild';
await build({
 entryPoints:['game/index.ts'],bundle:true,format:'esm',target:'es2022',outfile:'website/public/game/start.js',
 loader:{'.glsl':'text','.wgsl':'text'},legalComments:'none',minify:!process.env.DEBUG,logLevel:'info'
});
