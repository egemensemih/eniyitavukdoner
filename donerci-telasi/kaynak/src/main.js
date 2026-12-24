import { Sim, UPGRADES, BRANCHES, TRAITS, PADS } from './sim.js';
import { View, short } from './view.js';
import { staffLook, USTA } from './models.js';
import { LEVELS, KUSAK, METRIC, ETKI, ENDLESS, REG, REG_LV, regLevel, OUTFITS, daily, dayKey, target, starOf, totalStars, rngOf } from './modes.js';
import { Bot } from './bot.js';
import { Sound } from './audio.js';
import { iconURL } from './icons.js';

const $ = s => document.querySelector(s), KEY = 'donerci-telasi-kayit-1', CFG = 'donerci-telasi-ayar-1';
// eski adla tutulan kayıtlar bir kez yeni ada taşınır
try { for (const k of ['kayit', 'ayar', 'meta']) { const e = `donusta-${k}-1`, y = `donerci-telasi-${k}-1`, v = localStorage.getItem(e); if (v !== null) { if (localStorage.getItem(y) === null) localStorage.setItem(y, v); localStorage.removeItem(e); } } } catch {}
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { const j = JSON.stringify(v); localStorage.setItem(k, j); window.__yerel?.yaz(k, j); return true; } catch { return false; } };
const META = 'donerci-telasi-meta-1', meta = Object.assign({ yildiz: {}, rekor: {}, dayan: 0, gun: null, gunSay: 0, kiyafet: 'klasik', gordu: ['klasik'] }, read(META)), saveMeta = () => write(META, meta);
if (!Array.isArray(meta.gordu) || typeof meta.yildiz !== 'object') Object.assign(meta, { gordu: ['klasik'], yildiz: {} });
const stick = {}; for (const g of REG) { const i = new Image(); i.src = `m/${g.k}.webp`; i.onload = () => stick[g.k] = i; }
const outfit = () => OUTFITS.find(o => o.id === meta.kiyafet) || OUTFITS[0];
const cfg = Object.assign({ ses: true, muzik: true, titresim: true, grafik: 'auto', ad: '' }, read(CFG));
if (cfg.ad === 'Dön Usta') cfg.ad = '';
let data = read(KEY); if (data && (data.v !== 1 || !Array.isArray(data.own))) data = null;
const snd = new Sound(); snd.on = cfg.ses; snd.mus = cfg.muzik;
let career = null, ch = null, count = 0;   // meydan okuma sürerken dükkân 'career' içinde bekler
let sim = new Sim(data), playing = false, paused = false, sheet = null;

function hap(k = 'LIGHT') { if (!cfg.titresim) return; const H = window.Capacitor?.Plugins?.Haptics; if (H) { H.impact({ style: k }).catch(() => {}); return; } if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(k === 'LIGHT' ? 8 : k === 'MEDIUM' ? 18 : 35); }

