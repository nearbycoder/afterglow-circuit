import {R,R0} from './schema';

// A marker remembers how to enter a line. Leave scores, Flow, trick timers,
// earned items and the chosen skater out of it. The city clock keeps running.
const approach=[R.x,R.y,R.z,R.yaw,R.travel,R.speed,R.lean,R.effort,R.stride,
 R.ground,R.base,R.coyote,R.grade_x,R.grade_z,R.launch,R.wheel_angle,R.wheel_speed];
const rail=[R.rail_x,R.rail_y,R.rail_z,R.rail_tx,R.rail_ty,R.rail_tz,R.rail_t,R.rail_length];
export type Mark={zone:number,approach:Float32Array};
export function practiceMark(p:Float32Array,zone:number):Mark|undefined{
 if(zone<0||p[R.y]<-1.35||p[R.bail]>0||p[R.pivot]>0||![0,2,4,5].includes(p[R.mode]))return;
 const snapshot=new Float32Array(R0);
 for(const i of approach)snapshot[i]=p[i];
 if(p[R.mode]===2){
  snapshot[R.mode]=2;
  for(const i of rail)snapshot[i]=p[i];
 }
 return {zone,approach:snapshot};
}
