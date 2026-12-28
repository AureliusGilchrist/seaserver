"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["76700"],{43095(t,o,a){a.d(o,{F:()=>i});let e=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define float2 vec2
#define float3 vec3
#define float4 vec4
#define int2 ivec2
#define lerp mix
#define frac fract
#define atan2 atan
#define saturate(x) clamp(x, 0.0, 1.0)
uniform sampler2D TP, TN, TM;
uniform vec4 uCover, uDeep, uTone, uDye; uniform vec3 uInkA, uInkB; uniform vec2 uWin, uMouse, uRound, uRim, uPixels;
uniform float uPer, uTime, uMix, uSize, uDetail, uAngle, uSoft, uLight, uSat, uHand, uOpen, uTide, uNear;
// How it goes on: 0 what is not changed is see-through, 1 whole, for the next one to read, 2 whole. The picture where nothing is changed: how soft (px), how colourful.
uniform float uWhole; uniform vec2 uBare;
vec2 bhPlace(vec2 u) { return u * uCover.xy + uCover.zw; }
vec3 bhRead(vec2 u, float l) {
    vec3 c = textureLod(TP, bhPlace(u), l).rgb * uTone.x;
    c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, uTone.y), 0.0);
    return max((c - 0.18) * uTone.z + 0.18, 0.0) * (1.0 - uTone.w);
}
#define BH_SRC(U, L) bhRead(U, L)
#define BH_PER_PX uPer
#define BH_MASK(U) textureLod(TM, U, 0.0).r
#define BH_NEAR(U) textureLod(TN, (U) * uDeep.xy + uDeep.zw, 0.0).r
`,l=String.raw`// Composition effects (the user, 2026-12-25: "Please make it so that there are composition effects, such as behind the glass is grayscale, but the glass nor
// content are -- things like that -- add bunches of very creative ones like that please"): what lies behind the page, made anew, while the glass and all that is
// on it keep their colours.
//
// One text for both: the game draws it in M_SenshiBehind (over the open backdrop) and M_SenshiBehindGlass (into the picture the glass shows; Scene/SenshiBehind.h),
// a page in WebGL (seanime-web/src/lib/behind/behind-gl.ts, one program an effect). After a change here: node senshi-unreal/Scripts/behind/to-web.mjs.
//
// The host says, before this file:
//   BH_SRC(Uv, Lod)   what is behind the page at a place of the window (0..1), linear, at a level of its smaller copies
//   BH_PER_PX         its texels to one CSS px
//   BH_MASK(Uv)       how much of the page's glass is there, 0..1
//   BH_NEAR(Uv)       how near the wallpaper's own things are there, 0..1
//   BH_ONLY           (WebGL) the one effect this program draws
// Both languages read it: no implicit casts, no .xxx on a number, no attributes but BH_BRANCH.
//
// Nothing here flickers: what moves moves by B.Time (its speed is the host's, held down by the Photosensitive Guard), and every noise is fixed to its place.
#pragma once

struct FSdBehind
{
	float2 Win;     // the window, CSS px
	float Px;       // CSS px to one pixel drawn
	float Time;     // s, at the effect's own speed
	float Mix;      // how much of it
	float Size, Detail, Angle;
	float Soft;     // px the picture is softened by before
	float Light, Sat;
	float3 InkA, InkB;
	float2 Mouse;   // CSS px
	float Hand;     // the pointer is there, 0..1
	float Open;     // 1: beside the glass, 0: behind it
	float2 Round;   // round the pointer: 1 the true picture, -1 only there; how far, px
	float Tide;     // it comes and goes over the window like a tide
	float2 Rim;     // along the glass's edge: 1 the true picture, -1 only there; how far, px
	float Near;     // 1 only what is far, -1 only what is near
	float4 Dye;     // a colour over all of it, and how much of that
};

#define BH_TAU 6.2831853

float bhLuma(float3 C) { return dot(C, float3(0.2126, 0.7152, 0.0722)); }
float3 bhGray(float V) { return float3(V, V, V); }
float bhSq(float V) { return V * V; }
float bhHash(float2 P)
{
	float3 Q = frac(float3(P.x, P.y, P.x) * 0.1031);
	Q += dot(Q, Q.yzx + 33.33);
	return frac((Q.x + Q.y) * Q.z);
}
float2 bhHash2(float2 P)
{
	float3 Q = frac(float3(P.x, P.y, P.x) * float3(0.1031, 0.1030, 0.0973));
	Q += dot(Q, Q.yzx + 33.33);
	return frac((Q.xx + Q.yz) * Q.zy);
}
float bhNoise(float2 P)
{
	const float2 I = floor(P);
	const float2 F = frac(P);
	const float2 U = F * F * F * (F * (F * 6.0 - 15.0) + 10.0);
	return lerp(lerp(bhHash(I), bhHash(I + float2(1.0, 0.0)), U.x), lerp(bhHash(I + float2(0.0, 1.0)), bhHash(I + float2(1.0, 1.0)), U.x), U.y);
}
float2 bhTurn(float2 P, float A)
{
	const float S = sin(A);
	const float C = cos(A);
	return float2(P.x * C - P.y * S, P.x * S + P.y * C);
}
float bhFbm(float2 P)
{
	float V = 0.0;
	float K = 0.5;
	float2 Q = P;
	for (int I = 0; I < 4; ++I)
	{
		V += K * bhNoise(Q);
		Q = bhTurn(Q, 0.62) * 2.03 + 17.3;
		K *= 0.5;
	}
	return V / 0.9375;
}
// 1 within W of the line D = 0, its edge as soft as Aa.
float bhLine(float D, float W, float Aa) { return 1.0 - smoothstep(W - Aa, W + Aa, abs(D)); }
float3 bhSaturate(float3 C, float K) { return max(lerp(bhGray(bhLuma(C)), C, K), float3(0.0, 0.0, 0.0)); }
// An ink as the light that comes through it: as bright as it can be.
float3 bhThrough(float3 Ink) { return Ink / max(max(Ink.r, max(Ink.g, Ink.b)), 0.03); }
// All of it in one ink, as light as it was: its darks are deep in it, its lights white.
float3 bhDyed(float3 C, float3 Ink)
{
	const float3 T = bhThrough(Ink);
	const float Lt = bhLuma(T);
	const float L = max(bhLuma(C), 0.0);
	return L < Lt ? T * (L / max(Lt, 0.001)) : lerp(T, bhGray(1.0), saturate((L - Lt) / max(1.0 - Lt, 0.02))) * max(L, 1.0);
}
// What was mixed with the ink Was, mixed with another one: the same as long as it is the same ink.
float3 bhMixed(float3 C, float3 Ink, float3 Was) { return lerp(C, bhDyed(C, Ink), saturate(length(bhThrough(Ink) - bhThrough(Was)) * 2.5 - 0.02)); }
// Another hue, as light as before.
float3 bhHue(float3 C, float A)
{
	const float3 Y = float3(0.299, 0.587, 0.114);
	const float L = dot(C, Y);
	const float I = dot(C, float3(0.596, -0.274, -0.322));
	const float Q = dot(C, float3(0.211, -0.523, 0.312));
	const float2 R = bhTurn(float2(I, Q), A);
	return max(float3(L + 0.956 * R.x + 0.621 * R.y, L - 0.272 * R.x - 0.647 * R.y, L - 1.106 * R.x + 1.703 * R.y), float3(0.0, 0.0, 0.0));
}

// The picture behind, softened over about Px round there.
float3 bhAt(FSdBehind B, float2 Uv, float Px)
{
	return BH_SRC(saturate(Uv), log2(max(max(Px, B.Px) * BH_PER_PX, 1.0)));
}
float3 bhSoft(FSdBehind B, float2 Uv, float Px)
{
	if (Px < 1.0)
	{
		return bhAt(B, Uv, Px);
	}
	// (The softened copies alone show their squares: sixteen reads of a finer one, more of them near the middle.)
	float3 S = float3(0.0, 0.0, 0.0);
	float W = 0.0;
	const float Lod = log2(max(Px * BH_PER_PX * 0.4, 1.0));
	for (int I = 0; I < 16; ++I)
	{
		const float A = (float(I) + 0.5) * 2.3999632;
		const float R = (float(I) + 0.5) * 0.0625;
		const float K = 1.15 - R;
		S += BH_SRC(saturate(Uv + float2(cos(A), sin(A)) * sqrt(R) * Px * 1.15 / B.Win), Lod) * K;
		W += K;
	}
	return S / W;
}
float3 bhPicSoft(FSdBehind B, float2 Uv, float Px) { return bhSaturate(bhSoft(B, Uv, max(Px, B.Soft)), B.Sat); }
float3 bhPic(FSdBehind B, float2 Uv) { return bhPicSoft(B, Uv, 0.0); }
// The same with one read, for what reads it at many places.
float3 bhPicAt(FSdBehind B, float2 Uv, float Px) { return bhSaturate(bhAt(B, Uv, max(Px, B.Soft)), B.Sat); }
// Its light sharp and its colour soft: a picture that was saved small keeps its colour in squares, which show once a colour decides anything.
float3 bhClean(FSdBehind B, float2 Uv)
{
	const float3 C = bhPic(B, Uv);
	const float2 E = float2(2.6, 2.6) / B.Win;
	const float3 S = (bhPicAt(B, Uv + E, 4.0) + bhPicAt(B, Uv - E, 4.0) + bhPicAt(B, Uv + float2(E.x, -E.y), 4.0) + bhPicAt(B, Uv + float2(-E.x, E.y), 4.0)) * 0.25;
	return S * (bhLuma(C) + 1e-4) / (bhLuma(S) + 1e-4);
}
// As light as the eye sees it, 0..1.
float bhL(FSdBehind B, float2 Uv, float Px) { return sqrt(max(bhLuma(bhAt(B, Uv, Px)), 0.0)); }
// Stretched, so that a dark wallpaper and a bright one both have their darks and lights: what is drawn needs them.
float bhLevel(float L)
{
	const float Mean = sqrt(max(bhLuma(BH_SRC(float2(0.5, 0.5), 16.0)), 0.0)) + 0.02;
	return smoothstep(0.1, 0.78, L / (L + Mean));
}
float bhTone(FSdBehind B, float2 Uv, float Px) { return bhLevel(bhL(B, Uv, Px)); }
// The way up of the tone, and how steep (per px).
float2 bhSlope(FSdBehind B, float2 Uv, float Px)
{
	const float2 E = float2(Px, Px) / B.Win;
	return float2(
		bhTone(B, Uv + float2(E.x, 0.0), Px) - bhTone(B, Uv - float2(E.x, 0.0), Px),
		bhTone(B, Uv + float2(0.0, E.y), Px) - bhTone(B, Uv - float2(0.0, E.y), Px)) / (2.0 * Px);
}
// The outlines of things, 0..1.
float bhEdge(FSdBehind B, float2 Uv, float Px)
{
	return length(bhSlope(B, Uv, Px)) * Px;
}
// Where the light on it comes from: the pointer when it is there, else from the upper left.
float3 bhLamp(FSdBehind B, float2 P)
{
	const float2 To = (B.Mouse - P) / max(B.Win.y, 1.0);
	return normalize(lerp(float3(-0.45, -0.6, 0.75), float3(To, 0.55), B.Hand * 0.8));
}

// A cell of a broken plane: xy its middle, z how far from its edge, w its number.
float4 bhCells(float2 Q, float Loose)
{
	const float2 I = floor(Q);
	const float2 F = frac(Q);
	float2 Best = float2(0.0, 0.0);
	float2 BestI = float2(0.0, 0.0);
	float D = 9.0;
	for (int Y = -1; Y <= 1; ++Y)
	{
		for (int X = -1; X <= 1; ++X)
		{
			const float2 G = float2(float(X), float(Y));
			const float2 R = G + 0.5 + (bhHash2(I + G) - 0.5) * Loose - F;
			const float E = dot(R, R);
			if (E < D)
			{
				D = E;
				Best = R;
				BestI = I + G;
			}
		}
	}
	float Edge = 9.0;
	for (int V = -2; V <= 2; ++V)
	{
		for (int U = -2; U <= 2; ++U)
		{
			const float2 G = BestI - I + float2(float(U), float(V));
			const float2 R = G + 0.5 + (bhHash2(I + G) - 0.5) * Loose - F;
			const float2 To = R - Best;
			if (dot(To, To) > 1e-4)
			{
				Edge = min(Edge, dot(0.5 * (Best + R), normalize(To)));
			}
		}
	}
	return float4(Q + Best, Edge, bhHash(BestI + 7.7));
}

// ── Colour ───────────────────────────────────────────────────────────────────────────────────────────

// 1 Silver: black and white, toned as in a darkroom.
float3 bhSilver(FSdBehind B, float2 Uv)
{
	float L = sqrt(bhLuma(bhPic(B, Uv)));
	L = lerp(L, smoothstep(0.02, 0.9, L), B.Detail);
	const float3 Tone = B.InkA / max(bhLuma(B.InkA), 0.02);
	// (Toned in the darks and middles; its lights stay white.)
	return L * L * lerp(float3(1.0, 1.0, 1.0), Tone, saturate(B.Size - 0.25) * 0.3 * (1.0 - L * L));
}

// 2 One colour lives: what is near the chosen colour keeps it, all else is black and white.
float3 bhOne(FSdBehind B, float2 Uv)
{
	const float3 C = bhClean(B, Uv);
	const float3 G = sqrt(max(C, float3(0.0, 0.0, 0.0)));
	const float3 W = sqrt(max(B.InkA, float3(0.0, 0.0, 0.0)));
	const float2 Hue = float2(G.r - 0.5 * (G.g + G.b), 0.866 * (G.g - G.b));
	const float2 Want = float2(W.r - 0.5 * (W.g + W.b), 0.866 * (W.g - W.b));
	const float Much = length(Hue);
	const float Like = dot(Hue, Want) / max(Much * length(Want), 1e-4);
	const float Wide = cos(lerp(0.2, 1.25, B.Detail));
	const float K = smoothstep(Wide - 0.16, Wide + 0.08, Like) * smoothstep(0.02, 0.09, Much);
	return lerp(bhGray(bhLuma(C)) * 0.92, bhSaturate(C, 1.35), K);
}

// 3 Two inks: darks in one colour, lights in the other.
float3 bhTwo(FSdBehind B, float2 Uv)
{
	const float T = bhLevel(sqrt(bhLuma(bhPic(B, Uv))));
	const float3 Deep = B.InkA * 0.1;
	const float K = lerp(T, smoothstep(0.12, 0.88, T), B.Detail);
	return K < 0.5 ? lerp(Deep, B.InkA, bhSq(K * 2.0)) : lerp(B.InkA, B.InkB, bhSq(K * 2.0 - 1.0) * 0.4 + (K * 2.0 - 1.0) * 0.6);
}

// 4 Moonlight: day turned to night, and whatever was warm and bright is a lamp now.
float3 bhMoon(FSdBehind B, float2 Uv)
{
	const float3 C = bhClean(B, Uv);
	const float L = bhLuma(C);
	const float Warm = saturate((C.r - C.b) * 2.4 / max(L + 0.05, 0.05)) * smoothstep(0.22, 0.7, sqrt(L));
	const float3 Night = pow(max(L, 0.0), 1.18) * bhMixed(float3(0.3, 0.52, 1.0), B.InkA, float3(0.3005, 0.5210, 1.0000)) * 0.62 + float3(0.002, 0.005, 0.014);
	const float2 At = (Uv - float2(0.5 + 0.42 * sin(B.Angle), 0.05)) * float2(B.Win.x / B.Win.y, 1.0);
	const float Glow = exp(-dot(At, At) * 2.4);
	return Night * (0.8 + 0.7 * Glow) + bhMixed(float3(0.02, 0.034, 0.06), B.InkA, float3(0.3005, 0.5210, 1.0000)) * Glow + C * bhMixed(float3(1.25, 0.78, 0.36), B.InkB, float3(1.0000, 0.6308, 0.2542)) * Warm * B.Detail * 1.7;
}

// 5 Infrared: the film that sees leaves as crimson and the sky as deep water.
float3 bhInfra(FSdBehind B, float2 Uv)
{
	const float3 C = bhClean(B, Uv);
	const float L = bhLuma(C);
	const float Leaf = saturate((C.g - 0.8 * C.b - 0.35 * C.r) * 5.0 / max(L, 0.03)) * lerp(0.5, 1.0, B.Detail);
	// The sky sends it no heat: it goes deep.
	const float Sky = saturate((C.b - C.r) * 1.7 / max(C.b, 0.03));
	const float3 Film = lerp(float3(L * 0.45 + 0.6 * C.r, C.r * 0.68 + 0.16 * C.g, C.g * 0.6 + 0.35 * C.b), float3(0.03, 0.2, 0.36) * (0.1 + 1.5 * L), Sky * 0.86);
	const float3 Red = lerp(float3(1.1, 0.06, 0.2), float3(1.4, 0.44, 0.62), smoothstep(0.08, 0.5, L)) * (0.2 + 1.6 * L);
	return lerp(Film, bhMixed(Red, B.InkA, float3(1.0000, 0.0685, 0.1878)), Leaf * smoothstep(0.0, 0.03, L));
}

// 6 Heat camera.
float3 bhHeat(FSdBehind B, float2 Uv)
{
	const float T = bhTone(B, Uv, max(B.Soft, 1.5));
	float3 C = lerp(float3(0.002, 0.0, 0.02), float3(0.07, 0.0, 0.32), smoothstep(0.0, 0.22, T));
	C = lerp(C, float3(0.52, 0.01, 0.34), smoothstep(0.18, 0.44, T));
	C = lerp(C, float3(0.9, 0.12, 0.02), smoothstep(0.4, 0.64, T));
	C = lerp(C, float3(1.0, 0.55, 0.03), smoothstep(0.6, 0.82, T));
	C = lerp(C, float3(1.0, 0.95, 0.62), smoothstep(0.8, 1.0, T));
	// Lines of the same warmth.
	const float N = T * 9.0;
	const float W = max(length(bhSlope(B, Uv, max(B.Soft, 1.5))) * 9.0 * B.Px, 0.004);
	const float Line = bhLine(frac(N) - 0.5, W * 0.6, W) * smoothstep(0.7, 0.2, W);
	return C * (1.0 + 0.9 * Line * B.Detail);
}

// 7 The negative, on its orange film.
float3 bhNegative(FSdBehind B, float2 Uv)
{
	const float3 N = 1.0 - sqrt(saturate(bhPic(B, Uv)));
	return N * N * lerp(float3(0.8, 0.8, 0.8), bhMixed(float3(0.98, 0.47, 0.22), B.InkA, float3(0.9823, 0.4678, 0.2195)), B.Detail);
}

// 8 Two-strip Technicolor: the first colour films knew only a red and a green.
float3 bhStrip(FSdBehind B, float2 Uv)
{
	const float3 C = bhSaturate(bhPic(B, Uv), 1.2);
	const float2 E = float2(1.3, 0.4) * B.Size / B.Win;
	const float R = bhPicAt(B, Uv + E, 1.0).r;
	const float Red = lerp(C.r, R, 0.7);
	const float Green = dot(C, float3(0.08, 0.55, 0.37));
	const float3 Film = Red * B.InkA + Green * B.InkB;
	return lerp(Film, smoothstep(float3(0.0, 0.0, 0.0), float3(0.85, 0.85, 0.85), Film) * 0.9, B.Detail * 0.6);
}

// 9 Cyanotype: brushed on paper, printed by the sun.
float3 bhCyan(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = bhTone(B, Uv, max(B.Soft, 0.8));
	const float Fibre = bhFbm(P * float2(0.06, 0.4)) * 0.5 + bhFbm(P * 0.35) * 0.5;
	const float Coat = smoothstep(0.0, 0.16, min(min(Uv.x, 1.0 - Uv.x) * B.Win.x / B.Win.y, min(Uv.y, 1.0 - Uv.y)) + (bhFbm(float2(P.x * 0.004, P.y * 0.05)) - 0.5) * 0.14 * B.Detail + 0.16 * (1.0 - B.Detail));
	const float K = saturate(T * 1.04 + (Fibre - 0.5) * 0.2);
	const float3 Blue = lerp(float3(0.002, 0.02, 0.075), float3(0.03, 0.2, 0.46), smoothstep(0.0, 0.6, K));
	const float3 Paper = B.InkB * (0.92 + 0.12 * Fibre);
	return lerp(Paper, lerp(bhMixed(Blue, B.InkA, float3(0.0307, 0.1981, 0.4564)), Paper, smoothstep(0.45, 1.0, K)), Coat);
}

// 10 Opposite: every colour turned to another, as light as it was.
float3 bhOpposite(FSdBehind B, float2 Uv)
{
	const float2 P = Uv - 0.5;
	// (Its time begins at 20.)
	return bhHue(bhPic(B, Uv), B.Angle + (B.Time - 20.0) * 0.1 + B.Detail * 3.0 * dot(P, float2(0.8, 0.6)));
}

// 11 Golden hour: the sun stands low at one side of it all.
float3 bhGolden(FSdBehind B, float2 Uv)
{
	const float3 C = bhPic(B, Uv);
	const float2 Sun = float2(0.5 + 0.62 * cos(B.Angle), 0.42 - 0.3 * sin(B.Angle));
	const float2 To = (Uv - Sun) * float2(B.Win.x / B.Win.y, 1.0);
	const float R = length(To);
	const float L = bhLuma(C);
	const float A = atan2(To.y, To.x);
	const float Ray = 0.5 + 0.5 * bhNoise(float2(A * 9.0, B.Time * 0.12)) * bhNoise(float2(A * 21.0 + 4.0, B.Time * 0.09 + 9.0)) * 2.0;
	const float3 Lit = C * lerp(float3(0.92, 0.62, 0.42), bhMixed(float3(1.5, 1.0, 0.5), B.InkA, float3(1.0000, 0.4621, 0.1195)), exp(-R * 1.1)) + L * bhMixed(float3(0.1, 0.035, 0.0), B.InkA, float3(1.0000, 0.4621, 0.1195));
	return Lit + bhMixed(float3(1.0, 0.46, 0.12), B.InkA, float3(1.0000, 0.4621, 0.1195)) * (exp(-R * 2.1) * 0.42 * lerp(1.0, Ray, 0.7) + exp(-R * R * 40.0) * 0.4) * B.Detail;
}

// 12 Tintype: a picture on an iron plate, 1860.
float3 bhTintype(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float3 C = bhAt(B, Uv, max(B.Soft, 1.0));
	// (The plate hardly sees red.)
	const float T = bhLevel(sqrt(max(dot(C, float3(0.04, 0.38, 0.58)), 0.0)));
	const float Flow = bhFbm(float2(P.x * 0.011 + bhFbm(P * 0.004) * 2.0, P.y * 0.003));
	const float2 Q = (Uv - 0.5) * 2.0;
	const float Dark = smoothstep(1.75, 0.35, length(Q * float2(1.0, 1.08)) + (Flow - 0.5) * 1.5 * B.Detail);
	const float2 Cell = floor(P * 0.45);
	const float Speck = smoothstep(0.988, 1.0, bhHash(Cell)) * bhHash(Cell + 3.0);
	const float Streak = smoothstep(0.66, 0.95, bhNoise(float2(P.x * 0.7, P.y * 0.004 + 30.0)));
	const float V = pow(max(T, 0.0), 2.3) * 0.95 * Dark * (0.72 + 0.56 * Flow) + 0.004 + (Speck * 0.2 + Streak * 0.02) * B.Detail * Dark;
	// Silver lies on it: where the lamp catches the plate the darks turn grey-blue.
	const float2 To = (P * B.Size - lerp(B.Win * float2(0.28, 0.2), B.Mouse, B.Hand)) / B.Win.y;
	const float Sheen = exp(-dot(To, To) * 5.0) * (0.35 + 0.9 * Flow) * (1.0 - 0.7 * T);
	return V * lerp(bhMixed(float3(1.0, 0.86, 0.68), B.InkA, float3(1.0000, 0.8550, 0.6795)), float3(1.0, 0.97, 0.92), T) + float3(0.04, 0.047, 0.055) * Sheen;
}

// ── Drawn ────────────────────────────────────────────────────────────────────────────────────────────

// Dots of a print, 1 in one: P px, their distance, their angle, how much of the paper they cover.
float bhDots(float2 P, float Step, float A, float Cover, float Aa)
{
	const float2 Q = bhTurn(P, A) / Step;
	const float2 F = frac(Q) - 0.5;
	const float R = Cover > 0.5 ? 0.0 : sqrt(saturate(Cover) / 3.14159);
	const float2 G = 0.5 - abs(F);
	const float R2 = sqrt(saturate(1.0 - Cover) / 3.14159);
	const float E = Aa / Step;
	return Cover > 0.5 ? smoothstep(R2 - E, R2 + E, length(G)) : (1.0 - smoothstep(R - E, R + E, length(F))) * smoothstep(0.0, 0.03, Cover);
}

// 13 Manga: black lines, solid blacks, screentone.
float3 bhManga(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, 1.6 * B.Size);
	const float E = bhEdge(B, Uv, 1.1 * sqrt(B.Size));
	const float Fat = bhEdge(B, Uv, 3.2 * B.Size);
	const float Line = saturate(smoothstep(0.05, 0.15, E) * 0.9 + smoothstep(0.12, 0.3, Fat) * 0.7) * lerp(0.6, 1.0, B.Detail);
	const float Solid = 1.0 - smoothstep(0.15, 0.2, T);
	// Two sheets of tone, one coarser over the darker parts.
	const float Dots = bhDots(P, 5.2 * B.Size, 0.785, 0.42 * smoothstep(0.66, 0.24, T), B.Px * 0.8);
	const float Speed = bhDots(P, 5.2 * B.Size, 0.785, 0.2, B.Px * 0.8) * smoothstep(0.42, 0.36, T);
	const float Ink = saturate(max(max(Line, Solid), max(Dots, Speed)));
	return lerp(B.InkB, B.InkA, Ink);
}

// 14 Pencil on paper.
float bhHatch(float2 P, float A, float Step, float Dark, float Seed)
{
	const float2 Q = bhTurn(P, A);
	const float Bend = (bhNoise(float2(Q.x * 0.012, floor(Q.y / Step) + Seed)) - 0.5) * 1.1;
	const float Row = Q.y / Step + Bend;
	const float2 Id = float2(floor(Row), floor(Q.x / 90.0 + bhHash(float2(floor(Row), Seed)) * 7.0));
	const float Press = 0.55 + 0.45 * bhNoise(float2(Q.x * 0.03, floor(Row) * 3.7 + Seed)) * (0.7 + 0.6 * bhHash(Id));
	return (1.0 - smoothstep(0.1, 0.42, abs(frac(Row) - 0.5))) * Press * Dark;
}
float3 bhPencil(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Grain = bhNoise(P * 0.95) * 0.55 + bhNoise(P * 0.41 + 7.0) * 0.45;
	const float2 Shake = float2(bhNoise(P * 0.03), bhNoise(P * 0.03 + 40.0)) - 0.5;
	const float2 V = Uv + Shake * 3.0 / B.Win;
	const float T = bhTone(B, V, 2.4);
	const float Line = smoothstep(0.035, 0.13, bhEdge(B, V, 1.2)) + smoothstep(0.05, 0.2, bhEdge(B, Uv - Shake * 4.0 / B.Win, 1.8)) * 0.6;
	float H = bhHatch(P, 0.62, 3.3, smoothstep(0.88, 0.45, T), 1.0);
	H = max(H, bhHatch(P, 0.95, 3.0, smoothstep(0.58, 0.28, T) * 1.15, 5.0));
	H = max(H, bhHatch(P, -0.6, 3.1, smoothstep(0.36, 0.1, T) * 1.2, 9.0));
	// Rubbed with a thumb where it is darkest.
	const float Rub = smoothstep(0.42, 0.05, T) * 0.62;
	const float Lead = saturate((max(H, Rub) * lerp(0.6, 1.25, B.Detail) + Line) * smoothstep(0.02, 0.6, Grain + 0.45 * (1.0 - T)));
	const float3 Paper = B.InkB * (0.93 + 0.09 * Grain);
	return lerp(Paper, B.InkA + 0.03 * Grain, Lead * 0.95);
}

// 15 Blueprint.
float3 bhPlan(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Chalk = 0.72 + 0.4 * bhNoise(P * 0.7) * bhNoise(P * 0.11);
	const float E = smoothstep(0.045, 0.13, bhEdge(B, Uv, 1.0)) + 0.5 * smoothstep(0.08, 0.22, bhEdge(B, Uv, 3.0));
	const float T = bhTone(B, Uv, 5.0);
	// What is dark is hatched, as a cut is on a plan.
	const float2 Q = bhTurn(P, 0.785);
	const float Cut = bhLine(frac(Q.x / (7.0 * B.Size)) - 0.5, 0.05, B.Px / 7.0) * smoothstep(0.34, 0.2, T);
	const float Step = 22.0 * B.Size;
	const float2 G = abs(frac(P / Step + 0.5) - 0.5) * Step;
	const float2 G5 = abs(frac(P / (Step * 5.0) + 0.5) - 0.5) * Step * 5.0;
	const float Grid = max(bhLine(min(G.x, G.y), 0.35, B.Px * 0.7) * 0.1, bhLine(min(G5.x, G5.y), 0.55, B.Px * 0.7) * 0.24) * B.Detail;
	const float3 Sheet = B.InkA * (0.66 + 0.3 * bhFbm(P * 0.006) + 0.2 * bhNoise(P * 0.5)) * (1.0 + 0.5 * T);
	// (Its folds.)
	const float2 Fold = abs(frac(Uv * float2(4.0, 2.0) + 0.5) - 0.5) / float2(4.0, 2.0) * B.Win;
	const float Worn = exp(-min(Fold.x, Fold.y) * 0.5) * 0.12 * bhNoise(P * 0.2);
	return lerp(Sheet, B.InkB, saturate(E * Chalk + Cut * 0.5 * Chalk + Grid + Worn));
}

// 16 Four-colour print: cyan, magenta, yellow and black dots.
float3 bhPrint(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 5.0 * B.Size;
	float3 Paper = B.InkB * (0.95 + 0.07 * bhNoise(P * 0.6));
	for (int I = 0; I < 4; ++I)
	{
		const float A = I == 0 ? 0.262 : (I == 1 ? 1.309 : (I == 2 ? 0.0 : 0.785));
		// Each plate lies a little off.
		const float2 Off = (I == 3 ? float2(0.0, 0.0) : float2(cos(A * 4.0 + 1.0), sin(A * 4.0 + 1.0))) * 1.1 * B.Detail * B.Size;
		const float2 Q = bhTurn(P + Off, A) / Step;
		const float2 At = bhTurn((floor(Q) + 0.5) * Step, -A) - Off;
		const float3 C = bhSaturate(bhPicAt(B, At / B.Win, Step * 0.5), 1.35);
		const float L = max(bhLuma(C), 1e-3);
		const float M = bhLevel(sqrt(L));
		const float3 V = sqrt(saturate(C / L * M * M * 1.15));
		// The black plate holds only the drawing; the colours do the rest, clean.
		const float K = smoothstep(0.5, 0.06, max(V.r, max(V.g, V.b)));
		const float3 Cmy = saturate((1.0 - V - K * 0.55) * 1.25 - 0.06);
		const float Ink = I == 3 ? K : (I == 0 ? Cmy.r : (I == 1 ? Cmy.g : Cmy.b));
		const float R = sqrt(saturate(Ink)) * 0.71;
		const float D = 1.0 - smoothstep(R - B.Px / Step, R + B.Px / Step, length(frac(Q) - 0.5));
		const float3 Plate = I == 0 ? float3(0.0, 0.46, 0.86) : (I == 1 ? float3(0.9, 0.02, 0.24) : (I == 2 ? float3(1.0, 0.82, 0.02) : float3(0.025, 0.022, 0.03)));
		Paper *= lerp(float3(1.0, 1.0, 1.0), Plate, D * smoothstep(0.02, 0.08, Ink));
	}
	// And the inker's line over it.
	const float Line = smoothstep(0.09, 0.2, bhEdge(B, Uv, 1.4 * sqrt(B.Size)));
	return lerp(Paper, float3(0.022, 0.02, 0.028), Line * 0.85);
}

// 17 Engraving, as on a banknote.
float3 bhEngrave(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, 1.5);
	const float Form = bhTone(B, Uv, 14.0 * B.Size);
	const float2 Q = bhTurn(P, B.Angle);
	const float Step = 3.9 * B.Size;
	const float Wave = sin(Q.x * 0.012 / B.Size) * 5.0 + sin(Q.x * 0.0047 / B.Size + 1.0) * 9.0;
	const float A = abs(frac((Q.y + Wave * B.Size + Form * 34.0 * B.Size) / Step) - 0.5);
	const float2 R = bhTurn(P, B.Angle + 1.05);
	const float C = abs(frac((R.y + Form * 26.0 * B.Size) / Step) - 0.5);
	const float Aa = B.Px * 0.7 / Step;
	const float W = lerp(0.03, 0.47, bhSq(1.0 - T));
	float Ink = 1.0 - smoothstep(W - Aa, W + Aa, A);
	const float Deep = smoothstep(0.42, 0.1, T) * 0.3 * B.Detail;
	Ink = max(Ink, (1.0 - smoothstep(Deep - Aa, Deep + Aa, C)) * step(0.01, Deep));
	Ink = max(Ink, smoothstep(0.09, 0.2, bhEdge(B, Uv, 1.0)));
	// The faint second colour under it, as notes have.
	const float Rose = 0.5 + 0.5 * sin(length(P - B.Win * float2(0.3, 0.5)) * 0.16 / B.Size + 3.0 * sin(atan2(P.y - B.Win.y * 0.5, P.x - B.Win.x * 0.3) * 12.0));
	const float3 Paper = B.InkB * (0.95 + 0.06 * bhNoise(P * 0.8)) * lerp(float3(1.0, 1.0, 1.0), lerp(float3(1.0, 1.0, 1.0), B.InkA * 1.6 + 0.35, 0.3), Rose * B.Detail);
	return lerp(Paper, B.InkA, saturate(Ink) * 0.94);
}

// 18 Woodblock print: flat colours pressed from cherry wood, a dark line, the sky wiped darker at its top.
float3 bhWood(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 V = Uv + (float2(bhNoise(P * 0.05), bhNoise(P * 0.05 + 11.0)) - 0.5) * 3.0 / B.Win;
	const float3 C = bhSaturate(bhAt(B, V, 6.0 * B.Size), B.Sat * 1.3);
	const float T = bhTone(B, V, 6.0 * B.Size);
	const float N = 4.0;
	const float K = T * N;
	const float Q = (floor(K) + smoothstep(0.47, 0.53, frac(K))) / N;
	const float3 Hue = C / max(max(C.r, max(C.g, C.b)), 0.02);
	// The dyes they had: indigo, safflower, a grey in each; the paper is their white.
	const float3 Dye = pow(max(Hue, bhGray(0.08)), bhGray(1.15)) * float3(1.0, 0.95, 0.84);
	const float3 Paper = float3(0.86, 0.78, 0.6);
	const float Grain = bhNoise(P * float2(0.9, 0.9)) * 0.5 + bhNoise(P * 0.35) * 0.5;
	float3 Out = lerp(Dye * lerp(0.05, 0.62, Q), Paper, smoothstep(0.7, 1.0, Q) * 0.72);
	// Cherry wood: long soft rings, now and then a knot.
	const float2 W = float2(P.x * 0.0035, P.y * 0.03) + (bhFbm(P * float2(0.0016, 0.006)) - 0.5) * 2.2;
	const float Ring = bhNoise(float2(W.x * 0.7, W.y * 3.2));
	const float Fine = bhNoise(float2(W.x * 3.0, W.y * 13.0));
	Out *= 1.0 - 0.2 * B.Detail * smoothstep(0.35, 0.8, Ring * 0.65 + Fine * 0.35) - 0.06 * Grain;
	const float3 Sky = float3(0.008, 0.045, 0.17);
	Out = lerp(Out, Sky, smoothstep(0.3, 0.02, Uv.y + (bhNoise(float2(P.x * 0.008, 3.0)) - 0.5) * 0.03) * 0.88 * B.Detail);
	const float Key = smoothstep(0.06, 0.14, bhEdge(B, V, 1.9 * B.Size));
	return lerp(Out, float3(0.01, 0.012, 0.022), Key * 0.92);
}

// 19 Oil paint.
float3 bhOil(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float R = 6.5 * B.Size;
	const float2 S = bhSlope(B, Uv, R * 1.4);
	const float Lost = saturate(1.0 - length(S) * 90.0);
	const float2 Way = normalize(float2(-S.y, S.x) + 1e-5 + Lost * 0.01 * float2(cos(bhNoise(P * 0.006) * BH_TAU), sin(bhNoise(P * 0.006) * BH_TAU)));
	const float2 Side = float2(-Way.y, Way.x);
	// Bristles: a noise drawn out along the stroke.
	const float2 Q = float2(dot(P, Way), dot(P, Side));
	float H = 0.0;
	float Hx = 0.0;
	for (int I = -2; I <= 2; ++I)
	{
		const float2 At = P + Way * float(I) * 4.0 * B.Size;
		H += bhNoise(At * 0.42 / B.Size);
		Hx += bhNoise((At + Side * 1.2 * B.Size) * 0.42 / B.Size);
	}
	H *= 0.2;
	Hx *= 0.2;
	// The calmest of four quarters round there (Kuwahara), so every dab is of one colour.
	float3 Best = float3(0.0, 0.0, 0.0);
	float Least = 9.0;
	const float2 At = P + Way * (H - 0.5) * 16.0 * B.Size;
	for (int K = 0; K < 4; ++K)
	{
		const float2 D = (K == 0 ? Way + Side : (K == 1 ? Way - Side : (K == 2 ? Side - Way : -Way - Side))) * R * 0.5;
		const float3 A = bhPicAt(B, (At + D * 0.4) / B.Win, R * 0.4);
		const float3 C = bhPicAt(B, (At + D * 1.3) / B.Win, R * 0.4);
		const float3 E = bhPicAt(B, (At + D + Side * R * 0.45) / B.Win, R * 0.4);
		const float3 M = (A + C + E) / 3.0;
		const float V = abs(bhLuma(A - M)) + abs(bhLuma(C - M)) + abs(bhLuma(E - M));
		if (V < Least)
		{
			Least = V;
			Best = M;
		}
	}
	const float3 L = bhLamp(B, P);
	const float Relief = (H - Hx) * dot(Side, L.xy) * 5.0 * B.Detail;
	return bhSaturate(Best, 1.2) * (1.0 + 1.6 * Relief) + max(Relief, 0.0) * 0.07 + (H - 0.5) * 0.12 * Best;
}

// 20 Watercolour.
float3 bhWater(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 Run = float2(bhFbm(P * 0.021), bhFbm(P * 0.021 + 31.0)) - 0.5;
	const float2 V = Uv + Run * 26.0 * B.Size / B.Win;
	const float3 C = bhSaturate(bhAt(B, V, 4.0 * B.Size), B.Sat * 1.25);
	const float T = bhTone(B, V, 4.0 * B.Size);
	const float Wide = bhTone(B, V, 13.0 * B.Size);
	const float Grain = bhNoise(P * 0.8) * 0.5 + bhFbm(P * 0.33) * 0.5;
	// Pigment gathers where a wash ends, and in the paper's hollows.
	const float Rim = saturate((Wide - T) * 2.6) * B.Detail;
	const float Bloom = smoothstep(0.52, 0.72, bhFbm(P * 0.009 + 5.0)) * 0.22;
	const float Wash = saturate(1.0 - T + Bloom * -1.0 + Rim * 0.35 + (Grain - 0.5) * 0.3 * B.Detail);
	const float3 Hue = saturate(C / max(max(C.r, max(C.g, C.b)), 0.015));
	const float3 Paint = pow(max(Hue, bhGray(0.03)), bhGray(0.35 + 1.3 * Wash));
	const float3 Paper = B.InkB * (0.94 + 0.09 * Grain);
	const float Bare = smoothstep(0.86, 0.97, T + (Grain - 0.5) * 0.12);
	return Paper * lerp(Paint * lerp(1.0, 0.2, Wash * Wash), float3(1.0, 1.0, 1.0), Bare);
}

