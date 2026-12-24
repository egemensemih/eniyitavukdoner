// Dönerci Telaşı — oyun kuralları. Çizimden tamamen bağımsızdır, Node içinde de çalışır.
export const ITEMS = ['et', 'durum', 'patates', 'ayran'];
export const PRICE = { durum: 20, patates: 12, ayran: 8 };
export const STOCK_CAP = 12;

export const L = {
  shop: { x0: -5.4, x1: 5.4, z0: -6.6, z1: 5 },
  garden: { x0: 5.4, x1: 13, z0: -2, z1: 5 },
  spits: [
    { x: -1.5, z: -5.75, zone: [-1.3, -4.35], w: [-2.2, -4.75] },
    { x: -4.0, z: -5.75, zone: [-3.8, -4.35], w: [-4.7, -4.75] },
  ],
  wraps: [
    { x: 1.5, z: -5.8, zone: [1.35, -4.35], w: [2.25, -4.75] },
    { x: 4.1, z: -5.8, zone: [3.9, -4.35], w: [4.8, -4.75] },
  ],
  fryer: { x: -4.8, z: -2.7, zone: [-3.6, -2.7] },
  fridge: { x: 4.8, z: -2.7, zone: [3.6, -2.7] },
  counter: { x0: -2.3, x1: 2.3, z0: -1.65, z1: -0.85 },
  kasa: { zone: [-0.95, -2.85], w: [0, -2.05] },
  cash: { zone: [1.75, -2.75] },
  paket: { zone: [-4.25, 0.1], rider: [-6.35, 0.1] },
  tables: [
    [-3.4, 1.75], [3.4, 1.75], [-3.4, 3.5], [3.4, 3.5],
    [8.0, -0.1], [11.0, -0.1], [8.0, 1.75], [11.0, 1.75], [8.0, 3.6], [11.0, 3.6],
  ],
  doorGap: 2.3,            // ön kapı yarı genişliği
  gardenGate: [-1.1, 0.95],
  manager: [2.8, -3.2],
};
const slotPos = i => [0, -0.35 + i * 0.95];

export const PADS = [
  { id: 't0', name: 'Masa', cost: 60, at: L.tables[0] },
  { id: 't1', name: 'Masa', cost: 110, at: L.tables[1] },
  { id: 'fridge', name: 'Ayran dolabı', cost: 180, at: L.fridge.zone },
  { id: 'cashier', name: 'Kasiyer', cost: 320, at: [0.45, -3.3], staff: 1 },
  { id: 't2', name: 'Masa', cost: 380, at: L.tables[2] },
  { id: 'fryer', name: 'Patates', cost: 550, at: L.fryer.zone },
  { id: 'carver0', name: 'Döner ustası', cost: 800, at: [-2.45, -3.3], staff: 1 },
  { id: 'wrapper0', name: 'Dürümcü', cost: 1000, at: [2.55, -3.45], staff: 1 },
  { id: 't3', name: 'Masa', cost: 900, at: L.tables[3] },
  { id: 'runner0', name: 'Çırak', cost: 1500, at: [0.45, -3.3], staff: 1 },
  { id: 'komi0', name: 'Komi', cost: 1300, at: [1.95, 0.1], staff: 1 },
  { id: 'paket', name: 'Paket servis', cost: 2000, at: L.paket.zone },
  { id: 'spit1', name: 'İkinci ocak', cost: 4500, at: L.spits[1].zone },
  { id: 'garden', name: 'Bahçe', cost: 6700, at: [4.4, -0.1] },
  { id: 'runner1', name: 'Çırak', cost: 6100, at: [0.45, -3.3], staff: 1 },
  { id: 't6', name: 'Bahçe masası', cost: 4200, at: L.tables[6] },
  { id: 't7', name: 'Bahçe masası', cost: 4800, at: L.tables[7] },
  { id: 'carver1', name: 'Döner ustası', cost: 8300, at: [-2.6, -3.4], staff: 1 },
  { id: 'wrap1', name: 'İkinci tezgâh', cost: 9600, at: L.wraps[1].zone },
  { id: 'wrapper1', name: 'Dürümcü', cost: 10400, at: [2.65, -3.45], staff: 1 },
  { id: 't8', name: 'Bahçe masası', cost: 8000, at: L.tables[8] },
  { id: 'komi1', name: 'Komi', cost: 11200, at: [1.95, 0.1], staff: 1 },
  { id: 't9', name: 'Bahçe masası', cost: 9600, at: L.tables[9] },
  { id: 'runner2', name: 'Çırak', cost: 14400, at: [0.45, -3.3], staff: 1 },
  { id: 'manager', name: 'Müdür', cost: 19200, at: [0.45, -3.3], staff: 1 },
];
export const UPGRADES = [
  { id: 'hiz', name: 'Hızlı adım', desc: 'Daha hızlı yürürsün', base: 120, k: 1.9, max: 6 },
  { id: 'tepsi', name: 'Büyük tepsi', desc: 'Bir seferde 1 ürün daha taşırsın', base: 150, k: 1.8, max: 8 },
  { id: 'ates', name: 'Harlı ateş', desc: 'Döner daha hızlı kesilir', base: 200, k: 1.95, max: 7 },
  { id: 'el', name: 'Usta eli', desc: 'Dürüm daha hızlı sarılır', base: 200, k: 1.95, max: 7 },
  { id: 'lezzet', name: 'Gizli marinasyon', desc: 'Her satıştan %12 fazla kazanırsın', base: 300, k: 2, max: 9 },
  { id: 'nam', name: 'Dilden dile', desc: 'Daha çok müşteri gelir', base: 250, k: 2, max: 7 },
  { id: 'ekip', name: 'Ekip ruhu', desc: 'Çalışanların hızlanır', base: 600, k: 2, max: 6 },
];
export const TRAITS = {
  seri: { name: 'Eli hızlı', desc: 'İşini %30 daha hızlı yapar' },
  guler: { name: 'Güler yüzlü', desc: 'Tüm kazancın %5 artar' },
  tutum: { name: 'Tutumlu', desc: 'İşe alım parasının %40\'ı geri döner' },
};
export const NAMES = {
  e: ['Mehmet', 'Ziya', 'Mesut', 'Metin', 'Mert', 'Cem', 'Samet', 'Adil', 'Özkan', 'Talha', 'Kadir', 'Selim', 'Tolga', 'Emre', 'Rıza', 'Hakan', 'Yusuf', 'Barış'],
  k: ['Nuriye', 'Nuray', 'Hande', 'Nil', 'Zehra', 'Feyza', 'Şeyma', 'Elif', 'Derya', 'Melis', 'Sevgi', 'Aslı', 'Gizem', 'Ebru'],
};
import { REG, REG_LV } from './modes.js';
export const BRANCHES = [
  { name: 'Mahalle', rule: '' },
  { name: 'Sahil', rule: 'Hava sıcak, herkes ayran istiyor.' },
  { name: 'Berlin', rule: 'Burada siparişler büyük, hesaplar da.' },
  { name: 'Kapadokya', rule: 'Turist kafileleri sık sık kapına dayanıyor.' },
  { name: 'Yayla', rule: 'Kuryeler durmuyor, paketler daha çok kazandırıyor.' },
  { name: 'Stadyum', rule: 'Maç günü. Kalabalık çok, sabır az.' },
];

