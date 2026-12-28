import {districts} from '../website/lib/catalog';

// Paper originals. 77–83 are transparent long-form wall tags, 84–90 stop
// signs, 91–97 street stencils, 98–104 fly posters and 105–111 local adverts.
const paper='#fff5d4',black='#101027';
const palettes=[
 ['#f24026','#ffdd16','#2650ff'],['#ff2893','#8a39ff','#14edff'],['#0064e6','#ff6316','#ffdf00'],
 ['#05d498','#beff27','#f94677'],['#1462f6','#00e4dd','#ff702b'],['#ffbf0c','#ff411f','#7747ff'],
 ['#8754ff','#2fe6ff','#ff5976']
];
const tags=['LOWLIGHT','COIN OP','WAKE!','GROW','ECHO','TRACK 0','HIGHER'];
const cargo=['DUMPLING CO.','FREE PLAY','DRY DOCK 09','BLOOM CLUB','NO DIVING','EXPRESS','SUN POWER'];
const notices=['ALL STALLS','EXTRA LIFE','SOUND TEST','SEED SWAP','BANK JAM','THE NIGHT BUS','SKY SOCIAL'];
const slogans=['PAY IN ROLLS','2P START','FERRY RADIO','KEEP IT GREEN','PUMP 03','NORTH LOOP','ROOF DECK'];

