"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["51818"],{9745(e,t,o){o.d(t,{default:()=>s});let s={id:"fantasy",name:"Fantasy",way:{x:[0,.16,.2,1.14,1.05,1,.98],y:[0,.08,.52,.72,.95,1.01,1.12],z:[0,60,-40,130,44,18,0],s:[0,.1,.46,.92,1.01,1.03,1.12],rx:[0,16,6,8,0,-2,-6],ry:[0,-46,40,-26,8,-9,-16],rz:[0,-4,5,-3,1.4,-.8,-2]},shafts:.75,bloom:1,stand:[[2,-.05,1.22,80],[0,-.02,1.02,80],[2,.35,1.12,70],[58,.75,1.15,40],[2,.1,1.2,70],[6,-1.4,1,60],[2,-.1,1.2,80]],letters:{front:"float front(vec2 p, float v) { vec2 q = p / uBig * 3.2, i = floor(q), f = fract(q); float d = 9.0, h = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 u = vec2(float(x), float(y)); vec2 c = u + vec2(h21(i + u), h21(i + u + 9.0)) - f; float e = dot(c, c); if (e < d) { d = e; h = h21(i + u + 4.0); } } return clamp(0.5 + v * 0.7 + p.x / (3.0 * uHalf.x) + (h - 0.5) * 0.42, 0.0, 1.0); }",seam:"vec3 seam() { return mix(uC, vec3(1.0), 0.45) * 0.85; }",rim:"vec4 rim() { return vec4(0.05, 0.03, 0.07, 0.80); }",flank:"vec3 flank(float deep, float light) { return mix(vec3(0.82, 0.60, 0.24), vec3(0.20, 0.12, 0.05), deep) * (0.45 + 0.9 * light); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    // Facets: each its own slope, so each takes the light its own way as the word turns.
    vec2 g = q * vec2(3.3, 3.0) + vec2(q.y * 0.8, 0.0), i0 = floor(g), f = fract(g); float d1 = 9.0, d2 = 9.0; vec2 id = vec2(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 u = vec2(float(x), float(y)), h = vec2(h21(i0 + u + 1.0), h21(i0 + u + 13.0)); float d = length(u + h - f); if (d < d1) { d2 = d1; d1 = d; id = i0 + u; } else d2 = min(d2, d); }
    vec2 sl = vec2(h21(id + 3.0), h21(id + 21.0)) - 0.5; float take = 0.5 + 0.5 * dot(normalize(vec3(sl * 1.8 + r.xy * 0.8, 0.6)), normalize(vec3(-0.4, -0.7, 0.5)));
    vec3 deep = mix(uC * uC * 0.42, uC, 0.35), c = mix(deep, mix(uC, vec3(1.0), 0.72), pow(take, 1.7)); c = mix(c, vec3(1.0), smoothstep(0.050, 0.0, d2 - d1) * 0.45);
    c += uC * 0.35 * smoothstep(0.1, 0.4, v) * (0.5 + 0.5 * fbm(q * 3.0 + uSweep)); c += vec3(0.6) * pow(take, 14.0);
    // The leaf: gold along every edge, thin and a little torn.
    float leaf = smoothstep(0.32, 0.55, edge + 0.22 * (fbm(q * 14.0) - 0.5)); vec3 gold = mix(vec3(0.62, 0.38, 0.10), vec3(1.0, 0.93, 0.64), smoothstep(0.45, -0.55, r.y + 0.25 * (vn(q * 23.0) - 0.5)));
    return mix(c, gold, leaf) + vec3(0.55, 0.48, 0.30) * sheen(p, r) * (0.3 + edge);
}`},ribbon:{n:2,half:.2,tail:1500,spin:.0019,lean:.9,glsl:`float rs(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, w = p - a; return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0)); }
vec4 silk(float s, float y, float j)
{
    float n = s * 15.0 + 0.5, i = floor(n), h = h21(vec2(i, j + 3.0)), h2 = h21(vec2(i, j + 11.0)); vec2 q = vec2((fract(n) - 0.5) * 1.5, y);
    // Our own signs: a stem, and two strokes that lean on it.
    float d = rs(q, vec2(0.0, -0.62), vec2(0.0, 0.62)); d = min(d, rs(q, vec2(0.0, -0.5 + 0.6 * h), vec2(h2 < 0.5 ? 0.38 : -0.38, -0.2 + 0.6 * h))); d = min(d, rs(q, vec2(0.0, 0.05 + 0.4 * h2), vec2(h < 0.5 ? 0.38 : -0.38, 0.35 - 0.8 * h2 * h)));
    float g = smoothstep(0.105, 0.035, d) + 0.30 * exp(-d * 7.0), f = g * smoothstep(1.0, 0.35, s) * smoothstep(0.0, 0.10, s) * (uFront > 0.5 ? 0.42 : 1.0); vec3 c = min(mix(uC, vec3(1.0, 0.96, 0.82), 0.55) * f, vec3(1.0));
    return vec4(c, max(max(c.r, max(c.g, c.b)), smoothstep(0.24, 0.10, d) * (uFront > 0.5 ? 0.0 : 0.45) * smoothstep(1.0, 0.35, s)));
}`},air:{n:60,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    off = vec2((r.z - 0.5) * (W + 2.2) * (0.5 + 0.5 * way) + 0.42 * sin(a * (4.0 + 3.0 * k.y) + k.x * 6.28), (r.w - 0.45) * 3.4 * way - 1.1 * a + 0.30 * sin(a * 5.0 + r.w * 9.0)); size *= 1.15; spin = 0.4 * sin(a * 4.0 + k.x * 6.0);
}`,mote:`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    float gl = 0.62 + 0.38 * sin(uTime * (1.8 + seed) + seed * 40.0); d = r * 1.9 - 0.12 * exp(-abs(q.x) * 9.0) - 0.12 * exp(-abs(q.y) * 9.0); col = mix(vec3(1.0, 0.92, 0.58), uC, seed) * gl;
}`},scenes:`
vec3 GOLD(float t) { return mix(vec3(0.46, 0.27, 0.07), vec3(1.0, 0.91, 0.60), clamp(t, 0.0, 1.0)); }
// Races & beings: a dragon spreads its wings behind the word.
void s0(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.62), beat = 0.05 * sin(uTime * 1.25) * k, x = abs(p.x); vec2 q = vec2(x, p.y - 0.10);
    q = rot(-(1.0 - k) * 1.05 + beat) * (q - vec2(0.05, 0.02)) + vec2(0.05, 0.02);
    vec2 S = vec2(0.05, 0.02), W = vec2(0.40, -0.60), T[4]; T[0] = vec2(1.02, -0.30); T[1] = vec2(0.94, 0.20); T[2] = vec2(0.66, 0.50); T[3] = vec2(0.32, 0.56);
    // The skin between two fingers hangs in a curve from tip to tip.
    float skin2 = 9.0, vein = 9.0, near = 9.0; vec2 A = vec2(0.80, -0.62); 
    for (int i = 0; i < 4; i++) { vec2 B = T[i]; float d = tri(q, W, A, B); vec2 m = (A + B) * 0.5, e = B - A, out2 = normalize(vec2(e.y, -e.x)); float L = length(e); vec2 c = m + out2 * L * 0.95 * (dot(out2, m - W) > 0.0 ? 1.0 : -1.0); d = max(d, L * 1.07 - length(q - c)); skin2 = min(skin2, d); vein = min(vein, seg(q, W, B) - mix(0.020, 0.006, along(q, W, B))); A = B; }
    skin2 = min(skin2, tri(q, S, W, T[3])); skin2 = min(skin2, tri(q, S + vec2(-0.05, 0.10), S, T[3]));
    float arm = min(seg(q, S, vec2(0.20, -0.32)) - 0.045, seg(q, vec2(0.20, -0.32), W) - 0.036); arm = min(arm, seg(q, W, vec2(0.80, -0.62)) - mix(0.028, 0.008, along(q, W, vec2(0.80, -0.62)))); float claw = tri(q, W + vec2(-0.035, 0.0), W + vec2(0.035, 0.0), W + vec2(-0.03, -0.17));
    float thin = fbm(q * vec2(5.0, 7.0) + 2.0); vec3 mem = mix(uC * uC * 0.30, uC * 0.95, smoothstep(0.15, 0.95, length(q - W) * 0.8 + 0.35 * thin)); mem *= 0.72 + 0.40 * smoothstep(0.0, 0.16, vein) ; mem += uC * 0.35 * smoothstep(0.012, 0.0, abs(fbm(q * 6.0) - 0.5)) * 0.5;
    put(o, vec3(0.0), soft(skin2 - 0.03, 0.08) * 0.35 * k); lit(o, uC, halo(skin2, 9.0) * 0.30 * k); put(o, mem, fill(skin2) * 0.96 * part(0.0, 0.2));
    vec3 bone = mix(vec3(0.09, 0.08, 0.13), mix(uC, vec3(1.0), 0.45), smoothstep(0.02, -0.035, min(arm, vein) + 0.02 * q.y) * 0.55); put(o, bone, fill(min(min(arm, vein), claw)) * part(0.0, 0.2));
    // Its neck and head, over the middle, looking to one side.
    vec2 h = p - vec2(0.0, 0.10); float at, nk = bezier(h, vec2(0.0, 0.12), vec2(-0.16, -0.40), vec2(0.03, -0.72), at) - mix(0.115, 0.052, at), hk = part(0.25, 0.7); vec2 f = rot(-0.30) * (h - vec2(0.03, -0.76)); float head = min(length(f * vec2(0.9, 1.15)) - 0.085, tri(f, vec2(0.0, -0.070), vec2(0.02, 0.080), vec2(0.30, 0.045)) - 0.012); float horn = min(tri(f, vec2(-0.02, -0.06), vec2(-0.075, 0.0), vec2(-0.32, -0.17)), tri(f, vec2(-0.05, 0.0), vec2(-0.07, 0.05), vec2(-0.24, -0.02))) - 0.004;
    float bd = min(min(nk, head), horn), sc = 0.42 + 0.16 * sin(at * 110.0) * step(nk, head); put(o, vec3(0.0), soft(bd - 0.02, 0.06) * 0.45 * hk); put(o, mix(vec3(0.07, 0.065, 0.11), mix(uC, vec3(1.0), 0.25) * 0.85, smoothstep(0.03, -0.06, bd + 0.05 * (h.x * 2.0)) * (0.35 + 0.45 * sc)), fill(bd) * hk); put(o, GOLD(1.0), fill(length((f - vec2(0.045, -0.022)) * vec2(1.0, 1.8)) - 0.018) * hk); lit(o, vec3(1.0, 0.85, 0.45), exp(-length(f - vec2(0.045, -0.022)) * 26.0) * 0.7 * hk);
}
// Affiliations: a tall window of coloured glass lights up, pane by pane.
void s1(vec2 p, inout vec4 o)
{
    float in1 = part(0.0, 0.25), arch = max(abs(p.x) - 0.62, p.y - 0.92); vec2 c = vec2(abs(p.x) + 0.42, p.y + 0.16); float ar = p.y < -0.16 ? length(c) - 1.04 : arch; float d = p.y < -0.16 ? ar : max(arch, -0.16 - p.y);
    float r = length(p - vec2(0.0, -0.22)), a = atan(p.x, -(p.y + 0.22)); float n = 12.0, sec = floor(a / (2.0 * PI) * n + 0.5), sa = abs(mod(a + PI / n, 2.0 * PI / n) - PI / n) * r;
    float lead = 9.0; vec3 g = vec3(0.0); float ord = 0.0;
    if (r < 0.50) { float b = r < 0.17 ? 0.0 : r < 0.34 ? 1.0 : 2.0; lead = min(min(abs(r - 0.17), abs(r - 0.34)), abs(r - 0.50)); lead = min(lead, r < 0.17 ? abs(starry(p - vec2(0.0, -0.22), 8.0, 0.15, 0.55)) : PI / n * r - sa); float m = mod(sec + b + 12.0, 2.0); g = r < 0.17 ? (starry(p - vec2(0.0, -0.22), 8.0, 0.15, 0.55) < 0.0 ? vec3(1.0, 0.88, 0.48) : uC * uC) : m < 0.5 ? mix(uC, uC * uC, 0.55) : b < 1.5 ? mix(uC.gbr, uC, 0.35) : vec3(0.98, 0.80, 0.42); ord = b * 0.12 + mod(sec + 12.0, 12.0) / 12.0 * 0.25; }
    else { vec2 q = rot(PI / 4.0) * p * 4.6, i = floor(q), f = abs(fract(q) - 0.5); lead = (0.5 - max(f.x, f.y)) / 4.6; float h = h21(i); g = h < 0.35 ? uC * uC * 0.75 : h < 0.6 ? uC : h < 0.82 ? mix(uC.gbr, uC * uC, 0.45) : vec3(0.95, 0.72, 0.36); lead = min(lead, r - 0.50); ord = 0.35 + 0.35 * h; }
    lead = min(lead, -d); float on = part(ord, ord + 0.30), grain = 0.72 + 0.45 * fbm(p * 9.0 + 3.0); vec3 gl = g * mix(0.16, 1.05 * grain, on);
    put(o, vec3(0.0), soft(d - 0.06, 0.10) * 0.5 * in1); vec3 stone = mix(vec3(0.30, 0.30, 0.35), vec3(0.78, 0.77, 0.76), smoothstep(0.7, -0.9, p.y + p.x * 0.5)) * (0.86 + 0.25 * fbm(p * 13.0)); put(o, stone, fill(d - 0.075) * in1); put(o, stone * 0.45, pen(d - 0.020, 0.016) * in1);
    put(o, gl, fill(d) * in1); put(o, vec3(0.05, 0.05, 0.08), fill(max(d, lead - 0.0105)) * in1); lit(o, g, fill(d) * on * 0.16); lit(o, uC, halo(d - 0.07, 13.0) * step(0.07, d) * 0.28 * part(0.3, 0.9));
}
// World building: an island hangs in the air, water falling off its edge.
void s2(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.55), fl = 0.025 * sin(uTime * 0.9); vec2 q = p - vec2(0.0, 0.02 + (1.0 - k) * 0.55 + fl);
    float top = 0.03 * sin(q.x * 7.0) - 0.10 * exp(-pow((q.x + 0.42) / 0.20, 2.0)), w = 0.94, h = 0.70 * pow(max(1.0 - pow(abs(q.x) / w, 1.5), 0.0), 0.9) * (0.70 + 0.55 * fbm(vec2(q.x * 5.0, 2.0))) , d = max(max(top - q.y, q.y - h - top) * 0.7, abs(q.x) - w);
    float str = fbm(vec2(q.x * 9.0, q.y * 2.5)), lay = fbm(vec2(q.x * 2.0, q.y * 15.0)); vec3 rock = mix(vec3(0.16, 0.13, 0.17), vec3(0.62, 0.52, 0.46), str * 0.7 + 0.3 * lay) * mix(1.1, 0.5, smoothstep(0.0, 0.7, q.y)); rock = mix(rock, uC * 0.75, smoothstep(0.018, 0.0, abs(fbm(q * 4.0 + 5.0) - 0.5)) * 0.8);
    float turf = q.y - top - 0.07 - 0.05 * vn(vec2(q.x * 19.0, 1.0)); vec3 grass = mix(vec3(0.20, 0.42, 0.18), vec3(0.62, 0.80, 0.36), vn(vec2(q.x * 60.0, q.y * 20.0)));
    // A castle on it, small, with lit windows.
    float cas = 9.0; for (float i = 0.0; i < 5.0; i++) { float x = -0.12 + i * 0.17, H = 0.30 + 0.26 * h21(vec2(i, 2.0)) + (i == 2.0 ? 0.20 : 0.0), W = 0.058 + 0.016 * h21(vec2(i, 5.0)); float b = box(q - vec2(x, -H * 0.5), vec2(W, H * 0.5 + 0.03)), rf = tri(q, vec2(x - W - 0.025, -H), vec2(x + W + 0.025, -H), vec2(x, -H - 0.20)); vec2 ww = q - vec2(x, -H + 0.07); vec3 wl = mix(vec3(0.95, 0.92, 0.88), vec3(0.50, 0.48, 0.58), smoothstep(-W, W, q.x - x)); put(o, vec3(0.0), soft(min(b, rf) - 0.01, 0.03) * 0.3 * k); put(o, wl, fill(b) * k); put(o, mix(uC, uC * uC, 0.5) * mix(1.1, 0.6, smoothstep(-W, W, q.x - x)), fill(rf) * k); put(o, vec3(1.0, 0.86, 0.48), fill(box(ww, vec2(0.012, 0.022)) - 0.006) * k); }
    // Trees.
    for (float i = 0.0; i < 5.0; i++) { vec2 c = vec2(-0.72 + i * 0.115, -0.03 - 0.10 * exp(-pow((-0.30 + i * 0.115) / 0.20, 2.0))); float s = 0.055 + 0.02 * h21(vec2(i, 9.0)), t = min(tri(q, c + vec2(-s, 0.02), c + vec2(s, 0.02), c + vec2(0.0, -s * 2.4)), tri(q, c + vec2(-s * 0.75, -s), c + vec2(s * 0.75, -s), c + vec2(0.0, -s * 3.3))); put(o, mix(vec3(0.12, 0.30, 0.18), vec3(0.42, 0.66, 0.34), smoothstep(s, -s, q.x - c.x)), fill(t) * k); }
    put(o, vec3(0.0), soft(d - 0.02, 0.06) * 0.35 * k); put(o, rock, fill(d) * k); put(o, grass, fill(max(d, turf)) * k);
    // The fall.
    float fx = q.x - 0.74, fall = smoothstep(0.050, 0.020, abs(fx + 0.02 * sin(q.y * 5.0))) * smoothstep(top - 0.01, top + 0.03, q.y) * smoothstep(0.98, 0.35, q.y), fs = vn(vec2(fx * 60.0, q.y * 6.0 - uTime * 2.6)); put(o, mix(mix(uC, vec3(1.0), 0.45), vec3(1.0), fs), fall * (0.55 + 0.45 * fs) * k); lit(o, vec3(0.9), exp(-pow(length((q - vec2(0.74, 0.88)) * vec2(1.0, 1.6)) / 0.16, 2.0)) * 0.45 * k * (0.7 + 0.5 * fbm(q * 9.0 - vec2(0.0, uTime * 0.4))));
    // Crumbs of rock that hang under it, and cloud.
    for (float i = 0.0; i < 5.0; i++) { vec2 c = vec2((h21(vec2(i, 1.0)) - 0.5) * 1.2, 0.62 + 0.25 * h21(vec2(i, 4.0)) + 0.03 * sin(uTime * 0.8 + i * 2.0)); float s = 0.025 + 0.035 * h21(vec2(i, 6.0)); float e = box(rot(i + uTime * 0.12) * (q - c), vec2(s, s * 0.7)); put(o, rock * 1.2, fill(e) * k); }
    float cl = fbm(vec2(p.x * 2.4 + uTime * 0.10, p.y * 6.0)); put(o, vec3(0.97, 0.98, 1.0), smoothstep(0.50, 0.78, cl) * smoothstep(0.20, 0.0, abs(p.y - 0.42)) * smoothstep(1.05, 0.6, abs(p.x)) * 0.75 * k);
}
// Magic & abilities: three circles of a spell, one behind the other, each turning its own way.
void s3(vec2 p, inout vec4 o)
{
    for (float i = 0.0; i < 3.0; i++)
    {
        float k = part(0.05 + 0.17 * i, 0.52 + 0.17 * i), R = (1.0 - 0.27 * i) * mix(0.4, 1.0, k), sp = (mod(i, 2.0) < 0.5 ? 0.22 : -0.30) * (1.0 + 0.3 * i); vec2 q = rot(uTime * sp + i) * (p - vec2(0.0, -0.075 * i * k)); float r = length(q), a = atan(q.y, q.x), draw = smoothstep(k * 2.0 * PI + 0.02, k * 2.0 * PI - 0.12, mod(a + PI, 2.0 * PI));
        float f = pen(r - R * 0.965, 0.010) + pen(r - R * 0.80, 0.006), band = step(R * 0.80, r) * step(r, R * 0.965);
        float n = floor(26.0 - 7.0 * i), u = (a / (2.0 * PI) + 0.5) * n, c = floor(u), h = h21(vec2(c, i)), h2 = h21(vec2(c, i + 7.0)); vec2 g = vec2((fract(u) - 0.5) * 2.0 * PI * R * 0.88 / n, r - R * 0.8825) / (R * 0.075); float d = min(seg(g, vec2(0.0, -0.7), vec2(0.0, 0.7)), min(seg(g, vec2(0.0, -0.6 + h), vec2(h2 < 0.5 ? 0.45 : -0.45, h - 0.3)), seg(g, vec2(0.0, 0.5 - h2), vec2(h < 0.5 ? 0.45 : -0.45, 0.6 - h2 * 0.6)))); f += band * smoothstep(0.20, 0.06, d);
        float P = i < 0.5 ? 8.0 : i < 1.5 ? 5.0 : 4.0, st = abs(starry(q, P, R * 0.79, i < 0.5 ? 0.62 : i < 1.5 ? 0.382 : 0.42)); f += smoothstep(0.009 + px, 0.009 - px, st) + smoothstep(0.004 + px, 0.0, abs(st - 0.022)) * 0.6; f = min(f, 1.2) * draw;
        put(o, uC * uC * 0.22, smoothstep(R, R - 0.02, r) * 0.55 * k); put(o, mix(uC, vec3(1.0), 0.50), clamp(f, 0.0, 1.0) * k); lit(o, uC, (exp(-abs(r - R * 0.88) * 13.0) * 0.40 + exp(-st * 26.0) * 0.30) * k * draw);
    }
}
// Artifacts & relics: the sword in the stone; the light comes down on it.
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.50), ray = part(0.30, 0.95), beam = smoothstep(0.42 + 0.12 * p.y, 0.05, abs(p.x + 0.10 * p.y)) * smoothstep(0.75, 0.3, p.y); lit(o, mix(uC, vec3(1.0, 0.95, 0.80), 0.6), beam * ray * (0.42 + 0.25 * vn(vec2(p.x * 9.0 + p.y, uTime * 0.2))));
    vec2 q = p - vec2(0.0, -(1.0 - k) * 0.7); float bl = max(abs(q.x) - 0.066 * (1.0 - 0.10 * (q.y + 0.4)), max(-0.42 - q.y, q.y - 0.62)), ful = smoothstep(0.016, 0.010, abs(q.x)) * step(q.y, 0.40), gleam = exp(-pow((q.y + 0.65 - 1.4 * part(0.5, 1.0) + q.x * 0.6) / 0.10, 2.0));
    vec3 steel = mix(vec3(0.93, 0.95, 1.0), vec3(0.50, 0.54, 0.64), smoothstep(-0.004, 0.004, q.x)); steel = mix(steel, mix(uC, vec3(1.0), 0.35), ful * (0.35 + 0.65 * ray)) + gleam * 0.35; put(o, vec3(0.0), soft(bl - 0.015, 0.04) * 0.45 * k); put(o, steel, fill(bl) * k);
    vec2 gq = vec2(abs(q.x), q.y + 0.45 - 0.09 * q.x * q.x * 3.0); float gd = min(box(gq, vec2(0.29, 0.032)) - 0.014, length(gq - vec2(0.31, 0.0)) - 0.056); float gp = max(abs(q.x) - 0.036 - 0.006 * sin(q.y * 62.0), abs(q.y + 0.63) - 0.15), pm = length(q - vec2(0.0, -0.84)) - 0.075;
    put(o, vec3(0.0), soft(min(gd, min(gp, pm)) - 0.015, 0.04) * 0.45 * k); put(o, mix(uC * uC * 0.35, uC * 0.75, 0.5 + 0.5 * sin(q.y * 62.0 + q.x * 30.0)), fill(gp) * k); put(o, GOLD(0.65 - 2.2 * (gq.y) - q.x * 0.5), fill(gd) * k); put(o, GOLD(0.5 - 5.0 * (q.y + 0.84) - 3.0 * q.x), fill(pm) * k); put(o, mix(uC, vec3(1.0), 0.45 * smoothstep(0.02, -0.04, q.x + q.y + 0.84)), fill(pm + 0.032) * k); lit(o, uC, exp(-length(q - vec2(0.0, -0.84)) * 11.0) * 0.6 * ray);
    // The stone, mossed over, a sign cut in it.
    vec2 s = p - vec2(0.0, 0.66); float ang = atan(s.y, s.x), sd = length(s * vec2(0.66, 1.18)) - 0.42 - 0.05 * (fbm(vec2(ang * 2.0, 3.0)) - 0.5) - 0.02 * sin(ang * 5.0); vec2 v2 = s * 3.4; float fac = fbm(floor(v2 + 0.4 * fbm(s * 4.0)) * 1.7 + 0.2); vec3 st = mix(vec3(0.22, 0.22, 0.27), vec3(0.72, 0.71, 0.72), 0.55 * fac + 0.45 * fbm(s * 8.0)) * mix(1.15, 0.50, smoothstep(-0.35, 0.35, s.y)); float moss = smoothstep(0.50, 0.66, fbm(s * 5.0 + 8.0) + 0.35 * smoothstep(-0.05, -0.36, s.y));
    st = mix(st, mix(vec3(0.10, 0.18, 0.09), vec3(0.38, 0.50, 0.22), fbm(s * 26.0) * 0.8 + 0.35 * smoothstep(0.1, -0.35, s.y) - 0.1), moss * 0.92); put(o, vec3(0.0), soft(sd - 0.02, 0.08) * 0.5 * k); put(o, st, fill(sd) * part(0.0, 0.2)); put(o, vec3(0.05), exp(-pow(length((s - vec2(0.0, -0.33)) * vec2(1.0, 2.4)) / 0.10, 2.0)) * 0.7 * fill(sd) * k); lit(o, uC, exp(-pow(length((s - vec2(0.0, -0.33)) * vec2(1.0, 3.0)) / 0.10, 2.0)) * ray * 0.9);
}
// Titles & ranks: a crown comes together, stones last.
void s5(vec2 p, inout vec4 o)
{
    float X = p.x / 0.80, bow = 0.13 * (1.0 - X * X), y = p.y - 0.38 - bow; lit(o, mix(uC, vec3(1.0, 0.9, 0.6), 0.5), exp(-dot(p * vec2(1.0, 1.3) + vec2(0.0, 0.1), p * vec2(1.0, 1.3) + vec2(0.0, 0.1)) * 2.6) * 0.45 * part(0.3, 0.9));
    float kb = part(0.0, 0.30), y2 = p.y - 0.38 + bow * 0.9, band2 = max(abs(p.x) - 0.78, abs(y2) - 0.12); put(o, GOLD(0.18 + 0.15 * sin(p.x * 9.0)), fill(band2) * kb); put(o, uC * uC * 0.28, fill(max(length((p - vec2(0.0, 0.10)) * vec2(1.05, 1.5)) - 0.66, p.y - 0.42 - bow)) * part(0.2, 0.5) * 0.92);
    for (float i = -2.0; i < 3.0; i++)
    {
        float k = part(0.18 + 0.09 * abs(i), 0.48 + 0.09 * abs(i)); vec2 c = vec2(i * 0.365 * (1.0 - 0.02 * i * i), 0.0), q = rot(-i * 0.085) * (vec2(p.x - c.x, y + 0.10) - vec2(0.0, -(1.0 - k) * 0.45)); float H = 0.62 - 0.07 * abs(i), w = 0.155 * (1.0 - smoothstep(0.0, H, -q.y)) + 0.020 + 0.030 * exp(-pow((-q.y - H * 0.55) / 0.09, 2.0)), d = max(abs(q.x) - w, max(q.y - 0.02, -H - q.y)); float ball = length(q - vec2(0.0, -H - 0.03)) - 0.052, hole = length((q - vec2(0.0, -0.22)) * vec2(1.6, 1.0)) - 0.085;
        float dd = min(max(d, -hole), ball); vec3 g = GOLD(0.62 - q.x * 3.6 + 0.35 * sin(q.y * 7.0 + 1.0)); g = mix(g, GOLD(1.0), smoothstep(-0.018, -0.006, dd) * step(q.x, 0.0) * 0.8); put(o, vec3(0.0), soft(dd - 0.012, 0.035) * 0.45 * k); put(o, g, fill(dd) * k); put(o, GOLD(0.1), pen(hole, 0.008) * step(d, 0.0) * k); float ks = part(0.60 + 0.05 * abs(i), 0.80 + 0.05 * abs(i)), gm = length((q - vec2(0.0, -0.22)) * vec2(1.6, 1.0)) - 0.050 * ks; put(o, mix(uC * uC * 0.6, mix(uC, vec3(1.0), 0.65), smoothstep(0.04, -0.05, q.x + q.y + 0.22)), fill(gm) * ks); put(o, mix(uC, vec3(1.0), 0.2 + 0.7 * smoothstep(0.03, -0.04, q.x + q.y + H + 0.03)), fill(ball + 0.018) * ks); lit(o, uC, exp(-length(q - vec2(0.0, -H - 0.03)) * 17.0) * 0.55 * ks);
    }
    float band = max(abs(p.x) - 0.80, abs(y) - 0.125), sh = 0.60 + 0.35 * sin(p.x * 5.0 + 0.6) - y * 1.9; put(o, vec3(0.0), soft(band - 0.02, 0.05) * 0.5 * kb); put(o, GOLD(sh), fill(band) * kb); put(o, GOLD(1.0 - 3.0 * abs(abs(y) - 0.104)), fill(max(band, 0.090 - abs(y))) * kb); put(o, GOLD(0.12), pen(abs(y) - 0.088, 0.005) * step(abs(p.x), 0.79) * kb);
    vec2 g = vec2((fract(X * 3.5 + 0.5) - 0.5) / 3.5 * 0.80, y); float i = floor(X * 3.5 + 0.5), ks = part(0.55 + 0.04 * (i + 3.0), 0.72 + 0.04 * (i + 3.0)), gd = mod(i + 6.0, 2.0) < 0.5 ? box(rot(PI / 4.0) * g, vec2(0.042)) - 0.006 : length(g) - 0.034; if (abs(i) < 3.5) { put(o, GOLD(0.15), fill(gd - 0.012) * ks); put(o, mod(i + 6.0, 2.0) < 0.5 ? mix(uC * uC * 0.7, mix(uC, vec3(1.0), 0.7), smoothstep(0.05, -0.06, g.x + g.y)) : mix(vec3(0.80), vec3(1.0), smoothstep(0.03, -0.04, g.x + g.y)), fill(gd) * ks); }
}
// Phenomena: the world tree; its crown is made of stars.
void s6(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.8), r = length((p - vec2(0.0, -0.30)) * vec2(0.92, 1.18)), sky = smoothstep(1.08, 0.55, length(p * vec2(0.95, 0.95))) * part(0.0, 0.3); put(o, mix(vec3(0.02, 0.03, 0.09), uC * uC * 0.32, smoothstep(0.9, -0.2, r)), sky * 0.72);
    // Trunk of twisted strands, roots below, boughs above.
    float tr = 9.0, glow = 0.0; for (float i = 0.0; i < 6.0; i++) { float h = (i - 2.5) / 2.5, up = clamp((0.62 - p.y) / 1.02, 0.0, 1.0), grow = step(1.0 - up, 1.0) * smoothstep(k * 1.5 - 0.05, k * 1.5 - 0.35, up), x = h * (0.085 + 0.62 * pow(up, 2.6) + 0.40 * pow(1.0 - up, 5.0)) + 0.035 * sin(up * 11.0 + i * 1.7) * (1.0 - 0.4 * up), w = mix(0.046, 0.010, smoothstep(0.35, 1.0, up)) * mix(0.35, 1.0, smoothstep(0.0, 0.12, up)), d = abs(p.x - x) * (0.55 + 0.45 * smoothstep(0.75, 0.35, up)) - w; if (p.y < 0.64 && up < 0.99) { put(o, mix(vec3(0.10, 0.07, 0.09), mix(vec3(0.66, 0.48, 0.36), uC, 0.30), smoothstep(0.02, -0.03, d + (p.x - x) * 0.6)), fill(d) * grow); glow += exp(-pow((p.x - x) / 0.012, 2.0)) * smoothstep(0.08, 0.0, abs(fract(up * 1.2 - uTime * 0.13 + i * 0.17) - 0.5)) * grow; } }
    lit(o, mix(uC, vec3(1.0), 0.5), glow * 0.8);
    float leaf = fbm(p * 4.0 + 3.0), cr = r - 0.62 * smoothstep(0.35, 0.95, uD) + 0.30 * (leaf - 0.5), lf = fbm(p * 11.0 + vec2(uTime * 0.05, 0.0)); put(o, mix(uC * uC * 0.30, uC * 0.85, smoothstep(0.35, 0.70, lf) * smoothstep(0.35, -0.5, p.y + 0.35)), smoothstep(0.03, -0.12, cr) * (0.35 + 0.60 * smoothstep(0.38, 0.55, lf)) * 0.92);
    vec2 g = p * 21.0, c = floor(g); float s = h21(c), dd = length(fract(g) - 0.5 - 0.5 * (vec2(h21(c + 3.0), h21(c + 8.0)) - 0.5)); lit(o, mix(uC, vec3(1.0, 0.98, 0.90), 0.75), step(0.62, s) * (smoothstep(0.20, 0.03, dd) + 0.4 * exp(-dd * 6.0)) * smoothstep(0.06, -0.06, cr) * (0.55 + 0.45 * slow(0.16 + 0.12 * s, s * 50.0)));
    // Ground, and light that lies on it.
    float gd = p.y - 0.62 - 0.05 * p.x * p.x + 0.02 * vn(vec2(p.x * 30.0, 1.0)); put(o, mix(uC * uC * 0.20, uC * 0.55, exp(-abs(p.x) * 3.0) * 0.8), smoothstep(-px, px, gd) * smoothstep(0.30, 0.0, gd) * smoothstep(0.95, 0.4, abs(p.x)) * part(0.0, 0.3)); lit(o, uC, exp(-abs(gd) * 34.0) * smoothstep(0.85, 0.0, abs(p.x)) * 0.55 * k);
}
`}}}]);