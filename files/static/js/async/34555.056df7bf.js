(()=>{"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}let t=`
uniform int uKind; uniform float uD; uniform float uE;
const float PI = 3.14159265;
float px = 0.004;
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, d = p - a; return length(d - e * clamp(dot(d, e) / max(dot(e, e), 1e-6), 0.0, 1.0)); }
// Along a segment 0..1.
float along(vec2 p, vec2 a, vec2 b) { vec2 e = b - a; return clamp(dot(p - a, e) / max(dot(e, e), 1e-6), 0.0, 1.0); }
float ring(vec2 p, float r) { return abs(length(p) - r); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float tri(vec2 p, vec2 a, vec2 b, vec2 c)
{
    vec2 e0 = b - a, e1 = c - b, e2 = a - c, v0 = p - a, v1 = p - b, v2 = p - c;
    vec2 q0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0), q1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0), q2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
    float s = sign(e0.x * e2.y - e0.y * e2.x);
    vec2 d = min(min(vec2(dot(q0, q0), s * (v0.x * e0.y - v0.y * e0.x)), vec2(dot(q1, q1), s * (v1.x * e1.y - v1.y * e1.x))), vec2(dot(q2, q2), s * (v2.x * e2.y - v2.y * e2.x)));
    return -sqrt(d.x) * sign(d.y);
}
// A star of n points, its tips at R, its inner corners at R * m.
float starry(vec2 p, float n, float R, float m)
{
    float an = PI / n, a = mod(atan(p.x, -p.y) + an, 2.0 * an) - an; vec2 q = length(p) * vec2(abs(sin(a)), cos(a));
    vec2 A = vec2(0.0, R), B = R * m * vec2(sin(an), cos(an)), e = B - A, d = q - A;
    vec2 w = d - e * clamp(dot(d, e) / dot(e, e), 0.0, 1.0);
    return length(w) * sign(d.x * e.y - d.y * e.x) * -1.0;
}
float bezier(vec2 p, vec2 A, vec2 B, vec2 C, out float at)
{
    float best = 9.0; at = 0.0; vec2 was = A;
    for (int i = 1; i <= 14; i++) { float f = float(i) / 14.0; vec2 q = mix(mix(A, B, f), mix(B, C, f), f); float d = seg(p, was, q); if (d < best) { best = d; at = f - (1.0 - along(p, was, q)) / 14.0; } was = q; }
    return best;
}
float fill(float d) { return smoothstep(px, -px, d); }
// A soft edge w wide.
float soft(float d, float w) { return smoothstep(w, -w, d); }
float pen(float d, float w) { return smoothstep(w + px, max(w - px, 0.0), abs(d)); }
float halo(float d, float k) { return exp(-max(d, 0.0) * k); }
// This part of the drawing: 0 before a, 1 from b on.
float part(float a, float b) { return smoothstep(a, b, uD); }
// Slow, for ever: rounds a second (under 1).
float slow(float f, float at) { return 0.5 + 0.5 * sin(uTime * f * 2.0 * PI + at); }
// Covers what is there; lights it.
void put(inout vec4 o, vec3 c, float a) { a = clamp(a, 0.0, 1.0); o = vec4(clamp(c, 0.0, 1.0) * a + o.rgb * (1.0 - a), a + o.a * (1.0 - a)); }
void lit(inout vec4 o, vec3 c, float f) { o.rgb += c * max(f, 0.0) * (1.0 - o.rgb * 0.7); o.a = max(o.a, min(max(o.r, max(o.g, o.b)), 1.0)); }
`,a=`
precision highp int;
float h21(vec2 p) { ivec2 i = ivec2(floor(p * 64.0 + 0.5)); uint h = uint(i.x) * 374761393u + uint(i.y) * 668265263u; h = (h ^ (h >> 13u)) * 1274126177u; h = (h ^ (h >> 15u)) * 2246822519u; return float((h ^ (h >> 16u)) & 0xffffffu) / 16777216.0; }
float sq(float x) { return x * x; }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + 1.0), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * 0.55 + vn(p * 2.03 + 7.1) * 0.29 + vn(p * 4.1 + 3.7) * 0.16; }
`,o=`
struct Mat { vec3 base; float metal; float rough; float coat; float thin; vec3 glow; };
vec2 h22(vec2 p) { return vec2(h21(p), h21(p + 17.31)); }
float ridge(vec2 p) { return 1.0 - abs(2.0 * vn(p) - 1.0); }
float rfbm(vec2 p) { return ridge(p) * 0.55 + ridge(p * 2.13 + 3.3) * 0.29 + ridge(p * 4.31 + 9.1) * 0.16; }
float grain(vec2 p) { return vn(p) * 0.5 + vn(p * 2.7 + 5.0) * 0.3 + h21(floor(p * 5.0)) * 0.2; }
// Noise without a grid to be seen in it, and several sizes of it, each turned: smoke, flame, water. About 0..1, its middle 0.5.
float gn(vec2 p)
{
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); vec4 a = vec4(h21(i), h21(i + vec2(1.0, 0.0)), h21(i + vec2(0.0, 1.0)), h21(i + 1.0)) * 6.2832, c = cos(a), s = sin(a);
    return 0.5 + 0.75 * mix(mix(c.x * f.x + s.x * f.y, c.y * (f.x - 1.0) + s.y * f.y, u.x), mix(c.z * f.x + s.z * (f.y - 1.0), c.w * (f.x - 1.0) + s.w * (f.y - 1.0), u.x), u.y);
}
float puffs(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * gn(p); p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.03 + 3.1; a *= 0.5; } return s / 0.96875; }
float billow(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * abs(gn(p) * 2.0 - 1.0); p = mat2(0.8, -0.6, 0.6, 0.8) * p * 2.07 + 5.7; a *= 0.5; } return s / 0.9375; }
vec2 warp(vec2 p, float a, float t) { return p + a * (vec2(fbm(p * 1.7 + t), fbm(p * 1.7 + vec2(5.2, 1.3) - t)) - 0.5); }
// Light through moving water, on whatever is under it.
float caustic(vec2 p, float t) { vec2 q = warp(p, 0.9, t); float a = ridge(q * 2.2 + t), b = ridge(q * 2.2 - t + 7.0); return pow(clamp(min(a, b) * 1.25, 0.0, 1.0), 6.0); }
// Broken into cells: x to the middle of the nearest, y to its border, zw which one.
vec4 cells(vec2 p)
{
    vec2 i = floor(p), f = fract(p), g0 = vec2(0.0), r0 = vec2(0.0); float d = 9.0, e = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)), r = g + 0.1 + 0.8 * h22(i + g) - f; float q = dot(r, r); if (q < d) { d = q; g0 = g; r0 = r; } }
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = g0 + vec2(float(x), float(y)), r = g + 0.1 + 0.8 * h22(i + g) - f; if (dot(r - r0, r - r0) > 1e-4) e = min(e, dot(0.5 * (r0 + r), normalize(r - r0))); }
    return vec4(sqrt(d), e, i + g0);
}
// What glows by heat: 0 black, 0.4 dull red, 0.7 orange, 1 white.
vec3 hot(float t) { t = clamp(t, 0.0, 1.2); return vec3(2.6 * t * t, 1.9 * t * t * t * t, 1.5 * pow(t, 7.0)); }
vec3 kind() { return pow(uC, vec3(2.2)); }
// The colours of a thin film (soap, oil, heat on steel) by its thickness.
vec3 film(float t) { return 0.5 + 0.5 * cos(6.2832 * (t + vec3(0.0, 0.33, 0.67))); }
// The room it stands in, as a mirror sees it: a wide soft lamp above, a strip on either side, a dark floor lit by the kind's colour.
vec3 room(vec3 d, float ro)
{
    float up = -d.y, b = 0.06 + 0.55 * ro;
    vec3 c = mix(vec3(0.022, 0.024, 0.030), vec3(0.22, 0.245, 0.30), smoothstep(-0.45 - b, 0.95 + b, up));
    c += vec3(2.7, 2.55, 2.35) * smoothstep(b, -b, abs(up - 0.60) - 0.20) * smoothstep(b, -b, abs(d.x + 0.12) - 0.70) * mix(1.0, 0.45, ro);
    c += vec3(1.5, 1.6, 1.8) * smoothstep(b, -b, abs(abs(d.x) - 0.80) - 0.07) * smoothstep(0.75 + b, 0.2, abs(d.y)) * mix(1.0, 0.4, ro);
    return c + kind() * smoothstep(0.15 + b, -0.95, up) * 0.17;
}
const vec3 KEY = vec3(-0.446, -0.700, 0.558);
float lobe(vec3 n, vec3 l, float ro) { vec3 h = normalize(l + vec3(0.0, 0.0, 1.0)); float a = max(ro * ro, 0.004), k = max(dot(n, h), 0.0), d = k * k * (a * a - 1.0) + 1.0; return a * a / (3.1416 * d * d); }
// n: which way it faces the room (z to us); ao: how open it lies; sh: how much of the lamp reaches it.
vec3 shade(Mat m, vec3 n, float ao, float sh)
{
    float nv = clamp(n.z, 0.05, 1.0), nl = max(dot(n, KEY), 0.0), fr = pow(1.0 - nv, 5.0), ro = clamp(m.rough, 0.04, 1.0);
    vec3 f0 = mix(vec3(0.04), m.base, m.metal), F = f0 + (max(vec3(1.0 - ro), f0) - f0) * fr, r = reflect(vec3(0.0, 0.0, -1.0), n);
    vec3 dif = m.base * (1.0 - m.metal) * (vec3(1.85, 1.76, 1.62) * nl * sh + mix(vec3(0.07, 0.07, 0.085) + kind() * 0.08, vec3(0.31, 0.345, 0.41), 0.5 - 0.5 * n.y) * ao);
    vec3 spec = F * (min(lobe(n, KEY, ro), 9.0) * nl * sh * 2.2 + room(r, ro) * mix(ao, 1.0, 0.25) * mix(0.55, 1.0, sh));
    vec3 c = dif + spec + m.base * m.thin * (vec3(0.45) + kind() * 0.7) * (0.35 + 0.65 * ao);
    float cf = m.coat * (0.04 + 0.96 * fr); c = c * (1.0 - cf) + cf * room(r, 0.03) * 1.2 + m.coat * min(lobe(n, KEY, 0.10), 20.0) * 0.045 * nl * sh;
    return c + m.glow;
}
vec3 tone(vec3 c) { c *= 0.76; return pow(clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0), vec3(1.0 / 2.2)); }
`,i=`
uniform float uHit, uBold;
// Something solid: its base colour, which way it faces, how covering.
void lay(inout vec4 o, Mat m, vec3 n, float ao, float sh, float a) { if (a > 0.002) put(o, tone(shade(m, normalize(n), ao, sh)), a); }
float cloud(vec2 p, float t) { vec2 w = vec2(gn(p * 0.8 + t), gn(p * 0.8 + vec2(7.2, 3.3) - t)) - 0.5; p += w * 0.9 + vec2(0.0, t); return puffs(p) * 0.66 + billow(p * 0.95 + 2.0) * 0.52 + 0.02; }
// Smoke, mist, dust, cloud: thick 0..1 where it may be; lit from the upper left, the word's light through its thin parts.
void smoke(inout vec4 o, vec2 p, float thick, float scale, float t, vec3 dark, vec3 pale, float through)
{
    if (thick <= 0.002) return;
    vec2 q = p * scale; float d = cloud(q, t), l = cloud(q + vec2(-0.13, -0.20), t), a = smoothstep(0.0, 0.42, (d - 0.5) * 1.5 + thick * 1.05 - 0.42);
    float light = clamp(0.44 + (d - l) * 3.0 + (d - 0.5) * 0.75, 0.0, 1.0);
    put(o, mix(dark, pale, light * light * (3.0 - 2.0 * light)), a * a * 0.96); lit(o, uC, (1.0 - a) * a * 0.9 * through + a * through * 0.08);
}
// Fire: thick as above, it streams up; hot() by how deep in it.
void fire(inout vec4 o, vec2 p, float thick, float scale, float t, vec3 tint)
{
    if (thick <= 0.002) return;
    vec2 q = vec2(p.x * scale, p.y * scale * 0.50 + t), w = vec2(gn(q * 0.75 + vec2(0.0, t * 0.25)), gn(q * 0.75 + vec2(9.0, t * 0.2))) - 0.5; q += w * vec2(1.9, 1.1);
    float n = puffs(q), lick = 1.0 - abs(2.0 * gn(q * vec2(1.7, 0.8) + 4.0) - 1.0), f = clamp(thick * 1.18 + (n - 0.5) * 2.1 + (lick - 0.72) * 0.55 - 0.40, 0.0, 1.0);
    put(o, tone(hot(0.34 + 0.60 * f * f + 0.12 * f) * tint * 1.45), smoothstep(0.02, 0.34, f) * 0.95); lit(o, uC * tint, smoothstep(0.0, 0.2, thick) * 0.03);
}
// Noise in straight pieces: what jumps from place to place.
float jag(float x, float s) { float i = floor(x); return mix(h21(vec2(i, s)), h21(vec2(i + 1.0, s)), fract(x)) - 0.5; }
// How far to a bolt from A to B, jagged at every size.
float bolt(vec2 p, vec2 A, vec2 B, float seed, float wild)
{
    vec2 e = B - A; float L = length(e); vec2 x = e / L, d = p - A; float s = clamp(dot(d, x), 0.0, L), y = dot(d, vec2(-x.y, x.x)), hold = smoothstep(0.0, 0.12, s) * smoothstep(L, L - 0.12, s);
    y -= wild * hold * (jag(s * 5.0, seed) * 0.24 + jag(s * 13.0, seed + 3.0) * 0.13 + jag(s * 33.0, seed + 7.0) * 0.055 + jag(s * 80.0, seed + 9.0) * 0.022);
    return length(vec2(y, dot(d, x) - s));
}
// Which way a height (in the scene's own measure) faces, by the pixels beside it: only at the top of a scene, never inside an if.
vec3 nrm(float h, float k)
{
    vec2 q = vQ / uHalf.x * 1.25, g = inverse(transpose(mat2(dFdx(q), dFdy(q)))) * vec2(dFdx(h), dFdy(h));
    return normalize(vec3(-clamp(g * k, -4.0, 4.0), 1.0));
}
vec4 four(float i, float seed) { return vec4(h21(vec2(i, seed)), h21(vec2(i + 0.37, seed + 3.1)), h21(vec2(i + 0.71, seed + 7.7)), h21(vec2(i + 0.13, seed + 11.3))); }
mat3 turned(vec3 a) { vec3 c = cos(a), s = sin(a); return mat3(c.y * c.z, c.y * s.z, -s.y, s.x * s.y * c.z - c.x * s.z, s.x * s.y * s.z + c.x * c.z, s.x * c.y, c.x * s.y * c.z + s.x * s.z, c.x * s.y * s.z - s.x * c.z, c.x * c.y); }
// A solid of nine flat faces, seen from here: d from its middle, half: its half sizes, M: how it is turned. xyz the face we see, w how thick it is there (0 and less: beside it).
vec4 lump(vec2 d, vec3 hf, mat3 M, vec4 r)
{
    float top = 9.0, low = -9.0; vec3 best = vec3(0.0, 0.0, 1.0);
    for (int i = 0; i < 9; i++)
    {
        float f = float(i), g = mod(f, 2.0) * 2.0 - 1.0; vec3 j = vec3(h21(vec2(f, r.x * 9.0)), h21(vec2(f, r.y * 9.0 + 2.0)), h21(vec2(f, r.z * 9.0 + 5.0))) - 0.5, n; float h;
        if (i < 6) { vec3 ax = i < 2 ? vec3(1.0, 0.0, 0.0) : i < 4 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0); n = normalize(ax * g + j * 0.7); h = dot(ax, hf) * (0.75 + 0.5 * h21(vec2(f, r.w * 7.0))); }
        else { n = normalize(j + 0.001); h = dot(abs(n), hf) * (0.50 + 0.2 * r.w); }
        n = M * n; float e = h - dot(n.xy, d);
        if (abs(n.z) < 0.02) { if (e < 0.0) top = -9.0; }
        else if (n.z > 0.0) { if (e / n.z < top) { top = e / n.z; best = n; } }
        else low = max(low, e / n.z);
    }
    return vec4(best, top - low);
}
// Pieces of a solid thrown out of c: n of them, each cut, turned, sized and lit as itself. at 0..1 how far on they are, R how far they get, sz their size, lie: 1 lumps, small: flakes.
void flung(inout vec4 o, vec2 p, Mat m, int n, float seed, float at, float R, float sz, float lie, float a)
{
    if (a < 0.003 || at < 0.003) return;
    for (int i = 0; i < n; i++)
    {
        vec4 r = four(float(i), seed); float an = (float(i) + r.x * 0.9) / float(n) * 6.2832, s = sz * (0.30 + 0.95 * r.z * r.z) * (0.4 + 0.6 * at);
        vec2 d = p - vec2(cos(an), sin(an) * 0.86) * R * (0.42 + 0.58 * r.y) * at - vec2(0.0, 0.10 * uTime * 0.2 * r.w);
        if (dot(d, d) > s * s * 4.0) continue;
        vec4 q = lump(d / s, vec3(0.75 + 0.5 * r.y, 0.62, 0.62 * lie), turned(vec3(r.x, r.y, r.w) * 6.28 + uTime * (vec3(r.y, r.w, r.x) - 0.5) * 1.5), r);
        Mat k = m; k.base *= 0.72 + 0.5 * r.w; vec3 nn = normalize(q.xyz + (vec3(vn(d / s * 7.0 + r.xy * 9.0), vn(d / s * 7.0 + r.zw * 9.0), 0.5) - 0.5) * 0.5 * m.rough);
        lay(o, k, nn, 0.9, 1.0, a * smoothstep(0.0, 0.10 + px / s * 2.0, q.w));
    }
}
// A crystal from A along dir (one long): six sides and a point. grow 0..1.
void crystal(inout vec4 o, vec2 p, Mat m, vec2 A, vec2 dir, float L, float w, vec4 r, float grow)
{
    vec2 d = p - A, y2 = vec2(-dir.y, dir.x); float x = dot(d, dir), y = dot(d, y2); L *= grow; w *= 0.35 + 0.65 * grow;
    float tip = w * (1.3 + r.x), ww = w * clamp((L - x) / tip, 0.0, 1.0) * (0.86 + 0.14 * clamp(x / max(L, 1e-3), 0.0, 1.0)); if (x < 0.0 || x > L || ww <= 0.0 || abs(y) > w) return;
    float k = y / ww + (r.y - 0.5) * 0.5, side = k < -0.36 ? -0.92 : k < 0.40 ? 0.06 + (r.z - 0.5) * 0.5 : 0.92, point = step(L - tip, x);
    vec3 n = normalize(vec3(y2 * side + dir * point * (0.55 + 0.3 * r.w), sqrt(max(1.0 - side * side, 0.12))));
    float line = smoothstep(0.05, 0.0, min(abs(k + 0.36), abs(k - 0.40))) * 0.5, in2 = rfbm(d * 9.0 + r.xy * 20.0); m.base *= 0.75 + 0.5 * in2; m.glow += m.base * line * 0.8; m.thin *= 0.4 + 1.2 * smoothstep(0.55, 0.9, in2);
    lay(o, m, n + vec3(vn(d * 40.0) - 0.5, vn(d * 40.0 + 9.0) - 0.5, 0.0) * 0.10, 1.0, 1.0, smoothstep(0.0, px * 1.5, ww - abs(y)) * smoothstep(0.0, 0.05, x));
}
// Liquid thrown out from the middle: how far outside of it (below 0 inside): arms with a bead at their end, and beads that broke off.
float splat(vec2 p, int n, float seed, float grow, float R)
{
    float an0 = atan(p.y, p.x), d = length(p * vec2(1.0, 1.08)) - R * grow * (0.40 + 0.16 * gn(vec2(cos(an0), sin(an0)) * 1.7 + seed) + 0.10 * gn(vec2(cos(an0), sin(an0)) * 4.5 + seed));
    for (int i = 0; i < n; i++)
    {
        vec4 r = four(float(i), seed); float an = (float(i) + 0.9 * r.x) / float(n) * 6.2832, L = R * (0.46 + 0.54 * r.y * r.y) * grow, w = R * (0.014 + 0.030 * r.z * r.z); vec2 e = vec2(cos(an), sin(an)), q = vec2(dot(p, e), dot(p, vec2(-e.y, e.x))); if (q.x < 0.0) continue;
        q.y += 0.10 * R * (r.w - 0.5) * sin(q.x / R * 4.0); float x = clamp(q.x / L, 0.0, 1.0);
        d = smin(d, max(abs(q.y) - w * (0.45 + 5.5 * pow(1.0 - x, 2.4)), q.x - L), 0.05 * R); d = smin(d, length((q - vec2(L, 0.0)) * vec2(0.72, 1.0)) - w * (0.8 + 0.9 * r.w) * grow, 0.022 * R);
        d = min(d, length((q - vec2(L * (1.10 + 0.10 * r.z), 0.0)) * vec2(0.62, 1.0)) - w * 0.85 * r.x * grow); d = min(d, length((q - vec2(L * (1.22 + 0.16 * r.x), 0.01 * r.w)) * vec2(0.75, 1.0)) - w * 0.55 * r.z * grow);
    }
    return d;
}
// A liquid's or a soft thing's body by how far outside of it we are: domed w wide at its edge, bumpy by h.
void wet(inout vec4 o, float d, float w, Mat m, float h, float a) { float x = clamp(-d / w, 0.0, 1.0); vec3 n = nrm(w * sqrt(1.0 - (1.0 - x) * (1.0 - x)) + h, 1.0); lay(o, m, n, 0.6 + 0.4 * x, 1.0, a * smoothstep(px, -px, d)); }
// A round cord by how far across (y, w wide) it is; ax its way; tw: strands to a length (0 smooth), s along.
void cord(inout vec4 o, Mat m, vec2 ax, float y, float w, float s, float tw, float a)
{
    float k = clamp(y / w, -1.0, 1.0); if (abs(y) > w + px * 2.0) return; float st = tw > 0.0 ? fract(s * tw + k * 0.42) : 0.5, lo = tw > 0.0 ? smoothstep(0.0, 0.22, st) * smoothstep(1.0, 0.78, st) : 1.0;
    vec3 n = normalize(vec3(vec2(-ax.y, ax.x) * k * 0.95 + ax * (tw > 0.0 ? (st - 0.5) * 1.1 : 0.0), sqrt(1.0 - k * k * 0.9)));
    m.base *= (0.55 + 0.45 * lo) * (0.86 + 0.28 * vn(vec2(s * 160.0, k * 9.0))); lay(o, m, n, 0.35 + 0.65 * lo, 1.0, a * smoothstep(w + px, w - px, abs(y)));
}
// A thread from A to B that hangs by sag and wanders by wild: x across it (signed), y how far along (0..1), zw its way there.
vec4 thread(vec2 p, vec2 A, vec2 B, float sag, float wild, float seed)
{
    vec2 e = B - A; float L = length(e); e /= L; vec2 n = vec2(-e.y, e.x), d = p - A; float s = dot(d, e) / L, c = clamp(s, 0.0, 1.0), hold = 4.0 * c * (1.0 - c);
    float f = sag * hold + wild * hold * (vn(vec2(c * 4.0, seed)) - 0.5 + 0.4 * (vn(vec2(c * 11.0, seed + 5.0)) - 0.5)), c2 = min(c + 0.01, 1.0), h2 = 4.0 * c2 * (1.0 - c2), f2 = sag * h2 + wild * h2 * (vn(vec2(c2 * 4.0, seed)) - 0.5 + 0.4 * (vn(vec2(c2 * 11.0, seed + 5.0)) - 0.5)), g = (f2 - f) / (0.01 * L);
    vec2 w = normalize(e + n * g); float y = (dot(d, n) - f) / sqrt(1.0 + g * g); return vec4(s < 0.0 || s > 1.0 ? 9.0 : y, s, w);
}
// A stem that grows from A at the angle an and curls by turn over its length L: x across it, y along (0..1, past grow: not there yet), zw its way.
vec4 stem(vec2 p, vec2 A, float an, float turn, float L, float seed)
{
    vec4 best = vec4(9.0, 0.0, 1.0, 0.0); vec2 a = A; float at = 9.0;
    for (int i = 0; i < 14; i++)
    {
        float f = float(i) / 14.0; vec2 e = vec2(cos(an), sin(an)), d = p - a; float x = clamp(dot(d, e), 0.0, L / 14.0), q = length(d - e * x);
        if (q < at) { at = q; best = vec4(q * sign(dot(d, vec2(-e.y, e.x))), f + x / L, e); }
        a += e * L / 14.0; an += turn / 14.0 * (0.5 + f) + (h21(vec2(float(i), seed)) - 0.5) * 0.42;
    }
    return best;
}
// A leaf, a petal: from its foot at c along an, s long, w wide (of its length), its rib and veins in relief; bent: how it curls over.
void leaf(inout vec4 o, vec2 p, Mat m, vec2 c, float an, float s, float w, float bent, float veins, float a)
{
    vec2 d = rot(-an) * (p - c) / s; if (a < 0.003 || d.x < -0.05 || d.x > 1.05 || abs(d.y) > w * 1.2) return; d.y -= bent * d.x * (1.0 - d.x) * 0.5;
    float ww = w * pow(max(sin(3.1416 * pow(clamp(d.x, 0.0, 1.0), 0.75)), 0.0), 0.8), k = d.y / max(ww, 1e-3), v = abs(fract((d.x - abs(d.y) * 0.9) * 9.0) - 0.5) * 2.0, rib = smoothstep(0.05, 0.0, abs(d.y)) * veins;
    vec2 g = vec2(bent * (d.x - 0.4) * 1.2 + (v - 0.5) * 0.35 * veins, k * 0.55 + sign(d.y) * rib * 1.1 + (v - 0.5) * 0.25 * veins * sign(d.y)); g = rot(an) * g;
    m.base *= (0.75 + 0.45 * vn(d * 6.0 + an)) * (1.0 - 0.22 * smoothstep(0.75, 1.0, v) * veins); m.base += m.base * rib * 0.5; lay(o, m, vec3(g, 0.9), 0.85, 1.0, a * smoothstep(0.0, px / s * 1.6, ww - abs(d.y)));
}
// A sheet (paper, card, glass): its middle c, half its size, turned by an, tipped about both its sides, curled along x. How much it covers; uv -1..1 on it, n which way it faces.
float sheet(vec2 p, vec2 c, vec2 hf, float an, vec2 tip, float curl, out vec2 uv, out vec3 n)
{
    vec2 d = rot(-an) * (p - c); d /= max(cos(tip), 0.12) * (1.0 + 0.10 * (d.yx / hf.yx) * sin(tip.yx)); uv = d / hf; uv.y += curl * 0.25 * (uv.x * uv.x - 0.4);
    n = normalize(vec3(rot(an) * vec2(sin(tip.x) - curl * uv.x * 0.8, -sin(tip.y)), 0.55 + 0.45 * cos(tip.x) * cos(tip.y))); vec2 e = (1.0 - abs(uv)) * hf * max(cos(tip), 0.12);
    return smoothstep(-px * 0.7, px * 0.7, min(e.x, e.y));
}
// A ball of any matter.
void ball(inout vec4 o, vec2 p, Mat m, vec2 c, float r, float a) { vec2 d = (p - c) / r; float q = dot(d, d); if (q > 1.2) return; vec3 n = vec3(d, sqrt(max(1.0 - q, 0.0))); lay(o, m, n, 0.55 + 0.45 * n.z, 1.0, a * smoothstep(px, -px, (sqrt(q) - 1.0) * r)); }
// A bubble: a thin film, clear in its middle, the lamp in it twice, its colours run down slowly.
void soap(inout vec4 o, vec2 p, vec2 c, float r, float seed, float a)
{
    vec2 d = (p - c) / r; float q = length(d); if (q > 1.05 || r < 0.002) return; float in2 = smoothstep(px / r, -px / r, q - 1.0), rim = pow(q, 5.0); vec3 col = film(0.6 * d.y + 0.5 * fbm(d * 1.6 + vec2(seed, uTime * 0.12)) + seed);
    put(o, mix(col, vec3(1.0), 0.35) * 0.95, a * in2 * (0.05 + 0.42 * rim)); vec2 h = rot(0.63) * (d - vec2(-0.44, -0.52)), h2 = rot(0.63) * (d - vec2(0.42, 0.52));
    put(o, vec3(1.0), a * in2 * (smoothstep(1.0, 0.6, length(h * vec2(3.2, 7.0))) * 0.92 + smoothstep(1.0, 0.2, length(h2 * vec2(3.0, 9.0))) * 0.5));
}
// Sparks thrown out of c, each with its own way, length and heat. at 0..1.
void sparks(inout vec4 o, vec2 p, vec2 c, float seed, float n, float at, float R, float len, vec3 tint)
{
    vec2 d = p - c; float r = length(d);
    for (int j = 0; j < 3; j++)
    {
        float a = (atan(d.y, d.x) / 6.2832 + 0.5) * n + float(j) * 0.37, i = mod(floor(a), n), f = fract(a) - 0.5; vec4 k = four(i + float(j) * 31.0, seed); float end = R * (0.25 + 0.75 * k.x) * at, l = len * (0.3 + k.y) * (0.3 + 0.7 * at), x = clamp((r - end + l) / l, 0.0, 1.0);
        float w = 0.0032 * (0.5 + k.z) + px * 0.4, y = abs(f + (k.w - 0.5) * 0.6) / n * 6.2832 * r, s = smoothstep(w, w * 0.2, y) * x * x * smoothstep(end + px, end - px, r) * step(0.25, k.w);
        put(o, tone(hot(0.45 + 0.65 * x) * tint * 1.6), s); lit(o, tint, exp(-y * 60.0) * x * smoothstep(end + 0.02, end - 0.02, r) * 0.16 * step(0.25, k.w));
    }
}
// Fine grit: every grain of its own size, place and shade. x how covering, y its shade.
vec2 grit(vec2 p, float scale, float dens, float seed) { vec2 q = p * scale, i = floor(q), r = h22(i + seed); float s = h21(i + seed + 4.7), z = 0.10 + 0.32 * s * s; vec2 d = fract(q) - 0.25 - 0.5 * r; return vec2(step(1.0 - dens, h21(i + seed + 9.1)) * smoothstep(z, z - px * scale * 1.2 - 0.02, length(d * (0.8 + 0.5 * r.yx))), s); }
// How near a net of cracks from the middle is (0 on one), as far as they have grown.
float cracks(vec2 p, int n, float seed, float grow, float R)
{
    float d = 9.0;
    for (int i = 0; i < n; i++)
    {
        vec4 r = four(float(i), seed); float an = (float(i) + 0.7 * r.x) / float(n) * 6.2832, L = R * (0.45 + 0.55 * r.y) * grow + 0.01; vec2 e = vec2(cos(an), sin(an)), b = e * L * (0.35 + 0.3 * r.z), e2 = rot(r.w < 0.5 ? 0.7 : -0.7) * e;
        float w = 1.0 - 0.75 * clamp(length(p) / L, 0.0, 1.0); d = min(d, bolt(p, e * 0.02, e * L, seed + float(i), 0.75) + (1.0 - w) * 0.004); d = min(d, bolt(p, b, b + e2 * L * 0.42 * r.x + 0.001, seed + float(i) + 40.0, 0.7) + 0.003);
    }
    return d;
}
`,s=(e,t,a)=>{let o,i=(o=(a-e)/(t-e))<0?0:o>1?1:o;return i*i*i*(i*(6*i-15)+10)},l=[0,230,670,1150,1800,2800,4800],r={x:[0,.03,.62,1.02,1.01,1,1],y:[0,.05,.54,.9,.945,.985,1.1],z:[0,30,150,60,30,14,0],s:[0,.03,.55,1,1.01,1.03,1.13],rx:[0,24,18,-9,-6,3,8],ry:[0,-8,-26,17,12,-11,-18],rz:[0,-3,-8,2.5,.8,0,0]};function n(e,t){if(t<=l[0])return e[0];let a=l.length-1;if(t>=l[a])return e[a];let o=0;for(;t>l[o+1];)o++;let i=t=>(e[t+1]-e[t])/(l[t+1]-l[t]),s=e=>{if(0===e||e===a)return 0;let t=i(e-1),o=i(e);return t*o<=0?0:2*t*o/(t+o)},r=l[o+1]-l[o],n=(t-l[o])/r,c=n*n,f=c*n;return(2*f-3*c+1)*e[o]+(f-2*c+n)*r*s(o)+(3*c-2*f)*e[o+1]+(f-c)*r*s(o+1)}function c(e,t){var a;let o=(null==(a=e.genre)?void 0:a.way)??r,i=e.dx>0?1:-1,s=e.size/e.big,l=n(o.s,t);return{x:e.x+e.dx*n(o.x,t),y:e.y-e.rise*n(o.y,t),z:n(o.z,t),scale:s+(1-s)*l,rx:n(o.rx,t),ry:n(o.ry,t)*i,rz:n(o.rz,t)*i}}let f=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2800;return{glow:s(120,760,e),scene:s(160,760,e)*(1-s(t+100,t+1500,e)),build:s(160,1750,e),embers:s(120,620,e),forge:-.2+1.4*s(90,860,e),hit:s(540,660,e)*(1-s(680,1180,e))}},h=`#version 300 es
precision highp float;
`,u=`
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * 0.55 + vn(p * 2.03 + 7.1) * 0.29 + vn(p * 4.1 + 3.7) * 0.16; }
`,d=`${h}
uniform vec2 uView; uniform vec3 uPos; uniform mat3 uR; uniform vec2 uHalf; uniform float uScale;
out vec2 vQ;
void main()
{
    vec2 q = vec2((gl_VertexID & 1) == 1 ? 1.0 : -1.0, gl_VertexID > 1 ? 1.0 : -1.0) * uHalf;
    vQ = q;
    vec3 p = uR * vec3(q * uScale, 0.0);
    float w = max(900.0 - p.z - uPos.z, 60.0) / 900.0;
    vec2 s = uPos.xy + p.xy / w;
    gl_Position = vec4((s / uView * 2.0 - 1.0) * vec2(1.0, -1.0) * w, 0.0, w);
}`,v="in vec2 vQ; out vec4 o; uniform vec3 uC; uniform vec2 uHalf; uniform float uBig; uniform float uTime; uniform float uA;\n",m=`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    vec3 base = mix(vec3(1.0), mix(uC, uC * uC, 0.45), smoothstep(-0.22, 0.42, v));
    float sky = smoothstep(0.30, -0.75, r.y);
    vec3 face = base * (0.80 + 0.26 * sky);
    float vein = fbm(q * vec2(2.4, 4.2) + vec2(uTime * 0.05, uTime * 0.16));
    face = mix(face, uC * 1.05 + 0.10, smoothstep(0.50, 0.78, vein) * 0.42 * smoothstep(-0.15, 0.45, v));
    face += edge * max(dot(n, normalize(vec3(-0.45, -0.80, 0.40))) - 0.35, 0.0) * 1.1;
    face *= 1.0 - edge * 0.62 * clamp(dot(n, vec3(0.35, 0.85, 0.0)) * 1.5, 0.0, 1.0);
    return face + (vec3(0.42) + uC * 0.35) * sheen(p, r) * (0.35 + edge);
}`,p=`${h}${v}${u}
uniform sampler2D uT0; uniform vec2 uTextHalf; uniform float uSweep; uniform float uShade;
void main()
{
    vec2 p = vQ, q = p / uHalf;
    // Something darker behind, so the light reads on any picture.
    vec2 rim = 1.0 - smoothstep(vec2(0.55), vec2(1.0), abs(q));
    float s = uShade * 0.30 * exp(-(q.x * q.x * 3.4 + q.y * q.y * 20.0)) * rim.x * rim.y;
    vec2 from = vec2(uSweep * uTextHalf.x * 0.35, uBig * 1.5);
    vec2 stp = (from - p) * 0.86 / 36.0;
    float jit = h21(gl_FragCoord.xy), sum = 0.0, w = 1.0, all = 0.0;
    for (int i = 0; i < 36; i++)
    {
        vec2 u = (p + stp * (float(i) + jit)) / (2.0 * uTextHalf) + 0.5;
        sum += texture(uT0, u).g * w; all += w; w *= 0.965;
    }
    vec2 d = normalize(p - from);
    float fan = 0.55 + 0.75 * fbm(vec2(atan(d.x, -d.y) * 7.0, uTime * 0.12));
    float up = smoothstep(uBig * 1.1, -uBig * 0.4, p.y);
    float l = pow(sum / all, 1.25) * 1.9 * fan * up * exp(-pow(length(p / vec2(uTextHalf.x * 1.35, uBig * 3.1)), 2.4)) * rim.x * rim.y * uA;
    vec3 c = mix(uC, vec3(1.0), 0.22) * l; float al = min(max(c.r, max(c.g, c.b)), 1.0);
    o = vec4(min(c, vec3(1.0)) + mix(vec3(0.02, 0.025, 0.06), uC * uC * 0.16, 0.5) * s * (1.0 - al), al + s * (1.0 - al));
}`,x=`${h}${v}${u}
uniform int uKind; uniform float uDraw;
const float PI = 3.14159265;
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float ring(vec2 p, float r) { return abs(length(p) - r); }
// The star {n / m}: its chords, each from the circle R to the circle R.
float star(vec2 p, float n, float m, float R)
{
    float best = 9.0, off = cos(PI * m / n) * R;
    for (float i = 0.0; i < n; i++) { float a = 2.0 * PI * (i + 0.5 * mod(m, 2.0)) / n; best = min(best, abs(dot(p, vec2(sin(a), -cos(a))) - off)); }
    return max(best, length(p) - R);
}
float leaf(vec2 p, float L, float w)
{
    float x = abs(p.x) / L, y = abs(p.y);
    if (x > 1.0) return length(vec2((x - 1.0) * L, y));
    return min(abs(y - w * (1.0 - x * x)), y + max(x - 0.7, 0.0) * L);
}
float seg(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, d = p - a; return length(d - e * clamp(dot(d, e) / dot(e, e), 0.0, 1.0)); }
// Marks in the band between two rings: n of them, each its own few strokes.
float marks(vec2 p, float r, float h, float n)
{
    float a = atan(p.y, p.x) / (2.0 * PI) * n, id = floor(a);
    vec2 q = vec2((fract(a) - 0.5) * 2.0 * PI * r / n, length(p) - r) / h;
    float d = 9.0;
    vec2 k = vec2(id, n);
    float s1 = h21(k), s2 = h21(k + 3.1), s3 = h21(k + 5.7);
    d = min(d, seg(q, vec2(-0.3 + 0.6 * step(0.5, s1), -1.0), vec2(-0.3 + 0.6 * step(0.5, s1), 1.0)));
    d = min(d, seg(q, vec2(-0.45, mix(-1.0, 0.4, s2)), vec2(0.45, mix(-0.4, 1.0, s3))));
    if (s3 > 0.45) d = min(d, seg(q, vec2(-0.45, mix(0.2, 1.0, s1)), vec2(0.45, mix(-1.0, 0.2, s2))));
    return d * h;
}
float lines(vec2 p)
{
    float turn = uTime * 0.10, r = length(p);
    vec2 a = rot(turn) * p, b = rot(-turn * 0.7) * p;
    float d = min(ring(p, 0.965), ring(p, 0.905));
    if (uKind == 0)
    {
        // Races: the flower of life, and leaves round it.
        for (float i = 0.0; i < 6.0; i++) { float g = PI * i / 3.0; vec2 c = vec2(cos(g), sin(g)); d = min(d, max(ring(a - c * 0.30, 0.30), r - 0.605)); }
        d = min(d, min(ring(p, 0.605), ring(a, 0.30)));
        float s = mod(atan(b.y, b.x), PI / 9.0) - PI / 18.0;
        d = min(d, leaf(vec2(r - 0.755, s * r) * rot(0.0), 0.125, 0.045));
    }
    else if (uKind == 1)
    {
        // Affiliations: a banner's star, eight points, chevrons marching round.
        d = min(d, min(star(a, 8.0, 3.0, 0.80), ring(p, 0.80)));
        float s = mod(atan(b.y, b.x), PI / 12.0) - PI / 24.0;
        d = min(d, max(abs(abs(s) * r * 1.2 + (r - 0.875)), r - 0.905 + 0.0));
        d = min(d, star(b, 4.0, 1.0, 0.30));
    }
    else if (uKind == 2)
    {
        // World-building: a globe's meridians inside a compass rose.
        vec2 g = p / 0.60; float in1 = r - 0.60;
        for (float i = 1.0; i < 3.0; i++) { float w = i * 0.36; float e = length(vec2(g.x / w, g.y)); d = min(d, max(abs(e - 1.0) * 0.60 * w * 0.9, in1)); }
        for (float i = -1.0; i < 2.0; i++) d = min(d, max(abs(p.y - i * 0.24), in1));
        d = min(d, max(abs(p.x), in1)); d = min(d, ring(p, 0.60));
        float s = mod(atan(a.y, a.x) + PI / 8.0, PI / 4.0) - PI / 8.0;
        d = min(d, max(abs(abs(s) * r - (0.90 - r) * 0.24), 0.60 - r));
    }
    else if (uKind == 3)
    {
        // Magic & abilities: the hexagram, its six small circles, runes round it.
        d = min(d, min(star(a, 6.0, 2.0, 0.68), ring(p, 0.68)));
        for (float i = 0.0; i < 6.0; i++) { float g = PI * i / 3.0 - PI / 2.0; d = min(d, ring(a - 0.68 * vec2(cos(g), sin(g)), 0.075)); }
        d = min(d, min(ring(p, 0.26), star(b, 3.0, 1.0, 0.26)));
        d = min(d, marks(b, 0.815, 0.050, 30.0));
    }
    else if (uKind == 4)
    {
        // Artifacts & relics: a cut stone seen from above.
        d = min(d, min(star(a, 8.0, 1.0, 0.84), star(a, 8.0, 2.0, 0.84)));
        d = min(d, min(star(a, 8.0, 3.0, 0.84), ring(p, 0.84)));
    }
    else if (uKind == 5)
    {
        // Titles & ranks: a laurel, and the star it is given for.
        float s = mod(atan(p.y, p.x), PI / 14.0) - PI / 28.0;
        d = min(d, leaf(rot(0.55) * vec2(s * 0.76, r - 0.76), 0.085, 0.032));
        d = min(d, min(ring(p, 0.63), star(a, 5.0, 2.0, 0.56)));
        d = min(d, star(a, 5.0, 2.0, 0.30));
    }
    else
    {
        // Phenomena: five arms of a spiral over ripples.
        float s = atan(p.y, p.x) + log(max(r, 0.02)) * 2.6 - turn * 1.6;
        d = min(d, max(abs(mod(s, 2.0 * PI / 5.0) - PI / 5.0) * r * 0.36, max(r - 0.84, 0.10 - r)));
        d = min(d, min(ring(p, 0.84), min(ring(p, 0.52), ring(p, 0.27))));
    }
    float t = mod(atan(b.y, b.x), PI / 36.0) - PI / 72.0;
    return min(d, max(abs(t) * r, max(0.925 - r, r - 0.95)));
}
void main()
{
    vec2 p = vQ / uHalf.x * 1.25; float r = length(p);
    if (r > 1.25) discard;
    float px = fwidth(p.x) + fwidth(p.y);
    float d = lines(p);
    float w = max(0.0036, px * 0.30), l = smoothstep(w + px * 0.9, w - px * 0.2, d);
    float halo = exp(-d * 46.0) * 0.26 + exp(-d * 12.0) * 0.08;
    // It draws itself from the far side round both ways, a brighter tip in front of each.
    float at = abs(atan(p.x, -p.y)) / PI, front = uDraw * 1.22 - 0.1;
    float shown = smoothstep(front + 0.02, front - 0.12, at), tip = exp(-pow((at - front) / 0.05, 2.0)) * (1.0 - smoothstep(0.9, 1.0, uDraw));
    float edge = 1.0 - smoothstep(0.95, 1.2, r), pool = exp(-r * r * 3.2) * 0.20 + exp(-pow((r - 0.93) / 0.12, 2.0)) * 0.07;
    float f = ((l + halo) * shown * (1.0 + 0.8 * tip) + pool * (0.7 + 0.5 * fbm(p * 3.0 + uTime * 0.1))) * edge * uA;
    // Lit by the word: strongest near it, its far side and what lies right behind the letters quieter.
    f *= mix(0.42, 1.0, smoothstep(-0.55, 0.45, p.y)) * (0.80 + 0.20 * fbm(p * 2.2 - uTime * 0.08));
    vec3 c = mix(uC * uC, mix(uC, vec3(1.0), 0.30), clamp(l * (0.55 + tip), 0.0, 1.0)) * f;
    c = min(c, vec3(1.0));
    o = vec4(c, max(c.r, max(c.g, c.b)));
}`,g=`${h}${v}
// uPlate: with a genre's scene behind it, a soft dark band that keeps it readable on any of them.
uniform sampler2D uT0; uniform float uShow, uPlate;
void main()
{
    vec4 a = texture(uT0, vQ / (2.0 * uHalf) + 0.5);
    float x = abs(vQ.x) / uHalf.x;
    float s = smoothstep(uShow * 1.3, uShow * 1.3 - 0.3, x) * uA;
    vec3 c = mix(vec3(1.0), uC, a.g) * a.r;
    float band = smoothstep(1.0, 0.72, x) * exp(-pow(vQ.y / uHalf.y * 1.9, 2.0)) * 0.62 * uPlate;
    o = vec4(c, max(max(a.r, a.b * mix(0.62, 0.9, uPlate)), band)) * s;
}`,w=`${h}
layout(location = 0) in vec4 aP; layout(location = 1) in vec3 aS;
uniform vec2 uView; out vec3 vS; out float vZ;
void main() { vS = aS; vZ = aP.z; gl_Position = vec4((aP.xy / uView * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0); }`,b=`vec4 silk(float s, float y, float j)
{
    float silky = fbm(vec2(s * 9.0 + uTime * 0.5 + j * 7.0, y * 2.4 + j * 3.0));
    float core = exp(-pow(y - 0.35 * sin(s * 5.0 + j * 2.0), 2.0) * 90.0), body = (1.0 - y * y) * (0.25 + 0.75 * smoothstep(0.28, 0.68, silky)) * 0.62;
    vec3 c = min(mix(uC, vec3(1.0), core * 0.65) * (core * 0.85 + body), vec3(1.0));
    return vec4(c, max(c.r, max(c.g, c.b)));
}`,y=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:b;return`${h}${u}
in vec3 vS; in float vZ; out vec4 o; uniform vec3 uC; uniform float uA; uniform float uTime; uniform float uFront;
${e}
void main()
{
    if ((vZ >= 0.0) != (uFront > 0.5)) discard;
    o = silk(vS.x, vS.y, vS.z) * pow(1.0 - vS.x, 1.6) * smoothstep(0.0, 0.05, vS.x) * uA;
}`},k=`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    off = vec2((r.z * 2.0 - 1.0) * W * 0.52, (r.w - 0.5) * 0.7);
    off += vec2((r.z - 0.5) * W * 0.55 + sin(a * 4.0 + k.x * 6.28) * (0.25 + 0.5 * k.y), -(0.7 + 2.6 * k.z)) * way;
}`,T=`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    if (uKind == 0) d = length(vec2(q.x * 0.72, q.y * (1.9 + 0.8 * q.x)));
    else if (uKind == 1 || uKind == 5) d = abs(q.x) * 0.9 + abs(q.y) * 2.1;
    else if (uKind == 4) d = max(abs(q.x) * 1.7 + abs(q.y) * 0.9, abs(q.y) * 1.15);
    else if (uKind == 3) d = pow(abs(q.x), 0.62) + pow(abs(q.y), 0.62) - 0.12;
}`,A=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:k;return`${h}${u}
uniform vec2 uView; uniform vec3 uWay[9]; uniform float uT; uniform float uBig; uniform float uWide; uniform float uBlur; uniform float uPx; uniform float uFront;
out float vSharp; out float vA; out float vSpin; flat out float vSeed; flat out vec4 vR; uniform int uKind; uniform float uBold;
${e}
void main()
{
    float i = float(gl_VertexID);
    vec4 r = vec4(h21(vec2(i, 1.7)), h21(vec2(i, 5.3)), h21(vec2(i, 9.1)), h21(vec2(i, 13.9))), r2 = vec4(h21(vec2(i, 21.7)), h21(vec2(i, 27.3)), h21(vec2(i, 33.1)), h21(vec2(i, 39.9)));
    // (The full version throws most of them out as it strikes.)
    float born = uBold > 0.5 ? (r2.y < 0.7 ? 420.0 + r.x * 420.0 : 420.0 + r.x * 2000.0) : 150.0 + r.x * 2300.0, life = 2100.0 + r.y * 1500.0, age = (uT - born) / life;
    float k = clamp(born / 4800.0 * 8.0, 0.0, 7.999);
    vec3 at = mix(uWay[int(k)], uWay[int(k) + 1], fract(k));
    float a = clamp(age, 0.0, 1.0), way = 1.0 - pow(1.0 - a, 1.7);
    float z = mix(-300.0, 330.0, r2.w * r2.w * 0.35 + r2.w * 0.65) * smoothstep(0.0, 0.5, a), size = mix(0.018, 0.052, pow(r2.x, 2.2)), spin = r.w * 6.28 + a * (r2.y - 0.5) * 3.0;
    vec2 off = vec2(0.0);
    fly(r, r2, a, way, uWide / uBig, off, z, size, spin);
    vec2 p = at.xy + off * uBig * at.z;
    float w = (900.0 - z) / 900.0;
    p = uView * 0.5 + (p - uView * 0.5) / mix(1.0, w, 0.35);
    float sz = uBig * size / w, coc = abs(z) / 900.0 * uBig * 0.30 + uBlur;
    vSharp = sz / (sz + coc);
    // Comes and goes over a second or more; spread wider, it is as much light over more room.
    vA = smoothstep(0.0, 0.42, a) * smoothstep(1.0, 0.50, a) * clamp(vSharp * vSharp * 2.2, 0.05, 1.0);
    if ((z >= 0.0) != (uFront > 0.5)) vA = 0.0;
    vSeed = r.y; vSpin = spin; vR = vec4(r2.zxy, r.y);
    gl_PointSize = max(2.0 * (sz + coc) * uPx * 1.25, 1.0);
    gl_Position = vA <= 0.0 ? vec4(9.0, 9.0, 0.0, 1.0) : vec4((p / uView * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0);
}`},R=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T;return`${h}
in float vSharp; in float vA; in float vSpin; flat in float vSeed; out vec4 o; uniform vec3 uC; uniform float uA, uTime; uniform int uKind;
${e}
void main()
{
    vec2 p = (gl_PointCoord * 2.0 - 1.0) * 1.25; float c = cos(vSpin), s = sin(vSpin); vec2 q = mat2(c, s, -s, c) * p; float r = length(p);
    // In focus a shape of its own; out of it a lens's disc.
    float d = r, solid = 0.0; vec3 own = uC;
    mote(q, r, vSeed, d, own, solid);
    float e = fwidth(r) * 1.2, hard = fwidth(d), body = mix(smoothstep(1.0, 0.25, d) + 0.35 * smoothstep(1.2, 0.0, r), smoothstep(1.0 + hard, 1.0 - hard, d), solid);
    float disc = smoothstep(1.0 + e, 1.0 - e - 0.12, r) * (0.55 + 0.45 * smoothstep(0.55, 0.95, r));
    float f = mix(disc, body, smoothstep(0.35, 0.8, vSharp)) * vA * uA;
    vec3 col = min(mix(own, vec3(1.0), smoothstep(0.35, 0.9, vSharp) * smoothstep(0.7, 0.0, d) * 0.8 * (1.0 - solid)) * f, vec3(1.0));
    o = vec4(col, max(max(col.r, max(col.g, col.b)), min(f, 1.0) * solid));
}`},q=`${h}
out vec2 vU;
void main() { vec2 q = vec2((gl_VertexID & 1) == 1 ? 1.0 : 0.0, gl_VertexID > 1 ? 1.0 : 0.0); vU = q; gl_Position = vec4(q * 2.0 - 1.0, 0.0, 1.0); }`,z=`${h}${u}
in vec2 vU; out vec4 o; uniform sampler2D uS; uniform vec2 uSize; uniform float uR; uniform float uBloom; uniform float uAll;
vec4 soft(vec2 u, float lod) { vec2 e = exp2(lod) * 0.75 / uSize;
    return (textureLod(uS, u + vec2(e.x, e.y * 0.4), lod) + textureLod(uS, u + vec2(-e.x * 0.4, e.y), lod) + textureLod(uS, u - vec2(e.x, e.y * 0.4), lod) + textureLod(uS, u - vec2(-e.x * 0.4, e.y), lod)) * 0.25; }
void main()
{
    vec4 c = texture(uS, vU);
    if (uR > 0.6)
    {
        // Out of focus: every point a disc, the bright ones holding their shape a little longer.
        float lod = max(log2(uR / 4.5), 0.0), all = 0.0; vec4 sum = vec4(0.0);
        float spin = h21(gl_FragCoord.xy) * 0.7;
        for (int i = 0; i < 56; i++)
        {
            float f = (float(i) + 0.5) / 56.0, a = float(i) * 2.3999632 + spin;
            vec4 s = textureLod(uS, vU + vec2(cos(a), sin(a)) * sqrt(f) * uR / uSize, lod);
            float w = 1.0 + 1.6 * dot(s.rgb, vec3(0.3, 0.5, 0.2));
            sum += s * w; all += w;
        }
        c = mix(c, sum / all, smoothstep(0.6, 2.2, uR));
    }
    vec3 b = soft(vU, 2.0).rgb * 0.30 + soft(vU, 3.0).rgb * 0.30 + soft(vU, 4.0).rgb * 0.26 + soft(vU, 5.0).rgb * 0.22 + soft(vU, 6.0).rgb * 0.18;
    // (Nothing right at the edges, so no light is ever cut off by them.)
    vec2 m = smoothstep(vec2(0.0), vec2(0.06), vU) * smoothstep(vec2(1.0), vec2(0.94), vU);
    b *= uBloom * m.x * m.y;
    c.rgb = c.rgb + b * (1.0 - c.rgb);
    c.a = max(c.a, max(c.r, max(c.g, c.b)));
    c *= uAll;
    // (A still grain finer than one step of 8 bits: the soft light has no rings where it runs out.)
    if (c.a > 0.0) c += (h21(gl_FragCoord.xy + 0.37) - 0.5) / 255.0 * min(c.a * 255.0, 1.0);
    o = clamp(c, 0.0, 1.0);
}`,E='"Trebuchet MS", Arial, sans-serif',M=(e,t,a)=>{let o=Math.PI/180,[i,s,l,r,n,c]=[Math.cos(e*o),Math.sin(e*o),Math.cos(t*o),Math.sin(t*o),Math.cos(a*o),Math.sin(a*o)];return[l*n,s*r*n+i*c,-i*r*n+s*c,-l*c,-s*r*c+i*n,i*r*c+s*n,r,-s*l,i*l]},S=24e5;function P(e,t){return"u"<typeof document?new OffscreenCanvas(e,t):Object.assign(document.createElement("canvas"),{width:e,height:t})}let B=e=>(null==e?void 0:e.id)??"plain";class F{learn(e){var s;let l=B(e);if(!this.progs.has(`letters:${l}`)){let r,n,c,f;this.make(`letters:${l}`,d,(null==e?void 0:e.pop)?(r=h+v,n=e.pop.letters,`${r}${a}
uniform sampler2D uT0; uniform sampler2D uT1; uniform mat3 uR; uniform float uForge, uSweep, uGlow, uGhost, uHit;
const float PI = 3.14159265, BEVEL = ${n.bevel.toFixed(3)}, PUFF = ${n.puff.toFixed(3)}, DEEP = ${n.deep.toFixed(4)};
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
${o}
${n.kit}
vec2 bend(vec2 q) { ${n.bend} }
// Its own relief: 0 the deepest, 1 the highest. q: in letters.
float relief(vec2 q) { ${n.relief} }
// In which order the letters become their own: 0 first, 1 last. u: -1..1 along the word, y -1..1 of a letter.
float front(vec2 u, vec2 q) { ${n.front} }
void matter(vec2 q, vec2 u, float h, inout Mat m) { ${n.matter} }
vec3 seam() { ${n.seam} }
vec2 uvOf(vec2 p) { return bend(p / uBig) * uBig / (2.0 * uHalf) + 0.5; }
float grown = 1.0;
// How high it stands there (letters).
float high(vec2 p) { vec2 v = uvOf(p); float b = mix(smoothstep(0.30, 1.0, texture(uT0, v).g), sqrt(clamp(texture(uT1, v).r * 1.12, 0.0, 1.0)), PUFF); return b * BEVEL + relief(bend(p / uBig)) * DEEP * grown; }
void main()
{
    vec2 p = vQ, uv = uvOf(p); vec4 a = texture(uT0, uv); vec2 in2 = min(uv, 1.0 - uv) * uHalf / uBig; float wide = texture(uT1, uv).r * smoothstep(0.0, 0.42, min(in2.x, in2.y));
    if (uGhost > 0.0) { float g = a.g * uGhost; o = vec4(uC * g, g * 0.8); return; }
    // The sides: the letters again and again behind their face, along the way the eye looks through them.
    vec3 vl = vec3(uR[0][2], uR[1][2], uR[2][2]); vec2 sl = vl.xy / max(vl.z, 0.35) * uBig * 0.26; float hit = 0.0, hd = 0.0;
    for (int i = 1; i <= 18; i++) { float f = float(i) / 18.0, m = texture(uT0, uvOf(p - sl * f)).r * (1.0 - hit); hd += m * f; hit += m; }
    hd /= max(hit, 1e-3);
    vec2 q = bend(p / uBig), u = vec2(p.x / max(uHalf.x - uBig * 0.9, 1.0), p.y / uBig * 2.6);
    float fx = clamp(front(u, q), 0.0, 1.0), done = smoothstep(uForge + 0.02, uForge - 0.09, fx); grown = smoothstep(uForge + 0.04, uForge - 0.30, fx);
    vec3 c = vec3(0.0); float al = 0.0;
    if (a.r > 0.002)
    {
        float e = max(0.010, fwidth(p.x) / uBig * 0.8), E = e * uBig, h = high(p);
        vec3 n = normalize(vec3((high(p - vec2(E, 0.0)) - high(p + vec2(E, 0.0))) / (2.0 * e), (high(p - vec2(0.0, E)) - high(p + vec2(0.0, E))) / (2.0 * e), 1.0));
        // Its own shadow: whatever stands higher toward the lamp.
        float sh = 1.0; for (int i = 1; i <= 5; i++) { float w = float(i) * 0.022; sh = min(sh, 1.0 - clamp((high(p + KEY.xy * w * uBig * 1.2) - h - w * 0.62) * 34.0, 0.0, 1.0)); }
        Mat m = Mat(vec3(0.6), 0.0, 0.5, 0.0, 0.0, vec3(0.0)); float r = relief(q); matter(q, u, r, m);
        float ao = mix(0.45, 1.0, smoothstep(-0.1, 0.75, mix(1.0, r, min(DEEP * 28.0, 1.0)))) * mix(0.72, 1.0, a.g);
        vec3 nw = normalize(uR * n); c = shade(m, nw, ao, sh);
        // A lamp goes over it once, close by: it brings out every bump.
        vec3 l2 = normalize(vec3((uSweep - u.x) * 1.5, -0.35 - q.y * 0.4, 0.42)); float near = exp(-sq((uSweep - u.x) * 1.25));
        c += near * (m.base * (1.0 - m.metal) * 0.75 + mix(vec3(0.05), m.base, m.metal) * min(lobe(nw, l2, max(m.rough, 0.14)), 6.0) * 1.1 + m.coat * min(lobe(nw, l2, 0.12), 8.0) * 0.05) * max(dot(nw, l2), 0.0);
        // (A little light along every edge, so that dark matter reads on a dark picture as well.)
        c = tone(c); c += (1.0 - smoothstep(0.35, 0.86, a.g)) * mix(uC, vec3(1.0), 0.55) * (0.16 + 0.34 * max(-nw.y, 0.0)) * (1.0 - c); c *= a.r; al = a.r;
    }
    if (hit > 0.002 && al < 0.998)
    {
        vec2 s = p - sl * hd; float E = uBig * 0.018;
        vec2 gs = vec2(texture(uT0, uvOf(s + vec2(E, 0.0))).g - texture(uT0, uvOf(s - vec2(E, 0.0))).g, texture(uT0, uvOf(s + vec2(0.0, E))).g - texture(uT0, uvOf(s - vec2(0.0, E))).g);
        Mat m = Mat(vec3(0.6), 0.0, 0.5, 0.0, 0.0, vec3(0.0)); vec2 sq = bend(s / uBig) + vec2(0.0, hd * 0.3); matter(sq, u, relief(sq), m);
        c += tone(shade(m, normalize(vec3(-gs * 3.0, 0.22)), mix(0.75, 0.25, hd), mix(0.7, 0.2, hd)) * mix(0.85, 0.40, hd)) * hit * (1.0 - al); al += hit * (1.0 - al);
    }
    // A dark edge, so they read on a bright sky; their glow.
    float dark = a.b * 0.74 * (1.0 - al); c += vec3(0.012, 0.014, 0.022) * dark; al += dark;
    dark = smoothstep(0.02, 0.55, wide) * 0.78 * (1.0 - al); c += vec3(0.012, 0.014, 0.022) * dark; al += dark;
    c += uC * wide * (0.20 + 0.5 * uHit) * uGlow * (1.0 - a.r);
    // Ahead of the front they are still the subtitle's own.
    vec3 pc = vec3(a.r); float pa = max(a.r, a.b * 0.85); c = mix(pc, c, done); al = mix(pa, al, done);
    float band = exp(-sq((fx - uForge) / 0.055)); c += seam() * band * (0.60 * max(a.r, hit) + 0.40 * wide) * (1.0 + 0.8 * uHit);
    al = max(al, max(c.r, max(c.g, c.b))); o = vec4(min(c, vec3(1.0)), min(al, 1.0)) * uA;
}`):(c=null==e?void 0:e.letters,`${h}${v}${u}
uniform sampler2D uT0; uniform sampler2D uT1; uniform mat3 uR; uniform float uForge; uniform float uSweep; uniform float uGlow; uniform float uGhost;
// The light that moves over them once.
float sheen(vec2 p, vec3 r) { float b = p.x / uHalf.x * 0.9 + r.x * 0.55 - r.y * 0.25 - uSweep; return exp(-b * b * 22.0); }
${(null==c?void 0:c.bend)??"vec2 bend(vec2 p) { return p; }"}
${(null==c?void 0:c.front)??"float front(vec2 p, float v) { return p.x / (2.0 * uHalf.x) + 0.5 + (fbm(p / uBig * 2.6) - 0.5) * 0.13 - v * 0.05; }"}
${(null==c?void 0:c.seam)??"vec3 seam() { return mix(uC, vec3(1.0), 0.45); }"}
${(null==c?void 0:c.flank)??"vec3 flank(float deep, float light) { return uC * uC * mix(0.80, 0.10, deep) * (0.45 + 0.9 * light) + mix(uC, vec3(1.0), 0.5) * 0.35 * exp(-deep * 14.0); }"}
${(null==c?void 0:c.rim)??"vec4 rim() { return vec4(0.02, 0.025, 0.06, 0.72); }"}
${(null==c?void 0:c.skin)??m}
vec2 uvOf(vec2 p) { return bend(p) / (2.0 * uHalf) + 0.5; }
float G(vec2 p) { return texture(uT0, uvOf(p)).g; }
vec2 slopeAt(vec2 p) { vec2 e = vec2(uBig * 0.018, 0.0); return vec2(G(p + e) - G(p - e), G(p + e.yx) - G(p - e.yx)); }
void main()
{
    vec2 p = vQ;
    vec4 a = texture(uT0, uvOf(p));
    float wide = texture(uT1, uvOf(p)).r;
    if (uGhost > 0.0) { float g = a.g * uGhost; o = vec4(uC * g, g * 0.8); return; }
    // The sides: the letters again and again behind their face, along the way the eye looks through them.
    vec3 vl = vec3(uR[0][2], uR[1][2], uR[2][2]);
    vec2 sl = vl.xy / max(vl.z, 0.35) * uBig * 0.24;
    float hit = 0.0, hd = 0.0;
    for (int i = 1; i <= 18; i++)
    {
        float f = float(i) / 18.0, m = texture(uT0, uvOf(p - sl * f)).r * (1.0 - hit);
        hd += m * f; hit += m;
    }
    hd /= max(hit, 1e-3);
    vec2 gs = slopeAt(p - sl * hd);
    float sideLit = clamp(0.5 + dot(-gs, vec2(-0.5, -0.85)) * 1.6, 0.0, 1.0);
    vec3 side = flank(hd, sideLit);
    vec2 g = slopeAt(p);
    vec3 nw = uR * normalize(vec3(-g * 2.4, 1.0)), r = reflect(vec3(0.0, 0.0, -1.0), nw);
    float v = p.y / uBig, edge = 1.0 - smoothstep(0.55, 0.97, a.g);
    vec3 face = skin(p, p / uBig, nw, r, v, edge);
    // Front to back: the face, its sides, a dark edge so it reads on a bright sky, its glow.
    vec3 c = clamp(face, 0.0, 1.0) * a.r; float al = a.r;
    c += clamp(side, 0.0, 1.0) * hit * (1.0 - al); al += hit * (1.0 - al);
    vec4 round2 = rim(); float dark = a.b * round2.a * (1.0 - al);
    c += round2.rgb * dark; al += dark;
    dark = smoothstep(0.02, 0.6, wide) * 0.50 * (1.0 - al); c += vec3(0.02, 0.025, 0.06) * dark; al += dark;
    c += uC * wide * 0.34 * uGlow * (1.0 - a.r);
    // The forge: right of its front they are still the subtitle's own.
    vec3 pc = vec3(a.r); float pa = max(a.r, a.b * 0.85);
    float fx = front(p, v);
    float done = smoothstep(uForge + 0.02, uForge - 0.09, fx);
    c = mix(pc, c, done); al = mix(pa, al, done);
    float band = exp(-pow((fx - uForge) / 0.055, 2.0));
    c += seam() * band * (0.55 * max(a.r, hit) + 0.45 * wide);
    al = max(al, max(c.r, max(c.g, c.b)));
    o = vec4(min(c, vec3(1.0)), min(al, 1.0)) * uA;
}`)),this.make(`scene:${l}`,d,e?`${h}${v}${e.pop?a:u}${t}${e.pop?o+i:""}${e.scenes}
void main()
{
    vec2 p = vQ / uHalf.x * 1.25; float r = length(p);
    if (r > 1.25) discard;
    px = max((fwidth(p.x) + fwidth(p.y)) * 0.45, 0.0012);
    vec4 c = vec4(0.0);
    ${e.pop?"lit(c, mix(uC, vec3(1.0), 0.6), uHit * exp(-r * 3.2) * 0.8); scene(p, c); c.rgb *= 1.0 - 0.44 * exp(-p.y * p.y * 24.0) * smoothstep(1.0, 0.55, abs(p.x));":`if (uKind == 0) s0(p, c); else if (uKind == 1) s1(p, c); else if (uKind == 2) s2(p, c); else if (uKind == 3) s3(p, c);
    else if (uKind == 4) s4(p, c); else if (uKind == 5) s5(p, c); else s6(p, c);`}
    c = clamp(c, 0.0, 1.0) * smoothstep(1.24, 1.02, r) * uA;
    o = vec4(c.rgb, max(c.a, max(c.r, max(c.g, c.b))));
}`:x),(!e||e.ribbon)&&this.make(`ribbon:${l}`,w,y(null==e||null==(s=e.ribbon)?void 0:s.glsl)),this.make(`ember:${l}`,A(null==e?void 0:e.air.fly),(null==e?void 0:e.pop)?(f=e.pop.piece,`${h}${a}
in float vSharp; in float vA; in float vSpin; flat in vec4 vR; out vec4 o; uniform vec3 uC; uniform float uA, uTime, uHit;
const float PI = 3.14159265;
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
${o}
float tri3(float x) { return abs(fract(x) - 0.5) * 2.0; }
${f.kit}
// How far outside of it (below 0: inside), 1 is as far as it reaches. r: four numbers of its own.
float piece(vec2 q, vec4 r, float t, inout Mat m) { ${f.piece} }
void main()
{
    vec2 p = (gl_PointCoord * 2.0 - 1.0) * 1.25; float R = length(p), t = uTime;
    // Turned about its own length and across it, each at a pace of its own (rounds a second well under one).
    float x = ${f.turns.toFixed(2)} * (vR.x * 6.28 + t * (0.7 + 1.9 * vR.y)), y = ${f.turns.toFixed(2)} * (vR.z - 0.5) * 1.6; vec3 ex = vec3(cos(vSpin), sin(vSpin), 0.0), ey = vec3(-sin(vSpin), cos(vSpin), 0.0);
    ey = vec3(ey.xy * cos(x), sin(x)); vec3 n = cross(ex, ey); ex = normalize(ex + n * y); n = normalize(cross(ex, ey));
    float det = ex.x * ey.y - ex.y * ey.x, k = abs(det) < 0.16 ? (det < 0.0 ? -0.16 : 0.16) : det; vec2 q = vec2(p.x * ey.y - p.y * ey.x, ex.x * p.y - ex.y * p.x) / k;
    if (n.z < 0.0) n = -n;
    // (Out of focus it is its own shape, spread out: never a plain disc.)
    float far = 1.0 / max(vSharp, 0.12); q *= far; Mat m = Mat(vec3(0.6), 0.0, 0.5, 0.0, 0.0, vec3(0.0)); float d = piece(q, vR, t, m), aa = fwidth(d) * 0.9 + 0.001 + (far - 1.0) * 0.62;
    // (Matter that is domed says so by its normal: rounder toward its edge.)
    vec3 c = tone(shade(m, normalize(n + vec3(p * 0.35, 0.0)), 0.9, 1.0)); float body = smoothstep(aa, -aa, d) * smoothstep(1.25, 1.0, R), light = max(m.glow.r, max(m.glow.g, m.glow.b)), f = body * vA * uA;
    vec3 col = c * f + tone(m.glow) * min(light, 1.0) * exp(-R * R * 4.5) * smoothstep(1.25, 0.8, R) * 0.55 * vA * uA * (1.0 - f);
    o = vec4(min(col, vec3(1.0)), max(f, max(col.r, max(col.g, col.b))));
}`):R(null==e?void 0:e.air.mote)),this.forget(l)}}forget(e){for(let t of(this.lately=[e,...this.lately.filter(t=>t!==e)],this.lately.splice(6)))if("plain"!==t){for(let[e,{p:a}]of[...this.progs])e.slice(e.indexOf(":")+1)===t&&(this.gl.deleteProgram(a),this.progs.delete(e));this.drawn.delete(t)}}*own(e){let t=B(e);for(let[e,{p:a}]of this.progs)(e.split(":")[1]??t)===t&&(yield[e,a])}made(e){var t;if(this.aside||(this.aside=(null==(t=this.gl.getExtension("KHR_parallel_shader_compile"))?void 0:t.COMPLETION_STATUS_KHR)??-1),this.aside>0){for(let[,t]of this.own(e))if(!this.gl.getProgramParameter(t,this.aside))return!1}return!0}make(e,t,a){let{gl:o}=this,i=o.createProgram();for(let[e,s]of[[o.VERTEX_SHADER,t],[o.FRAGMENT_SHADER,a]]){let t=o.createShader(e);o.shaderSource(t,s),o.compileShader(t),o.attachShader(i,t)}o.linkProgram(i),this.progs.set(e,{p:i,at:new Map})}static make(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,t=arguments.length>1?arguments[1]:void 0;if(!t&&"u"<typeof document)return null;let a=t??P(2,2),o=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});return o?new F(o,a,e):null}works(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,{gl:t}=this;for(let[a,o]of this.own(e))if(!t.getProgramParameter(o,t.LINK_STATUS)){let e=(t.getAttachedShaders(o)??[]).map(e=>t.getShaderInfoLog(e)).join("\n");return`${a}: ${t.getProgramInfoLog(o)??""} ${e}`}return null}begin(e,t){let a,o,i,s,l,{gl:r}=this;this.look=e,this.at=(a={x:e.x+e.dx,y:e.y-1.1*e.rise},o=Math.max(.95*e.width,4.6*e.big),i=Math.max(0,Math.min(e.x-.6*e.width,a.x-o)),s=Math.min(e.w,Math.max(e.x+.6*e.width,a.x+o)),{x:Math.floor(i),y:Math.floor(l=Math.max(0,a.y-4.2*e.big)),w:Math.max(2,Math.ceil(s-i)),h:Math.max(2,Math.ceil(Math.min(e.h,e.y+1.6*e.big)-l))}),this.k=Math.min(t,2,Math.sqrt(S/(this.at.w*this.at.h))),this.canvas.width=Math.max(2,Math.round(this.at.w*this.k)),this.canvas.height=Math.max(2,Math.round(this.at.h*this.k)),r.bindTexture(r.TEXTURE_2D,this.scene),r.texImage2D(r.TEXTURE_2D,0,this.fine?r.RGBA16F:r.RGBA8,this.canvas.width,this.canvas.height,0,r.RGBA,this.fine?r.HALF_FLOAT:r.UNSIGNED_BYTE,null),this.filter(!0),r.bindFramebuffer(r.FRAMEBUFFER,this.fbo),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.scene,0),this.write(e)}draw(e){var t;let{gl:a,look:o,tex:i,at:l,k:r}=this;if(!o||!i||this.lost)return;let n=function(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return{hit:0,all:1-s(3400,4800,e),shade:s(0,1100,e),glow:s(200,1500,e),emblem:s(350,1650,e)*(1-s(2700,4300,e)),draw:s(300,2100,e),scene:s(250,2050,e)*(1-s(2900,4500,e)),build:s(250,2750,e),shafts:s(500,1900,e)*(1-s(2600,4100,e)),ribbons:s(60,1060,e)*(1-s(2100,3700,e)),embers:s(200,1500,e),forge:-.2+1.4*s(120,1420,e),sweep:-1.5+3*s(700,3700,e),tag:s(620,1720,e),blur:s(2800,4800,e),...t?f(e):null}}(e,!!(o.bold&&(null==(t=o.genre)?void 0:t.pop))),h=c(o,e),u=this.canvas.width,d=this.canvas.height,v=e/1e3,m=[h.x-l.x,h.y-l.y,h.z],p=M(h.rx,h.ry,h.rz);a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.viewport(0,0,u,d),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.bindVertexArray(this.none);let x=(e,t,i,s,r,n)=>{this.use(e),this.set2("uView",l.w,l.h),this.set3("uPos",r),this.set3("uC",o.rgb),this.set2("uHalf",t[0],t[1]),this.set1("uScale",i),this.set1("uBig",o.big),this.set1("uTime",v),this.set1("uA",n),a.uniformMatrix3fv(this.loc("uR"),!1,s)},g=()=>a.drawArrays(a.TRIANGLE_STRIP,0,4),w=o.genre??null,b=e=>`${e}:${(null==w?void 0:w.id)??"plain"}`,y=M(28+46*s(350,1900,e),.35*h.ry,0),k=Math.min(Math.max(.62*o.width,2.3*o.big),3.7*o.big),T=.62+.38*s(300,1900,e)+.12*n.blur;if(x("shafts",[1.5*this.textHalf[0],4*o.big],h.scale,M(0,0,0),m,.85*n.shafts*((null==w?void 0:w.shafts)??1)),this.bind(0,i.face,"uT0"),this.set2("uTextHalf",this.textHalf[0],this.textHalf[1]),this.set1("uSweep",n.sweep),this.set1("uShade",n.shade),g(),w){let[t,i,l,r]=w.stand[o.kind],c=Math.min(Math.max(.56*o.width,2.5*o.big),3.2*o.big)*l*1.25;x(b("scene"),[c,c],(.9+.1*s(250,2200,e)+.1*n.blur)*h.scale,M(t*s(200,1800,e)+.35*h.rx,.45*h.ry,.3*h.rz),[m[0],m[1]+o.big*i*h.scale,h.z-r],n.scene),a.uniform1i(this.loc("uKind"),o.kind),this.set1("uD",n.build),this.set1("uE",n.blur),this.set1("uHit",n.hit),this.set1("uBold",+!!o.bold),g()}else x(b("scene"),[1.25*k,1.25*k],T*h.scale,y,[m[0],m[1]+o.big*(.4+.34*s(350,1900,e))*h.scale,h.z-40],.92*n.emblem),this.set2("uHalf",1.25*k,1.25*k),a.uniform1i(this.loc("uKind"),o.kind),this.set1("uDraw",n.draw),g();this.ribbons(o,e);let A=e=>{var t;this.use(b("ribbon")),a.bindVertexArray(this.vao),this.set2("uView",l.w,l.h),this.set3("uC",o.rgb),this.set1("uA",.9*n.ribbons),this.set1("uTime",v),this.set1("uFront",e);for(let e=0;e<((null==w||null==(t=w.ribbon)?void 0:t.n)??3);e++)a.drawArrays(a.TRIANGLE_STRIP,146*e,146);a.bindVertexArray(this.none)},R=t=>{this.use(b("ember")),this.set2("uView",l.w,l.h),this.set3("uC",o.rgb),this.set1("uTime",v),this.set1("uA",n.embers),this.set1("uT",e),this.set1("uHit",n.hit),this.set1("uBold",+!!o.bold),this.set1("uBig",o.big),this.set1("uWide",o.width),this.set1("uPx",r),this.set1("uFront",t),this.set1("uBlur",n.blur*o.big*.1),a.uniform1i(this.loc("uKind"),o.kind),a.uniform3fv(this.loc("uWay[0]"),this.way),a.drawArrays(a.POINTS,0,(null==w?void 0:w.air.n)??150)},q=n.ribbons>0&&(!w||!!w.ribbon);q&&A(0),R(0);let z=(e,t)=>{x(b("letters"),this.textHalf,e.scale,M(e.rx,e.ry,e.rz),[e.x-l.x,e.y-l.y,e.z],1),this.bind(0,i.face,"uT0"),this.bind(1,i.wide,"uT1"),this.set1("uForge",n.forge),this.set1("uSweep",n.sweep),this.set1("uGlow",n.glow),this.set1("uGhost",t),this.set1("uHit",n.hit),g()},E=s(180,620,e)*(1-s(900,1600,e));if(E>.01)for(let t=5;t>0;t--)z(c(o,Math.max(0,e-34*t)),.17*E*(1-t/7));if(z(h,0),n.tag>0){let e=o.big*(.8-.12*(1-n.tag))*h.scale;x("tag",this.tagHalf,h.scale,p,[m[0]-p[3]*e,m[1]-p[4]*e,m[2]-p[5]*e],n.tag),this.bind(0,i.tag,"uT0"),this.set1("uShow",n.tag),this.set1("uPlate",w?n.scene:0),g()}q&&A(1),R(1),a.bindFramebuffer(a.FRAMEBUFFER,null),a.disable(a.BLEND),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.scene),a.generateMipmap(a.TEXTURE_2D),this.use("lens"),a.uniform1i(this.loc("uS"),0),this.set2("uSize",u,d),this.set1("uR",n.blur*o.big*.46*r),this.set1("uBloom",.62*n.glow*((null==w?void 0:w.bloom)??1)*(1+1.1*n.hit)),this.set1("uAll",n.all),g()}end(){for(let e of Object.values(this.tex??{}))this.gl.deleteTexture(e.t);this.tex=null,this.look=null,this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.clearColor(0,0,0,0),this.gl.clear(this.gl.COLOR_BUFFER_BIT)}rehearse(e){if(!(this.look||this.lost||this.drawn.has(B(e)))){for(let t of(this.drawn.add(B(e)),this.begin({label:"Aa",tag:"Aa",kind:0,rgb:[1,1,1],x:80,y:150,dx:0,rise:60,size:10,big:20,width:24,w:160,h:180,genre:e},1),[500,1550,3900]))this.draw(t);this.end()}}dispose(){var e;this.end(),null==(e=this.gl.getExtension("WEBGL_lose_context"))||e.loseContext()}ribbons(e,t){var a;let{at:o,pts:i}=this;for(let t=0;t<9;t++){let a=c(e,4800*t/8);this.way.set([a.x-o.x,a.y-o.y,a.scale],3*t)}let l=null==(a=e.genre)?void 0:a.ribbon,r=(null==l?void 0:l.n)??3,n=(null==l?void 0:l.tail)??1e3,f=(null==l?void 0:l.spin)??.00205,h=(null==l?void 0:l.lean)??.42,u=((null==l?void 0:l.half)??.17)/.17,d=0;for(let a=0;a<r;a++){let l=[];for(let i=0;i<=72;i++){let u=t-i/72*n,d=c(e,Math.max(0,u)),v=s(250,1500,u),m=2*a*Math.PI/r+Math.max(0,u)*f+.6,p=(.56*e.width+.55*e.big)*v+.18*e.big,x=(a-(r-1)/2)*h,g=Math.cos(m)*p,w=Math.sin(m)*p*.62,b=Math.sin(m)*e.big*.34*v+Math.cos(m)*p*x*.34,y=900/Math.max(900-w-d.z,200);l.push([d.x-o.x+g*y*Math.min(1,d.scale+.2),d.y-o.y+(b+.1*e.big)*y,w,y])}for(let t=0;t<=72;t++){let o=l[Math.max(0,t-1)],s=l[Math.min(72,t+1)],r=l[t],n=-(s[1]-o[1]),c=s[0]-o[0],f=Math.hypot(n,c)||1,h=e.big*(.17+.07*Math.sin(.12*t+a))*u*r[3];for(let e of(n*=h/f,c*=h/f,[-1,1]))i.set([r[0]+n*e,r[1]+c*e,r[2],1,t/72,e,a],d),d+=7}}this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.strip),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,i)}write(e){for(let e of Object.values(this.tex??{}))this.gl.deleteTexture(e.t);let t=(e,t)=>{let a=P(Math.max(2,Math.ceil(e)),Math.max(2,Math.ceil(t)));return[a,a.getContext("2d",{willReadFrequently:!0})]},a=(e,a,o,i,s)=>{let[l,r]=t(e,a);for(let[l,n]of(r.globalCompositeOperation="lighter",[[o,"#f00"],[i,"#0f0"],[s,"#00f"]])){let[o,i]=t(e,a);i.drawImage(l,0,0),i.globalCompositeOperation="source-in",i.fillStyle=n,i.fillRect(0,0,o.width,o.height),i.globalCompositeOperation="destination-over",i.fillStyle="#000",i.fillRect(0,0,o.width,o.height),r.drawImage(o,0,0)}return l},{big:o}=e,i=.9*o,[,s]=t(2,2);s.font=`700 ${o}px ${E}`;let l=s.measureText(e.label).width,r=Math.min(1.2*this.k,2,3e3/(l+2*i)),n=l+2*i,c=1.25*o+2*i,f=(a,i)=>{let[s,l]=t(n*r,c*r);i&&(l.filter=`blur(${(i*r).toFixed(2)}px)`),l.font=`700 ${o*r}px ${E}`,l.textAlign="center";let f=l.measureText(e.label),h=s.height/2+((f.fontBoundingBoxAscent??o*r*.94)-(f.fontBoundingBoxDescent??o*r*.22))/2;return l.fillStyle=l.strokeStyle="#fff",l.lineJoin="round",a&&(l.lineWidth=a*r,l.strokeText(e.label,s.width/2,h)),l.fillText(e.label,s.width/2,h),s},h=f(0,0),u=this.upload(a(n*r,c*r,h,f(0,.035*o),f(Math.max(1.5,.07*o),0))),[d,v]=t(n*r/4,c*r/4);v.fillStyle="#000",v.fillRect(0,0,d.width,d.height),v.filter=`blur(${(.2*o*r/4).toFixed(2)}px)`,v.drawImage(h,0,0,d.width,d.height),this.textHalf=[n/2,c/2];let m=Math.max(9,.2*o),p=.26*m,x=Math.min(1.3*this.k,3);s.font=`700 ${m}px ${E}`;let g=["New term",e.tag].map(e=>e.toUpperCase()),w=e=>[...e].reduce((e,t)=>e+s.measureText(t).width+p,-p),b=2.1*m,y=w(g[0])+w(g[1])+b+2*m,k=2.6*m,T=(e,a)=>{let[o,i]=t(y*x,k*x);i.scale(x,x),a&&(i.filter=`blur(${(a*x).toFixed(2)}px)`),i.font=`700 ${m}px ${E}`,i.textBaseline="middle",i.fillStyle="#fff";let l=m;for(let[t,a]of g.entries()){for(let t of a)"letters"===e&&i.fillText(t,l,k/2),l+=s.measureText(t).width+p;if(t)break;i.beginPath(),i.arc(l+b/2-p/2,k/2,.17*m,0,7),i.fill(),l+=b}return o},A=this.upload(a(y*x,k*x,T("letters",0),T("dot",0),T("letters",.22*m)));this.tagHalf=[y/2,k/2],this.tex={face:u,wide:this.upload(d),tag:A}}upload(e){let{gl:t}=this,a=t.createTexture();return t.bindTexture(t.TEXTURE_2D,a),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),this.filter(!0),{t:a,w:e.width,h:e.height}}filter(e){let{gl:t}=this;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}use(e){this.now=this.progs.get(e),this.gl.useProgram(this.now.p)}loc(e){let t=this.now;return t.at.has(e)||t.at.set(e,this.gl.getUniformLocation(t.p,e)),t.at.get(e)}set1(e,t){this.gl.uniform1f(this.loc(e),t)}set2(e,t,a){this.gl.uniform2f(this.loc(e),t,a)}set3(e,t){this.gl.uniform3f(this.loc(e),t[0],t[1],t[2])}bind(e,t,a){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t.t),this.gl.uniform1i(this.loc(a),e)}constructor(t,a,o){for(const[o,i,s]of(e(this,"canvas",void 0),e(this,"gl",void 0),e(this,"progs",new Map),e(this,"fbo",void 0),e(this,"scene",void 0),e(this,"strip",void 0),e(this,"vao",void 0),e(this,"none",void 0),e(this,"tex",null),e(this,"look",null),e(this,"at",{x:0,y:0,w:1,h:1}),e(this,"k",1),e(this,"textHalf",[1,1]),e(this,"tagHalf",[1,1]),e(this,"pts",new Float32Array(3066)),e(this,"fine",!1),e(this,"lost",!1),e(this,"lately",[]),e(this,"drawn",new Set),e(this,"aside",0),e(this,"way",new Float32Array(27)),e(this,"now",null),this.gl=t,this.canvas=a,a.addEventListener("webglcontextlost",()=>{this.lost=!0}),[["shafts",d,p],["tag",d,g],["lens",q,z]]))this.make(o,i,s);this.learn(o),this.fine=!!t.getExtension("EXT_color_buffer_float")||!!t.getExtension("EXT_color_buffer_half_float"),this.fbo=t.createFramebuffer(),this.scene=t.createTexture(),this.strip=t.createBuffer(),this.none=t.createVertexArray(),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.strip),t.bufferData(t.ARRAY_BUFFER,this.pts.byteLength,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,16)}}let L=new Set;class _{pause(e){this.paused=e}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0,clearTimeout(this.timer)}next(){if(this.stop(),!this.timed){this.raf=requestAnimationFrame(this.step);return}let e=performance.now(),t=this.due+1e3/60;this.due=t>e&&t<e+34?t:e+1e3/60,this.timer=setTimeout(this.step,this.due-e)}constructor(t,a,o,i,s,l,r){e(this,"stage",void 0),e(this,"look",void 0),e(this,"dpr",void 0),e(this,"paused",void 0),e(this,"timed",void 0),e(this,"done",void 0),e(this,"t",void 0),e(this,"last",void 0),e(this,"begun",void 0),e(this,"raf",void 0),e(this,"timer",void 0),e(this,"due",void 0),e(this,"spent",void 0),e(this,"frames",void 0),e(this,"step",void 0),this.stage=t,this.look=a,this.dpr=o,this.paused=s,this.timed=l,this.done=r,this.last=0,this.begun=!1,this.raf=0,this.due=0,this.spent=0,this.frames=0,this.step=()=>{let e=performance.now(),t=this.last?e-this.last:0;if(this.last=e,this.paused||(this.t+=this.t<0?t:Math.max(0,Math.min(t,34))),this.stage.lost||this.t>=4800)return this.stop(),this.frames>30&&this.spent/this.frames>27&&(S=Math.max(3e5,S/2)),this.done();this.t>=0&&(this.begun?this.paused||(this.spent+=t,this.frames++,this.stage.draw(this.t)):(this.begun=!0,this.t=0,this.stage.begin(this.look,this.dpr),this.stage.draw(0),this.last=performance.now())),this.next()},this.t=-i,this.next()}}let $=null,I=null,C=0,H=!1;async function U(e){for(null==$||$.learn(e);$&&!$.lost&&!$.made(e);)await new Promise(e=>setTimeout(e,30))}function D(e){let t,a=$?function(e,t){if(t&&!L.has(t.id)){e.learn(t);let a=e.works(t);if(!a)return{genre:t};console.warn(`[Lore] The new-term look of ${t.id} doesn't compile here:`,a),L.add(t.id)}e.learn(null);let a=e.works(null);return a?{broken:a}:{genre:null}}($,e):{broken:"no WebGL 2 in a worker"};if(!("broken"in a))return a.genre;t={t:"broken",why:a.broken},self.postMessage(t)}async function O(e){let t=C;if(await U(e),t!==C||I)return;let a=D(e);void 0!==a&&$.rehearse(a)}async function G(e){let t=++C,a=performance.now();if(null==I||I.stop(),I=null,H=e.paused,await U(e.look.genre??null),t!==C)return;let o=D(e.look.genre??null);void 0!==o&&(I=new _($,{...e.look,genre:o},e.dpr,Math.max(0,e.wait-(performance.now()-a)),H,!0,()=>{I=null,$.end(),self.postMessage({t:"done"})}))}self.onmessage=e=>{let t=e.data;"canvas"===t.t?($=F.make(null,t.canvas))||D(null):"warm"===t.t?O(t.genre):"play"===t.t?G(t):"pause"===t.t?(H=t.on,null==I||I.pause(t.on)):(C++,null==I||I.stop(),I=null,null==$||$.end())}})();