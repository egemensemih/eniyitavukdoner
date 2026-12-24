// Dönerci Telaşı — simülasyonun durumunu ekrana çizen katman
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { L, PADS, STOCK_CAP } from './sim.js';
import * as M from './models.js';
import { buildWorld, gardenDeck, gardenLot, canvasTex, FONT } from './world.js';
import { icon } from './icons.js';
const { C, mat } = M;
const _m = new T.Matrix4(), _q = new T.Quaternion(), _p = new T.Vector3(), _s = new T.Vector3(), _e = new T.Euler(), _v = new T.Vector3(), _c = new T.Color();
const back = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const fmt = n => Math.round(n).toLocaleString('tr-TR');
export const short = n => n >= 1e6 ? (n / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' Mn' : n >= 1e5 ? Math.round(n / 1e3).toLocaleString('tr-TR') + ' B' : fmt(n);

// Aynı ürünün hepsi tek çizimle
class Batch {
  constructor(scene, geo, n, m = mat) { this.m = new T.InstancedMesh(geo, m, n); this.m.frustumCulled = false; this.m.castShadow = true; this.m.receiveShadow = true; this.n = 0; this.max = n; scene.add(this.m); }
  begin() { this.n = 0; }
  put(x, y, z, ry = 0, s = 1, rx = 0, rz = 0) { if (this.n >= this.max) return; _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.setScalar(s)); this.m.setMatrixAt(this.n++, _m); }
  end() { this.m.count = this.n; this.m.instanceMatrix.needsUpdate = true; }
}
const ringMat = c => new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { p: { value: 0 }, c: { value: new T.Color(c) }, o: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float p,o;uniform vec3 c;void main(){float r=length(u),w=fwidth(r)*1.5;float a=atan(u.x,u.y)/6.28318;a=a<0.?a+1.:a;float k=smoothstep(.80,.80+w,r)*(1.-smoothstep(.97-w,.97,r));if(a>p)k*=0.;gl_FragColor=vec4(c,k*o);\n#include <colorspace_fragment>\n}' });

export class View {
  constructor(canvas, sim, opts) {
    this.opts = opts; this.R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.R.shadowMap.enabled = true; this.shadowKind = this.pickShadow(); this.R.toneMapping = T.NoToneMapping;
    this.cam = new T.PerspectiveCamera(30, 1, 1, 160); this.zoom = 1; this.dpr = Math.min(2, devicePixelRatio || 1);
    this.focus = new T.Vector3(0, 0, -2.5); this.shake = 0; this.floats = opts.floats; this.t = 0; this.texs = new Map();
    this.reset(sim); this.resize();
  }
  // Bazı iPhone sürücülerinde gölge haritası her yeri gölgede sayıyor ve güneş kayboluyor.
  // Açılışta boş bir zemin çizip ölçeriz; ışık gelmiyorsa sıradaki yönteme geçeriz.
  pickShadow() {
    const R = this.R, ad = { 1: 'yumuşak', 0: 'keskin', 3: 'vsm' }, px = new Uint8Array(4), log = [];
    const olc = (tip, golge) => {
      const S = new T.Scene(), L0 = new T.DirectionalLight('#fff', 2), P = new T.Mesh(new T.PlaneGeometry(8, 8), new T.MeshStandardMaterial({ color: '#fff', roughness: 1 })), B = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial()), cam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 20), rt = new T.WebGLRenderTarget(16, 16);
      L0.position.set(1, 3, 6); L0.castShadow = golge; L0.shadow.mapSize.set(256, 256); L0.shadow.bias = -.0006; L0.shadow.normalBias = .03; P.receiveShadow = true; B.castShadow = true; B.position.set(3.2, 3.2, 1); S.add(L0, L0.target, P, B); cam.position.z = 8;
      if (golge) R.shadowMap.type = tip; R.setRenderTarget(rt); R.clear(); R.render(S, cam); R.readRenderTargetPixels(rt, 8, 8, 1, 1, px); R.setRenderTarget(null); rt.dispose(); P.geometry.dispose(); P.material.dispose(); B.geometry.dispose(); B.material.dispose(); L0.shadow.map?.dispose(); return px[0];
    };
    try { const tam = olc(0, false); for (const tip of [T.PCFShadowMap, T.BasicShadowMap, T.VSMShadowMap]) { const v = olc(tip, true); log.push(ad[tip] + ' ' + v + '/' + tam); if (v > tam * .8) { R.shadowMap.type = tip; this.shadowOk = true; this.shadowLog = log.join(', '); return tip; } } } catch (e) { log.push(String(e)); }
    this.shadowOk = false; this.shadowLog = log.join(', '); R.shadowMap.type = T.PCFShadowMap; return -1;
  }
  reset(sim) {
    this.floats.clear?.();
    this.sim = sim; if (this.scene) this.scene.traverse(o => { if (o.geometry && !o.geometry.keep) o.geometry.dispose?.(); if (o.isInstancedMesh) o.dispose(); if (o.material?.map) { o.material.map.dispose(); o.material.dispose(); } });
    const S = this.scene = new T.Scene(); this.texs.clear();
    if (!this.env) { const pm = new T.PMREMGenerator(this.R); this.env = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); } S.environment = this.env; S.environmentIntensity = .24;
    this.world = buildWorld(S, sim.branch, this.opts.name()); const th = this.world.th;
    S.add(new T.HemisphereLight(...th.hemi)); const sun = this.sun = new T.DirectionalLight(...th.sun); sun.castShadow = this.shadowOk; sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.near = 1; sc.far = 60; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 3; S.add(sun, sun.target);
    this.B = {}; for (const k of ['et', 'durum', 'patates', 'ayran', 'cash', 'cop']) this.B[k] = new Batch(S, M.itemGeo[k](), k === 'cash' ? 160 : 90);
    this.dust = new Batch(S, new T.IcosahedronGeometry(1, 0), 220, new T.MeshBasicMaterial()); this.dust.m.castShadow = false; this.dust.m.setColorAt(0, _c.set('#fff'));
    this.steam = new Batch(S, new T.SphereGeometry(1, 8, 6), 70, new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .2, depthWrite: false })); this.steam.m.castShadow = this.steam.m.receiveShadow = false;
    this.parts = []; this.puffs = []; this.fly = []; this.pend = {}; this.chars = new Map(); this.eq = {}; this.grow = [];
    // dükkân parçaları
    const add = (id, o, x, z, ry = 0) => { o.g.position.set(x, 0, z); o.g.rotation.y = ry; S.add(o.g); this.eq[id] = o; return o; };
    add('spit0', M.spit(), L.spits[0].x, L.spits[0].z); add('wrap0', M.wrapBench(), L.wraps[0].x, L.wraps[0].z); add('counter', M.counter(), 0, -1.25);
    this.lot = gardenLot(th); S.add(this.lot); this.own = new Set(); this.addE = add;
    this.moped = M.moped(); this.moped.visible = false; S.add(this.moped);
    this.me = this.makeMe(); S.add(this.me); this.me.position.set(sim.player.x, 0, sim.player.z);
    // etkileşim alanları
    this.zones = {}; const Z = (id, at, label, ic, r = 1.56) => { const t = canvasTex(256, 256, g => { g.fillStyle = 'rgba(255,255,255,.62)'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.strokeStyle = th.wall; g.lineWidth = 9; g.setLineDash([26, 17]); g.beginPath(); g.arc(128, 128, 117, 0, 7); g.stroke(); icon(g, ic, 128, 98, 96); g.fillStyle = C.navy; g.font = `800 35px ${FONT}`; g.textAlign = 'center'; g.fillText(label, 128, 194); }); const m = new T.Mesh(new T.PlaneGeometry(r, r), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .8 })); m.rotation.x = -Math.PI / 2; m.position.set(at[0], .022, at[1]); m.renderOrder = 1; const ring = new T.Mesh(new T.PlaneGeometry(r * 1.2, r * 1.2), ringMat(C.orange)); ring.rotation.x = -Math.PI / 2; ring.position.set(at[0], .03, at[1]); ring.renderOrder = 2; S.add(m, ring); this.zones[id] = { m, ring, k: 0 }; };
    Z('spit0', L.spits[0].zone, 'KES', 'et'); Z('spit1', L.spits[1].zone, 'KES', 'et'); Z('wrap0', L.wraps[0].zone, 'SAR', 'durum'); Z('wrap1', L.wraps[1].zone, 'SAR', 'durum'); Z('fryer', L.fryer.zone, 'AL', 'patates'); Z('fridge', L.fridge.zone, 'AL', 'ayran'); Z('kasa', L.kasa.zone, 'BIRAK', 'durum'); Z('paket', L.paket.zone, 'PAKET', 'durum'); Z('cash', L.cash.zone, 'TOPLA', 'cash', 1.3);
    // satın alma alanları
    this.pads = new Map();
    // ok
    this.arrow = this.sprite(.95); this.arrow.material.map = canvasTex(128, 128, g => { g.lineJoin = 'round'; g.beginPath(); g.moveTo(44, 16); g.lineTo(84, 16); g.lineTo(84, 58); g.lineTo(110, 58); g.lineTo(64, 112); g.lineTo(18, 58); g.lineTo(44, 58); g.closePath(); g.lineWidth = 22; g.strokeStyle = '#fff'; g.stroke(); g.lineWidth = 8; g.strokeStyle = g.fillStyle = C.orange; g.stroke(); g.fill(); });
    const pg = new T.Mesh(new T.PlaneGeometry(.5, .8), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(64, 96, g => { g.strokeStyle = C.orange; g.lineWidth = 15; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(12, 62); g.lineTo(32, 36); g.lineTo(52, 62); g.stroke(); }) })); this.guide = Array.from({ length: 4 }, () => { const m = pg.clone(); m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 2; S.add(m); return m; });
    this.bub = Array.from({ length: 5 }, () => this.sprite(1.0)); this.emo = [];
    this.ask = [0, 1].map(() => { const m = this.sprite(.8); m.material.map = canvasTex(128, 144, g => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(8, 6, 112, 108, 36); g.fill(); g.beginPath(); g.moveTo(48, 110); g.lineTo(80, 110); g.lineTo(64, 136); g.fill(); icon(g, 'et', 64, 62, 86); }); return m; });
    this.syncOwn(true); this.R.compile(S, this.cam);
  }
  makeMe() { const [k, l] = this.opts.outfit(); return M.makeChar('usta-' + k, { ...M.USTA, ...l }); }
  dress() { const o = this.me; this.scene.remove(o); this.me = this.makeMe(); this.me.position.copy(o.position); this.me.rotation.copy(o.rotation); this.scene.add(this.me); }
  sprite(s) { const m = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false })); m.scale.setScalar(s); m.renderOrder = 10; m.visible = false; m.center.set(.5, 0); this.scene.add(m); return m; }
  resize() {
    const w = innerWidth, h = innerHeight; this.R.setPixelRatio(this.dpr); this.R.setSize(w, h, false); this.cam.aspect = w / h; this.w = w; this.h = h;
    const a = w / h; this.base = a < .8 ? 30 : a < 1.2 ? 24 : 21.5; if (a > 1.6 && h < 500) this.base = 18.5; this.cam.updateProjectionMatrix();
  }
  quality(q) { // 0 düşük 1 orta 2 yüksek
    this.dpr = Math.min([1, 1.5, 2][q], devicePixelRatio || 1); const s = [1024, 1536, 2048][q]; if (this.sun.shadow.mapSize.x !== s) { this.sun.shadow.mapSize.set(s, s); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; } this.resize();
  }
  syncOwn(first) {
    const s = this.sim; for (const id of s.own) {
      if (this.own.has(id)) continue; this.own.add(id); let o = null; const T1 = i => this.addE('t' + i, M.table(i > 3), ...L.tables[i]);
      const m = /^t(\d)$/.exec(id); if (m) o = T1(+m[1]);
      if (id === 'garden') { this.lot.visible = false; const d = { g: gardenDeck(this.world.th) }; this.scene.add(d.g); this.eq.garden = d; this.pop(d.g, first, .6); this.pop(T1(4).g, first, .8); this.pop(T1(5).g, first, 1); }
      if (id === 'fryer') o = this.addE(id, M.fryer(), L.fryer.x, L.fryer.z); if (id === 'fridge') o = this.addE(id, M.fridge(), L.fridge.x, L.fridge.z);
      if (id === 'spit1') o = this.addE(id, M.spit(), L.spits[1].x, L.spits[1].z); if (id === 'wrap1') o = this.addE(id, M.wrapBench(), L.wraps[1].x, L.wraps[1].z); if (id === 'paket') o = this.addE(id, M.paketWin(), -5.35, .1);
      if (o) this.pop(o.g, first, .55);
    }
  }
  pop(g, first, d) { if (first) return; g.scale.setScalar(.001); this.grow.push({ g, t: 0, d }); }

  // --- olaylar
  at(ref) {
    const s = this.sim; if (ref === 'p') return this.hand(this.me, 0); if (typeof ref === 'number') { const c = this.chars.get(ref); return c ? this.hand(c, 0) : [0, 1, 0]; }
    if (ref[0] === 'c') { const c = this.chars.get(+ref.slice(1)); return c ? this.hand(c, 0) : [0, 1, 0]; }
    const i = +ref.slice(-1); if (ref.startsWith('spit')) return [L.spits[i].x + .56, 1.05, L.spits[i].z]; if (ref.startsWith('wrap')) return [L.wraps[i].x + .7, 1.05, L.wraps[i].z + .2];
    return { fryer: [-4.8, 1, -2.15], fridge: [4.45, 1, -1.68], kasa: [-1.2, 1.1, -1.25], paket: [-5.35, 1.05, .1], cash: [L.cash.zone[0], .3, L.cash.zone[1]] }[ref] || [0, 1, 0];
  }
  hand(c, n) { const a = c.rotation.y; return [c.position.x + Math.sin(a) * .37, .56 + n * .12, c.position.z + Math.cos(a) * .37]; }
  move(e) { const a = this.at(e.from), k = e.to; this.pend[k + e.type] = (this.pend[k + e.type] || 0) + 1; this.fly.push({ type: e.type, a, to: e.to, t: 0, d: .24, k: k + e.type, spin: Math.random() * 2 - 1 }); }
  burst(x, y, z, n, cols, o = {}) { for (let i = 0; i < n && this.parts.length < 210; i++) { const a = Math.random() * 6.28, v = (o.v || 2) * (.5 + Math.random() * .7); this.parts.push({ x, y, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: (o.up || 3) * (.5 + Math.random() * .7), s: (o.s || .05) * (.6 + Math.random() * .8), l: o.l || .7, t: 0, g: o.g ?? 9, c: cols[(Math.random() * cols.length) | 0] }); } }
  puff(x, y, z, s = .12, vy = .5) { if (this.puffs.length < 68) this.puffs.push({ x: x + (Math.random() - .5) * .2, y, z: z + (Math.random() - .5) * .2, s, vy, t: 0, l: 1.1 + Math.random() * .5 }); }
  float(txt, x, y, z, cls = '') { this.floats.add(txt, x, y, z, cls); }
  emoji(type, uid) { const c = this.chars.get(uid); if (!c || this.emo.length > 8) return; const s = this.sprite(.5); s.material.map = this.tex('e' + type, 128, 128, g => icon(g, type, 64, 64, 118)); s.material.needsUpdate = true; this.emo.push({ s, uid, t: 0 }); }
  tex(k, w, h, d) { let t = this.texs.get(k); if (!t) { t = canvasTex(w, h, d); this.texs.set(k, t); if (this.texs.size > 160) { const [ok, ot] = this.texs.entries().next().value; this.texs.delete(ok); ot.dispose(); } } return t; }
  bubble(sp, need, order, x, y, z, k, vip, scale = 1, reg = null) {
    const im = reg && this.opts.sticker(reg), ox = im ? 118 : 0;
    const list = Object.keys(order), key = 'b' + list.map(t => t[0] + need[t]).join('') + (vip ? 'v' : '') + (im ? reg : '') + Math.round(k * 24), w = 60 + list.length * 118 + ox;
    const t = this.tex(key, w, 176, g => {
      g.shadowColor = 'rgba(20,39,90,.28)'; g.shadowBlur = 10; g.shadowOffsetY = 4; g.fillStyle = vip ? '#ffd21f' : '#fff'; g.beginPath(); g.roundRect(12, 10, w - 24, 132, 40); g.fill(); g.beginPath(); g.moveTo(w / 2 - 17, 138); g.lineTo(w / 2 + 17, 138); g.lineTo(w / 2, 164); g.fill(); g.shadowColor = 'transparent';
      if (im) g.drawImage(im, 22, 14, 104, 104);
      list.forEach((q, i) => { const cx = 30 + 59 + ox + i * 118; if (need[q] > 0) { icon(g, q, cx - (need[q] > 1 ? 23 : 0), 66, need[q] > 1 ? 74 : 84); if (need[q] > 1) { g.fillStyle = C.navy; g.font = `900 46px ${FONT}`; g.textAlign = 'center'; g.fillText(need[q], cx + 30, 84); } } else icon(g, 'ok', cx, 68, 76); });
      g.fillStyle = 'rgba(20,39,90,.13)'; g.beginPath(); g.roundRect(38, 119, w - 76, 12, 6); g.fill(); g.fillStyle = k > .5 ? '#35b35f' : k > .25 ? '#ff9a1a' : '#e2412e'; g.beginPath(); g.roundRect(38, 119, Math.max(12, (w - 76) * k), 12, 6); g.fill();
    });
    if (sp.material.map !== t) { sp.material.map = t; sp.material.needsUpdate = true; } sp.visible = true; sp.position.set(x, y, z); const f = .0044 * scale * (this.dist / 22); sp.scale.set(w * f, 176 * f, 1);
  }

  // --- karakter hareketi
  anim(c, sp, dt, carry, act, sit) {
    const u = c.userData, t = this.t; u.ph += dt * (5 + sp * 2.6) * (sp > .3 ? 1 : 0); const w = Math.min(1, sp / 2), sw = Math.sin(u.ph) * .75 * w;
    u.carry += ((carry ? 1 : 0) - u.carry) * Math.min(1, dt * 14); u.sit += ((sit ? 1 : 0) - u.sit) * Math.min(1, dt * 9);
    u.lL.rotation.x = sw * (1 - u.sit) - 1.45 * u.sit; u.lR.rotation.x = -sw * (1 - u.sit) - 1.45 * u.sit; u.lL.position.z = u.lR.position.z = .08 * u.sit;
    const bob = Math.abs(Math.cos(u.ph)) * .055 * w + Math.sin(t * 2.3 + u.ph) * .008 * (1 - w); u.b.position.y = bob; u.b.rotation.x = .07 * w; u.b.rotation.z = Math.sin(u.ph) * .035 * w; u.b.scale.y = 1 + Math.sin(t * 2.3 + u.ph) * .008;
    let l = -sw * .9, r = sw * .9; l += (-1.25 - l) * u.carry; r += (-1.25 - r) * u.carry;
    if (act === 'carve') { r = -1.7 + Math.sin(t * 15) * .55; l = -1.2; } if (act === 'wrap') { r = -1.1 + Math.sin(t * 13) * .3; l = -1.1 - Math.sin(t * 13) * .3; } if (act === 'eat') { r = -1.5 + Math.sin(t * 5 + u.ph) * .5; l = -.9; } if (act === 'clean') { r = -1.2 + Math.sin(t * 16) * .35; }
    u.aL.rotation.x = l; u.aR.rotation.x = r; u.aL.rotation.z = -.16 * (1 - u.carry); u.aR.rotation.z = .16 * (1 - u.carry); c.position.y = .16 * u.sit;
  }
  char(e, look, key) { let c = this.chars.get(e.uid); if (!c) { c = M.makeChar(key, look); c.position.set(e.x, 0, e.z); c.rotation.y = e.a; c.scale.setScalar(.01); c.userData.in = 0; this.scene.add(c); this.chars.set(e.uid, c); } c.userData.seen = this.fr; const u = c.userData; if (u.in < 1) { u.in = Math.min(1, u.in + .06); c.scale.setScalar(back(u.in)); } let px = 0, pz = 0; if (e.st !== 'eat' && !e.role) { const p = this.sim.player, dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz); if (d < .62) { const f = (.62 - d) / (d || 1); px = dx * f || .3; pz = dz * f; } } u.px = (u.px || 0) + (px - (u.px || 0)) * .2; u.pz = (u.pz || 0) + (pz - (u.pz || 0)) * .2;
    c.position.x = e.x + u.px; c.position.z = e.z + u.pz; c.rotation.y = e.a; return c; }
  stack(c, bag, id, sp) {
    const a = c.rotation.y, fx = Math.sin(a), fz = Math.cos(a), u = c.userData; u.lean = (u.lean || 0) + (Math.min(1, sp / 4) - (u.lean || 0)) * .12; let y = .56 + u.b.position.y; const cnt = {}; for (const b of bag) cnt[b] = (cnt[b] || 0) + 1; const hide = {}; for (const k in cnt) hide[k] = this.pend[id + k] || 0;
    const show = []; for (let i = bag.length - 1; i >= 0; i--) { if (hide[bag[i]] > 0) { hide[bag[i]]--; continue; } show.unshift(bag[i]); }
    show.forEach((b, i) => { const off = .38 - u.lean * i * i * .006, w = Math.sin(this.t * 9 + i * .5) * .006 * i * u.lean; this.B[b].put(c.position.x + fx * off + fz * w, y + c.position.y, c.position.z + fz * off - fx * w, a); y += M.ITEM_H[b]; });
  }

  frame(dt) {
    const s = this.sim, S = this.scene; this.t += dt; const t = this.t; this.fr = (this.fr || 0) + 1; const B = this.B; for (const k in B) B[k].begin();
    for (const f of this.world.anim) f(t, dt);
    this.grow = this.grow.filter(g => { g.t += dt / g.d; const k = Math.min(1, g.t); g.g.scale.set(back(k), back(Math.min(1, k * 1.15)), back(k)); return k < 1; });
    // oyuncu
    const p = s.player, me = this.me; const kx = p.x - me.position.x, kz = p.z - me.position.z, jump = Math.hypot(kx, kz) > .4 ? Math.min(1, dt * 14) : 1; me.position.x += kx * jump; me.position.z += kz * jump; me.rotation.y = p.a;
    const face = p.act === 'carve' || p.act === 'wrap'; if (face && p.speed < .4) s.turn(p, Math.PI, dt * 10);
    this.anim(me, p.speed, dt, p.bag.length, p.speed < .6 && (face || p.act === 'clean') ? p.act : '', 0); this.stack(me, p.bag, 'p', p.speed);
    if (p.speed > 2.5 && this.fr % 9 === 0) this.puff(p.x, .06, p.z, .07, .25);
    // çalışanlar
    for (const e of s.staff) { const cw = s.crew[e.id]; if (!cw) continue; const key = e.role + cw.g + cw.l, c = this.char(e, M.staffLook(e.role, cw), key); let act = ''; if (e.role === 'carver' && e.st === 'idle' && s.spits[e.i].working) act = 'carve'; if (e.role === 'wrapper' && e.st === 'idle' && s.wraps[e.i].working) act = 'wrap'; if (e.role === 'komi' && e.busy) act = 'clean'; this.anim(c, e.speed, dt, e.bag.length, act, 0); this.stack(c, e.bag, e.uid, e.speed); }
    // et bekleyen dürümcünün başında et simgesi çıkar
    for (const b of this.ask) b.visible = false; for (const e of s.staff) if (e.role === 'wrapper' && s.crew[e.id]) { const w = s.wraps[e.i]; e.dry = e.st === 'idle' && !w.in && !w.out ? (e.dry || 0) + dt : 0; if (e.dry > 1.5) { const b = this.ask[e.i]; b.visible = true; b.position.set(e.x, 1.6 + Math.sin(t * 4) * .05, e.z); } }
    // müşteriler
    for (const e of s.cust) {
      const look = e.reg ? M.REGLOOK[e.reg] : e.vip ? M.VIP : M.LOOKS[e.look], c = this.char(e, look, e.reg ? 'm' + e.reg : e.vip ? 'vip' : 'c' + e.look), eat = e.st === 'eat', hold = e.hold && !eat && (e.st === 'seat' || e.bagged); this.anim(c, e.speed, dt, hold, eat ? 'eat' : '', eat);
      if (hold) { const h = this.hand(c, 0); B.durum.put(h[0], h[1], h[2], e.a); if (e.order.ayran) B.ayran.put(h[0] + .12, h[1] + .14, h[2], 0, .9); if (e.order.patates) B.patates.put(h[0] - .1, h[1] + .14, h[2], 0, .9); }
      if (eat) { const q = e.seat, dx = q.side * .28, tx = q.x - q.side * .85 + dx; B.durum.put(tx, .71, q.z + .06, q.side > 0 ? 0 : Math.PI); if (e.order.ayran) B.ayran.put(tx, .71, q.z - .24); if (e.order.patates) B.patates.put(tx, .71, q.z + .3); }
    }
    for (const [id, c] of this.chars) if (c.userData.seen !== this.fr && id !== 'rider') { S.remove(c); this.chars.delete(id); }
    for (const tb of s.tables) if (tb.own) for (const q of tb.seats) if (q.dirty) { B.cop.put(tb.x + q.side * .26, .71, tb.z + .04, q.side); if (q.tip) B.cash.put(tb.x + q.side * .3, .71, tb.z + .3, .5, .62); }
    // istasyonlar
    s.spits.forEach((q, i) => {
      const o = this.eq['spit' + i]; if (!o) return; let k = .52 + .48 * q.left / 60; let ks = 1; if (q.swap > 0) { ks = q.swap > .8 ? (q.swap - .8) / .8 : back(1 - q.swap / .8); k = q.swap > .8 ? .52 : 1; } o.cone.scale.set(k * ks, Math.max(.01, ks), k * ks); o.top.scale.setScalar(Math.max(.01, ks)); o.cone.rotation.y += dt * (q.gold > 0 ? 1.6 : .75);
      o.heat.material = q.gold > 0 && Math.sin(t * 12) > 0 ? this.goldMat || (this.goldMat = new T.MeshBasicMaterial({ color: '#ffd21f' })) : M.glow;
      const X = L.spits[i].x + .56, n = q.tray; for (let j = 0; j < n; j++) B.et.put(X + (j % 2 ? .0 : .0), .95 + ((j / 2) | 0) * .1, L.spits[i].z - .12 + (j % 2) * .3);
      if (this.fr % (q.gold > 0 ? 9 : 26) === 0) this.puff(L.spits[i].x - .36, 2.2, L.spits[i].z, .13, .7); if (q.gold > 0 && this.fr % 5 === 0) this.burst(L.spits[i].x - .36, 1.4, L.spits[i].z + .4, 1, ['#ffd21f', '#fff3a8'], { v: 1.1, up: 2, s: .035, g: 2 });
    });
    s.wraps.forEach((w, i) => {
      const o = this.eq['wrap' + i]; if (!o) return; const x = L.wraps[i].x, z = L.wraps[i].z, on = w.in > 0, inN = Math.max(0, w.in - (this.pend['wrap' + i + 'et'] || 0)); o.lav.visible = on; o.roll.visible = on && w.prog > .55; o.lav.scale.set(1, 1, on ? Math.max(.25, 1 - w.prog * 1.05) : 1); const kk = back(Math.min(1, Math.max(0, w.prog - .55) / .3)); o.roll.scale.setScalar(Math.max(.01, kk));
      for (let j = 0; j < inN; j++) B.et.put(x - .72, .91 + ((j / 2) | 0) * .1, z + .02 + (j % 2) * .28); for (let j = 0; j < w.out; j++) B.durum.put(x + .72, .91 + ((j / 3) | 0) * .14, z + .0 + (j % 3) * .19);
    });
    for (let j = 0; j < s.fryer.tray; j++) B.patates.put(-4.98 + (j % 2) * .26, .9 + ((j / 4) | 0) * .2, -2.24 + ((j >> 1) % 2) * .22); if (this.eq.fryer && this.fr % 40 === 0) this.puff(-4.85, 1.1, -3, .1);
    for (let j = 0; j < s.fridge.tray; j++) B.ayran.put(4.33 + (j % 3) * .17, .86 + ((j / 6) | 0) * .2, -1.76 + (((j / 3) | 0) % 2) * .18);
    ['durum', 'patates', 'ayran'].forEach((k, q) => { const n = Math.max(0, s.stock[k] - (this.pend['kasa' + k] || 0)); for (let j = 0; j < n; j++) { const l = (j / 6) | 0, a = j % 6; if (k === 'durum') B.durum.put(-1.9 + (a % 2) * .0, .985 + ((j / 3) | 0) * .13, -1.42 + (j % 3) * .17); else B[k].put((k === 'patates' ? -1.36 : -.72) + (a % 3) * .2, .985 + l * (k === 'patates' ? .2 : .2), -1.38 + ((a / 3) | 0) * .24); } });
    { const n = Math.min(48, Math.ceil(s.cash / (14 * s.mult))), [cx, cz] = L.cash.zone; for (let j = 0; j < n; j++) B.cash.put(cx - .17 + (j % 2) * .34, .03 + ((j / 6) | 0) * .056, cz - .2 + (((j % 6) / 2) | 0) * .2, ((j * 7) % 5 - 2) * .04); }
    // uçan ürünler
    this.fly = this.fly.filter(f => { f.t += dt / f.d; const e = this.at(f.to); const k = Math.min(1, f.t), h = f.to === 'p' || typeof f.to === 'number' ? .35 : 0; B[f.type].put(f.a[0] + (e[0] - f.a[0]) * k, f.a[1] + (e[1] + h - f.a[1]) * k + Math.sin(k * Math.PI) * .6, f.a[2] + (e[2] - f.a[2]) * k, k * 3 * f.spin); if (k >= 1) { if (--this.pend[f.k] > 0); else delete this.pend[f.k]; return false; } return true; });
    // kurye
    const P = s.paket; if (s.has('paket')) { const r = this.chars.get('rider') || (() => { const c = M.makeChar('rider', M.RIDER); S.add(c); this.chars.set('rider', c); return c; })(); const X = P.x; this.moped.visible = r.visible = X > .02; this.moped.position.set(-7.5, 0, 8.6 - 8.1 * X); this.moped.rotation.y = P.on ? Math.PI : 0; const off = P.ready && P.on; r.position.x += ((off ? L.paket.rider[0] : -7.5) - r.position.x) * Math.min(1, dt * 7); r.position.z = off ? r.position.z + (L.paket.rider[1] - r.position.z) * Math.min(1, dt * 7) : this.moped.position.z + (P.on ? .2 : -.2); r.rotation.y = off ? Math.PI / 2 : this.moped.rotation.y; this.anim(r, off ? 0 : 0, dt, 1, '', !off); if (!off) r.position.y = .36; }
    // balonlar
    for (const b of this.bub) b.visible = false; s.queue.slice(0, 3).forEach((c, i) => { if (i && this.sim.step < 5) return; if (c.z < 5.5) this.bubble(this.bub[i], c.need, c.order, c.x, 1.62 + (c.vip ? .15 : 0), c.z, Math.max(0, c.pat / c.max), c.vip, i ? .68 : 1, c.reg); }); if (P.on && P.ready) this.bubble(this.bub[4], P.need, P.order, L.paket.rider[0] + .3, 1.75, L.paket.rider[1], Math.max(0, P.t / P.max), false, 1.05);
    this.emo = this.emo.filter(e => { e.t += dt; const c = this.chars.get(e.uid); if (!c || e.t > 1.3) { S.remove(e.s); e.s.material.dispose(); return false; } e.s.visible = true; e.s.position.set(c.position.x, 1.55 + e.t * .5, c.position.z); e.s.scale.setScalar(.5 * back(Math.min(1, e.t * 5)) * (e.t > 1 ? (1.3 - e.t) / .3 : 1)); return true; });
    // alanlar
    for (const id in this.zones) { const z = this.zones[id], ok = !(id === 'spit1' || id === 'wrap1' || id === 'fryer' || id === 'fridge' || id === 'paket') || s.has(id), on = p.zone === id && !p.pad; z.m.visible = z.ring.visible = ok; if (!ok) continue; z.k += ((on ? 1 : 0) - z.k) * Math.min(1, dt * 12); z.m.material.opacity = .62 + z.k * .38; z.m.scale.setScalar(1 + z.k * .09); let pr = 0; const i = +id.slice(-1); if (id.startsWith('spit')) { const q = s.spits[i]; pr = q.gold > 0 ? q.gold / 8 : q.prog; z.ring.material.uniforms.c.value.set(q.gold > 0 ? C.yellow : C.orange); } if (id.startsWith('wrap')) pr = s.wraps[i].in ? s.wraps[i].prog : 0; if (id === 'fryer') pr = s.fryer.prog; if (id === 'fridge') pr = s.fridge.prog; z.ring.material.uniforms.p.value = pr; z.ring.material.uniforms.o.value = z.k > .05 || s.spits[i]?.gold > 0 && id.startsWith('spit') ? 1 : .0; }
    this.uPads(dt); this.uGuide(dt);
    // parçacıklar
    const D = this.dust; D.begin(); this.parts = this.parts.filter(q => { q.t += dt; if (q.t > q.l) return false; q.vy -= q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .03) { q.y = .03; q.vy *= -.35; q.vx *= .7; q.vz *= .7; } D.m.setColorAt(D.n, _c.set(q.c)); D.put(q.x, q.y, q.z, q.t * 9, q.s * (1 - Math.pow(q.t / q.l, 3)), q.t * 7); return true; }); D.end(); if (D.m.instanceColor) D.m.instanceColor.needsUpdate = true;
    const U = this.steam; U.begin(); this.puffs = this.puffs.filter(q => { q.t += dt; if (q.t > q.l) return false; const k = q.t / q.l; U.put(q.x + Math.sin(q.t * 3 + q.s * 90) * .05, q.y + q.vy * q.t, q.z, 0, q.s * Math.sin(Math.PI * Math.min(1, k * .9 + .1)) * (1 + k)); return true; }); U.end();
    for (const k in B) B[k].end();
    this.uCam(dt); this.R.render(S, this.cam);
  }
  uPads(dt) {
    const s = this.sim, open = s.openPads(), ids = new Set(open.map(p => p.id));
    for (const [id, o] of this.pads) if (!ids.has(id)) { this.scene.remove(o.m); o.m.material.map.dispose(); o.m.material.dispose(); this.pads.delete(id); }
    for (const p of open) {
      let o = this.pads.get(p.id); const cost = s.padCost(p), paid = s.paid[p.id] || 0, left = Math.ceil(cost - paid), can = s.money >= left, key = left + (can ? 'a' : 'b');
      if (!o) { const c = document.createElement('canvas'); c.width = c.height = 256; const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; const m = new T.Mesh(new T.PlaneGeometry(1.5, 1.5), new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(p.at[0], .04, p.at[1]); m.renderOrder = 3; this.scene.add(m); o = { m, c, tx, k: 0, last: 0 }; this.pads.set(p.id, o); }
      o.k = Math.min(1, o.k + dt * 3); const on = s.player.pad?.id === p.id; m1(o.m, back(o.k) * (on ? 1.08 : 1 + (can ? Math.sin(this.t * 4) * .03 : 0)));
      if (o.key !== key && (this.t - o.last > .08 || !o.key)) {
        o.key = key; o.last = this.t; const g = o.c.getContext('2d'); g.clearRect(0, 0, 256, 256); g.save(); g.beginPath(); g.roundRect(10, 10, 236, 236, 46); g.fillStyle = p.staff ? '#fff3c4' : '#fff'; g.fill(); g.clip(); g.fillStyle = '#7fdc8c'; const h = 236 * paid / cost; g.fillRect(10, 246 - h, 236, h); g.restore(); g.lineWidth = 11; g.strokeStyle = can ? '#2fa85a' : p.staff ? C.orange : C.cobalt; g.setLineDash(can ? [] : [30, 16]); g.beginPath(); g.roundRect(13, 13, 230, 230, 44); g.stroke();
        g.fillStyle = C.navy; g.textAlign = 'center'; let f = 40; const W = p.name.split(' '), ln = p.name.length > 9 && W.length > 1 ? [W.slice(0, -1).join(' '), W[W.length - 1]] : [p.name]; do g.font = `800 ${f--}px ${FONT}`; while (ln.some(q => g.measureText(q).width > 204)); ln.forEach((q, i) => g.fillText(q, 128, (ln.length > 1 ? 72 : 96) + i * 42)); icon(g, 'cash', 58, 186, 58); f = 60; const tx = short(left); do g.font = `900 ${f--}px ${FONT}`; while (g.measureText(tx).width > 138); g.fillText(tx, 156, 186 + f * .36); o.tx.needsUpdate = true;
      }
    }
    function m1(m, k) { m.scale.setScalar(k); }
  }
  uGuide() {
    const s = this.sim, a = s.target(), p = s.player; let on = !!a; this.arrow.visible = on; if (on) { this.arrow.position.set(a[0], .55 + Math.sin(this.t * 5) * .16, a[1]); }
    const d = on ? Math.hypot(a[0] - p.x, a[1] - p.z) : 0; if (on && s.step < 6 && d > 1.4) { if (!this.gp || this.fr % 12 === 0) this.gp = [[p.x, p.z], ...s.path(p.x, p.z, a[0], a[1])]; const pts = this.gp; let i = 0; const off = (this.t * 1.6) % .85; for (const g of this.guide) { let need = .75 + off + i * .85, ok = false; for (let k = 0; k < pts.length - 1; k++) { const dx = pts[k + 1][0] - pts[k][0], dz = pts[k + 1][1] - pts[k][1], l = Math.hypot(dx, dz); if (need <= l) { g.position.set(pts[k][0] + dx * need / l, .06, pts[k][1] + dz * need / l); g.rotation.y = Math.atan2(-dx, -dz); ok = true; break; } need -= l; } g.visible = ok; i++; } } else for (const g of this.guide) g.visible = false;
  }
  uCam(dt) {
    const p = this.sim.player, port = this.w / this.h < .8, tx = this.over ? 0 : port ? p.x * .92 : p.x * .75, tz = this.over ? -2 : (port ? p.z * .7 - .2 : p.z * .75 - 1.35), k = 1 - Math.exp(-dt * 4.5); this.focus.x += (tx - this.focus.x) * k; this.focus.z += (tz - this.focus.z) * k;
    const d0 = this.dist = (this.dist || this.base) + (this.base * this.zoom - (this.dist || this.base)) * k, d = d0, a0 = port ? .98 : .9; if (this.intro > 0) this.intro = Math.max(0, this.intro - dt / 3.4); const iz = this.intro > 0 ? 1 - Math.pow(1 - Math.min(1, this.intro * 1.25), 3) : 0, ie = iz * iz * (3 - 2 * iz), a = a0 + (.24 - a0) * ie; this.shake *= Math.exp(-dt * 8); const sh = this.shake * Math.sin(this.t * 60) * .1;
    this.cam.position.set(this.focus.x + sh, Math.sin(a) * d + .5, this.focus.z + Math.cos(a) * d); this.cam.lookAt(this.focus.x + sh, .5 + ie * 3.2, this.focus.z); this.scene.fog.near = d + 14; this.scene.fog.far = d + 52;
    const sx = Math.round(this.focus.x * 2) / 2, sz = Math.round(this.focus.z * 2) / 2, q = this.sun.shadow.camera, half = Math.max(12, d * .58); this.sun.position.set(sx - 9, 19, sz + 9); this.sun.target.position.set(sx, 0, sz); if (Math.abs(q.right - half) > .5) { q.left = q.bottom = -half; q.right = q.top = half; q.updateProjectionMatrix(); }
  }
  // ekran dışındaki hedefin yönü
  edge() { const s = this.sim, a = s.target(); if (!a) return null; const [x, y] = this.project(a[0], .3, a[1]), m = 34; if (x > m && x < this.w - m && y > 90 && y < this.h - m) return null; const cx = this.w / 2, cy = this.h / 2, dx = x - cx, dy = y - cy, k = Math.min((cx - m) / Math.abs(dx || 1), (dy < 0 ? cy - 130 : cy - 110) / Math.abs(dy || 1)); return [cx + dx * k, cy + dy * k, Math.atan2(dy, dx)]; }
  project(x, y, z) { _v.set(x, y, z).project(this.cam); return [(_v.x * .5 + .5) * this.w, (-_v.y * .5 + .5) * this.h, _v.z]; }
}

