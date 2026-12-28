(()=>{"use strict";var e,t,a,o,l,i={75196(e,t,a){let o=(e,t,a,o)=>({min:e,max:t,step:a,def:o}),l={every:o(0,20,1,7),fade:o(.3,4,.1,1.4),zoom:o(1,2,.01,1),x:o(0,1,.01,.5),y:o(0,1,.01,.42),moveBy:o(0,1,.01,.55),moveSpeed:o(.2,3,.1,1),parallax:o(0,1,.01,.55),curve:o(0,1,.01,.5),softness:o(0,1,.01,.6),level:o(0,1,.01,.75),dim:o(0,.95,.01,0),blur:o(0,60,1,0),exposure:o(.1,2.5,.05,1),saturation:o(0,3,.05,1.05),contrast:o(0,3,.05,1.04),vignette:o(0,1,.01,.42),vignetteSize:o(0,1,.01,.5),glow:o(0,1,.01,.38),glowScale:o(0,1,.01,.5),glowSpeed:o(0,5,.1,1),glowNoise:o(0,1,.01,0),glowNoiseSpeed:o(0,5,.1,1),glowNoiseScale:o(.5,3,.1,1),scanlines:o(0,1,.01,0),scanlinesSize:o(0,1,.01,.3),scanlinesSpeed:o(0,5,.1,0),grain:o(0,1,.01,.12),grainSpeed:o(0,1,.05,1),grainSize:o(.5,3,.1,1),sunbeams:o(0,1,.01,.22),sunbeamsSpeed:o(0,5,.1,1),sunbeamsSpread:o(0,1,.01,.5),leaks:o(0,1,.01,0),leaksSpeed:o(0,5,.1,1),halftone:o(0,1,.01,0),halftoneSize:o(0,1,.01,.35),chromatic:o(0,1,.01,.1),dust:o(0,1,.01,.4),dustSpeed:o(0,3,.1,1),tint:o(0,1,.01,0),shade:o(0,1,.01,.6),quoteSize:o(.7,1.3,.05,1),barSize:o(0,1,.05,.25),barGlow:o(0,1,.05,.6),leave:o(.1,2,.1,.4)};({...Object.fromEntries(Object.entries(l).map(e=>{let[t,a]=e;return[t,a.def]})),wall:!0,source:"show",showArt:"official",picked:[],order:"mix",times:[],move:"film",follow:!1,quote:!0,quotePlace:"middle",quoteArt:!0,bar:"line",label:!0,resume:!0,steel:!0,names:!0});let i=["level","dim","blur","exposure","saturation","contrast","vignette","vignetteSize","glow","glowScale","glowSpeed","glowNoise","glowNoiseSpeed","glowNoiseScale","scanlines","scanlinesSize","scanlinesSpeed","grain","grainSpeed","grainSize","sunbeams","sunbeamsSpeed","sunbeamsSpread","leaks","leaksSpeed","halftone","halftoneSize","chromatic","dust","dustSpeed","tint"],r=e=>({...Object.fromEntries(i.map(e=>[e,l[e].def])),...e}),s={level:0,dim:0,vignette:0,glow:0,grain:0,sunbeams:0,chromatic:0,dust:0,saturation:1,contrast:1};async function n(e,t){let a="naturalWidth"in e?e.naturalWidth:e.width,o="naturalHeight"in e?e.naturalHeight:e.height,l=Math.min(1,t/Math.max(a,o)),i=Math.max(1,Math.round(a*l)),r=Math.max(1,Math.round(o*l)),s=Math.min(i,192),n=Math.max(Math.round(r*s/i),4),f=("u"<typeof document?new OffscreenCanvas(s,n):Object.assign(document.createElement("canvas"),{width:s,height:n})).getContext("2d",{willReadFrequently:!0});if(!f)throw Error("no canvas");f.imageSmoothingQuality="high",f.drawImage(e,0,0,s,n);let h=function(e,t,a){let o=t*a,l=new Float32Array(o),i=new Float32Array(o),r=new Float32Array(o),s=new Float32Array(o),n=(e,l)=>{let i=new Float32Array(o);for(let o=0;o<a;o++)for(let a=0;a<t;a++){let r=Math.max(a-l,0),s=Math.min(a+l,t-1),n=0;for(let a=r;a<=s;a++)n+=e[o*t+a];i[o*t+a]=n/(s-r+1)}for(let o=0;o<a;o++)for(let r=0;r<t;r++){let s=Math.max(o-l,0),n=Math.min(o+l,a-1),f=0;for(let e=s;e<=n;e++)f+=i[e*t+r];e[o*t+r]=f/(n-s+1)}};for(let t=0;t<o;t++){let a=e[4*t]/255,o=e[4*t+1]/255,r=e[4*t+2]/255;l[t]=.2126*a+.7152*o+.0722*r,i[t]=Math.max(a,o,r)-Math.min(a,o,r)}for(let e=1;e<a-1;e++)for(let a=1;a<t-1;a++){let o=e*t+a;r[o]=Math.abs(4*l[o]-l[o-1]-l[o+1]-l[o-t]-l[o+t])}n(r,5);let f=Math.max(Float32Array.from(r).sort()[Math.floor(.95*o)]??0,1e-4);for(let e=0;e<a;e++)for(let o=0;o<t;o++){let n=e*t+o,h=e/Math.max(a-1,1),d=Math.max(1-1.6*Math.hypot(o/Math.max(t-1,1)-.5,h-.55),0),m=(1-h)**2*Math.min(Math.max((l[n]-.55)/.3,0),1)*Math.max(1-2*i[n],0);s[n]=.5*h+.3*Math.min(r[n]/f,1)+.25*i[n]*d-.3*m}n(s,8),n(s,8);let h=1/0,d=-1/0;for(let e of s)h=Math.min(h,e),d=Math.max(d,e);return{px:Uint8Array.from(s,e=>255*Math.min(Math.max((e-h)/Math.max(d-h,1e-4),0),1)),w:t,h:a}}(f.getImageData(0,0,s,n).data,s,n);return{image:l<1?await createImageBitmap(e,{resizeWidth:i,resizeHeight:r,resizeQuality:"high"}):e,w:i,h:r,depth:h}}r({}),r(s),r({exposure:1.1,contrast:.88,saturation:1.1,glow:.85,glowScale:.8,sunbeams:.35,dust:.6,grain:.05,vignette:.2}),r({sunbeams:.7,sunbeamsSpread:.6,leaks:.55,glow:.5,dust:.75,saturation:1.15}),r({exposure:.62,tint:.45,vignette:.75,vignetteSize:.65,glow:.5,sunbeams:0,dust:.3,saturation:.9}),r({saturation:.55,contrast:1.12,grain:.7,grainSize:1.6,leaks:.45,vignette:.65,chromatic:.35,dust:.2,sunbeams:0}),r({scanlines:.55,scanlinesSize:.35,chromatic:.6,glow:.6,vignette:.6,contrast:1.15,grain:.2,sunbeams:0,dust:0}),r({...s,saturation:0,contrast:1.35,halftone:.85,halftoneSize:.3,vignette:.25,dust:0}),r({blur:34,dim:.18,glow:.3,saturation:1.25,dust:.45,sunbeams:.15,chromatic:0}),String.raw`// The loading screens' picture (the user, 2026-12-25: "make the loading screen MUCH higher quality, and HEAVILY customizable please, along with a dynamic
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
`;var f=a(43095);let h=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return self.postMessage(e,t)},d=e=>new Promise(t=>setTimeout(t,e)),m=null,w=null,u=[],p=!1;async function c(){if(!p&&w&&m){for(p=!0;u.length;){for(let e of u.slice(0,2))for(let t of e.draws)w.ready(t.n.fx);let e=u[0];for(;!w.ready(0)||!e.draws.every(e=>w.ready(e.n.fx));)await d(12);if(u[0]!==e)continue;u.shift(),w.glass(e.boxes,e.win[0],e.win[1]),w.draw(e.draws,{w:e.win[0],h:e.win[1],mouse:[.62*e.win[0],.44*e.win[1]],hand:1},{blur:e.blur});let t=m.transferToImageBitmap();h({t:"still",key:e.key,image:t},[t]),await d(4)}p=!1}}self.onmessage=e=>{let t=e.data,a=e=>{p=!1,h({t:"broken",why:String((null==e?void 0:e.message)??e)})};"picture"===t.t?(async()=>{let e=await fetch(t.url,{headers:t.headers,credentials:"same-origin"});if(!e.ok)throw Error(`${e.status}`);let a=await n(await createImageBitmap(await e.blob()),1280);if(m=new OffscreenCanvas(t.w,t.h),!(w=(0,f.F)(m)))throw Error("no WebGL 2");w.picture(a),await c()})().catch(a):"drop"===t.t?u=u.filter(e=>e.key!==t.key):(u.push(t.job),c().catch(a))}}},r={};function s(e){var t=r[e];if(void 0!==t)return t.exports;var a=r[e]={exports:{}};return i[e](a,a.exports,s),a.exports}s.m=i,s.x=()=>{var e=s.O(void 0,["76700"],()=>s(75196));return s.O(e)},s.d=(e,t)=>{for(var a in t)s.o(t,a)&&!s.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:t[a]})},s.f={},s.e=e=>Promise.all(Object.keys(s.f).reduce((t,a)=>(s.f[a](e,t),t),[])),s.u=e=>"static/js/async/"+e+".43a909aa.js",s.miniCssF=e=>""+e+".css",s.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),e=[],s.O=(t,a,o,l)=>{if(a){l=l||0;for(var i=e.length;i>0&&e[i-1][2]>l;i--)e[i]=e[i-1];e[i]=[a,o,l];return}for(var r=1/0,i=0;i<e.length;i++){for(var[a,o,l]=e[i],n=!0,f=0;f<a.length;f++)(!1&l||r>=l)&&Object.keys(s.O).every(e=>s.O[e](a[f]))?a.splice(f--,1):(n=!1,l<r&&(r=l));if(n){e.splice(i--,1);var h=o();void 0!==h&&(t=h)}}return t},s.p="/",t=s.x,s.x=()=>s.e("76700").then(t),a={81069:1},s.f.i=(e,t)=>{a[e]||importScripts(s.p+s.u(e))},l=(o=self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push.bind(o),o.push=e=>{var[t,o,i]=e;for(var r in o)s.o(o,r)&&(s.m[r]=o[r]);for(i&&i(s);t.length;)a[t.pop()]=1;l(e)},s.x()})();