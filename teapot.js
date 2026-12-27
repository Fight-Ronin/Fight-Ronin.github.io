// The blog's cover: the Utah teapot as a line mesh, with light traced against it for real.
// Light leaves the lamp, reflects off the surface and goes on. Point at the teapot to aim the lamp, drag to turn it.
import { PATCHES, POINTS } from './lib/teapot-points.js';
const cv = document.querySelector('#pot'), c = cv.getContext('2d'), css = getComputedStyle(document.documentElement);
const CORAL = css.getPropertyValue('--coral').trim(), INK = css.getPropertyValue('--ink').trim(), GROUND = css.getPropertyValue('--ground').trim();
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sub = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]], add = (a,b,k=1) => [a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k], dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit = a => { const l = Math.hypot(...a) || 1; return [a[0]/l,a[1]/l,a[2]/l]; };

// ---- Mesh: 28 of the 32 patches (the base is never seen), five cells to a side -----
const N = 5, V = [], quads = [], tris = [];
const bern = t => { const s = 1-t; return [s*s*s,3*s*s*t,3*s*t*t,t*t*t]; };
for (let p = 0; p < 28; p++) { const at = V.length;
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const a = bern(i/N), b = bern(j/N), v = [0,0,0];
    for (let k = 0; k < 16; k++) { const w = a[k>>2]*b[k&3], q = PATCHES[p*16+k]*3; v[0] += w*POINTS[q]; v[1] += w*(POINTS[q+2]-1.5); v[2] -= w*POINTS[q+1]; }
    V.push(v); }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = at+i*(N+1)+j, q = [a,a+1,a+N+2,a+N+1]; quads.push(q);
    for (const [x,y,z] of [[q[0],q[1],q[2]],[q[0],q[2],q[3]]]) { const e1 = sub(V[y],V[x]), e2 = sub(V[z],V[x]), n = cross(e1,e2); if (Math.hypot(...n) > 1e-5) tris.push([V[x],e1,e2,unit(n)]); } } }

const hit = (o,d) => { let best = null, near = 1e9; // Möller–Trumbore against every triangle
  for (const T of tris) { const h = cross(d,T[2]), a = dot(T[1],h); if (Math.abs(a) < 1e-9) continue;
    const f = 1/a, s = sub(o,T[0]), u = f*dot(s,h); if (u < 0 || u > 1) continue;
    const q = cross(s,T[1]), v = f*dot(d,q); if (v < 0 || u+v > 1) continue;
    const t = f*dot(T[2],q); if (t > 1e-3 && t < near) { near = t; best = T[3]; } }
  return best && {p:add(o,d,near), n:best}; };

// ---- View ------------------------------------------------------------------
let W = 1, H = 1, S = 1, yaw = .42, turn = 0, pitch = .36; const D = 15, LAMP = [-3.1,2.05,2.4];
let cy = 1, sy = 0, cp = 1, sp = 0;
const aim = () => { cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); };
const toView = ([x,y,z]) => { const a = x*cy+z*sy, b = z*cy-x*sy; return [a,y*cp-b*sp,y*sp+b*cp]; };
const toPot = ([x,y,z]) => { const b = z*cp-y*sp; return [x*cy-b*sy,y*cp+z*sp,b*cy+x*sy]; };
const flat = v => { const k = D/(D-v[2])*S; return [W*.49+v[0]*k,H*.55-v[1]*k]; };
const through = (x,y) => { const eye = [0,0,D], d = unit([(x-W*.49)/S,(H*.55-y)/S,-D]); return hit(toPot(eye),toPot(d)); };

// ---- Light -----------------------------------------------------------------
const paths = [], marks = [];
const trace = target => { const from = toPot(LAMP); let o = from, d = unit(sub(target,from)); const P = [from], hits = [];
  for (let k = 0; k < 4; k++) { const h = hit(o,d); if (!h) break; const n = dot(h.n,d) > 0 ? h.n.map(x => -x) : h.n; P.push(h.p); hits.push([h.p,n]);
    d = add(d,n,-2*dot(d,n)); o = add(h.p,n,2e-3); }
  P.push(add(o,d,2.4)); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i-1]+Math.hypot(...sub(P[i],P[i-1]))); return {P,L,hits,s:0,age:0,seen:0}; };
const shoot = () => { for (let i = 0; i < 30; i++) { const h = through(W*(.16+Math.random()*.66),H*(.18+Math.random()*.62)); if (h) { paths.push(trace(h.p)); return; } } };
const leave = h => { marks.push({p:add(h[0],h[1],.02), n:h[1], t:0}); if (marks.length > 220) marks.shift(); };