const dist = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
const CELL = 0.3, GX0 = -20, GZ0 = -7, GW = 134, GH = 60;

export class Sim {
  constructor(save, rng = Math.random, rules = null) {
    this.rng = rng; this.rules = rules; this.over = false; this.score = 0; this.left = rules?.dur || 0; this.lives = rules?.can || 0;
    if (rules) save = { own: [...rules.own, ...rules.ekip], up: rules.up, step: 5, branch: rules.look || 0, crew: Object.fromEntries(rules.ekip.map((k, i) => [k, { n: '', g: i % 2 ? 'e' : 'k', t: '', l: i + 1 }])) };
    this.ev = [];
    this.t = 0;
    const s = save || {};
    this.money = s.money ?? 0;
    this.cash = s.cash ?? 0;
    this.served = s.served ?? 0;
    this.lost = s.lost ?? 0;
    this.earned = s.earned ?? 0;
    this.best = s.best ?? 0;
    this.branch = s.branch ?? 0;
    this.own = new Set(s.own || []);
    this.paid = { ...(s.paid || {}) };
    this.up = Object.fromEntries(UPGRADES.map(u => [u.id, Math.min(u.max, s.up?.[u.id] ?? 0)]));
    this.step = s.step ?? 0;            // öğretici adımı
    this.mission = s.mission || null;
    this.missionNo = s.missionNo ?? 0;
    this.rate = s.rate ?? 0;            // saniyelik kazanç ortalaması
    this.crew = { ...(s.crew || {}) };   // işe alınanların adı ve huyu
    this.combo = 0;
    this.uid = 1;
    this.player = { x: -0.2, z: -3.4, a: 0, vx: 0, vz: 0, speed: 0, bag: [], cd: 0, player: true, act: '' };
    this.input = { x: 0, z: 0 };
    this.spits = L.spits.map((l, i) => ({ i, tray: 0, cap: 8, prog: 0, left: 60, gold: 0, goldNext: 25 + i * 14, busy: 0, swap: 0 }));
    this.wraps = L.wraps.map((l, i) => ({ i, in: 0, inCap: 8, out: 0, cap: 8, prog: 0, busy: 0 }));
    this.fryer = { tray: 0, cap: 8, prog: 0 };
    this.fridge = { tray: 0, cap: 10, prog: 0 };
    this.stock = { durum: 0, patates: 0, ayran: 0 };
    this.serveCd = 0;
    this.queue = []; this.cust = []; this.staff = [];
    this.tables = L.tables.map((p, i) => ({ i, x: p[0], z: p[1], own: false, seats: [-1, 1].map(s => ({ x: p[0] + s * 0.85, z: p[1], side: s, cust: null, dirty: false, tip: 0, claim: null })) }));
    this.cleanT = 0;
    this.spawnT = 1.5;
    this.paket = { on: false, next: 18, t: 0, max: 60, need: null, total: 0, x: 0 };
    this.rush = 0; this.rushNext = 140;
    this.mgrT = 0;
    this.mult = rules ? 1 : Math.pow(2.4, this.branch); this.place = this.branch % BRANCHES.length;
    this.reg = { ...(s.reg || {}) }; this.regNext = 35;   // müdavimler: kaç kez uğradı
    if (rules) { this.spawnT = .5; this.paket.next = 4; if (rules.altin) this.spits.forEach((q, i) => q.goldNext = 6 + i * 9); }
    this.applyOwn();
    if (this.step >= 5 && !this.mission && !rules) this.newMission();
  }

  // ---- yardımcılar
  emit(k, d) { this.ev.push({ k, ...d }); }
  has(id) { return this.own.has(id); }
  rand(a, b) { return a + this.rng() * (b - a); }
  get capacity() { return this.rules?.tepsi || 4 + this.up.tepsi; }
  get staffMul() { return 1 + this.up.ekip * 0.14; }
  get priceMul() { return this.mult * (1 + this.up.lezzet * 0.12) * (1 + this.regBonus) * (1 + 0.05 * Object.values(this.crew).filter(c => c.t === 'guler').length); }
  mulOf(id) { return this.staffMul * (this.crew[id]?.t === 'seri' ? 1.3 : 1); }
  get regBonus() { let n = 0; for (const k in this.reg) n += REG_LV.filter(x => this.reg[k] >= x).length; return n * 0.01; }
  // işe alım: üç aday, seçim oyuncunun
  pendingHire() { return this.rules ? null : PADS.find(p => p.staff && this.has(p.id) && !this.crew[p.id]) || null; }
  candidates() {
    const used = new Set(Object.values(this.crew).map(c => c.n));
    return Object.keys(TRAITS).map(t => { const g = this.rng() < 0.5 ? 'e' : 'k', pool = NAMES[g].filter(n => !used.has(n)), n = pool[(this.rng() * pool.length) | 0]; used.add(n); return { n, g, t, l: (this.rng() * 6) | 0 }; });
  }
  hire(id, c) {
    this.crew[id] = c; const p = PADS.find(p => p.id === id);
    if (c.t === 'tutum') { const n = Math.round(this.padCost(p) * 0.4); this.money += n; this.emit('refund', { n }); }
    this.emit('hired', { id });
  }
  padCost(p) { return Math.round(p.cost * ([1, 5, 19, 60, 180, 560][this.branch] || 560 * Math.pow(3.4, this.branch - 5)) / 10) * 10; }
  upCost(u) { return Math.round(u.base * Math.pow(u.k, this.up[u.id]) / 10) * 10; }
  openPads() {
    if (this.step < 4 || this.rules) return [];
    const rest = PADS.filter(p => !this.has(p.id));
    const out = [];
    for (const p of rest) {
      if (this.step === 4 && out.length) break;
      if (/^t[6-9]$/.test(p.id) && !this.has('garden')) continue;
      if (p.id === 'carver1' && !this.has('spit1')) continue;
      if (p.id === 'wrapper1' && !this.has('wrap1')) continue;
      if (out.some(o => dist(o.at[0], o.at[1], p.at[0], p.at[1]) < 1.6)) continue;
      out.push(p);
      if (out.length === 2) break;
    }
    return out;
  }
  get complete() { return PADS.every(p => this.has(p.id)); }
  carried(type) { let n = 0; for (const e of [this.player, ...this.staff]) if (e.bag) for (const b of e.bag) if (b === type) n++; return n; }

