"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["99467"],{91750(e,t,o){o.d(t,{default:()=>i});let i={id:"romance",name:"Romance",way:{x:[0,-.1,.62,.72,1.04,1,1],y:[0,.2,.38,.84,.91,1,1.05],z:[0,30,110,10,50,18,0],s:[0,.18,.62,.86,1.02,1.03,1.12],rx:[0,5,-7,7,-3,1,4],ry:[0,22,-26,16,-9,6,10],rz:[0,7,-7,5,-2.4,1.6,2.2]},shafts:.4,bloom:1.1,stand:[[4,-.1,1.15,80],[2,0,1.12,70],[4,0,1.18,70],[0,0,1.12,70],[4,.25,1.08,60],[8,-.1,1.12,70],[0,-.05,1.2,80]],letters:{front:"float front(vec2 p, float v) { return clamp(length(p / uHalf * vec2(0.8, 0.5)) + (fbm(p / uBig * 3.0) - 0.5) * 0.30, 0.0, 1.0); }",seam:"vec3 seam() { return vec3(1.0, 0.72, 0.72) * 0.75; }",rim:"vec4 rim() { return vec4(0.20, 0.04, 0.09, 0.82); }",flank:"vec3 flank(float deep, float light) { return mix(vec3(0.86, 0.52, 0.48), vec3(0.26, 0.09, 0.12), deep) * (0.5 + 0.8 * light); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    float sky = smoothstep(0.35, -0.7, r.y); vec3 rose = mix(vec3(0.70, 0.36, 0.36), vec3(1.0, 0.88, 0.82), sky * 0.75 + 0.25 * vn(vec2(q.x * 2.0, q.y * 60.0)));
    // The face is mother of pearl, set in the metal.
    float f = fbm(q * 1.8 + r.xy * 0.7), g = fbm(q * 5.0 + f * 2.0); vec3 pearl = mix(vec3(1.0, 0.965, 0.95), mix(uC, vec3(1.0), 0.45), smoothstep(0.35, 0.70, f)); pearl = mix(pearl, vec3(0.80, 0.93, 0.95), smoothstep(0.52, 0.72, g) * 0.45); pearl = mix(pearl, vec3(1.0, 0.82, 0.86), smoothstep(0.05, 0.40, v) * 0.75);
    pearl *= 0.96 + 0.07 * sin((f + g) * 34.0); vec3 c = mix(pearl, rose, smoothstep(0.12, 0.38, edge));
    c += edge * max(dot(n, normalize(vec3(-0.45, -0.80, 0.40))) - 0.25, 0.0) * vec3(1.1, 0.9, 0.85); c *= 1.0 - edge * 0.55 * clamp(dot(n, vec3(0.35, 0.85, 0.0)) * 1.5, 0.0, 1.0);
    return c + vec3(0.50, 0.42, 0.42) * sheen(p, r) * (0.5 + edge);
}`},ribbon:{n:1,half:.13,tail:2600,spin:.0023,lean:.9,glsl:`vec4 silk(float s, float y, float j)
{
    float w = 0.55 * smoothstep(0.0, 0.03, s) * smoothstep(1.0, 0.90, s), tw = sin(s * 210.0 + y * 2.6), d = abs(y) - w; vec3 c = mix(vec3(0.42, 0.01, 0.05), vec3(1.0, 0.22, 0.27), 0.5 + 0.5 * tw) * (0.75 + 0.45 * sqrt(max(1.0 - y * y / max(w * w, 0.01), 0.0)));
    float a = smoothstep(0.12, -0.12, d), h = exp(-max(d, 0.0) * 4.5) * 0.35 * smoothstep(1.0, 0.8, s); return vec4(c * a + vec3(0.9, 0.12, 0.18) * h * (1.0 - a), max(a, h * 0.8));
}`},air:{n:62,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    float sw = a * (5.0 + 2.0 * k.y) + k.x * 6.28; off = vec2((r.z - 0.5) * (W + 2.8) + 0.42 * sin(sw), (r.w - 0.85) * 3.2 + 2.3 * a + 0.12 * cos(sw * 2.0)); size *= 1.9; spin = 0.9 * cos(sw) + r.w * 6.28;
}`,mote:`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    solid = 1.0; float t = 0.55 + 0.45 * sin(uTime * (1.2 + seed) + seed * 30.0); vec2 u = vec2(q.x, q.y / max(t, 0.25)); float w = 0.62 * sqrt(max(1.0 - u.x * u.x, 0.0)) * (0.72 + 0.35 * u.x); d = abs(u.y) / max(w, 0.02); d = max(d, abs(u.x) * 1.02); d = max(d, 1.35 - length(u - vec2(1.12, 0.0)) * 3.4);
    col = mix(mix(uC, vec3(1.0, 0.72, 0.78), 0.55), vec3(1.0, 0.95, 0.94), smoothstep(-0.7, 0.9, u.x)) * (0.78 + 0.25 * t) * (1.0 - 0.12 * smoothstep(0.09, 0.0, abs(u.y)));
}`},scenes:`
vec3 RG(float t) { return mix(vec3(0.50, 0.20, 0.20), vec3(1.0, 0.90, 0.84), clamp(t, 0.0, 1.0)); }
float heart(vec2 p) { p = vec2(abs(p.x), 0.52 - p.y * 0.94); if (p.y + p.x > 1.0) return length(p - vec2(0.25, 0.75)) - 0.3536; vec2 a = p - vec2(0.0, 1.0), b = p - 0.5 * max(p.x + p.y, 0.0); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }
// Races & beings: butterflies open their wings, one large and four small.
void fly1(vec2 p, float s, float beat, float k, vec3 c, inout vec4 o)
{
    vec2 q = p / s; float open = mix(0.35, 1.0, 0.5 + 0.5 * beat); vec2 w = vec2(abs(q.x) / open, q.y);
    vec2 u = rot(0.62) * (w - vec2(0.42, -0.30)); float up = length(u * vec2(0.86, 1.45)) - 0.42 - 0.03 * sin(atan(u.y, u.x) * 5.0); up = max(up, 0.02 - w.x); vec2 l = rot(-0.55) * (w - vec2(0.30, 0.30)); float lo = length(l * vec2(1.05, 1.35)) - 0.31 - 0.025 * sin(atan(l.y, l.x) * 7.0), d = min(up, lo) * s * 0.8;
    float r = length(w - vec2(0.0, 0.02)), a = atan(w.y - 0.02, w.x), vein = smoothstep(0.045, 0.0, abs(fract(a * 3.1 + 0.2 * r) - 0.5) * r * 0.55), rim = smoothstep(-0.085, -0.02, min(up, lo)); vec3 m = mix(mix(vec3(1.0, 0.97, 0.95), c, smoothstep(0.08, 0.62, r)), c * c * 0.6, smoothstep(0.60, 0.95, r)); m = mix(m, c * c * 0.18, max(vein * 0.55, rim)); m = mix(m, vec3(1.0, 0.95, 0.90), rim * smoothstep(0.10, 0.05, abs(fract(a * 6.0) - 0.5)) * 0.9); m *= mix(0.65, 1.05, open);
    put(o, vec3(0.0), soft(d - 0.01 * s, 0.05 * s) * 0.35 * k); lit(o, c, halo(d, 9.0 / s * 0.6) * 0.22 * k); put(o, m, fill(d) * k * 0.96);
    float bd = min(seg(q, vec2(0.0, -0.20), vec2(0.0, 0.30)) - 0.034, length(q - vec2(0.0, -0.25)) - 0.045), an = abs(length(vec2(abs(q.x) - 0.17, q.y + 0.34)) - 0.17) ; an = q.x * q.x < 0.0289 && q.y < -0.28 ? an - 0.008 : 9.0; put(o, vec3(0.13, 0.06, 0.09), fill(min(bd, an) * s) * k);
}
void s0(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.55); fly1(rot(-0.10 + 0.03 * sin(uTime * 0.7)) * (p - vec2(0.0, -0.06 + (1.0 - k) * 0.35)), 1.02 * mix(0.4, 1.0, k), 0.55 + 0.45 * sin(uTime * 1.5), k, uC, o);
    for (float i = 0.0; i < 4.0; i++) { float kk = part(0.30 + 0.10 * i, 0.70 + 0.08 * i), t = uTime * 0.33 + i * 1.7; vec2 c = vec2((mod(i, 2.0) * 2.0 - 1.0) * (0.62 + 0.10 * i * 0.5), (i < 2.0 ? -0.66 : 0.60)) + vec2(0.07 * sin(t * 2.0), 0.06 * cos(t * 1.6)); fly1(rot((mod(i, 2.0) * 2.0 - 1.0) * 0.45 + 0.2 * sin(t)) * (p - c), 0.26 * kk + 0.02, sin(uTime * 2.6 + i * 2.0), kk, i < 1.5 ? mix(uC, vec3(1.0, 0.70, 0.78), 0.6) : mix(uC, vec3(1.0), 0.35), o); }
}
// Affiliations: two rings come together and stay linked.
void band1(vec2 p, vec2 c, float t, float R, vec3 tint, float only, inout vec4 o, float k)
{
    vec2 q = rot(t) * (p - c); q.x *= 1.14; float r = length(q), a = atan(q.y, q.x), d = abs(r - R) - 0.066; if (only > 0.5 && dot(p, vec2(0.0, 1.0)) > 0.0) return;
    float u = (r - R) / 0.066, l = 0.60 + 0.42 * sin(a * 2.0 - 0.7) * (0.6 + 0.4 * u) - 0.45 * u * u + 0.35 * exp(-pow((mod(a + uTime * 0.35, 2.0 * PI) - PI) / 0.16, 2.0)); put(o, vec3(0.0), soft(d - 0.012, 0.045) * 0.42 * k); put(o, mix(RG(l), RG(l) * tint, 0.55), fill(d) * k); put(o, vec3(1.0, 0.95, 0.92), pen(abs(u) - 0.74, 0.05) * fill(d) * 0.5 * k);
}
void s1(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.25), near = part(0.10, 0.68), x = mix(0.95, 0.27, near); vec2 A = vec2(-x, 0.0), B = vec2(x, 0.0); lit(o, uC, exp(-dot(p, p) * 2.2) * 0.45 * part(0.5, 0.95));
    band1(p, A, 0.18 * (1.0 - near), 0.50, vec3(1.0, 0.86, 0.66), 0.0, o, k); band1(p, B, -0.18 * (1.0 - near), 0.50, vec3(1.0), 0.0, o, k); if (near > 0.55) band1(p, A, 0.18 * (1.0 - near), 0.50, vec3(1.0, 0.86, 0.66), 1.0, o, k);
    // The stone on one of them.
    vec2 g = p - B - vec2(0.0, -0.60), h = vec2(abs(g.x), g.y); float ks = part(0.45, 0.80), d = max(max(h.x * 0.80 + h.y * 0.62 - 0.105, -h.y - 0.075), h.x * 0.62 - h.y * 0.80 - 0.125); vec3 f = mix(uC, vec3(1.0), 0.35 + 0.6 * step(0.5, fract(atan(g.x, g.y + 0.13) * 2.2 + 0.25)) * smoothstep(-0.08, 0.02, g.y) + 0.35 * step(g.y, -0.035)); put(o, RG(0.75), fill(min(seg(h, vec2(0.10, -0.06), vec2(0.045, 0.10)) - 0.014, 9.0)) * ks); put(o, vec3(0.30, 0.10, 0.14), fill(d - 0.010) * ks); put(o, f, fill(d) * ks); lit(o, vec3(1.0), (exp(-abs(g.x) * 70.0 - abs(g.y + 0.05) * 9.0) + exp(-abs(g.y + 0.05) * 70.0 - abs(g.x) * 9.0)) * 0.75 * ks * (0.75 + 0.25 * slow(0.22, 0.0)));
}
// World building: paper lanterns rise over dark water, each with its light below.
void s2(vec2 p, inout vec4 o)
{
    float in1 = part(0.0, 0.3), veil = smoothstep(1.06, 0.55, length(p * vec2(0.94, 0.98))) * in1, Y = 0.44; put(o, mix(vec3(0.05, 0.03, 0.13), uC * uC * 0.42, smoothstep(-0.9, 0.44, p.y) * step(p.y, Y) + step(Y, p.y) * 0.25), veil * 0.84);
    put(o, vec3(0.045, 0.03, 0.10), smoothstep(-0.006, 0.006, p.y - (Y - 0.05 - 0.13 * fbm(vec2(p.x * 2.4, 4.0)))) * step(p.y, Y) * veil * 0.95);
    for (float i = 0.0; i < 11.0; i++)
    {
        float h = h21(vec2(i, 2.0)), h2 = h21(vec2(i, 7.0)), z = 0.35 + 0.65 * i / 10.0, k = part(0.04 + 0.05 * i, 0.55 + 0.04 * i); vec2 c = vec2(-0.86 + 1.72 * fract(i * 0.382 + 0.15) + 0.03 * sin(uTime * 0.6 + i), mix(Y - 0.04, -0.80 + 1.0 * h2, k) - uTime * 0.016); float s = 0.050 + 0.095 * z; vec2 q = (p - c) / s; float w = 0.62 + 0.16 * cos((q.y - 0.1) * 1.6), d = max(abs(q.x) - w, abs(q.y) - 0.92) * s;
        float fl = 0.86 + 0.14 * sin(uTime * 1.3 + i * 2.0); vec3 pap = mix(vec3(1.0, 0.90, 0.55), mix(uC * 0.8, vec3(0.98, 0.36, 0.20), 0.72), smoothstep(-0.2, 1.1, length((q - vec2(0.0, 0.45)) * vec2(0.9, 0.75)))) * fl; pap *= 1.0 - 0.16 * smoothstep(0.10, 0.02, abs(fract(q.y * 2.4) - 0.5)); lit(o, mix(uC, vec3(1.0, 0.62, 0.34), 0.6), exp(-length(q * vec2(1.0, 0.85)) * 1.55) * 0.55 * z * k * fl); put(o, pap, fill(d) * k); put(o, vec3(0.32, 0.12, 0.10), fill(max(abs(abs(q.y) - 0.92) - 0.06, abs(q.x) - w * 0.9) * s) * k);
        // On the water: broken, longer than it is wide.
        if (p.y > Y) { float dy = p.y - Y, x = p.x - c.x + 0.018 * sin(p.y * 60.0 - uTime * 1.8 + i) * (1.0 + dy * 3.0), hy = (Y - c.y) * 0.32; lit(o, mix(uC, vec3(1.0, 0.68, 0.40), 0.65), exp(-pow(x / (s * 0.65), 2.0)) * exp(-pow((dy - hy) / 0.13, 2.0)) * (0.55 + 0.45 * sin(p.y * 95.0 + sin(p.x * 14.0 + uTime) * 1.4)) * 0.55 * z * k * veil); }
    }
    lit(o, vec3(1.0, 0.85, 0.85), smoothstep(0.006, 0.0, abs(p.y - Y)) * 0.35 * veil);
}
// Magic & abilities: a heart of light; it beats like a calm one, softly.
void s3(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.7), b = 1.0 + 0.028 * sin(uTime * 2.0 * PI * 0.9), d = heart(p / (1.42 * b) - vec2(0.0, 0.02)) * 1.42 * b; float n = fbm(p * 3.0 + vec2(uTime * 0.12, -uTime * 0.18)), n2 = fbm(p * 7.0 - vec2(0.0, uTime * 0.25));
    put(o, mix(mix(uC, vec3(0.96, 0.38, 0.52), 0.55), uC * uC * 0.45, smoothstep(-0.02, -0.40, d) * 0.55 + 0.25 * smoothstep(-0.3, 0.6, p.y)), smoothstep(0.02, -0.04, d) * 0.80 * k); float a = atan(p.x, -(p.y - 0.62)), run = smoothstep(k * PI * 1.12 + 0.02, k * PI * 1.12 - 0.35, PI - abs(a));
    for (float i = 0.0; i < 5.0; i++) { float w = d + 0.055 * i + 0.045 * (n - 0.5) * (1.0 + i) + 0.012 * sin(a * (5.0 + i) + uTime * 0.7 + i * 2.0); lit(o, mix(uC, vec3(1.0, 0.92, 0.92), 0.65 - 0.10 * i), (exp(-abs(w) * 105.0) * 1.15 + exp(-abs(w) * 17.0) * 0.26) * (1.0 - 0.13 * i) * run); }
    lit(o, mix(uC, vec3(1.0, 0.75, 0.75), 0.5), smoothstep(0.0, -0.35, d) * smoothstep(0.35, 0.85, n2) * 0.30 * k); vec2 g = rot(0.4) * p * 9.0, c = floor(g); float s = h21(c), sd = length(fract(g) - 0.5 - 0.5 * (vec2(s, h21(c + 4.0)) - 0.5)); lit(o, vec3(1.0, 0.95, 0.95), step(0.66, s) * exp(-sd * 17.0) * smoothstep(0.12, -0.10, d) * 1.2 * (0.5 + 0.5 * slow(0.25 + 0.15 * s, s * 60.0)) * k);
}
// Artifacts & relics: a letter that was kept opens, and the page rises out of it.
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.25), op = part(0.20, 0.52), up = part(0.42, 0.90); vec2 q = p - vec2(0.0, 0.34); vec2 b = vec2(0.80, 0.50); float body = box(q, b) - 0.012, Yt = -b.y; vec3 pa = vec3(1.0, 0.955, 0.90), li = mix(uC * uC * 0.65, uC, 0.35);
    float fT = tri(q, vec2(-b.x, Yt), vec2(b.x, Yt), vec2(0.0, Yt - 0.58 * op + 0.62 * (1.0 - op))); put(o, vec3(0.0), soft(min(body, fT) - 0.03, 0.09) * 0.42 * k); put(o, mix(li, pa, 1.0 - op) * mix(0.72, 1.0, smoothstep(Yt - 0.5, Yt, q.y)), fill(op > 0.02 ? fT : 9.0) * step(q.y, Yt + 0.01) * k); put(o, li * 0.62, fill(body) * k);
    vec2 l = q - vec2(0.0, 0.14 - 0.86 * up); float pg = box(l, vec2(0.68, 0.46)) - 0.006, row = floor(l.y * 11.0), yy = fract(l.y * 11.0) - 0.5, ln = 0.50 + 0.08 * h21(vec2(row, 1.0)) - (row > 2.5 ? 0.25 : 0.0), wr = 0.20 * (vn(vec2(l.x * 36.0, row * 3.0)) - 0.5) + 0.13 * sin(l.x * 88.0 + row * 2.0) * vn(vec2(l.x * 12.0, row)); put(o, vec3(0.0), soft(pg - 0.02, 0.05) * 0.35 * k); put(o, vec3(1.0, 0.985, 0.95) * (0.96 + 0.05 * vn(l * 90.0)), fill(pg) * k); put(o, mix(vec3(0.32, 0.13, 0.20), uC * 0.5, 0.4), fill((abs(yy - wr) - 0.060) * 0.09) * step(abs(l.x + 0.04), ln) * step(0.16, vn(vec2(l.x * 9.0 + row * 7.0, row))) * step(-4.5, row) * step(row, 3.5) * fill(pg + 0.05) * 0.75 * k);
    // Its pocket: two side folds and the lower one over them.
    float sL = tri(q, vec2(-b.x, Yt), vec2(-b.x, b.y), vec2(0.03, 0.02)), sR = tri(q, vec2(b.x, Yt), vec2(-0.03, 0.02), vec2(b.x, b.y)), lo = tri(q, vec2(-b.x, b.y), vec2(b.x, b.y), vec2(0.0, -0.06)); float sd = min(sL, sR); put(o, pa * mix(0.80, 0.95, smoothstep(0.0, 0.8, abs(q.x))), fill(sd) * k); put(o, vec3(0.30, 0.12, 0.14), soft(lo - 0.015, 0.03) * fill(body) * 0.28 * k); put(o, pa * mix(0.90, 1.0, smoothstep(0.5, 0.0, q.y)), fill(lo - 0.008) * fill(body) * k);
    float hs = heart((q - vec2(0.0, 0.10)) / 0.20) * 0.20; float ws = length(q - vec2(0.0, 0.11)) - 0.155 - 0.010 * sin(atan(q.y - 0.11, q.x) * 7.0); vec3 wx = mix(vec3(0.36, 0.02, 0.07), vec3(0.93, 0.24, 0.30), smoothstep(0.14, -0.16, q.y - 0.11 + q.x * 0.5)); put(o, vec3(0.0), soft(ws - 0.01, 0.03) * 0.4 * k); put(o, wx, fill(ws) * k); put(o, wx * 0.55, fill(hs) * k * 0.9); lit(o, vec3(1.0), exp(-pow(length(q - vec2(-0.06, 0.03)) / 0.035, 2.0)) * 0.5 * k);
    lit(o, mix(uC, vec3(1.0, 0.92, 0.80), 0.6), exp(-pow((q.y - Yt) / 0.16, 2.0)) * smoothstep(0.85, 0.3, abs(q.x)) * op * 0.42);
}
// Titles & ranks: a rose opens, petal after petal.
void s5(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.85);
    for (float s = -1.0; s < 2.0; s += 2.0) for (float j = 0.0; j < 2.0; j++) { float kl = part(0.05 + 0.1 * j, 0.45 + 0.1 * j); vec2 q = rot(s * (1.15 + 0.62 * j) + 0.02 * sin(uTime + j)) * p; q.y += 0.70; float w = 0.21 * kl, e = length(vec2(q.x / max(w, 0.02), q.y / 0.40)); float d = (e - 1.0) * w * 0.8 + 0.010 * sin(q.y * 48.0); put(o, vec3(0.0), soft(d - 0.01, 0.04) * 0.3 * kl); put(o, mix(vec3(0.08, 0.22, 0.13), vec3(0.42, 0.64, 0.36), 0.35 + 0.5 * step(0.0, q.x) * 0.6 + 0.25 * cos(abs(q.x) * 60.0 - q.y * 40.0) * 0.5), fill(d) * kl); put(o, vec3(0.68, 0.82, 0.55), pen(q.x, 0.005) * fill(d) * 0.7 * kl); }
    vec3 base = mix(uC, vec3(0.95, 0.20, 0.30), 0.45);
    for (float ring1 = 0.0; ring1 < 6.0; ring1++)
    {
        float kr = part(0.04 + 0.10 * ring1 * 0.8, 0.45 + 0.09 * ring1), n = ring1 < 0.5 ? 6.0 : ring1 < 2.5 ? 5.0 : ring1 < 4.5 ? 4.0 : 3.0, R = (0.80 - 0.135 * ring1) * mix(0.55, 1.0, kr);
        for (float j = 0.0; j < n; j++)
        {
            float a = (j / n) * 2.0 * PI + ring1 * 2.4 + 0.02 * sin(uTime * 0.8 + ring1), pr = R * 0.60; vec2 c = vec2(cos(a), sin(a)) * R * 0.44, q = rot(-a) * (p - c); float th = atan(q.y, q.x), d = length(q * vec2(1.0, 0.86)) - pr * (1.0 + 0.045 * sin(th * 3.0 + j * 2.0 + ring1)); 
            float lip = smoothstep(-0.085, -0.012, d), sh = smoothstep(-pr, pr, q.x); vec3 m = mix(base * base * 0.42, base, sh * 0.85 + 0.10); m = mix(m, mix(base, vec3(1.0, 0.93, 0.92), 0.62), lip * smoothstep(-0.2, 0.6, q.x / pr) * 0.85) * (0.92 + 0.10 * dot(vec2(cos(a), sin(a)), vec2(-0.5, -0.8)));
            put(o, base * base * 0.14, soft(d - 0.010, 0.035) * 0.42 * kr); put(o, m, fill(d) * kr);
        }
    }
    float r = length(p), sp = atan(p.y, p.x) + r * 34.0; put(o, mix(base * base * 0.30, base, 0.5 + 0.5 * sin(sp)), fill(r - 0.092) * k);
    for (float i = 0.0; i < 5.0; i++) { vec2 c = vec2(cos(i * 1.4 + 0.5), sin(i * 1.4 + 0.5)) * (0.40 + 0.06 * i); float d = length(p - c) - 0.020; put(o, mix(base, vec3(1.0), 0.55), fill(d) * part(0.7, 0.95) * 0.75); put(o, vec3(1.0), fill(length(p - c + vec2(0.006, 0.007)) - 0.006) * part(0.7, 0.95)); }
}
// Phenomena: a cherry branch comes into flower.
void bloom1(vec2 p, float s, float k, float t, vec3 c, inout vec4 o)
{
    vec2 q = rot(t) * p / max(s * k, 0.001); float n = 5.0, a = mod(atan(q.x, -q.y) + PI / n, 2.0 * PI / n) - PI / n, r = length(q); vec2 u = vec2(sin(a), cos(a)) * r; float d = length((u - vec2(0.0, 0.56)) * vec2(1.35, 1.0)) - 0.44; d = max(d, 0.085 - length(u - vec2(0.0, 1.03))); vec3 m = mix(mix(c, vec3(0.92, 0.30, 0.46), 0.5), mix(c, vec3(1.0, 0.97, 0.97), 0.72), smoothstep(0.05, 0.75, r)) * (1.0 - 0.10 * smoothstep(0.04, 0.0, abs(u.x)));
    put(o, vec3(0.25, 0.05, 0.12), soft((d - 0.04) * s, 0.02) * 0.35 * k); put(o, m, fill(d * s) * k); float st = min(max(abs(mod(atan(q.x, -q.y), 2.0 * PI / 10.0) - PI / 10.0) * r - 0.014, r - 0.34), 9.0); put(o, vec3(0.86, 0.22, 0.38), fill(st * s) * k * 0.8); put(o, vec3(1.0, 0.86, 0.42), fill((abs(mod(atan(q.x, -q.y), 2.0 * PI / 10.0) - PI / 10.0) * r + abs(r - 0.35) - 0.045) * s) * k);
}
void s6(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.6), sw = 0.012 * sin(uTime * 0.9), t; vec2 q = p + vec2(0.0, sw * (p.x + 1.0)); lit(o, mix(uC, vec3(1.0, 0.86, 0.88), 0.5), exp(-dot(p, p) * 1.8) * 0.35 * k); float mn = length(p - vec2(0.22, -0.20)); put(o, mix(vec3(1.0, 0.96, 0.92), uC, 0.12) * (0.94 + 0.08 * fbm(p * 5.0)), smoothstep(0.605, 0.590, mn) * part(0.0, 0.35) * 0.90);
    vec2 B[8]; B[0] = vec2(-1.05, 0.52); B[1] = vec2(-0.30, 0.42); B[2] = vec2(0.10, -0.18); B[3] = vec2(0.92, -0.50); B[4] = vec2(-0.52, -0.42); B[5] = vec2(0.70, 0.28); B[6] = vec2(-0.05, -0.72); B[7] = vec2(0.50, -0.80);
    float d = bezier(q, B[0], B[1], B[2], t) - mix(0.052, 0.028, t); d = t > k * 2.0 ? 9.0 : d; float t2, e = bezier(q, B[2], vec2(0.34, -0.50), B[3], t2) - mix(0.026, 0.008, t2); d = min(d, t2 > k * 2.0 - 1.0 ? 9.0 : e); e = bezier(q, vec2(-0.48, 0.32), vec2(-0.40, -0.05), B[4], t2) - mix(0.024, 0.007, t2); d = min(d, t2 > k * 2.0 - 0.5 ? 9.0 : e); e = bezier(q, vec2(-0.08, 0.10), vec2(0.35, 0.10), B[5], t2) - mix(0.020, 0.006, t2); d = min(d, t2 > k * 2.0 - 0.8 ? 9.0 : e); e = bezier(q, vec2(0.10, -0.18), vec2(0.0, -0.45), B[6], t2) - mix(0.018, 0.006, t2); d = min(d, t2 > k * 2.0 - 1.0 ? 9.0 : e);
    put(o, vec3(0.0), soft(d - 0.012, 0.03) * 0.35); put(o, mix(vec3(0.13, 0.06, 0.07), vec3(0.52, 0.32, 0.28), smoothstep(0.0, -0.04, d) * 0.4 + 0.5 * vn(q * vec2(20.0, 70.0))), fill(d));
    for (float i = 0.0; i < 15.0; i++) { float h = h21(vec2(i, 3.0)), h2 = h21(vec2(i, 9.0)); vec2 c = i < 4.0 ? mix(vec2(-0.62, 0.34), vec2(0.05, -0.08), i / 3.0) : i < 7.0 ? mix(vec2(0.24, -0.36), B[3], (i - 4.0) / 2.0) : i < 10.0 ? mix(vec2(-0.43, 0.02), B[4], (i - 7.0) / 2.0) : i < 13.0 ? mix(vec2(0.22, 0.11), B[5], (i - 10.0) / 2.0) : mix(vec2(0.04, -0.44), B[6], i - 13.0); c += (vec2(h, h2) - 0.5) * 0.10; bloom1(q - c, 0.125 + 0.060 * h, part(0.32 + 0.035 * i, 0.52 + 0.035 * i), h2 * 6.0 + 0.05 * sin(uTime + i), uC, o); }
}
`}}}]);