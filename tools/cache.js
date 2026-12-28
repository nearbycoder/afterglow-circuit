// A tab stays with one release until the last client closes. Music, video and
// range requests go straight to the network. A visit downloads only the art
// and districts it needs. Each completed fetch works offline on later runs.
const prefix='afterglow-'+self.registration.scope;
const store=prefix+'__VERSION__',shells=__SHELLS__;
const url=file=>new URL(file,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(store);
 await cache.addAll(shells.map(path=>new Request(url(path),{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==store).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET'||r.headers.has('range'))return;
 let file=r.url.slice(self.registration.scope.length).split('?')[0];
 if(file===''||file==='play'||file==='play/')file=file?'play/index.html':'index.html';
 if(!/^(?:(?:play\/)?index\.html|(?:static|game|fonts|art|stills)\/[\w.\/-]+|icon\.png)$/.test(file))return;
 const key=url(file);
 event.respondWith((async()=>{
  const cache=await caches.open(store);
  const hit=await cache.match(key);
  if(hit)return hit;
  const response=await fetch(r);
  if(response.ok&&response.status===200&&response.type==='basic'){
   try{await cache.put(key,response.clone())}catch{/* private mode or quota */}
  }
  return response;
 })());
});