  save() {
    return { v: 1, money: Math.floor(this.money), cash: Math.floor(this.cash), served: this.served, lost: this.lost, earned: Math.floor(this.earned), best: this.best, branch: this.branch, own: [...this.own], paid: this.paid, up: this.up, reg: this.reg, step: this.step, crew: this.crew, mission: this.mission, missionNo: this.missionNo, rate: this.rate };
  }

  applyOwn() {
    for (const id of this.own) {
      const m = /^t(\d)$/.exec(id); if (m) this.tables[+m[1]].own = true;
    }
    if (this.has('garden')) { this.tables[4].own = this.tables[5].own = true; }
    const want = [];
    const add = (id, role, i, x, z, a) => { if (this.has(id)) want.push({ id, role, i, x, z, a }); };
    add('cashier', 'cashier', 0, ...L.kasa.w, 0);
    L.spits.forEach((l, i) => add('carver' + i, 'carver', i, ...l.w, Math.atan2(l.x - l.w[0], l.z - l.w[1])));
    L.wraps.forEach((l, i) => add('wrapper' + i, 'wrapper', i, ...l.w, Math.PI));
    [[0.2, -3.6], [2.9, -2.2], [-2.7, -2.2]].forEach((p, i) => add('runner' + i, 'runner', i, ...p, 0));
    [[2.9, 0.3], [-2.3, 0.9]].forEach((p, i) => add('komi' + i, 'komi', i, ...p, 0));
    add('manager', 'manager', 0, ...L.manager, -0.6);
    for (const w of want) if (!this.staff.some(s => s.id === w.id))
      this.staff.push({ ...w, hx: w.x, hz: w.z, ha: w.a, speed: 0, bag: [], path: [], st: 'idle', cd: 0, job: null, uid: this.uid++ });
    this.buildObstacles();
  }

