// Dönerci Telaşı — modeller. Her şey kodla üretilir; tek malzeme + köşe rengi kullanıldığı için telefonda hafiftir.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const C = { cobalt: '#2742c4', cobaltD: '#1b3296', navy: '#14275a', yellow: '#ffd21f', orange: '#ff6a1a', cream: '#fbf1dd', white: '#ffffff', steel: '#cfd6e0', steelD: '#8f9bb0', wood: '#c98a4b', woodD: '#8e5a2d', green: '#5fb54a', greenD: '#3d8f3e', red: '#e2412e' };
export const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0 });
export const matShiny = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.35 });
export const glow = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });

const _c = new T.Color(), _o = new T.Object3D();
export class Kit {
  constructor() { this.l = []; }
  add(g, col, x = 0, y = 0, z = 0, o = {}) {
    g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    _o.position.set(x, y, z); _o.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'YXZ'); const s = o.s || [1, 1, 1]; _o.scale.set(...s); _o.updateMatrix(); 
    const n = g.attributes.position.count, a = new Float32Array(n * 3);
    if (typeof col === 'function') { const p = g.attributes.position; for (let i = 0; i < n; i++) { _c.set(col(p.getX(i), p.getY(i), p.getZ(i), i)); _c.toArray(a, i * 3); } }
    else { _c.set(col); for (let i = 0; i < n; i++) _c.toArray(a, i * 3); }
    g.setAttribute('color', new T.BufferAttribute(a, 3)); g.applyMatrix4(_o.matrix); this.l.push(g); return this;
  }
  box(w, h, d, c, x, y, z, o = {}) { const r = Math.min(o.r ?? 0.05, w / 2.01, h / 2.01, d / 2.01); return this.add(r > 0 ? new RoundedBoxGeometry(w, h, d, o.q ?? (Math.max(w, h, d) > .9 && r > .05 ? 2 : 1), r) : new T.BoxGeometry(w, h, d), c, x, y + (o.c ? 0 : h / 2), z, o); }
  cyl(a, b, h, c, x, y, z, o = {}) { return this.add(new T.CylinderGeometry(a, b, h, o.n || (Math.max(a, b) > .15 ? 20 : Math.max(a, b) > .06 ? 12 : 8)), c, x, y + (o.c ? 0 : h / 2), z, o); }
  sph(r, c, x, y, z, o = {}) { return this.add(new T.SphereGeometry(r, o.n || (r > .2 ? 18 : r > .07 ? 12 : 8), o.m || (r > .2 ? 12 : r > .07 ? 9 : 6), 0, 6.2832, 0, o.half || Math.PI), c, x, y, z, o); }
  cap(r, l, c, x, y, z, o = {}) { return this.add(new T.CapsuleGeometry(r, l, 4, o.n || (r > .06 ? 12 : 8)), c, x, y, z, o); }
  tor(r, t, c, x, y, z, o = {}) { return this.add(new T.TorusGeometry(r, t, t > .03 ? 7 : 5, o.n || 18, o.arc || 6.2832), c, x, y, z, o); }
  lathe(p, c, x, y, z, o = {}) { return this.add(new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), o.n || 18), c, x, y, z, o); }
  ico(r, c, x, y, z, o = {}) { return this.add(new T.IcosahedronGeometry(r, o.d ?? 1), c, x, y, z, o); }
  geo(ao = 0) {
    const g = mergeGeometries(this.l); this.l = [];
    if (ao) { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const k = 1 - ao * Math.max(0, 1 - Math.max(0, p.getY(i)) / 0.5); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * (k * .98 + .02)); } }
    g.computeBoundingSphere(); return g;
  }
  mesh(o = {}) { const m = new T.Mesh(this.geo(o.ao ?? 0.22), o.mat || mat); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; }
}