// ---- Drawing: cells, light and marks go back to front together, so the teapot hides what is behind it -----
let live = null;
const draw = () => {
  c.setTransform(cv.width/W,0,0,cv.height/H,0,0); c.clearRect(0,0,W,H); c.lineJoin = c.lineCap = 'round';
  const v = V.map(toView), f = v.map(flat), items = quads.map(q => ({z:(v[q[0]][2]+v[q[1]][2]+v[q[2]][2]+v[q[3]][2])/4, q}));
  for (const p of live ? [...paths,live] : paths) { const end = p.s, a = Math.min(1,Math.max(0,1-(p.age-.7)/1.1));
    for (let i = 1; i < p.P.length && p.L[i-1] < end; i++) { const len = p.L[i]-p.L[i-1], stop = Math.min(1,(end-p.L[i-1])/len), n = Math.max(1,Math.ceil(len*stop/.14)), last = i === p.P.length-1;
      const A = toView(p.P[i-1]), B = toView(p.P[i]); let x = A;
      for (let k = 1; k <= n; k++) { const y = add(A,sub(B,A),k/n*stop); items.push({z:(x[2]+y[2])/2+.12, a:flat(x), b:flat(y), o:a*(last ? 1-(k-.5)/n*stop : 1)}); x = y; } } }
  for (const m of marks) { const w = toView(m.p), n = toView(m.n); if (n[2] > .02) items.push({z:w[2]+.14, m:flat(w), o:Math.min(1,(9-m.t)/3), r:1.7+2.2*Math.max(0,1-m.t*3)}); }
  items.sort((a,b) => a.z-b.z);
  c.fillStyle = GROUND; c.strokeStyle = INK; c.lineWidth = Math.max(.7,S/72);
  const thin = c.lineWidth, wide = Math.max(1.6,S/28);
  for (const i of items) {
    if (i.q) { c.beginPath(); i.q.forEach((k,j) => j ? c.lineTo(...f[k]) : c.moveTo(...f[k])); c.closePath(); c.lineCap = 'round'; c.fill(); c.stroke(); }
    else if (i.m) { c.globalAlpha = i.o; c.fillStyle = CORAL; c.beginPath(); c.arc(...i.m,i.r*S/50,0,7); c.fill(); c.fillStyle = GROUND; c.globalAlpha = 1; }
    else { c.globalAlpha = i.o; c.strokeStyle = CORAL; c.lineWidth = wide; c.lineCap = i.o < .99 ? 'butt' : 'round'; c.beginPath(); c.moveTo(...i.a); c.lineTo(...i.b); c.stroke(); c.strokeStyle = INK; c.lineWidth = thin; c.globalAlpha = 1; } }
  const l = flat(LAMP); c.fillStyle = CORAL; c.beginPath(); c.arc(...l,S/11,0,7); c.fill();
};

// ---- Time and pointer --------------------------------------------------------
let raf = 0, prev = 0, seen = false, next = .3, clock = 0, ptr = null, drag = null, spin = 0, stroke = 0;
const tick = now => { raf = 0; const dt = Math.min((now-prev)/1000 || .016,.05); prev = now; clock += dt;
  if (!drag) { turn += spin*dt; spin *= Math.exp(-dt*2.4); } yaw = .42+turn+Math.sin(clock*.23)*.2; aim();
  next -= dt; stroke -= dt;
  if (ptr && !drag) { const h = through(...ptr); live = null; if (h) { live = trace(h.p); live.s = 1e9; if (stroke < 0 && live.hits.length) { live.hits.forEach(leave); stroke = .07; } } } else live = null;
  if (next < 0 && !live) { shoot(); next = 1.15; }
  for (const p of paths) { p.s += dt*7.5; while (p.seen < p.hits.length && p.L[p.seen+1] <= p.s) leave(p.hits[p.seen++]); if (p.s >= p.L.at(-1)) p.age += dt; }
  while (paths[0]?.age > 1.8) paths.shift(); for (const m of marks) m.t += dt; while (marks[0]?.t > 9) marks.shift();
  draw(); if (seen && !document.hidden) raf = requestAnimationFrame(tick); };
const wake = () => { if (!raf && seen && !calm && !document.hidden) { prev = 0; raf = requestAnimationFrame(tick); } };
const place = e => { const r = cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
cv.addEventListener('pointermove', e => { const q = place(e); if (drag) { const d = (q[0]-drag[0])/S*.32; turn += d; spin = d*30; drag = q; } if (e.pointerType === 'mouse') ptr = q; });
cv.addEventListener('pointerdown', e => { drag = place(e); cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { const h = through(...place(e)); if (h) paths.push(trace(h.p)); } drag = null; });
cv.addEventListener('pointercancel', () => drag = null); cv.addEventListener('pointerleave', () => ptr = null);
new ResizeObserver(() => { W = cv.clientWidth; H = cv.clientHeight; S = Math.min(W/8.1,H/5.05); const k = Math.min(devicePixelRatio||1,2); cv.width = W*k; cv.height = H*k; aim();
  if (calm) { if (!paths.length) for (let i = 0; i < 3; i++) shoot(); paths.forEach(p => { p.s = 1e9; p.hits.forEach(leave); }); } draw(); }).observe(cv);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(cv); document.addEventListener('visibilitychange',wake);
