var f={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87},et=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0],V={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},ut=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],D={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},va=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var ge="#19101d",tt="#120c17",pt="#fff8e9",bi="#e46726",Ea=r=>"#"+r.toString(16).padStart(6,"0"),$t=112;function Dt(){let r=document.createElement("canvas");return r.width=r.height=256,r}function yi(r,e,i){let t=e[V.person],s=e[V.expression],a=Ea(e[V.skin]),o=Ea(e[V.eyes]),n=[1,3,6,8,10].includes(t),l=t===3||t===10,c=t===2||t===5||t===11,g=c?1.12:t===0?1.04:n?.84:t===4?.89:1.01,b=s===3||s===4,h=[0,2,5].includes(s),m=s===5,u=(t===2||t===5||t===9)&&h,v=t===11||t===5||t===9,d=r.getContext("2d",{willReadFrequently:!0});d.resetTransform(),d.globalAlpha=1,d.fillStyle=a,d.fillRect(0,0,256,256);let p=(k,M=tt,G=1)=>{d.fillStyle=M,d.globalAlpha=G,d.fill(new Path2D(k)),d.globalAlpha=1};function y(k,M=ge,G=1,C=1){d.lineCap="round",d.strokeStyle=M,d.lineWidth=G,d.globalAlpha=C,d.stroke(new Path2D(k)),d.globalAlpha=1}function S(k,M,G,C=tt,R=1){d.fillStyle=C,d.globalAlpha=R,d.beginPath(),d.arc(k,M,G,0,Math.PI*2),d.fill(),d.globalAlpha=1}let A=d.createLinearGradient(0,0,0,240);A.addColorStop(0,"#7c1b2cb0"),A.addColorStop(.28,"#7c1b2c00"),A.addColorStop(.57,"#ff512316"),A.addColorStop(.94,"#76102c20"),d.fillStyle=A,d.fillRect(0,0,256,256);for(let k of[-1,1]){d.save(),d.translate(128,100),d.scale(k,1),p("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),p("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),p("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let M=d.createRadialGradient(58,30,0,58,30,36);if(M.addColorStop(0,"#ff442332"),M.addColorStop(1,"#ff591300"),d.fillStyle=M,d.fillRect(20,10,80,54),!n&&t!==7)for(let E=0;E<7;E++){let j=51+E*5,I=23-1.34*E;y(`M${j} ${I+7}l6 -8`,ge,E===0||E===6?.68:1.14,.52)}if(v)for(let E=0;E<19;E++){let j=4+(E*43+(k<0?14:32))%79,I=22+Math.sin(j*.237+E*3.2)*6+E%3*4;S(j,I,E%4===0?1.54:1,"#552017",E%2?.7:.51)}else(t===0&&k>0||t===4&&k<0)&&S(t===0?58:73,19,1.84,"#511610");let G=i===2&&k<0,C=i===1||G||i===3&&t===5,R=c?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(d.save(),d.translate(t===3?49:50,c?1:-1),d.rotate(R+(k<0&&m?-.045:0)),d.scale(t===1?1.08:t===2?1.035:.996,g),C)p("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),y("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",ge,1.5),n||p("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let E="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";p(E,pt),d.save(),d.clip(new Path2D(E));let j=-3-k*(t===1?4:t===11?3:t===7?-2:1.4),I=c?13.1:n?11.7:12.3;S(j,-.06,I,ge),S(j,.5,I-2,o),p(`M${j-9} 2q9 10 18 0q-7 16 -18 0Z`,bi,.49),S(j,-1,6.5,tt),p("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),S(j-4*k,-4,3.15,"#fff"),S(j+5*k,3.2,1.42,"#fff"),S(j-3,7,1.56,"#ffc275",.9),d.restore(),p("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),p("M-28 5L-31 11L-24 7L-16 6Z"),p("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),y("M-27 7L-21 9 M6 13Q16 11 20 8",ge,1.18),!n&&t!==4&&(p("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),p("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),p("M14 8L25 7L17 5L27 4L21 2Z")),y("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",ge,1.2,.87)}d.restore();let x=t===1?-.03:b?.182:t===0?.195:h&&!c?.13:0,L=k>0&&(m||t===1)||k<0&&t===9?7:0;d.save(),d.translate(14,(t===0?-10:-16)-L+4*x+(C?-3:0)),d.rotate(-x),d.scale(1,n?1.32:1),p(c&&h?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",ge),n&&y("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",ge,1.2),t===4&&k<0&&y("M39 -23L42 -7M45 -24L48 -7",a,3),d.restore(),d.restore()}if(d.save(),d.translate(128,100),p("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),p("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),p("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),p("M0 53L6 51L1 55L-5 52Z","#602021"),y("M2 39L5 43L1 43",pt,1.78,.94),n&&y("M12 40L18 44L16 50M-12 5L-10 18",ge,1.42,.8),(t===10||t===1)&&p(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",ge),t===6||t===10||t===1)for(let k=0;k<102;k++){let M=k*47%168-84,G=(t===6?92:t===1?102:81)-Math.abs(M)*.58+22*Math.sin(92*k)*Math.sin(92*k)+k%4*4;(Math.abs(M)>40||G>96)&&y(`M${M} ${G}l${M>0?-2:2} ${4+k%4}`,t===6?tt:k%4?"#39233b":tt,k%3?.91:1.6,k%3?.7:.52)}(t===3||t===10)&&(p("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",tt),t===10&&p("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),d.translate(0,76),d.rotate(t===1?.066:m?-.165:t===0?-.095:-.044),u?(p("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),p("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),p("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",pt),p("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),y("M-17 18Q-9 14 -3 16","#ffc9a1",2)):h||t===1&&!b?(d.scale(t===1?.82:m?.88:.94,m?.76:t===1?.44:.93),p("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),p("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),p("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",pt),p("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",pt),y("M-49 -14L-56 -8M49 -18L47 -22",ge,1.46),y("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(p("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",n?.45:.83),p("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),y("M-11 10L5 11",ge,1.4,.86)),d.restore()}function Ra(r,e){let i="";return t=>{let s=[t[V.person],t[V.expression],t[V.eyes],t[V.skin]].join("/");if(i!==s){for(let a=0;a<4;a++){let o=e[$t+a];yi(o,t,a),r.update($t+a,o)}i=s}}}var F=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],we=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],xi=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],be=xi.map(([r,e,i,t],s)=>({file:r,title:e,genre:i,bpm:t,zone:s%7,art:"record-"+s%7+".webp"}));var Pa=(r,e)=>!F.some(i=>Math.abs(r-i.x)<=144&&Math.abs(e-i.z)<=144),mt=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],ga=-1.05,hr=(1<<mt.length)-1,vt=520,gt=1024,at=64,Ge=(r,e)=>(r[48]&e)!==0;function ki(r){let e=r[32],i=r[34],t=r[36];if(Math.hypot(e+288,i-119)<93||Pa(e,i))return!0;let s=Math.min(1.5,Math.atan(r[38]*r[39])+.16);for(let a=-2;a<=2;a++){let o=t+s*a*.5;for(let n of[22,55,104])if(Pa(e+Math.sin(o)*n,i-Math.cos(o)*n))return!0}return!1}function Ca(r,e,i,t=!1){let s=e.effects;i===1&&(s&=~(vt|gt|at)),(t||!ki(r))&&(s&=~at),r[48]=s,r[49]=i,r[50]=ga,r[51]=e.exposure/100}var wi=new URL("./",import.meta.url);function ye(r){return new URL(r,wi).href}async function Ut(r){let e=await fetch(ye(r));if(!e.ok)throw Error("Could not load "+r+" ("+e.status+")");return e.arrayBuffer()}var _t=class r{e;p;look;view;pose;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(et),this.outfit.set(ut)}reserve(e){let i=this.e.blood_alloc(e,16)>>>0;if(!i)throw Error("Simulation memory exhausted");return i}get rider(){return new Float32Array(this.e.memory.buffer,this.p,et.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,ut.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){let{instance:e}=await WebAssembly.instantiate(await Ut("circuit.wasm"));return new r(e.exports)}frame(e,i,t,s,a,o,n,l){return this.e.ac_view(this.view,52,e,i,t,s,a,o,n,l),this.camera}figure(){let e=this.e.ac_pose(this.p,this.look,this.pose,384,1);return new Float32Array(this.e.memory.buffer,this.pose,e*20)}step(e,i,t=0,s=0,a=0){this.e.ac_step(this.p,this.shapes,this.count,e,i,t,s,a)}};async function Fa(r){return Li(r,await Ut("city/"+r+".bin"))}function Li(r,e){let[i,t,s,a]=new Uint32Array(e,0,4);if(i!==1413695297||t!==1||16+s*80+a*32!==e.byteLength)throw Error("Incompatible city file");return{index:r,pieces:new Float32Array(e,16,s*20),shapes:new Float32Array(e,16+s*80,a*8)}}var Gt=(r,e)=>F.findIndex(i=>Math.abs(r-i.x)<=144.001&&Math.abs(e-i.z)<=144.001);function Mi(r,e){let i=0,t=1/0;return F.forEach((s,a)=>{let o=(r-s.x)**2+(e-s.z)**2;o<t&&(t=o,i=a)}),i}var Ee=24,ba=(r,e)=>r*2048+e,bt=class{constructor(e){this.data=e;let i=e.shapes,t=e.pieces,s=new Map;for(let a=0;a<t.length;a+=20){let o=Math.floor(t[a+3]/Ee),n=Math.floor(t[a+11]/Ee),l=ba(o,n),c=s.get(l);c||(c={x:(o+.5)*Ee,z:(n+.5)*Ee,r:18,offsets:[]},s.set(l,c));let g=Math.max(Math.hypot(t[a],t[a+2]),Math.hypot(t[a+4],t[a+6]),Math.hypot(t[a+8],t[a+10]));c.r=Math.max(c.r,18+g*.76),c.offsets.push(a)}this.groups=[...s.values()];for(let a=0;a<i.length;a+=8){let[o,n,l,c,g,b,h,m]=i.subarray(a,a+8);if(o>=10){this.spots.push({zone:e.index,id:m,x:n,y:l,z:c,type:o,turn:g});continue}let u=o===3?Math.min(n,g):n-g/2,v=o===3?Math.max(n,g):n+g/2,d=o===3?Math.min(c,h):c-h/2,p=o===3?Math.max(c,h):c+h/2;for(let y=Math.floor((u-10)/Ee);y<=Math.floor((v+10)/Ee);y++)for(let S=Math.floor((d-10)/Ee);S<=Math.floor((p+10)/Ee);S++){let A=ba(y,S),k=this.cells.get(A);k||(k=[],this.cells.set(A,k)),k.push(a)}}}data;groups=[];cells=new Map;spots=[];draw(e,i,t){let s=this.data.pieces,a=i[32],o=i[34],n=i[36],l=Math.sin(n),c=Math.cos(n),g=Math.min(1.52,Math.atan(i[38]*i[39])+.12),b=Math.sin(g),h=Math.cos(g);for(let m of this.groups){let u=m.x-a,v=m.z-o,d=Math.hypot(u,v),p=u*l-v*c,y=u*c+v*l;if(!(d-m.r>t||d-m.r>26&&p*b-Math.abs(y)*h<-m.r))if(d<63+m.r)for(let S of m.offsets)e.groups[s[S+19]].append(s,S);else{let S=d*.0095;for(let A of m.offsets){let k=Math.abs(s[A])+Math.abs(s[A+1])+Math.abs(s[A+2]),M=Math.abs(s[A+4])+Math.abs(s[A+5])+Math.abs(s[A+6]),G=Math.abs(s[A+8])+Math.abs(s[A+9])+Math.abs(s[A+10]);k+M+G<3.2*S||Math.max(k,M,G)<S||e.groups[s[A+19]].append(s,A)}}}}},Bt=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=F.length)throw Error("Unknown district");let i=this.zones.get(e);if(i)return i;let t=this.pending.get(e);if(t)return t;let s=Fa(e).then(a=>{let o=new bt(a);return this.zones.set(e,o),this.key=1/0,this.onload(o),o}).finally(()=>this.pending.delete(e));return this.pending.set(e,s),s}stream(e,i){let t=Mi(e,i);return this.lastZone=t,F.forEach((s,a)=>{let o=Math.max(0,Math.abs(e-s.x)-144),n=Math.max(0,Math.abs(i-s.z)-144);o*o+n*n<188**2&&!this.zones.has(a)&&!this.pending.has(a)&&this.load(a).catch(()=>this.fault("Could not stream "+s.name))}),t}collisions(e,i,t){let s=ba(Math.floor(i/Ee),Math.floor(t/Ee));if(s!==this.key){this.key=s;let a=e.world,o=0;this.active=[];for(let n of this.zones.values()){this.active.push(...n.spots);let l=n.cells.get(s);if(l)for(let c of l)a.set(n.data.shapes.subarray(c,c+8),o*8),o++}this.size=o}e.count=this.size}draw(e,i,t){for(let s of this.zones.values())s.draw(e,i,t);e.part(0,0,ga-.5,-288,1800,1,1800,1285592,8)}};var Ht=class{constructor(e){this.k=e;this.pieces=e.reserve(2048*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let i=e.e.ac_harbor(this.pieces,2048);if(!i)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new bt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,i*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,i,t,s,a){let o=this.k,n=o.rider;e.collisions(o,n[f.x],n[f.z]);for(let l of e.zones.values()){let c=l.data.index,g=F[c];if(Math.abs(g.x-n[f.x])>144+a*.7||Math.abs(g.z-n[f.z])>144+a*.7)continue;let b=o.e.ac_live(o.p,c,t,s[c]||0,this.pieces,2048,this.bodies,120,this.info,2);if(!b)continue;let h=o.e.memory.buffer,m=new Uint32Array(h,this.info,2)[1];i.add(new Float32Array(h,this.pieces,b*20)),o.world.set(new Float32Array(h,this.bodies,m*8),o.count*8),o.count+=m}}},Nt=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,i,t,s,a=14,o=1){for(let n=0;n<a;n++){let l=Math.random()*Math.PI*2,c=Math.random()*3.1*o,g=.19+Math.random()*.54;this.particles.push({x:e,y:i,z:t,vx:c*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:c*Math.sin(l),t:g,duration:g,hue:n%4?s:16776130,mesh:n%3?21:0,width:.06+Math.random()*.17})}}update(e,i,t,s,a){let o=t[f.x],n=t[f.y],l=t[f.z],c=t[f.mode],g=t[f.yaw],b=t[f.speed]>8,h=c===2||c===5||c===3||t[f.boosted]>0;if(t[f.jump_count]>this.lastJump&&this.burst(o,n,l,10289134,9,.62),t[f.land_count]>this.lastLand&&this.burst(o,n+.04,l,16773849,11,.57),t[f.serial]>this.lastTrick&&t[f.award]>180&&this.burst(o,n+.75,l,s,15,1.15),this.lastJump=t[f.jump_count],this.lastLand=t[f.land_count],this.lastTrick=t[f.serial],this.wheel+=e,b&&this.wheel>.018&&c!==1){this.wheel=0;for(let m of[-1,1]){let u=o+m*Math.cos(g)*.18,v=l+m*Math.sin(g)*.18;if(h)for(let p=0;p<4;p++){let y=.18+Math.random()*.15;this.particles.push({x:u,y:n+.06,z:v,vx:-Math.sin(g)*3.5+m*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(g)*3.5+m*Math.random()*2.7,t:y,duration:y,hue:p%2?s:16772408,mesh:0,width:.044})}let d=h?.32:.16;this.particles.push({x:u,y:n+.064,z:v,vx:0,vy:.19,vz:0,t:d,duration:d,hue:s,mesh:1,width:h?.081:.034})}}for(let m=this.particles.length-1;m>=0;m--){let u=this.particles[m];if(u.t-=e,u.t<=0||m>240||a){this.particles.splice(m,1);continue}let v=u.width*u.t/u.duration;u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.mesh!==1&&(u.vy-=e*9.8),i.part(u.mesh,u.x,u.y,u.z,v,v,u.mesh===21?v:u.mesh===1?.8:v*8,u.hue,12,-g,0,u.t*5)}}};async function Ia(){let r=await Ut("prismkit.glb"),e=new DataView(r);if(e.getUint32(0,!0)!==1179937895||e.getUint32(4,!0)!==2)throw Error("Unsupported glTF version");let i=e.getUint32(12,!0),t=28+i,s=JSON.parse(new TextDecoder().decode(new Uint8Array(r,20,i)));if(s.asset.generator!=="bloodshot")throw Error("Missing Bloodshot mesh bank");return s.nodes.map(a=>{let o=s.meshes[a.mesh].primitives[0],n=Object.values([o.attributes.POSITION,o.attributes.NORMAL,o.attributes.TEXCOORD_0,o.indices]).map(v=>{let d=s.accessors[v],p=s.bufferViews[d.bufferView];return{n:d.count,start:t+(p.byteOffset||0)+(d.byteOffset||0),step:p.byteStride||4}}),[l,c,g,b]=n;if(l.n>65535||l.n!==c.n||c.n!==g.n)throw Error("Kit section requires a split");let h=new Float32Array(l.n*8),m=new Uint16Array(b.n),u=0;for(let v=0;v<l.n;v++)for(let d of[l,c,g]){let p=d===g?2:3;for(let y=0;y<p;y++)h[u++]=e.getFloat32(d.start+v*d.step+4*y,!0)}for(let v=0;v<b.n;v++)m[v]=e.getUint32(b.start+4*v,!0);return{vertices:h,indices:m,tris:b.n/3}})}var ya=class{data=new Float32Array(640);n=0;room(e){let i=(this.n+e)*20;if(i>this.data.length){let t=new Float32Array(Math.max(i,this.data.length*2));t.set(this.data),this.data=t}}append(e,i){this.room(1);let t=this.n++*20,s=i+20;for(;i<s;)this.data[t++]=e[i++]}},Ot=class{groups=Array.from({length:192},()=>new ya);clear(){for(let e of this.groups)e.n=0}add(e){for(let i=0;i<e.length;i+=20)this.groups[e[i+19]].append(e,i)}part(e,i,t,s,a,o,n,l,c=0,g=0,b=0,h=0,m=0){let u=this.groups[e];u.room(1);let v=u.data,d=Math.sin(g),p=Math.cos(g),y=Math.cos(b),S=Math.sin(b),A=Math.cos(h),k=Math.sin(h),M=u.n++*20;v[M++]=(p*A+d*S*k)*a,v[M++]=y*k*a,v[M++]=(p*S*k-d*A)*a,v[M++]=i,v[M++]=(d*S*A-p*k)*o,v[M++]=y*A*o,v[M++]=(d*k+p*S*A)*o,v[M++]=t,v[M++]=d*y*n,v[M++]=-S*n,v[M++]=p*y*n,v[M++]=s,v[M++]=(l>>16&255)/255,v[M++]=(l>>8&255)/255,v[M++]=(l&255)/255,v[M++]=c,v[M++]=1,v[M++]=1,v[M++]=m,v[M++]=e}};var $a=`diagnostic(off, derivative_uniformity);
struct Camera {
    vp:mat4x4f, light:mat4x4f, eye:vec4f, aim:vec4f, weather:vec4f, frame:vec4f, fx:vec4f
}
@group(0) @binding(0) var<uniform> cam:Camera;
@group(1) @binding(0) var atlas:texture_2d_array<f32>;
@group(1) @binding(1) var inkSampler:sampler;
@group(1) @binding(2) var shadows:texture_depth_2d;
@group(1) @binding(3) var shadowSampler:sampler_comparison;

struct Input {
    @location(0) position:vec3f, @location(1) normal:vec3f, @location(2) uv:vec2f,
    @location(3) bx:vec4f, @location(4) by:vec4f, @location(5) bz:vec4f,
    @location(6) paint:vec4f, @location(7) detail:vec4f
}
struct Vertex {
    @builtin(position) clip:vec4f,
    @location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f,
    @location(3) @interpolate(flat) paint:vec4f,
    @location(4) @interpolate(flat) detail:vec4f, @location(5) sun:vec4f
}
fn depthScale(v:vec4f)->vec4f { return vec4f(v.xy,(v.z+v.w)*.5,v.w); }
fn position(a:Input)->vec4f {
    var p=mat3x3f(a.bx.xyz,a.by.xyz,a.bz.xyz)*a.position+vec3f(a.bx.w,a.by.w,a.bz.w);
    if a.detail.w==20.0 {p.x+=a.position.z*.12*sin(cam.eye.w*2.1+p.x*.2);}
    return vec4f(p,1.);
}
@vertex fn shadowVertex(a:Input)->@builtin(position) vec4f {
    return depthScale(cam.light*position(a));
}
@vertex fn meshVertex(v:Input)->Vertex {return objectVertex(v);}
fn objectVertex(v:Input)->Vertex {
    var o:Vertex;
    let a=v.bx.xyz;let b=v.by.xyz;let c=v.bz.xyz;
    let p=position(v);
    o.p=p.xyz;
    o.n=sign(dot(cross(a,b),c))*normalize(a*(v.normal.x/dot(a,a))+b*(v.normal.y/dot(b,b))+c*(v.normal.z/dot(c,c)));
    o.clip=depthScale(cam.vp*p);o.sun=cam.light*p;
    o.uv=v.uv*v.detail.xy;o.paint=v.paint;o.detail=v.detail;
    return o;
}
@group(1) @binding(4) var bay:texture_2d<f32>;
@group(1) @binding(5) var flatSampler:sampler;
fn atlasAt(p:vec2f,layer:i32)->vec4f {return textureSample(atlas,inkSampler,p,layer);}
fn mirrorAt(p:vec2f)->vec4f {return textureSampleLevel(bay,flatSampler,vec2f(p.x,1.-p.y),0.);}
fn shadowAt(p:vec2f,d:f32)->f32 {return textureSampleCompareLevel(shadows,shadowSampler,vec2f(p.x,1.-p.y),d);}
// Shader feature bits are enumerated in game/effects.ts.
fn hasEffect(mask:i32)->bool {
    return (i32(cam.fx.x)&mask)!=0;
}
fn hash2(p:vec2f)->f32 {
    var a:vec3f=fract(p.xyx*vec3f(.1031,.1030,.0973));
    a+=vec3f(dot(a,a.yzx+33.33));
    return fract((a.x+a.y)*a.z);
}
fn pattern(p:vec2f)->f32 {
    let id:vec2f=floor(p);
    var f:vec2f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash2(id),hash2(id+vec2f(1.,0.)),f.x),mix(hash2(id+vec2f(0.,1.)),hash2(id+1.),f.x),f.y);
}
fn pow5(x:f32)->f32 {return x*x*x*x*x;}
fn safeRange(x:f32)->f32 {return clamp(x,0.,1.);}
fn rayAt(uv:vec2f)->vec3f {
    let a:vec4f=cam.aim;
    let t:vec2f=(uv*2.-1.)*vec2f(a.z,1.)*a.w;
    let v:vec3f=vec3f(t.x,t.y*cos(a.y)-sin(a.y),-cos(a.y)-t.y*sin(a.y));
    return vec3f(v.x*cos(a.x)-v.z*sin(a.x),v.y,v.x*sin(a.x)+v.z*cos(a.x));
}
// Store linear HDR radiance in an ordinary RGBA8 render target, including WebGL
// implementations that cannot render to float textures. Alpha is a material tag.
fn packLight(c:vec3f)->vec3f {return sqrt(c/(1.+c));}
fn unpackLight(c:vec3f)->vec3f {return c*c/max(vec3f(.005),1.-c*c);}


fn penumbra(sun:vec4f,cosine:f32)->f32 {
    let uvz:vec3f=sun.xyz*.5+.5;
    let a:vec2f=abs(uvz.xy-.5);
    let extent:f32=max(a.x,a.y);
    if (extent>.496||uvz.z>1.||uvz.z<0.||cam.frame.z<2.) {return 1.;}
    let bias:f32=(.00028+.00046*(1.-cosine))*(1.+360./cam.frame.z);
    let dist:f32=uvz.z-bias;
    let edge:f32=smoothstep(.39,.49,extent);
    if (!hasEffect(16)) {return mix(shadowAt(uvz.xy,dist),1.,edge);}
    // Symmetric Poisson pairs. Broad penumbrae on the ground, a tight core near the feet.
    let r:f32=max(.00053,1.11/cam.frame.z);
    let b:vec2f=vec2f(.28,.63)*r;
    let c:vec2f=vec2f(-.67,.24)*r;
    var s:f32=shadowAt(uvz.xy+b,dist)+shadowAt(uvz.xy-b,dist)+shadowAt(uvz.xy+c,dist)+shadowAt(uvz.xy-c,dist);
    s*=.25;
    if (cam.fx.y>2.&&s>.001&&s<.999){
        let f:vec2f=vec2f(.72,.83)*r;
        let g:vec2f=vec2f(-.94,.62)*r;
        s=s*.6+.1*(shadowAt(uvz.xy+f,dist)+shadowAt(uvz.xy-f,dist)+shadowAt(uvz.xy+g,dist)+shadowAt(uvz.xy-g,dist));
    }
    return mix(s,1.,edge);
}
fn ruling(val:f32,size:f32)->f32 {
    return 1.-smoothstep(size,size+max(.001,fwidth(val)*.74),abs(fract(val+.5)-.5));
}

// The skaters use their own small pigment palette. Mask the rim inside the
// silhouette so a white highlight never erases the outer black key line.
fn castInk(p:vec3f,n:vec3f,uv:vec2f,paint:vec4f,part:vec4f,sunClip:vec4f,px:vec2f,mirrored:bool)->vec4f {
    let view:vec3f=normalize(cam.eye.xyz-p);
    let sun:vec3f=normalize(vec3f(.62,1.,.44));
    let angle:f32=dot(n,sun);
    let gaze:f32=safeRange(dot(n,view));
    let shadow:f32=penumbra(sunClip,safeRange(angle));
    let night:f32=cam.weather.x;
    let kind:i32=i32(paint.a+.5);
    let visage:bool=kind==18;
    let skin:bool=visage||kind==22;
    let strand:bool=kind==19;
    let metal:bool=kind==21;
    let fabric:bool=kind==20;
    let paper:vec3f=vec3f(1.07,1.,.93);
    let dark:vec3f=vec3f(.039,.022,.072);
    var dye:vec3f=paint.rgb;
    var key:f32=smoothstep(-.12,.08,angle)*smoothstep(.16,.65,shadow);
    var ink:f32=0.;
    var flash:f32=0.;
    if(visage){
        dye=atlasAt(uv,i32(part.z+.5)).rgb;
        key=.68+.32*key;
    }else if(strand){
        // Longitude runs across each lock. Two ink filaments and a broken
        // tapered streak follow the comb direction all the way to the tip.
        let u:f32=uv.x+.026*sin(8.*uv.y);
        let width:f32=fwidth(u);
        let gloss:f32=dot(normalize(sun+view),n);
        let glint:f32=smoothstep(.856,.874,gloss);
        let nib:f32=safeRange(1.-width*12.);
        let stroke:f32=.09+.91*step(.27,fract(u*19.34));
        let etch:f32=ruling(u*4.3+uv.y*.28,.018)*smoothstep(.73,.98,abs(uv.y-.39)*2.);
        ink=max(ink,etch*nib*.97);
        ink=max(ink,ruling(u*2.03+.121,.015)*smoothstep(.21,.82,uv.y)*nib);
        flash=glint*stroke*.075+step(.965,gloss)*.043;
        key=.27+.73*key;
    }else if(fabric){
        let weave:f32=ruling((px.x*.68+px.y*.41)*.46,.084);
        ink+=weave*smoothstep(.2,.68,-angle)*.19;
        if(part.z>=32.&&part.z<48.){
            let patchUV:vec2f=(uv-vec2f(.50,.57))*vec2f(-3.71,1.64)+.5;
            if(abs(patchUV.x-.5)<.493&&abs(patchUV.y-.5)<.493){
                let art:vec4f=atlasAt(patchUV,i32(part.z));
                dye=mix(dye,art.rgb,art.a);
            }
        }else if (part.z>=116.){
            let patternInk:vec4f=atlasAt(uv,i32(part.z+.5));
            dye=mix(dye,patternInk.rgb,patternInk.a);
        }
    }else if(metal){
        let highlight:f32=dot(normalize(sun+view),n);
        flash=.41*step(.88,highlight)+.38*step(.975,highlight);
    }
    // Screen ink and hatching remain legible in a backlit street.
    let density:f32=clamp(1.-fwidth(gaze)*.72,.18,1.);
    let edge:f32=select(.092,.147,strand);
    let contour:f32=(1.-smoothstep(edge*.4,edge+.05,gaze))*density;
    ink=max(ink,contour);
    var tint:vec3f=mix(vec3f(.58,.50,.68),vec3f(1.02,.99,.96),key);
    if(skin){tint=mix(vec3f(.71,.43,.47),vec3f(1.,.97,.92),key);}
    if(kind==23){tint=vec3f(.92);flash=0.;}
    tint*=mix(vec3f(1.),vec3f(.76,.72,.98),night*.81);
    let edgeLight:f32=select(0.,smoothstep(.81,.91,1.-gaze)*(.10+.14*night),hasEffect(256));
    var pigment:vec3f=mix(dye*tint,dark,ink);
    pigment+=paper*flash*(1.-ink);
    pigment+=mix(vec3f(.97,.62,.42),vec3f(.20,.78,.97),night)*edgeLight*(1.-ink);
    var light:vec3f=pigment*pigment;
    var tag:f32=0.;
    if(skin&&hasEffect(32)){
        let back:f32=safeRange(.28-angle);
        light+=dye*vec3f(.073,.028,.012)*(1.-.76*key)*(1.-ink);
        light+=dye*vec3f(.146,.032,.012)*back*(1.-gaze)*(1.-ink);
        tag=select(.75,0.,visage);
    }
    if(mirrored){tag=1.;}
    return vec4f(packLight(light),tag);
}

fn windows(world:vec2f,tint:vec3f,mode:i32)->vec3f {
    let u:vec2f=world/vec2f(2.14,3.35);
    let tile:vec2f=fract(u);
    let r:f32=hash2(floor(u)+.125);
    var glint:vec3f=mix(vec3f(.12,.29,.52),vec3f(.30,.71,.83),tile.y*.60+r*.32);
    let light:f32=step(.68,r)*cam.weather.x;
    glint=mix(glint,vec3f(1.,.70,.34),light);
    let stripe:f32=step(.8,fract(u.x*.5+.25*u.y));
    glint+=vec3f(.051,.06,.06)*stripe;
    if (mode==3&&(tile.y<.24||tile.y>.80||tile.x<.09||tile.x>.87)) {return tint;}
    let beam:f32=max(ruling(u.x,.027),ruling((u.y-.055)*2.,.022));
    return mix(glint,vec3f(.066,.081,.19),beam*.90);
}
fn surfaceIndex(m:i32,model:i32)->i32 {
    if (m==1){return 0;}
    if (m==2||m==3){return 1;}
    if (m==4||m==5||m==9||model==4||model==5||model==23||model==24){return 2;}
    if (m==6||m==7||m==12){return 3;}
    if ((model>=12&&model<=15)||model==31||(model>=32&&model<=36)){return 4;}
    if (m==8){return 5;}
    if (m==13||model==3){return 6;}
    if (m==14||model==20||model==30){return 7;}
    return 1;
}
fn coverage(st:vec2f,kind:i32)->vec4f {
    let scale:f32=select(select(.125,.3125,kind==1),select(4.7,2.1,kind==6),kind>=4);
    return atlasAt(st*scale,69+kind);
}
fn waterNormal(p:vec2f,t:f32)->vec3f {
    let a:vec2f=atlasAt(p*vec2f(.091,.21)+vec2f(.013,.044)*t,74).xy*2.-1.;
    let b:vec2f=atlasAt(p.yx*vec2f(.07,.171)+vec2f(-.034,.023)*t,74).yx*2.-1.;
    return normalize(vec3f((a.x+b.x)*.38,1.,(a.y+b.y)*.55));
}
// Interference on the sea floor. Trace a refracted ray to the sand, then distort
// two families of intersecting wave fronts with independent velocities.
fn caustic(p:vec2f,t:f32)->f32 {
    var uv:vec2f=p;
    uv+=vec2f(sin(uv.y*2.23+t*.8),cos(uv.x*1.93-t*.62))*.47;
    let w:f32=sin(uv.x*3.7+t)+cos(uv.y*4.13-t*.84)+sin((uv.x+uv.y)*3.2+t*.71);
    let k:f32=sin(uv.x*2.31-uv.y*1.7-t*.46)+cos(uv.y*2.9+t*.57);
    let crest:f32=abs(w*.51+k*.42);
    let light:f32=1.-smoothstep(.015,.099+min(.42,fwidth(crest)),crest);
    return light*light*.76+.24*(1.-smoothstep(.03,.18,abs(k)));
}
fn harbor(p:vec3f,toEye:vec3f,t:f32,night:f32)->vec4f {
    let snow:vec3f=vec3f(.73,.96,1.);
    let n:vec3f=waterNormal(p.xz,t);
    let ndv:f32=safeRange(dot(toEye,n));
    let f:f32=.04+.93*pow5(1.-ndv);
    let light:vec3f=normalize(vec3f(.62,1.,.44));
    let direction:vec3f=refract(-toEye,n,.752);
    let floorXZ:vec2f=p.xz-direction.xz*(2.72/min(-.22,direction.y));
    let shafts:f32=select(0.,caustic(floorXZ,t),hasEffect(128));
    let turbidity:f32=exp(-1.06/(-direction.y));
    var clear:vec3f=mix(vec3f(.004,.144,.361),vec3f(.036,.49,.52),ndv);
    clear+=vec3f(.36,.87,.76)*shafts*turbidity;
    let ripple:f32=sin(p.z*4.1+n.z*7.+.8*sin(p.x)+t*.97);
    let foam:f32=step(.953,ripple)*step(.48,sin(p.x*.69+t*.53)+n.z);
    clear=mix(clear,vec3f(.011,.042,.154)+shafts*vec3f(.0,.087,.15),night);
    let proj:vec4f=cam.vp*vec4f(p,1.);
    let uv:vec2f=proj.xy/proj.w*.5+.5;
    let warp:vec2f=uv+n.xz*vec2f(.044,.145)*clamp(18./proj.w,.15,1.);
    let scene:vec4f=mirrorAt(clamp(warp,vec2f(.002),vec2f(.998)));
    let sky:vec3f=mix(vec3f(.303,.677,.974),vec3f(.089,.047,.33),night);
    let reflected:vec3f=mix(sky,unpackLight(scene.rgb),scene.a);
    let spec:f32=pow(max(0.,dot(reflect(-light,n),toEye)),128.)*(1.-night);
    var water:vec3f=clear;
    if (hasEffect(64)){
        water=mix(clear,reflected,.275+.58*f);
    }
    water+=snow*(foam*.37+spec*1.69);
    return vec4f(packLight(water),spec*.33);
}
fn cityColor(p:vec3f,baseNormal:vec3f,st:vec2f,paint:vec4f,params:vec4f,sunClip:vec4f,pixelCoord:vec2f,mirrored:bool)->vec4f {
    let m:i32=i32(paint.a+.5);
    let model:i32=i32(params.w+.5);
    let kind:i32=surfaceIndex(m,model);
    let night:f32=cam.weather.x;
    let wet:f32=cam.weather.y;
    let beat:f32=cam.weather.w;
    let t:f32=cam.eye.w;
    let toEye:vec3f=normalize(cam.eye.xyz-p);
    let dist:f32=length(cam.eye.xyz-p);
    let sun:vec3f=normalize(vec3f(.62,1.,.44));
    if (mirrored&&(m==8||p.y<cam.fx.z-.02)){discard;}
    if (m>=18&&m<=23){return castInk(p,baseNormal,vec2f(st.x,1.-st.y),paint,params,sunClip,pixelCoord,mirrored);}
    if (m==8&&baseNormal.y>.7){
        return harbor(p,toEye,t,night);
    }
    var n:vec3f=baseNormal;
    let up:bool=abs(n.y)>.70;
    let side:bool=abs(n.x)>.7;
    let planar:vec2f=select(vec2f(select(p.x,p.z,side),p.y),p.xz,up);
    var color:vec3f=paint.rgb;
    var emission:f32=0.;
    var lightInk:f32=0.;
    var rough:f32=.76;
    var cavity:f32=1.;
    if (!mirrored&&dist<92.){
        let skin:vec4f=coverage(select(planar,st*.28,kind==4||kind==6),kind);
        let strength:f32=1.-smoothstep(18.,92.,dist);
        if (hasEffect(2)&&m!=7&&m!=12){
            let direction:vec3f=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),side);
            let vertical:vec3f=select(vec3f(0.,1.,0.),vec3f(0.,0.,1.),up);
            let pert:vec2f=(skin.xy*2.-1.)*strength*select(.63,.25,kind==4||kind==6);
            n=normalize(n+direction*pert.x+vertical*pert.y);
        }
        if (hasEffect(4)) {rough=clamp(skin.b-.17*wet*max(0.,n.y),.045,.96);}
        if (hasEffect(8)) {cavity=mix(1.,skin.a,strength);}
        if (hasEffect(1)&&m!=7&&m!=12) {
            let large:f32=pattern(planar*.43);
            let fine:f32=hash2(floor(planar*22.));
            let ink:f32=(large-.5)*.077+(fine-.5)*.068;
            color*=1.+ink*strength*select(1.,.27,kind>=4);
        }
    }
    if (m==1) {
        let u:vec2f=p.xz;
        let joint:f32=max(ruling(u.x*.125,.0016),ruling(u.y*.125,.0016));
        color-=vec3f(.058*joint);
        color*=1.-.07*smoothstep(.10,.14,abs(fract(u.x*.14)-.5));
    }else if (m==2) {
        let uv:vec2f=planar*1.25;
        let seam:f32=max(ruling(uv.x,.014),ruling(uv.y,.014));
        color+=vec3f(.041*(hash2(floor(uv))-.5)-seam*.118);
    }else if ((m==3||m==6)&&n.y<.64) {
        color=windows(planar,color,m);lightInk=.36*night;
        emission=night*step(.67,color.r)*.79;
        if (m==3&&color.b>color.r) {rough=min(.28,rough);}
    }else if (m==4) {
        let metal:vec2f=planar*vec2f(2.8,.56);
        color*=1.-.21*ruling(metal.x,.09)-.12*ruling(metal.y,.015);
    }else if (m==5){
        lightInk=.86;emission=.48+.37*night+.15*beat;
    }else if (m==7) {
        let mark:vec4f=atlasAt(st,i32(params.z));
        if (mark.a<.36){discard;}
        color=mark.rgb;lightInk=.51+.42*night;
        if ((params.z>=16.&&params.z<32.)||params.z>=48.) {
            lightInk+=.1*sin(t*3.+params.z)+beat*.14;
            emission=(.27+.63*night)*safeRange(dot(color,vec3f(.4,.59,.28)));
        }
    }else if (m==9) {
        let chevron:f32=fract(st.y+abs(st.x-.5)*.78);
        let band:f32=step(.19,st.x)*step(st.x,.81)*step(.11,chevron)*step(chevron,.35);
        let paintLine:f32=1.-step(.044,min(st.x,1.-st.x));
        color=mix(color,vec3f(1.,.98,.84),max(0.,max(band,paintLine)));lightInk=.20;
    }else if (m==10){
        let d:f32=length(st-.5);
        if (d>.47){discard;}
        color*=.85+.15*step(.18,d);
    }else if (m==11){
        color=mix(color,vec3f(.09,.11,.28),.30*step(.34,fract((planar.x+planar.y)*1.6)));
    }else if (m==12){lightInk=1.;emission=.81+.19*beat;}
    else if (m==15||m==16||m==17){
        var uv:vec2f=st;
        if (m==16) {uv.x+=t*.12;}
        let art:vec4f=atlasAt(uv,i32(params.z));
        if (art.a<.43){discard;}
        color=art.rgb;
        if (m==16) {
            let band:f32=.86+.14*step(.38,fract(uv.y*54.));
            color*=band;
            lightInk=.84+.14*beat;
            emission=.23+.79*night;
        } else if (m==17){
            let wear:f32=hash2(floor(planar*32.0));
            if (wear>.955){discard;}
            color*=.81+.19*wear;rough=.87;
        } else {lightInk=.22+.31*night;}
    }
    let ndl:f32=dot(n,sun);
    let ndv:f32=safeRange(abs(dot(n,toEye)));
    let shadow:f32=penumbra(sunClip,max(ndl,0.));
    let lit:f32=smoothstep(.09,.20,ndl)*mix(smoothstep(.31,.66,shadow),shadow,select(.04,.88,hasEffect(16)));
    let wrap:f32=.58+.42*max(0.,n.y);
    let ambient:vec3f=mix(vec3f(.44,.46,.69),vec3f(.79,.85,1.05),wrap*.75);
    let warm:vec3f=mix(vec3f(1.,.96,.91),vec3f(1.11,1.06,.98),step(.77,ndl));
    let moon:vec3f=mix(vec3f(.29,.31,.59),vec3f(.53,.61,.93),lit);
    var illum:vec3f=mix(mix(ambient,warm,lit),moon,night);
    let dots:f32=step(.42,length(fract(pixelCoord*.26)-.50));
    illum*=1.-(1.-lit)*dots*.078;
    var surface:vec3f=max(color*illum+vec3f(.019,.014,.056)*(1.-lit),vec3f(.001));
    surface=mix(surface,color,safeRange(lightInk));
    var radiance:vec3f=surface*surface*cavity;
    var tag:f32=emission*.51;
    if (!mirrored) {
        let rim:f32=pow5(1.-ndv);
        let h:vec3f=normalize(toEye+sun);
        let gloss:f32=1.-rough;
        if (hasEffect(4)&&m!=7&&m!=12) {
            let spec:f32=pow(safeRange(dot(h,n)),mix(8.,156.,gloss*gloss));
            radiance+=vec3f(.72,.82,.97)*gloss*gloss*spec*(.53*lit+.11);
            radiance+=vec3f(.082,.14,.25)*gloss*gloss*rim;
        }
        if (hasEffect(256)) {
            let edge:f32=rim*(.21+.18*lit+.22*night);
            radiance+=mix(vec3f(.33,.63,.88),vec3f(.69,.4,1.),night)*edge;
        }
        if (hasEffect(32)&&(kind==6||kind==7)) {
            // Single-scatter transmission through a thin shell plus wrapped diffuse light.
            let leaf:bool=kind==7;
            let thickness:f32=select(.56,.24,leaf)*(.27+.73*ndv);
            let absorb:vec3f=select(vec3f(.96,3.7,5.1),vec3f(2.5,.79,3.2),leaf);
            let transmission:vec3f=exp(-thickness*absorb);
            let scatter:f32=pow(safeRange(dot(toEye,-normalize(sun+n*.38))),3.);
            let back:f32=safeRange(.27-ndl);
            let warmth:vec3f=select(vec3f(1.,.37,.22),vec3f(.84,1.,.49),leaf);
            radiance+=color*warmth*(.051+.11*safeRange(ndl+.36))*(1.-lit*.55);
            radiance+=transmission*max(color,vec3f(.14))*back*(.16+.77*scatter)*(1.-.73*night);
            tag=select(.75,.95,leaf);
        }
    }
    radiance+=color*color*emission*(.63+.86*night);
    if (mirrored) {
        let mist:f32=1.-exp(-dist*.0056);
        radiance=mix(radiance,mix(vec3f(.38,.66,.97),vec3f(.072,.045,.221),night),mist);
        tag=1.;
    }
    return vec4f(packLight(radiance),tag);
}