// yükselen yazılar
const floats = { l: [], pool: [], add(t, x, y, z, c) { if (this.l.length > 14) return; const e = this.pool.pop() || document.createElement('div'); e.className = 'fl ' + c; e.textContent = t; $('#floats').append(e); this.l.push({ e, x, y, z, t: 0 }); }, clear() { for (const f of this.l) { f.e.remove(); this.pool.push(f.e); } this.l = []; }, up(dt, v) { this.l = this.l.filter(f => { f.t += dt; if (f.t > 1.1) { f.e.remove(); this.pool.push(f.e); return false; } const [x, y] = v.project(f.x, f.y + f.t * .9, f.z), k = Math.min(1, f.t * 7); f.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${(k * (1 + .25 * Math.sin(k * 3.14))).toFixed(2)})`; f.e.style.opacity = f.t > .8 ? (1.1 - f.t) / .3 : 1; return true; }); } };
const view = new View($('#c'), sim, { floats, name: () => cfg.ad || 'Dönerci', outfit: () => [outfit().id, outfit().l], sticker: k => stick[k] }); view.over = true; view.zoom = 1;
let q = cfg.grafik === 'auto' ? 2 : +cfg.grafik; view.quality(q);

// --- kontroller
const joy = { id: null, x0: 0, y0: 0, x: 0, y: 0 }, keys = {}, touches = new Map(); let pinch = 0;
const cv = $('#c'), J = $('#joy'), K = $('#joy i'), RAD = 52;
cv.addEventListener('pointerdown', e => { snd.start(); if (!playing || paused) return; touches.set(e.pointerId, [e.clientX, e.clientY]); if (touches.size === 2) { const a = [...touches.values()]; pinch = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); endJoy(); return; } if (joy.id !== null) return; joy.id = e.pointerId; joy.x0 = e.clientX; joy.y0 = e.clientY; joy.x = joy.y = 0; try { cv.setPointerCapture(e.pointerId); } catch {} J.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; K.style.transform = ''; J.classList.add('on'); $('#hint').classList.remove('on'); });
cv.addEventListener('pointermove', e => { if (touches.has(e.pointerId)) touches.set(e.pointerId, [e.clientX, e.clientY]); if (touches.size === 2) { const a = [...touches.values()], d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); if (pinch > 0 && d > 0) setZoom(view.zoom * pinch / d); pinch = d; return; } if (e.pointerId !== joy.id) return; let dx = e.clientX - joy.x0, dy = e.clientY - joy.y0; const d = Math.hypot(dx, dy); if (d > RAD) { joy.x0 += dx * (1 - RAD / d); joy.y0 += dy * (1 - RAD / d); dx *= RAD / d; dy *= RAD / d; J.style.transform = `translate(${joy.x0}px,${joy.y0}px)`; } joy.x = dx / RAD; joy.y = dy / RAD; if (Math.hypot(joy.x, joy.y) < .12) joy.x = joy.y = 0; K.style.transform = `translate(${dx}px,${dy}px)`; });
function endJoy() { joy.id = null; joy.x = joy.y = 0; J.classList.remove('on'); }
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, e => { touches.delete(e.pointerId); if (e.pointerId === joy.id) endJoy(); });
const setZoom = z => view.zoom = Math.max(.65, Math.min(1.35, z));
addEventListener('wheel', e => { if (playing && !sheet) setZoom(view.zoom * Math.exp(e.deltaY * .0012)); }, { passive: true });
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; keys[e.code] = 1; if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); if (e.repeat) return; if (e.code === 'Escape' && playing) ['hire', 'donus', 'sonuc'].includes(sheet) ? 0 : sheet ? close() : open('ayar'); if (e.code === 'KeyU' && playing && !sheet && !ch && sim.step >= 5) open('gelistir'); $('#hint').classList.remove('on'); });
addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; touches.clear(); endJoy(); });
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => e.preventDefault());
function input() { const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), z = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0); if (x || z) { const l = Math.hypot(x, z); sim.input = { x: x / l, z: z / l }; } else sim.input = { x: joy.x, z: joy.y }; }
addEventListener('resize', () => view.resize()); addEventListener('orientationchange', () => setTimeout(() => view.resize(), 250));

// --- üst bilgi
const set = (el, t) => { if (el._t !== t) { el._t = t; el.textContent = t; } }, cls = (el, c, on) => { if (el['_' + c] !== on) { el['_' + c] = on; el.classList.toggle(c, on); } };
const E = { para: $('#para b'), seri: $('#seri'), seriN: $('#seri b'), gorev: $('#gorev'), gT: $('#gorev .t'), gB: $('#gorev .bar i'), gN: $('#gorev .n'), gel: $('#bGel'), paket: $('#paket'), pT: $('#paket b'), sube: $('#bSube'), oyna: $('#bOyna'), yon: $('#yon'), sure: $('#sure b'), can: $('#can'), em: $('#gorev .bar em') }; let shown = sim.money;
const STEP = ['Döner ocağına git, eti kes', 'Eti tezgâha götür, dürümü sar', 'Dürümü kasaya bırak', 'Kasadaki parayı topla', 'Para biriktir, ilk masanı aç'];
const MIS = { serve: n => `${n} müşteriye servis yap`, combo: n => `Art arda ${n} müşteriyi bekletme`, clean: n => `${n} masa temizle`, gold: n => `Nar gibi dönerden ${n} dilim kes`, paket: n => `${n} paket siparişi yetiştir` };
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function hudCh() {
  const R = ch.r, T = ch.t, n = sim.score, st = T.filter(x => n >= x).length; set(E.gT, `${METRIC[R.k].t} ${R.k === 'earn' ? short(n) + ' ₺' : n}`); set(E.gN, '★'.repeat(st) + '☆'.repeat(3 - st)); E.gB.style.transform = `scaleX(${Math.min(1, n / T[2])})`; cls(E.gorev, 'done', false);
  if (ch.em !== T) { ch.em = T; E.em.innerHTML = T.slice(0, 2).map(x => `<s style="left:${x / T[2] * 100}%"></s>`).join(''); }
  if (st > ch.st) { ch.st = st; snd.play('win'); hap('MEDIUM'); toast(['', 'İlk yıldız', 'İkinci yıldız', 'Üç yıldız'][st], st === 3 ? 'Usta işi. Daha da yükseğe çıkabilirsin' : 'Sıradaki: ' + short(T[st]), 'sari'); }
  set(E.sure, R.dur ? mmss(Math.ceil(sim.left)) : mmss(sim.t)); E.can.hidden = !R.can; if (R.can) set(E.can, '♥'.repeat(sim.lives) + '♡'.repeat(R.can - sim.lives)); cls(E.sure.parentNode, 'az', !!R.dur && sim.left < 15);
  if (R.dur && sim.left < 10 && Math.ceil(sim.left) !== ch.sec) { ch.sec = Math.ceil(sim.left); snd.play('tick', 1); }
}
let claimT = 0;
function hud(dt) {
  document.body.classList.toggle('ch', !!ch); const ed = playing && !paused && !count ? view.edge() : null; cls(E.yon, 'on', !!ed); if (ed) E.yon.style.transform = `translate(${ed[0].toFixed(0)}px,${ed[1].toFixed(0)}px) rotate(${ed[2].toFixed(2)}rad)`;
  cls(E.oyna, 'on', !ch && sim.step >= 5); if (ch) { hudCh(); } else if (E.em.firstChild) E.em.innerHTML = '';
  const m = Math.floor(sim.money + .001); shown += (m - shown) * Math.min(1, dt * 14); if (Math.abs(shown - m) < 1) shown = m; set(E.para, short(shown));
  cls(E.seri, 'on', sim.combo >= 3); if (sim.combo >= 3) set(E.seriN, String(sim.combo));
  if (!ch && sim.step < 5) { set(E.gT, STEP[sim.step]); let k = sim.step / 5, n = `${sim.step + 1}/5`; if (sim.step === 4) { const p = PADS[0]; k = Math.min(1, (sim.money + (sim.paid.t0 || 0)) / sim.padCost(p)); } set(E.gN, n); E.gB.style.transform = `scaleX(${k})`; cls(E.gorev, 'done', false); }
  else if (!ch) { const q = sim.mission; if (q) { if (q.done && !paused && playing) { if ((claimT += dt) > 5) { claimT = 0; claim(); return; } } else claimT = 0; set(E.gT, q.done ? 'Görev tamam, ödülünü al' : MIS[q.k](q.goal)); set(E.gN, q.done ? '+' + short(q.prize) : `${q.cur}/${q.goal}`); E.gB.style.transform = `scaleX(${q.cur / q.goal})`; cls(E.gorev, 'done', !!q.done); } }
  const P = sim.paket, on = sim.has('paket') && P.on && P.ready; cls(E.paket, 'on', on); if (on) set(E.pT, Math.ceil(P.t) + ' sn');
  cls(E.gel, 'on', !ch && sim.step >= 5); cls(E.gel, 'hot', UPGRADES.some(u => sim.up[u.id] < u.max && sim.money >= sim.upCost(u))); cls(E.sube, 'on', !ch && sim.complete);
}
let toastT; function toast(a, b = '', c = '', im = '') { const t = $('#toast'); t.className = c + (im ? ' res' : ''); t.innerHTML = (im ? `<img src="m/${im}.webp" alt="">` : '') + '<b></b><span></span>'; t.querySelector('b').textContent = a; t.lastChild.textContent = b; void t.offsetWidth; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

// --- olaylar
const claim = () => { if (sim.mission?.done) { sim.claim(); snd.play('cash'); hap('MEDIUM'); events(); } };
const CONF = ['#ffd21f', '#ff6a1a', '#2742c4', '#ffffff', '#3fb6a8'];
function events() {
  for (const e of sim.ev) switch (e.k) {
    case 'move': view.move(e); if (e.to === 'p') { snd.play('take', sim.player.bag.length); hap(); } else if (e.from === 'p') { snd.play('drop'); hap(); } break;
    case 'cut': { const s = view.eq['spit' + e.i]; if (s) { const x = s.g.position.x - .36; view.burst(x + .25, 1.35, s.g.position.z + .4, e.me ? 5 : 2, e.gold ? ['#ffd21f', '#fff0a0', '#e39a45'] : ['#a8571f', '#dd9a4c', '#e8b06a'], { v: .9, up: 1.6, s: .035 }); } if (e.me) snd.play('cut'); break; }
    case 'wrap': if (e.me) { snd.play('wrap'); hap(); } break;
    case 'swap': break;
    case 'over': endCh(); break;
    case 'regular': { const g = REG.find(x => x.k === e.reg), n = sim.reg[e.reg] || 0; toast(g.ad + ' geldi', n ? g.t : 'İlk ziyareti. ' + g.t, '', e.reg); snd.play('gold'); break; }
    case 'heart': { const g = REG.find(x => x.k === e.reg); toast(g.ad + (e.l === 1 ? ' ile tanıştın' : `, ${e.l}. kalp`), `+${short(e.g)} ₺, tüm kazancın %1 arttı`, 'sari', e.reg); snd.play('win'); hap('HEAVY'); break; }
    case 'pay': view.float('+' + short(e.n) + ' ₺', e.x + .5, 1.5, e.z, e.vip ? 'vip' : ''); view.emoji('heart', e.uid); if (Math.abs(sim.player.x - e.x) < 9) snd.play('pay', e.combo); view.burst(1.75, .4, -2.5, 3, ['#7fce8f', '#d9f3dd'], { v: .7, up: 2 }); if (e.vip) toast('Gurme memnun kaldı', 'Hesabı üç katı ödedi', 'sari'); break;
    case 'collect': if (e.n > 0) { view.float('+' + short(e.n) + ' ₺', e.x, 1.4, e.z, 'big'); snd.play('cash'); hap('MEDIUM'); for (let i = 0; i < Math.min(10, 2 + e.n / 20 / sim.mult); i++) view.fly.push({ type: 'cash', a: [e.x + (Math.random() - .5) * .4, .2, e.z], to: 'p', t: -i * .12, d: .3, k: 'x', spin: 1 }); } break;
    case 'clean': if (e.n) view.float('+' + short(e.n), e.x, 1.2, e.z); if (e.me) { snd.play('clean'); hap(); } view.burst(e.x, .8, e.z, 5, ['#fff', '#bfe6fb'], { v: .9, up: 1.5, s: .035 }); break;
    case 'build': view.syncOwn(); view.burst(e.x, .6, e.z, 34, CONF, { v: 3, up: 5.5, s: .07, l: 1.2 }); snd.play('build'); hap('HEAVY'); view.shake = 1; if (!e.staff) toast(e.name + ' hazır', { fridge: 'Artık ayran da satıyorsun', fryer: 'Patates siparişleri başlıyor', paket: 'Kurye gelince siparişi pencereye götür', garden: 'İki masayla açıldı, yenilerini ekleyebilirsin', spit1: 'Artık iki ocak birden dönüyor' }[e.id] || ''); save(); break;
    case 'hired': snd.play('win'); save(); break;
    case 'refund': view.float('+' + short(e.n) + ' ₺', sim.player.x, 1.8, sim.player.z, 'big'); break;
    case 'gold': toast('Nar gibi kızardı', 'Şimdi kesersen iki kat et alırsın', 'turuncu'); snd.play('gold'); break;
    case 'lost': view.emoji('angry', e.uid); snd.play('lost'); break;
    case 'rush': toast('Öğle arası', 'Kalabalık geliyor, hazır ol', 'turuncu'); snd.play('gold'); document.body.classList.add('rush'); break;
    case 'rushEnd': document.body.classList.remove('rush'); break;
    case 'rider': toast('Paket siparişi', 'Kurye soldaki pencereye geliyor'); snd.play('horn'); break;
    case 'paket': view.float('+' + short(e.n) + ' ₺', -4.3, 1.6, .1, 'big'); snd.play('win'); hap('HEAVY'); view.burst(-4.3, 1, .1, 18, CONF, { v: 2, up: 4 }); break;
    case 'paketLost': toast('Kurye bekleyemedi', 'Bir sonrakine yetişirsin'); break;
    case 'missionDone': snd.play('win'); hap('MEDIUM'); break;
    case 'step': if (e.step >= 5) toast('Dükkân artık senin', 'Yerdeki alanlarda büyüt, Modlar\'dan meydan oku', 'sari'); snd.play('gold'); save(); break;
    case 'complete': toast('Dükkân tamamlandı', 'Yeni şube açabilirsin', 'sari'); snd.play('win'); break;
  }
  sim.ev.length = 0;
}

// --- paneller
function open(n) { sheet = n; paused = true; endJoy(); touches.clear(); draw(); $('#perde').classList.add('on'); snd.play('ui'); }
function close() { sheet = null; paused = false; $('#perde').classList.remove('on'); snd.play('ui'); save(); }
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const UI = { hiz: 'M13 4l-7 9h5l-2 7 8-10h-5z', tepsi: 'M4 15h16M6 15a6 6 0 0112 0M12 6v2M3 19h18', ates: 'M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z', el: 'M5 17L16 6l3 3L8 20zM13 9l3 3', lezzet: 'M12 4l2.4 5 5.6.7-4 3.9 1 5.4-5-2.7L7 19l1-5.4-4-3.9 5.6-.7z', nam: 'M4 10v4h3l7 4V6l-7 4zM17 9a4 4 0 010 6', ekip: 'M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2-5 5-5s5 2 5 5m0-4c1-.7 2-1 3-1 3 0 5 2 5 5' };
function draw() {
  const p = $('#panel'); p.className = sheet; p.replaceChildren(); const head = (t, x = true) => { const h = el('header'); if (BACK[sheet] && !(ch && sheet === 'bolum')) { const g = el('button', 'x geri'); g.setAttribute('aria-label', 'Geri'); g.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'; g.onclick = () => go(BACK[sheet]); h.append(g); } h.append(el('h2', '', t)); if (x) { const b = el('button', 'x'); b.setAttribute('aria-label', 'Kapat'); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.onclick = () => ch?.son ? exitCh() : close(); h.append(b); } p.append(h); };
  drawModes(p, head);
  if (sheet === 'gelistir') {
    head('Geliştir'); const m = el('div', 'kasa'); m.innerHTML = `<img src="${iconURL('cash')}" alt=""><b></b>`; m.lastChild.textContent = short(sim.money); p.append(m); const l = el('div', 'liste');
    for (const u of UPGRADES) { const lv = sim.up[u.id], mx = lv >= u.max, c = sim.upCost(u), r = el('div', 'kart'); r.innerHTML = `<span class="ik"><svg viewBox="0 0 24 24"><path d="${UI[u.id]}"/></svg></span><div class="yz"><b></b><small></small><span class="nok">${Array.from({ length: u.max }, (_, i) => `<i${i < lv ? ' class="d"' : ''}></i>`).join('')}</span></div>`; r.querySelector('b').textContent = u.name; r.querySelector('small').textContent = u.desc; const b = el('button', 'al' + (mx ? ' son' : sim.money < c ? ' yok' : ''), mx ? 'Tam' : short(c) + ' ₺'); b.disabled = mx; b.setAttribute('aria-label', u.name + (mx ? ', son seviye' : ', ' + c + ' lira')); b.onclick = () => { if (sim.upgrade(u.id)) { snd.play('build'); hap('MEDIUM'); events(); const s = l.scrollTop; draw(); $('#panel .liste').scrollTop = s; save(); } else { snd.play('no'); b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); } }; r.append(b); l.append(r); } p.append(l);
  }
  if (sheet === 'hire') {
    const h = sim.pendingHire(); if (!h) return close(); head(h.name + ' seç', false); const role = h.id.replace(/\d$/, ''); p.append(el('p', 'alt', ISI[role])); const l = el('div', 'aday');
    for (const c of (sim._cand = sim._cand || sim.candidates())) { const b = el('button', 'kisi ' + c.t), i = el('img'); i.alt = ''; i.src = view.portrait(staffLook(role, c), role + c.g + c.l); b.append(i, el('b', '', c.n), el('span', 'huy', TRAITS[c.t].name), el('small', '', TRAITS[c.t].desc)); b.onclick = () => { sim._cand = null; sim.hire(h.id, c); toast(c.n + ' işe başladı', TRAITS[c.t].name, 'sari'); close(); }; l.append(b); } p.append(l);
  }
  if (sheet === 'ayar') {
    if (ch) { head('Mola'); p.append(el('p', 'alt', METRIC[ch.r.k].d(ch.t[Math.min(2, ch.st)]) + '.')); const f = el('footer'), a = el('button', 'ana', 'Devam et'), b = el('button', 'iki', 'Baştan başla'), c = el('button', 'sil', 'Bırak, dükkâna dön'); a.onclick = close; b.onclick = () => startCh(ch.r); c.onclick = exitCh; f.append(a, b, c); p.append(f); return; }
    head('Mola'); const l = el('div', 'liste'); const row = (t, n) => { const r = el('label', 'satir'); r.append(el('b', '', t), n); l.append(r); return r; }; const sw = (k, f) => { const i = el('input', 'sw'); i.type = 'checkbox'; i.checked = cfg[k]; i.onchange = () => { cfg[k] = i.checked; f?.(); write(CFG, cfg); snd.play('ui'); }; return i; };
    const ad = el('input', 'ad'); ad.maxLength = 18; ad.value = cfg.ad || 'Dönerci Telaşı'; ad.setAttribute('enterkeyhint', 'done'); ad.onchange = () => { cfg.ad = clean(ad.value); ad.value = cfg.ad; write(CFG, cfg); view.world.sign(cfg.ad); }; ad.onkeydown = e => { if (e.key === 'Enter') ad.blur(); }; row('Dükkân adı', ad);
    row('Ses', sw('ses', () => snd.on = cfg.ses)); row('Müzik', sw('muzik', () => snd.mus = cfg.muzik)); row('Titreşim', sw('titresim'));
    const g = el('select'); for (const [v, t] of [['auto', 'Otomatik'], ['2', 'Yüksek'], ['1', 'Orta'], ['0', 'Düşük']]) { const o = el('option', '', t); o.value = v; g.append(o); } g.value = cfg.grafik; g.onchange = () => { cfg.grafik = g.value; q = g.value === 'auto' ? 2 : +g.value; view.quality(q); write(CFG, cfg); }; row('Görüntü', g);
    const s = el('div', 'ist'); for (const [t, v] of [['Servis', short(sim.served)], ['Toplam kazanç', short(sim.earned) + ' ₺'], ['En uzun seri', String(sim.best)]]) { const d = el('div'); d.append(el('b', '', v), el('small', '', t)); s.append(d); } l.append(s); p.append(l);
    const f = el('footer'), a = el('button', 'ana', 'Devam et'), r = el('button', 'sil', 'Baştan başla'); const ln = el('p', 'linkler'); for (const [t, u] of [['Gizlilik', 'gizlilik'], ['Destek', 'destek']]) { const k = el('a', '', t); k.href = `https://donercitelasi.denedik.co/${u}/`; k.target = '_blank'; k.rel = 'noopener'; ln.append(k); } a.onclick = close; r.onclick = () => { if (r.dataset.ok) { try { localStorage.removeItem(KEY); } catch {} start(new Sim({ reg: sim.reg })); close(); hint(); } else { r.dataset.ok = 1; r.textContent = 'Emin misin? Dükkân sıfırlanır, yıldızların kalır'; } }; f.append(a, r, ln); p.append(f);
  }
  if (sheet === 'branch') {
    const n = BRANCHES[(sim.branch + 1) % BRANCHES.length]; head(n.name + ' seni bekliyor'); p.append(el('p', 'alt', `${n.rule || 'Baştan ama daha büyük kazançla.'} Geliştirmelerin ve müdavimlerin seninle gelir, dükkân sıfırdan kurulur, fiyatlar 2,4 katına çıkar.`)); const f = el('footer'), a = el('button', 'ana', n.name + ' şubesini aç'), r = el('button', 'sil', 'Biraz daha burada kalayım'); a.onclick = () => { start(new Sim(sim.nextBranch())); close(); toast(n.name + ' şubesi', n.rule || 'Hayırlı olsun', 'sari'); snd.play('win'); }; r.onclick = close; f.append(a, r); p.append(f);
  }
  if (sheet === 'donus') {
    head('Hoş geldin', false); p.append(el('p', 'alt', 'Sen yokken ekip dükkânı açık tuttu.')); const b = el('div', 'kasa buyuk'); b.innerHTML = `<img src="${iconURL('cash')}" alt=""><b></b>`; b.lastChild.textContent = '+' + short(away); p.append(b); const f = el('footer'), a = el('button', 'ana', 'Parayı al'); a.onclick = () => { sim.money += away; away = 0; snd.play('cash'); hap('MEDIUM'); close(); }; f.append(a); p.append(f);
  }
}
const ISI = { cashier: 'Kasada durur, siparişleri senin yerine verir.', carver: 'Döneri keser, eti tezgâha kendisi götürür.', wrapper: 'Dürümü sarar, kasaya kendisi götürür.', runner: 'Et, dürüm, patates ve ayranı sürekli taşır.', komi: 'Masaları toplar, bahşişleri sana getirir.', manager: 'Kasadaki parayı senin yerine toplar.' };
const clean = s => s.replace(/\s+/g, ' ').trim().slice(0, 18) || 'Dönerci Telaşı';
let away = 0;
// --- modlar
const BACK = { sinav: 'oyna', gunluk: 'oyna', dayan: 'oyna', mudavim: 'oyna', dolap: 'oyna', bolum: 'sinav' };
let sel = null; const go = n => { sheet = n; draw(); snd.play('ui'); };
const starRow = n => { const e = el('span', 'yil'); e.setAttribute('aria-label', n + ' yıldız'); for (let i = 0; i < 3; i++) e.append(el('i', i < n ? 'd' : '', '★')); return e; };
const today = () => { const k = dayKey(); if (!meta.gun || meta.gun.key !== k) meta.gun = { key: k, best: 0, st: 0, n: 0 }; return meta.gun; };
let dr = null; const dailyR = () => dr && dr.gun === dayKey() ? dr : (dr = daily());
const coin = () => Math.max(Math.round(150 * (career || sim).mult), Math.round((career || sim).rate * 45));
function startCh(r) {
  if (!ch) { save(); career = sim; } if (!r.seed || r.id === 'dayan') r = { ...r, seed: (Math.random() * 1e9) | 0 };
  sim = new Sim(null, rngOf(r.seed), r); ch = { r, t: target(r), st: 0 }; acc = 0; view.reset(sim); view.quality(q); view.over = false; sheet = null; paused = false; $('#perde').classList.remove('on'); document.body.classList.remove('rush'); $('#hint').classList.remove('on'); count = 3; snd.start();
}
function exitCh() { if (!ch) return close(); sim = career; career = null; ch = null; count = 0; $('#sayac').textContent = ''; shown = sim.money; acc = 0; view.reset(sim); view.quality(q); close(); }
function endCh() {
  const R = ch.r, n = sim.score, st = starOf(R, n), o = ch.son = { n, st, prize: 0, rec: false }; let fresh = 0;
  if (typeof R.id === 'number') { fresh = Math.max(0, st - (meta.yildiz[R.id] || 0)); if (fresh) meta.yildiz[R.id] = st; if (n > (meta.rekor[R.id] || 0)) { o.rec = !!meta.rekor[R.id]; meta.rekor[R.id] = n; } }
  if (R.id === 'gun') { const g = today(); if (g.key === R.gun) { if (!g.n++) { meta.gunSay++; o.prize += coin(); } fresh = Math.max(0, st - g.st); g.st = Math.max(g.st, st); if (n > g.best) { o.rec = g.best > 0; g.best = n; } } }
  if (R.id === 'dayan') { const b = meta.dayan; fresh = Math.max(0, st - starOf(R, b)); if (n > b) { o.rec = b > 0; meta.dayan = n; } }
  o.prize += fresh * coin(); career.money += o.prize; career.earned += o.prize; saveMeta(); save(); snd.play(st ? 'win' : 'lost'); hap('HEAVY'); setTimeout(() => { if (ch?.son === o) open('sonuc'); }, 700);
}
function share() { const g = today(), t = `Dönerci Telaşı, günün turu\n${new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}: ${METRIC[dailyR().k].t.toLocaleLowerCase('tr')} ${short(g.best)} ${'⭐'.repeat(g.st)}${__YEREL__ ? "\nhttps://donercitelasi.denedik.co" : ""}`; if (window.__yerel) return window.__yerel.paylas(t); if (navigator.share) navigator.share({ text: t }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast('Kopyalandı', 'İstediğin yere yapıştır', 'sari'), () => {}); }
let outT = 0; function checkOutfits(dt) { if (ch || !playing || (outT += dt) < 1) return; outT = 0; for (const o of OUTFITS) if (!meta.gordu.includes(o.id)) { const [a, b] = o.ok(meta, sim); if (a >= b) { meta.gordu.push(o.id); meta.yeni = 1; saveMeta(); toast('Yeni kıyafet', o.ad + ', dolapta seni bekliyor', 'sari'); snd.play('win'); return; } } cls(E.oyna, 'hot', !!meta.yeni || !(meta.gun && meta.gun.key === dayKey() && meta.gun.n)); }
const pcache = {}, face = (l, k) => pcache[k] || (pcache[k] = view.portrait(l, k));
function drawModes(p, head) {
  const alt = t => p.append(el('p', 'alt', t)), list = c => { const l = el('div', 'liste ' + (c || '')); p.append(l); return l; }, foot = (...b) => { const f = el('footer'); f.append(...b); p.append(f); }, btn = (c, t, f) => { const b = el('button', c, t); b.onclick = f; return b; };
  const goals = (R, best) => { const T = target(R), l = el('div', 'hedef'); T.forEach((n, i) => { const d = el('div', best >= n ? 'd' : ''); d.append(starRow(i + 1), el('b', '', short(n))); l.append(d); }); p.append(l); };
  if (sheet === 'oyna') {
    head('Modlar'); const l = list('modlar'), g = today(), S = career || sim, card = (n, c, ic, a, b, r) => { const e = el('button', 'mkart ' + c); e.innerHTML = `<span class="ik"><svg viewBox="0 0 24 24"><path d="${ic}"/></svg></span>`; const y = el('span', 'yz'); y.append(el('b', '', a), el('small', '', b)); e.append(y); if (typeof r === 'string') e.append(el('span', 'dg', r)); else if (r) e.append(r); e.onclick = () => go(n); l.append(e); };
    card('gunluk', 'gunluk', 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M12 13l1 2 2 .3-1.500 1.400.4 2-1.900-1-1.900 1 .4-2L9 15.300l2-.3z', 'Günün turu', g.n ? `Bugünkü en iyin ${short(g.best)}` : 'Bugün herkes aynı turu oynuyor', g.n ? starRow(g.st) : 'Yeni');
    card('sinav', 'sinav', 'M12 3l2.600 5.600 6 .7-4.500 4.100 1.300 6-5.400-3.100-5.400 3.100 1.300-6L3.400 9.300l6-.7z', 'Ustalık yolu', 'Çıraktan efsaneye 30 sınav', `${totalStars(meta)}/90`);
    card('dayan', 'dayan', 'M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z', 'Dayan Usta', 'Üç can, bitmeyen kuyruk', meta.dayan ? `Rekor ${meta.dayan}` : 'Rekor yok');
    card('mudavim', 'mudavim', 'M8 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2 20c0-4 2.500-6 6-6s6 2 6 6M17 12s-3.500-2-3.500-4.200A1.900 1.900 0 0117 6.500a1.900 1.900 0 013.500 1.300C20.500 10 17 12 17 12z', 'Müdavimler', S.regBonus ? `Kazancına %${Math.round(S.regBonus * 100)} katkıları var` : 'Dükkânına gelen 10 özel müşteri', `${Object.keys(S.reg).length}/10`);
    const say = OUTFITS.filter(o => meta.gordu.includes(o.id)).length; card('dolap', 'dolap', 'M12 7a2 2 0 112-2c0 1.500-2 1.500-2 3.500L3 16v3h18v-3l-9-7.500', 'Dolap', meta.yeni ? 'Yeni kıyafetin var' : 'Ustanın kıyafetleri', `${say}/${OUTFITS.length}`);
  }
  if (sheet === 'gunluk') {
    const R = dailyR(), g = today(); head('Günün turu'); alt(METRIC[R.k].d(target(R)[0]) + '. Üç dakikan var.'); const l = el('div', 'etki'); for (const i of R.etki) { const d = el('div'); d.append(el('b', '', ETKI[i].ad), el('small', '', ETKI[i].d)); l.append(d); } p.append(l); goals(R, g.best);
    alt(g.n ? `Bugünkü en iyin ${short(g.best)}. İstediğin kadar deneyebilirsin.` : 'Bugün ilk oynayışında ayrıca para ödülü var.'); alt(`Toplam ${meta.gunSay} gün oynadın. Ara versen de bu sayı sıfırlanmaz.`); const a = [btn('ana', g.n ? 'Tekrar oyna' : 'Başla', () => startCh(R))]; if (g.n) a.push(btn('iki', 'Sonucu paylaş', share)); foot(...a);
  }
  if (sheet === 'sinav') {
    head('Ustalık yolu'); const T = totalStars(meta); alt(`${T} yıldızın var. Yıldız topladıkça yeni kuşak açılır.`); const l = list();
    KUSAK.forEach((k, b) => { const ac = T >= k.yildiz, c = el('div', 'kusak' + (ac ? '' : ' kilit')), h = el('div', 'kbas'); h.append(el('b', '', k.ad), el('span', '', ac ? `${LEVELS.slice(b * 6, b * 6 + 6).reduce((x, r) => x + (meta.yildiz[r.id] || 0), 0)}/18` : `${k.yildiz} yıldızda açılır`)); c.append(h); const w = el('div', 'kutular'); LEVELS.slice(b * 6, b * 6 + 6).forEach(r => { const e = el('button', 'bol'); e.disabled = !ac; e.append(el('b', '', String(r.id + 1)), el('small', '', r.ad), starRow(meta.yildiz[r.id] || 0)); e.onclick = () => { sel = r; go('bolum'); }; w.append(e); }); c.append(w); l.append(c); });
    if (sel) l.children[sel.kusak]?.scrollIntoView({ block: 'start' });
  }
  if (sheet === 'bolum') { head(`${sel.id + 1}. ${sel.ad}`); alt(METRIC[sel.k].d(target(sel)[0]) + '.' + (sel.dur ? ` Süren ${mmss(sel.dur)}.` : '') + (sel.ekip.length ? ' Kasada kasiyer var, gerisi sende.' : sel.k === 'paket' ? ' Salon kapalı, sadece paket çalışıyorsun.' : ' Bu sınavda tek başınasın.')); goals(sel, meta.rekor[sel.id] || 0); if (meta.rekor[sel.id]) alt('En iyin ' + short(meta.rekor[sel.id]) + '.'); foot(btn('ana', 'Başla', () => startCh(sel))); }
  if (sheet === 'dayan') { head('Dayan Usta'); alt('Kuyruk gittikçe hızlanır, sabır gittikçe azalır. Üçüncü müşteri de kaçarsa tur biter.'); goals(ENDLESS, meta.dayan); alt(meta.dayan ? `Rekorun ${meta.dayan} servis.` : 'Henüz rekorun yok.'); foot(btn('ana', 'Başla', () => startCh(ENDLESS))); }
  if (sheet === 'mudavim') {
    const S = career || sim; head('Müdavimler'); alt('Dükkânına uğradıkça kalpleri dolar. Her kalp tüm kazancını kalıcı olarak %1 artırır.'); const l = list('defter');
    for (const g of REG) { const n = S.reg[g.k] || 0, v = regLevel(n), e = el('div', 'mus' + (n ? '' : ' yok')), i = el('img'); i.src = `m/${g.k}.webp`; i.alt = ''; const y = el('div', 'yz'), nx = REG_LV[v]; const h = el('span', 'kalp'); for (let j = 0; j < 5; j++) h.append(el('i', j < v ? 'd' : '', '♥')); y.append(el('b', '', n ? g.ad : 'Henüz tanışmadın'), el('small', '', n ? g.t : 'Kasiyerin olunca kendiliğinden uğrar.'), h); e.append(i, y, el('span', 'dg', n ? (nx ? `${n}/${nx}` : `${n}`) : '?')); l.append(e); }
  }
  if (sheet === 'dolap') {
    meta.yeni = 0; saveMeta(); head('Dolap'); const l = list('dolapl'), S = career || sim; for (const o of OUTFITS) { const [a, b] = o.ok(meta, S), ac = meta.gordu.includes(o.id) || a >= b, e = el('button', 'kiy' + (ac ? '' : ' kilit') + (meta.kiyafet === o.id ? ' sec' : '')), i = el('img'); i.alt = ''; i.src = face({ ...USTA, ...o.l }, 'usta-' + o.id); e.append(i, el('b', '', o.ad), el('small', '', ac ? (meta.kiyafet === o.id ? 'Üstünde' : 'Giy') : `${o.s} (${Math.min(a, b)}/${b})`)); e.disabled = !ac; e.onclick = () => { meta.kiyafet = o.id; saveMeta(); view.dress(); hap(); const t = l.scrollTop; go('dolap'); $('#panel .liste').scrollTop = t; }; l.append(e); }
  }
  if (sheet === 'sonuc') {
    const R = ch.r, o = ch.son, T = ch.t; head(['Az kaldı', 'Eline sağlık', 'Usta işi', 'Kusursuz'][o.st], false); const b = starRow(o.st); b.classList.add('buyuk'); p.append(b); const n = el('div', 'skor'); n.append(el('b', '', short(o.n) + (R.k === 'earn' ? ' ₺' : '')), el('small', '', METRIC[R.k].t + (o.rec ? ', yeni rekorun' : ''))); p.append(n);
    if (o.st < 3) alt(`${['İlk', 'İkinci', 'Üçüncü'][o.st]} yıldız için ${short(T[o.st])} gerekiyor.`); if (o.prize) alt(`Dükkânının kasasına ${short(o.prize)} ₺ ödül eklendi.`);
    const nx = typeof R.id === 'number' && LEVELS[R.id + 1], op = nx && o.st > 0 && totalStars(meta) >= KUSAK[nx.kusak].yildiz, a = []; if (op) a.push(btn('ana', 'Sıradaki sınav', () => { sel = nx; go('bolum'); })); a.push(btn(op ? 'iki' : 'ana', 'Tekrar dene', () => startCh(R))); if (R.id === 'gun') a.push(btn('iki', 'Sonucu paylaş', share)); a.push(btn('sil', 'Dükkâna dön', exitCh)); foot(...a);
  }
}
function start(s) { sim = s; shown = s.money; document.body.classList.remove('rush'); view.reset(s); view.quality(q); view.over = false; if (s.branch) view.intro = 1; save(); }
function save() { if (!playing) return; const s = (career || sim).save(); s.at = Date.now(); write(KEY, s); }
$('#bGel').onclick = () => open('gelistir'); $('#bAyar').onclick = () => open('ayar'); $('#bSube').onclick = () => open('branch'); $('#bOyna').onclick = () => open('oyna'); $('#gorev').onclick = claim;
$('#perde').addEventListener('pointerdown', e => { if (e.target.id === 'perde' && !['hire', 'donus', 'sonuc'].includes(sheet)) ch?.son ? exitCh() : close(); });
const hint = () => { $('#hint span').textContent = matchMedia('(pointer:fine)').matches ? 'Yürümek için ok tuşları ya da fareyle sürükle' : 'Yürümek için parmağını sürükle'; $('#hint').classList.add('on'); };

// --- açılış
$('#coin').src = iconURL('cash'); const nm = $('#isim'); nm.value = cfg.ad; if (data) { $('#basla').textContent = 'Dükkâna dön'; $('#adsor').hidden = !!cfg.ad; }
nm.oninput = () => view.world.sign(nm.value.trim() ? clean(nm.value) : 'Dönerci'); nm.onkeydown = e => { if (e.key === 'Enter') { nm.blur(); $('#basla').click(); } };
$('#basla').onclick = () => { if (playing) return; snd.start(); snd.play('ui'); cfg.ad = clean(nm.value || cfg.ad || ''); write(CFG, cfg); view.world.sign(cfg.ad); playing = true; view.over = false; view.zoom = 1; document.body.classList.add('oyun'); nm.blur(); if (data?.at) { const sec = (Date.now() - data.at) / 1000; away = sec > 120 ? sim.offline(sec) : 0; if (away >= 20) open('donus'); } if (!data) hint(); save(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); snd.pause(); endJoy(); touches.clear(); for (const k in keys) keys[k] = 0; } else { last = 0; if (snd.x) snd.start(); } }); addEventListener('pagehide', save);
addEventListener('pointerup', () => snd.start(), { passive: true });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); save(); }); cv.addEventListener('webglcontextrestored', () => { view.env = null; view.ps = null; view.reset(sim); view.quality(q); });

