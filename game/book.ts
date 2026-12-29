import {pace,beaten,nextRace} from './pacer';
import {challenge,nextRelay,relays} from '../worlds/relays';
import {drills,lessons,nextLesson} from '../worlds/lessons';
import {moves,type Move,type Layout} from './layout';
import {offlinePanel} from './offline';
import {bindings,Button,glyph,type Binding} from './bindings';
import {padDiagram} from './controller';
import {crew,districts,tracks} from '../website/lib/catalog';
import {campaign,sideEvents,races,modes,advice,objective,type Activity} from '../worlds/courses';
import {suggestion} from '../worlds/approach';
import {chapters} from '../worlds/story';
import {tricks,number} from './tricks';
import {type Profile,countOptions,closet,options,requirement,type Settings} from './save';
import {escapeHtml as esc,label,time,shortTime} from './share';
import type {Result} from './mission';
import {icon,portrait} from './hud';
import type {Radio} from './audio';
import {asset} from './kernel';
import {effects} from './effects';

export const siteRoot=()=>new URL('../',import.meta.url).href;
export const b=(action:string,title:string,style='')=>`<button class="${style}" data-act="${action}">${title}</button>`;
export function select(title:string,names:readonly string[],index:number,action:string){
 return `<label class="pref">${title}<select data-select="${action}" aria-label="${title}">${names.map((name,i)=>`<option value="${i}" ${index===i?'selected':''}>${esc(name)}</option>`).join('')}</select></label>`;
}
export function heads(title:string,sub:string){
 return `<div class="head-row"><h2>${title}</h2><p>${sub}</p></div>`;
}
function report(result:Result){
 const d=result.detail;
 const meters=(v:number)=>v.toFixed(1)+' m';
 const rows=[
  ['Distance',meters(d.distance)],['Top speed',Math.round(d.speed)+' km/h'],['Air time',d.air.toFixed(2)+' s'],
  ['Jumps',d.jumps],['Landings',d.landings],['Bails',d.falls],
  ['Grinding',meters(d.grind)],['Manuals',meters(d.manual)],['Wall rides',meters(d.wall)],
  ['Boost',meters(d.boost)],['Air tricks',d.tricks],['Distinct moves',d.styles]
 ];
 const splits=result.splits.map((s,i)=>{
  const last=result.previous[i],delta=s-last;
  const split=Number.isFinite(last)?(delta<0?'−':'+')+Math.abs(delta).toFixed(2)+' s':'—';
  return '<tr><td>'+label(i+1)+'</td><td>'+time(s)+'</td><td class="'+(delta<0?'gain':'')+'">'+split+'</td></tr>';
 }).join('');
 return '<details class="breakdown"><summary>Run breakdown'+(splits?' & gate times':'')+'</summary><dl>'+
  rows.map(([key,n])=>'<div><dt>'+key+'</dt><dd>'+n+'</dd></div>').join('')+
  '</dl>'+(splits?'<table><thead><tr><th>Gate</th><th>Time</th><th>vs '+(result.opponent?'guest':result.pacer?crew[result.pacer.skater].nick:'best')+'</th></tr></thead><tbody>'+splits+'</tbody></table>':'')+'</details>';
}
function stationList(a:Activity,signals?:boolean[]){
 if(!a.stations)return '';
 const live=signals?signals.filter(Boolean).length+' of '+a.stations.length+' signals':'Station guide';
 return `<details class="breakdown relay-stops"><summary>${live}   /   ${a.gates.length} gates</summary>
 <ol>${a.stations.map((s,i)=>{
  const done=signals?.[i];
  return `<li><span>${done===undefined?'Gate '+s.end:done?'★ Live':'Missed'}</span>
   <div><b>${esc(s.name)}</b><small>${crew[s.host].nick}   /   ${districts[s.zone].name}</small></div>
   <strong class="${done?'gain':''}">${challenge(s)}</strong></li>`;
 }).join('')}</ol></details>`;
}
export function dialogue(a:Activity,player:Profile,result?:Result){
 const visitor=result?.opponent;
 const data=player.data,character=crew[visitor?.skater??a.speaker];
 const old=data.records[a.id],finish=!!result,win=result?.win,free=a.index<0,fest=a.index===51&&win;
 const infinite=a.kind===11,rival=!visitor&&a.rival!==undefined;
 const target=rival?pace(a):0;
 const ahead=win&&rival&&result!.elapsed<=target;
 const times=rival&&win?result!.elapsed===target?'Dead heat':Math.abs(result!.elapsed-target).toFixed(2)+' s '+(ahead?'ahead':'behind'):'';
 const challengeLabel=win?(ahead?'★ ':'')+times+'   /   '+character.nick:'Crew race   /   '+character.nick;
 const note='Match '+character.nick+'’s '+time(target)+' for a star. Finish within the event clock to set a record.';
 const raceReply=ahead?a.ending:'You got the line! Try the pink ghost again, or chase your own best in blue.';
 const seconds=a.seconds*([1.55,1,.8][player.settings.difficulty]||1);
 const tip=suggestion(a.zone,a.gates[0]?.[4])?.note??(a.kind===4?'Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.':advice[a.kind]);
 const draw=visitor&&win&&visitor.clip.duration===result!.elapsed;
 const labelText=rival?challengeLabel:visitor?(draw?'Dead heat':win?'Ghost beaten':'Guest race')+'  /  '+character.nick:a.drill?'Stamped   /   '+data.stamps.length+' of 40':a.steps?(finish?'Lesson complete':character.nick+'   /   Crew lesson'):finish?win?(fest?'Festival live!':result.personal?'Personal best':infinite?'Line banked':'Delivered'):'Try another line':(a.stations?'Prism FM   /   Radio relay':free?'Local event':a.chapter===7?'Finale':'Chapter '+(a.chapter+1)+' / '+chapters[a.chapter][0]);
 return `<article class="conversation" style="--d:${districts[a.zone].color}">
  <div class="caller"><img src="${portrait(visitor?.skater??a.speaker)}" alt=""><b>${character.name}</b></div>
  <div class="call">
   <span class="eyebrow">${labelText}</span>
   <h2>${esc(a.title)}</h2>
   <p class="talk">${visitor?`Guest time   ${time(visitor.clip.duration)}   /   ${draw?'You crossed on the same tick.':win?'You finished '+(visitor.clip.duration-result!.elapsed).toFixed(2)+' s ahead.':esc(result!.why)+'. Retry to follow the same ghost.'}`:win?esc(rival?raceReply:a.ending):finish?esc(result!.why)+'. '+esc(tip):esc(a.line)}</p>
   ${finish?`<div class="results">${[['Time',time(result!.elapsed)],['Score',number(result!.score)],['Chain',String(result!.chain)],['Rep','+'+result!.rep]].map(([name,n])=>`<div>${name}<strong>${n}</strong></div>`).join('')}</div>`:
   `<div class="ticket"><b>${districts[a.zone].name}  /  ${modes[a.kind]}  /  ${infinite||a.steps?'No time limit':shortTime(seconds)}</b>
   <strong>${objective(a)}</strong>${rival?'<p>'+note+'</p>':a.line===tip?'':'<p>'+tip+'</p>'}</div>`}
   ${a.steps&&!finish?select('Lesson speed',['Full','75%','50%'],player.settings.lessonSpeed,'set-lessonSpeed'):''}
   ${stationList(a,result?.signals)}
   ${finish?report(result!):''}
   ${old?`<p class="pb">Best  •  ${infinite?old.chain+' moves   /   ':''}${time(old.time)}   /   ${number(old.score)} pts   /   ${a.stations?(old.signals??0)+' signals   /   ':''}${crew[old.skater]?.nick||'Local'}</p>`:''}
   <div class="row actions-call">
   ${!visitor&&finish&&win&&!free&&campaign[player.stage]?b('next','Next call →','main-action'):''}
   ${ahead?b('nextrace',nextRace(a,player)?'Next race →':'All crew races','main-action'):''}
   ${a.stations&&win&&!visitor?b('nextrelay',nextRelay(a)?'Next relay →':'All relays','main-action'):''}
   ${finish&&a.drill?b('trickbook','Trick book →','main-action'):finish&&a.steps?b('advance',nextLesson(a)?'Next lesson →':'All lessons','main-action'):''}
   ${b('start',visitor?'Retry ghost':rival?'Race '+character.nick+' ↗':finish?'Retry':a.steps?'Start lesson ↗':'Start ride ↗',!win||free&&!a.steps&&!a.stations&&!ahead||visitor?'main-action':'soft')}
   ${!visitor&&old&&a.gates.length?b('ghost',rival?'Race my ghost':'Race ghost'):''}
   ${visitor?b('tab-Routes','Ghost races'):old&&a.gates.length&&old.splits?.length?b('saveghost','Save best ghost'):''}
   ${rival&&(!ahead||nextRace(a,player))?b('races','Crew races'):''}
   ${a.stations&&!visitor&&(!win||nextRelay(a))?b('relays','Radio relays'):''}
   ${b('resume',finish?'Free roam':'Back to city')}</div>
   <p class="race-info" role="status"></p>
  </div></article>`;
}

