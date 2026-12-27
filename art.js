// Procedural Art: Vitreous, Ember and Plate run live while pointed at, one at a time. Everything else, and everywhere without a mouse, keeps the stills.
import * as src from './art-shaders.js';

const VERT = '#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID & 1,gl_VertexID >> 1)*4.-1.,0.,1.);}';

export class Runner {
  constructor() {
    this.canvas = document.createElement('canvas'); this.canvas.setAttribute('aria-hidden','true');
    const gl = this.gl = this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
    if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw Error('no float targets');
    this.parallel = gl.getExtension('KHR_parallel_shader_compile');
    gl.bindVertexArray(gl.createVertexArray());
    this.pieces = {}; this.resolve = this.program(src.resolve); this.blur = this.program(src.bloom);
    this.sum = this.target(); this.halo = [this.target(),this.target()]; for (const h of this.halo) this.size(h,256,256);
  }
  program(frag) { const { gl } = this, p = gl.createProgram(), s = [[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,frag]].map(([t,code]) => { const x = gl.createShader(t); gl.shaderSource(x,code); gl.compileShader(x); gl.attachShader(p,x); return x; });
    gl.linkProgram(p); const at = {}; return { p, s, at:n => at[n] ??= gl.getUniformLocation(p,n) }; }
  // Compiling can take a moment, so it is started early and asked about, never waited for.
  ready(name) { const { gl } = this, q = this.pieces[name] ??= this.program(src[name].frag);
    if (q.ok) return true;
    if (this.parallel && ![q,this.resolve,this.blur].every(x => gl.getProgramParameter(x.p,this.parallel.COMPLETION_STATUS_KHR))) return false;
    for (const x of [q,this.resolve,this.blur]) if (!gl.getProgramParameter(x.p,gl.LINK_STATUS)) throw Error(x.s.map(y => gl.getShaderInfoLog(y)).join('\n') || 'link');
    return q.ok = true; }
  target() { const { gl } = this, tex = gl.createTexture(), fbo = gl.createFramebuffer(); return { tex, fbo, w:0 }; }
  size(t,w) { if (t.w === w) return false; const { gl } = this; t.w = w; gl.bindTexture(gl.TEXTURE_2D,t.tex); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,w,0,gl.RGBA,gl.HALF_FLOAT,null);
    for (const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,k,v);
    gl.bindFramebuffer(gl.FRAMEBUFFER,t.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t.tex,0); return true; }
  use(q,to,w) { const { gl } = this; gl.useProgram(q.p); gl.bindFramebuffer(gl.FRAMEBUFFER,to); gl.viewport(0,0,w,w); }
  // One frame of a piece at `time` seconds, blended into the frames before it; `n` counts frames since the piece started.
  draw(name,time,n,px,spp) { const { gl, sum, resolve, blur } = this, piece = src[name], q = this.pieces[name];
    if (this.canvas.width !== px) this.canvas.width = this.canvas.height = px;
    if (this.size(sum,px)) n = 0;
    this.use(q,sum.fbo,px); gl.uniform2f(q.at('uFullRes'),px,px); gl.uniform1f(q.at('uTime'),time); gl.uniform1i(q.at('uFrame'),Math.round(time*60)); gl.uniform1i(q.at('uSpp'),spp); gl.uniform1i(q.at('uSampleBase'),(this.base = (this.base ?? 0) + spp) % 4096);
    gl.enable(gl.BLEND); gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA); gl.blendColor(0,0,0,Math.max(.25,1/(n + 1))); gl.drawArrays(gl.TRIANGLES,0,3); gl.disable(gl.BLEND);
    const b = piece.bloom; let [a,c] = this.halo; gl.activeTexture(gl.TEXTURE0);
    if (b) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER,sum.fbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,a.fbo); gl.blitFramebuffer(0,0,px,px,0,0,256,256,gl.COLOR_BUFFER_BIT,gl.LINEAR);
      const pass = (x,y,first) => { this.use(blur,c.fbo,256); gl.bindTexture(gl.TEXTURE_2D,a.tex); gl.uniform2f(blur.at('uStep'),x,y); gl.uniform1i(blur.at('uExtract'),first); gl.uniform1f(blur.at('uThreshold'),b.threshold); gl.uniform1f(blur.at('uInvSamples'),1); gl.drawArrays(gl.TRIANGLES,0,3); [a,c] = [c,a]; };
      pass(0,0,1); for (let i = 0; i < b.iterations; i++) { pass(1 << i,0,0); pass(0,1 << i,0); } }
    this.use(resolve,null,px); gl.uniform1i(resolve.at('uAccum'),0); gl.uniform1i(resolve.at('uBloomTex'),1); gl.bindTexture(gl.TEXTURE_2D,sum.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,a.tex); gl.activeTexture(gl.TEXTURE0);
    gl.uniform1f(resolve.at('uInvSamples'),1); gl.uniform1f(resolve.at('uDitherLsb'),1/255); gl.uniform1f(resolve.at('uDisplayExposure'),piece.exposure); gl.uniform1i(resolve.at('uDisplayTonemap'),piece.tonemap); gl.uniform1f(resolve.at('uBloomStrength'),b ? b.strength : 0); gl.uniform2f(resolve.at('uFullRes'),px,px);
    gl.drawArrays(gl.TRIANGLES,0,3); }
}

// Share of full size, and samples per pixel. A piece starts in the middle and moves to what the graphics card manages.
const STEPS = [[.55,1],[.75,1],[1,1],[1,2],[1,4]];

export function live(figures) {
  let run = null, dead = false, now = null, raf = 0; const best = {}, slowOnes = new Set();
  const stop = f => { if (now !== f) return; now = null; cancelAnimationFrame(raf); f.classList.remove('on'); };
  const start = f => { const name = f.dataset.live; if (dead || slowOnes.has(name)) return; if (now) stop(now); now = f;
    try { run ??= new Runner(); } catch { dead = true; now = null; return; }
    let step = best[name] ?? 1, top = STEPS.length - 1, n = 0, t0 = 0, last = 0, slow = 0, count = 0;
    if (run.canvas.parentNode !== f) f.append(run.canvas);
    const frame = t => { if (now !== f) return; raf = requestAnimationFrame(frame);
      try { if (!run.ready(name)) return;
        if (!n) { t0 = last = t; }
        const full = Math.min(900,Math.round(f.clientWidth*Math.min(devicePixelRatio,2))), [k,spp] = STEPS[step];
        run.draw(name,(t - t0)/1000,n,Math.max(64,Math.round(full*k)),spp);
        if (n++ === 1) f.classList.add('on'); // the still gives way once the first frames are there; both start from the same moment of the piece
        if (n > 3) { slow += t - last; if (++count === 16) { const ms = slow/count; slow = count = 0;
          if (ms > 25) { top = Math.max(0,step - 1); if (step) step = ms > 60 ? Math.max(0,step - 2) : step - 1; else if (ms > 60) { slowOnes.add(name); stop(f); } } // too slow even at the smallest: this one stays a still
          else if (step < top) step++;
          best[name] = step; } }
        last = t;
      } catch (e) { console.warn('Procedural Art stays still:',e.message); dead = true; stop(f); } };
    raf = requestAnimationFrame(frame); };
  figures.forEach(f => { f.addEventListener('pointerenter',e => { if (e.pointerType !== 'touch') start(f); }); f.addEventListener('pointerleave',() => stop(f)); });
  document.addEventListener('visibilitychange',() => { if (document.hidden && now) stop(now); });
}