// --- döngü: kurallar sabit 60 adımda, çizim ekran hızında
let last = 0, acc = 0, saveT = 0, slow = 0, fpsN = 0, fpsT = 0, wasF = 0, autoOff = false; const H = 1 / 60;
function tick(dt) {
  if (count > 0 && !paused) { const a = Math.ceil(count); count -= dt; const b = Math.max(0, Math.ceil(count)), e = $('#sayac'); if (a !== ch.cn) { ch.cn = a; e.textContent = a; e.classList.remove('v'); void e.offsetWidth; e.classList.add('v'); snd.play('tick', 0); } if (count <= 0) { count = 0; e.textContent = 'Haydi!'; e.classList.remove('v'); void e.offsetWidth; e.classList.add('v'); snd.play('gold'); setTimeout(() => { if (!count) e.textContent = ''; }, 700); } }
  checkOutfits(dt);
  if (playing && !paused && !count) { input(); acc = Math.min(acc + dt, .1); while (acc >= H) { sim.update(H); acc -= H; } events(); if ((saveT += dt) > 6) { saveT = 0; save(); } if (!sheet && sim.pendingHire() && !view.grow.length) open('hire'); }
  else if (!playing) { sim.input = { x: 0, z: 0 }; }
  const c = sim.player.act; snd.sizzle(playing && !paused ? (c === 'carve' ? .07 : .012) : 0); if (playing && !paused) snd.music(sim.rush > 0 || !!ch);
  view.frame(paused ? Math.min(dt, .0001) : dt); floats.up(dt, view); hud(dt);
}
function loop(t) { requestAnimationFrame(loop); if (!last) { last = t; return; } const dt = Math.min(.1, (t - last) / 1000); last = t; if (document.hidden || window.__dur) return; tick(dt); if (cfg.grafik === 'auto' && playing && !paused && !autoOff) { fpsN++; fpsT += dt; if (fpsT > 2.5) { const f = fpsN / fpsT; fpsN = fpsT = 0;
    // Düşürmek işe yaramadıysa sınır ekranın kendisidir (ör. düşük güç modu): görüntüyü geri aç, bir daha dokunma.
    if (wasF) { if (f < wasF * 1.12) { autoOff = true; view.quality(++q); } wasF = 0; } else if (f < 46 && f > 9 && q > 0) { if (++slow >= 2) { slow = 0; wasF = f; view.quality(--q); } } else slow = 0; } } }
const boot = () => { view.world.sign(cfg.ad || 'Dönerci'); view.reset(sim); view.quality(q); view.over = true; document.body.classList.add('hazir'); requestAnimationFrame(loop); };
Promise.race([Promise.all(['600', '800', '900'].map(w => document.fonts.load(`${w} 20px Poppins`, 'AĞİŞşğı₺'))), new Promise(r => setTimeout(r, 2500))]).then(boot, boot);
if (!__YEREL__ || __DENEME__) window.__oyun = { get ch() { return ch; }, get count() { return count; }, meta, startCh, LEVELS, ENDLESS, daily, go, Bot, rngOf, draw, joy, get sheet() { return sheet; }, get paused() { return paused; }, get sim() { return sim; }, view, tick, open, close, start, Sim };
