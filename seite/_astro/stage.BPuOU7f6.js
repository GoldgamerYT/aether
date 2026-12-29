import{i as $,n as t,r as n,t as r}from"./Base.astro_astro_type_script_index_0_lang.YX23t4ov.js";var i=(e,t,n)=>e<t?t:e>n?n:e,a=e=>i(e,0,1),o=(e,t,n)=>e+(t-e)*n,s=(e,t,n)=>a((e-t)/(n-t)),c=e=>(e=a(e))*e*(3-2*e),l=e=>(e=a(e))*e*e*(e*(e*6-15)+10),u=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),d=100,f=(e,t,n,r,i,a,o)=>({lat:e,lon:t,dist:n,roll:r,fov:i,shiftX:a,shiftY:o});function p(e,t,n){return{lat:o(e.lat,t.lat,n),lon:e.lon+$(t.lon-e.lon)*n,dist:Math.exp(o(Math.log(e.dist),Math.log(t.dist),n)),roll:o(e.roll,t.roll,n),fov:o(e.fov,t.fov,n),shiftX:o(e.shiftX,t.shiftX,n),shiftY:o(e.shiftY,t.shiftY,n)}}var m=(e,t,n,r=1)=>({...e,lon:e.lon+t,lat:i(e.lat+n,-80,80),dist:e.dist*r}),h=Math.PI/180,g=e=>Math.tan(e*h/2),_=e=>Math.tan(Math.asin(1/Math.max(e.dist,1.0001)))/g(e.fov),ee=(e,t)=>Math.hypot(1,1/(e*g(t))),v=(e,t)=>({x:.5+.5*e.shiftX/(g(e.fov)*t),y:.5-.5*e.shiftY/g(e.fov)}),te=(e,t)=>(e.dist-1)*2*g(e.fov)/t/h,y=({lat:e,lon:t})=>[Math.cos(e*h)*Math.sin(t*h),Math.sin(e*h),Math.cos(e*h)*Math.cos(t*h)],b=([e,t,n])=>({lat:Math.asin(i(t,-1,1))/h,lon:Math.atan2(e,n)/h});function x({lat:e,lon:t}){let n=e*h,r=t*h;return{east:[Math.cos(r),0,-Math.sin(r)],north:[-Math.sin(n)*Math.sin(r),Math.cos(n),-Math.sin(n)*Math.cos(r)]}}var S=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],C=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r],ne={start:f(13,6,3,-8,42,.238,-.02),near:f(3,-1,1.95,-10,44,.4,-.13),south:f(25,9,2.1,-6,46,.4,-.12),west:f(33,-55,1.95,8,46,.36,-.18),east:f(20,89,2.05,6,48,0,-.27),far:f(31,-101,4.2,-10,40,0,0),dawn:f(4,-97,2.6,38,46,-.36,.02)},re=()=>Math.min(devicePixelRatio||1,2),w={RES:0,TIME:1,CAM_POS:2,CAM_RIGHT:3,CAM_UP:4,CAM_FWD:5,EARTH:6,SUN:7,SKY:8,RING:9,RING2:10,FX:11,FX2:12,AUDIO:13,GRADE:14,SPARK:15,WAS_POS:16,WAS_LENS:17,PREV0:18,PREV1:19,PREV2:20,MISC:21,TINT:22},ie=class{v=new Float32Array(92);constructor(){this.reset()}reset(){return this.v.fill(0),this.set(w.EARTH,0,0,1,1),this.set(w.SKY,.4,.1,.1,.3),this.set(w.RING2,0,0,.0016,0),this.set(w.FX,-1,0,0,0),this.set(w.FX2,0,.5,.22,0),this.set(w.GRADE,1.08,1,.8,0),this.set(w.SPARK,0,.004,1,0),this}set(e,t,n,r,i){let a=e*4;this.v[a]=t,this.v[a+1]=n,this.v[a+2]=r,this.v[a+3]=i}put(e,t,n){this.v[e*4+t]=n}get(e,t){return this.v[e*4+t]}camera(e,t){let n=function(e){let t=y(e),{east:n,north:r}=x(e),i=Math.cos(e.roll*h),a=Math.sin(e.roll*h);return{position:C(t,e.dist,t,0),right:C(n,i,r,a),up:C(r,i,n,-a),forward:C(t,-1,t,0)}}(e);this.set(w.CAM_POS,...n.position,Math.tan(e.fov*Math.PI/360)),this.set(w.CAM_RIGHT,...n.right,t),this.set(w.CAM_UP,...n.up,-e.shiftX),this.set(w.CAM_FWD,...n.forward,-e.shiftY)}sun(e,t,n){this.set(w.SUN,...y(e),t),this.put(w.WAS_LENS,3,n)}},T=`#version 330
#extension GL_ARB_separate_shader_objects : require

// Lays one finished picture over another: plain, faded, or through an iris that opens like the mouth of a wormhole.
layout(std140) uniform Blend {
    vec4 uB0; // x alpha, y iris radius (half heights), z iris mode 0 off / 1 inside / 2 outside, w softness
    vec4 uB1; // xy iris centre ndc, z aspect, w rim light
    vec4 uB2; // rgb rim colour, w zoom
    vec4 uB3; // x darken, y desaturate, z vignette, w time, negative for a perfect circle
};
uniform sampler2D InTex;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

void main() {
    vec2 c = uB1.xy * 0.5 + 0.5;
    vec2 uv = c + (vUv - c) / max(uB2.w, 0.01);
    vec3 col = texture(InTex, uv).rgb;
    float a = uB0.x;
    vec2 q = (vUv * 2.0 - 1.0 - uB1.xy) * vec2(uB1.z, 1.0);
    float r = length(q);
    float wob = 0.030 * sin(atan(q.y, q.x) * 7.0 + uB3.w * 3.0) + 0.018 * sin(atan(q.y, q.x) * 13.0 - uB3.w * 4.1);
    if (uB3.w < 0.0) wob = 0.0;
    float R = uB0.y * (1.0 + wob);
    vec3 rim = vec3(0.0);
    if (uB0.z > 0.5) {
        float inside = 1.0 - smoothstep(R - uB0.w, R + 1e-4, r);
        a *= uB0.z < 1.5 ? inside : 1.0 - inside;
        float d = abs(r - R + uB0.w * 0.4);
        rim = uB2.rgb * uB1.w * (0.0035 / (d * d + 0.0035) + 0.25 * exp(-d * 5.0));
    }
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, vec3(l), uB3.y) * (1.0 - uB3.x);
    vec2 v = vUv - 0.5;
    col *= 1.0 - uB3.z * smoothstep(0.10, 0.60, dot(v, v));
    fragColor = vec4(col * a + rim, a);
}
`,E=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

uniform sampler2D InScene;
uniform sampler2D InBloom;
uniform sampler2D InStreak;
uniform sampler2D InNoise;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

vec3 aces(vec3 v) {
    v = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * v;
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    v = a / b;
    return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * v, 0.0, 1.0);
}

vec3 grab(vec2 uv) {
    return texture(InScene, uv).rgb * 0.95 + texture(InBloom, uv).rgb * 0.075;
}

// Loading ring: a thin photon ring that is drawn by a comet-like head.
vec3 ring(vec2 q) {
    if (uRing.z <= 0.001) return vec3(0.0);
    float r = length(q);
    float R = uRing.y;
    float a = fract(atan(q.x, q.y) / TAU + 1.0 - uRing2.w);
    float prog = clamp(uRing.x, 0.0, 1.0);
    float n = texture(InNoise, vec2(a * 2.0, uTime.x * 0.05)).r;
    float n2 = texture(InNoise, vec2(a * 6.0 - uTime.x * 0.11, 0.37)).g;
    float d = abs(r - R - (n - 0.5) * 0.0035);
    float w = uRing2.z;
    float done = prog >= 0.9995 ? 1.0 : smoothstep(0.0, 0.004, a) * (1.0 - smoothstep(prog - 0.003, prog + 0.0005, a));
    float tail = prog >= 0.9995 ? 1.0 : 0.38 + 0.62 * exp(-max(prog - a, 0.0) * 7.0);
    float core = w * w / (d * d + w * w);
    float glow = 0.016 * exp(-d * 26.0) + 0.0035 * exp(-d * 7.0);
    vec3 warm = mix(vec3(1.0, 0.56, 0.24), vec3(1.0, 0.86, 0.68), sat(core * 1.3));
    vec3 c = warm * (core * 2.6 * (0.65 + 0.7 * n2) + glow * 9.0) * done * tail;
    // Unlit remainder of the orbit, barely visible.
    c += vec3(0.42, 0.55, 0.8) * (w * w * 0.25 / (d * d + w * w * 0.25)) * 0.035 * (1.0 - done);
    // Head.
    if (prog < 0.9995) {
        float ha = (prog + uRing2.w) * TAU;
        vec2 hp = vec2(sin(ha), cos(ha)) * R;
        float hd = length(q - hp);
        c += vec3(1.0, 0.84, 0.62) * uRing.w * (0.00009 / (hd * hd + 0.000012) + 0.010 * exp(-hd * 22.0));
    }
    return c * uRing.z;
}

