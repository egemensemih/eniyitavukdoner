// Dönerci Telaşı — mahalle, dükkân kabuğu, zemin ve dokular
import * as T from 'three';
import { L } from './sim.js';
import { Kit, C, mat, glow, tree, pot, car, cat } from './models.js';

export const THEMES = [
  { sky: '#bfe6fb', ground: '#f0dcb4', walk: '#f8ebcd', walk2: '#eed9b0', road: '#59617c', hemi: ['#f3f7ff', '#f0c88e', 1.0], sun: ['#fff0d2', 2.1], wall: '#3a57dd', wall2: '#ffffff', floor: ['#fff3dc', '#b9c8f7'], blds: ['#ffb38a', '#ffd98a', '#a7d9c9', '#f7a8a0', '#bcd0ff', '#fff0cf'], roof: '#d9693f', leaf: ['#6cc24f', '#55ad45', '#86d463'], grass: '#9bd668' },
  { sky: '#a9e4f7', ground: '#f8e6bd', walk: '#fff4da', walk2: '#f6dfb2', road: '#6a7391', hemi: ['#f4fbff', '#ffd49a', 1.0], sun: ['#ffe3b4', 2.2], wall: '#ff7a3d', wall2: '#fff8e8', floor: ['#fff6e4', '#ffc79b'], blds: ['#ffffff', '#eaf6ff', '#ffffff', '#dff1ff', '#fff6e6', '#ffffff'], roof: '#3f7fe0', leaf: ['#4fbf7a', '#3aa868', '#7ad694'], grass: '#b5e08a', sea: 1 },
  { sky: '#6f78c9', ground: '#a9a5cf', walk: '#c4bfe3', walk2: '#aca7d2', road: '#3a3f63', hemi: ['#cfd4ff', '#8b7fc0', 1.15], sun: ['#ffd2b0', 1.75], wall: '#e23f5b', wall2: '#fff3ea', floor: ['#f6ecff', '#c0b4ec'], blds: ['#8a5a6e', '#6f6aa8', '#a3706a', '#5f6fae', '#9a6a92', '#75608f'], roof: '#4a4676', leaf: ['#5a9c78', '#488a6a', '#6fb08c'], grass: '#7fa89a', night: 1 },
  { sky: '#ffd3b8', ground: '#e9c08f', walk: '#f9e2bf', walk2: '#ecca9c', road: '#8a7468', hemi: ['#fff1e6', '#eebc8a', 1.0], sun: ['#ffdcb0', 2.15], wall: '#c2553a', wall2: '#fff4e0', floor: ['#fff3dc', '#efc9a0'], blds: ['#e8c394', '#f0d3a8', '#dcb283', '#eccb9d', '#e3bb8b', '#f3dab4'], roof: '#c98a5a', leaf: ['#a9b35a', '#8f9c48', '#c2c878'], grass: '#cfc27a', kind: 'kapadokya' },
  { sky: '#c9ecf7', ground: '#8ccb62', walk: '#e6e3d2', walk2: '#cfcab4', road: '#6e7568', hemi: ['#f2fbff', '#b9d68c', 1.05], sun: ['#fff3d8', 2.05], wall: '#2f9c6a', wall2: '#fff8ea', floor: ['#fff8e6', '#c4e8cf'], blds: ['#a8683c', '#b97a48', '#96592f', '#c08850', '#a8683c', '#b3713f'], roof: '#5a3a28', leaf: ['#3f9a55', '#2f8548', '#57b069'], grass: '#7cc455', kind: 'yayla' },
  { sky: '#5d86e8', ground: '#c9c4bd', walk: '#e4e2ea', walk2: '#cbc8d6', road: '#454c6b', hemi: ['#e6edff', '#a9a4d0', 1.1], sun: ['#fff0dc', 1.95], wall: '#14275a', wall2: '#ffd21f', floor: ['#fffbe8', '#ffe48a'], blds: ['#e2412e', '#2742c4', '#f2c230', '#2f9c86', '#e2412e', '#2742c4'], roof: '#14275a', leaf: ['#55ad45', '#3d8f3e', '#74c25c'], grass: '#7cc455', kind: 'stadyum' },
];
export function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (o.rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...o.rep); } return t;
}
const plane = (w, h, m, x, y, z, rx = -Math.PI / 2) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.x = rx; p.receiveShadow = true; return p; };
const shade = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString();
export const FONT = 'Poppins, system-ui, sans-serif';

