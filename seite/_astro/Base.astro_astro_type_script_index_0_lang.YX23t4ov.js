var l=(e,t,n)=>e<t?t:e>n?n:e,L=e=>l(e,0,1),R=(e,t,n)=>e+(t-e)*n,B=(e,t,n)=>L((e-t)/(n-t)),i=e=>(e=L(e))*e*(3-2*e),a=e=>(e=L(e))*e*e*(e*(e*6-15)+10),o=e=>1-(1-L(e))**5,s=e=>(e=L(e))*e*e,c=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),e=(e,t,n,r,i,a,o)=>({dist:e,azimuth:t,elevation:n,roll:r,fov:i,shiftX:a,shiftY:o});function u(e,t,n){return{dist:Math.exp(R(Math.log(e.dist),Math.log(t.dist),n)),azimuth:R(e.azimuth,t.azimuth,n),elevation:R(e.elevation,t.elevation,n),roll:R(e.roll,t.roll,n),fov:R(e.fov,t.fov,n),shiftX:R(e.shiftX,t.shiftX,n),shiftY:R(e.shiftY,t.shiftY,n)}}function d(e,t,n,r,i){return{...e,dist:e.dist*i,azimuth:e.azimuth+t,elevation:l(e.elevation+n,-88,88),roll:e.roll+r}}var f=e=>Math.tan(e*Math.PI/360);function p(e){let t=Math.asin(Math.min(.99,2.598/e.dist*Math.sqrt(1-1/Math.max(e.dist,1.01))));return Math.tan(t)/f(e.fov)}function m(e,t){return{x:.5+.5*e.shiftX/(f(e.fov)*t),y:.5-.5*e.shiftY/f(e.fov)}}var h={menu:e(16.5,252.1,9.07,-.3,46,.3,-.02),title:e(29,259,2.6,0,47,0,.115),worlds:e(12.5,205,5,.13,60,0,.16),servers:e(21,300,58,.45,50,0,0),options:e(20,318,-9,.32,48,-.42,.05),mods:e(25,232,21,-.24,48,.36,.08),elsewhere:e(30,268,11,-.1,46,0,.12),far:e(120,246,13,-.34,44,.49,.24),deep:e(120,246,13,-.34,44,0,.8),end:e(28,259,2.8,0,47,0,.21)};function g(e,t){if(t>=1)return e;let n=l((1-t)/.45,0,1),r=Math.max(1,p(e)/t*1.95);return{...e,dist:e.dist*R(1,r,n),shiftX:R(e.shiftX,e.shiftX*.12,n),shiftY:R(e.shiftY,.2+e.shiftY*.3,n)}}var _={RES:0,TIME:1,CAM_POS:2,CAM_RIGHT:3,CAM_UP:4,CAM_FWD:5,HOLE:6,DISK:7,SKY:8,RING:9,RING2:10,FX:11,FX2:12,AUDIO:13,GRADE:14,SPARK:15,PART:16,TUNNEL:17,PREV0:18,PREV1:19,PREV2:20,MISC:21,TINT:22},v=class{v=new Float32Array(92);constructor(){this.reset()}reset(){return this.v.fill(0),this.set(_.HOLE,1,1,100,0),this.set(_.DISK,2.6,13,.1,.75),this.set(_.SKY,1,1,.35,.4),this.set(_.RING,0,.3,0,0),this.set(_.RING2,0,0,.0016,0),this.set(_.FX,-1,0,0,0),this.set(_.FX2,1,.55,.35,0),this.set(_.GRADE,1.08,1.03,.8,0),this.set(_.SPARK,0,.004,1,0),this.set(_.MISC,0,0,1,0),this.set(_.TINT,1,0,0,0),this}set(e,t,n,r,i){let a=e*4;this.v[a]=t,this.v[a+1]=n,this.v[a+2]=r,this.v[a+3]=i}put(e,t,n){this.v[e*4+t]=n}get(e,t){return this.v[e*4+t]}camera(e,t){let n=Math.PI/180,r=e.azimuth*n,i=e.elevation*n,a=e.dist*Math.cos(i)*Math.cos(r),o=e.dist*Math.sin(i),s=e.dist*Math.cos(i)*Math.sin(r),c=-a/e.dist,l=-o/e.dist,u=-s/e.dist,d=Math.sqrt(u*u+c*c),f=-u/d,p=c/d,m=0*u-p*l,h=p*c-f*u,g=f*l-0*c,v=Math.cos(e.roll),y=Math.sin(e.roll);this.set(_.CAM_POS,a,o,s,Math.tan(e.fov*n/2)),this.set(_.CAM_RIGHT,f*v+m*y,0*v+h*y,p*v+g*y,t),this.set(_.CAM_UP,m*v-f*y,h*v-0*y,g*v-p*y,-e.shiftX),this.set(_.CAM_FWD,c,l,u,-e.shiftY)}},y=1.6,ee=e(30,270,3.5,0,48,0,0),te=e(17.5,270,4.2,0,48,0,0),ne=e(7.2,178,3.2,-.42,72,0,0),b=h.title,x=e(27,263,3,0,47,0,.115);function S(e,t,n,r,a,o=1){e.reset();let c=function(e,t){let n=i(t)*.85+.15*B(e,0,14),r=.0035*s(t);return d(u(ee,te,n),10*(1-i(B(e,0,12)))+r*40*Math.sin(e*31.7),r*40*Math.sin(e*27.1+1),.05*Math.sin(e*.23)+r*Math.sin(e*41),1)}(n,r);e.camera(c,t),e.put(_.TIME,0,n);let l=i(B(r,.1,.92));e.set(_.HOLE,Math.max(l,.001),0,0,0);let f=i(B(n,1.2,6.5));e.set(_.SKY,.75*f,.55*i(B(n,2.5,9)),.3,.6);let m=n<.98?0:(n-1)%2,h=n<.98?0:Math.exp(-m*5.5)+.6*(m>.27?Math.exp(-(m-.27)*6.5):0),g=i(B(n,.35,1.6))*(1-i(B(r,.12,.4)));e.set(_.SPARK,g*(.35+1.5*h),.0035+.003*h,.7+.8*h,0);let v=i(B(n,1.8,3.4));e.set(_.RING,r,p(c)*1.012,v*(.75+.35*h+.5*r),1+.6*h),e.set(_.RING2,0,0,.0014+8e-4*r,0);let y=i(B(n,2.6,8.5));e.set(_.PART,0,y*(.45+1.5*r*r),a,y<=0?0:95),e.set(_.FX2,1+.8*r,.75,.55,o),e.set(_.GRADE,1.06,1.03,.95,0),e.set(_.MISC,0,0,1.7,0)}var re=e=>.55+1.9*e*e;function ie(e,t,n,r,a,o=1){S(e,t,n+r*.4,1,a,o);let c=s(B(r,.05,.46)),l=Math.exp(-r*9);e.set(_.RING,1,e.get(_.RING,1)*(1-.96*c),(1.6+5.5*l)*(1-i(B(r,.36,.52))),0),e.put(_.PART,1,e.get(_.PART,1)*(1-B(r,.25,.48))),e.set(_.FX,-1,0,.1*l,c);let u=r<.84?0:Math.exp(-(r-.84)*5);e.set(_.SPARK,.8*u,.003+.0025*u,.5,r<.8?i(B(r,.1,.52)):0),r>=.55&&(e.put(_.RING,2,0),e.put(_.PART,3,0),e.put(_.SKY,0,0),e.put(_.SKY,1,0),e.put(_.HOLE,0,.001))}function ae(e,t,n,r,s=1,c=1){e.reset();let l=Math.exp(-n*1.5)*1.4+(n>4?.3*Math.exp(-(n-4)*3):0),f=d(function(e,t){if(e>=8)return u(u(b,x,a(B(e,3,11))),t,a(B(e,7.85,11.6)));let n=u(ne,b,.72*o(e/4.4)+.28*a(e/4.2));return e>3?u(n,x,a(B(e,3,11))):n}(n,r),l*.55*Math.sin(n*47),l*.4*Math.sin(n*53+2),l*.012*Math.sin(n*61),1);e.camera(f,t),e.put(_.TIME,0,20+n);let p=n<6?2+17*(1-Math.exp(-n*.85)):100;e.set(_.HOLE,1,1+.8*Math.exp(-n*.8),p,0),e.set(_.DISK,2.6,13,.1,.75),e.set(_.SKY,i(B(n,.1,2.5)),i(B(n,.6,4)),.35,.4);let m=(2.6*Math.exp(-n*4.2)+.3*Math.exp(-n*.9))*c,h=n<4?0:Math.exp(-(n-4)*4.5),g=n<3.98?.05+n*1.35:.05+(n-4)*1.7,v=n<3.98?1.5*Math.exp(-n*1.5):.55*Math.exp(-(n-4)*2.4);e.set(_.FX,g,v,m+.16*h*c,0),e.set(_.FX2,1+3*Math.exp(-n*1.2)+1.2*h,.62,.4,s*(1-a(B(n,8.3,11.4)))),e.set(_.GRADE,1.08,1.03,R(.92,.8,B(n,0,5))+.25*h,0),n<7?e.set(_.PART,1,1.5*(1-i(B(n,4.5,7))),n,70):e.set(_.PART,2,i(B(n,7,10)),n+13,.5),e.set(_.MISC,i(B(n,8.4,11.5)),0,1,0)}var oe=[[1.4,3.9],[4,6.4],[6.5,8.5],[8.6,12.4]],se=9.3,ce=10,le=1.8,ue=8,de=class{ctx=null;master=null;buffers=new Map;voices=new Map;async load(e){this.ctx??=new AudioContext,await this.ctx.resume(),await Promise.all([`build`,`vacuum`,`ignition`].map(t=>this.fetch(t,e(t)))),this.fetch(`menu`,e(`menu`)).catch(()=>void 0)}async fetch(e,t){if(this.buffers.has(e))return;let n=await fetch(t);if(!n.ok)throw Error(`${e}: ${n.status}`);this.buffers.set(e,await this.ctx.decodeAudioData(await n.arrayBuffer()))}begin(){let e=this.ctx;for(let e of[...this.voices.keys()])this.cancel(e);return this.master?.disconnect(),this.master=e.createGain(),this.master.gain.value=.85,this.master.connect(e.destination),e.currentTime+.12}now(){return this.ctx?.currentTime??0}play(e,t,n=0){let r=this.buffers.get(e);if(!r||!this.ctx||!this.master)return;this.cancel(e);let i=this.ctx.createBufferSource(),a=this.ctx.createGain();i.buffer=r,a.gain.setValueAtTime(+!n,t),n&&a.gain.linearRampToValueAtTime(1,t+n),i.connect(a).connect(this.master),i.start(t);let o={node:i,gain:a};this.voices.set(e,o),i.onended=()=>{this.voices.get(e)===o&&(this.voices.delete(e),this.voices.size||dispatchEvent(new CustomEvent(`film:quiet`)))}}stop(e,t,n){let r=this.voices.get(e);if(!r)return;let i=this.now(),a=Math.max(t,i),o=a>i?1:r.gain.gain.value;r.gain.gain.cancelScheduledValues(i),r.gain.gain.setValueAtTime(o,i),r.gain.gain.setValueAtTime(o,a),r.gain.gain.linearRampToValueAtTime(0,a+n),r.node.stop(a+n+.02)}cancel(e){let t=this.voices.get(e);t&&(this.voices.delete(e),t.node.onended=null,t.node.stop(),t.gain.disconnect())}end(e){for(let t of[...this.voices.keys()])this.stop(t,0,e)}get running(){return this.voices.size>0}},et=class{root;sound=new de;audible=!1;origin=0;wall=0;t=0;shown=0;readyShown=0;particleTime=20;close=ce;skipped=-1;ignition=-1;hard=!1;words=[];title=null;greeting=null;menuScheduled=!1;quiet=!1;constructor(e){this.root=e}async load(e){if(this.audible=!1,e)try{let e=this.root.dataset.audio??`/audio/`;await Promise.race([this.sound.load(t=>`${e}${t}.mp3`),new Promise((e,t)=>setTimeout(()=>t(Error(`too slow`)),ue*1e3))]),this.audible=!0}catch{}}begin(){this.shown=0,this.particleTime=20,this.close=ce,this.skipped=-1,this.ignition=-1,this.hard=!0,this.menuScheduled=!1,this.t=0,this.wall=performance.now()/1e3,this.quiet=!1,this.audible&&(this.origin=this.sound.begin(),this.sound.play(`build`,this.origin),this.schedule()),this.words=[...document.querySelectorAll(`[data-film-line]`)],this.title=document.querySelector(`[data-film-title]`),this.greeting=document.querySelector(`[data-film-greeting]`);for(let e of[...this.words,this.title,this.greeting])e?.classList.remove(`is-on`,`is-off`)}schedule(){let e=this.origin+this.close;this.sound.stop(`build`,e,.012),this.sound.play(`vacuum`,e),this.sound.play(`ignition`,e+y)}clock(){let e=performance.now()/1e3,t=e-this.wall;if(!this.audible)return t;let n=this.sound.now()-this.origin;return t-n<1.5||(this.audible=!1,this.wall=e-n),n}skip(){if(this.skipped>=0)return;let e=this.clock();if(e<this.close){let t=Math.max(le,Math.ceil((e+.45)*2)/2);if(t>=this.close)return;this.close=t,this.audible&&this.schedule();return}let t=e-this.close-y;t<0||(this.skipped=t,this.audible&&this.sound.stop(`ignition`,this.sound.now(),1.4))}step(e){let t=Math.max(0,this.clock());if(this.t=t,t<this.close){let n=Math.min(se,this.close-.5);if(t<n){let n=.9*(1-Math.exp(-1.9*(t/9)**1.35))*.96;this.shown=function(e,t,n,r){let i=e+(Math.min(.985,t)-e)*(1-Math.exp(-1.8*r));return i=Math.max(i,e+(.985-e)*.012*r),L(Math.max(e,i))}(this.shown,n,!1,e),this.readyShown=this.shown}else this.shown=Math.max(this.shown,R(this.readyShown,1,i((t-n)/Math.max(.05,this.close-n-.03))));this.particleTime+=e*re(this.shown)}else{this.shown=1;let n=t-this.close-y;n>=0&&(this.skipped>=0?this.ignition+=e*(1+7*Math.min(1,(n-this.skipped)/.5)):this.ignition=n)}return this.audible&&!this.menuScheduled&&this.ignition>9&&(this.menuScheduled=!0,this.sound.play(`menu`,this.sound.now()+Math.max(0,this.skipped>=0?0:12-this.ignition-2.6),2.6)),this.caption(),this.ignition>=12?(this.end(),!1):!0}caption(){let e=(e,t,n)=>{e?.classList.toggle(`is-on`,t),e?.classList.toggle(`is-off`,n)},t=this.t<this.close-.1;oe.forEach(([n,r],i)=>e(this.words[i],t&&this.t>=n&&this.t<r,!t||this.t>=r)),e(this.title,this.ignition>=4&&this.ignition<8,this.ignition>=8),e(this.greeting,this.ignition>=5.75&&this.ignition<7.7,this.ignition>=7.7)}compose(e,t){let n=+(t>1.2);this.t<this.close?S(e,t,this.t,this.shown,this.particleTime,n):this.t<this.close+1.6?ie(e,t,this.close,this.t-this.close,this.particleTime,n):ae(e,t,Math.max(0,this.ignition),g(h.menu,t),n,.55)}cut(){let e=this.hard;return this.hard=!1,e}end(){for(let e of[...this.words,this.title,this.greeting])e?.classList.remove(`is-on`),e?.classList.add(`is-off`)}get playing(){return this.sound.running&&!this.quiet}silence(){this.quiet=!0,this.sound.end(1.2)}},tt=`#version 330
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
`,nt=`#version 330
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

// Turns light around the grey axis towards the colour the player has chosen and keeps how bright it is.
vec3 tinted(vec3 c, float amount) {
    if (amount <= 0.0 || (uTint.y == 0.0 && uTint.x == 1.0)) return c;
    float s = sin(uTint.y * TAU), k = cos(uTint.y * TAU), l = luma(c);
    const vec3 grey = vec3(0.57735);
    vec3 t = max(c * k + cross(grey, c) * s + grey * dot(grey, c) * (1.0 - k), 0.0);
    t *= min(l / max(luma(t), 1e-4), 2.0);
    return mix(c, mix(vec3(l), t, uTint.x), amount);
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
    float ca = (max(uFx2.x - 1.0, 0.0) * 0.30 + 0.09 + sw * 0.6) * 0.0075 * dot(cc, cc) * 4.0;
    vec3 col;
    col.r = grab(uv - cc * ca).r;
    col.g = grab(uv).g;
    col.b = grab(uv + cc * ca).b;
    col += texture(InStreak, uv).rgb * vec3(0.42, 0.62, 1.0) * 0.30;
    // The brightest gas keeps its structure instead of ending in plain white.
    float bright = luma(col), over = max(bright - 1.1, 0.0);
    col *= (min(bright, 1.1) + over / (1.0 + 0.42 * over)) / max(bright, 1e-4);

    // Tunnels have the colours of the place they lead to.
    col = tinted(col, 1.0 - sat(uTunnel.x)) + tinted(ring(q), 1.0);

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
`,rt=`#version 330
#extension GL_ARB_separate_shader_objects : require

uniform sampler2D InTex;
layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

void main() { fragColor = texture(InTex, vUv); }
`,it=`#version 330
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
`,C=`#version 330
#extension GL_ARB_separate_shader_objects : require

layout(location = 0) out vec2 vUv;

void main() {
    vec2 uv = vec2((gl_VertexIndex << 1) & 2, gl_VertexIndex & 2);
    vUv = uv;
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,at=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include common.glsl

// One-off pass: tileable noise. r = fbm, g = ridged fbm, b and a = the same without the fine octaves, for places where
// those would be smaller than a pixel.
layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

float h(vec2 p, float per, float s) { p = mod(p, per); return hash12(p + s * 17.31 + 0.5); }
float vn(vec2 p, float per, float s) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(h(i, per, s), h(i + vec2(1, 0), per, s), f.x), mix(h(i + vec2(0, 1), per, s), h(i + vec2(1, 1), per, s), f.x), f.y);
}

void main() {
    float a = 0.0, r = 0.0, amp = 0.5, per = 4.0, tot = 0.0;
    vec2 rough = vec2(0.0);
    for (int i = 0; i < 7; i++) {
        float n = vn(vUv * per, per, float(i));
        a += amp * n;
        r += amp * (1.0 - abs(2.0 * vn(vUv * per + 0.5, per, float(i) + 11.0) - 1.0));
        tot += amp;
        // What the missing octaves add on average keeps the brightness the same.
        if (i == 2) rough = vec2(a, r) / tot;
        amp *= 0.55;
        per *= 2.0;
    }
    fragColor = vec4(a / tot, r / tot, rough);
}
`,ot=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl

layout(location = 0) in vec2 vP;
layout(location = 1) in vec4 vCol;
layout(location = 2) in float vSoft;
layout(location = 0) out vec4 fragColor;

void main() {
    float d = dot(vP, vP);
    if (d > 1.0) discard;
    float dotShape = exp(-d * 4.5) * (1.0 - d);
    float disc = (1.0 - smoothstep(0.72, 1.0, sqrt(d))) * (0.45 + 0.55 * d) * 0.5;
    fragColor = vec4(vCol.rgb * vCol.a * mix(dotShape, disc, vSoft) * 3.0, 0.0);
}
`,st=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

// Stateless GPU particles: every property is a pure function of the particle index and the timeline.
layout(location = 0) out vec2 vP;
layout(location = 1) out vec4 vCol;
layout(location = 2) out float vSoft;

struct Pt { vec3 pos; float glow; float size; float temp; };

Pt infall(vec4 h, vec4 k, float time) {
    float life = mix(2.6, 7.5, h.x);
    float tau = fract(time / life + h.y);
    float r = 0.9 + 15.5 * pow(max(1.0 - tau, 0.0), 0.56) * mix(0.55, 1.0, k.x);
    float phi = h.z * TAU + 2.1 * (pow(max(1.0 - tau, 0.0) + 0.035, -0.46) - 1.0);
    float flat_ = smoothstep(1.0, 13.0, r);
    float y = (h.w - 0.5) * r * mix(0.05, 0.95, flat_ * flat_);
    Pt o;
    o.pos = vec3(cos(phi) * r, y, sin(phi) * r);
    float near = sat(1.0 - r / 15.0);
    o.glow = smoothstep(0.0, 0.12, tau) * smoothstep(1.6, 3.1, r) * (0.10 + 1.7 * near * near) * mix(0.25, 1.6, pow(k.y, 4.0));
    o.size = mix(0.0035, 0.0105, k.z * k.z);
    o.temp = 0.12 + 0.95 * near * near + 0.15 * k.w;
    return o;
}

Pt burst(vec4 h, vec4 k, float time) {
    float ct = h.x * 2.0 - 1.0;
    float st = sqrt(max(1.0 - ct * ct, 0.0));
    vec3 d = vec3(cos(h.y * TAU) * st, ct * mix(0.18, 1.0, step(0.72, k.w)), sin(h.y * TAU) * st);
    d = normalize(d);
    float sp = mix(3.0, 26.0, pow(h.z, 2.0));
    float t = max(time - h.w * 0.10, 0.0);
    float dist = 1.6 + sp * (1.0 - exp(-t * 1.15)) + t * 0.35;
    float sw = (0.9 + 1.4 * k.x) * (1.0 - exp(-t * 0.8)) * 5.0 / (dist + 1.0);
    vec3 p = d * dist;
    p.xz = rot2(sw) * p.xz;
    Pt o;
    o.pos = p;
    float a = exp(-t * mix(0.55, 1.5, k.y)) * smoothstep(0.0, 0.06, t);
    o.glow = a * mix(0.3, 2.6, pow(k.z, 3.0));
    o.size = mix(0.006, 0.020, k.z);
    o.temp = 1.15 * exp(-t * 0.55) + 0.10;
    return o;
}

Pt embers(vec4 h, vec4 k, float time) {
    // Dust drifting between camera and hole; near grains blur into bokeh.
    vec3 c = uCamPos.xyz + uCamFwd.xyz * mix(0.8, 13.0, pow(h.x, 1.35));
    float spread = mix(1.0, 11.0, h.x);
    vec3 off = (vec3(h.y, h.z, h.w) - 0.5) * vec3(2.6, 1.6, 0.8) * spread;
    vec3 drift = vec3(sin(time * 0.11 + k.x * 40.0), cos(time * 0.09 + k.y * 40.0), sin(time * 0.07 + k.z * 40.0)) * 0.45;
    float tau = fract(time * mix(0.015, 0.04, k.w) + k.x);
    Pt o;
    o.pos = c + uCamRight.xyz * (off.x + drift.x + (tau - 0.5) * 1.8) + uCamUp.xyz * (off.y + drift.y + (tau - 0.5) * 0.7) + uCamFwd.xyz * off.z;
    o.glow = sin(tau * PI) * mix(0.12, 0.9, k.y * k.y) * (0.75 + 0.25 * sin(time * (1.0 + 3.0 * k.z) + k.w * 30.0));
    o.size = mix(0.004, 0.012, k.z);
    o.temp = 0.38 + 0.35 * k.x;
    return o;
}

vec3 project(vec3 p) {
    vec3 d = p - uCamPos.xyz;
    float z = dot(d, uCamFwd.xyz);
    float tanF = uCamPos.w;
    float zz = max(z, 1e-3);
    vec2 n = vec2((dot(d, uCamRight.xyz) / zz - uCamUp.w) / (tanF * uCamRight.w), (dot(d, uCamUp.xyz) / zz - uCamFwd.w) / tanF);
    return vec3(n, z);
}

void main() {
    int id = gl_VertexIndex / 6;
    int c = gl_VertexIndex - id * 6;
    vec2 corner = vec2((c == 1 || c == 2 || c == 4) ? 1.0 : -1.0, (c == 2 || c == 4 || c == 5) ? 1.0 : -1.0);
    vec4 h = hash41(float(id) * 0.7319 + 1.7);
    vec4 k = hash41(float(id) * 1.1733 + 91.3);

    int mode = int(uPart.x + 0.5);
    float t = uPart.z;
    float dt = 0.026;
    Pt a, b;
    if (mode == 0) { a = infall(h, k, t); b = infall(h, k, t - dt); if (fract(t / mix(2.6, 7.5, h.x) + h.y) < fract((t - dt) / mix(2.6, 7.5, h.x) + h.y)) a.glow = 0.0; }
    else if (mode == 1) { a = burst(h, k, t); b = burst(h, k, t - dt); }
    else { a = embers(h, k, t); b = a; }

    vec3 s0 = project(a.pos), s1 = project(b.pos);
    if (mode == 1) a.glow *= smoothstep(1.2, 4.0, s0.z);
    if (s0.z < 0.12 || s1.z < 0.12 || a.glow < 0.0005) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); vP = vec2(0.0); vCol = vec4(0.0); vSoft = 0.0; return; }

    vec2 asp = vec2(uCamRight.w, 1.0);
    vec2 p0 = s0.xy * asp, p1 = s1.xy * asp;
    float rad = a.size / (s0.z * uCamPos.w);
    float soft = 0.0;
    float coc = 0.0;
    if (mode == 2) { coc = abs(1.0 / s0.z - 1.0 / 9.0) * 0.016; soft = sat(coc / (rad + 1e-5) * 0.12); }
    float px = 1.15 * uRes.w * 2.0;
    float r = max(rad, px) + coc;
    float energy = (max(rad, px * 0.6) * max(rad, px * 0.6)) / (r * r);

    vec2 dir = p0 - p1;
    float len = length(dir);
    vec2 ax = len > 1e-5 ? dir / len : vec2(1.0, 0.0);
    len = min(len, 0.22);
    vec2 ay = vec2(-ax.y, ax.x);
    vec2 q = p0 - ax * len * 0.5 + ax * corner.x * (r + len * 0.5) + ay * corner.y * r;
    energy *= r / (r + len * 0.35);

    // Hide what would be behind the shadow of the hole.
    float occ = 1.0;
    if (mode != 2) {
        vec3 cc = project(vec3(0.0));
        float sh = 2.6 * uHole.x / (cc.z * uCamPos.w);
        occ = (dot(a.pos - uCamPos.xyz, uCamFwd.xyz) > cc.z) ? smoothstep(sh * 0.96, sh * 1.06, length((s0.xy - cc.xy) * asp)) : 1.0;
    }
    gl_Position = vec4(q / asp, 0.0, 1.0);
    vP = corner;
    vSoft = soft;
    vec3 col = heat(a.temp);
    if (mode == 0) col = mix(vec3(0.50, 0.66, 1.0), col, smoothstep(0.10, 0.42, a.temp));
    vCol = vec4(col, a.glow * energy * occ * uPart.y);
}
`,ct=`#version 330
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
`,lt=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