// 21 Chalk on a blackboard.
float3 bhChalk(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Grit = bhNoise(P * 1.1) * 0.6 + bhNoise(P * 0.47 + 3.0) * 0.4;
	const float2 V = Uv + (float2(bhNoise(P * 0.04), bhNoise(P * 0.04 + 9.0)) - 0.5) * 4.0 / B.Win;
	const float3 C = bhPicAt(B, V, 4.0);
	const float T = bhTone(B, V, 4.0);
	const float Line = smoothstep(0.04, 0.14, bhEdge(B, V, 1.7)) * smoothstep(0.15, 0.6, Grit + 0.18);
	const float Side = bhHatch(P, -0.7, 7.0, smoothstep(0.3, 0.95, T), 2.0) * smoothstep(0.35, 0.75, Grit);
	// The palm has gone over the lightest parts.
	const float Palm = smoothstep(0.55, 1.0, T) * 0.3 * (0.6 + 0.8 * bhFbm(P * 0.02));
	const float Wiped = bhFbm(float2(P.x * 0.004, P.y * 0.02) + 3.0 * bhFbm(P * 0.002));
	const float3 Board = B.InkA * (0.75 + 0.55 * Wiped) + 0.012 * Wiped;
	const float3 Stick = lerp(B.InkB, saturate(bhSaturate(C, 1.4) / max(max(C.r, max(C.g, C.b)), 0.02)) * 0.75 + 0.17, B.Detail);
	return lerp(Board, Stick, saturate(Line * 0.95 + Side * 0.75 + Palm));
}

// 22 A map of it: lines of the same height, the land coloured by how high it is.
float3 bhMap(FSdBehind B, float2 Uv)
{
	const float R = 7.0 * B.Size;
	float T = 0.0;
	for (int I = 0; I < 6; ++I)
	{
		const float A = float(I) * 1.0472;
		T += bhTone(B, Uv + float2(cos(A), sin(A)) * R * 0.7 / B.Win, R);
	}
	T /= 6.0;
	const float2 S = bhSlope(B, Uv, R);
	const float N = lerp(8.0, 24.0, B.Detail);
	const float Steep = max(length(S) * N * B.Px, 1e-3);
	const float D = abs(frac(T * N) - 0.5);
	const float D5 = abs(frac(T * N / 5.0) - 0.5) * 5.0;
	const float Fine = (1.0 - smoothstep(0.35, 1.25, (0.5 - D) / Steep)) * smoothstep(0.7, 0.25, Steep);
	const float Bold = (1.0 - smoothstep(0.8, 2.0, (2.5 - D5) / Steep)) * smoothstep(0.9, 0.3, Steep);
	const float Band = (floor(T * N) + 0.5) / N;
	const float3 L = bhLamp(B, Uv * B.Win);
	const float Hill = saturate(0.62 - dot(S, L.xy) * 32.0 * B.Size);
	const float3 Land = lerp(B.InkA, B.InkB, Band) * (0.55 + 0.75 * Hill);
	return lerp(Land, B.InkA * 0.16, saturate(Fine * 0.55 + Bold * 0.85));
}

// 23 Stained glass, the light behind it going slowly by.
float3 bhStained(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 44.0 * B.Size;
	const float4 V = bhCells(P / Step + (float2(bhNoise(P * 0.004), bhNoise(P * 0.004 + 7.0)) - 0.5) * 2.2, 0.9);
	const float2 Mid = P + (V.xy - (P / Step + (float2(bhNoise(P * 0.004), bhNoise(P * 0.004 + 7.0)) - 0.5) * 2.2)) * Step;
	const float3 C = bhPicAt(B, Mid / B.Win, Step * 0.22);
	const float L = max(bhLuma(C), 1e-3);
	const float T = bhLevel(sqrt(L));
	// Glass is coloured through and through: what is a tint in the picture is a colour here.
	const float3 Hue = C / max(max(C.r, max(C.g, C.b)), 0.01);
	const float3 Deep = pow(max(Hue, bhGray(0.02)), bhGray(2.6)) * lerp(float3(0.95, 0.9, 0.7), bhGray(1.0), 0.4);
	const float2 R = bhTurn(P, V.w * BH_TAU);
	const float Streak = bhFbm(R * float2(0.011, 0.06) + V.w * 30.0);
	const float Seed = smoothstep(0.9, 0.99, bhNoise(P * 0.17 + V.w * 50.0));
	// The sun behind the window, and clouds going before it.
	const float2 To = (Uv - float2(0.5 + 0.3 * sin(B.Time * 0.05), 0.3)) * float2(B.Win.x / B.Win.y, 1.0);
	const float Sun = 0.5 + 1.0 * exp(-dot(To, To) * 2.2) + 0.45 * bhNoise(P * 0.0032 + float2(B.Time * 0.05, 0.0));
	const float3 Pane = Deep * (0.07 + 0.72 * bhSq(T)) * (0.62 + 0.8 * Streak) * Sun * (0.85 + 0.35 * V.w) + Deep * Seed * 0.12;
	const float W = lerp(1.5, 4.4, B.Detail);
	const float D = V.z * Step;
	const float Lead = 1.0 - smoothstep(W - B.Px, W + B.Px, D);
	// The lead is round: lit along its back, soldered where three meet.
	const float3 Metal = bhGray(0.006 + 0.1 * bhSq(saturate(1.0 - D / W)) * (0.4 + 0.6 * bhNoise(P * 0.11)));
	return lerp(Pane * (0.45 + 0.55 * smoothstep(0.0, 11.0, D - W)), Metal, Lead);
}

// 24 Mosaic: small stones set by hand, each at its own tilt.
float3 bhStones(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 11.0 * B.Size;
	const float2 Q = P / Step + (float2(bhNoise(P * 0.013), bhNoise(P * 0.013 + 20.0)) - 0.5) * 1.4;
	const float2 I = floor(float2(Q.x + (frac(floor(Q.y) * 0.5) > 0.25 ? 0.5 : 0.0), Q.y));
	const float2 F = frac(float2(Q.x + (frac(floor(Q.y) * 0.5) > 0.25 ? 0.5 : 0.0), Q.y)) - 0.5;
	const float2 H = bhHash2(I);
	const float2 R = bhTurn(F - (H - 0.5) * 0.08, (H.x - 0.5) * 0.34 * B.Detail);
	const float2 Half = 0.43 - 0.07 * bhHash2(I + 5.0);
	const float2 E = abs(R) - Half + 0.09;
	const float D = length(max(E, float2(0.0, 0.0))) + min(max(E.x, E.y), 0.0) - 0.09;
	const float Stone = 1.0 - smoothstep(-B.Px / Step, B.Px / Step, D);
	const float2 At = P - F * Step;
	const float3 C = bhPicAt(B, At / B.Win, Step * 0.4) * (0.78 + 0.5 * H.y);
	const float3 N = normalize(float3((bhHash2(I + 9.0) - 0.5) * 0.7 * B.Detail + R * 0.35, 1.0));
	const float3 L = bhLamp(B, P);
	const float Shine = pow(saturate(dot(N, normalize(L + float3(0.0, 0.0, 1.0)))), 60.0);
	const float3 Grout = float3(0.03, 0.028, 0.026) * (0.7 + 0.6 * bhNoise(P * 0.7));
	return lerp(Grout, bhSaturate(C, 1.2) * (0.72 + 0.5 * saturate(dot(N, L))) + Shine * (0.05 + 0.5 * bhLuma(C)), Stone);
}

// 25 Cross-stitch.
float3 bhStitch(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 9.0 * B.Size;
	const float2 I = floor(P / Step);
	const float2 F = frac(P / Step) - 0.5;
	const float3 C = bhPicAt(B, (I + 0.5) * Step / B.Win, Step * 0.5);
	const float3 Yarn = bhSaturate(C, 1.25) * (0.88 + 0.24 * bhHash(I));
	const float3 L = bhLamp(B, P);
	const float2 A = bhTurn(F, 0.785);
	const float W = 0.2;
	const float Aa = B.Px / Step;
	const float Len = 0.62;
	const float Over = (1.0 - smoothstep(W - Aa, W + Aa, abs(A.y))) * (1.0 - smoothstep(Len - Aa, Len + Aa, abs(A.x)));
	const float Under = (1.0 - smoothstep(W - Aa, W + Aa, abs(A.x))) * (1.0 - smoothstep(Len - Aa, Len + Aa, abs(A.y)));
	const float2 N1 = bhTurn(float2(0.0, A.y / W), -0.785);
	const float2 N2 = bhTurn(float2(A.x / W, 0.0), -0.785);
	const float Twist1 = 0.86 + 0.22 * sin((A.x * 3.0 + A.y * 2.0) * BH_TAU * 1.6);
	const float Twist2 = 0.86 + 0.22 * sin((A.y * 3.0 - A.x * 2.0) * BH_TAU * 1.6);
	const float3 Top = Yarn * (0.66 + 0.55 * saturate(0.45 + 0.7 * dot(N1, L.xy))) * lerp(1.0, Twist1, B.Detail);
	const float Shade = 1.0 - 0.55 * exp(-max(abs(A.y) - W, 0.0) * 9.0) * step(W, abs(A.y));
	const float3 Low = Yarn * 0.86 * (0.66 + 0.55 * saturate(0.45 + 0.7 * dot(N2, L.xy))) * lerp(1.0, Twist2, B.Detail) * Shade;
	const float2 Hole = 0.5 - abs(F);
	const float Cloth = 0.1 + 0.13 * smoothstep(0.04, 0.2, length(Hole)) * (0.8 + 0.2 * sin(P.x * 2.6) * sin(P.y * 2.6));
	return lerp(lerp(Cloth * lerp(bhGray(1.0), bhSaturate(C, 0.6) / max(bhLuma(C), 0.02), 0.25), Low, Under), Top, Over);
}

// 26 Letters: the picture typed out.
float bhGlyph(int N, float2 F)
{
	// Five by five, a bit each: . : - + = o * % # @
	const int M = N <= 0 ? 0 : (N == 1 ? 4194304 : (N == 2 ? 131200 : (N == 3 ? 14336 : (N == 4 ? 145536 : (N == 5 ? 459200 : (N == 6 ? 469440 : (N == 7 ? 22511061 : (N == 8 ? 27070835 : (N == 9 ? 11512810 : 31520686)))))))));
	const int2 G = int2(floor(F * float2(5.0, 5.0)));
	if (G.x < 0 || G.x > 4 || G.y < 0 || G.y > 4)
	{
		return 0.0;
	}
	return float((M >> (G.y * 5 + G.x)) & 1);
}
// 26 Letters: the picture typed out.
float3 bhLetters(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 Step = float2(8.0, 11.0) * B.Size;
	const float2 I = floor(P / Step);
	const float2 At = (I + 0.5) * Step / B.Win;
	const float3 C = bhPicAt(B, At, Step.x * 0.5);
	const float T = bhLevel(sqrt(max(bhLuma(C), 0.0)));
	// (Not two the same side by side: a typed page is never even.)
	const int N = int(clamp(floor(pow(max(T, 0.0), 1.25) * 10.6 + (bhHash(I) - 0.5) * 1.7), 0.0, 10.0));
	const float2 F = (frac(P / Step) - 0.5) * float2(1.3, 1.45) + 0.5;
	// (Read four times: the bits have hard edges.)
	const float2 E = B.Px * 0.3 * float2(1.3, 1.45) / Step;
	const float G = (bhGlyph(N, F + E) + bhGlyph(N, F - E) + bhGlyph(N, F + float2(E.x, -E.y)) + bhGlyph(N, F + float2(-E.x, E.y))) * 0.25;
	const float3 Own = bhSaturate(C / max(max(C.r, max(C.g, C.b)), 0.01), 1.4) * 0.8;
	const float3 Base = B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05);
	const float3 Lit = lerp(Base, Own, B.Detail) * (0.12 + 1.75 * pow(max(T, 0.0), 1.6)) + bhGray(0.5 * pow(max(T, 0.0), 5.0));
	return B.InkB * 0.5 + Lit * G + Lit * 0.07;
}

// 27 Eight bits: large pixels, few colours, their steps mixed by a fixed pattern.
float bhBayer(float2 P)
{
	const int2 I = int2(P);
	const int X = I.x & 3;
	const int Y = I.y & 3;
	const int A = X ^ Y;
	return (float(((A & 1) << 3) | ((Y & 1) << 2) | ((A & 2)) | ((Y & 2) >> 1)) + 0.5) / 16.0;
}
float3 bhBits(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 5.0 * B.Size;
	const float2 I = floor(P / Step);
	const float3 C = bhPicAt(B, (I + 0.5) * Step / B.Win, Step * 0.5);
	const float D = bhBayer(I) - 0.5;
	const float3 Own = bhSq(1.0) * floor(sqrt(saturate(C)) * 5.0 + 0.5 + D * 0.9) / 5.0;
	const float T = floor(bhLevel(sqrt(max(bhLuma(C), 0.0))) * 3.0 + 0.5 + D * 0.9) / 3.0;
	const float3 Two = lerp(B.InkA, B.InkB, T * T * 0.6 + T * 0.4);
	const float2 E = 0.5 - abs(frac(P / Step) - 0.5);
	const float Gap = smoothstep(0.0, 0.12, min(E.x, E.y));
	return lerp(Own * Own, Two, B.Detail) * (0.86 + 0.14 * Gap);
}

// ── Light ────────────────────────────────────────────────────────────────────────────────────────────

// 28 Neon: every outline a tube of light in the dark.
float3 bhNeon(FSdBehind B, float2 Uv)
{
	const float3 C = bhPicAt(B, Uv, 9.0);
	const float E = smoothstep(0.05, 0.15, bhEdge(B, Uv, 1.1 * B.Size));
	const float Mid = smoothstep(0.04, 0.34, bhEdge(B, Uv, 4.5 * B.Size));
	// Its light on the air round it, read at a few places so that it is round.
	float Wide = 0.0;
	for (int I = 0; I < 6; ++I)
	{
		const float A = float(I) * 1.0472;
		Wide += smoothstep(0.03, 0.5, bhEdge(B, Uv + float2(cos(A), sin(A)) * 15.0 * B.Size / B.Win, 13.0 * B.Size));
	}
	Wide /= 6.0;
	const float3 Own = pow(max(C / max(max(C.r, max(C.g, C.b)), 0.02), bhGray(0.0)), bhGray(2.4)) * 1.2;
	const float3 Gas = lerp(B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05), Own, B.Detail);
	const float Breath = 0.9 + 0.1 * sin(B.Time * 0.4 + bhNoise(Uv * 3.0) * 9.0);
	return bhGray(bhLuma(C)) * 0.012 + C * 0.012 + Gas * (Mid * 0.5 + Wide * 0.42) * Breath + lerp(Gas, bhGray(1.0), 0.45) * E * 0.95 * Breath;
}

// 29 X-ray.
float3 bhXray(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = 1.0 - bhTone(B, Uv, max(B.Soft, 1.5));
	const float Deep = 1.0 - bhTone(B, Uv, 12.0 * B.Size);
	const float Rim = smoothstep(0.02, 0.25, bhEdge(B, Uv, 2.2 * B.Size));
	const float V = bhSq(T * 0.55 + Deep * 0.3) + Rim * 0.32 * B.Detail;
	return (V * lerp(float3(0.52, 0.76, 1.0), float3(1.0, 1.0, 1.0), V) + float3(0.002, 0.006, 0.014)) * (0.94 + 0.12 * bhNoise(P * 0.9)) * lerp(bhGray(1.0), B.InkA / max(bhLuma(B.InkA), 0.05), 0.2);
}

// 30 An old tube: its phosphor stripes and the lines of its beam.
float3 bhTube(FSdBehind B, float2 Uv)
{
	const float2 Q = (Uv - 0.5) * 2.0;
	const float2 V = 0.5 + 0.5 * Q * (1.0 + 0.035 * B.Detail * dot(Q.yx, Q.yx));
	const float2 P = V * B.Win;
	const float Line = 4.0 * B.Size;
	const float Row = floor(P.y / Line);
	const float3 C = bhPicAt(B, float2(V.x, (Row + 0.5) * Line / B.Win.y), Line * 0.4);
	const float Y = frac(P.y / Line) - 0.5;
	const float3 W = 0.17 + 0.2 * sqrt(saturate(C));
	const float3 Beam = exp(-Y * Y / (2.0 * W * W)) / (W * 3.0);
	const float X = frac(P.x / (3.0 * max(B.Size, B.Px)));
	const float3 Stripe = float3(bhLine(X - 0.17, 0.13, 0.09), bhLine(X - 0.5, 0.13, 0.09), bhLine(X - 0.83, 0.13, 0.09)) * 1.7 + 0.32;
	const float3 Glow = bhPicAt(B, V, 14.0) * 0.16;
	const float In = smoothstep(1.02, 0.98, max(abs(Q.x), abs(Q.y)) * (1.0 + 0.035 * B.Detail));
	return (C * Beam * Stripe * 1.5 + Glow) * lerp(1.0, In, B.Detail) * (1.0 - 0.25 * B.Detail * dot(Q, Q) * 0.5);
}

// 31 Aurora over it at night.
float3 bhAurora(FSdBehind B, float2 Uv)
{
	const float3 C = bhPic(B, Uv);
	const float3 Night = pow(max(bhLuma(C), 0.0), 1.2) * float3(0.16, 0.28, 0.55) * 0.5 + float3(0.001, 0.003, 0.009);
	float3 Sky = float3(0.0, 0.0, 0.0);
	const float X = Uv.x * B.Win.x / B.Win.y / B.Size;
	for (int I = 0; I < 3; ++I)
	{
		const float K = float(I);
		// A curtain: its foot folds to and fro, its rays stand straight up from it, brighter where it turns away.
		const float Way = X * (1.1 + 0.45 * K) + K * 5.3 + B.Time * 0.012 * (K - 1.0);
		const float2 At = float2(Way * 1.3, K * 9.0 + B.Time * 0.025);
		const float Fold = bhNoise(At) * 0.66 + bhNoise(At * 2.3 + 7.0) * 0.34;
		const float Fold2 = bhNoise(At + float2(0.026, 0.0)) * 0.66 + bhNoise((At + float2(0.026, 0.0)) * 2.3 + 7.0) * 0.34;
		const float Turned = saturate(0.35 + abs(Fold2 - Fold) * 26.0);
		const float Foot = 0.12 + 0.52 * Fold + 0.09 * K;
		if (Uv.y > Foot + 0.03)
		{
			continue;
		}
		const float Tall = 0.26 + 0.34 * bhNoise(float2(Way * 2.6, B.Time * 0.05 + K));
		const float Up = (Foot - Uv.y) / Tall;
		const float U = Way + Fold * 0.9;
		const float Ray = 0.12 + 1.15 * bhSq(bhNoise(float2(U * 34.0, B.Time * 0.1 + K * 5.0))) + 0.55 * bhNoise(float2(U * 90.0, 4.0 + B.Time * 0.07)) * bhNoise(float2(U * 11.0, 9.0 - B.Time * 0.05));
		const float There = smoothstep(0.34, 0.62, bhNoise(float2(Way * 1.15 - B.Time * 0.02, K * 3.0 + 2.0)));
		const float Sheet = smoothstep(-0.035, 0.05, Up) * exp(-max(Up, 0.0) * 2.1) * Ray * There * Turned;
		Sky += lerp(B.InkA, B.InkB, smoothstep(0.05, 0.95, Up)) * Sheet * (1.0 - 0.18 * K);
	}
	const float2 S = floor(Uv * B.Win / 2.0);
	const float Star = smoothstep(0.9985, 1.0, bhHash(S)) * (1.0 - smoothstep(0.35, 0.75, Uv.y)) * 0.5;
	return Night * (1.0 + 3.0 * Sky) + Sky * lerp(0.6, 2.2, B.Detail) + Star;
}

// 32 Lights out of focus.
float3 bhBokeh(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float R = 40.0 * B.Size;
	const float3 Far = bhSaturate(bhSoft(B, Uv, 40.0 * B.Size), 1.35);
	float3 Sum = Far * Far * 0.3 + Far * 0.2;
	for (int S = 0; S < 3; ++S)
	{
		const float K = float(S);
		const float Step = R * (S == 0 ? 1.3 : (S == 1 ? 0.85 : 0.5));
		const float2 Drift = float2(sin(B.Time * 0.05 + K), cos(B.Time * 0.04 + K * 2.0)) * R * 0.5;
		const float2 I = floor((P + Drift) / Step);
		for (int Y = -1; Y <= 1; ++Y)
		{
			for (int X = -1; X <= 1; ++X)
			{
				const float2 G = I + float2(float(X), float(Y));
				const float2 H = bhHash2(G + K * 40.0);
				const float2 At = (G + 0.2 + 0.6 * H) * Step - Drift;
				const float3 C = bhPicAt(B, At / B.Win, Step * 0.14);
				const float T = bhLevel(sqrt(max(bhLuma(C), 0.0)));
				const float Rad = Step * (0.3 + 0.5 * bhHash(G + 70.0 + K));
				const float D = length(P - At);
				const float Disc = 1.0 - smoothstep(Rad - 1.5, Rad + 1.5, D);
				const float Rim = 0.5 + 0.75 * pow(saturate(D / Rad), 5.0);
				const float3 Hue = pow(max(C / max(max(C.r, max(C.g, C.b)), 0.02), bhGray(0.0)), bhGray(1.9));
				Sum += Hue * Disc * Rim * smoothstep(lerp(0.85, 0.42, B.Detail), 0.95, T) * step(0.35, H.y) * 0.85;
			}
		}
	}
	return Sum;
}

// 33 Shadow play: cut figures before a lit sheet.
float3 bhShadow(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, 2.6 * B.Size);
	const float Far = bhTone(B, Uv, 11.0 * B.Size);
	const float2 Q = (Uv - float2(0.5 + 0.05 * sin(B.Time * 0.13), 0.46)) * float2(B.Win.x / B.Win.y, 1.0);
	const float Lamp = 0.14 + 1.0 * exp(-dot(Q, Q) * 1.9);
	const float Weave = 0.93 + 0.05 * sin(P.x * 1.9) + 0.05 * sin(P.y * 1.9) + 0.16 * (bhFbm(P * 0.02) - 0.5);
	const float Near = 1.0 - smoothstep(0.33, 0.39, T);
	const float Mid = (1.0 - smoothstep(0.5, 0.58, bhTone(B, Uv, 5.0 * B.Size))) * 0.42;
	const float Back = (1.0 - smoothstep(0.55, 0.78, Far)) * 0.34;
	const float3 Sheet = lerp(B.InkA, B.InkB, Lamp) * Lamp * Weave;
	// Holes punched in a row along the figures' edges let the light through.
	const float Along = bhEdge(B, Uv, 6.0 * B.Size);
	const float Row = smoothstep(0.05, 0.09, Along) * smoothstep(0.2, 0.13, Along) * smoothstep(0.3, 0.2, T);
	const float Punch = bhDots(P, 10.0 * B.Size, 0.5, 0.16, B.Px) * Row * B.Detail;
	return lerp(Sheet * (1.0 - Back) * (1.0 - Mid), float3(0.006, 0.004, 0.004), Near * (1.0 - Punch));
}

// ── Glass, water, air ────────────────────────────────────────────────────────────────────────────────

// 34 Under water.
float bhCaustic(float2 Q, float T)
{
	float2 I = Q;
	float C = 1.0;
	for (int N = 0; N < 4; ++N)
	{
		const float K = T * (1.0 - 0.35 / float(N + 1));
		I = Q + float2(cos(K - I.x) + sin(K + I.y), sin(K - I.y) + cos(K + I.x));
		C += 1.0 / max(length(float2(Q.x / (sin(I.x + K) / 0.006 + 1e-4), Q.y / (cos(I.y + K) / 0.006 + 1e-4))), 1e-3);
	}
	C = 1.17 - pow(max(C / 4.0, 0.0), 1.4);
	return pow(abs(C), 8.0);
}
float3 bhDeep(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = B.Time * 0.4;
	const float2 N = float2(bhNoise(P * 0.012 + float2(T * 0.5, T * 0.2)), bhNoise(P * 0.012 + float2(40.0 - T * 0.3, T * 0.45))) - 0.5;
	const float2 V = Uv + N * 22.0 * B.Size * B.Detail / B.Win;
	const float Down = Uv.y;
	// (The deeper the water, the more of its colour is in what comes through.)
	const float3 C = bhPicAt(B, V, 2.0) * pow(max(bhThrough(B.InkA), bhGray(0.004)), bhGray(lerp(0.37, 1.0, Down))) * lerp(1.05, 0.82, Down);
	const float L = min(bhCaustic(frac(P * 0.0032 + N * 0.12) * BH_TAU - 250.0, T + 20.0), 1.0);
	const float X = Uv.x * B.Win.x / B.Win.y - Down * 0.25;
	const float Shaft = bhNoise(float2(X * 7.0 + T * 0.1, T * 0.12)) * bhNoise(float2(X * 17.0 - T * 0.12, 5.0)) * exp(-Down * 1.5);
	return C * (0.75 + 0.9 * L * (1.0 - 0.5 * Down)) + bhMixed(float3(0.02, 0.16, 0.2), B.InkA, float3(0.0802, 0.5029, 0.8148)) * (L * 0.2 * (1.0 - Down) + Shaft * 1.3) + bhMixed(float3(0.0, 0.012, 0.026), B.InkA, float3(0.0802, 0.5029, 0.8148));
}

// 35 A wet window: each drop holds the picture upside down.
float3 bhDrop(float2 P, float Step, float Seed, float T, float Slide)
{
	// xy the way it bends, z how much of a drop is there.
	const float2 Q = float2(P.x, P.y + Slide * T) / Step;
	const float2 I = floor(Q);
	float3 Out = float3(0.0, 0.0, 0.0);
	for (int Y = -1; Y <= 1; ++Y)
	{
		for (int X = -1; X <= 1; ++X)
		{
			const float2 G = I + float2(float(X), float(Y));
			const float2 H = bhHash2(G + Seed);
			const float R = 0.1 + 0.34 * bhSq(H.x) * step(0.35, H.y);
			float2 D = Q - (G + 0.25 + 0.5 * bhHash2(G + Seed + 4.0));
			D.y *= D.y < 0.0 ? 0.8 : 1.12;
			const float E = length(D) / max(R, 1e-3);
			if (E < 1.0 && H.y > 0.35)
			{
				Out = float3(D / R, 1.0 - smoothstep(0.86, 1.0, E));
			}
		}
	}
	return Out;
}
float3 bhRain(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 Small = bhDrop(P, 15.0 * B.Size, 3.0, 0.0, 0.0);
	const float3 Mid = bhDrop(P + float2(0.0, 0.0), 44.0 * B.Size, 11.0, 0.0, 0.0);
	// A few that run, each in a column of its own, and what they wipe clear.
	const float Col = 78.0 * B.Size;
	const float Ci = floor(P.x / Col);
	const float2 H = bhHash2(float2(Ci, 5.0));
	const float Cx = (Ci + 0.3 + 0.4 * H.x) * Col + sin(P.y * 0.021 / B.Size + H.y * 9.0) * 4.0 * B.Size + sin(P.y * 0.057 / B.Size) * 2.0 * B.Size;
	const float Way = B.Win.y * 1.5;
	const float Head = frac(B.Time * (0.012 + 0.022 * H.y) + H.x) * Way - Way * 0.12;
	const float Hr = (6.5 + 5.0 * H.y) * B.Size;
	float2 Hd = float2(P.x - Cx, P.y - Head);
	Hd.y *= Hd.y < 0.0 ? 0.62 : 1.1;
	const float He = length(Hd) / Hr;
	const float Run = (1.0 - smoothstep(0.88, 1.0, He)) * step(0.35, H.y);
	const float Track = bhLine(P.x - Cx, Hr * 0.62, 1.5) * smoothstep(0.0, 14.0, Head - P.y) * smoothstep(B.Win.y * 0.55, 0.0, Head - P.y) * step(0.35, H.y);
	float3 D = Small.z > 0.0 ? Small : float3(0.0, 0.0, 0.0);
	D.z *= 1.0 - Track;
	if (Mid.z > 0.0 && Track < 0.5)
	{
		D = Mid;
	}
	if (Run > 0.0)
	{
		D = float3(Hd / Hr, Run);
	}
	const float Mist = lerp(3.0, 20.0, B.Detail);
	const float3 Fogged = bhSoft(B, Uv, Mist) * 0.86 + 0.012;
	const float3 Pane = lerp(bhSaturate(Fogged, B.Sat * 0.9), bhPicAt(B, Uv, 1.5), Track * 0.75);
	const float2 Bend = D.xy * (0.35 + 0.65 * dot(D.xy, D.xy));
	const float3 In = bhPicAt(B, Uv - Bend * 105.0 * B.Size / B.Win, 2.0) * (1.12 - 0.55 * smoothstep(0.55, 1.0, length(D.xy)));
	const float3 L = bhLamp(B, P);
	const float Glint = smoothstep(0.3, 0.05, length(D.xy - normalize(L.xy + 1e-4) * 0.52)) * 0.4;
	return lerp(Pane * bhThrough(B.InkA), In * bhThrough(B.InkA) + Glint, D.z);
}

// 36 Ice: it grows in from the edges of the glass and of the window.
float3 bhIce(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 In = min(Uv, 1.0 - Uv) * B.Win;
	const float Edge = min(In.x, In.y);
	// How far into the glass it is: the glass's own share round there.
	float M = 0.0;
	for (int I = 0; I < 8; ++I)
	{
		const float A = float(I) * 0.7854 + 0.3;
		M += BH_MASK(saturate(Uv + float2(cos(A), sin(A)) * (I % 2 == 0 ? 26.0 : 60.0) * B.Size / B.Win));
	}
	M *= 0.125;
	const float Deep = min(Edge / (B.Size * 110.0), B.Open > 0.5 ? 9.0 : bhSq(M) * 1.6);
	// Ferns: every patch of it is one leaf, a rib with barbs to both sides, small ones on those; three layers over one another.
	float H = 0.0;
	float2 N = float2(0.0, 0.0);
	for (int K = 0; K < 3; ++K)
	{
		const float S = K == 0 ? 150.0 : (K == 1 ? 84.0 : 47.0);
		const float2 Q0 = P / S + float(K) * 13.7 + (float2(bhNoise(P * 0.011 + float(K)), bhNoise(P * 0.011 + 5.0)) - 0.5) * 0.5;
		const float4 V = bhCells(Q0, 0.95);
		const float A = V.w * BH_TAU;
		float2 Q = bhTurn((Q0 - V.xy) * S, -A);
		Q.y += Q.x * Q.x * 0.0035 * (V.w - 0.5) * 4.0;
		const float Side = abs(Q.y);
		const float Barb = abs(frac((Q.x - Side * 0.62) / 9.0 + V.w) - 0.5) * 2.0;
		const float Barb2 = abs(frac((Q.x * 0.55 + Side * 0.9) / 3.6 + V.w * 3.0) - 0.5) * 2.0;
		const float Rib = exp(-Side * 0.55);
		const float Leaf = saturate(1.0 - Side / (S * 0.52));
		const float Fern = max(Rib, (bhSq(1.0 - Barb) * 0.85 + bhSq(1.0 - Barb2) * 0.35) * Leaf) * smoothstep(0.0, 0.07, V.z);
		H = max(H, Fern * (0.65 + 0.35 * V.w));
		N += bhTurn(float2(0.62, Q.y > 0.0 ? 1.0 : -1.0) * (Barb - 0.5), A) * Leaf * 0.6;
	}
	const float Reach = lerp(0.3, 2.6, B.Detail);
	const float Grow = smoothstep(Reach + 0.3, Reach - 0.35, Deep + (0.45 - H) * 0.8 + (bhFbm(P * 0.012) - 0.5) * 1.6);
	const float Thick = smoothstep(Reach + 0.1, Reach - 1.3, Deep + (bhFbm(P * 0.012) - 0.5) * 1.2);
	const float3 C = bhPic(B, Uv);
	const float3 Seen = bhPicSoft(B, Uv + N * 9.0 * B.Size / B.Win, lerp(2.0, 9.0, Thick));
	const float3 L = bhLamp(B, Uv * B.Win);
	const float Spark = pow(saturate(0.42 + 0.7 * dot(N, L.xy)), 5.0);
	const float Bright = 0.12 + bhSq(bhL(B, Uv, 60.0)) * 0.9;
	const float3 Ice = Seen * lerp(bhMixed(float3(0.92, 0.97, 1.0), B.InkA, float3(0.5972, 0.7605, 0.9216)), bhMixed(float3(0.6, 0.76, 0.92), B.InkA, float3(0.5972, 0.7605, 0.9216)), Thick) + bhMixed(float3(0.8, 0.92, 1.0), B.InkA, float3(0.5972, 0.7605, 0.9216)) * (0.1 * Thick + 0.62 * bhSq(H) * (0.5 + 0.5 * Thick) + 0.45 * Spark * H) * Bright;
	return lerp(C, Ice, Grow);
}

// 37 Reeded glass: ribs, each a lens.
float3 bhReeds(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 Q = bhTurn(P, B.Angle);
	const float Step = 22.0 * B.Size;
	const float X = frac(Q.x / Step) * 2.0 - 1.0;
	const float Bend = X * (0.35 + 0.65 * X * X);
	const float2 Off = bhTurn(float2(Bend * Step * lerp(0.7, 2.6, B.Detail), 0.0), -B.Angle);
	const float2 E = bhTurn(float2(Bend * Step * 0.05, 0.0), -B.Angle);
	const float2 V = Uv - Off / B.Win;
	const float3 C = float3(bhPicAt(B, V - E / B.Win, 2.0).r, bhPicAt(B, V, 2.0).g, bhPicAt(B, V + E / B.Win, 2.0).b);
	const float3 L = bhLamp(B, P);
	const float Side = dot(bhTurn(float2(1.0, 0.0), -B.Angle), L.xy);
	const float Shine = pow(saturate(1.0 - abs(X - Side * 0.7)), 14.0) * 0.16;
	return C * bhThrough(B.InkA) * (1.05 - 0.5 * pow(abs(X), 7.0)) + Shine * (0.25 + C);
}

// 38 Kaleidoscope, turning slowly.
float3 bhKaleido(FSdBehind B, float2 Uv)
{
	const float2 P = (Uv - 0.5) * float2(B.Win.x / B.Win.y, 1.0);
	const float N = floor(lerp(3.0, 9.99, B.Detail));
	const float R = length(P);
	const float Wedge = BH_TAU / N;
	float A = atan2(P.y, P.x) + B.Time * 0.03;
	A = abs(frac(A / Wedge) - 0.5) * Wedge;
	float2 Q = float2(cos(A), sin(A)) * R / B.Size;
	Q = bhTurn(Q, 0.4 + B.Time * 0.021) + float2(0.13 * sin(B.Time * 0.037), 0.1 * cos(B.Time * 0.029));
	// The mirrors repeat it past its own edge.
	const float2 V = 1.0 - abs(1.0 - 2.0 * frac((Q * float2(B.Win.y / B.Win.x, 1.0) + 0.5) * 0.5));
	const float Seam = smoothstep(0.0, 0.004, min(A, Wedge * 0.5 - A) * R);
	return bhPicAt(B, V, 1.5) * bhThrough(B.InkA) * (0.82 + 0.18 * Seam) * (1.0 - 0.3 * smoothstep(0.3, 1.0, R));
}

// 39 Prism: the colours part, the further from the pointer the more.
float3 bhPrism(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 From = lerp(B.Win * 0.5, B.Mouse, B.Hand);
	const float2 To = (P - From) / max(B.Win.y, 1.0);
	const float2 Off = (normalize(To + 1e-5) * smoothstep(0.02, 0.9, length(To)) * B.Detail + float2(cos(B.Angle), sin(B.Angle)) * (1.0 - B.Detail)) * 26.0 * B.Size / B.Win;
	const float Blur = length(Off * B.Win) * 0.09 + 0.6;
	float3 S = float3(0.0, 0.0, 0.0);
	float3 W = float3(0.0, 0.0, 0.0);
	for (int I = 0; I < 15; ++I)
	{
		const float K = float(I) / 14.0;
		const float3 Hue = saturate(float3(1.5 - abs(K * 4.0 - 0.4), 1.5 - abs(K * 4.0 - 2.0), 1.5 - abs(K * 4.0 - 3.6)));
		S += bhPicAt(B, Uv + Off * (K - 0.5) * 2.0, Blur) * Hue;
		W += Hue;
	}
	return bhSaturate(S / W, 1.2) * bhThrough(B.InkA);
}

// 40 Still water: rings going out slowly.
float3 bhRings(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	float2 N = float2(0.0, 0.0);
	for (int I = 0; I < 4; ++I)
	{
		const float K = float(I);
		const float Age = frac(B.Time * 0.035 + K * 0.25);
		const float Turn = floor(B.Time * 0.035 + K * 0.25);
		const float2 At = I == 0 ? lerp(B.Win * float2(0.6, 0.42), B.Mouse, B.Hand) : bhHash2(float2(Turn, K * 7.0)) * B.Win;
		const float2 D = P - At;
		const float R = length(D);
		const float Front = Age * 760.0 * B.Size;
		const float Far = R - Front;
		const float Wave = sin(Far * 0.15 / B.Size) * exp(-Far * Far / (9000.0 * B.Size * B.Size)) * sin(Age * 3.14159) * smoothstep(0.0, 30.0, R);
		N += D / max(R, 1.0) * Wave;
	}
	N += (float2(bhNoise(P * 0.01 + B.Time * 0.1), bhNoise(P * 0.01 + 30.0 - B.Time * 0.08)) - 0.5) * 0.35;
	const float3 L = bhLamp(B, P);
	const float3 C = bhPicAt(B, Uv + N * 15.0 * B.Size * lerp(0.4, 1.6, B.Detail) / B.Win, 1.5);
	const float Shine = pow(saturate(dot(normalize(float3(N * 0.9, 1.0)), normalize(L + float3(0.0, 0.0, 1.0)))), 50.0);
	return C * bhThrough(B.InkA) * (1.0 + 0.45 * dot(N, L.xy)) + max(Shine - 0.35, 0.0) * 0.12;
}

// 41 Heat in the air.
float3 bhHaze(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Rise = lerp(0.3, 1.0, smoothstep(0.0, 1.0, Uv.y));
	const float2 N = float2(bhFbm(float2(P.x * 0.034, P.y * 0.013 + B.Time * 0.5)), bhFbm(float2(P.x * 0.028 + 20.0, P.y * 0.016 + B.Time * 0.62))) - 0.5;
	const float2 V = Uv + N * 58.0 * B.Size * B.Detail * Rise / B.Win;
	const float3 C = bhPicAt(B, V, 1.0 + 4.0 * Rise * B.Detail);
	return C * lerp(float3(1.0, 1.0, 1.0), bhThrough(B.InkA) * 1.28, Rise * 0.8) + bhMixed(float3(0.07, 0.03, 0.008), B.InkA, float3(1.0000, 0.7529, 0.5520)) * Rise * (0.6 + 1.4 * N.x);
}

