"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["28525"],{10812(e,t,o){o.d(t,{default:()=>c});let c={id:"comedy",name:"Comedy",way:{x:[0,.1,.55,.9,1.02,1,1],y:[0,.42,.34,1.05,.93,.985,1.06],z:[0,40,60,90,30,14,0],s:[0,.3,.52,1.1,.97,1.02,1.12],rx:[0,-10,12,-10,6,-2,-6],ry:[0,14,-16,12,-8,7,-10],rz:[0,-14,12,-8,4,-2.5,3]},shafts:.15,bloom:.55,stand:[[0,-.05,1.05,60],[0,-.35,1.2,60],[10,.15,1.12,60],[0,0,1,60],[4,.1,1,60],[6,-1.15,1,60],[0,0,1.18,70]],letters:{bend:"vec2 bend(vec2 p) { return p - vec2(0.0, uBig * 0.045 * sin(p.x / uBig * 2.6 - uForge * 9.0) * (1.0 - 0.6 * uForge)); }",front:"float front(vec2 p, float v) { return p.x / (2.0 * uHalf.x) + 0.5 + 0.10 * sin(v * 9.0 + p.x / uBig * 3.0); }",seam:"vec3 seam() { return vec3(1.0, 0.97, 0.90) * 0.6; }",rim:"vec4 rim() { return vec4(uC * uC * 0.16, 0.92); }",flank:"vec3 flank(float deep, float light) { return mix(uC * 0.72, uC * uC * 0.30, deep) * (0.7 + 0.5 * light); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    // Striped like a stick of rock, under a thick clear glaze.
    float s = abs(fract((q.x + q.y * 0.55) * 1.55) - 0.5) * 2.0, stripe = smoothstep(0.44, 0.50, s);
    vec3 c = mix(mix(vec3(1.0), uC, 0.30), mix(uC, uC * uC, 0.45), stripe);
    c *= mix(1.06, 0.74, smoothstep(-0.30, 0.38, v)) * (1.0 - 0.30 * edge * clamp(dot(n, vec3(0.3, 0.9, 0.0)), 0.0, 1.0));
    // The glaze: a clear bright band over the upper half, a soft one along the foot.
    c = mix(c, vec3(1.0), smoothstep(-0.05, -0.12, v + 0.03 * sin(q.x * 2.0)) * smoothstep(-0.34, -0.20, v) * 0.55 * (1.0 - edge * 0.4));
    c += vec3(0.30) * smoothstep(0.14, 0.24, v) * smoothstep(0.34, 0.26, v) * 0.35;
    return c + vec3(0.55) * sheen(p, r) * edge;
}`},ribbon:{n:2,half:.15,tail:1e3,spin:.0024,lean:.75,glsl:`vec4 silk(float s, float y, float j)
{
    float turn = cos(s * 13.0 + j * 2.1), w = max(abs(turn), 0.10) * 0.72, d = abs(y) - w;
    vec3 a = j < 0.5 ? uC : mix(uC.gbr, vec3(1.0), 0.15), b = mix(a, vec3(1.0), step(0.5, fract(s * 26.0 + y * 0.6)) * 0.75);
    vec3 c = (turn > 0.0 ? a : b) * (0.62 + 0.40 * abs(turn));
    return vec4(c, 1.0) * smoothstep(0.06, -0.06, d) * smoothstep(1.0, 0.80, s);
}`},air:{n:84,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    float dir = (r.z - 0.5) * 2.4; off = vec2(dir * (W * 0.45 + 1.3 * way) + 0.12 * sin(a * 9.0 + r.w * 6.28), 0.2 - (1.7 + 1.6 * k.z) * way + 2.6 * a * a);
    size *= 1.75; z *= 0.6; spin = r.w * 6.28 + a * 5.0 * (k.y - 0.5);
}`,mote:`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    solid = 1.0; float t = sin(uTime * (1.6 + 2.0 * seed) + seed * 40.0), sq = max(abs(q.x) * 1.45, abs(q.y) / max(abs(t), 0.12) * 1.15);
    d = seed < 0.5 ? sq : seed < 0.8 ? length(vec2(q.x, q.y / max(abs(t), 0.12))) * 1.2 : abs(abs(q.y + 0.35 * sin(q.x * 5.0)) - 0.0) * 4.0 + smoothstep(0.7, 1.0, abs(q.x)) * 2.0;
    float h = fract(seed * 7.3); col = (h < 0.3 ? uC : h < 0.55 ? vec3(1.0, 0.97, 0.90) : h < 0.8 ? mix(uC.gbr, vec3(1.0), 0.2) : mix(uC.brg, vec3(1.0), 0.2)) * (0.72 + 0.30 * abs(t));
}`},scenes:`
vec3 inkOf(vec3 c) { return c * c * 0.16; }
// A flat shape as in a cut-out: fill, a lighter edge above, an outline.
void cut(vec2 p, float d, vec3 c, float k, inout vec4 o)
{
    put(o, vec3(0.0), soft(d - 0.03, 0.06) * 0.35 * k); put(o, inkOf(c), fill(d - 0.022) * k); put(o, c, fill(d) * k);
}
// Races & beings: something round has come to look, and blinks.
void s0(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.55), hop = 1.0 - k, bob = 0.018 * sin(uTime * 2.3); vec2 q = p - vec2(0.0, -0.17 + hop * 1.1 + bob); q.y /= 1.0 + 0.10 * sin(k * PI * 2.0) * hop; q.x *= 1.0 + 0.02 * sin(uTime * 2.3);
    vec3 fur = mix(uC, vec3(1.0), 0.18);
    for (float s = -1.0; s < 2.0; s += 2.0) { vec2 e = rot(s * (0.42 + 0.07 * sin(uTime * 1.7 + s))) * (q - vec2(s * 0.40, -0.63)); float d = length(e * vec2(1.7, 1.0)) - 0.21; cut(q, d, fur, k, o); put(o, mix(vec3(1.0, 0.70, 0.72), uC, 0.2), fill(length((e - vec2(0.0, 0.02)) * vec2(1.7, 1.0)) - 0.13) * k); }
    float body = length(q * vec2(0.94, 1.0) - vec2(0.0, -0.12)) - 0.70 - 0.012 * sin(atan(q.y + 0.12, q.x) * 26.0); cut(q, body, fur * mix(1.05, 0.78, smoothstep(-0.7, 0.5, q.y - q.x * 0.2)), k, o);
    put(o, mix(vec3(1.0, 0.99, 0.95), fur, 0.10), fill(length((q - vec2(0.0, 0.26)) * vec2(0.85, 1.0)) - 0.46) * fill(body + 0.02) * k);
    // Eyes that look to one side, then the other; a blink takes a third of a second.
    float b = fract(uTime * 0.31 + 0.15), lid = smoothstep(0.0, 0.055, b) * smoothstep(0.13, 0.075, b), look = 0.045 * sin(uTime * 0.9);
    for (float s = -1.0; s < 2.0; s += 2.0)
    {
        vec2 e = q - vec2(s * 0.25, -0.30); float open = max(1.0 - lid, 0.08), d = length(e * vec2(1.0, 1.0 / open)) * min(open + 0.25, 1.0) - 0.125 * min(open + 0.25, 1.0);
        put(o, inkOf(uC), fill(d - 0.016) * k); put(o, vec3(1.0), fill(d) * k); vec2 u = e - vec2(look, 0.015); put(o, vec3(0.07, 0.06, 0.10), fill(length(u) - 0.082) * fill(d) * k); put(o, vec3(1.0), fill(min(length(u - vec2(-0.028, -0.032)) - 0.026, length(u - vec2(0.030, 0.030)) - 0.012)) * fill(d) * k);
        put(o, vec3(1.0, 0.52, 0.55), smoothstep(0.11, 0.03, length((q - vec2(s * 0.40, -0.11)) * vec2(0.8, 1.3))) * 0.65 * k);
    }
    vec2 m = q - vec2(0.0, -0.17); put(o, inkOf(uC), fill(min(length(m * vec2(0.9, 1.3)) - 0.035, abs(length(vec2(abs(m.x) - 0.055, m.y - 0.045)) - 0.055) + step(m.y, 0.045) * 9.0 - 0.009)) * k);
}
// Affiliations: bunting is strung up, two rows, and swings.
void s1(vec2 p, inout vec4 o)
{
    for (float r = 0.0; r < 2.0; r++)
    {
        float k = part(0.05 + 0.20 * r, 0.55 + 0.20 * r), sag = 0.34 + 0.05 * sin(uTime * 1.1 + r), y0 = -0.62 + r * 0.72, dir = r < 0.5 ? 1.0 : -1.0, L = 1.15;
        float rope = y0 + sag * (1.0 - p.x * p.x / (L * L)) - 0.04, reach = (k * 2.0 - 1.0) * L * dir, seen = r < 0.5 ? step(p.x, reach) : step(reach, p.x);
        put(o, mix(vec3(0.40, 0.28, 0.20), uC, 0.15), pen((p.y - rope) / sqrt(1.0 + pow(2.0 * sag * p.x / (L * L), 2.0)), 0.010) * seen * step(abs(p.x), L));
        float N = 4.0, i = floor(p.x * N) , cx = (i + 0.5) / N; if (abs(cx) > 1.05) continue;
        float at = r < 0.5 ? (cx / L + 1.0) * 0.5 : (1.0 - cx / L) * 0.5, kk = smoothstep(at, at + 0.12, k * 1.12), hy = y0 + sag * (1.0 - cx * cx / (L * L)) - 0.04, slope = -2.0 * sag * cx / (L * L);
        vec2 q = rot(-slope * 0.9 + 0.13 * sin(uTime * 1.9 + i * 0.9 + r * 2.0) + (1.0 - kk) * 1.4) * (p - vec2(cx, hy)); float h = 0.33, d = max(abs(q.x) - 0.108 * (1.0 - q.y / h * 0.98), max(-q.y, q.y - h)) * 0.96;
        float pick2 = mod(i + r * 2.0 + 12.0, 4.0); vec3 c = pick2 < 0.5 ? uC : pick2 < 1.5 ? vec3(1.0, 0.98, 0.93) : pick2 < 2.5 ? mix(uC.gbr, vec3(1.0), 0.12) : mix(uC, uC * uC, 0.7);
        float dots = pick2 < 0.5 ? smoothstep(0.20, 0.12, length(fract(q * 15.0) - 0.5)) : pick2 > 1.5 && pick2 < 2.5 ? step(0.5, fract(q.y * 12.0)) * 0.6 : 0.0; c = mix(c, vec3(1.0), dots * 0.8) * (0.88 + 0.16 * sin(q.x * 14.0 + uTime));
        put(o, vec3(0.0), soft(d - 0.01, 0.04) * 0.30 * kk); put(o, inkOf(c), fill(d - 0.010) * kk); put(o, c, fill(d) * kk);
    }
}
// World building: a town of paper stands up as the page is opened.
void house(vec2 p, vec2 at, vec2 b, float k, float kind, vec3 c, inout vec4 o)
{
    vec2 q = p - at; q.y /= max(k, 0.02); if (k < 0.02) return;
    float wall = box(q + vec2(0.0, b.y), b), roof = kind < 0.5 ? tri(q, vec2(-b.x - 0.05, -2.0 * b.y), vec2(b.x + 0.05, -2.0 * b.y), vec2(0.0, -2.0 * b.y - 0.24)) : kind < 1.5 ? max(length(q - vec2(0.0, -2.0 * b.y)) - b.x - 0.02, q.y + 2.0 * b.y) : box(q + vec2(0.0, 2.0 * b.y + 0.03), vec2(b.x + 0.04, 0.03));
    float shade = mix(0.55, 1.0, k); vec3 r = mix(uC.gbr, uC, 0.35) * 0.92;
    put(o, vec3(0.0), soft(min(wall, roof) - 0.02, 0.05) * 0.40); put(o, vec3(1.0), fill(min(wall, roof) - 0.014) * 0.96); put(o, c * shade * mix(1.0, 0.82, smoothstep(-0.2 - b.y, 0.0, q.y)), fill(wall)); put(o, r * shade, fill(roof));
    vec2 g = vec2(abs(q.x) - b.x * 0.45, mod(q.y + 0.13, 0.20) - 0.10); float win = box(g, vec2(0.036, 0.048)); if (q.y < -0.16 && q.y > -2.0 * b.y + 0.06) put(o, mix(vec3(1.0, 0.92, 0.62), vec3(1.0), 0.2), fill(win) * k);
    put(o, inkOf(c) * 1.8, fill(box(q + vec2(0.0, 0.055), vec2(0.035, 0.055))) * k);
}
void s2(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.3), pg = box(p - vec2(0.0, 0.56), vec2(0.94 * k, 0.20)) - 0.02; vec3 cream = vec3(0.99, 0.96, 0.88);
    float cl = part(0.55, 0.95); for (float i = 0.0; i < 3.0; i++) { vec2 q = p - vec2(-0.72 + i * 0.70 + 0.03 * sin(uTime * 0.8 + i * 2.0), -0.80 + 0.16 * mod(i, 2.0) + (1.0 - cl) * 0.5); float d = min(min(length(q) - 0.11, length(q - vec2(0.13, 0.02)) - 0.085), min(length(q + vec2(0.13, -0.02)) - 0.08, box(q - vec2(0.0, 0.06), vec2(0.15, 0.035)))); put(o, mix(uC, vec3(0.6), 0.3), pen(p.x - (-0.72 + i * 0.70), 0.004) * step(q.y, 1.0) * step(0.0, q.y) * cl * 0.5); put(o, vec3(0.0), soft(d - 0.02, 0.04) * 0.25 * cl); put(o, vec3(1.0), fill(d) * cl); }
    house(p, vec2(-0.40, 0.44), vec2(0.17, 0.40), part(0.22, 0.52), 0.0, mix(uC, vec3(1.0), 0.45), o); house(p, vec2(0.10, 0.44), vec2(0.15, 0.52), part(0.27, 0.57), 1.0, mix(uC, vec3(1.0), 0.70), o); house(p, vec2(0.58, 0.44), vec2(0.18, 0.36), part(0.32, 0.62), 2.0, mix(uC, vec3(1.0), 0.40), o);
    put(o, vec3(0.0), soft(pg - 0.02, 0.06) * 0.45 * k); put(o, cream * mix(1.0, 0.80, smoothstep(0.05, 0.0, abs(p.x))) * mix(0.86, 1.0, smoothstep(0.36, 0.76, p.y)), fill(pg) * k);
    house(p, vec2(-0.74, 0.58), vec2(0.17, 0.24), part(0.42, 0.72), 2.0, mix(uC.gbr, vec3(1.0), 0.55), o); house(p, vec2(-0.12, 0.60), vec2(0.16, 0.20), part(0.47, 0.77), 0.0, cream, o); house(p, vec2(0.36, 0.60), vec2(0.15, 0.24), part(0.52, 0.82), 0.0, mix(uC, vec3(1.0), 0.25), o); house(p, vec2(0.78, 0.58), vec2(0.13, 0.28), part(0.57, 0.87), 1.0, mix(uC.brg, vec3(1.0), 0.55), o);
}
// Magic & abilities: a lollipop swirl turns, stars go round it.
void s3(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.55), r = length(p), a = atan(p.y, p.x), R = 0.80 * k * (1.0 + 0.10 * sin(k * PI) ), d = r - R;
    put(o, vec3(0.0), soft(d - 0.03, 0.07) * 0.4 * k); put(o, inkOf(uC), fill(d - 0.025) * k);
    float s = fract((a / (2.0 * PI)) * 3.0 + pow(r, 0.8) * 1.9 - uTime * 0.16 - (1.0 - k) * 2.0), e = abs(s - 0.5) * 2.0, w = smoothstep(0.47, 0.53, e);
    vec3 c = mix(mix(uC, vec3(1.0), 0.05), vec3(1.0, 0.98, 0.95), w); c *= 0.80 + 0.26 * smoothstep(0.0, 0.5, abs(e - 0.5)); c *= mix(1.05, 0.70, smoothstep(0.55, 1.0, r / max(R, 0.01)) * (0.5 + 0.5 * dot(p, vec2(0.4, 0.9)) / max(r, 0.01)));
    put(o, c, fill(d) * k); lit(o, vec3(1.0), smoothstep(0.06, 0.0, abs(r - R * 0.86)) * smoothstep(-0.2, -0.9, dot(p, vec2(0.5, 0.85)) / max(r, 0.01)) * 0.75 * k);
    for (float i = 0.0; i < 7.0; i++)
    {
        float ks = part(0.35 + 0.06 * i, 0.60 + 0.06 * i), t = i / 7.0 * 2.0 * PI + uTime * 0.35; vec2 q = rot(0.3 * sin(uTime * 0.9 + i)) * (p - vec2(cos(t), sin(t)) * (0.98 + 0.05 * sin(uTime * 1.3 + i * 2.0)) * mix(0.5, 1.0, ks)); float sd = starry(q, 5.0, 0.13 * ks, 0.56) - 0.012;
        cut(q, sd, mod(i, 2.0) < 0.5 ? vec3(1.0, 0.98, 0.90) : mix(uC.gbr, vec3(1.0), 0.15), ks, o);
    }
}
// Artifacts & relics: a jack-in-the-box: the lid is open, the spring still sways.
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.25), up = part(0.22, 0.60), sw = (0.16 * exp(-uTime * 0.6) + 0.035) * sin(uTime * 3.2), H = mix(0.05, 0.98, up) * (1.0 + 0.08 * sin(uTime * 4.0) * exp(-uTime * 0.7)), Y = 0.30;
    // The lid, thrown back.
    vec2 L = rot(0.95 * up) * (p - vec2(-0.45, Y)); float lid = box(L - vec2(0.45, -0.035), vec2(0.47, 0.035)) - 0.012; cut(p, lid, mix(uC, uC * uC, 0.5), k, o);
    // The spring: each turn an ellipse seen from a little above.
    float yy = clamp((Y - p.y) / H, 0.0, 1.0), cx = sw * yy * yy * 1.6;
    for (float i = 0.0; i < 8.0; i++) { float f = (i + 0.5) / 8.0, y = Y - H * f * 0.80, x = sw * f * f * 1.6; vec2 q = (p - vec2(x, y)) * vec2(1.0, 2.5); q.y += (p.x - x) * 0.30; float d = abs(length(q) - 0.185) - 0.045; put(o, inkOf(uC), fill((d - 0.03) * 0.5) * up); put(o, mix(vec3(0.62, 0.65, 0.74), vec3(1.0), smoothstep(0.15, -0.20, q.x + q.y * 0.6)), fill(d * 0.5) * up); }
    // Its head: a star that smiles, in a cap.
    vec2 h = rot(sw * 1.4) * (p - vec2(sw * 1.6, Y - H * 0.98)); float hd = starry(h, 5.0, 0.42 * mix(0.3, 1.0, up), 0.62) - 0.05; cut(h, hd, vec3(1.0, 0.90, 0.48) * mix(1.0, 0.86, smoothstep(-0.3, 0.3, h.y)), up, o);
    for (float s = -1.0; s < 2.0; s += 2.0) { put(o, vec3(0.13, 0.08, 0.10), fill(length((h - vec2(s * 0.095, -0.05)) * vec2(1.25, 0.85)) - 0.036) * up); put(o, vec3(1.0), fill(length(h - vec2(s * 0.095 - 0.012, -0.072)) - 0.012) * up); put(o, vec3(1.0, 0.52, 0.45), smoothstep(0.055, 0.02, length(h - vec2(s * 0.19, 0.03))) * 0.7 * up); }
    float sm = abs(length(h - vec2(0.0, 0.02)) - 0.085) - 0.011; put(o, vec3(0.45, 0.10, 0.12), fill(max(sm, 0.045 - h.y)) * up);
    // The box.
    vec2 b = p - vec2(0.0, Y + 0.32); float d = box(b, vec2(0.46, 0.31)) - 0.025; vec3 pat = mix(uC, vec3(1.0, 0.98, 0.93), step(0.5, fract((b.x + b.y) * 3.1))); pat = mix(pat, uC * uC * 0.75, step(0.245, abs(b.y)) + step(0.395, abs(b.x)) > 0.0 ? 1.0 : 0.0);
    cut(b, d, pat * mix(1.06, 0.80, smoothstep(-0.3, 0.3, b.y)), k, o); float st = starry(b, 5.0, 0.17, 0.5) - 0.01; cut(b, st, vec3(1.0, 0.93, 0.62), k, o);
    vec2 c2 = b - vec2(0.50, 0.02); float cr = min(box(c2 - vec2(0.05, 0.0), vec2(0.06, 0.018)), min(seg(c2, vec2(0.11, 0.0), vec2(0.11, 0.0) + vec2(sin(uD * 14.0), cos(uD * 14.0)) * 0.13) - 0.018, length(c2 - vec2(0.11, 0.0) - vec2(sin(uD * 14.0), cos(uD * 14.0)) * 0.13) - 0.040)); cut(c2, cr, mix(uC.gbr, vec3(1.0), 0.25), k, o);
}
// Titles & ranks: a crown out of coloured paper, folded and taped, set down with a bounce.
void s5(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.50), b = sin(part(0.35, 1.0) * PI * 2.0) * (1.0 - part(0.35, 1.0)) * 0.12; vec2 q = rot(-0.07 + 0.02 * sin(uTime * 1.2)) * (p - vec2(0.0, (1.0 - k) * -0.8)); q.y = (q.y - 0.55) / (1.0 + b) + 0.55; q.x *= 1.0 + b * 0.5;
    float bow = 0.10 * (1.0 - q.x * q.x), y = q.y + bow - 0.10, W2 = 0.86, X = q.x / W2, tooth = abs(fract(X * 2.5 + 0.5) - 0.5) * 2.0, top = mix(-0.62 - 0.18 * (1.0 - abs(X)), -0.10, tooth), d = max(abs(q.x) - W2, max(y - 0.36, (top - y) * 0.40));
    // The inside of the far half, seen over the near one.
    float y2 = q.y - bow - 0.02, t2 = abs(fract(X * 2.5) - 0.5) * 2.0, d2 = max(abs(q.x) - W2, max(y2 - 0.2, (mix(-0.52, -0.05, t2) - y2) * 0.40)); put(o, uC * uC * 0.42, fill(d2) * k * 0.96);
    vec3 c = mix(vec3(1.0, 0.88, 0.42), uC, 0.35), pap = c * (0.94 + 0.08 * vn(q * vec2(60.0, 50.0))) * mix(1.04, 0.80, X * X) * (1.0 - 0.10 * smoothstep(0.03, 0.0, abs(fract(X * 2.5) - 0.5) * 0.35));
    put(o, vec3(0.0), soft(d - 0.03, 0.07) * 0.45 * k); put(o, vec3(1.0), fill(d - 0.022) * k); put(o, pap, fill(d) * k);
    put(o, mix(uC, uC * uC, 0.25), fill(max(d, abs(y - 0.24) - 0.075)) * k); put(o, vec3(1.0), fill(max(d, abs(abs(y - 0.24) - 0.060) - 0.006)) * k);
    float i = floor(X * 2.5 + 0.5); vec2 g = vec2((X * 2.5 + 0.5 - i - 0.5) / 2.5 * W2, y); float kg = part(0.5 + 0.06 * (i + 2.0), 0.68 + 0.06 * (i + 2.0)), pickC = mod(i + 6.0, 3.0); vec3 gem = pickC < 0.5 ? mix(uC.gbr, vec3(1.0), 0.1) : pickC < 1.5 ? vec3(1.0, 0.45, 0.50) : mix(uC.brg, vec3(1.0), 0.1);
    float gd = pickC < 0.5 ? starry(g - vec2(0.0, -0.10), 5.0, 0.12 * kg, 0.52) - 0.008 : pickC < 1.5 ? length(g - vec2(0.0, -0.10)) - 0.085 * kg : box(rot(PI / 4.0) * (g - vec2(0.0, -0.10)), vec2(0.066 * kg)) - 0.006; if (abs(i) < 2.5) { put(o, vec3(1.0), fill(gd - 0.014) * kg); put(o, gem, fill(gd) * kg); }
    float pom = length(vec2(g.x, y + 0.66 + 0.18 * (1.0 - abs(i / 2.5)))) - 0.062; if (abs(i) < 2.5) cut(g, pom, vec3(1.0, 0.97, 0.92), k, o);
    // Two strips of tape that hold it.
    vec2 t1 = rot(0.5) * (q - vec2(0.72, 0.02)); put(o, vec3(1.0, 1.0, 0.94), fill(box(t1, vec2(0.13, 0.042))) * 0.55 * k);
}
// Phenomena: a burst as on a comic's page: rays, a jagged cloud, printed dots.
void s6(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.50), pop2 = k * (1.0 + 0.16 * sin(k * PI)), r = length(p), a = atan(p.y, p.x);
    // Straight rays to the rim, then three jagged sheets, each cut with straight edges.
    float w = abs(mod(a + uTime * 0.04 + PI / 13.0, 2.0 * PI / 13.0) - PI / 13.0); put(o, mix(uC, vec3(1.0), 0.35), smoothstep(0.075, 0.060, w) * smoothstep(1.06 * pop2, 0.86 * pop2, r) * 0.95 * k);
    for (float i = 0.0; i < 3.0; i++)
    {
        vec2 q = rot(0.21 * i + 0.02 * sin(uTime * 0.7 + i)) * p; float R = (0.98 - 0.17 * i) * pop2 * (1.0 + 0.012 * sin(uTime * 1.6 + i)), d = min(starry(q, 9.0, R, 0.70), starry(rot(0.36) * q, 7.0, R * 0.90, 0.72));
        vec3 c = i < 0.5 ? inkOf(uC) * 0.8 : i < 1.5 ? mix(uC, uC * uC, 0.15) : vec3(1.0, 0.98, 0.92);
        if (i > 1.5) { vec2 g = rot(0.42) * p * 21.0, f = fract(g) - 0.5; float sz = 0.52 * smoothstep(0.22, 0.62, r / max(pop2, 0.01)); c = mix(c, mix(uC, vec3(1.0), 0.20), smoothstep(sz, sz - 0.12, length(f))); }
        if (i < 0.5) put(o, vec3(0.0), soft(d - 0.02, 0.05) * 0.35 * k); if (i > 0.5) put(o, inkOf(uC), fill(d - 0.016) * k); put(o, c, fill(d) * k);
    }
}
`}}}]);