void main() {
    vec2 uv = vUv;
    vec2 q = (uv * 2.0 - 1.0 - uRing2.xy) * vec2(uCamRight.w, 1.0);
    float r = length(q);

    // Shock wave refracts everything it passes.
    float sd = r - uFx.x;
    float sw = exp(-sd * sd * 90.0) * uFx.y;
    vec2 n = q / max(r, 1e-4);
    vec2 off = n * sd * exp(-sd * sd * 60.0) * uFx.y * 0.62 / vec2(uCamRight.w, 1.0);
    uv -= off;

    // Lens fringing grows towards the corners.
    vec2 cc = uv - 0.5;
    float ca = (uFx2.x * 0.30 + sw * 0.6) * 0.0075 * dot(cc, cc) * 4.0;
    vec3 col;
    col.r = grab(uv - cc * ca).r;
    col.g = grab(uv).g;
    col.b = grab(uv + cc * ca).b;
    col += texture(InStreak, uv).rgb * vec3(0.42, 0.62, 1.0) * 0.30;

    col += ring(q);

    // The spark everything starts with.
    if (uSpark.x > 0.0005) {
        float s = uSpark.y;
        float g = s * s / (r * r + s * s * 0.12);
        float sx = exp(-abs(q.y) / (s * 0.55)) * exp(-abs(q.x) / (s * 26.0 * uSpark.z + 1e-4));
        float sy = exp(-abs(q.x) / (s * 0.40)) * exp(-abs(q.y) / (s * 7.0 * uSpark.z + 1e-4));
        col += uSpark.x * (vec3(1.0, 0.93, 0.84) * g * 0.35 + vec3(0.55, 0.72, 1.0) * sx * 0.9 + vec3(0.8, 0.85, 1.0) * sy * 0.35);
    }

    col += sw * sw * vec3(1.0, 0.80, 0.60) * 0.16;
    col *= uGrade.z;
    // Flash: exposure blow-out from the centre.
    col += uFx.z * (vec3(1.0, 0.93, 0.85) * (0.55 / (0.12 + r * r * 1.4)) + vec3(0.55, 0.62, 0.8) * 0.35);

    // Collapse before the drop: light is swallowed from the outside in.
    if (uSpark.w > 0.0) {
        float edge = mix(2.4, 0.0, uSpark.w);
        col *= 1.0 - smoothstep(edge * 0.55, edge + 0.02, r);
    }

    col = aces(col * 0.92);
    float l = luma(col);
    col = mix(vec3(l), col, uGrade.x);
    col = mix(vec3(0.5), col, uGrade.y);
    col = max(col, 0.0);

    // Menu readability: darken overall and towards the text side.
    float side = uMisc.x * (1.0 - smoothstep(0.05, 0.62, vUv.x));
    col *= 1.0 - 0.80 * side;
    col *= 1.0 - uGrade.w;
    // Quiet zones behind the words of a loading screen.
    if (uMisc.w > 0.0) {
        float headline = exp(-sq((q.y + 0.47) / 0.13)) * exp(-sq(sq(q.x / 0.62)));
        float thought = 1.0 - smoothstep(-0.93, -0.62, q.y);
        float number = exp(-dot(q, q) * 34.0);
        col *= 1.0 - uMisc.w * min(0.62 * headline + 0.66 * thought + 0.45 * number, 0.8);
    }

    float vig = dot(cc * vec2(1.05, 1.0), cc * vec2(1.05, 1.0));
    col *= 1.0 - uFx2.y * smoothstep(0.10, 0.62, vig);

    col = pow(col, vec3(1.0 / 2.2));
    float g = hash12(gl_FragCoord.xy + fract(uTime.z * 0.618) * 917.0) - 0.5;
    float g2 = hash12(gl_FragCoord.yx + fract(uTime.z * 0.381) * 613.0) - 0.5;
    col += g * uFx2.z * 0.055 * (1.0 - 0.6 * l) + (g + g2) / 255.0;

    float bar = uFx2.w * 0.5 * (1.0 - uRes.x * uRes.w / 2.39);
    if (bar > 0.0) col *= smoothstep(bar - uRes.w, bar + uRes.w, min(vUv.y, 1.0 - vUv.y));
    fragColor = vec4(col, 1.0);
}
`,ae=`#version 330
#extension GL_ARB_separate_shader_objects : require

uniform sampler2D InTex;
layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