// 42 Morning mist: it lies low, rolls by, and thins where the pointer is.
float3 bhMist(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = B.Time * 6.0;
	const float2 Q = P * 0.0042;
	const float2 W = float2(bhFbm(Q + float2(T * 0.006, 0.0)), bhFbm(Q + float2(5.0, T * 0.004)));
	const float M = bhFbm(Q * float2(1.0, 2.1) + W * 1.7 + float2(T * 0.011, 0.0));
	const float Low = lerp(0.35, 1.0, smoothstep(0.1, 0.95, Uv.y));
	const float Near = BH_NEAR(Uv);
	const float2 To = (Uv * B.Win - B.Mouse) / max(B.Win.y * 0.28, 1.0);
	const float Thin = 1.0 - 0.85 * B.Hand * exp(-dot(To, To) * 2.0);
	const float K = saturate(smoothstep(0.22, 0.85, M * (0.6 + 0.8 * Low)) * lerp(0.6, 1.35, B.Detail) * (1.25 - 0.75 * Near)) * Thin;
	const float3 C = lerp(bhPicAt(B, Uv, 1.0), bhSoft(B, Uv, 12.0), K);
	const float3 Air = lerp(B.InkB, bhAt(B, float2(Uv.x, 0.3), 200.0) * 1.6 + 0.02, 0.5);
	return lerp(C, Air * (0.75 + 0.5 * M), K * 0.86);
}

// 43 Paper cut: six sheets one above the other, a lamp over them.
float3 bhCut(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float R = 5.5 * B.Size;
	const float N = 6.0;
	const float3 L = bhLamp(B, P);
	const float2 Way = normalize(L.xy + 1e-4);
	const float2 Shake = (float2(bhNoise(P * 0.02), bhNoise(P * 0.02 + 8.0)) - 0.5) * 8.0 * B.Size / B.Win;
	const float T = bhTone(B, Uv + Shake, R);
	const float K = min(floor(T * N), N - 1.0);
	// What stands above it, toward the lamp, throws its shade here.
	float Shade = 0.0;
	for (int I = 1; I <= 7; ++I)
	{
		const float D = float(I) * 2.6 * B.Size;
		const float Up = floor(bhTone(B, Uv + Shake + Way * D / B.Win, R) * N) - K;
		Shade = max(Shade, saturate(Up - (D / (B.Size * 11.0))) * (1.0 - D / (B.Size * 22.0)));
	}
	const float Rim = saturate(floor(bhTone(B, Uv + Shake - Way * 1.3 / B.Win, R) * N) * -1.0 + K);
	const float3 Own = bhPicAt(B, Uv, 26.0 * B.Size);
	const float V = (K + 0.6) / N;
	const float3 Two = V < 0.5 ? lerp(B.InkA * 0.18, B.InkA, V * 2.0) : lerp(B.InkA, B.InkB, V * 2.0 - 1.0);
	const float3 Paper = lerp(Two, bhSaturate(Own / max(bhLuma(Own), 0.02), 1.1) * (0.03 + 0.55 * V * V), B.Detail);
	const float Fibre = 0.92 + 0.14 * bhNoise(P * 0.55) * bhNoise(P * 0.17 + 5.0) + 0.05 * bhNoise(P * 1.2);
	return Paper * Fibre * (1.0 - 0.72 * Shade) * (1.0 + 0.35 * Rim);
}

// 44 Hologram foil: it splits the light by where you look from.
float3 bhFoil(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, 1.6);
	const float2 S = bhSlope(B, Uv, 6.0 * B.Size);
	const float4 V = bhCells(P / (64.0 * B.Size), 0.92);
	const float A = V.w * BH_TAU;
	const float2 Lean = lerp(float2(sin(B.Time * 0.12), cos(B.Time * 0.09)), (B.Mouse / B.Win - 0.5) * 2.4, B.Hand);
	const float2 Way = float2(cos(A), sin(A));
	// Every cell bends the light its own way, every slope of the picture too; a broad band of colour goes over all of it.
	const float Phase = dot(P, float2(0.0011, 0.0016)) / B.Size + dot(Lean, float2(0.5, 0.35)) + dot(Way, Lean) * 0.22 + dot(P, Way) * 0.0011 / B.Size + dot(S, float2(0.7, 0.7) + Lean) * 9.0;
	const float3 Rain = 0.5 + 0.5 * cos(BH_TAU * (Phase + float3(0.0, 0.33, 0.67)));
	const float3 Soft = bhSaturate(Rain, 0.75) * 0.75 + 0.3;
	const float Fine = 0.94 + 0.06 * sin(dot(P, Way) * 1.9 / B.Size);
	const float Cut = smoothstep(0.0, 0.05, V.z);
	const float Flash = pow(saturate(0.5 + 0.5 * cos(BH_TAU * (Phase * 0.5 + V.w))), 10.0);
	const float V2 = 0.045 + 0.66 * bhSq(T);
	const float3 Silver = bhGray(V2) * float3(0.93, 0.97, 1.0);
	return (lerp(Silver, V2 * Soft * 1.35, 0.25 + 0.75 * B.Detail) + Flash * 0.16 * (0.3 + T)) * Fine * (0.8 + 0.2 * Cut);
}

// 45 Marbled paper: the colours floated on water and drawn through with a comb.
float3 bhMarble(FSdBehind B, float2 Uv)
{
	const float2 P0 = Uv * B.Win;
	const float T = B.Time * 0.03;
	float2 P = P0 / (240.0 * B.Size);
	for (int I = 0; I < 4; ++I)
	{
		const float K = float(I) + 1.0;
		P += float2(sin(P.y * 1.1 * K + T + K * 1.7), cos(P.x * 1.0 * K - T * 0.8 + K * 2.3)) * 0.36 / K * lerp(0.5, 1.5, B.Detail);
	}
	// The comb: its teeth pull every band to a point, up in one row and down in the next.
	const float2 Q = P * 240.0;
	const float Tooth = abs(frac(Q.x / 58.0) - 0.5) * 2.0;
	const float Pull = (1.0 - sqrt(max(1.0 - bhSq(1.0 - Tooth), 0.0))) * 30.0;
	const float H = (Q.y + Pull + (bhNoise(Q * 0.03) - 0.5) * 9.0) / 11.0;
	const float Id = floor(H);
	const float F = frac(H);
	const float R = bhHash(float2(Id, 3.0));
	const float Wide = 0.36 + 0.5 * bhHash(float2(Id, 9.0));
	const float2 Swirl = (P - P0 / (240.0 * B.Size)) * 240.0 * B.Size * 0.25;
	const float3 C = bhSaturate(bhPicAt(B, Uv + (Swirl + float2(0.0, (R - 0.5) * 26.0)) / B.Win, 7.0), 1.45);
	const float L = bhLevel(sqrt(max(bhLuma(C), 0.0)));
	const float3 One = C * (0.62 + 0.75 * R) + 0.02 * R;
	const float3 Two = R < 0.26 ? lerp(C, B.InkA, 0.86) : (R > 0.86 ? B.InkB * (0.35 + 0.75 * L) : C * (1.5 - 0.95 * R));
	const float Aa = 1.6 * B.Px / (11.0 * B.Size);
	const float K = smoothstep(Wide - Aa, Wide + Aa, F) * smoothstep(1.0 + Aa * 0.5, 1.0 - Aa, F);
	return lerp(One, Two, K) * (0.95 + 0.08 * bhNoise(P0 * 0.6));
}

// 46 A raked garden: the picture lies in the sand as its lines.
float3 bhSand(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float R = 9.0 * B.Size;
	const float Form = bhTone(B, Uv, R);
	const float2 S = bhSlope(B, Uv, R);
	const float Step = 9.0 * B.Size;
	const float2 Q = bhTurn(P, B.Angle);
	const float2 G = bhTurn(S, B.Angle);
	const float Rake = lerp(12.0, 56.0, B.Detail) * B.Size;
	const float H = (Q.y + Form * Rake) / Step;
	const float X = frac(H) - 0.5;
	// The way the furrow's side faces, and the picture's own slope: it lies in the sand as low hills.
	const float2 Across = normalize(bhTurn(float2(0.0, 1.0) + G * Rake, -B.Angle));
	const float Steep = length(float2(0.0, 1.0) + G * Rake);
	const float Furrow = sin(X * BH_TAU) * smoothstep(3.2, 1.2, Steep) * smoothstep(0.1, 0.5, Steep);
	const float3 N = normalize(float3(Across * Furrow * 0.34 - S * 15.0 * B.Size, 1.0));
	const float3 L = normalize(bhLamp(B, P) + float3(0.0, 0.0, -0.15));
	const float2 Cell = floor(P / max(1.2, B.Px));
	const float Grain = bhHash(Cell);
	const float Lit = saturate(dot(N, L) * 1.12 - 0.1) * (0.9 + 0.18 * Grain);
	const float Glint = smoothstep(0.995, 1.0, bhHash(Cell + 40.0)) * 0.22;
	const float3 Sand = lerp(B.InkA * 0.5, B.InkB, smoothstep(0.12, 0.95, Lit)) * (0.34 + 0.82 * Form);
	return Sand * (0.93 + 0.14 * bhNoise(P * 0.03)) + Glint * B.InkB * Form;
}

// 47 Kintsugi: broken, and mended with gold.
float3 bhGold(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 W = (float2(bhFbm(P * 0.011), bhFbm(P * 0.011 + 50.0)) - 0.5) * 60.0 + (float2(bhNoise(P * 0.07), bhNoise(P * 0.07 + 9.0)) - 0.5) * 7.0;
	const float Step = 215.0 * B.Size;
	const float4 V = bhCells((P + W) / Step, 0.98);
	const float D = V.z * Step;
	const float Wide = lerp(1.4, 4.6, B.Detail) * (0.55 + 0.9 * bhNoise(P * 0.021 + 3.0));
	const float Aa = B.Px;
	const float On = 1.0 - smoothstep(Wide - Aa, Wide + Aa, D);
	const float3 L = bhLamp(B, P);
	const float Round = saturate(D / max(Wide, 0.1));
	const float Lump = bhNoise(P * 0.16) * 0.6 + bhNoise(P * 0.5) * 0.4;
	const float Shine = pow(saturate(1.0 - abs(Round * 0.8 - 0.25 - 0.5 * L.x * (Lump - 0.5))), 5.0);
	const float3 Metal = B.InkB * (0.3 + 0.55 * Lump + 1.05 * Shine);
	// Each shard shows its part a little moved and turned to the light; the glaze is dark.
	const float2 Off = (bhHash2(float2(V.w * 91.0, V.w * 17.0)) - 0.5) * 16.0 * B.Size;
	const float3 C = bhSaturate(bhPicAt(B, Uv + Off / B.Win, max(B.Soft, 1.5)), 0.55);
	const float3 Glaze = C * lerp(bhGray(0.9), B.InkA * 2.0 + 0.3, 0.45) * (0.72 + 0.5 * V.w);
	const float Under = 1.0 - 0.5 * exp(-max(D - Wide, 0.0) * 0.35);
	return lerp(Glaze * Under, Metal, On);
}

// ── Fifteen more of each since 2026-12-27 ────────────────────────────────────────────────────────────

// The colour alone, at its fullest.
float3 bhPure(float3 C, float K) { return pow(max(C / max(max(C.r, max(C.g, C.b)), 0.02), float3(0.0, 0.0, 0.0)), bhGray(K)); }
// How far from a box with round corners (inside below 0).
float bhBox(float2 P, float2 Half, float R)
{
	const float2 E = abs(P) - Half + R;
	return length(max(E, float2(0.0, 0.0))) + min(max(E.x, E.y), 0.0) - R;
}
// The way up of the noise.
float2 bhPush(float2 P)
{
	return float2(bhNoise(P + float2(0.35, 0.0)) - bhNoise(P - float2(0.35, 0.0)), bhNoise(P + float2(0.0, 0.35)) - bhNoise(P - float2(0.0, 0.35))) / 0.7;
}
// The picture as a relief: which way its surface looks. Large forms and small ones.
float3 bhRaised(FSdBehind B, float2 Uv, float Px, float Deep)
{
	const float2 S = bhSlope(B, Uv, Px) * Px + bhSlope(B, Uv, Px * 3.2) * Px * 2.4 + bhSlope(B, Uv, Px * 9.0) * Px * 5.0;
	return normalize(float3(-S * Deep, 1.0));
}
// A thing so hot that it shines: from the first dark red to white.
float3 bhFire(float T) { return float3(1.6 * smoothstep(0.02, 0.6, T), 0.95 * bhSq(smoothstep(0.2, 0.95, T)), 0.6 * bhSq(smoothstep(0.55, 1.15, T))); }
// The leaves of it, 0..1.
float bhLeaf(float3 C) { return saturate((C.g - 0.8 * C.b - 0.35 * C.r) * 5.0 / max(bhLuma(C), 0.03)) * smoothstep(0.0, 0.03, bhLuma(C)); }

// 48 Autochrome, 1907: colours from grains of dyed potato starch.
float3 bhStarch(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 2.7 * B.Size;
	const float3 C = bhSaturate(bhPicAt(B, Uv, 2.2 * B.Size), 1.35);
	const float4 V = bhCells(P / Step, 0.95);
	const float3 Dye = V.w < 0.34 ? float3(1.0, 0.3, 0.06) : (V.w < 0.68 ? float3(0.2, 0.9, 0.16) : float3(0.3, 0.12, 1.0));
	// Each grain lets its own share of the light through; soot fills the gaps.
	const float Pass = dot(C, Dye) / dot(Dye, float3(1.0, 1.0, 1.0));
	const float3 Grain = lerp(C, Dye * Pass * 2.7, 0.62) * (0.8 + 0.4 * frac(V.w * 37.0)) * (0.55 + 0.45 * smoothstep(0.0, 0.16, V.z));
	const float2 Q = Uv - 0.5;
	// (The plate is thick: it glows a little, warm, and dims to its corners.)
	const float3 Plate = lerp(C, Grain * 1.18, B.Detail) + bhPicAt(B, Uv, 16.0) * float3(0.1, 0.075, 0.045);
	return Plate * (1.08 - 0.95 * dot(Q, Q));
}

// 49 An instant photo that lay in a drawer.
float3 bhInstant(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 C = bhSaturate(lerp(bhPic(B, Uv), bhPicAt(B, Uv, 7.0), 0.3), 0.85);
	float3 G = sqrt(saturate(C * 1.1));
	G = G * G * (3.0 - 2.0 * G) * 0.45 + G * 0.55;
	// The chemistry never ran evenly: slow stains, and streaks from the rollers.
	const float Stain = bhFbm(P * 0.0032 + 4.0);
	const float Roll = bhNoise(float2(P.x * 0.09, P.y * 0.0016 + 3.0));
	const float Age = B.Detail;
	const float3 Low = lerp(float3(0.055, 0.075, 0.12), float3(0.21, 0.18, 0.2), Age) * (0.85 + 0.4 * Stain);
	const float3 High = lerp(float3(0.98, 0.97, 0.92), float3(0.97, 0.88, 0.68), Age);
	G = Low + (High - Low) * G;
	G = lerp(G, G * float3(1.04, 0.98, 0.9) + float3(0.03, 0.012, 0.0), Age * Stain);
	// Light that got in at a side.
	const float2 To = bhTurn((Uv - 0.5) * float2(B.Win.x / B.Win.y, 1.0), -B.Angle);
	const float Leak = smoothstep(0.42, 0.98, To.x + 0.16 * bhNoise(float2(To.y * 3.0, 2.0))) * Age;
	G = G + sqrt(bhThrough(B.InkA)) * 0.42 * Leak * (1.0 - 0.5 * G);
	G += (Roll - 0.5) * 0.022 * Age + (bhHash(floor(P / max(1.3, B.Px))) - 0.5) * 0.03;
	const float2 E = min(Uv, 1.0 - Uv) * B.Win;
	G *= 1.0 - 0.3 * exp(-min(E.x, E.y) / 60.0) * (0.6 + 0.6 * bhNoise(P * 0.012));
	return max(G * G, float3(0.0, 0.0, 0.0));
}

// 50 Slide film of the fifties: deep blacks, reds that glow.
float3 bhSlide(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 C = bhClean(B, Uv);
	const float3 G = sqrt(saturate(C));
	const float Rich = B.Detail;
	const float3 K = lerp(G, G * G * (3.0 - 2.0 * G), 0.35 + 0.55 * Rich);
	float3 F = K * K;
	const float Red = saturate((F.r - max(F.g, F.b)) * 2.2 / max(F.r, 0.03));
	const float Blue = saturate((F.b - F.r) * 1.8 / max(F.b, 0.03));
	F = bhSaturate(F, 1.06 + 0.22 * Rich);
	F = lerp(F, F * float3(1.24, 0.72, 0.62), Red * 0.75 * Rich);
	F = lerp(F, F * float3(0.62, 0.82, 0.96), Blue * 0.6 * Rich);
	F = F * float3(1.05, 0.99, 0.9) + F * F * float3(0.1, 0.06, 0.0);
	const float Grain = bhNoise(P * 0.9) * 0.6 + bhHash(floor(P / max(1.0, B.Px))) * 0.4 - 0.5;
	return F * (1.0 + Grain * 0.16 * B.Size) + bhPicAt(B, Uv, 26.0) * float3(0.05, 0.03, 0.014);
}

// 51 Bleach bypass: the silver was left in the film, over its colours.
float3 bhBypass(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 C = bhPic(B, Uv);
	const float L = bhLevel(sqrt(max(bhLuma(C), 0.0)));
	const float3 G = sqrt(saturate(bhSaturate(C, lerp(1.0, 0.34, B.Detail))));
	const float S = lerp(sqrt(max(bhLuma(C), 0.0)), smoothstep(0.08, 0.92, L), 0.75);
	// (Laid over one another as two negatives: darks close up, lights go to metal.)
	const float3 Over = lerp(2.0 * G * S, 1.0 - 2.0 * (1.0 - G) * (1.0 - S), smoothstep(0.35, 0.65, S));
	const float3 F = lerp(G, saturate(Over), B.Detail);
	const float Grain = (bhNoise(P * 0.75 / B.Size) - 0.5) * 0.7 + (bhNoise(P * 1.6 / B.Size + 9.0) - 0.5) * 0.5;
	const float3 Out = saturate(F + Grain * 0.11 * (1.0 - 0.6 * S));
	return Out * Out * lerp(float3(1.0, 1.0, 1.0), bhThrough(B.InkA) * 1.04, B.Detail);
}

// 52 Crossed chemicals: slide film in the bath for negatives.
float3 bhCrossed(FSdBehind B, float2 Uv)
{
	const float3 C = bhPic(B, Uv);
	const float3 G = sqrt(saturate(C * 1.06));
	const float3 S = G * G * (3.0 - 2.0 * G);
	const float3 X = float3(lerp(S.r, smoothstep(0.06, 0.88, G.r), 0.8), 0.035 + 0.97 * lerp(G.g, S.g, 0.7), 0.17 + 0.58 * G.b);
	const float2 Q = (Uv - 0.5) * float2(1.1, 1.0);
	float3 F = lerp(G, X, B.Detail);
	F *= 1.0 - B.Detail * 0.95 * dot(Q, Q) * float3(1.0, 0.82, 0.62);
	return F * F;
}

// 53 Blockbuster: warm where the light is, sea green in the shade.
float3 bhTeal(FSdBehind B, float2 Uv)
{
	const float3 C = bhClean(B, Uv);
	const float L = sqrt(max(bhLuma(C), 0.0));
	const float T = bhLevel(L);
	const float Warm = saturate((C.r - C.b) * 1.7 / max(bhLuma(C) + 0.02, 0.03));
	const float K = saturate(0.62 * T + 0.75 * Warm - 0.12);
	const float3 Cool = bhThrough(B.InkB) * 0.92 + 0.004;
	const float3 Hot = bhThrough(B.InkA) * 1.45 + 0.004;
	const float V = lerp(L, L * L * (3.0 - 2.0 * L), 0.55);
	const float3 Tint = lerp(Cool, Hot, smoothstep(0.18, 0.82, K));
	const float3 F = V * V * Tint / bhLuma(Tint) * lerp(0.86, 1.05, K);
	return lerp(C, lerp(F, bhSaturate(C, 1.2), 0.24), B.Detail);
}

// 54 Night vision: a green tube, its fibres and its grain.
float3 bhNight(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, max(B.Soft, 1.2));
	const float Far = bhTone(B, Uv, 24.0);
	float V = 0.05 + 0.86 * pow(max(T, 0.0), 0.85) + 0.3 * bhSq(Far);
	const float4 F = bhCells(P / (3.4 * B.Size) * float2(1.0, 1.12), 0.25);
	const float Grain = bhHash(floor(P / max(1.6, B.Px)) + 11.0) * 0.6 + bhNoise(P * 0.55) * 0.4 - 0.5;
	V *= 1.0 + B.Detail * (0.75 * Grain + 0.35 * (F.w - 0.5)) * (1.15 - 0.6 * T);
	V *= 0.72 + 0.28 * smoothstep(0.0, 0.2, F.z);
	const float2 Q = (Uv - 0.5) * float2(B.Win.x / B.Win.y, 1.0) / max(0.5 * B.Win.x / B.Win.y, 0.5);
	V *= smoothstep(1.24, 0.55, length(Q)) * 0.9 + 0.1;
	const float3 Glow = B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05);
	return Glow * bhSq(V) * 0.85 + bhGray(0.5) * pow(max(V - 0.55, 0.0), 2.0) + Glow * 0.006;
}

// 55 Embers: what was bright still burns.
float3 bhEmbers(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 27.0 * B.Size;
	const float2 W = (float2(bhNoise(P * 0.05 / B.Size), bhNoise(P * 0.05 / B.Size + 30.0)) - 0.5) * 13.0 * B.Size + (float2(bhNoise(P * 0.19 / B.Size), bhNoise(P * 0.19 / B.Size + 12.0)) - 0.5) * 4.0 * B.Size;
	const float4 V = bhCells((P + W) / Step, 0.95);
	const float4 V2 = bhCells((P - W * 0.7) / (Step * 0.37) + 40.0, 0.95);
	const float T = lerp(bhTone(B, Uv, 2.5), bhTone(B, (V.xy * Step - W) / B.Win, 9.0), 0.35);
	// Air goes over it: some places grow brighter while others cool, over many seconds.
	const float Air = bhNoise(P * 0.006 / B.Size + float2(B.Time * 0.09, -B.Time * 0.05)) * 0.6 + bhNoise(P * 0.017 / B.Size - B.Time * 0.07) * 0.4;
	const float Heat = bhSq(smoothstep(0.12, 1.0, T)) * lerp(0.6, 1.3, B.Detail) * (0.35 + 1.15 * Air) * (0.72 + 0.56 * V.w);
	// Each coal is burnt grey outside and glows from its cracks and from below.
	const float Gap = exp(-V.z * 11.0);
	const float Fine = exp(-V2.z * 15.0) * (0.35 + 0.65 * V2.w);
	const float Ash = bhFbm(P * 0.11 / B.Size + V.w * 20.0);
	const float3 L = bhLamp(B, P);
	const float2 Up = bhPush(P * 0.21 / B.Size) * 0.55 + ((P + W) / Step - V.xy) * 1.5;
	const float Lit = saturate(dot(normalize(float3(Up, 1.0)), L));
	const float White = smoothstep(0.4, 0.75, Ash) * (0.25 + 0.75 * T);
	const float3 Coal = lerp(float3(0.006, 0.005, 0.006), float3(0.24, 0.21, 0.2), White * 0.75) * (0.12 + 1.0 * Lit * Lit) * smoothstep(0.0, 0.16, V.z);
	const float Skin = Heat * (0.62 - 0.45 * White) * (0.75 + 0.5 * bhNoise(P * 0.08 / B.Size + 60.0));
	const float3 Near = bhFire(Heat * 0.5) * 0.16 * (1.0 - 0.6 * White);
	return Coal * (1.0 - 0.75 * saturate(Heat)) + bhMixed(Near + bhFire(Skin * 0.75 + Heat * (Gap * 0.8 + Fine * 0.32 * (1.0 - 0.5 * White))), B.InkA, float3(1.0000, 0.1441, 0.0103));
}

// 56 All the hours: dawn, noon, dusk and night across the window.
float3 bhDawn(float3 C, float L) { return L * float3(1.02, 0.66, 0.74) * 0.75 + C * float3(0.62, 0.42, 0.52) + float3(0.055, 0.03, 0.055); }
float3 bhDusk(float3 C, float L) { return (C * float3(1.2, 0.6, 0.28) + L * float3(0.85, 0.27, 0.08)) * 0.82 + float3(0.035, 0.008, 0.024); }
float3 bhDark(float3 C, float L)
{
	const float Lamp = saturate((C.r - C.b) * 2.4 / max(L + 0.05, 0.05)) * smoothstep(0.3, 0.8, sqrt(max(L, 0.0)));
	return pow(max(L, 0.0), 1.15) * float3(0.2, 0.36, 0.78) * 0.6 + float3(0.002, 0.005, 0.014) + C * float3(1.2, 0.72, 0.32) * Lamp;
}
float3 bhHours(FSdBehind B, float2 Uv)
{
	const float3 C = bhClean(B, Uv);
	const float L = bhLuma(C);
	const float2 Way = float2(cos(B.Angle), sin(B.Angle));
	const float2 Half = B.Win * 0.5;
	const float Far = abs(Way.x) * Half.x + abs(Way.y) * Half.y;
	// (0 dawn, 1 noon, 2 dusk, 3 night, 4 dawn again; it goes round once in ten minutes.)
	const float At = (dot(Uv * B.Win - Half, Way) / Far * 0.5 + 0.5) * 3.0 + (bhFbm(Uv * B.Win * 0.004) - 0.5) * 0.35 + 0.25 + 4.0 * frac((B.Time - 20.0) * 0.0016);
	const float K = frac(At * 0.25) * 4.0;
	const float Soft = lerp(0.04, 0.5, B.Detail);
	const float3 Noon = bhSaturate(C, 1.12) * float3(1.04, 1.03, 0.96) * 1.05;
	const float3 Dawn = bhDawn(C, L);
	float3 F = lerp(Dawn, Noon, smoothstep(0.5 - Soft, 0.5 + Soft, K));
	F = lerp(F, bhDusk(C, L), smoothstep(1.5 - Soft, 1.5 + Soft, K));
	F = lerp(F, bhDark(C, L), smoothstep(2.5 - Soft, 2.5 + Soft, K));
	return lerp(F, Dawn, smoothstep(3.5 - Soft, 3.5 + Soft, K));
}

// What falls through the air: petals, leaves, flakes. xy across it, z how much of it is there, w its number.
float4 bhFalling(float2 P, float Step, float T, float Seed, float Long)
{
	const float2 Q = float2(P.x - T * 7.0 + sin(P.y * 0.006 + Seed) * 26.0, P.y - T * 21.0) / Step;
	const float2 I = floor(Q);
	float4 Out = float4(0.0, 0.0, 0.0, 0.0);
	for (int Y = -1; Y <= 1; ++Y)
	{
		for (int X = -1; X <= 1; ++X)
		{
			const float2 G = I + float2(float(X), float(Y));
			const float2 H = bhHash2(G + Seed * 17.0);
			if (H.x > 0.45)
			{
				continue;
			}
			// It turns over as it falls, once in ten seconds or so.
			const float A = H.y * BH_TAU + T * (0.35 + 0.5 * H.x) * (H.y > 0.5 ? 1.0 : -1.0);
			const float Tip = 0.35 + 0.65 * abs(cos(T * (0.4 + H.y * 0.4) + H.x * 40.0));
			float2 D = bhTurn(Q - G - 0.25 - 0.5 * bhHash2(G + Seed * 5.0 + 3.0) - float2(sin(T * 0.5 + H.y * 9.0) * 0.12, 0.0), A) / (0.075 + 0.07 * H.x * 2.0);
			D.y = Long < 0.99 ? (D.y / (Long * Tip) + D.x * D.x * 0.22) : D.y;
			const float E = length(D);
			if (E < 1.1)
			{
				Out = float4(D, 1.0 - smoothstep(Long < 0.99 ? 0.82 : 0.15, 1.06, E), bhHash(G + Seed));
			}
		}
	}
	return Out;
}
// 57 Another season.
float3 bhSeason(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 C = bhClean(B, Uv);
	const float L = bhLuma(C);
	const float G = sqrt(max(L, 0.0));
	const float Leaf = max(bhLeaf(C), 0.55 * bhLeaf(bhPicAt(B, Uv, 6.0)));
	const float Year = B.Detail * 3.0;
	const float N = bhNoise(P * 0.03) * 0.55 + bhNoise(P * 0.11 + 5.0) * 0.45;
	// Spring: young leaves, and blossom where the light falls on them.
	const float Bloom = smoothstep(0.5, 0.66, N + 0.24 * G) * Leaf;
	const float3 Spring = lerp(lerp(C, L * float3(0.98, 1.5, 0.42), Leaf * 0.7), G * float3(1.0, 0.62, 0.76), Bloom * 0.85) * float3(1.05, 1.03, 1.02) + float3(0.012, 0.008, 0.012);
	const float3 Summer = bhSaturate(C, 1.28) * float3(1.08, 1.03, 0.9);
	const float3 Fall = lerp(lerp(float3(1.9, 0.34, 0.1), float3(1.8, 0.78, 0.1), smoothstep(0.3, 0.55, N)), float3(1.7, 1.2, 0.2), smoothstep(0.55, 0.75, N));
	const float3 Autumn = lerp(bhSaturate(lerp(C, bhHue(C, 0.5), saturate((C.b - C.r) * 1.2 / max(C.b, 0.03)) * 0.7), 0.95) * float3(1.2, 0.93, 0.66), L * Fall * 1.12, Leaf * 0.94);
	// Winter: snow on whatever looks up.
	const float2 S = bhSlope(B, Uv, 2.2) * 2.2 + bhSlope(B, Uv, 6.0) * 5.0;
	const float Lies = smoothstep(0.03, 0.16, S.y * -1.0 + 0.09 * Leaf + (N - 0.5) * 0.05);
	const float3 Bare = lerp(bhSaturate(C, 0.3), bhGray(L), Leaf) * float3(0.84, 0.95, 1.14);
	const float3 Winter = lerp(Bare, float3(0.78, 0.87, 1.0) * (0.35 + 0.65 * G), Lies * 0.8) + float3(0.02, 0.026, 0.036);
	float3 F = lerp(lerp(lerp(Spring, Summer, smoothstep(0.15, 0.85, Year)), Autumn, smoothstep(1.15, 1.85, Year)), Winter, smoothstep(2.15, 2.85, Year));
	// And what the air is full of then; a summer's is empty.
	const float Snow = step(2.5, Year);
	const float Much = Snow > 0.5 ? smoothstep(2.5, 2.8, Year) : (Year < 1.0 ? smoothstep(0.7, 0.3, Year) : smoothstep(1.4, 1.75, Year) * smoothstep(2.49, 2.3, Year));
	for (int K = 0; K < 3; ++K)
	{
		const float Z = float(K);
		const float Step = (K == 0 ? 74.0 : (K == 1 ? 122.0 : 210.0)) * (Snow > 0.5 ? 0.36 : 1.0);
		const float4 D = bhFalling(P, Step, B.Time * (0.7 + 0.35 * Z), Z + 2.0, Snow > 0.5 ? 1.0 : 0.56);
		const float Vein = 1.0 - 0.35 * exp(-abs(D.y) * 7.0) - 0.25 * bhNoise(D.xy * 3.0 + D.w * 30.0);
		const float3 Hue = Year < 1.0 ? lerp(float3(1.0, 0.3, 0.5), float3(1.0, 0.62, 0.76), D.w) : lerp(float3(0.72, 0.1, 0.025), float3(0.95, 0.5, 0.05), D.w) * Vein;
		const float3 Air = lerp(F, Hue * (0.25 + 0.85 * bhSq(G) + 0.3 * G) * (0.8 + 0.35 * D.x), 0.9);
		F = lerp(F, Snow > 0.5 ? lerp(F, float3(0.93, 0.97, 1.0), 0.75) : Air, D.z * Much * (Snow > 0.5 ? 0.85 : 1.0) * (1.0 - 0.12 * Z));
	}
	return F;
}

// 58 Pop art: the same picture again and again, each in inks of its own.
float3 bhInk4(float H) { return 0.5 + 0.5 * cos(BH_TAU * (H + float3(0.0, 0.33, 0.67))); }
float3 bhPop(FSdBehind B, float2 Uv)
{
	const float N = 2.0 + floor(B.Detail * 2.99);
	const float2 I = floor(Uv * N);
	const float2 F = frac(Uv * N);
	const float2 P = F * B.Win / N;
	const float R = 1.6 * N;
	const float T = bhTone(B, F, R);
	const float K = I.x + I.y * N;
	const float H = frac(K * 0.382 + 0.07);
	const float3 Ground = pow(bhInk4(H) * 0.85 + 0.15, bhGray(1.8));
	const float3 Skin = pow(bhInk4(H + 0.42) * 0.8 + 0.2, bhGray(1.8));
	const float3 Shine = pow(bhInk4(H + 0.17) * 0.55 + 0.45, bhGray(1.6));
	// The screens never sat quite over each other.
	const float2 Slip = (bhHash2(float2(K, 3.0)) - 0.5) * 7.0 / B.Win * N;
	const float T2 = bhTone(B, F + Slip, R * 1.5);
	const float Aa = 0.02;
	const float Dot = bhDots(P, 5.2 * B.Size, 0.6, smoothstep(0.75, 0.42, T2) * 0.6, B.Px);
	float3 F3 = lerp(Skin, Ground, smoothstep(0.62 - Aa, 0.62 + Aa, T2));
	F3 = lerp(F3, Shine, smoothstep(0.84 - Aa, 0.84 + Aa, T2));
	F3 = lerp(F3, Skin * 0.45, Dot * (1.0 - smoothstep(0.42, 0.72, T2)));
	const float Black = max(1.0 - smoothstep(0.24 - Aa, 0.24 + Aa, T), smoothstep(0.085, 0.15, bhEdge(B, F, R)) * 0.9);
	const float Dry = smoothstep(0.92, 0.7, bhNoise(P * 0.5) * 0.6 + bhNoise(P * 0.09) * 0.45);
	F3 = lerp(F3, float3(0.012, 0.01, 0.016), Black * lerp(0.8, 1.0, Dry));
	const float2 E = min(F, 1.0 - F) * B.Win / N;
	return lerp(float3(0.75, 0.73, 0.68), F3, smoothstep(2.0, 2.0 + 1.5 * B.Px, min(E.x, E.y)));
}

// 59 Risograph: two drums of bright ink, a little off, on rough paper.
float3 bhRiso(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 Off = float2(1.6, -1.1) * B.Detail * 2.2 / B.Win;
	const float3 C1 = bhPicAt(B, Uv + Off, 1.3);
	const float3 C2 = bhPicAt(B, Uv - Off, 1.3);
	// Each drum takes out one part of the light: the first the green, the second the red.
	const float K = 1.0 / max(sqrt(max(bhLuma(BH_SRC(float2(0.5, 0.5), 16.0)), 0.0)) * 1.9, 0.25);
	const float D1 = saturate(1.06 - 1.05 * sqrt(max(C1.g, 0.0)) * K);
	const float D2 = saturate(1.06 - 1.05 * sqrt(max(C2.r, 0.0)) * K);
	const float Step = 3.9 * B.Size;
	const float Fleck = bhNoise(P * 0.85) * 0.6 + bhNoise(P * 0.31 + 8.0) * 0.4;
	const float A = bhDots(P, Step, 1.31, saturate(D1 * 1.02 + (Fleck - 0.5) * 0.12), max(B.Px, 0.9)) * (0.8 + 0.2 * smoothstep(0.25, 0.5, Fleck)) * (0.88 + 0.12 * bhNoise(P * 0.012));
	const float Z = bhDots(P, Step, 0.26, saturate(D2 * 1.02 + (0.5 - Fleck) * 0.12), max(B.Px, 0.9)) * (0.82 + 0.18 * smoothstep(0.75, 0.5, Fleck)) * (0.88 + 0.12 * bhNoise(P * 0.01 + 9.0));
	const float3 Paper = float3(0.93, 0.89, 0.79) * (0.95 + 0.07 * bhNoise(P * 0.6));
	return Paper * lerp(float3(1.0, 1.0, 1.0), B.InkA + 0.02, A) * lerp(float3(1.0, 1.0, 1.0), B.InkB + 0.015, Z);
}

// 60 Near and far: what stands in front in one colour, what is far away in another.
float3 bhDistance(FSdBehind B, float2 Uv)
{
	const float3 C = bhPic(B, Uv);
	const float2 E = 5.0 / B.Win;
	const float N = (BH_NEAR(saturate(Uv + E)) + BH_NEAR(saturate(Uv - E)) + BH_NEAR(saturate(Uv + float2(E.x, -E.y))) + BH_NEAR(saturate(Uv + float2(-E.x, E.y)))) * 0.25;
	const float Steps = lerp(26.0, 5.0, B.Detail);
	const float S = N * Steps;
	const float K = saturate((floor(S) + smoothstep(0.5 - 0.42, 0.5 + 0.42, frac(S))) / Steps);
	const float L = bhLuma(C);
	const float3 A = B.InkA / max(bhLuma(B.InkA), 0.06);
	const float3 Z = B.InkB / max(bhLuma(B.InkB), 0.06);
	const float3 Tint = lerp(min(A, bhGray(2.6)), min(Z, bhGray(2.6)), smoothstep(0.12, 0.88, K));
	// Air lies between: the far is paler and flatter.
	const float V = lerp(pow(max(L, 0.0), 0.72) * 0.78 + 0.03, pow(max(L, 0.0), 1.15) * 1.18, K);
	return lerp(V * Tint, C, 0.14) * (0.94 + 0.12 * smoothstep(0.0, 0.5, frac(S)) * B.Detail);
}

// 61 Cut gems: ruby, emerald, sapphire, topaz and amethyst.
float3 bhGems(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 26.0 * B.Size;
	const float4 V = bhCells(P / Step, 0.72);
	const float2 D = P / Step - V.xy;
	const float3 C = bhPicAt(B, V.xy * Step / B.Win, Step * 0.3);
	const float T = bhLevel(sqrt(max(bhLuma(C), 0.0)));
	// The nearest of the stones' colours; what has none is a diamond.
	const float3 G = sqrt(saturate(C));
	const float Much = max(G.r, max(G.g, G.b)) - min(G.r, min(G.g, G.b));
	const float Hue = atan2(0.866 * (G.g - G.b), G.r - 0.5 * (G.g + G.b)) / BH_TAU + (V.w - 0.5) * 0.09;
	const float H = floor(frac(Hue + 1.0) * 9.0 + 0.5) / 9.0;
	const float3 Stone = lerp(float3(0.72, 0.8, 0.95), pow(saturate(0.5 + 0.6 * cos(BH_TAU * (H - float3(0.0, 0.333, 0.667)))), bhGray(1.8)) + float3(0.03, 0.02, 0.04), smoothstep(0.08, 0.24, Much / max(G.r + G.g + G.b, 0.05) * 1.6));
	// A table in the middle and facets round it in two rows, each looking its own way.
	const float A = atan2(D.y, D.x) / BH_TAU + V.w;
	const float Table = smoothstep(0.235, 0.25, V.z);
	const float Row = smoothstep(0.115, 0.13, V.z);
	const float F = floor(A * 8.0 + 0.5 * (1.0 - Row));
	const float Fa = (F + 0.5 * Row) / 8.0 * BH_TAU - V.w * BH_TAU;
	const float2 Lean = float2(cos(Fa), sin(Fa)) * (1.0 - Table) * lerp(1.15, 0.6, Row);
	const float3 N = normalize(float3(Lean + (bhHash2(float2(F, V.w * 91.0)) - 0.5) * 0.35, 1.0));
	const float3 L = bhLamp(B, P);
	const float Lit = saturate(dot(N, L));
	const float Spark = pow(saturate(dot(N, normalize(L + float3(0.0, 0.0, 1.0)))), 70.0);
	// What is seen through it: its back facets throw the light about.
	const float Ba = floor(A * 16.0 + V.z * 9.0);
	const float Back = bhHash(float2(Ba, floor(V.z * 13.0) + V.w * 50.0));
	const float3 Through = bhPicAt(B, Uv + (Lean * 0.5 + (Back - 0.5) * 0.8) * Step / B.Win, 5.0) / max(bhLuma(C), 0.02);
	const float3 Gem = Stone * bhSq(0.16 + 0.95 * T) * (0.16 + 0.8 * Lit * Lit + 1.25 * bhSq(Back) * lerp(0.3, 1.3, B.Detail)) * lerp(bhGray(1.0), min(Through, bhGray(2.0)), 0.3);
	const float Rim = smoothstep(0.018, 0.05, V.z);
	const float Seam = 1.0 - 0.3 * bhLine(V.z - 0.243, 0.008, 0.012) - 0.2 * bhLine(V.z - 0.122, 0.006, 0.012);
	const float3 Setting = float3(0.05, 0.045, 0.04) * (0.4 + 0.9 * saturate(dot(normalize(float3(-D, 0.6)), L)));
	return lerp(Setting, Gem * Seam + (Stone * 0.35 + 0.65) * Spark * (0.25 + 0.85 * T), Rim);
}

