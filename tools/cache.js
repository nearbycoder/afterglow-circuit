// A running game keeps one release until its last tab closes. The initial
// visit stays small. Players can opt into a complete offline city and radio.
const prefix='afterglow-'+self.registration.scope+'|';
const store=prefix+'__VERSION__',shells=__SHELLS__,pack=__PACK__;
const url=file=>new URL(file,self.registration.scope).href;
const flag=url('.offline-pack');
const source=file=>new Request(url(file)+'?ac='+(pack[file]||'__VERSION__'),{cache:'reload'});
const manifest=async cache=>(await cache.match(flag))?.json();
async function fill(cache,progress,old,previous={}){
 const files=Object.keys(pack);
 let index=0,done=0;
 async function next(){
  while(index<files.length){
   const file=files[index++],key=url(file);
   const present=await cache.match(key);
   let response=present;
   if(!response&&old&&pack[file]===previous[file])response=await old.match(key);
   if(!response){
    response=await fetch(source(file));
    if(!response.ok||response.status!==200||response.type!=='basic')throw Error('Download failed');
   }
   if(!present)await cache.put(key,response);
   progress?.(++done,files.length);
  }
 }
 await Promise.all([next(),next(),next(),next()]);
 await cache.put(flag,new Response(JSON.stringify(pack)));
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(store);
 await Promise.all(shells.map(async file=>{
  const res=await fetch(source(file));
  if(!res.ok)throw Error('Missing shell');
  await cache.put(url(file),res);
 }));
 for(const key of await caches.keys()){
  if(!key.startsWith(prefix)||key===store)continue;
  const old=await caches.open(key),previous=await manifest(old);
  if(previous){await fill(cache,undefined,old,previous);break}
 }
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==store).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
let task;
const observers=new Set();
self.addEventListener('message',event=>{
 const port=event.ports[0],command=event.data;
 if(!port||!['pack-status','pack-save','pack-clear'].includes(command))return;
 event.waitUntil((async()=>{
  try{
   const cache=await caches.open(store);
   if(!task&&command==='pack-save'){
    task=fill(cache,(done,total)=>observers.forEach(p=>p.postMessage({done,total}))).finally(()=>{task=undefined});
   }else if(!task&&command==='pack-clear'){
    task=(async()=>{
     await cache.delete(flag);
     await Promise.all(Object.keys(pack).filter(f=>!shells.includes(f)).map(f=>cache.delete(url(f))));
    })().finally(()=>{task=undefined});
   }
   observers.add(port);await task;
   port.postMessage({ready:!!await manifest(cache)});
  }catch{port.postMessage({error:true})}
  finally{observers.delete(port);port.close()}
 })());
});
// HTMLMediaElement seeks within MP3s using byte ranges, including on phones.
async function bytes(response,range){
 const match=/^bytes=(\d*)-(\d*)$/.exec(range);
 const data=await response.arrayBuffer(),length=data.byteLength;
 const unavailable=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
 if(!match||(!match[1]&&!match[2]))return unavailable();
 const from=match[1]?Number(match[1]):Math.max(0,length-Number(match[2]));
 const to=match[1]&&match[2]?Math.min(length-1,Number(match[2])):length-1;
 if(from>to)return unavailable();
 return new Response(data.slice(from,to+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Content-Length':String(to-from+1),'Accept-Ranges':'bytes',
  'Content-Range':'bytes '+from+'-'+to+'/'+length
 }});
}
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return;
 let file=r.url.slice(self.registration.scope.length).split(/[?#]/,1)[0];
 if(file===''||file==='play'||file==='play/')file=file?'play/index.html':'index.html';
 if(!Object.hasOwn(pack,file)&&!/^stills\/[\w.-]+$/.test(file))return;
 const range=r.headers.get('range'),radio=file.startsWith('radio/');
 event.respondWith((async()=>{
  let cache,hit;
  try{
   cache=await caches.open(store);
   hit=await cache.match(url(file));
  }catch{/* The browser can still be online with Cache Storage disabled. */}
  if(hit)return range&&radio?bytes(hit,range):hit;
  if(range||radio)return fetch(r);
  let response;
  try{response=await fetch(source(file))}
  catch(error){
   // A first-use portrait may race a connection change. Retry the same
   // version once. Leave media and district retry timing to their loaders.
   if(!file.endsWith('.webp')||r.signal.aborted)throw error;
   response=await fetch(source(file));
  }
  if(cache&&response.ok&&response.status===200&&response.type==='basic'){
   try{await cache.put(url(file),response.clone())}catch{/* private mode or quota */}
  }
  return response;
 })());
});
