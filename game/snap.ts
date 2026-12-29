import {boom} from './camera';
import {R} from './schema';
import type {City} from './space';

// Angles are taken at the selected instant. A spin can continue through
// the frame without spinning the camera with the skater.
const lenses=[
 {name:'Front',offset:2.65,pitch:-.085,range:3.87,lift:1.03,fov:47},
 {name:'Side',offset:-1.36,pitch:-.16,range:3.48,lift:.94,fov:56},
 {name:'Above',offset:.7,pitch:1.06,range:4.3,lift:1.03,fov:54},
 {name:'Follow',offset:0,pitch:.19,range:5.25,lift:1.05,fov:59}
];
export function framing(index:number,p:Float32Array,aspect:number,city:City){
 const {name,offset,pitch,range,lift,fov}=lenses[index%lenses.length];
 const scale=Math.max(1,Math.min(1.48,.74/aspect));
 const length=range*scale;
 const x=p[R.x]+p[R.recoil_x],y=p[R.y]+p[R.recoil_y]+lift,z=p[R.z]+p[R.recoil_z];
 // Facing and travel diverge in the air. A flip can also put the face
 // on the other side of the travel direction.
 const air=p[R.mode]===1;
 const heading=name==='Front'&&air?p[R.yaw]-p[R.spin]+(Math.cos(p[R.flip])<0?Math.PI:0):p[R.yaw];
 let best={name,yaw:heading+offset,pitch,range:0,lift,fov,pan:0};
 // Try the opposite shoulder, then higher positions before narrowing
 // the shot beside a wall. Historical poses use the loaded districts.
 for(const slope of [pitch,Math.max(pitch,.27),.81,1.27]){
  for(const delta of [offset,-offset,.14,-.21,1.48,-1.48,Math.PI]){
   const yaw=heading+delta,dx=-Math.sin(yaw)*Math.cos(slope),dz=Math.cos(yaw)*Math.cos(slope);
   let distance=length;
   for(const zone of city.zones.values()){
    const shapes=zone.data.shapes;
    distance=boom(shapes,shapes.length,x,y,z,dx,Math.sin(slope),dz,distance);
   }
   if(distance>best.range)best={...best,yaw,pitch:slope,range:distance};
   if(distance===length)return best;
  }
 }
 best.range=Math.max(.75,best.range);
 return best;
}