// 62 Solarised: light fell on the print while it was in its bath.
float3 bhSolar(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, max(1.2 * B.Size, B.Soft));
	const float K = lerp(0.82, 0.42, B.Detail);
	const float Back = smoothstep(K - 0.12, 1.0, T);
	float V = lerp(T, 1.0 - T * 0.92, Back);
	V = V * V * (3.0 - 2.0 * V);
	// A thin bright line where light meets dark, and a dark one beside it.
	const float E = bhEdge(B, Uv, 1.4 * B.Size);
	const float E2 = bhEdge(B, Uv, 4.0 * B.Size);
	V = lerp(V, 1.0, smoothstep(0.04, 0.13, E) * 0.9);
	V *= 1.0 - 0.4 * smoothstep(0.08, 0.25, E2) * (1.0 - smoothstep(0.04, 0.13, E));
	V = saturate(V + (bhNoise(P * 0.8) - 0.5) * 0.06);
	const float3 Tone = B.InkA / max(bhLuma(B.InkA), 0.05);
	return V * V * lerp(Tone * float3(0.8, 0.85, 1.0), float3(1.0, 0.985, 0.95), V) * 0.92 + float3(0.004, 0.005, 0.008);
}

// Noise without a net showing in it: two of them, one turned.
float bhMist(float2 P) { return 0.5 * (bhNoise(P) + bhNoise(bhTurn(P, 0.83) * 1.13 + 41.0)); }

// 63 Ink wash: a wet brush on rice paper.
float3 bhSumi(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 Run = float2(bhFbm(P * 0.018), bhFbm(P * 0.018 + 31.0)) - 0.5;
	const float2 Fine = float2(bhNoise(P * 0.12), bhNoise(P * 0.12 + 17.0)) - 0.5;
	const float2 E = B.Size / B.Win;
	const float2 V = Uv + (Run * 26.0 + Fine * 5.0) * E * (0.4 + B.Detail);
	const float Far = bhTone(B, V, 11.0 * B.Size);
	const float Mid = bhTone(B, Uv + (Run * 9.0 + Fine * 4.0) * E, 4.0 * B.Size);
	const float Near = bhTone(B, Uv + Fine * 2.4 * E, 1.6 * B.Size);
	// Three washes, each let dry before the next; ink gathers where each of them ended.
	const float W1 = 1.0 - smoothstep(0.44, 0.66, Far);
	const float W2 = 1.0 - smoothstep(0.27, 0.4, Mid);
	const float R1 = bhLine(Far - 0.55, 0.012, 0.045) * 0.5;
	const float R2 = bhLine(Mid - 0.335, 0.014, 0.035);
	const float Pool = 0.72 + 0.5 * bhFbm(P * 0.02 + 60.0);
	float Ink = W1 * 0.2 * Pool + R1 * 0.12 + W2 * 0.42 * Pool + R2 * 0.16;
	// The last strokes with little water: hairs of the brush leave the paper bare.
	const float2 S = bhSlope(B, Uv, 3.0 * B.Size);
	const float2 Along = normalize(float2(-S.y, S.x) + 1e-5);
	const float Hair = bhNoise(float2(dot(P, Along) * 0.035, dot(P, float2(-Along.y, Along.x)) * 0.62));
	const float Dry = smoothstep(0.3, 0.58, Hair * 0.7 + 0.3 * bhNoise(P * 0.5));
	const float Line = smoothstep(0.045, 0.14, bhEdge(B, Uv + Fine * 2.0 * E, 1.9 * B.Size));
	Ink += (1.0 - smoothstep(0.1, 0.2, Near)) * 0.62 * lerp(1.0, Dry, 0.45) + Line * Dry * 0.6;
	// Long fibres, and the mist that is left of the paper itself.
	const float Fibre = bhNoise(float2(P.x * 0.04 + bhNoise(P * 0.02) * 5.0, P.y * 0.5)) * 0.5 + bhNoise(float2(P.x * 0.55, P.y * 0.035)) * 0.5;
	const float3 Paper = B.InkB * (0.9 + 0.1 * Fibre + 0.05 * bhNoise(P * 0.9));
	return lerp(Paper, B.InkA, saturate(Ink * (0.9 + 0.2 * Fibre)));
}

// 64 Charcoal: laid on with the side of the stick, rubbed with a thumb, the lights rubbed out again.
float3 bhCharcoal(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Tooth = bhMist(P * 0.62) * 0.6 + bhMist(P * 1.4 + 9.0) * 0.4;
	const float T = bhTone(B, Uv, 1.4 * B.Size);
	const float Rub = bhTone(B, Uv + (float2(bhMist(P * 0.03), bhMist(P * 0.03 + 8.0)) - 0.5) * 34.0 / B.Win, 10.0 * B.Size);
	const float2 Q = bhTurn(P, 0.72);
	const float Side = bhNoise(float2(Q.x * 0.011, Q.y * 0.12)) * 0.6 + bhNoise(float2(Q.x * 0.028, Q.y * 0.36 + 20.0)) * 0.4;
	const float Dark = 1.0 - T;
	const float Deep = pow(max(Dark, 0.0), 1.5);
	const float Smudge = bhSq(1.0 - Rub) * 0.5 * (0.75 + 0.5 * bhMist(P * 0.02 + 4.0));
	// The stick only touches the top of the paper, and digs in where the hand leans on it.
	const float Lean = Deep * (0.72 + 0.6 * Side) * lerp(0.85, 1.3, B.Detail);
	const float Mark = smoothstep(-0.16, 0.2, Lean - (0.18 + 0.68 * Tooth)) * lerp(0.62, 0.96, Deep);
	const float E = bhEdge(B, Uv, 1.5 * B.Size);
	const float Line = smoothstep(0.03, 0.14, E) * smoothstep(0.8, 0.42, Tooth);
	float K = max(Smudge, Mark);
	K = saturate(K + Line * 0.55 * (1.0 - K));
	// The rubber took it off again where the light falls; in the dark it only greyed it.
	K *= 1.0 - 0.8 * smoothstep(0.8, 0.95, T) * (0.55 + 0.45 * Side);
	K -= 0.2 * smoothstep(0.05, 0.22, T) * smoothstep(0.5, 0.2, T) * smoothstep(0.45, 0.7, Side);
	const float3 Paper = B.InkB * (0.86 + 0.18 * Tooth);
	return lerp(Paper, B.InkA * (0.45 + 0.75 * Tooth), saturate(K));
}

// 65 Stippled: nothing but dots of a fine pen.
float3 bhStipple(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Line = smoothstep(0.035, 0.12, bhEdge(B, Uv, 1.6 * B.Size));
	float Ink = 0.0;
	for (int K = 0; K < 3; ++K)
	{
		// (Three nets of them, the finer the darker it has to be.)
		const float Step = (K == 0 ? 5.4 : (K == 1 ? 3.9 : 3.0)) * B.Size;
		const float A = 0.5 + float(K) * 0.9;
		const float2 Q = bhTurn(P, A) / Step;
		const float2 I = floor(Q);
		for (int Y = -1; Y <= 1; ++Y)
		{
			for (int X = -1; X <= 1; ++X)
			{
				const float2 G = I + float2(float(X), float(Y));
				const float2 H = bhHash2(G + float(K) * 31.0);
				const float2 Pp = bhTurn((G + 0.5 + (H - 0.5) * 0.85) * Step, -A);
				const float Dark = saturate(1.0 - bhTone(B, Pp / B.Win, 1.1 * B.Size) + 0.3 * Line);
				const float Need = 0.05 + float(K) * 0.2 + 0.3 * bhHash(G + 9.0);
				const float R = (0.55 + 1.25 * saturate((Dark - Need) * 1.6) * (0.4 + B.Detail) + 0.25 * H.x) * B.Size;
				const float D = length(P - Pp);
				Ink = max(Ink, (1.0 - smoothstep(R - 0.55 * B.Px, R + 0.6 * B.Px, D)) * smoothstep(0.0, 0.03, Dark - Need));
			}
		}
	}
	const float3 Paper = B.InkB * (0.95 + 0.06 * bhNoise(P * 0.5));
	return lerp(Paper, B.InkA, Ink);
}

// 66 Crayons.
float3 bhCrayon(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Tooth = bhMist(P * 0.5) * 0.6 + bhMist(P * 1.15 + 4.0) * 0.4;
	float3 Out = B.InkB * (0.93 + 0.09 * Tooth);
	for (int K = 0; K < 3; ++K)
	{
		// One layer one way, the next across it, the last pressed hard and only where it is dark.
		const float Seed = float(K) * 23.0;
		const float A = (K == 0 ? 0.7 : (K == 1 ? -0.42 : 1.15)) + (bhMist(P * 0.007 + Seed) - 0.5) * 0.5;
		const float2 Q = bhTurn(P, A);
		// (The strokes of a hand: never as wide, never as far apart, each from somewhere to somewhere.)
		const float Wide = K == 2 ? 8.0 : 10.5;
		const float Row0 = Q.y / Wide + (bhNoise(float2(Q.x * 0.016, Q.y * 0.05 + Seed)) - 0.5) * 2.2;
		const float Id = floor(Row0);
		const float H = bhHash(float2(Id, Seed));
		const float F = abs(frac(Row0) - 0.5) * 2.0;
		const float2 At = Uv + (float2(bhMist(P * 0.05 + Seed), bhMist(P * 0.05 + Seed + 9.0)) - 0.5) * 11.0 * B.Size / B.Win;
		const float3 C = bhPicAt(B, At, 3.0 * B.Size);
		const float T = bhLevel(sqrt(max(bhLuma(C), 0.0)));
		// (A box has few of them: strong colours, a dark one for the dark.)
		const float3 Wax = bhPure(bhSaturate(C, 1.6), 1.7);
		const float3 Stick = lerp(Wax * lerp(0.07, 1.0, smoothstep(0.0, 0.7, T)), bhGray(0.93), smoothstep(0.82, 1.0, T) * 0.6) * (0.85 + 0.3 * H);
		const float Need = K == 2 ? smoothstep(0.42, 0.12, T) : 1.0;
		const float Press = lerp(1.15, 0.55, smoothstep(0.05, 0.95, T)) * (0.72 + 0.56 * bhNoise(float2(Q.x * 0.013 + H * 40.0, Id))) * lerp(0.75, 1.25, B.Detail);
		const float Ridge = Tooth * 0.75 + 0.3 * F * F;
		const float Hold = smoothstep(0.0, 0.26, Press - Ridge) * Need;
		const float Shine = 0.05 * bhNoise(float2(Q.x * 0.05, Q.y * 1.3));
		Out = lerp(Out, Out * Stick * 0.3 + Stick * 0.72 + Shine, Hold * (K == 1 ? 0.62 : 0.94));
	}
	const float Line = smoothstep(0.05, 0.13, bhEdge(B, Uv + (float2(bhMist(P * 0.05), bhMist(P * 0.05 + 6.0)) - 0.5) * 7.0 * B.Size / B.Win, 2.2 * B.Size));
	return lerp(Out, float3(0.022, 0.016, 0.025), Line * smoothstep(0.78, 0.4, Tooth) * 0.85);
}

// 67 One line: a single one from the middle to the edge, thick where it is dark.
float3 bhOneLine(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win - B.Win * 0.5;
	const float Step = 7.0 * B.Size;
	const float R = length(P);
	const float A = atan2(P.y, P.x) / BH_TAU;
	const float Turn = floor(R / Step - A) + 0.5 + A;
	const float Shake = (bhNoise(float2(A * BH_TAU * 9.0, Turn)) - 0.5) * 0.35 * B.Detail;
	const float2 On = P / max(R, 0.01) * Turn * Step;
	const float T = bhTone(B, On / B.Win + 0.5, Step * 0.55);
	const float W = Step * lerp(0.47, 0.055, smoothstep(0.02, 0.97, T)) * lerp(1.0, 0.85 + 0.3 * bhNoise(P * 0.07), B.Detail);
	const float D = abs(R - (Turn + Shake) * Step);
	const float Ink = 1.0 - smoothstep(W - 0.6 * B.Px, W + 0.6 * B.Px, D);
	const float3 Paper = B.InkB * (0.95 + 0.06 * bhNoise(Uv * B.Win * 0.6));
	return lerp(Paper, B.InkA * (0.85 + 0.3 * bhNoise(P * 0.4)), Ink * smoothstep(0.0, 3.0, R));
}

// 68 Ridges: line behind line, each lifted by how bright it is there.
float3 bhRidges(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 9.0 * B.Size;
	const float High = Step * lerp(1.5, 6.0, B.Detail);
	const float First = floor(P.y / Step);
	float3 Out = float3(0.0, 0.0, 0.0);
	// From the front to the back: the first that is hit hides all behind it.
	for (int K = 8; K >= -1; --K)
	{
		const float Row = First + float(K);
		const float2 At = float2(Uv.x, (Row + 0.5) * Step / B.Win.y);
		const float T = bhTone(B, At, 3.4 * B.Size);
		const float Y = (Row + 0.5) * Step - High * pow(max(T, 0.0), 1.6);
		const float D = P.y - Y;
		if (D > -1.6 * max(B.Px, 0.6))
		{
			// (As thick on a steep flank as on the flat.)
			const float E = 2.5 * B.Size / B.Win.x;
			const float Rise = High * (pow(max(bhTone(B, At + float2(E, 0.0), 3.4 * B.Size), 0.0), 1.6) - pow(max(bhTone(B, At - float2(E, 0.0), 3.4 * B.Size), 0.0), 1.6)) / (5.0 * B.Size);
			const float N = abs(D) / sqrt(1.0 + Rise * Rise);
			const float W = 0.75 * B.Size;
			const float On = 1.0 - smoothstep(W - 0.4 * B.Px, W + 0.7 * B.Px, N);
			const float3 Own = bhPure(bhPicAt(B, At, 6.0), 1.3);
			const float3 Hue = lerp(B.InkB, Own, 0.35);
			const float Below = exp(-max(D, 0.0) / (Step * 0.9));
			Out = lerp(B.InkA * 0.5 + Hue * 0.05 * Below * T, Hue * (0.32 + 0.9 * T), On);
			break;
		}
	}
	return Out;
}

// 69 Star chart: the bright places are stars, joined as on an old map of the sky.
float bhSegment(float2 P, float2 A, float2 Z)
{
	const float2 D = Z - A;
	const float K = saturate(dot(P - A, D) / max(dot(D, D), 1e-3));
	return length(P - A - D * K);
}
float3 bhChart(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 27.0 * B.Size;
	const float2 I = floor(P / Step);
	const float T0 = bhTone(B, Uv, 5.0);
	const float Dust = smoothstep(0.32, 0.98, T0);
	float3 Out = B.InkA * (0.3 + 1.5 * bhSq(T0)) * (0.86 + 0.28 * bhFbm(P * 0.012));
	// Circles and hours round the pole.
	const float2 O = P - float2(0.5, -0.32) * B.Win;
	const float R = length(O);
	const float Hour = atan2(O.x, O.y) / BH_TAU * 48.0;
	const float Net = max(bhLine((frac(R / (92.0 * B.Size)) - 0.5) * 92.0 * B.Size, 0.35, 0.7 * B.Px), bhLine((frac(Hour) - 0.5) * R * BH_TAU / 48.0, 0.35, 0.7 * B.Px));
	const float Ticks = bhLine((frac(R / (92.0 * B.Size)) - 0.5) * 92.0 * B.Size, 2.6, 0.7) * bhLine((frac(Hour * 5.0) - 0.5) * R * BH_TAU / 240.0, 0.4, 0.6);
	Out += B.InkB * (Net * 0.13 + Ticks * 0.16);
	float Star = 0.0;
	float Line = 0.0;
	float Halo = 0.0;
	for (int Y = -1; Y <= 1; ++Y)
	{
		for (int X = -1; X <= 1; ++X)
		{
			const float2 G = I + float2(float(X), float(Y));
			const float2 A = (G + 0.16 + 0.68 * bhHash2(G)) * Step;
			const float Ta = bhTone(B, A / B.Win, 5.0 * B.Size) * (0.72 + 0.5 * bhHash(G + 4.0));
			const float Ra = lerp(0.5, 3.4, pow(saturate(Ta), 2.6)) * B.Size;
			const float2 D = P - A;
			Star = max(Star, 1.0 - smoothstep(Ra - 0.5 * B.Px, Ra + 0.6 * B.Px, length(D)));
			// (The brightest have rays.)
			const float Big = smoothstep(0.72, 1.0, Ta);
			Halo += Big * (exp(-length(D) / (3.6 * B.Size)) * 0.5 + (exp(-abs(D.x) * 1.5) * exp(-abs(D.y) * 0.2) + exp(-abs(D.y) * 1.5) * exp(-abs(D.x) * 0.2)) * 0.45);
			for (int W = 0; W < 3; ++W)
			{
				const float2 G2 = G + (W == 0 ? float2(1.0, 0.0) : (W == 1 ? float2(0.0, 1.0) : float2(1.0, 1.0)));
				const float2 Z = (G2 + 0.16 + 0.68 * bhHash2(G2)) * Step;
				const float Tz = bhTone(B, Z / B.Win, 5.0 * B.Size) * (0.72 + 0.5 * bhHash(G2 + 4.0));
				const float Joined = smoothstep(lerp(0.75, 0.3, B.Detail), lerp(0.85, 0.42, B.Detail), min(Ta, Tz)) * step(0.36, bhHash(G * 3.0 + float(W)));
				const float Gap = smoothstep(4.0, 6.0, min(length(D), length(P - Z)) / B.Size);
				Line = max(Line, bhLine(bhSegment(P, A, Z), 0.4 * B.Size, 0.6 * B.Px) * Joined * Gap);
			}
		}
	}
	const float2 Q = floor(P / max(1.7, B.Px));
	const float Speck = step(1.0 - 0.12 * Dust, bhHash(Q)) * (0.25 + 0.75 * bhHash(Q + 3.0));
	return Out + B.InkB * (Star * 1.0 + Line * 0.42 + Halo * 0.5 + Speck * 0.5);
}

// 70 Circuit board: traces, vias and chips where it is dark.
float3 bhCircuit(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 17.0 * B.Size;
	const float2 I = floor(P / Step);
	const float2 F = frac(P / Step) - 0.5;
	const float2 Mid = (I + 0.5) * Step / B.Win;
	const float T = bhTone(B, Mid, Step * 0.4);
	const float H = bhHash(I + 2.0);
	const float Aa = 0.6 * B.Px / Step;
	// Three lanes a tile, straight or turning by an eighth; whole blocks lead the same way.
	const float2 Bl = floor(I / 5.0);
	const float Way = bhHash(Bl + 40.0);
	const float Lie = Way < 0.5 ? 0.0 : 1.0;
	float D = 9.0;
	const float2 S = Lie > 0.5 ? F.yx : F;
	if (H < 0.62)
	{
		D = min(abs(S.y), min(abs(S.y - 0.3), abs(S.y + 0.3)));
	}
	else
	{
		const float Side = H < 0.81 ? 1.0 : -1.0;
		const float N = (S.x * Side + S.y);
		const float M = (abs(N) - 0.5) / 1.41421;
		D = min(abs(M), min(abs(M + 0.2121), abs(M - 0.2121)));
	}
	const float Wide = lerp(0.028, 0.095, smoothstep(0.15, 0.95, T));
	const float Trace = 1.0 - smoothstep(Wide - Aa, Wide + Aa, D);
	// A hole plated through, where two layers meet.
	const float2 Vi = floor(P / Step + 0.5);
	const float2 Vf = (P / Step + 0.5 - Vi - 0.5) * Step;
	const float Vh = bhHash(Vi + 77.0);
	const float Vt = bhTone(B, Vi * Step / B.Win, Step * 0.4);
	const float Vr = length(Vf) / B.Size;
	const float Via = step(Vh, 0.1 + 0.34 * Vt);
	const float Ring = Via * (1.0 - smoothstep(4.1 - 0.7 * B.Px, 4.1 + 0.7 * B.Px, Vr));
	const float Hole = Via * (1.0 - smoothstep(1.9 - 0.7 * B.Px, 1.9 + 0.7 * B.Px, Vr));
	const float3 L = bhLamp(B, P);
	const float Weave = 0.94 + 0.05 * sin(P.x * 2.1) * sin(P.y * 2.1) + 0.1 * (bhNoise(P * 0.02) - 0.5);
	float3 Out = B.InkA * (0.14 + 0.72 * bhSq(T)) * Weave;
	const float Lit = 0.75 + 0.5 * saturate(0.5 + 0.5 * dot(normalize(L.xy + 1e-4), normalize(Vf + 1e-4)));
	Out = lerp(Out, B.InkA * 1.25 * (0.35 + 1.05 * T) + B.InkB * 0.16 * T, Trace);
	const float3 Metal = B.InkB * (0.35 + 0.95 * T) * Lit;
	Out = lerp(Out, Metal, Ring);
	Out = lerp(Out, float3(0.005, 0.006, 0.006), Hole);
	// A chip: black, on two rows of legs, its first leg marked.
	const float2 Cs = float2(4.0, 6.0);
	const float2 Ci = floor(I / Cs);
	const float2 Cp = (P / Step - (Ci + 0.5) * Cs) * Step;
	const float Ct = bhTone(B, (Ci + 0.5) * Cs * Step / B.Win, Step * 2.0);
	const float On = step(bhHash(Ci + 11.0), lerp(0.0, 0.9, B.Detail)) * step(Ct, 0.4);
	const float2 Half = float2(1.05, 2.0) * Step;
	const float Body = bhBox(Cp, Half, 1.5 * B.Size);
	const float Leg = step(abs(Cp.y), Half.y - 0.2 * Step) * bhLine((frac(Cp.y / (0.42 * Step)) - 0.5) * 0.42 * Step, 1.35 * B.Size, 0.6 * B.Px) * step(abs(Cp.x), Half.x + 5.0 * B.Size);
	const float Drop = exp(-max(bhBox(Cp - float2(2.0, 3.0) * B.Size, Half, 2.0 * B.Size), 0.0) / (4.0 * B.Size));
	Out = lerp(Out, Out * 0.4, Drop * On);
	Out = lerp(Out, bhGray(0.5) * (0.45 + 0.5 * saturate(-L.y)) + 0.06, Leg * On);
	const float In = (1.0 - smoothstep(-0.6 * B.Px, 0.6 * B.Px, Body)) * On;
	const float Edge = smoothstep(2.2 * B.Size, 0.4 * B.Size, -Body);
	const float3 Resin = bhGray(0.012 + 0.03 * bhNoise(P * 0.7) + 0.05 * Edge) + bhGray(0.05) * (1.0 - smoothstep(1.6 * B.Size, 2.4 * B.Size, length(Cp + Half - 6.0 * B.Size)));
	return lerp(Out, Resin, In);
}

// 71 Sprayed through a stencil on a wall of concrete.
float3 bhStencil(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 E = B.Size / B.Win;
	const float Rough = bhFbm(P * 0.03) * 0.5 + bhFbm(P * 0.13 + 20.0) * 0.3 + bhNoise(P * 0.8) * 0.2;
	const float4 Hv = bhCells(P / 17.0, 0.95);
	const float Pr = 1.1 + 2.6 * bhSq(frac(Hv.w * 7.3));
	const float Pore = step(Hv.w, 0.3) * (1.0 - smoothstep(Pr - 0.8, Pr + 0.8, length(P - Hv.xy * 17.0) * (0.85 + 0.35 * bhNoise(P * 0.4))));
	const float Seam = exp(-abs(frac(P.x / 420.0 + 0.3) - 0.5) * 420.0 * 0.55) + exp(-abs(frac(P.y / 300.0 + 0.14) - 0.5) * 300.0 * 0.55);
	const float2 Up = bhPush(P * 0.13) * 0.5 + bhPush(P * 0.5) * 0.35;
	const float3 L = bhLamp(B, Uv * B.Win);
	const float Lit = 0.62 + 0.5 * dot(normalize(float3(Up, 1.0)), L);
	const float3 Wall = B.InkB * (0.6 + 0.55 * Rough) * Lit * (1.0 - 0.65 * Pore) * (1.0 - 0.45 * saturate(Seam));
	const float Fine = bhHash(floor(P * 1.6)) - 0.5;
	const float T = bhTone(B, Uv, 2.6 * B.Size);
	const float Far = bhTone(B, Uv, 9.0 * B.Size);
	// Two cans: the colour first, then the black. Their edges are sharp, with a mist of paint round them.
	const float A1 = 1.0 - smoothstep(0.6, 0.635, T);
	const float A2 = 1.0 - smoothstep(0.33, 0.36, T);
	const float Mist1 = saturate((1.0 - smoothstep(0.55, 0.85, Far)) * 0.4 + Fine * 0.8) * 0.5;
	const float Mist2 = saturate((1.0 - smoothstep(0.28, 0.6, Far)) * 0.34 + Fine * 0.8) * 0.55;
	// Where it was held too long it ran down.
	const float Col = floor(P.x / 13.0);
	const float2 H = bhHash2(float2(Col, 3.0));
	const float X = (Col + 0.25 + 0.5 * H.x) * 13.0;
	float Ran = 0.0;
	if (H.y < 0.16 + 0.5 * B.Detail)
	{
		const float Long = 26.0 + 90.0 * bhSq(H.x);
		for (int I = 1; I <= 6; ++I)
		{
			const float Y = Long * float(I) / 6.0;
			const float From = 1.0 - smoothstep(0.31, 0.34, bhTone(B, Uv + float2((X - P.x), -Y) * E, 2.6 * B.Size));
			const float W = 1.5 + 0.5 * H.x - 0.7 * float(I) / 6.0;
			Ran = max(Ran, From * (1.0 - smoothstep(W - 0.7, W + 0.5, abs(P.x - X))));
		}
	}
	const float Hold = 1.0 - 0.5 * Pore - 0.3 * smoothstep(0.5, 0.78, bhMist(P * 0.06 + 3.0) * 0.5 + bhMist(P * 0.4) * 0.5);
	const float3 Can = B.InkA * (0.72 + 0.35 * Lit) * (0.9 + 0.2 * bhNoise(P * 0.02 + 70.0));
	const float3 Black = float3(0.014, 0.013, 0.015) * (0.6 + 0.9 * Lit);
	const float3 Out = lerp(Wall, Can, saturate(max(A1, Mist1)) * Hold);
	return lerp(Out, Black, saturate(max(max(A2, Ran), Mist2)) * Hold);
}

// 72 Travel poster: few flat shapes, their shadows sprayed on in grain.
float3 bhPoster(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	// Cut out with a knife: the tone of the calmest of four corners round here, so that edges stay sharp.
	const float R = 4.2 * B.Size;
	float T = 0.0;
	float Best = 9.0;
	float2 Home = Uv;
	for (int I = 0; I < 6; ++I)
	{
		const float A = float(I) * 1.0472 + 0.3;
		const float2 O = Uv + float2(cos(A), sin(A)) * R / B.Win;
		const float M = bhTone(B, O, R * 0.62);
		const float2 Oo = float2(cos(A), sin(A)) * R * 0.7;
		const float Vary = abs(bhTone(B, O + Oo / B.Win, 1.6 * B.Size) - M) + abs(bhTone(B, O - Oo / B.Win, 1.6 * B.Size) - M) + abs(bhTone(B, O + float2(-Oo.y, Oo.x) / B.Win, 1.6 * B.Size) - M);
		if (Vary < Best)
		{
			Best = Vary;
			T = M;
			Home = O;
		}
	}
	const float N = 5.0;
	const float K = clamp(T * N + 0.04, 0.0, N - 0.01);
	const float F = frac(K);
	const float Grain = bhHash(floor(P / max(1.25, B.Px))) * 0.65 + bhNoise(P * 0.42) * 0.35;
	// A shape is darkest where the next darker one begins.
	const float Air = 1.0 - smoothstep(0.0, 0.62, F + (Grain - 0.5) * 0.75);
	const float V = (floor(K) + 0.62) / N - Air * 0.6 / N * lerp(0.4, 1.7, B.Detail);
	const float3 C = bhSaturate(bhPicAt(B, Home, 5.0 * B.Size), 1.25);
	const float3 Hue = lerp(bhGray(1.0), min(C / max(bhLuma(C), 0.01), bhGray(3.0)), 0.85);
	// Night is blue in them and light is cream.
	const float3 Cast = lerp(float3(0.42, 0.72, 1.5), float3(1.16, 1.0, 0.72), smoothstep(0.1, 0.85, V));
	const float3 Ink = Hue * Cast / max(bhLuma(Hue * Cast), 0.05) * bhSq(0.06 + 0.92 * V);
	const float3 Paper = float3(0.95, 0.9, 0.78);
	return min(Ink, bhGray(1.0)) * Paper * (0.96 + 0.06 * bhNoise(P * 0.8));
}

// 73 Ballpoint on lined paper: round and round, the darker the more.
float bhLoops(float2 P, float A, float Seed, float Dark)
{
	const float2 Q = bhTurn(P, A);
	const float Row = floor(Q.y / 7.2);
	float Out = 0.0;
	for (int J = -1; J <= 1; ++J)
	{
		const float R = Row + float(J);
		const float H = bhHash(float2(R, Seed));
		const float Y = (R + 0.5) * 7.2 + (bhNoise(float2(Q.x * 0.03, R + Seed)) - 0.5) * 5.0;
		const float Pace = 3.4 + 1.6 * H;
		const float First = floor(Q.x / Pace);
		for (int I = -1; I <= 2; ++I)
		{
			const float X = (First + float(I)) * Pace;
			const float2 D = float2(Q.x - X - (Q.y - Y) * 0.35, Q.y - Y);
			const float Rad = 4.6 + 1.5 * bhHash(float2(First + float(I), R + Seed));
			Out = max(Out, bhLine(length(D * float2(1.25, 1.0)) - Rad, 0.34, 0.5));
		}
	}
	return Out * smoothstep(0.0, 0.2, Dark - 0.2 * bhMist(P * 0.03 + Seed));
}
float3 bhBiro(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = bhTone(B, Uv, 2.4 * B.Size);
	const float Dark = 1.0 - T;
	float Ink = bhLoops(P, 0.35, 3.0, Dark - 0.22) * 0.75;
	Ink = max(Ink, bhLoops(P + 3.0, 1.25, 11.0, Dark - 0.46) * 0.9);
	Ink = max(Ink, bhLoops(P + 7.0, -0.5, 29.0, Dark - 0.66) * 0.95);
	const float Line = smoothstep(0.035, 0.1, bhEdge(B, Uv + (float2(bhNoise(P * 0.04), bhNoise(P * 0.04 + 5.0)) - 0.5) * 4.0 * B.Size / B.Win, 1.4 * B.Size));
	const float Press = 0.62 + 0.36 * bhMist(P * 0.05) + 0.3 * Dark;
	Ink = saturate(max(Ink, Line * 0.95) * Press + bhSq(Dark) * 0.3 * lerp(0.4, 1.0, B.Detail));
	// The sheet: its lines, its red margin, and the lines of its other side.
	const float Rule = bhLine((frac(P.y / 27.0) - 0.5) * 27.0, 0.4, 0.55);
	const float Margin = bhLine(P.x - 86.0, 0.55, 0.55);
	float3 Paper = B.InkB * (0.96 + 0.05 * bhNoise(P * 0.4));
	Paper = lerp(Paper, float3(0.42, 0.62, 0.86), Rule * 0.5);
	Paper = lerp(Paper, float3(0.9, 0.3, 0.32), Margin * 0.6);
	return lerp(Paper, B.InkA * (0.75 + 0.6 * bhNoise(P * 0.3 + 40.0)), Ink);
}

// 74 Scratchboard: white clay under black ink, laid bare line by line.
float bhScratches(FSdBehind B, float2 Uv, float2 P, float Step, float Seed)
{
	const float2 Q = P / Step + Seed;
	const float2 I = floor(Q);
	float Out = 0.0;
	for (int Y = 0; Y <= 1; ++Y)
	{
		for (int X = 0; X <= 1; ++X)
		{
			// Every patch of lines lies along the shape it is on, and overlaps with the next.
			const float2 G = I + float2(float(X), float(Y)) - step(0.5, float2(1.0, 1.0) - (Q - I));
			const float2 At = (G + 0.5 + (bhHash2(G + Seed) - 0.5) * 0.5 - Seed) * Step;
			const float2 Uc = At * B.Size / B.Win;
			const float2 S = bhSlope(B, Uc, 7.0 * B.Size) + (bhHash2(G + 3.0) - 0.5) * 0.0025;
			const float2 Al = normalize(float2(-S.y, S.x) + 1e-6);
			const float2 D = P - At;
			const float2 L = float2(dot(D, Al), dot(D, float2(-Al.y, Al.x)));
			const float Bend = L.y + L.x * L.x * 0.006 * (bhHash(G + 8.0) - 0.5);
			const float Row = floor(Bend / 2.7);
			const float H = bhHash(float2(Row, G.x * 7.0 + G.y * 13.0 + Seed));
			const float Long = Step * (0.42 + 0.35 * H);
			const float T = bhTone(B, Uv, 1.5 * B.Size);
			const float Need = 0.16 + 0.42 * H;
			const float W = lerp(0.3, 1.12, smoothstep(Need, 1.05, T)) * smoothstep(1.0, 0.55, abs(L.x) / Long);
			const float On = 1.0 - smoothstep(W - 0.4, W + 0.45, abs(frac(Bend / 2.7) - 0.5) * 2.7);
			Out = max(Out, On * smoothstep(Need - 0.03, Need + 0.05, T) * step(abs(L.x), Long));
		}
	}
	return Out;
}
float3 bhScratch(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = bhTone(B, Uv, 1.6 * B.Size);
	const float Bare = max(bhScratches(B, Uv, P, 26.0, 0.0), bhScratches(B, Uv, P, 19.0, 0.37) * step(0.5, T));
	const float Line = smoothstep(0.05, 0.13, bhEdge(B, Uv, 1.4 * B.Size)) * smoothstep(0.25, 0.5, T);
	const float K = saturate(max(Bare, Line * 0.9) + smoothstep(0.86, 0.99, T) * 0.7) * (0.82 + 0.25 * bhNoise(P * 0.35));
	const float3 Own = bhPure(bhPicAt(B, Uv, 5.0), 1.2);
	const float3 Clay = B.InkB * lerp(bhGray(1.0), Own * 1.15, B.Detail);
	const float3 Black = B.InkA * (0.8 + 0.5 * bhNoise(P * 0.05)) + 0.004;
	return lerp(Black, Clay, saturate(K));
}

// 75 Wire net: the picture as a land of wires.
float3 bhWires(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 13.0 * B.Size;
	const float High = Step * lerp(0.6, 3.4, B.Detail);
	// Where on the land this pixel is: up the window by as much as it is high there.
	float2 Q = P;
	for (int I = 0; I < 4; ++I)
	{
		Q.y = lerp(Q.y, P.y + High * bhTone(B, Q / B.Win, 7.0 * B.Size), 0.8);
	}
	const float T = bhTone(B, Q / B.Win, 5.0 * B.Size);
	const float2 S = bhSlope(B, Q / B.Win, 7.0 * B.Size) * High;
	const float Dx = abs(frac(Q.x / Step) - 0.5) * Step;
	const float Dy = abs(frac(Q.y / Step) - 0.5) * Step;
	const float Gy = max(abs(1.0 - S.y), 0.35);
	const float Gx = sqrt(1.0 + S.x * S.x);
	const float Lx = 0.5 * Step - Dx;
	const float Ly = (0.5 * Step - Dy) / Gx * Gy;
	const float W = 0.55 * B.Size;
	const float Aa = 0.65 * B.Px;
	const float Wire = max(1.0 - smoothstep(W - Aa, W + Aa, Lx), 1.0 - smoothstep(W - Aa, W + Aa, Ly));
	const float Knot = 1.0 - smoothstep(1.4 * B.Size - Aa, 1.4 * B.Size + Aa, length(float2(Lx, Ly)));
	const float Glow = exp(-min(Lx, Ly) / (2.4 * B.Size));
	const float3 Hue = lerp(B.InkA, B.InkB, smoothstep(0.12, 0.85, T));
	const float Lit = 0.18 + 0.95 * pow(max(T, 0.0), 1.3) + 0.6 * saturate(-S.y * 1.4);
	return Hue * (0.012 + 0.05 * T) + Hue * Lit * (Wire * 0.85 + Glow * 0.16) + (Hue * 0.5 + 0.5) * Knot * Lit * 0.75;
}

// 76 Maze: one way through it all, its walls thick where it is bright.
float3 bhMaze(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 11.0 * B.Size;
	const float2 I = floor(P / Step);
	const float2 F = frac(P / Step) - 0.5;
	const float Lean = bhHash(I) < 0.5 ? 1.0 : -1.0;
	// Two quarter turns a tile, so that every wall goes on in the next.
	const float2 A = float2(F.x * Lean, F.y);
	const float D = min(abs(length(A - 0.5) - 0.5), abs(length(A + 0.5) - 0.5));
	const float T = bhTone(B, Uv, Step * 0.35);
	const float W = lerp(0.035, 0.24, smoothstep(0.03, 0.95, T));
	const float Aa = 0.65 * B.Px / Step;
	const float Wall = 1.0 - smoothstep(W - Aa, W + Aa, D);
	const float3 C = bhPicAt(B, Uv, 6.0 * B.Size);
	const float3 Hue = lerp(B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05), bhPure(C, 1.5), B.Detail);
	const float3 L = bhLamp(B, P);
	// (Round on top, like icing.)
	const float2 To = normalize(A - (length(A - 0.5) < length(A + 0.5) ? 0.5 : -0.5) + 1e-4) * float2(Lean, 1.0);
	const float Off = (length(A - 0.5) < length(A + 0.5) ? length(A - 0.5) : length(A + 0.5)) - 0.5;
	const float3 N = normalize(float3(To * Off / max(W, 0.02) * 0.95, 1.0));
	const float Lit = saturate(dot(N, L));
	const float Shade = exp(-max(D - W, 0.0) * 9.0);
	const float3 Ground = B.InkB * (0.55 + 0.9 * T) * (1.0 - 0.5 * Shade) + Hue * 0.02 * T;
	return lerp(Ground, Hue * (0.1 + 0.95 * bhSq(0.25 + 0.75 * T)) * (0.45 + 0.7 * Lit) + 0.25 * pow(Lit, 22.0) * T, Wall);
}

