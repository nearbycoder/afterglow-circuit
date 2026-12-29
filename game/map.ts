import {districts} from '../website/lib/catalog';
import type {City,Zone} from './space';
import {R,C} from './schema';
import type {Run} from './mission';

// The map uses the same collider set as the fixed-step simulation. +Z points down.
export class Atlas{
 tiles=new Map<number,HTMLCanvasElement>();
 constructor(readonly city:City,readonly run:Run){}
 tile(zone:Zone){
  const id=zone.data.index,d=districts[id];
  if(this.tiles.has(id))return this.tiles.get(id)!;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=864;
  const c=canvas.getContext('2d')!;
  c.scale(3,3);c.translate(144-d.x,144-d.z);
  c.fillStyle='#373655';c.fillRect(d.x-144,d.z-144,288,288);
  const s=zone.data.shapes;
  for(const pass of [0,1,2]){
   for(let i=0;i<s.length;i+=8){
    const [kind,x,y,z,w,h,l]=s.subarray(i,i+7);
    if(kind>6||kind===0||w*l>42800&&kind!==3)continue;
    const rail=kind===3;
    if(pass!==(rail?2:kind===1?0:1))continue;
    c.beginPath();
    if(rail){
     c.strokeStyle='#f4b724';c.lineWidth=.88;c.moveTo(x,z);c.lineTo(w,l);c.stroke();
    }else if(kind===1){
     if(y+h/2<.02)continue;
     c.fillStyle=h<1?'#494b71':h<4?'#807c9f':'#141431';
     c.fillRect(x-w/2,z-l/2,w,l);c.lineWidth=.37;c.strokeStyle='#8886ad';c.strokeRect(x-w/2,z-l/2,w,l);
    }else{
     c.fillStyle=kind===5?'#fff179':kind===2?'#c070a0':'#687da7';
     c.fillRect(x-w/2,z-l/2,w,l);
    }
   }
  }
  c.strokeStyle=d.color;c.lineWidth=.65;c.strokeRect(d.x-144,d.z-144,288,288);
  this.tiles.set(id,canvas);return canvas;
 }
 draw(canvas:HTMLCanvasElement,p:Float32Array,zoom:number,yaw:number,focus=-1,pin?:number[]){
  const c=canvas.getContext('2d')!,radius=canvas.width/2;
  const centered=focus<0;
  const x=centered?p[R.x]:districts[focus].x,z=centered?p[R.z]:districts[focus].z;
  c.save();c.fillStyle='#0b5383';c.fillRect(0,0,canvas.width,canvas.height);
  c.translate(radius,radius);c.rotate(-yaw);
  c.scale(radius/zoom,radius/zoom);c.translate(-x,-z);
  const unit=zoom/80,player=this.run.player;
  const track=this.run.event;
  for(const zone of this.city.zones.values()){
   const d=districts[zone.data.index];
   if(Math.abs(d.x-x)>144+zoom*1.5||Math.abs(d.z-z)>144+zoom*1.5)continue;
   c.drawImage(this.tile(zone),d.x-144,d.z-144,288,288);
  }
  for(const zone of this.city.zones.values()){
   for(const spot of zone.spots){
    if(Math.abs(x-spot.x)>zoom*1.5||Math.abs(z-spot.z)>zoom*1.5)continue;
    const id=spot.zone*18+spot.id;
    if(spot.type===10){
     const done=player.data.murals[spot.zone*3+spot.id];
     c.save();c.translate(spot.x,spot.z);c.rotate(.7854);
     c.lineWidth=unit*1.1;c.strokeStyle='#0e1329';c.fillStyle=done?'#61ff82':'#16f8ed';
     c.fillRect(-unit*4,-unit*4,unit*8,unit*8);c.strokeRect(-unit*4,-unit*4,unit*8,unit*8);
     if(!done){c.fillStyle='#0e1329';c.fillRect(-1.81*unit,-1.81*unit,3.62*unit,3.62*unit)}
     c.restore();
    }else if(!(track?.goal===11?this.run.newChips.has(id):player.data.chips.includes(id))){
     c.fillStyle=spot.type===12?'#fc62ca':'#fbfcfe';c.beginPath();
     c.arc(spot.x,spot.z,unit*(spot.type===12?2.38:1.77),0,Math.PI*2);c.fill();
    }
   }
  }
  if(track){
   const i=this.run.state[C.reached];
   c.beginPath();c.moveTo(p[R.x],p[R.z]);
   const guide=this.run.guide;
   if(guide){
    for(let j=this.run.approachStep;j<guide.via.length;j++){
     const [a,,b]=this.run.approach(j)!;
     c.lineTo(a,b);
    }
    c.strokeStyle='#57ffe5';c.lineWidth=unit*1.6;c.setLineDash([unit*3,unit*2]);c.stroke();c.setLineDash([]);
    const end=this.run.approach(guide.via.length-1);
    c.beginPath();c.moveTo(end&&this.run.approach()?end[0]:p[R.x],end&&this.run.approach()?end[2]:p[R.z]);
   }
   for(let j=i;j<track.gates.length;j++)c.lineTo(track.gates[j][0],track.gates[j][2]);
   c.strokeStyle='#ffef54';c.lineWidth=unit*1.45;c.setLineDash([unit*3,unit*2]);c.stroke();c.setLineDash([]);
   for(let j=i;j<track.gates.length;j++){
    const g=track.gates[j];
    c.beginPath();c.arc(g[0],g[2],unit*(j===i?5:2.4),0,Math.PI*2);c.fillStyle=j===i?'#ffeb00':'#38ccff';c.fill();
   }
   if(track.stations){
    for(const stop of track.stations){
     if(stop.end<=i)continue;
     const g=track.gates[stop.end-1];
     c.beginPath();c.arc(g[0],g[2],6.1*unit,0,Math.PI*2);
     c.strokeStyle=stop===this.run.station&&this.run.state[C.value]>=stop.target?'#35ffbc':'#ff47aa';
     c.lineWidth=2*unit;c.stroke();
    }
   }
   if(track.kind===7){
    c.fillStyle='#ff252e';c.beginPath();c.arc(this.run.state[C.drone_x],this.run.state[C.drone_z],4*unit,0,Math.PI*2);c.fill()
   }
  }else if(pin){
   c.beginPath();c.arc(pin[0],pin[2],4.7*unit,0,Math.PI*2);c.fillStyle='#ffea04';c.fill();
  }
  c.translate(p[R.x],p[R.z]);c.rotate(p[R.yaw]);c.scale(unit,unit);c.beginPath();c.moveTo(0,-11);c.lineTo(7,7);c.lineTo(0,4);c.lineTo(-7,7);c.closePath();
  c.lineJoin='round';c.strokeStyle='#111127';c.lineWidth=3;c.stroke();c.fillStyle='#ffeb00';c.fill();c.restore();
 }
}

