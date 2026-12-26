"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["9766"],{98149(e,t,o){o.d(t,{default:()=>s});let s={id:"action",name:"Action",way:{x:[0,.02,.86,1.03,1.01,1,1],y:[0,.03,.72,.93,.955,.985,1.08],z:[0,60,190,40,24,14,0],s:[0,.02,.7,1,1.01,1.03,1.12],rx:[0,30,8,-7,-3,2,6],ry:[0,-20,-34,12,8,-8,-14],rz:[0,-7,-9,-3.2,-2.6,-2.2,-2]},shafts:.35,bloom:.9,stand:[[4,0,1.05,60],[6,-.25,1,60],[64,.95,1.15,40],[0,-.45,1,70],[0,0,1.12,60],[0,0,1,60],[58,.55,1.2,40]],letters:{bend:"vec2 bend(vec2 p) { float s = sign(p.y - p.x * uBig / uHalf.x * 0.55), k = 1.0 - smoothstep(-0.1, 1.05, uForge); return p - vec2(s * 0.10, s * 0.05) * uBig * 4.0 * k * (1.0 - k) ; }",front:"float front(vec2 p, float v) { return clamp(p.x / (2.0 * uHalf.x) + 0.5 + v * 0.55 + (h21(vec2(floor(v * 60.0), 3.0)) - 0.5) * 0.05, 0.0, 1.0); }",seam:"vec3 seam() { return mix(uC, vec3(1.0, 0.86, 0.62), 0.7); }",flank:"vec3 flank(float deep, float light) { return mix(vec3(0.34, 0.36, 0.42), vec3(0.05, 0.05, 0.07), deep) * (0.4 + light) + uC * 0.5 * exp(-deep * 9.0); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    float brush = vn(vec2(q.x * 3.0 + q.y * 2.0, q.y * 90.0)) * 0.6 + vn(vec2(q.x * 9.0, q.y * 170.0)) * 0.4, sky = smoothstep(0.35, -0.7, r.y);
    vec3 steel = mix(vec3(0.42, 0.45, 0.52), vec3(0.96, 0.97, 1.0), sky * 0.75 + brush * 0.28) * mix(1.06, 0.72, smoothstep(-0.05, 0.02, v + 0.05 * sin(q.x * 1.3)));
    // Nicks, and heat that still sits in the foot of it.
    float nick = smoothstep(0.80, 0.86, vn(q * vec2(7.0, 21.0))) * 0.35;
    steel = mix(steel, vec3(0.28, 0.29, 0.33), nick);
    steel = mix(steel, uC * 1.1 + 0.05, smoothstep(0.02, 0.36, v + 0.09 * (fbm(q * 5.0) - 0.5)) * 0.75);
    steel += edge * max(dot(n, normalize(vec3(-0.45, -0.80, 0.40))) - 0.25, 0.0) * 1.3;
    steel *= 1.0 - edge * 0.7 * clamp(dot(n, vec3(0.35, 0.85, 0.0)) * 1.5, 0.0, 1.0);
    return steel + vec3(0.55) * sheen(p, r) * (0.35 + edge);
}`},ribbon:{n:2,half:.3,tail:560,spin:.0031,lean:1.1,glsl:`vec4 silk(float s, float y, float j)
{
    float e = smoothstep(0.90, 0.80, y) * smoothstep(-1.0, 0.86, y), hair = 0.55 + 0.45 * vn(vec2(s * 2.0, y * 16.0 + j * 9.0)), f = pow(e, 2.6) * hair + exp(-pow((y - 0.80) / 0.07, 2.0));
    vec3 c = min(mix(uC, vec3(1.0), smoothstep(0.5, 0.95, y) * 0.8) * f, vec3(1.0));
    return vec4(c, max(c.r, max(c.g, c.b))) * 0.95;
}`},air:{n:90,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    float side = r.z * 2.0 - 1.0; vec2 dir = normalize(vec2(0.6 + r.w, (r.w - 0.62) * 1.5)) * (k.y < 0.5 ? -1.0 : 1.0);
    off = vec2(side * W * 0.5, side * 0.35) + dir * (0.8 + 2.4 * k.z) * way + vec2(0.0, 1.5) * a * a;
    vec2 v = dir * (0.8 + 2.4 * k.z) * (1.0 - a) * 1.7 + vec2(0.0, 3.0 * a);
    spin = -atan(v.y, v.x); size *= 1.7; z *= 0.35;
}`,mote:`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    d = length(vec2(q.x * 0.95, q.y * (5.0 + 4.0 * seed) * (1.0 - 0.4 * q.x)));
    col = mix(vec3(1.0, 0.72, 0.36), uC, 0.35 + 0.4 * seed);
}`},scenes:`
// Races & beings: claws have torn the air open; something breathes light behind it.
void s0(vec2 p, inout vec4 o)
{
    vec2 q = rot(-0.42) * p; float glow = fbm(p * 2.2 + vec2(0.0, uTime * 0.12));
    for (float i = 0.0; i < 4.0; i++)
    {
        float k = part(0.05 + i * 0.09, 0.50 + i * 0.09), x0 = (i - 1.5) * 0.40, len = 0.92 - 0.13 * abs(i - 1.4), y0 = 0.10 * (i - 1.5);
        float y = (q.y - y0) / len, x = q.x - x0 - 0.10 * y * y - 0.022 * (fbm(vec2(q.y * 9.0, i * 7.0)) - 0.5) * 3.0;
        // It opens from its top down.
        float open = smoothstep(-1.05, -0.65, y) * smoothstep(k * 2.4 - 1.2, k * 2.4 - 1.75, y), w = 0.115 * open * sqrt(max(1.0 - y * y, 0.0)) * (0.85 + 0.3 * vn(vec2(q.y * 14.0, i)));
        float d = abs(x) - w;
        // Torn lips, curled toward us, then what is behind.
        put(o, mix(vec3(0.10, 0.10, 0.13), vec3(0.46, 0.46, 0.52), smoothstep(0.045, 0.0, d) * (x < 0.0 ? 1.0 : 0.35)), fill(d - 0.030 * open) * open * 0.95);
        vec3 deep = mix(uC * uC * 0.35, mix(uC, vec3(1.0), 0.45), smoothstep(0.30, 0.75, glow) * (1.0 - 0.5 * abs(y)));
        put(o, deep, fill(d) * open);
        lit(o, uC, halo(d, 15.0) * 0.45 * open * step(0.0, d));
    }
}
// Affiliations: a war banner drops open on its pole and moves in the wind.
void s1(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.62), top = -0.88, len = 1.62 * k, X = 0.66;
    float wave = sin(p.y * 4.2 - uTime * 2.1) * 0.035 * (p.y - top) + sin(p.x * 5.0 + uTime * 1.6 + p.y * 2.0) * 0.022;
    vec2 q = vec2(p.x + wave, p.y + sin(p.x * 4.0 - uTime * 1.8) * 0.02 * k);
    float y = (q.y - top) / 1.62, tails = 0.16 * (1.0 - abs(abs(q.x / X) - 0.5) * 2.0), torn = 0.03 * (fbm(vec2(q.x * 11.0, 2.0)) - 0.5);
    float d = max(abs(q.x) - X, max(top - q.y, q.y - (top + len) - (tails + torn) * k));
    float fold = 0.5 + 0.5 * sin(q.x * 9.0 + sin(q.y * 3.0 - uTime * 1.4) * 1.3), weave = 0.93 + 0.07 * vn(q * vec2(160.0, 120.0));
    vec3 cloth = mix(uC * uC * 0.16, uC * uC * 0.80, 0.30 + 0.55 * fold) * weave;
    float trim = pen(d + 0.055, 0.014) + pen(d + 0.085, 0.005);
    // Its sign: a spear head between two wings of strokes (no emblem of anybody's).
    vec2 e = q - vec2(0.0, -0.48); float sig = min(tri(e, vec2(0.0, -0.26), vec2(-0.075, 0.05), vec2(0.075, 0.05)), box(e - vec2(0.0, 0.14), vec2(0.016, 0.10)));
    for (float i = 0.0; i < 3.0; i++) { vec2 a = vec2(abs(e.x), e.y) - vec2(0.12, 0.07 - i * 0.085); sig = min(sig, seg(a, vec2(0.0), vec2(0.20 - i * 0.03, -0.12)) - 0.018 * (1.0 - along(a, vec2(0.0), vec2(0.2 - i * 0.03, -0.12)) * 0.7)); }
    vec3 gold = mix(vec3(0.98, 0.90, 0.66), uC, 0.35) * (0.62 + 0.45 * fold);
    put(o, vec3(0.0), soft(d - 0.03, 0.06) * 0.35 * k);
    put(o, cloth, fill(d));
    put(o, gold, fill(d) * max(trim, fill(sig)) * smoothstep(0.35, 0.7, k));
    float pole = box(p - vec2(0.0, top - 0.02), vec2(0.80 * part(0.0, 0.25), 0.020));
    put(o, mix(vec3(0.20, 0.14, 0.10), vec3(0.86, 0.74, 0.58), smoothstep(0.02, -0.03, p.y - top + 0.02)), fill(pole));
    put(o, gold, fill(min(length(p - vec2(-0.82, top - 0.02)), length(p - vec2(0.82, top - 0.02))) - 0.035) * part(0.05, 0.3));
}
// World building: the ground breaks into slabs round the word, light in the cracks.
void s2(vec2 p, inout vec4 o)
{
    float r = length(p), k = part(0.0, 0.75), reach = k * 1.35 - r;
    vec2 g = p * 3.4, i0 = floor(g), f = fract(g); float d1 = 9.0, d2 = 9.0; vec2 id = vec2(0.0), c1 = vec2(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o2 = vec2(float(x), float(y)), h = vec2(h21(i0 + o2), h21(i0 + o2 + 17.0)); float d = length(o2 + 0.15 + 0.7 * h - f); if (d < d1) { d2 = d1; d1 = d; id = i0 + o2; c1 = o2 + 0.15 + 0.7 * h - f; } else d2 = min(d2, d); }
    float crack = (d2 - d1) * 0.5, tilt = h21(id + 5.0), up = smoothstep(0.0, 0.5, reach), wide = (0.035 + 0.05 * tilt) * up * smoothstep(1.2, 0.2, r) + 0.004;
    vec3 stone = mix(vec3(0.17, 0.17, 0.20), vec3(0.50, 0.50, 0.55), fbm(p * 7.0 + tilt * 9.0)) * (0.65 + 0.55 * clamp(dot(normalize(c1 + 1e-4), vec2(0.5, 0.85)) * up + 0.3, 0.0, 1.0) * (0.4 + tilt));
    float slab = smoothstep(wide - 0.012, wide + 0.012, crack), seen = smoothstep(0.0, 0.12, reach) * smoothstep(1.18, 0.75, r + 0.18 * (fbm(p * 4.0) - 0.5));
    put(o, stone, slab * seen * 0.93);
    put(o, stone * 1.5 + 0.08, slab * seen * smoothstep(wide + 0.045, wide + 0.012, crack) * 0.6);
    vec3 heat = mix(uC * uC, mix(uC, vec3(1.0), 0.55), smoothstep(wide, 0.0, crack));
    put(o, heat, (1.0 - slab) * seen);
    lit(o, uC, exp(-max(crack - wide, 0.0) * 26.0) * seen * 0.42);
}
// Magic & abilities: an aura that climbs, and stones that lift off in it.
void s3(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.7), y = 0.84 - p.y, lean = 0.06 * sin(uTime * 0.8 + y * 2.0), h = clamp(y / 1.85, 0.0, 1.0);
    // It licks upward: the whole field is carried up and swayed, wide at the foot, in tongues at the top.
    vec2 q = vec2(p.x - lean, p.y); q.x += 0.16 * h * sin(p.y * 5.0 + uTime * 2.2) + 0.10 * h * sin(p.y * 11.0 + uTime * 3.1 + p.x * 3.0);
    float n = fbm(vec2(q.x * 3.2, p.y * 1.7 + uTime * 1.35)), n2 = fbm(vec2(q.x * 7.0 + 4.0, p.y * 3.0 + uTime * 2.1)), rise = k * 2.15;
    float w = mix(0.86, 0.10, pow(h, 0.75)), edge = abs(q.x) / w + (n - 0.5) * 1.9 * (0.35 + h) + (n2 - 0.5) * 0.8, up = smoothstep(rise, rise - 0.5, y + 0.9 * n) * smoothstep(-0.02, 0.08, y);
    float body = smoothstep(1.06, 0.92, edge) * up, mid = smoothstep(0.80, 0.55, edge) * up, core = smoothstep(0.48, 0.10, edge) * up;
    put(o, uC * uC * 0.55, body * 0.88);
    put(o, uC, mid * 0.90);
    put(o, mix(uC, vec3(1.0), 0.72), core * 0.92 * (1.0 - 0.5 * h));
    lit(o, uC, smoothstep(1.7, 0.95, edge) * up * 0.45 * (1.0 - body));
    for (float i = 0.0; i < 9.0; i++)
    {
        float a = h21(vec2(i, 3.0)), b = h21(vec2(i, 8.0)), t = fract(uTime * (0.10 + 0.05 * a) + b), s = (0.030 + 0.045 * a) * smoothstep(0.0, 0.2, t) * smoothstep(1.0, 0.75, t) * k;
        vec2 q = rot(uTime * (a - 0.5) * 1.4 + i) * (p - vec2((b * 2.0 - 1.0) * 0.72, 0.78 - t * 1.45));
        float d = max(box(q, vec2(s, s * 0.7)), abs(q.x * 0.7 + q.y) - s * 0.9);
        put(o, mix(vec3(0.12, 0.12, 0.15), vec3(0.62, 0.62, 0.68), smoothstep(-s, s, -q.y + q.x * 0.4)), fill(d) * 0.95); lit(o, uC, pen(d, 0.004) * 0.6 * step(0.005, s));
    }
    lit(o, uC, exp(-pow((y - 0.02) / 0.05, 2.0)) * smoothstep(1.0 * k, 0.1, abs(p.x)) * 0.8);
}
// Artifacts & relics: two blades come in from both sides and cross behind the word.
void blade(vec2 p, float side, inout vec4 o)
{
    float k = part(0.04, 0.62); vec2 q = rot(side * 0.72) * vec2(p.x, p.y); q.y += (1.0 - k) * 1.9; q.x -= side * 0.03;
    // Up is its point.
    float w = 0.060 * smoothstep(-1.10, -0.80, q.y) + 0.004, bend = 0.05 * (q.y + 0.2) * (q.y + 0.2) * side, x = q.x - bend, d = max(abs(x) - w, max(-1.12 - q.y, q.y - 0.52));
    float ridge = smoothstep(-0.004, 0.004, x * side + 0.012), temper = smoothstep(0.0, 0.012, x * side + 0.030 + 0.010 * sin(q.y * 23.0) + 0.006 * vn(vec2(q.y * 60.0, 1.0)));
    float gleam = exp(-pow((q.y + 1.3 - 2.2 * part(0.45, 1.0)) / 0.16, 2.0));
    vec3 steel = mix(vec3(0.80, 0.84, 0.92), vec3(0.34, 0.37, 0.45), ridge) + (1.0 - temper) * 0.22 + gleam * 0.5; steel = mix(steel, steel * (uC + 0.25), 0.35);
    put(o, vec3(0.0), soft(d - 0.012, 0.035) * 0.45 * k); put(o, steel, fill(d));
    float guard = box(q - vec2(0.0, 0.55), vec2(0.15, 0.024)) - 0.012, grip = box(q - vec2(0.0, 0.82), vec2(0.034, 0.25)) - 0.008, wrap = abs(fract((q.y + abs(q.x) * 0.9) * 11.0) - 0.5);
    put(o, mix(vec3(0.07, 0.07, 0.10), mix(uC, vec3(0.9), 0.2) * 0.75, smoothstep(0.16, 0.30, wrap)), fill(grip));
    put(o, mix(vec3(0.35, 0.25, 0.12), vec3(0.98, 0.84, 0.56), smoothstep(0.02, -0.02, q.y - 0.55 + 0.02 * sin(q.x * 40.0))), fill(guard));
}
void s4(vec2 p, inout vec4 o)
{
    blade(p, 1.0, o); blade(p, -1.0, o);
    // Where they meet, a slow ring of light.
    float k = part(0.45, 0.95), r = length(p + vec2(0.0, 0.16)); lit(o, mix(uC, vec3(1.0), 0.4), exp(-pow((r - 0.85 * k) / 0.03, 2.0)) * (1.0 - k) * 1.6 + exp(-r * r * 9.0) * 0.35 * part(0.35, 0.7));
}
// Titles & ranks: chevrons of steel drop into place one over the other, a star on top.
void s5(vec2 p, inout vec4 o)
{
    for (float i = 0.0; i < 4.0; i++)
    {
        float k = part(0.05 + i * 0.14, 0.40 + i * 0.14); vec2 q = p - vec2(0.0, 0.62 - i * 0.31 - (1.0 - k) * 0.40);
        // A V, its arms cut upright.
        float y = q.y + abs(q.x) * 0.52 - 0.26, w = 0.86, d = max(abs(y) - 0.088, abs(q.x) - w), up = smoothstep(0.05, -0.09, y);
        float bev = smoothstep(0.0, -0.026, d); vec3 m = mix(uC * uC * 0.38, mix(uC, vec3(1.0), 0.42), up * 0.85 * (0.75 + 0.3 * vn(vec2(q.x * 4.0, q.y * 90.0))));
        m = mix(mix(vec3(1.0, 0.96, 0.86), vec3(0.16, 0.10, 0.06), smoothstep(-0.05, 0.05, y)), m, bev);
        put(o, vec3(0.0), soft(d - 0.02, 0.05) * 0.5 * k); put(o, m, fill(d) * k);
    }
    float k = part(0.62, 0.95), d = starry(p - vec2(0.0, -0.62 - (1.0 - k) * 0.25), 5.0, 0.30, 0.42); vec2 q = p - vec2(0.0, -0.62);
    float face = 0.5 + 0.5 * sin(atan(q.x, -q.y) * 5.0 * 2.0 + PI * 0.5) * 0.9; put(o, vec3(0.0), soft(d - 0.02, 0.05) * 0.5 * k); put(o, mix(uC * 0.62, mix(uC, vec3(1.0), 0.75), face), fill(d) * k); lit(o, uC, halo(d, 12.0) * 0.4 * k);
}
// Phenomena: a shock wave goes through the cloud and leaves it open.
void s6(vec2 p, inout vec4 o)
{
    float r = length(p), a = atan(p.y, p.x), k = part(0.0, 0.9), R = 1.02 * k;
    float n = fbm(vec2(a * 2.6, r * 3.0 - uTime * 0.25)) * 0.6 + fbm(p * 5.0 + uTime * 0.1) * 0.4, wall = R + 0.10 * (n - 0.5);
    float cloud = smoothstep(wall - 0.05, wall + 0.05, r) * smoothstep(wall + 0.36, wall + 0.02, r) * (0.35 + 0.9 * n);
    vec3 dust = mix(vec3(0.20, 0.20, 0.26), mix(uC, vec3(1.0), 0.55), smoothstep(0.35, 0.8, n) * smoothstep(wall + 0.30, wall, r));
    put(o, dust, cloud * 0.92 * smoothstep(0.0, 0.2, k));
    lit(o, mix(uC, vec3(1.0), 0.55), exp(-pow((r - wall + 0.03) / 0.020, 2.0)) * 0.95 * smoothstep(0.05, 0.25, k));
    // Streaks it drew over the ground, and a second, fainter ring.
    float ray = smoothstep(0.62, 0.95, vn(vec2(a * 23.0, 4.0))) * smoothstep(R, R - 0.55, r) * smoothstep(0.18, 0.5, r); lit(o, uC, ray * 0.34);
    lit(o, uC, exp(-pow((r - R * 0.62) / 0.012, 2.0)) * 0.45 * part(0.35, 0.8));
}
`}}}]);