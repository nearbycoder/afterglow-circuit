import {art} from '../game/prints';
export type Card={top:string,title:string,time:number,end?:boolean};
export async function compositor(width:number,height:number){
 const logo=await art('title');
 const cut=document.createElement('canvas');
 cut.width=width;cut.height=height;
 const c=cut.getContext('2d',{alpha:false})!;
 const ease=(n:number)=>1-(1-Math.min(Math.max(n,0),1))**3;
 return (canvas:HTMLCanvasElement,card?:Card)=>{
  if(!card)return canvas;
  const {top,title,time,end}=card;
  const k=ease(time*6);
  c.save();
  c.drawImage(canvas,0,0);
  c.scale(width/1600,height/900);
  if(end){
   c.fillStyle='rgba(4,8,32,'+(.52*ease(time*7))+')';
   c.fillRect(0,0,1600,900);
   const s=1+(1-k)*.246+Math.min(.048,time*.048);
   c.translate(795,382);c.scale(s,s);c.globalAlpha=k;
   const h=1082*logo.naturalHeight/logo.naturalWidth;
   c.drawImage(logo,-541,-h*.5,1082,h);
   const small=ease((time-.185)*8);
   c.globalAlpha=small;
   c.translate(0,309+(1-small)*32);
   c.rotate(-.028);c.transform(1,0,-.173,1,0,0);
   c.fillStyle='#08081c';c.fillRect(-331,9,667,73);
   c.fillStyle='#ffeb00';c.fillRect(-337,0,669,73);
   c.fillStyle='#09091d';c.font='700 47px "Barlow Condensed"';
   c.textAlign='center';c.fillText('PLAY FREE IN YOUR BROWSER',0,52);
  }else{
   const out=ease((time-.865)*8);
   c.translate(82-(1-k)*440-out*124,733+out*40);
   c.globalAlpha=k*(1-out);
   c.rotate(-.048);
   c.transform(1,0,-.169,1,0,0);
   c.font='700 66px "Barlow Condensed"';
   const w=c.measureText(title).width;
   c.fillStyle='#ffdf00';c.fillRect(4,9,w+70,90);
   c.fillStyle='#080816';c.fillRect(0,0,w+70,90);
   c.fillStyle='#fffdfa';c.fillText(title,26,67);
   c.font='700 33px "Barlow Condensed"';
   c.fillStyle='#ffeb00';c.fillRect(0,-42,c.measureText(top).width+46,45);
   c.fillStyle='#0b0b16';c.fillText(top,22,-9);
   c.fillStyle='#ffeb00';c.fillRect(-17,0,9,90);
  }
  c.restore();
  return cut;
 };
}