export function signTex(name, th) {
  return canvasTex(1536, 256, (g, w, h) => {
    g.fillStyle = C.navy; g.fillRect(0, 0, w, h); g.strokeStyle = C.yellow; g.lineWidth = 9; g.beginPath(); g.roundRect(20, 20, w - 40, h - 40, 50); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; const s = (name || 'Dönerci Telaşı').toLocaleUpperCase('tr'); let f = 158; do { g.font = `900 ${f}px ${FONT}`; f -= 4; } while (g.measureText(s).width > w - 170 && f > 40);
    g.fillStyle = C.orange; g.fillText(s, w / 2 + 6, h / 2 + 18); g.fillStyle = C.yellow; g.fillText(s, w / 2, h / 2 + 10);
  });
}

function building(k, x, z, w, h, d, col, th, seed, face = 1) {
  const r = i => { const q = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; return q - Math.floor(q); };
  k.box(w, h, d, col, x, 0, z, { r: .05, q: 1 }); k.box(w + .16, .2, d + .16, shade(col, .84), x, h - .05, z, { r: .05, q: 1 });
  if (!th.sea && !th.night) k.add(new T.CylinderGeometry(.01, w * .74, 1.1, 4, 1), th.roof, x, h + .68, z, { ry: Math.PI / 4, s: [1, 1, d / w] }); else k.box(w * .5, .5, d * .4, shade(col, .9), x - w * .1, h, z, { r: .04, q: 1 });
  const fz = z + d / 2, nx = Math.max(2, Math.round(w / 1.25)), ny = Math.floor((h - 2.3) / 1.45);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const wx = x + (i - (nx - 1) / 2) * (w / nx), wy = 2.45 + j * 1.45, lit = th.night && r(i * 7 + j) > .4;
    k.box(.7, .95, .08, '#fff', wx, wy, fz + .01, { r: 0 }); k.box(.56, .81, .08, lit ? '#ffe08a' : th.night ? '#39406e' : '#8fc9ea', wx, wy + .07, fz + .035, { r: 0 }); k.box(.035, .81, .1, '#fff', wx, wy + .07, fz + .04, { r: 0 });
    if (r(i + j * 3) > .55) { k.box(.8, .16, .24, [C.orange, C.yellow, C.cobalt][(i + j) % 3], wx, wy - .1, fz + .12, { r: .03, q: 1 }); for (let q = 0; q < 4; q++) k.ico(.1, q % 2 ? '#5fb54a' : '#ff8aa0', wx - .27 + q * .18, wy + .1, fz + .13, { d: 0 }); } else if (r(i * 2 + j) > .6) k.box(.09, .95, .06, shade(col, .7), wx - .42, wy, fz + .03, { r: 0 }).box(.09, .95, .06, shade(col, .7), wx + .42, wy, fz + .03, { r: 0 });
  }
  // zemin kat dükkânı
  k.box(w * .86, 1.35, .1, th.night ? '#ffd98a' : '#bfe6f7', x, .22, fz, { r: .03, q: 1 }); const aw = [C.red, C.cobalt, '#2f9c86', C.orange, '#9a5bd0'][seed % 5], n = Math.round(w / .42);
  for (let i = 0; i < n; i++) k.box(w * .92 / n + .005, .07, .85, i % 2 ? '#fff' : aw, x + (i - (n - 1) / 2) * w * .92 / n, 1.7, fz + .38, { r: 0, rx: .34 });
}