// 77 Marker pens: broad strokes side by side, darker where two lie over each other.
float3 bhMarker(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 Q = bhTurn(P, B.Angle);
	float3 Out = B.InkB * (0.97 + 0.03 * bhNoise(P * 0.4));
	for (int K = 0; K < 2; ++K)
	{
		const float Wide = K == 0 ? 17.0 : 23.0;
		const float Y = Q.y + (bhNoise(float2(Q.x * 0.008, 3.0 + float(K) * 9.0)) - 0.5) * 7.0 + float(K) * 8.0;
		const float Row = floor(Y / Wide);
		const float F = frac(Y / Wide);
		const float2 At = bhTurn(float2(Q.x, Q.y + (0.5 - F) * Wide), -B.Angle) * B.Size / B.Win;
		// (Its colour is taken a little along the stroke, so that a stroke runs over the edges of things.)
		const float2 Own = Uv + (At - Uv) * 0.45;
		const float3 C = bhPicAt(B, Own, 5.0 * B.Size);
		const float T = bhLevel(sqrt(max(bhLuma(C), 0.0)));
		const float N = 5.0;
		const float V = (floor(T * N) + 0.55) / N;
		const float3 Full = lerp(bhGray(1.0), bhPure(bhSaturate(C, 1.15), 1.0), 0.9);
		const float3 Pen = Full * lerp(0.06, 1.0, pow(V, 1.15));
		const float Streak = bhNoise(float2(Q.x * 0.01, Q.y * 0.9 + float(K) * 30.0)) * 0.6 + bhNoise(float2(Q.x * 0.03, Q.y * 1.9)) * 0.4;
		const float Lap = max(1.0 - smoothstep(0.1, 0.16, F), smoothstep(0.93, 0.98, F) * 0.5);
		const float Dry = smoothstep(0.7, 0.86, Streak) * 0.35 * B.Detail;
		const float Cover = (K == 0 ? 0.95 : 0.55 * step(T, 0.72)) * (1.0 - Dry);
		const float3 Film = lerp(bhGray(1.0), Pen, Cover);
		Out *= Film * lerp(bhGray(1.0), lerp(bhGray(1.0), Pen, 0.5), Lap * (0.4 + 0.6 * B.Detail));
	}
	const float E = bhEdge(B, Uv + (float2(bhNoise(P * 0.05), bhNoise(P * 0.05 + 9.0)) - 0.5) * 3.0 * B.Size / B.Win, 1.6 * B.Size);
	return lerp(Out, float3(0.018, 0.017, 0.022), smoothstep(0.055, 0.11, E) * 0.92);
}

// A fine even sheen of cloth, clay or stone: how a surface that looks along N is lit from L, softly.
float bhMatt(float3 N, float3 L) { return 0.28 + 0.82 * saturate(dot(N, L)); }
float bhGloss(float3 N, float3 L, float K) { return pow(saturate(dot(N, normalize(L + float3(0.0, 0.0, 1.0)))), K); }

// 78 Knitted: wool in stocking stitch.
float3 bhKnit(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 St = float2(11.0, 8.6) * B.Size;
	// (Hand-made: the rows aren't quite straight.)
	const float2 Q = (P + (float2(bhMist(P * 0.012), bhMist(P * 0.012 + 20.0)) - 0.5) * 7.0 * B.Size) / St;
	const float Col = floor(Q.x);
	const float X = frac(Q.x) - 0.5;
	const float Side = X < 0.0 ? -1.0 : 1.0;
	const float Ax = abs(X) * 2.0;
	const float3 L = bhLamp(B, P);
	float3 Out = float3(0.0, 0.0, 0.0);
	float Top = -1.0;
	// Two rows may lie here: the loops of one come out over the one below.
	for (int K = 0; K < 2; ++K)
	{
		const float Row = floor(Q.y + Ax * 0.72 - 0.36) + float(K) - 0.0;
		const float2 Mid = (float2(Col + 0.5, Row + 0.5)) * St / B.Win;
		// One leg of the V: a lens, leaning out.
		const float2 D = float2(Ax - 0.5, Q.y - Row - 0.62 + (Ax - 0.5) * 0.78);
		const float2 R = bhTurn(float2(D.x * 0.62, D.y), Side * 0.0);
		const float E = length(float2(R.x / 0.36, R.y / 0.62));
		const float H = 1.0 - E * E;
		if (H > 0.0 && H + float(K) * 0.0 > Top)
		{
			Top = H;
			const float3 C = bhPicAt(B, Mid, 4.5 * B.Size);
			// Two threads twisted, with their hairs.
			const float Twist = 0.5 + 0.5 * sin((R.y * 9.0 + R.x * Side * 11.0) * 2.2 + bhHash(float2(Col, Row)) * 6.0);
			const float Fibre = bhNoise(P * 1.3 / B.Size + 3.0) * 0.6 + bhNoise(float2(P.x * 0.6 + P.y * Side, P.y * 0.5) * 1.7 / B.Size) * 0.4;
			const float3 N = normalize(float3(R.x * 3.1 * Side, R.y * 1.1, sqrt(H) + 0.25));
			const float Lit = bhMatt(N, L) * (0.72 + 0.38 * Twist * lerp(0.5, 1.4, B.Detail)) * (0.8 + 0.4 * Fibre);
			Out = C * Lit * 1.18 * smoothstep(0.0, 0.42, H) + C * 0.05;
		}
	}
	// Down between the stitches it is dark, with wool that sticks out.
	const float3 Under = bhPicAt(B, Uv, 6.0 * B.Size) * (0.12 + 0.12 * bhNoise(P * 1.1 / B.Size));
	const float Fuzz = 0.92 + 0.16 * bhMist(P * 0.7 / B.Size);
	return lerp(Under, Out, smoothstep(-0.02, 0.14, Top)) * Fuzz;
}

// 79 Tapestry: thick coloured threads beaten down over a warp nobody sees.
float3 bhTapestry(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win + (float2(bhMist(Uv * B.Win * 0.008), bhMist(Uv * B.Win * 0.008 + 9.0)) - 0.5) * 9.0;
	const float2 St = float2(5.6, 3.1) * B.Size;
	const float Row = floor(P.y / St.y);
	const float Fy = frac(P.y / St.y) - 0.5;
	// Over one warp and under the next, the row after the other way round.
	const float Qx = P.x / St.x + 0.5 * (Row - 2.0 * floor(Row * 0.5));
	const float Col = floor(Qx);
	const float Fx = frac(Qx) - 0.5;
	const float2 At = float2((Col + 0.5 - 0.5 * (Row - 2.0 * floor(Row * 0.5))) * St.x, (Row + 0.5) * St.y) / B.Win;
	const float H = bhHash(float2(Row, floor(Col / 5.0)));
	const float3 C = bhPicAt(B, At + float2((H - 0.5) * 9.0 * B.Size, 0.0) / B.Win, 2.6 * B.Size);
	const float T = bhLevel(sqrt(max(bhLuma(C), 0.0)));
	// Dyed with plants: a few dozen shades, and where two meet they reach into each other as teeth.
	const float N = 7.0;
	const float V = clamp(floor(T * N + (bhHash(float2(Row, Col)) - 0.5) * 0.7 + 0.5) / N, 0.0, 1.0);
	const float3 Dye = lerp(bhGray(1.0), min(C / max(bhLuma(C), 0.015), bhGray(3.0)), 0.78);
	const float3 Wool = Dye * lerp(float3(1.0, 0.92, 0.78), float3(1.0, 0.96, 0.86), V) * bhSq(0.09 + 0.86 * V);
	const float3 L = bhLamp(B, P);
	const float3 Nn = normalize(float3(Fx * 1.5, Fy * 2.3, 0.85));
	const float Round = smoothstep(0.52, 0.2, abs(Fy)) * smoothstep(0.56, 0.22, abs(Fx));
	const float Ply = 0.5 + 0.5 * sin((P.x * 1.5 + P.y * 2.6) / B.Size + H * 6.0);
	const float Slub = 0.8 + 0.4 * bhNoise(float2(P.x * 0.05, Row * 3.3));
	// Horizontal bands: no two skeins came out of the vat alike.
	const float Vat = 0.93 + 0.14 * bhNoise(float2(P.x * 0.004, Row * 0.13));
	return Wool * bhMatt(Nn, L) * (0.3 + 0.8 * Round) * (0.86 + 0.24 * Ply * lerp(0.4, 1.6, B.Detail)) * Slub * Vat * 1.2;
}

// 80 Folded paper: a printed sheet, creased into hundreds of small hills.
float3 bhFolded(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 30.0 * B.Size;
	// (A net of triangles: u and v along two of its sides.)
	const float2 S = float2(P.x / Step - P.y / Step * 0.57735, P.y / Step * 1.1547);
	const float2 I = floor(S);
	const float2 F = frac(S);
	const float Up = F.x + F.y > 1.0 ? 1.0 : 0.0;
	const float2 A = I + float2(Up, Up);
	const float2 Z1 = I + float2(1.0, 0.0);
	const float2 Z2 = I + float2(0.0, 1.0);
	const float2 Pa = float2(A.x + A.y * 0.5, A.y * 0.866025) * Step;
	const float2 P1 = float2(Z1.x + Z1.y * 0.5, Z1.y * 0.866025) * Step;
	const float2 P2 = float2(Z2.x + Z2.y * 0.5, Z2.y * 0.866025) * Step;
	// How high each corner stands: every third one up, and no fold as sharp as the next.
	const float High = Step * lerp(0.12, 0.62, B.Detail);
	const float Ha = ((frac((A.x + 2.0 * A.y) / 3.0 + 0.01) < 0.3 ? 1.0 : 0.0) + 0.3 * bhHash(A)) * High;
	const float H1 = ((frac((Z1.x + 2.0 * Z1.y) / 3.0 + 0.01) < 0.3 ? 1.0 : 0.0) + 0.3 * bhHash(Z1)) * High;
	const float H2 = ((frac((Z2.x + 2.0 * Z2.y) / 3.0 + 0.01) < 0.3 ? 1.0 : 0.0) + 0.3 * bhHash(Z2)) * High;
	const float3 E1 = float3(P1 - Pa, H1 - Ha);
	const float3 E2 = float3(P2 - Pa, H2 - Ha);
	float3 N = normalize(float3(E1.y * E2.z - E1.z * E2.y, E1.z * E2.x - E1.x * E2.z, E1.x * E2.y - E1.y * E2.x));
	N = N.z < 0.0 ? -N : N;
	const float3 L = bhLamp(B, P);
	// Along the face, from its foot to its ridge, 0..1.
	const float Wa = Up > 0.5 ? F.x + F.y - 1.0 : 1.0 - F.x - F.y;
	const float W1 = Up > 0.5 ? 1.0 - F.y : F.x;
	const float H = (Ha * Wa + H1 * W1 + H2 * (1.0 - Wa - W1)) / max(High, 0.01);
	const float3 C = bhPicAt(B, Uv - N.xy * (H - 0.4) * 9.0 * B.Size / B.Win, 1.2);
	const float Lit = saturate(dot(N, L));
	const float Fibre = bhMist(P * 0.55) * 0.5 + bhNoise(bhTurn(P, 0.7) * float2(0.9, 0.12)) * 0.5;
	const float De = min(min(Up > 0.5 ? 1.0 - F.x : F.x, Up > 0.5 ? 1.0 - F.y : F.y), abs(1.0 - F.x - F.y)) * Step * 0.866;
	// The ink has broken on the creases: the white of the paper looks out, worn wider at the peaks.
	const float Worn = (1.0 - smoothstep(0.2, 0.75 + 0.7 * smoothstep(0.6, 1.1, H), De / max(B.Size, 0.6) + 0.5 * bhNoise(P * 0.7))) * (0.35 + 0.65 * bhMist(P * 0.21));
	const float Low = exp(-De / (4.5 * B.Size)) * (1.0 - smoothstep(0.25, 0.7, H));
	// Light goes through paper, and is thrown from one side of a fold to the other.
	const float3 Paper = C * (0.34 + 0.95 * bhSq(Lit) + 0.12 * (0.5 - 0.5 * N.y)) * (0.93 + 0.14 * Fibre) + C * C * 0.1 * (1.0 - Lit);
	return Paper * (1.0 - 0.5 * Low) + float3(0.78, 0.76, 0.71) * Worn * (0.12 + 0.5 * bhSq(Lit)) * (0.3 + 0.7 * sqrt(max(bhLuma(C), 0.0)));
}

// 81 Toy bricks: a plate full of them, seen from above.
float3 bhBricks(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 13.0 * B.Size;
	const float2 I = floor(P / Step);
	const float2 F = (P / Step - I - 0.5) * Step;
	// Two that stand side by side may be one long one: then they are one colour.
	const float Pair = floor((I.x + (I.y - 2.0 * floor(I.y * 0.5))) * 0.5);
	const float Long = step(bhHash(float2(Pair, I.y)), 0.4);
	const float Odd = (I.x + (I.y - 2.0 * floor(I.y * 0.5))) - 2.0 * Pair;
	const float2 Own = Long > 0.5 ? float2(I.x - Odd + 1.0, I.y + 0.5) : I + 0.5;
	const float3 C = bhPicAt(B, Own * Step / B.Win, Step * 0.55);
	// (A box of them has only so many colours.)
	const float3 G = sqrt(saturate(C * 1.05));
	const float V = max(G.r, max(G.g, G.b));
	const float3 Hue = G / max(V, 0.02);
	const float Vv = floor(V * 6.0 + 0.5) / 6.0;
	const float3 Hh = floor(Hue * 4.0 + 0.5) / 4.0;
	const float3 Kind = lerp(Hh, bhGray(1.0), (1.0 - smoothstep(0.1, 0.3, 1.0 - min(Hue.r, min(Hue.g, Hue.b)))) * 0.8) * max(Vv, 0.09);
	const float3 Plastic = Kind * Kind;
	const float3 L = bhLamp(B, P);
	const float2 To = -L.xy;
	const float Aa = 0.7 * B.Px;
	// Shadow of the stud, the stud's wall, its top.
	const float R = 0.31 * Step;
	const float D = length(F);
	const float Shade = 1.0 - smoothstep(R - 0.6 * B.Size, R + 2.2 * B.Size, length(F - To * 3.2 * B.Size));
	const float Wall = 1.0 - smoothstep(R - Aa, R + Aa, D);
	const float2 Ft = F + L.xy * 0.0;
	const float Cap = 1.0 - smoothstep(R - 1.1 * B.Size - Aa, R - 1.1 * B.Size + Aa, length(Ft));
	const float Rim = dot(normalize(F + 1e-4), normalize(L.xy + 1e-4));
	float3 Out = Plastic * (0.72 + 0.12 * L.z);
	Out *= 1.0 - 0.5 * Shade * (1.0 - Wall);
	Out = lerp(Out, Plastic * (0.72 + 0.5 * Rim) + 0.16 * saturate(Rim) * saturate(Rim), Wall);
	Out = lerp(Out, Plastic * (0.92 + 0.06 * Rim) + 0.018, Cap);
	// The seams between them, bright on one lip and dark in the gap.
	const float2 Ew = 0.5 * Step - abs(F);
	const float Seamless = Long * step(0.0, (Odd < 0.5 ? F.x : -F.x));
	const float Ex = Seamless > 0.5 ? 99.0 : Ew.x;
	const float E = min(Ex, Ew.y);
	Out *= 1.0 - 0.72 * (1.0 - smoothstep(0.25 * B.Size, 0.25 * B.Size + 1.4 * Aa, E));
	const float2 Sg = float2(F.x > 0.0 ? 1.0 : -1.0, F.y > 0.0 ? 1.0 : -1.0);
	const float Lip = (Ex < Ew.y ? Sg.x * L.x : Sg.y * L.y) * smoothstep(1.7 * B.Size, 0.6 * B.Size, E) * smoothstep(0.2 * B.Size, 0.7 * B.Size, E);
	Out += (Plastic * 0.7 + 0.1) * Lip * 0.8;
	// Smooth plastic: a wide soft light over all of it, and a scratch here and there.
	const float2 Q = Uv - (B.Hand > 0.0 ? lerp(float2(0.3, 0.2), B.Mouse / B.Win, B.Hand) : float2(0.3, 0.2));
	const float Sheen = exp(-dot(Q, Q) * 5.0) * lerp(0.05, 0.22, B.Detail);
	const float Tilt = bhHash(Own + 3.0);
	return Out * (0.94 + 0.12 * Tilt) + Sheen * (0.35 + 0.65 * Cap) * (0.6 + 0.8 * Tilt);
}

// 82 Glass beads on threads.
float3 bhBeads(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 St = float2(8.4, 7.6) * B.Size;
	const float Row = floor(P.y / St.y);
	const float Sh = 0.5 * (Row - 2.0 * floor(Row * 0.5));
	const float Col = floor(P.x / St.x + Sh);
	const float2 H = bhHash2(float2(Col, Row));
	const float2 Mid = float2((Col + 0.5 - Sh) * St.x, (Row + 0.5) * St.y) + (H - 0.5) * 0.9 * B.Size;
	const float2 F = (P - Mid) / (0.5 * St * (0.95 + 0.07 * H.x));
	const float Lean = (H.y - 0.5) * 0.3;
	const float2 G = bhTurn(F, Lean);
	// (A bead is a barrel: flat at the ends, round along.)
	const float R = pow(pow(abs(G.x), 2.6) + pow(abs(G.y), 2.6), 1.0 / 2.6);
	const float On = 1.0 - smoothstep(1.0 - 1.4 * B.Px / St.y, 1.0 + 1.4 * B.Px / St.y, R);
	const float3 C = bhPicAt(B, Mid / B.Win, 3.6 * B.Size);
	const float3 N = normalize(float3(G * 0.98, sqrt(saturate(1.0 - R * R)) + 0.18));
	const float3 L = bhLamp(B, P);
	const float Lit = saturate(dot(N, L));
	const float Through = saturate(dot(N, float3(-L.xy, 0.6)));
	const float Hole = smoothstep(0.62, 0.9, abs(G.x)) * smoothstep(0.42, 0.18, abs(G.y));
	const float Thread = smoothstep(0.24, 0.1, abs(G.y)) * (1.0 - smoothstep(0.35, 1.2, abs(abs(G.x) - 1.0) * 3.0));
	const float3 Glass = bhSaturate(C, 1.25);
	float3 Out = Glass * (0.28 + 0.5 * Lit + 1.5 * bhSq(bhSq(Through)) * 1.6) + Glass * Glass * 0.5 * Through;
	Out = lerp(Out, Out * 0.35, Hole);
	Out += (0.9 * pow(Lit, 26.0) + 0.22 * pow(saturate(dot(N, normalize(float3(0.5, 0.62, 0.7)))), 14.0)) * lerp(0.5, 1.4, B.Detail) * (0.3 + 0.7 * sqrt(max(bhLuma(C), 0.0)));
	const float3 Gap = C * 0.06 + float3(0.3, 0.28, 0.25) * Thread * 0.25;
	return lerp(Gap, Out, On);
}

// 83 Quilled: strips of paper, rolled up and set on edge.
float3 bhQuill(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 40.0 * B.Size;
	const float4 V = bhCells(P / Step, 0.8);
	const float2 D = (P / Step - V.xy) * Step;
	const float3 C = bhPicAt(B, V.xy * Step / B.Win, Step * 0.2);
	const float3 Near = bhPicAt(B, Uv, 5.0 * B.Size);
	// Round at its heart, and pressed into the shape of its place further out.
	const float R = length(D);
	const float Out0 = V.z * Step;
	const float Rr = lerp(R, max(0.62 * Step - Out0 * 1.25, 0.0), smoothstep(0.1, 0.55, R / Step));
	const float Wind = (V.w > 0.5 ? 1.0 : -1.0) * atan2(D.y, D.x) / BH_TAU + V.w * 7.0;
	const float Pitch = lerp(2.7, 4.3, frac(V.w * 13.0)) * B.Size;
	const float Turn = Rr / Pitch + Wind;
	const float F = abs(frac(Turn) - 0.5) * 2.0;
	const float Id = floor(Turn);
	const float Aa = 1.5 * B.Px / Pitch;
	const float Strip = 1.0 - smoothstep(0.42 - Aa, 0.42 + Aa, F);
	const float3 L = bhLamp(B, P);
	const float2 Dir = normalize(D + 1e-4);
	const float Face = dot(Dir, normalize(L.xy + 1e-4));
	// Looking down between the strips: the side that faces the lamp is lit, the deep is dark.
	const float Down = frac(Turn);
	const float Into = Down > 0.5 ? (Down - 0.71) / 0.29 : (0.29 - Down) / 0.29;
	const float Side = Down > 0.5 ? -Face : Face;
	const float3 Paper = lerp(C, Near, 0.55) * (0.92 + 0.2 * bhHash(float2(Id, V.w * 40.0)));
	const float3 Top = Paper * 1.12 + 0.035;
	const float3 Deep = Paper * (0.1 + 0.42 * saturate(Side) * smoothstep(0.0, 0.8, abs(Into))) * lerp(1.0, 0.6, B.Detail);
	// Each coil has an outer strip of its own, and a gap to the next.
	const float Hull = 1.0 - smoothstep(1.0 * B.Size - 0.5, 1.0 * B.Size + 0.7, abs(Out0 - 1.9 * B.Size));
	const float Gap = 1.0 - smoothstep(0.2 * B.Size, 1.2 * B.Size, Out0);
	float3 Rs = lerp(Deep, Top * (0.86 + 0.14 * bhNoise(P * 0.9)), max(Strip, Hull));
	return lerp(Rs, Near * 0.05, Gap) * (0.82 + 0.3 * smoothstep(0.0, 0.3, V.z));
}

// 84 Modelling clay.
float3 bhClay(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float R = 5.0 * B.Size;
	// Pressed on in lumps: each keeps the colour of the calmest place near by.
	float2 Home = Uv;
	float Best = 9.0;
	for (int I = 0; I < 6; ++I)
	{
		const float A = float(I) * 1.0472 + 0.2;
		const float2 O = Uv + float2(cos(A), sin(A)) * R / B.Win;
		const float M = bhTone(B, O, R * 0.8);
		const float Vary = abs(bhTone(B, O + float2(R * 0.8, 0.0) / B.Win, 1.6 * B.Size) - M) + abs(bhTone(B, O - float2(R * 0.8, 0.0) / B.Win, 1.6 * B.Size) - M) + abs(bhTone(B, O + float2(0.0, R * 0.8) / B.Win, 1.6 * B.Size) - M) + abs(bhTone(B, O - float2(0.0, R * 0.8) / B.Win, 1.6 * B.Size) - M);
		if (Vary < Best)
		{
			Best = Vary;
			Home = O;
		}
	}
	const float3 C = bhPicAt(B, Home, R);
	const float2 Lump = bhPush(P * 0.034 / B.Size) * 0.62 + bhPush(P * 0.09 / B.Size + 30.0) * 0.16 + bhPush(P * 0.6 / B.Size) * 0.05;
	// Whoever made it left the marks of their fingers.
	const float4 V = bhCells(P / (62.0 * B.Size), 0.9);
	const float2 D = bhTurn(P / B.Size - V.xy * 62.0, V.w * BH_TAU);
	const float Whorl = length(D * float2(1.0, 0.72) + float2(0.0, 5.0 + 2.0 * sin(D.x * 0.12))) + 2.4 * bhNoise(D * 0.09 + V.w * 20.0);
	const float Print = step(V.w, 0.62) * smoothstep(17.0, 9.0, length(D * float2(1.15, 0.85))) * B.Detail;
	const float2 Ridge = normalize(D + 1e-3) * cos(Whorl * 2.35) * 0.42 * Print;
	const float2 Back = bhTurn(Ridge, -V.w * BH_TAU);
	const float3 N0 = bhRaised(B, Uv, 3.0 * B.Size, 4.2);
	const float3 N = normalize(float3(N0.xy + Lump + Back, N0.z));
	const float3 L = bhLamp(B, P);
	const float E = bhEdge(B, Uv, 3.0 * B.Size);
	const float Lit = bhMatt(N, L);
	const float3 Body = max(lerp(bhGray(bhLuma(C)), C, 1.3), bhGray(0.0)) * 0.94 + bhPure(C, 0.7) * 0.016;
	// (Light goes a little way in: the shaded sides are warm.)
	return Body * (Lit * Lit * 1.12 + 0.12) * (1.0 - 0.45 * smoothstep(0.05, 0.22, E)) + Body * float3(0.12, 0.04, 0.02) * (1.0 - Lit) + (0.05 + 0.3 * sqrt(max(bhLuma(C), 0.0))) * bhGloss(N, L, 30.0) + 0.012 * bhNoise(P * 1.3) * bhPure(C, 0.5);
}

// 85 Wood inlay: seven kinds of wood, cut to fit.
float3 bhInlay(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = lerp(bhTone(B, Uv, 2.4 * B.Size), bhTone(B, Uv, 5.0 * B.Size), 0.5);
	const float N = 6.0;
	const float K = clamp(T * N, 0.0, N - 0.01);
	const float I = floor(K);
	const float F = frac(K);
	// The grain of each runs its own way.
	const float A = I * 1.17 + 0.25;
	const float2 Q = bhTurn(P + (float2(bhMist(P * 0.01), bhMist(P * 0.01 + 7.0)) - 0.5) * 18.0, A) + I * 71.0;
	const float Rings = bhNoise(float2(Q.x * 0.006, Q.y * 0.075)) * 7.0 + Q.y * 0.03;
	const float Ring = abs(frac(Rings) - 0.5) * 2.0;
	const float Pore = smoothstep(0.62, 0.9, bhNoise(float2(Q.x * 0.045, Q.y * 1.5)));
	const float Silk = bhNoise(float2(Q.x * 0.02, Q.y * 0.5));
	const float Curl = bhNoise(float2(Q.x * 0.07, Q.y * 0.012));
	const float3 W0 = float3(0.022, 0.013, 0.01);
	const float3 W1 = float3(0.09, 0.04, 0.02);
	const float3 W2 = float3(0.24, 0.075, 0.03);
	const float3 W3 = float3(0.38, 0.17, 0.06);
	const float3 W4 = float3(0.58, 0.34, 0.14);
	const float3 W5 = float3(0.82, 0.64, 0.38);
	const float3 Wood = I < 0.5 ? W0 : (I < 1.5 ? W1 : (I < 2.5 ? W2 : (I < 3.5 ? W3 : (I < 4.5 ? W4 : W5))));
	const float3 Tint = lerp(bhGray(1.0), bhPure(bhPicAt(B, Uv, 9.0 * B.Size), 0.7) * 1.25, B.Detail);
	const float3 L = bhLamp(B, Uv * B.Win);
	// Curled wood shines where its fibres rise towards the light.
	const float Shine = 0.5 + 0.5 * sin(Curl * 9.0 + dot(L.xy, float2(cos(A), sin(A))) * 3.0);
	float3 Out = Wood * Tint * (0.66 + 0.4 * Ring + 0.25 * Silk + 0.22 * Shine) * (1.0 - 0.42 * Pore);
	const float Px = max(length(bhSlope(B, Uv, 2.4 * B.Size)) * N, 0.004);
	const float Joint = min(F, I < 0.5 ? 9.0 : F) / Px;
	const float Cut = 1.0 - smoothstep(0.35, 1.25, min(Joint, I > N - 1.5 ? 9.0 : (1.0 - F) / Px));
	Out *= 1.0 - 0.75 * Cut;
	const float2 E = Uv - lerp(float2(0.35, 0.12), B.Mouse / B.Win, B.Hand);
	const float Varnish = exp(-dot(E, E) * 6.0);
	return Out * (1.0 + 0.35 * Varnish) + float3(1.0, 0.94, 0.84) * Varnish * (0.022 + 0.02 * Silk);
}

// 86 Bronze: cast, touched for centuries on its heights, green in its depths.
float3 bhBronze(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 N0 = bhRaised(B, Uv, 2.0 * B.Size, 2.4);
	const float2 Cast = bhPush(P * 0.16 / B.Size) * 0.2 + bhPush(P * 0.5 / B.Size) * 0.12;
	const float3 N = normalize(float3(N0.xy + Cast, N0.z));
	const float T = bhTone(B, Uv, 2.0 * B.Size);
	const float Hi = T - bhTone(B, Uv, 13.0 * B.Size);
	const float3 L = bhLamp(B, P);
	const float Lit = saturate(dot(N, L));
	const float Sky = 0.5 - 0.5 * N.y;
	const float Worn = smoothstep(-0.05, 0.24, Hi + 0.25 * (T - 0.45) + 0.12 * (bhMist(P * 0.05 / B.Size) - 0.5));
	const float3 Metal = lerp(bhMixed(float3(0.2, 0.098, 0.04), B.InkA, float3(0.9473, 0.5520, 0.2232)), bhMixed(float3(0.95, 0.55, 0.22), B.InkA, float3(0.9473, 0.5520, 0.2232)), Worn);
	const float Wide = bhGloss(N, L, 9.0);
	const float Tight = bhGloss(N, L, 60.0);
	float3 Out = Metal * (0.09 + 0.42 * Lit * Lit + 0.2 * Sky * Sky + 1.05 * Wide * lerp(0.35, 1.0, Worn)) + bhMixed(float3(1.0, 0.8, 0.52), B.InkA, float3(0.9473, 0.5520, 0.2232)) * Tight * Worn * 0.75;
	// Verdigris sits where no hand and no cloth ever reached, and ran down with the rain.
	const float Run = bhNoise(float2(P.x * 0.09, P.y * 0.008) / B.Size);
	const float Rust = smoothstep(0.62, 0.9, bhFbm(P * 0.02 / B.Size + 13.0) * 0.7 + Run * 0.28 + (0.24 - Hi * 3.2) * 0.62 + 0.18 * (bhNoise(P * 0.55 / B.Size) - 0.5)) * (1.0 - Worn * 0.85) * lerp(0.0, 1.35, B.Detail);
	const float3 Green = lerp(bhMixed(float3(0.045, 0.2, 0.165), B.InkB, float3(0.2195, 0.5029, 0.4125)), bhMixed(float3(0.22, 0.5, 0.41), B.InkB, float3(0.2195, 0.5029, 0.4125)), bhMist(P * 0.2 / B.Size)) * (0.2 + 0.75 * Lit);
	return lerp(Out, Green, saturate(Rust));
}

// 87 Carved in marble.
float3 bhCarve(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 N0 = bhRaised(B, Uv, 2.2 * B.Size, 2.1);
	const float2 Q = P * 0.0052 / B.Size;
	const float2 W = float2(bhFbm(Q + 3.0), bhFbm(Q + 17.0)) - 0.5;
	const float V1 = abs(bhFbm(Q * 1.1 + W * 2.4) - 0.5);
	const float V2 = abs(bhFbm(Q * 2.7 + W * 3.0 + 9.0) - 0.5);
	const float Vein = (exp(-V1 * 34.0) * 0.75 + exp(-V2 * 46.0) * 0.4) * lerp(0.3, 1.5, B.Detail);
	const float Cloud = bhFbm(Q * 0.8 + 30.0);
	const float3 L = bhLamp(B, P);
	const float Lit = saturate(dot(N0, L));
	const float T = bhTone(B, Uv, 2.4 * B.Size);
	const float Far = bhTone(B, Uv, 15.0 * B.Size);
	// Hollows are dark, and light that went into the stone comes out beside the edge.
	const float Hollow = saturate(0.62 + 1.5 * (T - Far) + 0.45 * (T - 0.4));
	const float3 Stone = B.InkA * lerp(bhGray(1.0), float3(0.733, 0.768, 0.826), Cloud * 0.55) * (1.0 - 0.55 * saturate(Vein) * float3(0.75, 0.72, 0.66));
	const float Grain = 0.97 + 0.06 * bhNoise(P * 1.1 / B.Size);
	const float3 Glow = B.InkA * float3(0.178, 0.124, 0.087) * (1.0 - Lit) * Hollow;
	return Stone * (0.12 + 0.98 * Lit * Lit * (0.35 + 0.65 * Hollow) + 0.12 * (0.5 - 0.5 * N0.y)) * Grain + Glow + 0.24 * bhGloss(N0, L, 42.0) * Hollow;
}

// 88 Sequins, sewn on like scales.
float3 bhSequins(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 St = float2(11.0, 6.4) * B.Size;
	const float R = 6.9 * B.Size;
	const float First = floor(P.y / St.y);
	const float3 L = bhLamp(B, P);
	float3 Out = bhPicAt(B, Uv, 6.0) * 0.05;
	// The lowest row that covers this place lies on top.
	for (int K = 1; K >= -2; --K)
	{
		const float Row = First + float(K);
		const float Sh = 0.5 * (Row - 2.0 * floor(Row * 0.5));
		const float Col = floor(P.x / St.x + Sh);
		const float2 H = bhHash2(float2(Col, Row) + 5.0);
		const float2 Mid = float2((Col + 0.5 - Sh) * St.x, (Row + 0.5) * St.y) + (H - 0.5) * 0.8 * B.Size;
		const float2 D = P - Mid;
		const float E = length(D);
		if (E < R)
		{
			const float3 C = bhPicAt(B, Mid / B.Win, 5.0 * B.Size);
			// Each hangs a little otherwise, and is a shallow dish.
			const float2 Tilt = (H - 0.5) * lerp(0.35, 1.0, B.Detail) + float2(0.0, 0.16) + (float2(bhMist(Mid * 0.006), bhMist(Mid * 0.006 + 9.0)) - 0.5) * 1.1;
			const float3 N = normalize(float3(Tilt - D / R * 0.3, 1.0));
			const float Lit = saturate(dot(N, L));
			const float S1 = bhGloss(N, L, 24.0);
			const float S2 = bhGloss(N, normalize(float3(0.5, -0.35, 0.8)), 16.0);
			const float3 Foil = bhSaturate(C, 1.3);
			Out = Foil * (0.13 + 0.55 * Lit * Lit + 2.0 * S1 + 0.55 * S2) + (0.12 + 0.4 * sqrt(max(bhLuma(C), 0.0))) * bhSq(S1) * 0.8;
			// A rim that catches light, the hole with its thread, the shadow of the row above it.
			Out *= 1.0 + 0.5 * smoothstep(R - 1.3 * B.Size, R - 0.4 * B.Size, E) * saturate(-dot(normalize(D + 1e-4), normalize(L.xy + 1e-4)) + 0.2);
			const float Hole = 1.0 - smoothstep(0.7 * B.Size, 0.7 * B.Size + B.Px, length(D + float2(0.0, 0.42 * R)));
			Out *= 1.0 - 0.8 * Hole;
			const float Rim = 1.0 - smoothstep(R - 1.2 * B.Px, R, E);
			Out *= 0.35 + 0.65 * Rim;
			break;
		}
	}
	return Out;
}

// 89 Patchwork: scraps of cloth, quilted.
float3 bhQuilt(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Step = 46.0;
	const float2 W = P + (float2(bhMist(P * 0.018), bhMist(P * 0.018 + 5.0)) - 0.5) * 7.0;
	const float2 I = floor(W / Step);
	const float2 F = frac(W / Step) - 0.5;
	const float H = bhHash(I + 3.0);
	// A square, or one cut across into two, or into four.
	const float Sort = bhHash(I + 21.0);
	const float D1 = (F.x + F.y) * 0.7071;
	const float D2 = (F.x - F.y) * 0.7071;
	float2 Part = float2(0.0, 0.0);
	float Seam = min(0.5 - abs(F.x), 0.5 - abs(F.y));
	if (Sort < 0.45)
	{
		const float D = Sort < 0.22 ? D1 : D2;
		Part = (Sort < 0.22 ? float2(0.22, 0.22) : float2(0.22, -0.22)) * (D > 0.0 ? 1.0 : -1.0);
		Seam = min(Seam, abs(D));
	}
	else if (Sort < 0.68)
	{
		Part = float2(F.x > 0.0 ? 0.25 : -0.25, F.y > 0.0 ? 0.25 : -0.25);
		Seam = min(Seam, min(abs(F.x), abs(F.y)));
	}
	const float2 Own = (I + 0.5 + Part) * Step * B.Size / B.Win;
	const float Hh = bhHash(I * 4.0 + Part * 9.0 + 7.0);
	const float3 C0 = lerp(bhPicAt(B, Own, 8.0 * B.Size), bhPicAt(B, Uv, 5.0 * B.Size), 0.42 * B.Detail + 0.2);
	const float3 C = lerp(C0, sqrt(saturate(C0)) * bhPure(C0, 0.8), 0.22);
	// Its print: dots, stripes, checks, sprigs, or plain.
	const float2 Q = bhTurn(W, floor(Hh * 40.0) * 0.7854);
	const float Kind = frac(Hh * 17.0);
	float Print = 0.0;
	if (Kind < 0.24) { Print = bhDots(Q, 6.5, 0.0, 0.17, 0.7); }
	else if (Kind < 0.46) { Print = 1.0 - smoothstep(0.17, 0.27, abs(frac(Q.y / 5.4) - 0.5)); }
	else if (Kind < 0.62) { Print = 0.5 * step(0.5, frac(Q.x / 7.6)) + 0.5 * step(0.5, frac(Q.y / 7.6)); }
	else if (Kind < 0.8)
	{
		const float2 S = frac(Q / 10.0 + float2(0.0, 0.5 * floor(Q.x / 10.0))) - 0.5;
		const float A = atan2(S.y, S.x);
		Print = 1.0 - smoothstep(0.0, 0.09, length(S) - 0.2 - 0.09 * cos(A * 5.0));
	}
	const float3 Second = Hh > 0.5 ? C * 0.34 : lerp(C, bhGray(0.92), 0.5);
	const float Thread = 0.86 + 0.14 * sin(W.x * 2.6) * sin(W.y * 2.6) + 0.12 * (bhNoise(W * 0.9) - 0.5);
	const float3 Cloth = lerp(C, Second, Print * 0.62) * Thread;
	// Padded: it swells between the seams and puckers along them.
	const float E = Seam * Step;
	const float2 Mid = (F - Part);
	const float Swell = 1.0 - exp(-E / 5.5);
	const float2 Pk = bhPush(W * 0.23) * 0.75 * exp(-E / 6.0) + bhPush(W * 0.07) * 0.25;
	const float3 N = normalize(float3(Mid * 1.5 * (1.0 - Swell * 0.6) + Pk, 0.8));
	const float3 L = bhLamp(B, Uv * B.Win);
	const float Along = abs(F.x) > abs(F.y) ? W.y : W.x;
	const float Stitch = bhLine(E - 3.6, 0.42, 0.45) * smoothstep(0.28, 0.36, abs(frac(Along / 5.2) - 0.5));
	const float Ditch = exp(-E * E / 1.4);
	return Cloth * bhMatt(N, L) * 1.2 * (1.0 - 0.62 * Ditch) * (0.78 + 0.27 * Swell) + float3(0.95, 0.93, 0.88) * Stitch * 0.5 * (0.3 + 0.7 * saturate(dot(N, L))) + H * 0.0;
}

