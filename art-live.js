// Built from github.com/Fight-Ronin/procedural_art by procedural-live/v2. Change the repo and build again.
const D="016",H="remnant",M="Remnant",N={exposure:.32,tonemap:"luma"},j="2026-12-26",W=["gas-dynamics","shock","rayleigh-taylor","stateful"],G={ground:"#03070c",ink:"#7fe3ee",about:"A star explodes into uneven gas. The blue rim is the shock, the gold is the star, and the pupil is what the shock has not reached.",knobs:["uMass|Ejecta mass","uWall|Cloud wall","uContrast|Clouds"],again:"Another star"},X=[{id:"cells",shader:"buffer-cells.frag",size:256,substeps:12},{id:"speed",shader:"buffer-speed.frag",size:32,substeps:12},{id:"clock",shader:"buffer-clock.frag",size:1,substeps:12},{id:"flux",shader:"buffer-flux.frag",size:1024,substeps:12},{id:"tracer",shader:"buffer-tracer.frag",size:1024,substeps:12},{id:"gas",shader:"buffer-gas.frag",size:1024,substeps:12},{id:"mean",shader:"buffer-mean.frag",size:256,substeps:12},{id:"trend",shader:"buffer-trend.frag",size:64,substeps:12},{id:"light",shader:"buffer-light.frag",size:64,substeps:12},{id:"glow",shader:"buffer-glow.frag",size:64,substeps:12}],V="float32",K=!0,J={frame:420,seed:6,draws:2,spp:4},Q={finishes:!0,regrow:!0},$={seconds:8,fps:60},Y={width:4e3,height:4e3,spp:4},Z={size:96,draws:1,spp:2,frame:4,seed:0},ee=`A supernova remnant: the layers of a star driven into interstellar gas, by the compressible Euler equations on a 1024 grid (MUSCL-Hancock; HLLC flux, Toro, Spruce and Speares, 1994).

The blue rim is the forward shock. The gold is ejecta, pulled into arms by the Rayleigh-Taylor instability. The black pupil is ejecta the reverse shock has not reached. The point is the neutron star.

The main parameter is uMass, the ejecta mass at fixed energy, which sets the remnant's age. A seed is a different cloud. Time stops when the shock reaches the edge of the frame.

Set by hand: the colours, a palette by temperature and origin; and the star's position. The picture is a two-dimensional section, where a real remnant is a shell in projection.`,te=[{name:"young",values:{uMedium:.6,uShocks:1,uStar:1,uShell:"#37dbee",uHot:"#4262bc",uGold:"#ffbc68",uEmber:"#cd6c34",uHold:!0,uMass:40,uContrast:1,uWall:4.2,uCool:1.2,uDisplayExposure:.32,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}},{name:"calm",values:{uMedium:.6,uShocks:1,uStar:1,uShell:"#37dbee",uHot:"#4262bc",uGold:"#ffbc68",uEmber:"#cd6c34",uHold:!0,uMass:20,uContrast:.4,uWall:2,uCool:1.2,uDisplayExposure:.32,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}},{name:"ember",values:{uMedium:.6,uShocks:1,uStar:1,uShell:"#5cb0ff",uHot:"#3b55ff",uGold:"#ffb080",uEmber:"#c03018",uHold:!0,uMass:12,uContrast:1,uWall:4.2,uCool:1.2,uDisplayExposure:.32,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}}],It={id:D,slug:H,title:M,display:N,date:j,tags:W,site:G,passes:X,precision:V,lockstep:K,poster:J,run:Q,video:$,still:Y,ref:Z,notes:ee,presets:te},Ct=Object.freeze(Object.defineProperty({__proto__:null,date:j,default:It,display:N,id:D,lockstep:K,notes:ee,passes:X,poster:J,precision:V,presets:te,ref:Z,run:Q,site:G,slug:H,still:Y,tags:W,title:M,video:$},Symbol.toStringTag,{value:"Module"})),ae="017",oe="zenith",re="Zenith",ne={exposure:0,tonemap:"luma",bloom:{strength:.35,threshold:.5,size:256,iterations:5}},ie="2026-12-26",ce=["aurora","vortex-sheet","points","scatter","line-integral","stateful"],le={ground:"#07060d",ink:"#a9f5cf",about:"An aurora from directly underneath. Every ray follows the magnetic field, and they all meet overhead.",knobs:["uEnergy|Electron energy","uShear","uRays"]},se=[{id:"arcs",shader:"buffer-arcs.frag",size:62},{id:"light",shader:"points-light.vert",size:1536,count:655360},{id:"glow",shader:"points-glow.vert",size:192,count:40960},{id:"slow",shader:"buffer-slow.frag",size:192}],ue="float32",fe={frame:215,seed:0,draws:2,spp:2},ve={warm:90,fine:!0},pe={seconds:20,fps:60},me={width:3e3,height:3e3,spp:16},xe={size:96,draws:1,spp:2,frame:12,seed:0},he=`An aurora from directly underneath. Every ray runs along the magnetic field, and looking up the field they converge on one point: the auroral corona.

The arcs are vortex sheets by the blob method (Krasny, 1986), 5 arcs of 768 vortices, drawn as splines, so the curls stay sharp however far they stretch. A pixel is one line integral through that flat map, weighted by altitude; no volume is stored.

Set by hand: the altitude profiles, the display colours, the rays, the red line's lag, how much light a stretched arc keeps (uFeed), and all speeds.`,de=[{name:"curtain",values:{uFov:2.3,uAim:[.06,.07],uTurn:.6,uEnergy:1,uGain:1,uRedGain:1,uHem:1,uGreen:"#14ff8c",uRed:"#ff2a55",uViolet:"#a64bff",uStars:1,uSteps:112,uShear:.95,uBlob:.045,uRays:.75,uShimmer:3,uSkirt:.003,uFeed:.55,uStand:[-.03,-.045],uLag:.03,uDisplayExposure:0,uBloomStrength:.35,uBloomThreshold:.5,uDisplayTonemap:4}},{name:"soft",values:{uFov:2.3,uAim:[.06,.07],uTurn:.6,uEnergy:.4,uGain:1,uRedGain:1.3,uHem:1,uGreen:"#14ff8c",uRed:"#ff2a55",uViolet:"#a64bff",uStars:1,uSteps:112,uShear:.95,uBlob:.045,uRays:.75,uShimmer:3,uSkirt:.003,uFeed:.55,uStand:[.1,.16],uLag:.03,uDisplayExposure:0,uBloomStrength:.35,uBloomThreshold:.5,uDisplayTonemap:4}},{name:"hard",values:{uFov:2.3,uAim:[.06,.07],uTurn:.6,uEnergy:2.2,uGain:1,uRedGain:1,uHem:1,uGreen:"#14ff8c",uRed:"#ff2a55",uViolet:"#a64bff",uStars:1,uSteps:112,uShear:.95,uBlob:.045,uRays:.75,uShimmer:3,uSkirt:.003,uFeed:.55,uStand:[.1,.16],uLag:.03,uDisplayExposure:0,uBloomStrength:.35,uBloomThreshold:.5,uDisplayTonemap:4}}],Dt={id:ae,slug:oe,title:re,display:ne,date:ie,tags:ce,site:le,passes:se,precision:ue,poster:fe,run:ve,video:pe,still:me,ref:xe,notes:he,presets:de},Ht=Object.freeze(Object.defineProperty({__proto__:null,date:ie,default:Dt,display:ne,id:ae,notes:he,passes:se,poster:fe,precision:ue,presets:de,ref:xe,run:ve,site:le,slug:oe,still:me,tags:ce,title:re,video:pe},Symbol.toStringTag,{value:"Module"})),be="018",ye="druse",ge="Druse",Se={exposure:1.8,tonemap:"luma"},ze="2026-12-27",Te=["crystal","caustics","spectral","points","scatter","stateful"],_e={ground:"#050506",ink:"#e9ecf4",about:"Crystals growing through one white beam. Every colour on the floor is where a photon landed after the glass had bent it.",knobs:["uSpread|Dispersion","uBeam|Beam","uRipple|Ripple"],lamp:["uLightAz","uLightEl"],again:"Grow another"},ke=[{id:"crystals",shader:"buffer-crystals.frag",size:40},{id:"photons",shader:"points-photons.vert",size:1024,count:262144},{id:"floor",shader:"buffer-floor.frag",size:1024},{id:"mist",shader:"points-mist.vert",size:300,count:65536},{id:"air",shader:"buffer-air.frag",size:300}],Re="float32",Ue={frame:60,seed:16,draws:8,spp:8},we={warm:3,develop:480,sorts:4},Pe={width:3200,height:3200,spp:64},Fe={size:120,draws:2,spp:2,frame:4,seed:16},Le={seconds:14,fps:60},Ee=`A crust of crystals growing off black stone, with one white beam through it. Every colour on the floor is where a photon landed.

A crystal is twelve half-spaces, each moving out at its own rate, so any moment of growth costs O(1). Photons are traced forward in a vertex shader (exact Fresnel, Snell, Cauchy's law) and left on the floor; the image pass goes backward from the eye through the same glass. The cost is O(photons x bounces x crystals) for the light and O(pixels x bounces x crystals) for the picture.

The seed picks the sort of druse first (tower, twins, fan, needles), then the details.

Set by hand: growth rates, positions, tilts, the ripple of the faces, the milkiness of the glass, the room it mirrors, and the dispersion, about sixteen times that of quartz; the preset "real quartz" has the true one. There is no diffraction.`,qe=[{name:"still (grown, keeps every photon)",values:{uIor:1.62,uSpread:.28,uRipple:.01,uStone:1,uPolish:.04,uMist:.07,uRoom:.9,uMilk:.025,uLife:0,uPace:1,uCount:34,uStout:1,uLightAz:19,uLightEl:31,uBeam:.42,uSplat:2.5,uMemory:.98,uDisplayExposure:1.8,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}},{name:"one crystal",values:{uIor:1.62,uSpread:.28,uRipple:.01,uStone:1,uPolish:.04,uMist:.07,uRoom:.9,uMilk:.025,uLife:480,uPace:1,uCount:1,uStout:1.5,uLightAz:19,uLightEl:31,uBeam:.34,uSplat:2.5,uMemory:.8,uDisplayExposure:1.8,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}},{name:"real quartz",values:{uIor:1.546,uSpread:.017,uRipple:.01,uStone:1,uPolish:.04,uMist:.07,uRoom:.9,uMilk:.025,uLife:480,uPace:1,uCount:34,uStout:1,uLightAz:19,uLightEl:31,uBeam:.42,uSplat:2.5,uMemory:.8,uDisplayExposure:1.8,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}},{name:"low lamp",values:{uIor:1.62,uSpread:.28,uRipple:.01,uStone:1,uPolish:.04,uMist:.07,uRoom:.9,uMilk:.025,uLife:480,uPace:1,uCount:34,uStout:1,uLightAz:-28,uLightEl:15,uBeam:.36,uSplat:2.5,uMemory:.8,uDisplayExposure:1.8,uBloomStrength:0,uBloomThreshold:1,uDisplayTonemap:4}}],Be="still (grown, keeps every photon)",Mt={id:be,slug:ye,title:ge,display:Se,date:ze,tags:Te,site:_e,passes:ke,precision:Re,poster:Ue,run:we,still:Pe,ref:Fe,video:Le,notes:Ee,presets:qe,preset:Be},Nt=Object.freeze(Object.defineProperty({__proto__:null,date:ze,default:Mt,display:Se,id:be,notes:Ee,passes:ke,poster:Ue,precision:Re,preset:Be,presets:qe,ref:Fe,run:we,site:_e,slug:ye,still:Pe,tags:Te,title:ge,video:Le},Symbol.toStringTag,{value:"Module"})),Ae="020",Oe="ctenophore",Ie="Ctenophore",Ce={exposure:.32,tonemap:"luma",bloom:{strength:.06,threshold:0,size:256,iterations:5}},De="2026-12-28",He=["mesh","organism","diffraction","iridescence","depth-of-field"],Me={ground:"#0d1820",ink:"#cfe6ee",about:"A comb jelly. Eight rows of plates beat in waves, and each plate shows colour only while its cilia face the lamp.",knobs:["uColour|Iridescence","uAperture|Depth of field","uSway|Sway"],lamp:["uLightAz","uLightEl"],deep:16},Ne=[{id:"snow",shader:"mesh-snow",grid:[1,1],count:1500},{id:"skin",shader:"mesh-skin",grid:[256,128]},{id:"sleeves",shader:"mesh-sleeve",grid:[256,48],count:3},{id:"tubes",shader:"mesh-tube",grid:[240,2],count:31},{id:"combs",shader:"mesh-comb",grid:[6,10],count:496},{id:"filaments",shader:"mesh-filament",grid:[40,2],count:420}],je={frame:0,seed:0},We={seconds:20,fps:60},Ge={width:4e3,height:4e3,spp:4},Xe=`A comb jelly, after photographs of Pleurobrachia: a body you can hardly see, and eight rows of beating plates that break white light into colour. A plate catches the lamp only at the angle its cilia allow, so the colour travels because the stroke does.

Every pass is a mesh that adds light to one layer. Blur is part of each shape and not a filter: a thread out of focus is wider and dimmer.

Set by hand: the shapes, the timing of the stroke and the way the tentacles trail. There is no fluid solver.`,jt={id:Ae,slug:Oe,title:Ie,display:Ce,date:De,tags:He,site:Me,meshes:Ne,poster:je,video:We,still:Ge,notes:Xe},Wt=Object.freeze(Object.defineProperty({__proto__:null,date:De,default:jt,display:Ce,id:Ae,meshes:Ne,notes:Xe,poster:je,site:Me,slug:Oe,still:Ge,tags:He,title:Ie,video:We},Symbol.toStringTag,{value:"Module"})),Ve="021",Ke="fathom",Je="Fathom",Qe={exposure:0,tonemap:"aces"},$e="2026-12-31",Ye=["water","refraction","sky","light-shafts","fish","stateless"],Ze={ground:"#04141f",ink:"#c4eef6",about:"The sea from two fathoms down. The whole sky is bent into one bright window overhead, and past its edge the surface is a mirror.",knobs:["uHour|Time of day","uSwell|Swell","uDepth|Depth"]},et=[{id:"waves",shader:"buffer-waves.frag",size:16,view:!0},{id:"life",shader:"buffer-life.frag",size:16,view:!0},{id:"who",shader:"buffer-who.frag",size:128,view:!0},{id:"sea",shader:"buffer-sea.frag",size:512,view:!0},{id:"slope",shader:"buffer-slope.frag",size:768,view:!0},{id:"deck",shader:"buffer-deck.frag",size:2048,view:!0},{id:"air",shader:"buffer-air.frag",size:320,view:!0},{id:"sky",shader:"buffer-sky.frag",size:1536,view:!0},{id:"lens",shader:"buffer-lens.frag",size:1024,view:!0},{id:"shafts",shader:"buffer-shafts.frag",size:1024,view:!0},{id:"beams",shader:"buffer-beams.frag",size:768,view:!0}],tt="float32",at={frame:1500,seed:0,draws:2,spp:8},ot={width:4e3,height:4e3,spp:16},rt={seconds:20,fps:60},nt={size:160,draws:2,spp:2,frame:1500,seed:0},it=`The sea seen from below. Refraction gathers the whole sky into a cone of 97 degrees (Snell's window); outside it the surface reflects everything, and mirrors the dark.

The surface is 88 deep-water waves, omega^2 = g k, carried sideways so that crests pinch (Gerstner, 1802). A ray finds it on a map; a still picture then solves the waves themselves, and one in motion reads their slope from a second map. Red, green and blue leave in their own directions, by dispersion. One knob sets the time: the sun follows its path at an equinox 30 degrees north, and the air, the clouds' light, the shafts and the exposure follow the sun.

Nothing is state. Every pass is a map of the time and the knobs, redrawn when one of them moves: O(texels x waves) for the sea and its shafts, O(pixels x steps x bounces) for the picture, which asks a small map of directions who might be in the way instead of every fish. The shafts depend only on the direction from the eye, so they are summed once per direction and the picture has no noise. A fish is silver by upright plates in its scales, whichever way the body curves (Denton, 1970), so a flank mirrors the light beyond it.

Set by hand: the clouds, which are folded noise; light scattered more than once; the brightness and contrast of the shafts; clearer, warmer water and more ozone near sunset, or the gold would not survive the water nor the zenith turn indigo; dispersion two and a half times water's own; the lens falloff; the fish, their shape, the way they go, and a silver duller than life, which would match the water and vanish; the paths of the bubbles.`,Gt={id:Ve,slug:Ke,title:Je,display:Qe,date:$e,tags:Ye,site:Ze,passes:et,precision:tt,poster:at,still:ot,video:rt,ref:nt,notes:it},Xt=Object.freeze(Object.defineProperty({__proto__:null,date:$e,default:Gt,display:Qe,id:Ve,notes:it,passes:et,poster:at,precision:tt,ref:nt,site:Ze,slug:Ke,still:ot,tags:Ye,title:Je,video:rt},Symbol.toStringTag,{value:"Module"})),ct="022",lt="totality",st="Totality",ut={exposure:.35,tonemap:"tanh"},ft="2027-01-01",vt=["sun","eclipse","magnetic-field","mesh","stateless"],pt={ground:"#1b2030",ink:"#e4e7ee",about:"A total eclipse of the sun. Every strand of the corona is one line of the sun's magnetic field, traced from its surface.",knobs:["uIron|Iron light","uActivity|Solar activity|release","uGlare|Glare"],carry:["uMoonX","uMoonY"],drag:"move the moon",deep:12,again:"Another sun"},mt=[{id:"charges",shader:"buffer-charges.frag",size:16,view:!0},{id:"sources",shader:"buffer-sources.frag",size:32,view:!0},{id:"mean",shader:"buffer-mean.frag",size:8,view:!0},{id:"lines",shader:"buffer-lines.frag",size:1536,substeps:64,view:!0},{id:"info",shader:"buffer-info.frag",size:192,view:!0},{id:"arcs",shader:"buffer-arcs.frag",size:768,substeps:13,view:!0},{id:"beads",shader:"buffer-beads.frag",size:7,view:!0}],xt=[{id:"corona",shader:"mesh-line",grid:[63,1],count:36864},{id:"prominences",shader:"mesh-arc",grid:[13,1],count:36864}],ht="float32",dt={frame:600,seed:1,draws:2,spp:4},bt={width:4e3,height:4e3,spp:8},yt={seconds:50,fps:60},gt={size:160,draws:2,spp:2,frame:600,seed:1},St=`A total eclipse. 256 magnetic sources under the surface and their images in a source surface at 2.5 radii give the field (Schatten et al., 1969; Altschuler and Newkirk, 1969), 36,864 field lines are traced through it, and each is hung in front of the sky as a ribbon of threads. Lines that close make the loops, lines that leave make the streamers. A seed is a sun.

The brightness of the corona follows Baumbach (1937), divided by its mean round each ring as eclipse pictures are (Morgan et al., 2006). In iron light the loops are green and the open rays red, for the two lines of iron that glow at 1.8 and 1.2 million kelvin (Habbal et al., 2010). The second line is infrared, so its red is a stand-in. What is left of the sun is integrated behind a moon with mountains, which is why the last of it is a point.

Set by hand: where the sources lie, the brightness of each strand, a slight wander of the open lines, the prominences, the glare, and a totality of a few dozen seconds.`,Vt={id:ct,slug:lt,title:st,display:ut,date:ft,tags:vt,site:pt,passes:mt,meshes:xt,precision:ht,poster:dt,still:bt,video:yt,ref:gt,notes:St},Kt=Object.freeze(Object.defineProperty({__proto__:null,date:ft,default:Vt,display:ut,id:ct,meshes:xt,notes:St,passes:mt,poster:dt,precision:ht,ref:gt,site:pt,slug:lt,still:bt,tags:vt,title:st,video:yt},Symbol.toStringTag,{value:"Module"})),Jt={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
uniform sampler2D uGas;
uniform sampler2D uCells;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (uInit == 1) { fragColor = vec4(0.0); return; }
ivec2 a = ivec2(fragCoord);
if (!rnFirst()) { fragColor = texelFetch(uCells, a, 0); return; }
ivec2 G = textureSize(uGas, 0), lo, hi;
rnSpan(a, G, lo, hi);
float s = 0.0, edge = 0.0;
int m = int(RN_MARGIN * float(min(G.x, G.y)));
for (int y = lo.y; y < hi.y; ++y)
for (int x = lo.x; x < hi.x; ++x) {
vec4 W = rnPrim(texelFetch(uGas, ivec2(x, y), 0));
s = max(s, gasSignal(W, RN_GAMMA));
if (min(min(x, y), min(G.x - 1 - x, G.y - 1 - y)) <= m) edge = max(edge, W.w);
}
fragColor = vec4(s, edge, 0.0, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-cells.frag",kind:"buffer",params:[],buffers:[{name:"uGas",pass:"gas",label:"conserved state"},{name:"uCells",pass:"cells",label:"previous"}]},Qt=Object.freeze(Object.defineProperty({__proto__:null,default:Jt},Symbol.toStringTag,{value:"Module"})),$t={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
uniform sampler2D uSpeed;
uniform sampler2D uClock;
uniform sampler2D uGas;
uniform bool uHold;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (uInit == 1) { fragColor = vec4(0.0); return; }
vec4 self = texelFetch(uClock, ivec2(0), 0);
if (!rnFirst()) { fragColor = self; return; }
ivec2 n = textureSize(uSpeed, 0), G = textureSize(uGas, 0);
float s = 0.0, edge = 0.0;
for (int y = 0; y < n.y; ++y)
for (int x = 0; x < n.x; ++x) {
vec2 b = texelFetch(uSpeed, ivec2(x, y), 0).rg;
s = max(s, b.x);
edge = max(edge, b.y);
}
float dt = uHold && edge > RN_ARRIVED ? 0.0 : RN_CFL / (s * float(min(G.x, G.y)));
fragColor = vec4(dt, self.g + dt, s, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-clock.frag",kind:"buffer",params:[{kind:"toggle",name:"uHold",label:"stop at the frame",def:!0}],buffers:[{name:"uSpeed",pass:"speed",label:"block maxima"},{name:"uClock",pass:"clock",label:"previous"},{name:"uGas",pass:"gas",label:"for its size"}]},Yt=Object.freeze(Object.defineProperty({__proto__:null,default:$t},Symbol.toStringTag,{value:"Module"})),Zt={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
vec2 gasFan(vec4 L, vec4 R, float g) {
float cl = gasSound(L, g), cr = gasSound(R, g);
return vec2(min(L.y - cl, R.y - cr), max(L.y + cl, R.y + cr));
}
vec4 gasHllc(vec4 L, vec4 R, float g) {
vec2 s = gasFan(L, R, g);
if (s.x >= 0.0) return gasFlux(L, g);
if (s.y <= 0.0) return gasFlux(R, g);
float ml = L.x * (s.x - L.y), mr = R.x * (s.y - R.y);
float sm = (R.w - L.w + ml * L.y - mr * R.y) / (ml - mr);
bool left = sm >= 0.0;
vec4 W = left ? L : R;
float sk = left ? s.x : s.y;
float m = left ? ml : mr;
vec4 U = gasCons(W, g);
float rho = m / (sk - sm);
vec4 star = rho * vec4(1.0, sm, W.z, U.w / W.x + (sm - W.y) * (sm + W.w / m));
return gasFlux(W, g) + sk * (star - U);
}
vec4 gasHll(vec4 L, vec4 R, float g) {
vec2 s = gasFan(L, R, g);
if (s.x >= 0.0) return gasFlux(L, g);
if (s.y <= 0.0) return gasFlux(R, g);
return (s.y * gasFlux(L, g) - s.x * gasFlux(R, g)
+ s.x * s.y * (gasCons(R, g) - gasCons(L, g))) / (s.y - s.x);
}
float gasMinmod(float a, float b) {
return a * b <= 0.0 ? 0.0 : (abs(a) < abs(b) ? a : b);
}
float gasSlope(float dl, float dr) {
return gasMinmod(0.5 * (dl + dr), 2.0 * gasMinmod(dl, dr));
}
vec4 gasSlope(vec4 dl, vec4 dr) {
return vec4(gasSlope(dl.x, dr.x), gasSlope(dl.y, dr.y),
gasSlope(dl.z, dr.z), gasSlope(dl.w, dr.w));
}
vec4 gasHalfStep(vec4 W, vec4 d, float k, float g) {
return W - 0.5 * k * vec4(W.y * d.x + W.x * d.y,
W.y * d.y + d.w / W.x,
W.y * d.z,
W.y * d.w + g * W.w * d.y);
}
void gasFaces(vec4 Wm, vec4 W, vec4 Wp, float k, float g, vec2 floors,
out vec4 lo, out vec4 hi) {
vec4 d = gasSlope(W - Wm, Wp - W);
vec4 h = gasHalfStep(W, d, k, g);
lo = h - 0.5 * d;
hi = h + 0.5 * d;
if (min(lo.x, hi.x) < floors.x || min(lo.w, hi.w) < floors.y) {
lo = W;
hi = W;
}
}
uniform sampler2D uGas;
uniform sampler2D uClock;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (uInit == 1) { fragColor = vec4(0.0); return; }
ivec2 c = ivec2(fragCoord), ax = rnAxis(), top = textureSize(uGas, 0) - 1;
float k = texelFetch(uClock, ivec2(0), 0).r * float(min(top.x, top.y) + 1);
vec4 W[4];
for (int e = 0; e < 4; ++e) {
vec4 U = texelFetch(uGas, clamp(c + (e - 2) * ax, ivec2(0), top), 0);
W[e] = rnPrim(ax.x == 1 ? U : gasSwap(U));
}
vec4 skip, L, R;
gasFaces(W[0], W[1], W[2], k, RN_GAMMA, RN_FLOOR, skip, L);
gasFaces(W[1], W[2], W[3], k, RN_GAMMA, RN_FLOOR, R, skip);
vec4 F = gasHllc(L, R, RN_GAMMA);
fragColor = ax.x == 1 ? F : gasSwap(F);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-flux.frag",kind:"buffer",params:[],buffers:[{name:"uGas",pass:"gas",label:"conserved state"},{name:"uClock",pass:"clock",label:"time step"}]},ea=Object.freeze(Object.defineProperty({__proto__:null,default:Zt},Symbol.toStringTag,{value:"Module"})),ta={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
const float NZ_GRAD_SCALE = 1.4142135;
vec2 nzGradVec(vec2 lattice) {
float a = hash21(lattice) * TAU;
return vec2(cos(a), sin(a));
}
vec2 nzGradVecS(vec2 lattice, int seed) {
float a = hash21s(lattice, seed) * TAU;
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
float nzGrad21s(vec2 p, int seed) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float va = dot(nzGradVecS(i + vec2(0.0, 0.0), seed), f - vec2(0.0, 0.0));
float vb = dot(nzGradVecS(i + vec2(1.0, 0.0), seed), f - vec2(1.0, 0.0));
float vc = dot(nzGradVecS(i + vec2(0.0, 1.0), seed), f - vec2(0.0, 1.0));
float vd = dot(nzGradVecS(i + vec2(1.0, 1.0), seed), f - vec2(1.0, 1.0));
return NZ_GRAD_SCALE * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
float nzValue21(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float a = hash21(i + vec2(0.0, 0.0));
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float nzValue31(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = quintic(f);
float a = mix(mix(hash31(i + vec3(0, 0, 0)), hash31(i + vec3(1, 0, 0)), u.x),
mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), u.x), u.y);
float b = mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), u.x),
mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), u.x), u.y);
return mix(a, b, u.z);
}
float nzValue21s(vec2 p) { return nzValue21(p) * 2.0 - 1.0; }
float nzValue31s(vec3 p) { return nzValue31(p) * 2.0 - 1.0; }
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
float nzFbm21s(vec2 p, int octaves, float lacunarity, float gain, int seed) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * nzGrad21s(p, seed + i);
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
float nzRidged21(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * (1.0 - abs(nzGrad21(p)));
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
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
vec3 nzGrad21d(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
vec2 du = quinticD(f);
vec2 ga = nzGradVec(i + vec2(0.0, 0.0));
vec2 gb = nzGradVec(i + vec2(1.0, 0.0));
vec2 gc = nzGradVec(i + vec2(0.0, 1.0));
vec2 gd = nzGradVec(i + vec2(1.0, 1.0));
float va = dot(ga, f - vec2(0.0, 0.0));
float vb = dot(gb, f - vec2(1.0, 0.0));
float vc = dot(gc, f - vec2(0.0, 1.0));
float vd = dot(gd, f - vec2(1.0, 1.0));
float k0 = vb - va;
float k1 = vc - va;
float k2 = va - vb - vc + vd;
float n = va + u.x * k0 + u.y * k1 + u.x * u.y * k2;
vec2 grad =
ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
+ du * vec2(k0 + u.y * k2, k1 + u.x * k2);
return NZ_GRAD_SCALE * vec3(n, grad);
}
vec3 nzGrad21ds(vec2 p, int seed) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
vec2 du = quinticD(f);
vec2 ga = nzGradVecS(i + vec2(0.0, 0.0), seed);
vec2 gb = nzGradVecS(i + vec2(1.0, 0.0), seed);
vec2 gc = nzGradVecS(i + vec2(0.0, 1.0), seed);
vec2 gd = nzGradVecS(i + vec2(1.0, 1.0), seed);
float va = dot(ga, f - vec2(0.0, 0.0));
float vb = dot(gb, f - vec2(1.0, 0.0));
float vc = dot(gc, f - vec2(0.0, 1.0));
float vd = dot(gd, f - vec2(1.0, 1.0));
float k0 = vb - va;
float k1 = vc - va;
float k2 = va - vb - vc + vd;
float n = va + u.x * k0 + u.y * k1 + u.x * u.y * k2;
vec2 grad =
ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
+ du * vec2(k0 + u.y * k2, k1 + u.x * k2);
return NZ_GRAD_SCALE * vec3(n, grad);
}
vec3 nzFbm21ds(vec2 p, int octaves, float lacunarity, float gain, int seed) {
mat2 rot = rot2(NZ_FBM_ROT);
mat2 m = mat2(1.0);
float sum = 0.0;
vec2 dsum = vec2(0.0);
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
vec3 nd = nzGrad21ds(m * p, seed + i);
sum += amp * nd.x;
dsum += amp * (transpose(m) * nd.yz);
norm += amp;
m = lacunarity * rot * m;
amp *= gain;
}
return vec3(sum, dsum) / max(norm, EPS);
}
vec3 nzFbm21d(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
mat2 m = mat2(1.0);
float sum = 0.0;
vec2 dsum = vec2(0.0);
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
vec3 nd = nzGrad21d(m * p);
sum += amp * nd.x;
dsum += amp * (transpose(m) * nd.yz);
norm += amp;
m = lacunarity * rot * m;
amp *= gain;
}
return vec3(sum, dsum) / max(norm, EPS);
}
vec2 nzCurlOf(vec2 gradPsi) {
return vec2(gradPsi.y, -gradPsi.x);
}
vec2 nzCurl21(vec2 p, int octaves, float lacunarity, float gain) {
return nzCurlOf(nzFbm21d(p, octaves, lacunarity, gain).yz);
}
vec2 nzCurl21(vec2 p, int octaves) {
return nzCurl21(p, octaves, 2.0, 0.5);
}
vec2 nzCurl21s(vec2 p, int octaves, float lacunarity, float gain, int seed) {
return nzCurlOf(nzFbm21ds(p, octaves, lacunarity, gain, seed).yz);
}
vec2 rnStir(vec2 p, float freq, int k) {
return nzCurl21s(p * freq, 2, 2.0, 0.5, uSeed + k) / 1.18;
}
float rnCirrus(vec2 p) {
p += 0.0072 * rnStir(p, 11.0, 31);
p += 0.0072 * rnStir(p, 11.0, 37);
p += 0.0180 * rnStir(p, 4.0, 41);
return nzFbm21s(p * 7.0, 6, 2.0, 0.71, uSeed) / 0.143;
}
float rnMedium(vec2 p, float contrast, float wall) {
float rho = 0.75 * exp(contrast * rnCirrus(p) - 0.45 * contrast * contrast);
float s = dot(p, vec2(0.62, -0.78)) + 0.03 * nzFbm21s(p * 3.0, 4, 2.0, 0.6, uSeed + 53) / 0.143;
rho *= 1.0 - 0.62 * (1.0 - smoothstep(-0.27, 0.17, s));
rho *= 1.0 + wall * smoothstep(0.215, 0.305, s);
return clamp(rho, 0.06, 14.0);
}
void rnInit(vec2 p, RnSetup k, out vec4 W, out float c) {
const float R0 = 0.05;
W = vec4(k.medium ? rnMedium(p, k.contrast, k.wall) : 1.0, 0.0, 0.0, 0.01);
c = 0.0;
vec2 d = p - RN_CENTRE;
float q = length(d) / R0;
if (q < 1.0) {
float clump = exp(0.35 * nzFbm21s(p * 45.0, 2, 2.0, 1.2, uSeed + 61) / 0.216 - 0.06);
W.x = k.mass * (q < 0.55 ? 1.0 : pow(q / 0.55, -7.0)) * clump + 1.0;
W.yz = d / R0 * 7.0 * sqrt(60.0 / k.mass);
W.w = 0.02 * W.x;
c = 1.0;
}
}
uniform sampler2D uGas;
uniform sampler2D uFlux;
uniform sampler2D uClock;
uniform float uMass;
uniform float uContrast;
uniform float uWall;
uniform float uCool;
float cooled(float T, float rho, float dt) {
const float T0 = 0.02;
if (T <= T0) return T;
return max(T0, T - uCool * rho * dt * (T < 1.0 ? 1.0 : pow(T, -0.7)));
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (uInit == 1) {
vec4 W; float f;
rnInit(rnPos(fragCoord), RnSetup(uMass, uContrast, uWall, true), W, f);
fragColor = gasCons(W, RN_GAMMA);
return;
}
ivec2 c = ivec2(fragCoord), ax = rnAxis(), top = textureSize(uGas, 0) - 1;
float dt = texelFetch(uClock, ivec2(0), 0).r;
float k = dt * float(min(top.x, top.y) + 1);
vec4 U = texelFetch(uGas, c, 0);
vec4 F0 = texelFetch(uFlux, c, 0), F1;
ivec2 up = c + ax;
if (all(lessThanEqual(up, top))) {
F1 = texelFetch(uFlux, up, 0);
} else {
vec4 F = gasFlux(rnPrim(ax.x == 1 ? U : gasSwap(U)), RN_GAMMA);
F1 = ax.x == 1 ? F : gasSwap(F);
}
U -= k * (F1 - F0);
vec4 W = rnPrim(U);
bool touched = U.x < RN_FLOOR.x
|| gasPrim(U, RN_GAMMA).w < RN_FLOOR.y;
if (!rnFirst() && uCool > 0.0) {
float T = W.w / W.x, Tc = cooled(T, W.x, dt);
if (Tc != T) { W.w = W.x * Tc; touched = true; }
}
fragColor = touched ? gasCons(W, RN_GAMMA) : U;
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-gas.frag",kind:"buffer",params:[{kind:"float",name:"uMass",label:"ejecta mass",min:3,max:60,step:.285,def:12},{kind:"float",name:"uContrast",label:"cloud contrast",min:0,max:1.5,step:.0075,def:1},{kind:"float",name:"uWall",label:"cloud wall",min:0,max:8,step:.04,def:4.2},{kind:"float",name:"uCool",label:"cooling",min:0,max:6,step:.03,def:1.2}],buffers:[{name:"uGas",pass:"gas",label:"previous state"},{name:"uFlux",pass:"flux",label:"face fluxes, this sweep"},{name:"uClock",pass:"clock",label:"time step"}]},aa=Object.freeze(Object.defineProperty({__proto__:null,default:ta},Symbol.toStringTag,{value:"Module"})),oa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
struct RnLook {
vec3 shell;
vec3 hot;
vec3 gold;
vec3 ember;
};
float rnAge(float t) { return pow(max(t, 0.0) / 0.087, 2.0 / 3.0); }
float rnExposure(float age) { return 1.4 * mix(0.45, 1.0, sat(age / 0.45)); }
float rnBand(float lT, float at, float width) {
float x = (lT - log(at)) / width;
return exp(-x * x);
}
vec3 rnEmission(float lr, float lp, float c, float trend, float age, RnLook k) {
float r = exp(lr), lT = lp - lr;
float rel = exp(clamp(lr - trend, -2.0, 1.8));
float swept = 1.0 - c;
float em = pow(r / 8.0, 1.7) * pow(rel, 0.9) * swept;
vec3 L = em * rnBand(lT, 0.06, 0.8) * 0.8 * vec3(1.0, 0.16, 0.10)
+ em * rnBand(lT, 0.35, 0.9) * 2.7 * k.shell
+ pow(r / 6.0, 1.1) * pow(rel, 1.4) * swept * rnBand(lT, 3.0, 1.5) * 0.9 * k.hot;
float shocked = 1.0 / (1.0 + exp(-(lT - log(0.035)) / 0.25));
float e = (0.7 + 1.8 * min(age * age, 1.4)) * pow(c, 1.6) * pow(min(r / 5.0, 5.0), 1.1)
* pow(rel, 1.5) * (shocked + 0.03);
float heat = pow(sat((e - 0.12) / 1.5), 0.75);
L += e * mix(0.55, 1.30, heat) * mix(2.1 * k.ember, 2.0 * k.gold + 0.12, heat);
float p = exp(lp);
float lit = max(smoothstep(0.02, 0.05, p), smoothstep(0.01, 0.04, c));
return L * lit * rnExposure(age);
}
vec4 rnSpline(float t) {
float t2 = t * t, t3 = t2 * t;
return vec4((1.0 - t) * (1.0 - t) * (1.0 - t), 3.0 * t3 - 6.0 * t2 + 4.0,
-3.0 * t3 + 3.0 * t2 + 3.0 * t + 1.0, t3) / 6.0;
}
vec4 rnSplineD(float t) {
float t2 = t * t;
return vec4(-(1.0 - t) * (1.0 - t), 3.0 * t2 - 4.0 * t, -3.0 * t2 + 2.0 * t + 1.0, t2) * 0.5;
}
vec4 rnSmooth(sampler2D s, vec2 uv) {
ivec2 n = textureSize(s, 0);
vec2 p = uv * vec2(n) - 0.5;
ivec2 i = ivec2(floor(p));
vec4 bx = rnSpline(p.x - floor(p.x)), by = rnSpline(p.y - floor(p.y));
vec4 o = vec4(0.0);
for (int y = 0; y < 4; ++y)
for (int x = 0; x < 4; ++x)
o += bx[x] * by[y] * texelFetch(s, clamp(i + ivec2(x - 1, y - 1), ivec2(0), n - 1), 0);
return o;
}
bool rnLookDue() { return uInit == 1 || uSubstep == uSubsteps - 1; }
void rnBlock(ivec2 a, ivec2 src, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * src / n;
hi = max(lo + 1, ((a + 1) * src + n - 1) / n);
}
uniform sampler2D uLight;
uniform sampler2D uGlow;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 a = ivec2(fragCoord), n = textureSize(uLight, 0);
if (!rnLookDue()) { fragColor = texelFetch(uGlow, a, 0); return; }
vec2 sg = vec2(0.022, 0.075) * float(min(n.x, n.y));
vec3 near = vec3(0.0), far = vec3(0.0);
vec2 sum = vec2(0.0);
for (int y = -14; y <= 14; ++y)
for (int x = -14; x <= 14; ++x) {
ivec2 q = a + ivec2(x, y);
vec2 w = exp(-0.5 * float(x * x + y * y) / (sg * sg));
sum += w;
if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, n))) continue;
vec3 L = texelFetch(uLight, q, 0).rgb;
near += w.x * L;
far += w.y * L;
}
fragColor = vec4(0.55 * near / sum.x + 0.75 * far / sum.y, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-glow.frag",kind:"buffer",params:[],buffers:[{name:"uLight",pass:"light",label:"emission"},{name:"uGlow",pass:"glow",label:"previous"}]},ra=Object.freeze(Object.defineProperty({__proto__:null,default:oa},Symbol.toStringTag,{value:"Module"})),na={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
struct RnLook {
vec3 shell;
vec3 hot;
vec3 gold;
vec3 ember;
};
float rnAge(float t) { return pow(max(t, 0.0) / 0.087, 2.0 / 3.0); }
float rnExposure(float age) { return 1.4 * mix(0.45, 1.0, sat(age / 0.45)); }
float rnBand(float lT, float at, float width) {
float x = (lT - log(at)) / width;
return exp(-x * x);
}
vec3 rnEmission(float lr, float lp, float c, float trend, float age, RnLook k) {
float r = exp(lr), lT = lp - lr;
float rel = exp(clamp(lr - trend, -2.0, 1.8));
float swept = 1.0 - c;
float em = pow(r / 8.0, 1.7) * pow(rel, 0.9) * swept;
vec3 L = em * rnBand(lT, 0.06, 0.8) * 0.8 * vec3(1.0, 0.16, 0.10)
+ em * rnBand(lT, 0.35, 0.9) * 2.7 * k.shell
+ pow(r / 6.0, 1.1) * pow(rel, 1.4) * swept * rnBand(lT, 3.0, 1.5) * 0.9 * k.hot;
float shocked = 1.0 / (1.0 + exp(-(lT - log(0.035)) / 0.25));
float e = (0.7 + 1.8 * min(age * age, 1.4)) * pow(c, 1.6) * pow(min(r / 5.0, 5.0), 1.1)
* pow(rel, 1.5) * (shocked + 0.03);
float heat = pow(sat((e - 0.12) / 1.5), 0.75);
L += e * mix(0.55, 1.30, heat) * mix(2.1 * k.ember, 2.0 * k.gold + 0.12, heat);
float p = exp(lp);
float lit = max(smoothstep(0.02, 0.05, p), smoothstep(0.01, 0.04, c));
return L * lit * rnExposure(age);
}
vec4 rnSpline(float t) {
float t2 = t * t, t3 = t2 * t;
return vec4((1.0 - t) * (1.0 - t) * (1.0 - t), 3.0 * t3 - 6.0 * t2 + 4.0,
-3.0 * t3 + 3.0 * t2 + 3.0 * t + 1.0, t3) / 6.0;
}
vec4 rnSplineD(float t) {
float t2 = t * t;
return vec4(-(1.0 - t) * (1.0 - t), 3.0 * t2 - 4.0 * t, -3.0 * t2 + 2.0 * t + 1.0, t2) * 0.5;
}
vec4 rnSmooth(sampler2D s, vec2 uv) {
ivec2 n = textureSize(s, 0);
vec2 p = uv * vec2(n) - 0.5;
ivec2 i = ivec2(floor(p));
vec4 bx = rnSpline(p.x - floor(p.x)), by = rnSpline(p.y - floor(p.y));
vec4 o = vec4(0.0);
for (int y = 0; y < 4; ++y)
for (int x = 0; x < 4; ++x)
o += bx[x] * by[y] * texelFetch(s, clamp(i + ivec2(x - 1, y - 1), ivec2(0), n - 1), 0);
return o;
}
bool rnLookDue() { return uInit == 1 || uSubstep == uSubsteps - 1; }
void rnBlock(ivec2 a, ivec2 src, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * src / n;
hi = max(lo + 1, ((a + 1) * src + n - 1) / n);
}
uniform sampler2D uGas;
uniform sampler2D uTracer;
uniform sampler2D uTrend;
uniform sampler2D uClock;
uniform sampler2D uLight;
uniform vec3 uShell;
uniform vec3 uHot;
uniform vec3 uGold;
uniform vec3 uEmber;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 a = ivec2(fragCoord);
if (!rnLookDue()) { fragColor = texelFetch(uLight, a, 0); return; }
RnLook k = RnLook(uShell, uHot, uGold, uEmber);
float age = rnAge(texelFetch(uClock, ivec2(0), 0).g);
float trend = texelFetch(uTrend, a, 0).r;
ivec2 lo, hi;
rnBlock(a, textureSize(uGas, 0), lo, hi);
vec3 s = vec3(0.0);
for (int y = lo.y; y < hi.y; ++y)
for (int x = lo.x; x < hi.x; ++x) {
vec4 W = rnPrim(texelFetch(uGas, ivec2(x, y), 0));
float c = sat(texelFetch(uTracer, ivec2(x, y), 0).r / W.x);
s += min(rnEmission(log(W.x), log(W.w), c, trend, age, k), 4.0);
}
fragColor = vec4(s / float((hi.x - lo.x) * (hi.y - lo.y)), 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-light.frag",kind:"buffer",params:[{kind:"color",name:"uShell",label:"shell",def:[.21568627450980393,.8588235294117647,.9333333333333333]},{kind:"color",name:"uHot",label:"hot gas",def:[.25882352941176473,.3843137254901961,.7372549019607844]},{kind:"color",name:"uGold",label:"dense ejecta",def:[1,.7372549019607844,.40784313725490196]},{kind:"color",name:"uEmber",label:"thin ejecta",def:[.803921568627451,.4235294117647059,.20392156862745098]}],buffers:[{name:"uGas",pass:"gas",label:"conserved state"},{name:"uTracer",pass:"tracer",label:"ejecta"},{name:"uTrend",pass:"trend",label:"neighbourhood density"},{name:"uClock",pass:"clock",label:"time"},{name:"uLight",pass:"light",label:"previous"}]},ia=Object.freeze(Object.defineProperty({__proto__:null,default:na},Symbol.toStringTag,{value:"Module"})),ca={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
struct RnLook {
vec3 shell;
vec3 hot;
vec3 gold;
vec3 ember;
};
float rnAge(float t) { return pow(max(t, 0.0) / 0.087, 2.0 / 3.0); }
float rnExposure(float age) { return 1.4 * mix(0.45, 1.0, sat(age / 0.45)); }
float rnBand(float lT, float at, float width) {
float x = (lT - log(at)) / width;
return exp(-x * x);
}
vec3 rnEmission(float lr, float lp, float c, float trend, float age, RnLook k) {
float r = exp(lr), lT = lp - lr;
float rel = exp(clamp(lr - trend, -2.0, 1.8));
float swept = 1.0 - c;
float em = pow(r / 8.0, 1.7) * pow(rel, 0.9) * swept;
vec3 L = em * rnBand(lT, 0.06, 0.8) * 0.8 * vec3(1.0, 0.16, 0.10)
+ em * rnBand(lT, 0.35, 0.9) * 2.7 * k.shell
+ pow(r / 6.0, 1.1) * pow(rel, 1.4) * swept * rnBand(lT, 3.0, 1.5) * 0.9 * k.hot;
float shocked = 1.0 / (1.0 + exp(-(lT - log(0.035)) / 0.25));
float e = (0.7 + 1.8 * min(age * age, 1.4)) * pow(c, 1.6) * pow(min(r / 5.0, 5.0), 1.1)
* pow(rel, 1.5) * (shocked + 0.03);
float heat = pow(sat((e - 0.12) / 1.5), 0.75);
L += e * mix(0.55, 1.30, heat) * mix(2.1 * k.ember, 2.0 * k.gold + 0.12, heat);
float p = exp(lp);
float lit = max(smoothstep(0.02, 0.05, p), smoothstep(0.01, 0.04, c));
return L * lit * rnExposure(age);
}
vec4 rnSpline(float t) {
float t2 = t * t, t3 = t2 * t;
return vec4((1.0 - t) * (1.0 - t) * (1.0 - t), 3.0 * t3 - 6.0 * t2 + 4.0,
-3.0 * t3 + 3.0 * t2 + 3.0 * t + 1.0, t3) / 6.0;
}
vec4 rnSplineD(float t) {
float t2 = t * t;
return vec4(-(1.0 - t) * (1.0 - t), 3.0 * t2 - 4.0 * t, -3.0 * t2 + 2.0 * t + 1.0, t2) * 0.5;
}
vec4 rnSmooth(sampler2D s, vec2 uv) {
ivec2 n = textureSize(s, 0);
vec2 p = uv * vec2(n) - 0.5;
ivec2 i = ivec2(floor(p));
vec4 bx = rnSpline(p.x - floor(p.x)), by = rnSpline(p.y - floor(p.y));
vec4 o = vec4(0.0);
for (int y = 0; y < 4; ++y)
for (int x = 0; x < 4; ++x)
o += bx[x] * by[y] * texelFetch(s, clamp(i + ivec2(x - 1, y - 1), ivec2(0), n - 1), 0);
return o;
}
bool rnLookDue() { return uInit == 1 || uSubstep == uSubsteps - 1; }
void rnBlock(ivec2 a, ivec2 src, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * src / n;
hi = max(lo + 1, ((a + 1) * src + n - 1) / n);
}
uniform sampler2D uGas;
uniform sampler2D uMean;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (!rnLookDue()) { fragColor = texelFetch(uMean, ivec2(fragCoord), 0); return; }
ivec2 lo, hi;
rnBlock(ivec2(fragCoord), textureSize(uGas, 0), lo, hi);
float s = 0.0;
for (int y = lo.y; y < hi.y; ++y)
for (int x = lo.x; x < hi.x; ++x)
s += log(max(texelFetch(uGas, ivec2(x, y), 0).x, RN_FLOOR.x));
fragColor = vec4(s / float((hi.x - lo.x) * (hi.y - lo.y)), 0.0, 0.0, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-mean.frag",kind:"buffer",params:[],buffers:[{name:"uGas",pass:"gas",label:"conserved state"},{name:"uMean",pass:"mean",label:"previous"}]},la=Object.freeze(Object.defineProperty({__proto__:null,default:ca},Symbol.toStringTag,{value:"Module"})),sa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
uniform sampler2D uCells;
uniform sampler2D uSpeed;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (uInit == 1) { fragColor = vec4(0.0); return; }
ivec2 a = ivec2(fragCoord);
if (!rnFirst()) { fragColor = texelFetch(uSpeed, a, 0); return; }
ivec2 lo, hi;
rnSpan(a, textureSize(uCells, 0), lo, hi);
vec2 m = vec2(0.0);
for (int y = lo.y; y < hi.y; ++y)
for (int x = lo.x; x < hi.x; ++x) m = max(m, texelFetch(uCells, ivec2(x, y), 0).rg);
fragColor = vec4(m, 0.0, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-speed.frag",kind:"buffer",params:[],buffers:[{name:"uCells",pass:"cells",label:"4 x 4 maxima"},{name:"uSpeed",pass:"speed",label:"previous"}]},ua=Object.freeze(Object.defineProperty({__proto__:null,default:sa},Symbol.toStringTag,{value:"Module"})),fa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
float gasMinmod(float a, float b) {
return a * b <= 0.0 ? 0.0 : (abs(a) < abs(b) ? a : b);
}
float gasSlope(float dl, float dr) {
return gasMinmod(0.5 * (dl + dr), 2.0 * gasMinmod(dl, dr));
}
vec4 gasSlope(vec4 dl, vec4 dr) {
return vec4(gasSlope(dl.x, dr.x), gasSlope(dl.y, dr.y),
gasSlope(dl.z, dr.z), gasSlope(dl.w, dr.w));
}
vec4 gasHalfStep(vec4 W, vec4 d, float k, float g) {
return W - 0.5 * k * vec4(W.y * d.x + W.x * d.y,
W.y * d.y + d.w / W.x,
W.y * d.z,
W.y * d.w + g * W.w * d.y);
}
void gasFaces(vec4 Wm, vec4 W, vec4 Wp, float k, float g, vec2 floors,
out vec4 lo, out vec4 hi) {
vec4 d = gasSlope(W - Wm, Wp - W);
vec4 h = gasHalfStep(W, d, k, g);
lo = h - 0.5 * d;
hi = h + 0.5 * d;
if (min(lo.x, hi.x) < floors.x || min(lo.w, hi.w) < floors.y) {
lo = W;
hi = W;
}
}
const float NZ_GRAD_SCALE = 1.4142135;
vec2 nzGradVec(vec2 lattice) {
float a = hash21(lattice) * TAU;
return vec2(cos(a), sin(a));
}
vec2 nzGradVecS(vec2 lattice, int seed) {
float a = hash21s(lattice, seed) * TAU;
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
float nzGrad21s(vec2 p, int seed) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float va = dot(nzGradVecS(i + vec2(0.0, 0.0), seed), f - vec2(0.0, 0.0));
float vb = dot(nzGradVecS(i + vec2(1.0, 0.0), seed), f - vec2(1.0, 0.0));
float vc = dot(nzGradVecS(i + vec2(0.0, 1.0), seed), f - vec2(0.0, 1.0));
float vd = dot(nzGradVecS(i + vec2(1.0, 1.0), seed), f - vec2(1.0, 1.0));
return NZ_GRAD_SCALE * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
float nzValue21(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float a = hash21(i + vec2(0.0, 0.0));
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float nzValue31(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = quintic(f);
float a = mix(mix(hash31(i + vec3(0, 0, 0)), hash31(i + vec3(1, 0, 0)), u.x),
mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), u.x), u.y);
float b = mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), u.x),
mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), u.x), u.y);
return mix(a, b, u.z);
}
float nzValue21s(vec2 p) { return nzValue21(p) * 2.0 - 1.0; }
float nzValue31s(vec3 p) { return nzValue31(p) * 2.0 - 1.0; }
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
float nzFbm21s(vec2 p, int octaves, float lacunarity, float gain, int seed) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * nzGrad21s(p, seed + i);
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
float nzRidged21(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * (1.0 - abs(nzGrad21(p)));
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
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
vec3 nzGrad21d(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
vec2 du = quinticD(f);
vec2 ga = nzGradVec(i + vec2(0.0, 0.0));
vec2 gb = nzGradVec(i + vec2(1.0, 0.0));
vec2 gc = nzGradVec(i + vec2(0.0, 1.0));
vec2 gd = nzGradVec(i + vec2(1.0, 1.0));
float va = dot(ga, f - vec2(0.0, 0.0));
float vb = dot(gb, f - vec2(1.0, 0.0));
float vc = dot(gc, f - vec2(0.0, 1.0));
float vd = dot(gd, f - vec2(1.0, 1.0));
float k0 = vb - va;
float k1 = vc - va;
float k2 = va - vb - vc + vd;
float n = va + u.x * k0 + u.y * k1 + u.x * u.y * k2;
vec2 grad =
ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
+ du * vec2(k0 + u.y * k2, k1 + u.x * k2);
return NZ_GRAD_SCALE * vec3(n, grad);
}
vec3 nzGrad21ds(vec2 p, int seed) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
vec2 du = quinticD(f);
vec2 ga = nzGradVecS(i + vec2(0.0, 0.0), seed);
vec2 gb = nzGradVecS(i + vec2(1.0, 0.0), seed);
vec2 gc = nzGradVecS(i + vec2(0.0, 1.0), seed);
vec2 gd = nzGradVecS(i + vec2(1.0, 1.0), seed);
float va = dot(ga, f - vec2(0.0, 0.0));
float vb = dot(gb, f - vec2(1.0, 0.0));
float vc = dot(gc, f - vec2(0.0, 1.0));
float vd = dot(gd, f - vec2(1.0, 1.0));
float k0 = vb - va;
float k1 = vc - va;
float k2 = va - vb - vc + vd;
float n = va + u.x * k0 + u.y * k1 + u.x * u.y * k2;
vec2 grad =
ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
+ du * vec2(k0 + u.y * k2, k1 + u.x * k2);
return NZ_GRAD_SCALE * vec3(n, grad);
}
vec3 nzFbm21ds(vec2 p, int octaves, float lacunarity, float gain, int seed) {
mat2 rot = rot2(NZ_FBM_ROT);
mat2 m = mat2(1.0);
float sum = 0.0;
vec2 dsum = vec2(0.0);
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
vec3 nd = nzGrad21ds(m * p, seed + i);
sum += amp * nd.x;
dsum += amp * (transpose(m) * nd.yz);
norm += amp;
m = lacunarity * rot * m;
amp *= gain;
}
return vec3(sum, dsum) / max(norm, EPS);
}
vec3 nzFbm21d(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
mat2 m = mat2(1.0);
float sum = 0.0;
vec2 dsum = vec2(0.0);
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
vec3 nd = nzGrad21d(m * p);
sum += amp * nd.x;
dsum += amp * (transpose(m) * nd.yz);
norm += amp;
m = lacunarity * rot * m;
amp *= gain;
}
return vec3(sum, dsum) / max(norm, EPS);
}
vec2 nzCurlOf(vec2 gradPsi) {
return vec2(gradPsi.y, -gradPsi.x);
}
vec2 nzCurl21(vec2 p, int octaves, float lacunarity, float gain) {
return nzCurlOf(nzFbm21d(p, octaves, lacunarity, gain).yz);
}
vec2 nzCurl21(vec2 p, int octaves) {
return nzCurl21(p, octaves, 2.0, 0.5);
}
vec2 nzCurl21s(vec2 p, int octaves, float lacunarity, float gain, int seed) {
return nzCurlOf(nzFbm21ds(p, octaves, lacunarity, gain, seed).yz);
}
vec2 rnStir(vec2 p, float freq, int k) {
return nzCurl21s(p * freq, 2, 2.0, 0.5, uSeed + k) / 1.18;
}
float rnCirrus(vec2 p) {
p += 0.0072 * rnStir(p, 11.0, 31);
p += 0.0072 * rnStir(p, 11.0, 37);
p += 0.0180 * rnStir(p, 4.0, 41);
return nzFbm21s(p * 7.0, 6, 2.0, 0.71, uSeed) / 0.143;
}
float rnMedium(vec2 p, float contrast, float wall) {
float rho = 0.75 * exp(contrast * rnCirrus(p) - 0.45 * contrast * contrast);
float s = dot(p, vec2(0.62, -0.78)) + 0.03 * nzFbm21s(p * 3.0, 4, 2.0, 0.6, uSeed + 53) / 0.143;
rho *= 1.0 - 0.62 * (1.0 - smoothstep(-0.27, 0.17, s));
rho *= 1.0 + wall * smoothstep(0.215, 0.305, s);
return clamp(rho, 0.06, 14.0);
}
void rnInit(vec2 p, RnSetup k, out vec4 W, out float c) {
const float R0 = 0.05;
W = vec4(k.medium ? rnMedium(p, k.contrast, k.wall) : 1.0, 0.0, 0.0, 0.01);
c = 0.0;
vec2 d = p - RN_CENTRE;
float q = length(d) / R0;
if (q < 1.0) {
float clump = exp(0.35 * nzFbm21s(p * 45.0, 2, 2.0, 1.2, uSeed + 61) / 0.216 - 0.06);
W.x = k.mass * (q < 0.55 ? 1.0 : pow(q / 0.55, -7.0)) * clump + 1.0;
W.yz = d / R0 * 7.0 * sqrt(60.0 / k.mass);
W.w = 0.02 * W.x;
c = 1.0;
}
}
uniform sampler2D uGas;
uniform sampler2D uFlux;
uniform sampler2D uTracer;
uniform sampler2D uClock;
uniform float uMass;
uniform float uContrast;
uniform float uWall;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
if (uInit == 1) {
vec4 W; float f;
rnInit(rnPos(fragCoord), RnSetup(uMass, uContrast, uWall, false), W, f);
fragColor = vec4(W.x * f, 0.0, 0.0, 1.0);
return;
}
ivec2 c = ivec2(fragCoord), ax = rnAxis(), top = textureSize(uGas, 0) - 1;
float k = texelFetch(uClock, ivec2(0), 0).r * float(min(top.x, top.y) + 1);
float f[5], u[5];
float self = 0.0;
for (int e = 0; e < 5; ++e) {
ivec2 q = clamp(c + (e - 2) * ax, ivec2(0), top);
vec4 U = texelFetch(uGas, q, 0);
float rc = texelFetch(uTracer, q, 0).r;
if (e == 2) self = rc;
f[e] = rc / U.x;
u[e] = (ax.x == 1 ? U.y : U.z) / U.x;
}
float m0 = texelFetch(uFlux, c, 0).x;
ivec2 up = c + ax;
bool inside = all(lessThanEqual(up, top));
vec4 Uc = texelFetch(uGas, c, 0);
float m1 = inside ? texelFetch(uFlux, up, 0).x : (ax.x == 1 ? Uc.y : Uc.z);
float F[2];
for (int s = 0; s < 2; ++s) {
bool fwd = (s == 0 ? m0 : m1) >= 0.0;
int i = s + (fwd ? 1 : 2);
float d = gasSlope(f[i] - f[i - 1], f[i + 1] - f[i]);
float face = f[i] + ((fwd ? 0.5 : -0.5) - 0.5 * k * u[i]) * d;
F[s] = (s == 0 ? m0 : m1) * face;
}
fragColor = vec4(self - k * (F[1] - F[0]), 0.0, 0.0, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-tracer.frag",kind:"buffer",params:[{kind:"float",name:"uMass",label:"ejecta mass",min:3,max:60,step:.285,def:12},{kind:"float",name:"uContrast",label:"cloud contrast",min:0,max:1.5,step:.0075,def:1},{kind:"float",name:"uWall",label:"cloud wall",min:0,max:8,step:.04,def:4.2}],buffers:[{name:"uGas",pass:"gas",label:"conserved state"},{name:"uFlux",pass:"flux",label:"face fluxes, this sweep"},{name:"uTracer",pass:"tracer",label:"previous"},{name:"uClock",pass:"clock",label:"time step"}]},va=Object.freeze(Object.defineProperty({__proto__:null,default:fa},Symbol.toStringTag,{value:"Module"})),pa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
struct RnLook {
vec3 shell;
vec3 hot;
vec3 gold;
vec3 ember;
};
float rnAge(float t) { return pow(max(t, 0.0) / 0.087, 2.0 / 3.0); }
float rnExposure(float age) { return 1.4 * mix(0.45, 1.0, sat(age / 0.45)); }
float rnBand(float lT, float at, float width) {
float x = (lT - log(at)) / width;
return exp(-x * x);
}
vec3 rnEmission(float lr, float lp, float c, float trend, float age, RnLook k) {
float r = exp(lr), lT = lp - lr;
float rel = exp(clamp(lr - trend, -2.0, 1.8));
float swept = 1.0 - c;
float em = pow(r / 8.0, 1.7) * pow(rel, 0.9) * swept;
vec3 L = em * rnBand(lT, 0.06, 0.8) * 0.8 * vec3(1.0, 0.16, 0.10)
+ em * rnBand(lT, 0.35, 0.9) * 2.7 * k.shell
+ pow(r / 6.0, 1.1) * pow(rel, 1.4) * swept * rnBand(lT, 3.0, 1.5) * 0.9 * k.hot;
float shocked = 1.0 / (1.0 + exp(-(lT - log(0.035)) / 0.25));
float e = (0.7 + 1.8 * min(age * age, 1.4)) * pow(c, 1.6) * pow(min(r / 5.0, 5.0), 1.1)
* pow(rel, 1.5) * (shocked + 0.03);
float heat = pow(sat((e - 0.12) / 1.5), 0.75);
L += e * mix(0.55, 1.30, heat) * mix(2.1 * k.ember, 2.0 * k.gold + 0.12, heat);
float p = exp(lp);
float lit = max(smoothstep(0.02, 0.05, p), smoothstep(0.01, 0.04, c));
return L * lit * rnExposure(age);
}
vec4 rnSpline(float t) {
float t2 = t * t, t3 = t2 * t;
return vec4((1.0 - t) * (1.0 - t) * (1.0 - t), 3.0 * t3 - 6.0 * t2 + 4.0,
-3.0 * t3 + 3.0 * t2 + 3.0 * t + 1.0, t3) / 6.0;
}
vec4 rnSplineD(float t) {
float t2 = t * t;
return vec4(-(1.0 - t) * (1.0 - t), 3.0 * t2 - 4.0 * t, -3.0 * t2 + 2.0 * t + 1.0, t2) * 0.5;
}
vec4 rnSmooth(sampler2D s, vec2 uv) {
ivec2 n = textureSize(s, 0);
vec2 p = uv * vec2(n) - 0.5;
ivec2 i = ivec2(floor(p));
vec4 bx = rnSpline(p.x - floor(p.x)), by = rnSpline(p.y - floor(p.y));
vec4 o = vec4(0.0);
for (int y = 0; y < 4; ++y)
for (int x = 0; x < 4; ++x)
o += bx[x] * by[y] * texelFetch(s, clamp(i + ivec2(x - 1, y - 1), ivec2(0), n - 1), 0);
return o;
}
bool rnLookDue() { return uInit == 1 || uSubstep == uSubsteps - 1; }
void rnBlock(ivec2 a, ivec2 src, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * src / n;
hi = max(lo + 1, ((a + 1) * src + n - 1) / n);
}
uniform sampler2D uMean;
uniform sampler2D uTrend;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 a = ivec2(fragCoord), n = textureSize(uMean, 0);
if (!rnLookDue()) { fragColor = texelFetch(uTrend, a, 0); return; }
ivec2 at = ivec2(paUv(fragCoord) * vec2(n));
float sg = 0.037 * float(min(n.x, n.y)) / 2.0;
vec2 o = vec2(0.0);
for (int y = -14; y <= 14; ++y)
for (int x = -14; x <= 14; ++x) {
float w = exp(-0.5 * float(x * x + y * y) / (sg * sg));
o += w * vec2(texelFetch(uMean, clamp(at + 2 * ivec2(x, y), ivec2(0), n - 1), 0).r, 1.0);
}
fragColor = vec4(o.x / o.y, 0.0, 0.0, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/016-remnant/buffer-trend.frag",kind:"buffer",params:[],buffers:[{name:"uMean",pass:"mean",label:"block means"},{name:"uTrend",pass:"trend",label:"previous"}]},ma=Object.freeze(Object.defineProperty({__proto__:null,default:pa},Symbol.toStringTag,{value:"Module"})),xa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
vec4 gasSwap(vec4 q) {
return q.xzyw;
}
vec4 gasPrim(vec4 U, float g) {
vec2 v = U.yz / U.x;
return vec4(U.x, v, (g - 1.0) * (U.w - 0.5 * dot(U.yz, v)));
}
vec4 gasCons(vec4 W, float g) {
return vec4(W.x, W.x * W.yz, W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz));
}
float gasSound(vec4 W, float g) {
return sqrt(g * W.w / W.x);
}
vec4 gasFlux(vec4 W, float g) {
float m = W.x * W.y;
float E = W.w / (g - 1.0) + 0.5 * W.x * dot(W.yz, W.yz);
return vec4(m, m * W.y + W.w, m * W.z, (E + W.w) * W.y);
}
float gasSignal(vec4 W, float g) {
return max(abs(W.y), abs(W.z)) + gasSound(W, g);
}
const float RN_GAMMA = 5.0 / 3.0;
const float RN_CFL = 0.4;
const vec2 RN_FLOOR = vec2(1.0e-3, 1.0e-5);
const float RN_ARRIVED = 0.05;
const float RN_MARGIN = 0.035;
const vec2 RN_CENTRE = vec2(0.04, -0.05);
int rnSweep() { return paSample; }
bool rnFirst() { return (rnSweep() & 1) == 0; }
ivec2 rnAxis() {
int s = rnSweep();
return ((s + s / 2) & 1) == 0 ? ivec2(1, 0) : ivec2(0, 1);
}
void rnSpan(ivec2 a, ivec2 source, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * source / n;
hi = max(lo + 1, ((a + 1) * source + n - 1) / n);
}
vec2 rnPos(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
vec4 rnPrim(vec4 U) {
vec4 W = gasPrim(vec4(max(U.x, RN_FLOOR.x), U.yzw), RN_GAMMA);
W.w = max(W.w, RN_FLOOR.y);
return W;
}
struct RnSetup {
float mass;
float contrast;
float wall;
bool medium;
};
struct RnLook {
vec3 shell;
vec3 hot;
vec3 gold;
vec3 ember;
};
float rnAge(float t) { return pow(max(t, 0.0) / 0.087, 2.0 / 3.0); }
float rnExposure(float age) { return 1.4 * mix(0.45, 1.0, sat(age / 0.45)); }
float rnBand(float lT, float at, float width) {
float x = (lT - log(at)) / width;
return exp(-x * x);
}
vec3 rnEmission(float lr, float lp, float c, float trend, float age, RnLook k) {
float r = exp(lr), lT = lp - lr;
float rel = exp(clamp(lr - trend, -2.0, 1.8));
float swept = 1.0 - c;
float em = pow(r / 8.0, 1.7) * pow(rel, 0.9) * swept;
vec3 L = em * rnBand(lT, 0.06, 0.8) * 0.8 * vec3(1.0, 0.16, 0.10)
+ em * rnBand(lT, 0.35, 0.9) * 2.7 * k.shell
+ pow(r / 6.0, 1.1) * pow(rel, 1.4) * swept * rnBand(lT, 3.0, 1.5) * 0.9 * k.hot;
float shocked = 1.0 / (1.0 + exp(-(lT - log(0.035)) / 0.25));
float e = (0.7 + 1.8 * min(age * age, 1.4)) * pow(c, 1.6) * pow(min(r / 5.0, 5.0), 1.1)
* pow(rel, 1.5) * (shocked + 0.03);
float heat = pow(sat((e - 0.12) / 1.5), 0.75);
L += e * mix(0.55, 1.30, heat) * mix(2.1 * k.ember, 2.0 * k.gold + 0.12, heat);
float p = exp(lp);
float lit = max(smoothstep(0.02, 0.05, p), smoothstep(0.01, 0.04, c));
return L * lit * rnExposure(age);
}
vec4 rnSpline(float t) {
float t2 = t * t, t3 = t2 * t;
return vec4((1.0 - t) * (1.0 - t) * (1.0 - t), 3.0 * t3 - 6.0 * t2 + 4.0,
-3.0 * t3 + 3.0 * t2 + 3.0 * t + 1.0, t3) / 6.0;
}
vec4 rnSplineD(float t) {
float t2 = t * t;
return vec4(-(1.0 - t) * (1.0 - t), 3.0 * t2 - 4.0 * t, -3.0 * t2 + 2.0 * t + 1.0, t2) * 0.5;
}
vec4 rnSmooth(sampler2D s, vec2 uv) {
ivec2 n = textureSize(s, 0);
vec2 p = uv * vec2(n) - 0.5;
ivec2 i = ivec2(floor(p));
vec4 bx = rnSpline(p.x - floor(p.x)), by = rnSpline(p.y - floor(p.y));
vec4 o = vec4(0.0);
for (int y = 0; y < 4; ++y)
for (int x = 0; x < 4; ++x)
o += bx[x] * by[y] * texelFetch(s, clamp(i + ivec2(x - 1, y - 1), ivec2(0), n - 1), 0);
return o;
}
bool rnLookDue() { return uInit == 1 || uSubstep == uSubsteps - 1; }
void rnBlock(ivec2 a, ivec2 src, out ivec2 lo, out ivec2 hi) {
ivec2 n = ivec2(uFullRes);
lo = a * src / n;
hi = max(lo + 1, ((a + 1) * src + n - 1) / n);
}
uniform sampler2D uGas;
uniform sampler2D uTracer;
uniform sampler2D uMean;
uniform sampler2D uTrend;
uniform sampler2D uGlow;
uniform sampler2D uClock;
uniform float uMedium;
uniform float uShocks;
uniform float uStar;
uniform vec3 uShell;
uniform vec3 uHot;
uniform vec3 uGold;
uniform vec3 uEmber;
const vec2 KICK = vec2(-0.63, 0.63);
float rnFade(float t, float scale) { return exp(-pow(max(t, 0.0) / scale, 2.0 / 3.0)); }
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 uv = paUv(fragCoord);
ivec2 n = textureSize(uGas, 0);
vec4 clock = texelFetch(uClock, ivec2(0), 0);
float age = rnAge(clock.g);
vec2 g = uv * vec2(n) - 0.5;
ivec2 i = ivec2(floor(g));
vec2 f = g - floor(g);
vec4 bx = rnSpline(f.x), by = rnSpline(f.y), dx = rnSplineD(f.x), dy = rnSplineD(f.y);
float lr = 0.0, lp = 0.0, c = 0.0, gate = 0.0;
vec2 dlp = vec2(0.0);
for (int y = 0; y < 4; ++y)
for (int x = 0; x < 4; ++x) {
ivec2 q = clamp(i + ivec2(x - 1, y - 1), ivec2(0), n - 1);
vec4 W = rnPrim(texelFetch(uGas, q, 0));
float w = bx[x] * by[y], l = log(W.w);
lr += w * log(W.x);
lp += w * l;
c += w * sat(texelFetch(uTracer, q, 0).r / W.x);
dlp += l * vec2(dx[x] * by[y], bx[x] * dy[y]);
gate += w * sat((W.w - 0.25) / 0.5);
}
float trend = rnSmooth(uTrend, uv).r;
vec3 L = rnEmission(lr, lp, c, trend, age, RnLook(uShell, uHot, uGold, uEmber));
float line = min(max(length(dlp) - 0.08, 0.0), 0.5) * 2.0 * sat(2.0 * gate);
L += uShocks * line * (0.22 + 0.25 * c) * rnExposure(age) * vec3(0.5, 0.6, 0.75);
float y = dot(L, vec3(0.2126, 0.7152, 0.0722));
const float KNEE = 1.6;
L *= KNEE * log(1.0 + y / KNEE) / max(y, 1.0e-6);
vec2 s = rnPos(fragCoord) - RN_CENTRE - KICK * clock.g;
float d2 = dot(s, s);
float quiet = (1.0 - smoothstep(0.015, 0.04, exp(lp))) * (1.0 - smoothstep(0.01, 0.03, c));
float rho = exp(mix(lr, rnSmooth(uMean, uv).r, 0.7));
vec3 light = rnSmooth(uGlow, uv).rgb
+ vec3(1.0, 0.93, 0.85) * 1.6 * rnFade(clock.g, 1.5e-3) / (1.0 + d2 / (0.22 * 0.22));
L += uMedium * quiet * pow(rho / (1.0 + rho / 4.5), 1.35) * light * vec3(0.23, 0.275, 0.34);
float core = 6.0 * exp(-d2 / (0.0021 * 0.0021)) + 0.55 * pow(1.0 + d2 / (0.005 * 0.005), -1.3);
L += uStar * (1.0 + 160.0 * rnFade(clock.g, 6.0e-4)) * core * vec3(0.82, 0.92, 1.15);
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
vec4 prev = uAccumEnable == 1
? texelFetch(uAccumTex, ivec2(gl_FragCoord.xy), 0)
: vec4(0.0);
pa_fragColor = prev + acc;
}`,map:[],entry:"artwork/016-remnant/main.frag",kind:"image",params:[{kind:"float",name:"uMedium",label:"light on the medium",min:0,max:2,step:.01,def:.6},{kind:"float",name:"uShocks",label:"shock lines",min:0,max:2,step:.01,def:1},{kind:"float",name:"uStar",label:"neutron star",min:0,max:3,step:.015,def:1},{kind:"color",name:"uShell",label:"shell",def:[.21568627450980393,.8588235294117647,.9333333333333333]},{kind:"color",name:"uHot",label:"hot gas",def:[.25882352941176473,.3843137254901961,.7372549019607844]},{kind:"color",name:"uGold",label:"dense ejecta",def:[1,.7372549019607844,.40784313725490196]},{kind:"color",name:"uEmber",label:"thin ejecta",def:[.803921568627451,.4235294117647059,.20392156862745098]}],buffers:[{name:"uGas",pass:"gas",label:"conserved state"},{name:"uTracer",pass:"tracer",label:"ejecta"},{name:"uMean",pass:"mean",label:"smoothed density"},{name:"uTrend",pass:"trend",label:"neighbourhood density"},{name:"uGlow",pass:"glow",label:"light on the medium"},{name:"uClock",pass:"clock",label:"time"}]},ha=Object.freeze(Object.defineProperty({__proto__:null,default:xa},Symbol.toStringTag,{value:"Module"})),da={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
const int AU_ARCS = 5;
const int AU_LABELS = 768;
const float AU_KM = 900.0;
const float AU_DT = 0.0011;
const int AU_LIFE = 600;
ivec2 auTexel(sampler2D state, int k, int j) {
int i = k * AU_LABELS + ((j % AU_LABELS) + AU_LABELS) % AU_LABELS;
int w = textureSize(state, 0).x;
return ivec2(i % w, i / w);
}
ivec2 auAge(int k, int step) {
int t = step + (k * 2 % AU_ARCS) * AU_LIFE / AU_ARCS;
return ivec2(t / AU_LIFE, t % AU_LIFE);
}
float auLife(int age) {
float a = float(age) / float(AU_LIFE);
return smoothstep(0.0, 0.14, a) * (1.0 - smoothstep(0.80, 1.0, a));
}
float auHash(int k, int life, int lane, int seed) {
return hash21(vec2(float(k * 7 + lane * 131) + 0.5, float(life * 17 + seed * 1031) + 0.5));
}
float auSign(int k) { return (k & 1) == 0 ? 1.0 : -1.0; }
vec2 auBirth(float x, int k, int life, int seed) {
float y = (float(k) + 0.5) / float(AU_ARCS) * 0.62 - 0.31;
y += 0.05 * (auHash(k, life, 0, seed) - 0.5);
const float N[5] = float[5](1.0, 2.0, 5.0, 11.0, 23.0);
const float A[5] = float[5](0.030, 0.016, 0.0065, 0.0022, 0.0009);
for (int m = 0; m < 5; ++m) {
float amp = A[m] * (0.6 + 0.8 * auHash(k, life, 10 + m, seed));
y += amp * sin(TAU * (N[m] * x + auHash(k, life, 20 + m, seed)));
}
return vec2(x, y);
}
vec2 vtxPeriodic(vec2 d, float delta) {
float s = sin(PI * d.x), c = cos(PI * d.x);
float e = exp(min(PI * abs(d.y), 20.0)), i = 1.0 / e;
float sh = 0.5 * (e - i), ch = 0.5 * (e + i);
return vec2(d.y < 0.0 ? sh * ch : -sh * ch, s * c)
/ (2.0 * (sh * sh + s * s) + delta * delta);
}
uniform sampler2D uArcs;
uniform float uShear;
uniform float uBlob;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
int w = textureSize(uArcs, 0).x;
int i = int(fragCoord.y) * w + int(fragCoord.x);
if (i >= AU_ARCS * AU_LABELS) { fragColor = vec4(0.0); return; }
int k = i / AU_LABELS, j = i % AU_LABELS;
float x = (float(j) + 0.5) / float(AU_LABELS);
ivec2 now = auAge(k, uFrame);
if (uInit == 1 || now.y == 0) {
fragColor = vec4(auBirth(x, k, now.x, uSeed), 0.0, 0.0);
return;
}
vec4 self = texelFetch(uArcs, ivec2(fragCoord), 0);
vec2 v = vec2(0.0);
for (int a = 0; a < AU_ARCS; ++a) {
float g = uShear * auSign(a) * auLife(auAge(a, uFrame).y) / float(AU_LABELS);
vec2 s = vec2(0.0);
for (int b = 0; b < AU_LABELS; ++b) {
int n = a * AU_LABELS + b;
s += vtxPeriodic(self.xy - texelFetch(uArcs, ivec2(n % w, n / w), 0).xy, uBlob);
}
v += g * s;
}
vec2 old = now.y == 1 ? v : self.zw;
fragColor = vec4(self.xy + AU_DT * (1.5 * v - 0.5 * old), v);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/017-zenith/buffer-arcs.frag",kind:"buffer",params:[{kind:"float",name:"uShear",label:"shear",min:0,max:1.6,step:.008,def:.95},{kind:"float",name:"uBlob",label:"curl size",min:.02,max:.12,step:5e-4,def:.045}],buffers:[{name:"uArcs",pass:"arcs",label:"previous state"}]},ba=Object.freeze(Object.defineProperty({__proto__:null,default:da},Symbol.toStringTag,{value:"Module"})),ya={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uSlow;
uniform sampler2D uGlow;
uniform float uLag;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord), top = textureSize(uSlow, 0) - 1;
float now = texelFetch(uGlow, c, 0).r;
if (uInit == 1) { fragColor = vec4(now, 0.0, 0.0, 1.0); return; }
float s = 0.0;
for (int y = -1; y <= 1; ++y)
for (int x = -1; x <= 1; ++x)
s += texelFetch(uSlow, clamp(c + ivec2(x, y), ivec2(0), top), 0).r
* (x == 0 ? 0.5 : 0.25) * (y == 0 ? 0.5 : 0.25);
fragColor = vec4(mix(s, now, uLag), 0.0, 0.0, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/017-zenith/buffer-slow.frag",kind:"buffer",params:[{kind:"float",name:"uLag",label:"red lag",min:.01,max:.5,step:.00245,def:.03}],buffers:[{name:"uSlow",pass:"slow",label:"previous"},{name:"uGlow",pass:"glow",label:"arcs now"}]},ga=Object.freeze(Object.defineProperty({__proto__:null,default:ya},Symbol.toStringTag,{value:"Module"})),Sa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
const float AU_NEAR = 0.62;
const float AU_WIDE = 1.30;
const float AU_MASK = 0.23561945;
vec2 auWrap(vec2 d) { return vec2(d.x - floor(d.x + 0.5), d.y); }
const int AU_ARCS = 5;
const int AU_LABELS = 768;
const float AU_KM = 900.0;
const float AU_DT = 0.0011;
const int AU_LIFE = 600;
ivec2 auTexel(sampler2D state, int k, int j) {
int i = k * AU_LABELS + ((j % AU_LABELS) + AU_LABELS) % AU_LABELS;
int w = textureSize(state, 0).x;
return ivec2(i % w, i / w);
}
ivec2 auAge(int k, int step) {
int t = step + (k * 2 % AU_ARCS) * AU_LIFE / AU_ARCS;
return ivec2(t / AU_LIFE, t % AU_LIFE);
}
float auLife(int age) {
float a = float(age) / float(AU_LIFE);
return smoothstep(0.0, 0.14, a) * (1.0 - smoothstep(0.80, 1.0, a));
}
float auHash(int k, int life, int lane, int seed) {
return hash21(vec2(float(k * 7 + lane * 131) + 0.5, float(life * 17 + seed * 1031) + 0.5));
}
float auSign(int k) { return (k & 1) == 0 ? 1.0 : -1.0; }
vec2 auBirth(float x, int k, int life, int seed) {
float y = (float(k) + 0.5) / float(AU_ARCS) * 0.62 - 0.31;
y += 0.05 * (auHash(k, life, 0, seed) - 0.5);
const float N[5] = float[5](1.0, 2.0, 5.0, 11.0, 23.0);
const float A[5] = float[5](0.030, 0.016, 0.0065, 0.0022, 0.0009);
for (int m = 0; m < 5; ++m) {
float amp = A[m] * (0.6 + 0.8 * auHash(k, life, 10 + m, seed));
y += amp * sin(TAU * (N[m] * x + auHash(k, life, 20 + m, seed)));
}
return vec2(x, y);
}
uniform sampler2D uLight;
uniform sampler2D uSlow;
uniform float uFov;
uniform vec2 uAim;
uniform float uTurn;
uniform float uEnergy;
uniform float uGain;
uniform float uRedGain;
uniform float uHem;
uniform vec3 uGreen;
uniform vec3 uRed;
uniform vec3 uViolet;
uniform float uStars;
uniform int uSteps;
float window(sampler2D buf, vec2 q) {
vec2 res = vec2(textureSize(buf, 0));
vec2 uv = q * min(res.x, res.y) / res;
vec2 e = smoothstep(vec2(0.5), vec2(0.46), abs(uv));
float w = e.x * e.y;
return w <= 0.0 ? 0.0 : w * paBilinear(buf, uv + 0.5).r;
}
vec3 stars(vec2 q) {
vec2 g = q * 34.0, c = floor(g);
vec3 h = hash23(c + 0.5);
float mag = hash21(c + 91.5);
vec2 d = (g - c - 0.15 - 0.7 * h.xy) / 34.0;
float r = 0.00075;
float on = step(0.45, h.z) * 0.05 * pow(1.0 - mag + 0.02, -1.1);
vec3 tint = mix(vec3(1.0, 0.82, 0.66), vec3(0.72, 0.84, 1.0), hash21(c + 17.5));
return tint * min(on, 2.5) * exp(-dot(d, d) / (r * r));
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 a = artCoord(fragCoord);
vec2 g = (a - uAim) * uFov;
float slant = sqrt(1.0 + dot(g, g));
vec2 along = rot2(uTurn) * g / AU_KM;
float low = 104.0 - 9.0 * log2(uEnergy);
float top = 400.0;
int n = uQuality > 0 ? uSteps * 2 : uSteps;
float jit = paStrat(5);
float green = 0.0, red = 0.0, violet = 0.0;
for (int i = 0; i < n; ++i) {
float t = (float(i) + jit) / float(n);
float z = low - 8.0 + (top - low + 8.0) * t * t;
float dz = 2.0 * (top - low + 8.0) * t / float(n);
float h = z - low;
vec2 q = along * z;
float pg = h < 4.0 ? exp(-(h - 4.0) * (h - 4.0) / 9.0)
: 0.55 * exp(-(h - 4.0) / 16.0) + 0.45 * exp(-(h - 4.0) / 50.0);
float pv = exp(-(h + 2.5) * (h + 2.5) / 7.0);
float blue = h > 26.0 ? exp(-(h - 26.0) / 80.0) * (1.0 - exp(-(h - 26.0) / 25.0)) : 0.0;
if (pg + pv + blue > 1.0e-3) {
float s = window(uLight, q / AU_NEAR);
green += s * pg * dz;
violet += (s * sqrt(s) * 0.45 * pv + 0.06 * s * blue) * dz;
}
float pr = exp(-(z - 240.0) * (z - 240.0) / 6000.0);
if (pr > 1.0e-3) red += window(uSlow, q / AU_WIDE) * pr * dz;
}
vec3 col = slant * uGain * (uGreen * green * 0.00038
+ uRed * red * 0.000027 * uRedGain / uEnergy
+ uViolet * violet * 0.00031 * uHem * sqrt(uEnergy));
col += vec3(0.0012, 0.0022, 0.0062) + uStars * stars(a);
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
vec4 prev = uAccumEnable == 1
? texelFetch(uAccumTex, ivec2(gl_FragCoord.xy), 0)
: vec4(0.0);
pa_fragColor = prev + acc;
}`,map:[],entry:"artwork/017-zenith/main.frag",kind:"image",params:[{kind:"float",name:"uFov",label:"field of view",min:.6,max:3,step:.012,def:2.3},{kind:"vec",name:"uAim",label:"vanishing point",dims:2,min:-.6,max:.6,step:.006,def:[.06,.07]},{kind:"float",name:"uTurn",label:"turn",min:-3.15,max:3.15,step:.0315,def:.6},{kind:"float",name:"uEnergy",label:"electron energy",min:.3,max:3,step:.013500000000000002,def:1},{kind:"float",name:"uGain",label:"brightness",min:.1,max:4,step:.0195,def:1},{kind:"float",name:"uRedGain",label:"red",min:0,max:3,step:.015,def:1},{kind:"float",name:"uHem",label:"violet hem",min:0,max:3,step:.015,def:1},{kind:"color",name:"uGreen",label:"green line",def:[.0784313725490196,1,.5490196078431373]},{kind:"color",name:"uRed",label:"red line",def:[1,.16470588235294117,.3333333333333333]},{kind:"color",name:"uViolet",label:"nitrogen",def:[.6509803921568628,.29411764705882354,1]},{kind:"float",name:"uStars",label:"stars",min:0,max:2,step:.01,def:1},{kind:"int",name:"uSteps",label:"steps",min:32,max:256,step:1,def:112}],buffers:[{name:"uLight",pass:"light",label:"arcs, near"},{name:"uSlow",pass:"slow",label:"arcs, red"}]},za=Object.freeze(Object.defineProperty({__proto__:null,default:Sa},Symbol.toStringTag,{value:"Module"})),Ta={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
const int AU_ARCS = 5;
const int AU_LABELS = 768;
const float AU_KM = 900.0;
const float AU_DT = 0.0011;
const int AU_LIFE = 600;
ivec2 auTexel(sampler2D state, int k, int j) {
int i = k * AU_LABELS + ((j % AU_LABELS) + AU_LABELS) % AU_LABELS;
int w = textureSize(state, 0).x;
return ivec2(i % w, i / w);
}
ivec2 auAge(int k, int step) {
int t = step + (k * 2 % AU_ARCS) * AU_LIFE / AU_ARCS;
return ivec2(t / AU_LIFE, t % AU_LIFE);
}
float auLife(int age) {
float a = float(age) / float(AU_LIFE);
return smoothstep(0.0, 0.14, a) * (1.0 - smoothstep(0.80, 1.0, a));
}
float auHash(int k, int life, int lane, int seed) {
return hash21(vec2(float(k * 7 + lane * 131) + 0.5, float(life * 17 + seed * 1031) + 0.5));
}
float auSign(int k) { return (k & 1) == 0 ? 1.0 : -1.0; }
vec2 auBirth(float x, int k, int life, int seed) {
float y = (float(k) + 0.5) / float(AU_ARCS) * 0.62 - 0.31;
y += 0.05 * (auHash(k, life, 0, seed) - 0.5);
const float N[5] = float[5](1.0, 2.0, 5.0, 11.0, 23.0);
const float A[5] = float[5](0.030, 0.016, 0.0065, 0.0022, 0.0009);
for (int m = 0; m < 5; ++m) {
float amp = A[m] * (0.6 + 0.8 * auHash(k, life, 10 + m, seed));
y += amp * sin(TAU * (N[m] * x + auHash(k, life, 20 + m, seed)));
}
return vec2(x, y);
}
float auRays(float x, int k, float time, int seed) {
float s = 0.0, amp = 1.0, f = 18.0, sum = 0.0;
for (int o = 0; o < 6; ++o) {
float p = x * f + time * (o % 2 == 0 ? 1.0 : -1.3) * (1.0 + 0.7 * float(o));
float i = floor(p), q = quintic(p - i);
float h0 = hash21(vec2(mod(i, f) + 0.5, float(k * 97 + o * 13 + seed * 389) + 0.5));
float h1 = hash21(vec2(mod(i + 1.0, f) + 0.5, float(k * 97 + o * 13 + seed * 389) + 0.5));
s += amp * (mix(h0, h1, q) * 2.0 - 1.0);
sum += amp * amp;
amp *= 0.80; f *= 2.0;
}
return s / sqrt(sum / 3.0);
}
vec2 auCurve(sampler2D state, int k, float x, out vec2 side, out float stretch) {
float p = x * float(AU_LABELS) - 0.5;
int j = int(floor(p));
float t = p - float(j);
vec2 P[4];
for (int e = 0; e < 4; ++e) {
int n = j - 1 + e;
float turn = n < 0 ? -1.0 : (n >= AU_LABELS ? 1.0 : 0.0);
P[e] = texelFetch(state, auTexel(state, k, n), 0).xy + vec2(turn, 0.0);
}
vec2 a = 2.0 * P[1], b = P[2] - P[0];
vec2 c = 2.0 * P[0] - 5.0 * P[1] + 4.0 * P[2] - P[3];
vec2 d = 3.0 * (P[1] - P[2]) + P[3] - P[0];
vec2 tan_ = b + t * (2.0 * c + 3.0 * t * d);
stretch = 0.5 * length(tan_) * float(AU_LABELS);
side = normalize(vec2(-tan_.y, tan_.x) + vec2(0.0, 1.0e-9));
return 0.5 * (a + t * (b + t * (c + t * d)));
}
void auPoint(sampler2D state, int index, int count, int step, float rays,
float shimmer, float skirt, float feed, int seed, out vec2 p, out float flux, out float spread) {
int k = index % AU_ARCS, n = index / AU_ARCS, per = count / AU_ARCS;
float x = (float(n) + 0.5) / float(per);
ivec2 now = auAge(k, step);
vec2 side; float stretch;
p = auCurve(state, k, x, side, stretch);
float r = fract(float(n) * 0.618033988749895);
float o = max(r - 0.45, 0.0) / 0.55 * 4.0;
float w = r < 0.45 ? 1.0 : 4.0 * exp(-o);
spread = 1.0 + 1.25 * smoothstep(0.0, 1.5, o);
p += side * auSign(k) * o * skirt / max(stretch, 1.0);
float e = auRays(x, k, float(step) * AU_DT * shimmer, seed + now.x * 7);
flux = w * auLife(now.y) * pow(clamp(stretch, 0.2, 40.0), feed) * exp(rays * clamp(e, -2.6, 2.2) - 0.35 * rays)
* (0.7 + 0.6 * auHash(k, now.x, 3, seed)) / float(per);
}
const float AU_NEAR = 0.62;
const float AU_WIDE = 1.30;
const float AU_MASK = 0.23561945;
vec2 auWrap(vec2 d) { return vec2(d.x - floor(d.x + 0.5), d.y); }
uniform sampler2D uArcs;
uniform float uFeed;
uniform vec2 uStand;
void mainPoint(int index, out vec2 pos, out float size, out vec4 deposit) {
vec2 p; float flux, spread;
auPoint(uArcs, index, uPointCount, uFrame, 0.35, 0.0, 0.004, uFeed, uSeed, p, flux, spread);
pos = auWrap(p - uStand) / AU_WIDE;
size = 5.0;
float texel = AU_WIDE / min(uFullRes.x, uFullRes.y);
deposit = vec4(flux / (AU_MASK * size * size * texel * texel), 0.0, 0.0, 0.0);
}
out vec4 paPointTint;
flat out float paPointSize;
void main() {
int id = gl_VertexID;
paPixel = vec2(float(id & 0xFFFF), float(id >> 16));
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(paPixel, paSample, uSeed);
vec2 pos = vec2(0.0);
float size = 1.0;
vec4 deposit = vec4(0.0);
mainPoint(id, pos, size, deposit);
paPointTint = deposit;
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
gl_Position = vec4(px / uFullRes * 2.0 - 1.0, 0.0, 1.0);
gl_PointSize = max(size, 1.0);
paPointSize = gl_PointSize;
}`,map:[],entry:"artwork/017-zenith/points-glow.vert",kind:"points",params:[{kind:"float",name:"uFeed",label:"feed",min:0,max:1,step:.005,def:.55},{kind:"vec",name:"uStand",label:"observer",dims:2,min:-.5,max:.5,step:.005,def:[.1,.16]}],buffers:[{name:"uArcs",pass:"arcs",label:"vortices"}]},_a=Object.freeze(Object.defineProperty({__proto__:null,default:Ta},Symbol.toStringTag,{value:"Module"})),ka={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
const int AU_ARCS = 5;
const int AU_LABELS = 768;
const float AU_KM = 900.0;
const float AU_DT = 0.0011;
const int AU_LIFE = 600;
ivec2 auTexel(sampler2D state, int k, int j) {
int i = k * AU_LABELS + ((j % AU_LABELS) + AU_LABELS) % AU_LABELS;
int w = textureSize(state, 0).x;
return ivec2(i % w, i / w);
}
ivec2 auAge(int k, int step) {
int t = step + (k * 2 % AU_ARCS) * AU_LIFE / AU_ARCS;
return ivec2(t / AU_LIFE, t % AU_LIFE);
}
float auLife(int age) {
float a = float(age) / float(AU_LIFE);
return smoothstep(0.0, 0.14, a) * (1.0 - smoothstep(0.80, 1.0, a));
}
float auHash(int k, int life, int lane, int seed) {
return hash21(vec2(float(k * 7 + lane * 131) + 0.5, float(life * 17 + seed * 1031) + 0.5));
}
float auSign(int k) { return (k & 1) == 0 ? 1.0 : -1.0; }
vec2 auBirth(float x, int k, int life, int seed) {
float y = (float(k) + 0.5) / float(AU_ARCS) * 0.62 - 0.31;
y += 0.05 * (auHash(k, life, 0, seed) - 0.5);
const float N[5] = float[5](1.0, 2.0, 5.0, 11.0, 23.0);
const float A[5] = float[5](0.030, 0.016, 0.0065, 0.0022, 0.0009);
for (int m = 0; m < 5; ++m) {
float amp = A[m] * (0.6 + 0.8 * auHash(k, life, 10 + m, seed));
y += amp * sin(TAU * (N[m] * x + auHash(k, life, 20 + m, seed)));
}
return vec2(x, y);
}
float auRays(float x, int k, float time, int seed) {
float s = 0.0, amp = 1.0, f = 18.0, sum = 0.0;
for (int o = 0; o < 6; ++o) {
float p = x * f + time * (o % 2 == 0 ? 1.0 : -1.3) * (1.0 + 0.7 * float(o));
float i = floor(p), q = quintic(p - i);
float h0 = hash21(vec2(mod(i, f) + 0.5, float(k * 97 + o * 13 + seed * 389) + 0.5));
float h1 = hash21(vec2(mod(i + 1.0, f) + 0.5, float(k * 97 + o * 13 + seed * 389) + 0.5));
s += amp * (mix(h0, h1, q) * 2.0 - 1.0);
sum += amp * amp;
amp *= 0.80; f *= 2.0;
}
return s / sqrt(sum / 3.0);
}
vec2 auCurve(sampler2D state, int k, float x, out vec2 side, out float stretch) {
float p = x * float(AU_LABELS) - 0.5;
int j = int(floor(p));
float t = p - float(j);
vec2 P[4];
for (int e = 0; e < 4; ++e) {
int n = j - 1 + e;
float turn = n < 0 ? -1.0 : (n >= AU_LABELS ? 1.0 : 0.0);
P[e] = texelFetch(state, auTexel(state, k, n), 0).xy + vec2(turn, 0.0);
}
vec2 a = 2.0 * P[1], b = P[2] - P[0];
vec2 c = 2.0 * P[0] - 5.0 * P[1] + 4.0 * P[2] - P[3];
vec2 d = 3.0 * (P[1] - P[2]) + P[3] - P[0];
vec2 tan_ = b + t * (2.0 * c + 3.0 * t * d);
stretch = 0.5 * length(tan_) * float(AU_LABELS);
side = normalize(vec2(-tan_.y, tan_.x) + vec2(0.0, 1.0e-9));
return 0.5 * (a + t * (b + t * (c + t * d)));
}
void auPoint(sampler2D state, int index, int count, int step, float rays,
float shimmer, float skirt, float feed, int seed, out vec2 p, out float flux, out float spread) {
int k = index % AU_ARCS, n = index / AU_ARCS, per = count / AU_ARCS;
float x = (float(n) + 0.5) / float(per);
ivec2 now = auAge(k, step);
vec2 side; float stretch;
p = auCurve(state, k, x, side, stretch);
float r = fract(float(n) * 0.618033988749895);
float o = max(r - 0.45, 0.0) / 0.55 * 4.0;
float w = r < 0.45 ? 1.0 : 4.0 * exp(-o);
spread = 1.0 + 1.25 * smoothstep(0.0, 1.5, o);
p += side * auSign(k) * o * skirt / max(stretch, 1.0);
float e = auRays(x, k, float(step) * AU_DT * shimmer, seed + now.x * 7);
flux = w * auLife(now.y) * pow(clamp(stretch, 0.2, 40.0), feed) * exp(rays * clamp(e, -2.6, 2.2) - 0.35 * rays)
* (0.7 + 0.6 * auHash(k, now.x, 3, seed)) / float(per);
}
const float AU_NEAR = 0.62;
const float AU_WIDE = 1.30;
const float AU_MASK = 0.23561945;
vec2 auWrap(vec2 d) { return vec2(d.x - floor(d.x + 0.5), d.y); }
uniform sampler2D uArcs;
uniform float uRays;
uniform float uShimmer;
uniform float uSkirt;
uniform float uFeed;
uniform vec2 uStand;
void mainPoint(int index, out vec2 pos, out float size, out vec4 deposit) {
vec2 p; float flux, spread;
auPoint(uArcs, index, uPointCount, uFrame, uRays, uShimmer, uSkirt, uFeed, uSeed, p, flux, spread);
pos = auWrap(p - uStand) / AU_NEAR;
size = 4.0 * spread;
float texel = AU_NEAR / min(uFullRes.x, uFullRes.y);
deposit = vec4(flux / (AU_MASK * size * size * texel * texel), 0.0, 0.0, 0.0);
}
out vec4 paPointTint;
flat out float paPointSize;
void main() {
int id = gl_VertexID;
paPixel = vec2(float(id & 0xFFFF), float(id >> 16));
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(paPixel, paSample, uSeed);
vec2 pos = vec2(0.0);
float size = 1.0;
vec4 deposit = vec4(0.0);
mainPoint(id, pos, size, deposit);
paPointTint = deposit;
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
gl_Position = vec4(px / uFullRes * 2.0 - 1.0, 0.0, 1.0);
gl_PointSize = max(size, 1.0);
paPointSize = gl_PointSize;
}`,map:[],entry:"artwork/017-zenith/points-light.vert",kind:"points",params:[{kind:"float",name:"uRays",label:"rays",min:0,max:1.4,step:.006999999999999999,def:.75},{kind:"float",name:"uShimmer",label:"shimmer",min:0,max:12,step:.06,def:3},{kind:"float",name:"uSkirt",label:"skirt",min:0,max:.012,step:6e-5,def:.003},{kind:"float",name:"uFeed",label:"feed",min:0,max:1,step:.005,def:.55},{kind:"vec",name:"uStand",label:"observer",dims:2,min:-.5,max:.5,step:.005,def:[.1,.16]}],buffers:[{name:"uArcs",pass:"arcs",label:"vortices"}]},Ra=Object.freeze(Object.defineProperty({__proto__:null,default:ka},Symbol.toStringTag,{value:"Module"})),Ua={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uCrystals;
uniform sampler2D uDeposit;
uniform sampler2D uHist;
uniform float uMemory;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
float steady = texelFetch(uCrystals, ivec2(2, 6), 0).x;
float keep = steady < 14.0 ? uMemory : 1.0;
vec4 prev = uInit == 1 ? vec4(0.0) : texelFetch(uHist, c, 0) * keep;
fragColor = prev + vec4(texelFetch(uDeposit, c, 0).rgb, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/018-druse/buffer-air.frag",kind:"buffer",params:[{kind:"float",name:"uMemory",label:"memory while moving",min:.3,max:.98,step:.0034,def:.8}],buffers:[{name:"uCrystals",pass:"crystals",label:"crystals"},{name:"uDeposit",pass:"mist",label:"this step's photons"},{name:"uHist",pass:"air",label:"everything so far"}]},wa=Object.freeze(Object.defineProperty({__proto__:null,default:Ua},Symbol.toStringTag,{value:"Module"})),Pa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float OPT_RHOMB_SIN = 0.7857489;
const float OPT_RHOMB_COS = 0.6185455;
vec3 optHabitAxes(vec3 v) {
return vec3(v.x, 0.5 * v.x + 0.8660254037844386 * v.y, -0.5 * v.x + 0.8660254037844386 * v.y);
}
vec3 optHabitSafe(vec3 v) {
return mix(vec3(-1.0), vec3(1.0), greaterThanEqual(v, vec3(0.0))) * max(abs(v), vec3(1.0e-7));
}
vec2 optHabitSpan(vec3 ro, vec3 rd, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(ro), D = optHabitSafe(optHabitAxes(rd));
vec3 a = (mA - P) / D, b = (-mB - P) / D;
vec3 lo = min(a, b), hi = max(a, b);
vec3 dA = optHabitSafe( OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 dB = optHabitSafe(-OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 c = (rA - OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dA;
vec3 d = (rB + OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dB;
const vec3 F = vec3(1.0e9);
vec3 cLo = mix(-F, c, lessThan(dA, vec3(0.0))), cHi = mix(c, F, lessThan(dA, vec3(0.0)));
vec3 dLo = mix(-F, d, lessThan(dB, vec3(0.0))), dHi = mix(d, F, lessThan(dB, vec3(0.0)));
lo = max(lo, max(cLo, dLo));
hi = min(hi, min(cHi, dHi));
return vec2(max(lo.x, max(lo.y, lo.z)), min(hi.x, min(hi.y, hi.z)));
}
vec3 optHabitNormal(vec3 p, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(p);
vec3 s0 = P - mA, s1 = -P - mB;
vec3 s2 = OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rA;
vec3 s3 = -OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rB;
float best = -1.0e9; int f = 0;
for (int i = 0; i < 3; ++i) {
if (s0[i] > best) { best = s0[i]; f = i; }
if (s1[i] > best) { best = s1[i]; f = i + 3; }
if (s2[i] > best) { best = s2[i]; f = i + 6; }
if (s3[i] > best) { best = s3[i]; f = i + 9; }
}
int k = f % 3;
vec3 n = k == 0 ? vec3(1.0, 0.0, 0.0) : vec3(k == 1 ? 0.5 : -0.5, 0.8660254037844386, 0.0);
if ((f / 3) % 2 == 1) n = -n;
return f < 6 ? n : vec3(OPT_RHOMB_SIN * n.xy, OPT_RHOMB_COS);
}
const int DR_MAX = 34;
const float DR_FLOOR = 3.4;
const float DR_NONE = 1.0e8;
const vec3 DR_HEART = vec3(0.0, 0.0, 0.7);
const vec3 DR_EYE = vec3(0.5, -4.7, 2.7);
const vec3 DR_AIM = vec3(0.0, 0.0, 0.52);
const float DR_FOV = 0.70;
struct DrFrame { vec3 c, a, u, w, mA, mB, rA, rB; };
DrFrame drFrame(sampler2D K, int i, vec3 centre) {
vec4 r1 = texelFetch(K, ivec2(i, 1), 0), r2 = texelFetch(K, ivec2(i, 2), 0),
r3 = texelFetch(K, ivec2(i, 3), 0), r4 = texelFetch(K, ivec2(i, 4), 0),
r5 = texelFetch(K, ivec2(i, 5), 0);
return DrFrame(centre, r1.xyz, r2.xyz, cross(r1.xyz, r2.xyz),
vec3(r1.w, r2.w, r3.x), r3.yzw, r4.xyz, vec3(r4.w, r5.xy));
}
vec3 drInto(DrFrame f, vec3 v) { return vec3(dot(v, f.u), dot(v, f.w), dot(v, f.a)); }
vec3 drRipple(vec3 n, vec3 p, float amount) {
vec3 s = vec3(sin(9.0 * p.z + 5.0 * p.x) + 0.5 * sin(31.0 * p.z + 3.0 * p.y),
sin(8.0 * p.x - 7.0 * p.z + 2.0) + 0.5 * sin(27.0 * p.z + 11.0 * p.x),
0.6 * sin(12.0 * p.y + 6.0 * p.z + 1.0));
return normalize(n + amount * s);
}
bool drNear(sampler2D K, vec3 o, vec3 d) {
vec3 q = o - DR_HEART;
float r = texelFetch(K, ivec2(3, 6), 0).x, b = dot(q, d), h = b * b - dot(q, q) + r * r;
return h > 0.0 && sqrt(h) > b;
}
bool drHit(sampler2D K, vec3 o, vec3 d, bool inside, float ripple, out float t, out vec3 n) {
const int KEEP = 10;
vec2 span[KEEP]; int who[KEEP]; int m = 0;
int best = -1;
t = DR_NONE; n = vec3(0.0, 0.0, 1.0);
for (int i = 0; i < DR_MAX; ++i) {
vec4 s = texelFetch(K, ivec2(i, 0), 0);
if (s.w <= 0.0) continue;
vec3 q = o - s.xyz;
float b = dot(q, d), disc = b * b - dot(q, q) + s.w * s.w;
if (disc < 0.0) continue;
disc = sqrt(disc);
if (disc - b < 0.0 || (!inside && -b - disc > t)) continue;
DrFrame f = drFrame(K, i, s.xyz);
vec2 h = optHabitSpan(drInto(f, q), drInto(f, d), f.mA, f.mB, f.rA, f.rB);
if (h.x > h.y || h.y < 1.0e-4) continue;
if (!inside) { if (h.x > 1.0e-4 && h.x < t) { t = h.x; best = i; } }
else if (m < KEEP) { span[m] = h; who[m] = i; ++m; }
}
if (inside) {
float e = 1.0e-4;
for (int pass = 0; pass < 6; ++pass) {
bool grew = false;
for (int i = 0; i < m; ++i)
if (span[i].x <= e + 3.0e-5 && span[i].y > e + 3.0e-5) { e = span[i].y; best = who[i]; grew = true; }
if (!grew) break;
}
t = e;
}
if (best < 0) return false;
vec3 p = o + t * d;
DrFrame f = drFrame(K, best, texelFetch(K, ivec2(best, 0), 0).xyz);
vec3 l = optHabitNormal(drInto(f, p - f.c), f.mA, f.mB, f.rA, f.rB);
n = drRipple(l.x * f.u + l.y * f.w + l.z * f.a, p, ripple);
return true;
}
float drFloor(vec3 o, vec3 d) { return d.z < -1.0e-5 ? max(-o.z / d.z, 0.0) : DR_NONE; }
float drIor(float mid, float spread, float nm) {
float b = spread / 4.209184;
return optIorCauchy(mid - b * 3.305785, b, nm);
}
vec3 drLight(float az, float el) {
float a = radians(az), e = radians(el);
return -vec3(cos(e) * sin(a), cos(e) * cos(a), sin(e));
}
struct DrPhoton {
bool landed;
vec3 floorAt;
vec3 airAt;
float airLength;
};
DrPhoton drPhoton(sampler2D K, vec3 L, vec3 aim, float beam, vec2 u, float ior, float ripple) {
vec3 x = normalize(cross(L, vec3(0.0, 0.0, 1.0))), y = cross(x, L);
float r = beam * sqrt(u.x), a = 6.283185307179586 * u.y;
vec3 o = aim - 4.0 * L + r * (cos(a) * x + sin(a) * y), d = L;
DrPhoton ph = DrPhoton(false, vec3(0.0), o, 0.0);
bool inside = false;
for (int b = 0; b < 14; ++b) {
float t; vec3 n;
bool hit = drHit(K, o, d, inside, ripple, t, n);
float f = drFloor(o, d);
bool down = f < t;
float len = min(down ? f : t, 5.0);
if (!inside) {
ph.airLength += len;
if (paRand() * ph.airLength < len) ph.airAt = o + d * len * paRand();
}
if (down) { ph.landed = true; ph.floorAt = o + f * d; return ph; }
if (!hit) return ph;
vec3 face = inside ? -n : n;
float eta = inside ? ior : 1.0 / ior;
float R = optFresnelDielectric(max(dot(-d, face), 1.0e-5), eta);
o += t * d;
vec3 through;
if (paRand() >= R && optRefract(d, face, eta, through)) { d = normalize(through); inside = !inside; }
else d = normalize(reflect(d, face));
o += 2.0e-4 * d;
}
return ph;
}
vec3 drEven(int index, int batch) {
uint i = uint(batch) * uint(max(uPointCount, 1)) + uint(index) + 1u;
return vec3(hashUnit(i * 3518319155u), hashUnit(i * 2882110345u), hashUnit(i * 2360945575u));
}
vec4 drAim(sampler2D K, float beam) {
float now = texelFetch(K, ivec2(0, 6), 0).x;
return vec4(0.0, 0.0, 0.66 * now + 0.05, beam * (0.3 + 0.7 * now));
}
uniform sampler2D uSelf;
uniform float uLife;
uniform float uPace;
uniform int uCount;
uniform float uStout;
uniform float uLightAz;
uniform float uLightEl;
uniform float uBeam;
uniform float uIor;
uniform float uSpread;
uniform float uRipple;
float h(int i, int k) { return hash21s(vec2(float(i) + 0.5, float(k) + 0.5), uSeed); }
struct Habit { int count; float leaders, along, side, spread, lean, even; };
Habit habit() {
int k = ((uSeed % 4) + 4) % 4;
float a = h(97, 1), b = h(97, 2), c = h(97, 3);
if (k == 0) return Habit(24 + int(10.0 * a), 1.0, 1.0, 0.85 + 0.35 * b, 0.90 + 0.2 * c, 0.85 + 0.35 * a, 0.0);
if (k == 1) return Habit(20 + int(12.0 * a), 2.0, 0.95, 0.90 + 0.35 * b, 1.00 + 0.2 * c, 1.00, 0.1);
if (k == 2) return Habit(16 + int(8.0 * a), 0.0, 1.25, 1.30 + 0.40 * b, 0.62 + 0.2 * c, 0.80 + 0.3 * a, 0.75);
return Habit(34, 0.0, 1.20, 0.48 + 0.15 * b, 0.70 + 0.3 * c, 0.75 + 0.35 * a, 0.45);
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
fragColor = vec4(0.0);
float old = uInit == 1 ? 0.0 : texelFetch(uSelf, ivec2(2, 6), 0).y + uPace;
float s = uLife < 1.0 ? 1.0 : clamp(old / uLife, 0.0, 1.0);
float now = 0.06 + 0.94 * (1.0 - pow(1.0 - s, 1.7));
vec4 a = vec4(now, uLightAz, uLightEl, uBeam);
vec4 b = vec4(uIor, uSpread, uRipple, float(uCount) + 0.1 * uStout);
if (c.y == 6 && c.x < 3) {
if (c.x == 0) fragColor = a;
else if (c.x == 1) fragColor = b;
else {
bool same = uInit == 0 && all(equal(a, texelFetch(uSelf, ivec2(0, 6), 0)))
&& all(equal(b, texelFetch(uSelf, ivec2(1, 6), 0)));
fragColor = vec4(same ? texelFetch(uSelf, c, 0).x + 1.0 : 0.0, old, 0.0, 0.0);
}
return;
}
if (c.y == 6 && c.x == 3) {
float r = 0.0;
for (int i = 0; i < DR_MAX; ++i) {
vec4 s = texelFetch(uSelf, ivec2(i, 0), 0);
if (s.w > 0.0) r = max(r, length(s.xyz - DR_HEART) + s.w);
}
bool sure = uInit == 0 && all(equal(b, texelFetch(uSelf, ivec2(1, 6), 0)))
&& abs(now - texelFetch(uSelf, ivec2(0, 6), 0).x) < 0.012;
fragColor = vec4(sure ? r + 0.05 : 4.0, 0.0, 0.0, 0.0);
return;
}
int i = c.x;
Habit H = habit();
if (c.y > 5 || i >= min(uCount, H.count)) return;
bool first = float(i) < H.leaders, twins = H.leaders > 1.5;
float r = (0.16 + 0.62 * pow(h(i, 0), 0.8)) * H.spread;
float ph = 2.39996 * float(i) + 0.9 * h(i, 1);
if (first) { r = twins ? 0.17 : 0.0; ph = 6.283185 * h(0, 1) + 3.141593 * float(i); }
else if (H.leaders < 0.5 && i == 0) r = 0.0;
float age = now - (first ? 0.06 * float(i) : 0.05 + 0.42 * h(i, 2) * (1.0 - 0.6 * H.even));
if (age <= 0.01) return;
float size = mix(pow(h(i, 3), 1.3), 0.55 + 0.45 * h(i, 3), H.even);
float along = first ? mix(1.60, 2.00, h(i, 3)) : min((1.45 * size + 0.55) * (1.0 - 0.42 * r) * H.along, 1.95);
float side = (first ? mix(0.19, 0.27, h(i, 4)) : 0.075 + 0.10 * h(i, 4)) * H.side * uStout;
float lean = (0.18 + 0.95 * r + 0.25 * (h(i, 5) - 0.5)) * H.lean;
if (first) lean = twins ? 0.24 + 0.16 * h(i, 5) : 0.04 + 0.16 * h(i, 5);
float az = ph + 0.5 * (h(i, 6) - 0.5);
vec3 axis = vec3(sin(lean) * cos(az), sin(lean) * sin(az), cos(lean));
float spin = 6.283185 * h(i, 7);
vec3 u0 = normalize(cross(axis, vec3(0.3, 0.9, 0.1))), w0 = cross(axis, u0);
vec3 u = cos(spin) * u0 + sin(spin) * w0;
float L = along * age, R = side * pow(age, 0.75);
float rise = 0.5 * L;
vec3 centre = vec3(r * cos(ph), r * sin(ph), -0.04) + axis * rise;
float m[6], q[6];
for (int f = 0; f < 6; ++f) {
m[f] = R * (0.82 + 0.36 * h(i * 7 + f, 8));
q[f] = L * OPT_RHOMB_COS * ((f & 1) == 1 ? 1.0 : 1.09) * (0.97 + 0.07 * h(i * 7 + f, 9))
+ 0.25 * R - OPT_RHOMB_COS * rise;
}
if (c.y == 0) fragColor = vec4(centre, 0.62 * L + 1.5 * R);
else if (c.y == 1) fragColor = vec4(axis, m[0]);
else if (c.y == 2) fragColor = vec4(u, m[1]);
else if (c.y == 3) fragColor = vec4(m[2], m[3], m[4], m[5]);
else if (c.y == 4) fragColor = vec4(q[0], q[1], q[2], q[3]);
else fragColor = vec4(q[4], q[5], 0.0, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/018-druse/buffer-crystals.frag",kind:"buffer",params:[{kind:"float",name:"uLife",label:"growth (steps)",min:0,max:1200,step:6,def:480},{kind:"float",name:"uPace",label:"growth, steps a step",min:0,max:3,step:.015,def:1},{kind:"int",name:"uCount",label:"crystals, at most",min:0,max:34,step:1,def:34},{kind:"float",name:"uStout",label:"thickness",min:.4,max:1.8,step:.006999999999999999,def:1},{kind:"float",name:"uLightAz",label:"lamp, around (degrees)",min:-180,max:180,step:1.8,def:19},{kind:"float",name:"uLightEl",label:"lamp, height (degrees)",min:12,max:80,step:.34,def:31},{kind:"float",name:"uBeam",label:"beam radius",min:.1,max:1.4,step:.006499999999999999,def:.42},{kind:"float",name:"uIor",label:"refractive index",min:1.3,max:2.4,step:.0055,def:1.62},{kind:"float",name:"uSpread",label:"dispersion (index, 400 to 700 nm)",min:0,max:.4,step:.002,def:.28},{kind:"float",name:"uRipple",label:"face ripple",min:0,max:.04,step:2e-4,def:.01}],buffers:[{name:"uSelf",pass:"crystals",label:"previous step"}]},Fa=Object.freeze(Object.defineProperty({__proto__:null,default:Pa},Symbol.toStringTag,{value:"Module"})),La={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uCrystals;
uniform sampler2D uDeposit;
uniform sampler2D uHist;
uniform float uMemory;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
float steady = texelFetch(uCrystals, ivec2(2, 6), 0).x;
float keep = steady < 14.0 ? uMemory : 1.0;
vec4 prev = uInit == 1 ? vec4(0.0) : texelFetch(uHist, c, 0) * keep;
fragColor = prev + vec4(texelFetch(uDeposit, c, 0).rgb, 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/018-druse/buffer-floor.frag",kind:"buffer",params:[{kind:"float",name:"uMemory",label:"memory while moving",min:.3,max:.98,step:.0034,def:.8}],buffers:[{name:"uCrystals",pass:"crystals",label:"crystals"},{name:"uDeposit",pass:"photons",label:"this step's photons"},{name:"uHist",pass:"floor",label:"everything so far"}]},Ea=Object.freeze(Object.defineProperty({__proto__:null,default:La},Symbol.toStringTag,{value:"Module"})),qa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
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
vec3 rmDirPinhole(vec2 artUv, float fov) {
return normalize(vec3(artUv * 2.0, 1.0 / tan(fov * 0.5)));
}
vec3 rmDirFisheye(vec2 artUv, float fov) {
float r = length(artUv) * 2.0;
vec2 dir = r > 1.0e-6 ? artUv / (r * 0.5) : vec2(1.0, 0.0);
float a = r * fov * 0.5;
return vec3(dir * sin(a), cos(a));
}
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float OPT_RHOMB_SIN = 0.7857489;
const float OPT_RHOMB_COS = 0.6185455;
vec3 optHabitAxes(vec3 v) {
return vec3(v.x, 0.5 * v.x + 0.8660254037844386 * v.y, -0.5 * v.x + 0.8660254037844386 * v.y);
}
vec3 optHabitSafe(vec3 v) {
return mix(vec3(-1.0), vec3(1.0), greaterThanEqual(v, vec3(0.0))) * max(abs(v), vec3(1.0e-7));
}
vec2 optHabitSpan(vec3 ro, vec3 rd, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(ro), D = optHabitSafe(optHabitAxes(rd));
vec3 a = (mA - P) / D, b = (-mB - P) / D;
vec3 lo = min(a, b), hi = max(a, b);
vec3 dA = optHabitSafe( OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 dB = optHabitSafe(-OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 c = (rA - OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dA;
vec3 d = (rB + OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dB;
const vec3 F = vec3(1.0e9);
vec3 cLo = mix(-F, c, lessThan(dA, vec3(0.0))), cHi = mix(c, F, lessThan(dA, vec3(0.0)));
vec3 dLo = mix(-F, d, lessThan(dB, vec3(0.0))), dHi = mix(d, F, lessThan(dB, vec3(0.0)));
lo = max(lo, max(cLo, dLo));
hi = min(hi, min(cHi, dHi));
return vec2(max(lo.x, max(lo.y, lo.z)), min(hi.x, min(hi.y, hi.z)));
}
vec3 optHabitNormal(vec3 p, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(p);
vec3 s0 = P - mA, s1 = -P - mB;
vec3 s2 = OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rA;
vec3 s3 = -OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rB;
float best = -1.0e9; int f = 0;
for (int i = 0; i < 3; ++i) {
if (s0[i] > best) { best = s0[i]; f = i; }
if (s1[i] > best) { best = s1[i]; f = i + 3; }
if (s2[i] > best) { best = s2[i]; f = i + 6; }
if (s3[i] > best) { best = s3[i]; f = i + 9; }
}
int k = f % 3;
vec3 n = k == 0 ? vec3(1.0, 0.0, 0.0) : vec3(k == 1 ? 0.5 : -0.5, 0.8660254037844386, 0.0);
if ((f / 3) % 2 == 1) n = -n;
return f < 6 ? n : vec3(OPT_RHOMB_SIN * n.xy, OPT_RHOMB_COS);
}
const int DR_MAX = 34;
const float DR_FLOOR = 3.4;
const float DR_NONE = 1.0e8;
const vec3 DR_HEART = vec3(0.0, 0.0, 0.7);
const vec3 DR_EYE = vec3(0.5, -4.7, 2.7);
const vec3 DR_AIM = vec3(0.0, 0.0, 0.52);
const float DR_FOV = 0.70;
struct DrFrame { vec3 c, a, u, w, mA, mB, rA, rB; };
DrFrame drFrame(sampler2D K, int i, vec3 centre) {
vec4 r1 = texelFetch(K, ivec2(i, 1), 0), r2 = texelFetch(K, ivec2(i, 2), 0),
r3 = texelFetch(K, ivec2(i, 3), 0), r4 = texelFetch(K, ivec2(i, 4), 0),
r5 = texelFetch(K, ivec2(i, 5), 0);
return DrFrame(centre, r1.xyz, r2.xyz, cross(r1.xyz, r2.xyz),
vec3(r1.w, r2.w, r3.x), r3.yzw, r4.xyz, vec3(r4.w, r5.xy));
}
vec3 drInto(DrFrame f, vec3 v) { return vec3(dot(v, f.u), dot(v, f.w), dot(v, f.a)); }
vec3 drRipple(vec3 n, vec3 p, float amount) {
vec3 s = vec3(sin(9.0 * p.z + 5.0 * p.x) + 0.5 * sin(31.0 * p.z + 3.0 * p.y),
sin(8.0 * p.x - 7.0 * p.z + 2.0) + 0.5 * sin(27.0 * p.z + 11.0 * p.x),
0.6 * sin(12.0 * p.y + 6.0 * p.z + 1.0));
return normalize(n + amount * s);
}
bool drNear(sampler2D K, vec3 o, vec3 d) {
vec3 q = o - DR_HEART;
float r = texelFetch(K, ivec2(3, 6), 0).x, b = dot(q, d), h = b * b - dot(q, q) + r * r;
return h > 0.0 && sqrt(h) > b;
}
bool drHit(sampler2D K, vec3 o, vec3 d, bool inside, float ripple, out float t, out vec3 n) {
const int KEEP = 10;
vec2 span[KEEP]; int who[KEEP]; int m = 0;
int best = -1;
t = DR_NONE; n = vec3(0.0, 0.0, 1.0);
for (int i = 0; i < DR_MAX; ++i) {
vec4 s = texelFetch(K, ivec2(i, 0), 0);
if (s.w <= 0.0) continue;
vec3 q = o - s.xyz;
float b = dot(q, d), disc = b * b - dot(q, q) + s.w * s.w;
if (disc < 0.0) continue;
disc = sqrt(disc);
if (disc - b < 0.0 || (!inside && -b - disc > t)) continue;
DrFrame f = drFrame(K, i, s.xyz);
vec2 h = optHabitSpan(drInto(f, q), drInto(f, d), f.mA, f.mB, f.rA, f.rB);
if (h.x > h.y || h.y < 1.0e-4) continue;
if (!inside) { if (h.x > 1.0e-4 && h.x < t) { t = h.x; best = i; } }
else if (m < KEEP) { span[m] = h; who[m] = i; ++m; }
}
if (inside) {
float e = 1.0e-4;
for (int pass = 0; pass < 6; ++pass) {
bool grew = false;
for (int i = 0; i < m; ++i)
if (span[i].x <= e + 3.0e-5 && span[i].y > e + 3.0e-5) { e = span[i].y; best = who[i]; grew = true; }
if (!grew) break;
}
t = e;
}
if (best < 0) return false;
vec3 p = o + t * d;
DrFrame f = drFrame(K, best, texelFetch(K, ivec2(best, 0), 0).xyz);
vec3 l = optHabitNormal(drInto(f, p - f.c), f.mA, f.mB, f.rA, f.rB);
n = drRipple(l.x * f.u + l.y * f.w + l.z * f.a, p, ripple);
return true;
}
float drFloor(vec3 o, vec3 d) { return d.z < -1.0e-5 ? max(-o.z / d.z, 0.0) : DR_NONE; }
float drIor(float mid, float spread, float nm) {
float b = spread / 4.209184;
return optIorCauchy(mid - b * 3.305785, b, nm);
}
vec3 drLight(float az, float el) {
float a = radians(az), e = radians(el);
return -vec3(cos(e) * sin(a), cos(e) * cos(a), sin(e));
}
struct DrPhoton {
bool landed;
vec3 floorAt;
vec3 airAt;
float airLength;
};
DrPhoton drPhoton(sampler2D K, vec3 L, vec3 aim, float beam, vec2 u, float ior, float ripple) {
vec3 x = normalize(cross(L, vec3(0.0, 0.0, 1.0))), y = cross(x, L);
float r = beam * sqrt(u.x), a = 6.283185307179586 * u.y;
vec3 o = aim - 4.0 * L + r * (cos(a) * x + sin(a) * y), d = L;
DrPhoton ph = DrPhoton(false, vec3(0.0), o, 0.0);
bool inside = false;
for (int b = 0; b < 14; ++b) {
float t; vec3 n;
bool hit = drHit(K, o, d, inside, ripple, t, n);
float f = drFloor(o, d);
bool down = f < t;
float len = min(down ? f : t, 5.0);
if (!inside) {
ph.airLength += len;
if (paRand() * ph.airLength < len) ph.airAt = o + d * len * paRand();
}
if (down) { ph.landed = true; ph.floorAt = o + f * d; return ph; }
if (!hit) return ph;
vec3 face = inside ? -n : n;
float eta = inside ? ior : 1.0 / ior;
float R = optFresnelDielectric(max(dot(-d, face), 1.0e-5), eta);
o += t * d;
vec3 through;
if (paRand() >= R && optRefract(d, face, eta, through)) { d = normalize(through); inside = !inside; }
else d = normalize(reflect(d, face));
o += 2.0e-4 * d;
}
return ph;
}
vec3 drEven(int index, int batch) {
uint i = uint(batch) * uint(max(uPointCount, 1)) + uint(index) + 1u;
return vec3(hashUnit(i * 3518319155u), hashUnit(i * 2882110345u), hashUnit(i * 2360945575u));
}
vec4 drAim(sampler2D K, float beam) {
float now = texelFetch(K, ivec2(0, 6), 0).x;
return vec4(0.0, 0.0, 0.66 * now + 0.05, beam * (0.3 + 0.7 * now));
}
uniform sampler2D uCrystals;
uniform sampler2D uFloor;
uniform sampler2D uAir;
uniform float uIor;
uniform float uSpread;
uniform float uRipple;
uniform float uStone;
uniform float uPolish;
uniform float uMist;
uniform float uRoom;
uniform float uMilk;
vec4 readMap(sampler2D b, vec2 art, bool hold) {
vec2 res = vec2(textureSize(b, 0));
vec2 p = art * min(res.x, res.y) + 0.5 * res - 0.5;
if (hold) p = clamp(p, vec2(0.0), res - 1.001);
vec2 f = fract(p); ivec2 i = ivec2(floor(p)), hi = ivec2(res) - 1;
if (any(lessThan(i, ivec2(0))) || any(greaterThanEqual(i, hi))) return vec4(0.0, 0.0, 0.0, 1.0);
return mix(mix(texelFetch(b, i, 0), texelFetch(b, i + ivec2(1, 0), 0), f.x),
mix(texelFetch(b, i + ivec2(0, 1), 0), texelFetch(b, i + 1, 0), f.x), f.y);
}
vec3 stone(vec3 p) {
vec4 e = readMap(uFloor, p.xy / (2.0 * DR_FLOOR), false);
return uStone * e.rgb / max(e.a, 1.0);
}
float panel(vec3 d, vec3 at, vec2 half_, float soft) {
vec3 c = normalize(at), u = normalize(cross(c, vec3(0.02, 0.01, 1.0))), v = cross(u, c);
float k = dot(d, c);
if (k <= 0.0) return 0.0;
vec2 q = clamp((half_ - abs(vec2(dot(d, u), dot(d, v)) / k)) / soft, 0.0, 1.0);
return q.x * q.y;
}
vec3 room(vec3 d) {
float back = 0.5 + 0.5 * d.y;
return uRoom * (vec3(0.55, 0.80, 1.25) * panel(d, vec3(-0.75, 0.55, 0.45), vec2(0.13, 1.1), 0.08)
+ vec3(0.95, 0.70, 0.90) * panel(d, vec3(0.90, 0.35, 0.40), vec2(0.08, 0.9), 0.06)
+ vec3(0.60, 0.65, 0.75) * panel(d, vec3(0.10, -0.35, 1.0), vec2(0.40, 0.14), 0.12)
+ vec3(0.075, 0.105, 0.17) * back * back * (1.0 - 0.7 * abs(d.z)));
}
float lit(vec3 o, vec3 d, float len) {
vec3 L = texelFetch(uCrystals, ivec2(0, 6), 0).yzw;
vec4 aim = drAim(uCrystals, L.z);
vec3 ax = drLight(L.x, L.y), q = o - aim.xyz;
q -= dot(q, ax) * ax; vec3 e = d - dot(d, ax) * ax;
float a = max(dot(e, e), 1.0e-6), b = dot(q, e), c = dot(q, q) - aim.w * aim.w, h = b * b - a * c;
if (h <= 0.0) return 0.0;
h = sqrt(h);
return max(min((h - b) / a, len) - max((-h - b) / a, 0.0), 0.0);
}
const vec3 TINT = vec3(0.10, 0.05, 0.03);
vec3 see(vec3 o, vec3 d, float ior, bool full) {
vec3 L = vec3(0.0), T = vec3(1.0);
bool inside = false, mirrored = false;
int most = full ? 14 : 9;
for (int b = 0; b < most; ++b) {
float t; vec3 n;
bool hit = (inside || drNear(uCrystals, o, d)) && drHit(uCrystals, o, d, inside, uRipple, t, n);
if (!hit) t = DR_NONE;
float f = drFloor(o, d);
if (f < t) {
if (inside) { L += T * uMilk * lit(o, d, f); T *= optBeer(TINT, f); }
vec3 p = o + f * d;
L += T * stone(p);
if (b > 0) break;
T *= uPolish + (1.0 - uPolish) * 0.7 * pow(1.0 + d.z, 5.0);
o = p + vec3(0.0, 0.0, 1.0e-4); d.z = -d.z; mirrored = true;
continue;
}
if (!hit) { if (!mirrored && b > 0) L += T * room(d); break; }
if (inside) { L += T * uMilk * lit(o, d, t); T *= optBeer(TINT, t); }
vec3 face = inside ? -n : n;
float eta = inside ? ior : 1.0 / ior;
float R = optFresnelDielectric(max(dot(-d, face), 1.0e-5), eta);
o += t * d;
vec3 through;
bool can = optRefract(d, face, eta, through);
if (full) can = can && paRand() >= R;
else if (can) {
if (!inside) L += T * R * room(reflect(d, face));
T *= 1.0 - R;
}
if (can) { d = normalize(through); inside = !inside; } else d = normalize(reflect(d, face));
mirrored = mirrored && !can;
o += 2.0e-4 * d;
}
return L;
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 uv = artCoord(fragCoord);
vec3 ro, rd;
rmCamera(uv, DR_EYE, DR_AIM, vec3(0.0, 0.0, 1.0), DR_FOV, ro, rd);
bool full = uQuality > 0;
float nm = full ? optSampleWavelength(paStrat(5)) : 550.0;
vec3 c = see(ro, rd, drIor(uIor, uSpread, nm), full);
if (full) c *= optWavelengthToLinearSrgb(nm);
vec4 air = readMap(uAir, uv, true);
c += uMist * air.rgb / max(air.a, 1.0);
fragColor = vec4(c, 1.0);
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
vec4 prev = uAccumEnable == 1
? texelFetch(uAccumTex, ivec2(gl_FragCoord.xy), 0)
: vec4(0.0);
pa_fragColor = prev + acc;
}`,map:[],entry:"artwork/018-druse/main.frag",kind:"image",params:[{kind:"float",name:"uIor",label:"refractive index",min:1.3,max:2.4,step:.0055,def:1.62},{kind:"float",name:"uSpread",label:"dispersion (index, 400 to 700 nm)",min:0,max:.4,step:.002,def:.28},{kind:"float",name:"uRipple",label:"face ripple",min:0,max:.04,step:2e-4,def:.01},{kind:"float",name:"uStone",label:"stone, matte",min:0,max:1,step:.005,def:1},{kind:"float",name:"uPolish",label:"stone, polish",min:0,max:.3,step:.0015,def:.04},{kind:"float",name:"uMist",label:"mist",min:0,max:1,step:.005,def:.07},{kind:"float",name:"uRoom",label:"room light",min:0,max:2,step:.01,def:.9},{kind:"float",name:"uMilk",label:"glass, milkiness",min:0,max:.6,step:.003,def:.025}],buffers:[{name:"uCrystals",pass:"crystals",label:"crystals"},{name:"uFloor",pass:"floor",label:"light on the floor"},{name:"uAir",pass:"air",label:"light in the air"}]},Ba=Object.freeze(Object.defineProperty({__proto__:null,default:qa},Symbol.toStringTag,{value:"Module"})),Aa={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float OPT_RHOMB_SIN = 0.7857489;
const float OPT_RHOMB_COS = 0.6185455;
vec3 optHabitAxes(vec3 v) {
return vec3(v.x, 0.5 * v.x + 0.8660254037844386 * v.y, -0.5 * v.x + 0.8660254037844386 * v.y);
}
vec3 optHabitSafe(vec3 v) {
return mix(vec3(-1.0), vec3(1.0), greaterThanEqual(v, vec3(0.0))) * max(abs(v), vec3(1.0e-7));
}
vec2 optHabitSpan(vec3 ro, vec3 rd, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(ro), D = optHabitSafe(optHabitAxes(rd));
vec3 a = (mA - P) / D, b = (-mB - P) / D;
vec3 lo = min(a, b), hi = max(a, b);
vec3 dA = optHabitSafe( OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 dB = optHabitSafe(-OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 c = (rA - OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dA;
vec3 d = (rB + OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dB;
const vec3 F = vec3(1.0e9);
vec3 cLo = mix(-F, c, lessThan(dA, vec3(0.0))), cHi = mix(c, F, lessThan(dA, vec3(0.0)));
vec3 dLo = mix(-F, d, lessThan(dB, vec3(0.0))), dHi = mix(d, F, lessThan(dB, vec3(0.0)));
lo = max(lo, max(cLo, dLo));
hi = min(hi, min(cHi, dHi));
return vec2(max(lo.x, max(lo.y, lo.z)), min(hi.x, min(hi.y, hi.z)));
}
vec3 optHabitNormal(vec3 p, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(p);
vec3 s0 = P - mA, s1 = -P - mB;
vec3 s2 = OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rA;
vec3 s3 = -OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rB;
float best = -1.0e9; int f = 0;
for (int i = 0; i < 3; ++i) {
if (s0[i] > best) { best = s0[i]; f = i; }
if (s1[i] > best) { best = s1[i]; f = i + 3; }
if (s2[i] > best) { best = s2[i]; f = i + 6; }
if (s3[i] > best) { best = s3[i]; f = i + 9; }
}
int k = f % 3;
vec3 n = k == 0 ? vec3(1.0, 0.0, 0.0) : vec3(k == 1 ? 0.5 : -0.5, 0.8660254037844386, 0.0);
if ((f / 3) % 2 == 1) n = -n;
return f < 6 ? n : vec3(OPT_RHOMB_SIN * n.xy, OPT_RHOMB_COS);
}
const int DR_MAX = 34;
const float DR_FLOOR = 3.4;
const float DR_NONE = 1.0e8;
const vec3 DR_HEART = vec3(0.0, 0.0, 0.7);
const vec3 DR_EYE = vec3(0.5, -4.7, 2.7);
const vec3 DR_AIM = vec3(0.0, 0.0, 0.52);
const float DR_FOV = 0.70;
struct DrFrame { vec3 c, a, u, w, mA, mB, rA, rB; };
DrFrame drFrame(sampler2D K, int i, vec3 centre) {
vec4 r1 = texelFetch(K, ivec2(i, 1), 0), r2 = texelFetch(K, ivec2(i, 2), 0),
r3 = texelFetch(K, ivec2(i, 3), 0), r4 = texelFetch(K, ivec2(i, 4), 0),
r5 = texelFetch(K, ivec2(i, 5), 0);
return DrFrame(centre, r1.xyz, r2.xyz, cross(r1.xyz, r2.xyz),
vec3(r1.w, r2.w, r3.x), r3.yzw, r4.xyz, vec3(r4.w, r5.xy));
}
vec3 drInto(DrFrame f, vec3 v) { return vec3(dot(v, f.u), dot(v, f.w), dot(v, f.a)); }
vec3 drRipple(vec3 n, vec3 p, float amount) {
vec3 s = vec3(sin(9.0 * p.z + 5.0 * p.x) + 0.5 * sin(31.0 * p.z + 3.0 * p.y),
sin(8.0 * p.x - 7.0 * p.z + 2.0) + 0.5 * sin(27.0 * p.z + 11.0 * p.x),
0.6 * sin(12.0 * p.y + 6.0 * p.z + 1.0));
return normalize(n + amount * s);
}
bool drNear(sampler2D K, vec3 o, vec3 d) {
vec3 q = o - DR_HEART;
float r = texelFetch(K, ivec2(3, 6), 0).x, b = dot(q, d), h = b * b - dot(q, q) + r * r;
return h > 0.0 && sqrt(h) > b;
}
bool drHit(sampler2D K, vec3 o, vec3 d, bool inside, float ripple, out float t, out vec3 n) {
const int KEEP = 10;
vec2 span[KEEP]; int who[KEEP]; int m = 0;
int best = -1;
t = DR_NONE; n = vec3(0.0, 0.0, 1.0);
for (int i = 0; i < DR_MAX; ++i) {
vec4 s = texelFetch(K, ivec2(i, 0), 0);
if (s.w <= 0.0) continue;
vec3 q = o - s.xyz;
float b = dot(q, d), disc = b * b - dot(q, q) + s.w * s.w;
if (disc < 0.0) continue;
disc = sqrt(disc);
if (disc - b < 0.0 || (!inside && -b - disc > t)) continue;
DrFrame f = drFrame(K, i, s.xyz);
vec2 h = optHabitSpan(drInto(f, q), drInto(f, d), f.mA, f.mB, f.rA, f.rB);
if (h.x > h.y || h.y < 1.0e-4) continue;
if (!inside) { if (h.x > 1.0e-4 && h.x < t) { t = h.x; best = i; } }
else if (m < KEEP) { span[m] = h; who[m] = i; ++m; }
}
if (inside) {
float e = 1.0e-4;
for (int pass = 0; pass < 6; ++pass) {
bool grew = false;
for (int i = 0; i < m; ++i)
if (span[i].x <= e + 3.0e-5 && span[i].y > e + 3.0e-5) { e = span[i].y; best = who[i]; grew = true; }
if (!grew) break;
}
t = e;
}
if (best < 0) return false;
vec3 p = o + t * d;
DrFrame f = drFrame(K, best, texelFetch(K, ivec2(best, 0), 0).xyz);
vec3 l = optHabitNormal(drInto(f, p - f.c), f.mA, f.mB, f.rA, f.rB);
n = drRipple(l.x * f.u + l.y * f.w + l.z * f.a, p, ripple);
return true;
}
float drFloor(vec3 o, vec3 d) { return d.z < -1.0e-5 ? max(-o.z / d.z, 0.0) : DR_NONE; }
float drIor(float mid, float spread, float nm) {
float b = spread / 4.209184;
return optIorCauchy(mid - b * 3.305785, b, nm);
}
vec3 drLight(float az, float el) {
float a = radians(az), e = radians(el);
return -vec3(cos(e) * sin(a), cos(e) * cos(a), sin(e));
}
struct DrPhoton {
bool landed;
vec3 floorAt;
vec3 airAt;
float airLength;
};
DrPhoton drPhoton(sampler2D K, vec3 L, vec3 aim, float beam, vec2 u, float ior, float ripple) {
vec3 x = normalize(cross(L, vec3(0.0, 0.0, 1.0))), y = cross(x, L);
float r = beam * sqrt(u.x), a = 6.283185307179586 * u.y;
vec3 o = aim - 4.0 * L + r * (cos(a) * x + sin(a) * y), d = L;
DrPhoton ph = DrPhoton(false, vec3(0.0), o, 0.0);
bool inside = false;
for (int b = 0; b < 14; ++b) {
float t; vec3 n;
bool hit = drHit(K, o, d, inside, ripple, t, n);
float f = drFloor(o, d);
bool down = f < t;
float len = min(down ? f : t, 5.0);
if (!inside) {
ph.airLength += len;
if (paRand() * ph.airLength < len) ph.airAt = o + d * len * paRand();
}
if (down) { ph.landed = true; ph.floorAt = o + f * d; return ph; }
if (!hit) return ph;
vec3 face = inside ? -n : n;
float eta = inside ? ior : 1.0 / ior;
float R = optFresnelDielectric(max(dot(-d, face), 1.0e-5), eta);
o += t * d;
vec3 through;
if (paRand() >= R && optRefract(d, face, eta, through)) { d = normalize(through); inside = !inside; }
else d = normalize(reflect(d, face));
o += 2.0e-4 * d;
}
return ph;
}
vec3 drEven(int index, int batch) {
uint i = uint(batch) * uint(max(uPointCount, 1)) + uint(index) + 1u;
return vec3(hashUnit(i * 3518319155u), hashUnit(i * 2882110345u), hashUnit(i * 2360945575u));
}
vec4 drAim(sampler2D K, float beam) {
float now = texelFetch(K, ivec2(0, 6), 0).x;
return vec4(0.0, 0.0, 0.66 * now + 0.05, beam * (0.3 + 0.7 * now));
}
uniform sampler2D uCrystals;
uniform float uLightAz;
uniform float uLightEl;
uniform float uBeam;
uniform float uIor;
uniform float uSpread;
uniform float uRipple;
void mainPoint(int index, out vec2 pos, out float size, out vec4 deposit) {
int batch = uInit == 1 ? 0 : uFrame + 1;
paSeedRng(paPixel, batch, uSeed + 1);
size = 4.0; deposit = vec4(0.0); pos = vec2(1.0e4);
vec3 e = drEven(index, batch);
float nm = optSampleWavelength(e.z);
vec4 aim = drAim(uCrystals, uBeam);
DrPhoton ph = drPhoton(uCrystals, drLight(uLightAz, uLightEl), aim.xyz, aim.w, e.xy,
drIor(uIor, uSpread, nm), uRipple);
if (ph.airLength <= 0.0) return;
vec3 f = normalize(DR_AIM - DR_EYE), r = normalize(cross(f, vec3(0.0, 0.0, 1.0))), u = cross(r, f);
vec3 q = ph.airAt - DR_EYE;
float z = dot(q, f);
if (z < 1.5) return;
float k = 2.0 * tan(0.5 * DR_FOV);
pos = vec2(dot(q, r), dot(q, u)) / (z * k);
float texel = z * k / min(uFullRes.x, uFullRes.y);
float disc = 0.23561944901923448 * size * size;
float slant = length(q) / z;
float w = slant * 3.141592653589793 * aim.w * aim.w * ph.airLength
/ (float(max(uPointCount, 1)) * texel * texel * disc * 12.566370614359172);
deposit = vec4(optWavelengthToLinearSrgb(nm), 1.0) * w;
}
out vec4 paPointTint;
flat out float paPointSize;
void main() {
int id = gl_VertexID;
paPixel = vec2(float(id & 0xFFFF), float(id >> 16));
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(paPixel, paSample, uSeed);
vec2 pos = vec2(0.0);
float size = 1.0;
vec4 deposit = vec4(0.0);
mainPoint(id, pos, size, deposit);
paPointTint = deposit;
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
gl_Position = vec4(px / uFullRes * 2.0 - 1.0, 0.0, 1.0);
gl_PointSize = max(size, 1.0);
paPointSize = gl_PointSize;
}`,map:[],entry:"artwork/018-druse/points-mist.vert",kind:"points",params:[{kind:"float",name:"uLightAz",label:"lamp, around (degrees)",min:-180,max:180,step:1.8,def:19},{kind:"float",name:"uLightEl",label:"lamp, height (degrees)",min:12,max:80,step:.34,def:31},{kind:"float",name:"uBeam",label:"beam radius",min:.1,max:1.4,step:.006499999999999999,def:.42},{kind:"float",name:"uIor",label:"refractive index",min:1.3,max:2.4,step:.0055,def:1.62},{kind:"float",name:"uSpread",label:"dispersion (index, 400 to 700 nm)",min:0,max:.4,step:.002,def:.28},{kind:"float",name:"uRipple",label:"face ripple",min:0,max:.04,step:2e-4,def:.01}],buffers:[{name:"uCrystals",pass:"crystals",label:"crystals"}]},Oa=Object.freeze(Object.defineProperty({__proto__:null,default:Aa},Symbol.toStringTag,{value:"Module"})),Ia={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float OPT_RHOMB_SIN = 0.7857489;
const float OPT_RHOMB_COS = 0.6185455;
vec3 optHabitAxes(vec3 v) {
return vec3(v.x, 0.5 * v.x + 0.8660254037844386 * v.y, -0.5 * v.x + 0.8660254037844386 * v.y);
}
vec3 optHabitSafe(vec3 v) {
return mix(vec3(-1.0), vec3(1.0), greaterThanEqual(v, vec3(0.0))) * max(abs(v), vec3(1.0e-7));
}
vec2 optHabitSpan(vec3 ro, vec3 rd, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(ro), D = optHabitSafe(optHabitAxes(rd));
vec3 a = (mA - P) / D, b = (-mB - P) / D;
vec3 lo = min(a, b), hi = max(a, b);
vec3 dA = optHabitSafe( OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 dB = optHabitSafe(-OPT_RHOMB_SIN * D + OPT_RHOMB_COS * rd.z);
vec3 c = (rA - OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dA;
vec3 d = (rB + OPT_RHOMB_SIN * P - OPT_RHOMB_COS * ro.z) / dB;
const vec3 F = vec3(1.0e9);
vec3 cLo = mix(-F, c, lessThan(dA, vec3(0.0))), cHi = mix(c, F, lessThan(dA, vec3(0.0)));
vec3 dLo = mix(-F, d, lessThan(dB, vec3(0.0))), dHi = mix(d, F, lessThan(dB, vec3(0.0)));
lo = max(lo, max(cLo, dLo));
hi = min(hi, min(cHi, dHi));
return vec2(max(lo.x, max(lo.y, lo.z)), min(hi.x, min(hi.y, hi.z)));
}
vec3 optHabitNormal(vec3 p, vec3 mA, vec3 mB, vec3 rA, vec3 rB) {
vec3 P = optHabitAxes(p);
vec3 s0 = P - mA, s1 = -P - mB;
vec3 s2 = OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rA;
vec3 s3 = -OPT_RHOMB_SIN * P + OPT_RHOMB_COS * p.z - rB;
float best = -1.0e9; int f = 0;
for (int i = 0; i < 3; ++i) {
if (s0[i] > best) { best = s0[i]; f = i; }
if (s1[i] > best) { best = s1[i]; f = i + 3; }
if (s2[i] > best) { best = s2[i]; f = i + 6; }
if (s3[i] > best) { best = s3[i]; f = i + 9; }
}
int k = f % 3;
vec3 n = k == 0 ? vec3(1.0, 0.0, 0.0) : vec3(k == 1 ? 0.5 : -0.5, 0.8660254037844386, 0.0);
if ((f / 3) % 2 == 1) n = -n;
return f < 6 ? n : vec3(OPT_RHOMB_SIN * n.xy, OPT_RHOMB_COS);
}
const int DR_MAX = 34;
const float DR_FLOOR = 3.4;
const float DR_NONE = 1.0e8;
const vec3 DR_HEART = vec3(0.0, 0.0, 0.7);
const vec3 DR_EYE = vec3(0.5, -4.7, 2.7);
const vec3 DR_AIM = vec3(0.0, 0.0, 0.52);
const float DR_FOV = 0.70;
struct DrFrame { vec3 c, a, u, w, mA, mB, rA, rB; };
DrFrame drFrame(sampler2D K, int i, vec3 centre) {
vec4 r1 = texelFetch(K, ivec2(i, 1), 0), r2 = texelFetch(K, ivec2(i, 2), 0),
r3 = texelFetch(K, ivec2(i, 3), 0), r4 = texelFetch(K, ivec2(i, 4), 0),
r5 = texelFetch(K, ivec2(i, 5), 0);
return DrFrame(centre, r1.xyz, r2.xyz, cross(r1.xyz, r2.xyz),
vec3(r1.w, r2.w, r3.x), r3.yzw, r4.xyz, vec3(r4.w, r5.xy));
}
vec3 drInto(DrFrame f, vec3 v) { return vec3(dot(v, f.u), dot(v, f.w), dot(v, f.a)); }
vec3 drRipple(vec3 n, vec3 p, float amount) {
vec3 s = vec3(sin(9.0 * p.z + 5.0 * p.x) + 0.5 * sin(31.0 * p.z + 3.0 * p.y),
sin(8.0 * p.x - 7.0 * p.z + 2.0) + 0.5 * sin(27.0 * p.z + 11.0 * p.x),
0.6 * sin(12.0 * p.y + 6.0 * p.z + 1.0));
return normalize(n + amount * s);
}
bool drNear(sampler2D K, vec3 o, vec3 d) {
vec3 q = o - DR_HEART;
float r = texelFetch(K, ivec2(3, 6), 0).x, b = dot(q, d), h = b * b - dot(q, q) + r * r;
return h > 0.0 && sqrt(h) > b;
}
bool drHit(sampler2D K, vec3 o, vec3 d, bool inside, float ripple, out float t, out vec3 n) {
const int KEEP = 10;
vec2 span[KEEP]; int who[KEEP]; int m = 0;
int best = -1;
t = DR_NONE; n = vec3(0.0, 0.0, 1.0);
for (int i = 0; i < DR_MAX; ++i) {
vec4 s = texelFetch(K, ivec2(i, 0), 0);
if (s.w <= 0.0) continue;
vec3 q = o - s.xyz;
float b = dot(q, d), disc = b * b - dot(q, q) + s.w * s.w;
if (disc < 0.0) continue;
disc = sqrt(disc);
if (disc - b < 0.0 || (!inside && -b - disc > t)) continue;
DrFrame f = drFrame(K, i, s.xyz);
vec2 h = optHabitSpan(drInto(f, q), drInto(f, d), f.mA, f.mB, f.rA, f.rB);
if (h.x > h.y || h.y < 1.0e-4) continue;
if (!inside) { if (h.x > 1.0e-4 && h.x < t) { t = h.x; best = i; } }
else if (m < KEEP) { span[m] = h; who[m] = i; ++m; }
}
if (inside) {
float e = 1.0e-4;
for (int pass = 0; pass < 6; ++pass) {
bool grew = false;
for (int i = 0; i < m; ++i)
if (span[i].x <= e + 3.0e-5 && span[i].y > e + 3.0e-5) { e = span[i].y; best = who[i]; grew = true; }
if (!grew) break;
}
t = e;
}
if (best < 0) return false;
vec3 p = o + t * d;
DrFrame f = drFrame(K, best, texelFetch(K, ivec2(best, 0), 0).xyz);
vec3 l = optHabitNormal(drInto(f, p - f.c), f.mA, f.mB, f.rA, f.rB);
n = drRipple(l.x * f.u + l.y * f.w + l.z * f.a, p, ripple);
return true;
}
float drFloor(vec3 o, vec3 d) { return d.z < -1.0e-5 ? max(-o.z / d.z, 0.0) : DR_NONE; }
float drIor(float mid, float spread, float nm) {
float b = spread / 4.209184;
return optIorCauchy(mid - b * 3.305785, b, nm);
}
vec3 drLight(float az, float el) {
float a = radians(az), e = radians(el);
return -vec3(cos(e) * sin(a), cos(e) * cos(a), sin(e));
}
struct DrPhoton {
bool landed;
vec3 floorAt;
vec3 airAt;
float airLength;
};
DrPhoton drPhoton(sampler2D K, vec3 L, vec3 aim, float beam, vec2 u, float ior, float ripple) {
vec3 x = normalize(cross(L, vec3(0.0, 0.0, 1.0))), y = cross(x, L);
float r = beam * sqrt(u.x), a = 6.283185307179586 * u.y;
vec3 o = aim - 4.0 * L + r * (cos(a) * x + sin(a) * y), d = L;
DrPhoton ph = DrPhoton(false, vec3(0.0), o, 0.0);
bool inside = false;
for (int b = 0; b < 14; ++b) {
float t; vec3 n;
bool hit = drHit(K, o, d, inside, ripple, t, n);
float f = drFloor(o, d);
bool down = f < t;
float len = min(down ? f : t, 5.0);
if (!inside) {
ph.airLength += len;
if (paRand() * ph.airLength < len) ph.airAt = o + d * len * paRand();
}
if (down) { ph.landed = true; ph.floorAt = o + f * d; return ph; }
if (!hit) return ph;
vec3 face = inside ? -n : n;
float eta = inside ? ior : 1.0 / ior;
float R = optFresnelDielectric(max(dot(-d, face), 1.0e-5), eta);
o += t * d;
vec3 through;
if (paRand() >= R && optRefract(d, face, eta, through)) { d = normalize(through); inside = !inside; }
else d = normalize(reflect(d, face));
o += 2.0e-4 * d;
}
return ph;
}
vec3 drEven(int index, int batch) {
uint i = uint(batch) * uint(max(uPointCount, 1)) + uint(index) + 1u;
return vec3(hashUnit(i * 3518319155u), hashUnit(i * 2882110345u), hashUnit(i * 2360945575u));
}
vec4 drAim(sampler2D K, float beam) {
float now = texelFetch(K, ivec2(0, 6), 0).x;
return vec4(0.0, 0.0, 0.66 * now + 0.05, beam * (0.3 + 0.7 * now));
}
uniform sampler2D uCrystals;
uniform float uLightAz;
uniform float uLightEl;
uniform float uBeam;
uniform float uIor;
uniform float uSpread;
uniform float uRipple;
uniform float uSplat;
void mainPoint(int index, out vec2 pos, out float size, out vec4 deposit) {
int batch = uInit == 1 ? 0 : uFrame + 1;
paSeedRng(paPixel, batch, uSeed);
size = uSplat; deposit = vec4(0.0); pos = vec2(1.0e4);
vec3 e = drEven(index, batch);
float nm = optSampleWavelength(e.z);
vec4 aim = drAim(uCrystals, uBeam);
DrPhoton ph = drPhoton(uCrystals, drLight(uLightAz, uLightEl), aim.xyz, aim.w, e.xy,
drIor(uIor, uSpread, nm), uRipple);
if (!ph.landed) return;
pos = ph.floorAt.xy / (2.0 * DR_FLOOR);
float texel = 2.0 * DR_FLOOR / min(uFullRes.x, uFullRes.y);
float disc = 0.23561944901923448 * size * size;
float w = 3.141592653589793 * aim.w * aim.w / (float(max(uPointCount, 1)) * texel * texel * disc);
deposit = vec4(optWavelengthToLinearSrgb(nm), 1.0) * w;
}
out vec4 paPointTint;
flat out float paPointSize;
void main() {
int id = gl_VertexID;
paPixel = vec2(float(id & 0xFFFF), float(id >> 16));
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(paPixel, paSample, uSeed);
vec2 pos = vec2(0.0);
float size = 1.0;
vec4 deposit = vec4(0.0);
mainPoint(id, pos, size, deposit);
paPointTint = deposit;
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
gl_Position = vec4(px / uFullRes * 2.0 - 1.0, 0.0, 1.0);
gl_PointSize = max(size, 1.0);
paPointSize = gl_PointSize;
}`,map:[],entry:"artwork/018-druse/points-photons.vert",kind:"points",params:[{kind:"float",name:"uLightAz",label:"lamp, around (degrees)",min:-180,max:180,step:1.8,def:19},{kind:"float",name:"uLightEl",label:"lamp, height (degrees)",min:12,max:80,step:.34,def:31},{kind:"float",name:"uBeam",label:"beam radius",min:.1,max:1.4,step:.006499999999999999,def:.42},{kind:"float",name:"uIor",label:"refractive index",min:1.3,max:2.4,step:.0055,def:1.62},{kind:"float",name:"uSpread",label:"dispersion (index, 400 to 700 nm)",min:0,max:.4,step:.002,def:.28},{kind:"float",name:"uRipple",label:"face ripple",min:0,max:.04,step:2e-4,def:.01},{kind:"float",name:"uSplat",label:"splat size (texels)",min:2,max:6,step:.02,def:2.5}],buffers:[{name:"uCrystals",pass:"crystals",label:"crystals"}]},Ca=Object.freeze(Object.defineProperty({__proto__:null,default:Ia},Symbol.toStringTag,{value:"Module"})),Da={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uMesh;
uniform vec3 uWater;
uniform float uGrade;
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 p = artCoord(fragCoord) + 0.5;
float g = exp(-(1.4 * (p.x - 0.18) * (p.x - 0.18) + 1.3 * (p.y - 1.05) * (p.y - 1.05)) / 0.42);
vec3 c = uWater * vec3(0.50, 0.17, 0.15) + uWater * vec3(1.13, 0.79, 0.69) * g;
c += texelFetch(uMesh, ivec2(gl_FragCoord.xy), 0).rgb;
float y = colLumaLinear(c);
fragColor = vec4(max(mix(vec3(y), c, uGrade), 0.0), 1.0);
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
vec4 prev = uAccumEnable == 1
? texelFetch(uAccumTex, ivec2(gl_FragCoord.xy), 0)
: vec4(0.0);
pa_fragColor = prev + acc;
}`,map:[],entry:"artwork/020-ctenophore/main.frag",kind:"image",params:[{kind:"color",name:"uWater",label:"water",def:[.054901960784313725,.17254901960784313,.23921568627450981]},{kind:"float",name:"uGrade",label:"saturation",min:0,max:2,step:.01,def:1.08}],buffers:[{name:"uMesh",pass:"mesh",label:"the animal"}]},Ha=Object.freeze(Object.defineProperty({__proto__:null,default:Da},Symbol.toStringTag,{value:"Module"})),Ma={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uLightAz, uLightEl;
uniform float uColour;
uniform float uCone;
in vec3 vP, vAxis, vSide;
in vec4 vUv;
flat in vec4 vStroke;
flat in int vId;
in float vMass;
void mainFragment(out vec4 light) {
float a = vUv.x, b = vUv.y, pulse = vStroke.x, rec = vStroke.y;
float strand = floor((a + 1.0) * 38.0), blend = smoothstep(0.4, 1.0, fwidth(a) * 38.0);
float r0 = jfRand(vId, 100 + int(strand), 1), r1 = jfRand(vId, 200 + int(strand), 1);
float dens = mix(0.45 + 1.1 * r0, 1.0, blend);
vec3 axis = normalize(vAxis + vSide * (0.055 * (r1 - 0.5) * (1.0 - blend) + 0.018 * (vStroke.w * 0.2)));
vec3 n = normalize(cross(axis, vSide)), v = jfView(vP);
float s2 = uCone * uCone + blend * 2.5e-4;
vec3 col = vec3(0.86, 0.93, 1.0) * 0.085 * (0.55 + pow(1.0 - abs(dot(n, v)), 2.0)) * (1.0 + 1.2 * pulse);
float wake = 0.05 + 1.25 * smoothstep(0.05, 0.55, pulse + 0.8 * rec * (1.0 - pulse));
for (int i = 0; i < 3; i++) {
vec3 h = v + jfLamp(i, radians(uLightAz), radians(uLightEl));
float hl = length(h);
h /= max(hl, 1e-4);
float off = dot(h, axis), nh = abs(dot(h, n));
float cone = exp(-0.5 * off * off / s2) * uCone / sqrt(s2);
float nm = vStroke.w + 395.0 + 250.0 * smoothstep(0.30, 1.0, nh) * (0.55 + 0.45 * pulse)
+ 26.0 * (hl - 1.5) + 46.0 * b * rec;
col += uColour * jfLampPower(i) * cone * wake * (0.25 + nh) * 1.15 * jfLine(nm);
}
float edge = smoothstep(0.0, 2.0 * vUv.z + 1e-4, 1.0 - abs(a)) * smoothstep(0.0, 2.0 * vUv.w + 1e-4, b)
* smoothstep(0.0, 2.0 * vUv.w + 1e-4, 1.0 - b);
float shape = (1.0 + 0.9 * smoothstep(0.86, 1.0, b)) * (1.0 + 1.1 * exp(-160.0 * b * b));
light = vec4(col * vMass * vStroke.z * dens * edge * shape, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/020-ctenophore/mesh-comb.frag",kind:"mesh-frag",params:[{kind:"float",name:"uColour",label:"iridescence",min:0,max:3,step:.015,def:1},{kind:"float",name:"uCone",label:"cone width",min:.03,max:.3,step:.00135,def:.085}],buffers:[]},Na=Object.freeze(Object.defineProperty({__proto__:null,default:Ma},Symbol.toStringTag,{value:"Module"})),ja={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uFocus;
uniform float uAperture;
uniform float uBeat;
const int NC = 62;
out vec3 vP, vAxis, vSide;
out vec4 vUv;
flat out vec4 vStroke;
flat out int vId;
out float vMass;
struct Plate { vec3 root, t, n, s; float half_, len, a0, curl; };
vec3 plateAt(Plate q, float a, float b) {
float m = q.a0 + 0.5 * q.curl * b;
return q.root + q.t * (0.010 * (1.0 - a * a)) + q.s * (a * q.half_ * (1.0 + 0.18 * b))
+ q.n * (0.012 - 0.010 * a * a) + (q.t * cos(m) + q.n * sin(m)) * (q.len * (1.0 - 0.06 * a * a) * b);
}
void mainVertex(int inst, vec2 uv, out vec2 pos) {
JfBody bd = jfBody(uTime);
int k = inst / NC, j = inst - k * NC;
float f = (float(j) + 0.5 + 0.12 * (jfRand(inst, 1, 3) - 0.5)) / float(NC);
float ph = 0.30 + 2.10 * f, th = jfRow(k);
float taper = smoothstep(-0.04, 0.16, f) * (1.0 - smoothstep(0.80, 1.05, f));
float phase = TAU * (f * 2.6 + uTime * 0.95 * uBeat) + float(k / 2) * 1.35 + 0.09 * (jfRand(inst, 2, 3) - 0.5);
float pulse = exp(3.2 * (cos(phase) - 1.0)), rec = exp(2.2 * (cos(phase - 1.5) - 1.0));
Plate q;
vec3 p0 = jfSurf(ph, th, bd.breath);
vec4 n = jfNormal(ph, th, bd.breath);
q.root = jfPos(bd, p0); q.n = jfDir(bd, n.xyz);
q.t = normalize(jfDir(bd, jfSurf(ph + 0.02, th, bd.breath) - p0));
q.s = cross(q.n, q.t);
q.half_ = 0.022 + 0.054 * taper; q.len = 0.060 + 0.058 * taper;
q.a0 = 0.16 + 1.25 * pulse;
q.curl = -0.10 + 0.35 * pulse - 1.25 * rec * (0.35 + pulse);
float a = uv.x * 2.0 - 1.0, b = uv.y;
vec3 p = plateAt(q, a, b);
vec2 c = jfProject(p), da = (jfProject(plateAt(q, a + 0.02, b)) - c) / 0.02, db = (jfProject(plateAt(q, a, b + 0.02)) - c) / 0.02;
float h = jfBlur(p.z, uFocus, uAperture, pxSize()) + 0.0004;
vec2 tdir = db / max(length(db), 1e-6), side = vec2(-tdir.y, tdir.x);
if (dot(side, da) < 0.0) side = -side;
vec2 wa = da + side * h, wb = db + tdir * 2.0 * h;
pos = c + side * (h * a) + tdir * (h * (2.0 * b - 1.0));
float fold = wa.x * wb.y - wa.y * wb.x, least = h * length(wb);
vMass = 1.93e-4 / sqrt(fold * fold + 2.0 * least * least + 1e-18);
vUv = vec4(a, b, h / max(length(wa), 1e-6), h / max(length(wb), 1e-6));
float ang = q.a0 + q.curl * b;
vP = p; vAxis = q.t * cos(ang) + q.n * sin(ang); vSide = normalize(q.s + q.n * (0.22 * a));
float near = dot(q.n, jfView(p)) > 0.0 ? 1.0 : 0.55;
vStroke = vec4(pulse, rec, near * (0.25 + 0.75 * taper), 5.0 * (jfRand(inst, 8, 9) - 0.5));
vId = inst;
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/020-ctenophore/mesh-comb.vert",kind:"mesh-vert",params:[{kind:"float",name:"uFocus",label:"focus depth",min:-1.5,max:1.5,step:.015,def:.62},{kind:"float",name:"uAperture",label:"aperture",min:0,max:.03,step:5e-4,def:.005},{kind:"float",name:"uBeat",label:"beat",min:0,max:3,step:.015,def:1}],buffers:[]},Wa=Object.freeze(Object.defineProperty({__proto__:null,default:ja},Symbol.toStringTag,{value:"Module"})),Ga={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uThread;
in vec4 vF;
void mainFragment(out vec4 light) {
float seen = 1.0 - smoothstep(0.4, 1.0, fwidth(vF.w));
float bead = 1.0 + 0.45 * seen * jfNoise(vec3(vF.w, 0.5, 1.0), 6);
light = vec4(uThread * vF.z * bead * pow(max(1.0 - vF.x, 0.0), 0.62) * smoothstep(0.0, 0.07, 1.0 - vF.x) * jfChord(vF.y) * vec3(0.98, 0.94, 0.90), 0.0);
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/020-ctenophore/mesh-filament.frag",kind:"mesh-frag",params:[],buffers:[]},Xa=Object.freeze(Object.defineProperty({__proto__:null,default:Ga},Symbol.toStringTag,{value:"Module"})),Va={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
const vec3 JF_LEFT[9] = vec3[9](vec3(0.0), vec3(-0.46, 1.56, 0.45), vec3(-1.14, 1.20, 0.70), vec3(-1.50, 0.44, 0.80),
vec3(-1.36, -0.36, 0.72), vec3(-0.86, -0.98, 0.66), vec3(-0.10, -1.34, 0.72), vec3(0.66, -1.90, 0.8), vec3(1.3, -2.7, 0.8));
const vec3 JF_RIGHT[9] = vec3[9](vec3(0.0), vec3(1.84, 0.44, -0.25), vec3(1.88, -0.18, -0.6), vec3(1.56, -0.82, -0.9),
vec3(1.26, -1.44, -1.2), vec3(1.34, -2.1, -1.5), vec3(1.7, -2.8, -1.5), vec3(2.1, -3.4, -1.5), vec3(2.4, -4.0, -1.5));
struct JfSpine { vec3 pore, pre; int side; };
JfSpine jfSpine(JfBody b, int side) {
vec3 a = jfPos(b, jfSurf(0.80, 0.0, b.breath)), c = jfPos(b, jfSurf(0.80, PI, b.breath));
bool first = (side == 1) == (a.x > c.x);
JfSpine s;
s.side = side;
s.pore = first ? a : c;
s.pre = s.pore + 2.2 * (jfPos(b, vec3(first ? 0.47 : -0.47, 0.0, 0.42)) - s.pore);
return s;
}
vec3 jfKnot(JfSpine s, int i) {
if (i < 0) return s.pre;
if (i == 0) return s.pore;
if (i > 8) return s.side == 0 ? 2.0 * JF_LEFT[8] - JF_LEFT[7] : 2.0 * JF_RIGHT[8] - JF_RIGHT[7];
return s.side == 0 ? JF_LEFT[i] : JF_RIGHT[i];
}
vec3 jfSpineAt(JfSpine s, float u, float t) {
int k = clamp(int(floor(u)), 0, 7);
float q = u - float(k), e = float(s.side);
vec3 a = jfKnot(s, k - 1), b = jfKnot(s, k), c = jfKnot(s, k + 1), d = jfKnot(s, k + 2);
vec3 r = 0.5 * (2.0 * b + (c - a) * q + (2.0 * a - 5.0 * b + 4.0 * c - d) * q * q + (3.0 * b - a + d - 3.0 * c) * q * q * q);
float g = smoothstep(0.0, 1.5, u);
return r + g * vec3(0.07 * sin(u * 1.1 - t * 0.8 + e * 2.0), 0.06 * sin(u * 0.9 - t * 0.7 + 1.0 + e), 0.10 * sin(u * 0.7 - t * 0.5));
}
uniform float uFocus, uAperture;
uniform float uSway;
const int NT = 210, NS = 40;
out vec4 vF;
void mainVertex(int inst, vec2 uv, out vec2 pos) {
JfBody b = jfBody(uTime);
int e = inst / NT, k = inst - e * NT;
JfSpine sp = jfSpine(b, e);
float f = (float(k) + 0.5 + 0.75 * (jfRand(inst, 0, 1) - 0.5)) / float(NT), u = 8.0 * f, fe = float(e), T = uTime;
vec3 x = jfSpineAt(sp, u, T), dir = normalize(jfSpineAt(sp, u + 0.004, T) - jfSpineAt(sp, u - 0.004, T));
vec3 n = normalize(cross(dir, vec3(0.0, 0.0, 1.0))) * (e == 0 ? 1.0 : -1.0);
float turn = smoothstep(1.9, 4.9, u), side = e == 1 ? 1.0 : abs(cos(PI * turn));
if (e == 0) n = n * cos(PI * (1.0 - turn)) + vec3(0.0, 0.0, sin(PI * (1.0 - turn)));
vec3 way = normalize(vec3(e == 1 ? 0.50 + 0.22 * sin(u * 0.6 - T * 0.45) : mix(0.78, -0.34, turn) + 0.12 * sin(u * 0.75 - T * 0.45),
-1.0, 0.18 * sin(u * 0.8 + T * 0.3) + (1.0 - side) * 0.55));
vec3 d = normalize(way * (0.30 + 0.5 * (1.0 - side)) - dir * (0.38 * side) + n * 0.80);
float len = (0.05 + 0.90 * smoothstep(0.15, 2.6, u)) * (0.86 + 0.16 * sin(u * 1.7 + fe) + 0.08 * sin(u * 4.3))
* (1.0 + 0.15 * jfGauss(inst, 1, 1)) * (1.0 - 0.25 * f) * (e == 1 ? 0.8 : 1.0);
if (jfRand(inst, 2, 1) < 0.035) len *= 0.45;
len = max(len, 0.01);
float bend = (1.0 + 0.30 * sin(u * 0.9)) * (1.0 + 0.14 * jfGauss(inst, 3, 1));
way = normalize(way + vec3(0.17 * jfGauss(inst, 4, 1), 0.0, 0.16 * jfGauss(inst, 5, 1)));
int stop = int(uv.x * float(NS) + 0.5);
float ds = len / float(NS), stiff = bend * ds / (0.30 + 0.70 * len);
for (int j = 0; j < stop; j++) {
float g = (float(j) + 0.5) / float(NS);
vec3 w = uSway * vec3((0.5 + side) * sin(x.y * 2.9 + u * 0.8 - T * 1.1 + float(k) * 0.02), 0.0, 0.35 * sin(x.y * 3.1 + x.x * 2.0 - T * 0.8));
d = normalize(d + (way + w * g) * (stiff * (0.7 + 2.6 * g)));
x += d * ds;
}
float g = uv.x, r = 0.0022 * (1.0 - 0.6 * g), s = jfScale(x.z), blur = jfBlur(x.z, uFocus, uAperture, pxSize());
float h = sqrt(r * r * s * s + blur * blur);
vec2 t = d.xy * s + jfProject(x) * d.z / (JF_DIST - x.z);
float tl = max(length(t), 0.02);
float acr = uv.y * 2.0 - 1.0;
pos = jfProject(x) + vec2(-t.y, t.x) / tl * (h * acr);
float dens = 0.35 + 1.92 * jfRand(inst, 6, 1) * jfRand(inst, 7, 1);
vF = vec4(g, acr, 2.40e-4 * (e == 1 ? 0.55 : 1.0) * dens / (tl * h), g * len * 70.0 + float(inst) * 3.7);
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/020-ctenophore/mesh-filament.vert",kind:"mesh-vert",params:[{kind:"float",name:"uSway",label:"sway",min:0,max:2,step:.01,def:1}],buffers:[]},Ka=Object.freeze(Object.defineProperty({__proto__:null,default:Va},Symbol.toStringTag,{value:"Module"})),Ja={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uLightAz, uLightEl;
uniform float uSkin;
uniform float uHaze;
in vec3 vP, vN, vQ;
in vec2 vPh;
void mainFragment(out vec4 light) {
vec3 n = normalize(vN), v = jfView(vP);
float nv = abs(dot(n, v)), ph = vPh.x;
vec2 dir = normalize(vQ.xy + 1e-6);
float fib = 0.75 + 0.25 * jfNoise(vec3(dir * 22.0, ph * 1.6), 5) + 0.20 * jfNoise(vec3(dir * 70.0, ph * 3.0), 6)
+ 0.16 * jfNoise(vec3(dir * 8.0, ph * 34.0), 7);
vec3 l0 = jfLamp(0, radians(uLightAz), radians(uLightEl)), l1 = jfLamp(1, radians(uLightAz), radians(uLightEl));
float lit = 0.30 + 0.70 * smoothstep(-0.7, 0.9, dot(n, l0)) + 0.30 * smoothstep(0.0, 1.0, dot(n, l1));
float limb = 0.30 + 1.5 * pow(1.0 - nv, 3.0);
const float T = 0.026;
float path = (nv - sqrt(max(nv * nv - 2.0 * T, 0.0))) / T;
vec3 wob = 0.018 * jfNoise(vQ * 9.0, 31) * vec3(1.0, -1.0, 0.0);
float glint = dot(n, v) > 0.0 ? 70.0 * pow(max(dot(normalize(n + wob), normalize(v + l0)), 0.0), 3500.0) : 0.0;
light.rgb = uSkin * 4.03e-3 * vPh.y * path * (fib * lit * limb + glint) * vec3(0.72, 0.86, 1.0);
float depth = gl_FrontFacing ? -vP.z : vP.z;
light.rgb += uHaze * 0.0185 * depth * vec3(0.62, 0.80, 1.0);
light.a = 0.0;
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/020-ctenophore/mesh-skin.frag",kind:"mesh-frag",params:[{kind:"float",name:"uSkin",label:"skin",min:0,max:3,step:.015,def:1},{kind:"float",name:"uHaze",label:"haze inside",min:0,max:3,step:.015,def:1}],buffers:[]},Qa=Object.freeze(Object.defineProperty({__proto__:null,default:Ja},Symbol.toStringTag,{value:"Module"})),$a={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uLightAz;
uniform float uLightEl;
out vec3 vP, vN, vQ;
out vec2 vPh;
void mainVertex(int inst, vec2 uv, out vec2 pos) {
JfBody b = jfBody(uTime);
float ph = mix(0.004, PI - 0.004, uv.y), th = TAU * uv.x;
vec3 p = jfSurf(ph, th, b.breath);
vec4 n = jfNormal(ph, th, b.breath);
vQ = p; vP = jfPos(b, p); vN = jfDir(b, n.xyz);
float k = jfScale(vP.z);
vPh = vec2(ph, sin(ph) / (n.w * k * k));
pos = jfProject(vP);
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/020-ctenophore/mesh-skin.vert",kind:"mesh-vert",params:[{kind:"float",name:"uLightAz",label:"lamp azimuth",min:-180,max:180,step:.5,def:138.5},{kind:"float",name:"uLightEl",label:"lamp height",min:-20,max:80,step:.5,def:21}],buffers:[]},Ya=Object.freeze(Object.defineProperty({__proto__:null,default:$a},Symbol.toStringTag,{value:"Module"})),Za={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uOrgans;
in vec3 vP, vN;
in vec4 vF;
flat in int vKind;
void mainFragment(out vec4 light) {
float f = vF.x, a = vF.y, nv = abs(dot(normalize(vN), jfView(vP)));
float w; vec3 c;
if (vKind == 0) {
float rib = pow(abs(sin(a)), 8.0);
float tex = 0.25 + 1.1 * pow(0.5 + 0.5 * jfNoise(vec3(cos(a) * 11.0, sin(a) * 11.0, f * 2.2), 3), 2.0);
float end = 1.0 - smoothstep(0.50, 1.0, f + 0.10 * jfNoise(vec3(cos(a) * 2.0, sin(a) * 2.0, f * 4.0), 5));
w = (0.62 * tex * (0.45 + 0.55 * smoothstep(0.0, 0.25, f)) + 0.28 * rib) * end;
c = vec3(1.0, 0.93, 0.84);
} else {
w = 0.40 * smoothstep(0.0, 0.3, f) * (0.6 + 0.6 * jfNoise(vec3(cos(a) * 5.0, sin(a) * 5.0, f * 3.0), 4));
c = vec3(0.95, 0.95, 1.0);
}
float t = min((0.004 + vF.w) / 0.03, 0.25), path = (nv - sqrt(max(nv * nv - 2.0 * t, 0.0))) / t;
light = vec4(uOrgans * vF.z * w * path * c, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/020-ctenophore/mesh-sleeve.frag",kind:"mesh-frag",params:[{kind:"float",name:"uOrgans",label:"organs",min:0,max:3,step:.015,def:1}],buffers:[]},eo=Object.freeze(Object.defineProperty({__proto__:null,default:Za},Symbol.toStringTag,{value:"Module"})),to={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uFocus, uAperture;
out vec3 vP, vN;
out vec4 vF;
flat out int vKind;
vec3 sleeve(int kind, float f, float a, float breath) {
if (kind == 0) {
float w = 0.10 + 0.33 * pow(sin(clamp(f * 1.02, 0.0, 1.0) * PI * 0.80 + 0.35), 1.2), tk = 0.075 + 0.06 * (1.0 - f);
float pl = 1.0 + 0.16 * sin(a * 17.0 + 2.5 * jfNoise(vec3(f * 3.0, cos(a), 1.0 + sin(a)), 2))
+ 0.10 * jfNoise(vec3(cos(a) * 6.0, sin(a) * 6.0, f * 7.0), 3);
return vec3(cos(a) * tk * pl, sin(a) * w * (1.0 + 0.06 * jfNoise(vec3(f * 8.0, sin(a) * 2.0, 4.0), 3)), -1.17 + 1.22 * f);
}
float sg = kind == 1 ? 1.0 : -1.0, u = 1.0 - f;
vec3 e = jfSurf(0.80, kind == 1 ? 0.0 : PI, breath);
vec3 p = vec3(sg * 0.44, 0.0, 0.02) * u * u + vec3(sg * 0.50, 0.0, 0.45) * 2.0 * u * f + e * f * f;
float q = (0.105 * u + 0.040) * (1.0 + 0.05 * jfNoise(vec3(cos(a) * 3.0, sin(a) * 3.0, f * 9.0), 4));
return p + q * vec3(cos(a) * 0.8, sin(a), -cos(a) * 0.45 * sg);
}
void mainVertex(int inst, vec2 uv, out vec2 pos) {
JfBody b = jfBody(uTime);
float f = uv.y, a = TAU * uv.x;
const float E = 0.006;
vec3 p = sleeve(inst, f, a, b.breath);
vec3 c = cross(sleeve(inst, f + E, a, b.breath) - sleeve(inst, f - E, a, b.breath),
sleeve(inst, f, a + E, b.breath) - sleeve(inst, f, a - E, b.breath)) / (4.0 * E * E);
float area = max(length(c), 1e-4);
vP = jfPos(b, p); vN = jfDir(b, c / area);
float k = jfScale(vP.z);
vF = vec4(f, a, (inst == 0 ? 1.988e-3 : 2.90e-4) / (area * k * k), jfBlur(vP.z, uFocus, uAperture, pxSize()) / k);
vKind = inst;
pos = jfProject(vP);
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/020-ctenophore/mesh-sleeve.vert",kind:"mesh-vert",params:[],buffers:[]},ao=Object.freeze(Object.defineProperty({__proto__:null,default:to},Symbol.toStringTag,{value:"Module"})),oo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uSnow;
in vec3 vS;
void mainFragment(out vec4 light) {
float d = dot(vS.xy, vS.xy);
light = vec4(uSnow * vS.z * 0.42 * (1.0 - smoothstep(0.55, 1.0, d)) * vec3(0.80, 0.90, 0.95), 0.0);
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/020-ctenophore/mesh-snow.frag",kind:"mesh-frag",params:[{kind:"float",name:"uSnow",label:"drifting matter",min:0,max:3,step:.015,def:1}],buffers:[]},ro=Object.freeze(Object.defineProperty({__proto__:null,default:oo},Symbol.toStringTag,{value:"Module"})),no={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uFocus, uAperture;
out vec3 vS;
void mainVertex(int i, vec2 uv, out vec2 pos) {
float z = -9.0 + 15.0 * jfRand(i, 0, 5), wide = (JF_DIST - z) * 0.62;
float asp = uFullRes.x / uFullRes.y, sx = max(asp, 1.0);
vec2 h = vec2(jfRand(i, 1, 5), fract(jfRand(i, 2, 5) - 0.03 * uTime / wide)) - 0.5;
vec3 p = vec3(h.x * wide * sx + 0.05 * sin(uTime * 0.3 + float(i)), h.y * wide * max(1.0 / asp, 1.0), z);
float b = 0.010 + 0.55 * pow(jfRand(i, 3, 5), 7.0), k = jfScale(z), r = (0.004 + 0.012 * pow(jfRand(i, 4, 5), 4.0)) * k * 1.6;
float c = jfBlur(z, uFocus, uAperture, pxSize()), rad = sqrt(r * r + c * c);
vec2 q = uv * 2.0 - 1.0;
pos = jfProject(p) + q * rad;
vS = vec3(q, 3.27e-6 * b / (rad * rad));
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/020-ctenophore/mesh-snow.vert",kind:"mesh-vert",params:[],buffers:[]},io=Object.freeze(Object.defineProperty({__proto__:null,default:no},Symbol.toStringTag,{value:"Module"})),co={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
uniform float uOrgans;
uniform float uThread;
in vec4 vF;
in vec3 vQ;
flat in int vId;
void mainFragment(out vec4 light) {
float f = vF.x, x = vF.y, w, g = uOrgans, across = jfChord(x);
vec3 c = vec3(1.0, 0.93, 0.86);
if (vId < 16) {
w = 0.55 * (0.35 + 0.9 * pow(0.5 + 0.5 * jfNoise(vec3(f * 46.0, float(vId / 2) * 5.0, float(vId % 2) * 6.0), 9), 2.0));
c = vec3(1.0, 0.90, 0.74);
} else if (vId < 24) w = 0.17 * (1.2 - 0.7 * f);
else if (vId < 26) { w = 0.55 * (0.45 + 0.55 * (0.5 + 0.5 * sin(f * 60.0)) + 0.35 * jfNoise(vec3(x * 1.2, f * 30.0, float(vId)), 9));
across = jfSoft(x); c = vec3(1.0, 0.52, 0.22); }
else if (vId < 28) { w = 0.34 * (0.66 + 0.24 * jfNoise(vec3(x * 2.5, f * 26.0, float(vId)), 7)); c = vec3(1.0, 0.66, 0.38); }
else if (vId < 30) {
float a = asin(clamp(x, -1.0, 1.0)), tw = f * 520.0, seen = vF.w * vF.w * (1.0 - smoothstep(0.4, 1.2, fwidth(f) * 520.0));
float s = 0.5 * (pow(0.5 + 0.5 * sin(a + tw), 3.0) + pow(0.5 + 0.5 * sin(PI - a + tw), 3.0));
float root = 1.0 - smoothstep(0.0, 0.10, f);
w = (0.55 + 0.75 * mix(0.3125, s, seen)) * (1.0 + 1.6 * root); g = uThread;
c = vec3(1.0, 0.93 - 0.12 * root, 0.86 - 0.30 * root);
} else { float q = 2.0 * f - 1.0; w = 1.6 * exp(-3.0 * q * q) * (1.0 - q * q); across = jfSoft(x); c = vec3(1.0, 0.95, 0.85); }
if (vId < 28) w *= smoothstep(0.0, 0.05, f) * smoothstep(0.0, vId < 16 ? 0.12 : 0.05, 1.0 - f);
light = vec4(g * vF.z * w * across * c, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/020-ctenophore/mesh-tube.frag",kind:"mesh-frag",params:[{kind:"float",name:"uThread",label:"tentacles",min:0,max:3,step:.015,def:1}],buffers:[]},lo=Object.freeze(Object.defineProperty({__proto__:null,default:co},Symbol.toStringTag,{value:"Module"})),so={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float JF_DIST = 9.0, JF_HALF = 2.15;
struct JfBody { vec3 c, x, y, z; float breath; };
JfBody jfBody(float t) {
float tl = 0.60 + 0.03 * sin(t * 0.5), tp = 0.36, q = -0.30 + 0.12 * sin(t * 0.45);
JfBody b;
b.z = normalize(vec3(sin(tl), cos(tl) * cos(tp), sin(tp) * cos(tl)));
vec3 x = normalize(cross(vec3(0.25, 0.0, 1.0), b.z)), y = cross(b.z, x);
b.x = cos(q) * x + sin(q) * y;
b.y = cross(b.z, b.x);
b.c = vec3(0.40, 0.42 + 0.03 * sin(t * 0.7), 0.0);
b.breath = 0.018 * sin(t * 1.1);
return b;
}
vec3 jfDir(JfBody b, vec3 v) { return b.x * v.x + b.y * v.y + b.z * v.z; }
vec3 jfPos(JfBody b, vec3 p) { return b.c + jfDir(b, p); }
float jfScale(float z) { return JF_DIST / (JF_DIST - z) / (2.0 * JF_HALF); }
vec2 jfProject(vec3 p) { return p.xy * jfScale(p.z); }
vec3 jfView(vec3 p) { return normalize(vec3(0.0, 0.0, JF_DIST) - p); }
float jfBlur(float z, float focus, float aperture, float px) {
float c = abs(z - focus) * aperture * 0.5 * JF_DIST / (JF_DIST - z);
return sqrt(c * c + 0.36 * px * px);
}
float jfRow(int k) { return 0.40 + float(k / 2) * 1.57 + float(k % 2) * 0.77; }
vec3 jfSurf(float ph, float th, float breath) {
float sp = max(sin(ph), 0.0), ridge = 0.0;
for (int k = 0; k < 8; k++) {
float d = th - jfRow(k);
d -= TAU * floor(d / TAU + 0.5);
ridge += exp(-34.0 * d * d);
}
float r = pow(sp, 0.9) * (1.0 + 0.05 * cos(ph)) * (1.0 + breath * sp);
r *= 1.0 + 0.040 * (ridge - 0.35) * smoothstep(0.15, 0.8, ph) * (1.0 - smoothstep(2.2, 2.95, ph));
r *= 1.0 + 0.035 * cos(2.0 * th);
float z = 1.14 * cos(ph) - 0.10 * exp(-16.0 * ph * ph);
float q = max(ph - 2.7, 0.0) / 0.4416;
z -= 0.07 * q * q * (3.0 - 2.0 * q);
r += 0.05 * sin(q * PI);
return vec3(r * cos(th), r * sin(th), z);
}
vec4 jfNormal(float ph, float th, float breath) {
const float E = 0.004;
vec3 c = cross(jfSurf(ph + E, th, breath) - jfSurf(ph - E, th, breath),
jfSurf(ph, th + E, breath) - jfSurf(ph, th - E, breath)) / (4.0 * E * E);
float a = max(length(c), 1e-6);
c /= a;
return vec4(dot(c, jfSurf(ph, th, breath)) < 0.0 ? -c : c, a);
}
float jfHash(ivec3 p, int s) { return hashUnit(hashU33(uvec3(p) + uint(s) * 7919u).x); }
float jfNoise(vec3 p, int s) {
ivec3 i = ivec3(floor(p));
vec3 f = quintic(p - floor(p));
vec4 a = vec4(jfHash(i, s), jfHash(i + ivec3(1, 0, 0), s), jfHash(i + ivec3(0, 1, 0), s), jfHash(i + ivec3(1, 1, 0), s));
vec4 b = vec4(jfHash(i + ivec3(0, 0, 1), s), jfHash(i + ivec3(1, 0, 1), s), jfHash(i + ivec3(0, 1, 1), s), jfHash(i + 1, s));
vec4 c = mix(a, b, f.z);
return 2.0 * mix(mix(c.x, c.y, f.x), mix(c.z, c.w, f.x), f.y) - 1.0;
}
float jfRand(int i, int lane, int seed) { return hashUnit(hashU33(uvec3(i, lane, seed)).x); }
float jfGauss(int i, int lane, int seed) {
return sqrt(-2.0 * log(jfRand(i, lane, seed) + 1e-6)) * cos(TAU * jfRand(i, lane + 64, seed));
}
vec3 jfLamp(int i, float az, float el) {
if (i == 0) return vec3(cos(el) * vec2(cos(az), sin(az)), sin(el));
vec3 l = i == 1 ? vec3(0.803, 0.351, 0.482) : vec3(-0.254, -0.863, 0.457);
float d = az - 2.4169;
return vec3(cos(d) * l.x - sin(d) * l.y, sin(d) * l.x + cos(d) * l.y, l.z);
}
float jfLampPower(int i) { return i == 0 ? 1.0 : i == 1 ? 0.75 : 0.55; }
vec3 jfLine(float nm) {
if (nm < 370.0 || nm > 740.0) return vec3(0.0);
vec3 s = optXyzToLinearSrgb(optWavelengthToXyz(nm));
float m = min(s.x, min(s.y, s.z)), y = dot(s, vec3(0.2126, 0.7152, 0.0722));
if (y <= 0.0) return vec3(0.0);
if (m < 0.0) s = mix(vec3(y), s, 1.0 - 0.35 * (1.0 - y / (y - m)));
return max(s, 0.0);
}
float jfSoft(float x) { float q = max(1.0 - x * x, 0.0); return 1.09375 * q * q * q; }
float jfChord(float x) { return 2.0 / PI * sqrt(max(1.0 - x * x, 0.0)); }
const vec3 JF_LEFT[9] = vec3[9](vec3(0.0), vec3(-0.46, 1.56, 0.45), vec3(-1.14, 1.20, 0.70), vec3(-1.50, 0.44, 0.80),
vec3(-1.36, -0.36, 0.72), vec3(-0.86, -0.98, 0.66), vec3(-0.10, -1.34, 0.72), vec3(0.66, -1.90, 0.8), vec3(1.3, -2.7, 0.8));
const vec3 JF_RIGHT[9] = vec3[9](vec3(0.0), vec3(1.84, 0.44, -0.25), vec3(1.88, -0.18, -0.6), vec3(1.56, -0.82, -0.9),
vec3(1.26, -1.44, -1.2), vec3(1.34, -2.1, -1.5), vec3(1.7, -2.8, -1.5), vec3(2.1, -3.4, -1.5), vec3(2.4, -4.0, -1.5));
struct JfSpine { vec3 pore, pre; int side; };
JfSpine jfSpine(JfBody b, int side) {
vec3 a = jfPos(b, jfSurf(0.80, 0.0, b.breath)), c = jfPos(b, jfSurf(0.80, PI, b.breath));
bool first = (side == 1) == (a.x > c.x);
JfSpine s;
s.side = side;
s.pore = first ? a : c;
s.pre = s.pore + 2.2 * (jfPos(b, vec3(first ? 0.47 : -0.47, 0.0, 0.42)) - s.pore);
return s;
}
vec3 jfKnot(JfSpine s, int i) {
if (i < 0) return s.pre;
if (i == 0) return s.pore;
if (i > 8) return s.side == 0 ? 2.0 * JF_LEFT[8] - JF_LEFT[7] : 2.0 * JF_RIGHT[8] - JF_RIGHT[7];
return s.side == 0 ? JF_LEFT[i] : JF_RIGHT[i];
}
vec3 jfSpineAt(JfSpine s, float u, float t) {
int k = clamp(int(floor(u)), 0, 7);
float q = u - float(k), e = float(s.side);
vec3 a = jfKnot(s, k - 1), b = jfKnot(s, k), c = jfKnot(s, k + 1), d = jfKnot(s, k + 2);
vec3 r = 0.5 * (2.0 * b + (c - a) * q + (2.0 * a - 5.0 * b + 4.0 * c - d) * q * q + (3.0 * b - a + d - 3.0 * c) * q * q * q);
float g = smoothstep(0.0, 1.5, u);
return r + g * vec3(0.07 * sin(u * 1.1 - t * 0.8 + e * 2.0), 0.06 * sin(u * 0.9 - t * 0.7 + 1.0 + e), 0.10 * sin(u * 0.7 - t * 0.5));
}
uniform float uFocus, uAperture;
out vec4 vF;
out vec3 vQ;
flat out int vId;
vec4 tube(int i, float f, JfBody b, JfSpine sp) {
if (i < 16) {
int k = i / 2; float sg = i % 2 == 0 ? -1.0 : 1.0, ph = 0.22 + 2.35 * f;
float w = 0.085 * smoothstep(-0.05, 0.25, f) * (1.0 - smoothstep(0.7, 1.05, f));
vec3 p = jfSurf(ph, jfRow(k) + sg * w / max(sin(ph), 0.2), b.breath) * (0.972 + 0.006 * jfNoise(vec3(f * 9.0, float(k) * 3.0, sg), 8));
return vec4(jfPos(b, p), 0.0125);
}
if (i < 24) {
int k = i - 16; float th = jfRow(k), u = 1.0 - f, sx = cos(th) > 0.0 ? 1.0 : -1.0, sy = sin(th) > 0.0 ? 1.0 : -1.0, kk = float(k) * 7.0;
vec3 p = vec3(sx * 0.09, 0.0, 0.10) * u * u + vec3(sx * 0.30, sy * 0.16, 0.16) * 2.0 * u * f + jfSurf(1.45, th, b.breath) * 0.955 * f * f;
float g = 4.0 * f * u;
p.z += 0.16 * sin(f * PI) + 0.035 * jfNoise(vec3(f * 5.0, kk, 1.0), 14) * g;
p.y += 0.09 * sin(f * PI) * sy + 0.05 * jfNoise(vec3(f * 4.0, kk, 5.0), 15) * g;
return vec4(jfPos(b, p), 0.017 * (1.0 - 0.4 * f));
}
if (i < 26) {
float sg = i == 24 ? -1.0 : 1.0, q = 0.30 + 0.55 * f;
vec3 p = vec3(sg * 0.035 + 0.012 * jfNoise(vec3(f * 14.0, sg, 2.0), 5), sg * (0.15 - 0.10 * f) + 0.018 * jfNoise(vec3(f * 17.0, sg, 8.0), 5), -0.97 + 1.22 * q);
return vec4(jfPos(b, p), 0.034);
}
if (i < 28) {
float sg = i == 26 ? -1.0 : 1.0;
float w = 0.062 * pow(sin(clamp(0.06 + f * 0.92, 0.0, 1.0) * PI), 0.7) * (1.0 + 0.10 * jfNoise(vec3(2.0, sg, f * 14.0), 6));
return vec4(jfPos(b, vec3(sg * (0.36 + 0.07 * sin(f * 3.0) + 0.05 * f), 0.0, -0.12 + 0.50 * f)), w);
}
if (i < 30) return vec4(jfSpineAt(sp, 8.0 * f, uTime), 0.0075 * (1.0 - 0.35 * f) * (1.0 + 0.10 * jfNoise(vec3(f * 300.0, float(i), 2.0), 5)));
vec3 o = jfSurf(0.0, 0.0, b.breath) + vec3(0.0, 0.0, -0.03);
return vec4(jfPos(b, o) + vec3(0.06 * (f - 0.5), 0.0, 0.0), 0.030);
}
void mainVertex(int i, vec2 uv, out vec2 pos) {
JfBody b = jfBody(uTime);
JfSpine sp = jfSpine(b, i == 29 ? 1 : 0);
float f = uv.x, x = uv.y * 2.0 - 1.0;
const float E = 0.0016;
vec4 p = tube(i, f, b, sp), p1 = tube(i, f + E, b, sp), p0 = tube(i, f - E, b, sp);
vec2 c = jfProject(p.xyz), d = (jfProject(p1.xyz) - jfProject(p0.xyz)) / (2.0 * E);
float per = max(length(d), 1e-5), k = jfScale(p.z), blur = jfBlur(p.z, uFocus, uAperture, pxSize());
float h = sqrt(p.w * p.w * k * k + blur * blur);
pos = c + vec2(-d.y, d.x) / per * (h * x);
float m = i < 16 ? 4.34e-4 : i < 24 ? 2.82e-4 : i < 26 ? 1.30e-3 : i < 28 ? 2.78e-3 : i < 30 ? 3.83e-3 : 1.1e-4;
vF = vec4(f, x, m / (per * h), p.w * k / h);
vQ = p.xyz;
vId = i;
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/020-ctenophore/mesh-tube.vert",kind:"mesh-vert",params:[],buffers:[]},uo=Object.freeze(Object.defineProperty({__proto__:null,default:so},Symbol.toStringTag,{value:"Module"})),fo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optErfcx(float y) {
if (y < 1.5) {
float t = 1.0 / (1.0 + 0.3275911 * y);
return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741
+ t * (-1.453152027 + t * 1.061405429))));
}
float f = y;
for (int k = 12; k >= 1; --k) f = y + 0.5 * float(k) / f;
return 0.5641895835477563 / f;
}
float optChapman(float X, float cosChi) {
float k = sqrt(1.5707963267948966 * X);
float y = sqrt(0.5 * X) * cosChi;
if (y >= 0.0) return k * optErfcx(y);
float y2 = min(y * y, 80.0);
return k * (2.0 * exp(y2) - optErfcx(-y));
}
float optColumn(float alt, float cosZen, float H, float R) {
float r = R + alt;
float sinZen2 = max(1.0 - cosZen * cosZen, 0.0);
if (cosZen < 0.0 && r * r * sinZen2 <= R * R) return 1.0e30;
return H * exp(-alt / H) * optChapman(r / H, cosZen);
}
float optPhaseRayleigh(float cosTheta) {
return 0.05968310365946075 * (1.0 + cosTheta * cosTheta);
}
float optPhaseCornetteShanks(float cosTheta, float g) {
float g2 = g * g;
float d = 1.0 + g2 - 2.0 * g * cosTheta;
return 0.11936620731892151 * (1.0 - g2) * (1.0 + cosTheta * cosTheta)
/ ((2.0 + g2) * d * sqrt(d));
}
float optSlabSingleScatter(float muS, float muV, float tau) {
muS = max(muS, 1.0e-4);
muV = max(muV, 1.0e-4);
float y = abs(tau * (1.0 / muV - 1.0 / muS));
float g = y < 1.0e-3 ? 1.0 - 0.5 * y + y * y / 6.0 : (1.0 - exp(-y)) / y;
return tau / muV * exp(-tau / max(muS, muV)) * g;
}
const float AIR_R = 6360.0e3;
const float AIR_TOP = 100.0e3;
const vec3 AIR_RAY = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float AIR_MIE = 6.0e-6;
const vec3 AIR_OZONE = vec3(0.65e-6, 1.88e-6, 0.085e-6);
vec3 sunAt(float hour) {
float a = (hour - 12.0) * PI / 12.0, lat = radians(30.0);
return vec3(-sin(lat) * cos(a), sin(a), cos(lat) * cos(a));
}
float dayAt(vec3 sun) { return smoothstep(0.0, 0.55, sun.z); }
vec3 airOut(float alt, float c, float ozone) {
float s = (AIR_R + alt) / (AIR_R + 25.0e3);
float o3 = alt < 25.0e3 ? 15.0e3 / sqrt(max(1.0 - s * s * (1.0 - c * c), 0.004)) : 0.0;
vec3 t = AIR_RAY * optColumn(alt, c, 8.0e3, AIR_R) + 1.1 * AIR_MIE * optColumn(alt, c, 1.2e3, AIR_R) + ozone * AIR_OZONE * o3;
return exp(-min(t, vec3(60.0)));
}
float ozoneAt(vec3 sun) { return mix(2.4, 1.5, dayAt(sun)); }
vec3 sunlight(vec3 sun) { return airOut(2.0, max(sun.z, 0.012), ozoneAt(sun)) * smoothstep(-0.03, 0.03, sun.z); }
float iris(vec3 sun) { return mix(3.6, 0.88, pow(sat(sun.z / 0.62), 0.34)); }
uniform float uHour;
vec3 air(vec3 d, vec3 sun) {
float mu = dot(d, sun), oz = ozoneAt(sun);
float b = AIR_R * d.z, T = -b + sqrt(b * b + AIR_TOP * (2.0 * AIR_R + AIR_TOP));
vec3 col = vec3(0.0), od = vec3(0.0);
const int N = 28;
for (int i = 0; i < N; ++i) {
float a = float(i) / float(N), e = float(i + 1) / float(N), t = T * (a * a + e * e) * 0.5, ds = T * (e * e - a * a);
vec3 p = vec3(0.0, 0.0, AIR_R) + d * t;
float r = length(p), alt = r - AIR_R, R = exp(-alt / 8.0e3) * ds, M = exp(-alt / 1.2e3) * ds;
vec3 step = AIR_RAY * R + 1.1 * AIR_MIE * M + oz * AIR_OZONE * max(0.0, 1.0 - abs(alt - 25.0e3) / 15.0e3) * ds;
col += exp(-od - 0.5 * step) * airOut(alt, dot(p, sun) / r, oz)
* (AIR_RAY * R * optPhaseRayleigh(mu) + AIR_MIE * M * optPhaseCornetteShanks(mu, 0.78));
od += step;
}
return col * 20.0;
}
void mainImage(out vec4 o, in vec2 p) {
vec2 q = p / uFullRes * 2.0 - 1.0;
float r = length(q), th = min(r, 1.0) * HALF_PI;
o = vec4(air(vec3(q / max(r, 1.0e-6) * sin(th), cos(th)), sunAt(uHour)), 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-air.frag",kind:"buffer",params:[{kind:"float",name:"uHour",label:"time of day",min:6,max:18.2,step:.05,def:15}],buffers:[]},vo=Object.freeze(Object.defineProperty({__proto__:null,default:fo},Symbol.toStringTag,{value:"Module"})),po={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uSea;
uniform sampler2D uShafts;
uniform float uHour;
uniform float uMurk;
uniform float uHaze;
uniform float uShaft;
float optErfcx(float y) {
if (y < 1.5) {
float t = 1.0 / (1.0 + 0.3275911 * y);
return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741
+ t * (-1.453152027 + t * 1.061405429))));
}
float f = y;
for (int k = 12; k >= 1; --k) f = y + 0.5 * float(k) / f;
return 0.5641895835477563 / f;
}
float optChapman(float X, float cosChi) {
float k = sqrt(1.5707963267948966 * X);
float y = sqrt(0.5 * X) * cosChi;
if (y >= 0.0) return k * optErfcx(y);
float y2 = min(y * y, 80.0);
return k * (2.0 * exp(y2) - optErfcx(-y));
}
float optColumn(float alt, float cosZen, float H, float R) {
float r = R + alt;
float sinZen2 = max(1.0 - cosZen * cosZen, 0.0);
if (cosZen < 0.0 && r * r * sinZen2 <= R * R) return 1.0e30;
return H * exp(-alt / H) * optChapman(r / H, cosZen);
}
float optPhaseRayleigh(float cosTheta) {
return 0.05968310365946075 * (1.0 + cosTheta * cosTheta);
}
float optPhaseCornetteShanks(float cosTheta, float g) {
float g2 = g * g;
float d = 1.0 + g2 - 2.0 * g * cosTheta;
return 0.11936620731892151 * (1.0 - g2) * (1.0 + cosTheta * cosTheta)
/ ((2.0 + g2) * d * sqrt(d));
}
float optSlabSingleScatter(float muS, float muV, float tau) {
muS = max(muS, 1.0e-4);
muV = max(muV, 1.0e-4);
float y = abs(tau * (1.0 / muV - 1.0 / muS));
float g = y < 1.0e-3 ? 1.0 - 0.5 * y + y * y / 6.0 : (1.0 - exp(-y)) / y;
return tau / muV * exp(-tau / max(muS, muV)) * g;
}
const float AIR_R = 6360.0e3;
const float AIR_TOP = 100.0e3;
const vec3 AIR_RAY = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float AIR_MIE = 6.0e-6;
const vec3 AIR_OZONE = vec3(0.65e-6, 1.88e-6, 0.085e-6);
vec3 sunAt(float hour) {
float a = (hour - 12.0) * PI / 12.0, lat = radians(30.0);
return vec3(-sin(lat) * cos(a), sin(a), cos(lat) * cos(a));
}
float dayAt(vec3 sun) { return smoothstep(0.0, 0.55, sun.z); }
vec3 airOut(float alt, float c, float ozone) {
float s = (AIR_R + alt) / (AIR_R + 25.0e3);
float o3 = alt < 25.0e3 ? 15.0e3 / sqrt(max(1.0 - s * s * (1.0 - c * c), 0.004)) : 0.0;
vec3 t = AIR_RAY * optColumn(alt, c, 8.0e3, AIR_R) + 1.1 * AIR_MIE * optColumn(alt, c, 1.2e3, AIR_R) + ozone * AIR_OZONE * o3;
return exp(-min(t, vec3(60.0)));
}
float ozoneAt(vec3 sun) { return mix(2.4, 1.5, dayAt(sun)); }
vec3 sunlight(vec3 sun) { return airOut(2.0, max(sun.z, 0.012), ozoneAt(sun)) * smoothstep(-0.03, 0.03, sun.z); }
float iris(vec3 sun) { return mix(3.6, 0.88, pow(sat(sun.z / 0.62), 0.34)); }
const float BEAM_REACH = 2.2;
vec2 beamUv(vec3 d) { return safeNorm(d.xy) * min(acos(clamp(d.z, -1.0, 1.0)) / BEAM_REACH, 0.998) * 0.5 + 0.5; }
vec3 beamDir(vec2 uv) {
vec2 q = uv * 2.0 - 1.0;
float r = length(q), th = r * BEAM_REACH;
return vec3(q / max(r, 1.0e-6) * sin(th), cos(th));
}
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float WATER_IOR = 1.336;
float sq(float x) { return x * x; }
float waterDay(vec3 sun) { return smoothstep(0.10, 0.60, sun.z); }
vec3 waterAbsorb(vec3 sun) { return vec3(0.30, 0.075, 0.045) * uMurk * mix(0.16, 1.0, waterDay(sun)); }
vec3 waterScatter(vec3 sun) { return mix(vec3(0.0088, 0.0058, 0.0044), vec3(0.0065, 0.0155, 0.0245), waterDay(sun)) * uHaze; }
vec3 sunInWater(vec3 sun) {
vec3 into;
optRefract(-normalize(vec3(sun.xy, max(sun.z, 0.02))), vec3(0.0, 0.0, 1.0), 1.0 / WATER_IOR, into);
return normalize(into);
}
float beamGain(vec3 d, vec3 into, vec3 sun) {
float c = dot(d, -into);
return (0.0796 * 0.4375 / pow(1.5625 - 1.5 * c, 1.5) + 0.006) * 14.0 * uShaft * mix(0.5, 1.0, dayAt(sun));
}
const float LEVEL_L = 24.0;
vec4 levelAt(sampler2D map, int k, vec2 x) {
int n = textureSize(map, 0).x / 4;
vec2 p = x / LEVEL_L * float(n) - 0.5, f = fract(p);
ivec2 at = ivec2(k % 4, k / 4) * n, a = ivec2(floor(p)) & (n - 1), b = (a + 1) & (n - 1);
return mix(mix(texelFetch(map, at + a, 0), texelFetch(map, at + ivec2(b.x, a.y), 0), f.x),
mix(texelFetch(map, at + ivec2(a.x, b.y), 0), texelFetch(map, at + b, 0), f.x), f.y);
}
uniform float uDepth;
float shaftAt(vec3 p, vec2 lean) {
float D = clamp(-p.z, 0.5, 15.4) - 0.5;
int k = int(D);
vec2 x = p.xy + lean * p.z;
vec2 s = levelAt(uShafts, k, x).xy;
return mix(s.x, s.y, fract(D));
}
void mainImage(out vec4 o, in vec2 p) {
vec2 uv = p / uFullRes;
o = vec4(0.0);
if (length(uv * 2.0 - 1.0) > 1.02 || uShaft <= 0.0) return;
vec3 d = beamDir(uv), eye = vec3(0.0, 0.0, -uDepth);
vec3 sun = sunAt(uHour), into = sunInWater(sun);
vec3 scatter = waterScatter(sun), ext = waterAbsorb(sun) + scatter;
float path = 22.0;
if (d.z > 0.02) {
float t = uDepth / d.z;
for (int k = 0; k < 4; ++k) t = mix(t, (uDepth + paBilinear(uSea, (eye.xy + d.xy * t) / LEVEL_L).x) / d.z, 0.7);
path = min(t, path);
}
const int N = 56;
float ds = path / float(N);
vec3 sum = vec3(0.0);
for (int k = 0; k < N; ++k) {
float w = (float(k) + 0.5) * ds;
vec3 at = eye + d * w;
sum += exp(-ext * (w + max(-at.z, 0.0) / -into.z)) * pow(shaftAt(at, into.xy / -into.z), 1.6);
}
o = vec4(sum * ds * sunlight(sun) * scatter * beamGain(d, into, sun), 1.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-beams.frag",kind:"buffer",params:[{kind:"float",name:"uHour",label:"time of day",min:6,max:18.2,step:.05,def:15},{kind:"float",name:"uMurk",label:"absorption",min:0,max:2,step:.01,def:.58},{kind:"float",name:"uHaze",label:"haze",min:0,max:2.5,step:.0125,def:.5},{kind:"float",name:"uShaft",label:"light shafts",min:0,max:3,step:.015,def:1.3},{kind:"float",name:"uDepth",label:"depth (m)",min:1.5,max:9,step:.0375,def:4.6}],buffers:[{name:"uSea",pass:"sea",label:"sea"},{name:"uShafts",pass:"shafts",label:"shafts"}]},mo=Object.freeze(Object.defineProperty({__proto__:null,default:po},Symbol.toStringTag,{value:"Module"})),xo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
const float NZ_GRAD_SCALE = 1.4142135;
vec2 nzGradVec(vec2 lattice) {
float a = hash21(lattice) * TAU;
return vec2(cos(a), sin(a));
}
vec2 nzGradVecS(vec2 lattice, int seed) {
float a = hash21s(lattice, seed) * TAU;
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
float nzGrad21s(vec2 p, int seed) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float va = dot(nzGradVecS(i + vec2(0.0, 0.0), seed), f - vec2(0.0, 0.0));
float vb = dot(nzGradVecS(i + vec2(1.0, 0.0), seed), f - vec2(1.0, 0.0));
float vc = dot(nzGradVecS(i + vec2(0.0, 1.0), seed), f - vec2(0.0, 1.0));
float vd = dot(nzGradVecS(i + vec2(1.0, 1.0), seed), f - vec2(1.0, 1.0));
return NZ_GRAD_SCALE * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
float nzValue21(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float a = hash21(i + vec2(0.0, 0.0));
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float nzValue31(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = quintic(f);
float a = mix(mix(hash31(i + vec3(0, 0, 0)), hash31(i + vec3(1, 0, 0)), u.x),
mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), u.x), u.y);
float b = mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), u.x),
mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), u.x), u.y);
return mix(a, b, u.z);
}
float nzValue21s(vec2 p) { return nzValue21(p) * 2.0 - 1.0; }
float nzValue31s(vec3 p) { return nzValue31(p) * 2.0 - 1.0; }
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
float nzFbm21s(vec2 p, int octaves, float lacunarity, float gain, int seed) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * nzGrad21s(p, seed + i);
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
}
float nzRidged21(vec2 p, int octaves, float lacunarity, float gain) {
mat2 rot = rot2(NZ_FBM_ROT);
float sum = 0.0;
float amp = 1.0;
float norm = 0.0;
for (int i = 0; i < octaves; ++i) {
sum += amp * (1.0 - abs(nzGrad21(p)));
norm += amp;
p = rot * p * lacunarity;
amp *= gain;
}
return sum / max(norm, EPS);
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
uniform float uCloud;
void mainImage(out vec4 o, in vec2 p) {
vec2 q = (p / uFullRes - 0.5) * 16.0;
int s = uSeed;
vec2 w = vec2(nzFbm21s(q * 0.16, 4, 2.0, 0.45, s + 3), nzFbm21s(q * 0.16 + 31.0, 4, 2.0, 0.45, s + 4)) * 1.9
+ vec2(nzFbm21s(q * 1.3, 4, 2.0, 0.5, s + 5), nzFbm21s(q * 1.3 + 17.0, 4, 2.0, 0.5, s + 6)) * 0.12;
vec2 r = mat2(0.878, -0.479, 0.479, 0.878) * q;
float big = nzFbm21s(q * 0.17 + 5.0, 5, 2.0, 0.55, s) * 3.6;
float f1 = nzFbm21s(r * vec2(0.13, 0.55) + w, 7, 2.0, 0.72, s + 2) * 2.7;
float f2 = nzFbm21s(r * vec2(1.2, 2.9) + w * 2.0, 6, 2.0, 0.8, s + 7) * 2.4;
float d = max(0.75 * big + 0.65 * f1 + 0.22 * f2 + (uCloud - 0.5) * 3.0, 0.0);
o = vec4(1.0 - exp(-0.8 * pow(d, 1.3)), 0.0, 0.0, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-deck.frag",kind:"buffer",params:[{kind:"float",name:"uCloud",label:"cloud",min:0,max:1,step:.005,def:.47}],buffers:[]},ho=Object.freeze(Object.defineProperty({__proto__:null,default:xo},Symbol.toStringTag,{value:"Module"})),bo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uWaves;
const float SEA_L = 24.0;
const int SEA_N = 88;
const float SEA_CHOP = 0.8;
vec4 seaWave(int i) { return texelFetch(uWaves, ivec2(i % 16, i / 16), 0); }
struct Sea { float h; vec2 move; vec2 grad; mat2 jac; };
Sea seaAt(vec2 u) {
Sea s = Sea(0.0, vec2(0.0), vec2(0.0), mat2(1.0));
for (int i = 0; i < SEA_N; ++i) {
vec4 w = seaWave(i);
float th = dot(w.xy, u) + w.w, c = w.z * cos(th), n = w.z * sin(th);
vec2 d = w.xy / length(w.xy);
s.h += c;
s.move -= SEA_CHOP * n * d;
s.grad -= n * w.xy;
s.jac -= SEA_CHOP * c * outerProduct(d, w.xy);
}
return s;
}
void mainImage(out vec4 o, in vec2 p) {
ivec2 cell = ivec2(p / uFullRes * 4.0);
vec2 u = fract(p / uFullRes * 4.0) * SEA_L;
float D = float(cell.x + 4 * cell.y) + 0.5;
float cut = TAU / (0.24 + 0.075 * D);
o = vec4(0.0);
for (int i = 0; i < SEA_N; ++i) {
vec4 w = seaWave(i);
float k2 = dot(w.xy, w.xy);
if (k2 > 9.0 * cut * cut) break;
float a = w.z * exp(-k2 / (cut * cut)), th = dot(w.xy, u) + w.w;
o.xyz += a * vec3(-sin(th) * w.xy, cos(th) * k2);
}
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-lens.frag",kind:"buffer",params:[],buffers:[{name:"uWaves",pass:"waves",label:"waves"}]},yo=Object.freeze(Object.defineProperty({__proto__:null,default:bo},Symbol.toStringTag,{value:"Module"})),go={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform float uDepth;
float swum(float t, float pace) { return pace * (t - 0.75 * cos(0.83 * t) - 0.15 * cos(2.1 * t + 1.0)); }
float now(float turn, float w) { return exp(-pow((fract(turn) - 0.5) / w, 2.0)); }
vec3 way(float a, bool second) {
return second
? vec3(-0.1 + 1.8 * cos(-a + 2.0), 0.95 + 1.3 * sin(-a + 2.0) + 0.4 * sin(0.6 * a), 3.0 + 0.3 * sin(0.7 * a))
: vec3(1.15 * cos(a) + 0.35 * sin(0.62 * a + 1.0), 0.65 + 0.9 * sin(a + 0.35) + 0.25 * cos(0.8 * a), 2.0 + 0.4 * sin(0.53 * a));
}
const int FIRST = 34;
vec3 fishAt(int i, float t) {
bool second = i >= FIRST;
vec3 r = hash33(vec3(float(i), 21.0, float(uSeed))), q = hash33(vec3(float(i), 22.0, float(uSeed)));
float late = 3.2 * q.y * q.y - 0.75 * now(t / (6.0 + 5.0 * q.x) + q.z, 0.05);
vec3 off = (r - 0.5) * (second ? vec3(1.3, 1.3, 0.5) : vec3(1.25, 1.25, 0.8));
off *= 0.92 + 0.22 * sin(0.9 * t + 3.0 * q.y) + 0.95 * now((t - 0.25 * q.x) / (second ? 17.0 : 13.0) + (second ? 0.2 : 0.55), 0.055);
off += 0.06 * sin(vec3(1.5, 1.3, 1.1) * t * (0.8 + 0.4 * q.x) + TAU * q);
return way(swum(t - late, second ? 0.36 : 0.31), second) + off;
}
void mainImage(out vec4 o, in vec2 p) {
int me = int(p.x) + 16 * int(p.y);
float seed = float(uSeed);
if (me < 192) {
int i = me % 96;
float t = uTime + 11.0;
bool second = i >= FIRST;
vec3 a = fishAt(i, t), v = fishAt(i, t + 0.04) - fishAt(i, t - 0.04);
float k = hash21(vec2(float(i), 23.0 + seed)), size = second ? mix(0.11, 0.17, k) : mix(0.18, 0.30, k);
v.z *= 0.6;
o = me < 96 ? vec4(a, size) : vec4(normalize(v), TAU * (k * 7.0 + 7.5 * swum(t, 0.31) * (second ? 1.4 : 1.0) + 0.7 * t));
return;
}
int i = me - 192;
vec3 r = hash33(vec3(float(i), 3.0, seed)), r2 = hash33(vec3(float(i), 9.0, seed));
float who = float(i % 5);
vec2 at = who < 2.0 ? vec2(-0.95, 0.5) + 0.22 * (r.xy - 0.5)
: who < 3.0 ? vec2(1.25, 1.7) + 0.35 * (r.xy - 0.5) : 4.2 * (r.xy - 0.5) + vec2(0.0, 0.8);
float size = mix(0.008, 0.034, r2.x * r2.x * r2.x), up = 0.34 + 4.0 * size;
float z = mix(0.35, uDepth, fract(r.z + uTime * up / uDepth));
at += 0.04 * vec2(sin(z * 7.0 + TAU * r2.y), cos(z * 6.1 + TAU * r2.z)) + 0.05 * z * (r2.yz - 0.5);
o = vec4(at, z, size);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-life.frag",kind:"buffer",params:[{kind:"float",name:"uDepth",label:"depth (m)",min:1.5,max:9,step:.0375,def:4.6}],buffers:[]},So=Object.freeze(Object.defineProperty({__proto__:null,default:go},Symbol.toStringTag,{value:"Module"})),zo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uWaves;
const float SEA_L = 24.0;
const int SEA_N = 88;
const float SEA_CHOP = 0.8;
vec4 seaWave(int i) { return texelFetch(uWaves, ivec2(i % 16, i / 16), 0); }
struct Sea { float h; vec2 move; vec2 grad; mat2 jac; };
Sea seaAt(vec2 u) {
Sea s = Sea(0.0, vec2(0.0), vec2(0.0), mat2(1.0));
for (int i = 0; i < SEA_N; ++i) {
vec4 w = seaWave(i);
float th = dot(w.xy, u) + w.w, c = w.z * cos(th), n = w.z * sin(th);
vec2 d = w.xy / length(w.xy);
s.h += c;
s.move -= SEA_CHOP * n * d;
s.grad -= n * w.xy;
s.jac -= SEA_CHOP * c * outerProduct(d, w.xy);
}
return s;
}
void mainImage(out vec4 o, in vec2 p) {
vec2 x = p / uFullRes * SEA_L, u = x;
Sea s = seaAt(u);
for (int i = 0; i < 4; ++i) { u -= inverse(s.jac) * (u + s.move - x) * (i == 0 ? 0.7 : 1.0); s = seaAt(u); }
o = vec4(s.h, u - x, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-sea.frag",kind:"buffer",params:[],buffers:[{name:"uWaves",pass:"waves",label:"waves"}]},To=Object.freeze(Object.defineProperty({__proto__:null,default:zo},Symbol.toStringTag,{value:"Module"})),_o={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uLens;
float optErfcx(float y) {
if (y < 1.5) {
float t = 1.0 / (1.0 + 0.3275911 * y);
return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741
+ t * (-1.453152027 + t * 1.061405429))));
}
float f = y;
for (int k = 12; k >= 1; --k) f = y + 0.5 * float(k) / f;
return 0.5641895835477563 / f;
}
float optChapman(float X, float cosChi) {
float k = sqrt(1.5707963267948966 * X);
float y = sqrt(0.5 * X) * cosChi;
if (y >= 0.0) return k * optErfcx(y);
float y2 = min(y * y, 80.0);
return k * (2.0 * exp(y2) - optErfcx(-y));
}
float optColumn(float alt, float cosZen, float H, float R) {
float r = R + alt;
float sinZen2 = max(1.0 - cosZen * cosZen, 0.0);
if (cosZen < 0.0 && r * r * sinZen2 <= R * R) return 1.0e30;
return H * exp(-alt / H) * optChapman(r / H, cosZen);
}
float optPhaseRayleigh(float cosTheta) {
return 0.05968310365946075 * (1.0 + cosTheta * cosTheta);
}
float optPhaseCornetteShanks(float cosTheta, float g) {
float g2 = g * g;
float d = 1.0 + g2 - 2.0 * g * cosTheta;
return 0.11936620731892151 * (1.0 - g2) * (1.0 + cosTheta * cosTheta)
/ ((2.0 + g2) * d * sqrt(d));
}
float optSlabSingleScatter(float muS, float muV, float tau) {
muS = max(muS, 1.0e-4);
muV = max(muV, 1.0e-4);
float y = abs(tau * (1.0 / muV - 1.0 / muS));
float g = y < 1.0e-3 ? 1.0 - 0.5 * y + y * y / 6.0 : (1.0 - exp(-y)) / y;
return tau / muV * exp(-tau / max(muS, muV)) * g;
}
const float AIR_R = 6360.0e3;
const float AIR_TOP = 100.0e3;
const vec3 AIR_RAY = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float AIR_MIE = 6.0e-6;
const vec3 AIR_OZONE = vec3(0.65e-6, 1.88e-6, 0.085e-6);
vec3 sunAt(float hour) {
float a = (hour - 12.0) * PI / 12.0, lat = radians(30.0);
return vec3(-sin(lat) * cos(a), sin(a), cos(lat) * cos(a));
}
float dayAt(vec3 sun) { return smoothstep(0.0, 0.55, sun.z); }
vec3 airOut(float alt, float c, float ozone) {
float s = (AIR_R + alt) / (AIR_R + 25.0e3);
float o3 = alt < 25.0e3 ? 15.0e3 / sqrt(max(1.0 - s * s * (1.0 - c * c), 0.004)) : 0.0;
vec3 t = AIR_RAY * optColumn(alt, c, 8.0e3, AIR_R) + 1.1 * AIR_MIE * optColumn(alt, c, 1.2e3, AIR_R) + ozone * AIR_OZONE * o3;
return exp(-min(t, vec3(60.0)));
}
float ozoneAt(vec3 sun) { return mix(2.4, 1.5, dayAt(sun)); }
vec3 sunlight(vec3 sun) { return airOut(2.0, max(sun.z, 0.012), ozoneAt(sun)) * smoothstep(-0.03, 0.03, sun.z); }
float iris(vec3 sun) { return mix(3.6, 0.88, pow(sat(sun.z / 0.62), 0.34)); }
const float LEVEL_L = 24.0;
vec4 levelAt(sampler2D map, int k, vec2 x) {
int n = textureSize(map, 0).x / 4;
vec2 p = x / LEVEL_L * float(n) - 0.5, f = fract(p);
ivec2 at = ivec2(k % 4, k / 4) * n, a = ivec2(floor(p)) & (n - 1), b = (a + 1) & (n - 1);
return mix(mix(texelFetch(map, at + a, 0), texelFetch(map, at + ivec2(b.x, a.y), 0), f.x),
mix(texelFetch(map, at + ivec2(a.x, b.y), 0), texelFetch(map, at + b, 0), f.x), f.y);
}
vec4 cubicAt(sampler2D map, ivec2 at, int n, vec2 uv) {
vec2 p = uv * float(n) - 0.5, f = fract(p);
ivec2 a = ivec2(floor(p));
vec2 f2 = f * f, f3 = f2 * f;
vec2 w[4] = vec2[4](-0.5 * f + f2 - 0.5 * f3, 1.0 - 2.5 * f2 + 1.5 * f3, 0.5 * f + 2.0 * f2 - 1.5 * f3, 0.5 * (f3 - f2));
vec4 s = vec4(0.0);
for (int j = 0; j < 4; ++j) for (int i = 0; i < 4; ++i) {
ivec2 c = (a + ivec2(i, j) - 1) % n;
s += w[i].x * w[j].y * texelFetch(map, at + c + n * ivec2(lessThan(c, ivec2(0))), 0);
}
return s;
}
uniform float uHour;
const float IOR = 1.336;
float shine(int k, vec2 q, float bend) {
int n = textureSize(uLens, 0).x / 4;
float D = float(k) + 0.5;
bend *= D;
vec2 u = q;
for (int i = 0; i < 2; ++i) u += 0.6 * (q - u - bend * levelAt(uLens, k, u).xy);
float focus = bend * cubicAt(uLens, ivec2(k % 4, k / 4) * n, n, u / LEVEL_L).z;
return exp(2.0 * focus / (1.0 + 0.8 * abs(focus)));
}
void mainImage(out vec4 o, in vec2 p) {
ivec2 cell = ivec2(p / uFullRes * 4.0);
vec2 q = fract(p / uFullRes * 4.0) * LEVEL_L;
int k = cell.x + 4 * cell.y;
vec3 sun = sunAt(uHour);
float cs = max(sun.z, 0.03), ct = sqrt(1.0 - (1.0 - cs * cs) / (IOR * IOR));
float bend = (ct - cs / IOR) / ct;
o = vec4(shine(k, q, bend), shine(min(k + 1, 15), q, bend), 0.0, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-shafts.frag",kind:"buffer",params:[{kind:"float",name:"uHour",label:"time of day",min:6,max:18.2,step:.05,def:15}],buffers:[{name:"uLens",pass:"lens",label:"lens"}]},ko=Object.freeze(Object.defineProperty({__proto__:null,default:_o},Symbol.toStringTag,{value:"Module"})),Ro={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
float optErfcx(float y) {
if (y < 1.5) {
float t = 1.0 / (1.0 + 0.3275911 * y);
return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741
+ t * (-1.453152027 + t * 1.061405429))));
}
float f = y;
for (int k = 12; k >= 1; --k) f = y + 0.5 * float(k) / f;
return 0.5641895835477563 / f;
}
float optChapman(float X, float cosChi) {
float k = sqrt(1.5707963267948966 * X);
float y = sqrt(0.5 * X) * cosChi;
if (y >= 0.0) return k * optErfcx(y);
float y2 = min(y * y, 80.0);
return k * (2.0 * exp(y2) - optErfcx(-y));
}
float optColumn(float alt, float cosZen, float H, float R) {
float r = R + alt;
float sinZen2 = max(1.0 - cosZen * cosZen, 0.0);
if (cosZen < 0.0 && r * r * sinZen2 <= R * R) return 1.0e30;
return H * exp(-alt / H) * optChapman(r / H, cosZen);
}
float optPhaseRayleigh(float cosTheta) {
return 0.05968310365946075 * (1.0 + cosTheta * cosTheta);
}
float optPhaseCornetteShanks(float cosTheta, float g) {
float g2 = g * g;
float d = 1.0 + g2 - 2.0 * g * cosTheta;
return 0.11936620731892151 * (1.0 - g2) * (1.0 + cosTheta * cosTheta)
/ ((2.0 + g2) * d * sqrt(d));
}
float optSlabSingleScatter(float muS, float muV, float tau) {
muS = max(muS, 1.0e-4);
muV = max(muV, 1.0e-4);
float y = abs(tau * (1.0 / muV - 1.0 / muS));
float g = y < 1.0e-3 ? 1.0 - 0.5 * y + y * y / 6.0 : (1.0 - exp(-y)) / y;
return tau / muV * exp(-tau / max(muS, muV)) * g;
}
const float AIR_R = 6360.0e3;
const float AIR_TOP = 100.0e3;
const vec3 AIR_RAY = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float AIR_MIE = 6.0e-6;
const vec3 AIR_OZONE = vec3(0.65e-6, 1.88e-6, 0.085e-6);
vec3 sunAt(float hour) {
float a = (hour - 12.0) * PI / 12.0, lat = radians(30.0);
return vec3(-sin(lat) * cos(a), sin(a), cos(lat) * cos(a));
}
float dayAt(vec3 sun) { return smoothstep(0.0, 0.55, sun.z); }
vec3 airOut(float alt, float c, float ozone) {
float s = (AIR_R + alt) / (AIR_R + 25.0e3);
float o3 = alt < 25.0e3 ? 15.0e3 / sqrt(max(1.0 - s * s * (1.0 - c * c), 0.004)) : 0.0;
vec3 t = AIR_RAY * optColumn(alt, c, 8.0e3, AIR_R) + 1.1 * AIR_MIE * optColumn(alt, c, 1.2e3, AIR_R) + ozone * AIR_OZONE * o3;
return exp(-min(t, vec3(60.0)));
}
float ozoneAt(vec3 sun) { return mix(2.4, 1.5, dayAt(sun)); }
vec3 sunlight(vec3 sun) { return airOut(2.0, max(sun.z, 0.012), ozoneAt(sun)) * smoothstep(-0.03, 0.03, sun.z); }
float iris(vec3 sun) { return mix(3.6, 0.88, pow(sat(sun.z / 0.62), 0.34)); }
uniform sampler2D uAir;
uniform sampler2D uDeck;
uniform float uHour;
vec3 airAt(vec2 uv) { return paBilinear(uAir, uv).rgb; }
float deck(vec2 q) { return paBilinear(uDeck, q / 16.0 + 0.5).x; }
void mainImage(out vec4 o, in vec2 p) {
vec2 q = p / uFullRes * 2.0 - 1.0;
float r = length(q), th = min(r, 1.0) * HALF_PI;
vec3 sun = sunAt(uHour), d = vec3(q / max(r, 1.0e-6) * sin(th), cos(th));
float day = dayAt(sun);
vec3 sky = airAt(p / uFullRes) + mix(0.12, 0.30, day) * mix(0.55, 0.9, day) * vec3(0.06, 0.42, 1.70) * mix(0.15, 0.46, day);
vec3 zen = airAt(vec2(0.5));
vec2 at = d.xy / (d.z + 0.10);
float a = deck(at), tau = 0.0;
vec2 to = safeNorm(sun.xy) * (1.0 - 0.7 * day);
tau += deck(at + to * 0.012) + 1.3 * deck(at + to * 0.028) + 1.6 * deck(at + to * 0.06)
+ 1.6 * deck(at + to * 0.12) + 1.2 * deck(at + to * 0.24);
vec3 s = sunlight(sun);
vec3 lit = pow(s / max(max(s.r, max(s.g, s.b)), 1.0e-5), vec3(0.85)) * mix(1.0, 2.3, day) * smoothstep(-0.06, 0.02, sun.z);
float ph = 0.55 + 1.5 * pow(sat(dot(d, sun)), 6.0);
vec3 cloud = exp(-mix(0.62, 1.05, day) * tau) * ph * 1.25 * lit + zen * mix(vec3(0.55), vec3(0.75, 0.95, 1.1), day);
float cover = (1.0 - exp(-mix(2.6, 1.9, day) * a)) * sat(d.z * 9.0);
o = vec4(mix(sky, cloud, cover), exp(-4.0 * a));
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-sky.frag",kind:"buffer",params:[{kind:"float",name:"uHour",label:"time of day",min:6,max:18.2,step:.05,def:15}],buffers:[{name:"uAir",pass:"air",label:"air"},{name:"uDeck",pass:"deck",label:"deck"}]},Uo=Object.freeze(Object.defineProperty({__proto__:null,default:Ro},Symbol.toStringTag,{value:"Module"})),wo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uWaves;
uniform sampler2D uSea;
const float SEA_L = 24.0;
const int SEA_N = 88;
const float SEA_CHOP = 0.8;
vec4 seaWave(int i) { return texelFetch(uWaves, ivec2(i % 16, i / 16), 0); }
struct Sea { float h; vec2 move; vec2 grad; mat2 jac; };
Sea seaAt(vec2 u) {
Sea s = Sea(0.0, vec2(0.0), vec2(0.0), mat2(1.0));
for (int i = 0; i < SEA_N; ++i) {
vec4 w = seaWave(i);
float th = dot(w.xy, u) + w.w, c = w.z * cos(th), n = w.z * sin(th);
vec2 d = w.xy / length(w.xy);
s.h += c;
s.move -= SEA_CHOP * n * d;
s.grad -= n * w.xy;
s.jac -= SEA_CHOP * c * outerProduct(d, w.xy);
}
return s;
}
void mainImage(out vec4 o, in vec2 p) {
vec2 x = p / uFullRes * SEA_L;
vec2 u = x + paBilinear(uSea, x / SEA_L).yz;
Sea s = seaAt(u);
if (determinant(s.jac) < 0.5) s = seaAt(u - inverse(s.jac) * (u + s.move - x));
o = vec4(inverse(s.jac) * s.grad, s.h, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-slope.frag",kind:"buffer",params:[],buffers:[{name:"uWaves",pass:"waves",label:"waves"},{name:"uSea",pass:"sea",label:"sea"}]},Po=Object.freeze(Object.defineProperty({__proto__:null,default:wo},Symbol.toStringTag,{value:"Module"})),Fo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform float uSwell;
uniform float uLong;
uniform float uRipple;
uniform float uRate;
const float L = 24.0;
const int N = 88;
vec3 wave(int i) {
vec3 r = hash23(vec2(float(i), float(uSeed) + 0.5));
float lo = TAU / (1.9 * uLong), hi = TAU / (0.75 * uRipple);
float k = lo * pow(hi / lo, (float(i) + r.x) / float(N));
float a = r.y < 0.8 ? 0.9 + asin(clamp(r.z * 2.0 - 1.0, -0.94, 0.94)) : TAU * fract(r.y * 97.0);
vec2 q = round(k * L / TAU * vec2(cos(a), sin(a)));
if (q == vec2(0.0)) q = vec2(1.0, 0.0);
vec2 K = TAU / L * q;
float n = length(K), kp = TAU / uLong;
return vec3(K, exp(-1.25 * kp * kp / (n * n)) * pow(n, -2.2) * exp(-(n * n) * (uRipple * uRipple) / (TAU * TAU)));
}
void mainImage(out vec4 o, in vec2 p) {
int me = int(p.x) + 16 * int(p.y);
o = vec4(0.0);
if (me >= N) return;
float all = 0.0;
for (int i = 0; i < N; ++i) all += wave(i).z;
vec3 w = wave(me);
float omega = sqrt(9.81 * length(w.xy));
float at = hash21(vec2(float(me), float(uSeed) + 7.5)) - fract(omega * uRate / TAU * uTime);
o = vec4(w.xy, uSwell * sqrt(2.0 * w.z / all), TAU * at);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-waves.frag",kind:"buffer",params:[{kind:"float",name:"uSwell",label:"swell (rms height, m)",min:0,max:.36,step:.0018,def:.2},{kind:"float",name:"uLong",label:"longest waves (m)",min:3,max:12,step:.045,def:7},{kind:"float",name:"uRipple",label:"shortest waves (m)",min:.15,max:1.2,step:.00525,def:.3},{kind:"float",name:"uRate",label:"speed of the water",min:0,max:1.5,step:.0075,def:.8}],buffers:[]},Lo=Object.freeze(Object.defineProperty({__proto__:null,default:Fo},Symbol.toStringTag,{value:"Module"})),Eo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uLife;
const float BEAM_REACH = 2.2;
vec2 beamUv(vec3 d) { return safeNorm(d.xy) * min(acos(clamp(d.z, -1.0, 1.0)) / BEAM_REACH, 0.998) * 0.5 + 0.5; }
vec3 beamDir(vec2 uv) {
vec2 q = uv * 2.0 - 1.0;
float r = length(q), th = r * BEAM_REACH;
return vec3(q / max(r, 1.0e-6) * sin(th), cos(th));
}
const int WHO_N = 64, WHO_BITS = 11, WHO_BUBBLE = 9;
int whoNext(inout uint mask) {
uint bit = mask & (~mask + 1u);
mask ^= bit;
return int(log2(float(bit)) + 0.5);
}
uniform int uBubbles;
uniform int uFish;
void mainImage(out vec4 o, in vec2 p) {
ivec2 at = ivec2(p), tile = at / WHO_N;
vec3 d = beamDir((vec2(at % WHO_N) + 0.5) / float(WHO_N));
float cell = 1.45 * BEAM_REACH / float(WHO_N);
o = vec4(0.0);
for (int c = 0; c < 4; ++c) {
int k = 4 * (tile.x + 2 * tile.y) + c;
bool bubble = k >= WHO_BUBBLE;
int first = (bubble ? k - WHO_BUBBLE : k) * WHO_BITS, count = bubble ? uBubbles : uFish;
uint mask = 0u;
for (int b = 0; b < WHO_BITS && first + b < count; ++b) {
int i = first + b + (bubble ? 192 : 0);
vec4 s = texelFetch(uLife, ivec2(i % 16, i / 16), 0);
float far = length(s.xyz), r = (bubble ? 1.0 : 0.56) * s.w;
float apart = acos(clamp(dot(d, s.xyz) / max(far, 1.0e-6), -1.0, 1.0));
if (r >= far || apart < asin(r / far) + cell) mask |= 1u << b;
}
o[c] = float(mask);
}
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/021-fathom/buffer-who.frag",kind:"buffer",params:[{kind:"int",name:"uBubbles",label:"bubbles",min:0,max:64,step:1,def:60},{kind:"int",name:"uFish",label:"fish",min:0,max:96,step:1,def:64}],buffers:[{name:"uLife",pass:"life",label:"life"}]},qo=Object.freeze(Object.defineProperty({__proto__:null,default:Eo},Symbol.toStringTag,{value:"Module"})),Bo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
uniform sampler2D uWaves;
uniform sampler2D uSea;
uniform sampler2D uSky;
uniform sampler2D uBeams;
uniform sampler2D uLife;
uniform sampler2D uSlope;
uniform sampler2D uWho;
const float SEA_L = 24.0;
const int SEA_N = 88;
const float SEA_CHOP = 0.8;
vec4 seaWave(int i) { return texelFetch(uWaves, ivec2(i % 16, i / 16), 0); }
struct Sea { float h; vec2 move; vec2 grad; mat2 jac; };
Sea seaAt(vec2 u) {
Sea s = Sea(0.0, vec2(0.0), vec2(0.0), mat2(1.0));
for (int i = 0; i < SEA_N; ++i) {
vec4 w = seaWave(i);
float th = dot(w.xy, u) + w.w, c = w.z * cos(th), n = w.z * sin(th);
vec2 d = w.xy / length(w.xy);
s.h += c;
s.move -= SEA_CHOP * n * d;
s.grad -= n * w.xy;
s.jac -= SEA_CHOP * c * outerProduct(d, w.xy);
}
return s;
}
uniform float uHour;
uniform float uMurk;
uniform float uHaze;
uniform float uShaft;
float optErfcx(float y) {
if (y < 1.5) {
float t = 1.0 / (1.0 + 0.3275911 * y);
return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741
+ t * (-1.453152027 + t * 1.061405429))));
}
float f = y;
for (int k = 12; k >= 1; --k) f = y + 0.5 * float(k) / f;
return 0.5641895835477563 / f;
}
float optChapman(float X, float cosChi) {
float k = sqrt(1.5707963267948966 * X);
float y = sqrt(0.5 * X) * cosChi;
if (y >= 0.0) return k * optErfcx(y);
float y2 = min(y * y, 80.0);
return k * (2.0 * exp(y2) - optErfcx(-y));
}
float optColumn(float alt, float cosZen, float H, float R) {
float r = R + alt;
float sinZen2 = max(1.0 - cosZen * cosZen, 0.0);
if (cosZen < 0.0 && r * r * sinZen2 <= R * R) return 1.0e30;
return H * exp(-alt / H) * optChapman(r / H, cosZen);
}
float optPhaseRayleigh(float cosTheta) {
return 0.05968310365946075 * (1.0 + cosTheta * cosTheta);
}
float optPhaseCornetteShanks(float cosTheta, float g) {
float g2 = g * g;
float d = 1.0 + g2 - 2.0 * g * cosTheta;
return 0.11936620731892151 * (1.0 - g2) * (1.0 + cosTheta * cosTheta)
/ ((2.0 + g2) * d * sqrt(d));
}
float optSlabSingleScatter(float muS, float muV, float tau) {
muS = max(muS, 1.0e-4);
muV = max(muV, 1.0e-4);
float y = abs(tau * (1.0 / muV - 1.0 / muS));
float g = y < 1.0e-3 ? 1.0 - 0.5 * y + y * y / 6.0 : (1.0 - exp(-y)) / y;
return tau / muV * exp(-tau / max(muS, muV)) * g;
}
const float AIR_R = 6360.0e3;
const float AIR_TOP = 100.0e3;
const vec3 AIR_RAY = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float AIR_MIE = 6.0e-6;
const vec3 AIR_OZONE = vec3(0.65e-6, 1.88e-6, 0.085e-6);
vec3 sunAt(float hour) {
float a = (hour - 12.0) * PI / 12.0, lat = radians(30.0);
return vec3(-sin(lat) * cos(a), sin(a), cos(lat) * cos(a));
}
float dayAt(vec3 sun) { return smoothstep(0.0, 0.55, sun.z); }
vec3 airOut(float alt, float c, float ozone) {
float s = (AIR_R + alt) / (AIR_R + 25.0e3);
float o3 = alt < 25.0e3 ? 15.0e3 / sqrt(max(1.0 - s * s * (1.0 - c * c), 0.004)) : 0.0;
vec3 t = AIR_RAY * optColumn(alt, c, 8.0e3, AIR_R) + 1.1 * AIR_MIE * optColumn(alt, c, 1.2e3, AIR_R) + ozone * AIR_OZONE * o3;
return exp(-min(t, vec3(60.0)));
}
float ozoneAt(vec3 sun) { return mix(2.4, 1.5, dayAt(sun)); }
vec3 sunlight(vec3 sun) { return airOut(2.0, max(sun.z, 0.012), ozoneAt(sun)) * smoothstep(-0.03, 0.03, sun.z); }
float iris(vec3 sun) { return mix(3.6, 0.88, pow(sat(sun.z / 0.62), 0.34)); }
const float BEAM_REACH = 2.2;
vec2 beamUv(vec3 d) { return safeNorm(d.xy) * min(acos(clamp(d.z, -1.0, 1.0)) / BEAM_REACH, 0.998) * 0.5 + 0.5; }
vec3 beamDir(vec2 uv) {
vec2 q = uv * 2.0 - 1.0;
float r = length(q), th = r * BEAM_REACH;
return vec3(q / max(r, 1.0e-6) * sin(th), cos(th));
}
float optFresnelSchlick(float cosTheta, float f0) {
float m = sat(1.0 - cosTheta);
float m2 = m * m;
return f0 + (1.0 - f0) * m2 * m2 * m;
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
float optIorCauchy(float a, float b, float nm) {
float um = nm * 1e-3;
return a + b / (um * um);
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
const float WATER_IOR = 1.336;
float sq(float x) { return x * x; }
float waterDay(vec3 sun) { return smoothstep(0.10, 0.60, sun.z); }
vec3 waterAbsorb(vec3 sun) { return vec3(0.30, 0.075, 0.045) * uMurk * mix(0.16, 1.0, waterDay(sun)); }
vec3 waterScatter(vec3 sun) { return mix(vec3(0.0088, 0.0058, 0.0044), vec3(0.0065, 0.0155, 0.0245), waterDay(sun)) * uHaze; }
vec3 sunInWater(vec3 sun) {
vec3 into;
optRefract(-normalize(vec3(sun.xy, max(sun.z, 0.02))), vec3(0.0, 0.0, 1.0), 1.0 / WATER_IOR, into);
return normalize(into);
}
float beamGain(vec3 d, vec3 into, vec3 sun) {
float c = dot(d, -into);
return (0.0796 * 0.4375 / pow(1.5625 - 1.5 * c, 1.5) + 0.006) * 14.0 * uShaft * mix(0.5, 1.0, dayAt(sun));
}
const float NZ_GRAD_SCALE = 1.4142135;
vec2 nzGradVec(vec2 lattice) {
float a = hash21(lattice) * TAU;
return vec2(cos(a), sin(a));
}
vec2 nzGradVecS(vec2 lattice, int seed) {
float a = hash21s(lattice, seed) * TAU;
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
float nzGrad21s(vec2 p, int seed) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = quintic(f);
float va = dot(nzGradVecS(i + vec2(0.0, 0.0), seed), f - vec2(0.0, 0.0));
float vb = dot(nzGradVecS(i + vec2(1.0, 0.0), seed), f - vec2(1.0, 0.0));
float vc = dot(nzGradVecS(i + vec2(0.0, 1.0), seed), f - vec2(0.0, 1.0));
float vd = dot(nzGradVecS(i + vec2(1.0, 1.0), seed), f - vec2(1.0, 1.0));
return NZ_GRAD_SCALE * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
vec3 fishStraight(vec3 p, float phase) {
float s = 0.5 - p.x;
return vec3(s, p.y - 0.085 * s * s * sin(phase - 5.5 * s), p.z);
}
vec2 fishGirth(float s) {
float c = clamp(s, 0.0, 0.88);
float g = pow(max(sin(PI * pow(c / 0.93, 0.70)), 0.0), 0.95) + 0.045 + 0.05 * smoothstep(0.0, 0.3, c);
return vec2(0.050, 0.135) * g;
}
float fishTrunk(vec3 q) {
vec2 r = fishGirth(q.x), a = abs(q.yz + vec2(0.0, 0.012)) / r;
float d = (pow(pow(a.x, 2.5) + pow(a.y, 1.9), 0.45) - 1.0) * r.x * 0.75;
return max(d, max(-q.x, q.x - 0.9));
}
float fishFins(vec3 q) {
float s = q.x, y = abs(q.y), a = (s - 0.84) / 0.18, z = abs(q.z);
float outer = 0.022 + 0.135 * pow(max(a, 0.0), 1.25), inner = 0.105 * (a - 0.30) / 0.70;
float d = max(y - 0.0035, max(max(z - outer, (inner - z) * 0.6), max(0.84 - s, s - 0.99 - 0.25 * (z - 0.1)) * 0.8));
float back = max(max(0.40 - s, s - 0.58), q.z - 0.195 + 0.75 * (s - 0.41));
d = min(d, max(max(y - 0.003, 0.05 - q.z), back * 0.6));
float under = max(max(0.62 - s, s - 0.76), -q.z - 0.135 + 0.55 * (s - 0.62));
d = min(d, max(max(y - 0.003, 0.03 + q.z), under * 0.6));
vec2 f = vec2(s - 0.30, y - 0.03);
float side = max(max(f.x - 0.05 - 1.2 * f.y, 1.7 * f.y - f.x), f.y - 0.075);
return min(d, max(abs(q.z + 0.055 + 0.5 * f.y) - 0.003, side * 0.6));
}
struct FishSkin { vec3 plate; float silver; float dark; };
FishSkin fishSkin(vec3 q, vec3 n, float px, float seed) {
FishSkin k;
vec2 girth = fishGirth(q.x);
float s = q.x, v = (q.z + 0.012) / girth.y, w0 = q.y / girth.x, side = w0 < 0.0 ? -1.0 : 1.0;
vec2 g = vec2(s * 52.0, atan(v, abs(w0)) * 6.2);
float row = floor(g.y);
g.x += 0.5 * mod(row, 2.0);
vec2 cell = vec2(floor(g.x), row), f = fract(g) - 0.5;
vec3 r = hash23(cell + seed * 17.0 + 40.0 * side);
float seen = smoothstep(0.022, 0.006, px) * smoothstep(0.19, 0.26, s);
float rim = smoothstep(0.40, 0.56, length(f * vec2(1.0, 0.9) - vec2(-0.12, 0.0)));
vec2 w = vec2(nzGrad21s(vec2(s * 13.0, v * 2.2) + seed * 9.0, 5), nzGrad21s(vec2(s * 9.0, v * 1.7) + seed * 9.0, 6));
vec2 tilt = 0.20 * w + seen * 0.22 * (r.xy - 0.5) + vec2(0.0, 0.16 * f.y * seen);
k.plate = normalize(vec3(tilt.x, clamp(2.2 * w0, -1.0, 1.0), tilt.y) + 0.30 * n);
float edge = 0.20 + 0.13 * w.x + 0.05 * sin(s * 31.0 + 2.0 * w.y);
k.dark = smoothstep(edge - 0.12, edge + 0.34, v);
k.dark *= 1.0 - 0.35 * smoothstep(0.0, 0.5, sin(s * 64.0 + 5.0 * w.x + 2.5 * v)) * smoothstep(0.95, 0.5, v);
k.silver = (0.74 - 0.30 * rim * seen) * (0.84 + 0.32 * (r.z - 0.5) * seen);
k.silver *= mix(1.0, 0.45, smoothstep(-0.45, -1.0, v));
float gill = abs(length(vec2(s - 0.075, 0.9 * (q.z + 0.005))) - 0.118);
k.silver *= 1.0 - 0.55 * smoothstep(0.010, 0.002, gill) * smoothstep(0.09, 0.14, s) * smoothstep(0.9, 0.5, abs(v));
k.silver *= 1.0 - 0.6 * smoothstep(0.006, 0.001, abs(q.z + 0.018 + 0.35 * s)) * smoothstep(0.055, 0.035, s);
float eye = length(vec2(s - 0.078, q.z - 0.008));
k.silver *= smoothstep(0.0125, 0.0150, eye) * (1.0 - 0.5 * smoothstep(0.026, 0.022, eye) * smoothstep(0.019, 0.022, eye));
k.dark *= smoothstep(0.018, 0.028, eye);
return k;
}
const int WHO_N = 64, WHO_BITS = 11, WHO_BUBBLE = 9;
int whoNext(inout uint mask) {
uint bit = mask & (~mask + 1u);
mask ^= bit;
return int(log2(float(bit)) + 0.5);
}
vec4 cubicAt(sampler2D map, ivec2 at, int n, vec2 uv) {
vec2 p = uv * float(n) - 0.5, f = fract(p);
ivec2 a = ivec2(floor(p));
vec2 f2 = f * f, f3 = f2 * f;
vec2 w[4] = vec2[4](-0.5 * f + f2 - 0.5 * f3, 1.0 - 2.5 * f2 + 1.5 * f3, 0.5 * f + 2.0 * f2 - 1.5 * f3, 0.5 * (f3 - f2));
vec4 s = vec4(0.0);
for (int j = 0; j < 4; ++j) for (int i = 0; i < 4; ++i) {
ivec2 c = (a + ivec2(i, j) - 1) % n;
s += w[i].x * w[j].y * texelFetch(map, at + c + n * ivec2(lessThan(c, ivec2(0))), 0);
}
return s;
}
uniform float uSwell;
uniform float uDepth;
uniform float uFov;
uniform vec2 uTilt;
uniform float uAmbient;
uniform float uSpread;
uniform float uFalloff;
const float SUN_WIDTH = 0.016;
vec4 seaMap(vec2 x) { return paBilinear(uSea, x / SEA_L); }
vec3 skyAt(vec3 d, vec3 sun, vec3 light) {
float r = acos(min(d.z, 1.0)) / HALF_PI;
vec4 s = paBilinear(uSky, safeNorm(d.xy) * min(r, 0.998) * 0.5 + 0.5);
float a = acos(min(dot(d, sun), 1.0));
return s.rgb + light * 260.0 * s.a * (exp(-sq(a / SUN_WIDTH)) + 0.004 * exp(-a / 0.09));
}
vec4 lifeAt(int i) { return texelFetch(uLife, ivec2(i % 16, i / 16), 0); }
uint whoAt(vec3 d, int k) {
ivec2 at = ivec2(beamUv(d) * float(WHO_N)) + WHO_N * ivec2((k >> 2) & 1, k >> 3);
return uint(texelFetch(uWho, at, 0)[k & 3]);
}
void bubbles(inout vec3 o, inout vec3 d, inout float dim) {
float best = BIG;
vec4 hit = vec4(0.0);
for (int c = WHO_BUBBLE; c < 15; ++c) for (uint mask = whoAt(d, c); mask != 0u;) {
vec4 k = lifeAt(192 + (c - WHO_BUBBLE) * WHO_BITS + whoNext(mask));
float b = dot(k.xyz, d), q = dot(k.xyz, k.xyz) - b * b;
if (b > 0.0 && b < best && q < k.w * k.w) { best = b; hit = k; }
}
if (best == BIG) return;
float t = best - sqrt(max(hit.w * hit.w - dot(hit.xyz, hit.xyz) + best * best, 0.0));
vec3 n = (d * t - hit.xyz) / hit.w, e;
float eta = 1.336, F = optFresnelDielectric(dot(-d, n), eta);
o += d * t;
if (!optRefract(d, n, eta, e)) { d = e; dim = 0.92; return; }
float chord = -2.0 * dot(e, n) * hit.w;
vec3 m = -(n * hit.w + e * chord) / hit.w, x;
o += e * chord;
optRefract(e, m, 1.0 / eta, x);
d = x;
dim = (1.0 - F) * (1.0 - F);
}
vec3 around(vec3 m, vec3 sun, vec3 light, vec3 ext, vec3 deep) {
vec3 c = paBilinear(uBeams, beamUv(m)).rgb + deep * (1.1 + 0.9 * m.z), x;
float open = smoothstep(0.15, 0.95, m.z);
m = normalize(vec3(safeNorm(m.xy) * min(length(m.xy), 0.68), max(m.z, 0.74)));
if (open > 0.0 && optRefract(m, vec3(0.0, 0.0, -1.0), WATER_IOR, x)) c += open * min(skyAt(x, sun, light), vec3(5.0)) * 1.25 * exp(-ext * 1.3 * uDepth);
return c;
}
float fish(vec3 d, vec3 sun, vec3 light, vec3 ext, vec3 deep, out vec4 col) {
float best = BIG, trunk, size;
int who = -1;
vec3 q;
mat3 M;
col = vec4(0.0);
for (int c = 0; c < WHO_BUBBLE; ++c) for (uint mask = whoAt(d, c); mask != 0u;) {
int i = c * WHO_BITS + whoNext(mask);
vec4 at = lifeAt(i);
float b = dot(at.xyz, d), c2 = dot(at.xyz, at.xyz) - b * b, r = 0.56 * at.w;
if (b < 0.0 || b - r > best || c2 > r * r) continue;
vec4 go = lifeAt(96 + i);
vec3 x = go.xyz, y = normalize(cross(vec3(0.0, 0.0, 1.0), x)), z = cross(x, y);
float roll = 0.52 + 0.30 * sin(go.w * 0.21 + float(i));
vec3 lean = y * cos(roll) + z * sin(roll);
z = z * cos(roll) - y * sin(roll);
y = lean;
mat3 frame = mat3(x, y, z);
vec3 o = -at.xyz * frame / at.w, e = d * frame, place;
float t = (b - r) / at.w, end = (b + r) / at.w, h = 1.0, body = 1.0;
for (int k = 0; k < 44 && t < end; ++k) {
place = fishStraight(o + e * t, go.w);
body = fishTrunk(place);
h = min(body, fishFins(place));
if (h < 0.0012) break;
t += max(h, 0.0025);
}
if (h >= 0.0012 || t * at.w > best) continue;
best = t * at.w;
who = i; q = place; trunk = body; M = frame; size = at.w;
}
if (who < 0) return BIG;
float t = best / size;
vec4 here;
if (trunk > 0.004) {
bool tail = q.x > 0.8;
float along = tail ? abs(q.z) / (q.x - 0.74) : q.z < 0.0 && abs(q.y) > 0.02 ? abs(q.y) / (q.x - 0.24) : q.x + 0.5 * abs(q.z);
float rays = 0.5 + 0.5 * sin(along * (tail ? 62.0 : 190.0));
here = vec4(around(d, sun, light, ext, deep) * vec3(0.22, 0.34, 0.37) * (abs(q.y) > 0.02 && !tail ? 0.45 : 1.0), (tail ? 0.52 : 0.40) + 0.34 * rays);
} else {
vec2 g = vec2(0.004, 0.0);
vec3 n = vec3(fishTrunk(q + g.xyy), fishTrunk(q + g.yxy), fishTrunk(q + g.yyx)) - fishTrunk(q);
n = normalize(n + 1.0e-6) * vec3(-1.0, 1.0, 1.0);
FishSkin k = fishSkin(q, n, 2.0 * t * pxSize(), hash21(vec2(float(who), 31.0)));
vec3 N = M * n, P = M * k.plate;
P = normalize(P - d * max(dot(P, d) + 0.12, 0.0));
vec3 m = reflect(d, P), mirror = around(m, sun, light, ext, deep);
vec3 above = around(vec3(0.0, 0.0, 1.0), sun, light, ext, deep), below = 0.5 * deep + 0.05 * above;
vec3 soft = mix(below, above, sq(0.5 + 0.5 * N.z));
vec3 silver = mirror * k.silver * vec3(0.50, 0.70, 0.70) * mix(0.50, 1.0, dayAt(sun)) + 0.05 * soft
+ light * k.silver * 1.6 * pow(sat(dot(m, -sunInWater(sun))), 40.0);
vec3 pigment = soft * vec3(0.035, 0.11, 0.13) + 0.05 * mirror * vec3(0.6, 1.0, 1.0);
float edge = sat(-dot(N, d) / 0.34);
here = vec4(mix(silver, pigment, k.dark), mix(0.45, 1.0, edge));
}
vec3 veil = exp(-(ext * 1.6 + 0.045) * best);
col = vec4(here.rgb * veil + (1.0 - veil.b) * 0.6 * around(d, sun, light, ext, deep)
+ paBilinear(uBeams, beamUv(d)).rgb * sat(best * max(d.z, 0.05) / uDepth), here.a);
return best;
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 q = artCoord(fragCoord) * 2.0;
vec3 fw = normalize(vec3(sin(uTilt.x), sin(uTilt.y), cos(uTilt.x) * cos(uTilt.y)));
vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw)), up = cross(fw, rt);
float r = length(q), th = 2.0 * atan(r * tan(radians(uFov) * 0.25));
vec3 d = fw * cos(th) + (rt * q.x + up * q.y) / max(r, 1.0e-6) * sin(th);
vec3 o = vec3(0.0, 0.0, -uDepth);
vec3 sun = sunAt(uHour), light = sunlight(sun), into = sunInWater(sun);
vec3 scatter = waterScatter(sun), ext = waterAbsorb(sun) + scatter;
vec3 deep = vec3(0.02, 0.13, 0.36) * uAmbient * mix(0.60, 1.0, dayAt(sun));
vec3 ior = WATER_IOR + vec3(-0.0045, 0.0, 0.0055) * uSpread;
float open = iris(sun) * mix(1.0, pow(cos(min(0.62 * r, 1.2)), 3.0), uFalloff);
vec3 col = vec3(0.0), T = vec3(1.0);
float dim = 1.0;
vec3 beams = paBilinear(uBeams, beamUv(d)).rgb;
vec4 near = vec4(0.0);
if (fish(d, sun, light, ext, deep, near) < BIG && near.a >= 0.999) {
fragColor = vec4(near.rgb * open, 1.0);
return;
}
col += beams;
bubbles(o, d, dim);
T *= dim;
float top = 3.6 * uSwell + 0.01, far = 60.0;
int bounces = uQuality > 0 ? 4 : 3, march = uQuality > 0 ? 64 : 34;
for (int n = 0; n < bounces; ++n) {
float t = d.z > 1.0e-3 ? max((-top - o.z) / d.z, 0.0) : 0.0, last = t, gap = 0.0, before = 0.0;
float end = d.z > 1.0e-3 ? min(far, (top - o.z) / d.z + 0.3) : (o.z > -top ? min(far, (-top - o.z) / min(d.z, -1.0e-3)) : 0.0);
float closing = d.z + (0.1 + 6.0 * uSwell) * length(d.xy);
if (closing <= 0.0) end = 0.0;
bool hit = false;
if (n > 0) t += 0.03;
for (int k = 0; k < march && t < end; ++k) {
vec3 p = o + d * t;
gap = seaMap(p.xy).x - p.z;
if (gap <= 0.0) { hit = true; break; }
last = t;
before = gap;
t += max(gap / closing, 0.02 + 0.006 * t);
}
Sea s;
if (hit) {
for (int k = 0; k < 2; ++k) {
float m = mix(last, t, clamp(before / max(before - gap, 1.0e-6), 0.02, 0.98));
vec3 p = o + d * m;
float g = seaMap(p.xy).x - p.z;
if (g > 0.0) { last = m; before = g; } else { t = m; gap = g; }
}
t = mix(last, t, clamp(before / max(before - gap, 1.0e-6), 0.0, 1.0));
if (uQuality == 0) {
vec3 p = o + d * t, m = cubicAt(uSlope, ivec2(0), textureSize(uSlope, 0).x, p.xy / SEA_L).xyz;
s.grad = m.xy;
t += clamp((m.z - p.z) / (d.z - dot(m.xy, d.xy) + 1.0e-3), -0.05, 0.05);
}
else for (int k = 0; k < 2; ++k) {
vec3 p = o + d * t;
vec2 u = p.xy + seaMap(p.xy).yz;
s = seaAt(u);
s.grad = inverse(s.jac) * s.grad;
float h = s.h + dot(s.grad, p.xy - u - s.move);
t += clamp((h - p.z) / (d.z - dot(s.grad, d.xy) + 1.0e-3), -0.05, 0.05);
}
}
float path = hit ? t : far;
const float KD = 0.055;
vec3 e = ext + KD * -d.z;
col += T * deep * scatter * 1.6 * exp(KD * o.z) * (1.0 - exp(-e * path)) / e;
if (n > 0) {
vec3 g = ext * (1.0 - d.z / -into.z);
g = mix(g, vec3(1.0e-4), lessThan(abs(g), vec3(1.0e-4)));
col += T * light * scatter * beamGain(d, into, sun) * exp(ext * min(o.z, 0.0) / -into.z) * (1.0 - exp(-g * min(path, 22.0))) / g;
}
T *= exp(-ext * path);
if (!hit) break;
vec3 p = o + d * t, m = normalize(vec3(s.grad, -1.0));
float ci = -dot(d, m);
if (ci < 1.0e-3) break;
vec3 F;
for (int c = 0; c < 3; ++c) {
F[c] = optFresnelDielectric(ci, ior[c]);
vec3 x;
if (F[c] < 1.0 && optRefract(d, m, ior[c], x)) {
x.z = abs(x.z);
col[c] += T[c] * (1.0 - F[c]) * skyAt(normalize(x), sun, light)[c];
}
}
T *= F;
if (max(T.r, max(T.g, T.b)) < 0.03) break;
o = p + m * 0.003;
d = reflect(d, m);
}
fragColor = vec4(mix(min(col, vec3(40.0)), near.rgb, near.a) * open, 1.0);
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
vec4 prev = uAccumEnable == 1
? texelFetch(uAccumTex, ivec2(gl_FragCoord.xy), 0)
: vec4(0.0);
pa_fragColor = prev + acc;
}`,map:[],entry:"artwork/021-fathom/main.frag",kind:"image",params:[{kind:"float",name:"uHour",label:"time of day",min:6,max:18.2,step:.05,def:15},{kind:"float",name:"uMurk",label:"absorption",min:0,max:2,step:.01,def:.58},{kind:"float",name:"uHaze",label:"haze",min:0,max:2.5,step:.0125,def:.5},{kind:"float",name:"uShaft",label:"light shafts",min:0,max:3,step:.015,def:1.3},{kind:"float",name:"uSwell",label:"swell (rms height, m)",min:0,max:.36,step:.0018,def:.2},{kind:"float",name:"uDepth",label:"depth (m)",min:1.5,max:9,step:.0375,def:4.6},{kind:"float",name:"uFov",label:"field of view (degrees)",min:80,max:160,step:.4,def:116},{kind:"vec",name:"uTilt",label:"tilt from straight up",dims:2,min:-.8,max:.8,step:.008,def:[0,.3]},{kind:"float",name:"uAmbient",label:"light in the deep",min:0,max:2,step:.01,def:.42},{kind:"float",name:"uSpread",label:"dispersion (water is 1)",min:0,max:6,step:.03,def:2.5},{kind:"float",name:"uFalloff",label:"lens falloff",min:0,max:1,step:.005,def:.5}],buffers:[{name:"uWaves",pass:"waves",label:"waves"},{name:"uSea",pass:"sea",label:"sea"},{name:"uSky",pass:"sky",label:"sky"},{name:"uBeams",pass:"beams",label:"beams"},{name:"uLife",pass:"life",label:"life"},{name:"uSlope",pass:"slope",label:"slope"},{name:"uWho",pass:"who",label:"who"}]},Ao=Object.freeze(Object.defineProperty({__proto__:null,default:Bo},Symbol.toStringTag,{value:"Module"})),Oo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
uniform sampler2D uArcs;
uniform sampler2D uSources;
float radial(vec3 d) { return dot(sunField(uSources, d * 1.03), d); }
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord), at = sunPlace(c, 4);
int thread = at.x, k = at.y;
o = vec4(0.0);
if (uInit == 0) {
o = texelFetch(uArcs, c, 0);
if (k != uSubstep + 1) return;
vec4 p = texelFetch(uArcs, sunTexel(thread, k - 1, 4), 0), t = texelFetch(uArcs, sunTexel(thread, 15, 4), 0);
vec3 x = p.xyz;
if (p.w > 0.0 && dot(x, x) > 1.002) {
vec3 up = normalize(x), side = cross(t.xyz, up);
bool swept = t.w < 0.0;
vec3 w = vec3(sunFbm(x * 13.0 + vec3(1, 2, 3), 2), sunFbm(x * 13.0 + vec3(7, 1, 9), 2), sunFbm(x * 13.0 + vec3(4, 8, 2), 2));
x += normalize(-up * (swept ? 0.25 : 1.0) + t.xyz * (1.5 * w.x + (swept ? 1.2 : 0.0)) + up * (1.1 * w.y) + side * (0.4 * w.z)) * (abs(t.w) / 14.0);
}
o = vec4(x, p.w);
return;
}
if (k != 0 && k != 15) return;
uvec2 s = sunStream(thread, uSeed, 77u);
vec3 d = sunDir(s), g = vec3(0.0);
const float e = 0.01;
bool there = false;
for (int i = 0; i < 7; i++) {
float b = radial(d);
vec3 u = normalize(cross(d, vec3(0.3, 1.0, 0.2))), v = cross(d, u);
float gu = (radial(normalize(d + u * e)) - b) / e, gv = (radial(normalize(d + v * e)) - b) / e, q = gu * gu + gv * gv + 1e-12;
float walk = b / q, far = abs(walk) * sqrt(q);
if (far > 0.12) walk *= 0.12 / far;
g = normalize(u * gu + v * gv);
d = normalize(d - u * (gu * walk) - v * (gv * walk));
if (far < 0.002) { there = true; break; }
}
float gas = clamp((sunFbm(d * 2.3 + vec3(5.0, 1.0, sunSeed(uSeed) * 1.3), 3) + 0.02) * 3.0, 0.0, 1.0);
float top = (0.04 + 0.24 * gas) * (0.55 + 0.9 * max(0.0, 0.5 + 0.5 * sunNoise(d * 16.0))) * (0.6 + 0.4 * sunNoise(d * 45.0));
if (!there || gas <= 0.0 || top < 0.008) return;
float y = top * pow(sunNext(s), 0.75), off = 0.006 * sunGauss(s), stride = (0.018 + 0.05 * sunNext(s)) * (0.5 + gas);
bool swept = sunNext(s) < 0.25;
float light = exp(0.8 * sunGauss(s)) * (0.4 + gas) * (0.35 + 2.0 * abs(sunFbm(d * 30.0 + vec3(0.0, y * 60.0, 0.0), 2)));
o = k == 0 ? vec4(d * (1.003 + y) + g * off, light) : vec4(normalize(cross(d, g)), swept ? -stride : stride);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-arcs.frag",kind:"buffer",params:[],buffers:[{name:"uArcs",pass:"arcs",label:"arcs"},{name:"uSources",pass:"sources",label:"sources"}]},Io=Object.freeze(Object.defineProperty({__proto__:null,default:Oo},Symbol.toStringTag,{value:"Module"})),Co={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
const float SKY_MOON = 1.030;
const int SKY_KEYS = 10;
const vec2 SKY_PATH[SKY_KEYS] = vec2[SKY_KEYS](vec2(0.0, 0.30), vec2(6.0, 0.060), vec2(9.0, 0.0318), vec2(11.5, 0.0292),
vec2(14.0, 0.020), vec2(36.0, -0.020), vec2(38.5, -0.0292), vec2(41.0, -0.0318), vec2(44.0, -0.060), vec2(50.0, -0.30));
float skyClock(float time) {
float s = mod(time + 0.4, 100.0);
return s > 50.0 ? 100.0 - s : s;
}
vec2 skyMoon(float time) {
float s = skyClock(time), t = SKY_PATH[SKY_KEYS - 1].y;
for (int i = 1; i < SKY_KEYS; i++) {
vec2 a = SKY_PATH[i - 1], b = SKY_PATH[i];
if (s <= b.x) { t = mix(a.y, b.y, smoothstep(a.x, b.x, s)); break; }
}
const float way = 0.72;
return -t * vec2(cos(way), sin(way)) + 0.006 * vec2(-sin(way), cos(way));
}
float skyTint(float time) {
float s = skyClock(time);
return smoothstep(18.0, 26.0, s) * (1.0 - smoothstep(29.0, 35.5, s));
}
float skyLongitude(float time, float face) { return radians(face) + (time - 12.0) * 0.012; }
float skyRidge(float turn, float n, int salt) {
float x = turn * n, i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
return mix(sunHash(int(mod(i, n)), salt, 7), sunHash(int(mod(i + 1.0, n)), salt, 7), f) * 2.0 - 1.0;
}
float skyLimb(float angle) {
float x = fract(angle / (2.0 * SUN_PI) + 1.0);
return SKY_MOON + 0.0019 * (0.50 * skyRidge(x, 23.0, 1) + 0.42 * skyRidge(x, 61.0, 2) + 0.34 * skyRidge(x, 149.0, 3) + 0.24 * skyRidge(x, 367.0, 4));
}
float skyEdge(vec2 moon, vec2 u) {
float d = dot(moon, u), l = skyLimb(atan(u.y * SKY_MOON - moon.y, u.x * SKY_MOON - moon.x)), q = d * d - dot(moon, moon) + l * l;
return q > 0.0 ? d + sqrt(q) : -1.0;
}
float skyDisc(float r) { return 0.35 + 0.65 * sqrt(max(0.0, 1.0 - r * r)); }
uniform float uMoonX, uMoonY;
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
o = vec4(0.0);
vec2 moon = skyMoon(uTime) + vec2(uMoonX, uMoonY) / SUN_ART;
float m = length(moon), gap = m - (SKY_MOON - 1.0) + 0.0035;
if (gap <= 0.0) return;
float mid = atan(-moon.y, -moon.x);
float reach = acos(clamp((SKY_MOON * SKY_MOON - 0.006 - 1.0 - m * m) / (2.0 * m), -1.0, 1.0)), step_ = 2.0 * reach / 49.0;
vec3 sum = vec3(0.0);
for (int k = 0; k < 24; k++) {
float a = mid - reach + step_ * (float(c.y * 7 + c.x) + (float(k) + 0.5) / 24.0);
vec2 u = vec2(cos(a), sin(a));
float e = max(skyEdge(moon, u), 0.0);
if (e >= 1.0) continue;
float q = 1.0 - e * e;
sum += vec3(u * 0.5 * (e + 1.0), 1.0) * (step_ / 24.0 * (q * 0.175 + q * sqrt(q) * 0.65 / 3.0));
}
if (sum.z > 0.0) o = vec4(sum.xy / sum.z, sum.z, step_);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-beads.frag",kind:"buffer",params:[],buffers:[]},Do=Object.freeze(Object.defineProperty({__proto__:null,default:Co},Symbol.toStringTag,{value:"Module"})),Ho={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
uniform float uActivity;
vec3 onSphere(float lat, float lon) { return vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon)); }
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
int i = c.y * 16 + c.x;
o = vec4(0.0, 0.0, 0.9, 0.0);
if (i < 160) {
float z = -1.0 + 2.0 * (float(i) + 0.5) / 160.0, ph = float(i) * 2.3999632, r = sqrt(1.0 - z * z);
vec3 d = vec3(r * cos(ph), z, r * sin(ph));
float cap = (1.0 - 0.75 * uActivity) * sign(z) * pow(abs(z), 5.0) * 0.10;
o = vec4(normalize(d) * 0.88, cap + (0.010 + 0.02 * uActivity) * sunFbm(d * 2.2 + vec3(sunSeed(uSeed) * 3.7, 0.0, 0.0), 2) * 2.0);
return;
}
int want = (i - 160) / 8, k = (i - 160) % 8, regions = int(3.0 + uActivity * 13.0);
if (want >= regions) return;
uvec2 s = uvec2(0u, uint(uSeed) * 7919u + 12345u);
for (int j = 0; j < 20; j++) sunNext(s);
for (int a = 0; a <= want; a++) {
float hem = (a & 1) == 1 ? 1.0 : -1.0;
float lat = hem * (0.18 + 0.38 * sunNext(s)), lon = 2.0 * SUN_PI * (float(a) * 0.381966 + 0.25 * sunNext(s));
float size = 0.09 + 0.15 * sunNext(s), q = (0.10 + 0.22 * sunNext(s)) * (0.5 + 0.7 * uActivity);
float lean = 0.15 + 0.5 * abs(lat) + 0.175 * sunGauss(s), lead = hem > 0.0 ? -1.0 : 1.0;
for (int m = 0; m < 4; m++) {
float j = size * 0.35, x1 = sunGauss(s), y1 = sunGauss(s), x2 = sunGauss(s), y2 = sunGauss(s);
if (a < want) continue;
if (k == 2 * m) o = vec4(onSphere(lat - hem * size * sin(lean) * 0.5 + j * y1 * 0.6, lon + size * cos(lean) * 0.5 + j * x1 * 0.6) * 0.955, q * lead * 0.28);
if (k == 2 * m + 1) o = vec4(onSphere(lat + hem * size * sin(lean) * 0.9 + j * y2, lon - size * cos(lean) * 0.9 + j * x2) * 0.94, -q * lead * 0.25);
}
}
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-charges.frag",kind:"buffer",params:[{kind:"float",name:"uActivity",label:"solar activity",min:.2,max:1,step:.05,def:.75}],buffers:[]},Mo=Object.freeze(Object.defineProperty({__proto__:null,default:Ho},Symbol.toStringTag,{value:"Module"})),No={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
uniform sampler2D uLines;
uniform sampler2D uSources;
uniform sampler2D uMean;
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
int line = c.y * 192 + c.x;
vec2 mean = sunMean(uMean);
vec3 d = texelFetch(uLines, sunTexel(line, 0), 0).xyz, end = texelFetch(uLines, sunTexel(line, SUN_POINTS - 1), 0).xyz, cross_ = end;
float top = 1.0, found = 0.0;
for (int k = 1; k < SUN_POINTS; k++) {
vec3 p = texelFetch(uLines, sunTexel(line, k), 0).xyz;
float r = length(p);
top = max(top, r);
if (found == 0.0 && r > SUN_TOP * 0.97) { cross_ = p; found = 1.0; }
}
bool open = top > SUN_TOP * 1.2;
float foot = length(sunField(uSources, d)) / mean.x;
d = normalize(d);
uvec2 s = sunStream(line, uSeed, 29u);
float strand = exp(2.7 * sunFbm(d * 7.0, 3) + 0.95 * sunNoise(d * 38.0) + 0.15 * sunGauss(s)), w;
if (open) {
vec3 way = normalize(cross_);
float sheet = length(sunField(uSources, way * (SUN_TOP * 0.96))) / mean.y;
float ray = exp(2.1 * sunFbm(normalize(end) * 5.5 + vec3(2.0, 7.0, sunSeed(uSeed)), 3) + 0.9 * sunNoise(normalize(end) * 31.0));
strand /= 1.0 + 0.16 * strand;
ray /= 1.0 + 0.10 * ray;
w = strand * ray * (0.055 + 2.9 * exp(-sheet / 0.17) + 0.07 * min(2.5, foot));
} else w = top < 1.012 ? 0.0 : strand * (0.55 + 0.55 * min(3.0, foot) * exp(-(top - 1.0) / 0.25) + 0.85 * (top - 1.0));
w /= min(1.0, 0.30 + 0.35 * foot) * 0.9 + 0.1;
o = vec4(w / (1.0 + 0.12 * w), min(3.0, foot), open ? 1.0 : 0.0, float(sunMix(uint(line) + 5u) & 0xffffu) / 65536.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-info.frag",kind:"buffer",params:[],buffers:[{name:"uLines",pass:"lines",label:"lines"},{name:"uSources",pass:"sources",label:"sources"},{name:"uMean",pass:"mean",label:"mean"}]},jo=Object.freeze(Object.defineProperty({__proto__:null,default:No},Symbol.toStringTag,{value:"Module"})),Wo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
uniform sampler2D uLines;
uniform sampler2D uSources;
uniform sampler2D uMean;
vec4 foot(int line) {
uvec2 s = sunStream(line, uSeed, 11u);
float mean = sunMean(uMean).x;
vec3 d = vec3(0.0, 1.0, 0.0), b = vec3(0.0);
for (int t = 0; t < 7; t++) {
d = sunDir(s);
b = sunField(uSources, d * 1.004);
if (sunNext(s) <= 0.30 + 0.35 * length(b) / mean) break;
}
return vec4(d * 1.004, dot(b, d) > 0.0 ? 1.0 : -1.0);
}
vec4 next(vec4 p, int point) {
float sense = sign(p.w), state = abs(p.w);
vec3 x = p.xyz;
for (int q = 0; q < 2 && state < 2.5; q++) {
float r = length(x);
if (r < 1.0 && point > 1) { state = 3.0; break; }
if (r > SUN_EDGE) { state = 4.0; break; }
if (state > 1.5 || r > SUN_TOP * 0.97) { state = 2.0; x *= 1.0 + min(0.16, 0.03 + 0.3 * (r - SUN_TOP * 0.97)); continue; }
float h = sense * min(0.020 * (1.0 + 1.6 * (r - 1.0)), 0.10);
vec3 b = normalize(sunField(uSources, x) + 1e-20), m = normalize(sunField(uSources, x + b * (0.5 * h)) + 1e-20);
float cut = min(1.0, 0.11 / (length(m - b) + 1e-6));
x += normalize(mix(b, m, cut)) * (h * cut);
}
return vec4(x, sense * state);
}
vec3 at(int line, int k) { return texelFetch(uLines, sunTexel(line, clamp(k, 0, SUN_POINTS - 1)), 0).xyz; }
vec3 along(int line, float t) {
int k = min(int(t), SUN_POINTS - 2);
float f = t - float(k);
vec3 a = at(line, k - 1), b = at(line, k), c = at(line, k + 1), d = at(line, k + 2);
return b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a)));
}
int window(int line, float t) {
float r = length(along(line, t));
int k = int(t), h = int(7.0 * clamp((r - 1.0) * 0.8, 0.0, 1.0) * (r < SUN_TOP ? 1.0 : max(0.25, 1.0 - (r - SUN_TOP) * 0.25)));
return max(min(min(h, k), SUN_POINTS - 2 - k), 0);
}
vec3 shaped(int line, float t, bool open, int h) {
vec3 p = along(line, t);
if (!open) return p;
float r = length(p);
int k = int(t);
vec3 a = vec3(0.0);
for (int i = -h; i <= h; i++) a += mix(at(line, k + i), at(line, k + i + 1), t - float(k));
vec3 n = normalize(a);
vec3 w = vec3(sunFbm(n * 2.3 + vec3(r * 0.22, 3.0, 1.0), 2), sunFbm(n * 2.3 + vec3(8.0, r * 0.22, 2.0), 2), sunFbm(n * 2.3 + vec3(4.0, 6.0, r * 0.22), 2));
w -= n * dot(w, n);
return normalize(n + w * (0.13 * min(1.0, (r - 1.0) * 0.35))) * r;
}
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord), at_ = sunPlace(c, 8);
int line = at_.x, k = at_.y, now = uSubstep + 1;
if (uInit == 1) { o = k == 0 ? foot(line) : vec4(0.0); return; }
if (now < SUN_POINTS) {
o = k == now ? next(texelFetch(uLines, sunTexel(line, k - 1), 0), k) : texelFetch(uLines, c, 0);
return;
}
float state = abs(texelFetch(uLines, sunTexel(line, SUN_POINTS - 1), 0).w);
bool open = state > 3.5 || (state > 1.5 && state < 2.5);
int a = 0, b = SUN_POINTS - 1;
for (int i = 0; i < 6; i++) {
int m = (a + b) / 2;
float w = abs(texelFetch(uLines, sunTexel(line, m), 0).w);
if (w > 2.5) b = m; else a = m;
}
if (b > 1 && at(line, b) == at(line, b - 1)) b--;
float last = float(b), t = float(k) / float(SUN_POINTS - 1) * last, e = last * 0.25 / float(SUN_POINTS);
int h = window(line, t);
vec3 d = shaped(line, min(t + e, last), open, h) - shaped(line, max(t - e, 0.0), open, h);
o = vec4(shaped(line, t, open, h), sunPack(d / max(length(d), 1e-9) + vec3(0.0, 0.0, 1e-6)));
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-lines.frag",kind:"buffer",params:[],buffers:[{name:"uLines",pass:"lines",label:"lines"},{name:"uSources",pass:"sources",label:"sources"},{name:"uMean",pass:"mean",label:"mean"}]},Go=Object.freeze(Object.defineProperty({__proto__:null,default:Wo},Symbol.toStringTag,{value:"Module"})),Xo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
uniform sampler2D uSources;
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
vec2 m = vec2(0.0);
for (int j = 0; j < 16; j++) {
float i = float((c.y * 8 + c.x) * 16 + j), z = -1.0 + 2.0 * (i + 0.5) / 1024.0, p = i * 2.3999632, r = sqrt(1.0 - z * z);
vec3 d = vec3(r * cos(p), z, r * sin(p));
m += vec2(length(sunField(uSources, d * 1.01)), length(sunField(uSources, d * SUN_TOP * 0.97)));
}
o = vec4(m / 16.0, 0.0, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-mean.frag",kind:"buffer",params:[],buffers:[{name:"uSources",pass:"sources",label:"sources"}]},Vo=Object.freeze(Object.defineProperty({__proto__:null,default:Xo},Symbol.toStringTag,{value:"Module"})),Ko={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
uniform sampler2D uCharges;
void mainImage(out vec4 o, in vec2 fragCoord) {
ivec2 c = ivec2(fragCoord);
o = vec4(0.0);
if (c.x >= 16) return;
float total = 0.0;
for (int i = 0; i < SUN_SOURCES; i++) total += texelFetch(uCharges, ivec2(i & 15, i >> 4), 0).w;
bool image = c.y >= 16;
vec4 p = texelFetch(uCharges, ivec2(c.x, c.y & 15), 0);
if ((c.y & 15) * 16 + c.x < 160) p.w -= total / 160.0;
float r = length(p.xyz);
o = image ? vec4(p.xyz * (SUN_TOP * SUN_TOP / (r * r)), -p.w * SUN_TOP / r) : p;
}
out vec4 pa_fragColor;
void main() {
vec2 pix = floor(gl_FragCoord.xy);
paPixel = pix;
paSample = uFrame * max(uSubsteps, 1) + uSubstep;
paSeedRng(pix, paSample, uSeed);
vec4 c = vec4(0.0);
mainImage(c, pix + 0.5);
pa_fragColor = c;
}`,map:[],entry:"artwork/022-totality/buffer-sources.frag",kind:"buffer",params:[],buffers:[{name:"uCharges",pass:"charges",label:"charges"}]},Jo=Object.freeze(Object.defineProperty({__proto__:null,default:Ko},Symbol.toStringTag,{value:"Module"})),Qo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
const float SKY_MOON = 1.030;
const int SKY_KEYS = 10;
const vec2 SKY_PATH[SKY_KEYS] = vec2[SKY_KEYS](vec2(0.0, 0.30), vec2(6.0, 0.060), vec2(9.0, 0.0318), vec2(11.5, 0.0292),
vec2(14.0, 0.020), vec2(36.0, -0.020), vec2(38.5, -0.0292), vec2(41.0, -0.0318), vec2(44.0, -0.060), vec2(50.0, -0.30));
float skyClock(float time) {
float s = mod(time + 0.4, 100.0);
return s > 50.0 ? 100.0 - s : s;
}
vec2 skyMoon(float time) {
float s = skyClock(time), t = SKY_PATH[SKY_KEYS - 1].y;
for (int i = 1; i < SKY_KEYS; i++) {
vec2 a = SKY_PATH[i - 1], b = SKY_PATH[i];
if (s <= b.x) { t = mix(a.y, b.y, smoothstep(a.x, b.x, s)); break; }
}
const float way = 0.72;
return -t * vec2(cos(way), sin(way)) + 0.006 * vec2(-sin(way), cos(way));
}
float skyTint(float time) {
float s = skyClock(time);
return smoothstep(18.0, 26.0, s) * (1.0 - smoothstep(29.0, 35.5, s));
}
float skyLongitude(float time, float face) { return radians(face) + (time - 12.0) * 0.012; }
float skyRidge(float turn, float n, int salt) {
float x = turn * n, i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
return mix(sunHash(int(mod(i, n)), salt, 7), sunHash(int(mod(i + 1.0, n)), salt, 7), f) * 2.0 - 1.0;
}
float skyLimb(float angle) {
float x = fract(angle / (2.0 * SUN_PI) + 1.0);
return SKY_MOON + 0.0019 * (0.50 * skyRidge(x, 23.0, 1) + 0.42 * skyRidge(x, 61.0, 2) + 0.34 * skyRidge(x, 149.0, 3) + 0.24 * skyRidge(x, 367.0, 4));
}
float skyEdge(vec2 moon, vec2 u) {
float d = dot(moon, u), l = skyLimb(atan(u.y * SKY_MOON - moon.y, u.x * SKY_MOON - moon.x)), q = d * d - dot(moon, moon) + l * l;
return q > 0.0 ? d + sqrt(q) : -1.0;
}
float skyDisc(float r) { return 0.35 + 0.65 * sqrt(max(0.0, 1.0 - r * r)); }
uniform sampler2D uMesh;
uniform sampler2D uBeads;
uniform float uIron;
uniform float uGlare;
uniform float uContrast;
uniform float uFlame;
uniform float uFace;
uniform float uMoonX;
uniform float uMoonY;
const float PIX = 134.4;
const vec2 RAY[17] = vec2[17](vec2(0.679, 28.649), vec2(0.801, 36.593), vec2(0.740, 50.335), vec2(0.594, 46.208), vec2(0.972, 45.013),
vec2(0.792, 49.132), vec2(0.858, 47.683), vec2(0.750, 44.628), vec2(0.945, 32.800), vec2(0.601, 45.341), vec2(0.690, 40.575),
vec2(0.773, 52.299), vec2(0.770, 37.078), vec2(0.691, 48.246), vec2(0.643, 43.655), vec2(0.597, 37.778), vec2(0.723, 30.284));
vec3 scatter(vec2 d, float soft) {
vec3 r = length(d) * vec3(1.0 / 1.06, 1.0, 1.0 / 0.93), s = r * r + soft * soft, a = 1.0 + s / 9.0, b = 1.0 + s / 1764.0;
float turn = atan(d.y, d.x) / SUN_PI * 17.0, i = floor(turn + 0.5);
vec2 ray = RAY[int(i) + (i < 0.0 ? 17 : i > 16.0 ? -17 : 0)];
vec3 fine = 0.55 + 0.010 * r, wide = sqrt(fine * fine + 0.8 * soft * soft), q = r * sin((turn - i) * SUN_PI / 17.0) / wide;
return 0.0045 / (a * sqrt(sqrt(a))) + 0.00013 / (b * sqrt(b)) + 0.00022 * ray.x * fine / wide * exp(-q * q - r / ray.y);
}
float ring(float r) {
float x = log(r);
return exp(7.8318 + x * (-5.2893 + x * (-4.3722 + x * (5.3308 - 1.4931 * x))) + 1.0483 * exp(-(r - 1.0) / 0.1));
}
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
vec2 x = artCoord(fragCoord) / SUN_ART;
float r = length(x), rr = max(r, 1.0), px = pxSize() / SUN_ART;
vec2 u = x / max(r, 1e-5), moon = skyMoon(uTime) + vec2(uMoonX, uMoonY) / SUN_ART;
vec4 mesh = texelFetch(uMesh, ivec2(gl_FragCoord.xy), 0);
float law = (2.565 * pow(rr, -17.0) + 1.425 * pow(rr, -7.0) + 0.0532 * pow(rr, -2.5)) / 4.043;
float over = min(mesh.x / ring(rr), 50.0);
over /= pow(1.0 + pow(over / 2.5, 4.0), 0.15);
float light = pow(law, 0.53) * (1.0 - 0.5 * exp(-(rr - 1.0) / 0.16)) * (0.015 + 1.30 * pow(over, uContrast));
vec3 col = light * vec3(0.93, 0.97, 1.03);
float iron = clamp(2.0 * uIron - 1.0 + skyTint(uTime) * (1.0 - abs(2.0 * uIron - 1.0)), 0.0, 1.0);
float closed = mesh.y / (mesh.y + mesh.z + 1e-6);
col = mix(col, light * 1.35 * mix(vec3(1.42, 0.34, 0.19), vec3(0.16, 1.12, 0.66), closed), iron);
float gas = 1.0 - exp(-mesh.w * uFlame), a = atan(x.y, x.x);
float spikes = 0.5 + 0.5 * sin(a * 900.0 + 3.0 * sin(a * 171.0));
col = col * (1.0 - 0.85 * min(1.0, gas * 2.2)) + pow(gas, 0.85) * vec3(2.5, 0.40, 0.70);
col += step(0.985, r) * exp(-max(r - 1.0, 0.0) / (0.0045 + 0.0035 * spikes)) * 1.5 * vec3(2.1, 0.32, 0.48);
vec2 m = x - moon;
float rm = length(m), seen = clamp((rm - skyLimb(atan(m.y, m.x))) / px + 0.5, 0.0, 1.0);
float e = skyEdge(moon, u), bare;
if (r < 1.0 - px) bare = seen;
else if (e < 0.0) bare = clamp((1.0 - r) / px + 0.5, 0.0, 1.0) * seen;
else bare = clamp((min(1.0, r + 0.5 * px) - max(e, r - 0.5 * px)) / px, 0.0, 1.0);
vec3 sun = min(bare * 9000.0, 90.0) * skyDisc(min(r, 1.0)) * vec3(1.0, 0.955, 0.88);
float flux = 0.0;
vec3 glare = vec3(0.0);
for (int i = 0; i < 49; i++) {
vec4 b = texelFetch(uBeads, ivec2(i % 7, i / 7), 0);
if (b.z <= 0.0) continue;
flux += b.z;
glare += b.z * scatter((x - b.xy) * PIX, b.w * PIX * 0.6);
}
glare *= uGlare * 9000.0 * PIX * PIX * 1.69 * vec3(1.0, 0.955, 0.88) / (1.0 + flux * 60.0);
float open = max(1.0 / (1.0 + pow(flux * 1000.0, 1.25)), 0.009);
vec3 night = max(0.0085 + 0.0036 * sunFbm(vec3(m * 2.1, 2.0), 4), 0.0) * (1.0 - 0.5 * pow(min(rm / SKY_MOON, 1.0), 5.0)) * vec3(0.70, 0.88, 1.2);
float low = exp(-3.0 - 6.0 * artCoord(fragCoord).y);
vec3 sky = vec3(0.0016, 0.0042, 0.0135) + low / (1.0 + 0.3 * low) * vec3(0.013, 0.0065, 0.0053);
col = mix(night, col + sky, seen);
vec2 cell = floor(x * 4.0), w = x * 4.0 - cell - 0.5;
ivec2 n = ivec2(cell);
if (r > 1.5 && sunHash(n.x, n.y, 9) < 0.13) {
vec2 q = (w - (vec2(sunHash(n.x, n.y, 10), sunHash(n.x, n.y, 11)) - 0.5) * 0.7) / (4.0 * px);
float size = SUN_ART * 0.001 / px;
col += min(0.02 / pow(sunHash(n.x, n.y, 12) + 0.03, 0.8), 0.8) * exp(-dot(q, q) / (0.3 + size * size));
}
fragColor = vec4((col + sun + glare) * open, 1.0);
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
vec4 prev = uAccumEnable == 1
? texelFetch(uAccumTex, ivec2(gl_FragCoord.xy), 0)
: vec4(0.0);
pa_fragColor = prev + acc;
}`,map:[],entry:"artwork/022-totality/main.frag",kind:"image",params:[{kind:"float",name:"uIron",label:"iron light: never, in mid totality, always",min:0,max:1,step:.005,def:.5},{kind:"float",name:"uGlare",label:"glare",min:0,max:2,step:.01,def:1},{kind:"float",name:"uContrast",label:"corona contrast",min:1,max:3,step:.01,def:1.85},{kind:"float",name:"uFlame",label:"prominences",min:0,max:2,step:.01,def:1},{kind:"float",name:"uFace",label:"longitude",min:-180,max:180,step:1.8,def:0},{kind:"float",name:"uMoonX",label:"moon, sideways",min:-.2,max:.2,step:.002,def:0},{kind:"float",name:"uMoonY",label:"moon, up",min:-.2,max:.2,step:.002,def:0}],buffers:[{name:"uMesh",pass:"mesh",label:"corona and prominences"},{name:"uBeads",pass:"beads",label:"what is left of the sun"}]},$o=Object.freeze(Object.defineProperty({__proto__:null,default:Qo},Symbol.toStringTag,{value:"Module"})),Yo={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
const float SKY_MOON = 1.030;
const int SKY_KEYS = 10;
const vec2 SKY_PATH[SKY_KEYS] = vec2[SKY_KEYS](vec2(0.0, 0.30), vec2(6.0, 0.060), vec2(9.0, 0.0318), vec2(11.5, 0.0292),
vec2(14.0, 0.020), vec2(36.0, -0.020), vec2(38.5, -0.0292), vec2(41.0, -0.0318), vec2(44.0, -0.060), vec2(50.0, -0.30));
float skyClock(float time) {
float s = mod(time + 0.4, 100.0);
return s > 50.0 ? 100.0 - s : s;
}
vec2 skyMoon(float time) {
float s = skyClock(time), t = SKY_PATH[SKY_KEYS - 1].y;
for (int i = 1; i < SKY_KEYS; i++) {
vec2 a = SKY_PATH[i - 1], b = SKY_PATH[i];
if (s <= b.x) { t = mix(a.y, b.y, smoothstep(a.x, b.x, s)); break; }
}
const float way = 0.72;
return -t * vec2(cos(way), sin(way)) + 0.006 * vec2(-sin(way), cos(way));
}
float skyTint(float time) {
float s = skyClock(time);
return smoothstep(18.0, 26.0, s) * (1.0 - smoothstep(29.0, 35.5, s));
}
float skyLongitude(float time, float face) { return radians(face) + (time - 12.0) * 0.012; }
float skyRidge(float turn, float n, int salt) {
float x = turn * n, i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
return mix(sunHash(int(mod(i, n)), salt, 7), sunHash(int(mod(i + 1.0, n)), salt, 7), f) * 2.0 - 1.0;
}
float skyLimb(float angle) {
float x = fract(angle / (2.0 * SUN_PI) + 1.0);
return SKY_MOON + 0.0019 * (0.50 * skyRidge(x, 23.0, 1) + 0.42 * skyRidge(x, 61.0, 2) + 0.34 * skyRidge(x, 149.0, 3) + 0.24 * skyRidge(x, 367.0, 4));
}
float skyEdge(vec2 moon, vec2 u) {
float d = dot(moon, u), l = skyLimb(atan(u.y * SKY_MOON - moon.y, u.x * SKY_MOON - moon.x)), q = d * d - dot(moon, moon) + l * l;
return q > 0.0 ? d + sqrt(q) : -1.0;
}
float skyDisc(float r) { return 0.35 + 0.65 * sqrt(max(0.0, 1.0 - r * r)); }
in vec3 vAt;
in vec2 vArc;
void mainFragment(out vec4 light) {
if (vAt.z < 0.0 && dot(vAt.xy, vAt.xy) < 1.0) discard;
light = vec4(0.0, 0.0, 0.0, vArc.y * max(0.0, 1.0 - vArc.x * vArc.x) * 1.5 * (0.00032 * 32768.0 / float(SUN_LINES)));
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/022-totality/mesh-arc.frag",kind:"mesh-frag",params:[],buffers:[]},Zo=Object.freeze(Object.defineProperty({__proto__:null,default:Yo},Symbol.toStringTag,{value:"Module"})),er={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
const float SKY_MOON = 1.030;
const int SKY_KEYS = 10;
const vec2 SKY_PATH[SKY_KEYS] = vec2[SKY_KEYS](vec2(0.0, 0.30), vec2(6.0, 0.060), vec2(9.0, 0.0318), vec2(11.5, 0.0292),
vec2(14.0, 0.020), vec2(36.0, -0.020), vec2(38.5, -0.0292), vec2(41.0, -0.0318), vec2(44.0, -0.060), vec2(50.0, -0.30));
float skyClock(float time) {
float s = mod(time + 0.4, 100.0);
return s > 50.0 ? 100.0 - s : s;
}
vec2 skyMoon(float time) {
float s = skyClock(time), t = SKY_PATH[SKY_KEYS - 1].y;
for (int i = 1; i < SKY_KEYS; i++) {
vec2 a = SKY_PATH[i - 1], b = SKY_PATH[i];
if (s <= b.x) { t = mix(a.y, b.y, smoothstep(a.x, b.x, s)); break; }
}
const float way = 0.72;
return -t * vec2(cos(way), sin(way)) + 0.006 * vec2(-sin(way), cos(way));
}
float skyTint(float time) {
float s = skyClock(time);
return smoothstep(18.0, 26.0, s) * (1.0 - smoothstep(29.0, 35.5, s));
}
float skyLongitude(float time, float face) { return radians(face) + (time - 12.0) * 0.012; }
float skyRidge(float turn, float n, int salt) {
float x = turn * n, i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
return mix(sunHash(int(mod(i, n)), salt, 7), sunHash(int(mod(i + 1.0, n)), salt, 7), f) * 2.0 - 1.0;
}
float skyLimb(float angle) {
float x = fract(angle / (2.0 * SUN_PI) + 1.0);
return SKY_MOON + 0.0019 * (0.50 * skyRidge(x, 23.0, 1) + 0.42 * skyRidge(x, 61.0, 2) + 0.34 * skyRidge(x, 149.0, 3) + 0.24 * skyRidge(x, 367.0, 4));
}
float skyEdge(vec2 moon, vec2 u) {
float d = dot(moon, u), l = skyLimb(atan(u.y * SKY_MOON - moon.y, u.x * SKY_MOON - moon.x)), q = d * d - dot(moon, moon) + l * l;
return q > 0.0 ? d + sqrt(q) : -1.0;
}
float skyDisc(float r) { return 0.35 + 0.65 * sqrt(max(0.0, 1.0 - r * r)); }
uniform sampler2D uArcs;
uniform float uFace;
out vec3 vAt;
out vec2 vArc;
void mainVertex(int inst, vec2 uv, out vec2 pos) {
int k = int(uv.x * 13.0 + 0.5);
vec4 p = texelFetch(uArcs, sunTexel(inst, k, 4), 0);
pos = vec2(9.0);
vAt = vec3(0.0);
vArc = vec2(0.0);
if (p.w <= 0.0) return;
float turn = skyLongitude(uTime, uFace), px = SUN_ART / pxSize();
vec3 a = texelFetch(uArcs, sunTexel(inst, max(k - 1, 0), 4), 0).xyz, d = texelFetch(uArcs, sunTexel(inst, min(k + 1, 13), 4), 0).xyz;
vec3 root = sunTurn(texelFetch(uArcs, sunTexel(inst, 0, 4), 0).xyz, turn);
if ((root.z < 0.0 && dot(root.xy, root.xy) < 0.9) || root.z > 0.6) return;
vec3 x = sunTurn(p.xyz, turn), t = sunTurn(d - a, turn);
float len = length(t), seen = length(t.xy), w = max(0.0038 * px, 1.0), h = 0.5 * w + 1.0, s = uv.y * 2.0 - 1.0, f = (float(k) + 0.5) / 14.0;
vAt = x;
vArc = vec2(s * h / (0.5 * w), len < 1e-7 ? 0.0 : p.w * 4.0 * f * (1.0 - f) * len / max(seen, 0.35 * len) * px / w);
pos = x.xy * SUN_ART + (seen > 1e-6 ? vec2(-t.y, t.x) / seen : vec2(1.0, 0.0)) * (s * h * pxSize());
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/022-totality/mesh-arc.vert",kind:"mesh-vert",params:[],buffers:[{name:"uArcs",pass:"arcs",label:"arcs"}]},tr=Object.freeze(Object.defineProperty({__proto__:null,default:er},Symbol.toStringTag,{value:"Module"})),ar={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
const float SKY_MOON = 1.030;
const int SKY_KEYS = 10;
const vec2 SKY_PATH[SKY_KEYS] = vec2[SKY_KEYS](vec2(0.0, 0.30), vec2(6.0, 0.060), vec2(9.0, 0.0318), vec2(11.5, 0.0292),
vec2(14.0, 0.020), vec2(36.0, -0.020), vec2(38.5, -0.0292), vec2(41.0, -0.0318), vec2(44.0, -0.060), vec2(50.0, -0.30));
float skyClock(float time) {
float s = mod(time + 0.4, 100.0);
return s > 50.0 ? 100.0 - s : s;
}
vec2 skyMoon(float time) {
float s = skyClock(time), t = SKY_PATH[SKY_KEYS - 1].y;
for (int i = 1; i < SKY_KEYS; i++) {
vec2 a = SKY_PATH[i - 1], b = SKY_PATH[i];
if (s <= b.x) { t = mix(a.y, b.y, smoothstep(a.x, b.x, s)); break; }
}
const float way = 0.72;
return -t * vec2(cos(way), sin(way)) + 0.006 * vec2(-sin(way), cos(way));
}
float skyTint(float time) {
float s = skyClock(time);
return smoothstep(18.0, 26.0, s) * (1.0 - smoothstep(29.0, 35.5, s));
}
float skyLongitude(float time, float face) { return radians(face) + (time - 12.0) * 0.012; }
float skyRidge(float turn, float n, int salt) {
float x = turn * n, i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
return mix(sunHash(int(mod(i, n)), salt, 7), sunHash(int(mod(i + 1.0, n)), salt, 7), f) * 2.0 - 1.0;
}
float skyLimb(float angle) {
float x = fract(angle / (2.0 * SUN_PI) + 1.0);
return SKY_MOON + 0.0019 * (0.50 * skyRidge(x, 23.0, 1) + 0.42 * skyRidge(x, 61.0, 2) + 0.34 * skyRidge(x, 149.0, 3) + 0.24 * skyRidge(x, 367.0, 4));
}
float skyEdge(vec2 moon, vec2 u) {
float d = dot(moon, u), l = skyLimb(atan(u.y * SKY_MOON - moon.y, u.x * SKY_MOON - moon.x)), q = d * d - dot(moon, moon) + l * l;
return q > 0.0 ? d + sqrt(q) : -1.0;
}
float skyDisc(float r) { return 0.35 + 0.65 * sqrt(max(0.0, 1.0 - r * r)); }
uniform float uThread;
in vec3 vAt;
in vec2 vAcross;
flat in vec4 vLine;
in float vLight;
float ply(float x, float salt) {
float i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
int s = int(salt * 65536.0);
return mix(sunHash(int(i), s, 3), sunHash(int(i) + 1, s, 3), f) * 2.0 - 1.0;
}
void mainFragment(out vec4 light) {
if (vAt.z < 0.0 && dot(vAt.xy, vAt.xy) < 1.0) discard;
float e = 1.0 - vAcross.x * vAcross.x;
if (e <= 0.0) discard;
float th = 1.0, x = vAcross.x * 0.5 + 0.5;
for (int k = 0; k < 3; k++) {
float n = 5.0 * exp2(float(k));
th *= 1.0 + uThread * smoothstep(0.9, 2.2, vAcross.y / n) * ply(x * n + float(k) * 37.0, vLine.w);
}
float v = vLine.x * vLight * e * 1.5 * th * th / (1.0 + uThread * uThread) * (32768.0 / float(SUN_LINES));
light = vec4(v, vLine.z < 0.5 ? v * (0.35 + 0.35 * vLine.y) : 0.0, vLine.z > 0.5 ? v : 0.0, 0.0);
}
out vec4 pa_fragColor;
void main() {
vec4 light = vec4(0.0);
mainFragment(light);
pa_fragColor = light;
}`,map:[],entry:"artwork/022-totality/mesh-line.frag",kind:"mesh-frag",params:[{kind:"float",name:"uThread",label:"threads in a strand",min:0,max:1,step:.005,def:.68}],buffers:[]},or=Object.freeze(Object.defineProperty({__proto__:null,default:ar},Symbol.toStringTag,{value:"Module"})),rr={code:`#version 300 es
precision highp float;
precision highp int;
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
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
uniform int uPointCount;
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
vec2 paRand2() { return vec2(paRand(), paRand()); }
vec3 paRand3() { return vec3(paRand(), paRand(), paRand()); }
float paStrat(int base) {
return fract(smpHalton(paSample + 1, base) + hash21(paPixel + float(base) * 17.13));
}
vec3 paRandDir() {
float z = paRand() * 2.0 - 1.0;
float a = paRand() * 6.283185307179586;
float r = sqrt(max(0.0, 1.0 - z * z));
return vec3(r * cos(a), r * sin(a), z);
}
vec2 artCoord(vec2 fragCoord) {
return (fragCoord - 0.5 * uFullRes) / min(uFullRes.x, uFullRes.y);
}
float pxSize() {
return 1.0 / min(uFullRes.x, uFullRes.y);
}
vec4 paWrap(sampler2D buf, ivec2 coord) {
ivec2 res = textureSize(buf, 0);
return texelFetch(buf, (coord % res + res) % res, 0);
}
vec4 paBilinear(sampler2D buf, vec2 uv) {
vec2 res = vec2(textureSize(buf, 0));
vec2 p = uv * res - 0.5;
vec2 f = fract(p);
ivec2 i = ivec2(floor(p));
vec4 a = paWrap(buf, i + ivec2(0, 0));
vec4 b = paWrap(buf, i + ivec2(1, 0));
vec4 c = paWrap(buf, i + ivec2(0, 1));
vec4 d = paWrap(buf, i + ivec2(1, 1));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 paUv(vec2 fragCoord) { return fragCoord / uFullRes; }
#define iTime uTime
#define iFrame uFrame
#define iMouse uMouse
#define iResolution vec3(uFullRes, 1.0)
precision highp sampler2D;
const float SUN_PI = 3.14159265;
const float SUN_ART = 0.145;
const float SUN_TOP = 2.5;
const float SUN_EDGE = 9.0;
const int SUN_SOURCES = 256;
const int SUN_POINTS = 64;
const int SUN_LINES = 36864;
uint sunMix(uint x) {
x ^= x >> 16; x *= 0x7feb352du;
x ^= x >> 15; x *= 0x846ca68bu;
return x ^ (x >> 16);
}
float sunHash(int x, int y, int z) {
return float(sunMix(uint(x) * 73856093u ^ sunMix(uint(y) * 19349663u ^ sunMix(uint(z) * 83492791u))) & 0xffffffu) / 16777215.0;
}
float sunNoise(vec3 p) {
vec3 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
ivec3 q = ivec3(i);
vec4 a = vec4(sunHash(q.x, q.y, q.z), sunHash(q.x + 1, q.y, q.z), sunHash(q.x, q.y + 1, q.z), sunHash(q.x + 1, q.y + 1, q.z));
vec4 b = vec4(sunHash(q.x, q.y, q.z + 1), sunHash(q.x + 1, q.y, q.z + 1), sunHash(q.x, q.y + 1, q.z + 1), sunHash(q.x + 1, q.y + 1, q.z + 1));
a = mix(a, b, f.z);
a.xy = mix(a.xy, a.zw, f.y);
return mix(a.x, a.y, f.x) * 2.0 - 1.0;
}
float sunFbm(vec3 p, int octaves) {
float a = 0.5, r = 0.0;
for (int i = 0; i < octaves; i++) { r += a * sunNoise(p); p = p * 2.03 + vec3(17, 5, 9); a *= 0.55; }
return r;
}
float sunSeed(int seed) { return float(seed % 997); }
float sunNext(inout uvec2 s) {
s ^= uvec2((s.x << 13) | (s.y >> 19), s.y << 13);
s ^= uvec2(s.x >> 7, (s.y >> 7) | (s.x << 25));
s ^= uvec2((s.x << 17) | (s.y >> 15), s.y << 17);
return float(s.x >> 8) / 16777216.0;
}
float sunGauss(inout uvec2 s) {
float r = 0.0;
for (int i = 0; i < 6; i++) r += sunNext(s);
return (r - 3.0) * 1.414;
}
vec3 sunDir(inout uvec2 s) {
float z = 2.0 * sunNext(s) - 1.0, p = 2.0 * SUN_PI * sunNext(s), r = sqrt(1.0 - z * z);
return vec3(r * cos(p), z, r * sin(p));
}
uvec2 sunStream(int i, int seed, uint salt) {
uvec2 s = uvec2(sunMix(uint(i) * 2654435761u + salt), sunMix(uint(i) + salt * 7919u + uint(seed) * 104729u) | 1u);
for (int k = 0; k < 4; k++) sunNext(s);
return s;
}
vec3 sunField(sampler2D src, vec3 x) {
vec3 b = vec3(0.0);
for (int i = 0; i < SUN_SOURCES; i++) {
ivec2 c = ivec2(i & 15, i >> 4);
vec4 p = texelFetch(src, c, 0), q = texelFetch(src, c + ivec2(0, 16), 0);
vec3 d = x - p.xyz;
float m = dot(d, d) + 4e-4;
b += d * (p.w / (m * sqrt(m)));
d = x - q.xyz;
m = dot(d, d) + 1e-4;
b += d * (q.w / (m * sqrt(m)));
}
return b;
}
vec2 sunMean(sampler2D parts) {
vec2 m = vec2(0.0);
for (int i = 0; i < 64; i++) m += texelFetch(parts, ivec2(i & 7, i >> 3), 0).xy;
return m / 64.0;
}
ivec2 sunTexel(int line, int point, int side) { return ivec2(line % 192 + 192 * (point % side), line / 192 + 192 * (point / side)); }
ivec2 sunTexel(int line, int point) { return sunTexel(line, point, 8); }
ivec2 sunPlace(ivec2 c, int side) { return ivec2(c.y % 192 * 192 + c.x % 192, c.y / 192 * side + c.x / 192); }
float sunPack(vec3 d) {
d /= abs(d.x) + abs(d.y) + abs(d.z);
vec2 q = d.z >= 0.0 ? d.xy : (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
q = floor((q * 0.5 + 0.5) * 4095.0 + 0.5);
return q.x + 4096.0 * q.y;
}
vec3 sunUnpack(float w) {
vec2 q = vec2(mod(w, 4096.0), floor(w / 4096.0)) / 4095.0 * 2.0 - 1.0;
vec3 d = vec3(q, 1.0 - abs(q.x) - abs(q.y));
if (d.z < 0.0) d.xy = (1.0 - abs(d.yx)) * vec2(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0);
return normalize(d);
}
vec3 sunTurn(vec3 p, float longitude) {
float c = cos(longitude), s = sin(longitude);
p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
c = cos(0.12); s = sin(0.12);
p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
c = cos(0.35); s = sin(0.35);
return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
}
const float SKY_MOON = 1.030;
const int SKY_KEYS = 10;
const vec2 SKY_PATH[SKY_KEYS] = vec2[SKY_KEYS](vec2(0.0, 0.30), vec2(6.0, 0.060), vec2(9.0, 0.0318), vec2(11.5, 0.0292),
vec2(14.0, 0.020), vec2(36.0, -0.020), vec2(38.5, -0.0292), vec2(41.0, -0.0318), vec2(44.0, -0.060), vec2(50.0, -0.30));
float skyClock(float time) {
float s = mod(time + 0.4, 100.0);
return s > 50.0 ? 100.0 - s : s;
}
vec2 skyMoon(float time) {
float s = skyClock(time), t = SKY_PATH[SKY_KEYS - 1].y;
for (int i = 1; i < SKY_KEYS; i++) {
vec2 a = SKY_PATH[i - 1], b = SKY_PATH[i];
if (s <= b.x) { t = mix(a.y, b.y, smoothstep(a.x, b.x, s)); break; }
}
const float way = 0.72;
return -t * vec2(cos(way), sin(way)) + 0.006 * vec2(-sin(way), cos(way));
}
float skyTint(float time) {
float s = skyClock(time);
return smoothstep(18.0, 26.0, s) * (1.0 - smoothstep(29.0, 35.5, s));
}
float skyLongitude(float time, float face) { return radians(face) + (time - 12.0) * 0.012; }
float skyRidge(float turn, float n, int salt) {
float x = turn * n, i = floor(x), f = x - i;
f = f * f * (3.0 - 2.0 * f);
return mix(sunHash(int(mod(i, n)), salt, 7), sunHash(int(mod(i + 1.0, n)), salt, 7), f) * 2.0 - 1.0;
}
float skyLimb(float angle) {
float x = fract(angle / (2.0 * SUN_PI) + 1.0);
return SKY_MOON + 0.0019 * (0.50 * skyRidge(x, 23.0, 1) + 0.42 * skyRidge(x, 61.0, 2) + 0.34 * skyRidge(x, 149.0, 3) + 0.24 * skyRidge(x, 367.0, 4));
}
float skyEdge(vec2 moon, vec2 u) {
float d = dot(moon, u), l = skyLimb(atan(u.y * SKY_MOON - moon.y, u.x * SKY_MOON - moon.x)), q = d * d - dot(moon, moon) + l * l;
return q > 0.0 ? d + sqrt(q) : -1.0;
}
float skyDisc(float r) { return 0.35 + 0.65 * sqrt(max(0.0, 1.0 - r * r)); }
uniform sampler2D uLines;
uniform sampler2D uInfo;
uniform float uFace;
uniform float uWidth;
out vec3 vAt;
out vec2 vAcross;
flat out vec4 vLine;
out float vLight;
void mainVertex(int inst, vec2 uv, out vec2 pos) {
vec4 line = texelFetch(uInfo, ivec2(inst % 192, inst / 192), 0);
vec4 p = texelFetch(uLines, sunTexel(inst, int(uv.x * float(SUN_POINTS - 1) + 0.5)), 0);
float turn = skyLongitude(uTime, uFace), px = SUN_ART / pxSize();
vec3 x = sunTurn(p.xyz, turn), t = sunTurn(sunUnpack(p.w), turn);
float r = length(x), open = line.z, s = uv.y * 2.0 - 1.0, seen = length(t.xy), toward = x.z / r;
float w = max(uWidth * r * (open > 0.5 ? 1.15 + 0.40 * min(r - 1.0, 1.5) : 1.0) * px, 1.0), h = 0.5 * w + 1.0;
float density = (1.0 / (r * r) + 0.8 * exp(-(r - 1.0) / 0.10)) * (1.0 - 0.5 * toward * toward);
if (open > 0.5) density *= smoothstep(0.985, 0.86, abs(toward)) * smoothstep(SUN_EDGE - 0.1, SUN_EDGE - 1.4, r);
vAt = x;
vLine = line;
vAcross = vec2(s * h / (0.5 * w), w);
vLight = density * smoothstep(0.04, 0.30, seen) / max(seen, 0.35) * px / w;
pos = x.xy * SUN_ART + vec2(-t.y, t.x) / max(seen, 1e-4) * (s * h * pxSize());
}
uniform float uViewport;
uniform float uGuard;
uniform vec2 uMeshGrid;
void main() {
int cell = gl_VertexID / 6, k = gl_VertexID - cell * 6, cols = int(uMeshGrid.x);
vec2 corner = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
vec2 uv = (vec2(float(cell % cols), float(cell / cols)) + corner) / uMeshGrid;
paPixel = vec2(float(gl_InstanceID), 0.0);
paSample = 0;
paSeedRng(paPixel, 0, uSeed);
vec2 pos = vec2(0.0);
mainVertex(gl_InstanceID, uv, pos);
vec2 px = pos * min(uFullRes.x, uFullRes.y) + 0.5 * uFullRes;
px = floor(px * 256.0 + 0.5) / 256.0 - uTileOrigin + uGuard;
gl_Position = vec4(px / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,map:[],entry:"artwork/022-totality/mesh-line.vert",kind:"mesh-vert",params:[{kind:"float",name:"uWidth",label:"strand width",min:.002,max:.02,step:2e-4,def:.0078}],buffers:[{name:"uLines",pass:"lines",label:"lines"},{name:"uInfo",pass:"info",label:"info"}]},nr=Object.freeze(Object.defineProperty({__proto__:null,default:rr},Symbol.toStringTag,{value:"Module"})),ir=["warm","finishes","develop","strata","regrow","fine","sorts"],cr=["ground","ink","about","knobs","lamp","carry","drag","deep","again"];function zt(r,e,t,o){const a=Object.keys(t).filter(n=>!o.includes(n));if(a.length)throw new Error(`${r}: meta.json ${e} has no "${a.join('", "')}" (it has ${o.join(", ")})`)}function lr(r,e,{params:t,stateful:o,poster:a}){zt(r,"run",e,ir);for(const[c,u]of[["warm",1],["develop",1],["strata",2],["sorts",2]]){const s=e[c];if(s!==void 0&&(!Number.isInteger(s)||s<u))throw new Error(`${r}: meta.json run.${c} is ${JSON.stringify(s)}; expected a whole number from ${u}`)}for(const c of["finishes","regrow","fine"])if(e[c]!==void 0&&typeof e[c]!="boolean")throw new Error(`${r}: meta.json run.${c} is ${JSON.stringify(e[c])}; expected true or false`);const n=["warm","finishes","develop","regrow","sorts"].filter(c=>e[c]!==void 0);if(!o&&n.length)throw new Error(`${r}: meta.json run.${n[0]} is about a simulation, and this piece has none`);if(e.finishes&&!a?.frame)throw new Error(`${r}: meta.json run.finishes needs a poster.frame to finish at`);const i=e.develop?["uPace","uLife"].filter(c=>!t.some(u=>u.name===c)):[];if(i.length)throw new Error(`${r}: meta.json run.develop needs the piece to declare ${i.join(" and ")}`)}function sr(r,e,{params:t}){zt(r,"site",e,cr);for(const a of["ground","ink"])if(!/^#[0-9a-f]{6}$/i.test(e[a]??""))throw new Error(`${r}: meta.json site.${a} is ${JSON.stringify(e[a])}; expected a colour like "#0d1820"`);if(typeof e.about!="string"||!e.about.trim())throw new Error(`${r}: meta.json site.about needs a sentence`);if(!Array.isArray(e.knobs)||e.knobs.length===0)throw new Error(`${r}: meta.json site.knobs needs a parameter`);const o=(a,n)=>t.some(i=>i.name===a&&n.includes(i.kind));for(const a of e.knobs){const[n,,i]=a.split("|");if(!o(n,["float","int"]))throw new Error(`${r}: meta.json site.knobs names ${n}, which is not a number this piece declares`);if(i!==void 0&&i!=="release")throw new Error(`${r}: meta.json site.knobs says "${i}" of ${n}; expected "release" or nothing`)}if(e.lamp!==void 0&&!(e.lamp.length===2&&e.lamp.every(a=>o(a,["float"]))))throw new Error(`${r}: meta.json site.lamp needs two float parameters, azimuth and height`);if(e.carry!==void 0){if(e.lamp)throw new Error(`${r}: meta.json site has a lamp and a carry, and one hand`);if(!(e.carry.length===2&&e.carry.every(a=>o(a,["float"]))&&e.drag))throw new Error(`${r}: meta.json site.carry needs two float parameters, across and up, and a site.drag that says what they move`)}if(e.drag!==void 0&&!((e.lamp||e.carry)&&typeof e.drag=="string"&&e.drag.trim()))throw new Error(`${r}: meta.json site.drag says what moving site.lamp or site.carry does; it needs words, and one of them`);if(e.deep!==void 0&&!(e.deep>=1))throw new Error(`${r}: meta.json site.deep is ${e.deep}; expected 1 or more`)}const L=["none","aces","reinhard","tanh","luma"];function ur(r){return{size:r?.bloom?.size??256,iterations:r?.bloom?.iterations??4}}const fr=/^\d{3}-[a-z0-9-]+$/;function vr(r,e){const t=e?.tonemap??"aces",o=L.indexOf(t);if(o<0)throw new Error(`${r}: meta.json display.tonemap is ${JSON.stringify(t)}; expected one of ${L.join(", ")}`);const a=e?.exposure??0;if(!Number.isFinite(a)||Math.abs(a)>8)throw new Error(`${r}: meta.json display.exposure is ${a}; expected -8..8 stops`);const n=e?.bloom??{},i=n.strength??0;if(!Number.isFinite(i)||i<0||i>2)throw new Error(`${r}: meta.json display.bloom.strength is ${i}; expected 0..2`);const c=n.size??256;if(!Number.isInteger(c)||c<32||c>1024)throw new Error(`${r}: meta.json display.bloom.size is ${c}; expected 32..1024 texels`);return[{kind:"float",name:"uDisplayExposure",label:"exposure",min:-8,max:8,step:.01,def:a},{kind:"float",name:"uBloomStrength",label:"bloom",min:0,max:1.5,step:.005,def:i},{kind:"float",name:"uBloomThreshold",label:"bloom threshold",min:0,max:4,step:.01,def:n.threshold??1},{kind:"enum",name:"uDisplayTonemap",label:"tonemap",options:L.map((u,s)=>({value:s,label:u})),def:o}]}function pr(r){const e=[],t=new Set;for(const o of r)for(const a of o.params)t.has(a.name)||(t.add(a.name),e.push(a));return e}function mr(r,e,t){const o=`artwork/${r}`;if(!fr.test(r))throw new Error(`${o}: directory must be named <id>-<slug>, e.g. 004-lattice`);const a=e,[n,...i]=r.split("-"),c=i.join("-");if(a?.id!==n)throw new Error(`${o}: meta.json id is ${JSON.stringify(a?.id)}, expected "${n}"`);if(a.slug!==void 0&&a.slug!==c)throw new Error(`${o}: meta.json slug is ${JSON.stringify(a.slug)}, expected "${c}"`);if(typeof a.title!="string"||a.title.length===0)throw new Error(`${o}: meta.json needs a title`);const u=new Set;for(const l of a.presets??[]){if(typeof l?.name!="string"||l.name.length===0)throw new Error(`${o}: meta.json has a preset with no name`);if(u.has(l.name))throw new Error(`${o}: meta.json has two presets named ${JSON.stringify(l.name)}`);u.add(l.name)}if(a.preset!==void 0&&!u.has(a.preset))throw new Error(`${o}: meta.json preset is ${JSON.stringify(a.preset)}, which is not one of its presets (${[...u].join(", ")||"none captured yet"})`);const s=t["main.frag"];if(!s)throw new Error(`${o}: no main.frag`);if(s.kind!=="image")throw new Error(`${o}: main.frag is a buffer pass; the image pass must be main.frag`);const v=new Set,f=(a.passes??[]).map(l=>{const p=t[l.shader];if(!p)throw new Error(`${o}: pass "${l.id}" names ${l.shader}, which is not in the directory (found: ${Object.keys(t).sort().join(", ")})`);if(p.kind!=="buffer"&&p.kind!=="points"&&p.kind!=="volume")throw new Error(`${o}: ${l.shader} is not a pass shader (name it buffer-*.frag to gather, points-*.vert to scatter, or volume-*.frag for a 3D grid)`);if(v.has(l.id))throw new Error(`${o}: two passes share the id "${l.id}"`);v.add(l.id);const x=p.kind==="points";if(x&&(!Number.isInteger(l.count)||l.count<1))throw new Error(`${o}: pass "${l.id}" draws points, so it needs a positive integer "count" (got ${JSON.stringify(l.count)})`);if(!x&&l.count!==void 0)throw new Error(`${o}: pass "${l.id}" is not a point pass, so "count" means nothing (a buffer pass covers its whole target)`);if(x&&l.substeps!==void 0&&l.substeps!==1)throw new Error(`${o}: pass "${l.id}" draws points, which hold no state between substeps; put the substeps on the buffer pass that feeds it`);if(l.static!==void 0&&(typeof l.static!="boolean"||l.static&&x))throw new Error(`${o}: pass "${l.id}" "static" must be true or false, and only on a buffer pass`);if(l.view!==void 0&&(typeof l.view!="boolean"||l.view&&p.kind!=="volume"&&(x||l.static)))throw new Error(`${o}: pass "${l.id}" "view" must be true or false, and only on a buffer or volume pass that is not static`);if(p.kind==="volume"){const{volume:y}=a,S=[...l.into??[],...l.mean??[],...p.buffers.map(F=>F.pass)].filter(F=>!y?.fields?.[F]);if(!y||!l.into?.length||S.length>0)throw new Error(`${o}: volume pass "${l.id}" needs "into", and every field it names in meta.json's "volume"${S.length?` (missing: ${S.join(", ")})`:""}`);return{id:l.id,shader:p,kind:"volume",size:y.grid[0],substeps:l.substeps??1,static:l.static??!1,volume:{config:y,into:l.into,mean:l.mean??[],solve:l.solve??!1,view:l.view??!1}}}return{id:l.id,shader:p,kind:x?"points":"buffer",count:l.count,size:l.size??512,substeps:l.substeps??1,static:l.static??!1,view:l.view??!1}}),m=a.passes??[],h=l=>f.some(p=>p.id===l&&p.view);if(f.forEach((l,p)=>{for(const{pass:x}of l.shader.buffers){const y=m.findIndex(S=>S.id===x);if(l.view&&x===l.id&&l.substeps<=1)throw new Error(`${o}: view pass "${l.id}" reads itself, which means something only with "substeps"`);if(l.view&&h(x)&&y>=p&&x!==l.id)throw new Error(`${o}: view pass "${l.id}" reads "${x}", which is not drawn before it`);if(!l.view&&l.kind!=="volume"&&h(x))throw new Error(`${o}: pass "${l.id}" steps, so it cannot read "${x}", which is drawn only for the picture`)}}),f.some(l=>l.kind==="volume")&&f.some(l=>l.kind!=="volume"))throw new Error(`${o}: volume passes and ordinary passes in one piece have no defined order`);const d=(a.meshes??[]).map(l=>{const p=t[`${l.shader}.vert`],x=t[`${l.shader}.frag`];if(p?.kind!=="mesh-vert"||x?.kind!=="mesh-frag")throw new Error(`${o}: mesh "${l.id}" needs both ${l.shader}.vert and ${l.shader}.frag, named mesh-*`);if(v.has(l.id))throw new Error(`${o}: two passes share the id "${l.id}"`);v.add(l.id);const y=l.count??1;if(![y,...l.grid??[0,0]].every(S=>Number.isInteger(S)&&S>0))throw new Error(`${o}: mesh "${l.id}" needs a "grid" of two positive integers and a positive "count"`);return{id:l.id,vert:p,frag:x,grid:l.grid,count:y}}),b=new Map(s.buffers.map(l=>[l.name,l]));for(const{vert:l,frag:p}of d)for(const x of[...l.buffers,...p.buffers]){if((b.get(x.name)??x).pass!==x.pass)throw new Error(`${o}: ${x.name} is buffer "${b.get(x.name).pass}" in one shader of the picture and "${x.pass}" in another`);if(x.pass!=="mesh"&&!v.has(x.pass))throw new Error(`${o}: a mesh reads buffer "${x.pass}", which is no pass`);b.set(x.name,x)}if(a.lockstep!==void 0){if(typeof a.lockstep!="boolean")throw new Error(`${o}: "lockstep" is ${JSON.stringify(a.lockstep)}; expected true or false`);if(a.lockstep){if(f.length<2)throw new Error(`${o}: "lockstep" needs two or more passes to interleave (have ${f.length})`);const l=f.filter(p=>p.kind==="points").map(p=>p.id);if(l.length)throw new Error(`${o}: "lockstep" interleaves buffer passes; ${l.join(", ")} draws points`);if([...new Set(f.map(p=>p.substeps))].length>1)throw new Error(`${o}: "lockstep" passes must share one substep count (${f.map(p=>`${p.id} ${p.substeps}`).join(", ")})`)}}if(a.precision!==void 0){if(a.precision!=="float32")throw new Error(`${o}: "precision" is ${JSON.stringify(a.precision)}; expected "float32"`);if(f.length===0)throw new Error(`${o}: "precision" is about simulation state, and this piece has no passes`)}const g=[...pr([s,...f.map(l=>l.shader),...d.flatMap(l=>[l.vert,l.frag])]),...vr(o,a.display)],T={params:g,stateful:f.some(l=>!l.view),poster:a.poster};return a.run&&lr(o,a.run,T),a.site&&sr(o,a.site,T),{id:a.id,title:a.title,dir:o,shader:s,meta:a,passes:f,meshes:d,buffers:[...b.values()],params:g}}const xr={code:`#version 300 es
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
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
}`,map:[],entry:"<bloom>",kind:"image",params:[],buffers:[]},hr={code:`#version 300 es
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
float remap(float x, float a, float b, float c, float d) {
return c + (d - c) * (x - a) / (b - a);
}
float remapc(float x, float a, float b, float c, float d) {
return c + (d - c) * sat((x - a) / (b - a));
}
mat2 rot2(float a) {
float c = cos(a), s = sin(a);
return mat2(c, -s, s, c);
}
mat3 rot3(vec3 axis, float a) {
float c = cos(a), s = sin(a), k = 1.0 - c;
vec3 u = normalize(axis);
return mat3(
c + u.x * u.x * k, u.x * u.y * k - u.z * s, u.x * u.z * k + u.y * s,
u.y * u.x * k + u.z * s, c + u.y * u.y * k, u.y * u.z * k - u.x * s,
u.z * u.x * k - u.y * s, u.z * u.y * k + u.x * s, c + u.z * u.z * k);
}
float safeDiv(float a, float b) { return a / (abs(b) < EPS ? sign(b + EPS) * EPS : b); }
vec2 safeNorm(vec2 v) { float l = length(v); return l < EPS ? vec2(0.0) : v / l; }
vec3 safeNorm(vec3 v) { float l = length(v); return l < EPS ? vec3(0.0) : v / l; }
float safePow(float x, float k) { return pow(max(x, 0.0), k); }
float quintic(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec3 quintic(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quinticD(vec2 t) {
return 30.0 * t * t * (t * (t - 2.0) + 1.0);
}
vec2 quinticDD(vec2 t) {
return 60.0 * t * (t * (2.0 * t - 3.0) + 1.0);
}
float impulse(float x, float k) { float h = k * x; return h * exp(1.0 - h); }
float parabola(float x, float k) { return safePow(4.0 * x * (1.0 - x), k); }
float almostIdentity(float x, float m, float n) {
if (x > m) return x;
float a = 2.0 * n - m;
float b = 2.0 * m - 3.0 * n;
float t = x / m;
return (a * t + b) * t * t + n;
}
float easeInOutCubic(float t) {
return t < 0.5 ? 4.0 * t * t * t : 1.0 - safePow(-2.0 * t + 2.0, 3.0) * 0.5;
}
float pingpong(float t) { return 1.0 - abs(2.0 * fract(t) - 1.0); }
float colLinearToSrgb1(float c) {
return c <= 0.0031308 ? c * 12.92 : 1.055 * safePow(c, 1.0 / 2.4) - 0.055;
}
float colSrgbToLinear1(float c) {
return c <= 0.04045 ? c / 12.92 : safePow((c + 0.055) / 1.055, 2.4);
}
vec3 colLinearToSrgb(vec3 c) {
return vec3(colLinearToSrgb1(c.r), colLinearToSrgb1(c.g), colLinearToSrgb1(c.b));
}
vec3 colSrgbToLinear(vec3 c) {
return vec3(colSrgbToLinear1(c.r), colSrgbToLinear1(c.g), colSrgbToLinear1(c.b));
}
vec3 colXyzToLinear(vec3 xyz) {
return vec3(
3.2406 * xyz.x - 1.5372 * xyz.y - 0.4986 * xyz.z,
-0.9689 * xyz.x + 1.8758 * xyz.y + 0.0415 * xyz.z,
0.0557 * xyz.x - 0.2040 * xyz.y + 1.0570 * xyz.z);
}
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
float colLuma(vec3 linear) { return colLinearToOklab(linear).x; }
float colLumaLinear(vec3 linear) { return dot(linear, vec3(0.2126, 0.7152, 0.0722)); }
uint hashU11(uint v) {
uint state = v * 747796405u + 2891336453u;
uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
return (word >> 22u) ^ word;
}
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
float hash11(float p) { return hashUnit(hashU11(floatBitsToUint(p))); }
float hash21(vec2 p) { return hashUnit(hashU22(floatBitsToUint(p)).x); }
float hash31(vec3 p) { return hashUnit(hashU33(floatBitsToUint(p)).x); }
vec2 hash12(float p) { return vec2(hashU22(uvec2(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec2 hash22(vec2 p) { return vec2(hashU22(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
vec3 hash23(vec2 p) { return vec3(hashU33(uvec3(floatBitsToUint(p), 0x9E3779B9u))) * (1.0 / 4294967296.0); }
vec3 hash33(vec3 p) { return vec3(hashU33(floatBitsToUint(p))) * (1.0 / 4294967296.0); }
float hash21s(vec2 p, int seed) {
return hashUnit(hashU33(uvec3(floatBitsToUint(p), uint(seed))).x);
}
vec2 hash22s(vec2 p, int seed) {
uvec3 h = hashU33(uvec3(floatBitsToUint(p), uint(seed)));
return vec2(h.xy) * (1.0 / 4294967296.0);
}
vec3 colDitherTpdf(vec2 pixel, float lsb) {
vec3 a = hash33(vec3(pixel, 0.0));
vec3 b = hash33(vec3(pixel, 1.0));
return (a - b) * lsb;
}
vec3 colDither(vec3 displayColor, vec2 pixel, float lsb) {
return displayColor + colDitherTpdf(pixel, lsb);
}
float colLsbFor(int bits) {
return 1.0 / (exp2(float(bits)) - 1.0);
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
vec3 colTonemapLuma(vec3 x) {
x = max(x, 0.0);
float y = dot(x, vec3(0.2126, 0.7152, 0.0722));
float ym = 1.0 - exp(-y);
vec3 o = x * (ym / max(y, 1.0e-12));
float over = max(max(o.r, max(o.g, o.b)) - 1.0, 0.0);
float t = over / (over + 0.6);
return sat(mix(o, vec3(ym), t));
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
else if (uDisplayTonemap == 4) lin = colTonemapLuma(lin);
vec3 display = colLinearToSrgb(lin);
display = colDither(display, floor(gl_FragCoord.xy) + uTileOrigin, uDitherLsb);
pa_fragColor = vec4(display, s.a);
}`,map:[],entry:"<resolve>",kind:"image",params:[],buffers:[]},Tt=`#version 300 es
precision highp float;
in vec4 paPointTint;
flat in float paPointSize;
out vec4 pa_fragColor;

void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float mask = paPointSize <= 1.5 ? 1.0 : smoothstep(1.0, 0.0, r);
    pa_fragColor = paPointTint * mask;
}
`,dr=`
precision highp sampler2D;
precision highp sampler3D;
uniform vec3 uVol;       // cells of the grid this pass writes
uniform int  uVolCols;   // tiles across its atlas
uniform int  uVolLayer;  // the slice being drawn into a solid field, or -1

/** The cell this fragment is. An atlas has spare tiles, and a border to fill. */
ivec3 paVoxel() {
    if (uVolLayer >= 0) return ivec3(gl_FragCoord.xy, uVolLayer);
    ivec3 n = ivec3(uVol);
    ivec2 p = ivec2(gl_FragCoord.xy), t = p / (n.xy + 2);
    ivec3 c = ivec3(p - t * (n.xy + 2) - 1, t.y * uVolCols + t.x);
    if (c.z >= n.z) discard;
    c.xy = (c.xy + n.xy) % n.xy;
    return c;
}
/** One cell of an atlas field on this grid, wrapped. */
vec4 paCellOf(sampler2D f, ivec3 c) {
    ivec3 n = ivec3(uVol);
    c = (c % n + n) % n;
    return texelFetch(f, ivec2((c.z % uVolCols) * (n.x + 2) + 1 + c.x, (c.z / uVolCols) * (n.y + 2) + 1 + c.y), 0);
}
/**
 * Between the cells of an atlas field: xy in hardware, z by hand. textureLod and
 * never texture: a field whose average is read has mipmaps, and derivatives
 * across an atlas would pick one of them.
 */
vec4 paTrilinearOf(sampler2D f, vec3 p, vec3 n, int cols) {
    p.xy = mod(p.xy, n.xy);
    float z = floor(p.z), w = p.z - z;
    int a = int(mod(z, n.z)), b = a + 1 == int(n.z) ? 0 : a + 1;
    vec2 s = 1.0 / vec2(textureSize(f, 0)), q = p.xy + 1.5, g = n.xy + 2.0;
    return mix(textureLod(f, (q + vec2(a % cols, a / cols) * g) * s, 0.0),
               textureLod(f, (q + vec2(b % cols, b / cols) * g) * s, 0.0), w);
}
vec4 paTrilinear(sampler2D f, vec3 p) { return paTrilinearOf(f, p, uVol, uVolCols); }
/** Average of a field this pass names under "mean" in meta.json. */
vec4 paMean(sampler2D f) {
    ivec3 n = ivec3(uVol);
    vec2 s = vec2(textureSize(f, 0));
    return textureLod(f, vec2(0.5), 20.0) * (s.x * s.y / float((n.x + 2) * (n.y + 2) * n.z));
}
`;function _t(r){return r.getExtension("EXT_color_buffer_float")?{internal:r.RGBA32F,type:r.FLOAT,name:"RGBA32F",usable:!0}:r.getExtension("EXT_color_buffer_half_float")?{internal:r.RGBA16F,type:r.HALF_FLOAT,name:"RGBA16F",usable:!0}:{internal:r.RGBA8,type:r.UNSIGNED_BYTE,name:"RGBA8",usable:!1}}function U(r,e,t,o){const a=r.createTexture();if(!a)throw new Error("createTexture failed");r.bindTexture(r.TEXTURE_2D,a),r.texStorage2D(r.TEXTURE_2D,1,e.internal,t,o),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);const n=r.createFramebuffer();if(!n)throw new Error("createFramebuffer failed");r.bindFramebuffer(r.FRAMEBUFFER,n),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0);const i=r.checkFramebufferStatus(r.FRAMEBUFFER);if(i!==r.FRAMEBUFFER_COMPLETE)throw new Error(`framebuffer incomplete: 0x${i.toString(16)} (${e.name} ${t}x${o})`);return r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindTexture(r.TEXTURE_2D,null),{tex:a,fbo:n}}class E{format;width=0;height=0;gl;t=null;constructor(e,t){this.gl=e,this.format=t??_t(e)}resize(e,t){return this.t&&this.width===e&&this.height===t?!1:(this.dispose(),this.t=U(this.gl,this.format,e,t),this.width=e,this.height=t,!0)}get read(){if(!this.t)throw new Error("Single used before resize()");return this.t}get write(){return this.read}swap(){}clear(){const{gl:e}=this;this.t&&(e.bindFramebuffer(e.FRAMEBUFFER,this.t.fbo),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null))}dispose(){this.t&&(this.gl.deleteFramebuffer(this.t.fbo),this.gl.deleteTexture(this.t.tex),this.t=null)}}class R{format;width=0;height=0;gl;a=null;b=null;constructor(e,t){this.gl=e,this.format=t??_t(e)}resize(e,t){return this.a&&this.width===e&&this.height===t?!1:(this.dispose(),this.a=U(this.gl,this.format,e,t),this.b=U(this.gl,this.format,e,t),this.width=e,this.height=t,!0)}get read(){if(!this.a)throw new Error("PingPong used before resize()");return this.a}get write(){if(!this.a)throw new Error("PingPong used before resize()");return this.b??=U(this.gl,this.format,this.width,this.height)}trim(){this.b&&(this.gl.deleteFramebuffer(this.b.fbo),this.gl.deleteTexture(this.b.tex),this.b=null)}swap(){const e=this.a;this.a=this.b,this.b=e}clear(){const{gl:e}=this;for(const t of[this.a,this.b])t&&(e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT));e.bindFramebuffer(e.FRAMEBUFFER,null)}dispose(){const{gl:e}=this;for(const t of[this.a,this.b])t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.tex));this.a=null,this.b=null}}function q(r,e){return r[e-1]??null}const br=[{re:/((?:ERROR|WARNING):\s*)\d+:(\d+):/g,prefix:1},{re:/^(\s*)\d+\((\d+)\)\s*:/gm,prefix:1},{re:/^(\s*)\d+:(\d+)\(\d+\):/gm,prefix:1}];function kt(r,e,t,o={}){const a=o.context??2,n=e.split(`
`),i=new Set;let c=r;for(const{re:s}of br)c=c.replace(s,(v,f,m)=>{const h=Number(m),d=q(t,h);return d?(i.add(h),`${f}${d.file}:${d.line}:`):v});const u=[];for(const s of[...i].sort((v,f)=>v-f)){const v=q(t,s);if(!v)continue;const f=Math.max(1,s-a),m=Math.min(n.length,s+a),h=String(v.line+(m-s)).length,d=[`--- ${v.file}:${v.line}`];for(let b=f;b<=m;b++){const g=q(t,b),T=String(g?g.line:b).padStart(h," "),l=b===s?">":" ";d.push(`${l} ${T} | ${n[b-1]??""}`)}u.push(d.join(`
`))}return u.length?`${c}

${u.join(`

`)}`:c}const B=`#version 300 es
void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function yr(r,e){return O(r,_(r,r.VERTEX_SHADER,e.code,e),_(r,r.FRAGMENT_SHADER,Tt,null),e)}function gr(r,e,t){return O(r,_(r,r.VERTEX_SHADER,e.code,e),_(r,r.FRAGMENT_SHADER,t.code,t),t)}class A extends Error{entry;constructor(e,t){super(e),this.name="ShaderCompileError",this.entry=t}}function _(r,e,t,o){const a=r.createShader(e);if(!a)throw new Error("createShader failed");if(r.shaderSource(a,t),r.compileShader(a),r.getShaderParameter(a,r.COMPILE_STATUS))return a;const n=r.getShaderInfoLog(a)??"(no log)";throw r.deleteShader(a),o?new A(kt(n,o.code,o.map),o.entry):new A(n,"<vertex>")}function O(r,e,t,o){const a=r.createProgram();if(!a)throw new Error("createProgram failed");if(r.attachShader(a,e),r.attachShader(a,t),r.linkProgram(a),r.deleteShader(e),r.deleteShader(t),!r.getProgramParameter(a,r.LINK_STATUS)){const n=r.getProgramInfoLog(a)??"(no log)";throw r.deleteProgram(a),new A(kt(n,o.code,o.map),o.entry)}return a}function k(r,e){return O(r,_(r,r.VERTEX_SHADER,B,null),_(r,r.FRAGMENT_SHADER,e.code,e),e)}class z{cache=new Map;gl;program;constructor(e,t){this.gl=e,this.program=t}loc(e){return this.cache.has(e)||this.cache.set(e,this.gl.getUniformLocation(this.program,e)),this.cache.get(e)??null}has(e){return this.loc(e)!==null}int(e,t){const o=this.loc(e);o&&this.gl.uniform1i(o,t)}float(e,t){const o=this.loc(e);o&&this.gl.uniform1f(o,t)}vec2(e,t,o){const a=this.loc(e);a&&this.gl.uniform2f(a,t,o)}vec3(e,t,o,a){const n=this.loc(e);n&&this.gl.uniform3f(n,t,o,a)}vec4(e,t,o,a,n){const i=this.loc(e);i&&this.gl.uniform4f(i,t,o,a,n)}}class Sr{gl;format;src;program=null;uniforms=null;vao;built=!1;size=256;iterations=4;spp=8;constructor(e,t){this.gl=e,this.vao=t,this.src=new R(e),this.format=this.src.format}setShader(e){const t=k(this.gl,e);this.program&&this.gl.deleteProgram(this.program),this.program=t,this.uniforms=new z(this.gl,t)}get ready(){return this.program!==null&&this.format.usable}get texture(){return this.built?this.src.read.tex:null}resize(e,t){const o=Math.max(1,Math.min(e,t)),a=Math.max(4,Math.round(this.size*e/o)),n=Math.max(4,Math.round(this.size*t/o));this.src.resize(a,n)&&(this.built=!1)}invalidate(){this.built=!1}build(e,t){const{gl:o}=this;if(!this.program||!this.uniforms||this.src.width===0)return;e(this.src.width,this.src.height,this.src.write.fbo,this.spp),this.src.swap(),o.useProgram(this.program),o.bindVertexArray(this.vao),o.activeTexture(o.TEXTURE0),this.uniforms.int("uSrc",0);const a=(n,i,c)=>{o.bindFramebuffer(o.FRAMEBUFFER,this.src.write.fbo),o.viewport(0,0,this.src.width,this.src.height),o.bindTexture(o.TEXTURE_2D,this.src.read.tex),this.uniforms.vec2("uStep",n,i),this.uniforms.int("uExtract",c),this.uniforms.float("uThreshold",t),this.uniforms.float("uInvSamples",1/this.spp),o.drawArrays(o.TRIANGLES,0,3),this.src.swap()};a(0,0,1);for(let n=0;n<this.iterations;n++){const i=1<<n;a(i,0,0),a(0,i,0)}o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),this.built=!0}dispose(){this.program&&this.gl.deleteProgram(this.program),this.program=null,this.uniforms=null,this.src.dispose()}}function zr(r){return r.getExtension("EXT_color_buffer_float")?r.getExtension("OES_texture_float_linear")?r.getParameter(r.MAX_DRAW_BUFFERS)<7?"seven outputs in one pass":null:"OES_texture_float_linear":"EXT_color_buffer_float"}function I(r){const e=Math.ceil(Math.sqrt(r[2]*(r[1]+2)/(r[0]+2)));return{n:r,cols:e,w:e*(r[0]+2),h:Math.ceil(r[2]/e)*(r[1]+2)}}class Tr{gl;passes=[];fields=new Map;config=null;grid=null;poisson=null;framebuffers=new Map;names=new WeakMap;count=0;shown="";queued=0;constructor(e){this.gl=e}get active(){return this.passes.length>0}has(e){return this.fields.has(e)}setPasses(e){this.dispose(),this.config=e[0]?.volume?.config??null,this.grid=this.config?.grid??null,this.passes=e.map(t=>{const o=k(this.gl,t.shader);return{...t,volume:t.volume,program:o,uniforms:new z(this.gl,o)}})}setGrid(e){const t=this.config?.grid;t&&(this.grid=e===null?t:t.map(o=>Math.round(o*e/t[0])),this.free())}allocate(){if(this.fields.size>0||!this.config||!this.grid)return;const{grid:e}=this,t=new Set(this.passes.flatMap(o=>o.volume.into.filter(a=>o.shader.buffers.some(n=>n.pass===a))));for(const[o,a]of Object.entries(this.config.fields)){const n=a.grid??e.map(s=>Math.round(s*(a.scale??1))),i=I(n),c=!a.solid&&this.passes.some(s=>s.volume.mean.includes(o)),u=()=>a.solid?this.solid(a.format,n):this.flat(a.format,i.w,i.h,c);this.fields.set(o,{name:o,config:a,at:i,tex:u(),other:t.has(o)?u():null})}this.passes.some(o=>o.volume.solve)&&(this.poisson=new _r(this.gl,I(e)))}flat(e,t,o,a){return Ut(this.gl,e,t,o,a)}solid(e,t){const{gl:o}=this,a=o.createTexture();if(!a)throw new Error("createTexture failed");return o.bindTexture(o.TEXTURE_3D,a),o.texStorage3D(o.TEXTURE_3D,1,Rt(o,e),t[0],t[1],t[2]),o.texParameteri(o.TEXTURE_3D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_3D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.bindTexture(o.TEXTURE_3D,null),a}target(e,t){const{gl:o}=this,a=`${e.map(c=>(this.names.has(c)||this.names.set(c,++this.count),this.names.get(c))).join()}:${t}`;let n=this.framebuffers.get(a);if(n)return n;n=o.createFramebuffer(),o.bindFramebuffer(o.FRAMEBUFFER,n),e.forEach((c,u)=>{t<0?o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+u,o.TEXTURE_2D,c,0):o.framebufferTextureLayer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+u,c,0,t)}),o.drawBuffers(e.map((c,u)=>o.COLOR_ATTACHMENT0+u));const i=o.checkFramebufferStatus(o.FRAMEBUFFER);if(i!==o.FRAMEBUFFER_COMPLETE)throw new Error(`volume framebuffer incomplete: 0x${i.toString(16)}`);return this.framebuffers.set(a,n),n}seed(e,t){const{gl:o}=this;this.allocate(),o.clearColor(0,0,0,0);for(const a of this.fields.values())for(const n of[a.tex,a.other])if(n)for(let i=a.config.solid?0:-1;i<(a.config.solid?a.at.n[2]:0);i++)o.bindFramebuffer(o.FRAMEBUFFER,this.target([n],i)),o.clear(o.COLOR_BUFFER_BIT);o.bindFramebuffer(o.FRAMEBUFFER,null),this.poisson?.clear();for(const a of this.passes)a.static&&this.draw(a,e,t);this.shown=""}step(e,t){for(const a of this.passes)!a.static&&!a.volume.view&&this.draw(a,e,t);this.shown="";const o=[...this.fields.values()].find(a=>!a.config.solid);if(++this.queued>=8&&o){const{gl:a}=this;a.bindFramebuffer(a.FRAMEBUFFER,this.target([o.tex],-1)),a.readPixels(0,0,1,1,a.RGBA,a.FLOAT,new Float32Array(4)),a.bindFramebuffer(a.FRAMEBUFFER,null),this.queued=0}}settle(e,t,o){const a=[t,e.frame,e.seed,e.quality].join();if(!(!this.active||this.fields.size===0||a===this.shown)){for(const n of this.passes)!n.static&&n.volume.view&&this.draw(n,e,o);this.shown=a,this.queued=0}}bind(e,t,o,a){const{gl:n}=this,i=this.fields.get(o);i&&(n.activeTexture(n.TEXTURE0+a),n.bindTexture(i.config.solid?n.TEXTURE_3D:n.TEXTURE_2D,i.tex),e.int(t,a))}draw(e,t,o){const{gl:a}=this,n=e.uniforms,i=e.volume.into.map(s=>this.fields.get(s)),{at:c,config:u}=i[0];for(const s of e.volume.mean)a.bindTexture(a.TEXTURE_2D,this.fields.get(s).tex),a.generateMipmap(a.TEXTURE_2D);a.useProgram(e.program),n.float("uTime",t.time),n.int("uFrame",t.frame),n.int("uSeed",t.seed),n.int("uQuality",t.quality),n.int("uSubsteps",e.substeps),n.vec3("uVol",c.n[0],c.n[1],c.n[2]),n.int("uVolCols",c.cols),o&&o(n);for(let s=0;s<e.substeps;s++){n.int("uSubstep",s),e.shader.buffers.forEach((f,m)=>this.bind(n,f.name,f.pass,m+1));const v=i.map(f=>f.other??f.tex);if(u.solid){a.viewport(0,0,c.n[0],c.n[1]);for(let f=0;f<c.n[2];f++)a.bindFramebuffer(a.FRAMEBUFFER,this.target(v,f)),n.int("uVolLayer",f),a.drawArrays(a.TRIANGLES,0,3)}else a.viewport(0,0,c.w,c.h),a.bindFramebuffer(a.FRAMEBUFFER,this.target(v,-1)),n.int("uVolLayer",-1),a.drawArrays(a.TRIANGLES,0,3);for(const f of i)f.other&&([f.tex,f.other]=[f.other,f.tex])}e.volume.solve&&(i[0].tex=this.poisson.solve(i[0].tex)),a.bindFramebuffer(a.FRAMEBUFFER,null),a.activeTexture(a.TEXTURE0)}read(e){const{gl:t}=this,o=this.fields.get(e);if(!o||o.config.solid)throw new Error(`no readable volume field "${e}"`);const{n:[a,n,i],cols:c,w:u,h:s}=o.at,v=new Float32Array(u*s*4),f=new Float32Array(a*n*i*4);t.bindFramebuffer(t.FRAMEBUFFER,this.target([o.tex],-1)),t.readPixels(0,0,u,s,t.RGBA,t.FLOAT,v),t.bindFramebuffer(t.FRAMEBUFFER,null);for(let m=0;m<i;m++)for(let h=0;h<n;h++){const d=((Math.floor(m/c)*(n+2)+1+h)*u+m%c*(a+2)+1)*4;f.set(v.subarray(d,d+a*4),(m*n+h)*a*4)}return{width:a,height:n*i,data:f}}free(){const{gl:e}=this;for(const t of this.framebuffers.values())e.deleteFramebuffer(t);this.framebuffers.clear();for(const t of this.fields.values())e.deleteTexture(t.tex),t.other&&e.deleteTexture(t.other);this.fields.clear(),this.poisson?.dispose(),this.poisson=null}dispose(){this.free();for(const e of this.passes)this.gl.deleteProgram(e.program);this.passes=[],this.config=null}}function Rt(r,e){return{rgba16f:r.RGBA16F,r16f:r.R16F,rg16f:r.RG16F,r32f:r.R32F,r8:r.R8}[e]}function Ut(r,e,t,o,a){const n=r.createTexture();if(!n)throw new Error("createTexture failed");return r.bindTexture(r.TEXTURE_2D,n),r.texStorage2D(r.TEXTURE_2D,a?Math.floor(Math.log2(Math.max(t,o)))+1:1,Rt(r,e),t,o),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,a?r.LINEAR_MIPMAP_NEAREST:r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindTexture(r.TEXTURE_2D,null),n}class _r{gl;levels=[];programs={};fbos=new Map;constructor(e,t){this.gl=e;for(let n=t;;n=I(n.n.map(i=>i>>1))){const i=()=>Ut(e,"r32f",n.w,n.h,!1);if(this.levels.push({at:n,p:i(),next:i(),d:i(),r:i()}),n.n.some(c=>c%2===1)||n.n[0]<=8)break}const o="float around(sampler2D p, ivec3 c) { ivec2 e = ivec2(1, 0); return paCellOf(p, c + e.xyy).x + paCellOf(p, c - e.xyy).x + paCellOf(p, c + e.yxy).x + paCellOf(p, c - e.yxy).x + paCellOf(p, c + e.yyx).x + paCellOf(p, c - e.yyx).x; }",a=(n,i)=>{const c=`#version 300 es
precision highp float;
precision highp int;
${dr}
uniform sampler2D uA, uB; uniform float uH2; uniform vec3 uFrom; uniform int uFromCols; out vec4 o;
${o}
void main() { ivec3 c = paVoxel(); ${i} }`,u=k(e,{code:c,map:[],entry:`<poisson ${n}>`});this.programs[n]={program:u,u:new z(e,u)}};a("smooth","o = vec4(mix(paCellOf(uA, c).x, (around(uA, c) - uH2 * paCellOf(uB, c).x) / 6.0, 0.857));"),a("first","o = vec4(-uH2 * paCellOf(uB, c).x / 6.0 * 0.857);"),a("residual","o = vec4(paCellOf(uB, c).x - (around(uA, c) - 6.0 * paCellOf(uA, c).x) / uH2);"),a("down","o = vec4(paTrilinearOf(uA, vec3(c) * 2.0 + 0.5, uFrom, uFromCols).x);"),a("up","o = vec4(paCellOf(uA, c).x + paTrilinearOf(uB, vec3(c) * 0.5 - 0.25, uFrom, uFromCols).x);")}target(e){const{gl:t}=this;let o=this.fbos.get(e);return o||(o=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),this.fbos.set(e,o)),o}run(e,t,o,a,n,i){const{gl:c}=this,{program:u,u:s}=this.programs[e],{at:v}=this.levels[t];c.useProgram(u),c.bindFramebuffer(c.FRAMEBUFFER,this.target(o)),c.viewport(0,0,v.w,v.h),[a,n].forEach((f,m)=>{f&&(c.activeTexture(c.TEXTURE1+m),c.bindTexture(c.TEXTURE_2D,f),s.int(m?"uB":"uA",1+m))}),s.vec3("uVol",v.n[0],v.n[1],v.n[2]),s.int("uVolCols",v.cols),s.int("uVolLayer",-1),s.float("uH2",4**t),i&&(s.vec3("uFrom",i.n[0],i.n[1],i.n[2]),s.int("uFromCols",i.cols)),c.drawArrays(c.TRIANGLES,0,3)}smooth(e,t){const o=this.levels[e];for(let a=0;a<t;a++)this.run("smooth",e,o.next,o.p,o.d),[o.p,o.next]=[o.next,o.p]}cycle(e){const t=this.levels[e],o=this.levels[e+1];if(e>0&&this.run("first",e,t.p,null,t.d),!o){this.smooth(e,14);return}this.smooth(e,e?1:2),this.run("residual",e,t.r,t.p,t.d),this.run("down",e+1,o.d,t.r,null,t.at),this.cycle(e+1),this.run("up",e,t.next,t.p,o.p,o.at),[t.p,t.next]=[t.next,t.p],this.smooth(e,2)}solve(e){const t=this.levels[0],o=t.d;t.d=e,this.cycle(0);const{gl:a}=this,n=this.target(t.p),i=this.target(o);return a.bindFramebuffer(a.READ_FRAMEBUFFER,n),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,i),a.blitFramebuffer(0,0,t.at.w,t.at.h,0,0,t.at.w,t.at.h,a.COLOR_BUFFER_BIT,a.NEAREST),o}clear(){const{gl:e}=this;for(const t of this.levels)for(const o of[t.p,t.next,t.d,t.r])e.bindFramebuffer(e.FRAMEBUFFER,this.target(o)),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}dispose(){const{gl:e}=this;for(const t of this.fbos.values())e.deleteFramebuffer(t);for(const t of this.levels)for(const o of[t.p,t.next,t.d,t.r])e.deleteTexture(o);for(const t of Object.values(this.programs))e.deleteProgram(t.program)}}function kr(r,e){return{format:e,floatBlend:r.getExtension("EXT_float_blend")!==null,volumeGap:zr(r)}}function Rr(r,e){const{format:t,floatBlend:o}=e;if(r.meshes?.length&&!t.usable)return`this piece adds light in a float render target; this device offers only ${t.name}`;if(r.passes.length>0&&!t.usable)return`this piece is a simulation and needs a float render target; this device offers only ${t.name} (no EXT_color_buffer_float)`;if(r.precision==="float32"&&t.name!=="RGBA32F")return`this piece needs 32-bit float state ("precision": "float32"); this device offers only ${t.name}, which would draw a wrong picture rather than a coarser one`;if(e.volumeGap&&r.passes.some(n=>n.kind==="volume"))return`this piece simulates a volume, which needs ${e.volumeGap}; this device does not offer it`;const a=[...r.passes.filter(n=>n.kind==="points"),...r.meshes??[]].map(n=>n.id);return a.length>0&&t.name==="RGBA32F"&&!o?`pass ${a.join(", ")} adds light into a 32-bit float target, which needs EXT_float_blend; without it nothing is deposited and the picture is black`:null}function Ur([r,e]){const t=r*e,o=t*6>65536?new Uint32Array(t*6):new Uint16Array(t*6),a=(n,i)=>{const c=n===r,u=i===e;return((u?i-1:i)*r+(c?n-1:n))*6+(c?u?2:1:u?5:0)};for(let n=0;n<t;n++){const i=n%r,c=Math.floor(n/r),u=a(i,c),s=a(i+1,c),v=a(i+1,c+1),f=a(i,c+1);o.set([u,s,v,u,v,f],n*6)}return o}const wt=15,wr=256;class Pr{gl;meshes=[];target;side;constructor(e,t){this.gl=e,this.target=new E(e,t),this.side=new E(e,t)}get length(){return this.meshes.length}setMeshes(e){const t=e.map(o=>{const a=gr(this.gl,o.vert,o.frag),{gl:n}=this,i=Ur(o.grid),c=n.createBuffer();return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,c),n.bufferData(n.ELEMENT_ARRAY_BUFFER,i,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),{...o,program:a,uniforms:new z(n,a),index:c,type:i instanceof Uint32Array?n.UNSIGNED_INT:n.UNSIGNED_SHORT}});for(const o of this.meshes)this.gl.deleteProgram(o.program),this.gl.deleteBuffer(o.index);this.meshes=t}resize(e,t){return this.meshes.length>0&&this.target.resize(e,t)}draw(e,t,o=!1){if(this.meshes.length===0)return null;const{gl:a}=this,[n,i]=e.viewport,c=o?this.side:this.target;c.resize(n,i),a.bindFramebuffer(a.FRAMEBUFFER,c.write.fbo);const u=a.getParameter(a.MAX_VIEWPORT_DIMS),s=Math.max(n,i);let v=2**Math.ceil(Math.log2(s+2*wr));v>Math.min(u[0],u[1])&&(v=Math.max(s,2**Math.floor(Math.log2(Math.min(u[0],u[1])))));const f=Math.floor((v-s)/2);a.viewport(-f,-f,v,v),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);for(const m of this.meshes){a.useProgram(m.program);const h=m.uniforms;h.vec2("uFullRes",e.fullRes[0],e.fullRes[1]),h.vec2("uTileOrigin",e.tileOrigin[0],e.tileOrigin[1]),h.float("uViewport",v),h.float("uGuard",f),h.vec2("uMeshGrid",m.grid[0],m.grid[1]),h.float("uTime",e.time),h.int("uFrame",e.frame),h.int("uSeed",e.seed),h.int("uQuality",e.quality),h.vec4("uMouse",e.mouse[0],e.mouse[1],e.mouse[2],e.mouse[3]),t&&t(h),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,m.index),a.drawElementsInstanced(a.TRIANGLES,m.grid[0]*m.grid[1]*6,m.type,0,m.count)}return a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),c.read.tex}bind(e,t=!1){if(this.meshes.length===0)return;const{gl:o}=this;o.activeTexture(o.TEXTURE0+wt),o.bindTexture(o.TEXTURE_2D,(t?this.side:this.target).read.tex),o.activeTexture(o.TEXTURE0),e.int("uMesh",wt)}}function Fr(r,e){return{fullRes:[r,e],tileOrigin:[0,0],viewport:[r,e],time:0,frame:0,seed:0,spp:1,sampleBase:0,quality:0,mouse:[0,0,0,0]}}class Lr{gl;format;vao;get quadVao(){return this.vao}accum;meshes;program=null;uniforms=null;resolveProgram=null;resolveUniforms=null;accumulated=0;constructor(e){const t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});if(!t)throw new Error("WebGL2 is not available in this browser");this.gl=t,this.vao=t.createVertexArray(),this.accum=new R(t),this.format=this.accum.format,this.meshes=new Pr(t,this.format)}get samples(){return this.accumulated}get ready(){return this.program!==null&&this.resolveProgram!==null}setShader(e){const t=k(this.gl,e);this.program&&this.gl.deleteProgram(this.program),this.program=t,this.uniforms=new z(this.gl,t),this.reset()}setResolve(e){const t=k(this.gl,e);this.resolveProgram&&this.gl.deleteProgram(this.resolveProgram),this.resolveProgram=t,this.resolveUniforms=new z(this.gl,t)}resize(e,t){const o=this.accum.resize(e,t);return o&&this.reset(),o}reset(){this.accumulated=0}accumulate(e,t){const{gl:o}=this;if(!this.program||!this.uniforms)return;this.accum.resize(e.viewport[0],e.viewport[1]),(this.meshes.resize(e.viewport[0],e.viewport[1])||this.accumulated===0)&&this.meshes.draw(e,t),o.bindFramebuffer(o.FRAMEBUFFER,this.accum.write.fbo),o.viewport(0,0,e.viewport[0],e.viewport[1]),o.useProgram(this.program),o.bindVertexArray(this.vao),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.accum.read.tex);const a=this.uniforms;a.vec2("uFullRes",e.fullRes[0],e.fullRes[1]),a.vec2("uTileOrigin",e.tileOrigin[0],e.tileOrigin[1]),a.float("uTime",e.time),a.int("uFrame",e.frame),a.int("uSeed",e.seed),a.int("uSpp",e.spp),a.int("uSampleBase",this.accumulated),a.int("uQuality",e.quality),a.vec4("uMouse",e.mouse[0],e.mouse[1],e.mouse[2],e.mouse[3]),a.int("uAccumTex",0),a.int("uAccumEnable",this.accumulated>0?1:0),t&&t(a),this.meshes.bind(a),o.drawArrays(o.TRIANGLES,0,3),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.bindFramebuffer(o.FRAMEBUFFER,null),this.accum.swap(),this.accumulated+=Math.max(1,e.spp)}ditherLsb=1/255;displayExposure=0;displayTonemap=1;bloomTex=null;bloomStrength=0;outputRes=[1,1];drawFrameInto(e,t,o,a,n,i){const{gl:c}=this;if(!this.program||!this.uniforms)return;this.meshes.draw({...a,fullRes:[t,o],tileOrigin:[0,0],viewport:[t,o]},i,!0),c.bindFramebuffer(c.FRAMEBUFFER,e),c.viewport(0,0,t,o),c.useProgram(this.program),c.bindVertexArray(this.vao);const u=this.uniforms;u.vec2("uFullRes",t,o),u.vec2("uTileOrigin",0,0),u.float("uTime",a.time),u.int("uFrame",a.frame),u.int("uSeed",a.seed),u.int("uSpp",Math.max(1,n)),u.int("uSampleBase",0),u.int("uQuality",a.quality),u.vec4("uMouse",a.mouse[0],a.mouse[1],a.mouse[2],a.mouse[3]),u.int("uAccumTex",0),u.int("uAccumEnable",0),i&&i(u),this.meshes.bind(u,!0),c.drawArrays(c.TRIANGLES,0,3),c.bindVertexArray(null),c.bindFramebuffer(c.FRAMEBUFFER,null)}deep=null;present(e,t,o=[0,0]){const{gl:a}=this;!this.resolveProgram||!this.resolveUniforms||this.accumulated===0||(a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t),a.useProgram(this.resolveProgram),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.accum.read.tex),this.resolveUniforms.int("uAccum",0),this.resolveUniforms.float("uInvSamples",1/this.accumulated),this.resolveUniforms.vec2("uTileOrigin",o[0],o[1]),this.resolveUniforms.float("uDitherLsb",this.ditherLsb),this.resolveUniforms.float("uDisplayExposure",this.displayExposure),this.resolveUniforms.int("uDisplayTonemap",this.displayTonemap),this.resolveUniforms.float("uBloomStrength",this.bloomTex?this.bloomStrength:0),this.resolveUniforms.vec2("uFullRes",this.outputRes[0],this.outputRes[1]),this.bloomTex&&this.bloomStrength>0&&(a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.bloomTex),this.resolveUniforms.int("uBloomTex",1),a.activeTexture(a.TEXTURE0)),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null))}render(e,t){this.reset(),this.accumulate(e,t),this.present(e.viewport[0],e.viewport[1],e.tileOrigin)}readDeep(e,t,o=[0,0]){const{gl:a}=this;if(!this.resolveProgram||!this.resolveUniforms||this.accumulated===0)return new Uint16Array(e*t*4);this.deep||(this.deep=new R(a)),this.deep.resize(e,t);const n=this.ditherLsb;this.ditherLsb=n>0?1/65535:0;try{a.bindFramebuffer(a.FRAMEBUFFER,this.deep.read.fbo),a.viewport(0,0,e,t),a.useProgram(this.resolveProgram),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.accum.read.tex),this.resolveUniforms.int("uAccum",0),this.resolveUniforms.float("uInvSamples",1/this.accumulated),this.resolveUniforms.vec2("uTileOrigin",o[0],o[1]),this.resolveUniforms.float("uDitherLsb",this.ditherLsb),this.resolveUniforms.float("uDisplayExposure",this.displayExposure),this.resolveUniforms.int("uDisplayTonemap",this.displayTonemap),this.resolveUniforms.float("uBloomStrength",this.bloomTex?this.bloomStrength:0),this.resolveUniforms.vec2("uFullRes",this.outputRes[0],this.outputRes[1]),this.bloomTex&&this.bloomStrength>0&&(a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.bloomTex),this.resolveUniforms.int("uBloomTex",1),a.activeTexture(a.TEXTURE0)),a.drawArrays(a.TRIANGLES,0,3);const i=new Float32Array(e*t*4);a.readPixels(0,0,e,t,a.RGBA,a.FLOAT,i);const c=new Uint16Array(e*t*4),u=e*4;for(let s=0;s<t;s++){const v=(t-1-s)*u;for(let f=0;f<u;f++){const m=i[v+f];c[s*u+f]=m<=0?0:m>=1?65535:Math.round(m*65535)}}return c}finally{this.ditherLsb=n,a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,null)}}readPixels(e,t){const{gl:o}=this;o.bindFramebuffer(o.FRAMEBUFFER,null);const a=new Uint8Array(e*t*4);o.readPixels(0,0,e,t,o.RGBA,o.UNSIGNED_BYTE,a);const n=new Uint8Array(e*t*4),i=e*4;for(let c=0;c<t;c++)n.set(a.subarray((t-1-c)*i,(t-c)*i),c*i);return n}}class Er extends z{seen="";note(e,...t){this.has(e)&&(this.seen+=`${e} ${t} `)}int(e,t){this.note(e,t)}float(e,t){this.note(e,t)}vec2(e,...t){this.note(e,...t)}vec3(e,...t){this.note(e,...t)}vec4(e,...t){this.note(e,...t)}}class qr{gl;passes=[];views=[];volume;volumeIds=[];pendingInit=!0;lockstep=!1;at=0;declared=new Map;constructor(e){this.gl=e,this.volume=new Tr(e)}get solid(){return this.volume.active}get ids(){return[...this.volumeIds,...this.passes.map(e=>e.id),...this.views.map(e=>e.id)]}get length(){return this.volumeIds.length+this.passes.length}get stateful(){return this.length>0}setPasses(e,t=!1){this.dispose();const o=e.filter(n=>n.kind==="volume");e=e.filter(n=>n.kind!=="volume"),this.volume.setPasses(o),this.volumeIds=o.map(n=>n.id),this.lockstep=t,this.at=0,this.declared=new Map(e.map(n=>[n.id,n.size]));const a=e.map(n=>{const i=n.kind==="points",c=i?yr(this.gl,n.shader):k(this.gl,n.shader);return{...n,program:c,uniforms:new z(this.gl,c),target:i||n.view&&n.substeps<=1?new E(this.gl):new R(this.gl)}});this.passes=a.filter(n=>!n.view),this.views=a.filter(n=>n.view).map(n=>({...n,inputs:new Er(this.gl,n.program),drawn:"",version:0})),this.pendingInit=!0}resize(e,t){let o=!1;const a=Math.max(1,Math.min(e,t));for(const n of this.passes){const i=Math.max(1,Math.round(n.size*e/a)),c=Math.max(1,Math.round(n.size*t/a));n.target.resize(i,c)&&(o=!0)}return o&&(this.pendingInit=!0),o}setSize(e,t){if(this.volumeIds.includes(e)){this.volume.setGrid(t),this.pendingInit=!0;return}const o=this.find(e);if(!o)throw new Error(`no pass "${e}" (have: ${this.ids.join(", ")})`);o.size=t??this.declared.get(e)??o.size,o.target.dispose(),this.pendingInit=!0}readState(e){if(this.volume.has(e))return this.volume.read(e);const t=this.find(e);if(!t)throw new Error(`no pass "${e}" (have: ${this.ids.join(", ")})`);const{gl:o}=this,{width:a,height:n}=t.target,i=new Float32Array(a*n*4);return o.bindFramebuffer(o.FRAMEBUFFER,t.target.read.fbo),o.readPixels(0,0,a,n,o.RGBA,o.FLOAT,i),o.bindFramebuffer(o.FRAMEBUFFER,null),{width:a,height:n,data:i}}reset(){this.pendingInit=!0}get needsInit(){return this.pendingInit}seed(e,t){this.volume.active&&this.volume.seed(e,t);for(const o of this.passes)this.draw(o,e,t,0,1);this.pendingInit=!1,this.at=0}settle(e,t,o){this.volume.settle(e,String(t),o);for(const a of this.views){const{inputs:n}=a;n.seen="",o?.(n);const i=a.shader.buffers.filter(s=>s.pass!==a.id).map(s=>this.views.find(v=>v.id===s.pass)?.version??`at ${e.frame}`),c=[n.seen,e.seed,n.has("uTime")?e.time:"",...i].join("|");if(!a.target.resize(a.size,a.size)&&c===a.drawn)continue;const u={...e,quality:1,mouse:[0,0,0,0]};if(a.target instanceof R){this.draw(a,u,o,0,1);for(let s=0;s<a.substeps;s++)this.draw(a,u,o,s,0);a.target.trim()}else this.draw(a,u,o,0,0);a.drawn=c,a.version++}}get parts(){return this.lockstep?Math.max(1,this.passes[0]?.substeps??1):1}get partial(){return this.at}step(e,t,o=1/0){if(this.length===0)return!0;const a=this.pendingInit;if(this.volume.active&&(a&&this.volume.seed(e,t),this.volume.step(e,t)),this.lockstep){if(a){for(const c of this.passes)this.draw(c,e,t,0,1);this.at=0}this.pendingInit=!1;const n=this.parts,i=Math.min(n,this.at+o);for(;this.at<i;this.at++)for(const c of this.passes)this.draw(c,e,t,this.at,0);return this.at<n?!1:(this.at=0,!0)}for(const n of this.passes)if(a&&this.draw(n,e,t,0,1),!n.static)for(let i=0;i<Math.max(1,n.substeps);i++)this.draw(n,e,t,i,0);return this.pendingInit=!1,!0}find(e){return this.passes.find(t=>t.id===e)??this.views.find(t=>t.id===e)}draw(e,t,o,a,n){const{gl:i}=this,c=e.target.width,u=e.target.height;i.bindFramebuffer(i.FRAMEBUFFER,e.target.write.fbo),i.viewport(0,0,c,u),i.useProgram(e.program);const s=e.uniforms;s.vec2("uFullRes",c,u),s.vec2("uTileOrigin",0,0),s.float("uTime",t.time),s.int("uFrame",t.frame),s.int("uSeed",t.seed),s.int("uQuality",t.quality),s.int("uSpp",1),s.int("uSampleBase",0),s.int("uAccumEnable",0),s.int("uInit",n),s.int("uSubstep",a),s.int("uSubsteps",Math.max(1,e.substeps)),s.int("uPointCount",e.kind==="points"?Math.max(0,e.count??0):0),s.vec4("uMouse",t.mouse[0],t.mouse[1],t.mouse[2],t.mouse[3]),this.bind(s,e.shader.buffers,1,e.id),o&&o(s),e.kind==="points"?(i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),i.drawArrays(i.POINTS,0,Math.max(0,e.count??0)),i.disable(i.BLEND)):i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,null),e.target.swap()}bind(e,t,o,a){const{gl:n}=this;let i=o;for(const c of t){if(this.volume.has(c.pass)){this.volume.bind(e,c.name,c.pass,i++);continue}const u=this.find(c.pass);u&&(n.activeTexture(n.TEXTURE0+i),n.bindTexture(n.TEXTURE_2D,u.target.read.tex),e.int(c.name,i),i++)}return n.activeTexture(n.TEXTURE0),i}dispose(){this.volume.dispose(),this.volumeIds=[];for(const e of[...this.passes,...this.views])this.gl.deleteProgram(e.program),e.target.dispose();this.passes=[],this.views=[]}}function Pt(r){const e=t=>Math.max(0,Math.min(255,Math.round(t*255))).toString(16).padStart(2,"0");return`${e(r[0])}${e(r[1])}${e(r[2])}`}function Br(r){return r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)}function Ft(r){switch(r.kind){case"color":return[...r.def];case"vec":return[...r.def];default:return r.def}}function w(r,e,t){return r<e?e:r>t?t:r}class Ar{specs;values={};revision=0;constructor(e){this.specs=e,this.reset()}spec(e){return this.specs.find(t=>t.name===e)}reset(){this.values={};for(const e of this.specs)this.values[e.name]=Ft(e);this.revision++}get(e){return this.values[e]}set(e,t){const o=this.spec(e);o&&(this.values[e]=P(o,t),this.revision++)}adopt(e){const t=this.values,o=this.specs;this.specs=e,this.values={};for(const a of e){const n=t[a.name],i=o.find(c=>c.name===a.name);this.values[a.name]=n!==void 0&&i&&i.kind===a.kind&&Cr(a,n)?P(a,n):Ft(a)}this.revision++}apply(e){for(const t of this.specs){const o=this.values[t.name];switch(t.kind){case"float":e.float(t.name,o);break;case"int":case"enum":e.int(t.name,Math.round(o));break;case"toggle":e.int(t.name,o?1:0);break;case"color":{const a=o.map(Br);e.vec3(t.name,a[0],a[1],a[2]);break}case"vec":{const a=o;t.dims===2?e.vec2(t.name,a[0],a[1]):t.dims===3?e.vec3(t.name,a[0],a[1],a[2]):e.vec4(t.name,a[0],a[1],a[2],a[3]);break}}}}snapshot(){const e={};for(const t of this.specs){const o=this.values[t.name];e[t.name]=t.kind==="color"?`#${Pt(o)}`:o}return e}load(e){for(const t of this.specs){const o=e[t.name];o!==void 0&&(this.values[t.name]=P(t,Or(t,o)))}this.revision++}toHash(){const e=[];for(const t of this.specs){const o=this.values[t.name];let a;t.kind==="color"?a=Pt(o):t.kind==="vec"?a=o.map(Lt).join(","):t.kind==="toggle"?a=o?"1":"0":a=Lt(o),e.push(`${t.name}=${a}`)}return e.join("&")}fromHash(e){const t=e.replace(/^#/,"");if(t){for(const o of t.split("&")){const a=o.indexOf("=");if(a<0)continue;const n=decodeURIComponent(o.slice(0,a)),i=decodeURIComponent(o.slice(a+1)),c=this.spec(n);c&&(this.values[n]=P(c,Ir(c,i)))}this.revision++}}}function Lt(r){return String(Math.round(r*1e4)/1e4)}function Et(r){const e=r.replace("#","");return[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255]}function Or(r,e){return r.kind==="color"&&typeof e=="string"?Et(e):e}function Ir(r,e){switch(r.kind){case"color":return Et(e);case"toggle":return e==="1"||e==="true";case"vec":return e.split(",").map(Number);default:return Number(e)}}function Cr(r,e){switch(r.kind){case"float":case"int":return typeof e=="number"&&e>=r.min&&e<=r.max;case"vec":return Array.isArray(e)&&e.length===r.dims&&e.every(t=>t>=r.min&&t<=r.max);case"color":return Array.isArray(e)&&e.length===3;case"toggle":return typeof e=="boolean";case"enum":return typeof e=="number"&&r.options.some(t=>t.value===e)}}function P(r,e){switch(r.kind){case"float":return w(Number(e),r.min,r.max);case"int":return Math.round(w(Number(e),r.min,r.max));case"vec":{const t=Array.isArray(e)?e:new Array(r.dims).fill(Number(e));return Array.from({length:r.dims},(o,a)=>w(Number(t[a]??0),r.min,r.max))}case"color":{const t=Array.isArray(e)?e:[0,0,0];return Array.from({length:3},(o,a)=>w(Number(t[a]??0),0,1))}case"toggle":return!!e;case"enum":{const t=Math.round(Number(e));return r.options.some(o=>o.value===t)?t:r.options[0].value}}}class Dr{frame=0;fps;constructor(e=60){this.fps=e}get time(){return this.frame/this.fps}advance(e=1){this.frame+=e}seek(e){this.frame=Math.max(0,Math.floor(e))}seekSeconds(e){this.seek(Math.round(e*this.fps))}}class qt extends Error{name="RefusedError"}class Hr{renderer;chain;clock=new Dr(60);store=new Ar([]);piece=null;seed=0;mouse=[0,0,0,0];held={};bloom;haloAt="";seeded=0;constructor(e){this.renderer=new Lr(e),this.renderer.setResolve(hr),this.chain=new qr(this.renderer.gl),this.bloom=new Sr(this.renderer.gl,this.renderer.quadVao),this.bloom.setShader(xr)}get frame(){return this.clock.frame}get stateful(){return this.chain.stateful}get samples(){return this.renderer.samples}refusal(e){return Rr({passes:e.passes,meshes:e.meshes,precision:e.meta.precision},kr(this.renderer.gl,this.renderer.format))}async warm(e,t){const o=this.renderer.gl,a=o.getExtension("KHR_parallel_shader_compile");if(!a)return;const n=[[B,e.shader.code],...e.passes.map(i=>i.kind==="points"?[i.shader.code,Tt]:[B,i.shader.code]),...e.meshes.map(i=>[i.vert.code,i.frag.code])].map(([i,c])=>{const u=o.createProgram();for(const[s,v]of[[o.VERTEX_SHADER,i],[o.FRAGMENT_SHADER,c]]){const f=o.createShader(s);o.shaderSource(f,v),o.compileShader(f),o.attachShader(u,f),o.deleteShader(f)}return o.linkProgram(u),u});for(;t()&&n.some(i=>!o.getProgramParameter(i,a.COMPLETION_STATUS_KHR));)await new Promise(i=>setTimeout(i,30));n.forEach(i=>o.deleteProgram(i))}load(e,t=!1){const o=this.refusal(e);if(o)throw new qt(o);this.renderer.setShader(e.shader),this.renderer.meshes.setMeshes(e.meshes),this.chain.setPasses(e.passes,e.meta.lockstep===!0);const a=ur(e.meta.display);this.bloom.size=a.size,this.bloom.iterations=a.iterations,this.haloAt="",t?this.store.adopt(e.params):(this.store.specs=e.params,this.store.reset()),this.held={},this.piece=e}fit(e,t){return this.stateful?this.chain.resize(e,t)||this.chain.needsInit||this.seeded!==this.seed:!1}seek(e,t,o){if(this.renderer.reset(),!this.stateful){this.clock.seek(o);return}this.clock.seek(0),this.chain.resize(e,t),this.chain.reset(),this.chain.seed(this.now(),this.feed),this.seeded=this.seed,this.advance(Math.max(0,Math.floor(o)))}step(e=1/0){const t=!this.stateful||this.chain.step(this.now(),this.feed,e);return t&&this.clock.advance(1),t}advance(e){if(!this.stateful){this.clock.advance(e);return}for(let t=0;t<e;t++)this.step()}now(){return{time:this.clock.time,frame:this.clock.frame,seed:this.seed,quality:1,mouse:this.mouse}}feed=e=>{this.store.apply(e);for(const t in this.held)e.float(t,this.held[t])};reset(){this.renderer.reset()}sample(e){const t=this.params(e);this.chain.settle(t,this.store.revision,this.feed),this.renderer.accumulate(t,this.dress)}show(e){this.halo(e),this.renderer.present(e.size[0],e.size[1],e.origin)}deep(e){return this.halo(e),this.renderer.readDeep(e.size[0],e.size[1],e.origin)}params(e){const t=Fr(e.size[0],e.size[1]);return t.fullRes=e.full,t.tileOrigin=e.origin??[0,0],t.time=this.clock.time,t.frame=this.clock.frame,t.seed=this.seed,t.spp=e.spp,t.quality=e.quality,t.mouse=this.mouse,t}dress=e=>{this.store.apply(e),this.chain.bind(e,this.piece?.buffers??[],1)};halo(e){const t=this.renderer,o=(i,c)=>this.store.get(i)??c;if(t.displayExposure=o("uDisplayExposure",0),t.displayTonemap=o("uDisplayTonemap",1),t.bloomStrength=o("uBloomStrength",0),t.outputRes=e.full,t.bloomTex=null,t.bloomStrength<=0||!this.bloom.ready)return;const a=e.shape??e.full;this.bloom.resize(a[0],a[1]),this.bloom.spp=e.haloSpp??8;const n=[a,e.haloKey??this.frame,this.chain.partial,this.seed,e.quality,this.store.revision,this.bloom.spp].join("|");if(n!==this.haloAt){this.haloAt=n;const i=this.params(e);this.bloom.build((c,u,s,v)=>t.drawFrameInto(s,c,u,i,v,this.dress),o("uBloomThreshold",1))}t.bloomTex=this.bloom.texture}}const Bt=[{scale:1,spp:1,quality:1,pace:1},{scale:1,spp:2,quality:1,pace:1},{scale:1,spp:4,quality:1,pace:1}],C=[{scale:.25,spp:1,quality:0,pace:1},{scale:.35,spp:1,quality:0,pace:1},{scale:.5,spp:1,quality:0,pace:1},{scale:.7,spp:1,quality:0,pace:1},{scale:1,spp:1,quality:0,pace:1},...Bt],Mr=[{scale:.35,spp:1,quality:0,pace:1/6},{scale:.7,spp:1,quality:0,pace:1/6},{scale:.7,spp:1,quality:0,pace:1/3},{scale:.7,spp:1,quality:0,pace:1/2},{scale:.7,spp:1,quality:0,pace:1},...Bt],Nr=[{scale:.16,spp:1,quality:0,pace:1},{scale:.21,spp:1,quality:0,pace:1},{scale:.27,spp:1,quality:0,pace:1},{scale:.35,spp:1,quality:0,pace:1},{scale:.45,spp:1,quality:0,pace:1},{scale:.6,spp:1,quality:0,pace:1},{scale:.8,spp:1,quality:0,pace:1},{scale:1,spp:1,quality:0,pace:1}],At=3,jr=256,Wr=16,Gr=14,Xr=400;class Vr{canvas=document.createElement("canvas");playing=!0;view={z:1,x:0,y:0};stage=[1,1];crop=[1,1];scale=1;warm=0;end=1/0;strata=1;sorts=1;regrow=!1;fine=!1;develop=0;grownAtOnce=!1;run=new Hr(this.canvas);ladder=C;level=At;ceiling=C.length-1;patience=300;age=0;slow=0;fast=0;carry=0;lastSig="";grown=0;fresh=0;framing="";get store(){return this.run.store}get piece(){return this.run.piece}get seed(){return this.run.seed}set seed(e){this.run.seed=e}get frame(){return this.run.frame}get stateful(){return this.run.stateful}get finished(){return this.develop?this.grown>=this.develop:this.stateful&&this.frame>=this.end}async load(e,t){const o=this.run.refusal(e);if(o)throw new qt(o);if(await this.run.warm(e,t),!t())return!1;this.run.load(e);const{run:a={},poster:n}=e.meta;this.warm=a.warm??0,this.develop=a.develop??0,this.end=a.finishes?n?.frame??1/0:1/0,this.strata=a.strata??1,this.sorts=a.sorts??1,this.regrow=a.regrow??!1,this.fine=a.fine??!1,this.seed=n?.seed??0;const{chain:i}=this.run;return this.ladder=i.solid?Nr:i.parts>1?Mr:C,this.level=At,this.ceiling=this.ladder.length-1,this.patience=300,this.age=0,this.slow=0,this.fast=0,this.view={z:1,x:0,y:0},this.restart(),!0}another(){const{sorts:e}=this,t=e>1?(this.seed+1+Math.floor(Math.random()*(e-1)))%e:0;this.seed=e*Math.floor(Math.random()*1e6/e)+t,this.restart()}restart(){this.grown=0,this.fresh=0,this.carry=0,this.lastSig="",this.hold(),this.run.seek(...this.stage,this.stateful?0:this.piece?.meta.poster?.frame??0)}hold(){this.run.held={},this.develop&&!this.playing&&(this.run.held.uPace=0),this.develop&&this.grownAtOnce&&(this.run.held.uLife=0)}ready(){this.run.fit(...this.stage)&&this.restart(),this.hold()}advance(e){this.stateful&&(this.ready(),e=Math.max(0,Math.min(e,this.end-this.frame)),this.grown+=e),this.run.advance(e)}work(e){if(!this.stateful){this.carry+=Math.min(e,100)*.06;const n=Math.floor(this.carry);this.carry-=n,this.advance(n);return}this.ready();const{chain:t}=this.run,{parts:o}=t;if(t.solid){if(this.carry+=e*.03,this.carry<.66)return;this.carry=1}else this.carry+=Math.min(e,17.5)*.06*o*this.ladder[this.level].pace*(this.develop&&this.level<2?.5:1);let a=o>1?2*Math.floor(this.carry/2):Math.floor(this.carry);for(this.carry-=a;a>0&&(this.develop||!this.finished);){const n=t.partial,i=this.run.step(a);a-=o>1?(i?o:t.partial)-n:1,i&&this.playing&&this.grown++}}load_(e){this.store.reset(),this.store.load(e)}govern(e){if(this.age+=e,this.age<600)return;const[t,o]=this.run.chain.solid?[40,29]:[27,19];e>t?(this.slow++,this.fast=0):e<o&&(this.fast++,this.slow=Math.max(0,this.slow-1)),this.slow>(e>80?2:8)&&this.level>0?(this.ceiling=Math.max(0,this.level-1),this.level=e>80?Math.max(0,this.level-2):this.level-1,this.slow=0,this.fast=0,this.patience=Math.min(this.patience*2,1e5)):this.fast>40&&this.level<this.ceiling?(this.level++,this.fast=0,this.slow=0):this.fast>this.patience&&this.ceiling<this.ladder.length-1&&this.ceiling++}draw(e,t){if(!this.piece)return;const o=this.playing&&!this.finished,a=this.develop>0&&!o,n=[this.store.revision,this.crop,this.stage,this.scale,Object.values(this.view)].join();n!==this.framing&&(this.framing=n,this.fresh=0),o?(this.fresh=0,this.govern(e),this.work(e)):a?(t&&(this.govern(e),this.fresh=0),this.fresh<Xr&&(this.work(e),this.fresh++)):this.stateful&&this.run.chain.needsInit&&this.restart();const i=Math.min(devicePixelRatio||1,2),c=!o&&!t&&(!a||this.fresh>Wr),u=this.ladder[this.level],s=i*(c?1:u.scale),v=Math.max(2,Math.round(this.crop[0]*s)),f=Math.max(2,Math.round(this.crop[1]*s)),{x:m,y:h}=this.view,d=this.view.z*this.scale,b=Math.round(this.stage[0]*s*d),g=Math.round(this.stage[1]*s*d),T=y=>2*Math.round(y/2),l={full:[b,g],size:[v,f],shape:this.stage,origin:[T(b/2+m*s*d-v/2),T(g/2+h*s*d-f/2)],spp:this.strata*(c?1:u.spp),quality:c||this.fine?1:this.develop?0:u.quality,haloSpp:c?void 0:u.scale<1?1:2},{run:p}=this,x=[v,f,b,l.origin,c&&a?"":this.frame,p.chain.partial,this.seed,this.store.revision,l.spp,l.quality].join();if(x!==this.lastSig)p.reset(),this.lastSig=x;else if(p.samples>=(p.chain.solid?32:jr))return;p.sample(l),!(c&&a&&p.samples<Gr&&this.canvas.width>2)&&((this.canvas.width!==v||this.canvas.height!==f)&&(this.canvas.width=v,this.canvas.height=f),c&&a&&(l.haloKey=`grown ${p.samples>>5}`),p.show(l))}}const Kr=Object.assign({"../artwork/016-remnant/meta.json":Ct,"../artwork/017-zenith/meta.json":Ht,"../artwork/018-druse/meta.json":Nt,"../artwork/020-ctenophore/meta.json":Wt,"../artwork/021-fathom/meta.json":Xt,"../artwork/022-totality/meta.json":Kt}),Jr=Object.assign({"../artwork/016-remnant/buffer-cells.frag":Qt,"../artwork/016-remnant/buffer-clock.frag":Yt,"../artwork/016-remnant/buffer-flux.frag":ea,"../artwork/016-remnant/buffer-gas.frag":aa,"../artwork/016-remnant/buffer-glow.frag":ra,"../artwork/016-remnant/buffer-light.frag":ia,"../artwork/016-remnant/buffer-mean.frag":la,"../artwork/016-remnant/buffer-speed.frag":ua,"../artwork/016-remnant/buffer-tracer.frag":va,"../artwork/016-remnant/buffer-trend.frag":ma,"../artwork/016-remnant/main.frag":ha,"../artwork/017-zenith/buffer-arcs.frag":ba,"../artwork/017-zenith/buffer-slow.frag":ga,"../artwork/017-zenith/main.frag":za,"../artwork/017-zenith/points-glow.vert":_a,"../artwork/017-zenith/points-light.vert":Ra,"../artwork/018-druse/buffer-air.frag":wa,"../artwork/018-druse/buffer-crystals.frag":Fa,"../artwork/018-druse/buffer-floor.frag":Ea,"../artwork/018-druse/main.frag":Ba,"../artwork/018-druse/points-mist.vert":Oa,"../artwork/018-druse/points-photons.vert":Ca,"../artwork/020-ctenophore/main.frag":Ha,"../artwork/020-ctenophore/mesh-comb.frag":Na,"../artwork/020-ctenophore/mesh-comb.vert":Wa,"../artwork/020-ctenophore/mesh-filament.frag":Xa,"../artwork/020-ctenophore/mesh-filament.vert":Ka,"../artwork/020-ctenophore/mesh-skin.frag":Qa,"../artwork/020-ctenophore/mesh-skin.vert":Ya,"../artwork/020-ctenophore/mesh-sleeve.frag":eo,"../artwork/020-ctenophore/mesh-sleeve.vert":ao,"../artwork/020-ctenophore/mesh-snow.frag":ro,"../artwork/020-ctenophore/mesh-snow.vert":io,"../artwork/020-ctenophore/mesh-tube.frag":lo,"../artwork/020-ctenophore/mesh-tube.vert":uo,"../artwork/021-fathom/buffer-air.frag":vo,"../artwork/021-fathom/buffer-beams.frag":mo,"../artwork/021-fathom/buffer-deck.frag":ho,"../artwork/021-fathom/buffer-lens.frag":yo,"../artwork/021-fathom/buffer-life.frag":So,"../artwork/021-fathom/buffer-sea.frag":To,"../artwork/021-fathom/buffer-shafts.frag":ko,"../artwork/021-fathom/buffer-sky.frag":Uo,"../artwork/021-fathom/buffer-slope.frag":Po,"../artwork/021-fathom/buffer-waves.frag":Lo,"../artwork/021-fathom/buffer-who.frag":qo,"../artwork/021-fathom/main.frag":Ao,"../artwork/022-totality/buffer-arcs.frag":Io,"../artwork/022-totality/buffer-beads.frag":Do,"../artwork/022-totality/buffer-charges.frag":Mo,"../artwork/022-totality/buffer-info.frag":jo,"../artwork/022-totality/buffer-lines.frag":Go,"../artwork/022-totality/buffer-mean.frag":Vo,"../artwork/022-totality/buffer-sources.frag":Jo,"../artwork/022-totality/main.frag":$o,"../artwork/022-totality/mesh-arc.frag":Zo,"../artwork/022-totality/mesh-arc.vert":tr,"../artwork/022-totality/mesh-line.frag":or,"../artwork/022-totality/mesh-line.vert":nr}),Ot={};for(const[r,e]of Object.entries(Jr)){const[,,t,o]=r.split("/");(Ot[t]??={})[o]=e.default}const Qr=Object.fromEntries(Object.entries(Kr).map(([r,e])=>{const t=r.split("/")[2];return[t.slice(4),mr(t,e.default,Ot[t])]}));export{Qr as PIECES,Vr as Player};
