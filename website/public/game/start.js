var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115,pivot:116,pivot_side:117,pivot_yaw:118,pivot_wait:119,pivot_cd:120,braking:121,brake_loss:122,pivot_release:123},ye=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Z={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},Xe=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],B={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},nr=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Er=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var ke="#19101d",bt="#120c17",Pt="#fff8e9",Fa="#e46726",Rr=i=>"#"+i.toString(16).padStart(6,"0"),ri=112;function Ct(){let i=document.createElement("canvas");return i.width=i.height=256,i}function Pr(i,e,r){let t=e[Z.person],s=e[Z.expression],a=Rr(e[Z.skin]),o=Rr(e[Z.eyes]),n=[1,3,6,8,10].includes(t),l=t===3||t===10,d=t===2||t===5||t===11,u=d?1.12:t===0?1.04:n?.84:t===4?.89:1.01,g=s===3||s===4,m=[0,2,5].includes(s),p=s===5,f=(t===2||t===5||t===9)&&m,v=t===11||t===5||t===9,h=i.getContext("2d",{willReadFrequently:!0});h.resetTransform(),h.globalAlpha=1,h.fillStyle=a,h.fillRect(0,0,256,256);let b=(S,T=bt,U=1)=>{h.fillStyle=T,h.globalAlpha=U,h.fill(new Path2D(S)),h.globalAlpha=1};function x(S,T=ke,U=1,N=1){h.lineCap="round",h.strokeStyle=T,h.lineWidth=U,h.globalAlpha=N,h.stroke(new Path2D(S)),h.globalAlpha=1}function w(S,T,U,N=bt,$=1){h.fillStyle=N,h.globalAlpha=$,h.beginPath(),h.arc(S,T,U,0,Math.PI*2),h.fill(),h.globalAlpha=1}let z=h.createLinearGradient(0,0,0,240);z.addColorStop(0,"#7c1b2cb0"),z.addColorStop(.28,"#7c1b2c00"),z.addColorStop(.57,"#ff512316"),z.addColorStop(.94,"#76102c20"),h.fillStyle=z,h.fillRect(0,0,256,256);for(let S of[-1,1]){h.save(),h.translate(128,100),h.scale(S,1),b("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),b("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),b("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let T=h.createRadialGradient(58,30,0,58,30,36);if(T.addColorStop(0,"#ff442332"),T.addColorStop(1,"#ff591300"),h.fillStyle=T,h.fillRect(20,10,80,54),!n&&t!==7)for(let E=0;E<7;E++){let D=51+E*5,q=23-1.34*E;x(`M${D} ${q+7}l6 -8`,ke,E===0||E===6?.68:1.14,.52)}if(v)for(let E=0;E<19;E++){let D=4+(E*43+(S<0?14:32))%79,q=22+Math.sin(D*.237+E*3.2)*6+E%3*4;w(D,q,E%4===0?1.54:1,"#552017",E%2?.7:.51)}else(t===0&&S>0||t===4&&S<0)&&w(t===0?58:73,19,1.84,"#511610");let U=r===2&&S<0,N=r===1||U||r===3&&t===5,$=d?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(h.save(),h.translate(t===3?49:50,d?1:-1),h.rotate($+(S<0&&p?-.045:0)),h.scale(t===1?1.08:t===2?1.035:.996,u),N)b("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),x("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",ke,1.5),n||b("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let E="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";b(E,Pt),h.save(),h.clip(new Path2D(E));let D=-3-S*(t===1?4:t===11?3:t===7?-2:1.4),q=d?13.1:n?11.7:12.3;w(D,-.06,q,ke),w(D,.5,q-2,o),b(`M${D-9} 2q9 10 18 0q-7 16 -18 0Z`,Fa,.49),w(D,-1,6.5,bt),b("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),w(D-4*S,-4,3.15,"#fff"),w(D+5*S,3.2,1.42,"#fff"),w(D-3,7,1.56,"#ffc275",.9),h.restore(),b("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),b("M-28 5L-31 11L-24 7L-16 6Z"),b("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),x("M-27 7L-21 9 M6 13Q16 11 20 8",ke,1.18),!n&&t!==4&&(b("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),b("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),b("M14 8L25 7L17 5L27 4L21 2Z")),x("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",ke,1.2,.87)}h.restore();let k=t===1?-.03:g?.182:t===0?.195:m&&!d?.13:0,M=S>0&&(p||t===1)||S<0&&t===9?7:0;h.save(),h.translate(14,(t===0?-10:-16)-M+4*k+(N?-3:0)),h.rotate(-k),h.scale(1,n?1.32:1),b(d&&m?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",ke),n&&x("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",ke,1.2),t===4&&S<0&&x("M39 -23L42 -7M45 -24L48 -7",a,3),h.restore(),h.restore()}if(h.save(),h.translate(128,100),b("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),b("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),b("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),b("M0 53L6 51L1 55L-5 52Z","#602021"),x("M2 39L5 43L1 43",Pt,1.78,.94),n&&x("M12 40L18 44L16 50M-12 5L-10 18",ke,1.42,.8),(t===10||t===1)&&b(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",ke),t===6||t===10||t===1)for(let S=0;S<102;S++){let T=S*47%168-84,U=(t===6?92:t===1?102:81)-Math.abs(T)*.58+22*Math.sin(92*S)*Math.sin(92*S)+S%4*4;(Math.abs(T)>40||U>96)&&x(`M${T} ${U}l${T>0?-2:2} ${4+S%4}`,t===6?bt:S%4?"#39233b":bt,S%3?.91:1.6,S%3?.7:.52)}(t===3||t===10)&&(b("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",bt),t===10&&b("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),h.translate(0,76),h.rotate(t===1?.066:p?-.165:t===0?-.095:-.044),f?(b("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),b("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),b("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",Pt),b("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),x("M-17 18Q-9 14 -3 16","#ffc9a1",2)):m||t===1&&!g?(h.scale(t===1?.82:p?.88:.94,p?.76:t===1?.44:.93),b("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),b("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),b("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",Pt),b("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",Pt),x("M-49 -14L-56 -8M49 -18L47 -22",ke,1.46),x("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(b("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",n?.45:.83),b("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),x("M-11 10L5 11",ke,1.4,.86)),h.restore()}function Cr(){return Er.flatMap(i=>[0,1].map(e=>{let r=Ct();return Pr(r,Uint32Array.from(i),e),r}))}function ai(i,e){let r="";return t=>{let s=[t[Z.person],t[Z.expression],t[Z.eyes],t[Z.skin]].join("/");if(r!==s){for(let a=0;a<4;a++){let o=e[ri+a];Pr(o,t,a),i.update(ri+a,o)}r=s}}}var F=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],he=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],$a=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],me=$a.map(([i,e,r,t],s)=>({file:i,title:e,genre:r,bpm:t,zone:s%7,art:"record-"+s%7+".webp"}));var _r=(i,e)=>!F.some(r=>Math.abs(i-r.x)<=144&&Math.abs(e-r.z)<=144),_t=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],sr=-1.05,Da=(1<<_t.length)-1,It=520,Ft=1024,yt=64,$t=4096,$e=(i,e)=>(i[48]&e)!==0;function Ba(i){let e=i[32],r=i[34],t=i[36];if(Math.hypot(e+288,r-119)<93||_r(e,r))return!0;let s=Math.min(1.5,Math.atan(i[38]*i[39])+.16);for(let a=-2;a<=2;a++){let o=t+s*a*.5;for(let n of[22,55,104])if(_r(e+Math.sin(o)*n,r-Math.cos(o)*n))return!0}return!1}function ni(i,e,r,t=!1){let s=e.effects&Da;e.smoothing&&r>1&&(s|=$t),r===1&&(s&=~(It|Ft|yt)),(t||!Ba(i))&&(s&=~yt),i[48]=s,i[49]=r,i[50]=sr,i[51]=e.exposure/100}function Ir(i){let e=new ArrayBuffer(4194304),r=16,t=s=>(...a)=>{let o=i(s,e,...a);if(o<0)throw Error("Desktop simulation rejected call "+s+" ("+o+")");return o};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(s,a){let o=Math.ceil(r/a)*a;return!s||o+s>e.byteLength?0:(r=o+s,o)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var Ua=new URL("./",import.meta.url);function we(i){return new URL(i,Ua).href}async function si(i){let e=await fetch(we(i));if(!e.ok)throw Error("Could not load "+i+" ("+e.status+")");let r=await e.arrayBuffer();if(new Uint8Array(r,0,Math.min(r.byteLength,1))[0]!==31)return r;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let t=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}var xt=class i{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(ye),this.outfit.set(Xe)}reserve(e){let r=this.e.blood_alloc(e,16)>>>0;if(!r)throw Error("Simulation memory exhausted");return r}get rider(){return new Float32Array(this.e.memory.buffer,this.p,ye.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,Xe.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new i(Ir(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await si("circuit.wasm"));return new i(e.exports)}frame(e,r,t,s,a,o,n,l){return this.e.ac_view(this.view,52,e,r,t,s,a,o,n,l),this.camera}figure(e,r=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,ye.length).set(e);let s=this.e.ac_pose(e?this.display:this.p,r,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,s*20)}step(e,r,t=0,s=0,a=0){this.e.ac_step(this.p,this.shapes,this.count,e,r,t,s,a)}};async function Fr(i){return Ha(i,await si("city/"+i+".bin"))}function Ha(i,e){let[r,t,s,a]=new Uint32Array(e,0,4);if(r!==1413695297||t!==1||16+s*80+a*32!==e.byteLength)throw Error("Incompatible city file");return{index:i,pieces:new Float32Array(e,16,s*20),shapes:new Float32Array(e,16+s*80,a*8)}}var li=(i,e)=>F.findIndex(r=>Math.abs(i-r.x)<=144.001&&Math.abs(e-r.z)<=144.001);function Ga(i,e){let r=0,t=1/0;return F.forEach((s,a)=>{let o=(i-s.x)**2+(e-s.z)**2;o<t&&(t=o,r=a)}),r}var De=24,or=(i,e)=>i*2048+e,Dt=class{constructor(e){this.data=e;let r=e.shapes,t=e.pieces,s=new Map;for(let a=0;a<t.length;a+=20){let o=Math.floor(t[a+3]/De),n=Math.floor(t[a+11]/De),l=or(o,n),d=s.get(l);d||(d={x:(o+.5)*De,z:(n+.5)*De,r:18,offsets:[]},s.set(l,d));let u=Math.max(Math.hypot(t[a],t[a+2]),Math.hypot(t[a+4],t[a+6]),Math.hypot(t[a+8],t[a+10]));d.r=Math.max(d.r,18+u*.76),d.offsets.push(a)}this.groups=[...s.values()];for(let a=0;a<r.length;a+=8){let[o,n,l,d,u,g,m,p]=r.subarray(a,a+8);if(o>=10){this.spots.push({zone:e.index,id:p,x:n,y:l,z:d,type:o,turn:u});continue}let f=o===3?Math.min(n,u):n-u/2,v=o===3?Math.max(n,u):n+u/2,h=o===3?Math.min(d,m):d-m/2,b=o===3?Math.max(d,m):d+m/2;for(let x=Math.floor((f-10)/De);x<=Math.floor((v+10)/De);x++)for(let w=Math.floor((h-10)/De);w<=Math.floor((b+10)/De);w++){let z=or(x,w),S=this.cells.get(z);S||(S=[],this.cells.set(z,S)),S.push(a)}}}data;groups=[];cells=new Map;spots=[];draw(e,r,t){let s=this.data.pieces,a=r[32],o=r[34],n=r[36],l=Math.sin(n),d=Math.cos(n),u=Math.min(1.52,Math.atan(r[38]*r[39])+.12),g=Math.sin(u),m=Math.cos(u);for(let p of this.groups){let f=p.x-a,v=p.z-o,h=Math.hypot(f,v),b=f*l-v*d,x=f*d+v*l;if(!(h-p.r>t||h-p.r>26&&b*g-Math.abs(x)*m<-p.r))if(h<63+p.r)for(let w of p.offsets)e.groups[s[w+19]].append(s,w);else{let w=h*.0095;for(let z of p.offsets){let S=Math.abs(s[z])+Math.abs(s[z+1])+Math.abs(s[z+2]),T=Math.abs(s[z+4])+Math.abs(s[z+5])+Math.abs(s[z+6]),U=Math.abs(s[z+8])+Math.abs(s[z+9])+Math.abs(s[z+10]);S+T+U<3.2*w||Math.max(S,T,U)<w||e.groups[s[z+19]].append(s,z)}}}}},oi=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=F.length)throw Error("Unknown district");let r=this.zones.get(e);if(r)return r;let t=this.pending.get(e);if(t)return t;let s=Fr(e).then(a=>{let o=new Dt(a);return this.zones.set(e,o),this.key=1/0,this.onload(o),o}).finally(()=>this.pending.delete(e));return this.pending.set(e,s),s}stream(e,r){let t=Ga(e,r);return this.lastZone=t,F.forEach((s,a)=>{let o=Math.max(0,Math.abs(e-s.x)-144),n=Math.max(0,Math.abs(r-s.z)-144);o*o+n*n<188**2&&!this.zones.has(a)&&!this.pending.has(a)&&this.load(a).catch(()=>this.fault("Could not stream "+s.name))}),t}collisions(e,r,t){let s=or(Math.floor(r/De),Math.floor(t/De));if(s!==this.key){this.key=s;let a=e.world,o=0;this.active=[];for(let n of this.zones.values()){this.active.push(...n.spots);let l=n.cells.get(s);if(l)for(let d of l)a.set(n.data.shapes.subarray(d,d+8),o*8),o++}this.size=o}e.count=this.size}draw(e,r,t){for(let s of this.zones.values())s.draw(e,r,t);e.part(0,0,sr-.5,-288,1800,1,1800,1285592,8)}};var lr=4096,ci=class{constructor(e){this.k=e;this.pieces=e.reserve(lr*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let r=e.e.ac_harbor(this.pieces,lr);if(!r)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new Dt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,r*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,r,t,s,a){let o=this.k,n=o.rider;e.collisions(o,n[c.x],n[c.z]);for(let l of e.zones.values()){let d=l.data.index,u=F[d];if(Math.abs(u.x-n[c.x])>144+a*.7||Math.abs(u.z-n[c.z])>144+a*.7)continue;let g=o.e.ac_live(o.p,d,t,s[d]||0,this.pieces,lr,this.bodies,120,this.info,2);if(!g)continue;let m=o.e.memory.buffer,p=new Uint32Array(m,this.info,2)[1];r.add(new Float32Array(m,this.pieces,g*20)),o.world.set(new Float32Array(m,this.bodies,p*8),o.count*8),o.count+=p}}},di=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,r,t,s,a=14,o=1){for(let n=0;n<a;n++){let l=Math.random()*Math.PI*2,d=Math.random()*3.1*o,u=.19+Math.random()*.54;this.particles.push({x:e,y:r,z:t,vx:d*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:d*Math.sin(l),t:u,duration:u,hue:n%4?s:16776130,mesh:n%3?21:0,width:.06+Math.random()*.17})}}update(e,r,t,s,a){let o=t[c.x],n=t[c.y],l=t[c.z],d=t[c.mode],u=t[c.yaw],g=t[c.speed]>8,m=d===2||d===5||d===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,n,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,n+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,n+.75,l,s,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,g&&this.wheel>.018&&d!==1){this.wheel=0;for(let p of[-1,1]){let f=o+p*Math.cos(u)*.18,v=l+p*Math.sin(u)*.18;if(m)for(let b=0;b<4;b++){let x=.18+Math.random()*.15;this.particles.push({x:f,y:n+.06,z:v,vx:-Math.sin(u)*3.5+p*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(u)*3.5+p*Math.random()*2.7,t:x,duration:x,hue:b%2?s:16772408,mesh:0,width:.044})}let h=m?.32:.16;this.particles.push({x:f,y:n+.064,z:v,vx:0,vy:.19,vz:0,t:h,duration:h,hue:s,mesh:1,width:m?.081:.034})}}for(let p=this.particles.length-1;p>=0;p--){let f=this.particles[p];if(f.t-=e,f.t<=0||p>240||a){this.particles.splice(p,1);continue}let v=f.width*f.t/f.duration;f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e,f.mesh!==1&&(f.vy-=e*9.8),r.part(f.mesh,f.x,f.y,f.z,v,v,f.mesh===21?v:f.mesh===1?.8:v*8,f.hue,12,-u,0,f.t*5)}}};async function hi(){return Na(await si("prismkit.bin"))}function Na(i){let e=new DataView(i),r=new Uint8Array(i),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(r.length<8||e.getUint32(0,!0)!==843793217)throw t();let s=e.getUint32(4,!0);if(s===0||s>192)throw t();let a=[],o=8;for(let n=0;n<s;n++){if(o+80>r.length)throw t();let l=e.getUint32(o,!0),d=e.getUint32(o+4,!0),u=e.getUint32(o+8,!0),g=e.getFloat32(o+12,!0),m=d+u;if(l>65535||l===0||!d||d%3||u%3||u>d||!(g>=0&&g<1e4)||o+80+l*16+2*m>r.length)throw t();let p=new Float32Array(l*8),f=new Uint16Array(m),v=o+16;o+=80;for(let b=0;b<8;b++){let x=e.getFloat32(v+b*8,!0),w=e.getFloat32(v+b*8+4,!0);if(!Number.isFinite(x)||!(w>=0&&w<1e4))throw t();for(let z=0;z<l;z++)p[z*8+b]=x+(r[o+z]+256*r[o+z+l])*w;o+=2*l}let h=0;for(let b=0;b<m;b++){if(h=h+r[o+b]+256*r[o+b+m]&65535,h>=l)throw t();f[b]=h}o+=2*m,a.push({vertices:p,indices:f,count:d,low:u,error:g})}if(o!==r.length)throw t();return a}function fi(i,e,r){if(!i.low||!e.n)return!1;let t=r[49]===4?.48:r[49]===3?.94:r[49]===2?1.29:1.85,s=i.error*r[45]/(2*r[39]*t),a=e.data;for(let o=0;o<e.n*20;o+=20){let n=a[o+3]-r[32],l=a[o+7]-r[33],d=a[o+11]-r[34],u=a[o]*a[o]+a[o+1]*a[o+1]+a[o+2]*a[o+2],g=a[o+4]*a[o+4]+a[o+5]*a[o+5]+a[o+6]*a[o+6],m=a[o+8]*a[o+8]+a[o+9]*a[o+9]+a[o+10]*a[o+10],p=n*n+l*l+d*d;if(p<9||Math.max(u,g,m)*s*s>p)return!1}return!0}var cr=class{data=new Float32Array(640);n=0;room(e){let r=(this.n+e)*20;if(r>this.data.length){let t=new Float32Array(Math.max(r,this.data.length*2));t.set(this.data),this.data=t}}append(e,r){this.room(1);let t=this.n++*20,s=r+20;for(;r<s;)this.data[t++]=e[r++]}},kt=class{groups=Array.from({length:192},()=>new cr);clear(){for(let e of this.groups)e.n=0}add(e){for(let r=0;r<e.length;r+=20)this.groups[e[r+19]].append(e,r)}part(e,r,t,s,a,o,n,l,d=0,u=0,g=0,m=0,p=0){let f=this.groups[e];f.room(1);let v=f.data,h=Math.sin(u),b=Math.cos(u),x=Math.cos(g),w=Math.sin(g),z=Math.cos(m),S=Math.sin(m),T=f.n++*20;v[T++]=(b*z+h*w*S)*a,v[T++]=x*S*a,v[T++]=(b*w*S-h*z)*a,v[T++]=r,v[T++]=(h*w*z-b*S)*o,v[T++]=x*z*o,v[T++]=(h*S+b*w*z)*o,v[T++]=t,v[T++]=h*x*n,v[T++]=-w*n,v[T++]=b*x*n,v[T++]=s,v[T++]=(l>>16&255)/255,v[T++]=(l>>8&255)/255,v[T++]=(l&255)/255,v[T++]=d,v[T++]=1,v[T++]=1,v[T++]=p,v[T++]=e}};var $r=`diagnostic(off, derivative_uniformity);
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

`;var Dr=`diagnostic(off, derivative_uniformity);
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
`;var Br=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var dr=80;async function ui(i,e,r,t=!1){if(!navigator.gpu)return;let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s||!t&&s.info?.isFallbackAdapter)return;let a=await s.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();a.pushErrorScope("validation");let n=a.createBuffer({label:"Camera",size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createShaderModule({label:"City ink",code:$r}),d=a.createShaderModule({label:"Halftone edges",code:Dr}),u=a.createShaderModule({label:"Paper mipmaps",code:Br}),g=(R,y)=>{let A=a.createBuffer({size:Math.ceil(R.byteLength/4)*4,usage:y,mappedAtCreation:!0});return new Uint8Array(A.getMappedRange()).set(new Uint8Array(R.buffer,R.byteOffset,R.byteLength)),A.unmap(),A},m=e.map(R=>({vertex:g(R.vertices,GPUBufferUsage.VERTEX),indices:g(R.indices,GPUBufferUsage.INDEX),count:R.count,low:R.low,offset:0,small:!1})),p=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(R,y)=>({shaderLocation:3+y,offset:y*16,format:"float32x4"}))}],f={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),h=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),b=R=>a.createRenderPipelineAsync({label:R,layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:R,targets:[{format:"rgba8unorm"}]}}),x=await Promise.all([a.createRenderPipelineAsync({label:"Sun",layout:a.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:p},depthStencil:{...f,depthBias:2,depthBiasSlopeScale:1.1}}),a.createRenderPipelineAsync({label:"Ink",layout:a.createPipelineLayout({bindGroupLayouts:[v,h]}),vertex:{module:l,entryPoint:"meshVertex",buffers:p},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:f}),a.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"printColor",targets:[{format:o}]}}),a.createComputePipelineAsync({layout:"auto",compute:{module:u,entryPoint:"reduce"}}),a.createRenderPipelineAsync({label:"Planar reflection",layout:a.createPipelineLayout({bindGroupLayouts:[v,h]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:p},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:f}),b("ambientColor"),b("glowColor"),b("blurX"),b("blurY"),a.createRenderPipelineAsync({label:"Subpixel coverage",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"edgeColor",targets:[{format:o}]}})]).catch(async R=>{let A=(await Promise.all([l,d,u].map(_=>_.getCompilationInfo()))).flatMap(_=>_.messages.map(W=>W.lineNum+":"+W.linePos+" "+W.message));throw a.destroy(),Error(A.join(`
`)||R.message)}),[w,z,S,T,U,N,$,k,M,E]=x,D=(R,...y)=>a.createBindGroup({layout:R,entries:y.map((A,_)=>({binding:_,resource:A}))}),q=D(v,{buffer:n}),J=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,te=a.createTexture({label:"Paper",size:[256,256,r.length],mipLevelCount:9,format:"rgba8unorm",usage:J|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),pe=te.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),de=a.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),P=a.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),L=(R,y)=>{let A=y.getContext("2d").getImageData(0,0,256,256).data;a.queue.writeTexture({texture:te,origin:[0,0,R]},A,{bytesPerRow:1024},[256,256,1])},C=(R,y)=>{let A=a.createCommandEncoder(),_=A.beginComputePass();_.setPipeline(T);let W=(V,ne)=>te.createView({dimension:"2d-array",baseMipLevel:V,mipLevelCount:1,baseArrayLayer:R,arrayLayerCount:y,usage:ne});for(let V=1;V<=8;V++){_.setBindGroup(0,D(T.getBindGroupLayout(0),W(V-1,GPUTextureUsage.TEXTURE_BINDING),W(V,GPUTextureUsage.STORAGE_BINDING)));let ne=Math.ceil((256>>V)/8);_.dispatchWorkgroups(ne,ne,y)}_.end(),a.queue.submit([A.finish()])};r.forEach((R,y)=>L(y,R)),C(0,r.length);let j=await a.popErrorScope();if(j)throw a.destroy(),Error(j.message);let H=i.getContext("webgpu");if(!H){a.destroy();return}H.configure({device:a,format:o,alphaMode:"opaque"});let Q=!1;a.lost.then(R=>{!Q&&R.reason!=="destroyed"&&i.dispatchEvent(new Event("graphics-lost"))});let oe=(R,y,A)=>a.createTexture({size:[R,y],format:A,usage:J}),Y=(R,y,A,_=!1)=>{let W=Math.ceil(R/A),V=Math.ceil(y/A),ne=oe(W,V,"rgba8unorm"),Qe=_?oe(W,V,"depth24plus"):void 0;return{color:ne,z:Qe,view:ne.createView(),depth:Qe?.createView()}},xe,ve,be,Le,Se,ae,Te,_e,ze,Ze,Tt=Y(1,1,1),Ie=a.createSampler({minFilter:"linear",magFilter:"linear"}),zt,Jt,ei,At,ie,X,Ae,Ge,qe=new Float32Array(0),Et=0,Ne=(...R)=>R.forEach(y=>{y?.color?.destroy(),y?.z?.destroy()});function Ee(R,y){return a.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}},...y.map(([A,_])=>({binding:A,resource:_}))]})}function ft(R,y,A,_){xe?.width===A&&ae?.color?.width===R&&ae?.color?.height===y&&Et===_||(Et=_,xe?.destroy(),xe=oe(A,A,"depth24plus"),ve=xe.createView(),Ne(ae,Te,_e,ze,Ze),ae=Y(R,y,1,!0),Te=Y(R,y,2,!0),_e=Y(R,y,2),ze=Y(R,y,_),Ze=Y(R,y,_),zt=D(h,pe,de,ve,P,Te.view,Ie),Jt=D(h,pe,de,ve,P,Tt.view,Ie),ei=Ee(N,[[2,ae.depth],[6,ve],[7,P]]),ie=Ee($,[[1,ae.view]]),X=Ee(k,[[5,Ie],[8,ze.view]]),Ae=Ee(M,[[5,Ie],[8,Ze.view]]),At=Ee(S,[[1,ae.view],[2,ae.depth],[3,_e.view],[4,ze.view],[5,Ie]]))}function ut(R,y){let A=0;for(let _=0;_<m.length;_++)m[_].offset=A*dr,A+=R.groups[_].n;qe.length<A*20&&(qe=new Float32Array(Math.max(A*30,32768)),Ge?.destroy(),Ge=a.createBuffer({size:qe.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let _=0;_<m.length;_++){let W=R.groups[_];m[_].small=fi(e[_],W,y),W.n&&qe.set(W.data.subarray(0,W.n*20),m[_].offset/4)}a.queue.writeBuffer(Ge,0,qe.buffer,0,A*dr)}function pt(R,y,A){R.setPipeline(A),R.setBindGroup(0,q),A!==w&&R.setBindGroup(1,A===U?Jt:zt);for(let _=0;_<m.length;_++){let W=y.groups[_].n;if(W){let V=m[_];R.setVertexBuffer(0,V.vertex),R.setVertexBuffer(1,Ge,V.offset,W*dr);let ne=V.low>0&&(A!==z||V.small);R.setIndexBuffer(V.indices,"uint16"),R.drawIndexed(ne?V.low:V.count,W,ne?V.count:0)}}R.end()}let Fe=R=>({view:R,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),mt=R=>({view:R,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:s.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(s.info?.description||""),update(R,y){L(R,y),C(R,1)},draw(R,y){ft(i.width,i.height,Math.max(1,R[46]),R[49]===4?3:4),a.queue.writeBuffer(n,0,R.buffer,R.byteOffset,208),ut(y,R);let A=a.createCommandEncoder(),_=(V,ne,Qe)=>{let Ye=A.beginRenderPass({colorAttachments:[mt(V)]});Ye.setPipeline(ne),Ye.setBindGroup(0,Qe),Ye.draw(3),Ye.end()};R[46]>1&&pt(A.beginRenderPass({colorAttachments:[],depthStencilAttachment:Fe(ve)}),y,w),$e(R,yt)&&pt(A.beginRenderPass({colorAttachments:[mt(Te.view)],depthStencilAttachment:Fe(Te.depth)}),y,U),pt(A.beginRenderPass({colorAttachments:[mt(ae.view)],depthStencilAttachment:Fe(ae.depth)}),y,z),$e(R,It)&&_(_e.view,N,ei),$e(R,Ft)&&(_(ze.view,$,ie),_(Ze.view,k,X),_(ze.view,M,Ae));let W=H.getCurrentTexture().createView();$e(R,$t)?((!be||be.width!==i.width||be.height!==i.height)&&(be?.destroy(),be=oe(i.width,i.height,o),Le=be.createView(),Se=Ee(E,[[5,Ie],[8,Le]])),_(Le,S,At),_(W,E,Se)):_(W,S,At),a.queue.submit([A.finish()])},dispose(){Q=!0,H.unconfigure(),be?.destroy();for(let R of m)R.vertex.destroy(),R.indices.destroy();Ge?.destroy(),n.destroy(),Ne(ae,Te,_e,ze,Ze,Tt),xe?.destroy(),te.destroy(),a.destroy()}}}var pi=`#version 300 es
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
`;var hr=`#version 300 es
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
`;var rt=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var at=`#version 300 es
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
`;function Oe(i,e,r){let t=i.createProgram();for(let[s,a]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,r]]){let o=i.createShader(s);if(i.shaderSource(o,a),i.compileShader(o),!i.getShaderParameter(o,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(o)||"Shader rejected");i.attachShader(t,o),i.deleteShader(o)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t)||"Shader link failed");return i.uniformBlockBinding(t,i.getUniformBlockIndex(t,"Camera"),0),t}function mi(i,e,r){let t=i.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let s=Oe(t,pi,hr),a=Oe(t,pi.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=Oe(t,rt,at),n=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferData(t.UNIFORM_BUFFER,208,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,n);let l=e.map(({vertices:L,indices:C})=>{let j=t.createVertexArray();t.bindVertexArray(j);let H=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,H),t.bufferData(t.ARRAY_BUFFER,L,t.STATIC_DRAW);let Q=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Q),t.bufferData(t.ELEMENT_ARRAY_BUFFER,C,t.STATIC_DRAW);for(let Y=0;Y<3;Y++)t.enableVertexAttribArray(Y),t.vertexAttribPointer(Y,Y===2?2:3,t.FLOAT,!1,32,Y*12);let oe=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,oe);for(let Y=0;Y<5;Y++)t.enableVertexAttribArray(3+Y),t.vertexAttribPointer(3+Y,4,t.FLOAT,!1,80,Y*16),t.vertexAttribDivisor(Y+3,1);return{vao:j,v:H,e:Q,instances:oe,capacity:0,small:!1}});t.bindVertexArray(null);let d=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,r.length);let u=(L,C)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,C,256,256,1,t.RGBA,t.UNSIGNED_BYTE,L)};r.forEach(u),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let g=t.getExtension("EXT_texture_filter_anisotropic");g&&t.texParameterf(t.TEXTURE_2D_ARRAY,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let m=(L,C)=>L.replace("#version 300 es",`#version 300 es
#define `+C),p=Oe(t,m(pi,"REFLECT"),m(hr,"REFLECT")),f=Oe(t,rt,m(at,"AIR")),v=Oe(t,rt,m(at,"GLOW")),h=Oe(t,rt,m(at,"CROSS")),b=Oe(t,rt,m(at,"DOWN")),x=Oe(t,rt,m(at,"EDGES")),w=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let L of[s,p,o,f,v,h,b,x])t.useProgram(L),w.forEach((C,j)=>{let H=t.getUniformLocation(L,C);H!==null&&t.uniform1i(H,j)});function z(L,C){return{fbo:t.createFramebuffer(),width:0,height:0,z:L?t.createTexture():null,color:C?t.createTexture():null}}let S=z(!0,!1),T=z(!0,!0),U=z(!0,!0),N=z(!1,!0),$=z(!1,!0),k=z(!1,!0),M=z(!1,!0),E=z(!1,!0),D=[S,T,U,N,$,k,M,E],q=(L,C)=>{t.activeTexture(t.TEXTURE0+L),t.bindTexture(t.TEXTURE_2D,C)},J=(L,C,j)=>{if(!(L.width===C&&L.height===j)){L.width=C,L.height=j,t.bindFramebuffer(t.FRAMEBUFFER,L.fbo);for(let H of[L.color,L.z]){if(!H)continue;let Q=H===L.z;q(9,H),t.texImage2D(t.TEXTURE_2D,0,Q?t.DEPTH_COMPONENT24:t.RGBA8,C,j,0,Q?t.DEPTH_COMPONENT:t.RGBA,Q?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let oe=L===S||!Q&&L!==T?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,Q?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,H,0)}if(L===S&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");q(9,null)}};J(E,1,1);let te=L=>{t.bindFramebuffer(t.FRAMEBUFFER,L.fbo),t.viewport(0,0,L.width,L.height)},pe=(L,C=!1)=>{for(let j=0;j<l.length;j++){let H=L.groups[j].n;if(!H)continue;t.bindVertexArray(l[j].vao);let Q=e[j],oe=Q.low>0&&(C||l[j].small);t.drawElementsInstanced(t.TRIANGLES,oe?Q.low:Q.count,t.UNSIGNED_SHORT,oe?Q.count*2:0,H)}},de=(L,C)=>{te(L),t.useProgram(C),t.drawArrays(t.TRIANGLES,0,3)},P=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!P&&/swiftshader|llvmpipe|software/i.test(t.getParameter(P.UNMASKED_RENDERER_WEBGL)),update(L,C){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),u(C,L),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(L,C){let j=i.width,H=i.height,Q=Math.max(L[46],1),oe=$e(L,Ft),Y=$e(L,It),xe=$e(L,yt),ve=$e(L,$t);ve&&J(M,j,H);let be=L[49]===4?3:4;J(S,Q,Q),J(T,j,H),xe&&J(U,Math.ceil(j/2),Math.ceil(H/2)),Y&&J(N,Math.ceil(j/2),Math.ceil(H/2)),oe&&(J($,Math.ceil(j/be),Math.ceil(H/be)),J(k,$.width,$.height)),t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferSubData(t.UNIFORM_BUFFER,0,L);for(let Le=0;Le<l.length;Le++){let Se=l[Le],ae=C.groups[Le];ae.n&&(Se.small=fi(e[Le],ae,L),t.bindBuffer(t.ARRAY_BUFFER,Se.instances),ae.data.length>Se.capacity&&(Se.capacity=ae.data.length,t.bufferData(t.ARRAY_BUFFER,Se.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,ae.data,0,ae.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),Q>1&&(te(S),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(a),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),pe(C,!0),t.disable(t.POLYGON_OFFSET_FILL)),q(1,S.z),q(4,E.color),xe&&(te(U),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(p),pe(C,!0),q(4,U.color)),te(T),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(s),pe(C),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),q(2,T.color),q(3,T.z),Y&&de(N,f),oe&&(de($,v),q(6,$.color),de(k,h),q(6,k.color),de($,b)),q(5,Y?N.color:E.color),q(7,oe?$.color:E.color),ve&&(de(M,o),q(6,M.color)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,j,H),t.useProgram(ve?x:o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let L of[s,a,p,o,f,v,h,b,x])t.deleteProgram(L);t.deleteBuffer(n),l.forEach(L=>{t.deleteBuffer(L.instances),t.deleteBuffer(L.v),t.deleteBuffer(L.e),t.deleteVertexArray(L.vao)}),t.deleteTexture(d);for(let L of D)t.deleteTexture(L.color),t.deleteTexture(L.z),t.deleteFramebuffer(L.fbo)}}}function Ur(){let i=[];function e(){let k=Ct();return i.push(k),k.getContext("2d")}let r=e();r.fillStyle="#17121e",r.fillRect(0,66,256,41),r.fillRect(0,220,256,6),r.fillStyle="#fff4dd",r.fillRect(0,70,256,22),r.fillRect(0,212,256,6),r.fillStyle="#ff6127",r.fillRect(0,33,256,30);let t=(k,M,E="#180f22")=>{k.fillStyle=E,k.fill(new Path2D(M))},s="#120d20df",a="#12092c66",o="#e0ccff33";t(r,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",a);let n=e(),l=e(),d=e(),u=e();for(let k of[n,l]){for(let M of[63,192])k.fillStyle=a,k.fillRect(M,0,2,256),k.fillStyle=o,k.fillRect(M+3,0,1,256),k.strokeStyle=s,k.lineWidth=.78,k.setLineDash([3,2]),k.beginPath(),k.moveTo(M+5,0),k.lineTo(M+5,256),k.stroke();t(k,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",s),t(k,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",a),t(k,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(n,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",s),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",s);for(let k of[n,l,u])for(let M=0;M<49;M++){let E=43*M%256,D=(12*M*M+29*M)%251;k.fillStyle=a,k.fillRect(E,D,.65,3+M%6)}for(let k of[u,d]){k.fillStyle=a,k.fillRect(0,227,256,3),k.fillRect(0,183,256,1);for(let M=0;M<62;M++)k.fillStyle=s,k.fillRect(M*4,218,2.6,1.72)}for(let k of[-1,1]){d.save(),d.translate(k<0?256:0,0),d.scale(k,1),t(d,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",a),d.fillStyle=s;for(let M=0;M<5;M++)d.fillRect(94+4*M,103+2*M,2,6),d.fillRect(3+5*M,176+2*M,1.8,3);d.restore()}let g=e(),m=e();for(let k=0;k<42;k++){let M=6.12*k;g.fillStyle="#4935509e",g.fillRect(M,0,2,256),g.fillStyle="#10091bd0",g.fillRect(M+2.7,0,2,256)}g.fillStyle=s,g.fillRect(0,146,256,9),g.fillRect(0,215,256,4),t(m,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(m,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(m,"M124 146L121 0H132L133 154L149 256H111Z",s);let p=e(),f=e(),v=e();for(let k of[p,f]){k.strokeStyle=s,k.lineWidth=1.4,k.setLineDash([7,2]);for(let M of[142,147,224,232,237])k.beginPath(),k.moveTo(0,M),k.lineTo(256,M),k.stroke();k.fillStyle=a,k.fillRect(0,220,256,3);for(let M=0;M<6;M++)k.fillRect(43*M,0,1.42,141)}for(let k=0;k<3;k++)v.fillStyle=k===0?a:o,v.fillRect(0,16+k*33,256,5);v.fillStyle=s,v.fillRect(0,8,256,6);let h=(k,M,E,D)=>{k.fillStyle=D,k.fillRect(0,M,256,E)},b="#fff5dd",x="#1d172a",w="#fa3718";for(let k=0;k<12;k++){let M=e();if(k===0){M.drawImage(r.canvas,0,0);continue}if(k===1){for(let E=0;E<256;E+=5)for(let D=0;D<256;D+=4)M.fillStyle=a,M.fillRect(D+E%2,E,1.2,2);h(M,199,14,x),h(M,219,12,b),h(M,232,8,x)}else if(k===2)t(M,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",b),h(M,193,6,x);else if(k===3||k===4){let E=k===3?w:x;t(M,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",E),t(M,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",b),h(M,219,21,E),h(M,212,6,b)}else k===5||k===7?(h(M,196,8,x),t(M,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",k===7?x:"#215532")):k===6||k===9?(h(M,166,24,b),h(M,151,8,b),t(M,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",k===9?"#ff385c":b)):k===10?(h(M,205,23,x),h(M,107,7,w),t(M,"M40 216L76 22H136L188 222L132 141L117 50Z",x)):(h(M,56,31,x),h(M,221,27,x),h(M,81,7,"#2be2ff"),h(M,95,3,x));t(M,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",a)}let z=e();z.fillStyle=x,z.textAlign="center",z.font='italic 800 222px "Barlow Condensed"',z.fillText("08",120,207,235),h(z,225,9,x);let S=e(),T=e(),U=e(),N=e(),$=e();for(let k of[S,T,U,$])for(let M=0;M<256;M+=4)k.fillStyle=a,k.fillRect(M,0,1.21,256);h(S,33,31,b),h(S,86,23,b),h(S,192,9,b),h(T,36,7,x);for(let k=0;k<9;k++)t(T,`M${k*33+4} 68l7 0 -9 98 -8 0Z`,x);return h(U,39,22,w),h(U,65,9,b),h($,215,11,b),h($,237,9,x),t(N,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",s),i}var Ue="#fff5d4",fe="#101027",vi=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],Ya=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Xa=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Ka=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],Ja=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function je(i,e,...r){i.fillStyle=e,i.beginPath(),i.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)i.lineTo(r[t],r[t+1]);i.closePath(),i.fill()}function Be(i,e,r,t,s,a,o,n=0,l='800 italic 88px "Barlow Condensed"'){i.save(),i.textAlign="center",i.textBaseline="middle",i.font=l,i.translate(r,t),i.scale(s/Math.max(i.measureText(e).width,1),a/67),n&&(i.lineJoin="round",i.lineWidth=n,i.strokeStyle=fe,i.strokeText(e,0,0)),i.fillStyle=o,i.fillText(e,0,0),i.restore()}function Ke(i,e,r,t,s){i.fillStyle=s,i.beginPath(),i.arc(e,r,t,0,Math.PI*2),i.fill()}function gi(i,e,r,t,s,a){je(i,a,e,r-s,e+.16*t,r-.18*s,e+t,r,e+.16*t,r+.18*s,e,r+s,e-.16*t,r+.18*s,e-t,r,e-.16*t,r-.18*s)}function en(i,e,r,t,s,a){i.save(),i.translate(e,r),i.scale(t/100,t/100),i.rotate(-.19);for(let[o,n]of[[fe,6],[s,0]]){let l=39+n;je(i,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])Ke(i,o*16,-1,12,fe),Ke(i,o*16+2,0,7,Ue),Ke(i,o*16+5,-2,5,fe),je(i,a,o*45,-5,o*53,14,o*62,9,o*48,-15);je(i,Ue,-17,14,0,21,22,12,9,28,-9,26),i.restore()}function fr(i,e,r,t=330){i.fillStyle=r;for(let s=0;s<t;s++){let a=e()*256,o=e()*256;i.fillRect(a,o,e()*3+.31,e()*1.6+.3)}}function tn(i,e,r){let[t,s,a]=vi[e];for(let o=0;o<31;o++){let n=17+r()*219,l=89+r()*78,d=6+r()*15;Ke(i,n,l,d,o%2?a:t),Ke(i,n,l,d*.82,fe),o%3===0&&(i.fillRect(n,l,r()*2+1,49),Ke(i,n+1,l+49,1.8,fe))}for(let o=0;o<20;o++){let n=r()*220+15,l=r()*170+43;Ke(i,n,l,r()*5,o%2?t:a)}je(i,a,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),je(i,fe,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),i.save(),i.translate(128,132),i.rotate(-.12),i.transform(1,-.04,-.13,1,0,0);for(let[o,n,l]of[[10,t,18],[4,fe,12],[0,Ue,3]])Be(i,Ya[e],o*.34,o,205,93,n,l);i.restore(),je(i,s,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),gi(i,38,55,17,32,s),gi(i,228,161,19,43,Ue),i.globalCompositeOperation="source-atop",fr(i,r,"#14205e55"),i.globalCompositeOperation="source-over"}function rn(i,e){let[r,t]=vi[e];i.fillStyle=fe,i.fillRect(0,0,256,256),i.fillStyle=Ue,i.fillRect(3,8,250,240),i.fillStyle=fe,i.fillRect(5,14,246,228),i.fillStyle=t,i.fillRect(12,29,52,197),Be(i,String(e+1).padStart(2,"0"),38,128,39,133,fe),Be(i,F[e].name.toUpperCase(),157,98,161,97,Ue),Be(i,F[e].local.toUpperCase(),157,181,157,46,r)}function an(i,e){let r=e%2?Ue:"#ffdb17";i.strokeStyle=r,i.lineWidth=5,i.beginPath(),i.arc(128,128,120,0,2*Math.PI),i.stroke(),i.beginPath(),i.arc(128,128,100,.21,2.64),i.stroke(),i.save(),i.translate(128,128),i.rotate(-.145),Be(i,F[e].short,0,-10,152,103,r),Be(i,"PRISM   /   BAY",0,52,128,18,r),i.restore(),gi(i,52,57,16,27,r),gi(i,211,162,21,29,r)}function nn(i,e,r){let[t,s,a]=vi[e];i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle=fe,i.fillRect(6,5,244,246),i.fillStyle=t,i.fillRect(12,10,232,231),je(i,a,12,11,166,11,29,235,12,228),je(i,s,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let n=0;n<17;n++)Ke(i,21+o*9,27+n*9,(10-o)*.36,fe);en(i,135,95,133,Ue,a),Be(i,Ka[e],125,165,210,44,Ue,8),Be(i,"PRISM FM  \u2022  88.5",130,208,178,22,fe,0,"88px Anton"),fr(i,r,"#fffed766",470)}function sn(i,e,r){let[t,s,a]=vi[e];i.fillStyle=fe,i.fillRect(0,0,256,256);for(let o=0;o<3;o++)i.fillStyle=o===1?a:s,i.fillRect(0,o*68,256,56),Be(i,Xa[e],128,o*68+25,224,46,o===1?Ue:fe);Be(i,Ja[e],123,225,207,33,t),fr(i,r,"#56389955")}function Hr(){let i=267,e=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(r,t)=>{let s=document.createElement("canvas");s.width=s.height=256;let a=s.getContext("2d");return[tn,rn,an,nn,sn][Math.floor(t/7)](a,t%7,e),s})}var Nr=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],on=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],ln=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function Gr(i){let e=new Image;return e.src=we("../art/"+i+".webp"),await e.decode(),e}function cn(i,e){let r=Nr[(e+3)%8];i.fillStyle="#23223d",i.fillRect(0,0,256,256),i.lineWidth=3,i.strokeStyle=r,i.setLineDash([11,6]),i.strokeRect(10,10,236,236),i.setLineDash([]),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font='italic 800 64px "Barlow Condensed"',i.fillText("REMIX",128,117,203),i.font="700 21px Barlow",i.fillStyle="#ffffff",i.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function bi(){let i=new Image;i.src=we("finish.png");let[e,r]=await Promise.all([Gr("ac"),Promise.all(Array.from({length:8},(s,a)=>Gr("record-"+a))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),i.decode()]),t=Array.from({length:69},(s,a)=>{let o=document.createElement("canvas");o.width=o.height=256;let n=o.getContext("2d"),l=Nr[a%8],d="#14132d",u=[0,3,6].includes(a%8)?d:"#fff7dd";if(n.fillStyle=l,n.fillRect(0,0,256,256),n.strokeStyle=u,n.lineWidth=6,n.strokeRect(6,6,244,244),n.textAlign="center",n.textBaseline="middle",a<16)n.fillStyle=u,n.font='italic 800 144px "Barlow Condensed"',n.scale(1,1.42),n.fillText(on[a],128,87,224);else if(a<24){let g=ln[a%8];n.fillStyle=u,n.font="400 81px Anton";let m=216/g.length;n.scale(2.4,m/86);for(let p=0;p<g.length;p++)n.fillText(g[p],53,43+1548/m+86*p,88)}else a<32?n.drawImage(r[a-24],0,0,256,256):a<48?(n.clearRect(0,0,256,256),a===32?(n.fillStyle=d,n.beginPath(),n.arc(128,128,117,0,Math.PI*2),n.fill(),n.drawImage(e,26,65,209,130)):a<40?n.drawImage(r[a-33],14,14,228,228):(n.fillStyle=l,n.fillRect(13,39,230,174),n.fillStyle=u,n.font='italic 800 144px "Barlow Condensed"',n.fillText(String(88-a),128,122))):cn(n,a-48);return o});for(let s=0;s<8;s++){let a=document.createElement("canvas");a.width=a.height=256,a.getContext("2d").drawImage(i,0,s*256,256,256,0,0,256,256),t.push(a)}if(t.push(...Hr()),t.length!==ri)throw Error("Unexpected portrait offset");for(let s=0;s<4;s++)t.push(Ct());if(t.push(...Ur()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...Cr()),t}var dn=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],hn=[c.yaw,c.travel,c.stride,c.spin,c.flip],yi=class{before=new Float32Array(ye);frame=new Float32Array(ye);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,r){let t=this.before,s=this.frame;if(s.set(e),!this.ready||r>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return s;let a=1-Math.max(0,r);for(let n of dn)s[n]+=(t[n]-s[n])*a;for(let n of hn){let l=t[n]-s[n];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),s[n]+=l*a}let o=s[c.wheel_angle]-t[c.wheel_angle];return s[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*a,t[c.mode]===s[c.mode]?s[c.blend]+=(t[c.blend]-s[c.blend])*a:s[c.from_yaw]=t[c.yaw]-s[c.yaw],t[c.trick]===s[c.trick]&&t[c.trick_left]>=s[c.trick_left]&&(s[c.trick_left]+=(t[c.trick_left]-s[c.trick_left])*a),s}},Bt=class{next=0;cap=-1;reset(){this.cap=-1}due(e,r){if(!r)return this.cap=0,!0;let t=1e3/r;return(this.cap!==r||e-this.next>t*2)&&(this.next=e,this.cap=r),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Je={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},nt={},pr=new Uint16Array(16),Ut=[];for(let i of Object.values(Je))if(i.bit){for(let e of[i.key,...i.alt??[]])nt[e]=i.bit;pr[i.pad]=i.bit}else Ut[i.pad]||(Ut[i.pad]=i.key);var fn=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],un=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function re(i){let e=fn[i],r=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=i<4?"face":i<6?"bumper":i<8?"trigger":i<10?"system":i<12?"stick":"cross",s=e;if(t==="system"&&(s=r('<path d="'+un[i-8]+'"/>')),t==="cross"){let o=[0,180,270,90][i-12];s=r('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let a=i>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+a+'" title="'+a+'">'+s+"</span>"}var wi=(i,e)=>{let r=Je[i];return e==="xbox"?re(r.pad):e==="touch"?"<strong>"+r.touch+"</strong>":"<kbd>"+r.label+"</kbd>"},se=(i,e)=>"<span>"+re(i)+" "+e+"</span>",O=(i,e)=>(i&1<<e)!==0,Mi=i=>i==="xbox"?re(10):i==="touch"?"Stick":"<kbd>WASD</kbd>";function xi(i,e,r=.15,t=1){let s=Math.hypot(i,e);if(!Number.isFinite(s)||s<=r)return{x:0,y:0};let a=Math.pow(Math.min(1,(s-r)/(1-r)),t)/s;return{x:i*a,y:e*a}}function ur(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var ki=class{value=ur();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;poll(e,r){this.unplugged=this.active&&!e.some(w=>w?.connected&&w.index===this.value.id);let t,s=-1;for(let w of e){if(!w?.connected||w.buttons.length<4)continue;let S=(w.buttons.some(T=>T.pressed||T.value>.33)||w.axes.slice(0,4).some(T=>Math.abs(T)>this.dead+.05)?4:0)+(w.index===this.value.id?2:0)+(w.mapping==="standard"?1:0);S>s&&(t=w,s=S)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=ur();return}let a=this.value.id===t.index?this.value:ur(),o=xi(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),n=xi(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let w=0;w<Math.min(16,t.buttons.length);w++){let z=t.buttons[w];(z.pressed||z.value>(O(a.bits,w)?.19:.34))&&(l|=1<<w)}let d=l&~a.bits,u=+O(l,15)-+O(l,14),g=+O(l,13)-+O(l,12),m=u||(!g&&Math.abs(o.x)>.53?Math.sign(o.x):0),p=g||(!u&&Math.abs(o.y)>.53?Math.sign(o.y):0),v=g||!u&&Math.abs(o.y)>Math.abs(o.x)?2*p:m,h=0,b=0;this.repeat-=r,v&&(!this.direction||v!==this.direction||this.repeat<=0)&&(h=Math.abs(v)===1?v:0,b=v===2?1:v===-2?-1:0,this.repeat=this.direction===v?.094:.317),this.direction=v;let x=Math.max(Math.abs(a.x-o.x),Math.abs(a.y-o.y),Math.abs(a.rx-n.x),Math.abs(a.ry-n.y));return this.moved=!!d||x>.026&&Math.max(Math.hypot(o.x,o.y),Math.hypot(n.x,n.y))>.055,this.value={id:t.index,bits:l,edge:d,released:a.bits&~l,x:o.x,y:o.y,rx:n.x,ry:n.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:h,dy:b,dt:r},t}};var mr=480,Li=class{edges=[];get first(){return this.edges[0]}get pressed(){return this.first?.bits??0}push(e,r,t){if(!e)return;let s=this.edges.at(-1);if(!s||s.bits&e||s.bits&mr&&e&mr){this.edges.length<6&&this.edges.push({bits:e,gas:r,turn:t});return}e&(mr|4)&&(s.bits&4&&s.gas<-.62||(s.gas=r),s.turn=t),s.bits|=e}brake(e,r){if(e>=-.62)return;let t=this.edges.at(-1);t&&t.bits&4&&t.gas>=-.62&&(t.gas=e,t.turn=r)}consume(){this.edges.length&&this.edges.shift()}clear(){this.edges.length=0}};var Or=i=>Math.max(-1,Math.min(1,i)),mn="input,select,textarea,[contenteditable=true]",jr=i=>i.pointerType==="touch"||i.pointerType==="pen"?"touch":"keyboard",Wr=i=>Math.min(.64,Math.max(-.42,i)),Vr=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function gn(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var Si=class{constructor(e,r){this.canvas=e;let t={signal:r};window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;this.using("keyboard");let l=this.isMenu();if((n.code==="F11"||n.code==="F3")&&n.preventDefault(),l&&n.target instanceof HTMLElement){if(n.target.matches(mn)&&n.code!=="Escape"||(n.code==="Enter"||n.code==="Space")&&n.target.matches("button,a,summary"))return;n.code.startsWith("Arrow")&&n.preventDefault()}!l&&(Vr.has(n.code)||nt[n.code]||n.code==="Tab"||n.code==="Enter")&&n.preventDefault(),(!n.repeat||l&&n.code.startsWith("Arrow"))&&(this.unlock(),this.command(n.code),!l&&!this.isMenu()&&(this.keys.has(n.code)||this.push(nt[n.code]),this.keys.add(n.code),Vr.has(n.code)&&this.sampleAxes()))},t),window.addEventListener("keyup",n=>this.keys.delete(n.code),t),window.addEventListener("blur",()=>this.clear(),t),window.addEventListener("pointerdown",n=>{this.using(jr(n)),this.unlock()},{...t,capture:!0});let s=0,a=0;e.addEventListener("pointerdown",n=>{this.isMenu()||this.pointer!==-1||(e.focus({preventScroll:!0}),e.setPointerCapture(n.pointerId),this.pointer=n.pointerId,s=n.clientX,a=n.clientY,n.button===1&&(n.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",n=>n.preventDefault(),t),e.addEventListener("pointermove",n=>{if(this.isMenu()||n.pointerId!==this.pointer)return;this.using(jr(n));let l=n.clientX-s,d=n.clientY-a;s=n.clientX,a=n.clientY;let u=n.pointerType!=="mouse";u||n.buttons&2?(this.orbit+=l*(u?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=l*.0049*this.sensitivity,this.tilt=Wr(this.tilt+(this.invert?-1:1)*d*(u?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=n=>{n.pointerId===this.pointer&&(this.pointer=-1,this.middle=!1)};for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,o,t);e.addEventListener("wheel",n=>{this.isMenu()||n.ctrlKey||(this.using("keyboard"),n.preventDefault(),this.zoom=Math.min(2,Math.max(-1.5,this.zoom+Math.sign(n.deltaY)*.3)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new ki;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;pointer=-1;stickId=-1;invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=new Li;get pending(){return this.queued.first}get pressed(){return this.queued.pressed}middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.pointer>=0||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.device=e,this.deviceChange(e))}sampleAxes(){let{x:e,y:r}=this.reader.value,t=(a,o)=>+(this.keys.has(a)||this.keys.has(o));this.turn=Or((t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+(this.gamepad?e:0)+this.joyX)*this.turnRate);let s=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=Or(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-(this.gamepad?r:0)+s),this.queued.brake(this.gas,this.turn)}push(e){e&&(this.sampleAxes(),this.queued.push(e,this.gas,this.turn))}consume(){this.queued.consume()}touchButton(e,r){let t=(a,o,n)=>{let l=this.buttons.get(a);l!==o&&(this.touch.set(a,n),this.buttons.set(a,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(nt[n]),o.classList.add("held"))};e.addEventListener("pointerdown",a=>{this.isMenu()||(a.preventDefault(),e.setPointerCapture(a.pointerId),t(a.pointerId,e,r))}),e.addEventListener("pointermove",a=>{if(!this.touch.has(a.pointerId))return;let o=document.elementFromPoint(a.clientX,a.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(a.pointerId,o,o.dataset.touch)});let s=a=>{if(!this.touch.has(a.pointerId))return;let o=this.buttons.get(a.pointerId);this.touch.delete(a.pointerId),this.buttons.delete(a.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let a of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(a,s)}joystick(e){let r=e.firstElementChild,t=a=>{let o=e.getBoundingClientRect(),n=(a.clientX-o.x-o.width*.5)/(o.width*.36),l=(a.clientY-o.y-o.height*.5)/(o.height*.36),d=xi(n,-l,.088,1.08);this.joyX=d.x,this.joyY=d.y,this.autoPush&&(d.y>.26&&(this.cruising=!0),d.y<-.16&&(this.cruising=!1)),this.sampleAxes();let u=Math.max(1,Math.hypot(n,l));r.style.transform="translate("+n/u*o.width*.296+"px,"+l/u*o.height*.296+"px)"};e.onpointerdown=a=>{this.stickId!==-1||this.isMenu()||(a.preventDefault(),this.stickId=a.pointerId,e.setPointerCapture(a.pointerId),t(a),e.classList.add("engaged"))},e.onpointermove=a=>{a.pointerId===this.stickId&&t(a)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,r.style.transform="",e.classList.remove("engaged")};let s=a=>{a.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=s}poll(e){if(document.hidden)return;let r=this.reader.poll(gn(),e),t=this.reader.value;if(this.actuator=r?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let s=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,r&&this.gamepad&&this.navigate(t);return}let o=0,n=0;if(r&&this.gamepad){for(let l=0;l<16;l++)if(O(s,l)&&(n|=pr[l]),!(!Ut[l]||!O(t.edge&s,l))&&(this.command(l===13&&this.tracing()?"KeyP":Ut[l]),this.isMenu()))return;(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=Wr(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(n&~this.priorPad)}this.priorPad=n;for(let l of this.keys)o|=nt[l]||0;for(let l of this.touch.values())o|=nt[l]||0;this.held=o|n|(this.middle?1:0),this.sampleAxes(),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,r){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:r,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.pointer=-1,this.queued.clear(),this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var ee=(i,e,r)=>Math.min(r,Math.max(e,i)),Ti=(i,e,r,t)=>i+(e-i)*(1-Math.exp(-r*t)),gr=i=>Math.atan2(Math.sin(i),Math.cos(i)),zi=class{yaw=0;y=0;arm=4.85;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,r,t,s,a=e.rider){let o=a[c.speed],n=this.first||t>.5;this.first=!1;let l=a[c.yaw]+r.orbit;this.yaw=n?l:this.yaw+gr(l-this.yaw)*(1-Math.exp(-t*(r.orbiting?26:this.reduced?11:14.7)));let d=this.yaw,u=a[c.y]+a[c.recoil_y];this.y=n?u:Ti(this.y,u,a[c.vy]<0?12:16,t),this.boost=Ti(this.boost,a[c.boosted],7,t);let g=4.85+r.zoom+o*.035+this.boost*.36+(s<1?1.19:0),m=-Math.sin(d),p=Math.cos(d),f=a[c.mode]===1||a[c.mode]===3||this.reduced?0:ee(-m*a[c.grade_x]-p*a[c.grade_z],-.5,.5);this.grade=n?f:Ti(this.grade,f,7,t);let v=.209+r.tilt-this.grade*.255,h=a[c.x]+a[c.recoil_x],b=a[c.z]+a[c.recoil_z],x=this.y+1.26,w=g,z=e.world;for(let N=0;N<8*e.count;N+=8){if(z[N]!==1&&z[N]!==6)continue;let $=0,k=w;for(let M=0;M<3;M++){let E=M===0?h:M===1?x:b,D=M===0?m:M===1?v:p,q=z[N+4+M]*.5+.115,J=z[N+1+M]-E;if(Math.abs(D)<1e-4){if(Math.abs(J)>q){k=-1;break}continue}let te=(J-q)/D,pe=(J+q)/D;$=Math.max($,Math.min(te,pe)),k=Math.min(k,Math.max(te,pe))}k>=$&&$>.1&&(w=Math.min(w,Math.max(.48,$-.12)))}this.arm=n?w:Math.min(w,Ti(this.arm,w,8,t));let S=Math.max(x+v*this.arm,u+.32),T=Math.atan2(S-this.y-1.33,this.arm+1.28)+.022+.019*ee(-a[c.vy]/10,0,1),U=(this.fov+(this.reduced?0:ee(o*.32,0,8)+this.boost*5))*.01745329;return e.frame(h+m*this.arm,S,b+p*this.arm,d,T,s,U,36)}};function Zr(i,e,r,t){let s=e*i[3]+r*i[7]+t*i[11]+i[15],a=(e*i[0]+r*i[4]+t*i[8]+i[12])/s,o=(e*i[1]+r*i[5]+t*i[9]+i[13])/s;return{x:.5+a*.5,y:.5-o*.5,w:s}}var qr=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var wt=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Qr=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],Yr=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var Gt=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],vr=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function Nt(i){let e=i.gates.length?i.kind===3||i.kind===4?"Visit and light "+i.gates.length+(i.gates.length===1?" mural":" murals"):"Pass "+i.gates.length+" gates in order":"",r=i.goal?vr[i.goal]+" \xD7 "+i.target.toLocaleString("en-US"):"";return[e,r].filter(Boolean).join("  /  ")}var Ai=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function Ei(i){let e=F[i];return[e.x,i===6?16:0,e.z+(i===6?93:97)]}var Ht=(i,e)=>{let r=qr[i],t=r.markers.find(s=>s.kind===10&&s.id===e);return[t.x+r.x,t.y,t.z+r.z,6.4,e+1]},Ot=Array.from({length:7},(i,e)=>[Ht(e,0),Ht(e,1),Ht(e,2)]);function K(i,e,r,t=6.9,s=-1){let a=F[i];return[a.x+e,s,a.z+r,t,0]}var bn=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function yn(i,e){if(e===1)return bn[i].map(([s,a])=>K(i,s,a,7.8));let r=[80,61,42,21,0,-27,-52,-76,-101,-124],t=i===1||i===4;return r.slice(0,e===2?8:10).map((s,a)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][a]:t?-Math.min(5,a):0;return K(i,o,s,e===3?4.3:7)})}var xn=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],kn=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function Ri(i,e,r,t,s,a,o,n=-1,l=-1){let[d,u,g=0,m=0,p=-1]=s,f=p===4?[Ht(r,0)]:p===5?[Ht(r,1)]:p===6?Ot[r]:p>=0?yn(r,p):[];return{id:i,title:e,zone:r,speaker:t,line:a,ending:o,kind:d,seconds:u,goal:g,target:m,gates:f,start:Ei(r),yaw:0,chapter:n,index:l}}var ue=wt.flatMap(([,i,e],r)=>e.map(([t,s,a,o],n)=>{let l=[[0,n===0&&r===0?88:62,0,0,0],[2,85+r*4,0,0,1],[3,160,0,0,4],xn[i],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return Ri("chapter-"+r+"-"+n,s,i,t,l[n],a,o,r,r*7+n)})),wn=[[K(6,0,64),K(6,0,106),K(1,0,-117),K(1,-4,-78),K(1,-4,-31),K(1,2,-8),K(1,3,37),K(1,0,77)],[K(1,0,79),K(1,-4,42),K(1,1,12),K(1,0,-46),K(1,0,-95),K(1,0,-122),K(1,-8,-97),K(1,-8,-30),K(1,-8,15),K(1,1,35),K(1,0,94),K(1,0,130),K(0,0,-100),K(0,0,-55),K(0,0,0),K(0,0,77)],[0,1,6].flatMap((i,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(r=>K(i,0,r,10)))];for(let i=0;i<3;i++){let[e,r,t,s]=Qr[i],a=Ri("finale-"+i,r,[6,1,0][i],e,[i===1?7:10,[150,210,280][i],i===2?1:0,i===2?3e3:0],t,s,7,49+i);a.gates=wn[i],i===0&&(a.start=[0,16,-560],a.yaw=Math.PI),ue.push(a)}var We=Yr.flatMap((i,e)=>i.map((r,t)=>{let s=kn[t].slice();s[3]&&(s[3]+=Math.floor((s[3]||0)*e*.085));let a=[9,2,6,5,3,10,7][e],o=Ai[s[0]];return Ri("side-"+e+"-"+t,r,e,a,s,o,"That one goes on the wall at "+F[e].local+". Come by any time to beat it.")})),Pi=[...ue,...We];function Ci(i){let e=i.points[0],r=i.points[1],t=n=>(e[0]-n.x)**2+(e[2]-n.z)**2,s=F.findIndex(n=>t(n)===Math.min(...F.map(t))),a=0;for(let n of JSON.stringify(i))a=Math.imul(a,31)+n.charCodeAt(0)|0;let o=Ri("custom-"+(a>>>0),i.name,s,0,[i.kind,i.seconds,i.kind===1?1:0,i.kind===1?i.target:0],Ai[i.kind],"New ink on the route map.");return o.gates=i.points.slice(1).map(([n,l,d])=>[n,l,d,5.2,0]),o.start=e,o.yaw=Math.atan2(r[0]-e[0],e[2]-r[2]),o}function _i(i){if(!i||typeof i!="object")return!1;let e=i;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(r=>Array.isArray(r)&&r.length===3&&r.every(Number.isFinite)&&r[1]>=-4&&r[1]<=105&&F.some(t=>Math.abs(r[0]-t.x)<=144&&Math.abs(r[2]-t.z)<=144))}var Mn='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function Xr(i){return[...i.querySelectorAll(Mn)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function ot(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function jt(i){let e=Xr(i),r=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];ot(r)}function Kr(i,e){if(i instanceof HTMLSelectElement)return i.options.length&&(i.selectedIndex=(i.selectedIndex+e+i.length)%i.length,i.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(i instanceof HTMLInputElement&&(i.type==="range"||i.type==="number")){try{e>0?i.stepUp():i.stepDown()}catch{return!0}return i.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function br(i,e,r){let t=Xr(i),s=document.activeElement;if(!t.includes(s)){jt(i);return}if(e&&Kr(s,e))return;let a=s.getBoundingClientRect(),o=a.left+a.width/2,n=a.top+a.height/2,l=1/0,d;for(let u of t){if(u===s)continue;let g=u.getBoundingClientRect(),m=g.left+g.width/2,p=g.top+g.height/2,f=(m-o)*e+(p-n)*r;if(f<3)continue;let v=Math.abs(e?p-n:m-o),h=e?Math.max(a.top-g.bottom,g.top-a.bottom,0):Math.max(a.left-g.right,g.left-a.right,0),b=h===0,x=f+.28*v+h*(2.7+Math.min(1.7,h/f))+(b?0:36);x<l&&(l=x,d=u)}d&&ot(d)}function Ln(i){let e=document.activeElement;if(!i.contains(e)){jt(i);return}if(e instanceof HTMLSelectElement){Kr(e,1);return}e.click()}function Wt(i,e){(e.dx||e.dy)&&br(i,e.dx,e.dy),O(e.edge,0)&&Ln(i)}function Jr(i,e,r){e&&(i.scrollTop+=e*r*Math.max(580,i.clientHeight*1.72))}function Fi(i){let e=i.parentElement,r=document.createElement("span");r.className="aim-mark",r.setAttribute("aria-hidden","true"),e.append(r);let t=.5,s=.5;function a(){r.style.left=i.offsetLeft+i.offsetWidth*t+"px",r.style.top=i.offsetTop+i.offsetHeight*s+"px"}return a(),{move(o,n,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),s=Math.min(1,Math.max(0,s+n*l*.885)),a(),[t,s]},get x(){return t},get y(){return s}}}var Ii=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let r=e.target.closest("button")?.dataset.key;r!==void 0&&this.type(r)}}open(e,r){this.target=r,this.original=r.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",r=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+r.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),ot(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),ot(this.target),this.target=void 0)}type(e){let r=this.target;if(r){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?r.value=Array.from(r.value).slice(0,-1).join(""):e==="Clear"?r.value="":(r.maxLength<0||r.value.length<r.maxLength)&&(r.value+=e==="Space"?" ":e),r.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(O(e.edge,1)?this.close(!0):O(e.edge,9)?this.close():O(e.edge,2)?this.type("Delete"):O(e.edge,3)?this.type("Space"):Wt(this.root,e),!0):!1}};function $i(i,e){let r=new TextEncoder().encode(JSON.stringify(e)),t="";for(let s of r)t+=String.fromCharCode(s);return"AC1-"+i+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function Di(i,e){let r="AC1-"+i+"-",t=e.trim();if(!t.startsWith(r)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let s=atob(t.slice(r.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,a=>a.charCodeAt(0))))}var ge=i=>String(i).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function Ve(i){return Math.floor(i).toString().padStart(2,"0")}function Mt(i){return Math.floor(i/60)+":"+Ve(Math.floor(i)%60)+"."+Ve(i%1*100)}function Bi(i){let e=Math.ceil(Math.max(0,i));return Math.floor(e/60)+":"+Ve(e%60)}var ta=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],ia=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],ra=["Anton","Barlow Condensed","Barlow"],ea=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),yr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e;function Zt(i){if(!i||typeof i!="object")return!1;let e=i;if(typeof e.name!="string"||e.name.length>28||!ea(e.bg)||!yr(e.media,ia.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let r=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(s=>s&&yr(s.tool,ta.length)&&ea(s.ink)&&Number.isFinite(s.size)&&s.size>0&&s.size<=88&&(!("text"in s)||typeof s.text=="string"&&s.text.length<=36)&&(!("font"in s)||yr(s.font,3))&&Array.isArray(s.coords)&&s.coords.length>=4&&s.coords.length%2===0&&(r+=s.coords.length)<=7200&&s.coords.every(a=>Number.isFinite(a)&&a>=-256&&a<=512)))}function Sn(i,e,r,t,s){i.beginPath();for(let a=0;a<20;a++){let o=a*Math.PI/10-.19,n=a%2?.53:1;i.lineTo(e+Math.cos(o)*n*t,r+Math.sin(o)*n*s)}i.closePath(),i.fill()}function Tn(i,e){let r=e.coords,[t,s,a,o]=r,n=a-t,l=o-s;switch(i.save(),i.fillStyle=i.strokeStyle=e.ink,i.lineWidth=e.size,i.lineCap="round",i.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(i.globalCompositeOperation="destination-out"),i.beginPath(),i.moveTo(t,s);for(let d=2;d<r.length;d+=2)i.lineTo(r[d],r[d+1]);i.stroke(),r.length===4&&Math.hypot(n,l)<1&&(i.beginPath(),i.arc(t,s,e.size*.5,0,2*Math.PI),i.fill());break;case 2:i.beginPath(),i.ellipse(t,s,Math.abs(n)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),i.fill();break;case 3:i.fillRect(t,s,n||e.size*2,l||e.size*2);break;case 4:Sn(i,t,s,Math.abs(n)||e.size*2,Math.abs(l)||e.size*2);break;case 5:i.translate(t,s),i.scale((Math.abs(n)||e.size)/32,(Math.abs(l)||e.size)/32),i.beginPath(),i.moveTo(7,-39),i.lineTo(-30,9),i.lineTo(-3,7),i.lineTo(-16,47),i.lineTo(30,-11),i.lineTo(6,-8),i.lineTo(26,-39),i.fill();break;case 6:i.translate(t,s),i.rotate(Math.abs(n)>8?Math.atan2(l,n):0),i.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+ra[e.font||0]+'"',i.textAlign="center",i.textBaseline="middle",i.fillText(e.text||"AC",0,0,242);break}i.restore()}function Vt(i,e){let r=i.getContext("2d"),t=i.width/256;r.save(),r.resetTransform(),r.scale(t,t),r.clearRect(0,0,256,256),r.fillStyle=e.bg,r.fillRect(0,0,256,256);let s=document.createElement("canvas");s.width=s.height=i.width;let a=s.getContext("2d");a.scale(t,t);for(let o of e.layers)if(o.visible){a.clearRect(0,0,256,256);for(let n of o.marks)Tn(a,n);e.media===1&&(r.shadowColor="#fff",r.shadowBlur=t*3.8),e.media===4&&(r.shadowColor="#03edff",r.shadowBlur=t*9),r.drawImage(s,0,0,256,256)}if(r.shadowBlur=0,e.media===2){r.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let n=1;n<256;n+=4)r.beginPath(),r.arc(o,n,1.2,0,7),r.fill()}else if(e.media===3||e.media===5){r.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)r.fillRect(0,o,256,2)}else e.media===6&&(r.strokeStyle="#ffeb17",r.lineWidth=7,r.setLineDash([12,6]),r.strokeRect(6,6,244,244));r.restore()}function Hi(i=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][i%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][i%7],media:i%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:i%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][i%7],font:1}]}]}}var Ui=(i,e)=>i.map((r,t)=>`<option value="${t}" ${t===e?"selected":""}>${ge(r)}</option>`).join("");function aa(i,e,r,t,s){let a=structuredClone(e),o=a.layers.length-1,n=0,l,d="#fff6e4",u=14,g="PRISM",m=1,p=[],f=[],v=()=>{p.push(structuredClone(a)),p.length>36&&p.shift(),f.length=0};i.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${ge(a.name)}"><select aria-label="Style">${Ui(ia,a.media)}</select></div>
  <div class="ink-tools">${ta.map((P,L)=>`<button data-tool="${L}">${P}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${Ui(ra,m)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${d}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${xr.map((P,L)=>`<button data-color="${qt(P)}" title="${Gi[L]}" aria-label="${Gi[L]}" style="background:${qt(P)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let h=P=>i.querySelector(P),b=h("canvas"),x=h("output"),w=h("textarea"),z=h("[type=color]"),S=h('[aria-label="Print name"]'),T=h(".layers"),U=h("[aria-label=Style]"),N=h(".library");N.innerHTML=Ui([...r.map(P=>P.name),...Array.from({length:7},(P,L)=>"Sample \u2022 "+Hi(L).name)],0);let $=()=>{o=Math.min(o,a.layers.length-1),T.innerHTML=Ui(a.layers.map((P,L)=>"Layer "+(L+1)+(P.visible?"":" (hidden)")),o),S.value=a.name,U.value=String(a.media),h("[data-ink=visible]").textContent=a.layers[o].visible?"Hide":"Show",h(".words").hidden=n!==6;for(let P of i.querySelectorAll("[data-tool]"))P.setAttribute("aria-pressed",String(Number(P.dataset.tool)===n));for(let P of i.querySelectorAll("[data-color]"))P.setAttribute("aria-pressed",String(P.dataset.color===d));h("[data-ink=undo]").disabled=!p.length,h("[data-ink=redo]").disabled=!f.length,Vt(b,a)};S.oninput=()=>a.name=S.value,U.onchange=()=>{v(),a.media=+U.value,$()},z.oninput=()=>{d=z.value,$()},T.onchange=()=>{o=+T.value,$()};let k=h("[type=range]");k.oninput=()=>u=+k.value;let M=h("[aria-label=Caption]");M.oninput=()=>g=M.value;let E=h("[aria-label=Font]");E.onchange=()=>m=+E.value;let D=P=>{let L=b.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(P.clientX-L.left)/L.width))),Math.max(-48,Math.min(304,Math.round(256*(P.clientY-L.top)/L.height)))]},q=Fi(b),J=-1,te=P=>{if(l)return;let L=a.layers[o];if(!L.visible){x.textContent="Show this layer to draw on it.";return}if(L.marks.length>=200||a.layers.flatMap(C=>C.marks).reduce((C,j)=>C+j.coords.length,0)>6300){x.textContent="This sheet is full. Try undoing a stroke.";return}v(),l={tool:n,ink:d,size:u,coords:[...P,...P]},n===6&&(l.text=g,l.font=m),L.marks.push(l),Vt(b,a)},pe=([P,L])=>{if(!l)return;let C=l.coords;if(l.tool===0||l.tool===7){if(C.length>=840||Math.hypot(P-C[C.length-2],L-C[C.length-1])<1.3)return;C.push(P,L)}else C[2]=P,C[3]=L;Vt(b,a)},de=()=>{J=-1,l=void 0,$()};return b.onpointerdown=P=>{P.preventDefault(),!l&&(b.setPointerCapture(P.pointerId),J=P.pointerId,te(D(P)))},b.onpointermove=P=>{J===P.pointerId&&pe(D(P))},b.onlostpointercapture=P=>{J===P.pointerId&&de()},i.querySelector(".workshop").onclick=async P=>{let L=P.target.closest("button");if(!L||l)return;L.dataset.tool&&(n=+L.dataset.tool),L.dataset.color&&(z.value=d=L.dataset.color);let C=L.dataset.ink;if(C==="save"){a.name=a.name.trim()||"Bay print",Zt(a)?s(a):x.textContent="This print is too large to save. Undo a few strokes.";return}if(C==="code"){let H=h(".exchange");H.hidden=!H.hidden,H.hidden||(w.value=$i("art",a),w.select())}if(C==="copy"){w.select();try{await navigator.clipboard.writeText(w.value),x.textContent="Art code copied."}catch{x.textContent="Use Copy on the selected code."}}if(C==="paste")try{let H=Di("art",w.value);if(!Zt(H))throw Error();v(),a=H,o=a.layers.length-1,x.textContent="Print loaded."}catch{x.textContent="That art code is invalid or incomplete."}if(C==="open"&&(v(),a=structuredClone(r[+N.value]||Hi(+N.value-r.length)),o=a.layers.length-1),C==="undo"&&p.length&&(f.push(a),a=p.pop()),C==="redo"&&f.length&&(p.push(a),a=f.pop()),C==="fill"&&(v(),a.bg=d),C==="clear"&&(v(),a.layers[o].marks=[]),C==="visible"){v();let H=a.layers[o];H.visible=!H.visible}C==="add"&&a.layers.length<6&&(v(),a.layers.push({visible:!0,marks:[]}),o=a.layers.length-1),C==="delete"&&a.layers.length>1&&(v(),a.layers.splice(o,1));let j=C==="up"?1:C==="down"?-1:0;j&&a.layers[o+j]&&(v(),a.layers.splice(o+j,0,a.layers.splice(o,1)[0]),o+=j),$()},$(),P=>{let L=q.move(P.rx,P.ry,P.dt*(P.lt>.2?.24:1)).map(C=>Math.round(C*256));J===-1&&(O(P.edge,7)&&te(L),l&&(O(P.bits,7)?pe(L):de()),O(P.edge,2)&&h("[data-ink=undo]").click(),O(P.edge,3)&&h("[data-ink=save]").click())}}var Oi={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,smoothing:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},xr=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Gi=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],Re=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],na={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},zn=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function et(i){return na[i]||Gi}var sa=Re.reduce((i,[e])=>i+et(e).length,0),qt=i=>"#"+i.toString(16).padStart(6,"0");function wr(i,e){if(i==="skin")return zn[e];if(!na[i])return xr[e]}function ct(i,e){if(i==="skin"||i==="expression"||i==="eyes"||i==="style"||e<3||i==="graphic"&&e===15)return 0;let r=Re.findIndex(([t])=>t===i);return Math.max(1,Math.round((e-2)*(.89+r%5*.27)+r%3))}function ji(){return{v:1,skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Oi},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var kr="afterglow-circuit:1",Qt=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),lt=(i,e)=>typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<e,Yt=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0&&i<=Number.MAX_SAFE_INTEGER,An={difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],sensitivity:[.3,2.5,!0],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],deadzone:[4,38],steering:[.4,1.6,!0],touchScale:[85,115],touchOpacity:[35,100]};function En(i,e){if(i==="renderer")return e==="webgl"||e==="auto"||e==="webgpu";let r=An[i];if(!r)return typeof e=="boolean";let[t,s,a]=r;return typeof e=="number"&&(a||Number.isInteger(e))&&e>=t&&e<=s}var Rn=new Set(Pi.map(i=>i.id));function Pn(i,e){if(!Rn.has(i)&&!/^custom-\d{1,10}$/.test(i)||!Qt(e)||!Yt(e.score)||!Yt(e.time)||!Yt(e.chain)||!lt(e.skater,he.length))return!1;let r=e.splits;return r===void 0||Array.isArray(r)&&r.length<=96&&r.every((t,s)=>Yt(t)&&(!s||t>=r[s-1])&&t<=e.time+.05)}function Ni(i,e=!1){let r=JSON.parse(i);if(!Qt(r)||r.v!==1)throw Error("Unknown save format");let t=r,s=ji(),a=l=>{if(!l&&e)throw Error("Incomplete or damaged save");return!!l};for(let l of["skater","total","best","far","minutes","latestZone","lastTrack"]){let d=t[l],u=l==="skater"?he.length:l==="latestZone"?F.length:l==="lastTrack"?me.length:0;a(u?lt(d,u):Yt(d))&&(s[l]=d)}function o(l,d,u){let g=t[l];if(!Array.isArray(g))return a(!1),[];let m=g.filter(u);return a(m.length===g.length&&m.length<=d),m.slice(-d)}s.chips=[...new Set(o("chips",126,l=>lt(l,126)))],s.visits=[...new Set(o("visits",7,l=>lt(l,7)))],s.seen=[...new Set(o("seen",7,l=>typeof l=="string"&&/^district-[0-6]$/.test(l)))],s.courses=o("courses",16,_i),s.designs=o("designs",12,Zt);function n(l){let d=t[l];return Qt(d)?Object.entries(d):(a(!1),[])}for(let[l,d]of n("murals"))String(+l)===l&&lt(+l,21)&&Zt(d)?s.murals[l]=d:a(!1);for(let[l,d]of n("outfits")){if(String(+l)!==l||!lt(+l,he.length)||!Qt(d)){a(!1);continue}let u={};for(let[g]of Re)if(Object.hasOwn(d,g)){let m=d[g];lt(m,et(g).length)?u[g]=m:a(!1)}a(Object.keys(d).length===Object.keys(u).length),s.outfits[l]=u}for(let[l,d]of n("records"))if(Pn(l,d)){let{time:u,score:g,chain:m,skater:p,splits:f}=d;s.records[l]={time:u,score:g,chain:m,skater:p,...f?{splits:f}:{}}}else a(!1);if(Qt(t.settings))for(let l of Object.keys(Oi))Object.hasOwn(t.settings,l)&&a(En(l,t.settings[l]))&&Object.assign(s.settings,{[l]:t.settings[l]});else a(!1);return a(typeof t.story=="boolean")&&(s.story=t.story===!0),s}var Lt=class{data=ji();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let r=this.storage.getItem(kr);if(!r){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}this.data=Ni(r)}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(kr,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}restore(e){if(!this.storage)throw Error("This browser has disabled local saves.");let r=JSON.stringify(e),t=Ni(r,!0);this.storage.setItem(kr,r),this.data=t,this.available=!0,this.error=""}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=ue.findIndex(r=>!this.data.records[r.id]);return e<0?ue.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(Xe),r=he[this.active],t=r.colors;for(let[l,d]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[Z[d]]=t[l];e[Z.style]=r.fit[0],e[Z.hat]=r.fit[1],e[Z.bag]=r.fit[2],e[Z.build]=r.fit[3],e[Z.graphic]=this.active%8,e[Z.trail]=t[5],e[Z.gloves]=t[6];let[s,a,o,n]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[Z.person]=this.active,e[Z.cut]=s,e[Z.hem]=a,e[Z.expression]=o,e[Z.pins]=n,(this.active===0||this.active===5)&&(e[Z.shirt]=1447216),[0,7,10].includes(this.active)||(e[Z.phones]=0),e[Z.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[Z.gear]=3);for(let[l]of Re){let d=this.data.outfits[this.active]?.[l];Number.isInteger(d)&&d>=0&&d<et(l).length&&this.rep>=ct(l,d)&&(e[Z[l]]=wr(l,d)??d)}return e}apply(e,r){r.set(this.look);let[t,s,a,o,n,l]=he[this.active].stats;e[c.push]=t,e[c.steer]=s,e[c.lift]=a,e[c.glide]=o,e[c.style]=n,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,r)=>[0,1,2].reduce((t,s)=>t|(this.data.murals[r*3+s]?1<<s:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var Lr=[[c.x,32],[c.y,128],[c.z,32],[c.speed,384],[c.vy,384],[c.lean,5e3],[c.balance,5e3],[c.effort,8e3],[c.squash,8e3],[c.bail,8e3],[c.thrust,8e3],[c.nx,8e3],[c.nz,8e3],[c.grade_x,4e3],[c.grade_z,4e3],[c.recoil_x,5e3],[c.recoil_y,5e3],[c.recoil_z,5e3],[c.trick_left,4e3],[c.pose_time,4e3],[c.blend,16e3],[c.from_nx,8e3],[c.from_nz,8e3],[c.from_vy,384],[c.from_squash,8e3],[c.from_left,4e3],[c.from_duration,4e3],[c.prev_grade_x,4e3],[c.prev_grade_z,4e3]],Sr=[c.yaw,c.stride,c.spin,c.flip,c.from_yaw,c.from_turn,c.from_flip,c.from_stride,c.wheel_angle],Wi=[c.mode,c.trick,c.ledge,c.from_mode,c.from_trick],dt=Lr.length+Sr.length+Wi.length,oa=Math.PI*2,Vi=20,Mr=1440*Vi*dt,ca=i=>i-oa*Math.round(i/oa),la=i=>i?.version===2&&i.frames instanceof Int16Array&&i.frames.length>=dt&&i.frames.length<=Mr&&i.frames.length%dt===0&&i.outfit instanceof Uint32Array&&i.outfit.length===Xe.length&&i.outfit[Z.person]<12&&i.outfit[Z.style]<12&&i.outfit[Z.build]<4&&(i.hz===10||i.hz===Vi)&&i.duration>0&&Number.isFinite(i.duration),Zi=class{frames=new Int16Array(dt*Vi*24);n=0;append(e){if(this.n>=Mr)return;if(this.n===this.frames.length){let s=new Int16Array(Math.min(Mr,this.n*2));s.set(this.frames),this.frames=s}let r=this.frames,t=this.n;for(let[s,a]of Lr)r[t++]=Math.min(32767,Math.max(-32767,Math.round(e[s]*a)));for(let s of Sr)r[t++]=Math.round(ca(e[s])*8192);for(let s of Wi)r[t++]=e[s];this.n=t}clip(e,r){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:r,hz:Vi}}};function Cn(i,e,r){let t=i.frames,s=Math.max(0,e*i.hz),a=Math.floor(s),o=a*dt,n=o+dt;if(o>=t.length||e>i.duration)return!1;n>=t.length&&(n=o);let l=s-a;(Math.abs(t[o]-t[n])>108||Math.abs(t[o+1]-t[n+1])>480||Math.abs(t[o+2]-t[n+2])>108)&&(l=0),r[c.age]=e;let d=dt-Wi.length,u=t[o+d]!==t[n+d];for(let[g,m]of Lr)r[g]=(t[o]+(t[n]-t[o])*l)/m,u&&g===c.blend&&(r[g]=1-l+t[n]/m*l),o++,n++;for(let g of Sr)r[g]=t[o]/8192+ca((t[n]-t[o])/8192)*l,o++,n++;for(let g of Wi)r[g]=t[u&&l>0||l>.5?n:o],o++,n++;return!0}var _n;function da(){return _n??=new Promise((i,e)=>{let r=indexedDB.open("afterglow-runs",1);r.onupgradeneeded=()=>r.result.createObjectStore("tapes"),r.onsuccess=()=>i(r.result),r.onerror=()=>e(r.error),r.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function In(i){let e=await da();return new Promise((r,t)=>{let s=e.transaction("tapes").objectStore("tapes").get(i);s.onsuccess=()=>r(s.result),s.onerror=()=>t(s.error)})}async function Fn(i,e){let r=await da();return new Promise((t,s)=>{let a=r.transaction("tapes","readwrite");a.oncomplete=()=>t(),a.onabort=()=>s(a.error),a.objectStore("tapes").put(e,i)})}var qi=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new Zi;serial=0;look;pose=new Float32Array(ye);current;recent;write;open(e,r,t){let s=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let a=n=>n&&this.serial===s&&la(n)&&Math.abs(n.duration-t)<.001?(this.current=n,new Uint32Array(this.k.e.memory.buffer,this.look,Xe.length).set(n.outfit),!0):!1;if(this.recent?.id===e&&a(this.recent.clip))return;let o=()=>{if(this.serial===s)try{let n=r.storage?.getItem("afterglow:ghost:"+e);if(!n||n.length>7e5)return;let l=JSON.parse(n);if(!Array.isArray(l)||l.length>89e3||l.length%5||!l.every(Number.isFinite))return;let d=new Float32Array(ye),u=new Zi;for(let g=0;g<l.length;g+=5)d[c.x]=l[g]/50,d[c.y]=l[g+1]/50,d[c.z]=l[g+2]/50,d[c.yaw]=l[g+3]/100,d[c.mode]=l[g+4],g>0&&(d[c.speed]=Math.min(33,Math.hypot(l[g]-l[g-5],l[g+2]-l[g-3])/5)),d[c.stride]+=d[c.speed]*.086,u.append(d);a({...u.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){o();return}In(e).then(n=>{a(n)||o()}).catch(o)}save(e,r,t){let s=this.tape.clip(this.k.outfit,t);la(s)&&(this.recent={id:e,clip:s},!(typeof indexedDB>"u")&&(this.write=Fn(e,s).then(()=>r.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{r.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,r,t){let s=this.pose;if(!this.current||!Cn(this.current,t,s))return!1;let a=s[c.x],o=s[c.y],n=s[c.z],l=Math.hypot(a-r[c.x],o-r[c.y],n-r[c.z]);if(l<.73||l>94)return!1;let d=this.k.figure(s,this.look,l<16?1:0),u=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let g=0;g<d.length;g+=20)d[g+15]=24,d[g+18]=u;return e.add(d),l>1.45&&e.part(21,a,o+2.52,n,.34,.34,.15,7667711,12,t*3.5),!0}};var $n=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function Qi(i,e){return $n[i]?.[e-2]}var Dn=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],Yi=class{constructor(e,r){this.k=e;this.player=r;this.ghost=new qi(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return Qi(e.zone,this.gate[4])}approach(e=this.approachStep){let r=this.event,t=this.guide?.via[e];if(!r||!t)return;let s=F[r.zone];return[s.x+t[0],t[2]??0,s.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,nr.length)}get pending(){return this.event!==void 0&&this.state[B.launch]===0}get gate(){return this.event?.gates[this.state[B.reached]]}start(e,r=!1){this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=r;let t=this.state;t.set(nr),t[B.kind]=e.kind,t[B.goal]=e.goal,t[B.target]=e.target,t[B.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[B.pressure]=this.player.settings.difficulty,t[B.rhythm]=me[e.zone+7].bpm,t[B.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[B.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let s=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,s.length).set(s),this.count=e.gates.length;let a=this.player.data.records[e.id];this.ghost.open(e.id,this.player,this.count?a?.time:void 0),(r||e.kind===5)&&a&&a.time>0&&(t[B.limit]=a.time)}chip(e){this.newChips.add(e),this.state[B.chips]=this.newChips.size}tick(e,r){if(!this.event)return;let t=this.state;if(r&&(t[B.launch]=1),!t[B.launch])return;let s=t[B.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[B.reached]>s){this.approachStep=0;let a=t[B.elapsed],o=this.player.data.records[this.event.id]?.splits?.[s];this.splits[s]=a,o&&Number.isFinite(o)&&(this.gap=a-o,this.gapUntil=a+2)}t[B.reached]>s&&t[B.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let r=this.state;if(!r[B.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,s=r[B.outcome]===1,a=r[B.elapsed],o=Math.floor(this.k.rider[c.bank]),n=r[B.best_chain],l=t.records[e.id],d=s&&(!l||(e.gates.length>0?a<l.time:o>l.score)),u=this.player.rep;return d&&(t.records[e.id]={score:o,time:a,chain:n,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,a)),s&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:s,personal:d,why:s?e.ending:Dn[-r[B.outcome]-1],elapsed:a,score:o,chain:n,rep:this.player.rep-u}}describe(){let e=this.event,r=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,r[B.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+vr[e.goal]+" "+Math.floor(r[B.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-r[B.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(r[B.alert]*100)+"%"),t}draw(e,r,t,s=0){if(!this.event)return;let a=this.state,o=this.event,n=this.guide;if(n&&this.gate){let l=this.gate;Math.hypot(l[0]-r[c.x],l[2]-r[c.z])<12&&Math.abs(l[1]-r[c.y])<3.5&&(this.approachStep=n.via.length);for(let u=this.approachStep;u<n.via.length;u++){let[g,m,p]=this.approach(u);Math.hypot(g-r[c.x],p-r[c.z])<6.4&&Math.abs(r[c.y]-m)<6&&(this.approachStep=u+1)}let d=this.approach();if(d){let[u,g,m]=d,p=this.approach(this.approachStep+1)??l,f=Math.atan2(u-p[0],m-p[2]);for(let v of[-1,1]){let h=v*.43;e.part(0,u+Math.cos(f)*h,g+.53+.13*Math.sin(t*3),m-Math.sin(f)*h,1.36,.23,.36,3866603,12,f-v*.79)}e.part(7,u,g+.095,m,3,.46,3,3866603,12)}}for(let l=a[B.reached];l<Math.min(o.gates.length,a[B.reached]+3);l++){let[d,u,g]=o.gates[l],m=l===a[B.reached],p=u===-1?o.zone===6&&g<-475&&g>-675?16:0:u,f=m?16772096:2157311,v=Math.atan2(r[c.x]-d,r[c.z]-g),h=m?1.5:.79,b=p+2.1+Math.sin(t*4+l)*.21;if(e.part(21,d,b,g,h,h,.39,f,12,v,0,t*.88),e.part(7,d,p+.115,g,m?5.2:3.2,.52,m?5.2:3.2,f,12),m){for(let x of[-1,1])e.part(5,d+Math.cos(v)*x*2.77,p+1.87,g-Math.sin(v)*x*2.77,.09,3.78,.09,f,12);e.part(7,d,b,g,3.15,2.1,3.15,f,12,v,Math.PI/2)}}if(o.kind===7){let l=a[B.drone_x],d=a[B.drone_z],u=r[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,u,d,1.57,.73,.97,3418183),e.part(4,l,u,d,1.22,.24,1.22,16716604,12);for(let g of[-1,1])e.part(7,l+g,u+.16,d,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,r,a[B.elapsed]+Math.min(0,Math.max(-1/120,s)))}};var Xi=class{constructor(e,r){this.city=e;this.run=r}city;run;tiles=new Map;tile(e){let r=e.data.index,t=F[r];if(this.tiles.has(r))return this.tiles.get(r);let s=document.createElement("canvas");s.width=s.height=864;let a=s.getContext("2d");a.scale(3,3),a.translate(144-t.x,144-t.z),a.fillStyle="#373655",a.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let n of[0,1,2])for(let l=0;l<o.length;l+=8){let[d,u,g,m,p,f,v]=o.subarray(l,l+7);if(d>6||d===0||p*v>42800&&d!==3)continue;let h=d===3;if(n===(h?2:d===1?0:1))if(a.beginPath(),h)a.strokeStyle="#f4b724",a.lineWidth=.88,a.moveTo(u,m),a.lineTo(p,v),a.stroke();else if(d===1){if(g+f/2<.02)continue;a.fillStyle=f<1?"#494b71":f<4?"#807c9f":"#141431",a.fillRect(u-p/2,m-v/2,p,v),a.lineWidth=.37,a.strokeStyle="#8886ad",a.strokeRect(u-p/2,m-v/2,p,v)}else a.fillStyle=d===5?"#fff179":d===2?"#c070a0":"#687da7",a.fillRect(u-p/2,m-v/2,p,v)}return a.strokeStyle=t.color,a.lineWidth=.65,a.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(r,s),s}draw(e,r,t,s,a=-1,o){let n=e.getContext("2d"),l=e.width/2,d=a<0,u=d?r[c.x]:F[a].x,g=d?r[c.z]:F[a].z;n.save(),n.fillStyle="#0b5383",n.fillRect(0,0,e.width,e.height),n.translate(l,l),n.rotate(-s),n.scale(l/t,l/t),n.translate(-u,-g);let m=t/80,p=this.run.player,f=this.run.event;for(let v of this.city.zones.values()){let h=F[v.data.index];Math.abs(h.x-u)>144+t*1.5||Math.abs(h.z-g)>144+t*1.5||n.drawImage(this.tile(v),h.x-144,h.z-144,288,288)}for(let v of this.city.zones.values())for(let h of v.spots){if(Math.abs(u-h.x)>t*1.5||Math.abs(g-h.z)>t*1.5)continue;let b=h.zone*18+h.id;if(h.type===10){let x=p.data.murals[h.zone*3+h.id];n.save(),n.translate(h.x,h.z),n.rotate(.7854),n.lineWidth=m*1.1,n.strokeStyle="#0e1329",n.fillStyle=x?"#61ff82":"#16f8ed",n.fillRect(-m*4,-m*4,m*8,m*8),n.strokeRect(-m*4,-m*4,m*8,m*8),x||(n.fillStyle="#0e1329",n.fillRect(-1.81*m,-1.81*m,3.62*m,3.62*m)),n.restore()}else(f?.goal===11?this.run.newChips.has(b):p.data.chips.includes(b))||(n.fillStyle=h.type===12?"#fc62ca":"#fbfcfe",n.beginPath(),n.arc(h.x,h.z,m*(h.type===12?2.38:1.77),0,Math.PI*2),n.fill())}if(f){let v=this.run.state[B.reached];n.beginPath(),n.moveTo(r[c.x],r[c.z]);let h=this.run.guide;if(h){for(let x=this.run.approachStep;x<h.via.length;x++){let[w,,z]=this.run.approach(x);n.lineTo(w,z)}n.strokeStyle="#57ffe5",n.lineWidth=m*1.6,n.setLineDash([m*3,m*2]),n.stroke(),n.setLineDash([]);let b=this.run.approach(h.via.length-1);n.beginPath(),n.moveTo(b&&this.run.approach()?b[0]:r[c.x],b&&this.run.approach()?b[2]:r[c.z])}for(let b=v;b<f.gates.length;b++)n.lineTo(f.gates[b][0],f.gates[b][2]);n.strokeStyle="#ffef54",n.lineWidth=m*1.45,n.setLineDash([m*3,m*2]),n.stroke(),n.setLineDash([]);for(let b=v;b<f.gates.length;b++){let x=f.gates[b];n.beginPath(),n.arc(x[0],x[2],m*(b===v?5:2.4),0,Math.PI*2),n.fillStyle=b===v?"#ffeb00":"#38ccff",n.fill()}f.kind===7&&(n.fillStyle="#ff252e",n.beginPath(),n.arc(this.run.state[B.drone_x],this.run.state[B.drone_z],4*m,0,Math.PI*2),n.fill())}else o&&(n.beginPath(),n.arc(o[0],o[2],4.7*m,0,Math.PI*2),n.fillStyle="#ffea04",n.fill());n.translate(r[c.x],r[c.z]),n.rotate(r[c.yaw]),n.scale(m,m),n.beginPath(),n.moveTo(0,-11),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.lineJoin="round",n.strokeStyle="#111127",n.lineWidth=3,n.stroke(),n.fillStyle="#ffeb00",n.fill(),n.restore()}};function tt(i,e,r=1){let t=i.createGain();return t.gain.value=r,t.connect(e),t}var Ki=class{constructor(e,r){this.player=e;this.index=this.zone=r}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let r=this.ctx=new AudioContext({latencyHint:"interactive"}),t=r.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(r.destination),this.effects=tt(r,t,0),this.music=tt(r,t,0);let s=tt(r,this.music,.84),a=r.createBiquadFilter();a.type="highpass",a.frequency.value=740;let o=r.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=tt(r,this.music,0),this.ambience=tt(r,this.music,0);let n=r.createDelay(.5);n.delayTime.value=.18;let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=790,s.connect(a).connect(o).connect(this.lift),s.connect(n).connect(l).connect(this.ambience),this.analyze=r.createAnalyser(),this.analyze.fftSize=128,s.connect(this.analyze),this.decks=[0,1].map(()=>{let f=new Audio;f.preload="none",f.setAttribute("playsinline","");let v=tt(r,s,0);return r.createMediaElementSource(f).connect(v),f.onended=()=>{f===this.decks[this.side].media&&this.next(1,!1)},{media:f,volume:v}});let d=this.noise=r.createBuffer(1,2*r.sampleRate,r.sampleRate),u=d.getChannelData(0),g=317;for(let f=0;f<u.length;f++)g=Math.imul(g,1664525)+1013904223>>>0,u[f]=(g/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*f/r.sampleRate));let m=r.createBufferSource();m.buffer=d,m.loop=!0;let p=this.rumble=r.createBiquadFilter();p.type="bandpass",p.Q.value=1.8,this.wheels=tt(r,this.effects,0),m.connect(p).connect(this.wheels),m.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let r=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:r.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:r.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,r,t=!1){!t&&e===this.zone&&r===this.task||(this.zone=e,this.task=r,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(r?7:this.player.lights[e]===7?14:0))))}next(e,r=!0){r&&(this.manual=!0),this.tune(r||this.manual?(this.index+me.length+e)%me.length:(this.index+7)%me.length)}tune(e,r=!1){if(e===this.index&&!r&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let s=this.decks[this.side];this.side=1-this.side;let a=this.decks[this.side],o=me[e];a.media.src=we("../radio/"+o.file+".mp3"),a.volume.gain.cancelScheduledValues(t.currentTime),a.volume.gain.setValueAtTime(0,t.currentTime);let n=this.side,l=++this.session;a.media.play().then(()=>{if(this.stopped||l!==this.session)return;let d=t.currentTime,u=r?.36:1.35;a.volume.gain.linearRampToValueAtTime(1,d+u),s.volume.gain.cancelScheduledValues(d),s.volume.gain.setValueAtTime(s.volume.gain.value,d),s.volume.gain.linearRampToValueAtTime(0,d+u),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&s.media.pause()},(u+.12)*1e3)}).catch(d=>{this.stopped||l!==this.session||n!==this.side||d.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,r,t,s=!1,a=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let n=tt(o,this.effects,0),l=o.currentTime;if(n.gain.linearRampToValueAtTime(.001,l),n.gain.linearRampToValueAtTime(r,l+.007),n.gain.exponentialRampToValueAtTime(1e-4,l+t),s){let d=o.createOscillator();d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(n),d.start(l),d.stop(l+t+.01)}else{let d=o.createBufferSource();d.buffer=this.noise;let u=o.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.value=e,u.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(u).connect(n),d.start(l,Math.random()),d.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,r,t,s){let a=this.ctx;if(!a||this.fault||this.stopped||a.state!=="running")return;let o=a.currentTime,n=e[c.mode],l=ee(e[c.speed]/26,0,1),d=n!==1&&n!==6;this.wheels.gain.setTargetAtTime(d?l*(n===2?.25:n===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(n===2?2630:n===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(s*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let u=this.decks[this.side].media;this.decks[1-this.side].media!==u&&u.duration-u.currentTime<1.68&&!u.paused&&this.next(1,!1),this.tempo+=r,d&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var Ji=class{constructor(e,r,t){this.hud=e;this.chase=r;let s=this.panel;s.id="photo",s.hidden=!0,s.setAttribute("aria-label","Photo mode"),e.host.append(s);let a=e.input.canvas;a.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.pointer=o.pointerId,this.lastX=o.clientX,this.lastY=o.clientY,a.setPointerCapture(o.pointerId),a.focus()}},{signal:t}),a.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),a.addEventListener("pointermove",o=>{if(!this.active||o.pointerId!==this.pointer)return;let n=(o.clientX-this.lastX)/a.clientWidth,l=(o.clientY-this.lastY)/a.clientHeight;this.lastX=o.clientX,this.lastY=o.clientY,o.buttons&2||o.shiftKey?(this.pan=ee(this.pan-n*this.range*1.4,-12,12),this.lift=ee(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=n*5.1,this.pitch=ee(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),a.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=ee(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),s.oninput=o=>{let n=o.target;if(n.dataset.param&&(Object.assign(this,{[n.dataset.param]:+n.value}),this.sync()),n.name==="weather"&&(this.weather=+n.value,this.dirty=!0),n.name==="subject"&&(this.subject=n.checked,this.dirty=!0),n.dataset.effect!==void 0){let l=1<<Number(n.dataset.effect);this.flags=n.checked?this.flags|l:this.flags&~l,this.dirty=!0}},s.onclick=o=>{let n=o.target.closest("button")?.dataset.photo;n==="close"&&this.exit(),n==="capture"&&this.capture(),n==="reset"&&this.open(),n==="grid"&&s.classList.toggle("thirds"),n==="hide"&&this.toggle(),n==="lens"&&s.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,r=this.hud,t=r.hints.run.player;r.radio.pause(!0),r.input.clear(),r.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=ee(this.chase.arm,.9,14),this.yaw=this.chase.yaw,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let s=(a,o,n,l,d)=>`<label>${a} <input aria-label="${a}" type="range" data-param="${o}" min="${n}" max="${l}" step="${d}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${F[r.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${s("Distance","range",.75,45,.05)}${s("Height","lift",-1.5,15,.05)}${s("Pan","pan",-12,12,.05)}
    ${s("Field of view","fov",20,96,1)}${s("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${_t.map((a,o)=>`<label>${a}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),r.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let r=e.dataset.param,t=this[r];e.value=String(t),e.nextElementSibling.textContent=r==="fov"?t+"\xB0":r==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=se(11,"Orbit")+se(6,"Out")+se(7,"In")+se(2,"Save")+se(3,"Hide")+se(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Tap to restore hidden controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(O(e.edge,1)||O(e.edge,9)){this.exit();return}O(e.edge,2)&&this.capture(),O(e.edge,3)&&this.toggle(),O(e.edge,8)&&this.open(),O(e.edge,5)&&this.panel.classList.toggle("with-lens"),O(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||Wt(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=ee(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=ee(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=ee(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=ee(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,r,t,s){let a=e.rider,o=Math.cos(this.yaw),n=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),d=a[c.x]-n*l+o*this.pan,u=a[c.z]+o*l+n*this.pan,g=a[c.y]+this.lift+this.range*Math.sin(this.pitch),m=e.frame(d,g,u,this.yaw,this.pitch,r,this.fov*Math.PI/180,Math.max(27,this.range*2));return m[40]=[t,0,.6,.48,1][this.weather],m[41]=[s,0,0,1,0][this.weather],m[42]=m[43]=0,m}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,r=t=>{let s=this.panel.querySelector("[role=status]");s&&(s.textContent=t)};r("Printing\u2026"),e.toBlob(t=>{if(!t){r("Could not save this frame.");return}let s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="prism-bay-"+Date.now()+".png",a.click(),r("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(s),6e3)},"image/png")}};function ha(){return!document.querySelector("meta[name=afterglow-offline]")||!("serviceWorker"in navigator)?"":'<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download\u2026</p><button id="pack-city" disabled>Download city + radio</button>'}function fa(i){let e=i.querySelector("#pack-status"),r=i.querySelector("#pack-city");if(!e||!r)return;let t=!1;function s(o){t=o,r.disabled=!1,e.textContent=o?"All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.":"Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.",r.textContent=o?"Remove offline download":"Download city + radio"}async function a(o){let n=r,l=e;n.disabled=!0;let d=()=>{n.disabled=!1,l.textContent="The offline download is unavailable. Check the connection and free space, then try again."},u=setTimeout(d,12e3),g=new MessageChannel;try{let m=await navigator.serviceWorker.ready;if(!m.active||!n.isConnected){clearTimeout(u);return}g.port1.onmessage=({data:p})=>{clearTimeout(u),p.done?(u=setTimeout(d,6e4),l.textContent="Saving Prism Bay  \u2022  "+p.done+" / "+p.total):(g.port1.close(),p.error?d():s(p.ready))},m.active.postMessage(o,[g.port2])}catch{clearTimeout(u),d()}}r.onclick=()=>{e.textContent=t?"Removing the offline copy\u2026":"Preparing the city\u2026",a(t?"pack-clear":"pack-save")},a("pack-status")}function ua(){let i=(r,t,s)=>`<i data-pad="${r}" style="left:${t/3.8}%;top:${s/2.1}%">${re(r)}</i>`,e=r=>{let t=Je[r];return`<span>${re(t.pad)} ${r}</span>`};return`<div class="diagram">
  <div>${e("manual")}${e("slide")}<span>${re(10)} Skate</span><span>${re(8)} Map</span></div>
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
  <div>${e("boost")}${e("special")}<span>${re(11)} Look</span><span>${re(9)} Menu</span></div>
 </div><div class="face-guide">${e("jump")}${e("spin")}${e("grab")}${e("flip")}</div>`}function pa(i,e){for(let r of i.querySelectorAll("[data-pad]")){let t=+r.dataset.pad;if((e.edge|e.released)&1<<t&&r.classList.toggle("down",O(e.bits,t)),t===10||t===11){let[s,a]=t===10?[e.x,e.y]:[e.rx,e.ry],o=s*32+"% "+a*32+"%";r.style.translate!==o&&(r.style.translate=o)}}}var St=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore","Switchback"],ma=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Ce=i=>Math.floor(i).toLocaleString("en-US");var Bn={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Me=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Bn[i]}"/></svg>`,ht=i=>we("../art/skater-"+i+".webp"),ga=(i,e)=>i.style.transform="scaleX("+ee(e,0,1)+")";function ce(i,e){i.textContent!==e&&(i.textContent=e)}var Un=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function Hn(){return Un.map(i=>{let e=Je[i],r=i==="boost"?Me("bolt"):i==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${i}" aria-label="${e.title}">${r}<span>${e.touch}</span></button>`}).join("")}var Gn=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],er=class{constructor(e,r,t,s,a){this.host=e;this.input=r;this.radio=t;this.hints=s;this.atlas=a;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${Gn.map(([o,n,l])=>`<button title="${n}" aria-label="${n}" id="btn-${o}" data-cmd="${l}">${Me(o)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><small id="split" hidden></small><i id="job-command" aria-hidden="true">${re(13)}</i></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b><i id="map-command" aria-hidden="true">${re(8)}</i>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick" aria-label="Push up to skate, pull back to brake and move sideways to steer"><b></b><i>Auto</i></div>
    <div class="touch-actions">${Hn()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let n=o.target.closest("[data-cmd]")?.dataset.cmd;n&&(r.unlock(),r.command(n))},this.el.querySelectorAll("[data-touch]").forEach(o=>r.touchButton(o,o.dataset.touch)),r.joystick(this.fields.stick),t.song=o=>this.record(o),s.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,r=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||r.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?re(9):Me("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",r.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,r.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,r.touchOpacity/100)))),this.fields.avatar.src=ht(e.active),this.host.classList.toggle("contrast",r.contrast),this.host.classList.toggle("reduce",r.reduced),this.fields["btn-sound"].innerHTML=Me(this.radio.muted?"mute":"sound")}record(e){let r=this.fields["on-air"];r.hidden=!1,this.musicTimer=3.72,r.querySelector("img").src=we("../art/"+me[e].art),r.querySelector("strong").textContent=me[e].title}notice(e,r=3){ce(this.fields.notice,e),this.timer=r,this.fields.notice.hidden=!1}pop(e,r=!1){let t=this.fields.combo;t.hidden=!1,t.className=r?"lost":"",ce(t,e),this.hitTimer=1.05,t.getAnimations().forEach(s=>{s.currentTime=0,s.play()})}onZone(e,r=!1){ce(this.fields.district,F[e].name),this.zone=e,r||this.notice("Now skating  /  "+F[e].name,2.45)}guide(e){let r=this.hints.run,t=r.event,s=this.touch?"touch":this.input.device,a=o=>wi(o,s);return this.touch?r.player.settings.hints?r.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&r.guide&&r.approach()&&e[c.speed]<2?r.guide.note:!t&&!this.hints.tracing&&this.hints.near<0&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":"":"":this.hints.near>=0?a("remix")+" Remix wall "+Ve(this.hints.near+1):this.hints.tracing?a("gate")+" Drop gate   \u2022   "+(s==="xbox"?a("pause")+" Routes":"<kbd>U</kbd> Edit route"):r.player.settings.hints?e[c.mode]===6?a("jump")+" Pull up":r.pending?(s==="xbox"?Mi(s)+" \u2191":"<kbd>W</kbd>")+" Push off to start the clock":r.guide&&r.approach()&&(e[c.speed]<2||r.state[B.elapsed]-r.state[B.last_touch]<6)?r.guide.note:t?.kind===8?a("jump")+" Jump on the pulse":t?.goal===3?a("manual")+" Hold for manual    "+(s==="xbox"?Mi(s):"<kbd>A</kbd> <kbd>D</kbd>")+" Balance":t?.goal===7?"Build Flow, then hold "+a("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+a("grind")+" for assist":t?.goal===5?a("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?a("jump")+" Jump off   "+a("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?Mi(s)+" Skate   "+a("jump")+" Jump   "+(s==="xbox"?a("grab")+" Grab   "+a("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?a("jump")+" Jump twice   "+a("grab")+" Grab   "+a("spin")+" Spin":this.hintTime<18?a("flip")+" Flip   "+a("special")+" Special   "+a("boost")+" Boost":this.hintTime<26?a("map")+" Map   "+a("reset")+" Reset   "+a("pause")+" Menu":"":""}draw(e,r,t,s,a,o){if(this.el.hidden=this.hide,this.hide)return;let n=this.fields,l=this.hints,d=l.run,u=this.radio,g=d.player,m=d.event,p=e[c.high_flow]>0,f=d.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,n["on-air"].hidden=this.musicTimer<=0||this.touch||!!m,n.stick.classList.toggle("cruising",this.input.cruising),n["job-command"].hidden=!!m||l.tracing,n["touch-e"].hidden=l.near<0,n["touch-p"].hidden=!l.tracing,n.notice.hidden=this.timer<=0,n.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(St[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+Ce(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],ga(n.tank,e[c.flow]*.01),ce(n.drive,p?"On fire":"Flow"),n.tank.classList.toggle("full",p),ce(n.percent,Math.floor(e[c.flow])+"%"),ce(n.score,Ce(e[c.bank])),ce(n.speed,String(Math.round(e[c.speed]*3.6))),ce(n.style,e[c.boosted]?"Boost":ma[e[c.mode]]),n.chain.hidden=e[c.combo]<=0,n.chain.hidden||(ce(n.pot,Ce(e[c.combo])),ce(n.multi,"\xD7"+e[c.multiplier].toFixed(2)),ce(n.move,St[e[c.last]]+"  +"+Ce(e[c.award])),ga(n.timer,e[c.expiry]/(2.25*e[c.tolerance]))),n.balance.hidden=![2,4].includes(e[c.mode])||g.settings.autoBalance,n.balance.hidden||(n.balance.querySelector("i").style.left=ee(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(n.radar,e,55,r[36],-1,l.pin),n.compass.style.transform="rotate("+-r[36]+"rad) translateY(-415%) rotate("+r[36]+"rad)",this.mapWait=.08);let v=ue[g.stage];if(m?(ce(n.task,Bi(f[B.limit]-f[B.elapsed])+(d.pending?"  /  Ready":"")),ce(n.mission,m.title),ce(n["job-info"],d.describe()),n.job.classList.toggle("urgent",f[B.limit]-f[B.elapsed]<10)):(ce(n.task,l.tracing?"Recording":v?"Story  "+Ve(g.stage+1)+" / 52":"Afterparty"),ce(n.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):v?.title||"Free roam"),ce(n["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),n.job.classList.remove("urgent")),n.split.hidden=!m||d.gapUntil<=f[B.elapsed],n.split.hidden||(n.split.classList.toggle("ahead",d.gap<=0),ce(n.split,(d.gap>0?"+":"\u2212")+Math.abs(d.gap).toFixed(2)+"s  /  ghost")),n.pulse.hidden=m?.kind!==8,!n.pulse.hidden){let w=f[B.elapsed]*f[B.rhythm]/60%1;n.pulse.querySelector("span").style.transform="scale("+(2.1-w*1.1)+")",n.pulse.classList.toggle("lit",w>.78||w<.22)}let h=d.approach(),b=h||l.target;if(n.arrow.classList.toggle("via",!!h),n.arrow.hidden=!b,b){let[w,z,S]=b,T=gr(Math.atan2(w-e[c.x],e[c.z]-S)-r[36]),U=Math.hypot(w-e[c.x],S-e[c.z]),N=z===-1?S<-475&&S>-675&&w>-110&&w<110?16:0:z,$=Zr(r,w,N+3.55,S),k=$.w>0&&$.x>.17&&$.x<.81&&$.y>.14&&$.y<.79;n.arrow.style.left=(k?$.x:ee(.5+T*.31,.12,.88))*100+"%",n.arrow.style.top=(k?Math.max(.13,$.y-.045):.29)*100+"%",n.arrow.querySelector("b").style.transform="rotate("+(k?Math.PI:T)+"rad)",ce(n.arrow.querySelector("span"),(h?"Via  ":"")+Math.round(U)+" m"+(z>=0&&z>e[c.y]+3?" \u2191":""))}let x=this.guide(e);x!==this.state&&(n.hint.innerHTML=x,this.state=x),n.hint.hidden=!x,n.stats.hidden=!this.profile,this.profile&&ce(n.stats,`${a}  /  ${s} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${d.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]}`)}};var va=()=>new URL("../",import.meta.url).href,G=(i,e,r="")=>`<button class="${r}" data-act="${i}">${e}</button>`;function it(i,e,r,t){return`<label class="pref">${i}<select data-select="${t}" aria-label="${i}">${e.map((s,a)=>`<option value="${a}" ${r===a?"selected":""}>${ge(s)}</option>`).join("")}</select></label>`}function He(i,e){return`<div class="head-row"><h2>${i}</h2><p>${e}</p></div>`}function ba(i,e,r){let t=e.data,s=he[i.speaker],a=t.records[i.id],o=!!r,n=r?.win,l=i.index<0,d=i.index===51&&n,u=i.seconds*([1.55,1,.8][e.settings.difficulty]||1),g=Qi(i.zone,i.gates[0]?.[4])?.note??(i.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Ai[i.kind]),m=o?n?d?"Festival live!":r.personal?"Personal best":"Delivered":"Try another line":l?"Local event":i.chapter===7?"Finale":"Chapter "+(i.chapter+1)+" / "+wt[i.chapter][0];return`<article class="conversation" style="--d:${F[i.zone].color}">
  <div class="caller"><img src="${ht(i.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${m}</span>
   <h2>${ge(i.title)}</h2>
   <p class="talk">${n?ge(i.ending):o?ge(r.why)+". "+ge(g):ge(i.line)}</p>
   ${o?`<div class="results">${[["Time",Mt(r.elapsed)],["Score",Ce(r.score)],["Chain",String(r.chain)],["Rep","+"+r.rep]].map(([p,f])=>`<div>${p}<strong>${f}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${F[i.zone].name}  /  ${Gt[i.kind]}  /  ${Bi(u)}</b>
   <strong>${Nt(i)}</strong>${i.line===g?"":"<p>"+g+"</p>"}</div>`}
   ${a?`<p class="pb">Best  \u2022  ${Mt(a.time)}   /   ${Ce(a.score)} pts   /   ${he[a.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&n&&!l&&ue[e.stage]?G("next","Next call \u2192","main-action"):""}
   ${G("start",o?"Retry":"Start ride \u2197",!n||l?"main-action":"soft")}
   ${a&&i.gates.length&&i.kind!==5?G("ghost","Race ghost"):""}
   ${G("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function ya(){let i=(s,a,o,n)=>{let l=Je[s];return[a??l.title,o??l.label,re(l.pad),n??l.touch]},r=[["Push / brake","W / S",re(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance","A / D",re(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",re(11),"Swipe"],i("jump","Jump twice / kick off","Space"),i("boost","Boost with Flow"),i("slide","Drift / slide"),i("manual","Manual"),["Quick 180","S + Q",re(10)+" \u2193 + "+re(4),"Stick \u2193 + Slide"],i("grind","Grind assist"),i("grab",void 0,"J / Z"),i("spin",void 0,"K / X"),i("flip",void 0,"L / C"),i("special",void 0,"I / V"),i("reset","Retry / respawn","R","\u21BB"),i("remix","Paint / studio"),i("map"),i("story","Story call"),i("gate","Drop a gate"),["Change track","[ / ]",re(14)+re(15),"Settings"],i("pause")].map(s=>`<tr>${s.map(a=>"<td>"+a+"</td>").join("")}</tr>`).join(""),t=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return He("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${r}</tbody></table>
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${ua()}
 <p>Click the left stick for extra rail assist and the right stick to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${t.map((s,a)=>`<tr><td>${s}</td>${[1,9,17,25].map(o=>"<td>"+St[o+a]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((s,a)=>`<tr><td>${s}</td>${[0,1,2,3].map(o=>"<td>"+St[43+a*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function xa(i){let e=i.data,r=Re.reduce((o,[n])=>o+et(n).filter((l,d)=>ct(n,d)<=i.rep).length,0),t=[["Story calls",i.stage+" / 52"],["Side events",We.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",i.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",r+" / "+sa],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Ce(e.best)],["Points banked",Ce(e.total)]],s=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",i.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",i.lights.every(o=>o===7),"Light every wall"],["Selector",i.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],a=Object.keys(e.records).reverse().map(o=>{let n=e.records[o],l=ue.find(d=>d.id===o)||We.find(d=>d.id===o);return`<tr><td>${l?ge(l.title):"Custom line"}</td><td>${he[n.skater]?.nick||"Local"}</td><td>${Mt(n.time)}</td><td>${Ce(n.score)}</td></tr>`}).join("");return He("Your record",i.rep+" rep   /   "+(i.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,n])=>`<div><span>${o}</span><b>${n}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${s.map(([o,n,l])=>`<div class="${n?"won":""}"><b>${n?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${a?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${a}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function ka(i,e,r){let t=i.settings,s=(l,d,u,g,m=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${u}" max="${g}" step="${m}" value="${t[d]}" data-set="${d}"><b>${t[d]}</b></span></label>`,a=(l,d)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[d]?"checked":""} data-set="${d}"></label>`,o=(l,d,u)=>it(l,u,Number(t[d]),"set-"+d),n=me[e.index];return He("Settings",r+"   /   Saved on this device")+`<div class="columns prefs">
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
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${G("reload","Save & reload")}</div>
 ${a("Edge smoothing (Medium and up)","smoothing")}
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${s("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${s("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${_t.map((l,d)=>`<label class="pref">${l}<input type="checkbox" data-fx="${d}" ${t.effects&1<<d?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${a("Reduce motion","reduced")}
 ${a("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${we("../art/"+n.art)}" alt=""><div><b>${n.title}</b><p>${n.genre}</p>
 <div class="row">${G("previous",Me("back"))}${G("mute",Me(e.muted?"mute":"sound"))}${G("skip",Me("next"))}${G("auto","Auto DJ")}</div></div></div>
 ${s("Music","volume",0,100)}${s("Sound effects","fx",0,100)}
 ${it("Track",me.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${G("fullscreen","Fullscreen")}${G("profiler","Telemetry")}${G("backup","Export save")}${G("restore","Import save")}${G("defaults","Defaults")}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Ghost recordings stay on this device.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${G("restoreCancel","Keep current save")}${G("restoreApply","Replace & reload")}</div></div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p>${ha()}</div>
 </div>`}function wa(i,e){let r=i.hints.run,t=r.player,s=r.event,a=t.stage,o=ue[a],n=s||o||We[e*15],l=F[e];return He("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${ht(t.active)}" alt=""><b>${he[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${s?"In progress":o?"Next story call   /   "+Ve(a+1):"Afterparty  /  Local event"}</span>
  <h2>${ge(n.title)}</h2><p>${F[n.zone].name}   \u2022   ${Nt(n)}</p>
  <div class="row">${G("resume","Resume \u2197","main-action")}${s?G("restart","Retry")+G("quit","Leave event"):G(o?"next":"local","View call")}</div>
  <h3>${r.guide?"Suggested approach":"Locals say"}</h3><p>${r.guide?.note??l.guide}</p>
  <div class="row">${G("help","Controls")}${G("reset","Respawn")}${G("photo","Photo mode")}${G("fullscreen","Fullscreen")}<a class="btn" href="${va()}">Exit to site \u2197</a></div>
  </div></div>`}function Ma(i,e){let r=F[e],t=i.hints.run.player,s=t.lights[e];return He(r.name,r.local+"   /   "+r.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(a=>a<0?"<div></div>":`<button style="--d:${F[a].color}" data-act="zone-${a}" aria-pressed="${a===e}">${F[a].name}</button>`).join("")}</div>
  <p>${r.bio}</p><p class="map-progress">${t.data.chips.filter(a=>Math.floor(a/18)===e).length}/18 chips   \u2022   ${We.filter(a=>a.zone===e&&t.data.records[a.id]).length}/15 local events</p>
  <div class="row">${G("warp",i.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?G("pier","Breakwater \u2197"):""}${G("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${Ot[e].map((a,o)=>G("pin-"+o,(s&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(a[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function La(i,e,r,t){let s=t?We.filter(a=>a.zone===e):ue.filter(a=>a.chapter===r);return He("Dispatch",Ve(i.stage)+" / 52 story calls   \u2022   "+We.filter(a=>i.data.records[a.id]).length+" / 105 local events")+`<div class="row shelf">${G("story","Story",t?"":"on")}${G("side","Local events",t?"on":"")}
 ${t?it("District",F.map(a=>a.name),e,"events"):it("Chapter",[...wt.map(([a],o)=>o+1+"   "+a),"8   The festival"],r,"chapter")}</div>
 <div class="jobs">${s.map(a=>{let o=i.data.records[a.id];return`<button data-act="job-${a.id}" ${!t&&a.index>i.stage?"disabled":""}>
   <img src="${ht(a.speaker)}" alt=""><span><small>${Gt[a.kind]}   /   ${F[a.zone].name}</small><strong>${ge(a.title)}</strong></span>
   <span class="description">${Nt(a)}</span><b>${o?"\u2605 "+Mt(o.time):!t&&a.index>i.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function Sa(i,e,r){let t=i.active,s=he[t],a=Re[e][0],o=i.data.outfits[t]?.[a],n=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Me("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,d)=>`<button data-act="focus-${d}" aria-pressed="${d===r}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Me("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${s.name}</h2><span>${s.role}   /   ${i.rep} rep</span></div>
   <p>\u201C${s.line}\u201D</p>
   <div class="faces">${he.map((l,d)=>`<button data-act="skater-${d}" aria-pressed="${t===d}" aria-label="${l.name}" title="${l.name}"><img src="${ht(d)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${s.stats.map((l,d)=>`<div>${n[d]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${it("Customize",Re.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${et(a).map((l,d)=>{let u=wr(a,d),g=ct(a,d);return`<button title="${l}${g>i.rep?" \u2022 "+g+" rep":""}" aria-label="${l}" data-act="wear-${d}" aria-pressed="${d===o}" ${g>i.rep?"disabled":""} style="${u?"background:"+qt(u):""}">${u?"":l}${g>i.rep?"<span>"+g+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":et(a)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${G("resume","Skate \u2197","main-action")}${G("factory","Original fit")}${G("patch","My print")}</div>
  </div></div>`}function Ta(i){let e=i.hints,r=e.run.player,t=e.tracing&&e.draft.length;return He("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${wi("gate",i.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?G("resume","Keep marking \u2197","main-action")+G("remove","Undo gate")+G("cancel","Discard"):G("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${r.data.courses.length+1}"></label>
 ${it("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${G("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${G("import","Load route")}${G("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${r.data.courses.map((s,a)=>{let o=Ci(s);return`<div class="saved-line"><strong>${ge(s.name)}</strong><span>${Gt[s.kind]} \u2022 ${o.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${G("run-"+a,"Ride")}${G("code-"+a,"Share")}${G("delete-"+a,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var Xt=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],tr=class{constructor(e,r){this.hud=e;this.host=r;this.box=e.dialog,this.player=e.hints.run.player,this.box.onclick=t=>{let s=t.target.closest("[data-act]");if(s){this.act(s.dataset.act,s);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let s=t.target;s.dataset.select&&this.select(s.dataset.select,+s.value)},this.box.oninput=t=>{let s=t.target;if(s.dataset.fx!==void 0){let o=1<<Number(s.dataset.fx),n=this.player.settings;n.effects=s.checked?n.effects|o:n.effects&~o,this.host.set()}let a=s.dataset.set;if(a){let o=s.type==="checkbox"?s.checked:+s.value;Object.assign(this.player.settings,{[a]:o}),s.nextElementSibling&&(s.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new Ii;incoming;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let r=this.box.querySelector("#model")?.getBoundingClientRect();if(r&&r.width&&r.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),s=Math.max(0,t.top-r.top),a=r.height-Math.max(0,r.bottom-t.bottom);e.style.cssText=`top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${s}px,100% ${s}px,96% ${Math.max(s,a)}px,0% ${Math.max(s,a)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,r=!1){if(this.busy)return;this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),r||(this.confirmation="");let t=this.box.querySelector(".menu-body"),s=t&&r?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.incoming=void 0,this.tab=e,this.mapPin=this.painting=void 0;let a=r&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,n="";switch(e){case"Ride":n=wa(this.hud,this.playerZone);break;case"Map":n=Ma(this.hud,this.zone);break;case"Jobs":n=La(o,this.zone,this.chapter,this.side);break;case"Crew":n=Sa(o,this.slot,this.zoom);break;case"Studio":n=He("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+F[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":n=Ta(this.hud);break;case"Records":n=xa(o);break;case"Settings":n=ka(o,this.hud.radio,this.host.renderer());break;case"Help":n=ya();break;case"Call":n=ba(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${we("../art/ac.webp")}">
   <nav aria-label="Game menu">${Xt.map(u=>`<button data-act="tab-${u}" aria-pressed="${u===e}">${u}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Me("close")}</button>
  </div><div class="menu-body" data-page="${e}">${n}</div><footer class="pad-guide"></footer></div>`;let l=u=>this.box.querySelector(u);if(l(".menu-body").scrollTop=a,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Settings"&&fa(this.box),e==="Crew"){let u=l("#model"),g,m=0,p=0;u.onpointerdown=f=>{g!==void 0||f.button!==0||(g=f.pointerId,u.setPointerCapture(g),m=f.clientX,p=f.clientY)},u.onpointermove=f=>{g===f.pointerId&&(this.angle-=(f.clientX-m)*Math.PI*1.8/u.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(f.clientY-p)*.006)),m=f.clientX,p=f.clientY)},u.onlostpointercapture=()=>{g=void 0},u.onkeydown=f=>{f.code.startsWith("Arrow")&&(f.preventDefault(),f.stopPropagation(),f.code==="ArrowLeft"&&(this.angle-=.17),f.code==="ArrowRight"&&(this.angle+=.17),f.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),f.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let u=this.markers.near,g=o.data.murals[u]||o.data.designs.at(-1)||Hi(this.playerZone);this.painting=aa(l("#ink-panel"),g,o.data.designs,u,m=>{this.host.print(m,u),this.close()})}this.mode(this.hud.input.device),this.canvas();let d=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(r&&s>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let u=l(".menu-body").querySelectorAll("button,input,select,textarea")[s];u&&!u.matches(":disabled")&&u.focus({preventScroll:!0})}else this.hud.input.gamepad?jt(l(".menu-body")):r||d?.focus({preventScroll:!0})}mode(e){if(this.box.dataset.device=e,!this.open)return;let r=this.box.querySelector("[data-pen-help]");r&&(r.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),s=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&s){let a=this.tab==="Studio"?se(11,"Aim")+se(7,"Draw")+se(2,"Undo")+se(3,"Save"):this.tab==="Crew"?se(11,"Rotate")+se(3,"Zoom"):this.tab==="Map"?se(11,"Aim")+se(2,"Pin"):se(11,"Scroll");t.innerHTML=se(4,"")+se(5,"Tabs")+a+se(0,"Select")+se(1,"Back"),s.contains(document.activeElement)||jt(s)}}navigate(e){if(this.busy||!this.open||this.board.navigate(e))return;if(O(e.edge,9)||O(e.edge,1)){this.tab==="Call"&&O(e.edge,1)?this.show("Jobs"):this.close();return}if(O(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(O(e.edge,4)||O(e.edge,5)){let s=O(e.edge,4)?-1:1,a=this.tab==="Call"?"Jobs":this.tab;this.show(Xt[(Xt.indexOf(a)+Xt.length+s)%Xt.length]);return}let r=this.box.querySelector(".menu-body");if(this.tab==="Help"&&pa(r,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),O(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[s,a]=this.mapPin.move(e.rx,e.ry,e.dt);if(O(e.edge,2)){let o=F[this.zone];this.markers.setPin(o.x+(s-.5)*288,-1,o.z+(a-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else Jr(r,e.ry,e.dt);let t=document.activeElement;if(O(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}Wt(r,e)}map(){let e=this.box.querySelector("canvas"),r=F[this.zone],t=this.zone,s=this.hud.atlas;this.mapPin=Fi(e),e.onclick=a=>{let o=e.getBoundingClientRect();this.markers.setPin(r.x+((a.clientX-o.x)/o.width-.5)*288,-1,r.z+((a.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",s.city.load(t).then(()=>{e.isConnected&&(s.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,r){this.event=e,this.result=r,this.show("Call")}next(){let e=ue[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,r){let t=this.player.settings;if(e==="chapter"&&(this.chapter=r,this.show("Jobs")),e==="events"&&(this.zone=r,this.show("Jobs")),e==="slot"){this.slot=r;let s=Re[r][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(s)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(s)?2:["boots","wheels"].includes(s)?3:0,this.angle=["graphic","bag"].includes(s)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(r),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=r!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][r],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:r}),this.host.set())}async act(e,r){if(this.busy)return;let t=this.hud,s=this.markers,a=this.player,o=a.data,n=this.run,l=t.radio,[d,u]=e.split("-"),g=+u,m=p=>this.box.querySelector(p);if(d==="tab"){this.show(u);return}if(d==="job"){let p=Pi.find(f=>f.id===e.slice(4));p&&(p.index<0||p.index<=a.stage)&&this.call(p);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(d)){let p=o.courses[g],f=m("output"),v=m("textarea");if(d==="record"){s.tracing=!0,s.draft=[],n.event=void 0,s.add(n.k.rider),this.close();return}if(d==="run"){this.call(Ci(p));return}if(d==="code"){v.value=$i("line",p),v.select(),f.textContent="Share this code to send your route.";return}if(d==="copy"){if(!v.value){f.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),f.textContent="Route code copied."}catch{f.textContent="Use Copy on the selected code."}return}if(d==="remove"&&s.draft.length>1&&s.draft.pop(),d==="cancel"&&(s.tracing=!1,s.draft=[]),d==="delete"){if(this.confirmation!==e){this.confirmation=e,r.textContent="Confirm removal";return}o.courses.splice(g,1),this.confirmation=""}if(d==="import"||d==="store"){if(o.courses.length>=16){f.textContent="Your book is full. Save a code, then remove one line.";return}let h;if(d==="import")try{h=Di("line",v.value)}catch{}else{if(s.draft.length<2){f.textContent="Drop one checkpoint after your starting point.";return}let x=w=>m(w).value;h={name:x("#route-name").trim(),points:s.draft,seconds:+x("#limit"),target:+x("#points"),kind:[0,1,2,5][+x("[data-select=kind]")]}}if(!_i(h)){f.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let b={name:h.name,points:h.points,seconds:h.seconds,target:h.target,kind:h.kind};o.courses.push(b),d==="store"&&(s.tracing=!1,s.draft=[])}a.save(),this.show("Routes",!0);return}switch(d){case"resume":this.close();break;case"reset":case"restart":this.host.go(n.event?.zone??this.playerZone,n.event,n.replay);break;case"quit":n.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,d==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=g,this.show("Map",!0);break;case"story":case"side":this.side=d==="side",this.show("Jobs");break;case"pin":s.pin=Ot[this.zone][g],this.close(),t.notice("Remix wall pinned  /  "+F[this.zone].name);break;case"focus":{this.zoom=g,this.elevation=g===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((p,f)=>p.setAttribute("aria-pressed",String(g===f)));break}case"left":case"right":this.angle+=d==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{d==="skater"&&(o.skater=g,this.angle=2.85);let p=o.outfits[a.active]??={};if(d==="factory"&&(o.outfits[a.active]={}),d==="patch"){if(!o.designs.length){this.show("Studio");return}p.graphic=15,this.angle=.21,this.zoom=2}if(d==="wear"){let f=Re[this.slot][0];if(ct(f,g)>a.rep)return;p[f]===g?delete p[f]:p[f]=g,(f==="graphic"||f==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!n.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(d==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,m("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let p=document.createElement("a");p.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),p.download="prism-bay-save.json",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),2e3);break}case"restore":{let p=m("#save-file"),f=m("#setting-note"),v=m("#save-check");this.incoming=void 0,v.hidden=!0,p.value="",p.onchange=async()=>{let h=p.files?.[0];if(h)try{if(h.size>6*1024*1024)throw Error();let b=Ni(await h.text(),!0);if(!p.isConnected||h!==p.files?.[0])return;this.incoming=b;let x=ue.filter(w=>b.records[w.id]).length;m("#save-info").textContent=x+" story calls, "+b.chips.length+" chips and "+Object.keys(b.murals).length+" murals. Export the current save first if you want to keep it.",f.textContent="",v.hidden=!1,ot(v.querySelector("button"))}catch{f.textContent="That file is incomplete or incompatible. Your current save is unchanged."}},p.click();break}case"restoreCancel":{this.incoming=void 0,m("#save-check").hidden=!0,ot(m("[data-act=restore]"));break}case"restoreApply":{if(!this.incoming)break;try{a.restore(this.incoming)}catch{m("#setting-note").textContent="Could not store this save. Check the space available on this device.";break}this.busy=!0,location.hash&&history.replaceState(null,"",location.pathname+location.search),location.reload();break}case"defaults":o.settings={...Oi},this.host.set(),this.show("Settings",!0);break;case"reload":a.save(),location.reload();break}}command(e){if(this.busy)return;let r=this.hud,t=this.run,s=r.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){r.profile=!r.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.close();return}if(e.startsWith("Arrow")){br(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&r.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":r.hide=!r.hide,r.el.hidden=r.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":s.toggle(),r.settings(),r.notice(s.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":s.next(e==="BracketLeft"?-1:1);break}}};var ir=class{constructor(e,r,t){this.city=e;this.run=r;this.sparks=t;for(let s of r.player.data.chips)this.collected.add(s)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,r,t,s=5,a=0){this.pin=[e,r,t,s,a]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let r=this.draft[this.draft.length-1];if(r&&Math.hypot(r[0]-e[c.x],r[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,r,t){let s=this.run,a=s.player,o=!this.collected.has(r);if(s.k.e.ac_reward(s.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),s.event?.goal===11&&s.chip(r),!o)return;this.collected.add(r),a.data.chips.push(r);let n=a.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+a.secrets+" of 21"):(n<=1||n%5===0)&&this.notify("Vinyl chips  /  "+n+" of 126   +1 rep"),a.save()}sample(e,r,t,s,a){this.near=-1,this.venue=0;let o=r[c.x],n=r[c.y],l=r[c.z],d=this.run,u=d.player,g=d.event?.goal===11,m=F[a],p=Math.hypot(o-m.x-5,l-m.z-94);if(u.lights[a]&&(this.venue=Math.max(0,1-p/32)),this.pin&&!d.event){let[f,v,h,b,x]=this.pin;if(Math.hypot(o-f,l-h)<=b&&(v===-1||Math.abs(n-v)<3.5))this.notify(x?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let w=v===-1?0:v;e.part(7,f,w+.15,h,4.5,.3,4.5,16771840,12),e.part(21,f,w+2.1+Math.sin(t*3)*.17,h,1.22,1.22,.24,16771840,12,t)}}for(let f of this.city.active){let v=f.x-o,h=f.z-l,b=f.y-n;if(Math.abs(v)>99||Math.abs(h)>99)continue;let x=v*v+h*h;if(f.type===10){let $=f.zone*3+f.id;x<40&&Math.abs(b)<3.48&&(this.near=$);let k=u.data.murals[$],M=t*2.2+$;k&&((k.media===5||k.media===3)&&(e.part(21,f.x,f.y+2.72+.27*Math.sin(M),f.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(M)),e.part(7,f.x,f.y+1.8,f.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(M)*.29)),x<35&&s>0&&r[c.speed]>7&&r[c.risk_cd]===0&&(d.k.e.ac_reward(d.k.p,55,115),r[c.risk_cd]=2.5));continue}let w=f.zone*18+f.id;if(g?d.newChips.has(w):this.collected.has(w))continue;if(x<3.44&&Math.abs(b-.95)<1.98&&s>0){this.collect(f,w,r);continue}let z=f.y+Math.sin(t*2.6+f.id)*.115,S=Math.atan2(o-f.x,l-f.z)+Math.sin(t*2.5+f.id*.77)*.92,T=f.type===12?16729783:16771606;e.part(6,f.x,z,f.z,.81,.081,.81,1053481,0,S,Math.PI/2),e.part(7,f.x,z,f.z,.81,.82,.81,T,12,S,Math.PI/2);let U=f.z+.056*Math.cos(S),N=f.x+.056*Math.sin(S);e.part(21,N,z,U,.403,.403,.045,T,12,S,0,t*1.2),x<180&&e.part(7,f.x,f.y-.85,f.z,.84,.43,.84,T,5)}if(this.tracing)for(let[f,v,h]of this.draft)e.part(7,f,v+.15,h,4.2,.46,4.2,1834990,12)}};function Tr(i,e,r,t,s,a){let o=i.rider,n,l=o.slice();o.set(ye),o[c.yaw]=s.angle,o[c.age]=a;let d=i.figure();e.add(d),i.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let u=s.zoom,g=s.elevation,m=Math.max([3.42,.984,1.91,1.35][u],[1.72,.99,1.73,1.36][u]*t/r),p=0,f=[1.105,1.834,1.33,.384][u],v=0;if(u===1){for(let h=0;h<d.length;h+=20)if(d[h+15]===18){p=d[h+3],f=d[h+7]+.041,v=d[h+11];break}}return n=i.frame(p,f+Math.sin(g)*m,v+Math.cos(g)*m,0,g,r/t,.741,4),n[40]=n[41]=n[42]=0,n}async function Nn(i,e){let[r,t,s]=await Promise.all([xt.load(),hi(),bi()]);if(e.aborted)return;let a;try{a=await ui(i,t,s)}catch{}let o=a||mi(i,t,s);if(e.aborted){o.dispose();return}let n=new kt,l=new Lt;l.data=ji();let d=ai(o,s),u=matchMedia("(prefers-reduced-motion: reduce)"),g=-1e3,m=0,p=!1,f=-1,v={angle:2.85,elevation:.045,zoom:0},h=!0;function b(z){if(e.aborted||!p||(m=requestAnimationFrame(b),!h&&(u.matches||z-g<(o.software?80:31)))||f<0)return;h=!1,g=z;let S=i.clientWidth,T=i.clientHeight;if(!S||!T)return;let U=Math.min(o.software?1:2,(o.software?576:1160)/Math.max(S,T)),N=Math.round(S*U),$=Math.round(T*U);(i.width!==N||i.height!==$)&&(i.width=N,i.height=$),n.clear();let k=u.matches?0:z*.001,M=Tr(r,n,N,$,v,k);M[35]=k,M[44]=N,M[45]=$,M[46]=o.software?512:1536,M[47]=1,ni(M,l.settings,o.software?1:3,!0),o.draw(M,n)}let x=new IntersectionObserver(z=>{p=z.at(-1).isIntersecting,cancelAnimationFrame(m),p&&(h=!0,m=requestAnimationFrame(b))}),w=new ResizeObserver(()=>{h=!0});return x.observe(i),w.observe(i),e.addEventListener("abort",()=>{cancelAnimationFrame(m),x.disconnect(),w.disconnect(),o.dispose()},{once:!0}),(z,S)=>{e.aborted||!he[z]||(z!==f&&(f=z,l.data.skater=z,l.apply(r.rider,r.outfit),d(r.outfit)),Object.assign(v,S),h=!0)}}var Kt=1/120;async function wc(i){let e=i.querySelector("#stage"),r=i.querySelector("#ui"),t=i.querySelector("#loader"),s=(y,A)=>{t.hidden=!1,t.querySelector("output").textContent=A,t.querySelector("progress").value=y};s(8,"Threading the wheel frames\u2026");let a=new Lt,o=new oi,n=a.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(n.skater=Number(l[1]));let d=location.hash==="#breakwater",u=d?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??n.latestZone),g=12,m=async(y,A)=>{let _=await y;return s(g+=15,A),_},[p,f,,v]=await Promise.all([m(xt.load(),"Checking the bearings\u2026"),m(hi(),"Fitting the skates\u2026"),m(o.load(u),"Opening "+F[u].name+"\u2026"),m(bi(),"Hanging the signs\u2026")]),h=new ci(p),b=new di,x=new Yi(p,a),w=new Ki(a,u),z=new Xi(o,x),S=new ir(o,x,b),T=new kt,U=new zi,N=new AbortController,$=new yi,k=new Bt,M=new Bt,E=new Si(e,N.signal),D=new er(r,E,w,S,z),q=(y,A)=>{v[y].getContext("2d").resetTransform(),Vt(v[y],A)};for(let[y,A]of Object.entries(n.murals))q(+y+48,A);n.designs.length&&q(47,n.designs.at(-1)),s(81,"Preparing lights and outlines\u2026");let J;if(a.settings.renderer!=="webgl")try{J=await ui(e,f,v,a.settings.renderer==="webgpu")}catch(y){console.warn("WebGPU setup failed. Retrying with WebGL 2.",y)}!J&&a.settings.renderer==="webgpu"&&D.notice("WebGPU unavailable \u2022 using WebGL 2",5);let te=J||mi(e,f,v),pe=ai(te,v),de=te.software,P=0,L=u,C=0,j=0,H=performance.now(),Q=0,oe=0,Y=0,xe=0,ve=0,be=!1,Le=0,Se=0,ae=0,Te=a.lights,_e=[...Ei(u),0],ze=0,Ze=()=>{let y=p.rider;n.total+=Math.max(0,y[c.bank]-Se),Se=y[c.bank],n.best=Math.max(n.best,y[c.best]),n.far+=Math.max(0,y[c.distance]-ae),ae=y[c.distance]},Tt=()=>{let y=a.settings;a.apply(p.rider,p.outfit),pe(p.outfit),E.invert=y.invert,E.sensitivity=y.sensitivity,E.reader.dead=ee(y.deadzone*.01,.04,.38),E.turnRate=ee(y.steering,.4,1.6),E.vibration=y.vibration&&!y.reduced,E.autoPush=y.autoPush,U.fov=y.fov,U.reduced=y.reduced,D.settings(),w.settings(),a.save()},Ie=(y,A=0)=>{let _=p.rider;_[c.x]=y[0],_[c.y]=y[1],_[c.z]=y[2],_[c.yaw]=_[c.travel]=A,_e=[y[0],y[1],y[2],A],$.ready=!1,U.first=!0,E.tilt=E.orbit=0,b.particles=[]},zt=(y,A,_=!1,W=!1,V=!1)=>{Ze(),L=y,D.onZone(y,!0),Se=ae=0,p.rider.set(ye),x.event=void 0,A&&(x.start(A,_),S.tracing=!1,S.draft=[],S.pin=void 0),V?Ie([-296.5,0,101.8],-2.74):Ie(A?.start??Ei(y),A?.yaw),a.apply(p.rider,p.outfit),pe(p.outfit),a.visit(y),w.follow(y,!!A),o.key=1/0,ze=0,S.near=-1,W||D.notice(A?A.title:F[y].name,2)},Jt=async(y,A,_=!1,W=!1)=>{X.busy=!0,E.clear(),o.zones.has(y)||s(57,"Catching the tram to "+F[y].name+"\u2026");try{if(await o.load(y),be)return;zt(y,A,_,!1,W),X.busy=!1,X.close(),H=performance.now(),Q=0}catch{X.busy=!1,X.close(),D.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},ei=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await i.requestFullscreen({navigationUI:"hide"})}catch{D.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},At=(y,A)=>{if(n.designs=n.designs.filter(ne=>ne.name!==y.name).slice(-11),n.designs.push(y),q(47,y),te.update(47,v[47]),A<0){D.notice("Saved to sketchbook   /   Equip in Crew"),a.save();return}let _=!n.murals[A];n.murals[A]=y,Te=a.lights,q(48+A,y),te.update(48+A,v[48+A]),_&&p.e.ac_reward(p.p,55,325);let W=p.rider;b.burst(W[c.x],W[c.y]+1.32,W[c.z],1769419,41,2.2),w.sparkle();let V=Te[L]===7;D.notice(V?"Circuit live  /  The neighborhood is back":_?"Light rail and lift active  /  +3 rep":"Remix updated",4),V&&!x.event&&w.follow(L,!1,!0),a.save()},ie=new Ji(D,U,N.signal),X=new tr(D,{go:Jt,set:Tt,fullscreen:ei,print:At,photo:()=>ie.open(),renderer:()=>te.name});zt(u,void 0,!1,!0,d),Tt(),a.error&&D.notice(a.error,8),E.isMenu=()=>X.open||X.busy||ie.active,E.command=y=>ie.active?ie.key(y):X.command(y),E.tracing=()=>S.tracing,E.unlock=()=>w.unlock(!E.gamepad),w.blocked=()=>D.notice("Tap the street or press a key to enable sound",6);let Ae=document.createElement("div");Ae.className="device-notice",Ae.hidden=!0,Ae.setAttribute("role","status"),r.append(Ae);let Ge=0,qe=y=>{clearTimeout(Ge),Ae.textContent=y,Ae.hidden=!1,Ge=window.setTimeout(()=>{Ae.hidden=!0},4200)};N.signal.addEventListener("abort",()=>{clearTimeout(Ge),Ae.remove()}),E.disconnected=()=>{!X.open&&!ie.active&&X.show("Ride"),qe("Controller disconnected. Reconnect or use another input.")},E.deviceChange=y=>{y==="xbox"&&!Ae.hidden&&qe("Controller connected"),D.settings(),X.mode(y),ie.controls()},E.navigate=y=>ie.active?ie.navigate(y):X.navigate(y),o.fault=y=>D.notice(y);let Et=()=>{!ie.active&&!X.open&&!X.busy&&p.rider[c.distance]>1&&X.show("Ride"),a.save(),E.clear()},Ne={signal:N.signal};window.addEventListener("pagehide",()=>a.save(),Ne),window.addEventListener("resize",()=>X.canvas(),Ne),e.addEventListener("graphics-lost",()=>{a.settings.renderer="webgl",a.save(),location.reload()},Ne),e.addEventListener("webglcontextlost",y=>{y.preventDefault(),Et(),s(80,"Restoring graphics\u2026")},Ne),e.addEventListener("webglcontextrestored",()=>location.reload(),Ne),document.addEventListener("visibilitychange",()=>{document.hidden?(Et(),w.ctx?.suspend().catch(()=>{})):(w.ctx?.resume().catch(()=>{}),H=performance.now())},Ne);let Ee=de?1:3,ft=0,ut=0,pt=H,Fe=0,mt=y=>{if(be)return;oe=requestAnimationFrame(mt);let A=a.settings;E.poll(ee((y-pt)/1e3,0,.096)),pt=y;let _=[0,30,60,120][A.cap],W=!0,V=Math.max(0,Math.min(.125,(y-H)/1e3));if(ie.active){if(Q=0,H=y,Fe=0,k.reset(),!ie.dirty||document.hidden)return}else if(X.open||X.busy||document.hidden){if(Q=0,H=y,Fe=0,k.reset(),!X.isCrew||document.hidden||!M.due(y,_===30?30:60))return;X.canvas()}else if(W=k.due(y,_),Fe+=V,xe+=Math.max(0,y-H),W&&Y++,H=y,xe>950&&(ve=Math.round(Y*1e3/xe),Y=xe=0,!A.quality)){let Pe=_||60;ft=ve<Math.min(42,Pe*.78)?ft+1:0,ut=ve>=Math.min(57,Pe*.96)?ut+1:0,ft>=2&&Ee>1&&(Ee--,ft=0),ut>=10&&Ee<3&&(Ee++,ut=0)}let ne=ie.active?Math.max(A.quality,de?2:3):A.quality||Ee,Qe=e.clientWidth||1,Ye=e.clientHeight||1,zr=X.isCrew&&!de?Math.min(2.3,1680/Math.max(Qe,Ye)):Math.min([1,1,1,1.5,2][ne],devicePixelRatio,[0,de?880:1040,1480,2272,3240][ne]/Math.max(Qe,Ye)),gt=Math.max(1,Math.round(Qe*zr)),vt=Math.max(1,Math.round(Ye*zr));(e.width!==gt||e.height!==vt)&&(e.width=gt,e.height=vt),T.clear();let le,I=p.rider;if(ie.active){let Pe=[0,141,192,247,315][ne];h.sample(o,T,P,Te,Pe),ie.subject&&T.add(p.figure()),le=ie.view(p,gt/vt,C,j),h.backdrop.draw(T,le,550),o.draw(T,le,Pe),ie.subject&&b.update(0,T,p.rider,p.outfit[Z.trail],A.reduced)}else if(X.isCrew)le=Tr(p,T,gt,vt,X,A.reduced?0:y*.001);else{P+=V,n.minutes+=V/60,Q+=V;let Pe=o.stream(I[c.x],I[c.z]);Pe!==L&&o.zones.has(Pe)&&li(I[c.x],I[c.z])>=0&&(L=Pe,a.visit(L),D.onZone(L),w.follow(L,!!x.event),n.seen.includes("district-"+Pe)||(n.seen.push("district-"+Pe),p.e.ac_reward(p.p,56,242)));let Ar=[0,141,192,247,315][ne];h.sample(o,T,P,Te,Ar),I.length||(I=p.rider);let za=E.gas>0||E.pressed!==0||E.held!==0,rr=Math.floor(Q/Kt),Aa=rr?E.look/rr:0;rr&&(E.look=0);let Ea=I[c.land_count],Ra=I[c.serial],Pa=I[c.fail_count],Ca=I[c.rail_count];for(;Q>=Kt;){let ti=li(I[c.x],I[c.z]);if(ti>=0&&!o.zones.has(ti)){Q=0;break}I[c.grip]=1-j*.15,$.capture(I);let ii=E.pending;if(p.step(ii?.gas??E.gas,ii?.turn??E.turn,E.held|E.pressed,E.pressed,Aa),x.event&&x.tick(Te[x.event.zone],za),E.consume(),Q-=Kt,x.event&&x.state[B.outcome])break}ze+=V,I[c.mode]===0&&I[c.y]>=-.4&&li(I[c.x],I[c.z])>=0&&ze>1.8&&(_e=[I[c.x],I[c.y]+.1,I[c.z],I[c.yaw]],ze=0),I[c.y]<-5&&I[c.vy]<0&&(Ie(_e,_e[3]),I[c.vy]=I[c.mode]=I[c.speed]=I[c.trick_left]=I[c.flip]=I[c.spin]=I[c.airtime]=I[c.combo]=I[c.chain]=0,I[c.blend]=I[c.recoil_x]=I[c.recoil_y]=I[c.recoil_z]=I[c.chain_wait]=I[c.buffer]=I[c.grade_x]=I[c.grade_z]=0,I[c.pivot]=I[c.pivot_wait]=0,I[c.multiplier]=1,I[c.fail_count]++,D.notice("Back on dry land"));let _a=A.weather?+(A.weather===2):ee(.25-.85*Math.cos(P*.012)+(L===1?.93:0),0,1),Ia=A.weather?+(A.weather===3):ee((Math.sin(P*.033-1)-.69)*3.42,0,1);C+=(_a-C)*Math.min(1,V*1.45),j+=(Ia-j)*Math.min(1,V*.85),I[c.fail_count]!==Pa?E.rumble(.61,149):I[c.rail_count]!==Ca?E.rumble(.47,72):I[c.land_count]!==Ea?E.rumble(.34,54):I[c.serial]!==Ra&&E.rumble(.21,42);let Rt=$.present(I,Q/Kt);le=U.update(p,E,V,gt/vt,Rt),le[40]=C,le[41]=j,le[42]=A.reduced?0:Rt[c.thrust]+Math.max(0,I[c.speed]-18)*.036,le[43]=A.reduced?0:w.peak,W&&(h.backdrop.draw(T,le,550),o.draw(T,le,Ar),T.add(p.figure(Rt))),I.length||(I=p.rider,le=p.camera),S.sample(T,I,P,V,L),W&&x.draw(T,Rt,P,Q-Kt),I[c.y]<-1&&L===2&&I[c.y]>-1.35&&I[c.speed]>4&&!A.reduced&&b.burst(I[c.x],-.96,I[c.z],9958399,3,.56),W&&b.update(Fe,T,Rt,p.outfit[Z.trail],A.reduced),w.update(I,V,x.event?x.state[B.reached]:0,S.venue),W&&(D.draw(I,le,Fe,ve,te.name,T.groups.reduce((ti,ii)=>ti+ii.n,0)),Fe=0);let ar=x.finish();Ze(),ar&&(w.follow(L,!1),X.call(ar.event,ar)),P-Le>11&&(a.save(),Le=P)}W&&(le[35]=P,le[44]=gt,le[45]=vt,le[46]=[0,512,1024,2048,3072][ne],le[47]=[0,.78,.94,1,1.25][ne],ni(le,ie.active?{...A,effects:ie.flags,exposure:ie.exposure}:A,ne,X.isCrew),te.draw(le,T),ie.active&&ie.rendered())},R=()=>{be=!0,cancelAnimationFrame(oe),a.save(),N.abort(),w.close(),te.dispose(),r.replaceChildren()};try{mt(performance.now())}catch(y){throw R(),y}return t.hidden=!0,e.focus({preventScroll:!0}),R}export{Nn as showroom,wc as start};