@fragment fn meshColor(v:Vertex,@builtin(front_facing) front:bool)->@location(0) vec4f {
    return cityColor(v.p,normalize(select(-v.n,v.n,front)),v.uv,v.paint,v.detail,v.sun,v.clip.xy,false);
}
@vertex fn mirrorVertex(v:Input)->Vertex {
    var o=objectVertex(v);
    o.clip=depthScale(cam.vp*vec4f(o.p.x,2.*cam.fx.z-o.p.y,o.p.z,1.));
    return o;
}
@fragment fn mirrorColor(v:Vertex,@builtin(front_facing) front:bool)->@location(0) vec4f {
    return cityColor(v.p,normalize(select(v.n,-v.n,front)),v.uv,v.paint,v.detail,v.sun,v.clip.xy,true);
}

`;var Da=`diagnostic(off, derivative_uniformity);
struct Camera {vp:mat4x4f,light:mat4x4f,eye:vec4f,aim:vec4f,weather:vec4f,frame:vec4f,fx:vec4f}
@group(0) @binding(0) var<uniform> cam:Camera;
@group(0) @binding(1) var scene:texture_2d<f32>;
@group(0) @binding(2) var zBuffer:texture_depth_2d;
@group(0) @binding(3) var air:texture_2d<f32>;
@group(0) @binding(4) var glow:texture_2d<f32>;
@group(0) @binding(5) var smoothSampler:sampler;
@group(0) @binding(6) var sun:texture_depth_2d;
@group(0) @binding(7) var pc:sampler_comparison;
@group(0) @binding(8) var source:texture_2d<f32>;
struct Quad {@builtin(position) p:vec4f,@location(0) uv:vec2f}
@vertex fn screenVertex(@builtin(vertex_index) i:u32)->Quad {
    let pt=vec2f(select(0.,2.,i==1u),select(0.,2.,i==2u));
    return Quad(vec4f(pt*2.-1.,0.,1.),pt);
}
fn flipUV(p:vec2f)->vec2f {return vec2f(p.x,1.-p.y);}
fn coord(p:vec2f)->vec2i {return vec2i(clamp(flipUV(p)*cam.frame.xy,vec2f(0.),cam.frame.xy-1.));}
fn linearDepth(p:vec2f)->f32 {return .10/(1.-.99981818*textureLoad(zBuffer,coord(p),0));}
fn sceneAt(p:vec2f)->vec4f {return textureLoad(scene,coord(p),0);}
fn shadowAt(p:vec2f,d:f32)->f32 {return textureSampleCompareLevel(sun,pc,flipUV(p),d);}
fn atmosphere(p:vec2f)->vec4f {return textureSampleLevel(air,smoothSampler,flipUV(p),0.);}
fn bloomAt(p:vec2f)->vec3f {return textureSampleLevel(glow,smoothSampler,flipUV(p),0.).rgb;}
fn blurSource(p:vec2f)->vec3f {return textureSampleLevel(source,smoothSampler,flipUV(p),0.).rgb;}
// Shader feature bits are enumerated in game/effects.ts.
fn hasEffect(mask:i32)->bool {
    return (i32(cam.fx.x)&mask)!=0;
}
fn hash2(p:vec2f)->f32 {
    var a:vec3f=fract(p.xyx*vec3f(.1031,.1030,.0973));
    a+=vec3f(dot(a,a.yzx+33.33));
    return fract((a.x+a.y)*a.z);
}
fn pattern(p:vec2f)->f32 {
    let id:vec2f=floor(p);
    var f:vec2f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash2(id),hash2(id+vec2f(1.,0.)),f.x),mix(hash2(id+vec2f(0.,1.)),hash2(id+1.),f.x),f.y);
}
fn pow5(x:f32)->f32 {return x*x*x*x*x;}
fn safeRange(x:f32)->f32 {return clamp(x,0.,1.);}
fn rayAt(uv:vec2f)->vec3f {
    let a:vec4f=cam.aim;
    let t:vec2f=(uv*2.-1.)*vec2f(a.z,1.)*a.w;
    let v:vec3f=vec3f(t.x,t.y*cos(a.y)-sin(a.y),-cos(a.y)-t.y*sin(a.y));
    return vec3f(v.x*cos(a.x)-v.z*sin(a.x),v.y,v.x*sin(a.x)+v.z*cos(a.x));
}
// Store linear HDR radiance in an ordinary RGBA8 render target, including WebGL
// implementations that cannot render to float textures. Alpha is a material tag.
fn packLight(c:vec3f)->vec3f {return sqrt(c/(1.+c));}
fn unpackLight(c:vec3f)->vec3f {return c*c/max(vec3f(.005),1.-c*c);}


// Half-resolution, depth-aware ambient obscurance and shadowed ray integration.
fn localPoint(st:vec2f,depth:f32)->vec3f {
    return vec3f((st*2.-1.)*cam.aim.w*vec2f(cam.aim.z,1.),-1.)*depth;
}
fn cornerTap(st:vec2f,delta:vec2f,point:vec3f,n:vec3f)->f32 {
    let tap:vec2f=st+delta;
    let v:vec3f=localPoint(tap,linearDepth(tap))-point;
    let radius2:f32=dot(v,v);
    let horizon:f32=max(0.,dot(v,n)-.015)*inverseSqrt(radius2+.0008);
    return horizon*max(0.,1.-radius2*.62);
}
fn cavityAt(st:vec2f,z:f32)->f32 {
    let px:vec2f=1./cam.frame.xy;
    let x:vec2f=vec2f(px.x,0.);
    let y:vec2f=vec2f(0.,px.y);
    let center:vec3f=localPoint(st,z);
    let dl:vec3f=center-localPoint(st-x,linearDepth(st-x));
    let dr:vec3f=localPoint(st+x,linearDepth(st+x))-center;
    let db:vec3f=center-localPoint(st-y,linearDepth(st-y));
    let dt:vec3f=localPoint(st+y,linearDepth(st+y))-center;
    let tx:vec3f=select(dl,dr,abs(dl.z)>abs(dr.z));
    let ty:vec3f=select(db,dt,abs(db.z)>abs(dt.z));
    let normal:vec3f=normalize(cross(tx,ty));
    let radius:vec2f=px*clamp(.32*cam.frame.y/(cam.aim.w*z),3.,55.);
    let phase:f32=hash2(floor(st*cam.frame.xy*.5))*1.413;
    var d:vec2f=vec2f(cos(phase),sin(phase));
    var amount:f32=0.;
    for (var i:i32=0;i<6;i+=1) {
        let offset:vec2f=d*radius*(.12+.17*f32(i));
        amount+=cornerTap(st,offset,center,normal)+cornerTap(st,-offset,center,normal);
        d=vec2f(.362*d.x-.932*d.y,.932*d.x+.362*d.y);
    }
    return clamp(1.-amount*.138,.43,1.);
}
fn airAt(st:vec2f)->vec4f {
    let z:f32=linearDepth(st);
    var occ:f32=1.;
    if (hasEffect(8)&&z<34.) {occ=mix(cavityAt(st,z),1.,smoothstep(22.,34.,z));}
    var mist:f32=0.;
    var shafts:f32=0.;
    if (hasEffect(512)&&z<548.) {
        let ray:vec3f=rayAt(st);
        let path:f32=min(142.,z*length(ray));
        let dir:vec3f=normalize(ray);
        let density:f32=.00296+.0034*cam.weather.y;
        let jitter:f32=hash2(floor(st*cam.frame.xy*.5));
        let stepSize:f32=path*.125;
        var transmission:f32=1.;
        let mu:f32=safeRange(dot(dir,normalize(vec3f(.62,1.,.44))));
        let phase:f32=.38+1.52*mu*mu*mu;
        for (var i:i32=0;i<8;i+=1){
            let dist:f32=(f32(i)+jitter)*stepSize;
            let p:vec3f=cam.eye.xyz+dir*dist;
            let sun:vec3f=(cam.light*vec4f(p,1.)).xyz*.5+.5;
            var visibility:f32=1.;
            if (max(abs(sun.x-.5),abs(sun.y-.5))<.497){
                visibility=shadowAt(sun.xy,sun.z-.00051);
            }
            let veil:f32=1.+.21*sin(.135*p.x+.154*p.z+cam.eye.w*.23)*cos(.094*p.z-.27*p.y);
            let local:f32=density*exp(-.026*max(0.,p.y-2.))*veil;
            let attenuation:f32=exp(-local*stepSize);
            shafts+=transmission*(1.-attenuation)*visibility*phase;
            transmission*=attenuation;
        }
        mist=1.-transmission;
    }
    return vec4f(occ,mist,safeRange(shafts),log2(z+1.)*.107);
}


fn luminous(uv:vec2f)->vec3f {
    let c:vec4f=sceneAt(uv);
    let brightness:f32=select(c.a,0.,c.a>.58);
    return min(c.rgb*c.rgb*(2.55*brightness),vec3f(1.));
}
fn glowAt(uv:vec2f)->vec4f {
    let stepSize:vec2f=1.25/cam.frame.xy;
    let diag:vec2f=stepSize*vec2f(-1.,1.);
    let a:vec3f=luminous(uv+stepSize)+luminous(uv-stepSize);
    let b:vec3f=luminous(uv+diag)+luminous(uv-diag);
    return vec4f((a+b+luminous(uv))*.2,1.);
}
fn blurAt(uv:vec2f,axis:vec2f)->vec4f {
    let d:vec2f=axis*max(3.,cam.frame.y*.005)/cam.frame.xy;
    let a:vec3f=blurSource(uv+1.3846*d)+blurSource(uv-1.3846*d);
    let b:vec3f=blurSource(uv+3.2308*d)+blurSource(uv-3.2308*d);
    return vec4f(blurSource(uv)*.22703+a*.316216+b*.07027,1.);
}


