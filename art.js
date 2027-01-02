// Procedural Art: the piece being pointed at runs live, one at a time, on its repo's own engine. Everywhere without a mouse, and on a machine that is too slow, the stills stay.
import { Player, PIECES } from './art-live.js';

const HOLD = { druse: 14000, remnant: 6000 }; // how long a finished one is held before it starts over, in ms

export function live(figures) {
  let player = null, dead = false, now = null, raf = 0, wait = 0, ticket = 0; const slow = new Set();
  const stop = f => { if (now !== f) return; now = null; ticket++; clearTimeout(wait); cancelAnimationFrame(raf); f.classList.remove('on'); };
  const run = async f => { const name = f.dataset.live, mine = ticket, alive = () => mine === ticket;
    try { player ??= new Player();
      const size = () => { const w = f.clientWidth; player.stage = player.crop = [w,w]; player.canvas.style.width = player.canvas.style.height = `${w}px`; };
      size(); f.append(player.canvas);
      if (!await player.load(PIECES[name],alive)) return;
      let last = performance.now(), shown = false, done = 0, sum = 0, n = 0, round = 0;
      const frame = t => { if (!alive()) return; raf = requestAnimationFrame(frame);
        const ms = Math.min(t - last,250); last = t; size();
        try {
          if (player.frame < player.warm) { player.advance(2); return; }
          player.draw(ms,false);
          if (!shown) { shown = true; f.classList.add('on'); return; }
          // The player lowers its own resolution first. If that is not enough, this one goes back to its still.
          sum += ms; if (++n === 24) { if (sum/n > (++round < 4 ? 140 : 45)) { slow.add(name); stop(f); } sum = n = 0; }
          if (player.finished) { done ||= t; if (t - done > (HOLD[name] ?? 6000)) { done = 0; player.restart(); } } else done = 0;
        } catch (e) { fail(f,name,e); } };
      raf = requestAnimationFrame(frame);
    } catch (e) { if (player) fail(f,name,e); else { dead = true; stop(f); } } };
  const fail = (f,name,e) => { console.warn(`${name} stays still:`,e.message); slow.add(name); stop(f); };
  const start = f => { if (dead || slow.has(f.dataset.live)) return; if (now) stop(now); now = f; ticket++; wait = setTimeout(run,120,f); };
  figures.forEach(f => { f.addEventListener('pointerenter',e => { if (e.pointerType !== 'touch') start(f); }); f.addEventListener('pointerleave',() => stop(f)); });
  document.addEventListener('visibilitychange',() => { if (document.hidden && now) stop(now); });
}
