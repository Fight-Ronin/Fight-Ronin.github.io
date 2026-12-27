// The closing terminal: three commands typed once when it comes into view, and a portrait that converges like a path-traced frame.
// Everything keeps its place from the start. Without scripts, or with reduced motion, the finished window is simply there.
(() => {
  const win = document.querySelector('.win');
  if (!win || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wait = ms => new Promise(r => setTimeout(r, ms)), shot = win.querySelector('.shot'), img = shot.querySelector('img');
  const cmds = [...win.querySelectorAll('.cmd')].map(p => { // one element per letter while typing; the words stay whole for screen readers
    const keys = [], walk = document.createTreeWalker(p.querySelector('.in'), NodeFilter.SHOW_TEXT), texts = []; while (walk.nextNode()) texts.push(walk.currentNode);
    for (const t of texts) t.replaceWith(...[...t.data].map(c => { const i = document.createElement('i'); i.textContent = c; keys.push(i); return i; }));
    return { p, keys, ps: p.querySelector('.ps'), out: p.nextElementSibling }; });
  win.classList.add('hush');
  let held; const cursor = (el, idle) => { held?.classList.remove('at', 'idle'); held = el; el?.classList.add('at'); el?.classList.toggle('idle', !!idle); };

  // ---- Portrait: each pixel is a running average of random light samples whose mean is the photo ----
  const W = 320, H = 400, HIT = .4, SPREAD = Math.sqrt(1/HIT - 1), view = document.createElement('canvas'), ctx = view.getContext('2d');
  view.width = W; view.height = H; view.setAttribute('aria-hidden', 'true');
  let photo, frame, sum;
  const ready = img.decode().then(() => { ctx.drawImage(img, 0, 0, W, H); photo = ctx.getImageData(0, 0, W, H).data; frame = ctx.createImageData(W, H); sum = new Float32Array(W*H);
    ctx.fillStyle = '#e4e6e8'; ctx.fillRect(0, 0, W, H); shot.append(view); }).catch(() => { photo = null; });
  const bell = Float32Array.from({ length: 65536 }, () => Math.sqrt(-2*Math.log(1 - Math.random()))*Math.cos(6.2832*Math.random()));
  const render = async () => { await ready; if (!photo) return; const start = performance.now(), px = frame.data; let n = 0;
    await new Promise(done => { const step = now => {
      const goal = Math.max(n + 1, Math.round(2**(Math.min(1, (now - start)/2600)**1.3*9))), k = goal - n, many = k > 3, jitter = SPREAD*Math.sqrt(k); let at = Math.random()*65536 | 0; n = goal;
      for (let i = 0, o = 0; i < sum.length; i++, o += 4) {
        if (many) sum[i] += Math.max(0, k + bell[at = at + 7 & 65535]*jitter); else for (let s = 0; s < k; s++) if (Math.random() < HIT) sum[i] += 1/HIT;
        const e = sum[i]/n; px[o] = photo[o]*e; px[o + 1] = photo[o + 1]*e; px[o + 2] = photo[o + 2]*e; px[o + 3] = 255; }
      ctx.putImageData(frame, 0, 0); n < 512 ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); });
    view.style.opacity = 0; await wait(550); view.remove(); }; // what stays is the untouched photo

  const run = async () => {
    for (const [k, { p, keys, ps, out }] of cmds.entries()) {
      p.classList.add('now'); cursor(ps, true); await wait(k ? 260 : 600);
      for (const key of keys) { key.classList.add('now'); cursor(key); await wait(24 + Math.random()*42); }
      await wait(200); if (!k) render(); if (out) { out.classList.add('now'); await wait(k ? 420 : 620); }
    }
    cursor(cmds.at(-1).p.querySelector('.in'), true); win.classList.remove('hush');
    for (const { keys } of cmds) { const homes = new Set(keys.map(i => i.parentNode)); keys.forEach(i => i.replaceWith(i.textContent)); homes.forEach(h => h.normalize()); }
  };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { rootMargin: '0px 0px -35% 0px' }); io.observe(win);
})();
