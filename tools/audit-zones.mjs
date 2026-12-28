import {gunzipSync} from 'node:zlib';
import {readFileSync,writeFileSync} from 'node:fs';
const nodes=[],warnings=[];
let total=0;
for(let id=0;id<7;id++){
 const raw=gunzipSync(readFileSync('website/public/game/city/'+id+'.bin'));
 const off=16+raw.readUInt32LE(8)*80,n=raw.readUInt32LE(12);
 const shapes=Array.from({length:n},(_,i)=>Array.from({length:8},(_,j)=>raw.readFloatLE(off+i*32+j*4)));
 const [_,cx,,cz]=shapes[0];
 let markers=[];
 for(const [kind,x,y,z,turn,,d,tag] of shapes){
  if(kind<10)continue;
  total++;
  const contact=y-(kind===10?.08:.95);
  const surfaces=shapes.filter(([k,X,Y,Z,w,h,l])=>k<5&&k!==3&&Math.abs(X-x)<=w/2&&Math.abs(Z-z)<=l/2).map(([k,X,Y,Z,w,h,l,a])=>{
   if(k===1)return [Y+h/2,Y-h/2];
   const t=.5+[(Z-z)/l,(x-X)/w,(z-Z)/l,(X-x)/w][a%4];
   return [Y+h*((k===4?t*t:t)-.5),Y-h/2];
  });
  const hidden=surfaces.some(([top,bottom])=>contact+.54<top&&contact+1.46>bottom);
  const base=Math.max(-1,...surfaces.map(t=>t[0]).filter(t=>t<contact+.54));
  const m={id:tag,x:+(x-cx).toFixed(2),y:+contact.toFixed(2),z:+(z-cz).toFixed(2),kind,turn};
  if(hidden||contact-base>2.7)warnings.push({zone:id,...m,base,hidden});
  markers.push(m);
 }
 nodes.push({id,x:cx,z:cz,markers});
}
console.log(total+' items / '+warnings.length+' flagged');
for(const w of warnings)console.log(w.zone,w.kind,w.id,w.x,w.y,w.z,'floor',w.base,w.hidden?'obstructed':'height');
writeFileSync('worlds/landmarks.json',JSON.stringify(nodes,null,2)+'\n');
if(warnings.length)process.exitCode=1;
