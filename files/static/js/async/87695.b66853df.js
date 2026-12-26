(()=>{"use strict";function e(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}let t=`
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
`,i=(e,t,i)=>{let a,o=(a=(i-e)/(t-e))<0?0:a>1?1:a;return o*o*o*(o*(6*o-15)+10)},a=[0,230,670,1150,1800,2800,4800],o={x:[0,.03,.62,1.02,1.01,1,1],y:[0,.05,.54,.9,.945,.985,1.1],z:[0,30,150,60,30,14,0],s:[0,.03,.55,1,1.01,1.03,1.13],rx:[0,24,18,-9,-6,3,8],ry:[0,-8,-26,17,12,-11,-18],rz:[0,-3,-8,2.5,.8,0,0]};function s(e,t){if(t<=a[0])return e[0];let i=a.length-1;if(t>=a[i])return e[i];let o=0;for(;t>a[o+1];)o++;let s=t=>(e[t+1]-e[t])/(a[t+1]-a[t]),l=e=>{if(0===e||e===i)return 0;let t=s(e-1),a=s(e);return t*a<=0?0:2*t*a/(t+a)},r=a[o+1]-a[o],n=(t-a[o])/r,f=n*n,u=f*n;return(2*u-3*f+1)*e[o]+(u-2*f+n)*r*l(o)+(3*f-2*u)*e[o+1]+(u-f)*r*l(o+1)}function l(e,t){var i;let a=(null==(i=e.genre)?void 0:i.way)??o,l=e.dx>0?1:-1,r=e.size/e.big,n=s(a.s,t);return{x:e.x+e.dx*s(a.x,t),y:e.y-e.rise*s(a.y,t),z:s(a.z,t),scale:r+(1-r)*n,rx:s(a.rx,t),ry:s(a.ry,t)*l,rz:s(a.rz,t)*l}}let r=`#version 300 es
precision highp float;
`,n=`
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * 0.55 + vn(p * 2.03 + 7.1) * 0.29 + vn(p * 4.1 + 3.7) * 0.16; }
`,f=`${r}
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
}`,u="in vec2 vQ; out vec4 o; uniform vec3 uC; uniform vec2 uHalf; uniform float uBig; uniform float uTime; uniform float uA;\n",h=`vec3 skin(vec2 p, vec2 q, vec3 n, vec3 r, float v, float edge)
{
    vec3 base = mix(vec3(1.0), mix(uC, uC * uC, 0.45), smoothstep(-0.22, 0.42, v));
    float sky = smoothstep(0.30, -0.75, r.y);
    vec3 face = base * (0.80 + 0.26 * sky);
    float vein = fbm(q * vec2(2.4, 4.2) + vec2(uTime * 0.05, uTime * 0.16));
    face = mix(face, uC * 1.05 + 0.10, smoothstep(0.50, 0.78, vein) * 0.42 * smoothstep(-0.15, 0.45, v));
    face += edge * max(dot(n, normalize(vec3(-0.45, -0.80, 0.40))) - 0.35, 0.0) * 1.1;
    face *= 1.0 - edge * 0.62 * clamp(dot(n, vec3(0.35, 0.85, 0.0)) * 1.5, 0.0, 1.0);
    return face + (vec3(0.42) + uC * 0.35) * sheen(p, r) * (0.35 + edge);
}`,c=`${r}${u}${n}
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
}`,d=`${r}${u}${n}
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
}`,m=`${r}${u}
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
}`,v=`${r}
layout(location = 0) in vec4 aP; layout(location = 1) in vec3 aS;
uniform vec2 uView; out vec3 vS; out float vZ;
void main() { vS = aS; vZ = aP.z; gl_Position = vec4((aP.xy / uView * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0); }`,p=`vec4 silk(float s, float y, float j)
{
    float silky = fbm(vec2(s * 9.0 + uTime * 0.5 + j * 7.0, y * 2.4 + j * 3.0));
    float core = exp(-pow(y - 0.35 * sin(s * 5.0 + j * 2.0), 2.0) * 90.0), body = (1.0 - y * y) * (0.25 + 0.75 * smoothstep(0.28, 0.68, silky)) * 0.62;
    vec3 c = min(mix(uC, vec3(1.0), core * 0.65) * (core * 0.85 + body), vec3(1.0));
    return vec4(c, max(c.r, max(c.g, c.b)));
}`,x=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:p;return`${r}${n}
in vec3 vS; in float vZ; out vec4 o; uniform vec3 uC; uniform float uA; uniform float uTime; uniform float uFront;
${e}
void main()
{
    if ((vZ >= 0.0) != (uFront > 0.5)) discard;
    o = silk(vS.x, vS.y, vS.z) * pow(1.0 - vS.x, 1.6) * smoothstep(0.0, 0.05, vS.x) * uA;
}`},g=`void fly(vec4 r, vec4 k, float a, float way, float W, inout vec2 off, inout float z, inout float size, inout float spin)
{
    off = vec2((r.z * 2.0 - 1.0) * W * 0.52, (r.w - 0.5) * 0.7);
    off += vec2((r.z - 0.5) * W * 0.55 + sin(a * 4.0 + k.x * 6.28) * (0.25 + 0.5 * k.y), -(0.7 + 2.6 * k.z)) * way;
}`,b=`void mote(vec2 q, float r, float seed, inout float d, inout vec3 col, inout float solid)
{
    if (uKind == 0) d = length(vec2(q.x * 0.72, q.y * (1.9 + 0.8 * q.x)));
    else if (uKind == 1 || uKind == 5) d = abs(q.x) * 0.9 + abs(q.y) * 2.1;
    else if (uKind == 4) d = max(abs(q.x) * 1.7 + abs(q.y) * 0.9, abs(q.y) * 1.15);
    else if (uKind == 3) d = pow(abs(q.x), 0.62) + pow(abs(q.y), 0.62) - 0.12;
}`,w=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:g;return`${r}${n}
uniform vec2 uView; uniform vec3 uWay[9]; uniform float uT; uniform float uBig; uniform float uWide; uniform float uBlur; uniform float uPx; uniform float uFront;
out float vSharp; out float vA; out float vSpin; flat out float vSeed; uniform int uKind;
${e}
void main()
{
    float i = float(gl_VertexID);
    vec4 r = vec4(h21(vec2(i, 1.7)), h21(vec2(i, 5.3)), h21(vec2(i, 9.1)), h21(vec2(i, 13.9))), r2 = vec4(h21(vec2(i, 21.7)), h21(vec2(i, 27.3)), h21(vec2(i, 33.1)), h21(vec2(i, 39.9)));
    float born = 150.0 + r.x * 2300.0, life = 2100.0 + r.y * 1500.0, age = (uT - born) / life;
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
    vSeed = r.y; vSpin = spin;
    gl_PointSize = max(2.0 * (sz + coc) * uPx * 1.25, 1.0);
    gl_Position = vA <= 0.0 ? vec4(9.0, 9.0, 0.0, 1.0) : vec4((p / uView * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0);
}`},y=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:b;return`${r}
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
}`},T=`${r}
out vec2 vU;
void main() { vec2 q = vec2((gl_VertexID & 1) == 1 ? 1.0 : 0.0, gl_VertexID > 1 ? 1.0 : 0.0); vU = q; gl_Position = vec4(q * 2.0 - 1.0, 0.0, 1.0); }`,A=`${r}${n}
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
}`,R='"Trebuchet MS", Arial, sans-serif',E=(e,t,i)=>{let a=Math.PI/180,[o,s,l,r,n,f]=[Math.cos(e*a),Math.sin(e*a),Math.cos(t*a),Math.sin(t*a),Math.cos(i*a),Math.sin(i*a)];return[l*n,s*r*n+o*f,-o*r*n+s*f,-l*f,-s*r*f+o*n,o*r*f+s*n,r,-s*l,o*l]},k=24e5;function S(e,t){return"u"<typeof document?new OffscreenCanvas(e,t):Object.assign(document.createElement("canvas"),{width:e,height:t})}class M{learn(e){var i;let a=(null==e?void 0:e.id)??"plain";if(!this.progs.has(`letters:${a}`)){let o;this.make(`letters:${a}`,f,(o=null==e?void 0:e.letters,`${r}${u}${n}
uniform sampler2D uT0; uniform sampler2D uT1; uniform mat3 uR; uniform float uForge; uniform float uSweep; uniform float uGlow; uniform float uGhost;
// The light that moves over them once.
float sheen(vec2 p, vec3 r) { float b = p.x / uHalf.x * 0.9 + r.x * 0.55 - r.y * 0.25 - uSweep; return exp(-b * b * 22.0); }
${(null==o?void 0:o.bend)??"vec2 bend(vec2 p) { return p; }"}
${(null==o?void 0:o.front)??"float front(vec2 p, float v) { return p.x / (2.0 * uHalf.x) + 0.5 + (fbm(p / uBig * 2.6) - 0.5) * 0.13 - v * 0.05; }"}
${(null==o?void 0:o.seam)??"vec3 seam() { return mix(uC, vec3(1.0), 0.45); }"}
${(null==o?void 0:o.flank)??"vec3 flank(float deep, float light) { return uC * uC * mix(0.80, 0.10, deep) * (0.45 + 0.9 * light) + mix(uC, vec3(1.0), 0.5) * 0.35 * exp(-deep * 14.0); }"}
${(null==o?void 0:o.rim)??"vec4 rim() { return vec4(0.02, 0.025, 0.06, 0.72); }"}
${(null==o?void 0:o.skin)??h}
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
}`)),this.make(`scene:${a}`,f,e?`${r}${u}${n}${t}${e.scenes}
void main()
{
    vec2 p = vQ / uHalf.x * 1.25; float r = length(p);
    if (r > 1.25) discard;
    px = max((fwidth(p.x) + fwidth(p.y)) * 0.45, 0.0012);
    vec4 c = vec4(0.0);
    if (uKind == 0) s0(p, c); else if (uKind == 1) s1(p, c); else if (uKind == 2) s2(p, c); else if (uKind == 3) s3(p, c);
    else if (uKind == 4) s4(p, c); else if (uKind == 5) s5(p, c); else s6(p, c);
    c = clamp(c, 0.0, 1.0) * smoothstep(1.24, 1.02, r) * uA;
    o = vec4(c.rgb, max(c.a, max(c.r, max(c.g, c.b))));
}`:d),(!e||e.ribbon)&&this.make(`ribbon:${a}`,v,x(null==e||null==(i=e.ribbon)?void 0:i.glsl)),this.make(`ember:${a}`,w(null==e?void 0:e.air.fly),y(null==e?void 0:e.air.mote))}}make(e,t,i){let{gl:a}=this,o=a.createProgram();for(let[e,s]of[[a.VERTEX_SHADER,t],[a.FRAGMENT_SHADER,i]]){let t=a.createShader(e);a.shaderSource(t,s),a.compileShader(t),a.attachShader(o,t)}a.linkProgram(o),this.progs.set(e,{p:o,at:new Map})}static make(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,t=arguments.length>1?arguments[1]:void 0;if(!t&&"u"<typeof document)return null;let i=t??S(2,2),a=i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});return a?new M(a,i,e):null}works(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,{gl:t}=this;for(let[i,{p:a}]of this.progs){let o=i.split(":")[1];if((!o||o===((null==e?void 0:e.id)??"plain"))&&!t.getProgramParameter(a,t.LINK_STATUS)){let e=(t.getAttachedShaders(a)??[]).map(e=>t.getShaderInfoLog(e)).join("\n");return`${i}: ${t.getProgramInfoLog(a)??""} ${e}`}}return null}begin(e,t){let i,a,o,s,l,{gl:r}=this;this.look=e,this.at=(i={x:e.x+e.dx,y:e.y-1.1*e.rise},a=Math.max(.95*e.width,4.6*e.big),o=Math.max(0,Math.min(e.x-.6*e.width,i.x-a)),s=Math.min(e.w,Math.max(e.x+.6*e.width,i.x+a)),{x:Math.floor(o),y:Math.floor(l=Math.max(0,i.y-4.2*e.big)),w:Math.max(2,Math.ceil(s-o)),h:Math.max(2,Math.ceil(Math.min(e.h,e.y+1.6*e.big)-l))}),this.k=Math.min(t,2,Math.sqrt(k/(this.at.w*this.at.h))),this.canvas.width=Math.max(2,Math.round(this.at.w*this.k)),this.canvas.height=Math.max(2,Math.round(this.at.h*this.k)),r.bindTexture(r.TEXTURE_2D,this.scene),r.texImage2D(r.TEXTURE_2D,0,this.fine?r.RGBA16F:r.RGBA8,this.canvas.width,this.canvas.height,0,r.RGBA,this.fine?r.HALF_FLOAT:r.UNSIGNED_BYTE,null),this.filter(!0),r.bindFramebuffer(r.FRAMEBUFFER,this.fbo),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.scene,0),this.write(e)}draw(e){let t,{gl:a,look:o,tex:s,at:r,k:n}=this;if(!o||!s||this.lost)return;let f=(t=i(3400,4800,e),{all:1-t,shade:i(0,1100,e),glow:i(200,1500,e),emblem:i(350,1650,e)*(1-i(2700,4300,e)),draw:i(300,2100,e),scene:i(250,2050,e)*(1-i(2900,4500,e)),build:i(250,2750,e),shafts:i(500,1900,e)*(1-i(2600,4100,e)),ribbons:i(60,1060,e)*(1-i(2100,3700,e)),embers:i(200,1500,e),forge:-.2+1.4*i(120,1420,e),sweep:-1.5+3*i(700,3700,e),tag:i(620,1720,e),blur:i(2800,4800,e)}),u=l(o,e),h=this.canvas.width,c=this.canvas.height,d=e/1e3,m=[u.x-r.x,u.y-r.y,u.z],v=E(u.rx,u.ry,u.rz);a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.viewport(0,0,h,c),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.bindVertexArray(this.none);let p=(e,t,i,s,l,n)=>{this.use(e),this.set2("uView",r.w,r.h),this.set3("uPos",l),this.set3("uC",o.rgb),this.set2("uHalf",t[0],t[1]),this.set1("uScale",i),this.set1("uBig",o.big),this.set1("uTime",d),this.set1("uA",n),a.uniformMatrix3fv(this.loc("uR"),!1,s)},x=()=>a.drawArrays(a.TRIANGLE_STRIP,0,4),g=o.genre??null,b=e=>`${e}:${(null==g?void 0:g.id)??"plain"}`,w=E(28+46*i(350,1900,e),.35*u.ry,0),y=Math.min(Math.max(.62*o.width,2.3*o.big),3.7*o.big),T=.62+.38*i(300,1900,e)+.12*f.blur;if(p("shafts",[1.5*this.textHalf[0],4*o.big],u.scale,E(0,0,0),m,.85*f.shafts*((null==g?void 0:g.shafts)??1)),this.bind(0,s.face,"uT0"),this.set2("uTextHalf",this.textHalf[0],this.textHalf[1]),this.set1("uSweep",f.sweep),this.set1("uShade",f.shade),x(),g){let[t,s,l,r]=g.stand[o.kind],n=Math.min(Math.max(.56*o.width,2.5*o.big),3.2*o.big)*l*1.25;p(b("scene"),[n,n],(.9+.1*i(250,2200,e)+.1*f.blur)*u.scale,E(t*i(200,1800,e)+.35*u.rx,.45*u.ry,.3*u.rz),[m[0],m[1]+o.big*s*u.scale,u.z-r],f.scene),a.uniform1i(this.loc("uKind"),o.kind),this.set1("uD",f.build),this.set1("uE",f.blur),x()}else p(b("scene"),[1.25*y,1.25*y],T*u.scale,w,[m[0],m[1]+o.big*(.4+.34*i(350,1900,e))*u.scale,u.z-40],.92*f.emblem),this.set2("uHalf",1.25*y,1.25*y),a.uniform1i(this.loc("uKind"),o.kind),this.set1("uDraw",f.draw),x();this.ribbons(o,e);let A=e=>{var t;this.use(b("ribbon")),a.bindVertexArray(this.vao),this.set2("uView",r.w,r.h),this.set3("uC",o.rgb),this.set1("uA",.9*f.ribbons),this.set1("uTime",d),this.set1("uFront",e);for(let e=0;e<((null==g||null==(t=g.ribbon)?void 0:t.n)??3);e++)a.drawArrays(a.TRIANGLE_STRIP,146*e,146);a.bindVertexArray(this.none)},R=t=>{this.use(b("ember")),this.set2("uView",r.w,r.h),this.set3("uC",o.rgb),this.set1("uTime",d),this.set1("uA",f.embers),this.set1("uT",e),this.set1("uBig",o.big),this.set1("uWide",o.width),this.set1("uPx",n),this.set1("uFront",t),this.set1("uBlur",f.blur*o.big*.1),a.uniform1i(this.loc("uKind"),o.kind),a.uniform3fv(this.loc("uWay[0]"),this.way),a.drawArrays(a.POINTS,0,(null==g?void 0:g.air.n)??150)},k=f.ribbons>0&&(!g||!!g.ribbon);k&&A(0),R(0);let S=(e,t)=>{p(b("letters"),this.textHalf,e.scale,E(e.rx,e.ry,e.rz),[e.x-r.x,e.y-r.y,e.z],1),this.bind(0,s.face,"uT0"),this.bind(1,s.wide,"uT1"),this.set1("uForge",f.forge),this.set1("uSweep",f.sweep),this.set1("uGlow",f.glow),this.set1("uGhost",t),x()},M=i(180,620,e)*(1-i(900,1600,e));if(M>.01)for(let t=5;t>0;t--)S(l(o,Math.max(0,e-34*t)),.17*M*(1-t/7));if(S(u,0),f.tag>0){let e=o.big*(.8-.12*(1-f.tag))*u.scale;p("tag",this.tagHalf,u.scale,v,[m[0]-v[3]*e,m[1]-v[4]*e,m[2]-v[5]*e],f.tag),this.bind(0,s.tag,"uT0"),this.set1("uShow",f.tag),this.set1("uPlate",g?f.scene:0),x()}k&&A(1),R(1),a.bindFramebuffer(a.FRAMEBUFFER,null),a.disable(a.BLEND),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.scene),a.generateMipmap(a.TEXTURE_2D),this.use("lens"),a.uniform1i(this.loc("uS"),0),this.set2("uSize",h,c),this.set1("uR",f.blur*o.big*.46*n),this.set1("uBloom",.62*f.glow*((null==g?void 0:g.bloom)??1)),this.set1("uAll",f.all),x()}end(){for(let e of Object.values(this.tex??{}))this.gl.deleteTexture(e.t);this.tex=null,this.look=null,this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.clearColor(0,0,0,0),this.gl.clear(this.gl.COLOR_BUFFER_BIT)}rehearse(e){if(!this.look&&!this.lost){for(let t of(this.begin({label:"Aa",tag:"Aa",kind:0,rgb:[1,1,1],x:80,y:150,dx:0,rise:60,size:10,big:20,width:24,w:160,h:180,genre:e},1),[500,1550,3900]))this.draw(t);this.end()}}dispose(){var e;this.end(),null==(e=this.gl.getExtension("WEBGL_lose_context"))||e.loseContext()}ribbons(e,t){var a;let{at:o,pts:s}=this;for(let t=0;t<9;t++){let i=l(e,4800*t/8);this.way.set([i.x-o.x,i.y-o.y,i.scale],3*t)}let r=null==(a=e.genre)?void 0:a.ribbon,n=(null==r?void 0:r.n)??3,f=(null==r?void 0:r.tail)??1e3,u=(null==r?void 0:r.spin)??.00205,h=(null==r?void 0:r.lean)??.42,c=((null==r?void 0:r.half)??.17)/.17,d=0;for(let a=0;a<n;a++){let r=[];for(let s=0;s<=72;s++){let c=t-s/72*f,d=l(e,Math.max(0,c)),m=i(250,1500,c),v=2*a*Math.PI/n+Math.max(0,c)*u+.6,p=(.56*e.width+.55*e.big)*m+.18*e.big,x=(a-(n-1)/2)*h,g=Math.cos(v)*p,b=Math.sin(v)*p*.62,w=Math.sin(v)*e.big*.34*m+Math.cos(v)*p*x*.34,y=900/Math.max(900-b-d.z,200);r.push([d.x-o.x+g*y*Math.min(1,d.scale+.2),d.y-o.y+(w+.1*e.big)*y,b,y])}for(let t=0;t<=72;t++){let i=r[Math.max(0,t-1)],o=r[Math.min(72,t+1)],l=r[t],n=-(o[1]-i[1]),f=o[0]-i[0],u=Math.hypot(n,f)||1,h=e.big*(.17+.07*Math.sin(.12*t+a))*c*l[3];for(let e of(n*=h/u,f*=h/u,[-1,1]))s.set([l[0]+n*e,l[1]+f*e,l[2],1,t/72,e,a],d),d+=7}}this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.strip),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,s)}write(e){for(let e of Object.values(this.tex??{}))this.gl.deleteTexture(e.t);let t=(e,t)=>{let i=S(Math.max(2,Math.ceil(e)),Math.max(2,Math.ceil(t)));return[i,i.getContext("2d",{willReadFrequently:!0})]},i=(e,i,a,o,s)=>{let[l,r]=t(e,i);for(let[l,n]of(r.globalCompositeOperation="lighter",[[a,"#f00"],[o,"#0f0"],[s,"#00f"]])){let[a,o]=t(e,i);o.drawImage(l,0,0),o.globalCompositeOperation="source-in",o.fillStyle=n,o.fillRect(0,0,a.width,a.height),o.globalCompositeOperation="destination-over",o.fillStyle="#000",o.fillRect(0,0,a.width,a.height),r.drawImage(a,0,0)}return l},{big:a}=e,o=.9*a,[,s]=t(2,2);s.font=`700 ${a}px ${R}`;let l=s.measureText(e.label).width,r=Math.min(1.2*this.k,2,3e3/(l+2*o)),n=l+2*o,f=1.25*a+2*o,u=(i,o)=>{let[s,l]=t(n*r,f*r);o&&(l.filter=`blur(${(o*r).toFixed(2)}px)`),l.font=`700 ${a*r}px ${R}`,l.textAlign="center";let u=l.measureText(e.label),h=s.height/2+((u.fontBoundingBoxAscent??a*r*.94)-(u.fontBoundingBoxDescent??a*r*.22))/2;return l.fillStyle=l.strokeStyle="#fff",l.lineJoin="round",i&&(l.lineWidth=i*r,l.strokeText(e.label,s.width/2,h)),l.fillText(e.label,s.width/2,h),s},h=u(0,0),c=this.upload(i(n*r,f*r,h,u(0,.035*a),u(Math.max(1.5,.07*a),0))),[d,m]=t(n*r/4,f*r/4);m.fillStyle="#000",m.fillRect(0,0,d.width,d.height),m.filter=`blur(${(.2*a*r/4).toFixed(2)}px)`,m.drawImage(h,0,0,d.width,d.height),this.textHalf=[n/2,f/2];let v=Math.max(9,.2*a),p=.26*v,x=Math.min(1.3*this.k,3);s.font=`700 ${v}px ${R}`;let g=["New term",e.tag].map(e=>e.toUpperCase()),b=e=>[...e].reduce((e,t)=>e+s.measureText(t).width+p,-p),w=2.1*v,y=b(g[0])+b(g[1])+w+2*v,T=2.6*v,A=(e,i)=>{let[a,o]=t(y*x,T*x);o.scale(x,x),i&&(o.filter=`blur(${(i*x).toFixed(2)}px)`),o.font=`700 ${v}px ${R}`,o.textBaseline="middle",o.fillStyle="#fff";let l=v;for(let[t,i]of g.entries()){for(let t of i)"letters"===e&&o.fillText(t,l,T/2),l+=s.measureText(t).width+p;if(t)break;o.beginPath(),o.arc(l+w/2-p/2,T/2,.17*v,0,7),o.fill(),l+=w}return a},E=this.upload(i(y*x,T*x,A("letters",0),A("dot",0),A("letters",.22*v)));this.tagHalf=[y/2,T/2],this.tex={face:c,wide:this.upload(d),tag:E}}upload(e){let{gl:t}=this,i=t.createTexture();return t.bindTexture(t.TEXTURE_2D,i),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),this.filter(!0),{t:i,w:e.width,h:e.height}}filter(e){let{gl:t}=this;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}use(e){this.now=this.progs.get(e),this.gl.useProgram(this.now.p)}loc(e){let t=this.now;return t.at.has(e)||t.at.set(e,this.gl.getUniformLocation(t.p,e)),t.at.get(e)}set1(e,t){this.gl.uniform1f(this.loc(e),t)}set2(e,t,i){this.gl.uniform2f(this.loc(e),t,i)}set3(e,t){this.gl.uniform3f(this.loc(e),t[0],t[1],t[2])}bind(e,t,i){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t.t),this.gl.uniform1i(this.loc(i),e)}constructor(t,i,a){for(const[a,o,s]of(e(this,"canvas",void 0),e(this,"gl",void 0),e(this,"progs",new Map),e(this,"fbo",void 0),e(this,"scene",void 0),e(this,"strip",void 0),e(this,"vao",void 0),e(this,"none",void 0),e(this,"tex",null),e(this,"look",null),e(this,"at",{x:0,y:0,w:1,h:1}),e(this,"k",1),e(this,"textHalf",[1,1]),e(this,"tagHalf",[1,1]),e(this,"pts",new Float32Array(3066)),e(this,"fine",!1),e(this,"lost",!1),e(this,"way",new Float32Array(27)),e(this,"now",null),this.gl=t,this.canvas=i,i.addEventListener("webglcontextlost",()=>{this.lost=!0}),[["shafts",f,c],["tag",f,m],["lens",T,A]]))this.make(a,o,s);this.learn(a),this.fine=!!t.getExtension("EXT_color_buffer_float")||!!t.getExtension("EXT_color_buffer_half_float"),this.fbo=t.createFramebuffer(),this.scene=t.createTexture(),this.strip=t.createBuffer(),this.none=t.createVertexArray(),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.strip),t.bufferData(t.ARRAY_BUFFER,this.pts.byteLength,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,16)}}let P=new Set;class _{pause(e){this.paused=e}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0,clearTimeout(this.timer)}next(){if(this.stop(),!this.timed){this.raf=requestAnimationFrame(this.step);return}let e=performance.now(),t=this.due+1e3/60;this.due=t>e&&t<e+34?t:e+1e3/60,this.timer=setTimeout(this.step,this.due-e)}constructor(t,i,a,o,s,l,r){e(this,"stage",void 0),e(this,"look",void 0),e(this,"dpr",void 0),e(this,"paused",void 0),e(this,"timed",void 0),e(this,"done",void 0),e(this,"t",void 0),e(this,"last",void 0),e(this,"begun",void 0),e(this,"raf",void 0),e(this,"timer",void 0),e(this,"due",void 0),e(this,"spent",void 0),e(this,"frames",void 0),e(this,"step",void 0),this.stage=t,this.look=i,this.dpr=a,this.paused=s,this.timed=l,this.done=r,this.last=0,this.begun=!1,this.raf=0,this.due=0,this.spent=0,this.frames=0,this.step=()=>{let e=performance.now(),t=this.last?e-this.last:0;if(this.last=e,this.paused||(this.t+=this.t<0?t:Math.max(0,Math.min(t,34))),this.stage.lost||this.t>=4800)return this.stop(),this.frames>30&&this.spent/this.frames>27&&(k=Math.max(3e5,k/2)),this.done();this.t>=0&&(this.begun?this.paused||(this.spent+=t,this.frames++,this.stage.draw(this.t)):(this.begun=!0,this.t=0,this.stage.begin(this.look,this.dpr),this.stage.draw(0),this.last=performance.now())),this.next()},this.t=-o,this.next()}}let F=null,I=null,B=new Set;function $(e){let t,i=F?function(e,t){if(t&&!P.has(t.id)){e.learn(t);let i=e.works(t);if(!i)return{genre:t};console.warn(`[Lore] The new-term look of ${t.id} doesn't compile here:`,i),P.add(t.id)}e.learn(null);let i=e.works(null);return i?{broken:i}:{genre:null}}(F,e):{broken:"no WebGL 2 in a worker"};if(!("broken"in i))return i.genre;t={t:"broken",why:i.broken},self.postMessage(t)}self.onmessage=e=>{let t=e.data;if("canvas"===t.t)(F=M.make(null,t.canvas))||$(null);else if("warm"===t.t){let e=$(t.genre);if(void 0===e||I||B.has((null==e?void 0:e.id)??""))return;B.add((null==e?void 0:e.id)??""),F.rehearse(e)}else if("play"===t.t){let e=$(t.look.genre??null);if(void 0===e)return;null==I||I.stop(),I=new _(F,{...t.look,genre:e},t.dpr,t.wait,t.paused,!0,()=>{I=null,F.end(),self.postMessage({t:"done"})})}else"pause"===t.t?null==I||I.pause(t.on):(null==I||I.stop(),I=null,null==F||F.end())}})();