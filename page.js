// Scenon viewer: the same camera in four rendering styles, side by side; pick one to see it whole.
const v = document.querySelector('.styles'), b = [...document.querySelectorAll('[data-style]')];
if (v) b.forEach(x => x.addEventListener('click', () => { const on = v.dataset.show === x.dataset.style ? '' : x.dataset.style; v.dataset.show = on; b.forEach(y => y.setAttribute('aria-pressed', String(y.dataset.style === on))); }));

// Clips stay still until pointed at; on touch they play while in view.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover:hover)').matches;
if (!still) document.querySelectorAll('.notes4 video').forEach(c => { const play = () => c.play().catch(() => {});
  if (hover) { const a = c.closest('a'); for (const n of ['pointerenter','focus']) a.addEventListener(n,play); for (const n of ['pointerleave','blur']) a.addEventListener(n,() => c.pause()); }
  else new IntersectionObserver(([e]) => e.isIntersecting ? play() : c.pause(),{threshold:.6}).observe(c); });
if (!still) document.querySelectorAll('video[data-inview]').forEach(c => new IntersectionObserver(([e]) => e.isIntersecting ? c.play().catch(() => {}) : c.pause(),{threshold:.35}).observe(c));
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
