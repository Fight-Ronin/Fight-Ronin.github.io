// Scenon: one room in five rendering styles, parted by four dividers. Drag one, or use the arrow keys; a style's name shows it whole, and once more brings all five back.
const view = document.querySelector('.styles'), picks = [...document.querySelectorAll('[data-style]')];
if (view) { const bars = [...view.querySelectorAll('i')], rest = bars.map((_,i) => 100*(i + 1)/(bars.length + 1)), row = document.querySelector('.picks'); let at = [...rest];
  view.addEventListener('dragstart',e => e.preventDefault()); // otherwise the browser drags the picture away instead of the divider
  const set = (to,glide) => { at = to; view.classList.toggle('glide',!!glide); row.classList.toggle('glide',!!glide);
    row.style.gridTemplateColumns = picks.map((_,k) => `minmax(max-content,${(at[k] ?? 100) - (at[k-1] ?? 0)}fr)`).join(' '); // each name stays under its own strip
    bars.forEach((b,i) => { view.style.setProperty('--' + 'abcd'[i],at[i] + '%'); b.setAttribute('aria-valuenow',Math.round(at[i])); b.style.zIndex = at[i] > 50 ? bars.length + 1 - i : 1 + i; }); // where dividers meet at an edge, the one that opens the next style is on top
    picks.forEach((x,k) => x.setAttribute('aria-pressed',String(at.every((v,i) => v === (i < k ? 0 : 100))))); };
  const slide = (i,v,glide) => { v = Math.max(0,Math.min(100,v)); set(at.map((u,k) => k < i ? Math.min(u,v) : k > i ? Math.max(u,v) : v),glide); }; // a divider pushes its neighbours along
  bars.forEach((b,i) => { let off = null;
    b.addEventListener('pointerdown', e => { if (e.button) return; off = e.clientX - at[i]/100*view.clientWidth; b.setPointerCapture(e.pointerId); b.classList.add('held'); });
    b.addEventListener('pointermove', e => { if (off !== null) slide(i,(e.clientX - off)/view.clientWidth*100); });
    for (const n of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(n,() => { off = null; b.classList.remove('held'); });
    b.addEventListener('keydown', e => { const step = {ArrowLeft:-2,ArrowDown:-2,ArrowRight:2,ArrowUp:2,PageDown:-10,PageUp:10}[e.key], v = e.key === 'Home' ? 0 : e.key === 'End' ? 100 : step && at[i] + step;
      if (v === undefined) return; e.preventDefault(); slide(i,v,true); }); });
  picks.forEach((x,k) => x.addEventListener('click',() => set(x.getAttribute('aria-pressed') === 'true' ? [...rest] : rest.map((_,i) => i < k ? 0 : 100),true)));
  set(at); }

// Clips stay still until pointed at; on touch they play while in view.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover:hover)').matches;
if (!still) document.querySelectorAll('.notes4 video,.two video').forEach(c => { const play = () => c.play().catch(() => {});
  if (hover) { const a = c.closest('a'); for (const n of ['pointerenter','focus']) a.addEventListener(n,play); for (const n of ['pointerleave','blur']) a.addEventListener(n,() => c.pause()); }
  else new IntersectionObserver(([e]) => e.isIntersecting ? play() : c.pause(),{threshold:.6}).observe(c); });
if (!still) document.querySelectorAll('video[data-inview]').forEach(c => new IntersectionObserver(([e]) => e.isIntersecting ? c.play().catch(() => {}) : c.pause(),{threshold:.35}).observe(c));
// Three of the Procedural Art pieces run their own shaders while pointed at; the code loads as their section comes near.
const figures = document.querySelectorAll('[data-live]');
if (!still && hover && figures.length) { const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); import('./art.js').then(m => m.live(figures)); } },{rootMargin:'600px'}); near.observe(figures[0]); }
if (still) document.querySelectorAll('video[autoplay]').forEach(c => c.pause());
// Directory: a note's picture or clip takes the drawing's place while the note is pointed at or focused.
document.querySelectorAll('.topic').forEach(t => { const pics = t.querySelectorAll('.sketch img,.sketch video');
  if (pics.length) t.querySelectorAll('li a').forEach((a,i) => { const c = pics[i]; if (!c) return;
    const on = () => { c.classList.add('on'); if (c.play && !still) c.play().catch(() => {}); }, off = () => { c.classList.remove('on'); c.pause?.(); };
    if (hover) { a.addEventListener('pointerenter',on); a.addEventListener('pointerleave',off); }
    a.addEventListener('focus',() => a.matches(':focus-visible') && on()); a.addEventListener('blur',off); }); });

// On a note, the section being read is marked in its list.
const toc = [...document.querySelectorAll('.toc a')];
if (toc.length) { const secs = toc.map(a => document.querySelector(a.hash)); let on = -1;
  const mark = () => { let i = -1; secs.forEach((s,k) => { if (s.getBoundingClientRect().top < innerHeight*.45) i = k; }); if (i !== on) { toc[on]?.removeAttribute('aria-current'); toc[on = i]?.setAttribute('aria-current','true'); } };
  addEventListener('scroll',mark,{passive:true}); mark(); }

// Links within a page glide; arriving from another page lands on the section at once.
const glide = () => setTimeout(() => document.documentElement.classList.add('smooth'),300);
document.readyState === 'complete' ? glide() : addEventListener('load',glide);