uniform sampler2D InScene;
uniform sampler2D InHistory;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

vec3 tm(vec3 c) { return c / (1.0 + luma(c)); }
vec3 itm(vec3 c) { return c / max(1.0 - luma(c), 1e-3); }

void main() {
    ivec2 ip = ivec2(gl_FragCoord.xy);
    ivec2 mx = textureSize(InScene, 0) - 1;
    vec4 cur = texelFetch(InScene, ip, 0);
    vec3 c = tm(cur.rgb);
    vec3 lo = c, hi = c, m1 = vec3(0.0), m2 = vec3(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec3 s = tm(texelFetch(InScene, clamp(ip + ivec2(x, y), ivec2(0), mx), 0).rgb);
        m1 += s; m2 += s * s;
    }
    m1 /= 9.0; m2 /= 9.0;
    vec3 sd = sqrt(max(m2 - m1 * m1, 0.0));
    lo = m1 - sd * 1.6; hi = m1 + sd * 1.6;

    // Stars follow the camera rotation, the hole itself stays put on screen.
    vec2 ndc = vUv * 2.0 - 1.0;
    float tanF = uCamPos.w;
    vec3 rd = normalize(uCamFwd.xyz + (ndc.x * uCamRight.w * tanF + uCamUp.w) * uCamRight.xyz + (ndc.y * tanF + uCamFwd.w) * uCamUp.xyz);
    float z = dot(rd, uPrev2.xyz);
    vec2 pn = vec2((dot(rd, uPrev0.xyz) / z - uCamUp.w) / (uCamRight.w * tanF), (dot(rd, uPrev1.xyz) / z - uCamFwd.w) / tanF);
    vec2 huv = mix(vUv, pn * 0.5 + 0.5, cur.a);

    float w = uPrev0.w;
    if (z <= 0.0 || any(lessThan(huv, vec2(0.0))) || any(greaterThan(huv, vec2(1.0)))) w = 0.0;
    vec3 h = tm(max(texture(InHistory, huv).rgb, 0.0));
    h = clamp(h, lo, hi);
    fragColor = vec4(itm(mix(c, h, w)), cur.a);
}
`,ut=`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

uniform sampler2D InNoise;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

// Wormhole for every loading screen. uTunnel: y = distance travelled, z = palette, w = progress.
vec2 path(float z) {
    return vec2(sin(z * 0.105) * 1.15 + sin(z * 0.043 + 1.3) * 1.6, cos(z * 0.087 + 0.6) * 0.85 + sin(z * 0.037) * 1.1);
}

void palette(float id, out vec3 a, out vec3 b, out vec3 c) {
    if (id < 0.5) { a = vec3(0.045, 0.15, 0.42); b = vec3(0.16, 0.55, 1.05); c = vec3(1.0, 0.78, 0.50); }          // overworld
    else if (id < 1.5) { a = vec3(0.40, 0.030, 0.012); b = vec3(1.10, 0.26, 0.045); c = vec3(1.0, 0.80, 0.42); }    // nether
    else if (id < 2.5) { a = vec3(0.16, 0.035, 0.34); b = vec3(0.55, 0.22, 1.05); c = vec3(0.50, 1.0, 0.86); }      // end
    else if (id < 3.5) { a = vec3(0.020, 0.20, 0.24); b = vec3(0.10, 0.80, 0.72); c = vec3(0.86, 1.0, 0.95); }      // server
    else { a = vec3(0.26, 0.10, 0.030); b = vec3(1.0, 0.50, 0.17); c = vec3(1.0, 0.90, 0.76); }                     // resources
}

