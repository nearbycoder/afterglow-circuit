var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115,pivot:116,pivot_side:117,pivot_yaw:118,pivot_wait:119,pivot_cd:120,braking:121,brake_loss:122,pivot_release:123},ke=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],q={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},Xe=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],U={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},lr=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],_r=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var Me="#19101d",bt="#120c17",Ct="#fff8e9",Ua="#e46726",Fr=i=>"#"+i.toString(16).padStart(6,"0"),ai=112;function _t(){let i=document.createElement("canvas");return i.width=i.height=256,i}function Ir(i,e,r){let t=e[q.person],s=e[q.expression],a=Fr(e[q.skin]),o=Fr(e[q.eyes]),n=[1,3,6,8,10].includes(t),l=t===3||t===10,d=t===2||t===5||t===11,p=d?1.12:t===0?1.04:n?.84:t===4?.89:1.01,m=s===3||s===4,g=[0,2,5].includes(s),f=s===5,u=(t===2||t===5||t===9)&&g,v=t===11||t===5||t===9,h=i.getContext("2d",{willReadFrequently:!0});h.resetTransform(),h.globalAlpha=1,h.fillStyle=a,h.fillRect(0,0,256,256);let y=(M,T=bt,$=1)=>{h.fillStyle=T,h.globalAlpha=$,h.fill(new Path2D(M)),h.globalAlpha=1};function b(M,T=Me,$=1,H=1){h.lineCap="round",h.strokeStyle=T,h.lineWidth=$,h.globalAlpha=H,h.stroke(new Path2D(M)),h.globalAlpha=1}function x(M,T,$,H=bt,_=1){h.fillStyle=H,h.globalAlpha=_,h.beginPath(),h.arc(M,T,$,0,Math.PI*2),h.fill(),h.globalAlpha=1}let S=h.createLinearGradient(0,0,0,240);S.addColorStop(0,"#7c1b2cb0"),S.addColorStop(.28,"#7c1b2c00"),S.addColorStop(.57,"#ff512316"),S.addColorStop(.94,"#76102c20"),h.fillStyle=S,h.fillRect(0,0,256,256);for(let M of[-1,1]){h.save(),h.translate(128,100),h.scale(M,1),y("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),y("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),y("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let T=h.createRadialGradient(58,30,0,58,30,36);if(T.addColorStop(0,"#ff442332"),T.addColorStop(1,"#ff591300"),h.fillStyle=T,h.fillRect(20,10,80,54),!n&&t!==7)for(let E=0;E<7;E++){let I=51+E*5,Q=23-1.34*E;b(`M${I} ${Q+7}l6 -8`,Me,E===0||E===6?.68:1.14,.52)}if(v)for(let E=0;E<19;E++){let I=4+(E*43+(M<0?14:32))%79,Q=22+Math.sin(I*.237+E*3.2)*6+E%3*4;x(I,Q,E%4===0?1.54:1,"#552017",E%2?.7:.51)}else(t===0&&M>0||t===4&&M<0)&&x(t===0?58:73,19,1.84,"#511610");let $=r===2&&M<0,H=r===1||$||r===3&&t===5,_=d?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(h.save(),h.translate(t===3?49:50,d?1:-1),h.rotate(_+(M<0&&f?-.045:0)),h.scale(t===1?1.08:t===2?1.035:.996,p),H)y("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),b("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",Me,1.5),n||y("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let E="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";y(E,Ct),h.save(),h.clip(new Path2D(E));let I=-3-M*(t===1?4:t===11?3:t===7?-2:1.4),Q=d?13.1:n?11.7:12.3;x(I,-.06,Q,Me),x(I,.5,Q-2,o),y(`M${I-9} 2q9 10 18 0q-7 16 -18 0Z`,Ua,.49),x(I,-1,6.5,bt),y("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),x(I-4*M,-4,3.15,"#fff"),x(I+5*M,3.2,1.42,"#fff"),x(I-3,7,1.56,"#ffc275",.9),h.restore(),y("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),y("M-28 5L-31 11L-24 7L-16 6Z"),y("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),b("M-27 7L-21 9 M6 13Q16 11 20 8",Me,1.18),!n&&t!==4&&(y("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),y("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),y("M14 8L25 7L17 5L27 4L21 2Z")),b("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",Me,1.2,.87)}h.restore();let k=t===1?-.03:m?.182:t===0?.195:g&&!d?.13:0,z=M>0&&(f||t===1)||M<0&&t===9?7:0;h.save(),h.translate(14,(t===0?-10:-16)-z+4*k+(H?-3:0)),h.rotate(-k),h.scale(1,n?1.32:1),y(d&&g?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",Me),n&&b("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",Me,1.2),t===4&&M<0&&b("M39 -23L42 -7M45 -24L48 -7",a,3),h.restore(),h.restore()}if(h.save(),h.translate(128,100),y("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),y("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),y("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),y("M0 53L6 51L1 55L-5 52Z","#602021"),b("M2 39L5 43L1 43",Ct,1.78,.94),n&&b("M12 40L18 44L16 50M-12 5L-10 18",Me,1.42,.8),(t===10||t===1)&&y(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",Me),t===6||t===10||t===1)for(let M=0;M<102;M++){let T=M*47%168-84,$=(t===6?92:t===1?102:81)-Math.abs(T)*.58+22*Math.sin(92*M)*Math.sin(92*M)+M%4*4;(Math.abs(T)>40||$>96)&&b(`M${T} ${$}l${T>0?-2:2} ${4+M%4}`,t===6?bt:M%4?"#39233b":bt,M%3?.91:1.6,M%3?.7:.52)}(t===3||t===10)&&(y("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",bt),t===10&&y("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),h.translate(0,76),h.rotate(t===1?.066:f?-.165:t===0?-.095:-.044),u?(y("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),y("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),y("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",Ct),y("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),b("M-17 18Q-9 14 -3 16","#ffc9a1",2)):g||t===1&&!m?(h.scale(t===1?.82:f?.88:.94,f?.76:t===1?.44:.93),y("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),y("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),y("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",Ct),y("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",Ct),b("M-49 -14L-56 -8M49 -18L47 -22",Me,1.46),b("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(y("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",n?.45:.83),y("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),b("M-11 10L5 11",Me,1.4,.86)),h.restore()}function $r(){return _r.flatMap(i=>[0,1].map(e=>{let r=_t();return Ir(r,Uint32Array.from(i),e),r}))}function ni(i,e){let r="";return t=>{let s=[t[q.person],t[q.expression],t[q.eyes],t[q.skin]].join("/");if(r!==s){for(let a=0;a<4;a++){let o=e[ai+a];Ir(o,t,a),i.update(ai+a,o)}r=s}}}var D=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],pe=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],Ha=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],ve=Ha.map(([i,e,r,t],s)=>({file:i,title:e,genre:r,bpm:t,zone:s%7,art:"record-"+s%7+".webp"}));var Dr=(i,e)=>!D.some(r=>Math.abs(i-r.x)<=144&&Math.abs(e-r.z)<=144),Ft=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],cr=-1.05,Ga=(1<<Ft.length)-1,It=520,$t=1024,yt=64,Dt=4096,Be=(i,e)=>(i[48]&e)!==0;function Na(i){let e=i[32],r=i[34],t=i[36];if(Math.hypot(e+288,r-119)<93||Dr(e,r))return!0;let s=Math.min(1.5,Math.atan(i[38]*i[39])+.16);for(let a=-2;a<=2;a++){let o=t+s*a*.5;for(let n of[22,55,104])if(Dr(e+Math.sin(o)*n,r-Math.cos(o)*n))return!0}return!1}function si(i,e,r,t=!1){let s=e.effects&Ga;e.smoothing&&r>1&&(s|=Dt),r===1&&(s&=~(It|$t|yt)),(t||!Na(i))&&(s&=~yt),i[48]=s,i[49]=r,i[50]=cr,i[51]=e.exposure/100}function Br(i){let e=new ArrayBuffer(4194304),r=16,t=s=>(...a)=>{let o=i(s,e,...a);if(o<0)throw Error("Desktop simulation rejected call "+s+" ("+o+")");return o};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(s,a){let o=Math.ceil(r/a)*a;return!s||o+s>e.byteLength?0:(r=o+s,o)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var Oa=new URL("./",import.meta.url);function Le(i){return new URL(i,Oa).href}async function oi(i){let e=await fetch(Le(i));if(!e.ok)throw Error("Could not load "+i+" ("+e.status+")");let r=await e.arrayBuffer();if(new Uint8Array(r,0,Math.min(r.byteLength,1))[0]!==31)return r;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let t=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}var xt=class i{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(ke),this.outfit.set(Xe)}reserve(e){let r=this.e.blood_alloc(e,16)>>>0;if(!r)throw Error("Simulation memory exhausted");return r}get rider(){return new Float32Array(this.e.memory.buffer,this.p,ke.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,Xe.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new i(Br(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await oi("circuit.wasm"));return new i(e.exports)}frame(e,r,t,s,a,o,n,l){return this.e.ac_view(this.view,52,e,r,t,s,a,o,n,l),this.camera}figure(e,r=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,ke.length).set(e);let s=this.e.ac_pose(e?this.display:this.p,r,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,s*20)}step(e,r,t=0,s=0,a=0){this.e.ac_step(this.p,this.shapes,this.count,e,r,t,s,a)}};async function Ur(i){return ja(i,await oi("city/"+i+".bin"))}function ja(i,e){let[r,t,s,a]=new Uint32Array(e,0,4);if(r!==1413695297||t!==1||16+s*80+a*32!==e.byteLength)throw Error("Incompatible city file");return{index:i,pieces:new Float32Array(e,16,s*20),shapes:new Float32Array(e,16+s*80,a*8)}}var ci=(i,e)=>D.findIndex(r=>Math.abs(i-r.x)<=144.001&&Math.abs(e-r.z)<=144.001);function Wa(i,e){let r=0,t=1/0;return D.forEach((s,a)=>{let o=(i-s.x)**2+(e-s.z)**2;o<t&&(t=o,r=a)}),r}var Ue=24,dr=(i,e)=>i*2048+e,Bt=class{constructor(e){this.data=e;let r=e.shapes,t=e.pieces,s=new Map;for(let a=0;a<t.length;a+=20){let o=Math.floor(t[a+3]/Ue),n=Math.floor(t[a+11]/Ue),l=dr(o,n),d=s.get(l);d||(d={x:(o+.5)*Ue,z:(n+.5)*Ue,r:18,offsets:[]},s.set(l,d));let p=Math.max(Math.hypot(t[a],t[a+2]),Math.hypot(t[a+4],t[a+6]),Math.hypot(t[a+8],t[a+10]));d.r=Math.max(d.r,18+p*.76),d.offsets.push(a)}this.groups=[...s.values()];for(let a=0;a<r.length;a+=8){let[o,n,l,d,p,m,g,f]=r.subarray(a,a+8);if(o>=10){this.spots.push({zone:e.index,id:f,x:n,y:l,z:d,type:o,turn:p});continue}let u=o===3?Math.min(n,p):n-p/2,v=o===3?Math.max(n,p):n+p/2,h=o===3?Math.min(d,g):d-g/2,y=o===3?Math.max(d,g):d+g/2;for(let b=Math.floor((u-10)/Ue);b<=Math.floor((v+10)/Ue);b++)for(let x=Math.floor((h-10)/Ue);x<=Math.floor((y+10)/Ue);x++){let S=dr(b,x),M=this.cells.get(S);M||(M=[],this.cells.set(S,M)),M.push(a)}}}data;groups=[];cells=new Map;spots=[];draw(e,r,t){let s=this.data.pieces,a=r[32],o=r[34],n=r[36],l=Math.sin(n),d=Math.cos(n),p=Math.min(1.52,Math.atan(r[38]*r[39])+.12),m=Math.sin(p),g=Math.cos(p);for(let f of this.groups){let u=f.x-a,v=f.z-o,h=Math.hypot(u,v),y=u*l-v*d,b=u*d+v*l;if(!(h-f.r>t||h-f.r>26&&y*m-Math.abs(b)*g<-f.r))if(h<63+f.r)for(let x of f.offsets)e.groups[s[x+19]].append(s,x);else{let x=h*.0095;for(let S of f.offsets){let M=Math.abs(s[S])+Math.abs(s[S+1])+Math.abs(s[S+2]),T=Math.abs(s[S+4])+Math.abs(s[S+5])+Math.abs(s[S+6]),$=Math.abs(s[S+8])+Math.abs(s[S+9])+Math.abs(s[S+10]);M+T+$<3.2*x||Math.max(M,T,$)<x||e.groups[s[S+19]].append(s,S)}}}}},li=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=D.length)throw Error("Unknown district");let r=this.zones.get(e);if(r)return r;let t=this.pending.get(e);if(t)return t;let s=Ur(e).then(a=>{let o=new Bt(a);return this.zones.set(e,o),this.key=1/0,this.onload(o),o}).finally(()=>this.pending.delete(e));return this.pending.set(e,s),s}stream(e,r){let t=Wa(e,r);return this.lastZone=t,D.forEach((s,a)=>{let o=Math.max(0,Math.abs(e-s.x)-144),n=Math.max(0,Math.abs(r-s.z)-144);o*o+n*n<188**2&&!this.zones.has(a)&&!this.pending.has(a)&&this.load(a).catch(()=>this.fault("Could not stream "+s.name))}),t}collisions(e,r,t){let s=dr(Math.floor(r/Ue),Math.floor(t/Ue));if(s!==this.key){this.key=s;let a=e.world,o=0;this.active=[];for(let n of this.zones.values()){this.active.push(...n.spots);let l=n.cells.get(s);if(l)for(let d of l)a.set(n.data.shapes.subarray(d,d+8),o*8),o++}this.size=o}e.count=this.size}draw(e,r,t){for(let s of this.zones.values())s.draw(e,r,t);e.part(0,0,cr-.5,-288,1800,1,1800,1285592,8)}};var hr=4096,di=class{constructor(e){this.k=e;this.pieces=e.reserve(hr*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let r=e.e.ac_harbor(this.pieces,hr);if(!r)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new Bt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,r*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,r,t,s,a){let o=this.k,n=o.rider;e.collisions(o,n[c.x],n[c.z]);for(let l of e.zones.values()){let d=l.data.index,p=D[d];if(Math.abs(p.x-n[c.x])>144+a*.7||Math.abs(p.z-n[c.z])>144+a*.7)continue;let m=o.e.ac_live(o.p,d,t,s[d]||0,this.pieces,hr,this.bodies,120,this.info,2);if(!m)continue;let g=o.e.memory.buffer,f=new Uint32Array(g,this.info,2)[1];r.add(new Float32Array(g,this.pieces,m*20)),o.world.set(new Float32Array(g,this.bodies,f*8),o.count*8),o.count+=f}}},hi=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,r,t,s,a=14,o=1){for(let n=0;n<a;n++){let l=Math.random()*Math.PI*2,d=Math.random()*3.1*o,p=.19+Math.random()*.54;this.particles.push({x:e,y:r,z:t,vx:d*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:d*Math.sin(l),t:p,duration:p,hue:n%4?s:16776130,mesh:n%3?21:0,width:.06+Math.random()*.17})}}update(e,r,t,s,a){let o=t[c.x],n=t[c.y],l=t[c.z],d=t[c.mode],p=t[c.yaw],m=t[c.speed]>8,g=d===2||d===5||d===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,n,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,n+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,n+.75,l,s,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,m&&this.wheel>.018&&d!==1){this.wheel=0;for(let f of[-1,1]){let u=o+f*Math.cos(p)*.18,v=l+f*Math.sin(p)*.18;if(g)for(let y=0;y<4;y++){let b=.18+Math.random()*.15;this.particles.push({x:u,y:n+.06,z:v,vx:-Math.sin(p)*3.5+f*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(p)*3.5+f*Math.random()*2.7,t:b,duration:b,hue:y%2?s:16772408,mesh:0,width:.044})}let h=g?.32:.16;this.particles.push({x:u,y:n+.064,z:v,vx:0,vy:.19,vz:0,t:h,duration:h,hue:s,mesh:1,width:g?.081:.034})}}for(let f=this.particles.length-1;f>=0;f--){let u=this.particles[f];if(u.t-=e,u.t<=0||f>240||a){this.particles.splice(f,1);continue}let v=u.width*u.t/u.duration;u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.mesh!==1&&(u.vy-=e*9.8),r.part(u.mesh,u.x,u.y,u.z,v,v,u.mesh===21?v:u.mesh===1?.8:v*8,u.hue,12,-p,0,u.t*5)}}};async function fi(){return Va(await oi("prismkit.bin"))}function Va(i){let e=new DataView(i),r=new Uint8Array(i),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(r.length<8||e.getUint32(0,!0)!==843793217)throw t();let s=e.getUint32(4,!0);if(s===0||s>192)throw t();let a=[],o=8;for(let n=0;n<s;n++){if(o+80>r.length)throw t();let l=e.getUint32(o,!0),d=e.getUint32(o+4,!0),p=e.getUint32(o+8,!0),m=e.getFloat32(o+12,!0),g=d+p;if(l>65535||l===0||!d||d%3||p%3||p>d||!(m>=0&&m<1e4)||o+80+l*16+2*g>r.length)throw t();let f=new Float32Array(l*8),u=new Uint16Array(g),v=o+16;o+=80;for(let b=0;b<8;b++){let x=e.getFloat32(v+b*8,!0),S=e.getFloat32(v+b*8+4,!0);if(!Number.isFinite(x)||!(S>=0&&S<1e4))throw t();for(let M=0;M<l;M++)f[M*8+b]=x+(r[o+M]+256*r[o+M+l])*S;o+=2*l}let h=0;for(let b=0;b<g;b++){if(h=h+r[o+b]+256*r[o+b+g]&65535,h>=l)throw t();u[b]=h}o+=2*g;let y=0;for(let b=0;b<f.length;b+=8)y=Math.max(y,f[b]**2+f[b+1]**2+f[b+2]**2);a.push({vertices:f,indices:u,count:d,low:p,error:m,radius:Math.sqrt(y)+.002})}if(o!==r.length)throw t();return a}function ui(i,e,r){if(!i.low||!e.n)return!1;let t=r[49]===4?.48:r[49]===3?.94:r[49]===2?1.29:1.85,s=i.error*r[45]/(2*r[39]*t),a=e.data;for(let o=0;o<e.n*20;o+=20){let n=a[o+3]-r[32],l=a[o+7]-r[33],d=a[o+11]-r[34],p=a[o]*a[o]+a[o+1]*a[o+1]+a[o+2]*a[o+2],m=a[o+4]*a[o+4]+a[o+5]*a[o+5]+a[o+6]*a[o+6],g=a[o+8]*a[o+8]+a[o+9]*a[o+9]+a[o+10]*a[o+10],f=n*n+l*l+d*d;if(f<9||Math.max(p,m,g)*s*s>f)return!1}return!0}var fr=class{data=new Float32Array(640);n=0;room(e){let r=(this.n+e)*20;if(r>this.data.length){let t=new Float32Array(Math.max(r,this.data.length*2));t.set(this.data),this.data=t}}append(e,r){this.room(1);let t=this.n++*20,s=r+20;for(;r<s;)this.data[t++]=e[r++]}},kt=class{groups=Array.from({length:192},()=>new fr);cull(e,r,t){let s=1/e[39],a=s/e[38],o=Math.sqrt(1+a*a),n=Math.sqrt(1+s*s),l=Math.hypot(e[16],e[20],e[24]),d=e[46]>1,p=t*e[39]/e[45];for(let m=0;m<r.length;m++){let g=this.groups[m],f=g.data,u=r[m].radius,v=0;for(let h=0;h<g.n*20;h+=20){let y=f[h+3],b=f[h+7],x=f[h+11],S=e[3]*y+e[7]*b+e[11]*x+e[15],M=u*Math.sqrt(Math.max(f[h]**2+f[h+1]**2+f[h+2]**2,f[h+4]**2+f[h+5]**2+f[h+6]**2,f[h+8]**2+f[h+9]**2+f[h+10]**2));if(!(S>21&&M<p*S||!(S+M>.098&&Math.abs(e[0]*y+e[4]*b+e[8]*x+e[12])<=S+M*o&&Math.abs(e[1]*y+e[5]*b+e[9]*x+e[13])<=S+M*n)&&(!d||M*l*e[46]<1||Math.abs(e[16]*y+e[20]*b+e[24]*x+e[28])>1+M*l||Math.abs(e[17]*y+e[21]*b+e[25]*x+e[29])>1+M*l))){if(v!==h)for(let $=0;$<20;$++)f[v+$]=f[h+$];v+=20}}g.n=v/20}}clear(){for(let e of this.groups)e.n=0}add(e){for(let r=0;r<e.length;r+=20)this.groups[e[r+19]].append(e,r)}part(e,r,t,s,a,o,n,l,d=0,p=0,m=0,g=0,f=0){let u=this.groups[e];u.room(1);let v=u.data,h=Math.sin(p),y=Math.cos(p),b=Math.cos(m),x=Math.sin(m),S=Math.cos(g),M=Math.sin(g),T=u.n++*20;v[T++]=(y*S+h*x*M)*a,v[T++]=b*M*a,v[T++]=(y*x*M-h*S)*a,v[T++]=r,v[T++]=(h*x*S-y*M)*o,v[T++]=b*S*o,v[T++]=(h*M+y*x*S)*o,v[T++]=t,v[T++]=h*b*n,v[T++]=-x*n,v[T++]=y*b*n,v[T++]=s,v[T++]=(l>>16&255)/255,v[T++]=(l>>8&255)/255,v[T++]=(l&255)/255,v[T++]=d,v[T++]=1,v[T++]=1,v[T++]=f,v[T++]=e}};var Hr=`diagnostic(off, derivative_uniformity);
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
        return vec4f(packLight(holo),.584);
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

`;var Gr=`diagnostic(off, derivative_uniformity);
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
`;var Nr=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var ur=80;async function pi(i,e,r,t=!1){if(!navigator.gpu)return;let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s||!t&&s.info?.isFallbackAdapter)return;let a=await s.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();a.pushErrorScope("validation");let n=a.createBuffer({label:"Camera",size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createShaderModule({label:"City ink",code:Hr}),d=a.createShaderModule({label:"Halftone edges",code:Gr}),p=a.createShaderModule({label:"Paper mipmaps",code:Nr}),m=(R,N)=>{let w=a.createBuffer({size:Math.ceil(R.byteLength/4)*4,usage:N,mappedAtCreation:!0});return new Uint8Array(w.getMappedRange()).set(new Uint8Array(R.buffer,R.byteOffset,R.byteLength)),w.unmap(),w},g=e.map(R=>({vertex:m(R.vertices,GPUBufferUsage.VERTEX),indices:m(R.indices,GPUBufferUsage.INDEX),count:R.count,low:R.low,offset:0,small:!1})),f=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(R,N)=>({shaderLocation:3+N,offset:N*16,format:"float32x4"}))}],u={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),h=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),y=R=>a.createRenderPipelineAsync({label:R,layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:R,targets:[{format:"rgba8unorm"}]}}),b=await Promise.all([a.createRenderPipelineAsync({label:"Sun",layout:a.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:f},depthStencil:{...u,depthBias:2,depthBiasSlopeScale:1.1}}),a.createRenderPipelineAsync({label:"Ink",layout:a.createPipelineLayout({bindGroupLayouts:[v,h]}),vertex:{module:l,entryPoint:"meshVertex",buffers:f},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:u}),a.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"printColor",targets:[{format:o}]}}),a.createComputePipelineAsync({layout:"auto",compute:{module:p,entryPoint:"reduce"}}),a.createRenderPipelineAsync({label:"Planar reflection",layout:a.createPipelineLayout({bindGroupLayouts:[v,h]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:f},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:u}),y("ambientColor"),y("glowColor"),y("blurX"),y("blurY"),a.createRenderPipelineAsync({label:"Subpixel coverage",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"edgeColor",targets:[{format:o}]}})]).catch(async R=>{let w=(await Promise.all([l,d,p].map(A=>A.getCompilationInfo()))).flatMap(A=>A.messages.map(W=>W.lineNum+":"+W.linePos+" "+W.message));throw a.destroy(),Error(w.join(`
`)||R.message)}),[x,S,M,T,$,H,_,k,z,E]=b,I=(R,...N)=>a.createBindGroup({layout:R,entries:N.map((w,A)=>({binding:A,resource:w}))}),Q=I(v,{buffer:n}),re=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,ie=a.createTexture({label:"Paper",size:[256,256,r.length],mipLevelCount:9,format:"rgba8unorm",usage:re|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),ye=ie.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),de=a.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),C=a.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),L=(R,N)=>{let w=N.getContext("2d").getImageData(0,0,256,256).data;a.queue.writeTexture({texture:ie,origin:[0,0,R]},w,{bytesPerRow:1024},[256,256,1])},P=(R,N)=>{let w=a.createCommandEncoder(),A=w.beginComputePass();A.setPipeline(T);let W=(Z,K)=>ie.createView({dimension:"2d-array",baseMipLevel:Z,mipLevelCount:1,baseArrayLayer:R,arrayLayerCount:N,usage:K});for(let Z=1;Z<=8;Z++){A.setBindGroup(0,I(T.getBindGroupLayout(0),W(Z-1,GPUTextureUsage.TEXTURE_BINDING),W(Z,GPUTextureUsage.STORAGE_BINDING)));let K=Math.ceil((256>>Z)/8);A.dispatchWorkgroups(K,K,N)}A.end(),a.queue.submit([w.finish()])};r.forEach((R,N)=>L(N,R)),P(0,r.length);let G=await a.popErrorScope();if(G)throw a.destroy(),Error(G.message);let B=i.getContext("webgpu");if(!B){a.destroy();return}B.configure({device:a,format:o,alphaMode:"opaque"});let j=!1;a.lost.then(R=>{!j&&R.reason!=="destroyed"&&i.dispatchEvent(new Event("graphics-lost"))});let ae=(R,N,w)=>a.createTexture({size:[R,N],format:w,usage:re}),Y=(R,N,w,A=!1)=>{let W=Math.ceil(R/w),Z=Math.ceil(N/w),K=ae(W,Z,"rgba8unorm"),ue=A?ae(W,Z,"depth24plus"):void 0;return{color:K,z:ue,view:K.createView(),depth:ue?.createView()}},fe,he,xe,Te,ze,oe,Ae,Fe,Ee,Qe,zt=Y(1,1,1),Ie=a.createSampler({minFilter:"linear",magFilter:"linear"}),At,ei,ti,Et,te,X,Re,Oe,Ye=new Float32Array(0),Rt=0,je=(...R)=>R.forEach(N=>{N?.color?.destroy(),N?.z?.destroy()});function we(R,N){return a.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}},...N.map(([w,A])=>({binding:w,resource:A}))]})}function rt(R,N,w,A){fe?.width===w&&oe?.color?.width===R&&oe?.color?.height===N&&Rt===A||(Rt=A,fe?.destroy(),fe=ae(w,w,"depth24plus"),he=fe.createView(),je(oe,Ae,Fe,Ee,Qe),oe=Y(R,N,1,!0),Ae=Y(R,N,2,!0),Fe=Y(R,N,2),Ee=Y(R,N,A),Qe=Y(R,N,A),At=I(h,ye,de,he,C,Ae.view,Ie),ei=I(h,ye,de,he,C,zt.view,Ie),ti=we(H,[[2,oe.depth],[6,he],[7,C]]),te=we(_,[[1,oe.view]]),X=we(k,[[5,Ie],[8,Ee.view]]),Re=we(z,[[5,Ie],[8,Qe.view]]),Et=we(M,[[1,oe.view],[2,oe.depth],[3,Fe.view],[4,Ee.view],[5,Ie]]))}function at(R,N){let w=0;for(let A=0;A<g.length;A++)g[A].offset=w*ur,w+=R.groups[A].n;Ye.length<w*20&&(Ye=new Float32Array(Math.max(w*30,32768)),Oe?.destroy(),Oe=a.createBuffer({size:Ye.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let A=0;A<g.length;A++){let W=R.groups[A];g[A].small=ui(e[A],W,N),W.n&&Ye.set(W.data.subarray(0,W.n*20),g[A].offset/4)}a.queue.writeBuffer(Oe,0,Ye.buffer,0,w*ur)}function nt(R,N,w){R.setPipeline(w),R.setBindGroup(0,Q),w!==x&&R.setBindGroup(1,w===$?ei:At);for(let A=0;A<g.length;A++){let W=N.groups[A].n;if(W){let Z=g[A];R.setVertexBuffer(0,Z.vertex),R.setVertexBuffer(1,Oe,Z.offset,W*ur);let K=Z.low>0&&(w!==S||Z.small);R.setIndexBuffer(Z.indices,"uint16"),R.drawIndexed(K?Z.low:Z.count,W,K?Z.count:0)}}R.end()}let gt=R=>({view:R,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),$e=R=>({view:R,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:s.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(s.info?.description||""),update(R,N){L(R,N),P(R,1)},draw(R,N){rt(i.width,i.height,Math.max(1,R[46]),R[49]===4?3:4),a.queue.writeBuffer(n,0,R.buffer,R.byteOffset,208),at(N,R);let w=a.createCommandEncoder(),A=(Z,K,ue)=>{let De=w.beginRenderPass({colorAttachments:[$e(Z)]});De.setPipeline(K),De.setBindGroup(0,ue),De.draw(3),De.end()};R[46]>1&&nt(w.beginRenderPass({colorAttachments:[],depthStencilAttachment:gt(he)}),N,x),Be(R,yt)&&nt(w.beginRenderPass({colorAttachments:[$e(Ae.view)],depthStencilAttachment:gt(Ae.depth)}),N,$),nt(w.beginRenderPass({colorAttachments:[$e(oe.view)],depthStencilAttachment:gt(oe.depth)}),N,S),Be(R,It)&&A(Fe.view,H,ti),Be(R,$t)&&(A(Ee.view,_,te),A(Qe.view,k,X),A(Ee.view,z,Re));let W=B.getCurrentTexture().createView();Be(R,Dt)?((!xe||xe.width!==i.width||xe.height!==i.height)&&(xe?.destroy(),xe=ae(i.width,i.height,o),Te=xe.createView(),ze=we(E,[[5,Ie],[8,Te]])),A(Te,M,Et),A(W,E,ze)):A(W,M,Et),a.queue.submit([w.finish()])},dispose(){j=!0,B.unconfigure(),xe?.destroy();for(let R of g)R.vertex.destroy(),R.indices.destroy();Oe?.destroy(),n.destroy(),je(oe,Ae,Fe,Ee,Qe,zt),fe?.destroy(),ie.destroy(),a.destroy()}}}var mi=`#version 300 es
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
`;var pr=`#version 300 es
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
        return vec4(packLight(holo),.584);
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
`;var ot=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var lt=`#version 300 es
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
`;function We(i,e,r){let t=i.createProgram();for(let[s,a]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,r]]){let o=i.createShader(s);if(i.shaderSource(o,a),i.compileShader(o),!i.getShaderParameter(o,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(o)||"Shader rejected");i.attachShader(t,o),i.deleteShader(o)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t)||"Shader link failed");return i.uniformBlockBinding(t,i.getUniformBlockIndex(t,"Camera"),0),t}function gi(i,e,r){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let s=We(t,mi,pr),a=We(t,mi.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=We(t,ot,lt),n=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferData(t.UNIFORM_BUFFER,208,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,n);let l=e.map(({vertices:L,indices:P})=>{let G=t.createVertexArray();t.bindVertexArray(G);let B=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,B),t.bufferData(t.ARRAY_BUFFER,L,t.STATIC_DRAW);let j=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,j),t.bufferData(t.ELEMENT_ARRAY_BUFFER,P,t.STATIC_DRAW);for(let Y=0;Y<3;Y++)t.enableVertexAttribArray(Y),t.vertexAttribPointer(Y,Y===2?2:3,t.FLOAT,!1,32,Y*12);let ae=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,ae);for(let Y=0;Y<5;Y++)t.enableVertexAttribArray(3+Y),t.vertexAttribPointer(3+Y,4,t.FLOAT,!1,80,Y*16),t.vertexAttribDivisor(Y+3,1);return{vao:G,v:B,e:j,instances:ae,capacity:0,small:!1}});t.bindVertexArray(null);let d=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,r.length);let p=(L,P)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,P,256,256,1,t.RGBA,t.UNSIGNED_BYTE,L)};r.forEach(p),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let m=t.getExtension("EXT_texture_filter_anisotropic");m&&t.texParameterf(t.TEXTURE_2D_ARRAY,m.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let g=(L,P)=>L.replace("#version 300 es",`#version 300 es
#define `+P),f=We(t,g(mi,"REFLECT"),g(pr,"REFLECT")),u=We(t,ot,g(lt,"AIR")),v=We(t,ot,g(lt,"GLOW")),h=We(t,ot,g(lt,"CROSS")),y=We(t,ot,g(lt,"DOWN")),b=We(t,ot,g(lt,"EDGES")),x=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let L of[s,f,o,u,v,h,y,b])t.useProgram(L),x.forEach((P,G)=>{let B=t.getUniformLocation(L,P);B!==null&&t.uniform1i(B,G)});function S(L,P){return{fbo:t.createFramebuffer(),width:0,height:0,z:L?t.createTexture():null,color:P?t.createTexture():null}}let M=S(!0,!1),T=S(!0,!0),$=S(!0,!0),H=S(!1,!0),_=S(!1,!0),k=S(!1,!0),z=S(!1,!0),E=S(!1,!0),I=[M,T,$,H,_,k,z,E],Q=(L,P)=>{t.activeTexture(t.TEXTURE0+L),t.bindTexture(t.TEXTURE_2D,P)},re=(L,P,G)=>{if(!(L.width===P&&L.height===G)){L.width=P,L.height=G,t.bindFramebuffer(t.FRAMEBUFFER,L.fbo);for(let B of[L.color,L.z]){if(!B)continue;let j=B===L.z;Q(9,B),t.texImage2D(t.TEXTURE_2D,0,j?t.DEPTH_COMPONENT24:t.RGBA8,P,G,0,j?t.DEPTH_COMPONENT:t.RGBA,j?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let ae=L===M||!j&&L!==T?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,ae),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,ae),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,j?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,B,0)}if(L===M&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");Q(9,null)}};re(E,1,1);let ie=L=>{t.bindFramebuffer(t.FRAMEBUFFER,L.fbo),t.viewport(0,0,L.width,L.height)},ye=(L,P=!1)=>{for(let G=0;G<l.length;G++){let B=L.groups[G].n;if(!B)continue;t.bindVertexArray(l[G].vao);let j=e[G],ae=j.low>0&&(P||l[G].small);t.drawElementsInstanced(t.TRIANGLES,ae?j.low:j.count,t.UNSIGNED_SHORT,ae?j.count*2:0,B)}},de=(L,P)=>{ie(L),t.useProgram(P),t.drawArrays(t.TRIANGLES,0,3)},C=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!C&&/swiftshader|llvmpipe|software/i.test(t.getParameter(C.UNMASKED_RENDERER_WEBGL)),update(L,P){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),p(P,L),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(L,P){let G=i.width,B=i.height,j=Math.max(L[46],1),ae=Be(L,$t),Y=Be(L,It),fe=Be(L,yt),he=Be(L,Dt);he&&re(z,G,B);let xe=L[49]===4?3:4;re(M,j,j),re(T,G,B),fe&&re($,Math.ceil(G/2),Math.ceil(B/2)),Y&&re(H,Math.ceil(G/2),Math.ceil(B/2)),ae&&(re(_,Math.ceil(G/xe),Math.ceil(B/xe)),re(k,_.width,_.height)),t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferSubData(t.UNIFORM_BUFFER,0,L);for(let Te=0;Te<l.length;Te++){let ze=l[Te],oe=P.groups[Te];oe.n&&(ze.small=ui(e[Te],oe,L),t.bindBuffer(t.ARRAY_BUFFER,ze.instances),oe.data.length>ze.capacity&&(ze.capacity=oe.data.length,t.bufferData(t.ARRAY_BUFFER,ze.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,oe.data,0,oe.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),j>1&&(ie(M),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(a),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),ye(P,!0),t.disable(t.POLYGON_OFFSET_FILL)),Q(1,M.z),Q(4,E.color),fe&&(ie($),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(f),ye(P,!0),Q(4,$.color)),ie(T),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(s),ye(P),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),Q(2,T.color),Q(3,T.z),Y&&de(H,u),ae&&(de(_,v),Q(6,_.color),de(k,h),Q(6,k.color),de(_,y)),Q(5,Y?H.color:E.color),Q(7,ae?_.color:E.color),he&&(de(z,o),Q(6,z.color)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,G,B),t.useProgram(he?b:o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let L of[s,a,f,o,u,v,h,y,b])t.deleteProgram(L);t.deleteBuffer(n),l.forEach(L=>{t.deleteBuffer(L.instances),t.deleteBuffer(L.v),t.deleteBuffer(L.e),t.deleteVertexArray(L.vao)}),t.deleteTexture(d);for(let L of I)t.deleteTexture(L.color),t.deleteTexture(L.z),t.deleteFramebuffer(L.fbo)}}}function Or(){let i=[];function e(){let k=_t();return i.push(k),k.getContext("2d")}let r=e();r.fillStyle="#17121e",r.fillRect(0,66,256,41),r.fillRect(0,220,256,6),r.fillStyle="#fff4dd",r.fillRect(0,70,256,22),r.fillRect(0,212,256,6),r.fillStyle="#ff6127",r.fillRect(0,33,256,30);let t=(k,z,E="#180f22")=>{k.fillStyle=E,k.fill(new Path2D(z))},s="#120d20df",a="#12092c66",o="#e0ccff33";t(r,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",a);let n=e(),l=e(),d=e(),p=e();for(let k of[n,l]){for(let z of[63,192])k.fillStyle=a,k.fillRect(z,0,2,256),k.fillStyle=o,k.fillRect(z+3,0,1,256),k.strokeStyle=s,k.lineWidth=.78,k.setLineDash([3,2]),k.beginPath(),k.moveTo(z+5,0),k.lineTo(z+5,256),k.stroke();t(k,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",s),t(k,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",a),t(k,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(n,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",s),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",s);for(let k of[n,l,p])for(let z=0;z<49;z++){let E=43*z%256,I=(12*z*z+29*z)%251;k.fillStyle=a,k.fillRect(E,I,.65,3+z%6)}for(let k of[p,d]){k.fillStyle=a,k.fillRect(0,227,256,3),k.fillRect(0,183,256,1);for(let z=0;z<62;z++)k.fillStyle=s,k.fillRect(z*4,218,2.6,1.72)}for(let k of[-1,1]){d.save(),d.translate(k<0?256:0,0),d.scale(k,1),t(d,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",a),d.fillStyle=s;for(let z=0;z<5;z++)d.fillRect(94+4*z,103+2*z,2,6),d.fillRect(3+5*z,176+2*z,1.8,3);d.restore()}let m=e(),g=e();for(let k=0;k<42;k++){let z=6.12*k;m.fillStyle="#4935509e",m.fillRect(z,0,2,256),m.fillStyle="#10091bd0",m.fillRect(z+2.7,0,2,256)}m.fillStyle=s,m.fillRect(0,146,256,9),m.fillRect(0,215,256,4),t(g,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(g,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(g,"M124 146L121 0H132L133 154L149 256H111Z",s);let f=e(),u=e(),v=e();for(let k of[f,u]){k.strokeStyle=s,k.lineWidth=1.4,k.setLineDash([7,2]);for(let z of[142,147,224,232,237])k.beginPath(),k.moveTo(0,z),k.lineTo(256,z),k.stroke();k.fillStyle=a,k.fillRect(0,220,256,3);for(let z=0;z<6;z++)k.fillRect(43*z,0,1.42,141)}for(let k=0;k<3;k++)v.fillStyle=k===0?a:o,v.fillRect(0,16+k*33,256,5);v.fillStyle=s,v.fillRect(0,8,256,6);let h=(k,z,E,I)=>{k.fillStyle=I,k.fillRect(0,z,256,E)},y="#fff5dd",b="#1d172a",x="#fa3718";for(let k=0;k<12;k++){let z=e();if(k===0){z.drawImage(r.canvas,0,0);continue}if(k===1){for(let E=0;E<256;E+=5)for(let I=0;I<256;I+=4)z.fillStyle=a,z.fillRect(I+E%2,E,1.2,2);h(z,199,14,b),h(z,219,12,y),h(z,232,8,b)}else if(k===2)t(z,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",y),h(z,193,6,b);else if(k===3||k===4){let E=k===3?x:b;t(z,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",E),t(z,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",y),h(z,219,21,E),h(z,212,6,y)}else k===5||k===7?(h(z,196,8,b),t(z,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",k===7?b:"#215532")):k===6||k===9?(h(z,166,24,y),h(z,151,8,y),t(z,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",k===9?"#ff385c":y)):k===10?(h(z,205,23,b),h(z,107,7,x),t(z,"M40 216L76 22H136L188 222L132 141L117 50Z",b)):(h(z,56,31,b),h(z,221,27,b),h(z,81,7,"#2be2ff"),h(z,95,3,b));t(z,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",a)}let S=e();S.fillStyle=b,S.textAlign="center",S.font='italic 800 222px "Barlow Condensed"',S.fillText("08",120,207,235),h(S,225,9,b);let M=e(),T=e(),$=e(),H=e(),_=e();for(let k of[M,T,$,_])for(let z=0;z<256;z+=4)k.fillStyle=a,k.fillRect(z,0,1.21,256);h(M,33,31,y),h(M,86,23,y),h(M,192,9,y),h(T,36,7,b);for(let k=0;k<9;k++)t(T,`M${k*33+4} 68l7 0 -9 98 -8 0Z`,b);return h($,39,22,x),h($,65,9,y),h(_,215,11,y),h(_,237,9,b),t(H,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",s),i}var Ge="#fff5d4",me="#101027",bi=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],en=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],tn=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],rn=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],an=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ve(i,e,...r){i.fillStyle=e,i.beginPath(),i.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)i.lineTo(r[t],r[t+1]);i.closePath(),i.fill()}function He(i,e,r,t,s,a,o,n=0,l='800 italic 88px "Barlow Condensed"'){i.save(),i.textAlign="center",i.textBaseline="middle",i.font=l,i.translate(r,t),i.scale(s/Math.max(i.measureText(e).width,1),a/67),n&&(i.lineJoin="round",i.lineWidth=n,i.strokeStyle=me,i.strokeText(e,0,0)),i.fillStyle=o,i.fillText(e,0,0),i.restore()}function Ke(i,e,r,t,s){i.fillStyle=s,i.beginPath(),i.arc(e,r,t,0,Math.PI*2),i.fill()}function vi(i,e,r,t,s,a){Ve(i,a,e,r-s,e+.16*t,r-.18*s,e+t,r,e+.16*t,r+.18*s,e,r+s,e-.16*t,r+.18*s,e-t,r,e-.16*t,r-.18*s)}function nn(i,e,r,t,s,a){i.save(),i.translate(e,r),i.scale(t/100,t/100),i.rotate(-.19);for(let[o,n]of[[me,6],[s,0]]){let l=39+n;Ve(i,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])Ke(i,o*16,-1,12,me),Ke(i,o*16+2,0,7,Ge),Ke(i,o*16+5,-2,5,me),Ve(i,a,o*45,-5,o*53,14,o*62,9,o*48,-15);Ve(i,Ge,-17,14,0,21,22,12,9,28,-9,26),i.restore()}function mr(i,e,r,t=330){i.fillStyle=r;for(let s=0;s<t;s++){let a=e()*256,o=e()*256;i.fillRect(a,o,e()*3+.31,e()*1.6+.3)}}function sn(i,e,r){let[t,s,a]=bi[e];for(let o=0;o<31;o++){let n=17+r()*219,l=89+r()*78,d=6+r()*15;Ke(i,n,l,d,o%2?a:t),Ke(i,n,l,d*.82,me),o%3===0&&(i.fillRect(n,l,r()*2+1,49),Ke(i,n+1,l+49,1.8,me))}for(let o=0;o<20;o++){let n=r()*220+15,l=r()*170+43;Ke(i,n,l,r()*5,o%2?t:a)}Ve(i,a,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ve(i,me,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),i.save(),i.translate(128,132),i.rotate(-.12),i.transform(1,-.04,-.13,1,0,0);for(let[o,n,l]of[[10,t,18],[4,me,12],[0,Ge,3]])He(i,en[e],o*.34,o,205,93,n,l);i.restore(),Ve(i,s,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),vi(i,38,55,17,32,s),vi(i,228,161,19,43,Ge),i.globalCompositeOperation="source-atop",mr(i,r,"#14205e55"),i.globalCompositeOperation="source-over"}function on(i,e){let[r,t]=bi[e];i.fillStyle=me,i.fillRect(0,0,256,256),i.fillStyle=Ge,i.fillRect(3,8,250,240),i.fillStyle=me,i.fillRect(5,14,246,228),i.fillStyle=t,i.fillRect(12,29,52,197),He(i,String(e+1).padStart(2,"0"),38,128,39,133,me),He(i,D[e].name.toUpperCase(),157,98,161,97,Ge),He(i,D[e].local.toUpperCase(),157,181,157,46,r)}function ln(i,e){let r=e%2?Ge:"#ffdb17";i.strokeStyle=r,i.lineWidth=5,i.beginPath(),i.arc(128,128,120,0,2*Math.PI),i.stroke(),i.beginPath(),i.arc(128,128,100,.21,2.64),i.stroke(),i.save(),i.translate(128,128),i.rotate(-.145),He(i,D[e].short,0,-10,152,103,r),He(i,"PRISM   /   BAY",0,52,128,18,r),i.restore(),vi(i,52,57,16,27,r),vi(i,211,162,21,29,r)}function cn(i,e,r){let[t,s,a]=bi[e];i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle=me,i.fillRect(6,5,244,246),i.fillStyle=t,i.fillRect(12,10,232,231),Ve(i,a,12,11,166,11,29,235,12,228),Ve(i,s,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let n=0;n<17;n++)Ke(i,21+o*9,27+n*9,(10-o)*.36,me);nn(i,135,95,133,Ge,a),He(i,rn[e],125,165,210,44,Ge,8),He(i,"PRISM FM  \u2022  88.5",130,208,178,22,me,0,"88px Anton"),mr(i,r,"#fffed766",470)}function dn(i,e,r){let[t,s,a]=bi[e];i.fillStyle=me,i.fillRect(0,0,256,256);for(let o=0;o<3;o++)i.fillStyle=o===1?a:s,i.fillRect(0,o*68,256,56),He(i,tn[e],128,o*68+25,224,46,o===1?Ge:me);He(i,an[e],123,225,207,33,t),mr(i,r,"#56389955")}function jr(){let i=267,e=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(r,t)=>{let s=document.createElement("canvas");s.width=s.height=256;let a=s.getContext("2d");return[sn,on,ln,cn,dn][Math.floor(t/7)](a,t%7,e),s})}var Vr=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],hn=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],fn=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function Wr(i){let e=new Image;return e.src=Le("../art/"+i+".webp"),await e.decode(),e}function un(i,e){let r=Vr[(e+3)%8];i.fillStyle="#23223d",i.fillRect(0,0,256,256),i.lineWidth=3,i.strokeStyle=r,i.setLineDash([11,6]),i.strokeRect(10,10,236,236),i.setLineDash([]),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font='italic 800 64px "Barlow Condensed"',i.fillText("REMIX",128,117,203),i.font="700 21px Barlow",i.fillStyle="#ffffff",i.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function yi(){let i=new Image;i.src=Le("finish.png");let[e,r]=await Promise.all([Wr("ac"),Promise.all(Array.from({length:8},(s,a)=>Wr("record-"+a))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),i.decode()]),t=Array.from({length:69},(s,a)=>{let o=document.createElement("canvas");o.width=o.height=256;let n=o.getContext("2d"),l=Vr[a%8],d="#14132d",p=[0,3,6].includes(a%8)?d:"#fff7dd";if(n.fillStyle=l,n.fillRect(0,0,256,256),n.strokeStyle=p,n.lineWidth=6,n.strokeRect(6,6,244,244),n.textAlign="center",n.textBaseline="middle",a<16)n.fillStyle=p,n.font='italic 800 144px "Barlow Condensed"',n.scale(1,1.42),n.fillText(hn[a],128,87,224);else if(a<24){let m=fn[a%8];n.fillStyle=p,n.font="400 81px Anton";let g=216/m.length;n.scale(2.4,g/86);for(let f=0;f<m.length;f++)n.fillText(m[f],53,43+1548/g+86*f,88)}else a<32?n.drawImage(r[a-24],0,0,256,256):a<48?(n.clearRect(0,0,256,256),a===32?(n.fillStyle=d,n.beginPath(),n.arc(128,128,117,0,Math.PI*2),n.fill(),n.drawImage(e,26,65,209,130)):a<40?n.drawImage(r[a-33],14,14,228,228):(n.fillStyle=l,n.fillRect(13,39,230,174),n.fillStyle=p,n.font='italic 800 144px "Barlow Condensed"',n.fillText(String(88-a),128,122))):un(n,a-48);return o});for(let s=0;s<8;s++){let a=document.createElement("canvas");a.width=a.height=256,a.getContext("2d").drawImage(i,0,s*256,256,256,0,0,256,256),t.push(a)}if(t.push(...jr()),t.length!==ai)throw Error("Unexpected portrait offset");for(let s=0;s<4;s++)t.push(_t());if(t.push(...Or()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...$r()),t}var pn=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],mn=[c.yaw,c.travel,c.stride,c.spin,c.flip],xi=class{before=new Float32Array(ke);frame=new Float32Array(ke);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,r){let t=this.before,s=this.frame;if(s.set(e),!this.ready||r>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return s;let a=1-Math.max(0,r);for(let n of pn)s[n]+=(t[n]-s[n])*a;for(let n of mn){let l=t[n]-s[n];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),s[n]+=l*a}let o=s[c.wheel_angle]-t[c.wheel_angle];return s[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*a,t[c.mode]===s[c.mode]?s[c.blend]+=(t[c.blend]-s[c.blend])*a:s[c.from_yaw]=t[c.yaw]-s[c.yaw],t[c.trick]===s[c.trick]&&t[c.trick_left]>=s[c.trick_left]&&(s[c.trick_left]+=(t[c.trick_left]-s[c.trick_left])*a),s}},Ut=class{next=0;cap=-1;reset(){this.cap=-1}due(e,r){if(!r)return this.cap=0,!0;let t=1e3/r;return(this.cap!==r||e-this.next>t*2)&&(this.next=e,this.cap=r),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Je={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},ct={},vr=new Uint16Array(16),Ht=[];for(let i of Object.values(Je))if(i.bit){for(let e of[i.key,...i.alt??[]])ct[e]=i.bit;vr[i.pad]=i.bit}else Ht[i.pad]||(Ht[i.pad]=i.key);var gn=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],vn=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function se(i){let e=gn[i],r=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=i<4?"face":i<6?"bumper":i<8?"trigger":i<10?"system":i<12?"stick":"cross",s=e;if(t==="system"&&(s=r('<path d="'+vn[i-8]+'"/>')),t==="cross"){let o=[0,180,270,90][i-12];s=r('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let a=i>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+a+'" title="'+a+'">'+s+"</span>"}var Mi=(i,e)=>{let r=Je[i];return e==="xbox"?se(r.pad):e==="touch"?"<strong>"+r.touch+"</strong>":"<kbd>"+r.label+"</kbd>"},le=(i,e)=>"<span>"+se(i)+" "+e+"</span>",V=(i,e)=>(i&1<<e)!==0,Li=i=>i==="xbox"?se(10):i==="touch"?"Stick":"<kbd>WASD</kbd>";function ki(i,e,r=.15,t=1){let s=Math.hypot(i,e);if(!Number.isFinite(s)||s<=r)return{x:0,y:0};let a=Math.pow(Math.min(1,(s-r)/(1-r)),t)/s;return{x:i*a,y:e*a}}function gr(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var wi=class{value=gr();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;poll(e,r){this.unplugged=this.active&&!e.some(x=>x?.connected&&x.index===this.value.id);let t,s=-1;for(let x of e){if(!x?.connected||x.buttons.length<4)continue;let M=(x.buttons.some(T=>T.pressed||T.value>.33)||x.axes.slice(0,4).some(T=>Math.abs(T)>this.dead+.05)?4:0)+(x.index===this.value.id?2:0)+(x.mapping==="standard"?1:0);M>s&&(t=x,s=M)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=gr();return}let a=this.value.id===t.index?this.value:gr(),o=ki(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),n=ki(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let x=0;x<Math.min(16,t.buttons.length);x++){let S=t.buttons[x];(S.pressed||S.value>(V(a.bits,x)?.19:.34))&&(l|=1<<x)}let d=l&~a.bits,p=+V(l,15)-+V(l,14),m=+V(l,13)-+V(l,12),g=p||(!m&&Math.abs(o.x)>.53?Math.sign(o.x):0),f=m||(!p&&Math.abs(o.y)>.53?Math.sign(o.y):0),v=m||!p&&Math.abs(o.y)>Math.abs(o.x)?2*f:g,h=0,y=0;this.repeat-=r,v&&(!this.direction||v!==this.direction||this.repeat<=0)&&(h=Math.abs(v)===1?v:0,y=v===2?1:v===-2?-1:0,this.repeat=this.direction===v?.094:.317),this.direction=v;let b=Math.max(Math.abs(a.x-o.x),Math.abs(a.y-o.y),Math.abs(a.rx-n.x),Math.abs(a.ry-n.y));return this.moved=!!d||b>.026&&Math.max(Math.hypot(o.x,o.y),Math.hypot(n.x,n.y))>.055,this.value={id:t.index,bits:l,edge:d,released:a.bits&~l,x:o.x,y:o.y,rx:n.x,ry:n.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:h,dy:y,dt:r},t}};var br=480,Si=class{edges=[];get first(){return this.edges[0]}get pressed(){return this.first?.bits??0}push(e,r,t){if(!e)return;let s=this.edges.at(-1);if(!s||s.bits&e||s.bits&br&&e&br){this.edges.length<6&&this.edges.push({bits:e,gas:r,turn:t});return}e&(br|4)&&(s.bits&4&&s.gas<-.62||(s.gas=r),s.turn=t),s.bits|=e}brake(e,r){if(e>=-.62)return;let t=this.edges.at(-1);t&&t.bits&4&&t.gas>=-.62&&(t.gas=e,t.turn=r)}consume(){this.edges.length&&this.edges.shift()}clear(){this.edges.length=0}};var Zr=i=>Math.max(-1,Math.min(1,i)),yn="input,select,textarea,[contenteditable=true]",qr=i=>i.pointerType==="touch"||i.pointerType==="pen"?"touch":"keyboard",Qr=i=>Math.min(.64,Math.max(-.42,i)),Yr=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function xn(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var Ti=class{constructor(e,r){this.canvas=e;let t={signal:r};window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;this.using("keyboard");let l=this.isMenu();if((n.code==="F11"||n.code==="F3")&&n.preventDefault(),l&&n.target instanceof HTMLElement){if(n.target.matches(yn)&&n.code!=="Escape"||(n.code==="Enter"||n.code==="Space")&&n.target.matches("button,a,summary"))return;n.code.startsWith("Arrow")&&n.preventDefault()}!l&&(Yr.has(n.code)||ct[n.code]||n.code==="Tab"||n.code==="Enter")&&n.preventDefault(),(!n.repeat||l&&n.code.startsWith("Arrow"))&&(this.unlock(),this.command(n.code),!l&&!this.isMenu()&&(this.keys.has(n.code)||this.push(ct[n.code]),this.keys.add(n.code),Yr.has(n.code)&&this.sampleAxes()))},t),window.addEventListener("keyup",n=>this.keys.delete(n.code),t),window.addEventListener("blur",()=>this.clear(),t),window.addEventListener("pointerdown",n=>{this.using(qr(n)),this.unlock()},{...t,capture:!0});let s=0,a=0;e.addEventListener("pointerdown",n=>{this.isMenu()||this.pointer!==-1||(e.focus({preventScroll:!0}),e.setPointerCapture(n.pointerId),this.pointer=n.pointerId,s=n.clientX,a=n.clientY,n.button===1&&(n.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",n=>n.preventDefault(),t),e.addEventListener("pointermove",n=>{if(this.isMenu()||n.pointerId!==this.pointer)return;this.using(qr(n));let l=n.clientX-s,d=n.clientY-a;s=n.clientX,a=n.clientY;let p=n.pointerType!=="mouse";p||n.buttons&2?(this.orbit+=l*(p?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=l*.0049*this.sensitivity,this.tilt=Qr(this.tilt+(this.invert?-1:1)*d*(p?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=n=>{n.pointerId===this.pointer&&(this.pointer=-1,this.middle=!1)};for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,o,t);e.addEventListener("wheel",n=>{this.isMenu()||n.ctrlKey||(this.using("keyboard"),n.preventDefault(),this.zoom=Math.min(2,Math.max(-1.5,this.zoom+Math.sign(n.deltaY)*.3)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new wi;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;pointer=-1;stickId=-1;invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=new Si;get pending(){return this.queued.first}get pressed(){return this.queued.pressed}middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.pointer>=0||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.device=e,this.deviceChange(e))}sampleAxes(){let{x:e,y:r}=this.reader.value,t=(a,o)=>+(this.keys.has(a)||this.keys.has(o));this.turn=Zr((t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+(this.gamepad?e:0)+this.joyX)*this.turnRate);let s=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=Zr(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-(this.gamepad?r:0)+s),this.queued.brake(this.gas,this.turn)}push(e){e&&(this.sampleAxes(),this.queued.push(e,this.gas,this.turn))}consume(){this.queued.consume()}touchButton(e,r){let t=(a,o,n)=>{let l=this.buttons.get(a);l!==o&&(this.touch.set(a,n),this.buttons.set(a,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(ct[n]),o.classList.add("held"))};e.addEventListener("pointerdown",a=>{this.isMenu()||(a.preventDefault(),e.setPointerCapture(a.pointerId),t(a.pointerId,e,r))}),e.addEventListener("pointermove",a=>{if(!this.touch.has(a.pointerId))return;let o=document.elementFromPoint(a.clientX,a.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(a.pointerId,o,o.dataset.touch)});let s=a=>{if(!this.touch.has(a.pointerId))return;let o=this.buttons.get(a.pointerId);this.touch.delete(a.pointerId),this.buttons.delete(a.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let a of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(a,s)}joystick(e){let r=e.firstElementChild,t=a=>{let o=e.getBoundingClientRect(),n=(a.clientX-o.x-o.width*.5)/(o.width*.36),l=(a.clientY-o.y-o.height*.5)/(o.height*.36),d=ki(n,-l,.088,1.08);this.joyX=d.x,this.joyY=d.y,this.autoPush&&(d.y>.26&&(this.cruising=!0),d.y<-.16&&(this.cruising=!1)),this.sampleAxes();let p=Math.max(1,Math.hypot(n,l));r.style.transform="translate("+n/p*o.width*.296+"px,"+l/p*o.height*.296+"px)"};e.onpointerdown=a=>{this.stickId!==-1||this.isMenu()||(a.preventDefault(),this.stickId=a.pointerId,e.setPointerCapture(a.pointerId),t(a),e.classList.add("engaged"))},e.onpointermove=a=>{a.pointerId===this.stickId&&t(a)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,r.style.transform="",e.classList.remove("engaged")};let s=a=>{a.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=s}poll(e){if(document.hidden)return;let r=this.reader.poll(xn(),e),t=this.reader.value;if(this.actuator=r?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let s=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,r&&this.gamepad&&this.navigate(t);return}let o=0,n=0;if(r&&this.gamepad){for(let l=0;l<16;l++)if(V(s,l)&&(n|=vr[l]),!(!Ht[l]||!V(t.edge&s,l))&&(this.command(l===13&&this.tracing()?"KeyP":Ht[l]),this.isMenu()))return;(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=Qr(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(n&~this.priorPad)}this.priorPad=n;for(let l of this.keys)o|=ct[l]||0;for(let l of this.touch.values())o|=ct[l]||0;this.held=o|n|(this.middle?1:0),this.sampleAxes(),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,r){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:r,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.pointer=-1,this.queued.clear(),this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var J=(i,e,r)=>Math.min(r,Math.max(e,i)),wt=(i,e,r,t)=>i+(e-i)*(1-Math.exp(-r*t)),yr=i=>Math.atan2(Math.sin(i),Math.cos(i));function zi(i,e,r,t,s,a,o,n,l){for(let p=0;p<e;p+=8){let m=i[p];if(m!==1&&m!==2&&m!==4&&m!==6&&m!==7)continue;let g=r-i[p+1],f=s-i[p+3],u=t-i[p+2],v=i[p+4],h=i[p+5],y=i[p+6];if(Math.abs(g)>v*.5+.124+l||Math.abs(f)>y*.5+.124+l||u+Math.min(0,o*l)>h*.5+.124||u+Math.max(0,o*l)<-h*.5-.124)continue;let b=0,x=l;for(let S=0;S<3;S++){let M=S===0?g:S===1?u:f,T=S===0?a:S===1?o:n,$=i[p+4+S]*.5+.124;if(Math.abs(T)<1e-6){if(Math.abs(M)>$){x=-1;break}}else{let H=(-$-M)/T,_=($-M)/T;if(H>_){let k=H;H=_,_=k}if(b=Math.max(b,H),x=Math.min(x,_),b>x)break}}if(!(b>x)){if(m===2||m===4){let S=i[p+7]%4,M=.5+(S===0?-f/y:S===1?g/v:S===2?f/y:-g/v),T=S===0?-n/y:S===1?a/v:S===2?n/y:-a/v,$=H=>{let _=J(M+T*H,0,1);return h*((m===2?_:_*_)-.5)+.124};if($(b)<u+o*b){let H=(1-M)/T;if(H>b&&H<x&&$(H)>=u+o*H&&(x=H),$(x)<u+o*x)continue;for(let _=0;_<9;_++){let k=(b+x)*.5;$(k)>=u+o*k?x=k:b=k}}}b<.001&&x<l||(l=Math.min(l,Math.max(.126,b-.071)))}}return l}var Ai=class{lift=0;bias=0;yaw=0;y=0;arm=4.85;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,r,t,s,a=e.rider){let o=a[c.speed],n=this.first||t>.5;this.first=!1;let l=a[c.yaw]+r.orbit,d=t*(r.orbiting?14:this.reduced?6.9:8.9),p=yr(l-this.yaw)*(1-Math.exp(-t*(r.orbiting?26:this.reduced?11:14.7)));this.yaw=n?l:this.yaw+J(p,-d,d);let m=this.yaw,g=a[c.y]+a[c.recoil_y];this.y=n?g:wt(this.y,g,a[c.vy]<0?12:16,t),this.boost=wt(this.boost,a[c.boosted],7,t);let f=4.85+r.zoom+o*.035+this.boost*.36+(s<1?1.19:0),u=-Math.sin(m),v=Math.cos(m),h=a[c.mode]===1||a[c.mode]===3||this.reduced?0:J(-u*a[c.grade_x]-v*a[c.grade_z],-.5,.5);this.grade=n?h:wt(this.grade,h,7,t);let y=g+1.2,b=a[c.x]+a[c.recoil_x],x=a[c.z]+a[c.recoil_z],S=.209+r.tilt-this.grade*.255+(this.y+1.26-y)/f,M=e.world,T=e.count*8,$=n?0:wt(this.lift,0,5,t),H=n?0:wt(this.bias,0,5,t),_=Math.max(-.155,S+$),k=H,z=-Math.sin(m+k),E=Math.cos(m+k),I=zi(M,T,b,y,x,z,_,E,f);if(I<f-.32){let C=_,L=I;for(let P of[.06,-.098,.34,.49,.68,.89]){let G=zi(M,T,b,y,x,z,P,E,f),B=G-Math.abs(P-C)*3.1;B>L+.04&&(I=G,_=P,L=B)}if(_!==C){let P=_,G=C;for(let B=0;B<6;B++){let j=(P+G)*.5;zi(M,T,b,y,x,z,j,E,f)>=I?P=j:G=j}_=P}if(I<f-.7){let P=I;for(let G of[.12,.26,.45,.68,.9,1.19,1.49])for(let B of[-1,1]){let j=H+G*B;if(Math.abs(j)>1.55)continue;let ae=-Math.sin(m+j),Y=Math.cos(m+j),fe=zi(M,T,b,y,x,ae,_,Y,f),he=fe-3.05*G-.46*Math.abs(j);he>P+.07&&(k=j,z=ae,E=Y,I=fe,P=he)}}}this.bias=k,this.lift=_-S,this.arm=n?I:Math.min(I,wt(this.arm,I,8,t));let Q=y+_*this.arm,re=Math.atan2(Q-this.y-1.33,this.arm+1.28)+.022+.019*J(-a[c.vy]/10,0,1),ie=Math.atan2(Q-g-.99,this.arm),ye=ie+(re-ie)*J((this.arm-1.1)/2.8,0,1),de=(this.fov+(this.reduced?0:J(o*.32,0,8)+this.boost*5))*.01745329;return e.frame(b+z*this.arm,Q,x+E*this.arm,m+k,ye,s,de,36)}};function Xr(i,e,r,t){let s=e*i[3]+r*i[7]+t*i[11]+i[15],a=(e*i[0]+r*i[4]+t*i[8]+i[12])/s,o=(e*i[1]+r*i[5]+t*i[9]+i[13])/s;return{x:.5+a*.5,y:.5-o*.5,w:s}}var Kr=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var Mt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Jr=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],ea=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var Nt=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],xr=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function Ot(i){let e=i.gates.length?i.kind===3||i.kind===4?"Visit and light "+i.gates.length+(i.gates.length===1?" mural":" murals"):"Pass "+i.gates.length+" gates in order":"",r=i.goal?xr[i.goal]+" \xD7 "+i.target.toLocaleString("en-US"):"";return[e,r].filter(Boolean).join("  /  ")}var Ei=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function Ri(i){let e=D[i];return[e.x,i===6?16:0,e.z+(i===6?93:97)]}var Gt=(i,e)=>{let r=Kr[i],t=r.markers.find(s=>s.kind===10&&s.id===e);return[t.x+r.x,t.y,t.z+r.z,6.4,e+1]},jt=Array.from({length:7},(i,e)=>[Gt(e,0),Gt(e,1),Gt(e,2)]);function ee(i,e,r,t=6.9,s=-1){let a=D[i];return[a.x+e,s,a.z+r,t,0]}var wn=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function Mn(i,e){if(e===1)return wn[i].map(([s,a])=>ee(i,s,a,7.8));let r=[80,61,42,21,0,-27,-52,-76,-101,-124],t=i===1||i===4;return r.slice(0,e===2?8:10).map((s,a)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][a]:t?-Math.min(5,a):0;return ee(i,o,s,e===3?4.3:7)})}var Ln=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],Sn=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function Pi(i,e,r,t,s,a,o,n=-1,l=-1){let[d,p,m=0,g=0,f=-1]=s,u=f===4?[Gt(r,0)]:f===5?[Gt(r,1)]:f===6?jt[r]:f>=0?Mn(r,f):[];return{id:i,title:e,zone:r,speaker:t,line:a,ending:o,kind:d,seconds:p,goal:m,target:g,gates:u,start:Ri(r),yaw:0,chapter:n,index:l}}var ge=Mt.flatMap(([,i,e],r)=>e.map(([t,s,a,o],n)=>{let l=[[0,n===0&&r===0?88:62,0,0,0],[2,85+r*4,0,0,1],[3,160,0,0,4],Ln[i],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return Pi("chapter-"+r+"-"+n,s,i,t,l[n],a,o,r,r*7+n)})),Tn=[[ee(6,0,64),ee(6,0,106),ee(1,0,-117),ee(1,-4,-78),ee(1,-4,-31),ee(1,2,-8),ee(1,3,37),ee(1,0,77)],[ee(1,0,79),ee(1,-4,42),ee(1,1,12),ee(1,0,-46),ee(1,0,-95),ee(1,0,-122),ee(1,-8,-97),ee(1,-8,-30),ee(1,-8,15),ee(1,1,35),ee(1,0,94),ee(1,0,130),ee(0,0,-100),ee(0,0,-55),ee(0,0,0),ee(0,0,77)],[0,1,6].flatMap((i,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(r=>ee(i,0,r,10)))];for(let i=0;i<3;i++){let[e,r,t,s]=Jr[i],a=Pi("finale-"+i,r,[6,1,0][i],e,[i===1?7:10,[150,210,280][i],i===2?1:0,i===2?3e3:0],t,s,7,49+i);a.gates=Tn[i],i===0&&(a.start=[0,16,-560],a.yaw=Math.PI),ge.push(a)}var Ze=ea.flatMap((i,e)=>i.map((r,t)=>{let s=Sn[t].slice();s[3]&&(s[3]+=Math.floor((s[3]||0)*e*.085));let a=[9,2,6,5,3,10,7][e],o=Ei[s[0]];return Pi("side-"+e+"-"+t,r,e,a,s,o,"That one goes on the wall at "+D[e].local+". Come by any time to beat it.")})),Ci=[...ge,...Ze];function _i(i){let e=i.points[0],r=i.points[1],t=n=>(e[0]-n.x)**2+(e[2]-n.z)**2,s=D.findIndex(n=>t(n)===Math.min(...D.map(t))),a=0;for(let n of JSON.stringify(i))a=Math.imul(a,31)+n.charCodeAt(0)|0;let o=Pi("custom-"+(a>>>0),i.name,s,0,[i.kind,i.seconds,i.kind===1?1:0,i.kind===1?i.target:0],Ei[i.kind],"New ink on the route map.");return o.gates=i.points.slice(1).map(([n,l,d])=>[n,l,d,5.2,0]),o.start=e,o.yaw=Math.atan2(r[0]-e[0],e[2]-r[2]),o}function Fi(i){if(!i||typeof i!="object")return!1;let e=i;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(r=>Array.isArray(r)&&r.length===3&&r.every(Number.isFinite)&&r[1]>=-4&&r[1]<=105&&D.some(t=>Math.abs(r[0]-t.x)<=144&&Math.abs(r[2]-t.z)<=144))}var zn='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function ta(i){return[...i.querySelectorAll(zn)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function ht(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function Wt(i){let e=ta(i),r=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];ht(r)}function ia(i,e){if(i instanceof HTMLSelectElement)return i.options.length&&(i.selectedIndex=(i.selectedIndex+e+i.length)%i.length,i.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(i instanceof HTMLInputElement&&(i.type==="range"||i.type==="number")){try{e>0?i.stepUp():i.stepDown()}catch{return!0}return i.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function kr(i,e,r){let t=ta(i),s=document.activeElement;if(!t.includes(s)){Wt(i);return}if(e&&ia(s,e))return;let a=s.getBoundingClientRect(),o=a.left+a.width/2,n=a.top+a.height/2,l=1/0,d;for(let p of t){if(p===s)continue;let m=p.getBoundingClientRect(),g=m.left+m.width/2,f=m.top+m.height/2,u=(g-o)*e+(f-n)*r;if(u<3)continue;let v=Math.abs(e?f-n:g-o),h=e?Math.max(a.top-m.bottom,m.top-a.bottom,0):Math.max(a.left-m.right,m.left-a.right,0),y=h===0,b=u+.28*v+h*(2.7+Math.min(1.7,h/u))+(y?0:36);b<l&&(l=b,d=p)}d&&ht(d)}function An(i){let e=document.activeElement;if(!i.contains(e)){Wt(i);return}if(e instanceof HTMLSelectElement){ia(e,1);return}e.click()}function Vt(i,e){(e.dx||e.dy)&&kr(i,e.dx,e.dy),V(e.edge,0)&&An(i)}function ra(i,e,r){e&&(i.scrollTop+=e*r*Math.max(580,i.clientHeight*1.72))}function $i(i){let e=i.parentElement,r=document.createElement("span");r.className="aim-mark",r.setAttribute("aria-hidden","true"),e.append(r);let t=.5,s=.5;function a(){r.style.left=i.offsetLeft+i.offsetWidth*t+"px",r.style.top=i.offsetTop+i.offsetHeight*s+"px"}return a(),{move(o,n,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),s=Math.min(1,Math.max(0,s+n*l*.885)),a(),[t,s]},get x(){return t},get y(){return s}}}var Ii=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let r=e.target.closest("button")?.dataset.key;r!==void 0&&this.type(r)}}open(e,r){this.target=r,this.original=r.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",r=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+r.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),ht(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),ht(this.target),this.target=void 0)}type(e){let r=this.target;if(r){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?r.value=Array.from(r.value).slice(0,-1).join(""):e==="Clear"?r.value="":(r.maxLength<0||r.value.length<r.maxLength)&&(r.value+=e==="Space"?" ":e),r.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(V(e.edge,1)?this.close(!0):V(e.edge,9)?this.close():V(e.edge,2)?this.type("Delete"):V(e.edge,3)?this.type("Space"):Vt(this.root,e),!0):!1}};function Di(i,e){let r=new TextEncoder().encode(JSON.stringify(e)),t="";for(let s of r)t+=String.fromCharCode(s);return"AC1-"+i+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function Bi(i,e){let r="AC1-"+i+"-",t=e.trim();if(!t.startsWith(r)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let s=atob(t.slice(r.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,a=>a.charCodeAt(0))))}var be=i=>String(i).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function qe(i){return Math.floor(i).toString().padStart(2,"0")}function Lt(i){return Math.floor(i/60)+":"+qe(Math.floor(i)%60)+"."+qe(i%1*100)}function Ui(i){let e=Math.ceil(Math.max(0,i));return Math.floor(e/60)+":"+qe(e%60)}var na=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],sa=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],oa=["Anton","Barlow Condensed","Barlow"],aa=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),wr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function qt(i){if(!i||typeof i!="object")return!1;let e=i;if(typeof e.name!="string"||e.name.length>28||!aa(e.bg)||!wr(e.media,sa.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let r=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(s=>s&&wr(s.tool,na.length)&&aa(s.ink)&&Number.isFinite(s.size)&&s.size>0&&s.size<=88&&(!("text"in s)||typeof s.text=="string"&&s.text.length<=36)&&(!("font"in s)||wr(s.font,3))&&Array.isArray(s.coords)&&s.coords.length>=4&&s.coords.length%2===0&&(r+=s.coords.length)<=7200&&s.coords.every(a=>Number.isFinite(a)&&a>=-256&&a<=512)))}function En(i,e,r,t,s){i.beginPath();for(let a=0;a<20;a++){let o=a*Math.PI/10-.19,n=a%2?.53:1;i.lineTo(e+Math.cos(o)*n*t,r+Math.sin(o)*n*s)}i.closePath(),i.fill()}function Rn(i,e){let r=e.coords,[t,s,a,o]=r,n=a-t,l=o-s;switch(i.save(),i.fillStyle=i.strokeStyle=e.ink,i.lineWidth=e.size,i.lineCap="round",i.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(i.globalCompositeOperation="destination-out"),i.beginPath(),i.moveTo(t,s);for(let d=2;d<r.length;d+=2)i.lineTo(r[d],r[d+1]);i.stroke(),r.length===4&&Math.hypot(n,l)<1&&(i.beginPath(),i.arc(t,s,e.size*.5,0,2*Math.PI),i.fill());break;case 2:i.beginPath(),i.ellipse(t,s,Math.abs(n)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),i.fill();break;case 3:i.fillRect(t,s,n||e.size*2,l||e.size*2);break;case 4:En(i,t,s,Math.abs(n)||e.size*2,Math.abs(l)||e.size*2);break;case 5:i.translate(t,s),i.scale((Math.abs(n)||e.size)/32,(Math.abs(l)||e.size)/32),i.beginPath(),i.moveTo(7,-39),i.lineTo(-30,9),i.lineTo(-3,7),i.lineTo(-16,47),i.lineTo(30,-11),i.lineTo(6,-8),i.lineTo(26,-39),i.fill();break;case 6:i.translate(t,s),i.rotate(Math.abs(n)>8?Math.atan2(l,n):0),i.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+oa[e.font||0]+'"',i.textAlign="center",i.textBaseline="middle",i.fillText(e.text||"AC",0,0,242);break}i.restore()}function Zt(i,e){let r=i.getContext("2d"),t=i.width/256;r.save(),r.resetTransform(),r.scale(t,t),r.clearRect(0,0,256,256),r.fillStyle=e.bg,r.fillRect(0,0,256,256);let s=document.createElement("canvas");s.width=s.height=i.width;let a=s.getContext("2d");a.scale(t,t);for(let o of e.layers)if(o.visible){a.clearRect(0,0,256,256);for(let n of o.marks)Rn(a,n);e.media===1&&(r.shadowColor="#fff",r.shadowBlur=t*3.8),e.media===4&&(r.shadowColor="#03edff",r.shadowBlur=t*9),r.drawImage(s,0,0,256,256)}if(r.shadowBlur=0,e.media===2){r.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let n=1;n<256;n+=4)r.beginPath(),r.arc(o,n,1.2,0,7),r.fill()}else if(e.media===3||e.media===5){r.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)r.fillRect(0,o,256,2)}else e.media===6&&(r.strokeStyle="#ffeb17",r.lineWidth=7,r.setLineDash([12,6]),r.strokeRect(6,6,244,244));r.restore()}function Gi(i=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][i%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][i%7],media:i%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:i%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1}]}]}}var Hi=(i,e)=>i.map((r,t)=>`<option value="${t}" ${t===e?"selected":""}>${be(r)}</option>`).join("");function la(i,e,r,t,s){let a=structuredClone(e),o=a.layers.length-1,n=0,l,d="#fff6e4",p=14,m="PRISM",g=1,f=[],u=[],v=()=>{f.push(structuredClone(a)),f.length>36&&f.shift(),u.length=0};i.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${be(a.name)}"><select aria-label="Style">${Hi(sa,a.media)}</select></div>
  <div class="ink-tools">${na.map((C,L)=>`<button data-tool="${L}">${C}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${Hi(oa,g)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${d}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${Mr.map((C,L)=>`<button data-color="${Qt(C)}" title="${Ni[L]}" aria-label="${Ni[L]}" style="background:${Qt(C)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let h=C=>i.querySelector(C),y=h("canvas"),b=h("output"),x=h("textarea"),S=h("[type=color]"),M=h('[aria-label="Print name"]'),T=h(".layers"),$=h("[aria-label=Style]"),H=h(".library");H.innerHTML=Hi([...r.map(C=>C.name),...Array.from({length:7},(C,L)=>"Sample \u2022 "+Gi(L).name)],0);let _=()=>{o=Math.min(o,a.layers.length-1),T.innerHTML=Hi(a.layers.map((C,L)=>"Layer "+(L+1)+(C.visible?"":" (hidden)")),o),M.value=a.name,$.value=String(a.media),h("[data-ink=visible]").textContent=a.layers[o].visible?"Hide":"Show",h(".words").hidden=n!==6;for(let C of i.querySelectorAll("[data-tool]"))C.setAttribute("aria-pressed",String(Number(C.dataset.tool)===n));for(let C of i.querySelectorAll("[data-color]"))C.setAttribute("aria-pressed",String(C.dataset.color===d));h("[data-ink=undo]").disabled=!f.length,h("[data-ink=redo]").disabled=!u.length,Zt(y,a)};M.oninput=()=>a.name=M.value,$.onchange=()=>{v(),a.media=+$.value,_()},S.oninput=()=>{d=S.value,_()},T.onchange=()=>{o=+T.value,_()};let k=h("[type=range]");k.oninput=()=>p=+k.value;let z=h("[aria-label=Caption]");z.oninput=()=>m=z.value;let E=h("[aria-label=Font]");E.onchange=()=>g=+E.value;let I=C=>{let L=y.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(C.clientX-L.left)/L.width))),Math.max(-48,Math.min(304,Math.round(256*(C.clientY-L.top)/L.height)))]},Q=$i(y),re=-1,ie=C=>{if(l)return;let L=a.layers[o];if(!L.visible){b.textContent="Show this layer to draw on it.";return}if(L.marks.length>=200||a.layers.flatMap(P=>P.marks).reduce((P,G)=>P+G.coords.length,0)>6300){b.textContent="This sheet is full. Try undoing a stroke.";return}v(),l={tool:n,ink:d,size:p,coords:[...C,...C]},n===6&&(l.text=m,l.font=g),L.marks.push(l),Zt(y,a)},ye=([C,L])=>{if(!l)return;let P=l.coords;if(l.tool===0||l.tool===7){if(P.length>=840||Math.hypot(C-P[P.length-2],L-P[P.length-1])<1.3)return;P.push(C,L)}else P[2]=C,P[3]=L;Zt(y,a)},de=()=>{re=-1,l=void 0,_()};return y.onpointerdown=C=>{C.preventDefault(),!l&&(y.setPointerCapture(C.pointerId),re=C.pointerId,ie(I(C)))},y.onpointermove=C=>{re===C.pointerId&&ye(I(C))},y.onlostpointercapture=C=>{re===C.pointerId&&de()},i.querySelector(".workshop").onclick=async C=>{let L=C.target.closest("button");if(!L||l)return;L.dataset.tool&&(n=+L.dataset.tool),L.dataset.color&&(S.value=d=L.dataset.color);let P=L.dataset.ink;if(P==="save"){a.name=a.name.trim()||"Bay print",qt(a)?s(a):b.textContent="This print is too large to save. Undo a few strokes.";return}if(P==="code"){let B=h(".exchange");B.hidden=!B.hidden,B.hidden||(x.value=Di("art",a),x.select())}if(P==="copy"){x.select();try{await navigator.clipboard.writeText(x.value),b.textContent="Art code copied."}catch{b.textContent="Use Copy on the selected code."}}if(P==="paste")try{let B=Bi("art",x.value);if(!qt(B))throw Error();v(),a=B,o=a.layers.length-1,b.textContent="Print loaded."}catch{b.textContent="That art code is invalid or incomplete."}if(P==="open"&&(v(),a=structuredClone(r[+H.value]||Gi(+H.value-r.length)),o=a.layers.length-1),P==="undo"&&f.length&&(u.push(a),a=f.pop()),P==="redo"&&u.length&&(f.push(a),a=u.pop()),P==="fill"&&(v(),a.bg=d),P==="clear"&&(v(),a.layers[o].marks=[]),P==="visible"){v();let B=a.layers[o];B.visible=!B.visible}P==="add"&&a.layers.length<6&&(v(),a.layers.push({visible:!0,marks:[]}),o=a.layers.length-1),P==="delete"&&a.layers.length>1&&(v(),a.layers.splice(o,1));let G=P==="up"?1:P==="down"?-1:0;G&&a.layers[o+G]&&(v(),a.layers.splice(o+G,0,a.layers.splice(o,1)[0]),o+=G),_()},_(),C=>{let L=Q.move(C.rx,C.ry,C.dt*(C.lt>.2?.24:1)).map(P=>Math.round(P*256));re===-1&&(V(C.edge,7)&&ie(L),l&&(V(C.bits,7)?ye(L):de()),V(C.edge,2)&&h("[data-ink=undo]").click(),V(C.edge,3)&&h("[data-ink=save]").click())}}var ji={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,smoothing:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},Mr=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Ni=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],Pe=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],ca={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},Pn=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function et(i){return ca[i]||Ni}var da=Pe.reduce((i,[e])=>i+et(e).length,0),Qt=i=>"#"+i.toString(16).padStart(6,"0");function Sr(i,e){if(i==="skin")return Pn[e];if(!ca[i])return Mr[e]}function ut(i,e){if(i==="skin"||i==="expression"||i==="eyes"||i==="style"||e<3||i==="graphic"&&e===15)return 0;let r=Pe.findIndex(([t])=>t===i);return Math.max(1,Math.round((e-2)*(.89+r%5*.27)+r%3))}function Wi(){return{v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...ji},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Lr="afterglow-circuit:1",Yt=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),ft=(i,e)=>typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<e,Xt=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0&&i<=Number.MAX_SAFE_INTEGER,Cn={difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],sensitivity:[.3,2.5,!0],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],deadzone:[4,38],steering:[.4,1.6,!0],touchScale:[85,115],touchOpacity:[35,100]};function _n(i,e){if(i==="renderer")return e==="webgl"||e==="auto"||e==="webgpu";let r=Cn[i];if(!r)return typeof e=="boolean";let[t,s,a]=r;return typeof e=="number"&&(a||Number.isInteger(e))&&e>=t&&e<=s}var Fn=new Set(Ci.map(i=>i.id));function In(i,e){if(!Fn.has(i)&&!/^custom-\d{1,10}$/.test(i)||!Yt(e)||!Xt(e.score)||!Xt(e.time)||!Xt(e.chain)||!ft(e.skater,pe.length))return!1;let r=e.splits;return r===void 0||Array.isArray(r)&&r.length<=96&&r.every((t,s)=>Xt(t)&&(!s||t>=r[s-1])&&t<=e.time+.05)}function Oi(i,e=!1){let r=JSON.parse(i);if(!Yt(r)||r.v!==1)throw Error("Unknown save format");let t=r,s=Wi(),a=l=>{if(!l&&e)throw Error("Incomplete or damaged save");return!!l};for(let l of["skater","total","best","far","minutes","latestZone","lastTrack"]){let d=t[l],p=l==="skater"?pe.length:l==="latestZone"?D.length:l==="lastTrack"?ve.length:0;a(p?ft(d,p):Xt(d))&&(s[l]=d)}function o(l,d,p){let m=t[l];if(!Array.isArray(m))return a(!1),[];let g=m.filter(p);return a(g.length===m.length&&g.length<=d),g.slice(-d)}s.chips=[...new Set(o("chips",126,l=>ft(l,126)))],s.visits=[...new Set(o("visits",7,l=>ft(l,7)))],s.seen=[...new Set(o("seen",7,l=>typeof l=="string"&&/^district-[0-6]$/.test(l)))],s.courses=o("courses",16,Fi),s.designs=o("designs",12,qt);function n(l){let d=t[l];return Yt(d)?Object.entries(d):(a(!1),[])}for(let[l,d]of n("murals"))String(+l)===l&&ft(+l,21)&&qt(d)?s.murals[l]=d:a(!1);for(let[l,d]of n("outfits")){if(String(+l)!==l||!ft(+l,pe.length)||!Yt(d)){a(!1);continue}let p={};for(let[m]of Pe)if(Object.hasOwn(d,m)){let g=d[m];ft(g,et(m).length)?p[m]=g:a(!1)}a(Object.keys(d).length===Object.keys(p).length),s.outfits[l]=p}for(let[l,d]of n("records"))if(In(l,d)){let{time:p,score:m,chain:g,skater:f,splits:u}=d;s.records[l]={time:p,score:m,chain:g,skater:f,...u?{splits:u}:{}}}else a(!1);if(Yt(t.settings))for(let l of Object.keys(ji))Object.hasOwn(t.settings,l)&&a(_n(l,t.settings[l]))&&Object.assign(s.settings,{[l]:t.settings[l]});else a(!1);return a(typeof t.story=="boolean")&&(s.story=t.story===!0),s}var St=class{data=Wi();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let r=this.storage.getItem(Lr);if(!r){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}this.data=Oi(r)}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Lr,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}restore(e){if(!this.storage)throw Error("This browser has disabled local saves.");let r=JSON.stringify(e),t=Oi(r,!0);this.storage.setItem(Lr,r),this.data=t,this.available=!0,this.error=""}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=ge.findIndex(r=>!this.data.records[r.id]);return e<0?ge.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(Xe),r=pe[this.active],t=r.colors;for(let[l,d]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[q[d]]=t[l];e[q.style]=r.fit[0],e[q.hat]=r.fit[1],e[q.bag]=r.fit[2],e[q.build]=r.fit[3],e[q.graphic]=this.active%8,e[q.trail]=t[5],e[q.gloves]=t[6];let[s,a,o,n]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[q.person]=this.active,e[q.cut]=s,e[q.hem]=a,e[q.expression]=o,e[q.pins]=n,(this.active===0||this.active===5)&&(e[q.shirt]=1447216),[0,7,10].includes(this.active)||(e[q.phones]=0),e[q.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[q.gear]=3);for(let[l]of Pe){let d=this.data.outfits[this.active]?.[l];Number.isInteger(d)&&d>=0&&d<et(l).length&&this.rep>=ut(l,d)&&(e[q[l]]=Sr(l,d)??d)}return e}apply(e,r){r.set(this.look);let[t,s,a,o,n,l]=pe[this.active].stats;e[c.push]=t,e[c.steer]=s,e[c.lift]=a,e[c.glide]=o,e[c.style]=n,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,r)=>[0,1,2].reduce((t,s)=>t|(this.data.murals[r*3+s]?1<<s:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var zr=[[c.x,32],[c.y,128],[c.z,32],[c.speed,384],[c.vy,384],[c.lean,5e3],[c.balance,5e3],[c.effort,8e3],[c.squash,8e3],[c.bail,8e3],[c.thrust,8e3],[c.nx,8e3],[c.nz,8e3],[c.grade_x,4e3],[c.grade_z,4e3],[c.recoil_x,5e3],[c.recoil_y,5e3],[c.recoil_z,5e3],[c.trick_left,4e3],[c.pose_time,4e3],[c.blend,16e3],[c.from_nx,8e3],[c.from_nz,8e3],[c.from_vy,384],[c.from_squash,8e3],[c.from_left,4e3],[c.from_duration,4e3],[c.prev_grade_x,4e3],[c.prev_grade_z,4e3]],Ar=[c.yaw,c.stride,c.spin,c.flip,c.from_yaw,c.from_turn,c.from_flip,c.from_stride,c.wheel_angle],Vi=[c.mode,c.trick,c.ledge,c.from_mode,c.from_trick],pt=zr.length+Ar.length+Vi.length,ha=Math.PI*2,Zi=20,Tr=1440*Zi*pt,ua=i=>i-ha*Math.round(i/ha),fa=i=>i?.version===2&&i.frames instanceof Int16Array&&i.frames.length>=pt&&i.frames.length<=Tr&&i.frames.length%pt===0&&i.outfit instanceof Uint32Array&&i.outfit.length===Xe.length&&i.outfit[q.person]<12&&i.outfit[q.style]<12&&i.outfit[q.build]<4&&(i.hz===10||i.hz===Zi)&&i.duration>0&&Number.isFinite(i.duration),qi=class{frames=new Int16Array(pt*Zi*24);n=0;append(e){if(this.n>=Tr)return;if(this.n===this.frames.length){let s=new Int16Array(Math.min(Tr,this.n*2));s.set(this.frames),this.frames=s}let r=this.frames,t=this.n;for(let[s,a]of zr)r[t++]=Math.min(32767,Math.max(-32767,Math.round(e[s]*a)));for(let s of Ar)r[t++]=Math.round(ua(e[s])*8192);for(let s of Vi)r[t++]=e[s];this.n=t}clip(e,r){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:r,hz:Zi}}};function $n(i,e,r){let t=i.frames,s=Math.max(0,e*i.hz),a=Math.floor(s),o=a*pt,n=o+pt;if(o>=t.length||e>i.duration)return!1;n>=t.length&&(n=o);let l=s-a;(Math.abs(t[o]-t[n])>108||Math.abs(t[o+1]-t[n+1])>480||Math.abs(t[o+2]-t[n+2])>108)&&(l=0),r[c.age]=e;let d=pt-Vi.length,p=t[o+d]!==t[n+d];for(let[m,g]of zr)r[m]=(t[o]+(t[n]-t[o])*l)/g,p&&m===c.blend&&(r[m]=1-l+t[n]/g*l),o++,n++;for(let m of Ar)r[m]=t[o]/8192+ua((t[n]-t[o])/8192)*l,o++,n++;for(let m of Vi)r[m]=t[p&&l>0||l>.5?n:o],o++,n++;return!0}var Dn;function pa(){return Dn??=new Promise((i,e)=>{let r=indexedDB.open("afterglow-runs",1);r.onupgradeneeded=()=>r.result.createObjectStore("tapes"),r.onsuccess=()=>i(r.result),r.onerror=()=>e(r.error),r.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function Bn(i){let e=await pa();return new Promise((r,t)=>{let s=e.transaction("tapes").objectStore("tapes").get(i);s.onsuccess=()=>r(s.result),s.onerror=()=>t(s.error)})}async function Un(i,e){let r=await pa();return new Promise((t,s)=>{let a=r.transaction("tapes","readwrite");a.oncomplete=()=>t(),a.onabort=()=>s(a.error),a.objectStore("tapes").put(e,i)})}var Qi=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new qi;serial=0;look;pose=new Float32Array(ke);current;recent;write;open(e,r,t){let s=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let a=n=>n&&this.serial===s&&fa(n)&&Math.abs(n.duration-t)<.001?(this.current=n,new Uint32Array(this.k.e.memory.buffer,this.look,Xe.length).set(n.outfit),!0):!1;if(this.recent?.id===e&&a(this.recent.clip))return;let o=()=>{if(this.serial===s)try{let n=r.storage?.getItem("afterglow:ghost:"+e);if(!n||n.length>7e5)return;let l=JSON.parse(n);if(!Array.isArray(l)||l.length>89e3||l.length%5||!l.every(Number.isFinite))return;let d=new Float32Array(ke),p=new qi;for(let m=0;m<l.length;m+=5)d[c.x]=l[m]/50,d[c.y]=l[m+1]/50,d[c.z]=l[m+2]/50,d[c.yaw]=l[m+3]/100,d[c.mode]=l[m+4],m>0&&(d[c.speed]=Math.min(33,Math.hypot(l[m]-l[m-5],l[m+2]-l[m-3])/5)),d[c.stride]+=d[c.speed]*.086,p.append(d);a({...p.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){o();return}Bn(e).then(n=>{a(n)||o()}).catch(o)}save(e,r,t){let s=this.tape.clip(this.k.outfit,t);fa(s)&&(this.recent={id:e,clip:s},!(typeof indexedDB>"u")&&(this.write=Un(e,s).then(()=>r.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{r.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,r,t){let s=this.pose;if(!this.current||!$n(this.current,t,s))return!1;let a=s[c.x],o=s[c.y],n=s[c.z],l=Math.hypot(a-r[c.x],o-r[c.y],n-r[c.z]);if(l<.73||l>94)return!1;let d=this.k.figure(s,this.look,l<16?1:0),p=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let m=0;m<d.length;m+=20)d[m+15]=24,d[m+18]=p;return e.add(d),l>1.45&&e.part(21,a,o+2.52,n,.34,.34,.15,7667711,12,t*3.5),!0}};var Hn=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function Yi(i,e){return Hn[i]?.[e-2]}var Gn=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],Xi=class{constructor(e,r){this.k=e;this.player=r;this.ghost=new Qi(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return Yi(e.zone,this.gate[4])}approach(e=this.approachStep){let r=this.event,t=this.guide?.via[e];if(!r||!t)return;let s=D[r.zone];return[s.x+t[0],t[2]??0,s.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,lr.length)}get pending(){return this.event!==void 0&&this.state[U.launch]===0}get gate(){return this.event?.gates[this.state[U.reached]]}start(e,r=!1){this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=r;let t=this.state;t.set(lr),t[U.kind]=e.kind,t[U.goal]=e.goal,t[U.target]=e.target,t[U.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[U.pressure]=this.player.settings.difficulty,t[U.rhythm]=ve[e.zone+7].bpm,t[U.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[U.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let s=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,s.length).set(s),this.count=e.gates.length;let a=this.player.data.records[e.id];this.ghost.open(e.id,this.player,this.count?a?.time:void 0),(r||e.kind===5)&&a&&a.time>0&&(t[U.limit]=a.time)}chip(e){this.newChips.add(e),this.state[U.chips]=this.newChips.size}tick(e,r){if(!this.event)return;let t=this.state;if(r&&(t[U.launch]=1),!t[U.launch])return;let s=t[U.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[U.reached]>s){this.approachStep=0;let a=t[U.elapsed],o=this.player.data.records[this.event.id]?.splits?.[s];this.splits[s]=a,o&&Number.isFinite(o)&&(this.gap=a-o,this.gapUntil=a+2)}t[U.reached]>s&&t[U.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let r=this.state;if(!r[U.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,s=r[U.outcome]===1,a=r[U.elapsed],o=Math.floor(this.k.rider[c.bank]),n=r[U.best_chain],l=t.records[e.id],d=s&&(!l||(e.gates.length>0?a<l.time:o>l.score)),p=this.player.rep;return d&&(t.records[e.id]={score:o,time:a,chain:n,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,a)),s&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:s,personal:d,why:s?e.ending:Gn[-r[U.outcome]-1],elapsed:a,score:o,chain:n,rep:this.player.rep-p}}describe(){let e=this.event,r=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,r[U.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+xr[e.goal]+" "+Math.floor(r[U.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-r[U.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(r[U.alert]*100)+"%"),t}draw(e,r,t,s=0){if(!this.event)return;let a=this.state,o=this.event,n=this.guide;if(n&&this.gate){let l=this.gate;Math.hypot(l[0]-r[c.x],l[2]-r[c.z])<12&&Math.abs(l[1]-r[c.y])<3.5&&(this.approachStep=n.via.length);for(let p=this.approachStep;p<n.via.length;p++){let[m,g,f]=this.approach(p);Math.hypot(m-r[c.x],f-r[c.z])<6.4&&Math.abs(r[c.y]-g)<6&&(this.approachStep=p+1)}let d=this.approach();if(d){let[p,m,g]=d,f=this.approach(this.approachStep+1)??l,u=Math.atan2(p-f[0],g-f[2]);for(let v of[-1,1]){let h=v*.43;e.part(0,p+Math.cos(u)*h,m+.53+.13*Math.sin(t*3),g-Math.sin(u)*h,1.36,.23,.36,3866603,12,u-v*.79)}e.part(7,p,m+.095,g,3,.46,3,3866603,12)}}for(let l=a[U.reached];l<Math.min(o.gates.length,a[U.reached]+3);l++){let[d,p,m]=o.gates[l],g=l===a[U.reached],f=p===-1?o.zone===6&&m<-475&&m>-675?16:0:p,u=g?16772096:2157311,v=Math.atan2(r[c.x]-d,r[c.z]-m),h=g?1.5:.79,y=f+2.1+Math.sin(t*4+l)*.21;if(e.part(21,d,y,m,h,h,.39,u,12,v,0,t*.88),e.part(7,d,f+.115,m,g?5.2:3.2,.52,g?5.2:3.2,u,12),g){for(let b of[-1,1])e.part(5,d+Math.cos(v)*b*2.77,f+1.87,m-Math.sin(v)*b*2.77,.09,3.78,.09,u,12);e.part(7,d,y,m,3.15,2.1,3.15,u,12,v,Math.PI/2)}}if(o.kind===7){let l=a[U.drone_x],d=a[U.drone_z],p=r[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,p,d,1.57,.73,.97,3418183),e.part(4,l,p,d,1.22,.24,1.22,16716604,12);for(let m of[-1,1])e.part(7,l+m,p+.16,d,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,r,a[U.elapsed]+Math.min(0,Math.max(-1/120,s)))}};var Ki=class{constructor(e,r){this.city=e;this.run=r}city;run;tiles=new Map;tile(e){let r=e.data.index,t=D[r];if(this.tiles.has(r))return this.tiles.get(r);let s=document.createElement("canvas");s.width=s.height=864;let a=s.getContext("2d");a.scale(3,3),a.translate(144-t.x,144-t.z),a.fillStyle="#373655",a.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let n of[0,1,2])for(let l=0;l<o.length;l+=8){let[d,p,m,g,f,u,v]=o.subarray(l,l+7);if(d>6||d===0||f*v>42800&&d!==3)continue;let h=d===3;if(n===(h?2:d===1?0:1))if(a.beginPath(),h)a.strokeStyle="#f4b724",a.lineWidth=.88,a.moveTo(p,g),a.lineTo(f,v),a.stroke();else if(d===1){if(m+u/2<.02)continue;a.fillStyle=u<1?"#494b71":u<4?"#807c9f":"#141431",a.fillRect(p-f/2,g-v/2,f,v),a.lineWidth=.37,a.strokeStyle="#8886ad",a.strokeRect(p-f/2,g-v/2,f,v)}else a.fillStyle=d===5?"#fff179":d===2?"#c070a0":"#687da7",a.fillRect(p-f/2,g-v/2,f,v)}return a.strokeStyle=t.color,a.lineWidth=.65,a.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(r,s),s}draw(e,r,t,s,a=-1,o){let n=e.getContext("2d"),l=e.width/2,d=a<0,p=d?r[c.x]:D[a].x,m=d?r[c.z]:D[a].z;n.save(),n.fillStyle="#0b5383",n.fillRect(0,0,e.width,e.height),n.translate(l,l),n.rotate(-s),n.scale(l/t,l/t),n.translate(-p,-m);let g=t/80,f=this.run.player,u=this.run.event;for(let v of this.city.zones.values()){let h=D[v.data.index];Math.abs(h.x-p)>144+t*1.5||Math.abs(h.z-m)>144+t*1.5||n.drawImage(this.tile(v),h.x-144,h.z-144,288,288)}for(let v of this.city.zones.values())for(let h of v.spots){if(Math.abs(p-h.x)>t*1.5||Math.abs(m-h.z)>t*1.5)continue;let y=h.zone*18+h.id;if(h.type===10){let b=f.data.murals[h.zone*3+h.id];n.save(),n.translate(h.x,h.z),n.rotate(.7854),n.lineWidth=g*1.1,n.strokeStyle="#0e1329",n.fillStyle=b?"#61ff82":"#16f8ed",n.fillRect(-g*4,-g*4,g*8,g*8),n.strokeRect(-g*4,-g*4,g*8,g*8),b||(n.fillStyle="#0e1329",n.fillRect(-1.81*g,-1.81*g,3.62*g,3.62*g)),n.restore()}else(u?.goal===11?this.run.newChips.has(y):f.data.chips.includes(y))||(n.fillStyle=h.type===12?"#fc62ca":"#fbfcfe",n.beginPath(),n.arc(h.x,h.z,g*(h.type===12?2.38:1.77),0,Math.PI*2),n.fill())}if(u){let v=this.run.state[U.reached];n.beginPath(),n.moveTo(r[c.x],r[c.z]);let h=this.run.guide;if(h){for(let b=this.run.approachStep;b<h.via.length;b++){let[x,,S]=this.run.approach(b);n.lineTo(x,S)}n.strokeStyle="#57ffe5",n.lineWidth=g*1.6,n.setLineDash([g*3,g*2]),n.stroke(),n.setLineDash([]);let y=this.run.approach(h.via.length-1);n.beginPath(),n.moveTo(y&&this.run.approach()?y[0]:r[c.x],y&&this.run.approach()?y[2]:r[c.z])}for(let y=v;y<u.gates.length;y++)n.lineTo(u.gates[y][0],u.gates[y][2]);n.strokeStyle="#ffef54",n.lineWidth=g*1.45,n.setLineDash([g*3,g*2]),n.stroke(),n.setLineDash([]);for(let y=v;y<u.gates.length;y++){let b=u.gates[y];n.beginPath(),n.arc(b[0],b[2],g*(y===v?5:2.4),0,Math.PI*2),n.fillStyle=y===v?"#ffeb00":"#38ccff",n.fill()}u.kind===7&&(n.fillStyle="#ff252e",n.beginPath(),n.arc(this.run.state[U.drone_x],this.run.state[U.drone_z],4*g,0,Math.PI*2),n.fill())}else o&&(n.beginPath(),n.arc(o[0],o[2],4.7*g,0,Math.PI*2),n.fillStyle="#ffea04",n.fill());n.translate(r[c.x],r[c.z]),n.rotate(r[c.yaw]),n.scale(g,g),n.beginPath(),n.moveTo(0,-11),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.lineJoin="round",n.strokeStyle="#111127",n.lineWidth=3,n.stroke(),n.fillStyle="#ffeb00",n.fill(),n.restore()}};function tt(i,e,r=1){let t=i.createGain();return t.gain.value=r,t.connect(e),t}var Ji=class{constructor(e,r){this.player=e;this.index=this.zone=r}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let r=this.ctx=new AudioContext({latencyHint:"interactive"}),t=r.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(r.destination),this.effects=tt(r,t,0),this.music=tt(r,t,0);let s=tt(r,this.music,.84),a=r.createBiquadFilter();a.type="highpass",a.frequency.value=740;let o=r.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=tt(r,this.music,0),this.ambience=tt(r,this.music,0);let n=r.createDelay(.5);n.delayTime.value=.18;let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=790,s.connect(a).connect(o).connect(this.lift),s.connect(n).connect(l).connect(this.ambience),this.analyze=r.createAnalyser(),this.analyze.fftSize=128,s.connect(this.analyze),this.decks=[0,1].map(()=>{let u=new Audio;u.preload="none",u.setAttribute("playsinline","");let v=tt(r,s,0);return r.createMediaElementSource(u).connect(v),u.onended=()=>{u===this.decks[this.side].media&&this.next(1,!1)},{media:u,volume:v}});let d=this.noise=r.createBuffer(1,2*r.sampleRate,r.sampleRate),p=d.getChannelData(0),m=317;for(let u=0;u<p.length;u++)m=Math.imul(m,1664525)+1013904223>>>0,p[u]=(m/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*u/r.sampleRate));let g=r.createBufferSource();g.buffer=d,g.loop=!0;let f=this.rumble=r.createBiquadFilter();f.type="bandpass",f.Q.value=1.8,this.wheels=tt(r,this.effects,0),g.connect(f).connect(this.wheels),g.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let r=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:r.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:r.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,r,t=!1){!t&&e===this.zone&&r===this.task||(this.zone=e,this.task=r,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(r?7:this.player.lights[e]===7?14:0))))}next(e,r=!0){r&&(this.manual=!0),this.tune(r||this.manual?(this.index+ve.length+e)%ve.length:(this.index+7)%ve.length)}tune(e,r=!1){if(e===this.index&&!r&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let s=this.decks[this.side];this.side=1-this.side;let a=this.decks[this.side],o=ve[e];a.media.src=Le("../radio/"+o.file+".mp3"),a.volume.gain.cancelScheduledValues(t.currentTime),a.volume.gain.setValueAtTime(0,t.currentTime);let n=this.side,l=++this.session;a.media.play().then(()=>{if(this.stopped||l!==this.session)return;let d=t.currentTime,p=r?.36:1.35;a.volume.gain.linearRampToValueAtTime(1,d+p),s.volume.gain.cancelScheduledValues(d),s.volume.gain.setValueAtTime(s.volume.gain.value,d),s.volume.gain.linearRampToValueAtTime(0,d+p),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&s.media.pause()},(p+.12)*1e3)}).catch(d=>{this.stopped||l!==this.session||n!==this.side||d.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,r,t,s=!1,a=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let n=tt(o,this.effects,0),l=o.currentTime;if(n.gain.linearRampToValueAtTime(.001,l),n.gain.linearRampToValueAtTime(r,l+.007),n.gain.exponentialRampToValueAtTime(1e-4,l+t),s){let d=o.createOscillator();d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(n),d.start(l),d.stop(l+t+.01)}else{let d=o.createBufferSource();d.buffer=this.noise;let p=o.createBiquadFilter();p.type="bandpass",p.Q.value=1.6,p.frequency.value=e,p.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(p).connect(n),d.start(l,Math.random()),d.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,r,t,s){let a=this.ctx;if(!a||this.fault||this.stopped||a.state!=="running")return;let o=a.currentTime,n=e[c.mode],l=J(e[c.speed]/26,0,1),d=n!==1&&n!==6;this.wheels.gain.setTargetAtTime(d?l*(n===2?.25:n===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(n===2?2630:n===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(s*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let p=this.decks[this.side].media;this.decks[1-this.side].media!==p&&p.duration-p.currentTime<1.68&&!p.paused&&this.next(1,!1),this.tempo+=r,d&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var er=class{constructor(e,r,t){this.hud=e;this.chase=r;let s=this.panel;s.id="photo",s.hidden=!0,s.setAttribute("aria-label","Photo mode"),e.host.append(s);let a=e.input.canvas;a.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.pointer=o.pointerId,this.lastX=o.clientX,this.lastY=o.clientY,a.setPointerCapture(o.pointerId),a.focus()}},{signal:t}),a.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),a.addEventListener("pointermove",o=>{if(!this.active||o.pointerId!==this.pointer)return;let n=(o.clientX-this.lastX)/a.clientWidth,l=(o.clientY-this.lastY)/a.clientHeight;this.lastX=o.clientX,this.lastY=o.clientY,o.buttons&2||o.shiftKey?(this.pan=J(this.pan-n*this.range*1.4,-12,12),this.lift=J(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=n*5.1,this.pitch=J(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),a.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=J(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),s.oninput=o=>{let n=o.target;if(n.dataset.param&&(Object.assign(this,{[n.dataset.param]:+n.value}),this.sync()),n.name==="weather"&&(this.weather=+n.value,this.dirty=!0),n.name==="subject"&&(this.subject=n.checked,this.dirty=!0),n.dataset.effect!==void 0){let l=1<<Number(n.dataset.effect);this.flags=n.checked?this.flags|l:this.flags&~l,this.dirty=!0}},s.onclick=o=>{let n=o.target.closest("button")?.dataset.photo;n==="close"&&this.exit(),n==="capture"&&this.capture(),n==="reset"&&this.open(),n==="grid"&&s.classList.toggle("thirds"),n==="hide"&&this.toggle(),n==="lens"&&s.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,r=this.hud,t=r.hints.run.player;r.radio.pause(!0),r.input.clear(),r.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=J(this.chase.arm,.9,14),this.yaw=this.chase.yaw+this.chase.bias,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let s=(a,o,n,l,d)=>`<label>${a} <input aria-label="${a}" type="range" data-param="${o}" min="${n}" max="${l}" step="${d}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${D[r.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${s("Distance","range",.75,45,.05)}${s("Height","lift",-1.5,15,.05)}${s("Pan","pan",-12,12,.05)}
    ${s("Field of view","fov",20,96,1)}${s("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${Ft.map((a,o)=>`<label>${a}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),r.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let r=e.dataset.param,t=this[r];e.value=String(t),e.nextElementSibling.textContent=r==="fov"?t+"\xB0":r==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=le(11,"Orbit")+le(6,"Out")+le(7,"In")+le(2,"Save")+le(3,"Hide")+le(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Tap to restore hidden controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(V(e.edge,1)||V(e.edge,9)){this.exit();return}V(e.edge,2)&&this.capture(),V(e.edge,3)&&this.toggle(),V(e.edge,8)&&this.open(),V(e.edge,5)&&this.panel.classList.toggle("with-lens"),V(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||Vt(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=J(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=J(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=J(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=J(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,r,t,s){let a=e.rider,o=Math.cos(this.yaw),n=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),d=a[c.x]-n*l+o*this.pan,p=a[c.z]+o*l+n*this.pan,m=a[c.y]+this.lift+this.range*Math.sin(this.pitch),g=e.frame(d,m,p,this.yaw,this.pitch,r,this.fov*Math.PI/180,Math.max(27,this.range*2));return g[40]=[t,0,.6,.48,1][this.weather],g[41]=[s,0,0,1,0][this.weather],g[42]=g[43]=0,g}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,r=t=>{let s=this.panel.querySelector("[role=status]");s&&(s.textContent=t)};r("Printing\u2026"),e.toBlob(t=>{if(!t){r("Could not save this frame.");return}let s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="prism-bay-"+Date.now()+".png",a.click(),r("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(s),6e3)},"image/png")}};function ma(){return!document.querySelector("meta[name=afterglow-offline]")||!("serviceWorker"in navigator)?"":'<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download\u2026</p><button id="pack-city" disabled>Download city + radio</button>'}function ga(i){let e=i.querySelector("#pack-status"),r=i.querySelector("#pack-city");if(!e||!r)return;let t=!1;function s(o){t=o,r.disabled=!1,e.textContent=o?"All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.":"Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.",r.textContent=o?"Remove offline download":"Download city + radio"}async function a(o){let n=r,l=e;n.disabled=!0;let d=()=>{n.disabled=!1,l.textContent="The offline download is unavailable. Check the connection and free space, then try again."},p=setTimeout(d,12e3),m=new MessageChannel;try{let g=await navigator.serviceWorker.ready;if(!g.active||!n.isConnected){clearTimeout(p);return}m.port1.onmessage=({data:f})=>{clearTimeout(p),f.done?(p=setTimeout(d,6e4),l.textContent="Saving Prism Bay  \u2022  "+f.done+" / "+f.total):(m.port1.close(),f.error?d():s(f.ready))},g.active.postMessage(o,[m.port2])}catch{clearTimeout(p),d()}}r.onclick=()=>{e.textContent=t?"Removing the offline copy\u2026":"Preparing the city\u2026",a(t?"pack-clear":"pack-save")},a("pack-status")}function va(){let i=(r,t,s)=>`<i data-pad="${r}" style="left:${t/3.8}%;top:${s/2.1}%">${se(r)}</i>`,e=r=>{let t=Je[r];return`<span>${se(t.pad)} ${r}</span>`};return`<div class="diagram">
  <div>${e("manual")}${e("slide")}<span>${se(10)} Skate</span><span>${se(8)} Map</span></div>
  <figure aria-label="Xbox controller layout">
   <svg viewBox="0 0 380 210" role="img" aria-label="Left stick to skate, right stick to look, A to jump">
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
   ${i(0,293,108)}${i(1,318,83)}${i(2,268,83)}${i(3,293,59)}
   ${i(10,90,83)}${i(11,243,120)}
   ${i(8,160,76)}${i(9,220,76)}
   ${i(6,116,14)}${i(7,264,14)}
   ${i(4,69,27)}${i(5,311,27)}
  </figure>
  <div>${e("boost")}${e("special")}<span>${se(11)} Look</span><span>${se(9)} Menu</span></div>
 </div><div class="face-guide">${e("jump")}${e("spin")}${e("grab")}${e("flip")}</div>`}function ba(i,e){for(let r of i.querySelectorAll("[data-pad]")){let t=+r.dataset.pad;if((e.edge|e.released)&1<<t&&r.classList.toggle("down",V(e.bits,t)),t===10||t===11){let[s,a]=t===10?[e.x,e.y]:[e.rx,e.ry],o=s*32+"% "+a*32+"%";r.style.translate!==o&&(r.style.translate=o)}}}var Tt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore","Switchback"],ya=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],_e=i=>Math.floor(i).toLocaleString("en-US");var Nn={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Se=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Nn[i]}"/></svg>`,mt=i=>Le("../art/skater-"+i+".webp"),xa=(i,e)=>i.style.transform="scaleX("+J(e,0,1)+")";function ce(i,e){i.textContent!==e&&(i.textContent=e)}var On=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function jn(){return On.map(i=>{let e=Je[i],r=i==="boost"?Se("bolt"):i==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${i}" aria-label="${e.title}">${r}<span>${e.touch}</span></button>`}).join("")}var Wn=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],tr=class{constructor(e,r,t,s,a){this.host=e;this.input=r;this.radio=t;this.hints=s;this.atlas=a;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${Wn.map(([o,n,l])=>`<button title="${n}" aria-label="${n}" id="btn-${o}" data-cmd="${l}">${Se(o)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><small id="split" hidden></small><i id="job-command" aria-hidden="true">${se(13)}</i></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b><i id="map-command" aria-hidden="true">${se(8)}</i>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick" aria-label="Push up to skate, pull back to brake and move sideways to steer"><b></b><i>Auto</i></div>
    <div class="touch-actions">${jn()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let n=o.target.closest("[data-cmd]")?.dataset.cmd;n&&(r.unlock(),r.command(n))},this.el.querySelectorAll("[data-touch]").forEach(o=>r.touchButton(o,o.dataset.touch)),r.joystick(this.fields.stick),t.song=o=>this.record(o),s.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,r=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||r.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?se(9):Se("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",r.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,r.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,r.touchOpacity/100)))),this.fields.avatar.src=mt(e.active),this.host.classList.toggle("contrast",r.contrast),this.host.classList.toggle("reduce",r.reduced),this.fields["btn-sound"].innerHTML=Se(this.radio.muted?"mute":"sound")}record(e){let r=this.fields["on-air"];r.hidden=!1,this.musicTimer=3.72,r.querySelector("img").src=Le("../art/"+ve[e].art),r.querySelector("strong").textContent=ve[e].title}notice(e,r=3){ce(this.fields.notice,e),this.timer=r,this.fields.notice.hidden=!1}pop(e,r=!1){let t=this.fields.combo;t.hidden=!1,t.className=r?"lost":"",ce(t,e),this.hitTimer=1.05,t.getAnimations().forEach(s=>{s.currentTime=0,s.play()})}onZone(e,r=!1){ce(this.fields.district,D[e].name),this.zone=e,r||this.notice("Now skating  /  "+D[e].name,2.45)}guide(e){let r=this.hints.run,t=r.event,s=this.touch?"touch":this.input.device,a=o=>Mi(o,s);return this.touch?r.player.settings.hints?r.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&r.guide&&r.approach()&&e[c.speed]<2?r.guide.note:!t&&!this.hints.tracing&&this.hints.near<0&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":"":"":this.hints.near>=0?a("remix")+" Remix wall "+qe(this.hints.near+1):this.hints.tracing?a("gate")+" Drop gate   \u2022   "+(s==="xbox"?a("pause")+" Routes":"<kbd>U</kbd> Edit route"):r.player.settings.hints?e[c.mode]===6?a("jump")+" Pull up":r.pending?(s==="xbox"?Li(s)+" \u2191":"<kbd>W</kbd>")+" Push off to start the clock":r.guide&&r.approach()&&(e[c.speed]<2||r.state[U.elapsed]-r.state[U.last_touch]<6)?r.guide.note:t?.kind===8?a("jump")+" Jump on the pulse":t?.goal===3?a("manual")+" Hold for manual    "+(s==="xbox"?Li(s):"<kbd>A</kbd> <kbd>D</kbd>")+" Balance":t?.goal===7?"Build Flow, then hold "+a("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+a("grind")+" for assist":t?.goal===5?a("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?a("jump")+" Jump off   "+a("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?Li(s)+" Skate   "+a("jump")+" Jump   "+(s==="xbox"?a("grab")+" Grab   "+a("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?a("jump")+" Jump twice   "+a("grab")+" Grab   "+a("spin")+" Spin":this.hintTime<18?a("flip")+" Flip   "+a("special")+" Special   "+a("boost")+" Boost":this.hintTime<26?a("map")+" Map   "+a("reset")+" Reset   "+a("pause")+" Menu":"":""}draw(e,r,t,s,a,o){if(this.el.hidden=this.hide,this.hide)return;let n=this.fields,l=this.hints,d=l.run,p=this.radio,m=d.player,g=d.event,f=e[c.high_flow]>0,u=d.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,n["on-air"].hidden=this.musicTimer<=0||this.touch||!!g,n.stick.classList.toggle("cruising",this.input.cruising),n["job-command"].hidden=!!g||l.tracing,n["touch-e"].hidden=l.near<0,n["touch-p"].hidden=!l.tracing,n.notice.hidden=this.timer<=0,n.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(Tt[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+_e(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],xa(n.tank,e[c.flow]*.01),ce(n.drive,f?"On fire":"Flow"),n.tank.classList.toggle("full",f),ce(n.percent,Math.floor(e[c.flow])+"%"),ce(n.score,_e(e[c.bank])),ce(n.speed,String(Math.round(e[c.speed]*3.6))),ce(n.style,e[c.boosted]?"Boost":ya[e[c.mode]]),n.chain.hidden=e[c.combo]<=0,n.chain.hidden||(ce(n.pot,_e(e[c.combo])),ce(n.multi,"\xD7"+e[c.multiplier].toFixed(2)),ce(n.move,Tt[e[c.last]]+"  +"+_e(e[c.award])),xa(n.timer,e[c.expiry]/(2.25*e[c.tolerance]))),n.balance.hidden=![2,4].includes(e[c.mode])||m.settings.autoBalance,n.balance.hidden||(n.balance.querySelector("i").style.left=J(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(n.radar,e,55,r[36],-1,l.pin),n.compass.style.transform="rotate("+-r[36]+"rad) translateY(-415%) rotate("+r[36]+"rad)",this.mapWait=.08);let v=ge[m.stage];if(g?(ce(n.task,Ui(u[U.limit]-u[U.elapsed])+(d.pending?"  /  Ready":"")),ce(n.mission,g.title),ce(n["job-info"],d.describe()),n.job.classList.toggle("urgent",u[U.limit]-u[U.elapsed]<10)):(ce(n.task,l.tracing?"Recording":v?"Story  "+qe(m.stage+1)+" / 52":"Afterparty"),ce(n.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):v?.title||"Free roam"),ce(n["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),n.job.classList.remove("urgent")),n.split.hidden=!g||d.gapUntil<=u[U.elapsed],n.split.hidden||(n.split.classList.toggle("ahead",d.gap<=0),ce(n.split,(d.gap>0?"+":"\u2212")+Math.abs(d.gap).toFixed(2)+"s  /  ghost")),n.pulse.hidden=g?.kind!==8,!n.pulse.hidden){let x=u[U.elapsed]*u[U.rhythm]/60%1;n.pulse.querySelector("span").style.transform="scale("+(2.1-x*1.1)+")",n.pulse.classList.toggle("lit",x>.78||x<.22)}let h=d.approach(),y=h||l.target;if(n.arrow.classList.toggle("via",!!h),n.arrow.hidden=!y,y){let[x,S,M]=y,T=yr(Math.atan2(x-e[c.x],e[c.z]-M)-r[36]),$=Math.hypot(x-e[c.x],M-e[c.z]),H=S===-1?M<-475&&M>-675&&x>-110&&x<110?16:0:S,_=Xr(r,x,H+3.55,M),k=_.w>0&&_.x>.17&&_.x<.81&&_.y>.14&&_.y<.79;n.arrow.style.left=(k?_.x:J(.5+T*.31,.12,.88))*100+"%",n.arrow.style.top=(k?Math.max(.13,_.y-.045):.29)*100+"%",n.arrow.querySelector("b").style.transform="rotate("+(k?Math.PI:T)+"rad)",ce(n.arrow.querySelector("span"),(h?"Via  ":"")+Math.round($)+" m"+(S>=0&&S>e[c.y]+3?" \u2191":""))}let b=this.guide(e);b!==this.state&&(n.hint.innerHTML=b,this.state=b),n.hint.hidden=!b,n.stats.hidden=!this.profile,this.profile&&ce(n.stats,`${a}  /  ${s} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${d.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]}`)}};var ka=()=>new URL("../",import.meta.url).href,O=(i,e,r="")=>`<button class="${r}" data-act="${i}">${e}</button>`;function it(i,e,r,t){return`<label class="pref">${i}<select data-select="${t}" aria-label="${i}">${e.map((s,a)=>`<option value="${a}" ${r===a?"selected":""}>${be(s)}</option>`).join("")}</select></label>`}function Ne(i,e){return`<div class="head-row"><h2>${i}</h2><p>${e}</p></div>`}function wa(i,e,r){let t=e.data,s=pe[i.speaker],a=t.records[i.id],o=!!r,n=r?.win,l=i.index<0,d=i.index===51&&n,p=i.seconds*([1.55,1,.8][e.settings.difficulty]||1),m=Yi(i.zone,i.gates[0]?.[4])?.note??(i.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Ei[i.kind]),g=o?n?d?"Festival live!":r.personal?"Personal best":"Delivered":"Try another line":l?"Local event":i.chapter===7?"Finale":"Chapter "+(i.chapter+1)+" / "+Mt[i.chapter][0];return`<article class="conversation" style="--d:${D[i.zone].color}">
  <div class="caller"><img src="${mt(i.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${g}</span>
   <h2>${be(i.title)}</h2>
   <p class="talk">${n?be(i.ending):o?be(r.why)+". "+be(m):be(i.line)}</p>
   ${o?`<div class="results">${[["Time",Lt(r.elapsed)],["Score",_e(r.score)],["Chain",String(r.chain)],["Rep","+"+r.rep]].map(([f,u])=>`<div>${f}<strong>${u}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${D[i.zone].name}  /  ${Nt[i.kind]}  /  ${Ui(p)}</b>
   <strong>${Ot(i)}</strong>${i.line===m?"":"<p>"+m+"</p>"}</div>`}
   ${a?`<p class="pb">Best  \u2022  ${Lt(a.time)}   /   ${_e(a.score)} pts   /   ${pe[a.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&n&&!l&&ge[e.stage]?O("next","Next call \u2192","main-action"):""}
   ${O("start",o?"Retry":"Start ride \u2197",!n||l?"main-action":"soft")}
   ${a&&i.gates.length&&i.kind!==5?O("ghost","Race ghost"):""}
   ${O("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function Ma(){let i=(s,a,o,n)=>{let l=Je[s];return[a??l.title,o??l.label,se(l.pad),n??l.touch]},r=[["Push / brake","W / S",se(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance","A / D",se(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",se(11),"Swipe"],i("jump","Jump twice / kick off","Space"),i("boost","Boost with Flow"),i("slide","Drift / slide"),i("manual","Manual"),["Quick 180","S + Q",se(10)+" \u2193 + "+se(4),"Stick \u2193 + Slide"],i("grind","Grind assist"),i("grab",void 0,"J / Z"),i("spin",void 0,"K / X"),i("flip",void 0,"L / C"),i("special",void 0,"I / V"),i("reset","Retry / respawn","R","\u21BB"),i("remix","Paint / studio"),i("map"),i("story","Story call"),i("gate","Drop a gate"),["Change track","[ / ]",se(14)+se(15),"Settings"],i("pause")].map(s=>`<tr>${s.map(a=>"<td>"+a+"</td>").join("")}</tr>`).join(""),t=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return Ne("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${r}</tbody></table>
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${va()}
 <p>Click the left stick for extra rail assist and the right stick to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${t.map((s,a)=>`<tr><td>${s}</td>${[1,9,17,25].map(o=>"<td>"+Tt[o+a]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((s,a)=>`<tr><td>${s}</td>${[0,1,2,3].map(o=>"<td>"+Tt[43+a*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function La(i){let e=i.data,r=Pe.reduce((o,[n])=>o+et(n).filter((l,d)=>ut(n,d)<=i.rep).length,0),t=[["Story calls",i.stage+" / 52"],["Side events",Ze.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",i.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",r+" / "+da],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",_e(e.best)],["Points banked",_e(e.total)]],s=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",i.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",i.lights.every(o=>o===7),"Light every wall"],["Selector",i.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],a=Object.keys(e.records).reverse().map(o=>{let n=e.records[o],l=ge.find(d=>d.id===o)||Ze.find(d=>d.id===o);return`<tr><td>${l?be(l.title):"Custom line"}</td><td>${pe[n.skater]?.nick||"Local"}</td><td>${Lt(n.time)}</td><td>${_e(n.score)}</td></tr>`}).join("");return Ne("Your record",i.rep+" rep   /   "+(i.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,n])=>`<div><span>${o}</span><b>${n}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${s.map(([o,n,l])=>`<div class="${n?"won":""}"><b>${n?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${a?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${a}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function Sa(i,e,r){let t=i.settings,s=(l,d,p,m,g=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${p}" max="${m}" step="${g}" value="${t[d]}" data-set="${d}"><b>${t[d]}</b></span></label>`,a=(l,d)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[d]?"checked":""} data-set="${d}"></label>`,o=(l,d,p)=>it(l,p,Number(t[d]),"set-"+d),n=ve[e.index];return Ne("Settings",r+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${o("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${o("Rail assist","assist",["Manual only","Standard","Wide"])}
 ${a("Automatic balance","autoBalance")}
 ${a("Control hints","hints")}
 ${a("Touch controls","touch")}
 ${a("Touch auto-push","autoPush")}
 ${a("Right-hand joystick","stickRight")}
 ${s("Touch size (%)","touchScale",85,115,5)}
 ${s("Touch opacity (%)","touchOpacity",35,100,5)}
 ${s("Steering response","steering",.4,1.6,.05)}
 ${s("Camera sensitivity","sensitivity",.3,2.5,.1)}
 ${s("Stick dead zone (%)","deadzone",4,38)}
 ${a("Controller vibration","vibration")}
 ${a("Invert camera tilt","invert")}
 <h3>Display</h3>
 ${o("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${it("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${O("reload","Save & reload")}</div>
 ${a("Edge smoothing (Medium and up)","smoothing")}
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${s("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${s("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${Ft.map((l,d)=>`<label class="pref">${l}<input type="checkbox" data-fx="${d}" ${t.effects&1<<d?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${a("Reduce motion","reduced")}
 ${a("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${Le("../art/"+n.art)}" alt=""><div><b>${n.title}</b><p>${n.genre}</p>
 <div class="row">${O("previous",Se("back"))}${O("mute",Se(e.muted?"mute":"sound"))}${O("skip",Se("next"))}${O("auto","Auto DJ")}</div></div></div>
 ${s("Music","volume",0,100)}${s("Sound effects","fx",0,100)}
 ${it("Track",ve.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${O("fullscreen","Fullscreen")}${O("profiler","Telemetry")}${O("backup","Export save")}${O("restore","Import save")}${O("defaults","Defaults")}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Ghost recordings stay on this device.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${O("restoreCancel","Keep current save")}${O("restoreApply","Replace & reload")}</div></div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p>${ma()}</div>
 </div>`}function Ta(i,e){let r=i.hints.run,t=r.player,s=r.event,a=t.stage,o=ge[a],n=s||o||Ze[e*15],l=D[e];return Ne("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${mt(t.active)}" alt=""><b>${pe[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${s?"In progress":o?"Next story call   /   "+qe(a+1):"Afterparty  /  Local event"}</span>
  <h2>${be(n.title)}</h2><p>${D[n.zone].name}   \u2022   ${Ot(n)}</p>
  <div class="row">${O("resume","Resume \u2197","main-action")}${s?O("restart","Retry")+O("quit","Leave event"):O(o?"next":"local","View call")}</div>
  <h3>${r.guide?"Suggested approach":"Locals say"}</h3><p>${r.guide?.note??l.guide}</p>
  <div class="row">${O("help","Controls")}${O("reset","Respawn")}${O("photo","Photo mode")}${O("fullscreen","Fullscreen")}<a class="btn" href="${ka()}">Exit to site \u2197</a></div>
  </div></div>`}function za(i,e){let r=D[e],t=i.hints.run.player,s=t.lights[e];return Ne(r.name,r.local+"   /   "+r.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(a=>a<0?"<div></div>":`<button style="--d:${D[a].color}" data-act="zone-${a}" aria-pressed="${a===e}">${D[a].name}</button>`).join("")}</div>
  <p>${r.bio}</p><p class="map-progress">${t.data.chips.filter(a=>Math.floor(a/18)===e).length}/18 chips   \u2022   ${Ze.filter(a=>a.zone===e&&t.data.records[a.id]).length}/15 local events</p>
  <div class="row">${O("warp",i.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?O("pier","Breakwater \u2197"):""}${O("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${jt[e].map((a,o)=>O("pin-"+o,(s&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(a[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function Aa(i,e,r,t){let s=t?Ze.filter(a=>a.zone===e):ge.filter(a=>a.chapter===r);return Ne("Dispatch",qe(i.stage)+" / 52 story calls   \u2022   "+Ze.filter(a=>i.data.records[a.id]).length+" / 105 local events")+`<div class="row shelf">${O("story","Story",t?"":"on")}${O("side","Local events",t?"on":"")}
 ${t?it("District",D.map(a=>a.name),e,"events"):it("Chapter",[...Mt.map(([a],o)=>o+1+"   "+a),"8   The festival"],r,"chapter")}</div>
 <div class="jobs">${s.map(a=>{let o=i.data.records[a.id];return`<button data-act="job-${a.id}" ${!t&&a.index>i.stage?"disabled":""}>
   <img src="${mt(a.speaker)}" alt=""><span><small>${Nt[a.kind]}   /   ${D[a.zone].name}</small><strong>${be(a.title)}</strong></span>
   <span class="description">${Ot(a)}</span><b>${o?"\u2605 "+Lt(o.time):!t&&a.index>i.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function Ea(i,e,r){let t=i.active,s=pe[t],a=Pe[e][0],o=i.data.outfits[t]?.[a],n=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Se("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,d)=>`<button data-act="focus-${d}" aria-pressed="${d===r}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Se("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${s.name}</h2><span>${s.role}   /   ${i.rep} rep</span></div>
   <p>\u201C${s.line}\u201D</p>
   <div class="faces">${pe.map((l,d)=>`<button data-act="skater-${d}" aria-pressed="${t===d}" aria-label="${l.name}" title="${l.name}"><img src="${mt(d)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${s.stats.map((l,d)=>`<div>${n[d]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${it("Customize",Pe.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${et(a).map((l,d)=>{let p=Sr(a,d),m=ut(a,d);return`<button title="${l}${m>i.rep?" \u2022 "+m+" rep":""}" aria-label="${l}" data-act="wear-${d}" aria-pressed="${d===o}" ${m>i.rep?"disabled":""} style="${p?"background:"+Qt(p):""}">${p?"":l}${m>i.rep?"<span>"+m+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":et(a)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${O("resume","Skate \u2197","main-action")}${O("factory","Original fit")}${O("patch","My print")}</div>
  </div></div>`}function Ra(i){let e=i.hints,r=e.run.player,t=e.tracing&&e.draft.length;return Ne("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${Mi("gate",i.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?O("resume","Keep marking \u2197","main-action")+O("remove","Undo gate")+O("cancel","Discard"):O("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${r.data.courses.length+1}"></label>
 ${it("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${O("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${O("import","Load route")}${O("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${r.data.courses.map((s,a)=>{let o=_i(s);return`<div class="saved-line"><strong>${be(s.name)}</strong><span>${Nt[s.kind]} \u2022 ${o.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${O("run-"+a,"Ride")}${O("code-"+a,"Share")}${O("delete-"+a,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var Kt=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],ir=class{constructor(e,r){this.hud=e;this.host=r;this.box=e.dialog,this.player=e.hints.run.player,this.box.onclick=t=>{let s=t.target.closest("[data-act]");if(s){this.act(s.dataset.act,s);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let s=t.target;s.dataset.select&&this.select(s.dataset.select,+s.value)},this.box.oninput=t=>{let s=t.target;if(s.dataset.fx!==void 0){let o=1<<Number(s.dataset.fx),n=this.player.settings;n.effects=s.checked?n.effects|o:n.effects&~o,this.host.set()}let a=s.dataset.set;if(a){let o=s.type==="checkbox"?s.checked:+s.value;Object.assign(this.player.settings,{[a]:o}),s.nextElementSibling&&(s.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new Ii;incoming;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let r=this.box.querySelector("#model")?.getBoundingClientRect();if(r&&r.width&&r.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),s=Math.max(0,t.top-r.top),a=r.height-Math.max(0,r.bottom-t.bottom);e.style.cssText=`top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${s}px,100% ${s}px,96% ${Math.max(s,a)}px,0% ${Math.max(s,a)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,r=!1){if(this.busy)return;this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),r||(this.confirmation="");let t=this.box.querySelector(".menu-body"),s=t&&r?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.incoming=void 0,this.tab=e,this.mapPin=this.painting=void 0;let a=r&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,n="";switch(e){case"Ride":n=Ta(this.hud,this.playerZone);break;case"Map":n=za(this.hud,this.zone);break;case"Jobs":n=Aa(o,this.zone,this.chapter,this.side);break;case"Crew":n=Ea(o,this.slot,this.zoom);break;case"Studio":n=Ne("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+D[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":n=Ra(this.hud);break;case"Records":n=La(o);break;case"Settings":n=Sa(o,this.hud.radio,this.host.renderer());break;case"Help":n=Ma();break;case"Call":n=wa(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${Le("../art/ac.webp")}">
   <nav aria-label="Game menu">${Kt.map(p=>`<button data-act="tab-${p}" aria-pressed="${p===e}">${p}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Se("close")}</button>
  </div><div class="menu-body" data-page="${e}">${n}</div><footer class="pad-guide"></footer></div>`;let l=p=>this.box.querySelector(p);if(l(".menu-body").scrollTop=a,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Settings"&&ga(this.box),e==="Crew"){let p=l("#model"),m,g=0,f=0;p.onpointerdown=u=>{m!==void 0||u.button!==0||(m=u.pointerId,p.setPointerCapture(m),g=u.clientX,f=u.clientY)},p.onpointermove=u=>{m===u.pointerId&&(this.angle-=(u.clientX-g)*Math.PI*1.8/p.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(u.clientY-f)*.006)),g=u.clientX,f=u.clientY)},p.onlostpointercapture=()=>{m=void 0},p.onkeydown=u=>{u.code.startsWith("Arrow")&&(u.preventDefault(),u.stopPropagation(),u.code==="ArrowLeft"&&(this.angle-=.17),u.code==="ArrowRight"&&(this.angle+=.17),u.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),u.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let p=this.markers.near,m=o.data.murals[p]||o.data.designs.at(-1)||Gi(this.playerZone);this.painting=la(l("#ink-panel"),m,o.data.designs,p,g=>{this.host.print(g,p),this.close()})}this.mode(this.hud.input.device),this.canvas();let d=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(r&&s>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let p=l(".menu-body").querySelectorAll("button,input,select,textarea")[s];p&&!p.matches(":disabled")&&p.focus({preventScroll:!0})}else this.hud.input.gamepad?Wt(l(".menu-body")):r||d?.focus({preventScroll:!0})}mode(e){if(this.box.dataset.device=e,!this.open)return;let r=this.box.querySelector("[data-pen-help]");r&&(r.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),s=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&s){let a=this.tab==="Studio"?le(11,"Aim")+le(7,"Draw")+le(2,"Undo")+le(3,"Save"):this.tab==="Crew"?le(11,"Rotate")+le(3,"Zoom"):this.tab==="Map"?le(11,"Aim")+le(2,"Pin"):le(11,"Scroll");t.innerHTML=le(4,"")+le(5,"Tabs")+a+le(0,"Select")+le(1,"Back"),s.contains(document.activeElement)||Wt(s)}}navigate(e){if(this.busy||!this.open||this.board.navigate(e))return;if(V(e.edge,9)||V(e.edge,1)){this.tab==="Call"&&V(e.edge,1)?this.show("Jobs"):this.close();return}if(V(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(V(e.edge,4)||V(e.edge,5)){let s=V(e.edge,4)?-1:1,a=this.tab==="Call"?"Jobs":this.tab;this.show(Kt[(Kt.indexOf(a)+Kt.length+s)%Kt.length]);return}let r=this.box.querySelector(".menu-body");if(this.tab==="Help"&&ba(r,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),V(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[s,a]=this.mapPin.move(e.rx,e.ry,e.dt);if(V(e.edge,2)){let o=D[this.zone];this.markers.setPin(o.x+(s-.5)*288,-1,o.z+(a-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else ra(r,e.ry,e.dt);let t=document.activeElement;if(V(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}Vt(r,e)}map(){let e=this.box.querySelector("canvas"),r=D[this.zone],t=this.zone,s=this.hud.atlas;this.mapPin=$i(e),e.onclick=a=>{let o=e.getBoundingClientRect();this.markers.setPin(r.x+((a.clientX-o.x)/o.width-.5)*288,-1,r.z+((a.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",s.city.load(t).then(()=>{e.isConnected&&(s.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,r){this.event=e,this.result=r,this.show("Call")}next(){let e=ge[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,r){let t=this.player.settings;if(e==="chapter"&&(this.chapter=r,this.show("Jobs")),e==="events"&&(this.zone=r,this.show("Jobs")),e==="slot"){this.slot=r;let s=Pe[r][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(s)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(s)?2:["boots","wheels"].includes(s)?3:0,this.angle=["graphic","bag"].includes(s)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(r),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=r!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][r],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:r}),this.host.set())}async act(e,r){if(this.busy)return;let t=this.hud,s=this.markers,a=this.player,o=a.data,n=this.run,l=t.radio,[d,p]=e.split("-"),m=+p,g=f=>this.box.querySelector(f);if(d==="tab"){this.show(p);return}if(d==="job"){let f=Ci.find(u=>u.id===e.slice(4));f&&(f.index<0||f.index<=a.stage)&&this.call(f);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(d)){let f=o.courses[m],u=g("output"),v=g("textarea");if(d==="record"){s.tracing=!0,s.draft=[],n.event=void 0,s.add(n.k.rider),this.close();return}if(d==="run"){this.call(_i(f));return}if(d==="code"){v.value=Di("line",f),v.select(),u.textContent="Share this code to send your route.";return}if(d==="copy"){if(!v.value){u.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),u.textContent="Route code copied."}catch{u.textContent="Use Copy on the selected code."}return}if(d==="remove"&&s.draft.length>1&&s.draft.pop(),d==="cancel"&&(s.tracing=!1,s.draft=[]),d==="delete"){if(this.confirmation!==e){this.confirmation=e,r.textContent="Confirm removal";return}o.courses.splice(m,1),this.confirmation=""}if(d==="import"||d==="store"){if(o.courses.length>=16){u.textContent="Your book is full. Save a code, then remove one line.";return}let h;if(d==="import")try{h=Bi("line",v.value)}catch{}else{if(s.draft.length<2){u.textContent="Drop one checkpoint after your starting point.";return}let b=x=>g(x).value;h={name:b("#route-name").trim(),points:s.draft,seconds:+b("#limit"),target:+b("#points"),kind:[0,1,2,5][+b("[data-select=kind]")]}}if(!Fi(h)){u.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let y={name:h.name,points:h.points,seconds:h.seconds,target:h.target,kind:h.kind};o.courses.push(y),d==="store"&&(s.tracing=!1,s.draft=[])}a.save(),this.show("Routes",!0);return}switch(d){case"resume":this.close();break;case"reset":case"restart":this.host.go(n.event?.zone??this.playerZone,n.event,n.replay);break;case"quit":n.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,d==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=m,this.show("Map",!0);break;case"story":case"side":this.side=d==="side",this.show("Jobs");break;case"pin":s.pin=jt[this.zone][m],this.close(),t.notice("Remix wall pinned  /  "+D[this.zone].name);break;case"focus":{this.zoom=m,this.elevation=m===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((f,u)=>f.setAttribute("aria-pressed",String(m===u)));break}case"left":case"right":this.angle+=d==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{d==="skater"&&(o.skater=m,this.angle=2.85);let f=o.outfits[a.active]??={};if(d==="factory"&&(o.outfits[a.active]={}),d==="patch"){if(!o.designs.length){this.show("Studio");return}f.graphic=15,this.angle=.21,this.zoom=2}if(d==="wear"){let u=Pe[this.slot][0];if(ut(u,m)>a.rep)return;f[u]===m?delete f[u]:f[u]=m,(u==="graphic"||u==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!n.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(d==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,g("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let f=document.createElement("a");f.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),f.download="prism-bay-save.json",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),2e3);break}case"restore":{let f=g("#save-file"),u=g("#setting-note"),v=g("#save-check");this.incoming=void 0,v.hidden=!0,f.value="",f.onchange=async()=>{let h=f.files?.[0];if(h)try{if(h.size>6*1024*1024)throw Error();let y=Oi(await h.text(),!0);if(!f.isConnected||h!==f.files?.[0])return;this.incoming=y;let b=ge.filter(x=>y.records[x.id]).length;g("#save-info").textContent=b+" story calls, "+y.chips.length+" chips and "+Object.keys(y.murals).length+" murals. Export the current save first if you want to keep it.",u.textContent="",v.hidden=!1,ht(v.querySelector("button"))}catch{u.textContent="That file is incomplete or incompatible. Your current save is unchanged."}},f.click();break}case"restoreCancel":{this.incoming=void 0,g("#save-check").hidden=!0,ht(g("[data-act=restore]"));break}case"restoreApply":{if(!this.incoming)break;try{a.restore(this.incoming)}catch{g("#setting-note").textContent="Could not store this save. Check the space available on this device.";break}this.busy=!0,location.hash&&history.replaceState(null,"",location.pathname+location.search),location.reload();break}case"defaults":o.settings={...ji},this.host.set(),this.show("Settings",!0);break;case"reload":a.save(),location.reload();break}}command(e){if(this.busy)return;let r=this.hud,t=this.run,s=r.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){r.profile=!r.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.close();return}if(e.startsWith("Arrow")){kr(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&r.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":r.hide=!r.hide,r.el.hidden=r.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":s.toggle(),r.settings(),r.notice(s.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":s.next(e==="BracketLeft"?-1:1);break}}};var rr=class{constructor(e,r,t){this.city=e;this.run=r;this.sparks=t;for(let s of r.player.data.chips)this.collected.add(s)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,r,t,s=5,a=0){this.pin=[e,r,t,s,a]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let r=this.draft[this.draft.length-1];if(r&&Math.hypot(r[0]-e[c.x],r[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,r,t){let s=this.run,a=s.player,o=!this.collected.has(r);if(s.k.e.ac_reward(s.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),s.event?.goal===11&&s.chip(r),!o)return;this.collected.add(r),a.data.chips.push(r);let n=a.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+a.secrets+" of 21"):(n<=1||n%5===0)&&this.notify("Vinyl chips  /  "+n+" of 126   +1 rep"),a.save()}sample(e,r,t,s,a){this.near=-1,this.venue=0;let o=r[c.x],n=r[c.y],l=r[c.z],d=this.run,p=d.player,m=d.event?.goal===11,g=D[a],f=Math.hypot(o-g.x-5,l-g.z-94);if(p.lights[a]&&(this.venue=Math.max(0,1-f/32)),this.pin&&!d.event){let[u,v,h,y,b]=this.pin;if(Math.hypot(o-u,l-h)<=y&&(v===-1||Math.abs(n-v)<3.5))this.notify(b?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let x=v===-1?0:v;e.part(7,u,x+.15,h,4.5,.3,4.5,16771840,12),e.part(21,u,x+2.1+Math.sin(t*3)*.17,h,1.22,1.22,.24,16771840,12,t)}}for(let u of this.city.active){let v=u.x-o,h=u.z-l,y=u.y-n;if(Math.abs(v)>99||Math.abs(h)>99)continue;let b=v*v+h*h;if(u.type===10){let _=u.zone*3+u.id;b<40&&Math.abs(y)<3.48&&(this.near=_);let k=p.data.murals[_],z=t*2.2+_;k&&((k.media===5||k.media===3)&&(e.part(21,u.x,u.y+2.72+.27*Math.sin(z),u.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(z)),e.part(7,u.x,u.y+1.8,u.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(z)*.29)),b<35&&s>0&&r[c.speed]>7&&r[c.risk_cd]===0&&(d.k.e.ac_reward(d.k.p,55,115),r[c.risk_cd]=2.5));continue}let x=u.zone*18+u.id;if(m?d.newChips.has(x):this.collected.has(x))continue;if(b<3.44&&Math.abs(y-.95)<1.98&&s>0){this.collect(u,x,r);continue}let S=u.y+Math.sin(t*2.6+u.id)*.115,M=Math.atan2(o-u.x,l-u.z)+Math.sin(t*2.5+u.id*.77)*.92,T=u.type===12?16729783:16771606;e.part(6,u.x,S,u.z,.81,.081,.81,1053481,0,M,Math.PI/2),e.part(7,u.x,S,u.z,.81,.82,.81,T,12,M,Math.PI/2);let $=u.z+.056*Math.cos(M),H=u.x+.056*Math.sin(M);e.part(21,H,S,$,.403,.403,.045,T,12,M,0,t*1.2),b<180&&e.part(7,u.x,u.y-.85,u.z,.84,.43,.84,T,5)}if(this.tracing)for(let[u,v,h]of this.draft)e.part(7,u,v+.15,h,4.2,.46,4.2,1834990,12)}};function Er(i,e,r,t,s,a){let o=i.rider,n,l=o.slice();o.set(ke),o[c.yaw]=s.angle,o[c.age]=a;let d=i.figure();e.add(d),i.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let p=s.zoom,m=s.elevation,g=Math.max([3.42,.984,1.91,1.35][p],[1.72,.99,1.73,1.36][p]*t/r),f=0,u=[1.105,1.834,1.33,.384][p],v=0;if(p===1){for(let h=0;h<d.length;h+=20)if(d[h+15]===18){f=d[h+3],u=d[h+7]+.041,v=d[h+11];break}}return n=i.frame(f,u+Math.sin(m)*g,v+Math.cos(m)*g,0,m,r/t,.741,4),n[40]=n[41]=n[42]=0,n}async function Vn(i,e){let[r,t,s]=await Promise.all([xt.load(),fi(),yi()]);if(e.aborted)return;let a;try{a=await pi(i,t,s)}catch{}let o=a||gi(i,t,s);if(e.aborted){o.dispose();return}let n=new kt,l=new St;l.data=Wi();let d=ni(o,s),p=matchMedia("(prefers-reduced-motion: reduce)"),m=-1e3,g=0,f=!1,u=-1,v={angle:2.85,elevation:.045,zoom:0},h=!0;function y(S){if(e.aborted||!f||(g=requestAnimationFrame(y),!h&&(p.matches||S-m<(o.software?80:31)))||u<0)return;h=!1,m=S;let M=i.clientWidth,T=i.clientHeight;if(!M||!T)return;let $=Math.min(o.software?1:2,(o.software?576:1160)/Math.max(M,T)),H=Math.round(M*$),_=Math.round(T*$);(i.width!==H||i.height!==_)&&(i.width=H,i.height=_),n.clear();let k=p.matches?0:S*.001,z=Er(r,n,H,_,v,k);z[35]=k,z[44]=H,z[45]=_,z[46]=o.software?512:1536,z[47]=1,si(z,l.settings,o.software?1:3,!0),o.draw(z,n)}let b=new IntersectionObserver(S=>{f=S.at(-1).isIntersecting,cancelAnimationFrame(g),f&&(h=!0,g=requestAnimationFrame(y))}),x=new ResizeObserver(()=>{h=!0});return b.observe(i),x.observe(i),e.addEventListener("abort",()=>{cancelAnimationFrame(g),b.disconnect(),x.disconnect(),o.dispose()},{once:!0}),(S,M)=>{e.aborted||!pe[S]||(S!==u&&(u=S,l.data.skater=S,l.apply(r.rider,r.outfit),d(r.outfit)),Object.assign(v,M),h=!0)}}var Jt=1/120;async function Tc(i){let e=i.querySelector("#stage"),r=i.querySelector("#ui"),t=i.querySelector("#loader"),s=(w,A)=>{t.hidden=!1,t.querySelector("output").textContent=A,t.querySelector("progress").value=w};s(8,"Threading the wheel frames\u2026");let a=new St,o=new li,n=a.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(n.skater=Number(l[1]));let d=location.hash==="#breakwater",p=d?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??n.latestZone),m=12,g=async(w,A)=>{let W=await w;return s(m+=15,A),W},[f,u,,v]=await Promise.all([g(xt.load(),"Checking the bearings\u2026"),g(fi(),"Fitting the skates\u2026"),g(o.load(p),"Opening "+D[p].name+"\u2026"),g(yi(),"Hanging the signs\u2026")]),h=new di(f),y=new hi,b=new Xi(f,a),x=new Ji(a,p),S=new Ki(o,b),M=new rr(o,b,y),T=new kt,$=new Ai,H=new AbortController,_=new xi,k=new Ut,z=new Ut,E=new Ti(e,H.signal),I=new tr(r,E,x,M,S),Q=(w,A)=>{v[w].getContext("2d").resetTransform(),Zt(v[w],A)};for(let[w,A]of Object.entries(n.murals))Q(+w+48,A);n.designs.length&&Q(47,n.designs.at(-1)),s(81,"Preparing lights and outlines\u2026");let re;if(a.settings.renderer!=="webgl")try{re=await pi(e,u,v,a.settings.renderer==="webgpu")}catch(w){console.warn("WebGPU setup failed. Retrying with WebGL 2.",w)}!re&&a.settings.renderer==="webgpu"&&I.notice("WebGPU unavailable \u2022 using WebGL 2",5);let ie=re||gi(e,u,v),ye=ni(ie,v),de=ie.software,C=0,L=p,P=0,G=0,B=performance.now(),j=0,ae=0,Y=0,fe=0,he=0,xe=!1,Te=0,ze=0,oe=0,Ae=a.lights,Fe=[...Ri(p),0],Ee=0,Qe=()=>{let w=f.rider;n.total+=Math.max(0,w[c.bank]-ze),ze=w[c.bank],n.best=Math.max(n.best,w[c.best]),n.far+=Math.max(0,w[c.distance]-oe),oe=w[c.distance]},zt=()=>{let w=a.settings;a.apply(f.rider,f.outfit),ye(f.outfit),E.invert=w.invert,E.sensitivity=w.sensitivity,E.reader.dead=J(w.deadzone*.01,.04,.38),E.turnRate=J(w.steering,.4,1.6),E.vibration=w.vibration&&!w.reduced,E.autoPush=w.autoPush,$.fov=w.fov,$.reduced=w.reduced,I.settings(),x.settings(),a.save()},Ie=(w,A=0)=>{let W=f.rider;W[c.x]=w[0],W[c.y]=w[1],W[c.z]=w[2],W[c.yaw]=W[c.travel]=A,Fe=[w[0],w[1],w[2],A],_.ready=!1,$.first=!0,E.tilt=E.orbit=0,y.particles=[]},At=(w,A,W=!1,Z=!1,K=!1)=>{Qe(),L=w,I.onZone(w,!0),ze=oe=0,f.rider.set(ke),b.event=void 0,A&&(b.start(A,W),M.tracing=!1,M.draft=[],M.pin=void 0),K?Ie([-296.5,0,101.8],-2.74):Ie(A?.start??Ri(w),A?.yaw),a.apply(f.rider,f.outfit),ye(f.outfit),a.visit(w),x.follow(w,!!A),o.key=1/0,Ee=0,M.near=-1,Z||I.notice(A?A.title:D[w].name,2)},ei=async(w,A,W=!1,Z=!1)=>{X.busy=!0,E.clear(),o.zones.has(w)||s(57,"Catching the tram to "+D[w].name+"\u2026");try{if(await o.load(w),xe)return;At(w,A,W,!1,Z),X.busy=!1,X.close(),B=performance.now(),j=0}catch{X.busy=!1,X.close(),I.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},ti=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await i.requestFullscreen({navigationUI:"hide"})}catch{I.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},Et=(w,A)=>{if(n.designs=n.designs.filter(ue=>ue.name!==w.name).slice(-11),n.designs.push(w),Q(47,w),ie.update(47,v[47]),A<0){I.notice("Saved to sketchbook   /   Equip in Crew"),a.save();return}let W=!n.murals[A];n.murals[A]=w,Ae=a.lights,Q(48+A,w),ie.update(48+A,v[48+A]),W&&f.e.ac_reward(f.p,55,325);let Z=f.rider;y.burst(Z[c.x],Z[c.y]+1.32,Z[c.z],1769419,41,2.2),x.sparkle();let K=Ae[L]===7;I.notice(K?"Circuit live  /  The neighborhood is back":W?"Light rail and lift active  /  +3 rep":"Remix updated",4),K&&!b.event&&x.follow(L,!1,!0),a.save()},te=new er(I,$,H.signal),X=new ir(I,{go:ei,set:zt,fullscreen:ti,print:Et,photo:()=>te.open(),renderer:()=>ie.name});At(p,void 0,!1,!0,d),zt(),a.error&&I.notice(a.error,8),E.isMenu=()=>X.open||X.busy||te.active,E.command=w=>te.active?te.key(w):X.command(w),E.tracing=()=>M.tracing,E.unlock=()=>x.unlock(!E.gamepad),x.blocked=()=>I.notice("Tap the street or press a key to enable sound",6);let Re=document.createElement("div");Re.className="device-notice",Re.hidden=!0,Re.setAttribute("role","status"),r.append(Re);let Oe=0,Ye=w=>{clearTimeout(Oe),Re.textContent=w,Re.hidden=!1,Oe=window.setTimeout(()=>{Re.hidden=!0},4200)};H.signal.addEventListener("abort",()=>{clearTimeout(Oe),Re.remove()}),E.disconnected=()=>{!X.open&&!te.active&&X.show("Ride"),Ye("Controller disconnected. Reconnect or use another input.")},E.deviceChange=w=>{w==="xbox"&&!Re.hidden&&Ye("Controller connected"),I.settings(),X.mode(w),te.controls()},E.navigate=w=>te.active?te.navigate(w):X.navigate(w),o.fault=w=>I.notice(w);let Rt=()=>{!te.active&&!X.open&&!X.busy&&f.rider[c.distance]>1&&X.show("Ride"),a.save(),E.clear()},je={signal:H.signal};window.addEventListener("pagehide",()=>a.save(),je),window.addEventListener("resize",()=>X.canvas(),je),e.addEventListener("graphics-lost",()=>{a.settings.renderer="webgl",a.save(),location.reload()},je),e.addEventListener("webglcontextlost",w=>{w.preventDefault(),Rt(),s(80,"Restoring graphics\u2026")},je),e.addEventListener("webglcontextrestored",()=>location.reload(),je),document.addEventListener("visibilitychange",()=>{document.hidden?(Rt(),x.ctx?.suspend().catch(()=>{})):(x.ctx?.resume().catch(()=>{}),B=performance.now())},je);let we=de?1:3,rt=0,at=0,nt=de,gt=B,$e=0,R=w=>{if(xe)return;ae=requestAnimationFrame(R);let A=a.settings;E.poll(J((w-gt)/1e3,0,.096)),gt=w;let W=[0,30,60,120][A.cap],Z=!0,K=Math.max(0,Math.min(.125,(w-B)/1e3));if(te.active){if(j=0,B=w,$e=0,k.reset(),!te.dirty||document.hidden)return}else if(X.open||X.busy||document.hidden){if(j=0,B=w,$e=0,k.reset(),!X.isCrew||document.hidden||!z.due(w,W===30?30:60))return;X.canvas()}else if(Z=k.due(w,W),$e+=K,fe+=Math.max(0,w-B),Z&&Y++,B=w,fe>950&&(he=Math.round(Y*1e3/fe),Y=fe=0,!A.quality)){let Ce=W||60;rt=he<Math.min(42,Ce*.78)?rt+1:0,at=he>=Math.min(57,Ce*.96)?at+1:0,rt>=2&&we>1&&(we--,rt=0),at>=10&&we<3&&(we++,at=0),we===1&&rt>=2&&he<24&&(nt=!0),at>=6&&!de&&(nt=!1)}let ue=te.active?Math.max(A.quality,de?2:3):A.quality||we,De=nt&&ue===1&&!A.quality&&!X.isCrew&&!te.active,Rr=[0,De?256:512,1024,2048,3072][ue],ar=e.clientWidth||1,nr=e.clientHeight||1,Pr=X.isCrew&&!de?Math.min(2.3,1680/Math.max(ar,nr)):Math.min([1,1,1,1.5,2][ue],devicePixelRatio,[0,De?640:1040,1480,2272,3240][ue]/Math.max(ar,nr)),vt=Math.max(1,Math.round(ar*Pr)),st=Math.max(1,Math.round(nr*Pr));(e.width!==vt||e.height!==st)&&(e.width=vt,e.height=st),T.clear();let ne,F=f.rider;if(te.active){let Ce=De?108:[0,141,192,247,315][ue];h.sample(o,T,C,Ae,Ce),te.subject&&T.add(f.figure()),ne=te.view(f,vt/st,P,G),h.backdrop.draw(T,ne,550),o.draw(T,ne,Ce),te.subject&&y.update(0,T,f.rider,f.outfit[q.trail],A.reduced)}else if(X.isCrew)ne=Er(f,T,vt,st,X,A.reduced?0:w*.001);else{C+=K,n.minutes+=K/60,j+=K;let Ce=o.stream(F[c.x],F[c.z]);Ce!==L&&o.zones.has(Ce)&&ci(F[c.x],F[c.z])>=0&&(L=Ce,a.visit(L),I.onZone(L),x.follow(L,!!b.event),n.seen.includes("district-"+Ce)||(n.seen.push("district-"+Ce),f.e.ac_reward(f.p,56,242)));let Cr=De?108:[0,141,192,247,315][ue];h.sample(o,T,C,Ae,Cr),F.length||(F=f.rider);let Pa=E.gas>0||E.pressed!==0||E.held!==0,sr=Math.floor(j/Jt),Ca=sr?E.look/sr:0;sr&&(E.look=0);let _a=F[c.land_count],Fa=F[c.serial],Ia=F[c.fail_count],$a=F[c.rail_count];for(;j>=Jt;){let ii=ci(F[c.x],F[c.z]);if(ii>=0&&!o.zones.has(ii)){j=0;break}F[c.grip]=1-G*.15,_.capture(F);let ri=E.pending;if(f.step(ri?.gas??E.gas,ri?.turn??E.turn,E.held|E.pressed,E.pressed,Ca),b.event&&b.tick(Ae[b.event.zone],Pa),E.consume(),j-=Jt,b.event&&b.state[U.outcome])break}Ee+=K,F[c.mode]===0&&F[c.y]>=-.4&&ci(F[c.x],F[c.z])>=0&&Ee>1.8&&(Fe=[F[c.x],F[c.y]+.1,F[c.z],F[c.yaw]],Ee=0),F[c.y]<-5&&F[c.vy]<0&&(Ie(Fe,Fe[3]),F[c.vy]=F[c.mode]=F[c.speed]=F[c.trick_left]=F[c.flip]=F[c.spin]=F[c.airtime]=F[c.combo]=F[c.chain]=0,F[c.blend]=F[c.recoil_x]=F[c.recoil_y]=F[c.recoil_z]=F[c.chain_wait]=F[c.buffer]=F[c.grade_x]=F[c.grade_z]=0,F[c.pivot]=F[c.pivot_wait]=0,F[c.multiplier]=1,F[c.fail_count]++,I.notice("Back on dry land"));let Da=A.weather?+(A.weather===2):J(.25-.85*Math.cos(C*.012)+(L===1?.93:0),0,1),Ba=A.weather?+(A.weather===3):J((Math.sin(C*.033-1)-.69)*3.42,0,1);P+=(Da-P)*Math.min(1,K*1.45),G+=(Ba-G)*Math.min(1,K*.85),F[c.fail_count]!==Ia?E.rumble(.61,149):F[c.rail_count]!==$a?E.rumble(.47,72):F[c.land_count]!==_a?E.rumble(.34,54):F[c.serial]!==Fa&&E.rumble(.21,42);let Pt=_.present(F,j/Jt);ne=$.update(f,E,K,vt/st,Pt),ne[40]=P,ne[41]=G,ne[42]=A.reduced?0:Pt[c.thrust]+Math.max(0,F[c.speed]-18)*.036,ne[43]=A.reduced?0:x.peak,Z&&(h.backdrop.draw(T,ne,550),o.draw(T,ne,Cr),T.add(f.figure(Pt))),F.length||(F=f.rider,ne=f.camera),M.sample(T,F,C,K,L),Z&&b.draw(T,Pt,C,j-Jt),F[c.y]<-1&&L===2&&F[c.y]>-1.35&&F[c.speed]>4&&!A.reduced&&y.burst(F[c.x],-.96,F[c.z],9958399,3,.56),Z&&y.update($e,T,Pt,f.outfit[q.trail],A.reduced),x.update(F,K,b.event?b.state[U.reached]:0,M.venue),Z&&ue===1&&(ne[45]=st,ne[46]=Rr,T.cull(ne,u,De?2.5:1.15)),Z&&(I.draw(F,ne,$e,he,ie.name,T.groups.reduce((ii,ri)=>ii+ri.n,0)),$e=0);let or=b.finish();Qe(),or&&(x.follow(L,!1),X.call(or.event,or)),C-Te>11&&(a.save(),Te=C)}Z&&(ne[35]=C,ne[44]=vt,ne[45]=st,ne[46]=Rr,ne[47]=[0,.78,.94,1,1.25][ue],si(ne,te.active?{...A,effects:te.flags,exposure:te.exposure}:A,ue,X.isCrew),ie.draw(ne,T),te.active&&te.rendered())},N=()=>{xe=!0,cancelAnimationFrame(ae),a.save(),H.abort(),x.close(),ie.dispose(),r.replaceChildren()};try{R(performance.now())}catch(w){throw N(),w}return t.hidden=!0,e.focus({preventScroll:!0}),N}export{Vn as showroom,Tc as start};
