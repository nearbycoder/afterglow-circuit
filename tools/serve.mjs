// Static release host with directory redirects and byte ranges for media tests.
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css',
 '.png':'image/png','.webp':'image/webp','.wasm':'application/wasm','.woff2':'font/woff2','.json':'application/json',
 '.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.mp4':'video/mp4','.webm':'video/webm','.vtt':'text/vtt'};
const port=Number(process.env.AC_PORT||4173),dir=resolve(process.argv.includes('--workshop')?'target/workshop':'dist');
createServer((req,res)=>{
 function stop(status){res.writeHead(status);res.end()}
 if(!['GET','HEAD'].includes(req.method))return stop(405);
 try{
  const {pathname,search}=new URL(req.url,'http://127.0.0.1');
  let p=resolve(dir,'.'+decodeURIComponent(pathname));
  if(p!==dir&&!p.startsWith(dir+sep))return stop(403);
  if(statSync(p).isDirectory()){
   if(!pathname.endsWith('/')){
    res.setHeader('Location',pathname+'/'+search);return stop(301);
   }
   p=resolve(p,'index.html');
  }
  const {size}=statSync(p);
  let start=0,end=size-1,code=200;
  if(req.headers.range){
   const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
   if(!match)return stop(416);
   start=match[1]?+match[1]:Math.max(0,size-Number(match[2]));
   if(match[1]&&match[2])end=Math.min(end,Number(match[2]));
   if(start>end){res.setHeader('Content-Range','bytes */'+size);return stop(416)}
   res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);code=206;
  }
  res.writeHead(code,{'Content-Type':types[extname(p)]||'application/octet-stream',
   'Cache-Control':'no-cache','Content-Length':end-start+1,'Accept-Ranges':'bytes'});
  if(req.method==='HEAD'||!size){res.end();return}
  const stream=createReadStream(p,{start,end});stream.pipe(res);
  res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());
 }catch{stop(404)}
}).listen(port,'127.0.0.1',()=>console.log('Afterglow Circuit on http://127.0.0.1:'+port+'/'));
