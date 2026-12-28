"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["44093"],{65516(e,t,o){o.d(t,{default:()=>a});let a={id:"drama",name:"Drama",way:{x:[0,.03,.34,.74,.96,1,1.01],y:[0,.1,.46,.8,.965,1,1.03],z:[0,10,40,40,26,14,0],s:[0,.16,.58,.88,.99,1.02,1.08],rx:[0,6,7,3,1,-1,-3],ry:[0,12,12,6,0,-5,-8],rz:[0,1,1.2,.6,0,-.4,-.8]},shafts:.5,bloom:.6,stand:[[0,-.15,1.12,70],[2,0,1.2,70],[0,-.1,1.08,70],[10,0,1.12,70],[6,.25,1,60],[0,-.15,1.05,70],[6,0,1.08,70]],letters:{front:"float front(vec2 p, float v) { return 0.5 + p.x / (2.6 * uHalf.x) + (fbm(p / uBig * 2.3) - 0.5) * 0.9 + (fbm(p / uBig * 9.0) - 0.5) * 0.14; }",seam:"vec3 seam() { return uC * 0.35; }",rim:"vec4 rim() { return vec4(0.05, 0.05, 0.09, 0.86); }",flank:"vec3 flank(float deep, float light) { return mix(vec3(0.62, 0.62, 0.68), vec3(0.16, 0.16, 0.22), deep) * (0.5 + 0.6 * light); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    vec3 c = mix(vec3(0.99, 0.985, 0.965), vec3(0.80, 0.82, 0.88), smoothstep(-0.25, 0.42, v));
    // A wash of colour that sank into the foot of it and dried in an edge.
    float wash = v + 0.20 * (fbm(q * 2.1) - 0.5) + 0.05 * (fbm(q * 9.0) - 0.5);
    c = mix(c, mix(uC, vec3(1.0), 0.25), smoothstep(0.02, 0.30, wash) * 0.62); c = mix(c, uC * 0.62, smoothstep(0.030, 0.0, abs(wash - 0.05)) * 0.35);
    // Hairlines in the glaze, one of them mended with gold.
    float cr = abs(fbm(q * 1.7 + 3.0) - 0.5), crackle = smoothstep(0.004, 0.0, abs(fbm(q * 4.2 + 9.0) - 0.5) * 0.5); c *= 1.0 - 0.22 * crackle; c = mix(c, vec3(0.95, 0.74, 0.34), smoothstep(0.012, 0.006, cr));
    c *= 1.0 - edge * 0.45 * clamp(dot(n, vec3(0.35, 0.85, 0.0)) * 1.4, 0.0, 1.0);
    return c + vec3(0.35) * sheen(p, r) * (0.3 + edge) + edge * max(dot(n, normalize(vec3(-0.45, -0.80, 0.40))) - 0.3, 0.0) * 0.6;
}`},ribbon:{n:2,half:.42,tail:1700,spin:.0011,lean:.6,glsl:`vec4 silk(float s, float y, float j)
{
    float w = 0.10 + 0.75 * s, a = 0.35 * sin(s * 6.0 + j * 3.0 + uTime * 0.3) * s, n = fbm(vec2(s * 5.0 + j * 4.0, y * 2.2 + uTime * 0.12)), n2 = fbm(vec2(s * 13.0, y * 6.0 + j));
    float f = smoothstep(w, w * 0.2, abs(y - a) + (n - 0.5) * 0.9 * s) * (0.35 + 0.85 * n2) * smoothstep(1.0, 0.45, s) * smoothstep(0.0, 0.05, s);
    return vec4(mix(vec3(0.03, 0.035, 0.07), uC * 0.55, smoothstep(0.45, 0.75, n)), 1.0) * f * 0.85;
}`},air:{n:70,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    off = vec2((r.z - 0.5) * (W + 2.4) + 0.16 * sin(a * 3.0 + k.x * 6.28), (r.w - 0.5) * 3.6 - 0.45 * a); size *= 0.62; z *= 1.25;
}`,mote:"void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid) { d = r * 1.3; col = mix(vec3(1.0, 0.95, 0.84), uC, 0.35 * seed); }"},scenes:`
// Races & beings: a bare tree grows by the water; its reflection stands under it.
float bough(vec2 p, float k)
{
    float d = 9.0, th = 0.060; p.x = p.x; vec2 q = p;
    d = seg(q, vec2(0.0, 0.02), vec2(0.02, -0.34 * min(k * 3.0, 1.0))) - mix(0.060, 0.036, clamp(-q.y / 0.34, 0.0, 1.0));
    q -= vec2(0.02, -0.32); float len = 0.36, sc = 1.0;
    for (int i = 0; i < 6; i++)
    {
        float g = clamp(k * 7.0 - 1.2 - float(i) * 0.9, 0.0, 1.0); if (g <= 0.0) break;
        // Folded in two at each fork, never quite evenly.
        float fi = float(i), sd = q.x < 0.0 ? -1.0 : 1.0; q.x = abs(q.x); q = rot(-0.46 - 0.10 * sin(fi * 2.7 + sd) - 0.05 * sd) * q;
        d = min(d, seg(q, vec2(0.0), vec2(0.0, -len * g)) - mix(0.032, 0.018, clamp(-q.y / len, 0.0, 1.0)) * pow(0.62, fi)); q.y += len * 0.93; len *= 0.74;
    }
    return d;
}
void s0(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.9), Y = 0.40, r = length((p - vec2(0.0, -0.12)) * vec2(0.86, 1.0)), veil = smoothstep(1.05, 0.45, r) * part(0.0, 0.3);
    // A pale evening behind it, so it stands out on anything.
    put(o, mix(mix(vec3(0.92, 0.92, 0.95), uC, 0.42), vec3(0.98, 0.95, 0.90), smoothstep(-0.7, 0.4, p.y)), veil * 0.86);
    float sun = length(p - vec2(0.34, -0.30)); put(o, vec3(1.0, 0.985, 0.95), smoothstep(0.215, 0.200, sun) * veil * 0.9);
    if (p.y < Y) put(o, vec3(0.05, 0.05, 0.09), fill(bough((p - vec2(-0.08, Y)) / 1.18, k) * 1.18));
    else
    {
        float dp = p.y - Y; vec2 q = vec2(p.x + 0.020 * sin(p.y * 46.0 - uTime * 1.6) * (0.4 + dp * 3.0), Y - dp * 1.35);
        put(o, mix(uC * uC * 0.65, vec3(0.90, 0.90, 0.95), 0.30), veil * smoothstep(0.0, 0.02, dp) * 0.85); put(o, vec3(0.05, 0.05, 0.10), fill(bough((q - vec2(-0.08, Y)) / 1.18, k) * 1.18) * 0.62 * veil * smoothstep(0.62, 0.1, dp));
        lit(o, vec3(1.0), smoothstep(0.93, 1.0, sin(p.y * 80.0 + sin(p.x * 9.0 + uTime) * 1.5)) * veil * 0.22 * smoothstep(0.25, 0.0, abs(q.x - 0.34)));
    }
    put(o, vec3(0.06, 0.06, 0.10), smoothstep(0.010, 0.0, abs(p.y - Y)) * veil * smoothstep(0.95, 0.3, abs(p.x)));
    // The last leaves let go, one at a time.
    for (float i = 0.0; i < 4.0; i++) { float t = fract(uTime * 0.11 + i * 0.27), a = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.85, t) * part(0.7, 1.0); vec2 c = vec2(-0.45 + i * 0.27 + 0.13 * sin(t * 8.0 + i), -0.62 + t * 1.0); vec2 q = rot(t * 5.0 + i) * (p - c); put(o, mix(uC * 0.7, vec3(0.75, 0.25, 0.16), 0.5), fill(length(vec2(q.x, q.y * 2.2)) - 0.030) * a); }
}
// Affiliations: a theatre's curtain draws open on a lit stage.
void s1(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.90), in1 = part(0.0, 0.2), fr = box(p - vec2(0.0, 0.02), vec2(0.98, 0.84)), hall = fill(fr) * in1;
    put(o, mix(vec3(0.03, 0.03, 0.05), uC * uC * 0.35, smoothstep(0.9, 0.0, length((p - vec2(0.0, 0.25)) * vec2(0.7, 1.0)))), hall);
    float cone = smoothstep(0.30 + 0.30 * (p.y + 0.8), 0.05 + 0.24 * (p.y + 0.8), abs(p.x)); lit(o, mix(uC, vec3(1.0, 0.96, 0.86), 0.65), cone * 0.55 * hall * k * smoothstep(0.66, 0.55, p.y)); put(o, mix(vec3(0.34, 0.20, 0.12), vec3(0.95, 0.78, 0.55), smoothstep(0.55, 0.0, abs(p.x)) * k) * (0.85 + 0.15 * step(0.08, fract((p.x) / (0.4 + p.y) * 5.0))), hall * smoothstep(0.545, 0.565, p.y));
    for (float s = -1.0; s < 2.0; s += 2.0)
    {
        // Drawn aside, and tied: its inner edge falls in a curve.
        float x = p.x * s, y = (p.y + 0.82) / 1.68, open = mix(0.0, mix(0.34, 0.70, smoothstep(0.0, 0.62, y) - 0.36 * smoothstep(0.62, 1.0, y)), k) + 0.01 * sin(uTime * 0.8 + y * 5.0), d = open - x, u = (x - open) / max(0.98 - open, 0.05);
        // (While it is drawn its folds are faint: bright stripes that sweep past would flicker.)
        float f = u * 4.0 + 0.4 * sin(y * 3.0 + s) * k, calm = mix(0.16, 1.0, smoothstep(0.82, 1.0, k) + smoothstep(0.10, 0.0, k)), fold = mix(0.42, 0.5 + 0.5 * cos(f * 2.0 * PI), calm), dark = mix(0.5, 0.5 + 0.5 * cos(f * PI + 0.7), calm);
        vec3 c = mix(uC * uC * 0.12, mix(uC, uC * uC, 0.45), pow(fold, 1.4) * 0.80 + 0.14 * dark); c += uC * 0.30 * pow(fold, 9.0); c *= mix(1.05, 0.62, y);
        float a = fill(max(d, fr)) * in1 * step(0.0, x); put(o, vec3(0.0), smoothstep(0.12, 0.0, d) * step(0.0, x) * hall * 0.45 * k); put(o, c, a); put(o, vec3(0.96, 0.78, 0.42) * (0.55 + 0.5 * fold), a * smoothstep(0.945, 0.955, y) + a * smoothstep(0.030, 0.0, abs(y - 0.62)) * k);
    }
    // The valance over it.
    float sc = abs(sin(p.x * 3.2 * PI * 0.5 + PI * 0.5)), vy = -0.82 + 0.17 + 0.09 * sc, vf = 0.5 + 0.5 * cos((p.x + 0.15 * (p.y + 0.8) * sin(p.x * 10.0)) * 46.0); float vd = max(max(p.y - vy, -0.84 - p.y), abs(p.x) - 1.0);
    put(o, mix(uC * uC * 0.16, mix(uC, uC * uC, 0.4), vf) * mix(0.8, 1.1, sc), fill(vd) * in1); put(o, vec3(0.98, 0.80, 0.44) * (0.6 + 0.4 * vf), fill(max(vd, vy - 0.030 - p.y)) * in1);
    put(o, mix(vec3(0.98, 0.84, 0.52), vec3(0.30, 0.18, 0.07), smoothstep(-0.03, 0.03, fr)), (pen(fr, 0.028)) * in1);
}
// World building: rain runs down a window, the town's lights behind it.
void s2(vec2 p, inout vec4 o)
{
    float in1 = part(0.0, 0.3), pane = box(p, vec2(0.92, 0.82)) - 0.02, a = fill(pane) * in1; vec2 bend = vec2(0.0); float drop = 0.0;
    // Drops: some sit, some run and leave a wet line.
    for (float l = 0.0; l < 2.0; l++)
    {
        float N = 5.0 + 4.0 * l, i = floor(p.x * N), h = h21(vec2(i, 5.0 + l)), t = uTime * (0.10 + 0.11 * h) + h * 7.0, y = p.y * 0.62 + 0.5 - t; float c = floor(y), h2 = h21(vec2(i, c + l * 9.0)); vec2 f = vec2(fract(p.x * N) - 0.5 - (h2 - 0.5) * 0.5 - 0.10 * sin(y * 11.0 + h * 6.0), fract(y) - 0.5);
        float rd = length(vec2(f.x / N, f.y / 0.62) * vec2(1.0, 0.72)) , R = 0.018 + 0.020 * h2, m = smoothstep(R, R * 0.55, rd); bend += vec2(f.x / N, f.y) * m * 9.0; drop = max(drop, m);
        float wet = smoothstep(0.012, 0.004, abs(f.x / N)) * step(f.y, 0.0) * smoothstep(-0.48, 0.0, f.y); bend += vec2(f.x * wet * 0.8, 0.0); drop = max(drop, wet * 0.30);
    }
    vec2 g = p * 17.0, gi = floor(g); float gh = h21(gi), gr = length(fract(g) - 0.5 - 0.5 * (vec2(gh, h21(gi + 7.0)) - 0.5)), sit = smoothstep(0.16 * gh, 0.10 * gh, gr) * step(0.45, gh); drop = max(drop, sit); bend += (fract(g) - 0.5) * sit * 0.8;
    vec2 q = p - bend * 0.5; vec3 c = mix(vec3(0.05, 0.07, 0.15), uC * uC * 0.45, smoothstep(-0.7, 0.7, q.y));
    for (float i = 0.0; i < 3.0; i++) { float x = q.x * (3.4 + i * 1.3) + i * 3.7, b = floor(x), hh = 0.10 + 0.52 * h21(vec2(b, i)) - 0.16 * i; float wall = step(0.62 - hh, q.y + 0.10); c = mix(c, mix(vec3(0.06, 0.08, 0.16), vec3(0.02, 0.025, 0.06), i / 2.0), wall * 0.85); vec2 w = vec2(fract(x) * 4.0, q.y * 13.0), wi = floor(w); c += mix(vec3(1.0, 0.80, 0.46), uC, step(0.7, h21(wi + b))) * wall * step(0.62, h21(wi + b * 5.0 + i)) * smoothstep(0.42, 0.25, abs(fract(w.x) - 0.5)) * smoothstep(0.40, 0.25, abs(fract(w.y) - 0.5)) * 0.75; }
    // Lamps far down the street, out of focus.
    for (float i = 0.0; i < 9.0; i++) { vec2 b = vec2(-0.85 + 0.21 * i, 0.30 + 0.32 * h21(vec2(i, 3.0))); float d = length(q - b), R = 0.05 + 0.055 * h21(vec2(i, 8.0)); c += mix(vec3(1.0, 0.72, 0.38), uC, h21(vec2(i, 6.0))) * smoothstep(R + 0.012, R - 0.008, d) * 0.42; }
    c += drop * (0.10 + 0.35 * smoothstep(0.0, -0.4, bend.y + bend.x)); put(o, c, a);
    float mist = smoothstep(0.35, 1.0, length(p * vec2(1.0, 1.1))) * (0.5 + 0.5 * fbm(p * 3.0)); put(o, vec3(0.75, 0.80, 0.90), mist * a * 0.28 * (1.0 - drop));
    float bars = min(min(abs(p.x), abs(p.y + 0.10)) - 0.024, max(-pane - 0.045, pane)); float woodd = max(bars, pane - 0.03); put(o, mix(vec3(0.94, 0.93, 0.92), vec3(0.42, 0.42, 0.50), smoothstep(-0.02, 0.05, p.x * 0.3 + p.y * 0.5 + 0.02 * sin(p.y * 90.0))), fill(woodd) * in1); put(o, vec3(0.0), pen(bars, 0.006) * fill(pane) * 0.35 * in1);
}
// Magic & abilities: a drop of ink opens in clear water.
void s3(vec2 p, inout vec4 o)
{
    float k = part(0.0, 1.0), r = length(p), a = atan(p.y, p.x); vec2 w = vec2(fbm(p * 2.0 + vec2(uTime * 0.06, 1.0)), fbm(p * 2.0 + vec2(5.0, -uTime * 0.05))) - 0.5, w2 = vec2(fbm(p * 5.0 + w * 3.0), fbm(p * 5.0 - w * 3.0 + 7.0)) - 0.5; vec2 q = p + w * 1.15 * k + w2 * 0.09; float R = 0.12 + 0.78 * sqrt(k), d = length(q) - R * (0.84 + 0.07 * sin(a * 5.0 + 1.0 + r * 2.0));
    put(o, vec3(0.97, 0.97, 0.985), smoothstep(1.02, 0.55, r) * part(0.0, 0.25) * 0.80);
    float vein = fbm(vec2(length(q) * 5.0 - uTime * 0.10, atan(q.y, q.x) * 1.6) + w * 2.6 + w2 * 0.7), body = smoothstep(0.07, -0.20, d), deep = smoothstep(-0.10, -0.55, d), lip = smoothstep(0.045, 0.0, abs(d + 0.025));
    vec3 ink = mix(mix(uC, vec3(1.0), 0.22), uC * uC * 0.55, smoothstep(0.35, 0.65, vein)); ink = mix(ink, vec3(0.03, 0.03, 0.09), deep * 0.85 * smoothstep(0.30, 0.62, vein + 0.12));
    float edge2 = smoothstep(1.05, 0.80, r); put(o, ink, body * edge2 * (0.62 + 0.38 * smoothstep(0.3, 0.6, vein))); put(o, uC * uC * 0.35, lip * edge2 * 0.28);
    for (float i = 0.0; i < 6.0; i++) { float h = h21(vec2(i, 4.0)), t = part(0.25 + 0.08 * i, 0.7 + 0.05 * i); vec2 c = vec2(cos(i * 1.05 + h), sin(i * 1.05 + h)) * (0.60 + 0.30 * h) * mix(0.6, 1.0, t); float dd = length(p - c + w2 * 0.05) - (0.018 + 0.035 * h) * t; put(o, mix(uC * uC * 0.5, vec3(0.03, 0.03, 0.09), h), fill(dd) * t * 0.9); }
}
// Artifacts & relics: a broken bowl is put together again with gold.
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.62), glow = part(0.45, 0.95), Y = -0.10; vec2 b = p - vec2(0.0, Y);
    // Which shard a point belongs to; each comes from a little way off.
    vec2 g = p * 2.1 + 0.3, i0 = floor(g), f = fract(g); float d1 = 9.0, d2 = 9.0; vec2 id = vec2(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 u = vec2(float(x), float(y)), h = vec2(h21(i0 + u + 2.0), h21(i0 + u + 31.0)); float d = length(u + h - f); if (d < d1) { d2 = d1; d1 = d; id = i0 + u; } else d2 = min(d2, d); }
    vec2 from = (vec2(h21(id + 3.0), h21(id + 9.0)) - 0.5) * (1.0 - k) * 0.55; vec2 q = rot((h21(id + 5.0) - 0.5) * (1.0 - k) * 1.2) * (b - from); float crack = (d2 - d1) / 2.1 * 0.5 - (1.0 - k) * 0.045;
    float mouth = length(q * vec2(1.0, 3.6)), side = max(q.y > 0.0 ? length(q * vec2(1.0, 1.28 - 0.10 * q.y)) - 0.82 : mouth - 0.82, -9.0), foot = box(q - vec2(0.0, 0.66), vec2(0.25, 0.045)) - 0.01, d = min(side, foot);
    vec3 glaze = mix(vec3(0.96, 0.96, 0.97), vec3(0.62, 0.66, 0.76), smoothstep(-0.55, 0.85, q.x + q.y * 0.6)); float wave = q.y - 0.22 - 0.07 * sin(q.x * 9.0) - 0.05 * sin(q.x * 21.0 + 1.0); glaze = mix(glaze, uC * 0.62, (smoothstep(0.014, 0.0, abs(wave)) + smoothstep(0.010, 0.0, abs(wave - 0.075)) + smoothstep(0.0, 0.25, wave) * 0.35) * step(0.0, q.y) * 0.85);
    vec3 inside = mix(uC * uC * 0.42, uC * 0.85, smoothstep(-0.18, 0.16, q.y)); float in2 = fill((mouth - 0.755) * 0.4); vec3 c = mix(glaze, inside, in2); c = mix(c, vec3(1.0), pen((mouth - 0.79) * 0.4, 0.008) * 0.7);
    c += vec3(0.5) * exp(-pow(length((q - vec2(-0.42, 0.20)) * vec2(1.0, 0.45)) / 0.09, 2.0)); float piece = fill(d) * smoothstep(-0.004, 0.006, crack);
    put(o, vec3(0.0), soft(length((p - vec2(0.0, 0.64)) * vec2(0.75, 4.0)) - 0.30, 0.18) * 0.45 * part(0.0, 0.4)); put(o, c, piece * part(0.0, 0.25));
    vec3 gold = mix(vec3(0.78, 0.50, 0.14), vec3(1.0, 0.92, 0.60), 0.5 + 0.5 * sin((p.x + p.y) * 21.0 - uTime * 0.9)); put(o, gold, smoothstep(0.024, 0.014, crack + 0.006 * (vn(p * 40.0) - 0.5)) * fill(d) * glow); lit(o, vec3(1.0, 0.80, 0.42), exp(-crack * 42.0) * fill(d) * glow * 0.45);
}
// Titles & ranks: a medal under one lamp.
void s5(vec2 p, inout vec4 o)
{
    // Its case stands open: velvet within a gilt edge, one lamp over it.
    float k = part(0.10, 0.60), sway = 0.09 * exp(-uTime * 0.5) * sin(uTime * 2.4), lamp = part(0.05, 0.5), c0 = (p.y + 1.10) * 0.42 + 0.08, cs = box(p, vec2(0.66, 0.90)) - 0.05, in0 = part(0.0, 0.2);
    float cone = smoothstep(c0, c0 * 0.30, abs(p.x)) * lamp, nap = 0.90 + 0.14 * vn(p * vec2(90.0, 120.0)) + 0.10 * fbm(p * 6.0);
    put(o, vec3(0.0), soft(cs - 0.05, 0.10) * 0.5 * in0); put(o, mix(vec3(1.0, 0.90, 0.60), vec3(0.40, 0.25, 0.09), smoothstep(-0.7, 0.8, p.x * 0.5 + p.y + 0.5 * step(-0.030, cs))), fill(cs) * in0);
    vec3 vel = mix(vec3(0.030, 0.035, 0.080), uC * uC * 0.42, 0.55) * nap; vel = mix(vel, mix(uC, vec3(1.0, 0.93, 0.80), 0.55), cone * 0.42); put(o, vel, fill(cs + 0.045) * in0); put(o, vec3(0.0), smoothstep(-0.16, -0.045, cs) * fill(cs + 0.045) * 0.55 * in0);
    vec2 q = rot(sway) * (p - vec2(0.0, -1.0 - (1.0 - k) * 0.4)); q.y -= 1.0;
    for (float s = -1.0; s < 2.0; s += 2.0) { vec2 A = vec2(s * 0.24, -0.92), B = vec2(s * 0.035, -0.14), e = normalize(B - A); vec2 w = q - A; float u = dot(w, vec2(-e.y, e.x)), v2 = dot(w, e), d = max(abs(u) - 0.120, max(-v2, v2 - length(B - A))); float st = abs(u) / 0.120; vec3 c = mix(mix(uC, uC * uC, 0.35), vec3(0.98, 0.96, 0.92), smoothstep(0.30, 0.34, st) * smoothstep(0.62, 0.58, st)) * (0.72 + 0.32 * sin(v2 * 7.0 + s) * 0.5 + 0.12) * (0.95 + 0.05 * sin(v2 * 260.0)); put(o, vec3(0.0), soft(d - 0.01, 0.03) * 0.4 * k); put(o, c, fill(d) * k); }
    vec2 m = q - vec2(0.0, 0.20); float r = length(m), a = atan(m.y, m.x), turn = sin(uTime * 0.8 + 0.6), d = r - 0.36; vec3 au = mix(vec3(0.46, 0.27, 0.07), vec3(1.0, 0.88, 0.54), 0.5 + 0.5 * sin(a * 2.0 + turn * 1.6 + 1.4 * smoothstep(0.26, 0.34, r)));
    put(o, au, fill(abs(length(q - vec2(0.0, -0.18)) - 0.060) - 0.016) * k); put(o, vec3(0.0), soft(d - 0.02, 0.05) * 0.5 * k); put(o, au, fill(d) * k); put(o, au * 0.55, pen(r - 0.300, 0.007) * k);
    // Laurel round it, one star within.
    float lf = 9.0; for (float i = 0.0; i < 8.0; i++) { float t = -PI * 0.5 + 0.42 + i * 0.30; vec2 u = vec2(abs(m.x), -m.y); vec2 c = vec2(cos(t), sin(t)) * 0.245; vec2 e = rot(-t - 1.25 + PI * 0.5) * (u - c); lf = min(lf, length(e * vec2(2.5, 1.0)) - 0.048); }
    put(o, au * 1.12 + 0.05, fill(lf * 0.6) * k); put(o, au * 0.45, pen(lf * 0.6, 0.004) * k); float st = starry(m, 5.0, 0.155, 0.44); vec3 sf = mix(mix(uC, vec3(1.0), 0.55), uC * 0.6, smoothstep(-0.1, 0.1, sin(atan(m.x, -m.y) * 5.0))); put(o, sf, fill(st) * k); lit(o, vec3(1.0, 0.95, 0.8), exp(-pow((dot(m, vec2(0.8, 0.6)) - 0.5 * sin(uTime * 0.55)) / 0.05, 2.0)) * fill(d) * 0.5 * k);
}
// Phenomena: a clock has come apart, and its hands still go.
float cog(vec2 p, float R, float n) { float a = atan(p.y, p.x), t = smoothstep(-0.35, 0.35, cos(a * n)); return length(p) - R * (0.90 + 0.13 * t); }
void brass2(vec2 p, vec2 at, float R, float n, float sp, float k, vec3 c, inout vec4 o)
{
    vec2 q = rot(uTime * sp + n) * (p - at); float r = length(q), d = max(cog(q, R, n), 0.18 * R - r); float sa = abs(mod(atan(q.y, q.x) + PI / 5.0, 2.0 * PI / 5.0) - PI / 5.0) * r; d = max(d, -max(max(r - R * 0.72, R * 0.34 - r), 0.075 * R - sa + 0.0));
    vec3 m = c * (0.58 + 0.50 * smoothstep(0.6, -0.8, dot(p - at, vec2(0.5, 0.85)) / R)) * (0.9 + 0.12 * sin(r / R * 60.0)); put(o, vec3(0.0), soft(d - 0.012, 0.035) * 0.45 * k); put(o, m, fill(d) * k); put(o, m * 1.6 + 0.08, pen(d + 0.008, 0.004) * k);
}
void s6(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.45), apart = part(0.30, 1.0), r = length(p), a = atan(p.x, -p.y); vec3 br = vec3(0.93, 0.74, 0.42), st = vec3(0.72, 0.76, 0.86);
    put(o, vec3(0.03, 0.035, 0.07), smoothstep(1.02, 0.5, r) * k * 0.60);
    brass2(p, vec2(-0.58, -0.44) * mix(0.55, 1.0, apart), 0.32, 18.0, 0.30, k, br, o); brass2(p, vec2(0.60, 0.42) * mix(0.55, 1.0, apart), 0.36, 21.0, -0.26, k, br * vec3(0.95, 0.78, 0.66), o); brass2(p, vec2(0.62, -0.50) * mix(0.55, 1.0, apart), 0.22, 13.0, 0.45, k, st, o); brass2(p, vec2(-0.60, 0.50) * mix(0.55, 1.0, apart), 0.25, 15.0, -0.38, k, st, o);
    // The dial: twelve pieces that drift outward and turn a little.
    float n = 12.0, i = floor(a / (2.0 * PI) * n + 0.5), h = h21(vec2(mod(i + 12.0, 12.0), 4.0)), ca = i / n * 2.0 * PI, out2 = apart * (0.05 + 0.15 * h) + 0.008 * sin(uTime * 0.7 + i); vec2 dir = vec2(sin(ca), -cos(ca)), q = p - dir * out2; q = rot((h - 0.5) * 0.35 * apart) * (q - dir * 0.6) + dir * 0.6; float rr = length(q), aa = atan(q.x, -q.y), off = abs(mod(aa - ca + PI, 2.0 * PI) - PI);
    float d = max(max(rr - 0.74, 0.30 - rr), (off - PI / n) * rr + 0.004 * k); vec3 face = mix(vec3(0.98, 0.97, 0.93), mix(uC, vec3(1.0), 0.45), smoothstep(0.45, 0.74, rr)) * mix(1.0, 0.72, smoothstep(-0.6, 0.8, dot(q, vec2(0.5, 0.85))));
    put(o, vec3(0.0), soft(d - 0.012, 0.04) * 0.45 * k); put(o, face, fill(d) * k); put(o, br * 0.8, pen(d, 0.008) * k * 0.8); float big = mod(i + 12.0, 3.0) < 0.5 ? 1.0 : 0.0; put(o, vec3(0.08, 0.08, 0.14), fill(box(rot(-ca) * q - vec2(0.0, -0.60), vec2(0.010 + 0.012 * big, 0.045 + 0.025 * big))) * k);
    // Its hands: backwards, slowly.
    float t = -uTime * 0.55; for (float j = 0.0; j < 2.0; j++) { vec2 e = rot(j < 0.5 ? t : t / 12.0 + 1.1) * p; float L = j < 0.5 ? 0.62 : 0.42, w = (0.030 - 0.008 * j) * (1.0 - clamp(-e.y / L, 0.0, 1.0) * 0.7) + 0.004, hd = max(abs(e.x) - w * (1.0 + 0.9 * exp(-pow((-e.y / L - 0.62) / 0.08, 2.0))), max(-e.y - L, e.y - 0.14)); put(o, vec3(0.0), soft(hd - 0.01, 0.03) * 0.4 * k); put(o, vec3(0.07, 0.07, 0.13), fill(hd - 0.010) * k); put(o, br * 1.08, fill(hd) * k); }
    put(o, br, fill(r - 0.055) * k); lit(o, uC, exp(-r * 5.0) * 0.45 * k);
}
`}}}]);