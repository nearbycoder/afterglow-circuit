import {pace,beaten} from './pacer';
import {relays} from '../worlds/relays';
import {lessons} from '../worlds/lessons';
import {promptFor} from './bindings';
import {crew,districts} from '../website/lib/catalog';
import {campaign,sideEvents,races,customEvent,modes,walls,objective} from '../worlds/courses';
import {chapters} from '../worlds/story';
import {b,select,heads,siteRoot} from './book';
import {icon,portrait,type HUD} from './hud';
import {escapeHtml as esc,label,time} from './share';
import {type Profile,closet,options,requirement,color,hex,type Slot} from './save';

export function ride(hud:HUD,here:number){
 const run=hud.hints.run,player=run.player,job=run.event,stage=player.stage,next=campaign[stage];
 const caller=job||next||sideEvents[here*15];
 const mark=hud.hints.practice;
 const d=districts[here];
 return heads('On hold',d.name+'   /   '+d.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${d.color}"><img src="${portrait(player.active)}" alt=""><b>${crew[player.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${job?'In progress':next?'Next story call   /   '+label(stage+1):'Afterparty  /  Local event'}</span>
  <h2>${esc(caller.title)}</h2><p>${districts[caller.zone].name}   •   ${objective(caller)}</p>
  <div class="row">${b('resume','Resume ↗','main-action')}${job?b('restart','Retry')+b('quit','Leave event'):b(next?'next':'local','View call')}${!job&&!hud.hints.tracing?b('endless','Endless Flow'):''}</div>
  ${job?.steps?select('Lesson speed',['Full','75%','50%'],player.settings.lessonSpeed,'set-lessonSpeed'):''}
  <div class="ride-tip"><h3>${run.guide?'Suggested approach':'Locals say'}</h3><p>${run.guide?.note??d.guide}</p></div>
  ${!job&&!hud.hints.tracing?'<div class="row practice">'+b('lessons','Crew lessons')+b('trickbook','Trick book')+b('mark',mark?'Move practice mark':'Set practice mark')+(mark?b('reset','Retry line')+b('unmark','Clear mark'):'')+'</div>':''}
  <div class="row">${b('help','Controls')}${mark?'':b('reset','Respawn')}${b('photo','Photo mode')}${b('fullscreen','Fullscreen')}<a class="btn" href="${siteRoot()}">Exit to site ↗</a></div>
  </div></div>`;
}
export function cityPage(hud:HUD,id:number){
 const zone=districts[id],p=hud.hints.run.player,lights=p.lights[id];
 return heads(zone.name,zone.local+'   /   '+zone.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>▲ You</span><span>◆ Remix</span><span>• Vinyl</span><span>● Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(i=>i<0?'<div></div>':`<button style="--d:${districts[i].color}" data-act="zone-${i}" aria-pressed="${i===id}">${districts[i].name}</button>`).join('')}</div>
  <p>${zone.bio}</p><p class="map-progress">${p.data.chips.filter(n=>Math.floor(n/18)===id).length}/18 chips   •   ${sideEvents.filter(n=>n.zone===id&&p.data.records[n.id]).length}/15 local events</p>
  <div class="row">${b('warp',hud.hints.run.event?'Leave job & travel ↗':'Fast travel ↗','main-action')}${id===2?b('pier','Breakwater ↗'):''}${b('local','Local events')}</div>
  <h3>Pin a Remix wall</h3><div class="row">${walls[id].map((w,i)=>b('pin-'+i,(lights&(1<<i)?'★ ':'')+['Street','West','East'][i]+(w[1]>(id===6?16:1)?' ↑':''))).join('')}</div>
  <p>Tap the map to place a waypoint. A job’s gates take priority while you ride.</p></div></div>`
}
export function jobs(player:Profile,zone:number,chap:number,category:'story'|'side'|'lessons'|'relays'|'races'){
 const side=category==='side',coach=category==='lessons',tour=category==='relays',matches=category==='races';
 const list=matches?races:tour?relays:coach?lessons:side?sideEvents.filter(a=>a.zone===zone):campaign.filter(a=>a.chapter===chap);
 const progress=matches?races.filter(a=>beaten(a,player.data.records[a.id]?.time)).length+' / '+races.length+' crew times matched or beaten   •   7 sprints, 5 circuits':tour?relays.filter(a=>player.data.records[a.id]).length+' / '+relays.length+' relays   •   '+
  relays.reduce((sum,a)=>sum+(player.data.records[a.id]?.signals??0),0)+' / '+relays.reduce((sum,a)=>sum+a.stations!.length,0)+' signals':coach?lessons.filter(a=>player.data.records[a.id]).length+' / 12 lessons   •   Any rider, any order':
  label(player.stage)+' / 52 story calls   •   '+sideEvents.filter(a=>player.data.records[a.id]).length+' / 105 local events';
 return heads(matches?'Crew races':tour?'Prism FM':coach?'Crew lessons':'Dispatch',progress)+
 `<div class="row shelf">${b('story','Story',category==='story'?'on':'')}${b('side','Local events',side?'on':'')}${b('lessons','Lessons',coach?'on':'')}${b('relays','Radio relays',tour?'on':'')}${b('races','Crew races',matches?'on':'')}
 ${tour||matches?'':coach?select('Lesson speed',['Full','75%','50%'],player.settings.lessonSpeed,'set-lessonSpeed'):side?select('District',districts.map(d=>d.name),zone,'events'):select('Chapter',[...chapters.map(([name],i)=>(i+1)+'   '+name),'8   The festival'],chap,'chapter')}</div>
 <div class="jobs">${list.map(a=>{
  const old=player.data.records[a.id];
  if(matches){
   const name=crew[a.rival!].nick;
   return `<button data-act="job-${a.id}">
   <img src="${portrait(a.rival!)}" alt=""><span><small>${a.kind===5?'Sprint':'Circuit'}   /   ${districts[a.zone].name}</small><strong>Vs ${name}</strong></span>
   <span class="description">${esc(a.title)}   /   ${a.gates.length} gates</span>
   <b>${beaten(a,old?.time)?'★ ':''}${time(pace(a))}${old?'<br>You '+time(old.time):''}</b></button>`;
  }
  return `<button data-act="job-${a.id}" ${!side&&a.index>player.stage?'disabled':''}>
   <img src="${portrait(a.speaker)}" alt=""><span><small>${a.rival!==undefined?'Vs '+crew[a.rival].nick:coach?crew[a.speaker].nick:modes[a.kind]}   /   ${districts[a.zone].name}</small><strong>${esc(a.title)}</strong></span>
   <span class="description">${objective(a)}</span><b>${old?'★ '+time(old.time)+(a.stations?'<br>'+(old.signals??0)+'/'+a.stations.length+' signals':''):!side&&a.index>player.stage?'Locked':'Open ↗'}</b></button>`
 }).join('')}</div>`;
}
export function gear(player:Profile,index:number,view:number){
 const who=player.active,c=crew[who],slot=closet[index][0],on=player.data.outfits[who]?.[slot];
 const stats=['Push','Turn','Lift','Glide','Style','Balance'];
 return `<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${icon('left')}</button>
   ${['Full','Face','Fit','Skates'].map((name,i)=>`<button data-act="focus-${i}" aria-pressed="${i===view}">${name}</button>`).join('')}
   <button data-act="right" aria-label="Rotate right">${icon('right')}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${c.name}</h2><span>${c.role}   /   ${player.rep} rep</span></div>
   <p>“${c.line}”</p>
   <div class="faces">${crew.map((a,i)=>`<button data-act="skater-${i}" aria-pressed="${who===i}" aria-label="${a.name}" title="${a.name}"><img src="${portrait(i)}" alt=""></button>`).join('')}</div>
   <div class="abilities">${c.stats.map((v,i)=>`<div>${stats[i]}<i style="--p:${(v-.8)*180}%"></i></div>`).join('')}</div>
   ${select('Customize',closet.map(k=>k[1]),index,'slot')}
   <div class="gear-picks">${options(slot).map((name,i)=>{
    const n=color(slot,i),cost=requirement(slot,i);
    return `<button title="${name}${cost>player.rep?' • '+cost+' rep':''}" aria-label="${name}" data-act="wear-${i}" aria-pressed="${i===on}" ${cost>player.rep?'disabled':''} style="${n?'background:'+hex(n):''}">${n?'':name}${cost>player.rep?'<span>'+cost+'</span>':''}</button>`;
   }).join('')}</div>
   <p>${on===undefined?'Original':options(slot)[on]}   •   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${b('resume','Skate ↗','main-action')}${b('factory','Original fit')}${b('patch','My print')}${b('trickbook','Trick book')}</div>
  </div></div>`;
}

export function lines(hud:HUD,exchange:string){
 const m=hud.hints,p=m.run.player;
 const creating=m.tracing&&m.draft.length;
 return heads('Route book','Record up to 41 gates and share your own challenge.')+
 `<div class="columns routes"><div><h3>${creating?'Editing line   /   '+Math.max(0,m.draft.length-1)+' gates':'Make a new line'}</h3>
 <p>Start where you’re standing. Skate to the next spot and use ${promptFor('gate',hud.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${creating?b('resume','Keep marking ↗','main-action')+b('remove','Undo gate')+b('cancel','Discard'):b('record',m.run.event?'Leave job & start marking':'Start marking ↗','main-action')}</div>
 ${creating?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${p.data.courses.length+1}"></label>
 ${select('Mode',['Circuit','Freestyle','Courier','Ghost race'],0,'kind')}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${b('store','Save line')}</div>`:''}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${b('import','Load route')}${b('copy','Copy code')}</div><output role="status"></output></div>
 <div>${creating?'':exchange}<h3>My lines</h3>${p.data.courses.map((a,i)=>{
  const event=customEvent(a);
  return `<div class="saved-line"><strong>${esc(a.name)}</strong><span>${modes[a.kind]} • ${event.gates.length} gates • ${a.seconds}s</span><div class="row">${b('run-'+i,'Ride')}${b('code-'+i,'Share')}${b('delete-'+i,'Remove')}</div></div>`
 }).reverse().join('')||'<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>'}</div></div>`;
}

