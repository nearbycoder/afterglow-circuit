#version 300 es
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
