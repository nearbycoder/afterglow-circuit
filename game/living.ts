import type {Kernel} from './kernel';
import {Foreground,liveInfo} from './crowd';
import {R} from './schema';
import type {Queue} from './mesh';
import {Zone,type City} from './space';
import {districts} from '../website/lib/catalog';

export const liveCapacity=4096;
export class MovingCity {
 pieces:number; bodies:number; info:number;
 backdrop:Zone;
 crowd=new Foreground();
 constructor(private k:Kernel){
  this.pieces=k.reserve(liveCapacity*80);
  this.bodies=k.reserve(120*32);
  this.info=k.reserve(liveInfo*4);
  const n=k.e.ac_harbor(this.pieces,liveCapacity);
  if(!n)throw Error('Harbor mesh capacity exceeded.');
  this.backdrop=new Zone({index:-1,pieces:new Float32Array(k.e.memory.buffer,this.pieces,n*20).slice(),shapes:new Float32Array(0)});
 }
 sample(city:City,q:Queue,time:number,art:readonly number[],limit:number,preview?:Float32Array,screen=0){
  this.crowd.clear();
  const k=this.k;
  const p=preview??k.rider;
  // Reconstruct traffic in historical frames without replacing contacts
  // in the live world or moving the actual player.
  if(preview)new Float32Array(k.e.memory.buffer,k.display,preview.length).set(preview);
  else city.collisions(k,p[R.x],p[R.z]);
  for(const zone of city.zones.values()){
   const id=zone.data.index,d=districts[id];
   if(Math.abs(d.x-p[R.x])>144+limit*.7||Math.abs(d.z-p[R.z])>144+limit*.7)continue;
   const n=k.e.ac_live(preview?k.display:k.p,id,time,art[id]||0,this.pieces,liveCapacity,this.bodies,120,this.info,screen?liveInfo:2);
   if(!n)continue;
   const b=k.e.memory.buffer;
   const info=new Uint32Array(b,this.info,liveInfo),count=info[1];
   this.crowd.submit(q,new Float32Array(b,this.pieces,n*20),info,p,screen);
   if(preview)continue;
   k.world.set(new Float32Array(b,this.bodies,count*8),k.count*8);
   k.count+=count;
  }
 }
}
export type Particle={x:number,y:number,z:number,vx:number,vy:number,vz:number,t:number,duration:number,hue:number,mesh:number,width:number};
export class Sparks {
 particles:Particle[]=[];
 wheel=0;lastJump=0;lastLand=0;lastTrick=0;
 burst(x:number,y:number,z:number,color:number,n=14,energy=1){
  for(let i=0;i<n;i++){
   const a=Math.random()*Math.PI*2, d=Math.random()*3.1*energy, duration=.19+Math.random()*.54;
   this.particles.push({x,y,z,vx:d*Math.cos(a),vy:(1+Math.random()*3.9)*energy,vz:d*Math.sin(a),t:duration,duration,
    hue:i%4?color:0xfffbc2,mesh:i%3?21:0,width:.06+Math.random()*.17});
  }
 }
 update(dt:number,q:Queue,r:Float32Array,hue:number,reduced:boolean){
  const x=r[R.x],y=r[R.y],z=r[R.z],mode=r[R.mode],yaw=r[R.yaw],fast=r[R.speed]>8;
  const dense=mode===2||mode===5||mode===3||r[R.boosted]>0;
  if(r[R.jump_count]>this.lastJump)this.burst(x,y,z,0x9cffee,9,.62);
  if(r[R.land_count]>this.lastLand)this.burst(x,y+.04,z,0xfff2d9,11,.57);
  if(r[R.serial]>this.lastTrick&&r[R.award]>180)this.burst(x,y+.75,z,hue,15,1.15);
  this.lastJump=r[R.jump_count];this.lastLand=r[R.land_count];this.lastTrick=r[R.serial];
  this.wheel+=dt;
  if(fast&&this.wheel>.018&&mode!==1){
   this.wheel=0;
   for(const sign of [-1,1]){
    const a=x+sign*Math.cos(yaw)*.18,b=z+sign*Math.sin(yaw)*.18;
    if(dense){
     for(let i=0;i<4;i++){
      const t=.18+Math.random()*.15;
      this.particles.push({x:a,y:y+.06,z:b,vx:-Math.sin(yaw)*3.5+sign*Math.random()*2.7,vy:Math.random()*3.8,
       vz:Math.cos(yaw)*3.5+sign*Math.random()*2.7,t,duration:t,hue:i%2?hue:0xffed38,mesh:0,width:.044});
     }
    }
    const duration=dense?.32:.16;
    this.particles.push({x:a,y:y+.064,z:b,vx:0,vy:.19,vz:0,t:duration,duration,hue,mesh:1,width:dense?.081:.034});
   }
  }
  for(let i=this.particles.length-1;i>=0;i--){
   const a=this.particles[i];
   a.t-=dt;
   if(a.t<=0||i>240||reduced){this.particles.splice(i,1);continue}
   const scale=a.width*a.t/a.duration;
   a.x+=a.vx*dt;a.y+=a.vy*dt;a.z+=a.vz*dt;
   if(a.mesh!==1)a.vy-=dt*9.8;
   q.part(a.mesh,a.x,a.y,a.z,scale,scale,a.mesh===21?scale:a.mesh===1?.8:scale*8,a.hue,12,-yaw,0,a.t*5)
  }
 }
}
