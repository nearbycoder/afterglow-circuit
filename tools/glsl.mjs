// Shared material and post-processing math uses an explicitly typed WGSL subset.
// Project-specific texture reads and entry points stay in the two native shader dialects.
import {readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
export function glsl(text){
 return text.replace(/fn (\w+)\(([^)]*)\)\s*->\s*(\w+)\s*\{/g,(_,name,args,type)=>{
   const fields=args.trim()?args.split(',').map(x=>x.trim().replace(/(\w+)\s*:\s*(\w+)/,'$2 $1')).join(', '):'';
   return type+' '+name+'('+fields+') {';
  })
  .replace(/\b(let|var)\s+(\w+)\s*:\s*(\w+)\s*=/g,'$3 $2=')
  .replace(/\bcam\.vp\b/g,'VP').replace(/\bcam\.light\b/g,'lightVP').replace(/\bcam\./g,'')
  .replace(/\b(vec[234])f\b/g,'$1').replace(/\b(vec[234])i\b/g,'i$1')
  .replace(/\bf32\b/g,'float').replace(/\bi32\b/g,'int').replace(/\bu32\b/g,'uint')
  .replace(/\batan2\(/g,'atan(').replace(/\bselect\(/g,'pick(')
  .replace(/\binverseSqrt\b/g,'inversesqrt');
}
export const shaders={name:'ink-shaders',setup(build){
 build.onLoad({filter:/\.(glsl|wgsl)$/},({path})=>{
  const deps=[];
  const contents=readFileSync(path,'utf8').replace(/\/\/ @include (\S+)/g,(_,name)=>{
   const file=resolve(dirname(path),name);deps.push(file);
   const src=readFileSync(file,'utf8');
   return path.endsWith('glsl')?glsl(src):src;
  });
  return {contents,loader:'text',watchFiles:deps};
 });
}};

