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

