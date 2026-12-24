// Oyuncu hiçbir şey yapmadan dururken ekip ne kadar iş çıkarıyor?
import { Sim } from './src/sim.js';
const T = (ad, own) => { const crew = {}; own.forEach(k => { if (/cash|carv|wrapper|runner/.test(k)) crew[k] = { n: 'A', g: 'e', t: 'guler', l: 0 }; });
  const s = new Sim({ v: 1, own, crew, step: 5, money: 0 }); s.player.x = 0; s.player.z = 6; const b = s.served; let c = 0, w = 0; for (let i = 0; i < 180 * 60; i++) { s.update(1 / 60); for (const e of s.ev) { if (e.k === 'cut') c++; if (e.k === 'wrap') w++; } s.ev.length = 0; }
  console.log(ad.padEnd(34), 'kesilen', c, 'sarılan', w, 'kasada', s.stock.durum, 'servis', s.served - b, 'kaçan', s.lost); };
T('sadece usta', ['t0', 't1', 'carver0']); T('usta + dürümcü', ['t0', 't1', 'carver0', 'wrapper0']); T('usta + dürümcü + kasiyer', ['t0', 't1', 'cashier', 'carver0', 'wrapper0']); T('+ çırak', ['t0', 't1', 'cashier', 'carver0', 'wrapper0', 'runner0']);
T('iki ocak iki tezgâh', ['t0', 't1', 'cashier', 'carver0', 'wrapper0', 'spit1', 'carver1', 'wrap1', 'wrapper1', 'runner0']);