// ---------- karakterler
const SK = ['#f6cfae', '#eab88c', '#d99a6c', '#b87548', '#8a5232', '#f9d9bf'];
const HR = ['#2b1d18', '#4a2c1a', '#7a4524', '#c98b3c', '#1c1a22', '#8d8d92', '#a63d1e'];
const geoCache = new Map();
function charGeo(k, s) {
  if (geoCache.has(k)) return geoCache.get(k);
  const skin = s.skin, B = new Kit();
  // gövde
  const w = s.wide || 1;
  B.lathe([[0, 0], [.17 * w, .0], [.215 * w, .06], [.225 * w, .16], [.2 * w, .33], [.15 * w, .44], [.07, .49], [0, .5]], s.top, 0, .3, 0, { s: [1, 1, .84] });
  if (s.stripe) for (const y of [.42, .52, .62]) B.lathe([[.2 * w, 0], [(.232 - (y - .42) * .16) * w, .012], [(.228 - (y - .42) * .17) * w, .045], [.18 * w, .05]], s.stripe, 0, y - .02, 0, { s: [1.012, 1, .86] });
  B.lathe([[0, 0], [.16 * w, -.02], [.217 * w, .05], [.226 * w, .12], [.2, .13]], s.bottom, 0, .27, 0, { s: [1.01, 1, .87] });
  if (s.apron) { B.box(.3 * w, .36, .05, s.apron, 0, .3, .185 * w, { r: .03, rx: -.06 }); B.box(.36 * w, .035, .3, s.apron, 0, .5, .03, { r: .015 }); B.box(.12, .08, .02, s.apron2 || C.yellow, 0, .38, .215 * w, { r: .01, rx: -.06 }); }
  if (s.scarf) { B.tor(.115, .035, s.scarf, 0, .775, .0, { rx: Math.PI / 2 }); B.cap(.026, .05, s.scarf, .02, .72, .165, { rz: .4 }); }
  if (s.vest) { B.box(.1, .34, .05, s.vest, .1, .38, .16, { r: .02 }); B.box(.1, .34, .05, s.vest, -.1, .38, .16, { r: .02 }); }
  if (s.tie) B.box(.055, .22, .03, s.tie, 0, .5, .185, { r: .012, rx: -.12 });
  if (s.pack) { B.box(.3, .34, .16, s.pack, 0, .4, -.24, { r: .06 }); B.box(.2, .12, .06, s.pack, 0, .42, -.33, { r: .03 }); }
  // kafa
  const hy = 1.0;
  B.sph(.262, skin, 0, hy, 0, { s: [1, .98, .95], n: 22, m: 15 });
  for (const q of [-1, 1]) { B.sph(.05, skin, q * .255, hy - .01, 0, { s: [.6, 1, .8] }); B.sph(.034, '#1d1a26', q * .092, hy + .01, .236, { s: [.8, 1.25, .5] }); B.sph(.011, '#fff', q * .092 + .012, hy + .03, .254); B.box(.075, .02, .02, s.hair, q * .094, hy + .078, .236, { r: .009, rz: q * -.1 }); B.sph(.04, '#f08f7c', q * .158, hy - .062, .195, { s: [1, .6, .3], ry: q * .6 }); }
  B.sph(.03, skin, 0, hy - .03, .255);
  if (s.mus) { for (const q of [-1, 1]) { B.cap(.036, .075, s.hair, q * .062, hy - .088, .246, { rz: q * 1.15, ry: q * .22 }); B.sph(.022, s.hair, q * .126, hy - .078, .222); } }
  else B.tor(.045, .0095, '#8c2f2a', 0, hy - .078, .238, { rz: Math.PI, arc: Math.PI, rx: 0 });
  if (s.beard) B.sph(.225, s.hair, 0, hy - .075, .035, { s: [1.02, .82, .98], half: Math.PI }).l.push(...new Kit().sph(.18, skin, 0, hy - .012, .1, { s: [1, .62, .9] }).l);
  if (s.glasses) { for (const q of [-1, 1]) B.tor(.056, .009, '#222', q * .092, hy + .01, .25); B.box(.05, .012, .012, '#222', 0, hy + .012, .262, { r: 0 }); }
  const h = s.hair;
  switch (s.hs) {
    case 'crop': B.sph(.274, h, 0, hy + .0, -.035, { half: 1.75, rx: -.42 }); break;
    case 'short': B.sph(.28, h, 0, hy + .025, -.03, { half: 1.62, rx: -.32 }); B.cap(.05, .16, h, .02, hy + .2, .15, { rz: 1.4 }); break;
    case 'side': B.sph(.282, h, 0, hy + .02, -.035, { half: 1.6, rx: -.36, rz: .1 }); B.sph(.13, h, .08, hy + .2, .12, { s: [1.25, .6, .8] }); break;
    case 'curly': for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 1 - i / 25 * 1.05, q = Math.sqrt(Math.max(0, 1 - y * y)); const z = Math.sin(a) * q; if (z > .45 && y < .55) continue; B.ico(.088, h, Math.cos(a) * q * .25, hy + .05 + y * .225, z * .24 - .02, { d: 1 }); } break;
    case 'long': B.sph(.285, h, 0, hy + .02, -.03, { half: 1.6, rx: -.34 }); B.cap(.2, .2, h, 0, hy - .16, -.12, { s: [1.18, 1, .62] }); for (const q of [-1, 1]) B.cap(.055, .22, h, q * .235, hy - .11, .02); break;
    case 'bun': B.sph(.282, h, 0, hy + .022, -.032, { half: 1.6, rx: -.34 }); B.sph(.115, h, 0, hy + .3, -.1); break;
    case 'pony': B.sph(.282, h, 0, hy + .022, -.032, { half: 1.6, rx: -.34 }); B.tor(.05, .02, s.top, 0, hy + .13, -.27, { rx: .5 }); B.cap(.075, .22, h, 0, hy - .03, -.34, { rx: .25 }); break;
    case 'scarf': B.sph(.295, s.hij, 0, hy + .005, -.045, { s: [1, 1.04, 1], half: 2.6, rx: -.62 }); B.lathe([[.2, 0], [.25, .02], [.2, .15], [.12, .2]], s.hij, 0, hy - .33, -.01, {}); break;
    case 'bald': B.tor(.2, .055, h, 0, hy - .03, -.07, { rx: Math.PI / 2, s: [1.14, 1, 1] }); break;
  }
  if (s.hat === 'chef') { B.cyl(.215, .205, .12, '#fff', 0, hy + .17, -.02, { n: 24 }); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; B.sph(.125, '#fff', Math.cos(a) * .13, hy + .36, Math.sin(a) * .13 - .02); } B.sph(.17, '#fff', 0, hy + .42, -.02); B.cyl(.219, .212, .035, s.band || C.cobalt, 0, hy + .175, -.02, { n: 24 }); }
  if (s.hat === 'cap') { B.sph(.287, s.cap, 0, hy + .05, -.015, { half: 1.42, rx: -.12 }); B.cyl(.17, .19, .028, s.cap, 0, hy + .085, .22, { s: [1, 1, .95], rx: .12 }); B.sph(.028, '#fff', 0, hy + .335, -.04); }
  if (s.hat === 'visor') { B.tor(.262, .036, s.cap, 0, hy + .12, -.01, { rx: Math.PI / 2 + .08 }); B.cyl(.17, .19, .025, s.cap, 0, hy + .1, .22, { rx: .12 }); }
  if (s.hat === 'beanie') { B.sph(.29, s.cap, 0, hy + .05, -.015, { half: 1.45, rx: -.15 }); B.tor(.272, .042, s.cap2 || '#fff', 0, hy + .085, -.01, { rx: Math.PI / 2 - .15 }); B.sph(.07, s.cap2 || '#fff', 0, hy + .36, -.06); }
  if (s.hat === 'kasket') { B.sph(.29, s.cap, 0, hy + .09, -.02, { s: [1.05, .62, 1.05] }); B.cyl(.17, .2, .03, s.cap, 0, hy + .09, .2, { rx: .2 }); }
  if (s.hat === 'helmet') { B.sph(.305, s.cap, 0, hy + .035, -.02, { half: 1.75, rx: -.22 }); B.box(.36, .07, .05, '#2b3350', 0, hy + .06, .245, { r: .025, rx: -.1 }); B.box(.06, .02, .5, '#fff', 0, hy + .315, -.03, { r: .01, rx: .02 }); }
  if (s.hat === 'crown') { B.cyl(.17, .15, .07, C.yellow, 0, hy + .24, 0, { n: 20 }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; B.add(new T.ConeGeometry(.045, .12, 6), C.yellow, Math.cos(a) * .145, hy + .35, Math.sin(a) * .145); } }
  if (s.hp) { B.tor(.285, .02, s.hp, 0, hy + .02, 0, { arc: Math.PI }); for (const q of [-1, 1]) B.cyl(.075, .075, .06, s.hp, q * .285, hy, 0, { c: 1, rz: Math.PI / 2 }); }
  const body = B.geo();
  const arm = new Kit().cap(.062, .15, s.sleeve || s.top, 0, -.1, 0).cap(.054, .06, s.short ? skin : (s.sleeve || s.top), 0, -.19, 0).sph(.068, skin, 0, -.275, 0).geo();
  const leg = new Kit().cap(.082, .13, s.bottom, 0, -.1, 0).box(.145, .095, .24, s.shoe || '#2a2d3d', 0, -.31, .035, { r: .045 }).geo();
  const r = { body, arm, leg }; geoCache.set(k, r); return r;
}
export function makeChar(key, s) {
  if (s.hat && s.hat !== 'chef' && s.hat !== 'crown' && s.hat !== 'visor' && ['short', 'side', 'curly'].includes(s.hs)) s = { ...s, hs: 'crop' };
  const g = charGeo(key, s), root = new T.Group(), b = new T.Group(); root.add(b);
  const M = (geo, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; return m; };
  const w = s.wide || 1;
  const body = M(g.body, 0, 0, 0), aL = M(g.arm, -.225 * w, .7, 0), aR = M(g.arm, .225 * w, .7, 0), lL = M(g.leg, -.1, .34, 0), lR = M(g.leg, .1, .34, 0);
  b.add(body, aL, aR); root.add(lL, lR); root.userData = { b, body, aL, aR, lL, lR, ph: Math.random() * 6, carry: 0, sit: 0 };
  return root;
}
const TOPS = ['#ff7a45', '#3fb6a8', '#f2c230', '#e85a71', '#6a7be8', '#8ccf5a', '#f4f0e6', '#c06ad8', '#2f8fd6', '#f59ab5'];
const BOT = ['#33416e', '#5b6477', '#2a2f45', '#8a6a4a', '#4d7fb8', '#d8cdb5'];
export const LOOKS = Array.from({ length: 24 }, (_, i) => {
  const fem = i % 2, hs = fem ? ['long', 'bun', 'pony', 'scarf', 'curly', 'long'][(i >> 1) % 6] : ['short', 'side', 'curly', 'bald', 'short', 'side'][(i >> 1) % 6];
  const s = { skin: SK[(i * 5 + (i >> 2)) % 6], hair: HR[(i * 3 + 1) % 7], hs, top: TOPS[(i * 7 + 3) % 10], bottom: BOT[(i * 5) % 6], short: i % 3 === 0, hij: ['#7f6bd1', '#e58f7a', '#3f9c93', '#d9b98a'][(i >> 2) % 4] };
  if (hs === 'scarf') s.short = false;
  if (i % 8 === 2) s.stripe = '#fff'; if (i % 5 === 4) s.pack = TOPS[(i + 2) % 10]; if (i % 7 === 3) s.glasses = 1;
  if (!fem && i % 6 === 4) s.beard = 1; if (hs === 'bald') { s.mus = 1; s.hair = '#8d8d92'; s.wide = 1.15; }
  if (i % 12 === 4) { s.hat = 'cap'; s.cap = C.red; s.hs = ''; } if (i % 12 === 10) { s.hat = 'beanie'; s.cap = '#2f8fd6'; s.hs = ''; } if (i === 12) { s.hat = 'kasket'; s.cap = '#6d6250'; s.hs = 'bald'; s.mus = 1; } if (i % 12 === 9) s.hp = '#fff';
  if (i % 9 === 8) s.tie = C.red;
  return s;
});
export const USTA = { skin: '#f2c096', hair: '#2b1d18', hs: 'bald', mus: 1, hat: 'chef', top: '#ffffff', bottom: C.navy, apron: C.cobalt, apron2: C.yellow, scarf: C.orange, wide: 1.12, shoe: '#1d2233' };
export function staffLook(role, c) {
  const fem = c?.g === 'k', l = c?.l ?? 1, b = { skin: SK[l % 6], hair: HR[(l * 2 + 1) % 5], hs: fem ? ['bun', 'pony', 'long', 'scarf', 'pony', 'bun'][l % 6] : ['short', 'side', 'curly', 'short', 'side', 'short'][l % 6], bottom: C.navy, short: 1, hij: '#3f9c93' };
  if (role === 'carver') return { ...b, hs: b.hs === 'scarf' ? 'scarf' : fem ? 'bun' : 'bald', mus: !fem, hat: b.hs === 'scarf' ? '' : 'chef', top: '#fff', apron: C.orange, scarf: C.cobalt, short: 0 };
  if (role === 'wrapper') return { ...b, hat: b.hs === 'scarf' ? '' : 'visor', cap: C.orange, top: '#fff', apron: C.cobalt };
  if (role === 'cashier') return { ...b, hat: b.hs === 'scarf' ? '' : 'visor', cap: C.cobalt, top: C.yellow, apron: C.cobalt };
  if (role === 'runner') return { ...b, hat: b.hs === 'scarf' ? '' : 'cap', cap: C.cobalt, top: C.cobalt, apron: C.yellow, apron2: C.cobalt };
  if (role === 'komi') return { ...b, top: '#3fb6a8', apron: '#fff', apron2: '#3fb6a8' };
  if (role === 'manager') return { ...b, top: C.navy, bottom: C.navy, tie: C.yellow, glasses: 1, short: 0, hs: fem ? 'long' : 'side' };
  return b;
}
export const RIDER = { skin: SK[1], hair: HR[0], hs: '', hat: 'helmet', cap: C.orange, top: C.orange, bottom: '#2a2f45', pack: null };
// müdavimler: rengi, saçı ve aksesuarı kendine özel
export const REGLOOK = {
  klasik: { hair: '#8d8d92', hs: 'bald', mus: 1, hat: 'kasket', cap: '#6d4a30', top: '#F0B56D', vest: '#6d4a30', wide: 1.12 }, minimalist: { hair: '#1c1a22', hs: 'side', top: '#FFF5DF', bottom: '#1c1a22', glasses: 1 }, sossuz: { hair: '#4a2c1a', hs: 'pony', top: '#8AE885', bottom: '#33416e' },
  'aci-sever': { hair: '#a63d1e', hs: 'curly', top: '#e2412e', scarf: '#FF9C9C', bottom: '#2a2f45' }, kitir: { hair: '#c98b3c', hs: 'bun', top: '#F8DE22', bottom: '#5b6477', stripe: '#fff' }, 'sos-canavari': { hair: '#2b1d18', hs: 'curly', top: '#CE72C0', beard: 1, wide: 1.15, bottom: '#33416e' },
  'bol-malzemeli': { hair: '#4a2c1a', hs: 'short', beard: 1, top: '#BBD65D', wide: 1.25, pack: '#7a4524', bottom: '#8a6a4a' }, almanci: { hair: '#8d8d92', hs: 'bald', mus: 1, hat: 'cap', cap: '#e2412e', top: '#F4BD4F', bottom: '#2a2f45', tie: '#1c1a22' }, ates: { hair: '#1c1a22', hs: 'side', top: '#FF7628', bottom: '#23263a', glasses: 1, scarf: '#ffd21f' }, 'yeni-nesil': { hair: '#7d3fd1', hs: 'long', top: '#91DDCF', hp: '#fff', bottom: '#4d7fb8', pack: '#7d3fd1' },
};
let rl = 0; for (const k in REGLOOK) REGLOOK[k] = { skin: SK[(rl++ * 2 + 1) % 6], ...REGLOOK[k] };
export const VIP = { skin: SK[1], hair: HR[1], hs: 'side', hat: 'crown', top: '#7d3fd1', bottom: '#2a2f45', glasses: 1, scarf: C.yellow, wide: 1.05 };

