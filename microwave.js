// The microwave: geometry only. Returns the parts the page moves, and where the
// rule labels attach. Units are decimetres; z points at the viewer.
import * as THREE from 'three';
import { TeapotGeometry } from './lib/TeapotGeometry.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';

const V = (x,y,z) => new THREE.Vector3(x,y,z);
const rect = (w,h,r,P = THREE.Shape) => { const s = new P(), x = -w/2, y = -h/2;
  s.moveTo(x+r,y).lineTo(x+w-r,y).absarc(x+w-r,y+r,r,-Math.PI/2,0).lineTo(x+w,y+h-r).absarc(x+w-r,y+h-r,r,0,Math.PI/2).lineTo(x+r,y+h).absarc(x+r,y+h-r,r,Math.PI/2,Math.PI).lineTo(x,y+r).absarc(x+r,y+r,r,Math.PI,Math.PI*1.5); return s; };
const move = (p,x,y) => { p.curves.forEach(c => { for (const k of ['v1','v2']) if (c[k]) c[k].add(new THREE.Vector2(x,y)); if ('aX' in c) { c.aX += x; c.aY += y; } }); return p; };
const slab = (w,h,r,d,holes = [],bevel = .025) => { const s = rect(w,h,r);
  for (const [hw,hh,hr,hx=0,hy=0] of holes) s.holes.push(move(rect(hw,hh,hr,THREE.Path),hx,hy));
  return new THREE.ExtrudeGeometry(s,{depth:d-bevel*2,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:10}).translate(0,0,bevel); };

export const DOOR_MAX = 105, TIMER_MAX = 30, DIAL_SWEEP = 300;

