// Local x,z followed by deck height. These are suggestions, never gates.
// A socket accepts an approach from any direction.
export type Stop=[x:number,z:number,y?:number];
export type Approach={note:string,via:Stop[]};
export const approaches:Approach[][]=[
 [
  {note:'Turn left at the shutter. Take the pink ramp on the right of the market stairs.',via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},
  {note:'Follow the tram span east. Grind the mint rail over the gap to the tea tins.',via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}
 ],
 [
  {note:'Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.',via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},
  {note:'Cross the central skybridge, then take the long blue ramp to the marquee.',via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}
 ],
 [
  {note:'Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.',via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},
  {note:'Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.',via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}
 ],
 [
  {note:'Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.',via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},
  {note:'Keep north on the hanging garden paths. Take the mint bridge to the east roof.',via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}
 ],
 [
  {note:'Go south of the halfpipe, then up the blue ramp on the west deck.',via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},
  {note:'The canopy ramp starts north of the tunnel. Take the outside path and turn back south.',via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}
 ],
 [
  {note:'Cross both tracks at the platform break. Take the right ramp up to lost property.',via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},
  {note:'Ride east across the station roof. Head north, then climb the stairs to the last stop.',via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}
 ],
 [
  {note:'Stay on the high road. Go north one bridge, then turn west at the middle tower.',via:[[0,74,16],[0,0,16],[-60,0,16]]},
  {note:'The center span is clear all the way east. Turn north on the solar deck.',via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}
 ]
];
export function suggestion(zone:number,wall:number):Approach|undefined {
 return approaches[zone]?.[wall-2];
}
