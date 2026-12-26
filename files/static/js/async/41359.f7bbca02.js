"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["41359"],{90674(e,t,o){o.d(t,{default:()=>a});let a={id:"sci-fi",name:"Sci-Fi",way:{x:[0,0,.9,1,1,1,1],y:[0,.55,.62,.94,.97,.99,1.02],z:[0,0,120,60,40,20,0],s:[0,.35,.62,.98,1,1.02,1.1],rx:[0,0,0,-8,-2,1,4],ry:[0,-50,-50,14,4,-7,-18],rz:[0,0,0,0,0,0,0]},shafts:.12,bloom:1.2,stand:[[0,0,1.15,80],[2,0,1.15,70],[0,0,1.18,90],[50,.6,1.2,40],[0,0,1.1,70],[0,-.1,1.05,60],[0,0,1.25,90]],letters:{bend:"vec2 bend(vec2 p) { float row = floor(p.y / uBig * 9.0), h = fract(sin(row * 12.9898) * 43758.5453) - 0.5, k = 1.0 - smoothstep(0.15, 1.0, uForge); return p - vec2(h * uBig * 0.9 * k * k, 0.0); }",front:"float front(vec2 p, float v) { return clamp(v + 0.5, 0.0, 1.0); }",seam:"vec3 seam() { return mix(uC, vec3(1.0), 0.6); }",rim:"vec4 rim() { return vec4(uC * 0.10, 0.88); }",flank:"vec3 flank(float deep, float light) { float l = smoothstep(0.35, 0.5, abs(fract(deep * 5.0) - 0.5)); return mix(uC * 0.14, uC * 0.95, l) * (1.0 - 0.5 * deep); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    // Lit glass with a lattice in it, each cell its own shade, dark along its edges.
    vec2 g = vec2(q.x + q.y * 0.577, q.y * 1.1547) * 7.0, i = floor(g), f = fract(g); float tri2 = step(1.0, f.x + f.y), h = h21(i + tri2 * 17.0), l = min(min(f.x, f.y), abs(1.0 - f.x - f.y));
    vec3 c = mix(mix(uC, vec3(1.0), 0.86), mix(uC, uC * uC, 0.30) * 0.95, clamp(smoothstep(-0.30, 0.38, v) * 0.85 + (h - 0.5) * 0.42, 0.0, 1.0)); c = mix(c, vec3(1.0), smoothstep(0.07, 0.02, l) * 0.30);
    // A line that reads it, from the top down, over and over but slowly.
    float s = fract(uSweep * 0.5 + 0.2) * 1.3 - 0.65; c += mix(uC, vec3(1.0), 0.4) * (exp(-pow((v - s) / 0.025, 2.0)) * 0.55 + smoothstep(0.30, 0.0, s - v) * step(v, s) * 0.16);
    c *= 0.93 + 0.07 * step(0.5, fract(q.y * 42.0)); c = mix(c, uC * 0.42, smoothstep(0.30, 0.75, edge) * 0.75); return c + vec3(0.45) * sheen(p, r) * edge;
}`},ribbon:{n:2,half:.2,tail:900,spin:.003,lean:.8,glsl:`vec4 silk(float s, float y, float j)
{
    float lane = floor((y + 1.0) * 2.5), yy = fract((y + 1.0) * 2.5) - 0.5, u = s * (9.0 + lane * 3.0) - uTime * (1.1 + 0.4 * lane), i = floor(u), h = fract(sin((i + lane * 7.0 + j * 31.0) * 12.9898) * 43758.5453), on = smoothstep(0.0, 0.08, fract(u)) * smoothstep(0.35 + 0.6 * h, 0.27 + 0.6 * h, fract(u)) * step(0.30, h) * smoothstep(0.34, 0.24, abs(yy));
    float f = on * smoothstep(1.0, 0.5, s) * smoothstep(0.0, 0.08, s); vec3 c = mix(uC, vec3(1.0), 0.35 + 0.4 * h) * f; return vec4(c, max(c.r, max(c.g, c.b)));
}`},air:{n:90,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    vec2 g = floor(vec2((r.z - 0.5) * (W + 0.9), (r.w - 0.5) * 1.6) * 6.0) / 6.0; float up = floor((0.4 + 2.2 * k.z) * way * 8.0) / 8.0; off = g + vec2((k.y < 0.25 ? floor(way * 6.0) / 6.0 * (r.z < 0.5 ? -1.0 : 1.0) : 0.0), -mix(up, (0.4 + 2.2 * k.z) * way, 0.6)); size *= 1.15 * (1.0 - 0.6 * a); spin = 0.0; z *= 0.7;
}`,mote:"void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid) { solid = 1.0; float b = max(abs(q.x), abs(q.y)) * 1.25; d = seed < 0.6 ? b : max(b, 1.7 - b * 1.05); col = mix(uC, vec3(1.0), 0.25 + 0.5 * seed) * (0.7 + 0.35 * step(q.y, 0.0)); }"},scenes:`
// How everything here shows: scan lines, and it comes in from the bottom.
float scan(vec2 p) { return 0.86 + 0.14 * step(0.5, fract(p.y * 60.0 - uTime * 0.6)); }
float tick(vec2 p, float R, float n, float w, float l) { float r = length(p), a = abs(mod(atan(p.y, p.x) + PI / n, 2.0 * PI / n) - PI / n) * r; return fill(max(a - w, abs(r - R) - l)); }
// Races & beings: two strands of what makes it what it is, and one part read out.
void s0(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.7), y = p.y, seen = smoothstep(1.05 - 2.2 * k, 1.12 - 2.2 * k, y) , t = y * 4.4 + uTime * 0.85; put(o, uC * uC * 0.10, smoothstep(0.62, 0.35, abs(p.x)) * smoothstep(1.0, 0.75, abs(y)) * 0.55 * k);
    float i = floor(y * 8.5) ;
    for (float s = -1.0; s < 2.0; s++) { float yy = (i + 0.5 + s) / 8.5, tt = yy * 4.4 + uTime * 0.85, a = cos(tt) * 0.44, z = sin(tt); if (abs(yy) > 0.98) continue; float d = box(p - vec2(0.0, yy), vec2(abs(a), 0.016)), hf = step(0.0, p.x * a); float h = h21(vec2(i + s, 3.0)); vec3 c = mix(h < 0.5 ? uC : mix(uC, vec3(1.0), 0.6), h < 0.5 ? mix(uC.gbr, vec3(1.0), 0.3) : uC * 0.75, hf); put(o, c * (0.65 + 0.35 * abs(cos(tt))), fill(d) * seen * 0.9); }
    for (float n = 0.0; n < 2.0; n++) { float far = n; for (float s = 0.0; s < 2.0; s++) { float sg = s * 2.0 - 1.0, x = cos(t) * 0.44 * sg, z = sin(t) * sg; if ((z < 0.0) != (far < 0.5)) continue; float w = 0.055 + 0.022 * z, d = abs(p.x - x) / sqrt(1.0 + pow(sin(t) * 0.44 * 4.4, 2.0)) - w; vec3 c = mix(uC * 0.35, mix(uC, vec3(1.0), 0.55), 0.5 + 0.5 * z) * (0.70 + 0.5 * smoothstep(w, -w, d + w)); put(o, vec3(0.0), soft(d - 0.01, 0.03) * 0.35 * seen); put(o, c, fill(max(d, abs(y) - 0.98)) * seen); lit(o, uC, halo(max(d, abs(y) - 0.98), 14.0) * 0.28 * seen); } }
    float m = part(0.6, 0.95), by = -0.62; vec2 q = p - vec2(0.0, by); vec2 b = vec2(0.62, 0.17); float br = max(abs(box(q, b)) - 0.007, 0.42 - abs(q.x)); lit(o, vec3(1.0), fill(br) * m); for (float j = 0.0; j < 4.0; j++) { vec2 e = q - vec2(0.70 , -0.12 + 0.08 * j); lit(o, mix(uC, vec3(1.0), 0.5), fill(box(e - vec2(0.12 * h21(vec2(j, 2.0)) + 0.06, 0.0), vec2(0.12 * h21(vec2(j, 2.0)) + 0.06, 0.014))) * m * 0.85); }
    o *= mix(1.0, scan(p), 0.6);
}
// Affiliations: a shield of hexagons closes, plate by plate, from the middle.
void s1(vec2 p, inout vec4 o)
{
    vec2 s2 = vec2(1.0, 1.7320508); float N = 5.2; vec2 q = p * N, a = mod(q + s2 * 0.5, s2) - s2 * 0.5, b = mod(q, s2) - s2 * 0.5, g = dot(a, a) < dot(b, b) ? a : b, id = q - g; float hx = (0.5 - max(abs(g.x), dot(abs(g), vec2(0.5, 0.8660254)))) / N; vec2 c = id / N; float rc = length(c), h = h21(floor(id * 2.0 + 0.5));
    // The outline of the whole: a shield.
    float X = abs(c.x) / 0.80, sh = max(abs(c.x) - 0.80, max(-0.84 - c.y, c.y - 0.90 + 0.72 * X * X)); float in1 = step(sh, 0.0), k = part(0.04 + rc * 0.42 + 0.06 * h, 0.26 + rc * 0.42 + 0.06 * h), d = 0.012 + (1.0 - k) * 0.09 - hx;
    float wave = exp(-pow((rc - fract(uTime * 0.16) * 1.6) / 0.10, 2.0)), f = in1 * fill(d) * k; put(o, mix(uC * uC * 0.18, uC * 0.62, 0.20 + 0.45 * h + 0.35 * wave), f * 0.82); put(o, mix(uC, vec3(1.0), 0.45), in1 * k * pen(d + 0.008, 0.006) * 0.95); lit(o, uC, in1 * k * exp(-abs(d) * 60.0) * (0.16 + 0.40 * wave));
    float mark = min(starry(p - vec2(0.0, -0.05), 3.0, 0.36, 0.42), 9.0); put(o, vec3(1.0), pen(mark, 0.010) * part(0.6, 0.9) * 0.9); lit(o, uC, halo(abs(mark), 12.0) * 0.4 * part(0.6, 0.9)); o *= scan(p);
}
// World building: a planet drawn in lines, turning, with its moon and a landing site.
void s2(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.55), R = 0.70, r = length(p); if (r < R)
    {
        float z = sqrt(R * R - r * r); vec3 n = vec3(p, z) / R; float ti = 0.42; n = vec3(n.x, n.y * cos(ti) - n.z * sin(ti), n.y * sin(ti) + n.z * cos(ti)); float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(n.x, n.z) + uTime * 0.22; vec2 u = vec2(lon, lat);
        float land = fbm(vec2(lon * 1.5, lat * 2.2) + 4.0) * 0.65 + fbm(vec2(cos(lon), sin(lon)) * 2.2 + lat * 2.0) * 0.45, on = smoothstep(-0.1, 0.12, k * 1.2 * 3.2 - 1.75 - lat); float gl = max(smoothstep(0.034, 0.010, abs(fract(lon * 12.0 / PI * 0.5) - 0.5) * 0.52 * cos(lat)), smoothstep(0.030, 0.010, abs(fract(lat * 12.0 / PI * 0.5) - 0.5) * 0.52));
        vec3 c = mix(uC * uC * 0.13, uC * 0.40, smoothstep(0.52, 0.56, land)); c += uC * gl * 0.50; vec2 dt = fract(u * 21.0) - 0.5; c += mix(uC, vec3(1.0), 0.45) * smoothstep(0.30, 0.18, length(dt * vec2(cos(lat), 1.0))) * smoothstep(0.52, 0.58, land) * 0.75; c += mix(uC, vec3(1.0), 0.3) * smoothstep(0.012, 0.0, abs(land - 0.54)) * 0.9; c *= 0.55 + 0.60 * smoothstep(-0.7, 0.6, dot(normalize(vec3(p, z)), normalize(vec3(-0.5, -0.5, 0.6)))); put(o, c, fill(r - R) * on * 0.94);
    }
    lit(o, uC, (exp(-abs(r - R) * 16.0) * 0.75 + pen(r - R, 0.005)) * k);
    // Its ring road, half behind, and the moon on it.
    vec2 e = rot(0.34) * p; e.y *= 3.4; float er = length(e), ea = atan(e.y, e.x), hid = step(r, R) * step(e.y, 0.0); float orb = smoothstep(0.022, 0.006, abs(er - 0.97)) * smoothstep(0.42, 0.52, abs(fract(ea * 14.0) - 0.5) + 0.35) ; lit(o, mix(uC, vec3(1.0), 0.4), orb * (1.0 - hid) * part(0.35, 0.75)); float ma = uTime * 0.55 + 0.4; vec2 m = rot(-0.34) * vec2(cos(ma) * 0.97, sin(ma) * 0.97 / 3.4); if (!(sin(ma) < 0.0 && length(m) < R)) { float d = length(p - m) - 0.062; put(o, mix(uC * 0.35, vec3(1.0), smoothstep(0.05, -0.06, dot(p - m, vec2(0.6, 0.8)))), fill(d) * part(0.4, 0.7)); }
    float s = part(0.65, 0.95); vec2 t = p - vec2(0.30, -0.36); lit(o, vec3(1.0), (pen(length(t) - 0.085 * (2.0 - s), 0.006) + fill(length(t) - 0.018) + pen(seg(p, vec2(0.36, -0.42), vec2(0.56, -0.72)), 0.005) + pen(seg(p, vec2(0.56, -0.72), vec2(0.90, -0.72)), 0.005)) * s); o *= mix(1.0, scan(p), 0.7);
}
// Magic & abilities: a core lies open on the floor; its rings turn and light runs out along its lines.
void s3(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.5), r = length(p), a = atan(p.y, p.x); put(o, mix(vec3(0.05, 0.06, 0.09), uC * uC * 0.16, smoothstep(1.0, 0.2, r)), fill(r - 1.0 * k) * 0.88);
    float n = 8.0, sa = mod(a + PI / n, 2.0 * PI / n) - PI / n, pl = box(vec2(cos(sa), sin(sa)) * r - vec2(0.74, 0.0), vec2(0.13, 0.15)) - 0.02, i = floor((a + PI / n) / (2.0 * PI / n)), kp = part(0.12 + 0.03 * mod(i + 8.0, 8.0), 0.42 + 0.03 * mod(i + 8.0, 8.0)); vec3 mt = mix(vec3(0.20, 0.22, 0.28), vec3(0.72, 0.76, 0.85), smoothstep(-1.0, 1.0, dot(p, vec2(-0.5, -0.8)) + 0.3 * sin(r * 40.0) * 0.2)); put(o, mt, fill(pl) * kp); put(o, uC * uC * 0.4, pen(pl + 0.03, 0.008) * kp); float run = fract(uTime * 0.28 + 0.125 * mod(i + 8.0, 8.0)); lit(o, mix(uC, vec3(1.0), 0.4), fill(box(vec2(cos(sa), sin(sa)) * r - vec2(0.74, 0.0), vec2(0.075, 0.012))) * (0.45 + 0.55 * smoothstep(0.0, 0.5, run) * smoothstep(1.0, 0.5, run)) * kp);
    for (float j = 0.0; j < 3.0; j++) { float R = 0.52 - 0.13 * j, sp = (mod(j, 2.0) < 0.5 ? 0.7 : -0.9) * (1.0 + 0.3 * j), aa = mod(a + uTime * sp + j, 2.0 * PI), gap = 3.0 - j * 0.5, sg = abs(fract(aa / (2.0 * PI) * floor(gap + 2.0)) - 0.5); float f = fill(abs(r - R) - 0.022) * smoothstep(0.40, 0.385, sg) * part(0.2 + 0.1 * j, 0.5 + 0.1 * j); put(o, mix(uC, vec3(1.0), 0.25 + 0.2 * j), f); lit(o, uC, exp(-abs(r - R) * 26.0) * smoothstep(0.46, 0.36, sg) * 0.42 * k); }
    lit(o, uC, tick(p, 0.60, 72.0, 0.004, 0.012) * 0.6 * k); float pl2 = fbm(vec2(a * 1.5 + uTime * 0.4, r * 9.0 - uTime * 0.9)); put(o, mix(uC, vec3(1.0), smoothstep(0.19, 0.03, r) * 0.8 + 0.25 * pl2), fill(r - 0.175) * part(0.35, 0.8)); lit(o, uC, exp(-max(r - 0.17, 0.0) * 5.5) * 0.70 * part(0.35, 0.85));
}
// Artifacts & relics: a device slides together from its parts, each on its own axis.
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.75), in1 = part(0.0, 0.2); vec2 q = rot(-0.42) * p; float gap = (1.0 - k) * 0.24; lit(o, uC, pen(q.y, 0.0025) * smoothstep(1.0, 0.4, abs(q.x)) * 0.6 * in1 * (1.0 - 0.7 * k));
    for (float i = 0.0; i < 6.0; i++)
    {
        float x0 = (i - 2.5) * (0.265 + gap * 0.62), w = i < 0.5 ? 0.11 : i < 1.5 ? 0.125 : i < 2.5 ? 0.085 : i < 3.5 ? 0.13 : i < 4.5 ? 0.115 : 0.095, h = i < 0.5 ? 0.15 : i < 1.5 ? 0.27 : i < 2.5 ? 0.215 : i < 3.5 ? 0.31 : i < 4.5 ? 0.23 : 0.12; vec2 u = q - vec2(x0, 0.0); u = vec2(u.x, u.y); float d = box(u, vec2(w, h)) - 0.018; float cyl = u.y / (h + 0.018), l = sqrt(max(1.0 - cyl * cyl, 0.0));
        vec3 m = mix(vec3(0.10, 0.11, 0.15), vec3(0.86, 0.89, 0.96), pow(clamp(l * 0.75 - cyl * 0.42 + 0.12, 0.0, 1.0), 1.5)); m = mix(m, uC * (0.35 + 0.75 * l), i == 1.0 || i == 4.0 ? step(abs(u.x), w * 0.45) * 0.9 : 0.0); m *= 1.0 - 0.45 * smoothstep(0.010, 0.0, abs(abs(u.x) - w * 0.72)); float gr = i == 3.0 ? smoothstep(0.32, 0.20, abs(fract(u.x * 26.0) - 0.5)) : 0.0; m *= 1.0 - 0.6 * gr;
        float ex = x0 + w + 0.018 + gap * 0.3; put(o, mix(uC, vec3(1.0), 0.45) * 0.8, fill(box(q - vec2(ex, 0.0), vec2(gap * 0.32, 0.055))) * step(i, 4.5) * in1 * 0.85); put(o, vec3(0.0), soft(d - 0.012, 0.04) * 0.45 * in1); put(o, m, fill(d) * in1); lit(o, uC, (pen(d, 0.006) * 0.55 + (i == 1.0 || i == 4.0 ? exp(-max(abs(u.x) - w * 0.4, 0.0) * 30.0) * 0.40 * fill(d) : 0.0)) * (0.4 + 0.6 * part(0.7, 1.0)) * in1);
    }
    float end = part(0.70, 1.0); vec2 e = q - vec2(0.98, 0.0); lit(o, mix(uC, vec3(1.0), 0.5), exp(-length(e * vec2(0.8, 1.6)) * 8.0) * 1.2 * end); for (float j = 0.0; j < 3.0; j++) { vec2 a = vec2(-0.55 + 0.48 * j, -0.30 - 0.12 * j), b = a + vec2(0.10, -0.22); vec2 pa = q; lit(o, vec3(0.95), (pen(seg(pa, a, b), 0.004) + pen(seg(pa, b, b + vec2(0.20, 0.0)), 0.004) + fill(length(pa - a) - 0.014)) * part(0.55 + 0.1 * j, 0.75 + 0.1 * j) * 0.9); }
}
// Titles & ranks: a pass is issued: stripe, seal, a face nobody can place.
void s5(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.35), pr = part(0.15, 0.80); vec2 b = vec2(0.86, 0.56); float d = box(p, b - 0.06) - 0.06, seen = smoothstep(pr * 2.4 - 1.2, pr * 2.4 - 1.45, p.x); put(o, vec3(0.0), soft(d - 0.03, 0.08) * 0.45 * k); put(o, mix(vec3(0.045, 0.055, 0.085), uC * uC * 0.30, smoothstep(-1.2, 1.2, p.x + p.y)), fill(d) * k * 0.95);
    float holo = 0.5 + 0.5 * sin(p.x * 5.0 + p.y * 9.0 + 3.0 * fbm(p * 2.0) + uTime * 0.6); put(o, mix(uC, uC.gbr, holo * 0.35), smoothstep(0.02, 0.0, abs(fract((p.x - p.y * 0.4) * 9.0) - 0.5) - 0.48) * fill(d) * 0.18 * k);
    vec2 f = p - vec2(-0.55, 0.12); float fr = box(f, vec2(0.18, 0.24)) - 0.02; put(o, uC * uC * 0.55, fill(fr) * seen); float who = min(length((f - vec2(0.0, -0.05)) * vec2(1.15, 1.0)) - 0.088, max(length((f - vec2(0.0, 0.30)) * vec2(0.85, 1.0)) - 0.185, fr)); put(o, mix(uC, vec3(1.0), 0.35) * scan(p * 1.3), fill(max(who, fr + 0.004)) * seen); lit(o, mix(uC, vec3(1.0), 0.5), pen(fr, 0.006) * seen);
    float top = p.y + 0.43; put(o, uC, fill(max(d + 0.03, abs(top) - 0.055)) * seen * 0.95); for (float i = 0.0; i < 5.0; i++) { float y = -0.10 + 0.105 * i, L = 0.16 + 0.22 * h21(vec2(i, 6.0)); put(o, i < 0.5 ? vec3(1.0) : mix(uC, vec3(1.0), 0.35) * 0.85, fill(box(p - vec2(-0.25 + L, y), vec2(L, i < 0.5 ? 0.030 : 0.014))) * seen * 0.92); }
    float bar = step(0.35, h21(vec2(floor(p.x * 62.0), 5.0))); put(o, vec3(0.92), fill(box(p - vec2(0.18, 0.44), vec2(0.53, 0.040))) * bar * seen); vec2 c = p - vec2(0.62, 0.04); float r = length(c), a = atan(c.y, c.x); vec3 ir = 0.62 + 0.38 * cos(vec3(0.0, 2.1, 4.2) + a * 2.0 + r * 16.0 + uTime * 0.8); put(o, mix(ir, uC, 0.45), fill(r - 0.135) * seen); put(o, vec3(0.05, 0.06, 0.10), fill(starry(c, 4.0, 0.105, 0.36)) * seen * 0.85); put(o, vec3(1.0), pen(r - 0.135, 0.006) * seen);
    lit(o, mix(uC, vec3(1.0), 0.5), exp(-abs(p.x - (pr * 2.4 - 1.3)) * 30.0) * fill(d) * (1.0 - part(0.78, 0.9)) * 0.9); lit(o, uC, pen(d, 0.007) * k); for (float s = -1.0; s < 2.0; s += 2.0) { vec2 g = abs(p) - b - 0.07; float cr = max(abs(max(g.x, g.y)) - 0.006, -min(g.x, g.y) - 0.16); lit(o, vec3(1.0), fill(cr) * part(0.7, 0.95) * 0.5); }
}
// Phenomena: a black hole, its disc bent up over it by its own weight.
void s6(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.7), r = length(p), H = 0.235; put(o, vec3(0.008, 0.01, 0.03), smoothstep(1.02, 0.55, r) * part(0.0, 0.3) * 0.82); vec2 st = p * (1.0 - 0.10 / max(r * r, 0.05)) * 17.0, c = floor(st); float h = h21(c), sd = length(fract(st) - 0.5 - 0.6 * (vec2(h, h21(c + 5.0)) - 0.5)); lit(o, vec3(1.0), step(0.86, h) * smoothstep(0.14, 0.0, sd) * smoothstep(1.0, 0.7, r) * smoothstep(0.38, 0.55, r) * k * 0.8);
    // The far side of the disc, seen over and under the hole.
    float a = atan(p.y, p.x), v = fbm(vec2(a * 2.0 + uTime * 0.5, r * 13.0)), v2 = fbm(vec2(a * 5.0 + uTime * 0.8, r * 27.0)); float ring1 = exp(-pow((r - 0.355) / 0.050, 2.0)) * 1.05 + exp(-pow((r - 0.45) / 0.075, 2.0)) * 0.50 * (0.4 + v2); vec3 hot = mix(uC, vec3(1.0, 0.95, 0.88), smoothstep(0.50, 0.28, r)); lit(o, hot, ring1 * (0.65 + 0.6 * v) * (1.0 + 0.35 * cos(a + PI)) * k); lit(o, vec3(1.0, 0.97, 0.94), exp(-pow((r - 0.268) / 0.010, 2.0)) * 1.1 * k); put(o, vec3(0.0), fill(r - H) * k);
    // The near side: a thin bright plane across it.
    vec2 q = rot(-0.16) * p, e = vec2(q.x, q.y * 8.5); float er = length(e), ea = atan(e.y, e.x), w = fbm(vec2(er * 11.0, ea * 1.3 + uTime * (0.9 / max(er, 0.25)))), disc = smoothstep(0.27, 0.36, er) * smoothstep(1.02, 0.45, er), front = q.y > 0.0 ? 1.0 : smoothstep(H, H + 0.04, r); vec3 dc = mix(uC, vec3(1.0, 0.96, 0.90), smoothstep(0.80, 0.32, er)) * (0.55 + 0.9 * w) * (1.0 - 0.38 * q.x); put(o, dc, disc * front * (0.55 + 0.45 * w) * k * 0.95); lit(o, uC, exp(-abs(q.y) * 15.0) * smoothstep(1.0, 0.2, abs(q.x)) * 0.35 * k);
}
`}}}]);