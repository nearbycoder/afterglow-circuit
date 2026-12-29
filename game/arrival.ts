import type {Device} from './bindings';

// A link from the cover opens a new document. Carry the input that
// activated the link for this navigation only, never into the save.
const key='afterglow-circuit:launch';
export function leavingCover(device:Device,buttons=0){
 try{sessionStorage.setItem(key,JSON.stringify({device,buttons,at:Date.now()}))}
 catch{ /* Private browsing may deny storage. */ }
}
export function arrival():{device:Device;buttons:number}|undefined{
 try{
  const raw=sessionStorage.getItem(key);
  if(!raw)return;
  sessionStorage.removeItem(key);
  const {device,buttons,at}=JSON.parse(raw);
  if(device!=='keyboard'&&device!=='xbox'&&device!=='touch')return;
  if(!Number.isFinite(at)||Date.now()<at||Date.now()-at>60000)return;
  return {device,buttons:device==='xbox'?buttons&65535:0};
 }catch{ return }
}
