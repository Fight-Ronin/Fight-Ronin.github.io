// The drawn trumpet can be played: each valve lowers the open note, B flat, by the steps it does on a real one, and together they add up.
// Nothing sounds, and no audio is set up, until a valve is pressed.
const row = document.querySelector('.valves'), keys = [...row.children], svg = row.parentElement.querySelector('svg'), pistons = [...svg.querySelectorAll('.press')];
const DOWN = [2,1,3], OPEN = 466.16, held = new Map(), still = matchMedia('(prefers-reduced-motion: reduce)').matches; // held: finger, mouse button or key -> valve
let audio = null, stopAt = 0, timer = 0;

function build() {
  const a = new (window.AudioContext || window.webkitAudioContext)(), now = a.currentTime, osc = a.createOscillator(), tone = a.createBiquadFilter(), amp = a.createGain(), wobble = a.createOscillator(), depth = a.createGain(), room = a.createConvolver(), wet = a.createGain(), out = a.createGain();
  // strength of the partials of a trumpet at a medium volume; the low-pass opens as the note starts, which is what makes it sound like brass
  const P = [0,.62,1,.9,.82,.6,.44,.32,.22,.15,.1,.07,.05,.03,.02]; osc.setPeriodicWave(a.createPeriodicWave(new Float32Array(P.length),new Float32Array(P)));
  const n = a.sampleRate*1.1|0, hall = a.createBuffer(2,n,a.sampleRate); for (let c = 0; c < 2; c++) { const d = hall.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random()*2-1)*(1-i/n)**3.2; }
  room.buffer = hall; wet.gain.value = .22; out.gain.value = .3; amp.gain.value = 0; tone.type = 'lowpass'; tone.Q.value = .8; tone.frequency.value = 500; wobble.frequency.value = 5.2; depth.gain.value = 0;
  wobble.connect(depth).connect(osc.detune); osc.connect(tone).connect(amp); amp.connect(out); amp.connect(room).connect(wet).connect(out); out.connect(a.destination); osc.start(now); wobble.start(now);
  return {a,osc,tone,amp,depth};
}
const hold = (p,t) => p.cancelAndHoldAtTime ? p.cancelAndHoldAtTime(t) : (v => { p.cancelScheduledValues(t); p.setValueAtTime(v,t); })(p.value);

function sound() {
  const on = [0,1,2].map(i => [...held.values()].includes(i)), any = on.some(Boolean); clearTimeout(timer);
  if (any) { try { audio ??= build(); } catch { return; } audio.a.resume();
    const {a,osc,tone,amp,depth} = audio, t = a.currentTime + .005, f = OPEN*2**(-DOWN.reduce((s,d,i) => s + d*on[i],0)/12), fresh = !svg.play?.on;
    if (fresh) { hold(osc.frequency,t); osc.frequency.setValueAtTime(f*.975,t); osc.frequency.setTargetAtTime(f,t,.018); hold(amp.gain,t); amp.gain.setTargetAtTime(1,t,.022); amp.gain.setTargetAtTime(.72,t + .14,.12);
      hold(tone.frequency,t); tone.frequency.setTargetAtTime(f*7.5,t,.035); tone.frequency.setTargetAtTime(f*5,t + .16,.16); hold(depth.gain,t); depth.gain.setValueAtTime(0,t); depth.gain.setTargetAtTime(9,t + .4,.3); stopAt = performance.now() + 260; }
    else { hold(osc.frequency,t); osc.frequency.setTargetAtTime(f,t,.009); } // a valve pressed or let go in the middle of a note slurs to the next
    show(on,true); }
  else if (svg.play?.on) { timer = setTimeout(rest,Math.max(0,stopAt - performance.now())); } // a quick tap still gives a full short note
}
function rest() { const {a,amp,tone} = audio, t = a.currentTime; hold(amp.gain,t); amp.gain.setTargetAtTime(0,t,.055); hold(tone.frequency,t); tone.frequency.setTargetAtTime(500,t,.08);
  show([0,0,0],false); timer = setTimeout(() => { svg.play = null; },2500); } // the drawing goes back to fingering by itself
function show(on,sounding) { svg.play = {held:on,on:sounding}; if (still) pistons.forEach((p,i) => p.setAttribute('transform',`translate(0 ${on[i] ? 9 : 0})`)); }
const press = (id,i) => { if (held.get(id) === i) return; held.set(id,i); sound(); }, release = id => { if (held.delete(id)) sound(); };

// Mouse and touch: hold for as long as the note should last, slide across to change valve, use more than one finger for combinations.
const under = e => { const x = e.clientX; let i = keys.findIndex(k => x < k.getBoundingClientRect().right); return i < 0 ? 2 : i; };
row.addEventListener('pointerdown', e => { if (e.button) return; if (e.pointerType === 'mouse') row.setPointerCapture(e.pointerId); press(e.pointerId,under(e)); });
row.addEventListener('pointermove', e => { if (held.has(e.pointerId)) press(e.pointerId,under(e)); });
for (const n of ['pointerup','pointercancel']) addEventListener(n, e => release(e.pointerId));
row.addEventListener('contextmenu', e => e.preventDefault());
// Keyboard: 1, 2 and 3 anywhere on the page; Enter or Space on a focused valve. A click without a pointer comes from a screen reader.
const valve = e => { const i = '123'.indexOf(e.key); return i >= 0 ? i : e.key === 'Enter' || e.key === ' ' ? keys.indexOf(e.target) : -1; };
addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) { if (e.repeat && held.has(e.code)) e.preventDefault(); return; } const i = valve(e); if (i >= 0) { e.preventDefault(); press(e.code,i); } });
addEventListener('keyup', e => release(e.code));
keys.forEach((k,i) => k.addEventListener('click', e => { if (!e.detail && !held.size && performance.now() > stopAt) { press('click',i); setTimeout(() => release('click'),500); } }));
const quiet = () => { if (held.size) { held.clear(); sound(); } }; addEventListener('blur',quiet); document.addEventListener('visibilitychange',() => document.hidden && quiet());
