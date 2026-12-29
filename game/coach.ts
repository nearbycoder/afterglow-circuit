import {amountOf,skillOf,type Step} from '../worlds/lessons';
import type {Binding,Device} from './bindings';
import type {Layout} from './layout';
import {commandFor,inPose} from './moves';
import {R} from './schema';

// The lesson is identical on every device. Only the physical prompt changes.
export function coach(step:Step,p:Float32Array,device:Device,layout:Layout,stalled:boolean){
 const key=(action:Binding)=>layout.prompt(action,device);
 const touch=device==='touch',stick=device!=='keyboard';
 const push=stick?layout.movement(device)+' ↑':layout.direction('push');
 const brake=stick?layout.movement(device)+' ↓':layout.direction('brake');
 const onRail=p[R.mode]===2,air=p[R.mode]===1,wall=p[R.mode]===3;
 const jump=key('jump'),grab=key('grab');
 const plant=()=>push+' + '+key('grind')+'   Ride straight';
 const retry=touch?'Tap ↻ to line up again':key('reset')+'   Retry the approach';
 const skill=skillOf(step);
 if(stalled&&['rail','transfer','pop','grindTrick','wall','wallTrick','kick'].includes(skill)&&!wall&&!onRail)return retry;
 switch(skill){
  case 'master':{
   const id=amountOf(step);
   if(inPose(p,id))return air?'Land on both skates':'Hold the line';
   if(id>=47&&!wall)return stalled?retry:p[R.speed]<8?push+'   Build up speed':push+' + '+jump+'   Jump onto the wall';
   if(id>=43&&id<47&&!onRail)return stalled?retry:plant();
   return commandFor(id,device,layout);
  }
  case 'speed':return amountOf(step)>75?(touch?'Hold Boost':key('boost')+'   Hold Boost'):push+'   Push straight ahead';
  case 'jump':return touch?'Tap Jump':jump+'   Jump';
  case 'double':return jump+(air?'   Jump again':'   Tap twice');
  case 'grab':return grab+'   Tuck your skates';
  case 'spin':return touch?'Tap Spin':key('spin')+'   Spin';
  case 'flip':return touch?'Tap Flip':key('flip')+'   Flip';
  case 'special':return touch?'Tap Pro':key('special')+'   Special';
  case 'land':return air?'Let the move finish before landing':jump+'   Jump and land cleanly';
  case 'rail':return onRail?'Keep your balance near center':plant();
  case 'grindTrick':return onRail?grab+'   Trick on the rail':plant();
  case 'pop':return onRail?jump+'   Pop off the rail':plant();
  case 'transfer':return onRail?jump+'   Pop off':push+' + '+key('grind')+'   Catch the next rail';
  case 'manual':return key('manual')+'   Hold while rolling';
  case 'slide':return key('slide')+'   Hold while moving';
  case 'switchback':return brake+' + '+key('slide')+'   Tap together';
  case 'wall':return wall?'Stay on the wall':push+' + '+jump+'   Jump along the wall';
  case 'kick':return wall?jump+'   Kick away':jump+'   Jump onto the wall';
  case 'wallTrick':return wall?grab+'   Trick on the wall':jump+'   Jump onto the wall';
  case 'boost':return p[R.flow]>1?key('boost')+'   Hold to boost':grab+'   Refill Flow';
  case 'chain':return grab+'   Link with '+key('manual');
  case 'flow':return grab+'   Mix with '+key('spin')+'   Charge Flow';
  case 'bank':return p[R.chain]>0?'Release tricks and coast to bank':grab+'   Land and coast';
  case 'air':return jump+'   Jump twice for height';
 }
}
