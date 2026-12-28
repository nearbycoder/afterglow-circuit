// The Pages build supplies a project path. The local Vinext site lives at /.
declare const __CIRCUIT_ROOT__:string;
export const base=typeof __CIRCUIT_ROOT__==='string'?__CIRCUIT_ROOT__:'/';
export const play=base+(base==='/'?'play':'play/');
export const two=(i:number)=>String(i+1).padStart(2,'0');
export const wrap=(i:number,n:number)=>(i%n+n)%n;
