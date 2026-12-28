import {Action} from './bindings';

// An input may start and end between display frames. Keep the axes that
// selected the move with its edge, including during a frame-rate change.
type Press={bits:number,gas:number,turn:number};
const tricks=Action.Grab|Action.Spin|Action.Flip|Action.Special;
export class IntentQueue {
 private edges:Press[]=[];
 get first(){return this.edges[0] as Press|undefined}
 get pressed(){return this.first?.bits??0}
 push(bits:number,gas:number,turn:number){
  if(!bits)return;
  const last=this.edges.at(-1);
  if(!last||last.bits&bits||(last.bits&tricks&&bits&tricks)){
   if(this.edges.length<6)this.edges.push({bits,gas,turn});
   return;
  }
  // Jump and a trick can share a tick. A trick's direction is chosen when
  // it was pressed. A later jump release must not turn a side flip neutral.
  if(bits&(tricks|Action.Slide)){
   if(!(last.bits&Action.Slide&&last.gas<-.62))last.gas=gas;
   last.turn=turn;
  }
  last.bits|=bits;
 }
 brake(gas:number,turn:number){
  if(gas>=-.62)return;
  const last=this.edges.at(-1);
  if(last&&last.bits&Action.Slide&&last.gas>=-.62){last.gas=gas;last.turn=turn}
 }
 consume(){if(this.edges.length)this.edges.shift()}
 clear(){this.edges.length=0}
}
