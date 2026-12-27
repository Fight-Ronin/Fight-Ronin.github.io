// Brings the topic drawings to life. The black lines stay as SVG; each simulation draws its coral part on a canvas above,
// in the drawing's own units, and only while it is on screen. With reduced motion the still drawings remain.
const css = getComputedStyle(document.documentElement), CORAL = css.getPropertyValue('--coral').trim(), INK = css.getPropertyValue('--ink').trim();
const R = Math.random, TAU = 7, clamp = (x,a,b) => Math.max(a,Math.min(b,x)), ease = t => t*t*(3-2*t);
const disc = (c,x,y,r) => { c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); };
const poly = (c,P) => { c.beginPath(); P.forEach((p,i) => i ? c.lineTo(p[0],p[1]) : c.moveTo(p[0],p[1])); c.stroke(); };

const SIM = {
  // Photons leave the lamp, bounce around the box and off the ball, and leave a mark at every hit. The lamp follows the pointer.
  light() {
    const Z = 322, ball = [50,-40,100], br = 52, dots = []; let lampX = 0, paths = [], wait = 0, owed = 0, k = 0;
    const flat = ([x,y,z]) => { const s = Z/(Z+z); return [160+x*s,100-y*s]; };
    const sphere = (o,d) => { const q = [o[0]-ball[0],o[1]-ball[1],o[2]-ball[2]], b = q[0]*d[0]+q[1]*d[1]+q[2]*d[2], e = b*b-(q[0]**2+q[1]**2+q[2]**2-br*br); return e < 0 ? 1e9 : -b-Math.sqrt(e); };
    const hidden = p => { const d = [p[0],p[1],p[2]+Z], l = Math.hypot(...d), t = sphere([0,0,-Z],d.map(x => x/l)); return t > 0 && t < l-.5; };
    const around = n => { let v; do v = [R()*2-1,R()*2-1,R()*2-1]; while (Math.hypot(...v) > 1 || Math.hypot(...v) < .1); const l = Math.hypot(...v), w = v.map((x,i) => x/l+n[i]), m = Math.hypot(...w) || 1; return w.map(x => x/m); };
    const photon = () => { let o = [lampX+(R()*2-1)*48,91.9,62+R()*80], d = around([0,-1,0]); const P = [o];
      for (let b = 0; b < 4; b++) { let t = 1e9, n = null;
        [[0,150,-150],[1,92,-92],[2,200,0]].forEach(([a,hi,lo]) => { const s = ((d[a] > 0 ? hi : lo)-o[a])/d[a]; if (s > 1e-3 && s < t) { t = s; n = [0,0,0]; n[a] = d[a] > 0 ? -1 : 1; } });
        const s = sphere(o,d); if (s > 1e-3 && s < t) { t = s; n = [0,1,2].map(a => (o[a]+d[a]*t-ball[a])/br); }
        o = o.map((x,a) => x+d[a]*t); P.push(o); if (o[2] < .5 && n[2] === 1) break; d = around(n); o = o.map((x,a) => x+n[a]*.05); if (R() < .25) break; }
      return P; };
    const mark = p => { if (p[2] > .5 && !hidden(p)) { dots[k++ % 760] = [...flat(p),0]; } };
    const gather = n => { for (; n > 0; n--) photon().slice(1).forEach(mark); };
    gather(170);
    return (c,dt,ptr) => {
      lampX += ((ptr ? clamp((ptr.x-160)*1.25,-98,98) : 0)-lampX)*Math.min(1,dt*7);
      owed += dt*(ptr ? 110 : 14); gather(owed|0); owed %= 1;
      if ((wait -= dt) < 0) { wait = ptr ? .3 : .85; const P = photon(); if (P.length > 2) paths.push({P,s:0}); }
      c.fillStyle = INK; c.globalAlpha = .62; for (const q of dots) { c.fillRect(q[0]-.55,q[1]-.55,1.1,1.1); } c.globalAlpha = 1;
      c.strokeStyle = INK; c.lineWidth = 1.1; c.beginPath(); [[-51,60],[51,60],[51,144],[-51,144]].forEach(([x,z],i) => c[i ? 'lineTo' : 'moveTo'](...flat([lampX+x,92,z]))); c.closePath(); c.stroke();
      c.strokeStyle = c.fillStyle = CORAL; c.lineWidth = 2;
      for (const p of paths) { p.s += dt*210; let s = p.s; const total = p.P.slice(1).reduce((a,q,i) => a+Math.hypot(...q.map((x,j) => x-p.P[i][j])),0), a = clamp(1-(p.s-total-90)/150,0,1); p.dead = !a;
        for (let i = 1; i < p.P.length && s > 0; i++) { const A = p.P[i-1], B = p.P[i], l = Math.hypot(...B.map((x,j) => x-A[j])), t = Math.min(1,s/l), n = Math.ceil(l*t/5); c.globalAlpha = a;
          for (let j = 0; j < n; j++) { const u = A.map((x,m) => x+(B[m]-x)*t*j/n), w = A.map((x,m) => x+(B[m]-x)*t*(j+1)/n); if (!hidden(u)) poly(c,[flat(u),flat(w)]); }
          if (s >= l && !hidden(B)) disc(c,...flat(B),2.6); s -= l; } }
      paths = paths.filter(p => !p.dead); c.globalAlpha = 1; };
  },

  // Gradient descent with momentum on the drawn surface, from a new start each time. Click the surface to choose the start.
  descent() {
    const g = (x,y) => .25*(x*x*.6+y*y*.8)-.95*Math.exp(-((x-.5)**2+(y-.35)**2)*1.7)-.38*Math.exp(-((x+.95)**2+(y-.6)**2)*3);
    const flat = (x,y) => [160+(x-y)*53.5,108+(x+y)*25-(g(x,y)+.02)*50]; let runs = [], next = 0;
    const run = (x,y) => { let vx = 0, vy = 0; const P = [[x,y]], e = 1e-4;
      for (let i = 0; i < 90; i++) { vx = vx*.8-.05*(g(x+e,y)-g(x-e,y))/2/e; vy = vy*.8-.05*(g(x,y+e)-g(x,y-e))/2/e; x = clamp(x+vx,-1.38,1.38); y = clamp(y+vy,-1.38,1.38); P.push([x,y]); }
      runs.push({P:P.map(p => flat(...p)),t:0}); if (runs.length > 4) runs.shift(); next = 4.6; };
    const under = q => { let b = [0,0], bd = 1e9; for (let i = 0; i <= 44; i++) for (let j = 0; j <= 44; j++) { const x = -1.35+2.7*i/44, y = -1.35+2.7*j/44, f = flat(x,y), d = Math.hypot(f[0]-q.x,f[1]-q.y); if (d < bd) { bd = d; b = [x,y]; } } return b; };
    return (c,dt,ptr) => {
      if (ptr?.tap) run(...under(ptr)); else if ((next -= dt) < 0) { const a = R()*6.28; runs.length ? run(Math.cos(a)*1.3,Math.sin(a)*1.3) : run(-.75,-1.15); }
      c.strokeStyle = c.fillStyle = CORAL;
      runs.forEach((r,i) => { r.t += dt; const last = i === runs.length-1, k = Math.min(r.P.length-1,r.t*26), n = k|0, a = clamp(1-(r.t-(last ? 9 : 5.2))/2.5,0,1);
        const h = r.P[n], m = r.P[Math.min(n+1,r.P.length-1)], q = [h[0]+(m[0]-h[0])*(k-n),h[1]+(m[1]-h[1])*(k-n)];
        c.globalAlpha = a*(last ? 1 : .4); c.lineWidth = last ? 2.4 : 1.6; poly(c,[...r.P.slice(0,n+1),q]); if (last) { for (let j = 0; j <= n && j < 40; j += 6) disc(c,...r.P[j],2); disc(c,...q,4.6); } });
      c.globalAlpha = 1; };
  },

  // A batch splits over four devices, is exchanged between layers and gathered. Click to send another.
  packets() {
    const X = [70,130,190,250], Y = [31,77,123,169], T = [.8,.95,.95,.95,.8]; let jobs = [], next = 0;
    return (c,dt,ptr) => {
      if (ptr?.tap || (next -= dt) < 0) { if (jobs.length < 5) jobs.push(0); next = ptr ? 1.7 : 4.4; }
      const heat = [0,0,0,0]; let end = 0; c.fillStyle = CORAL;
      jobs = jobs.map(t => t+dt).filter(t => t < 6);
      for (let t of jobs) { let s = 0; while (s < 5 && t > T[s]) t -= T[s++]; if (s > 4) { end = Math.max(end,1-t/1.2); continue; }
        if (s) heat[s-1] = Math.max(heat[s-1],1-t/T[s]);
        const u = ease(clamp((t/T[s]-.22)/.78,0,1)); if (!s || u > 0) for (const a of s ? Y : [100]) for (const b of s < 4 ? Y : [100]) { const x0 = s ? X[s-1]+13 : 26, x1 = s < 4 ? X[s]-13 : 294; disc(c,x0+(x1-x0)*u,a+(b-a)*u,s && s < 4 ? 1.9 : 3); } }
      heat.forEach((h,i) => { if (h <= 0) return; c.globalAlpha = h*.5; for (const y of Y) { c.beginPath(); c.roundRect(X[i]-13,y-11,26,22,3); c.fill(); } });
      c.globalAlpha = 1; disc(c,300,100,6+Math.max(0,end)*3); };
  },

  // An agent walks the best policy. Click a cell to move the goal: every arrow is solved again and turns.
  grid() {
    const W = 9, H = 5, S = 33, ox = 11.5, oy = 17.5, wall = new Set([2,11,20,23,32,41,16]), dir = [[1,0],[0,1],[-1,0],[0,-1]], free = [...Array(W*H).keys()].filter(i => !wall.has(i));
    const mid = i => [ox+(i%W+.5)*S,oy+((i/W|0)+.5)*S], turn = free.reduce((o,i) => (o[i] = null,o),{}); let goal = 35, best = {}, trail = [9], t = 0, rest = 0, trips = 0;
    const step = (i,[x,y]) => { const a = i%W+x, b = (i/W|0)+y, j = b*W+a; return a < 0 || b < 0 || a >= W || b >= H || wall.has(j) ? -1 : j; };
    const solve = () => { best = {[goal]:-1}; for (const Q = [goal]; Q.length;) { const i = Q.shift(); dir.forEach((d,k) => { const j = step(i,d); if (j >= 0 && !(j in best)) { best[j] = (k+2)%4; Q.push(j); } }); } };
    const start = () => { let i; do i = free[R()*free.length|0]; while (i === goal || Math.abs(i%W-goal%W)+Math.abs((i/W|0)-(goal/W|0)) < 4); trail = [i]; t = rest = 0; };
    solve(); for (const i of free) turn[i] = best[i]*Math.PI/2;
    return (c,dt,ptr) => {
      if (ptr?.tap) { const i = clamp((ptr.y-oy)/S|0,0,H-1)*W+clamp((ptr.x-ox)/S|0,0,W-1); if (!wall.has(i) && i !== goal) { goal = i; trips = 0; solve(); const at = trail.at(-1); trail = [at]; t = rest = 0; if (at === goal) start(); } }
      let i = trail.at(-1), to = i;
      if (i !== goal) { to = step(i,dir[best[i]]); if ((t += dt/.36) >= 1) { t = 0; trail.push(i = to); } }
      else if ((rest += dt) > 2) { if (++trips % 3 === 0) { goal = free[R()*free.length|0]; solve(); } start(); i = to = trail[0]; }
      c.strokeStyle = INK; c.lineWidth = 1.1; const on = new Set(trail);
      for (const j of free) { if (j === goal) continue; const a = best[j]*Math.PI/2, d = Math.atan2(Math.sin(a-turn[j]),Math.cos(a-turn[j])); turn[j] += d*Math.min(1,dt*6); if (on.has(j)) continue;
        c.save(); c.translate(...mid(j)); c.rotate(turn[j]); c.beginPath(); c.moveTo(-6,0); c.lineTo(6,0); c.moveTo(2,-3); c.lineTo(6,0); c.lineTo(2,3); c.stroke(); c.restore(); }
      const a = mid(i), b = mid(to === -1 ? i : to), u = i === to ? 0 : ease(t), q = [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
      c.fillStyle = c.strokeStyle = CORAL; disc(c,...mid(goal),6); c.globalAlpha = clamp(1-(rest-1.2)/.7,0,1); c.lineWidth = 2.4; poly(c,[...trail.map(mid),q]); disc(c,...mid(trail[0]),3); disc(c,...q,4.4); c.globalAlpha = 1; };
  },

  // Air runs through the tubes while the valves play. Point at a valve to press it.
  air(svg) {
    const run = svg.querySelector('.run'), tube = new Path2D(run.getAttribute('d')), keys = [...svg.querySelectorAll('.press')], down = [0,0,0], wide = parseFloat(getComputedStyle(run).strokeWidth); let t = 0, beat = 0, want = [0,0,0];
    const FINGERS = [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,1,1],[1,0,1],[0,0,0]];
    return (c,dt,ptr) => { const play = svg.play; t += dt*(play?.on ? 2.6 : 1); if ((beat -= dt) < 0) { beat = [.32,.32,.64,.96][R()*4|0]; want = FINGERS[R()*FINGERS.length|0]; }
      keys.forEach((k,i) => { const w = play?.held ? +play.held[i] : ptr ? 0 : want[i]; down[i] += (w-down[i])*Math.min(1,dt*18); k.setAttribute('transform',`translate(0 ${(down[i]*9).toFixed(2)})`); });
      c.strokeStyle = c.fillStyle = CORAL; c.lineWidth = wide; c.globalAlpha = play?.on ? .6 : .28; c.stroke(tube); c.globalAlpha = 1; c.setLineDash([70,58]); c.lineDashOffset = -t*62; c.stroke(tube); c.setLineDash([]); };
  },
};

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const views = [...document.querySelectorAll('svg[data-live]')].map(svg => { const box = svg.parentElement, cv = document.createElement('canvas'), v = {cv, c:cv.getContext('2d'), sim:SIM[svg.dataset.live](svg), on:false, ptr:null};
    cv.setAttribute('aria-hidden','true'); svg.after(cv); box.classList.add('live');
    const at = e => { const r = cv.getBoundingClientRect(); return {x:8+(e.clientX-r.left)/r.width*304, y:4+(e.clientY-r.top)/r.height*190}; };
    box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') v.ptr = {...at(e), tap:v.ptr?.tap}; }); box.addEventListener('pointerleave', () => v.ptr = null);
    box.addEventListener('click', e => { v.ptr = {...at(e), tap:true, touch:e.pointerType !== 'mouse'}; });
    new ResizeObserver(() => { const k = Math.min(devicePixelRatio||1,2); cv.width = cv.clientWidth*k; cv.height = cv.clientHeight*k; }).observe(cv);
    new IntersectionObserver(([e]) => { v.on = e.isIntersecting; wake(); }).observe(box); return v; });
  let raf = 0, prev = 0;
  const wake = () => { if (!raf && !document.hidden && views.some(v => v.on)) { prev = 0; raf = requestAnimationFrame(tick); } };
  const tick = now => { raf = 0; const dt = Math.min((now-prev)/1000 || .016,.05); prev = now;
    for (const v of views) if (v.on && v.cv.width) { const s = v.cv.width/304; v.c.setTransform(s,0,0,s,-8*s,-4*s); v.c.clearRect(8,4,304,190); v.c.lineJoin = v.c.lineCap = 'round'; v.sim(v.c,dt,v.ptr); if (v.ptr?.tap) v.ptr = v.ptr.touch ? null : {...v.ptr, tap:false}; }
    wake(); if (raf) prev = now; };
  document.addEventListener('visibilitychange',wake);
}
