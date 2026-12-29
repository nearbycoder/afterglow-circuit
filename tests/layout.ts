import assert from 'node:assert/strict';
import {Button,bindings,controls,padBits,padCommand} from '../game/bindings';
import {swapTouch} from '../game/touch-grid';
import {Layout,touchSlots,layoutDefaults,moveName,moves,steer,tricks,validLayout} from '../game/layout';
import {emptySave,readSave} from '../game/save';

const base=new Layout();
assert.ok(validLayout(base.data));
let changes=0;
for(const target of moves){
 for(const key of [...base.data.keys,'KeyZ','Digit1','ShiftRight','Slash','Numpad5']){
  const next=base.assign(target,key);
  assert.ok(validLayout(next),target+' '+key);
  const layout=new Layout(next);
  assert.equal(layout.code(key),base.data.keys[moves.indexOf(target)]);
  for(const [i,other] of layout.data.keys.entries())assert.equal(layout.code(other),base.data.keys[i],moveName(moves[i]));
  for(const arrow of ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'])assert.equal(layout.code(arrow),arrow);
  changes++;
 }
}
for(const target of tricks)for(const pad of base.data.pad){
 const changed=base.assign(target,pad);
 assert.ok(validLayout(changed));
 const layout=new Layout(changed);
 assert.equal(layout.pad(target),pad);
 assert.equal(layout.buttons[pad],bindings[target].pad);
 if(target!=='reset')assert.equal(padBits[layout.buttons[pad]],controls[bindings[target].key]);
 else assert.equal(padCommand[layout.buttons[pad]],'KeyR');
 for(const command of [Button.View,Button.Menu,Button.Up,Button.Right,Button.Left,Button.Down])assert.equal(layout.buttons[command],command);
 changes++;
}
for(const invalid of ['Escape','Enter','Tab','KeyH','KeyO','ArrowDown','F3','<svg>',-1,Button.Menu,Button.View,55]){
 assert.equal(base.assign('jump',invalid as Button),undefined);
}
assert.equal(base.assign('left',Button.A),undefined);
const profile=emptySave();
const custom=new Layout(base.assign('jump','KeyJ'));
profile.layout=custom.assign('reset',Button.A)!;
assert.equal(custom.key('grab'),'Space');
assert.equal(custom.code('Space'),'KeyJ');
assert.equal(custom.code('KeyZ'),'KeyJ');
assert.deepEqual(readSave(JSON.stringify(profile),true).layout,profile.layout);
assert.deepEqual(readSave(JSON.stringify({...profile,layout:undefined}),true).layout,layoutDefaults());
for(const [from,a] of touchSlots.entries())for(const [to,b] of touchSlots.entries()){
 const touch=swapTouch(touchSlots,from,to);
 assert.equal(touch[to],a);assert.equal(touch[from],b);
 const layout={...profile.layout,touch};
 assert.ok(validLayout(layout));
 assert.deepEqual(readSave(JSON.stringify({...profile,layout}),true).layout,layout);
 assert.deepEqual(swapTouch(touch,to,from),touchSlots);
 assert.deepEqual(new Layout(layout).assign('jump','KeyZ')!.touch,touch);
 assert.deepEqual(new Layout(layout).assign('spin',Button.A)!.touch,touch);
}
for(const layout of [undefined,null,{},5,{...profile.layout,touch:[]},{...profile.layout,touch:touchSlots.map(()=>'jump')},
 {...profile.layout,touch:['other',...touchSlots.slice(1)]},{...profile.layout,keys:[]},{...profile.layout,pad:[0,0]},
 {...profile.layout,keys:profile.layout.keys.map(()=>'KeyD')},{...profile.layout,pad:profile.layout.pad.map(()=>Button.Menu)}]){
 if(layout===undefined)continue;
 const raw=JSON.stringify({...profile,layout});
 assert.throws(()=>readSave(raw,true));
 assert.deepEqual(readSave(raw).layout,layoutDefaults());
}
console.log(changes+' key and pad assignments, 81 touch swaps, aliases, reserved commands and save compatibility');