// İşe alım kartı için karakter portresi
View.prototype.portrait = function (look, key) {
  const n = 220, S = this.ps || (this.ps = (() => { const s = new T.Scene(); s.environment = this.scene.environment; s.environmentIntensity = .3; s.add(new T.HemisphereLight('#fff', '#e8cfa0', 1.7)); const d = new T.DirectionalLight('#fff1d6', 2.1); d.position.set(-2, 3, 4); s.add(d); return s; })());
  const c = M.makeChar(key, look); c.rotation.y = -.25; S.add(c); const cam = new T.PerspectiveCamera(24, 1, .1, 20); cam.position.set(0, 1.12, 2.7); cam.lookAt(0, .93, 0);
  const rt = new T.WebGLRenderTarget(n, n, { samples: 4 }), cc = new T.Color(); this.R.getClearColor(cc); const ca = this.R.getClearAlpha(); this.R.setRenderTarget(rt); this.R.setClearColor(0, 0); this.R.clear(); this.R.render(S, cam); const px = new Uint8Array(n * n * 4); this.R.readRenderTargetPixels(rt, 0, 0, n, n, px); this.R.setRenderTarget(null); this.R.setClearColor(cc, ca); rt.dispose(); S.remove(c);
  const cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d'), im = g.createImageData(n, n); const lut = this.lut || (this.lut = Uint8Array.from({ length: 256 }, (_, i) => { const v = i / 255; return Math.round(255 * (v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055)); }));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = (y * n + x) * 4, b = ((n - 1 - y) * n + x) * 4; for (let k = 0; k < 3; k++) im.data[b + k] = lut[px[a + k]]; im.data[b + 3] = px[a + 3]; } g.putImageData(im, 0, 0); return cv.toDataURL();
};