// ---------- ürünler
const meat = (x, y, z, i) => ['#c9782f', '#a8571f', '#dd9a4c', '#8b4419', '#e8b06a'][(Math.abs(Math.sin(x * 91 + y * 37 + z * 53)) * 5) | 0];
export const itemGeo = {
  et() { const k = new Kit().box(.36, .035, .26, C.steel, 0, 0, 0, { r: .016 }); for (let i = 0; i < 15; i++) { const a = i * 2.4, q = Math.sqrt(i / 15) * .12; k.box(.11, .026, .042, meat(i, 1, 2), Math.cos(a) * q * 1.15, .04 + (1 - q / .12) * .06, Math.sin(a) * q * .75, { r: 0, ry: a * 1.7, rz: Math.sin(i) * .5 }); } return k.geo(); },
  durum() {
    const k = new Kit().cyl(.08, .078, .22, '#f3d59b', .1, .085, 0, { c: 1, rz: Math.PI / 2, n: 14 });
    k.cyl(.08, .084, .2, C.cobalt, -.115, .085, 0, { c: 1, rz: -Math.PI / 2, n: 14 }); k.cyl(.087, .087, .045, C.yellow, .005, .085, 0, { c: 1, rz: Math.PI / 2, n: 14 }); for (let i = 0; i < 6; i++) k.sph(.022, '#cf9450', .06 + (i % 3) * .055, .085 + Math.cos(i * 1.3 - .8) * .073, Math.sin(i * 1.3 - .8) * .073, { n: 5, m: 3, s: [1, .5, 1], rx: i * 1.3 - .8 }); k.sph(.03, C.cobalt, -.215, .085, 0, { s: [1, .9, .9] });
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; k.ico(.03, ['#a8571f', '#c9782f', '#79b84a', '#e2412e'][i % 4], .212, .085 + Math.cos(a) * .036, Math.sin(a) * .036, { d: 0 }); } return k.geo();
  },
  patates() { const k = new Kit().add(new T.CylinderGeometry(.115, .085, .15, 4, 1), C.orange, 0, .078, 0, { ry: Math.PI / 4, s: [1.15, 1, .8] }); k.box(.1, .06, .01, C.white, 0, .05, .078, { r: .004, rx: .17 }); for (let i = 0; i < 13; i++) k.box(.026, .13 + (i * 7 % 5) * .016, .026, i % 3 ? '#ffd24a' : '#f3b52e', ((i % 5) - 2) * .036, .1, (((i / 5) | 0) - 1) * .036, { r: 0, rz: ((i % 5) - 2) * -.09, rx: (((i / 5) | 0) - 1) * .1 }); return k.geo(); },
  ayran() { return new Kit().cyl(.078, .06, .19, '#ffffff', 0, 0, 0, { n: 18 }).cyl(.0765, .0675, .085, C.cobalt, 0, .055, 0, { n: 18 }).cyl(.083, .083, .014, C.steel, 0, .19, 0).cyl(.05, .065, .02, '#fff', 0, .2, 0).geo(); },
  cash() { return new Kit().box(.3, .05, .16, '#7fce8f', 0, 0, 0, { r: .012 }).box(.07, .054, .164, '#fff8e0', 0, -.002, 0, { r: .01 }).cyl(.035, .035, .004, '#d9f3dd', .1, .05, 0).cyl(.035, .035, .004, '#d9f3dd', -.1, .05, 0).geo(); },
  cop() { return new Kit().cyl(.16, .13, .02, '#fff', 0, 0, 0, { n: 20 }).ico(.055, '#f4e2bb', .05, .05, .02, { d: 1 }).ico(.045, C.cobalt, -.05, .045, -.02, { d: 0 }).box(.05, .02, .02, '#a8571f', 0, .03, .07, { r: .008 }).cyl(.045, .04, .11, '#fff', -.02, .055, .11, { c: 1, rz: 1.45, ry: .5 }).geo(); },
};
export const ITEM_H = { et: .1, durum: .15, patates: .2, ayran: .215, cash: .056 };

