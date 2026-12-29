var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115,pivot:116,pivot_side:117,pivot_yaw:118,pivot_wait:119,pivot_cd:120,braking:121,brake_loss:122,pivot_release:123},ge=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],K={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},et=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],B={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},xr=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Zr=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var Se="#19101d",Lt="#120c17",jt="#fff8e9",cn="#e46726",Qr=r=>"#"+r.toString(16).padStart(6,"0"),bi=112;function Nt(){let r=document.createElement("canvas");return r.width=r.height=256,r}function Kr(r,e,i){let t=e[K.person],n=e[K.expression],a=Qr(e[K.skin]),o=Qr(e[K.eyes]),s=[1,3,6,8,10].includes(t),l=t===3||t===10,d=t===2||t===5||t===11,u=d?1.12:t===0?1.04:s?.84:t===4?.89:1.01,g=n===3||n===4,m=[0,2,5].includes(n),f=n===5,p=(t===2||t===5||t===9)&&m,b=t===11||t===5||t===9,h=r.getContext("2d",{willReadFrequently:!0});h.resetTransform(),h.globalAlpha=1,h.fillStyle=a,h.fillRect(0,0,256,256);let y=(x,T=Lt,$=1)=>{h.fillStyle=T,h.globalAlpha=$,h.fill(new Path2D(x)),h.globalAlpha=1};function v(x,T=Se,$=1,I=1){h.lineCap="round",h.strokeStyle=T,h.lineWidth=$,h.globalAlpha=I,h.stroke(new Path2D(x)),h.globalAlpha=1}function M(x,T,$,I=Lt,R=1){h.fillStyle=I,h.globalAlpha=R,h.beginPath(),h.arc(x,T,$,0,Math.PI*2),h.fill(),h.globalAlpha=1}let L=h.createLinearGradient(0,0,0,240);L.addColorStop(0,"#7c1b2cb0"),L.addColorStop(.28,"#7c1b2c00"),L.addColorStop(.57,"#ff512316"),L.addColorStop(.94,"#76102c20"),h.fillStyle=L,h.fillRect(0,0,256,256);for(let x of[-1,1]){h.save(),h.translate(128,100),h.scale(x,1),y("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),y("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),y("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let T=h.createRadialGradient(58,30,0,58,30,36);if(T.addColorStop(0,"#ff442332"),T.addColorStop(1,"#ff591300"),h.fillStyle=T,h.fillRect(20,10,80,54),!s&&t!==7)for(let A=0;A<7;A++){let D=51+A*5,X=23-1.34*A;v(`M${D} ${X+7}l6 -8`,Se,A===0||A===6?.68:1.14,.52)}if(b)for(let A=0;A<19;A++){let D=4+(A*43+(x<0?14:32))%79,X=22+Math.sin(D*.237+A*3.2)*6+A%3*4;M(D,X,A%4===0?1.54:1,"#552017",A%2?.7:.51)}else(t===0&&x>0||t===4&&x<0)&&M(t===0?58:73,19,1.84,"#511610");let $=i===2&&x<0,I=i===1||$||i===3&&t===5,R=d?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(h.save(),h.translate(t===3?49:50,d?1:-1),h.rotate(R+(x<0&&f?-.045:0)),h.scale(t===1?1.08:t===2?1.035:.996,u),I)y("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),v("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",Se,1.5),s||y("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let A="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";y(A,jt),h.save(),h.clip(new Path2D(A));let D=-3-x*(t===1?4:t===11?3:t===7?-2:1.4),X=d?13.1:s?11.7:12.3;M(D,-.06,X,Se),M(D,.5,X-2,o),y(`M${D-9} 2q9 10 18 0q-7 16 -18 0Z`,cn,.49),M(D,-1,6.5,Lt),y("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),M(D-4*x,-4,3.15,"#fff"),M(D+5*x,3.2,1.42,"#fff"),M(D-3,7,1.56,"#ffc275",.9),h.restore(),y("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),y("M-28 5L-31 11L-24 7L-16 6Z"),y("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),v("M-27 7L-21 9 M6 13Q16 11 20 8",Se,1.18),!s&&t!==4&&(y("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),y("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),y("M14 8L25 7L17 5L27 4L21 2Z")),v("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",Se,1.2,.87)}h.restore();let k=t===1?-.03:g?.182:t===0?.195:m&&!d?.13:0,z=x>0&&(f||t===1)||x<0&&t===9?7:0;h.save(),h.translate(14,(t===0?-10:-16)-z+4*k+(I?-3:0)),h.rotate(-k),h.scale(1,s?1.32:1),y(d&&m?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",Se),s&&v("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",Se,1.2),t===4&&x<0&&v("M39 -23L42 -7M45 -24L48 -7",a,3),h.restore(),h.restore()}if(h.save(),h.translate(128,100),y("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),y("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),y("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),y("M0 53L6 51L1 55L-5 52Z","#602021"),v("M2 39L5 43L1 43",jt,1.78,.94),s&&v("M12 40L18 44L16 50M-12 5L-10 18",Se,1.42,.8),(t===10||t===1)&&y(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",Se),t===6||t===10||t===1)for(let x=0;x<102;x++){let T=x*47%168-84,$=(t===6?92:t===1?102:81)-Math.abs(T)*.58+22*Math.sin(92*x)*Math.sin(92*x)+x%4*4;(Math.abs(T)>40||$>96)&&v(`M${T} ${$}l${T>0?-2:2} ${4+x%4}`,t===6?Lt:x%4?"#39233b":Lt,x%3?.91:1.6,x%3?.7:.52)}(t===3||t===10)&&(y("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",Lt),t===10&&y("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),h.translate(0,76),h.rotate(t===1?.066:f?-.165:t===0?-.095:-.044),p?(y("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),y("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),y("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",jt),y("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),v("M-17 18Q-9 14 -3 16","#ffc9a1",2)):m||t===1&&!g?(h.scale(t===1?.82:f?.88:.94,f?.76:t===1?.44:.93),y("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),y("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),y("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",jt),y("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",jt),v("M-49 -14L-56 -8M49 -18L47 -22",Se,1.46),v("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(y("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",s?.45:.83),y("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),v("M-11 10L5 11",Se,1.4,.86)),h.restore()}function Yr(){return Zr.flatMap(r=>[0,1].map(e=>{let i=Nt();return Kr(i,Uint32Array.from(r),e),i}))}function yi(r,e){let i="";return t=>{let n=[t[K.person],t[K.expression],t[K.eyes],t[K.skin]].join("/");if(i!==n){for(let a=0;a<4;a++){let o=e[bi+a];Kr(o,t,a),r.update(bi+a,o)}i=n}}}var H=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],ve=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],dn=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],ke=dn.map(([r,e,i,t],n)=>({file:r,title:e,genre:i,bpm:t,zone:n%7,art:"record-"+n%7+".webp"}));var Xr=(r,e)=>!H.some(i=>Math.abs(r-i.x)<=144&&Math.abs(e-i.z)<=144),Ot=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],kr=-1.05,hn=(1<<Ot.length)-1,Vt=520,Wt=1024,St=64,qt=4096,Ge=(r,e)=>(r[48]&e)!==0;function un(r){let e=r[32],i=r[34],t=r[36];if(Math.hypot(e+288,i-119)<93||Xr(e,i))return!0;let n=Math.min(1.5,Math.atan(r[38]*r[39])+.16);for(let a=-2;a<=2;a++){let o=t+n*a*.5;for(let s of[22,55,104])if(Xr(e+Math.sin(o)*s,i-Math.cos(o)*s))return!0}return!1}function xi(r,e,i,t=!1){let n=e.effects&hn;e.smoothing&&i>1&&(n|=qt),i===1&&(n&=~(Vt|Wt|St)),(t||!un(r))&&(n&=~St),r[48]=n,r[49]=i,r[50]=kr,r[51]=e.exposure/100}function Jr(r){let e=new ArrayBuffer(4194304),i=16,t=n=>(...a)=>{let o=r(n,e,...a);if(o<0)throw Error("Desktop simulation rejected call "+n+" ("+o+")");return o};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(n,a){let o=Math.ceil(i/a)*a;return!n||o+n>e.byteLength?0:(i=o+n,o)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var fn=new URL("./",import.meta.url);function Te(r){return new URL(r,fn).href}async function ki(r,e){let i=await fetch(Te(r),{signal:e});if(!i.ok)throw Error("Could not load "+r+" ("+i.status+")");let t=await i.arrayBuffer();if(new Uint8Array(t,0,Math.min(t.byteLength,1))[0]!==31)return t;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(n).arrayBuffer()}var Tt=class r{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(ge),this.outfit.set(et)}reserve(e){let i=this.e.blood_alloc(e,16)>>>0;if(!i)throw Error("Simulation memory exhausted");return i}get rider(){return new Float32Array(this.e.memory.buffer,this.p,ge.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,et.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,56)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new r(Jr(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await ki("circuit.wasm"));return new r(e.exports)}frame(e,i,t,n,a,o,s,l){this.e.ac_view(this.view,56,e,i,t,n,a,o,s,l);let d=this.camera;return d.fill(0,52),d}figure(e,i=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,ge.length).set(e);let n=this.e.ac_pose(e?this.display:this.p,i,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,n*20)}step(e,i,t=0,n=0,a=0){this.e.ac_step(this.p,this.shapes,this.count,e,i,t,n,a)}};async function ea(r){let e=new AbortController,i=setTimeout(()=>e.abort(),15e3);try{return pn(r,await ki("city/"+r+".bin",e.signal))}finally{clearTimeout(i)}}function pn(r,e){let[i,t,n,a]=new Uint32Array(e,0,4);if(i!==1413695297||t!==1||16+n*80+a*32!==e.byteLength)throw Error("Incompatible city file");return{index:r,pieces:new Float32Array(e,16,n*20),shapes:new Float32Array(e,16+n*80,a*8)}}var zt=(r,e)=>H.findIndex(i=>Math.abs(r-i.x)<=144.001&&Math.abs(e-i.z)<=144.001);function mn(r,e){let i=0,t=1/0;return H.forEach((n,a)=>{let o=(r-n.x)**2+(e-n.z)**2;o<t&&(t=o,i=a)}),i}var je=24,wr=(r,e)=>r*2048+e,Zt=class{constructor(e){this.data=e;let i=e.shapes,t=e.pieces,n=new Map;for(let a=0;a<t.length;a+=20){let o=Math.floor(t[a+3]/je),s=Math.floor(t[a+11]/je),l=wr(o,s),d=n.get(l);d||(d={x:(o+.5)*je,z:(s+.5)*je,r:18,offsets:[]},n.set(l,d));let u=Math.max(Math.hypot(t[a],t[a+2]),Math.hypot(t[a+4],t[a+6]),Math.hypot(t[a+8],t[a+10]));d.r=Math.max(d.r,18+u*.76),d.offsets.push(a)}this.groups=[...n.values()];for(let a=0;a<i.length;a+=8){let[o,s,l,d,u,g,m,f]=i.subarray(a,a+8);if(o>=10){this.spots.push({zone:e.index,id:f,x:s,y:l,z:d,type:o,turn:u});continue}let p=o===3?Math.min(s,u):s-u/2,b=o===3?Math.max(s,u):s+u/2,h=o===3?Math.min(d,m):d-m/2,y=o===3?Math.max(d,m):d+m/2;for(let v=Math.floor((p-10)/je);v<=Math.floor((b+10)/je);v++)for(let M=Math.floor((h-10)/je);M<=Math.floor((y+10)/je);M++){let L=wr(v,M),x=this.cells.get(L);x||(x=[],this.cells.set(L,x)),x.push(a)}}}data;groups=[];cells=new Map;spots=[];draw(e,i,t){let n=this.data.pieces,a=i[32],o=i[34],s=i[36],l=Math.sin(s),d=Math.cos(s),u=Math.min(1.52,Math.atan(i[38]*i[39])+.12),g=Math.sin(u),m=Math.cos(u);for(let f of this.groups){let p=f.x-a,b=f.z-o,h=Math.hypot(p,b),y=p*l-b*d,v=p*d+b*l;if(!(h-f.r>t||h-f.r>26&&y*g-Math.abs(v)*m<-f.r))if(h<63+f.r)for(let M of f.offsets)e.groups[n[M+19]].append(n,M);else{let M=h*.0095;for(let L of f.offsets){let x=Math.abs(n[L])+Math.abs(n[L+1])+Math.abs(n[L+2]),T=Math.abs(n[L+4])+Math.abs(n[L+5])+Math.abs(n[L+6]),$=Math.abs(n[L+8])+Math.abs(n[L+9])+Math.abs(n[L+10]);x+T+$<3.2*M||Math.max(x,T,$)<M||e.groups[n[L+19]].append(n,L)}}}}},wi=class{constructor(e=ea,i=()=>performance.now()){this.request=e;this.now=i}request;now;zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};failures=new Map;reconnect(){this.failures.clear()}retrying(e){return this.failures.has(e)}async load(e){if(e<0||e>=H.length)throw Error("Unknown district");let i=this.zones.get(e);if(i)return i;let t=this.pending.get(e);if(t)return t;let n=this.request(e).then(a=>{let o=new Zt(a);return this.failures.delete(e),this.zones.set(e,o),this.key=1/0,this.onload(o),o}).catch(a=>{let o=(this.failures.get(e)?.count??0)+1;throw this.failures.set(e,{count:o,next:this.now()+Math.min(2e4,1e3*2**(o-1))}),a}).finally(()=>this.pending.delete(e));return this.pending.set(e,n),n}stream(e,i,t=0,n=0){let a=mn(e,i);if(this.lastZone=a,this.zones.size===H.length)return a;let o=Math.min(68,t*2),s=e+Math.sin(n)*o,l=i-Math.cos(n)*o,d=(u,g)=>Math.max(0,Math.abs(u)-144)**2+Math.max(0,Math.abs(g)-144)**2<188**2;return H.forEach((u,g)=>{if(this.zones.has(g)||this.pending.has(g)||!d(e-u.x,i-u.z)&&!d(s-u.x,l-u.z))return;let m=this.failures.get(g);(!m||this.now()>=m.next)&&this.load(g).catch(()=>{})}),a}collisions(e,i,t){let n=wr(Math.floor(i/je),Math.floor(t/je));if(n!==this.key){this.key=n;let a=e.world,o=0;this.active=[];for(let s of this.zones.values()){this.active.push(...s.spots);let l=s.cells.get(n);if(l)for(let d of l)a.set(s.data.shapes.subarray(d,d+8),o*8),o++}this.size=o}e.count=this.size}draw(e,i,t){for(let n of this.zones.values())n.draw(e,i,t);e.part(0,0,kr-.5,-288,1800,1,1800,1285592,8)}};var Mr=4096,Mi=class{constructor(e){this.k=e;this.pieces=e.reserve(Mr*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let i=e.e.ac_harbor(this.pieces,Mr);if(!i)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new Zt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,i*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,i,t,n,a){let o=this.k,s=o.rider;e.collisions(o,s[c.x],s[c.z]);for(let l of e.zones.values()){let d=l.data.index,u=H[d];if(Math.abs(u.x-s[c.x])>144+a*.7||Math.abs(u.z-s[c.z])>144+a*.7)continue;let g=o.e.ac_live(o.p,d,t,n[d]||0,this.pieces,Mr,this.bodies,120,this.info,2);if(!g)continue;let m=o.e.memory.buffer,f=new Uint32Array(m,this.info,2)[1];i.add(new Float32Array(m,this.pieces,g*20)),o.world.set(new Float32Array(m,this.bodies,f*8),o.count*8),o.count+=f}}},Li=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,i,t,n,a=14,o=1){for(let s=0;s<a;s++){let l=Math.random()*Math.PI*2,d=Math.random()*3.1*o,u=.19+Math.random()*.54;this.particles.push({x:e,y:i,z:t,vx:d*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:d*Math.sin(l),t:u,duration:u,hue:s%4?n:16776130,mesh:s%3?21:0,width:.06+Math.random()*.17})}}update(e,i,t,n,a){let o=t[c.x],s=t[c.y],l=t[c.z],d=t[c.mode],u=t[c.yaw],g=t[c.speed]>8,m=d===2||d===5||d===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,s,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,s+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,s+.75,l,n,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,g&&this.wheel>.018&&d!==1){this.wheel=0;for(let f of[-1,1]){let p=o+f*Math.cos(u)*.18,b=l+f*Math.sin(u)*.18;if(m)for(let y=0;y<4;y++){let v=.18+Math.random()*.15;this.particles.push({x:p,y:s+.06,z:b,vx:-Math.sin(u)*3.5+f*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(u)*3.5+f*Math.random()*2.7,t:v,duration:v,hue:y%2?n:16772408,mesh:0,width:.044})}let h=m?.32:.16;this.particles.push({x:p,y:s+.064,z:b,vx:0,vy:.19,vz:0,t:h,duration:h,hue:n,mesh:1,width:m?.081:.034})}}for(let f=this.particles.length-1;f>=0;f--){let p=this.particles[f];if(p.t-=e,p.t<=0||f>240||a){this.particles.splice(f,1);continue}let b=p.width*p.t/p.duration;p.x+=p.vx*e,p.y+=p.vy*e,p.z+=p.vz*e,p.mesh!==1&&(p.vy-=e*9.8),i.part(p.mesh,p.x,p.y,p.z,b,b,p.mesh===21?b:p.mesh===1?.8:b*8,p.hue,12,-u,0,p.t*5)}}};async function Si(){return gn(await ki("prismkit.bin"))}function gn(r){let e=new DataView(r),i=new Uint8Array(r),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(i.length<8||e.getUint32(0,!0)!==843793217)throw t();let n=e.getUint32(4,!0);if(n===0||n>192)throw t();let a=[],o=8;for(let s=0;s<n;s++){if(o+80>i.length)throw t();let l=e.getUint32(o,!0),d=e.getUint32(o+4,!0),u=e.getUint32(o+8,!0),g=e.getFloat32(o+12,!0),m=d+u;if(l>65535||l===0||!d||d%3||u%3||u>d||!(g>=0&&g<1e4)||o+80+l*16+2*m>i.length)throw t();let f=new Float32Array(l*8),p=new Uint16Array(m),b=o+16;o+=80;for(let v=0;v<8;v++){let M=e.getFloat32(b+v*8,!0),L=e.getFloat32(b+v*8+4,!0);if(!Number.isFinite(M)||!(L>=0&&L<1e4))throw t();for(let x=0;x<l;x++)f[x*8+v]=M+(i[o+x]+256*i[o+x+l])*L;o+=2*l}let h=0;for(let v=0;v<m;v++){if(h=h+i[o+v]+256*i[o+v+m]&65535,h>=l)throw t();p[v]=h}o+=2*m;let y=0;for(let v=0;v<f.length;v+=8)y=Math.max(y,f[v]**2+f[v+1]**2+f[v+2]**2);a.push({vertices:f,indices:p,count:d,low:u,error:g,radius:Math.sqrt(y)+.002})}if(o!==i.length)throw t();return a}function Ti(r,e,i){if(!r.low||!e.n)return!1;let t=i[49]===4?.48:i[49]===3?.94:i[49]===2?1.29:1.85,n=r.error*i[45]/(2*i[39]*t),a=e.data;for(let o=0;o<e.n*20;o+=20){let s=a[o+3]-i[32],l=a[o+7]-i[33],d=a[o+11]-i[34],u=a[o]*a[o]+a[o+1]*a[o+1]+a[o+2]*a[o+2],g=a[o+4]*a[o+4]+a[o+5]*a[o+5]+a[o+6]*a[o+6],m=a[o+8]*a[o+8]+a[o+9]*a[o+9]+a[o+10]*a[o+10],f=s*s+l*l+d*d;if(f<9||Math.max(u,g,m)*n*n>f)return!1}return!0}var Lr=class{data=new Float32Array(640);n=0;room(e){let i=(this.n+e)*20;if(i>this.data.length){let t=new Float32Array(Math.max(i,this.data.length*2));t.set(this.data),this.data=t}}append(e,i){this.room(1);let t=this.n++*20,n=i+20;for(;i<n;)this.data[t++]=e[i++]}},At=class{groups=Array.from({length:192},()=>new Lr);cull(e,i,t){let n=1/e[39],a=n/e[38],o=Math.sqrt(1+a*a),s=Math.sqrt(1+n*n),l=Math.hypot(e[16],e[20],e[24]),d=e[46]>1,u=t*e[39]/e[45];for(let g=0;g<i.length;g++){let m=this.groups[g],f=m.data,p=i[g].radius,b=0;for(let h=0;h<m.n*20;h+=20){let y=f[h+3],v=f[h+7],M=f[h+11],L=e[3]*y+e[7]*v+e[11]*M+e[15],x=p*Math.sqrt(Math.max(f[h]**2+f[h+1]**2+f[h+2]**2,f[h+4]**2+f[h+5]**2+f[h+6]**2,f[h+8]**2+f[h+9]**2+f[h+10]**2));if(!(L>21&&x<u*L||!(L+x>.098&&Math.abs(e[0]*y+e[4]*v+e[8]*M+e[12])<=L+x*o&&Math.abs(e[1]*y+e[5]*v+e[9]*M+e[13])<=L+x*s)&&(!d||x*l*e[46]<1||Math.abs(e[16]*y+e[20]*v+e[24]*M+e[28])>1+x*l||Math.abs(e[17]*y+e[21]*v+e[25]*M+e[29])>1+x*l))){if(b!==h)for(let $=0;$<20;$++)f[b+$]=f[h+$];b+=20}}m.n=b/20}}clear(){for(let e of this.groups)e.n=0}add(e){for(let i=0;i<e.length;i+=20)this.groups[e[i+19]].append(e,i)}part(e,i,t,n,a,o,s,l,d=0,u=0,g=0,m=0,f=0){let p=this.groups[e];p.room(1);let b=p.data,h=Math.sin(u),y=Math.cos(u),v=Math.cos(g),M=Math.sin(g),L=Math.cos(m),x=Math.sin(m),T=p.n++*20;b[T++]=(y*L+h*M*x)*a,b[T++]=v*x*a,b[T++]=(y*M*x-h*L)*a,b[T++]=i,b[T++]=(h*M*L-y*x)*o,b[T++]=v*L*o,b[T++]=(h*x+y*M*L)*o,b[T++]=t,b[T++]=h*v*s,b[T++]=-M*s,b[T++]=y*v*s,b[T++]=n,b[T++]=(l>>16&255)/255,b[T++]=(l>>8&255)/255,b[T++]=(l&255)/255,b[T++]=d,b[T++]=1,b[T++]=1,b[T++]=f,b[T++]=e}};var ta=`diagnostic(off, derivative_uniformity);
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

`;var Sr=80;async function zi(r,e,i,t=!1){if(!navigator.gpu)return;let n=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!n||!t&&n.info?.isFallbackAdapter)return;let a=await n.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();a.pushErrorScope("validation");let s=a.createBuffer({label:"Camera",size:224,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createShaderModule({label:"City ink",code:ta}),d=a.createShaderModule({label:"Halftone edges",code:ia}),u=a.createShaderModule({label:"Paper mipmaps",code:ra}),g=(E,O)=>{let V=a.createBuffer({size:Math.ceil(E.byteLength/4)*4,usage:O,mappedAtCreation:!0});return new Uint8Array(V.getMappedRange()).set(new Uint8Array(E.buffer,E.byteOffset,E.byteLength)),V.unmap(),V},m=e.map(E=>({vertex:g(E.vertices,GPUBufferUsage.VERTEX),indices:g(E.indices,GPUBufferUsage.INDEX),count:E.count,low:E.low,offset:0,small:!1})),f=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(E,O)=>({shaderLocation:3+O,offset:O*16,format:"float32x4"}))}],p={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},b=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),h=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),y=E=>a.createRenderPipelineAsync({label:E,layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:E,targets:[{format:"rgba8unorm"}]}}),v=await Promise.all([a.createRenderPipelineAsync({label:"Sun",layout:a.createPipelineLayout({bindGroupLayouts:[b]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:f},depthStencil:{...p,depthBias:2,depthBiasSlopeScale:1.1}}),a.createRenderPipelineAsync({label:"Ink",layout:a.createPipelineLayout({bindGroupLayouts:[b,h]}),vertex:{module:l,entryPoint:"meshVertex",buffers:f},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:p}),a.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"printColor",targets:[{format:o}]}}),a.createComputePipelineAsync({layout:"auto",compute:{module:u,entryPoint:"reduce"}}),a.createRenderPipelineAsync({label:"Planar reflection",layout:a.createPipelineLayout({bindGroupLayouts:[b,h]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:f},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:p}),y("ambientColor"),y("glowColor"),y("blurX"),y("blurY"),a.createRenderPipelineAsync({label:"Subpixel coverage",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"edgeColor",targets:[{format:o}]}})]).catch(async E=>{let V=(await Promise.all([l,d,u].map(w=>w.getCompilationInfo()))).flatMap(w=>w.messages.map(P=>P.lineNum+":"+P.linePos+" "+P.message));throw a.destroy(),Error(V.join(`
`)||E.message)}),[M,L,x,T,$,I,R,k,z,A]=v,D=(E,...O)=>a.createBindGroup({layout:E,entries:O.map((V,w)=>({binding:w,resource:V}))}),X=D(b,{buffer:s}),oe=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,te=a.createTexture({label:"Paper",size:[256,256,i.length],mipLevelCount:9,format:"rgba8unorm",usage:oe|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),Me=te.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),ue=a.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),C=a.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),S=(E,O)=>{let V=O.getContext("2d").getImageData(0,0,256,256).data;a.queue.writeTexture({texture:te,origin:[0,0,E]},V,{bytesPerRow:1024},[256,256,1])},_=(E,O)=>{let V=a.createCommandEncoder(),w=V.beginComputePass();w.setPipeline(T);let P=(q,ie)=>te.createView({dimension:"2d-array",baseMipLevel:q,mipLevelCount:1,baseArrayLayer:E,arrayLayerCount:O,usage:ie});for(let q=1;q<=8;q++){w.setBindGroup(0,D(T.getBindGroupLayout(0),P(q-1,GPUTextureUsage.TEXTURE_BINDING),P(q,GPUTextureUsage.STORAGE_BINDING)));let ie=Math.ceil((256>>q)/8);w.dispatchWorkgroups(ie,ie,O)}w.end(),a.queue.submit([V.finish()])};i.forEach((E,O)=>S(O,E)),_(0,i.length);let N=await a.popErrorScope();if(N)throw a.destroy(),Error(N.message);let U=r.getContext("webgpu");if(!U){a.destroy();return}U.configure({device:a,format:o,alphaMode:"opaque"});let Z=!1;a.lost.then(E=>{!Z&&E.reason!=="destroyed"&&r.dispatchEvent(new Event("graphics-lost"))});let Q=(E,O,V)=>a.createTexture({size:[E,O],format:V,usage:oe}),W=(E,O,V,w=!1)=>{let P=Math.ceil(E/V),q=Math.ceil(O/V),ie=Q(P,q,"rgba8unorm"),fe=w?Q(P,q,"depth24plus"):void 0;return{color:ie,z:fe,view:ie.createView(),depth:fe?.createView()}},ne,re,me,Ee,Re,de,Pe,Ue,Ce,Xe,$t=W(1,1,1),$e=a.createSampler({minFilter:"linear",magFilter:"linear"}),xt,mi,gi,It,vi,se,ee,xe,Ve=new Float32Array(0),Bt=0,Ht=(...E)=>E.forEach(O=>{O?.color?.destroy(),O?.z?.destroy()});function Le(E,O){return a.createBindGroup({layout:E.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},...O.map(([V,w])=>({binding:V,resource:w}))]})}function Je(E,O,V,w){ne?.width===V&&de?.color?.width===E&&de?.color?.height===O&&Bt===w||(Bt=w,ne?.destroy(),ne=Q(V,V,"depth24plus"),re=ne.createView(),Ht(de,Pe,Ue,Ce,Xe),de=W(E,O,1,!0),Pe=W(E,O,2,!0),Ue=W(E,O,2),Ce=W(E,O,w),Xe=W(E,O,w),xt=D(h,Me,ue,re,C,Pe.view,$e),mi=D(h,Me,ue,re,C,$t.view,$e),gi=Le(I,[[2,de.depth],[6,re],[7,C]]),vi=Le(R,[[1,de.view]]),se=Le(k,[[5,$e],[8,Ce.view]]),ee=Le(z,[[5,$e],[8,Xe.view]]),It=Le(x,[[1,de.view],[2,de.depth],[3,Ue.view],[4,Ce.view],[5,$e]]))}function st(E,O){let V=0;for(let w=0;w<m.length;w++)m[w].offset=V*Sr,V+=E.groups[w].n;Ve.length<V*20&&(Ve=new Float32Array(Math.max(V*30,32768)),xe?.destroy(),xe=a.createBuffer({size:Ve.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let w=0;w<m.length;w++){let P=E.groups[w];m[w].small=Ti(e[w],P,O),P.n&&Ve.set(P.data.subarray(0,P.n*20),m[w].offset/4)}a.queue.writeBuffer(xe,0,Ve.buffer,0,V*Sr)}function We(E,O,V){E.setPipeline(V),E.setBindGroup(0,X),V!==M&&E.setBindGroup(1,V===$?mi:xt);for(let w=0;w<m.length;w++){let P=O.groups[w].n;if(P){let q=m[w];E.setVertexBuffer(0,q.vertex),E.setVertexBuffer(1,xe,q.offset,P*Sr);let ie=q.low>0&&(V!==L||q.small);E.setIndexBuffer(q.indices,"uint16"),E.drawIndexed(ie?q.low:q.count,P,ie?q.count:0)}}E.end()}let ot=E=>({view:E,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),kt=E=>({view:E,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:n.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(n.info?.description||""),update(E,O){S(E,O),_(E,1)},draw(E,O){Je(r.width,r.height,Math.max(1,E[46]),E[49]===4?3:4),a.queue.writeBuffer(s,0,E.buffer,E.byteOffset,E.byteLength),st(O,E);let V=a.createCommandEncoder(),w=(q,ie,fe)=>{let le=V.beginRenderPass({colorAttachments:[kt(q)]});le.setPipeline(ie),le.setBindGroup(0,fe),le.draw(3),le.end()};E[46]>1&&We(V.beginRenderPass({colorAttachments:[],depthStencilAttachment:ot(re)}),O,M),Ge(E,St)&&We(V.beginRenderPass({colorAttachments:[kt(Pe.view)],depthStencilAttachment:ot(Pe.depth)}),O,$),We(V.beginRenderPass({colorAttachments:[kt(de.view)],depthStencilAttachment:ot(de.depth)}),O,L),Ge(E,Vt)&&w(Ue.view,I,gi),Ge(E,Wt)&&(w(Ce.view,R,vi),w(Xe.view,k,se),w(Ce.view,z,ee));let P=U.getCurrentTexture().createView();Ge(E,qt)?((!me||me.width!==r.width||me.height!==r.height)&&(me?.destroy(),me=Q(r.width,r.height,o),Ee=me.createView(),Re=Le(A,[[5,$e],[8,Ee]])),w(Ee,x,It),w(P,A,Re)):w(P,x,It),a.queue.submit([V.finish()])},dispose(){Z=!0,U.unconfigure(),me?.destroy();for(let E of m)E.vertex.destroy(),E.indices.destroy();xe?.destroy(),s.destroy(),Ht(de,Pe,Ue,Ce,Xe,$t),ne?.destroy(),te.destroy(),a.destroy()}}}var Ai=`#version 300 es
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
`;var Tr=`#version 300 es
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
`;var dt=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var ht=`#version 300 es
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
`;function qe(r,e,i){let t=r.createProgram();for(let[n,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let o=r.createShader(n);if(r.shaderSource(o,a),r.compileShader(o),!r.getShaderParameter(o,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(o)||"Shader rejected");r.attachShader(t,o),r.deleteShader(o)}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Shader link failed");return r.uniformBlockBinding(t,r.getUniformBlockIndex(t,"Camera"),0),t}function Ei(r,e,i){let t=r.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let n=qe(t,Ai,Tr),a=qe(t,Ai.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=qe(t,dt,ht),s=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,s),t.bufferData(t.UNIFORM_BUFFER,224,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,s);let l=e.map(({vertices:S,indices:_})=>{let N=t.createVertexArray();t.bindVertexArray(N);let U=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,U),t.bufferData(t.ARRAY_BUFFER,S,t.STATIC_DRAW);let Z=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Z),t.bufferData(t.ELEMENT_ARRAY_BUFFER,_,t.STATIC_DRAW);for(let W=0;W<3;W++)t.enableVertexAttribArray(W),t.vertexAttribPointer(W,W===2?2:3,t.FLOAT,!1,32,W*12);let Q=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,Q);for(let W=0;W<5;W++)t.enableVertexAttribArray(3+W),t.vertexAttribPointer(3+W,4,t.FLOAT,!1,80,W*16),t.vertexAttribDivisor(W+3,1);return{vao:N,v:U,e:Z,instances:Q,capacity:0,small:!1}});t.bindVertexArray(null);let d=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,i.length);let u=(S,_)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,_,256,256,1,t.RGBA,t.UNSIGNED_BYTE,S)};i.forEach(u),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let g=t.getExtension("EXT_texture_filter_anisotropic");g&&t.texParameterf(t.TEXTURE_2D_ARRAY,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let m=(S,_)=>S.replace("#version 300 es",`#version 300 es
#define `+_),f=qe(t,m(Ai,"REFLECT"),m(Tr,"REFLECT")),p=qe(t,dt,m(ht,"AIR")),b=qe(t,dt,m(ht,"GLOW")),h=qe(t,dt,m(ht,"CROSS")),y=qe(t,dt,m(ht,"DOWN")),v=qe(t,dt,m(ht,"EDGES")),M=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let S of[n,f,o,p,b,h,y,v])t.useProgram(S),M.forEach((_,N)=>{let U=t.getUniformLocation(S,_);U!==null&&t.uniform1i(U,N)});function L(S,_){return{fbo:t.createFramebuffer(),width:0,height:0,z:S?t.createTexture():null,color:_?t.createTexture():null}}let x=L(!0,!1),T=L(!0,!0),$=L(!0,!0),I=L(!1,!0),R=L(!1,!0),k=L(!1,!0),z=L(!1,!0),A=L(!1,!0),D=[x,T,$,I,R,k,z,A],X=(S,_)=>{t.activeTexture(t.TEXTURE0+S),t.bindTexture(t.TEXTURE_2D,_)},oe=(S,_,N)=>{if(!(S.width===_&&S.height===N)){S.width=_,S.height=N,t.bindFramebuffer(t.FRAMEBUFFER,S.fbo);for(let U of[S.color,S.z]){if(!U)continue;let Z=U===S.z;X(9,U),t.texImage2D(t.TEXTURE_2D,0,Z?t.DEPTH_COMPONENT24:t.RGBA8,_,N,0,Z?t.DEPTH_COMPONENT:t.RGBA,Z?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let Q=S===x||!Z&&S!==T?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,Q),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,Q),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,Z?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,U,0)}if(S===x&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");X(9,null)}};oe(A,1,1);let te=S=>{t.bindFramebuffer(t.FRAMEBUFFER,S.fbo),t.viewport(0,0,S.width,S.height)},Me=(S,_=!1)=>{for(let N=0;N<l.length;N++){let U=S.groups[N].n;if(!U)continue;t.bindVertexArray(l[N].vao);let Z=e[N],Q=Z.low>0&&(_||l[N].small);t.drawElementsInstanced(t.TRIANGLES,Q?Z.low:Z.count,t.UNSIGNED_SHORT,Q?Z.count*2:0,U)}},ue=(S,_)=>{te(S),t.useProgram(_),t.drawArrays(t.TRIANGLES,0,3)},C=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!C&&/swiftshader|llvmpipe|software/i.test(t.getParameter(C.UNMASKED_RENDERER_WEBGL)),update(S,_){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),u(_,S),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(S,_){let N=r.width,U=r.height,Z=Math.max(S[46],1),Q=Ge(S,Wt),W=Ge(S,Vt),ne=Ge(S,St),re=Ge(S,qt);re&&oe(z,N,U);let me=S[49]===4?3:4;oe(x,Z,Z),oe(T,N,U),ne&&oe($,Math.ceil(N/2),Math.ceil(U/2)),W&&oe(I,Math.ceil(N/2),Math.ceil(U/2)),Q&&(oe(R,Math.ceil(N/me),Math.ceil(U/me)),oe(k,R.width,R.height)),t.bindBuffer(t.UNIFORM_BUFFER,s),t.bufferSubData(t.UNIFORM_BUFFER,0,S);for(let Ee=0;Ee<l.length;Ee++){let Re=l[Ee],de=_.groups[Ee];de.n&&(Re.small=Ti(e[Ee],de,S),t.bindBuffer(t.ARRAY_BUFFER,Re.instances),de.data.length>Re.capacity&&(Re.capacity=de.data.length,t.bufferData(t.ARRAY_BUFFER,Re.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,de.data,0,de.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),Z>1&&(te(x),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(a),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),Me(_,!0),t.disable(t.POLYGON_OFFSET_FILL)),X(1,x.z),X(4,A.color),ne&&(te($),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(f),Me(_,!0),X(4,$.color)),te(T),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(n),Me(_),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),X(2,T.color),X(3,T.z),W&&ue(I,p),Q&&(ue(R,b),X(6,R.color),ue(k,h),X(6,k.color),ue(R,y)),X(5,W?I.color:A.color),X(7,Q?R.color:A.color),re&&(ue(z,o),X(6,z.color)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,N,U),t.useProgram(re?v:o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let S of[n,a,f,o,p,b,h,y,v])t.deleteProgram(S);t.deleteBuffer(s),l.forEach(S=>{t.deleteBuffer(S.instances),t.deleteBuffer(S.v),t.deleteBuffer(S.e),t.deleteVertexArray(S.vao)}),t.deleteTexture(d);for(let S of D)t.deleteTexture(S.color),t.deleteTexture(S.z),t.deleteFramebuffer(S.fbo)}}}function aa(){let r=[];function e(){let k=Nt();return r.push(k),k.getContext("2d")}let i=e();i.fillStyle="#17121e",i.fillRect(0,66,256,41),i.fillRect(0,220,256,6),i.fillStyle="#fff4dd",i.fillRect(0,70,256,22),i.fillRect(0,212,256,6),i.fillStyle="#ff6127",i.fillRect(0,33,256,30);let t=(k,z,A="#180f22")=>{k.fillStyle=A,k.fill(new Path2D(z))},n="#120d20df",a="#12092c66",o="#e0ccff33";t(i,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",a);let s=e(),l=e(),d=e(),u=e();for(let k of[s,l]){for(let z of[63,192])k.fillStyle=a,k.fillRect(z,0,2,256),k.fillStyle=o,k.fillRect(z+3,0,1,256),k.strokeStyle=n,k.lineWidth=.78,k.setLineDash([3,2]),k.beginPath(),k.moveTo(z+5,0),k.lineTo(z+5,256),k.stroke();t(k,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",n),t(k,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",a),t(k,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(s,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",n),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",n);for(let k of[s,l,u])for(let z=0;z<49;z++){let A=43*z%256,D=(12*z*z+29*z)%251;k.fillStyle=a,k.fillRect(A,D,.65,3+z%6)}for(let k of[u,d]){k.fillStyle=a,k.fillRect(0,227,256,3),k.fillRect(0,183,256,1);for(let z=0;z<62;z++)k.fillStyle=n,k.fillRect(z*4,218,2.6,1.72)}for(let k of[-1,1]){d.save(),d.translate(k<0?256:0,0),d.scale(k,1),t(d,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",a),d.fillStyle=n;for(let z=0;z<5;z++)d.fillRect(94+4*z,103+2*z,2,6),d.fillRect(3+5*z,176+2*z,1.8,3);d.restore()}let g=e(),m=e();for(let k=0;k<42;k++){let z=6.12*k;g.fillStyle="#4935509e",g.fillRect(z,0,2,256),g.fillStyle="#10091bd0",g.fillRect(z+2.7,0,2,256)}g.fillStyle=n,g.fillRect(0,146,256,9),g.fillRect(0,215,256,4),t(m,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(m,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(m,"M124 146L121 0H132L133 154L149 256H111Z",n);let f=e(),p=e(),b=e();for(let k of[f,p]){k.strokeStyle=n,k.lineWidth=1.4,k.setLineDash([7,2]);for(let z of[142,147,224,232,237])k.beginPath(),k.moveTo(0,z),k.lineTo(256,z),k.stroke();k.fillStyle=a,k.fillRect(0,220,256,3);for(let z=0;z<6;z++)k.fillRect(43*z,0,1.42,141)}for(let k=0;k<3;k++)b.fillStyle=k===0?a:o,b.fillRect(0,16+k*33,256,5);b.fillStyle=n,b.fillRect(0,8,256,6);let h=(k,z,A,D)=>{k.fillStyle=D,k.fillRect(0,z,256,A)},y="#fff5dd",v="#1d172a",M="#fa3718";for(let k=0;k<12;k++){let z=e();if(k===0){z.drawImage(i.canvas,0,0);continue}if(k===1){for(let A=0;A<256;A+=5)for(let D=0;D<256;D+=4)z.fillStyle=a,z.fillRect(D+A%2,A,1.2,2);h(z,199,14,v),h(z,219,12,y),h(z,232,8,v)}else if(k===2)t(z,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",y),h(z,193,6,v);else if(k===3||k===4){let A=k===3?M:v;t(z,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",A),t(z,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",y),h(z,219,21,A),h(z,212,6,y)}else k===5||k===7?(h(z,196,8,v),t(z,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",k===7?v:"#215532")):k===6||k===9?(h(z,166,24,y),h(z,151,8,y),t(z,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",k===9?"#ff385c":y)):k===10?(h(z,205,23,v),h(z,107,7,M),t(z,"M40 216L76 22H136L188 222L132 141L117 50Z",v)):(h(z,56,31,v),h(z,221,27,v),h(z,81,7,"#2be2ff"),h(z,95,3,v));t(z,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",a)}let L=e();L.fillStyle=v,L.textAlign="center",L.font='italic 800 222px "Barlow Condensed"',L.fillText("08",120,207,235),h(L,225,9,v);let x=e(),T=e(),$=e(),I=e(),R=e();for(let k of[x,T,$,R])for(let z=0;z<256;z+=4)k.fillStyle=a,k.fillRect(z,0,1.21,256);h(x,33,31,y),h(x,86,23,y),h(x,192,9,y),h(T,36,7,v);for(let k=0;k<9;k++)t(T,`M${k*33+4} 68l7 0 -9 98 -8 0Z`,v);return h($,39,22,M),h($,65,9,y),h(R,215,11,y),h(R,237,9,v),t(I,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",n),r}var Oe="#fff5d4",be="#101027",Pi=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],Ln=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],Sn=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Tn=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],zn=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ze(r,e,...i){r.fillStyle=e,r.beginPath(),r.moveTo(i[0],i[1]);for(let t=2;t<i.length;t+=2)r.lineTo(i[t],i[t+1]);r.closePath(),r.fill()}function Ne(r,e,i,t,n,a,o,s=0,l='800 italic 88px "Barlow Condensed"'){r.save(),r.textAlign="center",r.textBaseline="middle",r.font=l,r.translate(i,t),r.scale(n/Math.max(r.measureText(e).width,1),a/67),s&&(r.lineJoin="round",r.lineWidth=s,r.strokeStyle=be,r.strokeText(e,0,0)),r.fillStyle=o,r.fillText(e,0,0),r.restore()}function tt(r,e,i,t,n){r.fillStyle=n,r.beginPath(),r.arc(e,i,t,0,Math.PI*2),r.fill()}function Ri(r,e,i,t,n,a){Ze(r,a,e,i-n,e+.16*t,i-.18*n,e+t,i,e+.16*t,i+.18*n,e,i+n,e-.16*t,i+.18*n,e-t,i,e-.16*t,i-.18*n)}function An(r,e,i,t,n,a){r.save(),r.translate(e,i),r.scale(t/100,t/100),r.rotate(-.19);for(let[o,s]of[[be,6],[n,0]]){let l=39+s;Ze(r,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])tt(r,o*16,-1,12,be),tt(r,o*16+2,0,7,Oe),tt(r,o*16+5,-2,5,be),Ze(r,a,o*45,-5,o*53,14,o*62,9,o*48,-15);Ze(r,Oe,-17,14,0,21,22,12,9,28,-9,26),r.restore()}function zr(r,e,i,t=330){r.fillStyle=i;for(let n=0;n<t;n++){let a=e()*256,o=e()*256;r.fillRect(a,o,e()*3+.31,e()*1.6+.3)}}function En(r,e,i){let[t,n,a]=Pi[e];for(let o=0;o<31;o++){let s=17+i()*219,l=89+i()*78,d=6+i()*15;tt(r,s,l,d,o%2?a:t),tt(r,s,l,d*.82,be),o%3===0&&(r.fillRect(s,l,i()*2+1,49),tt(r,s+1,l+49,1.8,be))}for(let o=0;o<20;o++){let s=i()*220+15,l=i()*170+43;tt(r,s,l,i()*5,o%2?t:a)}Ze(r,a,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ze(r,be,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),r.save(),r.translate(128,132),r.rotate(-.12),r.transform(1,-.04,-.13,1,0,0);for(let[o,s,l]of[[10,t,18],[4,be,12],[0,Oe,3]])Ne(r,Ln[e],o*.34,o,205,93,s,l);r.restore(),Ze(r,n,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),Ri(r,38,55,17,32,n),Ri(r,228,161,19,43,Oe),r.globalCompositeOperation="source-atop",zr(r,i,"#14205e55"),r.globalCompositeOperation="source-over"}function Rn(r,e){let[i,t]=Pi[e];r.fillStyle=be,r.fillRect(0,0,256,256),r.fillStyle=Oe,r.fillRect(3,8,250,240),r.fillStyle=be,r.fillRect(5,14,246,228),r.fillStyle=t,r.fillRect(12,29,52,197),Ne(r,String(e+1).padStart(2,"0"),38,128,39,133,be),Ne(r,H[e].name.toUpperCase(),157,98,161,97,Oe),Ne(r,H[e].local.toUpperCase(),157,181,157,46,i)}function Pn(r,e){let i=e%2?Oe:"#ffdb17";r.strokeStyle=i,r.lineWidth=5,r.beginPath(),r.arc(128,128,120,0,2*Math.PI),r.stroke(),r.beginPath(),r.arc(128,128,100,.21,2.64),r.stroke(),r.save(),r.translate(128,128),r.rotate(-.145),Ne(r,H[e].short,0,-10,152,103,i),Ne(r,"PRISM   /   BAY",0,52,128,18,i),r.restore(),Ri(r,52,57,16,27,i),Ri(r,211,162,21,29,i)}function Cn(r,e,i){let[t,n,a]=Pi[e];r.fillStyle=n,r.fillRect(0,0,256,256),r.fillStyle=be,r.fillRect(6,5,244,246),r.fillStyle=t,r.fillRect(12,10,232,231),Ze(r,a,12,11,166,11,29,235,12,228),Ze(r,n,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let s=0;s<17;s++)tt(r,21+o*9,27+s*9,(10-o)*.36,be);An(r,135,95,133,Oe,a),Ne(r,Tn[e],125,165,210,44,Oe,8),Ne(r,"PRISM FM  \u2022  88.5",130,208,178,22,be,0,"88px Anton"),zr(r,i,"#fffed766",470)}function _n(r,e,i){let[t,n,a]=Pi[e];r.fillStyle=be,r.fillRect(0,0,256,256);for(let o=0;o<3;o++)r.fillStyle=o===1?a:n,r.fillRect(0,o*68,256,56),Ne(r,Sn[e],128,o*68+25,224,46,o===1?Oe:be);Ne(r,zn[e],123,225,207,33,t),zr(r,i,"#56389955")}function na(){let r=267,e=()=>((r=Math.imul(r,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(i,t)=>{let n=document.createElement("canvas");n.width=n.height=256;let a=n.getContext("2d");return[En,Rn,Pn,Cn,_n][Math.floor(t/7)](a,t%7,e),n})}var oa=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Fn=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Dn=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function sa(r){let e=new Image;return e.src=Te("../art/"+r+".webp"),await e.decode(),e}function $n(r,e){let i=oa[(e+3)%8];r.fillStyle="#23223d",r.fillRect(0,0,256,256),r.lineWidth=3,r.strokeStyle=i,r.setLineDash([11,6]),r.strokeRect(10,10,236,236),r.setLineDash([]),r.fillStyle=i,r.textAlign="center",r.textBaseline="middle",r.font='italic 800 64px "Barlow Condensed"',r.fillText("REMIX",128,117,203),r.font="700 21px Barlow",r.fillStyle="#ffffff",r.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function Ci(){let r=new Image;r.src=Te("finish.png");let[e,i]=await Promise.all([sa("ac"),Promise.all(Array.from({length:8},(n,a)=>sa("record-"+a))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),r.decode()]),t=Array.from({length:69},(n,a)=>{let o=document.createElement("canvas");o.width=o.height=256;let s=o.getContext("2d"),l=oa[a%8],d="#14132d",u=[0,3,6].includes(a%8)?d:"#fff7dd";if(s.fillStyle=l,s.fillRect(0,0,256,256),s.strokeStyle=u,s.lineWidth=6,s.strokeRect(6,6,244,244),s.textAlign="center",s.textBaseline="middle",a<16)s.fillStyle=u,s.font='italic 800 144px "Barlow Condensed"',s.scale(1,1.42),s.fillText(Fn[a],128,87,224);else if(a<24){let g=Dn[a%8];s.fillStyle=u,s.font="400 81px Anton";let m=216/g.length;s.scale(2.4,m/86);for(let f=0;f<g.length;f++)s.fillText(g[f],53,43+1548/m+86*f,88)}else a<32?s.drawImage(i[a-24],0,0,256,256):a<48?(s.clearRect(0,0,256,256),a===32?(s.fillStyle=d,s.beginPath(),s.arc(128,128,117,0,Math.PI*2),s.fill(),s.drawImage(e,26,65,209,130)):a<40?s.drawImage(i[a-33],14,14,228,228):(s.fillStyle=l,s.fillRect(13,39,230,174),s.fillStyle=u,s.font='italic 800 144px "Barlow Condensed"',s.fillText(String(88-a),128,122))):$n(s,a-48);return o});for(let n=0;n<8;n++){let a=document.createElement("canvas");a.width=a.height=256,a.getContext("2d").drawImage(r,0,n*256,256,256,0,0,256,256),t.push(a)}if(t.push(...na()),t.length!==bi)throw Error("Unexpected portrait offset");for(let n=0;n<4;n++)t.push(Nt());if(t.push(...aa()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...Yr()),t}var In=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],Bn=[c.yaw,c.travel,c.stride,c.spin,c.flip],_i=class{before=new Float32Array(ge);frame=new Float32Array(ge);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,i){let t=this.before,n=this.frame;if(n.set(e),!this.ready||i>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return n;let a=1-Math.max(0,i);for(let s of In)n[s]+=(t[s]-n[s])*a;for(let s of Bn){let l=t[s]-n[s];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),n[s]+=l*a}let o=n[c.wheel_angle]-t[c.wheel_angle];return n[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*a,t[c.mode]===n[c.mode]?n[c.blend]+=(t[c.blend]-n[c.blend])*a:n[c.from_yaw]=t[c.yaw]-n[c.yaw],t[c.trick]===n[c.trick]&&t[c.trick_left]>=n[c.trick_left]&&(n[c.trick_left]+=(t[c.trick_left]-n[c.trick_left])*a),n}},Qt=class{next=0;cap=-1;reset(){this.cap=-1}due(e,i){if(!i)return this.cap=0,!0;let t=1e3/i;return(this.cap!==i||e-this.next>t*2)&&(this.next=e,this.cap=i),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var ze={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},ut={},Ar=new Uint16Array(16),Kt=[];for(let r of Object.values(ze))if(r.bit){for(let e of[r.key,...r.alt??[]])ut[e]=r.bit;Ar[r.pad]=r.bit}else Kt[r.pad]||(Kt[r.pad]=r.key);var Hn=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],Un=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function Y(r){let e=Hn[r],i=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=r<4?"face":r<6?"bumper":r<8?"trigger":r<10?"system":r<12?"stick":"cross",n=e;if(t==="system"&&(n=i('<path d="'+Un[r-8]+'"/>')),t==="cross"){let o=[0,180,270,90][r-12];n=i('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let a=r>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+a+'" title="'+a+'">'+n+"</span>"}var Ii=(r,e)=>{let i=ze[r];return e==="xbox"?Y(i.pad):e==="touch"?"<strong>"+i.touch+"</strong>":"<kbd>"+i.label+"</kbd>"},he=(r,e)=>"<span>"+Y(r)+" "+e+"</span>",j=(r,e)=>(r&1<<e)!==0;function Di(r,e,i=.15,t=1){let n=Math.hypot(r,e);if(!Number.isFinite(n)||n<=i)return{x:0,y:0};let a=Math.pow(Math.min(1,(n-i)/(1-i)),t)/n;return{x:r*a,y:e*a}}function Fi(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var $i=class{value=Fi();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;origin=Fi();poll(e,i){this.unplugged=this.active&&!e.some(x=>x?.connected&&x.index===this.value.id);let t,n=-1;for(let x of e){if(!x?.connected||x.buttons.length<4)continue;let $=(x.buttons.some(I=>I.pressed||I.value>.33)||x.axes.slice(0,4).some(I=>Math.abs(I)>this.dead+.05)?4:0)+(x.index===this.value.id?2:0)+(x.mapping==="standard"?1:0);$>n&&(t=x,n=$)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=Fi();return}let a=this.value.id===t.index?this.value:Fi(),o=Di(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),s=Di(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let x=0;x<Math.min(16,t.buttons.length);x++){let T=t.buttons[x];(T.pressed||T.value>(j(a.bits,x)?.19:.34))&&(l|=1<<x)}let d=l&~a.bits,u=+j(l,15)-+j(l,14),g=+j(l,13)-+j(l,12),m=u||(!g&&Math.abs(o.x)>.53?Math.sign(o.x):0),f=g||(!u&&Math.abs(o.y)>.53?Math.sign(o.y):0),b=g||!u&&Math.abs(o.y)>Math.abs(o.x)?2*f:m,h=0,y=0;this.repeat-=i,b&&(!this.direction||b!==this.direction||this.repeat<=0)&&(h=Math.abs(b)===1?b:0,y=b===2?1:b===-2?-1:0,this.repeat=this.direction===b?.094:.317),this.direction=b;let v=a.id===t.index?this.origin:a,M=Math.max(Math.abs(v.x-o.x),Math.abs(v.y-o.y),Math.abs(v.rx-s.x),Math.abs(v.ry-s.y)),L=Math.max(Math.hypot(o.x,o.y),Math.hypot(s.x,s.y));return this.moved=!!d||M>.046&&L>.055,this.value={id:t.index,bits:l,edge:d,released:a.bits&~l,x:o.x,y:o.y,rx:s.x,ry:s.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:h,dy:y,dt:i},(this.moved||L<.02||t.index!==v.id)&&(this.origin=this.value),t}};var Rt={push:{name:"Push",key:"KeyW",axis:"\u2191"},left:{name:"Turn left",key:"KeyA",axis:"\u2190"},brake:{name:"Brake",key:"KeyS",axis:"\u2193"},right:{name:"Turn right",key:"KeyD",axis:"\u2192"}},Yt=["jump","grab","spin","flip","special","slide","manual","grind","boost","reset"],it=["push","brake","left","right",...Yt,"remix","map"],Rr=r=>Object.hasOwn(Rt,r),Hi=r=>Rr(r)?Rt[r].name:ze[r].title,Bi=it.map(r=>Rr(r)?Rt[r].key:ze[r].key),Xt=Yt.map(r=>ze[r].pad),ca=new Map;for(let r of Yt){let e=ze[r];if("alt"in e)for(let i of e.alt)ca.set(i,e.key)}var ft=()=>({keys:Bi.slice(),pad:Xt.slice()}),da={Space:"Space",ShiftLeft:"Shift",Backquote:"`",Minus:"\u2212",Equal:"=",Backslash:"\\",Semicolon:"Semi",Quote:"'",Comma:",",Period:".",Slash:"/",NumpadAdd:"Pad +",NumpadSubtract:"Pad \u2212",NumpadMultiply:"Pad \xD7",NumpadDivide:"Pad \xF7",NumpadDecimal:"Pad ."},Er=r=>da[r]??r.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Pad "),ha=r=>typeof r=="string"&&(Object.hasOwn(da,r)||/^(Key[ACDEFGIJKLMQRSVWXYZ]|Digit[0-9]|Numpad[0-9])$/.test(r));function ua(r){if(!r||typeof r!="object")return!1;let{keys:e,pad:i}=r;return Array.isArray(e)&&e.length===Bi.length&&new Set(e).size===e.length&&e.every(ha)&&Array.isArray(i)&&i.length===Xt.length&&new Set(i).size===i.length&&i.every(t=>Xt.includes(t))}function la(r,e,i){let t=r.indexOf(i),n=r.slice();return t>=0&&(n[t]=r[e]),n[e]=i,n}var Et=class{constructor(e=ft()){this.data=e;Bi.forEach((i,t)=>this.codes.set(e.keys[t],i));for(let[i,t]of ca)this.codes.has(i)||this.codes.set(i,t);for(let i=0;i<16;i++)this.buttons[i]=i;e.pad.forEach((i,t)=>{this.buttons[i]=Xt[t]})}data;codes=new Map;buttons=new Uint8Array(16);code(e){let i=e==="ShiftRight"?"ShiftLeft":e;return this.codes.get(i)??(Bi.includes(i)?"":i)}key(e){return Er(this.data.keys[it.indexOf(e)])}keys(e){let i=this.key(e);if(Rr(e))return i;let t=ze[e];if(!("alt"in t))return i;let n=t.alt.find(a=>a!=="ShiftRight"&&!a.startsWith("Digit")&&this.code(a)===t.key&&Er(a)!==i);return n?i+" / "+Er(n):i}pad(e){let i=Yt.indexOf(e);return i===-1?ze[e].pad:this.data.pad[i]}prompt(e,i){return i==="xbox"?Y(this.pad(e)):i==="keyboard"&&it.includes(e)?"<kbd>"+this.key(e)+"</kbd>":Ii(e,i)}direction(e){return"<kbd>"+this.key(e)+"</kbd>"}movement(e){if(e==="xbox")return Y(10);if(e==="touch")return"Stick";let i=["push","left","brake","right"].map(t=>this.key(t));return"<kbd>"+i.join(i.every(t=>t.length===1)?"":" ")+"</kbd>"}assign(e,i){if(typeof i=="string"){let t=i==="ShiftRight"?"ShiftLeft":i;if(ha(t))return{...this.data,keys:la(this.data.keys,it.indexOf(e),t)}}else{let t=Yt.indexOf(e);if(t!==-1&&Xt.includes(i))return{...this.data,pad:la(this.data.pad,t,i)}}}};var fa=r=>({id:r.pointerId,x:r.clientX,y:r.clientY,touch:r.pointerType==="touch"}),pa=(r,e)=>Math.max(26,Math.hypot(r.x-e.x,r.y-e.y)),Pt=class{a;b;get active(){return!!this.a}get pinching(){return!!this.b}begin(e){if(!this.a)this.a=fa(e);else if(!this.b&&this.a.touch&&e.pointerType==="touch"&&e.pointerId!==this.a.id)this.b=fa(e);else return!1;return!0}move(e){let{a:i,b:t}=this;if(!i)return;let n=i.id===e.pointerId?i:t?.id===e.pointerId?t:null;if(!n)return;let a=t?pa(i,t):1,o=e.clientX-n.x,s=e.clientY-n.y;return n.x=e.clientX,n.y=e.clientY,t?{x:0,y:0,zoom:Math.log(a/pa(i,t))}:{x:o,y:s,zoom:0}}end(e){this.a?.id===e?(this.a=this.b,this.b=void 0):this.b?.id===e&&(this.b=void 0)}clear(){this.a=this.b=void 0}};var Pr=480,Ui=class{edges=[];get first(){return this.edges[0]}get pressed(){return this.first?.bits??0}push(e,i,t){if(!e)return;let n=this.edges.at(-1);if(!n||n.bits&e||n.bits&Pr&&e&Pr){this.edges.length<6&&this.edges.push({bits:e,gas:i,turn:t});return}e&(Pr|4)&&(n.bits&4&&n.gas<-.62||(n.gas=i),n.turn=t),n.bits|=e}brake(e,i){if(e>=-.62)return;let t=this.edges.at(-1);t&&t.bits&4&&t.gas>=-.62&&(t.gas=e,t.turn=i)}consume(){this.edges.length&&this.edges.shift()}clear(){this.edges.length=0}};var ma=r=>Math.max(-1,Math.min(1,r)),jn="input,select,textarea,[contenteditable=true]",Cr=r=>r.pointerType==="touch"||r.pointerType==="pen"?"touch":"keyboard",ga=r=>Math.min(.64,Math.max(-.42,r)),va=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Nn(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var Gi=class{constructor(e,i){this.canvas=e;let t={signal:i};window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.altKey)return;this.using("keyboard");let l=this.isMenu();if(l&&this.captureKey){s.preventDefault(),s.stopImmediatePropagation(),s.repeat||this.captureKey(s.code);return}let d=l?s.code:this.layout.code(s.code);if(d){if((s.code==="F11"||s.code==="F3")&&s.preventDefault(),l&&s.target instanceof HTMLElement){if(s.target.matches(jn)&&s.code!=="Escape"||(s.code==="Enter"||s.code==="Space")&&s.target.matches("button,a,summary"))return;s.code.startsWith("Arrow")&&s.preventDefault()}!l&&(va.has(d)||ut[d]||d==="Tab"||d==="Enter")&&s.preventDefault(),(!s.repeat||l&&d.startsWith("Arrow"))&&(this.unlock(),this.command(d),!l&&!this.isMenu()&&(this.keys.has(d)||this.push(ut[d]),this.keys.add(d),va.has(d)&&this.sampleAxes()))}},t),window.addEventListener("keyup",s=>this.keys.delete(this.layout.code(s.code)),t),window.addEventListener("blur",()=>this.clear(),t);let n=-1;window.addEventListener("pointerdown",s=>{this.gamepad&&this.isMenu()?n=s.pointerId:this.using(Cr(s)),this.unlock()},{...t,capture:!0});let a=s=>{if(s.pointerId!==n)return;n=-1;let l=Cr(s);window.setTimeout(()=>{i.aborted||this.using(l)},0)};window.addEventListener("pointerup",a,{...t,capture:!0}),window.addEventListener("pointercancel",()=>{n=-1},t),e.addEventListener("pointerdown",s=>{this.isMenu()||!this.gesture.begin(s)||(e.focus({preventScroll:!0}),e.setPointerCapture(s.pointerId),s.button===1&&(s.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",s=>s.preventDefault(),t),e.addEventListener("pointermove",s=>{if(this.isMenu())return;let l=this.gesture.move(s);if(!l)return;this.using(Cr(s));let{x:d,y:u,zoom:g}=l;if(this.gesture.pinching){this.dolly(g*2.65);return}let m=s.pointerType!=="mouse";m||s.buttons&2?(this.orbit+=d*(m?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=d*.0049*this.sensitivity,this.tilt=ga(this.tilt+(this.invert?-1:1)*u*(m?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=s=>{this.gesture.end(s.pointerId),this.gesture.active||(this.middle=!1)};for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,o,t);e.addEventListener("wheel",s=>{if(this.isMenu()||s.ctrlKey)return;this.using("keyboard"),s.preventDefault();let l=s.deltaY*(s.deltaMode===1?32:s.deltaMode===2?360:1);this.dolly(Math.max(-.45,Math.min(.45,l*.003)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new $i;layout=new Et;captureKey;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;stickId=-1;gesture=new Pt;viewHeld=!1;viewAdjusted=!1;get changingDistance(){return this.viewHeld||this.gesture.pinching}dolly(e){this.zoom=Math.max(-1.5,Math.min(2,this.zoom+e))}invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=new Ui;get pending(){return this.queued.first}get pressed(){return this.queued.pressed}middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.gesture.active||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.viewHeld=this.viewAdjusted=!1,this.device=e,this.deviceChange(e))}sampleAxes(){let{x:e,y:i}=this.reader.value,t=(a,o)=>+(this.keys.has(a)||this.keys.has(o));this.turn=ma((t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+(this.gamepad?e:0)+this.joyX)*this.turnRate);let n=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=ma(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-(this.gamepad?i:0)+n),this.queued.brake(this.gas,this.turn)}push(e){e&&(this.sampleAxes(),this.queued.push(e,this.gas,this.turn))}consume(){this.queued.consume()}discardEdges(){this.queued.clear(),this.look=0}holdReset(e,i){let t=-1,n=0,a=!1,o=()=>{t=-1,clearTimeout(n)};e.addEventListener("pointerdown",s=>{t===-1&&(a=!1,!(this.isMenu()||!i())&&(e.setPointerCapture(s.pointerId),t=s.pointerId,n=window.setTimeout(()=>{t===s.pointerId&&!this.isMenu()&&!document.hidden&&i()&&(a=!0,this.command("KeyP"))},460)))});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,l=>{t===l.pointerId&&o()});e.addEventListener("click",s=>{a&&s.detail!==0&&(s.stopPropagation(),s.preventDefault()),a=!1}),e.addEventListener("contextmenu",s=>s.preventDefault())}touchButton(e,i){let t=(a,o,s)=>{let l=this.buttons.get(a);l!==o&&(this.touch.set(a,s),this.buttons.set(a,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(ut[s]),o.classList.add("held"))};e.addEventListener("pointerdown",a=>{this.isMenu()||(a.preventDefault(),e.setPointerCapture(a.pointerId),t(a.pointerId,e,i))}),e.addEventListener("pointermove",a=>{if(!this.touch.has(a.pointerId))return;let o=document.elementFromPoint(a.clientX,a.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(a.pointerId,o,o.dataset.touch)});let n=a=>{if(!this.touch.has(a.pointerId))return;let o=this.buttons.get(a.pointerId);this.touch.delete(a.pointerId),this.buttons.delete(a.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let a of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(a,n)}joystick(e){let i=e.firstElementChild,t=a=>{let o=e.getBoundingClientRect(),s=(a.clientX-o.x-o.width*.5)/(o.width*.36),l=(a.clientY-o.y-o.height*.5)/(o.height*.36),d=Di(s,-l,.088,1.08);this.joyX=d.x,this.joyY=d.y,this.autoPush&&(d.y>.26&&(this.cruising=!0),d.y<-.16&&(this.cruising=!1)),this.sampleAxes();let u=Math.max(1,Math.hypot(s,l));i.style.transform="translate("+s/u*o.width*.296+"px,"+l/u*o.height*.296+"px)"};e.onpointerdown=a=>{this.stickId!==-1||this.isMenu()||(a.preventDefault(),this.stickId=a.pointerId,e.setPointerCapture(a.pointerId),t(a),e.classList.add("engaged"))},e.onpointermove=a=>{a.pointerId===this.stickId&&t(a)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,i.style.transform="",e.classList.remove("engaged")};let n=a=>{a.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=n}poll(e){if(document.hidden)return;let i=this.reader.poll(Nn(),e),t=this.reader.value;if(this.actuator=i?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let n=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,i&&this.gamepad&&this.navigate(t);return}let o=0,s=0;if(i&&this.gamepad){if(j(t.edge&n,8)&&(this.viewHeld=!0),this.viewHeld)if(j(n,8))j(t.edge&n,3)?(this.viewAdjusted=!0,this.padSuppress|=8,n&=-9,this.command("KeyP")):Math.abs(t.ry)>.095&&(this.dolly(t.ry*e*3.1),this.viewAdjusted=!0);else{let l=!this.viewAdjusted&&j(t.released,8);if(this.viewHeld=this.viewAdjusted=!1,l){this.command("KeyM");return}}for(let l=0;l<16;l++){if(l===8)continue;let d=this.layout.buttons[l];if(j(n,l)&&(s|=Ar[d]),!(!Kt[d]||!j(t.edge&n,l))&&(this.command(d===13&&this.tracing()?"KeyP":Kt[d]),this.isMenu()))return}!this.viewHeld&&(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=ga(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(s&~this.priorPad)}this.priorPad=s;for(let l of this.keys)o|=ut[l]||0;for(let l of this.touch.values())o|=ut[l]||0;this.held=o|s|(this.middle?1:0),this.sampleAxes(),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,i){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:i,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.gesture.clear(),this.viewHeld=this.viewAdjusted=!1,this.queued.clear(),this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var J=(r,e,i)=>Math.min(i,Math.max(e,r)),pt=(r,e,i,t)=>r+(e-r)*(1-Math.exp(-i*t)),_r=r=>Math.atan2(Math.sin(r),Math.cos(r));function Ct(r,e,i,t,n,a,o,s,l){for(let u=0;u<e;u+=8){let g=r[u];if(g!==1&&g!==2&&g!==4&&g!==6)continue;let m=i-r[u+1],f=n-r[u+3],p=t-r[u+2],b=r[u+4],h=r[u+5],y=r[u+6];if(Math.abs(m)>b*.5+.124+l||Math.abs(f)>y*.5+.124+l||p+Math.min(0,o*l)>h*.5+.124||p+Math.max(0,o*l)<-h*.5-.124)continue;let v=0,M=l;for(let L=0;L<3;L++){let x=L===0?m:L===1?p:f,T=L===0?a:L===1?o:s,$=r[u+4+L]*.5+.124;if(Math.abs(T)<1e-6){if(Math.abs(x)>$){M=-1;break}}else{let I=(-$-x)/T,R=($-x)/T;if(I>R){let k=I;I=R,R=k}if(v=Math.max(v,I),M=Math.min(M,R),v>M)break}}if(!(v>M)){if(g===2||g===4){let L=r[u+7]%4,x=.5+(L===0?-f/y:L===1?m/b:L===2?f/y:-m/b),T=L===0?-s/y:L===1?a/b:L===2?s/y:-a/b,$=I=>{let R=J(x+T*I,0,1);return h*((g===2?R:R*R)-.5)+.124};if($(v)<p+o*v){let I=(1-x)/T;if(I>v&&I<M&&$(I)>=p+o*I&&(M=I),$(M)<p+o*M)continue;for(let R=0;R<9;R++){let k=(v+M)*.5;$(k)>=p+o*k?M=k:v=k}}}v<.001&&M<l||(l=Math.min(l,Math.max(.126,v-.071)))}}return l}function On(r,e,i,t,n,a){let o=t-r[32],s=n-r[33],l=a-r[34],d=0;for(let u=0;u<i*8;u+=8){if(e[u]!==7)continue;let g=r[32]-e[u+1],m=r[33]-e[u+2],f=r[34]-e[u+3],p=e[u+4]*.5,b=e[u+5]*.5,h=e[u+6]*.5,y=Math.max(Math.abs(g)-p,Math.abs(m)-b,Math.abs(f)-h);if(y>12)continue;let v=y;for(let M=.125;M<=1;M+=.125)v=Math.min(v,Math.max(Math.abs(g+o*M)-p,Math.abs(m+s*M)-b,Math.abs(f+l*M)-h));d=Math.max(d,J((.9-v)*1.55,0,1)+J((1.26-y)*1.32,0,2.5))}r[52]=t,r[53]=n,r[54]=a,r[55]=d}var ji=class{lift=0;bias=0;eye=0;yaw=0;y=0;arm=4.85;zoom=0;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,i,t,n,a=e.rider){let o=a[c.speed],s=this.first||t>.5;this.first=!1;let l=a[c.yaw]+i.orbit,d=t*(i.orbiting?14:this.reduced?6.9:8.9),u=_r(l-this.yaw)*(1-Math.exp(-t*(i.orbiting?26:this.reduced?11:14.7)));this.yaw=s?l:this.yaw+J(u,-d,d);let g=this.yaw,m=a[c.y]+a[c.recoil_y];this.y=s?m:pt(this.y,m,a[c.vy]<0?12:16,t),this.boost=pt(this.boost,a[c.boosted],7,t),this.zoom=s?i.zoom:pt(this.zoom,i.zoom,16,t);let f=4.85+this.zoom+o*.035+this.boost*.36+(n<1?1.19:0),p=-Math.sin(g),b=Math.cos(g),h=a[c.mode]===1||a[c.mode]===3||this.reduced?0:J(-p*a[c.grade_x]-b*a[c.grade_z],-.5,.5);this.grade=s?h:pt(this.grade,h,7,t);let y=m+1.2,v=a[c.x]+a[c.recoil_x],M=a[c.z]+a[c.recoil_z],L=.209+i.tilt-this.grade*.255+(this.y+1.26-y)/f,x=e.world,T=e.count*8,$=s?0:pt(this.lift,0,5,t),I=s?0:pt(this.bias,0,5,t),R=Math.max(-.155,L+$),k=I,z=-Math.sin(g+k),A=Math.cos(g+k),D=Ct(x,T,v,y,M,z,R,A,f);if(D<f-.18){let N=R,U=D;for(let Q of[.08,.18,.31,.49,.7,.93,1.19,1.49]){if(f-3.32*Q<=U)break;for(let W of[-1,1]){let ne=I+Q*W;if(Math.abs(ne)>1.55)continue;let re=Ct(x,T,v,y,M,-Math.sin(g+ne),N,Math.cos(g+ne),f),me=re-3.32*Q-.46*Math.abs(ne);me>U+.045&&(k=ne,D=re,U=me)}}if(k!==I){let Q=I,W=k;for(let ne=0;ne<6;ne++){let re=(Q+W)*.5;Ct(x,T,v,y,M,-Math.sin(g+re),N,Math.cos(g+re),f)>=D?W=re:Q=re}k=W,U=D-3.32*Math.abs(k-I)-.46*Math.abs(k)}let Z=D;for(let Q of[.06,-.098,.34,.49,.68,.89,1.06,1.28,1.52]){let W=Ct(x,T,v,y,M,z,Q,A,f);W-Math.abs(Q-N)*3.1>U+.04&&(Z=W,R=Q,U=W-Math.abs(Q-N)*3.1)}if(R!==N){k=I,D=Z;let Q=R,W=N;for(let ne=0;ne<6;ne++){let re=(Q+W)*.5;Ct(x,T,v,y,M,z,re,A,f)>=D?Q=re:W=re}R=Q}else z=-Math.sin(g+k),A=Math.cos(g+k)}D=Math.min(D,f*Math.sqrt((1+L*L)/(1+R*R))),this.bias=k,this.lift=R-L,this.arm=s?D:Math.min(D,pt(this.arm,D,8,t));let X=y+R*this.arm,oe=t*Math.max(Math.abs(a[c.vy])+5,20),te=s?X:J(X,this.eye-oe,this.eye+oe);if(te!==X){let N=!1;for(let U of[0,.55,-.48]){let Z=y+U,Q=(te-Z)/this.arm;if(Ct(x,T,v,Z,M,z,Q,A,this.arm)>=this.arm){N=!0;break}}N||(te=X)}this.eye=te;let Me=Math.atan2(te-this.y-1.33,this.arm+1.28)+.022+.019*J(-a[c.vy]/10,0,1),ue=Math.atan2(te-m-.99,this.arm),C=ue+(Me-ue)*J((this.arm-1.1)/2.8,0,1),S=(this.fov+(this.reduced?0:J(o*.32,0,8)+this.boost*5))*.01745329,_=e.frame(v+z*this.arm,te,M+A*this.arm,g+k,C,n,S,36);return On(_,x,e.count,v,m+1,M),_}};function ba(r,e,i,t){let n=e*r[3]+i*r[7]+t*r[11]+r[15],a=(e*r[0]+i*r[4]+t*r[8]+r[12])/n,o=(e*r[1]+i*r[5]+t*r[9]+r[13])/n;return{x:.5+a*.5,y:.5-o*.5,w:n}}var ya=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var _t=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],xa=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],ka=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var ei=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Flow trial","Pursuit","Beat session","Skill line","Festival relay","Endless Flow"],Fr=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function ti(r){if(r.kind===11)return"Keep one chain alive. Bank it on a clean landing.";let e=r.gates.length?r.kind===3||r.kind===4?"Visit and light "+r.gates.length+(r.gates.length===1?" mural":" murals"):"Pass "+r.gates.length+" gates in order":"",i=r.goal?Fr[r.goal]+" \xD7 "+r.target.toLocaleString("en-US"):"";return[e,i].filter(Boolean).join("  /  ")}var Ni=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed.","Start with any scored move. Use manuals and grinds to keep it going. Coast until the chain banks. A bail drops the whole line."];function ii(r){let e=H[r];return[e.x,r===6?16:0,e.z+(r===6?93:97)]}var Jt=(r,e)=>{let i=ya[r],t=i.markers.find(n=>n.kind===10&&n.id===e);return[t.x+i.x,t.y,t.z+i.z,6.4,e+1]},ri=Array.from({length:7},(r,e)=>[Jt(e,0),Jt(e,1),Jt(e,2)]);function ae(r,e,i,t=6.9,n=-1){let a=H[r];return[a.x+e,n,a.z+i,t,0]}var Wn=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function qn(r,e){if(e===1)return Wn[r].map(([n,a])=>ae(r,n,a,7.8));let i=[80,61,42,21,0,-27,-52,-76,-101,-124],t=r===1||r===4;return i.slice(0,e===2?8:10).map((n,a)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][a]:t?-Math.min(5,a):0;return ae(r,o,n,e===3?4.3:7)})}var Zn=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],Qn=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function ai(r,e,i,t,n,a,o,s=-1,l=-1){let[d,u,g=0,m=0,f=-1]=n,p=f===4?[Jt(i,0)]:f===5?[Jt(i,1)]:f===6?ri[i]:f>=0?qn(i,f):[];return{id:r,title:e,zone:i,speaker:t,line:a,ending:o,kind:d,seconds:u,goal:g,target:m,gates:p,start:ii(i),yaw:0,chapter:s,index:l}}var ye=_t.flatMap(([,r,e],i)=>e.map(([t,n,a,o],s)=>{let l=[[0,s===0&&i===0?88:62,0,0,0],[2,85+i*4,0,0,1],[3,160,0,0,4],Zn[r],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return ai("chapter-"+i+"-"+s,n,r,t,l[s],a,o,i,i*7+s)})),Kn=[[ae(6,0,64),ae(6,0,106),ae(1,0,-117),ae(1,-4,-78),ae(1,-4,-31),ae(1,2,-8),ae(1,3,37),ae(1,0,77)],[ae(1,0,79),ae(1,-4,42),ae(1,1,12),ae(1,0,-46),ae(1,0,-95),ae(1,0,-122),ae(1,-8,-97),ae(1,-8,-30),ae(1,-8,15),ae(1,1,35),ae(1,0,94),ae(1,0,130),ae(0,0,-100),ae(0,0,-55),ae(0,0,0),ae(0,0,77)],[0,1,6].flatMap((r,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(i=>ae(r,0,i,10)))];for(let r=0;r<3;r++){let[e,i,t,n]=xa[r],a=ai("finale-"+r,i,[6,1,0][r],e,[r===1?7:10,[150,210,280][r],r===2?1:0,r===2?3e3:0],t,n,7,49+r);a.gates=Kn[r],r===0&&(a.start=[0,16,-560],a.yaw=Math.PI),ye.push(a)}var Ke=ka.flatMap((r,e)=>r.map((i,t)=>{let n=Qn[t].slice();n[3]&&(n[3]+=Math.floor((n[3]||0)*e*.085));let a=[9,2,6,5,3,10,7][e],o=Ni[n[0]];return ai("side-"+e+"-"+t,i,e,a,n,o,"That one goes on the wall at "+H[e].local+". Come by any time to beat it.")})),Oi=[...ye,...Ke];function Dr(r,e=ii(r),i=0){let t=[9,2,6,5,3,10,7][r];return{...ai("endless-"+r,"Endless Flow",r,t,[11,0,8,0],"No gates, no curfew. Give me the longest line you can link from right here.","Clean all the way through. Think you can squeeze another move in there?"),start:e,yaw:i}}function Vi(r){let e=r.points[0],i=r.points[1],t=s=>(e[0]-s.x)**2+(e[2]-s.z)**2,n=H.findIndex(s=>t(s)===Math.min(...H.map(t))),a=0;for(let s of JSON.stringify(r))a=Math.imul(a,31)+s.charCodeAt(0)|0;let o=ai("custom-"+(a>>>0),r.name,n,0,[r.kind,r.seconds,r.kind===1?1:0,r.kind===1?r.target:0],Ni[r.kind],"New ink on the route map.");return o.gates=r.points.slice(1).map(([s,l,d])=>[s,l,d,5.2,0]),o.start=e,o.yaw=Math.atan2(i[0]-e[0],e[2]-i[2]),o}function Wi(r){if(!r||typeof r!="object")return!1;let e=r;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&i[1]>=-4&&i[1]<=105&&H.some(t=>Math.abs(i[0]-t.x)<=144&&Math.abs(i[2]-t.z)<=144))}var Yn='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function wa(r){return[...r.querySelectorAll(Yn)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function Ye(r){r&&(r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest",inline:"nearest"}))}function ni(r){let e=wa(r),i=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];Ye(i)}function Ma(r,e){if(r instanceof HTMLSelectElement)return r.options.length&&(r.selectedIndex=(r.selectedIndex+e+r.length)%r.length,r.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(r instanceof HTMLInputElement&&(r.type==="range"||r.type==="number")){try{e>0?r.stepUp():r.stepDown()}catch{return!0}return r.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function $r(r,e,i){let t=wa(r),n=document.activeElement;if(!t.includes(n)){ni(r);return}if(e&&Ma(n,e))return;let a=n.getBoundingClientRect(),o=a.left+a.width/2,s=a.top+a.height/2,l=1/0,d;for(let u of t){if(u===n)continue;let g=u.getBoundingClientRect(),m=g.left+g.width/2,f=g.top+g.height/2,p=(m-o)*e+(f-s)*i;if(p<3)continue;let b=Math.abs(e?f-s:m-o),h=e?Math.max(a.top-g.bottom,g.top-a.bottom,0):Math.max(a.left-g.right,g.left-a.right,0),y=h===0,v=p+.28*b+h*(2.7+Math.min(1.7,h/p))+(y?0:36);v<l&&(l=v,d=u)}d&&Ye(d)}function Xn(r){let e=document.activeElement;if(!r.contains(e)){ni(r);return}if(e instanceof HTMLSelectElement){Ma(e,1);return}e.click()}function si(r,e){(e.dx||e.dy)&&$r(r,e.dx,e.dy),j(e.edge,0)&&Xn(r)}function La(r,e,i){e&&(r.scrollTop+=e*i*Math.max(580,r.clientHeight*1.72))}function Zi(r){let e=r.parentElement,i=document.createElement("span");i.className="aim-mark",i.setAttribute("aria-hidden","true"),e.append(i);let t=.5,n=.5;function a(){i.style.left=r.offsetLeft+r.offsetWidth*t+"px",i.style.top=r.offsetTop+r.offsetHeight*n+"px"}return a(),{move(o,s,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),n=Math.min(1,Math.max(0,n+s*l*.885)),a(),[t,n]},get x(){return t},get y(){return n}}}var qi=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let i=e.target.closest("button")?.dataset.key;i!==void 0&&this.type(i)}}open(e,i){this.target=i,this.original=i.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",i=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+i.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),Ye(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),Ye(this.target),this.target=void 0)}type(e){let i=this.target;if(i){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?i.value=Array.from(i.value).slice(0,-1).join(""):e==="Clear"?i.value="":(i.maxLength<0||i.value.length<i.maxLength)&&(i.value+=e==="Space"?" ":e),i.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(j(e.edge,1)?this.close(!0):j(e.edge,9)?this.close():j(e.edge,2)?this.type("Delete"):j(e.edge,3)?this.type("Space"):si(this.root,e),!0):!1}};function Qi(r,e){let i=new TextEncoder().encode(JSON.stringify(e)),t="";for(let n of i)t+=String.fromCharCode(n);return"AC1-"+r+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function Ki(r,e){let i="AC1-"+r+"-",t=e.trim();if(!t.startsWith(i)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let n=atob(t.slice(i.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(n,a=>a.charCodeAt(0))))}var we=r=>String(r).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function He(r){return Math.floor(r).toString().padStart(2,"0")}function mt(r){return Math.floor(r/60)+":"+He(Math.floor(r)%60)+"."+He(r%1*100)}function oi(r){let e=Math.ceil(Math.max(0,r));return Math.floor(e/60)+":"+He(e%60)}var Ta=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],za=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],Aa=["Anton","Barlow Condensed","Barlow"],Sa=r=>typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r),Ir=(r,e)=>Number.isInteger(r)&&r>=0&&r<e;function ci(r){if(!r||typeof r!="object")return!1;let e=r;if(typeof e.name!="string"||e.name.length>28||!Sa(e.bg)||!Ir(e.media,za.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let i=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(n=>n&&Ir(n.tool,Ta.length)&&Sa(n.ink)&&Number.isFinite(n.size)&&n.size>0&&n.size<=88&&(!("text"in n)||typeof n.text=="string"&&n.text.length<=36)&&(!("font"in n)||Ir(n.font,3))&&Array.isArray(n.coords)&&n.coords.length>=4&&n.coords.length%2===0&&(i+=n.coords.length)<=7200&&n.coords.every(a=>Number.isFinite(a)&&a>=-256&&a<=512)))}function Jn(r,e,i,t,n){r.beginPath();for(let a=0;a<20;a++){let o=a*Math.PI/10-.19,s=a%2?.53:1;r.lineTo(e+Math.cos(o)*s*t,i+Math.sin(o)*s*n)}r.closePath(),r.fill()}function es(r,e){let i=e.coords,[t,n,a,o]=i,s=a-t,l=o-n;switch(r.save(),r.fillStyle=r.strokeStyle=e.ink,r.lineWidth=e.size,r.lineCap="round",r.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(r.globalCompositeOperation="destination-out"),r.beginPath(),r.moveTo(t,n);for(let d=2;d<i.length;d+=2)r.lineTo(i[d],i[d+1]);r.stroke(),i.length===4&&Math.hypot(s,l)<1&&(r.beginPath(),r.arc(t,n,e.size*.5,0,2*Math.PI),r.fill());break;case 2:r.beginPath(),r.ellipse(t,n,Math.abs(s)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),r.fill();break;case 3:r.fillRect(t,n,s||e.size*2,l||e.size*2);break;case 4:Jn(r,t,n,Math.abs(s)||e.size*2,Math.abs(l)||e.size*2);break;case 5:r.translate(t,n),r.scale((Math.abs(s)||e.size)/32,(Math.abs(l)||e.size)/32),r.beginPath(),r.moveTo(7,-39),r.lineTo(-30,9),r.lineTo(-3,7),r.lineTo(-16,47),r.lineTo(30,-11),r.lineTo(6,-8),r.lineTo(26,-39),r.fill();break;case 6:r.translate(t,n),r.rotate(Math.abs(s)>8?Math.atan2(l,s):0),r.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+Aa[e.font||0]+'"',r.textAlign="center",r.textBaseline="middle",r.fillText(e.text||"AC",0,0,242);break}r.restore()}function li(r,e){let i=r.getContext("2d"),t=r.width/256;i.save(),i.resetTransform(),i.scale(t,t),i.clearRect(0,0,256,256),i.fillStyle=e.bg,i.fillRect(0,0,256,256);let n=document.createElement("canvas");n.width=n.height=r.width;let a=n.getContext("2d");a.scale(t,t);for(let o of e.layers)if(o.visible){a.clearRect(0,0,256,256);for(let s of o.marks)es(a,s);e.media===1&&(i.shadowColor="#fff",i.shadowBlur=t*3.8),e.media===4&&(i.shadowColor="#03edff",i.shadowBlur=t*9),i.drawImage(n,0,0,256,256)}if(i.shadowBlur=0,e.media===2){i.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let s=1;s<256;s+=4)i.beginPath(),i.arc(o,s,1.2,0,7),i.fill()}else if(e.media===3||e.media===5){i.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)i.fillRect(0,o,256,2)}else e.media===6&&(i.strokeStyle="#ffeb17",i.lineWidth=7,i.setLineDash([12,6]),i.strokeRect(6,6,244,244));i.restore()}function Xi(r=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][r%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][r%7],media:r%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:r%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1}]}]}}var Yi=(r,e)=>r.map((i,t)=>`<option value="${t}" ${t===e?"selected":""}>${we(i)}</option>`).join("");function Ea(r,e,i,t,n){let a=structuredClone(e),o=a.layers.length-1,s=0,l,d="#fff6e4",u=14,g="PRISM",m=1,f=[],p=[],b=()=>{f.push(structuredClone(a)),f.length>36&&f.shift(),p.length=0};r.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${we(a.name)}"><select aria-label="Style">${Yi(za,a.media)}</select></div>
  <div class="ink-tools">${Ta.map((C,S)=>`<button data-tool="${S}">${C}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${Yi(Aa,m)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${d}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${Br.map((C,S)=>`<button data-color="${di(C)}" title="${Ji[S]}" aria-label="${Ji[S]}" style="background:${di(C)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let h=C=>r.querySelector(C),y=h("canvas"),v=h("output"),M=h("textarea"),L=h("[type=color]"),x=h('[aria-label="Print name"]'),T=h(".layers"),$=h("[aria-label=Style]"),I=h(".library");I.innerHTML=Yi([...i.map(C=>C.name),...Array.from({length:7},(C,S)=>"Sample \u2022 "+Xi(S).name)],0);let R=()=>{o=Math.min(o,a.layers.length-1),T.innerHTML=Yi(a.layers.map((C,S)=>"Layer "+(S+1)+(C.visible?"":" (hidden)")),o),x.value=a.name,$.value=String(a.media),h("[data-ink=visible]").textContent=a.layers[o].visible?"Hide":"Show",h(".words").hidden=s!==6;for(let C of r.querySelectorAll("[data-tool]"))C.setAttribute("aria-pressed",String(Number(C.dataset.tool)===s));for(let C of r.querySelectorAll("[data-color]"))C.setAttribute("aria-pressed",String(C.dataset.color===d));h("[data-ink=undo]").disabled=!f.length,h("[data-ink=redo]").disabled=!p.length,li(y,a)};x.oninput=()=>a.name=x.value,$.onchange=()=>{b(),a.media=+$.value,R()},L.oninput=()=>{d=L.value,R()},T.onchange=()=>{o=+T.value,R()};let k=h("[type=range]");k.oninput=()=>u=+k.value;let z=h("[aria-label=Caption]");z.oninput=()=>g=z.value;let A=h("[aria-label=Font]");A.onchange=()=>m=+A.value;let D=C=>{let S=y.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(C.clientX-S.left)/S.width))),Math.max(-48,Math.min(304,Math.round(256*(C.clientY-S.top)/S.height)))]},X=Zi(y),oe=-1,te=C=>{if(l)return;let S=a.layers[o];if(!S.visible){v.textContent="Show this layer to draw on it.";return}if(S.marks.length>=200||a.layers.flatMap(_=>_.marks).reduce((_,N)=>_+N.coords.length,0)>6300){v.textContent="This sheet is full. Try undoing a stroke.";return}b(),l={tool:s,ink:d,size:u,coords:[...C,...C]},s===6&&(l.text=g,l.font=m),S.marks.push(l),li(y,a)},Me=([C,S])=>{if(!l)return;let _=l.coords;if(l.tool===0||l.tool===7){if(_.length>=840||Math.hypot(C-_[_.length-2],S-_[_.length-1])<1.3)return;_.push(C,S)}else _[2]=C,_[3]=S;li(y,a)},ue=()=>{oe=-1,l=void 0,R()};return y.onpointerdown=C=>{C.preventDefault(),!l&&(y.setPointerCapture(C.pointerId),oe=C.pointerId,te(D(C)))},y.onpointermove=C=>{oe===C.pointerId&&Me(D(C))},y.onlostpointercapture=C=>{oe===C.pointerId&&ue()},r.querySelector(".workshop").onclick=async C=>{let S=C.target.closest("button");if(!S||l)return;S.dataset.tool&&(s=+S.dataset.tool),S.dataset.color&&(L.value=d=S.dataset.color);let _=S.dataset.ink;if(_==="save"){a.name=a.name.trim()||"Bay print",ci(a)?n(a):v.textContent="This print is too large to save. Undo a few strokes.";return}if(_==="code"){let U=h(".exchange");U.hidden=!U.hidden,U.hidden||(M.value=Qi("art",a),M.select())}if(_==="copy"){M.select();try{await navigator.clipboard.writeText(M.value),v.textContent="Art code copied."}catch{v.textContent="Use Copy on the selected code."}}if(_==="paste")try{let U=Ki("art",M.value);if(!ci(U))throw Error();b(),a=U,o=a.layers.length-1,v.textContent="Print loaded."}catch{v.textContent="That art code is invalid or incomplete."}if(_==="open"&&(b(),a=structuredClone(i[+I.value]||Xi(+I.value-i.length)),o=a.layers.length-1),_==="undo"&&f.length&&(p.push(a),a=f.pop()),_==="redo"&&p.length&&(f.push(a),a=p.pop()),_==="fill"&&(b(),a.bg=d),_==="clear"&&(b(),a.layers[o].marks=[]),_==="visible"){b();let U=a.layers[o];U.visible=!U.visible}_==="add"&&a.layers.length<6&&(b(),a.layers.push({visible:!0,marks:[]}),o=a.layers.length-1),_==="delete"&&a.layers.length>1&&(b(),a.layers.splice(o,1));let N=_==="up"?1:_==="down"?-1:0;N&&a.layers[o+N]&&(b(),a.layers.splice(o+N,0,a.layers.splice(o,1)[0]),o+=N),R()},R(),C=>{let S=X.move(C.rx,C.ry,C.dt*(C.lt>.2?.24:1)).map(_=>Math.round(_*256));oe===-1&&(j(C.edge,7)&&te(S),l&&(j(C.bits,7)?Me(S):ue()),j(C.edge,2)&&h("[data-ink=undo]").click(),j(C.edge,3)&&h("[data-ink=save]").click())}}var tr={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,smoothing:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},Br=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Ji=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],_e=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],Ra={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},ts=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function rt(r){return Ra[r]||Ji}var Pa=_e.reduce((r,[e])=>r+rt(e).length,0),di=r=>"#"+r.toString(16).padStart(6,"0");function Ur(r,e){if(r==="skin")return ts[e];if(!Ra[r])return Br[e]}function vt(r,e){if(r==="skin"||r==="expression"||r==="eyes"||r==="style"||e<3||r==="graphic"&&e===15)return 0;let i=_e.findIndex(([t])=>t===r);return Math.max(1,Math.round((e-2)*(.89+i%5*.27)+i%3))}function ir(){return{v:1,layout:ft(),skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...tr},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Hr="afterglow-circuit:1",hi=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),gt=(r,e)=>typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<e,ui=r=>typeof r=="number"&&Number.isFinite(r)&&r>=0&&r<=Number.MAX_SAFE_INTEGER,is={difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],sensitivity:[.3,2.5,!0],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],deadzone:[4,38],steering:[.4,1.6,!0],touchScale:[85,115],touchOpacity:[35,100]};function rs(r,e){if(r==="renderer")return e==="webgl"||e==="auto"||e==="webgpu";let i=is[r];if(!i)return typeof e=="boolean";let[t,n,a]=i;return typeof e=="number"&&(a||Number.isInteger(e))&&e>=t&&e<=n}var as=new Set([...Oi.map(r=>r.id),...H.map((r,e)=>"endless-"+e)]);function ns(r,e){if(!as.has(r)&&!/^custom-\d{1,10}$/.test(r)||!hi(e)||!ui(e.score)||!ui(e.time)||!ui(e.chain)||!gt(e.skater,ve.length))return!1;let i=e.splits;return i===void 0||Array.isArray(i)&&i.length<=96&&i.every((t,n)=>ui(t)&&(!n||t>=i[n-1])&&t<=e.time+.05)}function er(r,e=!1){let i=JSON.parse(r);if(!hi(i)||i.v!==1)throw Error("Unknown save format");let t=i,n=ir(),a=l=>{if(!l&&e)throw Error("Incomplete or damaged save");return!!l};for(let l of["skater","total","best","far","minutes","latestZone","lastTrack"]){let d=t[l],u=l==="skater"?ve.length:l==="latestZone"?H.length:l==="lastTrack"?ke.length:0;a(u?gt(d,u):ui(d))&&(n[l]=d)}function o(l,d,u){let g=t[l];if(!Array.isArray(g))return a(!1),[];let m=g.filter(u);return a(m.length===g.length&&m.length<=d),m.slice(-d)}n.chips=[...new Set(o("chips",126,l=>gt(l,126)))],n.visits=[...new Set(o("visits",7,l=>gt(l,7)))],n.seen=[...new Set(o("seen",7,l=>typeof l=="string"&&/^district-[0-6]$/.test(l)))],n.courses=o("courses",16,Wi),n.designs=o("designs",12,ci);function s(l){let d=t[l];return hi(d)?Object.entries(d):(a(!1),[])}for(let[l,d]of s("murals"))String(+l)===l&&gt(+l,21)&&ci(d)?n.murals[l]=d:a(!1);for(let[l,d]of s("outfits")){if(String(+l)!==l||!gt(+l,ve.length)||!hi(d)){a(!1);continue}let u={};for(let[g]of _e)if(Object.hasOwn(d,g)){let m=d[g];gt(m,rt(g).length)?u[g]=m:a(!1)}a(Object.keys(d).length===Object.keys(u).length),n.outfits[l]=u}for(let[l,d]of s("records"))if(ns(l,d)){let{time:u,score:g,chain:m,skater:f,splits:p}=d;n.records[l]={time:u,score:g,chain:m,skater:f,...p?{splits:p}:{}}}else a(!1);if(t.layout!==void 0&&a(ua(t.layout))){let{keys:l,pad:d}=t.layout;n.layout={keys:l,pad:d}}if(hi(t.settings))for(let l of Object.keys(tr))Object.hasOwn(t.settings,l)&&a(rs(l,t.settings[l]))&&Object.assign(n.settings,{[l]:t.settings[l]});else a(!1);return a(typeof t.story=="boolean")&&(n.story=t.story===!0),n}var Ft=class{data=ir();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let i=this.storage.getItem(Hr);if(!i){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}this.data=er(i)}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Hr,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}restore(e){if(!this.storage)throw Error("This browser has disabled local saves.");let i=JSON.stringify(e),t=er(i,!0);this.storage.setItem(Hr,i),this.data=t,this.available=!0,this.error=""}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=ye.findIndex(i=>!this.data.records[i.id]);return e<0?ye.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(et),i=ve[this.active],t=i.colors;for(let[l,d]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[K[d]]=t[l];e[K.style]=i.fit[0],e[K.hat]=i.fit[1],e[K.bag]=i.fit[2],e[K.build]=i.fit[3],e[K.graphic]=this.active%8,e[K.trail]=t[5],e[K.gloves]=t[6];let[n,a,o,s]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[K.person]=this.active,e[K.cut]=n,e[K.hem]=a,e[K.expression]=o,e[K.pins]=s,(this.active===0||this.active===5)&&(e[K.shirt]=1447216),[0,7,10].includes(this.active)||(e[K.phones]=0),e[K.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[K.gear]=3);for(let[l]of _e){let d=this.data.outfits[this.active]?.[l];Number.isInteger(d)&&d>=0&&d<rt(l).length&&this.rep>=vt(l,d)&&(e[K[l]]=Ur(l,d)??d)}return e}apply(e,i){i.set(this.look);let[t,n,a,o,s,l]=ve[this.active].stats;e[c.push]=t,e[c.steer]=n,e[c.lift]=a,e[c.glide]=o,e[c.style]=s,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,i)=>[0,1,2].reduce((t,n)=>t|(this.data.murals[i*3+n]?1<<n:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var jr=[[c.x,32],[c.y,128],[c.z,32],[c.speed,384],[c.vy,384],[c.lean,5e3],[c.balance,5e3],[c.effort,8e3],[c.squash,8e3],[c.bail,8e3],[c.thrust,8e3],[c.nx,8e3],[c.nz,8e3],[c.grade_x,4e3],[c.grade_z,4e3],[c.recoil_x,5e3],[c.recoil_y,5e3],[c.recoil_z,5e3],[c.trick_left,4e3],[c.pose_time,4e3],[c.blend,16e3],[c.from_nx,8e3],[c.from_nz,8e3],[c.from_vy,384],[c.from_squash,8e3],[c.from_left,4e3],[c.from_duration,4e3],[c.prev_grade_x,4e3],[c.prev_grade_z,4e3]],Nr=[c.yaw,c.stride,c.spin,c.flip,c.from_yaw,c.from_turn,c.from_flip,c.from_stride,c.wheel_angle],rr=[c.mode,c.trick,c.ledge,c.from_mode,c.from_trick],bt=jr.length+Nr.length+rr.length,Ca=Math.PI*2,ar=20,Gr=1440*ar*bt,Fa=r=>r-Ca*Math.round(r/Ca),_a=r=>r?.version===2&&r.frames instanceof Int16Array&&r.frames.length>=bt&&r.frames.length<=Gr&&r.frames.length%bt===0&&r.outfit instanceof Uint32Array&&r.outfit.length===et.length&&r.outfit[K.person]<12&&r.outfit[K.style]<12&&r.outfit[K.build]<4&&(r.hz===10||r.hz===ar)&&r.duration>0&&Number.isFinite(r.duration),nr=class{frames=new Int16Array(bt*ar*24);n=0;append(e){if(this.n>=Gr)return;if(this.n===this.frames.length){let n=new Int16Array(Math.min(Gr,this.n*2));n.set(this.frames),this.frames=n}let i=this.frames,t=this.n;for(let[n,a]of jr)i[t++]=Math.min(32767,Math.max(-32767,Math.round(e[n]*a)));for(let n of Nr)i[t++]=Math.round(Fa(e[n])*8192);for(let n of rr)i[t++]=e[n];this.n=t}clip(e,i){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:i,hz:ar}}};function ss(r,e,i){let t=r.frames,n=Math.max(0,e*r.hz),a=Math.floor(n),o=a*bt,s=o+bt;if(o>=t.length||e>r.duration)return!1;s>=t.length&&(s=o);let l=n-a;(Math.abs(t[o]-t[s])>108||Math.abs(t[o+1]-t[s+1])>480||Math.abs(t[o+2]-t[s+2])>108)&&(l=0),i[c.age]=e;let d=bt-rr.length,u=t[o+d]!==t[s+d];for(let[g,m]of jr)i[g]=(t[o]+(t[s]-t[o])*l)/m,u&&g===c.blend&&(i[g]=1-l+t[s]/m*l),o++,s++;for(let g of Nr)i[g]=t[o]/8192+Fa((t[s]-t[o])/8192)*l,o++,s++;for(let g of rr)i[g]=t[u&&l>0||l>.5?s:o],o++,s++;return!0}var os;function Da(){return os??=new Promise((r,e)=>{let i=indexedDB.open("afterglow-runs",1);i.onupgradeneeded=()=>i.result.createObjectStore("tapes"),i.onsuccess=()=>r(i.result),i.onerror=()=>e(i.error),i.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function ls(r){let e=await Da();return new Promise((i,t)=>{let n=e.transaction("tapes").objectStore("tapes").get(r);n.onsuccess=()=>i(n.result),n.onerror=()=>t(n.error)})}async function cs(r,e){let i=await Da();return new Promise((t,n)=>{let a=i.transaction("tapes","readwrite");a.oncomplete=()=>t(),a.onabort=()=>n(a.error),a.objectStore("tapes").put(e,r)})}var sr=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new nr;serial=0;look;pose=new Float32Array(ge);current;recent;write;open(e,i,t){let n=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let a=s=>s&&this.serial===n&&_a(s)&&Math.abs(s.duration-t)<.001?(this.current=s,new Uint32Array(this.k.e.memory.buffer,this.look,et.length).set(s.outfit),!0):!1;if(this.recent?.id===e&&a(this.recent.clip))return;let o=()=>{if(this.serial===n)try{let s=i.storage?.getItem("afterglow:ghost:"+e);if(!s||s.length>7e5)return;let l=JSON.parse(s);if(!Array.isArray(l)||l.length>89e3||l.length%5||!l.every(Number.isFinite))return;let d=new Float32Array(ge),u=new nr;for(let g=0;g<l.length;g+=5)d[c.x]=l[g]/50,d[c.y]=l[g+1]/50,d[c.z]=l[g+2]/50,d[c.yaw]=l[g+3]/100,d[c.mode]=l[g+4],g>0&&(d[c.speed]=Math.min(33,Math.hypot(l[g]-l[g-5],l[g+2]-l[g-3])/5)),d[c.stride]+=d[c.speed]*.086,u.append(d);a({...u.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){o();return}ls(e).then(s=>{a(s)||o()}).catch(o)}save(e,i,t){let n=this.tape.clip(this.k.outfit,t);_a(n)&&(this.recent={id:e,clip:n},!(typeof indexedDB>"u")&&(this.write=cs(e,n).then(()=>i.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{i.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,i,t){let n=this.pose;if(!this.current||!ss(this.current,t,n))return!1;let a=n[c.x],o=n[c.y],s=n[c.z],l=Math.hypot(a-i[c.x],o-i[c.y],s-i[c.z]);if(l<.73||l>94)return!1;let d=this.k.figure(n,this.look,l<16?1:0),u=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let g=0;g<d.length;g+=20)d[g+15]=24,d[g+18]=u;return e.add(d),l>1.45&&e.part(21,a,o+2.52,s,.34,.34,.15,7667711,12,t*3.5),!0}};var ds=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function or(r,e){return ds[r]?.[e-2]}var hs=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],lr=class{constructor(e,i){this.k=e;this.player=i;this.ghost=new sr(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;newChips=new Set;styles=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return or(e.zone,this.gate[4])}approach(e=this.approachStep){let i=this.event,t=this.guide?.via[e];if(!i||!t)return;let n=H[i.zone];return[n.x+t[0],t[2]??0,n.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,xr.length)}get pending(){return this.event!==void 0&&this.state[B.launch]===0}get gate(){return this.event?.gates[this.state[B.reached]]}start(e,i=!1){this.styles.clear(),this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=i;let t=this.state;t.set(xr),t[B.kind]=e.kind,t[B.goal]=e.goal,t[B.target]=e.target,t[B.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[B.pressure]=this.player.settings.difficulty,t[B.rhythm]=ke[e.zone+7].bpm,t[B.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[B.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let n=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,n.length).set(n),this.count=e.gates.length;let a=this.player.data.records[e.id];this.ghost.open(e.id,this.player,this.count?a?.time:void 0),(i||e.kind===5)&&a&&a.time>0&&(t[B.limit]=a.time)}chip(e){this.newChips.add(e),this.state[B.chips]=this.newChips.size}tick(e,i,t=this.k.rider){if(!this.event)return;let n=this.state;if(i&&(n[B.launch]=1),!n[B.launch])return;let a=n[B.reached];if(t[c.serial]>n[B.last_serial]&&this.styles.add(t[c.last]),this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),n[B.reached]>a){this.approachStep=0;let o=n[B.elapsed],s=this.player.data.records[this.event.id]?.splits?.[a];this.splits[a]=o,s&&Number.isFinite(s)&&(this.gap=o-s,this.gapUntil=o+2)}n[B.reached]>a&&n[B.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let i=this.state;if(!i[B.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,n=i[B.outcome]===1,a=this.k.rider,o=i[B.elapsed],s=Math.floor(a[c.bank]),l=i[B.best_chain],d={distance:a[c.distance],speed:a[c.max_speed]*3.6,air:i[B.in_air],jumps:a[c.jump_count],landings:a[c.land_count],falls:a[c.fail_count],grind:a[c.rail_m],manual:a[c.manual_m],wall:a[c.wall_m],boost:a[c.boost_m],styles:this.styles.size,tricks:i[B.tricks]},u=t.records[e.id],g=n&&(!u||(e.kind===11?l>u.chain||l===u.chain&&s>u.score:e.gates.length>0?o<u.time:s>u.score)),m=this.player.rep;return g&&(t.records[e.id]={score:s,time:o,chain:l,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,o)),n&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{detail:d,splits:this.splits.slice(),previous:u?.splits??[],event:e,win:n,personal:g,why:n?e.ending:hs[-i[B.outcome]-1],elapsed:o,score:s,chain:l,rep:this.player.rep-m}}describe(){let e=this.event,i=this.state;if(!e)return"";if(e.kind===11){let n=this.player.data.records[e.id]?.chain;return(i[B.best_chain]?i[B.best_chain]+" in a row":"Land your first move")+(n?"   \u2022   Best "+n:"")}let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,i[B.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+Fr[e.goal]+" "+Math.floor(i[B.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-i[B.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(i[B.alert]*100)+"%"),t}draw(e,i,t,n=0){if(!this.event)return;let a=this.state,o=this.event,s=this.guide;if(s&&this.gate){let l=this.gate;Math.hypot(l[0]-i[c.x],l[2]-i[c.z])<12&&Math.abs(l[1]-i[c.y])<3.5&&(this.approachStep=s.via.length);for(let u=this.approachStep;u<s.via.length;u++){let[g,m,f]=this.approach(u);Math.hypot(g-i[c.x],f-i[c.z])<6.4&&Math.abs(i[c.y]-m)<6&&(this.approachStep=u+1)}let d=this.approach();if(d){let[u,g,m]=d,f=this.approach(this.approachStep+1)??l,p=Math.atan2(u-f[0],m-f[2]);for(let b of[-1,1]){let h=b*.43;e.part(0,u+Math.cos(p)*h,g+.53+.13*Math.sin(t*3),m-Math.sin(p)*h,1.36,.23,.36,3866603,12,p-b*.79)}e.part(7,u,g+.095,m,3,.46,3,3866603,12)}}for(let l=a[B.reached];l<Math.min(o.gates.length,a[B.reached]+3);l++){let[d,u,g]=o.gates[l],m=l===a[B.reached],f=u===-1?o.zone===6&&g<-475&&g>-675?16:0:u,p=m?16772096:2157311,b=Math.atan2(i[c.x]-d,i[c.z]-g),h=m?1.5:.79,y=f+2.1+Math.sin(t*4+l)*.21;if(e.part(21,d,y,g,h,h,.39,p,12,b,0,t*.88),e.part(7,d,f+.115,g,m?5.2:3.2,.52,m?5.2:3.2,p,12),m){for(let v of[-1,1])e.part(5,d+Math.cos(b)*v*2.77,f+1.87,g-Math.sin(b)*v*2.77,.09,3.78,.09,p,12);e.part(7,d,y,g,3.15,2.1,3.15,p,12,b,Math.PI/2)}}if(o.kind===7){let l=a[B.drone_x],d=a[B.drone_z],u=i[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,u,d,1.57,.73,.97,3418183),e.part(4,l,u,d,1.22,.24,1.22,16716604,12);for(let g of[-1,1])e.part(7,l+g,u+.16,d,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,i,a[B.elapsed]+Math.min(0,Math.max(-1/120,n)))}};var cr=class{constructor(e,i){this.city=e;this.run=i}city;run;tiles=new Map;tile(e){let i=e.data.index,t=H[i];if(this.tiles.has(i))return this.tiles.get(i);let n=document.createElement("canvas");n.width=n.height=864;let a=n.getContext("2d");a.scale(3,3),a.translate(144-t.x,144-t.z),a.fillStyle="#373655",a.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let s of[0,1,2])for(let l=0;l<o.length;l+=8){let[d,u,g,m,f,p,b]=o.subarray(l,l+7);if(d>6||d===0||f*b>42800&&d!==3)continue;let h=d===3;if(s===(h?2:d===1?0:1))if(a.beginPath(),h)a.strokeStyle="#f4b724",a.lineWidth=.88,a.moveTo(u,m),a.lineTo(f,b),a.stroke();else if(d===1){if(g+p/2<.02)continue;a.fillStyle=p<1?"#494b71":p<4?"#807c9f":"#141431",a.fillRect(u-f/2,m-b/2,f,b),a.lineWidth=.37,a.strokeStyle="#8886ad",a.strokeRect(u-f/2,m-b/2,f,b)}else a.fillStyle=d===5?"#fff179":d===2?"#c070a0":"#687da7",a.fillRect(u-f/2,m-b/2,f,b)}return a.strokeStyle=t.color,a.lineWidth=.65,a.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(i,n),n}draw(e,i,t,n,a=-1,o){let s=e.getContext("2d"),l=e.width/2,d=a<0,u=d?i[c.x]:H[a].x,g=d?i[c.z]:H[a].z;s.save(),s.fillStyle="#0b5383",s.fillRect(0,0,e.width,e.height),s.translate(l,l),s.rotate(-n),s.scale(l/t,l/t),s.translate(-u,-g);let m=t/80,f=this.run.player,p=this.run.event;for(let b of this.city.zones.values()){let h=H[b.data.index];Math.abs(h.x-u)>144+t*1.5||Math.abs(h.z-g)>144+t*1.5||s.drawImage(this.tile(b),h.x-144,h.z-144,288,288)}for(let b of this.city.zones.values())for(let h of b.spots){if(Math.abs(u-h.x)>t*1.5||Math.abs(g-h.z)>t*1.5)continue;let y=h.zone*18+h.id;if(h.type===10){let v=f.data.murals[h.zone*3+h.id];s.save(),s.translate(h.x,h.z),s.rotate(.7854),s.lineWidth=m*1.1,s.strokeStyle="#0e1329",s.fillStyle=v?"#61ff82":"#16f8ed",s.fillRect(-m*4,-m*4,m*8,m*8),s.strokeRect(-m*4,-m*4,m*8,m*8),v||(s.fillStyle="#0e1329",s.fillRect(-1.81*m,-1.81*m,3.62*m,3.62*m)),s.restore()}else(p?.goal===11?this.run.newChips.has(y):f.data.chips.includes(y))||(s.fillStyle=h.type===12?"#fc62ca":"#fbfcfe",s.beginPath(),s.arc(h.x,h.z,m*(h.type===12?2.38:1.77),0,Math.PI*2),s.fill())}if(p){let b=this.run.state[B.reached];s.beginPath(),s.moveTo(i[c.x],i[c.z]);let h=this.run.guide;if(h){for(let v=this.run.approachStep;v<h.via.length;v++){let[M,,L]=this.run.approach(v);s.lineTo(M,L)}s.strokeStyle="#57ffe5",s.lineWidth=m*1.6,s.setLineDash([m*3,m*2]),s.stroke(),s.setLineDash([]);let y=this.run.approach(h.via.length-1);s.beginPath(),s.moveTo(y&&this.run.approach()?y[0]:i[c.x],y&&this.run.approach()?y[2]:i[c.z])}for(let y=b;y<p.gates.length;y++)s.lineTo(p.gates[y][0],p.gates[y][2]);s.strokeStyle="#ffef54",s.lineWidth=m*1.45,s.setLineDash([m*3,m*2]),s.stroke(),s.setLineDash([]);for(let y=b;y<p.gates.length;y++){let v=p.gates[y];s.beginPath(),s.arc(v[0],v[2],m*(y===b?5:2.4),0,Math.PI*2),s.fillStyle=y===b?"#ffeb00":"#38ccff",s.fill()}p.kind===7&&(s.fillStyle="#ff252e",s.beginPath(),s.arc(this.run.state[B.drone_x],this.run.state[B.drone_z],4*m,0,Math.PI*2),s.fill())}else o&&(s.beginPath(),s.arc(o[0],o[2],4.7*m,0,Math.PI*2),s.fillStyle="#ffea04",s.fill());s.translate(i[c.x],i[c.z]),s.rotate(i[c.yaw]),s.scale(m,m),s.beginPath(),s.moveTo(0,-11),s.lineTo(7,7),s.lineTo(0,4),s.lineTo(-7,7),s.closePath(),s.lineJoin="round",s.strokeStyle="#111127",s.lineWidth=3,s.stroke(),s.fillStyle="#ffeb00",s.fill(),s.restore()}};function at(r,e,i=1){let t=r.createGain();return t.gain.value=i,t.connect(e),t}var dr=class{constructor(e,i){this.player=e;this.index=this.zone=i}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let i=this.ctx=new AudioContext({latencyHint:"interactive"}),t=i.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(i.destination),this.effects=at(i,t,0),this.music=at(i,t,0);let n=at(i,this.music,.84),a=i.createBiquadFilter();a.type="highpass",a.frequency.value=740;let o=i.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=at(i,this.music,0),this.ambience=at(i,this.music,0);let s=i.createDelay(.5);s.delayTime.value=.18;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=790,n.connect(a).connect(o).connect(this.lift),n.connect(s).connect(l).connect(this.ambience),this.analyze=i.createAnalyser(),this.analyze.fftSize=128,n.connect(this.analyze),this.decks=[0,1].map(()=>{let p=new Audio;p.preload="none",p.setAttribute("playsinline","");let b=at(i,n,0);return i.createMediaElementSource(p).connect(b),p.onended=()=>{p===this.decks[this.side].media&&this.next(1,!1)},{media:p,volume:b}});let d=this.noise=i.createBuffer(1,2*i.sampleRate,i.sampleRate),u=d.getChannelData(0),g=317;for(let p=0;p<u.length;p++)g=Math.imul(g,1664525)+1013904223>>>0,u[p]=(g/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*p/i.sampleRate));let m=i.createBufferSource();m.buffer=d,m.loop=!0;let f=this.rumble=i.createBiquadFilter();f.type="bandpass",f.Q.value=1.8,this.wheels=at(i,this.effects,0),m.connect(f).connect(this.wheels),m.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let i=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:i.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:i.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,i,t=!1){!t&&e===this.zone&&i===this.task||(this.zone=e,this.task=i,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(i?7:this.player.lights[e]===7?14:0))))}next(e,i=!0){i&&(this.manual=!0),this.tune(i||this.manual?(this.index+ke.length+e)%ke.length:(this.index+7)%ke.length)}tune(e,i=!1){if(e===this.index&&!i&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let n=this.decks[this.side];this.side=1-this.side;let a=this.decks[this.side],o=ke[e];a.media.src=Te("../radio/"+o.file+".mp3"),a.volume.gain.cancelScheduledValues(t.currentTime),a.volume.gain.setValueAtTime(0,t.currentTime);let s=this.side,l=++this.session;a.media.play().then(()=>{if(this.stopped||l!==this.session)return;let d=t.currentTime,u=i?.36:1.35;a.volume.gain.linearRampToValueAtTime(1,d+u),n.volume.gain.cancelScheduledValues(d),n.volume.gain.setValueAtTime(n.volume.gain.value,d),n.volume.gain.linearRampToValueAtTime(0,d+u),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&n.media.pause()},(u+.12)*1e3)}).catch(d=>{this.stopped||l!==this.session||s!==this.side||d.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,i,t,n=!1,a=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let s=at(o,this.effects,0),l=o.currentTime;if(s.gain.linearRampToValueAtTime(.001,l),s.gain.linearRampToValueAtTime(i,l+.007),s.gain.exponentialRampToValueAtTime(1e-4,l+t),n){let d=o.createOscillator();d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(s),d.start(l),d.stop(l+t+.01)}else{let d=o.createBufferSource();d.buffer=this.noise;let u=o.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.value=e,u.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(u).connect(s),d.start(l,Math.random()),d.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,i,t,n){let a=this.ctx;if(!a||this.fault||this.stopped||a.state!=="running")return;let o=a.currentTime,s=e[c.mode],l=J(e[c.speed]/26,0,1),d=s!==1&&s!==6;this.wheels.gain.setTargetAtTime(d?l*(s===2?.25:s===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(s===2?2630:s===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(n*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let u=this.decks[this.side].media;this.decks[1-this.side].media!==u&&u.duration-u.currentTime<1.68&&!u.paused&&this.next(1,!1),this.tempo+=i,d&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var hr=class{constructor(e,i,t){this.hud=e;this.chase=i;let n=this.panel;n.id="photo",n.hidden=!0,n.setAttribute("aria-label","Photo mode"),e.host.append(n);let a=e.input.canvas;a.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.gesture.begin(o)&&(a.setPointerCapture(o.pointerId),a.focus())}},{signal:t});for(let o of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(o,s=>this.gesture.end(s.pointerId),{signal:t});a.addEventListener("pointermove",o=>{if(!this.active)return;let s=this.gesture.move(o);if(!s)return;if(this.gesture.pinching){this.range=J(this.range*Math.exp(s.zoom),.75,45),this.sync();return}let l=s.x/a.clientWidth,d=s.y/a.clientHeight;o.buttons&2||o.shiftKey?(this.pan=J(this.pan-l*this.range*1.4,-12,12),this.lift=J(this.lift+d*this.range,-1.5,15),this.sync()):(this.yaw-=l*5.1,this.pitch=J(this.pitch+d*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),a.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=J(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),n.oninput=o=>{let s=o.target;if(s.dataset.param&&(Object.assign(this,{[s.dataset.param]:+s.value}),this.sync()),s.name==="weather"&&(this.weather=+s.value,this.dirty=!0),s.name==="subject"&&(this.subject=s.checked,this.dirty=!0),s.dataset.effect!==void 0){let l=1<<Number(s.dataset.effect);this.flags=s.checked?this.flags|l:this.flags&~l,this.dirty=!0}},n.onclick=o=>{let s=o.target.closest("button")?.dataset.photo;s==="close"&&this.exit(),s==="capture"&&this.capture(),s==="reset"&&this.open(),s==="grid"&&n.classList.toggle("thirds"),s==="hide"&&this.toggle(),s==="lens"&&n.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;gesture=new Pt;open(){let e=this.panel,i=this.hud,t=i.hints.run.player;i.radio.pause(!0),i.input.clear(),this.gesture.clear(),i.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=J(this.chase.arm,.9,14),this.yaw=this.chase.yaw+this.chase.bias,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let n=(a,o,s,l,d)=>`<label>${a} <input aria-label="${a}" type="range" data-param="${o}" min="${s}" max="${l}" step="${d}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${H[i.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${n("Distance","range",.75,45,.05)}${n("Height","lift",-1.5,15,.05)}${n("Pan","pan",-12,12,.05)}
    ${n("Field of view","fov",20,96,1)}${n("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${Ot.map((a,o)=>`<label>${a}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),i.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let i=e.dataset.param,t=this[i];e.value=String(t),e.nextElementSibling.textContent=i==="fov"?t+"\xB0":i==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.gesture.clear();let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=he(11,"Orbit")+he(6,"Out")+he(7,"In")+he(2,"Save")+he(3,"Hide")+he(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Pinch to zoom. Tap to show controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(j(e.edge,1)||j(e.edge,9)){this.exit();return}j(e.edge,2)&&this.capture(),j(e.edge,3)&&this.toggle(),j(e.edge,8)&&this.open(),j(e.edge,5)&&this.panel.classList.toggle("with-lens"),j(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||si(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=J(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=J(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=J(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=J(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,i,t,n){let a=e.rider,o=Math.cos(this.yaw),s=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),d=a[c.x]-s*l+o*this.pan,u=a[c.z]+o*l+s*this.pan,g=a[c.y]+this.lift+this.range*Math.sin(this.pitch),m=e.frame(d,g,u,this.yaw,this.pitch,i,this.fov*Math.PI/180,Math.max(27,this.range*2));return m[40]=[t,0,.6,.48,1][this.weather],m[41]=[n,0,0,1,0][this.weather],m[42]=m[43]=0,m}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,i=t=>{let n=this.panel.querySelector("[role=status]");n&&(n.textContent=t)};i("Printing\u2026"),e.toBlob(t=>{if(!t){i("Could not save this frame.");return}let n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download="prism-bay-"+Date.now()+".png",a.click(),i("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(n),6e3)},"image/png")}};function $a(){return!document.querySelector("meta[name=afterglow-offline]")||!("serviceWorker"in navigator)?"":'<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download\u2026</p><button id="pack-city" disabled>Download city + radio</button>'}function Ia(r){let e=r.querySelector("#pack-status"),i=r.querySelector("#pack-city");if(!e||!i)return;let t=!1;function n(o){t=o,i.disabled=!1,e.textContent=o?"All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.":"Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.",i.textContent=o?"Remove offline download":"Download city + radio"}async function a(o){let s=i,l=e;s.disabled=!0;let d=()=>{s.disabled=!1,l.textContent="The offline download is unavailable. Check the connection and free space, then try again."},u=setTimeout(d,12e3),g=new MessageChannel;try{let m=await navigator.serviceWorker.ready;if(!m.active||!s.isConnected){clearTimeout(u);return}g.port1.onmessage=({data:f})=>{clearTimeout(u),f.done?(u=setTimeout(d,6e4),l.textContent="Saving Prism Bay  \u2022  "+f.done+" / "+f.total):(g.port1.close(),f.error?d():n(f.ready))},m.active.postMessage(o,[g.port2])}catch{clearTimeout(u),d()}}i.onclick=()=>{e.textContent=t?"Removing the offline copy\u2026":"Preparing the city\u2026",a(t?"pack-clear":"pack-save")},a("pack-status")}function Ba(r){let e=(t,n,a)=>`<i data-pad="${t}" style="left:${n/3.8}%;top:${a/2.1}%">${Y(t)}</i>`,i=t=>`<span>${Y(r.pad(t))} ${t}</span>`;return`<div class="diagram">
  <div>${i("manual")}${i("slide")}<span>${Y(10)} Skate</span><span>${Y(8)} Map</span></div>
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
  <div>${i("boost")}${i("special")}<span>${Y(11)} Look</span><span>${Y(9)} Menu</span></div>
 </div><div class="face-guide">${i("jump")}${i("spin")}${i("grab")}${i("flip")}</div>`}function Ha(r,e){for(let i of r.querySelectorAll("[data-pad]")){let t=+i.dataset.pad;if((e.edge|e.released)&1<<t&&i.classList.toggle("down",j(e.bits,t)),t===10||t===11){let[n,a]=t===10?[e.x,e.y]:[e.rx,e.ry],o=n*32+"% "+a*32+"%";i.style.translate!==o&&(i.style.translate=o)}}}var Dt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore","Switchback"],Ua=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Fe=r=>Math.floor(r).toLocaleString("en-US");var us={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Ae=r=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${us[r]}"/></svg>`,yt=r=>Te("../art/skater-"+r+".webp"),Ga=(r,e)=>r.style.transform="scaleX("+J(e,0,1)+")";function pe(r,e){r.textContent!==e&&(r.textContent=e)}var fs=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function ps(){return fs.map(r=>{let e=ze[r],i=r==="boost"?Ae("bolt"):r==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${r}" aria-label="${e.title}">${i}<span>${e.touch}</span></button>`}).join("")}var ms=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],ur=class{constructor(e,i,t,n,a){this.host=e;this.input=i;this.radio=t;this.hints=n;this.atlas=a;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${ms.map(([o,s,l])=>`<button title="${s}" aria-label="${s}" id="btn-${o}" data-cmd="${l}">${Ae(o)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><small id="split" hidden></small><i id="job-command" aria-hidden="true">${Y(13)}</i></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b><i id="map-command" aria-hidden="true">${Y(8)}</i>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick" aria-label="Push up to skate, pull back to brake and move sideways to steer"><b></b><i>Auto</i></div>
    <div class="touch-actions">${ps()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let s=o.target.closest("[data-cmd]")?.dataset.cmd;s&&(i.unlock(),i.command(s))},this.el.querySelectorAll("[data-touch]").forEach(o=>i.touchButton(o,o.dataset.touch)),i.joystick(this.fields.stick),i.holdReset(this.fields["touch-reset"],()=>!n.run.event&&!n.tracing),t.song=o=>this.record(o),n.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,i=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||i.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?Y(9):Ae("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",i.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,i.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,i.touchOpacity/100)))),this.fields.avatar.src=yt(e.active),this.host.classList.toggle("contrast",i.contrast),this.host.classList.toggle("reduce",i.reduced),this.fields["btn-sound"].innerHTML=Ae(this.radio.muted?"mute":"sound")}record(e){let i=this.fields["on-air"];i.hidden=!1,this.musicTimer=3.72,i.querySelector("img").src=Te("../art/"+ke[e].art),i.querySelector("strong").textContent=ke[e].title}notice(e,i=3){pe(this.fields.notice,e),this.timer=i,this.fields.notice.hidden=!1}pop(e,i=!1){let t=this.fields.combo;t.hidden=!1,t.className=i?"lost":"",pe(t,e),this.hitTimer=1.05,t.getAnimations().forEach(n=>{n.currentTime=0,n.play()})}onZone(e,i=!1){pe(this.fields.district,H[e].name),this.zone=e,i||this.notice("Now skating  /  "+H[e].name,2.45)}guide(e){let i=this.hints.run,t=i.event,n=this.touch?"touch":this.input.device,a=this.input.layout,o=s=>a.prompt(s,n);return this.input.changingDistance?(this.input.gamepad?Y(11)+" \u2195   ":"")+"Follow distance   "+(4.85+this.input.zoom).toFixed(2)+" m":t?.kind===11&&i.player.settings.hints&&!i.state[B.best_chain]?this.touch?"Tap Grab to start your line":o("grab")+" Grab to start your line":this.touch?i.player.settings.hints?i.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&i.guide&&i.approach()&&e[c.speed]<2?i.guide.note:this.hints.near>=0?"Tap Remix to light this wall":this.hints.tracing?"Tap + Gate to mark your route":t?.kind===8?"Jump on the pulse":t?.goal===3&&e[c.mode]!==4?"Hold Manual   \u2022   Steer to balance":t?.goal===4&&e[c.mode]!==3?"Jump along a wall to ride it":t?.goal===5?"Hold Slide while moving":t?.goal===7?"Build Flow   \u2022   Hold Boost":(t?.goal===2||t?.goal===14)&&e[c.mode]!==2?"Hold Grind near a rail":t?.goal===8&&e[c.mode]!==4?"Hold Manual to link tricks":t?.goal===9?"Slide from Jump to a trick":!t&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":!t&&this.hintTime<10?"Swipe to look   \u2022   Pinch to zoom":"":"":this.hints.near>=0?o("remix")+" Remix wall "+He(this.hints.near+1):this.hints.tracing?o("gate")+" Drop gate   \u2022   "+(n==="xbox"?o("pause")+" Routes":"<kbd>U</kbd> Edit route"):i.player.settings.hints?e[c.mode]===6?o("jump")+" Pull up":i.pending?(n==="xbox"?a.movement(n)+" \u2191":a.direction("push"))+" Push off to start the clock":i.guide&&i.approach()&&(e[c.speed]<2||i.state[B.elapsed]-i.state[B.last_touch]<6)?i.guide.note:t?.kind===8?o("jump")+" Jump on the pulse":t?.goal===3?o("manual")+" Hold for manual    "+(n==="xbox"?a.movement(n):a.direction("left")+" "+a.direction("right"))+" Balance":t?.goal===4&&e[c.mode]!==3?o("jump")+" Jump along a wall to ride it":t?.goal===8&&e[c.mode]!==4?o("manual")+" Hold to link tricks on the ground":t?.goal===9?o("jump")+" Jump   "+o("grab")+" Grab   "+o("flip")+" Flip":t?.goal===7?"Build Flow, then hold "+o("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+o("grind")+" for assist":t?.goal===5?o("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?o("jump")+" Jump off   "+o("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?a.movement(n)+" Skate   "+o("jump")+" Jump   "+(n==="xbox"?o("grab")+" Grab   "+o("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?o("jump")+" Jump twice   "+o("grab")+" Grab   "+o("spin")+" Spin":this.hintTime<18?o("flip")+" Flip   "+o("special")+" Special   "+o("boost")+" Boost":this.hintTime<26?o("map")+" Map   "+o("reset")+" Reset   "+o("pause")+" Menu":"":""}draw(e,i,t,n,a,o){if(this.el.hidden=this.hide,this.hide)return;let s=this.fields,l=this.hints,d=l.run,u=this.radio,g=d.player,m=d.event,f=e[c.high_flow]>0,p=d.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,s["on-air"].hidden=this.musicTimer<=0||this.touch||!!m,s.stick.classList.toggle("cruising",this.input.cruising),s["touch-reset"].classList.toggle("marked",!!l.practice),s["job-command"].hidden=!!m||l.tracing,s["touch-e"].hidden=l.near<0,s["touch-p"].hidden=!l.tracing,s.notice.hidden=this.timer<=0,s.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(Dt[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+Fe(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],Ga(s.tank,e[c.flow]*.01),pe(s.drive,f?"On fire":"Flow"),s.tank.classList.toggle("full",f),pe(s.percent,Math.floor(e[c.flow])+"%"),pe(s.score,Fe(e[c.bank])),pe(s.speed,String(Math.round(e[c.speed]*3.6))),pe(s.style,e[c.boosted]?"Boost":Ua[e[c.mode]]),s.chain.hidden=e[c.combo]<=0,s.chain.hidden||(pe(s.pot,Fe(e[c.combo])),pe(s.multi,"\xD7"+e[c.multiplier].toFixed(2)),pe(s.move,Dt[e[c.last]]+"  +"+Fe(e[c.award])),Ga(s.timer,e[c.expiry]/(2.25*e[c.tolerance]))),s.balance.hidden=![2,4].includes(e[c.mode])||g.settings.autoBalance,s.balance.hidden||(s.balance.querySelector("i").style.left=J(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(s.radar,e,55,i[36],-1,l.pin),s.compass.style.transform="rotate("+-i[36]+"rad) translateY(-415%) rotate("+i[36]+"rad)",this.mapWait=.08);let b=ye[g.stage];if(m?(pe(s.task,m.kind===11?p[B.best_chain]?"\u221E   "+oi(Math.floor(p[B.elapsed])):"\u221E   Open line":oi(p[B.limit]-p[B.elapsed])+(d.pending?"  /  Ready":"")),pe(s.mission,m.title),pe(s["job-info"],d.describe()),s.job.classList.toggle("urgent",m.kind!==11&&p[B.limit]-p[B.elapsed]<10)):(pe(s.task,l.tracing?"Recording":b?"Story  "+He(g.stage+1)+" / 52":"Afterparty"),pe(s.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):b?.title||"Free roam"),pe(s["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),s.job.classList.remove("urgent")),s.split.hidden=!m||d.gapUntil<=p[B.elapsed],s.split.hidden||(s.split.classList.toggle("ahead",d.gap<=0),pe(s.split,(d.gap>0?"+":"\u2212")+Math.abs(d.gap).toFixed(2)+"s  /  ghost")),s.pulse.hidden=m?.kind!==8,!s.pulse.hidden){let M=p[B.elapsed]*p[B.rhythm]/60%1;s.pulse.querySelector("span").style.transform="scale("+(2.1-M*1.1)+")",s.pulse.classList.toggle("lit",M>.78||M<.22)}let h=d.approach(),y=h||l.target;if(s.arrow.classList.toggle("via",!!h),s.arrow.hidden=!y,y){let[M,L,x]=y,T=_r(Math.atan2(M-e[c.x],e[c.z]-x)-i[36]),$=Math.hypot(M-e[c.x],x-e[c.z]),I=L===-1?x<-475&&x>-675&&M>-110&&M<110?16:0:L,R=ba(i,M,I+3.55,x),k=R.w>0&&R.x>.17&&R.x<.81&&R.y>.14&&R.y<.79;s.arrow.style.left=(k?R.x:J(.5+T*.31,.12,.88))*100+"%",s.arrow.style.top=(k?Math.max(.13,R.y-.045):.29)*100+"%",s.arrow.querySelector("b").style.transform="rotate("+(k?Math.PI:T)+"rad)",pe(s.arrow.querySelector("span"),(h?"Via  ":"")+Math.round($)+" m"+(L>=0&&L>e[c.y]+3?" \u2191":""))}let v=this.guide(e);v!==this.state&&(s.hint.innerHTML=v,this.state=v),s.hint.hidden=!v,s.stats.hidden=!this.profile,this.profile&&pe(s.stats,`${a}  /  ${n} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${d.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]} \u2022 cam ${(4.85+this.input.zoom).toFixed(2)} m`)}};var ja=()=>new URL("../",import.meta.url).href,G=(r,e,i="")=>`<button class="${i}" data-act="${r}">${e}</button>`;function nt(r,e,i,t){return`<label class="pref">${r}<select data-select="${t}" aria-label="${r}">${e.map((n,a)=>`<option value="${a}" ${i===a?"selected":""}>${we(n)}</option>`).join("")}</select></label>`}function De(r,e){return`<div class="head-row"><h2>${r}</h2><p>${e}</p></div>`}function gs(r){let e=r.detail,i=a=>a.toFixed(1)+" m",t=[["Distance",i(e.distance)],["Top speed",Math.round(e.speed)+" km/h"],["Air time",e.air.toFixed(2)+" s"],["Jumps",e.jumps],["Landings",e.landings],["Bails",e.falls],["Grinding",i(e.grind)],["Manuals",i(e.manual)],["Wall rides",i(e.wall)],["Boost",i(e.boost)],["Air tricks",e.tricks],["Distinct moves",e.styles]],n=r.splits.map((a,o)=>{let s=r.previous[o],l=a-s,d=Number.isFinite(s)?(l<0?"\u2212":"+")+Math.abs(l).toFixed(2)+" s":"\u2014";return"<tr><td>"+He(o+1)+"</td><td>"+mt(a)+'</td><td class="'+(l<0?"gain":"")+'">'+d+"</td></tr>"}).join("");return'<details class="breakdown"><summary>Run breakdown'+(n?" & gate times":"")+"</summary><dl>"+t.map(([a,o])=>"<div><dt>"+a+"</dt><dd>"+o+"</dd></div>").join("")+"</dl>"+(n?"<table><thead><tr><th>Gate</th><th>Time</th><th>vs best</th></tr></thead><tbody>"+n+"</tbody></table>":"")+"</details>"}function Na(r,e,i){let t=e.data,n=ve[r.speaker],a=t.records[r.id],o=!!i,s=i?.win,l=r.index<0,d=r.index===51&&s,u=r.kind===11,g=r.seconds*([1.55,1,.8][e.settings.difficulty]||1),m=or(r.zone,r.gates[0]?.[4])?.note??(r.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Ni[r.kind]),f=o?s?d?"Festival live!":i.personal?"Personal best":u?"Line banked":"Delivered":"Try another line":l?"Local event":r.chapter===7?"Finale":"Chapter "+(r.chapter+1)+" / "+_t[r.chapter][0];return`<article class="conversation" style="--d:${H[r.zone].color}">
  <div class="caller"><img src="${yt(r.speaker)}" alt=""><b>${n.name}</b></div>
  <div class="call">
   <span class="eyebrow">${f}</span>
   <h2>${we(r.title)}</h2>
   <p class="talk">${s?we(r.ending):o?we(i.why)+". "+we(m):we(r.line)}</p>
   ${o?`<div class="results">${[["Time",mt(i.elapsed)],["Score",Fe(i.score)],["Chain",String(i.chain)],["Rep","+"+i.rep]].map(([p,b])=>`<div>${p}<strong>${b}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${H[r.zone].name}  /  ${ei[r.kind]}  /  ${u?"No time limit":oi(g)}</b>
   <strong>${ti(r)}</strong>${r.line===m?"":"<p>"+m+"</p>"}</div>`}
   ${o?gs(i):""}
   ${a?`<p class="pb">Best  \u2022  ${u?a.chain+" moves   /   ":""}${mt(a.time)}   /   ${Fe(a.score)} pts   /   ${ve[a.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&s&&!l&&ye[e.stage]?G("next","Next call \u2192","main-action"):""}
   ${G("start",o?"Retry":"Start ride \u2197",!s||l?"main-action":"soft")}
   ${a&&r.gates.length&&r.kind!==5?G("ghost","Race ghost"):""}
   ${G("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function Oa(r){let e=(a,o,s)=>{let l=ze[a],d=it.includes(a)?r.keys(a):l.label;return[o??l.title,d,Y(r.pad(a)),s??l.touch]},t=[["Push / brake",r.key("push")+" / "+r.key("brake"),Y(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance",r.key("left")+" / "+r.key("right"),Y(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",Y(11),"Swipe"],["Camera distance","Scroll",Y(8)+" + "+Y(11)+" \u2195","Pinch"],e("jump","Jump twice / kick off"),e("boost","Boost with Flow"),e("slide","Drift / slide"),e("manual","Manual"),["Quick 180",r.key("brake")+" + "+r.key("slide"),Y(10)+" \u2193 + "+Y(r.pad("slide")),"Stick \u2193 + Slide"],e("grind","Grind assist"),e("grab"),e("spin"),e("flip"),e("special"),e("reset","Retry / respawn","\u21BB"),e("remix","Paint / studio"),["Practice mark","P",Y(8)+" + "+Y(3),"Hold \u21BB"],e("map"),e("story","Story call"),e("gate","Drop a gate"),["Change track","[ / ]",Y(14)+Y(15),"Settings"],e("pause")].map(a=>`<tr>${a.map(o=>"<td>"+o+"</td>").join("")}</tr>`).join(""),n=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return De("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${t}</tbody></table>
 ${G("remap","Remap controls \u2197","remap-link")}
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Pinch with two fingers to zoom. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${Ba(r)}
 <p>Use ${Y(r.pad("grind"))} for extra rail assist and ${Y(r.pad("reset"))} to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Practice marks</h3><p>Mark an approach in free roam, then use Reset to retry at the same speed. The Ride menu can move or clear your mark. Starting a job, recording a route or traveling clears it.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${n.map((a,o)=>`<tr><td>${a}</td>${[1,9,17,25].map(s=>"<td>"+Dt[s+o]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((a,o)=>`<tr><td>${a}</td>${[0,1,2,3].map(s=>"<td>"+Dt[43+o*4+s]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function Va(r){let e=r.data,i=_e.reduce((o,[s])=>o+rt(s).filter((l,d)=>vt(s,d)<=r.rep).length,0),t=[["Story calls",r.stage+" / 52"],["Side events",Ke.filter(o=>e.records[o.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",r.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",i+" / "+Pa],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Fe(e.best)],["Points banked",Fe(e.total)]],n=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",r.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",r.lights.every(o=>o===7),"Light every wall"],["Selector",r.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],a=Object.keys(e.records).reverse().map(o=>{let s=e.records[o],l=ye.find(u=>u.id===o)||Ke.find(u=>u.id===o);return`<tr><td>${o.startsWith("endless-")?"\u221E "+H[+o.slice(8)].name+" \u2022 "+Fe(s.chain)+" moves":l?we(l.title):"Custom line"}</td><td>${ve[s.skater]?.nick||"Local"}</td><td>${mt(s.time)}</td><td>${Fe(s.score)}</td></tr>`}).join("");return De("Your record",r.rep+" rep   /   "+(r.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,s])=>`<div><span>${o}</span><b>${s}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${n.map(([o,s,l])=>`<div class="${s?"won":""}"><b>${s?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${a?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${a}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function Wa(r,e,i){let t=r.settings,n=(l,d,u,g,m=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${u}" max="${g}" step="${m}" value="${t[d]}" data-set="${d}"><b>${t[d]}</b></span></label>`,a=(l,d)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[d]?"checked":""} data-set="${d}"></label>`,o=(l,d,u)=>nt(l,u,Number(t[d]),"set-"+d),s=ke[e.index];return De("Settings",i+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${o("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${o("Rail assist","assist",["Manual only","Standard","Wide"])}
 ${a("Automatic balance","autoBalance")}
 ${a("Control hints","hints")}
 ${a("Touch controls","touch")}
 ${a("Touch auto-push","autoPush")}
 ${a("Right-hand joystick","stickRight")}
 ${n("Touch size (%)","touchScale",85,115,5)}
 ${n("Touch opacity (%)","touchOpacity",35,100,5)}
 ${n("Steering response","steering",.4,1.6,.05)}
 ${n("Camera sensitivity","sensitivity",.3,2.5,.1)}
 ${n("Stick dead zone (%)","deadzone",4,38)}
 ${a("Controller vibration","vibration")}
 ${a("Invert camera tilt","invert")}
 ${G("remap","Remap controls \u2197","remap-link")}
 <h3>Display</h3>
 ${o("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${nt("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${G("reload","Save & reload")}</div>
 ${a("Edge smoothing (Medium and up)","smoothing")}
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${n("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${n("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${Ot.map((l,d)=>`<label class="pref">${l}<input type="checkbox" data-fx="${d}" ${t.effects&1<<d?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${a("Reduce motion","reduced")}
 ${a("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${Te("../art/"+s.art)}" alt=""><div><b>${s.title}</b><p>${s.genre}</p>
 <div class="row">${G("previous",Ae("back"))}${G("mute",Ae(e.muted?"mute":"sound"))}${G("skip",Ae("next"))}${G("auto","Auto DJ")}</div></div></div>
 ${n("Music","volume",0,100)}${n("Sound effects","fx",0,100)}
 ${nt("Track",ke.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${G("fullscreen","Fullscreen")}${G("profiler","Telemetry")}${G("backup","Export save")}${G("restore","Import save")}${G("defaults","Defaults")}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Ghost recordings stay on this device.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${G("restoreCancel","Keep current save")}${G("restoreApply","Replace & reload")}</div></div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p>${$a()}</div>
 </div>`}function qa(r){let e=t=>t.map(n=>{let a=Hi(n),o=`<button data-act="key-${n}" aria-label="${a} keyboard">${r.key(n)}</button>`,s;if(n in Rt)s=Y(10)+" "+Rt[n].axis;else{let l=n,d=Y(r.pad(l));s=n==="map"||n==="remix"?d:`<button data-act="pad-${n}" aria-label="${a} controller">${d}</button>`}return`<div class="bind-row"><strong>${a}</strong>${o}<div>${s}</div></div>`}).join(""),i=(t,n)=>`<section><div class="bind-head"><h3>${t}</h3><span>Key</span><span>Xbox</span></div>${e(n)}</section>`;return De("Remap controls","Changes save on this device")+`
 <div class="bind-info"><p id="bind-status" role="status">Pick a key or an Xbox button, then press its replacement. Occupied slots swap.</p>
 <button data-act="cancelbind" hidden>Cancel</button></div>
 <div class="columns bind-grid">
 ${i("Skating",["push","brake","left","right","jump","boost","slide","manual"])}
 ${i("Style & city",["grab","spin","flip","special","grind","reset","remix","map"])}
 </div><p>Arrow keys, stick directions, touch controls and menu shortcuts stay the same. Reserved buttons have no box.</p>
 <div class="row bind-actions">${G("bound","Done","main-action")}${G("unbind","Restore controls")}</div>`}var fr=class{constructor(e,i,t){this.box=e;this.input=i;this.save=t}box;input;save;pending;status(e){let i=this.box.querySelector("#bind-status");i&&(i.textContent=e)}cancel(e="Assignment canceled."){if(!this.pending)return;this.pending=void 0,this.input.captureKey=void 0,this.box.querySelector(".listening")?.classList.remove("listening");let i=this.box.querySelector("[data-act=cancelbind]");i&&(i.hidden=!0),this.status(e)}set(e){let i=this.pending;if(!i)return;let t=this.input.layout.assign(i.id,e);if(!t){this.status(i.kind==="key"?"Reserved key. Try another key or press Esc to cancel.":"Pick A, B, X, Y, a shoulder button, a trigger or a stick click. Menu cancels.");return}this.cancel(),this.save(t),this.status(Hi(i.id)+" saved.")}action(e,i){if(this.cancel(),e==="unbind"&&(this.save(ft()),this.status("Original controls restored.")),e!=="key"&&e!=="pad")return;let t=it.find(n=>n===i);t&&(this.pending={kind:e,id:t},this.box.querySelector('[data-act="'+e+"-"+t+'"]')?.classList.add("listening"),this.box.querySelector("[data-act=cancelbind]").hidden=!1,this.status(Hi(t)+" \xB7 "+(e==="pad"?"Press an Xbox button. Menu cancels.":"Press a key. Esc cancels.")),this.input.captureKey=n=>{n==="Escape"?this.cancel():e==="key"&&this.set(n)})}poll(e){if(!this.pending)return!1;if(j(e.edge,9)||j(e.edge,8)||this.pending.kind==="key"&&j(e.edge,1))this.cancel();else if(this.pending.kind==="pad"){for(let i=0;i<16;i++)if(j(e.edge,i)){this.set(i);break}}return!0}};function Za(r,e){let i=r.hints.run,t=i.player,n=i.event,a=t.stage,o=ye[a],s=n||o||Ke[e*15],l=r.hints.practice,d=H[e];return De("On hold",d.name+"   /   "+d.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${d.color}"><img src="${yt(t.active)}" alt=""><b>${ve[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${n?"In progress":o?"Next story call   /   "+He(a+1):"Afterparty  /  Local event"}</span>
  <h2>${we(s.title)}</h2><p>${H[s.zone].name}   \u2022   ${ti(s)}</p>
  <div class="row">${G("resume","Resume \u2197","main-action")}${n?G("restart","Retry")+G("quit","Leave event"):G(o?"next":"local","View call")}${!n&&!r.hints.tracing?G("endless","Endless Flow"):""}</div>
  <div class="ride-tip"><h3>${i.guide?"Suggested approach":"Locals say"}</h3><p>${i.guide?.note??d.guide}</p></div>
  ${!n&&!r.hints.tracing?'<div class="row practice">'+G("mark",l?"Move practice mark":"Set practice mark")+(l?G("reset","Retry line")+G("unmark","Clear mark"):"")+"</div>":""}
  <div class="row">${G("help","Controls")}${l?"":G("reset","Respawn")}${G("photo","Photo mode")}${G("fullscreen","Fullscreen")}<a class="btn" href="${ja()}">Exit to site \u2197</a></div>
  </div></div>`}function Qa(r,e){let i=H[e],t=r.hints.run.player,n=t.lights[e];return De(i.name,i.local+"   /   "+i.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(a=>a<0?"<div></div>":`<button style="--d:${H[a].color}" data-act="zone-${a}" aria-pressed="${a===e}">${H[a].name}</button>`).join("")}</div>
  <p>${i.bio}</p><p class="map-progress">${t.data.chips.filter(a=>Math.floor(a/18)===e).length}/18 chips   \u2022   ${Ke.filter(a=>a.zone===e&&t.data.records[a.id]).length}/15 local events</p>
  <div class="row">${G("warp",r.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?G("pier","Breakwater \u2197"):""}${G("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${ri[e].map((a,o)=>G("pin-"+o,(n&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(a[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function Ka(r,e,i,t){let n=t?Ke.filter(a=>a.zone===e):ye.filter(a=>a.chapter===i);return De("Dispatch",He(r.stage)+" / 52 story calls   \u2022   "+Ke.filter(a=>r.data.records[a.id]).length+" / 105 local events")+`<div class="row shelf">${G("story","Story",t?"":"on")}${G("side","Local events",t?"on":"")}
 ${t?nt("District",H.map(a=>a.name),e,"events"):nt("Chapter",[..._t.map(([a],o)=>o+1+"   "+a),"8   The festival"],i,"chapter")}</div>
 <div class="jobs">${n.map(a=>{let o=r.data.records[a.id];return`<button data-act="job-${a.id}" ${!t&&a.index>r.stage?"disabled":""}>
   <img src="${yt(a.speaker)}" alt=""><span><small>${ei[a.kind]}   /   ${H[a.zone].name}</small><strong>${we(a.title)}</strong></span>
   <span class="description">${ti(a)}</span><b>${o?"\u2605 "+mt(o.time):!t&&a.index>r.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function Ya(r,e,i){let t=r.active,n=ve[t],a=_e[e][0],o=r.data.outfits[t]?.[a],s=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Ae("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,d)=>`<button data-act="focus-${d}" aria-pressed="${d===i}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Ae("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${n.name}</h2><span>${n.role}   /   ${r.rep} rep</span></div>
   <p>\u201C${n.line}\u201D</p>
   <div class="faces">${ve.map((l,d)=>`<button data-act="skater-${d}" aria-pressed="${t===d}" aria-label="${l.name}" title="${l.name}"><img src="${yt(d)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${n.stats.map((l,d)=>`<div>${s[d]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${nt("Customize",_e.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${rt(a).map((l,d)=>{let u=Ur(a,d),g=vt(a,d);return`<button title="${l}${g>r.rep?" \u2022 "+g+" rep":""}" aria-label="${l}" data-act="wear-${d}" aria-pressed="${d===o}" ${g>r.rep?"disabled":""} style="${u?"background:"+di(u):""}">${u?"":l}${g>r.rep?"<span>"+g+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":rt(a)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${G("resume","Skate \u2197","main-action")}${G("factory","Original fit")}${G("patch","My print")}</div>
  </div></div>`}function Xa(r){let e=r.hints,i=e.run.player,t=e.tracing&&e.draft.length;return De("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${Ii("gate",r.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?G("resume","Keep marking \u2197","main-action")+G("remove","Undo gate")+G("cancel","Discard"):G("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${i.data.courses.length+1}"></label>
 ${nt("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${G("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${G("import","Load route")}${G("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${i.data.courses.map((n,a)=>{let o=Vi(n);return`<div class="saved-line"><strong>${we(n.name)}</strong><span>${ei[n.kind]} \u2022 ${o.gates.length} gates \u2022 ${n.seconds}s</span><div class="row">${G("run-"+a,"Ride")}${G("code-"+a,"Share")}${G("delete-"+a,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var fi=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],pr=class{constructor(e,i){this.hud=e;this.host=i;this.box=e.dialog,this.player=e.hints.run.player,this.capture=new fr(this.box,e.input,t=>{this.player.data.layout=t,this.host.set(),this.show("Controls",!0)}),this.box.onclick=t=>{let n=t.target.closest("[data-act]");if(n){this.act(n.dataset.act,n);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let n=t.target;n.dataset.select&&this.select(n.dataset.select,+n.value)},this.box.oninput=t=>{let n=t.target;if(n.dataset.fx!==void 0){let o=1<<Number(n.dataset.fx),s=this.player.settings;s.effects=n.checked?s.effects|o:s.effects&~o,this.host.set()}let a=n.dataset.set;if(a){let o=n.type==="checkbox"?n.checked:+n.value;Object.assign(this.player.settings,{[a]:o}),n.nextElementSibling&&(n.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new qi;capture;back="Settings";incoming;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.capture.cancel(),this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let i=this.box.querySelector("#model")?.getBoundingClientRect();if(i&&i.width&&i.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),n=Math.max(0,t.top-i.top),a=i.height-Math.max(0,i.bottom-t.bottom);e.style.cssText=`top:${i.top}px;left:${i.left}px;width:${i.width}px;height:${i.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${n}px,100% ${n}px,96% ${Math.max(n,a)}px,0% ${Math.max(n,a)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,i=!1){if(this.busy)return;this.capture.cancel(),this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),i||(this.confirmation="");let t=this.box.querySelector(".menu-body"),n=t&&i?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.incoming=void 0,this.tab=e,this.mapPin=this.painting=void 0;let a=i&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,s="";switch(e){case"Ride":s=Za(this.hud,this.playerZone);break;case"Map":s=Qa(this.hud,this.zone);break;case"Jobs":s=Ka(o,this.zone,this.chapter,this.side);break;case"Crew":s=Ya(o,this.slot,this.zoom);break;case"Studio":s=De("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+H[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":s=Xa(this.hud);break;case"Records":s=Va(o);break;case"Settings":s=Wa(o,this.hud.radio,this.host.renderer());break;case"Help":s=Oa(this.hud.input.layout);break;case"Controls":s=qa(this.hud.input.layout);break;case"Call":s=Na(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${Te("../art/ac.webp")}">
   <nav aria-label="Game menu">${fi.map(u=>`<button data-act="tab-${u}" aria-pressed="${u===(e==="Controls"?this.back:e)}">${u}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Ae("close")}</button>
  </div><div class="menu-body" data-page="${e}">${s}</div><footer class="pad-guide"></footer></div>`;let l=u=>this.box.querySelector(u);if(e==="Controls"&&l(".menu-body").before(l(".bind-info")),l(".menu-body").scrollTop=a,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Settings"&&Ia(this.box),e==="Crew"){let u=l("#model"),g,m=0,f=0;u.onpointerdown=p=>{g!==void 0||p.button!==0||(g=p.pointerId,u.setPointerCapture(g),m=p.clientX,f=p.clientY)},u.onpointermove=p=>{g===p.pointerId&&(this.angle-=(p.clientX-m)*Math.PI*1.8/u.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(p.clientY-f)*.006)),m=p.clientX,f=p.clientY)},u.onlostpointercapture=()=>{g=void 0},u.onkeydown=p=>{p.code.startsWith("Arrow")&&(p.preventDefault(),p.stopPropagation(),p.code==="ArrowLeft"&&(this.angle-=.17),p.code==="ArrowRight"&&(this.angle+=.17),p.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),p.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let u=this.markers.near,g=o.data.murals[u]||o.data.designs.at(-1)||Xi(this.playerZone);this.painting=Ea(l("#ink-panel"),g,o.data.designs,u,m=>{this.host.print(m,u),this.close()})}this.mode(this.hud.input.device),this.canvas();let d=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(i&&n>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let u=l(".menu-body").querySelectorAll("button,input,select,textarea")[n];u&&!u.matches(":disabled")&&u.focus({preventScroll:!0})}else e==="Controls"?i||Ye(l(this.hud.input.gamepad?"[data-act=pad-jump]":"[data-act=key-push]")):this.hud.input.gamepad?ni(l(".menu-body")):i||d?.focus({preventScroll:!0});i&&e==="Controls"&&(l(".menu-body").scrollTop=a)}mode(e){if(this.box.dataset.device=e,!this.open)return;let i=this.box.querySelector("[data-pen-help]");i&&(i.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),n=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&n){let a=this.tab==="Studio"?he(11,"Aim")+he(7,"Draw")+he(2,"Undo")+he(3,"Save"):this.tab==="Crew"?he(11,"Rotate")+he(3,"Zoom"):this.tab==="Map"?he(11,"Aim")+he(2,"Pin"):he(11,"Scroll");t.innerHTML=he(4,"")+he(5,"Tabs")+a+he(0,"Select")+he(1,"Back"),n.contains(document.activeElement)||(this.tab==="Controls"?Ye(n.querySelector("[data-act=pad-jump]")):ni(n))}}navigate(e){if(this.busy||!this.open||this.capture.poll(e)||this.board.navigate(e))return;if(j(e.edge,9)||j(e.edge,1)){this.tab==="Controls"&&j(e.edge,1)?this.show(this.back):this.tab==="Call"&&j(e.edge,1)?this.show("Jobs"):this.close();return}if(j(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(j(e.edge,4)||j(e.edge,5)){let n=j(e.edge,4)?-1:1,a=this.tab==="Call"?"Jobs":this.tab==="Controls"?this.back:this.tab;this.show(fi[(fi.indexOf(a)+fi.length+n)%fi.length]);return}let i=this.box.querySelector(".menu-body");if(this.tab==="Help"&&Ha(i,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),j(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[n,a]=this.mapPin.move(e.rx,e.ry,e.dt);if(j(e.edge,2)){let o=H[this.zone];this.markers.setPin(o.x+(n-.5)*288,-1,o.z+(a-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else La(i,e.ry,e.dt);let t=document.activeElement;if(j(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}si(i,e)}map(){let e=this.box.querySelector("canvas"),i=H[this.zone],t=this.zone,n=this.hud.atlas;this.mapPin=Zi(e),e.onclick=a=>{let o=e.getBoundingClientRect();this.markers.setPin(i.x+((a.clientX-o.x)/o.width-.5)*288,-1,i.z+((a.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",n.city.load(t).then(()=>{e.isConnected&&(n.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,i){this.event=e,this.result=i,this.show("Call")}next(){let e=ye[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,i){let t=this.player.settings;if(e==="chapter"&&(this.chapter=i,this.show("Jobs")),e==="events"&&(this.zone=i,this.show("Jobs")),e==="slot"){this.slot=i;let n=_e[i][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(n)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(n)?2:["boots","wheels"].includes(n)?3:0,this.angle=["graphic","bag"].includes(n)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(i),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=i!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][i],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:i}),this.host.set())}async act(e,i){if(this.busy)return;let t=this.hud,n=this.markers,a=this.player,o=a.data,s=this.run,l=t.radio,[d,u]=e.split("-"),g=+u,m=f=>this.box.querySelector(f);if(d==="tab"){this.show(u);return}if(d==="remap"){this.back=this.tab==="Help"?"Help":"Settings",this.show("Controls");return}if(this.tab==="Controls"){if(d==="bound"){this.show(this.back);return}this.capture.action(d,u)}if(d==="job"){let f=Oi.find(p=>p.id===e.slice(4));f&&(f.index<0||f.index<=a.stage)&&this.call(f);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(d)){let f=o.courses[g],p=m("output"),b=m("textarea");if(d==="record"){n.tracing=!0,n.draft=[],n.practice=void 0,s.event=void 0,n.add(s.k.rider),this.close();return}if(d==="run"){this.call(Vi(f));return}if(d==="code"){b.value=Qi("line",f),b.select(),p.textContent="Share this code to send your route.";return}if(d==="copy"){if(!b.value){p.textContent="Choose Share on a saved line first.";return}b.select();try{await navigator.clipboard.writeText(b.value),p.textContent="Route code copied."}catch{p.textContent="Use Copy on the selected code."}return}if(d==="remove"&&n.draft.length>1&&n.draft.pop(),d==="cancel"&&(n.tracing=!1,n.draft=[]),d==="delete"){if(this.confirmation!==e){this.confirmation=e,i.textContent="Confirm removal";return}o.courses.splice(g,1),this.confirmation=""}if(d==="import"||d==="store"){if(o.courses.length>=16){p.textContent="Your book is full. Save a code, then remove one line.";return}let h;if(d==="import")try{h=Ki("line",b.value)}catch{}else{if(n.draft.length<2){p.textContent="Drop one checkpoint after your starting point.";return}let v=M=>m(M).value;h={name:v("#route-name").trim(),points:n.draft,seconds:+v("#limit"),target:+v("#points"),kind:[0,1,2,5][+v("[data-select=kind]")]}}if(!Wi(h)){p.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let y={name:h.name,points:h.points,seconds:h.seconds,target:h.target,kind:h.kind};o.courses.push(y),d==="store"&&(n.tracing=!1,n.draft=[])}a.save(),this.show("Routes",!0);return}switch(d){case"resume":this.close();break;case"reset":case"restart":this.host.restart();break;case"mark":this.close(),n.remember();break;case"unmark":n.practice=void 0,this.show("Ride",!0);break;case"quit":s.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"endless":{let f=s.k.rider,p=this.playerZone,b=f[c.y]<-1.5?Dr(p):Dr(p,[f[c.x],f[c.y],f[c.z]],f[c.yaw]);this.call(b);break}case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,d==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=g,this.show("Map",!0);break;case"story":case"side":this.side=d==="side",this.show("Jobs");break;case"pin":n.pin=ri[this.zone][g],this.close(),t.notice("Remix wall pinned  /  "+H[this.zone].name);break;case"focus":{this.zoom=g,this.elevation=g===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((f,p)=>f.setAttribute("aria-pressed",String(g===p)));break}case"left":case"right":this.angle+=d==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{d==="skater"&&(o.skater=g,this.angle=2.85);let f=o.outfits[a.active]??={};if(d==="factory"&&(o.outfits[a.active]={}),d==="patch"){if(!o.designs.length){this.show("Studio");return}f.graphic=15,this.angle=.21,this.zoom=2}if(d==="wear"){let p=_e[this.slot][0];if(vt(p,g)>a.rep)return;f[p]===g?delete f[p]:f[p]=g,(p==="graphic"||p==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!s.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(d==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,m("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let f=document.createElement("a");f.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),f.download="prism-bay-save.json",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),2e3);break}case"restore":{let f=m("#save-file"),p=m("#setting-note"),b=m("#save-check");this.incoming=void 0,b.hidden=!0,f.value="",f.onchange=async()=>{let h=f.files?.[0];if(h)try{if(h.size>6*1024*1024)throw Error();let y=er(await h.text(),!0);if(!f.isConnected||h!==f.files?.[0])return;this.incoming=y;let v=ye.filter(M=>y.records[M.id]).length;m("#save-info").textContent=v+" story calls, "+y.chips.length+" chips and "+Object.keys(y.murals).length+" murals. Export the current save first if you want to keep it.",p.textContent="",b.hidden=!1,Ye(b.querySelector("button"))}catch{p.textContent="That file is incomplete or incompatible. Your current save is unchanged."}},f.click();break}case"restoreCancel":{this.incoming=void 0,m("#save-check").hidden=!0,Ye(m("[data-act=restore]"));break}case"restoreApply":{if(!this.incoming)break;try{a.restore(this.incoming)}catch{m("#setting-note").textContent="Could not store this save. Check the space available on this device.";break}this.busy=!0,location.hash&&history.replaceState(null,"",location.pathname+location.search),location.reload();break}case"defaults":o.layout=ft(),o.settings={...tr},this.host.set(),this.show("Settings",!0);break;case"reload":a.save(),location.reload();break}}command(e){if(this.busy)return;let i=this.hud,t=this.run,n=i.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){i.profile=!i.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.tab==="Controls"?this.show(this.back):this.close();return}if(e.startsWith("Arrow")){$r(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&i.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.tracing?this.markers.add(t.k.rider):this.markers.remember();break;case"KeyO":this.host.photo();break;case"KeyB":i.hide=!i.hide,i.el.hidden=i.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.restart();break;case"KeyN":n.toggle(),i.settings(),i.notice(n.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":n.next(e==="BracketLeft"?-1:1);break}}};var vs=[c.x,c.y,c.z,c.yaw,c.travel,c.speed,c.lean,c.effort,c.stride,c.ground,c.base,c.coyote,c.grade_x,c.grade_z,c.launch,c.wheel_angle,c.wheel_speed],bs=[c.rail_x,c.rail_y,c.rail_z,c.rail_tx,c.rail_ty,c.rail_tz,c.rail_t,c.rail_length];function Ja(r,e){if(e<0||r[c.y]<-1.35||r[c.bail]>0||r[c.pivot]>0||![0,2,4,5].includes(r[c.mode]))return;let i=new Float32Array(ge);for(let t of vs)i[t]=r[t];if(r[c.mode]===2){i[c.mode]=2;for(let t of bs)i[t]=r[t]}return{zone:e,approach:i}}var mr=class{constructor(e,i,t){this.city=e;this.run=i;this.sparks=t;for(let n of i.player.data.chips)this.collected.add(n)}city;run;sparks;near=-1;venue=0;pin;practice;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,i,t,n=5,a=0){this.pin=[e,i,t,n,a]}remember(){if(this.tracing||this.run.event){this.notify("Set a practice mark in free roam");return}let e=this.run.k.rider,i=zt(e[c.x],e[c.z]),t=this.city.zones.has(i)?Ja(e,i):void 0;if(!t){this.notify("Set a mark on the ground or on a rail");return}this.practice=t,this.notify("Practice mark   /   "+Math.round(e[c.speed]*3.6)+" km/h")}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let i=this.draft[this.draft.length-1];if(i&&Math.hypot(i[0]-e[c.x],i[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,i,t){let n=this.run,a=n.player,o=!this.collected.has(i);if(n.k.e.ac_reward(n.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),n.event?.goal===11&&n.chip(i),!o)return;this.collected.add(i),a.data.chips.push(i);let s=a.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+a.secrets+" of 21"):(s<=1||s%5===0)&&this.notify("Vinyl chips  /  "+s+" of 126   +1 rep"),a.save()}sample(e,i,t,n,a){this.near=-1,this.venue=0;let o=i[c.x],s=i[c.y],l=i[c.z],d=this.run,u=d.player,g=d.event?.goal===11,m=H[a],f=Math.hypot(o-m.x-5,l-m.z-94);if(u.lights[a]&&(this.venue=Math.max(0,1-f/32)),this.pin&&!d.event){let[p,b,h,y,v]=this.pin;if(Math.hypot(o-p,l-h)<=y&&(b===-1||Math.abs(s-b)<3.5))this.notify(v?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let M=b===-1?0:b;e.part(7,p,M+.15,h,4.5,.3,4.5,16771840,12),e.part(21,p,M+2.1+Math.sin(t*3)*.17,h,1.22,1.22,.24,16771840,12,t)}}for(let p of this.city.active){let b=p.x-o,h=p.z-l,y=p.y-s;if(Math.abs(b)>99||Math.abs(h)>99)continue;let v=b*b+h*h;if(p.type===10){let R=p.zone*3+p.id;v<40&&Math.abs(y)<3.48&&(this.near=R);let k=u.data.murals[R],z=t*2.2+R;k&&((k.media===5||k.media===3)&&(e.part(21,p.x,p.y+2.72+.27*Math.sin(z),p.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(z)),e.part(7,p.x,p.y+1.8,p.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(z)*.29)),v<35&&n>0&&i[c.speed]>7&&i[c.risk_cd]===0&&(d.k.e.ac_reward(d.k.p,55,115),i[c.risk_cd]=2.5));continue}let M=p.zone*18+p.id;if(g?d.newChips.has(M):this.collected.has(M))continue;if(v<3.44&&Math.abs(y-.95)<1.98&&n>0){this.collect(p,M,i);continue}let L=p.y+Math.sin(t*2.6+p.id)*.115,x=Math.atan2(o-p.x,l-p.z)+Math.sin(t*2.5+p.id*.77)*.92,T=p.type===12?16729783:16771606;e.part(6,p.x,L,p.z,.81,.081,.81,1053481,0,x,Math.PI/2),e.part(7,p.x,L,p.z,.81,.82,.81,T,12,x,Math.PI/2);let $=p.z+.056*Math.cos(x),I=p.x+.056*Math.sin(x);e.part(21,I,L,$,.403,.403,.045,T,12,x,0,t*1.2),v<180&&e.part(7,p.x,p.y-.85,p.z,.84,.43,.84,T,5)}if(this.practice){let p=this.practice.approach,b=p[c.x],h=p[c.y]+.065,y=p[c.z],v=p[c.travel];if(Math.hypot(o-b,l-y)<90){e.part(7,b,h,y,2.4,.39,2.4,5832656,12);for(let M of[-1,1])e.part(0,b+Math.cos(v)*M*.28,h+.015,y+Math.sin(v)*M*.28,.86,.062,.185,5832656,12,-v-M*.62)}}if(this.tracing)for(let[p,b,h]of this.draft)e.part(7,p,b+.15,h,4.2,.46,4.2,1834990,12)}};function Or(r,e,i,t,n,a){let o=r.rider,s,l=o.slice();o.set(ge),o[c.yaw]=n.angle,o[c.age]=a;let d=r.figure();e.add(d),r.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let u=n.zoom,g=n.elevation,m=Math.max([3.42,.984,1.91,1.35][u],[1.72,.99,1.73,1.36][u]*t/i),f=0,p=[1.105,1.834,1.33,.384][u],b=0;if(u===1){for(let h=0;h<d.length;h+=20)if(d[h+15]===18){f=d[h+3],p=d[h+7]+.041,b=d[h+11];break}}return s=r.frame(f,p+Math.sin(g)*m,b+Math.cos(g)*m,0,g,i/t,.741,4),s[40]=s[41]=s[42]=0,s}async function ys(r,e){let[i,t,n]=await Promise.all([Tt.load(),Si(),Ci()]);if(e.aborted)return;let a;try{a=await zi(r,t,n)}catch{}let o=a||Ei(r,t,n);if(e.aborted){o.dispose();return}let s=new At,l=new Ft;l.data=ir();let d=yi(o,n),u=matchMedia("(prefers-reduced-motion: reduce)"),g=-1e3,m=0,f=!1,p=-1,b={angle:2.85,elevation:.045,zoom:0},h=!0;function y(L){if(e.aborted||!f||(m=requestAnimationFrame(y),!h&&(u.matches||L-g<(o.software?80:31)))||p<0)return;h=!1,g=L;let x=r.clientWidth,T=r.clientHeight;if(!x||!T)return;let $=Math.min(o.software?1:2,(o.software?576:1160)/Math.max(x,T)),I=Math.round(x*$),R=Math.round(T*$);(r.width!==I||r.height!==R)&&(r.width=I,r.height=R),s.clear();let k=u.matches?0:L*.001,z=Or(i,s,I,R,b,k);z[35]=k,z[44]=I,z[45]=R,z[46]=o.software?512:1536,z[47]=1,xi(z,l.settings,o.software?1:3,!0),o.draw(z,s)}let v=new IntersectionObserver(L=>{f=L.at(-1).isIntersecting,cancelAnimationFrame(m),f&&(h=!0,m=requestAnimationFrame(y))}),M=new ResizeObserver(()=>{h=!0});return v.observe(r),M.observe(r),e.addEventListener("abort",()=>{cancelAnimationFrame(m),v.disconnect(),M.disconnect(),o.dispose()},{once:!0}),(L,x)=>{e.aborted||!ve[L]||(L!==p&&(p=L,l.data.skater=L,l.apply(i.rider,i.outfit),d(i.outfit)),Object.assign(b,x),h=!0)}}var pi=1/120;async function yd(r){let e=r.querySelector("#stage"),i=r.querySelector("#ui"),t=r.querySelector("#loader"),n=(w,P)=>{t.hidden=!1,t.querySelector("output").textContent=P,t.querySelector("progress").value=w};n(8,"Threading the wheel frames\u2026");let a=new Ft,o=new wi,s=a.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(s.skater=Number(l[1]));let d=location.hash==="#breakwater",u=d?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??s.latestZone),g=12,m=async(w,P)=>{let q=await w;return n(g+=15,P),q},[f,p,,b]=await Promise.all([m(Tt.load(),"Checking the bearings\u2026"),m(Si(),"Fitting the skates\u2026"),m(o.load(u),"Opening "+H[u].name+"\u2026"),m(Ci(),"Hanging the signs\u2026")]),h=new Mi(f),y=new Li,v=new lr(f,a),M=new dr(a,u),L=new cr(o,v),x=new mr(o,v,y),T=new At,$=new ji,I=new AbortController,R=new _i,k=new Qt,z=new Qt,A=new Gi(e,I.signal),D=new ur(i,A,M,x,L),X=(w,P)=>{b[w].getContext("2d").resetTransform(),li(b[w],P)};for(let[w,P]of Object.entries(s.murals))X(+w+48,P);s.designs.length&&X(47,s.designs.at(-1)),n(81,"Preparing lights and outlines\u2026");let oe;if(a.settings.renderer!=="webgl")try{oe=await zi(e,p,b,a.settings.renderer==="webgpu")}catch(w){console.warn("WebGPU setup failed. Retrying with WebGL 2.",w)}!oe&&a.settings.renderer==="webgpu"&&D.notice("WebGPU unavailable \u2022 using WebGL 2",5);let te=oe||Ei(e,p,b),Me=yi(te,b),ue=te.software,C=0,S=u,_=0,N=0,U=performance.now(),Z=0,Q=0,W=0,ne=0,re=0,me=!1,Ee=0,Re=0,de=0,Pe=a.lights,Ue=[...ii(u),0],Ce=0,Xe=()=>{let w=f.rider;s.total+=Math.max(0,w[c.bank]-Re),Re=w[c.bank],s.best=Math.max(s.best,w[c.best]),s.far+=Math.max(0,w[c.distance]-de),de=w[c.distance]},$t=()=>{let w=a.settings;a.apply(f.rider,f.outfit),Me(f.outfit),A.layout.data!==s.layout&&(A.layout=new Et(s.layout)),A.invert=w.invert,A.sensitivity=w.sensitivity,A.reader.dead=J(w.deadzone*.01,.04,.38),A.turnRate=J(w.steering,.4,1.6),A.vibration=w.vibration&&!w.reduced,A.autoPush=w.autoPush,$.fov=w.fov,$.reduced=w.reduced,D.settings(),M.settings(),a.save()},$e=(w,P=0)=>{let q=f.rider;q[c.x]=w[0],q[c.y]=w[1],q[c.z]=w[2],q[c.yaw]=q[c.travel]=P,Ue=[w[0],w[1],w[2],P],R.ready=!1,$.first=!0,A.tilt=A.orbit=0,y.particles=[]},xt=(w,P,q=!1,ie=!1,fe=!1,le)=>{if(Xe(),S=w,D.onZone(w,!0),Re=de=0,f.rider.set(le?.approach??ge),v.event=void 0,x.practice=le,P&&(v.start(P,q),x.tracing=!1,x.draft=[],x.pin=void 0),le){let Ie=le.approach;$e([Ie[c.x],Ie[c.y],Ie[c.z]],Ie[c.yaw]),f.rider[c.travel]=Ie[c.travel]}else fe?$e([-296.5,0,101.8],-2.74):$e(P?.start??ii(w),P?.yaw);a.apply(f.rider,f.outfit),Me(f.outfit),a.visit(w),M.follow(w,!!P),o.key=1/0,Ce=0,x.near=-1,ie||D.notice(le?"Back on your line":P?P.title:H[w].name,le?.9:2)},mi=async(w,P,q=!1,ie=!1)=>{ee.busy=!0,A.clear(),o.zones.has(w)||n(57,"Catching the tram to "+H[w].name+"\u2026");try{if(await o.load(w),me)return;xt(w,P,q,!1,ie),ee.busy=!1,ee.close(),U=performance.now(),Z=0}catch{ee.busy=!1,ee.close(),D.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},gi=()=>{let w=v.event,P=w?void 0:x.practice;xt(w?.zone??P?.zone??S,w,v.replay,!1,!1,P),ee.open?ee.close():A.discardEdges(),U=performance.now(),Z=0},It=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await r.requestFullscreen({navigationUI:"hide"})}catch{D.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},vi=(w,P)=>{if(s.designs=s.designs.filter(le=>le.name!==w.name).slice(-11),s.designs.push(w),X(47,w),te.update(47,b[47]),P<0){D.notice("Saved to sketchbook   /   Equip in Crew"),a.save();return}let q=!s.murals[P];s.murals[P]=w,Pe=a.lights,X(48+P,w),te.update(48+P,b[48+P]),q&&f.e.ac_reward(f.p,55,325);let ie=f.rider;y.burst(ie[c.x],ie[c.y]+1.32,ie[c.z],1769419,41,2.2),M.sparkle();let fe=Pe[S]===7;D.notice(fe?"Circuit live  /  The neighborhood is back":q?"Light rail and lift active  /  +3 rep":"Remix updated",4),fe&&!v.event&&M.follow(S,!1,!0),a.save()},se=new hr(D,$,I.signal),ee=new pr(D,{go:mi,restart:gi,set:$t,fullscreen:It,print:vi,photo:()=>se.open(),renderer:()=>te.name});xt(u,void 0,!1,!0,d),$t(),a.error&&D.notice(a.error,8),A.isMenu=()=>ee.open||ee.busy||se.active,A.command=w=>se.active?se.key(w):ee.command(w),A.tracing=()=>x.tracing,A.unlock=()=>M.unlock(!A.gamepad),M.blocked=()=>D.notice("Tap the street or press a key to enable sound",6);let xe=document.createElement("div");xe.className="device-notice",xe.hidden=!0,xe.setAttribute("role","status"),i.append(xe);let Ve=0,Bt=w=>{clearTimeout(Ve),xe.textContent=w,xe.hidden=!1,Ve=window.setTimeout(()=>{xe.hidden=!0},4200)};I.signal.addEventListener("abort",()=>{clearTimeout(Ve),xe.remove()}),A.disconnected=()=>{!ee.open&&!se.active&&ee.show("Ride"),Bt("Controller disconnected. Reconnect or use another input.")},A.deviceChange=w=>{w==="xbox"&&!xe.hidden&&Bt("Controller connected"),D.settings(),ee.mode(w),se.controls()},A.navigate=w=>se.active?se.navigate(w):ee.navigate(w);let Ht=()=>{!se.active&&!ee.open&&!ee.busy&&f.rider[c.distance]>1&&ee.show("Ride"),a.save(),A.clear()},Le={signal:I.signal};window.addEventListener("online",()=>o.reconnect(),Le),window.addEventListener("pagehide",()=>a.save(),Le),window.addEventListener("resize",()=>ee.canvas(),Le),e.addEventListener("graphics-lost",()=>{a.settings.renderer="webgl",a.save(),location.reload()},Le),e.addEventListener("webglcontextlost",w=>{w.preventDefault(),Ht(),n(80,"Restoring graphics\u2026")},Le),e.addEventListener("webglcontextrestored",()=>location.reload(),Le),document.addEventListener("visibilitychange",()=>{document.hidden?(Ht(),M.ctx?.suspend().catch(()=>{})):(M.ctx?.resume().catch(()=>{}),U=performance.now())},Le);let Je=ue?1:3,st=0,We=0,ot=ue,kt=U,E=0,O=w=>{if(me)return;Q=requestAnimationFrame(O);let P=a.settings;A.poll(J((w-kt)/1e3,0,.096)),kt=w;let q=[0,30,60,120][P.cap],ie=!0,fe=Math.max(0,Math.min(.125,(w-U)/1e3));if(se.active){if(Z=0,U=w,E=0,k.reset(),!se.dirty||document.hidden)return}else if(ee.open||ee.busy||document.hidden){if(Z=0,U=w,E=0,k.reset(),!ee.isCrew||document.hidden||!z.due(w,q===30?30:60))return;ee.canvas()}else if(ie=k.due(w,q),E+=fe,ne+=Math.max(0,w-U),ie&&W++,U=w,ne>950&&(re=Math.round(W*1e3/ne),W=ne=0,!P.quality)){let Be=q||60;st=re<Math.min(42,Be*.78)?st+1:0,We=re>=Math.min(57,Be*.96)?We+1:0,st>=2&&Je>1&&(Je--,st=0),We>=10&&Je<3&&(Je++,We=0),Je===1&&st>=2&&re<24&&(ot=!0),We>=6&&!ue&&(ot=!1)}let le=se.active?Math.max(P.quality,ue?2:3):P.quality||Je,Ie=ot&&le===1&&!P.quality&&!ee.isCrew&&!se.active,Vr=[0,Ie?256:512,1024,2048,3072][le],gr=e.clientWidth||1,vr=e.clientHeight||1,Wr=ee.isCrew&&!ue?Math.min(2.3,1680/Math.max(gr,vr)):Math.min([1,1,1,1.5,2][le],devicePixelRatio,[0,Ie?640:1040,1480,2272,3240][le]/Math.max(gr,vr)),wt=Math.max(1,Math.round(gr*Wr)),lt=Math.max(1,Math.round(vr*Wr));(e.width!==wt||e.height!==lt)&&(e.width=wt,e.height=lt),T.clear();let ce,F=f.rider;if(se.active){let Be=Ie?108:[0,141,192,247,315][le];h.sample(o,T,C,Pe,Be),se.subject&&T.add(f.figure()),ce=se.view(f,wt/lt,_,N),h.backdrop.draw(T,ce,550),o.draw(T,ce,Be),se.subject&&y.update(0,T,f.rider,f.outfit[K.trail],P.reduced)}else if(ee.isCrew)ce=Or(f,T,wt,lt,ee,P.reduced?0:w*.001);else{let Be=o.stream(F[c.x],F[c.z],F[c.speed],F[c.travel]),Ut=zt(F[c.x],F[c.z]);if(Ut>=0&&!o.zones.has(Ut)){Z=0,A.discardEdges();let ct=H[Ut].name,Mt=D.touch?"Minimap":A.gamepad?"View":A.layout.key("map");D.notice(o.retrying(Ut)?"Reconnecting to "+ct+"   /   "+Mt+" for travel":"Opening "+ct+"\u2026",.75)}else C+=fe,s.minutes+=fe/60,Z+=fe;Be!==S&&o.zones.has(Be)&&Ut>=0&&(S=Be,a.visit(S),D.onZone(S),M.follow(S,!!v.event),s.seen.includes("district-"+Be)||(s.seen.push("district-"+Be),f.e.ac_reward(f.p,56,242)));let qr=Ie?108:[0,141,192,247,315][le];h.sample(o,T,C,Pe,qr),F.length||(F=f.rider);let en=A.gas>0||A.pressed!==0||A.held!==0,br=Math.floor(Z/pi),tn=br?A.look/br:0;br&&(A.look=0);let rn=F[c.land_count],an=F[c.serial],nn=F[c.fail_count],sn=F[c.rail_count];for(;Z>=pi;){let ct=zt(F[c.x],F[c.z]);if(ct>=0&&!o.zones.has(ct)){Z=0;break}F[c.grip]=1-N*.15,R.capture(F);let Mt=A.pending;if(f.step(Mt?.gas??A.gas,Mt?.turn??A.turn,A.held|A.pressed,A.pressed,tn),v.event&&v.tick(Pe[v.event.zone],en,F),A.consume(),Z-=pi,v.event&&v.state[B.outcome])break}Ce+=fe,F[c.mode]===0&&F[c.y]>=-.4&&zt(F[c.x],F[c.z])>=0&&Ce>1.8&&(Ue=[F[c.x],F[c.y]+.1,F[c.z],F[c.yaw]],Ce=0),F[c.y]<-5&&F[c.vy]<0&&($e(Ue,Ue[3]),F[c.vy]=F[c.mode]=F[c.speed]=F[c.trick_left]=F[c.flip]=F[c.spin]=F[c.airtime]=F[c.combo]=F[c.chain]=0,F[c.blend]=F[c.recoil_x]=F[c.recoil_y]=F[c.recoil_z]=F[c.chain_wait]=F[c.buffer]=F[c.grade_x]=F[c.grade_z]=0,F[c.pivot]=F[c.pivot_wait]=0,F[c.multiplier]=1,F[c.fail_count]++,D.notice("Back on dry land"));let on=P.weather?+(P.weather===2):J(.25-.85*Math.cos(C*.012)+(S===1?.93:0),0,1),ln=P.weather?+(P.weather===3):J((Math.sin(C*.033-1)-.69)*3.42,0,1);_+=(on-_)*Math.min(1,fe*1.45),N+=(ln-N)*Math.min(1,fe*.85),F[c.fail_count]!==nn?A.rumble(.61,149):F[c.rail_count]!==sn?A.rumble(.47,72):F[c.land_count]!==rn?A.rumble(.34,54):F[c.serial]!==an&&A.rumble(.21,42);let Gt=R.present(F,Z/pi);ce=$.update(f,A,fe,wt/lt,Gt),ce[40]=_,ce[41]=N,ce[42]=P.reduced?0:Gt[c.thrust]+Math.max(0,F[c.speed]-18)*.036,ce[43]=P.reduced?0:M.peak,ie&&(h.backdrop.draw(T,ce,550),o.draw(T,ce,qr),T.add(f.figure(Gt))),F.length||(F=f.rider,ce=f.camera),x.sample(T,F,C,fe,S),ie&&v.draw(T,Gt,C,Z-pi),F[c.y]<-1&&S===2&&F[c.y]>-1.35&&F[c.speed]>4&&!P.reduced&&y.burst(F[c.x],-.96,F[c.z],9958399,3,.56),ie&&y.update(E,T,Gt,f.outfit[K.trail],P.reduced),M.update(F,fe,v.event?v.state[B.reached]:0,x.venue),ie&&le===1&&(ce[45]=lt,ce[46]=Vr,T.cull(ce,p,Ie?2.5:1.15)),ie&&(D.draw(F,ce,E,re,te.name,T.groups.reduce((ct,Mt)=>ct+Mt.n,0)),E=0);let yr=v.finish();Xe(),yr&&(M.follow(S,!1),ee.call(yr.event,yr)),C-Ee>11&&(a.save(),Ee=C)}ie&&(ce[35]=C,ce[44]=wt,ce[45]=lt,ce[46]=Vr,ce[47]=[0,.78,.94,1,1.25][le],xi(ce,se.active?{...P,effects:se.flags,exposure:se.exposure}:P,le,ee.isCrew),te.draw(ce,T),se.active&&se.rendered())},V=()=>{me=!0,cancelAnimationFrame(Q),a.save(),I.abort(),M.close(),te.dispose(),i.replaceChildren()};try{O(performance.now())}catch(w){throw V(),w}return t.hidden=!0,e.focus({preventScroll:!0}),V}export{ys as showroom,yd as start};
