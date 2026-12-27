// The first screen: a microwave that checks every proposed joint update against its own rules.
import * as THREE from 'three';
import { buildMicrowave, DOOR_MAX, TIMER_MAX, DIAL_SWEEP } from './microwave.js';

const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const stage = $('.stage'), track = $('.track'), cv = $('#view'), lines = $('#lines'), RAD = Math.PI/180;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x,a,b) => Math.max(a,Math.min(b,x)), mix = (a,b,t) => a+(b-a)*t, ease = t => t*t*(3-2*t);

let renderer;
try { renderer = new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:true, powerPreference:'low-power'}); }
catch { stage.classList.add('no-gl'); }
if (renderer) await Promise.race([document.fonts?.load('600 40px "IBM Plex Sans"'), new Promise(r => setTimeout(r,1500))]).catch(() => {}), run();

function run() {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26,1,.1,80), mw = buildMicrowave();
  scene.add(mw.root);

  // Studio: softboxes for reflections, one shadow-casting key, a floor that only takes shadow
  { const s = new THREE.Scene(); const wall = new THREE.Mesh(new THREE.SphereGeometry(20,24,16), new THREE.MeshBasicMaterial({color:0x8a8a88, side:THREE.BackSide})); s.add(wall);
    const box = (w,h,x,y,z,k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({color:new THREE.Color(k,k,k), side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); s.add(m); };
    box(12,6,0,13,3,5); box(3,14,-13,3,7,7); box(5,10,14,4,4,2.5); box(26,8,0,-9,0,.35);
    const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(s,.02).texture; scene.environmentIntensity = .72; }
  const key = new THREE.DirectionalLight(0xffffff,2.1); key.position.set(-1.3,11.4,6.4); key.castShadow = true; key.shadow.mapSize.set(1024,1024); key.shadow.radius = 5; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-6,near:1,far:28}); scene.add(key);
  const wash = new THREE.HemisphereLight(0xffffff,0xffffff,0); scene.add(wash);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60,60), new THREE.ShadowMaterial({opacity:.24})); floor.rotation.x = -Math.PI/2; floor.position.y = -1.59; floor.receiveShadow = true; scene.add(floor);

  // ---- State and rules -------------------------------------------------------
  const S = {door:0, latched:true, timer:0, heat:false};
  const shown = {door:0, doorV:0, dial:0, start:0, open:0, spin:0, lamp:0}, press = {start:0, open:0};
  const COLOR = {allowed:'#7ccf95', blocked:'#ff7354', adjusted:'#f3c04a'}, WORD = {allowed:'Allowed',blocked:'Blocked',adjusted:'Adjusted'};
  let last = '', flood = 0, hello = 0, tug = 0;

  const say = (kind,rule,force) => {
    const id = kind+rule; if (id === last && !force) return; last = id;
    stage.dataset.verdict = kind; $('#said').textContent = `${WORD[kind]}. ${rule}`;
    stage.style.setProperty('--flood',COLOR[kind]); wash.color.set(COLOR[kind]); flood = 1; stage.classList.add('lit'); clearTimeout(say.t); say.t = setTimeout(() => stage.classList.remove('lit'), kind === 'allowed' ? 450 : 900);
    wake();
  };

  // Each function takes a proposed joint value and says what actually happens.
  const propose = {
    door(to) {
      const from = S.door, lim = clamp(to,0,DOOR_MAX);
      if (S.latched) { shown.strain = clamp(to,0,60)/60; if (to > 2) say('blocked','The latch holds the door until Open is pressed.'); return; }
      if (to > DOOR_MAX) { S.door = lim; say('adjusted','The hinge stops here.'); return; }
      if (lim < 4 && lim < from) { S.door = 0; S.latched = true; say('adjusted','Close enough: the latch catches and pulls the door shut.'); drag = null; return; }
      S.door = lim; say('allowed','The latch is released, so the hinge is free.');
    },
    open() {
      press.open = 1; const was = S.heat;
      if (S.latched) { S.latched = false; S.door = 16; S.heat = false; say('allowed', was ? 'The latch releases, and the interlock cuts the heat.' : 'The button releases the latch.',true); }
      else say('allowed','The latch is already released.',true);
    },
    timer(to) {
      const lim = clamp(to,0,TIMER_MAX);
      S.timer = lim;
      if (Math.abs(to-lim) > .5) return say('adjusted','The dial stops at the end of its scale.');
      if (S.heat && lim < .3) { S.heat = false; return say('allowed','Timer at zero, so heating stops.'); }
      say('allowed', S.heat ? 'Changing the time while it runs is fine.' : 'The dial is free to turn.');
    },
    start() {
      press.start = 1;
      if (S.heat) return say('allowed','Already heating.',true);
      if (!S.latched) return say('blocked','The interlock keeps the heat off until the door is latched.',true);
      if (S.timer < .3) return say('blocked','No time on the timer, so there is nothing to run.',true);
      S.heat = true; say('allowed','Door latched and time set. The turntable follows the heat.',true);
    },
  };
  const tries = { door() { if (S.door > 30) { let d = S.door; const t = setInterval(() => { d -= 7; propose.door(Math.max(d,0)); if (d <= 0) clearInterval(t); },30); } else { last = ''; if (S.latched) { propose.door(40); setTimeout(() => { shown.strain = 0; wake(); },260); } else { propose.door(85); } } },
    open:() => propose.open(), timer:() => propose.timer(S.timer+10), start:() => propose.start() };
  $$('[data-try]').forEach(b => b.addEventListener('click', () => tries[b.dataset.try]()));

  // ---- Camera and layout -----------------------------------------------------
  let free = 0, mid = .5, end = .47, W = 1, H = 1, narrow = false, slot = [.56,.3,.52,.34], p = 0, px = 0, py = 0, sx = 0, sy = 0;
  // Scroll: the parts come out, then hold still long enough to read before the page moves on.
  const part = p => ease(clamp((p-.05)/.55,0,1));
  const layout = () => { W = stage.clientWidth; H = stage.clientHeight; narrow = W < 900; renderer.setPixelRatio(Math.min(devicePixelRatio||1, 2)); renderer.setSize(W,H,false); lines.setAttribute('viewBox',`0 0 ${W} ${H}`);
    // On a phone the object takes whatever height the text above and below leaves free.
    free = $('.intro').getBoundingClientRect().right+18;
    const y = stage.getBoundingClientRect().top, gap = (a,b) => { const t = $(a).getBoundingClientRect().bottom-y, u = $(b).getBoundingClientRect().top-y; return [(t+u)/2/H, Math.max(.16,(u-t-24)/H)]; };
    end = ($('.notes').getBoundingClientRect().left-46)/W-.213; // apart, the rightmost part stops short of the labels
    const low = $('.term').getBoundingClientRect().bottom-y; mid = (($('.intro h1').getBoundingClientRect().top-y+low)/2)/H; // beside the text, both share one centre line
    slot = [(low+H-14)/2/H, Math.max(.16,(H-low-44)/H),...gap('.what','.notes')]; scroll(); };
  const scroll = () => { const r = track.getBoundingClientRect(), span = r.height-H; p = span > 0 ? clamp(-r.top/span,0,1) : 0;
    const q = part(p); stage.style.setProperty('--p',q.toFixed(3)); stage.classList.toggle('apart', q > .5); stage.classList.toggle('moving', q > .04);
    for (const e of ['.intro','.keys']) $(e).inert = q > .5; wake(); };
  const frame = (q,d) => { // d: how far the door has swung // region of the stage the object should fill: centre x,y and width,height as fractions
    const room = (W-free-16)/W;
    const a = narrow ? [mix(.48,.57,d),slot[0],.9,slot[1]] : [(free+(W-free-16)*mix(.47,.5,d))/W,mid,Math.min(.6,room),.68], b = narrow ? [.51,slot[2],.79,slot[3]] : [end,W <= 1040 ? .585 : .545,.47,.68];
    let [cx,cy,w,h] = a.map((v,i) => mix(v,b[i],q)); const t = Math.tan(cam.fov*RAD/2), nw = mix(6.1*mix(1,narrow ? 1.27 : 1.42,d),8.4,q), nh = mix(narrow ? 5.3 : 4.3,narrow ? 6.3 : 6.4,q);
    let dist = Math.max(nw/(w*2*t*W/H), nh/(h*2*t)) + 1.5, yaw = mix(narrow ? .30 : .34,.58,q)+sx*.10, pitch = mix(.24,.33,q)-sy*.05;
    const target = new THREE.Vector3(mix(-.1,.1,q), mix(-.1,.25,q), mix(.3,.6,q));
    cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(dist).add(target);
    cam.lookAt(target); cam.aspect = W/H; cam.setViewOffset(W,H,(.5-cx)*W,(.5-cy)*H,W,H); };
  const at = o => { const v = o.getWorldPosition(new THREE.Vector3()).project(cam); return [(v.x+1)/2*W,(1-v.y)/2*H]; };

  // ---- Frame loop, only while something moves --------------------------------
  let raf = 0, prev = 0, seen = true, face = '';
  const wake = () => { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(tick); };
  const near = (k,to,dt,rate) => { const d = to-shown[k]; if (Math.abs(d) < .002) { shown[k] = to; return false; } shown[k] += d*(1-Math.exp(-dt*rate)); return true; };
  const tick = now => {
    raf = 0; const dt = Math.min((now-prev)/1000 || .016,.05); prev = now; let go = false;
    if (S.heat) { S.timer = Math.max(0,S.timer-dt); if (S.timer === 0) { S.heat = false; say('allowed','Time is up. The timer turns the heat off.',true); } }
    if (tug > 0) { tug -= dt; go = true; }
    if (hello > 0) { if (hello > .9 && hello-dt <= .9 && S.latched) tug = .22; hello -= dt; if (!S.heat) shown.spin += dt*.9; go = true; }
    if (S.heat) { shown.spin += dt*.9; go = true; }
    const pull = S.latched ? Math.max((shown.strain||0)*1.6,tug > 0 ? 3.4 : 0) : S.door;
    shown.doorV += ((pull-shown.door)*190-shown.doorV*22)*dt; shown.door += shown.doorV*dt; if (Math.abs(shown.doorV) > .05 || Math.abs(pull-shown.door) > .05) go = true;
    if (shown.door < 0) { shown.door = 0; shown.doorV *= -.25; }
    go = near('dial',S.timer/TIMER_MAX*DIAL_SWEEP,dt,20) || go; go = near('lamp',S.heat || hello > .5 ? 1 : S.door > 3 ? .35 : 0,dt,9) || go;
    for (const k of ['start','open']) { go = near(k,press[k],dt,28) || go; if (shown[k] > .9) press[k] = 0; }
    if (flood > 0) { flood = Math.max(0,flood-dt*.9); go = true; }
    sx += (px-sx)*.08; sy += (py-sy)*.08; if (Math.abs(px-sx)+Math.abs(py-sy) > .004) go = true;

    const q = part(p), swing = q < 1 ? shown.door : 0;
    mw.explode(q); mw.parts.door.rotation.y = -mix(swing,6,q)*RAD; mw.dial.rotation.z = (DIAL_SWEEP/2-shown.dial*(1-q))*RAD; mw.spin.rotation.y = shown.spin;
    mw.start.position.z = .24-shown.start*.06; mw.open.position.z = .24-shown.open*.06;
    const L = Math.max(shown.lamp*(1-q),q*.5); mw.lamp.material.emissiveIntensity = L*4; mw.bulb.intensity = L*26; mw.liner.emissiveIntensity = Math.max(0,L-.35)*.9*(1-q); wash.intensity = flood*2.2;
    const txt = hello > 0 && !S.timer ? 'OK' : `0:${String(Math.ceil(S.timer)).padStart(2,'0')}`; if (txt !== face) mw.screen(face = txt);
    frame(q,ease(clamp(swing/80,0,1))); scene.updateMatrixWorld(); cam.updateMatrixWorld(); renderer.render(scene,cam); annotate(q);
    if (go) wake();
  };

  // ---- Leader lines ----------------------------------------------------------
  const notes = $$('.notes li'); let markup = '';
  const annotate = q => {
    const box = stage.getBoundingClientRect(); let out = '';
    if (q > .84) { const o = clamp((q-.84)/.15,0,1); // labels wait until the parts have cleared their places
      if (narrow) notes.forEach((n,i) => { const [x,y] = at(mw.anchors[n.dataset.at]); out += `<g opacity="${o}"><circle class="dot" cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y+5}">${i+1}</text></g>`; });
      else { // The latch and the turntable sit behind the control panel, seen from the labels: their lines drop through the gap and pass under it.
      const pts = notes.map(n => { const [x,y] = at(mw.anchors[n.dataset.at]); return {n, x, y, low:{coupling:1, latch:2}[n.dataset.at]||0}; }).sort((a,b) => a.low-b.low || a.y-b.y);
      pts.forEach(({n},i) => { if (n.style.order !== String(i)) n.style.order = i; }); let under = at(mw.anchors.foot)[1]; const side = at(mw.anchors.side)[0]+12; let up = null; // the line above: a line climbing past it starts far enough right not to cross it
      pts.forEach(({n,x,y,low}) => { const r = n.getBoundingClientRect(), y1 = r.top-box.top+14, x1 = r.left-box.left-12; if (low) under = Math.max(under+16,y1);
        const h = low ? under : y, k = Math.min(x1-6,Math.max(x+10, x1-Math.abs(y1-h)-14, y1 < h && n.dataset.at === 'interlock' ? side : 0, up && y1 < up.h ? up.k+10-(h-up.h) : 0)); up = {h,k}; out += `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="5"/><path d="M${low ? `${x} ${y+5}V${h}` : `${x+5} ${y}`}H${k}L${k+Math.min(Math.abs(y1-h),Math.max(0,x1-k))} ${y1}H${x1}"/></g>`; }); } }
    if (out !== markup) lines.innerHTML = markup = out;
  };

  // ---- Direct manipulation ---------------------------------------------------
  const rc = new THREE.Raycaster(), m2 = new THREE.Vector2(); let drag = null;
  const pick = e => { const r = cv.getBoundingClientRect(); m2.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2); rc.setFromCamera(m2,cam);
    if (e.pointerType === 'touch' || e.touch) { const [x,y] = xy(e), c = [['open',mw.open],['start',mw.start]].map(([n,g]) => { const [a,b] = at(g); return {n, d:Math.hypot((a-x)*.7,b-y)}; }).sort((a,b) => a.d-b.d)[0]; if (c.d < 17) return c; }
    const hit = rc.intersectObject(mw.root,true).find(h => h.object.material.opacity !== 0); if (!hit) return null;
    for (let o = hit.object; o; o = o.parent) for (const [n,g] of [['open',mw.open],['start',mw.start],['timer',mw.dial],['door',mw.parts.door]]) if (o === g) return {n,point:hit.point};
    return null; };
  const xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  // Door: the hinge angle whose grabbed point lands closest to the pointer on screen.
  const doorAngle = (grab,[x,y]) => { let best = 0, bd = 1e9; const v = new THREE.Vector3(), h = mw.parts.door.position;
    for (let a = 0; a <= DOOR_MAX+12; a += 1) { v.copy(grab).applyAxisAngle(THREE.Object3D.DEFAULT_UP,-a*RAD).add(h).project(cam); const d = Math.hypot((v.x+1)/2*W-x,(1-v.y)/2*H-y); if (d < bd) { bd = d; best = a; } } return best; };
  cv.addEventListener('pointerdown', e => { if (p > .1) return; const h = pick(e); if (!h) return; last = '';
    if (h.n === 'open' || h.n === 'start') return propose[h.n]();
    cv.setPointerCapture(e.pointerId); stage.classList.add('grab');
    if (h.n === 'door') { const grab = h.point.clone().sub(mw.parts.door.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP,shown.door*RAD); drag = {n:'door',grab,off:doorAngle(grab,xy(e))-S.door}; }
    else { const [cx,cy] = at(mw.dial), [x,y] = xy(e); drag = {n:'timer',a:Math.atan2(y-cy,x-cx),v:S.timer}; } });
  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); if (!calm && e.pointerType === 'mouse') { px = ((e.clientX-r.left)/r.width-.5)*2; py = ((e.clientY-r.top)/r.height-.5)*2; if (!drag) wake(); }
    if (!drag) { if (e.pointerType === 'mouse') { const h = p > .1 ? null : pick(e); cv.style.cursor = !h ? '' : h.n === 'door' || h.n === 'timer' ? 'grab' : 'pointer'; } return; }
    if (drag.n === 'door') propose.door(doorAngle(drag.grab,xy(e))-drag.off);
    else { const [cx,cy] = at(mw.dial), [x,y] = xy(e), a = Math.atan2(y-cy,x-cx); let d = a-drag.a; d = Math.atan2(Math.sin(d),Math.cos(d)); drag.a = a; drag.v = clamp(drag.v+d/RAD/DIAL_SWEEP*TIMER_MAX,-4,TIMER_MAX+4); propose.timer(drag.v); } });
  const drop = () => { drag = null; shown.strain = 0; stage.classList.remove('grab'); wake(); };
  cv.addEventListener('pointerup',drop); cv.addEventListener('pointercancel',drop); cv.addEventListener('lostpointercapture',drop);
  cv.addEventListener('touchstart', e => { if (p <= .1 && pick({clientX:e.touches[0].clientX, clientY:e.touches[0].clientY, touch:true})) e.preventDefault(); }, {passive:false});

  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; prev = 0; wake(); }); io.observe(stage);
  const ro = new ResizeObserver(layout); ro.observe(stage);
  addEventListener('scroll',scroll,{passive:true}); document.addEventListener('visibilitychange',wake);
  cv.addEventListener('webglcontextlost', () => stage.classList.add('no-gl'));
  // Once the build line is typed, the microwave answers with its light and an OK,
  // and its door tugs once at the latch to show that it can be pulled.
  const line = $('.build'), greet = () => { if (!calm) { hello = 2.2; wake(); } };
  if (line?.dataset.verified) greet(); else line?.addEventListener('verified',greet,{once:true});
  layout(); stage.classList.add('ready');
}
