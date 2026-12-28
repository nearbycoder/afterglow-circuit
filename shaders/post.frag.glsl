#version 300 es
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
