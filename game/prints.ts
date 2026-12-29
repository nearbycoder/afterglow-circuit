import {fabric} from './fabric';
import {blankPlate, portraits, crowdPlates} from './faces';
import {posters} from "./posters";
import {asset} from './kernel';
const palette=['#ffe515','#ff4e29','#5141f7','#05dab2','#ff3972','#056dd6','#ecff55','#7246ed'];
const words=['AFTER HOURS','YUZU TEA','RADIO • 88.5','GOODSOLE','TACO TAXI','SWELL','SIDE B','ZIP TAPE','BAY BUNS','99 RECORDS','LOOP LAUNDRY','REWIND','SHOAL','SUNSHOP','MINT VHS','ALL CITY'];
const blades=['SPIN','BUNS','OPEN','CAFE','VINYL','LOOP','808','PIXEL'];
export async function art(name:string){
 const img=new Image();img.src=asset('../art/'+name+'.webp');await img.decode();return img;
}
export function blankWall(c:CanvasRenderingContext2D,index:number) {
 const mid=palette[(index+3)%8];
 c.fillStyle='#23223d';c.fillRect(0,0,256,256);
 c.lineWidth=3;c.strokeStyle=mid;c.setLineDash([11,6]);c.strokeRect(10,10,236,236);
 c.setLineDash([]);
 c.fillStyle=mid;c.textAlign='center';c.textBaseline='middle';
 c.font='italic 800 64px "Barlow Condensed"';c.fillText('REMIX',128,117,203);
 c.font='700 21px Barlow';c.fillStyle='#ffffff';c.fillText('WALL  /  '+String(index+1).padStart(2,'0'),128,170);
}
export async function prints(){
 const stamp=new Image();stamp.src=asset("finish.png");
 const [mark,albums]=await Promise.all([art('ac'),Promise.all(Array.from({length:8},(_,i)=>art('record-'+i))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load('400 70px Anton'),stamp.decode()]);
 const sheets=Array.from({length:69},(_,i)=>{
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const c=canvas.getContext('2d',{willReadFrequently:i>=47})!;
  const bright=palette[i%8],dark='#14132d',ink=[0,3,6].includes(i%8)?dark:'#fff7dd';
  c.fillStyle=bright;c.fillRect(0,0,256,256);
  c.strokeStyle=ink;c.lineWidth=6;c.strokeRect(6,6,244,244);
  c.textAlign='center';c.textBaseline='middle';
  if(i<16){
   c.fillStyle=ink;c.font='italic 800 144px "Barlow Condensed"';
   c.scale(1,1.42);c.fillText(words[i],128,87,224);
  }else if(i<24){
   const name=blades[i%8];c.fillStyle=ink;
   c.font='400 81px Anton';
   const d=216/name.length;c.scale(2.4,d/86);
   for(let j=0;j<name.length;j++)c.fillText(name[j],53,43+18*86/d+86*j,88);
  }else if(i<32){
   c.drawImage(albums[i-24],0,0,256,256);
  }else if(i<48){
   c.clearRect(0,0,256,256);
   if(i===32){
    c.fillStyle=dark;c.beginPath();c.arc(128,128,117,0,Math.PI*2);c.fill();
    c.drawImage(mark,26,65,209,130);
   }else if(i<40){
    c.drawImage(albums[i-33],14,14,228,228);
   }else{
    c.fillStyle=bright;c.fillRect(13,39,230,174);
    c.fillStyle=ink;c.font='italic 800 144px "Barlow Condensed"';c.fillText(String(88-i),128,122);
   }
  }else blankWall(c,i-48);
  return canvas;
 });
 for(let i=0;i<8;i++){
  const tile=document.createElement('canvas');tile.width=tile.height=256;
  tile.getContext('2d')!.drawImage(stamp,0,i*256,256,256,0,0,256,256);
  sheets.push(tile);
 }
 sheets.push(...posters());
 if(sheets.length!==portraits)throw Error("Unexpected portrait offset");
 for(let i=0;i<4;i++)sheets.push(blankPlate());
 sheets.push(...fabric());
 if(Number(sheets.length)!==144)throw Error('Unexpected crowd plate offset '+sheets.length);
 sheets.push(...crowdPlates());
 return sheets;
}
