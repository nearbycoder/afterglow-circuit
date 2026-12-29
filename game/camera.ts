import { R } from './schema';
import type { Kernel } from './kernel';
import type { Input } from './input';
export const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x));
export const damp=(x:number,y:number,k:number,dt:number)=>x+(y-x)*(1-Math.exp(-k*dt));
export const angle=(v:number)=>Math.atan2(Math.sin(v),Math.cos(v));

// Horizontal distance along a camera boom. A bank is quadratic in
// local coordinates, so its bounding box alone would hide the street.
function boom(shapes:Float32Array,end:number,x:number,y:number,z:number,ax:number,ay:number,az:number,limit:number){
 const pad=.124;
 for(let i=0;i<end;i+=8){
  const kind=shapes[i];
  if(kind!==1&&kind!==2&&kind!==4&&kind!==6&&kind!==7)continue;
  const dx=x-shapes[i+1],dz=z-shapes[i+3],dy=y-shapes[i+2];
  const w=shapes[i+4],h=shapes[i+5],d=shapes[i+6];
  if(Math.abs(dx)>w*.5+pad+limit||Math.abs(dz)>d*.5+pad+limit||
   dy+Math.min(0,ay*limit)>h*.5+pad||dy+Math.max(0,ay*limit)<-h*.5-pad)continue;
  let enter=0,exit=limit;
  for(let a=0;a<3;a++){
   const from=a===0?dx:a===1?dy:dz,dir=a===0?ax:a===1?ay:az;
   const edge=shapes[i+4+a]*.5+pad;
   if(Math.abs(dir)<1e-6){
    if(Math.abs(from)>edge){exit=-1;break}
   }else{
    let t=(-edge-from)/dir,u=(edge-from)/dir;
    if(t>u){const tmp=t;t=u;u=tmp}
    enter=Math.max(enter,t);exit=Math.min(exit,u);
    if(enter>exit)break;
   }
  }
  if(enter>exit)continue;
  if(kind===2||kind===4){
   const turn=shapes[i+7]%4;
   const a=.5+(turn===0?-dz/d:turn===1?dx/w:turn===2?dz/d:-dx/w);
   const b=turn===0?-az/d:turn===1?ax/w:turn===2?az/d:-ax/w;
   const top=(t:number)=>{
    const u=clamp(a+b*t,0,1);
    return h*((kind===2?u:u*u)-.5)+pad;
   };
   if(top(enter)<dy+ay*enter){
    // Only a crest or an exit can be above the ray if entry was clear.
    const crest=(1-a)/b;
    if(crest>enter&&crest<exit&&top(crest)>=dy+ay*crest)exit=crest;
    if(top(exit)<dy+ay*exit)continue;
    for(let n=0;n<9;n++){
     const t=(enter+exit)*.5;
     if(top(t)>=dy+ay*t)exit=t;else enter=t;
    }
   }
  }
  // If already touching the near skin, allow the arm to move out.
  if(enter<.001&&exit<limit)continue;
  limit=Math.min(limit,Math.max(.126,enter-.071));
 }
 return limit;
}

export class Chase {
 lift=0;bias=0;
 yaw=0; y=0; arm=4.85; boost=0; grade=0;
 first=true;
 fov=66;
 reduced=false;
 update(k:Kernel,input:Input,dt:number,aspect:number,p=k.rider){
  const speed=p[R.speed];
  const snap=this.first||dt>.5;
  this.first=false;
  const target=p[R.yaw]+input.orbit;
  const turnLimit=dt*(input.orbiting?14:this.reduced?6.9:8.9);
  const arc=angle(target-this.yaw)*(1-Math.exp(-dt*(input.orbiting?26:this.reduced?11:14.7)));
  this.yaw=snap?target:this.yaw+clamp(arc,-turnLimit,turnLimit);
  const yaw=this.yaw;
  const feet=p[R.y]+p[R.recoil_y];
  this.y=snap?feet:damp(this.y,feet,p[R.vy]<0?12:16,dt);
  this.boost=damp(this.boost,p[R.boosted],7,dt);
  const range=4.85+input.zoom+speed*.035+this.boost*.36+(aspect<1?1.19:0);
  const ax=-Math.sin(yaw),az=Math.cos(yaw);
  const rise=p[R.mode]===1||p[R.mode]===3||this.reduced?0:clamp(-ax*p[R.grade_x]-az*p[R.grade_z],-.5,.5);
  this.grade=snap?rise:damp(this.grade,rise,7,dt);
  const feetY=feet+1.20;
  const cx=p[R.x]+p[R.recoil_x],cz=p[R.z]+p[R.recoil_z];
  const aim=.209+input.tilt-this.grade*.255+(this.y+1.26-feetY)/range;
  const shapes=k.world,end=k.count*8;
  // Let the camera pass under a canopy or rise over a ramp before zooming.
  const lift=snap?0:damp(this.lift,0,5,dt);
  const bias=snap?0:damp(this.bias,0,5,dt);
  let ay=Math.max(-.155,aim+lift),side=bias;
  let ux=-Math.sin(yaw+side),uz=Math.cos(yaw+side);
  let distance=boom(shapes,end,cx,feetY,cz,ux,ay,uz,range);
  if(distance<range-.32){
   const base=ay;
   let best=distance;
   for(const slope of [.06,-.098,.34,.49,.68,.89]){
    const candidate=boom(shapes,end,cx,feetY,cz,ux,slope,uz,range);
    const value=candidate-Math.abs(slope-base)*3.1;
    if(value>best+.04){distance=candidate;ay=slope;best=value}
   }
   if(ay!==base){
    let high=ay,low=base;
    for(let n=0;n<6;n++){
     const slope=(high+low)*.5;
     if(boom(shapes,end,cx,feetY,cz,ux,slope,uz,range)>=distance)high=slope;else low=slope;
    }
    ay=high;
   }
   if(distance<range-.7){
    // Slide along the nearest wall instead of closing up on the rider.
    let score=distance;
    for(const offset of [.12,.26,.45,.68,.9,1.19,1.49])for(const sign of [-1,1]){
     const next=bias+offset*sign;
     if(Math.abs(next)>1.55)continue;
     const tx=-Math.sin(yaw+next),tz=Math.cos(yaw+next);
     const d=boom(shapes,end,cx,feetY,cz,tx,ay,tz,range);
     const value=d-3.05*offset-.46*Math.abs(next);
     if(value>score+.07){side=next;ux=tx;uz=tz;distance=d;score=value}
    }
   }
  }
  this.bias=side;this.lift=ay-aim;
  this.arm=snap?distance:Math.min(distance,damp(this.arm,distance,8,dt));
  const eyeY=feetY+ay*this.arm;
  const normal=Math.atan2(eyeY-this.y-1.33,this.arm+1.28)+.022+.019*clamp(-p[R.vy]/10,0,1);
  const close=Math.atan2(eyeY-feet-.99,this.arm);
  const pitch=close+(normal-close)*clamp((this.arm-1.1)/2.8,0,1);
  const fov=(this.fov+(this.reduced?0:clamp(speed*.32,0,8)+this.boost*5))*.01745329;
  return k.frame(cx+ux*this.arm,eyeY,cz+uz*this.arm,yaw+side,pitch,aspect,fov,36);
 }
}
export function screen(view:Float32Array,x:number,y:number,z:number) {
 const w=x*view[3]+y*view[7]+z*view[11]+view[15];
 const a=(x*view[0]+y*view[4]+z*view[8]+view[12])/w;
 const b=(x*view[1]+y*view[5]+z*view[9]+view[13])/w;
 return {x:.5+a*.5, y:.5-b*.5,w};
}
