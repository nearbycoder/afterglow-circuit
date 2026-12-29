var d={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86,effort:87,chain_wait:88,chain_action:89,chain_gas:90,chain_turn:91,blend:92,blend_rate:93,from_mode:94,from_yaw:95,from_turn:96,from_flip:97,from_vy:98,from_squash:99,from_trick:100,from_left:101,from_duration:102,from_nx:103,from_nz:104,from_stride:105,recoil_x:106,recoil_y:107,recoil_z:108,thrust:109,grade_x:110,grade_z:111,prev_grade_x:112,prev_grade_z:113,wheel_angle:114,wheel_speed:115,pivot:116,pivot_side:117,pivot_yaw:118,pivot_wait:119,pivot_cd:120,braking:121,brake_loss:122,pivot_release:123},ke=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Y={skin:0,hair:1,style:2,jacket:3,pants:4,boots:5,wheels:6,stripe:7,graphic:8,gear:9,phones:10,bag:11,trail:12,gloves:13,build:14,shirt:15,hat:16,eyes:17,person:18,cut:19,hem:20,expression:21,pins:22},et=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766,0,0,0,0,0],H={kind:0,limit:1,target:2,goal:3,elapsed:4,reached:5,value:6,points:7,outcome:8,chips:9,launch:10,alert:11,drone_x:12,drone_z:13,pressure:14,catches:15,bonus:16,rhythm:17,damage:18,last_jump:19,last_touch:20,last_serial:21,tricks:22,in_air:23,finish:24,streak:25,best_chain:26},ga=[0,90,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Oa=[[9588022,3612986,6,16724090,1580602,16775388,16724090,1445154,0,0,16775388,0,16750592,1315883,0,16775887,1,1398382,0,1,1,0,0],[5712932,9840078,10,1108928,2111324,1774643,5061052,3414848,1,0,0,0,16750592,1315883,1,16775887,0,4923691,1,2,4,5,0],[16761476,16766550,0,15260411,4470894,16775388,1108928,1445154,2,0,0,0,16750592,1315883,2,16775887,0,4923691,2,3,2,0,0],[8733748,2365233,3,16764558,6243222,1774643,16449396,3414848,3,0,0,0,16750592,1315883,0,16775887,1,1398382,3,4,0,0,0],[13662536,1709365,2,16768790,3558563,16775388,15260411,1445154,4,0,0,0,16750592,1315883,1,16775887,0,4923691,4,5,3,0,0],[11755581,12008035,4,4569592,2431284,1774643,3683669,3414848,5,0,16775388,0,16750592,1315883,2,16775887,0,4923691,5,6,1,5,0],[15842193,5549535,1,5061052,1580602,16775388,16764558,1445154,6,0,0,0,16750592,1315883,0,16775887,0,1398382,6,7,4,0,0],[9520941,15222823,11,16449396,2111324,1774643,16734249,3414848,7,0,0,0,16750592,1315883,1,16775887,0,4923691,7,1,2,0,0],[16767649,3416378,8,3683669,4470894,16775388,16768790,1445154,0,0,0,0,16750592,1315883,2,16775887,0,4923691,8,2,0,0,0],[6896427,3612986,7,16734249,6243222,1774643,5360505,3414848,1,0,0,0,16750592,1315883,0,16775887,0,1398382,9,3,3,5,0],[9259315,9840078,3,5360505,3558563,16775388,4569592,1445154,2,0,16775388,0,16750592,1315883,1,16775887,0,4923691,10,4,1,0,0],[11362877,16766550,9,16724090,2431284,1774643,16724090,3414848,3,0,0,0,16750592,1315883,2,16775887,0,4923691,11,5,4,0,0]];var Me="#19101d",xt="#120c17",Ft="#fff8e9",ts="#e46726",Wa=a=>"#"+a.toString(16).padStart(6,"0"),hi=112;function Bt(){let a=document.createElement("canvas");return a.width=a.height=256,a}function qa(a,e,i){let t=e[Y.person],s=e[Y.expression],r=Wa(e[Y.skin]),n=Wa(e[Y.eyes]),o=[1,3,6,8,10].includes(t),l=t===3||t===10,c=t===2||t===5||t===11,f=c?1.12:t===0?1.04:o?.84:t===4?.89:1.01,p=s===3||s===4,g=[0,2,5].includes(s),u=s===5,m=(t===2||t===5||t===9)&&g,y=t===11||t===5||t===9,h=a.getContext("2d",{willReadFrequently:!0});h.resetTransform(),h.globalAlpha=1,h.fillStyle=r,h.fillRect(0,0,256,256);let b=(w,S=xt,I=1)=>{h.fillStyle=S,h.globalAlpha=I,h.fill(new Path2D(w)),h.globalAlpha=1};function v(w,S=Me,I=1,B=1){h.lineCap="round",h.strokeStyle=S,h.lineWidth=I,h.globalAlpha=B,h.stroke(new Path2D(w)),h.globalAlpha=1}function x(w,S,I,B=xt,P=1){h.fillStyle=B,h.globalAlpha=P,h.beginPath(),h.arc(w,S,I,0,Math.PI*2),h.fill(),h.globalAlpha=1}let L=h.createLinearGradient(0,0,0,240);L.addColorStop(0,"#7c1b2cb0"),L.addColorStop(.28,"#7c1b2c00"),L.addColorStop(.57,"#ff512316"),L.addColorStop(.94,"#76102c20"),h.fillStyle=L,h.fillRect(0,0,256,256);for(let w of[-1,1]){h.save(),h.translate(128,100),h.scale(w,1),b("M19 -12L36 -27L76 -38L101 -27L77 -19L59 -9L26 3Z","#722034",.25),b("M80 25L96 16L102 30L69 51L48 56Z","#d22431",.13),b("M98 -39Q108 9 93 36L57 80L85 69L113 36L108 -13Z","#70242b",.22);let S=h.createRadialGradient(58,30,0,58,30,36);if(S.addColorStop(0,"#ff442332"),S.addColorStop(1,"#ff591300"),h.fillStyle=S,h.fillRect(20,10,80,54),!o&&t!==7)for(let A=0;A<7;A++){let $=51+A*5,X=23-1.34*A;v(`M${$} ${X+7}l6 -8`,Me,A===0||A===6?.68:1.14,.52)}if(y)for(let A=0;A<19;A++){let $=4+(A*43+(w<0?14:32))%79,X=22+Math.sin($*.237+A*3.2)*6+A%3*4;x($,X,A%4===0?1.54:1,"#552017",A%2?.7:.51)}else(t===0&&w>0||t===4&&w<0)&&x(t===0?58:73,19,1.84,"#511610");let I=i===2&&w<0,B=i===1||I||i===3&&t===5,P=c?-.037:t===1?.047:t===11?-.035:t===7?-.098:-.148;if(h.save(),h.translate(t===3?49:50,c?1:-1),h.rotate(P+(w<0&&u?-.045:0)),h.scale(t===1?1.08:t===2?1.035:.996,f),B)b("M-29 4Q-8 -16 21 -8L37 -15L29 -4L37 -5L27 0Q6 -9 -29 4Z"),v("M-22 7Q-2 0 13 3M-16 -6Q-5 -16 12 -13M23 2L32 6",Me,1.5),o||b("M16 -7L24 -19L24 -8L39 -22L28 -4Z");else{let A="M-29 6Q-12 -10 10 -10Q23 -10 30 -9Q21 7 2 10Q-19 11 -29 6Z";b(A,Ft),h.save(),h.clip(new Path2D(A));let $=-3-w*(t===1?4:t===11?3:t===7?-2:1.4),X=c?13.1:o?11.7:12.3;x($,-.06,X,Me),x($,.5,X-2,n),b(`M${$-9} 2q9 10 18 0q-7 16 -18 0Z`,ts,.49),x($,-1,6.5,xt),b("M-33 -14L34 -19L28 0Q0 -8 -31 6Z","#281934",.44),x($-4*w,-4,3.15,"#fff"),x($+5*w,3.2,1.42,"#fff"),x($-3,7,1.56,"#ffc275",.9),h.restore(),b("M-29 7Q-8 -20 31 -12L39 -18L32 -8Q25 3 18 5L24 -7Q-6 -12 -29 7Z"),b("M-28 5L-31 11L-24 7L-16 6Z"),b("M-7 10Q16 11 26 -2Q18 13 -7 10Z"),v("M-27 7L-21 9 M6 13Q16 11 20 8",Me,1.18),!o&&t!==4&&(b("M-24 3Q-4 -18 30 -14L45 -24L33 -8L40 -10L28 -4L24 -8Q-8 -10 -24 3Z"),b("M21 -12Q27 -16 29 -24L29 -13L39 -25L34 -11Z"),b("M14 8L25 7L17 5L27 4L21 2Z")),v("M-17 -5Q0 -21 21 -19M-23 -4L-14 -12",Me,1.2,.87)}h.restore();let k=t===1?-.03:p?.182:t===0?.195:g&&!c?.13:0,z=w>0&&(u||t===1)||w<0&&t===9?7:0;h.save(),h.translate(14,(t===0?-10:-16)-z+4*k+(B?-3:0)),h.rotate(-k),h.scale(1,o?1.32:1),b(c&&g?"M0 -8Q15 -25 37 -23L67 -11Q46 -17 35 -16Q19 -17 0 -3Z":"M-5 2Q2 -4 6 -10L11 -8Q44 -24 55 -21L77 -12Q58 -16 51 -14L13 1L8 0L-1 6L1 0Z",Me),o&&v("M4 -9L0 -7 M9 -15L-1 -1M19 -15L7 -4",Me,1.2),t===4&&w<0&&v("M39 -23L42 -7M45 -24L48 -7",r,3),h.restore(),h.restore()}if(h.save(),h.translate(128,100),b("M-4 -4L-12 39L-17 46L4 57L15 49L0 42Z","#852328",.31),b("M-7 17L-12 40L-17 46L-13 51L-14 46L-10 42Z"),b("M-15 46L-8 46L-3 51L-9 49Z M9 47L15 46L13 49L7 51Z"),b("M0 53L6 51L1 55L-5 52Z","#602021"),v("M2 39L5 43L1 43",Ft,1.78,.94),o&&v("M12 40L18 44L16 50M-12 5L-10 18",Me,1.42,.8),(t===10||t===1)&&b(t===10?"M-95 13L-67 61L-55 64L-31 88L0 97L32 86L55 63L67 61L95 10L83 93L45 135L14 151L-40 150L-87 89Z":"M-92 36L-64 78L-36 105L-11 111L18 110L42 99L76 60L95 30L82 123L44 142L-25 159L-86 120Z",Me),t===6||t===10||t===1)for(let w=0;w<102;w++){let S=w*47%168-84,I=(t===6?92:t===1?102:81)-Math.abs(S)*.58+22*Math.sin(92*w)*Math.sin(92*w)+w%4*4;(Math.abs(S)>40||I>96)&&v(`M${S} ${I}l${S>0?-2:2} ${4+w%4}`,t===6?xt:w%4?"#39233b":xt,w%3?.91:1.6,w%3?.7:.52)}(t===3||t===10)&&(b("M-47 72Q-39 59 -4 57L0 61L4 57Q36 57 48 74L26 68L7 65L0 66L-28 67Z",xt),t===10&&b("M-46 66L-34 71L-53 108L-60 88ZM42 66L52 99L39 97L32 67Z M-15 92L14 92L25 128L-27 126Z")),h.translate(0,76),h.rotate(t===1?.066:u?-.165:t===0?-.095:-.044),m?(b("M-50 -13Q-29 -7 -4 -10Q24 -11 46 -17Q56 -12 40 8Q17 38 -3 39Q-32 37 -50 -13Z","#8c2331"),b("M-46 -11Q2 -5 44 -15Q39 13 17 28Q-10 44 -30 20Z"),b("M-38 -8Q4 0 40 -10L33 0Q-6 10 -35 1Z",Ft),b("M-21 19Q2 6 23 21Q0 43 -21 19Z","#f45b62"),v("M-17 18Q-9 14 -3 16","#ffc9a1",2)):g||t===1&&!p?(h.scale(t===1?.82:u?.88:.94,u?.76:t===1?.44:.93),b("M-53 -12Q-7 0 43 -12L51 -18Q38 15 -4 22Q-33 20 -53 -12Z","#8c2529"),b("M-54 -13Q-4 -1 45 -14L53 -20L47 -8Q17 22 -5 19Q-29 17 -48 -8L-51 -5Z"),b("M-44 -9Q-6 2 42 -10L32 0Q-3 11 -34 1Z",Ft),b("M-33 2Q-6 13 29 1Q8 16 -5 15Q-19 14 -33 2Z",Ft),v("M-49 -14L-56 -8M49 -18L47 -22",Me,1.46),v("M-16 22Q-2 28 10 23","#391421",1.4,.87)):(b("M-37 0Q-24 -2 -10 -4L-1 -2L7 -5L37 -3Q21 3 8 8Q-18 9 -37 0Z",t===7?"#c62b33":"#88352f",o?.45:.83),b("M-42 0Q-27 -2 -6 -2L0 -1Q19 -5 40 -3L21 -1L0 2L-21 0Z"),v("M-11 10L5 11",Me,1.4,.86)),h.restore()}function Va(){return Oa.flatMap(a=>[0,1].map(e=>{let i=Bt();return qa(i,Uint32Array.from(a),e),i}))}function fi(a,e){let i="";return t=>{let s=[t[Y.person],t[Y.expression],t[Y.eyes],t[Y.skin]].join("/");if(i!==s){for(let r=0;r<4;r++){let n=e[hi+r];qa(n,t,r),a.update(hi+r,n)}i=s}}}var F=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}],me=[{name:"Juno Reyes",nick:"Juno",home:0,role:"All-rounder",line:"The front door costs money. The roof is free.",bio:"Bike-shop kid turned skate courier. Juno carries three spare bearings, a city key that opens nothing and the plan for one enormous block party.",colors:[12084542,16731402,16767239,4407400,16774875,16735507,1578023,16766471],fit:[0,0,0,0],stats:[1,1,1,1,1,1]},{name:"Bo Okafor",nick:"Bo",home:2,role:"Power stride",line:"A little bass fixes a lot of rattles.",bio:"Bo builds portable speakers in his aunt\u2019s boatyard. He learned to race by chasing the last boat across the harbor.",colors:[7354663,2102576,7398830,2630215,1118508,12844854,869181,16367660],fit:[1,0,0,3],stats:[1.15,.97,.98,1.04,1,1]},{name:"Emi Imai",nick:"Emi",home:1,role:"Trick technician",line:"I can land it. Recording it is the hard part.",bio:"An arcade repairer with a habit of hiding tiny games in broken ad screens. Emi invents a new grab every time the train is late.",colors:[16760986,12753663,16728989,3350608,16379135,2349567,2037300,13740284],fit:[2,1,0,0],stats:[.98,1.07,1,1,1.14,1]},{name:"Teo Vega",nick:"Teo",home:4,role:"Wall runner",line:"Flat is a state of mind.",bio:"A sign painter and part-time goalkeeper from the reservoir flats. Teo can tell you which walls dry first after a storm.",colors:[11494462,15594751,2564929,3550805,16739121,16576735,16731428,16743203],fit:[3,0,0,2],stats:[1,1.13,1.04,.99,1,1]},{name:"Nix Park",nick:"Nix",home:5,role:"Rail specialist",line:"Mind the gap. Actually, aim for it.",bio:"Nix knows every maintenance spur by its hum. Their tiny pirate station broadcasts the squeak of good bearings and local race times.",colors:[16298635,9229823,15857148,1527735,16777215,2942687,2105664,4577791],fit:[4,0,0,1],stats:[1,1,1,1.06,1,1.28]},{name:"Dani Bello",nick:"Dani",home:3,role:"Air control",line:"Please land somewhere other than the basil.",bio:"Dani co-founded a roof garden and accidentally built a halfpipe for compost deliveries. She has been improving both ever since.",colors:[7684920,3481654,12381987,2177104,16772543,16742420,1392689,16763190],fit:[5,0,0,1],stats:[.99,1.05,1.1,1,1,1]},{name:"Oz Malik",nick:"Oz",home:2,role:"Momentum",line:"The pier shakes like that on purpose.",bio:"A stagehand who patches old projector lenses with glass from the dock. Oz likes very long turns and very short soundchecks.",colors:[11099189,1578022,3430873,3157844,1119014,16505396,16742400,976383],fit:[6,2,1,2],stats:[1.02,.99,1,1.18,1,1.06]},{name:"Yara Noor",nick:"Yara",home:6,role:"Aerial acrobat",line:"We\u2019ve got room for one more kite.",bio:"Yara repairs rooftop solar panels and flies giant kites on her lunch break. She maps thermals with a roll of fluorescent ribbon.",colors:[13138258,3614822,16760342,3942229,16511483,15171327,3745376,14200575],fit:[7,0,0,0],stats:[1,1.04,1.12,.99,1,1]},{name:"Lux Ko",nick:"Lux",home:1,role:"Sprinter",line:"Last one there buys breakfast.",bio:"Lux runs the night shift at a breakfast stall, races for hot sauce and never once remembers to take off his apron.",colors:[16425837,12910354,2498614,2894667,15204234,3206842,9628209,11335187],fit:[8,0,0,3],stats:[1.17,1,1,.99,1,.98]},{name:"Val Costa",nick:"Val",home:0,role:"Street artist",line:"I brought enough paint for the whole bridge.",bio:"Val prints posters on a laundry-room press and rescues the misprints for murals. The yellow star on Juno\u2019s jacket is hers.",colors:[10441274,14882630,2378211,2366529,16775926,16727395,16313310,16763953],fit:[9,0,1,1],stats:[1,1.07,1,1,1.13,1]},{name:"Rafi Sen",nick:"Rafi",home:5,role:"Balance",line:"I like a rail with a little conversation.",bio:"A patient sound recordist after the last train home. Rafi makes percussion loops from ticket punches and brake levers.",colors:[11692100,8861862,15787742,4074059,16771809,5820927,3218771,16651831],fit:[10,0,0,2],stats:[1,1,.98,1.12,1,1.34]},{name:"Pip Mercer",nick:"Pip",home:4,role:"Sharp turns",line:"If you hear an echo, wave back.",bio:"A tunnel cartographer who annotates every map with snack stops. Pip can change direction inside a phone booth.",colors:[16761745,16773052,16770349,2368073,1432789,16747032,2604524,16770875],fit:[11,3,1,0],stats:[1.04,1.16,1,1,1,1]}],is=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],be=is.map(([a,e,i,t],s)=>({file:a,title:e,genre:i,bpm:t,zone:s%7,art:"record-"+s%7+".webp"}));var Za=(a,e)=>!F.some(i=>Math.abs(a-i.x)<=144&&Math.abs(e-i.z)<=144),Ut=["Surface grain","Normal maps","Roughness maps","Ambient occlusion","Soft sun shadows","Subsurface scattering","Planar reflections","Water caustics","Fresnel rim light","Volumetric fog","Emissive bloom","ACES filmic tone mapping"],va=-1.05,as=(1<<Ut.length)-1,Ht=520,Gt=1024,kt=64,Nt=4096,He=(a,e)=>(a[48]&e)!==0;function rs(a){let e=a[32],i=a[34],t=a[36];if(Math.hypot(e+288,i-119)<93||Za(e,i))return!0;let s=Math.min(1.5,Math.atan(a[38]*a[39])+.16);for(let r=-2;r<=2;r++){let n=t+s*r*.5;for(let o of[22,55,104])if(Za(e+Math.sin(n)*o,i-Math.cos(n)*o))return!0}return!1}function ui(a,e,i,t=!1){let s=e.effects&as;e.smoothing&&i>1&&(s|=Nt),i===1&&(s&=~(Ht|Gt|kt)),(t||!rs(a))&&(s&=~kt),a[48]=s,a[49]=i,a[50]=va,a[51]=e.exposure/100}function Qa(a){let e=new ArrayBuffer(4194304),i=16,t=s=>(...r)=>{let n=a(s,e,...r);if(n<0)throw Error("Desktop simulation rejected call "+s+" ("+n+")");return n};return{memory:{buffer:e,grow:()=>e.byteLength/65536},__wasm_call_ctors(){},blood_alloc(s,r){let n=Math.ceil(i/r)*r;return!s||n+s>e.byteLength?0:(i=n+s,n)},ac_step:t(0),ac_pose:t(1),ac_view:t(2),ac_live:t(3),ac_harbor:t(4),ac_contract:t(5),ac_bank:t(6),ac_reward:t(7),ac_walks:t(8)}}var ss=new URL("./",import.meta.url);function Le(a){return new URL(a,ss).href}async function pi(a){let e=await fetch(Le(a));if(!e.ok)throw Error("Could not load "+a+" ("+e.status+")");let i=await e.arrayBuffer();if(new Uint8Array(i,0,Math.min(i.byteLength,1))[0]!==31)return i;if(typeof DecompressionStream>"u")throw Error("This browser cannot unpack city assets. Update your browser and try again.");let t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}var wt=class a{e;p;look;view;pose;display;shapes;count=0;constructor(e){this.e=e,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.display=this.reserve(2048),this.shapes=this.reserve(32*12e3),this.e.memory.grow(12),this.rider.set(ke),this.outfit.set(et)}reserve(e){let i=this.e.blood_alloc(e,16)>>>0;if(!i)throw Error("Simulation memory exhausted");return i}get rider(){return new Float32Array(this.e.memory.buffer,this.p,ke.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,et.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,56)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){if(location.protocol==="prism:"){if(!window.afterglowBlood)throw Error("Missing native Blood extension. Rebuild the desktop package.");return new a(Qa(window.afterglowBlood))}let{instance:e}=await WebAssembly.instantiate(await pi("circuit.wasm"));return new a(e.exports)}frame(e,i,t,s,r,n,o,l){this.e.ac_view(this.view,56,e,i,t,s,r,n,o,l);let c=this.camera;return c.fill(0,52),c}figure(e,i=this.look,t=1){e&&new Float32Array(this.e.memory.buffer,this.display,ke.length).set(e);let s=this.e.ac_pose(e?this.display:this.p,i,this.pose,384,t);return new Float32Array(this.e.memory.buffer,this.pose,s*20)}step(e,i,t=0,s=0,r=0){this.e.ac_step(this.p,this.shapes,this.count,e,i,t,s,r)}};async function Ya(a){return ns(a,await pi("city/"+a+".bin"))}function ns(a,e){let[i,t,s,r]=new Uint32Array(e,0,4);if(i!==1413695297||t!==1||16+s*80+r*32!==e.byteLength)throw Error("Incompatible city file");return{index:a,pieces:new Float32Array(e,16,s*20),shapes:new Float32Array(e,16+s*80,r*8)}}var gi=(a,e)=>F.findIndex(i=>Math.abs(a-i.x)<=144.001&&Math.abs(e-i.z)<=144.001);function os(a,e){let i=0,t=1/0;return F.forEach((s,r)=>{let n=(a-s.x)**2+(e-s.z)**2;n<t&&(t=n,i=r)}),i}var Ge=24,ba=(a,e)=>a*2048+e,jt=class{constructor(e){this.data=e;let i=e.shapes,t=e.pieces,s=new Map;for(let r=0;r<t.length;r+=20){let n=Math.floor(t[r+3]/Ge),o=Math.floor(t[r+11]/Ge),l=ba(n,o),c=s.get(l);c||(c={x:(n+.5)*Ge,z:(o+.5)*Ge,r:18,offsets:[]},s.set(l,c));let f=Math.max(Math.hypot(t[r],t[r+2]),Math.hypot(t[r+4],t[r+6]),Math.hypot(t[r+8],t[r+10]));c.r=Math.max(c.r,18+f*.76),c.offsets.push(r)}this.groups=[...s.values()];for(let r=0;r<i.length;r+=8){let[n,o,l,c,f,p,g,u]=i.subarray(r,r+8);if(n>=10){this.spots.push({zone:e.index,id:u,x:o,y:l,z:c,type:n,turn:f});continue}let m=n===3?Math.min(o,f):o-f/2,y=n===3?Math.max(o,f):o+f/2,h=n===3?Math.min(c,g):c-g/2,b=n===3?Math.max(c,g):c+g/2;for(let v=Math.floor((m-10)/Ge);v<=Math.floor((y+10)/Ge);v++)for(let x=Math.floor((h-10)/Ge);x<=Math.floor((b+10)/Ge);x++){let L=ba(v,x),w=this.cells.get(L);w||(w=[],this.cells.set(L,w)),w.push(r)}}}data;groups=[];cells=new Map;spots=[];draw(e,i,t){let s=this.data.pieces,r=i[32],n=i[34],o=i[36],l=Math.sin(o),c=Math.cos(o),f=Math.min(1.52,Math.atan(i[38]*i[39])+.12),p=Math.sin(f),g=Math.cos(f);for(let u of this.groups){let m=u.x-r,y=u.z-n,h=Math.hypot(m,y),b=m*l-y*c,v=m*c+y*l;if(!(h-u.r>t||h-u.r>26&&b*p-Math.abs(v)*g<-u.r))if(h<63+u.r)for(let x of u.offsets)e.groups[s[x+19]].append(s,x);else{let x=h*.0095;for(let L of u.offsets){let w=Math.abs(s[L])+Math.abs(s[L+1])+Math.abs(s[L+2]),S=Math.abs(s[L+4])+Math.abs(s[L+5])+Math.abs(s[L+6]),I=Math.abs(s[L+8])+Math.abs(s[L+9])+Math.abs(s[L+10]);w+S+I<3.2*x||Math.max(w,S,I)<x||e.groups[s[L+19]].append(s,L)}}}}},mi=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=e=>{};fault=e=>{};async load(e){if(e<0||e>=F.length)throw Error("Unknown district");let i=this.zones.get(e);if(i)return i;let t=this.pending.get(e);if(t)return t;let s=Ya(e).then(r=>{let n=new jt(r);return this.zones.set(e,n),this.key=1/0,this.onload(n),n}).finally(()=>this.pending.delete(e));return this.pending.set(e,s),s}stream(e,i){let t=os(e,i);return this.lastZone=t,F.forEach((s,r)=>{let n=Math.max(0,Math.abs(e-s.x)-144),o=Math.max(0,Math.abs(i-s.z)-144);n*n+o*o<188**2&&!this.zones.has(r)&&!this.pending.has(r)&&this.load(r).catch(()=>this.fault("Could not stream "+s.name))}),t}collisions(e,i,t){let s=ba(Math.floor(i/Ge),Math.floor(t/Ge));if(s!==this.key){this.key=s;let r=e.world,n=0;this.active=[];for(let o of this.zones.values()){this.active.push(...o.spots);let l=o.cells.get(s);if(l)for(let c of l)r.set(o.data.shapes.subarray(c,c+8),n*8),n++}this.size=n}e.count=this.size}draw(e,i,t){for(let s of this.zones.values())s.draw(e,i,t);e.part(0,0,va-.5,-288,1800,1,1800,1285592,8)}};var ya=4096,vi=class{constructor(e){this.k=e;this.pieces=e.reserve(ya*80),this.bodies=e.reserve(3840),this.info=e.reserve(8);let i=e.e.ac_harbor(this.pieces,ya);if(!i)throw Error("Harbor mesh capacity exceeded.");this.backdrop=new jt({index:-1,pieces:new Float32Array(e.e.memory.buffer,this.pieces,i*20).slice(),shapes:new Float32Array(0)})}k;pieces;bodies;info;backdrop;sample(e,i,t,s,r){let n=this.k,o=n.rider;e.collisions(n,o[d.x],o[d.z]);for(let l of e.zones.values()){let c=l.data.index,f=F[c];if(Math.abs(f.x-o[d.x])>144+r*.7||Math.abs(f.z-o[d.z])>144+r*.7)continue;let p=n.e.ac_live(n.p,c,t,s[c]||0,this.pieces,ya,this.bodies,120,this.info,2);if(!p)continue;let g=n.e.memory.buffer,u=new Uint32Array(g,this.info,2)[1];i.add(new Float32Array(g,this.pieces,p*20)),n.world.set(new Float32Array(g,this.bodies,u*8),n.count*8),n.count+=u}}},bi=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(e,i,t,s,r=14,n=1){for(let o=0;o<r;o++){let l=Math.random()*Math.PI*2,c=Math.random()*3.1*n,f=.19+Math.random()*.54;this.particles.push({x:e,y:i,z:t,vx:c*Math.cos(l),vy:(1+Math.random()*3.9)*n,vz:c*Math.sin(l),t:f,duration:f,hue:o%4?s:16776130,mesh:o%3?21:0,width:.06+Math.random()*.17})}}update(e,i,t,s,r){let n=t[d.x],o=t[d.y],l=t[d.z],c=t[d.mode],f=t[d.yaw],p=t[d.speed]>8,g=c===2||c===5||c===3||t[d.boosted]>0;if(t[d.jump_count]>this.lastJump&&this.burst(n,o,l,10289134,9,.62),t[d.land_count]>this.lastLand&&this.burst(n,o+.04,l,16773849,11,.57),t[d.serial]>this.lastTrick&&t[d.award]>180&&this.burst(n,o+.75,l,s,15,1.15),this.lastJump=t[d.jump_count],this.lastLand=t[d.land_count],this.lastTrick=t[d.serial],this.wheel+=e,p&&this.wheel>.018&&c!==1){this.wheel=0;for(let u of[-1,1]){let m=n+u*Math.cos(f)*.18,y=l+u*Math.sin(f)*.18;if(g)for(let b=0;b<4;b++){let v=.18+Math.random()*.15;this.particles.push({x:m,y:o+.06,z:y,vx:-Math.sin(f)*3.5+u*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(f)*3.5+u*Math.random()*2.7,t:v,duration:v,hue:b%2?s:16772408,mesh:0,width:.044})}let h=g?.32:.16;this.particles.push({x:m,y:o+.064,z:y,vx:0,vy:.19,vz:0,t:h,duration:h,hue:s,mesh:1,width:g?.081:.034})}}for(let u=this.particles.length-1;u>=0;u--){let m=this.particles[u];if(m.t-=e,m.t<=0||u>240||r){this.particles.splice(u,1);continue}let y=m.width*m.t/m.duration;m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e,m.mesh!==1&&(m.vy-=e*9.8),i.part(m.mesh,m.x,m.y,m.z,y,y,m.mesh===21?y:m.mesh===1?.8:y*8,m.hue,12,-f,0,m.t*5)}}};async function yi(){return ls(await pi("prismkit.bin"))}function ls(a){let e=new DataView(a),i=new Uint8Array(a),t=()=>Error("Damaged or incompatible Bloodshot mesh bank");if(i.length<8||e.getUint32(0,!0)!==843793217)throw t();let s=e.getUint32(4,!0);if(s===0||s>192)throw t();let r=[],n=8;for(let o=0;o<s;o++){if(n+80>i.length)throw t();let l=e.getUint32(n,!0),c=e.getUint32(n+4,!0),f=e.getUint32(n+8,!0),p=e.getFloat32(n+12,!0),g=c+f;if(l>65535||l===0||!c||c%3||f%3||f>c||!(p>=0&&p<1e4)||n+80+l*16+2*g>i.length)throw t();let u=new Float32Array(l*8),m=new Uint16Array(g),y=n+16;n+=80;for(let v=0;v<8;v++){let x=e.getFloat32(y+v*8,!0),L=e.getFloat32(y+v*8+4,!0);if(!Number.isFinite(x)||!(L>=0&&L<1e4))throw t();for(let w=0;w<l;w++)u[w*8+v]=x+(i[n+w]+256*i[n+w+l])*L;n+=2*l}let h=0;for(let v=0;v<g;v++){if(h=h+i[n+v]+256*i[n+v+g]&65535,h>=l)throw t();m[v]=h}n+=2*g;let b=0;for(let v=0;v<u.length;v+=8)b=Math.max(b,u[v]**2+u[v+1]**2+u[v+2]**2);r.push({vertices:u,indices:m,count:c,low:f,error:p,radius:Math.sqrt(b)+.002})}if(n!==i.length)throw t();return r}function xi(a,e,i){if(!a.low||!e.n)return!1;let t=i[49]===4?.48:i[49]===3?.94:i[49]===2?1.29:1.85,s=a.error*i[45]/(2*i[39]*t),r=e.data;for(let n=0;n<e.n*20;n+=20){let o=r[n+3]-i[32],l=r[n+7]-i[33],c=r[n+11]-i[34],f=r[n]*r[n]+r[n+1]*r[n+1]+r[n+2]*r[n+2],p=r[n+4]*r[n+4]+r[n+5]*r[n+5]+r[n+6]*r[n+6],g=r[n+8]*r[n+8]+r[n+9]*r[n+9]+r[n+10]*r[n+10],u=o*o+l*l+c*c;if(u<9||Math.max(f,p,g)*s*s>u)return!1}return!0}var xa=class{data=new Float32Array(640);n=0;room(e){let i=(this.n+e)*20;if(i>this.data.length){let t=new Float32Array(Math.max(i,this.data.length*2));t.set(this.data),this.data=t}}append(e,i){this.room(1);let t=this.n++*20,s=i+20;for(;i<s;)this.data[t++]=e[i++]}},Mt=class{groups=Array.from({length:192},()=>new xa);cull(e,i,t){let s=1/e[39],r=s/e[38],n=Math.sqrt(1+r*r),o=Math.sqrt(1+s*s),l=Math.hypot(e[16],e[20],e[24]),c=e[46]>1,f=t*e[39]/e[45];for(let p=0;p<i.length;p++){let g=this.groups[p],u=g.data,m=i[p].radius,y=0;for(let h=0;h<g.n*20;h+=20){let b=u[h+3],v=u[h+7],x=u[h+11],L=e[3]*b+e[7]*v+e[11]*x+e[15],w=m*Math.sqrt(Math.max(u[h]**2+u[h+1]**2+u[h+2]**2,u[h+4]**2+u[h+5]**2+u[h+6]**2,u[h+8]**2+u[h+9]**2+u[h+10]**2));if(!(L>21&&w<f*L||!(L+w>.098&&Math.abs(e[0]*b+e[4]*v+e[8]*x+e[12])<=L+w*n&&Math.abs(e[1]*b+e[5]*v+e[9]*x+e[13])<=L+w*o)&&(!c||w*l*e[46]<1||Math.abs(e[16]*b+e[20]*v+e[24]*x+e[28])>1+w*l||Math.abs(e[17]*b+e[21]*v+e[25]*x+e[29])>1+w*l))){if(y!==h)for(let I=0;I<20;I++)u[y+I]=u[h+I];y+=20}}g.n=y/20}}clear(){for(let e of this.groups)e.n=0}add(e){for(let i=0;i<e.length;i+=20)this.groups[e[i+19]].append(e,i)}part(e,i,t,s,r,n,o,l,c=0,f=0,p=0,g=0,u=0){let m=this.groups[e];m.room(1);let y=m.data,h=Math.sin(f),b=Math.cos(f),v=Math.cos(p),x=Math.sin(p),L=Math.cos(g),w=Math.sin(g),S=m.n++*20;y[S++]=(b*L+h*x*w)*r,y[S++]=v*w*r,y[S++]=(b*x*w-h*L)*r,y[S++]=i,y[S++]=(h*x*L-b*w)*n,y[S++]=v*L*n,y[S++]=(h*w+b*x*L)*n,y[S++]=t,y[S++]=h*v*o,y[S++]=-x*o,y[S++]=b*v*o,y[S++]=s,y[S++]=(l>>16&255)/255,y[S++]=(l>>8&255)/255,y[S++]=(l&255)/255,y[S++]=c,y[S++]=1,y[S++]=1,y[S++]=u,y[S++]=e}};var Xa=`diagnostic(off, derivative_uniformity);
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

`;var Ka=`diagnostic(off, derivative_uniformity);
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
`;var Ja=`@group(0) @binding(0) var source:texture_2d_array<f32>;
@group(0) @binding(1) var dest:texture_storage_2d_array<rgba8unorm,write>;
@compute @workgroup_size(8,8,1) fn reduce(@builtin(global_invocation_id) id:vec3u) {
    if any(id.xy>=textureDimensions(dest)) {return;}
    let p=vec2i(id.xy*2u);
    let layer=i32(id.z);
    let a=textureLoad(source,p,layer,0)+textureLoad(source,p+vec2i(1,0),layer,0);
    let b=textureLoad(source,p+vec2i(0,1),layer,0)+textureLoad(source,p+vec2i(1,1),layer,0);
    textureStore(dest,vec2i(id.xy),layer,(a+b)*.25);
}

`;var ka=80;async function ki(a,e,i,t=!1){if(!navigator.gpu)return;let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s||!t&&s.info?.isFallbackAdapter)return;let r=await s.requestDevice({label:"Prism Bay"}),n=navigator.gpu.getPreferredCanvasFormat();r.pushErrorScope("validation");let o=r.createBuffer({label:"Camera",size:224,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=r.createShaderModule({label:"City ink",code:Xa}),c=r.createShaderModule({label:"Halftone edges",code:Ka}),f=r.createShaderModule({label:"Paper mipmaps",code:Ja}),p=(R,O)=>{let M=r.createBuffer({size:Math.ceil(R.byteLength/4)*4,usage:O,mappedAtCreation:!0});return new Uint8Array(M.getMappedRange()).set(new Uint8Array(R.buffer,R.byteOffset,R.byteLength)),M.unmap(),M},g=e.map(R=>({vertex:p(R.vertices,GPUBufferUsage.VERTEX),indices:p(R.indices,GPUBufferUsage.INDEX),count:R.count,low:R.low,offset:0,small:!1})),u=[{arrayStride:32,stepMode:"vertex",attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]},{arrayStride:80,stepMode:"instance",attributes:Array.from({length:5},(R,O)=>({shaderLocation:3+O,offset:O*16,format:"float32x4"}))}],m={format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less-equal"},y=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),h=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"comparison"}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float"}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}}]}),b=R=>r.createRenderPipelineAsync({label:R,layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:R,targets:[{format:"rgba8unorm"}]}}),v=await Promise.all([r.createRenderPipelineAsync({label:"Sun",layout:r.createPipelineLayout({bindGroupLayouts:[y]}),vertex:{module:l,entryPoint:"shadowVertex",buffers:u},depthStencil:{...m,depthBias:2,depthBiasSlopeScale:1.1}}),r.createRenderPipelineAsync({label:"Ink",layout:r.createPipelineLayout({bindGroupLayouts:[y,h]}),vertex:{module:l,entryPoint:"meshVertex",buffers:u},fragment:{module:l,entryPoint:"meshColor",targets:[{format:"rgba8unorm"}]},depthStencil:m}),r.createRenderPipelineAsync({label:"Outline",layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:"printColor",targets:[{format:n}]}}),r.createComputePipelineAsync({layout:"auto",compute:{module:f,entryPoint:"reduce"}}),r.createRenderPipelineAsync({label:"Planar reflection",layout:r.createPipelineLayout({bindGroupLayouts:[y,h]}),vertex:{module:l,entryPoint:"mirrorVertex",buffers:u},fragment:{module:l,entryPoint:"mirrorColor",targets:[{format:"rgba8unorm"}]},depthStencil:m}),b("ambientColor"),b("glowColor"),b("blurX"),b("blurY"),r.createRenderPipelineAsync({label:"Subpixel coverage",layout:"auto",vertex:{module:c,entryPoint:"screenVertex"},fragment:{module:c,entryPoint:"edgeColor",targets:[{format:n}]}})]).catch(async R=>{let M=(await Promise.all([l,c,f].map(E=>E.getCompilationInfo()))).flatMap(E=>E.messages.map(q=>q.lineNum+":"+q.linePos+" "+q.message));throw r.destroy(),Error(M.join(`
`)||R.message)}),[x,L,w,S,I,B,P,k,z,A]=v,$=(R,...O)=>r.createBindGroup({layout:R,entries:O.map((M,E)=>({binding:E,resource:M}))}),X=$(y,{buffer:o}),oe=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,ee=r.createTexture({label:"Paper",size:[256,256,i.length],mipLevelCount:9,format:"rgba8unorm",usage:oe|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING}),xe=ee.createView({dimension:"2d-array",usage:GPUTextureUsage.TEXTURE_BINDING}),he=r.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8,addressModeU:"repeat",addressModeV:"repeat"}),C=r.createSampler({compare:"less-equal",magFilter:"linear",minFilter:"linear"}),T=(R,O)=>{let M=O.getContext("2d").getImageData(0,0,256,256).data;r.queue.writeTexture({texture:ee,origin:[0,0,R]},M,{bytesPerRow:1024},[256,256,1])},_=(R,O)=>{let M=r.createCommandEncoder(),E=M.beginComputePass();E.setPipeline(S);let q=(Z,ie)=>ee.createView({dimension:"2d-array",baseMipLevel:Z,mipLevelCount:1,baseArrayLayer:R,arrayLayerCount:O,usage:ie});for(let Z=1;Z<=8;Z++){E.setBindGroup(0,$(S.getBindGroupLayout(0),q(Z-1,GPUTextureUsage.TEXTURE_BINDING),q(Z,GPUTextureUsage.STORAGE_BINDING)));let ie=Math.ceil((256>>Z)/8);E.dispatchWorkgroups(ie,ie,O)}E.end(),r.queue.submit([M.finish()])};i.forEach((R,O)=>T(O,R)),_(0,i.length);let N=await r.popErrorScope();if(N)throw r.destroy(),Error(N.message);let U=a.getContext("webgpu");if(!U){r.destroy();return}U.configure({device:r,format:n,alphaMode:"opaque"});let Q=!1;r.lost.then(R=>{!Q&&R.reason!=="destroyed"&&a.dispatchEvent(new Event("graphics-lost"))});let V=(R,O,M)=>r.createTexture({size:[R,O],format:M,usage:oe}),W=(R,O,M,E=!1)=>{let q=Math.ceil(R/M),Z=Math.ceil(O/M),ie=V(q,Z,"rgba8unorm"),pe=E?V(q,Z,"depth24plus"):void 0;return{color:ie,z:pe,view:ie.createView(),depth:pe?.createView()}},se,ae,ue,ze,Ae,ce,Ee,Ie,Re,Ke,Ct=W(1,1,1),Fe=r.createSampler({minFilter:"linear",magFilter:"linear"}),_t,oi,li,$t,ne,te,Pe,Oe,Je=new Float32Array(0),Dt=0,We=(...R)=>R.forEach(O=>{O?.color?.destroy(),O?.z?.destroy()});function we(R,O){return r.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:o}},...O.map(([M,E])=>({binding:M,resource:E}))]})}function nt(R,O,M,E){se?.width===M&&ce?.color?.width===R&&ce?.color?.height===O&&Dt===E||(Dt=E,se?.destroy(),se=V(M,M,"depth24plus"),ae=se.createView(),We(ce,Ee,Ie,Re,Ke),ce=W(R,O,1,!0),Ee=W(R,O,2,!0),Ie=W(R,O,2),Re=W(R,O,E),Ke=W(R,O,E),_t=$(h,xe,he,ae,C,Ee.view,Fe),oi=$(h,xe,he,ae,C,Ct.view,Fe),li=we(B,[[2,ce.depth],[6,ae],[7,C]]),ne=we(P,[[1,ce.view]]),te=we(k,[[5,Fe],[8,Re.view]]),Pe=we(z,[[5,Fe],[8,Ke.view]]),$t=we(w,[[1,ce.view],[2,ce.depth],[3,Ie.view],[4,Re.view],[5,Fe]]))}function ot(R,O){let M=0;for(let E=0;E<g.length;E++)g[E].offset=M*ka,M+=R.groups[E].n;Je.length<M*20&&(Je=new Float32Array(Math.max(M*30,32768)),Oe?.destroy(),Oe=r.createBuffer({size:Je.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}));for(let E=0;E<g.length;E++){let q=R.groups[E];g[E].small=xi(e[E],q,O),q.n&&Je.set(q.data.subarray(0,q.n*20),g[E].offset/4)}r.queue.writeBuffer(Oe,0,Je.buffer,0,M*ka)}function lt(R,O,M){R.setPipeline(M),R.setBindGroup(0,X),M!==x&&R.setBindGroup(1,M===I?oi:_t);for(let E=0;E<g.length;E++){let q=O.groups[E].n;if(q){let Z=g[E];R.setVertexBuffer(0,Z.vertex),R.setVertexBuffer(1,Oe,Z.offset,q*ka);let ie=Z.low>0&&(M!==L||Z.small);R.setIndexBuffer(Z.indices,"uint16"),R.drawIndexed(ie?Z.low:Z.count,q,ie?Z.count:0)}}R.end()}let bt=R=>({view:R,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}),Be=R=>({view:R,clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});return{name:"WebGPU",software:s.info?.isFallbackAdapter||/swiftshader|llvmpipe/i.test(s.info?.description||""),update(R,O){T(R,O),_(R,1)},draw(R,O){nt(a.width,a.height,Math.max(1,R[46]),R[49]===4?3:4),r.queue.writeBuffer(o,0,R.buffer,R.byteOffset,R.byteLength),ot(O,R);let M=r.createCommandEncoder(),E=(Z,ie,pe)=>{let Ue=M.beginRenderPass({colorAttachments:[Be(Z)]});Ue.setPipeline(ie),Ue.setBindGroup(0,pe),Ue.draw(3),Ue.end()};R[46]>1&&lt(M.beginRenderPass({colorAttachments:[],depthStencilAttachment:bt(ae)}),O,x),He(R,kt)&&lt(M.beginRenderPass({colorAttachments:[Be(Ee.view)],depthStencilAttachment:bt(Ee.depth)}),O,I),lt(M.beginRenderPass({colorAttachments:[Be(ce.view)],depthStencilAttachment:bt(ce.depth)}),O,L),He(R,Ht)&&E(Ie.view,B,li),He(R,Gt)&&(E(Re.view,P,ne),E(Ke.view,k,te),E(Re.view,z,Pe));let q=U.getCurrentTexture().createView();He(R,Nt)?((!ue||ue.width!==a.width||ue.height!==a.height)&&(ue?.destroy(),ue=V(a.width,a.height,n),ze=ue.createView(),Ae=we(A,[[5,Fe],[8,ze]])),E(ze,w,$t),E(q,A,Ae)):E(q,w,$t),r.queue.submit([M.finish()])},dispose(){Q=!0,U.unconfigure(),ue?.destroy();for(let R of g)R.vertex.destroy(),R.indices.destroy();Oe?.destroy(),o.destroy(),We(ce,Ee,Ie,Re,Ke,Ct),se?.destroy(),ee.destroy(),r.destroy()}}}var wi=`#version 300 es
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
`;var wa=`#version 300 es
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
`;function qe(a,e,i){let t=a.createProgram();for(let[s,r]of[[a.VERTEX_SHADER,e],[a.FRAGMENT_SHADER,i]]){let n=a.createShader(s);if(a.shaderSource(n,r),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(n)||"Shader rejected");a.attachShader(t,n),a.deleteShader(n)}if(a.linkProgram(t),!a.getProgramParameter(t,a.LINK_STATUS))throw Error(a.getProgramInfoLog(t)||"Shader link failed");return a.uniformBlockBinding(t,a.getUniformBlockIndex(t,"Camera"),0),t}function Mi(a,e,i){let t=a.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let s=qe(t,wi,wa),r=qe(t,wi.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),n=qe(t,dt,ht),o=t.createBuffer();t.bindBuffer(t.UNIFORM_BUFFER,o),t.bufferData(t.UNIFORM_BUFFER,224,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,o);let l=e.map(({vertices:T,indices:_})=>{let N=t.createVertexArray();t.bindVertexArray(N);let U=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,U),t.bufferData(t.ARRAY_BUFFER,T,t.STATIC_DRAW);let Q=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Q),t.bufferData(t.ELEMENT_ARRAY_BUFFER,_,t.STATIC_DRAW);for(let W=0;W<3;W++)t.enableVertexAttribArray(W),t.vertexAttribPointer(W,W===2?2:3,t.FLOAT,!1,32,W*12);let V=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,V);for(let W=0;W<5;W++)t.enableVertexAttribArray(3+W),t.vertexAttribPointer(3+W,4,t.FLOAT,!1,80,W*16),t.vertexAttribDivisor(W+3,1);return{vao:N,v:U,e:Q,instances:V,capacity:0,small:!1}});t.bindVertexArray(null);let c=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,c),t.texStorage3D(t.TEXTURE_2D_ARRAY,9,t.RGBA8,256,256,i.length);let f=(T,_)=>{t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,_,256,256,1,t.RGBA,t.UNSIGNED_BYTE,T)};i.forEach(f),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR);let p=t.getExtension("EXT_texture_filter_anisotropic");p&&t.texParameterf(t.TEXTURE_2D_ARRAY,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.generateMipmap(t.TEXTURE_2D_ARRAY);let g=(T,_)=>T.replace("#version 300 es",`#version 300 es
#define `+_),u=qe(t,g(wi,"REFLECT"),g(wa,"REFLECT")),m=qe(t,dt,g(ht,"AIR")),y=qe(t,dt,g(ht,"GLOW")),h=qe(t,dt,g(ht,"CROSS")),b=qe(t,dt,g(ht,"DOWN")),v=qe(t,dt,g(ht,"EDGES")),x=["atlas","shadows","sceneColor","sceneDepth","bay","air","blur","halo"];for(let T of[s,u,n,m,y,h,b,v])t.useProgram(T),x.forEach((_,N)=>{let U=t.getUniformLocation(T,_);U!==null&&t.uniform1i(U,N)});function L(T,_){return{fbo:t.createFramebuffer(),width:0,height:0,z:T?t.createTexture():null,color:_?t.createTexture():null}}let w=L(!0,!1),S=L(!0,!0),I=L(!0,!0),B=L(!1,!0),P=L(!1,!0),k=L(!1,!0),z=L(!1,!0),A=L(!1,!0),$=[w,S,I,B,P,k,z,A],X=(T,_)=>{t.activeTexture(t.TEXTURE0+T),t.bindTexture(t.TEXTURE_2D,_)},oe=(T,_,N)=>{if(!(T.width===_&&T.height===N)){T.width=_,T.height=N,t.bindFramebuffer(t.FRAMEBUFFER,T.fbo);for(let U of[T.color,T.z]){if(!U)continue;let Q=U===T.z;X(9,U),t.texImage2D(t.TEXTURE_2D,0,Q?t.DEPTH_COMPONENT24:t.RGBA8,_,N,0,Q?t.DEPTH_COMPONENT:t.RGBA,Q?t.UNSIGNED_INT:t.UNSIGNED_BYTE,null);let V=T===w||!Q&&T!==S?t.LINEAR:t.NEAREST;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,V),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,V),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,Q?t.DEPTH_ATTACHMENT:t.COLOR_ATTACHMENT0,t.TEXTURE_2D,U,0)}if(T===w&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The browser cannot allocate the lighting buffers.");X(9,null)}};oe(A,1,1);let ee=T=>{t.bindFramebuffer(t.FRAMEBUFFER,T.fbo),t.viewport(0,0,T.width,T.height)},xe=(T,_=!1)=>{for(let N=0;N<l.length;N++){let U=T.groups[N].n;if(!U)continue;t.bindVertexArray(l[N].vao);let Q=e[N],V=Q.low>0&&(_||l[N].small);t.drawElementsInstanced(t.TRIANGLES,V?Q.low:Q.count,t.UNSIGNED_SHORT,V?Q.count*2:0,U)}},he=(T,_)=>{ee(T),t.useProgram(_),t.drawArrays(t.TRIANGLES,0,3)},C=t.getExtension("WEBGL_debug_renderer_info");return{name:"WebGL 2",software:!!C&&/swiftshader|llvmpipe|software/i.test(t.getParameter(C.UNMASKED_RENDERER_WEBGL)),update(T,_){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,c),f(_,T),t.generateMipmap(t.TEXTURE_2D_ARRAY)},draw(T,_){let N=a.width,U=a.height,Q=Math.max(T[46],1),V=He(T,Gt),W=He(T,Ht),se=He(T,kt),ae=He(T,Nt);ae&&oe(z,N,U);let ue=T[49]===4?3:4;oe(w,Q,Q),oe(S,N,U),se&&oe(I,Math.ceil(N/2),Math.ceil(U/2)),W&&oe(B,Math.ceil(N/2),Math.ceil(U/2)),V&&(oe(P,Math.ceil(N/ue),Math.ceil(U/ue)),oe(k,P.width,P.height)),t.bindBuffer(t.UNIFORM_BUFFER,o),t.bufferSubData(t.UNIFORM_BUFFER,0,T);for(let ze=0;ze<l.length;ze++){let Ae=l[ze],ce=_.groups[ze];ce.n&&(Ae.small=xi(e[ze],ce,T),t.bindBuffer(t.ARRAY_BUFFER,Ae.instances),ce.data.length>Ae.capacity&&(Ae.capacity=ce.data.length,t.bufferData(t.ARRAY_BUFFER,Ae.capacity*4,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,ce.data,0,ce.n*20))}t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),Q>1&&(ee(w),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(r),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.1,2),xe(_,!0),t.disable(t.POLYGON_OFFSET_FILL)),X(1,w.z),X(4,A.color),se&&(ee(I),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(u),xe(_,!0),X(4,I.color)),ee(S),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(s),xe(_),t.bindVertexArray(null),t.disable(t.DEPTH_TEST),X(2,S.color),X(3,S.z),W&&he(B,m),V&&(he(P,y),X(6,P.color),he(k,h),X(6,k.color),he(P,b)),X(5,W?B.color:A.color),X(7,V?P.color:A.color),ae&&(he(z,n),X(6,z.color)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,N,U),t.useProgram(ae?v:n),t.drawArrays(t.TRIANGLES,0,3)},dispose(){for(let T of[s,r,u,n,m,y,h,b,v])t.deleteProgram(T);t.deleteBuffer(o),l.forEach(T=>{t.deleteBuffer(T.instances),t.deleteBuffer(T.v),t.deleteBuffer(T.e),t.deleteVertexArray(T.vao)}),t.deleteTexture(c);for(let T of $)t.deleteTexture(T.color),t.deleteTexture(T.z),t.deleteFramebuffer(T.fbo)}}}function er(){let a=[];function e(){let k=Bt();return a.push(k),k.getContext("2d")}let i=e();i.fillStyle="#17121e",i.fillRect(0,66,256,41),i.fillRect(0,220,256,6),i.fillStyle="#fff4dd",i.fillRect(0,70,256,22),i.fillRect(0,212,256,6),i.fillStyle="#ff6127",i.fillRect(0,33,256,30);let t=(k,z,A="#180f22")=>{k.fillStyle=A,k.fill(new Path2D(z))},s="#120d20df",r="#12092c66",n="#e0ccff33";t(i,"M3 112l73 14 -18 2 35 12 -55 -12ZM210 169l20 -42 -7 27 25 -50 -21 55Z M62 205l75 -32 -52 28 35 -7 -37 14Z M149 139l63 -23 -52 23 35 -7 -42 12Z",r);let o=e(),l=e(),c=e(),f=e();for(let k of[o,l]){for(let z of[63,192])k.fillStyle=r,k.fillRect(z,0,2,256),k.fillStyle=n,k.fillRect(z+3,0,1,256),k.strokeStyle=s,k.lineWidth=.78,k.setLineDash([3,2]),k.beginPath(),k.moveTo(z+5,0),k.lineTo(z+5,256),k.stroke();t(k,"M12 188L53 216L33 206L69 225L26 209L46 214ZM71 213L119 230L78 219L82 228Z M162 199L213 164L175 196L199 183L164 210Z M253 202L218 221L237 215L212 230L251 216Z",s),t(k,"M25 92L42 169L24 142ZM110 184L143 132L138 153L123 164ZM188 52L221 119L192 80L205 120Z M35 232L91 218L55 231Z",r),t(k,"M6 161L39 180L14 168ZM53 176L52 109L46 148ZM145 199L123 178L155 198Z",n)}t(o,"M15 27L49 96L29 69L53 123L23 74ZM195 63L146 146L152 126L137 138L167 93L157 115Z M121 33L84 51L126 23L103 51Z",s),t(l,"M17 78L63 103L32 93L45 110L24 99ZM82 124L135 170L98 153L104 161L86 151Z M169 144L218 118L181 132L202 107L173 125Z M117 91L135 51L129 73L147 55L121 90Z",s);for(let k of[o,l,f])for(let z=0;z<49;z++){let A=43*z%256,$=(12*z*z+29*z)%251;k.fillStyle=r,k.fillRect(A,$,.65,3+z%6)}for(let k of[f,c]){k.fillStyle=r,k.fillRect(0,227,256,3),k.fillRect(0,183,256,1);for(let z=0;z<62;z++)k.fillStyle=s,k.fillRect(z*4,218,2.6,1.72)}for(let k of[-1,1]){c.save(),c.translate(k<0?256:0,0),c.scale(k,1),t(c,"M9 194L19 181L15 191L46 177L31 188Z M69 139L102 124L92 138L77 138Z M22 149L42 189L19 158Z",r),c.fillStyle=s;for(let z=0;z<5;z++)c.fillRect(94+4*z,103+2*z,2,6),c.fillRect(3+5*z,176+2*z,1.8,3);c.restore()}let p=e(),g=e();for(let k=0;k<42;k++){let z=6.12*k;p.fillStyle="#4935509e",p.fillRect(z,0,2,256),p.fillStyle="#10091bd0",p.fillRect(z+2.7,0,2,256)}p.fillStyle=s,p.fillRect(0,146,256,9),p.fillRect(0,215,256,4),t(g,"M31 0H70L43 256H4Z M81 0H91L64 256H54Z M166 0H193L166 256H139Z M210 0H216L189 256H183Z","#fffbe9de"),t(g,"M0 192L54 221L104 204L125 124L144 212L256 170V256H0Z","#97243688"),t(g,"M124 146L121 0H132L133 154L149 256H111Z",s);let u=e(),m=e(),y=e();for(let k of[u,m]){k.strokeStyle=s,k.lineWidth=1.4,k.setLineDash([7,2]);for(let z of[142,147,224,232,237])k.beginPath(),k.moveTo(0,z),k.lineTo(256,z),k.stroke();k.fillStyle=r,k.fillRect(0,220,256,3);for(let z=0;z<6;z++)k.fillRect(43*z,0,1.42,141)}for(let k=0;k<3;k++)y.fillStyle=k===0?r:n,y.fillRect(0,16+k*33,256,5);y.fillStyle=s,y.fillRect(0,8,256,6);let h=(k,z,A,$)=>{k.fillStyle=$,k.fillRect(0,z,256,A)},b="#fff5dd",v="#1d172a",x="#fa3718";for(let k=0;k<12;k++){let z=e();if(k===0){z.drawImage(i.canvas,0,0);continue}if(k===1){for(let A=0;A<256;A+=5)for(let $=0;$<256;$+=4)z.fillStyle=r,z.fillRect($+A%2,A,1.2,2);h(z,199,14,v),h(z,219,12,b),h(z,232,8,v)}else if(k===2)t(z,"M4 221L67 4H126L72 83L89 80ZM164 188L213 2H253L213 78L231 73Z",b),h(z,193,6,v);else if(k===3||k===4){let A=k===3?x:v;t(z,"M0 19L43 113L184 91L192 204L249 99L256 18L201 56L171 43L65 59Z",A),t(z,"M18 51L29 37L67 74L122 57L86 87L175 68L98 100L68 88L39 128Z",b),h(z,219,21,A),h(z,212,6,b)}else k===5||k===7?(h(z,196,8,v),t(z,"M9 151L103 8L99 41L126 22L75 89L82 69ZM149 167L203 26L207 65L241 35L188 120L190 96Z",k===7?v:"#215532")):k===6||k===9?(h(z,166,24,b),h(z,151,8,b),t(z,"M124 67L139 16L153 66L181 66L157 87L171 118L137 98L109 120L119 87L90 70Z",k===9?"#ff385c":b)):k===10?(h(z,205,23,v),h(z,107,7,x),t(z,"M40 216L76 22H136L188 222L132 141L117 50Z",v)):(h(z,56,31,v),h(z,221,27,v),h(z,81,7,"#2be2ff"),h(z,95,3,v));t(z,"M10 129L74 189L27 157L47 191ZM200 121L256 91L217 117L232 114L212 137Z",r)}let L=e();L.fillStyle=v,L.textAlign="center",L.font='italic 800 222px "Barlow Condensed"',L.fillText("08",120,207,235),h(L,225,9,v);let w=e(),S=e(),I=e(),B=e(),P=e();for(let k of[w,S,I,P])for(let z=0;z<256;z+=4)k.fillStyle=r,k.fillRect(z,0,1.21,256);h(w,33,31,b),h(w,86,23,b),h(w,192,9,b),h(S,36,7,v);for(let k=0;k<9;k++)t(S,`M${k*33+4} 68l7 0 -9 98 -8 0Z`,v);return h(I,39,22,x),h(I,65,9,b),h(P,215,11,b),h(P,237,9,v),t(B,"M0 0H256V9H0ZM23 3L64 112L62 143L11 11Z M234 3L192 112L194 143L245 11ZM0 217H256V224H0Z",s),a}var je="#fff5d4",ge="#101027",Si=[["#f24026","#ffdd16","#2650ff"],["#ff2893","#8a39ff","#14edff"],["#0064e6","#ff6316","#ffdf00"],["#05d498","#beff27","#f94677"],["#1462f6","#00e4dd","#ff702b"],["#ffbf0c","#ff411f","#7747ff"],["#8754ff","#2fe6ff","#ff5976"]],gs=["LOWLIGHT","COIN OP","WAKE!","GROW","ECHO","TRACK 0","HIGHER"],vs=["DUMPLING CO.","FREE PLAY","DRY DOCK 09","BLOOM CLUB","NO DIVING","EXPRESS","SUN POWER"],bs=["ALL STALLS","EXTRA LIFE","SOUND TEST","SEED SWAP","BANK JAM","THE NIGHT BUS","SKY SOCIAL"],ys=["PAY IN ROLLS","2P START","FERRY RADIO","KEEP IT GREEN","PUMP 03","NORTH LOOP","ROOF DECK"];function Ve(a,e,...i){a.fillStyle=e,a.beginPath(),a.moveTo(i[0],i[1]);for(let t=2;t<i.length;t+=2)a.lineTo(i[t],i[t+1]);a.closePath(),a.fill()}function Ne(a,e,i,t,s,r,n,o=0,l='800 italic 88px "Barlow Condensed"'){a.save(),a.textAlign="center",a.textBaseline="middle",a.font=l,a.translate(i,t),a.scale(s/Math.max(a.measureText(e).width,1),r/67),o&&(a.lineJoin="round",a.lineWidth=o,a.strokeStyle=ge,a.strokeText(e,0,0)),a.fillStyle=n,a.fillText(e,0,0),a.restore()}function tt(a,e,i,t,s){a.fillStyle=s,a.beginPath(),a.arc(e,i,t,0,Math.PI*2),a.fill()}function Li(a,e,i,t,s,r){Ve(a,r,e,i-s,e+.16*t,i-.18*s,e+t,i,e+.16*t,i+.18*s,e,i+s,e-.16*t,i+.18*s,e-t,i,e-.16*t,i-.18*s)}function xs(a,e,i,t,s,r){a.save(),a.translate(e,i),a.scale(t/100,t/100),a.rotate(-.19);for(let[n,o]of[[ge,6],[s,0]]){let l=39+o;Ve(a,n,-l,-8,-l,-l,-18,-25,12,-26,l,-l,l,4,29,25,3,l,-21,30,-l,12)}for(let n of[-1,1])tt(a,n*16,-1,12,ge),tt(a,n*16+2,0,7,je),tt(a,n*16+5,-2,5,ge),Ve(a,r,n*45,-5,n*53,14,n*62,9,n*48,-15);Ve(a,je,-17,14,0,21,22,12,9,28,-9,26),a.restore()}function Ma(a,e,i,t=330){a.fillStyle=i;for(let s=0;s<t;s++){let r=e()*256,n=e()*256;a.fillRect(r,n,e()*3+.31,e()*1.6+.3)}}function ks(a,e,i){let[t,s,r]=Si[e];for(let n=0;n<31;n++){let o=17+i()*219,l=89+i()*78,c=6+i()*15;tt(a,o,l,c,n%2?r:t),tt(a,o,l,c*.82,ge),n%3===0&&(a.fillRect(o,l,i()*2+1,49),tt(a,o+1,l+49,1.8,ge))}for(let n=0;n<20;n++){let o=i()*220+15,l=i()*170+43;tt(a,o,l,i()*5,n%2?t:r)}Ve(a,r,4,145,54,81,37,29,106,97,234,42,205,117,244,170,96,191,23,226,48,162),Ve(a,ge,17,134,43,72,124,91,245,25,225,135,243,207,194,170,80,208,101,178,6,206),a.save(),a.translate(128,132),a.rotate(-.12),a.transform(1,-.04,-.13,1,0,0);for(let[n,o,l]of[[10,t,18],[4,ge,12],[0,je,3]])Ne(a,gs[e],n*.34,n,205,93,o,l);a.restore(),Ve(a,s,10,206,107,168,65,198,230,155,138,203,157,182,62,214,74,194),Li(a,38,55,17,32,s),Li(a,228,161,19,43,je),a.globalCompositeOperation="source-atop",Ma(a,i,"#14205e55"),a.globalCompositeOperation="source-over"}function ws(a,e){let[i,t]=Si[e];a.fillStyle=ge,a.fillRect(0,0,256,256),a.fillStyle=je,a.fillRect(3,8,250,240),a.fillStyle=ge,a.fillRect(5,14,246,228),a.fillStyle=t,a.fillRect(12,29,52,197),Ne(a,String(e+1).padStart(2,"0"),38,128,39,133,ge),Ne(a,F[e].name.toUpperCase(),157,98,161,97,je),Ne(a,F[e].local.toUpperCase(),157,181,157,46,i)}function Ms(a,e){let i=e%2?je:"#ffdb17";a.strokeStyle=i,a.lineWidth=5,a.beginPath(),a.arc(128,128,120,0,2*Math.PI),a.stroke(),a.beginPath(),a.arc(128,128,100,.21,2.64),a.stroke(),a.save(),a.translate(128,128),a.rotate(-.145),Ne(a,F[e].short,0,-10,152,103,i),Ne(a,"PRISM   /   BAY",0,52,128,18,i),a.restore(),Li(a,52,57,16,27,i),Li(a,211,162,21,29,i)}function Ls(a,e,i){let[t,s,r]=Si[e];a.fillStyle=s,a.fillRect(0,0,256,256),a.fillStyle=ge,a.fillRect(6,5,244,246),a.fillStyle=t,a.fillRect(12,10,232,231),Ve(a,r,12,11,166,11,29,235,12,228),Ve(a,s,244,12,244,219,69,236,164,128);for(let n=0;n<10;n++)for(let o=0;o<17;o++)tt(a,21+n*9,27+o*9,(10-n)*.36,ge);xs(a,135,95,133,je,r),Ne(a,bs[e],125,165,210,44,je,8),Ne(a,"PRISM FM  \u2022  88.5",130,208,178,22,ge,0,"88px Anton"),Ma(a,i,"#fffed766",470)}function Ss(a,e,i){let[t,s,r]=Si[e];a.fillStyle=ge,a.fillRect(0,0,256,256);for(let n=0;n<3;n++)a.fillStyle=n===1?r:s,a.fillRect(0,n*68,256,56),Ne(a,vs[e],128,n*68+25,224,46,n===1?je:ge);Ne(a,ys[e],123,225,207,33,t),Ma(a,i,"#56389955")}function tr(){let a=267,e=()=>((a=Math.imul(a,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:35},(i,t)=>{let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");return[ks,ws,Ms,Ls,Ss][Math.floor(t/7)](r,t%7,e),s})}var ar=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],Ts=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],zs=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function ir(a){let e=new Image;return e.src=Le("../art/"+a+".webp"),await e.decode(),e}function As(a,e){let i=ar[(e+3)%8];a.fillStyle="#23223d",a.fillRect(0,0,256,256),a.lineWidth=3,a.strokeStyle=i,a.setLineDash([11,6]),a.strokeRect(10,10,236,236),a.setLineDash([]),a.fillStyle=i,a.textAlign="center",a.textBaseline="middle",a.font='italic 800 64px "Barlow Condensed"',a.fillText("REMIX",128,117,203),a.font="700 21px Barlow",a.fillStyle="#ffffff",a.fillText("WALL  /  "+String(e+1).padStart(2,"0"),128,170)}async function Ti(){let a=new Image;a.src=Le("finish.png");let[e,i]=await Promise.all([ir("ac"),Promise.all(Array.from({length:8},(s,r)=>ir("record-"+r))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton"),a.decode()]),t=Array.from({length:69},(s,r)=>{let n=document.createElement("canvas");n.width=n.height=256;let o=n.getContext("2d"),l=ar[r%8],c="#14132d",f=[0,3,6].includes(r%8)?c:"#fff7dd";if(o.fillStyle=l,o.fillRect(0,0,256,256),o.strokeStyle=f,o.lineWidth=6,o.strokeRect(6,6,244,244),o.textAlign="center",o.textBaseline="middle",r<16)o.fillStyle=f,o.font='italic 800 144px "Barlow Condensed"',o.scale(1,1.42),o.fillText(Ts[r],128,87,224);else if(r<24){let p=zs[r%8];o.fillStyle=f,o.font="400 81px Anton";let g=216/p.length;o.scale(2.4,g/86);for(let u=0;u<p.length;u++)o.fillText(p[u],53,43+1548/g+86*u,88)}else r<32?o.drawImage(i[r-24],0,0,256,256):r<48?(o.clearRect(0,0,256,256),r===32?(o.fillStyle=c,o.beginPath(),o.arc(128,128,117,0,Math.PI*2),o.fill(),o.drawImage(e,26,65,209,130)):r<40?o.drawImage(i[r-33],14,14,228,228):(o.fillStyle=l,o.fillRect(13,39,230,174),o.fillStyle=f,o.font='italic 800 144px "Barlow Condensed"',o.fillText(String(88-r),128,122))):As(o,r-48);return n});for(let s=0;s<8;s++){let r=document.createElement("canvas");r.width=r.height=256,r.getContext("2d").drawImage(a,0,s*256,256,256,0,0,256,256),t.push(r)}if(t.push(...tr()),t.length!==hi)throw Error("Unexpected portrait offset");for(let s=0;s<4;s++)t.push(Bt());if(t.push(...er()),Number(t.length)!==144)throw Error("Unexpected crowd plate offset "+t.length);return t.push(...Va()),t}var Es=[d.x,d.y,d.z,d.age,d.speed,d.vy,d.lean,d.balance,d.effort,d.squash,d.bail,d.airtime,d.thrust,d.recoil_x,d.recoil_y,d.recoil_z,d.grade_x,d.grade_z],Rs=[d.yaw,d.travel,d.stride,d.spin,d.flip],zi=class{before=new Float32Array(ke);frame=new Float32Array(ke);ready=!1;capture(e){this.before.set(e),this.ready=!0}present(e,i){let t=this.before,s=this.frame;if(s.set(e),!this.ready||i>=1||Math.abs(e[d.age]-t[d.age])>.014||Math.abs(e[d.x]-t[d.x])>2||Math.abs(e[d.y]-t[d.y])>2||Math.abs(e[d.z]-t[d.z])>2)return s;let r=1-Math.max(0,i);for(let o of Es)s[o]+=(t[o]-s[o])*r;for(let o of Rs){let l=t[o]-s[o];l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),s[o]+=l*r}let n=s[d.wheel_angle]-t[d.wheel_angle];return s[d.wheel_angle]-=(n<0?n+Math.PI*2:n)*r,t[d.mode]===s[d.mode]?s[d.blend]+=(t[d.blend]-s[d.blend])*r:s[d.from_yaw]=t[d.yaw]-s[d.yaw],t[d.trick]===s[d.trick]&&t[d.trick_left]>=s[d.trick_left]&&(s[d.trick_left]+=(t[d.trick_left]-s[d.trick_left])*r),s}},Ot=class{next=0;cap=-1;reset(){this.cap=-1}due(e,i){if(!i)return this.cap=0,!0;let t=1e3/i;return(this.cap!==i||e-this.next>t*2)&&(this.next=e,this.cap=i),e+.45<this.next?!1:(this.next+=Math.max(1,Math.floor((e+.45-this.next)/t)+1)*t,!0)}};var Se={jump:{title:"Jump / double jump",key:"Space",label:"Space",pad:0,touch:"Jump",bit:1},grab:{title:"Grab",key:"KeyJ",label:"J",pad:2,touch:"Grab",bit:32,alt:["KeyZ","Digit1"]},spin:{title:"Spin",key:"KeyK",label:"K",pad:1,touch:"Spin",bit:64,alt:["KeyX","Digit2"]},flip:{title:"Flip",key:"KeyL",label:"L",pad:3,touch:"Flip",bit:128,alt:["KeyC","Digit3"]},special:{title:"Special",key:"KeyI",label:"I",pad:5,touch:"Pro",bit:256,alt:["KeyV","Digit4"]},boost:{title:"Hold to boost",key:"ShiftLeft",label:"Shift",pad:7,touch:"Boost",bit:2,alt:["ShiftRight"]},slide:{title:"Slide and drift",key:"KeyQ",label:"Q",pad:4,touch:"Slide",bit:4},manual:{title:"Manual",key:"KeyF",label:"F",pad:6,touch:"Manual",bit:8},grind:{title:"Hold for rail assist",key:"KeyG",label:"G",pad:10,touch:"Grind",bit:16},map:{title:"Map",key:"KeyM",label:"M",pad:8,touch:"Minimap"},pause:{title:"Pause",key:"Escape",label:"Esc",pad:9,touch:"Menu"},reset:{title:"Respawn / retry",key:"KeyR",label:"R",pad:11,touch:"Reset"},remix:{title:"Remix / sketchbook",key:"KeyE",label:"E",pad:12,touch:"Remix"},story:{title:"Story call / current job",key:"Enter",label:"Enter",pad:13,touch:"Job card"},gate:{title:"Place a route gate",key:"KeyP",label:"P",pad:13,touch:"+ Gate"},previous:{title:"Previous track",key:"BracketLeft",label:"[",pad:14,touch:"Radio"},next:{title:"Next track",key:"BracketRight",label:"]",pad:15,touch:"Radio"}},ft={},Sa=new Uint16Array(16),Wt=[];for(let a of Object.values(Se))if(a.bit){for(let e of[a.key,...a.alt??[]])ft[e]=a.bit;Sa[a.pad]=a.bit}else Wt[a.pad]||(Wt[a.pad]=a.key);var Ps=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],Cs=["M8 7h8v10H8zM12 4h8v10h-2","M5 7h14M5 12h14M5 17h14"];function J(a){let e=Ps[a],i=n=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+n+"</svg>",t=a<4?"face":a<6?"bumper":a<8?"trigger":a<10?"system":a<12?"stick":"cross",s=e;if(t==="system"&&(s=i('<path d="'+Cs[a-8]+'"/>')),t==="cross"){let n=[0,180,270,90][a-12];s=i('<g transform="rotate('+n+' 12 12)"><path d="M8.5 8.5V2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7Z" fill="#323346" stroke="#f9f9ff" stroke-width="1.2"/><path d="M10 4h4v5h-4Z" fill="#ffeb16" stroke="#ffeb16"/></g>')}let r=a>=12?"D-pad "+e.toLowerCase():e;return'<span class="xb '+t+" xb-"+e+'" aria-label="'+r+'" title="'+r+'">'+s+"</span>"}var Ri=(a,e)=>{let i=Se[a];return e==="xbox"?J(i.pad):e==="touch"?"<strong>"+i.touch+"</strong>":"<kbd>"+i.label+"</kbd>"},de=(a,e)=>"<span>"+J(a)+" "+e+"</span>",j=(a,e)=>(a&1<<e)!==0;function Ai(a,e,i=.15,t=1){let s=Math.hypot(a,e);if(!Number.isFinite(s)||s<=i)return{x:0,y:0};let r=Math.pow(Math.min(1,(s-i)/(1-i)),t)/s;return{x:a*r,y:e*r}}function La(){return{id:-1,bits:0,edge:0,released:0,x:0,y:0,rx:0,ry:0,lt:0,rt:0,dx:0,dy:0,dt:0}}var Ei=class{value=La();repeat=0;direction=0;active=!1;moved=!1;unplugged=!1;dead=.15;poll(e,i){this.unplugged=this.active&&!e.some(x=>x?.connected&&x.index===this.value.id);let t,s=-1;for(let x of e){if(!x?.connected||x.buttons.length<4)continue;let w=(x.buttons.some(S=>S.pressed||S.value>.33)||x.axes.slice(0,4).some(S=>Math.abs(S)>this.dead+.05)?4:0)+(x.index===this.value.id?2:0)+(x.mapping==="standard"?1:0);w>s&&(t=x,s=w)}if(this.moved=!1,this.active=!!t,!t){this.repeat=this.direction=0,this.value=La();return}let r=this.value.id===t.index?this.value:La(),n=Ai(t.axes[0]||0,t.axes[1]||0,this.dead,1.17),o=Ai(t.axes[2]||0,t.axes[3]||0,this.dead,1.42),l=0;for(let x=0;x<Math.min(16,t.buttons.length);x++){let L=t.buttons[x];(L.pressed||L.value>(j(r.bits,x)?.19:.34))&&(l|=1<<x)}let c=l&~r.bits,f=+j(l,15)-+j(l,14),p=+j(l,13)-+j(l,12),g=f||(!p&&Math.abs(n.x)>.53?Math.sign(n.x):0),u=p||(!f&&Math.abs(n.y)>.53?Math.sign(n.y):0),y=p||!f&&Math.abs(n.y)>Math.abs(n.x)?2*u:g,h=0,b=0;this.repeat-=i,y&&(!this.direction||y!==this.direction||this.repeat<=0)&&(h=Math.abs(y)===1?y:0,b=y===2?1:y===-2?-1:0,this.repeat=this.direction===y?.094:.317),this.direction=y;let v=Math.max(Math.abs(r.x-n.x),Math.abs(r.y-n.y),Math.abs(r.rx-o.x),Math.abs(r.ry-o.y));return this.moved=!!c||v>.026&&Math.max(Math.hypot(n.x,n.y),Math.hypot(o.x,o.y))>.055,this.value={id:t.index,bits:l,edge:c,released:r.bits&~l,x:n.x,y:n.y,rx:o.x,ry:o.y,lt:t.buttons[6]?.value??0,rt:t.buttons[7]?.value??0,dx:h,dy:b,dt:i},t}};var St={push:{name:"Push",key:"KeyW",axis:"\u2191"},left:{name:"Turn left",key:"KeyA",axis:"\u2190"},brake:{name:"Brake",key:"KeyS",axis:"\u2193"},right:{name:"Turn right",key:"KeyD",axis:"\u2192"}},qt=["jump","grab","spin","flip","special","slide","manual","grind","boost","reset"],it=["push","brake","left","right",...qt,"remix","map"],za=a=>Object.hasOwn(St,a),Ci=a=>za(a)?St[a].name:Se[a].title,Pi=it.map(a=>za(a)?St[a].key:Se[a].key),Vt=qt.map(a=>Se[a].pad),sr=new Map;for(let a of qt){let e=Se[a];if("alt"in e)for(let i of e.alt)sr.set(i,e.key)}var ut=()=>({keys:Pi.slice(),pad:Vt.slice()}),nr={Space:"Space",ShiftLeft:"Shift",Backquote:"`",Minus:"\u2212",Equal:"=",Backslash:"\\",Semicolon:"Semi",Quote:"'",Comma:",",Period:".",Slash:"/",NumpadAdd:"Pad +",NumpadSubtract:"Pad \u2212",NumpadMultiply:"Pad \xD7",NumpadDivide:"Pad \xF7",NumpadDecimal:"Pad ."},Ta=a=>nr[a]??a.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Pad "),or=a=>typeof a=="string"&&(Object.hasOwn(nr,a)||/^(Key[ACDEFGIJKLMQRSVWXYZ]|Digit[0-9]|Numpad[0-9])$/.test(a));function lr(a){if(!a||typeof a!="object")return!1;let{keys:e,pad:i}=a;return Array.isArray(e)&&e.length===Pi.length&&new Set(e).size===e.length&&e.every(or)&&Array.isArray(i)&&i.length===Vt.length&&new Set(i).size===i.length&&i.every(t=>Vt.includes(t))}function rr(a,e,i){let t=a.indexOf(i),s=a.slice();return t>=0&&(s[t]=a[e]),s[e]=i,s}var Lt=class{constructor(e=ut()){this.data=e;Pi.forEach((i,t)=>this.codes.set(e.keys[t],i));for(let[i,t]of sr)this.codes.has(i)||this.codes.set(i,t);for(let i=0;i<16;i++)this.buttons[i]=i;e.pad.forEach((i,t)=>{this.buttons[i]=Vt[t]})}data;codes=new Map;buttons=new Uint8Array(16);code(e){let i=e==="ShiftRight"?"ShiftLeft":e;return this.codes.get(i)??(Pi.includes(i)?"":i)}key(e){return Ta(this.data.keys[it.indexOf(e)])}keys(e){let i=this.key(e);if(za(e))return i;let t=Se[e];if(!("alt"in t))return i;let s=t.alt.find(r=>r!=="ShiftRight"&&!r.startsWith("Digit")&&this.code(r)===t.key&&Ta(r)!==i);return s?i+" / "+Ta(s):i}pad(e){let i=qt.indexOf(e);return i===-1?Se[e].pad:this.data.pad[i]}prompt(e,i){return i==="xbox"?J(this.pad(e)):i==="keyboard"&&it.includes(e)?"<kbd>"+this.key(e)+"</kbd>":Ri(e,i)}direction(e){return"<kbd>"+this.key(e)+"</kbd>"}movement(e){if(e==="xbox")return J(10);if(e==="touch")return"Stick";let i=["push","left","brake","right"].map(t=>this.key(t));return"<kbd>"+i.join(i.every(t=>t.length===1)?"":" ")+"</kbd>"}assign(e,i){if(typeof i=="string"){let t=i==="ShiftRight"?"ShiftLeft":i;if(or(t))return{...this.data,keys:rr(this.data.keys,it.indexOf(e),t)}}else{let t=qt.indexOf(e);if(t!==-1&&Vt.includes(i))return{...this.data,pad:rr(this.data.pad,t,i)}}}};var Aa=480,_i=class{edges=[];get first(){return this.edges[0]}get pressed(){return this.first?.bits??0}push(e,i,t){if(!e)return;let s=this.edges.at(-1);if(!s||s.bits&e||s.bits&Aa&&e&Aa){this.edges.length<6&&this.edges.push({bits:e,gas:i,turn:t});return}e&(Aa|4)&&(s.bits&4&&s.gas<-.62||(s.gas=i),s.turn=t),s.bits|=e}brake(e,i){if(e>=-.62)return;let t=this.edges.at(-1);t&&t.bits&4&&t.gas>=-.62&&(t.gas=e,t.turn=i)}consume(){this.edges.length&&this.edges.shift()}clear(){this.edges.length=0}};var cr=a=>Math.max(-1,Math.min(1,a)),$s="input,select,textarea,[contenteditable=true]",Ea=a=>a.pointerType==="touch"||a.pointerType==="pen"?"touch":"keyboard",dr=a=>Math.min(.64,Math.max(-.42,a)),hr=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Ds(){try{return navigator.getGamepads?.()??[]}catch{return[]}}var $i=class{constructor(e,i){this.canvas=e;let t={signal:i};window.addEventListener("keydown",c=>{if(c.metaKey||c.ctrlKey||c.altKey)return;this.using("keyboard");let f=this.isMenu();if(f&&this.captureKey){c.preventDefault(),c.stopImmediatePropagation(),c.repeat||this.captureKey(c.code);return}let p=f?c.code:this.layout.code(c.code);if(p){if((c.code==="F11"||c.code==="F3")&&c.preventDefault(),f&&c.target instanceof HTMLElement){if(c.target.matches($s)&&c.code!=="Escape"||(c.code==="Enter"||c.code==="Space")&&c.target.matches("button,a,summary"))return;c.code.startsWith("Arrow")&&c.preventDefault()}!f&&(hr.has(p)||ft[p]||p==="Tab"||p==="Enter")&&c.preventDefault(),(!c.repeat||f&&p.startsWith("Arrow"))&&(this.unlock(),this.command(p),!f&&!this.isMenu()&&(this.keys.has(p)||this.push(ft[p]),this.keys.add(p),hr.has(p)&&this.sampleAxes()))}},t),window.addEventListener("keyup",c=>this.keys.delete(this.layout.code(c.code)),t),window.addEventListener("blur",()=>this.clear(),t);let s=-1;window.addEventListener("pointerdown",c=>{this.gamepad&&this.isMenu()?s=c.pointerId:this.using(Ea(c)),this.unlock()},{...t,capture:!0});let r=c=>{if(c.pointerId!==s)return;s=-1;let f=Ea(c);window.setTimeout(()=>{i.aborted||this.using(f)},0)};window.addEventListener("pointerup",r,{...t,capture:!0}),window.addEventListener("pointercancel",()=>{s=-1},t);let n=0,o=0;e.addEventListener("pointerdown",c=>{this.isMenu()||this.pointer!==-1||(e.focus({preventScroll:!0}),e.setPointerCapture(c.pointerId),this.pointer=c.pointerId,n=c.clientX,o=c.clientY,c.button===1&&(c.preventDefault(),this.middle=!0,this.push(1)))},t),e.addEventListener("contextmenu",c=>c.preventDefault(),t),e.addEventListener("pointermove",c=>{if(this.isMenu()||c.pointerId!==this.pointer)return;this.using(Ea(c));let f=c.clientX-n,p=c.clientY-o;n=c.clientX,o=c.clientY;let g=c.pointerType!=="mouse";g||c.buttons&2?(this.orbit+=f*(g?4.7/Math.max(320,e.clientWidth):.0053)*this.sensitivity,this.orbitTime=.42):this.look+=f*.0049*this.sensitivity,this.tilt=dr(this.tilt+(this.invert?-1:1)*p*(g?1.12/Math.max(240,e.clientHeight):.0033))},t);let l=c=>{c.pointerId===this.pointer&&(this.pointer=-1,this.middle=!1)};for(let c of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(c,l,t);e.addEventListener("wheel",c=>{this.isMenu()||c.ctrlKey||(this.using("keyboard"),c.preventDefault(),this.zoom=Math.min(2,Math.max(-1.5,this.zoom+Math.sign(c.deltaY)*.3)))},{...t,passive:!1})}canvas;keys=new Set;touch=new Map;buttons=new Map;reader=new Ei;layout=new Lt;captureKey;device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard";held=0;gas=0;turn=0;look=0;orbit=0;tilt=0;orbitTime=0;zoom=0;joyX=0;joyY=0;pointer=-1;stickId=-1;invert=!1;sensitivity=1;turnRate=1;vibration=!0;autoPush=!1;cruising=!1;isMenu=()=>!1;tracing=()=>!1;command=()=>{};navigate=()=>{};deviceChange=()=>{};disconnected=()=>{};unlock=()=>{};priorPad=0;padSuppress=0;queued=new _i;get pending(){return this.queued.first}get pressed(){return this.queued.pressed}middle=!1;actuator;resetStick=()=>{};get gamepad(){return this.device==="xbox"}get orbiting(){return this.pointer>=0||this.orbitTime>0}using(e){this.device!==e&&(e!=="touch"&&(this.cruising=!1),this.device=e,this.deviceChange(e))}sampleAxes(){let{x:e,y:i}=this.reader.value,t=(r,n)=>+(this.keys.has(r)||this.keys.has(n));this.turn=cr((t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+(this.gamepad?e:0)+this.joyX)*this.turnRate);let s=this.device==="touch"&&this.autoPush&&this.cruising&&this.joyY>=-.06?1:this.joyY;this.gas=cr(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-(this.gamepad?i:0)+s),this.queued.brake(this.gas,this.turn)}push(e){e&&(this.sampleAxes(),this.queued.push(e,this.gas,this.turn))}consume(){this.queued.consume()}touchButton(e,i){let t=(r,n,o)=>{let l=this.buttons.get(r);l!==n&&(this.touch.set(r,o),this.buttons.set(r,n),l&&![...this.buttons.values()].includes(l)&&l.classList.remove("held"),this.push(ft[o]),n.classList.add("held"))};e.addEventListener("pointerdown",r=>{this.isMenu()||(r.preventDefault(),e.setPointerCapture(r.pointerId),t(r.pointerId,e,i))}),e.addEventListener("pointermove",r=>{if(!this.touch.has(r.pointerId))return;let n=document.elementFromPoint(r.clientX,r.clientY)?.closest("[data-touch]");n?.dataset.touch&&t(r.pointerId,n,n.dataset.touch)});let s=r=>{if(!this.touch.has(r.pointerId))return;let n=this.buttons.get(r.pointerId);this.touch.delete(r.pointerId),this.buttons.delete(r.pointerId),n&&![...this.buttons.values()].includes(n)&&n.classList.remove("held")};for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,s)}joystick(e){let i=e.firstElementChild,t=r=>{let n=e.getBoundingClientRect(),o=(r.clientX-n.x-n.width*.5)/(n.width*.36),l=(r.clientY-n.y-n.height*.5)/(n.height*.36),c=Ai(o,-l,.088,1.08);this.joyX=c.x,this.joyY=c.y,this.autoPush&&(c.y>.26&&(this.cruising=!0),c.y<-.16&&(this.cruising=!1)),this.sampleAxes();let f=Math.max(1,Math.hypot(o,l));i.style.transform="translate("+o/f*n.width*.296+"px,"+l/f*n.height*.296+"px)"};e.onpointerdown=r=>{this.stickId!==-1||this.isMenu()||(r.preventDefault(),this.stickId=r.pointerId,e.setPointerCapture(r.pointerId),t(r),e.classList.add("engaged"))},e.onpointermove=r=>{r.pointerId===this.stickId&&t(r)},this.resetStick=()=>{this.stickId=-1,this.joyX=this.joyY=0,i.style.transform="",e.classList.remove("engaged")};let s=r=>{r.pointerId===this.stickId&&this.resetStick()};e.onpointerup=e.onpointercancel=e.onlostpointercapture=s}poll(e){if(document.hidden)return;let i=this.reader.poll(Ds(),e),t=this.reader.value;if(this.actuator=i?.vibrationActuator,this.reader.unplugged&&this.gamepad){this.clear(),this.using(matchMedia("(pointer:coarse)").matches?"touch":"keyboard"),this.disconnected();return}this.reader.moved&&(this.using("xbox"),this.unlock()),this.padSuppress&=t.bits;let s=t.bits&~this.padSuppress;if(this.isMenu()){this.priorPad=0,i&&this.gamepad&&this.navigate(t);return}let n=0,o=0;if(i&&this.gamepad){for(let l=0;l<16;l++){let c=this.layout.buttons[l];if(j(s,l)&&(o|=Sa[c]),!(!Wt[c]||!j(t.edge&s,l))&&(this.command(c===13&&this.tracing()?"KeyP":Wt[c]),this.isMenu()))return}(t.rx||t.ry)&&(this.orbit+=t.rx*e*3.44*this.sensitivity,this.tilt=dr(this.tilt+t.ry*e*1.28*this.sensitivity*(this.invert?-1:1)),this.orbitTime=.41),this.push(o&~this.priorPad)}this.priorPad=o;for(let l of this.keys)n|=ft[l]||0;for(let l of this.touch.values())n|=ft[l]||0;this.held=n|o|(this.middle?1:0),this.sampleAxes(),this.orbitTime=Math.max(0,this.orbitTime-e),this.orbiting||(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit))*Math.exp(-e*5.2),this.tilt*=Math.exp(-e*4.7))}rumble(e,i){if(!(!this.gamepad||!this.vibration||!this.actuator?.playEffect))try{this.actuator.playEffect("dual-rumble",{duration:i,startDelay:0,strongMagnitude:e*.7,weakMagnitude:e})?.catch(()=>{})}catch{}}clear(){this.keys.clear(),this.touch.clear();for(let e of this.buttons.values())e.classList.remove("held");this.buttons.clear(),this.resetStick(),this.held=this.gas=this.look=this.turn=this.priorPad=this.orbitTime=0,this.pointer=-1,this.queued.clear(),this.cruising=!1,this.middle=!1,this.padSuppress=this.reader.value.bits}};var K=(a,e,i)=>Math.min(i,Math.max(e,a)),Tt=(a,e,i,t)=>a+(e-a)*(1-Math.exp(-i*t)),Ra=a=>Math.atan2(Math.sin(a),Math.cos(a));function zt(a,e,i,t,s,r,n,o,l){for(let f=0;f<e;f+=8){let p=a[f];if(p!==1&&p!==2&&p!==4&&p!==6)continue;let g=i-a[f+1],u=s-a[f+3],m=t-a[f+2],y=a[f+4],h=a[f+5],b=a[f+6];if(Math.abs(g)>y*.5+.124+l||Math.abs(u)>b*.5+.124+l||m+Math.min(0,n*l)>h*.5+.124||m+Math.max(0,n*l)<-h*.5-.124)continue;let v=0,x=l;for(let L=0;L<3;L++){let w=L===0?g:L===1?m:u,S=L===0?r:L===1?n:o,I=a[f+4+L]*.5+.124;if(Math.abs(S)<1e-6){if(Math.abs(w)>I){x=-1;break}}else{let B=(-I-w)/S,P=(I-w)/S;if(B>P){let k=B;B=P,P=k}if(v=Math.max(v,B),x=Math.min(x,P),v>x)break}}if(!(v>x)){if(p===2||p===4){let L=a[f+7]%4,w=.5+(L===0?-u/b:L===1?g/y:L===2?u/b:-g/y),S=L===0?-o/b:L===1?r/y:L===2?o/b:-r/y,I=B=>{let P=K(w+S*B,0,1);return h*((p===2?P:P*P)-.5)+.124};if(I(v)<m+n*v){let B=(1-w)/S;if(B>v&&B<x&&I(B)>=m+n*B&&(x=B),I(x)<m+n*x)continue;for(let P=0;P<9;P++){let k=(v+x)*.5;I(k)>=m+n*k?x=k:v=k}}}v<.001&&x<l||(l=Math.min(l,Math.max(.126,v-.071)))}}return l}function Is(a,e,i,t,s,r){let n=t-a[32],o=s-a[33],l=r-a[34],c=0;for(let f=0;f<i*8;f+=8){if(e[f]!==7)continue;let p=a[32]-e[f+1],g=a[33]-e[f+2],u=a[34]-e[f+3],m=e[f+4]*.5,y=e[f+5]*.5,h=e[f+6]*.5,b=Math.max(Math.abs(p)-m,Math.abs(g)-y,Math.abs(u)-h);if(b>12)continue;let v=b;for(let x=.125;x<=1;x+=.125)v=Math.min(v,Math.max(Math.abs(p+n*x)-m,Math.abs(g+o*x)-y,Math.abs(u+l*x)-h));c=Math.max(c,K((.9-v)*1.55,0,1)+K((1.26-b)*1.32,0,2.5))}a[52]=t,a[53]=s,a[54]=r,a[55]=c}var Di=class{lift=0;bias=0;eye=0;yaw=0;y=0;arm=4.85;boost=0;grade=0;first=!0;fov=66;reduced=!1;update(e,i,t,s,r=e.rider){let n=r[d.speed],o=this.first||t>.5;this.first=!1;let l=r[d.yaw]+i.orbit,c=t*(i.orbiting?14:this.reduced?6.9:8.9),f=Ra(l-this.yaw)*(1-Math.exp(-t*(i.orbiting?26:this.reduced?11:14.7)));this.yaw=o?l:this.yaw+K(f,-c,c);let p=this.yaw,g=r[d.y]+r[d.recoil_y];this.y=o?g:Tt(this.y,g,r[d.vy]<0?12:16,t),this.boost=Tt(this.boost,r[d.boosted],7,t);let u=4.85+i.zoom+n*.035+this.boost*.36+(s<1?1.19:0),m=-Math.sin(p),y=Math.cos(p),h=r[d.mode]===1||r[d.mode]===3||this.reduced?0:K(-m*r[d.grade_x]-y*r[d.grade_z],-.5,.5);this.grade=o?h:Tt(this.grade,h,7,t);let b=g+1.2,v=r[d.x]+r[d.recoil_x],x=r[d.z]+r[d.recoil_z],L=.209+i.tilt-this.grade*.255+(this.y+1.26-b)/u,w=e.world,S=e.count*8,I=o?0:Tt(this.lift,0,5,t),B=o?0:Tt(this.bias,0,5,t),P=Math.max(-.155,L+I),k=B,z=-Math.sin(p+k),A=Math.cos(p+k),$=zt(w,S,v,b,x,z,P,A,u);if($<u-.18){let N=P,U=$;for(let V of[.08,.18,.31,.49,.7,.93,1.19,1.49]){if(u-3.32*V<=U)break;for(let W of[-1,1]){let se=B+V*W;if(Math.abs(se)>1.55)continue;let ae=zt(w,S,v,b,x,-Math.sin(p+se),N,Math.cos(p+se),u),ue=ae-3.32*V-.46*Math.abs(se);ue>U+.045&&(k=se,$=ae,U=ue)}}if(k!==B){let V=B,W=k;for(let se=0;se<6;se++){let ae=(V+W)*.5;zt(w,S,v,b,x,-Math.sin(p+ae),N,Math.cos(p+ae),u)>=$?W=ae:V=ae}k=W,U=$-3.32*Math.abs(k-B)-.46*Math.abs(k)}let Q=$;for(let V of[.06,-.098,.34,.49,.68,.89,1.06,1.28,1.52]){let W=zt(w,S,v,b,x,z,V,A,u);W-Math.abs(V-N)*3.1>U+.04&&(Q=W,P=V,U=W-Math.abs(V-N)*3.1)}if(P!==N){k=B,$=Q;let V=P,W=N;for(let se=0;se<6;se++){let ae=(V+W)*.5;zt(w,S,v,b,x,z,ae,A,u)>=$?V=ae:W=ae}P=V}else z=-Math.sin(p+k),A=Math.cos(p+k)}$=Math.min($,u*Math.sqrt((1+L*L)/(1+P*P))),this.bias=k,this.lift=P-L,this.arm=o?$:Math.min($,Tt(this.arm,$,8,t));let X=b+P*this.arm,oe=t*Math.max(Math.abs(r[d.vy])+5,20),ee=o?X:K(X,this.eye-oe,this.eye+oe);if(ee!==X){let N=!1;for(let U of[0,.55,-.48]){let Q=b+U,V=(ee-Q)/this.arm;if(zt(w,S,v,Q,x,z,V,A,this.arm)>=this.arm){N=!0;break}}N||(ee=X)}this.eye=ee;let xe=Math.atan2(ee-this.y-1.33,this.arm+1.28)+.022+.019*K(-r[d.vy]/10,0,1),he=Math.atan2(ee-g-.99,this.arm),C=he+(xe-he)*K((this.arm-1.1)/2.8,0,1),T=(this.fov+(this.reduced?0:K(n*.32,0,8)+this.boost*5))*.01745329,_=e.frame(v+z*this.arm,ee,x+A*this.arm,p+k,C,s,T,36);return Is(_,w,e.count,v,g+1,x),_}};function fr(a,e,i,t){let s=e*a[3]+i*a[7]+t*a[11]+a[15],r=(e*a[0]+i*a[4]+t*a[8]+a[12])/s,n=(e*a[1]+i*a[5]+t*a[9]+a[13])/s;return{x:.5+r*.5,y:.5-n*.5,w:s}}var ur=[{id:0,x:0,z:0,markers:[{id:0,x:8.62,y:.12,z:90,kind:10,turn:3},{id:1,x:-62,y:5.58,z:8.84,kind:10,turn:0},{id:2,x:61,y:5.56,z:-41.96,kind:10,turn:0},{id:0,x:0,y:1.65,z:62,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:1.51,z:58,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.37,z:54,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.23,z:50,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.09,z:46,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-66.2,y:5.58,z:14.4,kind:12,turn:1},{id:16,x:64.57,y:5.56,z:-40.56,kind:12,turn:1},{id:17,x:114,y:.16,z:-76,kind:12,turn:1}]},{id:1,x:0,z:-288,markers:[{id:0,x:-9.37,y:0,z:94,kind:10,turn:1},{id:1,x:-66,y:6,z:10.04,kind:10,turn:0},{id:2,x:62,y:8.8,z:-61.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-70.2,y:6,z:15.6,kind:12,turn:1},{id:16,x:65.57,y:8.8,z:-60.56,kind:12,turn:1},{id:17,x:0,y:6,z:-5,kind:12,turn:1}]},{id:2,x:-288,z:0,markers:[{id:0,x:-7.98,y:0,z:91,kind:10,turn:1},{id:1,x:-76,y:4.52,z:106.04,kind:10,turn:0},{id:2,x:8.45,y:6.08,z:-86.96,kind:10,turn:0},{id:0,x:0,y:3.04,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:3.04,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:3.04,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:4.02,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:4.94,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-80.2,y:4.52,z:111.6,kind:12,turn:1},{id:16,x:12.02,y:6.08,z:-85.56,kind:12,turn:1},{id:17,x:20,y:5.48,z:15,kind:12,turn:1}]},{id:3,x:-288,z:-576,markers:[{id:0,x:5.4,y:.12,z:97,kind:10,turn:3},{id:1,x:-63,y:7.1,z:-10.96,kind:10,turn:0},{id:2,x:63,y:7.1,z:-97.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-67.2,y:7.1,z:-5.4,kind:12,turn:1},{id:16,x:66.57,y:7.1,z:-96.56,kind:12,turn:1},{id:17,x:0,y:7.1,z:-82.8,kind:12,turn:1}]},{id:4,x:-288,z:-288,markers:[{id:0,x:.34,y:0,z:126,kind:10,turn:1},{id:1,x:-57,y:4.8,z:87.04,kind:10,turn:0},{id:2,x:2,y:8.58,z:-64.96,kind:10,turn:0},{id:0,x:0,y:2.43,z:56,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:2.16,z:50.5,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:1.89,z:45,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:1.62,z:39.5,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:1.35,z:34,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-61.2,y:4.8,z:92.6,kind:12,turn:1},{id:16,x:5.57,y:8.58,z:-63.56,kind:12,turn:1},{id:17,x:-105,y:8.58,z:39,kind:12,turn:1}]},{id:5,x:288,z:-288,markers:[{id:0,x:-3.77,y:0,z:93,kind:10,turn:1},{id:1,x:-56,y:6.26,z:19.04,kind:10,turn:0},{id:2,x:56,y:6.26,z:-47.96,kind:10,turn:0},{id:0,x:0,y:0,z:63,kind:11,turn:1},{id:5,x:-36,y:0,z:70,kind:11,turn:1},{id:10,x:36,y:0,z:-106,kind:11,turn:1},{id:1,x:0,y:0,z:59,kind:11,turn:1},{id:6,x:-36,y:0,z:51,kind:11,turn:1},{id:11,x:36,y:0,z:-89,kind:11,turn:1},{id:2,x:0,y:0,z:55,kind:11,turn:1},{id:7,x:-36,y:0,z:32,kind:11,turn:1},{id:12,x:36,y:0,z:-72,kind:11,turn:1},{id:3,x:0,y:0,z:51,kind:11,turn:1},{id:8,x:-36,y:0,z:13,kind:11,turn:1},{id:13,x:36,y:0,z:-55,kind:11,turn:1},{id:4,x:0,y:0,z:47,kind:11,turn:1},{id:9,x:-36,y:0,z:-6,kind:11,turn:1},{id:14,x:36,y:0,z:-38,kind:11,turn:1},{id:15,x:-60.2,y:6.26,z:24.6,kind:12,turn:1},{id:16,x:59.57,y:6.26,z:-46.56,kind:12,turn:1},{id:17,x:36.2,y:6.26,z:24,kind:12,turn:1}]},{id:6,x:0,z:-576,markers:[{id:0,x:8.87,y:16,z:84,kind:10,turn:3},{id:1,x:-84,y:16,z:-2.96,kind:10,turn:0},{id:2,x:84,y:16,z:-89.96,kind:10,turn:0},{id:0,x:0,y:16,z:81,kind:11,turn:1},{id:5,x:86.86,y:16,z:70,kind:11,turn:1},{id:10,x:-87,y:16,z:-95,kind:11,turn:1},{id:1,x:0,y:16,z:76.9,kind:11,turn:1},{id:6,x:86.86,y:16,z:51,kind:11,turn:1},{id:11,x:-87,y:16,z:-78,kind:11,turn:1},{id:2,x:0,y:16,z:72.8,kind:11,turn:1},{id:7,x:86.86,y:16,z:32,kind:11,turn:1},{id:12,x:-87,y:16,z:-61,kind:11,turn:1},{id:3,x:0,y:16,z:68.7,kind:11,turn:1},{id:8,x:86.86,y:16,z:13,kind:11,turn:1},{id:13,x:-87,y:16,z:-44,kind:11,turn:1},{id:4,x:0,y:16,z:64.6,kind:11,turn:1},{id:9,x:86.86,y:16,z:-6,kind:11,turn:1},{id:14,x:-87,y:16,z:-27,kind:11,turn:1},{id:15,x:-88.2,y:16,z:2.6,kind:12,turn:1},{id:16,x:87.57,y:16,z:-88.56,kind:12,turn:1},{id:17,x:0,y:16,z:-84,kind:12,turn:1}]}];var At=[["Permission to loiter",0,[[9,"First light","They put a price on sitting in the square. We\u2019re throwing a free festival there. First I need someone fast. Follow my yellow stars.","Fast enough. Welcome to the Night Shift. Your uniform is whatever you wore today."],[0,"Still warm","Mr. Sol says his rolls used to reach the other end of the market warm. That was before the detour. Try the tram cut.","One bag of hot rolls, delivered. He paid us in keys to the old sound booth."],[9,"Fresh coat","The ad panels eat a whole block of power. My paint wand can put that juice into a light rail. Hit the wall by the awning.","That glow is yours. The rail it powers is public property. Try it at speed."],[3,"Borrowed air","The council\u2019s new footbridge has no stairs. Good thing somebody built a ramp out of pastry trays.","Perfect. Now I know exactly how many trays to quietly replace."],[9,"Second story","Get the tea sellers upstairs. Their lift\u2019s been out since April. The switch is that blank panel over the market stairs.","I just passed a table setting itself on the roof. They move fast up here."],[4,"No standing","CIVIC sent a meter drone to fine us for standing still. I think I see a loophole.","It printed a receipt for zero minutes. Frame that."],[0,"Open late","One last wall before Lowlight gets its power back. Link the three panels and call the stalls to order.","You can hear the shutters rolling up all the way to Neon Mile. That\u2019s our first stage."]]],["The last credit",1,[[2,"Free play","The arcade is going dark at midnight. The power company thinks the machines are decorative. Set off the sensors along the mile.","There. A whole block of perfectly functional decoration."],[8,"Breakfast rush","I got twelve eggs, no lids, and a line of hungry DJs. Keep the wheels down on landing.","Not a crack. I owe you an omelet and the password to the switchboard."],[2,"Extra life","The scoreboard used to carry neighborhood notices. Put something on there that isn\u2019t an ad for the scoreboard.","I left a free credit inside every machine. Especially the ones I broke."],[8,"Combo meal","I won a year of noodles in a trick contest once. Can you beat the house score? Keep your moves fresh.","You get the noodles. We\u2019ll take the sound system."],[2,"High score","My initials are still on a cabinet above Coin-op Square. The upper walkway gets you to the cabinet\u2019s old feed.","Look up. We just got our marquee back."],[8,"Attract mode","CIVIC wants to know why the arcade has a roof party permit for eight thousand. Give the scanner a tour.","It\u2019s still counting the queue. That buys us until tomorrow."],[2,"All machines on","Follow the light network to the far panel. Let\u2019s give the premiere slot to the kids from the video club.","It\u2019s a ninety-minute film about a broken lift. Sold out twice."]]],["Salt in the wires",2,[[1,"The long weekend","You need a stage? There\u2019s a perfectly good one in the old ferry shed. Take the container line out to the locks.","That shed has more speakers than seats. Correct ratio."],[6,"Glass cargo","The projector glass is wrapped in three of my nicest shirts. You drop this, I\u2019ll be borrowing your jacket.","There\u2019s a giant picture on the side of a ship. And I\u2019m fully dressed."],[1,"Port of call","The dock crane still remembers its old signal flags. Tag the customs panel and we can swing over the fence.","That\u2019s the first crane dance in twenty years."],[6,"Sparks over water","My cousin welded that rail for the night shift. He says it\u2019ll sing if you ride it far enough.","That low C? That\u2019s the harbor. I recorded the lot."],[1,"Crate expectations","My old mixing board is behind the loading plaza. It draws so much power we need a second panel.","Faders work. One knob just says \u201Cweather.\u201D I\u2019ll leave that alone."],[6,"Inspection day","Apparently our speaker tower counts as an unregistered lighthouse. Lose the customs drone in the stacks.","Official finding? \u201CLighthouse moving too fast to inspect.\u201D"],[1,"Sound the horn","Fire all three dock signals. The tug crews promised a soundcheck you can feel through the concrete.","Two short blasts, one long. The harbor\u2019s on the bill."]]],["The borrowed river",4,[[3,"High water mark","Flood control cut the old channel out of the tourist map. Fine. Let\u2019s draw a new way in.","The line you just drew goes under city hall. Useful."],[11,"Map in a bottle","I found the reservoir plans inside a rolled-up poster. Bring them to the echo chamber before the next rinse.","Somebody circled the dry pipe in red crayon. An engineer after my own heart."],[3,"Pressure test","Wake the first sluice panel. Don\u2019t worry, it\u2019s been disconnected from the actual water since I was little.","Only a few drops. Counting that as a win."],[11,"Long division","That concrete runs a long way. How many metres can you carry on just the back wheels?","Those two tiny lines across the map are the best ones on it."],[3,"Reverb tank","I\u2019ve hung a microphone under the high platform. Reconnect it and try saying hello.","Listen. Hello from the other six districts."],[11,"Downstream","Inspection time. The scanner can handle water, but I bet it\u2019s never tried a handrail.","We\u2019ve added a scenic loop to its maintenance routine."],[3,"The echo room","Use the bank up the side of the dry tunnel. The roof has the last socket for a very, very long reverb.","And that\u2019s why the city will hear us without buying a single ad."]]],["Room to grow",3,[[5,"Green lane","CIVIC thinks our allotments are vacant roof space. Deliver a little evidence to the greenhouse.","Thirty kilos of tomatoes make a compelling argument."],[5,"Handle with soil","One small tree. One big hill. One courier who said they could do this without spilling dirt in my bag.","Look at those roots. They\u2019re holding on like you on that last turn."],[7,"Sun collector","Those blank screens reflect heat into the nursery. Give the sunlight somewhere else to go.","You just dropped the temperature six degrees. The peppers send their regards."],[5,"Wind pollination","Try six moves above the flower beds. My camera needs material for the plant club\u2019s new ident.","Best educational footage we\u2019ve ever had."],[7,"The canopy","That west roof used to be a dance floor. Turn on the lights under the trees and see who shows up.","Three grandmas with a box of records. We\u2019re in good hands."],[5,"Pruning season","A little flying lawn mower just mistook my braids for a hedge. Lead it away from the garden.","It\u2019s trimming the artificial grass at city hall. I hope it takes its time."],[7,"Full bloom","Every panel feeds a pump and a string of lights. Finish the east circuit to light the supper tables.","The whole block is eating together. Somebody saved you the corner piece."]]],["Platform Zero",5,[[4,"Signal check","There\u2019s a siding between lines two and three. Find the white signals and we can run a free festival shuttle.","Platform Zero. Not on the signs, very much on the ground."],[10,"Lost and found","I found a reel of station announcements. Get it through the yard. I want to hear the voices that used to work here.","That\u2019s my dad announcing a delay. He sounds so proud of it."],[4,"Private frequency","My antenna fits inside a ticket validator. Give the big wall some color and Prism FM gets another hill.","Hear that crackle? That\u2019s us getting past the ridge."],[10,"Two steel strings","Transfer across three different grinds. I\u2019ll catch the sound of each one and punch it into a loop.","Nothing keeps time like a city with somewhere to be."],[4,"Night service","They cut the stairs to the night platform. The rails above the tracks give us a second entrance.","Look at that. Trains full of people with nowhere urgent to be."],[10,"Fare evasion","The inspector drone thinks a trumpet needs its own seat. Get it away from the band.","We bought the trumpet a ticket. It\u2019s riding first class."],[4,"Last train running","Follow the lights up to the east platform. We\u2019ve got a train to catch and an entire garden to pick up.","Next stop, Cloudline. Please keep your arms, legs and bass guitars inside."]]],["Above the weather",6,[[7,"Head in the clouds","The towers were meant to stay empty until the rent went up. We\u2019ve already set the tables. Try the central span.","The views were free the whole time. Who knew?"],[7,"Kite mail","A hundred metres of very delicate ribbon. Keep it untangled on the way to the far deck.","The kids wrote their names on each metre. That kite belongs to everyone."],[11,"The sky switch","Cloudline has one very large light switch. I\u2019ve been using it to hang laundry. Mind the socks.","No more blinking \u201Cvacant\u201D sign. They can see we live here now."],[7,"Crosswind","Get a full chain up here. The wind off the water does half the work if you let it.","I counted the moves by the shadows on the roof."],[11,"The west anchor","We need a second line for the kite. The west anchor has a paint socket hiding behind the planters.","It\u2019s holding. Might even survive my sewing."],[7,"Flight plan","They sent a drone to check the airspace permit. Turns out we filed the kite as a very slow airplane.","It gave us clearance. For a spectacular landing, specifically."],[7,"Above the weather","Find the east socket. When all three lines hum, the kite will carry our signal across the bay.","From the waterfront to the roof. Every neighborhood is listening."]]]],pr=[[4,"Dead air","CIVIC bought every ad slot for the next hour. We can still carry the signal by hand. Start at the north deck.","The transmitter\u2019s in the arcade. The message is already getting out."],[1,"Open channels","The plaza has room for one more sound system. Get the master reel past the last scanner and down to the market.","The reel is on, the train is in, and the whole dock crew brought chairs."],[0,"Afterglow Circuit","Seven stages, one city, no guest list. Ride the line from the market back to the roof and bring the lights up together.","Tonight nobody bought a ticket to their own street. Tomorrow we do it again. See you on the roof."]],mr=[["Tea break","Lowlight loop","Roll delivery","Poster run","Awning hop","Old tram ghost","One long night","Ticket dodger","Tin roof tempo","Golden thread","Wheel deal","Balcony air","Market slides","Street press","Breakfast rush"],["Pinball alley","High contrast","Coin return","Arcade artist","Marquee mix","Scoreboard echo","Infinite credit","After hours","Power chord","Pink rail club","Perfect pair","Zero gravity","Tight change","Gacha hunt","Jackpot"],["Shipping lane","Heavy metal","Ship to shore","Dry paint","Pier pressure","Phantom freight","Bottomless bass","Fog horn","Anchor beat","Welded line","Stack attack","Longshore lift","Dock turn","Salvage rights","Crate sprint"],["Palm pilot","New leaves","Root delivery","The herb wall","Plant exchange","Shadow garden","Evergreen","Runaway mower","Petal pulse","Garden wire","Steady stem","Pollinator","Green drift","Find the fruit","Hot house"],["Water table","Pressure play","Bottle service","Stencil drain","Echo test","Tunnel vision","Overflow","Flood warning","Pipe organ","Steel lip","Dry wheels","Water wings","Bank shot","Loose change","Flash flood"],["Rail pass","Local hero","Express mail","Ticket art","Night train","Freight shadow","No stops","Control tower","Crossing bell","Platform line","Mind the gap","Air freight","Junction turn","Lost property","Bullet service"],["Sky lane","Air show","Balloon post","Cloud paint","Deck party","Kite shadow","Stratosphere","No fly zone","Wind chime","Handrail high","True north","Jet stream","Cloud carve","Solar search","Terminal speed"]];var Qt=["Circuit","Freestyle","Courier","Art expedition","Community revival","Ghost race","Endless Flow","Pursuit","Beat session","Skill line","Festival relay"],Pa=["Gates","Points","Grind metres","Manual metres","Wall metres","Slide metres","Seconds airborne","Boost metres","Moves in one chain","Air tricks","On-beat jumps","Vinyl chips","Top speed","Metres","Rail catches","Flow"];function Yt(a){let e=a.gates.length?a.kind===3||a.kind===4?"Visit and light "+a.gates.length+(a.gates.length===1?" mural":" murals"):"Pass "+a.gates.length+" gates in order":"",i=a.goal?Pa[a.goal]+" \xD7 "+a.target.toLocaleString("en-US"):"";return[e,i].filter(Boolean).join("  /  ")}var Ii=["Cut through the yellow stars. The next gate is blue. Jump or grind your own line between them.","Chain different tricks and land on both skates. Manuals keep your combo open on the pavement.","Bring the package through every gate. Three rough landings will break it.","Stand in the mint circle and use Remix. If the art is already up, skate into the circle to reconnect it.","Visit each marked wall and power it up. The rooftop sockets need you on the same level.","Beat the saved line. Your first ride sets the pace for your next run.","Keep one combo going. Link grinds, grabs and manuals before your score banks.","Stay away from the scanner. Walls, jumps and grinds shake off its signal.","Jump with the pulse. Aim for the beat when the outer ring touches the star.","Follow the goal counter. Any route through the city counts.","Follow the relay across district borders. Jump or boost to keep your speed."];function Fi(a){let e=F[a];return[e.x,a===6?16:0,e.z+(a===6?93:97)]}var Zt=(a,e)=>{let i=ur[a],t=i.markers.find(s=>s.kind===10&&s.id===e);return[t.x+i.x,t.y,t.z+i.z,6.4,e+1]},Xt=Array.from({length:7},(a,e)=>[Zt(e,0),Zt(e,1),Zt(e,2)]);function re(a,e,i,t=6.9,s=-1){let r=F[a];return[r.x+e,s,r.z+i,t,0]}var Bs=[[[-5,81],[0,64],[1,42],[8,35],[35,35],[36,5],[36,-35],[35,-71],[18,-72],[0,-73],[0,-117]],[[3,85],[0,55],[-6,28],[-10,13],[-8,-4],[-5,-28],[-3,-65],[5,-89],[0,-120]],[[0,72],[0,49],[4,15],[34,15],[38,-2],[31,-46],[0,-52],[0,-80],[0,-112]],[[0,77],[6,52],[3,25],[0,0],[-4,-23],[0,-37],[0,-69],[0,-98]],[[0,80],[4,52],[6,30],[-2,8],[2,-13],[-3,-40],[0,-64],[0,-103]],[[0,76],[0,46],[2,24],[16,24],[39,24],[55,24],[75,24],[83,10],[85,-35],[85,-93]],[[0,74],[0,30],[0,0],[28,0],[56,0],[84,0],[84,-28],[84,-56],[84,-84]]];function Us(a,e){if(e===1)return Bs[a].map(([s,r])=>re(a,s,r,7.8));let i=[80,61,42,21,0,-27,-52,-76,-101,-124],t=a===1||a===4;return i.slice(0,e===2?8:10).map((s,r)=>{let n=e===3?[3,-3,3,-4,3,-4,3,-3,4,-2][r]:t?-Math.min(5,r):0;return re(a,n,s,e===3?4.3:7)})}var Hs=[[9,90,6,4],[1,120,1,4500],[9,120,2,92],[9,105,9,6],[9,95,3,72],[9,115,14,3],[6,140,8,9]],Gs=[[0,59,0,0,1],[1,90,1,6400],[2,50,0,0,3],[3,240,0,0,5],[4,340,0,0,6],[5,49,0,0,0],[6,180,8,11],[7,68,0,0,1],[8,60,10,10],[9,100,2,120],[9,95,3,95],[9,90,6,14],[9,70,5,94],[9,135,11,7],[9,89,7,120]];function Bi(a,e,i,t,s,r,n,o=-1,l=-1){let[c,f,p=0,g=0,u=-1]=s,m=u===4?[Zt(i,0)]:u===5?[Zt(i,1)]:u===6?Xt[i]:u>=0?Us(i,u):[];return{id:a,title:e,zone:i,speaker:t,line:r,ending:n,kind:c,seconds:f,goal:p,target:g,gates:m,start:Fi(i),yaw:0,chapter:o,index:l}}var ve=At.flatMap(([,a,e],i)=>e.map(([t,s,r,n],o)=>{let l=[[0,o===0&&i===0?88:62,0,0,0],[2,85+i*4,0,0,1],[3,160,0,0,4],Hs[a],[3,300,0,0,5],[7,72,0,0,3],[4,480,0,0,6]];return Bi("chapter-"+i+"-"+o,s,a,t,l[o],r,n,i,i*7+o)})),Ns=[[re(6,0,64),re(6,0,106),re(1,0,-117),re(1,-4,-78),re(1,-4,-31),re(1,2,-8),re(1,3,37),re(1,0,77)],[re(1,0,79),re(1,-4,42),re(1,1,12),re(1,0,-46),re(1,0,-95),re(1,0,-122),re(1,-8,-97),re(1,-8,-30),re(1,-8,15),re(1,1,35),re(1,0,94),re(1,0,130),re(0,0,-100),re(0,0,-55),re(0,0,0),re(0,0,77)],[0,1,6].flatMap((a,e)=>[98,66,31,0,-43,-85,-119].slice(e===0?1:0).map(i=>re(a,0,i,10)))];for(let a=0;a<3;a++){let[e,i,t,s]=pr[a],r=Bi("finale-"+a,i,[6,1,0][a],e,[a===1?7:10,[150,210,280][a],a===2?1:0,a===2?3e3:0],t,s,7,49+a);r.gates=Ns[a],a===0&&(r.start=[0,16,-560],r.yaw=Math.PI),ve.push(r)}var Qe=mr.flatMap((a,e)=>a.map((i,t)=>{let s=Gs[t].slice();s[3]&&(s[3]+=Math.floor((s[3]||0)*e*.085));let r=[9,2,6,5,3,10,7][e],n=Ii[s[0]];return Bi("side-"+e+"-"+t,i,e,r,s,n,"That one goes on the wall at "+F[e].local+". Come by any time to beat it.")})),Ui=[...ve,...Qe];function Hi(a){let e=a.points[0],i=a.points[1],t=o=>(e[0]-o.x)**2+(e[2]-o.z)**2,s=F.findIndex(o=>t(o)===Math.min(...F.map(t))),r=0;for(let o of JSON.stringify(a))r=Math.imul(r,31)+o.charCodeAt(0)|0;let n=Bi("custom-"+(r>>>0),a.name,s,0,[a.kind,a.seconds,a.kind===1?1:0,a.kind===1?a.target:0],Ii[a.kind],"New ink on the route map.");return n.gates=a.points.slice(1).map(([o,l,c])=>[o,l,c,5.2,0]),n.start=e,n.yaw=Math.atan2(i[0]-e[0],e[2]-i[2]),n}function Gi(a){if(!a||typeof a!="object")return!1;let e=a;return typeof e.name=="string"&&e.name.length>=1&&e.name.length<=36&&[0,1,2,5].includes(e.kind)&&Number.isInteger(e.seconds)&&e.seconds>=15&&e.seconds<=900&&Number.isFinite(e.target)&&e.target>=0&&e.target<=999999&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=42&&e.points.every(i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&i[1]>=-4&&i[1]<=105&&F.some(t=>Math.abs(i[0]-t.x)<=144&&Math.abs(i[2]-t.z)<=144))}var js='button:not(:disabled),select:not(:disabled),input:not(:disabled),[href],textarea,summary,[tabindex="0"]';function gr(a){return[...a.querySelectorAll(js)].filter(e=>e.offsetWidth&&e.offsetHeight&&!e.closest("[hidden]"))}function Ye(a){a&&(a.focus({preventScroll:!0}),a.scrollIntoView({block:"nearest",inline:"nearest"}))}function Kt(a){let e=gr(a),i=e.find(t=>t.classList.contains("main-action"))??e.find(t=>t.getAttribute("aria-pressed")==="true")??e[0];Ye(i)}function vr(a,e){if(a instanceof HTMLSelectElement)return a.options.length&&(a.selectedIndex=(a.selectedIndex+e+a.length)%a.length,a.dispatchEvent(new Event("change",{bubbles:!0}))),!0;if(a instanceof HTMLInputElement&&(a.type==="range"||a.type==="number")){try{e>0?a.stepUp():a.stepDown()}catch{return!0}return a.dispatchEvent(new Event("input",{bubbles:!0})),!0}return!1}function Ca(a,e,i){let t=gr(a),s=document.activeElement;if(!t.includes(s)){Kt(a);return}if(e&&vr(s,e))return;let r=s.getBoundingClientRect(),n=r.left+r.width/2,o=r.top+r.height/2,l=1/0,c;for(let f of t){if(f===s)continue;let p=f.getBoundingClientRect(),g=p.left+p.width/2,u=p.top+p.height/2,m=(g-n)*e+(u-o)*i;if(m<3)continue;let y=Math.abs(e?u-o:g-n),h=e?Math.max(r.top-p.bottom,p.top-r.bottom,0):Math.max(r.left-p.right,p.left-r.right,0),b=h===0,v=m+.28*y+h*(2.7+Math.min(1.7,h/m))+(b?0:36);v<l&&(l=v,c=f)}c&&Ye(c)}function Os(a){let e=document.activeElement;if(!a.contains(e)){Kt(a);return}if(e instanceof HTMLSelectElement){vr(e,1);return}e.click()}function Jt(a,e){(e.dx||e.dy)&&Ca(a,e.dx,e.dy),j(e.edge,0)&&Os(a)}function br(a,e,i){e&&(a.scrollTop+=e*i*Math.max(580,a.clientHeight*1.72))}function ji(a){let e=a.parentElement,i=document.createElement("span");i.className="aim-mark",i.setAttribute("aria-hidden","true"),e.append(i);let t=.5,s=.5;function r(){i.style.left=a.offsetLeft+a.offsetWidth*t+"px",i.style.top=a.offsetTop+a.offsetHeight*s+"px"}return r(),{move(n,o,l){return t=Math.min(1,Math.max(0,t+n*l*.885)),s=Math.min(1,Math.max(0,s+o*l*.885)),r(),[t,s]},get x(){return t},get y(){return s}}}var Ni=class{root=document.createElement("div");target;upper=!0;original="";constructor(){this.root.className="console-keys",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","On-screen keyboard"),this.root.onclick=e=>{let i=e.target.closest("button")?.dataset.key;i!==void 0&&this.type(i)}}open(e,i){this.target=i,this.original=i.value,e.append(this.root),this.root.hidden=!1,this.render()}render(){let e="1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM._!",i=Array.from(this.upper?e:e.toLowerCase());this.root.innerHTML="<section><output></output><div>"+i.map(t=>'<button data-key="'+t+'">'+t+"</button>").join("")+["Case","Space","Delete","Clear","Done"].map(t=>'<button class="wide-key" data-key="'+t+'">'+t+"</button>").join("")+"</div></section>",this.show(),Ye(this.root.querySelector('[data-key="Space"]'))}show(){let e=this.root.querySelector("output");e.textContent=(this.target?.value??"")+"\u258F",e.scrollLeft=e.scrollWidth}close(e=!1){this.root.hidden=!0,this.target&&(e&&(this.target.value=this.original,this.target.dispatchEvent(new Event("input",{bubbles:!0}))),Ye(this.target),this.target=void 0)}type(e){let i=this.target;if(i){if(e==="Done"){this.close();return}if(e==="Case"){this.upper=!this.upper,this.render();return}e==="Delete"?i.value=Array.from(i.value).slice(0,-1).join(""):e==="Clear"?i.value="":(i.maxLength<0||i.value.length<i.maxLength)&&(i.value+=e==="Space"?" ":e),i.dispatchEvent(new Event("input",{bubbles:!0})),this.show()}}navigate(e){return this.target?(j(e.edge,1)?this.close(!0):j(e.edge,9)?this.close():j(e.edge,2)?this.type("Delete"):j(e.edge,3)?this.type("Space"):Jt(this.root,e),!0):!1}};function Oi(a,e){let i=new TextEncoder().encode(JSON.stringify(e)),t="";for(let s of i)t+=String.fromCharCode(s);return"AC1-"+a+"-"+btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function Wi(a,e){let i="AC1-"+a+"-",t=e.trim();if(!t.startsWith(i)||t.length>1e5||!/^[\w-]+$/.test(t))throw Error("Invalid share code");let s=atob(t.slice(i.length).replaceAll("-","+").replaceAll("_","/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,r=>r.charCodeAt(0))))}var ye=a=>String(a).replace(/[<>"'&]/g,e=>({"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","&":"&amp;"})[e]);function Xe(a){return Math.floor(a).toString().padStart(2,"0")}function Et(a){return Math.floor(a/60)+":"+Xe(Math.floor(a)%60)+"."+Xe(a%1*100)}function qi(a){let e=Math.ceil(Math.max(0,a));return Math.floor(e/60)+":"+Xe(e%60)}var xr=["Brush","Line","Circle","Block","Star","Bolt","Type","Cut"],kr=["Mural","Sticker","Stencil","Projection","Lightbox","Hologram","Crew print"],wr=["Anton","Barlow Condensed","Barlow"],yr=a=>typeof a=="string"&&/^#[0-9a-f]{6}$/i.test(a),_a=(a,e)=>Number.isInteger(a)&&a>=0&&a<e;function ti(a){if(!a||typeof a!="object")return!1;let e=a;if(typeof e.name!="string"||e.name.length>28||!yr(e.bg)||!_a(e.media,kr.length)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>6)return!1;let i=0;return e.layers.every(t=>t&&typeof t.visible=="boolean"&&Array.isArray(t.marks)&&t.marks.length<=200&&t.marks.every(s=>s&&_a(s.tool,xr.length)&&yr(s.ink)&&Number.isFinite(s.size)&&s.size>0&&s.size<=88&&(!("text"in s)||typeof s.text=="string"&&s.text.length<=36)&&(!("font"in s)||_a(s.font,3))&&Array.isArray(s.coords)&&s.coords.length>=4&&s.coords.length%2===0&&(i+=s.coords.length)<=7200&&s.coords.every(r=>Number.isFinite(r)&&r>=-256&&r<=512)))}function Ws(a,e,i,t,s){a.beginPath();for(let r=0;r<20;r++){let n=r*Math.PI/10-.19,o=r%2?.53:1;a.lineTo(e+Math.cos(n)*o*t,i+Math.sin(n)*o*s)}a.closePath(),a.fill()}function qs(a,e){let i=e.coords,[t,s,r,n]=i,o=r-t,l=n-s;switch(a.save(),a.fillStyle=a.strokeStyle=e.ink,a.lineWidth=e.size,a.lineCap="round",a.lineJoin="round",e.tool){case 0:case 7:case 1:e.tool===7&&(a.globalCompositeOperation="destination-out"),a.beginPath(),a.moveTo(t,s);for(let c=2;c<i.length;c+=2)a.lineTo(i[c],i[c+1]);a.stroke(),i.length===4&&Math.hypot(o,l)<1&&(a.beginPath(),a.arc(t,s,e.size*.5,0,2*Math.PI),a.fill());break;case 2:a.beginPath(),a.ellipse(t,s,Math.abs(o)||e.size,Math.abs(l)||e.size,0,0,Math.PI*2),a.fill();break;case 3:a.fillRect(t,s,o||e.size*2,l||e.size*2);break;case 4:Ws(a,t,s,Math.abs(o)||e.size*2,Math.abs(l)||e.size*2);break;case 5:a.translate(t,s),a.scale((Math.abs(o)||e.size)/32,(Math.abs(l)||e.size)/32),a.beginPath(),a.moveTo(7,-39),a.lineTo(-30,9),a.lineTo(-3,7),a.lineTo(-16,47),a.lineTo(30,-11),a.lineTo(6,-8),a.lineTo(26,-39),a.fill();break;case 6:a.translate(t,s),a.rotate(Math.abs(o)>8?Math.atan2(l,o):0),a.font=(e.font?"italic 800 ":"400 ")+Math.floor(e.size*1.7)+'px "'+wr[e.font||0]+'"',a.textAlign="center",a.textBaseline="middle",a.fillText(e.text||"AC",0,0,242);break}a.restore()}function ei(a,e){let i=a.getContext("2d"),t=a.width/256;i.save(),i.resetTransform(),i.scale(t,t),i.clearRect(0,0,256,256),i.fillStyle=e.bg,i.fillRect(0,0,256,256);let s=document.createElement("canvas");s.width=s.height=a.width;let r=s.getContext("2d");r.scale(t,t);for(let n of e.layers)if(n.visible){r.clearRect(0,0,256,256);for(let o of n.marks)qs(r,o);e.media===1&&(i.shadowColor="#fff",i.shadowBlur=t*3.8),e.media===4&&(i.shadowColor="#03edff",i.shadowBlur=t*9),i.drawImage(s,0,0,256,256)}if(i.shadowBlur=0,e.media===2){i.fillStyle="rgba(0,0,0,.35)";for(let n=1;n<256;n+=4)for(let o=1;o<256;o+=4)i.beginPath(),i.arc(n,o,1.2,0,7),i.fill()}else if(e.media===3||e.media===5){i.fillStyle=e.media===3?"#1128b65c":"#13f9ea6b";for(let n=0;n<256;n+=6)i.fillRect(0,n,256,2)}else e.media===6&&(i.strokeStyle="#ffeb17",i.lineWidth=7,i.setLineDash([12,6]),i.strokeRect(6,6,244,244));i.restore()}function Zi(a=0){let e=["#0a46ef","#ff7a15","#ef2881","#10122f","#03cd92","#671afa","#c23428"][a%7];return{name:["Power cut","Big lunch","Spin cycle","Night train","Hot roof","Signal","After dark"][a%7],media:a%7,bg:e,layers:[{visible:!0,marks:[{tool:4,ink:"#141229",size:18,coords:[129,132,261,255]},{tool:a%2?2:4,ink:"#ffed06",size:18,coords:[123,124,248,241]}]},{visible:!0,marks:[{tool:5,ink:"#ff4b20",size:31,coords:[132,116,217,194]},{tool:6,ink:"#0f0b23",size:52,coords:[130,141,221,124],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][a%7],font:1},{tool:6,ink:"#fffce5",size:52,coords:[126,135,217,118],text:["GL\xD8W","YUM!","360\xB0","88.5","GROW","PING","OPEN"][a%7],font:1}]}]}}var Vi=(a,e)=>a.map((i,t)=>`<option value="${t}" ${t===e?"selected":""}>${ye(i)}</option>`).join("");function Mr(a,e,i,t,s){let r=structuredClone(e),n=r.layers.length-1,o=0,l,c="#fff6e4",f=14,p="PRISM",g=1,u=[],m=[],y=()=>{u.push(structuredClone(r)),u.length>36&&u.shift(),m.length=0};a.innerHTML=`<div class="workshop">
  <div class="paper"><div class="ink-board"><canvas width="512" height="512" aria-label="Draw here. Drag to size a shape or angle a caption."></canvas></div>
  <div class="row"><button data-ink="undo">\u21B6 Undo</button><button data-ink="redo">\u21B7 Redo</button><button data-ink="clear">Clear layer</button></div></div>
  <div class="toolbox"><div class="row"><input aria-label="Print name" maxlength="28" value="${ye(r.name)}"><select aria-label="Style">${Vi(kr,r.media)}</select></div>
  <div class="ink-tools">${xr.map((C,T)=>`<button data-tool="${T}">${C}</button>`).join("")}</div>
  <div class="row words" hidden><input aria-label="Caption" maxlength="36" value="PRISM"><select aria-label="Font">${Vi(wr,g)}</select></div>
  <div class="row"><label>Size</label><input aria-label="Brush size" type="range" min="2" max="88" value="14"><input aria-label="Ink" type="color" value="${c}"><button data-ink="fill">Set paper</button></div>
  <div class="colors">${$a.map((C,T)=>`<button data-color="${ii(C)}" title="${Qi[T]}" aria-label="${Qi[T]}" style="background:${ii(C)}"></button>`).join("")}</div>
  <div class="row"><select aria-label="Active layer" class="layers"></select><button data-ink="visible"></button><button data-ink="add">+</button><button data-ink="up">\u2191</button><button data-ink="down">\u2193</button><button data-ink="delete">\u2212</button></div>
  <div class="row"><select aria-label="Open print" class="library"></select><button data-ink="open">Open</button><button data-ink="code">Share</button></div>
  <div class="exchange" hidden><textarea aria-label="Art code" placeholder="Paste an AC1-art code" maxlength="100000"></textarea><div class="row"><button data-ink="copy">Copy code</button><button data-ink="paste">Load code</button></div></div>
  <output data-pen-help aria-live="polite">Draw with a finger or mouse. Shapes stretch as you drag.</output>
  <button class="main-action" data-ink="save">${t<0?"Save to sketchbook":"Light up wall "+(t+1)} \u2197</button>
  </div></div>`;let h=C=>a.querySelector(C),b=h("canvas"),v=h("output"),x=h("textarea"),L=h("[type=color]"),w=h('[aria-label="Print name"]'),S=h(".layers"),I=h("[aria-label=Style]"),B=h(".library");B.innerHTML=Vi([...i.map(C=>C.name),...Array.from({length:7},(C,T)=>"Sample \u2022 "+Zi(T).name)],0);let P=()=>{n=Math.min(n,r.layers.length-1),S.innerHTML=Vi(r.layers.map((C,T)=>"Layer "+(T+1)+(C.visible?"":" (hidden)")),n),w.value=r.name,I.value=String(r.media),h("[data-ink=visible]").textContent=r.layers[n].visible?"Hide":"Show",h(".words").hidden=o!==6;for(let C of a.querySelectorAll("[data-tool]"))C.setAttribute("aria-pressed",String(Number(C.dataset.tool)===o));for(let C of a.querySelectorAll("[data-color]"))C.setAttribute("aria-pressed",String(C.dataset.color===c));h("[data-ink=undo]").disabled=!u.length,h("[data-ink=redo]").disabled=!m.length,ei(b,r)};w.oninput=()=>r.name=w.value,I.onchange=()=>{y(),r.media=+I.value,P()},L.oninput=()=>{c=L.value,P()},S.onchange=()=>{n=+S.value,P()};let k=h("[type=range]");k.oninput=()=>f=+k.value;let z=h("[aria-label=Caption]");z.oninput=()=>p=z.value;let A=h("[aria-label=Font]");A.onchange=()=>g=+A.value;let $=C=>{let T=b.getBoundingClientRect();return[Math.max(-48,Math.min(304,Math.round(256*(C.clientX-T.left)/T.width))),Math.max(-48,Math.min(304,Math.round(256*(C.clientY-T.top)/T.height)))]},X=ji(b),oe=-1,ee=C=>{if(l)return;let T=r.layers[n];if(!T.visible){v.textContent="Show this layer to draw on it.";return}if(T.marks.length>=200||r.layers.flatMap(_=>_.marks).reduce((_,N)=>_+N.coords.length,0)>6300){v.textContent="This sheet is full. Try undoing a stroke.";return}y(),l={tool:o,ink:c,size:f,coords:[...C,...C]},o===6&&(l.text=p,l.font=g),T.marks.push(l),ei(b,r)},xe=([C,T])=>{if(!l)return;let _=l.coords;if(l.tool===0||l.tool===7){if(_.length>=840||Math.hypot(C-_[_.length-2],T-_[_.length-1])<1.3)return;_.push(C,T)}else _[2]=C,_[3]=T;ei(b,r)},he=()=>{oe=-1,l=void 0,P()};return b.onpointerdown=C=>{C.preventDefault(),!l&&(b.setPointerCapture(C.pointerId),oe=C.pointerId,ee($(C)))},b.onpointermove=C=>{oe===C.pointerId&&xe($(C))},b.onlostpointercapture=C=>{oe===C.pointerId&&he()},a.querySelector(".workshop").onclick=async C=>{let T=C.target.closest("button");if(!T||l)return;T.dataset.tool&&(o=+T.dataset.tool),T.dataset.color&&(L.value=c=T.dataset.color);let _=T.dataset.ink;if(_==="save"){r.name=r.name.trim()||"Bay print",ti(r)?s(r):v.textContent="This print is too large to save. Undo a few strokes.";return}if(_==="code"){let U=h(".exchange");U.hidden=!U.hidden,U.hidden||(x.value=Oi("art",r),x.select())}if(_==="copy"){x.select();try{await navigator.clipboard.writeText(x.value),v.textContent="Art code copied."}catch{v.textContent="Use Copy on the selected code."}}if(_==="paste")try{let U=Wi("art",x.value);if(!ti(U))throw Error();y(),r=U,n=r.layers.length-1,v.textContent="Print loaded."}catch{v.textContent="That art code is invalid or incomplete."}if(_==="open"&&(y(),r=structuredClone(i[+B.value]||Zi(+B.value-i.length)),n=r.layers.length-1),_==="undo"&&u.length&&(m.push(r),r=u.pop()),_==="redo"&&m.length&&(u.push(r),r=m.pop()),_==="fill"&&(y(),r.bg=c),_==="clear"&&(y(),r.layers[n].marks=[]),_==="visible"){y();let U=r.layers[n];U.visible=!U.visible}_==="add"&&r.layers.length<6&&(y(),r.layers.push({visible:!0,marks:[]}),n=r.layers.length-1),_==="delete"&&r.layers.length>1&&(y(),r.layers.splice(n,1));let N=_==="up"?1:_==="down"?-1:0;N&&r.layers[n+N]&&(y(),r.layers.splice(n+N,0,r.layers.splice(n,1)[0]),n+=N),P()},P(),C=>{let T=X.move(C.rx,C.ry,C.dt*(C.lt>.2?.24:1)).map(_=>Math.round(_*256));oe===-1&&(j(C.edge,7)&&ee(T),l&&(j(C.bits,7)?xe(T):he()),j(C.edge,2)&&h("[data-ink=undo]").click(),j(C.edge,3)&&h("[data-ink=save]").click())}}var Xi={difficulty:1,assist:1,autoBalance:!1,reduced:!1,contrast:!1,renderer:"auto",quality:0,volume:44,fx:65,fov:66,hints:!0,touch:!1,invert:!1,sensitivity:1,cap:0,weather:0,effects:4095,exposure:100,deadzone:15,steering:1,vibration:!0,smoothing:!0,autoPush:!1,stickRight:!1,touchScale:100,touchOpacity:100},$a=[1184038,16774884,4672885,14691135,6351103,16772119,316570,16738599,11234815,25586,15870347,10547003,6502740,16102082,5743002,7617785,13790015,11124434,6302128,3455936,11615529,14611338,2181799,16759052],Qi=["Ink","Rice","Slate","Hot sauce","Glacier","Volt","Cactus","Clementine","Wisteria","Lagoon","Punch","Lime","Plum","Sakura","Jade","Ultraviolet","Cinnamon","Chrome","Grape","Pool","Paprika","Pear","Denim","Honey"],Ce=[["jacket","Jacket"],["cut","Jacket cut"],["hem","Legwear"],["graphic","Back print"],["pants","Trousers"],["boots","Skates"],["wheels","Wheels"],["stripe","Trim"],["shirt","Shirt"],["gloves","Gloves"],["trail","Trail"],["phones","Headphones"],["hair","Hair dye"],["style","Hairstyle"],["eyes","Eye color"],["hat","Headwear"],["bag","Backpack"],["gear","Eyewear"],["skin","Skin tone"],["expression","Expression"],["pins","Accessories"]],Lr={cut:["Open shell","Jersey","Crop jacket","Track top","Long hoodie","Tank top","Bomber","Windshirt"],hem:["Parachute","Joggers","Running shorts","Cuffed denim","Shorts over tights","Utility"],expression:["Grin","Relaxed","Wink","Focused","Steady","Smirk"],pins:["None","Star pin","Chain","Belt pouch","Canister","Key ring"],style:["Comet","Twists","Bob","Buzz","Mohawk","Puffs","Long","Wrap","Spikes","Curls","Turban","Braids"],graphic:["AC","Sunskip","Pixel Punch","Chain Wake","Terrarium","Underflow","Last Train","Vapour Trail","48","47","46","45","44","43","42","Your print"],hat:["Off","Beanie","Cap","Bucket"],bag:["Off","Courier"],gear:["Off","Visor","Sunglasses","Goggles"],skin:["Porcelain","Honey","Ochre","Umber","Cocoa","Mahogany","Amber","Sienna"]},Vs=[16767668,16300423,13927239,8930862,6698028,5516324,15308909,11427394];function at(a){return Lr[a]||Qi}var Sr=Ce.reduce((a,[e])=>a+at(e).length,0),ii=a=>"#"+a.toString(16).padStart(6,"0");function Ia(a,e){if(a==="skin")return Vs[e];if(!Lr[a])return $a[e]}function mt(a,e){if(a==="skin"||a==="expression"||a==="eyes"||a==="style"||e<3||a==="graphic"&&e===15)return 0;let i=Ce.findIndex(([t])=>t===a);return Math.max(1,Math.round((e-2)*(.89+i%5*.27)+i%3))}function Ki(){return{v:1,layout:ut(),skater:0,outfits:{},chips:[],visits:[0],murals:{},designs:[],courses:[],records:{},settings:{...Xi},total:0,best:0,far:0,latestZone:0,seen:[],minutes:0,story:!1,lastTrack:0}}var Da="afterglow-circuit:1",ai=a=>typeof a=="object"&&a!==null&&!Array.isArray(a),pt=(a,e)=>typeof a=="number"&&Number.isInteger(a)&&a>=0&&a<e,ri=a=>typeof a=="number"&&Number.isFinite(a)&&a>=0&&a<=Number.MAX_SAFE_INTEGER,Zs={difficulty:[0,2],assist:[0,2],quality:[0,4],volume:[0,100],fx:[0,100],fov:[52,92],sensitivity:[.3,2.5,!0],cap:[0,3],weather:[0,3],effects:[0,4095],exposure:[52,156],deadzone:[4,38],steering:[.4,1.6,!0],touchScale:[85,115],touchOpacity:[35,100]};function Qs(a,e){if(a==="renderer")return e==="webgl"||e==="auto"||e==="webgpu";let i=Zs[a];if(!i)return typeof e=="boolean";let[t,s,r]=i;return typeof e=="number"&&(r||Number.isInteger(e))&&e>=t&&e<=s}var Ys=new Set(Ui.map(a=>a.id));function Xs(a,e){if(!Ys.has(a)&&!/^custom-\d{1,10}$/.test(a)||!ai(e)||!ri(e.score)||!ri(e.time)||!ri(e.chain)||!pt(e.skater,me.length))return!1;let i=e.splits;return i===void 0||Array.isArray(i)&&i.length<=96&&i.every((t,s)=>ri(t)&&(!s||t>=i[s-1])&&t<=e.time+.05)}function Yi(a,e=!1){let i=JSON.parse(a);if(!ai(i)||i.v!==1)throw Error("Unknown save format");let t=i,s=Ki(),r=l=>{if(!l&&e)throw Error("Incomplete or damaged save");return!!l};for(let l of["skater","total","best","far","minutes","latestZone","lastTrack"]){let c=t[l],f=l==="skater"?me.length:l==="latestZone"?F.length:l==="lastTrack"?be.length:0;r(f?pt(c,f):ri(c))&&(s[l]=c)}function n(l,c,f){let p=t[l];if(!Array.isArray(p))return r(!1),[];let g=p.filter(f);return r(g.length===p.length&&g.length<=c),g.slice(-c)}s.chips=[...new Set(n("chips",126,l=>pt(l,126)))],s.visits=[...new Set(n("visits",7,l=>pt(l,7)))],s.seen=[...new Set(n("seen",7,l=>typeof l=="string"&&/^district-[0-6]$/.test(l)))],s.courses=n("courses",16,Gi),s.designs=n("designs",12,ti);function o(l){let c=t[l];return ai(c)?Object.entries(c):(r(!1),[])}for(let[l,c]of o("murals"))String(+l)===l&&pt(+l,21)&&ti(c)?s.murals[l]=c:r(!1);for(let[l,c]of o("outfits")){if(String(+l)!==l||!pt(+l,me.length)||!ai(c)){r(!1);continue}let f={};for(let[p]of Ce)if(Object.hasOwn(c,p)){let g=c[p];pt(g,at(p).length)?f[p]=g:r(!1)}r(Object.keys(c).length===Object.keys(f).length),s.outfits[l]=f}for(let[l,c]of o("records"))if(Xs(l,c)){let{time:f,score:p,chain:g,skater:u,splits:m}=c;s.records[l]={time:f,score:p,chain:g,skater:u,...m?{splits:m}:{}}}else r(!1);if(t.layout!==void 0&&r(lr(t.layout))){let{keys:l,pad:c}=t.layout;s.layout={keys:l,pad:c}}if(ai(t.settings))for(let l of Object.keys(Xi))Object.hasOwn(t.settings,l)&&r(Qs(l,t.settings[l]))&&Object.assign(s.settings,{[l]:t.settings[l]});else r(!1);return r(typeof t.story=="boolean")&&(s.story=t.story===!0),s}var Rt=class{data=Ki();available=!0;error="";constructor(e){try{this.storage=e??window.localStorage;let i=this.storage.getItem(Da);if(!i){this.data.settings.reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return}this.data=Yi(i)}catch{this.error="Local save could not be read. Playing in memory.",this.available=!1}}storage;save(){if(!(!this.available||!this.storage))try{this.storage.setItem(Da,JSON.stringify(this.data))}catch{this.error="Storage is full. Progress is kept for this session.",this.available=!1}}restore(e){if(!this.storage)throw Error("This browser has disabled local saves.");let i=JSON.stringify(e),t=Yi(i,!0);this.storage.setItem(Da,i),this.data=t,this.available=!0,this.error=""}get settings(){return this.data.settings}get rep(){return this.data.chips.length+Object.keys(this.data.murals).length*3+Object.keys(this.data.records).length*2}get stage(){let e=ve.findIndex(i=>!this.data.records[i.id]);return e<0?ve.length:e}get active(){return this.data.skater}get look(){let e=new Uint32Array(et),i=me[this.active],t=i.colors;for(let[l,c]of["skin","hair","jacket","pants","boots","wheels","stripe","phones"].entries())e[Y[c]]=t[l];e[Y.style]=i.fit[0],e[Y.hat]=i.fit[1],e[Y.bag]=i.fit[2],e[Y.build]=i.fit[3],e[Y.graphic]=this.active%8,e[Y.trail]=t[5],e[Y.gloves]=t[6];let[s,r,n,o]=[[0,0,0,5],[1,1,1,3],[2,4,2,1],[3,5,3,4],[3,3,3,2],[0,2,0,3],[6,5,5,4],[4,1,1,1],[5,2,0,2],[6,4,0,5],[7,0,4,2],[2,3,5,1]][this.active];e[Y.person]=this.active,e[Y.cut]=s,e[Y.hem]=r,e[Y.expression]=n,e[Y.pins]=o,(this.active===0||this.active===5)&&(e[Y.shirt]=1447216),[0,7,10].includes(this.active)||(e[Y.phones]=0),e[Y.eyes]=[9322009,6764314,10243372,6695191,4107978,6234906,8737585,5975065,4932383,7617041,6699036,4875631][this.active],this.active===3&&(e[Y.gear]=3);for(let[l]of Ce){let c=this.data.outfits[this.active]?.[l];Number.isInteger(c)&&c>=0&&c<at(l).length&&this.rep>=mt(l,c)&&(e[Y[l]]=Ia(l,c)??c)}return e}apply(e,i){i.set(this.look);let[t,s,r,n,o,l]=me[this.active].stats;e[d.push]=t,e[d.steer]=s,e[d.lift]=r,e[d.glide]=n,e[d.style]=o,e[d.surefoot]=l,e[d.tolerance]=[1.43,1,.78][this.settings.difficulty]||1,e[d.assist]=this.settings.assist,e[d.auto_balance]=+this.settings.autoBalance}get lights(){return Array.from({length:7},(e,i)=>[0,1,2].reduce((t,s)=>t|(this.data.murals[i*3+s]?1<<s:0),0))}get secrets(){return this.data.chips.filter(e=>e%18>=15).length}visit(e){this.data.visits.includes(e)||this.data.visits.push(e),this.data.latestZone=e,this.save()}};var Ba=[[d.x,32],[d.y,128],[d.z,32],[d.speed,384],[d.vy,384],[d.lean,5e3],[d.balance,5e3],[d.effort,8e3],[d.squash,8e3],[d.bail,8e3],[d.thrust,8e3],[d.nx,8e3],[d.nz,8e3],[d.grade_x,4e3],[d.grade_z,4e3],[d.recoil_x,5e3],[d.recoil_y,5e3],[d.recoil_z,5e3],[d.trick_left,4e3],[d.pose_time,4e3],[d.blend,16e3],[d.from_nx,8e3],[d.from_nz,8e3],[d.from_vy,384],[d.from_squash,8e3],[d.from_left,4e3],[d.from_duration,4e3],[d.prev_grade_x,4e3],[d.prev_grade_z,4e3]],Ua=[d.yaw,d.stride,d.spin,d.flip,d.from_yaw,d.from_turn,d.from_flip,d.from_stride,d.wheel_angle],Ji=[d.mode,d.trick,d.ledge,d.from_mode,d.from_trick],gt=Ba.length+Ua.length+Ji.length,Tr=Math.PI*2,ea=20,Fa=1440*ea*gt,Ar=a=>a-Tr*Math.round(a/Tr),zr=a=>a?.version===2&&a.frames instanceof Int16Array&&a.frames.length>=gt&&a.frames.length<=Fa&&a.frames.length%gt===0&&a.outfit instanceof Uint32Array&&a.outfit.length===et.length&&a.outfit[Y.person]<12&&a.outfit[Y.style]<12&&a.outfit[Y.build]<4&&(a.hz===10||a.hz===ea)&&a.duration>0&&Number.isFinite(a.duration),ta=class{frames=new Int16Array(gt*ea*24);n=0;append(e){if(this.n>=Fa)return;if(this.n===this.frames.length){let s=new Int16Array(Math.min(Fa,this.n*2));s.set(this.frames),this.frames=s}let i=this.frames,t=this.n;for(let[s,r]of Ba)i[t++]=Math.min(32767,Math.max(-32767,Math.round(e[s]*r)));for(let s of Ua)i[t++]=Math.round(Ar(e[s])*8192);for(let s of Ji)i[t++]=e[s];this.n=t}clip(e,i){return{version:2,outfit:e.slice(),frames:this.frames.slice(0,this.n),duration:i,hz:ea}}};function Ks(a,e,i){let t=a.frames,s=Math.max(0,e*a.hz),r=Math.floor(s),n=r*gt,o=n+gt;if(n>=t.length||e>a.duration)return!1;o>=t.length&&(o=n);let l=s-r;(Math.abs(t[n]-t[o])>108||Math.abs(t[n+1]-t[o+1])>480||Math.abs(t[n+2]-t[o+2])>108)&&(l=0),i[d.age]=e;let c=gt-Ji.length,f=t[n+c]!==t[o+c];for(let[p,g]of Ba)i[p]=(t[n]+(t[o]-t[n])*l)/g,f&&p===d.blend&&(i[p]=1-l+t[o]/g*l),n++,o++;for(let p of Ua)i[p]=t[n]/8192+Ar((t[o]-t[n])/8192)*l,n++,o++;for(let p of Ji)i[p]=t[f&&l>0||l>.5?o:n],n++,o++;return!0}var Js;function Er(){return Js??=new Promise((a,e)=>{let i=indexedDB.open("afterglow-runs",1);i.onupgradeneeded=()=>i.result.createObjectStore("tapes"),i.onsuccess=()=>a(i.result),i.onerror=()=>e(i.error),i.onblocked=()=>e(Error("Another window is updating the replay library."))})}async function en(a){let e=await Er();return new Promise((i,t)=>{let s=e.transaction("tapes").objectStore("tapes").get(a);s.onsuccess=()=>i(s.result),s.onerror=()=>t(s.error)})}async function tn(a,e){let i=await Er();return new Promise((t,s)=>{let r=i.transaction("tapes","readwrite");r.oncomplete=()=>t(),r.onabort=()=>s(r.error),r.objectStore("tapes").put(e,a)})}var ia=class{constructor(e){this.k=e;this.look=e.reserve(256)}k;tape=new ta;serial=0;look;pose=new Float32Array(ke);current;recent;write;open(e,i,t){let s=++this.serial;if(this.tape.n=0,this.current=void 0,!t)return;let r=o=>o&&this.serial===s&&zr(o)&&Math.abs(o.duration-t)<.001?(this.current=o,new Uint32Array(this.k.e.memory.buffer,this.look,et.length).set(o.outfit),!0):!1;if(this.recent?.id===e&&r(this.recent.clip))return;let n=()=>{if(this.serial===s)try{let o=i.storage?.getItem("afterglow:ghost:"+e);if(!o||o.length>7e5)return;let l=JSON.parse(o);if(!Array.isArray(l)||l.length>89e3||l.length%5||!l.every(Number.isFinite))return;let c=new Float32Array(ke),f=new ta;for(let p=0;p<l.length;p+=5)c[d.x]=l[p]/50,c[d.y]=l[p+1]/50,c[d.z]=l[p+2]/50,c[d.yaw]=l[p+3]/100,c[d.mode]=l[p+4],p>0&&(c[d.speed]=Math.min(33,Math.hypot(l[p]-l[p-5],l[p+2]-l[p-3])/5)),c[d.stride]+=c[d.speed]*.086,f.append(c);r({...f.clip(this.k.outfit,t),hz:10})}catch{}};if(typeof indexedDB>"u"){n();return}en(e).then(o=>{r(o)||n()}).catch(n)}save(e,i,t){let s=this.tape.clip(this.k.outfit,t);zr(s)&&(this.recent={id:e,clip:s},!(typeof indexedDB>"u")&&(this.write=tn(e,s).then(()=>i.storage?.removeItem("afterglow:ghost:"+e)).catch(()=>{i.error="The ghost is available for this session. Race records are saved separately."})))}draw(e,i,t){let s=this.pose;if(!this.current||!Ks(this.current,t,s))return!1;let r=s[d.x],n=s[d.y],o=s[d.z],l=Math.hypot(r-i[d.x],n-i[d.y],o-i[d.z]);if(l<.73||l>94)return!1;let c=this.k.figure(s,this.look,l<16?1:0),f=Math.min(1,(l-.72)/1.35,(94-l)/15);for(let p=0;p<c.length;p+=20)c[p+15]=24,c[p+18]=f;return e.add(c),l>1.45&&e.part(21,r,n+2.52,o,.34,.34,.15,7667711,12,t*3.5),!0}};var an=[[{note:"Turn left at the shutter. Take the pink ramp on the right of the market stairs.",via:[[0,44],[-36,43],[-56,43],[-56,29,4]]},{note:"Follow the tram span east. Grind the mint rail over the gap to the tea tins.",via:[[-44,11,5.58],[42,11,5.58],[67,11,5.58],[67,-25,5.56]]}],[{note:"Cut west under the ads at the second crossing. Roll up the right side of the arcade stairs.",via:[[0,40],[-24,39],[-38,31],[-48,31],[-52,45],[-61,44],[-61,28,6]]},{note:"Cross the central skybridge, then take the long blue ramp to the marquee.",via:[[-60,-5,6],[58,-5,6],[66,-13],[66,-43,8.8]]}],[{note:"Skate along the basin lip. Take the mint ramp leading south, behind the lighthouse deck.",via:[[-11,80],[-36,80],[-42,80],[-46,69],[-77,69],[-76,96,4]]},{note:"Leave the pier on the north ramp. Cut east to the crane bridge and follow the mint rail north.",via:[[-68,103,4],[-76,89,2],[-76,69],[-42,69],[-34,80],[0,80],[0,9,5],[0,-57,5],[0,-77,6]]}],[{note:"Turn at the glasshouse exit. Follow the gold walk west to the blossom trees.",via:[[4.7,58],[4.7,43,2.9],[2.5,23,7.1],[-57,23,7.1],[-63,13,7.1]]},{note:"Keep north on the hanging garden paths. Take the mint bridge to the east roof.",via:[[-63,-27,7.1],[-63,-82,7.1],[58,-83,7.1]]}],[{note:"Go south of the halfpipe, then up the blue ramp on the west deck.",via:[[0,126],[-34,124],[-52,122],[-52,105,4.8]]},{note:"The canopy ramp starts north of the tunnel. Take the outside path and turn back south.",via:[[-36,76],[-24,72],[-24,-109],[-8.6,-109],[-8.6,-76,8.5]]}],[{note:"Cross both tracks at the platform break. Take the right ramp up to lost property.",via:[[0,55],[-32,55],[-51,54],[-51,38,5]]},{note:"Ride east across the station roof. Head north, then climb the stairs to the last stop.",via:[[-41,24,6],[40,24,6],[37,-13],[61,-13],[61,-32,6]]}],[{note:"Stay on the high road. Go north one bridge, then turn west at the middle tower.",via:[[0,74,16],[0,0,16],[-60,0,16]]},{note:"The center span is clear all the way east. Turn north on the solar deck.",via:[[-60,0,16],[0,0,16],[84,0,16],[84,-67,16]]}]];function aa(a,e){return an[a]?.[e-2]}var rn=["Over time","The package broke","Drone caught up","Chain dropped","Run ended"],ra=class{constructor(e,i){this.k=e;this.player=i;this.ghost=new ia(e),this.address=e.reserve(512),this.course=e.reserve(2e3)}k;player;address;course;count=0;event;ghost;splits=[];gap=0;gapUntil=0;samples=0;newChips=new Set;replay=!1;approachStep=0;get guide(){let e=this.event;if(!(!e||!this.player.settings.hints||!this.gate))return aa(e.zone,this.gate[4])}approach(e=this.approachStep){let i=this.event,t=this.guide?.via[e];if(!i||!t)return;let s=F[i.zone];return[s.x+t[0],t[2]??0,s.z+t[1],5,0]}get state(){return new Float32Array(this.k.e.memory.buffer,this.address,ga.length)}get pending(){return this.event!==void 0&&this.state[H.launch]===0}get gate(){return this.event?.gates[this.state[H.reached]]}start(e,i=!1){this.approachStep=0,this.event=e,this.splits=[],this.gap=this.gapUntil=0,this.samples=0,this.newChips.clear(),this.replay=i;let t=this.state;t.set(ga),t[H.kind]=e.kind,t[H.goal]=e.goal,t[H.target]=e.target,t[H.limit]=e.seconds*([1.55,1,.8][this.player.settings.difficulty]||1),t[H.pressure]=this.player.settings.difficulty,t[H.rhythm]=be[e.zone+7].bpm,t[H.drone_x]=e.start[0]-Math.sin(e.yaw)*14,t[H.drone_z]=e.start[2]+Math.cos(e.yaw)*14;let s=e.gates.flat();new Float32Array(this.k.e.memory.buffer,this.course,s.length).set(s),this.count=e.gates.length;let r=this.player.data.records[e.id];this.ghost.open(e.id,this.player,this.count?r?.time:void 0),(i||e.kind===5)&&r&&r.time>0&&(t[H.limit]=r.time)}chip(e){this.newChips.add(e),this.state[H.chips]=this.newChips.size}tick(e,i){if(!this.event)return;let t=this.state;if(i&&(t[H.launch]=1),!t[H.launch])return;let s=t[H.reached];if(this.k.e.ac_contract(this.address,this.k.p,this.course,this.count,e),t[H.reached]>s){this.approachStep=0;let r=t[H.elapsed],n=this.player.data.records[this.event.id]?.splits?.[s];this.splits[s]=r,n&&Number.isFinite(n)&&(this.gap=r-n,this.gapUntil=r+2)}t[H.reached]>s&&t[H.reached]%3===0&&this.k.e.ac_reward(this.k.p,56,86),this.count&&this.samples++%6===0&&this.ghost.tape.append(this.k.rider)}finish(){let e=this.event;if(!e)return;let i=this.state;if(!i[H.outcome])return;this.k.e.ac_bank(this.k.p);let t=this.player.data,s=i[H.outcome]===1,r=i[H.elapsed],n=Math.floor(this.k.rider[d.bank]),o=i[H.best_chain],l=t.records[e.id],c=s&&(!l||(e.gates.length>0?r<l.time:n>l.score)),f=this.player.rep;return c&&(t.records[e.id]={score:n,time:r,chain:o,skater:this.player.active,splits:this.splits.slice()},e.gates.length&&this.ghost.save(e.id,this.player,r)),s&&e.index===51&&(t.story=!0),this.player.save(),this.event=void 0,{event:e,win:s,personal:c,why:s?e.ending:rn[-i[H.outcome]-1],elapsed:r,score:n,chain:o,rep:this.player.rep-f}}describe(){let e=this.event,i=this.state;if(!e)return"";let t=e.gates.length?(e.kind===3||e.kind===4?"Wall ":"Gate ")+Math.min(e.gates.length,i[H.reached]+1)+" / "+e.gates.length:"";return e.goal&&(t+=(t?"   \u2022   ":"")+Pa[e.goal]+" "+Math.floor(i[H.value])+" / "+e.target),e.kind===2&&(t+="   \u2022   Parcel "+(3-i[H.damage])+"/3"),e.kind===7&&(t+="   \u2022   Scan "+Math.round(i[H.alert]*100)+"%"),t}draw(e,i,t,s=0){if(!this.event)return;let r=this.state,n=this.event,o=this.guide;if(o&&this.gate){let l=this.gate;Math.hypot(l[0]-i[d.x],l[2]-i[d.z])<12&&Math.abs(l[1]-i[d.y])<3.5&&(this.approachStep=o.via.length);for(let f=this.approachStep;f<o.via.length;f++){let[p,g,u]=this.approach(f);Math.hypot(p-i[d.x],u-i[d.z])<6.4&&Math.abs(i[d.y]-g)<6&&(this.approachStep=f+1)}let c=this.approach();if(c){let[f,p,g]=c,u=this.approach(this.approachStep+1)??l,m=Math.atan2(f-u[0],g-u[2]);for(let y of[-1,1]){let h=y*.43;e.part(0,f+Math.cos(m)*h,p+.53+.13*Math.sin(t*3),g-Math.sin(m)*h,1.36,.23,.36,3866603,12,m-y*.79)}e.part(7,f,p+.095,g,3,.46,3,3866603,12)}}for(let l=r[H.reached];l<Math.min(n.gates.length,r[H.reached]+3);l++){let[c,f,p]=n.gates[l],g=l===r[H.reached],u=f===-1?n.zone===6&&p<-475&&p>-675?16:0:f,m=g?16772096:2157311,y=Math.atan2(i[d.x]-c,i[d.z]-p),h=g?1.5:.79,b=u+2.1+Math.sin(t*4+l)*.21;if(e.part(21,c,b,p,h,h,.39,m,12,y,0,t*.88),e.part(7,c,u+.115,p,g?5.2:3.2,.52,g?5.2:3.2,m,12),g){for(let v of[-1,1])e.part(5,c+Math.cos(y)*v*2.77,u+1.87,p-Math.sin(y)*v*2.77,.09,3.78,.09,m,12);e.part(7,c,b,p,3.15,2.1,3.15,m,12,y,Math.PI/2)}}if(n.kind===7){let l=r[H.drone_x],c=r[H.drone_z],f=i[d.y]+2.24+Math.cos(t*4)*.35;e.part(1,l,f,c,1.57,.73,.97,3418183),e.part(4,l,f,c,1.22,.24,1.22,16716604,12);for(let p of[-1,1])e.part(7,l+p,f+.16,c,1.08,1.37,1.08,16721994,12,0,.09)}this.count&&this.ghost.draw(e,i,r[H.elapsed]+Math.min(0,Math.max(-1/120,s)))}};var sa=class{constructor(e,i){this.city=e;this.run=i}city;run;tiles=new Map;tile(e){let i=e.data.index,t=F[i];if(this.tiles.has(i))return this.tiles.get(i);let s=document.createElement("canvas");s.width=s.height=864;let r=s.getContext("2d");r.scale(3,3),r.translate(144-t.x,144-t.z),r.fillStyle="#373655",r.fillRect(t.x-144,t.z-144,288,288);let n=e.data.shapes;for(let o of[0,1,2])for(let l=0;l<n.length;l+=8){let[c,f,p,g,u,m,y]=n.subarray(l,l+7);if(c>6||c===0||u*y>42800&&c!==3)continue;let h=c===3;if(o===(h?2:c===1?0:1))if(r.beginPath(),h)r.strokeStyle="#f4b724",r.lineWidth=.88,r.moveTo(f,g),r.lineTo(u,y),r.stroke();else if(c===1){if(p+m/2<.02)continue;r.fillStyle=m<1?"#494b71":m<4?"#807c9f":"#141431",r.fillRect(f-u/2,g-y/2,u,y),r.lineWidth=.37,r.strokeStyle="#8886ad",r.strokeRect(f-u/2,g-y/2,u,y)}else r.fillStyle=c===5?"#fff179":c===2?"#c070a0":"#687da7",r.fillRect(f-u/2,g-y/2,u,y)}return r.strokeStyle=t.color,r.lineWidth=.65,r.strokeRect(t.x-144,t.z-144,288,288),this.tiles.set(i,s),s}draw(e,i,t,s,r=-1,n){let o=e.getContext("2d"),l=e.width/2,c=r<0,f=c?i[d.x]:F[r].x,p=c?i[d.z]:F[r].z;o.save(),o.fillStyle="#0b5383",o.fillRect(0,0,e.width,e.height),o.translate(l,l),o.rotate(-s),o.scale(l/t,l/t),o.translate(-f,-p);let g=t/80,u=this.run.player,m=this.run.event;for(let y of this.city.zones.values()){let h=F[y.data.index];Math.abs(h.x-f)>144+t*1.5||Math.abs(h.z-p)>144+t*1.5||o.drawImage(this.tile(y),h.x-144,h.z-144,288,288)}for(let y of this.city.zones.values())for(let h of y.spots){if(Math.abs(f-h.x)>t*1.5||Math.abs(p-h.z)>t*1.5)continue;let b=h.zone*18+h.id;if(h.type===10){let v=u.data.murals[h.zone*3+h.id];o.save(),o.translate(h.x,h.z),o.rotate(.7854),o.lineWidth=g*1.1,o.strokeStyle="#0e1329",o.fillStyle=v?"#61ff82":"#16f8ed",o.fillRect(-g*4,-g*4,g*8,g*8),o.strokeRect(-g*4,-g*4,g*8,g*8),v||(o.fillStyle="#0e1329",o.fillRect(-1.81*g,-1.81*g,3.62*g,3.62*g)),o.restore()}else(m?.goal===11?this.run.newChips.has(b):u.data.chips.includes(b))||(o.fillStyle=h.type===12?"#fc62ca":"#fbfcfe",o.beginPath(),o.arc(h.x,h.z,g*(h.type===12?2.38:1.77),0,Math.PI*2),o.fill())}if(m){let y=this.run.state[H.reached];o.beginPath(),o.moveTo(i[d.x],i[d.z]);let h=this.run.guide;if(h){for(let v=this.run.approachStep;v<h.via.length;v++){let[x,,L]=this.run.approach(v);o.lineTo(x,L)}o.strokeStyle="#57ffe5",o.lineWidth=g*1.6,o.setLineDash([g*3,g*2]),o.stroke(),o.setLineDash([]);let b=this.run.approach(h.via.length-1);o.beginPath(),o.moveTo(b&&this.run.approach()?b[0]:i[d.x],b&&this.run.approach()?b[2]:i[d.z])}for(let b=y;b<m.gates.length;b++)o.lineTo(m.gates[b][0],m.gates[b][2]);o.strokeStyle="#ffef54",o.lineWidth=g*1.45,o.setLineDash([g*3,g*2]),o.stroke(),o.setLineDash([]);for(let b=y;b<m.gates.length;b++){let v=m.gates[b];o.beginPath(),o.arc(v[0],v[2],g*(b===y?5:2.4),0,Math.PI*2),o.fillStyle=b===y?"#ffeb00":"#38ccff",o.fill()}m.kind===7&&(o.fillStyle="#ff252e",o.beginPath(),o.arc(this.run.state[H.drone_x],this.run.state[H.drone_z],4*g,0,Math.PI*2),o.fill())}else n&&(o.beginPath(),o.arc(n[0],n[2],4.7*g,0,Math.PI*2),o.fillStyle="#ffea04",o.fill());o.translate(i[d.x],i[d.z]),o.rotate(i[d.yaw]),o.scale(g,g),o.beginPath(),o.moveTo(0,-11),o.lineTo(7,7),o.lineTo(0,4),o.lineTo(-7,7),o.closePath(),o.lineJoin="round",o.strokeStyle="#111127",o.lineWidth=3,o.stroke(),o.fillStyle="#ffeb00",o.fill(),o.restore()}};function rt(a,e,i=1){let t=a.createGain();return t.gain.value=i,t.connect(e),t}var na=class{constructor(e,i){this.player=e;this.index=this.zone=i}player;ctx;effects;music;wheels;lift;ambience;rumble;analyze;bins=new Uint8Array(64);noise;decks=[];side=0;index=0;stopped=!1;manual=!1;muted=!1;tempo=0;lastGate=0;lastJump=0;lastLand=0;lastSerial=0;lastFail=0;peak=0;zone=0;task=!1;paused=!1;fault=!1;song=e=>{};blocked=()=>{};needsTap=!1;session=0;unlock(e=!0){if(!(this.stopped||this.fault)){if(this.ctx){if(!e)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.needsTap&&(this.needsTap=!1,this.tune(this.index,!0));return}if(window.AudioContext)try{let i=this.ctx=new AudioContext({latencyHint:"interactive"}),t=i.createDynamicsCompressor();t.threshold.value=-7,t.ratio.value=5,t.connect(i.destination),this.effects=rt(i,t,0),this.music=rt(i,t,0);let s=rt(i,this.music,.84),r=i.createBiquadFilter();r.type="highpass",r.frequency.value=740;let n=i.createDynamicsCompressor();n.threshold.value=-37,n.ratio.value=6,this.lift=rt(i,this.music,0),this.ambience=rt(i,this.music,0);let o=i.createDelay(.5);o.delayTime.value=.18;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=790,s.connect(r).connect(n).connect(this.lift),s.connect(o).connect(l).connect(this.ambience),this.analyze=i.createAnalyser(),this.analyze.fftSize=128,s.connect(this.analyze),this.decks=[0,1].map(()=>{let m=new Audio;m.preload="none",m.setAttribute("playsinline","");let y=rt(i,s,0);return i.createMediaElementSource(m).connect(y),m.onended=()=>{m===this.decks[this.side].media&&this.next(1,!1)},{media:m,volume:y}});let c=this.noise=i.createBuffer(1,2*i.sampleRate,i.sampleRate),f=c.getChannelData(0),p=317;for(let m=0;m<f.length;m++)p=Math.imul(p,1664525)+1013904223>>>0,f[m]=(p/2147483648-1)*(.83+.17*Math.cos(8*Math.PI*m/i.sampleRate));let g=i.createBufferSource();g.buffer=c,g.loop=!0;let u=this.rumble=i.createBiquadFilter();u.type="bandpass",u.Q.value=1.8,this.wheels=rt(i,this.effects,0),g.connect(u).connect(this.wheels),g.start(),this.tune(this.index,!0),this.settings()}catch{this.fault=!0}}}settings(){let e=this.ctx;if(!e||!this.music||!this.effects)return;let i=this.player.settings;this.music.gain.setTargetAtTime(this.muted?0:i.volume/100*(this.paused?.39:.85),e.currentTime,.08),this.effects.gain.setTargetAtTime(this.muted||this.paused?0:i.fx/100,e.currentTime,.04)}pause(e){this.paused=e,this.settings()}toggle(){this.unlock(),this.muted=!this.muted,this.settings()}follow(e,i,t=!1){!t&&e===this.zone&&i===this.task||(this.zone=e,this.task=i,!(this.manual&&!t)&&(this.manual=!1,this.tune(e+(i?7:this.player.lights[e]===7?14:0))))}next(e,i=!0){i&&(this.manual=!0),this.tune(i||this.manual?(this.index+be.length+e)%be.length:(this.index+7)%be.length)}tune(e,i=!1){if(e===this.index&&!i&&this.ctx)return;this.index=this.player.data.lastTrack=e;let t=this.ctx;if(!t||this.decks.length!==2)return;let s=this.decks[this.side];this.side=1-this.side;let r=this.decks[this.side],n=be[e];r.media.src=Le("../radio/"+n.file+".mp3"),r.volume.gain.cancelScheduledValues(t.currentTime),r.volume.gain.setValueAtTime(0,t.currentTime);let o=this.side,l=++this.session;r.media.play().then(()=>{if(this.stopped||l!==this.session)return;let c=t.currentTime,f=i?.36:1.35;r.volume.gain.linearRampToValueAtTime(1,c+f),s.volume.gain.cancelScheduledValues(c),s.volume.gain.setValueAtTime(s.volume.gain.value,c),s.volume.gain.linearRampToValueAtTime(0,c+f),this.song(e),window.setTimeout(()=>{!this.stopped&&l===this.session&&s.media.pause()},(f+.12)*1e3)}).catch(c=>{this.stopped||l!==this.session||o!==this.side||c.name==="NotAllowedError"&&(this.needsTap||this.blocked(),this.needsTap=!0)})}hit(e,i,t,s=!1,r=.48){let n=this.ctx;if(!n||!this.noise||!this.effects||this.muted)return;let o=rt(n,this.effects,0),l=n.currentTime;if(o.gain.linearRampToValueAtTime(.001,l),o.gain.linearRampToValueAtTime(i,l+.007),o.gain.exponentialRampToValueAtTime(1e-4,l+t),s){let c=n.createOscillator();c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(e*r,l+t),c.connect(o),c.start(l),c.stop(l+t+.01)}else{let c=n.createBufferSource();c.buffer=this.noise;let f=n.createBiquadFilter();f.type="bandpass",f.Q.value=1.6,f.frequency.value=e,f.frequency.exponentialRampToValueAtTime(e*r,l+t),c.connect(f).connect(o),c.start(l,Math.random()),c.stop(l+t+.01)}}sparkle(){this.hit(2630,.28,.17),this.hit(947,.049,.2,!0,2.8)}update(e,i,t,s){let r=this.ctx;if(!r||this.fault||this.stopped||r.state!=="running")return;let n=r.currentTime,o=e[d.mode],l=K(e[d.speed]/26,0,1),c=o!==1&&o!==6;this.wheels.gain.setTargetAtTime(c?l*(o===2?.25:o===5?.33:.115):0,n,.05),this.rumble.frequency.setTargetAtTime(o===2?2630:o===5?1470:140+l*270+this.zone*17,n,.06),this.lift.gain.setTargetAtTime(l*l*.39+e[d.flow]*.0022,n,.15),this.ambience.gain.setTargetAtTime(s*.68,n,.26),this.analyze.getByteFrequencyData(this.bins),this.peak=(this.bins[0]+this.bins[1]+this.bins[2])/765,this.lastJump<e[d.jump_count]&&this.hit(410,.25,.26,!1,4),this.lastLand<e[d.land_count]&&(this.hit(108,.185,.165,!0,.34),this.hit(1590,.19,.137)),this.lastFail<e[d.fail_count]&&this.hit(4210,.49,.37,!1,.06),this.lastSerial<e[d.serial]&&e[d.last]!==39&&(e[d.last]===58||e[d.last]===55?this.sparkle():e[d.last]===35?this.hit(5410,.33,.36):this.hit(1970,.135,.19,!1,1.82)),t>this.lastGate&&this.hit(573,.068,.18,!0,1.79),this.lastGate=t,this.lastLand=e[d.land_count],this.lastFail=e[d.fail_count],this.lastJump=e[d.jump_count],this.lastSerial=e[d.serial];let f=this.decks[this.side].media;this.decks[1-this.side].media!==f&&f.duration-f.currentTime<1.68&&!f.paused&&this.next(1,!1),this.tempo+=i,c&&this.tempo>.79/(l+.15)&&(this.tempo=0,this.hit(970,.092*l,.055))}close(){this.stopped=!0,this.decks.forEach(({media:e})=>{e.pause(),e.onended=null,e.removeAttribute("src"),e.load()}),this.decks=[],this.ctx?.close().catch(()=>{})}};var oa=class{constructor(e,i,t){this.hud=e;this.chase=i;let s=this.panel;s.id="photo",s.hidden=!0,s.setAttribute("aria-label","Photo mode"),e.host.append(s);let r=e.input.canvas;r.addEventListener("pointerdown",n=>{if(this.active){if(this.panel.hidden&&n.pointerType==="touch"){this.toggle();return}this.pointer=n.pointerId,this.lastX=n.clientX,this.lastY=n.clientY,r.setPointerCapture(n.pointerId),r.focus()}},{signal:t}),r.addEventListener("lostpointercapture",()=>{this.pointer=-1},{signal:t}),r.addEventListener("pointermove",n=>{if(!this.active||n.pointerId!==this.pointer)return;let o=(n.clientX-this.lastX)/r.clientWidth,l=(n.clientY-this.lastY)/r.clientHeight;this.lastX=n.clientX,this.lastY=n.clientY,n.buttons&2||n.shiftKey?(this.pan=K(this.pan-o*this.range*1.4,-12,12),this.lift=K(this.lift+l*this.range,-1.5,15),this.sync()):(this.yaw-=o*5.1,this.pitch=K(this.pitch+l*3.7,-1.34,1.52)),this.dirty=!0},{signal:t}),r.addEventListener("wheel",n=>{this.active&&(n.preventDefault(),this.range=K(this.range*Math.exp(n.deltaY*.001),.75,45),this.sync())},{passive:!1,signal:t}),window.addEventListener("resize",()=>{this.dirty=!0},{signal:t}),s.oninput=n=>{let o=n.target;if(o.dataset.param&&(Object.assign(this,{[o.dataset.param]:+o.value}),this.sync()),o.name==="weather"&&(this.weather=+o.value,this.dirty=!0),o.name==="subject"&&(this.subject=o.checked,this.dirty=!0),o.dataset.effect!==void 0){let l=1<<Number(o.dataset.effect);this.flags=o.checked?this.flags|l:this.flags&~l,this.dirty=!0}},s.onclick=n=>{let o=n.target.closest("button")?.dataset.photo;o==="close"&&this.exit(),o==="capture"&&this.capture(),o==="reset"&&this.open(),o==="grid"&&s.classList.toggle("thirds"),o==="hide"&&this.toggle(),o==="lens"&&s.classList.toggle("with-lens")}}hud;chase;active=!1;dirty=!1;panel=document.createElement("section");yaw=0;pitch=.1;range=4.5;fov=55;lift=1;pan=0;weather=0;exposure=100;flags=4095;subject=!0;snap=!1;pointer=-1;lastX=0;lastY=0;open(){let e=this.panel,i=this.hud,t=i.hints.run.player;i.radio.pause(!0),i.input.clear(),i.el.hidden=!0,this.active=this.dirty=!0,this.subject=!0,this.snap=!1,this.range=K(this.chase.arm,.9,14),this.yaw=this.chase.yaw+this.chase.bias,this.pitch=.16,this.pan=0,this.fov=Math.min(61,t.settings.fov),this.lift=1.1,this.weather=0,this.exposure=t.settings.exposure,this.flags=t.settings.effects;let s=(r,n,o,l,c)=>`<label>${r} <input aria-label="${r}" type="range" data-param="${n}" min="${o}" max="${l}" step="${c}"><output></output></label>`;e.className="",e.hidden=!1,e.innerHTML=`<div class="grid-lines"></div>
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
    ${Ut.map((r,n)=>`<label>${r}<input type="checkbox" data-effect="${n}" ${this.flags&1<<n?"checked":""}></label>`).join("")}
    </details></div>
   <div class="shutter"><button data-photo="reset">Reset</button><button data-photo="capture">Save PNG \u2197</button>
   <span role="status">Drag to orbit  /  Scroll to zoom  /  B hides controls</span></div>`,this.sync(),i.input.canvas.focus({preventScroll:!0}),this.controls()}sync(){this.dirty=!0;for(let e of this.panel.querySelectorAll("[data-param]")){let i=e.dataset.param,t=this[i];e.value=String(t),e.nextElementSibling.textContent=i==="fov"?t+"\xB0":i==="exposure"?t+"%":t.toFixed(1)+" m"}}exit(){this.active=!1,this.panel.hidden=!0,this.snap=!1,this.pointer=-1;let e=this.hud;e.el.hidden=e.hide,e.radio.pause(!1),e.input.clear(),e.input.canvas.focus({preventScroll:!0})}controls(){let e=this.panel.querySelector("[role=status]");!e||!this.active||(this.hud.input.gamepad?e.innerHTML=de(11,"Orbit")+de(6,"Out")+de(7,"In")+de(2,"Save")+de(3,"Hide")+de(1,"Back"):e.textContent=this.hud.input.device==="touch"?"Swipe to orbit. Tap to restore hidden controls.":"Drag to orbit  /  Scroll to zoom  /  B hides controls")}navigate(e){if(j(e.edge,1)||j(e.edge,9)){this.exit();return}j(e.edge,2)&&this.capture(),j(e.edge,3)&&this.toggle(),j(e.edge,8)&&this.open(),j(e.edge,5)&&this.panel.classList.toggle("with-lens"),j(e.edge,4)&&this.panel.classList.toggle("thirds"),this.panel.hidden||Jt(this.panel,e),(e.rx||e.ry||e.rt||e.lt)&&(this.yaw-=e.rx*e.dt*2.85,this.pitch=K(this.pitch+e.ry*e.dt*1.96,-1.34,1.52),this.range=K(this.range*Math.exp((e.lt-e.rt)*e.dt*1.52),.75,45),this.sync(),this.dirty=!0)}toggle(){this.panel.hidden=!this.panel.hidden,this.hud.input.canvas.focus({preventScroll:!0})}key(e){switch(e){case"KeyO":case"Escape":this.exit();return;case"KeyR":this.open();return;case"KeyB":this.toggle();return;case"Enter":this.capture();return;case"ArrowUp":this.pitch=K(this.pitch+.055,-1.34,1.52);break;case"ArrowDown":this.pitch=K(this.pitch-.055,-1.34,1.52);break;case"ArrowRight":this.yaw+=.1;break;case"ArrowLeft":this.yaw-=.1;break}this.dirty=!0}view(e,i,t,s){let r=e.rider,n=Math.cos(this.yaw),o=Math.sin(this.yaw),l=this.range*Math.cos(this.pitch),c=r[d.x]-o*l+n*this.pan,f=r[d.z]+n*l+o*this.pan,p=r[d.y]+this.lift+this.range*Math.sin(this.pitch),g=e.frame(c,p,f,this.yaw,this.pitch,i,this.fov*Math.PI/180,Math.max(27,this.range*2));return g[40]=[t,0,.6,.48,1][this.weather],g[41]=[s,0,0,1,0][this.weather],g[42]=g[43]=0,g}capture(){this.dirty=this.snap=!0}rendered(){if(this.dirty=!1,!this.snap)return;this.snap=!1;let e=this.hud.input.canvas,i=t=>{let s=this.panel.querySelector("[role=status]");s&&(s.textContent=t)};i("Printing\u2026"),e.toBlob(t=>{if(!t){i("Could not save this frame.");return}let s=URL.createObjectURL(t),r=document.createElement("a");r.href=s,r.download="prism-bay-"+Date.now()+".png",r.click(),i("Saved  /  "+e.width+" \xD7 "+e.height),setTimeout(()=>URL.revokeObjectURL(s),6e3)},"image/png")}};function Rr(){return!document.querySelector("meta[name=afterglow-offline]")||!("serviceWorker"in navigator)?"":'<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download\u2026</p><button id="pack-city" disabled>Download city + radio</button>'}function Pr(a){let e=a.querySelector("#pack-status"),i=a.querySelector("#pack-city");if(!e||!i)return;let t=!1;function s(n){t=n,i.disabled=!1,e.textContent=n?"All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.":"Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.",i.textContent=n?"Remove offline download":"Download city + radio"}async function r(n){let o=i,l=e;o.disabled=!0;let c=()=>{o.disabled=!1,l.textContent="The offline download is unavailable. Check the connection and free space, then try again."},f=setTimeout(c,12e3),p=new MessageChannel;try{let g=await navigator.serviceWorker.ready;if(!g.active||!o.isConnected){clearTimeout(f);return}p.port1.onmessage=({data:u})=>{clearTimeout(f),u.done?(f=setTimeout(c,6e4),l.textContent="Saving Prism Bay  \u2022  "+u.done+" / "+u.total):(p.port1.close(),u.error?c():s(u.ready))},g.active.postMessage(n,[p.port2])}catch{clearTimeout(f),c()}}i.onclick=()=>{e.textContent=t?"Removing the offline copy\u2026":"Preparing the city\u2026",r(t?"pack-clear":"pack-save")},r("pack-status")}function Cr(a){let e=(t,s,r)=>`<i data-pad="${t}" style="left:${s/3.8}%;top:${r/2.1}%">${J(t)}</i>`,i=t=>`<span>${J(a.pad(t))} ${t}</span>`;return`<div class="diagram">
  <div>${i("manual")}${i("slide")}<span>${J(10)} Skate</span><span>${J(8)} Map</span></div>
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
  <div>${i("boost")}${i("special")}<span>${J(11)} Look</span><span>${J(9)} Menu</span></div>
 </div><div class="face-guide">${i("jump")}${i("spin")}${i("grab")}${i("flip")}</div>`}function _r(a,e){for(let i of a.querySelectorAll("[data-pad]")){let t=+i.dataset.pad;if((e.edge|e.released)&1<<t&&i.classList.toggle("down",j(e.bits,t)),t===10||t===11){let[s,r]=t===10?[e.x,e.y]:[e.rx,e.ry],n=s*32+"% "+r*32+"%";i.style.translate!==n&&(i.style.translate=n)}}}var Pt=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore","Switchback"],$r=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],De=a=>Math.floor(a).toLocaleString("en-US");var sn={pause:"M8 5v14m8-14v14",sound:"M4 10h4l5-4v12l-5-4H4z M16 9q3 3 0 6 M19 6q6 6 0 12",mute:"M4 10h4l5-4v12l-5-4H4z M17 10l4 4m-4 0 4-4",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",close:"M5 5l14 14M5 19L19 5",play:"M6 4l13 8-13 8z",help:"M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v-.2",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",bolt:"M14 2 4 14h7l-1 8 10-13h-7z",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",next:"M4 5l11 7-11 7ZM19 5v14",back:"M20 5 9 12l11 7ZM5 5v14",flag:"M5 21V4q3-3 7 0t7 0v10q-3 3-7 0t-7 0"},Te=a=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${sn[a]}"/></svg>`,vt=a=>Le("../art/skater-"+a+".webp"),Dr=(a,e)=>a.style.transform="scaleX("+K(e,0,1)+")";function fe(a,e){a.textContent!==e&&(a.textContent=e)}var nn=["grab","spin","flip","special","boost","manual","slide","grind","jump"];function on(){return nn.map(a=>{let e=Se[a],i=a==="boost"?Te("bolt"):a==="jump"?'<svg viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"><path fill="currentColor" d="M0 12 16 0l16 12-16-5zM0 24l16-13 16 13-16-6z"/></svg>':"";return`<button data-touch="${e.key}" data-move="${a}" aria-label="${e.title}">${i}<span>${e.touch}</span></button>`}).join("")}var ln=[["help","Controls","KeyH"],["sound","Toggle sound","KeyN"],["full","Fullscreen","F11"],["pause","Pause","Escape"]],la=class{constructor(e,i,t,s,r){this.host=e;this.input=i;this.radio=t;this.hints=s;this.atlas=r;e.innerHTML=`<div id="hud">
   <div class="vitals">
    <div class="pinhead"><img id="avatar" alt=""/></div>
    <div class="gauge"><div><strong id="drive">Flow</strong><span id="percent">0%</span></div><div class="fill"><i id="tank"></i></div></div>
    <div class="score"><span id="score">0</span> PTS</div>
   </div>
   <div class="hud-tools">${ln.map(([n,o,l])=>`<button title="${o}" aria-label="${o}" id="btn-${n}" data-cmd="${l}">${Te(n)}</button>`).join("")}</div>
   <button id="job" data-cmd="Enter"><span id="task">Night Shift</span><strong id="mission"></strong><b id="job-info"></b><small id="split" hidden></small><i id="job-command" aria-hidden="true">${J(13)}</i></button>
   <div id="pulse" hidden><span></span>\u2605</div>
   <div class="chain" id="chain" hidden><strong><span id="pot"></span> <i id="multi"></i></strong><b id="move"></b><div class="fill"><i id="timer"></i></div></div>
   <div id="combo" hidden></div>
   <div id="balance" hidden><b>Balance</b><div><i></i></div></div>
   <button class="local" data-cmd="KeyM" aria-label="Open map">
    <canvas id="radar" width="298" height="298" aria-label="Local street map"></canvas><span id="compass">N</span>
    <b id="district"></b><i id="map-command" aria-hidden="true">${J(8)}</i>
   </button>
   <div class="tach"><div class="km"><strong id="speed">0</strong><span>KM/H</span></div><div id="style">Skate</div></div>
   <div class="on-air" id="on-air" hidden><img alt=""><span>PRISM FM <strong></strong></span></div>
   <div id="arrow" hidden><b>\u25B2</b><span></span></div>
   <div id="hint" hidden></div><div id="notice" role="status" hidden></div>
   <div id="pad" hidden><div id="stick" aria-label="Push up to skate, pull back to brake and move sideways to steer"><b></b><i>Auto</i></div>
    <div class="touch-actions">${on()}</div>
    <button id="touch-reset" data-cmd="KeyR" aria-label="Reset">\u21BB</button>
    <button id="touch-e" data-cmd="KeyE">Remix</button><button id="touch-p" data-cmd="KeyP">+ Gate</button>
   </div>
   <output id="stats" hidden></output>
  </div><div id="pause" role="dialog" aria-modal="true" aria-label="Afterglow Circuit menu" hidden></div>`,this.el=e.querySelector("#hud"),this.dialog=e.querySelector("#pause");for(let n of this.el.querySelectorAll("[id]"))this.fields[n.id]=n;this.el.onclick=n=>{let o=n.target.closest("[data-cmd]")?.dataset.cmd;o&&(i.unlock(),i.command(o))},this.el.querySelectorAll("[data-touch]").forEach(n=>i.touchButton(n,n.dataset.touch)),i.joystick(this.fields.stick),t.song=n=>this.record(n),s.notify=n=>this.notice(n),this.settings()}host;input;radio;hints;atlas;el;dialog;fields={};timer=0;musicTimer=0;hitTimer=0;mapWait=0;hintTime=0;lastSerial=0;lastBank=0;lastFail=0;state="";zone=-1;hide=!1;profile=!1;touch=!1;settings(){let e=this.hints.run.player,i=e.settings,t=this.input.device;this.host.dataset.device!==t&&(this.hintTime=0),this.host.dataset.device=t,this.touch=t==="touch"||i.touch&&t!=="xbox",this.fields["btn-pause"].innerHTML=t==="xbox"?J(9):Te("pause"),this.el.classList.toggle("touch",this.touch),this.fields.pad.hidden=!this.touch,this.el.classList.toggle("alternate-hands",i.stickRight),this.el.style.setProperty("--pad-scale",String(Math.max(.85,Math.min(1.15,i.touchScale/100)))),this.el.style.setProperty("--pad-alpha",String(Math.max(.35,Math.min(1,i.touchOpacity/100)))),this.fields.avatar.src=vt(e.active),this.host.classList.toggle("contrast",i.contrast),this.host.classList.toggle("reduce",i.reduced),this.fields["btn-sound"].innerHTML=Te(this.radio.muted?"mute":"sound")}record(e){let i=this.fields["on-air"];i.hidden=!1,this.musicTimer=3.72,i.querySelector("img").src=Le("../art/"+be[e].art),i.querySelector("strong").textContent=be[e].title}notice(e,i=3){fe(this.fields.notice,e),this.timer=i,this.fields.notice.hidden=!1}pop(e,i=!1){let t=this.fields.combo;t.hidden=!1,t.className=i?"lost":"",fe(t,e),this.hitTimer=1.05,t.getAnimations().forEach(s=>{s.currentTime=0,s.play()})}onZone(e,i=!1){fe(this.fields.district,F[e].name),this.zone=e,i||this.notice("Now skating  /  "+F[e].name,2.45)}guide(e){let i=this.hints.run,t=i.event,s=this.touch?"touch":this.input.device,r=this.input.layout,n=o=>r.prompt(o,s);return this.touch?i.player.settings.hints?i.pending?"Push the stick up to start":e[d.mode]===6?"Tap Jump to pull up":t&&i.guide&&i.approach()&&e[d.speed]<2?i.guide.note:!t&&!this.hints.tracing&&this.hints.near<0&&this.hintTime<5?e[d.speed]<.5?"Stick up to skate   \u2022   Swipe to look":"Slide from Jump to a trick":"":"":this.hints.near>=0?n("remix")+" Remix wall "+Xe(this.hints.near+1):this.hints.tracing?n("gate")+" Drop gate   \u2022   "+(s==="xbox"?n("pause")+" Routes":"<kbd>U</kbd> Edit route"):i.player.settings.hints?e[d.mode]===6?n("jump")+" Pull up":i.pending?(s==="xbox"?r.movement(s)+" \u2191":r.direction("push"))+" Push off to start the clock":i.guide&&i.approach()&&(e[d.speed]<2||i.state[H.elapsed]-i.state[H.last_touch]<6)?i.guide.note:t?.kind===8?n("jump")+" Jump on the pulse":t?.goal===3?n("manual")+" Hold for manual    "+(s==="xbox"?r.movement(s):r.direction("left")+" "+r.direction("right"))+" Balance":t?.goal===7?"Build Flow, then hold "+n("boost")+" to boost":t?.goal===2||t?.goal===14?"Land on a rail   \u2022   Hold "+n("grind")+" for assist":t?.goal===5?n("slide")+" Hold to slide":(e[d.mode]===2||e[d.mode]===3)&&this.hintTime<75?n("jump")+" Jump off   "+n("grab")+" Trick":t&&this.hintTime>4?"":this.hintTime<45&&e[d.speed]<.5||this.hintTime<4?r.movement(s)+" Skate   "+n("jump")+" Jump   "+(s==="xbox"?n("grab")+" Grab   "+n("spin")+" Spin":"<kbd>H</kbd> Controls"):this.hintTime<10?n("jump")+" Jump twice   "+n("grab")+" Grab   "+n("spin")+" Spin":this.hintTime<18?n("flip")+" Flip   "+n("special")+" Special   "+n("boost")+" Boost":this.hintTime<26?n("map")+" Map   "+n("reset")+" Reset   "+n("pause")+" Menu":"":""}draw(e,i,t,s,r,n){if(this.el.hidden=this.hide,this.hide)return;let o=this.fields,l=this.hints,c=l.run,f=this.radio,p=c.player,g=c.event,u=e[d.high_flow]>0,m=c.state;this.hintTime+=e[d.distance]>.5?t:0,this.timer-=t,this.mapWait-=t,this.musicTimer-=t,this.hitTimer-=t,o["on-air"].hidden=this.musicTimer<=0||this.touch||!!g,o.stick.classList.toggle("cruising",this.input.cruising),o["job-command"].hidden=!!g||l.tracing,o["touch-e"].hidden=l.near<0,o["touch-p"].hidden=!l.tracing,o.notice.hidden=this.timer<=0,o.combo.hidden=this.hitTimer<=0,e[d.serial]>this.lastSerial&&e[d.last]!==58&&e[d.last]!==39&&e[d.award]>70&&this.pop(Pt[e[d.last]]+"!"),e[d.combo_count]>this.lastBank&&this.pop("+"+De(e[d.banked])+" banked"),e[d.fail_count]>this.lastFail&&this.pop("Rough landing",!0),this.lastSerial=e[d.serial],this.lastBank=e[d.combo_count],this.lastFail=e[d.fail_count],Dr(o.tank,e[d.flow]*.01),fe(o.drive,u?"On fire":"Flow"),o.tank.classList.toggle("full",u),fe(o.percent,Math.floor(e[d.flow])+"%"),fe(o.score,De(e[d.bank])),fe(o.speed,String(Math.round(e[d.speed]*3.6))),fe(o.style,e[d.boosted]?"Boost":$r[e[d.mode]]),o.chain.hidden=e[d.combo]<=0,o.chain.hidden||(fe(o.pot,De(e[d.combo])),fe(o.multi,"\xD7"+e[d.multiplier].toFixed(2)),fe(o.move,Pt[e[d.last]]+"  +"+De(e[d.award])),Dr(o.timer,e[d.expiry]/(2.25*e[d.tolerance]))),o.balance.hidden=![2,4].includes(e[d.mode])||p.settings.autoBalance,o.balance.hidden||(o.balance.querySelector("i").style.left=K(50+e[d.balance]/e[d.tolerance]*50,1,99)+"%"),this.mapWait<0&&(this.atlas.draw(o.radar,e,55,i[36],-1,l.pin),o.compass.style.transform="rotate("+-i[36]+"rad) translateY(-415%) rotate("+i[36]+"rad)",this.mapWait=.08);let y=ve[p.stage];if(g?(fe(o.task,qi(m[H.limit]-m[H.elapsed])+(c.pending?"  /  Ready":"")),fe(o.mission,g.title),fe(o["job-info"],c.describe()),o.job.classList.toggle("urgent",m[H.limit]-m[H.elapsed]<10)):(fe(o.task,l.tracing?"Recording":y?"Story  "+Xe(p.stage+1)+" / 52":"Afterparty"),fe(o.mission,l.tracing?l.draft.length-1+(l.draft.length===2?" gate":" gates"):y?.title||"Free roam"),fe(o["job-info"],l.tracing?"Edit route   \u2197":this.touch?"Open   \u2197":this.input.gamepad?"Open call":"Enter   \u2197"),o.job.classList.remove("urgent")),o.split.hidden=!g||c.gapUntil<=m[H.elapsed],o.split.hidden||(o.split.classList.toggle("ahead",c.gap<=0),fe(o.split,(c.gap>0?"+":"\u2212")+Math.abs(c.gap).toFixed(2)+"s  /  ghost")),o.pulse.hidden=g?.kind!==8,!o.pulse.hidden){let x=m[H.elapsed]*m[H.rhythm]/60%1;o.pulse.querySelector("span").style.transform="scale("+(2.1-x*1.1)+")",o.pulse.classList.toggle("lit",x>.78||x<.22)}let h=c.approach(),b=h||l.target;if(o.arrow.classList.toggle("via",!!h),o.arrow.hidden=!b,b){let[x,L,w]=b,S=Ra(Math.atan2(x-e[d.x],e[d.z]-w)-i[36]),I=Math.hypot(x-e[d.x],w-e[d.z]),B=L===-1?w<-475&&w>-675&&x>-110&&x<110?16:0:L,P=fr(i,x,B+3.55,w),k=P.w>0&&P.x>.17&&P.x<.81&&P.y>.14&&P.y<.79;o.arrow.style.left=(k?P.x:K(.5+S*.31,.12,.88))*100+"%",o.arrow.style.top=(k?Math.max(.13,P.y-.045):.29)*100+"%",o.arrow.querySelector("b").style.transform="rotate("+(k?Math.PI:S)+"rad)",fe(o.arrow.querySelector("span"),(h?"Via  ":"")+Math.round(I)+" m"+(L>=0&&L>e[d.y]+3?" \u2191":""))}let v=this.guide(e);v!==this.state&&(o.hint.innerHTML=v,this.state=v),o.hint.hidden=!v,o.stats.hidden=!this.profile,this.profile&&fe(o.stats,`${r}  /  ${s} fps \u2022 ${n} instances \u2022 ${this.atlas.city.zones.size} districts
x ${e[d.x].toFixed(2)} y ${e[d.y].toFixed(2)} z ${e[d.z].toFixed(2)}  \u03B8 ${e[d.yaw].toFixed(2)} \u2022 ${c.k.count} shapes
vy ${e[d.vy].toFixed(1)} \u2022 phase ${e[d.mode]} \u2022 coyote ${e[d.coyote].toFixed(2)} \u2022 chain ${e[d.chain]}`)}};var Ir=()=>new URL("../",import.meta.url).href,G=(a,e,i="")=>`<button class="${i}" data-act="${a}">${e}</button>`;function st(a,e,i,t){return`<label class="pref">${a}<select data-select="${t}" aria-label="${a}">${e.map((s,r)=>`<option value="${r}" ${i===r?"selected":""}>${ye(s)}</option>`).join("")}</select></label>`}function _e(a,e){return`<div class="head-row"><h2>${a}</h2><p>${e}</p></div>`}function Fr(a,e,i){let t=e.data,s=me[a.speaker],r=t.records[a.id],n=!!i,o=i?.win,l=a.index<0,c=a.index===51&&o,f=a.seconds*([1.55,1,.8][e.settings.difficulty]||1),p=aa(a.zone,a.gates[0]?.[4])?.note??(a.kind===4?"Reconnect the three walls. The mint arrows suggest a path. Take any shortcut you like.":Ii[a.kind]),g=n?o?c?"Festival live!":i.personal?"Personal best":"Delivered":"Try another line":l?"Local event":a.chapter===7?"Finale":"Chapter "+(a.chapter+1)+" / "+At[a.chapter][0];return`<article class="conversation" style="--d:${F[a.zone].color}">
  <div class="caller"><img src="${vt(a.speaker)}" alt=""><b>${s.name}</b></div>
  <div class="call">
   <span class="eyebrow">${g}</span>
   <h2>${ye(a.title)}</h2>
   <p class="talk">${o?ye(a.ending):n?ye(i.why)+". "+ye(p):ye(a.line)}</p>
   ${n?`<div class="results">${[["Time",Et(i.elapsed)],["Score",De(i.score)],["Chain",String(i.chain)],["Rep","+"+i.rep]].map(([u,m])=>`<div>${u}<strong>${m}</strong></div>`).join("")}</div>`:`<div class="ticket"><b>${F[a.zone].name}  /  ${Qt[a.kind]}  /  ${qi(f)}</b>
   <strong>${Yt(a)}</strong>${a.line===p?"":"<p>"+p+"</p>"}</div>`}
   ${r?`<p class="pb">Best  \u2022  ${Et(r.time)}   /   ${De(r.score)} pts   /   ${me[r.skater]?.nick||"Local"}</p>`:""}
   <div class="row actions-call">
   ${n&&o&&!l&&ve[e.stage]?G("next","Next call \u2192","main-action"):""}
   ${G("start",n?"Retry":"Start ride \u2197",!o||l?"main-action":"soft")}
   ${r&&a.gates.length&&a.kind!==5?G("ghost","Race ghost"):""}
   ${G("resume",n?"Free roam":"Back to city")}</div>
  </div></article>`}function Br(a){let e=(r,n,o)=>{let l=Se[r],c=it.includes(r)?a.keys(r):l.label;return[n??l.title,c,J(a.pad(r)),o??l.touch]},t=[["Push / brake",a.key("push")+" / "+a.key("brake"),J(10)+" \u2191 \u2193","Stick \u2191 \u2193"],["Carve & balance",a.key("left")+" / "+a.key("right"),J(10)+" \u2190 \u2192","Stick \u2190 \u2192"],["Look around","Right drag",J(11),"Swipe"],e("jump","Jump twice / kick off"),e("boost","Boost with Flow"),e("slide","Drift / slide"),e("manual","Manual"),["Quick 180",a.key("brake")+" + "+a.key("slide"),J(10)+" \u2193 + "+J(a.pad("slide")),"Stick \u2193 + Slide"],e("grind","Grind assist"),e("grab"),e("spin"),e("flip"),e("special"),e("reset","Retry / respawn","\u21BB"),e("remix","Paint / studio"),e("map"),e("story","Story call"),e("gate","Drop a gate"),["Change track","[ / ]",J(14)+J(15),"Settings"],e("pause")].map(r=>`<tr>${r.map(n=>"<td>"+n+"</td>").join("")}</tr>`).join(""),s=["Neutral","\u2190","\u2192","\u2191","\u2193","\u2196","\u2197","\u2199 or \u2198"];return _e("Field guide","Your momentum carries through jumps, transfers and wall kicks.")+`
 <div class="columns manual"><div><h3>Controls</h3>
 <table class="keymap"><thead><tr><th>Action</th><th>Keys</th><th>Xbox</th><th>Touch</th></tr></thead><tbody>${t}</tbody></table>
 ${G("remap","Remap controls \u2197","remap-link")}
 <h3>Keyboard & mouse</h3>
 <p>Left drag to steer, middle click to jump and scroll to zoom. Arrow keys also skate. Use H for this guide, O for photo mode, N to mute, U for Routes, B to hide the HUD and F3 for telemetry.</p>
 <h3>Touch</h3><p>Keep one thumb on the stick. Slide the other from Jump onto any trick. Swipe the open street to look around. Enable auto-push in Settings to keep skating after a forward nudge. Pull back to brake.</p>
 </div><div><h3>Xbox controls</h3>${Cr(a)}
 <p>Use ${J(a.pad("grind"))} for extra rail assist and ${J(a.pad("reset"))} to retry. Use the bumpers to change tabs. Move through menus with the D-pad, then press A to select or B to go back.</p>
 <h3>Trick book</h3><p>Tap a trick at takeoff or in the air. Hold a direction as you tap for a variation. Finish a rotation before landing. Try the same buttons on a rail or a wall.</p>
 <table><thead><tr><th>Stick</th><th>Grab</th><th>Spin</th><th>Flip</th><th>Pro</th></tr></thead><tbody>${s.map((r,n)=>`<tr><td>${r}</td>${[1,9,17,25].map(o=>"<td>"+Pt[o+n]+"</td>").join("")}</tr>`).join("")}
 ${["Rail","Wall"].map((r,n)=>`<tr><td>${r}</td>${[0,1,2,3].map(o=>"<td>"+Pt[43+n*4+o]+"</td>").join("")}</tr>`).join("")}</tbody></table>
 <h3>Switchback</h3><p>Pull back and tap Slide to carve a tight 180. Lean left or right to pick a side. Release the brake to carry your speed out of the turn. A jump lets you exit early.</p>
 <h3>Keep the chain alive</h3><p>Land cleanly, then link another move before the yellow bar runs out. Keep the balance needle centered. Repeats earn less. Above 80% Flow you get higher jumps, longer wall rides and stronger air control.</p>
 <h3>Read the street</h3><p>Mint diamonds mark Remix walls. Stars power springboards. Tiny white dots are vinyl chips and pink dots are rare pressings. Earn reputation from chips, jobs and art to unlock gear. Touch players can use the on-screen stick and trick buttons together.</p></div></div>`}function Ur(a){let e=a.data,i=Ce.reduce((n,[o])=>n+at(o).filter((l,c)=>mt(o,c)<=a.rep).length,0),t=[["Story calls",a.stage+" / 52"],["Side events",Qe.filter(n=>e.records[n.id]).length+" / 105"],["Chips",e.chips.length+" / 126"],["Secret pressings",a.secrets+" / 21"],["Remix walls",Object.keys(e.murals).length+" / 21"],["Gear",i+" / "+Sr],["Distance",(e.far/1e3).toFixed(2)+" km"],["Time",Math.floor(e.minutes)+" min"],["Best chain",De(e.best)],["Points banked",De(e.total)]],s=[["First pressing",e.chips.length>=1,"Collect a vinyl chip"],["Night Shift",a.stage>0,"Finish the first story call"],["Route planner",e.courses.length>0,"Publish a line to your route book"],["House painter",Object.keys(e.murals).length>=3,"Light three walls"],["Wide awake",new Set(e.visits).size===7,"Skate all seven districts"],["All city",a.lights.every(n=>n===7),"Light every wall"],["Selector",a.secrets===21,"Find all secret pressings"],["Headliner",e.story,"Throw the festival"]],r=Object.keys(e.records).reverse().map(n=>{let o=e.records[n],l=ve.find(c=>c.id===n)||Qe.find(c=>c.id===n);return`<tr><td>${l?ye(l.title):"Custom line"}</td><td>${me[o.skater]?.nick||"Local"}</td><td>${Et(o.time)}</td><td>${De(o.score)}</td></tr>`}).join("");return _e("Your record",a.rep+" rep   /   "+(a.available?"Saved on this device":"Session only"))+`
 <div class="totals">${t.map(([n,o])=>`<div><span>${n}</span><b>${o}</b></div>`).join("")}</div>
 <div class="columns"><div><h3>Achievements</h3><div class="badge-list">${s.map(([n,o,l])=>`<div class="${o?"won":""}"><b>${o?"\u2605":"\u2606"} ${n}</b><span>${l}</span></div>`).join("")}</div></div>
 <div><h3>Personal bests</h3>${r?`<table><thead><tr><th>Run</th><th>Rider</th><th>Time</th><th>Score</th></tr></thead><tbody>${r}</tbody></table>`:"<p>Your fastest lines and highest scores will land here. Finish a job to save a record.</p>"}</div></div>`}function Hr(a,e,i){let t=a.settings,s=(l,c,f,p,g=1)=>`<label class="pref">${l}<span><input aria-label="${l}" type="range" min="${f}" max="${p}" step="${g}" value="${t[c]}" data-set="${c}"><b>${t[c]}</b></span></label>`,r=(l,c)=>`<label class="pref">${l}<input aria-label="${l}" type="checkbox" ${t[c]?"checked":""} data-set="${c}"></label>`,n=(l,c,f)=>st(l,f,Number(t[c]),"set-"+c),o=be[e.index];return _e("Settings",i+"   /   Saved on this device")+`<div class="columns prefs">
 <div><h3>Skating</h3>
 ${n("Difficulty","difficulty",["Easy","Arcade","Expert"])}
 ${n("Rail assist","assist",["Manual only","Standard","Wide"])}
 ${r("Automatic balance","autoBalance")}
 ${r("Control hints","hints")}
 ${r("Touch controls","touch")}
 ${r("Touch auto-push","autoPush")}
 ${r("Right-hand joystick","stickRight")}
 ${s("Touch size (%)","touchScale",85,115,5)}
 ${s("Touch opacity (%)","touchOpacity",35,100,5)}
 ${s("Steering response","steering",.4,1.6,.05)}
 ${s("Camera sensitivity","sensitivity",.3,2.5,.1)}
 ${s("Stick dead zone (%)","deadzone",4,38)}
 ${r("Controller vibration","vibration")}
 ${r("Invert camera tilt","invert")}
 ${G("remap","Remap controls \u2197","remap-link")}
 <h3>Display</h3>
 ${n("Detail","quality",["Auto","Low","Medium","High","Ultra"])}
 ${st("Renderer",["Auto","WebGPU","WebGL 2"],["auto","webgpu","webgl"].indexOf(t.renderer),"renderer")}
 <div class="row" id="reload-hint" hidden><span>Reload to switch renderer.</span>${G("reload","Save & reload")}</div>
 ${r("Edge smoothing (Medium and up)","smoothing")}
 ${n("Frame limit","cap",["Off","30 FPS","60 FPS","120 FPS"])}
 ${s("Field of view","fov",52,92)}
 ${n("Sky","weather",["Live","Sun","Night","Rain"])}
 ${s("Exposure","exposure",52,156)}
 <details class="fx-controls"><summary>Lighting & materials</summary>
 <p>Each switch is saved. Low detail skips the screen effects and water reflection to save GPU time.</p>
 ${Ut.map((l,c)=>`<label class="pref">${l}<input type="checkbox" data-fx="${c}" ${t.effects&1<<c?"checked":""}></label>`).join("")}</details></div>
 <div><h3>Accessibility</h3>
 ${r("Reduce motion","reduced")}
 ${r("High contrast HUD","contrast")}
 <p>Easy adds time, wider landing windows and more balance range. Changes to event timers apply at the next start.</p>
 <h3>Prism FM</h3><div class="radio-sheet">
 <img src="${Le("../art/"+o.art)}" alt=""><div><b>${o.title}</b><p>${o.genre}</p>
 <div class="row">${G("previous",Te("back"))}${G("mute",Te(e.muted?"mute":"sound"))}${G("skip",Te("next"))}${G("auto","Auto DJ")}</div></div></div>
 ${s("Music","volume",0,100)}${s("Sound effects","fx",0,100)}
 ${st("Track",be.map(l=>l.title),e.index,"radio")}
 <h3>Tools</h3><div class="row">${G("fullscreen","Fullscreen")}${G("profiler","Telemetry")}${G("backup","Export save")}${G("restore","Import save")}${G("defaults","Defaults")}</div>
 <input id="save-file" type="file" hidden accept=".json,application/json" aria-label="Choose an Afterglow save">
 <p>Back up progress, artwork, routes, records and controls. Ghost recordings stay on this device.</p>
 <div id="save-check" hidden><h3>Replace this save?</h3><p id="save-info"></p>
 <div class="row">${G("restoreCancel","Keep current save")}${G("restoreApply","Replace & reload")}</div></div>
 <p id="setting-note" aria-live="polite">${e.fault?"Audio unavailable on this device.":""}</p>${Rr()}</div>
 </div>`}function Gr(a){let e=t=>t.map(s=>{let r=Ci(s),n=`<button data-act="key-${s}" aria-label="${r} keyboard">${a.key(s)}</button>`,o;if(s in St)o=J(10)+" "+St[s].axis;else{let l=s,c=J(a.pad(l));o=s==="map"||s==="remix"?c:`<button data-act="pad-${s}" aria-label="${r} controller">${c}</button>`}return`<div class="bind-row"><strong>${r}</strong>${n}<div>${o}</div></div>`}).join(""),i=(t,s)=>`<section><div class="bind-head"><h3>${t}</h3><span>Key</span><span>Xbox</span></div>${e(s)}</section>`;return _e("Remap controls","Changes save on this device")+`
 <div class="bind-info"><p id="bind-status" role="status">Pick a key or an Xbox button, then press its replacement. Occupied slots swap.</p>
 <button data-act="cancelbind" hidden>Cancel</button></div>
 <div class="columns bind-grid">
 ${i("Skating",["push","brake","left","right","jump","boost","slide","manual"])}
 ${i("Style & city",["grab","spin","flip","special","grind","reset","remix","map"])}
 </div><p>Arrow keys, stick directions, touch controls and menu shortcuts stay the same. Reserved buttons have no box.</p>
 <div class="row bind-actions">${G("bound","Done","main-action")}${G("unbind","Restore controls")}</div>`}var ca=class{constructor(e,i,t){this.box=e;this.input=i;this.save=t}box;input;save;pending;status(e){let i=this.box.querySelector("#bind-status");i&&(i.textContent=e)}cancel(e="Assignment canceled."){if(!this.pending)return;this.pending=void 0,this.input.captureKey=void 0,this.box.querySelector(".listening")?.classList.remove("listening");let i=this.box.querySelector("[data-act=cancelbind]");i&&(i.hidden=!0),this.status(e)}set(e){let i=this.pending;if(!i)return;let t=this.input.layout.assign(i.id,e);if(!t){this.status(i.kind==="key"?"Reserved key. Try another key or press Esc to cancel.":"Pick A, B, X, Y, a shoulder button, a trigger or a stick click. Menu cancels.");return}this.cancel(),this.save(t),this.status(Ci(i.id)+" saved.")}action(e,i){if(this.cancel(),e==="unbind"&&(this.save(ut()),this.status("Original controls restored.")),e!=="key"&&e!=="pad")return;let t=it.find(s=>s===i);t&&(this.pending={kind:e,id:t},this.box.querySelector('[data-act="'+e+"-"+t+'"]')?.classList.add("listening"),this.box.querySelector("[data-act=cancelbind]").hidden=!1,this.status(Ci(t)+" \xB7 "+(e==="pad"?"Press an Xbox button. Menu cancels.":"Press a key. Esc cancels.")),this.input.captureKey=s=>{s==="Escape"?this.cancel():e==="key"&&this.set(s)})}poll(e){if(!this.pending)return!1;if(j(e.edge,9)||j(e.edge,8)||this.pending.kind==="key"&&j(e.edge,1))this.cancel();else if(this.pending.kind==="pad"){for(let i=0;i<16;i++)if(j(e.edge,i)){this.set(i);break}}return!0}};function Nr(a,e){let i=a.hints.run,t=i.player,s=i.event,r=t.stage,n=ve[r],o=s||n||Qe[e*15],l=F[e];return _e("On hold",l.name+"   /   "+l.local)+`<div class="ride-view">
  <div class="flyer" style="--d:${l.color}"><img src="${vt(t.active)}" alt=""><b>${me[t.active].nick}</b></div>
  <div class="call"><span class="eyebrow">${s?"In progress":n?"Next story call   /   "+Xe(r+1):"Afterparty  /  Local event"}</span>
  <h2>${ye(o.title)}</h2><p>${F[o.zone].name}   \u2022   ${Yt(o)}</p>
  <div class="row">${G("resume","Resume \u2197","main-action")}${s?G("restart","Retry")+G("quit","Leave event"):G(n?"next":"local","View call")}</div>
  <h3>${i.guide?"Suggested approach":"Locals say"}</h3><p>${i.guide?.note??l.guide}</p>
  <div class="row">${G("help","Controls")}${G("reset","Respawn")}${G("photo","Photo mode")}${G("fullscreen","Fullscreen")}<a class="btn" href="${Ir()}">Exit to site \u2197</a></div>
  </div></div>`}function jr(a,e){let i=F[e],t=a.hints.run.player,s=t.lights[e];return _e(i.name,i.local+"   /   "+i.spot)+`<div class="map-page">
  <div><canvas width="780" height="780" aria-label="Neighborhood map. Select a spot to place a waypoint."></canvas>
   <div class="map-legend"><span>\u25B2 You</span><span>\u25C6 Remix</span><span>\u2022 Vinyl</span><span>\u25CF Secret</span></div></div>
  <div><div class="city-layout">${[3,6,-1,4,1,5,2,0,-1].map(r=>r<0?"<div></div>":`<button style="--d:${F[r].color}" data-act="zone-${r}" aria-pressed="${r===e}">${F[r].name}</button>`).join("")}</div>
  <p>${i.bio}</p><p class="map-progress">${t.data.chips.filter(r=>Math.floor(r/18)===e).length}/18 chips   \u2022   ${Qe.filter(r=>r.zone===e&&t.data.records[r.id]).length}/15 local events</p>
  <div class="row">${G("warp",a.hints.run.event?"Leave job & travel \u2197":"Fast travel \u2197","main-action")}${e===2?G("pier","Breakwater \u2197"):""}${G("local","Local events")}</div>
  <h3>Pin a Remix wall</h3><div class="row">${Xt[e].map((r,n)=>G("pin-"+n,(s&1<<n?"\u2605 ":"")+["Street","West","East"][n]+(r[1]>(e===6?16:1)?" \u2191":""))).join("")}</div>
  <p>Tap the map to place a waypoint. A job\u2019s gates take priority while you ride.</p></div></div>`}function Or(a,e,i,t){let s=t?Qe.filter(r=>r.zone===e):ve.filter(r=>r.chapter===i);return _e("Dispatch",Xe(a.stage)+" / 52 story calls   \u2022   "+Qe.filter(r=>a.data.records[r.id]).length+" / 105 local events")+`<div class="row shelf">${G("story","Story",t?"":"on")}${G("side","Local events",t?"on":"")}
 ${t?st("District",F.map(r=>r.name),e,"events"):st("Chapter",[...At.map(([r],n)=>n+1+"   "+r),"8   The festival"],i,"chapter")}</div>
 <div class="jobs">${s.map(r=>{let n=a.data.records[r.id];return`<button data-act="job-${r.id}" ${!t&&r.index>a.stage?"disabled":""}>
   <img src="${vt(r.speaker)}" alt=""><span><small>${Qt[r.kind]}   /   ${F[r.zone].name}</small><strong>${ye(r.title)}</strong></span>
   <span class="description">${Yt(r)}</span><b>${n?"\u2605 "+Et(n.time):!t&&r.index>a.stage?"Locked":"Open \u2197"}</b></button>`}).join("")}</div>`}function Wr(a,e,i){let t=a.active,s=me[t],r=Ce[e][0],n=a.data.outfits[t]?.[r],o=["Push","Turn","Lift","Glide","Style","Balance"];return`<div class="gear-page">
  <div class="turntable"><div id="model" role="group" tabindex="0" aria-label="3D outfit preview. Drag or use the arrow keys to rotate."></div>
   <div class="row fitting">
   <button data-act="left" aria-label="Rotate left">${Te("left")}</button>
   ${["Full","Face","Fit","Skates"].map((l,c)=>`<button data-act="focus-${c}" aria-pressed="${c===i}">${l}</button>`).join("")}
   <button data-act="right" aria-label="Rotate right">${Te("right")}</button>
   </div></div>
  <div class="rack"><div class="row person"><h2>${s.name}</h2><span>${s.role}   /   ${a.rep} rep</span></div>
   <p>\u201C${s.line}\u201D</p>
   <div class="faces">${me.map((l,c)=>`<button data-act="skater-${c}" aria-pressed="${t===c}" aria-label="${l.name}" title="${l.name}"><img src="${vt(c)}" alt=""></button>`).join("")}</div>
   <div class="abilities">${s.stats.map((l,c)=>`<div>${o[c]}<i style="--p:${(l-.8)*180}%"></i></div>`).join("")}</div>
   ${st("Customize",Ce.map(l=>l[1]),e,"slot")}
   <div class="gear-picks">${at(r).map((l,c)=>{let f=Ia(r,c),p=mt(r,c);return`<button title="${l}${p>a.rep?" \u2022 "+p+" rep":""}" aria-label="${l}" data-act="wear-${c}" aria-pressed="${c===n}" ${p>a.rep?"disabled":""} style="${f?"background:"+ii(f):""}">${f?"":l}${p>a.rep?"<span>"+p+"</span>":""}</button>`}).join("")}</div>
   <p>${n===void 0?"Original":at(r)[n]}   \u2022   Earn rep from chips, murals and events. Numbers show rep needed.</p>
   <div class="row">${G("resume","Skate \u2197","main-action")}${G("factory","Original fit")}${G("patch","My print")}</div>
  </div></div>`}function qr(a){let e=a.hints,i=e.run.player,t=e.tracing&&e.draft.length;return _e("Route book","Record up to 41 gates and share your own challenge.")+`<div class="columns routes"><div><h3>${t?"Editing line   /   "+Math.max(0,e.draft.length-1)+" gates":"Make a new line"}</h3>
 <p>Start where you\u2019re standing. Skate to the next spot and use ${Ri("gate",a.input.device)} to drop a checkpoint. Return to Routes to set the rules.</p>
 <div class="row">${t?G("resume","Keep marking \u2197","main-action")+G("remove","Undo gate")+G("cancel","Discard"):G("record",e.run.event?"Leave job & start marking":"Start marking \u2197","main-action")}</div>
 ${t?`<div class="print-rules"><label class="pref">Name<input id="route-name" maxlength="36" value="Line ${i.data.courses.length+1}"></label>
 ${st("Mode",["Circuit","Freestyle","Courier","Ghost race"],0,"kind")}
 <label class="pref">Time in seconds<input id="limit" type="number" min="15" max="900" value="90"></label>
 <label class="pref" id="target-pref" hidden>Points to earn<input id="points" type="number" min="1" max="999999" value="3000"></label>
 ${G("store","Save line")}</div>`:""}
 <h3>Exchange</h3><textarea maxlength="100000" placeholder="Paste an AC1-line code" aria-label="Route code"></textarea>
 <div class="row">${G("import","Load route")}${G("copy","Copy code")}</div><output role="status"></output></div>
 <div><h3>My lines</h3>${i.data.courses.map((s,r)=>{let n=Hi(s);return`<div class="saved-line"><strong>${ye(s.name)}</strong><span>${Qt[s.kind]} \u2022 ${n.gates.length} gates \u2022 ${s.seconds}s</span><div class="row">${G("run-"+r,"Ride")}${G("code-"+r,"Share")}${G("delete-"+r,"Remove")}</div></div>`}).reverse().join("")||"<p>No saved routes yet. You can keep up to 16 lines here. Copy a code to share a route or back it up.</p>"}</div></div>`}var si=["Ride","Map","Jobs","Crew","Studio","Routes","Records","Settings","Help"],da=class{constructor(e,i){this.hud=e;this.host=i;this.box=e.dialog,this.player=e.hints.run.player,this.capture=new ca(this.box,e.input,t=>{this.player.data.layout=t,this.host.set(),this.show("Controls",!0)}),this.box.onclick=t=>{let s=t.target.closest("[data-act]");if(s){this.act(s.dataset.act,s);return}t.target===this.box&&this.tab!=="Studio"&&this.close()},this.box.onchange=t=>{let s=t.target;s.dataset.select&&this.select(s.dataset.select,+s.value)},this.box.oninput=t=>{let s=t.target;if(s.dataset.fx!==void 0){let n=1<<Number(s.dataset.fx),o=this.player.settings;o.effects=s.checked?o.effects|n:o.effects&~n,this.host.set()}let r=s.dataset.set;if(r){let n=s.type==="checkbox"?s.checked:+s.value;Object.assign(this.player.settings,{[r]:n}),s.nextElementSibling&&(s.nextElementSibling.textContent=String(n)),this.host.set()}}}hud;host;box;player;tab="Ride";open=!1;zone=0;chapter=0;side=!1;slot=0;angle=2.85;elevation=.045;zoom=0;busy=!1;board=new Ni;capture;back="Settings";incoming;mapPin;painting;event;result;confirmation="";get markers(){return this.hud.hints}get run(){return this.markers.run}get playerZone(){return this.hud.zone}get isCrew(){return this.open&&this.tab==="Crew"}close(){this.busy||(this.capture.cancel(),this.board.close(),this.mapPin=this.painting=void 0,this.box.hidden=!0,this.box.replaceChildren(),this.open=!1,this.hud.el.hidden=this.hud.hide,this.hud.radio.pause(!1),this.hud.input.clear(),this.canvas(),this.hud.input.canvas.focus({preventScroll:!0}),this.host.set())}canvas(){let e=this.hud.input.canvas;if(this.isCrew){let i=this.box.querySelector("#model")?.getBoundingClientRect();if(i&&i.width&&i.height){let t=this.box.querySelector(".menu-body").getBoundingClientRect(),s=Math.max(0,t.top-i.top),r=i.height-Math.max(0,i.bottom-t.bottom);e.style.cssText=`top:${i.top}px;left:${i.left}px;width:${i.width}px;height:${i.height}px;z-index:4;pointer-events:none;clip-path:polygon(4% ${s}px,100% ${s}px,96% ${Math.max(s,r)}px,0% ${Math.max(s,r)}px);`}}else e.hasAttribute("style")&&e.removeAttribute("style")}show(e,i=!1){if(this.busy)return;this.capture.cancel(),this.open||(this.zone=this.playerZone,this.chapter=Math.min(7,Math.floor(this.player.stage/7)),this.side=!1,this.hud.input.clear(),this.hud.radio.pause(!0),this.open=!0,this.hud.el.hidden=!0,this.box.hidden=!1,this.player.save()),i||(this.confirmation="");let t=this.box.querySelector(".menu-body"),s=t&&i?Array.from(t.querySelectorAll("button,input,select,textarea")).indexOf(document.activeElement):-1;this.incoming=void 0,this.tab=e,this.mapPin=this.painting=void 0;let r=i&&this.box.querySelector(".menu-body")?.scrollTop||0,n=this.player,o="";switch(e){case"Ride":o=Nr(this.hud,this.playerZone);break;case"Map":o=jr(this.hud,this.zone);break;case"Jobs":o=Or(n,this.zone,this.chapter,this.side);break;case"Crew":o=Wr(n,this.slot,this.zoom);break;case"Studio":o=_e("Remix studio",this.markers.near>=0?"Wall "+(this.markers.near+1)+"   /   "+F[this.playerZone].name:"Sketchbook   /   "+n.data.designs.length+" of 12")+'<div id="ink-panel"></div>';break;case"Routes":o=qr(this.hud);break;case"Records":o=Ur(n);break;case"Settings":o=Hr(n,this.hud.radio,this.host.renderer());break;case"Help":o=Br(this.hud.input.layout);break;case"Controls":o=Gr(this.hud.input.layout);break;case"Call":o=Fr(this.event,n,this.result);break}this.box.innerHTML=`<div class="menu-frame ${e==="Call"?"scene":""}"><div class="menu-chrome">
   <img alt="Afterglow Circuit" src="${Le("../art/ac.webp")}">
   <nav aria-label="Game menu">${si.map(f=>`<button data-act="tab-${f}" aria-pressed="${f===(e==="Controls"?this.back:e)}">${f}</button>`).join("")}</nav>
   <button class="close-game" data-act="resume" aria-label="Back to city">${Te("close")}</button>
  </div><div class="menu-body" data-page="${e}">${o}</div><footer class="pad-guide"></footer></div>`;let l=f=>this.box.querySelector(f);if(e==="Controls"&&l(".menu-body").before(l(".bind-info")),l(".menu-body").scrollTop=r,l("nav [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"}),e==="Map"&&this.map(),e==="Settings"&&Pr(this.box),e==="Crew"){let f=l("#model"),p,g=0,u=0;f.onpointerdown=m=>{p!==void 0||m.button!==0||(p=m.pointerId,f.setPointerCapture(p),g=m.clientX,u=m.clientY)},f.onpointermove=m=>{p===m.pointerId&&(this.angle-=(m.clientX-g)*Math.PI*1.8/f.clientWidth,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+(m.clientY-u)*.006)),g=m.clientX,u=m.clientY)},f.onlostpointercapture=()=>{p=void 0},f.onkeydown=m=>{m.code.startsWith("Arrow")&&(m.preventDefault(),m.stopPropagation(),m.code==="ArrowLeft"&&(this.angle-=.17),m.code==="ArrowRight"&&(this.angle+=.17),m.code==="ArrowUp"&&(this.elevation=Math.min(.53,this.elevation+.045)),m.code==="ArrowDown"&&(this.elevation=Math.max(-.24,this.elevation-.045)))}}if(e==="Studio"){let f=this.markers.near,p=n.data.murals[f]||n.data.designs.at(-1)||Zi(this.playerZone);this.painting=Mr(l("#ink-panel"),p,n.data.designs,f,g=>{this.host.print(g,f),this.close()})}this.mode(this.hud.input.device),this.canvas();let c=this.box.querySelector(".main-action")||l("button[aria-pressed=true]");if(i&&s>=0&&(this.hud.input.gamepad||this.hud.input.device==="keyboard")){let f=l(".menu-body").querySelectorAll("button,input,select,textarea")[s];f&&!f.matches(":disabled")&&f.focus({preventScroll:!0})}else e==="Controls"?i||Ye(l(this.hud.input.gamepad?"[data-act=pad-jump]":"[data-act=key-push]")):this.hud.input.gamepad?Kt(l(".menu-body")):i||c?.focus({preventScroll:!0});i&&e==="Controls"&&(l(".menu-body").scrollTop=r)}mode(e){if(this.box.dataset.device=e,!this.open)return;let i=this.box.querySelector("[data-pen-help]");i&&(i.textContent=e==="xbox"?"RT draws. Steer with the right stick. Hold LT to aim slowly.":"Draw with a finger or mouse. Shapes stretch as you drag.");let t=this.box.querySelector(".pad-guide"),s=this.box.querySelector(".menu-body");if(e==="xbox"&&t&&s){let r=this.tab==="Studio"?de(11,"Aim")+de(7,"Draw")+de(2,"Undo")+de(3,"Save"):this.tab==="Crew"?de(11,"Rotate")+de(3,"Zoom"):this.tab==="Map"?de(11,"Aim")+de(2,"Pin"):de(11,"Scroll");t.innerHTML=de(4,"")+de(5,"Tabs")+r+de(0,"Select")+de(1,"Back"),s.contains(document.activeElement)||(this.tab==="Controls"?Ye(s.querySelector("[data-act=pad-jump]")):Kt(s))}}navigate(e){if(this.busy||!this.open||this.capture.poll(e)||this.board.navigate(e))return;if(j(e.edge,9)||j(e.edge,1)){this.tab==="Controls"&&j(e.edge,1)?this.show(this.back):this.tab==="Call"&&j(e.edge,1)?this.show("Jobs"):this.close();return}if(j(e.edge,8)){this.tab==="Map"?this.close():this.show("Map");return}if(j(e.edge,4)||j(e.edge,5)){let s=j(e.edge,4)?-1:1,r=this.tab==="Call"?"Jobs":this.tab==="Controls"?this.back:this.tab;this.show(si[(si.indexOf(r)+si.length+s)%si.length]);return}let i=this.box.querySelector(".menu-body");if(this.tab==="Help"&&_r(i,e),this.isCrew)this.angle-=e.rx*e.dt*3.78,this.elevation=Math.min(.53,Math.max(-.24,this.elevation+e.ry*e.dt*1.52)),j(e.edge,3)&&this.act("focus-"+(this.zoom+1)%4);else if(this.painting){if(this.painting(e),!this.open)return}else if(this.mapPin){let[s,r]=this.mapPin.move(e.rx,e.ry,e.dt);if(j(e.edge,2)){let n=F[this.zone];this.markers.setPin(n.x+(s-.5)*288,-1,n.z+(r-.5)*288),this.close(),this.hud.notice("Waypoint set");return}}else br(i,e.ry,e.dt);let t=document.activeElement;if(j(e.edge,0)&&(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&t.type==="text")){this.board.open(this.box,t);return}Jt(i,e)}map(){let e=this.box.querySelector("canvas"),i=F[this.zone],t=this.zone,s=this.hud.atlas;this.mapPin=ji(e),e.onclick=r=>{let n=e.getBoundingClientRect();this.markers.setPin(i.x+((r.clientX-n.x)/n.width-.5)*288,-1,i.z+((r.clientY-n.y)/n.height-.5)*288),this.close(),this.hud.notice("Waypoint set")},e.style.opacity=".48",s.city.load(t).then(()=>{e.isConnected&&(s.draw(e,this.run.k.rider,144,0,t,this.markers.pin),e.style.opacity="1")}).catch(()=>{e.isConnected&&e.replaceWith("District unavailable. Try again once connected.")})}call(e,i){this.event=e,this.result=i,this.show("Call")}next(){let e=ve[this.player.stage];e?this.call(e):this.show("Jobs")}select(e,i){let t=this.player.settings;if(e==="chapter"&&(this.chapter=i,this.show("Jobs")),e==="events"&&(this.zone=i,this.show("Jobs")),e==="slot"){this.slot=i;let s=Ce[i][0];this.zoom=["skin","hair","style","eyes","hat","phones","gear","expression"].includes(s)?1:["stripe","jacket","shirt","bag","graphic","cut","pins","gloves"].includes(s)?2:["boots","wheels"].includes(s)?3:0,this.angle=["graphic","bag"].includes(s)?.2:2.85,this.elevation=this.zoom===3?.195:.045,this.show("Crew",!0)}e==="radio"&&(this.hud.radio.manual=!0,this.hud.radio.tune(i),this.show("Settings",!0)),e==="kind"&&(this.box.querySelector("#target-pref").hidden=i!==1),e==="renderer"&&(t.renderer=["auto","webgpu","webgl"][i],this.box.querySelector("#reload-hint").hidden=!1,this.host.set()),e.startsWith("set-")&&(Object.assign(t,{[e.slice(4)]:i}),this.host.set())}async act(e,i){if(this.busy)return;let t=this.hud,s=this.markers,r=this.player,n=r.data,o=this.run,l=t.radio,[c,f]=e.split("-"),p=+f,g=u=>this.box.querySelector(u);if(c==="tab"){this.show(f);return}if(c==="remap"){this.back=this.tab==="Help"?"Help":"Settings",this.show("Controls");return}if(this.tab==="Controls"){if(c==="bound"){this.show(this.back);return}this.capture.action(c,f)}if(c==="job"){let u=Ui.find(m=>m.id===e.slice(4));u&&(u.index<0||u.index<=r.stage)&&this.call(u);return}if(this.tab==="Routes"&&["store","import","delete","copy","code","remove","cancel","run","record"].includes(c)){let u=n.courses[p],m=g("output"),y=g("textarea");if(c==="record"){s.tracing=!0,s.draft=[],o.event=void 0,s.add(o.k.rider),this.close();return}if(c==="run"){this.call(Hi(u));return}if(c==="code"){y.value=Oi("line",u),y.select(),m.textContent="Share this code to send your route.";return}if(c==="copy"){if(!y.value){m.textContent="Choose Share on a saved line first.";return}y.select();try{await navigator.clipboard.writeText(y.value),m.textContent="Route code copied."}catch{m.textContent="Use Copy on the selected code."}return}if(c==="remove"&&s.draft.length>1&&s.draft.pop(),c==="cancel"&&(s.tracing=!1,s.draft=[]),c==="delete"){if(this.confirmation!==e){this.confirmation=e,i.textContent="Confirm removal";return}n.courses.splice(p,1),this.confirmation=""}if(c==="import"||c==="store"){if(n.courses.length>=16){m.textContent="Your book is full. Save a code, then remove one line.";return}let h;if(c==="import")try{h=Wi("line",y.value)}catch{}else{if(s.draft.length<2){m.textContent="Drop one checkpoint after your starting point.";return}let v=x=>g(x).value;h={name:v("#route-name").trim(),points:s.draft,seconds:+v("#limit"),target:+v("#points"),kind:[0,1,2,5][+v("[data-select=kind]")]}}if(!Gi(h)){m.textContent="Check the code, route name, checkpoint positions and time (15\u2013900s).";return}let b={name:h.name,points:h.points,seconds:h.seconds,target:h.target,kind:h.kind};n.courses.push(b),c==="store"&&(s.tracing=!1,s.draft=[])}r.save(),this.show("Routes",!0);return}switch(c){case"resume":this.close();break;case"reset":case"restart":this.host.go(o.event?.zone??this.playerZone,o.event,o.replay);break;case"quit":o.event=void 0,l.follow(this.playerZone,!1),this.close(),t.notice("Back to free roam");break;case"help":this.show("Help");break;case"next":this.next();break;case"local":this.side=!0,this.show("Jobs");break;case"start":case"ghost":this.host.go(this.event.zone,this.event,c==="ghost");break;case"pier":this.host.go(2,void 0,!1,!0);break;case"warp":this.host.go(this.zone);break;case"zone":this.zone=p,this.show("Map",!0);break;case"story":case"side":this.side=c==="side",this.show("Jobs");break;case"pin":s.pin=Xt[this.zone][p],this.close(),t.notice("Remix wall pinned  /  "+F[this.zone].name);break;case"focus":{this.zoom=p,this.elevation=p===3?.196:.045,this.box.querySelectorAll(".fitting [aria-pressed]").forEach((u,m)=>u.setAttribute("aria-pressed",String(p===m)));break}case"left":case"right":this.angle+=c==="left"?-.55:.55;break;case"patch":case"skater":case"wear":case"factory":{c==="skater"&&(n.skater=p,this.angle=2.85);let u=n.outfits[r.active]??={};if(c==="factory"&&(n.outfits[r.active]={}),c==="patch"){if(!n.designs.length){this.show("Studio");return}u.graphic=15,this.angle=.21,this.zoom=2}if(c==="wear"){let m=Ce[this.slot][0];if(mt(m,p)>r.rep)return;u[m]===p?delete u[m]:u[m]=p,(m==="graphic"||m==="bag")&&(this.angle=.21)}this.host.set(),this.show("Crew",!0);break}case"auto":l.follow(this.playerZone,!!o.event,!0),this.show("Settings",!0);break;case"previous":case"skip":l.next(c==="previous"?-1:1),this.show("Settings",!0);break;case"mute":l.toggle(),t.settings(),this.show("Settings",!0);break;case"photo":this.close(),this.host.photo();break;case"fullscreen":this.host.fullscreen();break;case"profiler":t.profile=!t.profile,g("#setting-note").textContent="Telemetry "+(t.profile?"on":"off")+"   /   F3";break;case"backup":{let u=document.createElement("a");u.href=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),u.download="prism-bay-save.json",u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),2e3);break}case"restore":{let u=g("#save-file"),m=g("#setting-note"),y=g("#save-check");this.incoming=void 0,y.hidden=!0,u.value="",u.onchange=async()=>{let h=u.files?.[0];if(h)try{if(h.size>6*1024*1024)throw Error();let b=Yi(await h.text(),!0);if(!u.isConnected||h!==u.files?.[0])return;this.incoming=b;let v=ve.filter(x=>b.records[x.id]).length;g("#save-info").textContent=v+" story calls, "+b.chips.length+" chips and "+Object.keys(b.murals).length+" murals. Export the current save first if you want to keep it.",m.textContent="",y.hidden=!1,Ye(y.querySelector("button"))}catch{m.textContent="That file is incomplete or incompatible. Your current save is unchanged."}},u.click();break}case"restoreCancel":{this.incoming=void 0,g("#save-check").hidden=!0,Ye(g("[data-act=restore]"));break}case"restoreApply":{if(!this.incoming)break;try{r.restore(this.incoming)}catch{g("#setting-note").textContent="Could not store this save. Check the space available on this device.";break}this.busy=!0,location.hash&&history.replaceState(null,"",location.pathname+location.search),location.reload();break}case"defaults":n.layout=ut(),n.settings={...Xi},this.host.set(),this.show("Settings",!0);break;case"reload":r.save(),location.reload();break}}command(e){if(this.busy)return;let i=this.hud,t=this.run,s=i.radio;if(e==="F11"){this.host.fullscreen();return}if(e==="F3"){i.profile=!i.profile;return}if(this.open){if(e==="Escape"){this.board.target?this.board.close(!0):this.tab==="Controls"?this.show(this.back):this.close();return}if(e.startsWith("Arrow")){Ca(this.board.target?this.board.root:this.box,+(e==="ArrowRight")-+(e==="ArrowLeft"),+(e==="ArrowDown")-+(e==="ArrowUp"));return}e==="KeyM"&&(this.tab==="Map"?this.close():this.show("Map")),e==="KeyH"&&(this.tab==="Help"?this.close():this.show("Help"));return}switch(e){case"Escape":case"Tab":this.show("Ride");break;case"KeyM":this.show("Map");break;case"KeyT":this.show("Jobs");break;case"KeyU":this.show("Routes");break;case"KeyH":this.show("Help");break;case"KeyE":this.markers.near<0&&i.notice("Sketchbook  /  Pin a wall on the map to install"),this.show("Studio");break;case"KeyP":this.markers.add(t.k.rider);break;case"KeyO":this.host.photo();break;case"KeyB":i.hide=!i.hide,i.el.hidden=i.hide;break;case"Enter":t.event?this.show("Ride"):this.markers.tracing?this.show("Routes"):this.next();break;case"KeyR":this.host.go(t.event?.zone??this.playerZone,t.event,t.replay);break;case"KeyN":s.toggle(),i.settings(),i.notice(s.muted?"Muted":"Sound on");break;case"BracketLeft":case"BracketRight":s.next(e==="BracketLeft"?-1:1);break}}};var ha=class{constructor(e,i,t){this.city=e;this.run=i;this.sparks=t;for(let s of i.player.data.chips)this.collected.add(s)}city;run;sparks;near=-1;venue=0;pin;draft=[];tracing=!1;notify=e=>{};collected=new Set;get target(){return this.run.gate||this.pin}setPin(e,i,t,s=5,r=0){this.pin=[e,i,t,s,r]}add(e){if(this.draft.length>=42){this.notify("Route full \u2022 open Routes to save");return}if(!this.tracing){this.notify("Start a route in the Routes menu first");return}let i=this.draft[this.draft.length-1];if(i&&Math.hypot(i[0]-e[d.x],i[2]-e[d.z])<3){this.notify("Move three metres between gates");return}this.draft.push([e[d.x],e[d.y],e[d.z]].map(t=>Math.round(t*100)/100)),this.notify(this.draft.length===1?"Start marked  /  Skate three metres to place a gate":"Gate "+(this.draft.length-1)+" down")}collect(e,i,t){let s=this.run,r=s.player,n=!this.collected.has(i);if(s.k.e.ac_reward(s.k.p,58,e.type===12?246:78),this.sparks.burst(e.x,e.y,e.z,e.type===12?16716702:16317250,13),s.event?.goal===11&&s.chip(i),!n)return;this.collected.add(i),r.data.chips.push(i);let o=r.data.chips.length;e.type===12?this.notify("Secret pressing  /  "+r.secrets+" of 21"):(o<=1||o%5===0)&&this.notify("Vinyl chips  /  "+o+" of 126   +1 rep"),r.save()}sample(e,i,t,s,r){this.near=-1,this.venue=0;let n=i[d.x],o=i[d.y],l=i[d.z],c=this.run,f=c.player,p=c.event?.goal===11,g=F[r],u=Math.hypot(n-g.x-5,l-g.z-94);if(f.lights[r]&&(this.venue=Math.max(0,1-u/32)),this.pin&&!c.event){let[m,y,h,b,v]=this.pin;if(Math.hypot(n-m,l-h)<=b&&(y===-1||Math.abs(o-y)<3.5))this.notify(v?"Remix wall  /  Ready to paint":"Waypoint reached"),this.pin=void 0;else{let x=y===-1?0:y;e.part(7,m,x+.15,h,4.5,.3,4.5,16771840,12),e.part(21,m,x+2.1+Math.sin(t*3)*.17,h,1.22,1.22,.24,16771840,12,t)}}for(let m of this.city.active){let y=m.x-n,h=m.z-l,b=m.y-o;if(Math.abs(y)>99||Math.abs(h)>99)continue;let v=y*y+h*h;if(m.type===10){let P=m.zone*3+m.id;v<40&&Math.abs(b)<3.48&&(this.near=P);let k=f.data.murals[P],z=t*2.2+P;k&&((k.media===5||k.media===3)&&(e.part(21,m.x,m.y+2.72+.27*Math.sin(z),m.z,1.44,1.17,.19,5570541,12,t,.19,.28*Math.sin(z)),e.part(7,m.x,m.y+1.8,m.z,2.64,.66,2.64,3538918,12,0,0,Math.cos(z)*.29)),v<35&&s>0&&i[d.speed]>7&&i[d.risk_cd]===0&&(c.k.e.ac_reward(c.k.p,55,115),i[d.risk_cd]=2.5));continue}let x=m.zone*18+m.id;if(p?c.newChips.has(x):this.collected.has(x))continue;if(v<3.44&&Math.abs(b-.95)<1.98&&s>0){this.collect(m,x,i);continue}let L=m.y+Math.sin(t*2.6+m.id)*.115,w=Math.atan2(n-m.x,l-m.z)+Math.sin(t*2.5+m.id*.77)*.92,S=m.type===12?16729783:16771606;e.part(6,m.x,L,m.z,.81,.081,.81,1053481,0,w,Math.PI/2),e.part(7,m.x,L,m.z,.81,.82,.81,S,12,w,Math.PI/2);let I=m.z+.056*Math.cos(w),B=m.x+.056*Math.sin(w);e.part(21,B,L,I,.403,.403,.045,S,12,w,0,t*1.2),v<180&&e.part(7,m.x,m.y-.85,m.z,.84,.43,.84,S,5)}if(this.tracing)for(let[m,y,h]of this.draft)e.part(7,m,y+.15,h,4.2,.46,4.2,1834990,12)}};function Ha(a,e,i,t,s,r){let n=a.rider,o,l=n.slice();n.set(ke),n[d.yaw]=s.angle,n[d.age]=r;let c=a.figure();e.add(c),a.rider.set(l),e.part(0,0,-.13,0,8,.25,8,16506368),e.part(0,0,2,-2.9,12,7,.1,1004517,12),e.part(7,0,.006,0,2.04,.4,2.04,2103603),e.part(21,-.2,1.38,-2.4,3.28,3.28,.07,16771611,12,0,0,.29);let f=s.zoom,p=s.elevation,g=Math.max([3.42,.984,1.91,1.35][f],[1.72,.99,1.73,1.36][f]*t/i),u=0,m=[1.105,1.834,1.33,.384][f],y=0;if(f===1){for(let h=0;h<c.length;h+=20)if(c[h+15]===18){u=c[h+3],m=c[h+7]+.041,y=c[h+11];break}}return o=a.frame(u,m+Math.sin(p)*g,y+Math.cos(p)*g,0,p,i/t,.741,4),o[40]=o[41]=o[42]=0,o}async function cn(a,e){let[i,t,s]=await Promise.all([wt.load(),yi(),Ti()]);if(e.aborted)return;let r;try{r=await ki(a,t,s)}catch{}let n=r||Mi(a,t,s);if(e.aborted){n.dispose();return}let o=new Mt,l=new Rt;l.data=Ki();let c=fi(n,s),f=matchMedia("(prefers-reduced-motion: reduce)"),p=-1e3,g=0,u=!1,m=-1,y={angle:2.85,elevation:.045,zoom:0},h=!0;function b(L){if(e.aborted||!u||(g=requestAnimationFrame(b),!h&&(f.matches||L-p<(n.software?80:31)))||m<0)return;h=!1,p=L;let w=a.clientWidth,S=a.clientHeight;if(!w||!S)return;let I=Math.min(n.software?1:2,(n.software?576:1160)/Math.max(w,S)),B=Math.round(w*I),P=Math.round(S*I);(a.width!==B||a.height!==P)&&(a.width=B,a.height=P),o.clear();let k=f.matches?0:L*.001,z=Ha(i,o,B,P,y,k);z[35]=k,z[44]=B,z[45]=P,z[46]=n.software?512:1536,z[47]=1,ui(z,l.settings,n.software?1:3,!0),n.draw(z,o)}let v=new IntersectionObserver(L=>{u=L.at(-1).isIntersecting,cancelAnimationFrame(g),u&&(h=!0,g=requestAnimationFrame(b))}),x=new ResizeObserver(()=>{h=!0});return v.observe(a),x.observe(a),e.addEventListener("abort",()=>{cancelAnimationFrame(g),v.disconnect(),x.disconnect(),n.dispose()},{once:!0}),(L,w)=>{e.aborted||!me[L]||(L!==m&&(m=L,l.data.skater=L,l.apply(i.rider,i.outfit),c(i.outfit)),Object.assign(y,w),h=!0)}}var ni=1/120;async function td(a){let e=a.querySelector("#stage"),i=a.querySelector("#ui"),t=a.querySelector("#loader"),s=(M,E)=>{t.hidden=!1,t.querySelector("output").textContent=E,t.querySelector("progress").value=M};s(8,"Threading the wheel frames\u2026");let r=new Rt,n=new mi,o=r.data,l=location.hash.match(/^#skater-([0-9]|1[01])$/);l&&(o.skater=Number(l[1]));let c=location.hash==="#breakwater",f=c?2:Number(location.hash.match(/^#zone-([0-6])$/)?.[1]??o.latestZone),p=12,g=async(M,E)=>{let q=await M;return s(p+=15,E),q},[u,m,,y]=await Promise.all([g(wt.load(),"Checking the bearings\u2026"),g(yi(),"Fitting the skates\u2026"),g(n.load(f),"Opening "+F[f].name+"\u2026"),g(Ti(),"Hanging the signs\u2026")]),h=new vi(u),b=new bi,v=new ra(u,r),x=new na(r,f),L=new sa(n,v),w=new ha(n,v,b),S=new Mt,I=new Di,B=new AbortController,P=new zi,k=new Ot,z=new Ot,A=new $i(e,B.signal),$=new la(i,A,x,w,L),X=(M,E)=>{y[M].getContext("2d").resetTransform(),ei(y[M],E)};for(let[M,E]of Object.entries(o.murals))X(+M+48,E);o.designs.length&&X(47,o.designs.at(-1)),s(81,"Preparing lights and outlines\u2026");let oe;if(r.settings.renderer!=="webgl")try{oe=await ki(e,m,y,r.settings.renderer==="webgpu")}catch(M){console.warn("WebGPU setup failed. Retrying with WebGL 2.",M)}!oe&&r.settings.renderer==="webgpu"&&$.notice("WebGPU unavailable \u2022 using WebGL 2",5);let ee=oe||Mi(e,m,y),xe=fi(ee,y),he=ee.software,C=0,T=f,_=0,N=0,U=performance.now(),Q=0,V=0,W=0,se=0,ae=0,ue=!1,ze=0,Ae=0,ce=0,Ee=r.lights,Ie=[...Fi(f),0],Re=0,Ke=()=>{let M=u.rider;o.total+=Math.max(0,M[d.bank]-Ae),Ae=M[d.bank],o.best=Math.max(o.best,M[d.best]),o.far+=Math.max(0,M[d.distance]-ce),ce=M[d.distance]},Ct=()=>{let M=r.settings;r.apply(u.rider,u.outfit),xe(u.outfit),A.layout.data!==o.layout&&(A.layout=new Lt(o.layout)),A.invert=M.invert,A.sensitivity=M.sensitivity,A.reader.dead=K(M.deadzone*.01,.04,.38),A.turnRate=K(M.steering,.4,1.6),A.vibration=M.vibration&&!M.reduced,A.autoPush=M.autoPush,I.fov=M.fov,I.reduced=M.reduced,$.settings(),x.settings(),r.save()},Fe=(M,E=0)=>{let q=u.rider;q[d.x]=M[0],q[d.y]=M[1],q[d.z]=M[2],q[d.yaw]=q[d.travel]=E,Ie=[M[0],M[1],M[2],E],P.ready=!1,I.first=!0,A.tilt=A.orbit=0,b.particles=[]},_t=(M,E,q=!1,Z=!1,ie=!1)=>{Ke(),T=M,$.onZone(M,!0),Ae=ce=0,u.rider.set(ke),v.event=void 0,E&&(v.start(E,q),w.tracing=!1,w.draft=[],w.pin=void 0),ie?Fe([-296.5,0,101.8],-2.74):Fe(E?.start??Fi(M),E?.yaw),r.apply(u.rider,u.outfit),xe(u.outfit),r.visit(M),x.follow(M,!!E),n.key=1/0,Re=0,w.near=-1,Z||$.notice(E?E.title:F[M].name,2)},oi=async(M,E,q=!1,Z=!1)=>{te.busy=!0,A.clear(),n.zones.has(M)||s(57,"Catching the tram to "+F[M].name+"\u2026");try{if(await n.load(M),ue)return;_t(M,E,q,!1,Z),te.busy=!1,te.close(),U=performance.now(),Q=0}catch{te.busy=!1,te.close(),$.notice("Travel failed. Check your connection and try again.")}finally{t.hidden=!0}},li=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await a.requestFullscreen({navigationUI:"hide"})}catch{$.notice("Fullscreen unavailable. Use your browser\u2019s fullscreen control.")}},$t=(M,E)=>{if(o.designs=o.designs.filter(pe=>pe.name!==M.name).slice(-11),o.designs.push(M),X(47,M),ee.update(47,y[47]),E<0){$.notice("Saved to sketchbook   /   Equip in Crew"),r.save();return}let q=!o.murals[E];o.murals[E]=M,Ee=r.lights,X(48+E,M),ee.update(48+E,y[48+E]),q&&u.e.ac_reward(u.p,55,325);let Z=u.rider;b.burst(Z[d.x],Z[d.y]+1.32,Z[d.z],1769419,41,2.2),x.sparkle();let ie=Ee[T]===7;$.notice(ie?"Circuit live  /  The neighborhood is back":q?"Light rail and lift active  /  +3 rep":"Remix updated",4),ie&&!v.event&&x.follow(T,!1,!0),r.save()},ne=new oa($,I,B.signal),te=new da($,{go:oi,set:Ct,fullscreen:li,print:$t,photo:()=>ne.open(),renderer:()=>ee.name});_t(f,void 0,!1,!0,c),Ct(),r.error&&$.notice(r.error,8),A.isMenu=()=>te.open||te.busy||ne.active,A.command=M=>ne.active?ne.key(M):te.command(M),A.tracing=()=>w.tracing,A.unlock=()=>x.unlock(!A.gamepad),x.blocked=()=>$.notice("Tap the street or press a key to enable sound",6);let Pe=document.createElement("div");Pe.className="device-notice",Pe.hidden=!0,Pe.setAttribute("role","status"),i.append(Pe);let Oe=0,Je=M=>{clearTimeout(Oe),Pe.textContent=M,Pe.hidden=!1,Oe=window.setTimeout(()=>{Pe.hidden=!0},4200)};B.signal.addEventListener("abort",()=>{clearTimeout(Oe),Pe.remove()}),A.disconnected=()=>{!te.open&&!ne.active&&te.show("Ride"),Je("Controller disconnected. Reconnect or use another input.")},A.deviceChange=M=>{M==="xbox"&&!Pe.hidden&&Je("Controller connected"),$.settings(),te.mode(M),ne.controls()},A.navigate=M=>ne.active?ne.navigate(M):te.navigate(M),n.fault=M=>$.notice(M);let Dt=()=>{!ne.active&&!te.open&&!te.busy&&u.rider[d.distance]>1&&te.show("Ride"),r.save(),A.clear()},We={signal:B.signal};window.addEventListener("pagehide",()=>r.save(),We),window.addEventListener("resize",()=>te.canvas(),We),e.addEventListener("graphics-lost",()=>{r.settings.renderer="webgl",r.save(),location.reload()},We),e.addEventListener("webglcontextlost",M=>{M.preventDefault(),Dt(),s(80,"Restoring graphics\u2026")},We),e.addEventListener("webglcontextrestored",()=>location.reload(),We),document.addEventListener("visibilitychange",()=>{document.hidden?(Dt(),x.ctx?.suspend().catch(()=>{})):(x.ctx?.resume().catch(()=>{}),U=performance.now())},We);let we=he?1:3,nt=0,ot=0,lt=he,bt=U,Be=0,R=M=>{if(ue)return;V=requestAnimationFrame(R);let E=r.settings;A.poll(K((M-bt)/1e3,0,.096)),bt=M;let q=[0,30,60,120][E.cap],Z=!0,ie=Math.max(0,Math.min(.125,(M-U)/1e3));if(ne.active){if(Q=0,U=M,Be=0,k.reset(),!ne.dirty||document.hidden)return}else if(te.open||te.busy||document.hidden){if(Q=0,U=M,Be=0,k.reset(),!te.isCrew||document.hidden||!z.due(M,q===30?30:60))return;te.canvas()}else if(Z=k.due(M,q),Be+=ie,se+=Math.max(0,M-U),Z&&W++,U=M,se>950&&(ae=Math.round(W*1e3/se),W=se=0,!E.quality)){let $e=q||60;nt=ae<Math.min(42,$e*.78)?nt+1:0,ot=ae>=Math.min(57,$e*.96)?ot+1:0,nt>=2&&we>1&&(we--,nt=0),ot>=10&&we<3&&(we++,ot=0),we===1&&nt>=2&&ae<24&&(lt=!0),ot>=6&&!he&&(lt=!1)}let pe=ne.active?Math.max(E.quality,he?2:3):E.quality||we,Ue=lt&&pe===1&&!E.quality&&!te.isCrew&&!ne.active,Ga=[0,Ue?256:512,1024,2048,3072][pe],fa=e.clientWidth||1,ua=e.clientHeight||1,Na=te.isCrew&&!he?Math.min(2.3,1680/Math.max(fa,ua)):Math.min([1,1,1,1.5,2][pe],devicePixelRatio,[0,Ue?640:1040,1480,2272,3240][pe]/Math.max(fa,ua)),yt=Math.max(1,Math.round(fa*Na)),ct=Math.max(1,Math.round(ua*Na));(e.width!==yt||e.height!==ct)&&(e.width=yt,e.height=ct),S.clear();let le,D=u.rider;if(ne.active){let $e=Ue?108:[0,141,192,247,315][pe];h.sample(n,S,C,Ee,$e),ne.subject&&S.add(u.figure()),le=ne.view(u,yt/ct,_,N),h.backdrop.draw(S,le,550),n.draw(S,le,$e),ne.subject&&b.update(0,S,u.rider,u.outfit[Y.trail],E.reduced)}else if(te.isCrew)le=Ha(u,S,yt,ct,te,E.reduced?0:M*.001);else{C+=ie,o.minutes+=ie/60,Q+=ie;let $e=n.stream(D[d.x],D[d.z]);$e!==T&&n.zones.has($e)&&gi(D[d.x],D[d.z])>=0&&(T=$e,r.visit(T),$.onZone(T),x.follow(T,!!v.event),o.seen.includes("district-"+$e)||(o.seen.push("district-"+$e),u.e.ac_reward(u.p,56,242)));let ja=Ue?108:[0,141,192,247,315][pe];h.sample(n,S,C,Ee,ja),D.length||(D=u.rider);let Vr=A.gas>0||A.pressed!==0||A.held!==0,pa=Math.floor(Q/ni),Zr=pa?A.look/pa:0;pa&&(A.look=0);let Qr=D[d.land_count],Yr=D[d.serial],Xr=D[d.fail_count],Kr=D[d.rail_count];for(;Q>=ni;){let ci=gi(D[d.x],D[d.z]);if(ci>=0&&!n.zones.has(ci)){Q=0;break}D[d.grip]=1-N*.15,P.capture(D);let di=A.pending;if(u.step(di?.gas??A.gas,di?.turn??A.turn,A.held|A.pressed,A.pressed,Zr),v.event&&v.tick(Ee[v.event.zone],Vr),A.consume(),Q-=ni,v.event&&v.state[H.outcome])break}Re+=ie,D[d.mode]===0&&D[d.y]>=-.4&&gi(D[d.x],D[d.z])>=0&&Re>1.8&&(Ie=[D[d.x],D[d.y]+.1,D[d.z],D[d.yaw]],Re=0),D[d.y]<-5&&D[d.vy]<0&&(Fe(Ie,Ie[3]),D[d.vy]=D[d.mode]=D[d.speed]=D[d.trick_left]=D[d.flip]=D[d.spin]=D[d.airtime]=D[d.combo]=D[d.chain]=0,D[d.blend]=D[d.recoil_x]=D[d.recoil_y]=D[d.recoil_z]=D[d.chain_wait]=D[d.buffer]=D[d.grade_x]=D[d.grade_z]=0,D[d.pivot]=D[d.pivot_wait]=0,D[d.multiplier]=1,D[d.fail_count]++,$.notice("Back on dry land"));let Jr=E.weather?+(E.weather===2):K(.25-.85*Math.cos(C*.012)+(T===1?.93:0),0,1),es=E.weather?+(E.weather===3):K((Math.sin(C*.033-1)-.69)*3.42,0,1);_+=(Jr-_)*Math.min(1,ie*1.45),N+=(es-N)*Math.min(1,ie*.85),D[d.fail_count]!==Xr?A.rumble(.61,149):D[d.rail_count]!==Kr?A.rumble(.47,72):D[d.land_count]!==Qr?A.rumble(.34,54):D[d.serial]!==Yr&&A.rumble(.21,42);let It=P.present(D,Q/ni);le=I.update(u,A,ie,yt/ct,It),le[40]=_,le[41]=N,le[42]=E.reduced?0:It[d.thrust]+Math.max(0,D[d.speed]-18)*.036,le[43]=E.reduced?0:x.peak,Z&&(h.backdrop.draw(S,le,550),n.draw(S,le,ja),S.add(u.figure(It))),D.length||(D=u.rider,le=u.camera),w.sample(S,D,C,ie,T),Z&&v.draw(S,It,C,Q-ni),D[d.y]<-1&&T===2&&D[d.y]>-1.35&&D[d.speed]>4&&!E.reduced&&b.burst(D[d.x],-.96,D[d.z],9958399,3,.56),Z&&b.update(Be,S,It,u.outfit[Y.trail],E.reduced),x.update(D,ie,v.event?v.state[H.reached]:0,w.venue),Z&&pe===1&&(le[45]=ct,le[46]=Ga,S.cull(le,m,Ue?2.5:1.15)),Z&&($.draw(D,le,Be,ae,ee.name,S.groups.reduce((ci,di)=>ci+di.n,0)),Be=0);let ma=v.finish();Ke(),ma&&(x.follow(T,!1),te.call(ma.event,ma)),C-ze>11&&(r.save(),ze=C)}Z&&(le[35]=C,le[44]=yt,le[45]=ct,le[46]=Ga,le[47]=[0,.78,.94,1,1.25][pe],ui(le,ne.active?{...E,effects:ne.flags,exposure:ne.exposure}:E,pe,te.isCrew),ee.draw(le,S),ne.active&&ne.rendered())},O=()=>{ue=!0,cancelAnimationFrame(V),r.save(),B.abort(),x.close(),ee.dispose(),i.replaceChildren()};try{R(performance.now())}catch(M){throw O(),M}return t.hidden=!0,e.focus({preventScroll:!0}),O}export{cn as showroom,td as start};
