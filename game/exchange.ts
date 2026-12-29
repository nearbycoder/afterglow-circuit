import {crew,districts} from '../website/lib/catalog';
import {customEvent,type Activity,type Course} from '../worlds/courses';
import {maxRaceBytes,officialLines,readRace,writeRace,type Opponent} from './racefile';
import {escapeHtml as esc,time} from './share';
import type {Run} from './mission';
import {portrait} from './hud';
import {b} from './book';
import {aim} from './navigation';

type Entry={event:Activity,course?:Course};
function entries(run:Run){
 const {courses,records}=run.player.data;
 const all:Entry[]=[...officialLines.map(event=>({event})),...courses.map(course=>({course,event:customEvent(course)}))];
 return all.filter(({event})=>records[event.id]?.splits?.length===event.gates.length);
}

// Only a chosen file leaves this page, through the browser's Save action.
// A visiting ghost lives in this session. Keeping the course is separate.
export class Exchange {
 guest?:Opponent;
 constructor(private run:Run){}
 private get booked(){
  return this.run.player.data.courses.some(line=>customEvent(line).id===this.guest?.event.id);
 }
 panel(){
  const rows=entries(this.run),d=this.run.player.data;
  const g=this.guest;
  const guest=g?`<div class="guest-card">
   <img src="${portrait(g.skater)}" alt="">
   <div><small>${crew[g.skater].nick}  /  ${districts[g.event.zone].name}</small>
    <strong>${esc(g.event.title)}</strong>
    <span>${time(g.clip.duration)}  •  ${g.event.gates.length} ${g.event.gates.length===1?'gate':'gates'}</span>
   </div></div><div class="row">
   ${b('challenge','Race ghost ↗','main-action')}
   ${g.course&&!this.booked?b('keepcourse','Keep route'):''}${b('forget','Remove')}</div>`:'';
  const options=rows.map(({event})=>`<option value="${event.id}">${esc(event.title)}  /  ${time(d.records[event.id].time)}</option>`).join('');
  return `<section class="exchange">
   <h3>Ghost races</h3>
   ${guest}
   <p>Race a friend’s line from a .acghost file. Guest times stay separate from your records.</p>
   <input hidden type="file" id="race-file" accept=".acghost,application/octet-stream">
   <div class="row">${b('loadghost',g?'Open another ghost':'Open ghost file')}${b('races','Crew races')}</div>
   ${rows.length?`<label class="pref">My bests<select id="best-race" aria-label="Recorded route">${options}</select></label>
     ${b('saverace','Save ghost file')}`:'<p>Finish a route with gates to share your own ghost.</p>'}
   <p class="race-info" role="status"></p>
  </section>`;
 }
 attach(panel:HTMLElement,refresh:()=>void){
  const host=panel.querySelector<HTMLElement>('.exchange');
  if(!host)return;
  const input=host.querySelector<HTMLInputElement>('#race-file')!;
  const note=host.querySelector<HTMLElement>('.race-info')!;
  const load=async(file?:File)=>{
   if(!file)return;
   note.textContent='Checking recording…';
   try{
    if(file.size>maxRaceBytes)throw Error('Too large');
    const guest=readRace(await file.arrayBuffer());
    if(!host.isConnected)return;
    if(guest.event.index>this.run.player.stage){
     note.textContent='Unlock story call '+(guest.event.index+1)+' before racing this ghost.';return;
    }
    this.guest=guest;refresh();
    aim(panel.querySelector('[data-act=challenge]'));
   }catch{note.textContent='Can’t open that ghost. Select a complete .acghost file from this game.'}
  };
  input.onchange=()=>{const f=input.files?.[0];input.value='';void load(f)};
  host.ondragover=e=>{e.preventDefault();host.classList.add('drop')};
  host.ondragleave=()=>host.classList.remove('drop');
  host.ondrop=e=>{e.preventDefault();host.classList.remove('drop');void load(e.dataTransfer?.files[0])};
 }
 keep(panel:HTMLElement,refresh:()=>void){
  const g=this.guest,profile=this.run.player;
  if(!g?.course||this.booked)return;
  const d=profile.data;
  if(d.courses.length>=16){
   panel.querySelector('.race-info')!.textContent='Your route book is full. Remove a line to keep this one.';return;
  }
  d.courses.push(g.course);profile.save();refresh();
  aim(panel.querySelector('[data-act=challenge]'));
 }
 async download(panel:HTMLElement,id?:string){
  const key=id??panel.querySelector<HTMLSelectElement>('#best-race')?.value;
  const item=entries(this.run).find(e=>e.event.id===key);
  const note=panel.querySelector<HTMLElement>('.race-info')!;
  note.textContent='Finding the recording…';
  try{
   if(!item)throw Error('No route');
   const {event,course}=item,record=this.run.player.data.records[event.id];
   const clip=await this.run.ghost.best(event.id,record);
   if(!note.isConnected)return;
   if(!clip)throw Error('Missing recording');
   const data=writeRace(event,record,clip,course);
   const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));
   a.href=url;a.download='prism-'+event.id+'.acghost';
   document.body.append(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),5000);
   note.textContent='Ghost ready   /   '+a.download;
  }catch{note.textContent='No full recording for that best on this device. Set a new best to record it.'}
 }
}