  buildObstacles() {
    const o = this.obs = []; const b = (x0, z0, x1, z1) => o.push([x0, z0, x1, z1]);
    const S = L.shop, G = L.garden, w = 0.15;
    b(S.x0 - w, S.z0 - w, S.x1 + w, S.z0 + w);
    b(S.x0 - w, S.z0, S.x0 + w, S.z1);
    b(S.x1 - w, S.z0, S.x1 + w, L.gardenGate[0]);
    b(S.x1 - w, L.gardenGate[1], S.x1 + w, S.z1);
    if (!this.has('garden')) b(S.x1 - w, L.gardenGate[0], S.x1 + w, L.gardenGate[1]);
    b(S.x0, S.z1 - w, -L.doorGap, S.z1 + w); b(L.doorGap, S.z1 - w, S.x1, S.z1 + w);
    b(S.x1, G.z0 - w, G.x1, G.z0 + w); b(G.x1 - w, G.z0, G.x1 + w, G.z1); b(S.x1, G.z1 - w, G.x1, G.z1 + w);
    const C = L.counter; b(C.x0, C.z0, C.x1, C.z1);
    b(L.spits[0].x - 0.95, -6.6, L.spits[0].x + 0.95, -5.15);
    b(L.wraps[0].x - 1.15, -6.6, L.wraps[0].x + 1.15, -5.2);
    if (this.has('spit1')) b(L.spits[1].x - 0.95, -6.6, L.spits[1].x + 0.95, -5.15);
    if (this.has('wrap1')) b(L.wraps[1].x - 1.15, -6.6, L.wraps[1].x + 1.15, -5.2);
    if (this.has('fryer')) b(-5.4, -3.5, -4.35, -1.9);
    if (this.has('fridge')) b(4.35, -3.4, 5.4, -2.0);
    for (const t of this.tables) if (t.own) b(t.x - 1.12, t.z - 0.42, t.x + 1.12, t.z + 0.42);
    // yol bulma ızgarası
    const g = this.grid = new Uint8Array(GW * GH), r = 0.32;
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
      const x = GX0 + i * CELL, z = GZ0 + j * CELL;
      for (const q of o) if (x > q[0] - r && x < q[2] + r && z > q[1] - r && z < q[3] + r) { g[j * GW + i] = 1; break; }
    }
  }
  blocked(x, z) {
    const i = Math.round((x - GX0) / CELL), j = Math.round((z - GZ0) / CELL);
    return i < 0 || j < 0 || i >= GW || j >= GH || this.grid[j * GW + i] === 1;
  }
  clear(ax, az, bx, bz) {
    const d = dist(ax, az, bx, bz), n = Math.ceil(d / 0.12);
    for (let i = 0; i <= n; i++) if (this.blocked(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false;
    return true;
  }
  freeCell(x, z) {
    let i = Math.round((x - GX0) / CELL), j = Math.round((z - GZ0) / CELL);
    i = Math.max(0, Math.min(GW - 1, i)); j = Math.max(0, Math.min(GH - 1, j));
    if (!this.grid[j * GW + i]) return j * GW + i;
    let best = -1, bd = 1e9;
    for (let r = 1; r < 12; r++) {
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= GW || b >= GH || this.grid[b * GW + a]) continue;
        const d = dist(GX0 + a * CELL, GZ0 + b * CELL, x, z); if (d < bd) { bd = d; best = b * GW + a; }
      }
      if (best >= 0) return best;
    }
    return j * GW + i;
  }
  // A* + düzleştirme. Hedef engelin içindeyse (sandalye gibi) en yakın boş noktadan düz girer.
  path(ax, az, bx, bz) {
    if (this.clear(ax, az, bx, bz)) return [[bx, bz]];
    const s = this.freeCell(ax, az), e = this.freeCell(bx, bz);
    const N = GW * GH, gs = this._gs || (this._gs = new Float32Array(N)), from = this._fr || (this._fr = new Int32Array(N)), cl = this._cl || (this._cl = new Uint8Array(N));
    gs.fill(1e9); cl.fill(0);
    const ex = e % GW, ej = (e / GW) | 0, h = c => { const dx = Math.abs(c % GW - ex), dy = Math.abs(((c / GW) | 0) - ej); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
    const heap = [[h(s), s]]; gs[s] = 0; from[s] = -1; let ok = false;
    const push = v => { let i = heap.push(v) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return r; };
    while (heap.length) {
      const c = pop()[1]; if (cl[c]) continue; cl[c] = 1; if (c === e) { ok = true; break; }
      const ci = c % GW, cj = (c / GW) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue; const a = ci + di, b = cj + dj; if (a < 0 || b < 0 || a >= GW || b >= GH) continue;
        const n = b * GW + a; if (this.grid[n] || cl[n]) continue;
        if (di && dj && (this.grid[cj * GW + a] || this.grid[b * GW + ci])) continue;
        const v = gs[c] + (di && dj ? 1.414 : 1); if (v < gs[n]) { gs[n] = v; from[n] = c; push([v + h(n), n]); }
      }
    }
    if (!ok) return [[bx, bz]];
    const pts = []; for (let c = e; c >= 0; c = from[c]) pts.push([GX0 + (c % GW) * CELL, GZ0 + ((c / GW) | 0) * CELL]);
    pts.reverse();
    const out = []; let k = 0;
    while (k < pts.length - 1) { let m = pts.length - 1; while (m > k + 1 && !this.clear(pts[k][0], pts[k][1], pts[m][0], pts[m][1])) m--; out.push(pts[m]); k = m; }
    if (this.blocked(ax, az)) out.unshift(pts[0]);
    out.push([bx, bz]);
    return out;
  }
  go(e, x, z) { if (e.gx === x && e.gz === z && e.path.length) return; e.gx = x; e.gz = z; e.path = this.path(e.x, e.z, x, z); }
  walk(e, v, dt) {
    let left = v * dt; e.speed = 0;
    while (left > 0 && e.path.length) {
      const [px, pz] = e.path[0], d = dist(e.x, e.z, px, pz);
      if (d > 0.02) { e.ta = Math.atan2(px - e.x, pz - e.z); e.speed = v; }
      if (d <= left) { e.x = px; e.z = pz; left -= d; e.path.shift(); } else { e.x += (px - e.x) / d * left; e.z += (pz - e.z) / d * left; left = 0; }
    }
    if (e.ta !== undefined) this.turn(e, e.ta, dt * 11);
    return !e.path.length;
  }
  turn(e, a, k) { let d = a - e.a; d = Math.atan2(Math.sin(d), Math.cos(d)); e.a += d * Math.min(1, k); }

  // ---- ana döngü
  update(dt) {
    if (this.over) return;
    this.t += dt;
    if (this.rules?.dur && (this.left -= dt) <= 0) { this.left = 0; this.over = true; this.emit('over'); return; }
    this.uPlayer(dt); this.uStations(dt); this.uCustomers(dt); this.uService(dt); this.uStaff(dt); this.uPaket(dt); this.uFlow(dt);
  }

  uPlayer(dt) {
    const p = this.player, I = this.input; let m = Math.hypot(I.x, I.z); const vmax = 4.1 + this.up.hiz * 0.38;
    const tx = m > 0.05 ? I.x / Math.max(1, m) * vmax : 0, tz = m > 0.05 ? I.z / Math.max(1, m) * vmax : 0;
    const k = 1 - Math.exp(-dt * 14); p.vx += (tx - p.vx) * k; p.vz += (tz - p.vz) * k;
    p.x += p.vx * dt; p.z += p.vz * dt;
    const r = 0.3;
    for (let it = 0; it < 3; it++) for (const o of this.obs) {
      const cx = Math.max(o[0], Math.min(o[2], p.x)), cz = Math.max(o[1], Math.min(o[3], p.z)); let dx = p.x - cx, dz = p.z - cz; const d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d > 1e-4) { p.x = cx + dx / d * r; p.z = cz + dz / d * r; }
      else { const q = [[p.x - o[0] + r, -1, 0], [o[2] - p.x + r, 1, 0], [p.z - o[1] + r, 0, -1], [o[3] - p.z + r, 0, 1]].sort((a, b) => a[0] - b[0])[0]; p.x += q[1] * q[0]; p.z += q[2] * q[0]; }
    }
    p.x = Math.max(-5, Math.min(12.7, p.x)); p.z = Math.max(-6.2, Math.min(7.2, p.z));
    p.speed = Math.hypot(p.vx, p.vz);
    if (p.speed > 0.4) this.turn(p, Math.atan2(p.vx, p.vz), dt * 14);
    p.cd -= dt; p.act = '';
    const near = (c, r) => dist(p.x, p.z, c[0], c[1]) < r;
    // en yakın etkileşim alanı
    let zone = null, zd = 1.0;
    const Z = (id, c, ok = true) => { if (!ok) return; const d = dist(p.x, p.z, c[0], c[1]); if (d < zd) { zd = d; zone = id; } };
    Z('spit0', L.spits[0].zone); Z('spit1', L.spits[1].zone, this.has('spit1'));
    Z('wrap0', L.wraps[0].zone); Z('wrap1', L.wraps[1].zone, this.has('wrap1'));
    Z('fryer', L.fryer.zone, this.has('fryer')); Z('fridge', L.fridge.zone, this.has('fridge'));
    Z('kasa', L.kasa.zone); Z('paket', L.paket.zone, this.has('paket'));
    let pad = null;
    for (const q of this.openPads()) { const d = Math.max(Math.abs(p.x - q.at[0]), Math.abs(p.z - q.at[1])); if (d < 0.75 && (!zone || dist(p.x, p.z, q.at[0], q.at[1]) < zd)) pad = q; }
    p.pad = pad; if (pad) zone = null;
    p.zone = zone;
    if (pad && p.speed < 0.6 && this.money > 0) {
      const cost = this.padCost(pad), left = cost - (this.paid[pad.id] || 0), n = Math.min(this.money, left, Math.max(cost / 1.3, 60) * dt);
      this.money -= n; this.paid[pad.id] = (this.paid[pad.id] || 0) + n; p.act = 'pay';
      if (cost - this.paid[pad.id] < 0.5) this.buy(pad);
    }
    if (near(L.cash.zone, 0.95) && this.cash > 0.5) this.collect(p, dt);
    if (zone) this.interact(p, zone);
    // masa temizliği
    let seat = null, sd = 1.75;
    for (const t of this.tables) if (t.own) for (const s of t.seats) if (s.dirty) { const d = dist(p.x, p.z, s.x, s.z); if (d < sd) { sd = d; seat = s; } }
    if (seat) { this.cleanT += dt; p.act = p.act || 'clean'; if (this.cleanT > 0.22) { this.cleanT = 0; this.clean(seat, p); } } else this.cleanT = 0;
  }
  collect(p) {
    const n = Math.floor(this.cash); this.cash -= n; this.money += n; this.emit('collect', { n, x: L.cash.zone[0], z: L.cash.zone[1] });
    if (this.step === 3) this.next();
  }
  clean(s, who) {
    s.dirty = false; s.claim = null; const n = s.tip; s.tip = 0; this.money += n; this.earned += n; this.track('clean', 1); this.point('earn', n);
    this.emit('clean', { x: s.x, z: s.z, n, me: !!who.player });
  }
  buy(p) {
    this.own.add(p.id); delete this.paid[p.id]; this.applyOwn();
    this.emit('build', { id: p.id, name: p.name, x: p.at[0], z: p.at[1], staff: p.staff });
    if (this.step === 4) this.next();
    if (this.complete) this.emit('complete');
  }
  upgrade(id) {
    const u = UPGRADES.find(u => u.id === id), c = this.upCost(u);
    if (this.up[id] >= u.max || this.money < c) return false;
    this.money -= c; this.up[id]++; this.emit('upgrade', { id }); return true;
  }

  // Al / bırak. Sınırlar elde taşınanı da sayar; bu yüzden kimse elinde ürünle kilitlenemez.
  room(type) {
    if (type === 'et') { let c = 0; for (const w of this.wraps) if (w.i === 0 || this.has('wrap1')) c += w.inCap - w.in; return c - this.carried('et'); }
    return STOCK_CAP - this.stock[type] - this.carried(type);
  }
  take(e, src, type, from) {
    const cap = e.player ? this.capacity : (e.role === 'runner' ? 3 : 4) + (this.up.ekip >> 1);
    if (e.bag.length >= cap || src[from] <= 0) return false;
    const extra = e.player && this.paket.on && this.paket.need[type] ? this.paket.need[type] : 0;
    if (this.room(type) + extra <= 0) return false;
    src[from]--; e.bag.push(type); return true;
  }
  drop(e, type) { const i = e.bag.lastIndexOf(type); if (i < 0) return false; e.bag.splice(i, 1); return true; }
  // kurye beklerken onun siparişine ayrılan ürünler kasaya düşmez
  reserved(e, t) { const P = this.paket; if (!e.player || !P.on || !(P.need[t] > 0)) return false; let n = 0; for (const b of e.bag) if (b === t) n++; return n <= P.need[t]; }
  interact(e, zone) {
    const k = zone.slice(0, -1), i = +zone.slice(-1), who = e.player ? 'p' : e.uid;
    if (k === 'spit') { const s = this.spits[i]; if (e.player) { s.busy = 1; e.act = 'carve'; } if (e.cd <= 0 && this.take(e, s, 'et', 'tray')) { e.cd = 0.09; this.emit('move', { type: 'et', from: zone, to: who }); } return; }
    if (k === 'wrap') {
      const w = this.wraps[i]; if (e.player && w.in > 0) { w.busy = 1; e.act = 'wrap'; }
      if (e.cd > 0) return;
      if (w.in < w.inCap && this.drop(e, 'et')) { w.in++; e.cd = 0.08; this.emit('move', { type: 'et', from: who, to: zone }); }
      else if (this.take(e, w, 'durum', 'out')) { e.cd = 0.09; this.emit('move', { type: 'durum', from: zone, to: who }); }
      return;
    }
    if (e.cd > 0) return;
    if (zone === 'fryer' && this.take(e, this.fryer, 'patates', 'tray')) { e.cd = 0.1; this.emit('move', { type: 'patates', from: zone, to: who }); }
    if (zone === 'fridge' && this.take(e, this.fridge, 'ayran', 'tray')) { e.cd = 0.1; this.emit('move', { type: 'ayran', from: zone, to: who }); }
    if (zone === 'kasa') for (const t of ['durum', 'patates', 'ayran']) if (this.stock[t] < STOCK_CAP && !this.reserved(e, t) && this.drop(e, t)) { if (this.rules?.k !== 'paket') this.stock[t]++; e.cd = 0.08; this.emit('move', { type: t, from: who, to: 'kasa' }); break; }
    if (zone === 'paket' && this.paket.on && this.paket.ready) for (const t in this.paket.need) if (this.paket.need[t] > 0 && this.drop(e, t)) { this.paket.need[t]--; e.cd = 0.1; this.emit('move', { type: t, from: who, to: 'paket' }); break; }
  }

  uStations(dt) {
    this.spits.forEach((s, i) => {
      if (i && !this.has('spit1')) return;
      if (s.swap > 0) { s.swap -= dt; if (s.swap <= 0) s.left = 60; s.busy = 0; return; }
      if (s.gold > 0) s.gold -= dt; else if (this.step >= 5 && (s.goldNext -= dt) <= 0) { s.gold = this.rules?.altin ? 7 : 8; s.goldNext = this.rules?.altin ? this.rand(7, 12) : this.rand(38, 60); this.emit('gold', { i }); }
      const ates = 1 + this.up.ates * 0.16; let r = 0;
      if (s.busy) r += 1.5; if (this.atWork('carver' + i)) r += 0.62 * this.mulOf('carver' + i);
      s.working = r > 0 && s.tray < s.cap;
      if (s.working) { s.prog += r * ates * dt; if (s.prog >= 1) { s.prog = 0; const n = Math.min(s.cap - s.tray, s.gold > 0 ? 2 : 1); s.tray += n; s.left -= n; this.emit('cut', { i, gold: s.gold > 0, me: s.busy }); if (s.gold > 0 && s.busy) { this.track('gold', n); this.point('gold', n); } if (s.left <= 0) { s.swap = 1.6; this.emit('swap', { i }); } } }
      s.busy = 0;
    });
    this.wraps.forEach((w, i) => {
      if (i && !this.has('wrap1')) return;
      let r = 0; if (w.busy) r += 1.45; if (this.atWork('wrapper' + i)) r += 0.62 * this.mulOf('wrapper' + i);
      w.working = r > 0 && w.in > 0 && w.out < w.cap;
      if (w.working) { w.prog += r * (1 + this.up.el * 0.16) * dt; if (w.prog >= 1) { w.prog = 0; w.in--; w.out++; this.emit('wrap', { i, me: w.busy }); } }
      w.busy = 0;
    });
    const auto = (s, own, r, k) => { if (!this.has(own)) return; if (s.tray < s.cap) { s.prog += r * dt; if (s.prog >= 1) { s.prog = 0; s.tray++; this.emit(k); } } };
    auto(this.fryer, 'fryer', 0.42 * (1 + this.up.ates * 0.1), 'fry'); auto(this.fridge, 'fridge', 0.6 * (1 + this.up.ekip * 0.08), 'cold');
  }

  point(k, n, abs) { const R = this.rules; if (!R || (R.k !== k && !(R.k === 'dayan' && k === 'serve'))) return; this.score = abs ? Math.max(this.score, n) : this.score + n; }
  spawnRegular() {
    const have = r => !r.o || (r.o.patates ? this.has('fryer') : 1) && (r.o.ayran ? this.has('fridge') : 1), pool = REG.filter(have);
    // tanışılmayanlar öne geçer
    const fresh = pool.filter(r => !this.reg[r.k]), r = (fresh.length && this.rng() < 0.6 ? fresh : pool)[(this.rng() * (fresh.length && this.rng() < 0.6 ? fresh.length : pool.length)) | 0] || pool[0];
    const need = r.o ? { ...r.o } : { durum: 1 + ((this.rng() * 3) | 0), ...(this.has('fryer') && this.rng() < 0.6 ? { patates: 1 + ((this.rng() * 2) | 0) } : {}), ...(this.has('fridge') && this.rng() < 0.6 ? { ayran: 1 + ((this.rng() * 2) | 0) } : {}) };
    const c = this.addCust(need, r.p); c.reg = r.k; c.x_ = r.x; this.emit('regular', { reg: r.k, uid: c.uid }); return c;
  }
  addCust(need, pat) {
    const side = this.rng() < 0.5 ? -1 : 1, c = { uid: this.uid++, look: (this.rng() * 24) | 0, x: side * this.rand(13, 17), z: this.rand(7.3, 8.4), a: 0, path: [], st: 'queue', need, order: { ...need }, max: pat, pat, speed: 0 };
    this.cust.push(c); this.queue.push(c); return c;
  }
  spawn() {
    const R = this.rules, pl = R ? -1 : this.place;
    if (!R && this.step >= 5 && this.has('cashier') && this.regNext <= 0) { this.regNext = this.rand(50, 85); this.spawnRegular(); return; }
    if (R) {
      const need = { durum: this.rng() < R.buyuk ? 2 : 1 }; if (R.k === 'dayan') need.durum += (this.rng() < this.t / 150 ? 1 : 0) + (this.rng() < (this.t - 120) / 240 ? 1 : 0); if (this.has('fryer') && this.rng() < 0.5) need.patates = 1; if (this.has('fridge') && this.rng() < 0.6) need.ayran = 1;
      const hard = R.k === 'dayan' ? Math.max(0.3, 1 - this.t / (R.rampa ? 420 : 340)) : 1; this.addCust(need, R.pat * hard); return;
    }
    const vip = this.step >= 5 && this.served > 25 && this.rng() < 0.05;
    const need = { durum: this.step < 5 ? 1 : (this.rng() < 0.28 + this.up.nam * 0.03 ? 2 : 1) };
    if (pl === 2 && this.rng() < 0.45) need.durum++;
    if (this.has('fryer') && this.rng() < (pl === 2 ? 0.65 : 0.5)) need.patates = 1;
    if (this.has('fridge') && this.rng() < (pl === 1 ? 0.95 : 0.6)) need.ayran = pl === 1 && this.rng() < 0.4 ? 2 : 1;
    if (vip) need.durum = 2;
    const c = this.addCust(need, vip ? 20 : pl === 5 ? 17 : 26 - Math.max(0, pl)); c.vip = vip;
  }
  uCustomers(dt) {
    if (!this.rules) this.regNext -= dt; const nPads = this.own.size, cap = this.step < 5 ? 3 : 8;
    if (!this.rules || this.rules.every) this.spawnT -= dt * (this.rush > 0 ? 2.6 : 1);
    if (this.spawnT <= 0 && this.queue.length < cap) {
      this.spawn(); this.spawnT = Math.max(1.05, (5.4 - nPads * 0.13) * Math.pow(0.89, this.up.nam) * (this.place === 5 ? 0.75 : 1)) * this.rand(0.75, 1.25);
      if (this.rules) this.spawnT = Math.max(0.6, this.rules.every * (this.rules.k === 'dayan' ? Math.max(0.2, 1 - this.t / (this.rules.rampa ? 300 : 240)) : 1 - 0.25 * Math.min(1, this.t / 100))) * this.rand(0.85, 1.15);
    }
    this.queue.forEach((c, i) => { const [x, z] = slotPos(i); if (c.gx !== x || c.gz !== z) this.go(c, x, z); });
    for (const c of this.cust) {
      const v = c.st === 'queue' ? 2.9 : 2.5;
      if (c.st === 'eat') {
        c.speed = 0; this.turn(c, c.seat.side < 0 ? Math.PI / 2 : -Math.PI / 2, dt * 10); c.t -= dt;
        if (c.t <= 0) { const s = c.seat; s.cust = null; s.dirty = true; s.tip = Math.round(this.priceMul * this.rand(3, 7) * (c.vip ? 4 : 1)); c.seat = null; this.leave(c); }
        continue;
      }
      const there = this.walk(c, v, dt);
      if (there && c.st === 'queue') this.turn(c, Math.PI, dt * 10);
      if (there && c.st === 'seat') { c.st = 'eat'; c.t = this.rand(7, 11); c.x = c.seat.x; c.z = c.seat.z; }
      if (there && c.st === 'leave') c.dead = true;
    }
    this.cust = this.cust.filter(c => !c.dead);
  }
  leave(c) { c.st = 'leave'; const s = this.rng() < 0.5 ? -1 : 1; c.path = []; const a = this.path(c.x, c.z, 1.5, 5.8); c.path = a.concat([[s * 17, this.rand(7.3, 8.6)]]); c.gx = c.gz = null; }

  uService(dt) {
    const c = this.queue[0]; this.serveCd -= dt; if (!c || c.path.length) return;
    c.ready = true;
    if (this.step >= 5) c.pat -= dt;
    const staffed = this.has('cashier') || this.player.zone === 'kasa';
    if (staffed && this.serveCd <= 0) {
      for (const t of ['durum', 'patates', 'ayran']) if (c.need[t] > 0 && this.stock[t] > 0) {
        this.stock[t]--; c.need[t]--; this.serveCd = this.crew.cashier?.t === 'seri' ? 0.11 : 0.16; this.emit('move', { type: t, from: 'kasa', to: 'c' + c.uid }); break;
      }
      if (!Object.values(c.need).some(n => n > 0)) {
        const fast = c.pat > c.max * 0.45; this.combo = fast ? this.combo + 1 : 0; this.best = Math.max(this.best, this.combo);
        let n = 0; for (const t in c.order) n += PRICE[t] * c.order[t];
        n = Math.round(n * this.priceMul * (1 + Math.min(20, this.combo) * 0.02) * (c.vip ? 3 : 1) * (c.x_ || 1));
        this.cash += n; this.earned += n; this.served++; this.serveCd = 0.35; this.queue.shift();
        this.track('serve', 1); if (fast) this.track('combo', 1); else this.miss(); this.point('serve', 1); this.point('earn', n); this.point('combo', this.combo, true);
        if (c.reg) { const o = REG_LV.filter(x => (this.reg[c.reg] || 0) >= x).length; this.reg[c.reg] = (this.reg[c.reg] || 0) + 1; const l = REG_LV.filter(x => this.reg[c.reg] >= x).length; if (l > o) { const g = Math.round(150 * l * this.mult); this.money += g; this.emit('heart', { reg: c.reg, l, g }); } }
        this.emit('pay', { n, x: c.x, z: c.z, combo: this.combo, vip: c.vip, uid: c.uid });
        if (this.step === 2) this.next();
        const free = []; for (const t of this.tables) if (t.own) for (const s of t.seats) if (!s.cust && !s.dirty) free.push(s);
        c.hold = true;
        if (free.length && this.rng() < 0.8) { const s = free[(this.rng() * free.length) | 0]; s.cust = c; c.seat = s; c.st = 'seat'; this.go(c, s.x, s.z); } else { c.bagged = true; this.leave(c); }
        return;
      }
    }
    // dayanma modunda sıranın arkası da sabırsızlanır
    if (this.rules?.k === 'dayan') for (let i = 1; i < Math.min(5, this.queue.length); i++) { const q = this.queue[i]; q.pat -= dt * 0.55; if (q.pat <= 0) { this.queue.splice(i, 1); this.walkout(q); return; } }
    if (c.pat <= 0) { this.queue.shift(); this.walkout(c); }
  }
  walkout(c) { { c.angry = true; this.lost++; this.miss(); if (this.rules?.can && --this.lives <= 0) { this.over = true; this.emit('over'); } if (this.combo > 2) this.emit('comboLost'); this.combo = 0; this.emit('lost', { x: c.x, z: c.z, uid: c.uid }); this.leave(c); }
  }

  uStaff(dt) {
    for (const e of this.staff) {
      const sp = 2.7 * this.mulOf(e.id);
      e.cd -= dt;
      if (e.role === 'manager') { this.turn(e, -0.6, dt * 8); if (this.cash > 1 && (this.mgrT -= dt) <= 0) { this.mgrT = 1.2; this.collect(e); } continue; }
      if (e.role === 'komi') { this.uKomi(e, sp, dt); continue; }
      if (e.role === 'carver' || e.role === 'wrapper') { this.uMaker(e, sp, dt); continue; }
      if (e.role !== 'runner') { e.speed = 0; continue; }
      if (e.st === 'idle') {
        const jobs = []; const claimed = src => this.staff.some(o => o !== e && o.st === 'fetch' && o.job?.src === src);
        const J = (src, st, key, type, room, fill) => { if (st[key] > 0 && room > 0 && !claimed(src)) jobs.push({ src, st, key, type, score: (1 - fill) * 10 + Math.min(st[key], 4) - dist(e.x, e.z, ...this.zoneOf(src)) * 0.3 }); };
        const wn = this.has('wrap1') ? 16 : 8, wi = this.wraps[0].in + this.wraps[1].in;
        for (const s of this.spits) J('spit' + s.i, s, 'tray', 'et', this.room('et'), wi / wn);
        for (const w of this.wraps) J('wrap' + w.i, w, 'out', 'durum', this.room('durum'), this.stock.durum / STOCK_CAP - 0.15);
        J('fryer', this.fryer, 'tray', 'patates', this.room('patates'), this.stock.patates / STOCK_CAP + 0.1);
        J('fridge', this.fridge, 'tray', 'ayran', this.room('ayran'), this.stock.ayran / STOCK_CAP + 0.1);
        jobs.sort((a, b) => b.score - a.score);
        if (jobs[0]) { e.job = jobs[0]; e.st = 'fetch'; e.wait = 0; } else { this.go(e, e.hx, e.hz); if (this.walk(e, sp, dt)) this.turn(e, 0, dt * 6); continue; }
      }
      if (e.st === 'fetch') {
        const z = this.zoneOf(e.job.src); this.go(e, z[0], z[1]);
        if (this.walk(e, sp, dt)) {
          e.wait += dt; const n = e.bag.length; this.turn(e, Math.PI, dt * 8);
          if (e.cd <= 0) { if (this.take(e, e.job.st, e.job.type, e.job.key)) { e.cd = 0.12; this.emit('move', { type: e.job.type, from: e.job.src, to: e.uid }); } }
          const cap = 3 + (this.up.ekip >> 1);
          if (e.bag.length >= cap || this.room(e.job.type) <= 0 || e.wait > (e.bag.length ? 1.2 : 0.5)) { if (e.bag.length) { e.st = 'bring'; e.wait = 0; e.dst = this.dstFor(e.job.type); } else { e.st = 'idle'; e.job = null; } }
        }
        continue;
      }
      if (e.st === 'bring') {
        const z = this.zoneOf(e.dst); this.go(e, z[0], z[1]);
        if (this.walk(e, sp, dt)) {
          this.turn(e, e.dst === 'kasa' ? 0 : Math.PI, dt * 8);
          if (e.cd <= 0 && e.bag.length) {
            const t = e.bag[e.bag.length - 1];
            if (e.dst === 'kasa') { if (this.stock[t] < STOCK_CAP) { this.drop(e, t); this.stock[t]++; e.cd = 0.1; this.emit('move', { type: t, from: e.uid, to: 'kasa' }); } }
            else { const w = this.wraps[+e.dst.slice(-1)]; if (w.in < w.inCap) { this.drop(e, t); w.in++; e.cd = 0.1; this.emit('move', { type: t, from: e.uid, to: e.dst }); } else e.dst = this.dstFor('et'); }
          }
          if (!e.bag.length) { e.st = 'idle'; e.job = null; }
        }
      }
    }
  }
  atWork(id) { const e = this.staff.find(o => o.id === id); return !!e && e.st === 'idle'; }
  // Usta kestiği eti tezgâha, dürümcü sardığı dürümü kasaya kendisi götürür. Çırak varsa ancak tepsi dolunca yardım eder.
  uMaker(e, sp, dt) {
    const carver = e.role === 'carver', type = carver ? 'et' : 'durum', st = carver ? this.spits[e.i] : this.wraps[e.i], key = carver ? 'tray' : 'out', help = this.has('runner0');
    if (e.st === 'idle') {
      e.speed = 0; this.turn(e, e.ha, dt * 10); const n = st[key], room = this.room(type);
      const need = carver ? Math.min(...this.wraps.filter(w => !w.i || this.has('wrap1')).map(w => w.in)) <= 3 : this.stock.durum <= 8;
      const go = help ? n >= st.cap - 1 : carver ? n >= 3 : n >= 3 || (n > 0 && st.in === 0);
      e.wait = go && need && room > 0 ? (e.wait || 0) + dt : 0;
      if (e.wait > 0.25) { e.st = 'load'; e.wait = 0; }
      return;
    }
    if (e.st === 'load') {
      e.speed = 0; e.wait += dt; if (e.cd > 0) return;
      if (e.bag.length < 4 && this.take(e, st, type, key)) { e.cd = 0.1; this.emit('move', { type, from: (carver ? 'spit' : 'wrap') + e.i, to: e.uid }); return; }
      if (e.bag.length) { e.st = 'bring'; e.dst = this.dstFor(type); } else e.st = 'idle'; return;
    }
    if (e.st === 'bring') {
      const z = this.zoneOf(e.dst); this.go(e, z[0], z[1]); if (!this.walk(e, sp, dt)) return;
      this.turn(e, e.dst === 'kasa' ? 0 : Math.PI, dt * 8);
      if (e.cd <= 0 && e.bag.length) {
        if (e.dst === 'kasa') { if (this.stock.durum < STOCK_CAP) { this.drop(e, type); this.stock.durum++; e.cd = 0.1; this.emit('move', { type, from: e.uid, to: 'kasa' }); } }
        else { const w = this.wraps[+e.dst.slice(-1)]; if (w.in < w.inCap) { this.drop(e, type); w.in++; e.cd = 0.1; this.emit('move', { type, from: e.uid, to: e.dst }); } else e.dst = this.dstFor('et'); }
      }
      if (!e.bag.length) e.st = 'home'; return;
    }
    this.go(e, e.hx, e.hz); if (this.walk(e, sp, dt)) { e.st = 'idle'; e.wait = 0; e.ta = undefined; }
  }
  dstFor(type) { if (type !== 'et') return 'kasa'; return this.has('wrap1') && this.wraps[1].in < this.wraps[0].in ? 'wrap1' : 'wrap0'; }
  zoneOf(id) { if (id === 'kasa') return L.kasa.zone; const k = id.slice(0, -1); return k === 'spit' ? L.spits[+id.slice(-1)].zone : k === 'wrap' ? L.wraps[+id.slice(-1)].zone : L[id].zone; }
  uKomi(e, sp, dt) {
    if (e.seat && !e.seat.dirty) { e.seat = null; e.wait = 0; }
    if (!e.seat) {
      let b = null, bd = 1e9; for (const t of this.tables) if (t.own) for (const s of t.seats) if (s.dirty && !s.claim) { const d = dist(e.x, e.z, s.x, s.z); if (d < bd) { bd = d; b = s; } }
      if (b) { b.claim = e.uid; e.seat = b; e.wait = 0; e.tx = b.x; e.tz = b.z + 0.78; }
    }
    if (e.seat) { this.go(e, e.tx, e.tz); e.busy = false; if (this.walk(e, sp, dt)) { this.turn(e, Math.PI, dt * 10); e.busy = true; e.wait += dt * this.mulOf(e.id); if (e.wait > 0.9) { this.clean(e.seat, e); e.seat = null; } } }
    else { e.busy = false; this.go(e, e.hx, e.hz); if (this.walk(e, sp, dt)) this.turn(e, 0, dt * 6); }
  }

  uPaket(dt) {
    const P = this.paket; if (!this.has('paket')) return;
    if (!P.on) { P.x += (0 - P.x) * Math.min(1, dt * 2); if ((P.next -= dt) <= 0) {
      P.on = true; P.ready = false; P.arr = 0; P.need = { durum: 2 + ((this.rng() * 3) | 0) }; if (this.has('fryer')) P.need.patates = 1 + ((this.rng() * 2) | 0); if (this.has('fridge')) P.need.ayran = 1 + ((this.rng() * 2) | 0);
      P.order = { ...P.need }; P.total = 0; for (const t in P.need) P.total += PRICE[t] * P.need[t]; P.total = Math.round(P.total * this.priceMul * (this.place === 4 && !this.rules ? 3 : 2.2)); P.t = P.max; this.emit('rider');
    } return; }
    P.x += (1 - P.x) * Math.min(1, dt * 2.4); if (P.x > 0.97) P.ready = true; if (!P.ready) return;
    P.t -= dt;
    if (!Object.values(P.need).some(n => n > 0)) { this.money += P.total; this.earned += P.total; this.track('paket', 1); this.point('paket', 1); this.point('earn', P.total); this.emit('paket', { n: P.total }); P.on = false; P.next = this.rules?.kurye ? 1.5 : this.place === 4 ? this.rand(12, 20) : this.rand(28, 45); }
    else if (P.t <= 0) { this.emit('paketLost'); P.on = false; P.next = this.rules ? 1.5 : this.rand(25, 40); }
  }

  // öğretici, görevler, yoğunluk
  next() { this.step++; this.emit('step', { step: this.step }); if (this.step >= 5 && !this.mission) this.newMission(); }
  newMission() {
    const n = this.missionNo, pool = ['serve', 'combo', 'clean', 'gold']; if (this.has('paket')) pool.push('paket');
    let k = pool[n % pool.length]; const g = 1 + n * 0.12;
    const goal = { serve: Math.round(10 * g), combo: Math.min(40, Math.round(6 * g)), clean: Math.round(6 * g), gold: Math.round(6 * g), paket: 1 + Math.min(4, (n / 6) | 0) }[k];
    this.mission = { k, goal, cur: 0, prize: Math.round((60 + 70 * n) * this.mult / 10) * 10 };
  }
  track(k, n, abs) {
    const m = this.mission; if (!m || m.k !== k || m.done) return;
    m.cur = abs ? Math.max(m.cur, n) : m.cur + n;
    if (m.cur >= m.goal) { m.cur = m.goal; m.done = true; this.emit('missionDone', { prize: m.prize }); }
  }
  miss() { const m = this.mission; if (m && m.k === 'combo' && !m.done) m.cur = 0; }
  claim() { const m = this.mission; if (!m?.done) return 0; this.money += m.prize; this.missionNo++; this.mission = null; this.newMission(); this.emit('claim', { n: m.prize }); return m.prize; }
  uFlow(dt) {
    if (this.step === 0 && this.player.bag.length >= 2) this.next();
    else if (this.step === 1 && this.player.bag.includes('durum')) this.next();
    if (this.rush > 0) { this.rush -= dt; if (this.rush <= 0) { this.rush = 0; this.emit('rushEnd'); } }
    else if (!this.rules && this.has('cashier') && (this.rushNext -= dt) <= 0) { this.rush = 26; this.rushNext = this.place === 3 ? this.rand(60, 90) : this.rand(150, 210); this.emit('rush'); }
    this._re = (this._re ?? this.earned); this._rt = (this._rt || 0) + dt;
    if (this._rt >= 20) { const r = (this.earned - this._re) / this._rt; this.rate = this.rate ? this.rate * 0.7 + r * 0.3 : r; this._re = this.earned; this._rt = 0; }
  }
  offline(sec) { if (!(sec > 0) || !(this.has('cashier') && this.has('carver0') && this.has('wrapper0'))) return 0; return Math.floor(Math.min(sec, 7200) * this.rate * 0.3); }
  // Hedef oku
  target() {
    if (this.step === 0) return L.spits[0].zone; if (this.step === 1) return L.wraps[0].zone;
    if (this.step === 2) return this.player.bag.includes('durum') ? L.kasa.zone : this.stock.durum ? L.kasa.zone : this.player.bag.includes('et') || this.wraps[0].in || this.wraps[0].out ? L.wraps[0].zone : L.spits[0].zone;
    if (this.step === 3) return this.cash > 0 ? L.cash.zone : null;
    const p = this.openPads(); const a = p.find(q => this.money >= this.padCost(q) - (this.paid[q.id] || 0)); if (a) return a.at;
    if (this.step === 4 && this.cash > 10) return L.cash.zone;
    return null;
  }
  nextBranch() {
    const s = this.save(); s.branch++; s.own = []; s.crew = {}; s.paid = {}; s.money = Math.round(300 * Math.pow(2.4, s.branch)); s.cash = 0; s.rate = 0; s.step = 5; s.mission = null; return s;
  }
}
