import {districts} from '../website/lib/catalog';
const overSea=(x:number,z:number)=>!districts.some(d=>Math.abs(x-d.x)<=144&&Math.abs(z-d.z)<=144);
import type {Settings} from './save';

export const effects=[
 'Surface grain','Normal maps','Roughness maps','Ambient occlusion',
 'Soft sun shadows','Subsurface scattering','Planar reflections','Water caustics',
 'Fresnel rim light','Volumetric fog','Emissive bloom','ACES filmic tone mapping',
] as const;
export const seaLevel=-1.05;
export const allEffects=(1<<effects.length)-1;
export const lightPass=8|512;
export const bloomPass=1024;
export const mirrorPass=64;
export const smoothPass=4096;
export const on=(view:Float32Array,flags:number)=>(view[48]&flags)!==0;
export function visibleWater(view:Float32Array){
 const x=view[32],z=view[34],a=view[36];
 if(Math.hypot(x+288,z-119)<93)return true;
 if(overSea(x,z))return true;
 const f=Math.min(1.5,Math.atan(view[38]*view[39])+.16);
 for(let i=-2;i<=2;i++){
  const yaw=a+f*i*.5;
  for(const l of [22,55,104]){
   if(overSea(x+Math.sin(yaw)*l,z-Math.cos(yaw)*l))return true;
  }
 }
 return false;
}
export function configure(view:Float32Array,settings:Settings,quality:number,wardrobe=false){
 let flags=settings.effects&allEffects;
 if(settings.smoothing&&quality>1)flags|=smoothPass;
 // Low uses pre-baked cavity shading and keeps the rest of the surface treatment.
 if(quality===1)flags&=~(lightPass|bloomPass|mirrorPass);
 if(wardrobe||!visibleWater(view))flags&=~mirrorPass;
 view[48]=flags;view[49]=quality;view[50]=seaLevel;view[51]=settings.exposure/100;
}

