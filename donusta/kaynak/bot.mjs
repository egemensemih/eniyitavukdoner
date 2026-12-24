// Dükkânı baştan sona otomatik oynar, kuralların bozulup bozulmadığını denetler ve süreyi ölçer.
import { build } from 'esbuild';
await build({ stdin: { contents: "export * from './src/modes.js';export * from './src/sim.js';export {Bot} from './src/bot.js'", resolveDir: '.' }, bundle: true, format: 'esm', outfile: '/tmp/m/b' + process.pid + '.mjs', logLevel: 'error' });
const { Sim, Bot, rngOf, UPGRADES, STOCK_CAP, BRANCHES } = await import('/tmp/m/b' + process.pid + '.mjs');
const seed = +process.argv[2] || 1, mins = +process.argv[3] || 70, dt = 1 / 30, rng = rngOf(seed); let s = new Sim(null, rng), b = new Bot(s, rng), t0 = 0, sv = 0, gap = 0, last = 0, ln = 0, inw = 0, stuck = 0, out = [];
const sw = n => { stuck += b.stuck; s = n; b = new Bot(s, rng); last = 0; ln = s.served; };
for (let i = 0; i < mins * 1800; i++) {
  b.act(dt); s.update(dt); s.ev.length = 0; const p = s.player; if (s.mission?.done) s.claim(); const h = s.pendingHire(); if (h) s.hire(h.id, s.candidates()[(rng() * 3) | 0]);
  if (i % 60 === 0 && s.step >= 5) { const u = UPGRADES.filter(u => s.up[u.id] < u.max).sort((a, c) => s.upCost(a) - s.upCost(c))[0], np = s.openPads()[0]; if (u && s.upCost(u) < (np ? s.padCost(np) * .6 : 1e15)) s.upgrade(u.id); }
  const E = m => { throw Error(m + ' @' + (i / 1800).toFixed(1)); }; if (!isFinite(s.money) || s.money < -.01 || !isFinite(p.x)) E('sayı'); for (const k in s.stock) if (s.stock[k] < 0 || s.stock[k] > STOCK_CAP) E('stok ' + k); if (p.bag.length > s.capacity) E('tepsi'); if (s.cust.length > 70) E('birikme');
  if (i % 30 === 0) inw = 0; for (const q of s.obs) if (p.x > q[0] + .05 && p.x < q[2] - .05 && p.z > q[1] + .05 && p.z < q[3] - .05 && ++inw > 3) E('duvar'); for (const e of [...s.staff, ...s.cust]) if (!isFinite(e.x + e.z + e.a)) E('npc');
  for (const q of s.queue) if (q.st !== 'queue') E('kuyruk'); if (new Set(s.queue).size !== s.queue.length) E('çift');
  if (s.served > ln) { ln = s.served; last = s.t; } gap = Math.max(gap, s.t - last); if ((sv += dt) > 400) { sv = 0; sw(new Sim(JSON.parse(JSON.stringify(s.save())), rng)); }
  if (s.complete) { out.push(BRANCHES[s.place].name + ' ' + ((i / 1800) - t0).toFixed(0) + 'dk'); t0 = i / 1800; sw(new Sim(s.nextBranch(), rng)); }
}
console.log(out.join(', '), '| servis', s.served, 'kaçan', s.lost, 'en uzun boşluk', gap.toFixed(0) + 'sn', 'takılma', stuck + b.stuck, 'müdavim', JSON.stringify(s.reg), 'bonus', s.regBonus.toFixed(2));
