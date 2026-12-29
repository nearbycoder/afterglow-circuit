import {challengers} from './rivals';
import {relays,type Station} from './relays';
import {lessons,stepName,type Step} from './lessons';
import nodes from './landmarks.json' with {type:'json'};
import { districts } from '../website/lib/catalog';
import { chapters,closing,extras } from './story';

export type Point=[x:number,y:number,z:number];
export type Gate=[x:number,y:number,z:number,radius:number,wall:number];
export type Activity={
 id:string; title:string; zone:number; speaker:number; line:string; ending:string;
 kind:number; goal:number; target:number; seconds:number; start:Point; yaw:number;
 gates:Gate[]; chapter:number; index:number; drill?:number; rival?:number; steps?:readonly Step[]; stations?:Station[];
};
export const modes=['Circuit','Freestyle','Courier','Art expedition','Community revival','Ghost race','Flow trial','Pursuit','Beat session','Skill line','Festival relay','Endless Flow','Crew lesson','Radio relay'] as const;
export const goals=['Gates','Points','Grind metres','Manual metres','Wall metres','Slide metres','Seconds airborne','Boost metres','Moves in one chain','Air tricks','On-beat jumps','Vinyl chips','Top speed','Metres','Rail catches','Flow'] as const;
export function objective(a:Activity){
 if(a.stations)return a.stations.length+' live stops   /   '+a.gates.length+' gates   /   +6s for each signal';
 if(a.steps)return a.steps.map(s=>stepName(s)).join(' → ');
 if(a.kind===11)return 'Keep one chain alive. Bank it on a clean landing.';
 const line=a.gates.length?(a.kind===3||a.kind===4?'Visit and light '+a.gates.length+(a.gates.length===1?' mural':' murals'):'Pass '+a.gates.length+' gates in order'):'';
 const detail=a.goal?goals[a.goal]+' × '+a.target.toLocaleString('en-US'):'';
 return [line,detail].filter(Boolean).join('  /  ');
}
export const advice=[
 'Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.',
 'Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.',
 'Bring the package through every gate. Three rough landings will break it.',
 'Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.',
 'Visit each marked wall and power it up. The rooftop sockets need you on the same level.',
 'Beat the saved line. Your first ride sets the pace for your next run.',
 'Keep one combo going. Link grinds, grabs and manuals before your score banks.',
 'Stay away from the scanner. Walls, jumps and grinds shake off its signal.',
 'Jump with the pulse. Aim for the beat when the outer ring touches the star.',
 'Follow the goal counter. Any route through the city counts.',
 'Follow the relay across district borders. Jump or boost to keep your speed.',
 'Start with any scored move. Use manuals and grinds to keep it going. Coast until the chain banks. A bail drops the whole line.',
 'Follow the steps at your own pace. Reset lines up another attempt.',
 'Pass the gates in order. Each radio stop starts a new optional trick goal. Finish it before the stop to earn a signal. Ghost races use a fixed clock.'
] as const;
export function spawn(zone:number):Point{
 const d=districts[zone];return [d.x,zone===6?16:0,d.z+(zone===6?93:97)];
}
export const wall=(zone:number,id:number):Gate=>{
 const node=nodes[zone],w=node.markers.find(s=>s.kind===10 && s.id===id)!;
 return [w.x+node.x,w.y,w.z+node.z,6.4,id+1];
};
export const walls=Array.from({length:7},(_,i)=>[wall(i,0),wall(i,1),wall(i,2)]);
function inDistrict(zone:number,x:number,z:number,r=6.9,y=-1):Gate{
 const d=districts[zone];
 return [d.x+x,y,d.z+z,r,0];
}
const highlines=[
 [[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],
 [[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],
 [[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],
 [[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],
 [[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],
 [[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],
 [[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]],
];
function route(zone:number,variant:number):Gate[] {
 if(variant===1)return highlines[zone].map(([x,z])=>inDistrict(zone,x,z,7.8));
 const straight=[80,61,42,21,0,-27,-52,-76,-101,-124];
 const turn=zone===1||zone===4;
 return straight.slice(0,variant===2?8:10).map((z,i)=>{
  const offset=variant===3?[3,-3,3,-4,3,-4,3,-3,4,-2][i]:(turn?-Math.min(5,i):0);
  return inDistrict(zone,offset,z,variant===3?4.3:7);
 });
}

type Spec=[kind:number,seconds:number,goal?:number,target?:number,path?:number];
const goalsByDistrict:Spec[]=[
 [9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],
 [9,95,3,72],[9,115,14,3],[6,140,8,9]
];
const bonus:Spec[]=[
 [0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],
 [5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],
 [9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]
];
function design(id:string,title:string,zone:number,speaker:number,spec:Spec,line:string,ending:string,chapter=-1,index=-1):Activity{
 const [kind,seconds,goal=0,target=0,path=-1]=spec;
 const gates=path===4?[wall(zone,0)]:path===5?[wall(zone,1)]:path===6?walls[zone]:path>=0?route(zone,path):[];
 return {id,title,zone,speaker,line,ending,kind,seconds,goal,target,gates,start:spawn(zone),yaw:0,chapter,index};
}
export const campaign=chapters.flatMap(([,zone,calls],chapter)=>calls.map(([speaker,title,line,reply],i)=>{
 const cards:Spec[]=[
  [0,i===0&&chapter===0?88:62,0,0,0],
  [2,85+chapter*4,0,0,1],
  [3,160,0,0,4],
  goalsByDistrict[zone],
  [3,300,0,0,5],
  [7,72,0,0,3],
  [4,480,0,0,6]
 ];
 return design('chapter-'+chapter+'-'+i,title,zone,speaker,cards[i],line,reply,chapter,chapter*7+i)
}));
const relay:Gate[][]=[
 [inDistrict(6,0,64),inDistrict(6,0,106),inDistrict(1,0,-117),inDistrict(1,-4,-78),inDistrict(1,-4,-31),inDistrict(1,2,-8),inDistrict(1,3,37),inDistrict(1,0,77)],
 [inDistrict(1,0,79),inDistrict(1,-4,42),inDistrict(1,1,12),inDistrict(1,0,-46),inDistrict(1,0,-95),inDistrict(1,0,-122),inDistrict(1,-8,-97),inDistrict(1,-8,-30),inDistrict(1,-8,15),inDistrict(1,1,35),inDistrict(1,0,94),inDistrict(1,0,130),inDistrict(0,0,-100),inDistrict(0,0,-55),inDistrict(0,0,0),inDistrict(0,0,77)],
 [0,1,6].flatMap((d,i)=>[98,66,31,0,-43,-85,-119].slice(i===0?1:0).map(z=>inDistrict(d,0,z,10))),
];
for(let i=0;i<3;i++){
 const [speaker,title,line,reply]=closing[i];
 const act=design('finale-'+i,title,[6,1,0][i],speaker,[i===1?7:10,[150,210,280][i],i===2?1:0,i===2?3000:0],line,reply,7,49+i);
 act.gates=relay[i];
 if(i===0){act.start=[0,16,-576+16];act.yaw=Math.PI}
 campaign.push(act);
}
export const sideEvents=extras.flatMap((titles,zone)=>titles.map((title,i)=>{
 const card=bonus[i].slice() as Spec;
 if(card[3])card[3]+=Math.floor((card[3]||0)*zone*.085);
 const speaker=[9,2,6,5,3,10,7][zone];
 const intro=advice[card[0]];
 const id='side-'+zone+'-'+i;
 const match=challengers.find(v=>v.id===id);
 if(match){
  const a=design(id,title,zone,match.skater,card,match.invite,match.reply);
  a.rival=match.skater;return a;
 }
 return design(id,title,zone,speaker,card,intro,'That one goes on the wall at '+districts[zone].local+'. Come by any time to beat it.')
}));
// Start with the straight Old Quarter sprint before introducing turns.
export const races=[9,5,3,1,4,8,7,11,2,0,6,10].map(i=>sideEvents.find(a=>a.id===challengers[i].id)!);
export const activities=[...campaign,...sideEvents,...lessons,...relays];
// Every district keeps a best line. The launch point belongs to this
// attempt only, so a new line can start anywhere in free roam.
export function endless(zone:number,start:Point=spawn(zone),yaw=0):Activity{
 const speaker=[9,2,6,5,3,10,7][zone];
 const event=design('endless-'+zone,'Endless Flow',zone,speaker,[11,0,8,0],
  'No gates, no curfew. Give me the longest line you can link from right here.',
  'Clean all the way through. Think you can squeeze another move in there?');
 return {...event,start,yaw};
}
export type Course={name:string,points:Point[],seconds:number,kind:number,target:number};
export function customEvent(c:Course):Activity{
 const start=c.points[0],next=c.points[1];
 const dist=(d:typeof districts[number])=>(start[0]-d.x)**2+(start[2]-d.z)**2;
 const zone=districts.findIndex(d=>dist(d)===Math.min(...districts.map(dist)));
 let hash=0;
 for(const ch of JSON.stringify(c))hash=(Math.imul(hash,31)+ch.charCodeAt(0))|0;
 const event=design('custom-'+(hash>>>0),c.name,zone,0,[c.kind,c.seconds,c.kind===1?1:0,c.kind===1?c.target:0],advice[c.kind],'New ink on the route map.');
 event.gates=c.points.slice(1).map(([x,y,z])=>[x,y,z,5.2,0]);
 event.start=start;event.yaw=Math.atan2(next[0]-start[0],start[2]-next[2]);
 return event;
}
export function safeCourse(o:unknown):o is Course {
 if(!o||typeof o!=='object')return false;
 const c=o as Course;
 return typeof c.name==='string'&&c.name.length>=1&&c.name.length<=36&&
  [0,1,2,5].includes(c.kind)&&Number.isInteger(c.seconds)&&c.seconds>=15&&c.seconds<=900&&Number.isFinite(c.target)&&c.target>=0&&c.target<=999999&&
  Array.isArray(c.points)&&c.points.length>=2&&c.points.length<=42&&c.points.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)&&p[1]>=-4&&p[1]<=105&&districts.some(d=>Math.abs(p[0]-d.x)<=144&&Math.abs(p[2]-d.z)<=144));
}
