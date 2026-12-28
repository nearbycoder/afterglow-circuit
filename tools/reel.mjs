// Re-shoot a single cut with CUT=neon or regenerate the whole film.
import {mkdirSync,writeFileSync} from 'node:fs';
import {studio} from './capture.mjs';
import {shots,capture,ticks} from './shots.mjs';
const width=Number(process.env.WIDTH||1600),height=width*9/16;
const output=process.env.FILM_DIR||'.tools/reel',fps=60;
mkdirSync(output,{recursive:true});
let frame=0;
await studio(width,height,async page=>{
 for(const shot of shots){
  const count=shot.seconds*fps;
  if(process.env.CUT&&!process.env.CUT.split(',').includes(shot.key)){frame+=count;continue}
  let previous=0;
  const log=[];
  for(let i=0;i<count;i++){
   const t=(i+1)/count;
   const s=capture(shot,t,previous);
   const card=shot.caption||shot.end?{time:t,end:!!shot.end,top:shot.caption?.[0]||'',title:shot.caption?.[1]||''}:undefined;
   const result=await page.evaluate(({s,start,card})=>window.stage.frame(s,start,card),{s,start:i===0,card});
   if(!result.info.every(Number.isFinite)||result.jpg.length<5000)throw Error('Invalid frame '+frame);
   writeFileSync(output+'/f'+frame+'.jpg',Buffer.from(result.jpg,'base64'));
   log.push(result.info);previous=ticks(shot,t);
   frame++;
  }
  writeFileSync(output+'/'+shot.key+'.json',JSON.stringify(log));
  console.log(shot.key,'→',frame,'frames',log.at(-1).join(' '));
 }
});