// ---------- ekipman
export function coneGeo() {
  const g = new T.LatheGeometry(Array.from({ length: 27 }, (_, i) => { const y = i / 26, l = (y * 13) % 1; const r = y === 0 || y === 1 ? 0 : .235 + .175 * Math.pow(y, .8) - (y > .9 ? (y - .9) * 1.3 : 0) + (l < .5 ? .018 : -.008); return new T.Vector2(r, y * 1.12); }), 34).toNonIndexed();
  const p = g.attributes.position, n = p.count, a = new Float32Array(n * 3), v = new T.Vector3();
  const N = (x, y, z) => Math.sin(x * 19 + y * 7) * Math.sin(y * 31 + z * 5) * Math.sin(z * 23 - x * 9);
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i); const q = 1 + .07 * N(v.x, v.y, v.z) + .025 * Math.sin(v.x * 50) * Math.sin(v.z * 47); p.setXYZ(i, v.x * q, v.y, v.z * q); const t = N(v.x * 1.7, v.y * 1.3, v.z * 1.7) * .5 + .5; _c.set('#9a4a17').lerp(new T.Color('#e39a45'), Math.min(1, t * 1.25)); if (t > .72) _c.lerp(new T.Color('#f6cf8c'), .5); if (t < .25) _c.lerp(new T.Color('#5e2a0c'), .55); _c.toArray(a, i * 3); }
  g.setAttribute('color', new T.BufferAttribute(a, 3)); g.deleteAttribute('uv'); g.computeVertexNormals(); return g;
}
export function spit() {
  const g = new T.Group(), k = new Kit();
  k.box(1.9, .82, 1.15, C.cobalt, 0, 0, 0, { r: .07 }); k.box(1.98, .08, 1.24, C.steel, 0, .82, 0, { r: .03 }); k.box(1.9, .1, 1.1, C.navy, 0, 0, .03, { r: .03 });
  for (const x of [-.48, .48]) { k.box(.82, .5, .04, '#3452dd', x, .2, .57, { r: .03 }); k.box(.34, .04, .05, C.yellow, x, .58, .6, { r: .018 }); }
  k.box(.98, 1.5, .16, C.steel, -.36, .88, -.42, { r: .04 }); k.box(1.08, .1, .66, C.steel, -.36, 2.34, -.2, { r: .04 }); k.box(1.02, .06, .5, C.yellow, -.36, 2.43, -.22, { r: .025 });
  k.cyl(.36, .4, .07, C.steelD, -.36, .89, .08, { n: 28 }); k.cyl(.018, .018, 1.5, C.steel, -.36, .9, .08);
  k.box(.72, .05, .8, C.steelD, .56, .89, .02, { r: .02 }); k.box(.64, .02, .72, '#eef1f6', .56, .93, .02, { r: .01 });
  g.add(k.mesh({ mat: matShiny }));
  const h = new Kit(); for (let i = 0; i < 4; i++) h.box(.72, .13, .03, i % 2 ? '#ff7b2a' : '#ff5a1a', -.36, 1.08 + i * .29, -.325, { r: .015 }); const heat = h.mesh({ mat: glow, cast: false, ao: 0 }); g.add(heat);
  const cone = new T.Group(); const m = new T.Mesh(coneGeo(), mat); m.castShadow = true; cone.add(m); cone.position.set(-.36, .97, .08); g.add(cone);
  const t = new Kit().sph(.13, C.red, 0, 0, 0, { s: [1, .75, 1] }).cap(.028, .1, C.green, .05, .11, 0, { rz: -.5 }).cap(.028, .1, C.green, -.05, .11, .02, { rz: .5 }).mesh({ ao: 0 }); t.position.set(-.36, 2.13, .08); g.add(t);
  return { g, cone, heat, top: t };
}
export function wrapBench() {
  const g = new T.Group(), k = new Kit();
  k.box(2.3, .82, 1.1, C.cream, 0, 0, 0, { r: .06 }); for (let i = 0; i < 7; i++) k.box(.03, .6, .03, '#e5d5b5', -.96 + i * .32, .14, .55, { r: .01 }); k.box(2.38, .09, 1.2, '#d8a05f', 0, .82, 0, { r: .035 }); k.box(2.3, .1, 1.06, C.navy, 0, 0, .03, { r: .03 });
  k.box(.74, .035, .66, '#f1d9ad', -.0, .91, .14, { r: .015 }); 
  const T3 = [['#e2412e', '#f0644c'], ['#7cc24e', '#a5dd70'], ['#fff3dc', '#e9c9de'], ['#f2c230', '#ffd968']];
  T3.forEach((c, i) => { const x = -.84 + i * .4; k.box(.36, .1, .28, C.steel, x, .91, -.38, { r: .03 }); for (let j = 0; j < 9; j++) k.ico(.055, c[j % 2], x + ((j % 3) - 1) * .09, 1.01 + (j % 2) * .02, -.38 + (((j / 3) | 0) - 1) * .07, { d: 0, ry: j }); });
  k.cyl(.055, .06, .2, C.red, .82, .91, -.36).add(new T.ConeGeometry(.03, .09, 10), '#fff', .82, 1.15, -.36); k.cyl(.055, .06, .2, '#fff', .97, .91, -.3).add(new T.ConeGeometry(.03, .09, 10), C.cobalt, .97, 1.15, -.3);
  g.add(k.mesh());
  const lk = new Kit().cyl(.29, .29, .014, '#f6dfb0', 0, 0, 0, { n: 26 }); for (let i = 0; i < 13; i++) { const a = i * 2.4, r = .25 * Math.sqrt(i / 13); lk.cyl(.022 + (i % 3) * .007, .02, .004, '#d6a05c', Math.cos(a) * r, .013, Math.sin(a) * r, { n: 8 }); } for (let i = 0; i < 9; i++) lk.box(.1, .02, .035, ['#a8571f', '#dd9a4c', '#7cc24e', '#e2412e'][i % 4], -.12 + (i % 5) * .06, .014, ((i / 5) | 0) * .06 - .03, { r: .008, q: 1, ry: i }); const lav = lk.mesh({ ao: 0 }); lav.position.set(0, .95, .15); g.add(lav);
  const roll = new T.Mesh(itemGeo.durum(), mat); roll.position.set(0, .95, .15); roll.castShadow = true; g.add(roll);
  return { g, lav, roll };
}
export function fryer() {
  const g = new T.Group(), k = new Kit(); k.box(1.05, .8, 1.55, C.orange, 0, 0, 0, { r: .06 }); k.box(1.12, .08, 1.62, C.steel, 0, .8, 0, { r: .03 }); k.box(1, .1, 1.5, C.navy, .03, 0, 0, { r: .03 });
  for (const z of [-.42, .1]) { k.box(.74, .02, .42, '#e9a21f', -.08, .885, z, { r: .01 }); k.box(.8, .03, .48, C.steelD, -.08, .875, z, { r: .01 }); k.box(.6, .12, .32, '#59637a', -.08, .87, z, { r: .02 }); k.box(.36, .03, .04, C.navy, .46, .98, z, { r: .015 }); for (let i = 0; i < 12; i++) k.box(.2, .03, .03, i % 2 ? '#ffd24a' : '#f3b52e', -.08 + ((i % 4) - 1.5) * .13, .98, z + (((i / 4) | 0) - 1) * .09, { r: .008, q: 1, ry: i }); }
  k.box(.12, .7, 1.55, C.steel, -.48, .86, 0, { r: .04 }); k.box(.02, .24, .5, '#fff', -.41, 1.18, 0, { r: .01 }); k.box(.6, .02, .4, '#eef1f6', 0, .885, .56, { r: .01 }); g.add(k.mesh()); return { g };
}
export function fridge() {
  const g = new T.Group(), k = new Kit(); k.box(.95, 2.15, 1.35, C.cobalt, .05, 0, 0, { r: .07 }); k.box(.06, 1.55, 1.1, '#dff1fb', -.42, .42, 0, { r: .03 }); k.box(.1, .3, 1.3, '#fff', -.4, 1.88, 0, { r: .04 }); k.box(.05, .5, .05, C.yellow, -.475, .95, .46, { r: .02 });
  for (let r = 0; r < 4; r++) { k.box(.05, .02, 1.02, '#a9c6d8', -.45, .52 + r * .35, 0, { r: .005 }); for (let i = 0; i < 6; i++) k.cyl(.055, .045, .17, i % 2 ? '#fff' : '#eaf0ff', -.45, .54 + r * .35, -.38 + i * .15, { n: 10 }).cyl(.056, .05, .06, C.cobalt, -.45, .58 + r * .35, -.38 + i * .15, { n: 10 }); }
  k.box(.5, .8, .5, '#fff', -.35, 0, 1.02, { r: .05 }); k.box(.56, .06, .56, C.steel, -.35, .8, 1.02, { r: .025 }); g.add(k.mesh()); return { g };
}
export function counter() {
  const g = new T.Group(), k = new Kit(); k.box(4.6, .9, .72, C.cobalt, 0, 0, 0, { r: .07 }); k.box(4.72, .09, .86, '#fff6e2', 0, .88, 0, { r: .04 }); k.box(4.62, .12, .74, C.navy, 0, 0, 0, { r: .03 });
  for (let i = 0; i < 23; i++) k.box(.1, .5, .03, i % 2 ? C.yellow : '#fff', -2.09 + i * .19, .24, .36, { r: .012 }); 
  k.box(.5, .06, .4, C.navy, .75, .97, .0, { r: .02 }); k.box(.46, .3, .05, C.navy, .75, 1.04, .08, { r: .025, rx: .35 }); k.box(.4, .24, .02, '#9fe3ff', .75, 1.075, .035, { r: .01, rx: .35 });
  k.cyl(.09, .1, .02, C.steel, 1.35, .97, .1).sph(.085, C.yellow, 1.35, .99, .1, { half: 1.57 }).sph(.018, C.orange, 1.35, 1.085, .1);
  k.box(1.9, .02, .5, '#efe0be', -1.2, .965, 0, { r: .01 }); g.add(k.mesh()); return { g };
}
export function table(garden) {
  const g = new T.Group(), k = new Kit(), top = garden ? '#fff' : '#ffe9bd', leg = garden ? C.cobalt : C.navy, st = garden ? C.yellow : C.orange;
  k.cyl(.3, .34, .05, leg, 0, 0, 0, { n: 24 }).cyl(.05, .06, .62, leg, 0, .04, 0); k.box(1.0, .07, .82, top, 0, .64, 0, { r: .034 }); k.box(1.03, .035, .85, st, 0, .635, 0, { r: .016 });
  k.box(.1, .1, .07, C.steel, 0, .71, -.26, { r: .02 }).box(.07, .06, .04, '#fff', 0, .8, -.26, { r: .01 }).cyl(.025, .03, .1, C.red, .14, .71, -.27);
  for (const s of [-1, 1]) { const x = s * .86; k.box(.42, .06, .44, st, x, .36, 0, { r: .03 }); k.box(.06, .42, .42, st, x + s * .2, .42, 0, { r: .03, rz: -s * .1 }); for (const a of [-1, 1]) for (const b of [-1, 1]) k.cyl(.022, .018, .37, leg, x + a * .16, 0, b * .16, { n: 8 }); }
  g.add(k.mesh()); return { g };
}
export function paketWin() {
  const g = new T.Group(), k = new Kit(); k.box(.5, .9, 1.7, C.orange, 0, 0, 0, { r: .06 }); k.box(.66, .08, 1.84, '#fff6e2', 0, .88, 0, { r: .035 }); for (const z of [-.86, .86]) k.box(.14, 2.1, .14, C.navy, 0, 0, z, { r: .04 });
  for (let i = 0; i < 6; i++) k.box(.7, .06, .3, i % 2 ? '#fff' : C.orange, -.22, 2.02, -.75 + i * .3, { r: .02, rz: .35 }); g.add(k.mesh()); return { g };
}
export function moped() {
  const k = new Kit(), c = C.orange; for (const z of [-.52, .52]) { k.tor(.2, .07, '#23263a', 0, .24, z, { ry: Math.PI / 2 }); k.cyl(.1, .1, .08, C.steel, 0, .24, z, { c: 1, rz: Math.PI / 2 }); }
  k.box(.3, .08, .56, c, 0, .26, .08, { r: .035 }); k.box(.34, .3, .5, c, 0, .32, -.38, { r: .12 }); k.box(.3, .1, .56, '#23263a', 0, .62, -.34, { r: .05 }); k.box(.34, .52, .1, c, 0, .3, .4, { r: .05, rx: -.2 }); k.cyl(.03, .03, .42, C.steel, 0, .62, .42, { rx: -.2 }); k.cap(.026, .5, '#23263a', 0, 1.02, .34, { rz: Math.PI / 2 }); k.sph(.085, '#fff6c9', 0, .82, .52); k.box(.3, .2, .16, c, 0, .74, .46, { r: .07 });
  k.box(.46, .42, .42, C.cobalt, 0, .74, -.62, { r: .06 }); k.box(.48, .05, .44, C.yellow, 0, 1.1, -.62, { r: .02 }); return k.mesh();
}
export function tree(k, x, z, s = 1, c = ['#6cc24f', '#55ad45', '#86d463']) { k.cyl(.1 * s, .15 * s, 1.1 * s, C.woodD, x, 0, z, { n: 10 }); [[0, 1.6, 0, .72], [.42, 1.35, .15, .5], [-.42, 1.42, -.1, .52], [.05, 2.1, -.05, .5], [.0, 1.35, .45, .42]].forEach((b, i) => k.ico(b[3] * s, c[i % c.length], x + b[0] * s, b[1] * s, z + b[2] * s, { d: s > .9 ? 1 : 2 })); }
export function pot(k, x, z, c = C.orange, s = 1) { k.cyl(.24 * s, .17 * s, .34 * s, c, x, 0, z).cyl(.26 * s, .26 * s, .06 * s, c, x, .3 * s, z); for (let i = 0; i < 7; i++) { const a = i * .9; k.sph(.15 * s, i % 2 ? '#55ad45' : '#7acb58', x + Math.cos(a) * .12 * s, (.48 + (i % 3) * .1) * s, z + Math.sin(a) * .12 * s, { n: 8, m: 6 }); } k.sph(.05 * s, '#fff', x + .1, .7 * s, z + .1, { n: 8, m: 6 }); }
export function cat() {
  const g = new T.Group(), k = new Kit(), o = '#f0913c'; k.sph(.15, o, 0, .16, -.02, { s: [.85, 1.05, 1.15] }).sph(.12, o, 0, .36, .1).sph(.07, '#fff', 0, .16, .11, { s: [.9, 1.3, .7] }); for (const q of [-1, 1]) { k.add(new T.ConeGeometry(.045, .08, 6), o, q * .065, .475, .09).sph(.016, '#1d1a26', q * .045, .375, .208).cap(.03, .08, '#fff', q * .055, .06, .12); } k.sph(.012, '#e88', 0, .345, .222); g.add(k.mesh({ ao: 0 }));
  const t = new Kit().cap(.026, .26, o, 0, .13, 0).mesh({ ao: 0 }); t.position.set(0, .08, -.17); g.add(t); g.userData.tail = t; return g;
}
export function car(c) { const k = new Kit(); k.box(2.3, .5, 1.1, c, 0, .22, 0, { r: .16 }); k.box(1.3, .46, .96, '#bfe6f7', -.1, .62, 0, { r: .16 }); k.box(1.2, .08, .98, c, -.1, 1.02, 0, { r: .04 }); for (const x of [-.7, .7]) for (const z of [-.5, .5]) k.cyl(.23, .23, .16, '#23263a', x, .23, z, { c: 1, rx: Math.PI / 2 }).cyl(.11, .11, .18, C.steel, x, .23, z, { c: 1, rx: Math.PI / 2 }); for (const z of [-.35, .35]) k.sph(.09, '#fff6c9', 1.13, .5, z).sph(.07, C.red, -1.13, .5, z); return k.mesh(); }