void main() {
    vec2 px = gl_FragCoord.xy;
    vec2 sub = (hash22(vec2(mod(uTime.z, 251.0), 5.0)) - 0.5) * 0.95;
    vec2 q = ((px + sub) * uRes.zw * 2.0 - 1.0) * vec2(uCamRight.w, 1.0);
    q -= vec2(uCamUp.w, uCamFwd.w) * 0.35;
    float trav = uTunnel.y;
    vec3 ca, cb, cc;
    palette(uTunnel.z, ca, cb, cc);

    vec2 o = path(trav);
    vec2 look = path(trav + 9.0) - o;
    float roll = 0.35 * sin(trav * 0.031) + 0.12 * sin(trav * 0.083);
    q = rot2(roll) * q;

    vec3 col = vec3(0.0);
    float T = 1.0;
    // Nested, torn shells of glowing gas. Each one is intersected analytically, so the detail stays crisp and shifts in parallax.
    const int SHELLS = 7;
    float lq = max(length(q), 1e-3);
    for (int i = 0; i < SHELLS; i++) {
        float fi = float(i);
        float Rs = 1.15 + fi * 0.62;
        float z = Rs / (lq * 0.62);
        vec2 p = q;
        for (int k = 0; k < 4; k++) {
            z = min(z, 70.0);
            p = q * z * 0.62 + look * z / 9.0 - (path(trav + z) - o);
            z *= mix(1.0, Rs / max(length(p), 0.05), 0.8);
        }
        if (z > 64.0) continue;
        float wz = trav + z;
        float a = atan(p.y, p.x) / TAU + wz * (0.012 + 0.004 * fi) + fi * 0.37;
        float lodz = clamp(z * 0.035, 0.0, 1.0);
        float n0 = textureLod(InNoise, vec2(a * 1.0 + 0.11 * fi, wz * 0.021 + fi * 0.27), 0.0).r;
        float n1 = textureLod(InNoise, vec2(a * 2.0 + n0 * 0.16, wz * 0.058 + n0 * 0.20 + fi * 0.41), 0.0).r;
        float n2 = textureLod(InNoise, vec2(a * 3.0 - n0 * 0.22 + 0.3, wz * 0.095 + n1 * 0.24), 0.0).g;
        float n3 = textureLod(InNoise, vec2(a * 8.0 + n1 * 0.3, wz * 0.33 + fi * 0.13), 0.0).r;
        float gas = n0 * 0.50 + n1 * 0.42 + (n3 - 0.5) * 0.26 * (1.0 - 0.6 * lodz);
        float cover = smoothstep(0.46 - 0.018 * fi, 0.74, gas);
        float veins = pow(smoothstep(0.66, 0.94, n2 + (n3 - 0.5) * 0.16), 1.7);
        float fade = exp(-z * 0.055) * smoothstep(0.25, 2.4, z);
        float gate = exp(-sq((fract(wz / 18.0) - 0.5 + (n0 - 0.5) * 0.012) * 210.0)) * step(fi, 0.5) * (0.25 + 1.5 * n3) * smoothstep(1.4, 5.0, z) * smoothstep(0.40, 0.66, lq);
        vec3 e = mix(ca * 0.55, cb, pow(cover, 1.5) * (0.35 + 0.9 * n3)) * cover * 1.15;
        e += cb * veins * (0.35 + cover) * 1.7;
        e += mix(cb, cc, 0.7) * veins * veins * cover * 3.4;
        e += mix(cc, vec3(1.0), 0.35) * gate * (3.2 + 7.0 * uAudio.x);
        col += T * e * fade;
        T *= 1.0 - sat(cover * 0.86 + veins * 0.25) * smoothstep(0.25, 2.4, z);
    }
    col += T * ca * 0.05;

    // Star streaks between the walls.
    vec2 e0 = q + look * 0.16;
    float r = length(e0);
    float an = atan(e0.y, e0.x) / TAU + 0.5;
    for (int l = 0; l < 3; l++) {
        float n = 90.0 + 70.0 * float(l);
        float id = floor(an * n);
        float h = hash11(id + float(l) * 91.7);
        float h2 = hash11(id * 1.7 + 13.1 + float(l));
        float d = fract(h - trav * (0.020 + 0.022 * h2));
        float pr = 0.05 + 2.4 * pow(1.0 - d, 3.0);
        float len = 0.035 + 0.40 * pow(1.0 - d, 2.0);
        float ang = (fract(an * n) - 0.5) / n * TAU * r;
        float w = 0.0008 + 0.0014 * (1.0 - d);
        float s = exp(-sq(ang / w)) * (1.0 - smoothstep(0.0, len, abs(r - pr))) * step(0.80, h2);
        col += mix(vec3(1.0), cc, 0.35) * s * (1.0 - d) * 1.5;
    }

    // The way out: brighter the closer the world is.
    float g = uTunnel.w;
    col += cc * (0.004 + 0.050 * g * g) / (r * r * 1.6 + 0.010 + 0.03 * g) * (0.35 + 0.65 * g) * 0.75;
    col *= uTunnel.x;
    fragColor = vec4(min(max(col, 0.0), vec3(60.0)), 0.0);
}
`,dt=`#version 330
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
`,en=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,w=`Block`;function T(e,t,n=0){if(n>8)throw Error(`Shader includes are nested too deeply`);return e.replace(/^[ \t]*\/\/#include\s+(\S+)[ \t]*\r?$/gm,(e,r)=>{let i=t[r];if(i===void 0)throw Error(`Unknown shader include: ${r}`);return T(i,t,n+1)})}function E(e,t,n={}){let r=T(e,n);r=r.replace(/^#version.*$/gm,``).replace(/^#extension.*$/gm,``);let i=t===`vertex`?`out`:`in`;return r=r.replace(RegExp(`layout\\s*\\(\\s*location\\s*=\\s*\\d+\\s*\\)\\s*((?:flat\\s+)?${i}\\b)`,`g`),`$1`),r=r.replace(/\bgl_VertexIndex\b/g,`gl_VertexID`),r=r.replace(/\buniform\s+(Frame|Pass|Blend)\b/g,`uniform $1${w}`),en+r.trim()+`
`}var D=class extends Error{},O={Frame:0,Pass:1,Blend:2},tn=class{gl;parallel;vao;buffers=new Map;constructor(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`});if(!t)throw new D(`WebGL2 is not available`);if(!t.getExtension(`EXT_color_buffer_float`)&&!t.getExtension(`EXT_color_buffer_half_float`))throw new D(`No float render targets`);this.gl=t,this.parallel=t.getExtension(`KHR_parallel_shader_compile`),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao),t.disable(t.DEPTH_TEST),t.disable(t.DITHER)}start(e,t,n,r,i,a){let o=this.gl,s=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n},c=s(o.VERTEX_SHADER,t),l=s(o.FRAGMENT_SHADER,n),u=o.createProgram();return o.attachShader(u,c),o.attachShader(u,l),o.linkProgram(u),{name:e,program:u,vs:c,fs:l,blend:r,samplers:a,blocks:i}}ready(e){return!this.parallel||this.gl.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR)===!0}finish(e){let t=this.gl;if(!t.getProgramParameter(e.program,t.LINK_STATUS)){let n=[t.getProgramInfoLog(e.program),t.getShaderInfoLog(e.vs),t.getShaderInfoLog(e.fs)].filter(Boolean).join(`
`);throw new D(`Shader "${e.name}" did not link: ${t.isContextLost()?`context lost`:n}`)}t.deleteShader(e.vs),t.deleteShader(e.fs);for(let n of e.blocks){let r=t.getUniformBlockIndex(e.program,n+w);r!==t.INVALID_INDEX&&t.uniformBlockBinding(e.program,r,O[n])}return{program:e.program,blend:e.blend,samplers:e.samplers.map(n=>t.getUniformLocation(e.program,n))}}target(e,t,n,r=!1){let i=this.gl,a=i.createTexture();i.bindTexture(i.TEXTURE_2D,a),i.texStorage2D(i.TEXTURE_2D,1,n===`rgba16f`?i.RGBA16F:i.RGBA8,e,t),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR);let o=r?i.REPEAT:i.CLAMP_TO_EDGE;i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,o),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,o);let s=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,s),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),{tex:a,fbo:s,width:e,height:t}}verify(e){let t=this.gl;if(t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE&&!t.isContextLost())throw new D(`No render target of ${e.width} x ${e.height}`)}free(e){e&&(this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex))}uniforms(e,t){let n=this.gl,r=this.buffers.get(e);r||(r=n.createBuffer(),this.buffers.set(e,r),n.bindBuffer(n.UNIFORM_BUFFER,r),n.bufferData(n.UNIFORM_BUFFER,t.byteLength,n.DYNAMIC_DRAW),n.bindBufferBase(n.UNIFORM_BUFFER,O[e],r)),n.bindBuffer(n.UNIFORM_BUFFER,r),n.bufferSubData(n.UNIFORM_BUFFER,0,t)}draw(e,t,n,...r){let i=this.gl;i.bindFramebuffer(i.FRAMEBUFFER,t?t.fbo:null),i.viewport(0,0,t?t.width:i.drawingBufferWidth,t?t.height:i.drawingBufferHeight),i.useProgram(e.program);for(let t=0;t<r.length;t++)i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r[t].tex),i.uniform1i(e.samplers[t]??null,t);e.blend===`none`?i.disable(i.BLEND):(i.enable(i.BLEND),i.blendFunc(i.ONE,e.blend===`add`?i.ONE:i.ONE_MINUS_SRC_ALPHA)),i.drawArrays(i.TRIANGLES,0,n)}},k={"common.glsl":`const float PI = 3.14159265359;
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
    vec4 uTint;     // the player's colour: x saturation of the light, y how far its hue is turned, zw free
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
`},A=6,nn=class{g;pipes={};pending=[];total=0;noise=null;sets=[];pictures=[null,null];glass=[];flip=0;frame=0;historyValid=!1;prev=new Float32Array(9);pass4=new Float32Array(4);blend16=new Float32Array(16);constructor(e,t){this.g=new tn(e);let n=(e,t,n,r,i)=>this.queue(e,C,t,n,r,i);n(`scene`,t.scene??(t.steps<150?function(e,t){let n=150/t;return e.replace(/const int STEPS = \d+;/,`const int STEPS = ${t};`).replace(/clamp\(0\.085 \* r, 0\.035, 1\.6\)/,`clamp(${(.085*n).toFixed(4)} * r, ${(.035*n).toFixed(4)}, ${(1.6*Math.min(n,1.5)).toFixed(3)})`).replace(/clamp\(ceil\(len \/ 0\.16\), 3\.0, 9\.0\)/,`clamp(ceil(len / ${(.16*n).toFixed(4)}), 2.0, ${Math.max(4,Math.round(9/n)).toFixed(1)})`)}(`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

uniform sampler2D InNoise;

//#include sky.glsl

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

const int STEPS = 150;
const float FAR = 26.0;

// Emissive, slightly volumetric accretion disk. Returns rgb emission and a = density.
// px: size of a pixel at this place, measured on the disk.
vec4 diskSample(vec3 p, vec3 rayDir, float px) {
    float r = length(p.xz);
    float rin = uDisk.x, rout = uDisk.y;
    if (r < rin * 0.86 || r > rout * 1.2) return vec4(0.0);

    float H = uDisk.z * (0.30 + 0.085 * r);
    float vert = exp(-sq(p.y / H));
    float x = rin / max(r, rin);
    float outer = sat((r - rin) / (rout - rin));
    float edge = smoothstep(rin * 0.92, rin * 1.10, r) * (1.0 - smoothstep(0.62, 1.12, outer));
    if (vert * edge < 0.002) return vec4(0.0);

    float phi = atan(p.z, p.x);
    float omega = 2.6 / pow(r, 1.5);
    float t = uTime.x * 0.55 + uMisc.z * 31.0;
    float spiral = 0.42 * log(r);
    // Two phases blended against each other hide the ever growing shear of the differential rotation.
    const float T = 38.0;
    float dens = 0.0, fil = 0.0, fine = 0.0, wsum = 0.0;
    // Detail that is smaller than a pixel would only shimmer.
    float c1 = smoothstep(0.3, 1.6, px * 0.42 * 64.0), c2 = smoothstep(0.3, 1.6, px * 0.78 * 64.0), c3 = smoothstep(0.3, 1.6, px * 1.9 * 32.0), c4 = smoothstep(0.4, 2.4, px * 1.9 * 12.0);
    for (int k = 0; k < 2; k++) {
        float ph = t / T + 0.5 * float(k);
        float tt = (fract(ph) - 0.5) * T;
        float seed = floor(ph) * 0.379 + float(k) * 0.23;
        float w = 1.0 - abs(2.0 * fract(ph) - 1.0);
        w = w * w * (3.0 - 2.0 * w) + 1e-4;
        float a = (phi + omega * tt) / TAU;
        float wob = textureLod(InNoise, vec2(a * 2.0 + seed, r * 0.06), 0.0).r - 0.5;
        float rr = r + wob * 1.0;
        float as = a + spiral;
        float arms = textureLod(InNoise, vec2(as + seed, rr * 0.085 + 0.31), 0.0).r;
        vec4 s1 = textureLod(InNoise, vec2(as * 2.0 + seed, rr * 0.42 + p.y * 0.35), 0.0);
        float n1 = mix(s1.r, s1.b, c1);
        vec4 s2 = textureLod(InNoise, vec2(a * 3.0 + spiral - seed, rr * 0.78 - p.y * 0.6), 0.0);
        float n2 = mix(s2.g, s2.a, c2);
        vec4 s3 = textureLod(InNoise, vec2(a * 5.0 + seed * 2.0, rr * 1.9 + p.y * 1.4), 0.0);
        float n3 = mix(mix(s3.r, s3.b, c3), 0.5, c4);
        dens += w * (arms * 0.42 + n1 * 0.62 + n2 * 0.18);
        fil += w * n2;
        fine += w * n3;
        wsum += w;
    }
    dens /= wsum; fil /= wsum; fine /= wsum;

    // Gaps open up towards the rim, the inner edge stays a closed, blinding band.
    float lo = mix(0.44, 0.63, pow(outer, 0.7));
    float body = smoothstep(lo, lo + 0.30, dens + (fine - 0.5) * 0.34 + 0.20 * exp(-(r - rin) * 0.9));
    float strand = pow(smoothstep(0.52, 0.86, fil + (fine - 0.5) * 0.35), 2.0);
    float density = edge * vert * (body * body * 1.7 + strand * 1.15 + 0.012);

    // Temperature falls off outwards; relativistic beaming shifts it towards the approaching side.
    float temp = pow(x, 1.05) * 0.98 + strand * 0.10 + (fine - 0.5) * 0.20;
    vec3 tang = normalize(vec3(-p.z, 0.0, p.x));
    float beta = clamp(sqrt(0.5 / max(r - 1.0, 0.55)), 0.0, 0.60);
    float mu = dot(tang, rayDir); // ray runs camera -> disk, light runs the other way
    float dopp = sqrt(1.0 - beta * beta) / (1.0 + beta * mu);
    dopp = mix(1.0, dopp, uDisk.w);
    float grav = sqrt(max(1.0 - 1.0 / max(r, 1.02), 0.02));
    float shift = dopp * mix(1.0, grav * 1.22, 0.6);
    vec3 col = heat(temp * mix(1.0, shift, 0.8));
    float inten = (0.10 + 2.5 * pow(x, 2.4)) * pow(max(shift, 0.05), 2.2);
    inten *= 0.45 + 0.9 * body + 1.5 * strand + 0.35 * uAudio.x;

    // Ignition: a white hot front races outwards, nothing glows beyond it.
    float front = uHole.z;
    float lit = 1.0 - smoothstep(front - 0.55, front + 0.25, r);
    float hot = exp(-abs(r - front) * 2.4) * step(r, front + 0.6) * (1.0 - smoothstep(rout * 0.45, rout * 1.3, front));
    col = mix(col, vec3(1.0, 0.95, 0.88), sat(hot * 1.2));
    inten = inten * lit + hot * 7.0;

    // Hover / click pulse travelling through the gas.
    float pr = uMisc.y;
    inten *= 1.0 + 1.6 * exp(-sq((r - pr) * 0.9)) * step(0.001, pr);
    return vec4(col * inten * uHole.y, density * lit + hot * vert * 0.3);
}

void main() {
    vec2 px = gl_FragCoord.xy;
    // Two sequences without a visible pattern; the smoothing over time turns them into an even average.
    vec2 jit = fract(hash22(px + 0.5) + vec2(0.75487767, 0.56984029) * mod(uTime.z, 1024.0));
    vec2 sub = (hash22(vec2(mod(uTime.z, 251.0), 3.0)) - 0.5) * 0.95;
    vec2 ndc = ((px + sub) * uRes.zw) * 2.0 - 1.0;

    // Radial warp pulls the image towards the hole during transitions.
    float rad2 = dot(ndc, ndc);
    ndc *= 1.0 - uFx.w * 0.55 * exp(-rad2 * 1.6);

    float tanF = uCamPos.w;
    vec3 rd = normalize(uCamFwd.xyz + (ndc.x * uCamRight.w * tanF + uCamUp.w) * uCamRight.xyz + (ndc.y * tanF + uCamFwd.w) * uCamUp.xyz);
    vec3 ro = uCamPos.xyz;

    vec3 col = vec3(0.0);
    float T = 1.0;
    float mass = uHole.x;
    bool captured = false;
    float minR = 1e3;

    vec3 p = ro, v = rd;
    // Skip empty space in front of the interesting region.
    float b = dot(p, v);
    float c = dot(p, p) - FAR * FAR;
    float disc = b * b - c;
    if (c > 0.0) {
        if (disc > 0.0 && b < 0.0) p += v * (-b - sqrt(disc));
        else { minR = FAR; }
    }
    vec3 L = cross(p, v);
    float h2 = dot(L, L);
    float Hmax = uDisk.z * 4.2;

    if (minR > FAR - 1.0 && minR < 1e2) {
        // Ray misses everything.
    } else {
        for (int i = 0; i < STEPS; i++) {
            float r2 = dot(p, p);
            float r = sqrt(r2);
            minR = min(minR, r);
            if (r < max(mass, 0.02) * 1.005 && mass > 0.01) { captured = true; break; }
            if (r > FAR + 0.5 && dot(p, v) > 0.0) break;

            float dt = clamp(0.085 * r, 0.035, 1.6);
            dt *= (i == 0) ? (0.25 + 0.75 * jit.x) : 1.0;
            vec3 acc = -1.5 * mass * h2 * p / (r2 * r2 * r);
            vec3 vh = v + acc * dt * 0.5;
            vec3 q = p + vh * dt;
            float rq2 = dot(q, q);
            float rq = sqrt(rq2);
            vec3 v2 = vh - 0.75 * mass * h2 * q / (rq2 * rq2 * rq) * dt;

            // Integrate the disk only where this segment is inside its slab.
            float y0 = p.y, y1 = q.y;
            if (uHole.y > 0.001 && T > 0.01 && min(abs(y0), abs(y1)) < Hmax + abs(y1 - y0) && (y0 * y1 < 0.0 || min(abs(y0), abs(y1)) < Hmax)) {
                float dy = y1 - y0;
                float ta = 0.0, tb = 1.0;
                if (abs(dy) > 1e-4) {
                    float s0 = (-Hmax - y0) / dy, s1 = (Hmax - y0) / dy;
                    ta = clamp(min(s0, s1), 0.0, 1.0);
                    tb = clamp(max(s0, s1), 0.0, 1.0);
                }
                float len = length(q - p) * (tb - ta);
                if (len > 1e-4) {
                    int n = int(clamp(ceil(len / 0.16), 3.0, 9.0));
                    float ds = len / float(n);
                    vec3 dir = normalize(v2);
                    float along = distance(ro, p) * uCamPos.w * 2.0 * uRes.w / max(abs(dir.y), 0.06);
                    float shake = fract(jit.y + float(i) * 0.61803399);
                    for (int k = 0; k < n; k++) {
                        float s = mix(ta, tb, (float(k) + shake) / float(n));
                        vec4 e = diskSample(mix(p, q, s), dir, along);
                        if (e.a > 0.0) {
                            float od = e.a * ds * 3.4;
                            float al = 1.0 - exp(-od);
                            col += T * e.rgb * al * 1.25;
                            T *= 1.0 - al * 0.93;
                        }
                    }
                }
            }
            p = q; v = v2;
        }
    }

    vec3 outDir = normalize(v);
    vec3 dx = dFdx(outDir), dy = dFdy(outDir);
    float footprint = clamp(max(length(dx), length(dy)), 1e-5, 0.02);
    if (!captured) {
        vec3 s = sky(outDir, footprint);
        // Light grazing the photon sphere is dimmed so the shadow edge stays clean.
        s *= smoothstep(1.35, 1.9, minR / max(mass, 0.001));
        col += T * s;
    }

    // Soft gas glow around the hole.
    float impact = sqrt(h2);
    if (!captured) col += heat(0.42) * uHole.y * 0.006 / (0.30 + sq(impact - 2.6 * max(mass, 0.2))) * smoothstep(0.0, 3.0, uHole.z);

    col = min(col, vec3(60.0));
    float isSky = captured ? 0.0 : smoothstep(6.0, 14.0, minR);
    fragColor = vec4(max(col, 0.0), isSky);
}
`,t.steps):`#version 330
#extension GL_ARB_separate_shader_objects : require
//#include frame.glsl
//#include common.glsl

uniform sampler2D InNoise;

//#include sky.glsl

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 fragColor;

const int STEPS = 150;
const float FAR = 26.0;

// Emissive, slightly volumetric accretion disk. Returns rgb emission and a = density.
// px: size of a pixel at this place, measured on the disk.
vec4 diskSample(vec3 p, vec3 rayDir, float px) {
    float r = length(p.xz);
    float rin = uDisk.x, rout = uDisk.y;
    if (r < rin * 0.86 || r > rout * 1.2) return vec4(0.0);

    float H = uDisk.z * (0.30 + 0.085 * r);
    float vert = exp(-sq(p.y / H));
    float x = rin / max(r, rin);
    float outer = sat((r - rin) / (rout - rin));
    float edge = smoothstep(rin * 0.92, rin * 1.10, r) * (1.0 - smoothstep(0.62, 1.12, outer));
    if (vert * edge < 0.002) return vec4(0.0);

    float phi = atan(p.z, p.x);
    float omega = 2.6 / pow(r, 1.5);
    float t = uTime.x * 0.55 + uMisc.z * 31.0;
    float spiral = 0.42 * log(r);
    // Two phases blended against each other hide the ever growing shear of the differential rotation.
    const float T = 38.0;
    float dens = 0.0, fil = 0.0, fine = 0.0, wsum = 0.0;
    // Detail that is smaller than a pixel would only shimmer.
    float c1 = smoothstep(0.3, 1.6, px * 0.42 * 64.0), c2 = smoothstep(0.3, 1.6, px * 0.78 * 64.0), c3 = smoothstep(0.3, 1.6, px * 1.9 * 32.0), c4 = smoothstep(0.4, 2.4, px * 1.9 * 12.0);
    for (int k = 0; k < 2; k++) {
        float ph = t / T + 0.5 * float(k);
        float tt = (fract(ph) - 0.5) * T;
        float seed = floor(ph) * 0.379 + float(k) * 0.23;
        float w = 1.0 - abs(2.0 * fract(ph) - 1.0);
        w = w * w * (3.0 - 2.0 * w) + 1e-4;
        float a = (phi + omega * tt) / TAU;
        float wob = textureLod(InNoise, vec2(a * 2.0 + seed, r * 0.06), 0.0).r - 0.5;
        float rr = r + wob * 1.0;
        float as = a + spiral;
        float arms = textureLod(InNoise, vec2(as + seed, rr * 0.085 + 0.31), 0.0).r;
        vec4 s1 = textureLod(InNoise, vec2(as * 2.0 + seed, rr * 0.42 + p.y * 0.35), 0.0);
        float n1 = mix(s1.r, s1.b, c1);
        vec4 s2 = textureLod(InNoise, vec2(a * 3.0 + spiral - seed, rr * 0.78 - p.y * 0.6), 0.0);
        float n2 = mix(s2.g, s2.a, c2);
        vec4 s3 = textureLod(InNoise, vec2(a * 5.0 + seed * 2.0, rr * 1.9 + p.y * 1.4), 0.0);
        float n3 = mix(mix(s3.r, s3.b, c3), 0.5, c4);
        dens += w * (arms * 0.42 + n1 * 0.62 + n2 * 0.18);
        fil += w * n2;
        fine += w * n3;
        wsum += w;
    }
    dens /= wsum; fil /= wsum; fine /= wsum;

    // Gaps open up towards the rim, the inner edge stays a closed, blinding band.
    float lo = mix(0.44, 0.63, pow(outer, 0.7));
    float body = smoothstep(lo, lo + 0.30, dens + (fine - 0.5) * 0.34 + 0.20 * exp(-(r - rin) * 0.9));
    float strand = pow(smoothstep(0.52, 0.86, fil + (fine - 0.5) * 0.35), 2.0);
    float density = edge * vert * (body * body * 1.7 + strand * 1.15 + 0.012);

    // Temperature falls off outwards; relativistic beaming shifts it towards the approaching side.
    float temp = pow(x, 1.05) * 0.98 + strand * 0.10 + (fine - 0.5) * 0.20;
    vec3 tang = normalize(vec3(-p.z, 0.0, p.x));
    float beta = clamp(sqrt(0.5 / max(r - 1.0, 0.55)), 0.0, 0.60);
    float mu = dot(tang, rayDir); // ray runs camera -> disk, light runs the other way
    float dopp = sqrt(1.0 - beta * beta) / (1.0 + beta * mu);
    dopp = mix(1.0, dopp, uDisk.w);
    float grav = sqrt(max(1.0 - 1.0 / max(r, 1.02), 0.02));
    float shift = dopp * mix(1.0, grav * 1.22, 0.6);
    vec3 col = heat(temp * mix(1.0, shift, 0.8));
    float inten = (0.10 + 2.5 * pow(x, 2.4)) * pow(max(shift, 0.05), 2.2);
    inten *= 0.45 + 0.9 * body + 1.5 * strand + 0.35 * uAudio.x;

    // Ignition: a white hot front races outwards, nothing glows beyond it.
    float front = uHole.z;
    float lit = 1.0 - smoothstep(front - 0.55, front + 0.25, r);
    float hot = exp(-abs(r - front) * 2.4) * step(r, front + 0.6) * (1.0 - smoothstep(rout * 0.45, rout * 1.3, front));
    col = mix(col, vec3(1.0, 0.95, 0.88), sat(hot * 1.2));
    inten = inten * lit + hot * 7.0;

    // Hover / click pulse travelling through the gas.
    float pr = uMisc.y;
    inten *= 1.0 + 1.6 * exp(-sq((r - pr) * 0.9)) * step(0.001, pr);
    return vec4(col * inten * uHole.y, density * lit + hot * vert * 0.3);
}

void main() {
    vec2 px = gl_FragCoord.xy;
    // Two sequences without a visible pattern; the smoothing over time turns them into an even average.
    vec2 jit = fract(hash22(px + 0.5) + vec2(0.75487767, 0.56984029) * mod(uTime.z, 1024.0));
    vec2 sub = (hash22(vec2(mod(uTime.z, 251.0), 3.0)) - 0.5) * 0.95;
    vec2 ndc = ((px + sub) * uRes.zw) * 2.0 - 1.0;

    // Radial warp pulls the image towards the hole during transitions.
    float rad2 = dot(ndc, ndc);
    ndc *= 1.0 - uFx.w * 0.55 * exp(-rad2 * 1.6);

    float tanF = uCamPos.w;
    vec3 rd = normalize(uCamFwd.xyz + (ndc.x * uCamRight.w * tanF + uCamUp.w) * uCamRight.xyz + (ndc.y * tanF + uCamFwd.w) * uCamUp.xyz);
    vec3 ro = uCamPos.xyz;

    vec3 col = vec3(0.0);
    float T = 1.0;
    float mass = uHole.x;
    bool captured = false;
    float minR = 1e3;

    vec3 p = ro, v = rd;
    // Skip empty space in front of the interesting region.
    float b = dot(p, v);
    float c = dot(p, p) - FAR * FAR;
    float disc = b * b - c;
    if (c > 0.0) {
        if (disc > 0.0 && b < 0.0) p += v * (-b - sqrt(disc));
        else { minR = FAR; }
    }
    vec3 L = cross(p, v);
    float h2 = dot(L, L);
    float Hmax = uDisk.z * 4.2;

    if (minR > FAR - 1.0 && minR < 1e2) {
        // Ray misses everything.
    } else {
        for (int i = 0; i < STEPS; i++) {
            float r2 = dot(p, p);
            float r = sqrt(r2);
            minR = min(minR, r);
            if (r < max(mass, 0.02) * 1.005 && mass > 0.01) { captured = true; break; }
            if (r > FAR + 0.5 && dot(p, v) > 0.0) break;

            float dt = clamp(0.085 * r, 0.035, 1.6);
            dt *= (i == 0) ? (0.25 + 0.75 * jit.x) : 1.0;
            vec3 acc = -1.5 * mass * h2 * p / (r2 * r2 * r);
            vec3 vh = v + acc * dt * 0.5;
            vec3 q = p + vh * dt;
            float rq2 = dot(q, q);
            float rq = sqrt(rq2);
            vec3 v2 = vh - 0.75 * mass * h2 * q / (rq2 * rq2 * rq) * dt;

            // Integrate the disk only where this segment is inside its slab.
            float y0 = p.y, y1 = q.y;
            if (uHole.y > 0.001 && T > 0.01 && min(abs(y0), abs(y1)) < Hmax + abs(y1 - y0) && (y0 * y1 < 0.0 || min(abs(y0), abs(y1)) < Hmax)) {
                float dy = y1 - y0;
                float ta = 0.0, tb = 1.0;
                if (abs(dy) > 1e-4) {
                    float s0 = (-Hmax - y0) / dy, s1 = (Hmax - y0) / dy;
                    ta = clamp(min(s0, s1), 0.0, 1.0);
                    tb = clamp(max(s0, s1), 0.0, 1.0);
                }
                float len = length(q - p) * (tb - ta);
                if (len > 1e-4) {
                    int n = int(clamp(ceil(len / 0.16), 3.0, 9.0));
                    float ds = len / float(n);
                    vec3 dir = normalize(v2);
                    float along = distance(ro, p) * uCamPos.w * 2.0 * uRes.w / max(abs(dir.y), 0.06);
                    float shake = fract(jit.y + float(i) * 0.61803399);
                    for (int k = 0; k < n; k++) {
                        float s = mix(ta, tb, (float(k) + shake) / float(n));
                        vec4 e = diskSample(mix(p, q, s), dir, along);
                        if (e.a > 0.0) {
                            float od = e.a * ds * 3.4;
                            float al = 1.0 - exp(-od);
                            col += T * e.rgb * al * 1.25;
                            T *= 1.0 - al * 0.93;
                        }
                    }
                }
            }
            p = q; v = v2;
        }
    }

    vec3 outDir = normalize(v);
    vec3 dx = dFdx(outDir), dy = dFdy(outDir);
    float footprint = clamp(max(length(dx), length(dy)), 1e-5, 0.02);
    if (!captured) {
        vec3 s = sky(outDir, footprint);
        // Light grazing the photon sphere is dimmed so the shadow edge stays clean.
        s *= smoothstep(1.35, 1.9, minR / max(mass, 0.001));
        col += T * s;
    }

    // Soft gas glow around the hole.
    float impact = sqrt(h2);
    if (!captured) col += heat(0.42) * uHole.y * 0.006 / (0.30 + sq(impact - 2.6 * max(mass, 0.2))) * smoothstep(0.0, 3.0, uHole.z);

    col = min(col, vec3(60.0));
    float isSky = captured ? 0.0 : smoothstep(6.0, 14.0, minR);
    fragColor = vec4(max(col, 0.0), isSky);
}
`),`none`,[`Frame`],[`InNoise`]),n(`noise`,at,`none`,[],[]),n(`taa`,lt,`none`,[`Frame`],[`InScene`,`InHistory`]),n(`copy`,rt,`none`,[],[`InTex`]),this.queue(`particles`,st,ot,`add`,[`Frame`],[]),n(`down`,it,`none`,[`Pass`],[`InTex`]),n(`up`,dt,`add`,[`Pass`],[`InTex`]),n(`streak`,ct,`none`,[`Pass`],[`InTex`]),n(`composite`,nt,`none`,[`Frame`],[`InScene`,`InBloom`,`InStreak`,`InNoise`]),n(`blend`,tt,`premultiplied`,[`Blend`],[`InTex`]),t.tunnel&&this.prepareTunnel()}queue(e,t,n,r,i,a){this.pending.push({name:e,job:this.g.start(e,E(t,`vertex`,k),E(n,`fragment`,k),r,i,a)}),this.total++}prepareTunnel(){this.pipes.tunnel||this.pending.some(e=>e.name===`tunnel`)||this.queue(`tunnel`,C,ut,`none`,[`Frame`],[`InNoise`])}get tunnelReady(){return!!this.pipes.tunnel}poll(){return this.pending=this.pending.filter(e=>!this.g.ready(e.job)||(this.pipes[e.name]=this.g.finish(e.job),!1)),1-this.pending.length/this.total}get ready(){return!this.pending.some(e=>e.name!==`tunnel`)}get complete(){return!this.pending.length}create(e,t){let n=(e,t)=>this.g.target(Math.max(e,2),Math.max(t,2),`rgba16f`),r=()=>Array.from({length:A},(r,i)=>n(e>>i+1,t>>i+1)),i={width:e,height:t,scene:n(e,t),lit:n(e,t),history:[n(e,t),n(e,t)],down:r(),up:r(),streak:[n(e>>2,t>>2),n(e>>2,t>>2)]};return this.g.verify(i.history[1]),i}targets(e,t){let n=this.sets.at(-1);if(n&&n.width===e&&n.height===t)return n;let r=this.sets.find(n=>n.width===e&&n.height===t);return r?this.sets.splice(this.sets.indexOf(r),1):(this.sets.length>1&&this.discard(this.sets.shift()),r=this.create(e,t)),this.sets.push(r),this.historyValid=!1,r}measure(e,t,n){let r=this.g,i=r.gl,a=r.target(t,n,`rgba8`),o=this.sets,s=new Uint8Array(4);this.sets=[this.create(t,n)];let c=t=>{let n=performance.now();for(let n=0;n<t;n++)this.render(e,a,1,0);return i.bindFramebuffer(i.FRAMEBUFFER,a.fbo),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,s),(performance.now()-n)/t};c(1);let l=Math.min(c(2),c(2),c(2));return this.discard(this.sets[0]),this.sets=o,r.free(a),this.historyValid=!1,l}discard(e){[e.scene,e.lit,...e.history,...e.down,...e.up,...e.streak].forEach(e=>this.g.free(e))}frameUniforms(e,t,n){e.set(_.RES,t,n,1/t,1/n),this.g.uniforms(`Frame`,e.v)}pass(e,t,n,r){this.pass4.set([e,t,n,r]),this.g.uniforms(`Pass`,this.pass4)}render(e,t,n,r,i=1){let a=this.g,o=a.gl,s=t?t.width:o.drawingBufferWidth,c=t?t.height:o.drawingBufferHeight;this.noise||(this.noise=a.target(1024,1024,`rgba8`,!0),a.draw(this.pipes.noise,this.noise,3));let l=this.targets(Math.max(16,Math.round(s*n)),Math.max(16,Math.round(c*n)));e.put(_.TIME,2,this.frame%4096);let u=this.prev,d=[_.CAM_RIGHT,_.CAM_UP,_.CAM_FWD].flatMap(t=>[e.get(t,0),e.get(t,1),e.get(t,2)]);this.historyValid||u.set(d),e.set(_.PREV0,u[0],u[1],u[2],this.historyValid?r:0),e.set(_.PREV1,u[3],u[4],u[5],0),e.set(_.PREV2,u[6],u[7],u[8],0),u.set(d),this.frameUniforms(e,l.width,l.height);let f=e.get(_.TUNNEL,0)>0;a.draw(f?this.pipes.tunnel:this.pipes.scene,l.scene,3,this.noise);let p=l.history[this.flip],m=l.history[1-this.flip];a.draw(this.pipes.taa,p,3,l.scene,m),this.flip=1-this.flip,this.historyValid=!0,a.draw(this.pipes.copy,l.lit,3,p);let h=Math.floor(e.get(_.PART,3)*1e3*i);h>0&&e.get(_.PART,1)>0&&a.draw(this.pipes.particles,l.lit,h*6);let g=l.lit;for(let e=0;e<A;e++)this.pass(1/g.width,1/g.height,+(e===0),0),a.draw(this.pipes.down,l.down[e],3,g),g=l.down[e];a.draw(this.pipes.copy,l.up[5],3,l.down[5]);for(let e=4;e>=0;e--){a.draw(this.pipes.copy,l.up[e],3,l.down[e]);let t=l.up[e+1];this.pass(1/t.width,1/t.height,1,.86),a.draw(this.pipes.up,l.up[e],3,t)}let v=l.down[1];this.pass(1/v.width,1/v.height,2,3),a.draw(this.pipes.streak,l.streak[0],3,v),this.pass(1/v.width,1/v.height,7,0),a.draw(this.pipes.streak,l.streak[1],3,l.streak[0]),this.frameUniforms(e,s,c),a.draw(this.pipes.composite,t,3,l.lit,l.up[0],l.streak[1],this.noise),this.frame++}release(){this.g.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}cut(){this.historyValid=!1}picture(e){let t=this.g.gl,n=t.drawingBufferWidth,r=t.drawingBufferHeight,i=this.pictures[e];return i&&i.width===n&&i.height===r||(this.g.free(i),i=this.pictures[e]=this.g.target(n,r,`rgba8`)),i}lay(e,t){let n=this.g.gl,r=t.rimColor??[1,.77,.54];this.blend16.set([t.alpha??1,t.iris??0,t.iris===void 0?0:t.inside===!1?2:1,t.soft??.1,t.centre?.[0]??0,t.centre?.[1]??0,n.drawingBufferWidth/n.drawingBufferHeight,t.rim??0,r[0],r[1],r[2],t.zoom??1,t.darken??0,0,0,t.time??0]),this.g.uniforms(`Blend`,this.blend16),this.g.draw(this.pipes.blend,null,3,e)}blur(e){let t=this.g,n=e.width>>1,r=e.height>>1;(this.glass[0]?.width!==n||this.glass[0]?.height!==r)&&(this.glass.forEach(e=>t.free(e)),this.glass=[0,1,2,3,4,3,2,1].map(e=>t.target(Math.max(4,n>>e),Math.max(4,r>>e),`rgba8`)));let i=e;for(let e of this.glass)this.pass(1/i.width,1/i.height,0,0),t.draw(this.pipes.down,e,3,i),i=e;return i}sync(){let e=this.g.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}},rn=.42,j=.6,an=.7,M=[[.55,.8,1],[1,.55,.25],[.75,.55,1],[.5,1,.92],[1,.8,.55]],on=3686400,N=.4,P=.62,sn=[3,9],cn=class{canvas;root;state=`boot`;film;renderer=null;f=new v;stations=[];raf=0;last=0;time=32;booted=0;shown=0;pose=h.menu;dim=0;side=1;blur=0;soft=!1;warp=0;flight=0;yaw=0;pitch=0;orbitYaw=0;orbitPitch=0;pointer={x:0,y:0};grab=null;pulse=-1;arrival=-1;view=`cosmos`;viewAge=10;frozen=!1;travelled=40;palette=0;shownPalette=0;scale=.7;liveSince=0;measured=0;lowered=!1;particles=1;slowFrames=0;samples=[];halfRate=!1;skip=!1;covered=!1;lastInput=0;motion;settled=0;aspect=16/9;vh=1;constructor(e,t){this.canvas=e,this.root=t,this.motion=!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&t.dataset.motion!==`off`,this.film=new et(t)}start(){this.resize(),this.create(),addEventListener(`resize`,this.resize,{passive:!0}),addEventListener(`pointermove`,this.move,{passive:!0}),addEventListener(`scroll`,this.touch,{passive:!0}),addEventListener(`pointerdown`,this.press),addEventListener(`pointerup`,this.release,{passive:!0}),addEventListener(`pointercancel`,this.release,{passive:!0}),document.addEventListener(`visibilitychange`,this.wake),new ResizeObserver(this.grown).observe(this.root),matchMedia(`(prefers-reduced-motion: reduce)`).addEventListener(`change`,e=>{this.root.dataset.motion!==`off`&&this.setMotion(!e.matches)}),this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.still(`context lost`)}),this.canvas.addEventListener(`webglcontextrestored`,()=>{this.state===`still`&&this.root.dataset.skyReason===`context lost`&&this.create()})}create(){try{this.renderer=new nn(this.canvas,{steps:this.steps(),tunnel:this.stations.some(e=>e.tunnel)||!!document.querySelector(`[data-place=tunnel]`)})}catch(e){this.still(e instanceof Error?e.message:String(e));return}this.state=`boot`,this.booted=performance.now(),this.shown=0,this.samples=[],this.wake()}steps(){let e=navigator;return matchMedia(`(pointer: coarse)`).matches||(e.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4?80:120}scan(e){let t=[...document.querySelectorAll(`[data-place]`)];if(this.stations=t.map(e=>{let t=e.dataset.place,n=Number(e.dataset.dim??.5),r=e=>e in h?h[e]:h.elsewhere;return{el:e,top:0,tunnel:t===`tunnel`,place:r(t),placeTall:r(e.dataset.placeTall??t),dim:n,dimTall:Number(e.dataset.dimTall??n),side:Number(e.dataset.side??0),blur:Number(e.dataset.blur??0),rest:0}}),this.stations.some(e=>e.tunnel)&&this.renderer?.prepareTunnel(),this.measure(),e){let e=this.aim();this.pose=e.pose,this.dim=e.dim,this.side=e.side,this.blur=e.blur}else this.warp=+!!this.motion,this.flight=2.6,this.settled=0;this.wake()}measure=()=>{this.locate(),this.settled=0,this.wake()};grown=()=>{let e=JSON.stringify(this.aim());this.locate(),(this.motion||JSON.stringify(this.aim())!==e)&&(this.settled=0,this.wake())};locate(){this.vh=innerHeight;for(let e of this.stations)e.top=e.el.getBoundingClientRect().top+scrollY,e.rest=0;let e=this.stations.at(-1);e&&this.stations.length>1&&e.el.offsetHeight<this.vh&&(e.rest=e.el.offsetHeight)}resize=()=>{let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight;this.aspect=e/t;let n=Math.min(devicePixelRatio||1,2),r=Math.min(1,Math.sqrt(on/(e*t*n*n)));this.canvas.width=Math.max(2,Math.round(e*n*r)),this.canvas.height=Math.max(2,Math.round(t*n*r)),this.measure(),this.placeRing()};placeRing(){let e=g(this.stations[0]?.place??h.menu,this.aspect),t=m(e,this.aspect),n=this.root.style;n.setProperty(`--hole-x`,`${(t.x*100).toFixed(2)}%`),n.setProperty(`--hole-y`,t.y.toFixed(4)),n.setProperty(`--hole-r`,`${(p(e)*1.012*50).toFixed(2)}lvh`)}touch=()=>{this.lastInput=performance.now(),this.settled=0,this.wake()};move=e=>{this.lastInput=performance.now(),e.pointerType!==`touch`&&this.motion&&(this.pointer={x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},this.grab&&=(this.orbitYaw+=(e.clientX-this.grab.x)*.16,this.orbitPitch=l(this.orbitPitch+(e.clientY-this.grab.y)*.1,-40,60),{x:e.clientX,y:e.clientY}))};press=e=>{if(e.pointerType===`touch`||e.button!==0||!this.motion||this.covered||this.state!==`live`)return;let t=e.target;t.closest(`[data-orbit]`)&&!t.closest(`a, button, input, summary, p, h1, h2, h3, li, figure`)&&(e.preventDefault(),this.grab={x:e.clientX,y:e.clientY},this.root.classList.add(`is-turning`))};release=()=>{this.grab=null,this.root.classList.remove(`is-turning`)};ripple(){this.motion&&(this.pulse=.1)}setPalette(e){e!==this.palette&&(this.palette=e,this.settled=0,this.wake())}setMotion(e){this.motion=e,this.settled=0,e||(this.warp=0,this.arrival=-1),this.wake()}get moving(){return this.motion}cover(e){this.covered=e,e||(this.settled=0,this.wake())}wake=()=>{if(this.state===`still`)return this.shade();document.hidden||this.raf||!this.renderer||this.covered&&this.state===`live`||(this.last=0,this.raf=requestAnimationFrame(this.tick))};tick=e=>{if(this.raf=0,!(document.hidden||this.state===`still`||this.covered&&this.state===`live`)){this.raf=requestAnimationFrame(this.tick);try{this.state===`boot`?this.boot(e):this.frame(e)}catch(e){this.still(e instanceof Error?e.message:String(e))}}};frame(e){let t=this.state===`live`&&e-this.lastInput>2e4;if((this.halfRate||t)&&this.state!==`film`&&(this.skip=!this.skip,this.skip))return;let n=this.last?Math.min((e-this.last)/1e3,.1):1/60;this.last&&!t&&this.govern(e-this.last),this.last=e,this.renderer.poll();let r=sn[this.measured];if(r!==void 0&&this.state===`live`&&e-this.liveSince>r*1e3&&e-this.lastInput>400&&(this.measured++,!this.lowered&&this.scale<.95)){let e=this.probe();e>this.scale*1.12&&(this.adopt(e),this.prepare())}if(this.step(n),!this.motion&&this.state===`live`){if(this.settled>40){cancelAnimationFrame(this.raf),this.raf=0;return}this.settled++}this.paint()}boot(e){let t=this.renderer,n=t.poll(),r=this.last?Math.min((e-this.last)/1e3,.05):1/60;this.last=e;let i=(e-this.booted)/1e3,a=t.complete?1:Math.min(.96,Math.max(n*.85,1-Math.exp(-i*1.4)));this.shown=Math.max(this.shown,c(this.shown,a,t.complete?16:5,r)),this.root.style.setProperty(`--boot`,this.shown.toFixed(4)),t.complete&&(this.shown<.985&&this.root.dataset.arrival===`first`||(this.adopt(this.probe()),this.warm(),this.liveSince=e,this.state=`live`,this.root.dataset.sky=`live`,this.last=0,delete this.root.dataset.skyReason,this.root.dataset.arrival===`first`&&this.motion&&scrollY<innerHeight*.5&&(this.arrival=0),dispatchEvent(new CustomEvent(`sky:live`))))}probe(){this.cosmos(this.pose);let e=this.renderer.measure(this.f,480,270)/129600*this.canvas.width*this.canvas.height;return l(Math.sqrt(7/Math.max(e,.01)),N,1)}prepare(){let e=this.renderer;this.cosmos(this.pose),e.render(this.f,e.picture(1),this.scale*P,0,this.particles),e.render(this.f,e.picture(0),this.scale,0,this.particles),e.cut()}warm(){let e=this.renderer,t=e.picture(1);this.prepare(),e.tunnelReady&&(this.tunnel(),e.render(this.f,t,this.scale*P,0)),e.lay(t,{iris:1}),e.lay(e.blur(t),{alpha:.5}),e.cut();let n=e.g.gl;n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT)}adopt(e){this.scale=e,this.halfRate=e<=.41000000000000003,this.particles=this.halfRate?.5:1}govern(e){if(this.samples.push(e),this.samples.length<45)return;let t=[...this.samples].sort((e,t)=>e-t);this.samples=[];let n=t[22];n<=(this.halfRate?45:24)?this.slowFrames=0:++this.slowFrames<2||(this.slowFrames=0,this.lowered=!0,this.scale>N?this.scale=Math.max(N,this.scale*.78):this.halfRate?n>90&&this.still(`too slow`):this.halfRate=!0)}still(e){this.state!==`still`&&(this.state===`film`&&this.stopFilm(),this.state=`still`,this.root.dataset.sky=`still`,this.root.dataset.skyReason=e,delete this.root.dataset.arrival,cancelAnimationFrame(this.raf),this.raf=0,this.renderer?.release(),this.renderer=null,this.shade(),dispatchEvent(new CustomEvent(`sky:still`)))}shade(){if(!this.stations.length)return;let e=this.stations[0].dim<.3?i(B(scrollY/(this.vh||1),.12,.6)):1;this.root.style.setProperty(`--still-dim`,Math.max(this.aim().dim,.76*e).toFixed(3))}aim(){let e=this.stations;if(!e.length)return{pose:g(h.elsewhere,this.aspect),dim:.5,side:0,blur:.5,tunnel:!1};let t=scrollY+this.vh*.5,n=0;for(;n+1<e.length&&e[n+1].top<=t;)n++;let r=this.vh*rn,o=this.aspect<1,s=e=>{let t={pose:o?g(e.placeTall,this.aspect):e.place,dim:o?e.dimTall:e.dim,side:e.side,blur:e.blur,tunnel:e.tunnel};if(o){let n=i(B((scrollY-e.top)/this.vh,.04,.26));t.dim=R(t.dim,Math.max(t.dim,.87),n),t.blur=R(t.blur,Math.max(t.blur,.6),n)}return t},c=(c,l,d)=>{let f=a(l.rest?B(scrollY+this.vh-d,0,l.rest):(t-d)/(2*r)+.5),p=s(c),m=s(l),h=(o?.34:.1)*4*f*(1-f),g=o?p.dim*i(B((d-scrollY)/this.vh,.06,.3)):0;return{pose:u(p.pose,m.pose,f),dim:Math.max(g,Math.min(.88,R(p.dim,m.dim,f)+h)),side:R(p.side,m.side,f),blur:R(p.blur,m.blur,f),tunnel:e[n].tunnel}},l=e[n],d=e[n+1],f=e[n-1];return d&&(d.rest?d.top<scrollY+this.vh:d.top-t<r)?c(l,d,d.top):f&&(l.rest||t-l.top<r)?c(f,l,l.top):s(l)}step(e){if(this.state===`film`){if(this.film.step(e))return;this.land()}let t=this.aim();if(!this.motion){this.pose=t.pose,this.dim=t.dim,this.side=t.side,this.blur=t.blur,this.yaw=this.pitch=this.orbitYaw=this.orbitPitch=0,this.switchView(t.tunnel,10);return}this.time+=e,this.flight=Math.max(0,this.flight-e);let n=this.flight>0?R(6,2.3,L(this.flight/1.2)):6;this.pose=u(this.pose,t.pose,1-Math.exp(-n*e)),this.dim=c(this.dim,t.dim,5,e),this.side=c(this.side,t.side,5,e),this.blur=c(this.blur,t.blur,4,e),this.warp=c(this.warp,0,3.4,e),this.yaw=c(this.yaw,this.pointer.x*-4.5,3.5,e),this.pitch=c(this.pitch,this.pointer.y*-2.8,3.5,e),this.grab||(this.orbitYaw=c(this.orbitYaw,0,.5,e),this.orbitPitch=c(this.orbitPitch,0,.5,e)),this.pulse>=0&&(this.pulse+=e*11,this.pulse>17&&(this.pulse=-1)),this.arrival>=0&&(this.arrival+=e,this.arrival>6&&(this.arrival=-1)),this.viewAge+=e,this.travelled+=e*(this.view===`tunnel`?13:30),this.switchView(t.tunnel,0)}switchView(e,t){let n=e&&this.renderer.tunnelReady?`tunnel`:`cosmos`,r=n===`tunnel`&&this.view===`tunnel`&&this.palette!==this.shownPalette&&this.viewAge>j*.6;(n!==this.view||r)&&(this.frozen=t<1,this.frozen&&this.freeze(),this.view=n,this.shownPalette=this.palette,this.viewAge=t,this.renderer.cut())}freeze(){this.compose(),this.renderer.render(this.f,this.renderer.picture(0),this.scale*P,0,this.particles)}cosmos(e){let t=this.f,n=this.time,r=n-32,a=this.motion?i(r/6):0,o=1.6*a*Math.sin(r*.047),s=.7*a*Math.sin(r*.061),c=d(e,this.yaw+this.orbitYaw+o,this.pitch+this.orbitPitch+s,.012*a*Math.sin(r*.037)+this.yaw*.0022,1-.1*this.warp);return t.reset(),t.camera(c,this.aspect),t.put(_.TIME,0,n),t.set(_.HOLE,1,1,100,0),t.set(_.FX,-1,0,0,.35*this.warp),t.set(_.FX2,1+2.4*this.warp,.62,.4,0),t.set(_.GRADE,1.08,1.03,.8,this.dim),t.set(_.PART,2,1,n-7,.5),t.set(_.MISC,this.side,Math.max(0,this.pulse),1,0),c}tunnel(){let e=this.f;e.reset(),e.camera({dist:10,azimuth:270,elevation:0,roll:0,fov:60,shiftX:this.pointer.x*.1,shiftY:this.pointer.y*.1},this.aspect),e.put(_.TIME,0,this.time),e.set(_.FX2,1.2,.72,.35,0),e.set(_.GRADE,1.1,1.05,.62,this.dim),e.set(_.TUNNEL,1,this.travelled,this.shownPalette,.55),e.set(_.MISC,this.side,0,1,0)}compose(){if(this.view===`tunnel`){this.tunnel();return}let e=this.cosmos(this.pose);if(this.arrival<0)return;let t=this.f,n=this.arrival,r=m(e,this.aspect);t.set(_.HOLE,1,1+.8*Math.exp(-n*.9),n<4.6?2+17*(1-Math.exp(-n*1.15)):100,0),t.set(_.RING,1,p(e)*1.012,2.2*Math.exp(-n*3),0),t.set(_.RING2,r.x*2-1,1-r.y*2,.0024,0),t.set(_.FX,.05+n*1.35,.9*Math.exp(-n*1.6),.2*Math.exp(-n*4.6)+.07*Math.exp(-n*.9),0),t.put(_.FX2,0,1+2*Math.exp(-n*1.4)),t.put(_.SKY,0,i(B(n,0,1.8))),t.put(_.SKY,1,i(B(n,.3,2.8))),n<4?t.set(_.PART,1,1.1*(1-i(B(n,2,4))),n,36):t.put(_.PART,1,i(B(n,4,6)))}paint(){let e=this.renderer;if(this.state===`film`){this.film.compose(this.f,this.aspect),e.render(this.f,null,this.scale,this.film.cut()?0:.86,this.particles);return}this.compose();let t=this.view===`tunnel`,n=t?j:an,r=t?.55:.86,a=t?this.scale*P:this.scale;if(!this.frozen||this.viewAge>=n){if(this.frozen=!1,this.blur<.02){e.render(this.f,null,a,r,this.particles);return}this.soft=this.blur>.45||this.soft&&this.blur>.25;let n=e.picture(1);e.render(this.f,n,this.soft&&!t?a*P:a,r,this.particles),e.lay(n,{}),e.lay(e.blur(n),{alpha:Math.min(1,this.blur)});return}let o=this.viewAge/n,c=e.picture(1);e.render(this.f,c,a,r,this.particles),e.lay(e.picture(0),t?{darken:i(o)*.8,zoom:1+.35*o+1.1*o*o}:{zoom:1+.9*o+1.2*o*o});let l=M[this.shownPalette]??M[0];e.lay(c,{iris:.02+2.7*s(o),inside:!0,rim:1,rimColor:t?l:[1,.77,.54],time:this.time%1e3})}stopFilm(){this.state===`film`&&(this.film.end(),this.film.silence(),this.land())}land(){this.state=`live`,this.root.dataset.sky=`live`,this.time=32,this.pose=g(h.menu,this.aspect),this.dim=this.blur=0,this.side=1,this.view=`cosmos`,this.viewAge=10,this.lastInput=performance.now()}async play(e,t){return this.state!==`live`||(await this.film.load(e),this.state!==`live`||!t())?!1:(this.film.begin(),this.state=`film`,this.root.dataset.sky=`film`,this.renderer.cut(),this.wake(),!0)}},F=Math.PI/180,I=e=>((e+180)%360+360)%360-180;function t(e){let t=e/864e5-10957.5,n=F*(357.529+.98560028*t),r=F*(280.459+.98564736*t+1.915*Math.sin(n)+.02*Math.sin(2*n)),i=F*(23.439-36e-8*t),a=280.46061837+360.98564736629*t;return{lat:Math.asin(Math.sin(i)*Math.sin(r))/F,lon:I(Math.atan2(Math.cos(i)*Math.sin(r),Math.cos(r))/F-a)}}function n(e,t){let n=e.lat*F,r=t.lat*F;return Math.asin(Math.sin(n)*Math.sin(r)+Math.cos(n)*Math.cos(r)*Math.cos((e.lon-t.lon)*F))/F}var ln={Europe:47,Arctic:60,Atlantic:35,Asia:30,Africa:8,Indian:-12,Australia:-27,Pacific:-18,America:38},un=/Argentina|Asuncion|Bahia|Belem|Bogota|Buenos_Aires|Campo_Grande|Caracas|Cayenne|Cuiaba|Fortaleza|Guayaquil|Guyana|La_Paz|Lima|Manaus|Montevideo|Paramaribo|Punta_Arenas|Recife|Santiago|Sao_Paulo/,z=()=>function(e,t){let n=I(-Math.max(t(0),t(6))/4);return{lat:un.test(e)?-18:ln[e.split(`/`)[0]]??30,lon:n}}(Intl.DateTimeFormat().resolvedOptions().timeZone??``,e=>new Date(new Date().getFullYear(),e,1).getTimezoneOffset()),r={src:`/aether/_astro/evening.V4I_ntsi.webp`,width:3840,height:2160,format:`webp`},dn={src:`/aether/_astro/morning.CsuWsbc6.webp`,width:3840,height:2160,format:`webp`},er={src:`/aether/_astro/night.DGq1lq2J.webp`,width:3840,height:2160,format:`webp`},tr={src:`/aether/_astro/noon.CNrwwkWr.webp`,width:3840,height:2160,format:`webp`},nr=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),rr=function(e){return`/aether/`+e},ir={},V={},ar=function(e){return e.pathname.endsWith(`.css`)},or=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},sr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{t=rr(t,n);let r=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}(t),i=ar(r);return or(ir,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?V[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:nr,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete V[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(V[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},cr={evening:r,morning:dn,night:er,noon:tr},lr=class{box;covered;stage=null;view=null;loading=null;stations=[];on=!1;moving=!0;late=0;constructor(e,t){this.box=e,this.covered=t,addEventListener(`scroll`,this.look,{passive:!0}),addEventListener(`resize`,this.look,{passive:!0})}scan(){this.stations=[...document.querySelectorAll(`main [data-earth]`)].map(e=>{let[t,n,r,i]=e.dataset.earth.split(` `);return{el:e,view:{place:t,dim:Number(n??0),side:Number(r??0),blur:Number(i??0)}}}),this.look()}setMotion(e){this.moving=e,this.stage?.setMotion(e)}look=()=>{let e=innerHeight*.55,t=!1,n=this.stations.find(({el:n})=>{let{top:r,bottom:i}=n.getBoundingClientRect();return t||=r<innerHeight*1.5&&i>-innerHeight,r<=e&&i>e});t&&(this.loading??=this.load()),n?this.show(n.view):this.hide()};async load(){let e=cr[function(e,t){let n=((e/36e5+t.lon/15)%24+24)%24;return n<5.5||n>=20?`night`:n<9.5?`morning`:n<16?`noon`:`evening`}(Date.now(),z())];if(this.box.style.setProperty(`--earth-still`,`url(${e.src})`),navigator.connection?.saveData||matchMedia(`(pointer: coarse)`).matches||document.documentElement.dataset.sky===`still`)return this.state(`still`);try{let{Stage:e}=await sr(async()=>{let{Stage:e}=await import(`./stage.BPuOU7f6.js`);return{Stage:e}},[]),t=this.view??this.stations[0]?.view??{place:`start`,dim:0,side:0,blur:0};this.stage=new e(this.box.querySelector(`canvas`),this.box,t,e=>this.state(e===`live`?`live`:`still`)),this.stage.start(this.moving)}catch{this.state(`still`)}}state(e){this.box.dataset.globe=document.documentElement.dataset.globe=e,this.cover(),this.on||this.stage?.pause(!0)}show(e){this.view=e,this.stage?.go(e),this.box.style.setProperty(`--earth-dim`,String(e.dim)),this.on||(this.on=!0,this.stage?.pause(!1),this.box.classList.add(`is-on`),this.cover())}hide(){this.on&&(this.on=!1,this.box.classList.remove(`is-on`),this.covered(!1),this.cover())}rest(e){this.stage?.pause(e||!this.on)}cover(){clearTimeout(this.late),this.late=window.setTimeout(()=>{this.on&&this.box.dataset.globe?this.covered(!0):this.on||this.stage?.pause(!0)},1e3)}},ur=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replaceAll(`ß`,`ss`).replace(/([aou])e/g,`$1`).trim();function dr(e,t){return ur(t).split(/\s+/).filter(Boolean).every(t=>e.includes(t))}var H=document.documentElement,ei=`aether-motion`,U=null,W=null,G=(e,t=document)=>[...t.querySelectorAll(e)],K=(e,t=document)=>t.querySelector(e);document.addEventListener(`astro:page-load`,()=>{Z=!1;let e=K(`#sky`),t=!U;!U&&e&&(U=new cn(e,H)).start(),U?.scan(t);let n=K(`#earth`);n&&((W??=new lr(n,e=>U?.cover(e))).setMotion(U?.moving??!0),W.scan()),function(){let e=G(`.reveal:not(.is-in)`);if(!(`IntersectionObserver`in window)){e.forEach(e=>e.classList.add(`is-in`));return}let t=new IntersectionObserver(e=>{for(let n of e)n.isIntersecting&&(n.target.classList.add(`is-in`),t.unobserve(n.target))},{rootMargin:`0px 0px -8% 0px`});e.forEach(e=>t.observe(e))}(),function(){let e=K(`[data-menu]`);K(`[data-menu-open]`)?.addEventListener(`click`,()=>e?.showModal()),K(`[data-menu-close]`)?.addEventListener(`click`,()=>e?.close()),e?.addEventListener(`click`,t=>{t.target.closest(`a`)&&e.close()})}(),function(){let e=function(e){let t=e.userAgent,n=e.userAgentData?.platform||e.platform||``;return e.userAgentData?.mobile||/android|iphone|ipad|ipod/i.test(t)||/mac/i.test(n)&&(e.maxTouchPoints??0)>1?`phone`:/win/i.test(n)||/windows nt/i.test(t)?`windows`:/mac/i.test(n)||/mac os x/i.test(t)?`macos`:/linux|x11/i.test(n+t)?/aarch64|armv\d/i.test((e.platform??``)+t)?`unknown`:`linux`:`unknown`}(navigator);H.dataset.os=e;for(let t of G(`[data-get]`)){let n=JSON.parse(t.dataset.get||`{}`)[e];if(!n)continue;t.href=n.href,t.setAttribute(`download`,``);let r=K(`[data-get-label]`,t);r&&(r.textContent=n.label)}for(let t of G(`[data-os-card]`)){let n=t.dataset.osCard===e;t.classList.toggle(`is-mine`,n),n&&t.parentElement?.prepend(t)}for(let e of G(`[data-copy]`)){let t=e.textContent;e.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(e.dataset.copy)}catch{return}e.textContent=e.dataset.copied??t,setTimeout(()=>e.textContent=t,1800)})}for(let e of G(`[data-share]`))`share`in navigator&&(e.hidden=!1,e.addEventListener(`click`,()=>void navigator.share({title:document.title,url:location.href}).catch(()=>void 0)))}(),function(){let e=H.dataset.lists;e&&(ri??=fetch(`${e}atlas/stable.json`,{cache:`no-cache`}).then(e=>e.ok?e.json():Promise.reject(Error(String(e.status)))).then(e=>({version:e.version,url:e.platforms[`windows-x86_64`].url})).catch(()=>null)).then(e=>{if(!e||!/^https:\/\/github\.com\/[\w./-]+\.exe$/.test(e.url)||!/^[\w.-]+$/.test(e.version))return;let t=t=>t.split(`/`).slice(0,5).join(`/`)===e.url.split(`/`).slice(0,5).join(`/`);for(let n of G(`[data-get]`)){let r=JSON.parse(n.dataset.get||`{}`);r.windows&&n.href===r.windows.href&&t(n.href)&&(n.href=e.url)}let n=K(`[data-live-file=windows]`);if(!n||n.href===e.url||!t(n.href))return;n.href=e.url;let r=n.closest(`[data-os-card]`);for(let t of G(`[data-live-version]`,r))t.textContent=t.dataset.liveVersion.replace(`{v}`,e.version);for(let e of G(`[data-live-known]`,r))e.hidden=!0;let i=K(`[data-live-page]`,r);i&&(i.href=i.href.replace(/[^/]+$/,`atlas-v${e.version}`))})}(),function(){let e=e=>/^[a-z0-9]{8,32}$/.test(e?.code??``)&&/^\w{1,16}$/.test(e?.who??``)&&Number(e?.until)>Date.now(),t=new URLSearchParams(location.hash.slice(1)),n=K(`[data-invited]`),r={code:t.get(`freund`),who:t.get(`von`),until:Date.now()+6048e5};try{e(r)&&n?localStorage.setItem(`friend`,JSON.stringify(r)):r=JSON.parse(localStorage.getItem(`friend`)??`null`),r&&!e(r)&&localStorage.removeItem(`friend`)}catch{}n&&e(r)&&(K(`[data-invited-who]`,n).textContent=r.who,K(`[data-invited-accept]`,n).href=`kairos://friend/${r.code}`,n.hidden=!1)}(),function(){for(let e of G(`[data-shots]`)){let t=G(`[role=tab]`,e),n=G(`[role=tabpanel]`,e),r=(e,r=!1)=>{t.forEach((t,n)=>{t.setAttribute(`aria-selected`,String(n===e)),t.tabIndex=n===e?0:-1}),n.forEach((t,n)=>{t.classList.toggle(`is-on`,n===e),t.toggleAttribute(`inert`,n!==e)}),r&&t[e]?.focus()};t.forEach((e,n)=>{e.addEventListener(`click`,()=>r(n)),e.addEventListener(`keydown`,e=>{let i={ArrowDown:n+1,ArrowRight:n+1,ArrowUp:n-1,ArrowLeft:n-1,Home:0,End:t.length-1}[e.key];i!==void 0&&(e.preventDefault(),r((i+t.length)%t.length,!0))})})}}(),function(){let e=K(`[data-zoom-view]`);if(e){for(let t of G(`[data-zoom]`))t.addEventListener(`click`,()=>{let n=K(`picture`,t)?.cloneNode(!0);if(n){for(let e of G(`img, source`,n))e.sizes=`100vw`;K(`picture`,e)?.remove(),e.prepend(n),e.showModal()}});e.addEventListener(`click`,()=>e.close())}}(),function(){let e=G(`[data-palette]`),t=()=>e.forEach(e=>e.setAttribute(`aria-pressed`,String(Number(e.dataset.palette)===(U?.palette??0))));for(let n of e)n.addEventListener(`click`,()=>{U?.setPalette(Number(n.dataset.palette)),t()});t()}(),function(){for(let e of G(`[data-cloud]`)){let t=K(`[data-cloud-about]`,e),n=e=>{let n=e.target.closest(`[data-about]`);n&&t&&(t.textContent=`${n.textContent}: ${n.dataset.about}`)};e.addEventListener(`pointerover`,n),e.addEventListener(`focusin`,n)}}(),function(){let e=K(`[data-features]`),t=K(`[data-search]`);if(!e||!t)return;let n=G(`[data-feature]`,e).map(e=>({el:e,words:ur(e.dataset.feature),category:e.dataset.category})),r=G(`[data-group]`,e),i=G(`[data-chip]`),a=K(`[data-count]`),o=K(`[data-none]`),s=``,c=t.closest(`.tools`),l=K(`.chips`,c),u=()=>{let t=[c,l].map(e=>e.getBoundingClientRect()).find(e=>e.height>0).bottom+8,n=e.getBoundingClientRect().top;n<t&&scrollBy({top:n-t,behavior:`instant`})},d=()=>{let e=0,c=new Set;for(let r of n){let n=(!s||r.category===s)&&dr(r.words,t.value);r.el.hidden=!n,n&&(e++,c.add(r.category))}for(let e of r)e.hidden=!c.has(e.dataset.group);a&&(a.textContent=(e===1?a.dataset.one:a.dataset.many).replace(`{n}`,String(e))),o&&(o.hidden=e>0),i.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.chip===s)));let l=new URLSearchParams;t.value.trim()&&l.set(`q`,t.value.trim()),s&&l.set(`k`,s),history.replaceState(history.state,``,location.pathname+(l.size?`?${l}`:``)+location.hash)},f=new URLSearchParams(location.search);t.value=f.get(`q`)??``;let p=f.get(`k`)??``;i.some(e=>e.dataset.chip===p)&&(s=p),t.addEventListener(`input`,()=>{d(),u()});for(let e of i)e.addEventListener(`click`,()=>{s=e.dataset.chip===s?``:e.dataset.chip,d(),u()});K(`[data-reset]`)?.addEventListener(`click`,()=>{t.value=``,s=``,d(),t.focus()}),d(),function(e,t){let n=new IntersectionObserver(e=>{for(let n of e)if(n.isIntersecting)for(let e of t){let t=e.dataset.chip===n.target.dataset.group;e.toggleAttribute(`data-here`,t);let r=e.parentElement;t&&r.scrollWidth>r.clientWidth&&r.scrollTo({left:e.offsetLeft-(r.clientWidth-e.offsetWidth)/2,behavior:U?.moving?`smooth`:`auto`})}},{rootMargin:`-25% 0px -74% 0px`});e.forEach(e=>n.observe(e))}(r,i);let m=(parseFloat(getComputedStyle(c).top)||0)+1;new IntersectionObserver(([e])=>c.toggleAttribute(`data-stuck`,e.boundingClientRect.top<=m),{rootMargin:`${-m}px 0px 0px`,threshold:[1]}).observe(c)}(),J(),K(`[data-motion-toggle]`)?.addEventListener(`click`,()=>{if(!U)return;let e=!U.moving;U.setMotion(e),W?.setMotion(e),e?delete H.dataset.motion:H.dataset.motion=`off`;try{e?localStorage.removeItem(ei):localStorage.setItem(ei,`off`)}catch{}J()}),function(){for(let e of G(`[data-film]`))e.addEventListener(`click`,()=>void ii(e));$()}(),ni(),clearTimeout(q),q=window.setTimeout(ti,2500)}),document.addEventListener(`astro:before-swap`,e=>{let t=e.newDocument.documentElement;for(let e of[`sky`,`motion`,`skyReason`,`globe`]){let n=H.dataset[e];n!==void 0&&(t.dataset[e]=n)}t.classList.add(`js`),t.style.cssText=H.style.cssText});var q=0;function ti(){let e=navigator.connection?.saveData,t=K(`main img[loading=lazy]`);t&&!e&&H.dataset.os!==`phone`&&(t.loading=`eager`,t.decode().catch(()=>void 0).then(()=>{q=window.setTimeout(ti,80)}))}var ni=()=>K(`[data-top]`)?.toggleAttribute(`data-scrolled`,scrollY>24);addEventListener(`scroll`,ni,{passive:!0}),addEventListener(`pointermove`,e=>{let t=e.target?.closest?.(`.btn`);if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--mx`,`${e.clientX-n.left}px`),t.style.setProperty(`--my`,`${e.clientY-n.top}px`)},{passive:!0});var ri=null;function J(){let e=K(`[data-motion-toggle]`);e&&(e.hidden=H.dataset.sky===`still`,e.textContent=(U?.moving?e.dataset.off:e.dataset.on)??``)}addEventListener(`sky:still`,J),addEventListener(`sky:live`,J);var Y=!1,X=!1,Z=!1,Q=()=>new Promise(requestAnimationFrame);async function ii(e){if(Y||X||!U||U.state!==`live`)return;let t=K(`[data-film-label]`,e)??e,n=t.textContent,r=document.body,i=!U.moving;X=!0,t.textContent=e.dataset.loading??n,e.setAttribute(`aria-busy`,`true`);try{i&&U.setMotion(!0),Y=await U.play(!0,()=>!Z&&document.body===r)}finally{X=!1,t.textContent=n,e.removeAttribute(`aria-busy`)}if(Y){let t=G(`main, .top, .foot`),n=scrollY;for(let e of t)e.inert=!0;for(W?.rest(!0),await Q(),await Q(),K(`[data-film-skip]`)?.focus({preventScroll:!0});U.state===`film`;)await Q();Y=!1,W?.rest(!1);for(let e of t)e.inert=!1;document.body===r&&(scrollTo({top:n,behavior:`instant`}),e.focus({preventScroll:!0}))}i&&U.setMotion(!1),$()}document.addEventListener(`astro:before-preparation`,()=>{Z=!0,U?.stopFilm()}),addEventListener(`pageshow`,e=>{e.persisted&&(Z=!1)}),addEventListener(`sky:still`,$),addEventListener(`film:quiet`,$);function $(){let e=K(`[data-sound]`);e&&(e.hidden=!U?.film.playing,e.onclick=()=>{U?.film.silence(),e.hidden=!0})}var ai=e=>e instanceof KeyboardEvent&&(e.ctrlKey||e.metaKey||e.altKey||/^(Tab|Shift|Control|Alt|Meta|F\d+)$/.test(e.key));for(let e of[`keydown`,`pointerdown`])addEventListener(e,e=>{Y&&!ai(e)&&(e.preventDefault(),U?.film.skip())},{capture:!0});document.addEventListener(`visibilitychange`,()=>{document.hidden&&!Y&&(U?.film.silence(),$())});export{I as i,n,t as r,z as t};