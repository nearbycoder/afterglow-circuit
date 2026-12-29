import assert from 'node:assert/strict';
import {City} from '../game/space';
import {parseDistrict} from '../game/kernel';
import {bytes} from './bench';

let ms=0,down=true;
const times:number[]=[];
const city=new City(async id=>{
 if(id===1){
  times.push(ms);if(down)throw Error('no connection');
 }
 return parseDistrict(id,bytes('city/'+id+'.bin'));
},()=>ms);
const drain=async()=>Promise.allSettled(city.pending.values());
await city.load(0);
city.stream(0,97);await drain();
assert.equal(city.zones.has(1),false);
city.stream(0,97,33,0);city.stream(0,97,33,0);
await drain();
assert.deepEqual(times,[0]);
assert.ok(city.retrying(1));
for(ms=0;ms<=59000;ms+=5){
 // Two hundred frames per second next to the unloaded boundary.
 city.stream(0,-144,33);
 if(city.pending.size)await drain();
}
assert.deepEqual(times,[0,1000,3000,7000,15000,31000,51000]);
assert.equal(city.zones.has(1),false);
await assert.rejects(city.load(1),/no connection/);
assert.equal(times.length,8,'map can request an immediate retry');
down=false;
city.reconnect();
city.stream(0,-144,16,0);
const a=city.load(1),b=city.load(1);
assert.equal(await a,await b);
assert.equal(times.length,9,'map, stream and warp share a single request');
assert.ok(city.zones.has(1)&&!city.retrying(1));
assert.equal(city.pending.size,0);
assert.equal(city.stream(0,-146),1);
await assert.rejects(city.load(9),/Unknown district/);
console.log('Predictive streaming at 200 Hz, retry backoff, explicit travel, shared requests and reconnection');