fn clouds(uv:vec2f)->f32 {
    let p:vec2f=vec2f(uv.x*1.64-uv.y*1.18,uv.y*1.64+uv.x*1.18);
    return pattern(uv)*.54+pattern(p)*.26+pattern(p*2.4)*.13+pattern(p*5.1)*.07;
}
fn skyline(uv:vec2f)->vec3f {
    let dir:vec3f=normalize(rayAt(uv));
    let y:f32=max(dir.y,.001);
    let night:f32=cam.weather.x;
    let day:vec3f=mix(vec3f(.58,.85,.99),vec3f(.037,.313,.946),pow(safeRange(y*1.67),.66));
    let dark:vec3f=mix(vec3f(.33,.221,.61),vec3f(.032,.022,.155),pow(safeRange(y*1.4),.53));
    var c:vec3f=mix(day,dark,night);
    if (dir.y>.017){
        let q:vec2f=dir.xz*1.4/(y+.08)+vec2f(.012*cam.eye.w,0.);
        let w:f32=clouds(q);
        let dense:f32=step(.56-.11*cam.weather.y,w);
        let puff:vec3f=mix(vec3f(.70,.86,.99),vec3f(1.,.99,.93),step(.59,w));
        c=mix(c,mix(puff,vec3f(.37,.39,.73),night),dense*smoothstep(.028,.12,y));
        c+=vec3f(step(.9990,hash2(floor(dir.xz*310.0)))*night);
    }
    let sun:f32=dot(dir,normalize(vec3f(.62,1.,.44)));
    c+=vec3f(.29,.24,.11)*(pow(max(sun,0.),22.)+step(.997,sun));
    return c*c;
}
fn spreadLight(uv:vec2f,d:f32,src:vec4f)->vec3f {
    let stepSize:vec2f=clamp(10./d,1.,4.)/cam.frame.xy;
    let k:vec3f=vec3f(.33,.16,.085);
    let a:vec4f=sceneAt(uv+stepSize);
    let b:vec4f=sceneAt(uv-stepSize);
    let diag:vec2f=stepSize*vec2f(1.,-1.);
    let c:vec4f=sceneAt(uv+diag);
    let e:vec4f=sceneAt(uv-diag);
    let diffuse:vec3f=mix(src.rgb,a.rgb,1.-step(.07,abs(a.a-src.a)))+mix(src.rgb,b.rgb,1.-step(.07,abs(b.a-src.a)))+
        mix(src.rgb,c.rgb,1.-step(.07,abs(c.a-src.a)))+mix(src.rgb,e.rgb,1.-step(.07,abs(e.a-src.a)));
    return unpackLight(mix(src.rgb,diffuse*.25,select(k,k.yxz,src.a>.84)));
}
// Fitted ACES filmic curve for linear scene radiance, followed by a display transfer.
// The optional bypass still converts linear values for the display.
fn filmic(linear:vec3f)->vec3f {
    let x:vec3f=max(vec3f(0.),linear*cam.fx.w);
    if (!hasEffect(2048)){return sqrt(x);}
    let a:vec3f=x*(2.51*x+.03);
    let b:vec3f=x*(2.43*x+.59)+.14;
    return pow(clamp(a/b,vec3f(0.),vec3f(1.)),vec3f(.454545));
}
fn printScene(uv:vec2f)->vec4f {
    let d:f32=linearDepth(uv);
    var c:vec3f=vec3f(0.);
    let night:f32=cam.weather.x;
    let rainLevel:f32=cam.weather.y;
    if (d>548.){
        c=skyline(uv);
    }else{
        let src:vec4f=sceneAt(uv);
        c=unpackLight(src.rgb);
        if (src.a>.62&&d<14.&&hasEffect(32)){c=spreadLight(uv,d,src);}
        let u:vec2f=((1.+1.25*exp(-d*.14))*cam.frame.w)/cam.frame.xy;
        let a:vec2f=vec2f(u.x,0.);
        let b:vec2f=vec2f(0.,u.y);
        let e:f32=max(max(linearDepth(uv+a),linearDepth(uv-a)),max(linearDepth(uv+b),linearDepth(uv-b)));
        let edge:f32=smoothstep(.022,.055,(e-d)/max(d,.1));
        let haze:vec3f=mix(vec3f(.32,.604,.897),vec3f(.067,.044,.238),night);
        var fog:f32=1.-exp(-max(d-9.,0.)*(.0051+.002*rainLevel));
        var shaft:vec3f=vec3f(0.);
        if (hasEffect(8)||hasEffect(512)){
            let air:vec4f=atmosphere(uv);
            let confidence:f32=1.-smoothstep(.019,.11,abs(air.a-log2(1.+d)*.107));
            c*=mix(1.,air.r,confidence*(1.-step(.15,src.a)*.25));
            if (hasEffect(512)){
                let farMist:f32=1.-exp(-max(d-142.,0.)*.0047);
                fog=mix(fog,max(0.,air.g-.025)*(1.-farMist)+farMist,confidence);
                shaft=mix(vec3f(.43,.37,.214),vec3f(.12,.074,.31),night)*air.b*confidence;
            }
        }
        c=mix(c,vec3f(.004,.003,.018),edge*(.944-.71*smoothstep(9.,80.,d)));
        c=mix(c,haze,min(.935,fog))+shaft;
    }
    let ray:vec2f=uv-.5;
    let l:f32=length(ray);
    if (hasEffect(1024)){
        c+=bloomAt(uv)*(.33+night*.84+cam.weather.w*.096);
    }
    c=filmic(c);
    if (cam.weather.z>.01&&l>.26){
        let spoke:f32=floor((atan2(ray.y,ray.x)+3.142)*90.);
        let streak:f32=hash2(vec2f(spoke,floor(cam.eye.w*18.)));
        let bright:f32=step(.89,streak)*smoothstep(.32,.62,l)*cam.weather.z;
        c=mix(c,vec3f(.86,.97,1.),.84*bright);
    }
    if (rainLevel>.15){
        var p:vec2f=uv*vec2f(83.,7.);
        p.x+=p.y*1.7;
        let f:f32=hash2(vec2f(floor(p.x),0.));
        let rain:f32=step(.89,f)*step(.92,fract(p.x))*step(.58,fract(p.y+cam.eye.w*(5.+f*3.)+f*55.));
        c+=vec3f(rain*rainLevel*.31);
    }
    c=(c-.42)*1.058+.42;
    c=mix(vec3f(dot(c,vec3f(.2126,.7152,.0722))),c,1.121);
    c*=1.-.14*l*l;
    return vec4f(c,1.);
}


