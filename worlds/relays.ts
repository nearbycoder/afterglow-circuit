import type {Activity,Gate,Point} from './courses';
import {districts} from '../website/lib/catalog';

// Each trail is written in coordinates local to its destination district.
// The third coordinate is a minimum platform elevation, the fourth a radius.
type Pin=[x:number,z:number,y?:number,radius?:number];
type Skill='air'|'tricks'|'manual'|'drift'|'grind'|'boost'|'score';
type Leg=[zone:number,stop:string,host:number,line:string,skill:Skill,target:number,points:Pin[]];
const counters={air:6,tricks:9,manual:3,drift:5,grind:2,boost:7,score:1};
export type Station={end:number;zone:number;name:string;host:number;line:string;skill:Skill;goal:number;target:number};
const labels:Record<Skill,string>={air:'Air',tricks:'Tricks',manual:'Manual',drift:'Slide',grind:'Grind',boost:'Boost',score:'Score'};
export function challenge(s:Station,value?:number){
 const units=s.skill==='air'?'s':s.skill==='score'?' pts':s.skill==='tricks'?'':'m';
 const amount=value===undefined?'':Math.min(s.target,Math.floor(value))+'/';
 return labels[s.skill]+' '+amount+s.target+units;
}
function show(id:number,title:string,speaker:number,startAt:[number,...Pin],seconds:number,line:string,ending:string,legs:Leg[]):Activity{
 const [zone,x,z,y]=startAt,base=districts[zone];
 const start:Point=[base.x+x,y??0,base.z+z];
 const gates:Gate[]=[];
 const stations=legs.map(([destination,name,host,cue,skill,target,points])=>{
  const d=districts[destination];
  for(const [u,v,h=0,r=7.7] of points)gates.push([d.x+u,h,d.z+v,r,0]);
  return {end:gates.length,zone:destination,name,host,line:cue,skill,goal:counters[skill],target};
 });
 const yaw=Math.atan2(gates[0][0]-start[0],start[2]-gates[0][2]);
 return {id:'relay-'+id,title,speaker,line,ending,zone,kind:13,seconds,goal:0,target:0,start,yaw,
  gates,stations,chapter:-1,index:-1};
}

export function nextRelay(current:Activity){
 const i=relays.findIndex(a=>a.id===current.id);
 return i<0?undefined:relays[i+1];
}

