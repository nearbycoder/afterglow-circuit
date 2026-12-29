var c={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115,pivot:116,pivot_side:117,pivot_yaw:118,pivot_wait:119,pivot_cd:120,braking:121,brake_loss:122,pivot_release:123},ve=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],K={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},rt=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],P={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,last_land:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,stage_count:25,last_bank:26,best_chain:27},Ar=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],ta=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var Te="#19101d",Tt="#120c17",Vt="#fff8e9",bs="#e46726",ia=r=>"#"+r.toString(16).padStart(6,"0"),Mi=112;function qt(){let r=document.createElement("canvas");return r.width=r.height=256,r}function ra(r,e,i){let t=e[K.person],s=e[K.expression],a=ia(e[K.skin]),o=ia(e[K.eyes]),n=[1,3,6,8,10].includes(t),l=t===3||t===10,d=t===2||t===5||t===11,h=d?1.12:t===0?1.04:n?.84:t===4?.89:1.01,m=s===3||s===4,g=[0,2,5].includes(s),u=s===5,p=(t===2||t===5||t===9)&&g,v=t===11||t===5||t===9,f=r.getContext("2d",{willReadFrequently:!0});f.resetTransform(),f.globalAlpha=1,f.fillStyle=a,f.fillRect(0,0,256,256);let y=(x,T=Tt,B=1)=>{f.fillStyle=T,f.globalAlpha=B,f.fill(new Path2D(x)),f.globalAlpha=1};function b(x,T=Te,B=1,H=1){f.lineCap="round",f.strokeStyle=T,f.lineWidth=B,f.globalAlpha=H,f.stroke(new Path2D(x)),f.globalAlpha=1}function w(x,T,B,H=Tt,C=1){f.fillStyle=H,f.globalAlpha=C,f.beginPath(),f.arc(x,T,B,0,Math.PI*2),f.fill(),f.globalAlpha=1}let S=f.createLinearGradient(0,0,0,240);S.addColorStop(0,"#7c1b2cb0"),S.addColorStop(.28,"#7c1b2c00"),S.addColorStop(.57,"#ff512316"),S.addColorStop(.94,"#76102c20"),f.fillStyle=S,f.fillRect(0,0,256,256);for(let x of[-1,1]){f.save(),f.translate(128,100),f.scale(x,1),y("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),y("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),y("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let T=f.createRadialGradient(58,30,0,58,30,36);if(T.addColorStop(0,"#ff442332"),T.addColorStop(1,"#ff591300"),f.fillStyle=T,f.fillRect(20,10,80,54),!n&&t!==7)for(let A=0;A<7;A++){let $=51+A*5,Y=23-1.34*A;b(`M${$} ${Y+7}l6 -8`,Te,A===0||A===6?.68:1.14,.52)}if(v)for(let A=0;A<19;A++){let $=4+(A*43+(x<0?14:32))%79,Y=22+Math.sin($*.237+A*3.2)*6+A%3*4;w($,Y,A%4===0?1.54:1,"#552017",A%2?.7:.51)}else(t===0&&x>0||t===4&&x<0)&&w(t===0?58:73,19,1.84,"#511610");let B=i===2&&x<0,H=i===1||B||i===3&&t===5,C=d?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(f.save(),f.translate(t===3?49:50,d?1:-1),f.rotate(C+(x<0&&u?-.045:0)),f.scale(t===1?1.08:t===2?1.035:.996,h),H)y("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),b("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",Te,1.5),n||y("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let A="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";y(A,Vt),f.save(),f.clip(new Path2D(A));let $=-3-x*(t===1?4:t===11?3:t===7?-2:1.4),Y=d?13.1:n?11.7:12.3;w($,-.06,Y,Te),w($,.5,Y-2,o),y(`M${$-9} 2q9 10 18 0q-7 16 -18 0Z`,bs,.49),w($,-1,6.5,Tt),y("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),w($-4*x,-4,3.15,"#fff"),w($+5*x,3.2,1.42,"#fff"),w($-3,7,1.56,"#ffc275",.9),f.restore(),y("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),y("M-28 5L-31 11L-24 7L-16 6Z"),y("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),b("M-27 7L-21 9 M6 13Q16 11 20 8",Te,1.18),!n&&t!==4&&(y("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),y("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),y("M14 8L25 7L17 5L27 4L21 2Z")),b("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",Te,1.2,.87)}f.restore();let k=t===1?-.03:m?.182:t===0?.195:g&&!d?.13:0,z=x>0&&(u||t===1)||x<0&&t===9?7:0;f.save(),f.translate(14,(t===0?-10:-16)-z+4*k+(H?-3:0)),f.rotate(-k),f.scale(1,n?1.32:1),y(d&&g?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",Te),n&&b("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",Te,1.2),t===4&&x<0&&b("M39 -23L42 -7M45 -24L48 -7",a,3),f.restore(),f.restore()}if(f.save(),f.translate(128,100),y("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),y("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),y("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),y("M0 53L6 51L1 55L-5 52Z","#602021"),b("M2 39L5 43L1 43",Vt,1.78,.94),n&&b("M12 40L18 44L16 50M-12 5L-10 18",Te,1.42,.8),(t===10||t===1)&&y(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",Te),t===6||t===10||t===1)for(let x=0;x<102;x++){let T=x*47%168-84,B=(t===6?92:t===1?102:81)-Math.abs(T)*.58+22*Math.sin(92*x)*Math.sin(92*x)+x%4*4;(Math.abs(T)>40||B>96)&&b(`M${T} ${B}l${T>0?-2:2} ${4+x%4}`,t===6?Tt:x%4?"#39233b":Tt,x%3?.91:1.6,x%3?.7:.52)}(t===3||t===10)&&(y("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",Tt),t===10&&y("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),f.translate(0,76),f.rotate(t===1?.066:u?-.165:t===0?-.095:-.044),p?(y("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),y("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),y("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",Vt),y("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),b("M-17 18Q-9 14 -3 16","#ffc9a1",2)):g||t===1&&!m?(f.scale(t===1?.82:u?.88:.94,u?.76:t===1?.44:.93),y("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),y("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),y("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",Vt),y("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",Vt),b("M-49 -14L-56 -8M49 -18L47 -22",Te,1.46),b("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(y("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",n?.45:.83),y("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),b("M-11 10L5 11",Te,1.4,.86)),f.restore()}function aa(){return ta.flatMap(r=>[0,1].map(e=>{let i=qt();return ra(i,Uint32Array.from(r),e),i}))}function Si(r,e){let i="";return t=>{let s=[t[K.person],t[K.expression],t[K.eyes],t[K.skin]].join("/");if(i!==s){for(let a=0;a<4;a++){let o=e[Mi+a];ra(o,t,a),r.update(Mi+a,o)}i=s}}}var D=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],ge=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],vs=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],we=vs.map(([r,e,i,t],s)=>({file:r,title:e,genre:i,bpm:t,zone:s%7,art:"record-"+s%7+".webp"}));var sa=(r,e)=>!D.some(i=>Math.abs(r-i.x)<=144&&Math.abs(e-i.z)<=144),Zt=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],Rr=-1.05,ys=(1<<Zt.length)-1,Kt=520,Qt=1024,zt=64,Yt=4096,Ne=(r,e)=>(r[48]&e)!==0;function xs(r){let e=r[32],i=r[34],t=r[36];if(Math.hypot(e+288,i-119)<93||sa(e,i))return!0;let s=Math.min(1.5,Math.atan(r[38]*r[39])+.16);for(let a=-2;a<=2;a++){let o=t+s*a*.5;for(let n of[22,55,104])if(sa(e+Math.sin(o)*n,i-Math.cos(o)*n))return!0}return!1}function Li(r,e,i,t=!1){let s=e.effects&ys;e.smoothing&&i>1&&(s|=Yt),i===1&&(s&=~(Kt|Qt|zt)),(t||!xs(r))&&(s&=~zt),r[48]=s,r[49]=i,r[50]=Rr,r[51]=e.exposure/100}function na(r){let e=new ArrayBuffer(4194304),i=16,t=s=>(...a)=>{let o=r(s,e,...a);if(o<0)throw Error("Desktop simulation rejected call "+s+" ("+o+")");return o};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(s,a){let o=Math.ceil(i/a)*a;return!s||o+s>e.byteLength?0:(i=o+s,o)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var ks=new URL("./",import.meta.url);function ze(r){return new URL(r,ks).href}async function Ti(r,e){let i=await fetch(ze(r),{signal:e});if(!i.ok)throw Error("Could not load "+r+" ("+i.status+")");let t=await i.arrayBuffer();if(new Uint8Array(t,0,Math.min(t.byteLength,1))[0]!==31)return t;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let s=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(s).arrayBuffer()}var At=class r{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(ve),this.outfit.set(rt)}reserve(e){let i=this.e.blood_alloc(e,16)>>>0;if(!i)throw Error("Simulation memory exhausted");return i}get rider(){return new Float32Array(this.e.memory.buffer,this.p,ve.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,rt.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,56)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new r(na(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await Ti("circuit.wasm"));return new r(e.exports)}frame(e,i,t,s,a,o,n,l){this.e.ac_view(this.view,56,e,i,t,s,a,o,n,l);let d=this.camera;return d.fill(0,52),d}figure(e,i=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,ve.length).set(e);let s=this.e.ac_pose(e?this.display:this.p,i,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,s*20)}step(e,i,t=0,s=0,a=0){this.e.ac_step(this.p,this.shapes,this.count,e,i,t,s,a)}};async function oa(r){let e=new AbortController,i=setTimeout(()=>e.abort(),15e3);try{return ws(r,await Ti("city/"+r+".bin",e.signal))}finally{clearTimeout(i)}}function ws(r,e){let[i,t,s,a]=new Uint32Array(e,0,4);if(i!==1413695297||t!==1||16+s*80+a*32!==e.byteLength)throw Error("Incompatible city file");return{index:r,pieces:new Float32Array(e,16,s*20),shapes:new Float32Array(e,16+s*80,a*8)}}var Rt=(r,e)=>D.findIndex(i=>Math.abs(r-i.x)<=144.001&&Math.abs(e-i.z)<=144.001);function Ms(r,e){let i=0,t=1/0;return D.forEach((s,a)=>{let o=(r-s.x)**2+(e-s.z)**2;o<t&&(t=o,i=a)}),i}var Oe=24,Er=(r,e)=>r*2048+e,Xt=class{constructor(e){this.data=e;let i=e.shapes,t=e.pieces,s=new Map;for(let a=0;a<t.length;a+=20){let o=Math.floor(t[a+3]/Oe),n=Math.floor(t[a+11]/Oe),l=Er(o,n),d=s.get(l);d||(d={x:(o+.5)*Oe,z:(n+.5)*Oe,r:18,offsets:[]},s.set(l,d));let h=Math.max(Math.hypot(t[a],t[a+2]),Math.hypot(t[a+4],t[a+6]),Math.hypot(t[a+8],t[a+10]));d.r=Math.max(d.r,18+h*.76),d.offsets.push(a)}this.groups=[...s.values()];for(let a=0;a<i.length;a+=8){let[o,n,l,d,h,m,g,u]=i.subarray(a,a+8);if(o>=10){this.spots.push({zone:e.index,id:u,x:n,y:l,z:d,type:o,turn:h});continue}let p=o===3?Math.min(n,h):n-h/2,v=o===3?Math.max(n,h):n+h/2,f=o===3?Math.min(d,g):d-g/2,y=o===3?Math.max(d,g):d+g/2;for(let b=Math.floor((p-10)/Oe);b<=Math.floor((v+10)/Oe);b++)for(let w=Math.floor((f-10)/Oe);w<=Math.floor((y+10)/Oe);w++){let S=Er(b,w),x=this.cells.get(S);x||(x=[],this.cells.set(S,x)),x.push(a)}}}data;groups=[];cells=new Map;spots=[];draw(e,i,t){let s=this.data.pieces,a=i[32],o=i[34],n=i[36],l=Math.sin(n),d=Math.cos(n),h=Math.min(1.52,Math.atan(i[38]*i[39])+.12),m=Math.sin(h),g=Math.cos(h);for(let u of this.groups){let p=u.x-a,v=u.z-o,f=Math.hypot(p,v),y=p*l-v*d,b=p*d+v*l;if(!(f-u.r>t||f-u.r>26&&y*m-Math.abs(b)*g<-u.r))if(f<63+u.r)for(let w of u.offsets)e.groups[s[w+19]].append(s,w);else{let w=f*.0095;for(let S of u.offsets){let x=Math.abs(s[S])+Math.abs(s[S+1])+Math.abs(s[S+2]),T=Math.abs(s[S+4])+Math.abs(s[S+5])+Math.abs(s[S+6]),B=Math.abs(s[S+8])+Math.abs(s[S+9])+Math.abs(s[S+10]);x+T+B<3.2*w||Math.max(x,T,B)<w||e.groups[s[S+19]].append(s,S)}}}}},zi=class{constructor(e=oa,i=()=>performance.now()){this.request=e;this.now=i}request;now;zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};failures=new Map;reconnect(){this.failures.clear()}retrying(e){return this.failures.has(e)}async load(e){if(e<0||e>=D.length)throw Error("Unknown district");let i=this.zones.get(e);if(i)return i;let t=this.pending.get(e);if(t)return t;let s=this.request(e).then(a=>{let o=new Xt(a);return this.failures.delete(e),this.zones.set(e,o),this.key=1/0,this.onload(o),o}).catch(a=>{let o=(this.failures.get(e)?.count??0)+1;throw this.failures.set(e,{count:o,next:this.now()+Math.min(2e4,1e3*2**(o-1))}),a}).finally(()=>this.pending.delete(e));return this.pending.set(e,s),s}stream(e,i,t=0,s=0){let a=Ms(e,i);if(this.lastZone=a,this.zones.size===D.length)return a;let o=Math.min(68,t*2),n=e+Math.sin(s)*o,l=i-Math.cos(s)*o,d=(h,m)=>Math.max(0,Math.abs(h)-144)**2+Math.max(0,Math.abs(m)-144)**2<188**2;return D.forEach((h,m)=>{if(this.zones.has(m)||this.pending.has(m)||!d(e-h.x,i-h.z)&&!d(n-h.x,l-h.z))return;let g=this.failures.get(m);(!g||this.now()>=g.next)&&this.load(m).catch(()=>{})}),a}collisions(e,i,t){let s=Er(Math.floor(i/Oe),Math.floor(t/Oe));if(s!==this.key){this.key=s;let a=e.world,o=0;this.active=[];for(let n of this.zones.values()){this.active.push(...n.spots);let l=n.cells.get(s);if(l)for(let d of l)a.set(n.data.shapes.subarray(d,d+8),o*8),o++}this.size=o}e.count=this.size}draw(e,i,t){for(let s of this.zones.values())s.draw(e,i,t);e.part(0,0,Rr-.5,-288,1800,1,1800,1285592,8)}};var Pr=4096,Ai=class{constructor(e){this.k=e;this.pieces=e.reserve(Pr*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let i=e.e.ac_harbor(this.pieces,Pr);if(!i)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new Xt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,i*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,i,t,s,a){let o=this.k,n=o.rider;e.collisions(o,n[c.x],n[c.z]);for(let l of e.zones.values()){let d=l.data.index,h=D[d];if(Math.abs(h.x-n[c.x])>144+a*.7||Math.abs(h.z-n[c.z])>144+a*.7)continue;let m=o.e.ac_live(o.p,d,t,s[d]||0,this.pieces,Pr,this.bodies,120,this.info,2);if(!m)continue;let g=o.e.memory.buffer,u=new Uint32Array(g,this.info,2)[1];i.add(new Float32Array(g,this.pieces,m*20)),o.world.set(new Float32Array(g,this.bodies,u*8),o.count*8),o.count+=u}}},Ri=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,i,t,s,a=14,o=1){for(let n=0;n<a;n++){let l=Math.random()*Math.PI*2,d=Math.random()*3.1*o,h=.19+Math.random()*.54;this.particles.push({x:e,y:i,z:t,vx:d*Math.cos(l),vy:(1+Math.random()*3.9)*o,vz:d*Math.sin(l),t:h,duration:h,hue:n%4?s:16776130,mesh:n%3?21:0,width:.06+Math.random()*.17})}}update(e,i,t,s,a){let o=t[c.x],n=t[c.y],l=t[c.z],d=t[c.mode],h=t[c.yaw],m=t[c.speed]>8,g=d===2||d===5||d===3||t[c.boosted]>0;if(t[c.jump_count]>this.lastJump&&this.burst(o,n,l,10289134,9,.62),t[c.land_count]>this.lastLand&&this.burst(o,n+.04,l,16773849,11,.57),t[c.serial]>this.lastTrick&&t[c.award]>180&&this.burst(o,n+.75,l,s,15,1.15),this.lastJump=t[c.jump_count],this.lastLand=t[c.land_count],this.lastTrick=t[c.serial],this.wheel+=e,m&&this.wheel>.018&&d!==1){this.wheel=0;for(let u of[-1,1]){let p=o+u*Math.cos(h)*.18,v=l+u*Math.sin(h)*.18;if(g)for(let y=0;y<4;y++){let b=.18+Math.random()*.15;this.particles.push({x:p,y:n+.06,z:v,vx:-Math.sin(h)*3.5+u*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(h)*3.5+u*Math.random()*2.7,t:b,duration:b,hue:y%2?s:16772408,mesh:0,width:.044})}let f=g?.32:.16;this.particles.push({x:p,y:n+.064,z:v,vx:0,vy:.19,vz:0,t:f,duration:f,hue:s,mesh:1,width:g?.081:.034})}}for(let u=this.particles.length-1;u>=0;u--){let p=this.particles[u];if(p.t-=e,p.t<=0||u>240||a){this.particles.splice(u,1);continue}let v=p.width*p.t/p.duration;p.x+=p.vx*e,p.y+=p.vy*e,p.z+=p.vz*e,p.mesh!==1&&(p.vy-=e*9.8),i.part(p.mesh,p.x,p.y,p.z,v,v,p.mesh===21?v:p.mesh===1?.8:v*8,p.hue,12,-h,0,p.t*5)}}};async function Ei(){return Ss(await Ti("prismkit.bin"))}function Ss(r){let e=new DataView(r),i=new Uint8Array(r),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(i.length<8||e.getUint32(0,!0)!==843793217)throw t();let s=e.getUint32(4,!0);if(s===0||s>192)throw t();let a=[],o=8;for(let n=0;n<s;n++){if(o+80>i.length)throw t();let l=e.getUint32(o,!0),d=e.getUint32(o+4,!0),h=e.getUint32(o+8,!0),m=e.getFloat32(o+12,!0),g=d+h;if(l>65535||l===0||!d||d%3||h%3||h>d||!(m>=0&&m<1e4)||o+80+l*16+2*g>i.length)throw t();let u=new Float32Array(l*8),p=new Uint16Array(g),v=o+16;o+=80;for(let b=0;b<8;b++){let w=e.getFloat32(v+b*8,!0),S=e.getFloat32(v+b*8+4,!0);if(!Number.isFinite(w)||!(S>=0&&S<1e4))throw t();for(let x=0;x<l;x++)u[x*8+b]=w+(i[o+x]+256*i[o+x+l])*S;o+=2*l}let f=0;for(let b=0;b<g;b++){if(f=f+i[o+b]+256*i[o+b+g]&65535,f>=l)throw t();p[b]=f}o+=2*g;let y=0;for(let b=0;b<u.length;b+=8)y=Math.max(y,u[b]**2+u[b+1]**2+u[b+2]**2);a.push({vertices:u,indices:p,count:d,low:h,error:m,radius:Math.sqrt(y)+.002})}if(o!==i.length)throw t();return a}function Pi(r,e,i){if(!r.low||!e.n)return!1;let t=i[49]===4?.48:i[49]===3?.94:i[49]===2?1.29:1.85,s=r.error*i[45]/(2*i[39]*t),a=e.data;for(let o=0;o<e.n*20;o+=20){let n=a[o+3]-i[32],l=a[o+7]-i[33],d=a[o+11]-i[34],h=a[o]*a[o]+a[o+1]*a[o+1]+a[o+2]*a[o+2],m=a[o+4]*a[o+4]+a[o+5]*a[o+5]+a[o+6]*a[o+6],g=a[o+8]*a[o+8]+a[o+9]*a[o+9]+a[o+10]*a[o+10],u=n*n+l*l+d*d;if(u<9||Math.max(h,m,g)*s*s>u)return!1}return!0}var Cr=class{data=new Float32Array(640);n=0;room(e){let i=(this.n+e)*20;if(i>this.data.length){let t=new Float32Array(Math.max(i,this.data.length*2));t.set(this.data),this.data=t}}append(e,i){this.room(1);let t=this.n++*20,s=i+20;for(;i<s;)this.data[t++]=e[i++]}},Et=class{groups=Array.from({length:192},()=>new Cr);cull(e,i,t){let s=1/e[39],a=s/e[38],o=Math.sqrt(1+a*a),n=Math.sqrt(1+s*s),l=Math.hypot(e[16],e[20],e[24]),d=e[46]>1,h=t*e[39]/e[45];for(let m=0;m<i.length;m++){let g=this.groups[m],u=g.data,p=i[m].radius,v=0;for(let f=0;f<g.n*20;f+=20){let y=u[f+3],b=u[f+7],w=u[f+11],S=e[3]*y+e[7]*b+e[11]*w+e[15],x=p*Math.sqrt(Math.max(u[f]**2+u[f+1]**2+u[f+2]**2,u[f+4]**2+u[f+5]**2+u[f+6]**2,u[f+8]**2+u[f+9]**2+u[f+10]**2));if(!(S>21&&x<h*S||!(S+x>.098&&Math.abs(e[0]*y+e[4]*b+e[8]*w+e[12])<=S+x*o&&Math.abs(e[1]*y+e[5]*b+e[9]*w+e[13])<=S+x*n)&&(!d||x*l*e[46]<1||Math.abs(e[16]*y+e[20]*b+e[24]*w+e[28])>1+x*l||Math.abs(e[17]*y+e[21]*b+e[25]*w+e[29])>1+x*l))){if(v!==f)for(let B=0;B<20;B++)u[v+B]=u[f+B];v+=20}}g.n=v/20}}clear(){for(let e of this.groups)e.n=0}add(e){for(let i=0;i<e.length;i+=20)this.groups[e[i+19]].append(e,i)}part(e,i,t,s,a,o,n,l,d=0,h=0,m=0,g=0,u=0){let p=this.groups[e];p.room(1);let v=p.data,f=Math.sin(h),y=Math.cos(h),b=Math.cos(m),w=Math.sin(m),S=Math.cos(g),x=Math.sin(g),T=p.n++*20;v[T++]=(y*S+f*w*x)*a,v[T++]=b*x*a,v[T++]=(y*w*x-f*S)*a,v[T++]=i,v[T++]=(f*w*S-y*x)*o,v[T++]=b*S*o,v[T++]=(f*x+y*w*S)*o,v[T++]=t,v[T++]=f*b*n,v[T++]=-w*n,v[T++]=y*b*n,v[T++]=s,v[T++]=(l>>16&255)/255,v[T++]=(l>>8&255)/255,v[T++]=(l&255)/255,v[T++]=d,v[T++]=1,v[T++]=1,v[T++]=u,v[T++]=e}};var la=`diagnostic(off, derivative_uniformity);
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

`;var ca=`diagnostic(off, derivative_uniformity);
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
`;var da=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var _r=80;async function Ci(r,e,i,t=!1){if(!navigator.gpu)return;let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s||!t&&s.info?.isFallbackAdapter)return;let a=await s.requestDevice({label:"Prism Bay"}),o=navigator.gpu.getPreferredCanvasFormat();a.pushErrorScope("validation");let n=a.createBuffer({label:"Camera",size:224,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createShaderModule({label:"City ink",code:la}),d=a.createShaderModule({label:"Halftone edges",code:ca}),h=a.createShaderModule({label:"Paper mipmaps",code:da}),m=(R,O)=>{let W=a.createBuffer({size:Math.ceil(R.byteLength/4)*4,usage:O,mappedAtCreation:!0});return new Uint8Array(W.getMappedRange()).set(new Uint8Array(R.buffer,R.byteOffset,R.byteLength)),W.unmap(),W},g=e.map(R=>({vertex:m(R.vertices,GPUBufferUsage.VERTEX),indices:m(R.indices,GPUBufferUsage.INDEX),count:R.count,low:R.low,offset:0,small:!1})),u=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(R,O)=>({shaderLocation:3+O,offset:O*16,format:"float32x4"}))}],p={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},v=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),f=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),y=R=>a.createRenderPipelineAsync({label:R,layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:R,targets:[{format:"rgba8unorm"}]}}),b=await Promise.all([a.createRenderPipelineAsync({label:"Sun",layout:a.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:u},depthStencil:{...p,depthBias:2,depthBiasSlopeScale:1.1}}),a.createRenderPipelineAsync({label:"Ink",layout:a.createPipelineLayout({bindGroupLayouts:[v,f]}),vertex:{module:l,entryPoint:"meshVertex",buffers:u},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:p}),a.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"printColor",targets:[{format:o}]}}),a.createComputePipelineAsync({layout:"auto",compute:{module:h,entryPoint:"reduce"}}),a.createRenderPipelineAsync({label:"Planar reflection",layout:a.createPipelineLayout({bindGroupLayouts:[v,f]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:u},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:p}),y("ambientColor"),y("glowColor"),y("blurX"),y("blurY"),a.createRenderPipelineAsync({label:"Subpixel coverage",layout:"auto",vertex:{module:d,entryPoint:"screenVertex"},fragment:{module:d,entryPoint:"edgeColor",targets:[{format:o}]}})]).catch(async R=>{let W=(await Promise.all([l,d,h].map(M=>M.getCompilationInfo()))).flatMap(M=>M.messages.map(E=>E.lineNum+":"+E.linePos+" "+E.message));throw a.destroy(),Error(W.join(`
`)||R.message)}),[w,S,x,T,B,H,C,k,z,A]=b,$=(R,...O)=>a.createBindGroup({layout:R,entries:O.map((W,M)=>({binding:M,resource:W}))}),Y=$(v,{buffer:n}),le=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,ee=a.createTexture({label:"Paper",size:[256,256,i.length],mipLevelCount:9,format:"rgba8unorm",usage:le|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),Se=ee.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),pe=a.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),_=a.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),L=(R,O)=>{let W=O.getContext("2d").getImageData(0,0,256,256).data;a.queue.writeTexture({texture:ee,origin:[0,0,R]},W,{bytesPerRow:1024},[256,256,1])},F=(R,O)=>{let W=a.createCommandEncoder(),M=W.beginComputePass();M.setPipeline(T);let E=(Z,te)=>ee.createView({dimension:"2d-array",baseMipLevel:Z,mipLevelCount:1,baseArrayLayer:R,arrayLayerCount:O,usage:te});for(let Z=1;Z<=8;Z++){M.setBindGroup(0,$(T.getBindGroupLayout(0),E(Z-1,GPUTextureUsage.TEXTURE_BINDING),E(Z,GPUTextureUsage.STORAGE_BINDING)));let te=Math.ceil((256>>Z)/8);M.dispatchWorkgroups(te,te,O)}M.end(),a.queue.submit([W.finish()])};i.forEach((R,O)=>L(O,R)),F(0,i.length);let q=await a.popErrorScope();if(q)throw a.destroy(),Error(q.message);let G=r.getContext("webgpu");if(!G){a.destroy();return}G.configure({device:a,format:o,alphaMode:"opaque"});let V=!1;a.lost.then(R=>{!V&&R.reason!=="destroyed"&&r.dispatchEvent(new Event("graphics-lost"))});let ae=(R,O,W)=>a.createTexture({size:[R,O],format:W,usage:le}),N=(R,O,W,M=!1)=>{let E=Math.ceil(R/W),Z=Math.ceil(O/W),te=ae(E,Z,"rgba8unorm"),me=M?ae(E,Z,"depth24plus"):void 0;return{color:te,z:me,view:te.createView(),depth:me?.createView()}},se,ie,ne,be,Ee,ue,Pe,je,Ce,tt,Ht=N(1,1,1),De=a.createSampler({minFilter:"linear",magFilter:"linear"}),wt,xi,ki,Ut,wi,oe,J,ke,qe=new Float32Array(0),Gt=0,jt=(...R)=>R.forEach(O=>{O?.color?.destroy(),O?.z?.destroy()});function Le(R,O){return a.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}},...O.map(([W,M])=>({binding:W,resource:M}))]})}function it(R,O,W,M){se?.width===W&&ue?.color?.width===R&&ue?.color?.height===O&&Gt===M||(Gt=M,se?.destroy(),se=ae(W,W,"depth24plus"),ie=se.createView(),jt(ue,Pe,je,Ce,tt),ue=N(R,O,1,!0),Pe=N(R,O,2,!0),je=N(R,O,2),Ce=N(R,O,M),tt=N(R,O,M),wt=$(f,Se,pe,ie,_,Pe.view,De),xi=$(f,Se,pe,ie,_,Ht.view,De),ki=Le(H,[[2,ue.depth],[6,ie],[7,_]]),wi=Le(C,[[1,ue.view]]),oe=Le(k,[[5,De],[8,Ce.view]]),J=Le(z,[[5,De],[8,tt.view]]),Ut=Le(x,[[1,ue.view],[2,ue.depth],[3,je.view],[4,Ce.view],[5,De]]))}function lt(R,O){let W=0;for(let M=0;M<g.length;M++)g[M].offset=W*_r,W+=R.groups[M].n;qe.length<W*20&&(qe=new Float32Array(Math.max(W*30,32768)),ke?.destroy(),ke=a.createBuffer({size:qe.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let M=0;M<g.length;M++){let E=R.groups[M];g[M].small=Pi(e[M],E,O),E.n&&qe.set(E.data.subarray(0,E.n*20),g[M].offset/4)}a.queue.writeBuffer(ke,0,qe.buffer,0,W*_r)}function Ze(R,O,W){R.setPipeline(W),R.setBindGroup(0,Y),W!==w&&R.setBindGroup(1,W===B?xi:wt);for(let M=0;M<g.length;M++){let E=O.groups[M].n;if(E){let Z=g[M];R.setVertexBuffer(0,Z.vertex),R.setVertexBuffer(1,ke,Z.offset,E*_r);let te=Z.low>0&&(W!==S||Z.small);R.setIndexBuffer(Z.indices,"uint16"),R.drawIndexed(te?Z.low:Z.count,E,te?Z.count:0)}}R.end()}let ct=R=>({view:R,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),Mt=R=>({view:R,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:s.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(s.info?.description||""),update(R,O){L(R,O),F(R,1)},draw(R,O){it(r.width,r.height,Math.max(1,R[46]),R[49]===4?3:4),a.queue.writeBuffer(n,0,R.buffer,R.byteOffset,R.byteLength),lt(O,R);let W=a.createCommandEncoder(),M=(Z,te,me)=>{let ce=W.beginRenderPass({colorAttachments:[Mt(Z)]});ce.setPipeline(te),ce.setBindGroup(0,me),ce.draw(3),ce.end()};R[46]>1&&Ze(W.beginRenderPass({colorAttachments:[],depthStencilAttachment:ct(ie)}),O,w),Ne(R,zt)&&Ze(W.beginRenderPass({colorAttachments:[Mt(Pe.view)],depthStencilAttachment:ct(Pe.depth)}),O,B),Ze(W.beginRenderPass({colorAttachments:[Mt(ue.view)],depthStencilAttachment:ct(ue.depth)}),O,S),Ne(R,Kt)&&M(je.view,H,ki),Ne(R,Qt)&&(M(Ce.view,C,wi),M(tt.view,k,oe),M(Ce.view,z,J));let E=G.getCurrentTexture().createView();Ne(R,Yt)?((!ne||ne.width!==r.width||ne.height!==r.height)&&(ne?.destroy(),ne=ae(r.width,r.height,o),be=ne.createView(),Ee=Le(A,[[5,De],[8,be]])),M(be,x,Ut),M(E,A,Ee)):M(E,x,Ut),a.queue.submit([W.finish()])},dispose(){V=!0,G.unconfigure(),ne?.destroy();for(let R of g)R.vertex.destroy(),R.indices.destroy();ke?.destroy(),n.destroy(),jt(ue,Pe,je,Ce,tt,Ht),se?.destroy(),ee.destroy(),a.destroy()}}}var _i=`#version 300 es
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
`;var Fr=`#version 300 es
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
`;var ut=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var ft=`#version 300 es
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
`;function Qe(r,e,i){let t=r.createProgram();for(let[s,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let o=r.createShader(s);if(r.shaderSource(o,a),r.compileShader(o),!r.getShaderParameter(o,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(o)||"Shader rejected");r.attachShader(t,o),r.deleteShader(o)}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Shader link failed");return r.uniformBlockBinding(t,r.getUniformBlockIndex(t,"Camera"),0),t}function Fi(r,e,i){let t=r.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let s=Qe(t,_i,Fr),a=Qe(t,_i.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),o=Qe(t,ut,ft),n=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferData(t.UNIFORM_BUFFER,224,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,n);let l=e.map(({vertices:L,indices:F})=>{let q=t.createVertexArray();t.bindVertexArray(q);let G=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,G),t.bufferData(t.ARRAY_BUFFER,L,t.STATIC_DRAW);let V=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,V),t.bufferData(t.ELEMENT_ARRAY_BUFFER,F,t.STATIC_DRAW);for(let N=0;N<3;N++)t.enableVertexAttribArray(N),t.vertexAttribPointer(N,N===2?2:3,t.FLOAT,!1,32,N*12);let ae=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,ae);for(let N=0;N<5;N++)t.enableVertexAttribArray(3+N),t.vertexAttribPointer(3+N,4,t.FLOAT,!1,80,N*16),t.vertexAttribDivisor(N+3,1);return{vao:q,v:G,e:V,instances:ae,capacity:0,small:!1}});t.bindVertexArray(null);let d=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,i.length);let h=(L,F)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,F,256,256,1,t.RGBA,t.UNSIGNED_BYTE,L)};i.forEach(h),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let m=t.getExtension("EXT_texture_filter_anisotropic");m&&t.texParameterf(t.TEXTURE_2D_ARRAY,m.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let g=(L,F)=>L.replace("#version 300 es",`#version 300 es
#define `+F),u=Qe(t,g(_i,"REFLECT"),g(Fr,"REFLECT")),p=Qe(t,ut,g(ft,"AIR")),v=Qe(t,ut,g(ft,"GLOW")),f=Qe(t,ut,g(ft,"CROSS")),y=Qe(t,ut,g(ft,"DOWN")),b=Qe(t,ut,g(ft,"EDGES")),w=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let L of[s,u,o,p,v,f,y,b])t.useProgram(L),w.forEach((F,q)=>{let G=t.getUniformLocation(L,F);G!==null&&t.uniform1i(G,q)});function S(L,F){return{fbo:t.createFramebuffer(),width:0,height:0,z:L?t.createTexture():null,color:F?t.createTexture():null}}let x=S(!0,!1),T=S(!0,!0),B=S(!0,!0),H=S(!1,!0),C=S(!1,!0),k=S(!1,!0),z=S(!1,!0),A=S(!1,!0),$=[x,T,B,H,C,k,z,A],Y=(L,F)=>{t.activeTexture(t.TEXTURE0+L),t.bindTexture(t.TEXTURE_2D,F)},le=(L,F,q)=>{if(!(L.width===F&&L.height===q)){L.width=F,L.height=q,t.bindFramebuffer(t.FRAMEBUFFER,L.fbo);for(let G of[L.color,L.z]){if(!G)continue;let V=G===L.z;Y(9,G),t.texImage2D(t.TEXTURE_2D,0,V?t.DEPTH_COMPONENT24:t.RGBA8,F,q,0,V?t.DEPTH_COMPONENT:t.RGBA,V?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let ae=L===x||!V&&L!==T?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,ae),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,ae),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,V?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,G,0)}if(L===x&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");Y(9,null)}};le(A,1,1);let ee=L=>{t.bindFramebuffer(t.FRAMEBUFFER,L.fbo),t.viewport(0,0,L.width,L.height)},Se=(L,F=!1)=>{for(let q=0;q<l.length;q++){let G=L.groups[q].n;if(!G)continue;t.bindVertexArray(l[q].vao);let V=e[q],ae=V.low>0&&(F||l[q].small);t.drawElementsInstanced(t.TRIANGLES,ae?V.low:V.count,t.UNSIGNED_SHORT,ae?V.count*2:0,G)}},pe=(L,F)=>{ee(L),t.useProgram(F),t.drawArrays(t.TRIANGLES,0,3)},_=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!_&&/swiftshader|llvmpipe|software/i.test(t.getParameter(_.UNMASKED_RENDERER_WEBGL)),update(L,F){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,d),h(F,L),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(L,F){let q=r.width,G=r.height,V=Math.max(L[46],1),ae=Ne(L,Qt),N=Ne(L,Kt),se=Ne(L,zt),ie=Ne(L,Yt);ie&&le(z,q,G);let ne=L[49]===4?3:4;le(x,V,V),le(T,q,G),se&&le(B,Math.ceil(q/2),Math.ceil(G/2)),N&&le(H,Math.ceil(q/2),Math.ceil(G/2)),ae&&(le(C,Math.ceil(q/ne),Math.ceil(G/ne)),le(k,C.width,C.height)),t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferSubData(t.UNIFORM_BUFFER,0,L);for(let be=0;be<l.length;be++){let Ee=l[be],ue=F.groups[be];ue.n&&(Ee.small=Pi(e[be],ue,L),t.bindBuffer(t.ARRAY_BUFFER,Ee.instances),ue.data.length>Ee.capacity&&(Ee.capacity=ue.data.length,t.bufferData(t.ARRAY_BUFFER,Ee.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,ue.data,0,ue.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),V>1&&(ee(x),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(a),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),Se(F,!0),t.disable(t.POLYGON_OFFSET_FILL)),Y(1,x.z),Y(4,A.color),se&&(ee(B),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(u),Se(F,!0),Y(4,B.color)),ee(T),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(s),Se(F),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),Y(2,T.color),Y(3,T.z),N&&pe(H,p),ae&&(pe(C,v),Y(6,C.color),pe(k,f),Y(6,k.color),pe(C,y)),Y(5,N?H.color:A.color),Y(7,ae?C.color:A.color),ie&&(pe(z,o),Y(6,z.color)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,q,G),t.useProgram(ie?b:o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let L of[s,a,u,o,p,v,f,y,b])t.deleteProgram(L);t.deleteBuffer(n),l.forEach(L=>{t.deleteBuffer(L.instances),t.deleteBuffer(L.v),t.deleteBuffer(L.e),t.deleteVertexArray(L.vao)}),t.deleteTexture(d);for(let L of $)t.deleteTexture(L.color),t.deleteTexture(L.z),t.deleteFramebuffer(L.fbo)}}}function ha(){let r=[];function e(){let k=qt();return r.push(k),k.getContext("2d")}let i=e();i.fillStyle="#17121e",i.fillRect(0,66,256,41),i.fillRect(0,220,256,6),i.fillStyle="#fff4dd",i.fillRect(0,70,256,22),i.fillRect(0,212,256,6),i.fillStyle="#ff6127",i.fillRect(0,33,256,30);let t=(k,z,A="#180f22")=>{k.fillStyle=A,k.fill(new Path2D(z))},s="#120d20df",a="#12092c66",o="#e0ccff33";t(i,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",a);let n=e(),l=e(),d=e(),h=e();for(let k of[n,l]){for(let z of[63,192])k.fillStyle=a,k.fillRect(z,0,2,256),k.fillStyle=o,k.fillRect(z+3,0,1,256),k.strokeStyle=s,k.lineWidth=.78,k.setLineDash([3,2]),k.beginPath(),k.moveTo(z+5,0),k.lineTo(z+5,256),k.stroke();t(k,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",s),t(k,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",a),t(k,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",o)}t(n,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",s),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",s);for(let k of[n,l,h])for(let z=0;z<49;z++){let A=43*z%256,$=(12*z*z+29*z)%251;k.fillStyle=a,k.fillRect(A,$,.65,3+z%6)}for(let k of[h,d]){k.fillStyle=a,k.fillRect(0,227,256,3),k.fillRect(0,183,256,1);for(let z=0;z<62;z++)k.fillStyle=s,k.fillRect(z*4,218,2.6,1.72)}for(let k of[-1,1]){d.save(),d.translate(k<0?256:0,0),d.scale(k,1),t(d,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",a),d.fillStyle=s;for(let z=0;z<5;z++)d.fillRect(94+4*z,103+2*z,2,6),d.fillRect(3+5*z,176+2*z,1.8,3);d.restore()}let m=e(),g=e();for(let k=0;k<42;k++){let z=6.12*k;m.fillStyle="#4935509e",m.fillRect(z,0,2,256),m.fillStyle="#10091bd0",m.fillRect(z+2.7,0,2,256)}m.fillStyle=s,m.fillRect(0,146,256,9),m.fillRect(0,215,256,4),t(g,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(g,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(g,"M124 146L121 0H132L133 154L149 256H111Z",s);let u=e(),p=e(),v=e();for(let k of[u,p]){k.strokeStyle=s,k.lineWidth=1.4,k.setLineDash([7,2]);for(let z of[142,147,224,232,237])k.beginPath(),k.moveTo(0,z),k.lineTo(256,z),k.stroke();k.fillStyle=a,k.fillRect(0,220,256,3);for(let z=0;z<6;z++)k.fillRect(43*z,0,1.42,141)}for(let k=0;k<3;k++)v.fillStyle=k===0?a:o,v.fillRect(0,16+k*33,256,5);v.fillStyle=s,v.fillRect(0,8,256,6);let f=(k,z,A,$)=>{k.fillStyle=$,k.fillRect(0,z,256,A)},y="#fff5dd",b="#1d172a",w="#fa3718";for(let k=0;k<12;k++){let z=e();if(k===0){z.drawImage(i.canvas,0,0);continue}if(k===1){for(let A=0;A<256;A+=5)for(let $=0;$<256;$+=4)z.fillStyle=a,z.fillRect($+A%2,A,1.2,2);f(z,199,14,b),f(z,219,12,y),f(z,232,8,b)}else if(k===2)t(z,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",y),f(z,193,6,b);else if(k===3||k===4){let A=k===3?w:b;t(z,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",A),t(z,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",y),f(z,219,21,A),f(z,212,6,y)}else k===5||k===7?(f(z,196,8,b),t(z,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",k===7?b:"#215532")):k===6||k===9?(f(z,166,24,y),f(z,151,8,y),t(z,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",k===9?"#ff385c":y)):k===10?(f(z,205,23,b),f(z,107,7,w),t(z,"M40 216L76 22H136L188 222L132 141L117 50Z",b)):(f(z,56,31,b),f(z,221,27,b),f(z,81,7,"#2be2ff"),f(z,95,3,b));t(z,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",a)}let S=e();S.fillStyle=b,S.textAlign="center",S.font='italic 800 222px "Barlow Condensed"',S.fillText("08",120,207,235),f(S,225,9,b);let x=e(),T=e(),B=e(),H=e(),C=e();for(let k of[x,T,B,C])for(let z=0;z<256;z+=4)k.fillStyle=a,k.fillRect(z,0,1.21,256);f(x,33,31,y),f(x,86,23,y),f(x,192,9,y),f(T,36,7,b);for(let k=0;k<9;k++)t(T,`M${k*33+4} 68l7 0 -9 98 -8 0Z`,b);return f(B,39,22,w),f(B,65,9,y),f(C,215,11,y),f(C,237,9,b),t(H,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",s),r}var Ve="#fff5d4",ye="#101027",$i=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],Cs=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],_s=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],Fs=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],Is=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ye(r,e,...i){r.fillStyle=e,r.beginPath(),r.moveTo(i[0],i[1]);for(let t=2;t<i.length;t+=2)r.lineTo(i[t],i[t+1]);r.closePath(),r.fill()}function We(r,e,i,t,s,a,o,n=0,l='800 italic 88px "Barlow Condensed"'){r.save(),r.textAlign="center",r.textBaseline="middle",r.font=l,r.translate(i,t),r.scale(s/Math.max(r.measureText(e).width,1),a/67),n&&(r.lineJoin="round",r.lineWidth=n,r.strokeStyle=ye,r.strokeText(e,0,0)),r.fillStyle=o,r.fillText(e,0,0),r.restore()}function at(r,e,i,t,s){r.fillStyle=s,r.beginPath(),r.arc(e,i,t,0,Math.PI*2),r.fill()}function Ii(r,e,i,t,s,a){Ye(r,a,e,i-s,e+.16*t,i-.18*s,e+t,i,e+.16*t,i+.18*s,e,i+s,e-.16*t,i+.18*s,e-t,i,e-.16*t,i-.18*s)}function $s(r,e,i,t,s,a){r.save(),r.translate(e,i),r.scale(t/100,t/100),r.rotate(-.19);for(let[o,n]of[[ye,6],[s,0]]){let l=39+n;Ye(r,o,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let o of[-1,1])at(r,o*16,-1,12,ye),at(r,o*16+2,0,7,Ve),at(r,o*16+5,-2,5,ye),Ye(r,a,o*45,-5,o*53,14,o*62,9,o*48,-15);Ye(r,Ve,-17,14,0,21,22,12,9,28,-9,26),r.restore()}function Ir(r,e,i,t=330){r.fillStyle=i;for(let s=0;s<t;s++){let a=e()*256,o=e()*256;r.fillRect(a,o,e()*3+.31,e()*1.6+.3)}}function Ds(r,e,i){let[t,s,a]=$i[e];for(let o=0;o<31;o++){let n=17+i()*219,l=89+i()*78,d=6+i()*15;at(r,n,l,d,o%2?a:t),at(r,n,l,d*.82,ye),o%3===0&&(r.fillRect(n,l,i()*2+1,49),at(r,n+1,l+49,1.8,ye))}for(let o=0;o<20;o++){let n=i()*220+15,l=i()*170+43;at(r,n,l,i()*5,o%2?t:a)}Ye(r,a,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ye(r,ye,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),r.save(),r.translate(128,132),r.rotate(-.12),r.transform(1,-.04,-.13,1,0,0);for(let[o,n,l]of[[10,t,18],[4,ye,12],[0,Ve,3]])We(r,Cs[e],o*.34,o,205,93,n,l);r.restore(),Ye(r,s,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),Ii(r,38,55,17,32,s),Ii(r,228,161,19,43,Ve),r.globalCompositeOperation="source-atop",Ir(r,i,"#14205e55"),r.globalCompositeOperation="source-over"}function Bs(r,e){let[i,t]=$i[e];r.fillStyle=ye,r.fillRect(0,0,256,256),r.fillStyle=Ve,r.fillRect(3,8,250,240),r.fillStyle=ye,r.fillRect(5,14,246,228),r.fillStyle=t,r.fillRect(12,29,52,197),We(r,String(e+1).padStart(2,"0"),38,128,39,133,ye),We(r,D[e].name.toUpperCase(),157,98,161,97,Ve),We(r,D[e].local.toUpperCase(),157,181,157,46,i)}function Hs(r,e){let i=e%2?Ve:"#ffdb17";r.strokeStyle=i,r.lineWidth=5,r.beginPath(),r.arc(128,128,120,0,2*Math.PI),r.stroke(),r.beginPath(),r.arc(128,128,100,.21,2.64),r.stroke(),r.save(),r.translate(128,128),r.rotate(-.145),We(r,D[e].short,0,-10,152,103,i),We(r,"PRISM   /   BAY",0,52,128,18,i),r.restore(),Ii(r,52,57,16,27,i),Ii(r,211,162,21,29,i)}function Us(r,e,i){let[t,s,a]=$i[e];r.fillStyle=s,r.fillRect(0,0,256,256),r.fillStyle=ye,r.fillRect(6,5,244,246),r.fillStyle=t,r.fillRect(12,10,232,231),Ye(r,a,12,11,166,11,29,235,12,228),Ye(r,s,244,12,244,219,69,236,164,128);for(let o=0;o<10;o++)for(let n=0;n<17;n++)at(r,21+o*9,27+n*9,(10-o)*.36,ye);$s(r,135,95,133,Ve,a),We(r,Fs[e],125,165,210,44,Ve,8),We(r,"PRISM FM  \u2022  88.5",130,208,178,22,ye,0,"88px Anton"),Ir(r,i,"#fffed766",470)}function Gs(r,e,i){let[t,s,a]=$i[e];r.fillStyle=ye,r.fillRect(0,0,256,256);for(let o=0;o<3;o++)r.fillStyle=o===1?a:s,r.fillRect(0,o*68,256,56),We(r,_s[e],128,o*68+25,224,46,o===1?Ve:ye);We(r,Is[e],123,225,207,33,t),Ir(r,i,"#56389955")}function ua(){let r=267,e=()=>((r=Math.imul(r,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(i,t)=>{let s=document.createElement("canvas");s.width=s.height=256;let a=s.getContext("2d");return[Ds,Bs,Hs,Us,Gs][Math.floor(t/7)](a,t%7,e),s})}var pa=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],js=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Ns=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function fa(r){let e=new Image;return e.src=ze("../art/"+r+".webp"),await e.decode(),e}function Os(r,e){let i=pa[(e+3)%8];r.fillStyle="#23223d",r.fillRect(0,0,256,256),r.lineWidth=3,r.strokeStyle=i,r.setLineDash([11,6]),r.strokeRect(10,10,236,236),r.setLineDash([]),r.fillStyle=i,r.textAlign="center",r.textBaseline="middle",r.font='italic 800 64px "Barlow Condensed"',r.fillText("REMIX",128,117,203),r.font="700 21px Barlow",r.fillStyle="#ffffff",r.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function Di(){let r=new Image;r.src=ze("finish.png");let[e,i]=await Promise.all([fa("ac"),Promise.all(Array.from({length:8},(s,a)=>fa("record-"+a))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),r.decode()]),t=Array.from({length:69},(s,a)=>{let o=document.createElement("canvas");o.width=o.height=256;let n=o.getContext("2d"),l=pa[a%8],d="#14132d",h=[0,3,6].includes(a%8)?d:"#fff7dd";if(n.fillStyle=l,n.fillRect(0,0,256,256),n.strokeStyle=h,n.lineWidth=6,n.strokeRect(6,6,244,244),n.textAlign="center",n.textBaseline="middle",a<16)n.fillStyle=h,n.font='italic 800 144px "Barlow Condensed"',n.scale(1,1.42),n.fillText(js[a],128,87,224);else if(a<24){let m=Ns[a%8];n.fillStyle=h,n.font="400 81px Anton";let g=216/m.length;n.scale(2.4,g/86);for(let u=0;u<m.length;u++)n.fillText(m[u],53,43+1548/g+86*u,88)}else a<32?n.drawImage(i[a-24],0,0,256,256):a<48?(n.clearRect(0,0,256,256),a===32?(n.fillStyle=d,n.beginPath(),n.arc(128,128,117,0,Math.PI*2),n.fill(),n.drawImage(e,26,65,209,130)):a<40?n.drawImage(i[a-33],14,14,228,228):(n.fillStyle=l,n.fillRect(13,39,230,174),n.fillStyle=h,n.font='italic 800 144px "Barlow Condensed"',n.fillText(String(88-a),128,122))):Os(n,a-48);return o});for(let s=0;s<8;s++){let a=document.createElement("canvas");a.width=a.height=256,a.getContext("2d").drawImage(r,0,s*256,256,256,0,0,256,256),t.push(a)}if(t.push(...ua()),t.length!==Mi)throw Error("Unexpected portrait offset");for(let s=0;s<4;s++)t.push(qt());if(t.push(...ha()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...aa()),t}var Ws=[c.x,c.y,c.z,c.age,c.speed,c.vy,c.lean,c.balance,c.effort,c.squash,c.bail,c.airtime,c.thrust,c.recoil_x,c.recoil_y,c.recoil_z,c.grade_x,c.grade_z],Vs=[c.yaw,c.travel,c.stride,c.spin,c.flip],Bi=class{before=new Float32Array(ve);frame=new Float32Array(ve);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,i){let t=this.before,s=this.frame;if(s.set(e),!this.ready||i>=1||Math.abs(e[c.age]-t[c.age])>.014||Math.abs(e[c.x]-t[c.x])>2||Math.abs(e[c.y]-t[c.y])>2||Math.abs(e[c.z]-t[c.z])>2)return s;let a=1-Math.max(0,i);for(let n of Ws)s[n]+=(t[n]-s[n])*a;for(let n of Vs){let l=t[n]-s[n];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),s[n]+=l*a}let o=s[c.wheel_angle]-t[c.wheel_angle];return s[c.wheel_angle]-=(o<0?o+Math.PI*2:o)*a,t[c.mode]===s[c.mode]?s[c.blend]+=(t[c.blend]-s[c.blend])*a:s[c.from_yaw]=t[c.yaw]-s[c.yaw],t[c.trick]===s[c.trick]&&t[c.trick_left]>=s[c.trick_left]&&(s[c.trick_left]+=(t[c.trick_left]-s[c.trick_left])*a),s}},Jt=class{next=0;cap=-1;reset(){this.cap=-1}due(e,i){if(!i)return this.cap=0,!0;let t=1e3/i;return(this.cap!==i||e-this.next>t*2)&&(this.next=e,this.cap=i),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Ae={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},pt={},ji=new Uint16Array(16),ei=[];for(let r of Object.values(Ae))if(r.bit){for(let e of[r.key,...r.alt??[]])pt[e]=r.bit;ji[r.pad]=r.bit}else ei[r.pad]||(ei[r.pad]=r.key);var qs=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],Zs=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function Q(r){let e=qs[r],i=o=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+o+"</svg>",t=r<4?"face":r<6?"bumper":r<8?"trigger":r<10?"system":r<12?"stick":"cross",s=e;if(t==="system"&&(s=i('<path d="'+Zs[r-8]+'"/>')),t==="cross"){let o=[0,180,270,90][r-12];s=i('<g transform="rotate('+o+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let a=r>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+a+'" title="'+a+'">'+s+"</span>"}var Ni=(r,e)=>{let i=Ae[r];return e==="xbox"?Q(i.pad):e==="touch"?"<strong>"+i.touch+"</strong>":"<kbd>"+i.label+"</kbd>"},fe=(r,e)=>"<span>"+Q(r)+" "+e+"</span>",j=(r,e)=>(r&1<<e)!==0;function Ui(r,e,i=.15,t=1){let s=Math.hypot(r,e);if(!Number.isFinite(s)||s<=i)return{x:0,y:0};let a=Math.pow(Math.min(1,(s-i)/(1-i)),t)/s;return{x:r*a,y:e*a}}function Hi(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var Gi=class{value=Hi();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;origin=Hi();poll(e,i){this.unplugged=this.active&&!e.some(x=>x?.connected&&x.index===this.value.id);let t,s=-1;for(let x of e){if(!x?.connected||x.buttons.length<4)continue;let B=(x.buttons.some(H=>H.pressed||H.value>.33)||x.axes.slice(0,4).some(H=>Math.abs(H)>this.dead+.05)?4:0)+(x.index===this.value.id?2:0)+(x.mapping==="standard"?1:0);B>s&&(t=x,s=B)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=Hi();return}let a=this.value.id===t.index?this.value:Hi(),o=Ui(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),n=Ui(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let x=0;x<Math.min(16,t.buttons.length);x++){let T=t.buttons[x];(T.pressed||T.value>(j(a.bits,x)?.19:.34))&&(l|=1<<x)}let d=l&~a.bits,h=+j(l,15)-+j(l,14),m=+j(l,13)-+j(l,12),g=h||(!m&&Math.abs(o.x)>.53?Math.sign(o.x):0),u=m||(!h&&Math.abs(o.y)>.53?Math.sign(o.y):0),v=m||!h&&Math.abs(o.y)>Math.abs(o.x)?2*u:g,f=0,y=0;this.repeat-=i,v&&(!this.direction||v!==this.direction||this.repeat<=0)&&(f=Math.abs(v)===1?v:0,y=v===2?1:v===-2?-1:0,this.repeat=this.direction===v?.094:.317),this.direction=v;let b=a.id===t.index?this.origin:a,w=Math.max(Math.abs(b.x-o.x),Math.abs(b.y-o.y),Math.abs(b.rx-n.x),Math.abs(b.ry-n.y)),S=Math.max(Math.hypot(o.x,o.y),Math.hypot(n.x,n.y));return this.moved=!!d||w>.046&&S>.055,this.value={id:t.index,bits:l,edge:d,released:a.bits&~l,x:o.x,y:o.y,rx:n.x,ry:n.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:f,dy:y,dt:i},(this.moved||S<.02||t.index!==b.id)&&(this.origin=this.value),t}};var Ct={push:{name:"Push",key:"KeyW",axis:"\u2191"},left:{name:"Turn left",key:"KeyA",axis:"\u2190"},brake:{name:"Brake",key:"KeyS",axis:"\u2193"},right:{name:"Turn right",key:"KeyD",axis:"\u2192"}},ti=["jump","grab","spin","flip","special","slide","manual","grind","boost","reset"],st=["push","brake","left","right",...ti,"remix","map"],Dr=r=>Object.hasOwn(Ct,r),Wi=r=>Dr(r)?Ct[r].name:Ae[r].title,Oi=st.map(r=>Dr(r)?Ct[r].key:Ae[r].key),ii=ti.map(r=>Ae[r].pad),ga=new Map;for(let r of ti){let e=Ae[r];if("alt"in e)for(let i of e.alt)ga.set(i,e.key)}var mt=()=>({keys:Oi.slice(),pad:ii.slice()}),ba={Space:"Space",ShiftLeft:"Shift",Backquote:"`",Minus:"\u2212",Equal:"=",Backslash:"\\",Semicolon:"Semi",Quote:"'",Comma:",",Period:".",Slash:"/",NumpadAdd:"Pad +",NumpadSubtract:"Pad \u2212",NumpadMultiply:"Pad \xD7",NumpadDivide:"Pad \xF7",NumpadDecimal:"Pad ."},$r=r=>ba[r]??r.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Pad "),va=r=>typeof r=="string"&&(Object.hasOwn(ba,r)||/^(Key[ACDEFGIJKLMQRSVWXYZ]|Digit[0-9]|Numpad[0-9])$/.test(r));function ya(r){if(!r||typeof r!="object")return!1;let{keys:e,pad:i}=r;return Array.isArray(e)&&e.length===Oi.length&&new Set(e).size===e.length&&e.every(va)&&Array.isArray(i)&&i.length===ii.length&&new Set(i).size===i.length&&i.every(t=>ii.includes(t))}function ma(r,e,i){let t=r.indexOf(i),s=r.slice();return t>=0&&(s[t]=r[e]),s[e]=i,s}var Pt=class{constructor(e=mt()){this.data=e;Oi.forEach((i,t)=>this.codes.set(e.keys[t],i));for(let[i,t]of ga)this.codes.has(i)||this.codes.set(i,t);for(let i=0;i<16;i++)this.buttons[i]=i;e.pad.forEach((i,t)=>{this.buttons[i]=ii[t]})}data;codes=new Map;buttons=new Uint8Array(16);code(e){let i=e==="ShiftRight"?"ShiftLeft":e;return this.codes.get(i)??(Oi.includes(i)?"":i)}key(e){return $r(this.data.keys[st.indexOf(e)])}keys(e){let i=this.key(e);if(Dr(e))return i;let t=Ae[e];if(!("alt"in t))return i;let s=t.alt.find(a=>a!=="ShiftRight"&&!a.startsWith("Digit")&&this.code(a)===t.key&&$r(a)!==i);return s?i+" / "+$r(s):i}pad(e){let i=ti.indexOf(e);return i===-1?Ae[e].pad:this.data.pad[i]}prompt(e,i){return i==="xbox"?Q(this.pad(e)):i==="keyboard"&&st.includes(e)?"<kbd>"+this.key(e)+"</kbd>":Ni(e,i)}direction(e){return"<kbd>"+this.key(e)+"</kbd>"}movement(e){if(e==="xbox")return Q(10);if(e==="touch")return"Stick";let i=["push","left","brake","right"].map(t=>this.key(t));return"<kbd>"+i.join(i.every(t=>t.length===1)?"":" ")+"</kbd>"}assign(e,i){if(typeof i=="string"){let t=i==="ShiftRight"?"ShiftLeft":i;if(va(t))return{...this.data,keys:ma(this.data.keys,st.indexOf(e),t)}}else{let t=ti.indexOf(e);if(t!==-1&&ii.includes(i))return{...this.data,pad:ma(this.data.pad,t,i)}}}};var xa=r=>({id:r.pointerId,x:r.clientX,y:r.clientY,touch:r.pointerType==="touch"}),ka=(r,e)=>Math.max(26,Math.hypot(r.x-e.x,r.y-e.y)),_t=class{a;b;get active(){return!!this.a}get pinching(){return!!this.b}begin(e){if(!this.a)this.a=xa(e);else if(!this.b&&this.a.touch&&e.pointerType==="touch"&&e.pointerId!==this.a.id)this.b=xa(e);else return!1;return!0}move(e){let{a:i,b:t}=this;if(!i)return;let s=i.id===e.pointerId?i:t?.id===e.pointerId?t:null;if(!s)return;let a=t?ka(i,t):1,o=e.clientX-s.x,n=e.clientY-s.y;return s.x=e.clientX,s.y=e.clientY,t?{x:0,y:0,zoom:Math.log(a/ka(i,t))}:{x:o,y:n,zoom:0}}end(e){this.a?.id===e?(this.a=this.b,this.b=void 0):this.b?.id===e&&(this.b=void 0)}clear(){this.a=this.b=void 0}};var Br=480,Vi=class{edges=[];get first(){return this.edges[0]}get pressed(){return this.first?.bits??0}push(e,i,t){if(!e)return;let s=this.edges.at(-1);if(!s||s.bits&e||s.bits&Br&&e&Br){this.edges.length<6&&this.edges.push({bits:e,gas:i,turn:t});return}e&(Br|4)&&(s.bits&4&&s.gas<-.62||(s.gas=i),s.turn=t),s.bits|=e}brake(e,i){if(e>=-.62)return;let t=this.edges.at(-1);t&&t.bits&4&&t.gas>=-.62&&(t.gas=e,t.turn=i)}consume(){this.edges.length&&this.edges.shift()}clear(){this.edges.length=0}};var wa=r=>Math.max(-1,Math.min(1,r)),Qs="input,select,textarea,[contenteditable=true]",Hr=r=>r.pointerType==="touch"||r.pointerType==="pen"?"touch":"keyboard",Ma=r=>Math.min(.64,Math.max(-.42,r)),Sa=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Ys(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var qi=class{constructor(e,i){this.canvas=e;let t={signal:i};window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let l=this.isMenu();if(n.repeat||this.using("keyboard"),l&&this.captureKey){n.preventDefault(),n.stopImmediatePropagation(),n.repeat||this.captureKey(n.code);return}let d=l?n.code:this.layout.code(n.code);if(d){if((n.code==="F11"||n.code==="F3")&&n.preventDefault(),l&&n.target instanceof HTMLElement){if(n.target.matches(Qs)&&n.code!=="Escape"||(n.code==="Enter"||n.code==="Space")&&n.target.matches("button,a,summary"))return;n.code.startsWith("Arrow")&&n.preventDefault()}!l&&(Sa.has(d)||pt[d]||d==="Tab"||d==="Enter")&&n.preventDefault(),(!n.repeat||l&&d.startsWith("Arrow"))&&(this.unlock(),this.command(d),!l&&!this.isMenu()&&(this.keyboard.has(n.code)||this.push(pt[d]),this.keyboard.set(n.code,d),this.keys.add(d),Sa.has(d)&&this.sampleAxes()))}},t),window.addEventListener("keyup",n=>{let l=this.keyboard.get(n.code);if(l){this.keyboard.delete(n.code);for(let d of this.keyboard.values())if(d===l)return;this.keys.delete(l)}},t),window.addEventListener("blur",()=>this.clear(),t);let s=-1;window.addEventListener("pointerdown",n=>{this.gamepad&&this.isMenu()?s=n.pointerId:this.using(Hr(n)),this.unlock()},{...t,capture:!0});let a=n=>{if(n.pointerId!==s)return;s=-1;let l=Hr(n);window.setTimeout(()=>{i.aborted||this.using(l)},0)};window.addEventListener("pointerup",a,{...t,capture:!0}),window.addEventListener("pointercancel",()=>{s=-1},t),e.addEventListener("pointerdown",n=>{this.isMenu()||!this.gesture.begin(n)||(e.focus({preventScroll:!0}),e.setPointerCapture(n.pointerId),n.button===1&&(n.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",n=>n.preventDefault(),t),e.addEventListener("pointermove",n=>{if(this.isMenu())return;let l=this.gesture.move(n);if(!l)return;this.using(Hr(n));let{x:d,y:h,zoom:m}=l;if(this.gesture.pinching){this.dolly(m*2.65);return}let g=n.pointerType!=="mouse";g||n.buttons&2?(this.orbit+=d*(g?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=d*.0049*this.sensitivity,this.tilt=Ma(this.tilt+(this.invert?-1:1)*h*(g?1.12/Math.max(240,e.clientHeight):.0033))},t);let o=n=>{this.gesture.end(n.pointerId),this.gesture.active||(this.middle=!1)};for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,o,t);e.addEventListener("wheel",n=>{if(this.isMenu()||n.ctrlKey)return;this.using("keyboard"),n.preventDefault();let l=n.deltaY*(n.deltaMode===1?32:n.deltaMode===2?360:1);this.dolly(Math.max(-.45,Math.min(.45,l*.003)))},{...t,passive:!1})}canvas;keys=new Set;keyboard=new Map;touch=new Map;buttons=new Map;reader=new Gi;layout=new Pt;captureKey;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;stickId=-1;gesture=new _t;viewHeld=!1;viewAdjusted=!1;get changingDistance(){return this.viewHeld||this.gesture.pinching}dolly(e){this.zoom=Math.max(-1.5,Math.min(2,this.zoom+e))}invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};padRiding=!1;padSuppress=0;queued=new Vi;get pending(){return this.queued.first}get pressed(){return this.queued.pressed}middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.gesture.active||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.viewHeld=this.viewAdjusted=!1,this.device=e,this.deviceChange(e))}sampleAxes(){let{x:e,y:i}=this.reader.value,t=(d,h)=>+(this.keys.has(d)||this.keys.has(h)),s=t("KeyA","ArrowLeft"),a=t("KeyD","ArrowRight"),o=t("KeyW","ArrowUp"),n=t("KeyS","ArrowDown"),l=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.turn=wa((s||a?a-s:(this.padRiding?e:0)+this.joyX)*this.turnRate),this.gas=o||n?o-n:wa(l-(this.padRiding?i:0)),this.queued.brake(this.gas,this.turn)}push(e){e&&(this.sampleAxes(),this.queued.push(e,this.gas,this.turn))}consume(){this.queued.consume()}discardEdges(){this.queued.clear(),this.look=0}holdReset(e,i){let t=-1,s=0,a=!1,o=()=>{t=-1,clearTimeout(s)};e.addEventListener("pointerdown",n=>{t===-1&&(a=!1,!(this.isMenu()||!i())&&(e.setPointerCapture(n.pointerId),t=n.pointerId,s=window.setTimeout(()=>{t===n.pointerId&&!this.isMenu()&&!document.hidden&&i()&&(a=!0,this.command("KeyP"))},460)))});for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,l=>{t===l.pointerId&&o()});e.addEventListener("click",n=>{a&&n.detail!==0&&(n.stopPropagation(),n.preventDefault()),a=!1}),e.addEventListener("contextmenu",n=>n.preventDefault())}touchButton(e,i){let t=(a,o,n)=>{let l=this.buttons.get(a);l!==o&&(this.touch.set(a,n),this.buttons.set(a,o),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(pt[n]),o.classList.add("held"))};e.addEventListener("pointerdown",a=>{this.isMenu()||(a.preventDefault(),e.setPointerCapture(a.pointerId),t(a.pointerId,e,i))}),e.addEventListener("pointermove",a=>{if(!this.touch.has(a.pointerId))return;let o=document.elementFromPoint(a.clientX,a.clientY)?.closest("[data-touch]");o?.dataset.touch&&t(a.pointerId,o,o.dataset.touch)});let s=a=>{if(!this.touch.has(a.pointerId))return;let o=this.buttons.get(a.pointerId);this.touch.delete(a.pointerId),this.buttons.delete(a.pointerId),o&&![...this.buttons.values()].includes(o)&&o.classList.remove("held")};for(let a of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(a,s)}joystick(e){let i=e.firstElementChild,t=a=>{let o=e.getBoundingClientRect(),n=(a.clientX-o.x-o.width*.5)/(o.width*.36),l=(a.clientY-o.y-o.height*.5)/(o.height*.36),d=Ui(n,-l,.088,1.08);this.joyX=d.x,this.joyY=d.y,this.autoPush&&(d.y>.26&&(this.cruising=!0),d.y<-.16&&(this.cruising=!1)),this.sampleAxes();let h=Math.max(1,Math.hypot(n,l));i.style.transform="translate("+n/h*o.width*.296+"px,"+l/h*o.height*.296+"px)"};e.onpointerdown=a=>{this.stickId!==-1||this.isMenu()||(a.preventDefault(),this.stickId=a.pointerId,e.setPointerCapture(a.pointerId),t(a),e.classList.add("engaged"))},e.onpointermove=a=>{a.pointerId===this.stickId&&t(a)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,i.style.transform="",e.classList.remove("engaged")};let s=a=>{a.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=s}poll(e){if(document.hidden)return;let i=this.reader.poll(Ys(),e),t=this.reader.value;if(this.actuator=i?.vibrationActuator,this.reader.unplugged&&(this.gamepad||this.padRiding)){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let s=t.bits&~this.padSuppress;if(this.isMenu()){this.padRiding=!1,i&&this.gamepad&&this.navigate(t);return}let o=0,n=0,l=0,d=!!(s||t.x||t.y||t.rx||t.ry);if(this.padRiding=!!i&&(this.gamepad||this.padRiding&&d),this.padRiding){if(j(t.edge&s,8)&&(this.viewHeld=!0),this.viewHeld)if(j(s,8))j(t.edge&s,3)?(this.viewAdjusted=!0,this.padSuppress|=8,s&=-9,this.command("KeyP")):Math.abs(t.ry)>.095&&(this.dolly(t.ry*e*3.1),this.viewAdjusted=!0);else{let h=!this.viewAdjusted&&j(t.released,8);if(this.viewHeld=this.viewAdjusted=!1,h){this.command("KeyM");return}}for(let h=0;h<16;h++){if(h===8)continue;let m=this.layout.buttons[h];if(j(s,h)&&(n|=ji[m]),j(t.edge&s,h)&&(l|=ji[m]),!(!ei[m]||!j(t.edge&s,h))&&(this.command(m===13&&this.tracing()?"KeyP":ei[m]),this.isMenu()))return}!this.viewHeld&&(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=Ma(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(l)}for(let h of this.keys)o|=pt[h]||0;for(let h of this.touch.values())o|=pt[h]||0;this.held=o|n|(this.middle?1:0),this.sampleAxes(),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,i){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:i,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.keyboard.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.gas=this.look=this.turn=this.orbitTime=0,this.padRiding=!1,this.gesture.clear(),this.viewHeld=this.viewAdjusted=!1,this.queued.clear(),this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var X=(r,e,i)=>Math.min(i,Math.max(e,r)),gt=(r,e,i,t)=>r+(e-r)*(1-Math.exp(-i*t)),Ur=r=>Math.atan2(Math.sin(r),Math.cos(r));function Ft(r,e,i,t,s,a,o,n,l){for(let h=0;h<e;h+=8){let m=r[h];if(m!==1&&m!==2&&m!==4&&m!==6)continue;let g=i-r[h+1],u=s-r[h+3],p=t-r[h+2],v=r[h+4],f=r[h+5],y=r[h+6];if(Math.abs(g)>v*.5+.124+l||Math.abs(u)>y*.5+.124+l||p+Math.min(0,o*l)>f*.5+.124||p+Math.max(0,o*l)<-f*.5-.124)continue;let b=0,w=l;for(let S=0;S<3;S++){let x=S===0?g:S===1?p:u,T=S===0?a:S===1?o:n,B=r[h+4+S]*.5+.124;if(Math.abs(T)<1e-6){if(Math.abs(x)>B){w=-1;break}}else{let H=(-B-x)/T,C=(B-x)/T;if(H>C){let k=H;H=C,C=k}if(b=Math.max(b,H),w=Math.min(w,C),b>w)break}}if(!(b>w)){if(m===2||m===4){let S=r[h+7]%4,x=.5+(S===0?-u/y:S===1?g/v:S===2?u/y:-g/v),T=S===0?-n/y:S===1?a/v:S===2?n/y:-a/v,B=H=>{let C=X(x+T*H,0,1);return f*((m===2?C:C*C)-.5)+.124};if(B(b)<p+o*b){let H=(1-x)/T;if(H>b&&H<w&&B(H)>=p+o*H&&(w=H),B(w)<p+o*w)continue;for(let C=0;C<9;C++){let k=(b+w)*.5;B(k)>=p+o*k?w=k:b=k}}}b<.001&&w<l||(l=Math.min(l,Math.max(.126,b-.071)))}}return l}function Xs(r,e,i,t,s,a){let o=t-r[32],n=s-r[33],l=a-r[34],d=0;for(let h=0;h<i*8;h+=8){if(e[h]!==7)continue;let m=r[32]-e[h+1],g=r[33]-e[h+2],u=r[34]-e[h+3],p=e[h+4]*.5,v=e[h+5]*.5,f=e[h+6]*.5,y=Math.max(Math.abs(m)-p,Math.abs(g)-v,Math.abs(u)-f);if(y>12)continue;let b=y;for(let w=.125;w<=1;w+=.125)b=Math.min(b,Math.max(Math.abs(m+o*w)-p,Math.abs(g+n*w)-v,Math.abs(u+l*w)-f));d=Math.max(d,X((.9-b)*1.55,0,1)+X((1.26-y)*1.32,0,2.5))}r[52]=t,r[53]=s,r[54]=a,r[55]=d}var Zi=class{lift=0;bias=0;eye=0;yaw=0;y=0;arm=4.85;zoom=0;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,i,t,s,a=e.rider){let o=a[c.speed],n=this.first||t>.5;this.first=!1;let l=a[c.yaw]+i.orbit,d=t*(i.orbiting?14:this.reduced?6.9:8.9),h=Ur(l-this.yaw)*(1-Math.exp(-t*(i.orbiting?26:this.reduced?11:14.7)));this.yaw=n?l:this.yaw+X(h,-d,d);let m=this.yaw,g=a[c.y]+a[c.recoil_y];this.y=n?g:gt(this.y,g,a[c.vy]<0?12:16,t),this.boost=gt(this.boost,a[c.boosted],7,t),this.zoom=n?i.zoom:gt(this.zoom,i.zoom,16,t);let u=4.85+this.zoom+o*.035+this.boost*.36+(s<1?1.19:0),p=-Math.sin(m),v=Math.cos(m),f=a[c.mode]===1||a[c.mode]===3||this.reduced?0:X(-p*a[c.grade_x]-v*a[c.grade_z],-.5,.5);this.grade=n?f:gt(this.grade,f,7,t);let y=g+1.2,b=a[c.x]+a[c.recoil_x],w=a[c.z]+a[c.recoil_z],S=.209+i.tilt-this.grade*.255+(this.y+1.26-y)/u,x=e.world,T=e.count*8,B=n?0:gt(this.lift,0,5,t),H=n?0:gt(this.bias,0,5,t),C=Math.max(-.155,S+B),k=H,z=-Math.sin(m+k),A=Math.cos(m+k),$=Ft(x,T,b,y,w,z,C,A,u);if($<u-.18){let G=C,V=$;for(let N of[.08,.18,.31,.49,.7,.93,1.19,1.49]){if(u-3.32*N<=V)break;for(let se of[-1,1]){let ie=H+N*se;if(Math.abs(ie)>1.55)continue;let ne=Ft(x,T,b,y,w,-Math.sin(m+ie),G,Math.cos(m+ie),u),be=ne-3.32*N-.46*Math.abs(ie);be>V+.045&&(k=ie,$=ne,V=be)}}if(k!==H){let N=H,se=k;for(let ie=0;ie<6;ie++){let ne=(N+se)*.5;Ft(x,T,b,y,w,-Math.sin(m+ne),G,Math.cos(m+ne),u)>=$?se=ne:N=ne}k=se,V=$-3.32*Math.abs(k-H)-.46*Math.abs(k)}let ae=$;for(let N of[.06,-.098,.34,.49,.68,.89,1.06,1.28,1.52]){let se=Ft(x,T,b,y,w,z,N,A,u);se-Math.abs(N-G)*3.1>V+.04&&(ae=se,C=N,V=se-Math.abs(N-G)*3.1)}if(C!==G){k=H,$=ae;let N=C,se=G;for(let ie=0;ie<6;ie++){let ne=(N+se)*.5;Ft(x,T,b,y,w,z,ne,A,u)>=$?N=ne:se=ne}C=N}else z=-Math.sin(m+k),A=Math.cos(m+k)}$=Math.min($,u*Math.sqrt((1+S*S)/(1+C*C))),this.bias=k,this.lift=C-S,this.arm=n?$:Math.min($,gt(this.arm,$,8,t));let Y=y+C*this.arm,le=t*Math.max(Math.abs(a[c.vy])+5,20),ee=n?Y:X(Y,this.eye-le,this.eye+le);if(ee!==Y){let G=!1;for(let V of[0,.55,-.48]){let ae=y+V,N=(ee-ae)/this.arm;if(Ft(x,T,b,ae,w,z,N,A,this.arm)>=this.arm){G=!0;break}}G||(ee=Y)}this.eye=ee;let Se=Math.atan2(ee-this.y-1.33,this.arm+1.28)+.022+.019*X(-a[c.vy]/10,0,1),pe=Math.atan2(ee-g-.99,this.arm),_=X((.93-s)*3,0,1),L=pe+(Se-pe)*X((this.arm-1.1)/2.8,0,1)+_*.071,F=(this.fov+(this.reduced?0:X(o*.32,0,8)+this.boost*5))*.01745329,q=e.frame(b+z*this.arm,ee,w+A*this.arm,m+k,L,s,F,36);return Xs(q,x,e.count,b,g+1,w),q}};function La(r,e,i,t){let s=e*r[3]+i*r[7]+t*r[11]+r[15],a=(e*r[0]+i*r[4]+t*r[8]+r[12])/s,o=(e*r[1]+i*r[5]+t*r[9]+r[13])/s;return{x:.5+a*.5,y:.5-o*.5,w:s}}var Ta=["idle","speed","jump","grab","spin","flip","special","double","land","rail","grindTrick","pop","transfer","manual","slide","switchback","wall","kick","boost","chain","flow","bank","wallTrick","air"],ri=r=>typeof r=="string"?r:r[0],Ki=r=>typeof r=="string"?1:r[1],Js={speed:"Reach",jump:"Jump",grab:"Grab",spin:"Spin",flip:"Flip",special:"Special",double:"Double jump",land:"Clean landing",rail:"Grind",grindTrick:"Rail trick",pop:"Rail pop",transfer:"Rail transfer",manual:"Manual",slide:"Powerslide",switchback:"Switchback",wall:"Wall ride",kick:"Wall kick",boost:"Boost",chain:"Chain",flow:"Flow",bank:"Bank your line",wallTrick:"Wall trick",air:"Air time"};function It(r,e){let i=ri(r),t=Js[i];if(typeof r=="string")return t;let s=i==="speed"?" km/h":i==="air"?" s":i==="flow"?"%":i==="chain"?" moves":" m",a=e===void 0?"":(i==="air"?Math.floor(e*10)/10:Math.floor(e))+"/";return t+" "+a+r[1]+s}function _e(r,e,i,t,s,a,o){let[n,l,d=0,h=0]=t,m=D[e];return{id:"lesson-"+r,kind:12,chapter:-1,index:-1,zone:e,title:i,speaker:r,steps:s,line:a,ending:o,start:[m.x+n,d,m.z+l],yaw:h,seconds:0,gates:[],target:0,goal:0}}var He=[_e(0,0,"First push",[0,97],[["speed",20],"jump","grab","land"],"See the orange ramp? Push straight at it. Jump, tuck a skate up and let the wheels find the pavement.","There you go. Next delivery, I\u2019ll let you carry the soup."),_e(2,1,"Two revolutions",[0,100],[["speed",24],"spin","double","spin","land"],"Pop up with a spin. Tap Jump in midair for more time, then spin again. Give yourself room to unwind.","That\u2019s twice around the arcade for one credit."),_e(5,3,"Above the beds",[0,98],["jump","double","flip","land"],"Go up twice before you flip. I spent all morning staking the tomatoes and I\u2019d love to keep it that way.","Clear over the seedlings. There\u2019s a basil cutting here with your name on it."),_e(10,5,"Needle drop",[0,99],[["speed",28],["manual",8],"grab",["manual",6],"bank"],"Start on your back wheels. Take a grab, then hold Manual before you land. Release it and coast to save the line.","Listen. One set of wheels right across the break."),_e(6,2,"Tight turnaround",[36,86],[["speed",44],["slide",3],"switchback",["speed",50]],"Get moving, slide for three metres, then let go. Press brake and Slide together for the tightest turn on the pier.","That saves me a forty-metre walk with the projector."),_e(1,2,"Hot metal",[7.68,98],[["rail",6],"grindTrick","pop","land"],"Follow the yellow rail. Hold Grind as you reach it, throw a trick on the steel and jump off into the gap.","I could pick that sound out in a shipyard."),_e(4,5,"Mind the gap",[5.7,96],[["rail",13],"pop","transfer","grindTrick"],"Skate straight down the freight line. Jump near the end of the first rail and hold Grind to catch the next.","Two rails, one line. I\u2019m billing the transit board for the new connection."),_e(3,4,"Wet paint",[7.4,-20,0,.31],[["speed",32],["wall",4],"kick","land"],"I\u2019ve lined you up with the right wall. Push straight ahead. Jump at speed and let the side of the channel catch you. Jump again to kick away.","Nice arc. Think I\u2019ll use that for the mural."),_e(8,1,"Breakfast rush hour",[0,102],[["flow",20],["boost",10],["speed",87]],"Mix grabs, spins and flips to charge Flow. Keep Boost down until you outrun the breakfast tram.","Fast enough to get toast to the table before the butter melts."),_e(7,6,"High wire",[-82,5.54,16,Math.PI/2],[["rail",16],"grindTrick","pop","special",["air",.45]],"Ride the cable straight out over the harbor. Do a rail trick, jump clear, then try your special above the water.","That one got a whistle from the kite club."),_e(9,0,"Sign your name",[0,98],["grab","spin","flip",["chain",6],"bank"],"Three different shapes in the air. Join them with manuals and clean landings. Once you\u2019ve linked six moves, roll it out.","I\u2019d know that line anywhere. It\u2019s got your handwriting."),_e(11,4,"Echo test",[-7.4,-20,0,-.31],[["speed",32],["wall",3],"wallTrick","kick","grab","land"],"Try the left wall. Do a trick while your wheels are sideways, jump away and add a grab before landing.","My echo just asked for another lap.")];function Qi(r){let e=He.findIndex(i=>i.id===r.id);return e<0?void 0:He[e+1]}var za=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var $t=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],Aa=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],Ra=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var si=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Flow trial","Pursuit","Beat session","Skill line","Festival relay","Endless Flow","Crew lesson"],Gr=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function ni(r){if(r.steps)return r.steps.map(t=>It(t)).join(" \u2192 ");if(r.kind===11)return"Keep one chain alive. Bank it on a clean landing.";let e=r.gates.length?r.kind===3||r.kind===4?"Visit and light "+r.gates.length+(r.gates.length===1?" mural":" murals"):"Pass "+r.gates.length+" gates in order":"",i=r.goal?Gr[r.goal]+" \xD7 "+r.target.toLocaleString("en-US"):"";return[e,i].filter(Boolean).join("  /  ")}var Yi=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed.","Start with any scored move. Use manuals and grinds to keep it going. Coast until the chain banks. A bail drops the whole line.","Follow the steps at your own pace. Reset lines up another attempt."];function oi(r){let e=D[r];return[e.x,r===6?16:0,e.z+(r===6?93:97)]}var ai=(r,e)=>{let i=za[r],t=i.markers.find(s=>s.kind===10&&s.id===e);return[t.x+i.x,t.y,t.z+i.z,6.4,e+1]},li=Array.from({length:7},(r,e)=>[ai(e,0),ai(e,1),ai(e,2)]);function re(r,e,i,t=6.9,s=-1){let a=D[r];return[a.x+e,s,a.z+i,t,0]}var tn=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function rn(r,e){if(e===1)return tn[r].map(([s,a])=>re(r,s,a,7.8));let i=[80,61,42,21,0,-27,-52,-76,-101,-124],t=r===1||r===4;return i.slice(0,e===2?8:10).map((s,a)=>{let o=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][a]:t?-Math.min(5,a):0;return re(r,o,s,e===3?4.3:7)})}var an=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],sn=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function ci(r,e,i,t,s,a,o,n=-1,l=-1){let[d,h,m=0,g=0,u=-1]=s,p=u===4?[ai(i,0)]:u===5?[ai(i,1)]:u===6?li[i]:u>=0?rn(i,u):[];return{id:r,title:e,zone:i,speaker:t,line:a,ending:o,kind:d,seconds:h,goal:m,target:g,gates:p,start:oi(i),yaw:0,chapter:n,index:l}}var xe=$t.flatMap(([,r,e],i)=>e.map(([t,s,a,o],n)=>{let l=[[0,n===0&&i===0?88:62,0,0,0],[2,85+i*4,0,0,1],[3,160,0,0,4],an[r],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return ci("chapter-"+i+"-"+n,s,r,t,l[n],a,o,i,i*7+n)})),nn=[[re(6,0,64),re(6,0,106),re(1,0,-117),re(1,-4,-78),re(1,-4,-31),re(1,2,-8),re(1,3,37),re(1,0,77)],[re(1,0,79),re(1,-4,42),re(1,1,12),re(1,0,-46),re(1,0,-95),re(1,0,-122),re(1,-8,-97),re(1,-8,-30),re(1,-8,15),re(1,1,35),re(1,0,94),re(1,0,130),re(0,0,-100),re(0,0,-55),re(0,0,0),re(0,0,77)],[0,1,6].flatMap((r,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(i=>re(r,0,i,10)))];for(let r=0;r<3;r++){let[e,i,t,s]=Aa[r],a=ci("finale-"+r,i,[6,1,0][r],e,[r===1?7:10,[150,210,280][r],r===2?1:0,r===2?3e3:0],t,s,7,49+r);a.gates=nn[r],r===0&&(a.start=[0,16,-560],a.yaw=Math.PI),xe.push(a)}var Je=Ra.flatMap((r,e)=>r.map((i,t)=>{let s=sn[t].slice();s[3]&&(s[3]+=Math.floor((s[3]||0)*e*.085));let a=[9,2,6,5,3,10,7][e],o=Yi[s[0]];return ci("side-"+e+"-"+t,i,e,a,s,o,"That one goes on the wall at "+D[e].local+". Come by any time to beat it.")})),Xi=[...xe,...Je,...He];function jr(r,e=oi(r),i=0){let t=[9,2,6,5,3,10,7][r];return{...ci("endless-"+r,"Endless Flow",r,t,[11,0,8,0],"No gates, no curfew. Give me the longest line you can link from right here.","Clean all the way through. Think you can squeeze another move in there?"),start:e,yaw:i}}function Ji(r){let e=r.points[0],i=r.points[1],t=n=>(e[0]-n.x)**2+(e[2]-n.z)**2,s=D.findIndex(n=>t(n)===Math.min(...D.map(t))),a=0;for(let n of JSON.stringify(r))a=Math.imul(a,31)+n.charCodeAt(0)|0;let o=ci("custom-"+(a>>>0),r.name,s,0,[r.kind,r.seconds,r.kind===1?1:0,r.kind===1?r.target:0],Yi[r.kind],"New ink on the route map.");return o.gates=r.points.slice(1).map(([n,l,d])=>[n,l,d,5.2,0]),o.start=e,o.yaw=Math.atan2(i[0]-e[0],e[2]-i[2]),o}function er(r){if(!r||typeof r!="object")return!1;let e=r;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&i[1]>=-4&&i[1]<=105&&D.some(t=>Math.abs(i[0]-t.x)<=144&&Math.abs(i[2]-t.z)<=144))}var on='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function Ea(r){return[...r.querySelectorAll(on)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function et(r){r&&(r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest",inline:"nearest"}))}function di(r){let e=Ea(r),i=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];et(i)}function Pa(r,e){if(r instanceof HTMLSelectElement)return r.options.length&&(r.selectedIndex=(r.selectedIndex+e+r.length)%r.length,r.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(r instanceof HTMLInputElement&&(r.type==="range"||r.type==="number")){try{e>0?r.stepUp():r.stepDown()}catch{return!0}return r.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function Nr(r,e,i){let t=Ea(r),s=document.activeElement;if(!t.includes(s)){di(r);return}if(e&&Pa(s,e))return;let a=s.getBoundingClientRect(),o=a.left+a.width/2,n=a.top+a.height/2,l=1/0,d;for(let h of t){if(h===s)continue;let m=h.getBoundingClientRect(),g=m.left+m.width/2,u=m.top+m.height/2,p=(g-o)*e+(u-n)*i;if(p<3)continue;let v=Math.abs(e?u-n:g-o),f=e?Math.max(a.top-m.bottom,m.top-a.bottom,0):Math.max(a.left-m.right,m.left-a.right,0),y=f===0,b=p+.28*v+f*(2.7+Math.min(1.7,f/p))+(y?0:36);b<l&&(l=b,d=h)}d&&et(d)}function ln(r){let e=document.activeElement;if(!r.contains(e)){di(r);return}if(e instanceof HTMLSelectElement){Pa(e,1);return}e.click()}function hi(r,e){(e.dx||e.dy)&&Nr(r,e.dx,e.dy),j(e.edge,0)&&ln(r)}function Ca(r,e,i){e&&(r.scrollTop+=e*i*Math.max(580,r.clientHeight*1.72))}function ir(r){let e=r.parentElement,i=document.createElement("span");i.className="aim-mark",i.setAttribute("aria-hidden","true"),e.append(i);let t=.5,s=.5;function a(){i.style.left=r.offsetLeft+r.offsetWidth*t+"px",i.style.top=r.offsetTop+r.offsetHeight*s+"px"}return a(),{move(o,n,l){return t=Math.min(1,Math.max(0,t+o*l*.885)),s=Math.min(1,Math.max(0,s+n*l*.885)),a(),[t,s]},get x(){return t},get y(){return s}}}var tr=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let i=e.target.closest("button")?.dataset.key;i!==void 0&&this.type(i)}}open(e,i){this.target=i,this.original=i.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",i=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+i.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),et(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),et(this.target),this.target=void 0)}type(e){let i=this.target;if(i){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?i.value=Array.from(i.value).slice(0,-1).join(""):e==="Clear"?i.value="":(i.maxLength<0||i.value.length<i.maxLength)&&(i.value+=e==="Space"?" ":e),i.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(j(e.edge,1)?this.close(!0):j(e.edge,9)?this.close():j(e.edge,2)?this.type("Delete"):j(e.edge,3)?this.type("Space"):hi(this.root,e),!0):!1}};function rr(r,e){let i=new TextEncoder().encode(JSON.stringify(e)),t="";for(let s of i)t+=String.fromCharCode(s);return"AC1-"+r+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function ar(r,e){let i="AC1-"+r+"-",t=e.trim();if(!t.startsWith(i)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let s=atob(t.slice(i.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,a=>a.charCodeAt(0))))}var Me=r=>String(r).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function Ue(r){return Math.floor(r).toString().padStart(2,"0")}function bt(r){return Math.floor(r/60)+":"+Ue(Math.floor(r)%60)+"."+Ue(r%1*100)}function ui(r){let e=Math.ceil(Math.max(0,r));return Math.floor(e/60)+":"+Ue(e%60)}var Fa=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],Ia=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],$a=["Anton","Barlow Condensed","Barlow"],_a=r=>typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r),Or=(r,e)=>Number.isInteger(r)&&r>=0&&r<e;function pi(r){if(!r||typeof r!="object")return!1;let e=r;if(typeof e.name!="string"||e.name.length>28||!_a(e.bg)||!Or(e.media,Ia.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let i=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(s=>s&&Or(s.tool,Fa.length)&&_a(s.ink)&&Number.isFinite(s.size)&&s.size>0&&s.size<=88&&(!("text"in s)||typeof s.text=="string"&&s.text.length<=36)&&(!("font"in s)||Or(s.font,3))&&Array.isArray(s.coords)&&s.coords.length>=4&&s.coords.length%2===0&&(i+=s.coords.length)<=7200&&s.coords.every(a=>Number.isFinite(a)&&a>=-256&&a<=512)))}function cn(r,e,i,t,s){r.beginPath();for(let a=0;a<20;a++){let o=a*Math.PI/10-.19,n=a%2?.53:1;r.lineTo(e+Math.cos(o)*n*t,i+Math.sin(o)*n*s)}r.closePath(),r.fill()}function dn(r,e){let i=e.coords,[t,s,a,o]=i,n=a-t,l=o-s;switch(r.save(),r.fillStyle=r.strokeStyle=e.ink,r.lineWidth=e.size,r.lineCap="round",r.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(r.globalCompositeOperation="destination-out"),r.beginPath(),r.moveTo(t,s);for(let d=2;d<i.length;d+=2)r.lineTo(i[d],i[d+1]);r.stroke(),i.length===4&&Math.hypot(n,l)<1&&(r.beginPath(),r.arc(t,s,e.size*.5,0,2*Math.PI),r.fill());break;case 2:r.beginPath(),r.ellipse(t,s,Math.abs(n)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),r.fill();break;case 3:r.fillRect(t,s,n||e.size*2,l||e.size*2);break;case 4:cn(r,t,s,Math.abs(n)||e.size*2,Math.abs(l)||e.size*2);break;case 5:r.translate(t,s),r.scale((Math.abs(n)||e.size)/32,(Math.abs(l)||e.size)/32),r.beginPath(),r.moveTo(7,-39),r.lineTo(-30,9),r.lineTo(-3,7),r.lineTo(-16,47),r.lineTo(30,-11),r.lineTo(6,-8),r.lineTo(26,-39),r.fill();break;case 6:r.translate(t,s),r.rotate(Math.abs(n)>8?Math.atan2(l,n):0),r.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+$a[e.font||0]+'"',r.textAlign="center",r.textBaseline="middle",r.fillText(e.text||"AC",0,0,242);break}r.restore()}function fi(r,e){let i=r.getContext("2d"),t=r.width/256;i.save(),i.resetTransform(),i.scale(t,t),i.clearRect(0,0,256,256),i.fillStyle=e.bg,i.fillRect(0,0,256,256);let s=document.createElement("canvas");s.width=s.height=r.width;let a=s.getContext("2d");a.scale(t,t);for(let o of e.layers)if(o.visible){a.clearRect(0,0,256,256);for(let n of o.marks)dn(a,n);e.media===1&&(i.shadowColor="#fff",i.shadowBlur=t*3.8),e.media===4&&(i.shadowColor="#03edff",i.shadowBlur=t*9),i.drawImage(s,0,0,256,256)}if(i.shadowBlur=0,e.media===2){i.fillStyle="rgba(0,0,0,.35)";for(let o=1;o<256;o+=4)for(let n=1;n<256;n+=4)i.beginPath(),i.arc(o,n,1.2,0,7),i.fill()}else if(e.media===3||e.media===5){i.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let o=0;o<256;o+=6)i.fillRect(0,o,256,2)}else e.media===6&&(i.strokeStyle="#ffeb17",i.lineWidth=7,i.setLineDash([12,6]),i.strokeRect(6,6,244,244));i.restore()}function nr(r=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][r%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][r%7],media:r%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:r%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][r%7],font:1}]}]}}var sr=(r,e)=>r.map((i,t)=>`<option value="${t}" ${t===e?"selected":""}>${Me(i)}</option>`).join("");function Da(r,e,i,t,s){let a=structuredClone(e),o=a.layers.length-1,n=0,l,d="#fff6e4",h=14,m="PRISM",g=1,u=[],p=[],v=()=>{u.push(structuredClone(a)),u.length>36&&u.shift(),p.length=0};r.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${Me(a.name)}"><select aria-label="Style">${sr(Ia,a.media)}</select></div>
  <div class="ink-tools">${Fa.map((_,L)=>`<button data-tool="${L}">${_}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${sr($a,g)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${d}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${Wr.map((_,L)=>`<button data-color="${mi(_)}" title="${or[L]}" aria-label="${or[L]}" style="background:${mi(_)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let f=_=>r.querySelector(_),y=f("canvas"),b=f("output"),w=f("textarea"),S=f("[type=color]"),x=f('[aria-label="Print name"]'),T=f(".layers"),B=f("[aria-label=Style]"),H=f(".library");H.innerHTML=sr([...i.map(_=>_.name),...Array.from({length:7},(_,L)=>"Sample \u2022 "+nr(L).name)],0);let C=()=>{o=Math.min(o,a.layers.length-1),T.innerHTML=sr(a.layers.map((_,L)=>"Layer "+(L+1)+(_.visible?"":" (hidden)")),o),x.value=a.name,B.value=String(a.media),f("[data-ink=visible]").textContent=a.layers[o].visible?"Hide":"Show",f(".words").hidden=n!==6;for(let _ of r.querySelectorAll("[data-tool]"))_.setAttribute("aria-pressed",String(Number(_.dataset.tool)===n));for(let _ of r.querySelectorAll("[data-color]"))_.setAttribute("aria-pressed",String(_.dataset.color===d));f("[data-ink=undo]").disabled=!u.length,f("[data-ink=redo]").disabled=!p.length,fi(y,a)};x.oninput=()=>a.name=x.value,B.onchange=()=>{v(),a.media=+B.value,C()},S.oninput=()=>{d=S.value,C()},T.onchange=()=>{o=+T.value,C()};let k=f("[type=range]");k.oninput=()=>h=+k.value;let z=f("[aria-label=Caption]");z.oninput=()=>m=z.value;let A=f("[aria-label=Font]");A.onchange=()=>g=+A.value;let $=_=>{let L=y.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(_.clientX-L.left)/L.width))),Math.max(-48,Math.min(304,Math.round(256*(_.clientY-L.top)/L.height)))]},Y=ir(y),le=-1,ee=_=>{if(l)return;let L=a.layers[o];if(!L.visible){b.textContent="Show this layer to draw on it.";return}if(L.marks.length>=200||a.layers.flatMap(F=>F.marks).reduce((F,q)=>F+q.coords.length,0)>6300){b.textContent="This sheet is full. Try undoing a stroke.";return}v(),l={tool:n,ink:d,size:h,coords:[..._,..._]},n===6&&(l.text=m,l.font=g),L.marks.push(l),fi(y,a)},Se=([_,L])=>{if(!l)return;let F=l.coords;if(l.tool===0||l.tool===7){if(F.length>=840||Math.hypot(_-F[F.length-2],L-F[F.length-1])<1.3)return;F.push(_,L)}else F[2]=_,F[3]=L;fi(y,a)},pe=()=>{le=-1,l=void 0,C()};return y.onpointerdown=_=>{_.preventDefault(),!l&&(y.setPointerCapture(_.pointerId),le=_.pointerId,ee($(_)))},y.onpointermove=_=>{le===_.pointerId&&Se($(_))},y.onlostpointercapture=_=>{le===_.pointerId&&pe()},r.querySelector(".workshop").onclick=async _=>{let L=_.target.closest("button");if(!L||l)return;L.dataset.tool&&(n=+L.dataset.tool),L.dataset.color&&(S.value=d=L.dataset.color);let F=L.dataset.ink;if(F==="save"){a.name=a.name.trim()||"Bay print",pi(a)?s(a):b.textContent="This print is too large to save. Undo a few strokes.";return}if(F==="code"){let G=f(".exchange");G.hidden=!G.hidden,G.hidden||(w.value=rr("art",a),w.select())}if(F==="copy"){w.select();try{await navigator.clipboard.writeText(w.value),b.textContent="Art code copied."}catch{b.textContent="Use Copy on the selected code."}}if(F==="paste")try{let G=ar("art",w.value);if(!pi(G))throw Error();v(),a=G,o=a.layers.length-1,b.textContent="Print loaded."}catch{b.textContent="That art code is invalid or incomplete."}if(F==="open"&&(v(),a=structuredClone(i[+H.value]||nr(+H.value-i.length)),o=a.layers.length-1),F==="undo"&&u.length&&(p.push(a),a=u.pop()),F==="redo"&&p.length&&(u.push(a),a=p.pop()),F==="fill"&&(v(),a.bg=d),F==="clear"&&(v(),a.layers[o].marks=[]),F==="visible"){v();let G=a.layers[o];G.visible=!G.visible}F==="add"&&a.layers.length<6&&(v(),a.layers.push({visible:!0,marks:[]}),o=a.layers.length-1),F==="delete"&&a.layers.length>1&&(v(),a.layers.splice(o,1));let q=F==="up"?1:F==="down"?-1:0;q&&a.layers[o+q]&&(v(),a.layers.splice(o+q,0,a.layers.splice(o,1)[0]),o+=q),C()},C(),_=>{let L=Y.move(_.rx,_.ry,_.dt*(_.lt>.2?.24:1)).map(F=>Math.round(F*256));le===-1&&(j(_.edge,7)&&ee(L),l&&(j(_.bits,7)?Se(L):pe()),j(_.edge,2)&&f("[data-ink=undo]").click(),j(_.edge,3)&&f("[data-ink=save]").click())}}var cr={lessonSpeed:0,difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,smoothing:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},Wr=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],or=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],Fe=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],Ba={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},hn=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function nt(r){return Ba[r]||or}var Ha=Fe.reduce((r,[e])=>r+nt(e).length,0),mi=r=>"#"+r.toString(16).padStart(6,"0");function qr(r,e){if(r==="skin")return hn[e];if(!Ba[r])return Wr[e]}function yt(r,e){if(r==="skin"||r==="expression"||r==="eyes"||r==="style"||e<3||r==="graphic"&&e===15)return 0;let i=Fe.findIndex(([t])=>t===r);return Math.max(1,Math.round((e-2)*(.89+i%5*.27)+i%3))}function dr(){return{v:1,layout:mt(),skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...cr},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Vr="afterglow-circuit:1",gi=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),vt=(r,e)=>typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<e,bi=r=>typeof r=="number"&&Number.isFinite(r)&&r>=0&&r<=Number.MAX_SAFE_INTEGER,un={lessonSpeed:[0,2],difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],sensitivity:[.3,2.5,!0],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],deadzone:[4,38],steering:[.4,1.6,!0],touchScale:[85,115],touchOpacity:[35,100]};function fn(r,e){if(r==="renderer")return e==="webgl"||e==="auto"||e==="webgpu";let i=un[r];if(!i)return typeof e=="boolean";let[t,s,a]=i;return typeof e=="number"&&(a||Number.isInteger(e))&&e>=t&&e<=s}var pn=new Set([...Xi.map(r=>r.id),...D.map((r,e)=>"endless-"+e)]);function mn(r,e){if(!pn.has(r)&&!/^custom-\d{1,10}$/.test(r)||!gi(e)||!bi(e.score)||!bi(e.time)||!bi(e.chain)||!vt(e.skater,ge.length))return!1;let i=e.splits;return i===void 0||Array.isArray(i)&&i.length<=96&&i.every((t,s)=>bi(t)&&(!s||t>=i[s-1])&&t<=e.time+.05)}function lr(r,e=!1){let i=JSON.parse(r);if(!gi(i)||i.v!==1)throw Error("Unknown save format");let t=i,s=dr(),a=l=>{if(!l&&e)throw Error("Incomplete or damaged save");return!!l};for(let l of["skater","total","best","far","minutes","latestZone","lastTrack"]){let d=t[l],h=l==="skater"?ge.length:l==="latestZone"?D.length:l==="lastTrack"?we.length:0;a(h?vt(d,h):bi(d))&&(s[l]=d)}function o(l,d,h){let m=t[l];if(!Array.isArray(m))return a(!1),[];let g=m.filter(h);return a(g.length===m.length&&g.length<=d),g.slice(-d)}s.chips=[...new Set(o("chips",126,l=>vt(l,126)))],s.visits=[...new Set(o("visits",7,l=>vt(l,7)))],s.seen=[...new Set(o("seen",7,l=>typeof l=="string"&&/^district-[0-6]$/.test(l)))],s.courses=o("courses",16,er),s.designs=o("designs",12,pi);function n(l){let d=t[l];return gi(d)?Object.entries(d):(a(!1),[])}for(let[l,d]of n("murals"))String(+l)===l&&vt(+l,21)&&pi(d)?s.murals[l]=d:a(!1);for(let[l,d]of n("outfits")){if(String(+l)!==l||!vt(+l,ge.length)||!gi(d)){a(!1);continue}let h={};for(let[m]of Fe)if(Object.hasOwn(d,m)){let g=d[m];vt(g,nt(m).length)?h[m]=g:a(!1)}a(Object.keys(d).length===Object.keys(h).length),s.outfits[l]=h}for(let[l,d]of n("records"))if(mn(l,d)){let{time:h,score:m,chain:g,skater:u,splits:p}=d;s.records[l]={time:h,score:m,chain:g,skater:u,...p?{splits:p}:{}}}else a(!1);if(t.layout!==void 0&&a(ya(t.layout))){let{keys:l,pad:d}=t.layout;s.layout={keys:l,pad:d}}if(gi(t.settings))for(let l of Object.keys(cr))Object.hasOwn(t.settings,l)&&a(fn(l,t.settings[l]))&&Object.assign(s.settings,{[l]:t.settings[l]});else a(!1);return a(typeof t.story=="boolean")&&(s.story=t.story===!0),s}var Dt=class{data=dr();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let i=this.storage.getItem(Vr);if(!i){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}this.data=lr(i)}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Vr,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}restore(e){if(!this.storage)throw Error("This browser has disabled local saves.");let i=JSON.stringify(e),t=lr(i,!0);this.storage.setItem(Vr,i),this.data=t,this.available=!0,this.error=""}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=xe.findIndex(i=>!this.data.records[i.id]);return e<0?xe.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(rt),i=ge[this.active],t=i.colors;for(let[l,d]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[K[d]]=t[l];e[K.style]=i.fit[0],e[K.hat]=i.fit[1],e[K.bag]=i.fit[2],e[K.build]=i.fit[3],e[K.graphic]=this.active%8,e[K.trail]=t[5],e[K.gloves]=t[6];let[s,a,o,n]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[K.person]=this.active,e[K.cut]=s,e[K.hem]=a,e[K.expression]=o,e[K.pins]=n,(this.active===0||this.active===5)&&(e[K.shirt]=1447216),[0,7,10].includes(this.active)||(e[K.phones]=0),e[K.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[K.gear]=3);for(let[l]of Fe){let d=this.data.outfits[this.active]?.[l];Number.isInteger(d)&&d>=0&&d<nt(l).length&&this.rep>=yt(l,d)&&(e[K[l]]=qr(l,d)??d)}return e}apply(e,i){i.set(this.look);let[t,s,a,o,n,l]=ge[this.active].stats;e[c.push]=t,e[c.steer]=s,e[c.lift]=a,e[c.glide]=o,e[c.style]=n,e[c.surefoot]=l,e[c.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[c.assist]=this.settings.assist,e[c.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,i)=>[0,1,2].reduce((t,s)=>t|(this.data.murals[i*3+s]?1<<s:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var Kr=[[c.x,32],[c.y,128],[c.z,32],[c.speed,384],[c.vy,384],[c.lean,5e3],[c.balance,5e3],[c.effort,8e3],[c.squash,8e3],[c.bail,8e3],[c.thrust,8e3],[c.nx,8e3],[c.nz,8e3],[c.grade_x,4e3],[c.grade_z,4e3],[c.recoil_x,5e3],[c.recoil_y,5e3],[c.recoil_z,5e3],[c.trick_left,4e3],[c.pose_time,4e3],[c.blend,16e3],[c.from_nx,8e3],[c.from_nz,8e3],[c.from_vy,384],[c.from_squash,8e3],[c.from_left,4e3],[c.from_duration,4e3],[c.prev_grade_x,4e3],[c.prev_grade_z,4e3]],Qr=[c.yaw,c.stride,c.spin,c.flip,c.from_yaw,c.from_turn,c.from_flip,c.from_stride,c.wheel_angle],hr=[c.mode,c.trick,c.ledge,c.from_mode,c.from_trick],xt=Kr.length+Qr.length+hr.length,Ua=Math.PI*2,ur=20,Zr=1440*ur*xt,ja=r=>r-Ua*Math.round(r/Ua),Ga=r=>r?.version===2&&r.frames instanceof Int16Array&&r.frames.length>=xt&&r.frames.length<=Zr&&r.frames.length%xt===0&&r.outfit instanceof Uint32Array&&r.outfit.length===rt.length&&r.outfit[K.person]<12&&r.outfit[K.style]<12&&r.outfit[K.build]<4&&(r.hz===10||r.hz===ur)&&r.duration>0&&Number.isFinite(r.duration),fr=class{frames=new Int16Array(xt*ur*24);n=0;append(e){if(this.n>=Zr)return;if(this.n===this.frames.length){let s=new Int16Array(Math.min(Zr,this.n*2));s.set(this.frames),this.frames=s}let i=this.frames,t=this.n;for(let[s,a]of Kr)i[t++]=Math.min(32767,Math.max(-32767,Math.round(e[s]*a)));for(let s of Qr)i[t++]=Math.round(ja(e[s])*8192);for(let s of hr)i[t++]=e[s];this.n=t}clip(e,i){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:i,hz:ur}}};function gn(r,e,i){let t=r.frames,s=Math.max(0,e*r.hz),a=Math.floor(s),o=a*xt,n=o+xt;if(o>=t.length||e>r.duration)return!1;n>=t.length&&(n=o);let l=s-a;(Math.abs(t[o]-t[n])>108||Math.abs(t[o+1]-t[n+1])>480||Math.abs(t[o+2]-t[n+2])>108)&&(l=0),i[c.age]=e;let d=xt-hr.length,h=t[o+d]!==t[n+d];for(let[m,g]of Kr)i[m]=(t[o]+(t[n]-t[o])*l)/g,h&&m===c.blend&&(i[m]=1-l+t[n]/g*l),o++,n++;for(let m of Qr)i[m]=t[o]/8192+ja((t[n]-t[o])/8192)*l,o++,n++;for(let m of hr)i[m]=t[h&&l>0||l>.5?n:o],o++,n++;return!0}var bn;function Na(){return bn??=new Promise((r,e)=>{let i=indexedDB.open("afterglow-runs",1);i.onupgradeneeded=()=>i.result.createObjectStore("tapes"),i.onsuccess=()=>r(i.result),i.onerror=()=>e(i.error),i.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function vn(r){let e=await Na();return new Promise((i,t)=>{let s=e.transaction("tapes").objectStore("tapes").get(r);s.onsuccess=()=>i(s.result),s.onerror=()=>t(s.error)})}async function yn(r,e){let i=await Na();return new Promise((t,s)=>{let a=i.transaction("tapes","readwrite");a.oncomplete=()=>t(),a.onabort=()=>s(a.error),a.objectStore("tapes").put(e,r)})}var pr=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new fr;serial=0;look;pose=new Float32Array(ve);current;recent;write;open(e,i,t){let s=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let a=n=>n&&this.serial===s&&Ga(n)&&Math.abs(n.duration-t)<.001?(this.current=n,new Uint32Array(this.k.e.memory.buffer,this.look,rt.length).set(n.outfit),!0):!1;if(this.recent?.id===e&&a(this.recent.clip))return;let o=()=>{if(this.serial===s)try{let n=i.storage?.getItem("afterglow:ghost:"+e);if(!n||n.length>7e5)return;let l=JSON.parse(n);if(!Array.isArray(l)||l.length>89e3||l.length%5||!l.every(Number.isFinite))return;let d=new Float32Array(ve),h=new fr;for(let m=0;m<l.length;m+=5)d[c.x]=l[m]/50,d[c.y]=l[m+1]/50,d[c.z]=l[m+2]/50,d[c.yaw]=l[m+3]/100,d[c.mode]=l[m+4],m>0&&(d[c.speed]=Math.min(33,Math.hypot(l[m]-l[m-5],l[m+2]-l[m-3])/5)),d[c.stride]+=d[c.speed]*.086,h.append(d);a({...h.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){o();return}vn(e).then(n=>{a(n)||o()}).catch(o)}save(e,i,t){let s=this.tape.clip(this.k.outfit,t);Ga(s)&&(this.recent={id:e,clip:s},!(typeof indexedDB>"u")&&(this.write=yn(e,s).then(()=>i.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{i.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,i,t){let s=this.pose;if(!this.current||!gn(this.current,t,s))return!1;let a=s[c.x],o=s[c.y],n=s[c.z],l=Math.hypot(a-i[c.x],o-i[c.y],n-i[c.z]);if(l<.73||l>94)return!1;let d=this.k.figure(s,this.look,l<16?1:0),h=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let m=0;m<d.length;m+=20)d[m+15]=24,d[m+18]=h;return e.add(d),l>1.45&&e.part(21,a,o+2.52,n,.34,.34,.15,7667711,12,t*3.5),!0}};var xn=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function mr(r,e){return xn[r]?.[e-2]}var kn=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],gr=class{constructor(e,i){this.k=e;this.player=i;this.ghost=new pr(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;newChips=new Set;styles=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return mr(e.zone,this.gate[4])}approach(e=this.approachStep){let i=this.event,t=this.guide?.via[e];if(!i||!t)return;let s=D[i.zone];return[s.x+t[0],t[2]??0,s.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,Ar.length)}get pending(){return this.event!==void 0&&this.state[P.launch]===0}get step(){return this.event?.steps?.[this.state[P.reached]]}setStep(e){let i=this.event?.steps?.[e[P.reached]];i&&(e[P.goal]=Ta.indexOf(ri(i)),e[P.target]=Ki(i))}get gate(){return this.event?.gates[this.state[P.reached]]}start(e,i=!1){this.styles.clear(),this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=i;let t=this.state;t.set(Ar),t[P.kind]=e.kind,t[P.goal]=e.goal,t[P.target]=e.target,t[P.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),e.steps&&(t[P.stage_count]=e.steps.length,this.setStep(t)),t[P.pressure]=this.player.settings.difficulty,t[P.rhythm]=we[e.zone+7].bpm,t[P.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[P.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let s=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,s.length).set(s),this.count=e.gates.length;let a=this.player.data.records[e.id];this.ghost.open(e.id,this.player,this.count?a?.time:void 0),(i||e.kind===5)&&a&&a.time>0&&(t[P.limit]=a.time)}chip(e){this.newChips.add(e),this.state[P.chips]=this.newChips.size}tick(e,i,t=this.k.rider){if(!this.event)return;let s=this.state;if(i&&(s[P.launch]=1),!s[P.launch])return;let a=s[P.reached],o=t[c.serial]-s[P.last_serial];if(o>0&&this.styles.add(t[c.last]),o>1&&this.styles.add(t[c.prev1]),o>2&&this.styles.add(t[c.prev2]),o>3&&this.styles.add(t[c.prev3]),this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),s[P.reached]>a){if(this.event.steps){this.setStep(s);return}this.approachStep=0;let n=s[P.elapsed],l=this.player.data.records[this.event.id]?.splits?.[a];this.splits[a]=n,l&&Number.isFinite(l)&&(this.gap=n-l,this.gapUntil=n+2)}s[P.reached]>a&&s[P.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let i=this.state;if(!i[P.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,s=i[P.outcome]===1,a=this.k.rider,o=i[P.elapsed],n=Math.floor(a[c.bank]),l=i[P.best_chain],d={distance:a[c.distance],speed:a[c.max_speed]*3.6,air:i[P.in_air],jumps:a[c.jump_count],landings:a[c.land_count],falls:a[c.fail_count],grind:a[c.rail_m],manual:a[c.manual_m],wall:a[c.wall_m],boost:a[c.boost_m],styles:this.styles.size,tricks:i[P.tricks]},h=t.records[e.id],m=s&&(!h||(e.kind===11?l>h.chain||l===h.chain&&n>h.score:e.gates.length>0||e.steps?o<h.time:n>h.score)),g=this.player.rep;return m&&(t.records[e.id]={score:n,time:o,chain:l,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,o)),s&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{detail:d,splits:this.splits.slice(),previous:h?.splits??[],event:e,win:s,personal:m,why:s?e.ending:kn[-i[P.outcome]-1],elapsed:o,score:n,chain:l,rep:this.player.rep-g}}describe(){let e=this.event,i=this.state;if(!e)return"";if(e.steps){let s=e.steps[i[P.reached]];return s?It(s,i[P.value]):"Line complete"}if(e.kind===11){let s=this.player.data.records[e.id]?.chain;return(i[P.best_chain]?i[P.best_chain]+" in a row":"Land your first move")+(s?"   \u2022   Best "+s:"")}let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,i[P.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+Gr[e.goal]+" "+Math.floor(i[P.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-i[P.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(i[P.alert]*100)+"%"),t}draw(e,i,t,s=0){if(!this.event)return;let a=this.state,o=this.event,n=this.guide;if(n&&this.gate){let l=this.gate;Math.hypot(l[0]-i[c.x],l[2]-i[c.z])<12&&Math.abs(l[1]-i[c.y])<3.5&&(this.approachStep=n.via.length);for(let h=this.approachStep;h<n.via.length;h++){let[m,g,u]=this.approach(h);Math.hypot(m-i[c.x],u-i[c.z])<6.4&&Math.abs(i[c.y]-g)<6&&(this.approachStep=h+1)}let d=this.approach();if(d){let[h,m,g]=d,u=this.approach(this.approachStep+1)??l,p=Math.atan2(h-u[0],g-u[2]);for(let v of[-1,1]){let f=v*.43;e.part(0,h+Math.cos(p)*f,m+.53+.13*Math.sin(t*3),g-Math.sin(p)*f,1.36,.23,.36,3866603,12,p-v*.79)}e.part(7,h,m+.095,g,3,.46,3,3866603,12)}}for(let l=a[P.reached];l<Math.min(o.gates.length,a[P.reached]+3);l++){let[d,h,m]=o.gates[l],g=l===a[P.reached],u=h===-1?o.zone===6&&m<-475&&m>-675?16:0:h,p=g?16772096:2157311,v=Math.atan2(i[c.x]-d,i[c.z]-m),f=g?1.5:.79,y=u+2.1+Math.sin(t*4+l)*.21;if(e.part(21,d,y,m,f,f,.39,p,12,v,0,t*.88),e.part(7,d,u+.115,m,g?5.2:3.2,.52,g?5.2:3.2,p,12),g){for(let b of[-1,1])e.part(5,d+Math.cos(v)*b*2.77,u+1.87,m-Math.sin(v)*b*2.77,.09,3.78,.09,p,12);e.part(7,d,y,m,3.15,2.1,3.15,p,12,v,Math.PI/2)}}if(o.kind===7){let l=a[P.drone_x],d=a[P.drone_z],h=i[c.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,h,d,1.57,.73,.97,3418183),e.part(4,l,h,d,1.22,.24,1.22,16716604,12);for(let m of[-1,1])e.part(7,l+m,h+.16,d,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,i,a[P.elapsed]+Math.min(0,Math.max(-1/120,s)))}};var br=class{constructor(e,i){this.city=e;this.run=i}city;run;tiles=new Map;tile(e){let i=e.data.index,t=D[i];if(this.tiles.has(i))return this.tiles.get(i);let s=document.createElement("canvas");s.width=s.height=864;let a=s.getContext("2d");a.scale(3,3),a.translate(144-t.x,144-t.z),a.fillStyle="#373655",a.fillRect(t.x-144,t.z-144,288,288);let o=e.data.shapes;for(let n of[0,1,2])for(let l=0;l<o.length;l+=8){let[d,h,m,g,u,p,v]=o.subarray(l,l+7);if(d>6||d===0||u*v>42800&&d!==3)continue;let f=d===3;if(n===(f?2:d===1?0:1))if(a.beginPath(),f)a.strokeStyle="#f4b724",a.lineWidth=.88,a.moveTo(h,g),a.lineTo(u,v),a.stroke();else if(d===1){if(m+p/2<.02)continue;a.fillStyle=p<1?"#494b71":p<4?"#807c9f":"#141431",a.fillRect(h-u/2,g-v/2,u,v),a.lineWidth=.37,a.strokeStyle="#8886ad",a.strokeRect(h-u/2,g-v/2,u,v)}else a.fillStyle=d===5?"#fff179":d===2?"#c070a0":"#687da7",a.fillRect(h-u/2,g-v/2,u,v)}return a.strokeStyle=t.color,a.lineWidth=.65,a.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(i,s),s}draw(e,i,t,s,a=-1,o){let n=e.getContext("2d"),l=e.width/2,d=a<0,h=d?i[c.x]:D[a].x,m=d?i[c.z]:D[a].z;n.save(),n.fillStyle="#0b5383",n.fillRect(0,0,e.width,e.height),n.translate(l,l),n.rotate(-s),n.scale(l/t,l/t),n.translate(-h,-m);let g=t/80,u=this.run.player,p=this.run.event;for(let v of this.city.zones.values()){let f=D[v.data.index];Math.abs(f.x-h)>144+t*1.5||Math.abs(f.z-m)>144+t*1.5||n.drawImage(this.tile(v),f.x-144,f.z-144,288,288)}for(let v of this.city.zones.values())for(let f of v.spots){if(Math.abs(h-f.x)>t*1.5||Math.abs(m-f.z)>t*1.5)continue;let y=f.zone*18+f.id;if(f.type===10){let b=u.data.murals[f.zone*3+f.id];n.save(),n.translate(f.x,f.z),n.rotate(.7854),n.lineWidth=g*1.1,n.strokeStyle="#0e1329",n.fillStyle=b?"#61ff82":"#16f8ed",n.fillRect(-g*4,-g*4,g*8,g*8),n.strokeRect(-g*4,-g*4,g*8,g*8),b||(n.fillStyle="#0e1329",n.fillRect(-1.81*g,-1.81*g,3.62*g,3.62*g)),n.restore()}else(p?.goal===11?this.run.newChips.has(y):u.data.chips.includes(y))||(n.fillStyle=f.type===12?"#fc62ca":"#fbfcfe",n.beginPath(),n.arc(f.x,f.z,g*(f.type===12?2.38:1.77),0,Math.PI*2),n.fill())}if(p){let v=this.run.state[P.reached];n.beginPath(),n.moveTo(i[c.x],i[c.z]);let f=this.run.guide;if(f){for(let b=this.run.approachStep;b<f.via.length;b++){let[w,,S]=this.run.approach(b);n.lineTo(w,S)}n.strokeStyle="#57ffe5",n.lineWidth=g*1.6,n.setLineDash([g*3,g*2]),n.stroke(),n.setLineDash([]);let y=this.run.approach(f.via.length-1);n.beginPath(),n.moveTo(y&&this.run.approach()?y[0]:i[c.x],y&&this.run.approach()?y[2]:i[c.z])}for(let y=v;y<p.gates.length;y++)n.lineTo(p.gates[y][0],p.gates[y][2]);n.strokeStyle="#ffef54",n.lineWidth=g*1.45,n.setLineDash([g*3,g*2]),n.stroke(),n.setLineDash([]);for(let y=v;y<p.gates.length;y++){let b=p.gates[y];n.beginPath(),n.arc(b[0],b[2],g*(y===v?5:2.4),0,Math.PI*2),n.fillStyle=y===v?"#ffeb00":"#38ccff",n.fill()}p.kind===7&&(n.fillStyle="#ff252e",n.beginPath(),n.arc(this.run.state[P.drone_x],this.run.state[P.drone_z],4*g,0,Math.PI*2),n.fill())}else o&&(n.beginPath(),n.arc(o[0],o[2],4.7*g,0,Math.PI*2),n.fillStyle="#ffea04",n.fill());n.translate(i[c.x],i[c.z]),n.rotate(i[c.yaw]),n.scale(g,g),n.beginPath(),n.moveTo(0,-11),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.lineJoin="round",n.strokeStyle="#111127",n.lineWidth=3,n.stroke(),n.fillStyle="#ffeb00",n.fill(),n.restore()}};function ot(r,e,i=1){let t=r.createGain();return t.gain.value=i,t.connect(e),t}var vr=class{constructor(e,i){this.player=e;this.index=this.zone=i}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let i=this.ctx=new AudioContext({latencyHint:"interactive"}),t=i.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(i.destination),this.effects=ot(i,t,0),this.music=ot(i,t,0);let s=ot(i,this.music,.84),a=i.createBiquadFilter();a.type="highpass",a.frequency.value=740;let o=i.createDynamicsCompressor();o.threshold.value=-37,o.ratio.value=6,this.lift=ot(i,this.music,0),this.ambience=ot(i,this.music,0);let n=i.createDelay(.5);n.delayTime.value=.18;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=790,s.connect(a).connect(o).connect(this.lift),s.connect(n).connect(l).connect(this.ambience),this.analyze=i.createAnalyser(),this.analyze.fftSize=128,s.connect(this.analyze),this.decks=[0,1].map(()=>{let p=new Audio;p.preload="none",p.setAttribute("playsinline","");let v=ot(i,s,0);return i.createMediaElementSource(p).connect(v),p.onended=()=>{p===this.decks[this.side].media&&this.next(1,!1)},{media:p,volume:v}});let d=this.noise=i.createBuffer(1,2*i.sampleRate,i.sampleRate),h=d.getChannelData(0),m=317;for(let p=0;p<h.length;p++)m=Math.imul(m,1664525)+1013904223>>>0,h[p]=(m/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*p/i.sampleRate));let g=i.createBufferSource();g.buffer=d,g.loop=!0;let u=this.rumble=i.createBiquadFilter();u.type="bandpass",u.Q.value=1.8,this.wheels=ot(i,this.effects,0),g.connect(u).connect(this.wheels),g.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let i=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:i.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:i.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,i,t=!1){!t&&e===this.zone&&i===this.task||(this.zone=e,this.task=i,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(i?7:this.player.lights[e]===7?14:0))))}next(e,i=!0){i&&(this.manual=!0),this.tune(i||this.manual?(this.index+we.length+e)%we.length:(this.index+7)%we.length)}tune(e,i=!1){if(e===this.index&&!i&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let s=this.decks[this.side];this.side=1-this.side;let a=this.decks[this.side],o=we[e];a.media.src=ze("../radio/"+o.file+".mp3"),a.volume.gain.cancelScheduledValues(t.currentTime),a.volume.gain.setValueAtTime(0,t.currentTime);let n=this.side,l=++this.session;a.media.play().then(()=>{if(this.stopped||l!==this.session)return;let d=t.currentTime,h=i?.36:1.35;a.volume.gain.linearRampToValueAtTime(1,d+h),s.volume.gain.cancelScheduledValues(d),s.volume.gain.setValueAtTime(s.volume.gain.value,d),s.volume.gain.linearRampToValueAtTime(0,d+h),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&s.media.pause()},(h+.12)*1e3)}).catch(d=>{this.stopped||l!==this.session||n!==this.side||d.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,i,t,s=!1,a=.48){let o=this.ctx;if(!o||!this.noise||!this.effects||this.muted)return;let n=ot(o,this.effects,0),l=o.currentTime;if(n.gain.linearRampToValueAtTime(.001,l),n.gain.linearRampToValueAtTime(i,l+.007),n.gain.exponentialRampToValueAtTime(1e-4,l+t),s){let d=o.createOscillator();d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(n),d.start(l),d.stop(l+t+.01)}else{let d=o.createBufferSource();d.buffer=this.noise;let h=o.createBiquadFilter();h.type="bandpass",h.Q.value=1.6,h.frequency.value=e,h.frequency.exponentialRampToValueAtTime(e*a,l+t),d.connect(h).connect(n),d.start(l,Math.random()),d.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,i,t,s){let a=this.ctx;if(!a||this.fault||this.stopped||a.state!=="running")return;let o=a.currentTime,n=e[c.mode],l=X(e[c.speed]/26,0,1),d=n!==1&&n!==6;this.wheels.gain.setTargetAtTime(d?l*(n===2?.25:n===5?.33:.115):0,o,.05),this.rumble.frequency.setTargetAtTime(n===2?2630:n===5?1470:140+l*270+this.zone*17,o,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[c.flow]*.0022,o,.15),this.ambience.gain.setTargetAtTime(s*.68,o,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[c.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[c.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[c.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[c.serial]&&e[c.last]!==39&&(e[c.last]===58||e[c.last]===55?this.sparkle():e[c.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[c.land_count],this.lastFail=e[c.fail_count],this.lastJump=e[c.jump_count],this.lastSerial=e[c.serial];let h=this.decks[this.side].media;this.decks[1-this.side].media!==h&&h.duration-h.currentTime<1.68&&!h.paused&&this.next(1,!1),this.tempo+=i,d&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var yr=class{constructor(e,i,t){this.hud=e;this.chase=i;let s=this.panel;s.id="photo",s.hidden=!0,s.setAttribute("aria-label","Photo mode"),e.host.append(s);let a=e.input.canvas;a.addEventListener("pointerdown",o=>{if(this.active){if(this.panel.hidden&&o.pointerType==="touch"){this.toggle();return}this.gesture.begin(o)&&(a.setPointerCapture(o.pointerId),a.focus())}},{signal:t});for(let o of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(o,n=>this.gesture.end(n.pointerId),{signal:t});a.addEventListener("pointermove",o=>{if(!this.active)return;let n=this.gesture.move(o);if(!n)return;if(this.gesture.pinching){this.range=X(this.range*Math.exp(n.zoom),.75,45),this.sync();return}let l=n.x/a.clientWidth,d=n.y/a.clientHeight;o.buttons&2||o.shiftKey?(this.pan=X(this.pan-l*this.range*1.4,-12,12),this.lift=X(this.lift+d*this.range,-1.5,15),this.sync()):(this.yaw-=l*5.1,this.pitch=X(this.pitch+d*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),a.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),this.range=X(this.range*Math.exp(o.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),s.oninput=o=>{let n=o.target;if(n.dataset.param&&(Object.assign(this,{[n.dataset.param]:+n.value}),this.sync()),n.name==="weather"&&(this.weather=+n.value,this.dirty=!0),n.name==="subject"&&(this.subject=n.checked,this.dirty=!0),n.dataset.effect!==void 0){let l=1<<Number(n.dataset.effect);this.flags=n.checked?this.flags|l:this.flags&~l,this.dirty=!0}},s.onclick=o=>{let n=o.target.closest("button")?.dataset.photo;n==="close"&&this.exit(),n==="capture"&&this.capture(),n==="reset"&&this.open(),n==="grid"&&s.classList.toggle("thirds"),n==="hide"&&this.toggle(),n==="lens"&&s.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;gesture=new _t;open(){let e=this.panel,i=this.hud,t=i.hints.run.player;i.radio.pause(!0),i.input.clear(),this.gesture.clear(),i.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=X(this.chase.arm,.9,14),this.yaw=this.chase.yaw+this.chase.bias,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let s=(a,o,n,l,d)=>`<label>${a} <input aria-label="${a}" type="range" data-param="${o}" min="${n}" max="${l}" step="${d}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
   <div class="snap-strip"><strong>Photo mode</strong><b>${D[i.zone].name}</b>
   <button data-photo="lens">Lens</button><button data-photo="grid">Grid</button><button data-photo="hide">Hide</button>
   <button data-photo="close" aria-label="Exit photo mode">\xD7</button></div>
   <div class="lens">
    ${s("Distance","range",.75,45,.05)}${s("Height","lift",-1.5,15,.05)}${s("Pan","pan",-12,12,.05)}
    ${s("Field of view","fov",20,96,1)}${s("Exposure","exposure",50,145,1)}
    <label>Light<select name="weather"><option value="0">As shot</option><option value="1">High noon</option>
    <option value="2">Blue hour</option><option value="3">Rain</option><option value="4">After dark</option></select></label>
    <label>Include skater<input name="subject" type="checkbox" checked></label>
    <details><summary>Lighting & materials</summary>
    ${Zt.map((a,o)=>`<label>${a}<input type="checkbox" data-effect="${o}" ${this.flags&1<<o?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),i.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let i=e.dataset.param,t=this[i];e.value=String(t),e.nextElementSibling.textContent=i==="fov"?t+"\xB0":i==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.gesture.clear();let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=fe(11,"Orbit")+fe(6,"Out")+fe(7,"In")+fe(2,"Save")+fe(3,"Hide")+fe(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Pinch to zoom. Tap to show controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(j(e.edge,1)||j(e.edge,9)){this.exit();return}j(e.edge,2)&&this.capture(),j(e.edge,3)&&this.toggle(),j(e.edge,8)&&this.open(),j(e.edge,5)&&this.panel.classList.toggle("with-lens"),j(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||hi(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=X(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=X(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=X(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=X(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,i,t,s){let a=e.rider,o=Math.cos(this.yaw),n=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),d=a[c.x]-n*l+o*this.pan,h=a[c.z]+o*l+n*this.pan,m=a[c.y]+this.lift+this.range*Math.sin(this.pitch),g=e.frame(d,m,h,this.yaw,this.pitch,i,this.fov*Math.PI/180,Math.max(27,this.range*2));return g[40]=[t,0,.6,.48,1][this.weather],g[41]=[s,0,0,1,0][this.weather],g[42]=g[43]=0,g}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,i=t=>{let s=this.panel.querySelector("[role=status]");s&&(s.textContent=t)};i("Printing\u2026"),e.toBlob(t=>{if(!t){i("Could not save this frame.");return}let s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="prism-bay-"+Date.now()+".png",a.click(),i("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(s),6e3)},"image/png")}};function Oa(){return!document.querySelector("meta[name=afterglow-offline]")||!("serviceWorker"in navigator)?"":'<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download\u2026</p><button id="pack-city" disabled>Download city + radio</button>'}function Wa(r){let e=r.querySelector("#pack-status"),i=r.querySelector("#pack-city");if(!e||!i)return;let t=!1;function s(o){t=o,i.disabled=!1,e.textContent=o?"All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.":"Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.",i.textContent=o?"Remove offline download":"Download city + radio"}async function a(o){let n=i,l=e;n.disabled=!0;let d=()=>{n.disabled=!1,l.textContent="The offline download is unavailable. Check the connection and free space, then try again."},h=setTimeout(d,12e3),m=new MessageChannel;try{let g=await navigator.serviceWorker.ready;if(!g.active||!n.isConnected){clearTimeout(h);return}m.port1.onmessage=({data:u})=>{clearTimeout(h),u.done?(h=setTimeout(d,6e4),l.textContent="Saving Prism Bay  \u2022  "+u.done+" / "+u.total):(m.port1.close(),u.error?d():s(u.ready))},g.active.postMessage(o,[m.port2])}catch{clearTimeout(h),d()}}i.onclick=()=>{e.textContent=t?"Removing the offline copy\u2026":"Preparing the city\u2026",a(t?"pack-clear":"pack-save")},a("pack-status")}function Va(r){let e=(t,s,a)=>`<i data-pad="${t}" style="left:${s/3.8}%;top:${a/2.1}%">${Q(t)}</i>`,i=t=>`<span>${Q(r.pad(t))} ${t}</span>`;return`<div class="diagram">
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
 </div><div class="face-guide">${i("jump")}${i("spin")}${i("grab")}${i("flip")}</div>`}function qa(r,e){for(let i of r.querySelectorAll("[data-pad]")){let t=+i.dataset.pad;if((e.edge|e.released)&1<<t&&i.classList.toggle("down",j(e.bits,t)),t===10||t===11){let[s,a]=t===10?[e.x,e.y]:[e.rx,e.ry],o=s*32+"% "+a*32+"%";i.style.translate!==o&&(i.style.translate=o)}}}var Bt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore","Switchback"],Za=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],Ie=r=>Math.floor(r).toLocaleString("en-US");function Ka(r,e,i,t,s){let a=b=>t.prompt(b,i),o=i==="touch",n=i!=="keyboard",l=n?t.movement(i)+" \u2191":t.direction("push"),d=n?t.movement(i)+" \u2193":t.direction("brake"),h=e[c.mode]===2,m=e[c.mode]===1,g=e[c.mode]===3,u=a("jump"),p=a("grab"),v=()=>l+" + "+a("grind")+"   Ride straight",f=o?"Tap \u21BB to line up again":a("reset")+"   Retry the approach",y=ri(r);if(s&&["rail","transfer","pop","grindTrick","wall","wallTrick","kick"].includes(y)&&!g&&!h)return f;switch(y){case"speed":return Ki(r)>75?o?"Hold Boost":a("boost")+"   Hold Boost":l+"   Push straight ahead";case"jump":return o?"Tap Jump":u+"   Jump";case"double":return u+(m?"   Jump again":"   Tap twice");case"grab":return p+"   Tuck your skates";case"spin":return o?"Tap Spin":a("spin")+"   Spin";case"flip":return o?"Tap Flip":a("flip")+"   Flip";case"special":return o?"Tap Pro":a("special")+"   Special";case"land":return m?"Let the move finish before landing":u+"   Jump and land cleanly";case"rail":return h?"Keep your balance near center":v();case"grindTrick":return h?p+"   Trick on the rail":v();case"pop":return h?u+"   Pop off the rail":v();case"transfer":return h?u+"   Pop off":l+" + "+a("grind")+"   Catch the next rail";case"manual":return a("manual")+"   Hold while rolling";case"slide":return a("slide")+"   Hold while moving";case"switchback":return d+" + "+a("slide")+"   Tap together";case"wall":return g?"Stay on the wall":l+" + "+u+"   Jump along the wall";case"kick":return g?u+"   Kick away":u+"   Jump onto the wall";case"wallTrick":return g?p+"   Trick on the wall":u+"   Jump onto the wall";case"boost":return e[c.flow]>1?a("boost")+"   Hold to boost":p+"   Refill Flow";case"chain":return p+"   Link with "+a("manual");case"flow":return p+"   Mix with "+a("spin")+"   Charge Flow";case"bank":return e[c.chain]>0?"Release tricks and coast to bank":p+"   Land and coast";case"air":return u+"   Jump twice for height"}}var wn={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Re=r=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${wn[r]}"/></svg>`,kt=r=>ze("../art/skater-"+r+".webp"),Qa=(r,e)=>r.style.transform="scaleX("+X(e,0,1)+")";function he(r,e){r.textContent!==e&&(r.textContent=e)}var Mn=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function Sn(){return Mn.map(r=>{let e=Ae[r],i=r==="boost"?Re("bolt"):r==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${r}" aria-label="${e.title}">${i}<span>${e.touch}</span></button>`}).join("")}var Ln=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],xr=class{constructor(e,i,t,s,a){this.host=e;this.input=i;this.radio=t;this.hints=s;this.atlas=a;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${Ln.map(([o,n,l])=>`<button title="${n}" aria-label="${n}" id="btn-${o}" data-cmd="${l}">${Re(o)}</button>`).join("")}</div>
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
    <div class="touch-actions">${Sn()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let o of this.el.querySelectorAll("[id]"))this.fields[o.id]=o;this.el.onclick=o=>{let n=o.target.closest("[data-cmd]")?.dataset.cmd;n&&(i.unlock(),i.command(n))},this.el.querySelectorAll("[data-touch]").forEach(o=>i.touchButton(o,o.dataset.touch)),i.joystick(this.fields.stick),i.holdReset(this.fields["touch-reset"],()=>!s.run.event&&!s.tracing),t.song=o=>this.record(o),s.notify=o=>this.notice(o),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,i=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||i.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?Q(9):Re("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",i.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,i.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,i.touchOpacity/100)))),this.fields.avatar.src=kt(e.active),this.host.classList.toggle("contrast",i.contrast),this.host.classList.toggle("reduce",i.reduced),this.fields["btn-sound"].innerHTML=Re(this.radio.muted?"mute":"sound")}record(e){let i=this.fields["on-air"];i.hidden=!1,this.musicTimer=3.72,i.querySelector("img").src=ze("../art/"+we[e].art),i.querySelector("strong").textContent=we[e].title}notice(e,i=3){he(this.fields.notice,e),this.timer=i,this.fields.notice.hidden=!1}pop(e,i=!1){let t=this.fields.combo;t.hidden=!1,t.className=i?"lost":"",he(t,e),this.hitTimer=1.05,t.getAnimations().forEach(s=>{s.currentTime=0,s.play()})}onZone(e,i=!1){he(this.fields.district,D[e].name),this.zone=e,i||this.notice("Now skating  /  "+D[e].name,2.45)}guide(e){let i=this.hints.run,t=i.event,s=this.touch?"touch":this.input.device,a=this.input.layout,o=n=>a.prompt(n,s);if(this.input.changingDistance)return(this.input.gamepad?Q(11)+" \u2195   ":"")+"Follow distance   "+(4.85+this.input.zoom).toFixed(2)+" m";if(t?.steps){let n=i.state,l=t.steps[n[P.reached]];return l?Ka(l,e,s,a,n[P.elapsed]-n[P.last_touch]>6):""}return t?.kind===11&&i.player.settings.hints&&!i.state[P.best_chain]?this.touch?"Tap Grab to start your line":o("grab")+" Grab to start your line":this.touch?i.player.settings.hints?i.pending?"Push the stick up to start":e[c.mode]===6?"Tap Jump to pull up":t&&i.guide&&i.approach()&&e[c.speed]<2?i.guide.note:this.hints.near>=0?"Tap Remix to light this wall":this.hints.tracing?"Tap + Gate to mark your route":t?.kind===8?"Jump on the pulse":t?.goal===3&&e[c.mode]!==4?"Hold Manual   \u2022   Steer to balance":t?.goal===4&&e[c.mode]!==3?"Jump along a wall to ride it":t?.goal===5?"Hold Slide while moving":t?.goal===7?"Build Flow   \u2022   Hold Boost":(t?.goal===2||t?.goal===14)&&e[c.mode]!==2?"Hold Grind near a rail":t?.goal===8&&e[c.mode]!==4?"Hold Manual to link tricks":t?.goal===9?"Slide from Jump to a trick":!t&&this.hintTime<5?e[c.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":!t&&this.hintTime<10?"Swipe to look   \u2022   Pinch to zoom":"":"":this.hints.near>=0?o("remix")+" Remix wall "+Ue(this.hints.near+1):this.hints.tracing?o("gate")+" Drop gate   \u2022   "+(s==="xbox"?o("pause")+" Routes":"<kbd>U</kbd> Edit route"):i.player.settings.hints?e[c.mode]===6?o("jump")+" Pull up":i.pending?(s==="xbox"?a.movement(s)+" \u2191":a.direction("push"))+" Push off to start the clock":i.guide&&i.approach()&&(e[c.speed]<2||i.state[P.elapsed]-i.state[P.last_touch]<6)?i.guide.note:t?.kind===8?o("jump")+" Jump on the pulse":t?.goal===3?o("manual")+" Hold for manual    "+(s==="xbox"?a.movement(s):a.direction("left")+" "+a.direction("right"))+" Balance":t?.goal===4&&e[c.mode]!==3?o("jump")+" Jump along a wall to ride it":t?.goal===8&&e[c.mode]!==4?o("manual")+" Hold to link tricks on the ground":t?.goal===9?o("jump")+" Jump   "+o("grab")+" Grab   "+o("flip")+" Flip":t?.goal===7?"Build Flow, then hold "+o("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+o("grind")+" for assist":t?.goal===5?o("slide")+" Hold to slide":(e[c.mode]===2||e[c.mode]===3)&&this.hintTime<75?o("jump")+" Jump off   "+o("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[c.speed]<.5||this.hintTime<4?a.movement(s)+" Skate   "+o("jump")+" Jump   "+(s==="xbox"?o("grab")+" Grab   "+o("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?o("jump")+" Jump twice   "+o("grab")+" Grab   "+o("spin")+" Spin":this.hintTime<18?o("flip")+" Flip   "+o("special")+" Special   "+o("boost")+" Boost":this.hintTime<26?o("map")+" Map   "+o("reset")+" Reset   "+o("pause")+" Menu":"":""}draw(e,i,t,s,a,o){if(this.el.hidden=this.hide,this.hide)return;let n=this.fields,l=this.hints,d=l.run,h=this.radio,m=d.player,g=d.event,u=e[c.high_flow]>0,p=d.state;this.hintTime+=e[c.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,n["on-air"].hidden=this.musicTimer<=0||this.touch||!!g,n.stick.classList.toggle("cruising",this.input.cruising),n["touch-reset"].classList.toggle("marked",!!l.practice),n["job-command"].hidden=!!g||l.tracing,n["touch-e"].hidden=l.near<0,n["touch-p"].hidden=!l.tracing,n.notice.hidden=this.timer<=0,n.combo.hidden=this.hitTimer<=0,e[c.serial]>this.lastSerial&&e[c.last]!==58&&e[c.last]!==39&&e[c.award]>70&&this.pop(Bt[e[c.last]]+"!"),e[c.combo_count]>this.lastBank&&this.pop("+"+Ie(e[c.banked])+" banked"),e[c.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[c.serial],this.lastBank=e[c.combo_count],this.lastFail=e[c.fail_count],Qa(n.tank,e[c.flow]*.01),he(n.drive,u?"On fire":"Flow"),n.tank.classList.toggle("full",u),he(n.percent,Math.floor(e[c.flow])+"%"),he(n.score,Ie(e[c.bank])),he(n.speed,String(Math.round(e[c.speed]*3.6))),he(n.style,e[c.boosted]?"Boost":Za[e[c.mode]]),n.chain.hidden=e[c.combo]<=0,n.chain.hidden||(he(n.pot,Ie(e[c.combo])),he(n.multi,"\xD7"+e[c.multiplier].toFixed(2)),he(n.move,Bt[e[c.last]]+"  +"+Ie(e[c.award])),Qa(n.timer,e[c.expiry]/(2.25*e[c.tolerance]))),n.balance.hidden=![2,4].includes(e[c.mode])||m.settings.autoBalance,n.balance.hidden||(n.balance.querySelector("i").style.left=X(50+e[c.balance]/e[c.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(n.radar,e,55,i[36],-1,l.pin),n.compass.style.transform="rotate("+-i[36]+"rad) translateY(-415%) rotate("+i[36]+"rad)",this.mapWait=.08);let v=xe[m.stage];if(n.hint.classList.toggle("lesson",!!g?.steps),g?.steps){let w=p[P.reached],S=g.steps,x=m.settings.lessonSpeed;he(n.task,ge[g.speaker].nick+"  /  "+Math.min(S.length,w+1)+" of "+S.length+(x?"  \u2022  "+(100-x*25)+"%":"")),he(n.mission,d.describe()),he(n["job-info"],S[w+1]?"Next   \u2192   "+It(S[w+1]):"Last step"),n.job.classList.remove("urgent")}else g?(he(n.task,g.kind===11?p[P.best_chain]?"\u221E   "+ui(Math.floor(p[P.elapsed])):"\u221E   Open line":ui(p[P.limit]-p[P.elapsed])+(d.pending?"  /  Ready":"")),he(n.mission,g.title),he(n["job-info"],d.describe()),n.job.classList.toggle("urgent",g.kind!==11&&p[P.limit]-p[P.elapsed]<10)):(he(n.task,l.tracing?"Recording":v?"Story  "+Ue(m.stage+1)+" / 52":"Afterparty"),he(n.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):v?.title||"Free roam"),he(n["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),n.job.classList.remove("urgent"));if(n.split.hidden=!g||d.gapUntil<=p[P.elapsed],n.split.hidden||(n.split.classList.toggle("ahead",d.gap<=0),he(n.split,(d.gap>0?"+":"\u2212")+Math.abs(d.gap).toFixed(2)+"s  /  ghost")),n.pulse.hidden=g?.kind!==8,!n.pulse.hidden){let w=p[P.elapsed]*p[P.rhythm]/60%1;n.pulse.querySelector("span").style.transform="scale("+(2.1-w*1.1)+")",n.pulse.classList.toggle("lit",w>.78||w<.22)}let f=d.approach(),y=f||l.target;if(n.arrow.classList.toggle("via",!!f),n.arrow.hidden=!y,y){let[w,S,x]=y,T=Ur(Math.atan2(w-e[c.x],e[c.z]-x)-i[36]),B=Math.hypot(w-e[c.x],x-e[c.z]),H=S===-1?x<-475&&x>-675&&w>-110&&w<110?16:0:S,C=La(i,w,H+3.55,x),k=C.w>0&&C.x>.17&&C.x<.81&&C.y>.14&&C.y<.79;n.arrow.style.left=(k?C.x:X(.5+T*.31,.12,.88))*100+"%",n.arrow.style.top=(k?Math.max(.13,C.y-.045):.29)*100+"%",n.arrow.querySelector("b").style.transform="rotate("+(k?Math.PI:T)+"rad)",he(n.arrow.querySelector("span"),(f?"Via  ":"")+Math.round(B)+" m"+(S>=0&&S>e[c.y]+3?" \u2191":""))}let b=this.guide(e);b!==this.state&&(n.hint.innerHTML=b,this.state=b),n.hint.hidden=!b,n.stats.hidden=!this.profile,this.profile&&he(n.stats,`${a}  /  ${s} fps \u2022 ${o} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[c.x].toFixed(2)} y ${e[c.y].toFixed(2)} z ${e[c.z].toFixed(2)}  \u03B8 ${e[c.yaw].toFixed(2)} \u2022 ${d.k.count} shapes
vy ${e[c.vy].toFixed(1)} \u2022 phase ${e[c.mode]} \u2022 coyote ${e[c.coyote].toFixed(2)} \u2022 chain ${e[c.chain]} \u2022 cam ${(4.85+this.input.zoom).toFixed(2)} m
push ${this.input.gas.toFixed(2)} \u2022 turn ${this.input.turn.toFixed(2)} \u2022 jumps ${e[c.jump_count]} \u2022 held ${this.input.held.toString(16)}`)}};var Ya=()=>new URL("../",import.meta.url).href,U=(r,e,i="")=>`<button class="${i}" data-act="${r}">${e}</button>`;function Ge(r,e,i,t){return`<label class="pref">${r}<select data-select="${t}" aria-label="${r}">${e.map((s,a)=>`<option value="${a}" ${i===a?"selected":""}>${Me(s)}</option>`).join("")}</select></label>`}function $e(r,e){return`<div class="head-row"><h2>${r}</h2><p>${e}</p></div>`}function Tn(r){let e=r.detail,i=a=>a.toFixed(1)+" m",t=[["Distance",i(e.distance)],["Top speed",Math.round(e.speed)+" km/h"],["Air time",e.air.toFixed(2)+" s"],["Jumps",e.jumps],["Landings",e.landings],["Bails",e.falls],["Grinding",i(e.grind)],["Manuals",i(e.manual)],["Wall rides",i(e.wall)],["Boost",i(e.boost)],["Air tricks",e.tricks],["Distinct moves",e.styles]],s=r.splits.map((a,o)=>{let n=r.previous[o],l=a-n,d=Number.isFinite(n)?(l<0?"\u2212":"+")+Math.abs(l).toFixed(2)+" s":"\u2014";return"<tr><td>"+Ue(o+1)+"</td><td>"+bt(a)+'</td><td class="'+(l<0?"gain":"")+'">'+d+"</td></tr>"}).join("");return'<details class="breakdown"><summary>Run breakdown'+(s?" & gate times":"")+"</summary><dl>"+t.map(([a,o])=>"<div><dt>"+a+"</dt><dd>"+o+"</dd></div>").join("")+"</dl>"+(s?"<table><thead><tr><th>Gate</th><th>Time</th><th>vs best</th></tr></thead><tbody>"+s+"</tbody></table>":"")+"</details>"}function Xa(r,e,i){let t=e.data,s=ge[r.speaker],a=t.records[r.id],o=!!i,n=i?.win,l=r.index<0,d=r.index===51&&n,h=r.kind===11,m=r.seconds*([1.55,1,.8][e.settings.difficulty]||1),g=mr(r.zone,r.gates[0]?.[4])?.note??(r.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Yi[r.kind]),u=r.steps?o?"Lesson complete":s.nick+"   /   Crew lesson":o?n?d?"Festival live!":i.personal?"Personal best":h?"Line banked":"Delivered":"Try another line":l?"Local event":r.chapter===7?"Finale":"Chapter "+(r.chapter+1)+" / "+$t[r.chapter][0];return`<article class="conversation" style="--d:${D[r.zone].color}">
  <div class="caller"><img src="${kt(r.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${u}</span>
   <h2>${Me(r.title)}</h2>
   <p class="talk">${n?Me(r.ending):o?Me(i.why)+". "+Me(g):Me(r.line)}</p>
   ${o?`<div class="results">${[["Time",bt(i.elapsed)],["Score",Ie(i.score)],["Chain",String(i.chain)],["Rep","+"+i.rep]].map(([p,v])=>`<div>${p}<strong>${v}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${D[r.zone].name}  /  ${si[r.kind]}  /  ${h||r.steps?"No time limit":ui(m)}</b>
   <strong>${ni(r)}</strong>${r.line===g?"":"<p>"+g+"</p>"}</div>`}
   ${r.steps&&!o?Ge("Lesson speed",["Full","75%","50%"],e.settings.lessonSpeed,"set-lessonSpeed"):""}
   ${o?Tn(i):""}
   ${a?`<p class="pb">Best  \u2022  ${h?a.chain+" moves   /   ":""}${bt(a.time)}   /   ${Ie(a.score)} pts   /   ${ge[a.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${o&&n&&!l&&xe[e.stage]?U("next","Next call \u2192","main-action"):""}
   ${o&&r.steps?U("advance",Qi(r)?"Next lesson \u2192":"All lessons","main-action"):""}
   ${U("start",o?"Retry":r.steps?"Start lesson \u2197":"Start ride \u2197",!n||l&&!r.steps?"main-action":"soft")}
   ${a&&r.gates.length&&r.kind!==5?U("ghost","Race ghost"):""}
   ${U("resume",o?"Free roam":"Back to city")}</div>
  </div></article>`}function Ja(r){let e=(a,o,n)=>{let l=Ae[a],d=st.includes(a)?r.keys(a):l.label;return[o??l.title,d,Q(r.pad(a)),n??l.touch]},t=[["Push / brake",r.key("push")+" / "+r.key("brake"),Q(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance",r.key("left")+" / "+r.key("right"),Q(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",Q(11),"Swipe"],["Camera distance","Scroll",Q(8)+" + "+Q(11)+" \u2195","Pinch"],e("jump","Jump twice / kick off"),e("boost","Boost with Flow"),e("slide","Drift / slide"),e("manual","Manual"),["Quick 180",r.key("brake")+" + "+r.key("slide"),Q(10)+" \u2193 + "+Q(r.pad("slide")),"Stick \u2193 + Slide"],e("grind","Grind assist"),e("grab"),e("spin"),e("flip"),e("special"),e("reset","Retry / respawn","\u21BB"),e("remix","Paint / studio"),["Practice mark","P",Q(8)+" + "+Q(3),"Hold \u21BB"],e("map"),e("story","Story call"),e("gate","Drop a gate"),["Change track","[ / ]",Q(14)+Q(15),"Settings"],e("pause")].map(a=>`<tr>${a.map(o=>"<td>"+o+"</td>").join("")}</tr>`).join(""),s=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return $e("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${t}</tbody></table>
 ${U("remap","Remap controls \u2197","remap-link")} ${U("lessons","Crew lessons \u2197","remap-link")}
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Pinch with two fingers to zoom. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${Va(r)}
 <p>Use ${Q(r.pad("grind"))} for extra rail assist and ${Q(r.pad("reset"))} to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Practice marks</h3><p>Mark an approach in free roam, then use Reset to retry at the same speed. The Ride menu can move or clear your mark. Starting a job, recording a route or traveling clears it.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${s.map((a,o)=>`<tr><td>${a}</td>${[1,9,17,25].map(n=>"<td>"+Bt[n+o]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((a,o)=>`<tr><td>${a}</td>${[0,1,2,3].map(n=>"<td>"+Bt[43+o*4+n]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function es(r){let e=r.data,i=Fe.reduce((o,[n])=>o+nt(n).filter((l,d)=>yt(n,d)<=r.rep).length,0),t=[["Story calls",r.stage+" / 52"],["Side events",Je.filter(o=>e.records[o.id]).length+" / 105"],["Lessons",He.filter(o=>e.records[o.id]).length+" / 12"],["Chips",e.chips.length+" / 126"],["Secret pressings",r.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",i+" / "+Ha],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",Ie(e.best)],["Points banked",Ie(e.total)]],s=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",r.stage>0,"Finish the first story call"],["Class photo",He.every(o=>e.records[o.id]),"Finish all twelve crew lessons"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",r.lights.every(o=>o===7),"Light every wall"],["Selector",r.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],a=Object.keys(e.records).reverse().map(o=>{let n=e.records[o],l=xe.find(h=>h.id===o)||Je.find(h=>h.id===o)||He.find(h=>h.id===o);return`<tr><td>${o.startsWith("endless-")?"\u221E "+D[+o.slice(8)].name+" \u2022 "+Ie(n.chain)+" moves":l?Me(l.title):"Custom line"}</td><td>${ge[n.skater]?.nick||"Local"}</td><td>${bt(n.time)}</td><td>${Ie(n.score)}</td></tr>`}).join("");return $e("Your record",r.rep+" rep   /   "+(r.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([o,n])=>`<div><span>${o}</span><b>${n}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${s.map(([o,n,l])=>`<div class="${n?"won":""}"><b>${n?"\u2605":"\u2606"} ${o}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${a?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${a}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function ts(r,e,i){let t=r.settings,s=(l,d,h,m,g=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${h}" max="${m}" step="${g}" value="${t[d]}" data-set="${d}"><b>${t[d]}</b></span></label>`,a=(l,d)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[d]?"checked":""} data-set="${d}"></label>`,o=(l,d,h)=>Ge(l,h,Number(t[d]),"set-"+d),n=we[e.index];return $e("Settings",i+"   /   Saved on this device")+`<div class="columns prefs">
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
 ${U("remap","Remap controls \u2197","remap-link")}
 <h3>Display</h3>
 ${o("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${Ge("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${U("reload","Save & reload")}</div>
 ${a("Edge smoothing (Medium and up)","smoothing")}
 ${o("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${s("Field of view","fov",52,92)}
 ${o("Sky","weather",["Live","Sun","Night","Rain"])}
 ${s("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${Zt.map((l,d)=>`<label class="pref">${l}<input type="checkbox" data-fx="${d}" ${t.effects&1<<d?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${a("Reduce motion","reduced")}
 ${a("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${ze("../art/"+n.art)}" alt=""><div><b>${n.title}</b><p>${n.genre}</p>
 <div class="row">${U("previous",Re("back"))}${U("mute",Re(e.muted?"mute":"sound"))}${U("skip",Re("next"))}${U("auto","Auto DJ")}</div></div></div>
 ${s("Music","volume",0,100)}${s("Sound effects","fx",0,100)}
 ${Ge("Track",we.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${U("fullscreen","Fullscreen")}${U("profiler","Telemetry")}${U("backup","Export save")}${U("restore","Import save")}${U("defaults","Defaults")}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Ghost recordings stay on this device.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${U("restoreCancel","Keep current save")}${U("restoreApply","Replace & reload")}</div></div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p>${Oa()}</div>
 </div>`}function is(r){let e=t=>t.map(s=>{let a=Wi(s),o=`<button data-act="key-${s}" aria-label="${a} keyboard">${r.key(s)}</button>`,n;if(s in Ct)n=Q(10)+" "+Ct[s].axis;else{let l=s,d=Q(r.pad(l));n=s==="map"||s==="remix"?d:`<button data-act="pad-${s}" aria-label="${a} controller">${d}</button>`}return`<div class="bind-row"><strong>${a}</strong>${o}<div>${n}</div></div>`}).join(""),i=(t,s)=>`<section><div class="bind-head"><h3>${t}</h3><span>Key</span><span>Xbox</span></div>${e(s)}</section>`;return $e("Remap controls","Changes save on this device")+`
 <div class="bind-info"><p id="bind-status" role="status">Pick a key or an Xbox button, then press its replacement. Occupied slots swap.</p>
 <button data-act="cancelbind" hidden>Cancel</button></div>
 <div class="columns bind-grid">
 ${i("Skating",["push","brake","left","right","jump","boost","slide","manual"])}
 ${i("Style & city",["grab","spin","flip","special","grind","reset","remix","map"])}
 </div><p>Arrow keys, stick directions, touch controls and menu shortcuts stay the same. Reserved buttons have no box.</p>
 <div class="row bind-actions">${U("bound","Done","main-action")}${U("unbind","Restore controls")}</div>`}var kr=class{constructor(e,i,t){this.box=e;this.input=i;this.save=t}box;input;save;pending;status(e){let i=this.box.querySelector("#bind-status");i&&(i.textContent=e)}cancel(e="Assignment canceled."){if(!this.pending)return;this.pending=void 0,this.input.captureKey=void 0,this.box.querySelector(".listening")?.classList.remove("listening");let i=this.box.querySelector("[data-act=cancelbind]");i&&(i.hidden=!0),this.status(e)}set(e){let i=this.pending;if(!i)return;let t=this.input.layout.assign(i.id,e);if(!t){this.status(i.kind==="key"?"Reserved key. Try another key or press Esc to cancel.":"Pick A, B, X, Y, a shoulder button, a trigger or a stick click. Menu cancels.");return}this.cancel(),this.save(t),this.status(Wi(i.id)+" saved.")}action(e,i){if(this.cancel(),e==="unbind"&&(this.save(mt()),this.status("Original controls restored.")),e!=="key"&&e!=="pad")return;let t=st.find(s=>s===i);t&&(this.pending={kind:e,id:t},this.box.querySelector('[data-act="'+e+"-"+t+'"]')?.classList.add("listening"),this.box.querySelector("[data-act=cancelbind]").hidden=!1,this.status(Wi(t)+" \xB7 "+(e==="pad"?"Press an Xbox button. Menu cancels.":"Press a key. Esc cancels.")),this.input.captureKey=s=>{s==="Escape"?this.cancel():e==="key"&&this.set(s)})}poll(e){if(!this.pending)return!1;if(j(e.edge,9)||j(e.edge,8)||this.pending.kind==="key"&&j(e.edge,1))this.cancel();else if(this.pending.kind==="pad"){for(let i=0;i<16;i++)if(j(e.edge,i)){this.set(i);break}}return!0}};function rs(r,e){let i=r.hints.run,t=i.player,s=i.event,a=t.stage,o=xe[a],n=s||o||Je[e*15],l=r.hints.practice,d=D[e];return $e("On hold",d.name+"   /   "+d.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${d.color}"><img src="${kt(t.active)}" alt=""><b>${ge[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${s?"In progress":o?"Next story call   /   "+Ue(a+1):"Afterparty  /  Local event"}</span>
  <h2>${Me(n.title)}</h2><p>${D[n.zone].name}   \u2022   ${ni(n)}</p>
  <div class="row">${U("resume","Resume \u2197","main-action")}${s?U("restart","Retry")+U("quit","Leave event"):U(o?"next":"local","View call")}${!s&&!r.hints.tracing?U("endless","Endless Flow"):""}</div>
  ${s?.steps?Ge("Lesson speed",["Full","75%","50%"],t.settings.lessonSpeed,"set-lessonSpeed"):""}
  <div class="ride-tip"><h3>${i.guide?"Suggested approach":"Locals say"}</h3><p>${i.guide?.note??d.guide}</p></div>
  ${!s&&!r.hints.tracing?'<div class="row practice">'+U("lessons","Crew lessons")+U("mark",l?"Move practice mark":"Set practice mark")+(l?U("reset","Retry line")+U("unmark","Clear mark"):"")+"</div>":""}
  <div class="row">${U("help","Controls")}${l?"":U("reset","Respawn")}${U("photo","Photo mode")}${U("fullscreen","Fullscreen")}<a class="btn" href="${Ya()}">Exit to site \u2197</a></div>
  </div></div>`}function as(r,e){let i=D[e],t=r.hints.run.player,s=t.lights[e];return $e(i.name,i.local+"   /   "+i.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(a=>a<0?"<div></div>":`<button style="--d:${D[a].color}" data-act="zone-${a}" aria-pressed="${a===e}">${D[a].name}</button>`).join("")}</div>
  <p>${i.bio}</p><p class="map-progress">${t.data.chips.filter(a=>Math.floor(a/18)===e).length}/18 chips   \u2022   ${Je.filter(a=>a.zone===e&&t.data.records[a.id]).length}/15 local events</p>
  <div class="row">${U("warp",r.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?U("pier","Breakwater \u2197"):""}${U("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${li[e].map((a,o)=>U("pin-"+o,(s&1<<o?"\u2605 ":"")+["Street","West","East"][o]+(a[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function ss(r,e,i,t){let s=t==="side",a=t==="lessons",o=a?He:s?Je.filter(l=>l.zone===e):xe.filter(l=>l.chapter===i),n=a?He.filter(l=>r.data.records[l.id]).length+" / 12 lessons   \u2022   Any rider, any order":Ue(r.stage)+" / 52 story calls   \u2022   "+Je.filter(l=>r.data.records[l.id]).length+" / 105 local events";return $e(a?"Crew lessons":"Dispatch",n)+`<div class="row shelf">${U("story","Story",t==="story"?"on":"")}${U("side","Local events",s?"on":"")}${U("lessons","Lessons",a?"on":"")}
 ${a?Ge("Lesson speed",["Full","75%","50%"],r.settings.lessonSpeed,"set-lessonSpeed"):s?Ge("District",D.map(l=>l.name),e,"events"):Ge("Chapter",[...$t.map(([l],d)=>d+1+"   "+l),"8   The festival"],i,"chapter")}</div>
 <div class="jobs">${o.map(l=>{let d=r.data.records[l.id];return`<button data-act="job-${l.id}" ${!s&&l.index>r.stage?"disabled":""}>
   <img src="${kt(l.speaker)}" alt=""><span><small>${a?ge[l.speaker].nick:si[l.kind]}   /   ${D[l.zone].name}</small><strong>${Me(l.title)}</strong></span>
   <span class="description">${ni(l)}</span><b>${d?"\u2605 "+bt(d.time):!s&&l.index>r.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function ns(r,e,i){let t=r.active,s=ge[t],a=Fe[e][0],o=r.data.outfits[t]?.[a],n=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Re("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,d)=>`<button data-act="focus-${d}" aria-pressed="${d===i}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Re("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${s.name}</h2><span>${s.role}   /   ${r.rep} rep</span></div>
   <p>\u201C${s.line}\u201D</p>
   <div class="faces">${ge.map((l,d)=>`<button data-act="skater-${d}" aria-pressed="${t===d}" aria-label="${l.name}" title="${l.name}"><img src="${kt(d)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${s.stats.map((l,d)=>`<div>${n[d]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${Ge("Customize",Fe.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${nt(a).map((l,d)=>{let h=qr(a,d),m=yt(a,d);return`<button title="${l}${m>r.rep?" \u2022 "+m+" rep":""}" aria-label="${l}" data-act="wear-${d}" aria-pressed="${d===o}" ${m>r.rep?"disabled":""} style="${h?"background:"+mi(h):""}">${h?"":l}${m>r.rep?"<span>"+m+"</span>":""}</button>`}).join("")}</div>
   <p>${o===void 0?"Original":nt(a)[o]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${U("resume","Skate \u2197","main-action")}${U("factory","Original fit")}${U("patch","My print")}</div>
  </div></div>`}function os(r){let e=r.hints,i=e.run.player,t=e.tracing&&e.draft.length;return $e("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${Ni("gate",r.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?U("resume","Keep marking \u2197","main-action")+U("remove","Undo gate")+U("cancel","Discard"):U("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${i.data.courses.length+1}"></label>
 ${Ge("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${U("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${U("import","Load route")}${U("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${i.data.courses.map((s,a)=>{let o=Ji(s);return`<div class="saved-line"><strong>${Me(s.name)}</strong><span>${si[s.kind]} \u2022 ${o.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${U("run-"+a,"Ride")}${U("code-"+a,"Share")}${U("delete-"+a,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var vi=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],wr=class{constructor(e,i){this.hud=e;this.host=i;this.box=e.dialog,this.player=e.hints.run.player,this.capture=new kr(this.box,e.input,t=>{this.player.data.layout=t,this.host.set(),this.show("Controls",!0)}),this.box.onclick=t=>{let s=t.target.closest("[data-act]");if(s){this.act(s.dataset.act,s);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let s=t.target;s.dataset.select&&this.select(s.dataset.select,+s.value)},this.box.oninput=t=>{let s=t.target;if(s.dataset.fx!==void 0){let o=1<<Number(s.dataset.fx),n=this.player.settings;n.effects=s.checked?n.effects|o:n.effects&~o,this.host.set()}let a=s.dataset.set;if(a){let o=s.type==="checkbox"?s.checked:+s.value;Object.assign(this.player.settings,{[a]:o}),s.nextElementSibling&&(s.nextElementSibling.textContent=String(o)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;category="story";slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new tr;capture;back="Settings";incoming;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.capture.cancel(),this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let i=this.box.querySelector("#model")?.getBoundingClientRect();if(i&&i.width&&i.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),s=Math.max(0,t.top-i.top),a=i.height-Math.max(0,i.bottom-t.bottom);e.style.cssText=`top:${i.top}px;left:${i.left}px;width:${i.width}px;height:${i.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${s}px,100% ${s}px,96% ${Math.max(s,a)}px,0% ${Math.max(s,a)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,i=!1){if(this.busy)return;this.capture.cancel(),this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.category=e==="Call"&&this.event?.steps?"lessons":"story",this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),i||(this.confirmation="");let t=this.box.querySelector(".menu-body"),s=t&&i?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.incoming=void 0,this.tab=e,this.mapPin=this.painting=void 0;let a=i&&this.box.querySelector(".menu-body")?.scrollTop||0,o=this.player,n="";switch(e){case"Ride":n=rs(this.hud,this.playerZone);break;case"Map":n=as(this.hud,this.zone);break;case"Jobs":n=ss(o,this.zone,this.chapter,this.category);break;case"Crew":n=ns(o,this.slot,this.zoom);break;case"Studio":n=$e("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+D[this.playerZone].name:"Sketchbook   /   "+o.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":n=os(this.hud);break;case"Records":n=es(o);break;case"Settings":n=ts(o,this.hud.radio,this.host.renderer());break;case"Help":n=Ja(this.hud.input.layout);break;case"Controls":n=is(this.hud.input.layout);break;case"Call":n=Xa(this.event,o,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${ze("../art/ac.webp")}">
   <nav aria-label="Game menu">${vi.map(h=>`<button data-act="tab-${h}" aria-pressed="${h===(e==="Controls"?this.back:e)}">${h}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Re("close")}</button>
  </div><div class="menu-body" data-page="${e}">${n}</div><footer class="pad-guide"></footer></div>`;let l=h=>this.box.querySelector(h);if(e==="Controls"&&l(".menu-body").before(l(".bind-info")),l(".menu-body").scrollTop=a,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Settings"&&Wa(this.box),e==="Crew"){let h=l("#model"),m,g=0,u=0;h.onpointerdown=p=>{m!==void 0||p.button!==0||(m=p.pointerId,h.setPointerCapture(m),g=p.clientX,u=p.clientY)},h.onpointermove=p=>{m===p.pointerId&&(this.angle-=(p.clientX-g)*Math.PI*1.8/h.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(p.clientY-u)*.006)),g=p.clientX,u=p.clientY)},h.onlostpointercapture=()=>{m=void 0},h.onkeydown=p=>{p.code.startsWith("Arrow")&&(p.preventDefault(),p.stopPropagation(),p.code==="ArrowLeft"&&(this.angle-=.17),p.code==="ArrowRight"&&(this.angle+=.17),p.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),p.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let h=this.markers.near,m=o.data.murals[h]||o.data.designs.at(-1)||nr(this.playerZone);this.painting=Da(l("#ink-panel"),m,o.data.designs,h,g=>{this.host.print(g,h),this.close()})}this.mode(this.hud.input.device),this.canvas();let d=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(i&&s>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let h=l(".menu-body").querySelectorAll("button,input,select,textarea")[s];h&&!h.matches(":disabled")&&h.focus({preventScroll:!0})}else e==="Controls"?i||et(l(this.hud.input.gamepad?"[data-act=pad-jump]":"[data-act=key-push]")):this.hud.input.gamepad?di(l(".menu-body")):i||d?.focus({preventScroll:!0});i&&e==="Controls"&&(l(".menu-body").scrollTop=a)}mode(e){if(this.box.dataset.device=e,!this.open)return;let i=this.box.querySelector("[data-pen-help]");i&&(i.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),s=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&s){let a=this.tab==="Studio"?fe(11,"Aim")+fe(7,"Draw")+fe(2,"Undo")+fe(3,"Save"):this.tab==="Crew"?fe(11,"Rotate")+fe(3,"Zoom"):this.tab==="Map"?fe(11,"Aim")+fe(2,"Pin"):fe(11,"Scroll");t.innerHTML=fe(4,"")+fe(5,"Tabs")+a+fe(0,"Select")+fe(1,"Back"),s.contains(document.activeElement)||(this.tab==="Controls"?et(s.querySelector("[data-act=pad-jump]")):di(s))}}navigate(e){if(this.busy||!this.open||this.capture.poll(e)||this.board.navigate(e))return;if(j(e.edge,9)||j(e.edge,1)){this.tab==="Controls"&&j(e.edge,1)?this.show(this.back):this.tab==="Call"&&j(e.edge,1)?this.show("Jobs"):this.close();return}if(j(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(j(e.edge,4)||j(e.edge,5)){let s=j(e.edge,4)?-1:1,a=this.tab==="Call"?"Jobs":this.tab==="Controls"?this.back:this.tab;this.show(vi[(vi.indexOf(a)+vi.length+s)%vi.length]);return}let i=this.box.querySelector(".menu-body");if(this.tab==="Help"&&qa(i,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),j(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[s,a]=this.mapPin.move(e.rx,e.ry,e.dt);if(j(e.edge,2)){let o=D[this.zone];this.markers.setPin(o.x+(s-.5)*288,-1,o.z+(a-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else Ca(i,e.ry,e.dt);let t=document.activeElement;if(j(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}hi(i,e)}map(){let e=this.box.querySelector("canvas"),i=D[this.zone],t=this.zone,s=this.hud.atlas;this.mapPin=ir(e),e.onclick=a=>{let o=e.getBoundingClientRect();this.markers.setPin(i.x+((a.clientX-o.x)/o.width-.5)*288,-1,i.z+((a.clientY-o.y)/o.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",s.city.load(t).then(()=>{e.isConnected&&(s.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,i){this.event=e,this.result=i,this.show("Call")}next(){let e=xe[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,i){let t=this.player.settings;if(e==="chapter"&&(this.chapter=i,this.show("Jobs")),e==="events"&&(this.zone=i,this.show("Jobs")),e==="slot"){this.slot=i;let s=Fe[i][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(s)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(s)?2:["boots","wheels"].includes(s)?3:0,this.angle=["graphic","bag"].includes(s)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(i),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=i!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][i],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:i}),this.host.set())}async act(e,i){if(this.busy)return;let t=this.hud,s=this.markers,a=this.player,o=a.data,n=this.run,l=t.radio,[d,h]=e.split("-"),m=+h,g=u=>this.box.querySelector(u);if(d==="tab"){this.show(h);return}if(d==="remap"){this.back=this.tab==="Help"?"Help":"Settings",this.show("Controls");return}if(this.tab==="Controls"){if(d==="bound"){this.show(this.back);return}this.capture.action(d,h)}if(d==="job"){let u=Xi.find(p=>p.id===e.slice(4));u&&(u.index<0||u.index<=a.stage)&&this.call(u);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(d)){let u=o.courses[m],p=g("output"),v=g("textarea");if(d==="record"){s.tracing=!0,s.draft=[],s.practice=void 0,n.event=void 0,s.add(n.k.rider),this.close();return}if(d==="run"){this.call(Ji(u));return}if(d==="code"){v.value=rr("line",u),v.select(),p.textContent="Share this code to send your route.";return}if(d==="copy"){if(!v.value){p.textContent="Choose Share on a saved line first.";return}v.select();try{await navigator.clipboard.writeText(v.value),p.textContent="Route code copied."}catch{p.textContent="Use Copy on the selected code."}return}if(d==="remove"&&s.draft.length>1&&s.draft.pop(),d==="cancel"&&(s.tracing=!1,s.draft=[]),d==="delete"){if(this.confirmation!==e){this.confirmation=e,i.textContent="Confirm removal";return}o.courses.splice(m,1),this.confirmation=""}if(d==="import"||d==="store"){if(o.courses.length>=16){p.textContent="Your book is full. Save a code, then remove one line.";return}let f;if(d==="import")try{f=ar("line",v.value)}catch{}else{if(s.draft.length<2){p.textContent="Drop one checkpoint after your starting point.";return}let b=w=>g(w).value;f={name:b("#route-name").trim(),points:s.draft,seconds:+b("#limit"),target:+b("#points"),kind:[0,1,2,5][+b("[data-select=kind]")]}}if(!er(f)){p.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let y={name:f.name,points:f.points,seconds:f.seconds,target:f.target,kind:f.kind};o.courses.push(y),d==="store"&&(s.tracing=!1,s.draft=[])}a.save(),this.show("Routes",!0);return}switch(d){case"resume":this.close();break;case"reset":case"restart":this.host.restart();break;case"mark":this.close(),s.remember();break;case"unmark":s.practice=void 0,this.show("Ride",!0);break;case"quit":n.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"endless":{let u=n.k.rider,p=this.playerZone,v=u[c.y]<-1.5?jr(p):jr(p,[u[c.x],u[c.y],u[c.z]],u[c.yaw]);this.call(v);break}case"local":this.category="side",this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,d==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=m,this.show("Map",!0);break;case"story":case"side":case"lessons":this.category=d,this.show("Jobs");break;case"advance":{let u=this.event&&Qi(this.event);u?this.call(u):(this.category="lessons",this.show("Jobs"));break}case"pin":s.pin=li[this.zone][m],this.close(),t.notice("Remix wall pinned  /  "+D[this.zone].name);break;case"focus":{this.zoom=m,this.elevation=m===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((u,p)=>u.setAttribute("aria-pressed",String(m===p)));break}case"left":case"right":this.angle+=d==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{d==="skater"&&(o.skater=m,this.angle=2.85);let u=o.outfits[a.active]??={};if(d==="factory"&&(o.outfits[a.active]={}),d==="patch"){if(!o.designs.length){this.show("Studio");return}u.graphic=15,this.angle=.21,this.zoom=2}if(d==="wear"){let p=Fe[this.slot][0];if(yt(p,m)>a.rep)return;u[p]===m?delete u[p]:u[p]=m,(p==="graphic"||p==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!n.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(d==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,g("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let u=document.createElement("a");u.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),u.download="prism-bay-save.json",u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),2e3);break}case"restore":{let u=g("#save-file"),p=g("#setting-note"),v=g("#save-check");this.incoming=void 0,v.hidden=!0,u.value="",u.onchange=async()=>{let f=u.files?.[0];if(f)try{if(f.size>6*1024*1024)throw Error();let y=lr(await f.text(),!0);if(!u.isConnected||f!==u.files?.[0])return;this.incoming=y;let b=xe.filter(w=>y.records[w.id]).length;g("#save-info").textContent=b+" story calls, "+y.chips.length+" chips and "+Object.keys(y.murals).length+" murals. Export the current save first if you want to keep it.",p.textContent="",v.hidden=!1,et(v.querySelector("button"))}catch{p.textContent="That file is incomplete or incompatible. Your current save is unchanged."}},u.click();break}case"restoreCancel":{this.incoming=void 0,g("#save-check").hidden=!0,et(g("[data-act=restore]"));break}case"restoreApply":{if(!this.incoming)break;try{a.restore(this.incoming)}catch{g("#setting-note").textContent="Could not store this save. Check the space available on this device.";break}this.busy=!0,location.hash&&history.replaceState(null,"",location.pathname+location.search),location.reload();break}case"defaults":o.layout=mt(),o.settings={...cr},this.host.set(),this.show("Settings",!0);break;case"reload":a.save(),location.reload();break}}command(e){if(this.busy)return;let i=this.hud,t=this.run,s=i.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){i.profile=!i.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.tab==="Controls"?this.show(this.back):this.close();return}if(e.startsWith("Arrow")){Nr(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&i.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.tracing?this.markers.add(t.k.rider):this.markers.remember();break;case"KeyO":this.host.photo();break;case"KeyB":i.hide=!i.hide,i.el.hidden=i.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.restart();break;case"KeyN":s.toggle(),i.settings(),i.notice(s.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":s.next(e==="BracketLeft"?-1:1);break}}};var zn=[c.x,c.y,c.z,c.yaw,c.travel,c.speed,c.lean,c.effort,c.stride,c.ground,c.base,c.coyote,c.grade_x,c.grade_z,c.launch,c.wheel_angle,c.wheel_speed],An=[c.rail_x,c.rail_y,c.rail_z,c.rail_tx,c.rail_ty,c.rail_tz,c.rail_t,c.rail_length];function ls(r,e){if(e<0||r[c.y]<-1.35||r[c.bail]>0||r[c.pivot]>0||![0,2,4,5].includes(r[c.mode]))return;let i=new Float32Array(ve);for(let t of zn)i[t]=r[t];if(r[c.mode]===2){i[c.mode]=2;for(let t of An)i[t]=r[t]}return{zone:e,approach:i}}var Mr=class{constructor(e,i,t){this.city=e;this.run=i;this.sparks=t;for(let s of i.player.data.chips)this.collected.add(s)}city;run;sparks;near=-1;venue=0;pin;practice;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,i,t,s=5,a=0){this.pin=[e,i,t,s,a]}remember(){if(this.tracing||this.run.event){this.notify("Set a practice mark in free roam");return}let e=this.run.k.rider,i=Rt(e[c.x],e[c.z]),t=this.city.zones.has(i)?ls(e,i):void 0;if(!t){this.notify("Set a mark on the ground or on a rail");return}this.practice=t,this.notify("Practice mark   /   "+Math.round(e[c.speed]*3.6)+" km/h")}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let i=this.draft[this.draft.length-1];if(i&&Math.hypot(i[0]-e[c.x],i[2]-e[c.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[c.x],e[c.y],e[c.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,i,t){let s=this.run,a=s.player,o=!this.collected.has(i);if(s.k.e.ac_reward(s.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),s.event?.goal===11&&s.chip(i),!o)return;this.collected.add(i),a.data.chips.push(i);let n=a.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+a.secrets+" of 21"):(n<=1||n%5===0)&&this.notify("Vinyl chips  /  "+n+" of 126   +1 rep"),a.save()}sample(e,i,t,s,a){this.near=-1,this.venue=0;let o=i[c.x],n=i[c.y],l=i[c.z],d=this.run,h=d.player,m=d.event?.goal===11,g=D[a],u=Math.hypot(o-g.x-5,l-g.z-94);if(h.lights[a]&&(this.venue=Math.max(0,1-u/32)),this.pin&&!d.event){let[p,v,f,y,b]=this.pin;if(Math.hypot(o-p,l-f)<=y&&(v===-1||Math.abs(n-v)<3.5))this.notify(b?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let w=v===-1?0:v;e.part(7,p,w+.15,f,4.5,.3,4.5,16771840,12),e.part(21,p,w+2.1+Math.sin(t*3)*.17,f,1.22,1.22,.24,16771840,12,t)}}for(let p of this.city.active){let v=p.x-o,f=p.z-l,y=p.y-n;if(Math.abs(v)>99||Math.abs(f)>99)continue;let b=v*v+f*f;if(p.type===10){let C=p.zone*3+p.id;b<40&&Math.abs(y)<3.48&&(this.near=C);let k=h.data.murals[C],z=t*2.2+C;k&&((k.media===5||k.media===3)&&(e.part(21,p.x,p.y+2.72+.27*Math.sin(z),p.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(z)),e.part(7,p.x,p.y+1.8,p.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(z)*.29)),b<35&&s>0&&i[c.speed]>7&&i[c.risk_cd]===0&&(d.k.e.ac_reward(d.k.p,55,115),i[c.risk_cd]=2.5));continue}let w=p.zone*18+p.id;if(m?d.newChips.has(w):this.collected.has(w))continue;if(b<3.44&&Math.abs(y-.95)<1.98&&s>0){this.collect(p,w,i);continue}let S=p.y+Math.sin(t*2.6+p.id)*.115,x=Math.atan2(o-p.x,l-p.z)+Math.sin(t*2.5+p.id*.77)*.92,T=p.type===12?16729783:16771606;e.part(6,p.x,S,p.z,.81,.081,.81,1053481,0,x,Math.PI/2),e.part(7,p.x,S,p.z,.81,.82,.81,T,12,x,Math.PI/2);let B=p.z+.056*Math.cos(x),H=p.x+.056*Math.sin(x);e.part(21,H,S,B,.403,.403,.045,T,12,x,0,t*1.2),b<180&&e.part(7,p.x,p.y-.85,p.z,.84,.43,.84,T,5)}if(this.practice){let p=this.practice.approach,v=p[c.x],f=p[c.y]+.065,y=p[c.z],b=p[c.travel];if(Math.hypot(o-v,l-y)<90){e.part(7,v,f,y,2.4,.39,2.4,5832656,12);for(let w of[-1,1])e.part(0,v+Math.cos(b)*w*.28,f+.015,y+Math.sin(b)*w*.28,.86,.062,.185,5832656,12,-b-w*.62)}}if(this.tracing)for(let[p,v,f]of this.draft)e.part(7,p,v+.15,f,4.2,.46,4.2,1834990,12)}};function Yr(r,e,i,t,s,a){let o=r.rider,n,l=o.slice();o.set(ve),o[c.yaw]=s.angle,o[c.age]=a;let d=r.figure();e.add(d),r.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let h=s.zoom,m=s.elevation,g=Math.max([3.42,.984,1.91,1.35][h],[1.72,.99,1.73,1.36][h]*t/i),u=0,p=[1.105,1.834,1.33,.384][h],v=0;if(h===1){for(let f=0;f<d.length;f+=20)if(d[f+15]===18){u=d[f+3],p=d[f+7]+.041,v=d[f+11];break}}return n=r.frame(u,p+Math.sin(m)*g,v+Math.cos(m)*g,0,m,i/t,.741,4),n[40]=n[41]=n[42]=0,n}async function Rn(r,e){let[i,t,s]=await Promise.all([At.load(),Ei(),Di()]);if(e.aborted)return;let a;try{a=await Ci(r,t,s)}catch{}let o=a||Fi(r,t,s);if(e.aborted){o.dispose();return}let n=new Et,l=new Dt;l.data=dr();let d=Si(o,s),h=matchMedia("(prefers-reduced-motion: reduce)"),m=-1e3,g=0,u=!1,p=-1,v={angle:2.85,elevation:.045,zoom:0},f=!0;function y(S){if(e.aborted||!u||(g=requestAnimationFrame(y),!f&&(h.matches||S-m<(o.software?80:31)))||p<0)return;f=!1,m=S;let x=r.clientWidth,T=r.clientHeight;if(!x||!T)return;let B=Math.min(o.software?1:2,(o.software?576:1160)/Math.max(x,T)),H=Math.round(x*B),C=Math.round(T*B);(r.width!==H||r.height!==C)&&(r.width=H,r.height=C),n.clear();let k=h.matches?0:S*.001,z=Yr(i,n,H,C,v,k);z[35]=k,z[44]=H,z[45]=C,z[46]=o.software?512:1536,z[47]=1,Li(z,l.settings,o.software?1:3,!0),o.draw(z,n)}let b=new IntersectionObserver(S=>{u=S.at(-1).isIntersecting,cancelAnimationFrame(g),u&&(f=!0,g=requestAnimationFrame(y))}),w=new ResizeObserver(()=>{f=!0});return b.observe(r),w.observe(r),e.addEventListener("abort",()=>{cancelAnimationFrame(g),b.disconnect(),w.disconnect(),o.dispose()},{once:!0}),(S,x)=>{e.aborted||!ge[S]||(S!==p&&(p=S,l.data.skater=S,l.apply(i.rider,i.outfit),d(i.outfit)),Object.assign(v,x),f=!0)}}var yi=1/120;async function Gd(r){let e=r.querySelector("#stage"),i=r.querySelector("#ui"),t=r.querySelector("#loader"),s=(M,E)=>{t.hidden=!1,t.querySelector("output").textContent=E,t.querySelector("progress").value=M};s(8,"Threading the wheel frames\u2026");let a=new Dt,o=new zi,n=a.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(n.skater=Number(l[1]));let d=location.hash==="#breakwater",h=d?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??n.latestZone),m=12,g=async(M,E)=>{let Z=await M;return s(m+=15,E),Z},[u,p,,v]=await Promise.all([g(At.load(),"Checking the bearings\u2026"),g(Ei(),"Fitting the skates\u2026"),g(o.load(h),"Opening "+D[h].name+"\u2026"),g(Di(),"Hanging the signs\u2026")]),f=new Ai(u),y=new Ri,b=new gr(u,a),w=new vr(a,h),S=new br(o,b),x=new Mr(o,b,y),T=new Et,B=new Zi,H=new AbortController,C=new Bi,k=new Jt,z=new Jt,A=new qi(e,H.signal),$=new xr(i,A,w,x,S),Y=(M,E)=>{v[M].getContext("2d").resetTransform(),fi(v[M],E)};for(let[M,E]of Object.entries(n.murals))Y(+M+48,E);n.designs.length&&Y(47,n.designs.at(-1)),s(81,"Preparing lights and outlines\u2026");let le;if(a.settings.renderer!=="webgl")try{le=await Ci(e,p,v,a.settings.renderer==="webgpu")}catch(M){console.warn("WebGPU setup failed. Retrying with WebGL 2.",M)}!le&&a.settings.renderer==="webgpu"&&$.notice("WebGPU unavailable \u2022 using WebGL 2",5);let ee=le||Fi(e,p,v),Se=Si(ee,v),pe=ee.software,_=0,L=h,F=0,q=0,G=performance.now(),V=0,ae=0,N=0,se=0,ie=0,ne=!1,be=0,Ee=0,ue=0,Pe=a.lights,je=[...oi(h),0],Ce=0,tt=()=>{let M=u.rider;n.total+=Math.max(0,M[c.bank]-Ee),Ee=M[c.bank],n.best=Math.max(n.best,M[c.best]),n.far+=Math.max(0,M[c.distance]-ue),ue=M[c.distance]},Ht=()=>{let M=a.settings;a.apply(u.rider,u.outfit),Se(u.outfit),A.layout.data!==n.layout&&(A.layout=new Pt(n.layout)),A.invert=M.invert,A.sensitivity=M.sensitivity,A.reader.dead=X(M.deadzone*.01,.04,.38),A.turnRate=X(M.steering,.4,1.6),A.vibration=M.vibration&&!M.reduced,A.autoPush=M.autoPush,B.fov=M.fov,B.reduced=M.reduced,$.settings(),w.settings(),a.save()},De=(M,E=0)=>{let Z=u.rider;Z[c.x]=M[0],Z[c.y]=M[1],Z[c.z]=M[2],Z[c.yaw]=Z[c.travel]=E,je=[M[0],M[1],M[2],E],C.ready=!1,B.first=!0,A.tilt=A.orbit=0,y.particles=[]},wt=(M,E,Z=!1,te=!1,me=!1,ce)=>{if(tt(),L=M,$.onZone(M,!0),Ee=ue=0,u.rider.set(ce?.approach??ve),b.event=void 0,x.practice=ce,E&&(b.start(E,Z),x.tracing=!1,x.draft=[],x.pin=void 0),ce){let Be=ce.approach;De([Be[c.x],Be[c.y],Be[c.z]],Be[c.yaw]),u.rider[c.travel]=Be[c.travel]}else me?De([-296.5,0,101.8],-2.74):De(E?.start??oi(M),E?.yaw);a.apply(u.rider,u.outfit),Se(u.outfit),a.visit(M),w.follow(M,!!E),o.key=1/0,Ce=0,x.near=-1,te||$.notice(ce?"Back on your line":E?E.title:D[M].name,ce?.9:2)},xi=async(M,E,Z=!1,te=!1)=>{J.busy=!0,A.clear(),o.zones.has(M)||s(57,"Catching the tram to "+D[M].name+"\u2026");try{if(await o.load(M),ne)return;wt(M,E,Z,!1,te),J.busy=!1,J.close(),G=performance.now(),V=0}catch{J.busy=!1,J.close(),$.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},ki=()=>{let M=b.event,E=M?void 0:x.practice;wt(M?.zone??E?.zone??L,M,b.replay,!1,!1,E),J.open?J.close():A.discardEdges(),G=performance.now(),V=0},Ut=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await r.requestFullscreen({navigationUI:"hide"})}catch{$.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},wi=(M,E)=>{if(n.designs=n.designs.filter(ce=>ce.name!==M.name).slice(-11),n.designs.push(M),Y(47,M),ee.update(47,v[47]),E<0){$.notice("Saved to sketchbook   /   Equip in Crew"),a.save();return}let Z=!n.murals[E];n.murals[E]=M,Pe=a.lights,Y(48+E,M),ee.update(48+E,v[48+E]),Z&&u.e.ac_reward(u.p,55,325);let te=u.rider;y.burst(te[c.x],te[c.y]+1.32,te[c.z],1769419,41,2.2),w.sparkle();let me=Pe[L]===7;$.notice(me?"Circuit live  /  The neighborhood is back":Z?"Light rail and lift active  /  +3 rep":"Remix updated",4),me&&!b.event&&w.follow(L,!1,!0),a.save()},oe=new yr($,B,H.signal),J=new wr($,{go:xi,restart:ki,set:Ht,fullscreen:Ut,print:wi,photo:()=>oe.open(),renderer:()=>ee.name});wt(h,void 0,!1,!0,d),Ht(),a.error&&$.notice(a.error,8),A.isMenu=()=>J.open||J.busy||oe.active,A.command=M=>oe.active?oe.key(M):J.command(M),A.tracing=()=>x.tracing,A.unlock=()=>w.unlock(!A.gamepad),w.blocked=()=>$.notice("Tap the street or press a key to enable sound",6);let ke=document.createElement("div");ke.className="device-notice",ke.hidden=!0,ke.setAttribute("role","status"),i.append(ke);let qe=0,Gt=M=>{clearTimeout(qe),ke.textContent=M,ke.hidden=!1,qe=window.setTimeout(()=>{ke.hidden=!0},4200)};H.signal.addEventListener("abort",()=>{clearTimeout(qe),ke.remove()}),A.disconnected=()=>{!J.open&&!oe.active&&J.show("Ride"),Gt("Controller disconnected. Reconnect or use another input.")},A.deviceChange=M=>{M==="xbox"&&!ke.hidden&&Gt("Controller connected"),$.settings(),J.mode(M),oe.controls()},A.navigate=M=>oe.active?oe.navigate(M):J.navigate(M);let jt=()=>{!oe.active&&!J.open&&!J.busy&&u.rider[c.distance]>1&&J.show("Ride"),a.save(),A.clear()},Le={signal:H.signal};window.addEventListener("online",()=>o.reconnect(),Le),window.addEventListener("pagehide",()=>a.save(),Le),window.addEventListener("resize",()=>J.canvas(),Le),e.addEventListener("graphics-lost",()=>{a.settings.renderer="webgl",a.save(),location.reload()},Le),e.addEventListener("webglcontextlost",M=>{M.preventDefault(),jt(),s(80,"Restoring graphics\u2026")},Le),e.addEventListener("webglcontextrestored",()=>location.reload(),Le),document.addEventListener("visibilitychange",()=>{document.hidden?(jt(),w.ctx?.suspend().catch(()=>{})):(w.ctx?.resume().catch(()=>{}),G=performance.now())},Le);let it=pe?1:3,lt=0,Ze=0,ct=pe,Mt=G,R=0,O=M=>{if(ne)return;ae=requestAnimationFrame(O);let E=a.settings;A.poll(X((M-Mt)/1e3,0,.096)),Mt=M;let Z=[0,30,60,120][E.cap],te=!0,me=Math.max(0,Math.min(.125,(M-G)/1e3));if(oe.active){if(V=0,G=M,R=0,k.reset(),!oe.dirty||document.hidden)return}else if(J.open||J.busy||document.hidden){if(V=0,G=M,R=0,k.reset(),!J.isCrew||document.hidden||!z.due(M,Z===30?30:60))return;J.canvas()}else if(te=k.due(M,Z),R+=me,se+=Math.max(0,M-G),te&&N++,G=M,se>950&&(ie=Math.round(N*1e3/se),N=se=0,!E.quality)){let Ke=Z||60;lt=ie<Math.min(42,Ke*.78)?lt+1:0,Ze=ie>=Math.min(57,Ke*.96)?Ze+1:0,lt>=2&&it>1&&(it--,lt=0),Ze>=10&&it<3&&(it++,Ze=0),it===1&&lt>=2&&ie<24&&(ct=!0),Ze>=6&&!pe&&(ct=!1)}let ce=oe.active?Math.max(E.quality,pe?2:3):E.quality||it,Be=ct&&ce===1&&!E.quality&&!J.isCrew&&!oe.active,Xr=[0,Be?256:512,1024,2048,3072][ce],Sr=e.clientWidth||1,Lr=e.clientHeight||1,Jr=J.isCrew&&!pe?Math.min(2.3,1680/Math.max(Sr,Lr)):Math.min([1,1,1,1.5,2][ce],devicePixelRatio,[0,Be?640:1040,1480,2272,3240][ce]/Math.max(Sr,Lr)),St=Math.max(1,Math.round(Sr*Jr)),dt=Math.max(1,Math.round(Lr*Jr));(e.width!==St||e.height!==dt)&&(e.width=St,e.height=dt),T.clear();let de,I=u.rider;if(oe.active){let Ke=Be?108:[0,141,192,247,315][ce];f.sample(o,T,_,Pe,Ke),oe.subject&&T.add(u.figure()),de=oe.view(u,St/dt,F,q),f.backdrop.draw(T,de,550),o.draw(T,de,Ke),oe.subject&&y.update(0,T,u.rider,u.outfit[K.trail],E.reduced)}else if(J.isCrew)de=Yr(u,T,St,dt,J,E.reduced?0:M*.001);else{let Ke=b.event?.steps?1-.25*E.lessonSpeed:1,Nt=o.stream(I[c.x],I[c.z],I[c.speed],I[c.travel]),Ot=Rt(I[c.x],I[c.z]);if(Ot>=0&&!o.zones.has(Ot)){V=0,A.discardEdges();let ht=D[Ot].name,Lt=$.touch?"Minimap":A.gamepad?"View":A.layout.key("map");$.notice(o.retrying(Ot)?"Reconnecting to "+ht+"   /   "+Lt+" for travel":"Opening "+ht+"\u2026",.75)}else _+=me*Ke,n.minutes+=me/60,V+=me*Ke;Nt!==L&&o.zones.has(Nt)&&Ot>=0&&(L=Nt,a.visit(L),$.onZone(L),w.follow(L,!!b.event),n.seen.includes("district-"+Nt)||(n.seen.push("district-"+Nt),u.e.ac_reward(u.p,56,242)));let ea=Be?108:[0,141,192,247,315][ce];f.sample(o,T,_,Pe,ea),I.length||(I=u.rider);let cs=A.gas>0||A.pressed!==0||A.held!==0,Tr=Math.floor(V/yi),ds=Tr?A.look/Tr:0;Tr&&(A.look=0);let hs=I[c.land_count],us=I[c.serial],fs=I[c.fail_count],ps=I[c.rail_count];for(;V>=yi;){let ht=Rt(I[c.x],I[c.z]);if(ht>=0&&!o.zones.has(ht)){V=0;break}I[c.grip]=1-q*.15,C.capture(I);let Lt=A.pending;if(u.step(Lt?.gas??A.gas,Lt?.turn??A.turn,A.held|A.pressed,A.pressed,ds),b.event&&b.tick(Pe[b.event.zone],cs,I),A.consume(),V-=yi,b.event&&b.state[P.outcome])break}Ce+=me,I[c.mode]===0&&I[c.y]>=-.4&&Rt(I[c.x],I[c.z])>=0&&Ce>1.8&&(je=[I[c.x],I[c.y]+.1,I[c.z],I[c.yaw]],Ce=0),I[c.y]<-5&&I[c.vy]<0&&(De(je,je[3]),I[c.vy]=I[c.mode]=I[c.speed]=I[c.trick_left]=I[c.flip]=I[c.spin]=I[c.airtime]=I[c.combo]=I[c.chain]=0,I[c.blend]=I[c.recoil_x]=I[c.recoil_y]=I[c.recoil_z]=I[c.chain_wait]=I[c.buffer]=I[c.grade_x]=I[c.grade_z]=0,I[c.pivot]=I[c.pivot_wait]=0,I[c.multiplier]=1,I[c.fail_count]++,$.notice("Back on dry land"));let ms=E.weather?+(E.weather===2):X(.25-.85*Math.cos(_*.012)+(L===1?.93:0),0,1),gs=E.weather?+(E.weather===3):X((Math.sin(_*.033-1)-.69)*3.42,0,1);F+=(ms-F)*Math.min(1,me*1.45),q+=(gs-q)*Math.min(1,me*.85),I[c.fail_count]!==fs?A.rumble(.61,149):I[c.rail_count]!==ps?A.rumble(.47,72):I[c.land_count]!==hs?A.rumble(.34,54):I[c.serial]!==us&&A.rumble(.21,42);let Wt=C.present(I,V/yi);de=B.update(u,A,me,St/dt,Wt),de[40]=F,de[41]=q,de[42]=E.reduced?0:Wt[c.thrust]+Math.max(0,I[c.speed]-18)*.036,de[43]=E.reduced?0:w.peak,te&&(f.backdrop.draw(T,de,550),o.draw(T,de,ea),T.add(u.figure(Wt))),I.length||(I=u.rider,de=u.camera),x.sample(T,I,_,me,L),te&&b.draw(T,Wt,_,V-yi),I[c.y]<-1&&L===2&&I[c.y]>-1.35&&I[c.speed]>4&&!E.reduced&&y.burst(I[c.x],-.96,I[c.z],9958399,3,.56),te&&y.update(R*Ke,T,Wt,u.outfit[K.trail],E.reduced),w.update(I,me,b.event?b.state[P.reached]:0,x.venue),te&&ce===1&&(de[45]=dt,de[46]=Xr,T.cull(de,p,Be?2.5:1.15)),te&&($.draw(I,de,R,ie,ee.name,T.groups.reduce((ht,Lt)=>ht+Lt.n,0)),R=0);let zr=b.finish();tt(),zr&&(w.follow(L,!1),J.call(zr.event,zr)),_-be>11&&(a.save(),be=_)}te&&(de[35]=_,de[44]=St,de[45]=dt,de[46]=Xr,de[47]=[0,.78,.94,1,1.25][ce],Li(de,oe.active?{...E,effects:oe.flags,exposure:oe.exposure}:E,ce,J.isCrew),ee.draw(de,T),oe.active&&oe.rendered())},W=()=>{ne=!0,cancelAnimationFrame(ae),a.save(),H.abort(),w.close(),ee.dispose(),i.replaceChildren()};try{O(performance.now())}catch(M){throw W(),M}return t.hidden=!0,e.focus({preventScroll:!0}),W}export{Rn as showroom,Gd as start};