type Ink=CanvasRenderingContext2D;
function poly(c:Ink,fill:string,...p:number[]){
 c.fillStyle=fill;c.beginPath();c.moveTo(p[0],p[1]);
 for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
 c.closePath();c.fill();
}
function type(c:Ink,word:string,x:number,y:number,width:number,height:number,hue:string,outline=0,font='800 italic 88px "Barlow Condensed"'){
 c.save();
 c.textAlign='center';c.textBaseline='middle';c.font=font;
 c.translate(x,y);c.scale(width/Math.max(c.measureText(word).width,1),height/67);
 if(outline){c.lineJoin='round';c.lineWidth=outline;c.strokeStyle=black;c.strokeText(word,0,0)}
 c.fillStyle=hue;c.fillText(word,0,0);c.restore();
}
function disc(c:Ink,x:number,y:number,r:number,hue:string){
 c.fillStyle=hue;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
function spark(c:Ink,x:number,y:number,w:number,h:number,color:string){
 poly(c,color,x,y-h,x+.16*w,y-.18*h,x+w,y,x+.16*w,y+.18*h,x,y+h,x-.16*w,y+.18*h,x-w,y,x-.16*w,y-.18*h);
}
function mascot(c:Ink,x:number,y:number,size:number,hue:string,accent:string){
 c.save();c.translate(x,y);c.scale(size/100,size/100);c.rotate(-.19);
 for(const [color,off] of [[black,6],[hue,0]] as const){
  const a=39+off;
  poly(c,color,-a,-8,-a,-a,-18,-25,12,-26,a,-a,a,4,29,25,3,a,-21,30,-a,12);
 }
 for(const side of [-1,1]){
  disc(c,side*16,-1,12,black);
  disc(c,side*16+2,0,7,paper);disc(c,side*16+5,-2,5,black);
  poly(c,accent,side*45,-5,side*53,14,side*62,9,side*48,-15);
 }
 poly(c,paper,-17,14,0,21,22,12,9,28,-9,26);c.restore();
}
function scatter(c:Ink,random:()=>number,tone:string,n=330){
 c.fillStyle=tone;
 for(let i=0;i<n;i++){
  const x=random()*256,y=random()*256;
  c.fillRect(x,y,random()*3+.31,random()*1.6+.3);
 }
}
function tag(c:Ink,i:number,rand:()=>number){
 const [a,b,d]=palettes[i];
 // Wide, low lettering. Every edge is constructed from overlapping paint,
 // including the little pools at the bottom of the drips.
 for(let j=0;j<31;j++){
  const x=17+rand()*219, y=89+rand()*78,r=6+rand()*15;
  disc(c,x,y,r,j%2?d:a);disc(c,x,y,r*.82,black);
  if(j%3===0){
   c.fillRect(x,y,rand()*2+1,49);
   disc(c,x+1,y+49,1.8,black);
  }
 }
 for(let j=0;j<20;j++){
  const x=rand()*220+15,y=rand()*170+43;
  disc(c,x,y,rand()*5,j%2?a:d);
 }
 poly(c,d,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162);
 poly(c,black,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206);
 c.save();c.translate(128,132);c.rotate(-.12);c.transform(1,-.04,-.13,1,0,0);
 for(const [offset,hue,line] of [[10,a,18],[4,black,12],[0,paper,3]] as const){
  type(c,tags[i],offset*.34,offset,205,93,hue,line);
 }
 c.restore();
 poly(c,b,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194);
 spark(c,38,55,17,32,b);spark(c,228,161,19,43,paper);
 c.globalCompositeOperation='source-atop';scatter(c,rand,'#14205e55');c.globalCompositeOperation='source-over';
}
function placard(c:Ink,i:number){
 const [a,b]=palettes[i];
 c.fillStyle=black;c.fillRect(0,0,256,256);
 c.fillStyle=paper;c.fillRect(3,8,250,240);c.fillStyle=black;c.fillRect(5,14,246,228);
 c.fillStyle=b;c.fillRect(12,29,52,197);
 type(c,String(i+1).padStart(2,'0'),38,128,39,133,black);
 type(c,districts[i].name.toUpperCase(),157,98,161,97,paper);
 type(c,districts[i].local.toUpperCase(),157,181,157,46,a);
}
function seal(c:Ink,i:number){
 const ink=i%2?paper:'#ffdb17';
 c.strokeStyle=ink;c.lineWidth=5;
 c.beginPath();c.arc(128,128,120,0,2*Math.PI);c.stroke();
 c.beginPath();c.arc(128,128,100,.21,2.64);c.stroke();
 c.save();c.translate(128,128);c.rotate(-.145);
 type(c,districts[i].short,0,-10,152,103,ink);
 type(c,'PRISM   /   BAY',0,52,128,18,ink);
 c.restore();spark(c,52,57,16,27,ink);spark(c,211,162,21,29,ink);
}
function poster(c:Ink,i:number,rand:()=>number){
 const [a,b,d]=palettes[i];
 c.fillStyle=b;c.fillRect(0,0,256,256);
 c.fillStyle=black;c.fillRect(6,5,244,246);c.fillStyle=a;c.fillRect(12,10,232,231);
 poly(c,d,12,11,166,11,29,235,12,228);
 poly(c,b,244,12,244,219,69,236,164,128);
 for(let k=0;k<10;k++)for(let j=0;j<17;j++)disc(c,21+k*9,27+j*9,(10-k)*.36,black);
 mascot(c,135,95,133,paper,d);
 type(c,notices[i],125,165,210,44,paper,8);
 type(c,'PRISM FM  •  88.5',130,208,178,22,black,0,'88px Anton');
 scatter(c,rand,'#fffed766',470);
}
function advert(c:Ink,i:number,rand:()=>number){
 const [a,b,d]=palettes[i];
 c.fillStyle=black;c.fillRect(0,0,256,256);
 for(let n=0;n<3;n++){
  c.fillStyle=n===1?d:b;c.fillRect(0,n*68,256,56);
  type(c,cargo[i],128,n*68+25,224,46,n===1?paper:black);
 }
 type(c,slogans[i],123,225,207,33,a);
 scatter(c,rand,'#56389955');
}
export function posters(){
 let seed=0x10b;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 return Array.from({length:35},(_,i)=>{
  const c=document.createElement('canvas');c.width=c.height=256;
  const ctx=c.getContext('2d')!;
  [tag,placard,seal,poster,advert][Math.floor(i/7)](ctx,i%7,random);
  return c;
 });
}