void main() { fragColor = texture(InTex, vUv); }
`,oe=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include common.glsl

// 13-tap downsample (Jimenez 2014). The first level uses a Karis average against fireflies.
uniform sampler2D InTex;
layout(std140) uniform Pass { vec4 uPass; }; // xy texel size of the source, z first level flag

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

vec3 s(vec2 o) { return max(texture(InTex, vUv + o * uPass.xy).rgb, 0.0); }
vec3 k(vec3 c) { return uPass.z > 0.5 ? c / (1.0 + luma(c) * 0.25) : c; }

void main() {
    vec3 a = s(vec2(-2, 2)), b = s(vec2(0, 2)), c = s(vec2(2, 2));
    vec3 d = s(vec2(-2, 0)), e = s(vec2(0, 0)), f = s(vec2(2, 0));
    vec3 g = s(vec2(-2, -2)), h = s(vec2(0, -2)), i = s(vec2(2, -2));
    vec3 j = s(vec2(-1, 1)), l = s(vec2(1, 1)), m = s(vec2(-1, -1)), n = s(vec2(1, -1));
    vec3 r = k((j + l + m + n) * 0.25) * 0.5;
    r += k((a + b + d + e) * 0.25) * 0.125 + k((b + c + e + f) * 0.25) * 0.125;
    r += k((d + e + g + h) * 0.25) * 0.125 + k((e + f + h + i) * 0.25) * 0.125;
    fragColor = vec4(r, 1.0);
}
`,D=`#version 330
#extension GL_ARB_separate_shader_objects : require

layout(location = 0) out vec2 vUv;

void main() {
    vec2 uv = vec2((gl_VertexIndex << 1) & 2, gl_VertexIndex & 2);
    vUv = uv;
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,O=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

// The Earth from space: land and sea by day, the lights of the cities by night, clouds, and the air that makes the edge glow.
// One unit is the radius of the Earth, which sits at the origin. North is +y, Greenwich +z, east +x.
// This file and settle.fsh are Atlas's own. All others in this folder come from the client, sky.glsl with one line more.

uniform sampler2D InNoise;
uniform sampler2D InDay;
uniform sampler2D InLights;
uniform sampler2D InClouds;
uniform sampler2D InRelief;

//#include sky.glsl

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

#define uSun uDisk   // xyz towards the sun, w strength
#define uEarth uHole // x share of the edge that has to be earned by loading, y turn of the clouds, z lights of the cities, w glow of the air
#define uFine uTunnel.z // how much of the fine map is there, 0..1
#define uDisc uTunnel.w // how bright the sun itself is, 0..1

const int STEPS = 12;
// The air is higher than in truth, a line of one pixel would be lost.
const vec2 HEIGHT = vec2(0.0092, 0.0034);
const float TOP = 1.043;
const vec3 RAYLEIGH = vec3(0.034, 0.084, 0.215) / HEIGHT.x;
const float MIE = 0.018 / HEIGHT.y;

// How much air lies between p and the sun, for both kinds of scattering (Schüler's approximation of the Chapman function).
vec2 airTo(vec3 p, vec3 dir) {
    float r = length(p), c = dot(p, dir) / r;
    vec2 x = r / HEIGHT, k = sqrt(1.5707963 * x);
    vec2 up = k / ((k - 1.0) * abs(c) + 1.0), all = up;
    if (c < 0.0) {
        vec2 x0 = sqrt(max(1.0 - c * c, 0.0)) * x;
        all = 2.0 * sqrt(1.5707963 * x0) * exp(min(x - x0, 60.0)) - up;
    }
    return HEIGHT * exp((1.0 - r) / HEIGHT) * max(all, 0.0);
}

vec3 dim(vec2 air) { return exp(-(RAYLEIGH * air.x + MIE * 1.1 * air.y)); }

vec3 ground(vec3 n, vec3 rd, vec3 S) {
    vec2 uv = vec2(atan(n.x, n.z) / TAU + 0.5, 0.5 - asin(clamp(n.y, -1.0, 1.0)) / PI);
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    // At the date line the map begins again. Without this a seam of coarse pixels would show.
    dx.x -= round(dx.x);
    dy.x -= round(dy.x);
    float mu = dot(n, S);
    vec3 light = uSun.w * dim(airTo(n * 1.0003, S)) / PI;
    vec3 sky = uSun.w * vec3(0.0042, 0.0085, 0.0170) * smoothstep(-0.16, 0.35, mu);

    vec3 day = textureGrad(InDay, uv, dx, dy).rgb;
    // The fine map only knows bright and dark. The eye does not miss the finer colours, and three quarters of the memory are saved.
    if (uFine > 0.0) day *= mix(1.0, clamp(pow(textureGrad(InRelief, uv, dx, dy).r, 2.2) / max(luma(day), 1e-3), 0.4, 2.5), uFine);
    float sea = smoothstep(0.004, 0.026, day.b - day.r) * (1.0 - smoothstep(0.2, 0.5, day.r));
    vec2 cuv = uv + vec2(uEarth.y, 0.0);
    float cloud = textureGrad(InClouds, cuv, dx, dy).r;

    // Which way the sun lies on the map: clouds throw their shadow, and turn a dark side away from it.
    vec3 east = normalize(vec3(n.z, 1e-5, -n.x)), north = cross(n, east);
    vec2 way = vec2(dot(S, east) / (TAU * max(length(n.xz), 0.15)), -dot(S, north) / PI) / max(mu, 0.22);
    float shadow = textureGrad(InClouds, cuv + way * 0.0045, dx, dy).r;
    float slope = textureGrad(InClouds, cuv + way * 0.0022, dx, dy).r - cloud;

    float lit = max(mu, 0.0);
    // Low light is warm: a band of gold runs along the line between night and day.
    vec3 low = mix(vec3(1.25, 0.62, 0.30), vec3(1.0), smoothstep(0.0, 0.30, mu));
    light *= low;
    vec3 c = pow(day, vec3(1.08)) * 2.0 * (light * lit * (1.0 - 0.72 * shadow) + sky);
    vec3 h = normalize(S - rd);
    float fresnel = 0.03 + 0.55 * pow(1.0 - max(dot(-rd, n), 0.0), 4.0);
    c += light * sea * lit * fresnel * (pow(max(dot(n, h), 0.0), 55.0) * 9.0 + pow(max(dot(n, h), 0.0), 9.0) * 0.55) * (1.0 - 0.8 * shadow);

    float glow = textureGrad(InLights, uv, dx, dy).r;
    float night = smoothstep(0.05, -0.13, mu);
    c += vec3(1.0, 0.58, 0.24) * (pow(glow, 3.0) * 3.4 + pow(glow, 1.6) * 0.22) * uEarth.z * night * (1.0 - 0.55 * cloud);
    // The moon stands behind the camera. Without it the night would be a hole in the stars, not a ball.
    float moon = pow(max(dot(-rd, n), 0.0), 0.8);
    c += (day * vec3(0.105, 0.135, 0.190) + cloud * vec3(0.030, 0.039, 0.056) + vec3(0.0045, 0.0085, 0.0175)) * moon * night;

    vec3 white = light * (0.88 * smoothstep(-0.02, 0.9, mu) + 0.10 * lit) * clamp(1.0 - slope * 1.5, 0.25, 1.35) + sky * 2.4;
    return mix(c, white, clamp(cloud * 1.08, 0.0, 0.97) * smoothstep(-0.10, 0.06, mu));
}

void main() {
    vec2 px = gl_FragCoord.xy;
    float jit = ign(px, uTime.z);
    // Every picture looks through another spot of the pixel. This row (Roberts) fills it evenly.
    vec2 sub = fract(vec2(0.7548776662, 0.5698402910) * mod(uTime.z, 1024.0)) - 0.5;
    vec2 ndc = ((px + sub) * uRes.zw) * 2.0 - 1.0;
    float tanF = uCamPos.w;
    vec3 rd = normalize(uCamFwd.xyz + (ndc.x * uCamRight.w * tanF + uCamUp.w) * uCamRight.xyz + (ndc.y * tanF + uCamFwd.w) * uCamUp.xyz);
    vec3 ro = uCamPos.xyz, S = uSun.xyz;

    float b = dot(ro, rd), miss = dot(ro, ro) - b * b; // miss: squared distance at which the ray passes the centre
    float inGround = 1.0 - miss, inAir = TOP * TOP - miss;
    bool hit = inGround > 0.0 && b < 0.0;
    vec3 n = normalize(ro + rd * (-b - sqrt(max(inGround, 0.0))));
    vec3 col = ground(n, rd, S); // always, the size of a pixel on the map is measured between neighbours

    float nu = dot(rd, S);
    if (!hit) {
        vec3 dxd = dFdx(rd), dyd = dFdy(rd);
        col = sky(rd, clamp(max(length(dxd), length(dyd)), 1e-5, 0.02));
        float a = length(cross(rd, S)) + (nu < 0.0 ? 9.0 : 0.0);
        col += uSun.w * uDisc * vec3(1.0, 0.95, 0.88) * (smoothstep(0.0105, 0.0085, a) * 12.0 + 0.16 * exp(-a * 34.0) + 0.006 * exp(-a * 11.0));
    }

    // While a game loads the edge of light grows around the Earth, clockwise from the top.
    vec3 centre = vec3(dot(-ro, uCamRight.xyz), dot(-ro, uCamUp.xyz), dot(-ro, uCamFwd.xyz)), v = vec3(dot(rd, uCamRight.xyz), dot(rd, uCamUp.xyz), dot(rd, uCamFwd.xyz));
    vec2 q = v.xy / v.z - centre.xy / centre.z;
    float turn = fract(atan(q.x, q.y) / TAU + 1.0);
    float closed = step(0.999, uRing.x), earned = max((1.0 - smoothstep(uRing.x - 0.02, uRing.x + 0.004, turn)) * smoothstep(0.0, 0.012, turn), closed);

    float space = hit ? 0.0 : 1.0;
    if (inAir > 0.0 && b < 0.0) {
        float t0 = -b - sqrt(inAir), t1 = hit ? -b - sqrt(inGround) : -b + sqrt(inAir), ds = (t1 - t0) / float(STEPS);
        float rayleigh = 0.0597 * (1.0 + nu * nu), g = 0.80;
        float mie = 0.0796 * (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
        vec2 passed = vec2(0.0);
        vec3 air = vec3(0.0), glow = vec3(0.0);
        for (int i = 0; i < STEPS; i++) {
            vec3 p = ro + rd * (t0 + (float(i) + jit) * ds);
            vec2 here = exp(-max(length(p) - 1.0, 0.0) / HEIGHT) * ds;
            vec3 rest = dim(passed + here * 0.5 + airTo(p, S));
            float dusk = smoothstep(-0.22, 0.25, dot(normalize(p), S));
            air += rest * (RAYLEIGH * here.x * rayleigh + MIE * here.y * mie) + RAYLEIGH * here.x * dim(passed) * vec3(0.0040, 0.0054, 0.0070) * dusk;
            glow += RAYLEIGH * here.x * dim(passed) * vec3(0.0022, 0.0026, 0.0026); // the air shines a little by itself, all night
            passed += here;
        }
        col = col * dim(passed) + (air * mix(1.0, 0.04 + 0.96 * earned, uEarth.x) + glow) * uSun.w * uEarth.w;
        space *= 1.0 - smoothstep(0.0, 0.03, inAir);
    }
    // The line of light, and the sun at its head. Both are brighter than white, the glow around them comes by itself.
    if (uEarth.x > 0.0 && b < 0.0) {
        float out1 = sqrt(miss) - 1.0035, ahead = (fract(turn - uRing.x + 0.5) - 0.5) * TAU;
        float tail = mix(0.42 + 0.58 * exp(-fract(uRing.x - turn) * 5.0), 1.0, closed);
        col += uEarth.x * vec3(1.0, 0.70, 0.38) * exp(-sq(out1 / 0.0026)) * earned * tail * 4.6;
        col += uEarth.x * vec3(1.0, 0.86, 0.66) * 0.0011 / (ahead * ahead + out1 * out1 + 0.00012) * (1.0 - closed) * smoothstep(0.004, 0.02, uRing.x);
    }
    fragColor = vec4(min(max(col, 0.0), vec3(60.0)), space);
}
`,k=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include common.glsl

// One-off pass: tileable noise. r = fbm, g = ridged fbm, b = fine grain fbm, a = white noise.
layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

float h(vec2 p, float per, float s) { p = mod(p, per); return hash12(p + s * 17.31 + 0.5); }
float vn(vec2 p, float per, float s) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(h(i, per, s), h(i + vec2(1, 0), per, s), f.x), mix(h(i + vec2(0, 1), per, s), h(i + vec2(1, 1), per, s), f.x), f.y);
}

