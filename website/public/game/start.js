var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115},be=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],V={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},Ve=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],D={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},Ki=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],xr=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var xe="#19101d",dt="#120c17",St="#fff8e9",Ta="#e46726",kr=i=>"#"+i.toString(16).padStart(6,"0"),Yt=112;function Tt(){let i=document.createElement("canvas");return i.width=i.height=256,i}function wr(i,e,r){let t=e[V.person],s=e[V.expression],a=kr(e[V.skin]),o=kr(e[V.eyes]),n=[1,3,6,8,10].includes(t),l=t===3||t===10,h=t===2||t===5||t===11,u=h?1.12:t===0?1.04:n?.84:t===4?.89:1.01,g=s===3||s===4,p=[0,2,5].includes(s),m=s===5,f=(t===2||t===5||t===9)&&p,v=t===11||t===5||t===9,d=i.getContext("2d",{willReadFrequently:!0});d.resetTransform(),d.globalAlpha=1,d.fillStyle=a,d.fillRect(0,0,256,256);let b=(L,S=dt,N=1)=>{d.fillStyle=S,d.globalAlpha=N,d.fill(new Path2D(L)),d.globalAlpha=1};function y(L,S=xe,N=1,H=1){d.lineCap="round",d.strokeStyle=S,d.lineWidth=N,d.globalAlpha=H,d.stroke(new Path2D(L)),d.globalAlpha=1}function k(L,S,N,H=dt,B=1){d.fillStyle=H,d.globalAlpha=B,d.beginPath(),d.arc(L,S,N,0,Math.PI*2),d.fill(),d.globalAlpha=1}let A=d.createLinearGradient(0,0,0,240);A.addColorStop(0,"#7c1b2cb0"),A.addColorStop(.28,"#7c1b2c00"),A.addColorStop(.57,"#ff512316"),A.addColorStop(.94,"#76102c20"),d.fillStyle=A,d.fillRect(0,0,256,256);for(let L of[-1,1]){d.save(),d.translate(128,100),d.scale(L,1),b("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),b("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),b("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let S=d.createRadialGradient(58,30,0,58,30,36);if(S.addColorStop(0,"#ff442332"),S.addColorStop(1,"#ff591300"),d.fillStyle=S,d.fillRect(20,10,80,54),!n&&t!==7)for(let T=0;T<7;T++){let F=51+T*5,ee=23-1.34*T;y(`M${F} ${ee+7}l6 -8`,xe,T===0||T===6?.68:1.14,.52)}if(v)for(let T=0;T<19;T++){let F=4+(T*43+(L<0?14:32))%79,ee=22+Math.sin(F*.237+T*3.2)*6+T%3*4;k(F,ee,T%4===0?1.54:1,"#552017",T%2?.7:.51)}else(t===0&&L>0||t===4&&L<0)&&k(t===0?58:73,19,1.84,"#511610");let N=r===2&&L<0,H=r===1||N||r===3&&t===5,B=h?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(d.save(),d.translate(t===3?49:50,h?1:-1),d.rotate(B+(L<0&&m?-.045:0)),d.scale(t===1?1.08:t===2?1.035:.996,u),H)b("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),y("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",xe,1.5),n||b("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let T="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";b(T,St),d.save(),d.clip(new Path2D(T));let F=-3-L*(t===1?4:t===11?3:t===7?-2:1.4),ee=h?13.1:n?11.7:12.3;k(F,-.06,ee,xe),k(F,.5,ee-2,o),b(`M${F-9} 2q9 10 18 0q-7 16 -18 0Z`,Ta,.49),k(F,-1,6.5,dt),b("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),k(F-4*L,-4,3.15,"#fff"),k(F+5*L,3.2,1.42,"#fff"),k(F-3,7,1.56,"#ffc275",.9),d.restore(),b("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),b("M-28 5L-31 11L-24 7L-16 6Z"),b("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),y("M-27 7L-21 9 M6 13Q16 11 20 8",xe,1.18),!n&&t!==4&&(b("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),b("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),b("M14 8L25 7L17 5L27 4L21 2Z")),y("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",xe,1.2,.87)}d.restore();let x=t===1?-.03:g?.182:t===0?.195:p&&!h?.13:0,M=L>0&&(m||t===1)||L<0&&t===9?7:0;d.save(),d.translate(14,(t===0?-10:-16)-M+4*x+(H?-3:0)),d.rotate(-x),d.scale(1,n?1.32:1),b(h&&p?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",xe),n&&y("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",xe,1.2),t===4&&L<0&&y("M39 -23L42 -7M45 -24L48 -7",a,3),d.restore(),d.restore()}if(d.save(),d.translate(128,100),b("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),b("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),b("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),b("M0 53L6 51L1 55L-5 52Z","#602021"),y("M2 39L5 43L1 43",St,1.78,.94),n&&y("M12 40L18 44L16 50M-12 5L-10 18",xe,1.42,.8),(t===10||t===1)&&b(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",xe),t===6||t===10||t===1)for(let L=0;L<102;L++){let S=L*47%168-84,N=(t===6?92:t===1?102:81)-Math.abs(S)*.58+22*Math.sin(92*L)*Math.sin(92*L)+L%4*4;(Math.abs(S)>40||N>96)&&y(`M${S} ${N}l${S>0?-2:2} ${4+L%4}`,t===6?dt:L%4?"#39233b":dt,L%3?.91:1.6,L%3?.7:.52)}(t===3||t===10)&&(b("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",dt),t===10&&b("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),d.translate(0,76),d.rotate(t===1?.066:m?-.165:t===0?-.095:-.044),f?(b("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),b("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),b("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",St),b("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),y("M-17 18Q-9 14 -3 16","#ffc9a1",2)):p||t===1&&!g?(d.scale(t===1?.82:m?.88:.94,m?.76:t===1?.44:.93),b("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),b("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),b("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",St),b("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",St),y("M-49 -14L-56 -8M49 -18L47 -22",xe,1.46),y("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(b("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",n?.45:.83),b("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),y("M-11 10L5 11",xe,1.4,.86)),d.restore()}function Mr(){return xr.flatMap(i=>[0,1].map(e=>{let r=Tt();return wr(r,Uint32Array.from(i),e),r}))}function Xt(i,e){let r="";return t=>{let s=[t[V.person],t[V.expression],t[V.eyes],t[V.skin]].join("/");if(r!==s){for(let a=0;a<4;a++){let o=e[Yt+a];wr(o,t,a),i.update(Yt+a,o)}r=s}}}var $=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],ye=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],za=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],ke=za.map(([i,e,r,t],s)=>({file:i,title:e,genre:r,bpm:t,zone:s%7,art:"record-"+s%7+".webp"}));var Lr=(i,e)=>!$.some(r=>Math.abs(i-r.x)<=144&&Math.abs(e-r.z)<=144),zt=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],Ji=-1.05,In=(1<<zt.length)-1,At=520,Rt=1024,ft=64,qe=(i,e)=>(i[48]&e)!==0;function Aa(i){let e=i[32],r=i[34],t=i[36];if(Math.hypot(e+288,r-119)<93||Lr(e,r))return!0;let s=Math.min(1.5,Math.atan(i[38]*i[39])+.16);for(let a=-2;a<=2;a++){let o=t+s*a*.5;for(let n of[22,55,104])if(Lr(e+Math.sin(o)*n,r-Math.cos(o)*n))return!0}return!1}function Kt(i,e,r,t=!1){let s=e.effects;r===1&&(s&=~(At|Rt|ft)),(t||!Aa(i))&&(s&=~ft),i[48]=s,i[49]=r,i[50]=Ji,i[51]=e.exposure/100}function Sr(i){let e=new ArrayBuffer(4194304),r=16,t=s=>(...a)=>{let o=i(s,e,...a);if(o<0)throw Error("Desktop simulation rejected call "+s+" ("+o+")");return o};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(s,a){let o=Math.ceil(r/a)*a;return!s||o+s>e.byteLength?0:(r=o+s,o)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var Ra=new URL("./",import.meta.url);function we(i){return new URL(i,Ra).href}async function Jt(i){let e=await fetch(we(i));if(!e.ok)throw Error("Could not load "+i+" ("+e.status+")");let r=await e.arrayBuffer();if(new Uint8Array(r,0,Math.min(r.byteLength,1))[0]!==31)return r;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let t=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}var ut=class i{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(be),this.outfit.set(Ve)}reserve(e){let r=this.e.blood_alloc(e,16)>>>0;if(!r)throw Error("Simulation memory exhausted");return r}get rider(){return new Float32Array(this.e.memory.buffer,this.p,be.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,Ve.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new i(Sr(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await Jt("circuit.wasm"));return new i(e.exports)}frame(e,r,t,s,a,o,n,l){return this.e.ac_view(this.view,52,e,r,t,s,a,o,n,l),this.camera}figure(e,r=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,be.length).set(e);let s=this.e.ac_pose(e?this.display:this.p,r,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,s*20)}step(e,r,t=0,s=0,a=0){this.e.ac_step(this.p,this.shapes,this.count,e,r,t,s,a)}};async function Tr(i){return Ea(i,await Jt("city/"+i+".bin"))}function Ea(i,e){let[r,t,s,a]=new Uint32Array(e,0,4);if(r!==1413695297||t!==1||16+s*80+a*32!==e.byteLength)throw Error("Incompatible city file");return{index:i,pieces:new Float32Array(e,16,s*20),shapes:new Float32Array(e,16+s*80,a*8)}}var ti=(i,e)=>$.findIndex(r=>Math.abs(i-r.x)<=144.001&&Math.abs(e-r.z)<=144.001);function Pa(i,e){let r=0,t=1/0;return $.forEach((s,a)=>{let o=(i-s.x)**2+(e-s.z)**2;o<t&&(t=o,r=a)}),r}var _e=24,er=(i,e)=>i*2048+e,Et=class{constructor(e){this.data=e;let r=e.shapes,t=e.pieces,s=new Map;for(let a=0;a<t.length;a+=20){let o=Math.floor(t[a+3]/_e),n=Math.floor(t[a+11]/_e),l=er(o,n),h=s.get(l);h||(h={x:(o+.5)*_e,z:(n+.5)*_e,r:18,offsets:[]},s.set(l,h));let u=Math.max(Math.hypot(t[a],t[a+2]),Math.hypot(t[a+4],t[a+6]),Math.hypot(t[a+8],t[a+10]));h.r=Math.max(h.r,18+u*.76),h.offsets.push(a)}this.groups=[...s.values()];for(let a=0;a<r.length;a+=8){let[o,n,l,h,u,g,p,m]=r.subarray(a,a+8);if(o>=10){this.spots.push({zone:e.index,id:m,x:n,y:l,z:h,type:o,turn:u});continue}let f=o===3?Math.min(n,u):n-u/2,v=o===3?Math.max(n,u):n+u/2,d=o===3?Math.min(h,p):h-p/2,b=o===3?Math.max(h,p):h+p/2;for(let y=Math.floor((f-10)/_e);y<=Math.floor((v+10)/_e);y++)for(let k=Math.floor((d-10)/_e);k<=Math.floor((b+10)/_e);k++){let A=er(y,k),L=this.cells.get(A);L||(L=[],this.cells.set(A,L)),L.push(a)}}}data;groups=[];cells=new Map;spots=[];draw(e,r,t){let s=this.data.pieces,a=r[32],o=r[34],n=r[36],l=Math.sin(n),h=Math.cos(n),u=Math.min(1.52,Math.atan(r[38]*r[39])+.12),g=Math.sin(u),p=Math.cos(u);for(let m of this.groups){let f=m.x-a,v=m.z-o,d=Math.hypot(f,v),b=f*l-v*h,y=f*h+v*l;if(!(d-m.r>t||d-m.r>26&&b*g-Math.abs(y)*p<-m.r))if(d<63+m.r)for(let k of m.offsets)e.groups[s[k+19]].append(s,k);else{let k=d*.0095;for(let A of m.offsets){let L=Math.abs(s[A])+Math.abs(s[A+1])+Math.abs(s[A+2]),S=Math.abs(s[A+4])+Math.abs(s[A+5])+Math.abs(s[A+6]),N=Math.abs(s[A+8])+Math.abs(s[A+9])+Math.abs(s[A+10]);L+S+N<3.2*k||Math.max(L,S,N)<k||e.groups[s[A+19]].append(s,A)}}}}},ei=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=$.length)throw Error("Unknown district");let r=this.zones.get(e);if(r)return r;let t=this.pending.get(e);if(t)return t;let s=Tr(e).then(a=>{let o=new Et(a);return this.zones.set(e,o),this.key=1/0,this.onload(o),o}).finally(()=>this.pending.delete(e));return this.pending.set(e,s),s}stream(e,r){let t=Pa(e,r);return this.lastZone=t,$.forEach((s,a)=>{let o=Math.max(0,Math.abs(e-s.x)-144),n=Math.max(0,Math.abs(r-s.z)-144);o*o+n*n<188**2&&!this.zones.has(a)&&!this.pending.has(a)&&this.load(a).catch(()=>this.fault("Could not stream "+s.name))}),t}collisions(e,r,t){let s=er(Math.floor(r/_e),Math.floor(t/_e));if(s!==this.key){this.key=s;let a=e.world,o=0;this.active=[];for(let n of this.zones.values()){this.active.push(...n.spots);let l=n.cells.get(s);if(l)for(let h of l)a.set(n.data.shapes.subarray(h,h+8),o*8),o++}this.size=o}e.count=this.size}draw(e,r,t){for(let s of this.zones.values())s.draw(e,r,t);e.part(0,0,Ji-.5,-288,1800,1,1800,1285592,8)}};var tr=4096,ii=class{constructor(e){this.k=e;this.pieces=e.reserve(tr*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let r=e.e.ac_harbor(this.pieces,tr);if(!r)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new Et({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,r*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,r,t,s,a){let o=this.k,n=o.rider;e.collisions(o,n[c.x],n[c.z]);for(let l of e.zones.values()){let h=l.data.index,u=$[h];if(Math.abs(u.x-n[c.x])>144+a*.7||Math.abs(u.z-n[c.z])>144+a*.7)continue;let g=o.e.ac_live(o.p,h,t,s[h]||0,this.pieces,tr,this.bodies,120,this.info,2);if(!g)continue;let p=o.e.memory.buffer,m=new Uint32Array(p,this.info,2)[1];r.add(new Float32Array(p,this.pieces,g*20)),o.world.set(new Float32Array(p,this.bodies,m*8),o.count*8),o.count+=m}}},ri=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,r,t,s,a=14,o=1){for(let n=0;n<a;n++){let l=Math.random()*Math.PI*2,h=Math.random()*3.1*o,u=.19+Math.random()*.54;this.particles.push({x:e,y:r,z:t,vx:h*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:h*Math.sin(l),t:u,duration:u,hue:n%4?s:16776130,mesh:n%3?21:0,width:.06+Math.random()*.17})}}update(e,r,t,s,a){let o=t[c.x],n=t[c.y],l=t[c.z],h=t[c.mode],u=t[c.yaw],g=t[c.speed]>8,p=h===2||h===5||h===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,n,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,n+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,n+.75,l,s,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,g&&this.wheel>.018&&h!==1){this.wheel=0;for(let m of[-1,1]){let f=o+m*Math.cos(u)*.18,v=l+m*Math.sin(u)*.18;if(p)for(let b=0;b<4;b++){let y=.18+Math.random()*.15;this.particles.push({x:f,y:n+.06,z:v,vx:-Math.sin(u)*3.5+m*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(u)*3.5+m*Math.random()*2.7,t:y,duration:y,hue:b%2?s:16772408,mesh:0,width:.044})}let d=p?.32:.16;this.particles.push({x:f,y:n+.064,z:v,vx:0,vy:.19,vz:0,t:d,duration:d,hue:s,mesh:1,width:p?.081:.034})}}for(let m=this.particles.length-1;m>=0;m--){let f=this.particles[m];if(f.t-=e,f.t<=0||m>240||a){this.particles.splice(m,1);continue}let v=f.width*f.t/f.duration;f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e,f.mesh!==1&&(f.vy-=e*9.8),r.part(f.mesh,f.x,f.y,f.z,v,v,f.mesh===21?v:f.mesh===1?.8:v*8,f.hue,12,-u,0,f.t*5)}}};async function ai(){return Ca(await Jt("prismkit.bin"))}function Ca(i){let e=new DataView(i),r=new Uint8Array(i),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(r.length<8||e.getUint32(0,!0)!==843793217)throw t();let s=e.getUint32(4,!0);if(s===0||s>192)throw t();let a=[],o=8;for(let n=0;n<s;n++){if(o+80>r.length)throw t();let l=e.getUint32(o,!0),h=e.getUint32(o+4,!0),u=e.getUint32(o+8,!0),g=e.getFloat32(o+12,!0),p=h+u;if(l>65535||l===0||!h||h%3||u%3||u>h||!(g>=0&&g<1e4)||o+80+l*16+2*p>r.length)throw t();let m=new Float32Array(l*8),f=new Uint16Array(p),v=o+16;o+=80;for(let b=0;b<8;b++){let y=e.getFloat32(v+b*8,!0),k=e.getFloat32(v+b*8+4,!0);if(!Number.isFinite(y)||!(k>=0&&k<1e4))throw t();for(let A=0;A<l;A++)m[A*8+b]=y+(r[o+A]+256*r[o+A+l])*k;o+=2*l}let d=0;for(let b=0;b<p;b++){if(d=d+r[o+b]+256*r[o+b+p]&65535,d>=l)throw t();f[b]=d}o+=2*p,a.push({vertices:m,indices:f,count:h,low:u,error:g})}if(o!==r.length)throw t();return a}function ni(i,e,r){if(!i.low||!e.n)return!1;let t=r[49]===4?.48:r[49]===3?.94:r[49]===2?1.29:1.85,s=i.error*r[45]/(2*r[39]*t),a=e.data;for(let o=0;o<e.n*20;o+=20){let n=a[o+3]-r[32],l=a[o+7]-r[33],h=a[o+11]-r[34],u=a[o]*a[o]+a[o+1]*a[o+1]+a[o+2]*a[o+2],g=a[o+4]*a[o+4]+a[o+5]*a[o+5]+a[o+6]*a[o+6],p=a[o+8]*a[o+8]+a[o+9]*a[o+9]+a[o+10]*a[o+10],m=n*n+l*l+h*h;if(m<9||Math.max(u,g,p)*s*s>m)return!1}return!0}var ir=class{data=new Float32Array(640);n=0;room(e){let r=(this.n+e)*20;if(r>this.data.length){let t=new Float32Array(Math.max(r,this.data.length*2));t.set(this.data),this.data=t}}append(e,r){this.room(1);let t=this.n++*20,s=r+20;for(;r<s;)this.data[t++]=e[r++]}},pt=class{groups=Array.from({length:192},()=>new ir);clear(){for(let e of this.groups)e.n=0}add(e){for(let r=0;r<e.length;r+=20)this.groups[e[r+19]].append(e,r)}part(e,r,t,s,a,o,n,l,h=0,u=0,g=0,p=0,m=0){let f=this.groups[e];f.room(1);let v=f.data,d=Math.sin(u),b=Math.cos(u),y=Math.cos(g),k=Math.sin(g),A=Math.cos(p),L=Math.sin(p),S=f.n++*20;v[S++]=(b*A+d*k*L)*a,v[S++]=y*L*a,v[S++]=(b*k*L-d*A)*a,v[S++]=r,v[S++]=(d*k*A-b*L)*o,v[S++]=y*A*o,v[S++]=(d*L+b*k*A)*o,v[S++]=t,v[S++]=d*y*n,v[S++]=-k*n,v[S++]=b*y*n,v[S++]=s,v[S++]=(l>>16&255)/255,v[S++]=(l>>8&255)/255,v[S++]=(l&255)/255,v[S++]=h,v[S++]=1,v[S++]=1,v[S++]=m,v[S++]=e}};var zr=`diagnostic(off, derivative_uniformity);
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

`;var Ar=`diagnostic(off, derivative_uniformity);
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


@fragment fn ambientColor(q:Quad)->@location(0) vec4f {return airAt(q.uv);}
@fragment fn glowColor(q:Quad)->@location(0) vec4f {return glowAt(q.uv);}
@fragment fn blurX(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(1.,0.));}
@fragment fn blurY(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(0.,1.));}
@fragment fn printColor(q:Quad)->@location(0) vec4f {return printScene(q.uv);}
`;var Rr=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var rr=80;async function si(i,e,r,t=!1){if(!navigator.gpu)return;let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s||!t&&s.info?.isFallbackAdapter)return;let a=await s.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();a.pushErrorScope("validation");let n=a.createBuffer({label:"Camera",size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createShaderModule({label:"City ink",code:zr}),h=a.createShaderModule({label:"Halftone edges",code:Ar}),u=a.createShaderModule({label:"Paper mipmaps",code:Rr}),g=(R,j)=>{let U=a.createBuffer({size:Math.ceil(R.byteLength/4)*4,usage:j,mappedAtCreation:!0});return new Uint8Array(U.getMappedRange()).set(new Uint8Array(R.buffer,R.byteOffset,R.byteLength)),U.unmap(),U},p=e.map(R=>({vertex:g(R.vertices,GPUBufferUsage.VERTEX),indices:g(R.indices,GPUBufferUsage.INDEX),count:R.count,low:R.low,offset:0,small:!1})),m=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(R,j)=>({shaderLocation:3+j,offset:j*16,format:"float32x4"}))}],f={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),d=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),b=R=>a.createRenderPipelineAsync({label:R,layout:"auto",vertex:{module:h,entryPoint:"screenVertex"},fragment:{module:h,entryPoint:R,targets:[{format:"rgba8unorm"}]}}),y=await Promise.all([a.createRenderPipelineAsync({label:"Sun",layout:a.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:m},depthStencil:{...f,depthBias:2,depthBiasSlopeScale:1.1}}),a.createRenderPipelineAsync({label:"Ink",layout:a.createPipelineLayout({bindGroupLayouts:[v,d]}),vertex:{module:l,entryPoint:"meshVertex",buffers:m},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:f}),a.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:h,entryPoint:"screenVertex"},fragment:{module:h,entryPoint:"printColor",targets:[{format:o}]}}),a.createComputePipelineAsync({layout:"auto",compute:{module:u,entryPoint:"reduce"}}),a.createRenderPipelineAsync({label:"Planar reflection",layout:a.createPipelineLayout({bindGroupLayouts:[v,d]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:m},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:f}),b("ambientColor"),b("glowColor"),b("blurX"),b("blurY")]).catch(async R=>{let U=(await Promise.all([l,h,u].map(G=>G.getCompilationInfo()))).flatMap(G=>G.messages.map(ie=>ie.lineNum+":"+ie.linePos+" "+ie.message));throw a.destroy(),Error(U.join(`
`)||R.message)}),[k,A,L,S,N,H,B,x,M]=y,T=(R,...j)=>a.createBindGroup({layout:R,entries:j.map((U,G)=>({binding:G,resource:U}))}),F=T(v,{buffer:n}),ee=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,re=a.createTexture({label:"Paper",size:[256,256,r.length],mipLevelCount:9,format:"rgba8unorm",usage:ee|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),ae=re.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),ve=a.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),P=a.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),z=(R,j)=>{let U=j.getContext("2d").getImageData(0,0,256,256).data;a.queue.writeTexture({texture:re,origin:[0,0,R]},U,{bytesPerRow:1024},[256,256,1])},E=(R,j)=>{let U=a.createCommandEncoder(),G=U.beginComputePass();G.setPipeline(S);let ie=(w,I)=>re.createView({dimension:"2d-array",baseMipLevel:w,mipLevelCount:1,baseArrayLayer:R,arrayLayerCount:j,usage:I});for(let w=1;w<=8;w++){G.setBindGroup(0,T(S.getBindGroupLayout(0),ie(w-1,GPUTextureUsage.TEXTURE_BINDING),ie(w,GPUTextureUsage.STORAGE_BINDING)));let I=Math.ceil((256>>w)/8);G.dispatchWorkgroups(I,I,j)}G.end(),a.queue.submit([U.finish()])};r.forEach((R,j)=>z(j,R)),E(0,r.length);let _=await a.popErrorScope();if(_)throw a.destroy(),Error(_.message);let Z=i.getContext("webgpu");if(!Z){a.destroy();return}Z.configure({device:a,format:o,alphaMode:"opaque"});let q=!1;a.lost.then(R=>{!q&&R.reason!=="destroyed"&&i.dispatchEvent(new Event("graphics-lost"))});let Q=(R,j,U)=>a.createTexture({size:[R,j],format:U,usage:ee}),Le=(R,j,U,G=!1)=>{let ie=Math.ceil(R/U),w=Math.ceil(j/U),I=Q(ie,w,"rgba8unorm"),J=G?Q(ie,w,"depth24plus"):void 0;return{color:I,z:J,view:I.createView(),depth:J?.createView()}},Se,de,ne,he,Oe,ze,De,We=Le(1,1,1),Pe=a.createSampler({minFilter:"linear",magFilter:"linear"}),et,kt,wt,lt,Mt,Wt,Zt,tt,X=new Float32Array(0),Y=0,Te=(...R)=>R.forEach(j=>{j?.color?.destroy(),j?.z?.destroy()});function Be(R,j){return a.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}},...j.map(([U,G])=>({binding:U,resource:G}))]})}function Vt(R,j,U,G){Se?.width===U&&ne?.color?.width===R&&ne?.color?.height===j&&Y===G||(Y=G,Se?.destroy(),Se=Q(U,U,"depth24plus"),de=Se.createView(),Te(ne,he,Oe,ze,De),ne=Le(R,j,1,!0),he=Le(R,j,2,!0),Oe=Le(R,j,2),ze=Le(R,j,G),De=Le(R,j,G),et=T(d,ae,ve,de,P,he.view,Pe),kt=T(d,ae,ve,de,P,We.view,Pe),wt=Be(H,[[2,ne.depth],[6,de],[7,P]]),Mt=Be(B,[[1,ne.view]]),Wt=Be(x,[[5,Pe],[8,ze.view]]),Zt=Be(M,[[5,Pe],[8,De.view]]),lt=Be(L,[[1,ne.view],[2,ne.depth],[3,Oe.view],[4,ze.view],[5,Pe]]))}function qt(R,j){let U=0;for(let G=0;G<p.length;G++)p[G].offset=U*rr,U+=R.groups[G].n;X.length<U*20&&(X=new Float32Array(Math.max(U*30,32768)),tt?.destroy(),tt=a.createBuffer({size:X.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let G=0;G<p.length;G++){let ie=R.groups[G];p[G].small=ni(e[G],ie,j),ie.n&&X.set(ie.data.subarray(0,ie.n*20),p[G].offset/4)}a.queue.writeBuffer(tt,0,X.buffer,0,U*rr)}function Ce(R,j,U){R.setPipeline(U),R.setBindGroup(0,F),U!==k&&R.setBindGroup(1,U===N?kt:et);for(let G=0;G<p.length;G++){let ie=j.groups[G].n;if(ie){let w=p[G];R.setVertexBuffer(0,w.vertex),R.setVertexBuffer(1,tt,w.offset,ie*rr);let I=w.low>0&&(U!==A||w.small);R.setIndexBuffer(w.indices,"uint16"),R.drawIndexed(I?w.low:w.count,ie,I?w.count:0)}}R.end()}let Ue=R=>({view:R,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),Ze=R=>({view:R,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:s.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(s.info?.description||""),update(R,j){z(R,j),E(R,1)},draw(R,j){Vt(i.width,i.height,Math.max(1,R[46]),R[49]===4?3:4),a.queue.writeBuffer(n,0,R.buffer,R.byteOffset,208),qt(j,R);let U=a.createCommandEncoder(),G=(ie,w,I)=>{let J=U.beginRenderPass({colorAttachments:[Ze(ie)]});J.setPipeline(w),J.setBindGroup(0,I),J.draw(3),J.end()};R[46]>1&&Ce(U.beginRenderPass({colorAttachments:[],depthStencilAttachment:Ue(de)}),j,k),qe(R,ft)&&Ce(U.beginRenderPass({colorAttachments:[Ze(he.view)],depthStencilAttachment:Ue(he.depth)}),j,N),Ce(U.beginRenderPass({colorAttachments:[Ze(ne.view)],depthStencilAttachment:Ue(ne.depth)}),j,A),qe(R,At)&&G(Oe.view,H,wt),qe(R,Rt)&&(G(ze.view,B,Mt),G(De.view,x,Wt),G(ze.view,M,Zt)),G(Z.getCurrentTexture().createView(),L,lt),a.queue.submit([U.finish()])},dispose(){q=!0,Z.unconfigure();for(let R of p)R.vertex.destroy(),R.indices.destroy();tt?.destroy(),n.destroy(),Te(ne,he,Oe,ze,De,We),Se?.destroy(),re.destroy(),a.destroy()}}}var oi=`#version 300 es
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
`;var ar=`#version 300 es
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
`;var mt=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var gt=`#version 300 es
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
`;function Qe(i,e,r){let t=i.createProgram();for(let[s,a]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,r]]){let o=i.createShader(s);if(i.shaderSource(o,a),i.compileShader(o),!i.getShaderParameter(o,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(o)||"Shader rejected");i.attachShader(t,o),i.deleteShader(o)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t)||"Shader link failed");return i.uniformBlockBinding(t,i.getUniformBlockIndex(t,"Camera"),0),t}function li(i,e,r){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let s=Qe(t,oi,ar),a=Qe(t,oi.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=Qe(t,mt,gt),n=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferData(t.UNIFORM_BUFFER,208,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,n);let l=e.map(({vertices:P,indices:z})=>{let E=t.createVertexArray();t.bindVertexArray(E);let _=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferData(t.ARRAY_BUFFER,P,t.STATIC_DRAW);let Z=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Z),t.bufferData(t.ELEMENT_ARRAY_BUFFER,z,t.STATIC_DRAW);for(let Q=0;Q<3;Q++)t.enableVertexAttribArray(Q),t.vertexAttribPointer(Q,Q===2?2:3,t.FLOAT,!1,32,Q*12);let q=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,q);for(let Q=0;Q<5;Q++)t.enableVertexAttribArray(3+Q),t.vertexAttribPointer(3+Q,4,t.FLOAT,!1,80,Q*16),t.vertexAttribDivisor(Q+3,1);return{vao:E,v:_,e:Z,instances:q,capacity:0,small:!1}});t.bindVertexArray(null);let h=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,h),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,r.length);let u=(P,z)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,z,256,256,1,t.RGBA,t.UNSIGNED_BYTE,P)};r.forEach(u),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let g=t.getExtension("EXT_texture_filter_anisotropic");g&&t.texParameterf(t.TEXTURE_2D_ARRAY,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let p=(P,z)=>P.replace("#version 300 es",`#version 300 es
#define `+z),m=Qe(t,p(oi,"REFLECT"),p(ar,"REFLECT")),f=Qe(t,mt,p(gt,"AIR")),v=Qe(t,mt,p(gt,"GLOW")),d=Qe(t,mt,p(gt,"CROSS")),b=Qe(t,mt,p(gt,"DOWN")),y=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let P of[s,m,o,f,v,d,b])t.useProgram(P),y.forEach((z,E)=>{let _=t.getUniformLocation(P,z);_!==null&&t.uniform1i(_,E)});function k(P,z){return{fbo:t.createFramebuffer(),width:0,height:0,z:P?t.createTexture():null,color:z?t.createTexture():null}}let A=k(!0,!1),L=k(!0,!0),S=k(!0,!0),N=k(!1,!0),H=k(!1,!0),B=k(!1,!0),x=k(!1,!0),M=[A,L,S,N,H,B,x],T=(P,z)=>{t.activeTexture(t.TEXTURE0+P),t.bindTexture(t.TEXTURE_2D,z)},F=(P,z,E)=>{if(!(P.width===z&&P.height===E)){P.width=z,P.height=E,t.bindFramebuffer(t.FRAMEBUFFER,P.fbo);for(let _ of[P.color,P.z]){if(!_)continue;let Z=_===P.z;T(9,_),t.texImage2D(t.TEXTURE_2D,0,Z?t.DEPTH_COMPONENT24:t.RGBA8,z,E,0,Z?t.DEPTH_COMPONENT:t.RGBA,Z?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let q=P===A||!Z&&P!==L?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,q),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,q),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,Z?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,_,0)}if(P===A&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");T(9,null)}};F(x,1,1);let ee=P=>{t.bindFramebuffer(t.FRAMEBUFFER,P.fbo),t.viewport(0,0,P.width,P.height)},re=(P,z=!1)=>{for(let E=0;E<l.length;E++){let _=P.groups[E].n;if(!_)continue;t.bindVertexArray(l[E].vao);let Z=e[E],q=Z.low>0&&(z||l[E].small);t.drawElementsInstanced(t.TRIANGLES,q?Z.low:Z.count,t.UNSIGNED_SHORT,q?Z.count*2:0,_)}},ae=(P,z)=>{ee(P),t.useProgram(z),t.drawArrays(t.TRIANGLES,0,3)},ve=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!ve&&/swiftshader|llvmpipe|software/i.test(t.getParameter(ve.UNMASKED_RENDERER_WEBGL)),update(P,z){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,h),u(z,P),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(P,z){let E=i.width,_=i.height,Z=Math.max(P[46],1),q=qe(P,Rt),Q=qe(P,At),Le=qe(P,ft),Se=P[49]===4?3:4;F(A,Z,Z),F(L,E,_),Le&&F(S,Math.ceil(E/2),Math.ceil(_/2)),Q&&F(N,Math.ceil(E/2),Math.ceil(_/2)),q&&(F(H,Math.ceil(E/Se),Math.ceil(_/Se)),F(B,H.width,H.height)),t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferSubData(t.UNIFORM_BUFFER,0,P);for(let de=0;de<l.length;de++){let ne=l[de],he=z.groups[de];he.n&&(ne.small=ni(e[de],he,P),t.bindBuffer(t.ARRAY_BUFFER,ne.instances),he.data.length>ne.capacity&&(ne.capacity=he.data.length,t.bufferData(t.ARRAY_BUFFER,ne.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,he.data,0,he.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),Z>1&&(ee(A),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(a),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),re(z,!0),t.disable(t.POLYGON_OFFSET_FILL)),T(1,A.z),T(4,x.color),Le&&(ee(S),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(m),re(z,!0),T(4,S.color)),ee(L),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(s),re(z),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),T(2,L.color),T(3,L.z),Q&&ae(N,f),q&&(ae(H,v),T(6,H.color),ae(B,d),T(6,B.color),ae(H,b)),T(5,Q?N.color:x.color),T(7,q?H.color:x.color),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,E,_),t.useProgram(o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let P of[s,a,m,o,f,v,d,b])t.deleteProgram(P);t.deleteBuffer(n),l.forEach(P=>{t.deleteBuffer(P.instances),t.deleteBuffer(P.v),t.deleteBuffer(P.e),t.deleteVertexArray(P.vao)}),t.deleteTexture(h);for(let P of M)t.deleteTexture(P.color),t.deleteTexture(P.z),t.deleteFramebuffer(P.fbo)}}}function Er(){let i=[];function e(){let x=Tt();return i.push(x),x.getContext("2d")}let r=e();r.fillStyle="#17121e",r.fillRect(0,66,256,41),r.fillRect(0,220,256,6),r.fillStyle="#fff4dd",r.fillRect(0,70,256,22),r.fillRect(0,212,256,6),r.fillStyle="#ff6127",r.fillRect(0,33,256,30);let t=(x,M,T="#180f22")=>{x.fillStyle=T,x.fill(new Path2D(M))},s="#120d20df",a="#12092c66",o="#e0ccff33";t(r,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",a);let n=e(),l=e(),h=e(),u=e();for(let x of[n,l]){for(let M of[63,192])x.fillStyle=a,x.fillRect(M,0,2,256),x.fillStyle=o,x.fillRect(M+3,0,1,256),x.strokeStyle=s,x.lineWidth=.78,x.setLineDash([3,2]),x.beginPath(),x.moveTo(M+5,0),x.lineTo(M+5,256),x.stroke();t(x,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",s),t(x,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",a),t(x,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(n,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",s),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",s);for(let x of[n,l,u])for(let M=0;M<49;M++){let T=43*M%256,F=(12*M*M+29*M)%251;x.fillStyle=a,x.fillRect(T,F,.65,3+M%6)}for(let x of[u,h]){x.fillStyle=a,x.fillRect(0,227,256,3),x.fillRect(0,183,256,1);for(let M=0;M<62;M++)x.fillStyle=s,x.fillRect(M*4,218,2.6,1.72)}for(let x of[-1,1]){h.save(),h.translate(x<0?256:0,0),h.scale(x,1),t(h,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",a),h.fillStyle=s;for(let M=0;M<5;M++)h.fillRect(94+4*M,103+2*M,2,6),h.fillRect(3+5*M,176+2*M,1.8,3);h.restore()}let g=e(),p=e();for(let x=0;x<42;x++){let M=6.12*x;g.fillStyle="#4935509e",g.fillRect(M,0,2,256),g.fillStyle="#10091bd0",g.fillRect(M+2.7,0,2,256)}g.fillStyle=s,g.fillRect(0,146,256,9),g.fillRect(0,215,256,4),t(p,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(p,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(p,"M124 146L121 0H132L133 154L149 256H111Z",s);let m=e(),f=e(),v=e();for(let x of[m,f]){x.strokeStyle=s,x.lineWidth=1.4,x.setLineDash([7,2]);for(let M of[142,147,224,232,237])x.beginPath(),x.moveTo(0,M),x.lineTo(256,M),x.stroke();x.fillStyle=a,x.fillRect(0,220,256,3);for(let M=0;M<6;M++)x.fillRect(43*M,0,1.42,141)}for(let x=0;x<3;x++)v.fillStyle=x===0?a:o,v.fillRect(0,16+x*33,256,5);v.fillStyle=s,v.fillRect(0,8,256,6);let d=(x,M,T,F)=>{x.fillStyle=F,x.fillRect(0,M,256,T)},b="#fff5dd",y="#1d172a",k="#fa3718";for(let x=0;x<12;x++){let M=e();if(x===0){M.drawImage(r.canvas,0,0);continue}if(x===1){for(let T=0;T<256;T+=5)for(let F=0;F<256;F+=4)M.fillStyle=a,M.fillRect(F+T%2,T,1.2,2);d(M,199,14,y),d(M,219,12,b),d(M,232,8,y)}else if(x===2)t(M,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",b),d(M,193,6,y);else if(x===3||x===4){let T=x===3?k:y;t(M,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",T),t(M,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",b),d(M,219,21,T),d(M,212,6,b)}else x===5||x===7?(d(M,196,8,y),t(M,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",x===7?y:"#215532")):x===6||x===9?(d(M,166,24,b),d(M,151,8,b),t(M,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",x===9?"#ff385c":b)):x===10?(d(M,205,23,y),d(M,107,7,k),t(M,"M40 216L76 22H136L188 222L132 141L117 50Z",y)):(d(M,56,31,y),d(M,221,27,y),d(M,81,7,"#2be2ff"),d(M,95,3,y));t(M,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",a)}let A=e();A.fillStyle=y,A.textAlign="center",A.font='italic 800 222px "Barlow Condensed"',A.fillText("08",120,207,235),d(A,225,9,y);let L=e(),S=e(),N=e(),H=e(),B=e();for(let x of[L,S,N,B])for(let M=0;M<256;M+=4)x.fillStyle=a,x.fillRect(M,0,1.21,256);d(L,33,31,b),d(L,86,23,b),d(L,192,9,b),d(S,36,7,y);for(let x=0;x<9;x++)t(S,`M${x*33+4} 68l7 0 -9 98 -8 0Z`,y);return d(N,39,22,k),d(N,65,9,b),d(B,215,11,b),d(B,237,9,y),t(H,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",s),i}var Fe="#fff5d4",fe="#101027",hi=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],Ha=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Ga=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Na=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],ja=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ge(i,e,...r){i.fillStyle=e,i.beginPath(),i.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)i.lineTo(r[t],r[t+1]);i.closePath(),i.fill()}function Ie(i,e,r,t,s,a,o,n=0,l='800 italic 88px "Barlow Condensed"'){i.save(),i.textAlign="center",i.textBaseline="middle",i.font=l,i.translate(r,t),i.scale(s/Math.max(i.measureText(e).width,1),a/67),n&&(i.lineJoin="round",i.lineWidth=n,i.strokeStyle=fe,i.strokeText(e,0,0)),i.fillStyle=o,i.fillText(e,0,0),i.restore()}function Ye(i,e,r,t,s){i.fillStyle=s,i.beginPath(),i.arc(e,r,t,0,Math.PI*2),i.fill()}function ci(i,e,r,t,s,a){Ge(i,a,e,r-s,e+.16*t,r-.18*s,e+t,r,e+.16*t,r+.18*s,e,r+s,e-.16*t,r+.18*s,e-t,r,e-.16*t,r-.18*s)}function Oa(i,e,r,t,s,a){i.save(),i.translate(e,r),i.scale(t/100,t/100),i.rotate(-.19);for(let[o,n]of[[fe,6],[s,0]]){let l=39+n;Ge(i,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])Ye(i,o*16,-1,12,fe),Ye(i,o*16+2,0,7,Fe),Ye(i,o*16+5,-2,5,fe),Ge(i,a,o*45,-5,o*53,14,o*62,9,o*48,-15);Ge(i,Fe,-17,14,0,21,22,12,9,28,-9,26),i.restore()}function nr(i,e,r,t=330){i.fillStyle=r;for(let s=0;s<t;s++){let a=e()*256,o=e()*256;i.fillRect(a,o,e()*3+.31,e()*1.6+.3)}}function Wa(i,e,r){let[t,s,a]=hi[e];for(let o=0;o<31;o++){let n=17+r()*219,l=89+r()*78,h=6+r()*15;Ye(i,n,l,h,o%2?a:t),Ye(i,n,l,h*.82,fe),o%3===0&&(i.fillRect(n,l,r()*2+1,49),Ye(i,n+1,l+49,1.8,fe))}for(let o=0;o<20;o++){let n=r()*220+15,l=r()*170+43;Ye(i,n,l,r()*5,o%2?t:a)}Ge(i,a,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ge(i,fe,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),i.save(),i.translate(128,132),i.rotate(-.12),i.transform(1,-.04,-.13,1,0,0);for(let[o,n,l]of[[10,t,18],[4,fe,12],[0,Fe,3]])Ie(i,Ha[e],o*.34,o,205,93,n,l);i.restore(),Ge(i,s,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),ci(i,38,55,17,32,s),ci(i,228,161,19,43,Fe),i.globalCompositeOperation="source-atop",nr(i,r,"#14205e55"),i.globalCompositeOperation="source-over"}function Za(i,e){let[r,t]=hi[e];i.fillStyle=fe,i.fillRect(0,0,256,256),i.fillStyle=Fe,i.fillRect(3,8,250,240),i.fillStyle=fe,i.fillRect(5,14,246,228),i.fillStyle=t,i.fillRect(12,29,52,197),Ie(i,String(e+1).padStart(2,"0"),38,128,39,133,fe),Ie(i,$[e].name.toUpperCase(),157,98,161,97,Fe),Ie(i,$[e].local.toUpperCase(),157,181,157,46,r)}function Va(i,e){let r=e%2?Fe:"#ffdb17";i.strokeStyle=r,i.lineWidth=5,i.beginPath(),i.arc(128,128,120,0,2*Math.PI),i.stroke(),i.beginPath(),i.arc(128,128,100,.21,2.64),i.stroke(),i.save(),i.translate(128,128),i.rotate(-.145),Ie(i,$[e].short,0,-10,152,103,r),Ie(i,"PRISM   /   BAY",0,52,128,18,r),i.restore(),ci(i,52,57,16,27,r),ci(i,211,162,21,29,r)}function qa(i,e,r){let[t,s,a]=hi[e];i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle=fe,i.fillRect(6,5,244,246),i.fillStyle=t,i.fillRect(12,10,232,231),Ge(i,a,12,11,166,11,29,235,12,228),Ge(i,s,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let n=0;n<17;n++)Ye(i,21+o*9,27+n*9,(10-o)*.36,fe);Oa(i,135,95,133,Fe,a),Ie(i,Na[e],125,165,210,44,Fe,8),Ie(i,"PRISM FM  \u2022  88.5",130,208,178,22,fe,0,"88px Anton"),nr(i,r,"#fffed766",470)}function Qa(i,e,r){let[t,s,a]=hi[e];i.fillStyle=fe,i.fillRect(0,0,256,256);for(let o=0;o<3;o++)i.fillStyle=o===1?a:s,i.fillRect(0,o*68,256,56),Ie(i,Ga[e],128,o*68+25,224,46,o===1?Fe:fe);Ie(i,ja[e],123,225,207,33,t),nr(i,r,"#56389955")}function Pr(){let i=267,e=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(r,t)=>{let s=document.createElement("canvas");s.width=s.height=256;let a=s.getContext("2d");return[Wa,Za,Va,qa,Qa][Math.floor(t/7)](a,t%7,e),s})}var _r=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Ya=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Xa=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function Cr(i){let e=new Image;return e.src=we("../art/"+i+".webp"),await e.decode(),e}function Ka(i,e){let r=_r[(e+3)%8];i.fillStyle="#23223d",i.fillRect(0,0,256,256),i.lineWidth=3,i.strokeStyle=r,i.setLineDash([11,6]),i.strokeRect(10,10,236,236),i.setLineDash([]),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font='italic 800 64px "Barlow Condensed"',i.fillText("REMIX",128,117,203),i.font="700 21px Barlow",i.fillStyle="#ffffff",i.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function di(){let i=new Image;i.src=we("finish.png");let[e,r]=await Promise.all([Cr("ac"),Promise.all(Array.from({length:8},(s,a)=>Cr("record-"+a))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),i.decode()]),t=Array.from({length:69},(s,a)=>{let o=document.createElement("canvas");o.width=o.height=256;let n=o.getContext("2d"),l=_r[a%8],h="#14132d",u=[0,3,6].includes(a%8)?h:"#fff7dd";if(n.fillStyle=l,n.fillRect(0,0,256,256),n.strokeStyle=u,n.lineWidth=6,n.strokeRect(6,6,244,244),n.textAlign="center",n.textBaseline="middle",a<16)n.fillStyle=u,n.font='italic 800 144px "Barlow Condensed"',n.scale(1,1.42),n.fillText(Ya[a],128,87,224);else if(a<24){let g=Xa[a%8];n.fillStyle=u,n.font="400 81px Anton";let p=216/g.length;n.scale(2.4,p/86);for(let m=0;m<g.length;m++)n.fillText(g[m],53,43+1548/p+86*m,88)}else a<32?n.drawImage(r[a-24],0,0,256,256):a<48?(n.clearRect(0,0,256,256),a===32?(n.fillStyle=h,n.beginPath(),n.arc(128,128,117,0,Math.PI*2),n.fill(),n.drawImage(e,26,65,209,130)):a<40?n.drawImage(r[a-33],14,14,228,228):(n.fillStyle=l,n.fillRect(13,39,230,174),n.fillStyle=u,n.font='italic 800 144px "Barlow Condensed"',n.fillText(String(88-a),128,122))):Ka(n,a-48);return o});for(let s=0;s<8;s++){let a=document.createElement("canvas");a.width=a.height=256,a.getContext("2d").drawImage(i,0,s*256,256,256,0,0,256,256),t.push(a)}if(t.push(...Pr()),t.length!==Yt)throw Error("Unexpected portrait offset");for(let s=0;s<4;s++)t.push(Tt());if(t.push(...Er()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...Mr()),t}var Ja=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],en=[c.yaw,c.travel,c.stride,c.spin,c.flip],fi=class{before=new Float32Array(be);frame=new Float32Array(be);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,r){let t=this.before,s=this.frame;if(s.set(e),!this.ready||r>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return s;let a=1-Math.max(0,r);for(let n of Ja)s[n]+=(t[n]-s[n])*a;for(let n of en){let l=t[n]-s[n];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),s[n]+=l*a}let o=s[c.wheel_angle]-t[c.wheel_angle];return s[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*a,t[c.mode]===s[c.mode]?s[c.blend]+=(t[c.blend]-s[c.blend])*a:s[c.from_yaw]=t[c.yaw]-s[c.yaw],t[c.trick]===s[c.trick]&&t[c.trick_left]>=s[c.trick_left]&&(s[c.trick_left]+=(t[c.trick_left]-s[c.trick_left])*a),s}},Pt=class{next=0;cap=-1;reset(){this.cap=-1}due(e,r){if(!r)return this.cap=0,!0;let t=1e3/r;return(this.cap!==r||e-this.next>t*2)&&(this.next=e,this.cap=r),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Xe={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},it={},or=new Uint16Array(16),Ct=[];for(let i of Object.values(Xe))if(i.bit){for(let e of[i.key,...i.alt??[]])it[e]=i.bit;or[i.pad]=i.bit}else Ct[i.pad]||(Ct[i.pad]=i.key);var tn=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],rn=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function se(i){let e=tn[i],r=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=i<4?"face":i<6?"bumper":i<8?"trigger":i<10?"system":i<12?"stick":"cross",s=e;if(t==="system"&&(s=r('<path d="'+rn[i-8]+'"/>')),t==="cross"){let o=[0,180,270,90][i-12];s=r('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let a=i>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+a+'" title="'+a+'">'+s+"</span>"}var mi=(i,e)=>{let r=Xe[i];return e==="xbox"?se(r.pad):e==="touch"?"<strong>"+r.touch+"</strong>":"<kbd>"+r.label+"</kbd>"},oe=(i,e)=>"<span>"+se(i)+" "+e+"</span>",W=(i,e)=>(i&1<<e)!==0,gi=i=>i==="xbox"?se(10):i==="touch"?"Stick":"<kbd>WASD</kbd>";function ui(i,e,r=.15,t=1){let s=Math.hypot(i,e);if(!Number.isFinite(s)||s<=r)return{x:0,y:0};let a=Math.pow(Math.min(1,(s-r)/(1-r)),t)/s;return{x:i*a,y:e*a}}function sr(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var pi=class{value=sr();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;poll(e,r){this.unplugged=this.active&&!e.some(k=>k?.connected&&k.index===this.value.id);let t,s=-1;for(let k of e){if(!k?.connected||k.buttons.length<4)continue;let L=(k.buttons.some(S=>S.pressed||S.value>.33)||k.axes.slice(0,4).some(S=>Math.abs(S)>this.dead+.05)?4:0)+(k.index===this.value.id?2:0)+(k.mapping==="standard"?1:0);L>s&&(t=k,s=L)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=sr();return}let a=this.value.id===t.index?this.value:sr(),o=ui(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),n=ui(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let k=0;k<Math.min(16,t.buttons.length);k++){let A=t.buttons[k];(A.pressed||A.value>(W(a.bits,k)?.19:.34))&&(l|=1<<k)}let h=l&~a.bits,u=+W(l,15)-+W(l,14),g=+W(l,13)-+W(l,12),p=u||(!g&&Math.abs(o.x)>.53?Math.sign(o.x):0),m=g||(!u&&Math.abs(o.y)>.53?Math.sign(o.y):0),v=g||!u&&Math.abs(o.y)>Math.abs(o.x)?2*m:p,d=0,b=0;this.repeat-=r,v&&(!this.direction||v!==this.direction||this.repeat<=0)&&(d=Math.abs(v)===1?v:0,b=v===2?1:v===-2?-1:0,this.repeat=this.direction===v?.094:.317),this.direction=v;let y=Math.max(Math.abs(a.x-o.x),Math.abs(a.y-o.y),Math.abs(a.rx-n.x),Math.abs(a.ry-n.y));return this.moved=!!h||y>.026&&Math.max(Math.hypot(o.x,o.y),Math.hypot(n.x,n.y))>.055,this.value={id:t.index,bits:l,edge:h,released:a.bits&~l,x:o.x,y:o.y,rx:n.x,ry:n.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:d,dy:b,dt:r},t}};var Ir=i=>Math.max(-1,Math.min(1,i)),an="input,select,textarea,[contenteditable=true]",Fr=i=>i.pointerType==="touch"||i.pointerType==="pen"?"touch":"keyboard",$r=i=>Math.min(.64,Math.max(-.42,i)),nn=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function sn(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var vi=class{constructor(e,r){this.canvas=e;let t={signal:r};window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;this.using("keyboard");let l=this.isMenu();if((n.code==="F11"||n.code==="F3")&&n.preventDefault(),l&&n.target instanceof HTMLElement){if(n.target.matches(an)&&n.code!=="Escape"||(n.code==="Enter"||n.code==="Space")&&n.target.matches("button,a,summary"))return;n.code.startsWith("Arrow")&&n.preventDefault()}!l&&(nn.has(n.code)||it[n.code]||n.code==="Tab"||n.code==="Enter")&&n.preventDefault(),(!n.repeat||l&&n.code.startsWith("Arrow"))&&(this.unlock(),this.command(n.code),!l&&!this.isMenu()&&(this.keys.has(n.code)||this.push(it[n.code]),this.keys.add(n.code)))},t),window.addEventListener("keyup",n=>this.keys.delete(n.code),t),window.addEventListener("blur",()=>this.clear(),t),window.addEventListener("pointerdown",n=>{this.using(Fr(n)),this.unlock()},{...t,capture:!0});let s=0,a=0;e.addEventListener("pointerdown",n=>{this.isMenu()||this.pointer!==-1||(e.focus({preventScroll:!0}),e.setPointerCapture(n.pointerId),this.pointer=n.pointerId,s=n.clientX,a=n.clientY,n.button===1&&(n.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",n=>n.preventDefault(),t),e.addEventListener("pointermove",n=>{if(this.isMenu()||n.pointerId!==this.pointer)return;this.using(Fr(n));let l=n.clientX-s,h=n.clientY-a;s=n.clientX,a=n.clientY;let u=n.pointerType!=="mouse";u||n.buttons&2?(this.orbit+=l*(u?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=l*.0049*this.sensitivity,this.tilt=$r(this.tilt+(this.invert?-1:1)*h*(u?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=n=>{n.pointerId===this.pointer&&(this.pointer=-1,this.middle=!1)};for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,o,t);e.addEventListener("wheel",n=>{this.isMenu()||n.ctrlKey||(this.using("keyboard"),n.preventDefault(),this.zoom=Math.min(2,Math.max(-1.5,this.zoom+Math.sign(n.deltaY)*.3)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new pi;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;pressed=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;pointer=-1;stickId=-1;invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=[];middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.pointer>=0||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.device=e,this.deviceChange(e))}push(e){e&&(this.pressed&e||this.pressed&480&&e&480?this.queued.length<5&&this.queued.push(e):this.pressed|=e)}consume(){this.pressed=this.queued.shift()??0}touchButton(e,r){let t=(a,o,n)=>{let l=this.buttons.get(a);l!==o&&(this.touch.set(a,n),this.buttons.set(a,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(it[n]),o.classList.add("held"))};e.addEventListener("pointerdown",a=>{this.isMenu()||(a.preventDefault(),e.setPointerCapture(a.pointerId),t(a.pointerId,e,r))}),e.addEventListener("pointermove",a=>{if(!this.touch.has(a.pointerId))return;let o=document.elementFromPoint(a.clientX,a.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(a.pointerId,o,o.dataset.touch)});let s=a=>{if(!this.touch.has(a.pointerId))return;let o=this.buttons.get(a.pointerId);this.touch.delete(a.pointerId),this.buttons.delete(a.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let a of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(a,s)}joystick(e){let r=e.firstElementChild,t=a=>{let o=e.getBoundingClientRect(),n=(a.clientX-o.x-o.width*.5)/(o.width*.36),l=(a.clientY-o.y-o.height*.5)/(o.height*.36),h=ui(n,-l,.088,1.08);this.joyX=h.x,this.joyY=h.y,this.autoPush&&(h.y>.26&&(this.cruising=!0),h.y<-.16&&(this.cruising=!1));let u=Math.max(1,Math.hypot(n,l));r.style.transform="translate("+n/u*o.width*.296+"px,"+l/u*o.height*.296+"px)"};e.onpointerdown=a=>{this.stickId!==-1||this.isMenu()||(a.preventDefault(),this.stickId=a.pointerId,e.setPointerCapture(a.pointerId),t(a),e.classList.add("engaged"))},e.onpointermove=a=>{a.pointerId===this.stickId&&t(a)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,r.style.transform="",e.classList.remove("engaged")};let s=a=>{a.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=s}poll(e){if(document.hidden)return;let r=this.reader.poll(sn(),e),t=this.reader.value;if(this.actuator=r?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let s=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,r&&this.gamepad&&this.navigate(t);return}let o=0,n=0;if(r&&this.gamepad){for(let p=0;p<16;p++)if(W(s,p)&&(n|=or[p]),!(!Ct[p]||!W(t.edge&s,p))&&(this.command(p===13&&this.tracing()?"KeyP":Ct[p]),this.isMenu()))return;(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=$r(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(n&~this.priorPad)}this.priorPad=n;for(let p of this.keys)o|=it[p]||0;for(let p of this.touch.values())o|=it[p]||0;this.held=o|n|(this.middle?1:0);let l=(p,m)=>+(this.keys.has(p)||this.keys.has(m)),h=this.gamepad?t.x:0,u=this.gamepad?-t.y:0;this.turn=Ir((l("KeyD","ArrowRight")-l("KeyA","ArrowLeft")+h+this.joyX)*this.turnRate);let g=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=Ir(l("KeyW","ArrowUp")-l("KeyS","ArrowDown")+u+g),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,r){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:r,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.pressed=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.pointer=-1,this.queued.length=0,this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var te=(i,e,r)=>Math.min(r,Math.max(e,i)),bi=(i,e,r,t)=>i+(e-i)*(1-Math.exp(-r*t)),lr=i=>Math.atan2(Math.sin(i),Math.cos(i)),yi=class{yaw=0;y=0;arm=4.85;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,r,t,s,a=e.rider){let o=a[c.speed],n=this.first||t>.5;this.first=!1;let l=a[c.yaw]+r.orbit;this.yaw=n?l:this.yaw+lr(l-this.yaw)*(1-Math.exp(-t*(r.orbiting?26:this.reduced?11:14.7)));let h=this.yaw,u=a[c.y]+a[c.recoil_y];this.y=n?u:bi(this.y,u,a[c.vy]<0?12:16,t),this.boost=bi(this.boost,a[c.boosted],7,t);let g=4.85+r.zoom+o*.035+this.boost*.36+(s<1?1.19:0),p=-Math.sin(h),m=Math.cos(h),f=a[c.mode]===1||a[c.mode]===3||this.reduced?0:te(-p*a[c.grade_x]-m*a[c.grade_z],-.5,.5);this.grade=n?f:bi(this.grade,f,7,t);let v=.209+r.tilt-this.grade*.255,d=a[c.x]+a[c.recoil_x],b=a[c.z]+a[c.recoil_z],y=this.y+1.26,k=g,A=e.world;for(let H=0;H<8*e.count;H+=8){if(A[H]!==1&&A[H]!==6)continue;let B=0,x=k;for(let M=0;M<3;M++){let T=M===0?d:M===1?y:b,F=M===0?p:M===1?v:m,ee=A[H+4+M]*.5+.115,re=A[H+1+M]-T;if(Math.abs(F)<1e-4){if(Math.abs(re)>ee){x=-1;break}continue}let ae=(re-ee)/F,ve=(re+ee)/F;B=Math.max(B,Math.min(ae,ve)),x=Math.min(x,Math.max(ae,ve))}x>=B&&B>.1&&(k=Math.min(k,Math.max(.48,B-.12)))}this.arm=n?k:Math.min(k,bi(this.arm,k,8,t));let L=Math.max(y+v*this.arm,u+.32),S=Math.atan2(L-this.y-1.33,this.arm+1.28)+.022+.019*te(-a[c.vy]/10,0,1),N=(this.fov+(this.reduced?0:te(o*.32,0,8)+this.boost*5))*.01745329;return e.frame(d+p*this.arm,L,b+m*this.arm,h,S,s,N,36)}};function Dr(i,e,r,t){let s=e*i[3]+r*i[7]+t*i[11]+i[15],a=(e*i[0]+r*i[4]+t*i[8]+i[12])/s,o=(e*i[1]+r*i[5]+t*i[9]+i[13])/s;return{x:.5+a*.5,y:.5-o*.5,w:s}}var Br=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var vt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Ur=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],Hr=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var It=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],cr=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function Ft(i){let e=i.gates.length?i.kind===3||i.kind===4?"Visit and light "+i.gates.length+(i.gates.length===1?" mural":" murals"):"Pass "+i.gates.length+" gates in order":"",r=i.goal?cr[i.goal]+" \xD7 "+i.target.toLocaleString("en-US"):"";return[e,r].filter(Boolean).join("  /  ")}var xi=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function ki(i){let e=$[i];return[e.x,i===6?16:0,e.z+(i===6?93:97)]}var _t=(i,e)=>{let r=Br[i],t=r.markers.find(s=>s.kind===10&&s.id===e);return[t.x+r.x,t.y,t.z+r.z,6.4,e+1]},$t=Array.from({length:7},(i,e)=>[_t(e,0),_t(e,1),_t(e,2)]);function K(i,e,r,t=6.9,s=-1){let a=$[i];return[a.x+e,s,a.z+r,t,0]}var ln=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function cn(i,e){if(e===1)return ln[i].map(([s,a])=>K(i,s,a,7.8));let r=[80,61,42,21,0,-27,-52,-76,-101,-124],t=i===1||i===4;return r.slice(0,e===2?8:10).map((s,a)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][a]:t?-Math.min(5,a):0;return K(i,o,s,e===3?4.3:7)})}var hn=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],dn=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function wi(i,e,r,t,s,a,o,n=-1,l=-1){let[h,u,g=0,p=0,m=-1]=s,f=m===4?[_t(r,0)]:m===5?[_t(r,1)]:m===6?$t[r]:m>=0?cn(r,m):[];return{id:i,title:e,zone:r,speaker:t,line:a,ending:o,kind:h,seconds:u,goal:g,target:p,gates:f,start:ki(r),yaw:0,chapter:n,index:l}}var me=vt.flatMap(([,i,e],r)=>e.map(([t,s,a,o],n)=>{let l=[[0,n===0&&r===0?88:62,0,0,0],[2,85+r*4,0,0,1],[3,160,0,0,4],hn[i],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return wi("chapter-"+r+"-"+n,s,i,t,l[n],a,o,r,r*7+n)})),fn=[[K(6,0,64),K(6,0,106),K(1,0,-117),K(1,-4,-78),K(1,-4,-31),K(1,2,-8),K(1,3,37),K(1,0,77)],[K(1,0,79),K(1,-4,42),K(1,1,12),K(1,0,-46),K(1,0,-95),K(1,0,-122),K(1,-8,-97),K(1,-8,-30),K(1,-8,15),K(1,1,35),K(1,0,94),K(1,0,130),K(0,0,-100),K(0,0,-55),K(0,0,0),K(0,0,77)],[0,1,6].flatMap((i,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(r=>K(i,0,r,10)))];for(let i=0;i<3;i++){let[e,r,t,s]=Ur[i],a=wi("finale-"+i,r,[6,1,0][i],e,[i===1?7:10,[150,210,280][i],i===2?1:0,i===2?3e3:0],t,s,7,49+i);a.gates=fn[i],i===0&&(a.start=[0,16,-560],a.yaw=Math.PI),me.push(a)}var Ne=Hr.flatMap((i,e)=>i.map((r,t)=>{let s=dn[t].slice();s[3]&&(s[3]+=Math.floor((s[3]||0)*e*.085));let a=[9,2,6,5,3,10,7][e],o=xi[s[0]];return wi("side-"+e+"-"+t,r,e,a,s,o,"That one goes on the wall at "+$[e].local+". Come by any time to beat it.")})),Gr=[...me,...Ne];function Mi(i){let e=i.points[0],r=i.points[1],t=n=>(e[0]-n.x)**2+(e[2]-n.z)**2,s=$.findIndex(n=>t(n)===Math.min(...$.map(t))),a=0;for(let n of JSON.stringify(i))a=Math.imul(a,31)+n.charCodeAt(0)|0;let o=wi("custom-"+(a>>>0),i.name,s,0,[i.kind,i.seconds,i.kind===1?1:0,i.kind===1?i.target:0],xi[i.kind],"New ink on the route map.");return o.gates=i.points.slice(1).map(([n,l,h])=>[n,l,h,5.2,0]),o.start=e,o.yaw=Math.atan2(r[0]-e[0],e[2]-r[2]),o}function Li(i){if(!i||typeof i!="object")return!1;let e=i;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(r=>Array.isArray(r)&&r.length===3&&r.every(Number.isFinite)&&r[1]>=-4&&r[1]<=105&&$.some(t=>Math.abs(r[0]-t.x)<=144&&Math.abs(r[2]-t.z)<=144))}var un='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function Nr(i){return[...i.querySelectorAll(un)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function Si(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function Dt(i){let e=Nr(i),r=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];Si(r)}function jr(i,e){if(i instanceof HTMLSelectElement)return i.options.length&&(i.selectedIndex=(i.selectedIndex+e+i.length)%i.length,i.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(i instanceof HTMLInputElement&&(i.type==="range"||i.type==="number")){try{e>0?i.stepUp():i.stepDown()}catch{return!0}return i.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function hr(i,e,r){let t=Nr(i),s=document.activeElement;if(!t.includes(s)){Dt(i);return}if(e&&jr(s,e))return;let a=s.getBoundingClientRect(),o=a.left+a.width/2,n=a.top+a.height/2,l=1/0,h;for(let u of t){if(u===s)continue;let g=u.getBoundingClientRect(),p=g.left+g.width/2,m=g.top+g.height/2,f=(p-o)*e+(m-n)*r;if(f<3)continue;let v=Math.abs(e?m-n:p-o),d=e?Math.max(a.top-g.bottom,g.top-a.bottom,0):Math.max(a.left-g.right,g.left-a.right,0),b=d===0,y=f+.28*v+d*(2.7+Math.min(1.7,d/f))+(b?0:36);y<l&&(l=y,h=u)}h&&Si(h)}function pn(i){let e=document.activeElement;if(!i.contains(e)){Dt(i);return}if(e instanceof HTMLSelectElement){jr(e,1);return}e.click()}function Bt(i,e){(e.dx||e.dy)&&hr(i,e.dx,e.dy),W(e.edge,0)&&pn(i)}function Or(i,e,r){e&&(i.scrollTop+=e*r*Math.max(580,i.clientHeight*1.72))}function zi(i){let e=i.parentElement,r=document.createElement("span");r.className="aim-mark",r.setAttribute("aria-hidden","true"),e.append(r);let t=.5,s=.5;function a(){r.style.left=i.offsetLeft+i.offsetWidth*t+"px",r.style.top=i.offsetTop+i.offsetHeight*s+"px"}return a(),{move(o,n,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),s=Math.min(1,Math.max(0,s+n*l*.885)),a(),[t,s]},get x(){return t},get y(){return s}}}var Ti=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let r=e.target.closest("button")?.dataset.key;r!==void 0&&this.type(r)}}open(e,r){this.target=r,this.original=r.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",r=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+r.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),Si(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),Si(this.target),this.target=void 0)}type(e){let r=this.target;if(r){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?r.value=Array.from(r.value).slice(0,-1).join(""):e==="Clear"?r.value="":(r.maxLength<0||r.value.length<r.maxLength)&&(r.value+=e==="Space"?" ":e),r.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(W(e.edge,1)?this.close(!0):W(e.edge,9)?this.close():W(e.edge,2)?this.type("Delete"):W(e.edge,3)?this.type("Space"):Bt(this.root,e),!0):!1}};function Ai(i,e){let r=new TextEncoder().encode(JSON.stringify(e)),t="";for(let s of r)t+=String.fromCharCode(s);return"AC1-"+i+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function Ri(i,e){let r="AC1-"+i+"-",t=e.trim();if(!t.startsWith(r)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let s=atob(t.slice(r.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,a=>a.charCodeAt(0))))}var ge=i=>String(i).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function je(i){return Math.floor(i).toString().padStart(2,"0")}function bt(i){return Math.floor(i/60)+":"+je(Math.floor(i)%60)+"."+je(i%1*100)}function Ei(i){let e=Math.ceil(Math.max(0,i));return Math.floor(e/60)+":"+je(e%60)}var Zr=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],Vr=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],qr=["Anton","Barlow Condensed","Barlow"],Wr=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),dr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Ht(i){if(!i||typeof i!="object")return!1;let e=i;if(typeof e.name!="string"||e.name.length>28||!Wr(e.bg)||!dr(e.media,Vr.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let r=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(s=>s&&dr(s.tool,Zr.length)&&Wr(s.ink)&&Number.isFinite(s.size)&&s.size>0&&s.size<=88&&(!("text"in s)||typeof s.text=="string"&&s.text.length<=36)&&(!("font"in s)||dr(s.font,3))&&Array.isArray(s.coords)&&s.coords.length>=4&&s.coords.length%2===0&&(r+=s.coords.length)<=7200&&s.coords.every(a=>Number.isFinite(a)&&a>=-256&&a<=512)))}function mn(i,e,r,t,s){i.beginPath();for(let a=0;a<20;a++){let o=a*Math.PI/10-.19,n=a%2?.53:1;i.lineTo(e+Math.cos(o)*n*t,r+Math.sin(o)*n*s)}i.closePath(),i.fill()}function gn(i,e){let r=e.coords,[t,s,a,o]=r,n=a-t,l=o-s;switch(i.save(),i.fillStyle=i.strokeStyle=e.ink,i.lineWidth=e.size,i.lineCap="round",i.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(i.globalCompositeOperation="destination-out"),i.beginPath(),i.moveTo(t,s);for(let h=2;h<r.length;h+=2)i.lineTo(r[h],r[h+1]);i.stroke(),r.length===4&&Math.hypot(n,l)<1&&(i.beginPath(),i.arc(t,s,e.size*.5,0,2*Math.PI),i.fill());break;case 2:i.beginPath(),i.ellipse(t,s,Math.abs(n)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),i.fill();break;case 3:i.fillRect(t,s,n||e.size*2,l||e.size*2);break;case 4:mn(i,t,s,Math.abs(n)||e.size*2,Math.abs(l)||e.size*2);break;case 5:i.translate(t,s),i.scale((Math.abs(n)||e.size)/32,(Math.abs(l)||e.size)/32),i.beginPath(),i.moveTo(7,-39),i.lineTo(-30,9),i.lineTo(-3,7),i.lineTo(-16,47),i.lineTo(30,-11),i.lineTo(6,-8),i.lineTo(26,-39),i.fill();break;case 6:i.translate(t,s),i.rotate(Math.abs(n)>8?Math.atan2(l,n):0),i.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+qr[e.font||0]+'"',i.textAlign="center",i.textBaseline="middle",i.fillText(e.text||"AC",0,0,242);break}i.restore()}function Ut(i,e){let r=i.getContext("2d"),t=i.width/256;r.save(),r.resetTransform(),r.scale(t,t),r.clearRect(0,0,256,256),r.fillStyle=e.bg,r.fillRect(0,0,256,256);let s=document.createElement("canvas");s.width=s.height=i.width;let a=s.getContext("2d");a.scale(t,t);for(let o of e.layers)if(o.visible){a.clearRect(0,0,256,256);for(let n of o.marks)gn(a,n);e.media===1&&(r.shadowColor="#fff",r.shadowBlur=t*3.8),e.media===4&&(r.shadowColor="#03edff",r.shadowBlur=t*9),r.drawImage(s,0,0,256,256)}if(r.shadowBlur=0,e.media===2){r.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let n=1;n<256;n+=4)r.beginPath(),r.arc(o,n,1.2,0,7),r.fill()}else if(e.media===3||e.media===5){r.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)r.fillRect(0,o,256,2)}else e.media===6&&(r.strokeStyle="#ffeb17",r.lineWidth=7,r.setLineDash([12,6]),r.strokeRect(6,6,244,244));r.restore()}function Ci(i=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][i%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][i%7],media:i%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:i%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1}]}]}}var Pi=(i,e)=>i.map((r,t)=>`<option value="${t}" ${t===e?"selected":""}>${ge(r)}</option>`).join("");function Qr(i,e,r,t,s){let a=structuredClone(e),o=a.layers.length-1,n=0,l,h="#fff6e4",u=14,g="PRISM",p=1,m=[],f=[],v=()=>{m.push(structuredClone(a)),m.length>36&&m.shift(),f.length=0};i.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${ge(a.name)}"><select aria-label="Style">${Pi(Vr,a.media)}</select></div>
  <div class="ink-tools">${Zr.map((z,E)=>`<button data-tool="${E}">${z}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${Pi(qr,p)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${h}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${fr.map((z,E)=>`<button data-color="${Gt(z)}" title="${_i[E]}" aria-label="${_i[E]}" style="background:${Gt(z)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let d=z=>i.querySelector(z),b=d("canvas"),y=d("output"),k=d("textarea"),A=d("[type=color]"),L=d('[aria-label="Print name"]'),S=d(".layers"),N=d("[aria-label=Style]"),H=d(".library");H.innerHTML=Pi([...r.map(z=>z.name),...Array.from({length:7},(z,E)=>"Sample \u2022 "+Ci(E).name)],0);let B=()=>{o=Math.min(o,a.layers.length-1),S.innerHTML=Pi(a.layers.map((z,E)=>"Layer "+(E+1)+(z.visible?"":" (hidden)")),o),L.value=a.name,N.value=String(a.media),d("[data-ink=visible]").textContent=a.layers[o].visible?"Hide":"Show",d(".words").hidden=n!==6;for(let z of i.querySelectorAll("[data-tool]"))z.setAttribute("aria-pressed",String(Number(z.dataset.tool)===n));for(let z of i.querySelectorAll("[data-color]"))z.setAttribute("aria-pressed",String(z.dataset.color===h));d("[data-ink=undo]").disabled=!m.length,d("[data-ink=redo]").disabled=!f.length,Ut(b,a)};L.oninput=()=>a.name=L.value,N.onchange=()=>{v(),a.media=+N.value,B()},A.oninput=()=>{h=A.value,B()},S.onchange=()=>{o=+S.value,B()};let x=d("[type=range]");x.oninput=()=>u=+x.value;let M=d("[aria-label=Caption]");M.oninput=()=>g=M.value;let T=d("[aria-label=Font]");T.onchange=()=>p=+T.value;let F=z=>{let E=b.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(z.clientX-E.left)/E.width))),Math.max(-48,Math.min(304,Math.round(256*(z.clientY-E.top)/E.height)))]},ee=zi(b),re=-1,ae=z=>{if(l)return;let E=a.layers[o];if(!E.visible){y.textContent="Show this layer to draw on it.";return}if(E.marks.length>=200||a.layers.flatMap(_=>_.marks).reduce((_,Z)=>_+Z.coords.length,0)>6300){y.textContent="This sheet is full. Try undoing a stroke.";return}v(),l={tool:n,ink:h,size:u,coords:[...z,...z]},n===6&&(l.text=g,l.font=p),E.marks.push(l),Ut(b,a)},ve=([z,E])=>{if(!l)return;let _=l.coords;if(l.tool===0||l.tool===7){if(_.length>=840||Math.hypot(z-_[_.length-2],E-_[_.length-1])<1.3)return;_.push(z,E)}else _[2]=z,_[3]=E;Ut(b,a)},P=()=>{re=-1,l=void 0,B()};return b.onpointerdown=z=>{z.preventDefault(),!l&&(b.setPointerCapture(z.pointerId),re=z.pointerId,ae(F(z)))},b.onpointermove=z=>{re===z.pointerId&&ve(F(z))},b.onlostpointercapture=z=>{re===z.pointerId&&P()},i.querySelector(".workshop").onclick=async z=>{let E=z.target.closest("button");if(!E||l)return;E.dataset.tool&&(n=+E.dataset.tool),E.dataset.color&&(A.value=h=E.dataset.color);let _=E.dataset.ink;if(_==="save"){a.name=a.name.trim()||"Bay print",Ht(a)?s(a):y.textContent="This print is too large to save. Undo a few strokes.";return}if(_==="code"){let q=d(".exchange");q.hidden=!q.hidden,q.hidden||(k.value=Ai("art",a),k.select())}if(_==="copy"){k.select();try{await navigator.clipboard.writeText(k.value),y.textContent="Art code copied."}catch{y.textContent="Use Copy on the selected code."}}if(_==="paste")try{let q=Ri("art",k.value);if(!Ht(q))throw Error();v(),a=q,o=a.layers.length-1,y.textContent="Print loaded."}catch{y.textContent="That art code is invalid or incomplete."}if(_==="open"&&(v(),a=structuredClone(r[+H.value]||Ci(+H.value-r.length)),o=a.layers.length-1),_==="undo"&&m.length&&(f.push(a),a=m.pop()),_==="redo"&&f.length&&(m.push(a),a=f.pop()),_==="fill"&&(v(),a.bg=h),_==="clear"&&(v(),a.layers[o].marks=[]),_==="visible"){v();let q=a.layers[o];q.visible=!q.visible}_==="add"&&a.layers.length<6&&(v(),a.layers.push({visible:!0,marks:[]}),o=a.layers.length-1),_==="delete"&&a.layers.length>1&&(v(),a.layers.splice(o,1));let Z=_==="up"?1:_==="down"?-1:0;Z&&a.layers[o+Z]&&(v(),a.layers.splice(o+Z,0,a.layers.splice(o,1)[0]),o+=Z),B()},B(),z=>{let E=ee.move(z.rx,z.ry,z.dt*(z.lt>.2?.24:1)).map(_=>Math.round(_*256));re===-1&&(W(z.edge,7)&&ae(E),l&&(W(z.bits,7)?ve(E):P()),W(z.edge,2)&&d("[data-ink=undo]").click(),W(z.edge,3)&&d("[data-ink=save]").click())}}var Nt={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},fr=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],_i=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],Re=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],Xr={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},vn=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function at(i){return Xr[i]||_i}var Kr=Re.reduce((i,[e])=>i+at(e).length,0),Gt=i=>"#"+i.toString(16).padStart(6,"0");function ur(i,e){if(i==="skin")return vn[e];if(!Xr[i])return fr[e]}function nt(i,e){if(i==="skin"||i==="expression"||i==="eyes"||i==="style"||e<3||i==="graphic"&&e===15)return 0;let r=Re.findIndex(([t])=>t===i);return Math.max(1,Math.round((e-2)*(.89+r%5*.27)+r%3))}function Fi(){return{v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Nt},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Yr="afterglow-circuit:1",Ii=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),yt=class{data=Fi();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let r=this.storage.getItem(Yr);if(!r){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}let t=JSON.parse(r);if(t.v!==1)throw Error("This save was written by a different version.");let s=Fi();for(let a of["skater","total","best","far","minutes","latestZone","lastTrack"])Number.isFinite(t[a])&&t[a]>=0&&(s[a]=t[a]);if(ye[s.skater]||(s.skater=0),(s.latestZone>6||!Number.isInteger(s.latestZone))&&(s.latestZone=0),Array.isArray(t.chips)&&(s.chips=Array.from(new Set(t.chips.filter(a=>Number.isInteger(a)&&a>=0&&a<126)))),Array.isArray(t.visits)&&(s.visits=t.visits.filter(a=>Number.isInteger(a)&&a>=0&&a<7)),Array.isArray(t.seen)&&(s.seen=t.seen.filter(a=>typeof a=="string")),Array.isArray(t.courses)&&(s.courses=t.courses.filter(Li).slice(-16)),Array.isArray(t.designs)&&(s.designs=t.designs.filter(Ht).slice(-12)),Ii(t.murals)&&(s.murals=Object.fromEntries(Object.entries(t.murals).filter(([a,o])=>Number.isInteger(+a)&&+a>=0&&+a<21&&Ht(o)))),Ii(t.outfits)&&(s.outfits=t.outfits),Ii(t.records)&&(s.records=t.records),Ii(t.settings))for(let a of Object.keys(Nt)){let o=t.settings[a];typeof Nt[a]==typeof o&&(typeof o!="number"||Number.isFinite(o))&&Object.assign(s.settings,{[a]:o})}s.story=!!t.story,this.data=s}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Yr,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=me.findIndex(r=>!this.data.records[r.id]);return e<0?me.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(Ve),r=ye[this.active],t=r.colors;for(let[l,h]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[V[h]]=t[l];e[V.style]=r.fit[0],e[V.hat]=r.fit[1],e[V.bag]=r.fit[2],e[V.build]=r.fit[3],e[V.graphic]=this.active%8,e[V.trail]=t[5],e[V.gloves]=t[6];let[s,a,o,n]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[V.person]=this.active,e[V.cut]=s,e[V.hem]=a,e[V.expression]=o,e[V.pins]=n,(this.active===0||this.active===5)&&(e[V.shirt]=1447216),[0,7,10].includes(this.active)||(e[V.phones]=0),e[V.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[V.gear]=3);for(let[l]of Re){let h=this.data.outfits[this.active]?.[l];Number.isInteger(h)&&h>=0&&h<at(l).length&&this.rep>=nt(l,h)&&(e[V[l]]=ur(l,h)??h)}return e}apply(e,r){r.set(this.look);let[t,s,a,o,n,l]=ye[this.active].stats;e[c.push]=t,e[c.steer]=s,e[c.lift]=a,e[c.glide]=o,e[c.style]=n,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,r)=>[0,1,2].reduce((t,s)=>t|(this.data.murals[r*3+s]?1<<s:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var mr=[[c.x,32],[c.y,128],[c.z,32],[c.speed,384],[c.vy,384],[c.lean,5e3],[c.balance,5e3],[c.effort,8e3],[c.squash,8e3],[c.bail,8e3],[c.thrust,8e3],[c.nx,8e3],[c.nz,8e3],[c.grade_x,4e3],[c.grade_z,4e3],[c.recoil_x,5e3],[c.recoil_y,5e3],[c.recoil_z,5e3],[c.trick_left,4e3],[c.pose_time,4e3],[c.blend,16e3],[c.from_nx,8e3],[c.from_nz,8e3],[c.from_vy,384],[c.from_squash,8e3],[c.from_left,4e3],[c.from_duration,4e3],[c.prev_grade_x,4e3],[c.prev_grade_z,4e3]],gr=[c.yaw,c.stride,c.spin,c.flip,c.from_yaw,c.from_turn,c.from_flip,c.from_stride,c.wheel_angle],$i=[c.mode,c.trick,c.ledge,c.from_mode,c.from_trick],st=mr.length+gr.length+$i.length,Jr=Math.PI*2,Di=20,pr=1440*Di*st,ta=i=>i-Jr*Math.round(i/Jr),ea=i=>i?.version===2&&i.frames instanceof Int16Array&&i.frames.length>=st&&i.frames.length<=pr&&i.frames.length%st===0&&i.outfit instanceof Uint32Array&&i.outfit.length===Ve.length&&i.outfit[V.person]<12&&i.outfit[V.style]<12&&i.outfit[V.build]<4&&(i.hz===10||i.hz===Di)&&i.duration>0&&Number.isFinite(i.duration),Bi=class{frames=new Int16Array(st*Di*24);n=0;append(e){if(this.n>=pr)return;if(this.n===this.frames.length){let s=new Int16Array(Math.min(pr,this.n*2));s.set(this.frames),this.frames=s}let r=this.frames,t=this.n;for(let[s,a]of mr)r[t++]=Math.min(32767,Math.max(-32767,Math.round(e[s]*a)));for(let s of gr)r[t++]=Math.round(ta(e[s])*8192);for(let s of $i)r[t++]=e[s];this.n=t}clip(e,r){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:r,hz:Di}}};function bn(i,e,r){let t=i.frames,s=Math.max(0,e*i.hz),a=Math.floor(s),o=a*st,n=o+st;if(o>=t.length||e>i.duration)return!1;n>=t.length&&(n=o);let l=s-a;(Math.abs(t[o]-t[n])>108||Math.abs(t[o+1]-t[n+1])>480||Math.abs(t[o+2]-t[n+2])>108)&&(l=0),r[c.age]=e;let h=st-$i.length,u=t[o+h]!==t[n+h];for(let[g,p]of mr)r[g]=(t[o]+(t[n]-t[o])*l)/p,u&&g===c.blend&&(r[g]=1-l+t[n]/p*l),o++,n++;for(let g of gr)r[g]=t[o]/8192+ta((t[n]-t[o])/8192)*l,o++,n++;for(let g of $i)r[g]=t[u&&l>0||l>.5?n:o],o++,n++;return!0}var yn;function ia(){return yn??=new Promise((i,e)=>{let r=indexedDB.open("afterglow-runs",1);r.onupgradeneeded=()=>r.result.createObjectStore("tapes"),r.onsuccess=()=>i(r.result),r.onerror=()=>e(r.error),r.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function xn(i){let e=await ia();return new Promise((r,t)=>{let s=e.transaction("tapes").objectStore("tapes").get(i);s.onsuccess=()=>r(s.result),s.onerror=()=>t(s.error)})}async function kn(i,e){let r=await ia();return new Promise((t,s)=>{let a=r.transaction("tapes","readwrite");a.oncomplete=()=>t(),a.onabort=()=>s(a.error),a.objectStore("tapes").put(e,i)})}var Ui=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new Bi;serial=0;look;pose=new Float32Array(be);current;recent;write;open(e,r,t){let s=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let a=n=>n&&this.serial===s&&ea(n)&&Math.abs(n.duration-t)<.001?(this.current=n,new Uint32Array(this.k.e.memory.buffer,this.look,Ve.length).set(n.outfit),!0):!1;if(this.recent?.id===e&&a(this.recent.clip))return;let o=()=>{if(this.serial===s)try{let n=r.storage?.getItem("afterglow:ghost:"+e);if(!n||n.length>7e5)return;let l=JSON.parse(n);if(!Array.isArray(l)||l.length>89e3||l.length%5||!l.every(Number.isFinite))return;let h=new Float32Array(be),u=new Bi;for(let g=0;g<l.length;g+=5)h[c.x]=l[g]/50,h[c.y]=l[g+1]/50,h[c.z]=l[g+2]/50,h[c.yaw]=l[g+3]/100,h[c.mode]=l[g+4],g>0&&(h[c.speed]=Math.min(33,Math.hypot(l[g]-l[g-5],l[g+2]-l[g-3])/5)),h[c.stride]+=h[c.speed]*.086,u.append(h);a({...u.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){o();return}xn(e).then(n=>{a(n)||o()}).catch(o)}save(e,r,t){let s=this.tape.clip(this.k.outfit,t);ea(s)&&(this.recent={id:e,clip:s},!(typeof indexedDB>"u")&&(this.write=kn(e,s).then(()=>r.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{r.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,r,t){let s=this.pose;if(!this.current||!bn(this.current,t,s))return!1;let a=s[c.x],o=s[c.y],n=s[c.z],l=Math.hypot(a-r[c.x],o-r[c.y],n-r[c.z]);if(l<.73||l>94)return!1;let h=this.k.figure(s,this.look,l<16?1:0),u=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let g=0;g<h.length;g+=20)h[g+15]=24,h[g+18]=u;return e.add(h),l>1.45&&e.part(21,a,o+2.52,n,.34,.34,.15,7667711,12,t*3.5),!0}};var wn=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function Hi(i,e){return wn[i]?.[e-2]}var Mn=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],Gi=class{constructor(e,r){this.k=e;this.player=r;this.ghost=new Ui(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return Hi(e.zone,this.gate[4])}approach(e=this.approachStep){let r=this.event,t=this.guide?.via[e];if(!r||!t)return;let s=$[r.zone];return[s.x+t[0],t[2]??0,s.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,Ki.length)}get pending(){return this.event!==void 0&&this.state[D.launch]===0}get gate(){return this.event?.gates[this.state[D.reached]]}start(e,r=!1){this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=r;let t=this.state;t.set(Ki),t[D.kind]=e.kind,t[D.goal]=e.goal,t[D.target]=e.target,t[D.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[D.pressure]=this.player.settings.difficulty,t[D.rhythm]=ke[e.zone+7].bpm,t[D.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[D.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let s=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,s.length).set(s),this.count=e.gates.length;let a=this.player.data.records[e.id];this.ghost.open(e.id,this.player,this.count?a?.time:void 0),(r||e.kind===5)&&a&&a.time>0&&(t[D.limit]=a.time)}chip(e){this.newChips.add(e),this.state[D.chips]=this.newChips.size}tick(e,r){if(!this.event)return;let t=this.state;if(r&&(t[D.launch]=1),!t[D.launch])return;let s=t[D.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[D.reached]>s){this.approachStep=0;let a=t[D.elapsed],o=this.player.data.records[this.event.id]?.splits?.[s];this.splits[s]=a,o&&Number.isFinite(o)&&(this.gap=a-o,this.gapUntil=a+2)}t[D.reached]>s&&t[D.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let r=this.state;if(!r[D.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,s=r[D.outcome]===1,a=r[D.elapsed],o=Math.floor(this.k.rider[c.bank]),n=r[D.best_chain],l=t.records[e.id],h=s&&(!l||(e.gates.length>0?a<l.time:o>l.score)),u=this.player.rep;return h&&(t.records[e.id]={score:o,time:a,chain:n,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,a)),s&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:s,personal:h,why:s?e.ending:Mn[-r[D.outcome]-1],elapsed:a,score:o,chain:n,rep:this.player.rep-u}}describe(){let e=this.event,r=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,r[D.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+cr[e.goal]+" "+Math.floor(r[D.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-r[D.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(r[D.alert]*100)+"%"),t}draw(e,r,t,s=0){if(!this.event)return;let a=this.state,o=this.event,n=this.guide;if(n&&this.gate){let l=this.gate;Math.hypot(l[0]-r[c.x],l[2]-r[c.z])<12&&Math.abs(l[1]-r[c.y])<3.5&&(this.approachStep=n.via.length);for(let u=this.approachStep;u<n.via.length;u++){let[g,p,m]=this.approach(u);Math.hypot(g-r[c.x],m-r[c.z])<6.4&&Math.abs(r[c.y]-p)<6&&(this.approachStep=u+1)}let h=this.approach();if(h){let[u,g,p]=h,m=this.approach(this.approachStep+1)??l,f=Math.atan2(u-m[0],p-m[2]);for(let v of[-1,1]){let d=v*.43;e.part(0,u+Math.cos(f)*d,g+.53+.13*Math.sin(t*3),p-Math.sin(f)*d,1.36,.23,.36,3866603,12,f-v*.79)}e.part(7,u,g+.095,p,3,.46,3,3866603,12)}}for(let l=a[D.reached];l<Math.min(o.gates.length,a[D.reached]+3);l++){let[h,u,g]=o.gates[l],p=l===a[D.reached],m=u===-1?o.zone===6&&g<-475&&g>-675?16:0:u,f=p?16772096:2157311,v=Math.atan2(r[c.x]-h,r[c.z]-g),d=p?1.5:.79,b=m+2.1+Math.sin(t*4+l)*.21;if(e.part(21,h,b,g,d,d,.39,f,12,v,0,t*.88),e.part(7,h,m+.115,g,p?5.2:3.2,.52,p?5.2:3.2,f,12),p){for(let y of[-1,1])e.part(5,h+Math.cos(v)*y*2.77,m+1.87,g-Math.sin(v)*y*2.77,.09,3.78,.09,f,12);e.part(7,h,b,g,3.15,2.1,3.15,f,12,v,Math.PI/2)}}if(o.kind===7){let l=a[D.drone_x],h=a[D.drone_z],u=r[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,u,h,1.57,.73,.97,3418183),e.part(4,l,u,h,1.22,.24,1.22,16716604,12);for(let g of[-1,1])e.part(7,l+g,u+.16,h,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,r,a[D.elapsed]+Math.min(0,Math.max(-1/120,s)))}};var Ni=class{constructor(e,r){this.city=e;this.run=r}city;run;tiles=new Map;tile(e){let r=e.data.index,t=$[r];if(this.tiles.has(r))return this.tiles.get(r);let s=document.createElement("canvas");s.width=s.height=864;let a=s.getContext("2d");a.scale(3,3),a.translate(144-t.x,144-t.z),a.fillStyle="#373655",a.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let n of[0,1,2])for(let l=0;l<o.length;l+=8){let[h,u,g,p,m,f,v]=o.subarray(l,l+7);if(h>6||h===0||m*v>42800&&h!==3)continue;let d=h===3;if(n===(d?2:h===1?0:1))if(a.beginPath(),d)a.strokeStyle="#f4b724",a.lineWidth=.88,a.moveTo(u,p),a.lineTo(m,v),a.stroke();else if(h===1){if(g+f/2<.02)continue;a.fillStyle=f<1?"#494b71":f<4?"#807c9f":"#141431",a.fillRect(u-m/2,p-v/2,m,v),a.lineWidth=.37,a.strokeStyle="#8886ad",a.strokeRect(u-m/2,p-v/2,m,v)}else a.fillStyle=h===5?"#fff179":h===2?"#c070a0":"#687da7",a.fillRect(u-m/2,p-v/2,m,v)}return a.strokeStyle=t.color,a.lineWidth=.65,a.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(r,s),s}draw(e,r,t,s,a=-1,o){let n=e.getContext("2d"),l=e.width/2,h=a<0,u=h?r[c.x]:$[a].x,g=h?r[c.z]:$[a].z;n.save(),n.fillStyle="#0b5383",n.fillRect(0,0,e.width,e.height),n.translate(l,l),n.rotate(-s),n.scale(l/t,l/t),n.translate(-u,-g);let p=t/80,m=this.run.player,f=this.run.event;for(let v of this.city.zones.values()){let d=$[v.data.index];Math.abs(d.x-u)>144+t*1.5||Math.abs(d.z-g)>144+t*1.5||n.drawImage(this.tile(v),d.x-144,d.z-144,288,288)}for(let v of this.city.zones.values())for(let d of v.spots){if(Math.abs(u-d.x)>t*1.5||Math.abs(g-d.z)>t*1.5)continue;let b=d.zone*18+d.id;if(d.type===10){let y=m.data.murals[d.zone*3+d.id];n.save(),n.translate(d.x,d.z),n.rotate(.7854),n.lineWidth=p*1.1,n.strokeStyle="#0e1329",n.fillStyle=y?"#61ff82":"#16f8ed",n.fillRect(-p*4,-p*4,p*8,p*8),n.strokeRect(-p*4,-p*4,p*8,p*8),y||(n.fillStyle="#0e1329",n.fillRect(-1.81*p,-1.81*p,3.62*p,3.62*p)),n.restore()}else(f?.goal===11?this.run.newChips.has(b):m.data.chips.includes(b))||(n.fillStyle=d.type===12?"#fc62ca":"#fbfcfe",n.beginPath(),n.arc(d.x,d.z,p*(d.type===12?2.38:1.77),0,Math.PI*2),n.fill())}if(f){let v=this.run.state[D.reached];n.beginPath(),n.moveTo(r[c.x],r[c.z]);let d=this.run.guide;if(d){for(let y=this.run.approachStep;y<d.via.length;y++){let[k,,A]=this.run.approach(y);n.lineTo(k,A)}n.strokeStyle="#57ffe5",n.lineWidth=p*1.6,n.setLineDash([p*3,p*2]),n.stroke(),n.setLineDash([]);let b=this.run.approach(d.via.length-1);n.beginPath(),n.moveTo(b&&this.run.approach()?b[0]:r[c.x],b&&this.run.approach()?b[2]:r[c.z])}for(let b=v;b<f.gates.length;b++)n.lineTo(f.gates[b][0],f.gates[b][2]);n.strokeStyle="#ffef54",n.lineWidth=p*1.45,n.setLineDash([p*3,p*2]),n.stroke(),n.setLineDash([]);for(let b=v;b<f.gates.length;b++){let y=f.gates[b];n.beginPath(),n.arc(y[0],y[2],p*(b===v?5:2.4),0,Math.PI*2),n.fillStyle=b===v?"#ffeb00":"#38ccff",n.fill()}f.kind===7&&(n.fillStyle="#ff252e",n.beginPath(),n.arc(this.run.state[D.drone_x],this.run.state[D.drone_z],4*p,0,Math.PI*2),n.fill())}else o&&(n.beginPath(),n.arc(o[0],o[2],4.7*p,0,Math.PI*2),n.fillStyle="#ffea04",n.fill());n.translate(r[c.x],r[c.z]),n.rotate(r[c.yaw]),n.scale(p,p),n.beginPath(),n.moveTo(0,-11),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.lineJoin="round",n.strokeStyle="#111127",n.lineWidth=3,n.stroke(),n.fillStyle="#ffeb00",n.fill(),n.restore()}};function Ke(i,e,r=1){let t=i.createGain();return t.gain.value=r,t.connect(e),t}var ji=class{constructor(e,r){this.player=e;this.index=this.zone=r}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let r=this.ctx=new AudioContext({latencyHint:"interactive"}),t=r.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(r.destination),this.effects=Ke(r,t,0),this.music=Ke(r,t,0);let s=Ke(r,this.music,.84),a=r.createBiquadFilter();a.type="highpass",a.frequency.value=740;let o=r.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=Ke(r,this.music,0),this.ambience=Ke(r,this.music,0);let n=r.createDelay(.5);n.delayTime.value=.18;let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=790,s.connect(a).connect(o).connect(this.lift),s.connect(n).connect(l).connect(this.ambience),this.analyze=r.createAnalyser(),this.analyze.fftSize=128,s.connect(this.analyze),this.decks=[0,1].map(()=>{let f=new Audio;f.preload="none",f.setAttribute("playsinline","");let v=Ke(r,s,0);return r.createMediaElementSource(f).connect(v),f.onended=()=>{f===this.decks[this.side].media&&this.next(1,!1)},{media:f,volume:v}});let h=this.noise=r.createBuffer(1,2*r.sampleRate,r.sampleRate),u=h.getChannelData(0),g=317;for(let f=0;f<u.length;f++)g=Math.imul(g,1664525)+1013904223>>>0,u[f]=(g/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*f/r.sampleRate));let p=r.createBufferSource();p.buffer=h,p.loop=!0;let m=this.rumble=r.createBiquadFilter();m.type="bandpass",m.Q.value=1.8,this.wheels=Ke(r,this.effects,0),p.connect(m).connect(this.wheels),p.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let r=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:r.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:r.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,r,t=!1){!t&&e===this.zone&&r===this.task||(this.zone=e,this.task=r,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(r?7:this.player.lights[e]===7?14:0))))}next(e,r=!0){r&&(this.manual=!0),this.tune(r||this.manual?(this.index+ke.length+e)%ke.length:(this.index+7)%ke.length)}tune(e,r=!1){if(e===this.index&&!r&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let s=this.decks[this.side];this.side=1-this.side;let a=this.decks[this.side],o=ke[e];a.media.src=we("../radio/"+o.file+".mp3"),a.volume.gain.cancelScheduledValues(t.currentTime),a.volume.gain.setValueAtTime(0,t.currentTime);let n=this.side,l=++this.session;a.media.play().then(()=>{if(this.stopped||l!==this.session)return;let h=t.currentTime,u=r?.36:1.35;a.volume.gain.linearRampToValueAtTime(1,h+u),s.volume.gain.cancelScheduledValues(h),s.volume.gain.setValueAtTime(s.volume.gain.value,h),s.volume.gain.linearRampToValueAtTime(0,h+u),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&s.media.pause()},(u+.12)*1e3)}).catch(h=>{this.stopped||l!==this.session||n!==this.side||h.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,r,t,s=!1,a=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let n=Ke(o,this.effects,0),l=o.currentTime;if(n.gain.linearRampToValueAtTime(.001,l),n.gain.linearRampToValueAtTime(r,l+.007),n.gain.exponentialRampToValueAtTime(1e-4,l+t),s){let h=o.createOscillator();h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(e*a,l+t),h.connect(n),h.start(l),h.stop(l+t+.01)}else{let h=o.createBufferSource();h.buffer=this.noise;let u=o.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.value=e,u.frequency.exponentialRampToValueAtTime(e*a,l+t),h.connect(u).connect(n),h.start(l,Math.random()),h.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,r,t,s){let a=this.ctx;if(!a||this.fault||this.stopped||a.state!=="running")return;let o=a.currentTime,n=e[c.mode],l=te(e[c.speed]/26,0,1),h=n!==1&&n!==6;this.wheels.gain.setTargetAtTime(h?l*(n===2?.25:n===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(n===2?2630:n===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(s*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let u=this.decks[this.side].media;this.decks[1-this.side].media!==u&&u.duration-u.currentTime<1.68&&!u.paused&&this.next(1,!1),this.tempo+=r,h&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var Oi=class{constructor(e,r,t){this.hud=e;this.chase=r;let s=this.panel;s.id="photo",s.hidden=!0,s.setAttribute("aria-label","Photo mode"),e.host.append(s);let a=e.input.canvas;a.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.pointer=o.pointerId,this.lastX=o.clientX,this.lastY=o.clientY,a.setPointerCapture(o.pointerId),a.focus()}},{signal:t}),a.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),a.addEventListener("pointermove",o=>{if(!this.active||o.pointerId!==this.pointer)return;let n=(o.clientX-this.lastX)/a.clientWidth,l=(o.clientY-this.lastY)/a.clientHeight;this.lastX=o.clientX,this.lastY=o.clientY,o.buttons&2||o.shiftKey?(this.pan=te(this.pan-n*this.range*1.4,-12,12),this.lift=te(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=n*5.1,this.pitch=te(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),a.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=te(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),s.oninput=o=>{let n=o.target;if(n.dataset.param&&(Object.assign(this,{[n.dataset.param]:+n.value}),this.sync()),n.name==="weather"&&(this.weather=+n.value,this.dirty=!0),n.name==="subject"&&(this.subject=n.checked,this.dirty=!0),n.dataset.effect!==void 0){let l=1<<Number(n.dataset.effect);this.flags=n.checked?this.flags|l:this.flags&~l,this.dirty=!0}},s.onclick=o=>{let n=o.target.closest("button")?.dataset.photo;n==="close"&&this.exit(),n==="capture"&&this.capture(),n==="reset"&&this.open(),n==="grid"&&s.classList.toggle("thirds"),n==="hide"&&this.toggle(),n==="lens"&&s.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,r=this.hud,t=r.hints.run.player;r.radio.pause(!0),r.input.clear(),r.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=te(this.chase.arm,.9,14),this.yaw=this.chase.yaw,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let s=(a,o,n,l,h)=>`<label>${a} <input aria-label="${a}" type="range" data-param="${o}" min="${n}" max="${l}" step="${h}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${$[r.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${s("Distance","range",.75,45,.05)}${s("Height","lift",-1.5,15,.05)}${s("Pan","pan",-12,12,.05)}
    ${s("Field of view","fov",20,96,1)}${s("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${zt.map((a,o)=>`<label>${a}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),r.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let r=e.dataset.param,t=this[r];e.value=String(t),e.nextElementSibling.textContent=r==="fov"?t+"\xB0":r==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=oe(11,"Orbit")+oe(6,"Out")+oe(7,"In")+oe(2,"Save")+oe(3,"Hide")+oe(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Tap to restore hidden controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(W(e.edge,1)||W(e.edge,9)){this.exit();return}W(e.edge,2)&&this.capture(),W(e.edge,3)&&this.toggle(),W(e.edge,8)&&this.open(),W(e.edge,5)&&this.panel.classList.toggle("with-lens"),W(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||Bt(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=te(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=te(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=te(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=te(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,r,t,s){let a=e.rider,o=Math.cos(this.yaw),n=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),h=a[c.x]-n*l+o*this.pan,u=a[c.z]+o*l+n*this.pan,g=a[c.y]+this.lift+this.range*Math.sin(this.pitch),p=e.frame(h,g,u,this.yaw,this.pitch,r,this.fov*Math.PI/180,Math.max(27,this.range*2));return p[40]=[t,0,.6,.48,1][this.weather],p[41]=[s,0,0,1,0][this.weather],p[42]=p[43]=0,p}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,r=t=>{let s=this.panel.querySelector("[role=status]");s&&(s.textContent=t)};r("Printing\u2026"),e.toBlob(t=>{if(!t){r("Could not save this frame.");return}let s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="prism-bay-"+Date.now()+".png",a.click(),r("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(s),6e3)},"image/png")}};function ra(){let i=(r,t,s)=>`<i data-pad="${r}" style="left:${t/3.8}%;top:${s/2.1}%">${se(r)}</i>`,e=r=>{let t=Xe[r];return`<span>${se(t.pad)} ${r}</span>`};return`<div class="diagram">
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
 </div><div class="face-guide">${e("jump")}${e("spin")}${e("grab")}${e("flip")}</div>`}function aa(i,e){for(let r of i.querySelectorAll("[data-pad]")){let t=+r.dataset.pad;if((e.edge|e.released)&1<<t&&r.classList.toggle("down",W(e.bits,t)),t===10||t===11){let[s,a]=t===10?[e.x,e.y]:[e.rx,e.ry],o=s*32+"% "+a*32+"%";r.style.translate!==o&&(r.style.translate=o)}}}var xt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore"],na=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Ee=i=>Math.floor(i).toLocaleString("en-US");var Ln={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Me=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Ln[i]}"/></svg>`,ot=i=>we("../art/skater-"+i+".webp"),sa=(i,e)=>i.style.transform="scaleX("+te(e,0,1)+")";function ce(i,e){i.textContent!==e&&(i.textContent=e)}var Sn=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function Tn(){return Sn.map(i=>{let e=Xe[i],r=i==="boost"?Me("bolt"):i==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${i}" aria-label="${e.title}">${r}<span>${e.touch}</span></button>`}).join("")}var zn=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],Wi=class{constructor(e,r,t,s,a){this.host=e;this.input=r;this.radio=t;this.hints=s;this.atlas=a;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${zn.map(([o,n,l])=>`<button title="${n}" aria-label="${n}" id="btn-${o}" data-cmd="${l}">${Me(o)}</button>`).join("")}</div>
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
    <div class="touch-actions">${Tn()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let n=o.target.closest("[data-cmd]")?.dataset.cmd;n&&(r.unlock(),r.command(n))},this.el.querySelectorAll("[data-touch]").forEach(o=>r.touchButton(o,o.dataset.touch)),r.joystick(this.fields.stick),t.song=o=>this.record(o),s.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,r=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||r.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?se(9):Me("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",r.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,r.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,r.touchOpacity/100)))),this.fields.avatar.src=ot(e.active),this.host.classList.toggle("contrast",r.contrast),this.host.classList.toggle("reduce",r.reduced),this.fields["btn-sound"].innerHTML=Me(this.radio.muted?"mute":"sound")}record(e){let r=this.fields["on-air"];r.hidden=!1,this.musicTimer=3.72,r.querySelector("img").src=we("../art/"+ke[e].art),r.querySelector("strong").textContent=ke[e].title}notice(e,r=3){ce(this.fields.notice,e),this.timer=r,this.fields.notice.hidden=!1}pop(e,r=!1){let t=this.fields.combo;t.hidden=!1,t.className=r?"lost":"",ce(t,e),this.hitTimer=1.05,t.getAnimations().forEach(s=>{s.currentTime=0,s.play()})}onZone(e,r=!1){ce(this.fields.district,$[e].name),this.zone=e,r||this.notice("Now skating  /  "+$[e].name,2.45)}guide(e){let r=this.hints.run,t=r.event,s=this.touch?"touch":this.input.device,a=o=>mi(o,s);return this.touch?r.player.settings.hints?r.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&r.guide&&r.approach()&&e[c.speed]<2?r.guide.note:!t&&!this.hints.tracing&&this.hints.near<0&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":"":"":this.hints.near>=0?a("remix")+" Remix wall "+je(this.hints.near+1):this.hints.tracing?a("gate")+" Drop gate   \u2022   "+(s==="xbox"?a("pause")+" Routes":"<kbd>U</kbd> Edit route"):r.player.settings.hints?e[c.mode]===6?a("jump")+" Pull up":r.pending?(s==="xbox"?gi(s)+" \u2191":"<kbd>W</kbd>")+" Push off to start the clock":r.guide&&r.approach()&&(e[c.speed]<2||r.state[D.elapsed]-r.state[D.last_touch]<6)?r.guide.note:t?.kind===8?a("jump")+" Jump on the pulse":t?.goal===3?a("manual")+" Hold for manual    "+(s==="xbox"?gi(s):"<kbd>A</kbd> <kbd>D</kbd>")+" Balance":t?.goal===7?"Build Flow, then hold "+a("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+a("grind")+" for assist":t?.goal===5?a("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?a("jump")+" Jump off   "+a("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?gi(s)+" Skate   "+a("jump")+" Jump   "+(s==="xbox"?a("grab")+" Grab   "+a("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?a("jump")+" Jump twice   "+a("grab")+" Grab   "+a("spin")+" Spin":this.hintTime<18?a("flip")+" Flip   "+a("special")+" Special   "+a("boost")+" Boost":this.hintTime<26?a("map")+" Map   "+a("reset")+" Reset   "+a("pause")+" Menu":"":""}draw(e,r,t,s,a,o){if(this.el.hidden=this.hide,this.hide)return;let n=this.fields,l=this.hints,h=l.run,u=this.radio,g=h.player,p=h.event,m=e[c.high_flow]>0,f=h.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,n["on-air"].hidden=this.musicTimer<=0||this.touch||!!p,n.stick.classList.toggle("cruising",this.input.cruising),n["job-command"].hidden=!!p||l.tracing,n["touch-e"].hidden=l.near<0,n["touch-p"].hidden=!l.tracing,n.notice.hidden=this.timer<=0,n.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(xt[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+Ee(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],sa(n.tank,e[c.flow]*.01),ce(n.drive,m?"On fire":"Flow"),n.tank.classList.toggle("full",m),ce(n.percent,Math.floor(e[c.flow])+"%"),ce(n.score,Ee(e[c.bank])),ce(n.speed,String(Math.round(e[c.speed]*3.6))),ce(n.style,e[c.boosted]?"Boost":na[e[c.mode]]),n.chain.hidden=e[c.combo]<=0,n.chain.hidden||(ce(n.pot,Ee(e[c.combo])),ce(n.multi,"\xD7"+e[c.multiplier].toFixed(2)),ce(n.move,xt[e[c.last]]+"  +"+Ee(e[c.award])),sa(n.timer,e[c.expiry]/(2.25*e[c.tolerance]))),n.balance.hidden=![2,4].includes(e[c.mode])||g.settings.autoBalance,n.balance.hidden||(n.balance.querySelector("i").style.left=te(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(n.radar,e,55,r[36],-1,l.pin),n.compass.style.transform="rotate("+-r[36]+"rad) translateY(-415%) rotate("+r[36]+"rad)",this.mapWait=.08);let v=me[g.stage];if(p?(ce(n.task,Ei(f[D.limit]-f[D.elapsed])+(h.pending?"  /  Ready":"")),ce(n.mission,p.title),ce(n["job-info"],h.describe()),n.job.classList.toggle("urgent",f[D.limit]-f[D.elapsed]<10)):(ce(n.task,l.tracing?"Recording":v?"Story  "+je(g.stage+1)+" / 52":"Afterparty"),ce(n.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):v?.title||"Free roam"),ce(n["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),n.job.classList.remove("urgent")),n.split.hidden=!p||h.gapUntil<=f[D.elapsed],n.split.hidden||(n.split.classList.toggle("ahead",h.gap<=0),ce(n.split,(h.gap>0?"+":"\u2212")+Math.abs(h.gap).toFixed(2)+"s  /  ghost")),n.pulse.hidden=p?.kind!==8,!n.pulse.hidden){let k=f[D.elapsed]*f[D.rhythm]/60%1;n.pulse.querySelector("span").style.transform="scale("+(2.1-k*1.1)+")",n.pulse.classList.toggle("lit",k>.78||k<.22)}let d=h.approach(),b=d||l.target;if(n.arrow.classList.toggle("via",!!d),n.arrow.hidden=!b,b){let[k,A,L]=b,S=lr(Math.atan2(k-e[c.x],e[c.z]-L)-r[36]),N=Math.hypot(k-e[c.x],L-e[c.z]),H=A===-1?L<-475&&L>-675&&k>-110&&k<110?16:0:A,B=Dr(r,k,H+3.55,L),x=B.w>0&&B.x>.17&&B.x<.81&&B.y>.14&&B.y<.79;n.arrow.style.left=(x?B.x:te(.5+S*.31,.12,.88))*100+"%",n.arrow.style.top=(x?Math.max(.13,B.y-.045):.29)*100+"%",n.arrow.querySelector("b").style.transform="rotate("+(x?Math.PI:S)+"rad)",ce(n.arrow.querySelector("span"),(d?"Via  ":"")+Math.round(N)+" m"+(A>=0&&A>e[c.y]+3?" \u2191":""))}let y=this.guide(e);y!==this.state&&(n.hint.innerHTML=y,this.state=y),n.hint.hidden=!y,n.stats.hidden=!this.profile,this.profile&&ce(n.stats,`${a}  /  ${s} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${h.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]}`)}};var oa=()=>new URL("../",import.meta.url).href,O=(i,e,r="")=>`<button class="${r}" data-act="${i}">${e}</button>`;function Je(i,e,r,t){return`<label class="pref">${i}<select data-select="${t}" aria-label="${i}">${e.map((s,a)=>`<option value="${a}" ${r===a?"selected":""}>${ge(s)}</option>`).join("")}</select></label>`}function $e(i,e){return`<div class="head-row"><h2>${i}</h2><p>${e}</p></div>`}function la(i,e,r){let t=e.data,s=ye[i.speaker],a=t.records[i.id],o=!!r,n=r?.win,l=i.index<0,h=i.index===51&&n,u=i.seconds*([1.55,1,.8][e.settings.difficulty]||1),g=Hi(i.zone,i.gates[0]?.[4])?.note??(i.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":xi[i.kind]),p=o?n?h?"Festival live!":r.personal?"Personal best":"Delivered":"Try another line":l?"Local event":i.chapter===7?"Finale":"Chapter "+(i.chapter+1)+" / "+vt[i.chapter][0];return`<article class="conversation" style="--d:${$[i.zone].color}">
  <div class="caller"><img src="${ot(i.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${p}</span>
   <h2>${ge(i.title)}</h2>
   <p class="talk">${n?ge(i.ending):o?ge(r.why)+". "+ge(g):ge(i.line)}</p>
   ${o?`<div class="results">${[["Time",bt(r.elapsed)],["Score",Ee(r.score)],["Chain",String(r.chain)],["Rep","+"+r.rep]].map(([m,f])=>`<div>${m}<strong>${f}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${$[i.zone].name}  /  ${It[i.kind]}  /  ${Ei(u)}</b>
   <strong>${Ft(i)}</strong>${i.line===g?"":"<p>"+g+"</p>"}</div>`}
   ${a?`<p class="pb">Best  \u2022  ${bt(a.time)}   /   ${Ee(a.score)} pts   /   ${ye[a.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&n&&!l&&me[e.stage]?O("next","Next call \u2192","main-action"):""}
   ${O("start",o?"Retry":"Start ride \u2197",!n||l?"main-action":"soft")}
   ${a&&i.gates.length&&i.kind!==5?O("ghost","Race ghost"):""}
   ${O("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function ca(){let i=(s,a,o,n)=>{let l=Xe[s];return[a??l.title,o??l.label,se(l.pad),n??l.touch]},r=[["Push / brake","W / S",se(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance","A / D",se(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",se(11),"Swipe"],i("jump","Jump twice / kick off","Space"),i("boost","Boost with Flow"),i("slide","Drift / slide"),i("manual","Manual"),i("grind","Grind assist"),i("grab",void 0,"J / Z"),i("spin",void 0,"K / X"),i("flip",void 0,"L / C"),i("special",void 0,"I / V"),i("reset","Retry / respawn","R","\u21BB"),i("remix","Paint / studio"),i("map"),i("story","Story call"),i("gate","Drop a gate"),["Change track","[ / ]",se(14)+se(15),"Settings"],i("pause")].map(s=>`<tr>${s.map(a=>"<td>"+a+"</td>").join("")}</tr>`).join(""),t=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return $e("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${r}</tbody></table>
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${ra()}
 <p>Click the left stick for extra rail assist and the right stick to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${t.map((s,a)=>`<tr><td>${s}</td>${[1,9,17,25].map(o=>"<td>"+xt[o+a]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((s,a)=>`<tr><td>${s}</td>${[0,1,2,3].map(o=>"<td>"+xt[43+a*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function ha(i){let e=i.data,r=Re.reduce((o,[n])=>o+at(n).filter((l,h)=>nt(n,h)<=i.rep).length,0),t=[["Story calls",i.stage+" / 52"],["Side events",Ne.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",i.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",r+" / "+Kr],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Ee(e.best)],["Points banked",Ee(e.total)]],s=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",i.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",i.lights.every(o=>o===7),"Light every wall"],["Selector",i.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],a=Object.keys(e.records).reverse().map(o=>{let n=e.records[o],l=me.find(h=>h.id===o)||Ne.find(h=>h.id===o);return`<tr><td>${l?ge(l.title):"Custom line"}</td><td>${ye[n.skater]?.nick||"Local"}</td><td>${bt(n.time)}</td><td>${Ee(n.score)}</td></tr>`}).join("");return $e("Your record",i.rep+" rep   /   "+(i.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,n])=>`<div><span>${o}</span><b>${n}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${s.map(([o,n,l])=>`<div class="${n?"won":""}"><b>${n?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${a?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${a}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function da(i,e,r){let t=i.settings,s=(l,h,u,g,p=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${u}" max="${g}" step="${p}" value="${t[h]}" data-set="${h}"><b>${t[h]}</b></span></label>`,a=(l,h)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[h]?"checked":""} data-set="${h}"></label>`,o=(l,h,u)=>Je(l,u,Number(t[h]),"set-"+h),n=ke[e.index];return $e("Settings",r+"   /   Saved on this device")+`<div class="columns prefs">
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
 ${Je("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${O("reload","Save & reload")}</div>
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${s("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${s("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${zt.map((l,h)=>`<label class="pref">${l}<input type="checkbox" data-fx="${h}" ${t.effects&1<<h?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${a("Reduce motion","reduced")}
 ${a("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${we("../art/"+n.art)}" alt=""><div><b>${n.title}</b><p>${n.genre}</p>
 <div class="row">${O("previous",Me("back"))}${O("mute",Me(e.muted?"mute":"sound"))}${O("skip",Me("next"))}${O("auto","Auto DJ")}</div></div></div>
 ${s("Music","volume",0,100)}${s("Sound effects","fx",0,100)}
 ${Je("Track",ke.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${O("fullscreen","Fullscreen")}${O("profiler","Telemetry")}${O("backup","Export save")}${O("defaults","Defaults")}</div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p></div>
 </div>`}function fa(i,e){let r=i.hints.run,t=r.player,s=r.event,a=t.stage,o=me[a],n=s||o||Ne[e*15],l=$[e];return $e("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${ot(t.active)}" alt=""><b>${ye[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${s?"In progress":o?"Next story call   /   "+je(a+1):"Afterparty  /  Local event"}</span>
  <h2>${ge(n.title)}</h2><p>${$[n.zone].name}   \u2022   ${Ft(n)}</p>
  <div class="row">${O("resume","Resume \u2197","main-action")}${s?O("restart","Retry")+O("quit","Leave event"):O(o?"next":"local","View call")}</div>
  <h3>${r.guide?"Suggested approach":"Locals say"}</h3><p>${r.guide?.note??l.guide}</p>
  <div class="row">${O("help","Controls")}${O("reset","Respawn")}${O("photo","Photo mode")}${O("fullscreen","Fullscreen")}<a class="btn" href="${oa()}">Exit to site \u2197</a></div>
  </div></div>`}function ua(i,e){let r=$[e],t=i.hints.run.player,s=t.lights[e];return $e(r.name,r.local+"   /   "+r.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(a=>a<0?"<div></div>":`<button style="--d:${$[a].color}" data-act="zone-${a}" aria-pressed="${a===e}">${$[a].name}</button>`).join("")}</div>
  <p>${r.bio}</p><p class="map-progress">${t.data.chips.filter(a=>Math.floor(a/18)===e).length}/18 chips   \u2022   ${Ne.filter(a=>a.zone===e&&t.data.records[a.id]).length}/15 local events</p>
  <div class="row">${O("warp",i.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?O("pier","Breakwater \u2197"):""}${O("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${$t[e].map((a,o)=>O("pin-"+o,(s&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(a[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function pa(i,e,r,t){let s=t?Ne.filter(a=>a.zone===e):me.filter(a=>a.chapter===r);return $e("Dispatch",je(i.stage)+" / 52 story calls   \u2022   "+Ne.filter(a=>i.data.records[a.id]).length+" / 105 local events")+`<div class="row shelf">${O("story","Story",t?"":"on")}${O("side","Local events",t?"on":"")}
 ${t?Je("District",$.map(a=>a.name),e,"events"):Je("Chapter",[...vt.map(([a],o)=>o+1+"   "+a),"8   The festival"],r,"chapter")}</div>
 <div class="jobs">${s.map(a=>{let o=i.data.records[a.id];return`<button data-act="job-${a.id}" ${!t&&a.index>i.stage?"disabled":""}>
   <img src="${ot(a.speaker)}" alt=""><span><small>${It[a.kind]}   /   ${$[a.zone].name}</small><strong>${ge(a.title)}</strong></span>
   <span class="description">${Ft(a)}</span><b>${o?"\u2605 "+bt(o.time):!t&&a.index>i.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function ma(i,e,r){let t=i.active,s=ye[t],a=Re[e][0],o=i.data.outfits[t]?.[a],n=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Me("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,h)=>`<button data-act="focus-${h}" aria-pressed="${h===r}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Me("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${s.name}</h2><span>${s.role}   /   ${i.rep} rep</span></div>
   <p>\u201C${s.line}\u201D</p>
   <div class="faces">${ye.map((l,h)=>`<button data-act="skater-${h}" aria-pressed="${t===h}" aria-label="${l.name}" title="${l.name}"><img src="${ot(h)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${s.stats.map((l,h)=>`<div>${n[h]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${Je("Customize",Re.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${at(a).map((l,h)=>{let u=ur(a,h),g=nt(a,h);return`<button title="${l}${g>i.rep?" \u2022 "+g+" rep":""}" aria-label="${l}" data-act="wear-${h}" aria-pressed="${h===o}" ${g>i.rep?"disabled":""} style="${u?"background:"+Gt(u):""}">${u?"":l}${g>i.rep?"<span>"+g+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":at(a)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${O("resume","Skate \u2197","main-action")}${O("factory","Original fit")}${O("patch","My print")}</div>
  </div></div>`}function ga(i){let e=i.hints,r=e.run.player,t=e.tracing&&e.draft.length;return $e("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${mi("gate",i.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?O("resume","Keep marking \u2197","main-action")+O("remove","Undo gate")+O("cancel","Discard"):O("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${r.data.courses.length+1}"></label>
 ${Je("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${O("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${O("import","Load route")}${O("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${r.data.courses.map((s,a)=>{let o=Mi(s);return`<div class="saved-line"><strong>${ge(s.name)}</strong><span>${It[s.kind]} \u2022 ${o.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${O("run-"+a,"Ride")}${O("code-"+a,"Share")}${O("delete-"+a,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var jt=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],Zi=class{constructor(e,r){this.hud=e;this.host=r;this.box=e.dialog,this.player=e.hints.run.player,this.box.onclick=t=>{let s=t.target.closest("[data-act]");if(s){this.act(s.dataset.act,s);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let s=t.target;s.dataset.select&&this.select(s.dataset.select,+s.value)},this.box.oninput=t=>{let s=t.target;if(s.dataset.fx!==void 0){let o=1<<Number(s.dataset.fx),n=this.player.settings;n.effects=s.checked?n.effects|o:n.effects&~o,this.host.set()}let a=s.dataset.set;if(a){let o=s.type==="checkbox"?s.checked:+s.value;Object.assign(this.player.settings,{[a]:o}),s.nextElementSibling&&(s.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new Ti;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let r=this.box.querySelector("#model")?.getBoundingClientRect();if(r&&r.width&&r.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),s=Math.max(0,t.top-r.top),a=r.height-Math.max(0,r.bottom-t.bottom);e.style.cssText=`top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${s}px,100% ${s}px,96% ${Math.max(s,a)}px,0% ${Math.max(s,a)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,r=!1){if(this.busy)return;this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),r||(this.confirmation="");let t=this.box.querySelector(".menu-body"),s=t&&r?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.tab=e,this.mapPin=this.painting=void 0;let a=r&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,n="";switch(e){case"Ride":n=fa(this.hud,this.playerZone);break;case"Map":n=ua(this.hud,this.zone);break;case"Jobs":n=pa(o,this.zone,this.chapter,this.side);break;case"Crew":n=ma(o,this.slot,this.zoom);break;case"Studio":n=$e("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+$[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":n=ga(this.hud);break;case"Records":n=ha(o);break;case"Settings":n=da(o,this.hud.radio,this.host.renderer());break;case"Help":n=ca();break;case"Call":n=la(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${we("../art/ac.webp")}">
   <nav aria-label="Game menu">${jt.map(u=>`<button data-act="tab-${u}" aria-pressed="${u===e}">${u}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Me("close")}</button>
  </div><div class="menu-body" data-page="${e}">${n}</div><footer class="pad-guide"></footer></div>`;let l=u=>this.box.querySelector(u);if(l(".menu-body").scrollTop=a,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Crew"){let u=l("#model"),g,p=0,m=0;u.onpointerdown=f=>{g!==void 0||f.button!==0||(g=f.pointerId,u.setPointerCapture(g),p=f.clientX,m=f.clientY)},u.onpointermove=f=>{g===f.pointerId&&(this.angle-=(f.clientX-p)*Math.PI*1.8/u.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(f.clientY-m)*.006)),p=f.clientX,m=f.clientY)},u.onlostpointercapture=()=>{g=void 0},u.onkeydown=f=>{f.code.startsWith("Arrow")&&(f.preventDefault(),f.stopPropagation(),f.code==="ArrowLeft"&&(this.angle-=.17),f.code==="ArrowRight"&&(this.angle+=.17),f.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),f.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let u=this.markers.near,g=o.data.murals[u]||o.data.designs.at(-1)||Ci(this.playerZone);this.painting=Qr(l("#ink-panel"),g,o.data.designs,u,p=>{this.host.print(p,u),this.close()})}this.mode(this.hud.input.device),this.canvas();let h=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(r&&s>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let u=l(".menu-body").querySelectorAll("button,input,select,textarea")[s];u&&!u.matches(":disabled")&&u.focus({preventScroll:!0})}else this.hud.input.gamepad?Dt(l(".menu-body")):r||h?.focus({preventScroll:!0})}mode(e){if(this.box.dataset.device=e,!this.open)return;let r=this.box.querySelector("[data-pen-help]");r&&(r.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),s=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&s){let a=this.tab==="Studio"?oe(11,"Aim")+oe(7,"Draw")+oe(2,"Undo")+oe(3,"Save"):this.tab==="Crew"?oe(11,"Rotate")+oe(3,"Zoom"):this.tab==="Map"?oe(11,"Aim")+oe(2,"Pin"):oe(11,"Scroll");t.innerHTML=oe(4,"")+oe(5,"Tabs")+a+oe(0,"Select")+oe(1,"Back"),s.contains(document.activeElement)||Dt(s)}}navigate(e){if(this.busy||!this.open||this.board.navigate(e))return;if(W(e.edge,9)||W(e.edge,1)){this.tab==="Call"&&W(e.edge,1)?this.show("Jobs"):this.close();return}if(W(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(W(e.edge,4)||W(e.edge,5)){let s=W(e.edge,4)?-1:1,a=this.tab==="Call"?"Jobs":this.tab;this.show(jt[(jt.indexOf(a)+jt.length+s)%jt.length]);return}let r=this.box.querySelector(".menu-body");if(this.tab==="Help"&&aa(r,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),W(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[s,a]=this.mapPin.move(e.rx,e.ry,e.dt);if(W(e.edge,2)){let o=$[this.zone];this.markers.setPin(o.x+(s-.5)*288,-1,o.z+(a-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else Or(r,e.ry,e.dt);let t=document.activeElement;if(W(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}Bt(r,e)}map(){let e=this.box.querySelector("canvas"),r=$[this.zone],t=this.zone,s=this.hud.atlas;this.mapPin=zi(e),e.onclick=a=>{let o=e.getBoundingClientRect();this.markers.setPin(r.x+((a.clientX-o.x)/o.width-.5)*288,-1,r.z+((a.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",s.city.load(t).then(()=>{e.isConnected&&(s.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,r){this.event=e,this.result=r,this.show("Call")}next(){let e=me[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,r){let t=this.player.settings;if(e==="chapter"&&(this.chapter=r,this.show("Jobs")),e==="events"&&(this.zone=r,this.show("Jobs")),e==="slot"){this.slot=r;let s=Re[r][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(s)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(s)?2:["boots","wheels"].includes(s)?3:0,this.angle=["graphic","bag"].includes(s)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(r),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=r!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][r],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:r}),this.host.set())}async act(e,r){if(this.busy)return;let t=this.hud,s=this.markers,a=this.player,o=a.data,n=this.run,l=t.radio,[h,u]=e.split("-"),g=+u,p=m=>this.box.querySelector(m);if(h==="tab"){this.show(u);return}if(h==="job"){let m=Gr.find(f=>f.id===e.slice(4));m&&(m.index<0||m.index<=a.stage)&&this.call(m);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(h)){let m=o.courses[g],f=p("output"),v=p("textarea");if(h==="record"){s.tracing=!0,s.draft=[],n.event=void 0,s.add(n.k.rider),this.close();return}if(h==="run"){this.call(Mi(m));return}if(h==="code"){v.value=Ai("line",m),v.select(),f.textContent="Share this code to send your route.";return}if(h==="copy"){if(!v.value){f.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),f.textContent="Route code copied."}catch{f.textContent="Use Copy on the selected code."}return}if(h==="remove"&&s.draft.length>1&&s.draft.pop(),h==="cancel"&&(s.tracing=!1,s.draft=[]),h==="delete"){if(this.confirmation!==e){this.confirmation=e,r.textContent="Confirm removal";return}o.courses.splice(g,1),this.confirmation=""}if(h==="import"||h==="store"){if(o.courses.length>=16){f.textContent="Your book is full. Save a code, then remove one line.";return}let d;if(h==="import")try{d=Ri("line",v.value)}catch{}else{if(s.draft.length<2){f.textContent="Drop one checkpoint after your starting point.";return}let y=k=>p(k).value;d={name:y("#route-name").trim(),points:s.draft,seconds:+y("#limit"),target:+y("#points"),kind:[0,1,2,5][+y("[data-select=kind]")]}}if(!Li(d)){f.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let b={name:d.name,points:d.points,seconds:d.seconds,target:d.target,kind:d.kind};o.courses.push(b),h==="store"&&(s.tracing=!1,s.draft=[])}a.save(),this.show("Routes",!0);return}switch(h){case"resume":this.close();break;case"reset":case"restart":this.host.go(n.event?.zone??this.playerZone,n.event,n.replay);break;case"quit":n.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,h==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=g,this.show("Map",!0);break;case"story":case"side":this.side=h==="side",this.show("Jobs");break;case"pin":s.pin=$t[this.zone][g],this.close(),t.notice("Remix wall pinned  /  "+$[this.zone].name);break;case"focus":{this.zoom=g,this.elevation=g===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((m,f)=>m.setAttribute("aria-pressed",String(g===f)));break}case"left":case"right":this.angle+=h==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{h==="skater"&&(o.skater=g,this.angle=2.85);let m=o.outfits[a.active]??={};if(h==="factory"&&(o.outfits[a.active]={}),h==="patch"){if(!o.designs.length){this.show("Studio");return}m.graphic=15,this.angle=.21,this.zoom=2}if(h==="wear"){let f=Re[this.slot][0];if(nt(f,g)>a.rep)return;m[f]===g?delete m[f]:m[f]=g,(f==="graphic"||f==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!n.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(h==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,p("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let m=document.createElement("a");m.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),m.download="prism-bay-save.json",m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),2e3);break}case"defaults":o.settings={...Nt},this.host.set(),this.show("Settings",!0);break;case"reload":a.save(),location.reload();break}}command(e){if(this.busy)return;let r=this.hud,t=this.run,s=r.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){r.profile=!r.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.close();return}if(e.startsWith("Arrow")){hr(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&r.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":r.hide=!r.hide,r.el.hidden=r.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":s.toggle(),r.settings(),r.notice(s.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":s.next(e==="BracketLeft"?-1:1);break}}};var Vi=class{constructor(e,r,t){this.city=e;this.run=r;this.sparks=t;for(let s of r.player.data.chips)this.collected.add(s)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,r,t,s=5,a=0){this.pin=[e,r,t,s,a]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let r=this.draft[this.draft.length-1];if(r&&Math.hypot(r[0]-e[c.x],r[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,r,t){let s=this.run,a=s.player,o=!this.collected.has(r);if(s.k.e.ac_reward(s.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),s.event?.goal===11&&s.chip(r),!o)return;this.collected.add(r),a.data.chips.push(r);let n=a.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+a.secrets+" of 21"):(n<=1||n%5===0)&&this.notify("Vinyl chips  /  "+n+" of 126   +1 rep"),a.save()}sample(e,r,t,s,a){this.near=-1,this.venue=0;let o=r[c.x],n=r[c.y],l=r[c.z],h=this.run,u=h.player,g=h.event?.goal===11,p=$[a],m=Math.hypot(o-p.x-5,l-p.z-94);if(u.lights[a]&&(this.venue=Math.max(0,1-m/32)),this.pin&&!h.event){let[f,v,d,b,y]=this.pin;if(Math.hypot(o-f,l-d)<=b&&(v===-1||Math.abs(n-v)<3.5))this.notify(y?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let k=v===-1?0:v;e.part(7,f,k+.15,d,4.5,.3,4.5,16771840,12),e.part(21,f,k+2.1+Math.sin(t*3)*.17,d,1.22,1.22,.24,16771840,12,t)}}for(let f of this.city.active){let v=f.x-o,d=f.z-l,b=f.y-n;if(Math.abs(v)>99||Math.abs(d)>99)continue;let y=v*v+d*d;if(f.type===10){let B=f.zone*3+f.id;y<40&&Math.abs(b)<3.48&&(this.near=B);let x=u.data.murals[B],M=t*2.2+B;x&&((x.media===5||x.media===3)&&(e.part(21,f.x,f.y+2.72+.27*Math.sin(M),f.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(M)),e.part(7,f.x,f.y+1.8,f.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(M)*.29)),y<35&&s>0&&r[c.speed]>7&&r[c.risk_cd]===0&&(h.k.e.ac_reward(h.k.p,55,115),r[c.risk_cd]=2.5));continue}let k=f.zone*18+f.id;if(g?h.newChips.has(k):this.collected.has(k))continue;if(y<3.44&&Math.abs(b-.95)<1.98&&s>0){this.collect(f,k,r);continue}let A=f.y+Math.sin(t*2.6+f.id)*.115,L=Math.atan2(o-f.x,l-f.z)+Math.sin(t*2.5+f.id*.77)*.92,S=f.type===12?16729783:16771606;e.part(6,f.x,A,f.z,.81,.081,.81,1053481,0,L,Math.PI/2),e.part(7,f.x,A,f.z,.81,.82,.81,S,12,L,Math.PI/2);let N=f.z+.056*Math.cos(L),H=f.x+.056*Math.sin(L);e.part(21,H,A,N,.403,.403,.045,S,12,L,0,t*1.2),y<180&&e.part(7,f.x,f.y-.85,f.z,.84,.43,.84,S,5)}if(this.tracing)for(let[f,v,d]of this.draft)e.part(7,f,v+.15,d,4.2,.46,4.2,1834990,12)}};function vr(i,e,r,t,s,a){let o=i.rider,n,l=o.slice();o.set(be),o[c.yaw]=s.angle,o[c.age]=a;let h=i.figure();e.add(h),i.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let u=s.zoom,g=s.elevation,p=Math.max([3.42,.984,1.91,1.35][u],[1.72,.99,1.73,1.36][u]*t/r),m=0,f=[1.105,1.834,1.33,.384][u],v=0;if(u===1){for(let d=0;d<h.length;d+=20)if(h[d+15]===18){m=h[d+3],f=h[d+7]+.041,v=h[d+11];break}}return n=i.frame(m,f+Math.sin(g)*p,v+Math.cos(g)*p,0,g,r/t,.741,4),n[40]=n[41]=n[42]=0,n}async function An(i,e){let[r,t,s]=await Promise.all([ut.load(),ai(),di()]);if(e.aborted)return;let a;try{a=await si(i,t,s)}catch{}let o=a||li(i,t,s);if(e.aborted){o.dispose();return}let n=new pt,l=new yt;l.data=Fi();let h=Xt(o,s),u=matchMedia("(prefers-reduced-motion: reduce)"),g=-1e3,p=0,m=!1,f=-1,v={angle:2.85,elevation:.045,zoom:0},d=!0;function b(A){if(e.aborted||!m||(p=requestAnimationFrame(b),!d&&(u.matches||A-g<(o.software?80:31)))||f<0)return;d=!1,g=A;let L=i.clientWidth,S=i.clientHeight;if(!L||!S)return;let N=Math.min(o.software?1:2,(o.software?576:1160)/Math.max(L,S)),H=Math.round(L*N),B=Math.round(S*N);(i.width!==H||i.height!==B)&&(i.width=H,i.height=B),n.clear();let x=u.matches?0:A*.001,M=vr(r,n,H,B,v,x);M[35]=x,M[44]=H,M[45]=B,M[46]=o.software?512:1536,M[47]=1,Kt(M,l.settings,o.software?1:3,!0),o.draw(M,n)}let y=new IntersectionObserver(A=>{m=A.at(-1).isIntersecting,cancelAnimationFrame(p),m&&(d=!0,p=requestAnimationFrame(b))}),k=new ResizeObserver(()=>{d=!0});return y.observe(i),k.observe(i),e.addEventListener("abort",()=>{cancelAnimationFrame(p),y.disconnect(),k.disconnect(),o.dispose()},{once:!0}),(A,L)=>{e.aborted||!ye[A]||(A!==f&&(f=A,l.data.skater=A,l.apply(r.rider,r.outfit),h(r.outfit)),Object.assign(v,L),d=!0)}}var Ot=1/120;async function nc(i){let e=i.querySelector("#stage"),r=i.querySelector("#ui"),t=i.querySelector("#loader"),s=(w,I)=>{t.hidden=!1,t.querySelector("output").textContent=I,t.querySelector("progress").value=w};s(8,"Threading the wheel frames\u2026");let a=new yt,o=new ei,n=a.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(n.skater=Number(l[1]));let h=location.hash==="#breakwater",u=h?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??n.latestZone),g=12,p=async(w,I)=>{let J=await w;return s(g+=15,I),J},[m,f,,v]=await Promise.all([p(ut.load(),"Checking the bearings\u2026"),p(ai(),"Fitting the skates\u2026"),p(o.load(u),"Opening "+$[u].name+"\u2026"),p(di(),"Hanging the signs\u2026")]),d=new ii(m),b=new ri,y=new Gi(m,a),k=new ji(a,u),A=new Ni(o,y),L=new Vi(o,y,b),S=new pt,N=new yi,H=new AbortController,B=new fi,x=new Pt,M=new Pt,T=new vi(e,H.signal),F=new Wi(r,T,k,L,A),ee=(w,I)=>{v[w].getContext("2d").resetTransform(),Ut(v[w],I)};for(let[w,I]of Object.entries(n.murals))ee(+w+48,I);n.designs.length&&ee(47,n.designs.at(-1)),s(81,"Preparing lights and outlines\u2026");let re;if(a.settings.renderer!=="webgl")try{re=await si(e,f,v,a.settings.renderer==="webgpu")}catch(w){console.warn("WebGPU setup failed. Retrying with WebGL 2.",w)}!re&&a.settings.renderer==="webgpu"&&F.notice("WebGPU unavailable \u2022 using WebGL 2",5);let ae=re||li(e,f,v),ve=Xt(ae,v),P=ae.software,z=0,E=u,_=0,Z=0,q=performance.now(),Q=0,Le=0,Se=0,de=0,ne=0,he=!1,Oe=0,ze=0,De=0,We=a.lights,Pe=[...ki(u),0],et=0,kt=()=>{let w=m.rider;n.total+=Math.max(0,w[c.bank]-ze),ze=w[c.bank],n.best=Math.max(n.best,w[c.best]),n.far+=Math.max(0,w[c.distance]-De),De=w[c.distance]},wt=()=>{let w=a.settings;a.apply(m.rider,m.outfit),ve(m.outfit),T.invert=w.invert,T.sensitivity=w.sensitivity,T.reader.dead=te(w.deadzone*.01,.04,.38),T.turnRate=te(w.steering,.4,1.6),T.vibration=w.vibration&&!w.reduced,T.autoPush=w.autoPush,N.fov=w.fov,N.reduced=w.reduced,F.settings(),k.settings(),a.save()},lt=(w,I=0)=>{let J=m.rider;J[c.x]=w[0],J[c.y]=w[1],J[c.z]=w[2],J[c.yaw]=J[c.travel]=I,Pe=[w[0],w[1],w[2],I],B.ready=!1,N.first=!0,T.tilt=T.orbit=0,b.particles=[]},Mt=(w,I,J=!1,ue=!1,pe=!1)=>{kt(),E=w,F.onZone(w,!0),ze=De=0,m.rider.set(be),y.event=void 0,I&&(y.start(I,J),L.tracing=!1,L.draft=[],L.pin=void 0),pe?lt([-296.5,0,101.8],-2.74):lt(I?.start??ki(w),I?.yaw),a.apply(m.rider,m.outfit),ve(m.outfit),a.visit(w),k.follow(w,!!I),o.key=1/0,et=0,L.near=-1,ue||F.notice(I?I.title:$[w].name,2)},Wt=async(w,I,J=!1,ue=!1)=>{Y.busy=!0,T.clear(),o.zones.has(w)||s(57,"Catching the tram to "+$[w].name+"\u2026");try{if(await o.load(w),he)return;Mt(w,I,J,!1,ue),Y.busy=!1,Y.close(),q=performance.now(),Q=0}catch{Y.busy=!1,Y.close(),F.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},Zt=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await i.requestFullscreen({navigationUI:"hide"})}catch{F.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},tt=(w,I)=>{if(n.designs=n.designs.filter(He=>He.name!==w.name).slice(-11),n.designs.push(w),ee(47,w),ae.update(47,v[47]),I<0){F.notice("Saved to sketchbook   /   Equip in Crew"),a.save();return}let J=!n.murals[I];n.murals[I]=w,We=a.lights,ee(48+I,w),ae.update(48+I,v[48+I]),J&&m.e.ac_reward(m.p,55,325);let ue=m.rider;b.burst(ue[c.x],ue[c.y]+1.32,ue[c.z],1769419,41,2.2),k.sparkle();let pe=We[E]===7;F.notice(pe?"Circuit live  /  The neighborhood is back":J?"Light rail and lift active  /  +3 rep":"Remix updated",4),pe&&!y.event&&k.follow(E,!1,!0),a.save()},X=new Oi(F,N,H.signal),Y=new Zi(F,{go:Wt,set:wt,fullscreen:Zt,print:tt,photo:()=>X.open(),renderer:()=>ae.name});Mt(u,void 0,!1,!0,h),wt(),a.error&&F.notice(a.error,8),T.isMenu=()=>Y.open||Y.busy||X.active,T.command=w=>X.active?X.key(w):Y.command(w),T.tracing=()=>L.tracing,T.unlock=()=>k.unlock(!T.gamepad),k.blocked=()=>F.notice("Tap the street or press a key to enable sound",6);let Te=document.createElement("div");Te.className="device-notice",Te.hidden=!0,Te.setAttribute("role","status"),r.append(Te);let Be=0,Vt=w=>{clearTimeout(Be),Te.textContent=w,Te.hidden=!1,Be=window.setTimeout(()=>{Te.hidden=!0},4200)};H.signal.addEventListener("abort",()=>{clearTimeout(Be),Te.remove()}),T.disconnected=()=>{!Y.open&&!X.active&&Y.show("Ride"),Vt("Controller disconnected. Reconnect or use another input.")},T.deviceChange=w=>{w==="xbox"&&!Te.hidden&&Vt("Controller connected"),F.settings(),Y.mode(w),X.controls()},T.navigate=w=>X.active?X.navigate(w):Y.navigate(w),o.fault=w=>F.notice(w);let qt=()=>{!X.active&&!Y.open&&!Y.busy&&m.rider[c.distance]>1&&Y.show("Ride"),a.save(),T.clear()},Ce={signal:H.signal};window.addEventListener("pagehide",()=>a.save(),Ce),window.addEventListener("resize",()=>Y.canvas(),Ce),e.addEventListener("graphics-lost",()=>{a.settings.renderer="webgl",a.save(),location.reload()},Ce),e.addEventListener("webglcontextlost",w=>{w.preventDefault(),qt(),s(80,"Restoring graphics\u2026")},Ce),e.addEventListener("webglcontextrestored",()=>location.reload(),Ce),document.addEventListener("visibilitychange",()=>{document.hidden?(qt(),k.ctx?.suspend().catch(()=>{})):(k.ctx?.resume().catch(()=>{}),q=performance.now())},Ce);let Ue=P?1:3,Ze=0,R=0,j=q,U=0,G=w=>{if(he)return;Le=requestAnimationFrame(G);let I=a.settings;T.poll(te((w-j)/1e3,0,.096)),j=w;let J=[0,30,60,120][I.cap],ue=!0,pe=Math.max(0,Math.min(.125,(w-q)/1e3));if(X.active){if(Q=0,q=w,U=0,x.reset(),!X.dirty||document.hidden)return}else if(Y.open||Y.busy||document.hidden){if(Q=0,q=w,U=0,x.reset(),!Y.isCrew||document.hidden||!M.due(w,J===30?30:60))return;Y.canvas()}else if(ue=x.due(w,J),U+=pe,de+=Math.max(0,w-q),ue&&Se++,q=w,de>950&&(ne=Math.round(Se*1e3/de),Se=de=0,!I.quality)){let Ae=J||60;Ze=ne<Math.min(42,Ae*.78)?Ze+1:0,R=ne>=Math.min(57,Ae*.96)?R+1:0,Ze>=2&&Ue>1&&(Ue--,Ze=0),R>=10&&Ue<3&&(Ue++,R=0)}let He=X.active?Math.max(I.quality,P?2:3):I.quality||Ue,qi=e.clientWidth||1,Qi=e.clientHeight||1,br=Y.isCrew&&!P?Math.min(2.3,1680/Math.max(qi,Qi)):Math.min([1,1,1,1.5,2][He],devicePixelRatio,[0,P?880:1040,1480,2272,3240][He]/Math.max(qi,Qi)),ct=Math.max(1,Math.round(qi*br)),ht=Math.max(1,Math.round(Qi*br));(e.width!==ct||e.height!==ht)&&(e.width=ct,e.height=ht),S.clear();let le,C=m.rider;if(X.active){let Ae=[0,141,192,247,315][He];d.sample(o,S,z,We,Ae),X.subject&&S.add(m.figure()),le=X.view(m,ct/ht,_,Z),d.backdrop.draw(S,le,550),o.draw(S,le,Ae),X.subject&&b.update(0,S,m.rider,m.outfit[V.trail],I.reduced)}else if(Y.isCrew)le=vr(m,S,ct,ht,Y,I.reduced?0:w*.001);else{z+=pe,n.minutes+=pe/60,Q+=pe;let Ae=o.stream(C[c.x],C[c.z]);Ae!==E&&o.zones.has(Ae)&&ti(C[c.x],C[c.z])>=0&&(E=Ae,a.visit(E),F.onZone(E),k.follow(E,!!y.event),n.seen.includes("district-"+Ae)||(n.seen.push("district-"+Ae),m.e.ac_reward(m.p,56,242)));let yr=[0,141,192,247,315][He];d.sample(o,S,z,We,yr),C.length||(C=m.rider);let va=T.gas>0||T.pressed!==0||T.held!==0,Yi=Math.floor(Q/Ot),ba=Yi?T.look/Yi:0;Yi&&(T.look=0);let ya=C[c.land_count],xa=C[c.serial],ka=C[c.fail_count],wa=C[c.rail_count];for(;Q>=Ot;){let Qt=ti(C[c.x],C[c.z]);if(Qt>=0&&!o.zones.has(Qt)){Q=0;break}if(C[c.grip]=1-Z*.15,B.capture(C),m.step(T.gas,T.turn,T.held,T.pressed,ba),y.event&&y.tick(We[y.event.zone],va),T.consume(),Q-=Ot,y.event&&y.state[D.outcome])break}et+=pe,C[c.mode]===0&&C[c.y]>=-.4&&ti(C[c.x],C[c.z])>=0&&et>1.8&&(Pe=[C[c.x],C[c.y]+.1,C[c.z],C[c.yaw]],et=0),C[c.y]<-5&&C[c.vy]<0&&(lt(Pe,Pe[3]),C[c.vy]=C[c.mode]=C[c.speed]=C[c.trick_left]=C[c.flip]=C[c.spin]=C[c.airtime]=C[c.combo]=C[c.chain]=0,C[c.blend]=C[c.recoil_x]=C[c.recoil_y]=C[c.recoil_z]=C[c.chain_wait]=C[c.buffer]=C[c.grade_x]=C[c.grade_z]=0,C[c.multiplier]=1,C[c.fail_count]++,F.notice("Back on dry land"));let Ma=I.weather?+(I.weather===2):te(.25-.85*Math.cos(z*.012)+(E===1?.93:0),0,1),La=I.weather?+(I.weather===3):te((Math.sin(z*.033-1)-.69)*3.42,0,1);_+=(Ma-_)*Math.min(1,pe*1.45),Z+=(La-Z)*Math.min(1,pe*.85),C[c.fail_count]!==ka?T.rumble(.61,149):C[c.rail_count]!==wa?T.rumble(.47,72):C[c.land_count]!==ya?T.rumble(.34,54):C[c.serial]!==xa&&T.rumble(.21,42);let Lt=B.present(C,Q/Ot);le=N.update(m,T,pe,ct/ht,Lt),le[40]=_,le[41]=Z,le[42]=I.reduced?0:Lt[c.thrust]+Math.max(0,C[c.speed]-18)*.036,le[43]=I.reduced?0:k.peak,ue&&(d.backdrop.draw(S,le,550),o.draw(S,le,yr),S.add(m.figure(Lt))),C.length||(C=m.rider,le=m.camera),L.sample(S,C,z,pe,E),ue&&y.draw(S,Lt,z,Q-Ot),C[c.y]<-1&&E===2&&C[c.y]>-1.35&&C[c.speed]>4&&!I.reduced&&b.burst(C[c.x],-.96,C[c.z],9958399,3,.56),ue&&b.update(U,S,Lt,m.outfit[V.trail],I.reduced),k.update(C,pe,y.event?y.state[D.reached]:0,L.venue),ue&&(F.draw(C,le,U,ne,ae.name,S.groups.reduce((Qt,Sa)=>Qt+Sa.n,0)),U=0);let Xi=y.finish();kt(),Xi&&(k.follow(E,!1),Y.call(Xi.event,Xi)),z-Oe>11&&(a.save(),Oe=z)}ue&&(le[35]=z,le[44]=ct,le[45]=ht,le[46]=[0,512,1024,2048,3072][He],le[47]=[0,.78,.94,1,1.25][He],Kt(le,X.active?{...I,effects:X.flags,exposure:X.exposure}:I,He,Y.isCrew),ae.draw(le,S),X.active&&X.rendered())},ie=()=>{he=!0,cancelAnimationFrame(Le),a.save(),H.abort(),k.close(),ae.dispose(),r.replaceChildren()};try{G(performance.now())}catch(w){throw ie(),w}return t.hidden=!0,e.focus({preventScroll:!0}),ie}export{An as showroom,nc as start};
