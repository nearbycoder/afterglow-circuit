import {R} from './schema';
import type {Queue} from './mesh';

// Blood writes 2 counts, then a count and up to 65 consecutive boundaries.
// Eight promenades with at most eight people each fit in this block.
export const liveInfo=68;

// Use one coverage value across the entire person, including the raised
// hand, boots, stars and hat. The first stamp is the torso or collar.
export function obstruction(x:number,y:number,z:number,view:Float32Array,p:Float32Array){
 const ex=view[32],ey=view[33],ez=view[34];
 const dx=p[R.x]+p[R.recoil_x]-ex,dy=p[R.y]+p[R.recoil_y]+1.03-ey,dz=p[R.z]+p[R.recoil_z]-ez;
 const length=Math.max(.01,Math.hypot(dx,dy,dz));
 const a=dx/length,b=dy/length,c=dz/length;
 const u=x-ex,w=z-ez;
 let fade=0;
 for(let h=0;h<4;h++){
  const v=y-ey-1.11+h*.52;
  const depth=u*a+v*b+w*c;
  if(depth<-.68||depth>length+.5)continue;
  const side=u-a*depth,up=v-b*depth,across=w-c*depth;
  const radius=.61+.56*Math.max(0,depth/length);
  const gap=Math.sqrt(side*side+across*across+up*up*.64)-radius;
  const coverage=Math.min(1,Math.min(.68+depth,length+.5-depth,.39-gap)/.39);
  fade=Math.max(fade,coverage);
 }
 return fade*fade*(3-2*fade);
}

// Stage only people close enough to get between the lens and the skater.
// Their final visibility depends on the current camera, which is solved
// after the moving street has supplied contacts for the physics step.
export class Foreground {
 private pieces=new Float32Array(20*512);
 private ends=new Uint32Array(64*7+1);
 private count=0;
 clear(){this.count=0}
 submit(q:Queue,draws:Float32Array,info:Uint32Array,p:Float32Array,radius:number){
  if(!radius||!info[2]){q.add(draws);return}
  let base=0;
  for(let i=0;i<info[2];i++){
   const start=info[3+i]*20,end=info[4+i]*20;
   const dx=draws[start+3]-p[R.x],dz=draws[start+11]-p[R.z];
   if(end<=start||dx*dx+dz*dz>radius*radius)continue;
   if(base<start)q.add(draws.subarray(base,start));
   const offset=this.ends[this.count],size=offset+end-start;
   if(size>this.pieces.length){
    const more=new Float32Array(Math.max(size,this.pieces.length*2));
    more.set(this.pieces);this.pieces=more;
   }
   this.pieces.set(draws.subarray(start,end),offset);
   this.ends[++this.count]=size;
   base=end;
  }
  if(base<draws.length)q.add(draws.subarray(base));
 }
 draw(q:Queue,view:Float32Array,p:Float32Array,photo=false){
  const d=this.pieces;
  for(let i=0;i<this.count;i++){
   const first=this.ends[i],end=this.ends[i+1];
   const fade=obstruction(d[first+3],d[first+7],d[first+11],view,p);
   // A still photograph always gets a clean silhouette.
   if(fade>=1||photo&&fade>0)continue;
   for(let j=first;j<end;j+=20){
    const group=q.groups[d[j+19]];
    group.append(d,j);
    // The integer portion remains the mesh ID. Reserve a quarter
    // step below rounding for the screen-print transition.
    if(fade>0)group.data[group.n*20-1]+=fade*.25;
   }
  }
 }
}