// 90 Glazed tiles, painted in blue.
float3 bhTiles(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float Step = 74.0;
	const float2 I = floor(P / Step);
	const float2 F = (frac(P / Step) - 0.5) * Step;
	const float2 H = bhHash2(I + 2.0);
	// (Each was painted alone and set by hand: the picture doesn't quite meet.)
	const float2 V = Uv + (H - 0.5) * 2.4 * B.Size / B.Win;
	const float2 Hand = (float2(bhMist(P * 0.06), bhMist(P * 0.06 + 11.0)) - 0.5) * 5.0 * B.Size / B.Win;
	const float T = bhTone(B, V + Hand, 2.4 * B.Size);
	const float Dark = 1.0 - T;
	// The brush went over it in two waters of cobalt, thick at the end of every stroke.
	const float2 S = bhSlope(B, V, 5.0 * B.Size);
	const float2 Al = normalize(float2(-S.y, S.x) + 1e-5);
	const float Hair = bhNoise(float2(dot(P, Al) * 0.03, dot(P, float2(-Al.y, Al.x)) * 0.42));
	const float W1 = smoothstep(0.3, 0.44, Dark) * (0.34 + 0.3 * Hair);
	const float W2 = smoothstep(0.54, 0.68, Dark) * (0.6 + 0.3 * Hair);
	const float W3 = smoothstep(0.8, 0.92, Dark) * (0.88 + 0.12 * Hair);
	const float Rim = bhLine(Dark - 0.4, 0.012, 0.035) * 0.3 + bhLine(Dark - 0.63, 0.012, 0.035) * 0.35;
	const float Line = smoothstep(0.04, 0.12, bhEdge(B, V + Hand, 1.8 * B.Size));
	const float K = saturate(max(max(W1, W2), W3) + Rim + Line * 0.55);
	const float3 White = lerp(float3(0.84, 0.87, 0.88), float3(0.92, 0.9, 0.84), H.x) * (0.94 + 0.08 * bhMist(P * 0.04));
	const float3 Blue = lerp(B.InkA * 1.5 + 0.05, B.InkA * 0.4, K);
	float3 Out = lerp(White, Blue, saturate(K * 1.15));
	// The glaze has crazed in all those years.
	const float4 Cz = bhCells(P / 15.0 + bhMist(P * 0.05) * 0.5, 0.95);
	const float Craze = (1.0 - smoothstep(0.008, 0.035, Cz.z)) * B.Detail * smoothstep(0.35, 0.65, bhMist(P * 0.012 + I * 3.0));
	Out *= 1.0 - 0.32 * Craze;
	const float E = -bhBox(F, float2(36.0, 36.0), 1.6);
	const float2 Eg = float2(F.x > 0.0 ? 1.0 : -1.0, F.y > 0.0 ? 1.0 : -1.0) * exp(-max(36.0 - abs(F), float2(0.0, 0.0)) / 2.2);
	const float2 Wave = bhPush(P * 0.035 + I * 5.0) * 0.12;
	const float3 N = normalize(float3(Eg * 0.75 + Wave + (H - 0.5) * 0.05, 1.0));
	const float3 L = bhLamp(B, Uv * B.Win);
	Out = Out * (0.5 + 0.62 * saturate(dot(N, L))) + bhGloss(N, L, 700.0) * 0.5 + bhGloss(N, L, 24.0) * 0.022;
	const float Chip = smoothstep(0.72, 0.8, bhMist(P * 0.13 + 40.0)) * smoothstep(5.0, 1.0, E) * B.Detail;
	Out = lerp(Out, float3(0.5, 0.36, 0.25) * 0.8, Chip * step(0.0, E));
	const float3 Grout = float3(0.36, 0.34, 0.31) * (0.6 + 0.5 * bhNoise(P * 0.8));
	return lerp(Grout, Out, smoothstep(-0.2, 0.7, E));
}

// 91 Enamel between wires of gold.
float3 bhEnamel(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = lerp(bhTone(B, Uv, 3.0 * B.Size), bhTone(B, Uv, 6.0 * B.Size), 0.5);
	const float N = 4.0;
	const float K = clamp(T * N, 0.0, N - 0.01);
	const float2 S = bhSlope(B, Uv, 4.0 * B.Size) * N * B.Size;
	const float Steep = max(length(S), 0.012);
	const float F = frac(K);
	// A wire wherever one tone ends, and curled ones in the wide fields.
	const float D1 = (F < 0.5 ? (K < 0.5 ? 9.0 : F) : (K > N - 0.5 ? 9.0 : 1.0 - F)) / Steep;
	const float2 G1 = normalize(S + 1e-5) * (F < 0.5 ? 1.0 : -1.0);
	const float4 V = bhCells(P / 58.0, 0.7);
	const float2 Dv = P - V.xy * 58.0;
	const float R = length(Dv);
	const float Way = V.w > 0.5 ? 1.0 : -1.0;
	const float Coil = abs(frac(R / 11.0 - Way * atan2(Dv.y, Dv.x) / BH_TAU + V.w * 3.0) - 0.5) * 11.0;
	const float Room = step(R, lerp(9.0, 24.0, frac(V.w * 23.0))) * step(2.6, R) * step(frac(V.w * 9.0), 0.62) * B.Detail;
	const float D2 = Room > 0.2 ? (5.5 - Coil) + max(0.0, 3.0 - D1) * 3.0 : 9.0;
	const float D = min(D1, D2);
	const float2 Gd = D1 < D2 ? G1 : normalize(Dv + 1e-4);
	const float W = 1.25;
	const float Wire = 1.0 - smoothstep(W - 0.5, W + 0.55, D);
	const float3 C = bhPicAt(B, Uv, 8.0 * B.Size);
	const float3 G = sqrt(saturate(C));
	const float Tq = (floor(K) + 0.6) / N;
	const float3 Hue = lerp(bhGray(1.0), bhPure(bhSaturate(C, 1.4), 1.25), 0.92);
	// Ground glass, melted in: deeper in colour where it lies thick, with bubbles and a cloud or two.
	const float Thick = smoothstep(0.0, 9.0, D);
	const float Cloud = bhFbm(P * 0.03 + floor(K) * 9.0);
	const float Bub = smoothstep(0.8, 0.95, bhNoise(P * 0.55 + 20.0));
	float3 Out = Hue * bhSq(0.12 + 0.95 * Tq) * lerp(1.35, 0.85, Thick) * (0.75 + 0.5 * Cloud) + Hue * 0.03 + Bub * 0.03 + G * 0.0;
	const float3 L = bhLamp(B, Uv * B.Win);
	const float3 Nw = normalize(float3(Gd * (0.9 - 0.2 * D), 0.75));
	const float3 Gold = B.InkA * (0.18 + 0.6 * saturate(dot(Nw, L))) + lerp(B.InkA, bhGray(1.0), 0.5) * bhGloss(Nw, L, 24.0) * 0.8;
	Out = lerp(Out, Gold, Wire);
	// Polished flat, so that one light lies over all of it.
	const float3 Nf = normalize(float3(bhPush(P * 0.022) * 0.09 + (Uv - lerp(float2(0.4, 0.3), B.Mouse / B.Win, B.Hand)) * 0.5, 1.0));
	return Out + 0.07 * bhGloss(Nf, float3(0.0, 0.0, 1.0), 220.0) * (1.0 - 0.5 * Wire);
}

// 92 Mother-of-pearl, laid in black lacquer.
float3 bhPearl(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 15.0 * B.Size;
	const float4 V = bhCells(P / Step + (float2(bhMist(P * 0.02), bhMist(P * 0.02 + 6.0)) - 0.5) * 0.7, 0.85);
	const float T = lerp(bhTone(B, Uv, 2.0 * B.Size), bhTone(B, Uv, 5.0 * B.Size), 0.4);
	const float3 C = bhPicAt(B, Uv, 6.0 * B.Size);
	const float3 L = bhLamp(B, P);
	// Cut from the shell: every piece shows other colours, and they move with the light.
	const float2 Q = P / Step - V.xy;
	const float Grow = bhNoise(bhTurn(P * 0.05 / B.Size, V.w * 6.0) * float2(0.5, 2.6)) * 0.6 + bhNoise(P * 0.16 / B.Size + V.w * 9.0) * 0.4;
	const float Ph = V.w * 0.34 + Grow * 0.6 + dot(Q, L.xy) * 0.35 + dot(Uv, float2(1.2, 0.8)) + L.x * 0.6 + L.y * 0.3;
	const float3 Rain = 0.5 + 0.5 * cos(BH_TAU * (Ph + float3(0.0, 0.33, 0.62)));
	const float3 Shell = lerp(float3(0.86, 0.84, 0.8), 0.3 + 0.75 * Rain, lerp(0.2, 0.95, B.Detail));
	const float Lit = 0.55 + 0.6 * bhNoise(float2(V.w * 90.0, 3.0)) * saturate(0.5 + dot(Q, L.xy)) + 0.35 * Grow;
	const float3 Hue = lerp(bhGray(1.0), bhPure(C, 0.7), 0.6);
	const float In = smoothstep(0.4, 0.44, T);
	const float Seam = smoothstep(0.012, 0.05, V.z);
	const float3 Inlay = Shell * Hue * Lit * lerp(0.16, 1.4, bhSq(smoothstep(0.36, 1.0, T))) * lerp(0.12, 1.0, Seam);
	// Many coats of lacquer, with gold dust strewn thinner and thinner away from the shell.
	const float2 Dq = floor(P / max(1.35, B.Px));
	const float Dust = step(1.0 - 0.32 * bhSq(smoothstep(0.1, 0.42, T)), bhHash(Dq)) * (0.35 + 0.65 * bhHash(Dq + 9.0));
	const float2 E = Uv - lerp(float2(0.35, 0.16), B.Mouse / B.Win, B.Hand);
	const float Sheen = exp(-dot(E, E) * 7.0);
	const float3 Lac = B.InkA * (0.55 + 0.5 * T) + float3(0.35, 0.3, 0.32) * Sheen * 0.05 + float3(1.0, 0.7, 0.28) * Dust * 0.55;
	const float Line = bhLine(T - 0.42, 0.01, 0.022) * 0.8;
	return lerp(lerp(Lac, Inlay, In), float3(0.95, 0.66, 0.26) * (0.4 + 0.5 * Grow), Line * 0.75) + 0.1 * Sheen * Sheen * In;
}

// 93 Laser show: its outlines drawn by thin beams, and the beams themselves in the haze.
float3 bhLaser(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float N = floor(lerp(2.0, 7.99, B.Detail));
	const float K = bhTone(B, Uv, 2.0 * B.Size) * N;
	const float S = max(length(bhSlope(B, Uv, 2.0 * B.Size)) * N, 1e-4);
	const float D = abs(frac(K) - 0.5) / S;
	const float There = smoothstep(0.004, 0.02, S);
	const float3 C = bhPicAt(B, Uv, 12.0 * B.Size);
	// The beam is thin and nearly white at its heart, and lights the smoke beside it.
	const float Core = exp(-D * D / (0.55 * B.Size * B.Size + 0.25 * B.Px)) * There;
	const float Halo = exp(-D / (4.5 * B.Size)) * There;
	const float3 Ink = B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05);
	const float3 Hue = lerp(Ink, bhPure(bhSaturate(C, 1.6), 1.6), 0.55);
	// Fans of it come from one lamp high above.
	const float2 To = (Uv - float2(0.5 + 0.03 * sin(B.Time * 0.07), -0.22)) * float2(B.Win.x / B.Win.y, 1.0);
	const float A = atan2(To.x, To.y);
	const float Fan = pow(bhNoise(float2(A * 46.0 + B.Time * 0.05, 3.0)), 7.0) * 1.7 + pow(bhNoise(float2(A * 130.0 - B.Time * 0.03, 8.0)), 9.0) * 0.9;
	const float2 Q = P * 0.0045 + float2(B.Time * 0.02, -B.Time * 0.013);
	const float Smoke = bhFbm(Q + 1.6 * float2(bhFbm(Q + 4.0), bhFbm(Q + 11.0)));
	const float Along = 0.72 + 0.5 * bhNoise(P * 0.02 + B.Time * 0.08);
	const float3 Dark = C * 0.022 + Hue * 0.012 * Smoke;
	return Dark + Hue * (Halo * 0.26 * (0.4 + 1.2 * Smoke) + Fan * bhSq(Smoke) * 0.5 / (0.5 + dot(To, To))) + lerp(Hue, bhGray(1.0), 0.55) * Core * Along;
}

// 94 Fibre optics: the polished ends of a hundred thousand threads of glass.
float3 bhFibres(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 7.6 * B.Size;
	const float2 Q = P / Step + (float2(bhMist(P * 0.017), bhMist(P * 0.017 + 8.0)) - 0.5) * 1.1;
	const float4 V = bhCells(float2(Q.x + 0.5 * floor(Q.y), Q.y), 0.42);
	const float2 D = float2(Q.x + 0.5 * floor(Q.y), Q.y) - V.xy;
	const float2 At = Uv - D * Step / B.Win;
	const float3 C = bhPicAt(B, At, 2.4 * B.Size);
	const float T = bhTone(B, At, 2.4 * B.Size);
	const float R = length(D);
	const float H = frac(V.w * 37.0);
	// Cut by hand: some ends look at you, some past you. They come and go, very slowly.
	const float Looks = lerp(1.0, 0.25 + 1.3 * H, B.Detail) * (0.86 + 0.14 * sin(B.Time * 0.22 + V.w * 60.0));
	const float End = 1.0 - smoothstep(0.3, 0.3 + 1.4 * B.Px / Step + 0.04, R);
	const float Clad = bhLine(R - 0.42, 0.03, 0.04);
	const float3 Hue = bhPure(bhSaturate(C, 1.35), 1.0);
	const float3 Lit = Hue * bhSq(T) * Looks;
	const float Hot = exp(-R * R * 34.0);
	const float3 Round = bhPicAt(B, Uv, 13.0 * B.Size);
	return Lit * (End * 1.75 + 0.12 * exp(-R * 3.0)) + bhGray(bhSq(T) * Hot * 0.55 * Looks) + Round * 0.045 + (0.004 + Round * 0.12) * Clad;
}

// 95 A wall of light: diodes, three to a dot, under small black visors.
float3 bhLedWall(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 7.5 * B.Size;
	const float2 I = floor(P / Step);
	const float2 F = frac(P / Step) - 0.5;
	const float2 Mid = (I + 0.5) * Step / B.Win;
	const float3 C = bhSaturate(bhPicAt(B, Mid, Step * 0.42), 1.12);
	const float Aa = 0.9 * B.Px / Step + 0.02;
	const float Dr = length(F - float2(-0.23, -0.17));
	const float Dg = length(F - float2(0.0, 0.23));
	const float Db = length(F - float2(0.23, -0.17));
	const float3 Dd = float3(Dr, Dg, Db);
	const float3 Lamp = 1.0 - smoothstep(bhGray(0.2 - Aa), bhGray(0.2 + Aa), Dd);
	const float3 Lens = 0.75 + 0.6 * exp(-Dd * Dd * 90.0);
	// (Not one of them is quite as bright as the next.)
	const float3 Bin = 0.9 + 0.2 * float3(bhHash(I), bhHash(I + 31.0), bhHash(I + 67.0));
	const float3 Glow = exp(-Dd * 5.2) * 0.24;
	const float3 Far = bhPicAt(B, Uv, Step * 1.7);
	const float3 Board = bhGray(0.0045) * (0.7 + 0.6 * bhNoise(P * 0.9)) + Far * 0.12;
	// The visor over each row keeps the sun off, and hides the top of its lamps.
	const float Visor = smoothstep(-0.44, -0.33, F.y);
	const float Module = min(abs(frac(P.x / (Step * 32.0)) - 0.5), abs(frac(P.y / (Step * 18.0)) - 0.5));
	const float Seam = 1.0 - 0.5 * B.Detail * smoothstep(0.4988, 0.4996, max(abs(frac(P.x / (Step * 32.0)) - 0.5), abs(frac(P.y / (Step * 18.0)) - 0.5))) + Module * 0.0;
	// One module in twenty was changed last year, and is a little colder.
	const float New = step(0.9, bhHash(floor(P / (Step * float2(32.0, 18.0)) + 0.5) + 4.0)) * B.Detail;
	const float3 Tint = lerp(bhGray(1.0), float3(0.86, 0.97, 1.12), New);
	return (Board + C * Tint * (Lamp * Lens * Bin * 4.4 + Glow * 1.8) * lerp(0.35, 1.0, Visor)) * Seam;
}

// 96 Cinema: thrown on a screen by an old lamp, dust in its beam.
float3 bhCinema(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	// The film sways in its gate, slowly.
	const float2 V = Uv + float2(sin(B.Time * 0.31) + 0.5 * sin(B.Time * 0.53 + 2.0), sin(B.Time * 0.37 + 1.0)) * 0.7 / B.Win;
	const float3 C = bhPicAt(B, V, 1.1);
	const float L = bhLuma(C);
	const float2 Q = (Uv - 0.5) * 2.0;
	const float Hot = 1.12 - 0.5 * dot(Q * float2(0.62, 0.72), Q * float2(0.62, 0.72));
	// The beam: from the projector high at one side, as bright as what it carries.
	const float2 From = float2(0.5 + 0.62 * cos(B.Angle), 0.5 - 0.95 * sin(B.Angle));
	float3 Beam = float3(0.0, 0.0, 0.0);
	for (int I = 0; I < 12; ++I)
	{
		const float K = (float(I) + 0.5) / 12.0;
		Beam += bhPicAt(B, From + (Uv - From) * (1.0 + 0.55 * K), 5.0 + 18.0 * K) * (1.0 - K);
	}
	Beam /= 6.0;
	const float2 To = (Uv - From) * float2(B.Win.x / B.Win.y, 1.0);
	const float2 Sq = P * 0.005 + float2(B.Time * 0.03, -B.Time * 0.02);
	const float Smoke = bhFbm(Sq + bhFbm(Sq + 5.0) * 1.5);
	const float3 Haze = Beam * bhThrough(B.InkA) * (0.35 + 0.9 * Smoke) * 0.9 / (0.75 + dot(To, To));
	// Dust that floats through it.
	float Dust = 0.0;
	for (int J = 0; J < 2; ++J)
	{
		const float Step = J == 0 ? 74.0 : 43.0;
		const float2 R = P + float2(sin(B.Time * 0.09 + float(J)) * 30.0, -B.Time * (2.4 + 1.6 * float(J)));
		const float2 G = floor(R / Step);
		const float2 H = bhHash2(G + float(J) * 17.0);
		const float2 D = (frac(R / Step) - 0.15 - 0.7 * H) * Step;
		const float Rad = 0.7 + 1.6 * bhHash(G + 9.0);
		Dust += step(0.45, bhHash(G + 3.0)) * (1.0 - smoothstep(Rad * 0.3, Rad + 0.6, length(D * float2(1.0, 0.8 + 0.4 * H.x)))) * (0.4 + 0.6 * H.y);
	}
	// Silver grain, and two scratches that wander.
	const float Grain = 0.92 + 0.16 * bhMist(P * 0.62);
	const float X = P.x - B.Win.x * (0.31 + 0.02 * sin(B.Time * 0.05)) - 3.0 * bhNoise(float2(P.y * 0.01, 1.0));
	const float X2 = P.x - B.Win.x * (0.74 + 0.03 * sin(B.Time * 0.04 + 2.0)) - 4.0 * bhNoise(float2(P.y * 0.008, 7.0));
	const float Scratch = (bhLine(X, 0.35, 0.6) * smoothstep(0.42, 0.6, bhNoise(float2(P.y * 0.012, 3.0))) + bhLine(X2, 0.3, 0.6) * smoothstep(0.5, 0.65, bhNoise(float2(P.y * 0.01, 9.0)))) * 0.3;
	const float2 Eg = B.Win * 0.5 - abs(P - B.Win * 0.5);
	const float Hair = 6.0 * bhNoise(float2((Eg.x < Eg.y ? P.y : P.x) * 0.09, 5.0)) + 3.0 * bhNoise(float2((Eg.x < Eg.y ? P.y : P.x) * 0.6, 2.0));
	const float Gate = smoothstep(0.0, 5.0, min(Eg.x, Eg.y) - Hair * 0.8);
	const float3 Shown = lerp(C, L * float3(1.05, 0.95, 0.78), 0.22) * bhMixed(float3(1.08, 0.97, 0.8), B.InkA, float3(1.0000, 0.8550, 0.6584)) * Hot * Grain * (0.9 + 0.1 * bhNoise(P * 1.3));
	return (Shown + Scratch * (0.1 + L)) * Gate * 0.92 + 0.004 + (Haze * 0.55 + Dust * (0.12 + 1.6 * bhLuma(Beam)) * bhThrough(B.InkA)) * lerp(0.0, 1.4, B.Detail);
}

// A light in this cell of the picture: the brighter of two places in it. xy where (px), z how strong, w a number of its own.
float4 bhLight(FSdBehind B, float2 Cell, float2 Step, float Many)
{
	const float2 H1 = bhHash2(Cell);
	const float2 H2 = bhHash2(Cell + 91.0);
	const float2 A1 = (Cell + 0.06 + 0.88 * H1) * Step;
	const float2 A2 = (Cell + 0.06 + 0.88 * H2) * Step;
	const float T1 = bhTone(B, A1 / B.Win, 2.5);
	const float T2 = bhTone(B, A2 / B.Win, 2.5);
	const float2 At = T1 > T2 ? A1 : A2;
	const float T = max(T1, T2);
	// (What stands out from its surroundings counts for more than a wide bright sky.)
	const float Out0 = T - bhTone(B, At / B.Win, 40.0);
	const float N = bhHash(Cell + 47.0);
	const float K = smoothstep(0.3, 0.95, T) * (0.55 + 2.2 * max(Out0, 0.0));
	return float4(At, saturate(K) * step(1.0 - lerp(0.06, 1.0, Many) * (0.55 + 0.9 * max(Out0, 0.0)), N) * (0.35 + 0.65 * bhHash(Cell + 13.0)), N);
}

// 97 Light trails: the shutter stayed open and the hand moved; every light drew the same line.
float3 bhTrails(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 Base = bhPicAt(B, Uv, 1.2);
	const float Long = 104.0 * B.Size;
	const float2 Way = float2(cos(B.Angle), -sin(B.Angle));
	const float2 Off = float2(-Way.y, Way.x);
	float3 Sum = float3(0.0, 0.0, 0.0);
	for (int S = 0; S < 2; ++S)
	{
		const float Step = Long * (S == 0 ? 0.62 : 0.53);
		// (A trail lies behind its light: the cells that can reach here are on that side.)
		const float2 I = floor((P - Way * Long * 0.5) / Step);
		for (int Y = -1; Y <= 1; ++Y)
		{
			for (int X = -1; X <= 1; ++X)
			{
				const float4 L = bhLight(B, I + float2(float(X), float(Y)), float2(Step, Step), B.Detail);
				if (L.z > 0.01)
				{
					const float2 D = P - L.xy;
					const float K = dot(D, Way) / Long;
					// (The way a hand really goes: off, round, and to rest.)
					const float F = 0.15 * sin(K * 5.2) + 0.055 * sin(K * 14.0 + 0.6) - 0.031;
					const float Fd = 0.78 * cos(K * 5.2) + 0.77 * cos(K * 14.0 + 0.6);
					const float E = abs(dot(D, Off) - F * Long) / sqrt(1.0 + Fd * Fd);
					const float On = smoothstep(-0.004, 0.012, K) * smoothstep(1.0, 0.86, K);
					// Where the hand was slow the line is brighter.
					const float Slow = 0.55 + 0.75 * bhSq(sin(K * 5.2 + 0.7)) + 1.2 * exp(-K * 26.0);
					const float3 C = bhPicAt(B, L.xy / B.Win, 4.0);
					const float3 Hue = bhPure(bhSaturate(C, 1.4), 1.2);
					const float W = (0.45 + 0.7 * L.w) * B.Size;
					Sum += (lerp(Hue, bhGray(1.0), 0.45) * exp(-E * E / (W * W + 0.2 * B.Px)) + Hue * 0.16 * exp(-E / (3.6 * B.Size))) * On * Slow * L.z;
				}
			}
		}
	}
	return Base * 0.5 + Sum * bhThrough(B.InkA) * 1.15;
}

// 98 Glints: a filter with fine lines cut in it makes a star of every bright spot.
float3 bhGlints(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 C = bhPicAt(B, Uv, 1.0);
	float3 Sum = float3(0.0, 0.0, 0.0);
	for (int S = 0; S < 2; ++S)
	{
		const float Step = (S == 0 ? 92.0 : 47.0) * B.Size;
		const float2 I = floor(P / Step);
		for (int Y = -1; Y <= 1; ++Y)
		{
			for (int X = -1; X <= 1; ++X)
			{
				const float4 L = bhLight(B, I + float2(float(X), float(Y)), float2(Step, Step), B.Detail);
				const float Str = L.z * (0.84 + 0.16 * sin(B.Time * 0.3 + L.w * 40.0));
				if (Str > 0.01)
				{
					const float2 D = P - L.xy;
					const float R = length(D);
					const float Arm = Step * 0.95 * (0.35 + 0.65 * Str);
					// Six rays, each as thin as a hair and split into colours at its far end.
					float Ray = 0.0;
					for (int A = 0; A < 3; ++A)
					{
						const float2 U = bhTurn(D, B.Angle + float(A) * 1.0471976);
						const float Along = saturate(1.0 - abs(U.x) / (Arm * (A == 0 ? 1.0 : 0.7)));
						Ray += Along * Along * exp(-abs(U.y) / (0.28 + 0.8 * Along * B.Size)) * (A == 0 ? 1.0 : 0.75);
					}
					const float Far = saturate(R / Arm);
					const float3 Split = lerp(bhGray(1.0), float3(1.35, 0.7, 0.42), smoothstep(0.12, 0.5, Far)) * lerp(bhGray(1.0), float3(0.45, 0.8, 1.9), smoothstep(0.45, 0.85, Far) * 0.8);
					const float3 Own = lerp(bhGray(1.0), bhPure(bhPicAt(B, L.xy / B.Win, 4.0), 0.8), 0.4);
					Sum += Own * Split * Str * (Ray * 1.3 + 1.3 * exp(-R * R / (5.5 * B.Size * B.Size)) + 0.13 * exp(-R / (10.0 * B.Size)));
				}
			}
		}
	}
	return C * 0.7 + Sum * bhThrough(B.InkA);
}

// 99 Lens streaks: a wide-screen lens draws every light out to a long flat line.
float3 bhStreaks(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float3 C = bhPicAt(B, Uv, 1.0);
	const float3 Ink = B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05);
	float3 Sum = float3(0.0, 0.0, 0.0);
	for (int S = 0; S < 2; ++S)
	{
		const float2 Step = (S == 0 ? float2(430.0, 58.0) : float2(230.0, 31.0)) * B.Size;
		const float2 I = floor(P / Step);
		for (int Y = -1; Y <= 1; ++Y)
		{
			for (int X = -1; X <= 1; ++X)
			{
				const float4 L = bhLight(B, I + float2(float(X), float(Y)), Step, B.Detail);
				if (L.z > 0.01)
				{
					const float2 D = P - L.xy;
					const float Along = saturate(1.0 - abs(D.x) / (Step.x * 0.96 * (0.4 + 0.6 * L.z)));
					const float Thin = exp(-abs(D.y) / (0.35 + 0.8 * Along * B.Size));
					const float Wide = exp(-abs(D.y) / (4.5 * B.Size)) * 0.13;
					// It isn't even: the glass has its fine ribs.
					const float Rib = 0.7 + 0.5 * bhNoise(float2(D.x * 0.06 / B.Size, L.w * 90.0));
					const float2 O = D / float2(7.0, 11.0) / B.Size;
					Sum += sqrt(L.z) * (lerp(Ink, bhGray(1.0), 0.5 * Along * Along) * Thin * Rib * Along * Along * 1.9 + Ink * Wide * 1.6 * Along * Along * Along + lerp(Ink, bhGray(1.0), 0.6) * exp(-dot(O, O)) * 0.55);
				}
			}
		}
	}
	// The ghosts of the brightest light, on the other side of the middle.
	float3 Ghost = float3(0.0, 0.0, 0.0);
	for (int J = 0; J < 3; ++J)
	{
		const float Zoom = J == 0 ? -0.55 : (J == 1 ? -1.3 : 0.42);
		const float3 G = bhPicAt(B, 0.5 + (Uv - 0.5) * Zoom, 26.0 + 14.0 * float(J));
		Ghost += bhSq(smoothstep(0.62, 1.0, bhLevel(sqrt(max(bhLuma(G), 0.0))))) * (J == 0 ? float3(0.1, 0.5, 0.6) : (J == 1 ? float3(0.5, 0.2, 0.5) : float3(0.15, 0.6, 0.3)));
	}
	return C * float3(0.84, 0.94, 1.02) * 0.68 + Sum + Ghost * 0.035;
}

// 100 Sunbeams: they come past everything that is dark.
float3 bhBeams(FSdBehind B, float2 Uv)
{
	const float2 Asp = float2(B.Win.x / B.Win.y, 1.0);
	const float2 Home = float2(0.5 + 0.5 * cos(B.Angle), 0.5 - 0.62 * sin(B.Angle));
	const float2 Sun = lerp(Home, B.Mouse / B.Win, B.Hand);
	const float2 To = (Uv - Sun) * Asp;
	const float R = length(To);
	const float3 C = bhPicAt(B, Uv, 1.0);
	float3 Sum = float3(0.0, 0.0, 0.0);
	float W = 0.0;
	for (int I = 0; I < 32; ++I)
	{
		const float K = (float(I) + 0.5) / 32.0;
		const float2 V = lerp(Uv, Sun, K * 0.96);
		const float3 A = bhPicAt(B, V, 2.0 + 7.0 * (1.0 - K) * R);
		const float T = bhLevel(sqrt(max(bhLuma(A), 0.0)));
		const float G = exp(-K * 1.1);
		Sum += lerp(bhGray(bhLuma(A)), A, 0.5) * bhSq(smoothstep(0.3, 0.95, T)) * G;
		W += G;
	}
	Sum /= W;
	const float A = atan2(To.y, To.x);
	// (Its rays round the sun close without a seam: two noises, laid over each other where the angle turns over.)
	const float Turn = smoothstep(2.2, 3.1, abs(A));
	const float N1 = bhNoise(float2(A * 17.0, B.Time * 0.06)) * 0.55 + bhNoise(float2(A * 47.0, B.Time * 0.05 + 4.0)) * 0.45;
	const float Ab = atan2(To.y, -To.x);
	const float N2 = bhNoise(float2(Ab * 17.0 + 60.0, B.Time * 0.06)) * 0.55 + bhNoise(float2(Ab * 47.0 + 60.0, B.Time * 0.05 + 4.0)) * 0.45;
	const float Ray = lerp(N1, N2, Turn);
	const float2 Sq = Uv * B.Win * 0.006 + float2(-B.Time * 0.02, B.Time * 0.012);
	const float Air = 0.65 + 0.7 * bhFbm(Sq);
	const float3 Ink = B.InkA / max(bhLuma(B.InkA), 0.05);
	const float Fall = exp(-R * 1.25 / B.Size);
	const float3 Light = Ink * (bhLuma(Sum) * 1.1 + Sum * 0.7) * lerp(0.2, 1.5, saturate(bhSq(Ray) * 1.9)) * Air * (0.08 + 1.05 * Fall) * lerp(0.3, 1.7, B.Detail) * 0.62;
	const float3 Out = C * lerp(0.72, 0.5, B.Detail) + Light + Ink * exp(-R * R * 90.0) * 0.22;
	return Out / (1.0 + 0.28 * bhLuma(Out)) * 1.08;
}

// 101 By candlelight: one flame, and whatever it reaches.
float3 bhCandle(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 Asp = float2(B.Win.x / B.Win.y, 1.0);
	// (It breathes; it never flickers.)
	const float2 Sway = float2(sin(B.Time * 0.41) + 0.5 * sin(B.Time * 0.67 + 1.0), 0.6 * sin(B.Time * 0.33 + 2.0)) * 0.006;
	const float2 At = lerp(float2(0.52, 0.56), B.Mouse / B.Win, B.Hand) + Sway;
	const float2 To = (At - Uv) * Asp;
	const float R = length(To) / B.Size;
	const float3 C = bhPicAt(B, Uv, 1.2);
	const float3 N = bhRaised(B, Uv, 1.8, 1.6);
	const float3 L = normalize(float3(To, 0.16 + 0.22 * R));
	const float Lit = saturate(dot(N, L));
	// What is dark stands up and throws a shadow away from it.
	const float T0 = bhTone(B, Uv, 3.0);
	float Shade = 0.0;
	for (int I = 0; I < 12; ++I)
	{
		const float K = (float(I) + 0.7) / 12.0;
		const float Th = bhTone(B, lerp(Uv, At, K * 0.5), 3.0 + 9.0 * K);
		Shade = max(Shade, (T0 - Th - 0.12) * (1.0 - K));
	}
	const float Reach = 1.0 / (0.36 + 4.4 * R * R + 0.55 * R);
	const float Breath = 0.95 + 0.05 * sin(B.Time * 0.55);
	const float3 Warm = lerp(float3(1.0, 0.3, 0.06), float3(1.0, 0.64, 0.28), saturate(Reach * 0.42)) * bhThrough(B.InkA) / float3(1.0000, 0.6308, 0.2789);
	const float Up = smoothstep(0.0, 0.5, Lit);
	const float3 Out = C * Warm * Reach * (0.25 + 0.95 * Lit) * Up * (1.0 - 0.75 * saturate(Shade * 2.2) * B.Detail) * Breath * 0.62;
	const float Halo = exp(-R * 9.0) * 0.2 + exp(-R * R * 900.0) * 0.6;
	const float3 Night = bhGray(bhLuma(C)) * float3(0.012, 0.018, 0.034);
	return Out + Night + bhMixed(float3(1.0, 0.55, 0.2), B.InkA, float3(1.0000, 0.6308, 0.2789)) * Halo * Breath * (0.8 + 0.4 * bhMist(P * 0.02));
}

// 102 Black light: paints that shine by themselves, in a room with no other lamp.
float3 bhBlackLight(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 Hand = (float2(bhMist(P * 0.05), bhMist(P * 0.05 + 9.0)) - 0.5) * 5.0 * B.Size / B.Win;
	const float3 C = bhPicAt(B, Uv + Hand, 3.0 * B.Size);
	const float T = bhTone(B, Uv + Hand, 2.4 * B.Size);
	const float3 G = sqrt(max(C, bhGray(0.0)));
	const float Top = max(G.r, max(G.g, G.b));
	const float Low = min(G.r, min(G.g, G.b));
	const float Sat = (Top - Low) / max(Top, 0.03);
	// Five pots: pink, orange, yellow, green, blue. Each place takes the one that is nearest.
	const float3 H = (G - Low) / max(Top - Low, 0.02);
	float3 Pot = float3(0.1, 0.32, 1.0);
	Pot = lerp(Pot, float3(0.12, 1.0, 0.2), smoothstep(0.35, 0.6, H.g - H.b * 0.75) * smoothstep(0.85, 0.6, H.r));
	Pot = lerp(Pot, float3(0.86, 1.0, 0.04), smoothstep(0.62, 0.86, min(H.r, H.g)));
	Pot = lerp(Pot, float3(1.0, 0.3, 0.02), smoothstep(0.62, 0.9, H.r) * smoothstep(0.75, 0.5, H.g) * smoothstep(0.35, 0.12, H.b));
	Pot = lerp(Pot, float3(1.0, 0.03, 0.42), smoothstep(0.6, 0.85, H.r) * smoothstep(0.18, 0.45, H.b));
	Pot = lerp(float3(0.42, 0.5, 1.0), Pot, smoothstep(0.08, 0.26, Sat));
	// Brushed on: streaks along the shapes, thin at their ends.
	const float2 S = bhSlope(B, Uv, 5.0 * B.Size);
	const float2 Al = normalize(float2(-S.y, S.x) + float2(0.004, 0.0016));
	const float Hair = bhNoise(float2(dot(P, Al) * 0.035, dot(P, float2(-Al.y, Al.x)) * 0.55)) * 0.6 + bhNoise(float2(dot(P, Al) * 0.09, dot(P, float2(-Al.y, Al.x)) * 1.2)) * 0.4;
	const float Coat = smoothstep(0.16, 0.92, T) * lerp(1.0, 0.45 + 1.1 * Hair, 0.8);
	const float Line = smoothstep(0.045, 0.13, bhEdge(B, Uv + Hand, 1.5 * B.Size)) * smoothstep(0.05, 0.4, T);
	// Spattered here and there.
	const float2 Sp = floor(P / 23.0);
	const float2 Sh = bhHash2(Sp + 6.0);
	const float Rad = 0.5 + 2.4 * bhSq(bhHash(Sp + 2.0));
	const float Spat = step(0.25 + 0.9 * bhNoise(P * 0.006 + 3.0), bhHash(Sp + 12.0)) * (1.0 - smoothstep(Rad, Rad + 0.7, length((frac(P / 23.0) - 0.15 - 0.7 * Sh) * 23.0))) * B.Detail;
	const float3 Glow = bhPure(bhPicAt(B, Uv, 22.0 * B.Size), 1.6) * bhSq(bhTone(B, Uv, 18.0 * B.Size));
	const float3 Room = float3(0.022, 0.004, 0.07) * (0.6 + 0.5 * bhMist(P * 0.02)) + bhLuma(C) * float3(0.05, 0.012, 0.16);
	return Room + Pot * bhSq(Coat) * 0.95 + Pot * Line * 0.4 + Glow * 0.07 + lerp(Pot, float3(0.86, 1.0, 0.04), 0.5) * Spat * 0.75;
}

// 103 Hologram: it stands in the air, made of nothing but lines of light.
float3 bhHolo(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 Lean = lerp(float2(sin(B.Time * 0.13), 0.3 * cos(B.Time * 0.11)), (B.Mouse / B.Win - 0.5) * 2.0, B.Hand);
	// What is near stands out further: it moves more as you look round it.
	const float Near = BH_NEAR(Uv);
	const float2 V = Uv - Lean * (Near - 0.35) * 16.0 * B.Detail / B.Win;
	const float Row = 3.1 * B.Size;
	const float2 E = float2(1.6 + 1.4 * Near, 0.0) / B.Win;
	const float Tg = bhTone(B, V, 1.2);
	const float Tr = bhTone(B, V + E, 1.6);
	const float Tb = bhTone(B, V - E, 1.6);
	const float Edge = smoothstep(0.03, 0.14, bhEdge(B, V, 1.2)) + 0.5 * smoothstep(0.05, 0.24, bhEdge(B, V, 3.6));
	const float3 Ink = B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05);
	const float Line = 0.42 + 0.58 * smoothstep(0.5, 0.18, abs(frac(P.y / Row) - 0.5));
	// Two slow bands go up through it, and it is thinner where little light is.
	const float Band = 0.86 + 0.24 * exp(-bhSq(frac(Uv.y * 0.8 + B.Time * 0.02) - 0.5) * 60.0) - 0.16 * exp(-bhSq(frac(Uv.y * 1.3 + B.Time * 0.013 + 0.4) - 0.5) * 90.0);
	const float Speck = 0.86 + 0.28 * bhNoise(P * 0.85);
	const float3 Body = Ink * bhSq(Tg) * 0.62 + float3(0.5 * bhSq(Tr), 0.0, 0.0) * 0.16 + float3(0.0, 0.0, bhSq(Tb)) * 0.2 + bhPicAt(B, V, 3.0) * 0.16;
	const float3 Rim = lerp(Ink, bhGray(1.0), 0.35) * Edge * 0.42;
	// The light it is made of rises from below.
	const float2 To = (Uv - float2(0.5, 1.22)) * float2(B.Win.x / B.Win.y, 1.0);
	const float A = atan2(To.x, -To.y);
	const float Shaft = bhSq(bhNoise(float2(A * 38.0, B.Time * 0.04))) * smoothstep(1.35, 0.25, length(To));
	const float3 Air = float3(0.0015, 0.004, 0.008) + Ink * (0.012 + 0.07 * Shaft);
	return Air + (Body + Rim) * Line * Band * Speck * (0.7 + 0.5 * Near);
}

