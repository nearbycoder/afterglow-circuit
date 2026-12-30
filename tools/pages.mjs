// Prerender both Vinext entrypoints as independent, portable app shells. The
// same React components hydrate for GitHub Pages, the desktop host and tests.
import {build} from 'esbuild';
import {createRequire} from 'node:module';
import {resolve,join,relative,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {cpSync,mkdirSync,readFileSync,writeFileSync,readdirSync,rmSync} from 'node:fs';
const origin=process.env.AC_BASE||'/';
if(!/^\/(?:[a-zA-Z0-9_.-]+\/)*$/.test(origin)||origin.split('/').some(s=>s==='.'||s==='..'))throw Error('Set AC_BASE to / or /project-name/');
const site=resolve('website'),out=resolve(process.env.AC_TARGET==='desktop'?'target/linux/data':'dist'),release=join(out,origin.slice(1));
const require=createRequire(join(site,'package.json'));
const postcss=require('postcss'),tailwind=require('@tailwindcss/postcss');
const url=(process.env.AC_ORIGIN||'https://nearbycoder.github.io').replace(/\/$/,'')+origin;
const digest=data=>createHash('sha256').update(data).digest('hex').slice(0,16);
function write(file,data){
 const f=join(release,file);mkdirSync(dirname(f),{recursive:true});
 writeFileSync(f,data);
}
const fonts=['barlow-condensed/latin-700','barlow-condensed/latin-800-italic','barlow/latin-500','barlow/latin-700','anton/latin-400'];
rmSync(out,{recursive:true,force:true});
cpSync(join(site,'public'),release,{recursive:true});
const names=[];
for(const name of fonts){
 const f=require.resolve('@fontsource/'+name+'.css');
 const css=readFileSync(f,'utf8').replace(/url\(\.\/files\/([^)]*)\)/g,(_,file)=>{
  write('fonts/'+file,readFileSync(join(dirname(f),'files',file)));
  return 'url('+origin+'fonts/'+file+')';
 });
 names.push(css);
 write('fonts/'+name.split('/')[0]+'-LICENSE.txt',readFileSync(join(dirname(f),'LICENSE')));
}
for(const path of ['app/globals.css','app/zine.css','app/play/play.css']){
 const file=resolve(site,path);
 const contents=readFileSync(file,'utf8').replaceAll('url(/art/','url('+origin+'art/');
 if(path.endsWith('zine.css')){names.push(contents);continue}
 const css=await postcss([tailwind({base:site,optimize:true})]).process(contents,{from:file});
 names.push(css.css);
}
const style=await build({
 stdin:{contents:names.join('\n'),resolveDir:site,loader:'css'},bundle:false,minify:true,write:false,
});
const css=style.outputFiles[0].contents,cssFile='static/screen-'+digest(css)+'.css';
write(cssFile,css);
const shells=[cssFile,'icon.png'];
const included=new Set(['tailwindcss','tw-animate-css']);
for(const path of ['','play/']){
 const common={
  absWorkingDir:site,bundle:true,write:false,jsx:'automatic',target:'es2022',
  tsconfig:'tsconfig.json',legalComments:'none',loader:{'.css':'empty'},minify:true,
  define:{'process.env.NODE_ENV':'"production"',__CIRCUIT_ROOT__:JSON.stringify(origin)}
 };
 const input=contents=>({resolveDir:site,sourcefile:'entry.tsx',loader:'tsx',contents:"import App from './app/"+path+"page';\n"+contents});
 const {outputFiles:[ssr]}=await build({...common,stdin:input(`
  import {renderToString} from 'react-dom/server';
  module.exports=renderToString(<App/>);
 `),platform:'node',format:'cjs'});
 const exp={exports:{}};
 new Function('module','exports','require',ssr.text)(exp,exp.exports,require);
 const {outputFiles:[client],metafile}=await build({...common,metafile:true,stdin:input(`
  import {hydrateRoot} from 'react-dom/client';
  hydrateRoot(document.getElementById('root')!,<App/>);
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    const root=__CIRCUIT_ROOT__;
    navigator.serviceWorker.register(root+'sw.js',{scope:root,updateViaCache:'none'}).catch(()=>{});
  }
 `),platform:'browser',format:'esm'});
 for(const file of Object.keys(metafile.inputs)){
  const pkg=file.split('node_modules/').at(-1);
  if(pkg===file)continue;
  const segments=pkg.split('/');
  included.add(segments.slice(0,pkg.startsWith('@')?2:1).join('/'));
 }
 const name='static/'+(path?'play':'site')+'-'+digest(client.contents)+'.js';
 const title=path?'Play Afterglow Circuit':'Afterglow Circuit — Skate Prism Bay';
 const desc='A free open-world inline skating adventure. Chain tricks, paint murals and throw a festival across Prism Bay. Play in your browser.';
 // The anonymous counter runs on the public front page only, never in the game or the desktop app.
 const counter=path||process.env.AC_TARGET==='desktop'?'':'<script referrerpolicy="no-referrer">(async u=>{try{await fetch(u,{referrerPolicy:"no-referrer"});await import(u)}catch{}})("https://app.bloodhog.com/t.js?k=bhp_h8dvxdVLGP7hhwcOqZQI5LTuE1sz5b-GOAku_bpzio4")</script>';
 const html=`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="afterglow-offline" content="1"><meta name="theme-color" content="#0a0a0e"><title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}"><meta property="og:image" content="${url}og.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${url}og.png">
<link rel="icon" type="image/png" href="${origin}icon.png"><link rel="manifest" href="${origin}manifest.webmanifest">
<link rel="canonical" href="${url}${path}"><link rel="stylesheet" href="${origin}${cssFile}">
<link rel="preload" href="${origin}fonts/barlow-condensed-latin-800-italic.woff2" as="font" type="font/woff2" crossorigin>
<script type="module" src="${origin}${name}"></script>
</head><body><noscript>Turn on JavaScript to skate in Prism Bay.</noscript><div id="root">${exp.exports}</div>${counter}</body></html>`;
 write(name,client.contents);write(path+'index.html',html);
 shells.push(path+'index.html',name);
 console.log(origin+path,client.contents.length,'bytes of client code');
}
write('404.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Off the map</title><link rel="stylesheet" href="${origin}${cssFile}"></head><body><main><section class="encore"><img alt="" src="${origin}stills/ride-7.webp"><div class="spread"><h2>Off the <em>map</em></h2><a class="slab go" href="${origin}"><span>Back to Prism Bay</span></a></div></section></main></body></html>`);
const icons=[192,512].map(n=>({src:origin+'icon-'+n+'.png',sizes:n+'x'+n,type:'image/png'}));
write('manifest.webmanifest',JSON.stringify({name:'Afterglow Circuit',short_name:'Afterglow',start_url:origin+'play/',scope:origin,display:'standalone',background_color:'#104ee7',theme_color:'#0a0a0e',icons}));
write('.nojekyll','');
for(const name of ['LICENSE','ASSETS.md','licenses/Blood.txt','licenses/Bloodshot.txt','licenses/Blood-notices.md']){
 write(name.startsWith('licenses/')?name:'licenses/'+name+'.txt',readFileSync(name));
}
for(const name of [...included].sort()){
 const folder=join(site,'node_modules',name);
 const path=readdirSync(folder).find(file=>/^licen[sc]e(?:[. -].*)?$/i.test(file));
 if(!path)throw Error('Check licensing for bundled package '+name);
 write('licenses/'+name.replace('/','-')+'.txt',readFileSync(join(folder,path)));
}
const files=readdirSync(release,{recursive:true,withFileTypes:true}).filter(e=>e.isFile())
 .map(e=>relative(release,join(e.parentPath,e.name))).sort();
const listing=Object.fromEntries(files.map(file=>[file,digest(readFileSync(join(release,file)))]));
const sw=readFileSync('tools/cache.js','utf8');
const revision=digest(JSON.stringify(listing)+sw);
const pack=Object.fromEntries(Object.entries(listing).filter(([name])=>shells.includes(name)||/^(?:(?:art|radio|game|fonts)\/|manifest\.webmanifest|icon-\d+\.png)/.test(name)));
write('release.json',JSON.stringify({revision,files:listing},null,2));
write('sw.js',sw.replaceAll('__VERSION__',revision).replace('__SHELLS__',JSON.stringify(shells)).replace('__PACK__',JSON.stringify(pack)));
console.log('Built',files.length,'files in',relative(process.cwd(),release),revision);
