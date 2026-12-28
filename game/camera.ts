import { R } from './schema';
import type { Kernel } from './kernel';
import type { Input } from './input';
export const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x));
export const damp=(x:number,y:number,k:number,dt:number)=>x+(y-x)*(1-Math.exp(-k*dt));
export const angle=(v:number)=>Math.atan2(Math.sin(v),Math.cos(v));

export class Chase {
 yaw=0; y=0; arm=4.85; boost=0; grade=0;
 first=true;
 fov=66;
 reduced=false;
 update(k:Kernel,input:Input,dt:number,aspect:number,p=k.rider){
  const speed=p[R.speed];
  const snap=this.first||dt>.5;
  this.first=false;
  const target=p[R.yaw]+input.orbit;
  this.yaw=snap?target:this.yaw+angle(target-this.yaw)*(1-Math.exp(-dt*(input.orbiting?26:this.reduced?11:14.7)));
  const yaw=this.yaw;
  const feet=p[R.y]+p[R.recoil_y];
  this.y=snap?feet:damp(this.y,feet,p[R.vy]<0?12:16,dt);
  this.boost=damp(this.boost,p[R.boosted],7,dt);
  const range=4.85+input.zoom+speed*.035+this.boost*.36+(aspect<1?1.19:0);
  const ax=-Math.sin(yaw),az=Math.cos(yaw);
  const rise=p[R.mode]===1||p[R.mode]===3||this.reduced?0:clamp(-ax*p[R.grade_x]-az*p[R.grade_z],-.5,.5);
  this.grade=snap?rise:damp(this.grade,rise,7,dt);
  const ay=0.209+input.tilt-this.grade*.255;
  const cx=p[R.x]+p[R.recoil_x],cz=p[R.z]+p[R.recoil_z],cy=this.y+1.26;
  // Slab ray from shoulders through the chase arm, including shop overhangs.
  let distance=range;
  const shapes=k.world;
  for(let i=0;i<8*k.count;i+=8){
   if(shapes[i]!==1&&shapes[i]!==6)continue;
   let near=0,far=distance;
   for(let a=0;a<3;a++){
    const origin=a===0?cx:a===1?cy:cz, dir=a===0?ax:a===1?ay:az;
    const extent=shapes[i+4+a]*.5+.115,delta=shapes[i+1+a]-origin;
    if(Math.abs(dir)<1e-4){if(Math.abs(delta)>extent){far=-1;break}continue}
    const l=(delta-extent)/dir,r=(delta+extent)/dir;
    near=Math.max(near,Math.min(l,r));far=Math.min(far,Math.max(l,r));
   }
   if(far>=near&&near>.1)distance=Math.min(distance,Math.max(.48,near-.12));
  }
  this.arm=snap?distance:Math.min(distance,damp(this.arm,distance,8,dt));
  const eyeY=Math.max(cy+ay*this.arm,feet+.32);
  const pitch=Math.atan2(eyeY-this.y-1.33,this.arm+1.28)+.022+.019*clamp(-p[R.vy]/10,0,1);
  const fov=(this.fov+(this.reduced?0:clamp(speed*.32,0,8)+this.boost*5))*.01745329;
  return k.frame(cx+ax*this.arm,eyeY,cz+az*this.arm,yaw,pitch,aspect,fov,36);
 }
}
export function screen(view:Float32Array,x:number,y:number,z:number) {
 const w=x*view[3]+y*view[7]+z*view[11]+view[15];
 const a=(x*view[0]+y*view[4]+z*view[8]+view[12])/w;
 const b=(x*view[1]+y*view[5]+z*view[9]+view[13])/w;
 return {x:.5+a*.5, y:.5-b*.5,w};
}