// 104 Lit porcelain: carved so thin that the lamp behind it draws the picture.
float3 bhPorcelain(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = bhTone(B, Uv, 1.5 * B.Size) * 0.7 + bhTone(B, Uv, 5.0 * B.Size) * 0.3;
	const float Thick = lerp(0.12, 1.0, 1.0 - T) + 0.05 * (bhMist(P * 0.05 / B.Size) - 0.5) + 0.035 * (bhNoise(P * 0.42 / B.Size) - 0.5);
	const float2 Q = (Uv - lerp(float2(0.5, 0.52), B.Mouse / B.Win, B.Hand * 0.6)) * float2(B.Win.x / B.Win.y, 1.0);
	const float Lamp = 0.4 + 1.05 * exp(-dot(Q, Q) * 1.5);
	// Light goes in white and comes out the warmer the more clay it went through.
	const float3 Through = exp(-Thick * float3(1.7, 2.75, 4.7)) * Lamp * bhThrough(B.InkA) * 1.5;
	const float3 N0 = bhRaised(B, Uv, 1.6 * B.Size, -1.7);
	const float3 N = normalize(float3(N0.xy + bhPush(P * 0.3 / B.Size) * 0.05, N0.z));
	const float3 L = normalize(float3(-0.55, -0.7, 0.6));
	const float3 Skin = float3(0.78, 0.8, 0.84) * (0.016 + 0.1 * bhSq(saturate(dot(N, L)))) + float3(0.8, 0.9, 1.0) * bhGloss(N, L, 40.0) * 0.12;
	return Through * lerp(1.25, 0.8, B.Detail) + Skin * lerp(0.3, 1.9, B.Detail);
}

// 105 Bulbs: a wall of small lamps, their wires red, orange or white.
float3 bhBulbs(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 19.0 * B.Size;
	const float Row = floor(P.y / (Step * 0.88));
	const float Sh = 0.5 * (Row - 2.0 * floor(Row * 0.5));
	const float2 I = float2(floor(P.x / Step + Sh), Row);
	const float2 Mid = float2((I.x + 0.5 - Sh) * Step, (Row + 0.5) * Step * 0.88);
	const float2 D = (P - Mid) / Step;
	const float R = length(D);
	const float3 C = bhPicAt(B, Mid / B.Win, Step * 0.4);
	const float T = bhTone(B, Mid / B.Win, Step * 0.4);
	const float H = bhHash(I + 5.0);
	const float V = T * (0.93 + 0.1 * H);
	// The wire: a small arch between two posts, turned as the bulb was screwed in.
	const float2 W = bhTurn(D, H * BH_TAU);
	const float Arch = abs(length(float2(W.x, W.y + 0.05) * float2(1.0, 1.15)) - 0.12);
	const float Coil = Arch + step(0.0, W.y - 0.02) * 0.3 + 0.012 * sin(W.x * 190.0);
	const float Wire = exp(-bhSq(Coil / 0.026));
	const float3 Hot = bhFire(0.18 + 1.05 * V) + bhGray(0.0);
	const float3 Own = lerp(bhGray(1.0), bhPure(bhSaturate(C, 1.3), 1.1), B.Detail);
	const float3 Lit = bhMixed(lerp(Hot, float3(1.0, 0.78, 0.5) * V * 1.5, 0.35), B.InkA, float3(1.0000, 0.4564, 0.1022)) * Own * bhSq(V);
	const float Aa = B.Px / Step;
	const float Glass = 1.0 - smoothstep(0.37 - Aa, 0.37 + Aa, R);
	const float3 N = float3(D / 0.37, sqrt(saturate(1.0 - R * R / 0.137)));
	const float3 L = normalize(float3(-0.5, -0.65, 0.65));
	const float Spec = pow(saturate(dot(N, normalize(L + float3(0.0, 0.0, 1.0)))), 70.0);
	const float Rim = smoothstep(0.6, 1.0, R / 0.37);
	const float3 Bulb = Lit * (0.32 + 0.9 * exp(-R * 7.0)) + (Lit * 1.6 + 0.02) * Wire + Lit * Rim * 0.35 + bhGray(0.01 + 0.025 * Rim) + Spec * 0.35;
	// Black sheet iron behind them takes the light of all of them.
	const float3 Round = bhPicAt(B, Uv, Step * 0.95) * Own;
	const float Socket = bhLine(R - 0.42, 0.025, 0.02);
	const float3 Board = float3(0.012, 0.011, 0.01) * (0.7 + 0.6 * bhNoise(P * 0.5)) + Round * (0.05 + 0.16 * exp(-max(R - 0.37, 0.0) * 9.0)) + Socket * (0.02 + 0.35 * Round);
	return lerp(Board, Bulb, Glass);
}

// 106 Schlieren: a way to photograph air. Where it is denser it bends light, and that is seen as colour.
float3 bhSchlieren(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 S = bhSlope(B, Uv, 1.8 * B.Size) * 1.8 + bhSlope(B, Uv, 5.0 * B.Size) * 7.0 + bhSlope(B, Uv, 15.0 * B.Size) * 9.0;
	// Warm air rises from it in folds.
	const float2 Q = float2(P.x * 0.011, P.y * 0.0062 + B.Time * 0.07);
	const float2 W = float2(bhFbm(Q + 3.0), bhFbm(Q + 15.0 - B.Time * 0.01)) * 2.4;
	const float E = 0.05;
	const float F0 = bhFbm(Q + W);
	const float2 Air = float2(bhFbm(Q + W + float2(E, 0.0)) - F0, bhFbm(Q + W + float2(0.0, E)) - F0) / E;
	const float2 V = S * 2.4 * B.Size + Air * 0.16 * B.Detail;
	const float Len = length(V);
	const float A = atan2(V.y, V.x) + B.Angle;
	const float3 Wheel = 0.56 + 0.44 * cos(A - float3(0.0, 2.0944, 4.1888));
	const float K = 1.0 - exp(-Len * 1.5);
	const float Knife = 0.5 + 0.5 * dot(V, float2(cos(B.Angle), sin(B.Angle))) / (0.35 + Len);
	const float3 Field = B.InkA * (0.55 + 0.7 * Knife);
	const float2 C = (Uv - 0.5) * float2(B.Win.x / B.Win.y, 1.0);
	// (Seen in a round mirror.)
	const float Mirror = smoothstep(1.12, 0.5, length(C));
	return (lerp(Field * (0.45 + 0.9 * bhTone(B, Uv, 2.0)), Wheel * Wheel * (0.25 + 0.95 * K), K) + bhPicAt(B, Uv, 1.5) * 0.12) * (0.35 + 0.65 * Mirror);
}

// 107 Dreamt: every light flows over its edge, with a red breath round it as on old film.
float3 bhDreamt(FSdBehind B, float2 Uv)
{
	const float3 C = bhPicAt(B, Uv, 1.0);
	const float3 Near = bhSoft(B, Uv, 9.0 * B.Size);
	const float3 Wide = bhSoft(B, Uv, 44.0 * B.Size);
	const float Ln = bhLevel(sqrt(max(bhLuma(Near), 0.0)));
	const float Lw = bhLevel(sqrt(max(bhLuma(Wide), 0.0)));
	const float Lc = bhLevel(sqrt(max(bhLuma(C), 0.0)));
	const float3 Ink = B.InkA / max(max(B.InkA.r, max(B.InkA.g, B.InkA.b)), 0.05);
	// The red breath: where it is dark right beside a light.
	const float Red = saturate(Ln - Lc + 0.05) * smoothstep(0.35, 0.9, Ln);
	const float3 Milk = Near * 0.55 + Wide * 0.75;
	const float3 A = saturate(C * 0.86);
	const float3 Bb = saturate(Milk * lerp(0.25, 0.95, B.Detail));
	const float3 Screen = 1.0 - (1.0 - A) * (1.0 - Bb);
	return bhSaturate(Screen, 1.12) + Ink * Red * 0.75 * B.Detail + float3(0.02, 0.014, 0.026) * Lw;
}


// 108 Soap film: its colours are how thin it is, and they run down it.
float3 bhSoap(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = B.Time * 0.045;
	const float2 Q = P * 0.0021;
	const float2 W1 = float2(bhFbm(Q + float2(T, 0.0)), bhFbm(Q + float2(7.0, -T * 0.8)));
	const float2 W2 = float2(bhFbm(Q * 1.4 + W1 * 2.6 + float2(0.0, T * 0.7)), bhFbm(Q * 1.4 + W1 * 2.6 + float2(11.0, 3.0)));
	const float Swirl = bhFbm(Q * float2(1.5, 0.9) + W2 * 2.9);
	// How thick, in thousandths of a millimetre: thin at the top, heavy at the foot.
	const float D = max(0.06 + 0.72 * Uv.y + 1.15 * (Swirl - 0.42) + 0.12 * (W2.x - 0.5), 0.0);
	const float3 Wave = 0.5 - 0.5 * cos(BH_TAU * 2.66 * D / float3(0.65, 0.532, 0.45));
	const float3 Band = lerp(Wave, bhGray(0.5), smoothstep(0.5, 1.7, D) * 0.6);
	const float2 Slope = (W2 - 0.5) * 9.0 * B.Size;
	const float3 C = bhPicAt(B, Uv + Slope / B.Win, 1.6);
	// It is a mirror too: the room behind you, soft and the other way round.
	const float3 Room = bhPicAt(B, float2(1.0 - Uv.x, Uv.y) + Slope * 3.0 / B.Win, 46.0) * 0.75 + 0.16 * bhSq(1.0 - Uv.y) + 0.035;
	const float3 Tint = lerp(bhGray(1.0), bhThrough(B.InkA), 0.55);
	const float3 L = bhLamp(B, Uv * B.Win);
	const float3 N = normalize(float3((W2 - 0.5) * 1.5 + (Uv - 0.5) * 0.35, 1.0));
	const float K = lerp(0.2, 1.3, B.Detail);
	return C * (1.0 - 0.5 * saturate(K) * Band) + Band * Room * Tint * K * 1.02 + bhGloss(N, L, 260.0) * 0.3 * (0.4 + Band);
}

// 109 Smoke of incense: thin sheets that rise, fold and part where you point.
float3 bhSmoke(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = B.Time;
	const float2 To = (Uv * B.Win - B.Mouse) / (150.0 * B.Size);
	const float Push = B.Hand * exp(-dot(To, To));
	const float2 Q = (P + To * Push * 90.0) * float2(0.0042, 0.0014) + float2(0.0, T * 0.03);
	const float2 W1 = float2(bhFbm(Q * 1.3 + float2(3.0, T * 0.012)), bhFbm(Q * 1.3 + float2(19.0, -T * 0.009))) - 0.5;
	const float2 W2 = float2(bhFbm(Q * 2.1 + W1 * 3.4 + 5.0), bhFbm(Q * 2.1 + W1 * 3.4 + 31.0)) - 0.5;
	const float N1 = bhNoise(Q * 3.0 + W2 * 4.6 + W1 * 2.0);
	const float N2 = bhNoise(Q * 5.6 + W2 * 6.4 + 13.0);
	// A sheet seen edge on is a bright thread, seen flat it is a veil.
	const float R1 = 1.0 - abs(2.0 * N1 - 1.0);
	const float R2 = 1.0 - abs(2.0 * N2 - 1.0);
	const float There = smoothstep(0.62, 0.36, bhFbm(Q * 0.9 + 40.0) + 0.22 * (0.5 - Uv.y)) * (1.0 - 0.8 * Push);
	const float Thread = (pow(saturate(R1), 5.0) * 0.4 + pow(saturate(R2), 6.0) * 0.17);
	const float Veil = bhSq(R1) * 0.3 + R2 * 0.13 + 0.05;
	const float D = saturate((Thread + Veil) * There * lerp(0.45, 1.75, B.Detail));
	const float3 L = bhLamp(B, Uv * B.Win);
	const float Side = 0.72 + 0.6 * dot(W2, -L.xy) * 2.0;
	const float3 C = bhPicAt(B, Uv + W2 * D * 10.0 / B.Win, 1.0 + 5.0 * D);
	const float3 Air = bhPicAt(B, Uv, 90.0);
	return C * (1.0 - 0.62 * D) + B.InkA * D * Side * (0.24 + 0.85 * sqrt(max(bhLuma(Air), 0.0)));
}

// 110 Bull's-eye panes: glass spun by hand, a knot in the middle of each, held in lead.
float3 bhCrown(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 88.0 * B.Size;
	const float2 St = float2(Step, Step * 0.8660254);
	const float2 A0 = (floor(P / float2(St.x, St.y * 2.0)) + 0.5) * float2(St.x, St.y * 2.0);
	const float2 A1 = (floor((P - float2(St.x * 0.5, St.y)) / float2(St.x, St.y * 2.0)) + 0.5) * float2(St.x, St.y * 2.0) + float2(St.x * 0.5, St.y);
	const float2 Mid = length(P - A0) < length(P - A1) ? A0 : A1;
	const float2 D = P - Mid;
	const float R = length(D) / (Step * 0.5);
	const float2 Dir = D / max(length(D), 0.01);
	const float2 H = bhHash2(floor(Mid / St * 2.0 + 0.5));
	const float3 Glass = lerp(bhGray(1.0), bhThrough(B.InkA), 0.4 + 0.4 * H.x);
	const float3 L = bhLamp(B, P);
	const float In = 1.0 - smoothstep(0.915, 0.915 + 2.2 * B.Px / Step, R);
	// Rings from the spinning, closer and higher towards the knot where the rod was broken off.
	const float2 Off = (H - 0.5) * 0.08;
	const float Re = length(D / (Step * 0.5) - Off);
	const float Ring = cos(Re * (24.0 + 6.0 * H.y) + H.x * 6.0) * 0.2 * smoothstep(0.98, 0.25, Re);
	const float Knot = exp(-Re * Re * 26.0);
	const float Bend = (Ring + 1.9 * Re * Knot * 5.0 - 0.3 * Re) * lerp(0.5, 1.6, B.Detail);
	const float2 Wob = (float2(bhMist(P * 0.05), bhMist(P * 0.05 + 9.0)) - 0.5) * 6.0;
	const float3 C = bhPicAt(B, Uv + (-Dir * Bend * 27.0 * B.Size + Wob) / B.Win, 1.4 + 2.0 * Knot);
	const float3 N = normalize(float3(Dir * (Ring * 1.6 + 2.6 * Re * Knot) + Wob * 0.02, 1.0));
	const float3 Pane = C * Glass * (0.94 - 0.28 * smoothstep(0.55, 0.92, R)) * (1.0 - 0.35 * Knot * smoothstep(0.08, 0.2, Re)) + bhGloss(N, L, 120.0) * 0.4 + 0.03 * bhGloss(N, L, 12.0);
	// Between them small pieces of a deeper glass.
	const float3 Small = bhPicAt(B, Uv, 7.0) * bhThrough(B.InkA) * bhThrough(B.InkA) * 0.42;
	const float Lead = bhLine(R - 0.965, 0.036, 1.4 * B.Px / Step);
	const float Up = dot(Dir, L.xy) * clamp((R - 0.965) / 0.036, -1.0, 1.0);
	const float3 Came = float3(0.052, 0.056, 0.062) * (0.7 + 0.5 * bhNoise(P * 0.6)) + 0.13 * bhSq(saturate(Up)) + 0.02;
	return lerp(lerp(Small, Pane, In), Came, Lead);
}

// 111 Cut crystal: every facet shows the picture from another side, its colours parted.
float3 bhCrystal(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 62.0 * B.Size;
	const float2 Q = bhTurn(P, 0.7853982) / Step;
	const float2 I = floor(Q);
	const float2 F = frac(Q) - 0.5;
	const float R = max(abs(F.x), abs(F.y));
	const float Dg = (abs(F.x) + abs(F.y)) * 0.7071;
	// A flat table in the middle, eight sides round it, and small ones at the corners.
	const float A = atan2(F.y, F.x);
	const float Sector = floor(A / 0.7853982 + 0.5);
	const float Turn = Sector * 0.7853982;
	const float Table = step(max(R, Dg), 0.17);
	const float Outer = step(0.34, max(R * 0.98, Dg * 0.92));
	const float Ta = Outer > 0.5 ? (floor(A / 0.7853982) + 0.5) * 0.7853982 : Turn;
	const float2 Dir = bhTurn(float2(cos(Ta), sin(Ta)), -0.7853982);
	const float Tilt = Table > 0.5 ? 0.0 : (Outer > 0.5 ? 1.0 : 0.55);
	const float2 H = bhHash2(I);
	const float2 N2 = Dir * Tilt + (H - 0.5) * 0.16;
	const float2 Off = -N2 * lerp(14.0, 58.0, B.Detail) * B.Size / B.Win;
	const float Part = 0.16;
	const float3 C = float3(bhPicAt(B, Uv + Off * (1.0 - Part), 1.4).r, bhPicAt(B, Uv + Off, 1.4).g, bhPicAt(B, Uv + Off * (1.0 + Part), 1.4).b);
	const float3 L = bhLamp(B, P);
	const float3 N = normalize(float3(N2 * 0.85, 1.0));
	const float Lit = saturate(dot(N, L));
	const float Flash = bhGloss(N, L, 34.0);
	// Lines where two facets meet are polished edges, bright on the side of the lamp.
	const float E1 = abs(max(R, Dg) - 0.17);
	const float E2 = abs(max(R * 0.98, Dg * 0.92) - 0.34);
	const float E3 = 0.5 - R;
	const float As = abs(frac(A / 0.7853982 + (Outer > 0.5 ? 0.0 : 0.5)) - 0.5);
	const float E4 = Table > 0.5 ? 9.0 : (0.5 - As) * 0.7853982 * length(F);
	const float E = min(min(E1, E2), min(E3, E4)) * Step;
	const float Edge = exp(-E * E / (0.5 * B.Size + 0.4 * B.Px));
	const float Cut = exp(-E3 * Step / (1.6 * B.Size));
	const float Ph = dot(N2, float2(0.7, 0.4)) * 1.4 + H.x + dot(L.xy, Dir) * 0.35;
	const float3 Fire = 0.5 + 0.5 * cos(BH_TAU * (Ph + float3(0.0, 0.33, 0.67)));
	const float3 Tint = lerp(bhGray(1.0), bhThrough(B.InkA), 0.6);
	const float Lum = sqrt(max(bhLuma(C), 0.0));
	return C * Tint * (0.5 + 0.75 * Lit) * (1.0 - 0.45 * Cut) + Tint * Edge * (0.05 + 0.32 * Lum) + lerp(bhGray(1.0), Fire, 0.65) * Flash * (0.08 + 0.55 * Lum) * lerp(0.6, 1.3, B.Detail);
}

// 112 Hammered glass, as in an old front door.
float3 bhHammered(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 19.0 * B.Size;
	const float2 Q = P / Step + (float2(bhMist(P * 0.03), bhMist(P * 0.03 + 7.0)) - 0.5) * 0.9;
	const float4 V = bhCells(Q, 0.9);
	const float2 D = Q - V.xy;
	const float R = length(D);
	// Each blow left a shallow dish with a soft ridge to the next.
	const float2 N0 = D * (0.7 + 0.6 * V.w) * smoothstep(0.0, 0.16, V.z) + bhPush(P * 0.19 / B.Size) * 0.16;
	const float3 N = normalize(float3(N0 * 1.5, 1.0));
	const float2 Off = N0 * lerp(16.0, 74.0, B.Detail) * B.Size / B.Win;
	const float3 C = bhPicAt(B, Uv + Off, 1.6 + 1.2 * B.Size);
	const float3 L = bhLamp(B, P);
	const float Ridge = 1.0 - smoothstep(0.0, 0.14, V.z);
	const float3 Glass = lerp(bhGray(1.0), bhThrough(B.InkA), 0.5);
	const float Lum = sqrt(max(bhLuma(bhPicAt(B, Uv, 30.0)), 0.0));
	const float Seed = smoothstep(0.93, 0.97, bhNoise(P * 0.16 / B.Size + 50.0));
	return C * Glass * (0.9 + 0.32 * dot(N.xy, L.xy) - 0.16 * Ridge) + (bhGloss(N, L, 70.0) * 0.75 + Ridge * 0.05 + 0.16 * Seed * saturate(1.0 - R)) * (0.12 + 0.8 * Lum);
}

// 113 Glass bricks: a wall of them, the picture upside down in each.
float3 bhBlocks(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Step = 112.0 * B.Size;
	const float2 I = floor(P / Step);
	const float2 F = (P / Step - I - 0.5) * 2.0;
	const float2 H = bhHash2(I + 4.0);
	const float Box = bhBox(F, float2(0.94, 0.94), 0.11);
	const float Inner = bhBox(F, float2(0.74, 0.74), 0.16);
	const float2 Mid = (I + 0.5) * Step / B.Win;
	// Pressed in waves on its inner side, each brick set in a way of its own.
	const float2 Fw = H.x > 0.5 ? F : F.yx;
	const float Wv = sin(Fw.x * 9.0 + 2.2 * sin(Fw.y * 2.4 + H.y * 6.0) + H.y * 9.0);
	const float Wd = cos(Fw.x * 9.0 + 2.2 * sin(Fw.y * 2.4 + H.y * 6.0) + H.y * 9.0);
	const float2 Wn = H.x > 0.5 ? float2(Wd, 0.35 * Wd * cos(Fw.y * 2.4 + H.y * 6.0)) : float2(0.35 * Wd * cos(Fw.y * 2.4 + H.y * 6.0), Wd);
	const float Rim = smoothstep(-0.1, 0.02, Inner);
	const float2 Lens = -F * (0.62 + 0.5 * dot(F, F) * 0.3) * lerp(0.35, 1.5, B.Detail);
	const float2 At = Mid + (Lens + Wn * 0.13 * (1.0 - Rim)) * Step * 0.62 / B.Win;
	const float3 C = bhPicAt(B, At, 2.2 * B.Size);
	const float3 Side = bhPicAt(B, Mid + F * float2(1.25, 1.25) * Step * 0.5 / B.Win, 9.0 * B.Size);
	const float3 Glass = bhThrough(B.InkA);
	const float3 L = bhLamp(B, P);
	const float2 Gr = abs(F.x) > abs(F.y) ? float2(F.x > 0.0 ? 1.0 : -1.0, 0.0) : float2(0.0, F.y > 0.0 ? 1.0 : -1.0);
	const float Bev = dot(Gr, L.xy);
	// Its thick sides glow green, with the light going round in them.
	const float3 Edge = Side * lerp(Glass, Glass * Glass, 0.7) * (0.55 + 0.5 * Bev + 0.35 * bhNoise(float2(Box * 40.0, atan2(F.y, F.x) * 3.0)));
	const float3 N = normalize(float3(Wn * 0.22 * (1.0 - Rim) + Gr * Rim * 0.8 * smoothstep(-0.04, 0.0, Inner), 1.0));
	float3 Out = lerp(C * lerp(bhGray(1.0), Glass, 0.45) * (0.92 + 0.1 * Wv), Edge, Rim);
	const float Lum = 0.12 + 0.8 * sqrt(max(bhLuma(Side), 0.0));
	Out += bhGloss(N, L, 60.0) * 0.4 * Lum + bhLine(Inner, 0.012, 0.02) * 0.16 * Lum + bhLine(Box + 0.03, 0.012, 0.02) * (0.1 + 0.25 * saturate(Bev)) * Lum;
	const float3 Mortar = B.InkB * (0.78 + 0.3 * bhMist(P * 0.45)) * (0.75 + 0.25 * bhNoise(P * 1.2)) * (0.55 + 0.5 * smoothstep(0.0, 0.05, Box));
	return lerp(Out, Mortar, smoothstep(-0.012, 0.012, Box));
}

float bhMod(float X, float N) { return X - N * floor(X / N); }
// How far out the ring K crosses the ray I.
float bhShardAt(float I, float K) { return 0.028 * exp2(0.95 * (K + 0.8 * bhHash(float2(I + 11.0, K + 70.0)))); }
float bhOffLine(float2 P, float2 A, float2 C)
{
	const float2 D = C - A;
	return abs((P.x - A.x) * D.y - (P.y - A.y) * D.x) / max(length(D), 1e-5);
}
// 114 A broken mirror: shards that all look somewhere else.
float3 bhShards(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float2 Hit = B.Win * float2(0.63, 0.4);
	const float Unit = B.Win.y * 0.5 * B.Size;
	const float2 D = (P - Hit) / Unit + (float2(bhNoise(P * 0.035), bhNoise(P * 0.035 + 9.0)) - 0.5) * 0.007;
	const float R = length(D);
	// Glass breaks straight: rays from where it was struck, and from ray to ray the pieces between them broke off, longer the further out.
	const float Rays = 15.0;
	const float A = frac(atan2(D.y, D.x) / BH_TAU + 1.0) * Rays;
	float I = floor(A);
	I -= A < I + 0.75 * bhHash(float2(bhMod(I, Rays), 3.0)) ? 1.0 : 0.0;
	const float I0 = bhMod(I, Rays);
	const float I1 = bhMod(I + 1.0, Rays);
	const float A0 = (I + 0.75 * bhHash(float2(I0, 3.0))) / Rays * BH_TAU;
	const float A1 = (I + 1.0 + 0.75 * bhHash(float2(I1, 3.0))) / Rays * BH_TAU;
	const float2 D0 = float2(cos(A0), sin(A0));
	const float2 D1 = float2(cos(A1), sin(A1));
	const float Cr = max(D0.x * D1.y - D0.y * D1.x, 0.02);
	const float U = (D.x * D1.y - D.y * D1.x) / Cr;
	const float V = (D0.x * D.y - D0.y * D.x) / Cr;
	float K = floor(log2(max(U + V, 0.0004) / 0.028) / 0.95);
	K -= U / bhShardAt(I0, K) + V / bhShardAt(I1, K) < 1.0 ? 1.0 : 0.0;
	float Edge = min(U, V) * Cr;
	// Now and then one didn't break off, and is a long knife.
	const float Even = step(bhMod(K, 2.0), 0.5);
	const float Whole0 = Even * step(bhHash(float2(I0 + 40.0, K)), 0.42);
	const float Whole1 = (1.0 - Even) * step(bhHash(float2(I0 + 40.0, K + 1.0)), 0.42);
	const float2 In0 = D0 * bhShardAt(I0, K);
	const float2 In1 = D1 * bhShardAt(I1, K);
	const float2 Out0 = D0 * bhShardAt(I0, K + 1.0);
	const float2 Out1 = D1 * bhShardAt(I1, K + 1.0);
	Edge = min(Edge, Whole0 > 0.5 ? 9.0 : bhOffLine(D, In0, In1));
	Edge = min(Edge, Whole1 > 0.5 ? 9.0 : bhOffLine(D, Out0, Out1));
	float Id = K - Whole0;
	const float Cut = bhHash(float2(I0 + 80.0, K));
	if (Whole0 + Whole1 < 0.5 && Cut > 0.35)
	{
		const float2 Ca = Cut > 0.68 ? In0 : In1;
		const float2 Cb = Cut > 0.68 ? Out1 : Out0;
		Edge = min(Edge, bhOffLine(D, Ca, Cb));
		Id += (D.x - Ca.x) * (Cb.y - Ca.y) - (D.y - Ca.y) * (Cb.x - Ca.x) > 0.0 ? 0.5 : 0.0;
	}
	const float2 H = bhHash2(float2(I0 * 3.0 + 5.0, Id * 7.0 + 31.0));
	const float W = bhHash(float2(I0 * 5.0 + 2.0, Id * 3.0 + 60.0));
	const float Px = Edge * Unit;
	const float2 Tilt = (H - 0.5) * lerp(14.0, 210.0, B.Detail);
	const float2 Lean = (B.Mouse / B.Win - 0.5) * B.Hand * 52.0 * (H - 0.5);
	const float Rot = (W - 0.5) * 0.5 * B.Detail;
	const float2 At = (Hit + bhTurn(P - Hit, Rot) + Tilt + Lean) / B.Win;
	// (Past the edge of the picture a mirror shows what it shows: the picture, turned back.)
	const float2 M = 1.0 - abs(1.0 - 2.0 * frac(At * 0.5));
	const float3 C = bhPicAt(B, M, 1.0);
	const float3 L = bhLamp(B, P);
	const float Lit = 0.7 + 0.42 * dot(normalize(float3((H - 0.5) * 1.8, 1.0)), L);
	const float Gap = 1.0 - smoothstep(0.4 * B.Size, 0.4 * B.Size + 0.9 * B.Px + 0.3, Px);
	const float Bev = smoothstep(3.4 * B.Size, 0.8 * B.Size, Px) * (1.0 - Gap);
	// Where it was struck it is dust, and a few of the small ones beside it fell.
	const float Gone = saturate(step(W, 0.3) * step(K, 1.5) + 1.0 - smoothstep(0.018, 0.026, R + 0.008 * bhNoise(D * 160.0)));
	const float3 Lum = bhPicAt(B, Uv, 24.0);
	const float3 Shard = C * Lit * float3(0.95, 0.99, 0.98) + Bev * (0.05 + 0.6 * Lum) * (0.25 + 1.0 * H.y);
	// The board it hung on, with the dust of the glass on it.
	const float Grit = smoothstep(0.86, 0.95, bhNoise(P * 0.8));
	const float3 Board = B.InkA * (0.55 + 0.6 * bhNoise(float2(P.x * 0.012, P.y * 0.35))) + Grit * 0.16 * (0.2 + Lum);
	return lerp(lerp(Shard, Board * 0.5, Gap), Board, Gone);
}

// 115 Sparkling water: bubbles rise through it, each with the picture upside down in it.
float4 bhBubble(FSdBehind B, float2 P, float Step, float Seed, float Rise)
{
	// xy: from its middle, 1 at its edge; z: how much of one is here; w: its number.
	const float Col = floor(P.x / Step);
	const float Hc = bhHash(float2(Col, Seed));
	const float Y = P.y / Step + B.Time * Rise * (0.7 + 0.6 * Hc) + Hc * 9.0;
	float4 Out = float4(0.0, 0.0, 0.0, 0.0);
	for (int I = -1; I <= 1; ++I)
	{
		const float Row = floor(Y) + float(I);
		const float2 H = bhHash2(float2(Col, Row) + Seed);
		if (H.y > 0.3)
		{
			const float Rad = (0.1 + 0.26 * H.x * H.x) * lerp(0.75, 1.15, 1.0 - P.y / B.Win.y);
			const float Sway = 0.07 * sin(Y * 1.9 + H.x * 20.0) + (H.y - 0.65) * 0.5;
			float2 D = float2(frac(P.x / Step) - 0.5 - Sway, Y - Row - 0.5) / Rad;
			// Big ones are flattened by the water they push.
			D.y *= 1.0 + 0.7 * Rad;
			const float E = length(D);
			if (E < 1.0)
			{
				Out = float4(D, 1.0 - smoothstep(1.0 - 2.0 * B.Px / (Rad * Step), 1.0, E), H.x);
			}
		}
	}
	return Out;
}
float3 bhSparkling(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float T = B.Time * 0.3;
	const float2 N = (float2(bhNoise(P * 0.009 + float2(T * 0.4, T * 0.5)), bhNoise(P * 0.009 + float2(30.0, T * 0.6))) - 0.5) * 16.0 * B.Size;
	const float3 Ink = bhThrough(B.InkA);
	const float3 Deep = lerp(lerp(bhGray(1.0), Ink, 0.45), Ink * 0.6, Uv.y);
	float3 Out = bhPicAt(B, Uv + N / B.Win, 2.2) * Deep + B.InkA * 0.03 * (1.0 - Uv.y);
	const float3 L = normalize(float3(-0.35, -0.75, 0.56));
	for (int I = 0; I < 4; ++I)
	{
		const float Step = (I == 0 ? 17.0 : (I == 1 ? 31.0 : (I == 2 ? 58.0 : 108.0))) * B.Size;
		const float K = float(I);
		const float4 D = bhBubble(B, P + N * 0.5 + K * 37.0, Step, K * 13.0 + 2.0, (I == 0 ? 0.5 : (I == 1 ? 0.4 : (I == 2 ? 0.3 : 0.21))));
		if (D.z > 0.0 && D.w < lerp(0.35, 1.05, B.Detail))
		{
			const float E = length(D.xy);
			const float3 Nn = float3(D.xy, sqrt(saturate(1.0 - E * E)));
			const float3 In = bhPicAt(B, Uv - D.xy * (0.3 + 0.9 * E * E) * Step * 1.7 / B.Win, 1.5 + 2.0 * K) * lerp(bhGray(1.0), Ink, 0.3);
			// Its rim turns all light away and is dark; the lamp stands in it twice.
			const float Rim = smoothstep(0.72, 0.97, E);
			const float Glint = pow(saturate(dot(Nn, normalize(L + float3(0.0, 0.0, 1.0)))), 60.0) + 0.5 * pow(saturate(dot(Nn, normalize(float3(0.4, 0.8, 0.45)))), 18.0);
			const float3 Lum = bhPicAt(B, Uv, 30.0);
			const float Up = smoothstep(0.2, -0.9, D.y) * smoothstep(0.8, 0.93, E) * smoothstep(1.0, 0.95, E);
			Out = lerp(Out, In * (1.02 - 0.72 * Rim) + (Glint * 0.8 + Up * 0.5) * (0.12 + sqrt(max(Lum, bhGray(0.0)))), D.z);
		}
	}
	return Out;
}

// 116 On the lake: the picture, and below it the picture again in moving water.
float3 bhLake(FSdBehind B, float2 Uv)
{
	const float Line = lerp(0.35, 0.86, B.Detail);
	const float3 C = bhPicAt(B, Uv, 0.8);
	const float Y = Uv.y - Line;
	if (Y < 0.0)
	{
		// Mist lies where the water begins.
		return C + B.InkA * 0.16 * exp(Y * 34.0) * (0.4 + 0.9 * bhNoise(float2(Uv.x * 9.0 + B.Time * 0.05, 2.0)));
	}
	// Near the shore the ripples are fine and close; at your feet they are wide.
	const float Far = Y / (1.0 - Line + 0.001);
	const float Z = 1.0 / (0.06 + Far);
	const float2 Q = float2((Uv.x - 0.5) * B.Win.x / B.Win.y * (0.35 + Z) * 3.2, Z * 5.2) / B.Size;
	const float T = B.Time * 0.3;
	float2 N = float2(0.0, 0.0);
	float K = 1.0;
	float2 W = Q;
	for (int I = 0; I < 4; ++I)
	{
		const float A = float(I) * 1.9 + 0.4;
		const float2 Dir = float2(cos(A) * 0.45, sin(A) > 0.0 ? 1.0 : -1.0);
		const float Ph = dot(W, Dir) * (1.7 + 1.1 * float(I)) + T * (1.0 + 0.5 * float(I)) + 3.0 * bhNoise(W * 0.55 + float(I) * 7.0 + T * 0.13);
		N += Dir * cos(Ph) * K;
		K *= 0.62;
	}
	N += (float2(bhNoise(Q * 3.1 + T), bhNoise(Q * 3.1 + 40.0 - T)) - 0.5) * 1.3;
	const float Rough = lerp(0.2, 1.0, Far);
	const float2 At = float2(Uv.x + N.x * 0.0065 * Rough, Line - Y * (Line / (1.0 - Line)) * 0.92 + N.y * 0.028 * Rough - 0.003);
	const float3 M = (bhPicAt(B, At, 1.2 + 2.0 * Far) + bhPicAt(B, At + float2(0.0, N.y * 0.018 * Rough), 2.5 + 4.0 * Far)) * 0.5;
	// Looked at flat it is all mirror; at your feet you look into it.
	const float Fres = lerp(0.96, 0.52, bhSq(Far)) * (0.86 + 0.16 * N.y);
	const float3 Ink = bhThrough(B.InkA);
	const float3 Water = B.InkA * (0.18 + 0.12 * bhNoise(Q * 0.8)) + bhPicAt(B, Uv, 60.0) * Ink * 0.12;
	const float Glit = smoothstep(1.2, 2.1, N.y + 0.55 * N.x) * smoothstep(0.45, 0.9, bhTone(B, float2(Uv.x, Line * 0.6), 60.0));
	const float Shore = exp(-Y * 90.0);
	return lerp(Water, M * lerp(bhGray(1.0), Ink, 0.42), saturate(Fres)) + Glit * 0.35 * lerp(bhGray(1.0), bhPicAt(B, At, 20.0), 0.6) + B.InkA * 0.16 * Shore * (0.4 + 0.9 * bhNoise(float2(Uv.x * 9.0 + B.Time * 0.05, 2.0)));
}

// 117 Behind a waterfall: it falls past you in ropes and veils.
float3 bhFall(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float T = B.Time * 1.15;
	// It falls faster the further down: the ropes are drawn out.
	const float Yy = sqrt(Uv.y + 0.12) * B.Win.y / B.Size;
	const float Wx = P.x + 26.0 * (bhNoise(float2(P.x * 0.012, Yy * 0.0035 - T * 0.12)) - 0.5);
	float H = 0.0;
	float Hx = 0.0;
	float Bend = 0.0;
	float K = 0.55;
	float Fr = 0.021;
	for (int I = 0; I < 4; ++I)
	{
		const float S = Yy * (0.0032 + 0.0016 * float(I)) - T * (0.3 + 0.12 * float(I)) + float(I) * 9.0;
		const float N0 = bhNoise(float2(Wx * Fr, S));
		H += N0 * K;
		const float N1 = (bhNoise(float2(Wx * Fr + 0.3, S)) - bhNoise(float2(Wx * Fr - 0.3, S))) * K;
		Hx += N1;
		Bend += I < 2 ? N1 : 0.0;
		K *= 0.62;
		Fr *= 2.25;
	}
	H /= 1.23;
	const float Thick = smoothstep(0.34, 0.72, H + (B.Detail - 0.5) * 0.36);
	const float2 Off = float2(-Bend * 58.0, 12.0 * (H - 0.5)) * B.Size * (0.35 + 0.65 * Thick) / B.Win;
	const float3 Ink = bhThrough(B.InkA);
	const float3 C = bhPicAt(B, Uv + Off, 1.6 + 5.0 * Thick) * lerp(bhGray(1.0), Ink, 0.25 + 0.4 * Thick);
	const float3 Lum = bhPicAt(B, Uv, 50.0);
	const float3 Light = 0.12 + 0.62 * sqrt(max(bhLuma(Lum), 0.0)) + 0.62 * sqrt(max(Lum, bhGray(0.0)));
	// Where the rope is torn there is air in it, and it is white.
	const float Foam = smoothstep(0.5, 0.82, H + 0.25 * bhNoise(float2(Wx * 0.55, Yy * 0.03 - T * 1.1)) - 0.13 + 0.14 * Uv.y + (B.Detail - 0.5) * 0.2);
	const float Bead = smoothstep(0.86, 0.97, bhNoise(float2(Wx * 0.42, Yy * 0.055 - T * 1.35))) * smoothstep(0.25, 0.6, H);
	const float Shine = pow(saturate(0.5 + Hx * 1.6), 5.0) * Thick;
	const float3 White = lerp(bhGray(1.0), Ink, 0.4) * Light;
	const float Spray = smoothstep(0.62, 1.02, Uv.y + 0.18 * bhFbm(P * 0.006 + float2(T * 0.03, -T * 0.05))) * 0.5;
	return lerp(lerp(C, White * (0.5 + 0.45 * H), Foam * 0.58), White * (0.58 + 0.3 * bhFbm(P * 0.011 + float2(T * 0.05, -T * 0.09))), Spray * 0.86) + (Shine * 0.26 + Bead * 0.3) * White;
}

