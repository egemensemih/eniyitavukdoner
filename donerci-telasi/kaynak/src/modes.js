// Dönerci Telaşı — meydan okumalar, müdavimler, kıyafetler. Kurallar burada, uygulaması sim.js içinde.
import { Sim } from './sim.js';
import { Bot } from './bot.js';
import TARGET from './hedef.json';

export function rngOf(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const BASE = ['t0', 't1'], ICE = [...BASE, 'fridge', 't2'], ALL = [...ICE, 'fryer', 't3'], BIG = [...ALL, 'spit1', 'wrap1'];
export const METRIC = {
  serve: { t: 'Servis', d: n => `Süre bitmeden ${n} müşteriye servis yap` },
  earn: { t: 'Kazanç', d: n => `Süre bitmeden ${n.toLocaleString('tr-TR')} ₺ kazan` },
  combo: { t: 'En uzun seri', d: n => `Hiç bekletmeden art arda ${n} müşteri uğurla` },
  gold: { t: 'Altın dilim', d: n => `Döner nar gibiyken ${n} dilim kes` },
  paket: { t: 'Paket', d: n => `Kuryelere ${n} sipariş yetiştir` },
  dayan: { t: 'Servis', d: n => `Üç müşteri kaçırmadan ${n} servis yap` },
};
export const KUSAK = [
  { ad: 'Çırak', yildiz: 0, look: 0, own: BASE, up: { hiz: 1, tepsi: 1, ates: 1, el: 1 }, every: 5.2, pat: 30 },
  { ad: 'Kalfa', yildiz: 9, look: 1, own: ICE, up: { hiz: 2, tepsi: 2, ates: 2, el: 2 }, every: 4.6, pat: 27 },
  { ad: 'Usta', yildiz: 22, look: 2, own: ALL, up: { hiz: 3, tepsi: 3, ates: 3, el: 3 }, every: 4.2, pat: 25, buyuk: .3 },
  { ad: 'Başusta', yildiz: 36, look: 3, own: BIG, up: { hiz: 4, tepsi: 5, ates: 4, el: 4 }, every: 3.6, pat: 22, buyuk: .4 },
  { ad: 'Efsane', yildiz: 52, look: 5, own: BIG, up: { hiz: 5, tepsi: 6, ates: 5, el: 5 }, every: 3, pat: 19, buyuk: .5 },
];
const ADLAR = [
  ['İlk sıcak servis', 'Kasaya bereket', 'Bekleyen yok', 'Nar gibi', 'Kurye kapıda', 'Çıraklık sınavı'],
  ['Ayran molası', 'Kordon mesaisi', 'Güler yüz', 'Kızarmış kenar', 'Sahile paket', 'Kalfalık sınavı'],
  ['Gece vardiyası', 'Büyük siparişler', 'Saat gibi', 'Harlı ocak', 'Üst kata iki dürüm', 'Ustalık sınavı'],
  ['Kafile geldi', 'İki ocak bir usta', 'Göz kırpmadan', 'Çift ateş', 'Balona yetişen paket', 'Başustalık sınavı'],
  ['Devre arası', 'Şampiyonluk kasası', 'Kusursuz', 'Alev alev', 'Tribüne servis', 'Efsane sınavı'],
];
const TUR = ['serve', 'earn', 'combo', 'gold', 'paket', 'dayan'];
export const LEVELS = KUSAK.flatMap((k, b) => TUR.map((m, i) => {
  const r = { id: b * 6 + i, ad: ADLAR[b][i], k: m, kusak: b, look: k.look, own: [...k.own], up: k.up, every: k.every, pat: k.pat, buyuk: k.buyuk || 0, dur: 120, seed: 1000 + b * 6 + i, ekip: [] };
  if (m === 'earn') { r.dur = 150; r.buyuk += .25; }
  if (m === 'combo') { r.dur = 150; r.ekip = ['cashier']; r.every *= .9; }
  if (m === 'gold') { r.dur = 90; r.altin = 1; r.ekip = ['cashier']; r.every *= 1.3; }
  if (m === 'paket') { r.dur = 150; r.own.push('paket'); r.kurye = 1; r.every = 0; }
  if (m === 'dayan') { r.pat *= 1.15; r.dur = 0; r.can = 3; r.ekip = ['cashier']; r.every *= .95; }
  return r;
}));

export const ETKI = [
  { ad: 'Aceleci müşteriler', d: 'Kimse uzun beklemez', f: r => { r.pat *= .7; } },
  { ad: 'Aç gelenler', d: 'Herkes çift dürüm ister', f: r => { r.buyuk = 1; } },
  { ad: 'Küçük tepsi', d: 'Bir seferde üç ürün taşırsın', f: r => { r.tepsi = 3; } },
  { ad: 'Harlı ocak', d: 'Döner sık sık nar gibi kızarır', f: r => { r.altin = 1; } },
  { ad: 'Kalabalık sokak', d: 'Müşteri akını hiç kesilmez', f: r => { r.every *= .7; } },
  { ad: 'Çırak yanında', d: 'Bir çırak sana yardım eder', f: r => { r.ekip.push('runner0'); r.every *= .8; } },
  { ad: 'Usta izinde', d: 'Kasiyer var, gerisi sende', f: r => { r.ekip.push('cashier'); r.every *= .85; } },
  { ad: 'Kuryeler yolda', d: 'Paket siparişleri art arda gelir', f: r => { r.own.push('paket'); r.kurye = 1; } },
  { ad: 'Hafif ayak', d: 'Çok daha hızlı yürürsün', f: r => { r.up = { ...r.up, hiz: 6 }; r.every *= .85; } },
];
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function daily(key = dayKey()) {
  let h = 2166136261; for (const c of 'dön' + key) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const R = rngOf(h); R();
  const k = ['serve', 'earn', 'serve', 'combo', 'earn'][(R() * 5) | 0], r = { id: 'gun', gun: key, ad: 'Günün turu', k, look: (R() * 6) | 0, own: [...(R() < .5 ? ALL : BIG)], up: { hiz: 3, tepsi: 3, ates: 3, el: 3 }, every: 4, pat: 26, buyuk: .3, dur: 180, seed: h >>> 0, ekip: k === 'combo' ? ['cashier'] : [], etki: [] };
  const a = (R() * ETKI.length) | 0, b = (a + 1 + ((R() * (ETKI.length - 1)) | 0)) % ETKI.length; for (const i of [a, b]) { ETKI[i].f(r); r.etki.push(i); } r.ekip = [...new Set(r.ekip)]; return r;
}
export const ENDLESS = { id: 'dayan', ad: 'Dayan Usta', k: 'dayan', look: 0, own: ALL, up: { hiz: 3, tepsi: 4, ates: 3, el: 3 }, every: 4.4, pat: 26, buyuk: .25, dur: 0, can: 3, ekip: ['cashier'], rampa: 1 };
export const DAYAN_ESIK = [20, 40, 70];

// Yıldız eşikleri otomatik oyuncunun sonucundan çıkar: 1 yıldız rahat, 3 yıldız iyi oyun ister.
export const stars3 = (k, n) => { const q = k === 'dayan' ? [.35, .6, .85] : [.5, .72, .9], a = q.map(x => Math.max(1, Math.round(n * x))); if (k === 'earn') return a.map(x => Math.round(x / 10) * 10); if (a[1] <= a[0]) a[1] = a[0] + 1; if (a[2] <= a[1]) a[2] = a[1] + 1; return a; };
export function measure(r, tries = 3) { const v = []; for (let t = 0; t < tries; t++) { const s = new Sim(null, rngOf(r.seed + t * 7919), r), b = new Bot(s, rngOf(99 + t)); for (let i = 0; i < 30 * 900 && !s.over; i++) { b.act(1 / 30); s.update(1 / 30); s.ev.length = 0; } v.push(s.score); } return v.sort((a, b) => a - b)[v.length >> 1]; }
export const target = r => r.id === 'dayan' ? DAYAN_ESIK : typeof r.id === 'number' ? stars3(r.k, TARGET[r.id]) : r.esik || (r.esik = stars3(r.k, measure(r, 1)));
export const starOf = (r, n) => target(r).filter(x => n >= x).length;

export const REG_LV = [1, 5, 15, 35, 75];
export const regLevel = n => REG_LV.filter(x => n >= x).length;
export const REG = [
  { k: 'klasik', ad: 'Klasik', renk: '#F0B56D', o: { durum: 1, ayran: 1 }, p: 40, x: 1.6, t: 'Bir dürüm, bir ayran. Hiç değişmez.' },
  { k: 'minimalist', ad: 'Minimalist', renk: '#FFF5DF', o: { durum: 1 }, p: 18, x: 2.4, t: 'Tek dürüm ister, beklemeyi sevmez.' },
  { k: 'sossuz', ad: 'Sossuz', renk: '#8AE885', o: { durum: 2 }, p: 30, x: 1.8, t: 'İki dürüm, yanında hiçbir şey yok.' },
  { k: 'aci-sever', ad: 'Acı Sever', renk: '#FF9C9C', o: { durum: 1, ayran: 3 }, p: 28, x: 2, t: 'Acıyı bol yer, üç ayranla söndürür.' },
  { k: 'kitir', ad: 'Kıtır Kıtır', renk: '#F8DE22', o: { durum: 1, patates: 2 }, p: 28, x: 2, t: 'Çıtır olsun yeter. İki patates ister.' },
  { k: 'sos-canavari', ad: 'Sos Canavarı', renk: '#CE72C0', o: { durum: 2, patates: 2 }, p: 30, x: 2, t: 'Her şeyi sosa banar, patates şart.' },
  { k: 'bol-malzemeli', ad: 'Bol Malzemeli', renk: '#BBD65D', o: { durum: 3, patates: 2, ayran: 2 }, p: 44, x: 2, t: 'Ne varsa ister. Tepsi tepsi taşı.' },
  { k: 'almanci', ad: 'Almancı', renk: '#F4BD4F', o: { durum: 4 }, p: 40, x: 2, t: 'Dört dürüm alır, akrabalara götürür.' },
  { k: 'ates', ad: 'Ateşten Korkmayan', renk: '#FF7628', o: { durum: 2, ayran: 1 }, p: 15, x: 3.2, t: 'Çok aceleci. Yetişirsen hesabı uçurur.' },
  { k: 'yeni-nesil', ad: 'Yeni Nesil', renk: '#91DDCF', o: null, p: 32, x: 2.2, t: 'Ne isteyeceği hiç belli olmaz.' },
];

const top = m => Object.values(m.yildiz || {}).reduce((a, b) => a + b, 0);
export const totalStars = top;
const met = s => Object.keys(s.reg).length, max5 = s => Object.values(s.reg).filter(n => n >= 75).length;
export const OUTFITS = [
  { id: 'klasik', ad: 'Klasik usta', s: '', ok: () => [1, 1] },
  { id: 'turuncu', ad: 'Turuncu önlük', s: '10 yıldız topla', ok: m => [top(m), 10], l: { apron: '#ff6a1a', apron2: '#fff', scarf: '#2742c4' } },
  { id: 'kasket', ad: 'Mahalle kasketi', s: 'İlk şubeni aç', ok: (m, s) => [s.branch, 1], l: { hat: 'kasket', cap: '#6d6250', top: '#e9e2d0', apron: '#8a4b2a' } },
  { id: 'sari', ad: 'Sarı fırtına', s: '7 gün günün turunu oyna', ok: m => [m.gunSay || 0, 7], l: { top: '#ffd21f', apron: '#14275a', scarf: '#e2412e' } },
  { id: 'defter', ad: 'Müdavim dostu', s: '10 müdavimle de tanış', ok: (m, s) => [met(s), 10], l: { top: '#8AE885', apron: '#7d3fd1', apron2: '#fff', scarf: '#ffd21f' } },
  { id: 'kis', ad: 'Kış ustası', s: '25 yıldız topla', ok: m => [top(m), 25], l: { hat: 'beanie', cap: '#e2412e', top: '#e2412e', apron: '#fff', apron2: '#e2412e', scarf: '#fff' } },
  { id: 'demir', ad: 'Demir usta', s: 'Dayan Usta modunda 50 servis yap', ok: m => [m.dayan || 0, 50], l: { top: '#59617c', apron: '#23263a', apron2: '#ff6a1a', scarf: '#ff6a1a', band: '#23263a' } },
  { id: 'gezgin', ad: 'Gezgin usta', s: 'Kapadokya şubesine ulaş', ok: (m, s) => [s.branch, 3], l: { hat: 'cap', cap: '#c9782f', top: '#fff3dc', apron: '#c9782f', apron2: '#fff' } },
  { id: 'kurye', ad: 'Hızlı kurye', s: '45 yıldız topla', ok: m => [top(m), 45], l: { hat: 'helmet', cap: '#2742c4', top: '#2742c4', apron: '#ffd21f', apron2: '#2742c4' } },
  { id: 'gece', ad: 'Gece ustası', s: '30 gün günün turunu oyna', ok: m => [m.gunSay || 0, 30], l: { top: '#2b2350', apron: '#7d3fd1', scarf: '#91DDCF', band: '#7d3fd1' } },
  { id: 'taraftar', ad: 'Tribün ustası', s: 'Stadyum şubesine ulaş', ok: (m, s) => [s.branch, 5], l: { hat: 'beanie', cap: '#14275a', cap2: '#ffd21f', top: '#14275a', stripe: '#ffd21f', apron: '#ffd21f', apron2: '#14275a' } },
  { id: 'kalp', ad: 'Beş kalp', s: 'Bir müdavimi beş kalbe çıkar', ok: (m, s) => [Math.max(0, ...Object.values(s.reg)), 75], l: { top: '#ffd9e1', apron: '#ff4d6d', apron2: '#fff', scarf: '#fff', band: '#ff4d6d' } },
  { id: 'altin', ad: 'Altın usta', s: '75 yıldız topla', ok: m => [top(m), 75], l: { top: '#fff3c4', apron: '#e0a100', apron2: '#fff', scarf: '#e0a100', band: '#e0a100', bottom: '#5a3d00' } },
  { id: 'kral', ad: 'Dönerin kralı', s: '90 yıldızın hepsini topla', ok: m => [top(m), 90], l: { hat: 'crown', hs: 'side', top: '#7d3fd1', apron: '#ffd21f', apron2: '#7d3fd1', scarf: '#ffd21f' } },
];
