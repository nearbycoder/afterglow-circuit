import { R } from './schema';
import type { Kernel } from './kernel';
import type { Input } from './input';
export const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x));
export const damp=(x:number,y:number,k:number,dt:number)=>x+(y-x)*(1-Math.exp(-k*dt));
export const angle=(v:number)=>Math.atan2(Math.sin(v),Math.cos(v));

// Distance along a camera boom. A bank is quadratic in
// local coordinates, so its bounding box alone would hide the street.
export function boom(shapes:Float32Array,end:number,x:number,y:number,z:number,ax:number,ay:number,az:number,limit:number){
 const pad=.124;
 for(let i=0;i<end;i+=8){
  const kind=shapes[i];
  if(kind!==1&&kind!==2&&kind!==4&&kind!==6)continue;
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

// Traffic can move faster than a smooth camera correction. Keep the full
// collision response and expose the rider only where a car cuts the sight
// line. Expand the opening as the vehicle comes right up to the lens.
export function trafficWindow(view:Float32Array,world:Float32Array,count:number,x:number,y:number,z:number,cutaway=false){
 const dx=x-view[32],dy=y-view[33],dz=z-view[34];
 let amount=0;
 for(let i=0;i<count*8;i+=8){
  if(world[i]!==7)continue;
  const a=view[32]-world[i+1],b=view[33]-world[i+2],c=view[34]-world[i+3];
  const w=world[i+4]*.5,h=world[i+5]*.5,d=world[i+6]*.5;
  const start=Math.max(Math.abs(a)-w,Math.abs(b)-h,Math.abs(c)-d);
  if(start>12)continue;
  let gap=start;
  for(let t=.125;t<=1;t+=.125){
   gap=Math.min(gap,Math.max(Math.abs(a+dx*t)-w,Math.abs(b+dy*t)-h,Math.abs(c+dz*t)-d));
  }
  amount=Math.max(amount,clamp((.9-gap)*1.55,0,1)+clamp((1.26-start)*1.32,0,2.5));
 }
 view[52]=x;view[53]=y;view[54]=z;
 // Preserve independent carriage coverage in the same uniform slot.
 view[55]=cutaway?-1-amount:amount;
}

// The central boom can miss the fascia of a bridge while it covers
// the rider's head. Bring the eye below a nearby deck before the boom
// reaches it. The quadratic approach has zero slope at the edge.
function underpass(s:Float32Array,end:number,x:number,y:number,z:number,eye:number){
 let ceiling=Infinity;
 for(let i=0;i<end;i+=8){
  if(s[i]!==1&&s[i]!==6)continue;
  const h=s[i+5];
  if(h>1.8||s[i+4]<1.5||s[i+6]<1.5)continue;
  const bottom=s[i+2]-h*.5;
  if(bottom<y+.17||bottom>eye+.45)continue;
  const dx=Math.max(0,Math.abs(x-s[i+1])-s[i+4]*.5);
  const dz=Math.max(0,Math.abs(z-s[i+3])-s[i+6]*.5);
  const gap=dx*dx+dz*dz;
  ceiling=Math.min(ceiling,bottom-.22+gap*.018);
 }
 // Round the join between free motion and the height limit.
 const edge=Math.max(0,.36-Math.abs(ceiling-eye));
 return Math.min(eye,ceiling)-edge*edge/1.44;
}

// When an orbit grazes a corner, a hard ray alone can pull in an
// appreciable distance in one sample. Ease toward the nearest clear
// radius as the desired eye approaches the side of a wall or post.
function orbitRoom(s:Float32Array,end:number,x:number,y:number,z:number,ux:number,uz:number,range:number){
 let room=range;
 for(let i=0;i<end;i+=8){
  if((s[i]!==1&&s[i]!==6)||s[i+5]<1)continue;
  const dx=x-s[i+1],dz=z-s[i+3],w=s[i+4]*.5,d=s[i+6]*.5;
  const gap=Math.max(Math.abs(dx+range*ux)-w,Math.abs(dz+range*uz)-d,Math.abs(y-s[i+2])-s[i+5]*.5);
  if(gap>=3.2)continue;
  const a=Math.max(0,Math.abs(dx)-w),b=Math.max(0,Math.abs(dz)-d);
  const radius=Math.sqrt(a*a+b*b)-.26;
  if(radius<3.4||radius>=range)continue;
  const u=Math.min(1,(3.2-gap)/2.91);
  room=Math.min(room,range-Math.min(1.6,range-radius)*u*u*(3-2*u));
 }
 return room;
}

// Check a short distance along the skater's line before an orbit reaches
// a wall. A small early correction avoids a hard swing past the rider.
function approach(s:Float32Array,end:number,x:number,y:number,z:number,p:Float32Array,base:number,slope:number,length:number,dt:number){
 const ahead=Math.min(.235,5.6/p[R.speed]);
 const distance=p[R.speed]*ahead;
 const xx=x+Math.sin(p[R.travel])*distance,zz=z-Math.cos(p[R.travel])*distance;
 const yy=y+clamp(p[R.vy]*ahead,-.35,.35);
 slope=clamp(slope,0,.11);
 const clearance=Math.min(length*.8,3.9);
 const mx=x+(xx-x)*.42,mz=z+(zz-z)*.42,my=y+(yy-y)*.42;
 const ux=-Math.sin(base),uz=Math.cos(base);
 if(boom(s,end,xx,yy,zz,ux,slope,uz,clearance)>=clearance&&
    boom(s,end,mx,my,mz,ux,slope,uz,clearance)>=clearance)return 0;
 let best=0,cost=Infinity;
 for(const step of [.13,.32,.55,.8,1.06,1.35,1.65,1.94,2.28,2.6]){
  if(step>=cost)break;
  for(const sign of [-1,1]){
   const change=step*sign;
   const ux=-Math.sin(base+change),uz=Math.cos(base+change);
   if(boom(s,end,xx,yy,zz,ux,slope,uz,clearance)<clearance)continue;
   if(boom(s,end,mx,my,mz,ux,slope,uz,clearance)<clearance)continue;
   if(boom(s,end,x,y,z,ux,slope,uz,clearance)<clearance)continue;
   const penalty=step+Math.abs(angle(base+change-p[R.travel]))*.3;
   if(penalty<cost){cost=penalty;best=change}
  }
 }
 return clamp(best*(1-Math.exp(-dt*10)),-dt*7,dt*7);
}

export class Chase {
 lift=0;bias=0;eye=0;
 yaw=0; y=0; arm=4.85; zoom=0; boost=0; grade=0;
 first=true;
 fov=66;
 reduced=false;
 update(k:Kernel,input:Input,dt:number,aspect:number,p=k.rider){
  const speed=p[R.speed];
  const snap=this.first||dt>.5;
  this.first=false;
  const previous=this.yaw+this.bias;
  const target=p[R.yaw]+input.orbit;
  const turnLimit=dt*(input.orbiting?14:this.reduced?6.9:8.9);
  const arc=angle(target-this.yaw)*(1-Math.exp(-dt*(input.orbiting?26:this.reduced?11:14.7)));
  this.yaw=snap?target:this.yaw+clamp(arc,-turnLimit,turnLimit);
  const yaw=this.yaw;
  const feet=p[R.y]+p[R.recoil_y];
  this.y=snap?feet:damp(this.y,feet,p[R.vy]<0?12:16,dt);
  this.boost=damp(this.boost,p[R.boosted],7,dt);
  this.zoom=snap?input.zoom:damp(this.zoom,input.zoom,16,dt);
  const range=4.85+this.zoom+speed*.035+this.boost*.36+(aspect<1?1.19:0);
  const ax=-Math.sin(yaw),az=Math.cos(yaw);
  const rise=p[R.mode]===1||p[R.mode]===3||this.reduced?0:clamp(-ax*p[R.grade_x]-az*p[R.grade_z],-.5,.5);
  this.grade=snap?rise:damp(this.grade,rise,7,dt);
  const feetY=feet+1.20;
  const cx=p[R.x]+p[R.recoil_x],cz=p[R.z]+p[R.recoil_z];
  const aim=.209+input.tilt-this.grade*.255+(this.y+1.26-feetY)/range;
  const shapes=k.world,end=k.count*8;
  // Let the camera pass under a canopy or rise over a ramp before zooming.
  const lift=snap?0:damp(this.lift,0,5,dt);
  let bias=snap?0:damp(this.bias,0,5,dt);
  if(input.orbiting&&speed>4&&!snap)bias+=approach(shapes,end,cx,feetY,cz,p,yaw+bias,aim,range,dt);
  let ay=Math.max(-.155,aim+lift),side=bias;
  let ux=-Math.sin(yaw+side),uz=Math.cos(yaw+side);
  // Use the unconstrained aim for the soft edge. Feeding the previous
  // frame's correction back through it would lower the view at high Hz.
  const desired=feetY+Math.max(ay,aim)*range;
  const roof=underpass(shapes,end,cx+ux*range,feetY,cz+uz*range,desired);
  ay=Math.min(ay,(roof-feetY)/range);
  let distance=boom(shapes,end,cx,feetY,cz,ux,ay,uz,range);
  // Preserve the direction of a deliberate orbit. A distant post can
  // shorten the arm without dragging the view against the player's hand.
  if(distance<range-(input.orbiting?1.26:.18)){
   const base=ay;
   const reach=Math.min(range-.22,Math.max(2.85,this.arm-1.17));
   const weight=(d:number)=>d-4*Math.max(0,reach-d);
   let score=weight(distance);
   // A slight yaw correction beats lifting three metres to clear the
   // outside corner of a bank. Prefer height changes for full-width walls.
   for(const offset of [.08,.18,.31,.49,.7,.93,1.19,1.49,1.83,2.18,2.56,2.94,3.14]){
    if(range-3.32*offset<=score)break;
    for(const sign of [-1,1]){
     const next=angle(bias+offset*sign);
     const d=boom(shapes,end,cx,feetY,cz,-Math.sin(yaw+next),base,Math.cos(yaw+next),range);
     const value=weight(d)-3.32*offset-.46*Math.abs(next);
     if(value>score+.045){side=next;distance=d;score=value}
    }
   }
   if(side!==bias){
    let low=bias,high=bias+angle(side-bias);
    for(let n=0;n<6;n++){
     const pivot=(low+high)*.5;
     const d=boom(shapes,end,cx,feetY,cz,-Math.sin(yaw+pivot),base,Math.cos(yaw+pivot),range);
     if(d>=distance)high=pivot;else low=pivot;
    }
    side=angle(high);
    score=weight(distance)-3.32*Math.abs(high-bias)-.46*Math.abs(side);
   }
   let best=distance;
   for(const slope of [.06,-.098,.34,.49,.68,.89,1.06,1.28,1.52]){
    const value=boom(shapes,end,cx,feetY,cz,ux,slope,uz,range);
    const rank=weight(value)-Math.abs(slope-base)*3.1;
    if(rank>score+.04){best=value;ay=slope;score=rank}
   }
   if(ay!==base){
    side=bias;distance=best;
    let high=ay,low=base;
    for(let n=0;n<6;n++){
     const slope=(high+low)*.5;
     if(boom(shapes,end,cx,feetY,cz,ux,slope,uz,range)>=distance)high=slope;else low=slope;
    }
    ay=high;
   }else{
    ux=-Math.sin(yaw+side);uz=Math.cos(yaw+side);
   }
  }
  if(input.orbiting&&distance>3.4)distance=Math.min(distance,orbitRoom(shapes,end,cx,feetY+ay*range,cz,ux,uz,range));
  // Keep the skater at roughly the same size while cresting a wall.
  distance=Math.min(distance,range*Math.sqrt((1+aim*aim)/(1+ay*ay)));
  let arm=snap?distance:Math.min(distance,damp(this.arm,distance,8,dt));
  let eyeY=feetY+ay*arm;
  // A clear ray may switch to the far side of a post in a single tick.
  // Slide toward that view along the near side whenever the old heading
  // still has room. Recheck shoulder and waist at the actual eye height.
  const sweep=angle(yaw+side-previous);
  const step=dt*Math.max(Math.abs(p[R.vy])+5,17);
  const pan=dt*8.7;
  let cutaway=false;
  if(!snap&&(Math.abs(sweep)>pan||Math.abs(eyeY-this.eye)>step||arm<this.arm-1.28)){
   const last=angle(previous-yaw),turn=clamp(sweep,-pan,pan);
   const up=clamp(eyeY-this.eye,-step,step);
   const room=Math.min(range,Math.max(1.86,this.arm-1.6));
   const probe=Math.max(arm,room);
   const dir=sweep<0?-pan:pan;
   let found=false;
   recover: for(const change of [turn,turn*.5,0,-dir*.5,-dir,dir]){
    const next=angle(last+change);
    const x=-Math.sin(yaw+next),z=Math.cos(yaw+next);
    for(const dy of [up,Math.sign(up)*step,0,-Math.sign(up)*step]){
     const height=this.eye+dy;
     for(const offset of [0,.58,-.44]){
      const origin=feetY+offset;
      const slope=(height-origin)/probe;
      const d=boom(shapes,end,cx,origin,cz,x,slope,z,probe);
      if(d<room||Math.abs(origin+slope*d-this.eye)>step+.001)continue;
      arm=d;ux=x;uz=z;side=next;eyeY=origin+slope*d;
      ay=(eyeY-feetY)/arm;
      found=true;break recover;
     }
    }
   }
   // Very tight crossings can have no clear sight line in this step.
   // Keep a free eye position and open a small screen-print window for
   // the skater while the camera moves to the next unobstructed position.
   if(!found){
    const reach=Math.min(range,Math.max(room,arm));
    outside: for(const change of [turn,turn*.5,0,-dir*.5,-dir,dir]){
     const next=angle(last+change),x=-Math.sin(yaw+next),z=Math.cos(yaw+next);
     for(const h of [up,0,step,-step]){
      for(const d of [reach,(reach+room)*.5,room]){
       const height=this.eye+h;
       if(boom(shapes,end,cx+x*d,height,cz+z*d,0,0,0,.25)<.25)continue;
       arm=d;ux=x;uz=z;side=next;eyeY=height;cutaway=true;
       break outside;
      }
     }
    }
   }
  }
  this.arm=arm;this.bias=side;this.lift=ay-aim;
  this.eye=eyeY;
  const normal=Math.atan2(eyeY-this.y-1.33,this.arm+1.28)+.022+.019*clamp(-p[R.vy]/10,0,1);
  const close=Math.atan2(eyeY-feet-.99,this.arm);
  // Frame a portrait ride higher, leaving the wheels clear of the two
  // thumb zones and lesson strip. Fade the bias away in landscape.
  const portrait=clamp((.93-aspect)*3,0,1);
  const pitch=close+(normal-close)*clamp((this.arm-1.1)/2.8,0,1)+portrait*.071;
  const fov=(this.fov+(this.reduced?0:clamp(speed*.32,0,8)+this.boost*5))*.01745329;
  const view=k.frame(cx+ux*this.arm,eyeY,cz+uz*this.arm,yaw+side,pitch,aspect,fov,36);
  trafficWindow(view,shapes,k.count,cx,feet+1,cz,cutaway);
  return view;
 }
}
export function screen(view:Float32Array,x:number,y:number,z:number) {
 const w=x*view[3]+y*view[7]+z*view[11]+view[15];
 const a=(x*view[0]+y*view[4]+z*view[8]+view[12])/w;
 const b=(x*view[1]+y*view[5]+z*view[9]+view[13])/w;
 return {x:.5+a*.5, y:.5-b*.5,w};
}