export function buildMicrowave() {
  const M = {
    white: new THREE.MeshPhysicalMaterial({color:0xf4f3ee, roughness:.38, clearcoat:.5, clearcoatRoughness:.25}),
    panel: new THREE.MeshPhysicalMaterial({color:0xe9e8e2, roughness:.5}),
    black: new THREE.MeshPhysicalMaterial({color:0x17181a, roughness:.32, clearcoat:.6, clearcoatRoughness:.2}),
    steel: new THREE.MeshStandardMaterial({color:0xb9bcc0, roughness:.28, metalness:1}),
    liner: new THREE.MeshStandardMaterial({color:0xdcdad2, emissive:0xffb45a, emissiveIntensity:0, roughness:.55, metalness:.1, side:THREE.DoubleSide}),
    glass: new THREE.MeshPhysicalMaterial({color:0x0b0c0e, roughness:.06, transparent:true, opacity:.34, clearcoat:1, clearcoatRoughness:.03, depthWrite:false}),
    plate: new THREE.MeshPhysicalMaterial({color:0xe8f1f0, roughness:.1, transparent:true, opacity:.5, clearcoat:1}),
    brass: new THREE.MeshStandardMaterial({color:0xc9a25a, roughness:.3, metalness:1}),
  };
  const root = new THREE.Group(), parts = {}, group = n => { const g = new THREE.Group(); root.add(g); return parts[n] = g; };
  const add = (g,geo,mat,x=0,y=0,z=0) => { const m = new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const rb = (w,h,d,r=.04) => new RoundedBoxGeometry(w,h,d,3,r);

  // Outer cover, feet
  const cover = group('cover');
  add(cover, slab(5,2.9,.2,3.5,[[4.82,2.72,.13]],.02), M.white, 0,0,-1.8);
  add(cover, slab(4.86,2.76,.14,.06,[],.01), M.white, 0,0,-1.8);
    for (const x of [-2,2]) for (const z of [-1.3,1.2]) add(cover, new THREE.CylinderGeometry(.16,.13,.14,24), M.black, x,-1.52,z);

  // Cavity: liner, floor, back wall, face frame with latch slots
  const cavity = group('cavity');
  add(cavity, slab(3.5,2.3,.14,3.1,[[3.42,2.22,.11]],.005), M.liner, -.62,0,-1.45);
  add(cavity, slab(3.5,2.3,.14,.05,[],.005), M.liner, -.62,0,-1.5);
  add(cavity, slab(4.82,2.72,.13,.1,[[3.42,2.22,.11,-.62,0]],.012), M.panel, 0,0,1.6);
  for (const y of [.72,-.72]) add(cavity, rb(.12,.36,.03,.012), M.black, 1.22,y,1.7);
  const lamp = add(cavity, rb(.5,.05,.5,.02), new THREE.MeshStandardMaterial({color:0xfff2d8, emissive:0xffca7a, emissiveIntensity:0}), -.62,1.08,-.2); lamp.castShadow = false;
  const bulb = new THREE.PointLight(0xffc27a,0,7,1.6); bulb.position.set(-.62,.75,.1); cavity.add(bulb);

  // Turntable and mug
  const table = group('table'); table.position.set(-.62,-.98,.1); const spin = new THREE.Group(); table.add(spin);
  add(spin, new THREE.CylinderGeometry(1.32,1.32,.05,64), M.plate, 0,0,0);
  add(spin, new THREE.TorusGeometry(1.32,.035,10,72).rotateX(Math.PI/2), M.plate, 0,.02,0);
  add(spin, new THREE.CylinderGeometry(.16,.2,.1,24), M.steel, 0,-.06,0);
  // A Utah teapot in the logo's coral, with the logo's grid drawn along its Bezier patches (lines on the body only)
  const size = .57, seg = 14, geo = new TeapotGeometry(size,seg), uv = geo.attributes.uv, per = (seg+1)**2;
  for (let i=0;i<uv.count;i++) { const patch = Math.floor(i/per); if (patch < 4 || (patch >= 12 && patch < 20) || patch >= 20 && patch < 28) uv.setXY(i,.25,.25); }
  const grid = document.createElement('canvas'); grid.width = grid.height = 1024; const gx = grid.getContext('2d'); gx.fillStyle = '#ff7354'; gx.fillRect(0,0,1024,1024); gx.fillStyle = '#fff';
  for (const t of [0,512,1024]) { gx.fillRect(t-9,0,18,1024); gx.fillRect(0,t-22,1024,44); }
  const gt = new THREE.CanvasTexture(grid); gt.colorSpace = THREE.SRGBColorSpace; gt.anisotropy = 8;
  const glaze = new THREE.MeshPhysicalMaterial({map:gt, roughness:.32, clearcoat:.6, clearcoatRoughness:.2, emissive:0xffffff, emissiveMap:gt, emissiveIntensity:0, side:THREE.DoubleSide});
  const pot = add(spin, geo, glaze, 0,size+.03,0); pot.rotation.y = Math.PI+.34; // spout to the left, as in the logo

  // Electrics behind the panel: transformer, magnetron fins, interlock switch
  const works = group('works');
  add(works, rb(.75,.8,.9), M.black, 1.85,-.85,-.7); add(works, rb(.5,.5,1.0), M.brass, 1.85,-.85,-.7);
  for (let i=0;i<7;i++) add(works, rb(.8,.03,.8,.01), M.steel, 1.85,.2+i*.1,-.7);
  add(works, new THREE.CylinderGeometry(.24,.24,.9,28), M.brass, 1.85,.5,-.7);
  const lock = group('lock');
  add(lock, rb(.26,.5,.34,.03), M.black, 1.27,.72,1.32); add(lock, rb(.05,.34,.05,.015), M.steel, 1.2,.72,1.53).rotation.x = -.35;
  for (const y of [.58,.72,.86]) add(lock, rb(.14,.05,.05,.01), M.brass, 1.45,y,1.3);
  add(cavity, rb(.26,.5,.34,.03), M.black, 1.27,-.72,1.32); // the lower switch stays behind the frame

  // Door, hinged at its left edge
  const door = group('door'); door.position.set(-2.43,0,1.72);
  const D = new THREE.Group(); door.add(D); D.position.set(1.88,0,0);
  add(D, slab(3.74,2.74,.14,.24,[[2.95,1.95,.16]],.035), M.white);
  const pane = add(D, slab(3.0,2.0,.16,.05,[],.01), M.glass, 0,0,.15); pane.castShadow = false;
  const dots = document.createElement('canvas'); dots.width = dots.height = 64; const dc = dots.getContext('2d'); dc.fillStyle = '#fff'; dc.fillRect(0,0,64,64); dc.fillStyle = '#000'; dc.beginPath(); dc.arc(32,32,23,0,7); dc.fill();
  const dt = new THREE.CanvasTexture(dots); dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.repeat.set(52,34); dt.anisotropy = 8;
  const mesh = add(D, new THREE.PlaneGeometry(3,2), new THREE.MeshStandardMaterial({color:0x1b1c1f, roughness:.6, alphaMap:dt, transparent:true, side:THREE.DoubleSide, depthWrite:false}), 0,0,.08); mesh.castShadow = false;
  const hook = new THREE.Shape(); hook.moveTo(0,-.1).lineTo(.3,-.1).lineTo(.42,-.02).lineTo(.42,.02).lineTo(.3,.12).lineTo(.28,.02).lineTo(0,.02).closePath();
  for (const y of [.72,-.72]) add(D, new THREE.ExtrudeGeometry(hook,{depth:.07,bevelSize:.008,bevelThickness:.008}).rotateY(Math.PI/2), M.steel, 1.74,y,.02);

  // Control panel
  const panel = group('panel'); panel.position.set(1.9,0,1.72);
  add(panel, slab(1.06,2.74,.14,.24,[],.035), M.white);
  const ink = document.createElement('canvas'); ink.width = 512; ink.height = 1312; const g = ink.getContext('2d');
  g.translate(256,656); g.fillStyle = g.strokeStyle = '#1a1b1d'; g.lineCap = 'round'; g.lineWidth = 5;
  g.font = '500 40px "IBM Plex Sans", Arial, sans-serif'; g.textAlign = 'center';
  const cy = -60; for (let i=0;i<=30;i++) { const a = (-DIAL_SWEEP/2+i*DIAL_SWEEP/30-90)*Math.PI/180, r0 = 190, r1 = i%10 ? 204 : 220; g.beginPath(); g.moveTo(Math.cos(a)*r0,cy+Math.sin(a)*r0); g.lineTo(Math.cos(a)*r1,cy+Math.sin(a)*r1); g.stroke(); }
  g.fillText('0',-128,cy+226); g.fillText('30',130,cy+226); g.fillText('sec',0,cy+226);
  const it = new THREE.CanvasTexture(ink); it.colorSpace = THREE.SRGBColorSpace; it.anisotropy = 8;
  const print = new THREE.Mesh(new THREE.PlaneGeometry(1,2.5625), new THREE.MeshBasicMaterial({map:it, transparent:true, toneMapped:false})); print.position.z = .243; panel.add(print);
  const scr = document.createElement('canvas'); scr.width = 320; scr.height = 128; const st = new THREE.CanvasTexture(scr); st.colorSpace = THREE.SRGBColorSpace;
  add(panel, rb(.86,.4,.05,.02), M.black, 0,1.0,.24);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(.8,.32), new THREE.MeshBasicMaterial({map:st, toneMapped:false})); lcd.position.set(0,1.0,.268); panel.add(lcd);
  const dial = new THREE.Group(); dial.position.set(0,.117,.24); panel.add(dial);
  add(dial, new THREE.CylinderGeometry(.31,.33,.2,56).rotateX(Math.PI/2), M.black, 0,0,.1); add(dial, rb(.035,.2,.02,.008), M.white, 0,.19,.2);
  const button = (y,h,t) => { const b = new THREE.Group(); b.position.set(0,y,.24); panel.add(b); add(b, rb(.86,h,.12,.05), t ? M.black : M.panel, 0,0,.03);
    const c = document.createElement('canvas'); c.width = 384; c.height = 128; const x = c.getContext('2d'); x.font = '600 74px "IBM Plex Sans", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = t ? '#fff' : '#17181a'; x.fillText(t ? 'Start' : 'Open',192,68);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const l = new THREE.Mesh(new THREE.PlaneGeometry(.6,.2), new THREE.MeshBasicMaterial({map:tx, transparent:true})); l.position.z = .093; b.add(l); return b; };
  const start = button(-.63,.3,true), open = button(-1.05,.4,false);

  const screen = text => { const x = scr.getContext('2d'); x.fillStyle = '#0c0d0e'; x.fillRect(0,0,320,128); x.fillStyle = '#f6f4ea'; x.font = '500 88px Menlo, Consolas, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text,160,70); st.needsUpdate = true; };

  // How far each part travels in the exploded view, and what each rule points at
  const home = Object.fromEntries(Object.entries(parts).map(([k,o]) => [k,o.position.clone()]));
  // Each part leaves the way it could be taken out by hand, so nothing passes through anything: the cover slides off the back before it lifts,
  // the electrics move aside once it is clear, and the switch slides out from behind the frame before it comes forward.
  // One step is [travel, from, to], with from and to as fractions of the whole move.
  const away = {
    cover:[[V(0,0,-3.85),0,.72],[V(-1.5,1.2,0),.7,1]], cavity:[[V(0,0,-.5),0,1]], table:[[V(0,.03,1.5),.06,1]],
    works:[[V(1.55,.35,.3),.55,1]], lock:[[V(0,0,-.5),0,.6],[V(1.6,0,0),.22,.66],[V(.6,-.9,1.4),.64,1]],
    door:[[V(-.55,-.1,3.1),0,1]], panel:[[V(.75,-.1,2.3),0,1]] };
  const explode = t => { for (const k in parts) { const o = parts[k].position.copy(home[k]); for (const [v,a,b] of away[k]) o.addScaledVector(v,Math.max(0,Math.min(1,(t-a)/(b-a)))); } };
  const anchor = (obj,x,y,z) => { const a = new THREE.Object3D(); a.position.set(x,y,z); obj.add(a); return a; };
  const anchors = { latch:anchor(D,1.78,-.72,-.3), interlock:anchor(lock,1.51,.72,1.32), timer:anchor(panel,.2,-.15,.42), button:anchor(open,.4,0,.1), coupling:anchor(table,.45,.02,1.25), foot:anchor(panel,.53,-1.37,.24), side:anchor(works,2.25,-.85,-1.15) };
  return {root, parts, D, dial, start, open, lamp, bulb, spin, liner:M.liner, screen, explode, anchors};
}