// 118 Ink in water: its darks let go and drift away in it.
float3 bhInkWater(FSdBehind B, float2 Uv)
{
	const float2 Asp = float2(B.Win.x / B.Win.y, 1.0);
	const float T = B.Time * 0.02;
	float2 V = Uv;
	float Curl = 0.0;
	// Carried back along the way it came: large rolls first, then small ones in them.
	for (int I = 0; I < 5; ++I)
	{
		const float K = float(I);
		const float Fr = (3.0 + 2.6 * K) / B.Size;
		const float2 Q = V * Asp * Fr + float2(T * (0.6 + 0.3 * K) + K * 5.0, K * 3.0 - T);
		const float E = 0.08;
		const float N0 = bhNoise(Q);
		const float2 G = float2(bhNoise(Q + float2(0.0, E)) - N0, N0 - bhNoise(Q + float2(E, 0.0))) / E;
		V += G / Asp * lerp(0.004, 0.026, B.Detail) * (1.0 - 0.13 * K);
		Curl += length(G) * 0.2;
	}
	V.y -= 0.012 * B.Detail;
	const float D1 = 1.0 - bhTone(B, V, 1.5);
	const float D2 = 1.0 - bhTone(B, lerp(Uv, V, 1.8), 5.0);
	const float D3 = 1.0 - bhTone(B, lerp(Uv, V, 2.9), 12.0);
	const float Dens = bhSq(D1) * 1.5 + bhSq(D2) * 0.8 + bhSq(D3) * 0.45;
	// Ink is never one black: thin it shows its own colour.
	const float3 C = bhPicAt(B, V, 7.0);
	const float3 Own = lerp(B.InkA, bhPure(bhSaturate(C, 1.4), 1.0) * 0.35, 0.4);
	const float3 Eat = (1.0 - sqrt(saturate(Own))) * 1.9 + 0.12;
	const float Fold = 0.78 + 0.5 * saturate(Curl * 0.62);
	const float2 L = Uv - float2(0.4, 0.25);
	const float3 Water = B.InkB * (1.03 - 0.3 * dot(L, L)) * lerp(bhGray(1.0), bhPure(C, 0.35), 0.3);
	return Water * exp(-Dens * Fold * Eat);
}

// 119 Wind: everything drawn out along the way the air goes.
float3 bhWind(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float Long = lerp(0.5, 3.4, B.Detail * B.Detail) * B.Size;
	float3 Sum = float3(0.0, 0.0, 0.0);
	float Hair = 0.0;
	float W = 0.0;
	float Wc = 0.0;
	for (int S = 0; S < 2; ++S)
	{
		float2 Q = P;
		const float Sgn = S == 0 ? 1.0 : -1.0;
		for (int I = 0; I < 11; ++I)
		{
			const float2 F = Q * 0.0031 / B.Size;
			const float A = -B.Angle + (bhNoise(F + float2(B.Time * 0.012, 0.0)) - 0.5) * 2.4 + (bhNoise(F * 2.7 + 9.0) - 0.5) * 1.1;
			Q += float2(cos(A), sin(A)) * Long * Sgn;
			const float K = 1.0 - float(I) / 11.0;
			Sum += bhPicAt(B, Q / B.Win, 1.0 + Long * 0.25) * K * K * K;
			Wc += K * K * K;
			// (The same grain read all the way along is a hair.)
			Hair += (bhNoise(Q * 0.5 / B.Size) * 0.6 + bhNoise(Q * 0.27 / B.Size + 9.0) * 0.4) * K;
			W += K;
		}
	}
	const float3 C = Sum / Wc;
	const float H = (Hair / W - 0.5) * 4.2;
	return bhThrough(B.InkA) * (C * (1.0 + 0.62 * H) + bhPure(C, 0.5) * bhSq(saturate(H - 0.12)) * 0.5 * sqrt(max(bhLuma(C), 0.0)));
}

// 120 Miniature: a lens so close that the world must be a model.
float3 bhTilt(FSdBehind B, float2 Uv)
{
	const float At = lerp(0.6, B.Mouse.y / B.Win.y, B.Hand);
	const float2 D = bhTurn((Uv - float2(0.5, At)) * float2(B.Win.x / B.Win.y, 1.0), B.Angle);
	const float Band = lerp(0.2, 0.03, B.Detail);
	const float Off = max(abs(D.y) - Band, 0.0) / (0.5 - Band * 0.5);
	const float R = min(Off, 1.4) * 21.0 * B.Size;
	float3 C = float3(0.0, 0.0, 0.0);
	float W = 0.0;
	// Bright things out of focus are discs: they count for more.
	for (int I = 0; I < 28; ++I)
	{
		const float A = float(I) * 2.3999632;
		const float K = sqrt((float(I) + 0.5) / 28.0);
		const float3 S = bhPicAt(B, Uv + float2(cos(A), sin(A)) * K * R / B.Win, max(R * 0.2, 0.7));
		const float G = 0.25 + 2.6 * bhSq(bhLuma(S));
		C += S * G;
		W += G;
	}
	C /= W;
	// Paint and plastic: fuller colours, harder light.
	const float3 G2 = sqrt(saturate(bhSaturate(C, 1.18)));
	const float3 Hard = lerp(G2, G2 * G2 * (3.0 - 2.0 * G2), 0.3);
	return Hard * Hard * 1.06;
}

// 121 Crystal ball: it lies where you point, with the whole picture upside down in it.
float3 bhBall(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	const float R = 148.0 * B.Size;
	const float2 Mid = lerp(B.Win * float2(0.62, 0.5), B.Mouse, B.Hand);
	const float2 D = (P - Mid) / R;
	const float E = length(D);
	const float3 Ink = bhThrough(B.InkA);
	const float3 Soft = bhSoft(B, Uv, 26.0 * B.Detail + 0.5);
	// Outside: out of focus, the ball's shadow, and in it the light the ball gathers.
	const float2 Sd = (P - Mid - float2(0.12, 0.34) * R) / R;
	const float Shade = 1.0 - smoothstep(0.72, 1.32, length(Sd * float2(1.0, 1.12)));
	const float2 Cd = (P - Mid - float2(0.2, 1.12) * R) / R;
	const float Focus = exp(-dot(Cd * float2(2.6, 6.0), Cd * float2(2.6, 6.0)));
	const float3 Out0 = bhSaturate(Soft, B.Sat) * (1.0 - 0.55 * Shade) + Ink * bhPicAt(B, Mid / B.Win, 90.0) * Focus * 0.8;
	if (E > 1.02)
	{
		return Out0;
	}
	const float Z = sqrt(saturate(1.0 - E * E));
	// What a ball of glass does: the whole room, turned over, pressed together towards its rim.
	const float Bend = E < 0.001 ? 0.0 : (asin(min(E, 0.999)) * 0.62 + 0.55 * pow(E, 7.0)) / E;
	const float2 V = Mid / B.Win - D * Bend * float2(B.Win.y / B.Win.x, 1.0) * 0.62;
	const float2 M = 1.0 - abs(1.0 - 2.0 * frac(V * 0.5));
	const float Split = 0.012 * E * E * E;
	const float3 In = float3(bhPicAt(B, M - D * Split, 1.6).r, bhPicAt(B, M, 1.6).g, bhPicAt(B, M + D * Split, 1.6).b);
	const float3 N = float3(D, Z);
	const float Fres = 0.04 + 0.96 * pow(1.0 - Z, 4.5);
	const float3 Room = bhPicAt(B, Uv + D * 0.35, 22.0);
	const float3 L = normalize(float3(-0.5, -0.62, 0.6));
	const float Spec = pow(saturate(dot(N, normalize(L + float3(0.0, 0.0, 1.0)))), 240.0);
	// A window in it, bent round, and its faint twin on the far side.
	const float2 Wn = float2(D.x * 0.8 + D.y * 0.6, -D.x * 0.6 + D.y * 0.8) - float2(-0.66, 0.02);
	const float Win = (1.0 - smoothstep(0.075, 0.095, abs(Wn.x + 0.35 * Wn.y * Wn.y))) * (1.0 - smoothstep(0.2, 0.23, abs(Wn.y))) * step(0.012, abs(Wn.y)) ;
	const float Rim = smoothstep(0.86, 0.995, E);
	const float3 Ball = In * lerp(bhGray(1.0), Ink, 0.3 + 0.5 * E * E) * (1.04 - 0.5 * Rim) + Room * Fres * 0.6 + Spec * 0.9 + Win * 0.16 + Ink * 0.05 * smoothstep(0.35, 1.0, D.y) * Z;
	return lerp(Ball, Out0, smoothstep(1.0 - 1.3 * B.Px / R, 1.0 + 1.3 * B.Px / R, E));
}

// 122 Frozen lake: black ice, clear for metres, with its cracks and the breath of the ground caught in it.
float3 bhFrozen(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win / B.Size;
	const float2 Lean = lerp(float2(0.5, 0.75), (B.Mouse / B.Win - float2(0.5, 0.0)) * float2(1.4, 1.1) + float2(0.0, 0.25), B.Hand);
	const float3 Ink = bhThrough(B.InkA);
	const float2 Wv = (float2(bhMist(P * 0.012), bhMist(P * 0.012 + 8.0)) - 0.5) * 12.0 * B.Size;
	const float3 C = bhPicAt(B, Uv + Wv / B.Win, 2.2);
	const float3 Lum = bhPicAt(B, Uv, 40.0);
	const float3 Light = (0.1 + 0.5 * sqrt(max(bhLuma(Lum), 0.0)) + 0.5 * sqrt(max(Lum, bhGray(0.0)))) * lerp(bhGray(1.0), Ink, 0.3);
	float3 Out = C * lerp(Ink, bhGray(1.0), 0.34) * 0.68 + B.InkA * 0.02;
	// Bubbles froze as they rose: white coins, one under the other, paler with depth.
	for (int J = 3; J >= 0; --J)
	{
		const float Dp = float(J);
		const float2 Q = (P - Lean * Dp * 6.5) / 54.0;
		const float4 V = bhCells(Q + 40.0, 0.92);
		const float2 H = bhHash2(float2(V.w * 91.0, 7.0));
		const float Here = smoothstep(0.5, 0.64, bhNoise(V.xy * 0.17 + 5.0) + 0.16 * (H.y - 0.5));
		const float Rad = (0.045 + 0.27 * H.x * H.x * H.x) * (1.0 - 0.11 * Dp) * Here;
		const float2 D = Q + 40.0 - V.xy;
		const float Rr = length(D * float2(1.0, 1.12)) * (1.0 + 0.14 * (bhNoise(D * 8.0 + V.w * 50.0) - 0.5));
		const float On = step(0.03, Rad) * smoothstep(0.0, 0.02, V.z);
		const float Coin = (1.0 - smoothstep(Rad - 0.03, Rad + 0.006, Rr)) * On;
		const float Lip = bhLine(Rr - Rad + 0.016, 0.009, 0.016) * On;
		Out = lerp(Out, lerp(bhGray(1.0), Ink, 0.12 + 0.24 * Dp) * Light * (0.86 - 0.16 * Dp), (Coin * (0.2 + 0.45 * bhSq(smoothstep(Rad * 0.1, Rad, Rr))) + Lip * 0.35) * (1.0 - 0.2 * Dp));
	}
	// Cracks are walls that go down into it: a hair on top, and on one side the wall itself, seen aslant, paler the deeper it goes.
	const float Many = lerp(0.3, 1.02, B.Detail);
	const float2 Field = B.Win / B.Size;
	float Wall = 0.0;
	float Top = 0.0;
	for (int K = 0; K < 13; ++K)
	{
		const float Kf = float(K);
		const float2 H = bhHash2(float2(Kf * 3.1 + 2.0, 17.0));
		const float2 G = bhHash2(float2(Kf * 5.7 + 9.0, 41.0));
		const float Big = K < 5 ? 1.0 : 0.5;
		const float Al = (Kf * 0.618 + 0.22 * G.x) * 3.14159;
		const float2 Dir = float2(cos(Al), sin(Al));
		const float2 Off = P - Field * (0.06 + 0.88 * H);
		const float T = dot(Off, Dir);
		const float Side = dot(Off, float2(-Dir.y, Dir.x)) + (bhNoise(float2(T * 0.0042, Kf * 7.0)) - 0.5) * 84.0 * Big + (bhNoise(float2(T * 0.026, Kf * 7.0 + 3.0)) - 0.5) * 11.0
			+ (bhNoise(float2(T * 0.13, Kf * 7.0 + 5.0)) - 0.5) * 2.0;
		const float Reach = (K < 5 ? 620.0 : 210.0) * (0.6 + 0.9 * G.y);
		const float On = (1.0 - smoothstep(Reach * 0.45, Reach, abs(T))) * step(frac(Kf * 0.381 + 0.1), Many);
		const float Down = dot(Lean, float2(-Dir.y, Dir.x)) * (K < 5 ? 88.0 : 40.0) * (0.45 + 0.9 * bhNoise(float2(T * 0.011, Kf * 3.0 + 60.0)));
		const float Deep = Side / (abs(Down) + 0.5) * (Down < 0.0 ? -1.0 : 1.0);
		const float In = smoothstep(-0.02, 0.02, Deep) * bhSq(saturate(1.0 - Deep));
		// (It broke in steps: ribs that curve across the wall.)
		const float Rib = 0.45 + 0.5 * bhNoise(float2(T * 0.045 + Deep * 2.2, Deep * 1.6 + Kf)) + 0.32 * bhNoise(float2(T * 0.21 + Deep * 5.0, Deep * 3.0 + Kf));
		Wall += In * Rib * On * Big;
		Top = max(Top, bhLine(Side, 0.35 + 0.35 * Big, 0.9 * B.Px / B.Size + 0.35) * On * (0.35 + 0.65 * bhNoise(float2(T * 0.03, Kf + 90.0))) * (0.5 + 0.5 * Big));
	}
	// Snow blown over it lies in thin fans.
	const float Fan = bhFbm(P * float2(0.0031, 0.0085) + 60.0) + 0.09 * (bhFbm(P * float2(0.03, 0.07)) - 0.5);
	const float Snow = smoothstep(0.55, 0.8, Fan) * 0.62;
	const float3 L = bhLamp(B, Uv * B.Win);
	const float3 N = normalize(float3(bhPush(P * 0.016) * 0.1 + bhPush(P * 0.2) * 0.02, 1.0));
	Out = lerp(Out, Light * 0.86, saturate(Wall * 0.5)) + Light * Top * 0.5;
	Out = lerp(Out, Light * (0.74 + 0.12 * bhNoise(P * 0.7) + 0.3 * (Fan - 0.6)), Snow);
	const float Scratch = smoothstep(0.88, 0.97, bhNoise(float2(dot(P, float2(0.9, 0.42)) * 0.014, dot(P, float2(-0.42, 0.9)) * 0.9)));
	return Out + bhGloss(N, L, 300.0) * 0.2 * Light + Scratch * 0.04 * Light;
}

// ── Which one ────────────────────────────────────────────────────────────────────────────────────────

#ifdef BH_ONLY
#define BH_IS(N) (BH_ONLY == N)
#else
#define BH_IS(N) (Fx == N)
#endif
#ifndef BH_BRANCH
#define BH_BRANCH
#endif

// (The numbers are the page's: seanime-web/src/lib/behind/behind-effects.ts. Never given to another effect.)
float3 bhMake(FSdBehind B, int Fx, float2 Uv)
{
	BH_BRANCH if (BH_IS(1)) { return bhSilver(B, Uv); }
	BH_BRANCH if (BH_IS(2)) { return bhOne(B, Uv); }
	BH_BRANCH if (BH_IS(3)) { return bhTwo(B, Uv); }
	BH_BRANCH if (BH_IS(4)) { return bhMoon(B, Uv); }
	BH_BRANCH if (BH_IS(5)) { return bhInfra(B, Uv); }
	BH_BRANCH if (BH_IS(6)) { return bhHeat(B, Uv); }
	BH_BRANCH if (BH_IS(7)) { return bhNegative(B, Uv); }
	BH_BRANCH if (BH_IS(8)) { return bhStrip(B, Uv); }
	BH_BRANCH if (BH_IS(9)) { return bhCyan(B, Uv); }
	BH_BRANCH if (BH_IS(10)) { return bhOpposite(B, Uv); }
	BH_BRANCH if (BH_IS(11)) { return bhGolden(B, Uv); }
	BH_BRANCH if (BH_IS(12)) { return bhTintype(B, Uv); }
	BH_BRANCH if (BH_IS(13)) { return bhManga(B, Uv); }
	BH_BRANCH if (BH_IS(14)) { return bhPencil(B, Uv); }
	BH_BRANCH if (BH_IS(15)) { return bhPlan(B, Uv); }
	BH_BRANCH if (BH_IS(16)) { return bhPrint(B, Uv); }
	BH_BRANCH if (BH_IS(17)) { return bhEngrave(B, Uv); }
	BH_BRANCH if (BH_IS(18)) { return bhWood(B, Uv); }
	BH_BRANCH if (BH_IS(19)) { return bhOil(B, Uv); }
	BH_BRANCH if (BH_IS(20)) { return bhWater(B, Uv); }
	BH_BRANCH if (BH_IS(21)) { return bhChalk(B, Uv); }
	BH_BRANCH if (BH_IS(22)) { return bhMap(B, Uv); }
	BH_BRANCH if (BH_IS(23)) { return bhStained(B, Uv); }
	BH_BRANCH if (BH_IS(24)) { return bhStones(B, Uv); }
	BH_BRANCH if (BH_IS(25)) { return bhStitch(B, Uv); }
	BH_BRANCH if (BH_IS(26)) { return bhLetters(B, Uv); }
	BH_BRANCH if (BH_IS(27)) { return bhBits(B, Uv); }
	BH_BRANCH if (BH_IS(28)) { return bhNeon(B, Uv); }
	BH_BRANCH if (BH_IS(29)) { return bhXray(B, Uv); }
	BH_BRANCH if (BH_IS(30)) { return bhTube(B, Uv); }
	BH_BRANCH if (BH_IS(31)) { return bhAurora(B, Uv); }
	BH_BRANCH if (BH_IS(32)) { return bhBokeh(B, Uv); }
	BH_BRANCH if (BH_IS(33)) { return bhShadow(B, Uv); }
	BH_BRANCH if (BH_IS(34)) { return bhDeep(B, Uv); }
	BH_BRANCH if (BH_IS(35)) { return bhRain(B, Uv); }
	BH_BRANCH if (BH_IS(36)) { return bhIce(B, Uv); }
	BH_BRANCH if (BH_IS(37)) { return bhReeds(B, Uv); }
	BH_BRANCH if (BH_IS(38)) { return bhKaleido(B, Uv); }
	BH_BRANCH if (BH_IS(39)) { return bhPrism(B, Uv); }
	BH_BRANCH if (BH_IS(40)) { return bhRings(B, Uv); }
	BH_BRANCH if (BH_IS(41)) { return bhHaze(B, Uv); }
	BH_BRANCH if (BH_IS(42)) { return bhMist(B, Uv); }
	BH_BRANCH if (BH_IS(43)) { return bhCut(B, Uv); }
	BH_BRANCH if (BH_IS(44)) { return bhFoil(B, Uv); }
	BH_BRANCH if (BH_IS(45)) { return bhMarble(B, Uv); }
	BH_BRANCH if (BH_IS(46)) { return bhSand(B, Uv); }
	BH_BRANCH if (BH_IS(47)) { return bhGold(B, Uv); }
	BH_BRANCH if (BH_IS(48)) { return bhStarch(B, Uv); }
	BH_BRANCH if (BH_IS(49)) { return bhInstant(B, Uv); }
	BH_BRANCH if (BH_IS(50)) { return bhSlide(B, Uv); }
	BH_BRANCH if (BH_IS(51)) { return bhBypass(B, Uv); }
	BH_BRANCH if (BH_IS(52)) { return bhCrossed(B, Uv); }
	BH_BRANCH if (BH_IS(53)) { return bhTeal(B, Uv); }
	BH_BRANCH if (BH_IS(54)) { return bhNight(B, Uv); }
	BH_BRANCH if (BH_IS(55)) { return bhEmbers(B, Uv); }
	BH_BRANCH if (BH_IS(56)) { return bhHours(B, Uv); }
	BH_BRANCH if (BH_IS(57)) { return bhSeason(B, Uv); }
	BH_BRANCH if (BH_IS(58)) { return bhPop(B, Uv); }
	BH_BRANCH if (BH_IS(59)) { return bhRiso(B, Uv); }
	BH_BRANCH if (BH_IS(60)) { return bhDistance(B, Uv); }
	BH_BRANCH if (BH_IS(61)) { return bhGems(B, Uv); }
	BH_BRANCH if (BH_IS(62)) { return bhSolar(B, Uv); }
	BH_BRANCH if (BH_IS(63)) { return bhSumi(B, Uv); }
	BH_BRANCH if (BH_IS(64)) { return bhCharcoal(B, Uv); }
	BH_BRANCH if (BH_IS(65)) { return bhStipple(B, Uv); }
	BH_BRANCH if (BH_IS(66)) { return bhCrayon(B, Uv); }
	BH_BRANCH if (BH_IS(67)) { return bhOneLine(B, Uv); }
	BH_BRANCH if (BH_IS(68)) { return bhRidges(B, Uv); }
	BH_BRANCH if (BH_IS(69)) { return bhChart(B, Uv); }
	BH_BRANCH if (BH_IS(70)) { return bhCircuit(B, Uv); }
	BH_BRANCH if (BH_IS(71)) { return bhStencil(B, Uv); }
	BH_BRANCH if (BH_IS(72)) { return bhPoster(B, Uv); }
	BH_BRANCH if (BH_IS(73)) { return bhBiro(B, Uv); }
	BH_BRANCH if (BH_IS(74)) { return bhScratch(B, Uv); }
	BH_BRANCH if (BH_IS(75)) { return bhWires(B, Uv); }
	BH_BRANCH if (BH_IS(76)) { return bhMaze(B, Uv); }
	BH_BRANCH if (BH_IS(77)) { return bhMarker(B, Uv); }
	BH_BRANCH if (BH_IS(78)) { return bhKnit(B, Uv); }
	BH_BRANCH if (BH_IS(79)) { return bhTapestry(B, Uv); }
	BH_BRANCH if (BH_IS(80)) { return bhFolded(B, Uv); }
	BH_BRANCH if (BH_IS(81)) { return bhBricks(B, Uv); }
	BH_BRANCH if (BH_IS(82)) { return bhBeads(B, Uv); }
	BH_BRANCH if (BH_IS(83)) { return bhQuill(B, Uv); }
	BH_BRANCH if (BH_IS(84)) { return bhClay(B, Uv); }
	BH_BRANCH if (BH_IS(85)) { return bhInlay(B, Uv); }
	BH_BRANCH if (BH_IS(86)) { return bhBronze(B, Uv); }
	BH_BRANCH if (BH_IS(87)) { return bhCarve(B, Uv); }
	BH_BRANCH if (BH_IS(88)) { return bhSequins(B, Uv); }
	BH_BRANCH if (BH_IS(89)) { return bhQuilt(B, Uv); }
	BH_BRANCH if (BH_IS(90)) { return bhTiles(B, Uv); }
	BH_BRANCH if (BH_IS(91)) { return bhEnamel(B, Uv); }
	BH_BRANCH if (BH_IS(92)) { return bhPearl(B, Uv); }
	BH_BRANCH if (BH_IS(93)) { return bhLaser(B, Uv); }
	BH_BRANCH if (BH_IS(94)) { return bhFibres(B, Uv); }
	BH_BRANCH if (BH_IS(95)) { return bhLedWall(B, Uv); }
	BH_BRANCH if (BH_IS(96)) { return bhCinema(B, Uv); }
	BH_BRANCH if (BH_IS(97)) { return bhTrails(B, Uv); }
	BH_BRANCH if (BH_IS(98)) { return bhGlints(B, Uv); }
	BH_BRANCH if (BH_IS(99)) { return bhStreaks(B, Uv); }
	BH_BRANCH if (BH_IS(100)) { return bhBeams(B, Uv); }
	BH_BRANCH if (BH_IS(101)) { return bhCandle(B, Uv); }
	BH_BRANCH if (BH_IS(102)) { return bhBlackLight(B, Uv); }
	BH_BRANCH if (BH_IS(103)) { return bhHolo(B, Uv); }
	BH_BRANCH if (BH_IS(104)) { return bhPorcelain(B, Uv); }
	BH_BRANCH if (BH_IS(105)) { return bhBulbs(B, Uv); }
	BH_BRANCH if (BH_IS(106)) { return bhSchlieren(B, Uv); }
	BH_BRANCH if (BH_IS(107)) { return bhDreamt(B, Uv); }
	BH_BRANCH if (BH_IS(108)) { return bhSoap(B, Uv); }
	BH_BRANCH if (BH_IS(109)) { return bhSmoke(B, Uv); }
	BH_BRANCH if (BH_IS(110)) { return bhCrown(B, Uv); }
	BH_BRANCH if (BH_IS(111)) { return bhCrystal(B, Uv); }
	BH_BRANCH if (BH_IS(112)) { return bhHammered(B, Uv); }
	BH_BRANCH if (BH_IS(113)) { return bhBlocks(B, Uv); }
	BH_BRANCH if (BH_IS(114)) { return bhShards(B, Uv); }
	BH_BRANCH if (BH_IS(115)) { return bhSparkling(B, Uv); }
	BH_BRANCH if (BH_IS(116)) { return bhLake(B, Uv); }
	BH_BRANCH if (BH_IS(117)) { return bhFall(B, Uv); }
	BH_BRANCH if (BH_IS(118)) { return bhInkWater(B, Uv); }
	BH_BRANCH if (BH_IS(119)) { return bhWind(B, Uv); }
	BH_BRANCH if (BH_IS(120)) { return bhTilt(B, Uv); }
	BH_BRANCH if (BH_IS(121)) { return bhBall(B, Uv); }
	BH_BRANCH if (BH_IS(122)) { return bhFrozen(B, Uv); }
	return bhPic(B, Uv);
}

// How much of it is at this place: round the pointer, with the tide, along the glass's edge, by how near things are.
float bhWhere(FSdBehind B, float2 Uv)
{
	const float2 P = Uv * B.Win;
	float K = 1.0;
	if (abs(B.Round.x) > 0.001)
	{
		const float D = length(P - B.Mouse) / max(B.Round.y, 1.0);
		// (A ragged edge would read as a hole: this one is only soft.)
		const float In = (1.0 - smoothstep(0.35, 1.0, D)) * B.Hand;
		K *= B.Round.x > 0.0 ? 1.0 - In * B.Round.x : lerp(1.0, In, -B.Round.x);
	}
	if (B.Tide > 0.001)
	{
		const float W = 0.5 + 0.5 * sin(dot(P, float2(0.0021, 0.0011)) - B.Time * 0.16 + (bhNoise(P * 0.003) - 0.5) * 2.4);
		K *= lerp(1.0, smoothstep(0.2, 0.75, W), B.Tide);
	}
	if (abs(B.Rim.x) > 0.001)
	{
		float M = 0.0;
		for (int I = 0; I < 12; ++I)
		{
			const float A = (float(I) + 0.5) * 2.3999632;
			M += BH_MASK(saturate(Uv + float2(cos(A), sin(A)) * sqrt((float(I) + 0.5) / 12.0) * B.Rim.y / B.Win));
		}
		M /= 12.0;
		// Half of the ring is glass right at the edge, none (or all) of it a ring away.
		const float Near = B.Open > 0.5 ? smoothstep(0.0, 0.5, M) : 1.0 - smoothstep(0.5, 1.0, M);
		K *= B.Rim.x > 0.0 ? 1.0 - Near * B.Rim.x : lerp(1.0, Near, -B.Rim.x);
	}
	if (abs(B.Near) > 0.001)
	{
		const float N = smoothstep(0.42, 0.66, BH_NEAR(Uv));
		K *= B.Near > 0.0 ? 1.0 - N * B.Near : lerp(1.0, N, -B.Near);
	}
	return K;
}

// The picture behind the page at Uv, made anew. a: how much of it there is (the rest is the picture as it was, bhPic).
float4 SdBehind(FSdBehind B, int Fx, float2 Uv)
{
	const float K = saturate(B.Mix * bhWhere(B, Uv));
	if (K < 0.002)
	{
		return float4(0.0, 0.0, 0.0, 0.0);
	}
	float3 C = max(bhMake(B, Fx, Uv), float3(0.0, 0.0, 0.0));
	C = B.Dye.w > 0.001 ? lerp(C, bhDyed(C, B.Dye.rgb), B.Dye.w) : C;
	return float4(C * B.Light, K);
}
`.replace(/#pragma once/,"").replace(/\bconst /g,""),n=`
in vec2 uv; out vec4 col;
vec3 enc(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
    FSdBehind B; B.Win = uWin; B.Px = uWin.x / uPixels.x; B.Time = uTime; B.Mix = uMix; B.Size = uSize; B.Detail = uDetail; B.Angle = uAngle; B.Soft = uSoft; B.Light = uLight; B.Sat = uSat;
    B.InkA = uInkA; B.InkB = uInkB; B.Mouse = uMouse; B.Hand = uHand; B.Open = uOpen; B.Round = uRound; B.Tide = uTide; B.Rim = uRim; B.Near = uNear; B.Dye = uDye;
    vec4 c = SdBehind(B, BH_ONLY, uv);
    if (uWhole > 0.5) {
        if (c.a < 0.998) c.rgb = mix(bhSaturate(bhSoft(B, uv, uBare.x), uBare.y), c.rgb, c.a);
        c.a = 1.0;
        if (uWhole < 1.5) { col = vec4(clamp(c.rgb, 0.0, 32.0), 1.0); return; }
    }
    float m = BH_MASK(uv), a = c.a * (uOpen > 0.5 ? 1.0 - m : m);
    col = vec4(enc(clamp(c.rgb, 0.0, 1.0)) * a, a);
}`,s=`#version 300 es
layout(location=0) in vec4 box; layout(location=1) in vec2 more; uniform vec2 uWin; out vec2 p; flat out vec2 h; flat out vec2 r;
void main() { vec2 a = vec2(gl_VertexID & 1, gl_VertexID >> 1); vec2 o = box.xy - 1.0 + a * (box.zw + 2.0); p = o - box.xy - box.zw * 0.5; h = box.zw * 0.5; r = more; vec2 u = o / uWin; gl_Position = vec4(u.x * 2.0 - 1.0, u.y * 2.0 - 1.0, 0, 1); }`,f=`#version 300 es
precision highp float; in vec2 p; flat in vec2 h; flat in vec2 r; uniform float uAa; out vec4 col;
void main() { vec2 q = abs(p) - h + r.x; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r.x; col = vec4((1.0 - smoothstep(-uAa, uAa, d)) * r.y); }`;function i(t){let o=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:o,powerPreference:"high-performance"});if(!a)return null;let i=a.getExtension("KHR_parallel_shader_compile"),h=(t,o)=>{let e=a.createShader(t);return a.shaderSource(e,o),a.compileShader(e),e},r=(t,o)=>{let e=a.createProgram();for(let l of[h(a.VERTEX_SHADER,t),h(a.FRAGMENT_SHADER,o)])a.attachShader(e,l);return a.linkProgram(e),e},c=(t,o)=>{if(a.getProgramParameter(t,a.LINK_STATUS))return;let e=(a.getAttachedShaders(t)??[]).map(t=>a.getShaderInfoLog(t)).join("\n");throw Error(`composition effect ${o}: ${e||a.getProgramInfoLog(t)}`.slice(0,2e3))},B=new Map,b=t=>{let o=B.get(t);return o||B.set(t,o={p:r("#version 300 es\nout vec2 uv; void main(){ vec2 a = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0; uv = vec2(a.x, 1.0 - a.y); gl_Position = vec4(a * 2.0 - 1.0, 0, 1); }",`${e}#define BH_ONLY ${t}
${l}${n}`),ok:!1,at:new Map}),o},p=t=>{let o=b(t);if(o.ok)return!0;if(i&&!a.getProgramParameter(o.p,i.COMPLETION_STATUS_KHR))return!1;for(let[e,l]of(c(o.p,String(t)),a.useProgram(o.p),["TP","TN","TM"].entries()))a.uniform1i(a.getUniformLocation(o.p,l),e);return o.ok=!0},S=(t,o)=>{let e=a.createTexture();for(let o of(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,t),[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T]))a.texParameteri(a.TEXTURE_2D,o,a.CLAMP_TO_EDGE);return void 0!==o&&a.texImage2D(a.TEXTURE_2D,0,a.R8,1,1,0,a.RED,a.UNSIGNED_BYTE,new Uint8Array([o])),e},d=a.createVertexArray(),u=S(a.LINEAR,255),m=null,P=null,x=null,A=[1,1,1,0],H=null,v=!!a.getExtension("EXT_color_buffer_float")||!!a.getExtension("EXT_color_buffer_half_float"),T=[0,1].map(()=>({t:null,f:null,w:0,h:0})),y=o=>{let e=T[o],l=t.width,n=t.height;return a.activeTexture(a.TEXTURE0),(e.w!==l||e.h!==n)&&(a.deleteTexture(e.t),e.t=S(a.LINEAR_MIPMAP_LINEAR),a.texStorage2D(a.TEXTURE_2D,Math.floor(Math.log2(Math.max(l,n)))+1,v?a.RGBA16F:a.SRGB8_ALPHA8,l,n),e.f??(e.f=a.createFramebuffer()),a.bindFramebuffer(a.FRAMEBUFFER,e.f),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e.t,0),e.w=l,e.h=n),a.bindFramebuffer(a.FRAMEBUFFER,e.f),e};return{gl:a,ready:p,picture(t){a.deleteTexture(m),a.deleteTexture(P),a.activeTexture(a.TEXTURE0),m=S(a.LINEAR_MIPMAP_LINEAR),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.SRGB8_ALPHA8,a.RGBA,a.UNSIGNED_BYTE,t.image),a.generateMipmap(a.TEXTURE_2D),P=S(a.LINEAR),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.R8,t.depth.w,t.depth.h,0,a.RED,a.UNSIGNED_BYTE,t.depth.px),x={w:t.w,h:t.h}},tone(t){A=t},glass(t,o,e){if(!t){H&&(H.on=!1);return}H??(H={t:null,f:a.createFramebuffer(),w:0,h:0,p:r(s,f),v:a.createVertexArray(),b:a.createBuffer(),on:!0}),H.on=!0,c(H.p,"mask");let l=Math.min(1,1024/Math.max(o,e)),n=Math.max(1,Math.round(o*l)),i=Math.max(1,Math.round(e*l));if(a.activeTexture(a.TEXTURE0),(H.w!==n||H.h!==i)&&(a.deleteTexture(H.t),H.t=S(a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.R8,n,i,0,a.RED,a.UNSIGNED_BYTE,null),a.bindFramebuffer(a.FRAMEBUFFER,H.f),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,H.t,0),H.w=n,H.h=i),a.bindFramebuffer(a.FRAMEBUFFER,H.f),a.viewport(0,0,n,i),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),t.length){let n=new Float32Array(6*t.length);for(let[s,f,i]of(t.forEach((t,o)=>n.set(t,6*o)),a.useProgram(H.p),a.uniform2f(a.getUniformLocation(H.p,"uWin"),o,e),a.uniform1f(a.getUniformLocation(H.p,"uAa"),.6/l),a.bindVertexArray(H.v),a.bindBuffer(a.ARRAY_BUFFER,H.b),a.bufferData(a.ARRAY_BUFFER,n,a.DYNAMIC_DRAW),[[0,4,0],[1,2,16]]))a.enableVertexAttribArray(s),a.vertexAttribPointer(s,f,a.FLOAT,!1,24,i),a.vertexAttribDivisor(s,1);a.enable(a.BLEND),a.blendEquation(a.MAX),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,t.length),a.blendEquation(a.FUNC_ADD)}a.bindFramebuffer(a.FRAMEBUFFER,null)},draw(o,e,l){if(!x)return!1;let n=t=>({soft:l&&"glass"===t?l.blur:0,sat:l&&"glass"===t?1.5:1}),s=l?["open","glass"].map(t=>({which:t,mix:1,time:0,n:{fx:0,amount:1,size:1,detail:0,angle:0,later:0,light:1,speed:0,a:[0,0,0],b:[0,0,0],round:[0,1],tide:0,rim:[0,1],near:0,dye:[0,0,0,0],...n(t)}})):[],f=o.filter(t=>t.n.fx&&t.mix>0&&("glass"===t.which||(null==H?void 0:H.on)));if(![...s,...f].map(t=>p(t.n.fx)).every(Boolean))return!1;let i=e.w/e.h>x.w/x.h,h=i?1:e.w/e.h/(x.w/x.h),r=i?x.w/x.h/(e.w/e.h):1,c=[h,r,(1-h)/2,(1-r)/2],B=(o,l,s)=>{let f=o.n,i=b(f.fx),r=t=>(i.at.has(t)||i.at.set(t,a.getUniformLocation(i.p,t)),i.at.get(t));for(let[t,o]of[l<0?m:T[l].t,P,(null==H?void 0:H.on)?H.t:u].entries())a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,o);a.useProgram(i.p),l<0?a.uniform4f(r("uCover"),...c):a.uniform4f(r("uCover"),1,-1,0,1),a.uniform4f(r("uDeep"),...c),l<0?a.uniform4f(r("uTone"),A[0],A[1],A[2],A[3]):a.uniform4f(r("uTone"),1,1,1,0),a.uniform3fv(r("uInkA"),f.a),a.uniform3fv(r("uInkB"),f.b),a.uniform4fv(r("uDye"),f.dye),a.uniform2f(r("uWin"),e.w,e.h),a.uniform2f(r("uPixels"),t.width,t.height),a.uniform2f(r("uMouse"),e.mouse[0],e.mouse[1]),a.uniform2f(r("uRound"),f.round[0],f.round[1]),a.uniform2f(r("uRim"),f.rim[0],f.rim[1]);let B=l<0?n(o.which):{soft:0,sat:1};for(let[n,i]of(a.uniform2f(r("uBare"),B.soft,B.sat),[["uPer",(l<0?x.w*h:t.width)/e.w],["uTime",o.time],["uMix",f.amount*o.mix],["uSize",f.size],["uDetail",f.detail],["uAngle",f.angle],["uSoft",l<0?f.soft:f.later],["uLight",f.light],["uSat",l<0?f.sat:1],["uHand",e.hand],["uOpen",+("open"===o.which)],["uTide",f.tide],["uNear",f.near],["uWhole",s]]))a.uniform1f(r(n),i);a.drawArrays(a.TRIANGLES,0,3)};for(let o of(a.bindVertexArray(d),a.viewport(0,0,t.width,t.height),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),s))("glass"===o.which||(null==H?void 0:H.on))&&B(o,-1,0);for(let t of["open","glass"]){let o=f.filter(o=>o.which===t),e=-1;o.forEach((t,l)=>{if(l===o.length-1){a.bindFramebuffer(a.FRAMEBUFFER,null),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),B(t,e,2*!!l);return}let n=l%2,s=y(n);a.disable(a.BLEND),B(t,e,1),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,s.t),a.generateMipmap(a.TEXTURE_2D),e=n})}return!["open","glass"].some(t=>f.filter(o=>o.which===t).length>1)&&T[0].t&&T.forEach(t=>{a.deleteTexture(t.t),t.t=null,t.w=t.h=0}),!0},free:()=>{var t;return null==(t=a.getExtension("WEBGL_lose_context"))?void 0:t.loseContext()}}}}}]);