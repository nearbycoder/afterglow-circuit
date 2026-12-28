// Local, versioned text exchange. There is deliberately no remote upload or raw SVG import.
export function encodeCode(type:'art'|'line', data:unknown){
 const b=new TextEncoder().encode(JSON.stringify(data));
 let str='';
 for(const u of b)str+=String.fromCharCode(u);
 return 'AC1-'+type+'-'+btoa(str).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
}
export function decodeCode(type:'art'|'line',str:string):unknown {
 const start='AC1-'+type+'-';
 const s=str.trim();
 if(!s.startsWith(start)||s.length>100000||!/^[\w-]+$/.test(s))throw Error('Invalid share code');
 const binary=atob(s.slice(start.length).replaceAll('-','+').replaceAll('_','/'));
 return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary,ch=>ch.charCodeAt(0))));
}
export const escapeHtml=(s:string)=>String(s).replace(/[<>"'&]/g,x=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[x]!));
export function label(n:number){return Math.floor(n).toString().padStart(2,'0')}
export function time(t:number){
 return Math.floor(t/60)+':'+label(Math.floor(t)%60)+'.'+label((t%1)*100)
}
export function shortTime(t:number){
 const s=Math.ceil(Math.max(0,t));
 return Math.floor(s/60)+':'+label(s%60);
}
