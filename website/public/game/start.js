var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115},Pe=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Q={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},kt=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],D={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},ji=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],na=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var be="#19101d",ht="#120c17",wt="#fff8e9",lr="#e46726",oa=i=>"#"+i.toString(16).padStart(6,"0"),Yt=112;function Mt(){let i=document.createElement("canvas");return i.width=i.height=256,i}function la(i,e,a){let t=e[Q.person],n=e[Q.expression],r=oa(e[Q.skin]),o=oa(e[Q.eyes]),s=[1,3,6,8,10].includes(t),l=t===3||t===10,h=t===2||t===5||t===11,p=h?1.12:t===0?1.04:s?.84:t===4?.89:1.01,b=n===3||n===4,f=[0,2,5].includes(n),g=n===5,u=(t===2||t===5||t===9)&&f,v=t===11||t===5||t===9,d=i.getContext("2d",{willReadFrequently:!0});d.resetTransform(),d.globalAlpha=1,d.fillStyle=r,d.fillRect(0,0,256,256);let m=(M,R=ht,G=1)=>{d.fillStyle=R,d.globalAlpha=G,d.fill(new Path2D(M)),d.globalAlpha=1};function k(M,R=be,G=1,j=1){d.lineCap="round",d.strokeStyle=R,d.lineWidth=G,d.globalAlpha=j,d.stroke(new Path2D(M)),d.globalAlpha=1}function L(M,R,G,j=ht,B=1){d.fillStyle=j,d.globalAlpha=B,d.beginPath(),d.arc(M,R,G,0,Math.PI*2),d.fill(),d.globalAlpha=1}let z=d.createLinearGradient(0,0,0,240);z.addColorStop(0,"#7c1b2cb0"),z.addColorStop(.28,"#7c1b2c00"),z.addColorStop(.57,"#ff512316"),z.addColorStop(.94,"#76102c20"),d.fillStyle=z,d.fillRect(0,0,256,256);for(let M of[-1,1]){d.save(),d.translate(128,100),d.scale(M,1),m("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),m("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),m("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let R=d.createRadialGradient(58,30,0,58,30,36);if(R.addColorStop(0,"#ff442332"),R.addColorStop(1,"#ff591300"),d.fillStyle=R,d.fillRect(20,10,80,54),!s&&t!==7)for(let E=0;E<7;E++){let U=51+E*5,ee=23-1.34*E;k(`M${U} ${ee+7}l6 -8`,be,E===0||E===6?.68:1.14,.52)}if(v)for(let E=0;E<19;E++){let U=4+(E*43+(M<0?14:32))%79,ee=22+Math.sin(U*.237+E*3.2)*6+E%3*4;L(U,ee,E%4===0?1.54:1,"#552017",E%2?.7:.51)}else(t===0&&M>0||t===4&&M<0)&&L(t===0?58:73,19,1.84,"#511610");let G=a===2&&M<0,j=a===1||G||a===3&&t===5,B=h?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(d.save(),d.translate(t===3?49:50,h?1:-1),d.rotate(B+(M<0&&g?-.045:0)),d.scale(t===1?1.08:t===2?1.035:.996,p),j)m("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),k("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",be,1.5),s||m("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let E="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";m(E,wt),d.save(),d.clip(new Path2D(E));let U=-3-M*(t===1?4:t===11?3:t===7?-2:1.4),ee=h?13.1:s?11.7:12.3;L(U,-.06,ee,be),L(U,.5,ee-2,o),m(`M${U-9} 2q9 10 18 0q-7 16 -18 0Z`,lr,.49),L(U,-1,6.5,ht),m("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),L(U-4*M,-4,3.15,"#fff"),L(U+5*M,3.2,1.42,"#fff"),L(U-3,7,1.56,"#ffc275",.9),d.restore(),m("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),m("M-28 5L-31 11L-24 7L-16 6Z"),m("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),k("M-27 7L-21 9 M6 13Q16 11 20 8",be,1.18),!s&&t!==4&&(m("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),m("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),m("M14 8L25 7L17 5L27 4L21 2Z")),k("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",be,1.2,.87)}d.restore();let w=t===1?-.03:b?.182:t===0?.195:f&&!h?.13:0,y=M>0&&(g||t===1)||M<0&&t===9?7:0;d.save(),d.translate(14,(t===0?-10:-16)-y+4*w+(j?-3:0)),d.rotate(-w),d.scale(1,s?1.32:1),m(h&&f?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",be),s&&k("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",be,1.2),t===4&&M<0&&k("M39 -23L42 -7M45 -24L48 -7",r,3),d.restore(),d.restore()}if(d.save(),d.translate(128,100),m("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),m("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),m("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),m("M0 53L6 51L1 55L-5 52Z","#602021"),k("M2 39L5 43L1 43",wt,1.78,.94),s&&k("M12 40L18 44L16 50M-12 5L-10 18",be,1.42,.8),(t===10||t===1)&&m(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",be),t===6||t===10||t===1)for(let M=0;M<102;M++){let R=M*47%168-84,G=(t===6?92:t===1?102:81)-Math.abs(R)*.58+22*Math.sin(92*M)*Math.sin(92*M)+M%4*4;(Math.abs(R)>40||G>96)&&k(`M${R} ${G}l${R>0?-2:2} ${4+M%4}`,t===6?ht:M%4?"#39233b":ht,M%3?.91:1.6,M%3?.7:.52)}(t===3||t===10)&&(m("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",ht),t===10&&m("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),d.translate(0,76),d.rotate(t===1?.066:g?-.165:t===0?-.095:-.044),u?(m("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),m("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),m("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",wt),m("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),k("M-17 18Q-9 14 -3 16","#ffc9a1",2)):f||t===1&&!b?(d.scale(t===1?.82:g?.88:.94,g?.76:t===1?.44:.93),m("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),m("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),m("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",wt),m("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",wt),k("M-49 -14L-56 -8M49 -18L47 -22",be,1.46),k("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(m("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",s?.45:.83),m("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),k("M-11 10L5 11",be,1.4,.86)),d.restore()}function ca(){return na.flatMap(i=>[0,1].map(e=>{let a=Mt();return la(a,Uint32Array.from(i),e),a}))}function ha(i,e){let a="";return t=>{let n=[t[Q.person],t[Q.expression],t[Q.eyes],t[Q.skin]].join("/");if(a!==n){for(let r=0;r<4;r++){let o=e[Yt+r];la(o,t,r),i.update(Yt+r,o)}a=n}}}var $=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],we=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],cr=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],ye=cr.map(([i,e,a,t],n)=>({file:i,title:e,genre:a,bpm:t,zone:n%7,art:"record-"+n%7+".webp"}));var da=(i,e)=>!$.some(a=>Math.abs(i-a.x)<=144&&Math.abs(e-a.z)<=144),Lt=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],Oi=-1.05,hs=(1<<Lt.length)-1,St=520,Tt=1024,dt=64,je=(i,e)=>(i[48]&e)!==0;function hr(i){let e=i[32],a=i[34],t=i[36];if(Math.hypot(e+288,a-119)<93||da(e,a))return!0;let n=Math.min(1.5,Math.atan(i[38]*i[39])+.16);for(let r=-2;r<=2;r++){let o=t+n*r*.5;for(let s of[22,55,104])if(da(e+Math.sin(o)*s,a-Math.cos(o)*s))return!0}return!1}function fa(i,e,a,t=!1){let n=e.effects;a===1&&(n&=~(St|Tt|dt)),(t||!hr(i))&&(n&=~dt),i[48]=n,i[49]=a,i[50]=Oi,i[51]=e.exposure/100}var dr=new URL("./",import.meta.url);function xe(i){return new URL(i,dr).href}async function Kt(i){let e=await fetch(xe(i));if(!e.ok)throw Error("Could not load "+i+" ("+e.status+")");let a=await e.arrayBuffer();if(new Uint8Array(a,0,Math.min(a.byteLength,1))[0]!==31)return a;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let t=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}var Xt=class i{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(Pe),this.outfit.set(kt)}reserve(e){let a=this.e.blood_alloc(e,16)>>>0;if(!a)throw Error("Simulation memory exhausted");return a}get rider(){return new Float32Array(this.e.memory.buffer,this.p,Pe.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,kt.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){let{instance:e}=await WebAssembly.instantiate(await Kt("circuit.wasm"));return new i(e.exports)}frame(e,a,t,n,r,o,s,l){return this.e.ac_view(this.view,52,e,a,t,n,r,o,s,l),this.camera}figure(e){e&&new Float32Array(this.e.memory.buffer,this.display,Pe.length).set(e);let a=this.e.ac_pose(e?this.display:this.p,this.look,this.pose,384,1);return new Float32Array(this.e.memory.buffer,this.pose,a*20)}step(e,a,t=0,n=0,r=0){this.e.ac_step(this.p,this.shapes,this.count,e,a,t,n,r)}};async function ua(i){return fr(i,await Kt("city/"+i+".bin"))}function fr(i,e){let[a,t,n,r]=new Uint32Array(e,0,4);if(a!==1413695297||t!==1||16+n*80+r*32!==e.byteLength)throw Error("Incompatible city file");return{index:i,pieces:new Float32Array(e,16,n*20),shapes:new Float32Array(e,16+n*80,r*8)}}var ei=(i,e)=>$.findIndex(a=>Math.abs(i-a.x)<=144.001&&Math.abs(e-a.z)<=144.001);function ur(i,e){let a=0,t=1/0;return $.forEach((n,r)=>{let o=(i-n.x)**2+(e-n.z)**2;o<t&&(t=o,a=r)}),a}var Ce=24,Wi=(i,e)=>i*2048+e,zt=class{constructor(e){this.data=e;let a=e.shapes,t=e.pieces,n=new Map;for(let r=0;r<t.length;r+=20){let o=Math.floor(t[r+3]/Ce),s=Math.floor(t[r+11]/Ce),l=Wi(o,s),h=n.get(l);h||(h={x:(o+.5)*Ce,z:(s+.5)*Ce,r:18,offsets:[]},n.set(l,h));let p=Math.max(Math.hypot(t[r],t[r+2]),Math.hypot(t[r+4],t[r+6]),Math.hypot(t[r+8],t[r+10]));h.r=Math.max(h.r,18+p*.76),h.offsets.push(r)}this.groups=[...n.values()];for(let r=0;r<a.length;r+=8){let[o,s,l,h,p,b,f,g]=a.subarray(r,r+8);if(o>=10){this.spots.push({zone:e.index,id:g,x:s,y:l,z:h,type:o,turn:p});continue}let u=o===3?Math.min(s,p):s-p/2,v=o===3?Math.max(s,p):s+p/2,d=o===3?Math.min(h,f):h-f/2,m=o===3?Math.max(h,f):h+f/2;for(let k=Math.floor((u-10)/Ce);k<=Math.floor((v+10)/Ce);k++)for(let L=Math.floor((d-10)/Ce);L<=Math.floor((m+10)/Ce);L++){let z=Wi(k,L),M=this.cells.get(z);M||(M=[],this.cells.set(z,M)),M.push(r)}}}data;groups=[];cells=new Map;spots=[];draw(e,a,t){let n=this.data.pieces,r=a[32],o=a[34],s=a[36],l=Math.sin(s),h=Math.cos(s),p=Math.min(1.52,Math.atan(a[38]*a[39])+.12),b=Math.sin(p),f=Math.cos(p);for(let g of this.groups){let u=g.x-r,v=g.z-o,d=Math.hypot(u,v),m=u*l-v*h,k=u*h+v*l;if(!(d-g.r>t||d-g.r>26&&m*b-Math.abs(k)*f<-g.r))if(d<63+g.r)for(let L of g.offsets)e.groups[n[L+19]].append(n,L);else{let L=d*.0095;for(let z of g.offsets){let M=Math.abs(n[z])+Math.abs(n[z+1])+Math.abs(n[z+2]),R=Math.abs(n[z+4])+Math.abs(n[z+5])+Math.abs(n[z+6]),G=Math.abs(n[z+8])+Math.abs(n[z+9])+Math.abs(n[z+10]);M+R+G<3.2*L||Math.max(M,R,G)<L||e.groups[n[z+19]].append(n,z)}}}}},Jt=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=$.length)throw Error("Unknown district");let a=this.zones.get(e);if(a)return a;let t=this.pending.get(e);if(t)return t;let n=ua(e).then(r=>{let o=new zt(r);return this.zones.set(e,o),this.key=1/0,this.onload(o),o}).finally(()=>this.pending.delete(e));return this.pending.set(e,n),n}stream(e,a){let t=ur(e,a);return this.lastZone=t,$.forEach((n,r)=>{let o=Math.max(0,Math.abs(e-n.x)-144),s=Math.max(0,Math.abs(a-n.z)-144);o*o+s*s<188**2&&!this.zones.has(r)&&!this.pending.has(r)&&this.load(r).catch(()=>this.fault("Could not stream "+n.name))}),t}collisions(e,a,t){let n=Wi(Math.floor(a/Ce),Math.floor(t/Ce));if(n!==this.key){this.key=n;let r=e.world,o=0;this.active=[];for(let s of this.zones.values()){this.active.push(...s.spots);let l=s.cells.get(n);if(l)for(let h of l)r.set(s.data.shapes.subarray(h,h+8),o*8),o++}this.size=o}e.count=this.size}draw(e,a,t){for(let n of this.zones.values())n.draw(e,a,t);e.part(0,0,Oi-.5,-288,1800,1,1800,1285592,8)}};var Zi=4096,ti=class{constructor(e){this.k=e;this.pieces=e.reserve(Zi*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let a=e.e.ac_harbor(this.pieces,Zi);if(!a)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new zt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,a*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,a,t,n,r){let o=this.k,s=o.rider;e.collisions(o,s[c.x],s[c.z]);for(let l of e.zones.values()){let h=l.data.index,p=$[h];if(Math.abs(p.x-s[c.x])>144+r*.7||Math.abs(p.z-s[c.z])>144+r*.7)continue;let b=o.e.ac_live(o.p,h,t,n[h]||0,this.pieces,Zi,this.bodies,120,this.info,2);if(!b)continue;let f=o.e.memory.buffer,g=new Uint32Array(f,this.info,2)[1];a.add(new Float32Array(f,this.pieces,b*20)),o.world.set(new Float32Array(f,this.bodies,g*8),o.count*8),o.count+=g}}},ii=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,a,t,n,r=14,o=1){for(let s=0;s<r;s++){let l=Math.random()*Math.PI*2,h=Math.random()*3.1*o,p=.19+Math.random()*.54;this.particles.push({x:e,y:a,z:t,vx:h*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:h*Math.sin(l),t:p,duration:p,hue:s%4?n:16776130,mesh:s%3?21:0,width:.06+Math.random()*.17})}}update(e,a,t,n,r){let o=t[c.x],s=t[c.y],l=t[c.z],h=t[c.mode],p=t[c.yaw],b=t[c.speed]>8,f=h===2||h===5||h===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,s,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,s+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,s+.75,l,n,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,b&&this.wheel>.018&&h!==1){this.wheel=0;for(let g of[-1,1]){let u=o+g*Math.cos(p)*.18,v=l+g*Math.sin(p)*.18;if(f)for(let m=0;m<4;m++){let k=.18+Math.random()*.15;this.particles.push({x:u,y:s+.06,z:v,vx:-Math.sin(p)*3.5+g*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(p)*3.5+g*Math.random()*2.7,t:k,duration:k,hue:m%2?n:16772408,mesh:0,width:.044})}let d=f?.32:.16;this.particles.push({x:u,y:s+.064,z:v,vx:0,vy:.19,vz:0,t:d,duration:d,hue:n,mesh:1,width:f?.081:.034})}}for(let g=this.particles.length-1;g>=0;g--){let u=this.particles[g];if(u.t-=e,u.t<=0||g>240||r){this.particles.splice(g,1);continue}let v=u.width*u.t/u.duration;u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.mesh!==1&&(u.vy-=e*9.8),a.part(u.mesh,u.x,u.y,u.z,v,v,u.mesh===21?v:u.mesh===1?.8:v*8,u.hue,12,-p,0,u.t*5)}}};async function pa(){return pr(await Kt("prismkit.bin"))}function pr(i){let e=new DataView(i),a=new Uint8Array(i),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(a.length<8||e.getUint32(0,!0)!==843793217)throw t();let n=e.getUint32(4,!0);if(n===0||n>192)throw t();let r=[],o=8;for(let s=0;s<n;s++){if(o+80>a.length)throw t();let l=e.getUint32(o,!0),h=e.getUint32(o+4,!0),p=e.getUint32(o+8,!0),b=e.getFloat32(o+12,!0),f=h+p;if(l>65535||l===0||!h||h%3||p%3||p>h||!(b>=0&&b<1e4)||o+80+l*16+2*f>a.length)throw t();let g=new Float32Array(l*8),u=new Uint16Array(f),v=o+16;o+=80;for(let m=0;m<8;m++){let k=e.getFloat32(v+m*8,!0),L=e.getFloat32(v+m*8+4,!0);if(!Number.isFinite(k)||!(L>=0&&L<1e4))throw t();for(let z=0;z<l;z++)g[z*8+m]=k+(a[o+z]+256*a[o+z+l])*L;o+=2*l}let d=0;for(let m=0;m<f;m++){if(d=d+a[o+m]+256*a[o+m+f]&65535,d>=l)throw t();u[m]=d}o+=2*f,r.push({vertices:g,indices:u,count:h,low:p,error:b})}if(o!==a.length)throw t();return r}function ri(i,e,a){if(!i.low||!e.n)return!1;let t=a[49]===4?.48:a[49]===3?.94:a[49]===2?1.29:1.85,n=i.error*a[45]/(2*a[39]*t),r=e.data;for(let o=0;o<e.n*20;o+=20){let s=r[o+3]-a[32],l=r[o+7]-a[33],h=r[o+11]-a[34],p=r[o]*r[o]+r[o+1]*r[o+1]+r[o+2]*r[o+2],b=r[o+4]*r[o+4]+r[o+5]*r[o+5]+r[o+6]*r[o+6],f=r[o+8]*r[o+8]+r[o+9]*r[o+9]+r[o+10]*r[o+10],g=s*s+l*l+h*h;if(g<9||Math.max(p,b,f)*n*n>g)return!1}return!0}var Vi=class{data=new Float32Array(640);n=0;room(e){let a=(this.n+e)*20;if(a>this.data.length){let t=new Float32Array(Math.max(a,this.data.length*2));t.set(this.data),this.data=t}}append(e,a){this.room(1);let t=this.n++*20,n=a+20;for(;a<n;)this.data[t++]=e[a++]}},ai=class{groups=Array.from({length:192},()=>new Vi);clear(){for(let e of this.groups)e.n=0}add(e){for(let a=0;a<e.length;a+=20)this.groups[e[a+19]].append(e,a)}part(e,a,t,n,r,o,s,l,h=0,p=0,b=0,f=0,g=0){let u=this.groups[e];u.room(1);let v=u.data,d=Math.sin(p),m=Math.cos(p),k=Math.cos(b),L=Math.sin(b),z=Math.cos(f),M=Math.sin(f),R=u.n++*20;v[R++]=(m*z+d*L*M)*r,v[R++]=k*M*r,v[R++]=(m*L*M-d*z)*r,v[R++]=a,v[R++]=(d*L*z-m*M)*o,v[R++]=k*z*o,v[R++]=(d*M+m*L*z)*o,v[R++]=t,v[R++]=d*k*s,v[R++]=-L*s,v[R++]=m*k*s,v[R++]=n,v[R++]=(l>>16&255)/255,v[R++]=(l>>8&255)/255,v[R++]=(l&255)/255,v[R++]=h,v[R++]=1,v[R++]=1,v[R++]=g,v[R++]=e}};var ma=`diagnostic(off, derivative_uniformity);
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

`;var ga=`diagnostic(off, derivative_uniformity);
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
`;var va=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var qi=80;async function ba(i,e,a,t=!1){if(!navigator.gpu)return;let n=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!n||!t&&n.info?.isFallbackAdapter)return;let r=await n.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();r.pushErrorScope("validation");let s=r.createBuffer({label:"Camera",size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=r.createShaderModule({label:"City ink",code:ma}),h=r.createShaderModule({label:"Halftone edges",code:ga}),p=r.createShaderModule({label:"Paper mipmaps",code:va}),b=(A,x)=>{let T=r.createBuffer({size:Math.ceil(A.byteLength/4)*4,usage:x,mappedAtCreation:!0});return new Uint8Array(T.getMappedRange()).set(new Uint8Array(A.buffer,A.byteOffset,A.byteLength)),T.unmap(),T},f=e.map(A=>({vertex:b(A.vertices,GPUBufferUsage.VERTEX),indices:b(A.indices,GPUBufferUsage.INDEX),count:A.count,low:A.low,offset:0,small:!1})),g=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(A,x)=>({shaderLocation:3+x,offset:x*16,format:"float32x4"}))}],u={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),d=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),m=A=>r.createRenderPipelineAsync({label:A,layout:"auto",vertex:{module:h,entryPoint:"screenVertex"},fragment:{module:h,entryPoint:A,targets:[{format:"rgba8unorm"}]}}),k=await Promise.all([r.createRenderPipelineAsync({label:"Sun",layout:r.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:g},depthStencil:{...u,depthBias:2,depthBiasSlopeScale:1.1}}),r.createRenderPipelineAsync({label:"Ink",layout:r.createPipelineLayout({bindGroupLayouts:[v,d]}),vertex:{module:l,entryPoint:"meshVertex",buffers:g},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:u}),r.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:h,entryPoint:"screenVertex"},fragment:{module:h,entryPoint:"printColor",targets:[{format:o}]}}),r.createComputePipelineAsync({layout:"auto",compute:{module:p,entryPoint:"reduce"}}),r.createRenderPipelineAsync({label:"Planar reflection",layout:r.createPipelineLayout({bindGroupLayouts:[v,d]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:g},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:u}),m("ambientColor"),m("glowColor"),m("blurX"),m("blurY")]).catch(async A=>{let T=(await Promise.all([l,h,p].map(I=>I.getCompilationInfo()))).flatMap(I=>I.messages.map(V=>V.lineNum+":"+V.linePos+" "+V.message));throw r.destroy(),Error(T.join(`
`)||A.message)}),[L,z,M,R,G,j,B,w,y]=k,E=(A,...x)=>r.createBindGroup({layout:A,entries:x.map((T,I)=>({binding:I,resource:T}))}),U=E(v,{buffer:s}),ee=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,Y=r.createTexture({label:"Paper",size:[256,256,a.length],mipLevelCount:9,format:"rgba8unorm",usage:ee|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),le=Y.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),ce=r.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),P=r.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),S=(A,x)=>{let T=x.getContext("2d").getImageData(0,0,256,256).data;r.queue.writeTexture({texture:Y,origin:[0,0,A]},T,{bytesPerRow:1024},[256,256,1])},_=(A,x)=>{let T=r.createCommandEncoder(),I=T.beginComputePass();I.setPipeline(R);let V=(W,ae)=>Y.createView({dimension:"2d-array",baseMipLevel:W,mipLevelCount:1,baseArrayLayer:A,arrayLayerCount:x,usage:ae});for(let W=1;W<=8;W++){I.setBindGroup(0,E(R.getBindGroupLayout(0),V(W-1,GPUTextureUsage.TEXTURE_BINDING),V(W,GPUTextureUsage.STORAGE_BINDING)));let ae=Math.ceil((256>>W)/8);I.dispatchWorkgroups(ae,ae,x)}I.end(),r.queue.submit([T.finish()])};a.forEach((A,x)=>S(x,A)),_(0,a.length);let F=await r.popErrorScope();if(F)throw r.destroy(),Error(F.message);let O=i.getContext("webgpu");if(!O){r.destroy();return}O.configure({device:r,format:o,alphaMode:"opaque"});let Z=!1;r.lost.then(A=>{!Z&&A.reason!=="destroyed"&&i.dispatchEvent(new Event("graphics-lost"))});let te=(A,x,T)=>r.createTexture({size:[A,x],format:T,usage:ee}),me=(A,x,T,I=!1)=>{let V=Math.ceil(A/T),W=Math.ceil(x/T),ae=te(V,W,"rgba8unorm"),Te=I?te(V,W,"depth24plus"):void 0;return{color:ae,z:Te,view:ae.createView(),depth:Te?.createView()}},ge,he,re,de,$e,Me,Le,Qe=me(1,1,1),Re=r.createSampler({minFilter:"linear",magFilter:"linear"}),vt,bt,rt,yt,Gt,Nt,jt,X,q=new Float32Array(0),xt=0,De=(...A)=>A.forEach(x=>{x?.color?.destroy(),x?.z?.destroy()});function Se(A,x){return r.createBindGroup({layout:A.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},...x.map(([T,I])=>({binding:T,resource:I}))]})}function st(A,x,T,I){ge?.width===T&&re?.color?.width===A&&re?.color?.height===x&&xt===I||(xt=I,ge?.destroy(),ge=te(T,T,"depth24plus"),he=ge.createView(),De(re,de,$e,Me,Le),re=me(A,x,1,!0),de=me(A,x,2,!0),$e=me(A,x,2),Me=me(A,x,I),Le=me(A,x,I),vt=E(d,le,ce,he,P,de.view,Re),bt=E(d,le,ce,he,P,Qe.view,Re),rt=Se(j,[[2,re.depth],[6,he],[7,P]]),Gt=Se(B,[[1,re.view]]),Nt=Se(w,[[5,Re],[8,Me.view]]),jt=Se(y,[[5,Re],[8,Le.view]]),yt=Se(M,[[1,re.view],[2,re.depth],[3,$e.view],[4,Me.view],[5,Re]]))}function nt(A,x){let T=0;for(let I=0;I<f.length;I++)f[I].offset=T*qi,T+=A.groups[I].n;q.length<T*20&&(q=new Float32Array(Math.max(T*30,32768)),X?.destroy(),X=r.createBuffer({size:q.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let I=0;I<f.length;I++){let V=A.groups[I];f[I].small=ri(e[I],V,x),V.n&&q.set(V.data.subarray(0,V.n*20),f[I].offset/4)}r.queue.writeBuffer(X,0,q.buffer,0,T*qi)}function ot(A,x,T){A.setPipeline(T),A.setBindGroup(0,U),T!==L&&A.setBindGroup(1,T===G?bt:vt);for(let I=0;I<f.length;I++){let V=x.groups[I].n;if(V){let W=f[I];A.setVertexBuffer(0,W.vertex),A.setVertexBuffer(1,X,W.offset,V*qi);let ae=W.low>0&&(T!==z||W.small);A.setIndexBuffer(W.indices,"uint16"),A.drawIndexed(ae?W.low:W.count,V,ae?W.count:0)}}A.end()}let Ee=A=>({view:A,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),lt=A=>({view:A,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:n.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(n.info?.description||""),update(A,x){S(A,x),_(A,1)},draw(A,x){st(i.width,i.height,Math.max(1,A[46]),A[49]===4?3:4),r.queue.writeBuffer(s,0,A.buffer,A.byteOffset,208),nt(x,A);let T=r.createCommandEncoder(),I=(V,W,ae)=>{let Te=T.beginRenderPass({colorAttachments:[lt(V)]});Te.setPipeline(W),Te.setBindGroup(0,ae),Te.draw(3),Te.end()};A[46]>1&&ot(T.beginRenderPass({colorAttachments:[],depthStencilAttachment:Ee(he)}),x,L),je(A,dt)&&ot(T.beginRenderPass({colorAttachments:[lt(de.view)],depthStencilAttachment:Ee(de.depth)}),x,G),ot(T.beginRenderPass({colorAttachments:[lt(re.view)],depthStencilAttachment:Ee(re.depth)}),x,z),je(A,St)&&I($e.view,j,rt),je(A,Tt)&&(I(Me.view,B,Gt),I(Le.view,w,Nt),I(Me.view,y,jt)),I(O.getCurrentTexture().createView(),M,yt),r.queue.submit([T.finish()])},dispose(){Z=!0,O.unconfigure();for(let A of f)A.vertex.destroy(),A.indices.destroy();X?.destroy(),s.destroy(),De(re,de,$e,Me,Le,Qe),ge?.destroy(),Y.destroy(),r.destroy()}}}var si=`#version 300 es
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
`;var Qi=`#version 300 es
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
`;var ft=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var ut=`#version 300 es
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
`;function Oe(i,e,a){let t=i.createProgram();for(let[n,r]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,a]]){let o=i.createShader(n);if(i.shaderSource(o,r),i.compileShader(o),!i.getShaderParameter(o,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(o)||"Shader rejected");i.attachShader(t,o),i.deleteShader(o)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t)||"Shader link failed");return i.uniformBlockBinding(t,i.getUniformBlockIndex(t,"Camera"),0),t}function ya(i,e,a){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let n=Oe(t,si,Qi),r=Oe(t,si.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=Oe(t,ft,ut),s=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,s),t.bufferData(t.UNIFORM_BUFFER,208,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,s);let l=e.map(({vertices:P,indices:S})=>{let _=t.createVertexArray();t.bindVertexArray(_);let F=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,F),t.bufferData(t.ARRAY_BUFFER,P,t.STATIC_DRAW);let O=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,O),t.bufferData(t.ELEMENT_ARRAY_BUFFER,S,t.STATIC_DRAW);for(let te=0;te<3;te++)t.enableVertexAttribArray(te),t.vertexAttribPointer(te,te===2?2:3,t.FLOAT,!1,32,te*12);let Z=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,Z);for(let te=0;te<5;te++)t.enableVertexAttribArray(3+te),t.vertexAttribPointer(3+te,4,t.FLOAT,!1,80,te*16),t.vertexAttribDivisor(te+3,1);return{vao:_,v:F,e:O,instances:Z,capacity:0,small:!1}});t.bindVertexArray(null);let h=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,h),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,a.length);let p=(P,S)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,S,256,256,1,t.RGBA,t.UNSIGNED_BYTE,P)};a.forEach(p),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let b=t.getExtension("EXT_texture_filter_anisotropic");b&&t.texParameterf(t.TEXTURE_2D_ARRAY,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let f=(P,S)=>P.replace("#version 300 es",`#version 300 es
#define `+S),g=Oe(t,f(si,"REFLECT"),f(Qi,"REFLECT")),u=Oe(t,ft,f(ut,"AIR")),v=Oe(t,ft,f(ut,"GLOW")),d=Oe(t,ft,f(ut,"CROSS")),m=Oe(t,ft,f(ut,"DOWN")),k=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let P of[n,g,o,u,v,d,m])t.useProgram(P),k.forEach((S,_)=>{let F=t.getUniformLocation(P,S);F!==null&&t.uniform1i(F,_)});function L(P,S){return{fbo:t.createFramebuffer(),width:0,height:0,z:P?t.createTexture():null,color:S?t.createTexture():null}}let z=L(!0,!1),M=L(!0,!0),R=L(!0,!0),G=L(!1,!0),j=L(!1,!0),B=L(!1,!0),w=L(!1,!0),y=[z,M,R,G,j,B,w],E=(P,S)=>{t.activeTexture(t.TEXTURE0+P),t.bindTexture(t.TEXTURE_2D,S)},U=(P,S,_)=>{if(!(P.width===S&&P.height===_)){P.width=S,P.height=_,t.bindFramebuffer(t.FRAMEBUFFER,P.fbo);for(let F of[P.color,P.z]){if(!F)continue;let O=F===P.z;E(9,F),t.texImage2D(t.TEXTURE_2D,0,O?t.DEPTH_COMPONENT24:t.RGBA8,S,_,0,O?t.DEPTH_COMPONENT:t.RGBA,O?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let Z=P===z||!O&&P!==M?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,Z),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,Z),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,O?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}if(P===z&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");E(9,null)}};U(w,1,1);let ee=P=>{t.bindFramebuffer(t.FRAMEBUFFER,P.fbo),t.viewport(0,0,P.width,P.height)},Y=(P,S=!1)=>{for(let _=0;_<l.length;_++){let F=P.groups[_].n;if(!F)continue;t.bindVertexArray(l[_].vao);let O=e[_],Z=O.low>0&&(S||l[_].small);t.drawElementsInstanced(t.TRIANGLES,Z?O.low:O.count,t.UNSIGNED_SHORT,Z?O.count*2:0,F)}},le=(P,S)=>{ee(P),t.useProgram(S),t.drawArrays(t.TRIANGLES,0,3)},ce=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!ce&&/swiftshader|llvmpipe|software/i.test(t.getParameter(ce.UNMASKED_RENDERER_WEBGL)),update(P,S){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,h),p(S,P),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(P,S){let _=i.width,F=i.height,O=Math.max(P[46],1),Z=je(P,Tt),te=je(P,St),me=je(P,dt),ge=P[49]===4?3:4;U(z,O,O),U(M,_,F),me&&U(R,Math.ceil(_/2),Math.ceil(F/2)),te&&U(G,Math.ceil(_/2),Math.ceil(F/2)),Z&&(U(j,Math.ceil(_/ge),Math.ceil(F/ge)),U(B,j.width,j.height)),t.bindBuffer(t.UNIFORM_BUFFER,s),t.bufferSubData(t.UNIFORM_BUFFER,0,P);for(let he=0;he<l.length;he++){let re=l[he],de=S.groups[he];de.n&&(re.small=ri(e[he],de,P),t.bindBuffer(t.ARRAY_BUFFER,re.instances),de.data.length>re.capacity&&(re.capacity=de.data.length,t.bufferData(t.ARRAY_BUFFER,re.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,de.data,0,de.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),O>1&&(ee(z),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(r),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),Y(S,!0),t.disable(t.POLYGON_OFFSET_FILL)),E(1,z.z),E(4,w.color),me&&(ee(R),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(g),Y(S,!0),E(4,R.color)),ee(M),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(n),Y(S),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),E(2,M.color),E(3,M.z),te&&le(G,u),Z&&(le(j,v),E(6,j.color),le(B,d),E(6,B.color),le(j,m)),E(5,te?G.color:w.color),E(7,Z?j.color:w.color),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,_,F),t.useProgram(o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let P of[n,r,g,o,u,v,d,m])t.deleteProgram(P);t.deleteBuffer(s),l.forEach(P=>{t.deleteBuffer(P.instances),t.deleteBuffer(P.v),t.deleteBuffer(P.e),t.deleteVertexArray(P.vao)}),t.deleteTexture(h);for(let P of y)t.deleteTexture(P.color),t.deleteTexture(P.z),t.deleteFramebuffer(P.fbo)}}}function xa(){let i=[];function e(){let w=Mt();return i.push(w),w.getContext("2d")}let a=e();a.fillStyle="#17121e",a.fillRect(0,66,256,41),a.fillRect(0,220,256,6),a.fillStyle="#fff4dd",a.fillRect(0,70,256,22),a.fillRect(0,212,256,6),a.fillStyle="#ff6127",a.fillRect(0,33,256,30);let t=(w,y,E="#180f22")=>{w.fillStyle=E,w.fill(new Path2D(y))},n="#120d20df",r="#12092c66",o="#e0ccff33";t(a,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",r);let s=e(),l=e(),h=e(),p=e();for(let w of[s,l]){for(let y of[63,192])w.fillStyle=r,w.fillRect(y,0,2,256),w.fillStyle=o,w.fillRect(y+3,0,1,256),w.strokeStyle=n,w.lineWidth=.78,w.setLineDash([3,2]),w.beginPath(),w.moveTo(y+5,0),w.lineTo(y+5,256),w.stroke();t(w,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",n),t(w,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",r),t(w,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(s,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",n),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",n);for(let w of[s,l,p])for(let y=0;y<49;y++){let E=43*y%256,U=(12*y*y+29*y)%251;w.fillStyle=r,w.fillRect(E,U,.65,3+y%6)}for(let w of[p,h]){w.fillStyle=r,w.fillRect(0,227,256,3),w.fillRect(0,183,256,1);for(let y=0;y<62;y++)w.fillStyle=n,w.fillRect(y*4,218,2.6,1.72)}for(let w of[-1,1]){h.save(),h.translate(w<0?256:0,0),h.scale(w,1),t(h,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",r),h.fillStyle=n;for(let y=0;y<5;y++)h.fillRect(94+4*y,103+2*y,2,6),h.fillRect(3+5*y,176+2*y,1.8,3);h.restore()}let b=e(),f=e();for(let w=0;w<42;w++){let y=6.12*w;b.fillStyle="#4935509e",b.fillRect(y,0,2,256),b.fillStyle="#10091bd0",b.fillRect(y+2.7,0,2,256)}b.fillStyle=n,b.fillRect(0,146,256,9),b.fillRect(0,215,256,4),t(f,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(f,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(f,"M124 146L121 0H132L133 154L149 256H111Z",n);let g=e(),u=e(),v=e();for(let w of[g,u]){w.strokeStyle=n,w.lineWidth=1.4,w.setLineDash([7,2]);for(let y of[142,147,224,232,237])w.beginPath(),w.moveTo(0,y),w.lineTo(256,y),w.stroke();w.fillStyle=r,w.fillRect(0,220,256,3);for(let y=0;y<6;y++)w.fillRect(43*y,0,1.42,141)}for(let w=0;w<3;w++)v.fillStyle=w===0?r:o,v.fillRect(0,16+w*33,256,5);v.fillStyle=n,v.fillRect(0,8,256,6);let d=(w,y,E,U)=>{w.fillStyle=U,w.fillRect(0,y,256,E)},m="#fff5dd",k="#1d172a",L="#fa3718";for(let w=0;w<12;w++){let y=e();if(w===0){y.drawImage(a.canvas,0,0);continue}if(w===1){for(let E=0;E<256;E+=5)for(let U=0;U<256;U+=4)y.fillStyle=r,y.fillRect(U+E%2,E,1.2,2);d(y,199,14,k),d(y,219,12,m),d(y,232,8,k)}else if(w===2)t(y,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",m),d(y,193,6,k);else if(w===3||w===4){let E=w===3?L:k;t(y,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",E),t(y,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",m),d(y,219,21,E),d(y,212,6,m)}else w===5||w===7?(d(y,196,8,k),t(y,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",w===7?k:"#215532")):w===6||w===9?(d(y,166,24,m),d(y,151,8,m),t(y,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",w===9?"#ff385c":m)):w===10?(d(y,205,23,k),d(y,107,7,L),t(y,"M40 216L76 22H136L188 222L132 141L117 50Z",k)):(d(y,56,31,k),d(y,221,27,k),d(y,81,7,"#2be2ff"),d(y,95,3,k));t(y,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",r)}let z=e();z.fillStyle=k,z.textAlign="center",z.font='italic 800 222px "Barlow Condensed"',z.fillText("08",120,207,235),d(z,225,9,k);let M=e(),R=e(),G=e(),j=e(),B=e();for(let w of[M,R,G,B])for(let y=0;y<256;y+=4)w.fillStyle=r,w.fillRect(y,0,1.21,256);d(M,33,31,m),d(M,86,23,m),d(M,192,9,m),d(R,36,7,k);for(let w=0;w<9;w++)t(R,`M${w*33+4} 68l7 0 -9 98 -8 0Z`,k);return d(G,39,22,L),d(G,65,9,m),d(B,215,11,m),d(B,237,9,k),t(j,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",n),i}var Ie="#fff5d4",fe="#101027",oi=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],wr=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Mr=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Lr=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],Sr=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ue(i,e,...a){i.fillStyle=e,i.beginPath(),i.moveTo(a[0],a[1]);for(let t=2;t<a.length;t+=2)i.lineTo(a[t],a[t+1]);i.closePath(),i.fill()}function _e(i,e,a,t,n,r,o,s=0,l='800 italic 88px "Barlow Condensed"'){i.save(),i.textAlign="center",i.textBaseline="middle",i.font=l,i.translate(a,t),i.scale(n/Math.max(i.measureText(e).width,1),r/67),s&&(i.lineJoin="round",i.lineWidth=s,i.strokeStyle=fe,i.strokeText(e,0,0)),i.fillStyle=o,i.fillText(e,0,0),i.restore()}function We(i,e,a,t,n){i.fillStyle=n,i.beginPath(),i.arc(e,a,t,0,Math.PI*2),i.fill()}function ni(i,e,a,t,n,r){Ue(i,r,e,a-n,e+.16*t,a-.18*n,e+t,a,e+.16*t,a+.18*n,e,a+n,e-.16*t,a+.18*n,e-t,a,e-.16*t,a-.18*n)}function Tr(i,e,a,t,n,r){i.save(),i.translate(e,a),i.scale(t/100,t/100),i.rotate(-.19);for(let[o,s]of[[fe,6],[n,0]]){let l=39+s;Ue(i,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])We(i,o*16,-1,12,fe),We(i,o*16+2,0,7,Ie),We(i,o*16+5,-2,5,fe),Ue(i,r,o*45,-5,o*53,14,o*62,9,o*48,-15);Ue(i,Ie,-17,14,0,21,22,12,9,28,-9,26),i.restore()}function Yi(i,e,a,t=330){i.fillStyle=a;for(let n=0;n<t;n++){let r=e()*256,o=e()*256;i.fillRect(r,o,e()*3+.31,e()*1.6+.3)}}function zr(i,e,a){let[t,n,r]=oi[e];for(let o=0;o<31;o++){let s=17+a()*219,l=89+a()*78,h=6+a()*15;We(i,s,l,h,o%2?r:t),We(i,s,l,h*.82,fe),o%3===0&&(i.fillRect(s,l,a()*2+1,49),We(i,s+1,l+49,1.8,fe))}for(let o=0;o<20;o++){let s=a()*220+15,l=a()*170+43;We(i,s,l,a()*5,o%2?t:r)}Ue(i,r,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ue(i,fe,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),i.save(),i.translate(128,132),i.rotate(-.12),i.transform(1,-.04,-.13,1,0,0);for(let[o,s,l]of[[10,t,18],[4,fe,12],[0,Ie,3]])_e(i,wr[e],o*.34,o,205,93,s,l);i.restore(),Ue(i,n,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),ni(i,38,55,17,32,n),ni(i,228,161,19,43,Ie),i.globalCompositeOperation="source-atop",Yi(i,a,"#14205e55"),i.globalCompositeOperation="source-over"}function Ar(i,e){let[a,t]=oi[e];i.fillStyle=fe,i.fillRect(0,0,256,256),i.fillStyle=Ie,i.fillRect(3,8,250,240),i.fillStyle=fe,i.fillRect(5,14,246,228),i.fillStyle=t,i.fillRect(12,29,52,197),_e(i,String(e+1).padStart(2,"0"),38,128,39,133,fe),_e(i,$[e].name.toUpperCase(),157,98,161,97,Ie),_e(i,$[e].local.toUpperCase(),157,181,157,46,a)}function Rr(i,e){let a=e%2?Ie:"#ffdb17";i.strokeStyle=a,i.lineWidth=5,i.beginPath(),i.arc(128,128,120,0,2*Math.PI),i.stroke(),i.beginPath(),i.arc(128,128,100,.21,2.64),i.stroke(),i.save(),i.translate(128,128),i.rotate(-.145),_e(i,$[e].short,0,-10,152,103,a),_e(i,"PRISM   /   BAY",0,52,128,18,a),i.restore(),ni(i,52,57,16,27,a),ni(i,211,162,21,29,a)}function Er(i,e,a){let[t,n,r]=oi[e];i.fillStyle=n,i.fillRect(0,0,256,256),i.fillStyle=fe,i.fillRect(6,5,244,246),i.fillStyle=t,i.fillRect(12,10,232,231),Ue(i,r,12,11,166,11,29,235,12,228),Ue(i,n,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let s=0;s<17;s++)We(i,21+o*9,27+s*9,(10-o)*.36,fe);Tr(i,135,95,133,Ie,r),_e(i,Lr[e],125,165,210,44,Ie,8),_e(i,"PRISM FM  \u2022  88.5",130,208,178,22,fe,0,"88px Anton"),Yi(i,a,"#fffed766",470)}function Pr(i,e,a){let[t,n,r]=oi[e];i.fillStyle=fe,i.fillRect(0,0,256,256);for(let o=0;o<3;o++)i.fillStyle=o===1?r:n,i.fillRect(0,o*68,256,56),_e(i,Mr[e],128,o*68+25,224,46,o===1?Ie:fe);_e(i,Sr[e],123,225,207,33,t),Yi(i,a,"#56389955")}function ka(){let i=267,e=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(a,t)=>{let n=document.createElement("canvas");n.width=n.height=256;let r=n.getContext("2d");return[zr,Ar,Rr,Er,Pr][Math.floor(t/7)](r,t%7,e),n})}var Ma=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Cr=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],_r=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function wa(i){let e=new Image;return e.src=xe("../art/"+i+".webp"),await e.decode(),e}function Ir(i,e){let a=Ma[(e+3)%8];i.fillStyle="#23223d",i.fillRect(0,0,256,256),i.lineWidth=3,i.strokeStyle=a,i.setLineDash([11,6]),i.strokeRect(10,10,236,236),i.setLineDash([]),i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.font='italic 800 64px "Barlow Condensed"',i.fillText("REMIX",128,117,203),i.font="700 21px Barlow",i.fillStyle="#ffffff",i.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function La(){let i=new Image;i.src=xe("finish.png");let[e,a]=await Promise.all([wa("ac"),Promise.all(Array.from({length:8},(n,r)=>wa("record-"+r))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),i.decode()]),t=Array.from({length:69},(n,r)=>{let o=document.createElement("canvas");o.width=o.height=256;let s=o.getContext("2d"),l=Ma[r%8],h="#14132d",p=[0,3,6].includes(r%8)?h:"#fff7dd";if(s.fillStyle=l,s.fillRect(0,0,256,256),s.strokeStyle=p,s.lineWidth=6,s.strokeRect(6,6,244,244),s.textAlign="center",s.textBaseline="middle",r<16)s.fillStyle=p,s.font='italic 800 144px "Barlow Condensed"',s.scale(1,1.42),s.fillText(Cr[r],128,87,224);else if(r<24){let b=_r[r%8];s.fillStyle=p,s.font="400 81px Anton";let f=216/b.length;s.scale(2.4,f/86);for(let g=0;g<b.length;g++)s.fillText(b[g],53,43+1548/f+86*g,88)}else r<32?s.drawImage(a[r-24],0,0,256,256):r<48?(s.clearRect(0,0,256,256),r===32?(s.fillStyle=h,s.beginPath(),s.arc(128,128,117,0,Math.PI*2),s.fill(),s.drawImage(e,26,65,209,130)):r<40?s.drawImage(a[r-33],14,14,228,228):(s.fillStyle=l,s.fillRect(13,39,230,174),s.fillStyle=p,s.font='italic 800 144px "Barlow Condensed"',s.fillText(String(88-r),128,122))):Ir(s,r-48);return o});for(let n=0;n<8;n++){let r=document.createElement("canvas");r.width=r.height=256,r.getContext("2d").drawImage(i,0,n*256,256,256,0,0,256,256),t.push(r)}if(t.push(...ka()),t.length!==Yt)throw Error("Unexpected portrait offset");for(let n=0;n<4;n++)t.push(Mt());if(t.push(...xa()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...ca()),t}var Fr=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],$r=[c.yaw,c.travel,c.stride,c.spin,c.flip],li=class{before=new Float32Array(Pe);frame=new Float32Array(Pe);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,a){let t=this.before,n=this.frame;if(n.set(e),!this.ready||a>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return n;let r=1-Math.max(0,a);for(let s of Fr)n[s]+=(t[s]-n[s])*r;for(let s of $r){let l=t[s]-n[s];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),n[s]+=l*r}let o=n[c.wheel_angle]-t[c.wheel_angle];return n[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*r,t[c.mode]===n[c.mode]?n[c.blend]+=(t[c.blend]-n[c.blend])*r:n[c.from_yaw]=t[c.yaw]-n[c.yaw],t[c.trick]===n[c.trick]&&t[c.trick_left]>=n[c.trick_left]&&(n[c.trick_left]+=(t[c.trick_left]-n[c.trick_left])*r),n}},At=class{next=0;cap=-1;reset(){this.cap=-1}due(e,a){if(!a)return this.cap=0,!0;let t=1e3/a;return(this.cap!==a||e-this.next>t*2)&&(this.next=e,this.cap=a),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Ze={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},Je={},Ki=new Uint16Array(16),Rt=[];for(let i of Object.values(Ze))if(i.bit){for(let e of[i.key,...i.alt??[]])Je[e]=i.bit;Ki[i.pad]=i.bit}else Rt[i.pad]||(Rt[i.pad]=i.key);var Dr=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],Br=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function se(i){let e=Dr[i],a=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=i<4?"face":i<6?"bumper":i<8?"trigger":i<10?"system":i<12?"stick":"cross",n=e;if(t==="system"&&(n=a('<path d="'+Br[i-8]+'"/>')),t==="cross"){let o=[0,180,270,90][i-12];n=a('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let r=i>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+r+'" title="'+r+'">'+n+"</span>"}var di=(i,e)=>{let a=Ze[i];return e==="xbox"?se(a.pad):e==="touch"?"<strong>"+a.touch+"</strong>":"<kbd>"+a.label+"</kbd>"},ne=(i,e)=>"<span>"+se(i)+" "+e+"</span>",N=(i,e)=>(i&1<<e)!==0,fi=i=>i==="xbox"?se(10):i==="touch"?"Stick":"<kbd>WASD</kbd>";function ci(i,e,a=.15,t=1){let n=Math.hypot(i,e);if(!Number.isFinite(n)||n<=a)return{x:0,y:0};let r=Math.pow(Math.min(1,(n-a)/(1-a)),t)/n;return{x:i*r,y:e*r}}function Xi(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var hi=class{value=Xi();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;poll(e,a){this.unplugged=this.active&&!e.some(L=>L?.connected&&L.index===this.value.id);let t,n=-1;for(let L of e){if(!L?.connected||L.buttons.length<4)continue;let M=(L.buttons.some(R=>R.pressed||R.value>.33)||L.axes.slice(0,4).some(R=>Math.abs(R)>this.dead+.05)?4:0)+(L.index===this.value.id?2:0)+(L.mapping==="standard"?1:0);M>n&&(t=L,n=M)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=Xi();return}let r=this.value.id===t.index?this.value:Xi(),o=ci(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),s=ci(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let L=0;L<Math.min(16,t.buttons.length);L++){let z=t.buttons[L];(z.pressed||z.value>(N(r.bits,L)?.19:.34))&&(l|=1<<L)}let h=l&~r.bits,p=+N(l,15)-+N(l,14),b=+N(l,13)-+N(l,12),f=p||(!b&&Math.abs(o.x)>.53?Math.sign(o.x):0),g=b||(!p&&Math.abs(o.y)>.53?Math.sign(o.y):0),v=b||!p&&Math.abs(o.y)>Math.abs(o.x)?2*g:f,d=0,m=0;this.repeat-=a,v&&(!this.direction||v!==this.direction||this.repeat<=0)&&(d=Math.abs(v)===1?v:0,m=v===2?1:v===-2?-1:0,this.repeat=this.direction===v?.094:.317),this.direction=v;let k=Math.max(Math.abs(r.x-o.x),Math.abs(r.y-o.y),Math.abs(r.rx-s.x),Math.abs(r.ry-s.y));return this.moved=!!h||k>.026&&Math.max(Math.hypot(o.x,o.y),Math.hypot(s.x,s.y))>.055,this.value={id:t.index,bits:l,edge:h,released:r.bits&~l,x:o.x,y:o.y,rx:s.x,ry:s.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:d,dy:m,dt:a},t}};var Sa=i=>Math.max(-1,Math.min(1,i)),Ur="input,select,textarea,[contenteditable=true]",Ta=i=>i.pointerType==="touch"||i.pointerType==="pen"?"touch":"keyboard",za=i=>Math.min(.64,Math.max(-.42,i)),Hr=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Gr(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var ui=class{constructor(e,a){this.canvas=e;let t={signal:a};window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.altKey)return;this.using("keyboard");let l=this.isMenu();if((s.code==="F11"||s.code==="F3")&&s.preventDefault(),l&&s.target instanceof HTMLElement){if(s.target.matches(Ur)&&s.code!=="Escape"||(s.code==="Enter"||s.code==="Space")&&s.target.matches("button,a,summary"))return;s.code.startsWith("Arrow")&&s.preventDefault()}!l&&(Hr.has(s.code)||Je[s.code]||s.code==="Tab"||s.code==="Enter")&&s.preventDefault(),(!s.repeat||l&&s.code.startsWith("Arrow"))&&(this.unlock(),this.command(s.code),!l&&!this.isMenu()&&(this.keys.has(s.code)||this.push(Je[s.code]),this.keys.add(s.code)))},t),window.addEventListener("keyup",s=>this.keys.delete(s.code),t),window.addEventListener("blur",()=>this.clear(),t),window.addEventListener("pointerdown",s=>{this.using(Ta(s)),this.unlock()},{...t,capture:!0});let n=0,r=0;e.addEventListener("pointerdown",s=>{this.isMenu()||this.pointer!==-1||(e.focus({preventScroll:!0}),e.setPointerCapture(s.pointerId),this.pointer=s.pointerId,n=s.clientX,r=s.clientY,s.button===1&&(s.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",s=>s.preventDefault(),t),e.addEventListener("pointermove",s=>{if(this.isMenu()||s.pointerId!==this.pointer)return;this.using(Ta(s));let l=s.clientX-n,h=s.clientY-r;n=s.clientX,r=s.clientY;let p=s.pointerType!=="mouse";p||s.buttons&2?(this.orbit+=l*(p?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=l*.0049*this.sensitivity,this.tilt=za(this.tilt+(this.invert?-1:1)*h*(p?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=s=>{s.pointerId===this.pointer&&(this.pointer=-1,this.middle=!1)};for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,o,t);e.addEventListener("wheel",s=>{this.isMenu()||s.ctrlKey||(this.using("keyboard"),s.preventDefault(),this.zoom=Math.min(2,Math.max(-1.5,this.zoom+Math.sign(s.deltaY)*.3)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new hi;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;pressed=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;pointer=-1;stickId=-1;invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=[];middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.pointer>=0||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.device=e,this.deviceChange(e))}push(e){e&&(this.pressed&e||this.pressed&480&&e&480?this.queued.length<5&&this.queued.push(e):this.pressed|=e)}consume(){this.pressed=this.queued.shift()??0}touchButton(e,a){let t=(r,o,s)=>{let l=this.buttons.get(r);l!==o&&(this.touch.set(r,s),this.buttons.set(r,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(Je[s]),o.classList.add("held"))};e.addEventListener("pointerdown",r=>{this.isMenu()||(r.preventDefault(),e.setPointerCapture(r.pointerId),t(r.pointerId,e,a))}),e.addEventListener("pointermove",r=>{if(!this.touch.has(r.pointerId))return;let o=document.elementFromPoint(r.clientX,r.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(r.pointerId,o,o.dataset.touch)});let n=r=>{if(!this.touch.has(r.pointerId))return;let o=this.buttons.get(r.pointerId);this.touch.delete(r.pointerId),this.buttons.delete(r.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,n)}joystick(e){let a=e.firstElementChild,t=r=>{let o=e.getBoundingClientRect(),s=(r.clientX-o.x-o.width*.5)/(o.width*.36),l=(r.clientY-o.y-o.height*.5)/(o.height*.36),h=ci(s,-l,.088,1.08);this.joyX=h.x,this.joyY=h.y,this.autoPush&&(h.y>.26&&(this.cruising=!0),h.y<-.16&&(this.cruising=!1));let p=Math.max(1,Math.hypot(s,l));a.style.transform="translate("+s/p*o.width*.296+"px,"+l/p*o.height*.296+"px)"};e.onpointerdown=r=>{this.stickId!==-1||this.isMenu()||(r.preventDefault(),this.stickId=r.pointerId,e.setPointerCapture(r.pointerId),t(r),e.classList.add("engaged"))},e.onpointermove=r=>{r.pointerId===this.stickId&&t(r)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,a.style.transform="",e.classList.remove("engaged")};let n=r=>{r.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=n}poll(e){if(document.hidden)return;let a=this.reader.poll(Gr(),e),t=this.reader.value;if(this.actuator=a?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let n=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,a&&this.gamepad&&this.navigate(t);return}let o=0,s=0;if(a&&this.gamepad){for(let f=0;f<16;f++)if(N(n,f)&&(s|=Ki[f]),!(!Rt[f]||!N(t.edge&n,f))&&(this.command(f===13&&this.tracing()?"KeyP":Rt[f]),this.isMenu()))return;(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=za(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(s&~this.priorPad)}this.priorPad=s;for(let f of this.keys)o|=Je[f]||0;for(let f of this.touch.values())o|=Je[f]||0;this.held=o|s|(this.middle?1:0);let l=(f,g)=>+(this.keys.has(f)||this.keys.has(g)),h=this.gamepad?t.x:0,p=this.gamepad?-t.y:0;this.turn=Sa((l("KeyD","ArrowRight")-l("KeyA","ArrowLeft")+h+this.joyX)*this.turnRate);let b=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=Sa(l("KeyW","ArrowUp")-l("KeyS","ArrowDown")+p+b),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,a){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:a,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.pressed=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.pointer=-1,this.queued.length=0,this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var J=(i,e,a)=>Math.min(a,Math.max(e,i)),pi=(i,e,a,t)=>i+(e-i)*(1-Math.exp(-a*t)),Ji=i=>Math.atan2(Math.sin(i),Math.cos(i)),mi=class{yaw=0;y=0;arm=4.85;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,a,t,n,r=e.rider){let o=r[c.speed],s=this.first||t>.5;this.first=!1;let l=r[c.yaw]+a.orbit;this.yaw=s?l:this.yaw+Ji(l-this.yaw)*(1-Math.exp(-t*(a.orbiting?26:this.reduced?11:14.7)));let h=this.yaw,p=r[c.y]+r[c.recoil_y];this.y=s?p:pi(this.y,p,r[c.vy]<0?12:16,t),this.boost=pi(this.boost,r[c.boosted],7,t);let b=4.85+a.zoom+o*.035+this.boost*.36+(n<1?1.19:0),f=-Math.sin(h),g=Math.cos(h),u=r[c.mode]===1||r[c.mode]===3||this.reduced?0:J(-f*r[c.grade_x]-g*r[c.grade_z],-.5,.5);this.grade=s?u:pi(this.grade,u,7,t);let v=.209+a.tilt-this.grade*.255,d=r[c.x]+r[c.recoil_x],m=r[c.z]+r[c.recoil_z],k=this.y+1.26,L=b,z=e.world;for(let j=0;j<8*e.count;j+=8){if(z[j]!==1&&z[j]!==6)continue;let B=0,w=L;for(let y=0;y<3;y++){let E=y===0?d:y===1?k:m,U=y===0?f:y===1?v:g,ee=z[j+4+y]*.5+.115,Y=z[j+1+y]-E;if(Math.abs(U)<1e-4){if(Math.abs(Y)>ee){w=-1;break}continue}let le=(Y-ee)/U,ce=(Y+ee)/U;B=Math.max(B,Math.min(le,ce)),w=Math.min(w,Math.max(le,ce))}w>=B&&B>.1&&(L=Math.min(L,Math.max(.48,B-.12)))}this.arm=s?L:Math.min(L,pi(this.arm,L,8,t));let M=Math.max(k+v*this.arm,p+.32),R=Math.atan2(M-this.y-1.33,this.arm+1.28)+.022+.019*J(-r[c.vy]/10,0,1),G=(this.fov+(this.reduced?0:J(o*.32,0,8)+this.boost*5))*.01745329;return e.frame(d+f*this.arm,M,m+g*this.arm,h,R,n,G,36)}};function Aa(i,e,a,t){let n=e*i[3]+a*i[7]+t*i[11]+i[15],r=(e*i[0]+a*i[4]+t*i[8]+i[12])/n,o=(e*i[1]+a*i[5]+t*i[9]+i[13])/n;return{x:.5+r*.5,y:.5-o*.5,w:n}}var Ra=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var pt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Ea=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],Pa=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var Pt=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],ea=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function Ct(i){let e=i.gates.length?i.kind===3||i.kind===4?"Visit and light "+i.gates.length+(i.gates.length===1?" mural":" murals"):"Pass "+i.gates.length+" gates in order":"",a=i.goal?ea[i.goal]+" \xD7 "+i.target.toLocaleString("en-US"):"";return[e,a].filter(Boolean).join("  /  ")}var gi=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function vi(i){let e=$[i];return[e.x,i===6?16:0,e.z+(i===6?93:97)]}var Et=(i,e)=>{let a=Ra[i],t=a.markers.find(n=>n.kind===10&&n.id===e);return[t.x+a.x,t.y,t.z+a.z,6.4,e+1]},_t=Array.from({length:7},(i,e)=>[Et(e,0),Et(e,1),Et(e,2)]);function K(i,e,a,t=6.9,n=-1){let r=$[i];return[r.x+e,n,r.z+a,t,0]}var jr=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function Or(i,e){if(e===1)return jr[i].map(([n,r])=>K(i,n,r,7.8));let a=[80,61,42,21,0,-27,-52,-76,-101,-124],t=i===1||i===4;return a.slice(0,e===2?8:10).map((n,r)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][r]:t?-Math.min(5,r):0;return K(i,o,n,e===3?4.3:7)})}var Wr=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],Zr=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function bi(i,e,a,t,n,r,o,s=-1,l=-1){let[h,p,b=0,f=0,g=-1]=n,u=g===4?[Et(a,0)]:g===5?[Et(a,1)]:g===6?_t[a]:g>=0?Or(a,g):[];return{id:i,title:e,zone:a,speaker:t,line:r,ending:o,kind:h,seconds:p,goal:b,target:f,gates:u,start:vi(a),yaw:0,chapter:s,index:l}}var ue=pt.flatMap(([,i,e],a)=>e.map(([t,n,r,o],s)=>{let l=[[0,s===0&&a===0?88:62,0,0,0],[2,85+a*4,0,0,1],[3,160,0,0,4],Wr[i],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return bi("chapter-"+a+"-"+s,n,i,t,l[s],r,o,a,a*7+s)})),Vr=[[K(6,0,64),K(6,0,106),K(1,0,-117),K(1,-4,-78),K(1,-4,-31),K(1,2,-8),K(1,3,37),K(1,0,77)],[K(1,0,79),K(1,-4,42),K(1,1,12),K(1,0,-46),K(1,0,-95),K(1,0,-122),K(1,-8,-97),K(1,-8,-30),K(1,-8,15),K(1,1,35),K(1,0,94),K(1,0,130),K(0,0,-100),K(0,0,-55),K(0,0,0),K(0,0,77)],[0,1,6].flatMap((i,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(a=>K(i,0,a,10)))];for(let i=0;i<3;i++){let[e,a,t,n]=Ea[i],r=bi("finale-"+i,a,[6,1,0][i],e,[i===1?7:10,[150,210,280][i],i===2?1:0,i===2?3e3:0],t,n,7,49+i);r.gates=Vr[i],i===0&&(r.start=[0,16,-560],r.yaw=Math.PI),ue.push(r)}var He=Pa.flatMap((i,e)=>i.map((a,t)=>{let n=Zr[t].slice();n[3]&&(n[3]+=Math.floor((n[3]||0)*e*.085));let r=[9,2,6,5,3,10,7][e],o=gi[n[0]];return bi("side-"+e+"-"+t,a,e,r,n,o,"That one goes on the wall at "+$[e].local+". Come by any time to beat it.")})),Ca=[...ue,...He];function yi(i){let e=i.points[0],a=i.points[1],t=s=>(e[0]-s.x)**2+(e[2]-s.z)**2,n=$.findIndex(s=>t(s)===Math.min(...$.map(t))),r=0;for(let s of JSON.stringify(i))r=Math.imul(r,31)+s.charCodeAt(0)|0;let o=bi("custom-"+(r>>>0),i.name,n,0,[i.kind,i.seconds,i.kind===1?1:0,i.kind===1?i.target:0],gi[i.kind],"New ink on the route map.");return o.gates=i.points.slice(1).map(([s,l,h])=>[s,l,h,5.2,0]),o.start=e,o.yaw=Math.atan2(a[0]-e[0],e[2]-a[2]),o}function xi(i){if(!i||typeof i!="object")return!1;let e=i;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite)&&a[1]>=-4&&a[1]<=105&&$.some(t=>Math.abs(a[0]-t.x)<=144&&Math.abs(a[2]-t.z)<=144))}var qr='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function _a(i){return[...i.querySelectorAll(qr)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function ki(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function It(i){let e=_a(i),a=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];ki(a)}function Ia(i,e){if(i instanceof HTMLSelectElement)return i.options.length&&(i.selectedIndex=(i.selectedIndex+e+i.length)%i.length,i.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(i instanceof HTMLInputElement&&(i.type==="range"||i.type==="number")){try{e>0?i.stepUp():i.stepDown()}catch{return!0}return i.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function ta(i,e,a){let t=_a(i),n=document.activeElement;if(!t.includes(n)){It(i);return}if(e&&Ia(n,e))return;let r=n.getBoundingClientRect(),o=r.left+r.width/2,s=r.top+r.height/2,l=1/0,h;for(let p of t){if(p===n)continue;let b=p.getBoundingClientRect(),f=b.left+b.width/2,g=b.top+b.height/2,u=(f-o)*e+(g-s)*a;if(u<3)continue;let v=Math.abs(e?g-s:f-o),d=e?Math.max(r.top-b.bottom,b.top-r.bottom,0):Math.max(r.left-b.right,b.left-r.right,0),m=d===0,k=u+.28*v+d*(2.7+Math.min(1.7,d/u))+(m?0:36);k<l&&(l=k,h=p)}h&&ki(h)}function Qr(i){let e=document.activeElement;if(!i.contains(e)){It(i);return}if(e instanceof HTMLSelectElement){Ia(e,1);return}e.click()}function Ft(i,e){(e.dx||e.dy)&&ta(i,e.dx,e.dy),N(e.edge,0)&&Qr(i)}function Fa(i,e,a){e&&(i.scrollTop+=e*a*Math.max(580,i.clientHeight*1.72))}function Mi(i){let e=i.parentElement,a=document.createElement("span");a.className="aim-mark",a.setAttribute("aria-hidden","true"),e.append(a);let t=.5,n=.5;function r(){a.style.left=i.offsetLeft+i.offsetWidth*t+"px",a.style.top=i.offsetTop+i.offsetHeight*n+"px"}return r(),{move(o,s,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),n=Math.min(1,Math.max(0,n+s*l*.885)),r(),[t,n]},get x(){return t},get y(){return n}}}var wi=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let a=e.target.closest("button")?.dataset.key;a!==void 0&&this.type(a)}}open(e,a){this.target=a,this.original=a.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",a=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+a.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),ki(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),ki(this.target),this.target=void 0)}type(e){let a=this.target;if(a){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?a.value=Array.from(a.value).slice(0,-1).join(""):e==="Clear"?a.value="":(a.maxLength<0||a.value.length<a.maxLength)&&(a.value+=e==="Space"?" ":e),a.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(N(e.edge,1)?this.close(!0):N(e.edge,9)?this.close():N(e.edge,2)?this.type("Delete"):N(e.edge,3)?this.type("Space"):Ft(this.root,e),!0):!1}};function Li(i,e){let a=new TextEncoder().encode(JSON.stringify(e)),t="";for(let n of a)t+=String.fromCharCode(n);return"AC1-"+i+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function Si(i,e){let a="AC1-"+i+"-",t=e.trim();if(!t.startsWith(a)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let n=atob(t.slice(a.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(n,r=>r.charCodeAt(0))))}var pe=i=>String(i).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function Ge(i){return Math.floor(i).toString().padStart(2,"0")}function mt(i){return Math.floor(i/60)+":"+Ge(Math.floor(i)%60)+"."+Ge(i%1*100)}function Ti(i){let e=Math.ceil(Math.max(0,i));return Math.floor(e/60)+":"+Ge(e%60)}var Da=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],Ba=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],Ua=["Anton","Barlow Condensed","Barlow"],$a=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),ia=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Dt(i){if(!i||typeof i!="object")return!1;let e=i;if(typeof e.name!="string"||e.name.length>28||!$a(e.bg)||!ia(e.media,Ba.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let a=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(n=>n&&ia(n.tool,Da.length)&&$a(n.ink)&&Number.isFinite(n.size)&&n.size>0&&n.size<=88&&(!("text"in n)||typeof n.text=="string"&&n.text.length<=36)&&(!("font"in n)||ia(n.font,3))&&Array.isArray(n.coords)&&n.coords.length>=4&&n.coords.length%2===0&&(a+=n.coords.length)<=7200&&n.coords.every(r=>Number.isFinite(r)&&r>=-256&&r<=512)))}function Yr(i,e,a,t,n){i.beginPath();for(let r=0;r<20;r++){let o=r*Math.PI/10-.19,s=r%2?.53:1;i.lineTo(e+Math.cos(o)*s*t,a+Math.sin(o)*s*n)}i.closePath(),i.fill()}function Xr(i,e){let a=e.coords,[t,n,r,o]=a,s=r-t,l=o-n;switch(i.save(),i.fillStyle=i.strokeStyle=e.ink,i.lineWidth=e.size,i.lineCap="round",i.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(i.globalCompositeOperation="destination-out"),i.beginPath(),i.moveTo(t,n);for(let h=2;h<a.length;h+=2)i.lineTo(a[h],a[h+1]);i.stroke(),a.length===4&&Math.hypot(s,l)<1&&(i.beginPath(),i.arc(t,n,e.size*.5,0,2*Math.PI),i.fill());break;case 2:i.beginPath(),i.ellipse(t,n,Math.abs(s)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),i.fill();break;case 3:i.fillRect(t,n,s||e.size*2,l||e.size*2);break;case 4:Yr(i,t,n,Math.abs(s)||e.size*2,Math.abs(l)||e.size*2);break;case 5:i.translate(t,n),i.scale((Math.abs(s)||e.size)/32,(Math.abs(l)||e.size)/32),i.beginPath(),i.moveTo(7,-39),i.lineTo(-30,9),i.lineTo(-3,7),i.lineTo(-16,47),i.lineTo(30,-11),i.lineTo(6,-8),i.lineTo(26,-39),i.fill();break;case 6:i.translate(t,n),i.rotate(Math.abs(s)>8?Math.atan2(l,s):0),i.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+Ua[e.font||0]+'"',i.textAlign="center",i.textBaseline="middle",i.fillText(e.text||"AC",0,0,242);break}i.restore()}function $t(i,e){let a=i.getContext("2d"),t=i.width/256;a.save(),a.resetTransform(),a.scale(t,t),a.clearRect(0,0,256,256),a.fillStyle=e.bg,a.fillRect(0,0,256,256);let n=document.createElement("canvas");n.width=n.height=i.width;let r=n.getContext("2d");r.scale(t,t);for(let o of e.layers)if(o.visible){r.clearRect(0,0,256,256);for(let s of o.marks)Xr(r,s);e.media===1&&(a.shadowColor="#fff",a.shadowBlur=t*3.8),e.media===4&&(a.shadowColor="#03edff",a.shadowBlur=t*9),a.drawImage(n,0,0,256,256)}if(a.shadowBlur=0,e.media===2){a.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let s=1;s<256;s+=4)a.beginPath(),a.arc(o,s,1.2,0,7),a.fill()}else if(e.media===3||e.media===5){a.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)a.fillRect(0,o,256,2)}else e.media===6&&(a.strokeStyle="#ffeb17",a.lineWidth=7,a.setLineDash([12,6]),a.strokeRect(6,6,244,244));a.restore()}function Ai(i=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][i%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][i%7],media:i%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:i%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1}]}]}}var zi=(i,e)=>i.map((a,t)=>`<option value="${t}" ${t===e?"selected":""}>${pe(a)}</option>`).join("");function Ha(i,e,a,t,n){let r=structuredClone(e),o=r.layers.length-1,s=0,l,h="#fff6e4",p=14,b="PRISM",f=1,g=[],u=[],v=()=>{g.push(structuredClone(r)),g.length>36&&g.shift(),u.length=0};i.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${pe(r.name)}"><select aria-label="Style">${zi(Ba,r.media)}</select></div>
  <div class="ink-tools">${Da.map((S,_)=>`<button data-tool="${_}">${S}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${zi(Ua,f)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${h}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${aa.map((S,_)=>`<button data-color="${Bt(S)}" title="${Ri[_]}" aria-label="${Ri[_]}" style="background:${Bt(S)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let d=S=>i.querySelector(S),m=d("canvas"),k=d("output"),L=d("textarea"),z=d("[type=color]"),M=d('[aria-label="Print name"]'),R=d(".layers"),G=d("[aria-label=Style]"),j=d(".library");j.innerHTML=zi([...a.map(S=>S.name),...Array.from({length:7},(S,_)=>"Sample \u2022 "+Ai(_).name)],0);let B=()=>{o=Math.min(o,r.layers.length-1),R.innerHTML=zi(r.layers.map((S,_)=>"Layer "+(_+1)+(S.visible?"":" (hidden)")),o),M.value=r.name,G.value=String(r.media),d("[data-ink=visible]").textContent=r.layers[o].visible?"Hide":"Show",d(".words").hidden=s!==6;for(let S of i.querySelectorAll("[data-tool]"))S.setAttribute("aria-pressed",String(Number(S.dataset.tool)===s));for(let S of i.querySelectorAll("[data-color]"))S.setAttribute("aria-pressed",String(S.dataset.color===h));d("[data-ink=undo]").disabled=!g.length,d("[data-ink=redo]").disabled=!u.length,$t(m,r)};M.oninput=()=>r.name=M.value,G.onchange=()=>{v(),r.media=+G.value,B()},z.oninput=()=>{h=z.value,B()},R.onchange=()=>{o=+R.value,B()};let w=d("[type=range]");w.oninput=()=>p=+w.value;let y=d("[aria-label=Caption]");y.oninput=()=>b=y.value;let E=d("[aria-label=Font]");E.onchange=()=>f=+E.value;let U=S=>{let _=m.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(S.clientX-_.left)/_.width))),Math.max(-48,Math.min(304,Math.round(256*(S.clientY-_.top)/_.height)))]},ee=Mi(m),Y=-1,le=S=>{if(l)return;let _=r.layers[o];if(!_.visible){k.textContent="Show this layer to draw on it.";return}if(_.marks.length>=200||r.layers.flatMap(F=>F.marks).reduce((F,O)=>F+O.coords.length,0)>6300){k.textContent="This sheet is full. Try undoing a stroke.";return}v(),l={tool:s,ink:h,size:p,coords:[...S,...S]},s===6&&(l.text=b,l.font=f),_.marks.push(l),$t(m,r)},ce=([S,_])=>{if(!l)return;let F=l.coords;if(l.tool===0||l.tool===7){if(F.length>=840||Math.hypot(S-F[F.length-2],_-F[F.length-1])<1.3)return;F.push(S,_)}else F[2]=S,F[3]=_;$t(m,r)},P=()=>{Y=-1,l=void 0,B()};return m.onpointerdown=S=>{S.preventDefault(),!l&&(m.setPointerCapture(S.pointerId),Y=S.pointerId,le(U(S)))},m.onpointermove=S=>{Y===S.pointerId&&ce(U(S))},m.onlostpointercapture=S=>{Y===S.pointerId&&P()},i.querySelector(".workshop").onclick=async S=>{let _=S.target.closest("button");if(!_||l)return;_.dataset.tool&&(s=+_.dataset.tool),_.dataset.color&&(z.value=h=_.dataset.color);let F=_.dataset.ink;if(F==="save"){r.name=r.name.trim()||"Bay print",Dt(r)?n(r):k.textContent="This print is too large to save. Undo a few strokes.";return}if(F==="code"){let Z=d(".exchange");Z.hidden=!Z.hidden,Z.hidden||(L.value=Li("art",r),L.select())}if(F==="copy"){L.select();try{await navigator.clipboard.writeText(L.value),k.textContent="Art code copied."}catch{k.textContent="Use Copy on the selected code."}}if(F==="paste")try{let Z=Si("art",L.value);if(!Dt(Z))throw Error();v(),r=Z,o=r.layers.length-1,k.textContent="Print loaded."}catch{k.textContent="That art code is invalid or incomplete."}if(F==="open"&&(v(),r=structuredClone(a[+j.value]||Ai(+j.value-a.length)),o=r.layers.length-1),F==="undo"&&g.length&&(u.push(r),r=g.pop()),F==="redo"&&u.length&&(g.push(r),r=u.pop()),F==="fill"&&(v(),r.bg=h),F==="clear"&&(v(),r.layers[o].marks=[]),F==="visible"){v();let Z=r.layers[o];Z.visible=!Z.visible}F==="add"&&r.layers.length<6&&(v(),r.layers.push({visible:!0,marks:[]}),o=r.layers.length-1),F==="delete"&&r.layers.length>1&&(v(),r.layers.splice(o,1));let O=F==="up"?1:F==="down"?-1:0;O&&r.layers[o+O]&&(v(),r.layers.splice(o+O,0,r.layers.splice(o,1)[0]),o+=O),B()},B(),S=>{let _=ee.move(S.rx,S.ry,S.dt*(S.lt>.2?.24:1)).map(F=>Math.round(F*256));Y===-1&&(N(S.edge,7)&&le(_),l&&(N(S.bits,7)?ce(_):P()),N(S.edge,2)&&d("[data-ink=undo]").click(),N(S.edge,3)&&d("[data-ink=save]").click())}}var Ut={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,autoPush:!1},aa=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Ri=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],ze=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],ja={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},Kr=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function tt(i){return ja[i]||Ri}var Oa=ze.reduce((i,[e])=>i+tt(e).length,0),Bt=i=>"#"+i.toString(16).padStart(6,"0");function ra(i,e){if(i==="skin")return Kr[e];if(!ja[i])return aa[e]}function it(i,e){if(i==="skin"||i==="expression"||i==="eyes"||i==="style"||e<3||i==="graphic"&&e===15)return 0;let a=ze.findIndex(([t])=>t===i);return Math.max(1,Math.round((e-2)*(.89+a%5*.27)+a%3))}function Ga(){return{v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Ut},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Na="afterglow-circuit:1",Ei=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),Pi=class{data=Ga();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let a=this.storage.getItem(Na);if(!a){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}let t=JSON.parse(a);if(t.v!==1)throw Error("This save was written by a different version.");let n=Ga();for(let r of["skater","total","best","far","minutes","latestZone","lastTrack"])Number.isFinite(t[r])&&t[r]>=0&&(n[r]=t[r]);if(we[n.skater]||(n.skater=0),(n.latestZone>6||!Number.isInteger(n.latestZone))&&(n.latestZone=0),Array.isArray(t.chips)&&(n.chips=Array.from(new Set(t.chips.filter(r=>Number.isInteger(r)&&r>=0&&r<126)))),Array.isArray(t.visits)&&(n.visits=t.visits.filter(r=>Number.isInteger(r)&&r>=0&&r<7)),Array.isArray(t.seen)&&(n.seen=t.seen.filter(r=>typeof r=="string")),Array.isArray(t.courses)&&(n.courses=t.courses.filter(xi).slice(-16)),Array.isArray(t.designs)&&(n.designs=t.designs.filter(Dt).slice(-12)),Ei(t.murals)&&(n.murals=Object.fromEntries(Object.entries(t.murals).filter(([r,o])=>Number.isInteger(+r)&&+r>=0&&+r<21&&Dt(o)))),Ei(t.outfits)&&(n.outfits=t.outfits),Ei(t.records)&&(n.records=t.records),Ei(t.settings))for(let r of Object.keys(Ut)){let o=t.settings[r];typeof Ut[r]==typeof o&&(typeof o!="number"||Number.isFinite(o))&&Object.assign(n.settings,{[r]:o})}n.story=!!t.story,this.data=n}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Na,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=ue.findIndex(a=>!this.data.records[a.id]);return e<0?ue.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(kt),a=we[this.active],t=a.colors;for(let[l,h]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[Q[h]]=t[l];e[Q.style]=a.fit[0],e[Q.hat]=a.fit[1],e[Q.bag]=a.fit[2],e[Q.build]=a.fit[3],e[Q.graphic]=this.active%8,e[Q.trail]=t[5],e[Q.gloves]=t[6];let[n,r,o,s]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[Q.person]=this.active,e[Q.cut]=n,e[Q.hem]=r,e[Q.expression]=o,e[Q.pins]=s,(this.active===0||this.active===5)&&(e[Q.shirt]=1447216),[0,7,10].includes(this.active)||(e[Q.phones]=0),e[Q.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[Q.gear]=3);for(let[l]of ze){let h=this.data.outfits[this.active]?.[l];Number.isInteger(h)&&h>=0&&h<tt(l).length&&this.rep>=it(l,h)&&(e[Q[l]]=ra(l,h)??h)}return e}apply(e,a){a.set(this.look);let[t,n,r,o,s,l]=we[this.active].stats;e[c.push]=t,e[c.steer]=n,e[c.lift]=r,e[c.glide]=o,e[c.style]=s,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,a)=>[0,1,2].reduce((t,n)=>t|(this.data.murals[a*3+n]?1<<n:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var Jr=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function Ci(i,e){return Jr[i]?.[e-2]}var es=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],_i=class{constructor(e,a){this.k=e;this.player=a;this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;trail=[];ghost=[];samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return Ci(e.zone,this.gate[4])}approach(e=this.approachStep){let a=this.event,t=this.guide?.via[e];if(!a||!t)return;let n=$[a.zone];return[n.x+t[0],t[2]??0,n.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,ji.length)}get pending(){return this.event!==void 0&&this.state[D.launch]===0}get gate(){return this.event?.gates[this.state[D.reached]]}get key(){return"afterglow:ghost:"+(this.event?.id||"")}start(e,a=!1){this.approachStep=0,this.event=e,this.trail=[],this.ghost=[],this.samples=0,this.newChips.clear(),this.replay=a;let t=this.state;t.set(ji),t[D.kind]=e.kind,t[D.goal]=e.goal,t[D.target]=e.target,t[D.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[D.pressure]=this.player.settings.difficulty,t[D.rhythm]=ye[e.zone+7].bpm,t[D.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[D.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let n=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,n.length).set(n),this.count=e.gates.length;try{let o=JSON.parse(this.player.storage?.getItem(this.key)||"[]");Array.isArray(o)&&o.length<9e4&&o.every(Number.isFinite)&&(this.ghost=o)}catch{}let r=this.player.data.records[e.id];(a||e.kind===5)&&r&&r.time>0&&(t[D.limit]=r.time)}chip(e){this.newChips.add(e),this.state[D.chips]=this.newChips.size}tick(e,a){if(!this.event)return;let t=this.state;if(a&&(t[D.launch]=1),!t[D.launch])return;let n=t[D.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[D.reached]>n&&(this.approachStep=0),t[D.reached]>n&&t[D.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.samples++%12===0&&this.trail.length<89e3){let r=this.k.rider;this.trail.push(Math.round(r[c.x]*50),Math.round(r[c.y]*50),Math.round(r[c.z]*50),Math.round(r[c.yaw]*100),r[c.mode])}}finish(){let e=this.event;if(!e)return;let a=this.state;if(!a[D.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,n=a[D.outcome]===1,r=a[D.elapsed],o=Math.floor(this.k.rider[c.bank]),s=a[D.best_chain],l=t.records[e.id],h=n&&(!l||(e.gates.length>0?r<l.time:o>l.score)),p=this.player.rep;if(h&&(t.records[e.id]={score:o,time:r,chain:s,skater:this.player.active},e.gates.length))try{this.player.storage?.setItem(this.key,JSON.stringify(this.trail))}catch{}return n&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:n,personal:h,why:n?e.ending:es[-a[D.outcome]-1],elapsed:r,score:o,chain:s,rep:this.player.rep-p}}describe(){let e=this.event,a=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,a[D.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+ea[e.goal]+" "+Math.floor(a[D.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-a[D.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(a[D.alert]*100)+"%"),t}draw(e,a,t){if(!this.event)return;let n=this.state,r=this.event,o=this.guide;if(o&&this.gate){let l=this.gate;Math.hypot(l[0]-a[c.x],l[2]-a[c.z])<12&&Math.abs(l[1]-a[c.y])<3.5&&(this.approachStep=o.via.length);for(let p=this.approachStep;p<o.via.length;p++){let[b,f,g]=this.approach(p);Math.hypot(b-a[c.x],g-a[c.z])<6.4&&Math.abs(a[c.y]-f)<6&&(this.approachStep=p+1)}let h=this.approach();if(h){let[p,b,f]=h,g=this.approach(this.approachStep+1)??l,u=Math.atan2(p-g[0],f-g[2]);for(let v of[-1,1]){let d=v*.43;e.part(0,p+Math.cos(u)*d,b+.53+.13*Math.sin(t*3),f-Math.sin(u)*d,1.36,.23,.36,3866603,12,u-v*.79)}e.part(7,p,b+.095,f,3,.46,3,3866603,12)}}for(let l=n[D.reached];l<Math.min(r.gates.length,n[D.reached]+3);l++){let[h,p,b]=r.gates[l],f=l===n[D.reached],g=p===-1?r.zone===6&&b<-475&&b>-675?16:0:p,u=f?16772096:2157311,v=Math.atan2(a[c.x]-h,a[c.z]-b),d=f?1.5:.79,m=g+2.1+Math.sin(t*4+l)*.21;if(e.part(21,h,m,b,d,d,.39,u,12,v,0,t*.88),e.part(7,h,g+.115,b,f?5.2:3.2,.52,f?5.2:3.2,u,12),f){for(let k of[-1,1])e.part(5,h+Math.cos(v)*k*2.77,g+1.87,b-Math.sin(v)*k*2.77,.09,3.78,.09,u,12);e.part(7,h,m,b,3.15,2.1,3.15,u,12,v,Math.PI/2)}}if(r.kind===7){let l=n[D.drone_x],h=n[D.drone_z],p=a[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,p,h,1.57,.73,.97,3418183),e.part(4,l,p,h,1.22,.24,1.22,16716604,12);for(let b of[-1,1])e.part(7,l+b,p+.16,h,1.08,1.37,1.08,16721994,12,0,.09)}let s=Math.floor(n[D.elapsed]*10)*5;if(s+4<this.ghost.length){let l=this.ghost[s]/50,h=this.ghost[s+1]/50,p=this.ghost[s+2]/50;if(Math.hypot(l-a[c.x],p-a[c.z])>1.13){e.part(2,l,h+1.67,p,.39,.44,.42,7732991,12),e.part(12,l,h+1.17,p,.49,.67,.334,2537727,12,-this.ghost[s+3]/100);for(let b of[-1,1])e.part(14,l+b*.125,h+.47,p,.162,.84,.19,6945535,12);e.part(21,l,h+2.35,p,.45,.45,.32,16777215,12)}}}};var Ii=class{constructor(e,a){this.city=e;this.run=a}city;run;tiles=new Map;tile(e){let a=e.data.index,t=$[a];if(this.tiles.has(a))return this.tiles.get(a);let n=document.createElement("canvas");n.width=n.height=864;let r=n.getContext("2d");r.scale(3,3),r.translate(144-t.x,144-t.z),r.fillStyle="#373655",r.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let s of[0,1,2])for(let l=0;l<o.length;l+=8){let[h,p,b,f,g,u,v]=o.subarray(l,l+7);if(h>6||h===0||g*v>42800&&h!==3)continue;let d=h===3;if(s===(d?2:h===1?0:1))if(r.beginPath(),d)r.strokeStyle="#f4b724",r.lineWidth=.88,r.moveTo(p,f),r.lineTo(g,v),r.stroke();else if(h===1){if(b+u/2<.02)continue;r.fillStyle=u<1?"#494b71":u<4?"#807c9f":"#141431",r.fillRect(p-g/2,f-v/2,g,v),r.lineWidth=.37,r.strokeStyle="#8886ad",r.strokeRect(p-g/2,f-v/2,g,v)}else r.fillStyle=h===5?"#fff179":h===2?"#c070a0":"#687da7",r.fillRect(p-g/2,f-v/2,g,v)}return r.strokeStyle=t.color,r.lineWidth=.65,r.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(a,n),n}draw(e,a,t,n,r=-1,o){let s=e.getContext("2d"),l=e.width/2,h=r<0,p=h?a[c.x]:$[r].x,b=h?a[c.z]:$[r].z;s.save(),s.fillStyle="#0b5383",s.fillRect(0,0,e.width,e.height),s.translate(l,l),s.rotate(-n),s.scale(l/t,l/t),s.translate(-p,-b);let f=t/80,g=this.run.player,u=this.run.event;for(let v of this.city.zones.values()){let d=$[v.data.index];Math.abs(d.x-p)>144+t*1.5||Math.abs(d.z-b)>144+t*1.5||s.drawImage(this.tile(v),d.x-144,d.z-144,288,288)}for(let v of this.city.zones.values())for(let d of v.spots){if(Math.abs(p-d.x)>t*1.5||Math.abs(b-d.z)>t*1.5)continue;let m=d.zone*18+d.id;if(d.type===10){let k=g.data.murals[d.zone*3+d.id];s.save(),s.translate(d.x,d.z),s.rotate(.7854),s.lineWidth=f*1.1,s.strokeStyle="#0e1329",s.fillStyle=k?"#61ff82":"#16f8ed",s.fillRect(-f*4,-f*4,f*8,f*8),s.strokeRect(-f*4,-f*4,f*8,f*8),k||(s.fillStyle="#0e1329",s.fillRect(-1.81*f,-1.81*f,3.62*f,3.62*f)),s.restore()}else(u?.goal===11?this.run.newChips.has(m):g.data.chips.includes(m))||(s.fillStyle=d.type===12?"#fc62ca":"#fbfcfe",s.beginPath(),s.arc(d.x,d.z,f*(d.type===12?2.38:1.77),0,Math.PI*2),s.fill())}if(u){let v=this.run.state[D.reached];s.beginPath(),s.moveTo(a[c.x],a[c.z]);let d=this.run.guide;if(d){for(let k=this.run.approachStep;k<d.via.length;k++){let[L,,z]=this.run.approach(k);s.lineTo(L,z)}s.strokeStyle="#57ffe5",s.lineWidth=f*1.6,s.setLineDash([f*3,f*2]),s.stroke(),s.setLineDash([]);let m=this.run.approach(d.via.length-1);s.beginPath(),s.moveTo(m&&this.run.approach()?m[0]:a[c.x],m&&this.run.approach()?m[2]:a[c.z])}for(let m=v;m<u.gates.length;m++)s.lineTo(u.gates[m][0],u.gates[m][2]);s.strokeStyle="#ffef54",s.lineWidth=f*1.45,s.setLineDash([f*3,f*2]),s.stroke(),s.setLineDash([]);for(let m=v;m<u.gates.length;m++){let k=u.gates[m];s.beginPath(),s.arc(k[0],k[2],f*(m===v?5:2.4),0,Math.PI*2),s.fillStyle=m===v?"#ffeb00":"#38ccff",s.fill()}u.kind===7&&(s.fillStyle="#ff252e",s.beginPath(),s.arc(this.run.state[D.drone_x],this.run.state[D.drone_z],4*f,0,Math.PI*2),s.fill())}else o&&(s.beginPath(),s.arc(o[0],o[2],4.7*f,0,Math.PI*2),s.fillStyle="#ffea04",s.fill());s.translate(a[c.x],a[c.z]),s.rotate(a[c.yaw]),s.scale(f,f),s.beginPath(),s.moveTo(0,-11),s.lineTo(7,7),s.lineTo(0,4),s.lineTo(-7,7),s.closePath(),s.lineJoin="round",s.strokeStyle="#111127",s.lineWidth=3,s.stroke(),s.fillStyle="#ffeb00",s.fill(),s.restore()}};function Ve(i,e,a=1){let t=i.createGain();return t.gain.value=a,t.connect(e),t}var Fi=class{constructor(e,a){this.player=e;this.index=this.zone=a}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let a=this.ctx=new AudioContext({latencyHint:"interactive"}),t=a.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(a.destination),this.effects=Ve(a,t,0),this.music=Ve(a,t,0);let n=Ve(a,this.music,.84),r=a.createBiquadFilter();r.type="highpass",r.frequency.value=740;let o=a.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=Ve(a,this.music,0),this.ambience=Ve(a,this.music,0);let s=a.createDelay(.5);s.delayTime.value=.18;let l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=790,n.connect(r).connect(o).connect(this.lift),n.connect(s).connect(l).connect(this.ambience),this.analyze=a.createAnalyser(),this.analyze.fftSize=128,n.connect(this.analyze),this.decks=[0,1].map(()=>{let u=new Audio;u.preload="none",u.setAttribute("playsinline","");let v=Ve(a,n,0);return a.createMediaElementSource(u).connect(v),u.onended=()=>{u===this.decks[this.side].media&&this.next(1,!1)},{media:u,volume:v}});let h=this.noise=a.createBuffer(1,2*a.sampleRate,a.sampleRate),p=h.getChannelData(0),b=317;for(let u=0;u<p.length;u++)b=Math.imul(b,1664525)+1013904223>>>0,p[u]=(b/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*u/a.sampleRate));let f=a.createBufferSource();f.buffer=h,f.loop=!0;let g=this.rumble=a.createBiquadFilter();g.type="bandpass",g.Q.value=1.8,this.wheels=Ve(a,this.effects,0),f.connect(g).connect(this.wheels),f.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let a=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:a.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:a.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,a,t=!1){!t&&e===this.zone&&a===this.task||(this.zone=e,this.task=a,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(a?7:this.player.lights[e]===7?14:0))))}next(e,a=!0){a&&(this.manual=!0),this.tune(a||this.manual?(this.index+ye.length+e)%ye.length:(this.index+7)%ye.length)}tune(e,a=!1){if(e===this.index&&!a&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let n=this.decks[this.side];this.side=1-this.side;let r=this.decks[this.side],o=ye[e];r.media.src=xe("../radio/"+o.file+".mp3"),r.volume.gain.cancelScheduledValues(t.currentTime),r.volume.gain.setValueAtTime(0,t.currentTime);let s=this.side,l=++this.session;r.media.play().then(()=>{if(this.stopped||l!==this.session)return;let h=t.currentTime,p=a?.36:1.35;r.volume.gain.linearRampToValueAtTime(1,h+p),n.volume.gain.cancelScheduledValues(h),n.volume.gain.setValueAtTime(n.volume.gain.value,h),n.volume.gain.linearRampToValueAtTime(0,h+p),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&n.media.pause()},(p+.12)*1e3)}).catch(h=>{this.stopped||l!==this.session||s!==this.side||h.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,a,t,n=!1,r=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let s=Ve(o,this.effects,0),l=o.currentTime;if(s.gain.linearRampToValueAtTime(.001,l),s.gain.linearRampToValueAtTime(a,l+.007),s.gain.exponentialRampToValueAtTime(1e-4,l+t),n){let h=o.createOscillator();h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(e*r,l+t),h.connect(s),h.start(l),h.stop(l+t+.01)}else{let h=o.createBufferSource();h.buffer=this.noise;let p=o.createBiquadFilter();p.type="bandpass",p.Q.value=1.6,p.frequency.value=e,p.frequency.exponentialRampToValueAtTime(e*r,l+t),h.connect(p).connect(s),h.start(l,Math.random()),h.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,a,t,n){let r=this.ctx;if(!r||this.fault||this.stopped||r.state!=="running")return;let o=r.currentTime,s=e[c.mode],l=J(e[c.speed]/26,0,1),h=s!==1&&s!==6;this.wheels.gain.setTargetAtTime(h?l*(s===2?.25:s===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(s===2?2630:s===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(n*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let p=this.decks[this.side].media;this.decks[1-this.side].media!==p&&p.duration-p.currentTime<1.68&&!p.paused&&this.next(1,!1),this.tempo+=a,h&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var $i=class{constructor(e,a,t){this.hud=e;this.chase=a;let n=this.panel;n.id="photo",n.hidden=!0,n.setAttribute("aria-label","Photo mode"),e.host.append(n);let r=e.input.canvas;r.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.pointer=o.pointerId,this.lastX=o.clientX,this.lastY=o.clientY,r.setPointerCapture(o.pointerId),r.focus()}},{signal:t}),r.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),r.addEventListener("pointermove",o=>{if(!this.active||o.pointerId!==this.pointer)return;let s=(o.clientX-this.lastX)/r.clientWidth,l=(o.clientY-this.lastY)/r.clientHeight;this.lastX=o.clientX,this.lastY=o.clientY,o.buttons&2||o.shiftKey?(this.pan=J(this.pan-s*this.range*1.4,-12,12),this.lift=J(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=s*5.1,this.pitch=J(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),r.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=J(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),n.oninput=o=>{let s=o.target;if(s.dataset.param&&(Object.assign(this,{[s.dataset.param]:+s.value}),this.sync()),s.name==="weather"&&(this.weather=+s.value,this.dirty=!0),s.name==="subject"&&(this.subject=s.checked,this.dirty=!0),s.dataset.effect!==void 0){let l=1<<Number(s.dataset.effect);this.flags=s.checked?this.flags|l:this.flags&~l,this.dirty=!0}},n.onclick=o=>{let s=o.target.closest("button")?.dataset.photo;s==="close"&&this.exit(),s==="capture"&&this.capture(),s==="reset"&&this.open(),s==="grid"&&n.classList.toggle("thirds"),s==="hide"&&this.toggle(),s==="lens"&&n.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,a=this.hud,t=a.hints.run.player;a.radio.pause(!0),a.input.clear(),a.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=J(this.chase.arm,.9,14),this.yaw=this.chase.yaw,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let n=(r,o,s,l,h)=>`<label>${r} <input aria-label="${r}" type="range" data-param="${o}" min="${s}" max="${l}" step="${h}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${$[a.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${n("Distance","range",.75,45,.05)}${n("Height","lift",-1.5,15,.05)}${n("Pan","pan",-12,12,.05)}
    ${n("Field of view","fov",20,96,1)}${n("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${Lt.map((r,o)=>`<label>${r}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),a.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let a=e.dataset.param,t=this[a];e.value=String(t),e.nextElementSibling.textContent=a==="fov"?t+"\xB0":a==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=ne(11,"Orbit")+ne(6,"Out")+ne(7,"In")+ne(2,"Save")+ne(3,"Hide")+ne(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Tap to restore hidden controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(N(e.edge,1)||N(e.edge,9)){this.exit();return}N(e.edge,2)&&this.capture(),N(e.edge,3)&&this.toggle(),N(e.edge,8)&&this.open(),N(e.edge,5)&&this.panel.classList.toggle("with-lens"),N(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||Ft(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=J(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=J(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=J(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=J(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,a,t,n){let r=e.rider,o=Math.cos(this.yaw),s=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),h=r[c.x]-s*l+o*this.pan,p=r[c.z]+o*l+s*this.pan,b=r[c.y]+this.lift+this.range*Math.sin(this.pitch),f=e.frame(h,b,p,this.yaw,this.pitch,a,this.fov*Math.PI/180,Math.max(27,this.range*2));return f[40]=[t,0,.6,.48,1][this.weather],f[41]=[n,0,0,1,0][this.weather],f[42]=f[43]=0,f}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,a=t=>{let n=this.panel.querySelector("[role=status]");n&&(n.textContent=t)};a("Printing\u2026"),e.toBlob(t=>{if(!t){a("Could not save this frame.");return}let n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download="prism-bay-"+Date.now()+".png",r.click(),a("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(n),6e3)},"image/png")}};function Wa(){let i=(a,t,n)=>`<i data-pad="${a}" style="left:${t/3.8}%;top:${n/2.1}%">${se(a)}</i>`,e=a=>{let t=Ze[a];return`<span>${se(t.pad)} ${a}</span>`};return`<div class="diagram">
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
 </div><div class="face-guide">${e("jump")}${e("spin")}${e("grab")}${e("flip")}</div>`}function Za(i,e){for(let a of i.querySelectorAll("[data-pad]")){let t=+a.dataset.pad;if((e.edge|e.released)&1<<t&&a.classList.toggle("down",N(e.bits,t)),t===10||t===11){let[n,r]=t===10?[e.x,e.y]:[e.rx,e.ry],o=n*32+"% "+r*32+"%";a.style.translate!==o&&(a.style.translate=o)}}}var gt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore"],Va=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Ae=i=>Math.floor(i).toLocaleString("en-US");var ts={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},ke=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ts[i]}"/></svg>`,at=i=>xe("../art/skater-"+i+".webp"),qa=(i,e)=>i.style.transform="scaleX("+J(e,0,1)+")";function oe(i,e){i.textContent!==e&&(i.textContent=e)}var is=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function as(){return is.map(i=>{let e=Ze[i],a=i==="boost"?ke("bolt"):i==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${i}" aria-label="${e.title}">${a}<span>${e.touch}</span></button>`}).join("")}var rs=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],Di=class{constructor(e,a,t,n,r){this.host=e;this.input=a;this.radio=t;this.hints=n;this.atlas=r;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${rs.map(([o,s,l])=>`<button title="${s}" aria-label="${s}" id="btn-${o}" data-cmd="${l}">${ke(o)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><i id="job-command" aria-hidden="true">${se(13)}</i></button>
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
    <div class="touch-actions">${as()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let s=o.target.closest("[data-cmd]")?.dataset.cmd;s&&(a.unlock(),a.command(s))},this.el.querySelectorAll("[data-touch]").forEach(o=>a.touchButton(o,o.dataset.touch)),a.joystick(this.fields.stick),t.song=o=>this.record(o),n.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,a=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||a.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?se(9):ke("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.fields.avatar.src=at(e.active),this.host.classList.toggle("contrast",a.contrast),this.host.classList.toggle("reduce",a.reduced),this.fields["btn-sound"].innerHTML=ke(this.radio.muted?"mute":"sound")}record(e){let a=this.fields["on-air"];a.hidden=!1,this.musicTimer=3.72,a.querySelector("img").src=xe("../art/"+ye[e].art),a.querySelector("strong").textContent=ye[e].title}notice(e,a=3){oe(this.fields.notice,e),this.timer=a,this.fields.notice.hidden=!1}pop(e,a=!1){let t=this.fields.combo;t.hidden=!1,t.className=a?"lost":"",oe(t,e),this.hitTimer=1.05,t.getAnimations().forEach(n=>{n.currentTime=0,n.play()})}onZone(e,a=!1){oe(this.fields.district,$[e].name),this.zone=e,a||this.notice("Now skating  /  "+$[e].name,2.45)}guide(e){let a=this.hints.run,t=a.event,n=this.touch?"touch":this.input.device,r=o=>di(o,n);return this.touch?a.player.settings.hints?a.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&a.guide&&a.approach()&&e[c.speed]<2?a.guide.note:!t&&!this.hints.tracing&&this.hints.near<0&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":"":"":this.hints.near>=0?r("remix")+" Remix wall "+Ge(this.hints.near+1):this.hints.tracing?r("gate")+" Drop gate   \u2022   "+(n==="xbox"?r("pause")+" Routes":"<kbd>U</kbd> Edit route"):a.player.settings.hints?e[c.mode]===6?r("jump")+" Pull up":a.pending?(n==="xbox"?fi(n)+" \u2191":"<kbd>W</kbd>")+" Push off to start the clock":a.guide&&a.approach()&&(e[c.speed]<2||a.state[D.elapsed]-a.state[D.last_touch]<6)?a.guide.note:t?.kind===8?r("jump")+" Jump on the pulse":t?.goal===3?r("manual")+" Hold for manual    "+(n==="xbox"?fi(n):"<kbd>A</kbd> <kbd>D</kbd>")+" Balance":t?.goal===7?"Build Flow, then hold "+r("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+r("grind")+" for assist":t?.goal===5?r("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?r("jump")+" Jump off   "+r("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?fi(n)+" Skate   "+r("jump")+" Jump   "+(n==="xbox"?r("grab")+" Grab   "+r("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?r("jump")+" Jump twice   "+r("grab")+" Grab   "+r("spin")+" Spin":this.hintTime<18?r("flip")+" Flip   "+r("special")+" Special   "+r("boost")+" Boost":this.hintTime<26?r("map")+" Map   "+r("reset")+" Reset   "+r("pause")+" Menu":"":""}draw(e,a,t,n,r,o){if(this.el.hidden=this.hide,this.hide)return;let s=this.fields,l=this.hints,h=l.run,p=this.radio,b=h.player,f=h.event,g=e[c.high_flow]>0,u=h.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,s["on-air"].hidden=this.musicTimer<=0||this.touch||!!f,s.stick.classList.toggle("cruising",this.input.cruising),s["job-command"].hidden=!!f||l.tracing,s["touch-e"].hidden=l.near<0,s["touch-p"].hidden=!l.tracing,s.notice.hidden=this.timer<=0,s.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(gt[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+Ae(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],qa(s.tank,e[c.flow]*.01),oe(s.drive,g?"On fire":"Flow"),s.tank.classList.toggle("full",g),oe(s.percent,Math.floor(e[c.flow])+"%"),oe(s.score,Ae(e[c.bank])),oe(s.speed,String(Math.round(e[c.speed]*3.6))),oe(s.style,e[c.boosted]?"Boost":Va[e[c.mode]]),s.chain.hidden=e[c.combo]<=0,s.chain.hidden||(oe(s.pot,Ae(e[c.combo])),oe(s.multi,"\xD7"+e[c.multiplier].toFixed(2)),oe(s.move,gt[e[c.last]]+"  +"+Ae(e[c.award])),qa(s.timer,e[c.expiry]/(2.25*e[c.tolerance]))),s.balance.hidden=![2,4].includes(e[c.mode])||b.settings.autoBalance,s.balance.hidden||(s.balance.querySelector("i").style.left=J(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(s.radar,e,55,a[36],-1,l.pin),s.compass.style.transform="rotate("+-a[36]+"rad) translateY(-415%) rotate("+a[36]+"rad)",this.mapWait=.08);let v=ue[b.stage];if(f?(oe(s.task,Ti(u[D.limit]-u[D.elapsed])+(h.pending?"  /  Ready":"")),oe(s.mission,f.title),oe(s["job-info"],h.describe()),s.job.classList.toggle("urgent",u[D.limit]-u[D.elapsed]<10)):(oe(s.task,l.tracing?"Recording":v?"Story  "+Ge(b.stage+1)+" / 52":"Afterparty"),oe(s.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):v?.title||"Free roam"),oe(s["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),s.job.classList.remove("urgent")),s.pulse.hidden=f?.kind!==8,!s.pulse.hidden){let L=u[D.elapsed]*u[D.rhythm]/60%1;s.pulse.querySelector("span").style.transform="scale("+(2.1-L*1.1)+")",s.pulse.classList.toggle("lit",L>.78||L<.22)}let d=h.approach(),m=d||l.target;if(s.arrow.classList.toggle("via",!!d),s.arrow.hidden=!m,m){let[L,z,M]=m,R=Ji(Math.atan2(L-e[c.x],e[c.z]-M)-a[36]),G=Math.hypot(L-e[c.x],M-e[c.z]),j=z===-1?M<-475&&M>-675&&L>-110&&L<110?16:0:z,B=Aa(a,L,j+3.55,M),w=B.w>0&&B.x>.17&&B.x<.81&&B.y>.14&&B.y<.79;s.arrow.style.left=(w?B.x:J(.5+R*.31,.12,.88))*100+"%",s.arrow.style.top=(w?Math.max(.13,B.y-.045):.29)*100+"%",s.arrow.querySelector("b").style.transform="rotate("+(w?Math.PI:R)+"rad)",oe(s.arrow.querySelector("span"),(d?"Via  ":"")+Math.round(G)+" m"+(z>=0&&z>e[c.y]+3?" \u2191":""))}let k=this.guide(e);k!==this.state&&(s.hint.innerHTML=k,this.state=k),s.hint.hidden=!k,s.stats.hidden=!this.profile,this.profile&&oe(s.stats,`${r}  /  ${n} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${h.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]}`)}};var Qa=()=>new URL("../",import.meta.url).href,H=(i,e,a="")=>`<button class="${a}" data-act="${i}">${e}</button>`;function qe(i,e,a,t){return`<label class="pref">${i}<select data-select="${t}" aria-label="${i}">${e.map((n,r)=>`<option value="${r}" ${a===r?"selected":""}>${pe(n)}</option>`).join("")}</select></label>`}function Fe(i,e){return`<div class="head-row"><h2>${i}</h2><p>${e}</p></div>`}function Ya(i,e,a){let t=e.data,n=we[i.speaker],r=t.records[i.id],o=!!a,s=a?.win,l=i.index<0,h=i.index===51&&s,p=i.seconds*([1.55,1,.8][e.settings.difficulty]||1),b=Ci(i.zone,i.gates[0]?.[4])?.note??(i.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":gi[i.kind]),f=o?s?h?"Festival live!":a.personal?"Personal best":"Delivered":"Try another line":l?"Local event":i.chapter===7?"Finale":"Chapter "+(i.chapter+1)+" / "+pt[i.chapter][0];return`<article class="conversation" style="--d:${$[i.zone].color}">
  <div class="caller"><img src="${at(i.speaker)}" alt=""><b>${n.name}</b></div>
  <div class="call">
   <span class="eyebrow">${f}</span>
   <h2>${pe(i.title)}</h2>
   <p class="talk">${s?pe(i.ending):o?pe(a.why)+". "+pe(b):pe(i.line)}</p>
   ${o?`<div class="results">${[["Time",mt(a.elapsed)],["Score",Ae(a.score)],["Chain",String(a.chain)],["Rep","+"+a.rep]].map(([g,u])=>`<div>${g}<strong>${u}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${$[i.zone].name}  /  ${Pt[i.kind]}  /  ${Ti(p)}</b>
   <strong>${Ct(i)}</strong>${i.line===b?"":"<p>"+b+"</p>"}</div>`}
   ${r?`<p class="pb">Best  \u2022  ${mt(r.time)}   /   ${Ae(r.score)} pts   /   ${we[r.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&s&&!l&&ue[e.stage]?H("next","Next call \u2192","main-action"):""}
   ${H("start",o?"Retry":"Start ride \u2197",!s||l?"main-action":"soft")}
   ${r&&i.gates.length&&i.kind!==5?H("ghost","Race ghost"):""}
   ${H("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function Xa(){let i=(n,r,o,s)=>{let l=Ze[n];return[r??l.title,o??l.label,se(l.pad),s??l.touch]},a=[["Push / brake","W / S",se(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance","A / D",se(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",se(11),"Swipe"],i("jump","Jump twice / kick off","Space"),i("boost","Boost with Flow"),i("slide","Drift / slide"),i("manual","Manual"),i("grind","Grind assist"),i("grab",void 0,"J / Z"),i("spin",void 0,"K / X"),i("flip",void 0,"L / C"),i("special",void 0,"I / V"),i("reset","Retry / respawn","R","\u21BB"),i("remix","Paint / studio"),i("map"),i("story","Story call"),i("gate","Drop a gate"),["Change track","[ / ]",se(14)+se(15),"Settings"],i("pause")].map(n=>`<tr>${n.map(r=>"<td>"+r+"</td>").join("")}</tr>`).join(""),t=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return Fe("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${a}</tbody></table>
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${Wa()}
 <p>Click the left stick for extra rail assist and the right stick to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${t.map((n,r)=>`<tr><td>${n}</td>${[1,9,17,25].map(o=>"<td>"+gt[o+r]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((n,r)=>`<tr><td>${n}</td>${[0,1,2,3].map(o=>"<td>"+gt[43+r*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function Ka(i){let e=i.data,a=ze.reduce((o,[s])=>o+tt(s).filter((l,h)=>it(s,h)<=i.rep).length,0),t=[["Story calls",i.stage+" / 52"],["Side events",He.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",i.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",a+" / "+Oa],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Ae(e.best)],["Points banked",Ae(e.total)]],n=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",i.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",i.lights.every(o=>o===7),"Light every wall"],["Selector",i.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],r=Object.keys(e.records).reverse().map(o=>{let s=e.records[o],l=ue.find(h=>h.id===o)||He.find(h=>h.id===o);return`<tr><td>${l?pe(l.title):"Custom line"}</td><td>${we[s.skater]?.nick||"Local"}</td><td>${mt(s.time)}</td><td>${Ae(s.score)}</td></tr>`}).join("");return Fe("Your record",i.rep+" rep   /   "+(i.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,s])=>`<div><span>${o}</span><b>${s}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${n.map(([o,s,l])=>`<div class="${s?"won":""}"><b>${s?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${r?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${r}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function Ja(i,e,a){let t=i.settings,n=(l,h,p,b,f=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${p}" max="${b}" step="${f}" value="${t[h]}" data-set="${h}"><b>${t[h]}</b></span></label>`,r=(l,h)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[h]?"checked":""} data-set="${h}"></label>`,o=(l,h,p)=>qe(l,p,Number(t[h]),"set-"+h),s=ye[e.index];return Fe("Settings",a+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${o("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${o("Rail assist","assist",["Manual only","Standard","Wide"])}
 ${r("Automatic balance","autoBalance")}
 ${r("Control hints","hints")}
 ${r("Touch controls","touch")}
 ${r("Touch auto-push","autoPush")}
 ${n("Steering response","steering",.4,1.6,.05)}
 ${n("Camera sensitivity","sensitivity",.3,2.5,.1)}
 ${n("Stick dead zone (%)","deadzone",4,38)}
 ${r("Controller vibration","vibration")}
 ${r("Invert camera tilt","invert")}
 <h3>Display</h3>
 ${o("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${qe("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${H("reload","Save & reload")}</div>
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${n("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${n("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${Lt.map((l,h)=>`<label class="pref">${l}<input type="checkbox" data-fx="${h}" ${t.effects&1<<h?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${r("Reduce motion","reduced")}
 ${r("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${xe("../art/"+s.art)}" alt=""><div><b>${s.title}</b><p>${s.genre}</p>
 <div class="row">${H("previous",ke("back"))}${H("mute",ke(e.muted?"mute":"sound"))}${H("skip",ke("next"))}${H("auto","Auto DJ")}</div></div></div>
 ${n("Music","volume",0,100)}${n("Sound effects","fx",0,100)}
 ${qe("Track",ye.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${H("fullscreen","Fullscreen")}${H("profiler","Telemetry")}${H("backup","Export save")}${H("defaults","Defaults")}</div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p></div>
 </div>`}function er(i,e){let a=i.hints.run,t=a.player,n=a.event,r=t.stage,o=ue[r],s=n||o||He[e*15],l=$[e];return Fe("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${at(t.active)}" alt=""><b>${we[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${n?"In progress":o?"Next story call   /   "+Ge(r+1):"Afterparty  /  Local event"}</span>
  <h2>${pe(s.title)}</h2><p>${$[s.zone].name}   \u2022   ${Ct(s)}</p>
  <div class="row">${H("resume","Resume \u2197","main-action")}${n?H("restart","Retry")+H("quit","Leave event"):H(o?"next":"local","View call")}</div>
  <h3>${a.guide?"Suggested approach":"Locals say"}</h3><p>${a.guide?.note??l.guide}</p>
  <div class="row">${H("help","Controls")}${H("reset","Respawn")}${H("photo","Photo mode")}${H("fullscreen","Fullscreen")}<a class="btn" href="${Qa()}">Exit to site \u2197</a></div>
  </div></div>`}function tr(i,e){let a=$[e],t=i.hints.run.player,n=t.lights[e];return Fe(a.name,a.local+"   /   "+a.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(r=>r<0?"<div></div>":`<button style="--d:${$[r].color}" data-act="zone-${r}" aria-pressed="${r===e}">${$[r].name}</button>`).join("")}</div>
  <p>${a.bio}</p><p class="map-progress">${t.data.chips.filter(r=>Math.floor(r/18)===e).length}/18 chips   \u2022   ${He.filter(r=>r.zone===e&&t.data.records[r.id]).length}/15 local events</p>
  <div class="row">${H("warp",i.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?H("pier","Breakwater \u2197"):""}${H("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${_t[e].map((r,o)=>H("pin-"+o,(n&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(r[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function ir(i,e,a,t){let n=t?He.filter(r=>r.zone===e):ue.filter(r=>r.chapter===a);return Fe("Dispatch",Ge(i.stage)+" / 52 story calls   \u2022   "+He.filter(r=>i.data.records[r.id]).length+" / 105 local events")+`<div class="row shelf">${H("story","Story",t?"":"on")}${H("side","Local events",t?"on":"")}
 ${t?qe("District",$.map(r=>r.name),e,"events"):qe("Chapter",[...pt.map(([r],o)=>o+1+"   "+r),"8   The festival"],a,"chapter")}</div>
 <div class="jobs">${n.map(r=>{let o=i.data.records[r.id];return`<button data-act="job-${r.id}" ${!t&&r.index>i.stage?"disabled":""}>
   <img src="${at(r.speaker)}" alt=""><span><small>${Pt[r.kind]}   /   ${$[r.zone].name}</small><strong>${pe(r.title)}</strong></span>
   <span class="description">${Ct(r)}</span><b>${o?"\u2605 "+mt(o.time):!t&&r.index>i.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function ar(i,e,a){let t=i.active,n=we[t],r=ze[e][0],o=i.data.outfits[t]?.[r],s=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${ke("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,h)=>`<button data-act="focus-${h}" aria-pressed="${h===a}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${ke("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${n.name}</h2><span>${n.role}   /   ${i.rep} rep</span></div>
   <p>\u201C${n.line}\u201D</p>
   <div class="faces">${we.map((l,h)=>`<button data-act="skater-${h}" aria-pressed="${t===h}" aria-label="${l.name}" title="${l.name}"><img src="${at(h)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${n.stats.map((l,h)=>`<div>${s[h]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${qe("Customize",ze.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${tt(r).map((l,h)=>{let p=ra(r,h),b=it(r,h);return`<button title="${l}${b>i.rep?" \u2022 "+b+" rep":""}" aria-label="${l}" data-act="wear-${h}" aria-pressed="${h===o}" ${b>i.rep?"disabled":""} style="${p?"background:"+Bt(p):""}">${p?"":l}${b>i.rep?"<span>"+b+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":tt(r)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${H("resume","Skate \u2197","main-action")}${H("factory","Original fit")}${H("patch","My print")}</div>
  </div></div>`}function rr(i){let e=i.hints,a=e.run.player,t=e.tracing&&e.draft.length;return Fe("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${di("gate",i.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?H("resume","Keep marking \u2197","main-action")+H("remove","Undo gate")+H("cancel","Discard"):H("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${a.data.courses.length+1}"></label>
 ${qe("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${H("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${H("import","Load route")}${H("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${a.data.courses.map((n,r)=>{let o=yi(n);return`<div class="saved-line"><strong>${pe(n.name)}</strong><span>${Pt[n.kind]} \u2022 ${o.gates.length} gates \u2022 ${n.seconds}s</span><div class="row">${H("run-"+r,"Ride")}${H("code-"+r,"Share")}${H("delete-"+r,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var Ht=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],Bi=class{constructor(e,a){this.hud=e;this.host=a;this.box=e.dialog,this.player=e.hints.run.player,this.box.onclick=t=>{let n=t.target.closest("[data-act]");if(n){this.act(n.dataset.act,n);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let n=t.target;n.dataset.select&&this.select(n.dataset.select,+n.value)},this.box.oninput=t=>{let n=t.target;if(n.dataset.fx!==void 0){let o=1<<Number(n.dataset.fx),s=this.player.settings;s.effects=n.checked?s.effects|o:s.effects&~o,this.host.set()}let r=n.dataset.set;if(r){let o=n.type==="checkbox"?n.checked:+n.value;Object.assign(this.player.settings,{[r]:o}),n.nextElementSibling&&(n.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new wi;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let a=this.box.querySelector("#model")?.getBoundingClientRect();if(a&&a.width&&a.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),n=Math.max(0,t.top-a.top),r=a.height-Math.max(0,a.bottom-t.bottom);e.style.cssText=`top:${a.top}px;left:${a.left}px;width:${a.width}px;height:${a.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${n}px,100% ${n}px,96% ${Math.max(n,r)}px,0% ${Math.max(n,r)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,a=!1){if(this.busy)return;this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),a||(this.confirmation="");let t=this.box.querySelector(".menu-body"),n=t&&a?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.tab=e,this.mapPin=this.painting=void 0;let r=a&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,s="";switch(e){case"Ride":s=er(this.hud,this.playerZone);break;case"Map":s=tr(this.hud,this.zone);break;case"Jobs":s=ir(o,this.zone,this.chapter,this.side);break;case"Crew":s=ar(o,this.slot,this.zoom);break;case"Studio":s=Fe("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+$[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":s=rr(this.hud);break;case"Records":s=Ka(o);break;case"Settings":s=Ja(o,this.hud.radio,this.host.renderer());break;case"Help":s=Xa();break;case"Call":s=Ya(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${xe("../art/ac.webp")}">
   <nav aria-label="Game menu">${Ht.map(p=>`<button data-act="tab-${p}" aria-pressed="${p===e}">${p}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${ke("close")}</button>
  </div><div class="menu-body" data-page="${e}">${s}</div><footer class="pad-guide"></footer></div>`;let l=p=>this.box.querySelector(p);if(l(".menu-body").scrollTop=r,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Crew"){let p=l("#model"),b,f=0,g=0;p.onpointerdown=u=>{b!==void 0||u.button!==0||(b=u.pointerId,p.setPointerCapture(b),f=u.clientX,g=u.clientY)},p.onpointermove=u=>{b===u.pointerId&&(this.angle-=(u.clientX-f)*Math.PI*1.8/p.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(u.clientY-g)*.006)),f=u.clientX,g=u.clientY)},p.onlostpointercapture=()=>{b=void 0},p.onkeydown=u=>{u.code.startsWith("Arrow")&&(u.preventDefault(),u.stopPropagation(),u.code==="ArrowLeft"&&(this.angle-=.17),u.code==="ArrowRight"&&(this.angle+=.17),u.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),u.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let p=this.markers.near,b=o.data.murals[p]||o.data.designs.at(-1)||Ai(this.playerZone);this.painting=Ha(l("#ink-panel"),b,o.data.designs,p,f=>{this.host.print(f,p),this.close()})}this.mode(this.hud.input.device),this.canvas();let h=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(a&&n>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let p=l(".menu-body").querySelectorAll("button,input,select,textarea")[n];p&&!p.matches(":disabled")&&p.focus({preventScroll:!0})}else this.hud.input.gamepad?It(l(".menu-body")):a||h?.focus({preventScroll:!0})}mode(e){if(this.box.dataset.device=e,!this.open)return;let a=this.box.querySelector("[data-pen-help]");a&&(a.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),n=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&n){let r=this.tab==="Studio"?ne(11,"Aim")+ne(7,"Draw")+ne(2,"Undo")+ne(3,"Save"):this.tab==="Crew"?ne(11,"Rotate")+ne(3,"Zoom"):this.tab==="Map"?ne(11,"Aim")+ne(2,"Pin"):ne(11,"Scroll");t.innerHTML=ne(4,"")+ne(5,"Tabs")+r+ne(0,"Select")+ne(1,"Back"),n.contains(document.activeElement)||It(n)}}navigate(e){if(this.busy||!this.open||this.board.navigate(e))return;if(N(e.edge,9)||N(e.edge,1)){this.tab==="Call"&&N(e.edge,1)?this.show("Jobs"):this.close();return}if(N(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(N(e.edge,4)||N(e.edge,5)){let n=N(e.edge,4)?-1:1,r=this.tab==="Call"?"Jobs":this.tab;this.show(Ht[(Ht.indexOf(r)+Ht.length+n)%Ht.length]);return}let a=this.box.querySelector(".menu-body");if(this.tab==="Help"&&Za(a,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),N(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[n,r]=this.mapPin.move(e.rx,e.ry,e.dt);if(N(e.edge,2)){let o=$[this.zone];this.markers.setPin(o.x+(n-.5)*288,-1,o.z+(r-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else Fa(a,e.ry,e.dt);let t=document.activeElement;if(N(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}Ft(a,e)}map(){let e=this.box.querySelector("canvas"),a=$[this.zone],t=this.zone,n=this.hud.atlas;this.mapPin=Mi(e),e.onclick=r=>{let o=e.getBoundingClientRect();this.markers.setPin(a.x+((r.clientX-o.x)/o.width-.5)*288,-1,a.z+((r.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",n.city.load(t).then(()=>{e.isConnected&&(n.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,a){this.event=e,this.result=a,this.show("Call")}next(){let e=ue[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,a){let t=this.player.settings;if(e==="chapter"&&(this.chapter=a,this.show("Jobs")),e==="events"&&(this.zone=a,this.show("Jobs")),e==="slot"){this.slot=a;let n=ze[a][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(n)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(n)?2:["boots","wheels"].includes(n)?3:0,this.angle=["graphic","bag"].includes(n)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(a),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=a!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][a],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:a}),this.host.set())}async act(e,a){if(this.busy)return;let t=this.hud,n=this.markers,r=this.player,o=r.data,s=this.run,l=t.radio,[h,p]=e.split("-"),b=+p,f=g=>this.box.querySelector(g);if(h==="tab"){this.show(p);return}if(h==="job"){let g=Ca.find(u=>u.id===e.slice(4));g&&(g.index<0||g.index<=r.stage)&&this.call(g);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(h)){let g=o.courses[b],u=f("output"),v=f("textarea");if(h==="record"){n.tracing=!0,n.draft=[],s.event=void 0,n.add(s.k.rider),this.close();return}if(h==="run"){this.call(yi(g));return}if(h==="code"){v.value=Li("line",g),v.select(),u.textContent="Share this code to send your route.";return}if(h==="copy"){if(!v.value){u.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),u.textContent="Route code copied."}catch{u.textContent="Use Copy on the selected code."}return}if(h==="remove"&&n.draft.length>1&&n.draft.pop(),h==="cancel"&&(n.tracing=!1,n.draft=[]),h==="delete"){if(this.confirmation!==e){this.confirmation=e,a.textContent="Confirm removal";return}o.courses.splice(b,1),this.confirmation=""}if(h==="import"||h==="store"){if(o.courses.length>=16){u.textContent="Your book is full. Save a code, then remove one line.";return}let d;if(h==="import")try{d=Si("line",v.value)}catch{}else{if(n.draft.length<2){u.textContent="Drop one checkpoint after your starting point.";return}let k=L=>f(L).value;d={name:k("#route-name").trim(),points:n.draft,seconds:+k("#limit"),target:+k("#points"),kind:[0,1,2,5][+k("[data-select=kind]")]}}if(!xi(d)){u.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let m={name:d.name,points:d.points,seconds:d.seconds,target:d.target,kind:d.kind};o.courses.push(m),h==="store"&&(n.tracing=!1,n.draft=[])}r.save(),this.show("Routes",!0);return}switch(h){case"resume":this.close();break;case"reset":case"restart":this.host.go(s.event?.zone??this.playerZone,s.event,s.replay);break;case"quit":s.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,h==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=b,this.show("Map",!0);break;case"story":case"side":this.side=h==="side",this.show("Jobs");break;case"pin":n.pin=_t[this.zone][b],this.close(),t.notice("Remix wall pinned  /  "+$[this.zone].name);break;case"focus":{this.zoom=b,this.elevation=b===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((g,u)=>g.setAttribute("aria-pressed",String(b===u)));break}case"left":case"right":this.angle+=h==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{h==="skater"&&(o.skater=b,this.angle=2.85);let g=o.outfits[r.active]??={};if(h==="factory"&&(o.outfits[r.active]={}),h==="patch"){if(!o.designs.length){this.show("Studio");return}g.graphic=15,this.angle=.21,this.zoom=2}if(h==="wear"){let u=ze[this.slot][0];if(it(u,b)>r.rep)return;g[u]===b?delete g[u]:g[u]=b,(u==="graphic"||u==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!s.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(h==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,f("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let g=document.createElement("a");g.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),g.download="prism-bay-save.json",g.click(),setTimeout(()=>URL.revokeObjectURL(g.href),2e3);break}case"defaults":o.settings={...Ut},this.host.set(),this.show("Settings",!0);break;case"reload":r.save(),location.reload();break}}command(e){if(this.busy)return;let a=this.hud,t=this.run,n=a.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){a.profile=!a.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.close();return}if(e.startsWith("Arrow")){ta(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&a.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":a.hide=!a.hide,a.el.hidden=a.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":n.toggle(),a.settings(),a.notice(n.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":n.next(e==="BracketLeft"?-1:1);break}}};var Ui=class{constructor(e,a,t){this.city=e;this.run=a;this.sparks=t;for(let n of a.player.data.chips)this.collected.add(n)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,a,t,n=5,r=0){this.pin=[e,a,t,n,r]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let a=this.draft[this.draft.length-1];if(a&&Math.hypot(a[0]-e[c.x],a[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,a,t){let n=this.run,r=n.player,o=!this.collected.has(a);if(n.k.e.ac_reward(n.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),n.event?.goal===11&&n.chip(a),!o)return;this.collected.add(a),r.data.chips.push(a);let s=r.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+r.secrets+" of 21"):(s<=1||s%5===0)&&this.notify("Vinyl chips  /  "+s+" of 126   +1 rep"),r.save()}sample(e,a,t,n,r){this.near=-1,this.venue=0;let o=a[c.x],s=a[c.y],l=a[c.z],h=this.run,p=h.player,b=h.event?.goal===11,f=$[r],g=Math.hypot(o-f.x-5,l-f.z-94);if(p.lights[r]&&(this.venue=Math.max(0,1-g/32)),this.pin&&!h.event){let[u,v,d,m,k]=this.pin;if(Math.hypot(o-u,l-d)<=m&&(v===-1||Math.abs(s-v)<3.5))this.notify(k?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let L=v===-1?0:v;e.part(7,u,L+.15,d,4.5,.3,4.5,16771840,12),e.part(21,u,L+2.1+Math.sin(t*3)*.17,d,1.22,1.22,.24,16771840,12,t)}}for(let u of this.city.active){let v=u.x-o,d=u.z-l,m=u.y-s;if(Math.abs(v)>99||Math.abs(d)>99)continue;let k=v*v+d*d;if(u.type===10){let B=u.zone*3+u.id;k<40&&Math.abs(m)<3.48&&(this.near=B);let w=p.data.murals[B],y=t*2.2+B;w&&((w.media===5||w.media===3)&&(e.part(21,u.x,u.y+2.72+.27*Math.sin(y),u.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(y)),e.part(7,u.x,u.y+1.8,u.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(y)*.29)),k<35&&n>0&&a[c.speed]>7&&a[c.risk_cd]===0&&(h.k.e.ac_reward(h.k.p,55,115),a[c.risk_cd]=2.5));continue}let L=u.zone*18+u.id;if(b?h.newChips.has(L):this.collected.has(L))continue;if(k<3.44&&Math.abs(m-.95)<1.98&&n>0){this.collect(u,L,a);continue}let z=u.y+Math.sin(t*2.6+u.id)*.115,M=Math.atan2(o-u.x,l-u.z)+Math.sin(t*2.5+u.id*.77)*.92,R=u.type===12?16729783:16771606;e.part(6,u.x,z,u.z,.81,.081,.81,1053481,0,M,Math.PI/2),e.part(7,u.x,z,u.z,.81,.82,.81,R,12,M,Math.PI/2);let G=u.z+.056*Math.cos(M),j=u.x+.056*Math.sin(M);e.part(21,j,z,G,.403,.403,.045,R,12,M,0,t*1.2),k<180&&e.part(7,u.x,u.y-.85,u.z,.84,.43,.84,R,5)}if(this.tracing)for(let[u,v,d]of this.draft)e.part(7,u,v+.15,d,4.2,.46,4.2,1834990,12)}};var Hi=1/120;async function yl(i){let e=i.querySelector("#stage"),a=i.querySelector("#ui"),t=i.querySelector("#loader"),n=(x,T)=>{t.hidden=!1,t.querySelector("output").textContent=T,t.querySelector("progress").value=x};n(8,"Threading the wheel frames\u2026");let r=new Pi,o=new Jt,s=r.data,l=location.hash==="#breakwater",h=l?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??s.latestZone),p=12,b=async(x,T)=>{let I=await x;return n(p+=15,T),I},[f,g,,u]=await Promise.all([b(Xt.load(),"Checking the bearings\u2026"),b(pa(),"Fitting the skates\u2026"),b(o.load(h),"Opening "+$[h].name+"\u2026"),b(La(),"Hanging the signs\u2026")]),v=new ti(f),d=new ii,m=new _i(f,r),k=new Fi(r,h),L=new Ii(o,m),z=new Ui(o,m,d),M=new ai,R=new mi,G=new AbortController,j=new li,B=new At,w=new At,y=new ui(e,G.signal),E=new Di(a,y,k,z,L),U=(x,T)=>{u[x].getContext("2d").resetTransform(),$t(u[x],T)};for(let[x,T]of Object.entries(s.murals))U(+x+48,T);s.designs.length&&U(47,s.designs.at(-1)),n(81,"Preparing lights and outlines\u2026");let ee;if(r.settings.renderer!=="webgl")try{ee=await ba(e,g,u,r.settings.renderer==="webgpu")}catch(x){console.warn("WebGPU setup failed. Retrying with WebGL 2.",x)}!ee&&r.settings.renderer==="webgpu"&&E.notice("WebGPU unavailable \u2022 using WebGL 2",5);let Y=ee||ya(e,g,u),le=ha(Y,u),ce=Y.software,P=0,S=h,_=0,F=0,O=performance.now(),Z=0,te=0,me=0,ge=0,he=0,re=!1,de=0,$e=0,Me=0,Le=r.lights,Qe=[...vi(h),0],Re=0,vt=()=>{let x=f.rider;s.total+=Math.max(0,x[c.bank]-$e),$e=x[c.bank],s.best=Math.max(s.best,x[c.best]),s.far+=Math.max(0,x[c.distance]-Me),Me=x[c.distance]},bt=()=>{let x=r.settings;r.apply(f.rider,f.outfit),le(f.outfit),y.invert=x.invert,y.sensitivity=x.sensitivity,y.reader.dead=J(x.deadzone*.01,.04,.38),y.turnRate=J(x.steering,.4,1.6),y.vibration=x.vibration&&!x.reduced,y.autoPush=x.autoPush,R.fov=x.fov,R.reduced=x.reduced,E.settings(),k.settings(),r.save()},rt=(x,T=0)=>{let I=f.rider;I[c.x]=x[0],I[c.y]=x[1],I[c.z]=x[2],I[c.yaw]=I[c.travel]=T,Qe=[x[0],x[1],x[2],T],j.ready=!1,R.first=!0,y.tilt=y.orbit=0,d.particles=[]},yt=(x,T,I=!1,V=!1,W=!1)=>{vt(),S=x,E.onZone(x,!0),$e=Me=0,f.rider.set(Pe),m.event=void 0,T&&(m.start(T,I),z.tracing=!1,z.draft=[],z.pin=void 0),W?rt([-296.5,0,101.8],-2.74):rt(T?.start??vi(x),T?.yaw),r.apply(f.rider,f.outfit),le(f.outfit),r.visit(x),k.follow(x,!!T),o.key=1/0,Re=0,z.near=-1,V||E.notice(T?T.title:$[x].name,2)},Gt=async(x,T,I=!1,V=!1)=>{q.busy=!0,y.clear(),o.zones.has(x)||n(57,"Catching the tram to "+$[x].name+"\u2026");try{if(await o.load(x),re)return;yt(x,T,I,!1,V),q.busy=!1,q.close(),O=performance.now(),Z=0}catch{q.busy=!1,q.close(),E.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},Nt=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await i.requestFullscreen({navigationUI:"hide"})}catch{E.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},jt=(x,T)=>{if(s.designs=s.designs.filter(ae=>ae.name!==x.name).slice(-11),s.designs.push(x),U(47,x),Y.update(47,u[47]),T<0){E.notice("Saved to sketchbook   /   Equip in Crew"),r.save();return}let I=!s.murals[T];s.murals[T]=x,Le=r.lights,U(48+T,x),Y.update(48+T,u[48+T]),I&&f.e.ac_reward(f.p,55,325);let V=f.rider;d.burst(V[c.x],V[c.y]+1.32,V[c.z],1769419,41,2.2),k.sparkle();let W=Le[S]===7;E.notice(W?"Circuit live  /  The neighborhood is back":I?"Light rail and lift active  /  +3 rep":"Remix updated",4),W&&!m.event&&k.follow(S,!1,!0),r.save()},X=new $i(E,R,G.signal),q=new Bi(E,{go:Gt,set:bt,fullscreen:Nt,print:jt,photo:()=>X.open(),renderer:()=>Y.name});yt(h,void 0,!1,!0,l),bt(),r.error&&E.notice(r.error,8),y.isMenu=()=>q.open||q.busy||X.active,y.command=x=>X.active?X.key(x):q.command(x),y.tracing=()=>z.tracing,y.unlock=()=>k.unlock(!y.gamepad),k.blocked=()=>E.notice("Tap the street or press a key to enable sound",6),y.disconnected=()=>{!q.open&&!X.active&&q.show("Ride"),E.notice("Controller disconnected. Reconnect or use another input.")},y.deviceChange=x=>{E.settings(),q.mode(x),X.controls()},y.navigate=x=>X.active?X.navigate(x):q.navigate(x),o.fault=x=>E.notice(x);let xt=()=>{!X.active&&!q.open&&!q.busy&&f.rider[c.distance]>1&&q.show("Ride"),r.save(),y.clear()},De={signal:G.signal};window.addEventListener("pagehide",()=>r.save(),De),window.addEventListener("resize",()=>q.canvas(),De),e.addEventListener("graphics-lost",()=>{r.settings.renderer="webgl",r.save(),location.reload()},De),e.addEventListener("webglcontextlost",x=>{x.preventDefault(),xt(),n(80,"Restoring graphics\u2026")},De),e.addEventListener("webglcontextrestored",()=>location.reload(),De),document.addEventListener("visibilitychange",()=>{document.hidden?(xt(),k.ctx?.suspend().catch(()=>{})):(k.ctx?.resume().catch(()=>{}),O=performance.now())},De);let Se=ce?1:3,st=0,nt=0,ot=O,Ee=0,lt=x=>{if(re)return;te=requestAnimationFrame(lt);let T=r.settings;y.poll(J((x-ot)/1e3,0,.096)),ot=x;let I=[0,30,60,120][T.cap],V=!0,W=Math.max(0,Math.min(.125,(x-O)/1e3));if(X.active){if(Z=0,O=x,Ee=0,B.reset(),!X.dirty||document.hidden)return}else if(q.open||q.busy||document.hidden){if(Z=0,O=x,Ee=0,B.reset(),!q.isCrew||document.hidden||!w.due(x,I===30?30:60))return;q.canvas()}else if(V=B.due(x,I),Ee+=W,ge+=Math.max(0,x-O),V&&me++,O=x,ge>950&&(he=Math.round(me*1e3/ge),me=ge=0,!T.quality)){let ve=I||60;st=he<Math.min(42,ve*.78)?st+1:0,nt=he>=Math.min(57,ve*.96)?nt+1:0,st>=2&&Se>1&&(Se--,st=0),nt>=10&&Se<3&&(Se++,nt=0)}let ae=X.active?Math.max(T.quality,ce?2:3):T.quality||Se,Te=e.clientWidth||1,Gi=e.clientHeight||1,sa=q.isCrew&&!ce?Math.min(2.3,1680/Math.max(Te,Gi)):Math.min([1,1,1,1.5,2][ae],devicePixelRatio,[0,ce?880:1040,1480,2272,3240][ae]/Math.max(Te,Gi)),Ye=Math.max(1,Math.round(Te*sa)),Xe=Math.max(1,Math.round(Gi*sa));(e.width!==Ye||e.height!==Xe)&&(e.width=Ye,e.height=Xe),M.clear();let ie,C=f.rider;if(X.active){let ve=[0,141,192,247,315][ae];v.sample(o,M,P,Le,ve),X.subject&&M.add(f.figure()),ie=X.view(f,Ye/Xe,_,F),v.backdrop.draw(M,ie,550),o.draw(M,ie,ve),X.subject&&d.update(0,M,f.rider,f.outfit[Q.trail],T.reduced)}else if(q.isCrew){let ve=C.slice();C.set(Pe),C[c.yaw]=q.angle,C[c.age]=T.reduced?0:x*.001;let Be=f.figure();M.add(Be),f.rider.set(ve),M.part(0,0,-.13,0,8,.25,8,16506368),M.part(0,0,2,-2.9,12,7,.1,1004517,12),M.part(7,0,.006,0,2.04,.4,2.04,2103603),M.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let ct=q.zoom,Ke=q.elevation,Ot=Math.max([3.42,.984,1.91,1.35][ct],[1.72,.99,1.73,1.36][ct]*Xe/Ye),Wt=0,Zt=[1.105,1.834,1.33,.384][ct],Vt=0;if(ct===1){for(let Ne=0;Ne<Be.length;Ne+=20)if(Be[Ne+15]===18){Wt=Be[Ne+3],Zt=Be[Ne+7]+.041,Vt=Be[Ne+11];break}}ie=f.frame(Wt,Zt+Math.sin(Ke)*Ot,Vt+Math.cos(Ke)*Ot,0,Ke,Ye/Xe,.741,4),ie[40]=ie[41]=ie[42]=0}else{P+=W,s.minutes+=W/60,Z+=W;let ve=o.stream(C[c.x],C[c.z]);ve!==S&&o.zones.has(ve)&&ei(C[c.x],C[c.z])>=0&&(S=ve,r.visit(S),E.onZone(S),k.follow(S,!!m.event),s.seen.includes("district-"+ve)||(s.seen.push("district-"+ve),f.e.ac_reward(f.p,56,242)));let Be=[0,141,192,247,315][ae];v.sample(o,M,P,Le,Be),C.length||(C=f.rider);let ct=y.gas>0||y.pressed!==0||y.held!==0,Ke=Math.floor(Z/Hi),Ot=Ke?y.look/Ke:0;Ke&&(y.look=0);let Wt=C[c.land_count],Zt=C[c.serial],Vt=C[c.fail_count],Ne=C[c.rail_count];for(;Z>=Hi;){let Qt=ei(C[c.x],C[c.z]);if(Qt>=0&&!o.zones.has(Qt)){Z=0;break}if(C[c.grip]=1-F*.15,j.capture(C),f.step(y.gas,y.turn,y.held,y.pressed,Ot),m.event&&m.tick(Le[m.event.zone],ct),y.consume(),Z-=Hi,m.event&&m.state[D.outcome])break}Re+=W,C[c.mode]===0&&C[c.y]>=-.4&&ei(C[c.x],C[c.z])>=0&&Re>1.8&&(Qe=[C[c.x],C[c.y]+.1,C[c.z],C[c.yaw]],Re=0),C[c.y]<-5&&C[c.vy]<0&&(rt(Qe,Qe[3]),C[c.vy]=C[c.mode]=C[c.speed]=C[c.trick_left]=C[c.flip]=C[c.spin]=C[c.airtime]=C[c.combo]=C[c.chain]=0,C[c.blend]=C[c.recoil_x]=C[c.recoil_y]=C[c.recoil_z]=C[c.chain_wait]=C[c.buffer]=C[c.grade_x]=C[c.grade_z]=0,C[c.multiplier]=1,C[c.fail_count]++,E.notice("Back on dry land"));let sr=T.weather?+(T.weather===2):J(.25-.85*Math.cos(P*.012)+(S===1?.93:0),0,1),nr=T.weather?+(T.weather===3):J((Math.sin(P*.033-1)-.69)*3.42,0,1);_+=(sr-_)*Math.min(1,W*1.45),F+=(nr-F)*Math.min(1,W*.85),C[c.fail_count]!==Vt?y.rumble(.61,149):C[c.rail_count]!==Ne?y.rumble(.47,72):C[c.land_count]!==Wt?y.rumble(.34,54):C[c.serial]!==Zt&&y.rumble(.21,42);let qt=j.present(C,Z/Hi);ie=R.update(f,y,W,Ye/Xe,qt),ie[40]=_,ie[41]=F,ie[42]=T.reduced?0:qt[c.thrust]+Math.max(0,C[c.speed]-18)*.036,ie[43]=T.reduced?0:k.peak,V&&(v.backdrop.draw(M,ie,550),o.draw(M,ie,Be),M.add(f.figure(qt))),C.length||(C=f.rider,ie=f.camera),z.sample(M,C,P,W,S),m.draw(M,C,P),C[c.y]<-1&&S===2&&C[c.y]>-1.35&&C[c.speed]>4&&!T.reduced&&d.burst(C[c.x],-.96,C[c.z],9958399,3,.56),V&&d.update(Ee,M,qt,f.outfit[Q.trail],T.reduced),k.update(C,W,m.event?m.state[D.reached]:0,z.venue),V&&(E.draw(C,ie,Ee,he,Y.name,M.groups.reduce((Qt,or)=>Qt+or.n,0)),Ee=0);let Ni=m.finish();vt(),Ni&&(k.follow(S,!1),q.call(Ni.event,Ni)),P-de>11&&(r.save(),de=P)}V&&(ie[35]=P,ie[44]=Ye,ie[45]=Xe,ie[46]=[0,512,1024,2048,3072][ae],ie[47]=[0,.78,.94,1,1.25][ae],fa(ie,X.active?{...T,effects:X.flags,exposure:X.exposure}:T,ae,q.isCrew),Y.draw(ie,M),X.active&&X.rendered())},A=()=>{re=!0,cancelAnimationFrame(te),r.save(),G.abort(),k.close(),Y.dispose(),a.replaceChildren()};try{lt(performance.now())}catch(x){throw A(),x}return t.hidden=!0,e.focus({preventScroll:!0}),A}export{yl as start};