@fragment fn ambientColor(q:Quad)->@location(0) vec4f {return airAt(q.uv);}
@fragment fn glowColor(q:Quad)->@location(0) vec4f {return glowAt(q.uv);}
@fragment fn blurX(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(1.,0.));}
@fragment fn blurY(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(0.,1.));}
@fragment fn printColor(q:Quad)->@location(0) vec4f {return printScene(q.uv);}
`;var _a=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var xa=80;async function Ua(r,e,i,t=!1){if(!navigator.gpu)return;let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s||!t&&s.info?.isFallbackAdapter)return;let a=await s.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();a.pushErrorScope("validation");let n=a.createBuffer({label:"Camera",size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createShaderModule({label:"City ink",code:$a}),c=a.createShaderModule({label:"Halftone edges",code:Da}),g=a.createShaderModule({label:"Paper mipmaps",code:_a}),b=(w,P)=>{let _=a.createBuffer({size:Math.ceil(w.byteLength/4)*4,usage:P,mappedAtCreation:!0});return new Uint8Array(_.getMappedRange()).set(new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),_.unmap(),_},h=e.map(w=>({vertex:b(w.vertices,GPUBufferUsage.VERTEX),indices:b(w.indices,GPUBufferUsage.INDEX),count:w.indices.length,offset:0})),m=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(w,P)=>({shaderLocation:3+P,offset:P*16,format:"float32x4"}))}],u={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),d=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),p=w=>a.createRenderPipelineAsync({label:w,layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:w,targets:[{format:"rgba8unorm"}]}}),y=await Promise.all([a.createRenderPipelineAsync({label:"Sun",layout:a.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:m},depthStencil:{...u,depthBias:2,depthBiasSlopeScale:1.1}}),a.createRenderPipelineAsync({label:"Ink",layout:a.createPipelineLayout({bindGroupLayouts:[v,d]}),vertex:{module:l,entryPoint:"meshVertex",buffers:m},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:u}),a.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:"printColor",targets:[{format:o}]}}),a.createComputePipelineAsync({layout:"auto",compute:{module:g,entryPoint:"reduce"}}),a.createRenderPipelineAsync({label:"Planar reflection",layout:a.createPipelineLayout({bindGroupLayouts:[v,d]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:m},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:u}),p("ambientColor"),p("glowColor"),p("blurX"),p("blurY")]).catch(async w=>{let _=(await Promise.all([l,c,g].map(W=>W.getCompilationInfo()))).flatMap(W=>W.messages.map(le=>le.lineNum+":"+le.linePos+" "+le.message));throw a.destroy(),Error(_.join(`
`)||w.message)}),[S,A,k,M,G,C,R,x,L]=y,E=(w,...P)=>a.createBindGroup({layout:w,entries:P.map((_,W)=>({binding:W,resource:_}))}),j=E(v,{buffer:n}),I=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,$=a.createTexture({label:"Paper",size:[256,256,i.length],mipLevelCount:9,format:"rgba8unorm",usage:I|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),N=$.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),q=a.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),z=a.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),H=(w,P)=>{let _=P.getContext("2d").getImageData(0,0,256,256).data;a.queue.writeTexture({texture:$,origin:[0,0,w]},_,{bytesPerRow:1024},[256,256,1])},Q=(w,P)=>{let _=a.createCommandEncoder(),W=_.beginComputePass();W.setPipeline(M);let le=(J,fe)=>$.createView({dimension:"2d-array",baseMipLevel:J,mipLevelCount:1,baseArrayLayer:w,arrayLayerCount:P,usage:fe});for(let J=1;J<=8;J++){W.setBindGroup(0,E(M.getBindGroupLayout(0),le(J-1,GPUTextureUsage.TEXTURE_BINDING),le(J,GPUTextureUsage.STORAGE_BINDING)));let fe=Math.ceil((256>>J)/8);W.dispatchWorkgroups(fe,fe,P)}W.end(),a.queue.submit([_.finish()])};i.forEach((w,P)=>H(P,w)),Q(0,i.length);let ee=await a.popErrorScope();if(ee)throw a.destroy(),Error(ee.message);let ae=r.getContext("webgpu");if(!ae){a.destroy();return}ae.configure({device:a,format:o,alphaMode:"opaque"});let ce=!1;a.lost.then(w=>{!ce&&w.reason!=="destroyed"&&r.dispatchEvent(new Event("graphics-lost"))});let X=(w,P,_)=>a.createTexture({size:[w,P],format:_,usage:I}),me=(w,P,_,W=!1)=>{let le=Math.ceil(w/_),J=Math.ceil(P/_),fe=X(le,J,"rgba8unorm"),Z=W?X(le,J,"depth24plus"):void 0;return{color:fe,z:Z,view:fe.createView(),depth:Z?.createView()}},Le,pe,ie,oe,Ae,xe,Ue,ct=me(1,1,1),Fe=a.createSampler({minFilter:"linear",magFilter:"linear"}),ft,At,Et,Rt,re,K,dt,ke,Me=new Float32Array(0),We=0,Ze=(...w)=>w.forEach(P=>{P?.color?.destroy(),P?.z?.destroy()});function Be(w,P){return a.createBindGroup({layout:w.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}},...P.map(([_,W])=>({binding:_,resource:W}))]})}function Pt(w,P,_,W){Le?.width===_&&ie?.color?.width===w&&ie?.color?.height===P&&We===W||(We=W,Le?.destroy(),Le=X(_,_,"depth24plus"),pe=Le.createView(),Ze(ie,oe,Ae,xe,Ue),ie=me(w,P,1,!0),oe=me(w,P,2,!0),Ae=me(w,P,2),xe=me(w,P,W),Ue=me(w,P,W),ft=E(d,N,q,pe,z,oe.view,Fe),At=E(d,N,q,pe,z,ct.view,Fe),Et=Be(C,[[2,ie.depth],[6,pe],[7,z]]),re=Be(R,[[1,ie.view]]),K=Be(x,[[5,Fe],[8,xe.view]]),dt=Be(L,[[5,Fe],[8,Ue.view]]),Rt=Be(k,[[1,ie.view],[2,ie.depth],[3,Ae.view],[4,xe.view],[5,Fe]]))}function Ct(w){let P=0;for(let _=0;_<h.length;_++)h[_].offset=P*xa,P+=w.groups[_].n;Me.length<P*20&&(Me=new Float32Array(Math.max(P*30,32768)),ke?.destroy(),ke=a.createBuffer({size:Me.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let _=0;_<h.length;_++){let W=w.groups[_];W.n&&Me.set(W.data.subarray(0,W.n*20),h[_].offset/4)}a.queue.writeBuffer(ke,0,Me.buffer,0,P*xa)}function T(w,P,_){w.setPipeline(_),w.setBindGroup(0,j),_!==S&&w.setBindGroup(1,_===G?At:ft);for(let W=0;W<h.length;W++){let le=P.groups[W].n;if(le){let J=h[W];w.setVertexBuffer(0,J.vertex),w.setVertexBuffer(1,ke,J.offset,le*xa),w.setIndexBuffer(J.indices,"uint16"),w.drawIndexed(J.count,le)}}w.end()}let U=w=>({view:w,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),te=w=>({view:w,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:s.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(s.info?.description||""),update(w,P){H(w,P),Q(w,1)},draw(w,P){Pt(r.width,r.height,Math.max(1,w[46]),w[49]===4?3:4),a.queue.writeBuffer(n,0,w.buffer,w.byteOffset,208),Ct(P);let _=a.createCommandEncoder(),W=(le,J,fe)=>{let Z=_.beginRenderPass({colorAttachments:[te(le)]});Z.setPipeline(J),Z.setBindGroup(0,fe),Z.draw(3),Z.end()};w[46]>1&&T(_.beginRenderPass({colorAttachments:[],depthStencilAttachment:U(pe)}),P,S),Ge(w,at)&&T(_.beginRenderPass({colorAttachments:[te(oe.view)],depthStencilAttachment:U(oe.depth)}),P,G),T(_.beginRenderPass({colorAttachments:[te(ie.view)],depthStencilAttachment:U(ie.depth)}),P,A),Ge(w,vt)&&W(Ae.view,C,Et),Ge(w,gt)&&(W(xe.view,R,re),W(Ue.view,x,K),W(xe.view,L,dt)),W(ae.getCurrentTexture().createView(),k,Rt),a.queue.submit([_.finish()])},dispose(){ce=!0,ae.unconfigure();for(let w of h)w.vertex.destroy(),w.indices.destroy();ke?.destroy(),n.destroy(),Ze(ie,oe,Ae,xe,Ue,ct),Le?.destroy(),$.destroy(),a.destroy()}}}var jt=`#version 300 es
precision highp float;
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(location=3) in vec4 colX;
layout(location=4) in vec4 colY;
layout(location=5) in vec4 colZ;
layout(location=6) in vec4 ink;
layout(location=7) in vec4 params;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; };
out vec3 P;
out vec3 N;
out vec2 st;
flat out vec4 paint;
flat out vec4 detail;
out vec4 sunClip;
void main(){
    vec3 a=colX.xyz,b=colY.xyz,c=colZ.xyz;
    P=mat3(a,b,c)*vertex+vec3(colX.w,colY.w,colZ.w);
    N=sign(dot(cross(a,b),c))*normalize(a*(normal.x/dot(a,a))+b*(normal.y/dot(b,b))+c*(normal.z/dot(c,c)));
    if(params.w==20.0) P.x+=vertex.z*.12*sin(eye.w*2.1+P.x*.2);
    st=uv*params.xy;
    paint=ink;
    detail=params;
    sunClip=lightVP*vec4(P,1.0);
#ifdef SHADOW
    gl_Position=sunClip;
#elif defined(REFLECT)
    gl_Position=VP*vec4(P.x,2.*fx.z-P.y,P.z,1.);
#else
    gl_Position=VP*vec4(P,1.0);
#endif
}
`;var ka=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 P;
in vec3 N;
in vec2 st;
flat in vec4 paint;
flat in vec4 detail;
in vec4 sunClip;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; };
uniform highp sampler2DShadow shadows;
uniform sampler2DArray atlas;
uniform highp sampler2D bay;
out vec4 pixel;
#define pick(a,b,cond) ((cond)?(b):(a))
vec4 atlasAt(vec2 p,int layer){return texture(atlas,vec3(p,float(layer)));}
vec4 mirrorAt(vec2 p){return texture(bay,p);}
float shadowAt(vec2 p,float depth){return texture(shadows,vec3(p,depth));}
// Shader feature bits are enumerated in game/effects.ts.
bool hasEffect(int mask) {
    return (int(fx.x)&mask)!=0;
}
float hash2(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
    a+=vec3(dot(a,a.yzx+33.33));
    return fract((a.x+a.y)*a.z);
}
float pattern(vec2 p) {
    vec2 id=floor(p);
    vec2 f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash2(id),hash2(id+vec2(1.,0.)),f.x),mix(hash2(id+vec2(0.,1.)),hash2(id+1.),f.x),f.y);
}
float pow5(float x) {return x*x*x*x*x;}
float safeRange(float x) {return clamp(x,0.,1.);}
vec3 rayAt(vec2 uv) {
    vec4 a=aim;
    vec2 t=(uv*2.-1.)*vec2(a.z,1.)*a.w;
    vec3 v=vec3(t.x,t.y*cos(a.y)-sin(a.y),-cos(a.y)-t.y*sin(a.y));
    return vec3(v.x*cos(a.x)-v.z*sin(a.x),v.y,v.x*sin(a.x)+v.z*cos(a.x));
}
// Store linear HDR radiance in an ordinary RGBA8 render target, including WebGL
// implementations that cannot render to float textures. Alpha is a material tag.
vec3 packLight(vec3 c) {return sqrt(c/(1.+c));}
vec3 unpackLight(vec3 c) {return c*c/max(vec3(.005),1.-c*c);}


float penumbra(vec4 sun, float cosine) {
    vec3 uvz=sun.xyz*.5+.5;
    vec2 a=abs(uvz.xy-.5);
    float extent=max(a.x,a.y);
    if (extent>.496||uvz.z>1.||uvz.z<0.||frame.z<2.) {return 1.;}
    float bias=(.00028+.00046*(1.-cosine))*(1.+360./frame.z);
    float dist=uvz.z-bias;
    float edge=smoothstep(.39,.49,extent);
    if (!hasEffect(16)) {return mix(shadowAt(uvz.xy,dist),1.,edge);}
    // Symmetric Poisson pairs. Broad penumbrae on the ground, a tight core near the feet.
    float r=max(.00053,1.11/frame.z);
    vec2 b=vec2(.28,.63)*r;
    vec2 c=vec2(-.67,.24)*r;
    float s=shadowAt(uvz.xy+b,dist)+shadowAt(uvz.xy-b,dist)+shadowAt(uvz.xy+c,dist)+shadowAt(uvz.xy-c,dist);
    s*=.25;
    if (fx.y>2.&&s>.001&&s<.999){
        vec2 f=vec2(.72,.83)*r;
        vec2 g=vec2(-.94,.62)*r;
        s=s*.6+.1*(shadowAt(uvz.xy+f,dist)+shadowAt(uvz.xy-f,dist)+shadowAt(uvz.xy+g,dist)+shadowAt(uvz.xy-g,dist));
    }
    return mix(s,1.,edge);
}
float ruling(float val, float size) {
    return 1.-smoothstep(size,size+max(.001,fwidth(val)*.74),abs(fract(val+.5)-.5));
}

// The skaters use their own small pigment palette. Mask the rim inside the
// silhouette so a white highlight never erases the outer black key line.
vec4 castInk(vec3 p, vec3 n, vec2 uv, vec4 paint, vec4 part, vec4 sunClip, vec2 px, bool mirrored) {
    vec3 view=normalize(eye.xyz-p);
    vec3 sun=normalize(vec3(.62,1.,.44));
    float angle=dot(n,sun);
    float gaze=safeRange(dot(n,view));
    float shadow=penumbra(sunClip,safeRange(angle));
    float night=weather.x;
    int kind=int(paint.a+.5);
    bool visage=kind==18;
    bool skin=visage||kind==22;
    bool strand=kind==19;
    bool metal=kind==21;
    bool fabric=kind==20;
    vec3 paper=vec3(1.07,1.,.93);
    vec3 dark=vec3(.039,.022,.072);
    vec3 dye=paint.rgb;
    float key=smoothstep(-.12,.08,angle)*smoothstep(.16,.65,shadow);
    float ink=0.;
    float flash=0.;
    if(visage){
        dye=atlasAt(uv,int(part.z+.5)).rgb;
        key=.68+.32*key;
    }else if(strand){
        // Longitude runs across each lock. Two ink filaments and a broken
        // tapered streak follow the comb direction all the way to the tip.
        float u=uv.x+.026*sin(8.*uv.y);
        float width=fwidth(u);
        float gloss=dot(normalize(sun+view),n);
        float glint=smoothstep(.856,.874,gloss);
        float nib=safeRange(1.-width*12.);
        float stroke=.09+.91*step(.27,fract(u*19.34));
        float etch=ruling(u*4.3+uv.y*.28,.018)*smoothstep(.73,.98,abs(uv.y-.39)*2.);
        ink=max(ink,etch*nib*.97);
        ink=max(ink,ruling(u*2.03+.121,.015)*smoothstep(.21,.82,uv.y)*nib);
        flash=glint*stroke*.075+step(.965,gloss)*.043;
        key=.27+.73*key;
    }else if(fabric){
        float weave=ruling((px.x*.68+px.y*.41)*.46,.084);
        ink+=weave*smoothstep(.2,.68,-angle)*.19;
        if(part.z>=32.&&part.z<48.){
            vec2 patchUV=(uv-vec2(.50,.57))*vec2(-3.71,1.64)+.5;
            if(abs(patchUV.x-.5)<.493&&abs(patchUV.y-.5)<.493){
                vec4 art=atlasAt(patchUV,int(part.z));
                dye=mix(dye,art.rgb,art.a);
            }
        }else if (part.z>=116.){
            vec4 patternInk=atlasAt(uv,int(part.z+.5));
            dye=mix(dye,patternInk.rgb,patternInk.a);
        }
    }else if(metal){
        float highlight=dot(normalize(sun+view),n);
        flash=.41*step(.88,highlight)+.38*step(.975,highlight);
    }
    // Screen ink and hatching remain legible in a backlit street.
    float density=clamp(1.-fwidth(gaze)*.72,.18,1.);
    float edge=pick(.092,.147,strand);
    float contour=(1.-smoothstep(edge*.4,edge+.05,gaze))*density;
    ink=max(ink,contour);
    vec3 tint=mix(vec3(.58,.50,.68),vec3(1.02,.99,.96),key);
    if(skin){tint=mix(vec3(.71,.43,.47),vec3(1.,.97,.92),key);}
    if(kind==23){tint=vec3(.92);flash=0.;}
    tint*=mix(vec3(1.),vec3(.76,.72,.98),night*.81);
    float edgeLight=pick(0.,smoothstep(.81,.91,1.-gaze)*(.10+.14*night),hasEffect(256));
    vec3 pigment=mix(dye*tint,dark,ink);
    pigment+=paper*flash*(1.-ink);
    pigment+=mix(vec3(.97,.62,.42),vec3(.20,.78,.97),night)*edgeLight*(1.-ink);
    vec3 light=pigment*pigment;
    float tag=0.;
    if(skin&&hasEffect(32)){
        float back=safeRange(.28-angle);
        light+=dye*vec3(.073,.028,.012)*(1.-.76*key)*(1.-ink);
        light+=dye*vec3(.146,.032,.012)*back*(1.-gaze)*(1.-ink);
        tag=pick(.75,0.,visage);
    }
    if(mirrored){tag=1.;}
    return vec4(packLight(light),tag);
}

vec3 windows(vec2 world, vec3 tint, int mode) {
    vec2 u=world/vec2(2.14,3.35);
    vec2 tile=fract(u);
    float r=hash2(floor(u)+.125);
    vec3 glint=mix(vec3(.12,.29,.52),vec3(.30,.71,.83),tile.y*.60+r*.32);
    float light=step(.68,r)*weather.x;
    glint=mix(glint,vec3(1.,.70,.34),light);
    float stripe=step(.8,fract(u.x*.5+.25*u.y));
    glint+=vec3(.051,.06,.06)*stripe;
    if (mode==3&&(tile.y<.24||tile.y>.80||tile.x<.09||tile.x>.87)) {return tint;}
    float beam=max(ruling(u.x,.027),ruling((u.y-.055)*2.,.022));
    return mix(glint,vec3(.066,.081,.19),beam*.90);
}
int surfaceIndex(int m, int model) {
    if (m==1){return 0;}
    if (m==2||m==3){return 1;}
    if (m==4||m==5||m==9||model==4||model==5||model==23||model==24){return 2;}
    if (m==6||m==7||m==12){return 3;}
    if ((model>=12&&model<=15)||model==31||(model>=32&&model<=36)){return 4;}
    if (m==8){return 5;}
    if (m==13||model==3){return 6;}
    if (m==14||model==20||model==30){return 7;}
    return 1;
}
vec4 coverage(vec2 st, int kind) {
    float scale=pick(pick(.125,.3125,kind==1),pick(4.7,2.1,kind==6),kind>=4);
    return atlasAt(st*scale,69+kind);
}
vec3 waterNormal(vec2 p, float t) {
    vec2 a=atlasAt(p*vec2(.091,.21)+vec2(.013,.044)*t,74).xy*2.-1.;
    vec2 b=atlasAt(p.yx*vec2(.07,.171)+vec2(-.034,.023)*t,74).yx*2.-1.;
    return normalize(vec3((a.x+b.x)*.38,1.,(a.y+b.y)*.55));
}
// Interference on the sea floor. Trace a refracted ray to the sand, then distort
// two families of intersecting wave fronts with independent velocities.
float caustic(vec2 p, float t) {
    vec2 uv=p;
    uv+=vec2(sin(uv.y*2.23+t*.8),cos(uv.x*1.93-t*.62))*.47;
    float w=sin(uv.x*3.7+t)+cos(uv.y*4.13-t*.84)+sin((uv.x+uv.y)*3.2+t*.71);
    float k=sin(uv.x*2.31-uv.y*1.7-t*.46)+cos(uv.y*2.9+t*.57);
    float crest=abs(w*.51+k*.42);
    float light=1.-smoothstep(.015,.099+min(.42,fwidth(crest)),crest);
    return light*light*.76+.24*(1.-smoothstep(.03,.18,abs(k)));
}
vec4 harbor(vec3 p, vec3 toEye, float t, float night) {
    vec3 snow=vec3(.73,.96,1.);
    vec3 n=waterNormal(p.xz,t);
    float ndv=safeRange(dot(toEye,n));
    float f=.04+.93*pow5(1.-ndv);
    vec3 light=normalize(vec3(.62,1.,.44));
    vec3 direction=refract(-toEye,n,.752);
    vec2 floorXZ=p.xz-direction.xz*(2.72/min(-.22,direction.y));
    float shafts=pick(0.,caustic(floorXZ,t),hasEffect(128));
    float turbidity=exp(-1.06/(-direction.y));
    vec3 clear=mix(vec3(.004,.144,.361),vec3(.036,.49,.52),ndv);
    clear+=vec3(.36,.87,.76)*shafts*turbidity;
    float ripple=sin(p.z*4.1+n.z*7.+.8*sin(p.x)+t*.97);
    float foam=step(.953,ripple)*step(.48,sin(p.x*.69+t*.53)+n.z);
    clear=mix(clear,vec3(.011,.042,.154)+shafts*vec3(.0,.087,.15),night);
    vec4 proj=VP*vec4(p,1.);
    vec2 uv=proj.xy/proj.w*.5+.5;
    vec2 warp=uv+n.xz*vec2(.044,.145)*clamp(18./proj.w,.15,1.);
    vec4 scene=mirrorAt(clamp(warp,vec2(.002),vec2(.998)));
    vec3 sky=mix(vec3(.303,.677,.974),vec3(.089,.047,.33),night);
    vec3 reflected=mix(sky,unpackLight(scene.rgb),scene.a);
    float spec=pow(max(0.,dot(reflect(-light,n),toEye)),128.)*(1.-night);
    vec3 water=clear;
    if (hasEffect(64)){
        water=mix(clear,reflected,.275+.58*f);
    }
    water+=snow*(foam*.37+spec*1.69);
    return vec4(packLight(water),spec*.33);
}
vec4 cityColor(vec3 p, vec3 baseNormal, vec2 st, vec4 paint, vec4 params, vec4 sunClip, vec2 pixelCoord, bool mirrored) {
    int m=int(paint.a+.5);
    int model=int(params.w+.5);
    int kind=surfaceIndex(m,model);
    float night=weather.x;
    float wet=weather.y;
    float beat=weather.w;
    float t=eye.w;
    vec3 toEye=normalize(eye.xyz-p);
    float dist=length(eye.xyz-p);
    vec3 sun=normalize(vec3(.62,1.,.44));
    if (mirrored&&(m==8||p.y<fx.z-.02)){discard;}
    if (m>=18&&m<=23){return castInk(p,baseNormal,vec2(st.x,1.-st.y),paint,params,sunClip,pixelCoord,mirrored);}
    if (m==8&&baseNormal.y>.7){
        return harbor(p,toEye,t,night);
    }
    vec3 n=baseNormal;
    bool up=abs(n.y)>.70;
    bool side=abs(n.x)>.7;
    vec2 planar=pick(vec2(pick(p.x,p.z,side),p.y),p.xz,up);
    vec3 color=paint.rgb;
    float emission=0.;
    float lightInk=0.;
    float rough=.76;
    float cavity=1.;
    if (!mirrored&&dist<92.){
        vec4 skin=coverage(pick(planar,st*.28,kind==4||kind==6),kind);
        float strength=1.-smoothstep(18.,92.,dist);
        if (hasEffect(2)&&m!=7&&m!=12){
            vec3 direction=pick(vec3(1.,0.,0.),vec3(0.,0.,1.),side);
            vec3 vertical=pick(vec3(0.,1.,0.),vec3(0.,0.,1.),up);
            vec2 pert=(skin.xy*2.-1.)*strength*pick(.63,.25,kind==4||kind==6);
            n=normalize(n+direction*pert.x+vertical*pert.y);
        }
        if (hasEffect(4)) {rough=clamp(skin.b-.17*wet*max(0.,n.y),.045,.96);}
        if (hasEffect(8)) {cavity=mix(1.,skin.a,strength);}
        if (hasEffect(1)&&m!=7&&m!=12) {
            float large=pattern(planar*.43);
            float fine=hash2(floor(planar*22.));
            float ink=(large-.5)*.077+(fine-.5)*.068;
            color*=1.+ink*strength*pick(1.,.27,kind>=4);
        }
    }
    if (m==1) {
        vec2 u=p.xz;
        float joint=max(ruling(u.x*.125,.0016),ruling(u.y*.125,.0016));
        color-=vec3(.058*joint);
        color*=1.-.07*smoothstep(.10,.14,abs(fract(u.x*.14)-.5));
    }else if (m==2) {
        vec2 uv=planar*1.25;
        float seam=max(ruling(uv.x,.014),ruling(uv.y,.014));
        color+=vec3(.041*(hash2(floor(uv))-.5)-seam*.118);
    }else if ((m==3||m==6)&&n.y<.64) {
        color=windows(planar,color,m);lightInk=.36*night;
        emission=night*step(.67,color.r)*.79;
        if (m==3&&color.b>color.r) {rough=min(.28,rough);}
    }else if (m==4) {
        vec2 metal=planar*vec2(2.8,.56);
        color*=1.-.21*ruling(metal.x,.09)-.12*ruling(metal.y,.015);
    }else if (m==5){
        lightInk=.86;emission=.48+.37*night+.15*beat;
    }else if (m==7) {
        vec4 mark=atlasAt(st,int(params.z));
        if (mark.a<.36){discard;}
        color=mark.rgb;lightInk=.51+.42*night;
        if ((params.z>=16.&&params.z<32.)||params.z>=48.) {
            lightInk+=.1*sin(t*3.+params.z)+beat*.14;
            emission=(.27+.63*night)*safeRange(dot(color,vec3(.4,.59,.28)));
        }
    }else if (m==9) {
        float chevron=fract(st.y+abs(st.x-.5)*.78);
        float band=step(.19,st.x)*step(st.x,.81)*step(.11,chevron)*step(chevron,.35);
        float paintLine=1.-step(.044,min(st.x,1.-st.x));
        color=mix(color,vec3(1.,.98,.84),max(0.,max(band,paintLine)));lightInk=.20;
    }else if (m==10){
        float d=length(st-.5);
        if (d>.47){discard;}
        color*=.85+.15*step(.18,d);
    }else if (m==11){
        color=mix(color,vec3(.09,.11,.28),.30*step(.34,fract((planar.x+planar.y)*1.6)));
    }else if (m==12){lightInk=1.;emission=.81+.19*beat;}
    else if (m==15||m==16||m==17){
        vec2 uv=st;
        if (m==16) {uv.x+=t*.12;}
        vec4 art=atlasAt(uv,int(params.z));
        if (art.a<.43){discard;}
        color=art.rgb;
        if (m==16) {
            float band=.86+.14*step(.38,fract(uv.y*54.));
            color*=band;
            lightInk=.84+.14*beat;
            emission=.23+.79*night;
        } else if (m==17){
            float wear=hash2(floor(planar*32.0));
            if (wear>.955){discard;}
            color*=.81+.19*wear;rough=.87;
        } else {lightInk=.22+.31*night;}
    }
    float ndl=dot(n,sun);
    float ndv=safeRange(abs(dot(n,toEye)));
    float shadow=penumbra(sunClip,max(ndl,0.));
    float lit=smoothstep(.09,.20,ndl)*mix(smoothstep(.31,.66,shadow),shadow,pick(.04,.88,hasEffect(16)));
    float wrap=.58+.42*max(0.,n.y);
    vec3 ambient=mix(vec3(.44,.46,.69),vec3(.79,.85,1.05),wrap*.75);
    vec3 warm=mix(vec3(1.,.96,.91),vec3(1.11,1.06,.98),step(.77,ndl));
    vec3 moon=mix(vec3(.29,.31,.59),vec3(.53,.61,.93),lit);
    vec3 illum=mix(mix(ambient,warm,lit),moon,night);
    float dots=step(.42,length(fract(pixelCoord*.26)-.50));
    illum*=1.-(1.-lit)*dots*.078;
    vec3 surface=max(color*illum+vec3(.019,.014,.056)*(1.-lit),vec3(.001));
    surface=mix(surface,color,safeRange(lightInk));
    vec3 radiance=surface*surface*cavity;
    float tag=emission*.51;
    if (!mirrored) {
        float rim=pow5(1.-ndv);
        vec3 h=normalize(toEye+sun);
        float gloss=1.-rough;
        if (hasEffect(4)&&m!=7&&m!=12) {
            float spec=pow(safeRange(dot(h,n)),mix(8.,156.,gloss*gloss));
            radiance+=vec3(.72,.82,.97)*gloss*gloss*spec*(.53*lit+.11);
            radiance+=vec3(.082,.14,.25)*gloss*gloss*rim;
        }
        if (hasEffect(256)) {
            float edge=rim*(.21+.18*lit+.22*night);
            radiance+=mix(vec3(.33,.63,.88),vec3(.69,.4,1.),night)*edge;
        }
        if (hasEffect(32)&&(kind==6||kind==7)) {
            // Single-scatter transmission through a thin shell plus wrapped diffuse light.
            bool leaf=kind==7;
            float thickness=pick(.56,.24,leaf)*(.27+.73*ndv);
            vec3 absorb=pick(vec3(.96,3.7,5.1),vec3(2.5,.79,3.2),leaf);
            vec3 transmission=exp(-thickness*absorb);
            float scatter=pow(safeRange(dot(toEye,-normalize(sun+n*.38))),3.);
            float back=safeRange(.27-ndl);
            vec3 warmth=pick(vec3(1.,.37,.22),vec3(.84,1.,.49),leaf);
            radiance+=color*warmth*(.051+.11*safeRange(ndl+.36))*(1.-lit*.55);
            radiance+=transmission*max(color,vec3(.14))*back*(.16+.77*scatter)*(1.-.73*night);
            tag=pick(.75,.95,leaf);
        }
    }
    radiance+=color*color*emission*(.63+.86*night);
    if (mirrored) {
        float mist=1.-exp(-dist*.0056);
        radiance=mix(radiance,mix(vec3(.38,.66,.97),vec3(.072,.045,.221),night),mist);
        tag=1.;
    }
    return vec4(packLight(radiance),tag);
}


void main(){
#ifdef REFLECT
    pixel=cityColor(P,normalize(gl_FrontFacing?-N:N),st,paint,detail,sunClip,gl_FragCoord.xy,true);
#else
    pixel=cityColor(P,normalize(gl_FrontFacing?N:-N),st,paint,detail,sunClip,gl_FragCoord.xy,false);
#endif
}
`;var it=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var rt=`#version 300 es
precision highp float;
in vec2 uv;
uniform highp sampler2D sceneColor;
uniform highp sampler2D sceneDepth;
uniform highp sampler2DShadow shadows;
uniform highp sampler2D air;
uniform highp sampler2D blur;
uniform highp sampler2D halo;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; };
out vec4 pixel;
#define pick(a,b,test) ((test)?(b):(a))
float linearDepth(vec2 p) {return .10/(1.-.99981818*texture(sceneDepth,p).r);}
vec4 sceneAt(vec2 p) {return texture(sceneColor,p);}
float shadowAt(vec2 p,float d){return texture(shadows,vec3(p,d));}
vec4 atmosphere(vec2 p) {return texture(air,p);}
vec3 bloomAt(vec2 p) {return texture(halo,p).rgb;}
vec3 blurSource(vec2 p) {return texture(blur,p).rgb;}
// Shader feature bits are enumerated in game/effects.ts.
bool hasEffect(int mask) {
    return (int(fx.x)&mask)!=0;
}
float hash2(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
    a+=vec3(dot(a,a.yzx+33.33));
    return fract((a.x+a.y)*a.z);
}
float pattern(vec2 p) {
    vec2 id=floor(p);
    vec2 f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash2(id),hash2(id+vec2(1.,0.)),f.x),mix(hash2(id+vec2(0.,1.)),hash2(id+1.),f.x),f.y);
}
float pow5(float x) {return x*x*x*x*x;}
float safeRange(float x) {return clamp(x,0.,1.);}
vec3 rayAt(vec2 uv) {
    vec4 a=aim;
    vec2 t=(uv*2.-1.)*vec2(a.z,1.)*a.w;
    vec3 v=vec3(t.x,t.y*cos(a.y)-sin(a.y),-cos(a.y)-t.y*sin(a.y));
    return vec3(v.x*cos(a.x)-v.z*sin(a.x),v.y,v.x*sin(a.x)+v.z*cos(a.x));
}
// Store linear HDR radiance in an ordinary RGBA8 render target, including WebGL
// implementations that cannot render to float textures. Alpha is a material tag.
vec3 packLight(vec3 c) {return sqrt(c/(1.+c));}
vec3 unpackLight(vec3 c) {return c*c/max(vec3(.005),1.-c*c);}


// Half-resolution, depth-aware ambient obscurance and shadowed ray integration.
vec3 localPoint(vec2 st, float depth) {
    return vec3((st*2.-1.)*aim.w*vec2(aim.z,1.),-1.)*depth;
}
float cornerTap(vec2 st, vec2 delta, vec3 point, vec3 n) {
    vec2 tap=st+delta;
    vec3 v=localPoint(tap,linearDepth(tap))-point;
    float radius2=dot(v,v);
    float horizon=max(0.,dot(v,n)-.015)*inversesqrt(radius2+.0008);
    return horizon*max(0.,1.-radius2*.62);
}
float cavityAt(vec2 st, float z) {
    vec2 px=1./frame.xy;
    vec2 x=vec2(px.x,0.);
    vec2 y=vec2(0.,px.y);
    vec3 center=localPoint(st,z);
    vec3 dl=center-localPoint(st-x,linearDepth(st-x));
    vec3 dr=localPoint(st+x,linearDepth(st+x))-center;
    vec3 db=center-localPoint(st-y,linearDepth(st-y));
    vec3 dt=localPoint(st+y,linearDepth(st+y))-center;
    vec3 tx=pick(dl,dr,abs(dl.z)>abs(dr.z));
    vec3 ty=pick(db,dt,abs(db.z)>abs(dt.z));
    vec3 normal=normalize(cross(tx,ty));
    vec2 radius=px*clamp(.32*frame.y/(aim.w*z),3.,55.);
    float phase=hash2(floor(st*frame.xy*.5))*1.413;
    vec2 d=vec2(cos(phase),sin(phase));
    float amount=0.;
    for (int i=0;i<6;i+=1) {
        vec2 offset=d*radius*(.12+.17*float(i));
        amount+=cornerTap(st,offset,center,normal)+cornerTap(st,-offset,center,normal);
        d=vec2(.362*d.x-.932*d.y,.932*d.x+.362*d.y);
    }
    return clamp(1.-amount*.138,.43,1.);
}
vec4 airAt(vec2 st) {
    float z=linearDepth(st);
    float occ=1.;
    if (hasEffect(8)&&z<34.) {occ=mix(cavityAt(st,z),1.,smoothstep(22.,34.,z));}
    float mist=0.;
    float shafts=0.;
    if (hasEffect(512)&&z<548.) {
        vec3 ray=rayAt(st);
        float path=min(142.,z*length(ray));
        vec3 dir=normalize(ray);
        float density=.00296+.0034*weather.y;
        float jitter=hash2(floor(st*frame.xy*.5));
        float stepSize=path*.125;
        float transmission=1.;
        float mu=safeRange(dot(dir,normalize(vec3(.62,1.,.44))));
        float phase=.38+1.52*mu*mu*mu;
        for (int i=0;i<8;i+=1){
            float dist=(float(i)+jitter)*stepSize;
            vec3 p=eye.xyz+dir*dist;
            vec3 sun=(lightVP*vec4(p,1.)).xyz*.5+.5;
            float visibility=1.;
            if (max(abs(sun.x-.5),abs(sun.y-.5))<.497){
                visibility=shadowAt(sun.xy,sun.z-.00051);
            }
            float veil=1.+.21*sin(.135*p.x+.154*p.z+eye.w*.23)*cos(.094*p.z-.27*p.y);
            float local=density*exp(-.026*max(0.,p.y-2.))*veil;
            float attenuation=exp(-local*stepSize);
            shafts+=transmission*(1.-attenuation)*visibility*phase;
            transmission*=attenuation;
        }
        mist=1.-transmission;
    }
    return vec4(occ,mist,safeRange(shafts),log2(z+1.)*.107);
}


vec3 luminous(vec2 uv) {
    vec4 c=sceneAt(uv);
    float brightness=pick(c.a,0.,c.a>.58);
    return min(c.rgb*c.rgb*(2.55*brightness),vec3(1.));
}
vec4 glowAt(vec2 uv) {
    vec2 stepSize=1.25/frame.xy;
    vec2 diag=stepSize*vec2(-1.,1.);
    vec3 a=luminous(uv+stepSize)+luminous(uv-stepSize);
    vec3 b=luminous(uv+diag)+luminous(uv-diag);
    return vec4((a+b+luminous(uv))*.2,1.);
}
vec4 blurAt(vec2 uv, vec2 axis) {
    vec2 d=axis*max(3.,frame.y*.005)/frame.xy;
    vec3 a=blurSource(uv+1.3846*d)+blurSource(uv-1.3846*d);
    vec3 b=blurSource(uv+3.2308*d)+blurSource(uv-3.2308*d);
    return vec4(blurSource(uv)*.22703+a*.316216+b*.07027,1.);
}


float clouds(vec2 uv) {
    vec2 p=vec2(uv.x*1.64-uv.y*1.18,uv.y*1.64+uv.x*1.18);
    return pattern(uv)*.54+pattern(p)*.26+pattern(p*2.4)*.13+pattern(p*5.1)*.07;
}
vec3 skyline(vec2 uv) {
    vec3 dir=normalize(rayAt(uv));
    float y=max(dir.y,.001);
    float night=weather.x;
    vec3 day=mix(vec3(.58,.85,.99),vec3(.037,.313,.946),pow(safeRange(y*1.67),.66));
    vec3 dark=mix(vec3(.33,.221,.61),vec3(.032,.022,.155),pow(safeRange(y*1.4),.53));
    vec3 c=mix(day,dark,night);
    if (dir.y>.017){
        vec2 q=dir.xz*1.4/(y+.08)+vec2(.012*eye.w,0.);
        float w=clouds(q);
        float dense=step(.56-.11*weather.y,w);
        vec3 puff=mix(vec3(.70,.86,.99),vec3(1.,.99,.93),step(.59,w));
        c=mix(c,mix(puff,vec3(.37,.39,.73),night),dense*smoothstep(.028,.12,y));
        c+=vec3(step(.9990,hash2(floor(dir.xz*310.0)))*night);
    }
    float sun=dot(dir,normalize(vec3(.62,1.,.44)));
    c+=vec3(.29,.24,.11)*(pow(max(sun,0.),22.)+step(.997,sun));
    return c*c;
}
vec3 spreadLight(vec2 uv, float d, vec4 src) {
    vec2 stepSize=clamp(10./d,1.,4.)/frame.xy;
    vec3 k=vec3(.33,.16,.085);
    vec4 a=sceneAt(uv+stepSize);
    vec4 b=sceneAt(uv-stepSize);
    vec2 diag=stepSize*vec2(1.,-1.);
    vec4 c=sceneAt(uv+diag);
    vec4 e=sceneAt(uv-diag);
    vec3 diffuse=mix(src.rgb,a.rgb,1.-step(.07,abs(a.a-src.a)))+mix(src.rgb,b.rgb,1.-step(.07,abs(b.a-src.a)))+
        mix(src.rgb,c.rgb,1.-step(.07,abs(c.a-src.a)))+mix(src.rgb,e.rgb,1.-step(.07,abs(e.a-src.a)));
    return unpackLight(mix(src.rgb,diffuse*.25,pick(k,k.yxz,src.a>.84)));
}
// Fitted ACES filmic curve for linear scene radiance, followed by a display transfer.
// The optional bypass still converts linear values for the display.
vec3 filmic(vec3 linear) {
    vec3 x=max(vec3(0.),linear*fx.w);
    if (!hasEffect(2048)){return sqrt(x);}
    vec3 a=x*(2.51*x+.03);
    vec3 b=x*(2.43*x+.59)+.14;
    return pow(clamp(a/b,vec3(0.),vec3(1.)),vec3(.454545));
}
vec4 printScene(vec2 uv) {
    float d=linearDepth(uv);
    vec3 c=vec3(0.);
    float night=weather.x;
    float rainLevel=weather.y;
    if (d>548.){
        c=skyline(uv);
    }else{
        vec4 src=sceneAt(uv);
        c=unpackLight(src.rgb);
        if (src.a>.62&&d<14.&&hasEffect(32)){c=spreadLight(uv,d,src);}
        vec2 u=((1.+1.25*exp(-d*.14))*frame.w)/frame.xy;
        vec2 a=vec2(u.x,0.);
        vec2 b=vec2(0.,u.y);
        float e=max(max(linearDepth(uv+a),linearDepth(uv-a)),max(linearDepth(uv+b),linearDepth(uv-b)));
        float edge=smoothstep(.022,.055,(e-d)/max(d,.1));
        vec3 haze=mix(vec3(.32,.604,.897),vec3(.067,.044,.238),night);
        float fog=1.-exp(-max(d-9.,0.)*(.0051+.002*rainLevel));
        vec3 shaft=vec3(0.);
        if (hasEffect(8)||hasEffect(512)){
            vec4 air=atmosphere(uv);
            float confidence=1.-smoothstep(.019,.11,abs(air.a-log2(1.+d)*.107));
            c*=mix(1.,air.r,confidence*(1.-step(.15,src.a)*.25));
            if (hasEffect(512)){
                float farMist=1.-exp(-max(d-142.,0.)*.0047);
                fog=mix(fog,max(0.,air.g-.025)*(1.-farMist)+farMist,confidence);
                shaft=mix(vec3(.43,.37,.214),vec3(.12,.074,.31),night)*air.b*confidence;
            }
        }
        c=mix(c,vec3(.004,.003,.018),edge*(.944-.71*smoothstep(9.,80.,d)));
        c=mix(c,haze,min(.935,fog))+shaft;
    }
    vec2 ray=uv-.5;
    float l=length(ray);
    if (hasEffect(1024)){
        c+=bloomAt(uv)*(.33+night*.84+weather.w*.096);
    }
    c=filmic(c);
    if (weather.z>.01&&l>.26){
        float spoke=floor((atan(ray.y,ray.x)+3.142)*90.);
        float streak=hash2(vec2(spoke,floor(eye.w*18.)));
        float bright=step(.89,streak)*smoothstep(.32,.62,l)*weather.z;
        c=mix(c,vec3(.86,.97,1.),.84*bright);
    }
    if (rainLevel>.15){
        vec2 p=uv*vec2(83.,7.);
        p.x+=p.y*1.7;
        float f=hash2(vec2(floor(p.x),0.));
        float rain=step(.89,f)*step(.92,fract(p.x))*step(.58,fract(p.y+eye.w*(5.+f*3.)+f*55.));
        c+=vec3(rain*rainLevel*.31);
    }
    c=(c-.42)*1.058+.42;
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.121);
    c*=1.-.14*l*l;
    return vec4(c,1.);
}


void main(){
#ifdef AIR
    pixel=airAt(uv);
#elif defined(GLOW)
    pixel=glowAt(uv);
#elif defined(CROSS)
    pixel=blurAt(uv,vec2(1.,0.));
#elif defined(DOWN)
    pixel=blurAt(uv,vec2(0.,1.));
#else
    pixel=printScene(uv);
#endif
}
`;function He(r,e,i){let t=r.createProgram();for(let[s,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let o=r.createShader(s);if(r.shaderSource(o,a),r.compileShader(o),!r.getShaderParameter(o,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(o)||"Shader rejected");r.attachShader(t,o),r.deleteShader(o)}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Shader link failed");return r.uniformBlockBinding(t,r.getUniformBlockIndex(t,"Camera"),0),t}function Ba(r,e,i){let t=r.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let s=He(t,jt,ka),a=He(t,jt.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=He(t,it,rt),n=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferData(t.UNIFORM_BUFFER,208,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,n);let l=e.map(({vertices:z,indices:H})=>{let Q=t.createVertexArray();t.bindVertexArray(Q);let ee=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,ee),t.bufferData(t.ARRAY_BUFFER,z,t.STATIC_DRAW);let ae=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,ae),t.bufferData(t.ELEMENT_ARRAY_BUFFER,H,t.STATIC_DRAW);for(let X=0;X<3;X++)t.enableVertexAttribArray(X),t.vertexAttribPointer(X,X===2?2:3,t.FLOAT,!1,32,X*12);let ce=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,ce);for(let X=0;X<5;X++)t.enableVertexAttribArray(3+X),t.vertexAttribPointer(3+X,4,t.FLOAT,!1,80,X*16),t.vertexAttribDivisor(X+3,1);return{vao:Q,v:ee,e:ae,instances:ce,size:H.length,capacity:0}});t.bindVertexArray(null);let c=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,c),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,i.length);let g=(z,H)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,H,256,256,1,t.RGBA,t.UNSIGNED_BYTE,z)};i.forEach(g),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let b=t.getExtension("EXT_texture_filter_anisotropic");b&&t.texParameterf(t.TEXTURE_2D_ARRAY,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let h=(z,H)=>z.replace("#version 300 es",`#version 300 es
#define `+H),m=He(t,h(jt,"REFLECT"),h(ka,"REFLECT")),u=He(t,it,h(rt,"AIR")),v=He(t,it,h(rt,"GLOW")),d=He(t,it,h(rt,"CROSS")),p=He(t,it,h(rt,"DOWN")),y=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let z of[s,m,o,u,v,d,p])t.useProgram(z),y.forEach((H,Q)=>{let ee=t.getUniformLocation(z,H);ee!==null&&t.uniform1i(ee,Q)});function S(z,H){return{fbo:t.createFramebuffer(),width:0,height:0,z:z?t.createTexture():null,color:H?t.createTexture():null}}let A=S(!0,!1),k=S(!0,!0),M=S(!0,!0),G=S(!1,!0),C=S(!1,!0),R=S(!1,!0),x=S(!1,!0),L=[A,k,M,G,C,R,x],E=(z,H)=>{t.activeTexture(t.TEXTURE0+z),t.bindTexture(t.TEXTURE_2D,H)},j=(z,H,Q)=>{if(!(z.width===H&&z.height===Q)){z.width=H,z.height=Q,t.bindFramebuffer(t.FRAMEBUFFER,z.fbo);for(let ee of[z.color,z.z]){if(!ee)continue;let ae=ee===z.z;E(9,ee),t.texImage2D(t.TEXTURE_2D,0,ae?t.DEPTH_COMPONENT24:t.RGBA8,H,Q,0,ae?t.DEPTH_COMPONENT:t.RGBA,ae?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let ce=z===A||!ae&&z!==k?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,ce),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,ce),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,ae?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ee,0)}if(z===A&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");E(9,null)}};j(x,1,1);let I=z=>{t.bindFramebuffer(t.FRAMEBUFFER,z.fbo),t.viewport(0,0,z.width,z.height)},$=z=>{for(let H=0;H<l.length;H++){let Q=z.groups[H].n;Q&&(t.bindVertexArray(l[H].vao),t.drawElementsInstanced(t.TRIANGLES,l[H].size,t.UNSIGNED_SHORT,0,Q))}},N=(z,H)=>{I(z),t.useProgram(H),t.drawArrays(t.TRIANGLES,0,3)},q=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!q&&/swiftshader|llvmpipe|software/i.test(t.getParameter(q.UNMASKED_RENDERER_WEBGL)),update(z,H){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,c),g(H,z),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(z,H){let Q=r.width,ee=r.height,ae=Math.max(z[46],1),ce=Ge(z,gt),X=Ge(z,vt),me=Ge(z,at),Le=z[49]===4?3:4;j(A,ae,ae),j(k,Q,ee),me&&j(M,Math.ceil(Q/2),Math.ceil(ee/2)),X&&j(G,Math.ceil(Q/2),Math.ceil(ee/2)),ce&&(j(C,Math.ceil(Q/Le),Math.ceil(ee/Le)),j(R,C.width,C.height)),t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferSubData(t.UNIFORM_BUFFER,0,z);for(let pe=0;pe<l.length;pe++){let ie=l[pe],oe=H.groups[pe];oe.n&&(t.bindBuffer(t.ARRAY_BUFFER,ie.instances),oe.data.length>ie.capacity&&(ie.capacity=oe.data.length,t.bufferData(t.ARRAY_BUFFER,ie.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,oe.data,0,oe.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),ae>1&&(I(A),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(a),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),$(H),t.disable(t.POLYGON_OFFSET_FILL)),E(1,A.z),E(4,x.color),me&&(I(M),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(m),$(H),E(4,M.color)),I(k),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(s),$(H),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),E(2,k.color),E(3,k.z),X&&N(G,u),ce&&(N(C,v),E(6,C.color),N(R,d),E(6,R.color),N(C,p)),E(5,X?G.color:x.color),E(7,ce?C.color:x.color),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,Q,ee),t.useProgram(o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let z of[s,a,m,o,u,v,d,p])t.deleteProgram(z);t.deleteBuffer(n),l.forEach(z=>{t.deleteBuffer(z.instances),t.deleteBuffer(z.v),t.deleteBuffer(z.e),t.deleteVertexArray(z.vao)}),t.deleteTexture(c);for(let z of L)t.deleteTexture(z.color),t.deleteTexture(z.z),t.deleteFramebuffer(z.fbo)}}}function Ga(){let r=[];function e(){let x=Dt();return r.push(x),x.getContext("2d")}let i=e();i.fillStyle="#17121e",i.fillRect(0,66,256,41),i.fillRect(0,220,256,6),i.fillStyle="#fff4dd",i.fillRect(0,70,256,22),i.fillRect(0,212,256,6),i.fillStyle="#ff6127",i.fillRect(0,33,256,30);let t=(x,L,E="#180f22")=>{x.fillStyle=E,x.fill(new Path2D(L))},s="#120d20df",a="#12092c66",o="#e0ccff33";t(i,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",a);let n=e(),l=e(),c=e(),g=e();for(let x of[n,l]){for(let L of[63,192])x.fillStyle=a,x.fillRect(L,0,2,256),x.fillStyle=o,x.fillRect(L+3,0,1,256),x.strokeStyle=s,x.lineWidth=.78,x.setLineDash([3,2]),x.beginPath(),x.moveTo(L+5,0),x.lineTo(L+5,256),x.stroke();t(x,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",s),t(x,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",a),t(x,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(n,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",s),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",s);for(let x of[n,l,g])for(let L=0;L<49;L++){let E=43*L%256,j=(12*L*L+29*L)%251;x.fillStyle=a,x.fillRect(E,j,.65,3+L%6)}for(let x of[g,c]){x.fillStyle=a,x.fillRect(0,227,256,3),x.fillRect(0,183,256,1);for(let L=0;L<62;L++)x.fillStyle=s,x.fillRect(L*4,218,2.6,1.72)}for(let x of[-1,1]){c.save(),c.translate(x<0?256:0,0),c.scale(x,1),t(c,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",a),c.fillStyle=s;for(let L=0;L<5;L++)c.fillRect(94+4*L,103+2*L,2,6),c.fillRect(3+5*L,176+2*L,1.8,3);c.restore()}let b=e(),h=e();for(let x=0;x<42;x++){let L=6.12*x;b.fillStyle="#4935509e",b.fillRect(L,0,2,256),b.fillStyle="#10091bd0",b.fillRect(L+2.7,0,2,256)}b.fillStyle=s,b.fillRect(0,146,256,9),b.fillRect(0,215,256,4),t(h,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(h,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(h,"M124 146L121 0H132L133 154L149 256H111Z",s);let m=e(),u=e(),v=e();for(let x of[m,u]){x.strokeStyle=s,x.lineWidth=1.4,x.setLineDash([7,2]);for(let L of[142,147,224,232,237])x.beginPath(),x.moveTo(0,L),x.lineTo(256,L),x.stroke();x.fillStyle=a,x.fillRect(0,220,256,3);for(let L=0;L<6;L++)x.fillRect(43*L,0,1.42,141)}for(let x=0;x<3;x++)v.fillStyle=x===0?a:o,v.fillRect(0,16+x*33,256,5);v.fillStyle=s,v.fillRect(0,8,256,6);let d=(x,L,E,j)=>{x.fillStyle=j,x.fillRect(0,L,256,E)},p="#fff5dd",y="#1d172a",S="#fa3718";for(let x=0;x<12;x++){let L=e();if(x===0){L.drawImage(i.canvas,0,0);continue}if(x===1){for(let E=0;E<256;E+=5)for(let j=0;j<256;j+=4)L.fillStyle=a,L.fillRect(j+E%2,E,1.2,2);d(L,199,14,y),d(L,219,12,p),d(L,232,8,y)}else if(x===2)t(L,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",p),d(L,193,6,y);else if(x===3||x===4){let E=x===3?S:y;t(L,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",E),t(L,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",p),d(L,219,21,E),d(L,212,6,p)}else x===5||x===7?(d(L,196,8,y),t(L,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",x===7?y:"#215532")):x===6||x===9?(d(L,166,24,p),d(L,151,8,p),t(L,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",x===9?"#ff385c":p)):x===10?(d(L,205,23,y),d(L,107,7,S),t(L,"M40 216L76 22H136L188 222L132 141L117 50Z",y)):(d(L,56,31,y),d(L,221,27,y),d(L,81,7,"#2be2ff"),d(L,95,3,y));t(L,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",a)}let A=e();A.fillStyle=y,A.textAlign="center",A.font='italic 800 222px "Barlow Condensed"',A.fillText("08",120,207,235),d(A,225,9,y);let k=e(),M=e(),G=e(),C=e(),R=e();for(let x of[k,M,G,R])for(let L=0;L<256;L+=4)x.fillStyle=a,x.fillRect(L,0,1.21,256);d(k,33,31,p),d(k,86,23,p),d(k,192,9,p),d(M,36,7,y);for(let x=0;x<9;x++)t(M,`M${x*33+4} 68l7 0 -9 98 -8 0Z`,y);return d(G,39,22,S),d(G,65,9,p),d(R,215,11,p),d(R,237,9,y),t(C,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",s),r}var Pe="#fff5d4",de="#101027",Zt=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],Ci=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Fi=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Ii=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],$i=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function $e(r,e,...i){r.fillStyle=e,r.beginPath(),r.moveTo(i[0],i[1]);for(let t=2;t<i.length;t+=2)r.lineTo(i[t],i[t+1]);r.closePath(),r.fill()}function Re(r,e,i,t,s,a,o,n=0,l='800 italic 88px "Barlow Condensed"'){r.save(),r.textAlign="center",r.textBaseline="middle",r.font=l,r.translate(i,t),r.scale(s/Math.max(r.measureText(e).width,1),a/67),n&&(r.lineJoin="round",r.lineWidth=n,r.strokeStyle=de,r.strokeText(e,0,0)),r.fillStyle=o,r.fillText(e,0,0),r.restore()}function Ne(r,e,i,t,s){r.fillStyle=s,r.beginPath(),r.arc(e,i,t,0,Math.PI*2),r.fill()}function Wt(r,e,i,t,s,a){$e(r,a,e,i-s,e+.16*t,i-.18*s,e+t,i,e+.16*t,i+.18*s,e,i+s,e-.16*t,i+.18*s,e-t,i,e-.16*t,i-.18*s)}function Di(r,e,i,t,s,a){r.save(),r.translate(e,i),r.scale(t/100,t/100),r.rotate(-.19);for(let[o,n]of[[de,6],[s,0]]){let l=39+n;$e(r,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])Ne(r,o*16,-1,12,de),Ne(r,o*16+2,0,7,Pe),Ne(r,o*16+5,-2,5,de),$e(r,a,o*45,-5,o*53,14,o*62,9,o*48,-15);$e(r,Pe,-17,14,0,21,22,12,9,28,-9,26),r.restore()}function wa(r,e,i,t=330){r.fillStyle=i;for(let s=0;s<t;s++){let a=e()*256,o=e()*256;r.fillRect(a,o,e()*3+.31,e()*1.6+.3)}}function _i(r,e,i){let[t,s,a]=Zt[e];for(let o=0;o<31;o++){let n=17+i()*219,l=89+i()*78,c=6+i()*15;Ne(r,n,l,c,o%2?a:t),Ne(r,n,l,c*.82,de),o%3===0&&(r.fillRect(n,l,i()*2+1,49),Ne(r,n+1,l+49,1.8,de))}for(let o=0;o<20;o++){let n=i()*220+15,l=i()*170+43;Ne(r,n,l,i()*5,o%2?t:a)}$e(r,a,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),$e(r,de,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),r.save(),r.translate(128,132),r.rotate(-.12),r.transform(1,-.04,-.13,1,0,0);for(let[o,n,l]of[[10,t,18],[4,de,12],[0,Pe,3]])Re(r,Ci[e],o*.34,o,205,93,n,l);r.restore(),$e(r,s,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),Wt(r,38,55,17,32,s),Wt(r,228,161,19,43,Pe),r.globalCompositeOperation="source-atop",wa(r,i,"#14205e55"),r.globalCompositeOperation="source-over"}function Ui(r,e){let[i,t]=Zt[e];r.fillStyle=de,r.fillRect(0,0,256,256),r.fillStyle=Pe,r.fillRect(3,8,250,240),r.fillStyle=de,r.fillRect(5,14,246,228),r.fillStyle=t,r.fillRect(12,29,52,197),Re(r,String(e+1).padStart(2,"0"),38,128,39,133,de),Re(r,F[e].name.toUpperCase(),157,98,161,97,Pe),Re(r,F[e].local.toUpperCase(),157,181,157,46,i)}function Bi(r,e){let i=e%2?Pe:"#ffdb17";r.strokeStyle=i,r.lineWidth=5,r.beginPath(),r.arc(128,128,120,0,2*Math.PI),r.stroke(),r.beginPath(),r.arc(128,128,100,.21,2.64),r.stroke(),r.save(),r.translate(128,128),r.rotate(-.145),Re(r,F[e].short,0,-10,152,103,i),Re(r,"PRISM   /   BAY",0,52,128,18,i),r.restore(),Wt(r,52,57,16,27,i),Wt(r,211,162,21,29,i)}function Gi(r,e,i){let[t,s,a]=Zt[e];r.fillStyle=s,r.fillRect(0,0,256,256),r.fillStyle=de,r.fillRect(6,5,244,246),r.fillStyle=t,r.fillRect(12,10,232,231),$e(r,a,12,11,166,11,29,235,12,228),$e(r,s,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let n=0;n<17;n++)Ne(r,21+o*9,27+n*9,(10-o)*.36,de);Di(r,135,95,133,Pe,a),Re(r,Ii[e],125,165,210,44,Pe,8),Re(r,"PRISM FM  \u2022  88.5",130,208,178,22,de,0,"88px Anton"),wa(r,i,"#fffed766",470)}function Hi(r,e,i){let[t,s,a]=Zt[e];r.fillStyle=de,r.fillRect(0,0,256,256);for(let o=0;o<3;o++)r.fillStyle=o===1?a:s,r.fillRect(0,o*68,256,56),Re(r,Fi[e],128,o*68+25,224,46,o===1?Pe:de);Re(r,$i[e],123,225,207,33,t),wa(r,i,"#56389955")}function Ha(){let r=267,e=()=>((r=Math.imul(r,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(i,t)=>{let s=document.createElement("canvas");s.width=s.height=256;let a=s.getContext("2d");return[_i,Ui,Bi,Gi,Hi][Math.floor(t/7)](a,t%7,e),s})}var Oa=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Ni=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Oi=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function Na(r){let e=new Image;return e.src=ye("../art/"+r+".webp"),await e.decode(),e}function ji(r,e){let i=Oa[(e+3)%8];r.fillStyle="#23223d",r.fillRect(0,0,256,256),r.lineWidth=3,r.strokeStyle=i,r.setLineDash([11,6]),r.strokeRect(10,10,236,236),r.setLineDash([]),r.fillStyle=i,r.textAlign="center",r.textBaseline="middle",r.font='italic 800 64px "Barlow Condensed"',r.fillText("REMIX",128,117,203),r.font="700 21px Barlow",r.fillStyle="#ffffff",r.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function ja(){let r=new Image;r.src=ye("finish.png");let[e,i]=await Promise.all([Na("ac"),Promise.all(Array.from({length:8},(s,a)=>Na("record-"+a))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),r.decode()]),t=Array.from({length:69},(s,a)=>{let o=document.createElement("canvas");o.width=o.height=256;let n=o.getContext("2d"),l=Oa[a%8],c="#14132d",g=[0,3,6].includes(a%8)?c:"#fff7dd";if(n.fillStyle=l,n.fillRect(0,0,256,256),n.strokeStyle=g,n.lineWidth=6,n.strokeRect(6,6,244,244),n.textAlign="center",n.textBaseline="middle",a<16)n.fillStyle=g,n.font='italic 800 144px "Barlow Condensed"',n.scale(1,1.42),n.fillText(Ni[a],128,87,224);else if(a<24){let b=Oi[a%8];n.fillStyle=g,n.font="400 81px Anton";let h=216/b.length;n.scale(2.4,h/86);for(let m=0;m<b.length;m++)n.fillText(b[m],53,43+1548/h+86*m,88)}else a<32?n.drawImage(i[a-24],0,0,256,256):a<48?(n.clearRect(0,0,256,256),a===32?(n.fillStyle=c,n.beginPath(),n.arc(128,128,117,0,Math.PI*2),n.fill(),n.drawImage(e,26,65,209,130)):a<40?n.drawImage(i[a-33],14,14,228,228):(n.fillStyle=l,n.fillRect(13,39,230,174),n.fillStyle=g,n.font='italic 800 144px "Barlow Condensed"',n.fillText(String(88-a),128,122))):ji(n,a-48);return o});for(let s=0;s<8;s++){let a=document.createElement("canvas");a.width=a.height=256,a.getContext("2d").drawImage(r,0,s*256,256,256,0,0,256,256),t.push(a)}if(t.push(...Ha()),t.length!==$t)throw Error("Unexpected portrait offset");for(let s=0;s<4;s++)t.push(Dt());return t.push(...Ga()),t}var yt={Space:1,ShiftLeft:2,ShiftRight:2,KeyQ:4,KeyF:8,KeyG:16,KeyZ:32,KeyX:64,KeyC:128,KeyV:256,KeyJ:32,KeyK:64,KeyL:128,KeyI:256,Digit1:32,Digit2:64,Digit3:128,Digit4:256},Wi=[1,64,32,128,4,256,8,2,0,0,0,0,0,0,0,0,0],st=(r,e=.15)=>Math.abs(r)>e?(r-Math.sign(r)*e)/(1-e):0,Vt=class{constructor(e,i){this.canvas=e;let t={signal:i};window.addEventListener("keydown",s=>{if(!(s.metaKey||s.ctrlKey||s.altKey)&&((s.code==="F11"||s.code==="F3")&&s.preventDefault(),!(s.code==="Enter"&&this.isMenu()&&s.target instanceof HTMLButtonElement)&&(s.code.startsWith("Arrow")&&this.isMenu()&&s.target instanceof HTMLButtonElement&&s.preventDefault(),!(s.target instanceof HTMLElement&&s.target.matches("input,select,textarea,[contenteditable=true]")&&s.code!=="Escape")&&(!this.isMenu()&&(s.code.startsWith("Arrow")||yt[s.code]||s.code==="Tab")&&s.preventDefault(),!s.repeat)))){let a=this.isMenu();if(this.unlock(),this.command(s.code),a)return;this.isMenu()||(this.keys.add(s.code),this.pressed|=yt[s.code]||0)}},t),window.addEventListener("keyup",s=>this.keys.delete(s.code),t),window.addEventListener("blur",()=>this.clear(),t),e.addEventListener("pointerdown",s=>{this.unlock(),!this.isMenu()&&(e.setPointerCapture(s.pointerId),this.pointer=s.pointerId)},t),e.addEventListener("contextmenu",s=>s.preventDefault(),t),e.addEventListener("pointermove",s=>{if(this.isMenu()||s.pointerId!==this.pointer)return;let a=s.movementX*.0046*this.sensitivity;s.buttons&2?this.orbit+=a:this.look+=a,this.tilt=Math.min(.64,Math.max(-.42,this.tilt+(this.invert?-1:1)*s.movementY*.0033))},t),e.addEventListener("pointerup",()=>{this.pointer=0},t),window.addEventListener("pointerdown",()=>this.unlock(),{...t,once:!0})}canvas;keys=new Set;touch=new Map;held=0;pressed=0;gas=0;turn=0;look=0;orbit=0;tilt=0;joyX=0;joyY=0;gamepad=!1;previousPad=0;pointer=0;invert=!1;sensitivity=1;touchBrake=!1;isMenu=()=>!1;command=()=>{};unlock=()=>{};touchButton(e,i){e.addEventListener("pointerdown",t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),this.touch.set(t.pointerId,i),this.command(i),this.pressed|=yt[i]||0,e.classList.add("held")}),e.addEventListener("lostpointercapture",t=>{this.touch.delete(t.pointerId),e.classList.remove("held")})}joystick(e){let i=e.firstElementChild,t=s=>{let a=e.getBoundingClientRect(),o=(s.clientX-a.x-a.width*.5)/(a.width*.37),n=(s.clientY-a.y-a.height*.5)/(a.height*.37);this.joyX=st(Math.max(-1,Math.min(1,o))),this.joyY=st(Math.max(-1,Math.min(1,-n)));let l=Math.max(1,Math.hypot(o,n));i.style.transform="translate("+o/l*a.width*.3+"px,"+n/l*a.height*.3+"px)"};e.onpointerdown=s=>{e.setPointerCapture(s.pointerId),t(s)},e.onpointermove=s=>{e.hasPointerCapture(s.pointerId)&&t(s)},e.onlostpointercapture=()=>{this.joyX=0,this.joyY=0,i.style.transform=""}}poll(e){let i=navigator.getGamepads?.()?.find(o=>o?.connected),t=0,s=0;if(this.gamepad=!!i,i){i.buttons.forEach((l,c)=>{l.pressed&&(t|=Wi[c]||0,s|=1<<c)});let o=s&~this.previousPad,n=this.isMenu();if(!n)for(let[l,c]of[[9,"Escape"],[8,"KeyM"],[10,"KeyR"],[11,"KeyE"],[12,"KeyE"],[13,"KeyH"],[14,"BracketLeft"],[15,"BracketRight"]])o&1<<l&&this.command(c);n?(o&1&&this.command("Enter"),o&514&&this.command("Escape"),o&16384&&this.command("ArrowLeft"),o&32768&&this.command("ArrowRight"),o&4096&&this.command("ArrowUp"),o&8192&&this.command("ArrowDown")):(this.look+=st(i.axes[2]||0)*e*2.63*this.sensitivity,this.tilt=Math.max(-.42,Math.min(.64,this.tilt+st(i.axes[3]||0)*e*(this.invert?-1:1))),o&&this.unlock()),this.previousPad=s}else this.previousPad=0;if(this.isMenu())return;for(let o of this.keys)t|=yt[o]||0;for(let o of this.touch.values())t|=yt[o]||0;this.pressed|=t&~this.held,this.held=t;let a=(o,n)=>+(this.keys.has(o)||this.keys.has(n));this.turn=Math.min(1,Math.max(-1,a("KeyD","ArrowRight")-a("KeyA","ArrowLeft")+st(i?.axes[0]||0)+this.joyX)),this.gas=Math.min(1,Math.max(-1,a("KeyW","ArrowUp")-a("KeyS","ArrowDown")-st(i?.axes[1]||0)+this.joyY)),this.pointer||(this.orbit*=Math.exp(-e*7),this.tilt*=Math.exp(-e*2.2))}clear(){this.keys.clear(),this.touch.clear(),this.held=this.pressed=this.gas=this.look=this.turn=this.joyX=this.joyY=this.pointer=0}};var se=(r,e,i)=>Math.min(i,Math.max(e,r)),La=(r,e,i,t)=>r+(e-r)*(1-Math.exp(-i*t)),Ma=r=>Math.atan2(Math.sin(r),Math.cos(r)),qt=class{yaw=0;y=0;arm=4.85;boost=0;first=!0;fov=66;reduced=!1;update(e,i,t,s){let a=e.rider,o=a[f.speed],n=this.first||t>.5;this.first=!1;let l=a[f.yaw]+i.orbit;this.yaw=n?l:this.yaw+Ma(l-this.yaw)*(1-Math.exp(-t*(i.pointer?20:9.7)));let c=this.yaw;this.y=n?a[f.y]:La(this.y,a[f.y],a[f.vy]<0?12:16,t),this.boost=La(this.boost,a[f.boosted],7,t);let g=4.98+o*.038+this.boost*.39+(s<1?1.19:0),b=-Math.sin(c),h=Math.cos(c),m=.209+i.tilt,u=a[f.x],v=a[f.z],d=this.y+1.26,p=g,y=e.world;for(let M=0;M<8*e.count;M+=8){if(y[M]!==1&&y[M]!==6)continue;let G=0,C=p;for(let R=0;R<3;R++){let x=R===0?u:R===1?d:v,L=R===0?b:R===1?m:h,E=y[M+4+R]*.5+.115,j=y[M+1+R]-x;if(Math.abs(L)<1e-4){if(Math.abs(j)>E){C=-1;break}continue}let I=(j-E)/L,$=(j+E)/L;G=Math.max(G,Math.min(I,$)),C=Math.min(C,Math.max(I,$))}C>=G&&G>.1&&(p=Math.min(p,Math.max(.48,G-.12)))}this.arm=n?p:Math.min(p,La(this.arm,p,8,t));let S=Math.max(d+m*this.arm,a[f.y]+.32),A=Math.atan2(S-this.y-1.38,this.arm+1.4)+.028+.024*se(-a[f.vy]/10,0,1),k=(this.fov+(this.reduced?0:se(o*.32,0,8)+this.boost*5))*.01745329;return e.frame(u+b*this.arm,S,v+h*this.arm,c,A,s,k,36)}};function Wa(r,e,i,t){let s=e*r[3]+i*r[7]+t*r[11]+r[15],a=(e*r[0]+i*r[4]+t*r[8]+r[12])/s,o=(e*r[1]+i*r[5]+t*r[9]+r[13])/s;return{x:.5+a*.5,y:.5-o*.5,w:s}}var Za=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var nt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Va=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],qa=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var kt=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],za=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function wt(r){let e=r.gates.length?r.kind===3||r.kind===4?"Visit and light "+r.gates.length+(r.gates.length===1?" mural":" murals"):"Pass "+r.gates.length+" gates in order":"",i=r.goal?za[r.goal]+" \xD7 "+r.target.toLocaleString("en-US"):"";return[e,i].filter(Boolean).join("  /  ")}var Qt=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function Yt(r){let e=F[r];return[e.x,r===6?16:0,e.z+(r===6?93:97)]}var xt=(r,e)=>{let i=Za[r],t=i.markers.find(s=>s.kind===10&&s.id===e);return[t.x+i.x,t.y,t.z+i.z,6.4,e+1]},Lt=Array.from({length:7},(r,e)=>[xt(e,0),xt(e,1),xt(e,2)]);function Y(r,e,i,t=6.9,s=-1){let a=F[r];return[a.x+e,s,a.z+i,t,0]}var Vi=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function qi(r,e){if(e===1)return Vi[r].map(([s,a])=>Y(r,s,a,7.8));let i=[80,61,42,21,0,-27,-52,-76,-101,-124],t=r===1||r===4;return i.slice(0,e===2?8:10).map((s,a)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][a]:t?-Math.min(5,a):0;return Y(r,o,s,e===3?4.3:7)})}var Qi=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],Yi=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function Xt(r,e,i,t,s,a,o,n=-1,l=-1){let[c,g,b=0,h=0,m=-1]=s,u=m===4?[xt(i,0)]:m===5?[xt(i,1)]:m===6?Lt[i]:m>=0?qi(i,m):[];return{id:r,title:e,zone:i,speaker:t,line:a,ending:o,kind:c,seconds:g,goal:b,target:h,gates:u,start:Yt(i),yaw:0,chapter:n,index:l}}var he=nt.flatMap(([,r,e],i)=>e.map(([t,s,a,o],n)=>{let l=[[0,n===0&&i===0?88:62,0,0,0],[2,85+i*4,0,0,1],[3,160,0,0,4],Qi[r],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return Xt("chapter-"+i+"-"+n,s,r,t,l[n],a,o,i,i*7+n)})),Xi=[[Y(6,0,64),Y(6,0,106),Y(1,0,-117),Y(1,-4,-78),Y(1,-4,-31),Y(1,2,-8),Y(1,3,37),Y(1,0,77)],[Y(1,0,79),Y(1,-4,42),Y(1,1,12),Y(1,0,-46),Y(1,0,-95),Y(1,0,-122),Y(1,-8,-97),Y(1,-8,-30),Y(1,-8,15),Y(1,1,35),Y(1,0,94),Y(1,0,130),Y(0,0,-100),Y(0,0,-55),Y(0,0,0),Y(0,0,77)],[0,1,6].flatMap((r,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(i=>Y(r,0,i,10)))];for(let r=0;r<3;r++){let[e,i,t,s]=Va[r],a=Xt("finale-"+r,i,[6,1,0][r],e,[r===1?7:10,[150,210,280][r],r===2?1:0,r===2?3e3:0],t,s,7,49+r);a.gates=Xi[r],r===0&&(a.start=[0,16,-560],a.yaw=Math.PI),he.push(a)}var De=qa.flatMap((r,e)=>r.map((i,t)=>{let s=Yi[t].slice();s[3]&&(s[3]+=Math.floor((s[3]||0)*e*.085));let a=[9,2,6,5,3,10,7][e],o=Qt[s[0]];return Xt("side-"+e+"-"+t,i,e,a,s,o,"That one goes on the wall at "+F[e].local+". Come by any time to beat it.")})),Qa=[...he,...De];function Kt(r){let e=r.points[0],i=r.points[1],t=n=>(e[0]-n.x)**2+(e[2]-n.z)**2,s=F.findIndex(n=>t(n)===Math.min(...F.map(t))),a=0;for(let n of JSON.stringify(r))a=Math.imul(a,31)+n.charCodeAt(0)|0;let o=Xt("custom-"+(a>>>0),r.name,s,0,[r.kind,r.seconds,r.kind===1?1:0,r.kind===1?r.target:0],Qt[r.kind],"New ink on the route map.");return o.gates=r.points.slice(1).map(([n,l,c])=>[n,l,c,5.2,0]),o.start=e,o.yaw=Math.atan2(i[0]-e[0],e[2]-i[2]),o}function Jt(r){if(!r||typeof r!="object")return!1;let e=r;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&i[1]>=-4&&i[1]<=105&&F.some(t=>Math.abs(i[0]-t.x)<=144&&Math.abs(i[2]-t.z)<=144))}function ea(r,e){let i=new TextEncoder().encode(JSON.stringify(e)),t="";for(let s of i)t+=String.fromCharCode(s);return"AC1-"+r+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function ta(r,e){let i="AC1-"+r+"-",t=e.trim();if(!t.startsWith(i)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let s=atob(t.slice(i.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,a=>a.charCodeAt(0))))}var ue=r=>String(r).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function _e(r){return Math.floor(r).toString().padStart(2,"0")}function ot(r){return Math.floor(r/60)+":"+_e(Math.floor(r)%60)+"."+_e(r%1*100)}function aa(r){let e=Math.ceil(Math.max(0,r));return Math.floor(e/60)+":"+_e(e%60)}var Xa=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],Ka=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],Ja=["Anton","Barlow Condensed","Barlow"],Ya=r=>typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r),Sa=(r,e)=>Number.isInteger(r)&&r>=0&&r<e;function zt(r){if(!r||typeof r!="object")return!1;let e=r;if(typeof e.name!="string"||e.name.length>28||!Ya(e.bg)||!Sa(e.media,Ka.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let i=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(s=>s&&Sa(s.tool,Xa.length)&&Ya(s.ink)&&Number.isFinite(s.size)&&s.size>0&&s.size<=88&&(!("text"in s)||typeof s.text=="string"&&s.text.length<=36)&&(!("font"in s)||Sa(s.font,3))&&Array.isArray(s.coords)&&s.coords.length>=4&&s.coords.length%2===0&&(i+=s.coords.length)<=7200&&s.coords.every(a=>Number.isFinite(a)&&a>=-256&&a<=512)))}function Ki(r,e,i,t,s){r.beginPath();for(let a=0;a<20;a++){let o=a*Math.PI/10-.19,n=a%2?.53:1;r.lineTo(e+Math.cos(o)*n*t,i+Math.sin(o)*n*s)}r.closePath(),r.fill()}function Ji(r,e){let i=e.coords,[t,s,a,o]=i,n=a-t,l=o-s;switch(r.save(),r.fillStyle=r.strokeStyle=e.ink,r.lineWidth=e.size,r.lineCap="round",r.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(r.globalCompositeOperation="destination-out"),r.beginPath(),r.moveTo(t,s);for(let c=2;c<i.length;c+=2)r.lineTo(i[c],i[c+1]);r.stroke(),i.length===4&&Math.hypot(n,l)<1&&(r.beginPath(),r.arc(t,s,e.size*.5,0,2*Math.PI),r.fill());break;case 2:r.beginPath(),r.ellipse(t,s,Math.abs(n)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),r.fill();break;case 3:r.fillRect(t,s,n||e.size*2,l||e.size*2);break;case 4:Ki(r,t,s,Math.abs(n)||e.size*2,Math.abs(l)||e.size*2);break;case 5:r.translate(t,s),r.scale((Math.abs(n)||e.size)/32,(Math.abs(l)||e.size)/32),r.beginPath(),r.moveTo(7,-39),r.lineTo(-30,9),r.lineTo(-3,7),r.lineTo(-16,47),r.lineTo(30,-11),r.lineTo(6,-8),r.lineTo(26,-39),r.fill();break;case 6:r.translate(t,s),r.rotate(Math.abs(n)>8?Math.atan2(l,n):0),r.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+Ja[e.font||0]+'"',r.textAlign="center",r.textBaseline="middle",r.fillText(e.text||"AC",0,0,242);break}r.restore()}function Mt(r,e){let i=r.getContext("2d"),t=r.width/256;i.save(),i.resetTransform(),i.scale(t,t),i.clearRect(0,0,256,256),i.fillStyle=e.bg,i.fillRect(0,0,256,256);let s=document.createElement("canvas");s.width=s.height=r.width;let a=s.getContext("2d");a.scale(t,t);for(let o of e.layers)if(o.visible){a.clearRect(0,0,256,256);for(let n of o.marks)Ji(a,n);e.media===1&&(i.shadowColor="#fff",i.shadowBlur=t*3.8),e.media===4&&(i.shadowColor="#03edff",i.shadowBlur=t*9),i.drawImage(s,0,0,256,256)}if(i.shadowBlur=0,e.media===2){i.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let n=1;n<256;n+=4)i.beginPath(),i.arc(o,n,1.2,0,7),i.fill()}else if(e.media===3||e.media===5){i.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)i.fillRect(0,o,256,2)}else e.media===6&&(i.strokeStyle="#ffeb17",i.lineWidth=7,i.setLineDash([12,6]),i.strokeRect(6,6,244,244));i.restore()}function ra(r=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][r%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][r%7],media:r%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:r%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1}]}]}}var ia=(r,e)=>r.map((i,t)=>`<option value="${t}" ${t===e?"selected":""}>${ue(i)}</option>`).join("");function ei(r,e,i,t,s){let a=structuredClone(e),o=a.layers.length-1,n=0,l,c="#fff6e4",g=14,b="PRISM",h=1,m=[],u=[],v=()=>{m.push(structuredClone(a)),m.length>36&&m.shift(),u.length=0};r.innerHTML=`<div class="workshop">
  <div class="paper"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${ue(a.name)}"><select aria-label="Style">${ia(Ka,a.media)}</select></div>
  <div class="ink-tools">${Xa.map((I,$)=>`<button data-tool="${$}">${I}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${ia(Ja,h)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${c}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${Ta.map((I,$)=>`<button data-color="${St(I)}" title="${sa[$]}" aria-label="${sa[$]}" style="background:${St(I)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let d=I=>r.querySelector(I),p=d("canvas"),y=d("output"),S=d("textarea"),A=d("[type=color]"),k=d('[aria-label="Print name"]'),M=d(".layers"),G=d("[aria-label=Style]"),C=d(".library");C.innerHTML=ia([...i.map(I=>I.name),...Array.from({length:7},(I,$)=>"Sample \u2022 "+ra($).name)],0);let R=()=>{o=Math.min(o,a.layers.length-1),M.innerHTML=ia(a.layers.map((I,$)=>"Layer "+($+1)+(I.visible?"":" (hidden)")),o),k.value=a.name,G.value=String(a.media),d("[data-ink=visible]").textContent=a.layers[o].visible?"Hide":"Show",d(".words").hidden=n!==6;for(let I of r.querySelectorAll("[data-tool]"))I.setAttribute("aria-pressed",String(Number(I.dataset.tool)===n));for(let I of r.querySelectorAll("[data-color]"))I.setAttribute("aria-pressed",String(I.dataset.color===c));d("[data-ink=undo]").disabled=!m.length,d("[data-ink=redo]").disabled=!u.length,Mt(p,a)};k.oninput=()=>a.name=k.value,G.onchange=()=>{v(),a.media=+G.value,R()},A.oninput=()=>{c=A.value,R()},M.onchange=()=>{o=+M.value,R()};let x=d("[type=range]");x.oninput=()=>g=+x.value;let L=d("[aria-label=Caption]");L.oninput=()=>b=L.value;let E=d("[aria-label=Font]");E.onchange=()=>h=+E.value;let j=I=>{let $=p.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(I.clientX-$.left)/$.width))),Math.max(-48,Math.min(304,Math.round(256*(I.clientY-$.top)/$.height)))]};p.onpointerdown=I=>{if(I.preventDefault(),l)return;let $=a.layers[o];if(!$.visible){y.textContent="Show this layer to draw on it.";return}if($.marks.length>=200||a.layers.flatMap(q=>q.marks).reduce((q,z)=>q+z.coords.length,0)>6300){y.textContent="This sheet is full. Try undoing a stroke.";return}p.setPointerCapture(I.pointerId),v();let N=j(I);l={tool:n,ink:c,size:g,coords:[...N,...N]},n===6&&(l.text=b,l.font=h),$.marks.push(l),Mt(p,a)},p.onpointermove=I=>{if(!l||!p.hasPointerCapture(I.pointerId))return;let[$,N]=j(I),q=l.coords;if(l.tool===0||l.tool===7){if(q.length>=840||Math.hypot($-q[q.length-2],N-q[q.length-1])<1.3)return;q.push($,N)}else q[2]=$,q[3]=N;Mt(p,a)},p.onlostpointercapture=()=>{l=void 0,R()},r.querySelector(".workshop").onclick=async I=>{let $=I.target.closest("button");if(!$||l)return;$.dataset.tool&&(n=+$.dataset.tool),$.dataset.color&&(A.value=c=$.dataset.color);let N=$.dataset.ink;if(N==="save"){a.name=a.name.trim()||"Bay print",zt(a)?s(a):y.textContent="This print is too large to save. Undo a few strokes.";return}if(N==="code"){let z=d(".exchange");z.hidden=!z.hidden,z.hidden||(S.value=ea("art",a),S.select())}if(N==="copy"){S.select();try{await navigator.clipboard.writeText(S.value),y.textContent="Art code copied."}catch{y.textContent="Use Copy on the selected code."}}if(N==="paste")try{let z=ta("art",S.value);if(!zt(z))throw Error();v(),a=z,o=a.layers.length-1,y.textContent="Print loaded."}catch{y.textContent="That art code is invalid or incomplete."}if(N==="open"&&(v(),a=structuredClone(i[+C.value]||ra(+C.value-i.length)),o=a.layers.length-1),N==="undo"&&m.length&&(u.push(a),a=m.pop()),N==="redo"&&u.length&&(m.push(a),a=u.pop()),N==="fill"&&(v(),a.bg=c),N==="clear"&&(v(),a.layers[o].marks=[]),N==="visible"){v();let z=a.layers[o];z.visible=!z.visible}N==="add"&&a.layers.length<6&&(v(),a.layers.push({visible:!0,marks:[]}),o=a.layers.length-1),N==="delete"&&a.layers.length>1&&(v(),a.layers.splice(o,1));let q=N==="up"?1:N==="down"?-1:0;q&&a.layers[o+q]&&(v(),a.layers.splice(o+q,0,a.layers.splice(o,1)[0]),o+=q),R()},R()}var Tt={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100},Ta=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],sa=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],ze=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],ii={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},er=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function qe(r){return ii[r]||sa}var ri=ze.reduce((r,[e])=>r+qe(e).length,0),St=r=>"#"+r.toString(16).padStart(6,"0");function Aa(r,e){if(r==="skin")return er[e];if(!ii[r])return Ta[e]}function Qe(r,e){if(r==="skin"||r==="expression"||r==="eyes"||r==="style"||e<3||r==="graphic"&&e===15)return 0;let i=ze.findIndex(([t])=>t===r);return Math.max(1,Math.round((e-2)*(.89+i%5*.27)+i%3))}function ti(){return{v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Tt},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var ai="afterglow-circuit:1",na=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),oa=class{data=ti();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let i=this.storage.getItem(ai);if(!i){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}let t=JSON.parse(i);if(t.v!==1)throw Error("This save was written by a different version.");let s=ti();for(let a of["skater","total","best","far","minutes","latestZone","lastTrack"])Number.isFinite(t[a])&&t[a]>=0&&(s[a]=t[a]);if(we[s.skater]||(s.skater=0),(s.latestZone>6||!Number.isInteger(s.latestZone))&&(s.latestZone=0),Array.isArray(t.chips)&&(s.chips=Array.from(new Set(t.chips.filter(a=>Number.isInteger(a)&&a>=0&&a<126)))),Array.isArray(t.visits)&&(s.visits=t.visits.filter(a=>Number.isInteger(a)&&a>=0&&a<7)),Array.isArray(t.seen)&&(s.seen=t.seen.filter(a=>typeof a=="string")),Array.isArray(t.courses)&&(s.courses=t.courses.filter(Jt).slice(-16)),Array.isArray(t.designs)&&(s.designs=t.designs.filter(zt).slice(-12)),na(t.murals)&&(s.murals=Object.fromEntries(Object.entries(t.murals).filter(([a,o])=>Number.isInteger(+a)&&+a>=0&&+a<21&&zt(o)))),na(t.outfits)&&(s.outfits=t.outfits),na(t.records)&&(s.records=t.records),na(t.settings))for(let a of Object.keys(Tt)){let o=t.settings[a];typeof Tt[a]==typeof o&&(typeof o!="number"||Number.isFinite(o))&&Object.assign(s.settings,{[a]:o})}s.story=!!t.story,this.data=s}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(ai,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=he.findIndex(i=>!this.data.records[i.id]);return e<0?he.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(ut),i=we[this.active],t=i.colors;for(let[l,c]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[V[c]]=t[l];e[V.style]=i.fit[0],e[V.hat]=i.fit[1],e[V.bag]=i.fit[2],e[V.build]=i.fit[3],e[V.graphic]=this.active%8,e[V.trail]=t[5],e[V.gloves]=t[6];let[s,a,o,n]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[V.person]=this.active,e[V.cut]=s,e[V.hem]=a,e[V.expression]=o,e[V.pins]=n,(this.active===0||this.active===5)&&(e[V.shirt]=1447216),[0,7,10].includes(this.active)||(e[V.phones]=0),e[V.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[V.gear]=3);for(let[l]of ze){let c=this.data.outfits[this.active]?.[l];Number.isInteger(c)&&c>=0&&c<qe(l).length&&this.rep>=Qe(l,c)&&(e[V[l]]=Aa(l,c)??c)}return e}apply(e,i){i.set(this.look);let[t,s,a,o,n,l]=we[this.active].stats;e[f.push]=t,e[f.steer]=s,e[f.lift]=a,e[f.glide]=o,e[f.style]=n,e[f.surefoot]=l,e[f.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[f.assist]=this.settings.assist,e[f.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,i)=>[0,1,2].reduce((t,s)=>t|(this.data.murals[i*3+s]?1<<s:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var tr=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function la(r,e){return tr[r]?.[e-2]}var ar=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],ca=class{constructor(e,i){this.k=e;this.player=i;this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;trail=[];ghost=[];samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return la(e.zone,this.gate[4])}approach(e=this.approachStep){let i=this.event,t=this.guide?.via[e];if(!i||!t)return;let s=F[i.zone];return[s.x+t[0],t[2]??0,s.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,va.length)}get pending(){return this.event!==void 0&&this.state[D.launch]===0}get gate(){return this.event?.gates[this.state[D.reached]]}get key(){return"afterglow:ghost:"+(this.event?.id||"")}start(e,i=!1){this.approachStep=0,this.event=e,this.trail=[],this.ghost=[],this.samples=0,this.newChips.clear(),this.replay=i;let t=this.state;t.set(va),t[D.kind]=e.kind,t[D.goal]=e.goal,t[D.target]=e.target,t[D.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[D.pressure]=this.player.settings.difficulty,t[D.rhythm]=be[e.zone+7].bpm,t[D.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[D.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let s=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,s.length).set(s),this.count=e.gates.length;try{let o=JSON.parse(this.player.storage?.getItem(this.key)||"[]");Array.isArray(o)&&o.length<9e4&&o.every(Number.isFinite)&&(this.ghost=o)}catch{}let a=this.player.data.records[e.id];(i||e.kind===5)&&a&&a.time>0&&(t[D.limit]=a.time)}chip(e){this.newChips.add(e),this.state[D.chips]=this.newChips.size}tick(e,i){if(!this.event)return;let t=this.state;if(i&&(t[D.launch]=1),!t[D.launch])return;let s=t[D.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[D.reached]>s&&(this.approachStep=0),t[D.reached]>s&&t[D.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.samples++%12===0&&this.trail.length<89e3){let a=this.k.rider;this.trail.push(Math.round(a[f.x]*50),Math.round(a[f.y]*50),Math.round(a[f.z]*50),Math.round(a[f.yaw]*100),a[f.mode])}}finish(){let e=this.event;if(!e)return;let i=this.state;if(!i[D.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,s=i[D.outcome]===1,a=i[D.elapsed],o=Math.floor(this.k.rider[f.bank]),n=i[D.best_chain],l=t.records[e.id],c=s&&(!l||(e.gates.length>0?a<l.time:o>l.score)),g=this.player.rep;if(c&&(t.records[e.id]={score:o,time:a,chain:n,skater:this.player.active},e.gates.length))try{this.player.storage?.setItem(this.key,JSON.stringify(this.trail))}catch{}return s&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:s,personal:c,why:s?e.ending:ar[-i[D.outcome]-1],elapsed:a,score:o,chain:n,rep:this.player.rep-g}}describe(){let e=this.event,i=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,i[D.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+za[e.goal]+" "+Math.floor(i[D.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-i[D.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(i[D.alert]*100)+"%"),t}draw(e,i,t){if(!this.event)return;let s=this.state,a=this.event,o=this.guide;if(o&&this.gate){let l=this.gate;Math.hypot(l[0]-i[f.x],l[2]-i[f.z])<12&&Math.abs(l[1]-i[f.y])<3.5&&(this.approachStep=o.via.length);for(let g=this.approachStep;g<o.via.length;g++){let[b,h,m]=this.approach(g);Math.hypot(b-i[f.x],m-i[f.z])<6.4&&Math.abs(i[f.y]-h)<6&&(this.approachStep=g+1)}let c=this.approach();if(c){let[g,b,h]=c,m=this.approach(this.approachStep+1)??l,u=Math.atan2(g-m[0],h-m[2]);for(let v of[-1,1]){let d=v*.43;e.part(0,g+Math.cos(u)*d,b+.53+.13*Math.sin(t*3),h-Math.sin(u)*d,1.36,.23,.36,3866603,12,u-v*.79)}e.part(7,g,b+.095,h,3,.46,3,3866603,12)}}for(let l=s[D.reached];l<Math.min(a.gates.length,s[D.reached]+3);l++){let[c,g,b]=a.gates[l],h=l===s[D.reached],m=g===-1?a.zone===6&&b<-475&&b>-675?16:0:g,u=h?16772096:2157311,v=Math.atan2(i[f.x]-c,i[f.z]-b),d=h?1.5:.79,p=m+2.1+Math.sin(t*4+l)*.21;if(e.part(21,c,p,b,d,d,.39,u,12,v,0,t*.88),e.part(7,c,m+.115,b,h?5.2:3.2,.52,h?5.2:3.2,u,12),h){for(let y of[-1,1])e.part(5,c+Math.cos(v)*y*2.77,m+1.87,b-Math.sin(v)*y*2.77,.09,3.78,.09,u,12);e.part(7,c,p,b,3.15,2.1,3.15,u,12,v,Math.PI/2)}}if(a.kind===7){let l=s[D.drone_x],c=s[D.drone_z],g=i[f.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,g,c,1.57,.73,.97,3418183),e.part(4,l,g,c,1.22,.24,1.22,16716604,12);for(let b of[-1,1])e.part(7,l+b,g+.16,c,1.08,1.37,1.08,16721994,12,0,.09)}let n=Math.floor(s[D.elapsed]*10)*5;if(n+4<this.ghost.length){let l=this.ghost[n]/50,c=this.ghost[n+1]/50,g=this.ghost[n+2]/50;if(Math.hypot(l-i[f.x],g-i[f.z])>1.13){e.part(2,l,c+1.67,g,.39,.44,.42,7732991,12),e.part(12,l,c+1.17,g,.49,.67,.334,2537727,12,-this.ghost[n+3]/100);for(let b of[-1,1])e.part(14,l+b*.125,c+.47,g,.162,.84,.19,6945535,12);e.part(21,l,c+2.35,g,.45,.45,.32,16777215,12)}}}};var fa=class{constructor(e,i){this.city=e;this.run=i}city;run;tiles=new Map;tile(e){let i=e.data.index,t=F[i];if(this.tiles.has(i))return this.tiles.get(i);let s=document.createElement("canvas");s.width=s.height=864;let a=s.getContext("2d");a.scale(3,3),a.translate(144-t.x,144-t.z),a.fillStyle="#373655",a.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let n of[0,1,2])for(let l=0;l<o.length;l+=8){let[c,g,b,h,m,u,v]=o.subarray(l,l+7);if(c>6||c===0||m*v>42800&&c!==3)continue;let d=c===3;if(n===(d?2:c===1?0:1))if(a.beginPath(),d)a.strokeStyle="#f4b724",a.lineWidth=.88,a.moveTo(g,h),a.lineTo(m,v),a.stroke();else if(c===1){if(b+u/2<.02)continue;a.fillStyle=u<1?"#494b71":u<4?"#807c9f":"#141431",a.fillRect(g-m/2,h-v/2,m,v),a.lineWidth=.37,a.strokeStyle="#8886ad",a.strokeRect(g-m/2,h-v/2,m,v)}else a.fillStyle=c===5?"#fff179":c===2?"#c070a0":"#687da7",a.fillRect(g-m/2,h-v/2,m,v)}return a.strokeStyle=t.color,a.lineWidth=.65,a.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(i,s),s}draw(e,i,t,s,a=-1,o){let n=e.getContext("2d"),l=e.width/2,c=a<0,g=c?i[f.x]:F[a].x,b=c?i[f.z]:F[a].z;n.save(),n.fillStyle="#0b5383",n.fillRect(0,0,e.width,e.height),n.translate(l,l),n.rotate(-s),n.scale(l/t,l/t),n.translate(-g,-b);let h=t/80,m=this.run.player,u=this.run.event;for(let v of this.city.zones.values()){let d=F[v.data.index];Math.abs(d.x-g)>144+t*1.5||Math.abs(d.z-b)>144+t*1.5||n.drawImage(this.tile(v),d.x-144,d.z-144,288,288)}for(let v of this.city.zones.values())for(let d of v.spots){if(Math.abs(g-d.x)>t*1.5||Math.abs(b-d.z)>t*1.5)continue;let p=d.zone*18+d.id;if(d.type===10){let y=m.data.murals[d.zone*3+d.id];n.save(),n.translate(d.x,d.z),n.rotate(.7854),n.lineWidth=h*1.1,n.strokeStyle="#0e1329",n.fillStyle=y?"#61ff82":"#16f8ed",n.fillRect(-h*4,-h*4,h*8,h*8),n.strokeRect(-h*4,-h*4,h*8,h*8),y||(n.fillStyle="#0e1329",n.fillRect(-1.81*h,-1.81*h,3.62*h,3.62*h)),n.restore()}else(u?.goal===11?this.run.newChips.has(p):m.data.chips.includes(p))||(n.fillStyle=d.type===12?"#fc62ca":"#fbfcfe",n.beginPath(),n.arc(d.x,d.z,h*(d.type===12?2.38:1.77),0,Math.PI*2),n.fill())}if(u){let v=this.run.state[D.reached];n.beginPath(),n.moveTo(i[f.x],i[f.z]);let d=this.run.guide;if(d){for(let y=this.run.approachStep;y<d.via.length;y++){let[S,,A]=this.run.approach(y);n.lineTo(S,A)}n.strokeStyle="#57ffe5",n.lineWidth=h*1.6,n.setLineDash([h*3,h*2]),n.stroke(),n.setLineDash([]);let p=this.run.approach(d.via.length-1);n.beginPath(),n.moveTo(p&&this.run.approach()?p[0]:i[f.x],p&&this.run.approach()?p[2]:i[f.z])}for(let p=v;p<u.gates.length;p++)n.lineTo(u.gates[p][0],u.gates[p][2]);n.strokeStyle="#ffef54",n.lineWidth=h*1.45,n.setLineDash([h*3,h*2]),n.stroke(),n.setLineDash([]);for(let p=v;p<u.gates.length;p++){let y=u.gates[p];n.beginPath(),n.arc(y[0],y[2],h*(p===v?5:2.4),0,Math.PI*2),n.fillStyle=p===v?"#ffeb00":"#38ccff",n.fill()}u.kind===7&&(n.fillStyle="#ff252e",n.beginPath(),n.arc(this.run.state[D.drone_x],this.run.state[D.drone_z],4*h,0,Math.PI*2),n.fill())}else o&&(n.beginPath(),n.arc(o[0],o[2],4.7*h,0,Math.PI*2),n.fillStyle="#ffea04",n.fill());n.translate(i[f.x],i[f.z]),n.rotate(i[f.yaw]),n.scale(h,h),n.beginPath(),n.moveTo(0,-11),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.lineJoin="round",n.strokeStyle="#111127",n.lineWidth=3,n.stroke(),n.fillStyle="#ffeb00",n.fill(),n.restore()}};function Oe(r,e,i=1){let t=r.createGain();return t.gain.value=i,t.connect(e),t}var da=class{constructor(e,i){this.player=e;this.index=this.zone=i}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};unlock(){if(!(this.stopped||this.fault)){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}if(window.AudioContext)try{let e=this.ctx=new AudioContext({latencyHint:"interactive"}),i=e.createDynamicsCompressor();i.threshold.value=-7,i.ratio.value=5,i.connect(e.destination),this.effects=Oe(e,i,0),this.music=Oe(e,i,0);let t=Oe(e,this.music,.84),s=e.createBiquadFilter();s.type="highpass",s.frequency.value=740;let a=e.createDynamicsCompressor();a.threshold.value=-37,a.ratio.value=6,this.lift=Oe(e,this.music,0),this.ambience=Oe(e,this.music,0);let o=e.createDelay(.5);o.delayTime.value=.18;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=790,t.connect(s).connect(a).connect(this.lift),t.connect(o).connect(n).connect(this.ambience),this.analyze=e.createAnalyser(),this.analyze.fftSize=128,t.connect(this.analyze),this.decks=[0,1].map(()=>{let m=new Audio;m.preload="none",m.setAttribute("playsinline","");let u=Oe(e,t,0);return e.createMediaElementSource(m).connect(u),m.onended=()=>{m===this.decks[this.side].media&&this.next(1,!1)},{media:m,volume:u}});let l=this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate),c=l.getChannelData(0),g=317;for(let m=0;m<c.length;m++)g=Math.imul(g,1664525)+1013904223>>>0,c[m]=(g/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*m/e.sampleRate));let b=e.createBufferSource();b.buffer=l,b.loop=!0;let h=this.rumble=e.createBiquadFilter();h.type="bandpass",h.Q.value=1.8,this.wheels=Oe(e,this.effects,0),b.connect(h).connect(this.wheels),b.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let i=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:i.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:i.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,i,t=!1){!t&&e===this.zone&&i===this.task||(this.zone=e,this.task=i,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(i?7:this.player.lights[e]===7?14:0))))}next(e,i=!0){i&&(this.manual=!0),this.tune(i||this.manual?(this.index+be.length+e)%be.length:(this.index+7)%be.length)}tune(e,i=!1){if(e===this.index&&!i&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let s=this.decks[this.side];this.side=1-this.side;let a=this.decks[this.side],o=be[e];a.media.src=ye("../radio/"+o.file+".mp3"),a.volume.gain.cancelScheduledValues(t.currentTime),a.volume.gain.setValueAtTime(0,t.currentTime);let n=this.side;a.media.play().then(()=>{if(this.stopped||n!==this.side||this.index!==e)return;let l=t.currentTime,c=i?.36:1.35;a.volume.gain.linearRampToValueAtTime(1,l+c),s.volume.gain.cancelScheduledValues(l),s.volume.gain.setValueAtTime(s.volume.gain.value,l),s.volume.gain.linearRampToValueAtTime(0,l+c),this.song(e),window.setTimeout(()=>{!this.stopped&&n===this.side&&s.media.pause()},(c+.12)*1e3)}).catch(()=>{})}hit(e,i,t,s=!1,a=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let n=Oe(o,this.effects,0),l=o.currentTime;if(n.gain.linearRampToValueAtTime(.001,l),n.gain.linearRampToValueAtTime(i,l+.007),n.gain.exponentialRampToValueAtTime(1e-4,l+t),s){let c=o.createOscillator();c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(e*a,l+t),c.connect(n),c.start(l),c.stop(l+t+.01)}else{let c=o.createBufferSource();c.buffer=this.noise;let g=o.createBiquadFilter();g.type="bandpass",g.Q.value=1.6,g.frequency.value=e,g.frequency.exponentialRampToValueAtTime(e*a,l+t),c.connect(g).connect(n),c.start(l,Math.random()),c.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,i,t,s){let a=this.ctx;if(!a||this.fault||this.stopped)return;let o=a.currentTime,n=e[f.mode],l=se(e[f.speed]/26,0,1),c=n!==1&&n!==6;this.wheels.gain.setTargetAtTime(c?l*(n===2?.25:n===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(n===2?2630:n===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[f.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(s*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[f.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[f.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[f.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[f.serial]&&e[f.last]!==39&&(e[f.last]===58||e[f.last]===55?this.sparkle():e[f.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[f.land_count],this.lastFail=e[f.fail_count],this.lastJump=e[f.jump_count],this.lastSerial=e[f.serial];let g=this.decks[this.side].media;this.decks[1-this.side].media!==g&&g.duration-g.currentTime<1.68&&!g.paused&&this.next(1,!1),this.tempo+=i,c&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var ha=class{constructor(e,i,t){this.hud=e;this.chase=i;let s=this.panel;s.id="photo",s.hidden=!0,s.setAttribute("aria-label","Photo mode"),e.host.append(s);let a=e.input.canvas;a.addEventListener("pointerdown",o=>{this.active&&(this.pointer=o.pointerId,this.lastX=o.clientX,this.lastY=o.clientY,a.setPointerCapture(o.pointerId),a.focus())},{signal:t}),a.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),a.addEventListener("pointermove",o=>{if(!this.active||o.pointerId!==this.pointer)return;let n=(o.clientX-this.lastX)/a.clientWidth,l=(o.clientY-this.lastY)/a.clientHeight;this.lastX=o.clientX,this.lastY=o.clientY,o.buttons&2||o.shiftKey?(this.pan=se(this.pan-n*this.range*1.4,-12,12),this.lift=se(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=n*5.1,this.pitch=se(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),a.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=se(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),s.oninput=o=>{let n=o.target;if(n.dataset.param&&(Object.assign(this,{[n.dataset.param]:+n.value}),this.sync()),n.name==="weather"&&(this.weather=+n.value,this.dirty=!0),n.name==="subject"&&(this.subject=n.checked,this.dirty=!0),n.dataset.effect!==void 0){let l=1<<Number(n.dataset.effect);this.flags=n.checked?this.flags|l:this.flags&~l,this.dirty=!0}},s.onclick=o=>{let n=o.target.closest("button")?.dataset.photo;n==="close"&&this.exit(),n==="capture"&&this.capture(),n==="reset"&&this.open(),n==="grid"&&s.classList.toggle("thirds"),n==="hide"&&this.toggle(),n==="lens"&&s.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,i=this.hud,t=i.hints.run.player;i.radio.pause(!0),i.input.clear(),i.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=se(this.chase.arm,.9,14),this.yaw=this.chase.yaw,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let s=(a,o,n,l,c)=>`<label>${a} <input aria-label="${a}" type="range" data-param="${o}" min="${n}" max="${l}" step="${c}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${F[i.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${s("Distance","range",.75,45,.05)}${s("Height","lift",-1.5,15,.05)}${s("Pan","pan",-12,12,.05)}
    ${s("Field of view","fov",20,96,1)}${s("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${mt.map((a,o)=>`<label>${a}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),i.input.canvas.focus({preventScroll:!0})}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let i=e.dataset.param,t=this[i];e.value=String(t),e.nextElementSibling.textContent=i==="fov"?t+"\xB0":i==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=se(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=se(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,i,t,s){let a=e.rider,o=Math.cos(this.yaw),n=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),c=a[f.x]-n*l+o*this.pan,g=a[f.z]+o*l+n*this.pan,b=a[f.y]+this.lift+this.range*Math.sin(this.pitch),h=e.frame(c,b,g,this.yaw,this.pitch,i,this.fov*Math.PI/180,Math.max(27,this.range*2));return h[40]=[t,0,.6,.48,1][this.weather],h[41]=[s,0,0,1,0][this.weather],h[42]=h[43]=0,h}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,i=t=>{let s=this.panel.querySelector("[role=status]");s&&(s.textContent=t)};i("Printing\u2026"),e.toBlob(t=>{if(!t){i("Could not save this frame.");return}let s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="prism-bay-"+Date.now()+".png",a.click(),i("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(s),6e3)},"image/png")}};var lt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore"],si=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Se=r=>Math.floor(r).toLocaleString("en-US");var ir={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Te=r=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ir[r]}"/></svg>`,Ye=r=>ye("../art/skater-"+r+".webp"),ni=(r,e)=>r.style.transform="scaleX("+se(e,0,1)+")";function ne(r,e){r.textContent!==e&&(r.textContent=e)}var rr=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],ua=class{constructor(e,i,t,s,a){this.host=e;this.input=i;this.radio=t;this.hints=s;this.atlas=a;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${rr.map(([o,n,l])=>`<button title="${n}" aria-label="${n}" id="btn-${o}" data-cmd="${l}">${Te(o)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick"><b></b></div>
    <div class="touch-actions">${[["KeyQ","Slide"],["KeyF","Manual"],["ShiftLeft","Boost"],["KeyX","Spin"],["KeyC","Flip"],["KeyZ","Grab"],["KeyV","Pro"],["Space","Jump"]].map(([o,n])=>`<button data-touch="${o}">${n}</button>`).join("")}</div>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let n=o.target.closest("[data-cmd]")?.dataset.cmd;n&&(i.unlock(),i.command(n))},this.el.querySelectorAll("[data-touch]").forEach(o=>i.touchButton(o,o.dataset.touch)),i.joystick(this.fields.stick),t.song=o=>this.record(o),s.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,i=e.settings;this.touch=i.touch||matchMedia("(pointer:coarse)").matches,this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.fields.avatar.src=Ye(e.active),this.host.classList.toggle("contrast",i.contrast),this.host.classList.toggle("reduce",i.reduced),this.fields["btn-sound"].innerHTML=Te(this.radio.muted?"mute":"sound")}record(e){let i=this.fields["on-air"];i.hidden=!1,this.musicTimer=3.72,i.querySelector("img").src=ye("../art/"+be[e].art),i.querySelector("strong").textContent=be[e].title}notice(e,i=3){ne(this.fields.notice,e),this.timer=i,this.fields.notice.hidden=!1}pop(e,i=!1){let t=this.fields.combo;t.hidden=!1,t.className=i?"lost":"",ne(t,e),this.hitTimer=1.05,t.getAnimations().forEach(s=>{s.currentTime=0,s.play()})}onZone(e,i=!1){ne(this.fields.district,F[e].name),this.zone=e,i||this.notice("Now skating  /  "+F[e].name,2.45)}guide(e){let i=this.hints.run,t=this.input.gamepad,s=i.event;return this.hints.near>=0?t?"D-pad up   Remix wall":this.touch?"Tap Remix to paint the wall":"<kbd>E</kbd> Remix wall "+_e(this.hints.near+1):this.hints.tracing?"<kbd>P</kbd> Drop gate   \u2022   <kbd>U</kbd> Edit route":!i.player.settings.hints||this.touch?"":e[f.mode]===6?t?"A   Pull up":"<kbd>Space</kbd> Pull up":i.pending?t?"Left stick up starts the clock":"<kbd>W</kbd> Push off to start the clock":i.guide&&i.approach()&&(e[f.speed]<2||i.state[D.elapsed]-i.state[D.last_touch]<6)?i.guide.note:s?.kind===8?t?"Jump on the pulse with A":"<kbd>Space</kbd> Jump on the pulse":s?.goal===3?t?"Left trigger   Manual":"Hold <kbd>F</kbd> to manual  \u2022  <kbd>A</kbd> <kbd>D</kbd> Balance":s?.goal===7?t?"Right trigger   Boost":"Build Flow, then hold <kbd>Shift</kbd> to boost":s?.goal===2||s?.goal===14?t?"Land on a rail to grind":"Land on a rail  \u2022  Hold <kbd>G</kbd> for extra assist":s?.goal===5?"<kbd>Q</kbd> Hold to slide":(e[f.mode]===2||e[f.mode]===3)&&this.hintTime<75?t?"A   Jump away    X   Trick":"<kbd>Space</kbd> Jump off   <kbd>J</kbd> Trick":t?this.hintTime<17?"Left stick   Skate     A   Jump     X Y B RB   Tricks":"":s&&this.hintTime>4?"":e[f.speed]<.5&&this.hintTime<45?"<kbd>WASD</kbd> Skate   <kbd>Space</kbd> Jump   <kbd>H</kbd> Controls":this.hintTime<10?"<kbd>Space</kbd> Jump twice   <kbd>J</kbd> Grab   <kbd>K</kbd> Spin":this.hintTime<18?"<kbd>L</kbd> Flip   <kbd>I</kbd> Special   <kbd>Shift</kbd> Boost":this.hintTime<26?"<kbd>M</kbd> Map   <kbd>R</kbd> Reset   <kbd>Esc</kbd> Menu":""}draw(e,i,t,s,a,o){if(this.el.hidden=this.hide,this.hide)return;let n=this.fields,l=this.hints,c=l.run,g=this.radio,b=c.player,h=c.event,m=e[f.high_flow]>0,u=c.state;this.hintTime+=e[f.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,n["on-air"].hidden=this.musicTimer<=0||this.touch||!!h,n["touch-e"].hidden=l.near<0,n["touch-p"].hidden=!l.tracing,n.notice.hidden=this.timer<=0,n.combo.hidden=this.hitTimer<=0,e[f.serial]>this.lastSerial&&e[f.last]!==58&&e[f.last]!==39&&e[f.award]>70&&this.pop(lt[e[f.last]]+"!"),e[f.combo_count]>this.lastBank&&this.pop("+"+Se(e[f.banked])+" banked"),e[f.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[f.serial],this.lastBank=e[f.combo_count],this.lastFail=e[f.fail_count],ni(n.tank,e[f.flow]*.01),ne(n.drive,m?"On fire":"Flow"),n.tank.classList.toggle("full",m),ne(n.percent,Math.floor(e[f.flow])+"%"),ne(n.score,Se(e[f.bank])),ne(n.speed,String(Math.round(e[f.speed]*3.6))),ne(n.style,e[f.boosted]?"Boost":si[e[f.mode]]),n.chain.hidden=e[f.combo]<=0,n.chain.hidden||(ne(n.pot,Se(e[f.combo])),ne(n.multi,"\xD7"+e[f.multiplier].toFixed(2)),ne(n.move,lt[e[f.last]]+"  +"+Se(e[f.award])),ni(n.timer,e[f.expiry]/(2.25*e[f.tolerance]))),n.balance.hidden=![2,4].includes(e[f.mode])||b.settings.autoBalance,n.balance.hidden||(n.balance.querySelector("i").style.left=se(50+e[f.balance]/e[f.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(n.radar,e,55,i[36],-1,l.pin),n.compass.style.transform="rotate("+-i[36]+"rad) translateY(-415%) rotate("+i[36]+"rad)",this.mapWait=.08);let v=he[b.stage];if(h?(ne(n.task,aa(u[D.limit]-u[D.elapsed])+(c.pending?"  /  Ready":"")),ne(n.mission,h.title),ne(n["job-info"],c.describe()),n.job.classList.toggle("urgent",u[D.limit]-u[D.elapsed]<10)):(ne(n.task,l.tracing?"Recording":v?"Story  "+_e(b.stage+1)+" / 52":"Afterparty"),ne(n.mission,l.tracing?l.draft.length-1+" gates":v?.title||"Free roam"),ne(n["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Menu   \u2022   Jobs":"Enter   \u2197"),n.job.classList.remove("urgent")),n.pulse.hidden=h?.kind!==8,!n.pulse.hidden){let S=u[D.elapsed]*u[D.rhythm]/60%1;n.pulse.querySelector("span").style.transform="scale("+(2.1-S*1.1)+")",n.pulse.classList.toggle("lit",S>.78||S<.22)}let d=c.approach(),p=d||l.target;if(n.arrow.classList.toggle("via",!!d),n.arrow.hidden=!p,p){let[S,A,k]=p,M=Ma(Math.atan2(S-e[f.x],e[f.z]-k)-i[36]),G=Math.hypot(S-e[f.x],k-e[f.z]),C=A===-1?k<-475&&k>-675&&S>-110&&S<110?16:0:A,R=Wa(i,S,C+3.55,k),x=R.w>0&&R.x>.17&&R.x<.81&&R.y>.14&&R.y<.79;n.arrow.style.left=(x?R.x:se(.5+M*.31,.12,.88))*100+"%",n.arrow.style.top=(x?Math.max(.13,R.y-.045):.29)*100+"%",n.arrow.querySelector("b").style.transform="rotate("+(x?Math.PI:M)+"rad)",ne(n.arrow.querySelector("span"),(d?"Via  ":"")+Math.round(G)+" m"+(A>=0&&A>e[f.y]+3?" \u2191":""))}let y=this.guide(e);y!==this.state&&(n.hint.innerHTML=y,this.state=y),n.hint.hidden=!y,n.stats.hidden=!this.profile,this.profile&&ne(n.stats,`${a}  /  ${s} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[f.x].toFixed(2)} y ${e[f.y].toFixed(2)} z ${e[f.z].toFixed(2)}  \u03B8 ${e[f.yaw].toFixed(2)} \u2022 ${c.k.count} shapes
vy ${e[f.vy].toFixed(1)} \u2022 phase ${e[f.mode]} \u2022 coyote ${e[f.coyote].toFixed(2)} \u2022 chain ${e[f.chain]}`)}};var oi=()=>new URL("../",import.meta.url).href,O=(r,e,i="")=>`<button class="${i}" data-act="${r}">${e}</button>`;function je(r,e,i,t){return`<label class="pref">${r}<select data-select="${t}" aria-label="${r}">${e.map((s,a)=>`<option value="${a}" ${i===a?"selected":""}>${ue(s)}</option>`).join("")}</select></label>`}function Ce(r,e){return`<div class="head-row"><h2>${r}</h2><p>${e}</p></div>`}function li(r,e,i){let t=e.data,s=we[r.speaker],a=t.records[r.id],o=!!i,n=i?.win,l=r.index<0,c=r.index===51&&n,g=r.seconds*([1.55,1,.8][e.settings.difficulty]||1),b=la(r.zone,r.gates[0]?.[4])?.note??(r.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Qt[r.kind]),h=o?n?c?"Festival live!":i.personal?"Personal best":"Delivered":"Try another line":l?"Local event":r.chapter===7?"Finale":"Chapter "+(r.chapter+1)+" / "+nt[r.chapter][0];return`<article class="conversation" style="--d:${F[r.zone].color}">
  <div class="caller"><img src="${Ye(r.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${h}</span>
   <h2>${ue(r.title)}</h2>
   <p class="talk">${n?ue(r.ending):o?ue(i.why)+". "+ue(b):ue(r.line)}</p>
   ${o?`<div class="results">${[["Time",ot(i.elapsed)],["Score",Se(i.score)],["Chain",String(i.chain)],["Rep","+"+i.rep]].map(([m,u])=>`<div>${m}<strong>${u}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${F[r.zone].name}  /  ${kt[r.kind]}  /  ${aa(g)}</b>
   <strong>${wt(r)}</strong>${r.line===b?"":"<p>"+b+"</p>"}</div>`}
   ${a?`<p class="pb">Best  \u2022  ${ot(a.time)}   /   ${Se(a.score)} pts   /   ${we[a.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&n&&!l&&he[e.stage]?O("next","Next call \u2192","main-action"):""}
   ${O("start",o?"Retry":"Start ride \u2197",!n||l?"main-action":"soft")}
   ${a&&r.gates.length&&r.kind!==5?O("ghost","Race ghost"):""}
   ${O("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}var sr=[["W / S","Left stick \u2191 \u2193","Push / brake"],["A / D","Left stick \u2190 \u2192","Carve and balance"],["Drag / right drag","Right stick","Steer / orbit camera"],["Space \xD7 2","A \xD7 2","Jump, then jump again in air"],["Hold Shift","Right trigger","Spend Flow on a boost"],["Hold Q + turn","Left bumper","Slide around a corner"],["Hold F","Left trigger","Manual to hold a combo"],["Land on rail / hold G","Approach a rail","Grind or jump across to transfer"],["Jump at a wall","A near a wall","Ride along it, kick away or pull up"],["J K L I / Z X C V","X B Y RB","Grab, spin, flip or special"],["E","D-pad up","Paint a Remix wall"],["M / Enter","View / Menu","Map / story call"],["R","Left stick click","Respawn or restart the run"],["[ / ] / N","D-pad \u2190 \u2192","Previous, next, toggle sound"],["P / U","Routes menu","Place a checkpoint / edit route"],["H / Esc","D-pad down / Menu","Controls / pause"],["O","Ride menu","Photo mode \u2022 drag to orbit, Enter saves"],["B / F3","Settings","Hide HUD / telemetry"]];function ci(){let r=sr.map(i=>`<tr>${i.map(t=>"<td>"+t+"</td>").join("")}</tr>`).join(""),e=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return Ce("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table><thead><tr><th>Keys</th><th>Gamepad</th><th>Action</th></tr></thead><tbody>${r}</tbody></table></div>
 <div><h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>J</th><th>K</th><th>L</th><th>I</th></tr></thead><tbody>${e.map((i,t)=>`<tr><td>${i}</td>${[1,9,17,25].map(s=>"<td>"+lt[s+t]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((i,t)=>`<tr><td>${i}</td>${[0,1,2,3].map(s=>"<td>"+lt[43+t*4+s]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function fi(r){let e=r.data,i=ze.reduce((o,[n])=>o+qe(n).filter((l,c)=>Qe(n,c)<=r.rep).length,0),t=[["Story calls",r.stage+" / 52"],["Side events",De.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",r.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",i+" / "+ri],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Se(e.best)],["Points banked",Se(e.total)]],s=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",r.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",r.lights.every(o=>o===7),"Light every wall"],["Selector",r.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],a=Object.keys(e.records).reverse().map(o=>{let n=e.records[o],l=he.find(c=>c.id===o)||De.find(c=>c.id===o);return`<tr><td>${l?ue(l.title):"Custom line"}</td><td>${we[n.skater]?.nick||"Local"}</td><td>${ot(n.time)}</td><td>${Se(n.score)}</td></tr>`}).join("");return Ce("Your record",r.rep+" rep   /   "+(r.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,n])=>`<div><span>${o}</span><b>${n}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${s.map(([o,n,l])=>`<div class="${n?"won":""}"><b>${n?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${a?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${a}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function di(r,e,i){let t=r.settings,s=(l,c,g,b,h=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${g}" max="${b}" step="${h}" value="${t[c]}" data-set="${c}"><b>${t[c]}</b></span></label>`,a=(l,c)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[c]?"checked":""} data-set="${c}"></label>`,o=(l,c,g)=>je(l,g,Number(t[c]),"set-"+c),n=be[e.index];return Ce("Settings",i+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${o("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${o("Rail assist","assist",["Off \u2022 hold G","Standard","Wide"])}
 ${a("Automatic balance","autoBalance")}
 ${a("Control hints","hints")}
 ${a("Touch controls","touch")}
 ${s("Turn sensitivity","sensitivity",.3,2.5,.1)}
 ${a("Invert camera tilt","invert")}
 <h3>Display</h3>
 ${o("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${je("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${O("reload","Save & reload")}</div>
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${s("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${s("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${mt.map((l,c)=>`<label class="pref">${l}<input type="checkbox" data-fx="${c}" ${t.effects&1<<c?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${a("Reduce motion","reduced")}
 ${a("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${ye("../art/"+n.art)}" alt=""><div><b>${n.title}</b><p>${n.genre}</p>
 <div class="row">${O("previous",Te("back"))}${O("mute",Te(e.muted?"mute":"sound"))}${O("skip",Te("next"))}${O("auto","Auto DJ")}</div></div></div>
 ${s("Music","volume",0,100)}${s("Sound effects","fx",0,100)}
 ${je("Track",be.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${O("fullscreen","Fullscreen")}${O("profiler","Telemetry")}${O("backup","Export save")}${O("defaults","Defaults")}</div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p></div>
 </div>`}function hi(r,e){let i=r.hints.run,t=i.player,s=i.event,a=t.stage,o=he[a],n=s||o||De[e*15],l=F[e];return Ce("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${Ye(t.active)}" alt=""><b>${we[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${s?"In progress":o?"Next story call   /   "+_e(a+1):"Afterparty  /  Local event"}</span>
  <h2>${ue(n.title)}</h2><p>${F[n.zone].name}   \u2022   ${wt(n)}</p>
  <div class="row">${O("resume","Resume \u2197","main-action")}${s?O("restart","Retry")+O("quit","Leave event"):O(o?"next":"local","View call")}</div>
  <h3>${i.guide?"Suggested approach":"Locals say"}</h3><p>${i.guide?.note??l.guide}</p>
  <div class="row">${O("help","Controls")}${O("reset","Respawn")}${O("photo","Photo mode")}${O("fullscreen","Fullscreen")}<a class="btn" href="${oi()}">Exit to site \u2197</a></div>
  </div></div>`}function ui(r,e){let i=F[e],t=r.hints.run.player,s=t.lights[e];return Ce(i.name,i.local+"   /   "+i.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(a=>a<0?"<div></div>":`<button style="--d:${F[a].color}" data-act="zone-${a}" aria-pressed="${a===e}">${F[a].name}</button>`).join("")}</div>
  <p>${i.bio}</p><p class="map-progress">${t.data.chips.filter(a=>Math.floor(a/18)===e).length}/18 chips   \u2022   ${De.filter(a=>a.zone===e&&t.data.records[a.id]).length}/15 local events</p>
  <div class="row">${O("warp",r.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?O("pier","Breakwater \u2197"):""}${O("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${Lt[e].map((a,o)=>O("pin-"+o,(s&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(a[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function pi(r,e,i,t){let s=t?De.filter(a=>a.zone===e):he.filter(a=>a.chapter===i);return Ce("Dispatch",_e(r.stage)+" / 52 story calls   \u2022   "+De.filter(a=>r.data.records[a.id]).length+" / 105 local events")+`<div class="row shelf">${O("story","Story",t?"":"on")}${O("side","Local events",t?"on":"")}
 ${t?je("District",F.map(a=>a.name),e,"events"):je("Chapter",[...nt.map(([a],o)=>o+1+"   "+a),"8   The festival"],i,"chapter")}</div>
 <div class="jobs">${s.map(a=>{let o=r.data.records[a.id];return`<button data-act="job-${a.id}" ${!t&&a.index>r.stage?"disabled":""}>
   <img src="${Ye(a.speaker)}" alt=""><span><small>${kt[a.kind]}   /   ${F[a.zone].name}</small><strong>${ue(a.title)}</strong></span>
   <span class="description">${wt(a)}</span><b>${o?"\u2605 "+ot(o.time):!t&&a.index>r.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function mi(r,e,i){let t=r.active,s=we[t],a=ze[e][0],o=r.data.outfits[t]?.[a],n=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Te("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,c)=>`<button data-act="focus-${c}" aria-pressed="${c===i}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Te("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${s.name}</h2><span>${s.role}   /   ${r.rep} rep</span></div>
   <p>\u201C${s.line}\u201D</p>
   <div class="faces">${we.map((l,c)=>`<button data-act="skater-${c}" aria-pressed="${t===c}" aria-label="${l.name}" title="${l.name}"><img src="${Ye(c)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${s.stats.map((l,c)=>`<div>${n[c]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${je("Customize",ze.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${qe(a).map((l,c)=>{let g=Aa(a,c),b=Qe(a,c);return`<button title="${l}${b>r.rep?" \u2022 "+b+" rep":""}" aria-label="${l}" data-act="wear-${c}" aria-pressed="${c===o}" ${b>r.rep?"disabled":""} style="${g?"background:"+St(g):""}">${g?"":l}${b>r.rep?"<span>"+b+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":qe(a)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${O("resume","Skate \u2197","main-action")}${O("factory","Original fit")}${O("patch","My print")}</div>
  </div></div>`}function vi(r){let e=r.hints,i=e.run.player,t=e.tracing&&e.draft.length;return Ce("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and hit P to drop a checkpoint. Use U to come back and set the rules.</p>
 <div class="row">${t?O("resume","Keep marking \u2197","main-action")+O("remove","Undo gate")+O("cancel","Discard"):O("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${i.data.courses.length+1}"></label>
 ${je("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${O("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${O("import","Load route")}${O("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${i.data.courses.map((s,a)=>{let o=Kt(s);return`<div class="saved-line"><strong>${ue(s.name)}</strong><span>${kt[s.kind]} \u2022 ${o.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${O("run-"+a,"Ride")}${O("code-"+a,"Share")}${O("delete-"+a,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var nr=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],pa=class{constructor(e,i){this.hud=e;this.host=i;this.box=e.dialog,this.player=e.hints.run.player,this.box.onclick=t=>{let s=t.target.closest("[data-act]");if(s){this.act(s.dataset.act,s);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let s=t.target;s.dataset.select&&this.select(s.dataset.select,+s.value)},this.box.oninput=t=>{let s=t.target;if(s.dataset.fx!==void 0){let o=1<<Number(s.dataset.fx),n=this.player.settings;n.effects=s.checked?n.effects|o:n.effects&~o,this.host.set()}let a=s.dataset.set;if(a){let o=s.type==="checkbox"?s.checked:+s.value;Object.assign(this.player.settings,{[a]:o}),s.nextElementSibling&&(s.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let i=this.box.querySelector("#model")?.getBoundingClientRect();if(i&&i.width&&i.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),s=Math.max(0,t.top-i.top),a=i.height-Math.max(0,i.bottom-t.bottom);e.style.cssText=`top:${i.top}px;left:${i.left}px;width:${i.width}px;height:${i.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${s}px,100% ${s}px,96% ${Math.max(s,a)}px,0% ${Math.max(s,a)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,i=!1){if(this.busy)return;this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),i||(this.confirmation=""),this.tab=e;let t=i&&this.box.querySelector(".menu-body")?.scrollTop||0,s=this.player,a="";switch(e){case"Ride":a=hi(this.hud,this.playerZone);break;case"Map":a=ui(this.hud,this.zone);break;case"Jobs":a=pi(s,this.zone,this.chapter,this.side);break;case"Crew":a=mi(s,this.slot,this.zoom);break;case"Studio":a=Ce("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+F[this.playerZone].name:"Sketchbook   /   "+s.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":a=vi(this.hud);break;case"Records":a=fi(s);break;case"Settings":a=di(s,this.hud.radio,this.host.renderer());break;case"Help":a=ci();break;case"Call":a=li(this.event,s,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${ye("../art/ac.webp")}">
   <nav aria-label="Game menu">${nr.map(l=>`<button data-act="tab-${l}" aria-pressed="${l===e}">${l}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Te("close")}</button>
  </div><div class="menu-body" data-page="${e}">${a}</div></div>`;let o=l=>this.box.querySelector(l);if(o(".menu-body").scrollTop=t,o("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Crew"){let l=o("#model"),c,g=0,b=0;l.onpointerdown=h=>{c!==void 0||h.button!==0||(c=h.pointerId,l.setPointerCapture(c),g=h.clientX,b=h.clientY)},l.onpointermove=h=>{c===h.pointerId&&(this.angle-=(h.clientX-g)*Math.PI*1.8/l.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(h.clientY-b)*.006)),g=h.clientX,b=h.clientY)},l.onlostpointercapture=()=>{c=void 0},l.onkeydown=h=>{h.code.startsWith("Arrow")&&(h.preventDefault(),h.stopPropagation(),h.code==="ArrowLeft"&&(this.angle-=.17),h.code==="ArrowRight"&&(this.angle+=.17),h.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),h.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let l=this.markers.near,c=s.data.murals[l]||s.data.designs.at(-1)||ra(this.playerZone);ei(o("#ink-panel"),c,s.data.designs,l,g=>{this.host.print(g,l),this.close()})}this.canvas();let n=this.box.querySelector(".main-action")||o("button[aria-pressed=true]");i||n?.focus({preventScroll:!0})}map(){let e=this.box.querySelector("canvas"),i=F[this.zone],t=this.zone,s=this.hud.atlas;e.onclick=a=>{let o=e.getBoundingClientRect();this.markers.setPin(i.x+((a.clientX-o.x)/o.width-.5)*288,-1,i.z+((a.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",s.city.load(t).then(()=>{e.isConnected&&(s.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,i){this.event=e,this.result=i,this.show("Call")}next(){let e=he[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,i){let t=this.player.settings;if(e==="chapter"&&(this.chapter=i,this.show("Jobs")),e==="events"&&(this.zone=i,this.show("Jobs")),e==="slot"){this.slot=i;let s=ze[i][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(s)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(s)?2:["boots","wheels"].includes(s)?3:0,this.angle=["graphic","bag"].includes(s)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(i),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=i!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][i],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:i}),this.host.set())}async act(e,i){if(this.busy)return;let t=this.hud,s=this.markers,a=this.player,o=a.data,n=this.run,l=t.radio,[c,g]=e.split("-"),b=+g,h=m=>this.box.querySelector(m);if(c==="tab"){this.show(g);return}if(c==="job"){let m=Qa.find(u=>u.id===e.slice(4));m&&(m.index<0||m.index<=a.stage)&&this.call(m);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(c)){let m=o.courses[b],u=h("output"),v=h("textarea");if(c==="record"){s.tracing=!0,s.draft=[],n.event=void 0,s.add(n.k.rider),this.close();return}if(c==="run"){this.call(Kt(m));return}if(c==="code"){v.value=ea("line",m),v.select(),u.textContent="Share this code to send your route.";return}if(c==="copy"){if(!v.value){u.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),u.textContent="Route code copied."}catch{u.textContent="Use Copy on the selected code."}return}if(c==="remove"&&s.draft.length>1&&s.draft.pop(),c==="cancel"&&(s.tracing=!1,s.draft=[]),c==="delete"){if(this.confirmation!==e){this.confirmation=e,i.textContent="Confirm removal";return}o.courses.splice(b,1),this.confirmation=""}if(c==="import"||c==="store"){if(o.courses.length>=16){u.textContent="Your book is full. Save a code, then remove one line.";return}let d;if(c==="import")try{d=ta("line",v.value)}catch{}else{if(s.draft.length<2){u.textContent="Drop one checkpoint after your starting point.";return}let y=S=>h(S).value;d={name:y("#route-name").trim(),points:s.draft,seconds:+y("#limit"),target:+y("#points"),kind:[0,1,2,5][+y("[data-select=kind]")]}}if(!Jt(d)){u.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let p={name:d.name,points:d.points,seconds:d.seconds,target:d.target,kind:d.kind};o.courses.push(p),c==="store"&&(s.tracing=!1,s.draft=[])}a.save(),this.show("Routes",!0);return}switch(c){case"resume":this.close();break;case"reset":case"restart":this.host.go(n.event?.zone??this.playerZone,n.event,n.replay);break;case"quit":n.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,c==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=b,this.show("Map",!0);break;case"story":case"side":this.side=c==="side",this.show("Jobs");break;case"pin":s.pin=Lt[this.zone][b],this.close(),t.notice("Remix wall pinned  /  "+F[this.zone].name);break;case"focus":{this.zoom=b,this.elevation=b===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((m,u)=>m.setAttribute("aria-pressed",String(b===u)));break}case"left":case"right":this.angle+=c==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{c==="skater"&&(o.skater=b,this.angle=2.85);let m=o.outfits[a.active]??={};if(c==="factory"&&(o.outfits[a.active]={}),c==="patch"){if(!o.designs.length){this.show("Studio");return}m.graphic=15,this.angle=.21,this.zoom=2}if(c==="wear"){let u=ze[this.slot][0];if(Qe(u,b)>a.rep)return;m[u]===b?delete m[u]:m[u]=b,(u==="graphic"||u==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!n.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(c==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,h("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let m=document.createElement("a");m.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),m.download="prism-bay-save.json",m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),2e3);break}case"defaults":o.settings={...Tt},this.host.set(),this.show("Settings",!0);break;case"reload":a.save(),location.reload();break}}command(e){if(this.busy)return;let i=this.hud,t=this.run,s=i.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){i.profile=!i.profile;return}if(this.open){if(e==="Escape"){this.close();return}if(e==="Enter"&&i.input.gamepad){document.activeElement?.click();return}if(e.startsWith("Arrow")){let a=Array.from(this.box.querySelectorAll("button:not(:disabled),select,input,a")).filter(c=>c.offsetWidth),o=["ArrowLeft","ArrowUp"].includes(e)?-1:1,n=a.indexOf(document.activeElement),l=a[(n+o+a.length)%a.length];l?.focus({preventScroll:!0}),l?.scrollIntoView({block:"nearest",inline:"nearest"});return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&i.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":i.hide=!i.hide,i.el.hidden=i.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":s.toggle(),i.settings(),i.notice(s.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":s.next(e==="BracketLeft"?-1:1);break}}};var ma=class{constructor(e,i,t){this.city=e;this.run=i;this.sparks=t;for(let s of i.player.data.chips)this.collected.add(s)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,i,t,s=5,a=0){this.pin=[e,i,t,s,a]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let i=this.draft[this.draft.length-1];if(i&&Math.hypot(i[0]-e[f.x],i[2]-e[f.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[f.x],e[f.y],e[f.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  P drops a gate":"Gate "+(this.draft.length-1)+" down  /  P for another")}collect(e,i,t){let s=this.run,a=s.player,o=!this.collected.has(i);if(s.k.e.ac_reward(s.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),s.event?.goal===11&&s.chip(i),!o)return;this.collected.add(i),a.data.chips.push(i);let n=a.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+a.secrets+" of 21"):(n<=1||n%5===0)&&this.notify("Vinyl chips  /  "+n+" of 126   +1 rep"),a.save()}sample(e,i,t,s,a){this.near=-1,this.venue=0;let o=i[f.x],n=i[f.y],l=i[f.z],c=this.run,g=c.player,b=c.event?.goal===11,h=F[a],m=Math.hypot(o-h.x-5,l-h.z-94);if(g.lights[a]&&(this.venue=Math.max(0,1-m/32)),this.pin&&!c.event){let[u,v,d,p,y]=this.pin;if(Math.hypot(o-u,l-d)<=p&&(v===-1||Math.abs(n-v)<3.5))this.notify(y?"Remix wall  /  Press E to paint":"Waypoint reached"),this.pin=void 0;else{let S=v===-1?0:v;e.part(7,u,S+.15,d,4.5,.3,4.5,16771840,12),e.part(21,u,S+2.1+Math.sin(t*3)*.17,d,1.22,1.22,.24,16771840,12,t)}}for(let u of this.city.active){let v=u.x-o,d=u.z-l,p=u.y-n;if(Math.abs(v)>99||Math.abs(d)>99)continue;let y=v*v+d*d;if(u.type===10){let R=u.zone*3+u.id;y<40&&Math.abs(p)<3.48&&(this.near=R);let x=g.data.murals[R],L=t*2.2+R;x&&((x.media===5||x.media===3)&&(e.part(21,u.x,u.y+2.72+.27*Math.sin(L),u.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(L)),e.part(7,u.x,u.y+1.8,u.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(L)*.29)),y<35&&s>0&&i[f.speed]>7&&i[f.risk_cd]===0&&(c.k.e.ac_reward(c.k.p,55,115),i[f.risk_cd]=2.5));continue}let S=u.zone*18+u.id;if(b?c.newChips.has(S):this.collected.has(S))continue;if(y<3.44&&Math.abs(p-.95)<1.98&&s>0){this.collect(u,S,i);continue}let A=u.y+Math.sin(t*2.6+u.id)*.115,k=Math.atan2(o-u.x,l-u.z)+Math.sin(t*2.5+u.id*.77)*.92,M=u.type===12?16729783:16771606;e.part(6,u.x,A,u.z,.81,.081,.81,1053481,0,k,Math.PI/2),e.part(7,u.x,A,u.z,.81,.82,.81,M,12,k,Math.PI/2);let G=u.z+.056*Math.cos(k),C=u.x+.056*Math.sin(k);e.part(21,C,A,G,.403,.403,.045,M,12,k,0,t*1.2),y<180&&e.part(7,u.x,u.y-.85,u.z,.84,.43,.84,M,5)}if(this.tracing)for(let[u,v,d]of this.draft)e.part(7,u,v+.15,d,4.2,.46,4.2,1834990,12)}};var gi=1/120;async function Yn(r){let e=r.querySelector("#stage"),i=r.querySelector("#ui"),t=r.querySelector("#loader"),s=(T,U)=>{t.hidden=!1,t.querySelector("output").textContent=U,t.querySelector("progress").value=T};s(8,"Threading the wheel frames\u2026");let a=new oa,o=new Bt,n=a.data,l=location.hash==="#breakwater",c=l?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??n.latestZone),g=12,b=async(T,U)=>{let te=await T;return s(g+=15,U),te},[h,m,,u]=await Promise.all([b(_t.load(),"Checking the bearings\u2026"),b(Ia(),"Fitting the skates\u2026"),b(o.load(c),"Opening "+F[c].name+"\u2026"),b(ja(),"Hanging the signs\u2026")]),v=new Ht(h),d=new Nt,p=new ca(h,a),y=new da(a,c),S=new fa(o,p),A=new ma(o,p,d),k=new Ot,M=new qt,G=new AbortController,C=new Vt(e,G.signal),R=new ua(i,C,y,A,S),x=(T,U)=>{u[T].getContext("2d").resetTransform(),Mt(u[T],U)};for(let[T,U]of Object.entries(n.murals))x(+T+48,U);n.designs.length&&x(47,n.designs.at(-1)),s(81,"Preparing lights and outlines\u2026");let L;if(a.settings.renderer!=="webgl")try{L=await Ua(e,m,u,a.settings.renderer==="webgpu")}catch(T){console.warn("WebGPU setup failed. Retrying with WebGL 2.",T)}!L&&a.settings.renderer==="webgpu"&&R.notice("WebGPU unavailable \u2022 using WebGL 2",5);let E=L||Ba(e,m,u),j=Ra(E,u),I=E.software,$=0,N=c,q=0,z=0,H=performance.now(),Q=0,ee=0,ae=0,ce=0,X=0,me=!1,Le=0,pe=0,ie=0,oe=a.lights,Ae=[...Yt(c),0],xe=0,Ue=()=>{let T=h.rider;n.total+=Math.max(0,T[f.bank]-pe),pe=T[f.bank],n.best=Math.max(n.best,T[f.best]),n.far+=Math.max(0,T[f.distance]-ie),ie=T[f.distance]},ct=()=>{let T=a.settings;a.apply(h.rider,h.outfit),j(h.outfit),C.invert=T.invert,C.sensitivity=T.sensitivity,M.fov=T.fov,M.reduced=T.reduced,R.settings(),y.settings(),a.save()},Fe=(T,U=0)=>{let te=h.rider;te[f.x]=T[0],te[f.y]=T[1],te[f.z]=T[2],te[f.yaw]=te[f.travel]=U,Ae=[T[0],T[1],T[2],U],M.first=!0,C.tilt=C.orbit=0,d.particles=[]},ft=(T,U,te=!1,w=!1,P=!1)=>{Ue(),N=T,R.onZone(T,!0),pe=ie=0,h.rider.set(et),p.event=void 0,U&&(p.start(U,te),A.tracing=!1,A.draft=[],A.pin=void 0),P?Fe([-296.5,0,101.8],-2.74):Fe(U?.start??Yt(T),U?.yaw),a.apply(h.rider,h.outfit),j(h.outfit),a.visit(T),y.follow(T,!!U),o.key=1/0,xe=0,A.near=-1,w||R.notice(U?U.title:F[T].name,2)},At=async(T,U,te=!1,w=!1)=>{K.busy=!0,C.clear(),o.zones.has(T)||s(57,"Catching the tram to "+F[T].name+"\u2026");try{if(await o.load(T),me)return;ft(T,U,te,!1,w),K.busy=!1,K.close(),H=performance.now(),Q=0}catch{K.busy=!1,K.close(),R.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},Et=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await r.requestFullscreen({navigationUI:"hide"})}catch{R.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},Rt=(T,U)=>{if(n.designs=n.designs.filter(_=>_.name!==T.name).slice(-11),n.designs.push(T),x(47,T),E.update(47,u[47]),U<0){R.notice("Saved to sketchbook   /   Equip in Crew"),a.save();return}let te=!n.murals[U];n.murals[U]=T,oe=a.lights,x(48+U,T),E.update(48+U,u[48+U]),te&&h.e.ac_reward(h.p,55,325);let w=h.rider;d.burst(w[f.x],w[f.y]+1.32,w[f.z],1769419,41,2.2),y.sparkle();let P=oe[N]===7;R.notice(P?"Circuit live  /  The neighborhood is back":te?"Light rail and lift active  /  +3 rep":"Remix updated",4),P&&!p.event&&y.follow(N,!1,!0),a.save()},re=new ha(R,M,G.signal),K=new pa(R,{go:At,set:ct,fullscreen:Et,print:Rt,photo:()=>re.open(),renderer:()=>E.name});ft(c,void 0,!1,!0,l),ct(),a.error&&R.notice(a.error,8),C.isMenu=()=>K.open||K.busy||re.active,C.command=T=>re.active?re.key(T):K.command(T),C.unlock=()=>y.unlock(),o.fault=T=>R.notice(T);let dt=()=>{!re.active&&!K.open&&!K.busy&&h.rider[f.distance]>1&&K.show("Ride"),a.save(),C.clear()},ke={signal:G.signal};window.addEventListener("pagehide",()=>a.save(),ke),window.addEventListener("resize",()=>K.canvas(),ke),e.addEventListener("graphics-lost",()=>{a.settings.renderer="webgl",a.save(),location.reload()},ke),e.addEventListener("webglcontextlost",T=>{T.preventDefault(),dt(),s(80,"Restoring graphics\u2026")},ke),e.addEventListener("webglcontextrestored",()=>location.reload(),ke),document.addEventListener("visibilitychange",()=>{document.hidden?(dt(),y.ctx?.suspend().catch(()=>{})):(y.ctx?.resume().catch(()=>{}),H=performance.now())},ke);let Me=I?1:3,We=0,Ze=0,Be=0,Pt=T=>{if(me)return;ee=requestAnimationFrame(Pt);let U=a.settings,te=[0,30,60,120][U.cap];if(te&&T-H+.6<1e3/te&&T>H)return;let w=Math.max(0,Math.min(.125,(T-H)/1e3));if(C.poll(w),re.active){if(Q=0,H=T,!re.dirty||document.hidden)return}else if(K.open||K.busy||document.hidden){if(Q=0,H=T,!K.isCrew||document.hidden||T-Be<33)return;Be=T,K.canvas()}else if(ce+=T-H,ae++,H=T,ce>950&&(X=Math.round(ae*1e3/ce),ae=ce=0,!U.quality)){let ve=te||60;We=X<Math.min(42,ve*.78)?We+1:0,Ze=X>=Math.min(57,ve*.96)?Ze+1:0,We>=2&&Me>1&&(Me--,We=0),Ze>=10&&Me<3&&(Me++,Ze=0)}let P=re.active?Math.max(U.quality,I?2:3):U.quality||Me,_=e.clientWidth||1,W=e.clientHeight||1,le=K.isCrew&&!I?Math.min(2.3,1680/Math.max(_,W)):Math.min([1,1,1,1.5,2][P],devicePixelRatio,[0,I?880:1040,1480,2272,3240][P]/Math.max(_,W)),J=Math.max(1,Math.round(_*le)),fe=Math.max(1,Math.round(W*le));(e.width!==J||e.height!==fe)&&(e.width=J,e.height=fe),k.clear();let Z,B=h.rider;if(re.active){let ve=[0,141,192,247,315][P];v.sample(o,k,$,oe,ve),re.subject&&k.add(h.figure()),Z=re.view(h,J/fe,q,z),v.backdrop.draw(k,Z,550),o.draw(k,Z,ve),re.subject&&d.update(0,k,h.rider,h.outfit[V.trail],U.reduced)}else if(K.isCrew){let ve=B.slice();B.set(et),B[f.yaw]=K.angle,B[f.age]=U.reduced?0:T*.001;let Ie=h.figure();k.add(Ie),h.rider.set(ve),k.part(0,0,-.13,0,8,.25,8,16506368),k.part(0,0,2,-2.9,12,7,.1,1004517,12),k.part(7,0,.006,0,2.04,.4,2.04,2103603),k.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let Xe=K.zoom,ht=K.elevation,Ft=Math.max([3.42,.984,1.91,1.35][Xe],[1.72,.99,1.73,1.36][Xe]*fe/J),Ke=0,Ve=[1.105,1.834,1.33,.384][Xe],It=0;if(Xe===1){for(let Je=0;Je<Ie.length;Je+=20)if(Ie[Je+15]===18){Ke=Ie[Je+3],Ve=Ie[Je+7]+.041,It=Ie[Je+11];break}}Z=h.frame(Ke,Ve+Math.sin(ht)*Ft,It+Math.cos(ht)*Ft,0,ht,J/fe,.741,4),Z[40]=Z[41]=Z[42]=0}else{$+=w,n.minutes+=w/60,Q+=w;let ve=o.stream(B[f.x],B[f.z]);ve!==N&&o.zones.has(ve)&&Gt(B[f.x],B[f.z])>=0&&(N=ve,a.visit(N),R.onZone(N),y.follow(N,!!p.event),n.seen.includes("district-"+ve)||(n.seen.push("district-"+ve),h.e.ac_reward(h.p,56,242)));let Ie=[0,141,192,247,315][P];v.sample(o,k,$,oe,Ie),B.length||(B=h.rider);let Xe=C.gas>0||C.pressed!==0||C.held!==0;for(;Q>=gi;){let Ve=Gt(B[f.x],B[f.z]);if(Ve>=0&&!o.zones.has(Ve)){Q=0;break}if(B[f.grip]=1-z*.15,h.step(C.gas,C.turn,C.held,C.pressed,C.look),p.event&&p.tick(oe[p.event.zone],Xe),C.pressed=C.look=0,Q-=gi,p.event&&p.state[D.outcome])break}xe+=w,B[f.mode]===0&&B[f.y]>=-.4&&Gt(B[f.x],B[f.z])>=0&&xe>1.8&&(Ae=[B[f.x],B[f.y]+.1,B[f.z],B[f.yaw]],xe=0),B[f.y]<-5&&B[f.vy]<0&&(Fe(Ae,Ae[3]),B[f.vy]=B[f.mode]=B[f.speed]=B[f.trick_left]=B[f.flip]=B[f.spin]=B[f.airtime]=B[f.combo]=B[f.chain]=0,B[f.multiplier]=1,B[f.fail_count]++,R.notice("Back on dry land"));let ht=U.weather?+(U.weather===2):se(.25-.85*Math.cos($*.012)+(N===1?.93:0),0,1),Ft=U.weather?+(U.weather===3):se((Math.sin($*.033-1)-.69)*3.42,0,1);q+=(ht-q)*Math.min(1,w*1.45),z+=(Ft-z)*Math.min(1,w*.85),Z=M.update(h,C,w,J/fe),Z[40]=q,Z[41]=z,Z[42]=U.reduced?0:B[f.boosted]+Math.max(0,B[f.speed]-18)*.036,Z[43]=U.reduced?0:y.peak,v.backdrop.draw(k,Z,550),o.draw(k,Z,Ie),k.add(h.figure()),B.length||(B=h.rider,Z=h.camera),A.sample(k,B,$,w,N),p.draw(k,B,$),B[f.y]<-1&&N===2&&B[f.y]>-1.35&&B[f.speed]>4&&!U.reduced&&d.burst(B[f.x],-.96,B[f.z],9958399,3,.56),d.update(w,k,B,h.outfit[V.trail],U.reduced),y.update(B,w,p.event?p.state[D.reached]:0,A.venue),R.draw(B,Z,w,X,E.name,k.groups.reduce((Ve,It)=>Ve+It.n,0));let Ke=p.finish();Ue(),Ke&&(y.follow(N,!1),K.call(Ke.event,Ke)),$-Le>11&&(a.save(),Le=$)}Z[35]=$,Z[44]=J,Z[45]=fe,Z[46]=[0,512,1024,2048,3072][P],Z[47]=[0,.78,.94,1,1.25][P],Ca(Z,re.active?{...U,effects:re.flags,exposure:re.exposure}:U,P,K.isCrew),E.draw(Z,k),re.active&&re.rendered()},Ct=()=>{me=!0,cancelAnimationFrame(ee),a.save(),G.abort(),y.close(),E.dispose(),i.replaceChildren()};try{Pt(performance.now())}catch(T){throw Ct(),T}return t.hidden=!0,e.focus({preventScroll:!0}),Ct}export{Yn as start};