void main() {
    float a = 0.0, r = 0.0, g = 0.0, amp = 0.5, per = 4.0, tot = 0.0;
    for (int i = 0; i < 7; i++) {
        float n = vn(vUv * per, per, float(i));
        a += amp * n;
        r += amp * (1.0 - abs(2.0 * vn(vUv * per + 0.5, per, float(i) + 11.0) - 1.0));
        tot += amp;
        amp *= 0.55;
        per *= 2.0;
    }
    amp = 0.5; per = 32.0; float gt = 0.0;
    for (int i = 0; i < 4; i++) { g += amp * vn(vUv * per, per, float(i) + 31.0); gt += amp; amp *= 0.6; per *= 2.0; }
    fragColor = vec4(a / tot, r / tot, g / gt, hash12(gl_FragCoord.xy + 0.37));
}
`,A=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

// Atlas's own, in the place of the client's taa.fsh. Collects pictures over time until every edge is smooth. It knows where each point
// was in the picture before: the ground turns with the Earth, the air stays with its edge, the stars only follow the camera. That is
// why coasts stay sharp while somebody spins the globe.

uniform sampler2D InScene;
uniform sampler2D InHistory;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

#define uWasPos uPart    // xyz where the camera was, w tan of half its angle
#define uWasLens uTunnel // xy how its lens was shifted

// Brightness is squeezed while averaging, or a single bright star would win against everything around it.
vec3 squeeze(vec3 c) { return c / (1.0 + luma(c)); }
vec3 release(vec3 c) { return c / max(1.0 - luma(c), 1e-3); }

vec2 before(vec3 d) {
    float z = dot(d, uPrev2.xyz);
    if (z <= 0.0) return vec2(-1.0);
    return vec2((dot(d, uPrev0.xyz) / z - uWasLens.x) / (uCamRight.w * uWasPos.w), (dot(d, uPrev1.xyz) / z - uWasLens.y) / uWasPos.w) * 0.5 + 0.5;
}

// Catmull-Rom in five steps (Jimenez). A plain linear read would blur the picture a little more every time it is moved.
vec3 remember(vec2 uv) {
    vec2 size = vec2(textureSize(InHistory, 0)), p = uv * size, c = floor(p - 0.5) + 0.5, f = p - c;
    vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f);
    vec2 w12 = w1 + w2, t0 = (c - 1.0) / size, t3 = (c + 2.0) / size, t12 = (c + w2 / w12) / size;
    vec4 sum = vec4(0.0);
    sum += vec4(squeeze(texture(InHistory, vec2(t12.x, t0.y)).rgb), 1.0) * (w12.x * w0.y);
    sum += vec4(squeeze(texture(InHistory, vec2(t0.x, t12.y)).rgb), 1.0) * (w0.x * w12.y);
    sum += vec4(squeeze(texture(InHistory, t12).rgb), 1.0) * (w12.x * w12.y);
    sum += vec4(squeeze(texture(InHistory, vec2(t3.x, t12.y)).rgb), 1.0) * (w3.x * w12.y);
    sum += vec4(squeeze(texture(InHistory, vec2(t12.x, t3.y)).rgb), 1.0) * (w12.x * w3.y);
    return max(sum.rgb / sum.w, 0.0);
}

void main() {
    ivec2 at = ivec2(gl_FragCoord.xy), last = textureSize(InScene, 0) - 1;
    vec4 now = texelFetch(InScene, at, 0);
    vec3 c = squeeze(now.rgb), sum = vec3(0.0), squares = vec3(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec3 s = squeeze(texelFetch(InScene, clamp(at + ivec2(x, y), ivec2(0), last), 0).rgb);
        sum += s;
        squares += s * s;
    }
    vec3 mean = sum / 9.0, spread = sqrt(max(squares / 9.0 - mean * mean, 0.0)) * 1.5;

    vec2 ndc = vUv * 2.0 - 1.0;
    float tanF = uCamPos.w;
    vec3 rd = normalize(uCamFwd.xyz + (ndc.x * uCamRight.w * tanF + uCamUp.w) * uCamRight.xyz + (ndc.y * tanF + uCamFwd.w) * uCamUp.xyz);
    vec3 ro = uCamPos.xyz;
    float b = dot(ro, rd), miss = dot(ro, ro) - b * b;
    vec2 was;
    if (miss < 1.0 && b < 0.0) was = before(ro + rd * (-b - sqrt(1.0 - miss)) - uWasPos.xyz);
    else {
        // The air: the point where the view passes closest to the Earth keeps its place relative to the camera.
        vec3 p = ro - rd * b;
        vec3 still = dot(p, uCamRight.xyz) * uPrev0.xyz + dot(p, uCamUp.xyz) * uPrev1.xyz + dot(p, uCamFwd.xyz) * uPrev2.xyz;
        was = mix(before(still - uWasPos.xyz), before(rd), now.a);
    }

    float w = uPrev0.w;
    if (any(lessThan(was, vec2(0.0))) || any(greaterThan(was, vec2(1.0)))) w = 0.0;
    vec3 h = w > 0.0 ? remember(was) : c;
    // What cannot be here any more is pulled back to the colours around this point.
    vec3 off = h - mean, much = abs(off) / max(spread, 1e-5);
    h = mean + off / max(max(much.x, max(much.y, much.z)), 1.0);
    fragColor = vec4(release(mix(c, h, w)), now.a);
}
`,se=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include common.glsl

// Anamorphic lens streak: wide horizontal blur of the brightest parts only.
uniform sampler2D InTex;
layout(std140) uniform Pass { vec4 uPass; }; // xy texel size, z step scale, w threshold

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

void main() {
    vec3 acc = vec3(0.0);
    float tot = 0.0;
    for (int i = -12; i <= 12; i++) {
        float w = exp(-abs(float(i)) * 0.16);
        vec3 c = texture(InTex, vUv + vec2(float(i) * uPass.x * uPass.z, 0.0)).rgb;
        float l = luma(c);
        acc += c * smoothstep(uPass.w, uPass.w * 2.5 + 0.01, l) * w;
        tot += w;
    }
    fragColor = vec4(acc / tot, 1.0);
}
`,ce=`#version 330
#extension GL_ARB_separate_shader_objects : require

// 9-tap tent upsample, blended additively onto the next larger level.
uniform sampler2D InTex;
layout(std140) uniform Pass { vec4 uPass; }; // xy texel size of the source, z radius, w weight

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

