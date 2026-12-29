var h={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115,pivot:116,pivot_side:117,pivot_yaw:118,pivot_wait:119,pivot_cd:120,braking:121,brake_loss:122,pivot_release:123,pending_a:124,pending_b:125,clean_a:126,clean_b:127,turn_gain:128,key_rise:129,key_age:130,settle_left:131,settle_step:132},ve=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0],X={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},yt=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],A={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,last_land:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,stage_count:25,last_bank:26,best_chain:27,ticks:28,stop_at:29,stop_start:30,stop_best:31,signals:32,extension:33},ns=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Ys=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var De="#19101d",Ut="#120c17",fi="#fff8e9",Ln="#e46726",Zs=r=>"#"+r.toString(16).padStart(6,"0"),pi=112;function mi(){let r=document.createElement("canvas");return r.width=r.height=256,r}function Ks(r,e,i){let t=e[X.person],a=e[X.expression],s=Zs(e[X.skin]),n=Zs(e[X.eyes]),o=[1,3,6,8,10].includes(t),l=t===3||t===10,c=t===2||t===5||t===11,d=c?1.12:t===0?1.04:o?.84:t===4?.89:1.01,u=a===3||a===4,p=[0,2,5].includes(a),f=a===5,g=(t===2||t===5||t===9)&&p,v=t===11||t===5||t===9,m=r.getContext("2d",{willReadFrequently:!0});m.resetTransform(),m.globalAlpha=1,m.fillStyle=s,m.fillRect(0,0,256,256);let b=(k,T=Ut,R=1)=>{m.fillStyle=T,m.globalAlpha=R,m.fill(new Path2D(k)),m.globalAlpha=1};function y(k,T=De,R=1,_=1){m.lineCap="round",m.strokeStyle=T,m.lineWidth=R,m.globalAlpha=_,m.stroke(new Path2D(k)),m.globalAlpha=1}function x(k,T,R,_=Ut,$=1){m.fillStyle=_,m.globalAlpha=$,m.beginPath(),m.arc(k,T,R,0,Math.PI*2),m.fill(),m.globalAlpha=1}let w=m.createLinearGradient(0,0,0,240);w.addColorStop(0,"#7c1b2cb0"),w.addColorStop(.28,"#7c1b2c00"),w.addColorStop(.57,"#ff512316"),w.addColorStop(.94,"#76102c20"),m.fillStyle=w,m.fillRect(0,0,256,256);for(let k of[-1,1]){m.save(),m.translate(128,100),m.scale(k,1),b("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),b("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),b("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let T=m.createRadialGradient(58,30,0,58,30,36);if(T.addColorStop(0,"#ff442332"),T.addColorStop(1,"#ff591300"),m.fillStyle=T,m.fillRect(20,10,80,54),!o&&t!==7)for(let S=0;S<7;S++){let I=51+S*5,oe=23-1.34*S;y(`M${I} ${oe+7}l6 -8`,De,S===0||S===6?.68:1.14,.52)}if(v)for(let S=0;S<19;S++){let I=4+(S*43+(k<0?14:32))%79,oe=22+Math.sin(I*.237+S*3.2)*6+S%3*4;x(I,oe,S%4===0?1.54:1,"#552017",S%2?.7:.51)}else(t===0&&k>0||t===4&&k<0)&&x(t===0?58:73,19,1.84,"#511610");let R=i===2&&k<0,_=i===1||R||i===3&&t===5,$=c?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(m.save(),m.translate(t===3?49:50,c?1:-1),m.rotate($+(k<0&&f?-.045:0)),m.scale(t===1?1.08:t===2?1.035:.996,d),_)b("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),y("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",De,1.5),o||b("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let S="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";b(S,fi),m.save(),m.clip(new Path2D(S));let I=-3-k*(t===1?4:t===11?3:t===7?-2:1.4),oe=c?13.1:o?11.7:12.3;x(I,-.06,oe,De),x(I,.5,oe-2,n),b(`M${I-9} 2q9 10 18 0q-7 16 -18 0Z`,Ln,.49),x(I,-1,6.5,Ut),b("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),x(I-4*k,-4,3.15,"#fff"),x(I+5*k,3.2,1.42,"#fff"),x(I-3,7,1.56,"#ffc275",.9),m.restore(),b("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),b("M-28 5L-31 11L-24 7L-16 6Z"),b("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),y("M-27 7L-21 9 M6 13Q16 11 20 8",De,1.18),!o&&t!==4&&(b("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),b("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),b("M14 8L25 7L17 5L27 4L21 2Z")),y("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",De,1.2,.87)}m.restore();let M=t===1?-.03:u?.182:t===0?.195:p&&!c?.13:0,z=k>0&&(f||t===1)||k<0&&t===9?7:0;m.save(),m.translate(14,(t===0?-10:-16)-z+4*M+(_?-3:0)),m.rotate(-M),m.scale(1,o?1.32:1),b(c&&p?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",De),o&&y("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",De,1.2),t===4&&k<0&&y("M39 -23L42 -7M45 -24L48 -7",s,3),m.restore(),m.restore()}if(m.save(),m.translate(128,100),b("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),b("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),b("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),b("M0 53L6 51L1 55L-5 52Z","#602021"),y("M2 39L5 43L1 43",fi,1.78,.94),o&&y("M12 40L18 44L16 50M-12 5L-10 18",De,1.42,.8),(t===10||t===1)&&b(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",De),t===6||t===10||t===1)for(let k=0;k<102;k++){let T=k*47%168-84,R=(t===6?92:t===1?102:81)-Math.abs(T)*.58+22*Math.sin(92*k)*Math.sin(92*k)+k%4*4;(Math.abs(T)>40||R>96)&&y(`M${T} ${R}l${T>0?-2:2} ${4+k%4}`,t===6?Ut:k%4?"#39233b":Ut,k%3?.91:1.6,k%3?.7:.52)}(t===3||t===10)&&(b("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",Ut),t===10&&b("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),m.translate(0,76),m.rotate(t===1?.066:f?-.165:t===0?-.095:-.044),g?(b("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),b("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),b("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",fi),b("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),y("M-17 18Q-9 14 -3 16","#ffc9a1",2)):p||t===1&&!u?(m.scale(t===1?.82:f?.88:.94,f?.76:t===1?.44:.93),b("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),b("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),b("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",fi),b("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",fi),y("M-49 -14L-56 -8M49 -18L47 -22",De,1.46),y("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(b("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",o?.45:.83),b("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),y("M-11 10L5 11",De,1.4,.86)),m.restore()}function Xs(){return Ys.flatMap(r=>[0,1].map(e=>{let i=mi();return Ks(i,Uint32Array.from(r),e),i}))}function tr(r,e){let i="";return t=>{let a=[t[X.person],t[X.expression],t[X.eyes],t[X.skin]].join("/");if(i===a)return;let s=e.slice(pi,pi+4);s.forEach((n,o)=>Ks(n,t,o)),r.update(pi,...s),i=a}}var B=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],te=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],zn=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],Re=zn.map(([r,e,i,t],a)=>({file:r,title:e,genre:i,bpm:t,zone:a%7,art:"record-"+a%7+".webp"}));var Qs=(r,e)=>!B.some(i=>Math.abs(r-i.x)<=144&&Math.abs(e-i.z)<=144),gi=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],os=-1.05,Rn=(1<<gi.length)-1,bi=520,vi=1024,jt=64,yi=4096,rt=(r,e)=>(r[48]&e)!==0;function An(r){let e=r[32],i=r[34],t=r[36];if(Math.hypot(e+288,i-119)<93||Qs(e,i))return!0;let a=Math.min(1.5,Math.atan(r[38]*r[39])+.16);for(let s=-2;s<=2;s++){let n=t+a*s*.5;for(let o of[22,55,104])if(Qs(e+Math.sin(n)*o,i-Math.cos(n)*o))return!0}return!1}function ir(r,e,i,t=!1){let a=e.effects&Rn;e.smoothing&&i>1&&(a|=yi),i===1&&(a&=~(bi|vi|jt)),(t||!An(r))&&(a&=~jt),r[48]=a,r[49]=i,r[50]=os,r[51]=e.exposure/100}function Js(r){let e=new ArrayBuffer(4194304),i=16,t=a=>(...s)=>{let n=r(a,e,...s);if(n<0)throw Error("Desktop simulation rejected call "+a+" ("+n+")");return n};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(a,s){let n=Math.ceil(i/s)*s;return!a||n+a>e.byteLength?0:(i=n+a,n)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var En=new URL("./",import.meta.url);function Ie(r){return new URL(r,En).href}async function Ot(r,e){let i=await fetch(Ie(r),{signal:e});if(!i.ok)throw Error("Could not load "+r+" ("+i.status+")");let t=await i.arrayBuffer();if(new Uint8Array(t,0,Math.min(t.byteLength,1))[0]!==31)return t;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let a=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(a).arrayBuffer()}var Gt=class r{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(ve),this.outfit.set(yt)}reserve(e){let i=this.e.blood_alloc(e,16)>>>0;if(!i)throw Error("Simulation memory exhausted");return i}get rider(){return new Float32Array(this.e.memory.buffer,this.p,ve.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,yt.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,56)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new r(Js(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await Ot("circuit.wasm"));return new r(e.exports)}frame(e,i,t,a,s,n,o,l){this.e.ac_view(this.view,56,e,i,t,a,s,n,o,l);let c=this.camera;return c.fill(0,52),c}figure(e,i=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,ve.length).set(e);let a=this.e.ac_pose(e?this.display:this.p,i,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,a*20)}step(e,i,t=0,a=0,s=0){this.e.ac_step(this.p,this.shapes,this.count,e,i,t,a,s)}};async function ea(r){let e=new AbortController,i=setTimeout(()=>e.abort(),15e3);try{return Pn(r,await Ot("city/"+r+".bin",e.signal))}finally{clearTimeout(i)}}function Pn(r,e){let[i,t,a,s]=new Uint32Array(e,0,4);if(i!==1413695297||t!==1||16+a*80+s*32!==e.byteLength)throw Error("Incompatible city file");return{index:r,pieces:new Float32Array(e,16,a*20),shapes:new Float32Array(e,16+a*80,s*8)}}var Nt=(r,e)=>B.findIndex(i=>Math.abs(r-i.x)<=144.001&&Math.abs(e-i.z)<=144.001);function Cn(r,e){let i=0,t=1/0;return B.forEach((a,s)=>{let n=(r-a.x)**2+(e-a.z)**2;n<t&&(t=n,i=s)}),i}var st=24,ls=(r,e)=>r*2048+e,xi=class{constructor(e){this.data=e;let i=e.shapes,t=e.pieces,a=new Map;for(let s=0;s<t.length;s+=20){let n=Math.floor(t[s+3]/st),o=Math.floor(t[s+11]/st),l=ls(n,o),c=a.get(l);c||(c={x:(n+.5)*st,z:(o+.5)*st,r:18,offsets:[]},a.set(l,c));let d=Math.max(Math.hypot(t[s],t[s+2]),Math.hypot(t[s+4],t[s+6]),Math.hypot(t[s+8],t[s+10]));c.r=Math.max(c.r,18+d*.76),c.offsets.push(s)}this.groups=[...a.values()];for(let s=0;s<i.length;s+=8){let[n,o,l,c,d,u,p,f]=i.subarray(s,s+8);if(n>=10){this.spots.push({zone:e.index,id:f,x:o,y:l,z:c,type:n,turn:d});continue}let g=n===3?Math.min(o,d):o-d/2,v=n===3?Math.max(o,d):o+d/2,m=n===3?Math.min(c,p):c-p/2,b=n===3?Math.max(c,p):c+p/2;for(let y=Math.floor((g-10)/st);y<=Math.floor((v+10)/st);y++)for(let x=Math.floor((m-10)/st);x<=Math.floor((b+10)/st);x++){let w=ls(y,x),k=this.cells.get(w);k||(k=[],this.cells.set(w,k)),k.push(s)}}}data;groups=[];cells=new Map;spots=[];draw(e,i,t){let a=this.data.pieces,s=i[32],n=i[34],o=i[36],l=Math.sin(o),c=Math.cos(o),d=Math.min(1.52,Math.atan(i[38]*i[39])+.12),u=Math.sin(d),p=Math.cos(d);for(let f of this.groups){let g=f.x-s,v=f.z-n,m=Math.hypot(g,v),b=g*l-v*c,y=g*c+v*l;if(!(m-f.r>t||m-f.r>26&&b*u-Math.abs(y)*p<-f.r))if(m<63+f.r)for(let x of f.offsets)e.groups[a[x+19]].append(a,x);else{let x=m*.0095;for(let w of f.offsets){let k=Math.abs(a[w])+Math.abs(a[w+1])+Math.abs(a[w+2]),T=Math.abs(a[w+4])+Math.abs(a[w+5])+Math.abs(a[w+6]),R=Math.abs(a[w+8])+Math.abs(a[w+9])+Math.abs(a[w+10]);k+T+R<3.2*x||Math.max(k,T,R)<x||e.groups[a[w+19]].append(a,w)}}}}},rr=class{constructor(e=ea,i=()=>performance.now()){this.request=e;this.now=i}request;now;zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};failures=new Map;reconnect(){this.failures.clear()}retrying(e){return this.failures.has(e)}async load(e){if(e<0||e>=B.length)throw Error("Unknown district");let i=this.zones.get(e);if(i)return i;let t=this.pending.get(e);if(t)return t;let a=this.request(e).then(s=>{let n=new xi(s);return this.failures.delete(e),this.zones.set(e,n),this.key=1/0,this.onload(n),n}).catch(s=>{let n=(this.failures.get(e)?.count??0)+1;throw this.failures.set(e,{count:n,next:this.now()+Math.min(2e4,1e3*2**(n-1))}),s}).finally(()=>this.pending.delete(e));return this.pending.set(e,a),a}stream(e,i,t=0,a=0){let s=Cn(e,i);if(this.lastZone=s,this.zones.size===B.length)return s;let n=Math.min(68,t*2),o=e+Math.sin(a)*n,l=i-Math.cos(a)*n,c=(d,u)=>Math.max(0,Math.abs(d)-144)**2+Math.max(0,Math.abs(u)-144)**2<188**2;return B.forEach((d,u)=>{if(this.zones.has(u)||this.pending.has(u)||!c(e-d.x,i-d.z)&&!c(o-d.x,l-d.z))return;let p=this.failures.get(u);(!p||this.now()>=p.next)&&this.load(u).catch(()=>{})}),s}collisions(e,i,t){let a=ls(Math.floor(i/st),Math.floor(t/st));if(a!==this.key){this.key=a;let s=e.world,n=0;this.active=[];for(let o of this.zones.values()){this.active.push(...o.spots);let l=o.cells.get(a);if(l)for(let c of l)s.set(o.data.shapes.subarray(c,c+8),n*8),n++}this.size=n}e.count=this.size}draw(e,i,t){for(let a of this.zones.values())a.draw(e,i,t);e.part(0,0,os-.5,-288,1800,1,1800,1285592,8)}};var cs=4096,sr=class{constructor(e){this.k=e;this.pieces=e.reserve(cs*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let i=e.e.ac_harbor(this.pieces,cs);if(!i)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new xi({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,i*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,i,t,a,s){let n=this.k,o=n.rider;e.collisions(n,o[h.x],o[h.z]);for(let l of e.zones.values()){let c=l.data.index,d=B[c];if(Math.abs(d.x-o[h.x])>144+s*.7||Math.abs(d.z-o[h.z])>144+s*.7)continue;let u=n.e.ac_live(n.p,c,t,a[c]||0,this.pieces,cs,this.bodies,120,this.info,2);if(!u)continue;let p=n.e.memory.buffer,f=new Uint32Array(p,this.info,2)[1];i.add(new Float32Array(p,this.pieces,u*20)),n.world.set(new Float32Array(p,this.bodies,f*8),n.count*8),n.count+=f}}},ar=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,i,t,a,s=14,n=1){for(let o=0;o<s;o++){let l=Math.random()*Math.PI*2,c=Math.random()*3.1*n,d=.19+Math.random()*.54;this.particles.push({x:e,y:i,z:t,vx:c*Math.cos(l),vy:(1+Math.random()*3.9)*n,vz:c*Math.sin(l),t:d,duration:d,hue:o%4?a:16776130,mesh:o%3?21:0,width:.06+Math.random()*.17})}}update(e,i,t,a,s){let n=t[h.x],o=t[h.y],l=t[h.z],c=t[h.mode],d=t[h.yaw],u=t[h.speed]>8,p=c===2||c===5||c===3||t[h.boosted]>0;if(t[h.jump_count]>this.lastJump&&this.burst(n,o,l,10289134,9,.62),t[h.land_count]>this.lastLand&&this.burst(n,o+.04,l,16773849,11,.57),t[h.serial]>this.lastTrick&&t[h.award]>180&&this.burst(n,o+.75,l,a,15,1.15),this.lastJump=t[h.jump_count],this.lastLand=t[h.land_count],this.lastTrick=t[h.serial],this.wheel+=e,u&&this.wheel>.018&&c!==1){this.wheel=0;for(let f of[-1,1]){let g=n+f*Math.cos(d)*.18,v=l+f*Math.sin(d)*.18;if(p)for(let b=0;b<4;b++){let y=.18+Math.random()*.15;this.particles.push({x:g,y:o+.06,z:v,vx:-Math.sin(d)*3.5+f*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(d)*3.5+f*Math.random()*2.7,t:y,duration:y,hue:b%2?a:16772408,mesh:0,width:.044})}let m=p?.32:.16;this.particles.push({x:g,y:o+.064,z:v,vx:0,vy:.19,vz:0,t:m,duration:m,hue:a,mesh:1,width:p?.081:.034})}}for(let f=this.particles.length-1;f>=0;f--){let g=this.particles[f];if(g.t-=e,g.t<=0||f>240||s){this.particles.splice(f,1);continue}let v=g.width*g.t/g.duration;g.x+=g.vx*e,g.y+=g.vy*e,g.z+=g.vz*e,g.mesh!==1&&(g.vy-=e*9.8),i.part(g.mesh,g.x,g.y,g.z,v,v,g.mesh===21?v:g.mesh===1?.8:v*8,g.hue,12,-d,0,g.t*5)}}};async function nr(){return $n(await Ot("prismkit.bin"))}function $n(r){let e=new DataView(r),i=new Uint8Array(r),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(i.length<8||e.getUint32(0,!0)!==843793217)throw t();let a=e.getUint32(4,!0);if(a===0||a>192)throw t();let s=[],n=8;for(let o=0;o<a;o++){if(n+80>i.length)throw t();let l=e.getUint32(n,!0),c=e.getUint32(n+4,!0),d=e.getUint32(n+8,!0),u=e.getFloat32(n+12,!0),p=c+d;if(l>65535||l===0||!c||c%3||d%3||d>c||!(u>=0&&u<1e4)||n+80+l*16+2*p>i.length)throw t();let f=new Float32Array(l*8),g=new Uint16Array(p),v=n+16;n+=80;for(let y=0;y<8;y++){let x=e.getFloat32(v+y*8,!0),w=e.getFloat32(v+y*8+4,!0);if(!Number.isFinite(x)||!(w>=0&&w<1e4))throw t();for(let k=0;k<l;k++)f[k*8+y]=x+(i[n+k]+256*i[n+k+l])*w;n+=2*l}let m=0;for(let y=0;y<p;y++){if(m=m+i[n+y]+256*i[n+y+p]&65535,m>=l)throw t();g[y]=m}n+=2*p;let b=0;for(let y=0;y<f.length;y+=8)b=Math.max(b,f[y]**2+f[y+1]**2+f[y+2]**2);s.push({vertices:f,indices:g,count:c,low:d,error:u,radius:Math.sqrt(b)+.002})}if(n!==i.length)throw t();return s}function or(r,e,i){if(!r.low||!e.n)return!1;let t=i[49]===4?.48:i[49]===3?.94:i[49]===2?1.29:1.85,a=r.error*i[45]/(2*i[39]*t),s=e.data;for(let n=0;n<e.n*20;n+=20){let o=s[n+3]-i[32],l=s[n+7]-i[33],c=s[n+11]-i[34],d=s[n]*s[n]+s[n+1]*s[n+1]+s[n+2]*s[n+2],u=s[n+4]*s[n+4]+s[n+5]*s[n+5]+s[n+6]*s[n+6],p=s[n+8]*s[n+8]+s[n+9]*s[n+9]+s[n+10]*s[n+10],f=o*o+l*l+c*c;if(f<9||Math.max(d,u,p)*a*a>f)return!1}return!0}var hs=class{data=new Float32Array(640);n=0;room(e){let i=(this.n+e)*20;if(i>this.data.length){let t=new Float32Array(Math.max(i,this.data.length*2));t.set(this.data),this.data=t}}append(e,i){this.room(1);let t=this.n++*20,a=i+20;for(;i<a;)this.data[t++]=e[i++]}},qt=class{groups=Array.from({length:192},()=>new hs);cull(e,i,t){let a=1/e[39],s=a/e[38],n=Math.sqrt(1+s*s),o=Math.sqrt(1+a*a),l=Math.hypot(e[16],e[20],e[24]),c=e[46]>1,d=t*e[39]/e[45];for(let u=0;u<i.length;u++){let p=this.groups[u],f=p.data,g=i[u].radius,v=0;for(let m=0;m<p.n*20;m+=20){let b=f[m+3],y=f[m+7],x=f[m+11],w=e[3]*b+e[7]*y+e[11]*x+e[15],k=g*Math.sqrt(Math.max(f[m]**2+f[m+1]**2+f[m+2]**2,f[m+4]**2+f[m+5]**2+f[m+6]**2,f[m+8]**2+f[m+9]**2+f[m+10]**2));if(!(w>21&&k<d*w||!(w+k>.098&&Math.abs(e[0]*b+e[4]*y+e[8]*x+e[12])<=w+k*n&&Math.abs(e[1]*b+e[5]*y+e[9]*x+e[13])<=w+k*o)&&(!c||k*l*e[46]<1||Math.abs(e[16]*b+e[20]*y+e[24]*x+e[28])>1+k*l||Math.abs(e[17]*b+e[21]*y+e[25]*x+e[29])>1+k*l))){if(v!==m)for(let R=0;R<20;R++)f[v+R]=f[m+R];v+=20}}p.n=v/20}}clear(){for(let e of this.groups)e.n=0}add(e){for(let i=0;i<e.length;i+=20)this.groups[e[i+19]].append(e,i)}part(e,i,t,a,s,n,o,l,c=0,d=0,u=0,p=0,f=0){let g=this.groups[e];g.room(1);let v=g.data,m=Math.sin(d),b=Math.cos(d),y=Math.cos(u),x=Math.sin(u),w=Math.cos(p),k=Math.sin(p),T=g.n++*20;v[T++]=(b*w+m*x*k)*s,v[T++]=y*k*s,v[T++]=(b*x*k-m*w)*s,v[T++]=i,v[T++]=(m*x*w-b*k)*n,v[T++]=y*w*n,v[T++]=(m*k+b*x*w)*n,v[T++]=t,v[T++]=m*y*o,v[T++]=-x*o,v[T++]=b*y*o,v[T++]=a,v[T++]=(l>>16&255)/255,v[T++]=(l>>8&255)/255,v[T++]=(l&255)/255,v[T++]=c,v[T++]=1,v[T++]=1,v[T++]=f,v[T++]=e}};var ta=`diagnostic(off, derivative_uniformity);
struct Camera {
    vp:mat4x4f, light:mat4x4f, eye:vec4f, aim:vec4f, weather:vec4f, frame:vec4f, fx:vec4f,subject:vec4f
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
    // Only moving traffic uses a negative layer. Cut away the part that
    // crosses the sight line with a screen-print edge. Carriages keep
    // their full collisions, shadows, reflections and photo silhouettes.
    if (!mirrored&&params.z<-.5&&cam.subject.w>0.){
        let ray:vec3f=cam.subject.xyz-cam.eye.xyz;
        let segment:f32=max(.001,length(ray));
        let axis:vec3f=ray/segment;
        let offset:vec3f=p-cam.eye.xyz;
        let along:f32=dot(offset,axis);
        if (along>0.&&along<segment+.12){
            let radius:f32=max(.001,(.34+along*.41)*cam.subject.w);
            let ratio:f32=length(offset-along*axis)/radius;
            let inkDot:vec2f=fract(pixelCoord*.2)-.5;
            if (ratio<.69+.81*dot(inkDot,inkDot)){discard;}
        }
    }
    // The replay is a second inverse-kinematics rig. A screen-door mask
    // keeps the rider in front visible without a sorted transparency pass.
    if (m==24){
        let cell:vec2f=floor(pixelCoord);
        let threshold:f32=fract(cell.x*.5+cell.y*.25);
        if (threshold>=.92*params.z){discard;}
        let edge:f32=pow(1.-clamp(abs(dot(baseNormal,toEye)),0.,1.),2.);
        let line:f32=step(.81,fract(p.y*11.-t*1.63));
        let tint:f32=dot(paint.rgb,vec3f(.24,.61,.15));
        let glow:f32=clamp(edge*.83+line*.17+tint*.42,0.,1.);
        let holo:vec3f=mix(vec3f(.014,.18,.66),vec3f(.12,1.85,2.8),glow);
        let uniformInk:vec3f=mix(paint.rgb*1.33,vec3f(1.83,.36,1.25),clamp(edge*.83+line*.29,.10,1.));
        return vec4f(packLight(mix(holo,uniformInk,params.x)),.584);
    }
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

`;var ia=`diagnostic(off, derivative_uniformity);
struct Camera {vp:mat4x4f,light:mat4x4f,eye:vec4f,aim:vec4f,weather:vec4f,frame:vec4f,fx:vec4f,subject:vec4f}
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
        let outline:vec3f=select(vec3f(.004,.003,.018),vec3f(.083,.91,1.61),abs(src.a-.584)<.003);
        c=mix(c,outline,edge*(.944-.71*smoothstep(9.,80.,d)));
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


// Coverage correction on the finished, tone-mapped frame. Find the two ends
// of a stair step along the ink stroke. Only move the sample toward the
// adjacent pixel when the nearest end crosses the local midpoint.
fn grayAt(at:vec2f)->f32 {
    return dot(blurSource(at),vec3f(.26,.63,.11));
}
fn inkEnd(start:vec2f,dir:vec2f,mid:f32,limit:f32)->vec2f {
    var delta:f32=grayAt(start+dir)-mid;
    if (abs(delta)>limit){return vec2f(1.,delta);}
    delta=grayAt(start+dir*2.)-mid;
    if (abs(delta)>limit){return vec2f(2.,delta);}
    delta=grayAt(start+dir*3.5)-mid;
    if (abs(delta)>limit){return vec2f(3.5,delta);}
    delta=grayAt(start+dir*6.)-mid;
    if (abs(delta)>limit){return vec2f(6.,delta);}
    return vec2f(10.,0.);
}
fn smoothInk(uv:vec2f)->vec4f {
    let dx:vec2f=vec2f(1./cam.frame.x,0.);
    let dy:vec2f=vec2f(0.,1./cam.frame.y);
    let center:vec3f=blurSource(uv);
    let m:f32=dot(center,vec3f(.26,.63,.11));
    let l:f32=grayAt(uv-dx);
    let r:f32=grayAt(uv+dx);
    let u:f32=grayAt(uv+dy);
    let d:f32=grayAt(uv-dy);
    let high:f32=max(m,max(max(l,r),max(u,d)));
    let span:f32=high-min(m,min(min(l,r),min(u,d)));
    if (span<max(.057,.105*high)){return vec4f(center,1.);}
    let ul:f32=grayAt(uv-dx+dy);
    let ur:f32=grayAt(uv+dx+dy);
    let dl:f32=grayAt(uv-dx-dy);
    let dr:f32=grayAt(uv+dx-dy);
    let alongX:f32=2.*abs(u+d-2.*m)+abs(ul+dl-2.*l)+abs(ur+dr-2.*r);
    let alongY:f32=2.*abs(l+r-2.*m)+abs(ul+ur-2.*u)+abs(dl+dr-2.*d);
    let horiz:bool=alongX>=alongY;
    let tangent:vec2f=select(dy,dx,horiz);
    let up:f32=select(r,u,horiz);
    let down:f32=select(l,d,horiz);
    let plus:bool=abs(up-m)>=abs(down-m);
    let across:vec2f=select(dx,dy,horiz)*select(-1.,1.,plus);
    let opposite:f32=select(down,up,plus);
    let mid:f32=(opposite+m)*.5;
    let threshold:f32=.22*abs(opposite-m);
    let start:vec2f=uv+across*.5;
    let a:vec2f=inkEnd(start,tangent,mid,threshold);
    let b:vec2f=inkEnd(start,-tangent,mid,threshold);
    let turn:vec2f=select(a,b,b.x<a.x);
    let edgePull:f32=select(0.,.5-turn.x/(a.x+b.x),turn.y*(m-mid)<0.);
    // Protect fine halftones. A small contribution only fills isolated
    // bright/dark pinholes where both sides oppose the centre sample.
    let avg:f32=((l+r+u+d)*2.+ul+ur+dl+dr)/12.;
    let dotFill:f32=.21*smoothstep(.35,.89,abs(m-avg)/span);
    let coverage:f32=max(dotFill,edgePull);
    return vec4f(blurSource(uv+across*coverage),1.);
}

@fragment fn edgeColor(q:Quad)->@location(0) vec4f {return smoothInk(q.uv);}
@fragment fn ambientColor(q:Quad)->@location(0) vec4f {return airAt(q.uv);}
@fragment fn glowColor(q:Quad)->@location(0) vec4f {return glowAt(q.uv);}
@fragment fn blurX(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(1.,0.));}
@fragment fn blurY(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(0.,1.));}
@fragment fn printColor(q:Quad)->@location(0) vec4f {return printScene(q.uv);}
`;var ra=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var ds=80;async function lr(r,e,i,t=!1){if(!navigator.gpu)return;let a=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!a||!t&&a.info?.isFallbackAdapter)return;let s=await a.requestDevice({label:"Prism Bay"}),n=navigator.gpu.getPreferredCanvasFormat();s.pushErrorScope("validation");let o=s.createBuffer({label:"Camera",size:224,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=s.createShaderModule({label:"City ink",code:ta}),c=s.createShaderModule({label:"Halftone edges",code:ia}),d=s.createShaderModule({label:"Paper mipmaps",code:ra}),u=(C,W)=>{let Y=s.createBuffer({size:Math.ceil(C.byteLength/4)*4,usage:W,mappedAtCreation:!0});return new Uint8Array(Y.getMappedRange()).set(new Uint8Array(C.buffer,C.byteOffset,C.byteLength)),Y.unmap(),Y},p=e.map(C=>({vertex:u(C.vertices,GPUBufferUsage.VERTEX),indices:u(C.indices,GPUBufferUsage.INDEX),count:C.count,low:C.low,offset:0,small:!1})),f=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(C,W)=>({shaderLocation:3+W,offset:W*16,format:"float32x4"}))}],g={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),m=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),b=C=>s.createRenderPipelineAsync({label:C,layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:C,targets:[{format:"rgba8unorm"}]}}),y=await Promise.all([s.createRenderPipelineAsync({label:"Sun",layout:s.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:f},depthStencil:{...g,depthBias:2,depthBiasSlopeScale:1.1}}),s.createRenderPipelineAsync({label:"Ink",layout:s.createPipelineLayout({bindGroupLayouts:[v,m]}),vertex:{module:l,entryPoint:"meshVertex",buffers:f},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:g}),s.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:"printColor",targets:[{format:n}]}}),s.createComputePipelineAsync({layout:"auto",compute:{module:d,entryPoint:"reduce"}}),s.createRenderPipelineAsync({label:"Planar reflection",layout:s.createPipelineLayout({bindGroupLayouts:[v,m]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:f},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:g}),b("ambientColor"),b("glowColor"),b("blurX"),b("blurY"),s.createRenderPipelineAsync({label:"Subpixel coverage",layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:"edgeColor",targets:[{format:n}]}})]).catch(async C=>{let Y=(await Promise.all([l,c,d].map(O=>O.getCompilationInfo()))).flatMap(O=>O.messages.map(le=>le.lineNum+":"+le.linePos+" "+le.message));throw s.destroy(),Error(Y.join(`
`)||C.message)}),[x,w,k,T,R,_,$,M,z,S]=y,I=(C,...W)=>s.createBindGroup({layout:C,entries:W.map((Y,O)=>({binding:O,resource:Y}))}),oe=I(v,{buffer:o}),be=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,ae=s.createTexture({label:"Paper",size:[256,256,i.length],mipLevelCount:9,format:"rgba8unorm",usage:be|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),de=ae.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),ue=s.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),F=s.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),j=(C,W)=>{let Y=W.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,256,256).data;s.queue.writeTexture({texture:ae,origin:[0,0,C]},Y,{bytesPerRow:1024},[256,256,1])},V=(C,W)=>{let Y=s.createCommandEncoder(),O=Y.beginComputePass();O.setPipeline(T);let le=(ce,L)=>ae.createView({dimension:"2d-array",baseMipLevel:ce,mipLevelCount:1,baseArrayLayer:C,arrayLayerCount:W,usage:L});for(let ce=1;ce<=8;ce++){O.setBindGroup(0,I(T.getBindGroupLayout(0),le(ce-1,GPUTextureUsage.TEXTURE_BINDING),le(ce,GPUTextureUsage.STORAGE_BINDING)));let L=Math.ceil((256>>ce)/8);O.dispatchWorkgroups(L,L,W)}O.end(),s.queue.submit([Y.finish()])};i.forEach((C,W)=>j(W,C)),V(0,i.length);let ge=await s.popErrorScope();if(ge)throw s.destroy(),Error(ge.message);let P=r.getContext("webgpu");if(!P){s.destroy();return}P.configure({device:s,format:n,alphaMode:"opaque"});let N=!1;s.lost.then(C=>{!N&&C.reason!=="destroyed"&&r.dispatchEvent(new Event("graphics-lost"))});let q=(C,W,Y)=>s.createTexture({size:[C,W],format:Y,usage:be}),G=(C,W,Y,O=!1)=>{let le=Math.ceil(C/Y),ce=Math.ceil(W/Y),L=q(le,ce,"rgba8unorm"),U=O?q(le,ce,"depth24plus"):void 0;return{color:L,z:U,view:L.createView(),depth:U?.createView()}},Z,ee,K,Ee,dt,we,Le,ze,ke,We,zt=G(1,1,1),Ve=s.createSampler({minFilter:"linear",magFilter:"linear"}),oi,li,Rt,At,Xi,Qi,Ji,Et,re=new Float32Array(0),J=0,je=(...C)=>C.forEach(W=>{W?.color?.destroy(),W?.z?.destroy()});function tt(C,W){return s.createBindGroup({layout:C.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:o}},...W.map(([Y,O])=>({binding:Y,resource:O}))]})}function ci(C,W,Y,O){Z?.width===Y&&we?.color?.width===C&&we?.color?.height===W&&J===O||(J=O,Z?.destroy(),Z=q(Y,Y,"depth24plus"),ee=Z.createView(),je(we,Le,ze,ke,We),we=G(C,W,1,!0),Le=G(C,W,2,!0),ze=G(C,W,2),ke=G(C,W,O),We=G(C,W,O),oi=I(m,de,ue,ee,F,Le.view,Ve),li=I(m,de,ue,ee,F,zt.view,Ve),Rt=tt(_,[[2,we.depth],[6,ee],[7,F]]),Xi=tt($,[[1,we.view]]),Qi=tt(M,[[5,Ve],[8,ke.view]]),Ji=tt(z,[[5,Ve],[8,We.view]]),At=tt(k,[[1,we.view],[2,we.depth],[3,ze.view],[4,ke.view],[5,Ve]]))}function er(C,W){let Y=0;for(let O=0;O<p.length;O++)p[O].offset=Y*ds,Y+=C.groups[O].n;re.length<Y*20&&(re=new Float32Array(Math.max(Y*30,32768)),Et?.destroy(),Et=s.createBuffer({size:re.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let O=0;O<p.length;O++){let le=C.groups[O];p[O].small=or(e[O],le,W),le.n&&re.set(le.data.subarray(0,le.n*20),p[O].offset/4)}s.queue.writeBuffer(Et,0,re.buffer,0,Y*ds)}function Ye(C,W,Y){C.setPipeline(Y),C.setBindGroup(0,oe),Y!==x&&C.setBindGroup(1,Y===R?li:oi);for(let O=0;O<p.length;O++){let le=W.groups[O].n;if(le){let ce=p[O];C.setVertexBuffer(0,ce.vertex),C.setVertexBuffer(1,Et,ce.offset,le*ds);let L=ce.low>0&&(Y!==w||ce.small);C.setIndexBuffer(ce.indices,"uint16"),C.drawIndexed(L?ce.low:ce.count,le,L?ce.count:0)}}C.end()}let it=C=>({view:C,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),ut=C=>({view:C,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:a.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(a.info?.description||""),update(C,...W){W.forEach((Y,O)=>j(C+O,Y)),W.length&&V(C,W.length)},draw(C,W){ci(r.width,r.height,Math.max(1,C[46]),C[49]===4?3:4),s.queue.writeBuffer(o,0,C.buffer,C.byteOffset,C.byteLength),er(W,C);let Y=s.createCommandEncoder(),O=(ce,L,U)=>{let he=Y.beginRenderPass({colorAttachments:[ut(ce)]});he.setPipeline(L),he.setBindGroup(0,U),he.draw(3),he.end()};C[46]>1&&Ye(Y.beginRenderPass({colorAttachments:[],depthStencilAttachment:it(ee)}),W,x),rt(C,jt)&&Ye(Y.beginRenderPass({colorAttachments:[ut(Le.view)],depthStencilAttachment:it(Le.depth)}),W,R),Ye(Y.beginRenderPass({colorAttachments:[ut(we.view)],depthStencilAttachment:it(we.depth)}),W,w),rt(C,bi)&&O(ze.view,_,Rt),rt(C,vi)&&(O(ke.view,$,Xi),O(We.view,M,Qi),O(ke.view,z,Ji));let le=P.getCurrentTexture().createView();rt(C,yi)?((!K||K.width!==r.width||K.height!==r.height)&&(K?.destroy(),K=q(r.width,r.height,n),Ee=K.createView(),dt=tt(S,[[5,Ve],[8,Ee]])),O(Ee,k,At),O(le,S,dt)):O(le,k,At),s.queue.submit([Y.finish()])},dispose(){N=!0,P.unconfigure(),K?.destroy();for(let C of p)C.vertex.destroy(),C.indices.destroy();Et?.destroy(),o.destroy(),je(we,Le,ze,ke,We,zt),Z?.destroy(),ae.destroy(),s.destroy()}}}var cr=`#version 300 es
precision highp float;
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(location=3) in vec4 colX;
layout(location=4) in vec4 colY;
layout(location=5) in vec4 colZ;
layout(location=6) in vec4 ink;
layout(location=7) in vec4 params;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; vec4 subject; };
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
`;var us=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 P;
in vec3 N;
in vec2 st;
flat in vec4 paint;
flat in vec4 detail;
in vec4 sunClip;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; vec4 subject; };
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
    // Only moving traffic uses a negative layer. Cut away the part that
    // crosses the sight line with a screen-print edge. Carriages keep
    // their full collisions, shadows, reflections and photo silhouettes.
    if (!mirrored&&params.z<-.5&&subject.w>0.){
        vec3 ray=subject.xyz-eye.xyz;
        float segment=max(.001,length(ray));
        vec3 axis=ray/segment;
        vec3 offset=p-eye.xyz;
        float along=dot(offset,axis);
        if (along>0.&&along<segment+.12){
            float radius=max(.001,(.34+along*.41)*subject.w);
            float ratio=length(offset-along*axis)/radius;
            vec2 inkDot=fract(pixelCoord*.2)-.5;
            if (ratio<.69+.81*dot(inkDot,inkDot)){discard;}
        }
    }
    // The replay is a second inverse-kinematics rig. A screen-door mask
    // keeps the rider in front visible without a sorted transparency pass.
    if (m==24){
        vec2 cell=floor(pixelCoord);
        float threshold=fract(cell.x*.5+cell.y*.25);
        if (threshold>=.92*params.z){discard;}
        float edge=pow(1.-clamp(abs(dot(baseNormal,toEye)),0.,1.),2.);
        float line=step(.81,fract(p.y*11.-t*1.63));
        float tint=dot(paint.rgb,vec3(.24,.61,.15));
        float glow=clamp(edge*.83+line*.17+tint*.42,0.,1.);
        vec3 holo=mix(vec3(.014,.18,.66),vec3(.12,1.85,2.8),glow);
        vec3 uniformInk=mix(paint.rgb*1.33,vec3(1.83,.36,1.25),clamp(edge*.83+line*.29,.10,1.));
        return vec4(packLight(mix(holo,uniformInk,params.x)),.584);
    }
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
`;var $t=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var _t=`#version 300 es
precision highp float;
in vec2 uv;
uniform highp sampler2D sceneColor;
uniform highp sampler2D sceneDepth;
uniform highp sampler2DShadow shadows;
uniform highp sampler2D air;
uniform highp sampler2D blur;
uniform highp sampler2D halo;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; vec4 subject; };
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
        vec3 outline=pick(vec3(.004,.003,.018),vec3(.083,.91,1.61),abs(src.a-.584)<.003);
        c=mix(c,outline,edge*(.944-.71*smoothstep(9.,80.,d)));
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


// Coverage correction on the finished, tone-mapped frame. Find the two ends
// of a stair step along the ink stroke. Only move the sample toward the
// adjacent pixel when the nearest end crosses the local midpoint.
float grayAt(vec2 at) {
    return dot(blurSource(at),vec3(.26,.63,.11));
}
vec2 inkEnd(vec2 start, vec2 dir, float mid, float limit) {
    float delta=grayAt(start+dir)-mid;
    if (abs(delta)>limit){return vec2(1.,delta);}
    delta=grayAt(start+dir*2.)-mid;
    if (abs(delta)>limit){return vec2(2.,delta);}
    delta=grayAt(start+dir*3.5)-mid;
    if (abs(delta)>limit){return vec2(3.5,delta);}
    delta=grayAt(start+dir*6.)-mid;
    if (abs(delta)>limit){return vec2(6.,delta);}
    return vec2(10.,0.);
}
vec4 smoothInk(vec2 uv) {
    vec2 dx=vec2(1./frame.x,0.);
    vec2 dy=vec2(0.,1./frame.y);
    vec3 center=blurSource(uv);
    float m=dot(center,vec3(.26,.63,.11));
    float l=grayAt(uv-dx);
    float r=grayAt(uv+dx);
    float u=grayAt(uv+dy);
    float d=grayAt(uv-dy);
    float high=max(m,max(max(l,r),max(u,d)));
    float span=high-min(m,min(min(l,r),min(u,d)));
    if (span<max(.057,.105*high)){return vec4(center,1.);}
    float ul=grayAt(uv-dx+dy);
    float ur=grayAt(uv+dx+dy);
    float dl=grayAt(uv-dx-dy);
    float dr=grayAt(uv+dx-dy);
    float alongX=2.*abs(u+d-2.*m)+abs(ul+dl-2.*l)+abs(ur+dr-2.*r);
    float alongY=2.*abs(l+r-2.*m)+abs(ul+ur-2.*u)+abs(dl+dr-2.*d);
    bool horiz=alongX>=alongY;
    vec2 tangent=pick(dy,dx,horiz);
    float up=pick(r,u,horiz);
    float down=pick(l,d,horiz);
    bool plus=abs(up-m)>=abs(down-m);
    vec2 across=pick(dx,dy,horiz)*pick(-1.,1.,plus);
    float opposite=pick(down,up,plus);
    float mid=(opposite+m)*.5;
    float threshold=.22*abs(opposite-m);
    vec2 start=uv+across*.5;
    vec2 a=inkEnd(start,tangent,mid,threshold);
    vec2 b=inkEnd(start,-tangent,mid,threshold);
    vec2 turn=pick(a,b,b.x<a.x);
    float edgePull=pick(0.,.5-turn.x/(a.x+b.x),turn.y*(m-mid)<0.);
    // Protect fine halftones. A small contribution only fills isolated
    // bright/dark pinholes where both sides oppose the centre sample.
    float avg=((l+r+u+d)*2.+ul+ur+dl+dr)/12.;
    float dotFill=.21*smoothstep(.35,.89,abs(m-avg)/span);
    float coverage=max(dotFill,edgePull);
    return vec4(blurSource(uv+across*coverage),1.);
}

void main(){
#ifdef EDGES
    pixel=smoothInk(uv);
#elif defined(AIR)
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
`;function pt(r,e,i){let t=r.createProgram();for(let[a,s]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let n=r.createShader(a);if(r.shaderSource(n,s),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(n)||"Shader rejected");r.attachShader(t,n),r.deleteShader(n)}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Shader link failed");return r.uniformBlockBinding(t,r.getUniformBlockIndex(t,"Camera"),0),t}function hr(r,e,i){let t=r.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let a=pt(t,cr,us),s=pt(t,cr.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),n=pt(t,$t,_t),o=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,o),t.bufferData(t.UNIFORM_BUFFER,224,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,o);let l=e.map(({vertices:P,indices:N})=>{let q=t.createVertexArray();t.bindVertexArray(q);let G=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,G),t.bufferData(t.ARRAY_BUFFER,P,t.STATIC_DRAW);let Z=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Z),t.bufferData(t.ELEMENT_ARRAY_BUFFER,N,t.STATIC_DRAW);for(let K=0;K<3;K++)t.enableVertexAttribArray(K),t.vertexAttribPointer(K,K===2?2:3,t.FLOAT,!1,32,K*12);let ee=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,ee);for(let K=0;K<5;K++)t.enableVertexAttribArray(3+K),t.vertexAttribPointer(3+K,4,t.FLOAT,!1,80,K*16),t.vertexAttribDivisor(K+3,1);return{vao:q,v:G,e:Z,instances:ee,capacity:0,small:!1}});t.bindVertexArray(null);let c=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,c),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,i.length);let d=(P,N)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,N,256,256,1,t.RGBA,t.UNSIGNED_BYTE,P)};i.forEach(d),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let u=t.getExtension("EXT_texture_filter_anisotropic");u&&t.texParameterf(t.TEXTURE_2D_ARRAY,u.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let p=t.createTexture(),f=t.createFramebuffer();t.bindTexture(t.TEXTURE_2D,p),t.texStorage2D(t.TEXTURE_2D,9,t.RGBA8,256,256),t.bindTexture(t.TEXTURE_2D,null);let g=(P,...N)=>{t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,c),t.bindTexture(t.TEXTURE_2D,p),t.bindFramebuffer(t.READ_FRAMEBUFFER,f);for(let q of N){t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,q),t.generateMipmap(t.TEXTURE_2D);for(let G=0;G<=8;G++){let Z=256>>G;t.framebufferTexture2D(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,p,G),t.copyTexSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,P,0,0,Z,Z)}P++}t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)},v=(P,N)=>P.replace("#version 300 es",`#version 300 es
#define `+N),m=pt(t,v(cr,"REFLECT"),v(us,"REFLECT")),b=pt(t,$t,v(_t,"AIR")),y=pt(t,$t,v(_t,"GLOW")),x=pt(t,$t,v(_t,"CROSS")),w=pt(t,$t,v(_t,"DOWN")),k=pt(t,$t,v(_t,"EDGES")),T=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let P of[a,m,n,b,y,x,w,k])t.useProgram(P),T.forEach((N,q)=>{let G=t.getUniformLocation(P,N);G!==null&&t.uniform1i(G,q)});function R(P,N){return{fbo:t.createFramebuffer(),width:0,height:0,z:P?t.createTexture():null,color:N?t.createTexture():null}}let _=R(!0,!1),$=R(!0,!0),M=R(!0,!0),z=R(!1,!0),S=R(!1,!0),I=R(!1,!0),oe=R(!1,!0),be=R(!1,!0),ae=[_,$,M,z,S,I,oe,be],de=(P,N)=>{t.activeTexture(t.TEXTURE0+P),t.bindTexture(t.TEXTURE_2D,N)},ue=(P,N,q)=>{if(!(P.width===N&&P.height===q)){P.width=N,P.height=q,t.bindFramebuffer(t.FRAMEBUFFER,P.fbo);for(let G of[P.color,P.z]){if(!G)continue;let Z=G===P.z;de(9,G),t.texImage2D(t.TEXTURE_2D,0,Z?t.DEPTH_COMPONENT24:t.RGBA8,N,q,0,Z?t.DEPTH_COMPONENT:t.RGBA,Z?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let ee=P===_||!Z&&P!==$?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,ee),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,ee),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,Z?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,G,0)}if(P===_&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");de(9,null)}};ue(be,1,1);let F=P=>{t.bindFramebuffer(t.FRAMEBUFFER,P.fbo),t.viewport(0,0,P.width,P.height)},j=(P,N=!1)=>{for(let q=0;q<l.length;q++){let G=P.groups[q].n;if(!G)continue;t.bindVertexArray(l[q].vao);let Z=e[q],ee=Z.low>0&&(N||l[q].small);t.drawElementsInstanced(t.TRIANGLES,ee?Z.low:Z.count,t.UNSIGNED_SHORT,ee?Z.count*2:0,G)}},V=(P,N)=>{F(P),t.useProgram(N),t.drawArrays(t.TRIANGLES,0,3)},ge=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!ge&&/swiftshader|llvmpipe|software/i.test(t.getParameter(ge.UNMASKED_RENDERER_WEBGL)),update:g,draw(P,N){let q=r.width,G=r.height,Z=Math.max(P[46],1),ee=rt(P,vi),K=rt(P,bi),Ee=rt(P,jt),dt=rt(P,yi);dt&&ue(oe,q,G);let we=P[49]===4?3:4;ue(_,Z,Z),ue($,q,G),Ee&&ue(M,Math.ceil(q/2),Math.ceil(G/2)),K&&ue(z,Math.ceil(q/2),Math.ceil(G/2)),ee&&(ue(S,Math.ceil(q/we),Math.ceil(G/we)),ue(I,S.width,S.height)),t.bindBuffer(t.UNIFORM_BUFFER,o),t.bufferSubData(t.UNIFORM_BUFFER,0,P);for(let Le=0;Le<l.length;Le++){let ze=l[Le],ke=N.groups[Le];ke.n&&(ze.small=or(e[Le],ke,P),t.bindBuffer(t.ARRAY_BUFFER,ze.instances),ke.data.length>ze.capacity&&(ze.capacity=ke.data.length,t.bufferData(t.ARRAY_BUFFER,ze.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,ke.data,0,ke.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),Z>1&&(F(_),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(s),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),j(N,!0),t.disable(t.POLYGON_OFFSET_FILL)),de(1,_.z),de(4,be.color),Ee&&(F(M),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(m),j(N,!0),de(4,M.color)),F($),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(a),j(N),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),de(2,$.color),de(3,$.z),K&&V(z,b),ee&&(V(S,y),de(6,S.color),V(I,x),de(6,I.color),V(S,w)),de(5,K?z.color:be.color),de(7,ee?S.color:be.color),dt&&(V(oe,n),de(6,oe.color)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,q,G),t.useProgram(dt?k:n),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let P of[a,s,m,n,b,y,x,w,k])t.deleteProgram(P);t.deleteBuffer(o),l.forEach(P=>{t.deleteBuffer(P.instances),t.deleteBuffer(P.v),t.deleteBuffer(P.e),t.deleteVertexArray(P.vao)}),t.deleteTexture(p),t.deleteFramebuffer(f),t.deleteTexture(c);for(let P of ae)t.deleteTexture(P.color),t.deleteTexture(P.z),t.deleteFramebuffer(P.fbo)}}}function sa(){let r=[];function e(){let M=mi();return r.push(M),M.getContext("2d")}let i=e();i.fillStyle="#17121e",i.fillRect(0,66,256,41),i.fillRect(0,220,256,6),i.fillStyle="#fff4dd",i.fillRect(0,70,256,22),i.fillRect(0,212,256,6),i.fillStyle="#ff6127",i.fillRect(0,33,256,30);let t=(M,z,S="#180f22")=>{M.fillStyle=S,M.fill(new Path2D(z))},a="#120d20df",s="#12092c66",n="#e0ccff33";t(i,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",s);let o=e(),l=e(),c=e(),d=e();for(let M of[o,l]){for(let z of[63,192])M.fillStyle=s,M.fillRect(z,0,2,256),M.fillStyle=n,M.fillRect(z+3,0,1,256),M.strokeStyle=a,M.lineWidth=.78,M.setLineDash([3,2]),M.beginPath(),M.moveTo(z+5,0),M.lineTo(z+5,256),M.stroke();t(M,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",a),t(M,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",s),t(M,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",n)}t(o,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",a),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",a);for(let M of[o,l,d])for(let z=0;z<49;z++){let S=43*z%256,I=(12*z*z+29*z)%251;M.fillStyle=s,M.fillRect(S,I,.65,3+z%6)}for(let M of[d,c]){M.fillStyle=s,M.fillRect(0,227,256,3),M.fillRect(0,183,256,1);for(let z=0;z<62;z++)M.fillStyle=a,M.fillRect(z*4,218,2.6,1.72)}for(let M of[-1,1]){c.save(),c.translate(M<0?256:0,0),c.scale(M,1),t(c,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",s),c.fillStyle=a;for(let z=0;z<5;z++)c.fillRect(94+4*z,103+2*z,2,6),c.fillRect(3+5*z,176+2*z,1.8,3);c.restore()}let u=e(),p=e();for(let M=0;M<42;M++){let z=6.12*M;u.fillStyle="#4935509e",u.fillRect(z,0,2,256),u.fillStyle="#10091bd0",u.fillRect(z+2.7,0,2,256)}u.fillStyle=a,u.fillRect(0,146,256,9),u.fillRect(0,215,256,4),t(p,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(p,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(p,"M124 146L121 0H132L133 154L149 256H111Z",a);let f=e(),g=e(),v=e();for(let M of[f,g]){M.strokeStyle=a,M.lineWidth=1.4,M.setLineDash([7,2]);for(let z of[142,147,224,232,237])M.beginPath(),M.moveTo(0,z),M.lineTo(256,z),M.stroke();M.fillStyle=s,M.fillRect(0,220,256,3);for(let z=0;z<6;z++)M.fillRect(43*z,0,1.42,141)}for(let M=0;M<3;M++)v.fillStyle=M===0?s:n,v.fillRect(0,16+M*33,256,5);v.fillStyle=a,v.fillRect(0,8,256,6);let m=(M,z,S,I)=>{M.fillStyle=I,M.fillRect(0,z,256,S)},b="#fff5dd",y="#1d172a",x="#fa3718";for(let M=0;M<12;M++){let z=e();if(M===0){z.drawImage(i.canvas,0,0);continue}if(M===1){for(let S=0;S<256;S+=5)for(let I=0;I<256;I+=4)z.fillStyle=s,z.fillRect(I+S%2,S,1.2,2);m(z,199,14,y),m(z,219,12,b),m(z,232,8,y)}else if(M===2)t(z,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",b),m(z,193,6,y);else if(M===3||M===4){let S=M===3?x:y;t(z,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",S),t(z,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",b),m(z,219,21,S),m(z,212,6,b)}else M===5||M===7?(m(z,196,8,y),t(z,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",M===7?y:"#215532")):M===6||M===9?(m(z,166,24,b),m(z,151,8,b),t(z,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",M===9?"#ff385c":b)):M===10?(m(z,205,23,y),m(z,107,7,x),t(z,"M40 216L76 22H136L188 222L132 141L117 50Z",y)):(m(z,56,31,y),m(z,221,27,y),m(z,81,7,"#2be2ff"),m(z,95,3,y));t(z,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",s)}let w=e();w.fillStyle=y,w.textAlign="center",w.font='italic 800 222px "Barlow Condensed"',w.fillText("08",120,207,235),m(w,225,9,y);let k=e(),T=e(),R=e(),_=e(),$=e();for(let M of[k,T,R,$])for(let z=0;z<256;z+=4)M.fillStyle=s,M.fillRect(z,0,1.21,256);m(k,33,31,b),m(k,86,23,b),m(k,192,9,b),m(T,36,7,y);for(let M=0;M<9;M++)t(T,`M${M*33+4} 68l7 0 -9 98 -8 0Z`,y);return m(R,39,22,x),m(R,65,9,b),m($,215,11,b),m($,237,9,y),t(_,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",a),r}var nt="#fff5d4",Te="#101027",ur=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],jn=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Gn=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],On=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],Nn=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function mt(r,e,...i){r.fillStyle=e,r.beginPath(),r.moveTo(i[0],i[1]);for(let t=2;t<i.length;t+=2)r.lineTo(i[t],i[t+1]);r.closePath(),r.fill()}function at(r,e,i,t,a,s,n,o=0,l='800 italic 88px "Barlow Condensed"'){r.save(),r.textAlign="center",r.textBaseline="middle",r.font=l,r.translate(i,t),r.scale(a/Math.max(r.measureText(e).width,1),s/67),o&&(r.lineJoin="round",r.lineWidth=o,r.strokeStyle=Te,r.strokeText(e,0,0)),r.fillStyle=n,r.fillText(e,0,0),r.restore()}function xt(r,e,i,t,a){r.fillStyle=a,r.beginPath(),r.arc(e,i,t,0,Math.PI*2),r.fill()}function dr(r,e,i,t,a,s){mt(r,s,e,i-a,e+.16*t,i-.18*a,e+t,i,e+.16*t,i+.18*a,e,i+a,e-.16*t,i+.18*a,e-t,i,e-.16*t,i-.18*a)}function qn(r,e,i,t,a,s){r.save(),r.translate(e,i),r.scale(t/100,t/100),r.rotate(-.19);for(let[n,o]of[[Te,6],[a,0]]){let l=39+o;mt(r,n,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let n of[-1,1])xt(r,n*16,-1,12,Te),xt(r,n*16+2,0,7,nt),xt(r,n*16+5,-2,5,Te),mt(r,s,n*45,-5,n*53,14,n*62,9,n*48,-15);mt(r,nt,-17,14,0,21,22,12,9,28,-9,26),r.restore()}function fs(r,e,i,t=330){r.fillStyle=i;for(let a=0;a<t;a++){let s=e()*256,n=e()*256;r.fillRect(s,n,e()*3+.31,e()*1.6+.3)}}function Wn(r,e,i){let[t,a,s]=ur[e];for(let n=0;n<31;n++){let o=17+i()*219,l=89+i()*78,c=6+i()*15;xt(r,o,l,c,n%2?s:t),xt(r,o,l,c*.82,Te),n%3===0&&(r.fillRect(o,l,i()*2+1,49),xt(r,o+1,l+49,1.8,Te))}for(let n=0;n<20;n++){let o=i()*220+15,l=i()*170+43;xt(r,o,l,i()*5,n%2?t:s)}mt(r,s,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),mt(r,Te,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),r.save(),r.translate(128,132),r.rotate(-.12),r.transform(1,-.04,-.13,1,0,0);for(let[n,o,l]of[[10,t,18],[4,Te,12],[0,nt,3]])at(r,jn[e],n*.34,n,205,93,o,l);r.restore(),mt(r,a,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),dr(r,38,55,17,32,a),dr(r,228,161,19,43,nt),r.globalCompositeOperation="source-atop",fs(r,i,"#14205e55"),r.globalCompositeOperation="source-over"}function Vn(r,e){let[i,t]=ur[e];r.fillStyle=Te,r.fillRect(0,0,256,256),r.fillStyle=nt,r.fillRect(3,8,250,240),r.fillStyle=Te,r.fillRect(5,14,246,228),r.fillStyle=t,r.fillRect(12,29,52,197),at(r,String(e+1).padStart(2,"0"),38,128,39,133,Te),at(r,B[e].name.toUpperCase(),157,98,161,97,nt),at(r,B[e].local.toUpperCase(),157,181,157,46,i)}function Yn(r,e){let i=e%2?nt:"#ffdb17";r.strokeStyle=i,r.lineWidth=5,r.beginPath(),r.arc(128,128,120,0,2*Math.PI),r.stroke(),r.beginPath(),r.arc(128,128,100,.21,2.64),r.stroke(),r.save(),r.translate(128,128),r.rotate(-.145),at(r,B[e].short,0,-10,152,103,i),at(r,"PRISM   /   BAY",0,52,128,18,i),r.restore(),dr(r,52,57,16,27,i),dr(r,211,162,21,29,i)}function Zn(r,e,i){let[t,a,s]=ur[e];r.fillStyle=a,r.fillRect(0,0,256,256),r.fillStyle=Te,r.fillRect(6,5,244,246),r.fillStyle=t,r.fillRect(12,10,232,231),mt(r,s,12,11,166,11,29,235,12,228),mt(r,a,244,12,244,219,69,236,164,128);for(let n=0;n<10;n++)for(let o=0;o<17;o++)xt(r,21+n*9,27+o*9,(10-n)*.36,Te);qn(r,135,95,133,nt,s),at(r,On[e],125,165,210,44,nt,8),at(r,"PRISM FM  \u2022  88.5",130,208,178,22,Te,0,"88px Anton"),fs(r,i,"#fffed766",470)}function Kn(r,e,i){let[t,a,s]=ur[e];r.fillStyle=Te,r.fillRect(0,0,256,256);for(let n=0;n<3;n++)r.fillStyle=n===1?s:a,r.fillRect(0,n*68,256,56),at(r,Gn[e],128,n*68+25,224,46,n===1?nt:Te);at(r,Nn[e],123,225,207,33,t),fs(r,i,"#56389955")}function aa(){let r=267,e=()=>((r=Math.imul(r,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(i,t)=>{let a=document.createElement("canvas");a.width=a.height=256;let s=a.getContext("2d");return[Wn,Vn,Yn,Zn,Kn][Math.floor(t/7)](s,t%7,e),a})}var oa=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Xn=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Qn=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function na(r){let e=new Image;return e.src=Ie("../art/"+r+".webp"),await e.decode(),e}function Jn(r,e){let i=oa[(e+3)%8];r.fillStyle="#23223d",r.fillRect(0,0,256,256),r.lineWidth=3,r.strokeStyle=i,r.setLineDash([11,6]),r.strokeRect(10,10,236,236),r.setLineDash([]),r.fillStyle=i,r.textAlign="center",r.textBaseline="middle",r.font='italic 800 64px "Barlow Condensed"',r.fillText("REMIX",128,117,203),r.font="700 21px Barlow",r.fillStyle="#ffffff",r.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function fr(){let r=new Image;r.src=Ie("finish.png");let[e,i]=await Promise.all([na("ac"),Promise.all(Array.from({length:8},(a,s)=>na("record-"+s))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),r.decode()]),t=Array.from({length:69},(a,s)=>{let n=document.createElement("canvas");n.width=n.height=256;let o=n.getContext("2d",{willReadFrequently:s>=47}),l=oa[s%8],c="#14132d",d=[0,3,6].includes(s%8)?c:"#fff7dd";if(o.fillStyle=l,o.fillRect(0,0,256,256),o.strokeStyle=d,o.lineWidth=6,o.strokeRect(6,6,244,244),o.textAlign="center",o.textBaseline="middle",s<16)o.fillStyle=d,o.font='italic 800 144px "Barlow Condensed"',o.scale(1,1.42),o.fillText(Xn[s],128,87,224);else if(s<24){let u=Qn[s%8];o.fillStyle=d,o.font="400 81px Anton";let p=216/u.length;o.scale(2.4,p/86);for(let f=0;f<u.length;f++)o.fillText(u[f],53,43+1548/p+86*f,88)}else s<32?o.drawImage(i[s-24],0,0,256,256):s<48?(o.clearRect(0,0,256,256),s===32?(o.fillStyle=c,o.beginPath(),o.arc(128,128,117,0,Math.PI*2),o.fill(),o.drawImage(e,26,65,209,130)):s<40?o.drawImage(i[s-33],14,14,228,228):(o.fillStyle=l,o.fillRect(13,39,230,174),o.fillStyle=d,o.font='italic 800 144px "Barlow Condensed"',o.fillText(String(88-s),128,122))):Jn(o,s-48);return n});for(let a=0;a<8;a++){let s=document.createElement("canvas");s.width=s.height=256,s.getContext("2d").drawImage(r,0,a*256,256,256,0,0,256,256),t.push(s)}if(t.push(...aa()),t.length!==pi)throw Error("Unexpected portrait offset");for(let a=0;a<4;a++)t.push(mi());if(t.push(...sa()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...Xs()),t}var eo=[h.x,h.y,h.z,h.age,h.speed,h.vy,h.lean,h.balance,h.effort,h.squash,h.bail,h.airtime,h.thrust,h.recoil_x,h.recoil_y,h.recoil_z,h.grade_x,h.grade_z],to=[h.yaw,h.travel,h.stride,h.spin,h.flip],pr=class{before=new Float32Array(ve);frame=new Float32Array(ve);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,i){let t=this.before,a=this.frame;if(a.set(e),!this.ready||i>=1||Math.abs(e[h.age]-t[h.age])>.014||Math.abs(e[h.x]-t[h.x])>2||Math.abs(e[h.y]-t[h.y])>2||Math.abs(e[h.z]-t[h.z])>2)return a;let s=1-Math.max(0,i);for(let o of eo)a[o]+=(t[o]-a[o])*s;for(let o of to){let l=t[o]-a[o];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),a[o]+=l*s}let n=a[h.wheel_angle]-t[h.wheel_angle];return a[h.wheel_angle]-=(n<0?n+Math.PI*2:n)*s,t[h.mode]===a[h.mode]?a[h.blend]+=(t[h.blend]-a[h.blend])*s:a[h.from_yaw]=t[h.yaw]-a[h.yaw],t[h.trick]===a[h.trick]&&t[h.trick_left]>=a[h.trick_left]&&(a[h.trick_left]+=(t[h.trick_left]-a[h.trick_left])*s),a}},ki=class{next=0;cap=-1;reset(){this.cap=-1}due(e,i){if(!i)return this.cap=0,!0;let t=1e3/i;return(this.cap!==i||e-this.next>t*2)&&(this.next=e,this.cap=i),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var ye={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},Ft={},vr=new Uint16Array(16),wi=[];for(let r of Object.values(ye))if(r.bit){for(let e of[r.key,...r.alt??[]])Ft[e]=r.bit;vr[r.pad]=r.bit}else wi[r.pad]||(wi[r.pad]=r.key);var io=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],ro=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function Q(r){let e=io[r],i=n=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+n+"</svg>",t=r<4?"face":r<6?"bumper":r<8?"trigger":r<10?"system":r<12?"stick":"cross",a=e;if(t==="system"&&(a=i('<path d="'+ro[r-8]+'"/>')),t==="cross"){let n=[0,180,270,90][r-12];a=i('<g transform="rotate('+n+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let s=r>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+s+'" title="'+s+'">'+a+"</span>"}var yr=(r,e)=>{let i=ye[r];return e==="xbox"?Q(i.pad):e==="touch"?"<strong>"+i.touch+"</strong>":"<kbd>"+i.label+"</kbd>"},ne=(r,e)=>"<span>"+Q(r)+" "+e+"</span>",H=(r,e)=>(r&1<<e)!==0;function gr(r,e,i=.15,t=1){let a=Math.hypot(r,e);if(!Number.isFinite(a)||a<=i)return{x:0,y:0};let s=Math.pow(Math.min(1,(a-i)/(1-i)),t)/a;return{x:r*s,y:e*s}}function mr(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var br=class{value=mr();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;viewDead;response=0;raw=new Float32Array(4);origin=mr();poll(e,i){this.unplugged=this.active&&!e.some(R=>R?.connected&&R.index===this.value.id);let t,a=-1,s=this.viewDead??this.dead;for(let R of e){if(!R?.connected||R.buttons.length<4)continue;let $=(R.buttons.some(M=>M.pressed||M.value>.33)||Math.hypot(R.axes[0]||0,R.axes[1]||0)>this.dead+.05||Math.hypot(R.axes[2]||0,R.axes[3]||0)>s+.05?4:0)+(R.index===this.value.id?2:0)+(R.mapping==="standard"?1:0);$>a&&(t=R,a=$)}this.moved=!1,this.active=!!t;for(let R=0;R<4;R++){let _=t?.axes[R]??0;this.raw[R]=Number.isFinite(_)?Math.max(-1,Math.min(1,_)):0}if(!t){this.repeat=this.direction=0,this.value=mr();return}let n=this.value.id===t.index?this.value:mr(),o=this.raw,l=gr(o[0],o[1],this.dead,this.response===1?1:this.response===2?1.57:1.17),c=gr(o[2],o[3],s,this.response===1?1:this.response===2?1.94:1.42),d=0;for(let R=0;R<Math.min(16,t.buttons.length);R++){let _=t.buttons[R];(_.pressed||_.value>(H(n.bits,R)?.19:.34))&&(d|=1<<R)}let u=d&~n.bits,p=+H(d,15)-+H(d,14),f=+H(d,13)-+H(d,12),g=p||(!f&&Math.abs(l.x)>.53?Math.sign(l.x):0),v=f||(!p&&Math.abs(l.y)>.53?Math.sign(l.y):0),b=f||!p&&Math.abs(l.y)>Math.abs(l.x)?2*v:g,y=0,x=0;this.repeat-=i,b&&(!this.direction||b!==this.direction||this.repeat<=0)&&(y=Math.abs(b)===1?b:0,x=b===2?1:b===-2?-1:0,this.repeat=this.direction===b?.094:.317),this.direction=b;let w=n.id===t.index?this.origin:n,k=Math.max(Math.abs(w.x-l.x),Math.abs(w.y-l.y),Math.abs(w.rx-c.x),Math.abs(w.ry-c.y)),T=Math.max(Math.hypot(l.x,l.y),Math.hypot(c.x,c.y));return this.moved=!!u||k>.046&&T>.055,this.value={id:t.index,bits:d,edge:u,released:n.bits&~d,x:l.x,y:l.y,rx:c.x,ry:c.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:y,dy:x,dt:i},(this.moved||T<.02||t.index!==w.id)&&(this.origin=this.value),t}};var Vt={push:{name:"Push",key:"KeyW",axis:"\u2191"},left:{name:"Turn left",key:"KeyA",axis:"\u2190"},brake:{name:"Brake",key:"KeyS",axis:"\u2193"},right:{name:"Turn right",key:"KeyD",axis:"\u2192"}},Mi=["jump","grab","spin","flip","special","slide","manual","grind","boost","reset"],kt=["push","brake","left","right",...Mi,"remix","map"],Ke=["manual","spin","special","grab","jump","flip","grind","slide","boost"],ms=r=>Object.hasOwn(Vt,r),kr=r=>ms(r)?Vt[r].name:ye[r].title,xr=kt.map(r=>ms(r)?Vt[r].key:ye[r].key),Ti=Mi.map(r=>ye[r].pad),ca=new Map;for(let r of Mi){let e=ye[r];if("alt"in e)for(let i of e.alt)ca.set(i,e.key)}var wt=()=>({keys:xr.slice(),pad:Ti.slice()}),ha={Space:"Space",ShiftLeft:"Shift",Backquote:"`",Minus:"\u2212",Equal:"=",Backslash:"\\",Semicolon:"Semi",Quote:"'",Comma:",",Period:".",Slash:"/",NumpadAdd:"Pad +",NumpadSubtract:"Pad \u2212",NumpadMultiply:"Pad \xD7",NumpadDivide:"Pad \xF7",NumpadDecimal:"Pad ."},ps=r=>ha[r]??r.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Pad "),da=r=>typeof r=="string"&&(Object.hasOwn(ha,r)||/^(Key[ACDEFGIJKLMQRSVWXYZ]|Digit[0-9]|Numpad[0-9])$/.test(r));function ua(r){if(!r||typeof r!="object")return!1;let{keys:e,pad:i,touch:t}=r;return Array.isArray(e)&&e.length===xr.length&&new Set(e).size===e.length&&e.every(da)&&Array.isArray(i)&&i.length===Ti.length&&new Set(i).size===i.length&&i.every(a=>Ti.includes(a))&&(t===void 0||Array.isArray(t)&&t.length===Ke.length&&new Set(t).size===Ke.length&&t.every(a=>Ke.includes(a)))}function la(r,e,i){let t=r.indexOf(i),a=r.slice();return t>=0&&(a[t]=r[e]),a[e]=i,a}var Wt=class{constructor(e=wt()){this.data=e;xr.forEach((i,t)=>this.codes.set(e.keys[t],i));for(let[i,t]of ca)this.codes.has(i)||this.codes.set(i,t);for(let i=0;i<16;i++)this.buttons[i]=i;e.pad.forEach((i,t)=>{this.buttons[i]=Ti[t]})}data;codes=new Map;buttons=new Uint8Array(16);code(e){let i=e==="ShiftRight"?"ShiftLeft":e;return this.codes.get(i)??(xr.includes(i)?"":i)}key(e){return ps(this.data.keys[kt.indexOf(e)])}keys(e){let i=this.key(e);if(ms(e))return i;let t=ye[e];if(!("alt"in t))return i;let a=t.alt.find(s=>s!=="ShiftRight"&&!s.startsWith("Digit")&&this.code(s)===t.key&&ps(s)!==i);return a?i+" / "+ps(a):i}get touch(){return this.data.touch??Ke}pad(e){let i=Mi.indexOf(e);return i===-1?ye[e].pad:this.data.pad[i]}prompt(e,i){return i==="xbox"?Q(this.pad(e)):i==="keyboard"&&kt.includes(e)?"<kbd>"+this.key(e)+"</kbd>":yr(e,i)}direction(e){return"<kbd>"+this.key(e)+"</kbd>"}movement(e){if(e==="xbox")return Q(10);if(e==="touch")return"Stick";let i=["push","left","brake","right"].map(t=>this.key(t));return"<kbd>"+i.join(i.every(t=>t.length===1)?"":" ")+"</kbd>"}assign(e,i){if(typeof i=="string"){let t=i==="ShiftRight"?"ShiftLeft":i;if(da(t))return{...this.data,keys:la(this.data.keys,kt.indexOf(e),t)}}else{let t=Mi.indexOf(e);if(t!==-1&&Ti.includes(i))return{...this.data,pad:la(this.data.pad,t,i)}}}};var wr=class{constructor(e,i){this.canvas=e;if(typeof e.requestPointerLock!="function")return;let t={signal:i};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===e?this.enter():this.active&&(this.active=this.pushing=!1,document.hidden||this.pause())},t),document.addEventListener("pointerlockerror",()=>this.unavailable(),t),document.addEventListener("mousemove",a=>{this.active&&(this.pushing=!!(a.buttons&1),this.move(a.movementX,a.movementY,!!(a.buttons&2)))},t),window.addEventListener("mousedown",a=>{this.active&&a.button===0&&(this.pushing=!0)},t),window.addEventListener("mouseup",a=>{a.button===0&&(this.pushing=!1)},t),i.addEventListener("abort",()=>this.release(),{once:!0})}canvas;active=!1;pushing=!1;pending=!1;generation=0;report=e=>{};pause=()=>{};move=(e,i,t)=>{};enter(){if(!this.active){if(!this.pending){document.exitPointerLock();return}this.pending=!1,this.active=!0,this.report("Mouse steering   /   Hold left to skate   \u2022   F8 to release")}}unavailable(){this.pending&&(this.pending=!1,this.report("Mouse capture unavailable   /   Left drag to steer"))}toggle(){if(this.active||this.pending){this.release(),this.report("Mouse released   /   Left drag to steer");return}this.pending=!0;let e=++this.generation;try{this.canvas.focus({preventScroll:!0}),this.canvas.requestPointerLock()?.then(()=>{e===this.generation&&document.pointerLockElement===this.canvas&&this.enter()},()=>{e===this.generation&&this.unavailable()})}catch{this.unavailable()}}release(){!this.active&&!this.pending||(this.pending=this.active=this.pushing=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock())}};var fa=r=>({id:r.pointerId,x:r.clientX,y:r.clientY,touch:r.pointerType==="touch"}),pa=(r,e)=>Math.max(26,Math.hypot(r.x-e.x,r.y-e.y)),Yt=class{a;b;get active(){return!!this.a}get pinching(){return!!this.b}begin(e){if(!this.a)this.a=fa(e);else if(!this.b&&this.a.touch&&e.pointerType==="touch"&&e.pointerId!==this.a.id)this.b=fa(e);else return!1;return!0}move(e){let{a:i,b:t}=this;if(!i)return;let a=i.id===e.pointerId?i:t?.id===e.pointerId?t:null;if(!a)return;let s=t?pa(i,t):1,n=e.clientX-a.x,o=e.clientY-a.y;return a.x=e.clientX,a.y=e.clientY,t?{x:0,y:0,zoom:Math.log(s/pa(i,t))}:{x:n,y:o,zoom:0}}end(e){this.a?.id===e?(this.a=this.b,this.b=void 0):this.b?.id===e&&(this.b=void 0)}clear(){this.a=this.b=void 0}},Si=class{constructor(e,i,t,a){this.x=e;this.y=i;this.radius=t;this.floating=a}x;y;radius;floating;static accepts(e,i,t,a,s){let n=s?t-e:e;return i>=a*.56&&n<Math.min(t*.43,Math.max(224,t*.33))}drag(e,i){let t=(e-this.x)/this.radius,a=(i-this.y)/this.radius,s=Math.max(1,Math.hypot(t,a));return this.floating&&s>1&&(this.x=e-t/s*this.radius,this.y=i-a/s*this.radius),{x:t/s,y:a/s}}};var gs=480,Mr=class{edges=[];get first(){return this.edges[0]}get pressed(){return this.first?.bits??0}push(e,i,t){if(!e)return;let a=this.edges.at(-1);if(!a||a.bits&e||a.bits&gs&&e&gs){this.edges.length<6&&this.edges.push({bits:e,gas:i,turn:t});return}e&(gs|4)&&(a.bits&4&&a.gas<-.62||(a.gas=i),a.turn=t),a.bits|=e}brake(e,i){if(e>=-.62)return;let t=this.edges.at(-1);t&&t.bits&4&&t.gas>=-.62&&(t.gas=e,t.turn=i)}consume(){this.edges.length&&this.edges.shift()}clear(){this.edges.length=0}};var ma=r=>Math.max(-1,Math.min(1,r)),ao="input,select,textarea,[contenteditable=true]",bs=r=>r.pointerType==="touch"||r.pointerType==="pen"||r.target?.closest?.("#pad")?"touch":"keyboard",ga=r=>Math.min(.64,Math.max(-.42,r)),va=[.1,0,1/6],ba=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function no(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function ya(r){let e,i,t=!1;r.addEventListener("touchstart",s=>{e=s.touches.length===1?s.target.closest("button[data-act]")??void 0:void 0,i=e?s.touches[0]:void 0,t=!1},{passive:!0});let a=s=>i&&Math.hypot(s.clientX-i.clientX,s.clientY-i.clientY)>=7;r.addEventListener("touchmove",s=>{e&&a(s.changedTouches[0])&&(t=!0)},{passive:!0}),r.addEventListener("touchcancel",()=>{e=i=void 0}),r.addEventListener("touchend",s=>{let n=e,o=i,l=s.changedTouches[0],c=t||a(l);e=i=void 0,!(!n||!s.cancelable||l.identifier!==o?.identifier)&&(c||!n.isConnected||!n.contains(document.elementFromPoint(l.clientX,l.clientY))||(s.preventDefault(),n.click()))},{passive:!1})}var Tr=class{constructor(e,i){this.canvas=e;let t={signal:i};this.mouse=new wr(e,i),this.mouse.pause=()=>{this.isMenu()||this.command("Escape")},this.mouse.move=(l,c,d)=>{this.isMenu()||this.aim(l,c,d)};let a=()=>{this.middle||(this.middle=!0,this.push(1))};window.addEventListener("mousedown",l=>{l.button!==1||this.isMenu()||l.target!==e&&!this.mouse.active||(l.preventDefault(),this.using("keyboard"),a())},t),window.addEventListener("mouseup",l=>{l.button===1&&(this.middle=!1)},t),window.addEventListener("keydown",l=>{if(l.metaKey||l.ctrlKey||l.altKey)return;let c=this.isMenu();if(l.repeat||this.using("keyboard"),c&&this.captureKey){l.preventDefault(),l.stopImmediatePropagation(),l.repeat||this.captureKey(l.code);return}let d=c?l.code:this.layout.code(l.code);if(d){if((l.code==="F11"||l.code==="F3"||l.code==="F8")&&l.preventDefault(),c&&l.target instanceof HTMLElement){if(l.target.matches(ao)&&l.code!=="Escape"||(l.code==="Enter"||l.code==="Space")&&l.target.matches("button,a,summary"))return;l.code.startsWith("Arrow")&&l.preventDefault()}!c&&(ba.has(d)||Ft[d]||d==="Tab"||d==="Enter")&&l.preventDefault(),(!l.repeat||c&&d.startsWith("Arrow"))&&(this.unlock(),this.command(d),!c&&!this.isMenu()&&(this.keyboard.has(l.code)||this.push(Ft[d]),this.keyboard.set(l.code,d),this.keys.add(d),ba.has(d)&&(this.sampleAxes(),this.tap={bits:0,gas:this.gas,turn:this.turn,keys:this.byKey})))}},t),window.addEventListener("keyup",l=>{let c=this.keyboard.get(l.code);if(c){this.keyboard.delete(l.code);for(let d of this.keyboard.values())if(d===c)return;this.keys.delete(c)}},t),window.addEventListener("blur",()=>this.clear(),t),window.addEventListener("resize",()=>{this.stickId!==-1&&this.resetStick()},t);let s=-1;window.addEventListener("pointerdown",l=>{this.gamepad&&this.isMenu()?s=l.pointerId:this.using(bs(l)),this.unlock()},{...t,capture:!0});let n=l=>{if(l.pointerId!==s)return;s=-1;let c=bs(l);window.setTimeout(()=>{i.aborted||this.using(c)},0)};window.addEventListener("pointerup",n,{...t,capture:!0}),window.addEventListener("pointercancel",()=>{s=-1},t),e.addEventListener("pointerdown",l=>{this.isMenu()||this.mouse.active||this.floating&&!this.gesture.active&&l.pointerType==="touch"&&Si.accepts(l.clientX,l.clientY,e.clientWidth,e.clientHeight,this.stickRight)&&this.floatStart?.(l)||this.gesture.begin(l)&&(e.focus({preventScroll:!0}),e.setPointerCapture(l.pointerId),l.button===1&&(l.preventDefault(),a()))},t),e.addEventListener("contextmenu",l=>l.preventDefault(),t),window.addEventListener("pointermove",l=>{if(this.isMenu()||this.mouse.active||!this.gesture.active)return;if(l.pointerType==="mouse"&&!l.buttons){this.gesture.end(l.pointerId),this.middle=!1;return}let c=this.gesture.move(l);if(!c)return;this.using(bs(l));let{x:d,y:u,zoom:p}=c;if(this.gesture.pinching){this.dolly(p*2.65);return}let f=l.pointerType!=="mouse";!f&&(l.buttons&4?a():this.middle=!1,!(l.buttons&3))||this.aim(d,u,!!(l.buttons&2),f)},t);let o=l=>{l.type==="lostpointercapture"&&l.pointerType==="mouse"&&l.buttons||(this.gesture.end(l.pointerId),this.gesture.active||(this.middle=!1))};for(let l of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(l,o,t);e.addEventListener("wheel",l=>{if(this.isMenu()||l.ctrlKey)return;this.using("keyboard"),l.preventDefault();let c=l.deltaY*(l.deltaMode===1?32:l.deltaMode===2?360:1);this.dolly(Math.max(-.45,Math.min(.45,c*.003)))},{...t,passive:!1})}canvas;keys=new Set;keyboard=new Map;touch=new Map;buttons=new Map;reader=new br;mouse;layout=new Wt;captureKey;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;stickId=-1;gesture=new Yt;viewHeld=!1;viewAdjusted=!1;get changingDistance(){return this.viewHeld||this.gesture.pinching}dolly(e){this.zoom=Math.max(-1.5,Math.min(2,this.zoom+e))}invert=!1;sensitivity=1;byKey=!1;tap;get keySteering(){return this.byKey||!!this.tap?.keys}vibration=!0;autoPush=!1;cruising=!1;floating=!1;stickRight=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};padRiding=!1;padSuppress=0;queued=new Mr;get pending(){return this.queued.first??this.tap}get pressed(){return this.queued.pressed}middle=!1;actuator;resetStick=()=>{};floatStart;get gamepad(){return this.device==="xbox"}get orbiting(){return this.gesture.active||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),e!=="keyboard"&&this.mouse.release(),this.viewHeld=this.viewAdjusted=!1,this.device=e,this.deviceChange(e))}sampleAxes(){let{x:e,y:i}=this.reader.value,t=(c,d)=>+(this.keys.has(c)||this.keys.has(d)),a=t("KeyA","ArrowLeft"),s=t("KeyD","ArrowRight"),n=t("KeyW","ArrowUp"),o=t("KeyS","ArrowDown"),l=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.byKey=!!(a||s),this.turn=this.byKey?s-a:ma((this.padRiding?e:0)+this.joyX),this.gas=n||o?n-o:this.mouse.pushing?1:ma(l-(this.padRiding?i:0)),this.queued.brake(this.gas,this.turn)}push(e){e&&(this.sampleAxes(),this.queued.push(e,this.gas,this.turn))}consume(){this.queued.consume(),this.tap=void 0}discardEdges(){this.queued.clear(),this.tap=void 0,this.look=0}aim(e,i,t,a=!1){a||t?(this.orbit+=e*(a?4.7/Math.max(320,this.canvas.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=e*.0049*this.sensitivity;let s=a?1.12/Math.max(240,this.canvas.clientHeight):.0033;this.tilt=ga(this.tilt+(this.invert?-1:1)*i*s*this.sensitivity)}toggleMouse(){this.using("keyboard"),this.gesture.clear(),this.middle=!1,this.mouse.toggle()}hudButton(e,i,t){let a=-1,s=0,n=!1,o=!1,l=()=>{a=-1,clearTimeout(s)},c=u=>{let p=e.getBoundingClientRect();return p.width>0&&u.clientX>=p.left-3&&u.clientX<=p.right+3&&u.clientY>=p.top-3&&u.clientY<=p.bottom+3};e.addEventListener("touchstart",u=>{u.cancelable&&u.preventDefault()},{passive:!1});let d=()=>{this.isMenu()||document.hidden||(this.unlock(),this.command(i))};e.addEventListener("pointerdown",u=>{a!==-1||u.button!==0||(n=o=!1,!(this.isMenu()||u.pointerType==="mouse"&&!t)&&(e.setPointerCapture(u.pointerId),a=u.pointerId,t?.()&&(s=window.setTimeout(()=>{a===u.pointerId&&!this.isMenu()&&!document.hidden&&t()&&(n=!0,this.command("KeyP"))},460))))}),e.addEventListener("pointermove",u=>{u.pointerId===a&&t&&!c(u)&&clearTimeout(s)}),e.addEventListener("pointerup",u=>{a===u.pointerId&&(l(),o=!0,!n&&c(u)&&d())});for(let u of["pointercancel","lostpointercapture"])e.addEventListener(u,p=>{a===p.pointerId&&(l(),o=!0)});e.addEventListener("click",u=>{u.detail===0||!o?d():u.preventDefault()}),e.addEventListener("contextmenu",u=>u.preventDefault())}touchButton(e,i){let t=(s,n,o)=>{let l=this.buttons.get(s);l!==n&&(this.touch.set(s,o),this.buttons.set(s,n),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(Ft[o]),n.classList.add("held"))};e.addEventListener("pointerdown",s=>{this.isMenu()||(s.preventDefault(),e.setPointerCapture(s.pointerId),t(s.pointerId,e,i))}),e.addEventListener("pointermove",s=>{if(!this.touch.has(s.pointerId))return;let n=document.elementFromPoint(s.clientX,s.clientY)?.closest("[data-touch]");n?.dataset.touch&&t(s.pointerId,n,n.dataset.touch)});let a=s=>{if(!this.touch.has(s.pointerId))return;let n=this.buttons.get(s.pointerId);this.touch.delete(s.pointerId),this.buttons.delete(s.pointerId),n&&![...this.buttons.values()].includes(n)&&n.classList.remove("held")};for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,a)}joystick(e){let i=e.firstElementChild,t,a=0,s=0,n=0,o=c=>{if(!t||c.pointerId!==this.stickId)return;let{x:d,y:u}=t.drag(c.clientX,c.clientY),p=gr(d,-u,.088,1.08);if(this.joyX=p.x,this.joyY=p.y,this.autoPush&&(p.y>.26&&(this.cruising=!0),p.y<-.16&&(this.cruising=!1)),this.sampleAxes(),t.floating){let f=this.canvas.clientWidth,g=this.canvas.clientHeight,v=n*.4,m=Math.max(v,Math.min(f*.5-v,this.stickRight?f-t.x:t.x)),b=Math.max(g*.51,Math.min(g-v,t.y));e.style.translate=(this.stickRight?f-m:m)-a+"px "+(b-s)+"px"}i.style.transform="translate("+d*n*.296+"px,"+u*n*.296+"px)"};this.floatStart=e.onpointerdown=c=>{if(this.stickId!==-1||this.isMenu())return!1;let d=e.getBoundingClientRect();if(!d.width)return!1;n=d.width,a=d.x+n*.5,s=d.y+d.height*.5;let u=this.floating&&c.pointerType==="touch";return t=new Si(u?c.clientX:a,u?c.clientY:s,n*(u?.29:.36),u),c.preventDefault(),this.stickId=c.pointerId,e.setPointerCapture(c.pointerId),e.classList.add("engaged"),e.classList.toggle("floating",u),o(c),!0},e.onpointermove=o,this.resetStick=()=>{this.stickId=-1,t=void 0,this.joyX=this.joyY=0,e.style.translate="",i.style.transform="",e.classList.remove("engaged","floating")};let l=c=>{c.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=l}poll(e){if(document.hidden)return;let i=this.reader.poll(no(),e),t=this.reader.value;if(this.actuator=i?.vibrationActuator,this.reader.unplugged&&(this.gamepad||this.padRiding)){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let a=t.bits&~this.padSuppress;if(this.isMenu()){this.padRiding=!1,i&&this.gamepad&&this.navigate(t);return}let n=0,o=0,l=0,c=!!(a||t.x||t.y||t.rx||t.ry);if(this.padRiding=!!i&&(this.gamepad||this.padRiding&&c),this.padRiding){if(H(t.edge&a,8)&&(this.viewHeld=!0),this.viewHeld)if(H(a,8))H(t.edge&a,3)?(this.viewAdjusted=!0,this.padSuppress|=8,a&=-9,this.command("KeyP")):Math.abs(t.ry)>.095&&(this.dolly(t.ry*e*3.1),this.viewAdjusted=!0);else{let d=!this.viewAdjusted&&H(t.released,8);if(this.viewHeld=this.viewAdjusted=!1,d){this.command("KeyM");return}}for(let d=0;d<16;d++){if(d===8)continue;let u=this.layout.buttons[d];if(H(a,d)&&(o|=vr[u]),H(t.edge&a,d)&&(l|=vr[u]),!(!wi[u]||!H(t.edge&a,d))&&(this.command(u===13&&this.tracing()?"KeyP":wi[u]),this.isMenu()))return}!this.viewHeld&&(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=ga(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(l)}for(let d of this.keys)n|=Ft[d]||0;for(let d of this.touch.values())n|=Ft[d]||0;this.held=n|o|(this.middle?1:0),this.sampleAxes(),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,i){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:i,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.mouse.release(),this.keys.clear(),this.keyboard.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.gas=this.look=this.turn=this.orbitTime=0,this.padRiding=!1,this.gesture.clear(),this.viewHeld=this.viewAdjusted=!1,this.queued.clear(),this.tap=void 0,this.byKey=!1,this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var ie=(r,e,i)=>Math.min(i,Math.max(e,r)),Dt=(r,e,i,t)=>r+(e-r)*(1-Math.exp(-i*t)),vs=r=>Math.atan2(Math.sin(r),Math.cos(r));function Zt(r,e,i,t,a,s,n,o,l){for(let d=0;d<e;d+=8){let u=r[d];if(u!==1&&u!==2&&u!==4&&u!==6)continue;let p=i-r[d+1],f=a-r[d+3],g=t-r[d+2],v=r[d+4],m=r[d+5],b=r[d+6];if(Math.abs(p)>v*.5+.124+l||Math.abs(f)>b*.5+.124+l||g+Math.min(0,n*l)>m*.5+.124||g+Math.max(0,n*l)<-m*.5-.124)continue;let y=0,x=l;for(let w=0;w<3;w++){let k=w===0?p:w===1?g:f,T=w===0?s:w===1?n:o,R=r[d+4+w]*.5+.124;if(Math.abs(T)<1e-6){if(Math.abs(k)>R){x=-1;break}}else{let _=(-R-k)/T,$=(R-k)/T;if(_>$){let M=_;_=$,$=M}if(y=Math.max(y,_),x=Math.min(x,$),y>x)break}}if(!(y>x)){if(u===2||u===4){let w=r[d+7]%4,k=.5+(w===0?-f/b:w===1?p/v:w===2?f/b:-p/v),T=w===0?-o/b:w===1?s/v:w===2?o/b:-s/v,R=_=>{let $=ie(k+T*_,0,1);return m*((u===2?$:$*$)-.5)+.124};if(R(y)<g+n*y){let _=(1-k)/T;if(_>y&&_<x&&R(_)>=g+n*_&&(x=_),R(x)<g+n*x)continue;for(let $=0;$<9;$++){let M=(y+x)*.5;R(M)>=g+n*M?x=M:y=M}}}y<.001&&x<l||(l=Math.min(l,Math.max(.126,y-.071)))}}return l}function oo(r,e,i,t,a,s){let n=t-r[32],o=a-r[33],l=s-r[34],c=0;for(let d=0;d<i*8;d+=8){if(e[d]!==7)continue;let u=r[32]-e[d+1],p=r[33]-e[d+2],f=r[34]-e[d+3],g=e[d+4]*.5,v=e[d+5]*.5,m=e[d+6]*.5,b=Math.max(Math.abs(u)-g,Math.abs(p)-v,Math.abs(f)-m);if(b>12)continue;let y=b;for(let x=.125;x<=1;x+=.125)y=Math.min(y,Math.max(Math.abs(u+n*x)-g,Math.abs(p+o*x)-v,Math.abs(f+l*x)-m));c=Math.max(c,ie((.9-y)*1.55,0,1)+ie((1.26-b)*1.32,0,2.5))}r[52]=t,r[53]=a,r[54]=s,r[55]=c}var Sr=class{lift=0;bias=0;eye=0;yaw=0;y=0;arm=4.85;zoom=0;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,i,t,a,s=e.rider){let n=s[h.speed],o=this.first||t>.5;this.first=!1;let l=s[h.yaw]+i.orbit,c=t*(i.orbiting?14:this.reduced?6.9:8.9),d=vs(l-this.yaw)*(1-Math.exp(-t*(i.orbiting?26:this.reduced?11:14.7)));this.yaw=o?l:this.yaw+ie(d,-c,c);let u=this.yaw,p=s[h.y]+s[h.recoil_y];this.y=o?p:Dt(this.y,p,s[h.vy]<0?12:16,t),this.boost=Dt(this.boost,s[h.boosted],7,t),this.zoom=o?i.zoom:Dt(this.zoom,i.zoom,16,t);let f=4.85+this.zoom+n*.035+this.boost*.36+(a<1?1.19:0),g=-Math.sin(u),v=Math.cos(u),m=s[h.mode]===1||s[h.mode]===3||this.reduced?0:ie(-g*s[h.grade_x]-v*s[h.grade_z],-.5,.5);this.grade=o?m:Dt(this.grade,m,7,t);let b=p+1.2,y=s[h.x]+s[h.recoil_x],x=s[h.z]+s[h.recoil_z],w=.209+i.tilt-this.grade*.255+(this.y+1.26-b)/f,k=e.world,T=e.count*8,R=o?0:Dt(this.lift,0,5,t),_=o?0:Dt(this.bias,0,5,t),$=Math.max(-.155,w+R),M=_,z=-Math.sin(u+M),S=Math.cos(u+M),I=Zt(k,T,y,b,x,z,$,S,f);if(I<f-.18){let P=$,N=I;for(let G of[.08,.18,.31,.49,.7,.93,1.19,1.49]){if(f-3.32*G<=N)break;for(let Z of[-1,1]){let ee=_+G*Z;if(Math.abs(ee)>1.55)continue;let K=Zt(k,T,y,b,x,-Math.sin(u+ee),P,Math.cos(u+ee),f),Ee=K-3.32*G-.46*Math.abs(ee);Ee>N+.045&&(M=ee,I=K,N=Ee)}}if(M!==_){let G=_,Z=M;for(let ee=0;ee<6;ee++){let K=(G+Z)*.5;Zt(k,T,y,b,x,-Math.sin(u+K),P,Math.cos(u+K),f)>=I?Z=K:G=K}M=Z,N=I-3.32*Math.abs(M-_)-.46*Math.abs(M)}let q=I;for(let G of[.06,-.098,.34,.49,.68,.89,1.06,1.28,1.52]){let Z=Zt(k,T,y,b,x,z,G,S,f);Z-Math.abs(G-P)*3.1>N+.04&&(q=Z,$=G,N=Z-Math.abs(G-P)*3.1)}if($!==P){M=_,I=q;let G=$,Z=P;for(let ee=0;ee<6;ee++){let K=(G+Z)*.5;Zt(k,T,y,b,x,z,K,S,f)>=I?G=K:Z=K}$=G}else z=-Math.sin(u+M),S=Math.cos(u+M)}I=Math.min(I,f*Math.sqrt((1+w*w)/(1+$*$))),this.bias=M,this.lift=$-w,this.arm=o?I:Math.min(I,Dt(this.arm,I,8,t));let oe=b+$*this.arm,be=t*Math.max(Math.abs(s[h.vy])+5,20),ae=o?oe:ie(oe,this.eye-be,this.eye+be);if(ae!==oe){let P=!1;for(let N of[0,.55,-.48]){let q=b+N,G=(ae-q)/this.arm;if(Zt(k,T,y,q,x,z,G,S,this.arm)>=this.arm){P=!0;break}}P||(ae=oe)}this.eye=ae;let de=Math.atan2(ae-this.y-1.33,this.arm+1.28)+.022+.019*ie(-s[h.vy]/10,0,1),ue=Math.atan2(ae-p-.99,this.arm),F=ie((.93-a)*3,0,1),j=ue+(de-ue)*ie((this.arm-1.1)/2.8,0,1)+F*.071,V=(this.fov+(this.reduced?0:ie(n*.32,0,8)+this.boost*5))*.01745329,ge=e.frame(y+z*this.arm,ae,x+S*this.arm,u+M,j,a,V,36);return oo(ge,k,e.count,y,p+1,x),ge}};function xa(r,e,i,t){let a=e*r[3]+i*r[7]+t*r[11]+r[15],s=(e*r[0]+i*r[4]+t*r[8]+r[12])/a,n=(e*r[1]+i*r[5]+t*r[9]+r[13])/a;return{x:.5+s*.5,y:.5-n*.5,w:a}}var lo=Math.fround(.008333333333333333),ka=1440*120,co,Kt=0;function ys(r){if(!(r>0&&r<1443)||Math.fround(r)!==r)return;let e=co??=new Float32Array(ka+1);for(;Kt<ka&&e[Kt]<r;)e[Kt+1]=Math.fround(e[Kt]+lo),Kt++;let i=0,t=Kt;for(;i<t;){let a=i+t>>>1;e[a]<r?i=a+1:t=a}return e[i]===r?i:void 0}var gt=r=>Math.fround(r/120);function Li(r){let e=ys(r);return e===void 0?r:gt(e)}var lt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore","Switchback","Live signal"],wa=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Ge=r=>Math.floor(r).toLocaleString("en-US");var xs=["grab","spin","flip","special"],ks=["\u2022","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 \u2198","Rail","Wall"],Ma=["Neutral","Left","Right","Up","Down","Up + left","Up + right","Down + either side","On a rail","On a wall"],zi=Array.from({length:40},(r,e)=>e<32?e+1:e+11),ws=(r,e)=>e<8?1+r*8+e:43+(e-8)*4+r;function bt(r){let e=r<33?(r-1)%8:8+Math.floor((r-43)/4),i=r<33?Math.floor((r-1)/8):(r-43)%4,t=xs[i];return{id:r,row:e,group:i,key:t,gas:e===3||e===5||e===6?1:e===4||e===7?-1:0,turn:e===1||e===5||e===7?-1:e===2||e===6?1:0,bit:ye[t].bit,name:lt[r]}}function Lr(r,e,i){let{row:t,key:a,turn:s,gas:n}=bt(r),o="";if(t===0)o="Neutral";else if(t<8){let l=s?i.direction(s<0?"left":"right"):"",c=n?i.direction(n<0?"brake":"push"):"";o=e==="keyboard"?c+l:i.movement(e)+" "+ks[t]}return(o?o+" + ":"")+i.prompt(a,e)}var Ta=(r,e)=>{let i=e<=32?e-1:e-11;return!!(r[i<20?h.pending_a:h.pending_b]&1<<i%20)};function Sa(r,e){let i=r[h.clean_a],t=r[h.clean_b],a=0;for(let s of[0,1]){let n=s?t:i;for(;n;){let o=31-Math.clz32(n),l=zi[o+s*20];e.includes(l)||(e.push(l),a++),n&=~(1<<o)}}return a}var La=["idle","speed","jump","grab","spin","flip","special","double","land","rail","grindTrick","pop","transfer","manual","slide","switchback","wall","kick","boost","chain","flow","bank","wallTrick","air","master"],Ri=r=>typeof r=="string"?r:r[0],Ai=r=>typeof r=="string"?1:r[1],ho={speed:"Reach",jump:"Jump",grab:"Grab",spin:"Spin",flip:"Flip",special:"Special",double:"Double jump",land:"Clean landing",rail:"Grind",grindTrick:"Rail trick",pop:"Rail pop",transfer:"Rail transfer",manual:"Manual",slide:"Powerslide",switchback:"Switchback",wall:"Wall ride",kick:"Wall kick",boost:"Boost",chain:"Chain",flow:"Flow",bank:"Bank your line",wallTrick:"Wall trick",air:"Air time",master:"Stamp"};function Xt(r,e){let i=Ri(r),t=ho[i];if(typeof r=="string")return t;if(i==="master")return lt[r[1]];let a=i==="speed"?" km/h":i==="air"?" s":i==="flow"?"%":i==="chain"?" moves":" m",s=e===void 0?"":(i==="air"?Math.floor(e*10)/10:Math.floor(e))+"/";return t+" "+s+r[1]+a}function Oe(r,e,i,t,a,s,n){let[o,l,c=0,d=0]=t,u=B[e];return{id:"lesson-"+r,kind:12,chapter:-1,index:-1,zone:e,title:i,speaker:r,steps:a,line:s,ending:n,start:[u.x+o,c,u.z+l],yaw:d,seconds:0,gates:[],target:0,goal:0}}var Ne=[Oe(0,0,"First push",[0,97],[["speed",20],"jump","grab","land"],"See the orange ramp? Push straight at it. Jump, tuck a skate up and let the wheels find the pavement.","There you go. Next delivery, I\u2019ll let you carry the soup."),Oe(2,1,"Two revolutions",[0,100],[["speed",24],"spin","double","spin","land"],"Pop up with a spin. Tap Jump in midair for more time, then spin again. Give yourself room to unwind.","That\u2019s twice around the arcade for one credit."),Oe(5,3,"Above the beds",[0,98],["jump","double","flip","land"],"Go up twice before you flip. I spent all morning staking the tomatoes and I\u2019d love to keep it that way.","Clear over the seedlings. There\u2019s a basil cutting here with your name on it."),Oe(10,5,"Needle drop",[0,99],[["speed",28],["manual",8],"grab",["manual",6],"bank"],"Start on your back wheels. Take a grab, then hold Manual before you land. Release it and coast to save the line.","Listen. One set of wheels right across the break."),Oe(6,2,"Tight turnaround",[36,86],[["speed",44],["slide",3],"switchback",["speed",50]],"Get moving, slide for three metres, then let go. Press brake and Slide together for the tightest turn on the pier.","That saves me a forty-metre walk with the projector."),Oe(1,2,"Hot metal",[7.68,98],[["rail",6],"grindTrick","pop","land"],"Follow the yellow rail. Hold Grind as you reach it, throw a trick on the steel and jump off into the gap.","I could pick that sound out in a shipyard."),Oe(4,5,"Mind the gap",[5.7,96],[["rail",13],"pop","transfer","grindTrick"],"Skate straight down the freight line. Jump near the end of the first rail and hold Grind to catch the next.","Two rails, one line. I\u2019m billing the transit board for the new connection."),Oe(3,4,"Wet paint",[7.4,-20,0,.31],[["speed",32],["wall",4],"kick","land"],"I\u2019ve lined you up with the right wall. Push straight ahead. Jump at speed and let the side of the channel catch you. Jump again to kick away.","Nice arc. Think I\u2019ll use that for the mural."),Oe(8,1,"Breakfast rush hour",[0,102],[["flow",20],["boost",10],["speed",87]],"Mix grabs, spins and flips to charge Flow. Keep Boost down until you outrun the breakfast tram.","Fast enough to get toast to the table before the butter melts."),Oe(7,6,"High wire",[-82,5.54,16,Math.PI/2],[["rail",16],"grindTrick","pop","special",["air",.45]],"Ride the cable straight out over the harbor. Do a rail trick, jump clear, then try your special above the water.","That one got a whistle from the kite club."),Oe(9,0,"Sign your name",[0,98],["grab","spin","flip",["chain",6],"bank"],"Three different shapes in the air. Join them with manuals and clean landings. Once you\u2019ve linked six moves, roll it out.","I\u2019d know that line anywhere. It\u2019s got your handwriting."),Oe(11,4,"Echo test",[-7.4,-20,0,-.31],[["speed",32],["wall",3],"wallTrick","kick","grab","land"],"Try the left wall. Do a trick while your wheels are sideways, jump away and add a grab before landing.","My echo just asked for another lap.")];function zr(r){let e=Ne.findIndex(i=>i.id===r.id);return e<0?void 0:Ne[e+1]}var Qt=zi.map(r=>{let{name:e,row:i}=bt(r),t=Ne.find(s=>s.speaker===(i===9?3:i===8?1:0)),a=i===8?"Right on the lip. That one belongs in the book.":i===9?"The council says this wall is for advertising. Pretty good ad for your skates.":"That\u2019s the shape. Next time, see what you can link it to.";return{...t,id:"trick-"+r,drill:r,title:e,steps:[["master",r]],ending:a,line:i===9?"Get up to speed, jump onto the wall, then tap your trick.":i===8?"Catch the rail straight ahead. Tap your trick while you grind.":"Hold the direction as you tap your trick. Give both skates time to come down."}});var uo=[{slot:0,invite:"Race me past the tea stalls. Turn off the main street at the third star. The long way gets the good smells.",reply:"Your tea\u2019s still hot! I\u2019m writing that shortcut on the back of the menu."},{slot:5,invite:"My old shift started with a sprint up the waterfront. Listen for the foghorn. Or for my left wheel. About the same pitch.",reply:"The foreman just tried to hire you. I told him we get weekends off."},{slot:0,invite:"See that little kink halfway down the mile? Lean left, then let go. The last gate is worth a whole pocket of tokens.",reply:"You knocked my initials off the top row. I might have to get another pocket."},{slot:5,invite:"Keep your line through the Spillway. The tunnel adds three seconds of applause. That\u2019s mostly me.",reply:"Hear that? My echo\u2019s asking you for tips."},{slot:5,invite:"The timetable says I get to Platform Zero first. Let\u2019s see how accurate it is.",reply:"We got there before the train and now I\u2019ve got no excuse for being late."},{slot:5,invite:"Straight through the gardens. You can jump the planter, but if you land in the mint we both smell like toothpaste.",reply:"You made it through without bruising a single leaf. The gardeners are taking notes."},{slot:0,invite:"Left of the crane, right of the packing shed. Ease off before the hairpin. A forklift taught me that one.",reply:"That line had swing. I\u2019m keeping the wheel noise for the next track."},{slot:5,invite:"Pick a kite on the skyline and aim at it. Mine is the one with a grocery list for a tail.",reply:"I got the wind right. You got the landing. That was a good morning."},{slot:5,invite:"The scoreboard and I disagree on how fast these wheels go. Give us a second opinion.",reply:"Fair. The scoreboard says I owe you lunch."},{slot:5,invite:"Straight up the market road. I left a stripe on the last gate. Meet you where the paint runs out.",reply:"You got here before the paint dried. I owe you a clean pair of wheels."},{slot:0,invite:"Turn east at the switch. Stay light over the tracks and save your biggest push for the last straight.",reply:"That was right on the beat. The signal box wants you in the band."},{slot:0,invite:"Watch my tracks at the bend in the drain. You can cut inside there and miss the cold shower.",reply:"Dry socks at the finish! I\u2019m calling this a personal triumph."}],Ms=uo.map((r,e)=>({...r,skater:e,id:"side-"+te[e].home+"-"+r.slot}));var fo={air:6,tricks:9,manual:3,drift:5,grind:2,boost:7,score:1},po={air:"Air",tricks:"Tricks",manual:"Manual",drift:"Slide",grind:"Grind",boost:"Boost",score:"Score"};function Rr(r,e){let i=r.skill==="air"?"s":r.skill==="score"?" pts":r.skill==="tricks"?"":"m",t=e===void 0?"":Math.min(r.target,Math.floor(e))+"/";return po[r.skill]+" "+t+r.target+i}function Mt(r,e,i,t,a,s,n,o){let[l,c,d,u]=t,p=B[l],f=[p.x+c,u??0,p.z+d],g=[],v=o.map(([b,y,x,w,k,T,R])=>{let _=B[b];for(let[$,M,z=0,S=7.7]of R)g.push([_.x+$,z,_.z+M,S,0]);return{end:g.length,zone:b,name:y,host:x,line:w,skill:k,goal:fo[k],target:T}}),m=Math.atan2(g[0][0]-f[0],f[2]-g[0][2]);return{id:"relay-"+r,title:e,speaker:i,line:s,ending:n,zone:l,kind:13,seconds:a,goal:0,target:0,start:f,yaw:m,gates:g,stations:v,chapter:-1,index:-1}}function Ei(r){let e=$e.findIndex(i=>i.id===r.id);return e<0?void 0:$e[e+1]}var $e=[Mt(0,"First pressing",9,[0,0,97],205,"Prism FM is down to a turntable and a very long extension cord. Carry my test pressing to the docks and bring the harbor sound back to Lowlight.","That crackle between songs? A whole block of people frying breakfast with their windows open.",[[0,"Tea sellers",9,"Keep it level. I just painted the sleeve.","manual",18,[[4,68],[0,37],[-25,38],[-36,36],[-37,8],[-39,-10],[-65,-16],[-96,-21],[-129,-24]]],[2,"Tide clock",1,"Give the old crane a spin. It\u2019s got perfect pitch.","tricks",2,[[125,-22],[94,-20],[78,-12],[77,20],[65,37],[38,38],[0,38],[-34,37],[-41,27]]],[2,"Dry Dock 9",6,"Slide past the booth. I\u2019m sampling the wheels.","drift",16,[[-40,4],[-42,-36],[-41,-73],[-41,-115],[-24,-119],[3,-117],[36,-121],[69,-119],[92,-105],[92,-79],[94,-53],[125,-51]]],[0,"Lowlight FM",0,"That\u2019s our cue. Race the needle back to the start!","boost",24,[[-130,-60],[-93,-58],[-77,-38],[-81,2],[-81,38],[-81,70],[-81,104],[-59,106],[-37,104],[-26,107]]]]),Mt(1,"Up on the air",2,[1,-48,106],235,"The arcade roof gets one station. It reads the weather in a very serious voice. Let\u2019s give Cloudline something worth tuning in for.","We\u2019ve got eleven callers in the queue. Ten want a rewind. The weather guy wants a guest spot.",[[1,"Coin-op tower",2,"Those little blue speakers love a long jump.","air",2,[[-48,71],[-48,37],[-48,0],[-48,-32],[-48,-69],[-48,-102],[-75,-110],[-84,-127]]],[6,"West aerial",7,"Follow the ramp up. My kite is our antenna.","score",1300,[[-84,126,6.7],[-84,95,16],[-84,63,16],[-84,28,16],[-78,0,16],[-84,-36,18.1],[-84,-81,16],[-115,-84,10.8]]],[3,"Seed exchange",5,"We planted an FM receiver in the basil. Literally.","manual",30,[[128,-84],[101,-78],[101,-58],[98,-43],[87,-34],[53,-34],[18,-28],[-17,-27],[-43,-31],[-44,2]]],[3,"Greenhouse",8,"The sprinklers just kicked in. Pick up the pace!","boost",32,[[-45,38],[-45,67],[-21,68],[0,64],[21,68],[44,71],[44,95],[46,126]]],[4,"South drain",11,"Listen for the echo. It\u2019s the second chorus.","tricks",3,[[40,-131],[32,-97],[22,-62],[32,-25],[24,5],[46,43],[38,81],[38,112]]]]),Mt(2,"Last ferry",1,[2,-92,-96],235,"The night ferry crew keeps missing the gigs. Run a live feed up the sea wall and across the old tramway. The skipper\u2019s got a request.","The whole ferry just honked in B flat. That\u2019s the loudest thank-you I\u2019ve ever had.",[[2,"Ticket hall",1,"Catch the salt spray. Don\u2019t drop the microphone.","air",3,[[-92,-66],[-92,-30],[-92,2],[-92,37],[-94,76],[-94,103],[-94,136],[-57,139],[-26,131],[-2,129]]],[2,"Ferry steps",6,"A little bass, a little balance. There you go.","manual",25,[[0,100],[2,80],[32,73],[53,73],[76,77],[92,85],[124,85]]],[0,"Tram cut",0,"They opened the service lane just for us.","tricks",3,[[-128,85],[-96,79],[-68,65],[-36,55],[-2,59],[36,55],[64,67],[89,65],[99,48],[101,13],[100,-21],[100,-57],[100,-91],[100,-124]]],[1,"Eastbound",8,"Don\u2019t keep the skipper waiting!","boost",32,[[98,131],[100,101],[100,65],[100,43],[117,38],[137,44]]],[5,"Platform five",4,"Two sharp bends. Mind the express on the inside.","drift",18,[[-132,55],[-91,55],[-83,14],[-83,-23],[-83,-58],[-83,-90],[-83,-121]]]]),Mt(3,"Rain on tin",5,[3,0,-117],255,"We\u2019re making a record of the rain on seven different roofs. The forecast says clear skies. We\u2019ve got watering cans. Meet me in the gardens.","The council has classified us as a localized shower. We get a little cloud on the traffic map.",[[3,"Garden path",5,"The first can is empty. Roll it down the hill.","manual",32,[[0,-80],[0,-48],[0,-11],[0,20],[0,52],[0,84],[0,117],[-29,122],[-58,114],[-75,122],[-92,133]]],[4,"Storm gates",3,"Stay off the walls for the first verse. Just kidding.","tricks",3,[[-92,-119],[-92,-88],[-92,-53],[-86,-19],[-86,8],[-86,41],[-86,79],[-90,112],[-60,121],[-31,119],[-10,128],[0,137]]],[2,"Tin can choir",6,"Aim for the ramps down the middle of the sheds.","air",3,[[2,-119],[22,-91],[8,-54],[6,-17],[-4,17],[-12,54],[-18,66]]],[2,"Net repair",10,"The nets are drying. Take the wide turns.","drift",15,[[-28,74],[-41,74],[-41,48],[-41,14],[-41,-9],[-8,-12],[24,-12],[61,-12],[97,-20],[127,-24]]],[0,"Radio kitchen",9,"Last sound on the record is the lid on the kettle.","score",1600,[[-122,-24],[-91,-14],[-65,-14],[-38,-13],[-36,-43],[-34,-70],[-4,-79],[35,-71],[35,-35],[35,-8]]]]),Mt(4,"Echo check",11,[4,0,118],235,"There\u2019s a voice in the reservoir that answers before you speak. See if you can follow it to the other end of the line.","Turns out the arcade announcer has been rehearsing my part for three weeks. We\u2019re a duo now.",[[4,"Reservoir 3",11,"Hear that? Try a few words in the air.","tricks",3,[[0,86],[0,53],[0,18],[0,-16],[0,-49],[6,-85],[6,-114],[28,-120],[39,-121]]],[4,"Valve house",3,"Climb the east tunnel roof. Listen for the whistle.","boost",24,[[26,-87],[22,-56],[34,-22],[35,17],[66,37],[83,61],[82,93],[85,120],[105,125],[105,97,3.6],[105,60,8.58],[105,22,8.58],[105,-11,8.58],[105,-42,1],[115,-38],[130,-24]]],[1,"Prize counter",2,"A phone call for you. It sounds just like you.","drift",20,[[-123,-4],[-101,-2],[-96,13],[-84,35],[-68,55],[-44,34],[-16,41],[9,43],[41,34],[71,52],[97,44],[101,9]]],[1,"North marquee",8,"There! The voice is heading for the roof.","manual",26,[[99,-26],[97,-61],[97,-97],[95,-127],[88,-136]]],[6,"Wind chimes",7,"That last note belongs to you. Make it ring.","air",3,[[84,124,7.4],[84,92,16],[84,58,16],[84,23,16],[82,0,16],[50,0,16],[17,0,16],[-18,0,16],[-56,0,16],[-84,0,16]]]]),Mt(5,"Lost & found",4,[5,85,-92],255,"Someone left a radio on the last train. The return address is a song. Take it down the line while I see who knows the words.","Found the owner. It\u2019s the train driver. She wrote the lyrics on a tunnel wall in 2048.",[[5,"Lost property",4,"Cross at the yellow break. Keep your feet light.","air",2,[[85,-65],[85,-34],[85,0],[81,10],[61,0],[27,5],[0,24],[-29,12],[-62,0],[-74,0]]],[5,"North loop",10,"That squeak on the offbeat? It\u2019s the left rail.","grind",34,[[-84,-9],[-84,-44],[-84,-80],[-86,-101],[-119,-101]]],[1,"Cab fare",8,"Light\u2019s changing. Hit the straight by the taxi rank.","boost",30,[[132,-97],[100,-97],[76,-103],[49,-101],[47,-71],[48,-35],[47,-4],[45,30],[35,37],[15,43],[-20,41],[-43,33],[-67,53],[-88,77],[-86,95],[-109,87],[-135,87]]],[4,"Intake",11,"East channel. The song gets louder going north.","tricks",3,[[124,111],[90,111],[59,125],[36,112],[40,70],[40,33],[22,0],[36,-30],[22,-63],[30,-95],[40,-130]]],[3,"Skyway",5,"She\u2019s in the garden! I can hear her singing.","score",1400,[[47,127],[45,94],[45,61],[45,28],[45,0],[44,-36],[44,-71],[44,-112]]]]),Mt(6,"Daybreak club",7,[6,84,-84,16],240,"The night shift and the morning shift never get to dance together. We have one song before the clocks change. Take the sunrise down to the harbor.","The bakers are still dancing in their aprons. We might have to make this a regular thing.",[[6,"Solar court",7,"Hold a line across the three roofs.","manual",35,[[53,-84,16],[15,-84,16],[-18,-84,16],[-55,-84,16],[-82,-82,16],[-84,-47,16],[-79,-15,16],[-78,0,16]]],[6,"Dawn lift",5,"That pink building is our clock. Chase its shadow.","tricks",3,[[-49,0,16],[-16,0,16],[0,2,16],[0,35,16],[0,64,16],[0,90,16],[0,123,7.8]]],[1,"Night bus",2,"Down the center, straight past the all-night arcade.","air",3,[[0,-130],[-3,-96],[-9,-61],[-10,-28],[-8,6],[-6,39],[6,73],[4,106],[0,132]]],[0,"Bakery row",0,"They\u2019re already up. Make some noise!","score",1800,[[0,-121],[0,-89],[2,-61],[6,-28],[-2,2],[0,34],[4,66],[1,108],[-35,107],[-75,104],[-92,87]]],[2,"Slipway",1,"We\u2019ll meet you on the pier. Take the last bend wide.","drift",20,[[151,83],[119,91],[99,91],[91,72],[91,40],[91,10],[89,-13],[58,-14],[27,-12],[0,-12]]]]),Mt(7,"All frequencies",0,[0,38,81],580,"One live broadcast. All seven districts. No studio breaks. We hid a little of every neighborhood in the mix. Get it back to Lowlight before the sun comes up.","For the first time, you can hear the whole city from one kitchen radio. Someone open the windows.",[[0,"Open windows",0,"West for the harbor. We\u2019re on the air!","tricks",3,[[37,41],[36,6],[32,-5],[5,-9],[-30,-10],[-60,-15],[-94,-19],[-127,-25]]],[2,"Dock radio",1,"Look for the long straights between the cranes.","manual",54,[[128,-22],[93,-20],[60,-12],[27,-12],[0,-12],[-33,-12],[-43,-18],[-41,-48],[-41,-88],[-43,-119],[-49,-137]]],[4,"Storm channel",11,"Right of the sluice. All the way up the bay.","boost",42,[[-43,122],[-35,90],[-45,58],[-37,24],[-37,-12],[-27,-50],[-25,-88],[-39,-122]]],[3,"Rooftop choir",5,"I can see the whole crowd from this greenhouse.","air",4,[[-49,128],[-44,95],[-44,58],[-46,22],[-44,-15],[-44,-33],[-8,-41],[28,-39],[65,-35],[104,-35],[133,-26],[136,-12],[135,0]]],[6,"High wire",7,"Up the west ramp. Ride the light over the towers.","score",1800,[[-124,0,7.45],[-91,0,16],[-52,0,16],[-14,0,16],[22,0,16],[55,0,16],[84,0,16],[84,40,16],[84,80,16],[84,96,16],[84,126,6.7]]],[1,"Midnight fare",8,"Turn east at the cab rank. Find the station lights.","drift",19,[[84,-132],[94,-103],[97,-70],[100,-38],[100,0],[100,38],[125,38]]],[5,"Last train",4,"One lap of the yards. Beat that whistle.","tricks",4,[[-132,55],[-92,55],[-84,9],[-84,-29],[-84,-66],[-84,-102],[-84,-123],[-52,-136],[-22,-136],[3,-138],[37,-136],[77,-136],[85,-91],[85,-55],[85,-17],[77,8],[50,4],[1,24],[-23,16],[-62,-2],[-86,16]]],[1,"Home stretch",2,"Straight through the marquee and home to Lowlight.","manual",40,[[155,17],[132,37],[98,40],[67,51],[40,33],[3,45],[-6,77],[-4,108],[0,135]]],[0,"Lowlight FM",9,"There\u2019s one last strip of tape. Fill it.","boost",32,[[0,-120],[0,-78],[6,-41],[2,-6],[0,34],[4,72],[0,108]]]])];var za=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var Jt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Ra=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],Aa=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var Ci=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Flow trial","Pursuit","Beat session","Skill line","Festival relay","Endless Flow","Crew lesson","Radio relay"],Ts=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function $i(r){if(r.stations)return r.stations.length+" live stops   /   "+r.gates.length+" gates   /   +6s for each signal";if(r.steps)return r.steps.map(t=>Xt(t)).join(" \u2192 ");if(r.kind===11)return"Keep one chain alive. Bank it on a clean landing.";let e=r.gates.length?r.kind===3||r.kind===4?"Visit and light "+r.gates.length+(r.gates.length===1?" mural":" murals"):"Pass "+r.gates.length+" gates in order":"",i=r.goal?Ts[r.goal]+" \xD7 "+r.target.toLocaleString("en-US"):"";return[e,i].filter(Boolean).join("  /  ")}var Ar=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed.","Start with any scored move. Use manuals and grinds to keep it going. Coast until the chain banks. A bail drops the whole line.","Follow the steps at your own pace. Reset lines up another attempt.","Pass the gates in order. Each radio stop starts a new optional trick goal. Finish it before the stop to earn a signal. Ghost races use a fixed clock."];function _i(r){let e=B[r];return[e.x,r===6?16:0,e.z+(r===6?93:97)]}var Pi=(r,e)=>{let i=za[r],t=i.markers.find(a=>a.kind===10&&a.id===e);return[t.x+i.x,t.y,t.z+i.z,6.4,e+1]},Fi=Array.from({length:7},(r,e)=>[Pi(e,0),Pi(e,1),Pi(e,2)]);function se(r,e,i,t=6.9,a=-1){let s=B[r];return[s.x+e,a,s.z+i,t,0]}var go=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function bo(r,e){if(e===1)return go[r].map(([a,s])=>se(r,a,s,7.8));let i=[80,61,42,21,0,-27,-52,-76,-101,-124],t=r===1||r===4;return i.slice(0,e===2?8:10).map((a,s)=>{let n=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][s]:t?-Math.min(5,s):0;return se(r,n,a,e===3?4.3:7)})}var vo=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],yo=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function ei(r,e,i,t,a,s,n,o=-1,l=-1){let[c,d,u=0,p=0,f=-1]=a,g=f===4?[Pi(i,0)]:f===5?[Pi(i,1)]:f===6?Fi[i]:f>=0?bo(i,f):[];return{id:r,title:e,zone:i,speaker:t,line:s,ending:n,kind:c,seconds:d,goal:u,target:p,gates:g,start:_i(i),yaw:0,chapter:o,index:l}}var Se=Jt.flatMap(([,r,e],i)=>e.map(([t,a,s,n],o)=>{let l=[[0,o===0&&i===0?88:62,0,0,0],[2,85+i*4,0,0,1],[3,160,0,0,4],vo[r],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return ei("chapter-"+i+"-"+o,a,r,t,l[o],s,n,i,i*7+o)})),xo=[[se(6,0,64),se(6,0,106),se(1,0,-117),se(1,-4,-78),se(1,-4,-31),se(1,2,-8),se(1,3,37),se(1,0,77)],[se(1,0,79),se(1,-4,42),se(1,1,12),se(1,0,-46),se(1,0,-95),se(1,0,-122),se(1,-8,-97),se(1,-8,-30),se(1,-8,15),se(1,1,35),se(1,0,94),se(1,0,130),se(0,0,-100),se(0,0,-55),se(0,0,0),se(0,0,77)],[0,1,6].flatMap((r,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(i=>se(r,0,i,10)))];for(let r=0;r<3;r++){let[e,i,t,a]=Ra[r],s=ei("finale-"+r,i,[6,1,0][r],e,[r===1?7:10,[150,210,280][r],r===2?1:0,r===2?3e3:0],t,a,7,49+r);s.gates=xo[r],r===0&&(s.start=[0,16,-560],s.yaw=Math.PI),Se.push(s)}var ct=Aa.flatMap((r,e)=>r.map((i,t)=>{let a=yo[t].slice();a[3]&&(a[3]+=Math.floor((a[3]||0)*e*.085));let s=[9,2,6,5,3,10,7][e],n=Ar[a[0]],o="side-"+e+"-"+t,l=Ms.find(c=>c.id===o);if(l){let c=ei(o,i,e,l.skater,a,l.invite,l.reply);return c.rival=l.skater,c}return ei(o,i,e,s,a,n,"That one goes on the wall at "+B[e].local+". Come by any time to beat it.")})),ht=[9,5,3,1,4,8,7,11,2,0,6,10].map(r=>ct.find(e=>e.id===Ms[r].id)),It=[...Se,...ct,...Ne,...$e];function Ss(r,e=_i(r),i=0){let t=[9,2,6,5,3,10,7][r];return{...ei("endless-"+r,"Endless Flow",r,t,[11,0,8,0],"No gates, no curfew. Give me the longest line you can link from right here.","Clean all the way through. Think you can squeeze another move in there?"),start:e,yaw:i}}function Xe(r){let e=r.points[0],i=r.points[1],t=o=>(e[0]-o.x)**2+(e[2]-o.z)**2,a=B.findIndex(o=>t(o)===Math.min(...B.map(t))),s=0;for(let o of JSON.stringify(r))s=Math.imul(s,31)+o.charCodeAt(0)|0;let n=ei("custom-"+(s>>>0),r.name,a,0,[r.kind,r.seconds,r.kind===1?1:0,r.kind===1?r.target:0],Ar[r.kind],"New ink on the route map.");return n.gates=r.points.slice(1).map(([o,l,c])=>[o,l,c,5.2,0]),n.start=e,n.yaw=Math.atan2(i[0]-e[0],e[2]-i[2]),n}function ti(r){if(!r||typeof r!="object")return!1;let e=r;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&i[1]>=-4&&i[1]<=105&&B.some(t=>Math.abs(i[0]-t.x)<=144&&Math.abs(i[2]-t.z)<=144))}var ko='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function Ea(r){return[...r.querySelectorAll(ko)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function Be(r){r&&(r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest",inline:"nearest"}))}function Di(r){let e=Ea(r),i=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];Be(i)}function Pa(r,e){if(r instanceof HTMLSelectElement)return r.options.length&&(r.selectedIndex=(r.selectedIndex+e+r.length)%r.length,r.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(r instanceof HTMLInputElement&&(r.type==="range"||r.type==="number")){try{e>0?r.stepUp():r.stepDown()}catch{return!0}return r.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function Ls(r,e,i){let t=Ea(r),a=document.activeElement;if(!t.includes(a)){Di(r);return}if(e&&Pa(a,e))return;let s=a.getBoundingClientRect(),n=s.left+s.width/2,o=s.top+s.height/2,l=1/0,c;for(let d of t){if(d===a)continue;let u=d.getBoundingClientRect(),p=u.left+u.width/2,f=u.top+u.height/2,g=(p-n)*e+(f-o)*i;if(g<3)continue;let v=Math.abs(e?f-o:p-n),m=e?Math.max(s.top-u.bottom,u.top-s.bottom,0):Math.max(s.left-u.right,u.left-s.right,0),b=m===0,y=g+.28*v+m*(2.7+Math.min(1.7,m/g))+(b?0:36);y<l&&(l=y,c=d)}c&&Be(c)}function wo(r){let e=document.activeElement;if(!r.contains(e)){Di(r);return}if(e instanceof HTMLSelectElement){Pa(e,1);return}e.click()}function ii(r,e){(e.dx||e.dy)&&Ls(r,e.dx,e.dy),H(e.edge,0)&&wo(r)}function Ca(r,e,i){e&&(r.scrollTop+=e*i*Math.max(580,r.clientHeight*1.72))}function Pr(r){let e=r.parentElement,i=document.createElement("span");i.className="aim-mark",i.setAttribute("aria-hidden","true"),e.append(i);let t=.5,a=.5;function s(){i.style.left=r.offsetLeft+r.offsetWidth*t+"px",i.style.top=r.offsetTop+r.offsetHeight*a+"px"}return s(),{move(n,o,l){return t=Math.min(1,Math.max(0,t+n*l*.885)),a=Math.min(1,Math.max(0,a+o*l*.885)),s(),[t,a]},get x(){return t},get y(){return a}}}var Er=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let i=e.target.closest("button")?.dataset.key;i!==void 0&&this.type(i)}}open(e,i){this.target=i,this.original=i.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",i=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+i.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),Be(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),Be(this.target),this.target=void 0)}type(e){let i=this.target;if(i){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?i.value=Array.from(i.value).slice(0,-1).join(""):e==="Clear"?i.value="":(i.maxLength<0||i.value.length<i.maxLength)&&(i.value+=e==="Space"?" ":e),i.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(H(e.edge,1)?this.close(!0):H(e.edge,9)?this.close():H(e.edge,2)?this.type("Delete"):H(e.edge,3)?this.type("Space"):ii(this.root,e),!0):!1}};function Cr(r,e){let i=new TextEncoder().encode(JSON.stringify(e)),t="";for(let a of i)t+=String.fromCharCode(a);return"AC1-"+r+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function $r(r,e){let i="AC1-"+r+"-",t=e.trim();if(!t.startsWith(i)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let a=atob(t.slice(i.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(a,s=>s.charCodeAt(0))))}var pe=r=>String(r).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function Qe(r){return Math.floor(r).toString().padStart(2,"0")}function _e(r){return Math.floor(r/60)+":"+Qe(Math.floor(r)%60)+"."+Qe(r%1*100)}function Ii(r){let e=Math.ceil(Math.max(0,r));return Math.floor(e/60)+":"+Qe(e%60)}var _a=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],Fa=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],Da=["Anton","Barlow Condensed","Barlow"],$a=r=>typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r),zs=(r,e)=>Number.isInteger(r)&&r>=0&&r<e;function Hi(r){if(!r||typeof r!="object")return!1;let e=r;if(typeof e.name!="string"||e.name.length>28||!$a(e.bg)||!zs(e.media,Fa.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let i=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(a=>a&&zs(a.tool,_a.length)&&$a(a.ink)&&Number.isFinite(a.size)&&a.size>0&&a.size<=88&&(!("text"in a)||typeof a.text=="string"&&a.text.length<=36)&&(!("font"in a)||zs(a.font,3))&&Array.isArray(a.coords)&&a.coords.length>=4&&a.coords.length%2===0&&(i+=a.coords.length)<=7200&&a.coords.every(s=>Number.isFinite(s)&&s>=-256&&s<=512)))}function Mo(r,e,i,t,a){r.beginPath();for(let s=0;s<20;s++){let n=s*Math.PI/10-.19,o=s%2?.53:1;r.lineTo(e+Math.cos(n)*o*t,i+Math.sin(n)*o*a)}r.closePath(),r.fill()}function To(r,e){let i=e.coords,[t,a,s,n]=i,o=s-t,l=n-a;switch(r.save(),r.fillStyle=r.strokeStyle=e.ink,r.lineWidth=e.size,r.lineCap="round",r.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(r.globalCompositeOperation="destination-out"),r.beginPath(),r.moveTo(t,a);for(let c=2;c<i.length;c+=2)r.lineTo(i[c],i[c+1]);r.stroke(),i.length===4&&Math.hypot(o,l)<1&&(r.beginPath(),r.arc(t,a,e.size*.5,0,2*Math.PI),r.fill());break;case 2:r.beginPath(),r.ellipse(t,a,Math.abs(o)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),r.fill();break;case 3:r.fillRect(t,a,o||e.size*2,l||e.size*2);break;case 4:Mo(r,t,a,Math.abs(o)||e.size*2,Math.abs(l)||e.size*2);break;case 5:r.translate(t,a),r.scale((Math.abs(o)||e.size)/32,(Math.abs(l)||e.size)/32),r.beginPath(),r.moveTo(7,-39),r.lineTo(-30,9),r.lineTo(-3,7),r.lineTo(-16,47),r.lineTo(30,-11),r.lineTo(6,-8),r.lineTo(26,-39),r.fill();break;case 6:r.translate(t,a),r.rotate(Math.abs(o)>8?Math.atan2(l,o):0),r.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+Da[e.font||0]+'"',r.textAlign="center",r.textBaseline="middle",r.fillText(e.text||"AC",0,0,242);break}r.restore()}function Bi(r,e){let i=r.getContext("2d"),t=r.width/256;i.save(),i.resetTransform(),i.scale(t,t),i.clearRect(0,0,256,256),i.fillStyle=e.bg,i.fillRect(0,0,256,256);let a=document.createElement("canvas");a.width=a.height=r.width;let s=a.getContext("2d");s.scale(t,t);for(let n of e.layers)if(n.visible){s.clearRect(0,0,256,256);for(let o of n.marks)To(s,o);e.media===1&&(i.shadowColor="#fff",i.shadowBlur=t*3.8),e.media===4&&(i.shadowColor="#03edff",i.shadowBlur=t*9),i.drawImage(a,0,0,256,256)}if(i.shadowBlur=0,e.media===2){i.fillStyle="rgba(0,0,0,.35)";for(let n=1;n<256;n+=4)for(let o=1;o<256;o+=4)i.beginPath(),i.arc(n,o,1.2,0,7),i.fill()}else if(e.media===3||e.media===5){i.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let n=0;n<256;n+=6)i.fillRect(0,n,256,2)}else e.media===6&&(i.strokeStyle="#ffeb17",i.lineWidth=7,i.setLineDash([12,6]),i.strokeRect(6,6,244,244));i.restore()}function Fr(r=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][r%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][r%7],media:r%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:r%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1}]}]}}var _r=(r,e)=>r.map((i,t)=>`<option value="${t}" ${t===e?"selected":""}>${pe(i)}</option>`).join("");function Ia(r,e,i,t,a){let s=structuredClone(e),n=s.layers.length-1,o=0,l,c="#fff6e4",d=14,u="PRISM",p=1,f=[],g=[],v=()=>{f.push(structuredClone(s)),f.length>36&&f.shift(),g.length=0};r.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${pe(s.name)}"><select aria-label="Style">${_r(Fa,s.media)}</select></div>
  <div class="ink-tools">${_a.map((F,j)=>`<button data-tool="${j}">${F}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${_r(Da,p)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${c}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${Rs.map((F,j)=>`<button data-color="${Ui(F)}" title="${Dr[j]}" aria-label="${Dr[j]}" style="background:${Ui(F)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let m=F=>r.querySelector(F),b=m("canvas"),y=m("output"),x=m("textarea"),w=m("[type=color]"),k=m('[aria-label="Print name"]'),T=m(".layers"),R=m("[aria-label=Style]"),_=m(".library");_.innerHTML=_r([...i.map(F=>F.name),...Array.from({length:7},(F,j)=>"Sample \u2022 "+Fr(j).name)],0);let $=()=>{n=Math.min(n,s.layers.length-1),T.innerHTML=_r(s.layers.map((F,j)=>"Layer "+(j+1)+(F.visible?"":" (hidden)")),n),k.value=s.name,R.value=String(s.media),m("[data-ink=visible]").textContent=s.layers[n].visible?"Hide":"Show",m(".words").hidden=o!==6;for(let F of r.querySelectorAll("[data-tool]"))F.setAttribute("aria-pressed",String(Number(F.dataset.tool)===o));for(let F of r.querySelectorAll("[data-color]"))F.setAttribute("aria-pressed",String(F.dataset.color===c));m("[data-ink=undo]").disabled=!f.length,m("[data-ink=redo]").disabled=!g.length,Bi(b,s)};k.oninput=()=>s.name=k.value,R.onchange=()=>{v(),s.media=+R.value,$()},w.oninput=()=>{c=w.value,$()},T.onchange=()=>{n=+T.value,$()};let M=m("[type=range]");M.oninput=()=>d=+M.value;let z=m("[aria-label=Caption]");z.oninput=()=>u=z.value;let S=m("[aria-label=Font]");S.onchange=()=>p=+S.value;let I=F=>{let j=b.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(F.clientX-j.left)/j.width))),Math.max(-48,Math.min(304,Math.round(256*(F.clientY-j.top)/j.height)))]},oe=Pr(b),be=-1,ae=F=>{if(l)return;let j=s.layers[n];if(!j.visible){y.textContent="Show this layer to draw on it.";return}if(j.marks.length>=200||s.layers.flatMap(V=>V.marks).reduce((V,ge)=>V+ge.coords.length,0)>6300){y.textContent="This sheet is full. Try undoing a stroke.";return}v(),l={tool:o,ink:c,size:d,coords:[...F,...F]},o===6&&(l.text=u,l.font=p),j.marks.push(l),Bi(b,s)},de=([F,j])=>{if(!l)return;let V=l.coords;if(l.tool===0||l.tool===7){if(V.length>=840||Math.hypot(F-V[V.length-2],j-V[V.length-1])<1.3)return;V.push(F,j)}else V[2]=F,V[3]=j;Bi(b,s)},ue=()=>{be=-1,l=void 0,$()};return b.onpointerdown=F=>{F.preventDefault(),!l&&(b.setPointerCapture(F.pointerId),be=F.pointerId,ae(I(F)))},b.onpointermove=F=>{be===F.pointerId&&de(I(F))},b.onlostpointercapture=F=>{be===F.pointerId&&ue()},r.querySelector(".workshop").onclick=async F=>{let j=F.target.closest("button");if(!j||l)return;j.dataset.tool&&(o=+j.dataset.tool),j.dataset.color&&(w.value=c=j.dataset.color);let V=j.dataset.ink;if(V==="save"){s.name=s.name.trim()||"Bay print",Hi(s)?a(s):y.textContent="This print is too large to save. Undo a few strokes.";return}if(V==="code"){let P=m(".exchange");P.hidden=!P.hidden,P.hidden||(x.value=Cr("art",s),x.select())}if(V==="copy"){x.select();try{await navigator.clipboard.writeText(x.value),y.textContent="Art code copied."}catch{y.textContent="Use Copy on the selected code."}}if(V==="paste")try{let P=$r("art",x.value);if(!Hi(P))throw Error();v(),s=P,n=s.layers.length-1,y.textContent="Print loaded."}catch{y.textContent="That art code is invalid or incomplete."}if(V==="open"&&(v(),s=structuredClone(i[+_.value]||Fr(+_.value-i.length)),n=s.layers.length-1),V==="undo"&&f.length&&(g.push(s),s=f.pop()),V==="redo"&&g.length&&(f.push(s),s=g.pop()),V==="fill"&&(v(),s.bg=c),V==="clear"&&(v(),s.layers[n].marks=[]),V==="visible"){v();let P=s.layers[n];P.visible=!P.visible}V==="add"&&s.layers.length<6&&(v(),s.layers.push({visible:!0,marks:[]}),n=s.layers.length-1),V==="delete"&&s.layers.length>1&&(v(),s.layers.splice(n,1));let ge=V==="up"?1:V==="down"?-1:0;ge&&s.layers[n+ge]&&(v(),s.layers.splice(n+ge,0,s.layers.splice(n,1)[0]),n+=ge),$()},$(),F=>{let j=oe.move(F.rx,F.ry,F.dt*(F.lt>.2?.24:1)).map(V=>Math.round(V*256));be===-1&&(H(F.edge,7)&&ae(j),l&&(H(F.bits,7)?de(j):ue()),H(F.edge,2)&&m("[data-ink=undo]").click(),H(F.edge,3)&&m("[data-ink=save]").click())}}var Br={lessonSpeed:0,difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,viewDeadzone:15,response:0,steering:1,keyCurve:0,vibration:!0,smoothing:!0,autoPush:!1,floating:!1,stickRight:!1,touchScale:100,touchOpacity:100},Rs=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Dr=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],qe=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],Ba={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},So=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function St(r){return Ba[r]||Dr}var Ha=qe.reduce((r,[e])=>r+St(e).length,0),Ui=r=>"#"+r.toString(16).padStart(6,"0");function Es(r,e){if(r==="skin")return So[e];if(!Ba[r])return Rs[e]}function Bt(r,e){if(r==="skin"||r==="expression"||r==="eyes"||r==="style"||e<3||r==="graphic"&&e===15)return 0;let i=qe.findIndex(([t])=>t===r);return Math.max(1,Math.round((e-2)*(.89+i%5*.27)+i%3))}function Hr(){return{v:1,stamps:[],layout:wt(),skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Br},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var As="afterglow-circuit:1",ji=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),Tt=(r,e)=>typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<e,ri=r=>typeof r=="number"&&Number.isFinite(r)&&r>=0&&r<=Number.MAX_SAFE_INTEGER,Lo={lessonSpeed:[0,2],difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],sensitivity:[.3,2.5,!0],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],deadzone:[4,38],viewDeadzone:[4,38],response:[0,2],keyCurve:[0,2],steering:[.4,1.6,!0],touchScale:[85,115],touchOpacity:[35,100]};function zo(r,e){if(r==="renderer")return e==="webgl"||e==="auto"||e==="webgpu";let i=Lo[r];if(!i)return typeof e=="boolean";let[t,a,s]=i;return typeof e=="number"&&(s||Number.isInteger(e))&&e>=t&&e<=a}var Ro=new Set([...It.map(r=>r.id),...Qt.map(r=>r.id),...B.map((r,e)=>"endless-"+e)]);function Ao(r,e){if(!Ro.has(r)&&!/^custom-\d{1,10}$/.test(r)||!ji(e)||!ri(e.score)||!ri(e.time)||!ri(e.chain)||!Tt(e.skater,te.length)||e.ticks!==void 0&&(!ri(e.ticks)||!Number.isInteger(e.ticks)||gt(e.ticks)!==e.time))return!1;if(e.signals!==void 0){let t=It.find(a=>a.id===r)?.stations;if(!t||!Tt(e.signals,t.length+1))return!1}let i=e.splits;return i===void 0||Array.isArray(i)&&i.length<=96&&i.every((t,a)=>ri(t)&&(!a||t>=i[a-1])&&t<=e.time+.05)}function Ir(r,e=!1){let i=JSON.parse(r);if(!ji(i)||i.v!==1)throw Error("Unknown save format");let t=i,a=Hr(),s=l=>{if(!l&&e)throw Error("Incomplete or damaged save");return!!l};for(let l of["skater","total","best","far","minutes","latestZone","lastTrack"]){let c=t[l],d=l==="skater"?te.length:l==="latestZone"?B.length:l==="lastTrack"?Re.length:0;s(d?Tt(c,d):ri(c))&&(a[l]=c)}function n(l,c,d){let u=t[l];if(!Array.isArray(u))return s(!1),[];let p=u.filter(d);return s(p.length===u.length&&p.length<=c),p.slice(-c)}t.stamps!==void 0&&(a.stamps=[...new Set(n("stamps",40,l=>typeof l=="number"&&zi.includes(l)))]),a.chips=[...new Set(n("chips",126,l=>Tt(l,126)))],a.visits=[...new Set(n("visits",7,l=>Tt(l,7)))],a.seen=[...new Set(n("seen",7,l=>typeof l=="string"&&/^district-[0-6]$/.test(l)))],a.courses=n("courses",16,ti),a.designs=n("designs",12,Hi);function o(l){let c=t[l];return ji(c)?Object.entries(c):(s(!1),[])}for(let[l,c]of o("murals"))String(+l)===l&&Tt(+l,21)&&Hi(c)?a.murals[l]=c:s(!1);for(let[l,c]of o("outfits")){if(String(+l)!==l||!Tt(+l,te.length)||!ji(c)){s(!1);continue}let d={};for(let[u]of qe)if(Object.hasOwn(c,u)){let p=c[u];Tt(p,St(u).length)?d[u]=p:s(!1)}s(Object.keys(c).length===Object.keys(d).length),a.outfits[l]=d}for(let[l,c]of o("records"))if(Ao(l,c)){let{time:d,score:u,chain:p,skater:f,splits:g,signals:v}=c,m=c.ticks??ys(d),b=m===void 0?{time:d}:{time:gt(m),ticks:m},y=g;if(m!==void 0&&c.ticks===void 0&&g){let x=g.map(Li);y=x.every((w,k)=>w<=b.time+.05&&(!k||w>=x[k-1]))?x:void 0}a.records[l]={...b,score:u,chain:p,skater:f,...v!==void 0?{signals:v}:{},...y?{splits:y}:{}}}else s(!1);if(t.layout!==void 0&&s(ua(t.layout))){let{keys:l,pad:c,touch:d}=t.layout;a.layout=d?{keys:l,pad:c,touch:d}:{keys:l,pad:c}}if(ji(t.settings)){for(let l of Object.keys(Br))Object.hasOwn(t.settings,l)&&s(zo(l,t.settings[l]))&&Object.assign(a.settings,{[l]:t.settings[l]});Object.hasOwn(t.settings,"viewDeadzone")||(a.settings.viewDeadzone=a.settings.deadzone)}else s(!1);return s(typeof t.story=="boolean")&&(a.story=t.story===!0),a}function Ps(r){let e=new Uint32Array(yt),i=te[r],t=i.colors;for(let[l,c]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[X[c]]=t[l];e[X.style]=i.fit[0],e[X.hat]=i.fit[1],e[X.bag]=i.fit[2],e[X.build]=i.fit[3],e[X.graphic]=r%8,e[X.trail]=t[5],e[X.gloves]=t[6];let[a,s,n,o]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][r];return e[X.person]=r,e[X.cut]=a,e[X.hem]=s,e[X.expression]=n,e[X.pins]=o,(r===0||r===5)&&(e[X.shirt]=1447216),[0,7,10].includes(r)||(e[X.phones]=0),e[X.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][r],r===3&&(e[X.gear]=3),e}var si=class{data=Hr();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let i=this.storage.getItem(As);if(!i){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}this.data=Ir(i)}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(As,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}restore(e){if(!this.storage)throw Error("This browser has disabled local saves.");let i=JSON.stringify(e),t=Ir(i,!0);this.storage.setItem(As,i),this.data=t,this.available=!0,this.error=""}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=Se.findIndex(i=>!this.data.records[i.id]);return e<0?Se.length:e}get active(){return this.data.skater}get look(){let e=Ps(this.active);for(let[i]of qe){let t=this.data.outfits[this.active]?.[i];Number.isInteger(t)&&t>=0&&t<St(i).length&&this.rep>=Bt(i,t)&&(e[X[i]]=Es(i,t)??t)}return e}apply(e,i){i.set(this.look);let[t,a,s,n,o,l]=te[this.active].stats;e[h.push]=t,e[h.steer]=a,e[h.lift]=s,e[h.glide]=n,e[h.style]=o,e[h.surefoot]=l,e[h.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[h.assist]=this.settings.assist,e[h.auto_balance]=+this.settings.autoBalance,e[h.turn_gain]=this.settings.steering}get lights(){return Array.from({length:7},(e,i)=>[0,1,2].reduce((t,a)=>t|(this.data.murals[i*3+a]?1<<a:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var $s=[[h.x,32],[h.y,128],[h.z,32],[h.speed,384],[h.vy,384],[h.lean,5e3],[h.balance,5e3],[h.effort,8e3],[h.squash,8e3],[h.bail,8e3],[h.thrust,8e3],[h.nx,8e3],[h.nz,8e3],[h.grade_x,4e3],[h.grade_z,4e3],[h.recoil_x,5e3],[h.recoil_y,5e3],[h.recoil_z,5e3],[h.trick_left,4e3],[h.pose_time,4e3],[h.blend,16e3],[h.from_nx,8e3],[h.from_nz,8e3],[h.from_vy,384],[h.from_squash,8e3],[h.from_left,4e3],[h.from_duration,4e3],[h.prev_grade_x,4e3],[h.prev_grade_z,4e3]],_s=[h.yaw,h.stride,h.spin,h.flip,h.from_yaw,h.from_turn,h.from_flip,h.from_stride,h.wheel_angle],Gi=[h.mode,h.trick,h.ledge,h.from_mode,h.from_trick],Je=$s.length+_s.length+Gi.length,Ua=Math.PI*2,Oi=20,Ni=1440*Oi*Je,qi=Je,Fs=Ni,Ga=r=>r-Ua*Math.round(r/Ua),Cs=r=>r?.version===2&&r.frames instanceof Int16Array&&r.frames.length>=Je&&r.frames.length<=Ni&&r.frames.length%Je===0&&r.outfit instanceof Uint32Array&&r.outfit.length===yt.length&&r.outfit[X.person]<12&&r.outfit[X.style]<12&&r.outfit[X.build]<4&&(r.hz===10||r.hz===Oi)&&r.duration>0&&Number.isFinite(r.duration);function Oa(r){if(!r.length||r.length>Ni||r.length%Je)return!1;let e=Je-Gi.length,i=a=>a>=0&&a<=6,t=a=>a>=0&&a<=32||a>=43&&a<=50;for(let a=0;a<r.length;a+=Je)if(Math.abs(r[a])>512*32||r[a+2]<-810*32||r[a+2]>7072||r[a+1]<-1536||r[a+1]>20480||r[a+3]<0||!i(r[a+e])||!i(r[a+e+3])||!t(r[a+e+1])||!t(r[a+e+4])||r[a+e+2]<-12||r[a+e+2]>160)return!1;return!0}var Ur=class{frames=new Int16Array(Je*Oi*24);n=0;append(e){if(this.n>=Ni)return;if(this.n===this.frames.length){let a=new Int16Array(Math.min(Ni,this.n*2));a.set(this.frames),this.frames=a}let i=this.frames,t=this.n;for(let[a,s]of $s)i[t++]=Math.min(32767,Math.max(-32767,Math.round(e[a]*s)));for(let a of _s)i[t++]=Math.round(Ga(e[a])*8192);for(let a of Gi)i[t++]=e[a];this.n=t}clip(e,i){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:i,hz:Oi}}};function Eo(r,e,i){let t=r.frames,a=Math.max(0,e*r.hz),s=Math.floor(a),n=s*Je,o=n+Je;if(n>=t.length||e>r.duration)return!1;o>=t.length&&(o=n);let l=a-s;(Math.abs(t[n]-t[o])>108||Math.abs(t[n+1]-t[o+1])>480||Math.abs(t[n+2]-t[o+2])>108)&&(l=0),i[h.age]=e;let c=Je-Gi.length,d=t[n+c]!==t[o+c];for(let[u,p]of $s)i[u]=(t[n]+(t[o]-t[n])*l)/p,d&&u===h.blend&&(i[u]=1-l+t[o]/p*l),n++,o++;for(let u of _s)i[u]=t[n]/8192+Ga((t[o]-t[n])/8192)*l,n++,o++;for(let u of Gi)i[u]=t[d&&l>0||l>.5?o:n],n++,o++;return!0}var Po;function Na(){return Po??=new Promise((r,e)=>{let i=indexedDB.open("afterglow-runs",1);i.onupgradeneeded=()=>i.result.createObjectStore("tapes"),i.onsuccess=()=>r(i.result),i.onerror=()=>e(i.error),i.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function ja(r){let e=await Na();return new Promise((i,t)=>{let a=e.transaction("tapes").objectStore("tapes").get(r);a.onsuccess=()=>i(a.result),a.onerror=()=>t(a.error)})}async function Co(r,e){let i=await Na();return new Promise((t,a)=>{let s=i.transaction("tapes","readwrite");s.oncomplete=()=>t(),s.onabort=()=>a(s.error),s.objectStore("tapes").put(e,r)})}var jr=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new Ur;serial=0;look;pose=new Float32Array(ve);current;recent;write;async best(e,i){let{time:t,skater:a}=i,s=this.recent?.id===e?this.recent.clip:await ja(e).catch(()=>{});if(!(!s||!Cs(s)||s.hz!==Oi||s.outfit[X.person]!==a||s.duration!==t&&Li(s.duration)!==t))return{...s,duration:t}}crew=!1;open(e,i,t,a,s=!1){this.crew=s;let n=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let o=c=>c&&this.serial===n&&Cs(c)&&(a||c.hz===10||c.outfit[X.person]===i.data.records[e]?.skater)&&(Math.abs(c.duration-t)<.001||Li(c.duration)===t)?(this.current={...c,duration:t},new Uint32Array(this.k.e.memory.buffer,this.look,yt.length).set(c.outfit),!0):!1;if(a){o(a);return}if(this.recent?.id===e&&o(this.recent.clip))return;let l=()=>{if(this.serial===n)try{let c=i.storage?.getItem("afterglow:ghost:"+e);if(!c||c.length>7e5)return;let d=JSON.parse(c);if(!Array.isArray(d)||d.length>89e3||d.length%5||!d.every(Number.isFinite))return;let u=new Float32Array(ve),p=new Ur;for(let f=0;f<d.length;f+=5)u[h.x]=d[f]/50,u[h.y]=d[f+1]/50,u[h.z]=d[f+2]/50,u[h.yaw]=d[f+3]/100,u[h.mode]=d[f+4],f>0&&(u[h.speed]=Math.min(33,Math.hypot(d[f]-d[f-5],d[f+2]-d[f-3])/5)),u[h.stride]+=u[h.speed]*.086,p.append(u);o({...p.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){l();return}ja(e).then(c=>{o(c)||l()}).catch(l)}save(e,i,t){let a=this.tape.clip(this.k.outfit,t);Cs(a)&&(this.recent={id:e,clip:a},!(typeof indexedDB>"u")&&(this.write=Co(e,a).then(()=>i.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{i.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,i,t){let a=this.pose;if(!this.current||!Eo(this.current,t,a))return!1;let s=a[h.x],n=a[h.y],o=a[h.z],l=Math.hypot(s-i[h.x],n-i[h.y],o-i[h.z]);if(l<.73||l>94)return!1;let c=this.k.figure(a,this.look,l<16?1:0),d=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let u=0;u<c.length;u+=20)c[u+15]=24,c[u+16]=this.crew?1:0,c[u+18]=d;return e.add(c),l>1.45&&e.part(21,s,n+2.52,o,.34,.34,.15,this.crew?16744158:7667711,12,t*3.5),!0}};var $o=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function Gr(r,e){return $o[r]?.[e-2]}var _o=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],Or=class{constructor(e,i){this.k=e;this.player=i;this.ghost=new jr(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;signals=[];lastStop=0;get station(){return this.event?.stations?.[this.signals.length]}tune(e){let i=this.station;i&&(e[A.stop_at]=i.end,e[A.goal]=i.goal,e[A.target]=i.target,e[A.value]=0)}newChips=new Set;styles=new Set;replay=!1;opponent;pacer;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return Gr(e.zone,this.gate[4])}approach(e=this.approachStep){let i=this.event,t=this.guide?.via[e];if(!i||!t)return;let a=B[i.zone];return[a.x+t[0],t[2]??0,a.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,ns.length)}get pending(){return this.event!==void 0&&this.state[A.launch]===0}get step(){return this.event?.steps?.[this.state[A.reached]]}setStep(e){let i=this.event?.steps?.[e[A.reached]];i&&(e[A.goal]=La.indexOf(Ri(i)),e[A.target]=Ai(i))}get gate(){return this.event?.gates[this.state[A.reached]]}start(e,i=!1,t){let a=typeof i=="object"&&i.event.id===e.id?i:void 0;this.opponent=a,this.pacer=!i&&t?.event.id===e.id&&t.skater===e.rival?t:void 0;let s=a??this.pacer;this.signals=[],this.lastStop=0,this.styles.clear(),this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=!!i;let n=this.state;n.set(ns),n[A.kind]=e.kind,n[A.goal]=e.goal,n[A.target]=e.target,n[A.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),e.steps&&(n[A.stage_count]=e.steps.length,this.setStep(n)),n[A.pressure]=this.player.settings.difficulty,n[A.rhythm]=Re[e.zone+7].bpm,n[A.drone_x]=e.start[0]-Math.sin(e.yaw)*14,n[A.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let o=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,o.length).set(o),this.count=e.gates.length;let l=this.player.data.records[e.id];this.ghost.open(e.id,this.player,s?.clip.duration??(this.count?l?.time:void 0),s?.clip,!!this.pacer),e.stations&&(n[A.extension]=a||i&&l?0:6,this.tune(n)),a?n[A.limit]=a.clip.duration:i&&l&&l.time>0&&(n[A.limit]=l.time)}chip(e){this.newChips.add(e),this.state[A.chips]=this.newChips.size}tick(e,i,t=this.k.rider){if(!this.event)return;let a=this.state;if(i&&(a[A.launch]=1),!a[A.launch])return;let s=a[A.reached],n=t[h.serial]-a[A.last_serial];if(n>0&&this.styles.add(t[h.last]),n>1&&this.styles.add(t[h.prev1]),n>2&&this.styles.add(t[h.prev2]),n>3&&this.styles.add(t[h.prev3]),this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),a[A.reached]>s){if(this.event.steps){this.setStep(a);return}this.approachStep=0;let o=a[A.elapsed],l=(this.opponent?.splits??this.pacer?.splits??this.player.data.records[this.event.id]?.splits)?.[s];if(this.splits[s]=o,this.event.stations&&a[A.stage_count]>this.signals.length){let c=a[A.value]>=a[A.target];this.signals.push(c),this.lastStop=o,c&&this.k.e.ac_reward(this.k.p,61,305),this.tune(a)}l&&Number.isFinite(l)&&(this.gap=o-l,this.gapUntil=o+2)}a[A.reached]>s&&a[A.reached]%3===0&&a[A.elapsed]!==this.lastStop&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let i=this.state;if(!i[A.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,a=i[A.outcome]===1,s=this.k.rider,n=i[A.elapsed],o=Math.floor(s[h.bank]),l=i[A.best_chain],c={distance:s[h.distance],speed:s[h.max_speed]*3.6,air:i[A.in_air],jumps:s[h.jump_count],landings:s[h.land_count],falls:s[h.fail_count],grind:s[h.rail_m],manual:s[h.manual_m],wall:s[h.wall_m],boost:s[h.boost_m],styles:this.styles.size,tricks:i[A.tricks]},d=t.records[e.id],u=this.opponent,p=this.pacer,f=!u&&a&&(!d||(e.kind===11?l>d.chain||l===d.chain&&o>d.score:e.gates.length>0||e.steps?n<d.time:o>d.score)),g=this.player.rep;return f&&(t.records[e.id]={score:o,time:n,ticks:i[A.ticks],chain:l,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,n)),!u&&a&&e.stations&&(t.records[e.id].signals=Math.max(d?.signals??0,i[A.signals])),!u&&a&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,this.opponent=void 0,this.pacer=void 0,{opponent:u,pacer:p,signals:e.stations?this.signals.slice():void 0,detail:c,splits:this.splits.slice(),previous:u?.splits??p?.splits??d?.splits??[],event:e,win:a,personal:f,why:a?e.ending:_o[-i[A.outcome]-1],elapsed:n,score:o,chain:l,rep:this.player.rep-g}}describe(){let e=this.event,i=this.state;if(!e)return"";if(e.steps){let s=e.steps[i[A.reached]];return s?Xt(s,i[A.value]):"Line complete"}let t=this.station;if(t)return"Gate "+Math.min(i[A.reached]+1,e.gates.length)+"/"+e.gates.length+"   \u2022   "+(i[A.value]>=t.target?"\u2713 Signal ready":Rr(t,i[A.value]));if(e.kind===11){let s=this.player.data.records[e.id]?.chain;return(i[A.best_chain]?i[A.best_chain]+" in a row":"Land your first move")+(s?"   \u2022   Best "+s:"")}let a=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,i[A.reached]+1)+" / "+e.gates.length:"";return e.goal&&(a+=(a?"   \u2022   ":"")+Ts[e.goal]+" "+Math.floor(i[A.value])+" / "+e.target),e.kind===2&&(a+="   \u2022   Parcel "+(3-i[A.damage])+"/3"),e.kind===7&&(a+="   \u2022   Scan "+Math.round(i[A.alert]*100)+"%"),a}draw(e,i,t,a=0){if(!this.event)return;let s=this.state,n=this.event,o=this.guide;if(o&&this.gate){let l=this.gate;Math.hypot(l[0]-i[h.x],l[2]-i[h.z])<12&&Math.abs(l[1]-i[h.y])<3.5&&(this.approachStep=o.via.length);for(let d=this.approachStep;d<o.via.length;d++){let[u,p,f]=this.approach(d);Math.hypot(u-i[h.x],f-i[h.z])<6.4&&Math.abs(i[h.y]-p)<6&&(this.approachStep=d+1)}let c=this.approach();if(c){let[d,u,p]=c,f=this.approach(this.approachStep+1)??l,g=Math.atan2(d-f[0],p-f[2]);for(let v of[-1,1]){let m=v*.43;e.part(0,d+Math.cos(g)*m,u+.53+.13*Math.sin(t*3),p-Math.sin(g)*m,1.36,.23,.36,3866603,12,g-v*.79)}e.part(7,d,u+.095,p,3,.46,3,3866603,12)}}for(let l=s[A.reached];l<Math.min(n.gates.length,s[A.reached]+3);l++){let[c,d,u]=n.gates[l],p=l===s[A.reached],f=d===-1?c>-110&&c<110&&u<-475&&u>-675?16:0:d,g=this.station,v=g&&g.end===l+1,m=v?s[A.value]>=g.target?3538876:16730026:p?16772096:2157311,b=Math.atan2(i[h.x]-c,i[h.z]-u),y=p?1.5:.79,x=f+2.1+Math.sin(t*4+l)*.21;if(e.part(21,c,x,u,y,y,.39,m,12,b,0,t*.88),v)for(let w=0;w<3;w++){let k=((this.player.settings.reduced?0:t*.76)+w/3)%1;e.part(7,c,f+3.95+k*2.9,u,1+k*3,.11,1+k*3,m,12)}if(e.part(7,c,f+.115,u,p?5.2:3.2,.52,p?5.2:3.2,m,12),p){for(let w of[-1,1])e.part(5,c+Math.cos(b)*w*2.77,f+1.87,u-Math.sin(b)*w*2.77,.09,3.78,.09,m,12);e.part(7,c,x,u,3.15,2.1,3.15,m,12,b,Math.PI/2)}}if(n.kind===7){let l=s[A.drone_x],c=s[A.drone_z],d=i[h.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,d,c,1.57,.73,.97,3418183),e.part(4,l,d,c,1.22,.24,1.22,16716604,12);for(let u of[-1,1])e.part(7,l+u,d+.16,c,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,i,s[A.elapsed]+Math.min(0,Math.max(-1/120,a)))}};var Nr=class{constructor(e,i){this.city=e;this.run=i}city;run;tiles=new Map;tile(e){let i=e.data.index,t=B[i];if(this.tiles.has(i))return this.tiles.get(i);let a=document.createElement("canvas");a.width=a.height=864;let s=a.getContext("2d");s.scale(3,3),s.translate(144-t.x,144-t.z),s.fillStyle="#373655",s.fillRect(t.x-144,t.z-144,288,288);let n=e.data.shapes;for(let o of[0,1,2])for(let l=0;l<n.length;l+=8){let[c,d,u,p,f,g,v]=n.subarray(l,l+7);if(c>6||c===0||f*v>42800&&c!==3)continue;let m=c===3;if(o===(m?2:c===1?0:1))if(s.beginPath(),m)s.strokeStyle="#f4b724",s.lineWidth=.88,s.moveTo(d,p),s.lineTo(f,v),s.stroke();else if(c===1){if(u+g/2<.02)continue;s.fillStyle=g<1?"#494b71":g<4?"#807c9f":"#141431",s.fillRect(d-f/2,p-v/2,f,v),s.lineWidth=.37,s.strokeStyle="#8886ad",s.strokeRect(d-f/2,p-v/2,f,v)}else s.fillStyle=c===5?"#fff179":c===2?"#c070a0":"#687da7",s.fillRect(d-f/2,p-v/2,f,v)}return s.strokeStyle=t.color,s.lineWidth=.65,s.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(i,a),a}draw(e,i,t,a,s=-1,n){let o=e.getContext("2d"),l=e.width/2,c=s<0,d=c?i[h.x]:B[s].x,u=c?i[h.z]:B[s].z;o.save(),o.fillStyle="#0b5383",o.fillRect(0,0,e.width,e.height),o.translate(l,l),o.rotate(-a),o.scale(l/t,l/t),o.translate(-d,-u);let p=t/80,f=this.run.player,g=this.run.event;for(let v of this.city.zones.values()){let m=B[v.data.index];Math.abs(m.x-d)>144+t*1.5||Math.abs(m.z-u)>144+t*1.5||o.drawImage(this.tile(v),m.x-144,m.z-144,288,288)}for(let v of this.city.zones.values())for(let m of v.spots){if(Math.abs(d-m.x)>t*1.5||Math.abs(u-m.z)>t*1.5)continue;let b=m.zone*18+m.id;if(m.type===10){let y=f.data.murals[m.zone*3+m.id];o.save(),o.translate(m.x,m.z),o.rotate(.7854),o.lineWidth=p*1.1,o.strokeStyle="#0e1329",o.fillStyle=y?"#61ff82":"#16f8ed",o.fillRect(-p*4,-p*4,p*8,p*8),o.strokeRect(-p*4,-p*4,p*8,p*8),y||(o.fillStyle="#0e1329",o.fillRect(-1.81*p,-1.81*p,3.62*p,3.62*p)),o.restore()}else(g?.goal===11?this.run.newChips.has(b):f.data.chips.includes(b))||(o.fillStyle=m.type===12?"#fc62ca":"#fbfcfe",o.beginPath(),o.arc(m.x,m.z,p*(m.type===12?2.38:1.77),0,Math.PI*2),o.fill())}if(g){let v=this.run.state[A.reached];o.beginPath(),o.moveTo(i[h.x],i[h.z]);let m=this.run.guide;if(m){for(let y=this.run.approachStep;y<m.via.length;y++){let[x,,w]=this.run.approach(y);o.lineTo(x,w)}o.strokeStyle="#57ffe5",o.lineWidth=p*1.6,o.setLineDash([p*3,p*2]),o.stroke(),o.setLineDash([]);let b=this.run.approach(m.via.length-1);o.beginPath(),o.moveTo(b&&this.run.approach()?b[0]:i[h.x],b&&this.run.approach()?b[2]:i[h.z])}for(let b=v;b<g.gates.length;b++)o.lineTo(g.gates[b][0],g.gates[b][2]);o.strokeStyle="#ffef54",o.lineWidth=p*1.45,o.setLineDash([p*3,p*2]),o.stroke(),o.setLineDash([]);for(let b=v;b<g.gates.length;b++){let y=g.gates[b];o.beginPath(),o.arc(y[0],y[2],p*(b===v?5:2.4),0,Math.PI*2),o.fillStyle=b===v?"#ffeb00":"#38ccff",o.fill()}if(g.stations)for(let b of g.stations){if(b.end<=v)continue;let y=g.gates[b.end-1];o.beginPath(),o.arc(y[0],y[2],6.1*p,0,Math.PI*2),o.strokeStyle=b===this.run.station&&this.run.state[A.value]>=b.target?"#35ffbc":"#ff47aa",o.lineWidth=2*p,o.stroke()}g.kind===7&&(o.fillStyle="#ff252e",o.beginPath(),o.arc(this.run.state[A.drone_x],this.run.state[A.drone_z],4*p,0,Math.PI*2),o.fill())}else n&&(o.beginPath(),o.arc(n[0],n[2],4.7*p,0,Math.PI*2),o.fillStyle="#ffea04",o.fill());o.translate(i[h.x],i[h.z]),o.rotate(i[h.yaw]),o.scale(p,p),o.beginPath(),o.moveTo(0,-11),o.lineTo(7,7),o.lineTo(0,4),o.lineTo(-7,7),o.closePath(),o.lineJoin="round",o.strokeStyle="#111127",o.lineWidth=3,o.stroke(),o.fillStyle="#ffeb00",o.fill(),o.restore()}};function Lt(r,e,i=1){let t=r.createGain();return t.gain.value=i,t.connect(e),t}var qr=class{constructor(e,i){this.player=e;this.index=this.zone=i}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let i=this.ctx=new AudioContext({latencyHint:"interactive"}),t=i.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(i.destination),this.effects=Lt(i,t,0),this.music=Lt(i,t,0);let a=Lt(i,this.music,.84),s=i.createBiquadFilter();s.type="highpass",s.frequency.value=740;let n=i.createDynamicsCompressor();n.threshold.value=-37,n.ratio.value=6,this.lift=Lt(i,this.music,0),this.ambience=Lt(i,this.music,0);let o=i.createDelay(.5);o.delayTime.value=.18;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=790,a.connect(s).connect(n).connect(this.lift),a.connect(o).connect(l).connect(this.ambience),this.analyze=i.createAnalyser(),this.analyze.fftSize=128,a.connect(this.analyze),this.decks=[0,1].map(()=>{let g=new Audio;g.preload="none",g.setAttribute("playsinline","");let v=Lt(i,a,0);return i.createMediaElementSource(g).connect(v),g.onended=()=>{g===this.decks[this.side].media&&this.next(1,!1)},{media:g,volume:v}});let c=this.noise=i.createBuffer(1,2*i.sampleRate,i.sampleRate),d=c.getChannelData(0),u=317;for(let g=0;g<d.length;g++)u=Math.imul(u,1664525)+1013904223>>>0,d[g]=(u/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*g/i.sampleRate));let p=i.createBufferSource();p.buffer=c,p.loop=!0;let f=this.rumble=i.createBiquadFilter();f.type="bandpass",f.Q.value=1.8,this.wheels=Lt(i,this.effects,0),p.connect(f).connect(this.wheels),p.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let i=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:i.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:i.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,i,t=!1){!t&&e===this.zone&&i===this.task||(this.zone=e,this.task=i,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(i?7:this.player.lights[e]===7?14:0))))}next(e,i=!0){i&&(this.manual=!0),this.tune(i||this.manual?(this.index+Re.length+e)%Re.length:(this.index+7)%Re.length)}tune(e,i=!1){if(e===this.index&&!i&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let a=this.decks[this.side];this.side=1-this.side;let s=this.decks[this.side],n=Re[e];s.media.src=Ie("../radio/"+n.file+".mp3"),s.volume.gain.cancelScheduledValues(t.currentTime),s.volume.gain.setValueAtTime(0,t.currentTime);let o=this.side,l=++this.session;s.media.play().then(()=>{if(this.stopped||l!==this.session)return;let c=t.currentTime,d=i?.36:1.35;s.volume.gain.linearRampToValueAtTime(1,c+d),a.volume.gain.cancelScheduledValues(c),a.volume.gain.setValueAtTime(a.volume.gain.value,c),a.volume.gain.linearRampToValueAtTime(0,c+d),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&a.media.pause()},(d+.12)*1e3)}).catch(c=>{this.stopped||l!==this.session||o!==this.side||c.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,i,t,a=!1,s=.48){let n=this.ctx;if(!n||!this.noise||!this.effects||this.muted)return;let o=Lt(n,this.effects,0),l=n.currentTime;if(o.gain.linearRampToValueAtTime(.001,l),o.gain.linearRampToValueAtTime(i,l+.007),o.gain.exponentialRampToValueAtTime(1e-4,l+t),a){let c=n.createOscillator();c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(e*s,l+t),c.connect(o),c.start(l),c.stop(l+t+.01)}else{let c=n.createBufferSource();c.buffer=this.noise;let d=n.createBiquadFilter();d.type="bandpass",d.Q.value=1.6,d.frequency.value=e,d.frequency.exponentialRampToValueAtTime(e*s,l+t),c.connect(d).connect(o),c.start(l,Math.random()),c.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,i,t,a){let s=this.ctx;if(!s||this.fault||this.stopped||s.state!=="running")return;let n=s.currentTime,o=e[h.mode],l=ie(e[h.speed]/26,0,1),c=o!==1&&o!==6;this.wheels.gain.setTargetAtTime(c?l*(o===2?.25:o===5?.33:.115):0,n,.05),this.rumble.frequency.setTargetAtTime(o===2?2630:o===5?1470:140+l*270+this.zone*17,n,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[h.flow]*.0022,n,.15),this.ambience.gain.setTargetAtTime(a*.68,n,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[h.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[h.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[h.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[h.serial]&&e[h.last]!==39&&(e[h.last]===58||e[h.last]===55?this.sparkle():e[h.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[h.land_count],this.lastFail=e[h.fail_count],this.lastJump=e[h.jump_count],this.lastSerial=e[h.serial];let d=this.decks[this.side].media;this.decks[1-this.side].media!==d&&d.duration-d.currentTime<1.68&&!d.paused&&this.next(1,!1),this.tempo+=i,c&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var Wr=class{constructor(e,i,t){this.hud=e;this.chase=i;let a=this.panel;a.id="photo",a.hidden=!0,a.setAttribute("aria-label","Photo mode"),e.host.append(a);let s=e.input.canvas;s.addEventListener("pointerdown",n=>{if(this.active){if(this.panel.hidden&&n.pointerType==="touch"){this.toggle();return}this.gesture.begin(n)&&(s.setPointerCapture(n.pointerId),s.focus())}},{signal:t});for(let n of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(n,o=>this.gesture.end(o.pointerId),{signal:t});s.addEventListener("pointermove",n=>{if(!this.active)return;let o=this.gesture.move(n);if(!o)return;if(this.gesture.pinching){this.range=ie(this.range*Math.exp(o.zoom),.75,45),this.sync();return}let l=o.x/s.clientWidth,c=o.y/s.clientHeight;n.buttons&2||n.shiftKey?(this.pan=ie(this.pan-l*this.range*1.4,-12,12),this.lift=ie(this.lift+c*this.range,-1.5,15),this.sync()):(this.yaw-=l*5.1,this.pitch=ie(this.pitch+c*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),s.addEventListener("wheel",n=>{this.active&&(n.preventDefault(),this.range=ie(this.range*Math.exp(n.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),a.oninput=n=>{let o=n.target;if(o.dataset.param&&(Object.assign(this,{[o.dataset.param]:+o.value}),this.sync()),o.name==="weather"&&(this.weather=+o.value,this.dirty=!0),o.name==="subject"&&(this.subject=o.checked,this.dirty=!0),o.dataset.effect!==void 0){let l=1<<Number(o.dataset.effect);this.flags=o.checked?this.flags|l:this.flags&~l,this.dirty=!0}},a.onclick=n=>{let o=n.target.closest("button")?.dataset.photo;o==="close"&&this.exit(),o==="capture"&&this.capture(),o==="reset"&&this.open(),o==="grid"&&a.classList.toggle("thirds"),o==="hide"&&this.toggle(),o==="lens"&&a.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;gesture=new Yt;open(){let e=this.panel,i=this.hud,t=i.hints.run.player;i.radio.pause(!0),i.input.clear(),this.gesture.clear(),i.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=ie(this.chase.arm,.9,14),this.yaw=this.chase.yaw+this.chase.bias,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let a=(s,n,o,l,c)=>`<label>${s} <input aria-label="${s}" type="range" data-param="${n}" min="${o}" max="${l}" step="${c}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${B[i.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${a("Distance","range",.75,45,.05)}${a("Height","lift",-1.5,15,.05)}${a("Pan","pan",-12,12,.05)}
    ${a("Field of view","fov",20,96,1)}${a("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${gi.map((s,n)=>`<label>${s}<input type="checkbox" data-effect="${n}" ${this.flags&1<<n?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),i.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let i=e.dataset.param,t=this[i];e.value=String(t),e.nextElementSibling.textContent=i==="fov"?t+"\xB0":i==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.gesture.clear();let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=ne(11,"Orbit")+ne(6,"Out")+ne(7,"In")+ne(2,"Save")+ne(3,"Hide")+ne(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Pinch to zoom. Tap to show controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(H(e.edge,1)||H(e.edge,9)){this.exit();return}H(e.edge,2)&&this.capture(),H(e.edge,3)&&this.toggle(),H(e.edge,8)&&this.open(),H(e.edge,5)&&this.panel.classList.toggle("with-lens"),H(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||ii(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=ie(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=ie(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=ie(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=ie(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,i,t,a){let s=e.rider,n=Math.cos(this.yaw),o=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),c=s[h.x]-o*l+n*this.pan,d=s[h.z]+n*l+o*this.pan,u=s[h.y]+this.lift+this.range*Math.sin(this.pitch),p=e.frame(c,u,d,this.yaw,this.pitch,i,this.fov*Math.PI/180,Math.max(27,this.range*2));return p[40]=[t,0,.6,.48,1][this.weather],p[41]=[a,0,0,1,0][this.weather],p[42]=p[43]=0,p}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,i=t=>{let a=this.panel.querySelector("[role=status]");a&&(a.textContent=t)};i("Printing\u2026"),e.toBlob(t=>{if(!t){i("Could not save this frame.");return}let a=URL.createObjectURL(t),s=document.createElement("a");s.href=a,s.download="prism-bay-"+Date.now()+".png",s.click(),i("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(a),6e3)},"image/png")}};var qa=826753857,Ds=8192,Is=8+Ds+Fs*2,Bs=It.filter(r=>r.gates.length>0),He=()=>Error("This ghost is incomplete or uses an incompatible route.");function Wa(r){if(!ti(r))throw He();let e=["name","points","seconds","kind","target"];return Object.fromEntries(Object.entries(r).filter(([i])=>e.includes(i)))}function Va(r,e,i,t){let a=e.ticks??Math.round(e.time*120);if(!e.splits||!r.gates.length||i.hz!==20||e.skater!==i.outfit[X.person]||Math.abs(e.time-i.duration)>.001||t&&Xe(t).id!==r.id)throw He();let s=t?Wa(t):void 0,n=s?Xe(s).id:r.id,o=new TextEncoder().encode(JSON.stringify({id:n,ticks:a,skater:e.skater,splits:e.splits.map(d=>Math.round(d*120)),course:s}));if(o.length>Ds||i.frames.length>Fs)throw He();let l=new ArrayBuffer(8+o.length+i.frames.length*2),c=new DataView(l);c.setUint32(0,qa,!0),c.setUint32(4,o.length,!0),new Uint8Array(l,8,o.length).set(o);for(let d=0;d<i.frames.length;d++)c.setInt16(8+o.length+d*2,i.frames[d],!0);return Wi(l),l}function Wi(r){if(r.byteLength<10||r.byteLength>Is)throw He();let e=new DataView(r),i=e.getUint32(4,!0),t=8+i;if(e.getUint32(0,!0)!==qa||i>Ds||t>=r.byteLength)throw He();let a;try{a=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(new Uint8Array(r,8,i)))}catch{throw He()}if(!a||typeof a!="object")throw He();let{id:s,skater:n,ticks:o,splits:l,course:c}=a;if(typeof s!="string"||typeof n!="number"||!Number.isInteger(n)||!te[n]||typeof o!="number"||!Number.isInteger(o)||o<1||o>1440*120||!Array.isArray(l)||r.byteLength-t!==Math.ceil(o/6)*qi*2)throw He();let d=c===void 0?void 0:Wa(c),u=d?Xe(d):Bs.find(v=>v.id===s);if(!u||s!==u.id||l.length!==u.gates.length||l.some((v,m)=>!Number.isInteger(v)||v<=0||v>o||m>0&&v<=l[m-1]))throw He();let p=new Int16Array((r.byteLength-t)/2);for(let v=0;v<p.length;v++)p[v]=e.getInt16(t+v*2,!0);if(!Oa(p))throw He();let f=(v,m,b)=>Math.hypot(p[v]/32-m,p[v+2]/32-b);if(f(0,u.start[0],u.start[2])>5)throw He();for(let[v,[m,,b,y]]of u.gates.entries()){let x=Math.floor((l[v]-1)/6)*qi;if(f(x,m,b)>y+4&&(x+qi>=p.length||f(x+qi,m,b)>y+4))throw He()}let g={version:2,frames:p,hz:20,duration:gt(o),outfit:Ps(n)};return{event:u,course:d,skater:n,clip:g,splits:l.map(gt)}}var Ya=[2364,1607,1617,1656,1567,1705,2146,1495,2215,1856,1933,1622];var ai=r=>gt(Ya[r.rival]),ni=(r,e)=>e!==void 0&&e<=ai(r);function Vi(r,e){let i=ht.indexOf(r);return[...ht.slice(i+1),...ht.slice(0,i)].find(t=>!ni(t,e.data.records[t.id]?.time))}var Za=new Map;async function Ka(r){let e=r.rival,i=Za.get(e);if(i?.event.id===r.id)return i;let t=new AbortController,a=setTimeout(()=>t.abort(),3500);try{let s=Wi(await Ot("rivals/"+e+".bin",t.signal));if(s.event.id===r.id&&s.skater===e&&s.clip.duration===ai(r))return Za.set(e,s),s}catch{}finally{clearTimeout(a)}}var Yi=r=>ye[r].touch;function Do(r,e,i){let t=r.slice();return r[e]&&r[i]&&([t[i],t[e]]=[r[e],r[i]]),t}function Xa(){return`<div class="thumb-page">
  <div class="thumb-mat"><div class="thumb-keys" role="group" aria-label="Touch actions">
   ${Ke.map((r,e)=>`<button data-act="cell-${e}" data-cell="${e}" aria-pressed="false"></button>`).join("")}
  </div></div>
  <div class="thumb-settings">
   <h2>Touch layout</h2>
   <p class="swap-tip" role="status" aria-live="polite"></p>
   <p>Drag a button onto another, or select two to swap. The center button has the largest target. Keep a favorite trick beside Jump to slide between them.</p>
   <div class="row"><button data-act="undoorder" disabled>Undo</button><button data-act="stockorder">Reset grid</button></div>
   <button data-act="touchback" class="main-action">Done</button>
  </div>
 </div>`}var Vr=class{constructor(e,i,t){this.commit=t;this.order=i.slice(),this.buttons=Array.from(e.querySelectorAll("[data-cell]")),this.status=e.querySelector(".swap-tip"),this.undo=e.querySelector("[data-act=undoorder]"),this.reset=e.querySelector("[data-act=stockorder]"),this.paint(),this.drag()}commit;buttons;status;selected=-1;history=[];order;undo;reset;paint(e=""){this.buttons.forEach((i,t)=>{let a=this.order[t];i.textContent=Yi(a),i.dataset.choice=a,i.setAttribute("aria-pressed",String(this.selected===t)),i.setAttribute("aria-label",ye[a].title+", row "+(1+Math.floor(t/3))+", column "+(t%3+1))}),this.undo.disabled=!this.history.length,this.reset.disabled=this.order.every((i,t)=>Ke[t]===i),this.status.textContent=e||"Center   /   "+Yi(this.order[4])}save(e,i,t=!0){t&&(this.history.length>=24&&this.history.shift(),this.history.push(this.order)),this.order=e,this.selected=-1,this.commit(e.slice()),this.paint(i)}swap(e,i){this.save(Do(this.order,e,i),Yi(this.order[e])+" \u2194 "+Yi(this.order[i]))}act(e,i){e==="cell"&&this.order[i]?this.selected===i?(this.selected=-1,this.paint()):this.selected<0?(this.selected=i,this.paint(Yi(this.order[i])+"   /   Pick a new spot")):this.swap(this.selected,i):e==="stockorder"?this.save(Ke.slice(),"Original touch layout"):e==="undoorder"&&this.history.length&&this.save(this.history.pop(),"Swap undone",!1)}drag(){let e=-1,i=0,t=0,a=!1,s=!1,n=-1,o=()=>{this.buttons.forEach(c=>c.classList.remove("carrying","receiving")),e=-1,a=!1,n=-1},l=c=>{let d=document.elementFromPoint(c.clientX,c.clientY)?.closest("[data-cell]");return d?this.buttons.indexOf(d):-1};this.buttons.forEach((c,d)=>{c.onpointerdown=u=>{e!==-1||u.button!==0||(s=!1,e=u.pointerId,i=u.clientX,t=u.clientY,c.setPointerCapture(e))},c.onpointermove=u=>{if(u.pointerId!==e||!a&&Math.hypot(u.clientX-i,u.clientY-t)<7)return;a=!0,c.classList.add("carrying");let p=l(u);p!==n&&(this.buttons[n]?.classList.remove("receiving"),n=p,d!==p&&this.buttons[p]?.classList.add("receiving"))},c.onpointerup=u=>{if(u.pointerId===e){if(a){s=!0;let p=l(u);p>=0&&p!==d&&this.swap(d,p)}o()}},c.onpointercancel=c.onlostpointercapture=u=>{u.pointerId===e&&o()},c.onclick=u=>{u.detail>0&&s&&(s=!1,u.stopPropagation())}})}};function Qa(){return!document.querySelector("meta[name=afterglow-offline]")||!("serviceWorker"in navigator)?"":'<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download\u2026</p><button id="pack-city" disabled>Download city + radio</button>'}function Ja(r){let e=r.querySelector("#pack-status"),i=r.querySelector("#pack-city");if(!e||!i)return;let t=!1;function a(n){t=n,i.disabled=!1,e.textContent=n?"All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.":"Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.",i.textContent=n?"Remove offline download":"Download city + radio"}async function s(n){let o=i,l=e;o.disabled=!0;let c=()=>{o.disabled=!1,l.textContent="The offline download is unavailable. Check the connection and free space, then try again."},d=setTimeout(c,12e3),u=new MessageChannel;try{let p=await navigator.serviceWorker.ready;if(!p.active||!o.isConnected){clearTimeout(d);return}u.port1.onmessage=({data:f})=>{clearTimeout(d),f.done?(d=setTimeout(c,6e4),l.textContent="Saving Prism Bay  \u2022  "+f.done+" / "+f.total):(u.port1.close(),f.error?c():a(f.ready))},p.active.postMessage(n,[u.port2])}catch{clearTimeout(d),c()}}i.onclick=()=>{e.textContent=t?"Removing the offline copy\u2026":"Preparing the city\u2026",s(t?"pack-clear":"pack-save")},s("pack-status")}function en(r){let e=(t,a,s)=>`<i data-pad="${t}" style="left:${a/3.8}%;top:${s/2.1}%">${Q(t)}</i>`,i=t=>`<span>${Q(r.pad(t))} ${t}</span>`;return`<div class="diagram">
  <div>${i("manual")}${i("slide")}<span>${Q(10)} Skate</span><span>${Q(8)} Map</span></div>
  <figure aria-label="Xbox controller layout">
   <svg viewBox="0 0 380 210" role="img" aria-label="Left stick to skate, right stick to look, mapped buttons below">
    <path fill="#656683" stroke="#080915" stroke-width="5" d="M65 43Q75 11 81 8L125 3L136 36 M315 43Q305 11 299 8L255 3L244 36"/>
    <path fill="#adaeca" stroke="#05040c" stroke-width="6" d="M72 33Q89 25 135 24L151 32H229L245 24Q291 25 308 33Q333 46 346 96Q379 199 344 202Q316 208 279 158L258 149H122L101 158Q64 208 36 202Q1 199 34 96Q47 46 72 33Z"/>
    <path fill="#f3f4ff" d="M75 35Q89 28 135 27L151 35H229L245 27Q295 29 308 35Q334 51 345 108L350 136L324 107L298 139L258 141H122L82 139L56 107L30 136L35 108Q46 52 75 35Z"/>
    <path fill="#18192d" d="m151 35 78 0-18 26h-42Z"/>
    <path fill="#ffeb00" d="m191 38-10 10 8-1-2 10 12-13-9 2 6-8z"/>
    <g fill="#1b1d2e" stroke="#9798bc" stroke-width="3">
     <circle cx="90" cy="83" r="28"/><circle cx="243" cy="120" r="28"/>
    </g>
    <path fill="#292a42" d="M127 100h18v15h15v18h-15v15h-18v-15h-15v-18h15z"/>
    <path fill="#9a9ebd" d="M132 105h8l-4-4zM132 143h8l-4 4zM117 120v8l-4-4zM155 120v8l4-4z"/>
   </svg>
   ${e(0,293,108)}${e(1,318,83)}${e(2,268,83)}${e(3,293,59)}
   ${e(10,90,83)}${e(11,243,120)}
   ${e(8,160,76)}${e(9,220,76)}
   ${e(6,116,14)}${e(7,264,14)}
   ${e(4,69,27)}${e(5,311,27)}
  </figure>
  <div>${i("boost")}${i("special")}<span>${Q(11)} Look</span><span>${Q(9)} Menu</span></div>
 </div><div class="face-guide">${i("jump")}${i("spin")}${i("grab")}${i("flip")}</div>`}function tn(r,e){for(let i of r.querySelectorAll("[data-pad]")){let t=+i.dataset.pad;if((e.edge|e.released)&1<<t&&i.classList.toggle("down",H(e.bits,t)),t===10||t===11){let[a,s]=t===10?[e.x,e.y]:[e.rx,e.ry],n=a*32+"% "+s*32+"%";i.style.translate!==n&&(i.style.translate=n)}}}function rn(r,e,i,t,a){let s=y=>t.prompt(y,i),n=i==="touch",o=i!=="keyboard",l=o?t.movement(i)+" \u2191":t.direction("push"),c=o?t.movement(i)+" \u2193":t.direction("brake"),d=e[h.mode]===2,u=e[h.mode]===1,p=e[h.mode]===3,f=s("jump"),g=s("grab"),v=()=>l+" + "+s("grind")+"   Ride straight",m=n?"Tap \u21BB to line up again":s("reset")+"   Retry the approach",b=Ri(r);if(a&&["rail","transfer","pop","grindTrick","wall","wallTrick","kick"].includes(b)&&!p&&!d)return m;switch(b){case"master":{let y=Ai(r);return Ta(e,y)?u?"Land on both skates":"Hold the line":y>=47&&!p?a?m:e[h.speed]<8?l+"   Build up speed":l+" + "+f+"   Jump onto the wall":y>=43&&y<47&&!d?a?m:v():Lr(y,i,t)}case"speed":return Ai(r)>75?n?"Hold Boost":s("boost")+"   Hold Boost":l+"   Push straight ahead";case"jump":return n?"Tap Jump":f+"   Jump";case"double":return f+(u?"   Jump again":"   Tap twice");case"grab":return g+"   Tuck your skates";case"spin":return n?"Tap Spin":s("spin")+"   Spin";case"flip":return n?"Tap Flip":s("flip")+"   Flip";case"special":return n?"Tap Pro":s("special")+"   Special";case"land":return u?"Let the move finish before landing":f+"   Jump and land cleanly";case"rail":return d?"Keep your balance near center":v();case"grindTrick":return d?g+"   Trick on the rail":v();case"pop":return d?f+"   Pop off the rail":v();case"transfer":return d?f+"   Pop off":l+" + "+s("grind")+"   Catch the next rail";case"manual":return s("manual")+"   Hold while rolling";case"slide":return s("slide")+"   Hold while moving";case"switchback":return c+" + "+s("slide")+"   Tap together";case"wall":return p?"Stay on the wall":l+" + "+f+"   Jump along the wall";case"kick":return p?f+"   Kick away":f+"   Jump onto the wall";case"wallTrick":return p?g+"   Trick on the wall":f+"   Jump onto the wall";case"boost":return e[h.flow]>1?s("boost")+"   Hold to boost":g+"   Refill Flow";case"chain":return g+"   Link with "+s("manual");case"flow":return g+"   Mix with "+s("spin")+"   Charge Flow";case"bank":return e[h.chain]>0?"Release tricks and coast to bank":g+"   Land and coast";case"air":return f+"   Jump twice for height"}}var Io={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Ue=r=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Io[r]}"/></svg>`,et=r=>Ie("../art/skater-"+r+".webp"),sn=(r,e)=>r.style.transform="scaleX("+ie(e,0,1)+")";function me(r,e){r.textContent!==e&&(r.textContent=e)}function Bo(){return Ke.map(r=>{let e=ye[r],i=r==="boost"?Ue("bolt"):r==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${r}" aria-label="${e.title}">${i}<span>${e.touch}</span></button>`}).join("")}var Ho=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],Yr=class{constructor(e,i,t,a,s){this.host=e;this.input=i;this.radio=t;this.hints=a;this.atlas=s;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${Ho.map(([n,o,l])=>`<button title="${o}" aria-label="${o}" id="btn-${n}" data-cmd="${l}">${Ue(n)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><small id="split" hidden></small><i id="job-command" aria-hidden="true">${Q(13)}</i></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b><i id="map-command" aria-hidden="true">${Q(8)}</i>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick" aria-label="Push up to skate, pull back to brake and move sideways to steer"><b></b><i>Auto</i></div>
    <div class="touch-actions">${Bo()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let n of this.el.querySelectorAll("[id]"))this.fields[n.id]=n;this.el.querySelectorAll("[data-cmd]").forEach(n=>{let o=n.id==="touch-reset"?()=>!a.run.event&&!a.tracing:void 0;i.hudButton(n,n.dataset.cmd,o)}),this.el.querySelectorAll("[data-touch]").forEach(n=>i.touchButton(n,n.dataset.touch)),i.joystick(this.fields.stick),t.song=n=>this.record(n),a.notify=n=>this.notice(n),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,i=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||i.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?Q(9):Ue("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch;let a=this.input.layout.touch;for(let o of this.el.querySelectorAll("[data-move]")){let l=Ke[a.indexOf(o.dataset.move)];o.dataset.slot!==l&&(o.dataset.slot=l)}this.el.classList.toggle("alternate-hands",i.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,i.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,i.touchOpacity/100))));let s=this.fields.avatar,n=et(e.active);s.src!==n&&(s.src=n),this.host.classList.toggle("contrast",i.contrast),this.host.classList.toggle("reduce",i.reduced),this.fields["btn-sound"].innerHTML=Ue(this.radio.muted?"mute":"sound")}record(e){let i=this.fields["on-air"];i.hidden=!1,this.musicTimer=3.72,i.querySelector("img").src=Ie("../art/"+Re[e].art),i.querySelector("strong").textContent=Re[e].title}notice(e,i=3){me(this.fields.notice,e),this.timer=i,this.fields.notice.hidden=!1}pop(e,i=!1){let t=this.fields.combo;t.hidden=!1,t.className=i?"lost":"",me(t,e),this.hitTimer=1.05,t.getAnimations().forEach(a=>{a.currentTime=0,a.play()})}onZone(e,i=!1){me(this.fields.district,B[e].name),this.zone=e,i||this.notice("Now skating  /  "+B[e].name,2.45)}guide(e){let i=this.hints.run,t=i.event,a=this.touch?"touch":this.input.device,s=this.input.layout,n=c=>s.prompt(c,a);if(this.input.changingDistance)return(this.input.gamepad?Q(11)+" \u2195   ":"")+"Follow distance   "+(4.85+this.input.zoom).toFixed(2)+" m";if(t?.steps){let c=i.state,d=t.steps[c[A.reached]];return d?rn(d,e,a,s,c[A.elapsed]-c[A.last_touch]>6):""}let o=i.station,l=o?.goal??t?.goal;if(o&&i.player.settings.hints&&!i.pending&&e[h.mode]!==6){let c=i.state;if(c[A.elapsed]-i.lastStop<4.75)return`<span class="cue"><img src="${et(o.host)}" alt=""><span><b>${te[o.host].nick}</b>   ${pe(o.line)}</span></span>`;if(c[A.value]>=o.target)return""}return t?.kind===11&&i.player.settings.hints&&!i.state[A.best_chain]?this.touch?"Tap Grab to start your line":n("grab")+" Grab to start your line":this.touch?i.player.settings.hints?i.pending?"Push the stick up to start":e[h.mode]===6?"Tap Jump to pull up":t&&i.guide&&i.approach()&&e[h.speed]<2?i.guide.note:this.hints.near>=0?"Tap Remix to light this wall":this.hints.tracing?"Tap + Gate to mark your route":t?.kind===8?"Jump on the pulse":l===3&&e[h.mode]!==4?"Hold Manual   \u2022   Steer to balance":l===4&&e[h.mode]!==3?"Jump along a wall to ride it":l===5?"Hold Slide while moving":l===7?"Build Flow   \u2022   Hold Boost":(l===2||l===14)&&e[h.mode]!==2?"Hold Grind near a rail":l===8&&e[h.mode]!==4?"Hold Manual to link tricks":o&&l===6?"Tap Jump twice for more air":l===9?"Slide from Jump to a trick":!t&&this.hintTime<5?e[h.speed]>=.5?"Slide from Jump to a trick":this.input.floating?"Drag up from the lower "+(this.input.stickRight?"right":"left"):"Stick up to skate   \u2022   Swipe to look":!t&&this.hintTime<10?"Swipe to look   \u2022   Pinch to zoom":"":"":this.hints.near>=0?n("remix")+" Remix wall "+Qe(this.hints.near+1):this.hints.tracing?n("gate")+" Drop gate   \u2022   "+(a==="xbox"?n("pause")+" Routes":"<kbd>U</kbd> Edit route"):i.player.settings.hints?e[h.mode]===6?n("jump")+" Pull up":i.pending?(a==="xbox"?s.movement(a)+" \u2191":s.direction("push"))+" Push off to start the clock":i.guide&&i.approach()&&(e[h.speed]<2||i.state[A.elapsed]-i.state[A.last_touch]<6)?i.guide.note:t?.kind===8?n("jump")+" Jump on the pulse":l===3?n("manual")+" Hold for manual    "+(a==="xbox"?s.movement(a):s.direction("left")+" "+s.direction("right"))+" Balance":l===4&&e[h.mode]!==3?n("jump")+" Jump along a wall to ride it":l===8&&e[h.mode]!==4?n("manual")+" Hold to link tricks on the ground":o&&l===6?n("jump")+" Jump twice for more air":l===9?n("jump")+" Jump   "+n("grab")+" Grab   "+n("flip")+" Flip":l===7?"Build Flow, then hold "+n("boost")+" to boost":l===2||l===14?"Land on a rail   \u2022   Hold "+n("grind")+" for assist":l===5?n("slide")+" Hold to slide":(e[h.mode]===2||e[h.mode]===3)&&this.hintTime<75?n("jump")+" Jump off   "+n("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[h.speed]<.5||this.hintTime<4?s.movement(a)+" Skate   "+n("jump")+" Jump   "+(a==="xbox"?n("grab")+" Grab   "+n("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?n("jump")+" Jump twice   "+n("grab")+" Grab   "+n("spin")+" Spin":this.hintTime<18?n("flip")+" Flip   "+n("special")+" Special   "+n("boost")+" Boost":this.hintTime<26?n("map")+" Map   "+n("reset")+" Reset   "+n("pause")+" Menu":"":""}draw(e,i,t,a,s,n){if(this.el.hidden=this.hide,this.hide)return;let o=this.fields,l=this.hints,c=l.run,d=this.radio,u=c.player,p=c.event,f=e[h.high_flow]>0,g=c.state;this.hintTime+=e[h.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,o["on-air"].hidden=this.musicTimer<=0||this.touch||!!p,o.stick.classList.toggle("cruising",this.input.cruising),o["touch-reset"].classList.toggle("marked",!!l.practice),o["job-command"].hidden=!!p||l.tracing,o["touch-e"].hidden=l.near<0,o["touch-p"].hidden=!l.tracing,o.notice.hidden=this.timer<=0,o.combo.hidden=this.hitTimer<=0,e[h.serial]>this.lastSerial&&e[h.last]!==58&&e[h.last]!==39&&e[h.award]>70&&this.pop(lt[e[h.last]]+"!"),e[h.combo_count]>this.lastBank&&this.pop("+"+Ge(e[h.banked])+" banked"),e[h.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[h.serial],this.lastBank=e[h.combo_count],this.lastFail=e[h.fail_count],sn(o.tank,e[h.flow]*.01),me(o.drive,f?"On fire":"Flow"),o.tank.classList.toggle("full",f),me(o.percent,Math.floor(e[h.flow])+"%"),me(o.score,Ge(e[h.bank])),me(o.speed,String(Math.round(e[h.speed]*3.6))),me(o.style,e[h.boosted]?"Boost":wa[e[h.mode]]),o.chain.hidden=e[h.combo]<=0,o.chain.hidden||(me(o.pot,Ge(e[h.combo])),me(o.multi,"\xD7"+e[h.multiplier].toFixed(2)),me(o.move,lt[e[h.last]]+"  +"+Ge(e[h.award])),sn(o.timer,e[h.expiry]/(2.25*e[h.tolerance]))),o.balance.hidden=![2,4].includes(e[h.mode])||u.settings.autoBalance,o.balance.hidden||(o.balance.querySelector("i").style.left=ie(50+e[h.balance]/e[h.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(o.radar,e,55,i[36],-1,l.pin),o.compass.style.transform="rotate("+-i[36]+"rad) translateY(-415%) rotate("+i[36]+"rad)",this.mapWait=.08);let v=Se[u.stage];if(o.hint.classList.toggle("lesson",!!p?.steps),p?.steps){let x=g[A.reached],w=p.steps,k=u.settings.lessonSpeed;me(o.task,(p.drill?"Trick book":te[p.speaker].nick+"  /  "+Math.min(w.length,x+1)+" of "+w.length)+(k?"  \u2022  "+(100-k*25)+"%":"")),me(o.mission,c.describe()),me(o["job-info"],p.drill?p.drill>=47?"Wall ride":p.drill>=43?"Rail grind":"Clean landing":w[x+1]?"Next   \u2192   "+Xt(w[x+1]):"Last step"),o.job.classList.remove("urgent")}else if(p){let x=c.opponent??c.pacer;me(o.task,p.kind===11?g[A.best_chain]?"\u221E   "+Ii(Math.floor(g[A.elapsed])):"\u221E   Open line":(x?"Vs "+te[x.skater].nick+"  /  ":"")+Ii(g[A.limit]-g[A.elapsed])+(c.pending?"  /  Ready":p.stations?"  /  "+(c.signals.length+1)+" of "+p.stations.length:"")),me(o.mission,c.station?.name??p.title),me(o["job-info"],c.describe()),o.job.classList.toggle("urgent",p.kind!==11&&g[A.limit]-g[A.elapsed]<10)}else me(o.task,l.tracing?"Recording":v?"Story  "+Qe(u.stage+1)+" / 52":"Afterparty"),me(o.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):v?.title||"Free roam"),me(o["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),o.job.classList.remove("urgent");if(o.split.hidden=!p||c.gapUntil<=g[A.elapsed],o.split.hidden||(o.split.classList.toggle("ahead",c.gap<=0),me(o.split,(c.gap>0?"+":"\u2212")+Math.abs(c.gap).toFixed(2)+"s  /  "+(c.pacer?te[c.pacer.skater].nick:"ghost"))),o.pulse.hidden=p?.kind!==8,!o.pulse.hidden){let x=g[A.elapsed]*g[A.rhythm]/60%1;o.pulse.querySelector("span").style.transform="scale("+(2.1-x*1.1)+")",o.pulse.classList.toggle("lit",x>.78||x<.22)}let m=c.approach(),b=m||l.target;if(o.arrow.classList.toggle("via",!!m),o.arrow.hidden=!b,b){let[x,w,k]=b,T=vs(Math.atan2(x-e[h.x],e[h.z]-k)-i[36]),R=Math.hypot(x-e[h.x],k-e[h.z]),_=w===-1?k<-475&&k>-675&&x>-110&&x<110?16:0:w,$=xa(i,x,_+3.55,k),M=$.w>0&&$.x>.17&&$.x<.81&&$.y>.14&&$.y<.79;o.arrow.style.left=(M?$.x:ie(.5+T*.31,.12,.88))*100+"%",o.arrow.style.top=(M?Math.max(.13,$.y-.045):.29)*100+"%",o.arrow.querySelector("b").style.transform="rotate("+(M?Math.PI:T)+"rad)",me(o.arrow.querySelector("span"),(m?"Via  ":"")+Math.round(R)+" m"+(w>=0&&w>e[h.y]+3?" \u2191":""))}let y=this.guide(e);y!==this.state&&(o.hint.classList.toggle("radio",y.startsWith('<span class="cue">')),o.hint.innerHTML=y,this.state=y),o.hint.hidden=!y,o.stats.hidden=!this.profile,this.profile&&me(o.stats,`${s}  /  ${a} fps \u2022 ${n} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[h.x].toFixed(2)} y ${e[h.y].toFixed(2)} z ${e[h.z].toFixed(2)}  \u03B8 ${e[h.yaw].toFixed(2)} \u2022 ${c.k.count} shapes
vy ${e[h.vy].toFixed(1)} \u2022 phase ${e[h.mode]} \u2022 coyote ${e[h.coyote].toFixed(2)} \u2022 chain ${e[h.chain]} \u2022 cam ${(4.85+this.input.zoom).toFixed(2)} m
push ${this.input.gas.toFixed(2)} \u2022 turn ${this.input.turn.toFixed(2)} \u2022 jumps ${e[h.jump_count]} \u2022 held ${this.input.held.toString(16)}`)}};var an=()=>new URL("../",import.meta.url).href,E=(r,e,i="")=>`<button class="${i}" data-act="${r}">${e}</button>`;function Ae(r,e,i,t){return`<label class="pref">${r}<select data-select="${t}" aria-label="${r}">${e.map((a,s)=>`<option value="${s}" ${i===s?"selected":""}>${pe(a)}</option>`).join("")}</select></label>`}function Fe(r,e){return`<div class="head-row"><h2>${r}</h2><p>${e}</p></div>`}function Uo(r){let e=r.detail,i=s=>s.toFixed(1)+" m",t=[["Distance",i(e.distance)],["Top speed",Math.round(e.speed)+" km/h"],["Air time",e.air.toFixed(2)+" s"],["Jumps",e.jumps],["Landings",e.landings],["Bails",e.falls],["Grinding",i(e.grind)],["Manuals",i(e.manual)],["Wall rides",i(e.wall)],["Boost",i(e.boost)],["Air tricks",e.tricks],["Distinct moves",e.styles]],a=r.splits.map((s,n)=>{let o=r.previous[n],l=s-o,c=Number.isFinite(o)?(l<0?"\u2212":"+")+Math.abs(l).toFixed(2)+" s":"\u2014";return"<tr><td>"+Qe(n+1)+"</td><td>"+_e(s)+'</td><td class="'+(l<0?"gain":"")+'">'+c+"</td></tr>"}).join("");return'<details class="breakdown"><summary>Run breakdown'+(a?" & gate times":"")+"</summary><dl>"+t.map(([s,n])=>"<div><dt>"+s+"</dt><dd>"+n+"</dd></div>").join("")+"</dl>"+(a?"<table><thead><tr><th>Gate</th><th>Time</th><th>vs "+(r.opponent?"guest":r.pacer?te[r.pacer.skater].nick:"best")+"</th></tr></thead><tbody>"+a+"</tbody></table>":"")+"</details>"}function jo(r,e){return r.stations?`<details class="breakdown relay-stops"><summary>${e?e.filter(Boolean).length+" of "+r.stations.length+" signals":"Station guide"}   /   ${r.gates.length} gates</summary>
 <ol>${r.stations.map((t,a)=>{let s=e?.[a];return`<li><span>${s===void 0?"Gate "+t.end:s?"\u2605 Live":"Missed"}</span>
   <div><b>${pe(t.name)}</b><small>${te[t.host].nick}   /   ${B[t.zone].name}</small></div>
   <strong class="${s?"gain":""}">${Rr(t)}</strong></li>`}).join("")}</ol></details>`:""}function nn(r,e,i){let t=i?.opponent,a=e.data,s=te[t?.skater??r.speaker],n=a.records[r.id],o=!!i,l=i?.win,c=r.index<0,d=r.index===51&&l,u=r.kind===11,p=!t&&r.rival!==void 0,f=p?ai(r):0,g=l&&p&&i.elapsed<=f,v=p&&l?i.elapsed===f?"Dead heat":Math.abs(i.elapsed-f).toFixed(2)+" s "+(g?"ahead":"behind"):"",m=l?(g?"\u2605 ":"")+v+"   /   "+s.nick:"Crew race   /   "+s.nick,b="Match "+s.nick+"\u2019s "+_e(f)+" for a star. Finish within the event clock to set a record.",y=g?r.ending:"You got the line! Try the pink ghost again, or chase your own best in blue.",x=r.seconds*([1.55,1,.8][e.settings.difficulty]||1),w=Gr(r.zone,r.gates[0]?.[4])?.note??(r.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Ar[r.kind]),k=t&&l&&t.clip.duration===i.elapsed,T=p?m:t?(k?"Dead heat":l?"Ghost beaten":"Guest race")+"  /  "+s.nick:r.drill?"Stamped   /   "+a.stamps.length+" of 40":r.steps?o?"Lesson complete":s.nick+"   /   Crew lesson":o?l?d?"Festival live!":i.personal?"Personal best":u?"Line banked":"Delivered":"Try another line":r.stations?"Prism FM   /   Radio relay":c?"Local event":r.chapter===7?"Finale":"Chapter "+(r.chapter+1)+" / "+Jt[r.chapter][0];return`<article class="conversation" style="--d:${B[r.zone].color}">
  <div class="caller"><img src="${et(t?.skater??r.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${T}</span>
   <h2>${pe(r.title)}</h2>
   <p class="talk">${t?`Guest time   ${_e(t.clip.duration)}   /   ${k?"You crossed on the same tick.":l?"You finished "+(t.clip.duration-i.elapsed).toFixed(2)+" s ahead.":pe(i.why)+". Retry to follow the same ghost."}`:l?pe(p?y:r.ending):o?pe(i.why)+". "+pe(w):pe(r.line)}</p>
   ${o?`<div class="results">${[["Time",_e(i.elapsed)],["Score",Ge(i.score)],["Chain",String(i.chain)],["Rep","+"+i.rep]].map(([R,_])=>`<div>${R}<strong>${_}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${B[r.zone].name}  /  ${Ci[r.kind]}  /  ${u||r.steps?"No time limit":Ii(x)}</b>
   <strong>${$i(r)}</strong>${p?"<p>"+b+"</p>":r.line===w?"":"<p>"+w+"</p>"}</div>`}
   ${r.steps&&!o?Ae("Lesson speed",["Full","75%","50%"],e.settings.lessonSpeed,"set-lessonSpeed"):""}
   ${jo(r,i?.signals)}
   ${o?Uo(i):""}
   ${n?`<p class="pb">Best  \u2022  ${u?n.chain+" moves   /   ":""}${_e(n.time)}   /   ${Ge(n.score)} pts   /   ${r.stations?(n.signals??0)+" signals   /   ":""}${te[n.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${!t&&o&&l&&!c&&Se[e.stage]?E("next","Next call \u2192","main-action"):""}
   ${g?E("nextrace",Vi(r,e)?"Next race \u2192":"All crew races","main-action"):""}
   ${r.stations&&l&&!t?E("nextrelay",Ei(r)?"Next relay \u2192":"All relays","main-action"):""}
   ${o&&r.drill?E("trickbook","Trick book \u2192","main-action"):o&&r.steps?E("advance",zr(r)?"Next lesson \u2192":"All lessons","main-action"):""}
   ${E("start",t?"Retry ghost":p?"Race "+s.nick+" \u2197":o?"Retry":r.steps?"Start lesson \u2197":"Start ride \u2197",!l||c&&!r.steps&&!r.stations&&!g||t?"main-action":"soft")}
   ${!t&&n&&r.gates.length?E("ghost",p?"Race my ghost":"Race ghost"):""}
   ${t?E("tab-Routes","Ghost races"):n&&r.gates.length&&n.splits?.length?E("saveghost","Save best ghost"):""}
   ${p&&(!g||Vi(r,e))?E("races","Crew races"):""}
   ${r.stations&&!t&&(!l||Ei(r))?E("relays","Radio relays"):""}
   ${E("resume",o?"Free roam":"Back to city")}</div>
   <p class="race-info" role="status"></p>
  </div></article>`}function on(r){let e=(s,n,o)=>{let l=ye[s],c=kt.includes(s)?r.keys(s):l.label;return[n??l.title,c,Q(r.pad(s)),o??l.touch]},t=[["Push / brake",r.key("push")+" / "+r.key("brake"),Q(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance",r.key("left")+" / "+r.key("right"),Q(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",Q(11),"Swipe"],["Camera distance","Scroll",Q(8)+" + "+Q(11)+" \u2195","Pinch"],e("jump","Jump twice / kick off"),e("boost","Boost with Flow"),e("slide","Drift / slide"),e("manual","Manual"),["Quick 180",r.key("brake")+" + "+r.key("slide"),Q(10)+" \u2193 + "+Q(r.pad("slide")),"Stick \u2193 + Slide"],e("grind","Grind assist"),e("grab"),e("spin"),e("flip"),e("special"),e("reset","Retry / respawn","\u21BB"),e("remix","Paint / studio"),["Practice mark","P",Q(8)+" + "+Q(3),"Hold \u21BB"],e("map"),e("story","Story call"),e("gate","Drop a gate"),["Change track","[ / ]",Q(14)+Q(15),"Settings"],e("pause")].map(s=>`<tr>${s.map(n=>"<td>"+n+"</td>").join("")}</tr>`).join(""),a=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return Fe("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${t}</tbody></table>
 ${E("remap","Remap controls \u2197","remap-link")} ${E("lessons","Crew lessons \u2197","remap-link")}
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <p>For smaller steering taps, choose Fine control under Settings \u2192 Keyboard turns. Instant gives a key its full turn rate from the first tick. All three settings use the same trick directions.</p>
 <p>Press F8 on the street for continuous mouse steering. Hold left to skate, middle click to jump and hold right to look around. F8 releases the pointer. Escape pauses.</p>
 ${cn()}
 <h3>Touch</h3>${E("touchgrid","Touch layout \u2197","remap-link")}<p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Pinch with two fingers to zoom. Turn on Floating joystick to start from a lower corner and drag to steer. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${en(r)}
 ${E("sticks","Test sticks \u2197","remap-link")}
 <p>Use ${Q(r.pad("grind"))} for extra rail assist and ${Q(r.pad("reset"))} to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Practice marks</h3><p>Mark an approach in free roam, then use Reset to retry at the same speed. The Ride menu can move or clear your mark. Starting a job, recording a route or traveling clears it.</p>
 <h3>Trick book</h3>${E("trickbook","Watch & practice \u2197","remap-link")}<p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${a.map((s,n)=>`<tr><td>${s}</td>${[1,9,17,25].map(o=>"<td>"+lt[o+n]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((s,n)=>`<tr><td>${s}</td>${[0,1,2,3].map(o=>"<td>"+lt[43+n*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function ln(r){let e=r.data,i=qe.reduce((n,[o])=>n+St(o).filter((l,c)=>Bt(o,c)<=r.rep).length,0),t=[["Story calls",r.stage+" / 52"],["Side events",ct.filter(n=>e.records[n.id]).length+" / 105"],["Lessons",Ne.filter(n=>e.records[n.id]).length+" / 12"],["Trick stamps",e.stamps.length+" / 40"],["Chips",e.chips.length+" / 126"],["Secret pressings",r.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",i+" / "+Ha],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Ge(e.best)],["Points banked",Ge(e.total)]],a=[["Digging crates",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",r.stage>0,"Finish the first story call"],["Photo finish",ht.every(n=>ni(n,e.records[n.id]?.time)),"Match or beat all twelve crew race times"],["Class photo",Ne.every(n=>e.records[n.id]),"Finish all twelve crew lessons"],["Bay to bay",$e.every(n=>e.records[n.id]),"Finish all eight radio relays"],["No dead air",$e.every(n=>e.records[n.id]?.signals===n.stations.length),"Catch every signal on each relay"],["Full set",e.stamps.length===40,"Stamp all 40 tricks"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",r.lights.every(n=>n===7),"Light every wall"],["Selector",r.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],s=Object.keys(e.records).reverse().map(n=>{let o=e.records[n],l=Se.find(d=>d.id===n)||ct.find(d=>d.id===n)||$e.find(d=>d.id===n)||Ne.find(d=>d.id===n)||Qt.find(d=>d.id===n);return`<tr><td>${n.startsWith("endless-")?"\u221E "+B[+n.slice(8)].name+" \u2022 "+Ge(o.chain)+" moves":l?pe(l.title):"Custom line"}</td><td>${te[o.skater]?.nick||"Local"}</td><td>${_e(o.time)}</td><td>${Ge(o.score)}</td></tr>`}).join("");return Fe("Your record",r.rep+" rep   /   "+(r.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([n,o])=>`<div><span>${n}</span><b>${o}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${a.map(([n,o,l])=>`<div class="${o?"won":""}"><b>${o?"\u2605":"\u2606"} ${n}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${s?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${s}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function cn(){return typeof HTMLCanvasElement<"u"&&typeof HTMLCanvasElement.prototype.requestPointerLock=="function"&&matchMedia("(any-pointer:fine)").matches?E("mouselock","Ride with mouse steering   /   F8","remap-link"):""}var Hs=(r,e,i,t,a,s=1)=>`<label class="pref">${e}<span><input aria-label="${e}" type="range" min="${t}" max="${a}" step="${s}" value="${r[i]}" data-set="${i}"><b>${r[i]}</b></span></label>`;function hn(r,e,i){let t=r.settings,a=(l,c,d,u,p=1)=>Hs(t,l,c,d,u,p),s=(l,c)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[c]?"checked":""} data-set="${c}"></label>`,n=(l,c,d)=>Ae(l,d,Number(t[c]),"set-"+c),o=Re[e.index];return Fe("Settings",i+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${n("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${n("Rail assist","assist",["Manual only","Standard","Wide"])}
 ${s("Automatic balance","autoBalance")}
 ${s("Control hints","hints")}
 ${E("touchgrid","Touch layout \u2197","remap-link")}
 ${s("Touch controls","touch")}
 ${s("Touch auto-push","autoPush")}
 ${s("Floating joystick","floating")}
 ${s("Right-hand joystick","stickRight")}
 ${a("Touch size (%)","touchScale",85,115,5)}
 ${a("Touch opacity (%)","touchOpacity",35,100,5)}
 ${a("Steering response","steering",.4,1.6,.05)}
 ${n("Keyboard turns","keyCurve",["Progressive","Instant","Fine control"])}
 ${a("Camera sensitivity","sensitivity",.3,2.5,.1)}
 ${a("Steering dead zone (%)","deadzone",4,38)}
 ${a("Camera dead zone (%)","viewDeadzone",4,38)}
 ${s("Controller vibration","vibration")}
 ${s("Invert camera tilt","invert")}
 ${E("remap","Remap controls \u2197","remap-link")} ${E("sticks","Test sticks \u2197","remap-link")}
 ${cn()}
 <h3>Display</h3>
 ${n("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${Ae("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${E("reload","Save & reload")}</div>
 ${s("Edge smoothing (Medium and up)","smoothing")}
 ${n("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${a("Field of view","fov",52,92)}
 ${n("Sky","weather",["Live","Sun","Night","Rain"])}
 ${a("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${gi.map((l,c)=>`<label class="pref">${l}<input type="checkbox" data-fx="${c}" ${t.effects&1<<c?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${s("Reduce motion","reduced")}
 ${s("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${Ie("../art/"+o.art)}" alt=""><div><b>${o.title}</b><p>${o.genre}</p>
 <div class="row">${E("previous",Ue("back"))}${E("mute",Ue(e.muted?"mute":"sound"))}${E("skip",Ue("next"))}${E("auto","Auto DJ")}</div></div></div>
 ${a("Music","volume",0,100)}${a("Sound effects","fx",0,100)}
 ${Ae("Track",Re.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${E("fullscreen","Fullscreen")}${E("profiler","Telemetry")}${E("backup","Export save")}${E("restore","Import save")}${E("defaults","Defaults")}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Save ghost files separately in Routes.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${E("restoreCancel","Keep current save")}${E("restoreApply","Replace & reload")}</div></div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p>${Qa()}</div>
 </div>`}function dn(r){let e=t=>t.map(a=>{let s=kr(a),n=`<button data-act="key-${a}" aria-label="${s} keyboard">${r.key(a)}</button>`,o;if(a in Vt)o=Q(10)+" "+Vt[a].axis;else{let l=a,c=Q(r.pad(l));o=a==="map"||a==="remix"?c:`<button data-act="pad-${a}" aria-label="${s} controller">${c}</button>`}return`<div class="bind-row"><strong>${s}</strong>${n}<div>${o}</div></div>`}).join(""),i=(t,a)=>`<section><div class="bind-head"><h3>${t}</h3><span>Key</span><span>Xbox</span></div>${e(a)}</section>`;return Fe("Remap controls","Changes save on this device")+`
 <div class="bind-info"><p id="bind-status" role="status">Pick a key or an Xbox button, then press its replacement. Occupied slots swap.</p>
 <button data-act="cancelbind" hidden>Cancel</button></div>
 <div class="columns bind-grid">
 ${i("Skating",["push","brake","left","right","jump","boost","slide","manual"])}
 ${i("Style & city",["grab","spin","flip","special","grind","reset","remix","map"])}
 </div><p>Arrow keys, stick directions and menu shortcuts stay the same. Reserved buttons have no box.</p>
 <div class="row bind-actions">${E("bound","Done","main-action")}${E("unbind","Reset keys & pad")}${E("touchgrid","Touch layout \u2197")}</div>`}var Zr=class{constructor(e,i,t){this.box=e;this.input=i;this.save=t}box;input;save;pending;status(e){let i=this.box.querySelector("#bind-status");i&&(i.textContent=e)}cancel(e="Assignment canceled."){if(!this.pending)return;this.pending=void 0,this.input.captureKey=void 0,this.box.querySelector(".listening")?.classList.remove("listening");let i=this.box.querySelector("[data-act=cancelbind]");i&&(i.hidden=!0),this.status(e)}set(e){let i=this.pending;if(!i)return;let t=this.input.layout.assign(i.id,e);if(!t){this.status(i.kind==="key"?"Reserved key. Try another key or press Esc to cancel.":"Pick A, B, X, Y, a shoulder button, a trigger or a stick click. Menu cancels.");return}this.cancel(),this.save(t),this.status(kr(i.id)+" saved.")}action(e,i){if(this.cancel(),e==="unbind"){let a=this.input.layout.data.touch;this.save(a?{...wt(),touch:a}:wt()),this.status("Original keyboard and Xbox controls restored.")}if(e!=="key"&&e!=="pad")return;let t=kt.find(a=>a===i);t&&(this.pending={kind:e,id:t},this.box.querySelector('[data-act="'+e+"-"+t+'"]')?.classList.add("listening"),this.box.querySelector("[data-act=cancelbind]").hidden=!1,this.status(kr(t)+" \xB7 "+(e==="pad"?"Press an Xbox button. Menu cancels.":"Press a key. Esc cancels.")),this.input.captureKey=a=>{a==="Escape"?this.cancel():e==="key"&&this.set(a)})}poll(e){if(!this.pending)return!1;if(H(e.edge,9)||H(e.edge,8)||this.pending.kind==="key"&&H(e.edge,1))this.cancel();else if(this.pending.kind==="pad"){for(let i=0;i<16;i++)if(H(e.edge,i)){this.set(i);break}}return!0}};var Us=class{constructor(e){this.index=e}index;elapsed=0;count=0;peak=[0,0];origin;add(e,i,t){if(e!==this.index||e<0)return"disconnected";if(this.elapsed+=Math.max(0,Math.min(.1,t)),this.elapsed<.45)return;this.origin??=i.slice();for(let s=0;s<2;s++){let n=2*s,o=n+1,l=Math.hypot(i[n],i[o]);if(l>.35||Math.hypot(i[n]-this.origin[n],i[o]-this.origin[o])>.105)return"moved";this.peak[s]=Math.max(l,this.peak[s])}if(this.count++,this.count<10||this.elapsed<1.6)return;let a=s=>Math.max(6,Math.ceil(s*100-1e-5)+3);return[a(this.peak[0]),a(this.peak[1])]}get progress(){return Math.min(1,this.elapsed/1.6,this.count/10+.27)}};function un(r){let e=(i,t,a)=>`<article>
   <header>${Q(i?11:10)} ${t} <strong data-level>0%</strong></header>
   <div class="stick-readout">
    <div class="stick-disc" aria-hidden="true">
     <i class="stick-rest"></i><i class="stick-raw"></i><i class="stick-output"></i>
    </div>
    <div class="stick-numbers"><span>Input</span><b>0%</b><span>Output</span><b>0%</b>
     <div>${Q(i?7:6)}<i><span></span></i><b>0%</b></div>
    </div>
   </div>
   ${Hs(r,t+" dead zone (%)",a,4,38)}
  </article>`;return Fe("Test sticks","Move both sticks freely. Use the D-pad for menus.")+`
  <div class="stick-test">
   <div class="stick-pair">${e(0,"Steering","deadzone")}${e(1,"Camera","viewDeadzone")}</div>
   <div class="stick-options">
    ${Ae("Stick response",["Standard","Direct","Fine control"],r.response,"set-response")}
    <p data-curve></p>
   </div>
   <div class="rest-scan">
    <span class="rest-signal"></span>
    <p role="status"></p><progress hidden max="1" value="0" aria-label="Measuring neutral position"></progress>
   </div>
   <div class="row">
    ${E("measure","Measure rest","main-action")}
    <button class="main-action" data-act="accept" hidden>Apply</button>
    ${E("stocksticks","Reset sticks")} ${E("stickback","Back")}
   </div>
   <p class="stick-tip">The white ring shows the physical stick. The yellow dot shows the game input. Motion inside the turquoise circle is ignored.</p>
  </div>`}function Go(r){let e=f=>r.querySelector(f),i=e(".stick-raw"),t=e(".stick-output"),a=e(".stick-rest"),[s,n,o]=r.querySelectorAll(".stick-numbers b"),l=e(".stick-numbers div i span"),c=e("[data-level]"),d=(f,g)=>{f.textContent!==g&&(f.textContent=g)},u=(f,g,v)=>{let m=Math.max(1,Math.hypot(g,v)),b=+(50+49*g/m).toFixed(2)+"%",y=+(50+49*v/m).toFixed(2)+"%";f.style.left!==b&&(f.style.left=b),f.style.top!==y&&(f.style.top=y)},p=f=>Math.round(Math.min(1,f)*100)+"%";return(f,g,v,m,b,y)=>{u(i,f,g),u(t,v,m);let x=p(y);a.style.width!==x&&(a.style.width=x);let w=p(Math.hypot(v,m));d(s,p(Math.hypot(f,g))),d(n,w),d(c,"X "+Math.round(v*100)+"   Y "+Math.round(-m*100)),d(o,p(b)),l.style.width!==p(b)&&(l.style.width=p(b))}}var Kr=class{constructor(e,i,t,a){this.el=e;this.reader=i;this.settings=t;this.save=a;this.dials=Array.from(e.querySelectorAll("article"),Go),this.status=e.querySelector("[role=status]"),this.progress=e.querySelector("progress"),this.signal=e.querySelector(".rest-signal"),this.curve=e.querySelector("[data-curve]"),this.accept=e.querySelector("[data-act=accept]"),this.refresh()}el;reader;settings;save;dials;status;progress;signal;curve;accept;reading;pending;last=-2;message(e){this.status.textContent=e,this.progress.hidden=!this.reading,this.accept.hidden=!this.pending}clear(){this.reading=void 0,this.pending=void 0}apply(e){this.settings.deadzone=e[0],this.settings.viewDeadzone=e[1],this.save();for(let i of["deadzone","viewDeadzone"]){let t=this.el.querySelector("[data-set="+i+"]");t.value=String(this.settings[i]),t.nextElementSibling.textContent=t.value}this.el.querySelector("[data-select=set-response]").value=String(this.settings.response),this.clear()}action(e){if(e==="measure"){if(this.clear(),!this.reader.active){this.message("Connect a controller and press a button first.");return}this.reading=new Us(this.reader.value.id),this.progress.value=0,this.message("Let go of both sticks and keep them still\u2026")}e==="accept"&&this.pending&&this.reader.value.id===this.last&&(this.apply(this.pending),this.message("Dead zones saved. Move both sticks to test them."),this.el.querySelector("[data-act=measure]").focus()),e==="stocksticks"&&(this.settings.response=0,this.apply([15,15]),this.message("Standard response and both 15% dead zones restored."))}refresh(){let{raw:e,value:i}=this.reader;i.id!==this.last&&(this.clear(),this.last=i.id,this.signal.classList.toggle("on",i.id>=0),this.signal.textContent=i.id<0?"Waiting":"Pad "+(i.id+1),this.message(i.id<0?"Connect a controller and press a button.":"If either stick drifts, measure it at rest."));let a=["A gentle center and quick full turns.","A straight response from center to edge.","Smaller corrections near the center. Full reach at the edge."][this.settings.response];if(this.curve.textContent!==a&&(this.curve.textContent=a),this.dials[0](e[0],e[1],i.x,i.y,i.lt,this.settings.deadzone*.01),this.dials[1](e[2],e[3],i.rx,i.ry,i.rt,this.settings.viewDeadzone*.01),!this.reading)return;let s=this.reading.add(i.id,e,i.dt);if(this.progress.value=this.reading.progress,s!==void 0){if(this.reading=void 0,typeof s=="string"){this.message("Stick moved too far. Let go and try again.");return}this.pending=s,this.accept.textContent="Apply "+s[0]+"% / "+s[1]+"%",this.message("Suggested dead zones   /   Steering "+s[0]+"%   \u2022   Camera "+s[1]+"%"),document.activeElement===this.el.querySelector("[data-act=measure]")&&this.accept.focus()}}};function fn(r){let{courses:e,records:i}=r.player.data;return[...Bs.map(a=>({event:a})),...e.map(a=>({course:a,event:Xe(a)}))].filter(({event:a})=>i[a.id]?.splits?.length===a.gates.length)}var Xr=class{constructor(e){this.run=e}run;guest;get booked(){return this.run.player.data.courses.some(e=>Xe(e).id===this.guest?.event.id)}panel(){let e=fn(this.run),i=this.run.player.data,t=this.guest,a=t?`<div class="guest-card">
   <img src="${et(t.skater)}" alt="">
   <div><small>${te[t.skater].nick}  /  ${B[t.event.zone].name}</small>
    <strong>${pe(t.event.title)}</strong>
    <span>${_e(t.clip.duration)}  \u2022  ${t.event.gates.length} ${t.event.gates.length===1?"gate":"gates"}</span>
   </div></div><div class="row">
   ${E("challenge","Race ghost \u2197","main-action")}
   ${t.course&&!this.booked?E("keepcourse","Keep route"):""}${E("forget","Remove")}</div>`:"",s=e.map(({event:n})=>`<option value="${n.id}">${pe(n.title)}  /  ${_e(i.records[n.id].time)}</option>`).join("");return`<section class="exchange">
   <h3>Ghost races</h3>
   ${a}
   <p>Race a friend\u2019s line from a .acghost file. Guest times stay separate from your records.</p>
   <input hidden type="file" id="race-file" accept=".acghost,application/octet-stream">
   <div class="row">${E("loadghost",t?"Open another ghost":"Open ghost file")}${E("races","Crew races")}</div>
   ${e.length?`<label class="pref">My bests<select id="best-race" aria-label="Recorded route">${s}</select></label>
     ${E("saverace","Save ghost file")}`:"<p>Finish a route with gates to share your own ghost.</p>"}
   <p class="race-info" role="status"></p>
  </section>`}attach(e,i){let t=e.querySelector(".exchange");if(!t)return;let a=t.querySelector("#race-file"),s=t.querySelector(".race-info"),n=async o=>{if(o){s.textContent="Checking recording\u2026";try{if(o.size>Is)throw Error("Too large");let l=Wi(await o.arrayBuffer());if(!t.isConnected)return;if(l.event.index>this.run.player.stage){s.textContent="Unlock story call "+(l.event.index+1)+" before racing this ghost.";return}this.guest=l,i(),Be(e.querySelector("[data-act=challenge]"))}catch{s.textContent="Can\u2019t open that ghost. Select a complete .acghost file from this game."}}};a.onchange=()=>{let o=a.files?.[0];a.value="",n(o)},t.ondragover=o=>{o.preventDefault(),t.classList.add("drop")},t.ondragleave=()=>t.classList.remove("drop"),t.ondrop=o=>{o.preventDefault(),t.classList.remove("drop"),n(o.dataTransfer?.files[0])}}keep(e,i){let t=this.guest,a=this.run.player;if(!t?.course||this.booked)return;let s=a.data;if(s.courses.length>=16){e.querySelector(".race-info").textContent="Your route book is full. Remove a line to keep this one.";return}s.courses.push(t.course),a.save(),i(),Be(e.querySelector("[data-act=challenge]"))}async download(e,i){let t=i??e.querySelector("#best-race")?.value,a=fn(this.run).find(n=>n.event.id===t),s=e.querySelector(".race-info");s.textContent="Finding the recording\u2026";try{if(!a)throw Error("No route");let{event:n,course:o}=a,l=this.run.player.data.records[n.id],c=await this.run.ghost.best(n.id,l);if(!s.isConnected)return;if(!c)throw Error("Missing recording");let d=Va(n,l,c,o),u=document.createElement("a"),p=URL.createObjectURL(new Blob([d],{type:"application/octet-stream"}));u.href=p,u.download="prism-"+n.id+".acghost",document.body.append(u),u.click(),u.remove(),window.setTimeout(()=>URL.revokeObjectURL(p),5e3),s.textContent="Ghost ready   /   "+u.download}catch{s.textContent="No full recording for that best on this device. Set a new best to record it."}}};var Qr=class{constructor(e){this.k=e;this.rider=e.reserve(2048),this.floor=e.reserve(64)}k;poses=[];rider;floor;frame=Float32Array.from(ve);base=0;row=0;width=0;last=0;fraction=0;playing=!0;rate=.5;apex=0;load(e){let i=this.k,{gas:t,turn:a,bit:s,row:n}=bt(e);this.row=n,this.width=n===8?3.02:n===9?3.48:e<=16?3.58:4.31;let o=new Float32Array(i.e.memory.buffer,this.rider,ve.length),l=new Float32Array(i.e.memory.buffer,this.floor,16);o.set(ve);for(let d of[h.lift,h.push,h.glide,h.steer,h.style,h.surefoot,h.tolerance])o[d]=i.rider[d];l.set([1,0,-1,0,120,2,120,0,1,1.28,2,0,2,7,120,0]),o[h.speed]=12,n===8&&(o[h.mode]=2,o[h.y]=.71,o[h.rail_y]=.647,o[h.rail_length]=90,o[h.rail_tz]=-1),n===9&&(o[h.mode]=3,o[h.nx]=-1,o[h.y]=2.7),this.base=o[h.y],this.poses.length=0;let c=18;for(let d=0;d<(n<8?137:99);d++){let u=d===c;i.e.ac_step(this.rider,this.floor,n===9?2:1,u?t:0,u?a:0,u?s:0,u?s:0,0);let p=new Float32Array(i.e.memory.buffer,this.rider,ve.length);u&&(this.apex=c+Math.round(p[h.pose_time]*60)),this.poses.push(p.slice())}this.seek(this.playing?0:this.apex/(this.poses.length-1))}seek(e){this.fraction=Math.min(1,Math.max(0,e)),this.last=0}advance(e){let i=this.last?Math.max(0,Math.min(.1,(e-this.last)/1e3)):0;this.last=e,this.playing&&(this.fraction=(this.fraction+i*this.rate*120/this.poses.length)%1)}get sample(){return this.poses[Math.round(this.fraction*(this.poses.length-1))]}draw(e,i,t,a){let s=this.k,n=this.frame;n.set(this.sample);let o=this.row===9,l=this.row===8,c=n[h.y]-this.base,d=Math.cos(t),u=Math.sin(t);n[h.yaw]+=t,n[h.travel]+=t,n[h.x]=0,n[h.y]=c*.12,n[h.z]=0,o&&(n[h.nx]=-d,n[h.nz]=-u,n[h.x]=d*.56,n[h.z]=u*.56);let p=n[h.y]-c-(l?.71:o?2.7:0),f=16768512,g=742877,v=1315639;e.part(0,0,p-.13,0,10,.25,10,f),e.part(0,0,1,-3.35,18,13,.1,g,12),e.part(21,-.06,1.19,-2.94,3.65,3.65,.08,1828046,12,0,0,.32);let m=n[h.distance]%1.4,b=(w,k,T,R,_,$,M)=>{e.part(0,n[h.x]+d*w-u*T,k,n[h.z]+u*w+d*T,R,_,$,M,0,-t)};if(l){b(0,-.067,0,.151,.14,6,v),b(0,-.066,0,.163,.069,6,16717418);for(let w=-3;w<=2;w++)Math.abs(w*1.4+m)<2.94&&b(0,-.41,w*1.4+m,.117,.61,.105,v)}else if(o){let w=u>.17?-.07:.58;b(.367,w-.67,0,.14,1.34,5.5,v),b(.359,w-.155,0,.166,.219,5.5,16717679);for(let k=-2;k<=2;k++)Math.abs(k*1.4+m)<2.68&&b(.36,w-.157,k*1.4+m,.179,.223,.12,f)}else{e.part(7,0,p+.01,0,1.6,.4,1.6,v);for(let w of[-1,1])for(let k=-3;k<=2;k++)b(w*.82,p+.01,k*1.4+m,.052,.018,.57,v)}e.add(s.figure(n));let y=Math.max(o?3.92:l?3.56:3.89,this.width/i),x=s.frame(0,(o?.758:l?.932:1.106)+Math.sin(a)*y,Math.cos(a)*y,0,a,i,.741,4);return x[40]=x[41]=x[42]=0,x}};var Jr=class{constructor(e){this.hud=e;this.reel=new Qr(e.hints.run.k)}hud;reel;id=1;slider;play;cue;get activity(){return Qt.find(e=>e.drill===this.id)}set(e,i=!1){i&&(this.reel.playing=!this.hud.hints.run.player.settings.reduced),this.id=e,this.reel.load(e)}page(){let e=this.hud.hints.run,i=e.player,t=i.data.stamps,{id:a,group:s,row:n,name:o}=bt(this.id),l=this.reel.rate,c=xs.map((u,p)=>`<button data-act="move-${ws(p,n)}" aria-pressed="${s===p}">${ye[u].title}</button>`).join(""),d=ks.map((u,p)=>{let f=ws(s,p),g=t.includes(f),v=bt(f).name;return`<button data-act="pick-${f}" aria-pressed="${n===p}" aria-label="${v}, ${Ma[p]}${g?", stamped":""}">
    <span class="${p>=8||p===7?"contact":"axis"}">${u}</span>${v}<i>${g?"\u2713":""}</i></button>`}).join("");return`<div class="trick-page">
   <div class="reel-stage">
    <div id="model" role="group" tabindex="0" aria-label="3D trick preview. Drag or use arrow keys to turn."></div>
    <div class="reel-controls">
     ${E("playback",this.reel.playing?"Pause":"Play")}
     <input type="range" min="0" max="1000" value="${Math.round(this.reel.fraction*1e3)}" step="5" aria-label="Move timeline" id="reel-track">
     ${E("rate",l+"\xD7")}
    </div>
   </div>
   <div class="trick-list">
    <div class="trick-counter"><span>Trick book</span><b>${t.length} / 40 stamped</b></div>
    <div class="families">${c}</div>
    <div class="variations">${d}</div>
    <div class="trick-detail">
     <h2>${o}</h2><div id="move-cue"></div>
     <p>${n>=8?n===8?"Tap during a grind. Hold the rail through the pose.":"Tap during a wall ride. Stay on through the pose.":"Tap on the ground or in the air. Land on both skates."}${n===7?" Either lower diagonal works.":""}</p>
    </div>
    <div class="drill-bar">${Ae("Practice speed",["Full","75%","50%"],i.settings.lessonSpeed,"set-lessonSpeed")}
     ${E("try",e.event||this.hud.hints.tracing?"Switch to practice \u2197":"Practice \u2197","main-action")}${E("return","Back")}</div>
   </div>
  </div>`}attach(e){this.slider=e.querySelector("#reel-track"),this.play=e.querySelector("[data-act=playback]"),this.cue=e.querySelector("#move-cue"),this.slider.oninput=()=>{this.reel.seek(Number(this.slider.value)/1e3),this.toggle(!1)},this.prompt()}detach(){this.slider=this.play=this.cue=void 0}prompt(){if(!this.cue)return;let e=this.hud.input,{row:i}=bt(this.id);this.cue.innerHTML=(i===8?"Rail + ":i===9?"Wall + ":"")+Lr(this.id,e.device,e.layout)}toggle(e=!this.reel.playing){this.reel.playing=e,this.play&&(this.play.textContent=e?"Pause":"Play")}speed(){let e=this.reel;return e.rate=e.rate===1?.25:e.rate===.5?1:.5,e.rate+"\xD7"}render(e,i,t,a,s){return this.reel.advance(t),this.reel.playing&&this.slider&&(this.slider.value=String(Math.round(this.reel.fraction*1e3))),this.reel.draw(e,i,a,s)}};function pn(r,e){let i=r.hints.run,t=i.player,a=i.event,s=t.stage,n=Se[s],o=a||n||ct[e*15],l=r.hints.practice,c=B[e];return Fe("On hold",c.name+"   /   "+c.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${c.color}"><img src="${et(t.active)}" alt=""><b>${te[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${a?"In progress":n?"Next story call   /   "+Qe(s+1):"Afterparty  /  Local event"}</span>
  <h2>${pe(o.title)}</h2><p>${B[o.zone].name}   \u2022   ${$i(o)}</p>
  <div class="row">${E("resume","Resume \u2197","main-action")}${a?E("restart","Retry")+E("quit","Leave event"):E(n?"next":"local","View call")}${!a&&!r.hints.tracing?E("endless","Endless Flow"):""}</div>
  ${a?.steps?Ae("Lesson speed",["Full","75%","50%"],t.settings.lessonSpeed,"set-lessonSpeed"):""}
  <div class="ride-tip"><h3>${i.guide?"Suggested approach":"Locals say"}</h3><p>${i.guide?.note??c.guide}</p></div>
  ${!a&&!r.hints.tracing?'<div class="row practice">'+E("lessons","Crew lessons")+E("trickbook","Trick book")+E("mark",l?"Move practice mark":"Set practice mark")+(l?E("reset","Retry line")+E("unmark","Clear mark"):"")+"</div>":""}
  <div class="row">${E("help","Controls")}${l?"":E("reset","Respawn")}${E("photo","Photo mode")}${E("fullscreen","Fullscreen")}<a class="btn" href="${an()}">Exit to site \u2197</a></div>
  </div></div>`}function mn(r,e){let i=B[e],t=r.hints.run.player,a=t.lights[e];return Fe(i.name,i.local+"   /   "+i.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(s=>s<0?"<div></div>":`<button style="--d:${B[s].color}" data-act="zone-${s}" aria-pressed="${s===e}">${B[s].name}</button>`).join("")}</div>
  <p>${i.bio}</p><p class="map-progress">${t.data.chips.filter(s=>Math.floor(s/18)===e).length}/18 chips   \u2022   ${ct.filter(s=>s.zone===e&&t.data.records[s.id]).length}/15 local events</p>
  <div class="row">${E("warp",r.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?E("pier","Breakwater \u2197"):""}${E("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${Fi[e].map((s,n)=>E("pin-"+n,(a&1<<n?"\u2605 ":"")+["Street","West","East"][n]+(s[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function gn(r,e,i,t){let a=t==="side",s=t==="lessons",n=t==="relays",o=t==="races",l=o?ht:n?$e:s?Ne:a?ct.filter(d=>d.zone===e):Se.filter(d=>d.chapter===i),c=o?ht.filter(d=>ni(d,r.data.records[d.id]?.time)).length+" / "+ht.length+" crew times matched or beaten   \u2022   7 sprints, 5 circuits":n?$e.filter(d=>r.data.records[d.id]).length+" / "+$e.length+" relays   \u2022   "+$e.reduce((d,u)=>d+(r.data.records[u.id]?.signals??0),0)+" / "+$e.reduce((d,u)=>d+u.stations.length,0)+" signals":s?Ne.filter(d=>r.data.records[d.id]).length+" / 12 lessons   \u2022   Any rider, any order":Qe(r.stage)+" / 52 story calls   \u2022   "+ct.filter(d=>r.data.records[d.id]).length+" / 105 local events";return Fe(o?"Crew races":n?"Prism FM":s?"Crew lessons":"Dispatch",c)+`<div class="row shelf">${E("story","Story",t==="story"?"on":"")}${E("side","Local events",a?"on":"")}${E("lessons","Lessons",s?"on":"")}${E("relays","Radio relays",n?"on":"")}${E("races","Crew races",o?"on":"")}
 ${n||o?"":s?Ae("Lesson speed",["Full","75%","50%"],r.settings.lessonSpeed,"set-lessonSpeed"):a?Ae("District",B.map(d=>d.name),e,"events"):Ae("Chapter",[...Jt.map(([d],u)=>u+1+"   "+d),"8   The festival"],i,"chapter")}</div>
 <div class="jobs">${l.map(d=>{let u=r.data.records[d.id];if(o){let p=te[d.rival].nick;return`<button data-act="job-${d.id}">
   <img src="${et(d.rival)}" alt=""><span><small>${d.kind===5?"Sprint":"Circuit"}   /   ${B[d.zone].name}</small><strong>Vs ${p}</strong></span>
   <span class="description">${pe(d.title)}   /   ${d.gates.length} gates</span>
   <b>${ni(d,u?.time)?"\u2605 ":""}${_e(ai(d))}${u?"<br>You "+_e(u.time):""}</b></button>`}return`<button data-act="job-${d.id}" ${!a&&d.index>r.stage?"disabled":""}>
   <img src="${et(d.speaker)}" alt=""><span><small>${d.rival!==void 0?"Vs "+te[d.rival].nick:s?te[d.speaker].nick:Ci[d.kind]}   /   ${B[d.zone].name}</small><strong>${pe(d.title)}</strong></span>
   <span class="description">${$i(d)}</span><b>${u?"\u2605 "+_e(u.time)+(d.stations?"<br>"+(u.signals??0)+"/"+d.stations.length+" signals":""):!a&&d.index>r.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function bn(r,e,i){let t=r.active,a=te[t],s=qe[e][0],n=r.data.outfits[t]?.[s],o=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Ue("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,c)=>`<button data-act="focus-${c}" aria-pressed="${c===i}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Ue("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${a.name}</h2><span>${a.role}   /   ${r.rep} rep</span></div>
   <p>\u201C${a.line}\u201D</p>
   <div class="faces">${te.map((l,c)=>`<button data-act="skater-${c}" aria-pressed="${t===c}" aria-label="${l.name}" title="${l.name}"><img src="${et(c)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${a.stats.map((l,c)=>`<div>${o[c]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${Ae("Customize",qe.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${St(s).map((l,c)=>{let d=Es(s,c),u=Bt(s,c);return`<button title="${l}${u>r.rep?" \u2022 "+u+" rep":""}" aria-label="${l}" data-act="wear-${c}" aria-pressed="${c===n}" ${u>r.rep?"disabled":""} style="${d?"background:"+Ui(d):""}">${d?"":l}${u>r.rep?"<span>"+u+"</span>":""}</button>`}).join("")}</div>
   <p>${n===void 0?"Original":St(s)[n]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${E("resume","Skate \u2197","main-action")}${E("factory","Original fit")}${E("patch","My print")}${E("trickbook","Trick book")}</div>
  </div></div>`}function vn(r,e){let i=r.hints,t=i.run.player,a=i.tracing&&i.draft.length;return Fe("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${a?"Editing line   /   "+Math.max(0,i.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${yr("gate",r.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${a?E("resume","Keep marking \u2197","main-action")+E("remove","Undo gate")+E("cancel","Discard"):E("record",i.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${a?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${t.data.courses.length+1}"></label>
 ${Ae("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${E("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${E("import","Load route")}${E("copy","Copy code")}</div><output role="status"></output></div>
 <div>${a?"":e}<h3>My lines</h3>${t.data.courses.map((s,n)=>{let o=Xe(s);return`<div class="saved-line"><strong>${pe(s.name)}</strong><span>${Ci[s.kind]} \u2022 ${o.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${E("run-"+n,"Ride")}${E("code-"+n,"Share")}${E("delete-"+n,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var Zi=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],es=class{constructor(e,i){this.hud=e;this.host=i;this.exchange=new Xr(e.hints.run),this.book=new Jr(e),this.box=e.dialog,this.player=e.hints.run.player,this.capture=new Zr(this.box,e.input,t=>{this.player.data.layout=t,this.host.set(),this.show("Controls",!0)}),ya(this.box),this.box.onclick=t=>{let a=t.target.closest("[data-act]");if(a){this.act(a.dataset.act,a);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let a=t.target;a.dataset.select&&this.select(a.dataset.select,+a.value)},this.box.oninput=t=>{let a=t.target;if(a.dataset.fx!==void 0){let n=1<<Number(a.dataset.fx),o=this.player.settings;o.effects=a.checked?o.effects|n:o.effects&~n,this.host.set()}let s=a.dataset.set;if(s){let n=a.type==="checkbox"?a.checked:+a.value;Object.assign(this.player.settings,{[s]:n}),a.nextElementSibling&&(a.nextElementSibling.textContent=String(n)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;category="story";slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;book;exchange;previous="Ride";board=new Er;capture;sticks;grid;back="Settings";incoming;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get hasModel(){return this.open&&(this.tab==="Crew"||this.tab==="Tricks")}close(){this.busy||(this.capture.cancel(),this.board.close(),this.mapPin=this.painting=void 0,this.book.detach(),this.sticks=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.hasModel){let i=this.box.querySelector("#model")?.getBoundingClientRect();if(i&&i.width&&i.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),a=Math.max(0,t.top-i.top),s=i.height-Math.max(0,i.bottom-t.bottom);e.style.cssText=`top:${i.top}px;left:${i.left}px;width:${i.width}px;height:${i.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${a}px,100% ${a}px,96% ${Math.max(a,s)}px,0% ${Math.max(a,s)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,i=!1){if(this.busy)return;this.capture.cancel(),this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.category=e==="Call"&&this.event?.rival!==void 0?"races":e==="Call"&&this.event?.stations?"relays":e==="Call"&&this.event?.steps?"lessons":"story",this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),i||(this.confirmation="");let t=this.box.querySelector(".menu-body"),a=t&&i?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.incoming=void 0,this.sticks=void 0,this.grid=void 0,e!=="Tricks"&&this.book.detach(),this.tab=e,this.mapPin=this.painting=void 0;let s=i&&this.box.querySelector(".menu-body")?.scrollTop||0,n=this.player,o="";switch(e){case"Ride":o=pn(this.hud,this.playerZone);break;case"Map":o=mn(this.hud,this.zone);break;case"Jobs":o=gn(n,this.zone,this.chapter,this.category);break;case"Tricks":o=this.book.page();break;case"Crew":o=bn(n,this.slot,this.zoom);break;case"Studio":o=Fe("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+B[this.playerZone].name:"Sketchbook   /   "+n.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":o=vn(this.hud,this.exchange.panel());break;case"Records":o=ln(n);break;case"Settings":o=hn(n,this.hud.radio,this.host.renderer());break;case"Help":o=on(this.hud.input.layout);break;case"Touch":o=Xa();break;case"Sticks":o=un(n.settings);break;case"Controls":o=dn(this.hud.input.layout);break;case"Call":o=nn(this.event,n,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${Ie("../art/ac.webp")}">
   <nav aria-label="Game menu">${Zi.map(d=>`<button data-act="tab-${d}" aria-pressed="${d===(e==="Controls"||e==="Sticks"||e==="Touch"?this.back:e==="Tricks"?this.previous:e)}">${d}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Ue("close")}</button>
  </div><div class="menu-body" data-page="${e}">${o}</div><footer class="pad-guide"></footer></div>`;let l=d=>this.box.querySelector(d);if(e==="Controls"&&l(".menu-body").before(l(".bind-info")),l(".menu-body").scrollTop=s,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Routes"&&this.exchange.attach(this.box,()=>this.show("Routes",!0)),e==="Map"&&this.map(),e==="Settings"&&Ja(this.box),e==="Touch"&&(this.grid=new Vr(l(".thumb-page"),this.hud.input.layout.touch,d=>{n.data.layout={...n.data.layout,touch:d},this.host.set()})),e==="Sticks"&&(this.sticks=new Kr(l(".stick-test"),this.hud.input.reader,n.settings,this.host.set)),e==="Tricks"&&this.book.attach(this.box),this.hasModel){let d=l("#model"),u,p=0,f=0;d.onpointerdown=g=>{u!==void 0||g.button!==0||(u=g.pointerId,d.setPointerCapture(u),p=g.clientX,f=g.clientY)},d.onpointermove=g=>{u===g.pointerId&&(this.angle-=(g.clientX-p)*Math.PI*1.8/d.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(g.clientY-f)*.006)),p=g.clientX,f=g.clientY)},d.onlostpointercapture=()=>{u=void 0},d.onkeydown=g=>{g.code.startsWith("Arrow")&&(g.preventDefault(),g.stopPropagation(),g.code==="ArrowLeft"&&(this.angle-=.17),g.code==="ArrowRight"&&(this.angle+=.17),g.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),g.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let d=this.markers.near,u=n.data.murals[d]||n.data.designs.at(-1)||Fr(this.playerZone);this.painting=Ia(l("#ink-panel"),u,n.data.designs,d,p=>{this.host.print(p,d),this.close()})}this.mode(this.hud.input.device),this.canvas();let c=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(i&&a>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let d=l(".menu-body").querySelectorAll("button,input,select,textarea")[a];d&&!d.matches(":disabled")&&d.focus({preventScroll:!0})}else e==="Controls"?i||Be(l(this.hud.input.gamepad?"[data-act=pad-jump]":"[data-act=key-push]")):this.hud.input.gamepad?Di(l(".menu-body")):i||c?.focus({preventScroll:!0});i&&e==="Tricks"&&this.hud.input.device==="touch"&&this.box.querySelector("#model").getBoundingClientRect().bottom<105&&(l(".menu-body").scrollTop=0),i&&e==="Controls"&&(l(".menu-body").scrollTop=s)}mode(e){if(this.box.dataset.device=e,this.book.prompt(),!this.open)return;let i=this.box.querySelector("[data-pen-help]");i&&(i.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),a=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&a){let s=this.tab==="Sticks"?ne(12,"Navigate")+ne(2,"Measure"):this.tab==="Studio"?ne(11,"Aim")+ne(7,"Draw")+ne(2,"Undo")+ne(3,"Save"):this.tab==="Tricks"?ne(11,"Rotate")+ne(3,"Play")+ne(2,"Practice"):this.tab==="Crew"?ne(11,"Rotate")+ne(3,"Zoom"):this.tab==="Map"?ne(11,"Aim")+ne(2,"Pin"):ne(11,"Scroll");t.innerHTML=ne(4,"")+ne(5,"Tabs")+s+ne(0,"Select")+ne(1,"Back"),a.contains(document.activeElement)||(this.tab==="Controls"?Be(a.querySelector("[data-act=pad-jump]")):Di(a))}}navigate(e){if(this.busy||!this.open||this.capture.poll(e)||this.board.navigate(e))return;if(H(e.edge,9)||H(e.edge,1)){this.tab==="Tricks"&&H(e.edge,1)?this.show(this.previous):this.tab==="Call"&&this.result?.opponent&&H(e.edge,1)?this.show("Routes"):this.tab==="Call"&&this.event?.drill&&H(e.edge,1)?this.act("trickbook"):(this.tab==="Controls"||this.tab==="Sticks"||this.tab==="Touch")&&H(e.edge,1)?this.show(this.back):this.tab==="Call"&&H(e.edge,1)?this.show("Jobs"):this.close();return}if(H(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(H(e.edge,4)||H(e.edge,5)){let a=H(e.edge,4)?-1:1,s=this.tab==="Call"?"Jobs":this.tab==="Controls"||this.tab==="Sticks"||this.tab==="Touch"?this.back:this.tab==="Tricks"?this.previous:this.tab;this.show(Zi[(Zi.indexOf(s)+Zi.length+a)%Zi.length]);return}let i=this.box.querySelector(".menu-body");if(this.sticks){H(e.edge,2)&&this.sticks.action("measure");let a=H(e.bits,14)||H(e.bits,15)?e.dx:0,s=H(e.bits,12)||H(e.bits,13)?e.dy:0;ii(i,{...e,dx:a,dy:s});return}if(this.tab==="Help"&&tn(i,e),this.hasModel)if(this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),this.tab==="Tricks"){if(H(e.edge,3)&&this.book.toggle(),H(e.edge,2)){this.act("try");return}}else H(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[a,s]=this.mapPin.move(e.rx,e.ry,e.dt);if(H(e.edge,2)){let n=B[this.zone];this.markers.setPin(n.x+(a-.5)*288,-1,n.z+(s-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else Ca(i,e.ry,e.dt);let t=document.activeElement;if(H(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}ii(i,e)}map(){let e=this.box.querySelector("canvas"),i=B[this.zone],t=this.zone,a=this.hud.atlas;this.mapPin=Pr(e),e.onclick=s=>{let n=e.getBoundingClientRect();this.markers.setPin(i.x+((s.clientX-n.x)/n.width-.5)*288,-1,i.z+((s.clientY-n.y)/n.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",a.city.load(t).then(()=>{e.isConnected&&(a.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,i){this.event=e,this.result=i,this.show("Call")}next(){let e=Se[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,i){let t=this.player.settings;if(e==="chapter"&&(this.chapter=i,this.show("Jobs")),e==="events"&&(this.zone=i,this.show("Jobs")),e==="slot"){this.slot=i;let a=qe[i][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(a)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(a)?2:["boots","wheels"].includes(a)?3:0,this.angle=["graphic","bag"].includes(a)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(i),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=i!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][i],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:i}),this.host.set())}async act(e,i){if(this.busy)return;let t=this.hud,a=this.markers,s=this.player,n=s.data,o=this.run,l=t.radio,[c,d]=e.split("-"),u=+d,p=f=>this.box.querySelector(f);if(c==="tab"){this.show(d);return}if(c==="saveghost"||c==="saverace"){await this.exchange.download(this.box,c==="saveghost"?this.event?.id:void 0);return}if(this.tab==="Routes"){if(c==="loadghost"){p("#race-file").click();return}if(c==="forget"){this.exchange.guest=void 0,this.show("Routes"),Be(p("[data-act=loadghost]"));return}if(c==="keepcourse"){this.exchange.keep(this.box,()=>this.show("Routes",!0));return}let f=this.exchange.guest;if(c==="challenge"&&f){this.host.go(f.event.zone,f.event,f);return}}if(c==="trickbook"){this.previous=this.tab==="Help"||this.tab==="Crew"?this.tab:"Ride";let f=this.tab==="Call"?this.event?.drill:void 0;this.book.set(f||this.book.id,!0),this.angle=this.book.id>=47?3.92:2.55,this.elevation=.094,this.show("Tricks");return}if(this.tab==="Tricks"){if(c==="return"){this.show(this.previous);return}if(c==="playback"){this.book.toggle();return}if(c==="rate"){p("[data-act=rate]").textContent=this.book.speed();return}if(c==="move"||c==="pick"){u>=47&&this.book.id<47&&(this.angle=3.92),u<47&&this.book.id>=47&&(this.angle=2.55),this.book.set(u),this.show("Tricks",!0);return}if(c==="try"){let f=this.book.activity;this.host.go(f.zone,f);return}}if(c==="touchgrid"){this.tab!=="Controls"&&(this.back=this.tab==="Help"?"Help":"Settings"),this.show("Touch");return}if(c==="touchback"){this.show(this.back);return}if(this.grid&&["cell","stockorder","undoorder"].includes(c)){this.grid.act(c,u);return}if(c==="remap"||c==="sticks"){this.back=this.tab==="Help"?"Help":"Settings",this.show(c==="sticks"?"Sticks":"Controls");return}if(c==="stickback"){this.show(this.back);return}if(this.sticks&&["measure","accept","stocksticks"].includes(c)){this.sticks.action(c);return}if(this.tab==="Controls"){if(c==="bound"){this.show(this.back);return}this.capture.action(c,d)}if(c==="job"){let f=It.find(g=>g.id===e.slice(4));f&&(f.index<0||f.index<=s.stage)&&this.call(f);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(c)){let f=n.courses[u],g=p("output"),v=p("textarea");if(c==="record"){a.tracing=!0,a.draft=[],a.practice=void 0,o.event=void 0,o.opponent=void 0,o.pacer=void 0,a.add(o.k.rider),this.close();return}if(c==="run"){this.call(Xe(f));return}if(c==="code"){v.value=Cr("line",f),v.select(),g.textContent="Share this code to send your route.";return}if(c==="copy"){if(!v.value){g.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),g.textContent="Route code copied."}catch{g.textContent="Use Copy on the selected code."}return}if(c==="remove"&&a.draft.length>1&&a.draft.pop(),c==="cancel"&&(a.tracing=!1,a.draft=[]),c==="delete"){if(this.confirmation!==e){this.confirmation=e,i.textContent="Confirm removal";return}n.courses.splice(u,1),this.confirmation=""}if(c==="import"||c==="store"){if(n.courses.length>=16){g.textContent="Your book is full. Save a code, then remove one line.";return}let m;if(c==="import")try{m=$r("line",v.value)}catch{}else{if(a.draft.length<2){g.textContent="Drop one checkpoint after your starting point.";return}let y=x=>p(x).value;m={name:y("#route-name").trim(),points:a.draft,seconds:+y("#limit"),target:+y("#points"),kind:[0,1,2,5][+y("[data-select=kind]")]}}if(!ti(m)){g.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let b={name:m.name,points:m.points,seconds:m.seconds,target:m.target,kind:m.kind};n.courses.push(b),c==="store"&&(a.tracing=!1,a.draft=[])}s.save(),this.show("Routes",!0);return}switch(c){case"resume":this.close();break;case"reset":case"restart":this.host.restart();break;case"mark":this.close(),a.remember();break;case"unmark":a.practice=void 0,this.show("Ride",!0);break;case"quit":o.event=void 0,o.opponent=void 0,o.pacer=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"endless":{let f=o.k.rider,g=this.playerZone,v=f[h.y]<-1.5?Ss(g):Ss(g,[f[h.x],f[h.y],f[h.z]],f[h.yaw]);this.call(v);break}case"local":this.category="side",this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,this.result?.opponent??c==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=u,this.show("Map",!0);break;case"story":case"side":case"races":case"relays":case"lessons":this.category=c,this.show("Jobs");break;case"nextrace":{let f=this.event&&Vi(this.event,s);f?this.call(f):(this.category="races",this.show("Jobs"));break}case"nextrelay":{let f=this.event&&Ei(this.event);f?this.call(f):(this.category="relays",this.show("Jobs"));break}case"advance":{let f=this.event&&zr(this.event);f?this.call(f):(this.category="lessons",this.show("Jobs"));break}case"pin":a.pin=Fi[this.zone][u],this.close(),t.notice("Remix wall pinned  /  "+B[this.zone].name);break;case"focus":{this.zoom=u,this.elevation=u===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((f,g)=>f.setAttribute("aria-pressed",String(u===g)));break}case"left":case"right":this.angle+=c==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{c==="skater"&&(n.skater=u,this.angle=2.85);let f=n.outfits[s.active]??={};if(c==="factory"&&(n.outfits[s.active]={}),c==="patch"){if(!n.designs.length){this.show("Studio");return}f.graphic=15,this.angle=.21,this.zoom=2}if(c==="wear"){let g=qe[this.slot][0];if(Bt(g,u)>s.rep)return;f[g]===u?delete f[g]:f[g]=u,(g==="graphic"||g==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!o.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(c==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"mouselock":this.close(),t.input.toggleMouse();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,p("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let f=document.createElement("a");f.href=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),f.download="prism-bay-save.json",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),2e3);break}case"restore":{let f=p("#save-file"),g=p("#setting-note"),v=p("#save-check");this.incoming=void 0,v.hidden=!0,f.value="",f.onchange=async()=>{let m=f.files?.[0];if(m)try{if(m.size>6*1024*1024)throw Error();let b=Ir(await m.text(),!0);if(!f.isConnected||m!==f.files?.[0])return;this.incoming=b;let y=Se.filter(x=>b.records[x.id]).length;p("#save-info").textContent=y+" story calls, "+b.chips.length+" chips and "+Object.keys(b.murals).length+" murals. Export the current save first if you want to keep it.",g.textContent="",v.hidden=!1,Be(v.querySelector("button"))}catch{g.textContent="That file is incomplete or incompatible. Your current save is unchanged."}},f.click();break}case"restoreCancel":{this.incoming=void 0,p("#save-check").hidden=!0,Be(p("[data-act=restore]"));break}case"restoreApply":{if(!this.incoming)break;try{s.restore(this.incoming)}catch{p("#setting-note").textContent="Could not store this save. Check the space available on this device.";break}this.busy=!0,location.hash&&history.replaceState(null,"",location.pathname+location.search),location.reload();break}case"defaults":n.layout=wt(),n.settings={...Br},this.host.set(),this.show("Settings",!0);break;case"reload":s.save(),location.reload();break}}command(e){if(this.busy)return;let i=this.hud,t=this.run,a=i.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){i.profile=!i.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.tab==="Controls"||this.tab==="Sticks"||this.tab==="Touch"?this.show(this.back):this.tab==="Tricks"?this.show(this.previous):this.close();return}if(e.startsWith("Arrow")){Ls(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"F8":i.input.toggleMouse();break;case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&i.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.tracing?this.markers.add(t.k.rider):this.markers.remember();break;case"KeyO":this.host.photo();break;case"KeyB":i.hide=!i.hide,i.el.hidden=i.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.restart();break;case"KeyN":a.toggle(),i.settings(),i.notice(a.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":a.next(e==="BracketLeft"?-1:1);break}}};var Oo=[h.x,h.y,h.z,h.yaw,h.travel,h.speed,h.lean,h.effort,h.stride,h.ground,h.base,h.coyote,h.grade_x,h.grade_z,h.launch,h.wheel_angle,h.wheel_speed],No=[h.rail_x,h.rail_y,h.rail_z,h.rail_tx,h.rail_ty,h.rail_tz,h.rail_t,h.rail_length];function yn(r,e){if(e<0||r[h.y]<-1.35||r[h.bail]>0||r[h.pivot]>0||![0,2,4,5].includes(r[h.mode]))return;let i=new Float32Array(ve);for(let t of Oo)i[t]=r[t];if(r[h.mode]===2){i[h.mode]=2;for(let t of No)i[t]=r[t]}return{zone:e,approach:i}}var ts=class{constructor(e,i,t){this.city=e;this.run=i;this.sparks=t;for(let a of i.player.data.chips)this.collected.add(a)}city;run;sparks;near=-1;venue=0;pin;practice;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,i,t,a=5,s=0){this.pin=[e,i,t,a,s]}remember(){if(this.tracing||this.run.event){this.notify("Set a practice mark in free roam");return}let e=this.run.k.rider,i=Nt(e[h.x],e[h.z]),t=this.city.zones.has(i)?yn(e,i):void 0;if(!t){this.notify("Set a mark on the ground or on a rail");return}this.practice=t,this.notify("Practice mark   /   "+Math.round(e[h.speed]*3.6)+" km/h")}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let i=this.draft[this.draft.length-1];if(i&&Math.hypot(i[0]-e[h.x],i[2]-e[h.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[h.x],e[h.y],e[h.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,i,t){let a=this.run,s=a.player,n=!this.collected.has(i);if(a.k.e.ac_reward(a.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),a.event&&(a.count||a.event.goal===11)&&a.chip(i),!n)return;this.collected.add(i),s.data.chips.push(i);let o=s.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+s.secrets+" of 21"):(o<=1||o%5===0)&&this.notify("Vinyl chips  /  "+o+" of 126   +1 rep"),s.save()}sample(e,i,t,a,s){this.near=-1,this.venue=0;let n=i[h.x],o=i[h.y],l=i[h.z],c=this.run,d=c.player,u=!!c.event&&(!!c.count||c.event.goal===11),p=B[s],f=Math.hypot(n-p.x-5,l-p.z-94);if(d.lights[s]&&(this.venue=Math.max(0,1-f/32)),this.pin&&!c.event){let[g,v,m,b,y]=this.pin;if(Math.hypot(n-g,l-m)<=b&&(v===-1||Math.abs(o-v)<3.5))this.notify(y?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let x=v===-1?0:v;e.part(7,g,x+.15,m,4.5,.3,4.5,16771840,12),e.part(21,g,x+2.1+Math.sin(t*3)*.17,m,1.22,1.22,.24,16771840,12,t)}}for(let g of this.city.active){let v=g.x-n,m=g.z-l,b=g.y-o;if(Math.abs(v)>99||Math.abs(m)>99)continue;let y=v*v+m*m;if(g.type===10){let $=g.zone*3+g.id;y<40&&Math.abs(b)<3.48&&(this.near=$);let M=d.data.murals[$],z=t*2.2+$;M&&((M.media===5||M.media===3)&&(e.part(21,g.x,g.y+2.72+.27*Math.sin(z),g.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(z)),e.part(7,g.x,g.y+1.8,g.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(z)*.29)),y<35&&a>0&&i[h.speed]>7&&i[h.risk_cd]===0&&(c.k.e.ac_reward(c.k.p,55,115),i[h.risk_cd]=2.5));continue}let x=g.zone*18+g.id;if(u?c.newChips.has(x):this.collected.has(x))continue;if(y<3.44&&Math.abs(b-.95)<1.98&&a>0){this.collect(g,x,i);continue}let w=g.y+Math.sin(t*2.6+g.id)*.115,k=Math.atan2(n-g.x,l-g.z)+Math.sin(t*2.5+g.id*.77)*.92,T=this.collected.has(x)?3538140:g.type===12?16729783:16771606;e.part(6,g.x,w,g.z,.81,.081,.81,1053481,0,k,Math.PI/2),e.part(7,g.x,w,g.z,.81,.82,.81,T,12,k,Math.PI/2);let R=g.z+.056*Math.cos(k),_=g.x+.056*Math.sin(k);e.part(21,_,w,R,.403,.403,.045,T,12,k,0,t*1.2),y<180&&e.part(7,g.x,g.y-.85,g.z,.84,.43,.84,T,5)}if(this.practice){let g=this.practice.approach,v=g[h.x],m=g[h.y]+.065,b=g[h.z],y=g[h.travel];if(Math.hypot(n-v,l-b)<90){e.part(7,v,m,b,2.4,.39,2.4,5832656,12);for(let x of[-1,1])e.part(0,v+Math.cos(y)*x*.28,m+.015,b+Math.sin(y)*x*.28,.86,.062,.185,5832656,12,-y-x*.62)}}if(this.tracing)for(let[g,v,m]of this.draft)e.part(7,g,v+.15,m,4.2,.46,4.2,1834990,12)}};function js(r,e,i,t,a,s){let n=r.rider,o,l=n.slice();n.set(ve),n[h.yaw]=a.angle,n[h.age]=s;let c=r.figure();e.add(c),r.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let d=a.zoom,u=a.elevation,p=Math.max([3.42,.984,1.91,1.35][d],[1.72,.99,1.73,1.36][d]*t/i),f=0,g=[1.105,1.834,1.33,.384][d],v=0;if(d===1){for(let m=0;m<c.length;m+=20)if(c[m+15]===18){f=c[m+3],g=c[m+7]+.041,v=c[m+11];break}}return o=r.frame(f,g+Math.sin(u)*p,v+Math.cos(u)*p,0,u,i/t,.741,4),o[40]=o[41]=o[42]=0,o}async function qo(r,e){let[i,t,a]=await Promise.all([Gt.load(),nr(),fr()]);if(e.aborted)return;let s;try{s=await lr(r,t,a)}catch{}let n=s||hr(r,t,a);if(e.aborted){n.dispose();return}let o=new qt,l=new si;l.data=Hr();let c=tr(n,a),d=matchMedia("(prefers-reduced-motion: reduce)"),u=-1e3,p=0,f=!1,g=-1,v={angle:2.85,elevation:.045,zoom:0},m=!0;function b(w){if(e.aborted||!f||(p=requestAnimationFrame(b),!m&&(d.matches||w-u<(n.software?80:31)))||g<0)return;m=!1,u=w;let k=r.clientWidth,T=r.clientHeight;if(!k||!T)return;let R=Math.min(n.software?1:2,(n.software?576:1160)/Math.max(k,T)),_=Math.round(k*R),$=Math.round(T*R);(r.width!==_||r.height!==$)&&(r.width=_,r.height=$),o.clear();let M=d.matches?0:w*.001,z=js(i,o,_,$,v,M);z[35]=M,z[44]=_,z[45]=$,z[46]=n.software?512:1536,z[47]=1,ir(z,l.settings,n.software?1:3,!0),n.draw(z,o)}let y=new IntersectionObserver(w=>{f=w.at(-1).isIntersecting,cancelAnimationFrame(p),f&&(m=!0,p=requestAnimationFrame(b))}),x=new ResizeObserver(()=>{m=!0});return y.observe(r),x.observe(r),e.addEventListener("abort",()=>{cancelAnimationFrame(p),y.disconnect(),x.disconnect(),n.dispose()},{once:!0}),(w,k)=>{e.aborted||!te[w]||(w!==g&&(g=w,l.data.skater=w,l.apply(i.rider,i.outfit),c(i.outfit)),Object.assign(v,k),m=!0)}}var Ki=1/120;async function kf(r){let e=r.querySelector("#stage"),i=r.querySelector("#ui"),t=r.querySelector("#loader"),a=(L,U)=>{t.hidden=!1,t.querySelector("output").textContent=U,t.querySelector("progress").value=L};a(8,"Threading the wheel frames\u2026");let s=new si,n=new rr,o=s.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(o.skater=Number(l[1]));let c=location.hash==="#breakwater",d=c?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??o.latestZone),u=12,p=async(L,U)=>{let he=await L;return a(u+=15,U),he},[f,g,,v]=await Promise.all([p(Gt.load(),"Checking the bearings\u2026"),p(nr(),"Fitting the skates\u2026"),p(n.load(d),"Opening "+B[d].name+"\u2026"),p(fr(),"Hanging the signs\u2026")]),m=new sr(f),b=new ar,y=new Or(f,s),x=new qr(s,d),w=new Nr(n,y),k=new ts(n,y,b),T=new qt,R=new Sr,_=new AbortController,$=new pr,M=new ki,z=new ki,S=new Tr(e,_.signal),I=new Yr(i,S,x,k,w),oe=(L,U)=>{v[L].getContext("2d").resetTransform(),Bi(v[L],U)};for(let[L,U]of Object.entries(o.murals))oe(+L+48,U);o.designs.length&&oe(47,o.designs.at(-1)),a(81,"Preparing lights and outlines\u2026");let be;if(s.settings.renderer!=="webgl")try{be=await lr(e,g,v,s.settings.renderer==="webgpu")}catch(L){console.warn("WebGPU setup failed. Retrying with WebGL 2.",L)}!be&&s.settings.renderer==="webgpu"&&I.notice("WebGPU unavailable \u2022 using WebGL 2",5);let ae=be||hr(e,g,v),de=tr(ae,v),ue=ae.software,F=0,j=d,V=0,ge=0,P=!1,N=performance.now(),q=0,G=0,Z=0,ee=0,K=0,Ee=!1,dt=0,we=0,Le=0,ze=0,ke=0,We=s.lights,zt=[..._i(d),0],Ve=0,oi=()=>{let L=f.rider;(L[h.clean_a]!==dt||L[h.clean_b]!==we)&&(dt=L[h.clean_a],we=L[h.clean_b],Sa(L,o.stamps)&&s.save()),o.total+=Math.max(0,L[h.bank]-ze),ze=L[h.bank],o.best=Math.max(o.best,L[h.best]),o.far+=Math.max(0,L[h.distance]-ke),ke=L[h.distance]},li=()=>{let L=s.settings;s.apply(f.rider,f.outfit),de(f.outfit),S.layout.data!==o.layout&&(S.layout=new Wt(o.layout)),S.invert=L.invert,S.sensitivity=L.sensitivity,S.reader.dead=ie(L.deadzone*.01,.04,.38),S.reader.viewDead=ie(L.viewDeadzone*.01,.04,.38),S.reader.response=L.response,S.vibration=L.vibration&&!L.reduced,S.autoPush=L.autoPush,S.floating=L.floating,S.stickRight=L.stickRight,R.fov=L.fov,R.reduced=L.reduced,I.settings(),x.settings(),s.save()},Rt=(L,U=0)=>{let he=f.rider;he[h.x]=L[0],he[h.y]=L[1],he[h.z]=L[2],he[h.yaw]=he[h.travel]=U,zt=[L[0],L[1],L[2],U],$.ready=!1,R.first=!0,S.tilt=S.orbit=0,b.particles=[]},At=(L,U,he=!1,Me=!1,Pe=!1,xe,Ce)=>{if(oi(),j=L,I.onZone(L,!0),ze=ke=0,f.rider.set(xe?.approach??ve),y.event=void 0,y.opponent=void 0,y.pacer=void 0,k.practice=xe,U&&(y.start(U,he,Ce),k.tracing=!1,k.draft=[],k.pin=void 0),xe){let Ze=xe.approach;Rt([Ze[h.x],Ze[h.y],Ze[h.z]],Ze[h.yaw]),f.rider[h.travel]=Ze[h.travel]}else Pe?Rt([-296.5,0,101.8],-2.74):Rt(U?.start??_i(L),U?.yaw);s.apply(f.rider,f.outfit),de(f.outfit),s.visit(L),x.follow(L,!!U),n.key=1/0,Ve=0,k.near=-1,Me||I.notice(xe?"Back on your line":U?U.title:B[L].name,xe?.9:2)},Xi=async(L,U,he=!1,Me=!1)=>{J.busy=!0,S.clear(),n.zones.has(L)||a(57,"Catching the tram to "+B[L].name+"\u2026");let Pe=U?.rival!==void 0&&!he?U:void 0,xe=Pe&&n.zones.has(L)?setTimeout(()=>a(74,"Tuning in to "+te[Pe.rival].nick+"\u2026"),200):void 0;try{let[,Ce]=await Promise.all([n.load(L),Pe?Ka(Pe):void 0]);if(Ee)return;At(L,U,he,!1,Me,void 0,Ce),Pe&&!Ce&&I.notice("Crew recording offline  /  Time trial"),J.busy=!1,J.close(),N=performance.now(),q=0}catch{J.busy=!1,J.close(),I.notice("Travel failed. Check your connection and try again.")}finally{clearTimeout(xe),t.hidden=!0}},Qi=()=>{let L=y.event,U=L?void 0:k.practice;At(L?.zone??U?.zone??j,L,y.opponent??y.replay,!1,!1,U,y.pacer),J.open?J.close():S.discardEdges(),N=performance.now(),q=0},Ji=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await r.requestFullscreen({navigationUI:"hide"})}catch{I.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},Et=(L,U)=>{if(o.designs=o.designs.filter(xe=>xe.name!==L.name).slice(-11),o.designs.push(L),oe(47,L),ae.update(47,v[47]),U<0){I.notice("Saved to sketchbook   /   Equip in Crew"),s.save();return}let he=!o.murals[U];o.murals[U]=L,We=s.lights,oe(48+U,L),ae.update(48+U,v[48+U]),he&&f.e.ac_reward(f.p,55,325);let Me=f.rider;b.burst(Me[h.x],Me[h.y]+1.32,Me[h.z],1769419,41,2.2),x.sparkle();let Pe=We[j]===7;I.notice(Pe?"Circuit live  /  The neighborhood is back":he?"Light rail and lift active  /  +3 rep":"Remix updated",4),Pe&&!y.event&&x.follow(j,!1,!0),s.save()},re=new Wr(I,R,_.signal),J=new es(I,{go:Xi,restart:Qi,set:li,fullscreen:Ji,print:Et,photo:()=>re.open(),renderer:()=>ae.name});At(d,void 0,!1,!0,c),li(),s.error&&I.notice(s.error,8),S.isMenu=()=>J.open||J.busy||re.active,S.command=L=>re.active?re.key(L):J.command(L),S.tracing=()=>k.tracing,S.unlock=()=>x.unlock(!S.gamepad),x.blocked=()=>I.notice("Tap the street or press a key to enable sound",6);let je=document.createElement("div");je.className="device-notice",je.hidden=!0,je.setAttribute("role","status"),i.append(je);let tt=0,ci=L=>{clearTimeout(tt),je.textContent=L,je.hidden=!1,tt=window.setTimeout(()=>{je.hidden=!0},4200)};_.signal.addEventListener("abort",()=>{clearTimeout(tt),je.remove()}),S.mouse.report=ci,S.disconnected=()=>{!J.open&&!re.active&&J.show("Ride"),ci("Controller disconnected. Reconnect or use another input.")},S.deviceChange=L=>{L==="xbox"&&!je.hidden&&ci("Controller connected"),I.settings(),J.mode(L),re.controls()},S.navigate=L=>re.active?re.navigate(L):J.navigate(L);let er=()=>{!re.active&&!J.open&&!J.busy&&f.rider[h.distance]>1&&J.show("Ride"),s.save(),S.clear()},Ye={signal:_.signal};window.addEventListener("online",()=>n.reconnect(),Ye),window.addEventListener("pagehide",()=>s.save(),Ye),window.addEventListener("resize",()=>J.canvas(),Ye),e.addEventListener("graphics-lost",()=>{s.settings.renderer="webgl",s.save(),location.reload()},Ye),e.addEventListener("webglcontextlost",L=>{L.preventDefault(),er(),a(80,"Restoring graphics\u2026")},Ye),e.addEventListener("webglcontextrestored",()=>location.reload(),Ye),document.addEventListener("visibilitychange",()=>{document.hidden?(er(),x.ctx?.suspend().catch(()=>{})):(x.ctx?.resume().catch(()=>{}),N=performance.now())},Ye);let it=ue?1:3,ut=0,C=0,W=ue,Y=N,O=0,le=L=>{if(Ee)return;G=requestAnimationFrame(le);let U=s.settings;S.poll(ie((L-Y)/1e3,0,.096)),Y=L,J.sticks?.refresh();let he=[0,30,60,120][U.cap],Me=!0,Pe=Math.max(0,(L-N)/1e3),xe=Math.min(.125,Pe);if(re.active){if(q=0,N=L,O=0,M.reset(),!re.dirty||document.hidden)return}else if(J.open||J.busy||document.hidden){if(q=0,N=L,O=0,M.reset(),!J.hasModel||document.hidden||!z.due(L,he===30?30:60))return;J.canvas()}else if(Me=M.due(L,he),O+=xe,ee+=Math.max(0,L-N),Me&&Z++,N=L,ee>950&&(K=Math.round(Z*1e3/ee),Z=ee=0,!U.quality)){let ft=he||60;ut=K<Math.min(42,ft*.78)?ut+1:0,C=K>=Math.min(57,ft*.96)?C+1:0,ut>=2&&it>1&&(it--,ut=0),C>=10&&it<3&&(it++,C=0),it===1&&ut>=2&&K<24&&(W=!0),C>=6&&!ue&&(W=!1)}let Ce=re.active?Math.max(U.quality,ue?2:3):U.quality||it,Ze=W&&Ce===1&&!U.quality&&!J.hasModel&&!re.active,Gs=[0,Ze?256:512,1024,2048,3072][Ce],is=e.clientWidth||1,rs=e.clientHeight||1,Os=J.hasModel&&!ue?Math.min(2.3,1680/Math.max(is,rs)):Math.min([1,1,1,1.5,2][Ce],devicePixelRatio,[0,Ze?640:1040,1480,2272,3240][Ce]/Math.max(is,rs)),Pt=Math.max(1,Math.round(is*Os)),vt=Math.max(1,Math.round(rs*Os));(e.width!==Pt||e.height!==vt)&&(e.width=Pt,e.height=vt),T.clear();let fe,D=f.rider;if(re.active){let ft=Ze?108:[0,141,192,247,315][Ce];m.sample(n,T,F,We,ft),re.subject&&T.add(f.figure()),fe=re.view(f,Pt/vt,V,ge),m.backdrop.draw(T,fe,550),n.draw(T,fe,ft),re.subject&&b.update(0,T,f.rider,f.outfit[X.trail],U.reduced)}else if(J.hasModel)fe=J.tab==="Tricks"?J.book.render(T,Pt/vt,L,J.angle,J.elevation):js(f,T,Pt,vt,J,U.reduced?0:L*.001);else{let ft=y.event?.steps?1-.25*U.lessonSpeed:1,hi=n.stream(D[h.x],D[h.z],D[h.speed],D[h.travel]),di=Nt(D[h.x],D[h.z]);if(di>=0&&!n.zones.has(di)){q=0,S.discardEdges();let Ct=B[di].name,Ht=I.touch?"Minimap":S.gamepad?"View":S.layout.key("map");I.notice(n.retrying(di)?"Reconnecting to "+Ct+"   /   "+Ht+" for travel":"Opening "+Ct+"\u2026",.75)}else F+=xe*ft,o.minutes+=xe/60,q+=xe*ft;hi!==j&&n.zones.has(hi)&&di>=0&&(j=hi,s.visit(j),I.onZone(j),x.follow(j,!!y.event),o.seen.includes("district-"+hi)||(o.seen.push("district-"+hi),f.e.ac_reward(f.p,56,242)));let Ns=Ze?108:[0,141,192,247,315][Ce];m.sample(n,T,F,We,Ns),D.length||(D=f.rider);let xn=S.gas>0||(S.pending?.gas??0)>0||S.pressed!==0||S.held!==0,ss=Math.floor(q/Ki),kn=ss?S.look/ss:0;ss&&(S.look=0);let wn=D[h.land_count],Mn=D[h.serial],Tn=D[h.fail_count],Sn=D[h.rail_count],qs=y.signals.length;for(;q>=Ki;){let Ct=Nt(D[h.x],D[h.z]);if(Ct>=0&&!n.zones.has(Ct)){q=0;break}D[h.grip]=1-ge*.15,$.capture(D);let Ht=S.pending;if(D[h.key_rise]=S.keySteering?va[U.keyCurve]:0,f.step(Ht?.gas??S.gas,Ht?.turn??S.turn,S.held|S.pressed,S.pressed,kn),y.event&&y.tick(We[y.event.zone],xn,D),S.consume(),q-=Ki,y.event&&y.state[A.outcome])break}qs<y.signals.length&&(y.signals[qs]?(I.notice(y.state[A.extension]?"+6s   /   Live signal":"Live signal",2.2),U.reduced||b.burst(D[h.x],D[h.y]+1.4,D[h.z],3538876,32,2.3),x.sparkle()):I.notice("Missed signal   /   Keep rolling",1.9)),Ve+=xe,D[h.mode]===0&&D[h.y]>=-.4&&Nt(D[h.x],D[h.z])>=0&&Ve>1.8&&(zt=[D[h.x],D[h.y]+.1,D[h.z],D[h.yaw]],Ve=0),D[h.y]<-5&&D[h.vy]<0&&(Rt(zt,zt[3]),D[h.vy]=D[h.mode]=D[h.speed]=D[h.trick_left]=D[h.flip]=D[h.spin]=D[h.airtime]=D[h.combo]=D[h.chain]=0,D[h.blend]=D[h.recoil_x]=D[h.recoil_y]=D[h.recoil_z]=D[h.chain_wait]=D[h.buffer]=D[h.grade_x]=D[h.grade_z]=0,D[h.pending_a]=D[h.pending_b]=0,D[h.pivot]=D[h.pivot_wait]=0,D[h.multiplier]=1,D[h.fail_count]++,I.notice("Back on dry land"));let Ws=U.weather?+(U.weather===2):ie(.25-.85*Math.cos(F*.012)+(j===1?.93:0),0,1),Vs=U.weather?+(U.weather===3):ie((Math.sin(F*.033-1)-.69)*3.42,0,1);!P||U.reduced&&U.weather?(V=Ws,ge=Vs,P=!0):(V+=(Ws-V)*-Math.expm1(-Pe*1.45),ge+=(Vs-ge)*-Math.expm1(-Pe*.85)),D[h.fail_count]!==Tn?S.rumble(.61,149):D[h.rail_count]!==Sn?S.rumble(.47,72):D[h.land_count]!==wn?S.rumble(.34,54):D[h.serial]!==Mn&&S.rumble(.21,42);let ui=$.present(D,q/Ki);fe=R.update(f,S,xe,Pt/vt,ui),fe[40]=V,fe[41]=ge,fe[42]=U.reduced?0:ui[h.thrust]+Math.max(0,D[h.speed]-18)*.036,fe[43]=U.reduced?0:x.peak,Me&&(m.backdrop.draw(T,fe,550),n.draw(T,fe,Ns),T.add(f.figure(ui))),D.length||(D=f.rider,fe=f.camera),k.sample(T,D,F,xe,j),Me&&y.draw(T,ui,F,q-Ki),D[h.y]<-1&&j===2&&D[h.y]>-1.35&&D[h.speed]>4&&!U.reduced&&b.burst(D[h.x],-.96,D[h.z],9958399,3,.56),Me&&b.update(O*ft,T,ui,f.outfit[X.trail],U.reduced),x.update(D,xe,y.event?y.state[A.reached]:0,k.venue),Me&&Ce===1&&(fe[45]=vt,fe[46]=Gs,T.cull(fe,g,Ze?2.5:1.15)),Me&&(I.draw(D,fe,O,K,ae.name,T.groups.reduce((Ct,Ht)=>Ct+Ht.n,0)),O=0);let as=y.finish();oi(),as&&(x.follow(j,!1),J.call(as.event,as)),F-Le>11&&(s.save(),Le=F)}Me&&(fe[35]=F,fe[44]=Pt,fe[45]=vt,fe[46]=Gs,fe[47]=[0,.78,.94,1,1.25][Ce],ir(fe,re.active?{...U,effects:re.flags,exposure:re.exposure}:U,Ce,J.hasModel),ae.draw(fe,T),re.active&&re.rendered())},ce=()=>{Ee=!0,cancelAnimationFrame(G),s.save(),_.abort(),x.close(),ae.dispose(),i.replaceChildren()};try{le(performance.now())}catch(L){throw ce(),L}return t.hidden=!0,e.focus({preventScroll:!0}),ce}export{qo as showroom,kf as start};