export function buildWorld(scene, branch, name) {
  const th = THEMES[branch % THEMES.length], W = new T.Group(); scene.add(W); const anim = [];
  scene.background = new T.Color(th.sky); scene.fog = new T.Fog(th.sky, 40, 80);
  const flat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .85, ...o });
  // zemin
  const pave = canvasTex(512, 512, (g) => { g.fillStyle = th.walk2; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = (Math.sin(i * 51 + j * 17) * .5 + .5) * .05 + .97; g.fillStyle = shade(th.walk, v > 1 ? 1 : v); g.beginPath(); g.roundRect(i * 128 + (j % 2) * 64 + 3, j * 64 + 3, 122, 58, 9); g.fill(); } }, { rep: [22, 14] });
  W.add(plane(66, 42, new T.MeshStandardMaterial({ map: pave, roughness: .9 }), 3, -.03, -10.5));
  W.add(plane(66, 4.6, flat(th.road), 3, -.12, 12.9)); W.add(plane(66, 30, flat(th.ground), 3, -.13, 29.5));
  const k = new Kit(), far = new Kit(); 
  far.box(66, .14, .34, '#fffdf6', 3, -.13, 10.5, { r: .03, q: 1 }); far.box(66, .14, .34, '#fffdf6', 3, -.13, 15.3, { r: .03, q: 1 });
  for (let i = -14; i < 16; i++) far.box(1.1, .01, .12, '#fff', i * 2.4, -.115, 12.9, { r: 0 });
  for (let i = 0; i < 6; i++) far.box(.42, .01, 3.9, '#fff', -9.5 + i * .8, -.112, 12.9, { r: 0 });
  for (let i = -6; i < 10; i++) tree(far, i * 4.1 + 1, 17.6 + (i % 2), 1.05, th.leaf);
  for (const x of [-14, 16.5]) { k.box(4.4, .1, 3.4, th.grass, x, -.05, 7.0 - 1.6, { r: .05 }); }
  tree(k, -14.6, 5, 1.1, th.leaf); tree(k, 17, 5.2, 1.15, th.leaf); tree(k, -7.3, -3.6, .8, th.leaf); 
  for (const x of [-10.8, 6.6, 14.6]) { k.cyl(.05, .07, 3.1, C.navy, x, 0, 9.7, { n: 10 }).sph(.2, th.night ? '#ffe9a8' : '#fffbe8', x, 3.2, 9.7).cyl(.14, .14, .07, C.navy, x, 2.98, 9.7).cyl(.12, .16, .16, C.navy, x, 0, 9.7); }
  for (const x of [-12.2, 9.8]) { k.box(1.6, .08, .5, C.wood, x, .42, 9.2, { r: .03 }).box(1.6, .42, .07, C.wood, x, .58, 9.45, { r: .03, rx: .15 }); for (const q of [-.6, .6]) k.box(.08, .44, .44, C.navy, x + q, 0, 9.22, { r: .02 }); }
  // yan ve arka binalar
  const B = th.blds; if (!th.sea && !th.kind) { let x = -24; for (let i = 0; i < 9; i++) { const w = 4.6 + (i * 37 % 5) * .45; building(far, x + w / 2, -12.6, w, 5.6 + (i * 53 % 4) * 1.1, 4, B[i % 6], th, i + 1); x += w + .12; } }
  building(k, -13, -2.6, 5.6, 4.9, 7.6, B[1], th, 11); building(far, -19.4, -2.2, 6, 5.8, 7.4, B[3], th, 12); building(k, 17.6, -2.4, 5.8, 5, 7.6, B[2], th, 13); building(far, 24, -2.2, 6, 5.6, 7.4, B[0], th, 14);
  if (th.sea) {
    W.add(plane(90, 40, flat('#3fb4dd', { roughness: .35 }), 3, -.02, -31.5)); k.box(66, .7, .4, '#fff', 3, 0, -11.4, { r: .08 }); for (let i = -9; i < 15; i++) k.box(.14, .5, .14, th.roof, i * 2.4, .68, -11.4, { r: .04 }); k.box(66, .1, .16, th.roof, 3, 1.15, -11.4, { r: .04 });
    for (const [x, z, c] of [[-9, -17, C.red], [5, -21, C.yellow], [15, -16.5, C.cobalt]]) { const b = new Kit().box(2.6, .55, 1.05, '#fff', 0, 0, 0, { r: .25 }).box(2.5, .16, 1.0, c, 0, .32, 0, { r: .07 }).box(.9, .6, .7, '#fff', -.4, .5, 0, { r: .1 }).box(.92, .2, .72, '#8fc9ea', -.4, .74, 0, { r: .05 }).cyl(.03, .03, 1.7, C.wood, .5, .5, 0).mesh(); b.position.set(x, 0, z); W.add(b); anim.push(t => { b.position.y = Math.sin(t * 1.1 + x) * .07; b.rotation.z = Math.sin(t * .9 + x) * .035; b.position.x = x + Math.sin(t * .05 + z) * 3; }); }
  }
  if (th.kind === 'kapadokya') {
    for (let i = 0; i < 19; i++) { const x = -25 + i * 3 + Math.sin(i * 5) * .8, z = -13 - (i * 37 % 5) * 1.3, h = 3.4 + (i * 53 % 7) * .75, r = .95 + (i * 29 % 5) * .16; far.lathe([[0, 0], [r * 1.25, 0], [r, h * .3], [r * .72, h * .62], [r * .42, h * .86], [0, h]], (a, y) => y > h * .55 ? '#f3dcb8' : y > h * .28 ? '#e8bd90' : '#dba878', x, 0, z, { n: 12 }).lathe([[0, 0], [r * .74, .05], [r * .6, .42], [0, .85]], '#8f6a4f', x, h * .8, z, { n: 10 }); if (i % 2) for (const [q, y] of [[-.25, .24], [.28, .42]]) far.box(.3, .46, .1, '#6b4a38', x + q, h * y, z + r * (.98 - y * .6), { r: .05 }); }
    [['#e2412e', '#ffd21f'], ['#2742c4', '#fff'], ['#ff6a1a', '#fff3c4'], ['#2f9c86', '#ffd21f'], ['#9a5bd0', '#ffd9e1']].forEach((c, i) => { const b = new Kit(), N = 12; b.lathe([[.14, 0], [.5, .35], [.98, 1.0], [1.1, 1.55], [.92, 2.15], [.5, 2.52], [0, 2.62]], (x, y, z) => c[Math.floor((Math.atan2(z, x) / 6.2832 + 1) * N + .001) % 2], 0, .75, 0, { n: 24 }).box(.36, .3, .36, C.woodD, 0, 0, 0, { r: .05 }); for (const [p, q] of [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]]) b.cyl(.012, .012, .55, C.navy, p, .28, q, { n: 5 }); const m = b.mesh({ ao: 0, cast: false }), x = [-17, -7.5, 2.5, 11, 20][i], y = [5.2, 3.6, 6, 4.2, 5.8][i]; W.add(m); anim.push(t => m.position.set(x + Math.sin(t * .07 + i) * 2.2, y + Math.sin(t * .35 + i * 2) * .5, -11.5 - (i % 2) * 2.5)); });
  }
  if (th.kind === 'yayla') {
    for (let i = 0; i < 8; i++) { const x = -26 + i * 8, h = 9 + (i * 53 % 5) * 1.6; far.lathe([[0, 0], [7, 0], [3.6, h * .5], [1.5, h * .8], [0, h]], (a, y) => y > h * .74 ? '#ffffff' : y > h * .42 ? '#6d9c79' : '#5aa85a', x, -.2, -24 - (i % 2) * 4, { n: 9 }); }
    const pine = (x, z, s) => { far.cyl(.12 * s, .16 * s, .7 * s, C.woodD, x, 0, z, { n: 7 }); [[.95, 1.2, .55], [.76, 1.1, 1.2], [.52, 1, 1.85]].forEach((q, i) => far.add(new T.ConeGeometry(q[0] * s, q[1] * s, 9), ['#2f8548', '#3a9654', '#48a862'][i], x, (q[2] + q[1] / 2) * s, z)); }; for (let i = 0; i < 24; i++) pine(-26 + i * 2.5 + Math.sin(i * 7) * .7, -11.6 - (i * 37 % 6) * 1.1, 1 + (i * 29 % 5) * .15);
    for (const x of [-9, 9.5]) { far.box(3.4, 1.9, 2.6, '#b3713f', x, 0, -10.2, { r: .06 }); for (let i = 0; i < 5; i++) far.box(3.44, .04, 2.64, '#8e5a2d', x, .3 + i * .36, -10.2, { r: 0 }); for (const q of [-1, 1]) far.box(2.35, .16, 3.2, '#5a3a28', x + q * .92, 2.35, -10.2, { r: .04, rz: -q * .62 }); far.box(.7, 1.2, .08, '#5a3a28', x, 0, -8.88, { r: .03 }).box(.6, .55, .08, '#ffe9a8', x + 1.05, .85, -8.88, { r: .03 }).box(.6, .55, .08, '#ffe9a8', x - 1.05, .85, -8.88, { r: .03 }); }
    for (const [x, z] of [[-9.5, 7.2], [15.5, 6.2], [18, 7.4]]) { const s = new Kit().sph(.34, '#fff', 0, .5, 0, { s: [1, .85, 1.35] }); for (let i = 0; i < 9; i++) s.ico(.16, '#fff', Math.cos(i * .7) * .25, .5 + (i % 3) * .1, Math.sin(i * .7) * .36); s.sph(.16, '#33363f', 0, .62, .5, { s: [.8, 1, 1.1] }); for (const p of [-.15, .15]) for (const q of [-.22, .22]) s.cyl(.045, .045, .3, '#33363f', p, 0, q); const m = s.mesh(); m.position.set(x, 0, z); m.rotation.y = x; W.add(m); anim.push(t => { m.rotation.x = Math.max(0, Math.sin(t * .8 + x)) * .16; }); }
  }
  if (th.kind === 'stadyum') {
    const R = 3; for (let j = 0; j < 7; j++) { far.box(58, .75, 1.3, j % 2 ? '#dfe3f0' : '#c9cee0', 3, j * .75, -12.5 - j * 1.3, { r: 0 }); for (let i = 0; i < 74; i++) { const h = Math.sin(i * 12.9 + j * 78.2) * 43758.5, q = h - Math.floor(h); if (q < .14) continue; const x = -24.5 + i * .75; far.box(.34, .42, .3, ['#ffd21f', '#14275a', '#ffd21f', '#fff', '#e2412e'][(q * 5) | 0], x, j * .75 + .75, -12.4 - j * 1.3, { r: 0 }).box(.24, .24, .24, ['#f6cfae', '#d99a6c', '#8a5232'][(q * 31 | 0) % 3], x, j * .75 + 1.18, -12.4 - j * 1.3, { r: 0 }); } }
    far.box(58, 1.0, .3, '#14275a', 3, 0, -11.6, { r: .04 }); for (let i = 0; i < 14; i++) far.box(3.6, .6, .06, [C.yellow, C.orange, '#fff', C.cobalt][i % 4], -24 + i * 4, .2, -11.42, { r: 0 });
    const gl = new Kit(); for (const x of [-13, 3, 19]) { far.cyl(.16, .24, 8.5, '#aab2cc', x, 0, -11.1, { n: 10 }).box(3, 1.3, .3, '#3a4468', x, 8, -11.1, { r: .08, rx: .35 }); for (let i = 0; i < 10; i++) gl.box(.42, .42, .1, '#fffbe0', x - 1.12 + (i % 5) * .56, 8.2 + ((i / 5) | 0) * .55, -10.86 + (i > 4 ? .2 : 0), { r: 0, rx: .35 }); } W.add(gl.mesh({ mat: glow, cast: false, ao: 0 }));
    for (const x of [-7.6, 14.5]) { k.cyl(.04, .05, 3.4, '#fff', x, 0, 6.8, { n: 8 }); const f = new Kit().box(1.3, .8, .04, C.yellow, .65, 0, 0, { r: 0 }).box(1.3, .27, .05, C.navy, .65, .265, 0, { r: 0 }).mesh({ ao: 0 }); f.position.set(x, 2.5, 6.8); W.add(f); anim.push(t => { f.rotation.y = Math.sin(t * 2.4 + x) * .35; }); }
  }
  if (th.night) { k.cyl(.35, .7, 11, '#c9cbe6', 9, 0, -19).sph(1.25, '#e9ebfb', 9, 11.6, -19).cyl(.06, .14, 5, C.red, 9, 12.6, -19); }
  // simit arabası
  k.box(1.35, .55, .75, C.red, -9.2, .4, 6.6, { r: .06 }).box(1.42, .06, .82, C.yellow, -9.2, .94, 6.6, { r: .02 }).box(1.2, .42, .66, '#d6f0fb', -9.2, 1.0, 6.6, { r: .05 }).box(1.5, .07, .95, '#fff', -9.2, 1.86, 6.6, { r: .03 }).box(1.52, .08, .3, C.red, -9.2, 1.87, 6.6, { r: .03 }); for (const q of [-.6, .6]) k.cyl(.025, .025, .9, C.steel, -9.2 + q, .98, 6.6); for (const q of [-.42, .42]) k.tor(.23, .04, C.navy, -9.2 + q, .26, 7.0).cyl(.05, .05, .1, C.yellow, -9.2 + q, .26, 7.0, { c: 1, rx: Math.PI / 2 }); for (let i = 0; i < 5; i++) k.tor(.11, .036, '#c9782f', -9.62 + i * .21, 1.04 + (i % 2) * .05, 6.72, { rx: Math.PI / 2 });

  // bahçenin arkası
  tree(k, 8.2, -4.9, 1, th.leaf); tree(k, 12.2, -5.4, .9, th.leaf); k.box(6.6, .08, 3.4, th.grass, 10, -.05, -4.9, { r: .04 }); for (let i = 0; i < 14; i++) k.ico(.075, ['#fff', C.yellow, '#ff9ab0'][i % 3], 7 + (i * 2.71 % 1) * 6, .09, -6.3 + (i * 1.83 % 1) * 2.8, { d: 0 });
  for (const [x, z, c, s] of [[6.25, -5.9, C.orange, 1], [6.25, -5.15, C.yellow, 1], [6.25, -5.55, C.cobalt, 2]]) { const y = s === 2 ? .5 : 0; k.box(.72, .5, .62, c, x, y, z, { r: .05 }); for (let i = 0; i < 6; i++) k.ico(.1, ['#e2412e', '#7cc24e', '#fff3dc'][s === 2 ? 0 : i % 3], x - .2 + (i % 3) * .2, y + .52, z - .13 + ((i / 3) | 0) * .24); }
  k.box(1.5, .06, .5, C.wood, 10.2, .42, -3.4, { r: .03 }); for (const q of [-.55, .55]) k.box(.08, .42, .42, C.navy, 10.2 + q, 0, -3.4, { r: .02 });
  // --- dükkân
  const S = L.shop, wl = th.wall, w2 = th.wall2, sd = shade(wl, .78);
  const floor = canvasTex(512, 512, (g) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = th.floor[(i + j) % 2]; g.fillRect(i * 128, j * 128, 128, 128); g.strokeStyle = 'rgba(20,39,90,.07)'; g.lineWidth = 3; g.strokeRect(i * 128, j * 128, 128, 128); } }, { rep: [2.7, 2.9] });
  W.add(plane(10.8, 11.6, new T.MeshStandardMaterial({ map: floor, roughness: .5 }), 0, .005, -.8));
  const tile = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#dfe5f5'; g.fillRect(0, 0, w, h); for (let j = 0; j < 9; j++) for (let i = -1; i < 14; i++) { g.fillStyle = j === 1 ? (i + 20) % 2 ? th.wall : C.yellow : '#fff'; g.beginPath(); g.roundRect(i * 80 + (j % 2) * 40 + 2, j * 57 + 2, 76, 53, 6); g.fill(); } }, { rep: [1.6, 1] });
  W.add(plane(10.8, 2.75, new T.MeshStandardMaterial({ map: tile, roughness: .35 }), 0, 1.375, S.z0 + .16, 0));
  k.box(11.3, 2.95, .3, wl, 0, 0, S.z0, { r: .06 }); k.box(11.5, .16, .46, w2, 0, 2.9, S.z0, { r: .06 });
  const side = (x, z0, z1, h = 1.25) => { const d = z1 - z0, z = (z0 + z1) / 2; k.box(.3, h, d, wl, x, 0, z, { r: .07 }); k.box(.4, .12, d + .08, w2, x, h - .02, z, { r: .05 }); k.box(.34, .16, d + .02, sd, x, 0, z, { r: .04 }); };
  side(S.x0, S.z0, -.85); side(S.x0, 1.05, S.z1 + .15); k.box(.3, .12, 2, sd, S.x0, 0, .1, { r: .03 }); side(S.x1, S.z0, L.gardenGate[0]); side(S.x1, L.gardenGate[1], S.z1 + .15);
  for (const q of [-1, 1]) { const x0 = L.doorGap, w = S.x1 - x0; k.box(w, .62, .3, wl, q * (x0 + w / 2), 0, S.z1, { r: .07 }).box(w + .1, .12, .42, w2, q * (x0 + w / 2), .6, S.z1, { r: .05 }); k.box(.32, 1.5, .42, sd, q * x0, 0, S.z1, { r: .08 }).sph(.22, th.night ? '#ffe9a8' : C.yellow, q * x0, 1.66, S.z1); for (let i = 0; i < 4; i++) { const x = q * (x0 + .55 + i * .72); k.box(.56, .14, .26, C.wood, x, .7, S.z1, { r: .04 }); for (let j = 0; j < 4; j++) k.ico(.12, j % 3 ? '#5fb54a' : ['#ff8aa0', C.yellow, '#fff'][i % 3], x - .2 + j * .135, .9, S.z1 + (j % 2) * .06, { d: 1 }); } pot(k, q * (x0 + .1), S.z1 + .75, C.yellow, 1.15); }
  k.box(3.2, .035, 1.05, C.red, 0, 0, S.z1 + .75, { r: .015 }).box(2.95, .04, .85, C.orange, 0, 0, S.z1 + .75, { r: .015 });
  // raf ve süs
  for (const x of [-4.4, 4.5]) { k.box(1.2, .07, .3, C.wood, x, 1.98, S.z0 + .32, { r: .02 }); for (let i = 0; i < 5; i++) k.cyl(.07, .07, .2, ['#e2412e', '#7cc24e', '#f2c230', '#fff', '#b06adb'][i], x - .44 + i * .22, 2.05, S.z0 + .32, { n: 12 }).cyl(.075, .075, .04, C.navy, x - .44 + i * .22, 2.24, S.z0 + .32, { n: 12 }); }
  W.add(k.mesh({ ao: .16 }), far.mesh({ ao: .16, cast: false }));
  // tabela
  const sg = new T.Group(), sb = new Kit().box(6.3, 1.12, .3, C.navy, 0, 0, 0, { r: .14, q: 4 }).box(.16, .3, .16, C.navy, -2.2, -.22, 0).box(.16, .3, .16, C.navy, 2.2, -.22, 0).mesh({ ao: 0 }); sg.add(sb);
  const sm = new T.MeshBasicMaterial({ map: signTex(name, th), toneMapped: false }), sp = plane(6.06, 1.0, sm, 0, .56, .162, 0); sp.receiveShadow = false; sg.add(sp); sg.position.set(0, 3.12, S.z0 + .05); W.add(sg);
  const bulbs = new Kit(); for (let i = 0; i < 16; i++) bulbs.sph(.05, i % 2 ? '#fff3b8' : '#ffb35c', -3 + i * .4, 1.16, .06, { n: 8, m: 6 }); sg.add(bulbs.mesh({ mat: glow, cast: false, ao: 0 }));
  // arabalar, kedi
  const cars = [['#ffd21f', 1, 12], ['#e2412e', -1, 0], ['#3fb6a8', 1, -14]].map(([c, d, x]) => { const m = car(c); m.position.set(x, -.12, d > 0 ? 13.9 : 11.8); m.rotation.y = d > 0 ? 0 : Math.PI; W.add(m); return { m, d, v: 3.6 + Math.abs(x) * .06 }; });
  anim.push((t, dt) => { for (const c of cars) { c.m.position.x += c.d * c.v * dt; if (c.m.position.x > 32) c.m.position.x = -28; if (c.m.position.x < -28) c.m.position.x = 32; } });
  const kt = cat(); kt.position.set(-7.6, 0, 4.4); kt.rotation.y = .5; W.add(kt); anim.push(t => { kt.userData.tail.rotation.z = Math.sin(t * 2.2) * .6; kt.scale.y = 1 + Math.sin(t * 2) * .015; });
  return { g: W, th, anim, sign: n => { sm.map.dispose(); sm.map = signTex(n, th); sm.needsUpdate = true; } };
}
export function gardenDeck(th) {
  const G = L.garden, k = new Kit(), x0 = G.x0 + .15, w = G.x1 - x0, cx = (x0 + G.x1) / 2, d = G.z1 - G.z0, n = 15;
  for (let i = 0; i < n; i++) k.box(w, .03, d / n - .03, i % 2 ? '#d9a05f' : '#cf9453', cx, -.02, G.z0 + (i + .5) * d / n, { r: .01, q: 1 });
  const H = (x, z, a, b) => { k.box(a, .3, b, C.wood, x, 0, z, { r: .04 }); const m = Math.max(a, b), c = Math.round(m / .36); for (let i = 0; i < c; i++) { const t = -m / 2 + (i + .5) * m / c; k.ico(.23, th.leaf[i % 3], x + (a > b ? t : 0), .5 + (i % 2) * .05, z + (a > b ? 0 : t), { d: 1 }); } };
  H(cx, G.z0, w, .34); H(G.x1, (G.z0 + G.z1) / 2, .34, d); H(cx, G.z1, w, .34);
  const P = [[x0 + .25, G.z0], [G.x1, G.z0], [G.x1, G.z1], [x0 + .25, G.z1]]; for (const [x, z] of P) k.cyl(.05, .06, 2.7, C.navy, x, 0, z, { n: 10 }).sph(.09, C.yellow, x, 2.74, z);
  const g = new T.Group(); g.add(k.mesh({ ao: .1 }));
  const b = new Kit(), N = 13; for (const [a, c] of [[0, 1], [1, 2], [0, 2], [1, 3]]) for (let i = 1; i < N; i++) { const t = i / N; b.sph(.065, [C.yellow, C.orange, '#fff6d8'][i % 3], P[a][0] + (P[c][0] - P[a][0]) * t, 2.7 - Math.sin(t * Math.PI) * .55, P[a][1] + (P[c][1] - P[a][1]) * t, { n: 8, m: 6 }); } g.add(b.mesh({ mat: glow, cast: false, ao: 0 })); const lp = []; for (const [a, c] of [[0, 1], [1, 2], [0, 2], [1, 3]]) for (let i = 0; i < N; i++) for (const t of [i / N, (i + 1) / N]) lp.push(P[a][0] + (P[c][0] - P[a][0]) * t, 2.76 - Math.sin(t * Math.PI) * .55, P[a][1] + (P[c][1] - P[a][1]) * t); const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); g.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: C.navy }))); return g;
}
export function gardenLot(th) { const G = L.garden, k = new Kit(), cx = (G.x0 + G.x1) / 2 + .1; k.box(G.x1 - G.x0 - .3, .08, G.z1 - G.z0, th.grass, cx, -.05, (G.z0 + G.z1) / 2, { r: .04 }); for (let i = 0; i < 11; i++) k.box(.09, .6, .09, '#fff', G.x0 + .5 + i * .7, 0, G.z1, { r: .03 }); k.box(7.3, .08, .06, '#fff', cx, .38, G.z1, { r: .02 }); for (let i = 0; i < 26; i++) { const x = G.x0 + .7 + (i * 2.71 % 1) * 6.6, z = G.z0 + .4 + (i * 1.83 % 1) * 6.2; k.ico(.07, ['#fff', C.yellow, '#ff9ab0'][i % 3], x, .09, z, { d: 0 }); } tree(k, 11.6, .1, .95, th.leaf); const g = new T.Group(); g.add(k.mesh({ ao: .1 })); return g; }
