var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115},Ae=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Q={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},wt=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],D={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},Vi=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],fa=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var ye="#19101d",ct="#120c17",Mt="#fff8e9",ur="#e46726",ua=i=>"#"+i.toString(16).padStart(6,"0"),qt=112;function Lt(){let i=document.createElement("canvas");return i.width=i.height=256,i}function pa(i,e,a){let t=e[Q.person],n=e[Q.expression],r=ua(e[Q.skin]),o=ua(e[Q.eyes]),s=[1,3,6,8,10].includes(t),l=t===3||t===10,h=t===2||t===5||t===11,u=h?1.12:t===0?1.04:s?.84:t===4?.89:1.01,b=n===3||n===4,p=[0,2,5].includes(n),m=n===5,f=(t===2||t===5||t===9)&&p,g=t===11||t===5||t===9,d=i.getContext("2d",{willReadFrequently:!0});d.resetTransform(),d.globalAlpha=1,d.fillStyle=r,d.fillRect(0,0,256,256);let v=(L,S=ct,N=1)=>{d.fillStyle=S,d.globalAlpha=N,d.fill(new Path2D(L)),d.globalAlpha=1};function y(L,S=ye,N=1,H=1){d.lineCap="round",d.strokeStyle=S,d.lineWidth=N,d.globalAlpha=H,d.stroke(new Path2D(L)),d.globalAlpha=1}function k(L,S,N,H=ct,B=1){d.fillStyle=H,d.globalAlpha=B,d.beginPath(),d.arc(L,S,N,0,Math.PI*2),d.fill(),d.globalAlpha=1}let A=d.createLinearGradient(0,0,0,240);A.addColorStop(0,"#7c1b2cb0"),A.addColorStop(.28,"#7c1b2c00"),A.addColorStop(.57,"#ff512316"),A.addColorStop(.94,"#76102c20"),d.fillStyle=A,d.fillRect(0,0,256,256);for(let L of[-1,1]){d.save(),d.translate(128,100),d.scale(L,1),v("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),v("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),v("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let S=d.createRadialGradient(58,30,0,58,30,36);if(S.addColorStop(0,"#ff442332"),S.addColorStop(1,"#ff591300"),d.fillStyle=S,d.fillRect(20,10,80,54),!s&&t!==7)for(let T=0;T<7;T++){let F=51+T*5,ee=23-1.34*T;y(`M${F} ${ee+7}l6 -8`,ye,T===0||T===6?.68:1.14,.52)}if(g)for(let T=0;T<19;T++){let F=4+(T*43+(L<0?14:32))%79,ee=22+Math.sin(F*.237+T*3.2)*6+T%3*4;k(F,ee,T%4===0?1.54:1,"#552017",T%2?.7:.51)}else(t===0&&L>0||t===4&&L<0)&&k(t===0?58:73,19,1.84,"#511610");let N=a===2&&L<0,H=a===1||N||a===3&&t===5,B=h?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(d.save(),d.translate(t===3?49:50,h?1:-1),d.rotate(B+(L<0&&m?-.045:0)),d.scale(t===1?1.08:t===2?1.035:.996,u),H)v("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),y("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",ye,1.5),s||v("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let T="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";v(T,Mt),d.save(),d.clip(new Path2D(T));let F=-3-L*(t===1?4:t===11?3:t===7?-2:1.4),ee=h?13.1:s?11.7:12.3;k(F,-.06,ee,ye),k(F,.5,ee-2,o),v(`M${F-9} 2q9 10 18 0q-7 16 -18 0Z`,ur,.49),k(F,-1,6.5,ct),v("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),k(F-4*L,-4,3.15,"#fff"),k(F+5*L,3.2,1.42,"#fff"),k(F-3,7,1.56,"#ffc275",.9),d.restore(),v("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),v("M-28 5L-31 11L-24 7L-16 6Z"),v("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),y("M-27 7L-21 9 M6 13Q16 11 20 8",ye,1.18),!s&&t!==4&&(v("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),v("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),v("M14 8L25 7L17 5L27 4L21 2Z")),y("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",ye,1.2,.87)}d.restore();let x=t===1?-.03:b?.182:t===0?.195:p&&!h?.13:0,M=L>0&&(m||t===1)||L<0&&t===9?7:0;d.save(),d.translate(14,(t===0?-10:-16)-M+4*x+(H?-3:0)),d.rotate(-x),d.scale(1,s?1.32:1),v(h&&p?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",ye),s&&y("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",ye,1.2),t===4&&L<0&&y("M39 -23L42 -7M45 -24L48 -7",r,3),d.restore(),d.restore()}if(d.save(),d.translate(128,100),v("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),v("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),v("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),v("M0 53L6 51L1 55L-5 52Z","#602021"),y("M2 39L5 43L1 43",Mt,1.78,.94),s&&y("M12 40L18 44L16 50M-12 5L-10 18",ye,1.42,.8),(t===10||t===1)&&v(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",ye),t===6||t===10||t===1)for(let L=0;L<102;L++){let S=L*47%168-84,N=(t===6?92:t===1?102:81)-Math.abs(S)*.58+22*Math.sin(92*L)*Math.sin(92*L)+L%4*4;(Math.abs(S)>40||N>96)&&y(`M${S} ${N}l${S>0?-2:2} ${4+L%4}`,t===6?ct:L%4?"#39233b":ct,L%3?.91:1.6,L%3?.7:.52)}(t===3||t===10)&&(v("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",ct),t===10&&v("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),d.translate(0,76),d.rotate(t===1?.066:m?-.165:t===0?-.095:-.044),f?(v("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),v("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),v("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",Mt),v("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),y("M-17 18Q-9 14 -3 16","#ffc9a1",2)):p||t===1&&!b?(d.scale(t===1?.82:m?.88:.94,m?.76:t===1?.44:.93),v("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),v("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),v("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",Mt),v("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",Mt),y("M-49 -14L-56 -8M49 -18L47 -22",ye,1.46),y("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(v("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",s?.45:.83),v("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),y("M-11 10L5 11",ye,1.4,.86)),d.restore()}function ma(){return fa.flatMap(i=>[0,1].map(e=>{let a=Lt();return pa(a,Uint32Array.from(i),e),a}))}function Qt(i,e){let a="";return t=>{let n=[t[Q.person],t[Q.expression],t[Q.eyes],t[Q.skin]].join("/");if(a!==n){for(let r=0;r<4;r++){let o=e[qt+r];pa(o,t,r),i.update(qt+r,o)}a=n}}}var $=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],be=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],pr=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],xe=pr.map(([i,e,a,t],n)=>({file:i,title:e,genre:a,bpm:t,zone:n%7,art:"record-"+n%7+".webp"}));var ga=(i,e)=>!$.some(a=>Math.abs(i-a.x)<=144&&Math.abs(e-a.z)<=144),St=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],qi=-1.05,gs=(1<<St.length)-1,Tt=520,zt=1024,ht=64,Ve=(i,e)=>(i[48]&e)!==0;function mr(i){let e=i[32],a=i[34],t=i[36];if(Math.hypot(e+288,a-119)<93||ga(e,a))return!0;let n=Math.min(1.5,Math.atan(i[38]*i[39])+.16);for(let r=-2;r<=2;r++){let o=t+n*r*.5;for(let s of[22,55,104])if(ga(e+Math.sin(o)*s,a-Math.cos(o)*s))return!0}return!1}function Yt(i,e,a,t=!1){let n=e.effects;a===1&&(n&=~(Tt|zt|ht)),(t||!mr(i))&&(n&=~ht),i[48]=n,i[49]=a,i[50]=qi,i[51]=e.exposure/100}var gr=new URL("./",import.meta.url);function ke(i){return new URL(i,gr).href}async function Xt(i){let e=await fetch(ke(i));if(!e.ok)throw Error("Could not load "+i+" ("+e.status+")");let a=await e.arrayBuffer();if(new Uint8Array(a,0,Math.min(a.byteLength,1))[0]!==31)return a;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let t=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}var dt=class i{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(Ae),this.outfit.set(wt)}reserve(e){let a=this.e.blood_alloc(e,16)>>>0;if(!a)throw Error("Simulation memory exhausted");return a}get rider(){return new Float32Array(this.e.memory.buffer,this.p,Ae.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,wt.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){let{instance:e}=await WebAssembly.instantiate(await Xt("circuit.wasm"));return new i(e.exports)}frame(e,a,t,n,r,o,s,l){return this.e.ac_view(this.view,52,e,a,t,n,r,o,s,l),this.camera}figure(e){e&&new Float32Array(this.e.memory.buffer,this.display,Ae.length).set(e);let a=this.e.ac_pose(e?this.display:this.p,this.look,this.pose,384,1);return new Float32Array(this.e.memory.buffer,this.pose,a*20)}step(e,a,t=0,n=0,r=0){this.e.ac_step(this.p,this.shapes,this.count,e,a,t,n,r)}};async function va(i){return vr(i,await Xt("city/"+i+".bin"))}function vr(i,e){let[a,t,n,r]=new Uint32Array(e,0,4);if(a!==1413695297||t!==1||16+n*80+r*32!==e.byteLength)throw Error("Incompatible city file");return{index:i,pieces:new Float32Array(e,16,n*20),shapes:new Float32Array(e,16+n*80,r*8)}}var Jt=(i,e)=>$.findIndex(a=>Math.abs(i-a.x)<=144.001&&Math.abs(e-a.z)<=144.001);function br(i,e){let a=0,t=1/0;return $.forEach((n,r)=>{let o=(i-n.x)**2+(e-n.z)**2;o<t&&(t=o,a=r)}),a}var _e=24,Qi=(i,e)=>i*2048+e,At=class{constructor(e){this.data=e;let a=e.shapes,t=e.pieces,n=new Map;for(let r=0;r<t.length;r+=20){let o=Math.floor(t[r+3]/_e),s=Math.floor(t[r+11]/_e),l=Qi(o,s),h=n.get(l);h||(h={x:(o+.5)*_e,z:(s+.5)*_e,r:18,offsets:[]},n.set(l,h));let u=Math.max(Math.hypot(t[r],t[r+2]),Math.hypot(t[r+4],t[r+6]),Math.hypot(t[r+8],t[r+10]));h.r=Math.max(h.r,18+u*.76),h.offsets.push(r)}this.groups=[...n.values()];for(let r=0;r<a.length;r+=8){let[o,s,l,h,u,b,p,m]=a.subarray(r,r+8);if(o>=10){this.spots.push({zone:e.index,id:m,x:s,y:l,z:h,type:o,turn:u});continue}let f=o===3?Math.min(s,u):s-u/2,g=o===3?Math.max(s,u):s+u/2,d=o===3?Math.min(h,p):h-p/2,v=o===3?Math.max(h,p):h+p/2;for(let y=Math.floor((f-10)/_e);y<=Math.floor((g+10)/_e);y++)for(let k=Math.floor((d-10)/_e);k<=Math.floor((v+10)/_e);k++){let A=Qi(y,k),L=this.cells.get(A);L||(L=[],this.cells.set(A,L)),L.push(r)}}}data;groups=[];cells=new Map;spots=[];draw(e,a,t){let n=this.data.pieces,r=a[32],o=a[34],s=a[36],l=Math.sin(s),h=Math.cos(s),u=Math.min(1.52,Math.atan(a[38]*a[39])+.12),b=Math.sin(u),p=Math.cos(u);for(let m of this.groups){let f=m.x-r,g=m.z-o,d=Math.hypot(f,g),v=f*l-g*h,y=f*h+g*l;if(!(d-m.r>t||d-m.r>26&&v*b-Math.abs(y)*p<-m.r))if(d<63+m.r)for(let k of m.offsets)e.groups[n[k+19]].append(n,k);else{let k=d*.0095;for(let A of m.offsets){let L=Math.abs(n[A])+Math.abs(n[A+1])+Math.abs(n[A+2]),S=Math.abs(n[A+4])+Math.abs(n[A+5])+Math.abs(n[A+6]),N=Math.abs(n[A+8])+Math.abs(n[A+9])+Math.abs(n[A+10]);L+S+N<3.2*k||Math.max(L,S,N)<k||e.groups[n[A+19]].append(n,A)}}}}},Kt=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=$.length)throw Error("Unknown district");let a=this.zones.get(e);if(a)return a;let t=this.pending.get(e);if(t)return t;let n=va(e).then(r=>{let o=new At(r);return this.zones.set(e,o),this.key=1/0,this.onload(o),o}).finally(()=>this.pending.delete(e));return this.pending.set(e,n),n}stream(e,a){let t=br(e,a);return this.lastZone=t,$.forEach((n,r)=>{let o=Math.max(0,Math.abs(e-n.x)-144),s=Math.max(0,Math.abs(a-n.z)-144);o*o+s*s<188**2&&!this.zones.has(r)&&!this.pending.has(r)&&this.load(r).catch(()=>this.fault("Could not stream "+n.name))}),t}collisions(e,a,t){let n=Qi(Math.floor(a/_e),Math.floor(t/_e));if(n!==this.key){this.key=n;let r=e.world,o=0;this.active=[];for(let s of this.zones.values()){this.active.push(...s.spots);let l=s.cells.get(n);if(l)for(let h of l)r.set(s.data.shapes.subarray(h,h+8),o*8),o++}this.size=o}e.count=this.size}draw(e,a,t){for(let n of this.zones.values())n.draw(e,a,t);e.part(0,0,qi-.5,-288,1800,1,1800,1285592,8)}};var Yi=4096,ei=class{constructor(e){this.k=e;this.pieces=e.reserve(Yi*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let a=e.e.ac_harbor(this.pieces,Yi);if(!a)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new At({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,a*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,a,t,n,r){let o=this.k,s=o.rider;e.collisions(o,s[c.x],s[c.z]);for(let l of e.zones.values()){let h=l.data.index,u=$[h];if(Math.abs(u.x-s[c.x])>144+r*.7||Math.abs(u.z-s[c.z])>144+r*.7)continue;let b=o.e.ac_live(o.p,h,t,n[h]||0,this.pieces,Yi,this.bodies,120,this.info,2);if(!b)continue;let p=o.e.memory.buffer,m=new Uint32Array(p,this.info,2)[1];a.add(new Float32Array(p,this.pieces,b*20)),o.world.set(new Float32Array(p,this.bodies,m*8),o.count*8),o.count+=m}}},ti=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,a,t,n,r=14,o=1){for(let s=0;s<r;s++){let l=Math.random()*Math.PI*2,h=Math.random()*3.1*o,u=.19+Math.random()*.54;this.particles.push({x:e,y:a,z:t,vx:h*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:h*Math.sin(l),t:u,duration:u,hue:s%4?n:16776130,mesh:s%3?21:0,width:.06+Math.random()*.17})}}update(e,a,t,n,r){let o=t[c.x],s=t[c.y],l=t[c.z],h=t[c.mode],u=t[c.yaw],b=t[c.speed]>8,p=h===2||h===5||h===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,s,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,s+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,s+.75,l,n,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,b&&this.wheel>.018&&h!==1){this.wheel=0;for(let m of[-1,1]){let f=o+m*Math.cos(u)*.18,g=l+m*Math.sin(u)*.18;if(p)for(let v=0;v<4;v++){let y=.18+Math.random()*.15;this.particles.push({x:f,y:s+.06,z:g,vx:-Math.sin(u)*3.5+m*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(u)*3.5+m*Math.random()*2.7,t:y,duration:y,hue:v%2?n:16772408,mesh:0,width:.044})}let d=p?.32:.16;this.particles.push({x:f,y:s+.064,z:g,vx:0,vy:.19,vz:0,t:d,duration:d,hue:n,mesh:1,width:p?.081:.034})}}for(let m=this.particles.length-1;m>=0;m--){let f=this.particles[m];if(f.t-=e,f.t<=0||m>240||r){this.particles.splice(m,1);continue}let g=f.width*f.t/f.duration;f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e,f.mesh!==1&&(f.vy-=e*9.8),a.part(f.mesh,f.x,f.y,f.z,g,g,f.mesh===21?g:f.mesh===1?.8:g*8,f.hue,12,-u,0,f.t*5)}}};async function ii(){return yr(await Xt("prismkit.bin"))}function yr(i){let e=new DataView(i),a=new Uint8Array(i),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(a.length<8||e.getUint32(0,!0)!==843793217)throw t();let n=e.getUint32(4,!0);if(n===0||n>192)throw t();let r=[],o=8;for(let s=0;s<n;s++){if(o+80>a.length)throw t();let l=e.getUint32(o,!0),h=e.getUint32(o+4,!0),u=e.getUint32(o+8,!0),b=e.getFloat32(o+12,!0),p=h+u;if(l>65535||l===0||!h||h%3||u%3||u>h||!(b>=0&&b<1e4)||o+80+l*16+2*p>a.length)throw t();let m=new Float32Array(l*8),f=new Uint16Array(p),g=o+16;o+=80;for(let v=0;v<8;v++){let y=e.getFloat32(g+v*8,!0),k=e.getFloat32(g+v*8+4,!0);if(!Number.isFinite(y)||!(k>=0&&k<1e4))throw t();for(let A=0;A<l;A++)m[A*8+v]=y+(a[o+A]+256*a[o+A+l])*k;o+=2*l}let d=0;for(let v=0;v<p;v++){if(d=d+a[o+v]+256*a[o+v+p]&65535,d>=l)throw t();f[v]=d}o+=2*p,r.push({vertices:m,indices:f,count:h,low:u,error:b})}if(o!==a.length)throw t();return r}function ai(i,e,a){if(!i.low||!e.n)return!1;let t=a[49]===4?.48:a[49]===3?.94:a[49]===2?1.29:1.85,n=i.error*a[45]/(2*a[39]*t),r=e.data;for(let o=0;o<e.n*20;o+=20){let s=r[o+3]-a[32],l=r[o+7]-a[33],h=r[o+11]-a[34],u=r[o]*r[o]+r[o+1]*r[o+1]+r[o+2]*r[o+2],b=r[o+4]*r[o+4]+r[o+5]*r[o+5]+r[o+6]*r[o+6],p=r[o+8]*r[o+8]+r[o+9]*r[o+9]+r[o+10]*r[o+10],m=s*s+l*l+h*h;if(m<9||Math.max(u,b,p)*n*n>m)return!1}return!0}var Xi=class{data=new Float32Array(640);n=0;room(e){let a=(this.n+e)*20;if(a>this.data.length){let t=new Float32Array(Math.max(a,this.data.length*2));t.set(this.data),this.data=t}}append(e,a){this.room(1);let t=this.n++*20,n=a+20;for(;a<n;)this.data[t++]=e[a++]}},ft=class{groups=Array.from({length:192},()=>new Xi);clear(){for(let e of this.groups)e.n=0}add(e){for(let a=0;a<e.length;a+=20)this.groups[e[a+19]].append(e,a)}part(e,a,t,n,r,o,s,l,h=0,u=0,b=0,p=0,m=0){let f=this.groups[e];f.room(1);let g=f.data,d=Math.sin(u),v=Math.cos(u),y=Math.cos(b),k=Math.sin(b),A=Math.cos(p),L=Math.sin(p),S=f.n++*20;g[S++]=(v*A+d*k*L)*r,g[S++]=y*L*r,g[S++]=(v*k*L-d*A)*r,g[S++]=a,g[S++]=(d*k*A-v*L)*o,g[S++]=y*A*o,g[S++]=(d*L+v*k*A)*o,g[S++]=t,g[S++]=d*y*s,g[S++]=-k*s,g[S++]=v*y*s,g[S++]=n,g[S++]=(l>>16&255)/255,g[S++]=(l>>8&255)/255,g[S++]=(l&255)/255,g[S++]=h,g[S++]=1,g[S++]=1,g[S++]=m,g[S++]=e}};var ba=`diagnostic(off, derivative_uniformity);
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

`;var ya=`diagnostic(off, derivative_uniformity);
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
`;var xa=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var Ki=80;async function ri(i,e,a,t=!1){if(!navigator.gpu)return;let n=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!n||!t&&n.info?.isFallbackAdapter)return;let r=await n.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();r.pushErrorScope("validation");let s=r.createBuffer({label:"Camera",size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=r.createShaderModule({label:"City ink",code:ba}),h=r.createShaderModule({label:"Halftone edges",code:ya}),u=r.createShaderModule({label:"Paper mipmaps",code:xa}),b=(R,O)=>{let U=r.createBuffer({size:Math.ceil(R.byteLength/4)*4,usage:O,mappedAtCreation:!0});return new Uint8Array(U.getMappedRange()).set(new Uint8Array(R.buffer,R.byteOffset,R.byteLength)),U.unmap(),U},p=e.map(R=>({vertex:b(R.vertices,GPUBufferUsage.VERTEX),indices:b(R.indices,GPUBufferUsage.INDEX),count:R.count,low:R.low,offset:0,small:!1})),m=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(R,O)=>({shaderLocation:3+O,offset:O*16,format:"float32x4"}))}],f={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},g=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),d=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),v=R=>r.createRenderPipelineAsync({label:R,layout:"auto",vertex:{module:h,entryPoint:"screenVertex"},fragment:{module:h,entryPoint:R,targets:[{format:"rgba8unorm"}]}}),y=await Promise.all([r.createRenderPipelineAsync({label:"Sun",layout:r.createPipelineLayout({bindGroupLayouts:[g]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:m},depthStencil:{...f,depthBias:2,depthBiasSlopeScale:1.1}}),r.createRenderPipelineAsync({label:"Ink",layout:r.createPipelineLayout({bindGroupLayouts:[g,d]}),vertex:{module:l,entryPoint:"meshVertex",buffers:m},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:f}),r.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:h,entryPoint:"screenVertex"},fragment:{module:h,entryPoint:"printColor",targets:[{format:o}]}}),r.createComputePipelineAsync({layout:"auto",compute:{module:u,entryPoint:"reduce"}}),r.createRenderPipelineAsync({label:"Planar reflection",layout:r.createPipelineLayout({bindGroupLayouts:[g,d]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:m},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:f}),v("ambientColor"),v("glowColor"),v("blurX"),v("blurY")]).catch(async R=>{let U=(await Promise.all([l,h,u].map(G=>G.getCompilationInfo()))).flatMap(G=>G.messages.map(ie=>ie.lineNum+":"+ie.linePos+" "+ie.message));throw r.destroy(),Error(U.join(`
`)||R.message)}),[k,A,L,S,N,H,B,x,M]=y,T=(R,...O)=>r.createBindGroup({layout:R,entries:O.map((U,G)=>({binding:G,resource:U}))}),F=T(g,{buffer:s}),ee=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,ae=r.createTexture({label:"Paper",size:[256,256,a.length],mipLevelCount:9,format:"rgba8unorm",usage:ee|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),re=ae.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),ge=r.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),P=r.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),z=(R,O)=>{let U=O.getContext("2d").getImageData(0,0,256,256).data;r.queue.writeTexture({texture:ae,origin:[0,0,R]},U,{bytesPerRow:1024},[256,256,1])},E=(R,O)=>{let U=r.createCommandEncoder(),G=U.beginComputePass();G.setPipeline(S);let ie=(w,I)=>ae.createView({dimension:"2d-array",baseMipLevel:w,mipLevelCount:1,baseArrayLayer:R,arrayLayerCount:O,usage:I});for(let w=1;w<=8;w++){G.setBindGroup(0,T(S.getBindGroupLayout(0),ie(w-1,GPUTextureUsage.TEXTURE_BINDING),ie(w,GPUTextureUsage.STORAGE_BINDING)));let I=Math.ceil((256>>w)/8);G.dispatchWorkgroups(I,I,O)}G.end(),r.queue.submit([U.finish()])};a.forEach((R,O)=>z(O,R)),E(0,a.length);let _=await r.popErrorScope();if(_)throw r.destroy(),Error(_.message);let Z=i.getContext("webgpu");if(!Z){r.destroy();return}Z.configure({device:r,format:o,alphaMode:"opaque"});let V=!1;r.lost.then(R=>{!V&&R.reason!=="destroyed"&&i.dispatchEvent(new Event("graphics-lost"))});let q=(R,O,U)=>r.createTexture({size:[R,O],format:U,usage:ee}),Me=(R,O,U,G=!1)=>{let ie=Math.ceil(R/U),w=Math.ceil(O/U),I=q(ie,w,"rgba8unorm"),J=G?q(ie,w,"depth24plus"):void 0;return{color:I,z:J,view:I.createView(),depth:J?.createView()}},Le,de,se,he,je,Te,De,We=Me(1,1,1),Pe=r.createSampler({minFilter:"linear",magFilter:"linear"}),Je,yt,xt,nt,kt,Nt,Ot,et,X=new Float32Array(0),Y=0,Se=(...R)=>R.forEach(O=>{O?.color?.destroy(),O?.z?.destroy()});function Be(R,O){return r.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},...O.map(([U,G])=>({binding:U,resource:G}))]})}function jt(R,O,U,G){Le?.width===U&&se?.color?.width===R&&se?.color?.height===O&&Y===G||(Y=G,Le?.destroy(),Le=q(U,U,"depth24plus"),de=Le.createView(),Se(se,he,je,Te,De),se=Me(R,O,1,!0),he=Me(R,O,2,!0),je=Me(R,O,2),Te=Me(R,O,G),De=Me(R,O,G),Je=T(d,re,ge,de,P,he.view,Pe),yt=T(d,re,ge,de,P,We.view,Pe),xt=Be(H,[[2,se.depth],[6,de],[7,P]]),kt=Be(B,[[1,se.view]]),Nt=Be(x,[[5,Pe],[8,Te.view]]),Ot=Be(M,[[5,Pe],[8,De.view]]),nt=Be(L,[[1,se.view],[2,se.depth],[3,je.view],[4,Te.view],[5,Pe]]))}function Wt(R,O){let U=0;for(let G=0;G<p.length;G++)p[G].offset=U*Ki,U+=R.groups[G].n;X.length<U*20&&(X=new Float32Array(Math.max(U*30,32768)),et?.destroy(),et=r.createBuffer({size:X.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let G=0;G<p.length;G++){let ie=R.groups[G];p[G].small=ai(e[G],ie,O),ie.n&&X.set(ie.data.subarray(0,ie.n*20),p[G].offset/4)}r.queue.writeBuffer(et,0,X.buffer,0,U*Ki)}function Ce(R,O,U){R.setPipeline(U),R.setBindGroup(0,F),U!==k&&R.setBindGroup(1,U===N?yt:Je);for(let G=0;G<p.length;G++){let ie=O.groups[G].n;if(ie){let w=p[G];R.setVertexBuffer(0,w.vertex),R.setVertexBuffer(1,et,w.offset,ie*Ki);let I=w.low>0&&(U!==A||w.small);R.setIndexBuffer(w.indices,"uint16"),R.drawIndexed(I?w.low:w.count,ie,I?w.count:0)}}R.end()}let Ue=R=>({view:R,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),Ze=R=>({view:R,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:n.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(n.info?.description||""),update(R,O){z(R,O),E(R,1)},draw(R,O){jt(i.width,i.height,Math.max(1,R[46]),R[49]===4?3:4),r.queue.writeBuffer(s,0,R.buffer,R.byteOffset,208),Wt(O,R);let U=r.createCommandEncoder(),G=(ie,w,I)=>{let J=U.beginRenderPass({colorAttachments:[Ze(ie)]});J.setPipeline(w),J.setBindGroup(0,I),J.draw(3),J.end()};R[46]>1&&Ce(U.beginRenderPass({colorAttachments:[],depthStencilAttachment:Ue(de)}),O,k),Ve(R,ht)&&Ce(U.beginRenderPass({colorAttachments:[Ze(he.view)],depthStencilAttachment:Ue(he.depth)}),O,N),Ce(U.beginRenderPass({colorAttachments:[Ze(se.view)],depthStencilAttachment:Ue(se.depth)}),O,A),Ve(R,Tt)&&G(je.view,H,xt),Ve(R,zt)&&(G(Te.view,B,kt),G(De.view,x,Nt),G(Te.view,M,Ot)),G(Z.getCurrentTexture().createView(),L,nt),r.queue.submit([U.finish()])},dispose(){V=!0,Z.unconfigure();for(let R of p)R.vertex.destroy(),R.indices.destroy();et?.destroy(),s.destroy(),Se(se,he,je,Te,De,We),Le?.destroy(),ae.destroy(),r.destroy()}}}var si=`#version 300 es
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
`;var Ji=`#version 300 es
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
`;var ut=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var pt=`#version 300 es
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
`;function qe(i,e,a){let t=i.createProgram();for(let[n,r]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,a]]){let o=i.createShader(n);if(i.shaderSource(o,r),i.compileShader(o),!i.getShaderParameter(o,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(o)||"Shader rejected");i.attachShader(t,o),i.deleteShader(o)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t)||"Shader link failed");return i.uniformBlockBinding(t,i.getUniformBlockIndex(t,"Camera"),0),t}function ni(i,e,a){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let n=qe(t,si,Ji),r=qe(t,si.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=qe(t,ut,pt),s=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,s),t.bufferData(t.UNIFORM_BUFFER,208,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,s);let l=e.map(({vertices:P,indices:z})=>{let E=t.createVertexArray();t.bindVertexArray(E);let _=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferData(t.ARRAY_BUFFER,P,t.STATIC_DRAW);let Z=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Z),t.bufferData(t.ELEMENT_ARRAY_BUFFER,z,t.STATIC_DRAW);for(let q=0;q<3;q++)t.enableVertexAttribArray(q),t.vertexAttribPointer(q,q===2?2:3,t.FLOAT,!1,32,q*12);let V=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,V);for(let q=0;q<5;q++)t.enableVertexAttribArray(3+q),t.vertexAttribPointer(3+q,4,t.FLOAT,!1,80,q*16),t.vertexAttribDivisor(q+3,1);return{vao:E,v:_,e:Z,instances:V,capacity:0,small:!1}});t.bindVertexArray(null);let h=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,h),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,a.length);let u=(P,z)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,z,256,256,1,t.RGBA,t.UNSIGNED_BYTE,P)};a.forEach(u),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let b=t.getExtension("EXT_texture_filter_anisotropic");b&&t.texParameterf(t.TEXTURE_2D_ARRAY,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let p=(P,z)=>P.replace("#version 300 es",`#version 300 es
#define `+z),m=qe(t,p(si,"REFLECT"),p(Ji,"REFLECT")),f=qe(t,ut,p(pt,"AIR")),g=qe(t,ut,p(pt,"GLOW")),d=qe(t,ut,p(pt,"CROSS")),v=qe(t,ut,p(pt,"DOWN")),y=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let P of[n,m,o,f,g,d,v])t.useProgram(P),y.forEach((z,E)=>{let _=t.getUniformLocation(P,z);_!==null&&t.uniform1i(_,E)});function k(P,z){return{fbo:t.createFramebuffer(),width:0,height:0,z:P?t.createTexture():null,color:z?t.createTexture():null}}let A=k(!0,!1),L=k(!0,!0),S=k(!0,!0),N=k(!1,!0),H=k(!1,!0),B=k(!1,!0),x=k(!1,!0),M=[A,L,S,N,H,B,x],T=(P,z)=>{t.activeTexture(t.TEXTURE0+P),t.bindTexture(t.TEXTURE_2D,z)},F=(P,z,E)=>{if(!(P.width===z&&P.height===E)){P.width=z,P.height=E,t.bindFramebuffer(t.FRAMEBUFFER,P.fbo);for(let _ of[P.color,P.z]){if(!_)continue;let Z=_===P.z;T(9,_),t.texImage2D(t.TEXTURE_2D,0,Z?t.DEPTH_COMPONENT24:t.RGBA8,z,E,0,Z?t.DEPTH_COMPONENT:t.RGBA,Z?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let V=P===A||!Z&&P!==L?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,V),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,V),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,Z?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,_,0)}if(P===A&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");T(9,null)}};F(x,1,1);let ee=P=>{t.bindFramebuffer(t.FRAMEBUFFER,P.fbo),t.viewport(0,0,P.width,P.height)},ae=(P,z=!1)=>{for(let E=0;E<l.length;E++){let _=P.groups[E].n;if(!_)continue;t.bindVertexArray(l[E].vao);let Z=e[E],V=Z.low>0&&(z||l[E].small);t.drawElementsInstanced(t.TRIANGLES,V?Z.low:Z.count,t.UNSIGNED_SHORT,V?Z.count*2:0,_)}},re=(P,z)=>{ee(P),t.useProgram(z),t.drawArrays(t.TRIANGLES,0,3)},ge=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!ge&&/swiftshader|llvmpipe|software/i.test(t.getParameter(ge.UNMASKED_RENDERER_WEBGL)),update(P,z){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,h),u(z,P),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(P,z){let E=i.width,_=i.height,Z=Math.max(P[46],1),V=Ve(P,zt),q=Ve(P,Tt),Me=Ve(P,ht),Le=P[49]===4?3:4;F(A,Z,Z),F(L,E,_),Me&&F(S,Math.ceil(E/2),Math.ceil(_/2)),q&&F(N,Math.ceil(E/2),Math.ceil(_/2)),V&&(F(H,Math.ceil(E/Le),Math.ceil(_/Le)),F(B,H.width,H.height)),t.bindBuffer(t.UNIFORM_BUFFER,s),t.bufferSubData(t.UNIFORM_BUFFER,0,P);for(let de=0;de<l.length;de++){let se=l[de],he=z.groups[de];he.n&&(se.small=ai(e[de],he,P),t.bindBuffer(t.ARRAY_BUFFER,se.instances),he.data.length>se.capacity&&(se.capacity=he.data.length,t.bufferData(t.ARRAY_BUFFER,se.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,he.data,0,he.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),Z>1&&(ee(A),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(r),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),ae(z,!0),t.disable(t.POLYGON_OFFSET_FILL)),T(1,A.z),T(4,x.color),Me&&(ee(S),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(m),ae(z,!0),T(4,S.color)),ee(L),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(n),ae(z),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),T(2,L.color),T(3,L.z),q&&re(N,f),V&&(re(H,g),T(6,H.color),re(B,d),T(6,B.color),re(H,v)),T(5,q?N.color:x.color),T(7,V?H.color:x.color),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,E,_),t.useProgram(o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let P of[n,r,m,o,f,g,d,v])t.deleteProgram(P);t.deleteBuffer(s),l.forEach(P=>{t.deleteBuffer(P.instances),t.deleteBuffer(P.v),t.deleteBuffer(P.e),t.deleteVertexArray(P.vao)}),t.deleteTexture(h);for(let P of M)t.deleteTexture(P.color),t.deleteTexture(P.z),t.deleteFramebuffer(P.fbo)}}}function ka(){let i=[];function e(){let x=Lt();return i.push(x),x.getContext("2d")}let a=e();a.fillStyle="#17121e",a.fillRect(0,66,256,41),a.fillRect(0,220,256,6),a.fillStyle="#fff4dd",a.fillRect(0,70,256,22),a.fillRect(0,212,256,6),a.fillStyle="#ff6127",a.fillRect(0,33,256,30);let t=(x,M,T="#180f22")=>{x.fillStyle=T,x.fill(new Path2D(M))},n="#120d20df",r="#12092c66",o="#e0ccff33";t(a,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",r);let s=e(),l=e(),h=e(),u=e();for(let x of[s,l]){for(let M of[63,192])x.fillStyle=r,x.fillRect(M,0,2,256),x.fillStyle=o,x.fillRect(M+3,0,1,256),x.strokeStyle=n,x.lineWidth=.78,x.setLineDash([3,2]),x.beginPath(),x.moveTo(M+5,0),x.lineTo(M+5,256),x.stroke();t(x,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",n),t(x,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",r),t(x,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(s,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",n),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",n);for(let x of[s,l,u])for(let M=0;M<49;M++){let T=43*M%256,F=(12*M*M+29*M)%251;x.fillStyle=r,x.fillRect(T,F,.65,3+M%6)}for(let x of[u,h]){x.fillStyle=r,x.fillRect(0,227,256,3),x.fillRect(0,183,256,1);for(let M=0;M<62;M++)x.fillStyle=n,x.fillRect(M*4,218,2.6,1.72)}for(let x of[-1,1]){h.save(),h.translate(x<0?256:0,0),h.scale(x,1),t(h,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",r),h.fillStyle=n;for(let M=0;M<5;M++)h.fillRect(94+4*M,103+2*M,2,6),h.fillRect(3+5*M,176+2*M,1.8,3);h.restore()}let b=e(),p=e();for(let x=0;x<42;x++){let M=6.12*x;b.fillStyle="#4935509e",b.fillRect(M,0,2,256),b.fillStyle="#10091bd0",b.fillRect(M+2.7,0,2,256)}b.fillStyle=n,b.fillRect(0,146,256,9),b.fillRect(0,215,256,4),t(p,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(p,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(p,"M124 146L121 0H132L133 154L149 256H111Z",n);let m=e(),f=e(),g=e();for(let x of[m,f]){x.strokeStyle=n,x.lineWidth=1.4,x.setLineDash([7,2]);for(let M of[142,147,224,232,237])x.beginPath(),x.moveTo(0,M),x.lineTo(256,M),x.stroke();x.fillStyle=r,x.fillRect(0,220,256,3);for(let M=0;M<6;M++)x.fillRect(43*M,0,1.42,141)}for(let x=0;x<3;x++)g.fillStyle=x===0?r:o,g.fillRect(0,16+x*33,256,5);g.fillStyle=n,g.fillRect(0,8,256,6);let d=(x,M,T,F)=>{x.fillStyle=F,x.fillRect(0,M,256,T)},v="#fff5dd",y="#1d172a",k="#fa3718";for(let x=0;x<12;x++){let M=e();if(x===0){M.drawImage(a.canvas,0,0);continue}if(x===1){for(let T=0;T<256;T+=5)for(let F=0;F<256;F+=4)M.fillStyle=r,M.fillRect(F+T%2,T,1.2,2);d(M,199,14,y),d(M,219,12,v),d(M,232,8,y)}else if(x===2)t(M,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",v),d(M,193,6,y);else if(x===3||x===4){let T=x===3?k:y;t(M,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",T),t(M,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",v),d(M,219,21,T),d(M,212,6,v)}else x===5||x===7?(d(M,196,8,y),t(M,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",x===7?y:"#215532")):x===6||x===9?(d(M,166,24,v),d(M,151,8,v),t(M,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",x===9?"#ff385c":v)):x===10?(d(M,205,23,y),d(M,107,7,k),t(M,"M40 216L76 22H136L188 222L132 141L117 50Z",y)):(d(M,56,31,y),d(M,221,27,y),d(M,81,7,"#2be2ff"),d(M,95,3,y));t(M,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",r)}let A=e();A.fillStyle=y,A.textAlign="center",A.font='italic 800 222px "Barlow Condensed"',A.fillText("08",120,207,235),d(A,225,9,y);let L=e(),S=e(),N=e(),H=e(),B=e();for(let x of[L,S,N,B])for(let M=0;M<256;M+=4)x.fillStyle=r,x.fillRect(M,0,1.21,256);d(L,33,31,v),d(L,86,23,v),d(L,192,9,v),d(S,36,7,y);for(let x=0;x<9;x++)t(S,`M${x*33+4} 68l7 0 -9 98 -8 0Z`,y);return d(N,39,22,k),d(N,65,9,v),d(B,215,11,v),d(B,237,9,y),t(H,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",n),i}var Fe="#fff5d4",fe="#101027",li=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],zr=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Ar=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Rr=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],Er=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ge(i,e,...a){i.fillStyle=e,i.beginPath(),i.moveTo(a[0],a[1]);for(let t=2;t<a.length;t+=2)i.lineTo(a[t],a[t+1]);i.closePath(),i.fill()}function Ie(i,e,a,t,n,r,o,s=0,l='800 italic 88px "Barlow Condensed"'){i.save(),i.textAlign="center",i.textBaseline="middle",i.font=l,i.translate(a,t),i.scale(n/Math.max(i.measureText(e).width,1),r/67),s&&(i.lineJoin="round",i.lineWidth=s,i.strokeStyle=fe,i.strokeText(e,0,0)),i.fillStyle=o,i.fillText(e,0,0),i.restore()}function Qe(i,e,a,t,n){i.fillStyle=n,i.beginPath(),i.arc(e,a,t,0,Math.PI*2),i.fill()}function oi(i,e,a,t,n,r){Ge(i,r,e,a-n,e+.16*t,a-.18*n,e+t,a,e+.16*t,a+.18*n,e,a+n,e-.16*t,a+.18*n,e-t,a,e-.16*t,a-.18*n)}function Pr(i,e,a,t,n,r){i.save(),i.translate(e,a),i.scale(t/100,t/100),i.rotate(-.19);for(let[o,s]of[[fe,6],[n,0]]){let l=39+s;Ge(i,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])Qe(i,o*16,-1,12,fe),Qe(i,o*16+2,0,7,Fe),Qe(i,o*16+5,-2,5,fe),Ge(i,r,o*45,-5,o*53,14,o*62,9,o*48,-15);Ge(i,Fe,-17,14,0,21,22,12,9,28,-9,26),i.restore()}function ea(i,e,a,t=330){i.fillStyle=a;for(let n=0;n<t;n++){let r=e()*256,o=e()*256;i.fillRect(r,o,e()*3+.31,e()*1.6+.3)}}function Cr(i,e,a){let[t,n,r]=li[e];for(let o=0;o<31;o++){let s=17+a()*219,l=89+a()*78,h=6+a()*15;Qe(i,s,l,h,o%2?r:t),Qe(i,s,l,h*.82,fe),o%3===0&&(i.fillRect(s,l,a()*2+1,49),Qe(i,s+1,l+49,1.8,fe))}for(let o=0;o<20;o++){let s=a()*220+15,l=a()*170+43;Qe(i,s,l,a()*5,o%2?t:r)}Ge(i,r,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ge(i,fe,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),i.save(),i.translate(128,132),i.rotate(-.12),i.transform(1,-.04,-.13,1,0,0);for(let[o,s,l]of[[10,t,18],[4,fe,12],[0,Fe,3]])Ie(i,zr[e],o*.34,o,205,93,s,l);i.restore(),Ge(i,n,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),oi(i,38,55,17,32,n),oi(i,228,161,19,43,Fe),i.globalCompositeOperation="source-atop",ea(i,a,"#14205e55"),i.globalCompositeOperation="source-over"}function _r(i,e){let[a,t]=li[e];i.fillStyle=fe,i.fillRect(0,0,256,256),i.fillStyle=Fe,i.fillRect(3,8,250,240),i.fillStyle=fe,i.fillRect(5,14,246,228),i.fillStyle=t,i.fillRect(12,29,52,197),Ie(i,String(e+1).padStart(2,"0"),38,128,39,133,fe),Ie(i,$[e].name.toUpperCase(),157,98,161,97,Fe),Ie(i,$[e].local.toUpperCase(),157,181,157,46,a)}function Ir(i,e){let a=e%2?Fe:"#ffdb17";i.strokeStyle=a,i.lineWidth=5,i.beginPath(),i.arc(128,128,120,0,2*Math.PI),i.stroke(),i.beginPath(),i.arc(128,128,100,.21,2.64),i.stroke(),i.save(),i.translate(128,128),i.rotate(-.145),Ie(i,$[e].short,0,-10,152,103,a),Ie(i,"PRISM   /   BAY",0,52,128,18,a),i.restore(),oi(i,52,57,16,27,a),oi(i,211,162,21,29,a)}function Fr(i,e,a){let[t,n,r]=li[e];i.fillStyle=n,i.fillRect(0,0,256,256),i.fillStyle=fe,i.fillRect(6,5,244,246),i.fillStyle=t,i.fillRect(12,10,232,231),Ge(i,r,12,11,166,11,29,235,12,228),Ge(i,n,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let s=0;s<17;s++)Qe(i,21+o*9,27+s*9,(10-o)*.36,fe);Pr(i,135,95,133,Fe,r),Ie(i,Rr[e],125,165,210,44,Fe,8),Ie(i,"PRISM FM  \u2022  88.5",130,208,178,22,fe,0,"88px Anton"),ea(i,a,"#fffed766",470)}function $r(i,e,a){let[t,n,r]=li[e];i.fillStyle=fe,i.fillRect(0,0,256,256);for(let o=0;o<3;o++)i.fillStyle=o===1?r:n,i.fillRect(0,o*68,256,56),Ie(i,Ar[e],128,o*68+25,224,46,o===1?Fe:fe);Ie(i,Er[e],123,225,207,33,t),ea(i,a,"#56389955")}function wa(){let i=267,e=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(a,t)=>{let n=document.createElement("canvas");n.width=n.height=256;let r=n.getContext("2d");return[Cr,_r,Ir,Fr,$r][Math.floor(t/7)](r,t%7,e),n})}var La=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Dr=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Br=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function Ma(i){let e=new Image;return e.src=ke("../art/"+i+".webp"),await e.decode(),e}function Ur(i,e){let a=La[(e+3)%8];i.fillStyle="#23223d",i.fillRect(0,0,256,256),i.lineWidth=3,i.strokeStyle=a,i.setLineDash([11,6]),i.strokeRect(10,10,236,236),i.setLineDash([]),i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.font='italic 800 64px "Barlow Condensed"',i.fillText("REMIX",128,117,203),i.font="700 21px Barlow",i.fillStyle="#ffffff",i.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function ci(){let i=new Image;i.src=ke("finish.png");let[e,a]=await Promise.all([Ma("ac"),Promise.all(Array.from({length:8},(n,r)=>Ma("record-"+r))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),i.decode()]),t=Array.from({length:69},(n,r)=>{let o=document.createElement("canvas");o.width=o.height=256;let s=o.getContext("2d"),l=La[r%8],h="#14132d",u=[0,3,6].includes(r%8)?h:"#fff7dd";if(s.fillStyle=l,s.fillRect(0,0,256,256),s.strokeStyle=u,s.lineWidth=6,s.strokeRect(6,6,244,244),s.textAlign="center",s.textBaseline="middle",r<16)s.fillStyle=u,s.font='italic 800 144px "Barlow Condensed"',s.scale(1,1.42),s.fillText(Dr[r],128,87,224);else if(r<24){let b=Br[r%8];s.fillStyle=u,s.font="400 81px Anton";let p=216/b.length;s.scale(2.4,p/86);for(let m=0;m<b.length;m++)s.fillText(b[m],53,43+1548/p+86*m,88)}else r<32?s.drawImage(a[r-24],0,0,256,256):r<48?(s.clearRect(0,0,256,256),r===32?(s.fillStyle=h,s.beginPath(),s.arc(128,128,117,0,Math.PI*2),s.fill(),s.drawImage(e,26,65,209,130)):r<40?s.drawImage(a[r-33],14,14,228,228):(s.fillStyle=l,s.fillRect(13,39,230,174),s.fillStyle=u,s.font='italic 800 144px "Barlow Condensed"',s.fillText(String(88-r),128,122))):Ur(s,r-48);return o});for(let n=0;n<8;n++){let r=document.createElement("canvas");r.width=r.height=256,r.getContext("2d").drawImage(i,0,n*256,256,256,0,0,256,256),t.push(r)}if(t.push(...wa()),t.length!==qt)throw Error("Unexpected portrait offset");for(let n=0;n<4;n++)t.push(Lt());if(t.push(...ka()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...ma()),t}var Hr=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],Gr=[c.yaw,c.travel,c.stride,c.spin,c.flip],hi=class{before=new Float32Array(Ae);frame=new Float32Array(Ae);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,a){let t=this.before,n=this.frame;if(n.set(e),!this.ready||a>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return n;let r=1-Math.max(0,a);for(let s of Hr)n[s]+=(t[s]-n[s])*r;for(let s of Gr){let l=t[s]-n[s];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),n[s]+=l*r}let o=n[c.wheel_angle]-t[c.wheel_angle];return n[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*r,t[c.mode]===n[c.mode]?n[c.blend]+=(t[c.blend]-n[c.blend])*r:n[c.from_yaw]=t[c.yaw]-n[c.yaw],t[c.trick]===n[c.trick]&&t[c.trick_left]>=n[c.trick_left]&&(n[c.trick_left]+=(t[c.trick_left]-n[c.trick_left])*r),n}},Rt=class{next=0;cap=-1;reset(){this.cap=-1}due(e,a){if(!a)return this.cap=0,!0;let t=1e3/a;return(this.cap!==a||e-this.next>t*2)&&(this.next=e,this.cap=a),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Ye={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},tt={},ia=new Uint16Array(16),Et=[];for(let i of Object.values(Ye))if(i.bit){for(let e of[i.key,...i.alt??[]])tt[e]=i.bit;ia[i.pad]=i.bit}else Et[i.pad]||(Et[i.pad]=i.key);var Nr=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],Or=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function ne(i){let e=Nr[i],a=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=i<4?"face":i<6?"bumper":i<8?"trigger":i<10?"system":i<12?"stick":"cross",n=e;if(t==="system"&&(n=a('<path d="'+Or[i-8]+'"/>')),t==="cross"){let o=[0,180,270,90][i-12];n=a('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let r=i>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+r+'" title="'+r+'">'+n+"</span>"}var ui=(i,e)=>{let a=Ye[i];return e==="xbox"?ne(a.pad):e==="touch"?"<strong>"+a.touch+"</strong>":"<kbd>"+a.label+"</kbd>"},oe=(i,e)=>"<span>"+ne(i)+" "+e+"</span>",W=(i,e)=>(i&1<<e)!==0,pi=i=>i==="xbox"?ne(10):i==="touch"?"Stick":"<kbd>WASD</kbd>";function di(i,e,a=.15,t=1){let n=Math.hypot(i,e);if(!Number.isFinite(n)||n<=a)return{x:0,y:0};let r=Math.pow(Math.min(1,(n-a)/(1-a)),t)/n;return{x:i*r,y:e*r}}function ta(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var fi=class{value=ta();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;poll(e,a){this.unplugged=this.active&&!e.some(k=>k?.connected&&k.index===this.value.id);let t,n=-1;for(let k of e){if(!k?.connected||k.buttons.length<4)continue;let L=(k.buttons.some(S=>S.pressed||S.value>.33)||k.axes.slice(0,4).some(S=>Math.abs(S)>this.dead+.05)?4:0)+(k.index===this.value.id?2:0)+(k.mapping==="standard"?1:0);L>n&&(t=k,n=L)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=ta();return}let r=this.value.id===t.index?this.value:ta(),o=di(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),s=di(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let k=0;k<Math.min(16,t.buttons.length);k++){let A=t.buttons[k];(A.pressed||A.value>(W(r.bits,k)?.19:.34))&&(l|=1<<k)}let h=l&~r.bits,u=+W(l,15)-+W(l,14),b=+W(l,13)-+W(l,12),p=u||(!b&&Math.abs(o.x)>.53?Math.sign(o.x):0),m=b||(!u&&Math.abs(o.y)>.53?Math.sign(o.y):0),g=b||!u&&Math.abs(o.y)>Math.abs(o.x)?2*m:p,d=0,v=0;this.repeat-=a,g&&(!this.direction||g!==this.direction||this.repeat<=0)&&(d=Math.abs(g)===1?g:0,v=g===2?1:g===-2?-1:0,this.repeat=this.direction===g?.094:.317),this.direction=g;let y=Math.max(Math.abs(r.x-o.x),Math.abs(r.y-o.y),Math.abs(r.rx-s.x),Math.abs(r.ry-s.y));return this.moved=!!h||y>.026&&Math.max(Math.hypot(o.x,o.y),Math.hypot(s.x,s.y))>.055,this.value={id:t.index,bits:l,edge:h,released:r.bits&~l,x:o.x,y:o.y,rx:s.x,ry:s.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:d,dy:v,dt:a},t}};var Sa=i=>Math.max(-1,Math.min(1,i)),jr="input,select,textarea,[contenteditable=true]",Ta=i=>i.pointerType==="touch"||i.pointerType==="pen"?"touch":"keyboard",za=i=>Math.min(.64,Math.max(-.42,i)),Wr=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Zr(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var mi=class{constructor(e,a){this.canvas=e;let t={signal:a};window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.altKey)return;this.using("keyboard");let l=this.isMenu();if((s.code==="F11"||s.code==="F3")&&s.preventDefault(),l&&s.target instanceof HTMLElement){if(s.target.matches(jr)&&s.code!=="Escape"||(s.code==="Enter"||s.code==="Space")&&s.target.matches("button,a,summary"))return;s.code.startsWith("Arrow")&&s.preventDefault()}!l&&(Wr.has(s.code)||tt[s.code]||s.code==="Tab"||s.code==="Enter")&&s.preventDefault(),(!s.repeat||l&&s.code.startsWith("Arrow"))&&(this.unlock(),this.command(s.code),!l&&!this.isMenu()&&(this.keys.has(s.code)||this.push(tt[s.code]),this.keys.add(s.code)))},t),window.addEventListener("keyup",s=>this.keys.delete(s.code),t),window.addEventListener("blur",()=>this.clear(),t),window.addEventListener("pointerdown",s=>{this.using(Ta(s)),this.unlock()},{...t,capture:!0});let n=0,r=0;e.addEventListener("pointerdown",s=>{this.isMenu()||this.pointer!==-1||(e.focus({preventScroll:!0}),e.setPointerCapture(s.pointerId),this.pointer=s.pointerId,n=s.clientX,r=s.clientY,s.button===1&&(s.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",s=>s.preventDefault(),t),e.addEventListener("pointermove",s=>{if(this.isMenu()||s.pointerId!==this.pointer)return;this.using(Ta(s));let l=s.clientX-n,h=s.clientY-r;n=s.clientX,r=s.clientY;let u=s.pointerType!=="mouse";u||s.buttons&2?(this.orbit+=l*(u?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=l*.0049*this.sensitivity,this.tilt=za(this.tilt+(this.invert?-1:1)*h*(u?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=s=>{s.pointerId===this.pointer&&(this.pointer=-1,this.middle=!1)};for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,o,t);e.addEventListener("wheel",s=>{this.isMenu()||s.ctrlKey||(this.using("keyboard"),s.preventDefault(),this.zoom=Math.min(2,Math.max(-1.5,this.zoom+Math.sign(s.deltaY)*.3)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new fi;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;pressed=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;pointer=-1;stickId=-1;invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=[];middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.pointer>=0||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.device=e,this.deviceChange(e))}push(e){e&&(this.pressed&e||this.pressed&480&&e&480?this.queued.length<5&&this.queued.push(e):this.pressed|=e)}consume(){this.pressed=this.queued.shift()??0}touchButton(e,a){let t=(r,o,s)=>{let l=this.buttons.get(r);l!==o&&(this.touch.set(r,s),this.buttons.set(r,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(tt[s]),o.classList.add("held"))};e.addEventListener("pointerdown",r=>{this.isMenu()||(r.preventDefault(),e.setPointerCapture(r.pointerId),t(r.pointerId,e,a))}),e.addEventListener("pointermove",r=>{if(!this.touch.has(r.pointerId))return;let o=document.elementFromPoint(r.clientX,r.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(r.pointerId,o,o.dataset.touch)});let n=r=>{if(!this.touch.has(r.pointerId))return;let o=this.buttons.get(r.pointerId);this.touch.delete(r.pointerId),this.buttons.delete(r.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,n)}joystick(e){let a=e.firstElementChild,t=r=>{let o=e.getBoundingClientRect(),s=(r.clientX-o.x-o.width*.5)/(o.width*.36),l=(r.clientY-o.y-o.height*.5)/(o.height*.36),h=di(s,-l,.088,1.08);this.joyX=h.x,this.joyY=h.y,this.autoPush&&(h.y>.26&&(this.cruising=!0),h.y<-.16&&(this.cruising=!1));let u=Math.max(1,Math.hypot(s,l));a.style.transform="translate("+s/u*o.width*.296+"px,"+l/u*o.height*.296+"px)"};e.onpointerdown=r=>{this.stickId!==-1||this.isMenu()||(r.preventDefault(),this.stickId=r.pointerId,e.setPointerCapture(r.pointerId),t(r),e.classList.add("engaged"))},e.onpointermove=r=>{r.pointerId===this.stickId&&t(r)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,a.style.transform="",e.classList.remove("engaged")};let n=r=>{r.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=n}poll(e){if(document.hidden)return;let a=this.reader.poll(Zr(),e),t=this.reader.value;if(this.actuator=a?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let n=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,a&&this.gamepad&&this.navigate(t);return}let o=0,s=0;if(a&&this.gamepad){for(let p=0;p<16;p++)if(W(n,p)&&(s|=ia[p]),!(!Et[p]||!W(t.edge&n,p))&&(this.command(p===13&&this.tracing()?"KeyP":Et[p]),this.isMenu()))return;(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=za(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(s&~this.priorPad)}this.priorPad=s;for(let p of this.keys)o|=tt[p]||0;for(let p of this.touch.values())o|=tt[p]||0;this.held=o|s|(this.middle?1:0);let l=(p,m)=>+(this.keys.has(p)||this.keys.has(m)),h=this.gamepad?t.x:0,u=this.gamepad?-t.y:0;this.turn=Sa((l("KeyD","ArrowRight")-l("KeyA","ArrowLeft")+h+this.joyX)*this.turnRate);let b=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=Sa(l("KeyW","ArrowUp")-l("KeyS","ArrowDown")+u+b),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,a){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:a,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.pressed=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.pointer=-1,this.queued.length=0,this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var te=(i,e,a)=>Math.min(a,Math.max(e,i)),gi=(i,e,a,t)=>i+(e-i)*(1-Math.exp(-a*t)),aa=i=>Math.atan2(Math.sin(i),Math.cos(i)),vi=class{yaw=0;y=0;arm=4.85;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,a,t,n,r=e.rider){let o=r[c.speed],s=this.first||t>.5;this.first=!1;let l=r[c.yaw]+a.orbit;this.yaw=s?l:this.yaw+aa(l-this.yaw)*(1-Math.exp(-t*(a.orbiting?26:this.reduced?11:14.7)));let h=this.yaw,u=r[c.y]+r[c.recoil_y];this.y=s?u:gi(this.y,u,r[c.vy]<0?12:16,t),this.boost=gi(this.boost,r[c.boosted],7,t);let b=4.85+a.zoom+o*.035+this.boost*.36+(n<1?1.19:0),p=-Math.sin(h),m=Math.cos(h),f=r[c.mode]===1||r[c.mode]===3||this.reduced?0:te(-p*r[c.grade_x]-m*r[c.grade_z],-.5,.5);this.grade=s?f:gi(this.grade,f,7,t);let g=.209+a.tilt-this.grade*.255,d=r[c.x]+r[c.recoil_x],v=r[c.z]+r[c.recoil_z],y=this.y+1.26,k=b,A=e.world;for(let H=0;H<8*e.count;H+=8){if(A[H]!==1&&A[H]!==6)continue;let B=0,x=k;for(let M=0;M<3;M++){let T=M===0?d:M===1?y:v,F=M===0?p:M===1?g:m,ee=A[H+4+M]*.5+.115,ae=A[H+1+M]-T;if(Math.abs(F)<1e-4){if(Math.abs(ae)>ee){x=-1;break}continue}let re=(ae-ee)/F,ge=(ae+ee)/F;B=Math.max(B,Math.min(re,ge)),x=Math.min(x,Math.max(re,ge))}x>=B&&B>.1&&(k=Math.min(k,Math.max(.48,B-.12)))}this.arm=s?k:Math.min(k,gi(this.arm,k,8,t));let L=Math.max(y+g*this.arm,u+.32),S=Math.atan2(L-this.y-1.33,this.arm+1.28)+.022+.019*te(-r[c.vy]/10,0,1),N=(this.fov+(this.reduced?0:te(o*.32,0,8)+this.boost*5))*.01745329;return e.frame(d+p*this.arm,L,v+m*this.arm,h,S,n,N,36)}};function Aa(i,e,a,t){let n=e*i[3]+a*i[7]+t*i[11]+i[15],r=(e*i[0]+a*i[4]+t*i[8]+i[12])/n,o=(e*i[1]+a*i[5]+t*i[9]+i[13])/n;return{x:.5+r*.5,y:.5-o*.5,w:n}}var Ra=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var mt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Ea=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],Pa=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var Ct=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],ra=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function _t(i){let e=i.gates.length?i.kind===3||i.kind===4?"Visit and light "+i.gates.length+(i.gates.length===1?" mural":" murals"):"Pass "+i.gates.length+" gates in order":"",a=i.goal?ra[i.goal]+" \xD7 "+i.target.toLocaleString("en-US"):"";return[e,a].filter(Boolean).join("  /  ")}var bi=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function yi(i){let e=$[i];return[e.x,i===6?16:0,e.z+(i===6?93:97)]}var Pt=(i,e)=>{let a=Ra[i],t=a.markers.find(n=>n.kind===10&&n.id===e);return[t.x+a.x,t.y,t.z+a.z,6.4,e+1]},It=Array.from({length:7},(i,e)=>[Pt(e,0),Pt(e,1),Pt(e,2)]);function K(i,e,a,t=6.9,n=-1){let r=$[i];return[r.x+e,n,r.z+a,t,0]}var qr=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function Qr(i,e){if(e===1)return qr[i].map(([n,r])=>K(i,n,r,7.8));let a=[80,61,42,21,0,-27,-52,-76,-101,-124],t=i===1||i===4;return a.slice(0,e===2?8:10).map((n,r)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][r]:t?-Math.min(5,r):0;return K(i,o,n,e===3?4.3:7)})}var Yr=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],Xr=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function xi(i,e,a,t,n,r,o,s=-1,l=-1){let[h,u,b=0,p=0,m=-1]=n,f=m===4?[Pt(a,0)]:m===5?[Pt(a,1)]:m===6?It[a]:m>=0?Qr(a,m):[];return{id:i,title:e,zone:a,speaker:t,line:r,ending:o,kind:h,seconds:u,goal:b,target:p,gates:f,start:yi(a),yaw:0,chapter:s,index:l}}var pe=mt.flatMap(([,i,e],a)=>e.map(([t,n,r,o],s)=>{let l=[[0,s===0&&a===0?88:62,0,0,0],[2,85+a*4,0,0,1],[3,160,0,0,4],Yr[i],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return xi("chapter-"+a+"-"+s,n,i,t,l[s],r,o,a,a*7+s)})),Kr=[[K(6,0,64),K(6,0,106),K(1,0,-117),K(1,-4,-78),K(1,-4,-31),K(1,2,-8),K(1,3,37),K(1,0,77)],[K(1,0,79),K(1,-4,42),K(1,1,12),K(1,0,-46),K(1,0,-95),K(1,0,-122),K(1,-8,-97),K(1,-8,-30),K(1,-8,15),K(1,1,35),K(1,0,94),K(1,0,130),K(0,0,-100),K(0,0,-55),K(0,0,0),K(0,0,77)],[0,1,6].flatMap((i,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(a=>K(i,0,a,10)))];for(let i=0;i<3;i++){let[e,a,t,n]=Ea[i],r=xi("finale-"+i,a,[6,1,0][i],e,[i===1?7:10,[150,210,280][i],i===2?1:0,i===2?3e3:0],t,n,7,49+i);r.gates=Kr[i],i===0&&(r.start=[0,16,-560],r.yaw=Math.PI),pe.push(r)}var Ne=Pa.flatMap((i,e)=>i.map((a,t)=>{let n=Xr[t].slice();n[3]&&(n[3]+=Math.floor((n[3]||0)*e*.085));let r=[9,2,6,5,3,10,7][e],o=bi[n[0]];return xi("side-"+e+"-"+t,a,e,r,n,o,"That one goes on the wall at "+$[e].local+". Come by any time to beat it.")})),Ca=[...pe,...Ne];function ki(i){let e=i.points[0],a=i.points[1],t=s=>(e[0]-s.x)**2+(e[2]-s.z)**2,n=$.findIndex(s=>t(s)===Math.min(...$.map(t))),r=0;for(let s of JSON.stringify(i))r=Math.imul(r,31)+s.charCodeAt(0)|0;let o=xi("custom-"+(r>>>0),i.name,n,0,[i.kind,i.seconds,i.kind===1?1:0,i.kind===1?i.target:0],bi[i.kind],"New ink on the route map.");return o.gates=i.points.slice(1).map(([s,l,h])=>[s,l,h,5.2,0]),o.start=e,o.yaw=Math.atan2(a[0]-e[0],e[2]-a[2]),o}function wi(i){if(!i||typeof i!="object")return!1;let e=i;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite)&&a[1]>=-4&&a[1]<=105&&$.some(t=>Math.abs(a[0]-t.x)<=144&&Math.abs(a[2]-t.z)<=144))}var Jr='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function _a(i){return[...i.querySelectorAll(Jr)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function Mi(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function Ft(i){let e=_a(i),a=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];Mi(a)}function Ia(i,e){if(i instanceof HTMLSelectElement)return i.options.length&&(i.selectedIndex=(i.selectedIndex+e+i.length)%i.length,i.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(i instanceof HTMLInputElement&&(i.type==="range"||i.type==="number")){try{e>0?i.stepUp():i.stepDown()}catch{return!0}return i.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function sa(i,e,a){let t=_a(i),n=document.activeElement;if(!t.includes(n)){Ft(i);return}if(e&&Ia(n,e))return;let r=n.getBoundingClientRect(),o=r.left+r.width/2,s=r.top+r.height/2,l=1/0,h;for(let u of t){if(u===n)continue;let b=u.getBoundingClientRect(),p=b.left+b.width/2,m=b.top+b.height/2,f=(p-o)*e+(m-s)*a;if(f<3)continue;let g=Math.abs(e?m-s:p-o),d=e?Math.max(r.top-b.bottom,b.top-r.bottom,0):Math.max(r.left-b.right,b.left-r.right,0),v=d===0,y=f+.28*g+d*(2.7+Math.min(1.7,d/f))+(v?0:36);y<l&&(l=y,h=u)}h&&Mi(h)}function es(i){let e=document.activeElement;if(!i.contains(e)){Ft(i);return}if(e instanceof HTMLSelectElement){Ia(e,1);return}e.click()}function $t(i,e){(e.dx||e.dy)&&sa(i,e.dx,e.dy),W(e.edge,0)&&es(i)}function Fa(i,e,a){e&&(i.scrollTop+=e*a*Math.max(580,i.clientHeight*1.72))}function Si(i){let e=i.parentElement,a=document.createElement("span");a.className="aim-mark",a.setAttribute("aria-hidden","true"),e.append(a);let t=.5,n=.5;function r(){a.style.left=i.offsetLeft+i.offsetWidth*t+"px",a.style.top=i.offsetTop+i.offsetHeight*n+"px"}return r(),{move(o,s,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),n=Math.min(1,Math.max(0,n+s*l*.885)),r(),[t,n]},get x(){return t},get y(){return n}}}var Li=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let a=e.target.closest("button")?.dataset.key;a!==void 0&&this.type(a)}}open(e,a){this.target=a,this.original=a.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",a=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+a.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),Mi(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),Mi(this.target),this.target=void 0)}type(e){let a=this.target;if(a){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?a.value=Array.from(a.value).slice(0,-1).join(""):e==="Clear"?a.value="":(a.maxLength<0||a.value.length<a.maxLength)&&(a.value+=e==="Space"?" ":e),a.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(W(e.edge,1)?this.close(!0):W(e.edge,9)?this.close():W(e.edge,2)?this.type("Delete"):W(e.edge,3)?this.type("Space"):$t(this.root,e),!0):!1}};function Ti(i,e){let a=new TextEncoder().encode(JSON.stringify(e)),t="";for(let n of a)t+=String.fromCharCode(n);return"AC1-"+i+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function zi(i,e){let a="AC1-"+i+"-",t=e.trim();if(!t.startsWith(a)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let n=atob(t.slice(a.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(n,r=>r.charCodeAt(0))))}var me=i=>String(i).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function Oe(i){return Math.floor(i).toString().padStart(2,"0")}function gt(i){return Math.floor(i/60)+":"+Oe(Math.floor(i)%60)+"."+Oe(i%1*100)}function Ai(i){let e=Math.ceil(Math.max(0,i));return Math.floor(e/60)+":"+Oe(e%60)}var Da=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],Ba=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],Ua=["Anton","Barlow Condensed","Barlow"],$a=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),na=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Bt(i){if(!i||typeof i!="object")return!1;let e=i;if(typeof e.name!="string"||e.name.length>28||!$a(e.bg)||!na(e.media,Ba.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let a=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(n=>n&&na(n.tool,Da.length)&&$a(n.ink)&&Number.isFinite(n.size)&&n.size>0&&n.size<=88&&(!("text"in n)||typeof n.text=="string"&&n.text.length<=36)&&(!("font"in n)||na(n.font,3))&&Array.isArray(n.coords)&&n.coords.length>=4&&n.coords.length%2===0&&(a+=n.coords.length)<=7200&&n.coords.every(r=>Number.isFinite(r)&&r>=-256&&r<=512)))}function ts(i,e,a,t,n){i.beginPath();for(let r=0;r<20;r++){let o=r*Math.PI/10-.19,s=r%2?.53:1;i.lineTo(e+Math.cos(o)*s*t,a+Math.sin(o)*s*n)}i.closePath(),i.fill()}function is(i,e){let a=e.coords,[t,n,r,o]=a,s=r-t,l=o-n;switch(i.save(),i.fillStyle=i.strokeStyle=e.ink,i.lineWidth=e.size,i.lineCap="round",i.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(i.globalCompositeOperation="destination-out"),i.beginPath(),i.moveTo(t,n);for(let h=2;h<a.length;h+=2)i.lineTo(a[h],a[h+1]);i.stroke(),a.length===4&&Math.hypot(s,l)<1&&(i.beginPath(),i.arc(t,n,e.size*.5,0,2*Math.PI),i.fill());break;case 2:i.beginPath(),i.ellipse(t,n,Math.abs(s)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),i.fill();break;case 3:i.fillRect(t,n,s||e.size*2,l||e.size*2);break;case 4:ts(i,t,n,Math.abs(s)||e.size*2,Math.abs(l)||e.size*2);break;case 5:i.translate(t,n),i.scale((Math.abs(s)||e.size)/32,(Math.abs(l)||e.size)/32),i.beginPath(),i.moveTo(7,-39),i.lineTo(-30,9),i.lineTo(-3,7),i.lineTo(-16,47),i.lineTo(30,-11),i.lineTo(6,-8),i.lineTo(26,-39),i.fill();break;case 6:i.translate(t,n),i.rotate(Math.abs(s)>8?Math.atan2(l,s):0),i.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+Ua[e.font||0]+'"',i.textAlign="center",i.textBaseline="middle",i.fillText(e.text||"AC",0,0,242);break}i.restore()}function Dt(i,e){let a=i.getContext("2d"),t=i.width/256;a.save(),a.resetTransform(),a.scale(t,t),a.clearRect(0,0,256,256),a.fillStyle=e.bg,a.fillRect(0,0,256,256);let n=document.createElement("canvas");n.width=n.height=i.width;let r=n.getContext("2d");r.scale(t,t);for(let o of e.layers)if(o.visible){r.clearRect(0,0,256,256);for(let s of o.marks)is(r,s);e.media===1&&(a.shadowColor="#fff",a.shadowBlur=t*3.8),e.media===4&&(a.shadowColor="#03edff",a.shadowBlur=t*9),a.drawImage(n,0,0,256,256)}if(a.shadowBlur=0,e.media===2){a.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let s=1;s<256;s+=4)a.beginPath(),a.arc(o,s,1.2,0,7),a.fill()}else if(e.media===3||e.media===5){a.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)a.fillRect(0,o,256,2)}else e.media===6&&(a.strokeStyle="#ffeb17",a.lineWidth=7,a.setLineDash([12,6]),a.strokeRect(6,6,244,244));a.restore()}function Ei(i=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][i%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][i%7],media:i%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:i%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1}]}]}}var Ri=(i,e)=>i.map((a,t)=>`<option value="${t}" ${t===e?"selected":""}>${me(a)}</option>`).join("");function Ha(i,e,a,t,n){let r=structuredClone(e),o=r.layers.length-1,s=0,l,h="#fff6e4",u=14,b="PRISM",p=1,m=[],f=[],g=()=>{m.push(structuredClone(r)),m.length>36&&m.shift(),f.length=0};i.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${me(r.name)}"><select aria-label="Style">${Ri(Ba,r.media)}</select></div>
  <div class="ink-tools">${Da.map((z,E)=>`<button data-tool="${E}">${z}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${Ri(Ua,p)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${h}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${oa.map((z,E)=>`<button data-color="${Ut(z)}" title="${Pi[E]}" aria-label="${Pi[E]}" style="background:${Ut(z)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let d=z=>i.querySelector(z),v=d("canvas"),y=d("output"),k=d("textarea"),A=d("[type=color]"),L=d('[aria-label="Print name"]'),S=d(".layers"),N=d("[aria-label=Style]"),H=d(".library");H.innerHTML=Ri([...a.map(z=>z.name),...Array.from({length:7},(z,E)=>"Sample \u2022 "+Ei(E).name)],0);let B=()=>{o=Math.min(o,r.layers.length-1),S.innerHTML=Ri(r.layers.map((z,E)=>"Layer "+(E+1)+(z.visible?"":" (hidden)")),o),L.value=r.name,N.value=String(r.media),d("[data-ink=visible]").textContent=r.layers[o].visible?"Hide":"Show",d(".words").hidden=s!==6;for(let z of i.querySelectorAll("[data-tool]"))z.setAttribute("aria-pressed",String(Number(z.dataset.tool)===s));for(let z of i.querySelectorAll("[data-color]"))z.setAttribute("aria-pressed",String(z.dataset.color===h));d("[data-ink=undo]").disabled=!m.length,d("[data-ink=redo]").disabled=!f.length,Dt(v,r)};L.oninput=()=>r.name=L.value,N.onchange=()=>{g(),r.media=+N.value,B()},A.oninput=()=>{h=A.value,B()},S.onchange=()=>{o=+S.value,B()};let x=d("[type=range]");x.oninput=()=>u=+x.value;let M=d("[aria-label=Caption]");M.oninput=()=>b=M.value;let T=d("[aria-label=Font]");T.onchange=()=>p=+T.value;let F=z=>{let E=v.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(z.clientX-E.left)/E.width))),Math.max(-48,Math.min(304,Math.round(256*(z.clientY-E.top)/E.height)))]},ee=Si(v),ae=-1,re=z=>{if(l)return;let E=r.layers[o];if(!E.visible){y.textContent="Show this layer to draw on it.";return}if(E.marks.length>=200||r.layers.flatMap(_=>_.marks).reduce((_,Z)=>_+Z.coords.length,0)>6300){y.textContent="This sheet is full. Try undoing a stroke.";return}g(),l={tool:s,ink:h,size:u,coords:[...z,...z]},s===6&&(l.text=b,l.font=p),E.marks.push(l),Dt(v,r)},ge=([z,E])=>{if(!l)return;let _=l.coords;if(l.tool===0||l.tool===7){if(_.length>=840||Math.hypot(z-_[_.length-2],E-_[_.length-1])<1.3)return;_.push(z,E)}else _[2]=z,_[3]=E;Dt(v,r)},P=()=>{ae=-1,l=void 0,B()};return v.onpointerdown=z=>{z.preventDefault(),!l&&(v.setPointerCapture(z.pointerId),ae=z.pointerId,re(F(z)))},v.onpointermove=z=>{ae===z.pointerId&&ge(F(z))},v.onlostpointercapture=z=>{ae===z.pointerId&&P()},i.querySelector(".workshop").onclick=async z=>{let E=z.target.closest("button");if(!E||l)return;E.dataset.tool&&(s=+E.dataset.tool),E.dataset.color&&(A.value=h=E.dataset.color);let _=E.dataset.ink;if(_==="save"){r.name=r.name.trim()||"Bay print",Bt(r)?n(r):y.textContent="This print is too large to save. Undo a few strokes.";return}if(_==="code"){let V=d(".exchange");V.hidden=!V.hidden,V.hidden||(k.value=Ti("art",r),k.select())}if(_==="copy"){k.select();try{await navigator.clipboard.writeText(k.value),y.textContent="Art code copied."}catch{y.textContent="Use Copy on the selected code."}}if(_==="paste")try{let V=zi("art",k.value);if(!Bt(V))throw Error();g(),r=V,o=r.layers.length-1,y.textContent="Print loaded."}catch{y.textContent="That art code is invalid or incomplete."}if(_==="open"&&(g(),r=structuredClone(a[+H.value]||Ei(+H.value-a.length)),o=r.layers.length-1),_==="undo"&&m.length&&(f.push(r),r=m.pop()),_==="redo"&&f.length&&(m.push(r),r=f.pop()),_==="fill"&&(g(),r.bg=h),_==="clear"&&(g(),r.layers[o].marks=[]),_==="visible"){g();let V=r.layers[o];V.visible=!V.visible}_==="add"&&r.layers.length<6&&(g(),r.layers.push({visible:!0,marks:[]}),o=r.layers.length-1),_==="delete"&&r.layers.length>1&&(g(),r.layers.splice(o,1));let Z=_==="up"?1:_==="down"?-1:0;Z&&r.layers[o+Z]&&(g(),r.layers.splice(o+Z,0,r.layers.splice(o,1)[0]),o+=Z),B()},B(),z=>{let E=ee.move(z.rx,z.ry,z.dt*(z.lt>.2?.24:1)).map(_=>Math.round(_*256));ae===-1&&(W(z.edge,7)&&re(E),l&&(W(z.bits,7)?ge(E):P()),W(z.edge,2)&&d("[data-ink=undo]").click(),W(z.edge,3)&&d("[data-ink=save]").click())}}var Ht={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},oa=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Pi=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],Re=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],Na={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},as=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function at(i){return Na[i]||Pi}var Oa=Re.reduce((i,[e])=>i+at(e).length,0),Ut=i=>"#"+i.toString(16).padStart(6,"0");function la(i,e){if(i==="skin")return as[e];if(!Na[i])return oa[e]}function rt(i,e){if(i==="skin"||i==="expression"||i==="eyes"||i==="style"||e<3||i==="graphic"&&e===15)return 0;let a=Re.findIndex(([t])=>t===i);return Math.max(1,Math.round((e-2)*(.89+a%5*.27)+a%3))}function _i(){return{v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Ht},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Ga="afterglow-circuit:1",Ci=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),vt=class{data=_i();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let a=this.storage.getItem(Ga);if(!a){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}let t=JSON.parse(a);if(t.v!==1)throw Error("This save was written by a different version.");let n=_i();for(let r of["skater","total","best","far","minutes","latestZone","lastTrack"])Number.isFinite(t[r])&&t[r]>=0&&(n[r]=t[r]);if(be[n.skater]||(n.skater=0),(n.latestZone>6||!Number.isInteger(n.latestZone))&&(n.latestZone=0),Array.isArray(t.chips)&&(n.chips=Array.from(new Set(t.chips.filter(r=>Number.isInteger(r)&&r>=0&&r<126)))),Array.isArray(t.visits)&&(n.visits=t.visits.filter(r=>Number.isInteger(r)&&r>=0&&r<7)),Array.isArray(t.seen)&&(n.seen=t.seen.filter(r=>typeof r=="string")),Array.isArray(t.courses)&&(n.courses=t.courses.filter(wi).slice(-16)),Array.isArray(t.designs)&&(n.designs=t.designs.filter(Bt).slice(-12)),Ci(t.murals)&&(n.murals=Object.fromEntries(Object.entries(t.murals).filter(([r,o])=>Number.isInteger(+r)&&+r>=0&&+r<21&&Bt(o)))),Ci(t.outfits)&&(n.outfits=t.outfits),Ci(t.records)&&(n.records=t.records),Ci(t.settings))for(let r of Object.keys(Ht)){let o=t.settings[r];typeof Ht[r]==typeof o&&(typeof o!="number"||Number.isFinite(o))&&Object.assign(n.settings,{[r]:o})}n.story=!!t.story,this.data=n}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Ga,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=pe.findIndex(a=>!this.data.records[a.id]);return e<0?pe.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(wt),a=be[this.active],t=a.colors;for(let[l,h]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[Q[h]]=t[l];e[Q.style]=a.fit[0],e[Q.hat]=a.fit[1],e[Q.bag]=a.fit[2],e[Q.build]=a.fit[3],e[Q.graphic]=this.active%8,e[Q.trail]=t[5],e[Q.gloves]=t[6];let[n,r,o,s]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[Q.person]=this.active,e[Q.cut]=n,e[Q.hem]=r,e[Q.expression]=o,e[Q.pins]=s,(this.active===0||this.active===5)&&(e[Q.shirt]=1447216),[0,7,10].includes(this.active)||(e[Q.phones]=0),e[Q.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[Q.gear]=3);for(let[l]of Re){let h=this.data.outfits[this.active]?.[l];Number.isInteger(h)&&h>=0&&h<at(l).length&&this.rep>=rt(l,h)&&(e[Q[l]]=la(l,h)??h)}return e}apply(e,a){a.set(this.look);let[t,n,r,o,s,l]=be[this.active].stats;e[c.push]=t,e[c.steer]=n,e[c.lift]=r,e[c.glide]=o,e[c.style]=s,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,a)=>[0,1,2].reduce((t,n)=>t|(this.data.murals[a*3+n]?1<<n:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var rs=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function Ii(i,e){return rs[i]?.[e-2]}var ss=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],Fi=class{constructor(e,a){this.k=e;this.player=a;this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;trail=[];ghost=[];samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return Ii(e.zone,this.gate[4])}approach(e=this.approachStep){let a=this.event,t=this.guide?.via[e];if(!a||!t)return;let n=$[a.zone];return[n.x+t[0],t[2]??0,n.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,Vi.length)}get pending(){return this.event!==void 0&&this.state[D.launch]===0}get gate(){return this.event?.gates[this.state[D.reached]]}get key(){return"afterglow:ghost:"+(this.event?.id||"")}start(e,a=!1){this.approachStep=0,this.event=e,this.trail=[],this.ghost=[],this.samples=0,this.newChips.clear(),this.replay=a;let t=this.state;t.set(Vi),t[D.kind]=e.kind,t[D.goal]=e.goal,t[D.target]=e.target,t[D.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[D.pressure]=this.player.settings.difficulty,t[D.rhythm]=xe[e.zone+7].bpm,t[D.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[D.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let n=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,n.length).set(n),this.count=e.gates.length;try{let o=JSON.parse(this.player.storage?.getItem(this.key)||"[]");Array.isArray(o)&&o.length<9e4&&o.every(Number.isFinite)&&(this.ghost=o)}catch{}let r=this.player.data.records[e.id];(a||e.kind===5)&&r&&r.time>0&&(t[D.limit]=r.time)}chip(e){this.newChips.add(e),this.state[D.chips]=this.newChips.size}tick(e,a){if(!this.event)return;let t=this.state;if(a&&(t[D.launch]=1),!t[D.launch])return;let n=t[D.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[D.reached]>n&&(this.approachStep=0),t[D.reached]>n&&t[D.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.samples++%12===0&&this.trail.length<89e3){let r=this.k.rider;this.trail.push(Math.round(r[c.x]*50),Math.round(r[c.y]*50),Math.round(r[c.z]*50),Math.round(r[c.yaw]*100),r[c.mode])}}finish(){let e=this.event;if(!e)return;let a=this.state;if(!a[D.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,n=a[D.outcome]===1,r=a[D.elapsed],o=Math.floor(this.k.rider[c.bank]),s=a[D.best_chain],l=t.records[e.id],h=n&&(!l||(e.gates.length>0?r<l.time:o>l.score)),u=this.player.rep;if(h&&(t.records[e.id]={score:o,time:r,chain:s,skater:this.player.active},e.gates.length))try{this.player.storage?.setItem(this.key,JSON.stringify(this.trail))}catch{}return n&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:n,personal:h,why:n?e.ending:ss[-a[D.outcome]-1],elapsed:r,score:o,chain:s,rep:this.player.rep-u}}describe(){let e=this.event,a=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,a[D.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+ra[e.goal]+" "+Math.floor(a[D.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-a[D.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(a[D.alert]*100)+"%"),t}draw(e,a,t){if(!this.event)return;let n=this.state,r=this.event,o=this.guide;if(o&&this.gate){let l=this.gate;Math.hypot(l[0]-a[c.x],l[2]-a[c.z])<12&&Math.abs(l[1]-a[c.y])<3.5&&(this.approachStep=o.via.length);for(let u=this.approachStep;u<o.via.length;u++){let[b,p,m]=this.approach(u);Math.hypot(b-a[c.x],m-a[c.z])<6.4&&Math.abs(a[c.y]-p)<6&&(this.approachStep=u+1)}let h=this.approach();if(h){let[u,b,p]=h,m=this.approach(this.approachStep+1)??l,f=Math.atan2(u-m[0],p-m[2]);for(let g of[-1,1]){let d=g*.43;e.part(0,u+Math.cos(f)*d,b+.53+.13*Math.sin(t*3),p-Math.sin(f)*d,1.36,.23,.36,3866603,12,f-g*.79)}e.part(7,u,b+.095,p,3,.46,3,3866603,12)}}for(let l=n[D.reached];l<Math.min(r.gates.length,n[D.reached]+3);l++){let[h,u,b]=r.gates[l],p=l===n[D.reached],m=u===-1?r.zone===6&&b<-475&&b>-675?16:0:u,f=p?16772096:2157311,g=Math.atan2(a[c.x]-h,a[c.z]-b),d=p?1.5:.79,v=m+2.1+Math.sin(t*4+l)*.21;if(e.part(21,h,v,b,d,d,.39,f,12,g,0,t*.88),e.part(7,h,m+.115,b,p?5.2:3.2,.52,p?5.2:3.2,f,12),p){for(let y of[-1,1])e.part(5,h+Math.cos(g)*y*2.77,m+1.87,b-Math.sin(g)*y*2.77,.09,3.78,.09,f,12);e.part(7,h,v,b,3.15,2.1,3.15,f,12,g,Math.PI/2)}}if(r.kind===7){let l=n[D.drone_x],h=n[D.drone_z],u=a[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,u,h,1.57,.73,.97,3418183),e.part(4,l,u,h,1.22,.24,1.22,16716604,12);for(let b of[-1,1])e.part(7,l+b,u+.16,h,1.08,1.37,1.08,16721994,12,0,.09)}let s=Math.floor(n[D.elapsed]*10)*5;if(s+4<this.ghost.length){let l=this.ghost[s]/50,h=this.ghost[s+1]/50,u=this.ghost[s+2]/50;if(Math.hypot(l-a[c.x],u-a[c.z])>1.13){e.part(2,l,h+1.67,u,.39,.44,.42,7732991,12),e.part(12,l,h+1.17,u,.49,.67,.334,2537727,12,-this.ghost[s+3]/100);for(let b of[-1,1])e.part(14,l+b*.125,h+.47,u,.162,.84,.19,6945535,12);e.part(21,l,h+2.35,u,.45,.45,.32,16777215,12)}}}};var $i=class{constructor(e,a){this.city=e;this.run=a}city;run;tiles=new Map;tile(e){let a=e.data.index,t=$[a];if(this.tiles.has(a))return this.tiles.get(a);let n=document.createElement("canvas");n.width=n.height=864;let r=n.getContext("2d");r.scale(3,3),r.translate(144-t.x,144-t.z),r.fillStyle="#373655",r.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let s of[0,1,2])for(let l=0;l<o.length;l+=8){let[h,u,b,p,m,f,g]=o.subarray(l,l+7);if(h>6||h===0||m*g>42800&&h!==3)continue;let d=h===3;if(s===(d?2:h===1?0:1))if(r.beginPath(),d)r.strokeStyle="#f4b724",r.lineWidth=.88,r.moveTo(u,p),r.lineTo(m,g),r.stroke();else if(h===1){if(b+f/2<.02)continue;r.fillStyle=f<1?"#494b71":f<4?"#807c9f":"#141431",r.fillRect(u-m/2,p-g/2,m,g),r.lineWidth=.37,r.strokeStyle="#8886ad",r.strokeRect(u-m/2,p-g/2,m,g)}else r.fillStyle=h===5?"#fff179":h===2?"#c070a0":"#687da7",r.fillRect(u-m/2,p-g/2,m,g)}return r.strokeStyle=t.color,r.lineWidth=.65,r.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(a,n),n}draw(e,a,t,n,r=-1,o){let s=e.getContext("2d"),l=e.width/2,h=r<0,u=h?a[c.x]:$[r].x,b=h?a[c.z]:$[r].z;s.save(),s.fillStyle="#0b5383",s.fillRect(0,0,e.width,e.height),s.translate(l,l),s.rotate(-n),s.scale(l/t,l/t),s.translate(-u,-b);let p=t/80,m=this.run.player,f=this.run.event;for(let g of this.city.zones.values()){let d=$[g.data.index];Math.abs(d.x-u)>144+t*1.5||Math.abs(d.z-b)>144+t*1.5||s.drawImage(this.tile(g),d.x-144,d.z-144,288,288)}for(let g of this.city.zones.values())for(let d of g.spots){if(Math.abs(u-d.x)>t*1.5||Math.abs(b-d.z)>t*1.5)continue;let v=d.zone*18+d.id;if(d.type===10){let y=m.data.murals[d.zone*3+d.id];s.save(),s.translate(d.x,d.z),s.rotate(.7854),s.lineWidth=p*1.1,s.strokeStyle="#0e1329",s.fillStyle=y?"#61ff82":"#16f8ed",s.fillRect(-p*4,-p*4,p*8,p*8),s.strokeRect(-p*4,-p*4,p*8,p*8),y||(s.fillStyle="#0e1329",s.fillRect(-1.81*p,-1.81*p,3.62*p,3.62*p)),s.restore()}else(f?.goal===11?this.run.newChips.has(v):m.data.chips.includes(v))||(s.fillStyle=d.type===12?"#fc62ca":"#fbfcfe",s.beginPath(),s.arc(d.x,d.z,p*(d.type===12?2.38:1.77),0,Math.PI*2),s.fill())}if(f){let g=this.run.state[D.reached];s.beginPath(),s.moveTo(a[c.x],a[c.z]);let d=this.run.guide;if(d){for(let y=this.run.approachStep;y<d.via.length;y++){let[k,,A]=this.run.approach(y);s.lineTo(k,A)}s.strokeStyle="#57ffe5",s.lineWidth=p*1.6,s.setLineDash([p*3,p*2]),s.stroke(),s.setLineDash([]);let v=this.run.approach(d.via.length-1);s.beginPath(),s.moveTo(v&&this.run.approach()?v[0]:a[c.x],v&&this.run.approach()?v[2]:a[c.z])}for(let v=g;v<f.gates.length;v++)s.lineTo(f.gates[v][0],f.gates[v][2]);s.strokeStyle="#ffef54",s.lineWidth=p*1.45,s.setLineDash([p*3,p*2]),s.stroke(),s.setLineDash([]);for(let v=g;v<f.gates.length;v++){let y=f.gates[v];s.beginPath(),s.arc(y[0],y[2],p*(v===g?5:2.4),0,Math.PI*2),s.fillStyle=v===g?"#ffeb00":"#38ccff",s.fill()}f.kind===7&&(s.fillStyle="#ff252e",s.beginPath(),s.arc(this.run.state[D.drone_x],this.run.state[D.drone_z],4*p,0,Math.PI*2),s.fill())}else o&&(s.beginPath(),s.arc(o[0],o[2],4.7*p,0,Math.PI*2),s.fillStyle="#ffea04",s.fill());s.translate(a[c.x],a[c.z]),s.rotate(a[c.yaw]),s.scale(p,p),s.beginPath(),s.moveTo(0,-11),s.lineTo(7,7),s.lineTo(0,4),s.lineTo(-7,7),s.closePath(),s.lineJoin="round",s.strokeStyle="#111127",s.lineWidth=3,s.stroke(),s.fillStyle="#ffeb00",s.fill(),s.restore()}};function Xe(i,e,a=1){let t=i.createGain();return t.gain.value=a,t.connect(e),t}var Di=class{constructor(e,a){this.player=e;this.index=this.zone=a}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let a=this.ctx=new AudioContext({latencyHint:"interactive"}),t=a.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(a.destination),this.effects=Xe(a,t,0),this.music=Xe(a,t,0);let n=Xe(a,this.music,.84),r=a.createBiquadFilter();r.type="highpass",r.frequency.value=740;let o=a.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=Xe(a,this.music,0),this.ambience=Xe(a,this.music,0);let s=a.createDelay(.5);s.delayTime.value=.18;let l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=790,n.connect(r).connect(o).connect(this.lift),n.connect(s).connect(l).connect(this.ambience),this.analyze=a.createAnalyser(),this.analyze.fftSize=128,n.connect(this.analyze),this.decks=[0,1].map(()=>{let f=new Audio;f.preload="none",f.setAttribute("playsinline","");let g=Xe(a,n,0);return a.createMediaElementSource(f).connect(g),f.onended=()=>{f===this.decks[this.side].media&&this.next(1,!1)},{media:f,volume:g}});let h=this.noise=a.createBuffer(1,2*a.sampleRate,a.sampleRate),u=h.getChannelData(0),b=317;for(let f=0;f<u.length;f++)b=Math.imul(b,1664525)+1013904223>>>0,u[f]=(b/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*f/a.sampleRate));let p=a.createBufferSource();p.buffer=h,p.loop=!0;let m=this.rumble=a.createBiquadFilter();m.type="bandpass",m.Q.value=1.8,this.wheels=Xe(a,this.effects,0),p.connect(m).connect(this.wheels),p.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let a=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:a.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:a.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,a,t=!1){!t&&e===this.zone&&a===this.task||(this.zone=e,this.task=a,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(a?7:this.player.lights[e]===7?14:0))))}next(e,a=!0){a&&(this.manual=!0),this.tune(a||this.manual?(this.index+xe.length+e)%xe.length:(this.index+7)%xe.length)}tune(e,a=!1){if(e===this.index&&!a&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let n=this.decks[this.side];this.side=1-this.side;let r=this.decks[this.side],o=xe[e];r.media.src=ke("../radio/"+o.file+".mp3"),r.volume.gain.cancelScheduledValues(t.currentTime),r.volume.gain.setValueAtTime(0,t.currentTime);let s=this.side,l=++this.session;r.media.play().then(()=>{if(this.stopped||l!==this.session)return;let h=t.currentTime,u=a?.36:1.35;r.volume.gain.linearRampToValueAtTime(1,h+u),n.volume.gain.cancelScheduledValues(h),n.volume.gain.setValueAtTime(n.volume.gain.value,h),n.volume.gain.linearRampToValueAtTime(0,h+u),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&n.media.pause()},(u+.12)*1e3)}).catch(h=>{this.stopped||l!==this.session||s!==this.side||h.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,a,t,n=!1,r=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let s=Xe(o,this.effects,0),l=o.currentTime;if(s.gain.linearRampToValueAtTime(.001,l),s.gain.linearRampToValueAtTime(a,l+.007),s.gain.exponentialRampToValueAtTime(1e-4,l+t),n){let h=o.createOscillator();h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(e*r,l+t),h.connect(s),h.start(l),h.stop(l+t+.01)}else{let h=o.createBufferSource();h.buffer=this.noise;let u=o.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.value=e,u.frequency.exponentialRampToValueAtTime(e*r,l+t),h.connect(u).connect(s),h.start(l,Math.random()),h.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,a,t,n){let r=this.ctx;if(!r||this.fault||this.stopped||r.state!=="running")return;let o=r.currentTime,s=e[c.mode],l=te(e[c.speed]/26,0,1),h=s!==1&&s!==6;this.wheels.gain.setTargetAtTime(h?l*(s===2?.25:s===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(s===2?2630:s===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(n*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let u=this.decks[this.side].media;this.decks[1-this.side].media!==u&&u.duration-u.currentTime<1.68&&!u.paused&&this.next(1,!1),this.tempo+=a,h&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var Bi=class{constructor(e,a,t){this.hud=e;this.chase=a;let n=this.panel;n.id="photo",n.hidden=!0,n.setAttribute("aria-label","Photo mode"),e.host.append(n);let r=e.input.canvas;r.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.pointer=o.pointerId,this.lastX=o.clientX,this.lastY=o.clientY,r.setPointerCapture(o.pointerId),r.focus()}},{signal:t}),r.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),r.addEventListener("pointermove",o=>{if(!this.active||o.pointerId!==this.pointer)return;let s=(o.clientX-this.lastX)/r.clientWidth,l=(o.clientY-this.lastY)/r.clientHeight;this.lastX=o.clientX,this.lastY=o.clientY,o.buttons&2||o.shiftKey?(this.pan=te(this.pan-s*this.range*1.4,-12,12),this.lift=te(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=s*5.1,this.pitch=te(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),r.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=te(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),n.oninput=o=>{let s=o.target;if(s.dataset.param&&(Object.assign(this,{[s.dataset.param]:+s.value}),this.sync()),s.name==="weather"&&(this.weather=+s.value,this.dirty=!0),s.name==="subject"&&(this.subject=s.checked,this.dirty=!0),s.dataset.effect!==void 0){let l=1<<Number(s.dataset.effect);this.flags=s.checked?this.flags|l:this.flags&~l,this.dirty=!0}},n.onclick=o=>{let s=o.target.closest("button")?.dataset.photo;s==="close"&&this.exit(),s==="capture"&&this.capture(),s==="reset"&&this.open(),s==="grid"&&n.classList.toggle("thirds"),s==="hide"&&this.toggle(),s==="lens"&&n.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,a=this.hud,t=a.hints.run.player;a.radio.pause(!0),a.input.clear(),a.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=te(this.chase.arm,.9,14),this.yaw=this.chase.yaw,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let n=(r,o,s,l,h)=>`<label>${r} <input aria-label="${r}" type="range" data-param="${o}" min="${s}" max="${l}" step="${h}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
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
    ${St.map((r,o)=>`<label>${r}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),a.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let a=e.dataset.param,t=this[a];e.value=String(t),e.nextElementSibling.textContent=a==="fov"?t+"\xB0":a==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=oe(11,"Orbit")+oe(6,"Out")+oe(7,"In")+oe(2,"Save")+oe(3,"Hide")+oe(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Tap to restore hidden controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(W(e.edge,1)||W(e.edge,9)){this.exit();return}W(e.edge,2)&&this.capture(),W(e.edge,3)&&this.toggle(),W(e.edge,8)&&this.open(),W(e.edge,5)&&this.panel.classList.toggle("with-lens"),W(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||$t(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=te(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=te(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=te(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=te(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,a,t,n){let r=e.rider,o=Math.cos(this.yaw),s=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),h=r[c.x]-s*l+o*this.pan,u=r[c.z]+o*l+s*this.pan,b=r[c.y]+this.lift+this.range*Math.sin(this.pitch),p=e.frame(h,b,u,this.yaw,this.pitch,a,this.fov*Math.PI/180,Math.max(27,this.range*2));return p[40]=[t,0,.6,.48,1][this.weather],p[41]=[n,0,0,1,0][this.weather],p[42]=p[43]=0,p}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,a=t=>{let n=this.panel.querySelector("[role=status]");n&&(n.textContent=t)};a("Printing\u2026"),e.toBlob(t=>{if(!t){a("Could not save this frame.");return}let n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download="prism-bay-"+Date.now()+".png",r.click(),a("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(n),6e3)},"image/png")}};function ja(){let i=(a,t,n)=>`<i data-pad="${a}" style="left:${t/3.8}%;top:${n/2.1}%">${ne(a)}</i>`,e=a=>{let t=Ye[a];return`<span>${ne(t.pad)} ${a}</span>`};return`<div class="diagram">
  <div>${e("manual")}${e("slide")}<span>${ne(10)} Skate</span><span>${ne(8)} Map</span></div>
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
  <div>${e("boost")}${e("special")}<span>${ne(11)} Look</span><span>${ne(9)} Menu</span></div>
 </div><div class="face-guide">${e("jump")}${e("spin")}${e("grab")}${e("flip")}</div>`}function Wa(i,e){for(let a of i.querySelectorAll("[data-pad]")){let t=+a.dataset.pad;if((e.edge|e.released)&1<<t&&a.classList.toggle("down",W(e.bits,t)),t===10||t===11){let[n,r]=t===10?[e.x,e.y]:[e.rx,e.ry],o=n*32+"% "+r*32+"%";a.style.translate!==o&&(a.style.translate=o)}}}var bt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore"],Za=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Ee=i=>Math.floor(i).toLocaleString("en-US");var ns={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},we=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ns[i]}"/></svg>`,st=i=>ke("../art/skater-"+i+".webp"),Va=(i,e)=>i.style.transform="scaleX("+te(e,0,1)+")";function ce(i,e){i.textContent!==e&&(i.textContent=e)}var os=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function ls(){return os.map(i=>{let e=Ye[i],a=i==="boost"?we("bolt"):i==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${i}" aria-label="${e.title}">${a}<span>${e.touch}</span></button>`}).join("")}var cs=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],Ui=class{constructor(e,a,t,n,r){this.host=e;this.input=a;this.radio=t;this.hints=n;this.atlas=r;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${cs.map(([o,s,l])=>`<button title="${s}" aria-label="${s}" id="btn-${o}" data-cmd="${l}">${we(o)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><i id="job-command" aria-hidden="true">${ne(13)}</i></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b><i id="map-command" aria-hidden="true">${ne(8)}</i>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick" aria-label="Push up to skate, pull back to brake and move sideways to steer"><b></b><i>Auto</i></div>
    <div class="touch-actions">${ls()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let s=o.target.closest("[data-cmd]")?.dataset.cmd;s&&(a.unlock(),a.command(s))},this.el.querySelectorAll("[data-touch]").forEach(o=>a.touchButton(o,o.dataset.touch)),a.joystick(this.fields.stick),t.song=o=>this.record(o),n.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,a=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||a.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?ne(9):we("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",a.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,a.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,a.touchOpacity/100)))),this.fields.avatar.src=st(e.active),this.host.classList.toggle("contrast",a.contrast),this.host.classList.toggle("reduce",a.reduced),this.fields["btn-sound"].innerHTML=we(this.radio.muted?"mute":"sound")}record(e){let a=this.fields["on-air"];a.hidden=!1,this.musicTimer=3.72,a.querySelector("img").src=ke("../art/"+xe[e].art),a.querySelector("strong").textContent=xe[e].title}notice(e,a=3){ce(this.fields.notice,e),this.timer=a,this.fields.notice.hidden=!1}pop(e,a=!1){let t=this.fields.combo;t.hidden=!1,t.className=a?"lost":"",ce(t,e),this.hitTimer=1.05,t.getAnimations().forEach(n=>{n.currentTime=0,n.play()})}onZone(e,a=!1){ce(this.fields.district,$[e].name),this.zone=e,a||this.notice("Now skating  /  "+$[e].name,2.45)}guide(e){let a=this.hints.run,t=a.event,n=this.touch?"touch":this.input.device,r=o=>ui(o,n);return this.touch?a.player.settings.hints?a.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&a.guide&&a.approach()&&e[c.speed]<2?a.guide.note:!t&&!this.hints.tracing&&this.hints.near<0&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":"":"":this.hints.near>=0?r("remix")+" Remix wall "+Oe(this.hints.near+1):this.hints.tracing?r("gate")+" Drop gate   \u2022   "+(n==="xbox"?r("pause")+" Routes":"<kbd>U</kbd> Edit route"):a.player.settings.hints?e[c.mode]===6?r("jump")+" Pull up":a.pending?(n==="xbox"?pi(n)+" \u2191":"<kbd>W</kbd>")+" Push off to start the clock":a.guide&&a.approach()&&(e[c.speed]<2||a.state[D.elapsed]-a.state[D.last_touch]<6)?a.guide.note:t?.kind===8?r("jump")+" Jump on the pulse":t?.goal===3?r("manual")+" Hold for manual    "+(n==="xbox"?pi(n):"<kbd>A</kbd> <kbd>D</kbd>")+" Balance":t?.goal===7?"Build Flow, then hold "+r("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+r("grind")+" for assist":t?.goal===5?r("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?r("jump")+" Jump off   "+r("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?pi(n)+" Skate   "+r("jump")+" Jump   "+(n==="xbox"?r("grab")+" Grab   "+r("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?r("jump")+" Jump twice   "+r("grab")+" Grab   "+r("spin")+" Spin":this.hintTime<18?r("flip")+" Flip   "+r("special")+" Special   "+r("boost")+" Boost":this.hintTime<26?r("map")+" Map   "+r("reset")+" Reset   "+r("pause")+" Menu":"":""}draw(e,a,t,n,r,o){if(this.el.hidden=this.hide,this.hide)return;let s=this.fields,l=this.hints,h=l.run,u=this.radio,b=h.player,p=h.event,m=e[c.high_flow]>0,f=h.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,s["on-air"].hidden=this.musicTimer<=0||this.touch||!!p,s.stick.classList.toggle("cruising",this.input.cruising),s["job-command"].hidden=!!p||l.tracing,s["touch-e"].hidden=l.near<0,s["touch-p"].hidden=!l.tracing,s.notice.hidden=this.timer<=0,s.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(bt[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+Ee(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],Va(s.tank,e[c.flow]*.01),ce(s.drive,m?"On fire":"Flow"),s.tank.classList.toggle("full",m),ce(s.percent,Math.floor(e[c.flow])+"%"),ce(s.score,Ee(e[c.bank])),ce(s.speed,String(Math.round(e[c.speed]*3.6))),ce(s.style,e[c.boosted]?"Boost":Za[e[c.mode]]),s.chain.hidden=e[c.combo]<=0,s.chain.hidden||(ce(s.pot,Ee(e[c.combo])),ce(s.multi,"\xD7"+e[c.multiplier].toFixed(2)),ce(s.move,bt[e[c.last]]+"  +"+Ee(e[c.award])),Va(s.timer,e[c.expiry]/(2.25*e[c.tolerance]))),s.balance.hidden=![2,4].includes(e[c.mode])||b.settings.autoBalance,s.balance.hidden||(s.balance.querySelector("i").style.left=te(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(s.radar,e,55,a[36],-1,l.pin),s.compass.style.transform="rotate("+-a[36]+"rad) translateY(-415%) rotate("+a[36]+"rad)",this.mapWait=.08);let g=pe[b.stage];if(p?(ce(s.task,Ai(f[D.limit]-f[D.elapsed])+(h.pending?"  /  Ready":"")),ce(s.mission,p.title),ce(s["job-info"],h.describe()),s.job.classList.toggle("urgent",f[D.limit]-f[D.elapsed]<10)):(ce(s.task,l.tracing?"Recording":g?"Story  "+Oe(b.stage+1)+" / 52":"Afterparty"),ce(s.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):g?.title||"Free roam"),ce(s["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),s.job.classList.remove("urgent")),s.pulse.hidden=p?.kind!==8,!s.pulse.hidden){let k=f[D.elapsed]*f[D.rhythm]/60%1;s.pulse.querySelector("span").style.transform="scale("+(2.1-k*1.1)+")",s.pulse.classList.toggle("lit",k>.78||k<.22)}let d=h.approach(),v=d||l.target;if(s.arrow.classList.toggle("via",!!d),s.arrow.hidden=!v,v){let[k,A,L]=v,S=aa(Math.atan2(k-e[c.x],e[c.z]-L)-a[36]),N=Math.hypot(k-e[c.x],L-e[c.z]),H=A===-1?L<-475&&L>-675&&k>-110&&k<110?16:0:A,B=Aa(a,k,H+3.55,L),x=B.w>0&&B.x>.17&&B.x<.81&&B.y>.14&&B.y<.79;s.arrow.style.left=(x?B.x:te(.5+S*.31,.12,.88))*100+"%",s.arrow.style.top=(x?Math.max(.13,B.y-.045):.29)*100+"%",s.arrow.querySelector("b").style.transform="rotate("+(x?Math.PI:S)+"rad)",ce(s.arrow.querySelector("span"),(d?"Via  ":"")+Math.round(N)+" m"+(A>=0&&A>e[c.y]+3?" \u2191":""))}let y=this.guide(e);y!==this.state&&(s.hint.innerHTML=y,this.state=y),s.hint.hidden=!y,s.stats.hidden=!this.profile,this.profile&&ce(s.stats,`${r}  /  ${n} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${h.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]}`)}};var qa=()=>new URL("../",import.meta.url).href,j=(i,e,a="")=>`<button class="${a}" data-act="${i}">${e}</button>`;function Ke(i,e,a,t){return`<label class="pref">${i}<select data-select="${t}" aria-label="${i}">${e.map((n,r)=>`<option value="${r}" ${a===r?"selected":""}>${me(n)}</option>`).join("")}</select></label>`}function $e(i,e){return`<div class="head-row"><h2>${i}</h2><p>${e}</p></div>`}function Qa(i,e,a){let t=e.data,n=be[i.speaker],r=t.records[i.id],o=!!a,s=a?.win,l=i.index<0,h=i.index===51&&s,u=i.seconds*([1.55,1,.8][e.settings.difficulty]||1),b=Ii(i.zone,i.gates[0]?.[4])?.note??(i.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":bi[i.kind]),p=o?s?h?"Festival live!":a.personal?"Personal best":"Delivered":"Try another line":l?"Local event":i.chapter===7?"Finale":"Chapter "+(i.chapter+1)+" / "+mt[i.chapter][0];return`<article class="conversation" style="--d:${$[i.zone].color}">
  <div class="caller"><img src="${st(i.speaker)}" alt=""><b>${n.name}</b></div>
  <div class="call">
   <span class="eyebrow">${p}</span>
   <h2>${me(i.title)}</h2>
   <p class="talk">${s?me(i.ending):o?me(a.why)+". "+me(b):me(i.line)}</p>
   ${o?`<div class="results">${[["Time",gt(a.elapsed)],["Score",Ee(a.score)],["Chain",String(a.chain)],["Rep","+"+a.rep]].map(([m,f])=>`<div>${m}<strong>${f}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${$[i.zone].name}  /  ${Ct[i.kind]}  /  ${Ai(u)}</b>
   <strong>${_t(i)}</strong>${i.line===b?"":"<p>"+b+"</p>"}</div>`}
   ${r?`<p class="pb">Best  \u2022  ${gt(r.time)}   /   ${Ee(r.score)} pts   /   ${be[r.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&s&&!l&&pe[e.stage]?j("next","Next call \u2192","main-action"):""}
   ${j("start",o?"Retry":"Start ride \u2197",!s||l?"main-action":"soft")}
   ${r&&i.gates.length&&i.kind!==5?j("ghost","Race ghost"):""}
   ${j("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function Ya(){let i=(n,r,o,s)=>{let l=Ye[n];return[r??l.title,o??l.label,ne(l.pad),s??l.touch]},a=[["Push / brake","W / S",ne(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance","A / D",ne(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",ne(11),"Swipe"],i("jump","Jump twice / kick off","Space"),i("boost","Boost with Flow"),i("slide","Drift / slide"),i("manual","Manual"),i("grind","Grind assist"),i("grab",void 0,"J / Z"),i("spin",void 0,"K / X"),i("flip",void 0,"L / C"),i("special",void 0,"I / V"),i("reset","Retry / respawn","R","\u21BB"),i("remix","Paint / studio"),i("map"),i("story","Story call"),i("gate","Drop a gate"),["Change track","[ / ]",ne(14)+ne(15),"Settings"],i("pause")].map(n=>`<tr>${n.map(r=>"<td>"+r+"</td>").join("")}</tr>`).join(""),t=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return $e("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${a}</tbody></table>
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${ja()}
 <p>Click the left stick for extra rail assist and the right stick to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${t.map((n,r)=>`<tr><td>${n}</td>${[1,9,17,25].map(o=>"<td>"+bt[o+r]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((n,r)=>`<tr><td>${n}</td>${[0,1,2,3].map(o=>"<td>"+bt[43+r*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function Xa(i){let e=i.data,a=Re.reduce((o,[s])=>o+at(s).filter((l,h)=>rt(s,h)<=i.rep).length,0),t=[["Story calls",i.stage+" / 52"],["Side events",Ne.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",i.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",a+" / "+Oa],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Ee(e.best)],["Points banked",Ee(e.total)]],n=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",i.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",i.lights.every(o=>o===7),"Light every wall"],["Selector",i.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],r=Object.keys(e.records).reverse().map(o=>{let s=e.records[o],l=pe.find(h=>h.id===o)||Ne.find(h=>h.id===o);return`<tr><td>${l?me(l.title):"Custom line"}</td><td>${be[s.skater]?.nick||"Local"}</td><td>${gt(s.time)}</td><td>${Ee(s.score)}</td></tr>`}).join("");return $e("Your record",i.rep+" rep   /   "+(i.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,s])=>`<div><span>${o}</span><b>${s}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${n.map(([o,s,l])=>`<div class="${s?"won":""}"><b>${s?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${r?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${r}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function Ka(i,e,a){let t=i.settings,n=(l,h,u,b,p=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${u}" max="${b}" step="${p}" value="${t[h]}" data-set="${h}"><b>${t[h]}</b></span></label>`,r=(l,h)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[h]?"checked":""} data-set="${h}"></label>`,o=(l,h,u)=>Ke(l,u,Number(t[h]),"set-"+h),s=xe[e.index];return $e("Settings",a+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${o("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${o("Rail assist","assist",["Manual only","Standard","Wide"])}
 ${r("Automatic balance","autoBalance")}
 ${r("Control hints","hints")}
 ${r("Touch controls","touch")}
 ${r("Touch auto-push","autoPush")}
 ${r("Right-hand joystick","stickRight")}
 ${n("Touch size (%)","touchScale",85,115,5)}
 ${n("Touch opacity (%)","touchOpacity",35,100,5)}
 ${n("Steering response","steering",.4,1.6,.05)}
 ${n("Camera sensitivity","sensitivity",.3,2.5,.1)}
 ${n("Stick dead zone (%)","deadzone",4,38)}
 ${r("Controller vibration","vibration")}
 ${r("Invert camera tilt","invert")}
 <h3>Display</h3>
 ${o("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${Ke("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${j("reload","Save & reload")}</div>
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${n("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${n("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${St.map((l,h)=>`<label class="pref">${l}<input type="checkbox" data-fx="${h}" ${t.effects&1<<h?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${r("Reduce motion","reduced")}
 ${r("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${ke("../art/"+s.art)}" alt=""><div><b>${s.title}</b><p>${s.genre}</p>
 <div class="row">${j("previous",we("back"))}${j("mute",we(e.muted?"mute":"sound"))}${j("skip",we("next"))}${j("auto","Auto DJ")}</div></div></div>
 ${n("Music","volume",0,100)}${n("Sound effects","fx",0,100)}
 ${Ke("Track",xe.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${j("fullscreen","Fullscreen")}${j("profiler","Telemetry")}${j("backup","Export save")}${j("defaults","Defaults")}</div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p></div>
 </div>`}function Ja(i,e){let a=i.hints.run,t=a.player,n=a.event,r=t.stage,o=pe[r],s=n||o||Ne[e*15],l=$[e];return $e("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${st(t.active)}" alt=""><b>${be[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${n?"In progress":o?"Next story call   /   "+Oe(r+1):"Afterparty  /  Local event"}</span>
  <h2>${me(s.title)}</h2><p>${$[s.zone].name}   \u2022   ${_t(s)}</p>
  <div class="row">${j("resume","Resume \u2197","main-action")}${n?j("restart","Retry")+j("quit","Leave event"):j(o?"next":"local","View call")}</div>
  <h3>${a.guide?"Suggested approach":"Locals say"}</h3><p>${a.guide?.note??l.guide}</p>
  <div class="row">${j("help","Controls")}${j("reset","Respawn")}${j("photo","Photo mode")}${j("fullscreen","Fullscreen")}<a class="btn" href="${qa()}">Exit to site \u2197</a></div>
  </div></div>`}function er(i,e){let a=$[e],t=i.hints.run.player,n=t.lights[e];return $e(a.name,a.local+"   /   "+a.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(r=>r<0?"<div></div>":`<button style="--d:${$[r].color}" data-act="zone-${r}" aria-pressed="${r===e}">${$[r].name}</button>`).join("")}</div>
  <p>${a.bio}</p><p class="map-progress">${t.data.chips.filter(r=>Math.floor(r/18)===e).length}/18 chips   \u2022   ${Ne.filter(r=>r.zone===e&&t.data.records[r.id]).length}/15 local events</p>
  <div class="row">${j("warp",i.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?j("pier","Breakwater \u2197"):""}${j("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${It[e].map((r,o)=>j("pin-"+o,(n&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(r[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function tr(i,e,a,t){let n=t?Ne.filter(r=>r.zone===e):pe.filter(r=>r.chapter===a);return $e("Dispatch",Oe(i.stage)+" / 52 story calls   \u2022   "+Ne.filter(r=>i.data.records[r.id]).length+" / 105 local events")+`<div class="row shelf">${j("story","Story",t?"":"on")}${j("side","Local events",t?"on":"")}
 ${t?Ke("District",$.map(r=>r.name),e,"events"):Ke("Chapter",[...mt.map(([r],o)=>o+1+"   "+r),"8   The festival"],a,"chapter")}</div>
 <div class="jobs">${n.map(r=>{let o=i.data.records[r.id];return`<button data-act="job-${r.id}" ${!t&&r.index>i.stage?"disabled":""}>
   <img src="${st(r.speaker)}" alt=""><span><small>${Ct[r.kind]}   /   ${$[r.zone].name}</small><strong>${me(r.title)}</strong></span>
   <span class="description">${_t(r)}</span><b>${o?"\u2605 "+gt(o.time):!t&&r.index>i.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function ir(i,e,a){let t=i.active,n=be[t],r=Re[e][0],o=i.data.outfits[t]?.[r],s=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${we("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,h)=>`<button data-act="focus-${h}" aria-pressed="${h===a}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${we("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${n.name}</h2><span>${n.role}   /   ${i.rep} rep</span></div>
   <p>\u201C${n.line}\u201D</p>
   <div class="faces">${be.map((l,h)=>`<button data-act="skater-${h}" aria-pressed="${t===h}" aria-label="${l.name}" title="${l.name}"><img src="${st(h)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${n.stats.map((l,h)=>`<div>${s[h]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${Ke("Customize",Re.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${at(r).map((l,h)=>{let u=la(r,h),b=rt(r,h);return`<button title="${l}${b>i.rep?" \u2022 "+b+" rep":""}" aria-label="${l}" data-act="wear-${h}" aria-pressed="${h===o}" ${b>i.rep?"disabled":""} style="${u?"background:"+Ut(u):""}">${u?"":l}${b>i.rep?"<span>"+b+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":at(r)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${j("resume","Skate \u2197","main-action")}${j("factory","Original fit")}${j("patch","My print")}</div>
  </div></div>`}function ar(i){let e=i.hints,a=e.run.player,t=e.tracing&&e.draft.length;return $e("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${ui("gate",i.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?j("resume","Keep marking \u2197","main-action")+j("remove","Undo gate")+j("cancel","Discard"):j("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${a.data.courses.length+1}"></label>
 ${Ke("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${j("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${j("import","Load route")}${j("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${a.data.courses.map((n,r)=>{let o=ki(n);return`<div class="saved-line"><strong>${me(n.name)}</strong><span>${Ct[n.kind]} \u2022 ${o.gates.length} gates \u2022 ${n.seconds}s</span><div class="row">${j("run-"+r,"Ride")}${j("code-"+r,"Share")}${j("delete-"+r,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var Gt=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],Hi=class{constructor(e,a){this.hud=e;this.host=a;this.box=e.dialog,this.player=e.hints.run.player,this.box.onclick=t=>{let n=t.target.closest("[data-act]");if(n){this.act(n.dataset.act,n);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let n=t.target;n.dataset.select&&this.select(n.dataset.select,+n.value)},this.box.oninput=t=>{let n=t.target;if(n.dataset.fx!==void 0){let o=1<<Number(n.dataset.fx),s=this.player.settings;s.effects=n.checked?s.effects|o:s.effects&~o,this.host.set()}let r=n.dataset.set;if(r){let o=n.type==="checkbox"?n.checked:+n.value;Object.assign(this.player.settings,{[r]:o}),n.nextElementSibling&&(n.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new Li;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let a=this.box.querySelector("#model")?.getBoundingClientRect();if(a&&a.width&&a.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),n=Math.max(0,t.top-a.top),r=a.height-Math.max(0,a.bottom-t.bottom);e.style.cssText=`top:${a.top}px;left:${a.left}px;width:${a.width}px;height:${a.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${n}px,100% ${n}px,96% ${Math.max(n,r)}px,0% ${Math.max(n,r)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,a=!1){if(this.busy)return;this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),a||(this.confirmation="");let t=this.box.querySelector(".menu-body"),n=t&&a?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.tab=e,this.mapPin=this.painting=void 0;let r=a&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,s="";switch(e){case"Ride":s=Ja(this.hud,this.playerZone);break;case"Map":s=er(this.hud,this.zone);break;case"Jobs":s=tr(o,this.zone,this.chapter,this.side);break;case"Crew":s=ir(o,this.slot,this.zoom);break;case"Studio":s=$e("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+$[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":s=ar(this.hud);break;case"Records":s=Xa(o);break;case"Settings":s=Ka(o,this.hud.radio,this.host.renderer());break;case"Help":s=Ya();break;case"Call":s=Qa(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${ke("../art/ac.webp")}">
   <nav aria-label="Game menu">${Gt.map(u=>`<button data-act="tab-${u}" aria-pressed="${u===e}">${u}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${we("close")}</button>
  </div><div class="menu-body" data-page="${e}">${s}</div><footer class="pad-guide"></footer></div>`;let l=u=>this.box.querySelector(u);if(l(".menu-body").scrollTop=r,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Crew"){let u=l("#model"),b,p=0,m=0;u.onpointerdown=f=>{b!==void 0||f.button!==0||(b=f.pointerId,u.setPointerCapture(b),p=f.clientX,m=f.clientY)},u.onpointermove=f=>{b===f.pointerId&&(this.angle-=(f.clientX-p)*Math.PI*1.8/u.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(f.clientY-m)*.006)),p=f.clientX,m=f.clientY)},u.onlostpointercapture=()=>{b=void 0},u.onkeydown=f=>{f.code.startsWith("Arrow")&&(f.preventDefault(),f.stopPropagation(),f.code==="ArrowLeft"&&(this.angle-=.17),f.code==="ArrowRight"&&(this.angle+=.17),f.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),f.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let u=this.markers.near,b=o.data.murals[u]||o.data.designs.at(-1)||Ei(this.playerZone);this.painting=Ha(l("#ink-panel"),b,o.data.designs,u,p=>{this.host.print(p,u),this.close()})}this.mode(this.hud.input.device),this.canvas();let h=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(a&&n>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let u=l(".menu-body").querySelectorAll("button,input,select,textarea")[n];u&&!u.matches(":disabled")&&u.focus({preventScroll:!0})}else this.hud.input.gamepad?Ft(l(".menu-body")):a||h?.focus({preventScroll:!0})}mode(e){if(this.box.dataset.device=e,!this.open)return;let a=this.box.querySelector("[data-pen-help]");a&&(a.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),n=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&n){let r=this.tab==="Studio"?oe(11,"Aim")+oe(7,"Draw")+oe(2,"Undo")+oe(3,"Save"):this.tab==="Crew"?oe(11,"Rotate")+oe(3,"Zoom"):this.tab==="Map"?oe(11,"Aim")+oe(2,"Pin"):oe(11,"Scroll");t.innerHTML=oe(4,"")+oe(5,"Tabs")+r+oe(0,"Select")+oe(1,"Back"),n.contains(document.activeElement)||Ft(n)}}navigate(e){if(this.busy||!this.open||this.board.navigate(e))return;if(W(e.edge,9)||W(e.edge,1)){this.tab==="Call"&&W(e.edge,1)?this.show("Jobs"):this.close();return}if(W(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(W(e.edge,4)||W(e.edge,5)){let n=W(e.edge,4)?-1:1,r=this.tab==="Call"?"Jobs":this.tab;this.show(Gt[(Gt.indexOf(r)+Gt.length+n)%Gt.length]);return}let a=this.box.querySelector(".menu-body");if(this.tab==="Help"&&Wa(a,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),W(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[n,r]=this.mapPin.move(e.rx,e.ry,e.dt);if(W(e.edge,2)){let o=$[this.zone];this.markers.setPin(o.x+(n-.5)*288,-1,o.z+(r-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else Fa(a,e.ry,e.dt);let t=document.activeElement;if(W(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}$t(a,e)}map(){let e=this.box.querySelector("canvas"),a=$[this.zone],t=this.zone,n=this.hud.atlas;this.mapPin=Si(e),e.onclick=r=>{let o=e.getBoundingClientRect();this.markers.setPin(a.x+((r.clientX-o.x)/o.width-.5)*288,-1,a.z+((r.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",n.city.load(t).then(()=>{e.isConnected&&(n.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,a){this.event=e,this.result=a,this.show("Call")}next(){let e=pe[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,a){let t=this.player.settings;if(e==="chapter"&&(this.chapter=a,this.show("Jobs")),e==="events"&&(this.zone=a,this.show("Jobs")),e==="slot"){this.slot=a;let n=Re[a][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(n)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(n)?2:["boots","wheels"].includes(n)?3:0,this.angle=["graphic","bag"].includes(n)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(a),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=a!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][a],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:a}),this.host.set())}async act(e,a){if(this.busy)return;let t=this.hud,n=this.markers,r=this.player,o=r.data,s=this.run,l=t.radio,[h,u]=e.split("-"),b=+u,p=m=>this.box.querySelector(m);if(h==="tab"){this.show(u);return}if(h==="job"){let m=Ca.find(f=>f.id===e.slice(4));m&&(m.index<0||m.index<=r.stage)&&this.call(m);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(h)){let m=o.courses[b],f=p("output"),g=p("textarea");if(h==="record"){n.tracing=!0,n.draft=[],s.event=void 0,n.add(s.k.rider),this.close();return}if(h==="run"){this.call(ki(m));return}if(h==="code"){g.value=Ti("line",m),g.select(),f.textContent="Share this code to send your route.";return}if(h==="copy"){if(!g.value){f.textContent="Choose Share on a saved line first.";return}g.select();try{await navigator.clipboard.writeText(g.value),f.textContent="Route code copied."}catch{f.textContent="Use Copy on the selected code."}return}if(h==="remove"&&n.draft.length>1&&n.draft.pop(),h==="cancel"&&(n.tracing=!1,n.draft=[]),h==="delete"){if(this.confirmation!==e){this.confirmation=e,a.textContent="Confirm removal";return}o.courses.splice(b,1),this.confirmation=""}if(h==="import"||h==="store"){if(o.courses.length>=16){f.textContent="Your book is full. Save a code, then remove one line.";return}let d;if(h==="import")try{d=zi("line",g.value)}catch{}else{if(n.draft.length<2){f.textContent="Drop one checkpoint after your starting point.";return}let y=k=>p(k).value;d={name:y("#route-name").trim(),points:n.draft,seconds:+y("#limit"),target:+y("#points"),kind:[0,1,2,5][+y("[data-select=kind]")]}}if(!wi(d)){f.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let v={name:d.name,points:d.points,seconds:d.seconds,target:d.target,kind:d.kind};o.courses.push(v),h==="store"&&(n.tracing=!1,n.draft=[])}r.save(),this.show("Routes",!0);return}switch(h){case"resume":this.close();break;case"reset":case"restart":this.host.go(s.event?.zone??this.playerZone,s.event,s.replay);break;case"quit":s.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,h==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=b,this.show("Map",!0);break;case"story":case"side":this.side=h==="side",this.show("Jobs");break;case"pin":n.pin=It[this.zone][b],this.close(),t.notice("Remix wall pinned  /  "+$[this.zone].name);break;case"focus":{this.zoom=b,this.elevation=b===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((m,f)=>m.setAttribute("aria-pressed",String(b===f)));break}case"left":case"right":this.angle+=h==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{h==="skater"&&(o.skater=b,this.angle=2.85);let m=o.outfits[r.active]??={};if(h==="factory"&&(o.outfits[r.active]={}),h==="patch"){if(!o.designs.length){this.show("Studio");return}m.graphic=15,this.angle=.21,this.zoom=2}if(h==="wear"){let f=Re[this.slot][0];if(rt(f,b)>r.rep)return;m[f]===b?delete m[f]:m[f]=b,(f==="graphic"||f==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!s.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(h==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,p("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let m=document.createElement("a");m.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),m.download="prism-bay-save.json",m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),2e3);break}case"defaults":o.settings={...Ht},this.host.set(),this.show("Settings",!0);break;case"reload":r.save(),location.reload();break}}command(e){if(this.busy)return;let a=this.hud,t=this.run,n=a.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){a.profile=!a.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.close();return}if(e.startsWith("Arrow")){sa(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&a.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":a.hide=!a.hide,a.el.hidden=a.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":n.toggle(),a.settings(),a.notice(n.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":n.next(e==="BracketLeft"?-1:1);break}}};var Gi=class{constructor(e,a,t){this.city=e;this.run=a;this.sparks=t;for(let n of a.player.data.chips)this.collected.add(n)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,a,t,n=5,r=0){this.pin=[e,a,t,n,r]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let a=this.draft[this.draft.length-1];if(a&&Math.hypot(a[0]-e[c.x],a[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,a,t){let n=this.run,r=n.player,o=!this.collected.has(a);if(n.k.e.ac_reward(n.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),n.event?.goal===11&&n.chip(a),!o)return;this.collected.add(a),r.data.chips.push(a);let s=r.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+r.secrets+" of 21"):(s<=1||s%5===0)&&this.notify("Vinyl chips  /  "+s+" of 126   +1 rep"),r.save()}sample(e,a,t,n,r){this.near=-1,this.venue=0;let o=a[c.x],s=a[c.y],l=a[c.z],h=this.run,u=h.player,b=h.event?.goal===11,p=$[r],m=Math.hypot(o-p.x-5,l-p.z-94);if(u.lights[r]&&(this.venue=Math.max(0,1-m/32)),this.pin&&!h.event){let[f,g,d,v,y]=this.pin;if(Math.hypot(o-f,l-d)<=v&&(g===-1||Math.abs(s-g)<3.5))this.notify(y?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let k=g===-1?0:g;e.part(7,f,k+.15,d,4.5,.3,4.5,16771840,12),e.part(21,f,k+2.1+Math.sin(t*3)*.17,d,1.22,1.22,.24,16771840,12,t)}}for(let f of this.city.active){let g=f.x-o,d=f.z-l,v=f.y-s;if(Math.abs(g)>99||Math.abs(d)>99)continue;let y=g*g+d*d;if(f.type===10){let B=f.zone*3+f.id;y<40&&Math.abs(v)<3.48&&(this.near=B);let x=u.data.murals[B],M=t*2.2+B;x&&((x.media===5||x.media===3)&&(e.part(21,f.x,f.y+2.72+.27*Math.sin(M),f.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(M)),e.part(7,f.x,f.y+1.8,f.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(M)*.29)),y<35&&n>0&&a[c.speed]>7&&a[c.risk_cd]===0&&(h.k.e.ac_reward(h.k.p,55,115),a[c.risk_cd]=2.5));continue}let k=f.zone*18+f.id;if(b?h.newChips.has(k):this.collected.has(k))continue;if(y<3.44&&Math.abs(v-.95)<1.98&&n>0){this.collect(f,k,a);continue}let A=f.y+Math.sin(t*2.6+f.id)*.115,L=Math.atan2(o-f.x,l-f.z)+Math.sin(t*2.5+f.id*.77)*.92,S=f.type===12?16729783:16771606;e.part(6,f.x,A,f.z,.81,.081,.81,1053481,0,L,Math.PI/2),e.part(7,f.x,A,f.z,.81,.82,.81,S,12,L,Math.PI/2);let N=f.z+.056*Math.cos(L),H=f.x+.056*Math.sin(L);e.part(21,H,A,N,.403,.403,.045,S,12,L,0,t*1.2),y<180&&e.part(7,f.x,f.y-.85,f.z,.84,.43,.84,S,5)}if(this.tracing)for(let[f,g,d]of this.draft)e.part(7,f,g+.15,d,4.2,.46,4.2,1834990,12)}};function ca(i,e,a,t,n,r){let o=i.rider,s,l=o.slice();o.set(Ae),o[c.yaw]=n.angle,o[c.age]=r;let h=i.figure();e.add(h),i.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let u=n.zoom,b=n.elevation,p=Math.max([3.42,.984,1.91,1.35][u],[1.72,.99,1.73,1.36][u]*t/a),m=0,f=[1.105,1.834,1.33,.384][u],g=0;if(u===1){for(let d=0;d<h.length;d+=20)if(h[d+15]===18){m=h[d+3],f=h[d+7]+.041,g=h[d+11];break}}return s=i.frame(m,f+Math.sin(b)*p,g+Math.cos(b)*p,0,b,a/t,.741,4),s[40]=s[41]=s[42]=0,s}async function hs(i,e){let[a,t,n]=await Promise.all([dt.load(),ii(),ci()]);if(e.aborted)return;let r;try{r=await ri(i,t,n)}catch{}let o=r||ni(i,t,n);if(e.aborted){o.dispose();return}let s=new ft,l=new vt;l.data=_i();let h=Qt(o,n),u=matchMedia("(prefers-reduced-motion: reduce)"),b=-1e3,p=0,m=!1,f=-1,g={angle:2.85,elevation:.045,zoom:0},d=!0;function v(A){if(e.aborted||!m||(p=requestAnimationFrame(v),!d&&(u.matches||A-b<(o.software?80:31)))||f<0)return;d=!1,b=A;let L=i.clientWidth,S=i.clientHeight;if(!L||!S)return;let N=Math.min(o.software?1:2,(o.software?576:1160)/Math.max(L,S)),H=Math.round(L*N),B=Math.round(S*N);(i.width!==H||i.height!==B)&&(i.width=H,i.height=B),s.clear();let x=u.matches?0:A*.001,M=ca(a,s,H,B,g,x);M[35]=x,M[44]=H,M[45]=B,M[46]=o.software?512:1536,M[47]=1,Yt(M,l.settings,o.software?1:3,!0),o.draw(M,s)}let y=new IntersectionObserver(A=>{m=A.at(-1).isIntersecting,cancelAnimationFrame(p),m&&(d=!0,p=requestAnimationFrame(v))}),k=new ResizeObserver(()=>{d=!0});return y.observe(i),k.observe(i),e.addEventListener("abort",()=>{cancelAnimationFrame(p),y.disconnect(),k.disconnect(),o.dispose()},{once:!0}),(A,L)=>{e.aborted||!be[A]||(A!==f&&(f=A,l.data.skater=A,l.apply(a.rider,a.outfit),h(a.outfit)),Object.assign(g,L),d=!0)}}var Ni=1/120;async function Dl(i){let e=i.querySelector("#stage"),a=i.querySelector("#ui"),t=i.querySelector("#loader"),n=(w,I)=>{t.hidden=!1,t.querySelector("output").textContent=I,t.querySelector("progress").value=w};n(8,"Threading the wheel frames\u2026");let r=new vt,o=new Kt,s=r.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(s.skater=Number(l[1]));let h=location.hash==="#breakwater",u=h?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??s.latestZone),b=12,p=async(w,I)=>{let J=await w;return n(b+=15,I),J},[m,f,,g]=await Promise.all([p(dt.load(),"Checking the bearings\u2026"),p(ii(),"Fitting the skates\u2026"),p(o.load(u),"Opening "+$[u].name+"\u2026"),p(ci(),"Hanging the signs\u2026")]),d=new ei(m),v=new ti,y=new Fi(m,r),k=new Di(r,u),A=new $i(o,y),L=new Gi(o,y,v),S=new ft,N=new vi,H=new AbortController,B=new hi,x=new Rt,M=new Rt,T=new mi(e,H.signal),F=new Ui(a,T,k,L,A),ee=(w,I)=>{g[w].getContext("2d").resetTransform(),Dt(g[w],I)};for(let[w,I]of Object.entries(s.murals))ee(+w+48,I);s.designs.length&&ee(47,s.designs.at(-1)),n(81,"Preparing lights and outlines\u2026");let ae;if(r.settings.renderer!=="webgl")try{ae=await ri(e,f,g,r.settings.renderer==="webgpu")}catch(w){console.warn("WebGPU setup failed. Retrying with WebGL 2.",w)}!ae&&r.settings.renderer==="webgpu"&&F.notice("WebGPU unavailable \u2022 using WebGL 2",5);let re=ae||ni(e,f,g),ge=Qt(re,g),P=re.software,z=0,E=u,_=0,Z=0,V=performance.now(),q=0,Me=0,Le=0,de=0,se=0,he=!1,je=0,Te=0,De=0,We=r.lights,Pe=[...yi(u),0],Je=0,yt=()=>{let w=m.rider;s.total+=Math.max(0,w[c.bank]-Te),Te=w[c.bank],s.best=Math.max(s.best,w[c.best]),s.far+=Math.max(0,w[c.distance]-De),De=w[c.distance]},xt=()=>{let w=r.settings;r.apply(m.rider,m.outfit),ge(m.outfit),T.invert=w.invert,T.sensitivity=w.sensitivity,T.reader.dead=te(w.deadzone*.01,.04,.38),T.turnRate=te(w.steering,.4,1.6),T.vibration=w.vibration&&!w.reduced,T.autoPush=w.autoPush,N.fov=w.fov,N.reduced=w.reduced,F.settings(),k.settings(),r.save()},nt=(w,I=0)=>{let J=m.rider;J[c.x]=w[0],J[c.y]=w[1],J[c.z]=w[2],J[c.yaw]=J[c.travel]=I,Pe=[w[0],w[1],w[2],I],B.ready=!1,N.first=!0,T.tilt=T.orbit=0,v.particles=[]},kt=(w,I,J=!1,ve=!1,ue=!1)=>{yt(),E=w,F.onZone(w,!0),Te=De=0,m.rider.set(Ae),y.event=void 0,I&&(y.start(I,J),L.tracing=!1,L.draft=[],L.pin=void 0),ue?nt([-296.5,0,101.8],-2.74):nt(I?.start??yi(w),I?.yaw),r.apply(m.rider,m.outfit),ge(m.outfit),r.visit(w),k.follow(w,!!I),o.key=1/0,Je=0,L.near=-1,ve||F.notice(I?I.title:$[w].name,2)},Nt=async(w,I,J=!1,ve=!1)=>{Y.busy=!0,T.clear(),o.zones.has(w)||n(57,"Catching the tram to "+$[w].name+"\u2026");try{if(await o.load(w),he)return;kt(w,I,J,!1,ve),Y.busy=!1,Y.close(),V=performance.now(),q=0}catch{Y.busy=!1,Y.close(),F.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},Ot=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await i.requestFullscreen({navigationUI:"hide"})}catch{F.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},et=(w,I)=>{if(s.designs=s.designs.filter(He=>He.name!==w.name).slice(-11),s.designs.push(w),ee(47,w),re.update(47,g[47]),I<0){F.notice("Saved to sketchbook   /   Equip in Crew"),r.save();return}let J=!s.murals[I];s.murals[I]=w,We=r.lights,ee(48+I,w),re.update(48+I,g[48+I]),J&&m.e.ac_reward(m.p,55,325);let ve=m.rider;v.burst(ve[c.x],ve[c.y]+1.32,ve[c.z],1769419,41,2.2),k.sparkle();let ue=We[E]===7;F.notice(ue?"Circuit live  /  The neighborhood is back":J?"Light rail and lift active  /  +3 rep":"Remix updated",4),ue&&!y.event&&k.follow(E,!1,!0),r.save()},X=new Bi(F,N,H.signal),Y=new Hi(F,{go:Nt,set:xt,fullscreen:Ot,print:et,photo:()=>X.open(),renderer:()=>re.name});kt(u,void 0,!1,!0,h),xt(),r.error&&F.notice(r.error,8),T.isMenu=()=>Y.open||Y.busy||X.active,T.command=w=>X.active?X.key(w):Y.command(w),T.tracing=()=>L.tracing,T.unlock=()=>k.unlock(!T.gamepad),k.blocked=()=>F.notice("Tap the street or press a key to enable sound",6);let Se=document.createElement("div");Se.className="device-notice",Se.hidden=!0,Se.setAttribute("role","status"),a.append(Se);let Be=0,jt=w=>{clearTimeout(Be),Se.textContent=w,Se.hidden=!1,Be=window.setTimeout(()=>{Se.hidden=!0},4200)};H.signal.addEventListener("abort",()=>{clearTimeout(Be),Se.remove()}),T.disconnected=()=>{!Y.open&&!X.active&&Y.show("Ride"),jt("Controller disconnected. Reconnect or use another input.")},T.deviceChange=w=>{w==="xbox"&&!Se.hidden&&jt("Controller connected"),F.settings(),Y.mode(w),X.controls()},T.navigate=w=>X.active?X.navigate(w):Y.navigate(w),o.fault=w=>F.notice(w);let Wt=()=>{!X.active&&!Y.open&&!Y.busy&&m.rider[c.distance]>1&&Y.show("Ride"),r.save(),T.clear()},Ce={signal:H.signal};window.addEventListener("pagehide",()=>r.save(),Ce),window.addEventListener("resize",()=>Y.canvas(),Ce),e.addEventListener("graphics-lost",()=>{r.settings.renderer="webgl",r.save(),location.reload()},Ce),e.addEventListener("webglcontextlost",w=>{w.preventDefault(),Wt(),n(80,"Restoring graphics\u2026")},Ce),e.addEventListener("webglcontextrestored",()=>location.reload(),Ce),document.addEventListener("visibilitychange",()=>{document.hidden?(Wt(),k.ctx?.suspend().catch(()=>{})):(k.ctx?.resume().catch(()=>{}),V=performance.now())},Ce);let Ue=P?1:3,Ze=0,R=0,O=V,U=0,G=w=>{if(he)return;Me=requestAnimationFrame(G);let I=r.settings;T.poll(te((w-O)/1e3,0,.096)),O=w;let J=[0,30,60,120][I.cap],ve=!0,ue=Math.max(0,Math.min(.125,(w-V)/1e3));if(X.active){if(q=0,V=w,U=0,x.reset(),!X.dirty||document.hidden)return}else if(Y.open||Y.busy||document.hidden){if(q=0,V=w,U=0,x.reset(),!Y.isCrew||document.hidden||!M.due(w,J===30?30:60))return;Y.canvas()}else if(ve=x.due(w,J),U+=ue,de+=Math.max(0,w-V),ve&&Le++,V=w,de>950&&(se=Math.round(Le*1e3/de),Le=de=0,!I.quality)){let ze=J||60;Ze=se<Math.min(42,ze*.78)?Ze+1:0,R=se>=Math.min(57,ze*.96)?R+1:0,Ze>=2&&Ue>1&&(Ue--,Ze=0),R>=10&&Ue<3&&(Ue++,R=0)}let He=X.active?Math.max(I.quality,P?2:3):I.quality||Ue,Oi=e.clientWidth||1,ji=e.clientHeight||1,ha=Y.isCrew&&!P?Math.min(2.3,1680/Math.max(Oi,ji)):Math.min([1,1,1,1.5,2][He],devicePixelRatio,[0,P?880:1040,1480,2272,3240][He]/Math.max(Oi,ji)),ot=Math.max(1,Math.round(Oi*ha)),lt=Math.max(1,Math.round(ji*ha));(e.width!==ot||e.height!==lt)&&(e.width=ot,e.height=lt),S.clear();let le,C=m.rider;if(X.active){let ze=[0,141,192,247,315][He];d.sample(o,S,z,We,ze),X.subject&&S.add(m.figure()),le=X.view(m,ot/lt,_,Z),d.backdrop.draw(S,le,550),o.draw(S,le,ze),X.subject&&v.update(0,S,m.rider,m.outfit[Q.trail],I.reduced)}else if(Y.isCrew)le=ca(m,S,ot,lt,Y,I.reduced?0:w*.001);else{z+=ue,s.minutes+=ue/60,q+=ue;let ze=o.stream(C[c.x],C[c.z]);ze!==E&&o.zones.has(ze)&&Jt(C[c.x],C[c.z])>=0&&(E=ze,r.visit(E),F.onZone(E),k.follow(E,!!y.event),s.seen.includes("district-"+ze)||(s.seen.push("district-"+ze),m.e.ac_reward(m.p,56,242)));let da=[0,141,192,247,315][He];d.sample(o,S,z,We,da),C.length||(C=m.rider);let rr=T.gas>0||T.pressed!==0||T.held!==0,Wi=Math.floor(q/Ni),sr=Wi?T.look/Wi:0;Wi&&(T.look=0);let nr=C[c.land_count],or=C[c.serial],lr=C[c.fail_count],cr=C[c.rail_count];for(;q>=Ni;){let Vt=Jt(C[c.x],C[c.z]);if(Vt>=0&&!o.zones.has(Vt)){q=0;break}if(C[c.grip]=1-Z*.15,B.capture(C),m.step(T.gas,T.turn,T.held,T.pressed,sr),y.event&&y.tick(We[y.event.zone],rr),T.consume(),q-=Ni,y.event&&y.state[D.outcome])break}Je+=ue,C[c.mode]===0&&C[c.y]>=-.4&&Jt(C[c.x],C[c.z])>=0&&Je>1.8&&(Pe=[C[c.x],C[c.y]+.1,C[c.z],C[c.yaw]],Je=0),C[c.y]<-5&&C[c.vy]<0&&(nt(Pe,Pe[3]),C[c.vy]=C[c.mode]=C[c.speed]=C[c.trick_left]=C[c.flip]=C[c.spin]=C[c.airtime]=C[c.combo]=C[c.chain]=0,C[c.blend]=C[c.recoil_x]=C[c.recoil_y]=C[c.recoil_z]=C[c.chain_wait]=C[c.buffer]=C[c.grade_x]=C[c.grade_z]=0,C[c.multiplier]=1,C[c.fail_count]++,F.notice("Back on dry land"));let hr=I.weather?+(I.weather===2):te(.25-.85*Math.cos(z*.012)+(E===1?.93:0),0,1),dr=I.weather?+(I.weather===3):te((Math.sin(z*.033-1)-.69)*3.42,0,1);_+=(hr-_)*Math.min(1,ue*1.45),Z+=(dr-Z)*Math.min(1,ue*.85),C[c.fail_count]!==lr?T.rumble(.61,149):C[c.rail_count]!==cr?T.rumble(.47,72):C[c.land_count]!==nr?T.rumble(.34,54):C[c.serial]!==or&&T.rumble(.21,42);let Zt=B.present(C,q/Ni);le=N.update(m,T,ue,ot/lt,Zt),le[40]=_,le[41]=Z,le[42]=I.reduced?0:Zt[c.thrust]+Math.max(0,C[c.speed]-18)*.036,le[43]=I.reduced?0:k.peak,ve&&(d.backdrop.draw(S,le,550),o.draw(S,le,da),S.add(m.figure(Zt))),C.length||(C=m.rider,le=m.camera),L.sample(S,C,z,ue,E),y.draw(S,C,z),C[c.y]<-1&&E===2&&C[c.y]>-1.35&&C[c.speed]>4&&!I.reduced&&v.burst(C[c.x],-.96,C[c.z],9958399,3,.56),ve&&v.update(U,S,Zt,m.outfit[Q.trail],I.reduced),k.update(C,ue,y.event?y.state[D.reached]:0,L.venue),ve&&(F.draw(C,le,U,se,re.name,S.groups.reduce((Vt,fr)=>Vt+fr.n,0)),U=0);let Zi=y.finish();yt(),Zi&&(k.follow(E,!1),Y.call(Zi.event,Zi)),z-je>11&&(r.save(),je=z)}ve&&(le[35]=z,le[44]=ot,le[45]=lt,le[46]=[0,512,1024,2048,3072][He],le[47]=[0,.78,.94,1,1.25][He],Yt(le,X.active?{...I,effects:X.flags,exposure:X.exposure}:I,He,Y.isCrew),re.draw(le,S),X.active&&X.rendered())},ie=()=>{he=!0,cancelAnimationFrame(Me),r.save(),H.abort(),k.close(),re.dispose(),a.replaceChildren()};try{G(performance.now())}catch(w){throw ie(),w}return t.hidden=!0,e.focus({preventScroll:!0}),ie}export{hs as showroom,Dl as start};
