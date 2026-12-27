// Reading progress as render progress. A small Utah teapot rides the line in the margin and moves one stage along the pipeline per section:
// vertices, wireframe, normals, clay, a noisy two-sample frame, the final render. It is rasterised here in plain JavaScript, a few thousand
// pixels at a time and only when the page scrolls, so the microwave keeps the graphics card to itself.
import { TeapotGeometry } from './lib/TeapotGeometry.js';
const rail = document.querySelector('.rail'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x,a,b) => Math.max(a,Math.min(b,x));
const ticks = [...rail.querySelectorAll('a')], secs = ticks.map(a => document.querySelector(a.hash)), [ahead,lit] = rail.querySelectorAll('line');
const view = rail.querySelector('canvas'), ctx = view.getContext('2d'), INK = '#101316', CORAL = '#ff7354';

// ---- Mesh: a fine one for smooth shading, a coarse one for points, wires and facets ----
const mesh = seg => { const g = new TeapotGeometry(1,seg), P = g.attributes.position.array, N = g.attributes.normal.array, I = g.index.array; return { P, N, I, count: P.length/3, S: new Float32Array(P.length), M: new Float32Array(P.length) }; };
const fine = mesh(6), coarse = mesh(3), order = Array.from({ length: coarse.count },(_,i) => i).sort((a,b) => (a*7919)%997 - (b*7919)%997);
const TILT = .36, ct = Math.cos(TILT), st = Math.sin(TILT);
const pose = (m,yaw,w,h) => { const c = Math.cos(yaw), s = Math.sin(yaw), k = w/4.18, turn = (A,B,i) => { const x = A[i]*c + A[i + 2]*s, z = -A[i]*s + A[i + 2]*c, y = A[i + 1]; B[i] = x; B[i + 1] = y*ct - z*st; B[i + 2] = y*st + z*ct; };
  for (let i = 0; i < m.P.length; i += 3) { turn(m.P,m.S,i); turn(m.N,m.M,i); m.S[i] = w*.5 + (m.S[i] - .136)*k; m.S[i + 1] = h*.5 - (m.S[i + 1] + .11)*k; } };

// ---- Raster: depth and a view-space normal per pixel ----
let W = 0, H = 0, depth, norm, img, pad = document.createElement('canvas'), pc = pad.getContext('2d');
const raster = (m,flat) => { depth.fill(-1e9); const { S, M, I } = m;
  for (let t = 0; t < I.length; t += 3) { const a = I[t]*3, b = I[t + 1]*3, c = I[t + 2]*3, ax = S[a], ay = S[a + 1], bx = S[b], by = S[b + 1], cx = S[c], cy = S[c + 1], area = (bx - ax)*(cy - ay) - (by - ay)*(cx - ax); if (Math.abs(area) < .01 || (M[a + 2] < 0 && M[b + 2] < 0 && M[c + 2] < 0)) continue;
    let fx = 0, fy = 0, fz = 0; if (flat) { fx = M[a] + M[b] + M[c]; fy = M[a + 1] + M[b + 1] + M[c + 1]; fz = M[a + 2] + M[b + 2] + M[c + 2]; const l = Math.hypot(fx,fy,fz) || 1; fx /= l; fy /= l; fz /= l; }
    const x0 = Math.max(0,Math.floor(Math.min(ax,bx,cx))), x1 = Math.min(W - 1,Math.ceil(Math.max(ax,bx,cx))), y0 = Math.max(0,Math.floor(Math.min(ay,by,cy))), y1 = Math.min(H - 1,Math.ceil(Math.max(ay,by,cy)));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = ((bx - x)*(cy - y) - (by - y)*(cx - x))/area, v = ((cx - x)*(ay - y) - (cy - y)*(ax - x))/area, w = 1 - u - v; if (u < 0 || v < 0 || w < 0) continue;
      const z = u*S[a + 2] + v*S[b + 2] + w*S[c + 2], p = y*W + x; if (z <= depth[p]) continue; depth[p] = z; const q = p*3;
      if (flat) { norm[q] = fx; norm[q + 1] = fy; norm[q + 2] = fz; } else { norm[q] = u*M[a] + v*M[b] + w*M[c]; norm[q + 1] = u*M[a + 1] + v*M[b + 1] + w*M[c + 1]; norm[q + 2] = u*M[a + 2] + v*M[b + 2] + w*M[c + 2]; } } } };
const chance = (x,y) => { const s = Math.sin(x*127.1 + y*311.7)*43758.5453; return s - Math.floor(s); };
const fill = (stage,spp) => { const D = img.data; D.fill(0); const cell = Math.max(1,Math.round(W/60));
  for (let p = 0; p < depth.length; p++) { if (depth[p] < -1e8) continue; const q = p*3, o = p*4; let x = norm[q], y = norm[q + 1], z = norm[q + 2]; const l = (z < 0 ? -1 : 1)/(Math.hypot(x,y,z) || 1); x *= l; y *= l; z *= l; let r, g, b;
    if (stage === 2) { r = 128 + 127*x; g = 128 + 127*y; b = 128 + 127*z; }
    else { const lamp = Math.max(0,-.5*x + .72*y + .48*z);
      if (stage === 3) { r = g = b = 92 + 150*lamp; b += 4; }
      else { const e = .5 + .56*lamp, shine = Math.max(0,-.3*x + .47*y + .83*z)**38*150; let n = 1; if (spp < 200) { const i = p%W/cell | 0, j = p/W/cell | 0; n = 1 + (chance(i,j) + chance(j + 9,i) - 1)*2.6/Math.sqrt(spp); } r = (255*e + shine)*n; g = (115*e + shine)*n; b = (84*e + shine)*n; } }
    D[o] = r; D[o + 1] = g; D[o + 2] = b; D[o + 3] = 255; }
  pc.putImageData(img,0,0); };