export function instructions(layout:Layout){
 const action=(id:Binding,what?:string,t?:string)=>{
  const b=bindings[id];
  const name=moves.includes(id as Move)?layout.keys(id as Move):b.label;
  return [what??b.title,name,glyph(layout.pad(id)),t??b.touch];
 };
 const controlsList=[
  ['Push / brake',layout.key('push')+' / '+layout.key('brake'),glyph(Button.LS)+' ↑ ↓','Stick ↑ ↓'],
  ['Carve & balance',layout.key('left')+' / '+layout.key('right'),glyph(Button.LS)+' ← →','Stick ← →'],
  ['Look around','Right drag',glyph(Button.RS),'Swipe'],
  ['Camera distance','Scroll',glyph(Button.View)+' + '+glyph(Button.RS)+' ↕','Pinch'],
  action('jump','Jump twice / kick off'),
  action('boost','Boost with Flow'),action('slide','Drift / slide'),action('manual','Manual'),
  ['Quick 180',layout.key('brake')+' + '+layout.key('slide'),glyph(Button.LS)+' ↓ + '+glyph(layout.pad('slide')),'Stick ↓ + Slide'],
  action('grind','Grind assist'),action('grab'),action('spin'),
  action('flip'),action('special'),
  action('reset','Retry / respawn','↻'),action('remix','Paint / studio'),
  ['Practice mark','P',glyph(Button.View)+' + '+glyph(Button.Y),'Hold ↻'],
  action('map'),action('story','Story call'),action('gate','Drop a gate'),
  ['Change track','[ / ]',glyph(Button.Left)+glyph(Button.Right),'Settings'],
  action('pause')
 ];
 const rows=controlsList.map(r=>`<tr>${r.map(c=>'<td>'+c+'</td>').join('')}</tr>`).join('');
 const dirs=['Neutral','←','→','↑','↓','↖','↗','↙ or ↘'];
 return heads('Field guide','Your momentum carries through jumps, transfers and wall kicks.')+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${rows}</tbody></table>
 ${b('remap','Remap controls ↗','remap-link')} ${b('lessons','Crew lessons ↗','remap-link')}
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <p>For smaller steering taps, choose Fine control under Settings → Keyboard turns. Instant gives a key its full turn rate from the first tick. All three settings use the same trick directions.</p>
 <p>To hold a line, push the stick straight up. Settings → Straight pushes allows 3° of thumb movement on a controller or 6° on touch in Auto. Choose Off for direct steering.</p>
 <p>Press F8 on the street for continuous mouse steering. Hold left to skate, middle click to jump and hold right to look around. F8 releases the pointer. Escape pauses.</p>
 ${mouseButton()}
 <h3>Touch</h3>${b('touchgrid','Touch layout ↗','remap-link')}<p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Pinch with two fingers to zoom. Turn on Floating joystick to start from a lower corner and drag to steer. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${padDiagram(layout)}
 ${b('sticks','Test sticks ↗','remap-link')}
 <p>Use ${glyph(layout.pad('grind'))} for extra rail assist and ${glyph(layout.pad('reset'))} to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Practice marks</h3><p>Mark an approach in free roam, then use Reset to retry at the same speed. The Ride menu can move or clear your mark. Starting a job, recording a route or traveling clears it.</p>
 <h3>Trick book</h3>${b('trickbook','Watch & practice ↗','remap-link')}<p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${dirs.map((s,i)=>`<tr><td>${s}</td>${[1,9,17,25].map(j=>'<td>'+tricks[j+i]+'</td>').join('')}</tr>`).join('')}
 ${['Rail','Wall'].map((s,i)=>`<tr><td>${s}</td>${[0,1,2,3].map(j=>'<td>'+tricks[43+i*4+j]+'</td>').join('')}</tr>`).join('')}</tbody></table>
 <h3>Rail brakes</h3><p>Coast to stay on the rail. Pull back to slow down and step off. You can still jump just as the skates leave the rail. Hold Grind to request a catch while braking.</p>
 <h3>Photo replay</h3><p>Open Ride → Photo mode after a trick, then choose Replay. Use T or click the left stick. Drag the timeline or steer left and right. Space or A starts playback. Try C or click the right stick for another angle. The ride stays paused.</p>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`;
}

export function collection(player:Profile){
 const d=player.data;
 const unlocked=closet.reduce((n,[key])=>n+options(key).filter((_,i)=>requirement(key,i)<=player.rep).length,0);
 const stats=[['Story calls',player.stage+' / 52'],['Side events',sideEvents.filter(a=>d.records[a.id]).length+' / 105'],['Lessons',lessons.filter(a=>d.records[a.id]).length+' / 12'],
  ['Trick stamps',d.stamps.length+' / 40'],['Chips',d.chips.length+' / 126'],['Secret pressings',player.secrets+' / 21'],['Remix walls',Object.keys(d.murals).length+' / 21'],['Gear',unlocked+' / '+countOptions],
  ['Distance',(d.far/1000).toFixed(2)+' km'],['Time',Math.floor(d.minutes)+' min'],['Best chain',number(d.best)],['Points banked',number(d.total)]];
 const badges=[
  ['Digging crates',d.chips.length>=1,'Collect a vinyl chip'],
  ['Night Shift',player.stage>0,'Finish the first story call'],
  ['Photo finish',races.every(a=>beaten(a,d.records[a.id]?.time)),'Match or beat all twelve crew race times'],
  ['Class photo',lessons.every(a=>d.records[a.id]),'Finish all twelve crew lessons'],
  ['Bay to bay',relays.every(a=>d.records[a.id]),'Finish all eight radio relays'],
  ['No dead air',relays.every(a=>d.records[a.id]?.signals===a.stations!.length),'Catch every signal on each relay'],
  ['Full set',d.stamps.length===40,'Stamp all 40 tricks'],
  ['Route planner',d.courses.length>0,'Publish a line to your route book'],
  ['House painter',Object.keys(d.murals).length>=3,'Light three walls'],
  ['Wide awake',new Set(d.visits).size===7,'Skate all seven districts'],
  ['All city',player.lights.every(x=>x===7),'Light every wall'],
  ['Selector',player.secrets===21,'Find all secret pressings'],
  ['Headliner',d.story,'Throw the festival'],
 ];
 const recent=Object.keys(d.records).reverse().map(id=>{
  const r=d.records[id],a=campaign.find(v=>v.id===id)||sideEvents.find(v=>v.id===id)||relays.find(v=>v.id===id)||lessons.find(v=>v.id===id)||drills.find(v=>v.id===id);
  const name=id.startsWith('endless-')?'∞ '+districts[+id.slice(8)].name+' • '+number(r.chain)+' moves':a?esc(a.title):'Custom line';
  return `<tr><td>${name}</td><td>${crew[r.skater]?.nick||'Local'}</td><td>${time(r.time)}</td><td>${number(r.score)}</td></tr>`
 }).join('');
 return heads('Your record',player.rep+' rep   /   '+(player.available?'Saved on this device':'Session only'))+`
 <div class="totals">${stats.map(([name,v])=>`<div><span>${name}</span><b>${v}</b></div>`).join('')}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${badges.map(([name,won,how])=>`<div class="${won?'won':''}"><b>${won?'★':'☆'} ${name}</b><span>${how}</span></div>`).join('')}</div></div>
 <div><h3>Personal bests</h3>${recent?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${recent}</tbody></table>`:'<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>'}</div></div>`;
}
function mouseButton(){
 return typeof HTMLCanvasElement!=='undefined'&&typeof HTMLCanvasElement.prototype.requestPointerLock==='function'&&matchMedia('(any-pointer:fine)').matches?
  b('mouselock','Ride with mouse steering   /   F8','remap-link'):'';
}
export const slider=(s:Settings,name:string,k:keyof Settings,min:number,max:number,step=1)=>`<label class="pref">${name}<span><input aria-label="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${s[k]}" data-set="${k}"><b>${s[k]}</b></span></label>`;
export function settings(player:Profile,radio:Radio,gpu:string){
 const s=player.settings;
 const range=(name:string,k:keyof Settings,min:number,max:number,step=1)=>slider(s,name,k,min,max,step);
 const check=(name:string,k:keyof Settings)=>`<label class="pref">${name}<input aria-label="${name}" type="checkbox" ${s[k]?'checked':''} data-set="${k}"></label>`;
 const choice=(name:string,k:keyof Settings,values:string[])=>select(name,values,Number(s[k]),'set-'+k);
 const t=tracks[radio.index];
 return heads('Settings',gpu+'   /   Saved on this device')+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${choice('Difficulty','difficulty',['Easy','Arcade','Expert'])}
 ${choice('Rail assist','assist',['Manual only','Standard','Wide'])}
 ${check('Automatic balance','autoBalance')}
 ${check('Control hints','hints')}
 ${b('touchgrid','Touch layout ↗','remap-link')}
 ${check('Touch controls','touch')}
 ${check('Touch auto-push','autoPush')}
 ${check('Floating joystick','floating')}
 ${check('Right-hand joystick','stickRight')}
 ${range('Touch size (%)','touchScale',85,115,5)}
 ${range('Touch opacity (%)','touchOpacity',35,100,5)}
 ${range('Steering response','steering',.4,1.6,.05)}
 ${choice('Keyboard turns','keyCurve',['Progressive','Instant','Fine control'])}
 ${choice('Straight pushes','straight',['Auto','Off','3°','6°','9°'])}
 ${range('Camera sensitivity','sensitivity',.3,2.5,.1)}
 ${range('Steering dead zone (%)','deadzone',4,38)}
 ${range('Camera dead zone (%)','viewDeadzone',4,38)}
 ${check('Controller vibration','vibration')}
 ${check('Invert camera tilt','invert')}
 ${b('remap','Remap controls ↗','remap-link')} ${b('sticks','Test sticks ↗','remap-link')}
 ${mouseButton()}
 <h3>Display</h3>
 ${choice('Detail','quality',['Auto','Low','Medium','High','Ultra'])}
 ${select('Renderer',['Auto','WebGPU','WebGL 2'],['auto','webgpu','webgl'].indexOf(s.renderer),'renderer')}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${b('reload','Save & reload')}</div>
 ${check('Edge smoothing (Medium and up)','smoothing')}
 ${choice('Frame limit','cap',['Off','30 FPS','60 FPS','120 FPS'])}
 ${range('Field of view','fov',52,92)}
 ${choice('Sky','weather',['Live','Sun','Night','Rain'])}
 ${range('Exposure','exposure',52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${effects.map((effect,i)=>`<label class="pref">${effect}<input type="checkbox" data-fx="${i}" ${(s.effects&(1<<i))?'checked':''}></label>`).join('')}</details></div>
 <div><h3>Accessibility</h3>
 ${check('Reduce motion','reduced')}
 ${check('High contrast HUD','contrast')}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3>${radio.fault?`<p class="silent">Sound is unavailable. ${window.afterglowBlood?'Check the GStreamer autoaudiosink plug-in and AC_NO_AUDIO, then restart.':'This browser could not start Web Audio. You can keep skating.'}</p>`:`<div class="radio-sheet">
 <img src="${asset('../art/'+t.art)}" alt=""><div><b>${t.title}</b><p>${t.genre}</p>
 <div class="row">${b('previous',icon('back'))}${b('mute',icon(radio.muted?'mute':'sound'))}${b('skip',icon('next'))}${b('auto','Auto DJ')}</div></div></div>
 ${range('Music','volume',0,100)}${range('Sound effects','fx',0,100)}
 ${select('Track',tracks.map(x=>x.title),radio.index,'radio')}`}
 <h3>Tools</h3><div class="row">${b('fullscreen','Fullscreen')}${b('profiler','Telemetry')}${b('backup','Export save')}${b('restore','Import save')}${b('defaults','Defaults')}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Save ghost files separately in Routes.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${b('restoreCancel','Keep current save')}${b('restoreApply','Replace & reload')}</div></div>
 <p id="setting-note" aria-live="polite"></p>${offlinePanel()}</div>
 </div>`;
}
