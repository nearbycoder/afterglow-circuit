import {writeFileSync,mkdirSync} from 'node:fs';
const shots=[];
for(let i=0;i<32;i++){
 const spin=Math.floor(i/8),id=i+1;
 shots.push({name:String(id),zone:0,skater:0,position:[0,0,0],orbit:[0,.09,3.53],track:[0,1.07,0],angle:2.64,
  fov:43,quality:2,portrait:true,pose:{age:.75,speed:18,mode:1,trick:id,pose_time:.46,trick_left:.22,vy:2,spin:spin%2?.72:0,flip:spin>=2?-.74:0}});
}
const base={...shots[0],orbit:[0,.21,3.27],angle:2.04};
for(let i=0;i<8;i++)shots.push({...base,name:'Push '+i,pose:{age:i/8,speed:18,effort:1,mode:0,stride:i/8*2*Math.PI}});
for(let i=0;i<8;i++)shots.push({...base,name:'Rail '+i,pose:{age:.82,speed:18,mode:2,trick:43+i%4,trick_left:.25,pose_time:.47},angle:i<4?0:Math.PI*.62});
for(let i=0;i<8;i++)shots.push({...base,name:'Balance '+i,pose:{age:1.69,speed:18,mode:i<2?4:i<4?5:3,lean:.13,nx:i===4||i===6?1:-1},angle:i%2===0?0:Math.PI*.96});
mkdirSync('.tools',{recursive:true});
writeFileSync('.tools/poses.json',JSON.stringify(shots));
