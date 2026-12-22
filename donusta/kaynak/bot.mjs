import { Sim, L, UPGRADES, PADS, STOCK_CAP } from './src/sim.js';
let seed = +process.argv[2] || 1; const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
let s = new Sim(null, rng), log = [], maxGap = 0, lastServe = 0, lastN = 0, path = [], goal = null, idle = 0;
const mins = +process.argv[3] || 60; let saveT = 0;
const P = () => s.player;
function want() {
  const p = P(), t = s.target(); if (s.step < 5 && t) return t;
  if (s.cash > 40 * s.mult && rng() < .5) return L.cash.zone;
  if (t) return t;
  if (p.bag.includes('et')) return L.wraps[0].zone;
  if (s.paket.ready && s.paket.on && Object.keys(s.paket.need).some(k => s.paket.need[k] > 0 && p.bag.includes(k))) return L.paket.zone;
  if (p.bag.length >= 2) return L.kasa.zone;
  const o = [];
  if (s.stock.durum < 6 || s.paket.on) { if (s.wraps[0].out > 1 || s.wraps[0].in > 0) o.push(L.wraps[0].zone); else o.push(L.spits[0].zone); }
  if (s.has('fridge') && s.stock.ayran < 5) o.push(L.fridge.zone); if (s.has('fryer') && s.stock.patates < 5) o.push(L.fryer.zone);
  for (const t of s.tables) if (t.own && t.seats.some(x => x.dirty)) o.push([t.x, t.z + .8]);
  if (p.bag.length) o.push(L.kasa.zone); if (!s.has('cashier') && s.stock.durum) o.push(L.kasa.zone, L.kasa.zone);
  return o.length ? o[(rng() * o.length) | 0] : L.kasa.zone;
}
let dwell = 0, stuck = 0, inwall = 0; const dt = 1 / 30;
for (let i = 0; i < mins * 60 * 30; i++) {
  const p = P();
  if (!goal) { goal = want(); path = s.path(p.x, p.z, goal[0], goal[1]); dwell = .6 + rng() * 2.4; idle = 0; }
  while (path.length && Math.hypot(path[0][0] - p.x, path[0][1] - p.z) < .2) path.shift();
  if (path.length) { const [x, z] = path[0], d = Math.hypot(x - p.x, z - p.z); s.input = { x: (x - p.x) / d, z: (z - p.z) / d }; idle += dt; if (idle > 6) { path = []; idle = 0; stuck++; if (stuck<4) console.log('takıldı',p.x.toFixed(2),p.z.toFixed(2),JSON.stringify(goal)); } } else { s.input = { x: 0, z: 0 }; dwell -= dt; if (dwell <= 0) goal = null; }
  s.update(dt);
  if (s.mission?.done) s.claim(); { const h = s.pendingHire(); if (h) s.hire(h.id, s.candidates()[(rng() * 3) | 0]); }
  if (i % 60 == 0 && s.step >= 5) { const u = UPGRADES.filter(u => s.up[u.id] < u.max).sort((a, b) => s.upCost(a) - s.upCost(b))[0]; const np = s.openPads()[0]; if (u && s.upCost(u) < (np ? s.padCost(np) * .6 : 1e12)) s.upgrade(u.id); }
  for (const e of s.ev) if (e.k == 'build') log.push((s.t / 60).toFixed(1) + ':' + e.id);
  s.ev.length = 0;
  // değişmezler
  if (i % 30 == 0) inwall = 0;
  if (!isFinite(s.money) || s.money < -.01 || !isFinite(p.x) || !isFinite(p.z)) throw Error('NaN/negatif ' + s.money);
  for (const k in s.stock) if (s.stock[k] < 0 || s.stock[k] > STOCK_CAP) throw Error('stok');
  if (p.bag.length > s.capacity) throw Error('kapasite');
  for (const q of s.obs) if (p.x > q[0] + .05 && p.x < q[2] - .05 && p.z > q[1] + .05 && p.z < q[3] - .05) { if (++inwall > 3) throw Error('duvar içinde ' + p.x + ',' + p.z + ' ' + q); }
  if (s.cust.length > 60) throw Error('müşteri birikti');
  for (const e of [...s.staff, ...s.cust]) if (!isFinite(e.x) || !isFinite(e.a)) throw Error('nan npc');
  if (s.served > lastN) { lastN = s.served; lastServe = s.t; } maxGap = Math.max(maxGap, s.t - lastServe); if (Math.abs(s.t-lastServe-60)<dt/2) console.log('BOŞ60', (i/1800).toFixed(1), s.step,[...s.own].length, JSON.stringify({st:s.stock,sp:s.spits.map(x=>[x.tray,x.swap]),w:s.wraps.map(w=>[w.in,w.out]),q:s.queue.map(c=>[c.x.toFixed(1),c.z.toFixed(1),c.need,c.path.length]),bag:p.bag,cap:s.capacity,pl:[p.x.toFixed(1),p.z.toFixed(1),p.zone,p.pad?.id],goal,path:path.length,staff:s.staff.map(e=>[e.id,e.st,e.bag.length,e.job?.src,e.dst])}));
  if ((saveT += dt) > 400) { saveT = 0; const j = JSON.parse(JSON.stringify(s.save())); s = new Sim(j, rng); goal = null; path = []; lastServe = 0; lastN = s.served; }
  if (s.complete) { log.push((i / 1800).toFixed(1) + ' ŞUBE'); s = new Sim(s.nextBranch(), rng); goal = null; path = []; lastServe = 0; lastN = s.served; }
}
console.log(log.join(' ')); console.log({ served: s.served, lost: s.lost, best: s.best, maxGap: maxGap.toFixed(1), rate: s.rate.toFixed(1), stuck, branch: s.branch, up: s.up, money: s.money | 0 });
