import {crew} from '../website/lib/catalog';

// Every rider signs a home run. Slot 5 is a sprint, slot 0 is a circuit.
// Both share the original event’s local record.
type Challenge={slot:0|5;invite:string;reply:string};
const challenges:Challenge[]=[
 {slot:0,invite:'Race me past the tea stalls. Turn off the main street at the third star. The long way gets the good smells.',reply:'Your tea’s still hot! I’m writing that shortcut on the back of the menu.'},
 {slot:5,invite:'My old shift started with a sprint up the waterfront. Listen for the foghorn. Or for my left wheel. About the same pitch.',reply:'The foreman just tried to hire you. I told him we get weekends off.'},
 {slot:0,invite:'See that little kink halfway down the mile? Lean left, then let go. The last gate is worth a whole pocket of tokens.',reply:'You knocked my initials off the top row. I might have to get another pocket.'},
 {slot:5,invite:'Keep your line through the Spillway. The tunnel adds three seconds of applause. That’s mostly me.',reply:'Hear that? My echo’s asking you for tips.'},
 {slot:5,invite:'The timetable says I get to Platform Zero first. Let’s see how accurate it is.',reply:'We got there before the train and now I’ve got no excuse for being late.'},
 {slot:5,invite:'Straight through the gardens. You can jump the planter, but if you land in the mint we both smell like toothpaste.',reply:'You made it through without bruising a single leaf. The gardeners are taking notes.'},
 {slot:0,invite:'Left of the crane, right of the packing shed. Ease off before the hairpin. A forklift taught me that one.',reply:'That line had swing. I’m keeping the wheel noise for the next track.'},
 {slot:5,invite:'Pick a kite on the skyline and aim at it. Mine is the one with a grocery list for a tail.',reply:'I got the wind right. You got the landing. That was a good morning.'},
 {slot:5,invite:'The scoreboard and I disagree on how fast these wheels go. Give us a second opinion.',reply:'Fair. The scoreboard says I owe you lunch.'},
 {slot:5,invite:'Straight up the market road. I left a stripe on the last gate. Meet you where the paint runs out.',reply:'You got here before the paint dried. I owe you a clean pair of wheels.'},
 {slot:0,invite:'Turn east at the switch. Stay light over the tracks and save your biggest push for the last straight.',reply:'That was right on the beat. The signal box wants you in the band.'},
 {slot:0,invite:'Watch my tracks at the bend in the drain. You can cut inside there and miss the cold shower.',reply:'Dry socks at the finish! I’m calling this a personal triumph.'}
];
export const challengers=challenges.map((story,skater)=>({
 ...story,skater,id:'side-'+crew[skater].home+'-'+story.slot
}));
