"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["34468"],{71772(e,t,i){i.d(t,{I:()=>a});let a=`
// It Comes Back, as what it does: six lengths of steel that bite on the way out and on the way in. Each is a wedge with a barb swept back on either side, the one on the cutting side longer; a wire runs through all of them.
#define KP 15
#define KLINE vec3(0.0020, 0.0016, 0.0016)
// One length, x from its front: L long, W over its barbs.
float seg(vec2 l, float L, float W, float tip)
{
    float th = 1.0 + 0.16 * kOpt, x = l.x / L, s = l.y > 0.0 ? 1.0 : 0.72, y = abs(l.y) / (0.5 * W * th * s), u = fxSat(x / 0.80), w = tip > 0.5 ? 0.86 * u * (1.75 - 0.75 * u) + 0.16 * pOn(x, 0.62, 0.86) : 0.34 + 0.66 * u * u, e = min((w - y) * 0.5 * W * s * 0.86, (0.74 + 0.30 * y - x) * L * 0.80);
    // (Its back is notched, so that the next one bites into it.)
    e = min(e, x * L + (tip > 0.5 ? 0.05 : 0.0)); if (tip > 0.5) e = pTip(e, l.x); if (e < -0.6) return e;
    vec2 n = vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0); float v = fxSat(y / max(w, 0.05)), ed = pOn(v, 0.52, 0.60), g = pOn(abs(y - 0.18), 0.09, 0.03) * pOn(x, 0.16, 0.24) * pOn(x, 0.70, 0.62);
    sN = vec3(n * mix(0.18, 0.62, ed) - kD * 0.10, 0.78); kIs(mix(vec3(0.42, 0.43, 0.47), vec3(0.88, 0.89, 0.92), ed), 1.0, mix(0.34, 0.10, ed)); sC *= 1.0 - 0.80 * g;
    // (What its wire gives off inside the groove: hot when it wants something.)
    sE = vec3(0.95, 0.10, 0.03) * g * (0.25 + 1.1 * pL.z); return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.44, 0.40, 0.40), 1.0, 0.24); if (pR.w < 0.6) { kIs(vec3(0.16, 0.05, 0.04), 1.0, 0.3); sP.w = 0.4; } } return e; }
    // The wire and the lengths behind the first one: the tail, from its end forward.
    if (s < 7)
    {
        if (pL.w < 0.0 || abs(pNo(0).x) + abs(pNo(0).y) < 3.0) return -99.0; int i = 6 - s; float z = 0.0;
        if (s == 1) { float e = -99.0; FX_LOOP for (int j = 0; j < 5; j++) { vec2 a = pNo(j), b = pNo(j + 1), v = b - a; float k = fxSat(dot(p - a, v) / max(dot(v, v), 0.01)); e = max(e, 0.42 + 0.22 * kOpt - length(p - a - v * k)); } if (length(pNo(5) - pNo(0)) < 2.0) return -99.0; if (e > -0.6) { sN = vec3(0.0, 0.3, 0.9); kIs(vec3(0.20, 0.045, 0.035), 1.0, 0.3); sE = vec3(0.9, 0.07, 0.02) * (0.15 + 0.8 * pL.z); } return e; }
        vec2 a = pNo(i - 1), b = pNo(i), v = b - a; if (i < 1) return -99.0; float d = length(v); if (d < 0.6) return -99.0; kD = v / d; vec2 q = p - a; float f = 1.0 - 0.075 * float(i); vec2 l = vec2(dot(q, kD), dot(q, vec2(-kD.y, kD.x))); float L = 5.6 * (0.94 + 0.06 * f), o = d - 3.9; l.x -= 0.35 * o - 0.7; if (l.x < -3.0 || l.x > 9.0 || abs(l.y) > 6.0) return -99.0; return seg(l, L, 5.9 * f, 0.0);
    }
    int i = 14 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return seg(l, kS.x, kS.y, 1.0);
    float e = kSliver(l); if (e > -0.6) { kIs(mix(vec3(0.50, 0.51, 0.55), vec3(0.88, 0.89, 0.92), pOn(kV, 0.45, 0.55)), 1.0, 0.16); sE = vec3(0.95, 0.10, 0.03) * pOn(kV, 0.22, 0.10) * (0.35 + 0.8 * pL.z); } return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},14537(e,t,i){i.d(t,{z:()=>a});let a=`
// Bells in His Hair, as what it does: one hears it coming. A blade nobody ever ground again, and two bells that swing.
#define KP 12
#define KLINE vec3(0.0026, 0.0020, 0.0012)
// The blade: long, a little bent; nicks in its edge, every one another size; old scratches; at its end it is wrapped in cloth.
float blade(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.24 * kOpt), x = l.x, X = x / L, lo = fxSat(L / 26.0), y = l.y - lo * 1.3 * X * (1.0 - X) * 4.0 * 0.6, u = fxSat(X / 0.30), w = W * u * (1.7 - 0.7 * u), wr = pOn(X, 0.735, 0.745) * step(0.8, lo); w = mix(w, 0.66 * W * (1.0 + 0.10 * sin(4.2 * x)), wr);
    float c = x / 1.75, i = floor(c), f = fract(c) - 0.5, h = fxH1(i * 3.3 + 2.0), de = pOn(h, 0.34, 0.95) * 0.80 * W * (1.0 - wr) * pOn(X, 0.05, 0.14), nick = de * pOn(abs(f - 0.5 * (fract(h * 7.0) - 0.5)), 0.10 + 0.13 * h, 0.01), e = pTip(min(min(w - y, y + w - nick) * 0.88, min(x + 0.05, L - x)), x); if (e < -0.6) return e;
    float v = y / max(w, 0.1); vec2 n = vec2(-kD.y, kD.x); if (wr > 0.5) { float q = fract(x / 1.45 + 0.35 * v), z = pOn(abs(q - 0.5), 0.5, 0.40); kBar(v, n, kD, (q - 0.5) * 0.7); kIs(vec3(0.42, 0.37, 0.30) * (0.35 + 0.65 * z), 0.0, 0.8); return e; }
    float ed = pOn(v, -0.20, -0.32), sc = kN(vec2(x * 0.35 + 3.0 * v, y * 5.0)); sN = vec3(n * mix(0.24, -0.58, ed) + kD * 0.25 * (sc - 0.5), 0.78); kIs(mix(vec3(0.34, 0.35, 0.38), vec3(0.86, 0.87, 0.90), ed) * (0.72 + 0.50 * sc), 1.0, mix(0.34, 0.16, ed)); return e;
}
// A bell: a ball of brass with a seam, two holes and the slit between them; it hangs from the end of its string (x from there).
float bell(vec2 l)
{
    float L = kS.x, R = 0.5 * kS.y * (1.0 + 0.10 * kOpt), st = min(0.26 + 0.20 * kOpt - abs(l.y), min(l.x, L - R - l.x)); vec2 v = vec2(l.x - L, l.y) / R; float r2 = dot(v, v), e = (1.0 - sqrt(r2)) * R, ey = min(0.42 * R * 0.5 - abs(length(vec2(l.x - L + R * 1.12, l.y)) - 0.30 * R), 9.0); if (max(max(e, st), ey) < -0.6) return max(max(e, st), ey);
    if (st > max(e, ey)) { kBar(l.y / 0.4, vec2(-kD.y, kD.x), kD, 0.0); kIs(vec3(0.60, 0.10, 0.07), 0.0, 0.7); return st; } if (ey > e) { vec2 g = vec2(l.x - L + R * 1.12, l.y); float gr = length(g); g = (kD * g.x + vec2(-kD.y, kD.x) * g.y) / max(gr, 0.01); sN = vec3(g * (gr - 0.30 * R) / (0.21 * R) * 0.9, 0.55); kIs(vec3(0.95, 0.68, 0.28), 1.0, 0.16); return ey; }
    float z = sqrt(max(1.0 - r2, 0.0)); vec2 n = vec2(-kD.y, kD.x); sN = vec3(kD * v.x + n * v.y, z + 0.04); kIs(vec3(1.0, 0.70, 0.27), 1.0, 0.10); float se = pOn(abs(v.x + 0.02), 0.09, 0.05), sl = min(0.10 - abs(v.y), min(v.x - 0.10, 0.80 - v.x)), ho = 0.17 - length(vec2(v.x - 0.18, v.y)); float d = pOn(max(sl, ho) * R, -0.12, 0.10); sC *= 1.0 - 0.45 * se * (1.0 - pOn(abs(v.x + 0.13), 0.05, 0.02)); sC = mix(sC, vec3(0.010, 0.006, 0.003), d); sP.x = 1.0 - d; return e;
}
float sPart(vec2 p, int s)
{
    if (s == 0) { if (pR.w > 1.3) return -99.0; float e = kHoop(p); if (e > -0.6) kIs(vec3(1.0, 0.70, 0.27), 1.0, 0.14); return e; }
    if (s == 1) { if (abs(pNo(0).x) + abs(pNo(0).y) < 3.0 || length(pNo(1) - pNo(0)) < 0.7) return -99.0; float e = -99.0; FX_LOOP for (int j = 0; j < 5; j++) { vec2 a = pNo(j), v = pNo(j + 1) - a; float k = fxSat(dot(p - a, v) / max(dot(v, v), 0.01)); e = max(e, 0.30 + 0.20 * kOpt - length(p - a - v * k)); } if (e > -0.6) { sN = vec3(0.0, 0.3, 0.9); kIs(vec3(0.60, 0.10, 0.07), 0.0, 0.7); } return e; }
    // (On the string: one bell at its end, one a little higher, to the side.)
    if (s < 4) { float d = length(pNo(5) - pNo(4)); if (d < 0.7 || abs(pNo(0).x) + abs(pNo(0).y) < 3.0) return -99.0; int j = s == 2 ? 3 : 5; vec2 v = normalize(pNo(j) - pNo(j - 1)), q = p - pNo(j) - (s == 2 ? vec2(-v.y, v.x) * 1.5 : fxV2(0.0)); kD = v; kS = vec2(1.9, 3.8); if (s == 2) kS = vec2(1.6, 3.2); return bell(vec2(dot(q, v), dot(q, vec2(-v.y, v.x)))); }
    int i = 11 - s; vec2 l = kOf(p, i); if (kFar(l, 6.0)) return -99.0; if (kI == 2) return bell(l); if (kI > 0) return blade(l);
    float e = kSliver(l); if (e > -0.6) kIs(mix(vec3(0.44, 0.45, 0.48), vec3(0.88, 0.89, 0.92), pOn(kV, 0.4, 0.5)), 1.0, 0.18); return e;
}
void kUnder(vec2 p)
{
    // What one hears: thin arcs that leave the two bells.
    if (pR.w > 1.3 && pR.w < 2.0 && pQ.w > 0.02) { FX_LOOP for (int i = 0; i < 4; i++) { float f = float(i), sd = i < 2 ? -1.0 : 1.0, u = fract(pQ.z + 0.5 * f); vec2 c = i < 2 ? vec2(-4.0, 4.5) : vec2(3.0, 5.5), v = p - c; float r = length(v), a = abs(atan2(v.y, v.x * sd)); pLay(vec3(1.0, 0.78, 0.40), pQ.w * (1.0 - pL.y) * 0.85 * pOn(abs(r - 4.6 - 4.2 * u), 0.50 + 0.3 * kOpt, 0.12) * pOn(u, 0.0, 0.12) * pOn(u, 1.0, 0.5) * pOn(a, 0.75, 0.45)); } }
}
void kOver(vec2 p) {}
`},45834(e,t,i){i.d(t,{q:()=>a});let a=`
// Blood Chains: his own blood, that turns to chain when he wills it. The last link is torn open; its two bars wind round each other and run out into one long thorn. Nothing in it is straight, nothing is even: dark where it is thick, red where light comes through, wet, clotted, and in places it still burns.
vec2 pkLine() { return vec2(-0.62, -0.18); }
// What a place on it is (kBody, kLinkB): how it stands across its bar (-1..1), how the bar leans, how thick it is there (px), a number of its own, how deep in a fold it lies.
// Drawn as small as a normal cursor it is a little stronger and brighter (1), as small letters are cut bolder than large ones; from three times that on it is as it is (0).
FX_VAR float kOpt;
FX_VAR float kY; FX_VAR float kEx; FX_VAR float kSl; FX_VAR float kTh; FX_VAR float kNo; FX_VAR float kAo;
// How uneven a bar is along its way, 0..1 (sums of waves, no noise: the outline asks for it dozens of times).
float kLump(float x, float n) { return 0.5 + 0.21 * sin(x * 1.13 + 2.7 * n + 0.9 * sin(0.43 * x + 1.9 * n)) + 0.17 * sin(x * 2.71 + 5.3 * n + 1.4 * sin(0.77 * x + n)); }
// Drops that gather on it and creep down to the root, each at its own pace.
float kBead(float x, float n) { float o = 0.0; FX_LOOP for (int j = 0; j < 2; j++) { float f = float(j), c = 4.0 + 27.0 * fract(0.052 * (1.0 + 0.37 * f) * pL.x + 0.47 * f + 0.31 * n), e = (x - c) / (x > c ? 0.75 : 1.5); o += (0.30 + 0.12 * f) * exp(-e * e) * smoothstep(4.0, 9.0, c) * smoothstep(31.0, 27.0, c); } return o; }
// A thorn on it: from a, the way d, L long, r thick at its foot; bent back.
void kThorn(vec2 p, vec2 a, vec2 d, float L, float r, float n, inout float o) { vec2 v = p - a; float t = dot(v, d), y = dot(v, vec2(-d.y, d.x)) - 0.16 * t * t / L * (d.y > 0.0 ? -1.0 : 1.0), k = clamp(t / L, 0.0, 1.0), w = r * (1.0 - k) * (1.0 - 0.35 * k), e = t < 0.0 ? r - length(vec2(t, y)) : t > L ? -length(vec2(t - L, y)) : w - abs(y); if (e > o) { o = e; if (e > 0.0) { kEx = 0.0; kY = y / max(w, 0.05); kSl = d.y / max(d.x, 0.2); kTh = 1.6 * w; kNo = n; kAo = smoothstep(-0.2, 1.1, t); } } }
float kTwist(vec2 l, float len, float wid)
{
    float s = len / 31.0, g = wid / 6.9, x = l.x / s, wa = fxSat(pL.z + 0.5 * pL.y), T = pL.x; vec2 p = vec2(x, l.y / g); float o = -99.0, top = -99.0;
    float m = 25.5 - x, ph = 0.50 * (1.0 + 0.20 * wa) * 0.5 * (m + sqrt(m * m + 7.0)) + 0.20 * sin(0.7 * T) * smoothstep(26.0, 14.0, x) - 0.10, dp = -0.50 * smoothstep(27.0, 23.0, x), A = 1.42 * smoothstep(3.5, 24.0, x) * (1.0 - 0.24 * wa), xe = 29.3, ce = 0.62 * sin(0.205 * x + 0.35) * smoothstep(1.5, 13.0, x) - 0.21;
    ce *= smoothstep(0.0, 9.0, x);
    float z0 = -9.0; FX_LOOP for (int j = 0; j < 2; j++)
    {
        float f = float(j) * 2.0 - 1.0, r = 1.02 * (1.0 - exp(-max(x, 0.0) / 9.5)) * (0.84 + 0.32 * kLump(x, float(j))) * (1.0 + 0.42 * kOpt) + kBead(x, float(j)) * 0.6, yc = ce + f * A * cos(ph), sl = -f * A * sin(ph) * dp + 0.127 * cos(0.205 * x + 0.35), dy = (p.y - yc) / sqrt(1.0 + sl * sl); if (x > xe) { float q = length(vec2(x - xe, p.y - ce)); dy = q - abs(A); sl = 0.0; if ((p.y - ce) * f * cos(ph) < 0.0) dy = 9.0; } float e = r - abs(dy), zz = f * A * sin(ph) + sqrt(max(r * r - dy * dy, 0.0));
        o = max(o, e); if (e > 0.0) { if (zz > top) { kAo = z0 > -8.0 ? smoothstep(0.0, 0.9, zz - top) : 1.0; top = zz; kY = dy / r; kEx = 0.0; if (x > xe) { vec2 w = normalize(vec2(x - xe, p.y - ce)); kEx = kY * w.x; kY *= w.y; } kSl = sl; kTh = 2.0 * sqrt(max(r * r - dy * dy, 0.0)); kNo = mix(float(j), 0.5, smoothstep(23.0, 28.5, x)); } else kAo = min(kAo, smoothstep(0.0, 0.9, top - zz)); z0 = zz; }
    }
    float o2 = o; if (o < 0.0) o2 = o; kThorn(p, vec2(9.6, ce + 0.25), normalize(vec2(0.88, 0.47)), 3.3, 0.46, 3.0, o2); kThorn(p, vec2(15.8, ce - 0.7), normalize(vec2(0.84, -0.54)), 4.2, 0.60, 4.0, o2); kThorn(p, vec2(22.4, ce + 1.2), normalize(vec2(0.80, 0.60)), 3.6, 0.62, 5.0, o2);
    // (Strings of it across the open link.)
    if (x > 25.0 && x < 31.0) { float a = abs(x - 27.3 - 0.35 * (p.y - ce) + 0.12 * sin(1.1 * T)), e = 0.17 - a; if (abs(p.y - ce) < A && e > o2) { o2 = e; if (e > 0.0) { kEx = 0.0; kY = a / 0.17; kSl = 3.0; kTh = 0.25; kNo = 6.0; kAo = 0.7; } } }
    return o2 * (o2 > 0.0 ? min(g, 1.0) : g);
}
// A single thorn of it: thickest far back, bent, uneven.
float kSpike(vec2 l, float len, float wid, int i)
{
    float n = float(i), x = l.x, u = x / max(len, 0.01), v = clamp(u, 0.0, 1.0), pr = v < 0.68 ? pow(v / 0.68, 0.86) : 1.0 - 0.42 * pow((v - 0.68) / 0.32, 1.7), r = 0.5 * wid * 0.88 * pr * (0.82 + 0.36 * kLump(x + 9.0 * n, 2.0 + n)) * (1.0 + 0.36 * kOpt), am = 0.028 * len, ce = am * sin(5.2 * v + 1.7 * n) * v, sl = am * 5.2 / len * cos(5.2 * v + 1.7 * n), dy = (l.y - ce) / sqrt(1.0 + sl * sl), xb = len - 0.24 * wid, ex = 0.0; if (x > xb) { float q = length(vec2(x - xb, dy)); ex = (x - xb) / max(r, 0.05); if (q > r) dy = dy < 0.0 ? -q : q; } float e = r - (x > xb ? length(vec2(x - xb, l.y - ce)) : abs(dy));
    if (e > 0.0) { kEx = ex; kY = dy / max(r, 0.05); kSl = sl; kTh = 2.0 * sqrt(max(r * r - dy * dy - ex * ex * r * r, 0.0)); kNo = 7.0 + n; kAo = 1.0; } return e;
}
float pkD(vec2 l, float len, float wid, int i) { if (l.x < 0.0) return -2.5 * length(l); return pTip(len > 11.8 && wid > 3.9 ? kTwist(l, len, wid * (len > 20.0 ? 1.0 : 0.86)) : kSpike(l, len, wid * 0.86, i), l.x); }
// Heat in blood: 0 none, 1 white.
vec3 kHeat(float q) { q = fxSat(q); vec3 a = mix(vec3(0.0, 0.0, 0.0), vec3(0.62, 0.030, 0.004), pOn(q, 0.0, 0.42)); a = mix(a, vec3(1.35, 0.26, 0.022), pOn(q, 0.36, 0.72)); return mix(a, vec3(1.7, 1.12, 0.50), pOn(q, 0.72, 1.0)); }
// The matter. at: a place on it that moves with it (px); d: the way of its bar on the page; hot: how much of it burns.
vec3 kBlood(vec2 at, vec2 d, float hot, float px)
{
    float T = pL.x, y = clamp(kY, -0.985, 0.985); vec2 b = at * vec2(0.95, 1.5) + vec2(5.3 * kNo, 2.0), n = vec2(-d.y, d.x);
    float h0 = fxNz(b, 0.0), hx = fxNz(b + vec2(0.35, 0.0), 0.0) - h0, hy = fxNz(b + vec2(0.0, 0.35), 0.0) - h0; vec2 la = vec2(-kSl * 0.75 * (1.0 - 0.4 * abs(y)) - 1.5 * hx, y - 1.25 * hy); la.x += kEx; vec3 N = normalize(vec3(la.x * d + la.y * n, sqrt(max(1.0 - y * y - kEx * kEx, 0.03))));
    vec3 L = normalize(vec3(-0.52, 0.72, 0.62)); float di = max(dot(N, L), 0.0), ba = fxSat(dot(N.xy, -normalize(L.xy))), cl = pOn(fxNz(at * vec2(0.62, 1.1) + vec2(3.7 * kNo, 9.0), 0.0) + 0.25 * (h0 - 0.5), 0.55, 0.74), th = kTh * (0.85 + 0.5 * h0);
    // Light that comes through it: red where it is thin, nearly black where it is thick; what went in at the top gathers at the far side.
    vec3 c = vec3(0.50, 0.022, 0.020) * exp(-th * vec3(0.95, 2.4, 2.3)) + vec3(0.105, 0.0022, 0.0034) * (0.14 + 1.10 * di); c += vec3(0.58, 0.012, 0.010) * ba * ba * (1.0 - 0.75 * cl) * (0.45 + 0.55 * exp(-0.35 * th));
    c = mix(c, vec3(0.020, 0.0016, 0.0020) * (0.5 + 1.8 * di) + vec3(0.05, 0.002, 0.002) * h0, 0.80 * cl);
    // Where it still burns: patches that creep along inside, never a line; their rims are gold, the crust over them is torn.
    float w1 = fxNz(vec2(0.30 * at.x - (0.55 + 1.2 * pG) * T + 4.1 * kNo, 0.45 * at.y + 0.16 * T), 0.0), w2 = fxNz(vec2(0.80 * at.x - (0.75 + 2.0 * pG) * T + 2.0 * kNo, 1.0 * at.y - 0.3 * T), 0.0), q = 0.68 * w1 + 0.32 * w2 - 0.66 + hot;
    c += kHeat(q * 2.5) * (1.0 - 0.55 * abs(y)) * (1.0 - 0.35 * h0);
    c *= 0.34 + 0.66 * kAo;
    // Wet: a small sharp light, broken by every lump, and the pale window in it.
    vec3 R = reflect(vec3(0.0, 0.0, -1.0), N); float sp = pow(max(dot(N, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 70.0), fr = 0.035 + 0.55 * pow(1.0 - N.z, 4.0); c += vec3(1.0, 0.86, 0.82) * (1.25 * sp * (1.0 - 0.7 * cl) + fr * 0.55 * pRoom(R)) * (0.4 + 0.6 * kAo); return c * (1.0 + 1.1 * kOpt * (1.0 - 0.6 * pL.y)) + vec3(0.10, 0.004, 0.003) * kOpt;
}
float kHot() { return 0.02 + 0.09 * fxSat(pL.z) + (0.06 + 0.08 * pG) * pL.y + 0.05 * pL.w + pG * (0.24 * (fxNz(vec2(8.0 * pL.x, 2.0), 0.0) - 0.40) + 0.22 * pL.y); }
// A link at p from its middle, along x; fa 1 turned to us, 0 seen from its edge; no two are alike. How far inside.
float kLinkB(vec2 p, float hl, float hw, float th, float fa, float k)
{
    float a = 0.0, d, wo = (0.72 + 0.56 * kLump(1.3 * p.x + 2.0 * (p.y > 0.0 ? 1.0 : -1.0) + 6.0 * k, 9.0)) * (1.0 + 0.30 * kOpt); p.y += 0.10 * sin(1.3 * p.x + 2.1 * k);
    if (fa > 0.5) { float x = max(abs(p.x) - (hl - hw), 0.0), r = length(vec2(x, p.y)), t = th * wo; d = r - (hw - th); if (t > abs(d)) { kEx = 0.0; kY = d / t; if (p.y < 0.0) kY = -kY; kSl = 0.8 * x / max(hw, 0.1) * (p.x > 0.0 ? -1.0 : 1.0) * (p.y > 0.0 ? 1.0 : -1.0); kTh = 2.0 * sqrt(max(t * t - d * d, 0.0)); kNo = 20.0 + k; kAo = 1.0; } return t - abs(d); }
    float x = max(abs(p.x) - (hl - th), 0.0), t = th * wo; d = length(vec2(x, p.y)); if (t > d) { kEx = 0.0; kY = p.y / t; kSl = 0.0; kTh = 2.0 * sqrt(max(t * t - d * d, 0.0)); kNo = 20.0 + k; kAo = 1.0; } return t - d;
}
// Its parts, one after the other from the back: the tail's links (0 to 9: those turned to us, then those seen from the edge, each with the dark round it), the ring's (10 to 12), the blades (13 to 20), the ring's near half when it is tipped over (21 to 23).
// One loop, one shading: written out for each kind it took the driver over ten seconds to make.
// How far the ring is tipped over (its thickness above 0.8 says so): a noose round the thorn, its near half in front of it.
float kTip() { return fxSat((pR.w - 0.8) / 1.2); }
vec2 kFlat(vec2 v, float k) { vec2 d = normalize(vec2(0.6, -0.8)); return v + d * dot(v, d) * (k - 1.0); }
float kPull() { return 1.0 - mix(0.15, 0.40, kTip()) * pL.y; }
float kStep() { return 6.2831853 / (floor(6.2831853 * pR.z / 4.4 * 0.5 + 0.5) * 2.0); }
FX_VAR vec2 kA; FX_VAR vec2 kZ; FX_VAR float kFa; FX_VAR float kK; FX_VAR float pHot;
// Where link j of the ring is.
void kRingAt(float j) { float w = kStep(), R = pR.z * kPull(), a0 = j * w + pQ.x, a1 = a0 + w, dj = a0 + 0.5 * w - pQ.z; dj -= 6.2831853 * floor(dj / 6.2831853); pHot = 0.15 * exp(-dj * 0.8) * pQ.w; float fl = mix(1.0, 0.44, kTip()); kA = pR.xy + kFlat(R * vec2(cos(a0), sin(a0)), fl); kZ = pR.xy + kFlat(R * vec2(cos(a1), sin(a1)), fl); kFa = j - 2.0 * floor(0.5 * j) < 0.5 ? 1.0 : 0.0; kK = j; }
void kTailAt(int j) { kA = pNo(j); kZ = pNo(j + 1); kFa = j == 0 || j == 2 || j == 4 ? 0.0 : 1.0; kK = float(j); pHot = (0.07 + 0.09 * pG) * pF1.w; }
FX_VAR vec2 kL; FX_VAR vec2 kD;
// The link that kA .. kK tell of; kL the place on it, kD its way.
float kLinkD(vec2 p) { vec2 v = kZ - kA; float le = length(v); if (le < 0.6) return -99.0; kD = v / le; vec2 q = p - 0.5 * (kA + kZ); kL = vec2(dot(q, kD), dot(q, vec2(-kD.y, kD.x))); float hl = 0.5 * le + 0.60; if (abs(kL.x) > hl + 4.0 || abs(kL.y) > 5.5) return -99.0; return kLinkB(kL, hl, min(1.42 + 0.14 * sin(2.3 * kK + 1.0), 0.60 * hl), kFa > 0.5 ? 0.50 : 0.58, kFa, kK); }
// A small ring is one bent string of it.
float kBow(vec2 p) { float e = pRingD(p); if (e < -1.5) return e; vec2 v = p - pR.xy; float r = length(v), a = atan2(v.y, v.x), x = a * pR.z, t = pR.w * (0.74 + 0.52 * kLump(1.2 * x, 5.0)), y = r - pR.z, da = a - pQ.z; da -= 6.2831853 * floor(da / 6.2831853); e += t - pR.w; if (e > 0.0) { pHot = 0.16 * exp(-da * 0.85) * pQ.w; kEx = 0.0; kY = -clamp(y / t, -1.0, 1.0); kSl = 0.0; kTh = 2.0 * sqrt(max(t * t - y * y, 0.0)); kNo = 30.0; kAo = 1.0; } kD = vec2(v.y, -v.x) / max(r, 0.01); kL = vec2(-x, y); return e; }
// Part s at p: how far inside; -99: it isn't there.
float kPart(vec2 p, int s, bool all)
{
    bool near = s > 20; if (near) s -= 11;
    if (s < 13)
    {
        bool link = true; pHot = 0.0;
        if (s < 10) { int j = 4 - (s - s / 5 * 5); bool turned = j == 1 || j == 3; if (all && s > 4) return -99.0; if (!all && turned != (s < 5)) return -99.0; kTailAt(j); }
        else if (pQ.w < 0.03) return -99.0;
        else if (pR.z > 5.5) { float w = kStep(), n = floor(6.2831853 / w + 0.5), much = floor(pQ.y / w + 0.5); vec2 v = kFlat(p - pR.xy, 1.0 / mix(1.0, 0.44, kTip())); float j = floor((atan2(v.y, v.x) - pQ.x) / w) + (s == 10 ? -1.0 : s == 11 ? 1.0 : 0.0); j -= n * floor(j / n); if (j > much - 0.5) return -99.0; if (near != (kTip() > 0.5 && cos((j + 0.5) * w + pQ.x + 0.9273) > 0.0)) return -99.0; kRingAt(j); }
        else { if (s < 12 || near) return -99.0; link = false; }
        return link ? kLinkD(p) : kBow(p);
    }
    int i = 20 - s; vec4 b = pBl(i); if (b.w < 0.8) return -99.0; vec2 w = pWi(i); kL = pLoc(p, b, w.y); if (abs(kL.y) > w.x + 5.0 || kL.x < -5.0 || kL.x > b.w + 5.0) return -99.0; kD = vec2(cos(b.z), sin(b.z)); pHot = 0.10 * pOn(kL.x, 7.0, 0.0) * fxSat(pL.z) * (i == 0 ? 1.0 : 0.0) - 0.05; return pkD(kL, b.w, w.x, i);
}
// A little fire on it. Every tongue stands on a place that burns, wanders with it and lives as long as its gas does; its way is the air's (pF), and no two answer alike.
// In the wind it grows long, thin and red, tears, and lies down along what burns.
vec4 kFire(vec2 p)
{
    float T = pL.x * (1.0 + 0.9 * pG), best = -9.0, bu = 0.0, by = 0.0, bj = 0.0, lo = length(pF1.xy), wi = fxSat((lo - 7.2) / 5.0), thin = 1.0 / sqrt(max(lo / 6.8, 0.75)); vec4 b0 = pBl(0);
    FX_LOOP for (int j = 0; j < 8; j++)
    {
        float f = float(j), H = 0.0; vec2 r = fxV2(0.0);
        if (j < 4) { bool one = b0.w > 18.0; vec4 b = one ? b0 : pBl(j); r = b.xy + vec2(cos(b.z), sin(b.z)) * b.w * (one ? 0.33 + 0.18 * f + 0.05 * sin(2.9 * f + 0.9) + 0.045 * sin(0.61 * T + 2.1 * f) : 0.72); H = one ? smoothstep(18.0, 24.0, b.w) * (0.70 + 0.30 * sin(2.4 * f + 0.3)) : smoothstep(18.0, 13.0, b.w) * smoothstep(3.0, 9.0, b.w) * 0.62; }
        else if (j < 6) { vec2 a = pNo(j == 4 ? 2 : 5); r = a; H = (j == 4 ? 0.70 : 0.48) * fxSat(length(a - pNo(j == 4 ? 1 : 4)) - 1.0); }
        else if (pR.z > 5.5) { float a = pQ.x + (j == 6 ? 2.2 : 4.3); r = pR.xy + kFlat(pR.z * kPull() * vec2(cos(a), sin(a)), mix(1.0, 0.44, kTip())); H = a - pQ.x < pQ.y ? 0.60 * pQ.w : 0.0; }
        H *= (0.44 + 1.05 * kLump((1.7 + 2.6 * wi) * T + 9.0 * f, f)) * (1.0 + 0.25 * fxSat(pL.z) + 0.20 * pL.y) * pF1.z; if (H < 0.12) continue;
        vec2 q = (p - r) / H; if (dot(q, q) > 260.0) continue;
        // (Its own way: some lie flatter, some stand up longer; a gust shakes each at its own beat.)
        float s0 = sin(4.1 * f + 1.0), s1 = sin((3.1 + 5.0 * wi) * T + 2.7 * f), k1 = 1.0 + 0.22 * s0, k2 = 0.10 * s1 + 0.12 * s0; vec2 c1 = pF0.xy * k1, c2 = pF0.zw * k1 + k2 * vec2(-pF0.w, pF0.z), c3 = pF1.xy * k1 + 2.1 * k2 * vec2(-pF1.y, pF1.x);
        float d = 99.0, u = 0.0, y = 0.0, l1 = length(c1), l2 = l1 + length(c2 - c1), l3 = l2 + length(c3 - c2) + 0.01; FX_LOOP for (int k = 0; k < 3; k++) { vec2 a = k == 0 ? fxV2(0.0) : k == 1 ? c1 : c2, e = (k == 0 ? c1 : k == 1 ? c2 : c3) - a, v = q - a; float t = clamp(dot(v, e) / max(dot(e, e), 0.01), 0.0, 1.0), l = length(v - e * t); if (l < d) { d = l; u = (k == 0 ? l1 * t : k == 1 ? mix(l1, l2, t) : mix(l2, l3, t)) / l3; y = e.x * v.y - e.y * v.x < 0.0 ? -l : l; } }
        y += u * (1.05 * sin(5.0 * u - 7.5 * T + 2.4 * f) + 0.5 * sin(11.0 * u - 12.0 * T + 1.3 * f)); float w = 3.1 * thin * sqrt(u + 0.07) * pow(1.0 - u, 0.9 + 0.5 * wi) + 0.05, I = 1.0 - abs(y) / w; if (I > best) { best = I; bu = u; by = y; bj = f; }
    }
    if (best < -0.7) return vec4(0.0, 0.0, 0.0, 0.0);
    float n = fxNz(vec2(4.2 * bu - 5.0 * T + 7.0 * bj, 0.65 * by + 3.0 * bj), 0.0), I = best + (n - 0.5) * (0.5 + (1.2 + 0.9 * wi) * bu), q = fxSat(I * 1.15 * (1.0 - 0.72 * bu) * (1.0 - 0.30 * wi));
    vec3 c = mix(vec3(0.60, 0.014, 0.001), vec3(1.0, 0.105, 0.003), pOn(q, 0.0, 0.30)); c = mix(c, vec3(1.0, 0.33, 0.014), pOn(q, 0.24, 0.62)); c = mix(c, vec3(1.0, 0.74, 0.24), pOn(q, 0.66, 1.0));
    return vec4(c, smoothstep(0.0, 0.34, I) * (1.0 - 0.45 * bu * bu) * (1.0 - 0.15 * wi) * (0.80 + 0.20 * q));
}
void pDraw(vec2 p, float px)
{
    // Three times over its parts: the shadow it casts on the page, the thin dark line round all of it, and then what it is.
    pC = fxV3(0.0); pA = 0.0; float o = -99.0; kOpt = pOn(px, 0.135, 0.34); float h = kHot() + 0.05 * kOpt; vec4 fi = kFire(p); bool on = false;
    FX_LOOP for (int m = 0; m < 72; m++)
    {
        int k = m / 24, s = m - 24 * k; if (s == 0) { if (k == 1) pLay(fxV3(0.0), 0.46 * pOn(o, -2.6, 0.8)); if (k == 2) { pLay(fxV3(0.0010), 0.94 * pOn(o, pkLine().x, pkLine().y)); pLay(fi.xyz, fi.w); if (o < -1.6) break; on = true; } o = -99.0; }
        pTi = k == 0 ? 0.0 : 1.0; float e = kPart(k == 0 ? p - vec2(1.0, -1.6) : p, s, k < 2); o = max(o, e); if (k < 2 || e < -1.3) continue;
        pLay(vec3(0.0010, 0.0002, 0.0002), 0.90 * pOn(e, -0.52, -0.13)); if (e > -0.5 * px) pLay(kBlood(kL + vec2(s < 13 ? 7.0 * kK : 0.0, 0.0), kD, h + 0.05 + pHot, px), pOn(e, -0.5 * px, 0.5 * px));
    }
    // (Some of it licks over the front.)
    if (on) pLay(fi.xyz, 0.26 * fi.w);
}
`},69347(e,t,i){i.d(t,{$:()=>a});let a=`
// Somebody Else in Charge, as what happens: one falls out of oneself. The body: a dark shell with nobody in it, open along its middle. The soul: pale, see-through, a little ahead. And the small green thing that did it.
#define KP 9
#define KLINE vec3(0.0016, 0.0022, 0.0024)
#define JADE vec3(0.10, 0.92, 0.42)
#define SOUL vec3(0.55, 0.86, 1.0)
// The one outline both have. so: 1 the soul.
float shape(vec2 l, float so)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.20 * kOpt), x = l.x / L, u = fxSat(x / 0.62), w = W * u * (1.75 - 0.75 * u) * (1.0 - 0.42 * pOn(x, 0.62, 1.0)), y = abs(l.y), e = pTip(min((w - y) * 0.90, min(l.x + 0.05, (L - l.x) * 0.9 + 0.35 * (w - y))), l.x); float gap = so > 0.5 ? -9.0 : min(W * (0.36 - 0.10 * kOpt) * pOn(x, 0.16, 0.42) - y, min(x - 0.18, 0.86 - x) * L * 0.5); e = min(e, -gap); if (e < -0.6) return e;
    float v = y / max(w, 0.1); vec2 n = vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0); if (so < 0.5)
    {
        float ri = pOn(-gap, 0.50, 0.15); sN = vec3(n * (v > 0.62 ? 0.66 : 0.10) - n * 0.5 * ri, 0.74); kIs(vec3(0.050, 0.056, 0.064), 0.0, 0.20); sC = mix(sC, vec3(0.26, 0.29, 0.32), pOn(v, 0.60, 0.68)); sE = mix(SOUL, JADE, 0.6) * ri * (0.10 + 0.30 * pL.z); return e;
    }
    // (What is thin of it one sees through; its rim is bright, light goes slowly up in it.)
    float ri = pOn(e, 0.85, 0.15), up = 0.5 + 0.5 * sin(0.55 * l.x + 2.3 * pL.x + 1.2 * sin(0.9 * l.y)); sN = vec3(n * 0.80 * v, 0.62); kIs(SOUL * 0.30, 0.0, 0.05); sE = SOUL * (0.16 + 0.22 * up * (1.0 - v) + 0.85 * ri) * (0.80 + 0.30 * pL.z); sP.z = mix(0.50, 0.96, ri); sP.w = 0.35; return e;
}
// The thing one swallows: a ball of green glass with a bright seam round it, that shows how it rolls.
float pill(vec2 p)
{
    float R = pR.z * pQ.w * (1.0 + 0.14 * kOpt); if (R < 0.5) return -99.0; vec2 c = pR.xy; if (pB0.w > 20.0 && c.x < 20.0) c = pB0.xy + 20.0 * vec2(cos(pB0.z), sin(pB0.z)); vec2 v = (p - c) / R; float r2 = dot(v, v), e = (1.0 - sqrt(r2)) * R; if (e < -0.6) return e; float z = sqrt(max(1.0 - r2, 0.0)), a = pQ.z, s = v.x * cos(a) * 0.9 + z * sin(a) * 0.9 + v.y * 0.42; sN = vec3(v, z + 0.05); kIs(mix(vec3(0.015, 0.22, 0.09), vec3(0.88, 0.98, 0.90), pOn(abs(s), 0.16, 0.08)), 0.0, 0.03); sE = JADE * (0.16 + 0.42 * pL.z) * (0.4 + 0.6 * z) + JADE * 0.35 * pow(fxSat(0.5 - 0.6 * v.y - 0.3 * v.x), 3.0); return e;
}
float sPart(vec2 p, int s)
{
    if (s == 8) { if (pR.w > 2.5) return pill(p); float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.075, 0.085, 0.095), 0.0, 0.10); sE = SOUL * 0.75 * pOn(kV, 0.30, 0.05); } return e; }
    int i = s == 0 ? 0 : s == 1 ? 1 : 9 - s; if (i > 7) return -99.0; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return shape(l, kI == 2 ? 1.0 : 0.0);
    float e = kSliver(l); if (e > -0.6) { kIs(vec3(0.075, 0.085, 0.095), 0.0, 0.16); sE = SOUL * pOn(kV, 0.42, 0.15) * 0.8; } return e;
}
void kUnder(vec2 p) { if (pR.w > 2.5 && pQ.w > 0.02) { float d = length(p - pR.xy) / max(pR.z * 2.3, 1.0); pLay(JADE * 0.8, (0.18 + 0.22 * pL.z) * pQ.w * exp(-d * d)); } }
void kOver(vec2 p) {}
`},66195(e,t,i){i.d(t,{b:()=>a});let a=`
// A Bow of Light, as what it does: it makes itself of whatever is in the air. A white-hot shaft in blue glass, two limbs cut like crystal, a string that is only light.
#define KP 9
#define KLINE vec3(0.0010, 0.0050, 0.0200)
#define KLA 0.80
#define BLUE vec3(0.10, 0.52, 1.0)
#define ICEB vec3(0.72, 0.93, 1.0)
float shaft(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.26 * kOpt), x = l.x, y = abs(l.y), hd = 0.26 * L, u = fxSat(x / hd), w = x < hd ? W * u * (1.35 - 0.35 * u) : W * mix(0.62, 0.34, pOn(x, hd, hd + 0.05 * L)); w = max(w, W * 0.95 * pOn(x / L, 0.74, 0.80) * pOn(x / L, 1.0, 0.86)); float e = pTip(min((w - y) * 0.86, min(x + 0.05, L - x + 0.6 * (w - y) - 0.3)), x); if (e < -0.6) return e;
    float v = y / max(w, 0.1), T = pL.x, run = 0.5 + 0.5 * sin(0.7 * x + 6.0 * T), co = pOn(y, 0.62 * W, 0.12 * W); sN = vec3(vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0) * (0.25 + 0.5 * v), 0.78); kIs(BLUE * 0.25, 0.0, 0.05); sE = mix(BLUE * (0.45 + 0.20 * run), ICEB * 1.05, max(co * (0.72 + 0.28 * run), 0.65 * pOn(e, 0.40, 0.12))) * (0.92 + 0.25 * pL.z); return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { if (pR.w > 2.5) return -99.0; float e = kHoop(p); if (e > -0.6) { kIs(BLUE * 0.2, 0.0, 0.05); sE = mix(BLUE * 0.55, ICEB, pOn(kV, 0.5, 0.1)); } return e; }
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 6.0)) return -99.0; if (kI > 0) return shaft(l);
    // The limbs, and all that is small: cut like crystal, bright along the cut.
    float e = kSliver(l); if (e > -0.6) { kIs(mix(BLUE * 0.35, vec3(0.40, 0.75, 1.0), l.y > 0.0 ? 0.6 : 0.0), 0.0, 0.04); sE = mix(BLUE * (l.y > 0.0 ? 0.42 : 0.24), ICEB, 0.85 * pOn(abs(l.y), 0.34, 0.08)) * (0.75 + 0.35 * pL.z); } return e;
}
float cord(vec2 p, vec2 a, vec2 b) { vec2 v = b - a, q = p - a; return length(q - v * fxSat(dot(q, v) / max(dot(v, v), 0.01))); }
void kUnder(vec2 p)
{
    if (pR.w > 2.5 && pQ.w > 0.02 && pB1.w > 2.0) { vec2 c = pB0.xy + vec2(cos(pB0.z), sin(pB0.z)) * min(pR.z, pB0.w); float d = min(cord(p, pB1.xy, c), cord(p, pB2.xy, c)); pLay(KLINE, 0.7 * pQ.w * pOn(d, 0.95, 0.45)); pLay(BLUE, 0.35 * pQ.w * exp(-d * d * 0.8)); pLay(ICEB, pQ.w * pOn(d, 0.36 + 0.24 * kOpt, 0.12)); }
}
void kOver(vec2 p)
{
    // What is in the air: motes that come to the arrow while it is drawn.
    if (pB0.w > 18.0 && pL.z > 0.02) { vec2 d = vec2(cos(pB0.z), sin(pB0.z)), n = vec2(-d.y, d.x); FX_LOOP for (int i = 0; i < 7; i++) { float f = float(i), h = fxH1(f * 3.1 + 1.0), q = fract(0.7 * pL.x + f * 0.382); vec2 c = pB0.xy + d * pB0.w * (0.15 + 0.7 * h) + (n * (i > 3 ? 1.0 : -1.0) * (4.0 + 7.0 * h) - d * 3.0) * (1.0 - q) * (1.0 - q); float m = length(p - c); pLay(ICEB, pL.z * (1.0 - pL.y) * pOn(q, 0.0, 0.3) * pOn(m, 0.52 + 0.25 * kOpt, 0.12)); } }
}
`},24035(e,t,i){i.d(t,{Z:()=>a});let a=`
// The Fire Went Inside, as what happens: there is no flame on it any more. Char, cracked and light as ash; and in its edge, thin as a hair, all of the heat.
#define KP 9
#define KLINE vec3(0.0050, 0.0014, 0.0006)
vec3 heat(float h) { h = fxSat(h); return mix(vec3(0.75, 0.055, 0.004), mix(vec3(1.0, 0.36, 0.040), vec3(1.0, 0.92, 0.70), pOn(h, 0.55, 1.0)), pOn(h, 0.05, 0.60)); }
// Burnt matter at q: plates with cracks between them, in which it still glows (g: how much).
void chr(vec2 q, float g) { vec2 w = q + 0.55 * vec2(sin(1.7 * q.y), sin(1.9 * q.x + 1.0)), c = abs(fract(w) - 0.5); float cr = pOn(max(c.x, c.y), 0.44 - 0.05 * kOpt, 0.495), n = kN(q * 1.7 + 4.0), h = fxH1(dot(floor(w), vec2(3.1, 7.7))); kIs(mix(vec3(0.010, 0.009, 0.009), vec3(0.105, 0.098, 0.094), 0.65 * n + 0.35 * h), 0.0, 0.55); sN = normalize(sN + vec3((h - 0.5) * 0.45, (fract(h * 7.0) - 0.5) * 0.45, 0.0)); sC *= 1.0 - 0.8 * cr; sE = heat(0.10 + 0.40 * g) * cr * g * g * (0.3 + 0.7 * n); }
float blade(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.26 * kOpt), x = l.x, X = x / L, lo = fxSat(L / 26.0), y = l.y - lo * 1.5 * X * (1.0 - X) * 2.4, u = fxSat(X / 0.34), rg = 0.08 * sin(2.3 * x) + 0.04 * sin(6.1 * x + 1.0), wb = W * u * (1.7 - 0.7 * u) * (0.92 + rg), wa = W * u * (1.7 - 0.7 * u) * 0.95, e = pTip(min(min(wb - y, y + wa) * 0.9, min(x + 0.05, L - x + 0.5 * sin(4.0 * y))), x); if (e < -0.6) return e;
    float v = (y + wa) / max(wa + wb, 0.1), in_ = pL.y, T = pL.x; sN = vec3(vec2(-kD.y, kD.x) * (v - 0.35) * 0.9, 0.80); chr(vec2(x * 0.62, y * 0.95), (0.45 + 0.40 * pL.z) * (1.0 - in_) * pOn(X, 1.0, 0.3));
    // (The edge: white in the middle of it; it breathes a little, slowly. Pressed, all of it is at the tip.)
    float d = v * (wa + wb), ed = pOn(d, 0.95 + 0.25 * kOpt, 0.10), br = 0.86 + 0.14 * sin(1.6 * T + 0.35 * x), wh = mix(1.0 - 0.45 * X, 1.9 * exp(-0.30 * x), in_); sE = max(sE, heat(ed * br * (0.62 + 0.55 * wh)) * ed * min(1.15 * wh + 0.12, 1.2)); return e;
}
// A piece of char with an ember shut in it.
float coal(vec2 l) { float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.10 * kOpt), X = l.x / L, u = fxSat(X / 0.55), w = W * u * (1.6 - 0.6 * u) * sqrt(fxSat((1.0 - X) / 0.35)) * (0.94 + 0.10 * sin(3.7 * l.x + l.y)), e = pTip(min((w - abs(l.y)) * 0.88, min(l.x, L - l.x)), l.x); if (e < -0.6) return e; float v = l.y / max(w, 0.1); kBar(v, vec2(-kD.y, kD.x), kD, 0.35 * (X - 0.5)); chr(l * 0.55 + 3.0, 0.45 + 0.20 * pL.z); float co = pOn(abs(v + 0.16 * sin(1.1 * l.x + 0.6)), 0.24 + 0.08 * kOpt, 0.05) * pOn(X, 0.06, 0.25) * pOn(X, 0.92, 0.6); sE = max(sE, heat(0.55 + 0.35 * pL.z) * co); return e; }
float sPart(vec2 p, int s)
{
    if (s < 1) { float e = kHoop(p); if (e > -0.6) { vec2 v = p - pR.xy; float a = atan2(v.y, v.x), k = (length(v) - pR.z) / pR.w, q = (a - pQ.z) / 6.2831853; q = fract(q); chr(vec2(a * pR.z * 0.62, k * 1.2), 0.5); if (pR.w > 0.9) { float li = pOn(abs(k + 0.18 * sin(6.0 * a)), 0.34, 0.06), on = max(exp(-5.0 * q), pOn(q, 0.985, 1.0)); sE = max(sE, heat(0.36 + 0.70 * on) * li * (0.55 + 0.70 * on)); } } return e; }
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI == 2) return coal(l); if (kI > 0) return blade(l);
    float e = kSliver(l); if (e > -0.6) { chr(l * 0.8, 0.3); sE = max(sE, heat(0.7) * pOn(kV, 0.36, 0.08)); } return e;
}
void kUnder(vec2 p) { vec4 b = pB0; if (b.w > 8.0 && kOwn(pW0.y) == 1) { vec2 l = pLoc(p, b, 0.0); float d = length(vec2(l.x - clamp(l.x, 0.0, b.w), l.y + 1.0)); pLay(vec3(1.0, 0.25, 0.03), 0.22 * exp(-d * d / 9.0) * mix(1.0, exp(-0.2 * max(l.x, 0.0)) * 2.2, pL.y)); } }
// Ash that comes off it.
void kOver(vec2 p)
{
    vec4 b = pB0; if (b.w > 20.0) { vec2 d = vec2(cos(b.z), sin(b.z)), n = vec2(-d.y, d.x); FX_LOOP for (int i = 0; i < 6; i++) { float f = float(i), h = fxH1(f * 4.3 + 2.0), q = fract(0.23 * pL.x + f * 0.382); vec2 g = q < 0.5 ? mix(fxV2(0.0), pF0.zw, q * 2.0) : mix(pF0.zw, pF1.xy, q * 2.0 - 1.0), c = b.xy + d * b.w * (0.35 + 0.6 * h) + n * 1.2 + g * 1.1 + vec2(1.4 * sin(3.0 * q + f), 2.0 * q), v = p - c; float a = f + 3.0 * q, m = max(abs(v.x * cos(a) + v.y * sin(a)) * 0.8, abs(v.y * cos(a) - v.x * sin(a)) * 1.7); pLay(mix(vec3(0.20, 0.19, 0.18), heat(0.4), pOn(q, 0.22, 0.0)), 0.95 * pOn(q, 0.0, 0.08) * pOn(q, 1.0, 0.6) * pOn(m, 0.62 + 0.2 * kOpt, 0.30)); } }
}
`},37401(e,t,i){i.d(t,{P:()=>a});let a=`
// The Hogyoku, as what it does: a thin pale frame round a hollow that has no floor, and one light shut up in it. It is not finished, its pieces hang a hair apart. The moment you want something they close, and the light is at the point, where you want it.
vec2 pkLine() { return vec2(-1.0, -0.6); }
// Which sliver a place is in: x its number, y how far the nearest cut is (px), z that cut's own chance.
vec3 hCut(vec2 l, float len, int i) { float n = 0.0, d = 99.0, h = 0.0; if (len < 13.0) return vec3(float(i) * 3.0, 99.0, 0.5); FX_LOOP for (int j = 0; j < 4; j++) { float f = float(j), c = len * (0.235 + 0.195 * f + (i == 0 ? 0.0 : 0.04 * float(i))), k = (j == 0 || j == 2 ? 0.62 : -0.78) + 0.15 * f, e = (l.x + k * l.y - c) / sqrt(1.0 + k * k); if (e > 0.0) n = f + 1.0; if (abs(e) < abs(d)) { d = e; h = fract(0.37 * f + 0.21); } } return vec3(n + 5.0 * float(i), abs(d), h); }
// How open it stands: it breathes, each sliver in its own time, and shuts when it is wanted.
float hOpen(float n) { return (1.0 - 0.94 * fxSat(pL.z + 0.6 * pL.y)) * (0.62 + 0.38 * sin(1.35 * pL.x + 2.4 * n)); }
float hProf(float u) { float a = u / 0.70, b = fxSat((u - 0.70) / 0.30); return u < 0.70 ? a * (0.42 + 0.58 * a * (1.4 - 0.4 * a)) : 1.0 - b * (0.55 + 0.45 * b); }
float hOff(float n, float len) { return len < 13.0 ? 0.0 : (fxH1(n * 7.3 + 2.0) - 0.5) * 0.85 * hOpen(n); }
float pkD(vec2 l, float len, float wid, int i) { vec3 c = hCut(l, len, i); float y = l.y - hOff(c.x, len), u = l.x / max(len, 0.01), w = 0.5 * wid * hProf(clamp(u, 0.0, 1.0)), w2 = 0.5 * wid * hProf(clamp(u + 0.02, 0.0, 1.0)), s = (w2 - w) / (0.02 * max(len, 0.01)), d = (w - abs(y)) / sqrt(1.0 + s * s); d = min(d, len - l.x); if (l.x < 0.0) d = -length(l * vec2(1.9, 1.2)); return pTip(d, l.x); }
// As small as a normal cursor its frame is a little brighter (1), so that it is not lost on the dark; from three times that on it is as it is (0).
vec3 hSee(vec3 c, float px) { float o = pOn(px, 0.135, 0.34) * (1.0 - 0.6 * pL.y); return c * (1.0 + 0.75 * o) + vec3(0.050, 0.042, 0.105) * o; }
// Its light: q how deep in it (1 the white heart).
vec3 hLight(float q) { q = fxSat(q); vec3 a = mix(vec3(0.004, 0.0025, 0.016), vec3(0.060, 0.022, 0.36), pOn(q, 0.0, 0.36)); a = mix(a, vec3(0.42, 0.20, 1.35), pOn(q, 0.28, 0.66)); return mix(a, vec3(1.75, 1.60, 2.0), pOn(q, 0.60, 0.98)); }
void pkMatter(vec2 l, float len, float wid, int i, vec4 b, float e, float px)
{
    float m = pOn(e, -0.5 * px, 0.5 * px); if (m <= 0.0) return; vec3 ct = hCut(l, len, i); float n = ct.x, op = hOpen(n), T = pL.x, wa = fxSat(pL.z + 0.5 * pL.y), y = l.y - hOff(n, len), u = l.x / len, w = 0.5 * wid * hProf(fxSat(u)), r1 = fxH1(n * 3.1 + 1.0), si = y > 0.0 ? 1.0 : -1.0, r2 = fxH1(n * 5.9 + 3.0 * si + 7.0); vec2 d = vec2(cos(b.z), sin(b.z)), nn = vec2(-d.y, d.x) * si;
    float big = len < 13.0 ? 0.0 : 1.0, rw = min(mix(0.52, 0.80, big), 0.46 * w + 0.10), fr = pOn(e, rw + 0.12, rw - 0.12), fg = pG * (fxNz(vec2(10.0 * T, 6.0), 0.0) - 0.35 + 0.8 * pL.y), be = 0.5 + 0.5 * sin(1.7 * T) + 1.6 * fg;
    // The hollow: there is no floor to it. Far down something turns, slowly, and it never comes up to the glass.
    float xc = len * mix(0.60 + 0.05 * sin(0.8 * T), 0.33, wa), xx = l.x - xc, dp = 1.0 - fxSat((e - rw) / 1.4), m1 = fxNz(vec2(0.30 * l.x - 0.9 * T, 0.75 * y + 0.35 * T + 3.0 * float(i)), 0.0), m2 = fxNz(vec2(0.85 * l.x + 0.6 * T, 1.5 * y - 1.1 * T), 0.0), mi = 0.62 * m1 + 0.38 * m2, lx = xx > 0.0 ? 0.105 : 0.30 - 0.12 * wa;
    float ha = exp(-abs(xx) * lx - 0.42 * y * y / (0.10 + w * w * 0.40)), q = big > 0.5 ? ha * (0.36 + 0.10 * be + 0.20 * wa + 0.62 * (mi - 0.42)) : 0.36 + 0.24 * wa + 0.5 * (mi - 0.45);
    vec3 c = hLight(q + 0.22 * fg) + vec3(0.0010, 0.0008, 0.0032); c *= 1.0 - 0.72 * dp;
    // Its light: one point, white, no bigger than it has to be.
    if (big > 0.5) { float rr = (xx * xx * mix(0.16, 0.055, wa) + y * y) / (0.20 + 0.10 * be + 0.22 * wa + 0.35 * pL.y); c += vec3(1.55, 1.42, 1.9) * exp(-rr * 1.5) + vec3(0.28, 0.13, 0.95) * exp(-rr * 0.22) * 0.55; }
    // (The glass over it: one long cold gleam, and it slides as the blade turns.)
    float gy = y / max(w, 0.1) - 0.42 + 0.30 * sin(b.z * 3.0 + 0.5 * T); c += vec3(0.085, 0.090, 0.150) * pOn(abs(gy), 0.20, 0.10) * (1.0 - 0.6 * dp);
    // The frame: thin, pale, in pieces; each piece has turned a hair its own way until it is wanted.
    vec3 M = normalize(vec3(nn * (0.80 + 0.12 * (r2 - 0.5)) + d * 0.70 * (r1 - 0.5) * (0.25 + op), 0.62)); float li = max(dot(M, normalize(pSun)), 0.0), en = pRoom(reflect(vec3(0.0, 0.0, -1.0), M)), gr = fxNz(vec2(l.x * 0.7, l.y * 8.0), 0.0), gl = fract(0.12 * T + 0.17 * float(i)) * 3.6 - 0.5 - u; vec3 st = vec3(0.034, 0.033, 0.058) + vec3(0.60, 0.61, 0.74) * (0.78 * li * li + 0.55 * en) * (0.84 + 0.32 * gr) + vec3(0.16, 0.08, 0.46) * (0.20 + 0.60 * wa) * ha * (1.0 - 0.6 * li) + vec3(1.1, 0.95, 1.6) * wa * pOn(u, 0.42, 0.0) * 0.9;
    st += vec3(0.62, 0.63, 0.72) * pOn(e, 0.36, 0.04) * (0.10 + 0.90 * li) + vec3(1.0, 1.0, 1.1) * exp(-gl * gl * 70.0) * (0.15 + 0.85 * li); st *= 0.55 + 0.45 * pOn(e, rw + 0.02, rw - 0.34);
    // Where two pieces meet: a cut one can look into.
    float hw = 0.05 + 0.40 * op, gp = pOn(ct.y, hw + 0.09, hw - 0.07); st = mix(st, vec3(0.0010, 0.0008, 0.0030) + hLight(0.62 * ha), gp * fxSat(0.35 + 1.2 * op)); c = mix(c, st, fr); pLay(hSee(c, px), m);
}
// Behind it hang three splinters that belong to it and have not found their place yet.
vec4 hSpl(int j) { vec2 a = pNo(j == 0 ? 1 : j == 1 ? 3 : 5), z = pNo(j == 0 ? 0 : j == 1 ? 2 : 4), v = a - z; float f = float(j), le = length(v), wa = fxSat(pL.z), L = (6.4 - 1.3 * f) * fxSat(le / 1.6); if (L < 0.8) return vec4(0.0, 0.0, 0.0, 0.0); float an = atan2(v.y, v.x) + 0.34 * sin(1.1 * pL.x + 2.1 * f) * (1.0 - wa); vec2 mi = a + vec2(-v.y, v.x) / le * (0.9 * sin(0.9 * pL.x + 2.6 * f) + (j == 1 ? -1.0 : 0.8)); return vec4(mi - 0.5 * L * vec2(cos(an), sin(an)), an, L); }
float hSw(int j) { return 1.55 - 0.22 * float(j); }
float pkTailD(vec2 p) { float o = -99.0; FX_LOOP for (int j = 0; j < 3; j++) { vec4 b = hSpl(j); if (b.w < 0.8) continue; o = max(o, pkD(pLoc(p, b, 0.0), b.w, hSw(j), j + 1)); } return o; }
void pkTail(vec2 p, float px) { FX_LOOP for (int j = 0; j < 3; j++) { vec4 b = hSpl(j); if (b.w < 0.8) continue; vec2 l = pLoc(p, b, 0.0); float e = pkD(l, b.w, hSw(j), j + 1); if (e > -1.0) pkMatter(l, b.w, hSw(j), j + 1, b, e, px); } }
// Its ring is the casing: five sides of the same glass, the light running round inside them.
float hPent(vec2 v, float R, float tu) { float a = atan2(v.y, v.x) - tu, w = 1.2566371; a -= w * floor(a / w + 0.5); return length(v) * cos(a) - R * 0.90; }
float pkRingD(vec2 p) { if (pR.z > 7.0 && pR.z * pQ.w > 0.3) return pR.w * 1.05 - abs(hPent(p - pR.xy, pR.z, 0.3142 + 0.16 * pQ.z)); return pRingD(p); }
void pkRing(vec2 p, float px)
{
    float e = pkRingD(p); if (e < -1.5) return; float m = pOn(e, -0.5 * px, 0.5 * px) * pQ.w; if (m <= 0.0) return; vec2 v = p - pR.xy; float a = atan2(v.y, v.x), T = pL.x, da = a - pQ.z; da -= 6.2831853 * floor(da / 6.2831853); float hot = exp(-da * 0.75), big = pR.z > 7.0 ? 1.0 : 0.0, th = pR.w, tu = 0.3142 + 0.16 * pQ.z, w = 1.2566371, k = (a - tu) / w + 0.5, id = floor(k), f = abs(fract(k) - 0.5), r = length(v), y = big > 0.5 ? hPent(v, pR.z, tu) / th : (r - pR.z) / th, h = fxNz(vec2(a * 2.6 - 1.9 * T, 5.0), 0.0);
    float an = tu + (id) * w; vec2 dd = big > 0.5 ? vec2(cos(an), sin(an)) : v / max(r, 0.01); vec3 N = normalize(vec3(dd * (y > 0.0 ? 0.62 : -0.62), 0.8)); float li = max(dot(N, normalize(pSun)), 0.0), en = pRoom(reflect(vec3(0.0, 0.0, -1.0), N)); vec3 c = hLight((big > 0.5 ? 0.02 : 0.40) + 0.40 * pG * (fxNz(vec2(8.0 * T, 2.0), 0.0) - 0.4) + 0.92 * hot * (1.0 - 0.5 * y * y) + 0.30 * (h - 0.42)) + vec3(0.20, 0.21, 0.31) * en;
    if (big > 0.5) { float gp = pOn((0.5 - f) * w * pR.z, 0.34, 0.16); c = mix(c, hLight(0.35 + 0.5 * hot), 0.75 * gp); } float rm = pOn(e, 0.40, 0.20); c = mix(c, vec3(0.30, 0.30, 0.52) + vec3(0.72, 0.74, 0.92) * (0.80 * li + 0.35 * hot), rm * 0.80); pLay(hSee(c, px), m);
}
`},52733(e,t,i){i.d(t,{H:()=>a});let a=`
// Don't Hurry It, as what it asks: slowly. White ice without a flaw. Hurry, and it cracks; wait, and it is whole.
#define KP 10
#define KLINE vec3(0.0060, 0.0170, 0.0400)
#define KLA 0.85
#define COLD vec3(0.55, 0.80, 1.0)
// How cracked it is at q: hair lines that run on the further the more it is hurried (g).
float crk(vec2 q, float g) { if (g < 0.02) return 0.0; vec2 w = q * 0.42 + 0.22 * vec2(sin(1.3 * q.y), sin(1.7 * q.x)), i = floor(w), f = w - i - 0.5; float h = fxH1(dot(i, vec2(5.3, 9.1)) + 0.5), a = 3.14 * h, d = abs(f.x * cos(a) + f.y * sin(a) + 0.10 * sin(9.0 * f.y)), b = abs(dot(f, vec2(cos(a + 1.1), sin(a + 1.1)))) + 0.6 * step(0.0, dot(f, vec2(cos(a), sin(a)))); return pOn(min(d, b), 0.055 + 0.05 * kOpt, 0.010) * pOn(g * 1.5 - 0.6 * fxH1(h * 31.0), 0.0, 0.25); }
float hurry_() { return fxSat(max(1.5 * pL.w - 0.12, pL.y)); }
float blade(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.22 * kOpt), x = l.x, X = x / L, u = fxSat(X / 0.46), w = W * u * (1.62 - 0.62 * u) * (1.0 - 0.55 * pOn(X, 0.60, 1.0)), y = l.y, e = pTip(min((w - abs(y)) * 0.90, min(x + 0.05, (L - x) * 0.8 + 0.6 * (w - abs(y)) * step(0.0, y))), x); if (e < -0.6) return e;
    // (Three ground faces that meet along a line; the inside is milk, the rim clear.)
    float v = y / max(w, 0.1), k = v - 0.18 - 0.25 * sin(2.6 * X), fa = pOn(k, -0.03, 0.03), fb = pOn(v, -0.60, -0.66); vec2 n = vec2(-kD.y, kD.x); float cr = crk(l, hurry_()); sN = vec3(n * mix(mix(-0.12, 0.60, fa), -0.66, fb) + kD * 0.06 + cr * 0.4 * n, 0.78); float ve = kN(vec2(0.16 * x + 3.0, 1.9 * v + 0.10 * x)), vf = kN(vec2(0.55 * x, 3.4 * v + 2.0)), mi = fxSat(0.30 + 0.95 * ve - 0.45 * abs(v) + 0.25 * vf), bu = pOn(kN(vec2(2.4 * x, 5.0 * v)), 0.74, 0.86) * (1.0 - abs(v)); kIs(mix(vec3(0.115, 0.30, 0.55), vec3(0.95, 0.98, 1.0), fxSat(mi * (0.70 + 0.50 * fa - 0.42 * fb) - 0.10 + 0.20 * fa - 0.16 * fb + 0.40 * kOpt)), 0.0, 0.03); float ri = pOn(e, 0.50, 0.12), li = pOn(abs(k), 0.055, 0.0); sE = COLD * (0.03 + 0.12 * pL.z + 0.12 * mi) + vec3(0.62, 0.76, 0.88) * (0.62 * ri + 0.50 * li + 0.30 * bu); sC = mix(sC, vec3(0.10, 0.26, 0.46), 0.85 * cr); sE *= 1.0 - 0.8 * cr; return e;
}
// A sheet: many-sided, grown outward in ferns; thinner to its rim.
float sheet(vec2 p)
{
    float R = pR.z * pQ.w; if (R < 1.0) return -99.0; vec2 v = p - pR.xy, w0 = v; if (pB0.w > 20.0 && pR.x < 20.0) { vec2 d = vec2(cos(pB0.z), sin(pB0.z)), g = p - pB0.xy - d * 15.5; v = vec2(dot(g, d) / 1.34, dot(g, vec2(-d.y, d.x)) * 1.16); w0 = g; } float r = length(v), a = atan2(v.y, v.x), k = a * 7.0 / 6.2831853 + 0.35, i = floor(k), f = k - i - 0.5; i -= 7.0 * floor(i / 7.0); float h = fxH1(i + 4.7), s = R * (0.80 + 0.20 * h) * 0.93 / cos(f * 0.8976), e = (s - r) * 0.92; if (e < -0.6) return e; float q = r / s;
    // (Ferns: along each side's middle a stem, from it barbs.)
    float st = abs(f) * r * 0.8976, ba = pOn(abs(fract((r - 1.25 * st) / 1.55) - 0.5), 0.17 + 0.10 * kOpt, 0.03) * pOn(st, 2.8, 0.4), fe = max(pOn(st, 0.34 + 0.18 * kOpt, 0.08), 0.75 * ba) * pOn(r, 1.0, 3.0) * pOn(q, 1.0, 0.85), cr = crk(w0 + 7.0, hurry_()), ri = pOn(e, 0.62, 0.15); vec2 o = v / max(r, 0.01); sN = vec3(o * 0.35 * ri + 0.10 * vec2(h - 0.5, 0.5 - h), 0.94); kIs(mix(vec3(0.40, 0.62, 0.86), vec3(0.94, 0.98, 1.0), max(fe, ri)), 0.0, 0.06); sE = COLD * (0.10 + 0.32 * fe + 0.40 * ri); sP.z = mix(0.42, 0.97, max(max(fe, ri), cr)); sP.w = 0.4; sC = mix(sC, vec3(0.08, 0.22, 0.42), 0.8 * cr); sE *= 1.0 - 0.8 * cr; return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) return pR.w > 2.5 ? sheet(p) : -99.0; if (s == 1) { if (pR.w > 2.5) return -99.0; float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.86, 0.93, 1.0), 0.0, 0.05); sE = COLD * 0.18; } return e; }
    int i = 9 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return blade(l);
    float e = kSliver(l); if (e > -0.6) { kIs(vec3(0.90, 0.95, 1.0), 0.0, 0.05); sE = COLD * 0.18; } return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},1779(e,t,i){i.d(t,{S:()=>o,r:()=>a});let a=`
// == What every living pack after the first three shares: what a place is made of, the light on it, and the three passes that draw it. ==
// The place one looks at: sN the way it faces, sC its colour, sE what it gives off itself, sP: how much of a metal, how rough, how solid, whether it has a dark line of its own. kOpt: how small it is drawn (1: at its real size, some 18 px long), kPx: a pixel.
FX_VAR vec3 sN; FX_VAR vec3 sC; FX_VAR vec3 sE; FX_VAR vec4 sP; FX_VAR float kOpt; FX_VAR float kPx;
void kIs(vec3 c, float metal, float rough) { sC = c; sE = fxV3(0.0); sP = vec4(metal, rough, 1.0, 1.0); }
// A round bar seen from the side: v across it (-1..1), n the way across, d along; e: how it is tipped along itself.
void kBar(float v, vec2 n, vec2 d, float e) { v = clamp(v, -1.0, 1.0); sN = vec3(n * v * 0.96 + d * e, sqrt(max(1.0 - 0.92 * v * v, 0.05))); }
// Which of the pack's own pieces a blade is (packs.ts OWN, OWN2, OWN3, told by its bow); 0: a plain bar.
int kOwn(float bow) { bow = abs(bow); return bow > 0.003 && bow < 0.021 ? int(floor(bow / 0.006 + 0.5)) : 0; }
// Blade i at p: x along it from its tip, y across. kD: its way back, kS: its length and width, kI: which piece, kV: how far across (0 middle .. 1 edge).
FX_VAR vec2 kD; FX_VAR vec2 kS; FX_VAR int kI; FX_VAR float kV;
vec2 kOf(vec2 p, int i) { vec4 b = pBl(i); vec2 w = pWi(i); kI = kOwn(w.y); kD = vec2(cos(b.z), sin(b.z)); kS = vec2(b.w, w.x); if (b.w < 0.8) return vec2(-999.0, 0.0); return pLoc(p, b, kI > 0 ? 0.0 : w.y); }
bool kFar(vec2 l, float m) { return abs(l.y) > 0.5 * kS.y + m || l.x < -m || l.x > kS.x + m; }
// A plain bar: a slim sliver with two ground faces, sharp in front, a little slimmer behind. For what has to be drawn with little: a cross, a sign, a beam.
float kSliver(vec2 l)
{
    float L = kS.x, W = kS.y, x = l.x, th = 1.0 + 0.30 * kOpt, a = clamp(0.95 * W, 0.8, 0.45 * L), u = fxSat(x / a), w = 0.5 * W * th * (0.10 + 0.90 * u * (1.6 - 0.6 * u)) * mix(1.0, 0.62, fxSat((x - a) / max(L - a, 0.1))), y = abs(l.y), e = min((w - y) * 0.90, min(L - x + 0.25 * (w - y), x + 0.05));
    if (x < 0.0) e = min(e, -length(l * vec2(1.6, 1.2))); kV = fxSat(y / max(w, 0.1)); sN = vec3(vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0) * mix(0.15, 0.66, pOn(kV, 0.05, 0.30)), 0.78); return pTip(e, x);
}
// The ring as a round bar.
float kHoop(vec2 p) { float e = pRingD(p); if (e > -0.6) { vec2 v = normalize(p - pR.xy + vec2(0.0001, 0.0)); kV = fxSat(abs(length(p - pR.xy) - pR.z) / pR.w); kBar((length(p - pR.xy) - pR.z) / pR.w, v, vec2(-v.y, v.x), 0.0); } return e; }
float kN(vec2 p) { return fxNz(p, 0.0); }
// Light: the sun up left, the room it mirrors (pRoom), and what it gives off.
vec3 kLit()
{
    vec3 N = normalize(sN), S = normalize(pSun); float w = dot(N, S), li = max(w, 0.0), en = pRoom(reflect(vec3(0.0, 0.0, -1.0), N)), gl = 1.0 - sP.y, fr = pow(1.0 - fxSat(N.z), 4.0), sp = pow(max(dot(N, normalize(S + vec3(0.0, 0.0, 1.0))), 0.0), mix(6.0, 80.0, gl * gl)) * mix(0.10, 1.3, gl * gl);
    // (Without the Photosensitive Guard: what burns in it flares, and pressed it goes white.)
    float fl = pG * (1.5 * max(fxNz(vec2(9.0 * pL.x, 3.0), 0.0) - 0.42, 0.0) + 1.1 * pL.y); sE = sE * (1.0 + 1.4 * fl) + fxV3(pG * pL.y * (0.04 + 1.6 * pow(fxSat(dot(N, vec3(-0.30, 0.62, 0.725))), 9.0) + 0.5 * fr));
    return mix(sC * (0.16 + 0.20 * fxSat(0.5 + 0.5 * w) + 0.80 * li) + fxV3(en * (0.05 + 0.55 * fr) * gl + 0.55 * sp), sC * (0.14 + 0.34 * li + en * mix(0.45, 1.45, gl) + sp), sP.x) + sE;
}
`,o=`
#ifndef KLW
#define KLW 1.05
#endif
#ifndef KLA
#define KLA 0.94
#endif
void pDraw(vec2 p, float px)
{
    // Three times over its parts: the shadow it casts on the page, the thin dark line round all of it, and then what it is.
    pC = fxV3(0.0); pA = 0.0; float o = -99.0; kOpt = pOn(px, 0.135, 0.34); kPx = px;
    FX_LOOP for (int m = 0; m < 3 * KP; m++)
    {
        int k = m / KP, s = m - KP * k; if (s == 0) { if (k == 1) pLay(fxV3(0.0), 0.46 * pOn(o, -2.6, 0.8)); if (k == 2) { pLay(KLINE, KLA * pOn(o, -KLW, 0.5 - KLW)); kUnder(p); if (o < -1.6) break; } o = -99.0; }
        pTi = k == 0 ? 0.0 : 1.0; float e = sPart(k == 0 ? p - vec2(1.0, -1.6) : p, s); o = max(o, e); if (k < 2 || e < -0.6) continue;
        if (sP.w > 0.01) pLay(KLINE, 0.80 * sP.w * pOn(e, -0.50, -0.10)); if (e > -0.5 * px) pLay(kLit() * (1.0 + 0.25 * kOpt), sP.z * pOn(e, -0.5 * px, 0.5 * px));
    }
    kOver(p);
}
`},2937(e,t,i){i.d(t,{R:()=>a});let a=`
// Ten Years Later, as what it does: it goes on ahead, to light the way. Black blades, thin as wings, a violet that is only seen at a slant; and a small light.
#define KP 10
#define KLINE mix(vec3(0.030, 0.018, 0.060), vec3(0.16, 0.11, 0.30), kOpt)
#define KLA 0.72
#define KLW 0.66
#define LAMP vec3(1.0, 0.74, 0.34)
// A wing: broad towards its free end, a point there, veins from its foot; x from the free end.
float wing(vec2 l, float lo)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.16 * kOpt), X = 1.0 - l.x / L, u = fxSat(X), vy = l.y / W, w = W * (0.09 * (1.0 - u) + pow(u, 0.95) * pow(fxSat(1.0 - u), 0.62) * 1.95), sc = 0.20 * W * pOn(X, 0.45, 0.9) * (0.5 + 0.5 * cos(25.0 * X)), y = l.y, e = min((w - sc * step(0.0, y) - abs(y)) * 0.86, min(l.x, L - l.x)); if (e < -0.6) return e;
    // (Veins fan out from its foot; between two of them it is hollow, so each field takes the light its own way.)
    float v = y / max(w, 0.1), fa = 2.6 * v + 0.35 * X, fi = fract(fa + 0.5) - 0.5, ve = pOn(abs(fi) * w * 0.77, 0.14 + 0.10 * kOpt, 0.02) * pOn(X, 0.06, 0.2) * pOn(X, 1.0, 0.85), ri = pOn(e, 0.42 + 0.14 * kOpt, 0.10), T = pL.x, tl = 0.55 * fi + 0.30 * v + 0.22 * sin(0.8 * T + 2.6 * X + 1.7 * lo) - 0.12, sh = exp(-tl * tl * 52.0) * pOn(X, 0.05, 0.55), hu = fxSat(0.5 + 1.6 * tl + 0.35 * X); vec2 n = vec2(-kD.y, kD.x);
    sN = vec3(n * (0.50 * fi + 0.32 * v) - kD * 0.16, 0.82); kIs(fxV3(0.0030), 0.0, 0.10); sE = mix(vec3(0.34, 0.040, 0.60), vec3(0.045, 0.13, 0.72), hu) * sh * (0.40 + 0.25 * pL.z) + vec3(0.50, 0.36, 0.95) * (0.30 * ri * (0.25 + 0.75 * pOn(X, 0.2, 0.9)) + 0.025 * ve); sC = mix(sC, fxV3(0.0010), ve);
    // (Two pale marks near the tip, seen through the scales.)
    vec2 m = vec2((X - (lo > 0.5 ? 0.64 : 0.70)) * L, y - 0.05 * W); float mk = pOn(length(m * vec2(0.50, 1.0)), 0.30 * W, 0.08 * W); sE += vec3(0.86, 0.50, 0.92) * mk * 0.42 * (1.0 - ve); return e;
}
float lamp(vec2 p) { float R = pR.z * pQ.w * (1.0 + 0.10 * kOpt); if (R < 0.4) return -99.0; vec2 v = p - pR.xy; float e = R - length(v); if (e < -0.6) return e; sN = vec3(v / R * 0.6, 0.8); kIs(LAMP * 0.4, 0.0, 0.1); sE = mix(LAMP, vec3(1.0, 0.96, 0.84), pOn(e, 0.1, 0.9)) * 1.05; sP.w = 0.0; return e; }
float sPart(vec2 p, int s)
{
    if (s == 0) { if (pR.w > 2.5) return -99.0; float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.020, 0.014, 0.034), 0.0, 0.10); sE = vec3(0.34, 0.16, 0.95) * pOn(kV, 0.50, 0.95) * 0.6; } return e; }
    if (s == 9) return pR.w > 2.5 ? lamp(p) : -99.0;
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return wing(l, kI == 2 ? 1.0 : 0.0);
    float e = kSliver(l); if (e > -0.6) { kIs(vec3(0.020, 0.014, 0.034), 0.0, 0.10); sE = vec3(0.34, 0.16, 0.95) * pOn(kV, 0.50, 0.95) * 0.6; } return e;
}
void kUnder(vec2 p) { if (pR.w > 2.5 && pQ.w > 0.02) { float d = length(p - pR.xy) / 5.2; pLay(LAMP, pQ.w * (0.42 + 0.06 * sin(2.1 * pL.x)) * exp(-d * d * 1.6)); } }
void kOver(vec2 p) {}
`},72803(e,t,i){i.d(t,{l:()=>a});let a=`
// Already Measured, as what it does: it is finished before one has said a word. A needle, a thread that follows it, stitches.
#define KP 11
#define KLINE vec3(0.0030, 0.0012, 0.0026)
#define SILK_ vec3(0.86, 0.10, 0.36)
// A needle: polished to a point, flat behind, with its eye.
float needle(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.55 * kOpt), x = l.x, X = x / L, y = abs(l.y), u = fxSat(X / 0.5), w = W * (0.05 + 0.80 * u * (1.4 - 0.4 * u)) + 0.35 * W * pOn(X, 0.72, 0.86); w *= sqrt(fxSat((1.0 - X) / 0.05)); float ho = min(0.40 * W + 0.10 - y, min(X - 0.80, 0.955 - X) * L), e = pTip(min(min((w - y) * 0.92, min(x + 0.05, L - x)), -ho), x); if (e < -0.6) return e; float v = l.y / max(w, 0.1); kBar(ho > -0.55 ? (y - 0.7 * W) / (0.35 * W) * sign(l.y) : v, vec2(-kD.y, kD.x), kD, 0.0); kIs(mix(vec3(0.66, 0.68, 0.73), vec3(0.98, 0.98, 1.0), 0.5 + 0.5 * v), 1.0, 0.07); return e;
}
// Thread: two strands laid round each other. v across (-1..1), s along, n the way across.
void yarn(float v, float s, vec2 n, vec2 d) { float q = fract(s * 0.62 + 0.42 * v), m = abs(q - 0.5) * 2.0; kBar(v, n, d, (q - 0.5) * 0.9); kIs(SILK_ * mix(1.0, 0.42, pOn(m, 0.70, 1.0) * (1.0 - 0.5 * kOpt)), 0.0, 0.34); sE = SILK_ * (0.06 + 0.10 * pL.z); }
// A stitch: a short piece of it that comes out of the page and goes in again, a small hole at either end.
float stitch(vec2 l) { float L = kS.x, W = 0.5 * kS.y * (0.62 + 0.24 * kOpt), X = fxSat(l.x / L), a = clamp(l.x, W, max(L - W, W)); float r = length(vec2(l.x - a, l.y)), e = W * (0.72 + 0.28 * sqrt(max(4.0 * X * (1.0 - X), 0.0))) - r; if (e < -0.6) return e; yarn(clamp(l.y / W, -1.0, 1.0), l.x, vec2(-kD.y, kD.x), kD); sN = normalize(sN + vec3(kD * (X - 0.5) * 1.1, 0.0)); return e; }
float sPart(vec2 p, int s)
{
    if (s == 0) { float e = kHoop(p); if (e > -0.6) { vec2 v = normalize(p - pR.xy + vec2(0.0001, 0.0)); yarn(clamp((length(p - pR.xy) - pR.z) / pR.w, -1.0, 1.0), atan2(v.y, v.x) * pR.z, v, vec2(-v.y, v.x)); } return e; }
    if (s == 1 || s == 10)
    {
        // The thread: through the eye, then wherever the air has it. (Its first piece lies over the needle, the rest under it.)
        if (abs(pNo(0).x) + abs(pNo(0).y) < 3.0 || length(pNo(2) - pNo(0)) < 1.0) return -99.0; float w = 0.42 + 0.30 * kOpt, e = -99.0, ss = 0.0; vec2 d = vec2(1.0, 0.0), q0 = fxV2(0.0); vec2 bk = vec2(cos(pB0.z), sin(pB0.z)); int n = s == 10 ? 1 : 15;
        FX_LOOP for (int j = 0; j < 15; j++) { if (j >= n) break; float t0 = float(j) / 3.0, t1 = float(j + 1) / 3.0; int k = j / 3; vec2 a = pNo(k), b = pNo(k + 1), m0 = (k > 0 ? b - pNo(k - 1) : (b - a) * 2.0) * 0.5, m1 = (k < 4 ? pNo(k + 2) - a : (b - a) * 2.0) * 0.5; float f0 = t0 - float(k), f1 = t1 - float(k); vec2 A0 = mix(a, b, f0 * f0 * (3.0 - 2.0 * f0)) + m0 * f0 * (1.0 - f0) * (1.0 - f0) - m1 * f0 * f0 * (1.0 - f0), B0 = mix(a, b, f1 * f1 * (3.0 - 2.0 * f1)) + m0 * f1 * (1.0 - f1) * (1.0 - f1) - m1 * f1 * f1 * (1.0 - f1), of = -bk * 3.4; if (s == 10) { B0 = A0 + of; A0 += of * 1.12 + vec2(-bk.y, bk.x) * 0.9; } else { A0 += of; B0 += of; } vec2 v = B0 - A0, q = p - A0; float u = fxSat(dot(q, v) / max(dot(v, v), 0.001)), c = w * (1.0 - 0.45 * pOn(t0, 4.2, 5.0)) - length(q - v * u); if (c > e) { e = c; d = normalize(v + vec2(0.0001, 0.0)); q0 = q - v * u; ss = (t0 + u * 0.333) * 3.7; } }
        if (e < -0.6) return e; vec2 nn = vec2(-d.y, d.x); yarn(clamp(dot(q0, nn) / w, -1.0, 1.0), ss, nn, d); return e;
    }
    int i = 9 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI == 2) return stitch(l); if (kI > 0) return needle(l);
    float e = kSliver(l); if (e > -0.6) yarn(clamp(l.y / max(0.5 * kS.y, 0.1), -1.0, 1.0), l.x, vec2(-kD.y, kD.x), kD); return e;
}
void kUnder(vec2 p)
{
    // The holes it has been drawn through.
    FX_LOOP for (int i = 0; i < 8; i++) { vec4 b = pBl(i); if (b.w > 0.8 && kOwn(pWi(i).y) == 2) { vec2 d = vec2(cos(b.z), sin(b.z)), a = p - b.xy, c = a - d * b.w; float h = min(length(a), length(c)); pLay(vec3(0.004, 0.003, 0.004), 0.85 * pOn(h, 0.95 + 0.2 * kOpt, 0.55)); } }
}
void kOver(vec2 p) {}
`},83035(e,t,i){i.d(t,{X:()=>a});let a=`
// He Who Gives Names, as what he does: one stroke, and it is said. A brush, wet to the tip; ink that is blacker than black, and shines while it is wet.
#define KP 9
#define KLINE mix(vec3(0.62, 0.59, 0.52), vec3(0.92, 0.89, 0.81), kOpt)
#define KLA (0.86 + 0.10 * kOpt)
#define KLW (0.62 + 0.22 * kOpt)
void ink() { kIs(vec3(0.0030, 0.0030, 0.0042), 0.0, 0.035); sP.w = 0.0; }
float brush(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.16 * kOpt), g = L / 31.0, x = l.x / g, y = abs(l.y), u = fxSat(x / 7.4), w = x < 11.0 ? W * u * (1.55 - 0.55 * u) * (1.0 - 0.20 * pOn(x, 8.0, 11.0)) : W * mix(0.72, 0.56, pOn(x, 11.0, 15.0)) * (1.0 + 0.16 * pOn(x, 26.0, 30.0)), tip = sin(0.9 * x) * 0.10 * W * (1.0 - u), e = pTip(min((w - abs(l.y + tip)) * 0.9, min(l.x + 0.05, L - l.x + 0.3 * (w - y) - 0.2)), l.x); if (e < -0.6) return e; float v = l.y / max(w, 0.1); vec2 n = vec2(-kD.y, kD.x); kBar(v, n, kD, 0.0);
    if (x < 11.0) { float hr = kN(vec2(x * 0.22, 3.2 * v + 5.0)); ink(); sN = normalize(sN + vec3(n * (hr - 0.5) * 0.9, 0.0)); float dry = pOn(x + 2.5 * hr, 8.6, 11.0); sC = mix(sC, vec3(0.62, 0.58, 0.50) * (0.5 + 0.7 * hr), dry); sP.y = mix(0.08, 0.8, dry); return e; }
    // (Horn where the hair is bound; then a stem of white bamboo with its joints, a black end.)
    float b1 = pOn(x, 13.6, 13.4), jo = pOn(abs(fract((x - 13.5) / 6.2) - 0.5), 0.46, 0.49), en = pOn(x, 28.6, 28.8); kIs(mix(vec3(0.93, 0.90, 0.82), vec3(0.018, 0.016, 0.018), max(b1, en)), 0.0, 0.16); sC *= 1.0 - 0.55 * jo * (1.0 - en); if (abs(x - 13.4) < 0.45 || abs(x - 28.5) < 0.4) { sC = vec3(0.95, 0.72, 0.36); sP.x = 1.0; } sP.w = 0.6; return e;
}
// A drop that flies: round in front, its thread behind it.
float drop(vec2 l) { float L = kS.x, W = 0.5 * kS.y, x = l.x, r = min(W, 0.45 * L), u = fxSat((L - x) / max(L - r, 0.1)), w = x < r ? sqrt(max(r * r - (r - x) * (r - x), 0.0)) : r * u * sqrt(u) , e = min((w - abs(l.y)) * 0.9, min(x, L - x)); if (e < -0.6) return e; float v = l.y / max(w, 0.1), f = x < r ? (x - r) / r : 0.0; vec2 n = vec2(-kD.y, kD.x); sN = normalize(vec3(n * v * 0.95 + kD * f, sqrt(max(1.0 - 0.9 * v * v - f * f, 0.08)))); ink(); return e; }
// The stroke: he sets it down heavily, it thins, it runs dry, and one sees the hair of the brush in it.
float stroke(vec2 p)
{
    if (pQ.y < 0.06 || pQ.w < 0.1) return -99.0; vec2 v = p - pR.xy; float r = length(v), a = atan2(v.y, v.x) - pQ.x; a -= 6.2831853 * floor(a / 6.2831853); if (a > 0.5 * (6.2831853 + pQ.y)) a -= 6.2831853; float R = pR.z, s = a * R, S = pQ.y * R, u = fxSat(a / 5.5), hw = R * (0.22 - 0.13 * u) * (1.0 + 0.12 * sin(5.0 * a + 1.0)), c = r - R - 0.05 * R * sin(2.2 * a), k = c / max(hw, 0.1), e = min((hw - abs(c)) * 0.95, min(s + sqrt(max(hw * hw - c * c, 0.0)), S - s + 0.30 * hw * sin(7.0 * k))); if (e < -0.6) return e;
    float hr = kN(vec2(1.1 * a + 9.0, 4.2 * k + 3.0)), dry = pOn(u, 0.18, 0.95); if (e > 0.0 && hr < 0.62 * dry - 0.04) e = -0.62; ink(); vec2 o = v / max(r, 0.01); sN = normalize(vec3(o * (0.72 * k + (hr - 0.5) * 1.1) , 0.72)); sP.y = 0.04 + 0.30 * dry; return e;
}
// A stroke set down fast: sharp where it lands, full, then the hair parts and it runs out in streaks.
float dash(vec2 l) { float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.10 * kOpt), X = l.x / L, u = fxSat(X / 0.34), w = W * u * (1.6 - 0.6 * u) * (1.0 - 0.38 * pOn(X, 0.45, 1.0)), y = l.y - 0.10 * W * sin(5.0 * X), v = y / max(w, 0.1), st = sin(9.0 * v + 1.0) * 0.5 + 0.5 * sin(15.0 * v), e = pTip(min((w - abs(y)) * 0.9, min(l.x + 0.05, L * (0.90 + 0.10 * st) - l.x)), l.x); if (e < -0.6) return e; if (e > 0.0 && st < -0.35 && X > 0.62 + 0.10 * sin(7.0 * v)) e = -0.62; ink(); vec2 n = vec2(-kD.y, kD.x); sN = normalize(vec3(n * (0.75 * v + 0.22 * st * pOn(X, 0.2, 0.7)), 0.72)); return e; }
float sPart(vec2 p, int s)
{
    if (s < 1) { if (pR.w > 2.5) return stroke(p); float e = kHoop(p); if (e > -0.6) ink(); return e; }
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI == 3) return dash(l); if (kI == 2) return drop(l); if (kI > 0) return brush(l);
    float e = kSliver(l); if (e > -0.6) ink(); return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},43369(e,t,i){i.d(t,{L:()=>a});let a=`
// Where It Is Always Night, as what it is: nothing in it moves. A bare thorn of white stone, and the crescent that stays where it is.
#define KP 9
#define KLINE vec3(0.0016, 0.0020, 0.0040)
// A branch of quartz: it bends twice, two thorns stand off it; ground faces, light inside.
float thorn(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.26 * kOpt), x = l.x / L, k = fxSat(L / 26.0), y = l.y - k * (0.9 * sin(5.2 * x) * x + 0.35 * sin(13.0 * x) * x), u = fxSat(x / 0.9), w = W * (0.12 + 0.88 * u * (1.5 - 0.5 * u)) * (1.0 + 0.16 * sin(31.0 * x) * k), e = min((w - abs(y)) * 0.86, min(l.x + 0.1, L * (1.0 - x) + 0.5 * y)), sd = y < 0.0 ? -1.0 : 1.0;
    // (The thorns: straight, they lean forward.)
    vec2 a = vec2(l.x - 0.50 * L, y - 0.3 * W), b = vec2(l.x - 0.72 * L, -y - 0.3 * W); vec2 da = vec2(-0.60, 0.80), db = vec2(-0.52, 0.85); float la = 0.19 * L * (0.45 + 0.55 * k), lb = 0.13 * L * k, ta = dot(a, da), tb = dot(b, db), ea = min((W * 0.62 * (1.0 - fxSat(ta / la)) - abs(dot(a, vec2(0.80, 0.60)))) * 0.9, min(ta + 0.6, la - ta)), eb = min((W * 0.56 * (1.0 - fxSat(tb / lb)) - abs(dot(b, vec2(0.85, 0.52)))) * 0.9, min(tb + 0.6, lb - tb));
    if (la < 1.6) ea = -99.0; if (lb < 1.4) eb = -99.0; float m = max(ea, eb); e = pTip(e, l.x); float r = max(e, m); if (r < -0.6) return r;
    vec2 n = vec2(-kD.y, kD.x); float v = e > m ? y / max(w, 0.1) : (ea > eb ? dot(a, vec2(0.80, 0.60)) / W : dot(b, vec2(0.85, 0.52)) / W), fc = floor(l.x * 0.226 + 0.6 * sd) , h = fxH1(fc * 2.3 + sd); sN = vec3(n * (v > 0.15 ? 0.62 : v < -0.45 ? -0.66 : -0.08) + kD * (h - 0.5) * 0.45, 0.76); kIs(mix(vec3(0.70, 0.74, 0.82), vec3(0.98, 0.99, 1.0), 0.45 + 0.55 * h), 0.0, 0.10); sE = vec3(0.30, 0.36, 0.48) * (0.35 + 0.5 * pL.z * (1.0 - x)) * (1.0 - 0.5 * abs(v)); return r;
}
// The moon: a thin crescent, its horns the way pQ.z says; its seas; it shines.
float moon(vec2 p)
{
    float R = pR.z * pQ.w; if (R < 0.8) return -99.0; vec2 v = (p - pR.xy) / R, d = vec2(cos(pQ.z), sin(pQ.z)); float r = length(v); vec2 c = v - d * 0.33; float e = min(1.0 - r, length(c) - (0.845 - 0.05 * kOpt)) * R * 0.95; if (e < -0.6) return e;
    float se = kN(v * 4.6 + 7.0); sN = vec3(v * 0.30 - d * 0.25, 0.9); kIs(mix(vec3(0.30, 0.34, 0.42), vec3(0.72, 0.72, 0.70), pOn(se, 0.20, 0.75)), 0.0, 0.95); sE = sC * vec3(0.72, 0.76, 0.84) * (0.35 + 0.25 * pL.z) * (0.75 + 0.25 * pOn(length(c), 0.85, 1.1)); sP.w = 0.5; return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { if (pR.w > 2.5) return moon(p); float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.86, 0.89, 0.95), 0.2, 0.14); sE = vec3(0.10, 0.12, 0.16); } return e; }
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 6.0)) return -99.0; if (kI > 0) return thorn(l);
    float e = kSliver(l); if (e > -0.6) { kIs(vec3(0.90, 0.93, 0.98), 0.0, 0.10); sE = vec3(0.16, 0.19, 0.25); } return e;
}
void kUnder(vec2 p)
{
    // Its light on the page.
    if (pR.w > 2.5 && pQ.w > 0.02) { float r = length(p - pR.xy) / max(pR.z, 1.0); pLay(vec3(0.42, 0.50, 0.68), 0.10 * pQ.w * exp(-2.2 * r * r)); }
}
void kOver(vec2 p)
{
    // To load: sand, grain by grain, from the upper horn into the lower.
    if (pR.w > 2.5 && pB0.w < 0.5 && pR.z > 7.0) { float R = pR.z, T = pL.x; vec2 a = pR.xy + R * vec2(0.80, 0.42), v = p - a; if (abs(v.x) < 3.0 && v.y < 1.0 && v.y > -R * 1.35) { FX_LOOP for (int i = 0; i < 9; i++) { float f = float(i), h = fxH1(f * 5.1), q = fract(0.8 * T + f / 9.0 + 0.05 * h); vec2 g = vec2(-0.55 * q + (h - 0.5) * 0.9 * q, -R * 1.18 * q * q); float m = 0.42 + 0.25 * kOpt - length((v - g) * vec2(1.0, 0.62)); pLay(KLINE, 0.6 * pOn(m, -0.55, -0.05)); pLay(vec3(0.95, 0.93, 0.86), pOn(m, -0.10, 0.12)); } } }
}
`},6741(e,t,i){i.d(t,{T:()=>o,k:()=>a});let a=`
// The live pointer: what every pack shares. One unit is a CSS px, y up, (0, 0) the hot spot. The host moves everything (blades spring from shape to shape, the tail swings), the shader draws what is there at that moment.
// A blade: pB x y its tip, z the way back from it (radians), w its length; pW its width and how far it is bowed. The ring: pR middle, radius, thickness; pQ where it begins, how far round it goes, where its light is, how much of it there is.
// The tail: six points from the root out. pL: seconds, how far pressed, how much it wants (0 at rest .. 1 over something to press), how fast it moves (0..1).
FX_VAR vec3 pC; FX_VAR float pA;
FX_VAR vec4 pB0; FX_VAR vec4 pB1; FX_VAR vec4 pB2; FX_VAR vec4 pB3; FX_VAR vec4 pB4; FX_VAR vec4 pB5; FX_VAR vec4 pB6; FX_VAR vec4 pB7;
FX_VAR vec4 pW0; FX_VAR vec4 pW1; FX_VAR vec4 pW2; FX_VAR vec4 pW3; FX_VAR vec4 pR; FX_VAR vec4 pQ; FX_VAR vec4 pN0; FX_VAR vec4 pN1; FX_VAR vec4 pN2; FX_VAR vec4 pL;
// The air: where burning gas that left a place a third, two thirds, all of its life ago is now, seen from that place (px); how well it burns (1 at rest); how hard the tail rustles (0..1).
FX_VAR vec4 pF0; FX_VAR vec4 pF1;
// Without the Photosensitive Guard (1): what is hot in it flares as it would.
FX_VAR float pG;
// Outside a blade the dark line round it gets thinner to the tip, so that what is sharp ends sharp.
FX_VAR float pTi;
float pTip(float d, float x) { return d < 0.0 && pTi > 0.5 ? d * (1.0 + 1.5 * (1.0 - smoothstep(0.0, 8.0, x))) : d; }
#define pSun vec3(0.16, 0.80, 0.56)
vec4 pBl(int i) { if (i < 4) { if (i < 2) return i == 0 ? pB0 : pB1; return i == 2 ? pB2 : pB3; } if (i < 6) return i == 4 ? pB4 : pB5; return i == 6 ? pB6 : pB7; }
vec2 pWi(int i) { if (i < 2) return i == 0 ? pW0.xy : pW0.zw; if (i < 4) return i == 2 ? pW1.xy : pW1.zw; if (i < 6) return i == 4 ? pW2.xy : pW2.zw; return i == 6 ? pW3.xy : pW3.zw; }
vec2 pNo(int i) { if (i < 2) return i == 0 ? pN0.xy : pN0.zw; if (i < 4) return i == 2 ? pN1.xy : pN1.zw; return i == 4 ? pN2.xy : pN2.zw; }
void pLay(vec3 c, float m) { m = fxSat(m); pC = pC * (1.0 - m) + c * m; pA = m + pA * (1.0 - m); }
void pAdd(vec3 c, float m) { pC += c * max(m, 0.0) * pA; }
float pOn(float x, float a, float b) { return smoothstep(a, b, x); }
// Where p lies on blade b: x along it from the tip (px), y across.
vec2 pLoc(vec2 p, vec4 b, float bow) { vec2 d = vec2(cos(b.z), sin(b.z)), v = p - b.xy; float x = dot(v, d), u = clamp(x / max(b.w, 0.01), 0.0, 1.0); return vec2(x, dot(v, vec2(-d.y, d.x)) - bow * 4.0 * u * (1.0 - u) * b.w); }
// The room polished metal and glass mirror: dark, a tall window up left, a long lamp, a floor that takes a little light.
float pRoom(vec3 r) { float y = r.y * 0.94 + r.x * 0.34, x = r.x * 0.94 - r.y * 0.34; return 0.05 + 0.10 * pOn(y, -0.2, 0.9) + 1.15 * pOn(y, 0.38, 0.58) * pOn(y, 1.02, 0.86) * (0.55 + 0.45 * pOn(abs(x), 0.55, 0.15)) + 0.55 * exp(-pow((y + 0.42) / 0.07, 2.0)) + 0.10 * pOn(y, -0.6, -1.0); }
// How far inside the ring p is; and how much further round it lies (0..1; x).
float pRingD(vec2 p) { if (pR.z * pQ.w < 0.3) return -99.0; vec2 v = p - pR.xy; float r = length(v), a = atan2(v.y, v.x) - pQ.x, k; a -= 6.2831853 * floor(a / 6.2831853); k = pQ.y; float d = pR.w - abs(r - pR.z); if (k < 6.2 && a > k) { vec2 e0 = pR.xy + pR.z * vec2(cos(pQ.x), sin(pQ.x)), e1 = pR.xy + pR.z * vec2(cos(pQ.x + k), sin(pQ.x + k)); d = pR.w - min(length(p - e0), length(p - e1)); } return d; }
`,o=`
float pAll(vec2 p) { float o = max(pkRingD(p), pkTailD(p)); FX_LOOP for (int i = 0; i < 8; i++) { vec4 b = pBl(i); if (b.w < 0.8) continue; vec2 w = pWi(i); o = max(o, pkD(pLoc(p, b, w.y), b.w, w.x, i)); } return o; }
void pDraw(vec2 p, float px)
{
    pC = fxV3(0.0); pA = 0.0; pTi = 0.0; float o = pAll(p - vec2(1.0, -1.6)); pLay(fxV3(0.0), 0.46 * pOn(o, -2.6, 0.8)); pTi = 1.0; o = pAll(p); pLay(fxV3(0.0010), 0.94 * pOn(o, pkLine().x, pkLine().y)); if (o < -1.6) return;
    pkTail(p, px); pkRing(p, px);
    FX_LOOP for (int s = 0; s < 8; s++) { int i = 7 - s; vec4 b = pBl(i); if (b.w < 0.8) continue; vec2 w = pWi(i), l = pLoc(p, b, w.y); float e = pkD(l, b.w, w.x, i); if (e < -1.3) continue; pLay(fxV3(0.0010), 0.92 * pOn(e, 0.85 * pkLine().x, 0.75 * pkLine().y)); pkMatter(l, b.w, w.x, i, b, e, px); }
}
`},81599(e,t,i){i.d(t,{x:()=>a});let a=`
// Orders on the Phone, as what it does: it hears where it is needed, and calls. Two slim shells of black lacquer folded on each other, the hinge at their end, and the amber light of its display shut in between them.
#define KP 9
#define KLINE vec3(0.0016, 0.0018, 0.0026)
#define AMBER vec3(1.0, 0.36, 0.045)
// How awake it is: it glimmers at rest, wakes over something to press.
float wake() { return mix(0.30 + 0.10 * sin(1.7 * pL.x), 1.0, fxSat(pL.z)); }
// Half of it: a slim shell, x from its tip, y out from the fold. Black lacquer, its outer edge ground to a facet and rimmed in chrome, a seam where the battery sits, two small screws; at the fold it takes the light that lies inside. The hinge at the end belongs to both.
float shell(vec2 l, float L, float W, float si, vec2 d)
{
    vec2 n = vec2(-d.y, d.x) * si; float g = L / 30.0, x = l.x / g, y = l.y * si / g, th = 1.0 + 0.22 * kOpt, up = fxSat(x / 11.0), w = 0.5 * W / g * th * (up * (2.0 - up)) * (1.0 - 0.10 * fxSat((x - 20.0) / 8.0)), e1 = min(min((w - y) * 0.95, y - 0.20 * fxSat(x / 5.0)), min(28.6 - x, x + 0.4)); e1 = pTip(e1, x);
    vec2 h = vec2(x - 28.7, y); float e2 = min(1.45 * th - abs(y), 1.25 - abs(h.x)), e = max(e1, e2); if (e < -0.6) return e * g;
    if (e2 > e1) { kBar(h.x / 1.25, d, n, 0.0); kIs(vec3(0.66, 0.69, 0.74), 1.0, 0.14); sC *= 1.0 - 0.75 * pOn(abs(abs(y) - 0.55), 0.16, 0.05); return e2 * g; }
    float v = y / max(w, 0.1), fa = pOn(v, 0.60, 0.70), ch = pOn(w - y, 0.62 * th, 0.40 * th), T = pL.x, wk = wake(), se = pOn(abs(x - 17.2 - 0.9 * y), 0.20, 0.07) * (1.0 - fa), sc = length(vec2(x - 25.6, y - 1.0)), run = fract(0.42 * T) * 44.0 - 8.0, bl = exp(-0.10 * (30.0 - x - run) * (30.0 - x - run));
    sN = vec3(n * mix(0.10 + 0.25 * v, 0.68, fa) + d * 0.04, 0.80); kIs(vec3(0.010, 0.011, 0.015), 0.0, 0.08); sC = mix(sC, vec3(0.70, 0.73, 0.78), ch); sP.x = ch; sP.y = mix(0.08, 0.16, ch); sC *= 1.0 - 0.8 * se;
    if (sc < 0.46) { kIs(vec3(0.60, 0.62, 0.66), 1.0, 0.2); sN = vec3(vec2(x - 25.6, y - 1.0) * 1.4, 0.8); if (abs(x - 25.6 + y - 1.0) < 0.12) sC *= 0.1; }
    sE = AMBER * wk * (exp(-3.4 * max(y - 0.2, 0.0)) * (0.34 + 1.2 * bl) + 0.10 * pL.z * exp(-0.9 * y)) * pOn(x, 28.0, 24.0) * (1.0 - ch); return e1 * g;
}
// A sliver of the same: black, its light in a line down the middle. For what has to be drawn with little: crosses, bars, a sign.
float sliver(vec2 l, float L, float W, vec2 d)
{
    vec2 n = vec2(-d.y, d.x); float x = l.x, th = 1.0 + 0.30 * kOpt, a = clamp(0.95 * W, 0.8, 0.45 * L), u = fxSat(x / a), w = 0.5 * W * th * (0.10 + 0.90 * u * (1.6 - 0.6 * u)) * mix(1.0, 0.62, fxSat((x - a) / max(L - a, 0.1))), y = abs(l.y), si = l.y < 0.0 ? -1.0 : 1.0, e = min((w - y) * 0.90, min(L - x + 0.25 * (w - y), x + 0.05)); if (x < 0.0) e = min(e, -length(l * vec2(1.6, 1.2))); e = pTip(e, x); if (e < -0.6) return e;
    float v = y / max(w, 0.1), li = pOn(y, 0.40 * th, 0.12 * th); sN = vec3(n * si * mix(0.15, 0.66, pOn(v, 0.45, 0.65)), 0.78); kIs(vec3(0.011, 0.012, 0.016), 0.0, 0.08); float ch = pOn(w - y, 0.34 * th, 0.14 * th); sC = mix(sC, vec3(0.62, 0.65, 0.70), ch); sP.x = ch; sE = AMBER * (li * (0.9 + 0.5 * pL.z) + 0.16 * exp(-2.5 * y)) * (1.0 - ch); return e;
}
// Its call: rings that leave the tip one after the other, thin and thinner. The display as a dial: a dark pane, its rings, the sweep and what it finds.
float call(vec2 p)
{
    vec2 v = p - pR.xy; float r = length(v), T = pL.x; if (pR.w > 2.0)
    {
        float R = pR.z * pQ.w, e = R - r; if (R < 0.5 || e < -0.6) return e; vec2 o = v / max(r, 0.01); float rim = pOn(e, 1.30, 1.05), a = atan2(v.y, v.x) - pQ.z, k = a / 6.2831853; k = fract(k); float fi = max(fract(0.6 * r / 1.45), 0.0), h = 2.2 + 0.4 * sin(0.31 * T); vec2 b = R * 0.52 * vec2(cos(h), sin(h)); float hb = fract((h - pQ.z) / 6.2831853);
        if (e < 1.2) { sN = vec3(o * (0.6 - e) * 1.3, 0.62); kIs(vec3(0.62, 0.65, 0.70), 1.0, 0.16); return e; }
        kIs(vec3(0.010, 0.006, 0.004), 0.0, 0.05); sN = vec3(0.0, 0.05, 1.0); sE = AMBER * (0.05 + 0.20 * pOn(abs(fract(r / (0.31 * R)) - 0.5), 0.40, 0.50) + 0.16 * pOn(min(abs(v.x), abs(v.y)), 0.20, 0.0) + 1.25 * exp(-7.0 * k) + 2.6 * exp(-2.0 * dot(v - b, v - b)) * exp(-2.4 * hb)) * (1.0 - rim); return e;
    }
    if (pR.w > 1.3) return -99.0; return pRingD(p);
}
float sPart(vec2 p, int s)
{
    if (s == 0) { float e = call(p); if (e > -0.6 && pR.w < 1.3) { vec2 v = normalize(p - pR.xy + vec2(0.0001, 0.0)); kBar((length(p - pR.xy) - pR.z) / pR.w, v, vec2(-v.y, v.x), 0.0); kIs(vec3(0.72, 0.75, 0.80), 1.0, 0.16); } return e; }
    int i = s == 1 ? 0 : s == 2 ? 2 : s == 3 ? 1 : 11 - s; if (i > 7) return -99.0; vec4 b = pBl(i); if (b.w < 0.8) return -99.0; vec2 w = pWi(i), l = pLoc(p, b, w.y), d = vec2(cos(b.z), sin(b.z)); if (abs(l.y) > 0.5 * w.x + 5.0 || l.x < -4.0 || l.x > b.w + 4.0) return -99.0;
    if (kOwn(w.y) > 0 && i < 3)
    {
        if (i > 0) return shell(l, b.w, w.x, i == 1 ? -1.0 : 1.0, d);
        // The light itself: a hair of it, out to the tip; what runs along it is a call.
        float T = pL.x, x = l.x, hw = (0.24 + 0.30 * kOpt + 0.16 * pL.z) * fxSat(0.35 + x / 6.0), e = min(hw - abs(l.y), min(x, b.w - x)); e = pTip(e, x); if (e < -0.6) return e; float run = fract(0.42 * T) * 44.0 - 8.0, bl = exp(-0.10 * (30.0 - x - run) * (30.0 - x - run)); sN = vec3(0.0, 0.0, 1.0); kIs(fxV3(0.0), 0.0, 1.0); sP.w = 0.0; sE = mix(AMBER, vec3(1.0, 0.70, 0.30), 0.25 + 0.5 * bl) * (0.75 * wake() + 0.45 + 0.8 * bl); return e;
    }
    return sliver(l, b.w, w.x, d);
}
void kUnder(vec2 p)
{
    // The rings of its call, and the light its display throws on the page.
    if (pR.w > 1.3 && pR.w < 2.0 && pQ.w > 0.02) { float r = length(p), f = pQ.z, a = atan2(p.y, p.x) - 2.217; a = abs(a - 6.2831853 * floor(a / 6.2831853 + 0.5)); FX_LOOP for (int i = 0; i < 2; i++) { float u = fract(f + 0.5 * float(i)), R = 2.4 + 11.5 * u, w = (0.62 + 0.35 * kOpt) * (1.0 - 0.45 * u); pLay(mix(AMBER, vec3(1.0, 0.62, 0.22), 0.4), pQ.w * 0.95 * pOn(abs(r - R), w, 0.25 * w) * pOn(u, 0.0, 0.10) * pOn(u, 1.0, 0.45) * pOn(a, 1.25, 0.85)); } }
}
void kOver(vec2 p) {}
`},57933(e,t,i){i.d(t,{h:()=>a});let a=`
// Six Rods of Light, as what it does: it holds one in the middle. Beams of light one could cut oneself on: a white-hot core, a body of gold, an edge that is sharp.
#define KLA 0.60
#define KP 9
#define KLINE vec3(0.040, 0.016, 0.0015)
#define GOLD vec3(1.0, 0.60, 0.12)
// How bright beam i is: to load, one after the other, round and round.
float lit(int i) { if (pB0.w > 20.0 && pB4.w < 0.8) return 1.0; if (pL.z > 0.85) return 1.0; float n = pB0.w > 20.0 ? float(i - 2) : float(i), f = fract(0.55 * pL.x - n / 6.0); return 0.30 + 0.85 * exp(-3.2 * f); }
float beam(vec2 l, float pt, float on)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.22 * kOpt), x = l.x, u = fxSat(x / (0.55 * L)), w = pt > 0.5 ? W * u * (1.7 - 0.7 * u) : W, y = abs(l.y), e = min((w - y) * 0.92, min(x + 0.05, L - x)); if (pt > 0.5) e = pTip(min(e, (L - x) * 0.8 + 0.55 * (w - y)), x); if (e < -0.6) return e;
    // (It is not evenly bright: what runs through it runs to its tip.)
    float v = y / max(w, 0.1), T = pL.x, run = 0.5 + 0.5 * sin(0.85 * x + 5.0 * T), ed = pOn(e, 0.60, 0.28), co = pOn(v, 0.42, 0.10); sN = vec3(vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0) * 0.5 * v, 0.85); kIs(GOLD * 0.10, 0.0, 0.06); vec3 c = GOLD * (0.55 + 0.25 * run) * (1.0 - 0.45 * pOn(v, 0.2, 0.8)); c = mix(c, vec3(1.0, 0.90, 0.58) * 1.15, max(co * (0.75 + 0.25 * run), 0.85 * ed)); sE = c * on; sC *= on; sP.w = 0.6; return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { float e = kHoop(p); if (e > -0.6) { kIs(GOLD * 0.1, 0.0, 0.06); sE = mix(GOLD * 0.7, vec3(1.0, 0.90, 0.58) * 1.1, pOn(kV, 0.5, 0.1)); } return e; }
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return beam(l, kI == 1 ? 1.0 : 0.0, kI == 1 ? 1.0 : lit(i));
    float e = kSliver(l); if (e > -0.6) { kIs(GOLD * 0.1, 0.0, 0.06); sE = mix(GOLD * 0.7, vec3(1.0, 0.90, 0.58) * 1.1, pOn(kV, 0.5, 0.1)); } return e;
}
// Its light on what lies under it.
void kUnder(vec2 p)
{
    float g = 0.0; FX_LOOP for (int i = 0; i < 8; i++) { vec4 b = pBl(i); if (b.w > 0.8) { vec2 l = pLoc(p, b, 0.0); float d = length(vec2(l.x - clamp(l.x, 0.0, b.w), l.y)) / 3.0; g = max(g, exp(-d * d) * (kOwn(pWi(i).y) == 2 ? lit(i) : 1.0)); } } pLay(vec3(1.0, 0.52, 0.10), 0.26 * g);
}
void kOver(vec2 p) {}
`},33093(e,t,i){i.d(t,{x:()=>a});let a=`
// Scatter, as what it does: it stops being a sword. A slim blade; from behind it comes apart into petals of steel, and the air has them.
#define KP 24
#define KLINE vec3(0.0060, 0.0014, 0.0030)
#define ROSE vec3(1.0, 0.30, 0.50)
// The blade: a long narrow sword, its back dark and round, its cutting side ground bright; it ends in flakes, one row after the other already gone.
float sword(vec2 l)
{
    float L = kS.x, x = l.x, u = fxSat(x / (0.30 * L)), th = 1.0 + 0.30 * kOpt, w = 0.5 * kS.y * th * u * (1.8 - 0.8 * u), y = l.y - 0.10 * kS.y * (1.0 - u), v = y / max(w, 0.05), e = min((w - abs(y)) * 0.92, min(x + 0.05, L - x));
    // (Flakes: slanting cuts that open the further back one looks.)
    float k = x / 2.6 + 0.35 * v, c = abs(fract(k) - 0.5), op = pOn(x / L, 0.42, 1.0) * (0.30 + 0.10 * sin(1.3 * pL.x + 2.0 * floor(k))) * step(0.5, pW0.x); e = min(e, (0.5 - op - c) * 2.6 * 0.9 + 1.2 * (1.0 - pOn(x / L, 0.36, 0.44))); e = pTip(e, x); if (e < -0.6) return e;
    vec2 n = vec2(-kD.y, kD.x); float ed = pOn(v, 0.10, 0.02), far = pOn(x / L, 0.40, 0.95); sN = vec3(n * mix(0.25 + 0.5 * v, -0.55, ed), 0.8); kIs(mix(mix(vec3(0.52, 0.50, 0.56), vec3(0.93, 0.92, 0.95), ed), vec3(0.98, 0.52, 0.66), 0.85 * far), 1.0 - 0.6 * far, mix(0.26, 0.10, ed)); sE = ROSE * (0.10 + 0.25 * pL.z) * far; return e;
}
// Petal j: where it is now, how it lies.
float petal(vec2 p, int j)
{
    float f = float(j), T = pL.x, h = fxH1(f * 3.7 + 1.0), q = fract(0.17 * T + f * 0.3819 + 0.2 * h), m = pR.w > 1.8 ? fxSat(pQ.w) : 0.0, on = 0.0; vec2 c = fxV2(0.0); float a = 0.0, sz = 1.0;
    // From the blade: it lifts off its back half, turns over and over, sinks; when the blade moves the air drags it along behind.
    vec4 b = pB0; if (b.w > 20.0) { vec2 d = vec2(cos(b.z), sin(b.z)), n = vec2(-d.y, d.x), g = q < 0.5 ? mix(fxV2(0.0), pF0.zw, q * 2.0) : mix(pF0.zw, pF1.xy, q * 2.0 - 1.0); g.y -= 7.6 * q; c = b.xy + d * b.w * (0.50 + 0.50 * h) + n * (0.5 * sin(f * 2.4) + (7.5 * sin(f * 1.9 + 0.7 * T) + 2.0) * q) + d * 6.0 * q + vec2(0.0, -3.0 * q * q) + g * 1.4; sz = 0.60 + 0.22 * h; a = b.z + 2.2 * q + f + 1.6 * T * (0.4 + h); on = pOn(q, 0.0, 0.10) * pOn(q, 1.0, 0.72); }
    // Round the spot: one long arm that winds in on it, the nearest the smallest (thickness 3); to load, one row (4). Each lies along its way.
    float sp = pOn(pR.w, 3.9, 3.1), w = mix(6.2831853 * f / 11.0, 0.62 * f + 0.25 * h, sp) + 1.35 * T, r = pR.z * mix(1.0 + 0.17 * sin(f * 2.6 + 1.1 * T), 0.26 + 0.058 * f + 0.05 * sin(1.9 * T + f * 1.3), sp); vec2 o = pR.xy + r * vec2(cos(w), sin(w)); float aw = w + mix(1.95, 2.25, sp) + 0.25 * sin(f * 5.0 + 2.0 * T); aw = a + (aw - a) - 6.2831853 * floor((aw - a) / 6.2831853 + 0.5); c = mix(c, o, m); a = mix(a, aw, m); on = mix(on, pR.z > 0.5 && (sp > 0.5 || f < 10.5) ? 1.0 : 0.0, m); sz = mix(sz, mix(0.62 + 0.40 * fxSat(pR.z / 9.0), 0.66 + 0.036 * f, sp), m);
    if (on < 0.06) return -99.0; vec2 v = p - c; if (dot(v, v) > 30.0) return -99.0;
    // A leaf of steel, pointed in front, split a little behind, folded along its middle; it shows its narrow side as it turns over.
    float ca = cos(a), sa = sin(a), tu = 0.62 + 0.38 * abs(sin(1.7 * T * (0.5 + 0.5 * h) + f * 2.0)); vec2 l = vec2(dot(v, vec2(ca, sa)), dot(v, vec2(-sa, ca))) / (sz * on * (1.0 + 0.16 * kOpt)); l.y /= mix(tu, 1.0, 0.3 * kOpt); float x = l.x / 2.5, y = abs(l.y) / 1.45, e = 1.0 - sqrt(x * x + y * y) * (1.0 + 0.10 * x); e = min(e, 1.0 - 0.45 * abs(x) * abs(x) - y * (1.0 + 0.8 * max(x, 0.0))); e = min(e, (0.86 + 0.55 * y + x) * 1.6) * 1.35 * sz * on; if (e < -0.6) return e;
    vec2 n = vec2(-sa, ca) * (l.y < 0.0 ? -1.0 : 1.0); sN = vec3(n * 0.52 + vec2(ca, sa) * 0.35 * x, 0.76); kIs(mix(vec3(1.0, 0.34, 0.53), vec3(1.0, 0.78, 0.86), fxSat(0.35 - 0.75 * x) + 0.35 * pOn(y, 0.55, 0.9)), 0.35, 0.18); sE = ROSE * (0.10 + 0.16 * pL.z); sP.w = 0.75; return e;
}
// One large petal of the flower: narrow where it sits, a notch in its broad end, veins from its foot; its rim is still steel.
float bloom(vec2 l)
{
    float L = kS.x, x = 1.0 - l.x / L, W = 0.5 * kS.y, y = abs(l.y) / W, w = pow(fxSat(x), 0.75) * (1.0 - 0.55 * pow(fxSat(x), 5.0)) * 1.12, e = min((w - y) * W * 0.80, (1.0 - x - 0.16 * (1.0 - fxSat(y * 3.6)) - 0.20 * y * y) * L * 0.8); e = min(e, x * L); if (e < -0.6) return e;
    vec2 n = vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0); float ve = pOn(abs(fract(4.0 * y / max(w, 0.2) + 0.5) - 0.5), 0.10, 0.02) * pOn(x, 0.95, 0.5), ri = pOn(e, 0.62, 0.30); sN = vec3(n * (0.10 + 0.45 * y / max(w, 0.2)) + kD * (0.30 * x - 0.1), 0.80); kIs(mix(mix(vec3(0.92, 0.16, 0.36), vec3(1.0, 0.70, 0.80), pOn(x, 0.05, 0.85)), vec3(1.0, 0.86, 0.90), 0.5 * ve), 0.15, 0.20); sC = mix(sC, vec3(0.95, 0.90, 0.93), ri); sP.x = 0.15 + 0.8 * ri; sE = ROSE * 0.10; return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { if (pR.w > 1.8) return -99.0; float e = kHoop(p); if (e > -0.6) kIs(vec3(0.90, 0.66, 0.74), 1.0, 0.16); return e; }
    if (s > 9) return petal(p, s - 10); if (s > 8) return -99.0;
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI == 2) return bloom(l); if (kI > 0) return sword(l);
    float e = kSliver(l); if (e > -0.6) { kIs(mix(vec3(0.95, 0.45, 0.60), vec3(0.96, 0.90, 0.93), pOn(kV, 0.35, 0.5)), 0.8, 0.16); sE = ROSE * 0.12; } return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},70644(e,t,i){i.d(t,{G:()=>a});let a=`
// It Has Been Seen, as what it does: it knows. Black glass, in it pupils, more than one; and its outline where it is going to be.
#define KP 12
#define KLINE vec3(0.0060, 0.0012, 0.0016)
#define RED vec3(0.92, 0.022, 0.016)
// A pupil at v, R large: nothing in the middle, round it a thin ring of light, cut fine.
void pupil(vec2 v, float R, float on)
{
    float q = length(v) / R, a = atan2(v.y, v.x), w = 0.055 + 0.075 * kOpt, big = pOn(R / kPx, 9.0, 26.0), th = 0.5 + 0.5 * sin(17.0 * a + 1.7 * sin(3.0 * a) + 2.0 * q), tb = 0.5 + 0.5 * sin(29.0 * a + 4.0 * q), ir = pOn(q, 0.40, 0.50) * pOn(q, 1.0, 0.62), li = pOn(abs(q - 0.44), w, 0.25 * w), ou = pOn(abs(q - 0.90), 0.8 * w, 0.1 * w);
    float fo = pOn(q, 0.98, 0.42); vec3 c = RED * (ir * fo * mix(0.60, 0.10 + 0.95 * th * (0.35 + 0.65 * tb), big) + 0.26 * ou) + vec3(1.0, 0.24, 0.13) * li * 0.95; sC = mix(sC, fxV3(0.0006), pOn(q, 1.02, 0.94) * on); sP.y = mix(sP.y, 0.22, on * pOn(q, 1.0, 0.9)); sE = mix(sE, c * (0.80 + 0.45 * pL.z), pOn(q, 1.0, 0.94) * on);
}
float outl(vec2 l) { float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.16 * kOpt), X = l.x / L, u = fxSat(X / 0.58), w = W * u * u * (3.0 - 2.0 * u) * (1.0 - 0.72 * pOn(X, 0.60, 1.0)); return pTip(min((w - abs(l.y)) * 0.88, min(l.x + 0.05, L - l.x)), l.x); }
float blade(vec2 l)
{
    float e = outl(l); if (e < -0.6) return e; float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.16 * kOpt), X = l.x / L, sd = l.y < 0.0 ? -1.0 : 1.0; vec2 n = vec2(-kD.y, kD.x); float ed = pOn(e, 0.75, 0.62); sN = vec3(n * sd * mix(0.14, 0.62, ed) + kD * 0.05, 0.78); kIs(mix(vec3(0.0070, 0.0050, 0.0060), vec3(0.24, 0.200, 0.215) * (1.0 + 0.9 * kOpt), ed), 0.0, 0.04);
    // (Three on it, the middle one the largest. They look the way it goes.)
    if (L > 9.0) { vec2 g = 0.30 * vec2(0.6 * sin(0.7 * pL.x) + sin(0.31 * pL.x), 0.4 * sin(0.9 * pL.x)); FX_LOOP for (int i = 0; i < 3; i++) { float f = float(i), c = i == 0 ? 0.36 : i == 1 ? 0.575 : 0.77, R = W * (i == 1 ? 0.78 : i == 0 ? 0.46 : 0.42); vec2 v = l - vec2(c * L, 0.0) - g * R * 0.4; if (dot(v, v) < R * R * 1.2) pupil(v, R, 1.0); } } return e;
}
float loose(vec2 p, int j)
{
    float m = pQ.w, f = float(j), a = f * 2.0944 + 1.5708 + 0.5 * pL.x, S = pR.z < 6.0 && pR.x > 20.0 ? 0.62 : 1.0; vec2 c = pR.xy + pR.z * vec2(cos(a), sin(a)), v = p - c; float one = pOn(pR.z, 2.4, 0.6), R = S * m * mix(3.3, 4.8 - 0.9 * f, one); if (R < 0.6) return -99.0; float r = length(v), e = R - r; if (e < -0.6) return e; float z = sqrt(max(1.0 - r * r / R / R, 0.0)); sN = vec3(v / R * 0.75, z + 0.30); kIs(vec3(0.0060, 0.0050, 0.0060), 0.0, 0.03); pupil(v + 0.10 * R * vec2(cos(a), sin(a)) * (1.0 - one), 0.90 * R, 1.0); return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { if (pR.w > 2.5) return -99.0; float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.010, 0.009, 0.011), 0.0, 0.05); sE = RED * pOn(kV, 0.40, 0.10) * 0.7; } return e; }
    if (s > 8) return pR.w > 2.5 ? loose(p, s - 9) : -99.0;
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return blade(l);
    float e = kSliver(l); if (e > -0.6) { kIs(vec3(0.010, 0.009, 0.011), 0.0, 0.05); sE = mix(RED, vec3(1.0, 0.24, 0.13), 0.4) * pOn(kV, 0.42, 0.10) * 0.8; } return e;
}
void kUnder(vec2 p)
{
    // Where it is going to be: its outline ahead of it, twice, the further the thinner. At rest it tries a way, slowly, and comes back.
    if (pB0.w < 20.0) return; vec2 go = -(pF1.xy - vec2(0.0, 7.6)); float T = pL.x, u = fract(0.21 * T); go += (1.0 - pL.w) * pOn(length(go), 6.0, 1.0) * 3.6 * vec2(cos(2.4 * floor(0.21 * T)), sin(2.4 * floor(0.21 * T))) * pOn(u, 0.05, 0.55) * pOn(u, 1.0, 0.72);
    FX_LOOP for (int i = 1; i < 3; i++) { float f = float(i); vec2 l = kOf(p - go * 0.62 * f, 0); if (!kFar(l, 2.0)) { float e = abs(outl(l) + 0.1); pLay(mix(RED, vec3(1.0, 0.30, 0.20), 0.5), pOn(length(go), 0.8, 3.0) * (1.05 - 0.34 * f) * mix(f < 1.5 ? 0.70 : 0.0, 1.0, pOn(pL.w, 0.04, 0.25)) * pOn(e, 0.40 + 0.28 * kOpt, 0.12)); } }
}
void kOver(vec2 p) {}
`},90543(e,t,i){i.d(t,{x:()=>a});let a=`
// Under Your Shadow, as what it is: the shadow is the real thing. What throws it is a splinter of ice one hardly sees; what it throws is deep and has a rim of cold light, and somebody lives in it.
#define KP 10
#define KLINE vec3(0.10, 0.26, 0.48)
#define KLA 0.50
#define KLW 0.80
#define FROST vec3(0.52, 0.80, 1.0)
// What it looks like inside: the deeper the darker; small lights in rows, far down.
void deep(vec2 q, float e, float on) { vec2 c = q * vec2(1.05, 0.62), i = floor(c), f = abs(c - i - 0.5); float h = fxH1(dot(i, vec2(7.3, 3.9)) + 2.0), tw = 0.7 + 0.3 * sin(1.3 * pL.x + 20.0 * h), w = step(0.55, h) * pOn(max(f.x * 1.2, f.y), 0.36, 0.20) * pOn(e, 0.7, 1.3); sN = vec3(0.0, 0.0, 1.0); kIs(mix(vec3(0.0016, 0.0030, 0.0080), vec3(0.010, 0.030, 0.070), pOn(e, 2.6, 0.2)), 0.0, 1.0); sE = FROST * ((0.62 + 0.38 * kOpt) * pOn(e, 0.46 + 0.16 * kOpt, 0.10) + 0.07 * pOn(e, 1.8, 0.2)) + mix(FROST, vec3(1.0, 0.85, 0.60), 0.35) * w * on * tw * 0.85; sP.w = 0.0; }
// A shadow: narrow where it begins, wide and ragged with roofs where it ends.
float shade(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.12 * kOpt), x = l.x, X = x / L, w = W * (0.04 + 0.96 * pow(fxSat(X), 0.80)), k = l.y / kS.y * 3.4 + 0.3, i = floor(k), f = abs(k - i - 0.5), h = fxH1(i * 2.9 + 1.7), top = L * (0.76 + 0.24 * h) - pOn(f, 0.0, 0.5) * 0.09 * L * (0.4 + h), e = pTip(min((w - abs(l.y)) * 0.94, min(x + 0.05, top - x)), x); if (e < -0.6) return e; deep(vec2(l.y + 3.0, x), e, pOn(X, 0.30, 0.55)); return e;
}
// The city: towers all round, their roofs away from the spot, one always higher than the next.
float city(vec2 p)
{
    float R = pR.z * pQ.w; if (R < 1.0) return -99.0; vec2 v = p - pR.xy; float r = length(v), a = atan2(v.y, v.x), N = 15.0, k = a * N / 6.2831853 + 0.2, i = floor(k), f = (k - i - 0.5) * r * 6.2831853 / N; i -= N * floor(i / N); float h = fxH1(i * 1.7 + 6.1), hw = R * (0.075 + 0.075 * fract(h * 9.0)), H = R * (0.52 + 0.48 * h * h) - fxSat(abs(f) / hw) * R * 0.13 * step(0.35, h), t = min(hw - abs(f), H - r), e = max(t, 0.46 * R - r) * 0.9; if (e < -0.6) return e; deep(vec2(f + 0.5 + i * 3.0, r), e, pOn(r, 0.30 * R, 0.42 * R)); return e;
}
// The ice: a splinter, clear; only its edges are seen.
float ice(vec2 l) { float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.45 * kOpt), X = l.x / L, u = fxSat(X / 0.40), w = W * u * (1.6 - 0.6 * u) * (1.0 - 0.6 * pOn(X, 0.5, 1.0)), y = abs(l.y), e = pTip(min((w - y) * 0.9, min(l.x + 0.05, L - l.x)), l.x); if (e < -0.6) return e; float v = l.y / max(w, 0.1), ri = max(pOn(e, 0.45, 0.10), pOn(abs(v - 0.15), 0.16, 0.02)); sN = vec3(vec2(-kD.y, kD.x) * (v > 0.15 ? 0.6 : -0.45), 0.78); kIs(vec3(0.62, 0.82, 0.98), 0.0, 0.04); sE = FROST * (0.12 + 0.55 * ri); sP.z = mix(0.45, 1.0, ri); sP.w = 0.0; return e; }
float sPart(vec2 p, int s)
{
    if (s < 1) return pR.w > 2.5 ? city(p) : -99.0; if (s == 1) { if (pR.w > 2.5) return -99.0; float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.62, 0.82, 0.98), 0.0, 0.05); sE = FROST * 0.30; } return e; }
    int i = s == 8 ? 0 : s == 9 ? 1 : 9 - s;
    vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI == 2) return ice(l); if (kI > 0) return shade(l);
    float e = kSliver(l); if (e > -0.6) { kIs(vec3(0.62, 0.82, 0.98), 0.0, 0.05); sE = FROST * 0.30; } return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},50611(e,t,i){i.d(t,{f:()=>a});let a=`
// Only a Shopkeeper, as what he does: he hides what he is. A plain cane, a blade inside it, a fan in front of his mouth.
#define KP 10
#define KLINE vec3(0.0030, 0.0018, 0.0014)
// The wood: dark, straight-grained, oiled; a ring of brass where the two halves meet; the foot shod in iron.
float cane(vec2 l, float hd)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.24 * kOpt), x = l.x, u = fxSat(x / 2.6), w = hd > 0.5 ? W * (1.0 + 0.22 * pOn(x / L, 0.55, 1.0) + 0.10 * sin(1.9 * x)) : W * (0.30 + 0.70 * u * (2.0 - u)), e = min((w - abs(l.y)) * 0.95, min(x + 0.05, L - x + 0.4 * (w - abs(l.y)) - 0.2)); if (hd < 0.5) e = pTip(e, x); if (e < -0.6) return e; vec2 n = vec2(-kD.y, kD.x); float v = l.y / max(w, 0.1), br = hd > 0.5 ? pOn(abs(x - 0.85), 0.62, 0.50) : max(pOn(abs(x - L + 0.85), 0.62, 0.50), pOn(x, 3.1, 2.8));
    kBar(v, n, kD, 0.0); float g = kN(vec2(x * 0.16, l.y * 2.4 + 9.0 * hd)); kIs(mix(vec3(0.115, 0.036, 0.014), vec3(0.36, 0.140, 0.052), pOn(g, 0.30, 0.72)), 0.0, 0.16); if (br > 0.01) { vec3 m = hd < 0.5 && x < 4.0 ? vec3(0.62, 0.63, 0.66) : vec3(0.95, 0.70, 0.34); sC = mix(sC, m, br); sP.x = br; } if (hd > 0.5) sC *= 1.0 - 0.45 * pOn(abs(fract(x / 1.7) - 0.5), 0.09, 0.03) * pOn(x, 2.0, 2.4) * (1.0 - br); return e;
}
// The blade: straight, narrow, one edge; along it a red that isn't rust.
float edge(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.30 * kOpt), x = l.x, u = fxSat(x / 5.0), w = W * (0.10 + 0.90 * u), y = l.y + W * (1.0 - u) * 0.8, e = pTip(min((w - abs(y)) * 0.92, min(x + 0.05, L - x)), x); if (e < -0.6) return e; float v = y / max(w, 0.1); sN = vec3(vec2(-kD.y, kD.x) * (v < -0.1 ? -0.60 : 0.22), 0.78); kIs(mix(vec3(0.60, 0.62, 0.66), vec3(0.96, 0.97, 0.99), pOn(v, 0.0, -0.2)), 1.0, 0.09); sE = vec3(0.95, 0.04, 0.05) * pOn(abs(v + 0.12), 0.20, 0.06) * (0.35 + 0.75 * pL.z); return e;
}
// The fan: ribs of dark wood from the pivot, white paper folded between them, a green band; it has as many folds shut as open.
float fan(vec2 p)
{
    float R = pR.z * pQ.w; if (R < 1.0) return -99.0; vec2 v = p - pR.xy; float r = length(v), a = atan2(v.y, v.x) - pQ.x - 0.5 * pQ.y; a -= 6.2831853 * floor(a / 6.2831853 + 0.5); float h = 0.5 * pQ.y, da = h - abs(a), e = min(da * r, min(R - r, r - 0.02 * R)); e = max(e, 1.0 + 0.2 * kOpt - r); if (e < -0.6) return e;
    float k = (a / max(h, 0.01) * 0.5 + 0.5) * 9.0, f = fract(k), side = f < 0.5 ? 1.0 : -1.0, pap = pOn(r, 0.40 * R, 0.40 * R + 0.3), st = max(pOn(da * r, 0.62 + 0.2 * kOpt, 0.48), (1.0 - pap) * pOn(abs(f - 0.5) * r * pQ.y / 9.0, 0.55, 0.40)); vec2 o = v / max(r, 0.01), n = vec2(-o.y, o.x); sN = vec3(n * side * 0.42 + o * 0.05, 0.86); kIs(vec3(0.95, 0.93, 0.87), 0.0, 0.7); float band = pOn(abs(r / R - 0.80), 0.085, 0.070); sC = mix(sC, vec3(0.10, 0.34, 0.20), band); sC *= 1.0 - 0.35 * pOn(abs(f - 0.5), 0.05, 0.0) - 0.30 * pOn(min(f, 1.0 - f), 0.06, 0.0);
    // (Between the ribs, below the paper, there is nothing.)
    if (pap < 0.5) e = min(e, max((0.42 - abs(abs(f - 0.5) - 0.0)) * 0.0 + 0.55 - abs(f - 0.5) * r * pQ.y / 9.0, max(1.0 - r, 0.62 - da * r))); if (st > 0.5 || pap < 0.5) { kIs(vec3(0.20, 0.070, 0.028), 0.0, 0.18); sN = vec3(n * 0.3, 0.9); } if (r < 0.75) { kIs(vec3(0.95, 0.70, 0.34), 1.0, 0.16); sN = vec3(v * 0.9, 0.6); } return e;
}
float sPart(vec2 p, int s)
{
    if (s == 9) { if (pR.w > 3.0) return fan(p); float e = kHoop(p); if (e > -0.6) kIs(vec3(0.95, 0.70, 0.34), 1.0, 0.18); return e; } if (s == 8) return -99.0;
    int i = s < 3 ? (s == 0 ? 0 : s == 1 ? 2 : 1) : 10 - s; if (pBl(0).w < 12.0 && i < 3) i = 2 - i; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI == 2) return edge(l); if (kI > 0) return cane(l, kI == 3 ? 1.0 : 0.0);
    float e = kSliver(l); if (e > -0.6) kIs(mix(vec3(0.85, 0.60, 0.28), vec3(0.98, 0.78, 0.42), pOn(kV, 0.4, 0.5)), 1.0, 0.16); return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},67680(e,t,i){i.d(t,{M:()=>a});let a=`
// The White One (Sode no Shirayuki), as what it does. It throws no cold: it is cold itself, and what it touches stands still. A long slim blade, white all through; a hollow ring for a guard; a white-wrapped hilt; and the ribbon, that is never in a hurry.
// Over something to press frost grows out of the spot it touches; pressed, all of it is ice, and even the ribbon stops in the air.
// The dark line round it: thin; where all of it is only a few pixels long it is firmer, and goes on to the very tip, so that something white is found on a white page.
FX_VAR float kOpt;
vec2 pkLine() { return vec2(-1.05, -0.55) - vec2(0.75, 0.65) * kOpt; }
float sTip(float d, float x) { return d < 0.0 && pTi > 0.5 ? d * (1.0 + 1.5 * (1.0 - 0.8 * kOpt) * (1.0 - smoothstep(0.0, 8.0, x))) : d; }
// What is at a place: the way it faces, its colour, how it takes the light (what is there anyway, the lamp, what it mirrors, how solid), the frost on it, a glint.
FX_VAR vec3 sN; FX_VAR vec3 sC; FX_VAR vec4 sP; FX_VAR float sF; FX_VAR float sG;
#define S_STEEL vec4(0.36, 0.62, 0.50, 1.0)
#define S_ICE vec4(0.24, 0.42, 0.85, 0.86)
#define S_SILK vec4(0.33, 0.70, 0.08, 0.97)
#define S_BIND vec4(0.26, 0.74, 0.05, 1.0)
// The sword. x from its tip, y across it (its edge below: the outside of its bow, as a real one's), 31 long: the blade to 22.6, the guard, the hilt. How it is bowed says whether it is one (up), only its hilt (down), or ice (not at all).
float sSword(vec2 l, float len, float wid, vec2 d)
{
    float g = len / 31.0, x = l.x / g, y = -l.y / g, fat = 1.0 + 0.22 * kOpt, a = fxSat(x / 13.0), w = 0.5 * wid / g * fat * (0.80 + 0.20 * fxSat(x / 21.0)), lo = w * (1.0 - (1.0 - a) * (1.0 - a)), hi = w * a, e1 = min((y > 0.0 ? hi - y : lo + y) * 0.97, 22.6 - x); if (x < 0.0) e1 = -length(l * mix(vec2(1.9, 1.2), vec2(1.2, 1.0), kOpt)); e1 = sTip(e1, x);
    vec2 q = vec2((x - 22.8) / 0.95, y / 2.65); float r = length(q) + 0.001, k = (r - 1.0) * r / length(vec2(q.x / 0.95, q.y / 2.65)), gt = 0.38 * fat, e2 = gt - abs(k), hw = (0.90 - 0.10 * sin(3.1416 * fxSat((x - 23.0) / 7.8))) * fat, e3 = min(hw - abs(y), min(x - 22.9, 30.9 - x + 0.35 * hw - 0.35 * abs(y))), e = max(e1, max(e2, e3)); if (e < -0.6) return e * g;
    vec2 n = vec2(d.y, -d.x); float T = pL.x, wa = fxSat(pL.z + pL.y); sF = 0.0; sG = 0.0;
    if (e2 > max(e1, e3) || (e2 > 0.0 && x > 22.8)) { vec2 o = normalize(d * q.x / 0.95 + n * q.y / 2.65 + vec2(0.0001, 0.0)); float t = clamp(k / gt, -1.0, 1.0); sN = vec3(o * t * 0.95, sqrt(1.0 - 0.86 * t * t)); sC = vec3(0.62, 0.71, 0.92); sP = S_STEEL; }
    else if (e1 > e3)
    {
        // Two faces: the narrow one to the back, burnished till it is a mirror; the wide one ground down to the edge, and along that the frost of its temper, a line of cloud that creeps. What it mirrors runs along it, for it is bowed.
        float v = y / max(w, 0.01), ri = pOn(v, 0.10, 0.22), n1 = fxNz(vec2(0.55 * x + 0.05 * T, 3.0 + 0.11 * T), 0.0), n2 = fxNz(vec2(1.9 * x, 9.0 - 0.17 * T), 0.0), hv = -0.30 + 0.66 * (n1 - 0.5) + 0.30 * (n2 - 0.5), up = 2.5 + 20.0 * wa, bend = 0.62 * (x / 22.6 - 0.36);
        sN = vec3(n * mix(-0.36, 0.55, ri) + d * bend, 0.80); sC = mix(vec3(0.46, 0.58, 0.88), vec3(0.17, 0.25, 0.52), ri); sP = mix(vec4(0.20, 0.60, 0.62, 1.0), vec4(0.16, 0.44, 1.05, 1.0), ri);
        sF = max(0.90 * pOn(v, hv + 0.10, hv - 0.16), 0.90 * pOn(x + 5.0 * (n2 - 0.5) + 3.0 * v * v, up + 1.2, up - 1.2)); float gl = fract(0.085 * T) * 46.0 - 12.0 - x; sG = 0.70 * exp(-0.22 * gl * gl) * (1.0 - 0.5 * ri) * (1.0 - 0.6 * sF) + 0.75 * exp(-120.0 * (v - 0.16) * (v - 0.16)) * (0.45 + 0.55 * pOn(abs(x - 9.0), 9.0, 1.0));
    }
    else
    {
        // The wrapping, crossed over and over; in its diamonds the skin under it.
        float t = clamp(y / hw, -1.0, 1.0), p1 = abs(fract(0.46 * x + 0.40 * y) - 0.5), p2 = abs(fract(0.46 * x - 0.40 * y + 0.5) - 0.5), ho = pOn(max(p1, p2), 0.28, 0.20), cap = pOn(x, 29.7, 29.95); sN = vec3(n * t * 0.92 + d * (p1 < p2 ? 0.30 : -0.30) * (1.0 - cap), sqrt(1.0 - 0.8 * t * t)); sC = mix(mix(vec3(0.80, 0.86, 0.98), vec3(0.12, 0.18, 0.40), ho), vec3(0.60, 0.69, 0.90), cap); sP = mix(S_BIND, S_STEEL, cap);
    }
    return e * g;
}
// Ice. A needle: six-sided, quick to a point. Wider than 6.4 it is an arm of frost: a thin spine, its branches always sixty degrees from it, as water makes them.
float sIce(vec2 l, float len, float wid, int i, vec2 d)
{
    float g = pOn(wid, 5.9, 6.9), x = l.x, y = abs(l.y), si = l.y < 0.0 ? -1.0 : 1.0, f = float(i), sh = min(0.32 * len, 4.4), w = 0.5 * wid * (1.0 + 0.22 * kOpt * (1.0 - g)) * (x < sh ? x / sh : mix(1.0, 0.36, (x - sh) / max(len - sh, 0.1))), e1 = min((w - y) * 0.92, 0.80 * (len - x) - 0.60 * y); if (x < 0.0) e1 = -length(l * mix(vec2(1.9, 1.2), vec2(1.2, 1.0), kOpt)); e1 = sTip(e1, x);
    float th = 1.0 + 1.1 * kOpt, pi = 1.36 + 2.2 * kOpt, e2 = min((0.17 + 0.20 * x / max(len, 0.1)) * th * fxSat(x / 1.4 + 0.1) - y, min(len - x, x + 0.1)), xr = x + 0.577 * y, j = floor(xr / pi + 0.5), h1 = mix(fxH1(3.0 * j + 31.0 * si + 7.0 * f + 40.0), 0.86, kOpt), xj = pi * j, H = 0.5 * wid * pOn(xj, 0.1, 0.55 * len) * pOn(xj, 1.06 * len, 0.66 * len) * (0.30 + 0.70 * h1 * h1), al = y * 1.155, e3 = j < 0.5 ? -9.0 : min(0.235 * th * (1.0 - 0.6 * al / max(H, 0.1)) - abs(xr - xj + 0.10 * al * (h1 - 0.5)) * 0.866, H - al), e = mix(e1, max(e2, e3), g); if (e < -0.6) return e;
    vec2 n = vec2(-d.y, d.x); float fl = pOn(y, 0.34 * w, 0.20 * w) * (1.0 - g); sN = vec3(n * si * mix(0.66 * (1.0 - fl), 0.35, g) + d * (0.16 * (fxH1(j + 5.0 * f) - 0.5) * g), 0.74); sC = mix(vec3(0.34, 0.53, 0.92), vec3(0.62, 0.75, 1.0), g); sP = S_ICE; sP.w = mix(0.86, 0.78, g);
    sF = max(0.72 * pOn(e, 0.46, 0.10), mix(0.34 * pOn(fxNz(vec2(1.3 * l.x + 5.0 * f, 2.2 * l.y), 0.0), 0.52, 0.70), 0.62, g)); sF = max(sF, 0.66 * kOpt); sG = 0.0; return e;
}
// The ribbon: the way it hangs is six points, smoothed; it turns over as it goes, so one sees its face, its edge, its back.
float sSilk(float s, float y, float hw, float ph, vec2 t) { float c = cos(ph), k = max(abs(c), 0.20), w = hw * k, e = w - abs(y); if (e > -0.6) { vec2 n = vec2(-t.y, t.x); float v = y / max(w, 0.05); sN = vec3(n * (sin(ph) * (c < 0.0 ? -1.0 : 1.0) * 0.80 + 0.26 * v), max(0.28, k)); sC = c < 0.0 ? vec3(0.50, 0.59, 0.86) : vec3(0.84, 0.89, 1.0); sP = S_SILK; sF = 0.0; sG = 0.10 * pOn(abs(v), 0.55, 0.95); } return e; }
float sRib(vec2 p)
{
    float L = length(pNo(1) - pNo(0)); if (L < 0.5) return -99.0; float T = pL.x, best = 1e3, bs = 0.0, by = 0.0; vec2 bt = vec2(1.0, 0.0);
    FX_LOOP for (int i = 0; i < 16; i++)
    {
        int k = i / 4; float u = 0.25 * float(i - 4 * k), u1 = u + 0.25; vec2 B = pNo(k + 1), A = k == 0 ? pNo(0) : 0.5 * (pNo(k) + B), C = k == 3 ? pNo(5) : 0.5 * (B + pNo(k + 2));
        vec2 a = mix(mix(A, B, u), mix(B, C, u), u), c = mix(mix(A, B, u1), mix(B, C, u1), u1), v = p - a, t = c - a; float h = clamp(dot(v, t) / max(dot(t, t), 0.001), 0.0, 1.0), di = length(v - t * h); if (di < best) { best = di; bs = (float(i) + h) / 16.0; bt = t; by = t.x * v.y - t.y * v.x < 0.0 ? -di : di; }
    }
    float hw = 0.92 * (1.0 + 0.30 * kOpt) * fxSat(L / 2.5) * (0.62 + 0.38 * pOn(bs, 0.0, 0.18)) * pOn(bs, 1.0 + 0.05 * by, 0.93 + 0.05 * by), e = sSilk(bs, by, hw, 0.35 + 4.9 * bs + 0.70 * sin(0.9 * T - 3.2 * bs), normalize(bt)); if (hw < 0.05) return -99.0; if (e > -0.6) sF = 0.55 * pL.y; return e;
}
// The ring, by how thick it is: under 0.9 the ribbon drawn round (it gets thinner to where it began), above that the hollow guard, above 2.2 a plate of ice with six sides.
float sRing(vec2 p)
{
    vec2 v = p - pR.xy; float r = length(v), w = 1.0471976, th = pR.w, T = pL.x, R = th > 2.2 ? max(pR.z * pQ.w, 6.6 * pL.y * pL.z * (pBl(3).w > 2.0 ? 1.0 : 0.0)) : pR.z; if (R < 0.4 || (th <= 2.2 && pQ.w < 0.03)) return -99.0; vec2 o = v / max(r, 0.01); sF = 0.0; sG = 0.0;
    if (th > 2.2)
    {
        float a = atan2(v.y, v.x) - pQ.x, id = floor(a / w); a -= w * id; float hx = r * cos(a - 0.5 * w) / 0.8660254, e = (R - hx) * 0.866; if (e < -0.6) return e; float c = (id + 0.5) * w + pQ.x, ri = r * sin(min(a, w - a)), st = min(abs(hx - 0.42 * R), abs(hx - 0.74 * R)); vec2 q = vec2(cos(c), sin(c));
        sN = vec3(q * (0.20 + 0.34 * pOn(e, 1.3, 0.5) + 0.22 * pOn(st, 0.42, 0.12)) + vec2(0.0, 0.05 * sin(0.6 * T)), 0.86); sC = vec3(0.34, 0.53, 0.92); sP = S_ICE; sP.w = 0.80; sF = max(0.70 * pOn(e, 0.62, 0.16), max(0.62 * pOn(ri, 0.34, 0.08), 0.30 * pOn(st, 0.30, 0.06))); sF = max(sF, 0.30 * pOn(fxNz(p * 0.9 + vec2(7.0, 2.0), 0.0), 0.50, 0.74)); return e;
    }
    if (th > 0.9) { float tk = 0.62 * th * (1.0 + 0.25 * kOpt), k = (r - R) / tk, e = tk * (1.0 - abs(k)); if (e < -0.6) return e; k = clamp(k, -1.0, 1.0); sN = vec3(o * k * 0.95, sqrt(1.0 - 0.86 * k * k)); sC = vec3(0.70, 0.76, 0.90); sP = S_STEEL; sF = 0.30 * pOn(fxNz(p * 0.8, 0.0), 0.50, 0.72); return e; }
    float a = atan2(v.y, v.x) - pQ.x; a -= 6.2831853 * floor(a / 6.2831853); float k = a / max(pQ.y, 0.1), full = pQ.y > 6.2 ? 1.0 : 0.0; if (k > 1.0) return -99.0; float hw = th * mix(1.25, 1.10, pOn(R, 4.0, 8.0)) * (1.0 + 0.25 * kOpt) * pQ.w * mix(pOn(k, 0.0, 0.55) * 0.75 + 0.25 * pOn(k, 0.0, 0.05), 1.0, full); return sSilk(k, R - r, hw, 0.35 + pOn(R, 3.0, 9.0) * (1.45 * a + 0.5 * sin(0.9 * T + 2.0 * a)), vec2(-o.y, o.x));
}
// Part s at p, from the back: the ribbon, the ring, the ice, the sword.
float sPart(vec2 p, int s)
{
    if (s == 0) return sRib(p); if (s == 1) return sRing(p);
    int i = 9 - s; vec4 b = pBl(i); if (b.w < 0.8) return -99.0; vec2 w = pWi(i), l = pLoc(p, b, w.y); if (abs(l.y) > 0.5 * w.x + 5.0 || l.x < -5.0 || l.x > b.w + 5.0) return -99.0; vec2 d = vec2(cos(b.z), sin(b.z));
    if (i == 0 && w.y < -0.006) { l.x = 31.0 - (b.w - l.x) * 7.9 / b.w; l.y *= 7.9 / b.w; return sSword(l, 31.0, 0.01, d) * b.w / 7.9; } return i == 0 && w.y > 0.006 ? sSword(l, b.w, w.x, d) : sIce(l, b.w, w.x, i, d);
}
// Without the Photosensitive Guard ice glitters as it does in the sun: a grain here and there goes white, quicker than one can follow; and the moment all of it freezes, and lets go again, it is white.
FX_VAR float sTw;
float sGlit(vec2 p) { vec2 q = p / 1.05, c = floor(q); float h = fxH1(c.x * 13.0 + c.y * 37.0 + 5.0), w = 0.5 + 0.5 * sin(pL.x * (24.0 + 20.0 * h) + 60.0 * h); q -= c + 0.5 + 0.62 * (vec2(fxH1(91.0 * h + 1.0), fxH1(57.0 * h + 2.0)) - 0.5); return pOn(h, 0.50, 0.60) * w * w * w * w * w * w * exp(-(11.0 + 22.0 * fxH1(33.0 * h)) * dot(q, q)); }
vec3 sLit() { vec3 N = normalize(sN); float li = max(dot(N, normalize(pSun)), 0.0), en = pRoom(reflect(vec3(0.0, 0.0, -1.0), N)); vec3 c = sC * (sP.x + sP.y * li) + mix(sC, fxV3(1.0), 0.45) * en * sP.z; c = mix(c, vec3(0.80, 0.88, 1.0) * (0.40 + 0.66 * li), sF); c += vec3(0.92, 0.97, 1.08) * sG; return pG < 0.5 ? c : c + vec3(0.94, 0.98, 1.06) * (sTw * (sP.w < 0.95 ? 3.0 : 0.0) + 3.6 * pL.y * (1.0 - fxSat(pL.y))); }
void pDraw(vec2 p, float px)
{
    // Three times over its parts: the shadow it casts on the page, the thin dark line round all of it, and then what it is.
    pC = fxV3(0.0); pA = 0.0; float o = -99.0; kOpt = pOn(px, 0.135, 0.34); sTw = pG < 0.5 ? 0.0 : sGlit(p);
    FX_LOOP for (int m = 0; m < 30; m++)
    {
        int k = m / 10, s = m - 10 * k; if (s == 0) { if (k == 1) pLay(fxV3(0.0), 0.46 * pOn(o, -2.6, 0.8)); if (k == 2) { pLay(vec3(0.0018, 0.0052, 0.0210), 0.94 * pOn(o, pkLine().x, pkLine().y)); if (o < -2.0) break; } o = -99.0; }
        pTi = k == 0 ? 0.0 : 1.0; float e = sPart(k == 0 ? p - vec2(1.0, -1.6) : p, s); o = max(o, e); if (k < 2 || e < -0.6) continue;
        // (Pieces of ice grow into each other: only silk and steel keep their own line.)
        if (sP.w > 0.95) pLay(vec3(0.0018, 0.0052, 0.0210), 0.80 * pOn(e, -0.50, -0.10)); if (e > -0.5 * px) pLay(sLit() * (1.0 + 0.25 * kOpt), sP.w * pOn(e, -0.5 * px, 0.5 * px));
    }
}
`},58216(e,t,i){i.d(t,{_:()=>a});let a=`
// What Ties One Here, as what it does: it holds, and it gets shorter by itself. Pale old iron; the first link drawn out to a point, the rest taut behind it, and the last of them are being eaten.
#define KP 14
#define KLINE vec3(0.0030, 0.0026, 0.0022)
void iron(vec2 q, float v, float wear) { float n = kN(q * 2.1 + 3.0); kIs(mix(vec3(0.72, 0.70, 0.65), vec3(0.95, 0.94, 0.90), pOn(v, 0.4, 0.9)) * (0.86 + 0.28 * n), 1.0, 0.24); sC = mix(sC, vec3(0.34, 0.17, 0.08), fxSat(0.60 * pOn(n, 0.62, 0.80) * (1.0 - 0.6 * v) + wear * 0.70)); sP.y += 0.25 * wear; }
// The point: a link pulled so long that one end of it is a needle; its eye is open still, where the next one hangs.
float nail(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.16 * kOpt), x = l.x / L, y = abs(l.y), u = fxSat(x / 0.72), w = W * (u * u * (1.5 - 0.5 * u)) * sqrt(fxSat((1.0 - x) / 0.20 + 0.0)) , e = pTip(min((w - y) * 0.86, min(l.x + 0.05, L - l.x)), l.x); vec2 h = vec2((x - 0.74) * L, y); float hw = W * (0.42 - 0.10 * kOpt) * pOn(x, 0.42, 0.66), hole = min((hw - y) * 0.9, min((x - 0.44), 0.90 - x) * L); e = min(e, -hole); if (e < -0.6) return e;
    float mid = 0.5 * (w + hw), v = (y - mid) / max(0.5 * (w - hw), 0.1); vec2 n = vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0); if (hw < 0.05) v = y / max(w, 0.1); sN = vec3(n * clamp(v, -1.0, 1.0) * 0.88 - kD * 0.12, 0.55); iron(l, abs(v), 0.0); return e;
}
// One link: flat (an oval with its hole) or on its edge (a bar with round ends). wear: how far it is eaten.
float link(vec2 l, float wear)
{
    float L = kS.x, W = 0.5 * kS.y, th = (0.62 + 0.20 * kOpt) * (1.0 - 0.45 * wear) * mix(1.0, 0.8, pOn(W, 1.2, 0.9)); vec2 c = vec2(l.x - 0.5 * L, l.y); float flat_ = kS.y > 0.36 * L ? 1.0 : 0.0, hw = flat_ > 0.5 ? W - th : 0.0, a = max(0.5 * L - th - hw, 0.0); vec2 q = vec2(max(abs(c.x) - a, 0.0) * sign(c.x), c.y); float r = length(q), d = abs(r - hw), e = th - d;
    if (wear > 0.01) e -= wear * 0.75 * (0.5 + 0.5 * sin(5.1 * c.x + 2.0 * wear) * sin(4.3 * c.y + 1.0)); if (e < -0.6) return e;
    vec2 o = q / max(r, 0.01), g = (kD * o.x + vec2(-kD.y, kD.x) * o.y) * (r > hw ? 1.0 : -1.0); float v = fxSat(d / th); sN = vec3(g * v * 0.92, sqrt(max(1.0 - 0.85 * v * v, 0.06))); iron(l + 5.0, 1.0 - v, wear); return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { float e = kHoop(p); if (e > -0.6) iron(p, 1.0 - kV, 0.0); return e; }
    if (s < 6)
    {
        // The chain runs slowly into the point: as one link is gone at the end, the next is there. (Those on their edge below, those that lie flat above.)
        int j = s < 3 ? 2 * s : 2 * (s - 3) + 1; vec2 a = pNo(j - 1), b = pNo(j), v = b - a; float d = length(v); if (d < 1.2 || abs(pNo(0).x) + abs(pNo(0).y) < 3.0) return -99.0; kD = v / d; float f = float(j), ti = j == 1 || j == 3 || j == 5 ? 0.0 : 1.0, gone = 0.5 + 0.5 * sin(0.45 * pL.x), wear = fxSat((f - 3.4) * 0.42 + 0.35 * gone * step(3.5, f));
        kS = vec2(d + 1.9, (ti > 0.5 ? 1.3 : 3.7) * (1.0 - 0.03 * f)); vec2 q = p - a + kD * 0.95, l = vec2(dot(q, kD), dot(q, vec2(-kD.y, kD.x))); if (kFar(l, 2.0)) return -99.0; return link(l, wear);
    }
    int i = 13 - s; vec2 l = kOf(p, i); if (kFar(l, 9.0)) return -99.0; if (kI == 3) return link(l, 0.0); if (kI > 0) return nail(l);
    float e = kSliver(l); if (e > -0.6) iron(l, kV, 0.0); return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},43260(e,t,i){i.d(t,{s:()=>a});let a=`
// What They Took, as what it does: it takes what is yours. A dark disc, turned on a lathe, and a hole in it; light runs into it and doesn't come out again.
#define KP 10
#define KLINE vec3(0.0012, 0.0016, 0.0026)
#define PALE vec3(0.50, 0.80, 1.0)
// The needle: dark steel, a channel from its tip to its end, light runs back in it.
float needle(vec2 l)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.30 * kOpt), x = l.x, u = fxSat(x / (0.72 * L)), w = W * (0.06 + 0.94 * u * (1.5 - 0.5 * u)), y = abs(l.y), e = pTip(min((w - y) * 0.9, min(x + 0.05, L - x)), x); if (e < -0.6) return e; float v = y / max(w, 0.1), ch = pOn(v, 0.34, 0.20) * pOn(x, 0.8, 2.4), T = pL.x, q = fract(-x / 9.0 + 0.75 * T), go = pOn(q, 0.0, 0.7) * pOn(q, 1.0, 0.92) * (1.0 - 0.85 * pL.y);
    sN = vec3(vec2(-kD.y, kD.x) * (l.y < 0.0 ? -1.0 : 1.0) * mix(0.62, 0.10, pOn(v, 0.75, 0.60)), 0.78); kIs(mix(vec3(0.16, 0.17, 0.20), vec3(0.62, 0.65, 0.72), pOn(v, 0.60, 0.72)), 1.0, 0.18); sC *= 1.0 - 0.85 * ch; sE = PALE * ch * (0.10 + (0.75 + 0.7 * pL.z) * go); return e;
}
float disc(vec2 p)
{
    float R = pR.z * pQ.w; if (R < 0.8) return -99.0; vec2 c = pR.xy; if (pB0.w > 20.0 && c.x < 20.0) c = pB0.xy + (pB0.w + 0.62 * R) * vec2(cos(pB0.z), sin(pB0.z)); vec2 v = p - c; float r = length(v), e = R - r; if (e < -0.6) return e; float q = r / R, a = atan2(v.y, v.x), T = pL.x; vec2 o = v / max(r, 0.01), n = vec2(-o.y, o.x);
    // (Turned steel: fine rings, a light on it like on a record; a raised rim cut into sixteen; a throat that goes down to nothing.)
    float gr = sin(r * 7.0), ri = pOn(q, 0.80, 0.84), cu = pOn(abs(fract(a * 16.0 / 6.2831853) - 0.5), 0.10, 0.04) * ri * (1.0 - 0.6 * kOpt), th = pOn(q, 0.44, 0.34), an = pow(abs(dot(o, normalize(vec2(0.55, 0.83)))), 10.0); sN = vec3(o * (0.10 * gr * (1.0 - kOpt) + 0.55 * pOn(q, 0.93, 1.0) - 0.5 * pOn(abs(q - 0.80), 0.03, 0.0) - 0.75 * pOn(abs(q - 0.41), 0.07, 0.01)), 0.84);
    kIs(mix(vec3(0.090, 0.098, 0.120), vec3(0.34, 0.36, 0.41), ri) * (1.0 + 2.4 * an * (1.0 - ri)), 1.0, 0.26); sC *= 1.0 - 0.8 * cu; float dk = 1.0 - pOn(q, 0.36, 0.10) * 1.0; sC *= mix(1.0, 0.03 * dk, th); sP.y = mix(sP.y, 1.0, th); sP.x *= 1.0 - th;
    // (Light in long threads that turn inward, faster the nearer they are; in the throat it is gone.)
    float w = a + 2.6 * log(max(q, 0.05)) + 1.5 * T, k = w * 7.0 / 6.2831853, h = fxH1(floor(k) - 7.0 * floor(floor(k) / 7.0) + 0.5), thr = pOn(abs(fract(k) - 0.5), 0.17 + 0.10 * kOpt, 0.02) * pOn(fract(0.55 * T + h + 0.8 * q), 0.0, 0.35) * pOn(fract(0.55 * T + h + 0.8 * q), 1.0, 0.6); sE = PALE * thr * pOn(q, 0.82, 0.70) * pOn(q, 0.10, 0.36) * (1.0 + 0.5 * pL.z) * (1.0 - 0.80 * pL.y * step(20.0, pB0.w)); sE += PALE * 0.55 * pOn(abs(q - 0.415), 0.05, 0.01) * (0.35 + 0.65 * pL.z) * (1.0 - 0.8 * pL.y * step(20.0, pB0.w)); return e;
}
float sPart(vec2 p, int s)
{
    if (s == 0) { if (pR.w > 2.5) return -99.0; float e = kHoop(p); if (e > -0.6) { kIs(vec3(0.30, 0.32, 0.37), 1.0, 0.18); sE = PALE * pOn(kV, 0.34, 0.1) * 0.7; } return e; } if (s == 9) return pR.w > 2.5 ? disc(p) : -99.0;
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return needle(l);
    float e = kSliver(l); if (e > -0.6) { kIs(mix(vec3(0.16, 0.17, 0.20), vec3(0.62, 0.65, 0.72), pOn(kV, 0.5, 0.7)), 1.0, 0.18); sE = PALE * pOn(kV, 0.34, 0.1) * 0.7; } return e;
}
void kUnder(vec2 p)
{
    // What is drawn out of the spot: hairs of light from all round it that run to the tip.
    if (pB0.w > 20.0 && pL.z > 0.02) { float r = length(p), T = pL.x; if (r < 17.0) { float a = atan2(p.y, p.x) + 0.10 * r, k = a * 11.0 / 6.2831853, i = floor(k); i -= 11.0 * floor(i / 11.0); float h = fxH1(i + 3.5), q = fract(0.75 * T + h * 3.0), R = mix(15.5 - 4.0 * h, 1.0, q * q), d = length(vec2(max(abs(r - R - 1.8 * (1.0 - q)) - 1.8 * (1.0 - q), 0.0), (fract(k) - 0.5) * r * 0.571)); pLay(PALE, pL.z * (1.0 - pL.y) * 0.95 * pOn(d, 0.42 + 0.28 * kOpt, 0.05) * pOn(q, 0.0, 0.25)); } }
}
void kOver(vec2 p) {}
`},7269(e,t,i){i.d(t,{l:()=>a});let a=`
// One Becomes Two, as what it is: they were the same sword the whole time. Black, the edge white; each hollow along its back, so that the other one fits in.
#define KP 9
#define KLINE vec3(0.0012, 0.0012, 0.0020)
float half_(vec2 l, float sm)
{
    float L = kS.x, W = 0.5 * kS.y * (1.0 + 0.22 * kOpt), x = l.x, X = x / L, sg = sm > 0.5 ? -1.0 : 1.0, y = l.y * sg, u = fxSat(X / 0.42), bel = W * u * (1.7 - 0.7 * u) * (1.0 - 0.30 * pOn(X, 0.55, 1.0)), bk = W * (0.10 + 0.72 * fxSat(X / 0.55)) , e = min((bel + y) * 0.88, (bk - y) * 0.92); e = min(e, min(x + 0.05, (L - x) * 0.9 - 0.5 * y)); 
    // (Cut out of its back: a long slot, open to the end on the long one, a hole for the fingers on the short.)
    float sl = sm < 0.5 ? min(min(X - 0.40, 0.88 - X) * L * 0.6, (0.20 + 0.06 * kOpt) * kS.y - abs(y - 0.34 * W)) : min(min(X - 0.52, 0.90 - X) * L * 0.6, 0.22 * kS.y - abs(y - 0.22 * W)); sl *= 1.0; e = pTip(min(e, -sl), x); if (e < -0.6) return e;
    float v = y / max(y < 0.0 ? bel : bk, 0.1); vec2 n = vec2(-kD.y, kD.x) * sg; float ed = pOn(v, -0.36, -0.46), li = pOn(abs(v + 0.41), 0.10, 0.03), ri = pOn(-sl, 0.42, 0.18); sN = vec3(n * (ed > 0.5 ? -0.58 : 0.16 + 0.42 * pOn(v, 0.55, 0.75)), 0.79); kIs(mix(vec3(0.020, 0.021, 0.028) * (1.0 + 2.5 * kOpt), vec3(0.93, 0.94, 0.97), ed), 0.45 * ed, mix(0.16, 0.10, ed)); sC *= 1.0 - 0.8 * li; sC = mix(sC, vec3(0.16, 0.17, 0.20), 0.7 * ri);
    // (Along the white: what is in it, a cold light, stronger where the two are near each other.)
    sE = vec3(0.32, 0.55, 1.0) * li * (0.18 + 0.75 * pL.z) + fxV3(0.34) * ed * (1.0 - li); return e;
}
float sPart(vec2 p, int s)
{
    if (s < 1) { float e = kHoop(p); if (e > -0.6) { kIs(mix(vec3(0.020, 0.021, 0.028), vec3(0.93, 0.94, 0.97), pOn(length(p - pR.xy) - pR.z, -0.15, 0.10)), 0.5, 0.14); } return e; }
    int i = 8 - s; vec2 l = kOf(p, i); if (kFar(l, 3.0)) return -99.0; if (kI > 0) return half_(l, kI == 2 ? 1.0 : 0.0);
    float e = kSliver(l); if (e > -0.6) { kIs(mix(vec3(0.94, 0.95, 0.98), vec3(0.020, 0.021, 0.028), l.y > 0.0 ? 1.0 : 0.0), 0.5, 0.14); } return e;
}
void kUnder(vec2 p) {}
void kOver(vec2 p) {}
`},71957(e,t,i){i.d(t,{G:()=>O});let a={snow:{arrow:.53,pointer:.51,text:.68,wait:.86,progress:.53,crosshair:.83,"not-allowed":.7,grab:.86,grabbing:.8,help:.53,move:.77,cell:.7,copy:.53,alias:.53,"zoom-in":.5,"zoom-out":.5,"context-menu":.53,"nw-resize":1.03,"ne-resize":1.03,"sw-resize":1.03,"se-resize":1.03,"w-resize":.96,"e-resize":.96,"n-resize":.96,"s-resize":.96,"ew-resize":.78,"ns-resize":.78,"nwse-resize":.8,"nesw-resize":.8},phone:{arrow:.677,pointer:.677,text:.688,wait:.8,progress:.677,crosshair:.72,"not-allowed":.72,grab:.72,grabbing:.641,help:.677,move:.72,cell:.72,copy:.677,alias:.677,"zoom-in":.566,"zoom-out":.566,"context-menu":.677,"nw-resize":.784,"ne-resize":.784,"sw-resize":.781,"se-resize":.781,"w-resize":.984,"e-resize":.984,"n-resize":.984,"s-resize":.984,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},back:{arrow:.712,pointer:.707,text:.698,wait:.72,progress:.712,crosshair:.72,"not-allowed":.72,grab:.954,grabbing:.62,help:.712,move:.72,cell:.72,copy:.712,alias:.712,"zoom-in":.566,"zoom-out":.566,"context-menu":.712,"nw-resize":.784,"ne-resize":.784,"sw-resize":.784,"se-resize":.781,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},scatter:{arrow:.572,pointer:.651,text:.688,wait:.72,progress:.572,crosshair:.723,"not-allowed":.72,grab:.72,grabbing:.801,help:.572,move:.72,cell:.72,copy:.572,alias:.572,"zoom-in":.563,"zoom-out":.563,"context-menu":.572,"nw-resize":.78,"ne-resize":.768,"sw-resize":.765,"se-resize":.768,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},ties:{arrow:.623,pointer:.619,text:.704,wait:.72,progress:.623,crosshair:.73,"not-allowed":.72,grab:.72,grabbing:.675,help:.623,move:.72,cell:.72,copy:.623,alias:.623,"zoom-in":.566,"zoom-out":.566,"context-menu":.623,"nw-resize":.787,"ne-resize":.787,"sw-resize":.787,"se-resize":.787,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.984,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},night:{arrow:.636,pointer:.636,text:.688,wait:.831,progress:.636,crosshair:.72,"not-allowed":.72,grab:.843,grabbing:.65,help:.636,move:.72,cell:.72,copy:.636,alias:.636,"zoom-in":.563,"zoom-out":.563,"context-menu":.636,"nw-resize":.78,"ne-resize":.777,"sw-resize":.774,"se-resize":.768,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.976,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},rods:{arrow:.66,pointer:.59,text:.66,wait:.72,progress:.66,crosshair:.72,"not-allowed":.72,grab:.644,grabbing:.67,help:.66,move:.72,cell:.707,copy:.66,alias:.66,"zoom-in":.544,"zoom-out":.544,"context-menu":.66,"nw-resize":.736,"ne-resize":.724,"sw-resize":.734,"se-resize":.734,"w-resize":.955,"e-resize":.929,"n-resize":.955,"s-resize":.903,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},body:{arrow:.659,pointer:.778,text:.688,wait:.745,progress:.659,crosshair:.72,"not-allowed":.72,grab:.72,grabbing:.72,help:.659,move:.72,cell:.72,copy:.659,alias:.659,"zoom-in":.566,"zoom-out":.566,"context-menu":.659,"nw-resize":.784,"ne-resize":.784,"sw-resize":.784,"se-resize":.784,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},shop:{arrow:.649,pointer:.744,text:.71,wait:.636,progress:.649,crosshair:.723,"not-allowed":.72,grab:.535,grabbing:.72,help:.649,move:.72,cell:.72,copy:.649,alias:.649,"zoom-in":.537,"zoom-out":.537,"context-menu":.649,"nw-resize":.768,"ne-resize":.765,"sw-resize":.765,"se-resize":.768,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},bells:{arrow:.56,pointer:.56,text:.688,wait:.826,progress:.56,crosshair:.723,"not-allowed":.72,grab:.72,grabbing:.98,help:.56,move:.72,cell:.72,copy:.56,alias:.56,"zoom-in":.566,"zoom-out":.566,"context-menu":.56,"nw-resize":.784,"ne-resize":.784,"sw-resize":.784,"se-resize":.784,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},two:{arrow:.622,pointer:.622,text:.688,wait:.72,progress:.622,crosshair:.72,"not-allowed":.72,grab:.72,grabbing:.611,help:.622,move:.72,cell:.72,copy:.622,alias:.622,"zoom-in":.563,"zoom-out":.563,"context-menu":.622,"nw-resize":.78,"ne-resize":.768,"sw-resize":.768,"se-resize":.78,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},took:{arrow:.639,pointer:.705,text:.688,wait:.732,progress:.639,crosshair:.723,"not-allowed":.72,grab:.72,grabbing:.72,help:.639,move:.72,cell:.72,copy:.639,alias:.639,"zoom-in":.566,"zoom-out":.566,"context-menu":.639,"nw-resize":.781,"ne-resize":.781,"sw-resize":.781,"se-resize":.781,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},bow:{arrow:.69,pointer:.827,text:.688,wait:.745,progress:.69,crosshair:.733,"not-allowed":.72,grab:.72,grabbing:.684,help:.69,move:.72,cell:.72,copy:.69,alias:.69,"zoom-in":.571,"zoom-out":.571,"context-menu":.69,"nw-resize":.784,"ne-resize":.784,"sw-resize":.784,"se-resize":.784,"w-resize":.974,"e-resize":.984,"n-resize":.974,"s-resize":.984,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},names:{arrow:.724,pointer:.716,text:.72,wait:.864,progress:.724,crosshair:.81,"not-allowed":.72,grab:.737,grabbing:1.064,help:.724,move:.72,cell:.72,copy:.724,alias:.724,"zoom-in":.595,"zoom-out":.595,"context-menu":.724,"nw-resize":.819,"ne-resize":.819,"sw-resize":.819,"se-resize":.819,"w-resize":1.024,"e-resize":1.035,"n-resize":1.024,"s-resize":1.024,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.734,"nesw-resize":.734},fire:{arrow:.641,pointer:.641,text:.688,wait:.758,progress:.641,crosshair:.72,"not-allowed":.72,grab:.72,grabbing:.84,help:.641,move:.72,cell:.72,copy:.641,alias:.641,"zoom-in":.544,"zoom-out":.544,"context-menu":.641,"nw-resize":.753,"ne-resize":.768,"sw-resize":.72,"se-resize":.734,"w-resize":.964,"e-resize":.937,"n-resize":.974,"s-resize":.905,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},hurry:{arrow:.668,pointer:.792,text:.688,wait:.939,progress:.668,crosshair:.72,"not-allowed":.72,grab:.737,grabbing:.728,help:.668,move:.72,cell:.72,copy:.668,alias:.668,"zoom-in":.571,"zoom-out":.571,"context-menu":.668,"nw-resize":.784,"ne-resize":.784,"sw-resize":.784,"se-resize":.784,"w-resize":.974,"e-resize":.984,"n-resize":.974,"s-resize":.984,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},measured:{arrow:.56,pointer:.56,text:.688,wait:.8,progress:.56,crosshair:.723,"not-allowed":.72,grab:.72,grabbing:.72,help:.56,move:.72,cell:.72,copy:.56,alias:.56,"zoom-in":.566,"zoom-out":.566,"context-menu":.56,"nw-resize":.784,"ne-resize":.781,"sw-resize":.781,"se-resize":.781,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},shadow:{arrow:.701,pointer:.701,text:.704,wait:.72,progress:.701,crosshair:.744,"not-allowed":.72,grab:.724,grabbing:.843,help:.701,move:.72,cell:.72,copy:.701,alias:.701,"zoom-in":.587,"zoom-out":.587,"context-menu":.701,"nw-resize":.801,"ne-resize":.801,"sw-resize":.801,"se-resize":.801,"w-resize":1.035,"e-resize":1.035,"n-resize":1.035,"s-resize":.994,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},seen:{arrow:.668,pointer:.668,text:.688,wait:.859,progress:.668,crosshair:.723,"not-allowed":.72,grab:.826,grabbing:.72,help:.668,move:.72,cell:.72,copy:.668,alias:.668,"zoom-in":.566,"zoom-out":.566,"context-menu":.668,"nw-resize":.784,"ne-resize":.784,"sw-resize":.784,"se-resize":.784,"w-resize":.974,"e-resize":.974,"n-resize":.974,"s-resize":.974,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72},later:{arrow:.689,pointer:.747,text:.704,wait:.732,progress:.689,crosshair:.75,"not-allowed":.72,grab:.718,grabbing:.62,help:.689,move:.72,cell:.72,copy:.689,alias:.689,"zoom-in":.574,"zoom-out":.574,"context-menu":.689,"nw-resize":.79,"ne-resize":.79,"sw-resize":.79,"se-resize":.787,"w-resize":.994,"e-resize":1.014,"n-resize":.994,"s-resize":.984,"ew-resize":.72,"ns-resize":.72,"nwse-resize":.72,"nesw-resize":.72}},{cos:o,sin:n,atan2:s,min:r,max:l,abs:f,PI:p,floor:c}=Math,v=s(-.799,.602),h=e=>(e=r(l(e,0),1))*e*(3-2*e),x=e=>{e.s[55]=0,e.s[50]=0},w=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:v,o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1.5;for(let n=0;n<8;n++)e.s.set([t,i,a,0,o,0],6*n);x(e)},d=function(e,t,i){let a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:.006;e.s[6*t+4]=i,e.s[6*t+5]=a},k=function(e,t,i,a,s,r,l){let f=arguments.length>7&&void 0!==arguments[7]?arguments[7]:.006,c=arguments.length>8&&void 0!==arguments[8]?arguments[8]:0,v=arguments.length>9&&void 0!==arguments[9]?arguments[9]:0;for(let h=0;h<i;h++){let x=a+2*h*p/i,w=o(x),d=n(x);e.to(t+h,c+s*w,v+s*d,c+r*w,v+r*d,l,f)}},m=function(e,t,i,a,o,n,s){let r=arguments.length>7&&void 0!==arguments[7]?arguments[7]:.006;return e.to(t,.602*i- -.799*a,-.799*i+.602*a,.602*o- -.799*n,-.799*o+.602*n,s,r)},u=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:900;return{hold:t,at:[0,1,2,3,4,5].flatMap(t=>[.602*e*t,-.799*e*t])}};function b(e,t,i){if("crosshair"===e||"move"===e||"cell"===e)for(let a=0;a<4;a++)d(t,a,"move"===e?i:.8*i);else/^(ew|ns|nwse|nesw)-/.test(e)?(d(t,0,i),d(t,1,i)):e.endsWith("-resize")&&d(t,0,i)}let y={at:(()=>{let e=[0,0];for(let[t,i]of[-24,-78,-134,-118,-52].entries())e.push(e[2*t]+4.4*o(i*p/180),e[2*t+1]+4.4*n(i*p/180));return e})()},g={at:(()=>{let e=[0,0];for(let[t,i]of[20,-62,-150,-96,-10].entries())e.push(e[2*t]+3.7*o(i*p/180),e[2*t+1]+3.7*n(i*p/180));return e})(),stiff:1200},z=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return{own:t,keep:!0,pace:1,wide:1,tailWhenWanted:!1,link:2.6,ring:.8,swell:0,fit:t=>{var i;return(null==(i=a[e])?void 0:i[t])??.6},...i}},O={snow:z("snow",function(e,t,i,a){let s=i.s;for(let e=0;e<8;e++)0===s[6*e+3]&&(s[6*e]=s[6*e+1]=0,s[6*e+2]=v+e*p/3+p,s[6*e+4]=7);if(i.lean){for(let e of(a.to(0,0,0,18.662,-24.769000000000002,2.6,.03),[1,2]))s.set([0,0,v+e*p/3+p,0,7,0],6*e);i.tail=1}if("arrow"===e||"copy"===e||"context-menu"===e||"text"===e)a.ring(0,0,0,3,v,6.3,0,0);else if("pointer"===e)a.ring(0,0,0,3,v,6.3,0,0),[6,10.4,7.2,11.2,6.8].forEach((e,t)=>{let i=1+t,s=v+i*p/3,r=o(s),l=n(s);a.to(i,e*r,e*l,0*r,0*l,7.2)}),i.want=1;else if("grab"===e||"grabbing"===e){let r="grabbing"===e,l=p/6+(r?0:.03*n(.9*t));a.none();for(let e=0;e<8;e++)s.set([0,0,0,0,7,0],6*e);for(let e=1;e<7;e++){let t=l+e*p/3,i=o(t),s=n(t),f=r?6.6:e%2?11:9.4,c=3*!r;a.to(e,f*i,f*s,c*i,c*s,7)}a.ring(0,0,8*!!r,3,l,6.3,0,+!!r),i.want=r?1:.3,i.tail=0}else if("wait"===e){let e=1.9*t,r=o(e),l=n(e);a.none();for(let e=1;e<8;e++)s.set([0,0,0,0,1.5,0],6*e);a.to(0,9.4*r,9.4*l,-8.6*r,-8.6*l,2.2,.026),a.ring(0,0,10,.8,e+p-4.9,4.9,0),i.want=0}else if("progress"===e)a.ring(26,-5,5,.75,2.6*t,4.9,0);else if("not-allowed"===e)s[51]=1.15,s[4]=s[10]=3.1;else if("zoom-in"===e||"zoom-out"===e)s[51]=1.15,a.to(0,6.6,-6.6,19.5,-19.5,3,-.012);else if("move"===e)for(let e=0;e<4;e++)s[6*e+4]=4.2;else if(e.endsWith("-resize")){let t=/^(ew|ns|nwse|nesw)-/.test(e),i=-o(s[2]),r=-n(s[2]),l=(e,t,o,n,s)=>{for(let l of[1,-1])a.to(e+(l>0?0:1),t*(i*(o-8.2)-l*r*n),t*(r*(o-8.2)+l*i*n),t*i*(o-1.7),t*r*(o-1.7),s,-.07*l)};if(t){for(let[e,t]of[[0,1],[1,-1]])a.to(e,t*i*15,t*r*15,-.8*t*i,-.8*t*r,3.2);l(2,1,15,4.4,1.7),l(4,-1,15,4.4,1.7)}else a.to(0,14*i,14*r,-7.5*i,-7.5*r,3.4),l(1,1,14,4.8,1.9)}},{keep:!1,tailWhenWanted:!0,link:4.4,silk:y,swell:.16}),phone:z("phone",function(e,t,i,a){let s=i.s,r=.68*t-c(.68*t),l=(e,t,i,s,r,l)=>{let f=e+s*o(i),p=t+s*n(i);for(let[e,t]of[[1,1],[2,-1]])a.to(e,f-s*o(i+t*l),p-s*n(i+t*l),f,p,r,.006)};if(i.lean&&(a.to(0,0,0,17.458,-23.171000000000003,1,.006),l(0,0,v,30,4.6,0),i.tail=0),"arrow"===e||"copy"===e||"context-menu"===e)a.ring(0,0,0,1.5,0,6.3,0,0);else if("pointer"===e)l(0,0,v,30,4.6,a.down?.012:.15),a.ring(0,0,11,1.5,0,6.3,r),i.want=1;else if("wait"===e)w(i),a.ring(0,0,10.5,2.5,0,6.3,-2.6*t),i.want=1;else if("progress"===e)a.ring(26,-5,5.6,2.5,0,6.3,-2.6*t);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),a.to(0,0,12,0,-11,1,.006),l(0,12,-p/2,24,7,.42*!t),a.ring(0,0,0,1.5,0,6.3,0,0),i.want=t?1:.5,i.tail=0}else("zoom-in"===e||"zoom-out"===e)&&(s[51]=1.2)}),back:z("back",function(e,t,i,a){let s=i.s,r=(e,i,s,r,l,f,c,v)=>{for(let h=0;h<i;h++){let x=v+2*h*p/i+.16*n(2.2*t+2.1*h),w=x-f/l;a.to(e+h,s+l*o(w),r+l*n(w),s+l*o(x),r+l*n(x),c,.006)}};if(i.lean){for(let e of(m(a,0,0,0,10.5,0,6),[1,2]))m(a,e,12,1===e?2:-2,12,0,2,.2);s[9]=s[15]=0,i.tail=.82}if("pointer"===e){let e=a.down;for(let[t,o]of(i.tail=e?.7:1.22,i.want=1,[[1,1],[2,-1]]))m(a,t,e?.3:-2.6,o*(e?1.5:4.6),e?11:9.5,o*(e?3.6:6.4),2.5,-.13*o)}else if("wait"===e)w(i),r(0,6,0,0,9,7.2,4.6,-1.4*t),a.ring(0,0,9,.35,0,6.3,0),i.want=.5;else if("progress"===e)r(3,3,26,-5,4.4,6,3.4,-2.4*t),a.ring(26,-5,4.4,.35,0,6.3,0);else if("text"===e)w(i),a.to(0,0,12.2,0,5.6,4.6,.006),a.to(1,0,-12.2,0,-5.6,4.6,.006),a.to(2,0,7,0,-7,1);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i);for(let e=0;e<4;e++){let i=p/4+e*p/2+.5*!!t,s=o(i),r=n(i),l=t?1:12,f=t?10:4;a.to(e,l*s,l*r,f*s-(t?3*r:0),f*r+(t?3*s:0),5.4,.006)}i.want=t?1:.4,i.tail=0}else if("not-allowed"===e)for(let e of[0,1])d(i,e,4.6);else("zoom-in"===e||"zoom-out"===e)&&d(i,0,5);b(e,i,5.6)},{tailWhenWanted:!0,link:4.6,silk:u(4.6)}),scatter:z("scatter",function(e,t,i,a){let s=i.s,r=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1;return a.ring(e,t,i,3,0,6.3,0,o)};if(i.lean){for(let e of(m(a,0,0,0,29,0,3.3),[1,2]))s[6*e+3]=0;i.tail=0}if("help"!==e){if("arrow"===e||"copy"===e||"context-menu"===e||"alias"===e)r(0,0,0,0);else if("pointer"===e)m(a,0,0,0,14,0,2.8),r(0,0,a.down?9:15),i.want=1;else if("wait"===e)w(i),a.ring(0,0,9+.6*n(1.3*t),4,0,6.3,0),i.want=1;else if("progress"===e)a.ring(26,-5,4.6,4,0,6.3,0);else if("grab"===e||"grabbing"===e){let s="grabbing"===e;w(i);for(let e=0;e<5;e++){let i=p/2+2*e*p/5+(s?.5:.05*n(.8*t)),r=o(i),l=n(i),f=s?7.6:12;a.to(e,f*r,f*l,.6*r,.6*l,s?6.2:9.4,.012)}r(0,0,0,0),i.want=s?1:.4}else if("text"===e){for(let e of[0,1])d(i,e,2.4);r(0,0,0,0)}else("zoom-in"===e||"zoom-out"===e)&&d(i,0,3.6);b(e,i,4)}}),ties:z("ties",function(e,t,i,a){let s=(e,i,s,r,l,f,p)=>{let c=.62*n(2.3*t),v=s,h=r;for(let t=0;t<=i;t++){let s=c*(1+.1*t),r=n(s),x=-o(s),w=t===i?p:l;t===i?a.to(e+t,v+r*w,h+x*w,v,h,1.25*f,.006):a.to(e+t,v-.2*l*r,h-.2*l*x,v+1.2*l*r,h+1.2*l*x,t%2?.45*f:f,.018),v+=r*w,h+=x*w}};if(i.lean){for(let e of(m(a,0,0,0,15,0,5),[1,2]))i.s[6*e+3]=0;i.tail=1}if("pointer"===e){let e=a.down;i.want=1;for(let t=1;t<4;t++){let i=v+t*p/2,s=o(i),r=n(i),l=e?1.6:4.4,f=e?11:13.5;a.to(t,l*s,l*r,f*s+4*r,f*r-4*s,2.1,.17)}}else if("wait"===e)w(i),s(0,4,0,12,3.6,4.4,10),i.want=.4;else if("progress"===e)x(i),s(3,3,26,3,2.6,3.4,7);else if("text"===e)w(i),a.to(0,0,12,0,4.6,3.6,.006),a.to(1,0,-12,0,-4.6,3.6,.006),a.to(2,0,6.6,0,1.2,3,.018),a.to(3,0,2.7,0,-2.7,1.4,.018),a.to(4,0,-1.2,0,-6.6,3,.018);else if("grab"===e||"grabbing"===e){let t="grabbing"===e,o=t?.4:3.6,n=t?7.4:10;for(let[e,s]of(w(i),[[0,1],[1,-1]]))a.to(e,s*o,n,s*(t?6:8),-.8*n,3,.26*s),a.to(e+4,s*o,-n,s*(t?6:8),.8*n,3,-(.26*s)),a.to(e+2,s*(t?5.6:7.8),0,s*(t?11.4:13.6),0,3.6,.018);i.want=t?1:.4,i.tail=0}else("zoom-in"===e||"zoom-out"===e)&&d(i,0,4.6);b(e,i,5)},{tailWhenWanted:!0,link:3.7,silk:u(3.7)}),night:z("night",function(e,t,i,a){let o=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:-.45,n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1;return a.ring(e,t,i,4,0,6.3,o,n)};if(i.lean){for(let e of(m(a,0,0,0,31,0,3.2),[1,2]))i.s[6*e+3]=0;i.tail=0}if("arrow"===e)o(17.5,-3.5,4.8);else if("pointer"===e)o(0,0,a.down?7.6:10.6,v),i.want=1;else if("wait"===e)w(i),o(0,0,10,-.45),i.want=.7;else if("progress"===e)o(26,-5,5.4);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),k(a,0,4,p/4,t?3.4:13.4,t?11:5.6,3.2),o(0,0,t?5.2:4.6),i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,3.6);else if("text"===e)for(let e of[0,1])d(i,e,2.2);b(e,i,4)}),rods:z("rods",function(e,t,i,a){if(i.lean){for(let e of(m(a,0,0,0,31,0,3.4),[1,2]))i.s[6*e+3]=0;i.tail=0}if("pointer"===e){let e=a.down;for(let i=1;i<6;i++){let s=v+i*p/3,r=o(s),l=n(s),f=e?1.8:4.6+.4*n(1.7*t+2.4*i),c=f+12.5;a.to(i,f*r,f*l,c*r,c*l,2,.012)}i.want=1}else if("wait"===e)w(i),k(a,0,6,p/2,3,13,2.3,.012),i.want=.5;else if("progress"===e)x(i),k(a,2,6,p/2,1.6,6.8,1.4,.012,26,-5);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),k(a,0,6,p/2,t?1.4:5,t?11:15,2.3,.012),i.want=t?1:.5,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,3.4);else if("text"===e)for(let e of[0,1])d(i,e,2,.012);b(e,i,4)}),body:z("body",function(e,t,i,a){let s=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1;return a.ring(e,t,i,4,0,6.3,o,n)},r=n(1.1*t);if(i.lean&&(m(a,0,1.6,0,31,0,5),m(a,1,0,.5+.35*r,28.5,.7+.5*r,4.2,.012),i.s[15]=0,i.tail=0),"arrow"===e||"copy"===e||"context-menu"===e)s(12.943,-17.1785,1.7,0);else if("pointer"===e){if(!a.down){m(a,0,2.6,-1.6,31,-1.2,4.8);let e=v+.52+.03*r;a.to(1,0,0,27*o(e),27*n(e),4.4,.012)}s(12.943,-17.1785,2.2),i.want=1}else if("wait"===e){w(i);let e=-1.7*t,r=o(e),l=n(e);a.to(0,11*r,11*l,11*o(e-2.5),11*n(e-2.5),4,.006),a.to(1,-11*r,-11*l,-11*o(e-2.5),-11*n(e-2.5),4,.012),s(0,0,2.6,-2*t),i.want=.6}else if("progress"===e)s(26+3*n(2.2*t),-5,3.4,-3*n(2.2*t)/3.4*3);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;for(let e of(w(i),[1,-1]))a.to(e>0?0:1,e*(t?1.6:6),t?8.6:11,e*(t?2.2:2.6),t?-9:-11,5,e>0?.006:.012);s(0,+!t,t?1.9:2.8),i.want=t?1:.5,i.tail=0}else"text"===e?(d(i,0,2.6),d(i,1,2.6,.012)):("zoom-in"===e||"zoom-out"===e)&&d(i,0,4.4);if(b(e,i,4.8),"move"===e||"cell"===e||"crosshair"===e)for(let e of[1,3])i.s[6*e+5]=.012;/^(ew|ns|nwse|nesw)-/.test(e)&&(i.s[11]=.012)}),shop:z("shop",function(e,t,i,a){let s=function(e,t,i,o,n){let s=arguments.length>5&&void 0!==arguments[5]?arguments[5]:1;return a.ring(e,t,i,5,o-n/2,n,0,s)};if(i.lean&&(m(a,0,0,0,27,0,1.9,.012),m(a,1,0,0,20.4,0,2.7),m(a,2,20,0,31,0,3,.018),i.tail=0),"arrow"===e||"copy"===e||"context-menu"===e?s(0,0,0,0,.1,0):"pointer"===e?(a.down||(m(a,1,12,0,24,0,2.7),m(a,2,23.4,0,34,0,3,.018)),i.want=1):"wait"===e?(w(i),s(0,-8,17.5,p/2,.5+1.9*h(.5+.62*n(1.9*t))),i.want=.5):"progress"===e?s(26,-8.5,8.6,p/2,.5+1.9*h(.5+.62*n(1.9*t))):"grab"===e?(w(i),s(0,-10,21,p/2,2.2),i.want=.4):"grabbing"===e?(w(i),s(0,-10,19,p/2,.3),i.want=1):"text"===e?(w(i),a.to(0,0,9.6,0,-9.6,1.7,.012),a.to(1,0,11.4,0,6,2.4,.018),a.to(2,0,-11.4,0,-6,2.4,.018)):("zoom-in"===e||"zoom-out"===e)&&d(i,0,3,.018),b(e,i,3.2),"move"===e||"crosshair"===e||"cell"===e)for(let e=0;e<4;e++)d(i,e,2.6,.012);if(/^(ew|ns|nwse|nesw)-/.test(e)){let e=i.s[2],t=-o(e),s=-n(e);a.to(0,15*t,15*s,4.6*t,4.6*s,3,.018),a.to(1,-15*t,-15*s,-4.6*t,-4.6*s,3,.018),a.to(2,9*t,9*s,-9*t,-9*s,1.8,.012)}}),bells:z("bells",function(e,t,i,a){let s=(e,t,i,s,r,l)=>{let f=n(s),p=-o(s);a.to(e,t,i,t+(l+r)*f,i+(l+r)*p,2*r,.012)};if(i.lean){for(let e of(m(a,0,0,0,28,0,3.6),[1,2]))i.s[6*e+3]=0;i.tail=1,i.tx=16.6152,i.ty=-22.052400000000002}if("pointer"===e){let e=+!a.down;s(1,3,11,.42*e*n(9*t),3,3.4),s(2,-4,9,.42*e*n(9*t+2),2.5,2.8),i.want=1,a.ring(0,0,9,1.5,0,6.3,.9*t-c(.9*t))}else if("arrow"===e||"copy"===e||"context-menu"===e)a.ring(0,0,0,1.5,0,6.3,0,0);else if("wait"===e)w(i),s(0,0,11,.55*n(3.1*t),5.6,9),i.want=.6;else if("progress"===e)x(i),s(3,26,3,.6*n(3.1*t),3.4,5);else if("grab"===e||"grabbing"===e){let a="grabbing"===e;w(i),a?(s(0,-2.9,5,.1,3.4,2),s(1,2.9,5,-.1,3.4,2)):(s(0,-1,11,-.46+.05*n(2*t),4.4,9),s(1,1,11,.46+.05*n(2.3*t),4.4,9)),i.want=a?1:.4,i.tail=0}else if("text"===e)for(let e of[0,1])d(i,e,2.4);else("zoom-in"===e||"zoom-out"===e)&&d(i,0,4);b(e,i,4.4)},{tailWhenWanted:!0,link:1.6}),two:z("two",function(e,t,i,a){let s=i.s,r=(e,i,s,r,l)=>{let f=-1.5*t;for(let[p,c,v,x,w,d]of[[e,f,12,-12,4,.006],[i,f+1.571*h(.5-.62*o(1.9*t)),9.4,-8.4,3.4,.012]])a.to(p,s+l*v*o(c),r+l*v*n(c),s+l*x*o(c),r+l*x*n(c),l*w,d)};if(i.lean&&(m(a,0,0,0,31,0,4.2),m(a,1,7.5+.5*n(.9*t),2.3,27.5,3.3,3.2,.012),s[15]=0,i.tail=0),"pointer"===e){let e=5*!!a.down;a.to(0,-.602*e,.799*e,.602*(30-e),-.799*(30-e),4.2,.006),a.to(1,.602*e,.799*e,-.602*(22-e),-.799*(22-e),3.6,.012),i.want=1}else if("wait"===e)w(i),r(0,1,0,0,1),i.want=.6;else if("progress"===e)x(i),r(3,4,26,-5,.5);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),a.to(0,t?-.8:-7.6,12,t?-.6:-1.6,-12,4.6,.006),a.to(1,t?2.6:7.6,t?7:10,t?2.4:1.8,-11,4,.012),i.want=t?1:.4,i.tail=0}else"text"===e?(d(i,0,2.6),d(i,1,2.4,.012)):("zoom-in"===e||"zoom-out"===e)&&d(i,0,4);if(b(e,i,4.6),"move"===e||"cell"===e||"crosshair"===e)for(let e of[1,3])s[6*e+5]=.012;/^(ew|ns|nwse|nesw)-/.test(e)&&(s[11]=.012)}),took:z("took",function(e,t,i,a){let s=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1;return a.ring(e,t,i,4,0,6.3,0,o)};if(i.lean){for(let e of(m(a,0,0,0,25,0,2.9),[1,2]))i.s[6*e+3]=0;i.tail=0}if("arrow"===e||"copy"===e||"context-menu"===e)s(15.049999999999999,-19.975,4.6);else if("pointer"===e)s(15.049999999999999,-19.975,6),i.want=1;else if("wait"===e)w(i),s(0,0,11.4),i.want=.7;else if("progress"===e)s(26,-5,5.8);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),s(0,0,t?6:7);for(let e=0;e<3;e++){let i=p/2+2*e*p/3,s=t?4.6:9.4,r=s+5,l=o(i),f=n(i);a.to(e,s*l,s*f,r*l,r*f,3,.006)}i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,3);else if("text"===e)for(let e of[0,1])d(i,e,2);b(e,i,3.8)}),bow:z("bow",function(e,t,i,a){let s=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return a.ring(0,0,e,6,0,6.3,0,t)};if(i.lean&&(m(a,0,0,0,31,0,2.9),m(a,1,16.5,6.6,9.2,.4,1.9,.13),m(a,2,16.5,-6.6,9.2,-.4,1.9,-.13),i.tail=0),"arrow"===e)s(24);else if("pointer"===e){let e=a.down;for(let t of[1,-1])m(a,t>0?1:2,e?12:15.5,t*(e?11.6:10.2),7,.4*t,2.2,t*(e?.1:.17));s(e?12.6:30+.4*n(2*t)),i.want=1}else if("wait"===e){w(i);let e=h(.5-.6*o(1.7*t));for(let t of(a.to(0,0,12,0,-11,2.9,.006),[1,-1]))a.to(t>0?1:2,t*(10.6-1.6*e),2.4-2.8*e,.4*t,6.6,2.2,-t*(.08+.09*e));s(10+12.5*e),i.want=e}else if("grab"===e||"grabbing"===e){let t="grabbing"===e;for(let e of(w(i),a.to(0,0,12,0,-11,2.9,.006),[1,-1]))a.to(e>0?1:2,e*(t?3.4:10.6),t?-5:2,.4*e,6.6,2.2,-(.1*e));s(t?22:11),i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,3);else if("text"===e)for(let e of[0,1])d(i,e,2);b(e,i,3.8)}),names:z("names",function(e,t,i,a){let s=i.s,r=function(e,t,i,o,n){let s=arguments.length>5&&void 0!==arguments[5]?arguments[5]:1;a.ring(e,t,i,4,o,n,0,s)},f=t/3.2-c(t/3.2),v=5.5*h(f/.62),x=2+5.5*h((f-.62)/.38);if(i.lean){for(let e of(m(a,0,0,0,31,0,4),[1,2]))s[6*e+3]=0;i.tail=0}if("arrow"===e||"copy"===e||"context-menu"===e)r(0,0,9.6,.75,0,1);else if("pointer"===e)r(0,0,a.down?7:9.6,.75,a.down?4.3:3.1),i.want=1;else if("wait"===e)w(i),r(0,0,9,x,l(v+2-x,0)),i.want=.5;else if("progress"===e)r(26,-5,4.8,x,l(v+2-x,0));else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i);for(let e=0;e<6;e++){let i=p/2+e*p/3+.2*n(2.4*e),s=o(i),r=n(i),l=t?6.4:12.4-e%2*1.4,f=t?-2:4.6;a.to(e,f*s,f*r,l*s,l*r,t?7:4.6,.012)}i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,4);else if("text"===e)for(let e of[0,1])d(i,e,2.8,.018);if(b(e,i,4.6),"move"===e||"cell"===e||"crosshair"===e)for(let t=0;t<4;t++)d(i,t,"move"===e?5:3.8,.018);if(/^(ew|ns|nwse|nesw)-/.test(e))for(let e of[0,1])d(i,e,5,.018)}),fire:z("fire",function(e,t,i,a){if(i.lean){for(let e of(m(a,0,0,0,31,0,3.4),[1,2]))i.s[6*e+3]=0;i.tail=0}if("pointer"===e)k(a,1,4,p/2,a.down?2.6:5.4,a.down?9.4:12,3.8,.012),i.want=1;else if("wait"===e)w(i),a.ring(0,0,9.4,1.55,0,6.3,-2.2*t),i.want=.6;else if("progress"===e)a.ring(26,-5,4.7,1.05,0,6.3,-2.6*t);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i);for(let e=0;e<5;e++){let i=p/2+2*e*p/5,s=o(i),r=n(i);a.to(e,(t?8:12.6)*s,(t?8:12.6)*r,(t?.4:5)*s,(t?.4:5)*r,t?6.4:5,.012)}i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,4);else if("text"===e)for(let e of[0,1])d(i,e,2.4);b(e,i,4.6)}),hurry:z("hurry",function(e,t,i,a){let s=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1;return a.ring(e,t,i,4,0,6.3,0,o)},r=.5-.5*o(1.25*t);if(i.lean){for(let e of(m(a,0,0,0,31,0,4),[1,2]))i.s[6*e+3]=0;i.tail=0}if("arrow"===e||"copy"===e||"context-menu"===e)s(0,0,0,0);else if("pointer"===e)s(9.331,-12.384500000000001,9.6),i.want=1;else if("wait"===e){w(i),s(0,0,4+3*r);for(let e=0;e<8;e++){let t=p/2+e*p/4,i=o(t),s=n(t),l=7.4+(e%2?2.6:4.4)*r,f=2+3*r;a.to(e,l*i,l*s,f*i,f*s,2.5,.006)}i.want=.6*r}else if("progress"===e)s(26,-5,3.4+2.4*r);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),s(0,0,7*!!t,+!!t);for(let e=0;e<3;e++){let i=p/2+2*e*p/3,s=o(i),r=n(i);a.to(e,(t?10:13)*s,(t?10:13)*r,(t?.5:3.6)*s,(t?.5:3.6)*r,6,.006)}i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,4);else if("text"===e)for(let e of[0,1])d(i,e,2.4);b(e,i,5)}),measured:z("measured",function(e,t,i,a){let s=i.s,h=function(e,t,i,s,f,p,c,v,h){let x=arguments.length>9&&void 0!==arguments[9]?arguments[9]:99;for(let w=0;w<t;w++){let t=v+w*h,d=o(t),k=n(t),m=.5*p*r(l(x-w,0),1);a.to(e+w,i+f*d-m*k,s+f*k+m*d,i+f*d+m*k,s+f*k-m*d,c,.012)}};if(i.lean){for(let e of(m(a,0,0,0,31,0,2),[1,2]))s[6*e+3]=0;i.tail=1}if("pointer"===e){let e=a.down,t=v+p/4;for(let i=0;i<6;i++){let s=v+.28+(i+.5)/6*(2*p-.56),r=(e?6.2:9.6)/l(f(o(s-t)),f(n(s-t)))*.86,h=o(s),x=n(s),w=p/2*c((s-t+p/4)/(p/2))+t+p/2,d=e?2:2.7;a.to(1+i,r*h+d*o(w),r*x+d*n(w),r*h-d*o(w),r*x-d*n(w),2.1,.012)}i.want=1}else if("wait"===e){w(i);let e=(.42*t-c(.42*t))*11;h(0,8,0,0,9.4,5.4,2.5,p/2,-p/4,e<8.6?e:8*(1-(e-8.6)/2.4)),i.want=.6}else if("progress"===e){x(i);let e=(.5*t-c(.5*t))*7.5;h(3,5,26,-5,4.4,4,1.8,p/2,-2*p/5,e<5.6?e:5*(1-(e-5.6)/1.9))}else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),k(a,0,6,p/2,t?.6:4,t?9:13,1.9),i.want=t?1:.4,i.tail=0}else"text"===e?(d(i,0,1.7),d(i,1,1.7)):("zoom-in"===e||"zoom-out"===e)&&d(i,0,2.4);b(e,i,2.6)},{tailWhenWanted:!0,link:3.7,silk:g}),shadow:z("shadow",function(e,t,i,a){let s=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1;return a.ring(e,t,i,4,0,6.3,0,o)},r=v+.5+.06*n(.5*t);if(i.lean&&(m(a,0,0,0,31,0,6),a.to(1,0,0,19*o(r),19*n(r),1.9,.012),i.s[15]=0,i.tail=0),"arrow"===e||"copy"===e||"context-menu"===e)s(0,0,0,0);else if("pointer"===e)s(0,0,a.down?7.6:11.4),i.want=1;else if("wait"===e){w(i);let e=-1.5*t;a.to(0,-1.4*o(e),-1.4*n(e),11.4*o(e),11.4*n(e),7,.006),a.to(1,0,6.4,0,-1.6,2.2,.012),a.ring(0,0,11.4,.5,0,6.3,0),i.want=.4}else if("progress"===e){let e=-1.9*t;a.ring(26,-5,5.8,.45,0,6.3,0),a.to(3,26,-5,26+5.4*o(e),-5+5.4*n(e),3.8,.006)}else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),s(0,0,9.6*!!t,+!!t),t||k(a,0,4,p/4,3.4,13.6,6.4),i.want=t?1:.4,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,4.4,.012);else if("text"===e)for(let e of[0,1])d(i,e,2,.012);if("move"===e||"crosshair"===e||"cell"===e)for(let t=0;t<4;t++)d(i,t,"move"===e?4:3,.012);else if(e.endsWith("-resize"))for(let t of[0,1])(t<1||/^(ew|ns|nwse|nesw)-/.test(e))&&d(i,t,4.6,.012)}),seen:z("seen",function(e,t,i,a){let s=function(e,t,i){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1;return a.ring(e,t,i,4,0,6.3,0,o)};if(i.lean){for(let e of(m(a,0,0,0,31,0,5.2),[1,2]))i.s[6*e+3]=0;i.tail=0}if("arrow"===e||"copy"===e||"context-menu"===e)s(0,0,0,0);else if("pointer"===e)s(0,0,a.down?.6:6.6),i.want=1;else if("wait"===e)w(i),s(0,0,3.8+3*n(1.5*t)),i.want=1;else if("progress"===e)s(26,-5,2.6+.9*n(1.5*t));else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),s(0,0,t?.6:3.6);for(let e=0;e<4;e++){let i=p/4+e*p/2,s=o(i),r=n(i);a.to(e,(t?5.6:14)*s,(t?5.6:14)*r,(t?11:8)*s,(t?11:8)*r,3)}i.want=t?1:.6,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,4.6);else if("text"===e)for(let e of[0,1])d(i,e,2.8);b(e,i,5)}),later:z("later",function(e,t,i,a){let s=i.s,r=(e,t,i)=>a.ring(e,t,i,4,0,6.3,0),l=function(e,t,i,r,l){let p=arguments.length>5&&void 0!==arguments[5]?arguments[5]:0;for(let c of[1,-1]){let v=r+c*(.05+.62*e),h=r+c*(.02+.22*e),x=p+(c>0?0:1);for(let e of(a.to(x,t+28*l*o(v),i+28*l*n(v),t+2*l*o(r),i+2*l*n(r),5.6*l*c,.006),a.to(x+2,t+20*l*o(h),i+20*l*n(h),t+3*l*o(r),i+3*l*n(r),4.4*l*c,.012),[x,x+2]))s[6*e+4]=f(s[6*e+4])}},c=.1+.06*n(1.1*t);if(i.lean&&(i.tail=0,l(c,0,0,v,1.1,0),"arrow"!==e&&"pointer"!==e))for(let t of[2,3])("help"===e||"alias"===e||t<3)&&(s[6*t+3]=t<3?0:s[6*t+3]);if("arrow"===e)r(0,0,1.25);else if("pointer"===e){let e=a.down;l(e?.02:.8+.2*n(2.4*t),0,0,v,1),r(0,0,e?1.5:2.1),i.want=1}else if("wait"===e){w(i);let e=-1.6*t,a=o(e),s=n(e);l(.42+.34*n(5*t),7.6*a,7.6*s,e+p/2+.5,.52),r(9.4*o(e-.95),9.4*n(e-.95),1.9),i.want=.7}else if("progress"===e)r(26+4*o(2*t),-5+4*n(2*t),1.9);else if("grab"===e||"grabbing"===e){let t="grabbing"===e;w(i),l(t?.06:.95,0,11,-p/2,.86),r(0,11,1.9),i.want=t?1:.5,i.tail=0}else if("zoom-in"===e||"zoom-out"===e)d(i,0,4.4,.012);else if("text"===e)for(let e of[0,1])d(i,e,2.4,.012);if("move"===e||"crosshair"===e||"cell"===e)for(let t=0;t<4;t++)d(i,t,"move"===e?4.6:3.4,.012);else if(e.endsWith("-resize"))for(let t of[0,1])(t<1||/^(ew|ns|nwse|nesw)-/.test(e))&&d(i,t,5,.012)})}}}]);