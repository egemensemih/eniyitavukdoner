// Otomatik oyuncu: denge ölçümü, yıldız eşikleri ve hata taraması için.
import { L } from './sim.js';
export class Bot {
  constructor(s, rng) { this.s = s; this.r = rng; this.goal = null; this.path = []; this.stuck = 0; }
  need() { // önümüzdeki siparişler için eksik olanlar
    const s = this.s, n = { durum: 0, patates: 0, ayran: 0 }; s.queue.slice(0, 4).forEach(c => { for (const t in c.need) n[t] += c.need[t]; }); for (const t in n) n[t] -= (s.rules?.k === 'paket' ? 0 : s.stock[t]) + s.player.bag.filter(b => b === t).length;
    const P = s.paket; if (P.on) for (const t in P.need) n[t] += P.need[t]; if (s.rules?.k !== 'paket') n.durum += 2; else if (!P.on) n.durum += 2; if (s.has('fryer')) n.patates += 1; if (s.has('fridge')) n.ayran += 1; return n;
  }
  pick() {
    const s = this.s, p = s.player, cap = s.capacity, W = i => L.wraps[i].zone, d = z => Math.hypot(p.x - z[0], p.z - z[1]), go = (z, why) => ({ z, why });
    const t = s.target(); if (s.step < 5 && t) return go(t, 'ders');
    const g = s.spits.find(q => q.gold > .8 && (q.i === 0 || s.has('spit1'))); if (g && s.rules?.k === 'gold' && p.bag.length < cap) return go(L.spits[g.i].zone, 'altin');
    if (p.bag.includes('et')) { const i = s.has('wrap1') && s.wraps[1].in < s.wraps[0].in ? 1 : 0; return go(W(i), 'sar'); }
    const P = s.paket, sell = p.bag.length; if (P.on && P.ready && sell && Object.keys(P.need).some(k => P.need[k] > 0 && p.bag.includes(k)) && (sell >= Math.min(cap, 3) || P.t < 25)) return go(L.paket.zone, 'paket');
    if (P.on && s.rules?.k === 'paket' && sell >= cap) return go(Object.keys(P.need).some(k => P.need[k] > 0 && p.bag.includes(k)) ? L.paket.zone : L.kasa.zone, 'paket'); const head = s.queue[0], lack = head && Object.keys(head.need).some(k => head.need[k] > s.stock[k]);
    if (sell >= cap || (sell && lack && Object.keys(head.need).some(k => head.need[k] > s.stock[k] && p.bag.includes(k)))) return go(L.kasa.zone, 'birak');
    if (!s.has('cashier') && head && !head.path.length && !lack) return go(L.kasa.zone, 'kasa');
    if (t) return go(t, 'al'); if (s.cash > 60 * s.mult && !s.rules) return go(L.cash.zone, 'para');
    if (g && p.bag.length < cap) return go(L.spits[g.i].zone, 'altin');
    const n = this.need(), o = []; if (n.ayran > 0 && s.fridge.tray > 0) o.push([n.ayran * 1.1, L.fridge.zone, 'ayran']); if (n.patates > 0 && s.fryer.tray > 0) o.push([n.patates * 1.1, L.fryer.zone, 'patates']);
    if (n.durum > 0) { const w = s.wraps.filter(w => w.i === 0 || s.has('wrap1')).sort((a, b) => b.out + b.in - a.out - a.in)[0]; if (w.out + w.in > 0) o.push([n.durum * 1.4 + 1, W(w.i), 'sar']); else { const q = s.spits.filter(q => q.i === 0 || s.has('spit1')).sort((a, b) => b.tray - a.tray)[0]; o.push([n.durum * 1.4, L.spits[q.i].zone, 'kes']); } }
    for (const tb of s.tables) if (tb.own && tb.seats.some(x => x.dirty)) o.push([.9, [tb.x, tb.z + .78], 'masa']); if (sell) o.push([1, L.kasa.zone, 'birak']); if (s.cash > 0 && !s.rules) o.push([.8, L.cash.zone, 'para']);
    o.sort((a, b) => b[0] - d(b[1]) * .15 - (a[0] - d(a[1]) * .15)); return o[0] ? go(o[0][1], o[0][2]) : go(L.kasa.zone, 'bekle');
  }
  done() { // bulunduğu yerde işi bitti mi?
    const s = this.s, p = s.player, w = this.goal.why, t = this.t, cap = s.capacity, full = p.bag.length >= cap, z = p.zone; if (t > 7) return true; if (t < .25) return false;
    if (w === 'kes') return full || p.bag.length >= Math.min(cap, 5); if (w === 'altin') return full || !s.spits.some(q => q.gold > 0);
    if (w === 'sar') { const q = s.wraps[z === 'wrap1' ? 1 : 0]; return !p.bag.includes('et') && (full || (q.in === 0 && q.out === 0) || (p.bag.length >= 3 && this.need().durum <= 0)) || t > 5; }
    if (w === 'ayran' || w === 'patates') { const q = w === 'ayran' ? s.fridge : s.fryer; return full || q.tray === 0 || this.need()[w] <= -1; }
    if (w === 'kasa') { const c = s.queue[0]; return !c || c.path.length > 0 || Object.keys(c.need).some(k => c.need[k] > s.stock[k]); } if (w === 'birak') return !p.bag.length || t > 1.5; if (w === 'al') return !p.pad; if (w === 'masa') return t > .55; if (w === 'ders') return t > 2.2; return t > .4;
  }
  act(dt) {
    const s = this.s, p = s.player; if (!this.goal) { this.goal = this.pick(); this.path = s.path(p.x, p.z, ...this.goal.z); this.t = 0; this.w = 0; this.lag = .12 + this.r() * .2; }
    if (this.lag > 0) { this.lag -= dt; s.input = { x: 0, z: 0 }; return; }
    while (this.path.length && Math.hypot(this.path[0][0] - p.x, this.path[0][1] - p.z) < .22) this.path.shift();
    if (this.path.length) { const [x, z] = this.path[0], d = Math.hypot(x - p.x, z - p.z); s.input = { x: (x - p.x) / d, z: (z - p.z) / d }; if ((this.w += dt) > 7) { this.stuck++; this.goal = null; } }
    else { s.input = { x: 0, z: 0 }; this.t += dt; if (this.done()) this.goal = null; }
  }
}
