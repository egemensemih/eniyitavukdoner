import { Sim, UPGRADES, BRANCHES, TRAITS, PADS } from './sim.js';
import { View, short } from './view.js';
import { staffLook } from './models.js';
import { Sound } from './audio.js';
import { iconURL } from './icons.js';

const $ = s => document.querySelector(s), KEY = 'donusta-kayit-1', CFG = 'donusta-ayar-1';
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const cfg = Object.assign({ ses: true, muzik: true, titresim: true, grafik: 'auto', ad: '' }, read(CFG));
let data = read(KEY); if (data && (data.v !== 1 || !Array.isArray(data.own))) data = null;
const snd = new Sound(); snd.on = cfg.ses; snd.mus = cfg.muzik;
let sim = new Sim(data), playing = false, paused = false, sheet = null;

function hap(k = 'LIGHT') { if (!cfg.titresim) return; const H = window.Capacitor?.Plugins?.Haptics; if (H) { H.impact({ style: k }).catch(() => {}); return; } if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(k === 'LIGHT' ? 8 : k === 'MEDIUM' ? 18 : 35); }

// yükselen yazılar
const floats = { l: [], pool: [], add(t, x, y, z, c) { if (this.l.length > 14) return; const e = this.pool.pop() || document.createElement('div'); e.className = 'fl ' + c; e.textContent = t; $('#floats').append(e); this.l.push({ e, x, y, z, t: 0 }); }, up(dt, v) { this.l = this.l.filter(f => { f.t += dt; if (f.t > 1.1) { f.e.remove(); this.pool.push(f.e); return false; } const [x, y] = v.project(f.x, f.y + f.t * .9, f.z), k = Math.min(1, f.t * 7); f.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${(k * (1 + .25 * Math.sin(k * 3.14))).toFixed(2)})`; f.e.style.opacity = f.t > .8 ? (1.1 - f.t) / .3 : 1; return true; }); } };
const view = new View($('#c'), sim, { floats, name: () => cfg.ad || 'Dön Usta' }); view.over = true; view.zoom = 1;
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
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; keys[e.code] = 1; if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); if (e.repeat) return; if (e.code === 'Escape' && playing) sheet === 'hire' || sheet === 'branch' ? 0 : sheet ? close() : open('ayar'); if (e.code === 'KeyU' && playing && !sheet) open('gelistir'); $('#hint').classList.remove('on'); });
addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; touches.clear(); endJoy(); });
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => e.preventDefault());
function input() { const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), z = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0); if (x || z) { const l = Math.hypot(x, z); sim.input = { x: x / l, z: z / l }; } else sim.input = { x: joy.x, z: joy.y }; }
addEventListener('resize', () => view.resize()); addEventListener('orientationchange', () => setTimeout(() => view.resize(), 250));

// --- üst bilgi
const set = (el, t) => { if (el._t !== t) { el._t = t; el.textContent = t; } }, cls = (el, c, on) => { if (el['_' + c] !== on) { el['_' + c] = on; el.classList.toggle(c, on); } };
const E = { para: $('#para b'), seri: $('#seri'), seriN: $('#seri b'), gorev: $('#gorev'), gT: $('#gorev .t'), gB: $('#gorev .bar i'), gN: $('#gorev .n'), gel: $('#bGel'), paket: $('#paket'), pT: $('#paket b'), sube: $('#bSube') }; let shown = sim.money;
const STEP = ['Döner ocağına git, eti kes', 'Eti tezgâha götür, dürümü sar', 'Dürümü kasaya bırak', 'Kasadaki parayı topla', 'Para biriktir, ilk masanı aç'];
const MIS = { serve: n => `${n} müşteriye servis yap`, combo: n => `Bekletmeden ${n} müşteri uğurla`, clean: n => `${n} masa temizle`, gold: n => `Nar gibi dönerden ${n} dilim kes`, paket: n => `${n} paket siparişi yetiştir` };
function hud(dt) {
  const m = Math.floor(sim.money + .001); shown += (m - shown) * Math.min(1, dt * 14); if (Math.abs(shown - m) < 1) shown = m; set(E.para, short(shown));
  cls(E.seri, 'on', sim.combo >= 3); if (sim.combo >= 3) set(E.seriN, String(sim.combo));
  if (sim.step < 5) { set(E.gT, STEP[sim.step]); let k = sim.step / 5, n = `${sim.step + 1}/5`; if (sim.step === 4) { const p = PADS[0]; k = Math.min(1, (sim.money + (sim.paid.t0 || 0)) / sim.padCost(p)); } set(E.gN, n); E.gB.style.transform = `scaleX(${k})`; cls(E.gorev, 'done', false); }
  else { const q = sim.mission; if (q) { set(E.gT, q.done ? 'Görev tamam, ödülünü al' : MIS[q.k](q.goal)); set(E.gN, q.done ? '+' + short(q.prize) : `${q.cur}/${q.goal}`); E.gB.style.transform = `scaleX(${q.cur / q.goal})`; cls(E.gorev, 'done', !!q.done); } }
  const P = sim.paket, on = sim.has('paket') && P.on && P.ready; cls(E.paket, 'on', on); if (on) set(E.pT, Math.ceil(P.t) + ' sn');
  cls(E.gel, 'on', sim.step >= 5); cls(E.gel, 'hot', UPGRADES.some(u => sim.up[u.id] < u.max && sim.money >= sim.upCost(u))); cls(E.sube, 'on', sim.complete);
}
let toastT; function toast(a, b = '', c = '') { const t = $('#toast'); t.className = c; t.innerHTML = '<b></b><span></span>'; t.firstChild.textContent = a; t.lastChild.textContent = b; void t.offsetWidth; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

// --- olaylar
const CONF = ['#ffd21f', '#ff6a1a', '#2742c4', '#ffffff', '#3fb6a8'];
function events() {
  for (const e of sim.ev) switch (e.k) {
    case 'move': view.move(e); if (e.to === 'p') { snd.play('take', sim.player.bag.length); hap(); } else if (e.from === 'p') { snd.play('drop'); hap(); } break;
    case 'cut': { const s = view.eq['spit' + e.i]; if (s) { const x = s.g.position.x - .36; view.burst(x + .25, 1.35, s.g.position.z + .4, e.me ? 5 : 2, e.gold ? ['#ffd21f', '#fff0a0', '#e39a45'] : ['#a8571f', '#dd9a4c', '#e8b06a'], { v: .9, up: 1.6, s: .035 }); } if (e.me) snd.play('cut'); break; }
    case 'wrap': if (e.me) { snd.play('wrap'); hap(); } break;
    case 'swap': break;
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
    case 'step': if (e.step >= 5) toast('Dükkân artık senin', 'Yerdeki alanlarda durarak büyüt', 'sari'); snd.play('gold'); save(); break;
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
  const p = $('#panel'); p.className = sheet; p.replaceChildren(); const head = (t, x = true) => { const h = el('header'); h.append(el('h2', '', t)); if (x) { const b = el('button', 'x'); b.setAttribute('aria-label', 'Kapat'); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.onclick = close; h.append(b); } p.append(h); };
  if (sheet === 'gelistir') {
    head('Geliştir'); const m = el('div', 'kasa'); m.innerHTML = `<img src="${iconURL('cash')}" alt=""><b></b>`; m.lastChild.textContent = short(sim.money); p.append(m); const l = el('div', 'liste');
    for (const u of UPGRADES) { const lv = sim.up[u.id], mx = lv >= u.max, c = sim.upCost(u), r = el('div', 'kart'); r.innerHTML = `<span class="ik"><svg viewBox="0 0 24 24"><path d="${UI[u.id]}"/></svg></span><div class="yz"><b></b><small></small><span class="nok">${Array.from({ length: u.max }, (_, i) => `<i${i < lv ? ' class="d"' : ''}></i>`).join('')}</span></div>`; r.querySelector('b').textContent = u.name; r.querySelector('small').textContent = u.desc; const b = el('button', 'al' + (mx ? ' son' : sim.money < c ? ' yok' : ''), mx ? 'Tam' : short(c) + ' ₺'); b.disabled = mx; b.setAttribute('aria-label', u.name + (mx ? ', son seviye' : ', ' + c + ' lira')); b.onclick = () => { if (sim.upgrade(u.id)) { snd.play('build'); hap('MEDIUM'); events(); const s = l.scrollTop; draw(); $('#panel .liste').scrollTop = s; save(); } else { snd.play('no'); b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); } }; r.append(b); l.append(r); } p.append(l);
  }
  if (sheet === 'hire') {
    const h = sim.pendingHire(); if (!h) return close(); head(h.name + ' seç', false); const role = h.id.replace(/\d$/, ''); p.append(el('p', 'alt', ISI[role])); const l = el('div', 'aday');
    for (const c of (sim._cand = sim._cand || sim.candidates())) { const b = el('button', 'kisi ' + c.t), i = el('img'); i.alt = ''; i.src = view.portrait(staffLook(role, c), role + c.g + c.l); b.append(i, el('b', '', c.n), el('span', 'huy', TRAITS[c.t].name), el('small', '', TRAITS[c.t].desc)); b.onclick = () => { sim._cand = null; sim.hire(h.id, c); toast(c.n + ' işe başladı', TRAITS[c.t].name, 'sari'); close(); }; l.append(b); } p.append(l);
  }
  if (sheet === 'ayar') {
    head('Mola'); const l = el('div', 'liste'); const row = (t, n) => { const r = el('label', 'satir'); r.append(el('b', '', t), n); l.append(r); return r; }; const sw = (k, f) => { const i = el('input', 'sw'); i.type = 'checkbox'; i.checked = cfg[k]; i.onchange = () => { cfg[k] = i.checked; f?.(); write(CFG, cfg); snd.play('ui'); }; return i; };
    const ad = el('input', 'ad'); ad.maxLength = 18; ad.value = cfg.ad || 'Dön Usta'; ad.setAttribute('enterkeyhint', 'done'); ad.onchange = () => { cfg.ad = clean(ad.value); ad.value = cfg.ad; write(CFG, cfg); view.world.sign(cfg.ad); }; ad.onkeydown = e => { if (e.key === 'Enter') ad.blur(); }; row('Dükkân adı', ad);
    row('Ses', sw('ses', () => snd.on = cfg.ses)); row('Müzik', sw('muzik', () => snd.mus = cfg.muzik)); row('Titreşim', sw('titresim'));
    const g = el('select'); for (const [v, t] of [['auto', 'Otomatik'], ['2', 'Yüksek'], ['1', 'Orta'], ['0', 'Düşük']]) { const o = el('option', '', t); o.value = v; g.append(o); } g.value = cfg.grafik; g.onchange = () => { cfg.grafik = g.value; q = g.value === 'auto' ? 2 : +g.value; view.quality(q); write(CFG, cfg); }; row('Görüntü', g);
    const s = el('div', 'ist'); for (const [t, v] of [['Servis', short(sim.served)], ['Toplam kazanç', short(sim.earned) + ' ₺'], ['En uzun seri', String(sim.best)]]) { const d = el('div'); d.append(el('b', '', v), el('small', '', t)); s.append(d); } l.append(s); p.append(l);
    const f = el('footer'), a = el('button', 'ana', 'Devam et'), r = el('button', 'sil', 'Baştan başla'); a.onclick = close; r.onclick = () => { if (r.dataset.ok) { try { localStorage.removeItem(KEY); } catch {} start(new Sim(null)); close(); hint(); } else { r.dataset.ok = 1; r.textContent = 'Emin misin? Tüm ilerleme silinir'; } }; f.append(a, r); p.append(f);
  }
  if (sheet === 'branch') {
    const n = BRANCHES[(sim.branch + 1) % 3]; head('Yeni şube'); p.append(el('p', 'alt', `Bu dükkânı tamamladın. Sıradaki durak ${n.name}. Geliştirmelerin seninle gelir, dükkân sıfırdan kurulur, fiyatlar 2,4 katına çıkar.`)); const f = el('footer'), a = el('button', 'ana', n.name + ' şubesini aç'), r = el('button', 'sil', 'Biraz daha burada kalayım'); a.onclick = () => { start(new Sim(sim.nextBranch())); close(); toast(n.name + ' şubesi', 'Hayırlı olsun', 'sari'); snd.play('win'); }; r.onclick = close; f.append(a, r); p.append(f);
  }
  if (sheet === 'donus') {
    head('Hoş geldin', false); p.append(el('p', 'alt', 'Sen yokken ekip dükkânı açık tuttu.')); const b = el('div', 'kasa buyuk'); b.innerHTML = `<img src="${iconURL('cash')}" alt=""><b></b>`; b.lastChild.textContent = '+' + short(away); p.append(b); const f = el('footer'), a = el('button', 'ana', 'Parayı al'); a.onclick = () => { sim.money += away; away = 0; snd.play('cash'); hap('MEDIUM'); close(); }; f.append(a); p.append(f);
  }
}
const ISI = { cashier: 'Kasada durur, siparişleri senin yerine verir.', carver: 'Döneri keser, eti tezgâha kendisi götürür.', wrapper: 'Dürümü sarar, kasaya kendisi götürür.', runner: 'Et, dürüm, patates ve ayranı sürekli taşır.', komi: 'Masaları toplar, bahşişleri sana getirir.', manager: 'Kasadaki parayı senin yerine toplar.' };
const clean = s => s.replace(/\s+/g, ' ').trim().slice(0, 18) || 'Dön Usta';
let away = 0;
function start(s) { sim = s; shown = s.money; document.body.classList.remove('rush'); view.reset(s); view.quality(q); view.over = false; save(); }
function save() { if (!playing) return; const s = sim.save(); s.at = Date.now(); write(KEY, s); }
$('#bGel').onclick = () => open('gelistir'); $('#bAyar').onclick = () => open('ayar'); $('#bSube').onclick = () => open('branch'); $('#gorev').onclick = () => { if (sim.mission?.done) { sim.claim(); snd.play('cash'); hap('MEDIUM'); events(); } };
$('#perde').addEventListener('pointerdown', e => { if (e.target.id === 'perde' && !['hire', 'donus'].includes(sheet)) close(); });
const hint = () => { $('#hint span').textContent = matchMedia('(pointer:fine)').matches ? 'Yürümek için ok tuşları ya da fareyle sürükle' : 'Yürümek için parmağını sürükle'; $('#hint').classList.add('on'); };

// --- açılış
$('#coin').src = iconURL('cash'); const nm = $('#isim'); nm.value = cfg.ad; if (data) { $('#basla').textContent = 'Dükkâna dön'; $('#adsor').hidden = !!cfg.ad; }
nm.oninput = () => view.world.sign(nm.value.trim() ? clean(nm.value) : 'Dön Usta'); nm.onkeydown = e => { if (e.key === 'Enter') { nm.blur(); $('#basla').click(); } };
$('#basla').onclick = () => { if (playing) return; snd.start(); snd.play('ui'); cfg.ad = clean(nm.value || cfg.ad || ''); write(CFG, cfg); view.world.sign(cfg.ad); playing = true; view.over = false; view.zoom = 1; document.body.classList.add('oyun'); nm.blur(); if (data?.at) { away = sim.offline((Date.now() - data.at) / 1000); if (away >= 20) open('donus'); } if (!data) hint(); save(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); snd.pause(); endJoy(); touches.clear(); for (const k in keys) keys[k] = 0; } else { last = 0; if (snd.x) snd.start(); } }); addEventListener('pagehide', save);
addEventListener('pointerup', () => snd.start(), { passive: true });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); save(); }); cv.addEventListener('webglcontextrestored', () => { view.reset(sim); view.quality(q); });

// --- döngü: kurallar sabit 60 adımda, çizim ekran hızında
let last = 0, acc = 0, saveT = 0, slow = 0, fpsN = 0, fpsT = 0; const H = 1 / 60;
function tick(dt) {
  if (playing && !paused) { input(); acc = Math.min(acc + dt, .1); while (acc >= H) { sim.update(H); acc -= H; } events(); if ((saveT += dt) > 6) { saveT = 0; save(); } if (sim.pendingHire() && !view.grow.length) open('hire'); }
  else if (!playing) { sim.input = { x: 0, z: 0 }; }
  const c = sim.player.act; snd.sizzle(playing && !paused ? (c === 'carve' ? .07 : .012) : 0); if (playing && !paused) snd.music(sim.rush > 0);
  view.frame(paused ? Math.min(dt, .0001) : dt); floats.up(dt, view); hud(dt);
}
function loop(t) { requestAnimationFrame(loop); if (!last) { last = t; return; } const dt = Math.min(.1, (t - last) / 1000); last = t; if (document.hidden || window.__dur) return; tick(dt); if (cfg.grafik === 'auto' && playing && !paused && q > 0) { fpsN++; fpsT += dt; if (fpsT > 2.5) { if (fpsN / fpsT < 46 && fpsN / fpsT > 9) { if (++slow >= 2) { slow = 0; view.quality(--q); } } else slow = 0; fpsN = fpsT = 0; } } }
const boot = () => { view.world.sign(cfg.ad || 'Dön Usta'); view.reset(sim); view.quality(q); view.over = true; document.body.classList.add('hazir'); requestAnimationFrame(loop); };
Promise.race([Promise.all(['600', '800', '900'].map(w => document.fonts.load(`${w} 20px Poppins`, 'AĞİŞşğı₺'))), new Promise(r => setTimeout(r, 2500))]).then(boot, boot);
window.__oyun = { joy, get sheet() { return sheet; }, get paused() { return paused; }, get sim() { return sim; }, view, tick, open, close, start, Sim };
