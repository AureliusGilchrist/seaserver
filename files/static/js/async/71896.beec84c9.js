"use strict";(self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push([["71896"],{31339(e,t,o){o.d(t,{default:()=>s});let s={id:"adventure",name:"Adventure",way:{x:[0,-.04,.42,1.06,1.03,1,.97],y:[0,.05,.5,.86,.94,.985,1.1],z:[0,20,110,70,36,16,0],s:[0,.03,.5,.96,1.01,1.03,1.12],rx:[0,14,16,-4,-5,2,6],ry:[0,10,-12,-20,8,10,14],rz:[0,4,7,-4,-1.5,1.2,2]},shafts:.55,bloom:.75,stand:[[60,.85,1.2,40],[4,-.1,1.08,70],[54,.7,1.22,40],[24,.1,1,60],[4,.15,1.02,60],[4,0,1.02,60],[0,-.05,1.12,70]],letters:{front:"float front(vec2 p, float v) { return p.x / (2.0 * uHalf.x) + 0.5 + (fbm(p / uBig * vec2(3.0, 11.0)) - 0.5) * 0.34 + (h21(floor(p / uBig * 46.0)) - 0.5) * 0.14; }",seam:"vec3 seam() { return vec3(1.0, 0.88, 0.62) * 0.75; }",flank:"vec3 flank(float deep, float light) { return mix(vec3(0.44, 0.30, 0.13), vec3(0.09, 0.06, 0.03), deep) * (0.45 + 0.9 * light); }",skin:`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    float sky = smoothstep(0.35, -0.7, r.y), wear = fbm(q * vec2(5.0, 6.0));
    vec3 brass = mix(vec3(0.46, 0.29, 0.10), vec3(1.0, 0.86, 0.52), sky * 0.62 + 0.42 * wear);
    // Engraved with fine slanting lines; green where the rain has sat.
    brass *= 1.0 - 0.20 * smoothstep(0.30, 0.10, abs(fract((q.x + q.y * 0.6) * 17.0) - 0.5)) * (1.0 - edge) * smoothstep(-0.28, 0.1, v);
    brass = mix(brass, vec3(0.22, 0.52, 0.44) * (0.6 + 0.6 * wear), smoothstep(0.58, 0.78, fbm(q * 3.1 + 7.0)) * 0.55 * (1.0 - edge));
    brass = mix(brass, uC * 0.95, smoothstep(0.05, 0.40, v) * 0.42);
    brass += edge * max(dot(n, normalize(vec3(-0.45, -0.80, 0.40))) - 0.25, 0.0) * vec3(1.2, 1.05, 0.7);
    brass *= 1.0 - edge * 0.65 * clamp(dot(n, vec3(0.35, 0.85, 0.0)) * 1.5, 0.0, 1.0);
    return brass + vec3(0.60, 0.50, 0.32) * sheen(p, r) * (0.4 + edge);
}`},ribbon:{n:3,half:.34,tail:1500,spin:.0016,lean:.8,glsl:`vec4 silk(float s, float y, float j)
{
    float a = 0.30 * sin(s * 7.0 + j * 2.0), f = 0.0;
    for (float i = 0.0; i < 3.0; i++) { float at = a + (i - 1.0) * (0.42 - 0.20 * s), w = 0.085 * (1.0 - 0.35 * abs(i - 1.0)) * smoothstep(0.0, 0.25, s) * smoothstep(1.0 - 0.18 * i, 0.55, s) + 0.012; f = max(f, smoothstep(w + 0.05, w - 0.02, abs(y - at)) * smoothstep(0.02 + 0.10 * i, 0.12 + 0.10 * i, s)); }
    return vec4(mix(vec3(1.0, 0.97, 0.88), uC, 0.30), 1.0) * f * 0.9;
}`},air:{n:64,fly:`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    off = vec2((r.z - 0.75) * (W + 3.0) + (2.2 + 2.6 * k.z) * a, (r.w - 0.5) * 3.6 - 0.5 * a + 0.30 * sin(a * 7.0 + k.x * 6.28));
    size *= 2.1; spin = r.w * 6.28 + a * (3.0 + 3.0 * k.y);
}`,mote:`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    solid = 1.0;
    if (uKind == 2 || uKind == 5) { d = max(abs(q.x + 0.15 * q.y) * 1.25, abs(q.y) * 1.7); col = mix(vec3(0.93, 0.84, 0.64), vec3(0.72, 0.58, 0.38), smoothstep(-0.6, 0.6, q.y)); }
    else if (uKind == 1 || uKind == 6) { d = length(vec2(q.x * 0.9, (q.y + 0.22 * q.x * q.x) * 4.2)) + 0.12 * step(0.86, fract(q.x * 6.0)); col = mix(vec3(1.0), uC, 0.25) * (0.75 + 0.25 * step(0.05, abs(q.y + 0.22 * q.x * q.x))); }
    else if (uKind == 4) { d = r * 1.35; col = mix(vec3(0.62, 0.42, 0.14), vec3(1.0, 0.86, 0.46), smoothstep(0.7, -0.6, q.y + q.x)); }
    else { d = length(vec2(q.x * 0.85, q.y * (2.1 + 0.9 * q.x))); col = mix(uC * 0.8, vec3(0.86, 0.56, 0.24), seed) * (0.7 + 0.45 * smoothstep(0.0, 0.10, abs(q.y))); }
}`},scenes:`
vec3 INK() { return vec3(0.24, 0.13, 0.06); }
// A sheet of old paper: b half its size. Its edge is torn and browned.
float sheet(vec2 p, vec2 b, inout vec4 o, float k)
{
    float rag = 0.05 * (fbm(p * 7.0) - 0.5) + 0.02 * (vn(p * 31.0) - 0.5), d = box(p, b - 0.03) - 0.03 + rag;
    vec3 c = mix(vec3(0.95, 0.86, 0.66), vec3(0.78, 0.62, 0.40), fbm(p * 2.7 + 3.0)) * (0.95 + 0.06 * vn(p * 120.0));
    c = mix(c, vec3(0.42, 0.25, 0.11), smoothstep(-0.12, 0.0, d) * 0.85);
    // Folded once in each direction.
    c *= 1.0 - 0.13 * exp(-pow((abs(p.x) - b.x * 0.36) / 0.012, 2.0)) - 0.10 * exp(-pow(p.y / 0.012, 2.0));
    put(o, vec3(0.0), soft(d - 0.03, 0.08) * 0.45 * k); put(o, c, fill(d) * k * 0.97);
    return fill(d) * k;
}
// Races & beings: something has walked over the map, and its tracks come one after the other.
void s0(vec2 p, inout vec4 o)
{
    float in1 = sheet(p, vec2(1.02, 0.78) * mix(0.7, 1.0, part(0.0, 0.35)), o, part(0.0, 0.3));
    float land = fbm(p * 1.7 + 11.0); put(o, INK(), in1 * (pen(abs(land - 0.46), 0.006) * 0.55 + smoothstep(0.012, 0.0, abs(fract(land * 14.0) - 0.5) * 0.06) * 0.10));
    for (float i = 0.0; i < 9.0; i++)
    {
        float f = i / 8.0, k = part(0.18 + f * 0.62, 0.32 + f * 0.62); vec2 c = vec2(mix(-0.86, 0.86, f), 0.30 * sin(f * 5.2 + 0.4) + 0.06), dir = normalize(vec2(1.72, 0.30 * 5.2 * cos(f * 5.2 + 0.4)));
        vec2 q = p - c, l = vec2(dot(q, dir), dot(q, vec2(-dir.y, dir.x))); l.y += mod(i, 2.0) < 0.5 ? 0.075 : -0.075; l *= mix(1.5, 1.0, k);
        // A paw: a pad and four toes with claws.
        float d = length(l * vec2(1.0, 0.82)) - 0.058;
        for (float t = 0.0; t < 4.0; t++) { float a = (t - 1.5) * 0.44; vec2 u = vec2(cos(a), sin(a)); d = min(d, length((l - u * 0.108) * rot(-a) * vec2(0.72, 1.0)) - 0.022); d = min(d, seg(l, u * 0.140, u * 0.172) - 0.004); }
        put(o, mix(INK(), uC * uC * 0.35, 0.45), fill(d) * k * in1 * 0.92); lit(o, uC, halo(d, 20.0) * k * (1.0 - part(0.42 + f * 0.62, 0.95 + f * 0.62)) * 0.8 * in1);
    }
}
// Affiliations: a ship's sail takes the wind.
void s1(vec2 p, inout vec4 o)
{
    float k = part(0.05, 0.6), belly = k * (0.92 + 0.08 * sin(uTime * 1.3)), top = -0.80;
    put(o, mix(vec3(0.20, 0.12, 0.07), vec3(0.62, 0.42, 0.25), smoothstep(0.04, -0.03, p.x)), fill(box(p - vec2(0.0, 0.0), vec2(0.035, 1.12))) * part(0.0, 0.2));
    float y = (p.y - top) / 1.42, w = 0.70 + 0.20 * belly * sin(clamp(y, 0.0, 1.0) * PI * 0.85) + 0.03 * y, foot = top + 1.42 * mix(0.12, 1.0, k) + 0.17 * belly * (1.0 - pow(abs(p.x) / w, 2.0)) - 0.10;
    float d = max(abs(p.x) - w, max(top - p.y, p.y - foot)), u = p.x / w;
    float seam2 = abs(fract(u * 3.0 + 0.5) - 0.5), fold = 0.5 + 0.5 * cos(u * 3.0 * PI * 2.0 + sin(p.y * 3.0 + uTime) * 0.5), round2 = sqrt(max(1.0 - u * u * 0.75, 0.0)) * (0.62 + 0.45 * sin(clamp(y, 0.0, 1.0) * PI * 0.9));
    vec3 cloth = mix(vec3(0.97, 0.92, 0.80), mix(uC, vec3(0.9, 0.78, 0.5), 0.15), step(0.5, fract(u * 1.5 + 0.25))) * mix(0.55, 1.05, round2) * (0.90 + 0.12 * fold) * (0.96 + 0.05 * vn(p * vec2(140.0, 90.0)));
    cloth *= 1.0 - 0.28 * smoothstep(0.035, 0.0, seam2) - 0.35 * smoothstep(-0.05, 0.0, d);
    put(o, vec3(0.0), soft(d - 0.02, 0.06) * 0.35 * k); put(o, cloth, fill(d));
    // Reef lines, and ropes down to the deck.
    put(o, vec3(0.45, 0.32, 0.18), fill(d) * smoothstep(0.35, 0.0, abs(fract(u * 14.0) - 0.5)) * fill(abs(y - 0.33) * 1.4 - 0.022) * 0.7);
    for (float s = -1.0; s < 2.0; s += 2.0) put(o, vec3(0.55, 0.42, 0.26), pen(seg(p, vec2(s * w * 0.99, foot - 0.03), vec2(s * 0.95, 1.10)), 0.006) * k);
    float yard = box(p - vec2(0.0, top), vec2(0.86 * part(0.0, 0.22), 0.028)) - 0.012; put(o, mix(vec3(0.18, 0.10, 0.06), vec3(0.68, 0.46, 0.28), smoothstep(0.03, -0.03, p.y - top)), fill(yard));
    // The pennant over it.
    vec2 q = p - vec2(0.03, -1.05); float fl = 0.035 * sin(q.x * 11.0 - uTime * 3.4) * q.x * 2.4, L = 0.52 * part(0.2, 0.55); put(o, uC * mix(0.72, 1.05, 0.5 + 0.5 * cos(q.x * 11.0 - uTime * 3.4)), fill(max(abs(q.y - fl) - 0.065 * (1.0 - q.x / max(L, 0.01)), max(-q.x, q.x - L))));
}
// World building: the map draws itself, coast first, then hills, then the way to the cross.
void s2(vec2 p, inout vec4 o)
{
    float in1 = sheet(p, vec2(1.02, 0.80) * vec2(mix(0.15, 1.0, part(0.0, 0.35)), 1.0), o, part(0.0, 0.2)), k = part(0.18, 0.62);
    float land = fbm(p * 1.55 + 2.3) - 0.10 * length(p) + 0.02, coast = abs(land - 0.42), seen = smoothstep(k * 2.6 - 1.3, k * 2.6 - 1.55, p.x);
    put(o, mix(vec3(0.45, 0.66, 0.68), uC, 0.35), in1 * seen * smoothstep(0.425, 0.40, land) * 0.42);
    put(o, INK(), in1 * seen * (fill(coast - 0.007) + 0.45 * step(land, 0.42) * (pen(land - 0.39, 0.0035) + pen(land - 0.365, 0.0025))) * 0.9);
    vec2 g = p * vec2(6.0, 7.5), c = floor(g); float s = h21(c + 4.0); vec2 q = fract(g) - vec2(0.5, 0.72); float hill = fbm((c + 0.5) / vec2(6.0, 7.5) * 1.55 + 2.3);
    if (s > 0.52 && hill > 0.47 && length(c / vec2(6.0, 7.5)) < 0.8) { float m = part(0.35 + 0.3 * s, 0.55 + 0.3 * s), h = 0.55 * m, d = max(abs(q.x) * 1.35 + q.y + h * 0.2, 0.0), e = abs(q.x) * 1.25 + (q.y + h) ; put(o, INK(), in1 * (pen((q.y + h - abs(q.x) * 1.25) * 0.10, 0.006) * step(q.y, 0.0) * step(-h, q.y) + step(0.0, q.x) * step(abs(q.x) * 1.25, q.y + h) * step(q.y, 0.0) * 0.35) * m); d += e; }
    // The way.
    float at, dist = bezier(p, vec2(-0.78, 0.46), vec2(-0.10, -0.75), vec2(0.30, 0.10), at), at2, dist2 = bezier(p, vec2(0.30, 0.10), vec2(0.55, 0.62), vec2(0.74, -0.28), at2), go = part(0.40, 0.92) * 2.0;
    float dash = max(fill(dist - 0.012) * step(0.42, fract(at * 13.0)) * step(at, go), fill(dist2 - 0.012) * step(0.42, fract(at2 * 13.0)) * step(at2 + 1.0, go));
    put(o, vec3(0.72, 0.12, 0.08), dash * in1);
    float x = part(0.82, 1.0); vec2 z = p - vec2(0.74, -0.33); float cr = min(seg(z, vec2(-0.07), vec2(0.07)), seg(z, vec2(-0.07, 0.07), vec2(0.07, -0.07))) - 0.017 * x; put(o, vec3(0.72, 0.10, 0.07), fill(cr) * x * in1); lit(o, uC, halo(cr, 14.0) * x * 0.6);
}
// Magic & abilities: a compass whose needle swings, and finds it.
void s3(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.4), r = length(p), a = atan(p.x, -p.y), R = 0.92;
    vec3 brass = mix(vec3(0.34, 0.20, 0.07), vec3(1.0, 0.86, 0.52), 0.5 + 0.5 * sin(a * 2.0 - 0.8 + 3.0 * smoothstep(0.80, 0.95, r)));
    put(o, vec3(0.0), soft(r - R - 0.02, 0.08) * 0.5 * k); put(o, brass, fill(r - R) * k);
    vec3 dial = mix(vec3(0.97, 0.93, 0.82), vec3(0.80, 0.70, 0.50), smoothstep(0.2, 0.8, r)); dial = mix(dial, uC * 0.75, 0.20); put(o, dial, fill(r - 0.79) * k); put(o, vec3(0.0), fill(r - 0.79) * smoothstep(0.66, 0.79, r) * 0.35 * k);
    float tk = abs(mod(a + PI / 72.0, PI / 36.0) - PI / 72.0) * r, big = abs(mod(a + PI / 8.0, PI / 4.0) - PI / 8.0) * r, round2 = part(0.15, 0.6) * PI;
    put(o, vec3(0.16, 0.10, 0.06), k * step(abs(a), round2) * max(fill(tk - 0.0035) * step(0.69, r) * step(r, 0.75), fill(big - 0.007) * step(0.64, r) * step(r, 0.76)));
    float rose = min(starry(rot(PI / 4.0) * p, 4.0, 0.44, 0.22), 9.0), rose2 = starry(p, 4.0, 0.64, 0.17), half2 = step(0.0, sin(a * 4.0)); float kr = part(0.25, 0.7);
    put(o, mix(vec3(0.62, 0.44, 0.22), vec3(0.88, 0.74, 0.48), half2), fill(rose) * kr); put(o, mix(uC * uC * 0.42, uC, half2), fill(rose2) * kr); put(o, vec3(0.16, 0.10, 0.06), (pen(rose2, 0.004) + pen(r - 0.50, 0.003) + pen(r - 0.62, 0.003)) * kr * 0.8);
    float swing = 2.4 * exp(-uTime * 1.05) * cos(uTime * 3.1) + 0.10; vec2 q = rot(swing) * p; float w = 0.070 * (1.0 - abs(q.y) / 0.70), nd = max(abs(q.x) - w, abs(q.y) - 0.70);
    put(o, vec3(0.0), soft(max(abs(q.x - 0.02) - w, abs(q.y + 0.03) - 0.70), 0.03) * 0.35 * kr);
    put(o, (q.y < 0.0 ? vec3(0.86, 0.16, 0.10) : vec3(0.93, 0.93, 0.96)) * (q.x < 0.0 ? 1.0 : 0.66), fill(nd) * kr); put(o, brass * 1.1, fill(r - 0.055) * kr);
    // The glass over it, and light where it points.
    lit(o, vec3(1.0), smoothstep(0.03, 0.0, abs(length(p - vec2(0.18, 0.24)) - 0.92)) * fill(r - 0.76) * 0.22 * k); lit(o, uC, halo(length(rot(swing) * p - vec2(0.0, -0.80)), 7.0) * part(0.6, 1.0) * 0.9);
}
// Artifacts & relics: a chest, and what lies in it lights the lid.
void s4(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.25), open = part(0.22, 0.75), Y = 0.18;
    float beam = smoothstep(0.55 + 0.75 * (Y - p.y), 0.05, abs(p.x)) * smoothstep(Y + 0.05, Y - 0.10, p.y) * exp((p.y - Y) * 1.5); beam *= 0.70 + 0.5 * vn(vec2(atan(p.x, Y + 0.35 - p.y) * 15.0, uTime * 0.25));
    lit(o, mix(vec3(1.0, 0.86, 0.50), uC, 0.30), beam * open * 0.95);
    // The lid: it turns up and back, so we come to see its inside.
    float lh = mix(0.34, 0.50, open), ly = Y - lh * open * 0.92, W2 = 0.74 - 0.05 * open; vec2 q = p - vec2(0.0, ly);
    float arch = max(abs(q.x) - W2, max(q.y - (open > 0.0 ? lh * open * 0.95 : 0.0), -(q.y + lh * (1.0 - open * 0.45) * sqrt(max(1.0 - pow(q.x / W2, 2.0) * 0.40, 0.0)))));
    float pl = abs(fract(q.y * 7.0) - 0.5); vec3 wood = mix(vec3(0.24, 0.12, 0.05), vec3(0.58, 0.34, 0.16), fbm(p * vec2(3.0, 30.0))) * (1.0 - 0.45 * smoothstep(0.06, 0.0, pl));
    vec3 inner = wood * mix(vec3(0.30), vec3(1.9, 1.5, 0.9), smoothstep(-lh * 0.6, lh * open, q.y) * open); vec3 lid = mix(wood * 1.05, inner, smoothstep(0.1, 0.5, open));
    float band = min(abs(abs(q.x) - 0.40) - 0.045, -(arch + 0.055)); vec3 iron = mix(vec3(0.30, 0.20, 0.08), vec3(1.0, 0.84, 0.48), smoothstep(0.25, -0.35, q.y + 0.10 * sin(q.x * 9.0)));
    put(o, vec3(0.0), soft(arch - 0.02, 0.07) * 0.5 * k); put(o, lid, fill(arch) * k); put(o, iron * (1.0 - 0.35 * open), fill(max(arch, min(abs(abs(q.x) - 0.40) - 0.045, 1.0))) * k); put(o, iron, pen(arch + 0.022, 0.020) * step(arch, 0.0) * k);
    // Gold in it.
    float heap = p.y - (Y + 0.05 - 0.10 * sqrt(max(1.0 - pow(p.x / 0.62, 2.0), 0.0)) * open - 0.02 * vn(vec2(p.x * 24.0, 3.0))), gx = step(abs(p.x), 0.64); vec2 cg = p * vec2(20.0, 30.0); float coin = length(fract(cg + vec2(0.5 * mod(floor(cg.y), 2.0), 0.0)) - 0.5);
    put(o, mix(vec3(0.70, 0.42, 0.10), vec3(1.0, 0.92, 0.58), smoothstep(0.5, 0.1, coin) * (0.7 + 0.3 * sin(floor(cg.x) * 3.0 + uTime * 0.9))), fill(-heap) * gx * step(p.y, Y + 0.10) * open);
    // The box.
    vec2 b = p - vec2(0.0, Y + 0.34); float d = box(b, vec2(0.76, 0.29)) - 0.02; vec3 w2 = mix(vec3(0.26, 0.13, 0.055), vec3(0.66, 0.39, 0.18), fbm(p * vec2(3.0, 34.0) + 5.0)) * (1.0 - 0.5 * smoothstep(0.06, 0.0, abs(fract(b.y * 5.4) - 0.5))) * mix(1.15, 0.65, smoothstep(-0.3, 0.3, b.y));
    put(o, vec3(0.0), soft(d - 0.02, 0.08) * 0.5 * k); put(o, w2, fill(d) * k); vec3 ir2 = mix(vec3(1.0, 0.86, 0.52), vec3(0.34, 0.21, 0.08), smoothstep(-0.30, 0.30, b.y + 0.06 * sin(b.x * 8.0)));
    put(o, ir2, k * max(fill(max(d, abs(abs(b.x) - 0.42) - 0.05)), fill(max(d, -(d + 0.05))))); put(o, vec3(0.25, 0.15, 0.06), k * fill(length(vec2(abs(abs(b.x) - 0.42), abs(abs(b.y) - 0.18))) - 0.014));
    float lock = box(b - vec2(0.0, -0.20), vec2(0.085, 0.10)) - 0.02; put(o, ir2 * 1.05, fill(lock) * k); put(o, vec3(0.08, 0.04, 0.02), fill(min(length(b - vec2(0.0, -0.21)) - 0.024, box(b - vec2(0.0, -0.17), vec2(0.010, 0.04)))) * k); put(o, uC, fill(length((b - vec2(0.0, -0.30)) * vec2(1.0, 1.0)) - 0.022) * k * 0.0);
}
// Titles & ranks: a letter patent rolls down, with its seal and ribbon.
void s5(vec2 p, inout vec4 o)
{
    float k = part(0.0, 0.62), top = -0.92, H = mix(0.10, 1.66, k), foot = top + H, W2 = 0.74;
    float d = max(abs(p.x) - W2 + 0.012 * (fbm(vec2(p.y * 14.0, 3.0)) - 0.5), max(top - p.y, p.y - foot));
    vec3 c = mix(vec3(0.97, 0.90, 0.72), vec3(0.84, 0.70, 0.47), fbm(p * 2.4)) * (0.95 + 0.06 * vn(p * 120.0)); c *= 1.0 - 0.45 * smoothstep(foot - 0.18, foot, p.y) - 0.30 * smoothstep(top + 0.14, top, p.y); c = mix(c, vec3(0.50, 0.32, 0.15), smoothstep(-0.07, 0.0, d) * 0.6);
    put(o, vec3(0.0), soft(d - 0.03, 0.08) * 0.45); put(o, c, fill(d) * part(0.0, 0.12));
    float fr = pen(box(p - vec2(0.0, top + 0.83), vec2(0.62, 0.70)), 0.005) + pen(box(p - vec2(0.0, top + 0.83), vec2(0.595, 0.675)), 0.002); put(o, INK(), fr * fill(d) * 0.75);
    // Written in a hand nobody can read any more.
    float row = floor((p.y - top) * 12.0), yy = fract((p.y - top) * 12.0) - 0.5, wr = 0.24 * (vn(vec2(p.x * 34.0, row * 3.0)) - 0.5) + 0.16 * sin(p.x * 95.0 + row * 2.0) * vn(vec2(p.x * 13.0, row)); float len = 0.44 + 0.08 * h21(vec2(row, 2.0));
    put(o, INK(), fill((abs(yy - wr) - 0.055) * 0.08) * step(abs(p.x), len) * step(0.18, vn(vec2(p.x * 9.0 + row * 7.0, row))) * step(3.0, row) * step(row, 15.0) * fill(d + 0.05) * 0.72 * step(p.y, foot - 0.1));
    for (float s = -1.0; s < 2.0; s += 2.0) { float y0 = s < 0.0 ? top : foot; float roll = box(p - vec2(0.0, y0), vec2(W2 + 0.03, 0.055)) - 0.012, kn = length((p - vec2((p.x < 0.0 ? -1.0 : 1.0) * (W2 + 0.09), y0)) * vec2(1.0, 0.9)) - 0.055; float sh = smoothstep(-0.06, 0.06, p.y - y0); put(o, mix(vec3(1.0, 0.94, 0.78), vec3(0.50, 0.34, 0.17), sh), fill(roll)); put(o, mix(vec3(1.0, 0.86, 0.52), vec3(0.36, 0.22, 0.08), sh), fill(kn)); }
    float ks = part(0.60, 0.92); vec2 q = (p - vec2(0.40, foot - 0.26)) * mix(1.6, 1.0, ks); float r = length(q), a = atan(q.y, q.x);
    for (float s = -1.0; s < 2.0; s += 2.0) { vec2 t = rot(s * 0.28) * q - vec2(0.0, 0.26); float rb = max(abs(t.x) - 0.055, max(-t.y - 0.22, t.y - 0.20 + 0.05 * (1.0 - abs(t.x) / 0.055))); put(o, uC * mix(0.55, 0.95, smoothstep(-0.05, 0.05, t.x)), fill(rb) * ks); }
    float wax = r - 0.175 - 0.012 * sin(a * 7.0 + 1.0) - 0.008 * sin(a * 11.0); vec3 red = mix(uC * uC * 0.55, uC, smoothstep(0.12, -0.16, q.y + q.x * 0.5 + 0.10 * smoothstep(0.12, 0.13, r)));
    put(o, vec3(0.0), soft(wax - 0.01, 0.04) * 0.4 * ks); put(o, red, fill(wax) * ks); float mk = min(abs(r - 0.125) - 0.006, starry(q, 8.0, 0.095, 0.5)); put(o, uC * uC * 0.35, fill(mk) * ks * 0.75); lit(o, vec3(1.0), exp(-pow(length(q - vec2(-0.07, -0.10)) / 0.05, 2.0)) * 0.45 * ks);
}
// Phenomena: the stars one steers by, over a slow sea.
void s6(vec2 p, inout vec4 o)
{
    float r = length(p * vec2(0.92, 1.0)), sky = smoothstep(1.10, 0.55, r) * part(0.0, 0.35);
    put(o, mix(vec3(0.02, 0.04, 0.13), uC * uC * 0.30, smoothstep(-0.9, 0.4, p.y) * 0.8), sky * 0.80);
    vec2 g = p * 26.0, c = floor(g); float s = h21(c); lit(o, mix(vec3(1.0), uC, 0.4), step(0.90, s) * smoothstep(0.28, 0.0, length(fract(g) - 0.5 - 0.3 * (vec2(h21(c + 2.0), h21(c + 5.0)) - 0.5))) * (0.45 + 0.35 * slow(0.12 + 0.1 * s, s * 40.0)) * sky);
    // A ship among the stars, seven of them, joined one after the other.
    vec2 S[8]; S[0] = vec2(-0.66, -0.20); S[1] = vec2(-0.38, -0.02); S[2] = vec2(0.34, -0.04); S[3] = vec2(0.66, -0.28); S[4] = vec2(0.10, -0.36); S[5] = vec2(0.06, -0.88); S[6] = vec2(-0.36, -0.40); S[7] = vec2(-0.02, -0.02);
    ivec2 J[9]; J[0] = ivec2(0, 1); J[1] = ivec2(1, 2); J[2] = ivec2(2, 3); J[3] = ivec2(3, 4); J[4] = ivec2(4, 5); J[5] = ivec2(5, 6); J[6] = ivec2(6, 0); J[7] = ivec2(4, 7); J[8] = ivec2(5, 3);
    for (int i = 0; i < 9; i++) { float k = part(0.15 + float(i) * 0.075, 0.30 + float(i) * 0.075); vec2 A = S[J[i].x], B = S[J[i].y]; lit(o, mix(uC, vec3(1.0), 0.35), pen(seg(p, A, mix(A, B, k)), 0.0045) * 0.75 * step(0.01, k)); }
    for (int i = 0; i < 8; i++) { vec2 q = p - S[i]; float k = part(0.08 + float(i) * 0.08, 0.30 + float(i) * 0.08), d = length(q); lit(o, vec3(1.0), (exp(-d * 60.0) * 1.6 + exp(-d * 14.0) * 0.30 + exp(-abs(q.x) * 130.0 - abs(q.y) * 22.0) * 0.6 + exp(-abs(q.y) * 130.0 - abs(q.x) * 22.0) * 0.6) * k); }
    for (float i = 0.0; i < 4.0; i++)
    {
        float y0 = 0.42 + i * 0.13, sp = 0.35 + 0.12 * i, w = y0 + 0.035 * sin(p.x * (7.0 - i) + uTime * sp * 2.0 + i * 2.0) + 0.018 * sin(p.x * 15.0 - uTime * sp * 2.6 + i), k = part(0.05 + 0.08 * i, 0.4 + 0.08 * i), in1 = fill(w - p.y) * smoothstep(1.12, 0.75, length(p * vec2(0.95, 1.0))) * k;
        put(o, mix(uC * uC * 0.55, vec3(0.02, 0.05, 0.14), smoothstep(0.0, 0.16, p.y - w)) * (1.1 - 0.12 * i), in1 * 0.95); lit(o, mix(uC, vec3(1.0), 0.55), exp(-abs(p.y - w) * 80.0) * smoothstep(1.05, 0.7, length(p)) * k * 0.65);
    }
}
`}}}]);