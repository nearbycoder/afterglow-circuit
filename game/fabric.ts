import {blankPlate} from './faces';
// Tailored print plates. Use the angular seam coordinate of each Bloodshot
// mesh and leave transparent space to preserve the selected clothing colour.
export function fabric(){
 const layers:HTMLCanvasElement[]=[];
 function tile(){
  const t=blankPlate();layers.push(t);return t.getContext('2d')!;
 }
 const sleeve=tile();
 sleeve.fillStyle="#17121e";sleeve.fillRect(0,66,256,41);sleeve.fillRect(0,220,256,6);
 sleeve.fillStyle="#fff4dd";sleeve.fillRect(0,70,256,22);sleeve.fillRect(0,212,256,6);
 sleeve.fillStyle="#ff6127";sleeve.fillRect(0,33,256,30);
 const line=(c:CanvasRenderingContext2D,d:string,color='#180f22')=>{
  c.fillStyle=color;c.fill(new Path2D(d));
 };
 const dark='#120d20df', mid='#12092c66',light='#e0ccff33';
 line(sleeve,'M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z',mid);
 const upper=tile(),lower=tile(),shoe=tile(),pocket=tile();
 for(const c of [upper,lower]){
  for(const x of [63,192]){
   c.fillStyle=mid;c.fillRect(x,0,2,256);
   c.fillStyle=light;c.fillRect(x+3,0,1,256);
   c.strokeStyle=dark;c.lineWidth=.78;c.setLineDash([3,2]);c.beginPath();c.moveTo(x+5,0);c.lineTo(x+5,256);c.stroke();
  }
  line(c,'M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z',dark);
  line(c,'M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z',mid);
  line(c,'M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z',light);
 }
 line(upper,'M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z',dark);
 line(lower,'M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z',dark);
 for(const c of [upper,lower,pocket]){
  for(let j=0;j<49;j++){
   const x=(43*j)%256,y=(12*j*j+29*j)%251;
   c.fillStyle=mid;c.fillRect(x,y,.65,3+j%6);
  }
 }
 for(const c of [pocket,shoe]){
  c.fillStyle=mid;c.fillRect(0,227,256,3);c.fillRect(0,183,256,1);
  for(let i=0;i<62;i++){
   c.fillStyle=dark;c.fillRect(i*4,218,2.6,1.72);
  }
 }
 for(const s of [-1,1]){
  shoe.save();shoe.translate(s<0?256:0,0);shoe.scale(s,1);
  line(shoe,'M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z',mid);
  shoe.fillStyle=dark;
  for(let j=0;j<5;j++){shoe.fillRect(94+4*j,103+2*j,2,6);shoe.fillRect(3+5*j,176+2*j,1.8,3)}
  shoe.restore();
 }
 const wool=tile(),glass=tile();
 for(let j=0;j<42;j++){
  const x=6.12*j;
  wool.fillStyle='#4935509e';wool.fillRect(x,0,2,256);
  wool.fillStyle='#10091bd0';wool.fillRect(x+2.7,0,2,256);
 }
 wool.fillStyle=dark;wool.fillRect(0,146,256,9);wool.fillRect(0,215,256,4);
 line(glass,'M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z','#fffbe9de');
 line(glass,'M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z','#97243688');
 line(glass,'M124 146L121 0H132L133 154L149 256H111Z',dark);
 const cap=tile(),bucket=tile(),wrap=tile();
 for(const cloth of [cap,bucket]){
  cloth.strokeStyle=dark;cloth.lineWidth=1.4;cloth.setLineDash([7,2]);
  for(const y of [142,147,224,232,237]){
   cloth.beginPath();cloth.moveTo(0,y);cloth.lineTo(256,y);cloth.stroke();
  }
  cloth.fillStyle=mid;cloth.fillRect(0,220,256,3);
  for(let i=0;i<6;i++)cloth.fillRect(43*i,0,1.42,141);
 }
 for(let i=0;i<3;i++){
  wrap.fillStyle=i===0?mid:light;
  wrap.fillRect(0,16+i*33,256,5);
 }
 wrap.fillStyle=dark;wrap.fillRect(0,8,256,6);
 const stripe=(c:CanvasRenderingContext2D,y:number,h:number,color:string)=>{c.fillStyle=color;c.fillRect(0,y,256,h)};
 const milk='#fff5dd',night='#1d172a',fire='#fa3718';
 // One signature shoulder pattern per crew member.
 for(let id=0;id<12;id++){
  const arm=tile();
  if(id===0){arm.drawImage(sleeve.canvas,0,0);continue}
  if(id===1){
   for(let y=0;y<256;y+=5)for(let x=0;x<256;x+=4){arm.fillStyle=mid;arm.fillRect(x+(y%2),y,1.2,2)}
   stripe(arm,199,14,night);stripe(arm,219,12,milk);stripe(arm,232,8,night);
  }else if(id===2){
   line(arm,'M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z',milk);stripe(arm,193,6,night);
  }else if(id===3||id===4){
   const patch=id===3?fire:night;
   line(arm,'M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z',patch);
   line(arm,'M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z',milk);
   stripe(arm,219,21,patch);stripe(arm,212,6,milk);
  }else if(id===5||id===7){
   stripe(arm,196,8,night);
   line(arm,'M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z',id===7?night:'#215532');
  }else if(id===6||id===9){
   stripe(arm,166,24,milk);stripe(arm,151,8,milk);
   line(arm,'M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z',id===9?'#ff385c':milk);
  }else if(id===10){
   stripe(arm,205,23,night);stripe(arm,107,7,fire);
   line(arm,'M40 216L76 22H136L188 222L132 141L117 50Z',night);
  }else {
   stripe(arm,56,31,night);stripe(arm,221,27,night);
   stripe(arm,81,7,'#2be2ff');stripe(arm,95,3,night);
  }
  line(arm,'M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z',mid);
 }
 const jersey=tile();
 jersey.fillStyle=night;jersey.textAlign='center';jersey.font='italic 800 222px "Barlow Condensed"';jersey.fillText('08',120,207,235);
 stripe(jersey,225,9,night);
 const baseball=tile(),sport=tile(),relay=tile(),muff=tile(),wrist=tile();
 for(const c of [baseball,sport,relay,wrist]){
  for(let j=0;j<256;j+=4){c.fillStyle=mid;c.fillRect(j,0,1.21,256)}
 }
 stripe(baseball,33,31,milk);stripe(baseball,86,23,milk);stripe(baseball,192,9,milk);
 stripe(sport,36,7,night);
 for(let n=0;n<9;n++)line(sport,`M${n*33+4} 68l7 0 -9 98 -8 0Z`,night);
 stripe(relay,39,22,fire);stripe(relay,65,9,milk);
 stripe(wrist,215,11,milk);stripe(wrist,237,9,night);
 line(muff,'M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z',dark);
 return layers;
}