void main() {
    vec2 o = uPass.xy * uPass.z;
    vec3 c = texture(InTex, vUv).rgb * 4.0;
    c += (texture(InTex, vUv + vec2(o.x, 0)).rgb + texture(InTex, vUv - vec2(o.x, 0)).rgb + texture(InTex, vUv + vec2(0, o.y)).rgb + texture(InTex, vUv - vec2(0, o.y)).rgb) * 2.0;
    c += texture(InTex, vUv + o).rgb + texture(InTex, vUv - o).rgb + texture(InTex, vUv + vec2(o.x, -o.y)).rgb + texture(InTex, vUv + vec2(-o.x, o.y)).rgb;
    fragColor = vec4(c / 16.0 * uPass.w, 1.0);
}
`,le=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,j=`Block`;function M(e,t,n=0){if(n>8)throw Error(`Shader includes are nested too deeply`);return e.replace(/^[ \t]*\/\/#include\s+(\S+)[ \t]*\r?$/gm,(e,r)=>{let i=t[r];if(i===void 0)throw Error(`Unknown shader include: ${r}`);return M(i,t,n+1)})}function N(e,t,n={}){let r=M(e,n);r=r.replace(/^#version.*$/gm,``).replace(/^#extension.*$/gm,``);let i=t===`vertex`?`out`:`in`;return r=r.replace(RegExp(`layout\\s*\\(\\s*location\\s*=\\s*\\d+\\s*\\)\\s*((?:flat\\s+)?${i}\\b)`,`g`),`$1`),r=r.replace(/\bgl_VertexIndex\b/g,`gl_VertexID`),r=r.replace(/\buniform\s+(Frame|Pass|Blend)\b/g,`uniform $1${j}`),le+r.trim()+`
`}var P=class extends Error{},F={Frame:0,Pass:1,Blend:2},I=class{gl;parallel;vao;buffers=new Map;constructor(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`});if(!t)throw new P(`WebGL2 is not available`);if(!t.getExtension(`EXT_color_buffer_float`)&&!t.getExtension(`EXT_color_buffer_half_float`))throw new P(`No float render targets`);this.gl=t,this.parallel=t.getExtension(`KHR_parallel_shader_compile`),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao),t.disable(t.DEPTH_TEST),t.disable(t.DITHER)}start(e,t,n,r,i,a){let o=this.gl,s=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n},c=s(o.VERTEX_SHADER,t),l=s(o.FRAGMENT_SHADER,n),u=o.createProgram();return o.attachShader(u,c),o.attachShader(u,l),o.linkProgram(u),{name:e,program:u,vs:c,fs:l,blend:r,samplers:a,blocks:i}}ready(e){return!this.parallel||this.gl.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR)===!0}finish(e){let t=this.gl;if(!t.getProgramParameter(e.program,t.LINK_STATUS)){let n=[t.getProgramInfoLog(e.program),t.getShaderInfoLog(e.vs),t.getShaderInfoLog(e.fs)].filter(Boolean).join(`
`);throw new P(`Shader "${e.name}" did not link: ${t.isContextLost()?`context lost`:n}`)}t.deleteShader(e.vs),t.deleteShader(e.fs);for(let n of e.blocks){let r=t.getUniformBlockIndex(e.program,n+j);r!==t.INVALID_INDEX&&t.uniformBlockBinding(e.program,r,F[n])}return{program:e.program,blend:e.blend,samplers:e.samplers.map(n=>t.getUniformLocation(e.program,n))}}target(e,t,n,r=!1){let i=this.gl,a=i.createTexture();i.bindTexture(i.TEXTURE_2D,a),i.texStorage2D(i.TEXTURE_2D,1,n===`rgba16f`?i.RGBA16F:i.RGBA8,e,t),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR);let o=r?i.REPEAT:i.CLAMP_TO_EDGE;i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,o),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,o);let s=i.createFramebuffer();if(i.bindFramebuffer(i.FRAMEBUFFER,s),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE&&!i.isContextLost())throw new P(`Render target ${n} is not supported`);return{tex:a,fbo:s,width:e,height:t}}picture(e,t){let n=this.gl,r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),t?n.texImage2D(n.TEXTURE_2D,0,n.SRGB8_ALPHA8,n.RGBA,n.UNSIGNED_BYTE,e):n.texImage2D(n.TEXTURE_2D,0,n.R8,n.RED,n.UNSIGNED_BYTE,e),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let i=navigator.userAgent.includes(`Linux`)?null:n.getExtension(`EXT_texture_filter_anisotropic`);return i&&n.texParameterf(n.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),r}free(e){e&&(this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex))}uniforms(e,t){let n=this.gl,r=this.buffers.get(e);r||(r=n.createBuffer(),this.buffers.set(e,r),n.bindBuffer(n.UNIFORM_BUFFER,r),n.bufferData(n.UNIFORM_BUFFER,t.byteLength,n.DYNAMIC_DRAW),n.bindBufferBase(n.UNIFORM_BUFFER,F[e],r)),n.bindBuffer(n.UNIFORM_BUFFER,r),n.bufferSubData(n.UNIFORM_BUFFER,0,t)}draw(e,t,n,...r){let i=this.gl;i.bindFramebuffer(i.FRAMEBUFFER,t?t.fbo:null),i.viewport(0,0,t?t.width:i.drawingBufferWidth,t?t.height:i.drawingBufferHeight),i.useProgram(e.program);for(let t=0;t<r.length;t++)i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r[t].tex),i.uniform1i(e.samplers[t]??null,t);e.blend===`none`?i.disable(i.BLEND):(i.enable(i.BLEND),i.blendFunc(i.ONE,e.blend===`add`?i.ONE:i.ONE_MINUS_SRC_ALPHA)),i.drawArrays(i.TRIANGLES,0,n)}},L={day:{url:`/aether/_astro/day.DTkW8kvy.webp`,colour:!0},lights:{url:`/aether/_astro/lights.DmLhhFvr.webp`,colour:!1},clouds:{url:`/aether/_astro/clouds.BSVyBCKi.webp`,colour:!1}},R={clouds:{url:`/aether/_astro/clouds-fine.BJfbfggO.webp`,colour:!1},relief:{url:`/aether/_astro/relief.CUzaMi1o.webp`,colour:!1}};async function z(e,t){let n=e.gl.getParameter(e.gl.MAX_TEXTURE_SIZE),r={};return await Promise.all(Object.keys(t).map(async i=>{let{url:a,colour:o}=t[i],s=await(await fetch(a)).blob(),c=await createImageBitmap(s,{colorSpaceConversion:`none`});c.width>n&&(c=await createImageBitmap(s,{colorSpaceConversion:`none`,resizeWidth:n,resizeHeight:n/2,resizeQuality:`high`})),r[i]={tex:e.picture(c,o)},c.close()})),r}var B=e=>z(e,L),V=e=>z(e,R),H={"common.glsl":`const float PI = 3.14159265359;
const float TAU = 6.28318530718;

float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 hash33(vec3 p3) { p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
vec4 hash41(float p) { vec4 p4 = fract(vec4(p) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p4 += dot(p4, p4.wzxy + 33.33); return fract((p4.xxyz + p4.yzzw) * p4.zywx); }

// Powers of negative numbers are undefined in GLSL, some drivers return NaN.
float sq(float x) { return x * x; }
float sat(float x) { return clamp(x, 0.0, 1.0); }
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// Interleaved gradient noise (Jimenez), animated: cheap blue-ish dithering that the temporal pass resolves.
float ign(vec2 px, float frame) {
    px += 5.588238 * mod(frame, 64.0);
    return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715))));
}

// Black body style ramp, t in 0..1 from ember red to blue-white.
vec3 heat(float t) {
    t = clamp(t, 0.0, 1.35);
    vec3 a = vec3(0.55, 0.055, 0.008);
    vec3 b = vec3(1.00, 0.27, 0.040);
    vec3 c = vec3(1.00, 0.53, 0.18);
    vec3 d = vec3(1.00, 0.84, 0.62);
    vec3 e = vec3(0.78, 0.88, 1.10);
    vec3 r = mix(a, b, smoothstep(0.0, 0.32, t));
    r = mix(r, c, smoothstep(0.28, 0.62, t));
    r = mix(r, d, smoothstep(0.58, 0.95, t));
    return mix(r, e, smoothstep(0.98, 1.35, t));
}
`,"frame.glsl":`// Shared per-frame block. Everything is a vec4 so std140 layout is trivial on the Java side (see FrameParams.java).
layout(std140) uniform Frame {
    vec4 uRes;      // xy output size in px, zw = 1 / size
    vec4 uTime;     // x seconds, y delta, z frame index, w beat phase 0..1
    vec4 uCamPos;   // xyz position (hole at origin, unit = Schwarzschild radius), w = tan(fovY / 2)
    vec4 uCamRight; // xyz, w = aspect
    vec4 uCamUp;    // xyz, w = lens shift x
    vec4 uCamFwd;   // xyz, w = lens shift y
    vec4 uHole;     // x mass 0..1, y disk brightness, z ignition front radius, w ring boost
    vec4 uDisk;     // x inner radius, y outer radius, z thickness, w doppler strength
    vec4 uSky;      // x stars, y nebula, z nebula hue, w star twinkle
    vec4 uRing;     // x progress 0..1, y radius (fraction of height), z brightness, w head glow
    vec4 uRing2;    // xy centre in ndc, z line width, w rotation (turns)
    vec4 uFx;       // x shock radius, y shock strength, z flash, w radial warp
    vec4 uFx2;      // x chromatic aberration, y vignette, z grain, w letterbox 0..1
    vec4 uAudio;    // x bass, y mid, z treble, w level
    vec4 uGrade;    // x saturation, y contrast, z exposure, w menu dim 0..1
    vec4 uSpark;    // x spark brightness, y spark size, z streak, w collapse 0..1
    vec4 uPart;     // x mode, y brightness, z speed, w size
    vec4 uTunnel;   // x amount, y travel distance, z palette, w progress
    vec4 uPrev0;    // previous camera right (xyz), w history weight
    vec4 uPrev1;    // previous camera up
    vec4 uPrev2;    // previous camera forward
    vec4 uMisc;     // x menu side shade, y pulse, z scene seed, w words of a loading screen are visible
    vec4 uTint;     // rgb accent, w scanline
};
`,"sky.glsl":`// Procedural sky, evaluated in the direction the bent light ray finally escapes to.
vec3 starLayer(vec3 d, float scale, float density, float sizeBase, float footprint) {
    vec3 ad = abs(d);
    float m = max(ad.x, max(ad.y, ad.z));
    vec2 uv; float face;
    if (m == ad.x) { uv = d.yz / ad.x; face = d.x > 0.0 ? 1.0 : 2.0; }
    else if (m == ad.y) { uv = d.zx / ad.y; face = d.y > 0.0 ? 3.0 : 4.0; }
    else { uv = d.xy / ad.z; face = d.z > 0.0 ? 5.0 : 6.0; }
    vec2 g = uv * scale;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    vec3 h = hash33(vec3(id, face * 7.0 + scale));
    if (h.z > density) return vec3(0.0);
    vec3 k = hash33(vec3(id.yx + 3.7, face + scale * 0.5));
    vec2 off = (h.xy - 0.5) * 0.7;
    float dist = length(f - off) / scale;
    float mag = pow(k.x, 14.0) * 7.0 + pow(k.x, 3.0) * 0.22 + 0.02;
    float size = sizeBase * (0.7 + 0.9 * k.x);
    float rad = max(size, footprint * 0.75);
    float energy = (size * size) / (rad * rad);
    float core = exp(-(dist * dist) / (rad * rad));
    float halo = 0.012 * mag * exp(-dist / (rad * 3.2));
    halo *= 1.0 - smoothstep(0.08, 0.15, length(f - off)); // Atlas: dark before the cell of the star ends, or the glow becomes a square
    float tw = 1.0 + uSky.w * 0.45 * sin(uTime.x * (1.5 + 5.0 * k.y) + k.z * 40.0) * step(0.5, k.x);
    vec3 tint = mix(vec3(1.0, 0.72, 0.48), vec3(0.62, 0.78, 1.15), smoothstep(0.15, 0.85, k.z));
    tint = mix(vec3(1.0), tint, 0.65);
    return tint * mag * (core * energy + halo) * tw;
}

vec2 octa(vec3 d) {
    d /= (abs(d.x) + abs(d.y) + abs(d.z));
    vec2 p = d.y >= 0.0 ? d.xz : (1.0 - abs(d.zx)) * vec2(d.x >= 0.0 ? 1.0 : -1.0, d.z >= 0.0 ? 1.0 : -1.0);
    return p * 0.5 + 0.5;
}

vec3 nebula(vec3 d) {
    // Milky-way like band, tilted against the disk, broken up by dust.
    vec3 n = normalize(vec3(0.28, 0.86, -0.42));
    float lat = dot(d, n);
    vec2 u1 = d.xz * 0.21 + d.y * vec2(0.13, -0.09);
    vec2 u2 = d.yx * 0.47 + d.z * vec2(-0.22, 0.31);
    float a = textureLod(InNoise, u1 + 0.03 * uMisc.z, 0.0).r;
    float b = textureLod(InNoise, u2 + a * 0.12, 0.0).r;
    float c = textureLod(InNoise, u2 * 2.7 + b * 0.2, 0.0).g;
    float band = exp(-sq((lat + (a - 0.5) * 0.42) / 0.23));
    float dust = smoothstep(0.42, 0.72, b) * band;
    float cloud = smoothstep(0.38, 0.86, a * 0.6 + b * 0.55) * (0.22 + band);
    vec3 cool = mix(vec3(0.020, 0.052, 0.115), vec3(0.075, 0.040, 0.120), sat(uSky.z + (c - 0.5)));
    vec3 warm = vec3(0.34, 0.17, 0.085);
    vec3 col = cool * cloud * 1.15 + warm * band * smoothstep(0.35, 0.8, c) * 0.42;
    col *= 1.0 - 0.72 * dust;
    col += vec3(0.0028, 0.0040, 0.0075);
    return col;
}

vec3 sky(vec3 d, float footprint) {
    // Skewed basis, so the seams of the star grid never line up with the symmetry axis of the lens.
    vec3 g = mat3(0.8138, 0.3420, 0.4698, -0.4410, 0.8830, 0.1610, -0.3785, -0.3214, 0.8680) * d;
    vec3 n = normalize(vec3(0.28, 0.86, -0.42));
    float band = exp(-sq(dot(d, n) / 0.32));
    vec3 c = starLayer(g, 34.0, 0.16, 0.00105, footprint);
    c += starLayer(g, 88.0, 0.12 + 0.22 * band, 0.00070, footprint) * 0.65;
    c += starLayer(g, 210.0, 0.10 + 0.46 * band, 0.00045, footprint) * 0.42;
    return c * uSky.x + nebula(d) * uSky.y;
}
`},U=e=>Math.max(4,Math.round(Math.log2(e/17))),ue=class{g;pipes={};pending=[];total=0;maps=null;fine=null;refining=!1;shown=0;patient=!0;noise=null;scene=null;history=[];down=[];up=[];streak=[];pictures=[null,null];glass=[];width=0;height=0;flip=0;frame=0;historyValid=!1;prev=new Float32Array(15);pass4=new Float32Array(4);blend16=new Float32Array(16);constructor(e,t){this.g=new I(e);let n=(e,t,n,r,i)=>{this.pending.push({name:e,job:this.g.start(e,N(D,`vertex`,H),N(t,`fragment`,H),n,r,i)}),this.total++};n(`earth`,O,`none`,[`Frame`],[`InNoise`,`InDay`,`InLights`,`InClouds`,`InRelief`]),n(`noise`,k,`none`,[],[]),n(`settle`,A,`none`,[`Frame`],[`InScene`,`InHistory`]),n(`copy`,ae,`none`,[],[`InTex`]),n(`down`,oe,`none`,[`Pass`],[`InTex`]),n(`up`,ce,`add`,[`Pass`],[`InTex`]),n(`streak`,se,`none`,[`Pass`],[`InTex`]),n(`composite`,E,`none`,[`Frame`],[`InScene`,`InBloom`,`InStreak`,`InNoise`]),n(`blend`,T,`premultiplied`,[`Blend`],[`InTex`]),B(this.g).then(e=>this.maps=e,t)}poll(){return this.pending=this.pending.filter(e=>!this.g.ready(e.job)||(this.pipes[e.name]=this.g.finish(e.job),!1)),(this.total-this.pending.length+ +!!this.maps)/(this.total+1)}get ready(){return!this.pending.length&&!!this.maps}refine(e){this.refining||(this.refining=!0,V(this.g).then(t=>{this.fine=t,this.g.gl.deleteTexture(this.maps.clouds.tex),this.maps.clouds=t.clouds,e()},()=>void 0))}resize(e,t){let n=this.g;if(this.noise||(this.noise=n.target(1024,1024,`rgba8`,!0),n.draw(this.pipes.noise,this.noise,3)),e===this.width&&t===this.height)return;this.freeTargets(),this.width=e,this.height=t,this.scene=n.target(e,t,`rgba16f`),this.history=[n.target(e,t,`rgba16f`),n.target(e,t,`rgba16f`)];let r=e>>1,i=t>>1;for(let e=0;e<U(t);e++)this.down.push(n.target(Math.max(r,2),Math.max(i,2),`rgba16f`)),this.up.push(n.target(Math.max(r,2),Math.max(i,2),`rgba16f`)),r>>=1,i>>=1;let a=this.down[1];this.streak=[n.target(a.width,a.height,`rgba16f`),n.target(a.width,a.height,`rgba16f`)],this.historyValid=!1}frameUniforms(e,t,n){e.set(w.RES,t,n,1/t,1/n),this.g.uniforms(`Frame`,e.v)}pass(e,t,n,r){this.pass4.set([e,t,n,r]),this.g.uniforms(`Pass`,this.pass4)}render(e,t,n,r){let i=this.g,a=i.gl,o=t?t.width:a.drawingBufferWidth,s=t?t.height:a.drawingBufferHeight;this.resize(Math.max(16,Math.round(o*n)),Math.max(16,Math.round(s*n))),e.put(w.TIME,2,this.frame%4096);let c=this.prev,l=[...[w.CAM_RIGHT,w.CAM_UP,w.CAM_FWD,w.CAM_POS].flatMap(t=>[e.get(t,0),e.get(t,1),e.get(t,2)]),e.get(w.CAM_POS,3),e.get(w.CAM_UP,3),e.get(w.CAM_FWD,3)];this.historyValid||c.set(l),this.fine&&(this.shown=this.patient?Math.min(1,this.shown+.02):1),e.set(w.PREV0,c[0],c[1],c[2],this.historyValid?r:0),e.set(w.PREV1,c[3],c[4],c[5],0),e.set(w.PREV2,c[6],c[7],c[8],0),e.set(w.WAS_POS,c[9],c[10],c[11],c[12]),e.set(w.WAS_LENS,c[13],c[14],this.shown,e.get(w.WAS_LENS,3)),c.set(l),this.frameUniforms(e,this.width,this.height);let u=this.maps,d=this.fine;i.draw(this.pipes.earth,this.scene,3,this.noise,u.day,u.lights,u.clouds,d?.relief??u.clouds);let f=this.history[this.flip],p=this.history[1-this.flip];i.draw(this.pipes.settle,f,3,this.scene,p),this.flip=1-this.flip,this.historyValid=!0;let m=f;this.down.forEach((e,t)=>{this.pass(1/m.width,1/m.height,+(t===0),0),i.draw(this.pipes.down,e,3,m),m=e});let h=this.down.length-1;i.draw(this.pipes.copy,this.up[h],3,this.down[h]);for(let e=h-1;e>=0;e--){i.draw(this.pipes.copy,this.up[e],3,this.down[e]);let t=this.up[e+1];this.pass(1/t.width,1/t.height,1,.86),i.draw(this.pipes.up,this.up[e],3,t)}let g=this.down[1];this.pass(1/g.width,1/g.height,2,3),i.draw(this.pipes.streak,this.streak[0],3,g),this.pass(1/g.width,1/g.height,7,0),i.draw(this.pipes.streak,this.streak[1],3,this.streak[0]),this.frameUniforms(e,o,s),i.draw(this.pipes.composite,t,3,f,this.up[0],this.streak[1],this.noise),this.frame++}cut(){this.historyValid=!1}picture(e){let t=this.g.gl,n=t.drawingBufferWidth,r=t.drawingBufferHeight,i=this.pictures[e];return i&&i.width===n&&i.height===r||(this.g.free(i),i=this.pictures[e]=this.g.target(n,r,`rgba8`)),i}lay(e,t){let n=this.g.gl,r=t.rimColor??[1,.77,.54];this.blend16.set([t.alpha??1,t.iris??0,t.iris===void 0?0:t.inside===!1?2:1,t.soft??.1,t.centre?.[0]??0,t.centre?.[1]??0,n.drawingBufferWidth/n.drawingBufferHeight,t.rim??0,r[0],r[1],r[2],t.zoom??1,t.darken??0,0,0,t.time??0]),this.g.uniforms(`Blend`,this.blend16),this.g.draw(this.pipes.blend,null,3,e)}blur(e){let t=this.g,n=e.width>>1,r=e.height>>1;(this.glass[0]?.width!==n||this.glass[0]?.height!==r)&&(this.glass.forEach(e=>t.free(e)),this.glass=[0,1,2,3,4,3,2,1].map(e=>t.target(Math.max(4,n>>e),Math.max(4,r>>e),`rgba8`)));let i=e;for(let e of this.glass)this.pass(1/i.width,1/i.height,0,0),t.draw(this.pipes.down,e,3,i),i=e;return i}freeTargets(){[this.scene,...this.history,...this.down,...this.up,...this.streak].forEach(e=>this.g.free(e)),this.scene=null,this.history=[],this.down=[],this.up=[],this.streak=[],this.width=0}sync(){let e=this.g.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}},W=Math.PI/180,G=42,K=.44,de=200,q=.4,et=2,tt=1.5,J={full:6,finer:4.5},Y=8294400,nt=1e3,X={moving:144,used:60,idle:30,behind:20},rt=2e4,it=4,at=[3,9,30,90,300],Z=3.4,Q={night:17,day:9},ot=24e4,e=class e{canvas;root;onState;static clock=()=>Date.now();static fine=!1;state=`boot`;renderer=null;f=new ie;raf=0;preparing;last=0;drawn=0;time=32;booted=0;shown=0;home=r();sun=n(e.clock());view;pose;dim;side;blur;flight=0;warp=0;yaw=0;pitch=0;hand={lon:0,lat:0};turned={lon:0,lat:0};spin={lon:0,lat:0};pointer={x:0,y:0,at:-1/0};grab=null;arrival=-1;progress=null;ring=0;dark=0;gathered=0;leaving=-1;way=null;cost=1e-6;brake=1;liveSince=0;measured=0;slowFrames=0;samples=[];halfRate=!1;lastInput=0;focused=!0;moving=!0;paused=!1;held=!1;settled=0;aspect=1.6;exact=null;ends=[];constructor(e,t,n,r){this.canvas=e,this.root=t,this.onState=r,this.view=n,this.pose=this.place,this.dim=n.dim,this.side=n.side,this.blur=n.blur}start(e){this.moving=e,this.resize();try{this.renderer=new ue(this.canvas,e=>this.still(e instanceof Error?e.message:String(e)))}catch(e){this.still(e instanceof Error?e.message:String(e));return}this.booted=performance.now(),this.lastInput=this.booted;let t=(e,t,n)=>{addEventListener(e,t,n),this.ends.push(()=>removeEventListener(e,t))};t(`resize`,this.resize,{passive:!0}),addEventListener(`density`,this.resize),this.ends.push(()=>removeEventListener(`density`,this.resize)),this.measure(),t(`pointermove`,this.move,{passive:!0}),t(`pointerdown`,this.press),t(`pointerup`,this.release,{passive:!0}),t(`pointercancel`,this.release,{passive:!0}),t(`keydown`,this.touch,{passive:!0}),t(`focus`,()=>this.focus(!0)),t(`blur`,()=>this.focus(!1)),document.addEventListener(`visibilitychange`,this.refresh),this.ends.push(()=>document.removeEventListener(`visibilitychange`,this.refresh)),this.canvas.addEventListener(`webglcontextlost`,this.lost),this.ends.push(()=>this.canvas.removeEventListener(`webglcontextlost`,this.lost));let n=setInterval(this.refresh,ot);this.ends.push(()=>clearInterval(n)),this.wake()}measure(){let e=new ResizeObserver(([e])=>{let t=e?.devicePixelContentBoxSize?.[0];t&&(this.exact={width:t.inlineSize,height:t.blockSize},this.resize())});try{e.observe(this.canvas,{box:`device-pixel-content-box`})}catch{return}this.ends.push(()=>e.disconnect())}stop(){this.ends.splice(0).forEach(e=>e()),this.drop(),cancelAnimationFrame(this.raf),this.raf=0,clearInterval(this.preparing),this.preparing=void 0,this.state=`still`,this.renderer?.g.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),this.renderer=null}lost=e=>{e.preventDefault(),this.still(`context lost`)};go(e){e.place!==this.view.place&&(this.flight=2.6,this.warp=this.moving?.5:0,this.pose=m(this.pose,this.turned.lon,this.turned.lat),this.letGo()),this.view=e,this.placeRing(),this.refresh()}drop(){this.grab=null,this.root.classList.remove(`is-turning`)}letGo(){this.drop(),this.hand={lon:0,lat:0},this.turned={lon:0,lat:0},this.spin={lon:0,lat:0}}load(e){e!==null&&this.progress===null&&(this.ring=0,this.gathered=0,this.leaving=-1),this.progress=e,this.refresh()}leave(){this.leaving<0&&(this.leaving=0),this.wake()}setMotion(e){this.moving=e,e||(this.warp=0,this.arrival=-1,this.letGo()),this.refresh()}pause(e){this.paused&&!e&&this.hope(),e&&(this.drop(),this.hand={...this.turned},this.spin={lon:0,lat:0}),this.paused=e,this.refresh()}hold(e){this.held=e,this.wake()}get place(){return function(e,t,n){let r=ne[e];if(e===`dawn`){let e={lat:r.lat,lon:$(n.lon+r.lon)},{east:t,north:i}=x(e),a=y(n);return{...r,...e,roll:Math.atan2(S(a,i),S(a,t))/h+r.roll}}return{...r,lat:t.lat-Math.sign(t.lat||1)*r.lat,lon:$(t.lon+r.lon)}}(this.view.place,this.home,this.sun)}get shade(){let e=c(s(t(this.sun,this.place),0,45));return this.view.dim+(1-this.view.dim)*.38*e*Math.min(1,this.view.dim*2)}get frozen(){return!this.moving||this.paused&&this.progress===null}touch=()=>{this.lastInput=performance.now()};focus(e){this.focused=e,e&&(this.touch(),this.hope())}move=e=>{if(this.touch(),e.pointerType===`touch`||(this.pointer={x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2,at:this.lastInput},this.grab&&!(e.buttons&1)&&this.release(e),!this.grab)||!this.grab.pulls.length&&Math.hypot(e.clientX-this.grab.x,e.clientY-this.grab.y)<it)return;let t=te(this.pose,this.canvas.clientHeight||innerHeight),n=-(e.clientX-this.grab.x)*t/Math.max(Math.cos((this.pose.lat+this.hand.lat)*Math.PI/180),.3),r=(e.clientY-this.grab.y)*t;this.hand.lon+=n,this.hand.lat=i(this.hand.lat+r,-75-this.pose.lat,75-this.pose.lat),this.grab={x:e.clientX,y:e.clientY,pulls:[...this.grab.pulls.slice(-60),{lon:n,lat:r,at:e.timeStamp}]}};press=e=>{e.pointerType===`touch`||e.button!==0||this.frozen||this.state!==`live`||e.target.matches?.(`[data-orbit]`)&&(e.preventDefault(),this.grab={x:e.clientX,y:e.clientY,pulls:[]},this.spin={lon:0,lat:0},this.root.classList.add(`is-turning`))};release=e=>{this.grab&&(this.spin=function(e,t){let n=e.filter(e=>t-e.at<d),r=e=>n.reduce((t,n)=>t+n[e],0)*1e3/d;return{lon:r(`lon`),lat:r(`lat`)}}(this.grab.pulls,e.timeStamp)),this.drop()};resize=()=>{let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight;this.aspect=e/t;let n=re(),r={width:e*n,height:t*n},i=this.exact,{width:a,height:o}=i&&Math.abs(i.width-r.width)<3&&Math.abs(i.height-r.height)<3?i:r,s=Math.min(1,Math.sqrt(Y/(a*o))),c=Math.max(2,Math.round(a*s)),l=Math.max(2,Math.round(o*s)),u=c!==this.canvas.width||l!==this.canvas.height;u&&(this.canvas.width=c,this.canvas.height=l),this.placeRing(),this.refresh(),u&&this.state===`live`&&this.paint()};placeRing(){let e=this.place,t=v(e,this.aspect),n=this.canvas.clientHeight||innerHeight,r=this.canvas.clientWidth||innerWidth;this.root.style.setProperty(`--earth-x`,`${(t.x*r).toFixed(1)}px`),this.root.style.setProperty(`--earth-y`,`${(t.y*n).toFixed(1)}px`),this.root.style.setProperty(`--earth-r`,`${(_(e)*.5*n).toFixed(1)}px`)}wake=()=>{this.state===`still`||this.raf||(document.hidden?this.prepare():(this.last=0,this.raf=requestAnimationFrame(this.tick)))};prepare(){this.state!==`boot`||this.preparing||this.renderer?.ready||(this.preparing=setInterval(()=>{if(document.hidden&&this.state===`boot`&&!this.renderer?.ready)try{this.renderer?.poll()}catch(e){this.still(e instanceof Error?e.message:String(e))}else clearInterval(this.preparing),this.preparing=void 0,this.wake()},40))}refresh=()=>{this.settled=0,this.wake()};get lively(){let e=Math.abs(this.spin.lon)+Math.abs(this.spin.lat)>.3;return this.progress!==null||this.flight>0||this.arrival>=0||!!this.grab||e||performance.now()-this.pointer.at<1500}tick=e=>{if(this.raf=0,document.hidden||this.state===`still`)return;if(this.raf=requestAnimationFrame(this.tick),this.state===`boot`){this.boot(e);return}let t=this.halfRate?X.idle:this.lively?X.moving:this.focused?e-this.lastInput>rt?X.idle:X.used:X.behind;if(e-this.drawn<750/t)return;let n=this.last?Math.min((e-this.last)/1e3,.1):1/60;if(this.last&&t>=X.used&&this.govern(e-this.last),!this.renderer)return;this.last=this.drawn=e,this.renderer.poll();let r=at[this.measured];if(r!==void 0&&e-this.liveSince>r*1e3&&(this.measured++,this.brake===1&&this.scale<this.finest-.04&&this.adopt(Math.min(this.probe(),this.cost))),this.step(n),this.frozen&&this.progress===null&&this.dark<.01){if(this.settled>40){cancelAnimationFrame(this.raf),this.raf=0;return}this.settled++}this.paint()};boot(e){let t=this.renderer,n;try{n=t.poll()}catch(e){this.still(e instanceof Error?e.message:String(e));return}let r=this.last?Math.min((e-this.last)/1e3,.05):1/60;this.last=e;let i=(e-this.booted)/1e3,a=t.ready?1:Math.min(.96,Math.max(n*.85,1-Math.exp(-i*1.4)));this.shown=Math.max(this.shown,u(this.shown,a,t.ready?16:5,r)),this.root.style.setProperty(`--boot`,this.shown.toFixed(4)),!t.ready||this.shown<.985&&this.moving||(this.held?(cancelAnimationFrame(this.raf),this.raf=0):(this.adopt(this.probe()),this.liveSince=e,this.state=`live`,this.last=0,!this.frozen&&this.view.blur<.1&&(this.arrival=0),this.onState(`live`)))}get scale(){let t=this.canvas.width*this.canvas.height,n=this.cost*t,r=e.fine?tt:n>J.full?Math.sqrt(J.full/n):Math.max(1,Math.sqrt(J.finer/n));return Math.round(i(r*this.brake,q,this.finest)*20)/20}get finest(){return Math.min(et,Math.sqrt(Y/(this.canvas.width*this.canvas.height)))}adopt(e){this.cost=e,this.halfRate=this.scale<=q}hope(){this.brake=1,this.slowFrames=0,this.samples=[],this.adopt(this.cost),this.measured=0,this.liveSince=performance.now()}probe(){let e=this.renderer,t=e.g.gl,n=e.g.target(960,540,`rgba8`),r=new Uint8Array(4),i=i=>{let a=performance.now();for(let t=0;t<i;t++)e.render(this.f,n,1,0);return t.bindFramebuffer(t.FRAMEBUFFER,n.fbo),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,r),(performance.now()-a)/i};this.earth(this.pose),i(1);let a=Math.min(i(2),i(2),i(2));return e.g.free(n),e.cut(),Math.max(a/518400,1e-8)}govern(t){if(e.fine||(this.samples.push(t),this.samples.length<45))return;let n=[...this.samples].sort((e,t)=>e-t)[22];this.samples=[],n<=24?this.slowFrames=0:++this.slowFrames<2||(this.slowFrames=0,this.scale>q?this.brake*=.78:n>90?this.still(`too slow`):this.halfRate=!0)}still(e){this.state!==`still`&&(this.stop(),this.onState(`still`,e))}step(t){this.sun=n(e.clock());let r=this.view,s=this.place,c=this.progress!==null;if(c&&(this.gathered+=t,this.ring=function(e,t,n,r){let i=n?1:Math.min(.985,t),o=n?5.5:1.8,s=e+(i-e)*(1-Math.exp(-o*r));return n?s>.9985&&(s=1):s=Math.max(s,e+(.985-e)*.012*r),a(Math.max(e,s))}(this.ring,this.progress,this.progress>=1,t)),this.leaving>=0&&(this.leaving+=t),!c&&this.dark<.01&&(this.leaving=-1),this.dark||(this.way=null),this.dark=c?Math.min(1,this.dark+t/2):Math.max(0,this.dark-t/1.6),this.frozen){this.arrival=-1,this.dark=+!!c,this.pose=s,this.dim=this.shade,this.side=r.side,this.blur=r.blur,this.warp=this.flight=0,this.moving||(this.yaw=this.pitch=0);return}this.time+=t,this.flight=Math.max(0,this.flight-t);let l=this.flight>0?o(5,2,i(this.flight/1.2,0,1)):5;this.pose=p(this.pose,s,1-Math.exp(-l*t)),this.dim=u(this.dim,this.shade,5,t),this.side=u(this.side,r.side,5,t),this.blur=u(this.blur,r.blur,4.5,t),this.warp=u(this.warp,0,3.4,t),this.yaw=u(this.yaw,this.pointer.x*2.2,3.5,t),this.pitch=u(this.pitch,this.pointer.y*1.4,3.5,t),this.grab||(this.hand.lon+=this.spin.lon*t,this.hand.lat=i(this.hand.lat+this.spin.lat*t,-75-s.lat,75-s.lat),this.spin.lon=u(this.spin.lon,0,2.1,t),this.spin.lat=u(this.spin.lat,0,2.6,t)),this.turned.lon=u(this.turned.lon,this.hand.lon,26,t),this.turned.lat=u(this.turned.lat,this.hand.lat,26,t),this.arrival>=0&&(this.arrival+=t,this.arrival>Z&&(this.arrival=-1))}earth(e){let n=this.moving?this.time:0,r={lon:5*Math.sin(n*.045),lat:1.2*Math.sin(n*.031)},a=this.f,l=m(e,this.yaw+this.turned.lon+r.lon,this.pitch+this.turned.lat+r.lat,1-.06*this.warp);a.reset(),a.camera(l,this.aspect);let u=t(this.sun,l),d=(1-c(s(90+u-Math.asin(1/l.dist)*180/Math.PI,1,6)))*i(1-2*this.dim,0,1);return a.sun(this.sun,o(Q.night,Q.day,c(s(u,-35,55))),d),a.put(w.TIME,0,this.time),a.set(w.EARTH,0,-this.time*12e-6,1,1),a.put(w.FX,3,.2*this.warp),a.put(w.FX2,0,a.get(w.FX2,0)+1.2*this.warp),a.put(w.GRADE,3,this.dim),a.put(w.MISC,0,this.side),l}arrive(e){let t=this.f,n=this.arrival,r=1-l(n/Z),i=v(e,this.aspect);t.camera(m(e,-9*r,0,1+.05*r),this.aspect),t.put(w.SUN,3,t.get(w.SUN,3)*c(s(n,.1,2.4))),t.set(w.RING,1,_(e)*1.004,1.5*Math.exp(-n*2.4),0),t.set(w.RING2,i.x*2-1,1-i.y*2,.0022,0);for(let e of[0,1])t.put(w.SKY,e,t.get(w.SKY,e)*c(s(n,.2*e,1.6+.8*e)));t.put(w.EARTH,2,c(s(n,.1,1.4)))}eclipse(e){let t=this.f,n=this.dark,r=l(n),i=function(e,t,n,r){let i=ee(2*Math.max(.15,1-de/r-K),G),a=Math.max(i,4.75-.5*c(t)-.1*s(n,0,14)),o=Math.asin(1/a)-(4.5-6*c(s(t,.985,1)))*W,l={lat:-e.lat,lon:e.lon+180},{east:u,north:d}=x(l),p=2*Math.PI*t,m=b(C(y(l),Math.cos(o),C(d,Math.cos(p),u,Math.sin(p)),Math.sin(o)));return f(m.lat,m.lon,a,0,G,0,(1-2*K)*Math.tan(G*W/2))}(this.sun,this.ring,this.gathered,this.canvas.clientHeight||innerHeight),a=$(i.lon-e.lon);this.way=this.way===null?a:a+360*Math.round((this.way-a)/360);let u={...p(e,i,r),lon:e.lon+this.way*r},d=v(u,this.aspect);t.camera(u,this.aspect),t.put(w.SUN,3,o(t.get(w.SUN,3),Q.night*(.55+.5*this.ring),r)),t.put(w.WAS_LENS,3,o(t.get(w.WAS_LENS,3),1,r)),t.put(w.EARTH,0,c(s(n,.6,1))),t.put(w.EARTH,2,o(1,.75,r)),t.set(w.RING,this.ring,0,0,0),t.set(w.RING2,d.x*2-1,1-d.y*2,0,0),t.put(w.GRADE,3,o(this.dim,0,r)),t.put(w.MISC,0,o(this.side,0,r)),t.put(w.MISC,3,.8*r),this.leaving>=0&&t.put(w.GRADE,3,c(s(this.leaving,.15,.95)))}paint(){let e=this.renderer,t=this.scale;this.canvas.height>=nt&&t>=.9&&e.refine(this.refresh),e.patient=!this.frozen;let n=this.earth(this.pose);this.dark>0?this.eclipse(n):this.arrival>=0&&this.arrive(n);let r=this.blur*(1-c(this.dark));if(r<.02){e.render(this.f,null,t,.9);return}let i=e.picture(1);e.render(this.f,i,t,.9),e.lay(i,{}),e.lay(e.blur(i),{alpha:Math.min(1,r)})}};export{e as Stage};