export const relays=[
 show(0,'First pressing',9,[0,0,97],205,
  'Prism FM is down to a turntable and a very long extension cord. Carry my test pressing to the docks and bring the harbor sound back to Lowlight.',
  'That crackle between songs? A whole block of people frying breakfast with their windows open.',[
   [0,'Tea sellers',9,'Keep it level. I just painted the sleeve.', 'manual',18,
    [[4,68],[0,37],[-25,38],[-36,36],[-37,8],[-39,-10],[-65,-16],[-96,-21],[-129,-24]]],
   [2,'Tide clock',1,'Give the old crane a spin. It’s got perfect pitch.', 'tricks',2,
    [[125,-22],[94,-20],[78,-12],[77,20],[65,37],[38,38],[0,38],[-34,37],[-41,27]]],
   [2,'Dry Dock 9',6,'Slide past the booth. I’m sampling the wheels.', 'drift',16,
    [[-40,4],[-42,-36],[-41,-73],[-41,-115],[-24,-119],[3,-117],[36,-121],[69,-119],[92,-105],[92,-79],[94,-53],[125,-51]]],
   [0,'Lowlight FM',0,'That’s our cue. Race the needle back to the start!', 'boost',24,
    [[-130,-60],[-93,-58],[-77,-38],[-81,2],[-81,38],[-81,70],[-81,104],[-59,106],[-37,104],[-26,107]]]
  ]),
 show(1,'Up on the air',2,[1,-48,106],235,
  'The arcade roof gets one station. It reads the weather in a very serious voice. Let’s give Cloudline something worth tuning in for.',
  'We’ve got eleven callers in the queue. Ten want a rewind. The weather guy wants a guest spot.',[
   [1,'Coin-op tower',2,'Those little blue speakers love a long jump.', 'air',2,
    [[-48,71],[-48,37],[-48,0],[-48,-32],[-48,-69],[-48,-102],[-75,-110],[-84,-127]]],
   [6,'West aerial',7,'Follow the ramp up. My kite is our antenna.', 'score',1300,
    [[-84,126,6.7],[-84,95,16],[-84,63,16],[-84,28,16],[-78,0,16],[-84,-36,18.1],[-84,-81,16],[-115,-84,10.8]]],
   [3,'Seed exchange',5,'We planted an FM receiver in the basil. Literally.', 'manual',30,
    [[128,-84],[101,-78],[101,-58],[98,-43],[87,-34],[53,-34],[18,-28],[-17,-27],[-43,-31],[-44,2]]],
   [3,'Greenhouse',8,'The sprinklers just kicked in. Pick up the pace!', 'boost',32,
    [[-45,38],[-45,67],[-21,68],[0,64],[21,68],[44,71],[44,95],[46,126]]],
   [4,'South drain',11,'Listen for the echo. It’s the second chorus.', 'tricks',3,
    [[40,-131],[32,-97],[22,-62],[32,-25],[24,5],[46,43],[38,81],[38,112]]]
  ]),
 show(2,'Last ferry',1,[2,-92,-96],235,
  'The night ferry crew keeps missing the gigs. Run a live feed up the sea wall and across the old tramway. The skipper’s got a request.',
  'The whole ferry just honked in B flat. That’s the loudest thank-you I’ve ever had.',[
   [2,'Ticket hall',1,'Catch the salt spray. Don’t drop the microphone.', 'air',3,
    [[-92,-66],[-92,-30],[-92,2],[-92,37],[-94,76],[-94,103],[-94,136],[-57,139],[-26,131],[-2,129]]],
   [2,'Ferry steps',6,'A little bass, a little balance. There you go.', 'manual',25,
    [[0,100],[2,80],[32,73],[53,73],[76,77],[92,85],[124,85]]],
   [0,'Tram cut',0,'They opened the service lane just for us.', 'tricks',3,
    [[-128,85],[-96,79],[-68,65],[-36,55],[-2,59],[36,55],[64,67],[89,65],[99,48],[101,13],[100,-21],[100,-57],[100,-91],[100,-124]]],
   [1,'Eastbound',8,'Don’t keep the skipper waiting!', 'boost',32,
    [[98,131],[100,101],[100,65],[100,43],[117,38],[137,44]]],
   [5,'Platform five',4,'Two sharp bends. Mind the express on the inside.', 'drift',18,
    [[-132,55],[-91,55],[-83,14],[-83,-23],[-83,-58],[-83,-90],[-83,-121]]]
  ]),
 show(3,'Rain on tin',5,[3,0,-117],255,
  'We’re making a record of the rain on seven different roofs. The forecast says clear skies. We’ve got watering cans. Meet me in the gardens.',
  'The council has classified us as a localized shower. We get a little cloud on the traffic map.',[
   [3,'Garden path',5,'The first can is empty. Roll it down the hill.', 'manual',32,
    [[0,-80],[0,-48],[0,-11],[0,20],[0,52],[0,84],[0,117],[-29,122],[-58,114],[-75,122],[-92,133]]],
   [4,'Storm gates',3,'Stay off the walls for the first verse. Just kidding.', 'tricks',3,
    [[-92,-119],[-92,-88],[-92,-53],[-86,-19],[-86,8],[-86,41],[-86,79],[-90,112],[-60,121],[-31,119],[-10,128],[0,137]]],
   [2,'Tin can choir',6,'Aim for the ramps down the middle of the sheds.', 'air',3,
    [[2,-119],[22,-91],[8,-54],[6,-17],[-4,17],[-12,54],[-18,66]]],
   [2,'Net repair',10,'The nets are drying. Take the wide turns.', 'drift',15,
    [[-28,74],[-41,74],[-41,48],[-41,14],[-41,-9],[-8,-12],[24,-12],[61,-12],[97,-20],[127,-24]]],
   [0,'Radio kitchen',9,'Last sound on the record is the lid on the kettle.', 'score',1600,
    [[-122,-24],[-91,-14],[-65,-14],[-38,-13],[-36,-43],[-34,-70],[-4,-79],[35,-71],[35,-35],[35,-8]]]
  ]),
 show(4,'Echo check',11,[4,0,118],235,
  'There’s a voice in the reservoir that answers before you speak. See if you can follow it to the other end of the line.',
  'Turns out the arcade announcer has been rehearsing my part for three weeks. We’re a duo now.',[
   [4,'Reservoir 3',11,'Hear that? Try a few words in the air.', 'tricks',3,
    [[0,86],[0,53],[0,18],[0,-16],[0,-49],[6,-85],[6,-114],[28,-120],[39,-121]]],
   [4,'Valve house',3,'Climb the east tunnel roof. Listen for the whistle.', 'boost',24,
    [[26,-87],[22,-56],[34,-22],[35,17],[66,37],[83,61],[82,93],[85,120],[105,125],[105,97,3.6],[105,60,8.58],[105,22,8.58],[105,-11,8.58],[105,-42,1],[115,-38],[130,-24]]],
   [1,'Prize counter',2,'A phone call for you. It sounds just like you.', 'drift',20,
    [[-123,-4],[-101,-2],[-96,13],[-84,35],[-68,55],[-44,34],[-16,41],[9,43],[41,34],[71,52],[97,44],[101,9]]],
   [1,'North marquee',8,'There! The voice is heading for the roof.', 'manual',26,
    [[99,-26],[97,-61],[97,-97],[95,-127],[88,-136]]],
   [6,'Wind chimes',7,'That last note belongs to you. Make it ring.', 'air',3,
    [[84,124,7.4],[84,92,16],[84,58,16],[84,23,16],[82,0,16],[50,0,16],[17,0,16],[-18,0,16],[-56,0,16],[-84,0,16]]]
  ]),
 show(5,'Lost & found',4,[5,85,-92],255,
  'Someone left a radio on the last train. The return address is a song. Take it down the line while I see who knows the words.',
  'Found the owner. It’s the train driver. She wrote the lyrics on a tunnel wall in 2048.',[
   [5,'Lost property',4,'Cross at the yellow break. Keep your feet light.', 'air',2,
    [[85,-65],[85,-34],[85,0],[81,10],[61,0],[27,5],[0,24],[-29,12],[-62,0],[-74,0]]],
   [5,'North loop',10,'That squeak on the offbeat? It’s the left rail.', 'grind',34,
    [[-84,-9],[-84,-44],[-84,-80],[-86,-101],[-119,-101]]],
   [1,'Cab fare',8,'Light’s changing. Hit the straight by the taxi rank.', 'boost',30,
    [[132,-97],[100,-97],[76,-103],[49,-101],[47,-71],[48,-35],[47,-4],[45,30],[35,37],[15,43],[-20,41],[-43,33],[-67,53],[-88,77],[-86,95],[-109,87],[-135,87]]],
   [4,'Intake',11,'East channel. The song gets louder going north.', 'tricks',3,
    [[124,111],[90,111],[59,125],[36,112],[40,70],[40,33],[22,0],[36,-30],[22,-63],[30,-95],[40,-130]]],
   [3,'Skyway',5,'She’s in the garden! I can hear her singing.', 'score',1400,
    [[47,127],[45,94],[45,61],[45,28],[45,0],[44,-36],[44,-71],[44,-112]]]
  ]),
 show(6,'Daybreak club',7,[6,84,-84,16],240,
  'The night shift and the morning shift never get to dance together. We have one song before the clocks change. Take the sunrise down to the harbor.',
  'The bakers are still dancing in their aprons. We might have to make this a regular thing.',[
   [6,'Solar court',7,'Hold a line across the three roofs.', 'manual',35,
    [[53,-84,16],[15,-84,16],[-18,-84,16],[-55,-84,16],[-82,-82,16],[-84,-47,16],[-79,-15,16],[-78,0,16]]],
   [6,'Dawn lift',5,'That pink building is our clock. Chase its shadow.', 'tricks',3,
    [[-49,0,16],[-16,0,16],[0,2,16],[0,35,16],[0,64,16],[0,90,16],[0,123,7.8]]],
   [1,'Night bus',2,'Down the center, straight past the all-night arcade.', 'air',3,
    [[0,-130],[-3,-96],[-9,-61],[-10,-28],[-8,6],[-6,39],[6,73],[4,106],[0,132]]],
   [0,'Bakery row',0,'They’re already up. Make some noise!', 'score',1800,
    [[0,-121],[0,-89],[2,-61],[6,-28],[-2,2],[0,34],[4,66],[-2,106],[-35,106],[-75,104],[-92,87]]],
   [2,'Slipway',1,'We’ll meet you on the pier. Take the last bend wide.', 'drift',20,
    [[151,83],[119,91],[99,91],[91,72],[91,40],[91,10],[89,-13],[58,-14],[27,-12],[0,-12]]]
  ]),
 show(7,'All frequencies',0,[0,38,81],580,
  'One live broadcast. All seven districts. No studio breaks. We hid a little of every neighborhood in the mix. Get it back to Lowlight before the sun comes up.',
  'For the first time, you can hear the whole city from one kitchen radio. Someone open the windows.',[
   [0,'Open windows',0,'West for the harbor. We’re on the air!', 'tricks',3,
    [[37,41],[36,6],[32,-5],[5,-9],[-30,-10],[-60,-15],[-94,-19],[-127,-25]]],
   [2,'Dock radio',1,'Look for the long straights between the cranes.', 'manual',54,
    [[128,-22],[93,-20],[60,-12],[27,-12],[0,-12],[-33,-12],[-43,-18],[-41,-48],[-41,-88],[-43,-119],[-49,-137]]],
   [4,'Storm channel',11,'Right of the sluice. All the way up the bay.', 'boost',42,
    [[-43,122],[-35,90],[-45,58],[-37,24],[-37,-12],[-27,-50],[-25,-88],[-39,-122]]],
   [3,'Rooftop choir',5,'I can see the whole crowd from this greenhouse.', 'air',4,
    [[-49,128],[-44,95],[-44,58],[-46,22],[-44,-15],[-44,-33],[-8,-41],[28,-39],[65,-35],[104,-35],[133,-26],[136,-12],[135,0]]],
   [6,'High wire',7,'Up the west ramp. Ride the light over the towers.', 'score',1800,
    [[-124,0,7.45],[-91,0,16],[-52,0,16],[-14,0,16],[22,0,16],[55,0,16],[84,0,16],[84,40,16],[84,80,16],[84,96,16],[84,126,6.7]]],
   [1,'Midnight fare',8,'Turn east at the cab rank. Find the station lights.', 'drift',19,
    [[84,-132],[94,-103],[97,-70],[100,-38],[100,0],[100,38],[125,38]]],
   [5,'Last train',4,'One lap of the yards. Beat that whistle.', 'tricks',4,
    [[-132,55],[-92,55],[-84,9],[-84,-29],[-84,-66],[-84,-102],[-84,-123],[-52,-136],[-22,-136],[3,-138],[37,-136],[77,-136],[85,-91],[85,-55],[85,-17],[77,8],[50,4],[1,24],[-23,16],[-62,-2],[-86,16]]],
   [1,'Home stretch',2,'Straight through the marquee and home to Lowlight.', 'manual',40,
    [[155,17],[132,37],[98,40],[67,51],[40,33],[3,45],[-6,77],[-4,108],[0,135]]],
   [0,'Lowlight FM',9,'There’s one last strip of tape. Fill it.', 'boost',32,
    [[0,-120],[0,-78],[6,-41],[2,-6],[0,34],[4,72],[0,108]]]
  ])
];
