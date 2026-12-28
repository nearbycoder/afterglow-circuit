// Data shared by the command-line baker and the local interactive workshop.
// No executable code or URLs in a draft. The compiler still emits the same
// checked scene records for edited streets as for hand-written districts.
export const kinds=['Deck','Launch ramp','Roll-in','Rail','Palm','Scenery'] as const;
export interface Item {
 zone:number; kind:number; x:number; y:number; z:number;
 w:number; h:number; d:number; turn:number; tint:string; mesh:number;
}
export function validate(raw:unknown,meshes:number):Item[]{
 if(!Array.isArray(raw)||raw.length>7*96)throw Error('Expected an array of workshop items.');
 const counts=Array(7).fill(0);
 return raw.map((row,i)=>{
  const fail=(why:string)=>{throw Error('Item '+(i+1)+' • '+why)};
  if(!row||typeof row!=='object'||Array.isArray(row))fail('Expected an object');
  const {zone,kind,x,y,z,w,h,d,turn,tint,mesh}=row;
  if(!Number.isInteger(zone)||zone<0||zone>=7||++counts[zone]>96)fail('Use up to 96 items per district');
  if(!Number.isInteger(kind)||!kinds[kind])fail('Unknown object');
  if(!Number.isInteger(mesh)||mesh<0||mesh>=meshes)fail('Unknown mesh');
  if(!Number.isInteger(turn)||turn<0||turn>3)fail('Turn must be 0, 1, 2 or 3');
  if(typeof tint!=='string'||!/^#[0-9a-f]{6}$/i.test(tint))fail('Expected a six-digit hex color');
  if(![x,y,z,w,h,d].every(Number.isFinite))fail('Use numbers for dimensions and position');
  if(Math.max(Math.abs(x),Math.abs(z))>143||y< -8||y>82)fail('Move the item inside this district');
  if(kind===3){
   if(Math.abs(w)>143||Math.abs(d)>143||h< -8||h>82)fail('Move the rail end inside this district');
   if(Math.hypot(w-x,d-z)<.5||Math.hypot(w-x,h-y,d-z)>68)fail('Rail length must be 0.5 to 68 m');
  }else{
   const sideways=kind!==0&&turn%2;
   if(Math.min(w,h,d)<.08||Math.max(w,h,d)>48)fail('Sizes must be between 0.08 and 48 m');
   if(Math.abs(x)+(sideways?d:w)/2>144||Math.abs(z)+(sideways?w:d)/2>144)fail('Keep the footprint in one district');
   if((kind===1||kind===2)&&(w<.5||d<h*.75))fail('Give the ramp a wider or longer run');
  }
  return {zone,kind,x,y,z,w,h,d,turn,tint,mesh};
 });
}
export function encode(draft:Item[],zone:number){
 return new Float32Array(draft.filter(i=>i.zone===zone).flatMap(p=>[p.kind,p.x,p.y,p.z,p.w,p.h,p.d,p.turn,parseInt(p.tint.slice(1),16),p.mesh]));
}

