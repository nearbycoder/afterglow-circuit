// Portrait plates wrap the sculpt in Bloodshot. X is mirrored by the model's
// front view. The eyes sit on y=100, exactly at the bridge of the nose.
import type {Renderer} from './mesh';
import {L,residents} from './schema';
const black='#19101d',ink='#120c17',paper='#fff8e9',amber='#e46726';
const tint=(hex:number)=>'#'+hex.toString(16).padStart(6,'0');
export const portraits=112;
export function blankPlate(){
 const tile=document.createElement('canvas');tile.width=tile.height=256;return tile;
}

function inkFace(canvas:HTMLCanvasElement,look:Uint32Array,phase:number){
 const id=look[L.person],expression=look[L.expression],skin=tint(look[L.skin]),iris=tint(look[L.eyes]);
 const masc=[1,3,6,8,10].includes(id),strong=id===3||id===10,soft=id===2||id===5||id===11;
 const size=soft?1.12:id===0?1.04:masc?.84:id===4?.89:1.01;
 const fierce=expression===3||expression===4;
 const smile=[0,2,5].includes(expression);
 const smirk=expression===5;
 const loud=(id===2||id===5||id===9)&&smile;
 const freckle=id===11||id===5||id===9;
 const c=canvas.getContext('2d',{willReadFrequently:true})!;
 c.resetTransform();c.globalAlpha=1;
 c.fillStyle=skin;c.fillRect(0,0,256,256);
 const fill=(d:string,col=ink,alpha=1)=>{
  c.fillStyle=col;c.globalAlpha=alpha;c.fill(new Path2D(d));c.globalAlpha=1;
 };
 function brush(d:string,col=black,w=1,alpha=1){
  c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=alpha;c.stroke(new Path2D(d));c.globalAlpha=1;
 }
 function dot(x:number,y:number,r:number,col=ink,alpha=1){
  c.fillStyle=col;c.globalAlpha=alpha;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.globalAlpha=1;
 }
 // Soft bounced colour and the hard facets of the cheek. Preserve the centre
 // for graphic features so a moving specular highlight can't obscure the eyes.
 const warmth=c.createLinearGradient(0,0,0,240);
 warmth.addColorStop(0,'#7c1b2cb0');warmth.addColorStop(.28,'#7c1b2c00');
 warmth.addColorStop(.57,'#ff512316');warmth.addColorStop(.94,'#76102c20');
 c.fillStyle=warmth;c.fillRect(0,0,256,256);
 for(const s of [-1,1]){
  c.save();c.translate(128,100);c.scale(s,1);
  fill('M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z','#722034',.25);
  fill('M80 25L96 16L102 30L69 51L48 56Z','#d22431',.13);
  fill('M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z','#70242b',.22);
  const cheek=c.createRadialGradient(58,30,0,58,30,36);
  cheek.addColorStop(0,'#ff442332');cheek.addColorStop(1,'#ff591300');
  c.fillStyle=cheek;c.fillRect(20,10,80,54);
  if(!masc&&id!==7){
   for(let k=0;k<7;k++){
    const x=51+k*5,y=23-1.34*k;
    brush(`M${x} ${y+7}l6 -8`,black,k===0||k===6?.68:1.14,.52);
   }
  }
  if(freckle){
   for(let k=0;k<19;k++){
    const x=4+(k*43+(s<0?14:32))%79,y=22+Math.sin(x*.237+k*3.2)*6+(k%3)*4;
    dot(x,y,k%4===0?1.54:1,'#552017',k%2?.7:.51);
   }
  }else if((id===0&&s>0)||(id===4&&s<0))dot(id===0?58:73,19,1.84,'#511610');
  // Each line moves with the lid. Eyeliner widens into a nib at the temple.
  const wink=phase===2&&s<0;
  const shut=phase===1||wink||(phase===3&&id===5);

  const angle=soft?-.037:id===1?.047:id===11?-.035:id===7?-.098:-.148;
  c.save();
  c.translate(id===3?49:50,soft?1:-1);
  c.rotate(angle+(s<0&&smirk?-.045:0));
  c.scale(id===1?1.08:id===2?1.035:.996,size);
  if(!shut){
   const path='M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z';
   fill(path,paper);
   c.save();c.clip(new Path2D(path));
   const x=-3-s*(id===1?4:id===11?3:id===7?-2:1.4),r=soft?13.1:masc?11.7:12.3;
   dot(x,-.06,r,black);dot(x,.5,r-2,iris);
   fill(`M${x-9} 2q9 10 18 0q-7 16 -18 0Z`,amber,.49);
   dot(x,-1,6.5,ink);
   fill('M-33 -14L34 -19L28 0Q0 -8 -31 6Z','#281934',.44);
   dot(x-4*s,-4,3.15,'#fff');dot(x+5*s,3.2,1.42,'#fff');dot(x-3,7,1.56,'#ffc275',.9);
   c.restore();
   fill('M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z');
   fill('M-28 5L-31 11L-24 7L-16 6Z');
   fill('M-7 10Q16 11 26 -2Q18 13 -7 10Z');
   brush('M-27 7L-21 9 M6 13Q16 11 20 8',black,1.18);
   if(!masc&&id!==4){
    fill('M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z');
    fill('M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z');
    fill('M14 8L25 7L17 5L27 4L21 2Z');
   }
   brush('M-17 -5Q0 -21 21 -19M-23 -4L-14 -12',black,1.2,.87);
  }else{
   fill('M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z');
   brush('M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6',black,1.5);
   if(!masc)fill('M16 -7L24 -19L24 -8L39 -22L28 -4Z');
  }
  c.restore();
  const rage=id===1?-.03:fierce?.182:id===0?.195:(smile&&!soft)?.13:0;
  const arched=(s>0&&(smirk||id===1)||s<0&&id===9)?7:0;
  c.save();c.translate(14,(id===0?-10:-16)-arched+4*rage+(shut?-3:0));c.rotate(-rage);
  c.scale(1,masc?1.32:1);
  if(soft&&smile)fill('M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z',black);
  else fill('M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z',black);
  if(masc)brush('M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4',black,1.2);
  if(id===4&&s<0)brush('M39 -23L42 -7M45 -24L48 -7',skin,3);
  c.restore();c.restore();
 }
 c.save();c.translate(128,100);
 // Nose bridge, warm reflected shadow and the tiny mirrored edge in profile.
 fill('M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z','#852328',.31);
 fill('M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z');
 fill('M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z');
 fill('M0 53L6 51L1 55L-5 52Z','#602021');
 brush('M2 39L5 43L1 43',paper,1.78,.94);
 if(masc)brush('M12 40L18 44L16 50M-12 5L-10 18',black,1.42,.8);
 if(id===10||id===1){
  fill(id===10?'M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z':'M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z',black);
 }
 if(id===6||id===10||id===1){
  for(let k=0;k<102;k++){
   const x=((k*47)%168)-84;
   const y=(id===6?92:id===1?102:81)-Math.abs(x)*.58+22*Math.sin(92*k)*Math.sin(92*k)+(k%4)*4;
   if(Math.abs(x)>40||y>96)brush(`M${x} ${y}l${x>0?-2:2} ${4+k%4}`,id===6?ink:k%4?'#39233b':ink,k%3?.91:1.6,k%3?.70:.52);
  }
 }
 if(id===3||id===10){
  fill('M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z',ink);
  if(id===10)fill('M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z');
 }
 c.translate(0,76);c.rotate(id===1?.066:smirk?-.165:id===0?-.095:-.044);
 if(loud){
  fill('M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z','#8c2331');
  fill('M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z');
  fill('M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z',paper);
  fill('M-21 19Q2 6 23 21Q0 43 -21 19Z','#f45b62');
  brush('M-17 18Q-9 14 -3 16','#ffc9a1',2);
 }else if(smile||id===1&&!fierce){
  c.scale(id===1?.82:smirk?.88:.94,smirk?.76:id===1?.44:.93);
  fill('M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z','#8c2529');
  fill('M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z');
  fill('M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z',paper);
  fill('M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z',paper);
  brush('M-49 -14L-56 -8M49 -18L47 -22',black,1.46);
  brush('M-16 22Q-2 28 10 23','#391421',1.4,.87);
 }else{
  fill('M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z',id===7?'#c62b33':'#88352f',masc?.45:.83);
  fill('M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z');
  brush('M-11 10L5 11',black,1.4,.86);
 }
 c.restore();
}
export function crowdPlates(){
 return residents.flatMap(actor=>[0,1].map(state=>{
  const canvas=blankPlate();
  inkFace(canvas,Uint32Array.from(actor),state);return canvas;
 }));
}

// Repaint only the active character. A blink switches sheets at draw time.
// This keeps wardrobe overrides compatible with hair, skin and eye customisation.
export function facePlates(out:Renderer,atlas:HTMLCanvasElement[]){
 let previous='';
 return (look:Uint32Array)=>{
  const key=[look[L.person],look[L.expression],look[L.eyes],look[L.skin]].join('/');
  if(previous===key)return;
  const frames=atlas.slice(portraits,portraits+4);
  frames.forEach((face,i)=>inkFace(face,look,i));
  out.update(portraits,...frames);
  previous=key;
 };
}
