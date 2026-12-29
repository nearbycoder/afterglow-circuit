import {moveDetail,moveIds} from '../game/moves';
import {tricks} from '../game/tricks';
import {districts} from '../website/lib/catalog';
import type {Activity} from './courses';

// The order matches the goal selectors in engine/coach.blood. Every step
// measures motion. There is no input-specific pass condition.
export const skillIds=[
 'idle','speed','jump','grab','spin','flip','special','double','land','rail','grindTrick',
 'pop','transfer','manual','slide','switchback','wall','kick','boost','chain','flow','bank','wallTrick','air','master'
] as const;
export type Skill=Exclude<typeof skillIds[number],'idle'>;
export type Step=Skill|readonly [Skill,number];
export const skillOf=(s:Step):Skill=>typeof s==='string'?s:s[0];
export const amountOf=(s:Step)=>typeof s==='string'?1:s[1];
const labels:Record<Skill,string>={
 speed:'Reach',jump:'Jump',grab:'Grab',spin:'Spin',flip:'Flip',special:'Special',double:'Double jump',land:'Clean landing',
 rail:'Grind',grindTrick:'Rail trick',pop:'Rail pop',transfer:'Rail transfer',manual:'Manual',slide:'Powerslide',switchback:'Switchback',
 wall:'Wall ride',kick:'Wall kick',boost:'Boost',chain:'Chain',flow:'Flow',bank:'Bank your line',wallTrick:'Wall trick',air:'Air time',master:'Stamp'
};
export function stepName(s:Step,progress?:number){
 const skill=skillOf(s),name=labels[skill];
 if(typeof s==='string')return name;
 if(skill==='master')return tricks[s[1]];
 const unit=skill==='speed'?' km/h':skill==='air'?' s':skill==='flow'?'%':skill==='chain'?' moves':' m';
 const at=progress===undefined?'':(skill==='air'?Math.floor(progress*10)/10:Math.floor(progress))+'/';
 return name+' '+at+s[1]+unit;
}
export type Lesson=Activity&{steps:readonly Step[]};
function lesson(speaker:number,zone:number,title:string,origin:readonly [number,number,number?,number?],steps:Step[],line:string,ending:string):Lesson{
 const [x,z,y=0,yaw=0]=origin,d=districts[zone];
 return {id:'lesson-'+speaker,kind:12,chapter:-1,index:-1,zone,title,speaker,steps,line,ending,
  start:[d.x+x,y,d.z+z],yaw,seconds:0,gates:[],target:0,goal:0};
}
export const lessons=[
 lesson(0,0,'First push',[0,97],[['speed',20],'jump','grab','land'],
  'See the orange ramp? Push straight at it. Jump, tuck a skate up and let the wheels find the pavement.',
  'There you go. Next delivery, I’ll let you carry the soup.'),
 lesson(2,1,'Two revolutions',[0,100],[['speed',24],'spin','double','spin','land'],
  'Pop up with a spin. Tap Jump in midair for more time, then spin again. Give yourself room to unwind.',
  'That’s twice around the arcade for one credit.'),
 lesson(5,3,'Above the beds',[0,98],['jump','double','flip','land'],
  'Go up twice before you flip. I spent all morning staking the tomatoes and I’d love to keep it that way.',
  'Clear over the seedlings. There’s a basil cutting here with your name on it.'),
 lesson(10,5,'Needle drop',[0,99],[['speed',28],['manual',8],'grab',['manual',6],'bank'],
  'Start on your back wheels. Take a grab, then hold Manual before you land. Release it and coast to save the line.',
  'Listen. One set of wheels right across the break.'),
 lesson(6,2,'Tight turnaround',[36,86],[['speed',44],['slide',3],'switchback',['speed',50]],
  'Get moving, slide for three metres, then let go. Press brake and Slide together for the tightest turn on the pier.',
  'That saves me a forty-metre walk with the projector.'),
 lesson(1,2,'Hot metal',[7.68,98],[['rail',6],'grindTrick','pop','land'],
  'Follow the yellow rail. Hold Grind as you reach it, throw a trick on the steel and jump off into the gap.',
  'I could pick that sound out in a shipyard.'),
 lesson(4,5,'Mind the gap',[5.7,96],[['rail',13],'pop','transfer','grindTrick'],
  'Skate straight down the freight line. Jump near the end of the first rail and hold Grind to catch the next.',
  'Two rails, one line. I’m billing the transit board for the new connection.'),
 lesson(3,4,'Wet paint',[7.4,-20,0,.31],[['speed',32],['wall',4],'kick','land'],
  'I’ve lined you up with the right wall. Push straight ahead. Jump at speed and let the side of the channel catch you. Jump again to kick away.',
  'Nice arc. Think I’ll use that for the mural.'),
 lesson(8,1,'Breakfast rush hour',[0,102],[['flow',20],['boost',10],['speed',87]],
  'Mix grabs, spins and flips to charge Flow. Keep Boost down until you outrun the breakfast tram.',
  'Fast enough to get toast to the table before the butter melts.'),
 lesson(7,6,'High wire',[-82,5.54,16,Math.PI/2],[['rail',16],'grindTrick','pop','special',['air',.45]],
  'Ride the cable straight out over the harbor. Do a rail trick, jump clear, then try your special above the water.',
  'That one got a whistle from the kite club.'),
 lesson(9,0,'Sign your name',[0,98],['grab','spin','flip',['chain',6],'bank'],
  'Three different shapes in the air. Join them with manuals and clean landings. Once you’ve linked six moves, roll it out.',
  'I’d know that line anywhere. It’s got your handwriting.'),
 lesson(11,4,'Echo test',[-7.4,-20,0,-.31],[['speed',32],['wall',3],'wallTrick','kick','grab','land'],
  'Try the left wall. Do a trick while your wheels are sideways, jump away and add a grab before landing.',
  'My echo just asked for another lap.')
];
export function nextLesson(current:Activity){
 const i=lessons.findIndex(a=>a.id===current.id);
 return i<0?undefined:lessons[i+1];
}

// One skill at a time on the same streets used by the crew. A fresh
// rider state makes even a previously stamped move require a new landing.
export const drills=moveIds.map((id):Lesson=>{
 const {name,row}=moveDetail(id);
 const origin=lessons.find(a=>a.speaker===(row===9?3:row===8?1:0))!;
 const ending=row===8?'Right on the lip. That one belongs in the book.':row===9?
  'The council says this wall is for advertising. Pretty good ad for your skates.':
  'That’s the shape. Next time, see what you can link it to.';
 return {...origin,id:'trick-'+id,drill:id,title:name,steps:[['master',id]],ending,
  line:row===9?'Get up to speed, jump onto the wall, then tap your trick.':
   row===8?'Catch the rail straight ahead. Tap your trick while you grind.':
   'Hold the direction as you tap your trick. Give both skates time to come down.'};
});
