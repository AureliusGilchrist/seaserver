"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["26884"],{56271(e,t,o){o.d(t,{default:()=>i});let i={id:"supernatural",name:"Supernatural",way:{x:[0,.05,.22,.55,.96,1,.99],y:[0,.22,.4,.58,.93,.98,1],z:[0,-40,-60,-20,60,40,10],s:[0,.1,.34,.62,.99,1.04,1.14],rx:[0,-5,6,-4,3,0,-4],ry:[0,14,-10,9,-5,4,8],rz:[0,3,-4,3,-1.6,.8,2.4]},shafts:.18,bloom:1,stand:[[0,0,1.18,70],[16,.2,1.15,70],[0,0,1.15,90],[0,.05,1.12,70],[0,0,1.12,60],[14,-.55,1.1,60],[0,-.05,1.2,90]],letters:{bend:"vec2 bend(vec2 p) { float k = 1.0 - smoothstep(0.1, 1.05, uForge); return p + (vec2(vn(p / uBig * 3.0 + vec2(0.0, uSweep)), vn(p / uBig * 3.0 + vec2(9.0, -uSweep))) - 0.5) * uBig * (0.30 * k + 0.016); }",front:"float front(vec2 p, float v) { return clamp(0.5 + v * 0.35 + (fbm(p / uBig * 3.0) - 0.5) * 1.3 + (fbm(p / uBig * 10.0) - 0.5) * 0.25, 0.0, 1.0); }",seam:"vec3 seam() { return mix(uC, vec3(1.0, 0.55, 0.25), 0.35) * 0.9; }",rim:"vec4 rim() { return vec4(0.02, 0.012, 0.03, 0.92); }",flank:"vec3 flank(float deep, float light) { return mix(vec3(0.16, 0.15, 0.18), vec3(0.02, 0.02, 0.03), deep) * (0.6 + light) + uC * 0.40 * exp(-deep * 7.0); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    // Bone-pale ash, burnt dark in from the edges, cracked where it still glows.
    float a = fbm(q * 3.0), b = fbm(q * 9.0 + 4.0), crk = abs(fbm(q * 3.4 + 7.0) - 0.5), glow = 0.72 + 0.28 * sin(uSweep * 2.4 + a * 9.0); vec3 ash = mix(vec3(0.94, 0.92, 0.90), vec3(0.60, 0.58, 0.60), b * 0.9);
    vec3 c = mix(ash, vec3(0.13, 0.12, 0.15), smoothstep(0.10, 0.46, v + 0.30 * (a - 0.5)) * 0.80); c = mix(c, vec3(0.09, 0.085, 0.11), smoothstep(0.026, 0.008, crk) * 0.70);
    vec3 em = mix(uC, vec3(1.0, 0.92, 0.80), smoothstep(0.012, 0.0, crk) * 0.6); c = mix(c, em, smoothstep(0.013, 0.003, crk) * glow); c += uC * smoothstep(0.06, 0.0, crk) * 0.22 * glow; c += uC * 0.35 * smoothstep(0.15, 0.42, v) * glow * (0.5 + b);
    c *= 1.0 - edge * 0.35 * clamp(dot(n, vec3(0.3, 0.9, 0.0)), 0.0, 1.0); return c + vec3(0.25) * sheen(p, r) * edge;
}`},ribbon:{n:3,half:.46,tail:1900,spin:.0013,lean:.7,glsl:`vec4 silk(float s, float y, float j)
{
    float a = 0.42 * sin(s * 8.0 - uTime * 0.8 + j * 2.1) * s, w = 0.09 + 0.62 * s, n = fbm(vec2(s * 7.0 - uTime * 0.35 + j * 5.0, (y - a) * 2.6)), f = smoothstep(w, 0.0, abs(y - a) + (n - 0.5) * 0.8 * s) * smoothstep(1.0, 0.35, s) * smoothstep(0.0, 0.05, s) * (0.4 + 0.9 * n);
    vec3 c = mix(vec3(0.045, 0.04, 0.07), uC * 0.75, smoothstep(0.52, 0.78, n) * 0.75); return vec4(c, 1.0) * f * (uFront > 0.5 ? 0.45 : 0.85);
}`},air:{n:78,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    off = vec2((r.z - 0.5) * (W + 1.8) + 0.30 * sin(a * 4.0 + k.x * 6.28) * a, 1.2 - r.w * 1.4 - (1.2 + 2.0 * k.z) * a + 0.10 * sin(a * 9.0 + r.z * 7.0)); size *= 1.35; spin = r.w * 6.28 + a * 4.0 * (k.y - 0.5); z *= 0.9;
}`,mote:`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    float a = atan(q.y, q.x), t = 0.6 + 0.4 * sin(uTime * (1.0 + seed) + seed * 50.0); d = length(vec2(q.x, q.y / max(t, 0.3))) * (1.25 + 0.30 * sin(a * 3.0 + seed * 20.0) + 0.18 * sin(a * 7.0 + seed * 9.0)); solid = seed < 0.62 ? 1.0 : 0.0; col = seed < 0.62 ? mix(vec3(0.10, 0.09, 0.12), vec3(0.62, 0.60, 0.62), seed * 1.2) : mix(uC, vec3(1.0, 0.72, 0.42), 0.35);
}`},scenes:`
// Races & beings: an eye opens behind the word, and finds you.
void s0(vec2 p, inout vec4 o)
{
    float k = part(0.08, 0.60), bl = 0.0, op = 0.50 * k * (1.0 - 0.10 * slow(0.17, 1.0)), X = p.x / 0.90, up = -op * pow(max(1.0 - X * X, 0.0), 0.75) * 1.10, lo = op * pow(max(1.0 - X * X, 0.0), 0.85) * 0.85, d = max(up - p.y, p.y - lo) * 0.85 + bl; vec2 look = vec2(0.10 * sin(uTime * 0.55) * (1.0 - part(0.6, 1.0)), 0.0), q = p - look; float r = length(q), a = atan(q.y, q.x), n = fbm(p * 3.0 + vec2(0.0, -uTime * 0.15));
    put(o, vec3(0.03, 0.025, 0.05), smoothstep(0.42, -0.05, d + 0.35 * (n - 0.5)) * 0.88 * part(0.0, 0.3)); vec3 white = mix(vec3(0.86, 0.82, 0.80), uC * uC * 0.35, smoothstep(0.35, 0.95, length(p * vec2(1.0, 1.5)))); white = mix(white, vec3(0.62, 0.12, 0.14), smoothstep(0.020, 0.0, abs(fbm(p * vec2(3.0, 5.0) + 2.0) - 0.5)) * smoothstep(0.40, 0.75, abs(p.x)) * 0.65); put(o, white, fill(d) * k);
    float R = 0.40, fib = fbm(vec2(a * 6.0, r * 5.0)), fib2 = vn(vec2(a * 34.0, r * 7.0)); vec3 ir = mix(mix(uC, vec3(1.0, 0.95, 0.80), 0.35), uC * uC * 0.45, smoothstep(0.10, R, r + 0.10 * (fib - 0.5))); ir *= 0.62 + 0.70 * fib2 * fib + 0.25 * smoothstep(0.16, 0.10, r); ir = mix(ir, vec3(0.02), smoothstep(R - 0.05, R, r)); put(o, ir, fill(max(d, r - R)) * k); lit(o, uC, exp(-r * 5.0) * fill(d) * 0.45 * k);
    float sl = length(q * vec2(4.4 - 1.2 * part(0.5, 1.0), 1.0)) - 0.345; put(o, vec3(0.01, 0.0, 0.02), fill(max(d, sl * 0.35)) * k); put(o, vec3(1.0), fill(min(length(q - vec2(-0.13, -0.15)) - 0.042, length(q - vec2(0.10, 0.12)) - 0.016)) * fill(d) * 0.92 * k); put(o, vec3(0.0), smoothstep(-0.16, 0.0, up - p.y) * fill(d) * 0.62 * k); put(o, vec3(0.03, 0.02, 0.05), pen(d, 0.022) * k * step(abs(p.x), 0.90)); lit(o, uC, exp(-abs(d) * 24.0) * 0.40 * k * smoothstep(0.98, 0.84, abs(p.x)));
}
// Affiliations: paper charms stand in a ring and turn, their signs alight.
void s1(vec2 p, inout vec4 o)
{
    float k0 = part(0.0, 0.3); lit(o, uC, exp(-abs(length(p * vec2(1.0, 2.9) - vec2(0.0, 0.25)) - 0.88) * 7.0) * 0.34 * k0);
    for (float side = 0.0; side < 2.0; side++) for (float i = 0.0; i < 9.0; i++)
    {
        float a = i / 9.0 * 2.0 * PI + uTime * 0.32, z = sin(a), k = part(0.05 + 0.055 * i, 0.32 + 0.055 * i); if ((z > 0.0) != (side > 0.5)) continue; float sc = 0.80 + 0.26 * z, x = cos(a) * 0.86; vec2 c = vec2(x, 0.10 + 0.24 * z + 0.035 * sin(uTime * 1.1 + i * 2.0) + (1.0 - k) * 0.5), q = (p - c) / sc; float tw = max(abs(sin(a)), 0.16); q.x /= tw; q.x += 0.018 * sin(q.y * 9.0 + uTime * 1.7 + i); vec2 b = vec2(0.135, 0.33); float d = max(abs(q.x) - b.x, abs(q.y) - b.y) * tw * sc;
        vec3 pap = mix(vec3(0.96, 0.92, 0.80), vec3(0.70, 0.60, 0.44), fbm(q * 5.0 + i) * 0.8) * mix(0.42, 1.0, 0.5 + 0.5 * z); float h = h21(vec2(i, 3.0)), s1 = 9.0; for (float j = 0.0; j < 4.0; j++) { float y = -0.19 + 0.13 * j, h2 = h21(vec2(i, j + 5.0)); s1 = min(s1, seg(q, vec2(-0.075 * (0.5 + h2), y), vec2(0.075 * (0.5 + h2), y - 0.02))); s1 = min(s1, seg(q, vec2(0.05 * (h2 - 0.5), y), vec2(0.06 * (h - 0.5) * 2.0, y + 0.10))); } s1 = min(s1, abs(length(q - vec2(0.0, 0.255)) - 0.030)); float on = 0.55 + 0.45 * slow(0.14, i * 1.3);
        put(o, vec3(0.0), soft(d - 0.01, 0.035) * 0.4 * k); put(o, pap, fill(d) * k); put(o, vec3(0.55, 0.06, 0.07), pen(d + 0.018 * tw, 0.0035) * step(d, 0.0) * 0.8 * k); put(o, mix(vec3(0.16, 0.02, 0.04), vec3(0.62, 0.05, 0.05), on), smoothstep(0.017, 0.010, s1) * fill(d) * k); lit(o, uC, exp(-abs(d) * 20.0) * on * 0.35 * k * step(0.0, z));
    }
}
// World building: a gate stands in the mist, the moon behind it, and steps nobody has swept.
void s2(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.45), v = smoothstep(1.06, 0.60, length(p * vec2(0.98, 0.96))) * k; put(o, mix(vec3(0.025, 0.03, 0.075), mix(uC * uC * 0.55, vec3(0.10, 0.11, 0.18), 0.35), smoothstep(-1.0, 0.7, p.y)), v * 0.92); float m = length(p - vec2(0.0, -0.36)); put(o, mix(vec3(0.97, 0.94, 0.88), uC, 0.22) * (0.80 + 0.30 * fbm(p * 5.0 + 3.0)), fill(m - 0.42) * v * 0.96); lit(o, uC, exp(-max(m - 0.42, 0.0) * 5.0) * 0.38 * v);
    for (float s = -1.0; s < 2.0; s += 2.0) for (float i = 0.0; i < 3.0; i++) { float x = s * (0.72 + 0.16 * i), w = 0.030 + 0.006 * i; put(o, vec3(0.020, 0.022, 0.045) * (1.0 + i), fill(abs(p.x - x - 0.012 * sin(p.y * 7.0 + i)) - w) * v * 0.92); }
    vec2 q = p - vec2(0.0, 0.05); float post = abs(abs(q.x) - 0.47 - 0.045 * (q.y + 0.4)) - 0.050, d = max(post, max(-0.52 - q.y, q.y - 0.56)); float top = q.y + 0.60 + 0.10 * q.x * q.x * 1.3; d = min(d, max(abs(top) - 0.052, abs(q.x) - 0.78 + 0.25 * top)); float cap = max(abs(top + 0.085) - 0.034, abs(q.x) - 0.84 + 0.3 * top); d = min(d, min(box(q - vec2(0.0, -0.36), vec2(0.62, 0.038)), box(q - vec2(0.0, -0.46), vec2(0.045, 0.075))));
    vec3 red = mix(vec3(0.62, 0.10, 0.08), uC * 0.55, 0.22) * (0.62 + 0.55 * fbm(q * vec2(9.0, 3.0))); red = mix(red, vec3(0.06, 0.05, 0.08), smoothstep(0.42, 0.50, q.y) + 0.45 * smoothstep(-0.02, 0.05, abs(q.x) - 0.47 - 0.045 * (q.y + 0.4))); put(o, vec3(0.0), soft(min(d, cap) - 0.015, 0.05) * 0.45 * v); put(o, red, fill(d) * k); put(o, vec3(0.05, 0.045, 0.07), fill(cap) * k); lit(o, uC, pen(min(d, cap), 0.005) * 0.32 * k * smoothstep(0.2, -0.5, p.y));
    // The rope, its paper, and steps.
    float ry = -0.20 + 0.11 * (1.0 - pow(q.x / 0.45, 2.0)), rp = abs(q.y - ry) - 0.020; if (abs(q.x) < 0.45) { put(o, mix(vec3(0.55, 0.45, 0.30), vec3(0.90, 0.82, 0.62), 0.5 + 0.5 * sin(q.x * 90.0 + q.y * 60.0)), fill(rp) * k); float i = floor(q.x / 0.18 + 0.5); vec2 z = q - vec2(i * 0.18, ry + 0.09); z.x += 0.03 * (floor((z.y + 0.08) * 19.0) - 1.0) * 0.6 + 0.008 * sin(uTime * 1.6 + i); if (abs(i) < 2.5) put(o, vec3(0.95, 0.94, 0.92), fill(max(abs(z.x) - 0.026, abs(z.y) - 0.075)) * k * 0.95); }
    if (q.y > 0.50) { float st = (q.y - 0.50) * 9.0, f = fract(st); put(o, mix(vec3(0.24, 0.24, 0.31), vec3(0.06, 0.06, 0.10), smoothstep(0.0, 0.5, f)), smoothstep(0.52 + 0.35 * (q.y - 0.5), 0.50 + 0.35 * (q.y - 0.5), abs(q.x)) * v * 0.95); }
    float mi = fbm(vec2(p.x * 1.7 + uTime * 0.10, p.y * 5.0)), mi2 = fbm(vec2(p.x * 2.6 - uTime * 0.13, p.y * 7.0 + 4.0)); put(o, mix(vec3(0.72, 0.76, 0.86), uC, 0.35), (smoothstep(0.40, 0.75, mi) * smoothstep(0.05, 0.55, p.y) + smoothstep(0.52, 0.80, mi2) * 0.5) * v * 0.62);
}
// Magic & abilities: ghost fires, each with something like a face.
void s3(vec2 p, inout vec4 o)
{
    for (float i = 0.0; i < 6.0; i++)
    {
        float k = part(0.05 + 0.09 * i, 0.40 + 0.09 * i), a = i / 5.0 * 2.0 * PI + uTime * 0.22, S = i < 0.5 ? 0.62 : 0.27; vec2 c = i < 0.5 ? vec2(0.0, 0.10) : vec2(cos(a) * 0.80, sin(a) * 0.62 + 0.04) + 0.03 * vec2(sin(uTime + i * 2.0), cos(uTime * 1.2 + i)); vec2 q = (p - c) / S; if (length(q - vec2(0.0, -0.4)) > 1.9) continue; float up = clamp(-q.y, 0.0, 2.0); q.x += (0.16 * sin(q.y * 3.2 + uTime * 1.9 + i * 2.0) + 0.07 * sin(q.y * 7.0 + uTime * 2.7)) * smoothstep(0.1, 1.2, up); float w = up > 0.0 ? 0.62 * pow(max(1.0 - up / 1.55, 0.0), 0.75) : sqrt(max(0.3844 - q.y * q.y, 0.0)); float n = fbm(vec2(q.x * 3.0, q.y * 2.0 + uTime * 0.9 + i * 5.0)), d = (abs(q.x) - w * (0.86 + 0.32 * n)) * S * 0.8; d = max(d, (q.y - 0.62) * S);
        vec3 cc = i < 0.5 ? uC : mix(uC, vec3(0.62, 0.80, 1.0), 0.22 * mod(i, 3.0)); lit(o, cc, halo(d, 7.0) * 0.36 * k); put(o, cc * cc * 0.62, fill(d) * 0.86 * k); put(o, mix(cc, vec3(1.0), 0.18), smoothstep(-0.03 * S, -0.16 * S, d) * 0.88 * k); put(o, mix(cc, vec3(1.0), 0.80), smoothstep(-0.20 * S, -0.40 * S, d + 0.10 * S * (n - 0.5)) * 0.92 * k);
        vec2 f = q - vec2(0.05 * sin(uTime * 0.7 + i), 0.02); float eye = min(length((f - vec2(-0.20, -0.02)) * vec2(1.35, 0.85)), length((f - vec2(0.20, -0.02)) * vec2(1.35, 0.85))) - 0.085, mo = length((f - vec2(0.0, 0.27)) * vec2(1.0, 0.72)) - 0.070; put(o, cc * cc * 0.10, smoothstep(0.02, -0.02, min(eye, mo)) * part(0.35 + 0.08 * i, 0.65 + 0.06 * i) * 0.88);
    }
}
// Artifacts & relics: chains are drawn tight round a lock that should stay shut.
void chain(vec2 p, vec2 a, vec2 b, float k, inout vec4 o)
{
    vec2 e = normalize(b - a), q = vec2(dot(p - a, e), dot(p - a, vec2(-e.y, e.x))); float L = length(b - a), u = q.x / 0.115 + (1.0 - k) * 9.0, i = floor(u); q.x = (fract(u) - 0.5) * 0.115; float seen = step(0.0, dot(p - a, e)) * step(dot(p - a, e), L) * smoothstep(0.0, 0.2, k);
    float flat1 = mod(i, 2.0), d; if (flat1 < 0.5) { vec2 g = vec2(max(abs(q.x) - 0.036, 0.0), q.y); d = abs(length(g) - 0.036) - 0.0135; } else d = box(q, vec2(0.050, 0.0045)) - 0.010; vec3 m = mix(vec3(0.10, 0.10, 0.13), vec3(0.80, 0.80, 0.86), smoothstep(0.045, -0.05, q.y + 0.4 * q.x)) * (0.75 + 0.4 * vn(p * 60.0)); m = mix(m, vec3(0.42, 0.20, 0.12), smoothstep(0.55, 0.75, fbm(p * 11.0)) * 0.6); put(o, vec3(0.0), soft(d - 0.010, 0.028) * 0.45 * seen); put(o, m, fill(d) * seen);
}
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.60), g = part(0.5, 1.0), pull = 0.010 * sin(uTime * 1.7) * g; lit(o, uC, exp(-length(p * vec2(0.9, 1.0)) * 2.6) * 0.62 * g * (0.75 + 0.25 * slow(0.23, 0.0))); float ck = abs(fbm(p * 2.4 + 5.0) - 0.5); lit(o, mix(uC, vec3(1.0), 0.35), smoothstep(0.022, 0.0, ck) * smoothstep(0.95, 0.15, length(p)) * 0.75 * g);
    chain(p, vec2(-1.02, -0.72 + pull), vec2(1.02, 0.66 - pull), k, o); chain(p, vec2(1.02, -0.74 - pull), vec2(-1.02, 0.68 + pull), part(0.12, 0.66), o); chain(p, vec2(-1.05, 0.02 + pull), vec2(1.05, -0.04 - pull), part(0.2, 0.72), o);
    float kl = part(0.30, 0.62); vec2 q = rot(0.05 * sin(uTime * 1.7) * g) * (p - vec2(0.0, 0.26 - (1.0 - kl) * 0.4)); float bow = max(abs(length(vec2(q.x, min(q.y + 0.30, 0.0))) - 0.185) - 0.040, q.y + 0.05), body = box(q - vec2(0.0, 0.10), vec2(0.27, 0.235)) - 0.04; vec3 ir = mix(vec3(0.10, 0.095, 0.12), vec3(0.62, 0.60, 0.66), smoothstep(0.45, -0.45, q.y + 0.5 * q.x)) * (0.75 + 0.45 * fbm(q * 13.0)); ir = mix(ir, vec3(0.40, 0.19, 0.11), smoothstep(0.52, 0.75, fbm(q * 7.0 + 3.0)) * 0.65);
    put(o, vec3(0.0), soft(min(bow, body) - 0.02, 0.06) * 0.5 * kl); put(o, ir * 1.1, fill(bow) * kl); put(o, ir, fill(body) * kl); put(o, ir * 1.7 + 0.03, pen(body + 0.035, 0.007) * step(body, 0.0) * kl); vec2 r4 = abs(q - vec2(0.0, 0.10)) - vec2(0.225, 0.19); put(o, ir * 1.9, fill(length(r4) - 0.020) * kl); vec2 h = q - vec2(0.0, 0.06); float hole = min(length(h) - 0.056, max(abs(h.x) - 0.018 - 0.13 * h.y, max(-h.y, h.y - 0.17))); put(o, mix(uC, vec3(1.0, 0.95, 0.85), 0.55), fill(hole) * kl * (0.25 + 0.75 * g)); lit(o, uC, exp(-max(hole, 0.0) * 15.0) * 0.75 * g * kl);
}
// Titles & ranks: a crown nobody wears for long.
void s5(vec2 p, inout vec4 o)
{
    float k0 = part(0.0, 0.85); put(o, vec3(0.02, 0.015, 0.035), exp(-pow(length(p * vec2(0.85, 1.6)) / 0.62, 4.0)) * 0.62 * part(0.0, 0.4)); lit(o, uC, exp(-abs(length(p * vec2(1.0, 2.1)) - 0.78) * 6.0) * 0.36 * k0);
    for (float side = 0.0; side < 2.0; side++) for (float n = 0.0; n < 3.0; n++)
    {
        // Three briars wound round each other on a ring that lies nearly flat.
        vec2 e = p * vec2(1.0, 2.1); float a = atan(e.y, e.x), R = 0.78 + 0.062 * sin(a * 5.0 + n * 2.1), hy = 0.075 * cos(a * 5.0 + n * 2.1), far = step(sin(a), 0.0); e = (p - vec2(0.0, hy * 0.9)) * vec2(1.0, 2.1); a = atan(e.y, e.x); far = step(sin(a), 0.0); if (far > 0.5 == side > 0.5) continue; float ang = mod(a + PI * 0.5, 2.0 * PI), g = smoothstep(k0 * 6.6 - 0.02, k0 * 6.6 - 0.35, ang), sl = 1.0 / (0.48 + 0.52 * abs(cos(a))) , d = abs(length(e) - R) / mix(2.1, 1.0, abs(cos(a))) - 0.024;
        float m = 21.0, u = a * m / (2.0 * PI) + n * 0.33, i = floor(u + 0.5), ca = (i - n * 0.33) / m * 2.0 * PI, h = h21(vec2(i, n)), dir = h < 0.5 ? 1.0 : -1.0; vec2 c = vec2(cos(ca), sin(ca)) * R / vec2(1.0, 2.1) + vec2(0.0, hy * 0.9), tn = normalize(vec2(-sin(ca), cos(ca) / 2.1)), up = normalize(vec2(cos(ca) * 0.6, sin(ca) * 0.3 - 0.75 * (h < 0.7 ? 1.0 : -0.6))); float th = tri(p, c - tn * 0.026, c + tn * 0.026, c + up * (0.13 + 0.10 * h) + tn * 0.035 * dir); d = min(d, th);
        vec3 w = mix(vec3(0.07, 0.05, 0.07), mix(vec3(0.50, 0.38, 0.36), uC, 0.30), smoothstep(0.02, -0.03, d + 0.02 * sin(a * 60.0))) * mix(1.0, 0.45, far); put(o, vec3(0.0), soft(d - 0.010, 0.030) * 0.42 * g); put(o, w, fill(d) * g); lit(o, uC, pen(d, 0.004) * 0.45 * g * (1.0 - 0.6 * far)); if (h > 0.72) { vec2 t = p - c - up * (0.13 + 0.10 * h) - tn * 0.035 * dir; lit(o, mix(uC, vec3(1.0, 0.25, 0.25), 0.4), exp(-length(t) * 42.0) * 1.1 * g * (0.6 + 0.4 * slow(0.21, h * 40.0))); }
    }
}
// Phenomena: the sun goes out, slowly, from one side; what is left of it is red.
void s6(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.35), R = 0.50, r = length(p), a = atan(p.y, p.x); put(o, vec3(0.018, 0.012, 0.030), smoothstep(1.06, 0.55, r) * k * 0.88); vec3 red = mix(uC, vec3(0.98, 0.16, 0.10), 0.62), hot = mix(red, vec3(1.0, 0.90, 0.78), 0.55); float cv = part(0.10, 0.95); vec2 mc = vec2(1.02, -0.34) * (1.0 - cv); float mr = length(p - mc), st = fbm(vec2(a * 3.0, r * 2.2 - uTime * 0.10)), st2 = vn(vec2(a * 19.0, r * 1.6 - uTime * 0.07));
    lit(o, red, exp(-max(r - R, 0.0) * 5.2) * smoothstep(R - 0.05, R + 0.01, r) * (0.42 + 0.95 * st * (0.45 + 0.9 * st2)) * k * (0.45 + 0.55 * cv)); put(o, mix(hot, red * 0.85, smoothstep(0.15, R, r) * 0.7 + 0.3 * fbm(p * 7.0)), fill(r - R) * k); put(o, vec3(0.012, 0.008, 0.022) + 0.030 * fbm(p * 6.0) * uC, fill(mr - R * 1.012) * fill(r - R - 0.02) * k);
    lit(o, hot, exp(-abs(r - R) * 62.0) * (0.55 + 0.45 * cv) * k * (0.55 + 0.75 * st)); vec2 b = p - vec2(cos(2.45), sin(2.45)) * R; lit(o, hot, (exp(-length(b) * 13.0) * 0.95 + exp(-abs(b.y + b.x * 0.2) * 46.0) * exp(-abs(b.x) * 5.0) * 0.45) * smoothstep(0.65, 1.0, cv) * k);
    for (float i = 0.0; i < 7.0; i++) { float h = h21(vec2(i, 5.0)), t = uTime * (0.05 + 0.03 * h) + h; vec2 c = vec2(-1.0 + 2.0 * fract(t + i * 0.31), -0.62 + 0.42 * h + 0.10 * sin(t * 9.0 + i)), q = (p - c) / (0.055 + 0.03 * h); float fl = 0.30 * sin(uTime * 2.4 + i * 2.0), w = abs(q.y + fl * abs(q.x) * 1.4 - 0.35 * (1.0 - pow(abs(q.x) - 0.45, 2.0) * 3.0) * step(abs(q.x), 1.0) * 0.4) - 0.17 * (1.0 - abs(q.x)); put(o, vec3(0.01, 0.008, 0.02), fill(max(w, abs(q.x) - 1.0) * 0.06) * smoothstep(1.0, 0.75, length(c)) * k * 0.95); }
}
`}}}]);