// ---- One stage of the pipeline, drawn into rows y0 to y1 ----
const stage = (k,yaw,share,spp,y0,y1) => { const w = view.width, h = view.height, u = w/50; ctx.save(); ctx.beginPath(); ctx.rect(0,y0,w,y1 - y0); ctx.clip();
  if (k < 2) { pose(coarse,yaw,w,h); const { S, M, I, count } = coarse;
    if (k === 0) { ctx.fillStyle = INK; for (let n = 0; n < count*share; n++) { const i = order[n]*3, front = M[i + 2] > -.05; ctx.globalAlpha = front ? 1 : .22; const r = (front ? .8 : .6)*u; ctx.beginPath(); ctx.arc(S[i],S[i + 1],r,0,7); ctx.fill(); } }
    else { ctx.strokeStyle = INK; ctx.lineWidth = .62*u; ctx.beginPath(); for (let t = 0; t < I.length; t += 3) { const v = [I[t]*3,I[t + 1]*3,I[t + 2]*3]; if (M[v[0] + 2] + M[v[1] + 2] + M[v[2] + 2] < 0) continue; // facing the reader, without the diagonals
        const e = [0,1,2].map(i => Math.hypot(S[v[i]] - S[v[(i + 1)%3]],S[v[i] + 1] - S[v[(i + 1)%3] + 1],(S[v[i] + 2] - S[v[(i + 1)%3] + 2])*w/4.18)), long = e.indexOf(Math.max(...e));
        for (let i = 0; i < 3; i++) if (i !== long) { ctx.moveTo(S[v[i]],S[v[i] + 1]); ctx.lineTo(S[v[(i + 1)%3]],S[v[(i + 1)%3] + 1]); } } ctx.stroke(); } }
  else { const m = k === 3 ? coarse : fine; pose(m,yaw,W,H); raster(m,k === 3); fill(k,spp); ctx.drawImage(pad,0,0,w,h); }
  ctx.restore(); };
const draw = (k,t) => { if (!view.width) return; ctx.clearRect(0,0,view.width,view.height);
  const at = k + t, yaw = still ? .5 : .5*Math.cos(Math.PI*at), now = Math.max(0,k - 1), h = view.height, wipe = k ? clamp((t - .5)/.45,0,1) : 0, cut = Math.round(h*(.08 + .84*wipe)); // the next stage scans in over the second half
  if (k === 5) return stage(4,yaw,1,2**(1 + 7*clamp(t/.95,0,1)),0,h); // samples gather until the picture is clean
  if (k === 6) return stage(5,yaw,1,999,0,h);
  if (wipe < 1) stage(now,yaw,k ? 1 : .3 + .7*t,2,wipe ? cut : 0,h);
  if (wipe) { stage(now + 1,yaw,1,2,0,wipe < 1 ? cut : h); if (wipe < 1) { ctx.fillStyle = CORAL; ctx.fillRect(0,cut,view.width,Math.max(1,view.width/70)); } } };

// ---- Scroll: evenly from section to section, however long each is (the pinned microwave would swamp a true scale) ----
let stops = [], on = -2, raf = 0, last = -1, free = 0;
const move = () => { raf = 0; const y = scrollY, end = stops.length - 1; let k = 0; while (k < end && y >= stops[k + 1]) k++; // k sections are behind the reader
  const t = k === end ? 0 : Math.max(0,(y - stops[k])/(stops[k + 1] - stops[k])), at = k + t; if (at === last) return; last = at;
  rail.style.setProperty('--at',at/ticks.length); rail.classList.toggle('free',y > free); rail.classList.toggle('moved',y > 24);
  const mid = 8 + at*44, room = view.clientHeight*.5 + 4; lit.setAttribute('y2',Math.max(8,mid - room)); lit.style.opacity = mid - room > 8 ? 1 : 0; ahead.setAttribute('y1',Math.min(272,mid + room)); ahead.style.opacity = mid + room < 272 ? 1 : 0;
  ticks.forEach((a,i) => a.classList.toggle('near',Math.abs(i + 1 - at)*44 < room));
  if (k - 1 !== on) { ticks[on]?.removeAttribute('aria-current'); on = k - 1; ticks[on]?.setAttribute('aria-current','true'); ticks.forEach((a,i) => a.classList.toggle('past',i <= on)); }
  draw(k,t); };
const wake = () => { raf ||= requestAnimationFrame(move); };
const measure = () => { const end = document.documentElement.scrollHeight - innerHeight - 2; // a section counts once its title is in the upper third
  stops = [0,...secs.map((s,i) => s.getBoundingClientRect().top + scrollY - (i ? innerHeight*.3 : 2))];
  for (let i = ticks.length, cap = end; i; i--, cap = stops[i + 1] - 80) stops[i] = Math.min(stops[i],cap);
  free = document.querySelector('.track').offsetHeight - innerHeight + 70;
  const css = getComputedStyle(view), w = view.clientWidth - parseFloat(css.paddingLeft)*2, k = Math.min(3,devicePixelRatio || 1); view.width = Math.round(w*k); view.height = Math.round(w*.56*k); W = Math.min(200,view.width*2); H = Math.round(W*.56);
  depth = new Float32Array(W*H); norm = new Float32Array(W*H*3); pad.width = W; pad.height = H; img = pc.createImageData(W,H); last = -1; move(); };
new ResizeObserver(measure).observe(document.body); addEventListener('resize',measure); addEventListener('scroll',wake,{passive:true}); measure();
