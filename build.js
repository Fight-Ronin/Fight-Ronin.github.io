// The build line as a terminal session: a prompt, a command typed by hand, and a beat before the microwave answers.
// Everything keeps its place from the start, so nothing around it moves; afterwards it is plain text again.
(() => {
  const line = document.querySelector('.build');
  if (!line || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ps = line.querySelector('.ps'), walk = document.createTreeWalker(line, NodeFilter.SHOW_TEXT), texts = [], letters = [];
  while (walk.nextNode()) if (!ps.contains(walk.currentNode) && walk.currentNode.data.trim()) texts.push(walk.currentNode);
  const spans = texts.map(t => { const s = document.createElement('span');
    for (const c of t.data) { if (/\s/.test(c)) { s.append(' '); continue; } const l = document.createElement('i'); l.textContent = c; s.append(l); letters.push(l); }
    t.replaceWith(s); return s; });
  line.classList.add('typing');

  const wait = ms => new Promise(r => setTimeout(r, ms));
  let held; const cursor = (el, idle) => { held?.classList.remove('at', 'idle'); held = el; el?.classList.add('at'); el?.classList.toggle('idle', !!idle); };
  // When each key lands: quick inside a word, slower after punctuation, now and then a hesitation.
  let t = 0; const due = letters.map((l, k) => { const before = letters[k - 1]?.textContent || ''; return t += 13 + Math.random()*26 + (/[({:,.]/.test(before) ? 55 + Math.random()*70 : 0) + (Math.random() < .04 ? 90 : 0); });

  (async () => {
    cursor(ps, true); await wait(850);
    const start = performance.now(); let n = 0;
    await new Promise(done => { const step = now => {
      while (n < letters.length && now - start >= due[n]) letters[n++].classList.add('on');
      if (n) cursor(letters[n - 1]);
      n < letters.length ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); });
    await wait(420);
    line.dataset.verified = '1'; line.dispatchEvent(new Event('verified'));
    spans.forEach((s, k) => s.replaceWith(texts[k])); line.classList.remove('typing');
    cursor(line.querySelector('.shut'), true); await wait(4500); cursor(null);
  })();
})();
