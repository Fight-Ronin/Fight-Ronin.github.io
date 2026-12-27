// Vitreous, Ember and Plate, from github.com/Fight-Ronin/procedural_art, flattened by procedural-live/build.py. Change the repo and build again.
export const vitreous = {exposure:0.4,tonemap:1,bloom:null,frag:`#version 300 es
precision highp float;
precision highp int;

uvec2 hashU22(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * 1664525u;
v.y += v.x * 1664525u;
v ^= v >> 16u;
v.x += v.y * 1664525u;
v.y += v.x * 1664525u;
v ^= v >> 16u;
return v;
}
uvec3 hashU33(uvec3 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
v ^= v >> 16u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
return v;
}
float hashUnit(uint x) { return float(x) * (1.0 / 4294967296.0); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float smpHalton(int index, int base) {
float f = 1.0;
float r = 0.0;
int i = index;
for (int k = 0; k < 32; ++k) {
if (i <= 0) break;
f /= float(base);
r += f * float(i - (i / base) * base);
i /= base;
}
return r;
}
vec2 smpHalton23(int index) {
return vec2(smpHalton(index, 2), smpHalton(index, 3));
}
const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;
const float HALF_PI = 1.570796326794897;
const float PHI = 1.618033988749895;
const float SQRT2 = 1.414213562373095;
const float SQRT3 = 1.732050807568877;
const float EPS = 1e-6;
const float BIG = 1e9;
float sat(float x) { return clamp(x, 0.0, 1.0); }
vec2 sat(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 sat(vec3 x) { return clamp(x, 0.0, 1.0); }
vec4 sat(vec4 x) { return clamp(x, 0.0, 1.0); }
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
uniform vec2 uFullRes;
uniform vec2 uTileOrigin;
uniform float uTime;
uniform int uFrame;
uniform int uSeed;
uniform int uSpp;
uniform int uSampleBase;
uniform int uQuality;
uniform vec4 uMouse;
uniform sampler2D uAccumTex;
uniform int uAccumEnable;
uniform int uInit;
uniform int uSubstep;
uniform int uSubsteps;
int paSample;
vec2 paPixel;
uint paRngState;
void paSeedRng(vec2 pixel, int ordinal, int seed) {
paRngState = hashU33(uvec3(
floatBitsToUint(pixel.x),
floatBitsToUint(pixel.y),
uint(ordinal) * 9781u + uint(seed) * 6151u)).x;
}
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float sdTorus(vec3 p, float major, float minor) {
return length(vec2(length(p.xz) - major, p.y)) - minor;
}
float opSmoothUnion(float a, float b, float k) {
float h = sat(0.5 + 0.5 * (b - a) / k);
return mix(b, a, h) - k * h * (1.0 - h);
}
vec3 opTwist(vec3 p, float k) {
float c = cos(k * p.y), s = sin(k * p.y);
return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}
void rmCamera(vec2 artUv, vec3 eye, vec3 target, vec3 up, float fov,
out vec3 ro, out vec3 rd) {
vec3 f = normalize(target - eye);
vec3 r = normalize(cross(f, up));
vec3 u = cross(r, f);
float z = 1.0 / tan(fov * 0.5);
ro = eye;
rd = normalize(artUv.x * r * 2.0 + artUv.y * u * 2.0 + f * z);
}
float rmFootprint(float pixelSize, float fov) {
return pixelSize * 2.0 * tan(fov * 0.5);
}
float sceneSdf(vec3 p);
struct RmHit {
float t;
int steps;
bool hit;
};
RmHit rmMarch(vec3 ro, vec3 rd, float tMin, float tMax, int maxSteps,
float footprint, float stepScale) {
RmHit h;
h.t = tMin;
h.steps = 0;
h.hit = false;
for (int i = 0; i < maxSteps; ++i) {
h.steps = i;
float d = sceneSdf(ro + rd * h.t);
float eps = max(footprint * h.t, 1e-5);
if (d < eps) { h.hit = true; break; }
h.t += d * stepScale;
if (h.t > tMax) break;
}
return h;
}
RmHit rmMarchInside(vec3 ro, vec3 rd, float tMax, int maxSteps,
float footprint, float stepScale) {
RmHit h;
h.t = 0.0;
h.steps = 0;
h.hit = false;
for (int i = 0; i < maxSteps; ++i) {
h.steps = i;
float d = -sceneSdf(ro + rd * h.t);
float eps = max(footprint * h.t, 1e-5);
if (d < eps) { h.hit = true; break; }
h.t += d * stepScale;
if (h.t > tMax) break;
}
return h;
}
vec3 rmNormal(vec3 p, float eps) {
const vec2 k = vec2(1.0, -1.0);
return normalize(
k.xyy * sceneSdf(p + k.xyy * eps) +
k.yyx * sceneSdf(p + k.yyx * eps) +
k.yxy * sceneSdf(p + k.yxy * eps) +
k.xxx * sceneSdf(p + k.xxx * eps));
}
const float NZ_GRAD_SCALE = 1.4142135;
vec2 nzGradVec(vec2 lattice) {
float a = hash21(lattice) * TAU;
return vec2(cos(a), sin(a));
}
float nzGrad21(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float va = dot(nzGradVec(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
float vb = dot(nzGradVec(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
float vc = dot(nzGradVec(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
float vd = dot(nzGradVec(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
return NZ_GRAD_SCALE * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
const float NZ_FBM_ROT = 0.7853981;
float nzFbm21(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * nzGrad21(p);
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
float nzFbm21(vec2 p, int octaves) {
return nzFbm21(p, octaves, 2.0, 0.5);
}
float nzWarp21(vec2 p, int octaves, float amount, vec2 ow, vec2 ov, vec2 os,
out vec2 q, out vec2 r) {
q = vec2(nzFbm21(p + ow, octaves), nzFbm21(p + ow + vec2(5.2, 1.3), octaves));
r = vec2(nzFbm21(p + amount * q + ov + vec2(1.7, 9.2), octaves),
nzFbm21(p + amount * q + ov + vec2(8.3, 2.8), octaves));
return nzFbm21(p + amount * r + os, octaves);
}
float nzWarp21(vec2 p, int octaves, float amount, out vec2 q, out vec2 r) {
return nzWarp21(p, octaves, amount, vec2(0.0), vec2(0.0), vec2(0.0), q, r);
}
vec3 envGradient(vec3 rd, vec3 down, vec3 up, vec3 sunDir, vec3 sunColor, float sunSize) {
float h = sat(rd.y * 0.5 + 0.5);
vec3 sky = mix(down, up, h * h);
float c = sat(dot(rd, normalize(sunDir)));
float disc = pow(c, max(1.0, 2.0 / max(sunSize, 1e-3)));
return sky + sunColor * disc;
}
vec3 envStudio(vec3 rd, vec3 keyDir, vec3 fillDir, vec3 rimDir,
float keyPower, float fillPower, float rimPower, vec3 ambient) {
float k = pow(sat(dot(rd, normalize(keyDir))), 24.0) * keyPower;
float f = pow(sat(dot(rd, normalize(fillDir))), 8.0) * fillPower;
float r = pow(sat(dot(rd, normalize(rimDir))), 64.0) * rimPower;
float horizon = smoothstep(0.015, -0.015, rd.y);
vec3 ground = ambient * 0.25;
vec3 sky = ambient + vec3(0.35) * sat(rd.y * 1.4 + 0.25);
return mix(sky, ground, horizon) + vec3(k + f * 0.6 + r);
}
vec3 envBands(vec3 rd, float count, vec3 a, vec3 b) {
float s = step(0.5, fract(atan(rd.z, rd.x) / TAU * count));
return mix(a, b, s) * (0.35 + 0.65 * sat(rd.y * 0.5 + 0.5));
}
float optFresnelDielectric(float cosI, float eta) {
float s2 = eta * eta * (1.0 - cosI * cosI);
if (s2 >= 1.0) return 1.0;
float cosT = sqrt(1.0 - s2);
float rs = (eta * cosI - cosT) / (eta * cosI + cosT);
float rp = (cosI - eta * cosT) / (cosI + eta * cosT);
return 0.5 * (rs * rs + rp * rp);
}
bool optRefract(vec3 incident, vec3 normal, float eta, out vec3 transmitted) {
float cosI = dot(-incident, normal);
float s2 = eta * eta * (1.0 - cosI * cosI);
if (s2 >= 1.0) {
transmitted = reflect(incident, normal);
return false;
}
transmitted = eta * incident + (eta * cosI - sqrt(1.0 - s2)) * normal;
return true;
}
vec3 optBeer(vec3 absorption, float dist) {
return exp(-absorption * dist);
}
float optSampleWavelength(float u) { return mix(380.0, 730.0, u); }
float optGauss(float x, float mu, float s1, float s2) {
float t = (x - mu) / (x < mu ? s1 : s2);
return exp(-0.5 * t * t);
}
vec3 optWavelengthToXyz(float nm) {
return vec3(
1.056 * optGauss(nm, 599.8, 37.9, 31.0)
+ 0.362 * optGauss(nm, 442.0, 16.0, 26.7)
- 0.065 * optGauss(nm, 501.1, 20.4, 26.2),
0.821 * optGauss(nm, 568.8, 46.9, 40.5)
+ 0.286 * optGauss(nm, 530.9, 16.3, 31.1),
1.217 * optGauss(nm, 437.0, 11.8, 36.0)
+ 0.681 * optGauss(nm, 459.0, 26.0, 13.8));
}
vec3 optXyzToLinearSrgb(vec3 c) {
return vec3(
3.2404542 * c.x - 1.5371385 * c.y - 0.4985314 * c.z,
-0.9692660 * c.x + 1.8760108 * c.y + 0.0415560 * c.z,
0.0556434 * c.x - 0.2040259 * c.y + 1.0572252 * c.z);
}
const vec3 OPT_SPECTRAL_NORM = vec3(1.986919, 3.033854, 3.202107);
vec3 optWavelengthToLinearSrgb(float nm) {
return max(optXyzToLinearSrgb(optWavelengthToXyz(nm)), 0.0) * OPT_SPECTRAL_NORM;
}
const float uMajor = 0.95;
const float uMinor = 0.26;
const float uSpread = 0.42;
const float uTwist = 0.6;
const float uWeld = 0.22;
const float uIor = 1.52;
const float uDisperse = 0.032;
const vec3 uTint = vec3(0.158961,0.571125,0.623960);
const float uDensity = 0.85;
const int uBounces = 3;
const int uEnvMode = 0;
const vec3 uSkyUp = vec3(0.623960,0.693872,0.806952);
const vec3 uSkyDown = vec3(0.003347,0.003677,0.006049);
const float uSunYaw = 0.9;
const float uSunPitch = 0.65;
const float uSunPower = 14.0;
const float uFov = 0.72;
const float uDist = 4.1;
const float uSpin = 0.05;
const float uPitch = 0.32;
float sceneSdf(vec3 p) {
p = opTwist(p, uTwist);
float a = sdTorus(p - vec3(0.0, uSpread * 0.5, 0.0), uMajor, uMinor);
vec3 q = p + vec3(0.0, uSpread * 0.5, 0.0);
q = vec3(q.x, q.z, q.y);
float b = sdTorus(q, uMajor, uMinor);
return opSmoothUnion(a, b, uWeld);
}
vec3 envLookup(vec3 rd) {
vec3 sun = vec3(cos(uSunPitch) * cos(uSunYaw), sin(uSunPitch), cos(uSunPitch) * sin(uSunYaw));
if (uEnvMode == 1) {
return envGradient(rd, uSkyDown, uSkyUp, sun, vec3(uSunPower), 0.06);
}
if (uEnvMode == 2) {
return envBands(rd, 9.0, uSkyDown, uSkyUp) + vec3(uSunPower * 0.02);
}
vec3 fill = normalize(vec3(-sun.x, 0.35, -sun.z));
vec3 rim = normalize(vec3(-sun.x, -0.2, sun.z));
return envStudio(rd, sun, fill, rim, uSunPower, uSunPower * 0.25, uSunPower * 0.6, uSkyDown)
+ uSkyUp * 0.25;
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 uv = artCoord(fragCoord);
float ang = uTime * uSpin * TAU;
vec3 eye = vec3(sin(ang), sin(uPitch), cos(ang)) * uDist;
eye.y = sin(uPitch) * uDist;
vec3 ro, rd;
rmCamera(uv, eye, vec3(0.0), vec3(0.0, 1.0, 0.0), uFov, ro, rd);
float foot = rmFootprint(pxSize(), uFov);
int steps = 1 > 0 ? 160 : 96;
const float STEP = 0.7;
vec3 col;
RmHit h = rmMarch(ro, rd, 0.0, uDist * 3.0, steps, foot, STEP);
if (!h.hit) {
col = envLookup(rd);
} else {
float nm = optSampleWavelength(paStrat(5));
float ior = uIor + uDisperse * (1.0 / pow(nm * 1e-3, 2.0) - 1.0 / pow(0.55, 2.0));
vec3 response = optWavelengthToLinearSrgb(nm);
vec3 p = ro + rd * h.t;
vec3 n = rmNormal(p, max(foot * h.t, 1e-4));
float cosI = sat(dot(-rd, n));
float F = optFresnelDielectric(cosI, 1.0 / ior);
vec3 reflected = envLookup(reflect(rd, n));
vec3 dir;
optRefract(rd, n, 1.0 / ior, dir);
vec3 pos = p - n * max(foot * h.t, 1e-4) * 4.0;
vec3 throughput = vec3(1.0);
vec3 transmitted = vec3(0.0);
bool escaped = false;
for (int i = 0; i < uBounces; ++i) {
RmHit inside = rmMarchInside(pos, dir, uDist * 3.0, steps, foot, STEP);
if (!inside.hit) break;
vec3 sigma = -log(max(uTint, vec3(1e-3))) * uDensity;
throughput *= optBeer(sigma, inside.t);
vec3 exitP = pos + dir * inside.t;
vec3 exitN = -rmNormal(exitP, max(foot * inside.t, 1e-4));
vec3 outDir;
if (optRefract(dir, exitN, ior, outDir)) {
transmitted = envLookup(outDir) * throughput;
escaped = true;
break;
}
dir = outDir;
pos = exitP + dir * max(foot * inside.t, 1e-4) * 4.0;
}
if (!escaped) transmitted = envLookup(dir) * throughput * 0.6;
col = mix(transmitted * response, reflected, F);
}
fragColor = vec4(col, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy) + uTileOrigin;
paPixel = pix;
int spp = max(uSpp, 1);
vec4 acc = vec4(0.0);
for (int i = 0; i < spp; ++i) {
paSample = uSampleBase + i;
paSeedRng(pix, paSample, uSeed);
vec2 jit = smpHalton23(paSample + 1);
vec4 c = vec4(0.0);
mainImage(c, pix + jit);
acc += c;
}
acc /= float(spp);
pa_fragColor = any(isnan(acc)) || any(isinf(acc)) ? vec4(0.0) : clamp(acc, 0.0, 1000.0);
}`};
export const ember = {exposure:0,tonemap:1,bloom:{"strength": 0.45, "threshold": 0.9, "size": 256, "iterations": 5},frag:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
uvec3 hashU33(uvec3 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
v ^= v >> 16u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
return v;
}
float hashUnit(uint x) { return float(x) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float smpHalton(int index, int base) {
float f = 1.0;
float r = 0.0;
int i = index;
for (int k = 0; k < 32; ++k) {
if (i <= 0) break;
f /= float(base);
r += f * float(i - (i / base) * base);
i /= base;
}
return r;
}
vec2 smpHalton23(int index) {
return vec2(smpHalton(index, 2), smpHalton(index, 3));
}
const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;
const float HALF_PI = 1.570796326794897;
const float PHI = 1.618033988749895;
const float SQRT2 = 1.414213562373095;
const float SQRT3 = 1.732050807568877;
const float EPS = 1e-6;
const float BIG = 1e9;
float sat(float x) { return clamp(x, 0.0, 1.0); }
vec2 sat(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 sat(vec3 x) { return clamp(x, 0.0, 1.0); }
vec4 sat(vec4 x) { return clamp(x, 0.0, 1.0); }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 colLinearToOklab(vec3 c) {
float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
float l_ = sign(l) * safePow(abs(l), 1.0 / 3.0);
float m_ = sign(m) * safePow(abs(m), 1.0 / 3.0);
float s_ = sign(s) * safePow(abs(s), 1.0 / 3.0);
return vec3(
0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_);
}
vec3 colOklabToLinear(vec3 c) {
float l_ = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
float m_ = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
float s_ = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
float l = l_ * l_ * l_;
float m = m_ * m_ * m_;
float s = s_ * s_ * s_;
return vec3(
4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}
vec3 colMixOklab(vec3 a, vec3 b, float t) {
return colOklabToLinear(mix(colLinearToOklab(a), colLinearToOklab(b), t));
}
uniform vec2 uFullRes;
uniform vec2 uTileOrigin;
uniform float uTime;
uniform int uFrame;
uniform int uSeed;
uniform int uSpp;
uniform int uSampleBase;
uniform int uQuality;
uniform vec4 uMouse;
uniform sampler2D uAccumTex;
uniform int uAccumEnable;
uniform int uInit;
uniform int uSubstep;
uniform int uSubsteps;
int paSample;
vec2 paPixel;
uint paRngState;
void paSeedRng(vec2 pixel, int ordinal, int seed) {
paRngState = hashU33(uvec3(
floatBitsToUint(pixel.x),
floatBitsToUint(pixel.y),
uint(ordinal) * 9781u + uint(seed) * 6151u)).x;
}
float paRand() { paRngState = hashU11(paRngState); return hashUnit(paRngState); }
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec3 nzGradVec3(vec3 lattice, int seed) {
vec3 h = hash33(vec3(lattice) + float(seed) * 17.13);
float z = h.x * 2.0 - 1.0;
float a = h.y * TAU;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
const float NZ_GRAD3_SCALE = 1.1547005;
float nzGrad31s(vec3 p, int seed) {
vec3 i = floor(p);
vec3 f = p - i;
vec3 u = quintic(f);
float v000 = dot(nzGradVec3(i + vec3(0.0, 0.0, 0.0), seed), f - vec3(0.0, 0.0, 0.0));
float v100 = dot(nzGradVec3(i + vec3(1.0, 0.0, 0.0), seed), f - vec3(1.0, 0.0, 0.0));
float v010 = dot(nzGradVec3(i + vec3(0.0, 1.0, 0.0), seed), f - vec3(0.0, 1.0, 0.0));
float v110 = dot(nzGradVec3(i + vec3(1.0, 1.0, 0.0), seed), f - vec3(1.0, 1.0, 0.0));
float v001 = dot(nzGradVec3(i + vec3(0.0, 0.0, 1.0), seed), f - vec3(0.0, 0.0, 1.0));
float v101 = dot(nzGradVec3(i + vec3(1.0, 0.0, 1.0), seed), f - vec3(1.0, 0.0, 1.0));
float v011 = dot(nzGradVec3(i + vec3(0.0, 1.0, 1.0), seed), f - vec3(0.0, 1.0, 1.0));
float v111 = dot(nzGradVec3(i + vec3(1.0, 1.0, 1.0), seed), f - vec3(1.0, 1.0, 1.0));
return NZ_GRAD3_SCALE * mix(
mix(mix(v000, v100, u.x), mix(v010, v110, u.x), u.y),
mix(mix(v001, v101, u.x), mix(v011, v111, u.x), u.y),
u.z);
}
float nzGrad31(vec3 p) { return nzGrad31s(p, 0); }
const mat3 NZ_FBM3_ROT = mat3(
0.00, 0.80, 0.60,
-0.80, 0.36, -0.48,
-0.60, -0.48, 0.64);
float nzFbm31s(vec3 p, int octaves, float lacunarity, float gain, int seed) {
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * nzGrad31s(p, seed + i);
norm += amp;
p = NZ_FBM3_ROT * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
float nzFbm31(vec3 p, int octaves, float lacunarity, float gain) {
return nzFbm31s(p, octaves, lacunarity, gain, 0);
}
float nzFbm31(vec3 p, int octaves) { return nzFbm31(p, octaves, 2.0, 0.5); }
float nzRidged31(vec3 p, int octaves, float lacunarity, float gain) {
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * (1.0 - abs(nzGrad31(p)));
norm += amp;
p = NZ_FBM3_ROT * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
vec3 colRamp3(float t, vec3 c0, vec3 c1, vec3 c2) {
t = sat(t);
return t < 0.5 ? colMixOklab(c0, c1, t * 2.0)
: colMixOklab(c1, c2, t * 2.0 - 1.0);
}
void rmCamera(vec2 artUv, vec3 eye, vec3 target, vec3 up, float fov,
out vec3 ro, out vec3 rd) {
vec3 f = normalize(target - eye);
vec3 r = normalize(cross(f, up));
vec3 u = cross(r, f);
float z = 1.0 / tan(fov * 0.5);
ro = eye;
rd = normalize(artUv.x * r * 2.0 + artUv.y * u * 2.0 + f * z);
}
float sdTorus(vec3 p, float major, float minor) {
return length(vec2(length(p.xz) - major, p.y)) - minor;
}
vec3 opTwist(vec3 p, float k) {
float c = cos(k * p.y), s = sin(k * p.y);
return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}
void volStep(inout vec3 L, inout float T, vec3 emission, float sigma, float h) {
float t = exp(-sigma * h);
L += T * (1.0 - t) * emission;
T *= t;
}
vec2 volSphereSpan(vec3 ro, vec3 rd, vec3 centre, float radius) {
vec3 oc = ro - centre;
float b = dot(oc, rd);
float c = dot(oc, oc) - radius * radius;
float disc = b * b - c;
if (disc < 0.0) return vec2(1.0, -1.0);
float s = sqrt(disc);
return vec2(-b - s, -b + s);
}
const float uBound = 2.2;
const float uMajor = 1.15;
const float uMinor = 0.30;
const float uTwist = 1.35;
const float uReach = 0.20;
const float uFreq = 2.4;
const int uOct = 4;
const float uFloor = 0.62;
const float uSharp = 2.2;
const float uDensity = 6.0;
const float uEmit = 1.8;
const float uHeat = 1.9;
const float uDrift = 0.09;
const float uOrbit = 0.06;
const float uFov = 0.95;
const float uDist = 3.2;
const float uHigh = 2.4;
const vec3 uCoal = vec3(0.070360,0.004025,0.001821);
const vec3 uFlame = vec3(1.000000,0.102242,0.012983);
const vec3 uCore = vec3(1.000000,0.791298,0.434154);
const vec3 uNight = vec3(0.001518,0.001821,0.003347);
float emberMedium(vec3 p, float t, int oct, out float heat) {
vec3 q = opTwist(p, uTwist);
float core = sdTorus(q, uMajor, uMinor);
float shell = exp(-max(core, 0.0) / uReach);
float fil = nzRidged31(p * uFreq + vec3(0.0, -t, t * 0.35), oct, 2.03, 0.5);
fil = sat((fil - uFloor) / max(1.0 - uFloor, 1.0e-3));
fil = safePow(fil, uSharp);
heat = sat(shell * fil * uHeat);
return uDensity * shell * fil;
}
vec3 emberEmission(float heat) {
vec3 c = colRamp3(heat, uCoal, uFlame, uCore);
return c * uEmit * (0.15 + heat * heat * 2.2);
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 uv = artCoord(fragCoord);
float t = uTime * uDrift;
float a = uTime * uOrbit;
vec3 eye = vec3(sin(a), 0.0, cos(a)) * uDist + vec3(0.0, uHigh, 0.0);
vec3 ro, rd;
rmCamera(uv, eye, vec3(0.0), vec3(0.0, 1.0, 0.0), uFov, ro, rd);
vec3 L = vec3(0.0);
float T = 1.0;
vec2 span = volSphereSpan(ro, rd, vec3(0.0), uBound);
if (span.y > span.x) {
float t0 = max(span.x, 0.0);
float t1 = span.y;
int steps = 56;
int oct = 1 > 0 ? uOct + 1 : uOct;
float h = (t1 - t0) / float(steps);
float s = t0 + h * paRand();
for (int i = 0; i < 128; ++i) {
if (i >= steps || T < 0.004) break;
float heat;
float sigma = emberMedium(ro + rd * s, t, oct, heat);
if (sigma > 1.0e-4) volStep(L, T, emberEmission(heat), sigma, h);
s += h;
}
}
vec3 sky = uNight * (0.6 + 0.9 * sat(uv.y + 0.55));
L += T * sky;
fragColor = vec4(L, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy) + uTileOrigin;
paPixel = pix;
int spp = max(uSpp, 1);
vec4 acc = vec4(0.0);
for (int i = 0; i < spp; ++i) {
paSample = uSampleBase + i;
paSeedRng(pix, paSample, uSeed);
vec2 jit = smpHalton23(paSample + 1);
vec4 c = vec4(0.0);
mainImage(c, pix + jit);
acc += c;
}
acc /= float(spp);
pa_fragColor = any(isnan(acc)) || any(isinf(acc)) ? vec4(0.0) : clamp(acc, 0.0, 1000.0);
}`};
export const plate = {exposure:0,tonemap:0,bloom:null,frag:`#version 300 es
precision highp float;
precision highp int;

uvec2 hashU22(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * 1664525u;
v.y += v.x * 1664525u;
v ^= v >> 16u;
v.x += v.y * 1664525u;
v.y += v.x * 1664525u;
v ^= v >> 16u;
return v;
}
uvec3 hashU33(uvec3 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
v ^= v >> 16u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
return v;
}
float hashUnit(uint x) { return float(x) * (1.0 / 4294967296.0); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float smpHalton(int index, int base) {
float f = 1.0;
float r = 0.0;
int i = index;
for (int k = 0; k < 32; ++k) {
if (i <= 0) break;
f /= float(base);
r += f * float(i - (i / base) * base);
i /= base;
}
return r;
}
vec2 smpHalton23(int index) {
return vec2(smpHalton(index, 2), smpHalton(index, 3));
}
const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;
const float HALF_PI = 1.570796326794897;
const float PHI = 1.618033988749895;
const float SQRT2 = 1.414213562373095;
const float SQRT3 = 1.732050807568877;
const float EPS = 1e-6;
const float BIG = 1e9;
float sat(float x) { return clamp(x, 0.0, 1.0); }
vec2 sat(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 sat(vec3 x) { return clamp(x, 0.0, 1.0); }
vec4 sat(vec4 x) { return clamp(x, 0.0, 1.0); }
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
uniform vec2 uFullRes;
uniform vec2 uTileOrigin;
uniform float uTime;
uniform int uFrame;
uniform int uSeed;
uniform int uSpp;
uniform int uSampleBase;
uniform int uQuality;
uniform vec4 uMouse;
uniform sampler2D uAccumTex;
uniform int uAccumEnable;
uniform int uInit;
uniform int uSubstep;
uniform int uSubsteps;
int paSample;
vec2 paPixel;
uint paRngState;
void paSeedRng(vec2 pixel, int ordinal, int seed) {
paRngState = hashU33(uvec3(
floatBitsToUint(pixel.x),
floatBitsToUint(pixel.y),
uint(ordinal) * 9781u + uint(seed) * 6151u)).x;
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float aaStep(float x, float w) {
return sat(0.5 - x / max(w, 1e-8));
}
const float NZ_GRAD_SCALE = 1.4142135;
vec2 nzGradVec(vec2 lattice) {
float a = hash21(lattice) * TAU;
return vec2(cos(a), sin(a));
}
float nzGrad21(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float va = dot(nzGradVec(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
float vb = dot(nzGradVec(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
float vc = dot(nzGradVec(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
float vd = dot(nzGradVec(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
return NZ_GRAD_SCALE * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
const float NZ_FBM_ROT = 0.7853981;
float nzFbm21(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * nzGrad21(p);
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
float nzFbm21(vec2 p, int octaves) {
return nzFbm21(p, octaves, 2.0, 0.5);
}
float nzWarp21(vec2 p, int octaves, float amount, vec2 ow, vec2 ov, vec2 os,
out vec2 q, out vec2 r) {
q = vec2(nzFbm21(p + ow, octaves), nzFbm21(p + ow + vec2(5.2, 1.3), octaves));
r = vec2(nzFbm21(p + amount * q + ov + vec2(1.7, 9.2), octaves),
nzFbm21(p + amount * q + ov + vec2(8.3, 2.8), octaves));
return nzFbm21(p + amount * r + os, octaves);
}
float nzWarp21(vec2 p, int octaves, float amount, out vec2 q, out vec2 r) {
return nzWarp21(p, octaves, amount, vec2(0.0), vec2(0.0), vec2(0.0), q, r);
}
float sdCircle(vec2 p, float r) { return length(p) - r; }
float sdBox(vec2 p, vec2 b) {
vec2 q = abs(p) - b;
return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float sdRoundBox(vec2 p, vec2 b, float r) { return sdBox(p, b - r) - r; }
float sdSegment(vec2 p, vec2 a, vec2 b) {
vec2 pa = p - a, ba = b - a;
float h = sat(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h);
}
float sdNgon(vec2 p, float r, float n) {
float an = PI / n;
vec2 acs = vec2(cos(an), sin(an));
float bn = mod(atan(p.x, p.y), 2.0 * an) - an;
p = length(p) * vec2(cos(bn), abs(sin(bn)));
p -= r * acs;
p.y += clamp(-p.y, 0.0, r * acs.y);
return length(p) * sign(p.x);
}
float opIntersect(float a, float b) { return max(a, b); }
float opOnion(float d, float t) { return abs(d) - t; }
const float uScale = 9.0;
const int uDepth = 3;
const float uSplit = 0.42;
const float uSplitStep = 0.11;
const float uFieldFreq = 0.28;
const float uStroke = 0.036;
const float uUniform = 0.55;
const float uEmpty = 0.22;
const float uAccent = 0.45;
const float uMargin = 0.045;
const float uGrain = 0.16;
const float uDrift = 0.05;
const vec3 uPaper = vec3(0.838799,0.783538,0.686685);
const vec3 uInkCol = vec3(0.008568,0.010330,0.015209);
const vec3 uHot = vec3(0.539479,0.059511,0.026241);
const vec3 uCool = vec3(0.028426,0.147027,0.201556);
float markTruchet(vec2 q, float r, float w, float o) {
float k = o < 0.5 ? 1.0 : -1.0;
vec2 c1 = vec2(-r, -r * k);
vec2 c2 = vec2(r, r * k);
float ring = min(opOnion(sdCircle(q - c1, r), w), opOnion(sdCircle(q - c2, r), w));
return opIntersect(ring, sdBox(q, vec2(r)));
}
float markBar(vec2 q, float r, float w, float o) {
vec2 a = o < 0.5 ? vec2(-r, 0.0) : vec2(0.0, -r);
return sdSegment(q, a, -a) - w;
}
float markSlash(vec2 q, float r, float w, float o) {
vec2 a = o < 0.5 ? vec2(-r, -r) : vec2(-r, r);
return sdSegment(q, a, -a) - w;
}
float markRing(vec2 q, float r, float w) {
return min(opOnion(sdCircle(q, r * 0.60), w), sdCircle(q, r * 0.17));
}
float markNgon(vec2 q, float r, float w, float o) {
return opOnion(sdNgon(q, r * 0.66, 3.0 + floor(o * 3.999)), w);
}
float markCross(vec2 q, float r, float w) {
return min(sdSegment(q, vec2(-r, 0.0), vec2(r, 0.0)),
sdSegment(q, vec2(0.0, -r), vec2(0.0, r))) - w;
}
float markSolid(vec2 q, float r) { return sdRoundBox(q, vec2(r * 0.62), r * 0.18); }
float plateField(vec2 c, float t) {
return sat(nzFbm21(c * uFieldFreq + vec2(t, -t * 0.7), 4) * 1.9 + 0.5);
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 w = artCoord(fragCoord) * uScale;
float px = pxSize() * uScale;
float t = uTime * uDrift;
float cell = 1.0;
int depth = 0;
for (int i = 0; i < 4; ++i) {
if (i >= uDepth) break;
vec2 id = floor(w / cell);
vec2 c = (id + 0.5) * cell;
if (plateField(c, t) < uSplit + float(i) * uSplitStep) break;
cell *= 0.5;
depth = i + 1;
}
float fine = float(depth) / max(float(uDepth), 1.0);
vec2 id = floor(w / cell);
vec2 q = w - (id + 0.5) * cell;
float r = 0.5 * cell;
vec2 key = id + vec2(cell * 311.7, cell * 149.3);
float pick = hash21(key);
float orient = hash21(key + 17.31);
float wStroke = uStroke * mix(cell, 1.0, uUniform) * 0.5;
float d = BIG;
float solid = BIG;
float emptyP = sat(uEmpty * mix(0.4, 1.4, fine));
float u = (pick - emptyP) / max(1.0 - emptyP, 1e-3);
if (u > 0.0) {
float m = clamp(mix(0.75, 3.7, fine) + (u - 0.5) * 3.6, 0.0, 5.999);
int mi = int(m);
if (mi == 0) d = markTruchet(q, r, wStroke, orient);
else if (mi == 1) d = markBar(q, r, wStroke, orient);
else if (mi == 2) d = markSlash(q, r, wStroke, orient);
else if (mi == 3) d = markRing(q, r, wStroke);
else if (mi == 4) d = markNgon(q, r, wStroke, orient);
else d = markCross(q, r, wStroke);
}
float band = sat(nzFbm21(id * cell * 0.55 + vec2(3.7, -1.9) + t * 0.4, 3) * 2.2 + 0.5);
float wantFill = step(1.0 - uAccent,
band * (0.55 + 0.45 * hash21(key + 91.7)) * mix(0.86, 1.0, fine));
if (wantFill > 0.5 && u > 0.0) solid = markSolid(q, r);
float wF = uStroke * 0.5;
vec2 ext = 0.5 * uFullRes / min(uFullRes.x, uFullRes.y) * uScale;
vec2 inset = ext - uMargin * uScale;
float frame = min(opOnion(sdBox(w, inset), wF * 1.4),
opOnion(sdBox(w, inset - wF * 7.0), wF * 0.6));
float inPlate = -sdBox(w, inset - wF * 11.0);
float ink = max(aaStep(max(d, -inPlate), px), aaStep(frame, px));
float fill = aaStep(max(solid, -inPlate), px);
vec3 accent = hash21(key + 41.3) < 0.62 ? uHot : uCool;
vec3 col = uPaper;
col *= 1.0 - uGrain * (0.5 - nzFbm21(w * 41.0, 3)) * 0.6;
col = mix(col, accent, fill * 0.92);
col = mix(col, uInkCol, ink);
fragColor = vec4(col, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy) + uTileOrigin;
paPixel = pix;
int spp = max(uSpp, 1);
vec4 acc = vec4(0.0);
for (int i = 0; i < spp; ++i) {
paSample = uSampleBase + i;
paSeedRng(pix, paSample, uSeed);
vec2 jit = smpHalton23(paSample + 1);
vec4 c = vec4(0.0);
mainImage(c, pix + jit);
acc += c;
}
acc /= float(spp);
pa_fragColor = any(isnan(acc)) || any(isinf(acc)) ? vec4(0.0) : clamp(acc, 0.0, 1000.0);
}`};
export const resolve = `#version 300 es
precision highp float;
const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;
const float HALF_PI = 1.570796326794897;
const float PHI = 1.618033988749895;
const float SQRT2 = 1.414213562373095;
const float SQRT3 = 1.732050807568877;
const float EPS = 1e-6;
const float BIG = 1e9;
float sat(float x) { return clamp(x, 0.0, 1.0); }
vec2 sat(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 sat(vec3 x) { return clamp(x, 0.0, 1.0); }
vec4 sat(vec4 x) { return clamp(x, 0.0, 1.0); }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
uvec3 hashU33(uvec3 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
v ^= v >> 16u;
v.x += v.y * v.z;
v.y += v.z * v.x;
v.z += v.x * v.y;
return v;
}
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 colDitherTpdf(vec2 pixel, float lsb) {
vec3 a = hash33(vec3(pixel, 0.0));
vec3 b = hash33(vec3(pixel, 1.0));
return (a - b) * lsb;
}
vec3 colDither(vec3 displayColor, vec2 pixel, float lsb) {
return displayColor + colDitherTpdf(pixel, lsb);
}
vec3 colTonemapAces(vec3 x) {
const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
return sat((x * (a * x + b)) / (x * (c * x + d) + e));
}
vec3 colTonemapReinhard(vec3 x, float white) {
return sat(x * (1.0 + x / (white * white)) / (1.0 + x));
}
vec3 colTonemapTanh(vec3 x) {
return tanh(min(max(x, 0.0), 16.0));
}
vec3 colExposure(vec3 x, float stops) { return x * exp2(stops); }
uniform sampler2D uAccum;
uniform float uInvSamples;
uniform vec2 uTileOrigin;
uniform float uDitherLsb;
uniform float uDisplayExposure;
uniform int uDisplayTonemap;
uniform sampler2D uBloomTex;
uniform float uBloomStrength;
uniform vec2 uFullRes;
out vec4 pa_fragColor;
vec3 resolveBloom(vec2 uv) {
vec2 res = vec2(textureSize(uBloomTex, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
ivec2 hi = ivec2(res) - 1;
vec3 a = texelFetch(uBloomTex, clamp(i + ivec2(0, 0), ivec2(0), hi), 0).rgb;
vec3 b = texelFetch(uBloomTex, clamp(i + ivec2(1, 0), ivec2(0), hi), 0).rgb;
vec3 c = texelFetch(uBloomTex, clamp(i + ivec2(0, 1), ivec2(0), hi), 0).rgb;
vec3 d = texelFetch(uBloomTex, clamp(i + ivec2(1, 1), ivec2(0), hi), 0).rgb;
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
void main() {
vec4 s = texelFetch(uAccum, ivec2(gl_FragCoord.xy), 0) * uInvSamples;
if (uBloomStrength > 0.0) {
vec2 uv = (floor(gl_FragCoord.xy) + 0.5 + uTileOrigin) / uFullRes;
s.rgb += uBloomStrength * resolveBloom(uv);
}
vec3 lin = colExposure(s.rgb, uDisplayExposure);
if (uDisplayTonemap == 1) lin = colTonemapAces(lin);
else if (uDisplayTonemap == 2) lin = colTonemapReinhard(lin, 2.0);
else if (uDisplayTonemap == 3) lin = colTonemapTanh(lin);
vec3 display = colLinearToSrgb(lin);
display = colDither(display, floor(gl_FragCoord.xy) + uTileOrigin, uDitherLsb);
pa_fragColor = vec4(display, s.a);
}`;
export const bloom = `#version 300 es
precision highp float;
const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;
const float HALF_PI = 1.570796326794897;
const float PHI = 1.618033988749895;
const float SQRT2 = 1.414213562373095;
const float SQRT3 = 1.732050807568877;
const float EPS = 1e-6;
const float BIG = 1e9;
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
uniform sampler2D uSrc;
uniform vec2 uStep;
uniform int uExtract;
uniform float uThreshold;
uniform float uInvSamples;
out vec4 pa_fragColor;
void main() {
vec2 res = vec2(textureSize(uSrc, 0));
vec2 uv = gl_FragCoord.xy / res;
if (uExtract == 1) {
vec3 c = texture(uSrc, uv).rgb * uInvSamples;
float l = colLumaLinear(c);
pa_fragColor = vec4(c * (max(l - uThreshold, 0.0) / max(l, 1.0e-4)), 1.0);
return;
}
vec2 d = uStep / res;
vec3 sum = texture(uSrc, uv - 2.0 * d).rgb * 0.0625
+ texture(uSrc, uv - d).rgb * 0.25
+ texture(uSrc, uv).rgb * 0.375
+ texture(uSrc, uv + d).rgb * 0.25
+ texture(uSrc, uv + 2.0 * d).rgb * 0.0625;
pa_fragColor = vec4(sum, 1.0);
}`;
