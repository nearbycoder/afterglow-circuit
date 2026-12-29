diagnostic(off, derivative_uniformity);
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
// @include kit.shared.wgsl
// @include air.shared.wgsl
// @include glow.shared.wgsl
// @include look.shared.wgsl
// @include edges.shared.wgsl
@fragment fn edgeColor(q:Quad)->@location(0) vec4f {return smoothInk(q.uv);}
@fragment fn ambientColor(q:Quad)->@location(0) vec4f {return airAt(q.uv);}
@fragment fn glowColor(q:Quad)->@location(0) vec4f {return glowAt(q.uv);}
@fragment fn blurX(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(1.,0.));}
@fragment fn blurY(q:Quad)->@location(0) vec4f {return blurAt(q.uv,vec2f(0.,1.));}
@fragment fn printColor(q:Quad)->@location(0) vec4f {return printScene(q.uv);}
