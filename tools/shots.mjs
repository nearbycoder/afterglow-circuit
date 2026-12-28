// The release camera cuts are expressed in local metres, seconds and
// 120 Hz inputs. Only the viewpoint, weather and playback speed are edited.
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const ease=t=>t*t*(3-2*t);
const arc=(a,b,extra={})=>t=>({orbit:mix(a,b,t*.7+ease(t)*.3),...extra});
const flight=(a,b,c,d)=>t=>({from:mix(a,b,t),at:mix(c,d,ease(t))});
export const shots=[
 {key:'bay',seconds:2,zone:2,model:false,position:[-5,0,120],light:.34,fov:59,
  camera:flight([32,4.5,106],[6,6.1,110],[-16,9,140],[-32,10,139]),
  caption:['PRISM BAY','A CITY ON SKATES']},
 {key:'lowlight',seconds:2,zone:0,skater:0,position:[0,0,103],speed:15.4,ticks:231,
  camera:arc([-.42,-.057,2.793],[.248,.18,4.137]),fov:59},
 {key:'liftoff',seconds:1.5,zone:0,skater:0,position:[0,1.731,66.15],speed:19.8,ticks:91,
  input:[[0,256]],camera:arc([3.27,-.035,3.68],[1.933,-.014,3.364]),fov:48},
 {key:'grind',seconds:1.5,zone:0,skater:0,position:[6.15,.82,110],speed:19.8,start:6.3,ticks:127,
  input:[[0,0,16],[40,128,16]],camera:arc([2.891,-.025,2.917],[2.29,.106,3.456]),fov:51},
 {key:'neon',seconds:2,zone:1,skater:2,position:[1.627,0,67],speed:19.8,light:.951,ticks:225,rain:.21,
  camera:arc([.126,.051,4.126],[-.627,-.021,3.527]),fov:62,
  caption:['NEON MILE','CATCH THE NIGHT SHIFT']},
 {key:'arcade',seconds:1,zone:1,skater:8,position:[1.857,0,56.435],speed:19.74,light:.981,ticks:83,
  input:[[0,64]],camera:arc([-2.723,.025,3.359],[-1.763,-.145,3.327]),fov:49},
 {key:'garden',seconds:2,zone:3,skater:5,position:[4.69,.884,97.62],speed:17.871,ticks:167,
  input:[[0,0,16],[68,32,16]],camera:arc([.384,.019,3.233],[.161,.204,4.006]),fov:55},
 {key:'wake',seconds:2,zone:2,skater:1,position:[0,4.899,46.678],speed:19.8,ticks:101,
  input:[[0,256]],camera:arc([3.661,.164,3.851],[2.686,.071,3.91]),fov:49,
  caption:['RUSTWATER DOCKS','FLIP THE FREIGHT']},
 {key:'trains',seconds:2,zone:5,skater:4,position:[0,3.68,67.28],speed:21.31,ticks:183,
  input:[[0,0,16],[36,128,16],[120,64,16]],camera:arc([.296,.07,3.919],[1.296,-.043,3.125]),fov:54},
 {key:'channel',seconds:1.5,zone:4,skater:3,position:[0,0,97],speed:21.2,ticks:220,
  input:[[0,0],[73,0,8]],camera:arc([-.288,.016,3.344],[.183,.172,3.98]),fov:55},
 {key:'echo',seconds:1.5,zone:4,skater:3,position:[0,2.395,60.184],speed:21.4,ticks:99,
  input:[[0,64]],camera:arc([2.123,-.068,3.171],[3.607,.049,3.588]),fov:54},
 {key:'remix',seconds:2,zone:0,skater:9,position:[7.135,0,94.758],start:8.17,speed:4.37,ticks:135,light:.619,fov:53,
  camera:flight([3.595,1.793,91.697],[4.228,1.967,86.417],[9.674,1.61,91.972],[10.16,1.738,89.559]),paint:37,
  caption:['CITY REMIX','LIGHT UP THE BLOCK']},
 {key:'pier',seconds:1.5,zone:2,skater:10,position:[0,0,132.31],angle:-.031,speed:18.241,light:.411,ticks:135,
  camera:arc([2.873,.031,3.573],[2.491,.111,3.634]),fov:53},
 {key:'relay',seconds:1.5,zone:1,skater:6,position:[66,6,68],speed:20.82,light:.796,ticks:159,
  input:[[0,0],[42,0,4],[83,0],[98,32]],camera:arc([.052,.137,4.193],[-.123,.013,3.883]),fov:55},
 {key:'cable',seconds:2,zone:6,skater:7,position:[5.543,16,82],speed:19.8,ticks:169,pre:169,
  input:[[0,0,16],[141,32,16]],camera:arc([-.714,.096,4.221],[-.818,.113,3.926]),fov:61,
  caption:['CLOUDLINE','RIDE THE HIGH WIRE']},
 {key:'kite',seconds:1.5,zone:6,skater:11,position:[0,19.153,53.131],speed:19.8,light:.139,ticks:96,
  input:[[0,32]],camera:arc([2.837,-.033,3.432],[3.579,.114,3.664]),fov:50},
 {key:'finale',seconds:1.5,zone:0,skater:0,position:[0,1.731,66.15],speed:19.8,ticks:49,
  input:[[0,64]],camera:arc([1.746,.089,3.66],[2.451,-.083,2.674]),fov:48},
 {key:'home',seconds:3,zone:2,model:false,position:[-5,0,120],light:.12,fov:54,
  camera:flight([21,19,70],[-2,20,84],[-13,10,135],[-21,10,132]),end:true}
];
export function ticks(shot,t){
 return (shot.pre||0)+Math.round((shot.ticks??shot.seconds*120)*t);
}
export function capture(shot,t,previous=0){
 const {key,seconds,camera,input=[],paint,end,caption,ticks:_,pre,...opts}=shot;
 const frame=ticks(shot,t),controls=[];
 for(let tick=previous;tick<frame;){
  const [start,pressed,held=0,gas=1,turn=0]=input.findLast(c=>c[0]<=tick)??[-1,0];
  const next=Math.min(frame,input.find(c=>c[0]>tick)?.[0]??Infinity);
  controls.push([next-tick,gas,turn,held,start===tick?pressed:0]);
  tick=next;
 }
 return {start:.75,quality:4,name:key,...opts,...camera(t),input:controls,theme:paint&&frame>=paint?1:0};
}
export const stills=(list=shots,rates=[.01,.25,.5,.75,.99])=>list.flatMap((s,i)=>rates.map(t=>({
 ...capture(s,t),name:s.key+' '+Math.round(t*100),quality:3
})));
