var P=[{name:"Old Quarter",local:"Lowlight Market",color:"#ffe51f",short:"OQ",x:0,z:0,spot:"The tea-tin roofs",bio:"Follow the bunting past the noodle stalls. The old tram bridge is the quickest way from Lowlight Market to the ferris wheel at the Breakwater.",guide:"Catch the gold rail off the orange ramp. Jump before the last post to clear the crossing."},{name:"Neon Mile",local:"Coin-op Square",color:"#ff509a",short:"NM",x:0,z:-288,spot:"Coin-op Square",bio:"A strip of arcades never switches off, even when the shutters come down. Follow the magenta lane into a slalom of ticket barriers.",guide:"Take the pink bank up to the footbridge or cut under the blue ticket signs."},{name:"Rustwater Docks",local:"The Breakwater",color:"#ff743c",short:"RD",x:-288,z:0,spot:"Dry Dock No. 9",bio:"The ferry company left in a hurry. A sound crew turned the cargo stacks into speaker towers, and the old loading cranes still move.",guide:"Ride over the containers. Use the blue lip for the high rail above the dock road."},{name:"Skyline Gardens",local:"Glass Gardens",color:"#63e99b",short:"SG",x:-288,z:-576,spot:"The glasshouses",bio:"On every balcony, something grows. The gardeners share their rooftop paths with the skaters who deliver seedlings before sunrise.",guide:"Aim for the yellow star pads. A second jump near the top of the launch reaches the suspended walkways."},{name:"The Spillway",local:"Reservoir 3",color:"#31e8ed",short:"SP",x:-288,z:-288,spot:"The echo chamber",bio:"Flood gates open onto hand-built banks and concrete pipes. If the tide is low you can hear a kick drum from three tunnels away.",guide:"Carve across the channel. The steepest part of each wall will send you out above the coping."},{name:"The Switchyard",local:"North Loop",color:"#ffae28",short:"SY",x:288,z:-288,spot:"Platform Zero",bio:"Five minutes between trains is a whole lifetime at Platform Zero. Old timetables and new routes share the same steel tracks.",guide:"Use a rail pop to transfer from the service lane to a platform. Watch for the orange train noses."},{name:"Cloudline",local:"The aerials",color:"#bb9dff",short:"CL",x:0,z:-576,spot:"The kite decks",bio:"The top floors ran out of funding. Neighbors finished the rooftops themselves, with solar arrays, kite lines and a stage above the fog.",guide:"The blue and purple approaches climb sixteen metres. Use the spans to keep your height."}];var ge=[["sunskip","Sunskip","Breakbeat funk",120],["pixelpunch","Pixel Punch","Filter house",128],["chainwake","Chain Wake","Industrial breaks",110],["terrarium","Terrarium","Liquid drum & bass",172],["underflow","Underflow","Two-step garage",136],["lasttrain","Last Train Running","Acid house",130],["vapourtrail","Vapour Trail","Atmospheric jungle",160],["rooftop-tax","Rooftop Tax","Skate punk",144],["insert-coin","Insert Coin","Electro rock",150],["slingload","Slingload","Big beat",144],["sap-rush","Sap Rush","Latin funk",128],["stormdrain","Storm Drain","Drum & bass",176],["trolley-hop","Trolley Hop","Disco breaks",135],["sunburn","Sunburn","Electronic rock",160],["balcony","Balcony Seating","Jazz-hop",96],["sleep-mode","Sleep Mode","Future funk",112],["salt-tape","Salt Tape","Dub",97],["pollen","Pollen Count","Acid jazz",116],["silt","Silt & Static","Minimal techno",124],["sleeper","Sleeper Service","Electro hip-hop",105],["stratus","Stratus Social","Deep house",120]],ze=ge.map(([n,t,o,e],r)=>({file:n,title:t,genre:o,bpm:e,zone:r%7,art:"record-"+r%7+".webp"}));var d={x:0,y:1,z:2,yaw:3,speed:4,age:5,stride:6,mode:7,trick:8,trick_left:9,squash:10,spin:11,lean:12,balance:13,flip:14,travel:15,vy:16,coyote:17,buffer:18,double_used:19,wall_time:20,nx:21,nz:22,detach:23,bail:24,airtime:25,base:26,peak:27,launch:28,ground:29,boosted:30,flow:31,multiplier:32,combo:33,chain:34,expiry:35,bank:36,banked:37,best:38,combo_count:39,serial:40,last:41,award:42,prev1:43,prev2:44,prev3:45,jump_count:46,land_count:47,fail_count:48,rail_count:49,rail_m:50,wall_m:51,manual_m:52,drift_m:53,boost_m:54,distance:55,max_speed:56,max_air:57,risk_cd:58,last_rail:59,rail_x:60,rail_y:61,rail_z:62,rail_tx:63,rail_ty:64,rail_tz:65,rail_t:66,rail_length:67,balance_t:68,pose_time:69,spin_total:70,flip_total:71,trick_cd:72,style_cd:73,ledge:74,high_flow:75,assist:76,tolerance:77,auto_balance:78,push:79,steer:80,lift:81,glide:82,style:83,surefoot:84,gravity:85,grip:86},N=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-90,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,1];var Z=[12084542,16731402,0,16767239,2696259,16774875,16735507,1578023,0,0,16766471,0,16750592,1315883,0,16775887,0,3347766];var we=new URL("./",import.meta.url);function $(n){return new URL(n,we).href}async function G(n){let t=await fetch($(n));if(!t.ok)throw Error("Could not load "+n+" ("+t.status+")");return t.arrayBuffer()}var W=class n{e;p;look;view;pose;shapes;count=0;constructor(t){this.e=t,this.e.__wasm_call_ctors?.(),this.p=this.reserve(2048),this.look=this.reserve(256),this.view=this.reserve(256),this.pose=this.reserve(384*80),this.shapes=this.reserve(32*12e3),this.reserve(1024*1024),this.rider.set(N),this.outfit.set(Z)}reserve(t){let o=this.e.blood_alloc(t,16)>>>0;if(!o)throw Error("Simulation memory exhausted");return o}get rider(){return new Float32Array(this.e.memory.buffer,this.p,N.length)}get outfit(){return new Uint32Array(this.e.memory.buffer,this.look,Z.length)}get camera(){return new Float32Array(this.e.memory.buffer,this.view,52)}get world(){return new Float32Array(this.e.memory.buffer,this.shapes,12e3*8)}static async load(){let{instance:t}=await WebAssembly.instantiate(await G("circuit.wasm"));return new n(t.exports)}frame(t,o,e,r,s,a,i,l){return this.e.ac_view(this.view,52,t,o,e,r,s,a,i,l),this.camera}figure(){let t=this.e.ac_pose(this.p,this.look,this.pose,384,1);return new Float32Array(this.e.memory.buffer,this.pose,t*20)}step(t,o,e=0,r=0,s=0){this.e.ac_step(this.p,this.shapes,this.count,t,o,e,r,s)}};async function ie(n){let t=await G("city/"+n+".bin"),[o,e,r,s]=new Uint32Array(t,0,4);if(o!==1413695297||e!==1||16+r*80+s*32!==t.byteLength)throw Error("Incompatible city file");return{index:n,pieces:new Float32Array(t,16,r*20),shapes:new Float32Array(t,16+r*80,s*8)}}function Ee(n,t){let o=0,e=1/0;return P.forEach((r,s)=>{let a=(n-r.x)**2+(t-r.z)**2;a<e&&(e=a,o=s)}),o}var z=24,ee=(n,t)=>n*2048+t,te=class{constructor(t){this.data=t;let o=t.shapes,e=t.pieces,r=new Map;for(let s=0;s<e.length;s+=20){let a=Math.floor(e[s+3]/z),i=Math.floor(e[s+11]/z),l=ee(a,i),f=r.get(l);f||(f={x:(a+.5)*z,z:(i+.5)*z,r:18,offsets:[]},r.set(l,f));let b=Math.max(Math.hypot(e[s],e[s+2]),Math.hypot(e[s+4],e[s+6]),Math.hypot(e[s+8],e[s+10]));f.r=Math.max(f.r,18+b*.76),f.offsets.push(s)}this.groups=[...r.values()];for(let s=0;s<o.length;s+=8){let[a,i,l,f,b,E,y,p]=o.subarray(s,s+8);if(a>=10){this.spots.push({zone:t.index,id:p,x:i,y:l,z:f,type:a,turn:b});continue}let m=a===3?Math.min(i,b):i-b/2,c=a===3?Math.max(i,b):i+b/2,x=a===3?Math.min(f,y):f-y/2,v=a===3?Math.max(f,y):f+y/2;for(let g=Math.floor((m-10)/z);g<=Math.floor((c+10)/z);g++)for(let M=Math.floor((x-10)/z);M<=Math.floor((v+10)/z);M++){let w=ee(g,M),u=this.cells.get(w);u||(u=[],this.cells.set(w,u)),u.push(s)}}}data;groups=[];cells=new Map;spots=[];draw(t,o,e){let r=this.data.pieces,s=o[32],a=o[34],i=o[36],l=Math.sin(i),f=Math.cos(i),b=Math.min(1.52,Math.atan(o[38]*o[39])+.12),E=Math.sin(b),y=Math.cos(b);for(let p of this.groups){let m=p.x-s,c=p.z-a,x=Math.hypot(m,c),v=m*l-c*f,g=m*f+c*l;if(!(x-p.r>e||x-p.r>26&&v*E-Math.abs(g)*y<-p.r))if(x<63+p.r)for(let M of p.offsets)t.groups[r[M+19]].append(r,M);else{let M=x*.0095;for(let w of p.offsets){let u=Math.abs(r[w])+Math.abs(r[w+1])+Math.abs(r[w+2]),h=Math.abs(r[w+4])+Math.abs(r[w+5])+Math.abs(r[w+6]),R=Math.abs(r[w+8])+Math.abs(r[w+9])+Math.abs(r[w+10]);u+h+R<3.2*M||Math.max(u,h,R)<M||t.groups[r[w+19]].append(r,w)}}}}},K=class{zones=new Map;pending=new Map;key=1/0;size=0;active=[];lastZone=0;onload=t=>{};fault=t=>{};async load(t){if(t<0||t>=P.length)throw Error("Unknown district");let o=this.zones.get(t);if(o)return o;let e=this.pending.get(t);if(e)return e;let r=ie(t).then(s=>{let a=new te(s);return this.zones.set(t,a),this.key=1/0,this.onload(a),a}).finally(()=>this.pending.delete(t));return this.pending.set(t,r),r}stream(t,o){let e=Ee(t,o);return this.lastZone=e,P.forEach((r,s)=>{let a=Math.max(0,Math.abs(t-r.x)-144),i=Math.max(0,Math.abs(o-r.z)-144);a*a+i*i<188**2&&!this.zones.has(s)&&!this.pending.has(s)&&this.load(s).catch(()=>this.fault("Could not stream "+r.name))}),e}collisions(t,o,e){let r=ee(Math.floor(o/z),Math.floor(e/z));if(r!==this.key){this.key=r;let s=t.world,a=0;this.active=[];for(let i of this.zones.values()){this.active.push(...i.spots);let l=i.cells.get(r);if(l)for(let f of l)s.set(i.data.shapes.subarray(f,f+8),a*8),a++}this.size=a}t.count=this.size}draw(t,o,e){for(let r of this.zones.values())r.draw(t,o,e);t.part(0,0,-5,-288,1800,1,1800,1285592,8)}};var V=class{constructor(t){this.k=t;this.pieces=t.reserve(2048*80),this.bodies=t.reserve(3840),this.info=t.reserve(8);let o=t.e.ac_harbor(this.pieces,2048);this.backdrop=new Float32Array(t.e.memory.buffer,this.pieces,o*20).slice()}k;pieces;bodies;info;backdrop;sample(t,o,e,r,s){let a=this.k,i=a.rider;t.collisions(a,i[d.x],i[d.z]),o.add(this.backdrop);for(let l of t.zones.values()){let f=l.data.index,b=P[f];if(Math.abs(b.x-i[d.x])>144+s*.7||Math.abs(b.z-i[d.z])>144+s*.7)continue;let E=a.e.ac_live(a.p,f,e,r[f]||0,this.pieces,2048,this.bodies,120,this.info,2);if(!E)continue;let y=a.e.memory.buffer,p=new Uint32Array(y,this.info,2)[1];o.add(new Float32Array(y,this.pieces,E*20)),a.world.set(new Float32Array(y,this.bodies,p*8),a.count*8),a.count+=p}}},j=class{particles=[];wheel=0;lastJump=0;lastLand=0;lastTrick=0;burst(t,o,e,r,s=14,a=1){for(let i=0;i<s;i++){let l=Math.random()*Math.PI*2,f=Math.random()*3.1*a,b=.19+Math.random()*.54;this.particles.push({x:t,y:o,z:e,vx:f*Math.cos(l),vy:(1+Math.random()*3.9)*a,vz:f*Math.sin(l),t:b,duration:b,hue:i%4?r:16776130,mesh:i%3?21:0,width:.06+Math.random()*.17})}}update(t,o,e,r,s){let a=e[d.x],i=e[d.y],l=e[d.z],f=e[d.mode],b=e[d.yaw],E=e[d.speed]>8,y=f===2||f===5||f===3||e[d.boosted]>0;if(e[d.jump_count]>this.lastJump&&this.burst(a,i,l,10289134,9,.62),e[d.land_count]>this.lastLand&&this.burst(a,i+.04,l,16773849,11,.57),e[d.serial]>this.lastTrick&&e[d.award]>180&&this.burst(a,i+.75,l,r,15,1.15),this.lastJump=e[d.jump_count],this.lastLand=e[d.land_count],this.lastTrick=e[d.serial],this.wheel+=t,E&&this.wheel>.018&&f!==1){this.wheel=0;for(let p of[-1,1]){let m=a+p*Math.cos(b)*.18,c=l+p*Math.sin(b)*.18;if(y)for(let v=0;v<4;v++){let g=.18+Math.random()*.15;this.particles.push({x:m,y:i+.06,z:c,vx:-Math.sin(b)*3.5+p*Math.random()*2.7,vy:Math.random()*3.8,vz:Math.cos(b)*3.5+p*Math.random()*2.7,t:g,duration:g,hue:v%2?r:16772408,mesh:0,width:.044})}let x=y?.32:.16;this.particles.push({x:m,y:i+.064,z:c,vx:0,vy:.19,vz:0,t:x,duration:x,hue:r,mesh:1,width:y?.081:.034})}}for(let p=this.particles.length-1;p>=0;p--){let m=this.particles[p];if(m.t-=t,m.t<=0||p>240||s){this.particles.splice(p,1);continue}let c=m.width*m.t/m.duration;m.x+=m.vx*t,m.y+=m.vy*t,m.z+=m.vz*t,m.mesh!==1&&(m.vy-=t*9.8),o.part(m.mesh,m.x,m.y,m.z,c,c,m.mesh===21?c:m.mesh===1?.8:c*8,m.hue,12,-b,0,m.t*5)}}};async function le(){let n=await G("prismkit.glb"),t=new DataView(n);if(t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2)throw Error("Unsupported glTF version");let o=t.getUint32(12,!0),e=28+o,r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,o)));if(r.asset.generator!=="bloodshot")throw Error("Missing Bloodshot mesh bank");return r.nodes.map(s=>{let a=r.meshes[s.mesh].primitives[0],i=Object.values([a.attributes.POSITION,a.attributes.NORMAL,a.attributes.TEXCOORD_0,a.indices]).map(c=>{let x=r.accessors[c],v=r.bufferViews[x.bufferView];return{n:x.count,start:e+(v.byteOffset||0)+(x.byteOffset||0),step:v.byteStride||4}}),[l,f,b,E]=i;if(l.n>65535||l.n!==f.n||f.n!==b.n)throw Error("Kit section requires a split");let y=new Float32Array(l.n*8),p=new Uint16Array(E.n),m=0;for(let c=0;c<l.n;c++)for(let x of[l,f,b]){let v=x===b?2:3;for(let g=0;g<v;g++)y[m++]=t.getFloat32(x.start+c*x.step+4*g,!0)}for(let c=0;c<E.n;c++)p[c]=t.getUint32(E.start+4*c,!0);return{vertices:y,indices:p,tris:E.n/3}})}var re=class{data=new Float32Array(640);n=0;room(t){let o=(this.n+t)*20;if(o>this.data.length){let e=new Float32Array(Math.max(o,this.data.length*2));e.set(this.data),this.data=e}}append(t,o){this.room(1);let e=this.n++*20,r=o+20;for(;o<r;)this.data[e++]=t[o++]}},q=class{groups=Array.from({length:64},()=>new re);clear(){for(let t of this.groups)t.n=0}add(t){for(let o=0;o<t.length;o+=20)this.groups[t[o+19]].append(t,o)}part(t,o,e,r,s,a,i,l,f=0,b=0,E=0,y=0,p=0){let m=this.groups[t];m.room(1);let c=m.data,x=Math.sin(b),v=Math.cos(b),g=Math.cos(E),M=Math.sin(E),w=Math.cos(y),u=Math.sin(y),h=m.n++*20;c[h++]=(v*w+x*M*u)*s,c[h++]=g*u*s,c[h++]=(v*M*u-x*w)*s,c[h++]=o,c[h++]=(x*M*w-v*u)*a,c[h++]=g*w*a,c[h++]=(x*u+v*M*w)*a,c[h++]=e,c[h++]=x*g*i,c[h++]=-M*i,c[h++]=v*g*i,c[h++]=r,c[h++]=(l>>16&255)/255,c[h++]=(l>>8&255)/255,c[h++]=(l&255)/255,c[h++]=f,c[h++]=1,c[h++]=1,c[h++]=p,c[h++]=t}};var ae=`#version 300 es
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
    N=normalize(a*(normal.x/dot(a,a))+b*(normal.y/dot(b,b))+c*(normal.z/dot(c,c)));
    if(params.w==20.0) P.x+=vertex.z*.12*sin(eye.w*2.1+P.x*.2);
    st=uv*params.xy;
    paint=ink;
    detail=params;
    sunClip=lightVP*vec4(P,1.0);
#ifdef SHADOW
    gl_Position=sunClip;
#else
    gl_Position=VP*vec4(P,1.0);
#endif
}
`;var ce=`#version 300 es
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
out vec4 pixel;

float rand(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
}
float hardShadow(float d){
    vec3 sun=sunClip.xyz*.5+.5;
    vec2 bounds=abs(sun.xy-.5);
    if(max(bounds.x,bounds.y)>.497 || sun.z>1.0 || sun.z<0.0 || frame.z<1.0)return 1.0;
    float dist=sun.z-(.00034+.00033*(1.0-d));
    vec2 a=vec2(.62,-.62)/frame.z;
    float shade=texture(shadows,vec3(sun.xy+a,dist))+texture(shadows,vec3(sun.xy-a,dist))
      +texture(shadows,vec3(sun.xy+a.xx,dist))+texture(shadows,vec3(sun.xy-a.xx,dist));
    return mix(shade*.25,1.0,smoothstep(.40,.49,max(bounds.x,bounds.y)));
}
float line(float val,float size){
    return 1.0-smoothstep(size,size+max(0.001,fwidth(val)*.74),abs(fract(val+.5)-.5));
}
vec3 windows(vec2 world,vec3 tint,int mode){
    vec2 u=world/vec2(2.14,3.35);
    vec2 tile=fract(u);
    float r=rand(floor(u)+.125);
    vec3 glint=mix(vec3(.12,.29,.52),vec3(.30,.71,.83),tile.y*.60+r*.32);
    float light=step(.68,r)*weather.x;
    glint=mix(glint,vec3(1.0,.70,.34),light);
    float stripe=step(.8,fract(u.x*.5+.25*u.y));
    glint+=vec3(.051,.06,.06)*stripe;
    if(mode==3 && (tile.y<.24 || tile.y>.80 || tile.x<.09 || tile.x>.87)) return tint;
    float beam=max(line(u.x,.027),line((u.y-.055)*2.,.022));
    return mix(glint,vec3(.066,.081,.19),beam*.90);
}
void main(){
    vec3 n=normalize(N);
    if(!gl_FrontFacing)n=-n;
    vec3 color=paint.rgb;
    int m=int(paint.a+.5);
    float distanceToEye=length(eye.xyz-P);
    vec2 planar=abs(n.y)>.70?P.xz:vec2(abs(n.x)>.7?P.z:P.x,P.y);
    float lightInk=0.0;
    if(m==1){
        vec2 u=P.xz;
        float join=max(line(u.x*.125,.0016),line(u.y*.125,.0016));
        float fleck=rand(floor(u*23.));
        color+=vec3((fleck-.5)*.038-.076*join);
        color+=.014*rand(floor(u*.125));
        color*=1.-.07*smoothstep(.10,.14,abs(fract(u.x*.14)-.5));
    } else if(m==2){
        vec2 u=planar*vec2(1.25,1.25);
        float seam=max(line(u.x,.014),line(u.y,.014));
        color+=.050*(rand(floor(u))-.5)-seam*.128;
    } else if((m==3 || m==6) && n.y<.64) {
        color=windows(planar,color,m);
        lightInk=.33*weather.x;
    } else if(m==4){
        vec2 metal=planar*vec2(2.8,.56);
        color*=1.-.21*line(metal.x,.09)-.12*line(metal.y,.015);
    } else if(m==5) {
        lightInk=.81;
    } else if(m==7){
        vec4 mark=texture(atlas,vec3(st,detail.z));
        if(mark.a<.36)discard;
        color=mark.rgb;
        lightInk=.44+.43*weather.x;
        if(detail.z>=16. && detail.z<32.)lightInk+=.1*sin(eye.w*3.+detail.z);
    } else if(m==8){
        float wave=sin(P.x*1.32+sin(P.z*.37)+eye.w)*.12+sin(P.z*2.1+eye.w*.86)*.024;
        float shine=step(.916,fract(wave+P.z*.31))*step(.2,sin(P.x*.6+P.z));
        color=mix(color,vec3(.57,.96,1.),shine*.68+wave*.24);
        lightInk=.25;
    } else if(m==9){
        vec2 u=st;
        float chevron=fract(u.y+abs(u.x-.5)*.78);
        float band=step(.19,u.x)*step(u.x,.81)*step(.11,chevron)*step(chevron,.35);
        float paintLine=1.-step(.044,min(u.x,1.-u.x));
        color=mix(color,vec3(1.,.98,.84),max(0.,max(band,paintLine)));
        lightInk=.20;
    } else if(m==10){
        float d=length(st-.5);
        if(d>.47)discard;
        color*=.85+.15*step(.18,d);
    } else if(m==11) {
        color=mix(color,vec3(.09,.11,.28),.30*step(.34,fract((planar.x+planar.y)*1.6)));
    } else if(m==12){lightInk=1.0;}
    vec3 sun=normalize(vec3(.62,1.,.44));
    float ndl=dot(n,sun);
    float shadow=hardShadow(max(ndl,0.0));
    float lit=smoothstep(.12,.18,ndl)*smoothstep(.31,.66,shadow);
    float wrap=.58+.42*max(0.,n.y);
    vec3 ambient=mix(vec3(.44,.46,.70),vec3(.79,.85,1.06),wrap*.75);
    vec3 warm=mix(vec3(1.,.96,.91),vec3(1.11,1.06,.98),step(.77,ndl));
    float night=weather.x;
    vec3 daylight=mix(ambient,warm,lit);
    vec3 moon=mix(vec3(.22,.24,.54),vec3(.49,.56,.86),lit);
    vec3 illum=mix(daylight,moon,night);
    float dots=step(.42,length(fract(gl_FragCoord.xy*.26)-.50));
    illum*=1.0-(1.-lit)*dots*.088;
    float rim=1.-abs(dot(n,normalize(eye.xyz-P)));
    vec3 surface=color*illum+vec3(.019,.014,.056)*(1.-lit);
    surface+=vec3(.065,.107,.141)*smoothstep(.68,.91,rim)*lit;
    surface=mix(surface,color,clamp(lightInk,0.,1.));
    vec3 haze=mix(vec3(.64,.838,.976),vec3(.25,.206,.53),night);
    float fog=1.-exp(-max(distanceToEye-12.,0.)*(.0056+.0016*weather.y));
    vec3 finalColor=mix(surface,haze,min(.92,fog));
    pixel=vec4(finalColor,1.);
}
`;var he=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
    vec2 corner=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
    gl_Position=vec4(corner*2.-1.,0.,1.);
    uv=corner;
}
`;var fe=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D sceneColor;
uniform highp sampler2D sceneDepth;
layout(std140) uniform Camera { mat4 VP; mat4 lightVP; vec4 eye; vec4 aim; vec4 weather; vec4 frame; vec4 fx; };
out vec4 pixel;
float rnd(vec2 p){
    vec3 q=fract(vec3(p.xyx)*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
    vec2 i=floor(p);
    vec2 f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y);
}
float cloud(vec2 p){
    float v=0.;
    v+=noise(p)*.54;
    p=mat2(1.64,1.18,-1.18,1.64)*p;
    v+=noise(p)*.26;
    v+=noise(p*2.4)*.13;
    v+=noise(p*5.1)*.07;
    return v;
}
vec3 sky(){
    vec2 t=(uv*2.-1.)*vec2(aim.z,1.)*aim.w;
    float yaw=aim.x, pitch=aim.y;
    vec3 v=normalize(vec3(t.x,t.y*cos(pitch)-sin(pitch),-cos(pitch)-t.y*sin(pitch)));
    vec3 dir=vec3(v.x*cos(yaw)-v.z*sin(yaw),v.y,v.x*sin(yaw)+v.z*cos(yaw));
    float y=max(dir.y,.001);
    float night=weather.x;
    vec3 day=mix(vec3(.58,.85,.99),vec3(.037,.313,.946),pow(clamp(y*1.67,0.,1.),.66));
    vec3 dark=mix(vec3(.33,.221,.61),vec3(.032,.022,.155),pow(clamp(y*1.4,0.,1.),.53));
    vec3 c=mix(day,dark,night);
    if(dir.y>.017){
        vec2 q=dir.xz*1.4/(y+.08)+vec2(.012*eye.w,0.);
        float w=cloud(q);
        float dense=step(.56-.11*weather.y,w);
        vec3 puff=mix(vec3(.70,.86,.99),vec3(1.,.99,.93),step(.59,w));
        c=mix(c,mix(puff,vec3(.37,.39,.73),night),dense*smoothstep(.028,.12,y));
        c+=step(.9990,rnd(floor(dir.xz*310.0)))*night;
    }
    float sun=dot(dir,normalize(vec3(.62,1.,.44)));
    c+=vec3(.29,.24,.11)*(pow(max(sun,0.),22.)+step(.997,sun));
    return c;
}
float linearDepth(vec2 p){
    float z=texture(sceneDepth,p).x;
    return 0.10/(1.0-.99981818*z);
}
void main(){
    float d=linearDepth(uv);
    vec3 c;
    if(d>548.) {
        c=sky();
    }else{
        c=texture(sceneColor,uv).rgb;
        vec2 u=vec2((1.0+1.25*exp(-d*.14))*frame.w)/frame.xy;
        float e=max(max(linearDepth(uv+vec2(u.x,0.)),linearDepth(uv-vec2(u.x,0.))),
                    max(linearDepth(uv+vec2(0.,u.y)),linearDepth(uv-vec2(0.,u.y))));
        float edge=smoothstep(.022,.055,(e-d)/max(d,.1));
        c=mix(c,vec3(.044,.037,.123),edge*(.86-.57*smoothstep(9.,80.,d)));
    }
    vec2 ray=uv-.5;
    float l=length(ray);
    float intensity=weather.z;
    if(intensity>.01 && l>.26){
        float spoke=floor((atan(ray.y,ray.x)+3.142)*90.);
        float streak=rnd(vec2(spoke,floor(eye.w*18.)));
        float bright=step(.89,streak)*smoothstep(.32,.62,l)*intensity;
        c=mix(c,vec3(.86,.97,1.),.84*bright);
    }
    if(weather.y>.15) {
        vec2 p=uv*vec2(83.,7.);
        p.x+=p.y*1.7;
        float f=rnd(vec2(floor(p.x),0.));
        float rain=step(.89,f)*step(.92,fract(p.x))*step(.58,fract(p.y+eye.w*(5.+f*3.)+f*55.));
        c+=rain*weather.y*.31;
    }
    c=(c-.42)*1.068+.42;
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.08);
    c*=1.-.14*l*l;
    pixel=vec4(c,1.);
}
`;function oe(n,t,o){let e=n.createProgram();for(let[r,s]of[[n.VERTEX_SHADER,t],[n.FRAGMENT_SHADER,o]]){let a=n.createShader(r);if(n.shaderSource(a,s),n.compileShader(a),!n.getShaderParameter(a,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(a)||"Shader rejected");n.attachShader(e,a),n.deleteShader(a)}if(n.linkProgram(e),!n.getProgramParameter(e,n.LINK_STATUS))throw Error(n.getProgramInfoLog(e)||"Shader link failed");return n.uniformBlockBinding(e,n.getUniformBlockIndex(e,"Camera"),0),e}function me(n,t,o){let e=n.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e)throw Error("WebGL 2 could not start. Enable hardware acceleration or try another browser.");let r=oe(e,ae,ce),s=oe(e,ae.replace("#version 300 es",`#version 300 es
#define SHADOW`),`#version 300 es
precision mediump float;void main(){}`),a=oe(e,he,fe),i=e.createBuffer();e.bindBuffer(e.UNIFORM_BUFFER,i),e.bufferData(e.UNIFORM_BUFFER,208,e.DYNAMIC_DRAW),e.bindBufferBase(e.UNIFORM_BUFFER,0,i);let l=t.map(({vertices:u,indices:h})=>{let R=e.createVertexArray();e.bindVertexArray(R);let _=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,_),e.bufferData(e.ARRAY_BUFFER,u,e.STATIC_DRAW);let k=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,k),e.bufferData(e.ELEMENT_ARRAY_BUFFER,h,e.STATIC_DRAW);for(let T=0;T<3;T++)e.enableVertexAttribArray(T),e.vertexAttribPointer(T,T===2?2:3,e.FLOAT,!1,32,T*12);let S=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,S);for(let T=0;T<5;T++)e.enableVertexAttribArray(3+T),e.vertexAttribPointer(3+T,4,e.FLOAT,!1,80,T*16),e.vertexAttribDivisor(T+3,1);return{vao:R,v:_,e:k,instances:S,size:h.length,capacity:0}});e.bindVertexArray(null);let f=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D_ARRAY,f),e.texStorage3D(e.TEXTURE_2D_ARRAY,9,e.RGBA8,256,256,o.length);let b=(u,h)=>{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,h,256,256,1,e.RGBA,e.UNSIGNED_BYTE,u)};o.forEach(b),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.generateMipmap(e.TEXTURE_2D_ARRAY),e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"atlas"),0),e.uniform1i(e.getUniformLocation(r,"shadows"),1),e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"sceneColor"),2),e.uniform1i(e.getUniformLocation(a,"sceneDepth"),3);let E=e.createFramebuffer(),y=e.createFramebuffer(),p=e.createTexture(),m=e.createTexture(),c=e.createTexture(),x=(u,h,R,_,k)=>{e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,_?e.DEPTH_COMPONENT24:e.RGBA8,h,R,0,_?e.DEPTH_COMPONENT:e.RGBA,_?e.UNSIGNED_INT:e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,k?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,k?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.framebufferTexture2D(e.FRAMEBUFFER,_?e.DEPTH_ATTACHMENT:e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0)},v=0,g=0,M=0,w=u=>{for(let h=0;h<l.length;h++){let R=u.groups[h].n;R&&(e.bindVertexArray(l[h].vao),e.drawElementsInstanced(e.TRIANGLES,l[h].size,e.UNSIGNED_SHORT,0,R))}};return{name:"WebGL 2",draw(u,h){let R=n.width,_=n.height,k=Math.max(u[46],1);(R!==v||_!==g)&&(v=R,g=_,e.bindFramebuffer(e.FRAMEBUFFER,y),e.activeTexture(e.TEXTURE2),x(m,R,_,!1,!1),e.activeTexture(e.TEXTURE3),x(c,R,_,!0,!1)),M!==k&&(M=k,e.activeTexture(e.TEXTURE1),e.bindFramebuffer(e.FRAMEBUFFER,E),x(p,k,k,!0,!0),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE)),e.bindBuffer(e.UNIFORM_BUFFER,i),e.bufferSubData(e.UNIFORM_BUFFER,0,u);for(let S=0;S<l.length;S++){let T=l[S],A=h.groups[S];A.n&&(e.bindBuffer(e.ARRAY_BUFFER,T.instances),A.data.length>T.capacity&&(T.capacity=A.data.length,e.bufferData(e.ARRAY_BUFFER,T.capacity*4,e.DYNAMIC_DRAW)),e.bufferSubData(e.ARRAY_BUFFER,0,A.data,0,A.n*20))}e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),k>1&&(e.bindFramebuffer(e.FRAMEBUFFER,E),e.clear(e.DEPTH_BUFFER_BIT),e.viewport(0,0,k,k),e.useProgram(s),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.1,2),w(h),e.disable(e.POLYGON_OFFSET_FILL)),e.bindFramebuffer(e.FRAMEBUFFER,y),e.viewport(0,0,R,_),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.useProgram(r),w(h),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null),e.disable(e.DEPTH_TEST),e.useProgram(a),e.drawArrays(e.TRIANGLES,0,3)},dispose(){for(let u of[r,s,a])e.deleteProgram(u);e.deleteBuffer(i),l.forEach(u=>{e.deleteBuffer(u.instances),e.deleteBuffer(u.v),e.deleteBuffer(u.e),e.deleteVertexArray(u.vao)});for(let u of[p,m,f,c])e.deleteTexture(u);e.deleteFramebuffer(y),e.deleteFramebuffer(E)}}}var de=["#ffe515","#ff4e29","#5141f7","#05dab2","#ff3972","#056dd6","#ecff55","#7246ed"],_e=["AFTER HOURS","YUZU TEA","RADIO \u2022 88.5","GOODSOLE","TACO TAXI","SWELL","SIDE B","ZIP TAPE","BAY BUNS","99 RECORDS","LOOP LAUNDRY","REWIND","SHOAL","SUNSHOP","MINT VHS","ALL CITY"],Ae=["SPIN","BUNS","OPEN","CAFE","VINYL","LOOP","808","PIXEL"];async function ue(n){let t=new Image;return t.src=$("../art/"+n+".webp"),await t.decode(),t}function Se(n,t){let o=de[(t+3)%8];n.fillStyle="#23223d",n.fillRect(0,0,256,256),n.lineWidth=3,n.strokeStyle=o,n.setLineDash([11,6]),n.strokeRect(10,10,236,236),n.setLineDash([]),n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.font='italic 800 64px "Barlow Condensed"',n.fillText("REMIX",128,117,203),n.font="700 21px Barlow",n.fillStyle="#ffffff",n.fillText("WALL  /  "+String(t+1).padStart(2,"0"),128,170)}async function pe(){let[n,t]=await Promise.all([ue("ac"),Promise.all(Array.from({length:8},(e,r)=>ue("record-"+r))),document.fonts.load('800 italic 64px "Barlow Condensed"'),document.fonts.load("400 70px Anton")]);return Array.from({length:69},(e,r)=>{let s=document.createElement("canvas");s.width=s.height=256;let a=s.getContext("2d"),i=de[r%8],l="#14132d",f=[0,3,6].includes(r%8)?l:"#fff7dd";if(a.fillStyle=i,a.fillRect(0,0,256,256),a.strokeStyle=f,a.lineWidth=6,a.strokeRect(6,6,244,244),a.textAlign="center",a.textBaseline="middle",r<16)a.fillStyle=f,a.font='italic 800 144px "Barlow Condensed"',a.scale(1,1.42),a.fillText(_e[r],128,87,224);else if(r<24){let b=Ae[r%8];a.fillStyle=f,a.font="400 81px Anton";let E=216/b.length;a.scale(2.4,E/86);for(let y=0;y<b.length;y++)a.fillText(b[y],53,43+1548/E+86*y,88)}else r<32?a.drawImage(t[r-24],0,0,256,256):r<48?(a.clearRect(0,0,256,256),r===32?(a.fillStyle=l,a.beginPath(),a.arc(128,128,117,0,Math.PI*2),a.fill(),a.drawImage(n,26,65,209,130)):r<40?a.drawImage(t[r-33],14,14,228,228):(a.fillStyle=i,a.fillRect(13,39,230,174),a.fillStyle=f,a.font='italic 800 144px "Barlow Condensed"',a.fillText(String(88-r),128,122))):Se(a,r-48);return s})}var O={Space:1,ShiftLeft:2,ShiftRight:2,KeyQ:4,KeyF:8,KeyG:16,KeyZ:32,KeyX:64,KeyC:128,KeyV:256,KeyJ:32,KeyK:64,KeyL:128,KeyI:256,Digit1:32,Digit2:64,Digit3:128,Digit4:256},Fe=[1,64,32,128,4,256,8,2,0,0,0,0,0,0,0,0,0],I=(n,t=.15)=>Math.abs(n)>t?(n-Math.sign(n)*t)/(1-t):0,Q=class{constructor(t,o){this.canvas=t;let e={signal:o};window.addEventListener("keydown",r=>{r.metaKey||r.ctrlKey||r.altKey||r.target instanceof HTMLElement&&r.target.matches("input,select,textarea,[contenteditable=true]")&&r.code!=="Escape"||(!this.isMenu()&&(r.code.startsWith("Arrow")||O[r.code]||r.code==="Tab")&&r.preventDefault(),r.repeat||(this.unlock(),this.command(r.code),this.isMenu()||(this.keys.add(r.code),this.pressed|=O[r.code]||0)))},e),window.addEventListener("keyup",r=>this.keys.delete(r.code),e),window.addEventListener("blur",()=>this.clear(),e),t.addEventListener("pointerdown",r=>{this.unlock(),!this.isMenu()&&(t.setPointerCapture(r.pointerId),this.pointer=r.pointerId)},e),t.addEventListener("contextmenu",r=>r.preventDefault(),e),t.addEventListener("pointermove",r=>{if(this.isMenu()||r.pointerId!==this.pointer)return;let s=r.movementX*.0046*this.sensitivity;r.buttons&2?this.orbit+=s:this.look+=s,this.tilt=Math.min(.64,Math.max(-.42,this.tilt+(this.invert?-1:1)*r.movementY*.0033))},e),t.addEventListener("pointerup",()=>{this.pointer=0},e),window.addEventListener("pointerdown",()=>this.unlock(),{...e,once:!0})}canvas;keys=new Set;touch=new Map;held=0;pressed=0;gas=0;turn=0;look=0;orbit=0;tilt=0;joyX=0;joyY=0;gamepad=!1;previousPad=0;pointer=0;invert=!1;sensitivity=1;touchBrake=!1;isMenu=()=>!1;command=()=>{};unlock=()=>{};touchButton(t,o){t.addEventListener("pointerdown",e=>{e.preventDefault(),t.setPointerCapture(e.pointerId),this.touch.set(e.pointerId,o),this.command(o),this.pressed|=O[o]||0,t.classList.add("held")}),t.addEventListener("lostpointercapture",e=>{this.touch.delete(e.pointerId),t.classList.remove("held")})}joystick(t){let o=t.firstElementChild,e=r=>{let s=t.getBoundingClientRect(),a=(r.clientX-s.x-s.width*.5)/(s.width*.37),i=(r.clientY-s.y-s.height*.5)/(s.height*.37);this.joyX=I(Math.max(-1,Math.min(1,a))),this.joyY=I(Math.max(-1,Math.min(1,-i)));let l=Math.max(1,Math.hypot(a,i));o.style.transform="translate("+a/l*s.width*.3+"px,"+i/l*s.height*.3+"px)"};t.onpointerdown=r=>{t.setPointerCapture(r.pointerId),e(r)},t.onpointermove=r=>{t.hasPointerCapture(r.pointerId)&&e(r)},t.onlostpointercapture=()=>{this.joyX=0,this.joyY=0,o.style.transform=""}}poll(t){let o=navigator.getGamepads?.()?.find(a=>a?.connected),e=0,r=0;if(this.gamepad=!!o,o){o.buttons.forEach((i,l)=>{i.pressed&&(e|=Fe[l]||0,r|=1<<l)});let a=r&~this.previousPad;for(let[i,l]of[[9,"Escape"],[8,"KeyM"],[10,"KeyR"],[11,"KeyE"],[12,"KeyE"],[13,"KeyH"],[14,"BracketLeft"],[15,"BracketRight"]])a&1<<i&&this.command(l);this.isMenu()?(a&1&&this.command("Enter"),a&2&&this.command("Escape"),a&4096&&this.command("ArrowUp"),a&8192&&this.command("ArrowDown")):(this.look+=I(o.axes[2]||0)*t*2.63*this.sensitivity,this.tilt=Math.max(-.42,Math.min(.64,this.tilt+I(o.axes[3]||0)*t*(this.invert?-1:1))),a&&this.unlock()),this.previousPad=r}else this.previousPad=0;if(this.isMenu())return;for(let a of this.keys)e|=O[a]||0;for(let a of this.touch.values())e|=O[a]||0;this.pressed|=e&~this.held,this.held=e;let s=(a,i)=>+(this.keys.has(a)||this.keys.has(i));this.turn=Math.min(1,Math.max(-1,s("KeyD","ArrowRight")-s("KeyA","ArrowLeft")+I(o?.axes[0]||0)+this.joyX)),this.gas=Math.min(1,Math.max(-1,s("KeyW","ArrowUp")-s("KeyS","ArrowDown")-I(o?.axes[1]||0)+this.joyY)),this.pointer||(this.orbit*=Math.exp(-t*7),this.tilt*=Math.exp(-t*2.2))}clear(){this.keys.clear(),this.touch.clear(),this.held=this.pressed=this.gas=this.look=this.turn=this.joyX=this.joyY=this.pointer=0}};var xe=(n,t,o)=>Math.min(o,Math.max(t,n)),se=(n,t,o,e)=>n+(t-n)*(1-Math.exp(-o*e)),Pe=n=>Math.atan2(Math.sin(n),Math.cos(n)),J=class{yaw=0;y=0;arm=4.85;boost=0;first=!0;fov=66;reduced=!1;update(t,o,e,r){let s=t.rider,a=s[d.speed],i=this.first||e>.5;this.first=!1;let l=s[d.yaw]+o.orbit;this.yaw=i?l:this.yaw+Pe(l-this.yaw)*(1-Math.exp(-e*(o.pointer?20:9.7)));let f=this.yaw;this.y=i?s[d.y]:se(this.y,s[d.y],s[d.vy]<0?12:16,e),this.boost=se(this.boost,s[d.boosted],7,e);let b=4.98+a*.038+this.boost*.39+(r<1?1.19:0),E=-Math.sin(f),y=Math.cos(f),p=.209+o.tilt,m=s[d.x],c=s[d.z],x=this.y+1.26,v=b,g=t.world;for(let h=0;h<8*t.count;h+=8){if(g[h]!==1&&g[h]!==6)continue;let R=0,_=v;for(let k=0;k<3;k++){let S=k===0?m:k===1?x:c,T=k===0?E:k===1?p:y,A=g[h+4+k]*.5+.115,U=g[h+1+k]-S;if(Math.abs(T)<1e-4){if(Math.abs(U)>A){_=-1;break}continue}let B=(U-A)/T,F=(U+A)/T;R=Math.max(R,Math.min(B,F)),_=Math.min(_,Math.max(B,F))}_>=R&&R>.1&&(v=Math.min(v,Math.max(.48,R-.12)))}this.arm=i?v:Math.min(v,se(this.arm,v,8,e));let M=Math.max(x+p*this.arm,s[d.y]+.32),w=Math.atan2(M-this.y-1.38,this.arm+1.4)+.028+.024*xe(-s[d.vy]/10,0,1),u=(this.fov+(this.reduced?0:xe(a*.32,0,8)+this.boost*5))*.01745329;return t.frame(m+E*this.arm,M,c+y*this.arm,f,w,r,u,36)}};var be=["Roll","Mute grab","Left Japan","Right Japan","Safety tuck","Method","Cross rocket","Stale fish","Tail tap","Rotor 360","Left rewind","Right rewind","Sun dial","Half cab","Windmill","Flatspin","Undertow","Front flip","Sidewinder","Cork drop","Superman","Back flip","Scissor kick","Back cannon","Mirror flip","Starfish","Heel vortex","Night dive","Twist express","Blind orbit","Siren","Prism spiral","Bay breaker","Rail pop","Air step","Soul grind","Wall ride","Speed vault","Ledge pull","Clean landing","Manual","Power slide","Transfer","Makio","Royale","Unity","Fahrvergn\xFCgen","Wall tap","Wall switch","Sky step","Side plant","Close call","Springboard","Ramp launch","Wall kick","City remix","Shortcut","Gate streak","Light trail","Encore"],ye=["Skate","Air","Grind","Wall ride","Manual","Power slide","Ledge"],ve=n=>Math.floor(n).toLocaleString("en-US");async function vt(n){let t=n.querySelector("canvas"),o=n.querySelector("#ui"),e=n.querySelector("#loader"),r=(F,X)=>{e.querySelector("output").textContent=X,e.querySelector("progress").value=F};r(15,"Threading the wheel frames\u2026");let s=new K,a=Number(location.hash.match(/^#zone-(\d)$/)?.[1]||0)%7,[i,l,,f]=await Promise.all([W.load(),le(),s.load(a),pe()]),b=new V(i),E=new j;r(76,"Warming the pavement\u2026");let y=me(t,l,f),p=new q,m=new J,c=new AbortController,x=new Q(t,c.signal),v=t.getContext("webgl2"),g=v.getExtension("WEBGL_debug_renderer_info"),M=!!g&&/swiftshader|llvmpipe|software/i.test(v.getParameter(g.UNMASKED_RENDERER_WEBGL)),w=0,u=a,h=()=>{i.rider.set(N),i.rider[d.z]=P[u].z+(u===6?93:97),i.rider[d.x]=P[u].x,i.rider[d.y]=u===6?16:0,m.first=!0};h(),x.command=F=>{F==="KeyR"&&h()},o.innerHTML='<div id="first-hud">Old Quarter <div>Prism Bay</div></div>';let R=o.querySelector("div div"),_=performance.now(),k=0,S=0,T=0,A=0,U=0,B=F=>{let X=M?Math.min(1,880/t.clientWidth):Math.min(1.6,devicePixelRatio),Y=Math.max(1,Math.round(t.clientWidth*X)),H=Math.max(1,Math.round(t.clientHeight*X));(t.width!==Y||t.height!==H)&&(t.width=Y,t.height=H);let C=Math.max(0,Math.min(.15,(F-_)/1e3));A+=F-_,T++,A>700&&(U=Math.round(T*1e3/A),T=A=0),_=F,k+=C,x.poll(C),w+=C,u=s.stream(i.rider[d.x],i.rider[d.z]),p.clear();let ne=M?145:260;for(b.sample(s,p,w,[],ne);k>=1/120;)i.step(x.gas,x.turn,x.held,x.pressed,x.look),x.pressed=x.look=0,k-=1/120;i.rider[d.y]<-15&&h();let D=i.rider,L=m.update(i,x,C,Y/H);L[35]=F/1e3,L[42]=D[d.boosted],L[44]=Y,L[45]=H,L[46]=M?512:2048,L[47]=M?.78:1,s.draw(p,L,ne),p.add(i.figure()),E.update(C,p,D,i.outfit[12],!1),y.draw(L,p),R.parentElement.firstChild.textContent=P[u].name,R.textContent=ye[D[d.mode]]+" \u2022 "+Math.round(D[d.speed]*3.6)+" km/h  "+ve(D[d.combo]+D[d.bank])+"  "+be[D[d.last]]+" "+U+" fps",S=requestAnimationFrame(B)};return B(performance.now()),e.hidden=!0,t.focus({preventScroll:!0}),()=>{cancelAnimationFrame(S),c.abort(),y.dispose()}}export{vt as start};
