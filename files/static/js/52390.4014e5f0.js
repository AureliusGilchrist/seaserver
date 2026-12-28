"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["52390"],{28069(t,e,a){a.d(e,{$:()=>n});var o=a(15862),i=a(59001),s=a(96356);let l=()=>({url:"",state:"none",picture:null}),r=t=>{let e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)},h=1e3/60;class n{take(t){"look"===t.t?(this.look=t.look,this.lightUp=t.lightUp,this.hue=t.hue):"size"===t.t?(this.size.w=Math.max(1,t.w),this.size.h=Math.max(1,t.h)):"art"===t.t?(this.want={now:t.now,next:t.next},this.fetch()):"mouse"===t.t?this.mouse=[t.x,t.y]:"done"===t.t?this.done=!0:"again"===t.t?(this.age=[0,0],this.shot[this.front]=++this.shots,this.since=this.prog=0,this.done=!1):this.go(t.on,!!t.fresh)}free(){var t;clearTimeout(this.timer),this.up=!1,null==(t=this.wall)||t.free(),this.wall=null}go(t,e){clearTimeout(this.timer),t&&this.done&&(this.since=this.prog=0),t&&(this.done=!1),t&&(e||!this.up)&&(this.time=this.since=this.prog=0,this.told=!1,this.age=[0,0],this.lit=1,this.head=[{at:this.mouse[0],v:0},{at:this.mouse[1],v:0}]);let a=this.up;if(this.up=t,!t){a&&this.ready()&&(this.shots++,this.still());return}this.last=performance.now(),this.fetch(),this.frame()}fetch(){let{now:t,next:e}=this.want,a=this.slots[this.front],o=1-this.front;t&&a.url!==t.url&&this.slots[o].url!==t.url&&0===this.mix?this.load(o,t):e&&a.url===(null==t?void 0:t.url)&&"coming"!==a.state&&this.slots[o].url!==e.url&&0===this.mix&&this.load(o,e)}load(t,e){let a={url:e.url,state:"coming",picture:null};this.slots[t]=a,(async()=>{let t=await fetch(e.url,{headers:e.headers,credentials:"same-origin"});if(!t.ok)throw Error(`${t.status}`);return(0,s.Nw)(await createImageBitmap(await t.blob()),this.most)})().then(e=>{this.slots[t]!==a||(a.picture=e,a.state="there",this.ready()&&(this.hand(t),this.up||this.still()))},()=>{a.state="lost"}).then(()=>this.fetch())}hand(t){let e=this.slots[t];e.picture&&this.wall&&(this.wall.picture(+(t!==this.front),e.picture),e.picture.image instanceof ImageBitmap&&e.picture.image.close(),e.picture=null)}ready(){if(this.wall||this.dead)return!this.dead;try{if(this.wall=(0,s.VB)(this.canvas),!this.wall)throw Error("no WebGL 2")}catch(t){this.dead=!0,this.say({t:"broken",why:String((null==t?void 0:t.message)??t)})}return!this.dead}still(){let t=1-this.front;this.want.now&&this.slots[t].url===this.want.now.url&&"there"===this.slots[t].state&&this.swap(),this.time=this.since=this.prog=0,this.age=[0,0],this.shot[this.front]=this.shots,this.lit=1,this.look&&this.paint(this.look)}swap(){this.wall.swap(),this.front=1-this.front,this.mix=0,this.fetch()}pictures(t,e){let a=1-this.front,o=this.slots[this.front];this.mix>0?(this.mix+=t/Math.max(e.fade,.1),this.mix>=1&&this.swap()):this.want.now&&o.url!==this.want.now.url&&this.slots[a].url===this.want.now.url&&"there"===this.slots[a].state&&(this.age[a]=0,this.shot[a]=++this.shots,"there"===o.state?this.mix=1e-4:(this.time>.15&&(this.lit=0),this.swap())),this.lit=Math.min(1,this.lit+t/Math.max(this.lightUp,.6)),this.age[this.front]+=t,this.mix>0&&(this.age[1-this.front]+=t)}paint(t){let e=Math.max(1,Math.round(this.size.w*this.size.scale)),a=Math.max(1,Math.round(this.size.h*this.size.scale));(this.canvas.width!==e||this.canvas.height!==a)&&(this.canvas.width=e,this.canvas.height=a);let o=this.lightUp>0?r(this.time/this.lightUp):1;this.wall.draw((0,s.l)(t,{time:this.time,age:this.age[this.front],ageNext:this.age[1-this.front],shot:this.shot[this.front],shotNext:this.shot[1-this.front],shown:1,prog:this.prog,mix:this.mix,light:t.wall?Math.min(o,r(this.lit)):0,mx:this.head[0].at,my:this.head[1].at,hue:this.hue,height:a}))}pace(t){this.slow=t>26&&t<400?this.slow+1:Math.max(0,this.slow-.34),this.slow<12||this.size.scale<=.4||(this.slow=0,this.size.scale*=.72)}constructor(t,e,a){(0,o._)(this,"canvas",void 0),(0,o._)(this,"most",void 0),(0,o._)(this,"say",void 0),(0,o._)(this,"look",void 0),(0,o._)(this,"lightUp",void 0),(0,o._)(this,"hue",void 0),(0,o._)(this,"wall",void 0),(0,o._)(this,"slots",void 0),(0,o._)(this,"want",void 0),(0,o._)(this,"front",void 0),(0,o._)(this,"mix",void 0),(0,o._)(this,"lit",void 0),(0,o._)(this,"age",void 0),(0,o._)(this,"shot",void 0),(0,o._)(this,"shots",void 0),(0,o._)(this,"time",void 0),(0,o._)(this,"since",void 0),(0,o._)(this,"prog",void 0),(0,o._)(this,"done",void 0),(0,o._)(this,"up",void 0),(0,o._)(this,"told",void 0),(0,o._)(this,"mouse",void 0),(0,o._)(this,"head",void 0),(0,o._)(this,"last",void 0),(0,o._)(this,"timer",void 0),(0,o._)(this,"dead",void 0),(0,o._)(this,"size",void 0),(0,o._)(this,"slow",void 0),(0,o._)(this,"frame",void 0),this.canvas=t,this.most=e,this.say=a,this.look=null,this.lightUp=0,this.hue=[.33,.24,.92],this.wall=null,this.slots=[l(),l()],this.want={now:null,next:null},this.front=0,this.mix=0,this.lit=1,this.age=[0,0],this.shot=[0,0],this.shots=0,this.time=0,this.since=0,this.prog=0,this.done=!1,this.up=!1,this.told=!1,this.mouse=[0,0],this.head=[{at:0,v:0},{at:0,v:0}],this.last=0,this.timer=0,this.dead=!1,this.size={w:1,h:1,scale:1},this.slow=0,this.frame=()=>{if(!this.up)return;let t=performance.now(),e=this.look,a=t-this.last,o=Math.min(.1,a/1e3);if(this.last=t,e&&this.ready()){for(let t of[0,1])this.slots[t].picture&&this.hand(t);this.time+=o,this.since+=o,this.pace(a),this.pictures(o,e),this.head=[(0,i.zk)(this.head[0],e.parallax>0?this.mouse[0]:0,o,e.softness),(0,i.zk)(this.head[1],e.parallax>0?this.mouse[1]:0,o,e.softness)],this.prog=this.done?Math.min(1,this.prog+o/.12):Math.max(this.prog,.93*(1-Math.exp(-this.since/1.6))),this.paint(e),this.told||(this.told=!0,this.say({t:"shown"})),this.timer=setTimeout(this.frame,Math.max(1,h-(performance.now()-t)))}}}}},96356(t,e,a){a.d(e,{Nw:()=>h,VB:()=>n,l:()=>r});var o=a(59001),i=a(94406);let s=["Time","Shown","Prog","Mix","Light","Blur","Dim","Vignette","VignetteSize","Glow","GlowScale","GlowSpeed","GlowNoise","GlowNoiseSpeed","GlowNoiseScale","Scan","ScanSize","ScanSpeed","Grain","GrainSpeed","GrainSize","Beams","BeamsSpeed","BeamsSpread","Leaks","LeaksSpeed","Halftone","HalftoneSize","Fringe","Dust","DustSpeed","Tint","Shade","Bar","BarSize","BarGlow","Bend","Level"],l={ViewA:3,ViewB:3,Lean:2,Hue:3,Tone:3};function r(t,e){let a=(0,o.AY)(t.parallax),i=(t.follow?-1:1)*.05*t.parallax,s=function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,s=(0,o.du)(t,Math.max(e,0),i);return[s.x,s.y,s.scale*a]};return{Time:e.time,Shown:e.shown,Prog:e.prog,Mix:e.mix,Light:e.light,ViewA:s(e.age,e.shot),ViewB:s(e.ageNext,e.shotNext),Lean:[e.mx*i,e.my*i],Bend:t.curve,Level:t.level,Hue:e.hue,Tone:[t.exposure,t.saturation,t.contrast],Blur:t.blur*e.height/1080,Dim:t.dim,Vignette:t.vignette,VignetteSize:t.vignetteSize,Glow:t.glow,GlowScale:t.glowScale,GlowSpeed:t.glowSpeed,GlowNoise:t.glowNoise,GlowNoiseSpeed:t.glowNoiseSpeed,GlowNoiseScale:t.glowNoiseScale,Scan:t.scanlines,ScanSize:t.scanlinesSize,ScanSpeed:t.scanlinesSpeed,Grain:t.grain,GrainSpeed:t.grainSpeed,GrainSize:t.grainSize,Beams:t.sunbeams,BeamsSpeed:t.sunbeamsSpeed,BeamsSpread:t.sunbeamsSpread,Leaks:t.leaks,LeaksSpeed:t.leaksSpeed,Halftone:t.halftone,HalftoneSize:t.halftoneSize,Fringe:t.chromatic,Dust:t.dust,DustSpeed:t.dustSpeed,Tint:t.tint,Shade:t.shade,Bar:o.tL.indexOf(t.bar),BarSize:t.barSize,BarGlow:t.barGlow}}async function h(t,e){let a="naturalWidth"in t?t.naturalWidth:t.width,o="naturalHeight"in t?t.naturalHeight:t.height,i=Math.min(1,e/Math.max(a,o)),s=Math.max(1,Math.round(a*i)),l=Math.max(1,Math.round(o*i)),r=Math.min(s,192),h=Math.max(Math.round(l*r/s),4),n=("u"<typeof document?new OffscreenCanvas(r,h):Object.assign(document.createElement("canvas"),{width:r,height:h})).getContext("2d",{willReadFrequently:!0});if(!n)throw Error("no canvas");n.imageSmoothingQuality="high",n.drawImage(t,0,0,r,h);let f=function(t,e,a){let o=e*a,i=new Float32Array(o),s=new Float32Array(o),l=new Float32Array(o),r=new Float32Array(o),h=(t,i)=>{let s=new Float32Array(o);for(let o=0;o<a;o++)for(let a=0;a<e;a++){let l=Math.max(a-i,0),r=Math.min(a+i,e-1),h=0;for(let a=l;a<=r;a++)h+=t[o*e+a];s[o*e+a]=h/(r-l+1)}for(let o=0;o<a;o++)for(let l=0;l<e;l++){let r=Math.max(o-i,0),h=Math.min(o+i,a-1),n=0;for(let t=r;t<=h;t++)n+=s[t*e+l];t[o*e+l]=n/(h-r+1)}};for(let e=0;e<o;e++){let a=t[4*e]/255,o=t[4*e+1]/255,l=t[4*e+2]/255;i[e]=.2126*a+.7152*o+.0722*l,s[e]=Math.max(a,o,l)-Math.min(a,o,l)}for(let t=1;t<a-1;t++)for(let a=1;a<e-1;a++){let o=t*e+a;l[o]=Math.abs(4*i[o]-i[o-1]-i[o+1]-i[o-e]-i[o+e])}h(l,5);let n=Math.max(Float32Array.from(l).sort()[Math.floor(.95*o)]??0,1e-4);for(let t=0;t<a;t++)for(let o=0;o<e;o++){let h=t*e+o,f=t/Math.max(a-1,1),d=Math.max(1-1.6*Math.hypot(o/Math.max(e-1,1)-.5,f-.55),0),m=(1-f)**2*Math.min(Math.max((i[h]-.55)/.3,0),1)*Math.max(1-2*s[h],0);r[h]=.5*f+.3*Math.min(l[h]/n,1)+.25*s[h]*d-.3*m}h(r,8),h(r,8);let f=1/0,d=-1/0;for(let t of r)f=Math.min(f,t),d=Math.max(d,t);return{px:Uint8Array.from(r,t=>255*Math.min(Math.max((t-f)/Math.max(d-f,1e-4),0),1)),w:e,h:a}}(n.getImageData(0,0,r,h).data,r,h);return{image:i<1?await createImageBitmap(t,{resizeWidth:s,resizeHeight:l,resizeQuality:"high"}):t,w:s,h:l,depth:f}}function n(t){let e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:e,powerPreference:"high-performance"});if(!a)return null;let o=(t,e)=>{let o=a.createShader(t);return a.shaderSource(o,e),a.compileShader(o),o},r=a.createProgram();for(let t of[o(a.VERTEX_SHADER,"#version 300 es\nout vec2 uv; void main(){ vec2 a = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0; uv = vec2(a.x, 1.0 - a.y); gl_Position = vec4(a * 2.0 - 1.0, 0, 1); }"),o(a.FRAGMENT_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define float2 vec2
#define float3 vec3
#define float4 vec4
#define lerp mix
#define frac fract
#define atan2 atan
#define saturate(x) clamp(x, 0.0, 1.0)
uniform sampler2D TA, TB; uniform vec2 uWin;
${s.map(t=>`uniform float u${t};`).join("")}${Object.entries(l).map(t=>{let[e,a]=t;return`uniform vec${a} u${e};`}).join("")}
#define LW_A(uv, l) textureLod(TA, uv, l)
#define LW_B(uv, l) textureLod(TB, uv, l)
#define LW_SIZE_A vec2(textureSize(TA, 0))
#define LW_SIZE_B vec2(textureSize(TB, 0))
${i.I.replace(/#pragma once/,"").replace(/LwLuma\(C\)\.xxx/g,"vec3(LwLuma(C))")}
in vec2 uv; out vec4 col;
vec3 enc(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() { FSdLoadWall W; W.Win = uWin; W.SvPos = vec2(gl_FragCoord.x, uWin.y - gl_FragCoord.y); ${[...s,...Object.keys(l)].map(t=>`W.${t} = u${t};`).join(" ")}
 vec4 c = SdLoadWall(W, uv); float a = clamp(c.a, 0.0, 1.0); col = vec4(enc(clamp(c.rgb / max(a, 1e-4), 0.0, 1.0)) * a, a); }`)])a.attachShader(r,t);if(a.linkProgram(r),!a.getProgramParameter(r,a.LINK_STATUS)){let t=(a.getAttachedShaders(r)??[]).map(t=>a.getShaderInfoLog(t)).join("\n");throw Error(`the loading screen's shader: ${t||a.getProgramInfoLog(r)}`.slice(0,2e3))}a.useProgram(r),a.bindVertexArray(a.createVertexArray());let h=new Map,n=t=>(h.has(t)||h.set(t,a.getUniformLocation(r,t)),h.get(t));for(let[t,e]of["TA","TB"].entries())a.uniform1i(n(e),t);let f=()=>{let t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),t},d=[f(),f()];return{gl:a,picture(t,e){a.deleteTexture(d[t]),a.activeTexture(a.TEXTURE0);let o=(t=>{let e=a.createTexture();for(let o of(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,t),[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T]))a.texParameteri(a.TEXTURE_2D,o,a.CLAMP_TO_EDGE);return e})(a.LINEAR_MIPMAP_LINEAR);a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.SRGB8_ALPHA8,a.RGBA,a.UNSIGNED_BYTE,e.image),a.generateMipmap(a.TEXTURE_2D),d[t]=o},swap(){d=[d[1],d[0]]},draw(e){for(let[e,o]of(a.viewport(0,0,t.width,t.height),a.uniform2f(n("uWin"),t.width,t.height),d.entries()))a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,o);for(let t of s)a.uniform1f(n(`u${t}`),e[t]);for(let t of Object.keys(l))2===l[t]?a.uniform2fv(n(`u${t}`),e[t]):a.uniform3fv(n(`u${t}`),e[t]);a.drawArrays(a.TRIANGLES,0,3)},free:()=>{var t;return null==(t=a.getExtension("WEBGL_lose_context"))?void 0:t.loseContext()}}}},94406(t,e,a){a.d(e,{I:()=>o});let o=String.raw`// The loading screens' picture (the user, 2026-12-25: "make the loading screen MUCH higher quality, and HEAVILY customizable please, along with a dynamic
// wallpaper image in the background, please.  -- with parallax only on that wallpaper"): a wallpaper over the whole window that moves slowly and pans with
// the pointer, on a slight curve (the user, 2026-12-26: "please no longer make the background 3d, but sitll add the parallax; make it slightly curved"), every effect the app's own wallpaper has, dust in the air, and the line that says how far it is. What moves and how far is worked out
// in Scene/SenshiLoadWall.cpp; the look comes from the page (seanime-web/src/lib/page-load/load-look.ts).
//
// Nothing in it blinks. In photosensitive mode the page sends a look whose lights and grain stand still or move slowly (load-look.ts calmLook).
//
// The same text is what Scripts/load-wall/show.mjs draws with (WebGL), so: float2 / lerp / frac / saturate only, no casts, no "const" that isn't one, no
// matrices. Who includes it says where the pictures come from (l: the mip; linear colours):
//   LW_A(Uv, L)  LW_B(Uv, L)  the picture that is up, and the one that takes its place
//   LW_SIZE_A  LW_SIZE_B      their sizes (px)
#pragma once

struct FSdLoadWall
{
	float2 Win;      // the window (px)
	float2 SvPos;    // this pixel
	float Time;      // s
	float Shown;     // how much of the screen is there, 0..1
	float Prog;      // how far it is, 0..1
	float Mix;       // from the first picture to the second, 0..1
	float Light;     // the picture comes up out of the dark, 0..1
	float3 ViewA;    // the middle of what is seen of it (0..1 of what can be seen), and how much of it (1: all, less: nearer)
	float3 ViewB;
	float2 Lean;     // how far it has gone from the pointer (of the window)
	float Bend;      // how much it curves round the viewer, 0 flat .. 1
	float3 Hue;      // the theme's colour (Tint); never the bar's
	float3 Tone;     // exposure, saturation, contrast
	float Level;     // a bright picture is let down and a dark one lifted to about the same light, 0..1
	float Blur;      // px
	float Dim, Vignette, VignetteSize;
	float Glow, GlowScale, GlowSpeed;
	float GlowNoise, GlowNoiseSpeed, GlowNoiseScale;
	float Scan, ScanSize, ScanSpeed;
	float Grain, GrainSpeed, GrainSize;
	float Beams, BeamsSpeed, BeamsSpread;
	float Leaks, LeaksSpeed;
	float Halftone, HalftoneSize;
	float Fringe;
	float Dust, DustSpeed;
	float Tint;      // the theme's colour in the dark parts
	float Shade;     // darker under the words
	float Bar;       // 0 none (the settings' small pictures), 1 the line at the foot
	float BarSize, BarGlow;
	// Where LW_TITLE is defined (the start's own screen): the title's letters in steel (SenshiLoadTitle.ush). TitleOn 0: none.
	float4 TitleAt;  // the middle of their picture (of the window), a capital's height (of the window's), and the same of the picture's
	float4 TitleOn;  // from where to where the letters go (of the picture), how far the loading is in them, how far they have come out of the dark
	float3 TitleDo;  // how hot, how many sparks, 1: photosensitive mode
};

float LwLuma(float3 C) { return dot(C, float3(0.2126, 0.7152, 0.0722)); }

float LwHash(float2 P)
{
	float3 Q = frac(float3(P.x, P.y, P.x) * 0.1031);
	Q += dot(Q, Q.yzx + 33.33);
	return frac((Q.x + Q.y) * Q.z);
}

float2 LwHash2(float2 P)
{
	float3 Q = frac(float3(P.x, P.y, P.x) * float3(0.1031, 0.1030, 0.0973));
	Q += dot(Q, Q.yzx + 33.33);
	return frac((Q.xx + Q.yz) * Q.zy);
}

// Smooth noise, 0..1.
float LwNoise(float2 P)
{
	float2 I = floor(P), F = frac(P);
	F = F * F * (3.0 - 2.0 * F);
	return lerp(lerp(LwHash(I), LwHash(I + float2(1.0, 0.0)), F.x), lerp(LwHash(I + float2(0.0, 1.0)), LwHash(I + float2(1.0, 1.0)), F.x), F.y);
}

// Dealt evenly round the middle, K of N, 0..1 far.
float2 LwSpiral(float K, float N, float Turn)
{
	float A = K * 2.3999632 + Turn;
	return float2(cos(A), sin(A)) * sqrt((K + 0.5) / N);
}

float4 LwTap(bool B, float2 Uv, float L)
{
	Uv = saturate(Uv);
	return B ? LW_B(Uv, L) : LW_A(Uv, L);
}

// Larger than its own pixels a picture is soft: five taps that keep its edges (Catmull-Rom, its corners left out).
float3 LwSharp(bool B, float2 Uv, float2 Size)
{
	float2 P = Uv * Size, C = floor(P - 0.5) + 0.5, F = P - C;
	float2 W0 = F * (-0.5 + F * (1.0 - 0.5 * F)), W1 = 1.0 + F * F * (-2.5 + 1.5 * F), W2 = F * (0.5 + F * (2.0 - 1.5 * F)), W3 = F * F * (-0.5 + 0.5 * F);
	float2 W12 = W1 + W2, T0 = (C - 1.0) / Size, T3 = (C + 2.0) / Size, T12 = (C + W2 / W12) / Size;
	float3 S = LwTap(B, T12, 0.0).rgb * (W12.x * W12.y);
	S += LwTap(B, float2(T0.x, T12.y), 0.0).rgb * (W0.x * W12.y) + LwTap(B, float2(T3.x, T12.y), 0.0).rgb * (W3.x * W12.y);
	S += LwTap(B, float2(T12.x, T0.y), 0.0).rgb * (W12.x * W0.y) + LwTap(B, float2(T12.x, T3.y), 0.0).rgb * (W12.x * W3.y);
	return max(S / (W12.x * W12.y + (W0.x + W3.x) * W12.y + W12.x * (W0.y + W3.y)), float3(0.0, 0.0, 0.0));
}

// Where a picture lies: how much of it the window shows, and how much of the window it covers itself. One of about the window's shape covers it; a banner or a
// poster would have to be blown up out of all proportion, so it is as large as it can be and melts into a blur of itself.
#define LW_MOST_CROP 1.75
void LwFit(float2 Size, float Asp, out float2 Vis, out float2 Box)
{
	float K = (Size.x / Size.y) / Asp;
	Box = float2(1.0, 1.0);
	if (K > LW_MOST_CROP) Box.y = LW_MOST_CROP / K;
	if (K < 1.0 / LW_MOST_CROP) Box.x = K * LW_MOST_CROP;
	float Now = K * Box.y / Box.x;
	Vis = Now > 1.0 ? float2(1.0 / Now, 1.0) : float2(1.0, Now);
}

float3 LwEven(float3 C, float2 Even)
{
	return C * Even.x * pow(max(LwLuma(C), 0.0008), Even.y);
}

// The dark, wide blur of a picture: what is round a banner, and what the light in the air is made of.
float3 LwGround(bool B, float2 Uv, float2 Size, float2 Vis)
{
	float L = max(log2(max(Size.x * Vis.x, 1.0) / 24.0), 0.0);
	float2 Step = exp2(L) / Size;
	float3 S = float3(0.0, 0.0, 0.0);
	for (int K = 0; K < 6; ++K) S += LwTap(B, Uv + LwSpiral(float(K), 6.0, 0.0) * Step * 1.5, L).rgb;
	return S / 6.0;
}

// One picture with what belongs to it: its curve, its blur, its light. Out: how bright it is round here (the glow, the shafts and the dust are lit by it).
float3 LwPicture(FSdLoadWall W, bool B, float2 Uv, out float3 Bloom, out float3 Air)
{
	float2 Size = B ? LW_SIZE_B : LW_SIZE_A;
	Size = max(Size, float2(1.0, 1.0));
	float Asp = W.Win.x / W.Win.y;
	float3 View = B ? W.ViewB : W.ViewA;
	float2 Vis, Box;
	LwFit(Size, Asp, Vis, Box);
	// It lies on the inside of a wide curve: towards the window's sides it is nearer, so a little larger, and what is level bows away from the middle. What is seen
	// of it is never more than on a flat one, so its edges stay out of sight.
	float2 Off0 = Uv - 0.5;
	if (W.Bend > 0.004)
	{
		float Th = W.Bend * 0.75, X = 2.0 * Off0.x * Th;
		Off0 = float2(atan(X) / (2.0 * Th), Off0.y / sqrt(1.0 + X * X));
	}
	Uv = Off0 + 0.5;
	// In the picture: the middle of what is seen has the room that the crop leaves.
	float2 Seen = Vis * View.z, Mid = clamp(lerp(Seen * 0.5, 1.0 - Seen * 0.5, View.xy) + W.Lean * Seen, Seen * 0.5, 1.0 - Seen * 0.5);
	float2 On = Mid + (Uv - 0.5) / Box * Seen;
	float Px = Seen.x / (Box.x * W.Win.x);

	float Lod = log2(max(Size.x * Px, 1e-4));
	// (Its middle tones go down or up, its lights stay lights: only scaled, a white sky was a grey one.)
	float Mean = max(LwLuma(LwTap(B, float2(0.5, 0.5), 14.0).rgb), 0.01);
	float2 Even = float2(lerp(1.0, clamp(sqrt(0.24 / Mean), 0.72, 1.35), W.Level), W.Level * clamp(log2(Mean / 0.15) * 0.42, -0.15, 0.75));
	float3 C;
	if (W.Blur > 0.5)
	{
		// A wide blur out of a smaller copy, sixteen taps round, no two neighbours the same turn.
		float R = W.Blur * Px, Bl = max(log2(max(R * Size.x * 0.55, 1.0)), max(Lod, 0.0)), Turn = LwHash(W.SvPos) * 0.5;
		C = float3(0.0, 0.0, 0.0);
		for (int K = 0; K < 16; ++K) C += LwTap(B, On + LwSpiral(float(K), 16.0, Turn) * R * float2(1.0, Size.x / Size.y), Bl).rgb;
		C /= 16.0;
	}
	else
	{
		C = Lod < -0.05 ? LwSharp(B, On, Size) : LwTap(B, On, max(Lod, 0.0)).rgb;
	}
	if (W.Fringe > 0.001)
	{
		// A lens bends red and blue a little differently, more towards its rim.
		float2 Off = (Uv - 0.5) * dot(Uv - 0.5, Uv - 0.5) * W.Fringe * 0.05 * Seen / Box;
		float Fl = max(Lod, W.Blur > 0.5 ? log2(max(W.Blur * Px * Size.x * 0.55, 1.0)) : 0.0);
		C.r = lerp(C.r, LwTap(B, On + Off, Fl).r, 0.9);
		C.b = lerp(C.b, LwTap(B, On - Off, Fl).b, 0.9);
	}

	float3 Ground = LwGround(B, Mid + (Uv - 0.5) * Seen * 0.92, Size, Vis);
	if (Box.x < 0.999 || Box.y < 0.999)
	{
		float2 E = (0.5 - abs(Uv - 0.5) / Box) * Box;
		float2 Soft = Box * float2(Box.x < 0.999 ? 0.3 : 0.0, Box.y < 0.999 ? 0.3 : 0.0);
		float In = (Soft.x > 0.0 ? smoothstep(0.0, Soft.x, E.x) : 1.0) * (Soft.y > 0.0 ? smoothstep(0.0, Soft.y, E.y) : 1.0);
		C = lerp(Ground * 0.45, C, In);
	}

	// What shines in it, wide: out of three smaller copies, so it is soft at any size (the wallpaper's own is eight taps in a ring).
	Bloom = float3(0.0, 0.0, 0.0);
	if (W.Glow > 0.001)
	{
		float Wide = lerp(0.7, 2.4, W.GlowScale);
		for (int J = 0; J < 3; ++J)
		{
			float R = (0.012 + 0.026 * float(J * J)) * Wide, Bl = max(log2(max(R * Seen.x * Size.x * 0.7, 1.0)), 0.0);
			for (int K = 0; K < 6; ++K)
			{
				float3 S = LwTap(B, On + LwSpiral(float(K), 6.0, float(J)) * R * Seen * float2(1.0, Asp) / Box, Bl).rgb;
				S = LwEven(S, Even);
				Bloom += S * smoothstep(0.08, 0.6, max(S.r, max(S.g, S.b)));
			}
		}
		Bloom /= 18.0;
	}
	Air = LwEven(Ground, Even);
	return LwEven(C, Even);
}

// Slow shafts of light from beyond the upper left corner, torn by the air they come through.
float3 LwBeams(FSdLoadWall W, float2 P, float3 Warm)
{
	float2 D = P - float2(-0.12, -0.34);
	float Far = length(D), A = atan2(D.y, D.x), T = W.Time * W.BeamsSpeed;
	float Many = lerp(17.0, 6.0, W.BeamsSpread);
	float R = LwNoise(float2(A * Many + T * 0.05, T * 0.06)) * 0.62 + LwNoise(float2(A * Many * 2.7 - T * 0.04, 7.0 + T * 0.05)) * 0.38;
	R = smoothstep(0.42, 0.88, R);
	float Air = 0.72 + 0.28 * LwNoise(P * 3.1 - float2(T * 0.05, T * 0.02));
	return Warm * R * Air * exp(-Far * 0.85) * smoothstep(0.05, 0.4, Far) * W.Beams * 0.95;
}

// Dust in the light: three depths of it, the near ones large and out of focus, all of it drifting. It does not follow the pointer: only the picture does.
float3 LwDust(FSdLoadWall W, float2 P, float3 Air, float3 Shaft)
{
	float3 Sum = float3(0.0, 0.0, 0.0);
	float T = W.Time * W.DustSpeed, Unit = 1080.0 / W.Win.y;
	for (int K = 0; K < 3; ++K)
	{
		float F = float(K), Cells = 9.0 - 3.0 * F;
		// (Each cell has one, and it never leaves it: no neighbours to look at.)
		float2 Q = P * Cells + float2(T * (0.05 + 0.035 * F) + F * 3.7, -T * (0.022 + 0.02 * F) + F * 9.1);
		float2 Cell = floor(Q), H = LwHash2(Cell + F * 17.0), G = LwHash2(Cell + 41.0 + F * 5.0);
		float Rad = (0.012 + 0.030 * G.x * G.x) * (1.0 + 1.5 * F);
		float2 Go = float2(sin(T * (0.21 + 0.2 * G.x) + H.x * 6.28), cos(T * (0.17 + 0.2 * G.y) + H.y * 6.28)) * 0.12;
		float2 At = 0.27 + 0.46 * H + Go;
		float D = length(frac(Q) - At);
		// A disc of light as a lens makes it: even, its rim a little brighter, soft by its depth.
		float Edge = max(Rad * lerp(0.75, 0.3, F * 0.5), Cells * 1.2 * Unit / 1080.0);
		float Disc = (1.0 - smoothstep(Rad - Edge, Rad + Edge * 0.6, D)) * (0.72 + 0.28 * smoothstep(0.0, Rad, D));
		Sum += Disc * step(0.42, G.y) * (0.35 + 0.65 * H.y) * lerp(1.0, 0.30, F * 0.5) * float3(1.0, 1.0, 1.0);
	}
	float3 Lit = Air / max(max(Air.r, max(Air.g, Air.b)), 0.05);
	return Sum * (lerp(float3(1.0, 0.93, 0.82), Lit, 0.5) * (0.10 + 0.55 * LwLuma(Air)) + Shaft * 1.6) * W.Dust;
}

float LwCapsule(float2 P, float X0, float X1, float R)
{
	return length(float2(P.x - clamp(P.x, X0, X1), P.y)) - R;
}

// How far it is: always this line, always in Senshi Unreal's own red (the user, 2026-12-28: "Please ALWAYS use this red bad at the bottom, in loading
// screens", "Please make the bar on the bottom the default red color it first starts off with"). No theme, preset or setting changes it.
float3 LwBar(FSdLoadWall W, float3 C, float2 Uv, float S)
{
	float2 P = Uv * W.Win;
	// (On a tall, narrow window the margins are its width's.)
	float Side = min(96.0 * S, 0.07 * W.Win.x);
	const float3 Red = float3(0.8, 0.02, 0.05); // SenshiOwnRed
	float3 Hot = lerp(Red, float3(1.0, 1.0, 1.0), 0.45);
	float R = max(lerp(0.7, 4.2, W.BarSize) * S, 0.7);
	float X0 = Side, X1 = W.Win.x - Side;
	float2 Q = float2(P.x, P.y - (W.Win.y - 56.5 * S));
	float Fill = lerp(X0, X1, W.Prog);
	float Track = saturate(0.5 - LwCapsule(Q, X0, X1, R)), Done = saturate(0.5 - LwCapsule(Q, X0, max(Fill, X0), R)) * step(0.002, W.Prog);
	C = lerp(C, C * 0.5 + 0.045, Track);
	// Deeper where it began, brightest at its head.
	C = lerp(C, lerp(Red * 0.55, Hot, pow(saturate((Q.x - X0) / max(Fill - X0, 1.0)), 2.0)), Done);
	float2 H = float2(Q.x - Fill, Q.y);
	float Near = exp(-length(H * float2(H.x > 0.0 ? 1.6 : 0.42, 1.0)) / ((5.0 + R * 1.6) * 1.1));
	float Wide = exp(-length(H * float2(H.x > 0.0 ? 1.0 : 0.35, 1.0)) / (46.0 * S));
	return C + (Hot * Near * 0.8 + Red * Wide * 0.16) * W.BarGlow * smoothstep(0.0, 0.03, W.Prog);
}

// Linear, premultiplied.
float4 SdLoadWall(FSdLoadWall W, float2 Uv)
{
	float S = clamp(W.Win.y / 1080.0, 0.6, 3.0), Asp = W.Win.x / W.Win.y;
	float2 P = float2(Uv.x * Asp, Uv.y);
	float3 Bloom, Air, C = LwPicture(W, false, Uv, Bloom, Air);
	if (W.Mix > 0.0)
	{
		// The next one comes through this one's light first: a lens going from one to the other, not two pictures over each other.
		float3 Bloom2, Air2, C2 = LwPicture(W, true, Uv, Bloom2, Air2);
		float K = smoothstep(0.0, 1.0, saturate(W.Mix * 1.5 - 0.5 * (1.0 - LwLuma(C2) / (LwLuma(C2) + 0.25))));
		C = lerp(C, C2, K);
		Bloom = lerp(Bloom, Bloom2, K);
		Air = lerp(Air, Air2, K);
	}

	// ── The picture's own look: as the wallpaper's (SenshiQuad.ush SdShadeBehind).
	C *= W.Tone.x;
	C = max(lerp(LwLuma(C).xxx, C, W.Tone.y), 0.0);
	C = max((C - 0.18) * W.Tone.z + 0.18, 0.0);
	if (W.Glow > 0.001)
	{
		float Breath = 1.0 + 0.12 * sin(W.Time * W.GlowSpeed * 0.55);
		float Uneven = lerp(1.0, 0.45 + 1.1 * LwNoise(P * 5.0 / max(W.GlowNoiseScale, 0.2) + float2(W.Time * W.GlowNoiseSpeed * 0.16, -W.Time * W.GlowNoiseSpeed * 0.1)), W.GlowNoise);
		float3 Add = 1.0 - exp(-Bloom * W.Tone.x * W.Glow * 1.7 * Breath * Uneven);
		C += Add * (1.0 - saturate(C)) * (1.0 - 0.6 * saturate(LwLuma(C) * 1.6));
	}
	// The theme's colour lies in its dark parts.
	if (W.Tint > 0.001)
	{
		float L = LwLuma(C);
		C = lerp(C, W.Hue * (L * 1.5 + 0.012) + C * 0.25, W.Tint * (1.0 - 0.65 * smoothstep(0.05, 0.6, L)));
	}
	float3 Shaft = float3(0.0, 0.0, 0.0);
	if (W.Beams > 0.001)
	{
		float3 Warm = lerp(float3(1.0, 0.87, 0.66), Air / max(max(Air.r, max(Air.g, Air.b)), 0.05), 0.35);
		Shaft = LwBeams(W, P, Warm);
		C += Shaft * (0.35 + 0.65 * (1.0 - saturate(LwLuma(C))));
	}
	if (W.Leaks > 0.001)
	{
		// Light that got into the camera: a warm one over the upper right corner, a rose one from the lower left, both on the move.
		float T = W.Time * W.LeaksSpeed;
		float2 A = float2(Asp * 1.02 + 0.09 * sin(T * 0.13), -0.03 + 0.10 * cos(T * 0.09)), B = float2(-0.08 + 0.08 * cos(T * 0.10), 0.86 + 0.1 * sin(T * 0.07));
		float2 Da = (P - A) * float2(0.8, 1.35), Db = (P - B) * float2(1.0, 0.8);
		float3 Leak = float3(1.0, 0.42, 0.13) * exp(-2.6 * dot(Da, Da)) + float3(1.0, 0.80, 0.42) * exp(-9.0 * dot(Da, Da)) * 0.7 + float3(0.95, 0.20, 0.42) * exp(-3.8 * dot(Db, Db)) * 0.6;
		C = 1.0 - (1.0 - min(C, 1.0)) * (1.0 - min(Leak * W.Leaks * 1.05, 1.0)) + max(C - 1.0, 0.0);
	}
	if (W.Dust > 0.001) C += LwDust(W, P, Air, Shaft);
	if (W.Halftone > 0.001)
	{
		float Cell = lerp(3.0, 12.0, W.HalftoneSize) * S;
		float2 Q = W.SvPos / Cell;
		float2 F = frac(float2(Q.x * 0.966 - Q.y * 0.259, Q.x * 0.259 + Q.y * 0.966)) - 0.5;
		float L = sqrt(saturate(LwLuma(C))), Aa = 0.9 / Cell;
		C = lerp(C, C * (1.0 - smoothstep(L * 0.74 - Aa, L * 0.74 + Aa, length(F))) * 1.4, W.Halftone * 0.6);
	}
	if (W.Scan > 0.001)
	{
		float High = lerp(2.0, 8.0, W.ScanSize) * S;
		C *= 1.0 - W.Scan * 0.42 * (0.5 + 0.5 * cos((W.SvPos.y / High + W.Time * W.ScanSpeed * 1.5) * 6.2831853));
	}
	// Dark towards the corners, from as far in as its size says.
	float2 V = (Uv - 0.5) * float2(lerp(Asp, 1.0, 0.6), 1.0) * 2.0;
	float Ve = smoothstep(lerp(1.05, 0.12, W.VignetteSize), 1.5, length(V));
	C *= 1.0 - saturate(W.Vignette * 0.95) * Ve;
	C *= 1.0 - W.Dim;

	// Where the words and the line are: the foot, and more of it at the left.
	float2 Lq = float2(Uv.x * Asp * 0.5, 1.0 - Uv.y);
	float Foot = smoothstep(0.55, 1.0, Uv.y);
	C *= 1.0 - W.Shade * (0.94 * Foot * Foot * (1.6 - 0.6 * Foot) + 0.55 * exp(-dot(Lq, Lq) / 0.16) * (1.0 - Foot));
	C *= W.Light;
	if (W.Bar > 0.5) C = LwBar(W, C, Uv, S);

	if (W.Grain > 0.001)
	{
		// Film's: silver in clumps, most seen in the middle tones, another frame of it so many times a second (0: the same one).
		float Frame = floor(W.Time * W.GrainSpeed * 24.0);
		float2 Q = W.SvPos / max(W.GrainSize * S, 1.0) + LwHash2(float2(Frame, 3.0)) * 511.0;
		float N = LwHash(floor(Q)) + LwHash(floor(Q + 91.7)) + LwNoise(Q * 0.6 + 13.0) - 1.5;
		float L = sqrt(saturate(LwLuma(C)));
		C = max(C * (1.0 + N * W.Grain * 0.42 * (1.0 - 0.65 * L)) + N * W.Grain * 0.0016, 0.0);
	}
	// (So that no dark sky shows its steps.)
	C += (LwHash(W.SvPos + 7.0) - 0.5) * (0.0004 + 0.0045 * sqrt(max(C, 0.0)));
	float A = smoothstep(0.0, 1.0, W.Shown);
	return float4(clamp(C, 0.0, 1.5) * A, A);
}
`}}]);