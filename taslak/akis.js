/* Taslak: yeni panel akışı. Yerler → Çekim listesi → Bölümler. Gerçek verileri okur, HİÇBİR ŞEY YAZMAZ. */
(function () {
  "use strict";
  const C = window.SITE_CONFIG || {}, K = window.KARAKTER, TR = "tr-TR";
  const db = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { persistSession: true, storageKey: "etd-panel" } });
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], el = $("#icerik");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").toLocaleLowerCase(TR).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  const nf = n => Number(n || 0).toLocaleString(TR);
  const url = u => /^https?:\/\/[^\s"'<>]+$/i.test(String(u || "").trim()) ? String(u).trim() : null;
  const gun = d => d ? new Date(d + "T12:00:00").toLocaleDateString(TR, { day: "numeric", month: "long" }) : "";
  const duzAd = s => { s = String(s || "").trim(); return /[A-ZÇĞİÖŞÜ]{3}/.test(s) && s === s.toLocaleUpperCase(TR) ? s.toLocaleLowerCase(TR).replace(/(^|[\s\-/(&.])(\p{L})/gu, (_, a, h) => a + h.toLocaleUpperCase(TR)) : s; };
  const yerAd = m => [m.ilce, m.il].filter(Boolean).join(", ");
  const S = { tab: "yer", q: "", fl: { il: "", ilce: "", puan: "", yorum: "", ig: "", site: "", kay: "" }, f: "hepsi", sira: "yeni", yon: -1, n: 40, gor: "liste", fac: false, vt: "ozet", ys: new Set(), sec: new Set(), bolumde: false, bolum: null };
  let M = [], B = [], V = {}, GERI = null; const GY = new Map();

  /* ---------- veri ---------- */
  async function yukle() {
    const { data: { session } } = await db.auth.getSession();
    if (!session) { el.innerHTML = `<div class="box" style="max-width:460px;margin:40px auto"><h2 style="font-size:24px">Önce panele giriş yap</h2><p style="margin:8px 0 18px">Bu taslak, bugünkü paneldeki girişini kullanır. Giriş yaptıktan sonra bu sayfaya geri dön.</p><a class="btn btn-sm" href="/panel.html">Panele git</a></div>`; return false; }
    const q = (t, s) => db.from(t).select(s).limit(3000).then(r => { if (r.error) throw r.error; return r.data || []; });
    const [O, BO, BM, ME, G, P, R, BEK, E] = await Promise.all([
      q("mekan_onerileri", "id,mekan_adi,google_ad,il,ilce,durum,google_puan,google_yorum,rota_puani,lat,lng,google_adres,instagram,google_place_id,google_url,neden,takma_ad,yonetici_notu,karakterler,kapi,created_at,haritada_goster,onayli,kaynak"),
      q("bolumler", "id,no,baslik,durum,youtube_url,cekim_tarihi"), q("bolum_mekanlari", "bolum_id,oneri_id,sira"), q("mekanlar", "id,oneri_id,yayinda,google_place_id"),
      q("google_yerler", "place_id,telefon,saatler,web,instagram,yorumlar,kapali"), q("cekim_puanlari", "oneri_id,kisi,yorum"), q("receteler", "secimler,il,ilce,created_at"), q("bekleme_listesi", "eposta,telefon,il,ilce,created_at"), q("ekip_uyeleri", "ad,kullanici_adi,rol,aktif")]);
    const grup = new Map();
    O.forEach(o => { const k = o.google_place_id || "o" + o.id; if (!grup.has(k)) grup.set(k, []); grup.get(k).push(o); });
    const kim = new Map();
    M = [...grup.values()].map(L => {
      const bol = id => BM.filter(x => x.oneri_id === id).map(x => x.bolum_id);
      L.sort((a, b) => (a.durum === "uygun_degil") - (b.durum === "uygun_degil") || bol(b.id).length - bol(a.id).length || a.id - b.id);
      const o = L[0], ids = L.map(x => x.id), g = G.find(x => x.place_id === o.google_place_id) || {}, bl = [...new Set(ids.flatMap(bol))];
      ids.forEach(i => kim.set(i, o.id));
      const y = {}; P.filter(p => ids.includes(p.oneri_id)).forEach(p => y[p.kisi] = p.yorum || "");
      GY.set(o.id, { yorumlar: g.yorumlar || [] });
      const rp = L.map(x => x.rota_puani).find(x => x != null);
      return { id: o.id, ad: duzAd(o.google_ad || o.mekan_adi), il: o.il, ilce: o.ilce, gp: o.google_puan, gy: o.google_yorum, lat: o.lat, lng: o.lng, adres: o.google_adres, tel: g.telefon || null, saat: g.saatler || null,
        ig: L.map(x => x.instagram).find(Boolean) || g.instagram || null, web: g.web || null, kapali: !!g.kapali, kay: L.some(x => /^site/.test(x.kaynak || "") && !/Çekim planlama listesi/.test(x.neden || "")) ? "ziyaretci" : L.some(x => x.takma_ad === "Instagram (Danke)") ? "insta" : "ben", gurl: o.google_url, not: o.yonetici_notu || "", ned: L.filter(x => (x.neden || "").trim()).map(x => [x.neden.trim(), x.takma_ad]), n: L.length, t: o.created_at,
        ele: o.durum === "uygun_degil", site: o.haritada_goster && (o.onayli || o.durum === "listede" || o.durum === "gidildi"), liste: rp != null || bl.length > 0, k: K.liste(o.karakterler), kapi: K.kapi(o), y };
    });
    B = BO.sort((a, b) => (a.no ?? 99) - (b.no ?? 99)).map(b => ({ id: b.id, no: b.no, ad: b.baslik, d: b.durum, yt: b.youtube_url || "", tarih: b.cekim_tarihi || "",
      L: [...new Set(BM.filter(x => x.bolum_id === b.id).sort((a, c) => a.sira - c.sira).map(x => kim.get(x.oneri_id)))].filter(i => { const m = bul(i); return m && !m.ele; }) }));
    const yn = (a, b) => String(b.created_at).localeCompare(String(a.created_at)); V = { R: R.sort(yn), BEK: BEK.sort(yn), E };
    return true;
  }
  const bul = id => M.find(m => m.id === id), bbul = id => B.find(b => b.id === id);
  const bolumleri = m => B.filter(b => b.L.includes(m.id));
  const yayinda = m => m.k.length > 0 && B.some(b => b.d === "yayinda" && b.L.includes(m.id));
  const cekildi = m => B.some(b => b.d !== "planlaniyor" && b.L.includes(m.id));
  const listede = () => M.filter(m => !m.ele && m.liste && !cekildi(m) && (S.bolumde || !bolumleri(m).length));
  const eksik = b => b.L.map(bul).filter(m => !m.k.length);

  /* ---------- değişiklik + geri al (yalnızca bu sayfanın belleğinde) ---------- */
  function yap(mesaj, fn, sessiz) {
    GERI = JSON.stringify([M, B]); fn(); if (!sessiz) ciz();
    const t = $("#toast"); t.innerHTML = `<span>${esc(mesaj)}</span><button data-is="geri">Geri al</button>`; t.hidden = false; $("#secim").hidden = true;
    clearTimeout(yap.t); yap.t = setTimeout(() => { t.hidden = true; secimCiz(); }, 4500);
  }
  function geri() { if (!GERI) return; [M, B] = JSON.parse(GERI); GERI = null; $("#toast").hidden = true; if (S.bolum && !bbul(S.bolum)) S.bolum = null; ciz(); }
  function modal(t, h) { $("#modal-title").textContent = t; $("#modal-body").innerHTML = h; $("#modal").hidden = false; }
  const kapat = () => { $("#modal").hidden = true; };

  /* ---------- harita (tek örnek, ekranlar arasında taşınır) ---------- */
  const HK = document.createElement("div"); let MAP = null, PIN = [], HY = "";
  function harita(L, tur) {
    const yuva = $("#harita"); if (!yuva) return; yuva.appendChild(HK);
    L = L.filter(m => m.lat != null);
    try {
      if (!MAP) { MAP = new maplibregl.Map({ container: HK, style: "https://tiles.openfreemap.org/styles/positron", center: [29, 41.03], zoom: 9, attributionControl: { compact: true }, dragRotate: false }); MAP.addControl(new maplibregl.NavigationControl({ showCompass: false })); }
    } catch (e) { yuva.innerHTML = `<p class="empty">Harita bu tarayıcıda açılamadı.</p>`; return; }
    MAP.resize(); PIN.forEach(p => p.remove());
    PIN = L.map((m, i) => { const d = document.createElement("button"); d.type = "button"; d.title = m.ad; d.setAttribute("aria-label", m.ad); d.dataset.pin = m.id;
      d.className = "yp-pin" + (tur === "sira" ? " no" : tur === "yer" ? { bekleyen: "", ele: " sonuk", cekildi: " ck", yayin: " ck" }[drm(m)] ?? " on2" : (S.sec.has(m.id) ? " on" : bolumleri(m).length ? " sonuk" : "")); if (tur === "sira") d.textContent = i + 1;
      d.addEventListener("click", e => { e.stopPropagation(); if (tur !== "sec") kart(m.id); else sec(m.id); });
      return new maplibregl.Marker({ element: d }).setLngLat([m.lng, m.lat]).addTo(MAP); });
    const cizgi = () => { const g = { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: tur === "sira" ? L.map(m => [m.lng, m.lat]) : [] } };
      if (MAP.getSource("yol")) MAP.getSource("yol").setData(g); else { MAP.addSource("yol", { type: "geojson", data: g }); MAP.addLayer({ id: "yol", type: "line", source: "yol", paint: { "line-color": "#2340B8", "line-width": 3, "line-dasharray": [1.5, 1.2] } }); } };
    if (MAP.isStyleLoaded()) cizgi(); else MAP.once("load", cizgi);
    const y = tur + L.map(m => m.id).sort().join(); if (y !== HY && L.length) { HY = y; const bb = new maplibregl.LngLatBounds(); (tur === "sec" ? enCok(L) : L).forEach(m => bb.extend([m.lng, m.lat])); MAP.fitBounds(bb, { padding: 46, maxZoom: 14, duration: 0 }); }
  }
  const enCok = L => { const g = {}; L.forEach(m => (g[m.il] = g[m.il] || []).push(m)); return Object.values(g).sort((a, b) => b.length - a.length)[0]; };
  const km = (a, b) => { const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const kmT = L => L.slice(1).reduce((t, m, i) => t + km(L[i], m), 0).toFixed(1).replace(".", ",");
  function kisaDiz(ids) { const L = ids.map(bul), kn = L.filter(m => m.lat != null), yok = L.filter(m => m.lat == null); if (kn.length < 3) return ids; const s = [kn.shift()]; while (kn.length) { const z = s[s.length - 1]; kn.sort((a, b) => km(z, a) - km(z, b)); s.push(kn.shift()); } return [...s, ...yok].map(m => m.id); }

  /* ---------- 1. Yerler ---------- */
  const pn = p => p == null ? "–" : Number(p).toFixed(1).replace(".", ",");
  const igAd = u => { const x = String(u || "").match(/instagram\.com\/([\w.]+)/i); return x ? "@" + x[1] : u ? "Instagram" : ""; };
  const DUR = { bekleyen: "Karar bekleyen", liste: "Çekim listesinde", bolum: "Bölümde", cekildi: "Çekildi", yayin: "Yayında", ele: "Elenen" };
  const drm = m => m.ele ? "ele" : yayinda(m) ? "yayin" : cekildi(m) ? "cekildi" : bolumleri(m).length ? "bolum" : m.liste ? "liste" : "bekleyen";
  function etiket(m) {
    const d = drm(m), b = bolumleri(m); if (d === "bekleyen") return `<span class="yp-et gri">Karar bekliyor</span>`; if (d === "ele") return `<span class="yp-et gri">Elendi</span>`; if (d === "yayin") return `<span class="yp-et yes">Yayında</span>`; if (d === "liste") return `<span class="yp-et">Çekim listesinde</span>`;
    return b.slice(0, 2).map(x => `<span class="yp-et${x.d === "planlaniyor" ? "" : " sari"}">Bölüm ${x.no}${x.d === "cekildi" ? " · çekildi" : ""}</span>`).join(" ") + (b.length > 2 ? ` <span class="yp-et">+${b.length - 2}</span>` : "");
  }
  const BOS = { il: "", ilce: "", puan: "", yorum: "", ig: "", site: "", kay: "" };
  const SEC = {
    puan: ["Google puanı", [["4.7", "4,7 ve üstü"], ["4.5", "4,5 ve üstü"], ["4.2", "4,2 ve üstü"], ["4", "4,0 ve üstü"], ["yok", "Puanı eksik"]]],
    yorum: ["Yorum sayısı", [["1000", "1.000 ve üstü"], ["500", "500 ve üstü"], ["100", "100 ve üstü"], ["az", "200'den az"]]],
    ig: ["Instagram", [["var", "Instagram'ı var"], ["yok", "Instagram'ı yok"]]],
    site: ["Sitede", [["var", "Sitede görünen"], ["yok", "Sitede görünmeyen"]]],
    kay: ["Kim ekledi", [["ziyaretci", "Ziyaretçi önerisi"], ["ben", "Bizim eklediklerimiz"], ["insta", "Instagram listesi"]]]
  };
  const HAZIR = [["Çok sevilenler", { puan: "4.5", yorum: "500" }], ["Az bilinen iyiler", { puan: "4.5", yorum: "az" }], ["Ziyaretçi önerileri", { kay: "ziyaretci" }], ["Puanı eksik", { puan: "yok" }], ["Instagram'ı eksik", { ig: "yok" }]];
  function yerSuz(durumsuz) {
    const q = norm(S.q), f = S.fl, y = S.yon, s = { ad: (a, b) => a.ad.localeCompare(b.ad, TR), puan: (a, b) => (a.gp ?? -1) - (b.gp ?? -1) || (a.gy ?? 0) - (b.gy ?? 0), yorum: (a, b) => (a.gy ?? -1) - (b.gy ?? -1), yeni: (a, b) => String(a.t).localeCompare(String(b.t)), oneri: (a, b) => a.n - b.n }[S.sira];
    return M.filter(m => (durumsuz || (S.f === "hepsi" ? !m.ele : drm(m) === S.f)) && (!f.il || m.il === f.il) && (!f.ilce || m.ilce === f.ilce)
      && (!f.puan || (f.puan === "yok" ? m.gp == null : m.gp >= +f.puan)) && (!f.yorum || (f.yorum === "az" ? m.gy != null && m.gy < 200 : m.gy >= +f.yorum))
      && (!f.ig || !!m.ig === (f.ig === "var")) && (!f.site || !!m.site === (f.site === "var")) && (!f.kay || m.kay === f.kay)
      && (!q || norm([m.ad, yerAd(m), igAd(m.ig), m.ned.map(n => n[0]).join(" ")].join(" ")).includes(q))).sort((a, b) => s(a, b) * y);
  }
  const suzN = () => Object.values(S.fl).filter(Boolean).length;
  const bas = (k, t) => `<button data-sira="${k}" aria-label="${t}, sırala"${S.sira === k ? ' class="on"' : ""}>${t}${S.sira === k ? (S.yon < 0 ? " ↓" : " ↑") : ""}</button>`;
  function yerListe() {
    const L = yerSuz();
    if (!L.length) return `<div class="box empty">Bu filtrelerle eşleşen yer yok. <button class="linkish" data-is="temizle" style="margin:0">Filtreleri temizle</button></div>`;
    return `<div class="yp-l yp-t"><div class="yp-tr yp-th"><input type="checkbox" data-hep aria-label="Listelenenlerin hepsini seç"${L.every(m => S.ys.has(m.id)) ? " checked" : ""}>${bas("ad", "Dükkân")}${bas("puan", "Puan")}${bas("yorum", "Yorum")}<span>Instagram</span><span>Durum</span><span>Sitede</span><span></span></div>
      ${L.slice(0, S.n).map(m => { const ig = url(m.ig), nd = m.ned[0] ? m.ned[0][0].replace(/\s*\(Instagram: https?:\S+\)/, "") : ""; return `<div class="yp-tr${S.ys.has(m.id) ? " on" : ""}" data-r="${m.id}"><input type="checkbox" data-ys="${m.id}" aria-label="${esc(m.ad)} seç"${S.ys.has(m.id) ? " checked" : ""}>
        <button class="yp-ad" data-kart="${m.id}"><b>${esc(m.ad)}</b><small>${esc(yerAd(m) || "Konumu belirsiz")}${m.n > 1 ? ` · ${m.n} kez önerildi` : ""}${m.kapali ? ` · <b class="kpl">kapanmış</b>` : ""}</small>${nd ? `<small class="yp-ned">${esc(nd)}</small>` : ""}</button>
        <span class="c-p">${m.gp != null ? `★ ${pn(m.gp)}` : "–"}</span><span class="c-y">${m.gy != null ? `${nf(m.gy)}<i> yorum</i>` : "–"}</span><span class="c-i">${ig ? `<a href="${esc(ig)}" target="_blank" rel="noopener">${esc(igAd(ig))}</a>` : "–"}</span><span class="c-d">${etiket(m)}</span>
        <label class="sw" title="Sitedeki haritada görünsün"><input type="checkbox" data-site="${m.id}" aria-label="${esc(m.ad)} sitede görünsün"${m.site ? " checked" : ""}${m.ele ? " disabled" : ""}><i></i></label>
        <span class="yp-is">${m.ele ? `<button class="btn btn-line btn-sm" data-is="elegeri" data-id="${m.id}">Geri getir</button>` : m.liste ? "" : `<button class="btn btn-sm" data-is="al" data-id="${m.id}">Çekime al</button><button class="yp-ele" data-is="ele" data-id="${m.id}">Ele</button>`}</span></div>`; }).join("")}${L.length > S.n ? `<button class="yp-daha" data-is="daha">${L.length - S.n} yer daha göster</button>` : ""}</div>`;
  }
  function yerSayac() { const L = yerSuz(), o = L.filter(m => m.gp != null); return `<b>${L.length} yer</b>${o.length ? ` · ortalama ★ ${pn(o.reduce((t, m) => t + +m.gp, 0) / o.length)}` : ""}${suzN() || S.q ? ` · <button class="linkish" data-is="temizle" style="margin:0">Filtreleri temizle</button>` : ""}`; }
  function yerler() {
    const D = yerSuz(true), say = k => D.filter(m => k === "hepsi" ? !m.ele : drm(m) === k).length, iller = [...new Set(M.map(m => m.il).filter(Boolean))].sort((a, b) => a.localeCompare(b, TR)), ilceler = S.fl.il ? [...new Set(M.filter(m => m.il === S.fl.il).map(m => m.ilce).filter(Boolean))].sort((a, b) => a.localeCompare(b, TR)) : [];
    const sc = (k, t, L) => `<select data-fl="${k}" aria-label="${t}"${S.fl[k] ? ' class="on"' : ""}><option value="">${t}</option>${L.map(([v, a]) => `<option value="${esc(v)}"${S.fl[k] === v ? " selected" : ""}>${esc(a)}</option>`).join("")}</select>`;
    return `<div class="yp-ust"><div><h2>Yerler</h2><p id="ysay">${yerSayac()}</p></div><div class="yp-is"><div class="yp-cip" role="group" aria-label="Görünüm"><button data-gor="liste" aria-pressed="${S.gor === "liste"}">Liste</button><button data-gor="harita" aria-pressed="${S.gor === "harita"}">Harita</button></div><button class="btn btn-line btn-sm" data-is="csv">CSV indir</button></div></div>
      <div class="yp-bar"><input type="search" id="q" aria-label="Yer ara" placeholder="Dükkân, ilçe, şehir, @instagram ya da öneri notu ara" value="${esc(S.q)}"><button class="btn btn-line btn-sm yp-fac" data-is="filtreac" aria-expanded="${S.fac}">Filtrele${suzN() ? " · " + suzN() : ""}</button></div>
      <div class="yp-fl${S.fac ? " acik" : ""}">${sc("il", "Bütün şehirler", iller.map(i => [i, i]))}${ilceler.length ? sc("ilce", "Bütün ilçeler", ilceler.map(i => [i, i])) : ""}${Object.entries(SEC).map(([k, [t, L]]) => sc(k, t, L)).join("")}
        <select id="sira" aria-label="Sıralama">${[["yeni:-1", "En yeni önce"], ["puan:-1", "Puanı yüksek önce"], ["yorum:-1", "Çok yorumlu önce"], ["oneri:-1", "Çok önerilen önce"], ["ad:1", "Ada göre"]].map(([v, t]) => `<option value="${v}"${S.sira + ":" + S.yon === v ? " selected" : ""}>${t}</option>`).join("")}</select></div>
      <div class="yp-hz"><span>Hızlı bak:</span>${HAZIR.map(([t, f], i) => `<button data-hz="${i}" aria-pressed="${JSON.stringify({ ...BOS, ...f }) === JSON.stringify(S.fl)}">${t}</button>`).join("")}</div>
      <div class="yp-bar"><div class="yp-cip kaydir" role="group" aria-label="Durum">${[["hepsi", "Hepsi"], ...Object.entries(DUR)].map(([k, t]) => `<button data-f="${k}" aria-pressed="${S.f === k}">${t} ${say(k)}</button>`).join("")}</div></div>
      ${S.gor === "harita" ? `<div class="yp-lej">${[["", "Karar bekleyen"], ["on2", "Çekime alınan"], ["ck", "Çekilen"]].map(([c, t]) => `<span><i class="${c}"></i>${t}</span>`).join("")}</div><div class="yp-map buyuk" id="harita"></div>` : `<div id="yl">${yerListe()}</div>`}`;
  }
  function yerTaz() { S.n = 40; const s = $("#ysay"); if (s) s.innerHTML = yerSayac(); if (S.gor === "harita") harita(yerSuz(), "yer"); else $("#yl").innerHTML = yerListe(); }
  function csv(ad, bas, L) {
    const h = v => { v = String(v ?? ""); if (/^[=+\-@\t]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }, a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + [bas, ...L].map(r => r.map(h).join(";")).join("\r\n")], { type: "text/csv;charset=utf-8" })); a.download = ad + ".csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  const yerCsv = L => csv("yerler", ["Dükkân", "Şehir", "İlçe", "Google puanı", "Yorum sayısı", "Instagram", "Telefon", "İnternet sitesi", "Durum", "Sitede", "Google Maps"], L.map(m => [m.ad, m.il, m.ilce, m.gp == null ? "" : pn(m.gp), m.gy, m.ig, m.tel, m.web, DUR[drm(m)], m.site ? "Evet" : "Hayır", m.gurl]));
  function yerSecim(k) {
    const L = [...S.ys].map(bul).filter(Boolean); if (!L.length) { k.hidden = true; return; }
    k.innerHTML = `<span><b>${L.length} yer seçili</b></span><button class="btn btn-y" data-top="al">Çekime al</button><button class="lnk" data-top="ele">Ele</button><button class="lnk" data-top="goster">Sitede göster</button><button class="lnk" data-top="gizle">Sitede gizle</button><button class="lnk" data-top="csv">CSV indir</button><button class="lnk" data-top="sil">Vazgeç</button>`; k.hidden = false;
  }
  function toplu(t) {
    const L = [...S.ys].map(bul).filter(m => m && !(t === "ele" && cekildi(m))), n = L.length; if (t === "csv") return yerCsv(L); if (t === "sil") { S.ys.clear(); return ciz(); }
    const X = { al: ["çekim listesine alındı", m => { m.liste = true; m.ele = false; m.site = true; }], ele: ["elendi", m => { m.ele = true; m.site = false; B.forEach(b => b.L = b.L.filter(i => i !== m.id)); }], goster: ["sitede görünecek", m => { m.site = !m.ele; }], gizle: ["sitede gizlendi", m => { m.site = false; }] }[t];
    S.ys.clear(); yap(`${n} yer ${X[0]}`, () => L.forEach(X[1]));
  }

  /* ---------- 2. Çekim listesi ---------- */
  function liste() {
    const L = listede(), g = new Map(); L.forEach(m => { const k = (m.il === "İstanbul" ? m.ilce : yerAd(m)) || "Konumu belirsiz"; if (!g.has(k)) g.set(k, []); g.get(k).push(m); });
    const bostaki = M.filter(m => !m.ele && m.liste && !bolumleri(m).length).length;
    return `<div class="yp-ust"><div><h2>Çekim listesi</h2><p>Birlikte çekeceğin dükkânları listeden ya da haritadan seç, tek dokunuşla bölüm yap.</p></div>
      <div class="yp-cip" role="group" aria-label="Göster"><button data-bd="0" aria-pressed="${!S.bolumde}">Bölümü olmayanlar ${bostaki}</button><button data-bd="1" aria-pressed="${S.bolumde}">Çekilmemişlerin hepsi</button></div></div>
      ${L.length ? `<div class="yp-iki"><div class="yp-l">${[...g].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], TR)).map(([k, X]) => `<div class="yp-ilce"><span>${esc(k)} · ${X.length}</span><button data-is="ilcesec" data-ids="${X.map(m => m.id)}">Hepsini seç</button></div>${X.sort((a, b) => (b.gp ?? 0) - (a.gp ?? 0)).map(m => `<label class="yp-s${S.sec.has(m.id) ? " on" : ""}" data-s="${m.id}"><input type="checkbox" data-sec="${m.id}"${S.sec.has(m.id) ? " checked" : ""}><span class="yp-ad"><b>${esc(m.ad)}</b><small>${m.gp != null ? "★ " + String(m.gp).replace(".", ",") + " · " + nf(m.gy) + " yorum" : "Google puanı yok"} ${bolumleri(m).length ? etiket(m) : ""}</small></span><button class="yp-ele" data-kart="${m.id}">Bilgi</button></label>`).join("")}`).join("")}</div><div class="yp-map" id="harita"></div></div>`
      : `<div class="box empty">Listede bölümü olmayan dükkân kalmadı. Yerler ekranından yeni dükkân alabilirsin.</div>`}`;
  }
  function sec(id, on) { on = on ?? !S.sec.has(id); on ? S.sec.add(id) : S.sec.delete(id); const r = $(`[data-s="${id}"]`), p = $(`[data-pin="${id}"]`); if (r) { r.classList.toggle("on", on); r.querySelector("input").checked = on; } if (p) p.classList.toggle("on", on); secimCiz(); }
  function secimCiz() {
    if (S.tab === "yer" && $("#toast").hidden) return yerSecim($("#secim"));
    const k = $("#secim"), L = [...S.sec].map(bul).filter(Boolean); if (S.tab !== "liste" || !L.length || !$("#toast").hidden) { k.hidden = true; return; }
    const knm = L.filter(m => m.lat != null), yakin = knm.length ? listede().filter(m => !S.sec.has(m.id) && m.lat != null && knm.some(x => km(x, m) <= 1.5)) : [];
    k.innerHTML = `<span><b>${L.length} dükkân seçili</b></span>${yakin.length ? `<button class="lnk" data-is="ilcesec" data-ids="${yakin.map(m => m.id)}">Yakınındaki ${yakin.length} dükkânı da seç</button>` : ""}<button class="btn btn-y" data-is="yenibolum">Yeni bölüm yap</button>
      <select id="bolekle" aria-label="Var olan bölüme ekle"><option value="">Var olan bölüme ekle…</option>${B.filter(b => b.d === "planlaniyor").map(b => `<option value="${b.id}">Bölüm ${b.no} · ${esc(b.ad.replace(/^.*- Bölüm \d+ - /, ""))}</option>`).join("")}</select><button class="lnk" data-is="secsil">Vazgeç</button>`; k.hidden = false;
  }

  /* ---------- 3. Bölümler ---------- */
  const kisa = b => b.ad.replace(/^İstanbul'un En İyi Tavuk Dönerini Arıyoruz - Bölüm \d+ - /, "");
  function bolumler() {
    const kartB = b => { const e = eksik(b).length, x = b.d === "planlaniyor" ? [b.L.length ? "Planı aç" : "Dükkân ekle", "btn-line"] : b.d === "cekildi" ? [e ? "Karakter ver" : "Yayına hazır", e ? "" : "btn-o"] : ["Aç", "btn-line"];
      return `<div class="yp-b"><span class="yp-no">${b.no ?? "–"}</span><button class="yp-ad" data-bolum="${b.id}"><b>${esc(kisa(b))}</b><small>${b.L.length ? b.L.length + " dükkân" : "Henüz dükkân yok"}${b.tarih ? " · " + gun(b.tarih) : ""}${b.d === "cekildi" && e ? ` · ${e} dükkânın karakteri eksik` : ""}</small></button><span class="yp-is">${b.d === "planlaniyor" && b.tarih && b.tarih < new Date().toLocaleDateString("en-CA") ? `<span class="yp-et sari">Tarihi geçti</span>` : ""}<button class="btn btn-sm ${x[1]}" data-bolum="${b.id}">${x[0]}</button></span></div>`; };
    const bl = (d, t, s) => { const L = B.filter(b => b.d === d); return `<h3 class="yp-grup">${t} <small>${s}</small></h3>${L.length ? `<div class="yp-l">${L.map(kartB).join("")}</div>` : `<div class="box empty">${d === "yayinda" ? "Henüz yayında bölüm yok." : "Burada bölüm yok."}</div>`}`; };
    return `<div class="yp-ust"><div><h2>Bölümler</h2><p>Her bölüm bir video: planla, çek, karakterleri ver, istediğin gün yayınla.</p></div><button class="btn btn-line btn-sm" data-is="bosbolum">Boş bölüm aç</button></div>
      ${bl("cekildi", "Çekildi, yayın bekliyor", "Karakterler tamamsa istediğin zaman yayınla")}${bl("planlaniyor", "Planlanıyor", "Çekim günü ve sırası")}${bl("yayinda", "Yayında", "Dükkânları sitede görünenler")}`;
  }
  function bolum(b) {
    const L = b.L.map(bul), A = ["planlaniyor", "cekildi", "yayinda"], i = A.indexOf(b.d), kn = L.filter(m => m.lat != null), e = eksik(b), kk = L.length - e.length;
    let h = `<button class="yp-geri" data-is="bolumler">← Bütün bölümler</button><div class="yp-ust"><div><h2>Bölüm ${b.no} · ${esc(kisa(b))}</h2><p>${L.length} dükkân${b.tarih ? " · " + gun(b.tarih) : ""}</p></div></div>
      <div class="yp-yol">${["Planla", "Karakter ver", "Yayında"].map((t, j) => `<span class="${j < i ? "ok" : j === i ? "now" : ""}"${j === i ? ' aria-current="step"' : ""}>${j < i ? "✓ " : ""}${t}</span>`).join("")}</div>`;
    if (b.d === "planlaniyor") {
      const yol = kn.length > 1 && kn.length <= 10 ? `https://www.google.com/maps/dir/?api=1&origin=${kn[0].lat},${kn[0].lng}&destination=${kn[kn.length - 1].lat},${kn[kn.length - 1].lng}${kn.length > 2 ? "&waypoints=" + encodeURIComponent(kn.slice(1, -1).map(m => m.lat + "," + m.lng).join("|")) : ""}` : null;
      h += `<div class="yp-form"><label class="field" style="flex:0 1 90px"><span>No</span><input type="number" min="1" data-b="no" value="${b.no ?? ""}"></label><label class="field"><span>Bölümün adı</span><input data-b="ad" value="${esc(b.ad)}"></label><label class="field" style="flex:0 1 200px"><span>Çekim günü</span><input type="date" data-b="tarih" value="${esc(b.tarih)}"></label></div>
        ${L.length ? `<div class="yp-iki sira"><div><div class="yp-l">${L.map((m, j) => `<div class="yp-dur"><i>${j + 1}</i><button class="yp-ad" data-kart="${m.id}"><b>${esc(m.ad)}</b><small>${esc(m.ilce || m.il || "")}${m.tel ? " · " + esc(m.tel) : ""}${j && m.lat != null && L[j - 1].lat != null ? ` · önceki durağa ${km(L[j - 1], m).toFixed(1).replace(".", ",")} km` : ""}</small></button><span class="yp-is"><button class="yp-ok" data-is="yukari" data-j="${j}" aria-label="Yukarı taşı"${j ? "" : " disabled"}>↑</button><button class="yp-ok" data-is="asagi" data-j="${j}" aria-label="Aşağı taşı"${j < L.length - 1 ? "" : " disabled"}>↓</button><button class="yp-ele" data-is="cikar" data-id="${m.id}">Çıkar</button></span></div>`).join("")}</div>
          <div class="yp-alt"><button class="btn btn-line btn-sm" data-is="eklemeye">+ Listeden dükkân ekle</button>${kn.length > 2 ? `<button class="btn btn-line btn-sm" data-is="diz">En kısa yola göre diz</button>` : ""}${yol ? `<a class="btn btn-line btn-sm" href="${esc(yol)}" target="_blank" rel="noopener">Rotayı Maps'te aç ↗</a>` : ""}</div></div>
          <div class="yp-map" id="harita"></div></div><div class="yp-alt"><button class="btn btn-o" data-is="cektik">Çektik ✓</button><p>${kn.length > 1 ? `Toplam yol kuş uçuşu ${kmT(kn)} km. ` : ""}Gidemediğin dükkân olursa önce listeden çıkar, çekim listesine geri döner.</p><button class="yp-ele" data-is="dagit">Bölümü dağıt</button></div>`
        : `<div class="box empty"><p style="margin-bottom:14px">Bu bölümde henüz dükkân yok.</p><button class="btn btn-sm" data-is="eklemeye">Çekim listesinden seç</button> <button class="yp-ele" data-is="dagit">Bölümü sil</button></div>`}`;
    } else {
      h += L.map(m => `<section class="yp-kart"><header><button class="yp-ad" data-kart="${m.id}"><b>${esc(m.ad)}</b><small>${esc(yerAd(m))}</small></button>${m.k.length ? `<span class="yp-et yes">${b.d === "yayinda" ? "Sitede" : "Hazır"}</span>` : `<span class="yp-et sari">Karakter seç</span>`}</header>
        <div class="yp-kar" role="group" aria-label="${esc(m.ad)} karakterleri">${K.L.map(c => `<button data-is="kar" data-id="${m.id}" data-k="${c.k}" aria-pressed="${m.k.includes(c.k)}"><img src="${K.img(c.k)}" alt="" width="54" height="54">${esc(c.ad)}</button>`).join("")}</div>
        ${m.k.length ? `<div class="yp-kapi"><b>Kapıya yapışacak:</b>${m.k.map(k => `<button data-is="kapi" data-id="${m.id}" data-k="${k}" aria-pressed="${m.kapi.includes(k)}">${m.kapi.includes(k) ? "✓ " : ""}${esc(K.bul(k).ad)}</button>`).join("")}<span class="sm">en fazla 3</span></div>` : ""}
        <div class="yp-yor">${(C.KISILER || []).map(p => `<label class="field" style="margin:0"><span>${esc(p.ad)} ne dedi?</span><textarea data-y="${p.k}" data-id="${m.id}" placeholder="İstersen birkaç cümle">${esc(m.y[p.k] || m.y[p.k === "egemen" ? "egemen562" : "tahsin11"] || "")}</textarea></label>`).join("")}</div></section>`).join("");
      h += `<div class="yp-kart"><label class="field" style="margin:0"><span>YouTube linki <small>(yayınladıktan sonra da ekleyebilirsin)</small></span><input data-b="yt" value="${esc(b.yt)}" placeholder="https://youtu.be/…"></label>
        <div class="yp-alt">${b.d === "cekildi" ? `<button class="btn btn-o" data-is="yayinla"${kk ? "" : " disabled"}>${kk && kk === L.length ? "Yayınla" : kk ? `${kk} dükkânla yayınla` : "Önce karakter ver"}</button><p>${e.length ? `Karakteri olmayanlar sitede çıkmaz: <b>${esc(e.map(m => m.ad).join(", "))}</b>.` : `${L.length} dükkânın hepsi hazır. Yayınlayınca sitede sayfaları açılır.`}</p><button class="yp-ele" data-is="plana">Plana geri al</button>` : `<button class="btn btn-line btn-sm" data-is="yayindanal">Yayından al</button><p>${kk} dükkân sitede. Yayından alırsan gizlenir, hiçbir bilgi silinmez.</p>`}</div></div>`;
    }
    return h;
  }

  /* ---------- 4. Veriler ---------- */
  const say = (L, f) => { const o = new Map(); L.forEach(x => [].concat(f(x)).filter(Boolean).forEach(k => o.set(k, (o.get(k) || 0) + 1))); return [...o].sort((a, b) => b[1] - a[1]); };
  const cub = (L, n, d) => { L = L.slice(0, n); const mx = Math.max(1, ...L.map(x => x[1])); return L.map(([t, a]) => `<div class="yp-h"><span>${d ? `<button class="yp-ad" ${d}="${esc(t)}">${esc(t)}</button>` : esc(t)}</span><em>${a}</em><i style="width:${a / mx * 100}%"></i></div>`).join("") || `<p class="sm">Henüz veri yok.</p>`; };
  const trh = t => t ? new Date(t).toLocaleDateString(TR, { day: "numeric", month: "short", year: "numeric" }) : "";
  const ROL = { ekip: "Çekim ekibi", puanci: "Karakter seçici", yonetici: "Süper yönetici" };
  const tablo = (h, L) => L.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${L.map(r => `<tr>${r.map(x => `<td>${esc(x ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="box empty">Henüz kayıt yok.</div>`;
  const recY = r => Object.entries(r.secimler || {}).filter(([k]) => k !== "not").flatMap(([, v]) => v).filter(v => typeof v === "string" && v).join(", ");
  function veriler() {
    const A = M.filter(m => !m.ele), T = { ozet: "Özet", haber: `Haber bekleyenler ${V.BEK.length}`, doner: `Tasarlanan dönerler ${V.R.length}`, ekip: `Ekip ${V.E.length}` };
    let h = `<div class="yp-ust"><div><h2>Veriler</h2><p>Sitenin topladığı her şey.</p></div>${S.vt === "haber" || S.vt === "doner" ? `<button class="btn btn-line btn-sm" data-is="vcsv">CSV indir</button>` : S.vt === "ekip" ? `<a class="btn btn-line btn-sm" href="/panel.html">Kişi ekle, şifre değiştir ↗</a>` : ""}</div>
      <div class="yp-bar"><div class="yp-cip kaydir" role="group" aria-label="Bölüm">${Object.entries(T).map(([k, t]) => `<button data-vt="${k}" aria-pressed="${S.vt === k}">${t}</button>`).join("")}</div></div>`;
    if (S.vt === "haber") return h + tablo(["Tarih", "E-posta", "Telefon", "Şehir"], V.BEK.map(b => [trh(b.created_at), b.eposta, b.telefon, [b.ilce, b.il].filter(Boolean).join(", ")]));
    if (S.vt === "doner") return h + tablo(["Tarih", "Şehir", "Seçimleri"], V.R.map(r => [trh(r.created_at), [r.ilce, r.il].filter(Boolean).join(", ") || "Yazmamış", recY(r)]));
    if (S.vt === "ekip") return h + tablo(["Kişi", "Kullanıcı adı", "Yetkisi", "Erişimi"], V.E.map(e => [e.ad, e.kullanici_adi, ROL[e.rol] || e.rol, e.aktif ? "Açık" : "Kapalı"]));
    const ek = [["Google puanı eksik", { puan: "yok" }, A.filter(m => m.gp == null).length], ["Instagram'ı eksik", { ig: "yok" }, A.filter(m => !m.ig).length], ["Sitede görünmeyen", { site: "yok" }, A.filter(m => !m.site).length]], tum = say(V.R, r => ["ekmek", "sos", "aci", "garnitur", "tavuk"].flatMap(k => (r.secimler || {})[k] || []));
    return h + `<div class="yp-sayi">${[[A.length, "yer"], [A.filter(m => m.site).length, "sitede görünen"], [A.filter(cekildi).length, "çekilen"], [A.filter(yayinda).length, "yayında"], [V.R.length, "tasarlanan döner"], [V.BEK.length, "haber bekleyen"]].map(([n, t]) => `<div><b>${nf(n)}</b><span>${t}</span></div>`).join("")}</div>
      <div class="yp-uc"><div class="box"><h3>Tamamlanacaklar</h3>${ek.map(([t, f, n]) => `<button class="yp-ek" data-fk='${JSON.stringify(f)}'><span>${t}</span><b>${n}</b></button>`).join("")}</div>
      <div class="box"><h3>Google'da en sevilenler</h3>${A.filter(m => m.gy >= 100).sort((a, b) => b.gp - a.gp || b.gy - a.gy).slice(0, 6).map(m => `<button class="yp-ek" data-kart="${m.id}"><span>${esc(m.ad)}</span><b>★ ${pn(m.gp)}</b></button>`).join("")}</div>
      <div class="box"><h3>En çok önerilenler</h3>${A.filter(m => m.n > 1).sort((a, b) => b.n - a.n).slice(0, 6).map(m => `<button class="yp-ek" data-kart="${m.id}"><span>${esc(m.ad)}</span><b>${m.n} kez</b></button>`).join("") || `<p class="sm">Henüz birden çok önerilen yer yok.</p>`}</div>
      <div class="box"><h3>Yerlerin şehirleri</h3>${cub(say(A, m => m.il), 8, "data-sehir")}</div><div class="box"><h3>Tasarlanan dönerlerde en çok seçilenler</h3>${cub(tum, 8)}</div><div class="box"><h3>Verdiğimiz karakterler</h3>${cub(say(A, m => m.k.map(k => K.bul(k).ad)), 10)}</div></div>`;
  }

  /* ---------- dükkân bilgisi (her ekrandan aynı pencere) ---------- */
  const sirada = (id, y) => { if (S.tab !== "yer") return null; const L = yerSuz(), i = L.findIndex(m => m.id === id); return i < 0 ? null : L[i + y] || null; };
  function kart(id) {
    const m = bul(id); if (!m) return; const g = GY.get(m.id) || {}, on = sirada(id, -1), so = sirada(id, 1);
    const ln = [[url(m.gurl), "Google Maps"], [m.lat != null ? `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}` : null, "Yol tarifi"], [url(m.ig), "Instagram"], [url(m.web), "İnternet sitesi"]].filter(x => x[0]);
    modal(m.ad, `<div class="yp-d" data-acik="${m.id}"><p>${etiket(m)} <span class="sm">${{ ziyaretci: "Ziyaretçi önerdi", ben: "Biz ekledik", insta: "Instagram listesinden" }[m.kay]}, ${trh(m.t)}</span></p>
      <div class="yp-iri"><div><b>${m.gp != null ? "★ " + pn(m.gp) : "–"}</b><span>Google puanı</span></div><div><b>${m.gy != null ? nf(m.gy) : "–"}</b><span>yorum</span></div><div><b>${m.n}</b><span>öneri</span></div></div>
      ${m.gp == null ? `<p><button class="btn btn-line btn-sm" data-is="puangetir">Puanı ve yorumları Google'dan getir</button></p>` : ""}${m.kapali ? `<p class="kpl"><b>Google'a göre kapanmış.</b></p>` : ""}
      <p>${esc(m.adres || yerAd(m) || "Konumu belirsiz")}${m.tel ? `<br><a href="tel:${esc(m.tel.replace(/[^\d+]/g, ""))}">${esc(m.tel)}</a>` : ""}</p>
      ${Array.isArray(m.saat) && m.saat.length ? `<details><summary>Çalışma saatleri</summary>${m.saat.map(s => `<div class="sm">${esc(s)}</div>`).join("")}</details>` : ""}<div class="yp-lnk">${ln.map(([u, t]) => `<a class="btn btn-line btn-sm" href="${esc(u)}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</div>
      <div class="yp-alt">${m.ele ? `<button class="btn btn-sm" data-is="elegeri" data-id="${m.id}">Geri getir</button>` : !m.liste ? `<button class="btn btn-sm" data-is="al" data-id="${m.id}">Çekime al</button><button class="yp-ele" data-is="ele" data-id="${m.id}">Ele</button>` : !bolumleri(m).length ? `<button class="btn btn-line btn-sm" data-is="listeden" data-id="${m.id}">Çekim listesinden çıkar</button>` : bolumleri(m).map(b => `<button class="btn btn-line btn-sm" data-bolum="${b.id}">Bölüm ${b.no}'${ekI(b.no)} aç</button>`).join("")}</div>
      ${m.ned.length ? `<h4>Neden önerildi?</h4>${m.ned.slice(0, 6).map(([t, k]) => { const u = (t.match(/https:\/\/www\.instagram\.com\/p\/[\w-]+\/?/) || [])[0]; return `<blockquote>${esc(t.replace(/\s*\(Instagram: https?:\S+\)/, ""))}${u ? `<br><a href="${esc(u)}" target="_blank" rel="noopener">Instagram gönderisi ↗</a>` : ""}${k && !u ? `<br><small>${esc(k)}</small>` : ""}</blockquote>`; }).join("")}` : ""}
      ${(g.yorumlar || []).filter(r => r.metin).length ? `<h4>Google'da ne diyorlar?</h4>${g.yorumlar.filter(r => r.metin).slice(0, 5).map(r => `<blockquote><b>★ ${esc(r.puan ?? "")}</b> <small>${esc(r.yazar)} · ${esc(r.zaman)}</small><br>${esc(r.metin.length > 320 ? r.metin.slice(0, 320) + "…" : r.metin)}</blockquote>`).join("")}` : ""}
      ${m.k.length ? `<h4>Karakterleri</h4><div class="krz-l" style="margin:0">${m.k.map(k => K.rozet(k)).join("")}</div>` : ""}
      <h4>Düzenle</h4><label class="field"><span>Instagram</span><input data-ig="${m.id}" value="${esc(m.ig || "")}" placeholder="@hesap ya da link"></label><label class="field"><span>Notum <small>(sadece panelde görünür)</small></span><textarea data-not="${m.id}" rows="2">${esc(m.not)}</textarea></label>
      <label class="yp-kontrol"><input type="checkbox" data-site="${m.id}"${m.site ? " checked" : ""}${m.ele ? " disabled" : ""}> Sitedeki haritada görünsün</label>
      ${on || so ? `<div class="yp-gez"><button class="btn btn-line btn-sm" data-kart="${on ? on.id : ""}"${on ? "" : " disabled"}>← Önceki</button><button class="btn btn-line btn-sm" data-kart="${so ? so.id : ""}"${so ? "" : " disabled"}>Sonraki →</button></div>` : ""}</div>`);
    $("#modal .modal-card").scrollTop = 0;
  }
  const ekI = n => ({ 0: "u", 1: "i", 2: "yi", 3: "ü", 4: "ü", 5: "i", 6: "yı", 7: "yi", 8: "i", 9: "u" }[n % 10 || (n % 100 === 10 ? 9 : n % 100 === 20 ? 2 : 0)]);
  const yerEkle = () => modal("Yer ekle", `<label class="field"><span>Google Maps linkleri ya da dükkân adları <small>(her satıra bir tane, istediğin kadar)</small></span><textarea id="ye" rows="6" placeholder="https://maps.app.goo.gl/…&#10;Dönerci Ayhan Usta Sakarya"></textarea></label><label class="yp-kontrol"><input type="checkbox" id="yel" checked> Doğrudan çekim listeme al</label><div class="yp-alt"><button class="btn btn-sm" data-is="yerkaydet">Ekle</button><p>Gerçek panelde ad, adres, konum ve puan Google'dan kendiliğinden dolar. Taslakta sadece yazdığın görünür.</p></div>`);

  /* ---------- çizim ve olaylar ---------- */
  function ciz() {
    $$("#tabs [data-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === S.tab)));
    $("#n-yer").textContent = M.filter(m => !m.ele).length; $("#n-liste").textContent = M.filter(m => !m.ele && m.liste && !bolumleri(m).length).length; $("#n-bolum").textContent = B.filter(b => b.d === "cekildi").length;
    const b = S.tab === "bolum" && S.bolum ? bbul(S.bolum) : null;
    el.innerHTML = S.tab === "yer" ? yerler() : S.tab === "liste" ? liste() : S.tab === "veri" ? veriler() : b ? bolum(b) : bolumler();
    if (S.tab === "yer" && S.gor === "harita") harita(yerSuz(), "yer"); else if (S.tab === "liste") harita(listede(), "sec"); else if (b && b.d === "planlaniyor") harita(b.L.map(bul), "sira");
    secimCiz();
  }
  const git = (t, b) => { S.tab = t; S.bolum = b || null; kapat(); ciz(); scrollTo(0, 0); };
  function yeniBolum(ids) { const no = Math.max(0, ...B.map(b => b.no || 0)) + 1, id = Date.now(), ilk = ids.length ? bul(ids[0]) : null; B.push({ id, no, ad: ilk ? [...new Set(ids.map(i => bul(i).ilce || bul(i).il))].slice(0, 3).join(" - ") : "Yeni bölüm", d: "planlaniyor", yt: "", tarih: "", L: kisaDiz(ids) }); S.sec.clear(); S.tab = "bolum"; S.bolum = id; return no; }
  const acikSonra = id => $("#modal").hidden || !$(`[data-acik="${id}"]`) ? null : sirada(id, 1);
  const IS = {
    temizle: () => { S.fl = { ...BOS }; S.q = ""; ciz(); }, filtreac: () => { S.fac = !S.fac; ciz(); }, csv: () => yerCsv(yerSuz()), puangetir: () => yap("Gerçek panelde puan, yorumlar ve saatler Google'dan dolar", () => {}, true),
    vcsv: () => S.vt === "haber" ? csv("haber-bekleyenler", ["Tarih", "E-posta", "Telefon", "Şehir", "İlçe"], V.BEK.map(b => [trh(b.created_at), b.eposta, b.telefon, b.il, b.ilce])) : csv("tasarlanan-donerler", ["Tarih", "Şehir", "İlçe", "Seçimleri"], V.R.map(r => [trh(r.created_at), r.il, r.ilce, recY(r)])),
    geri, yerekle: yerEkle, daha: () => { S.n += 40; $("#yl").innerHTML = yerListe(); }, bolumler: () => git("bolum"),
    al: d => { const m = bul(+d.id), z = acikSonra(m.id); kapat(); yap(`${m.ad} çekim listesine alındı`, () => { m.liste = true; m.site = true; }); if (z) kart(z.id); },
    ele: d => { const m = bul(+d.id), z = acikSonra(m.id); kapat(); yap(`${m.ad} elendi, sitede görünmez`, () => { m.ele = true; m.site = false; }); if (z) kart(z.id); },
    elegeri: d => { const m = bul(+d.id); kapat(); yap(`${m.ad} geri geldi`, () => { m.ele = false; }); },
    listeden: d => { const m = bul(+d.id); kapat(); S.sec.delete(m.id); yap(`${m.ad} listeden çıktı`, () => { m.liste = false; }); },
    ilcesec: d => d.ids.split(",").forEach(i => sec(+i, true)), secsil: () => { S.sec.clear(); ciz(); },
    yenibolum: () => { const ids = [...S.sec]; yap("Yeni bölüm hazır, sıra en kısa yola göre dizildi", () => yeniBolum(ids)); scrollTo(0, 0); },
    bosbolum: () => yap("Boş bölüm açıldı", () => yeniBolum([])),
    eklemeye: () => { S.bolumde = false; git("liste"); },
    yukari: d => { const b = bbul(S.bolum), j = +d.j; yap("Sıra değişti", () => { [b.L[j - 1], b.L[j]] = [b.L[j], b.L[j - 1]]; }); }, asagi: d => IS.yukari({ j: +d.j + 1 }),
    diz: () => { const b = bbul(S.bolum); yap("En kısa yola göre dizildi", () => { b.L = kisaDiz(b.L); }); },
    cikar: d => { const b = bbul(S.bolum), m = bul(+d.id); yap(`${m.ad} bölümden çıktı`, () => { b.L = b.L.filter(i => i !== m.id); m.liste = true; }); },
    dagit: () => { const b = bbul(S.bolum); yap(`Bölüm ${b.no} dağıtıldı, dükkânlar çekim listesinde`, () => { B = B.filter(x => x !== b); S.bolum = null; }); },
    cektik: () => { const b = bbul(S.bolum); yap(`Bölüm ${b.no} çekildi, şimdi karakterleri ver`, () => { b.d = "cekildi"; }); scrollTo(0, 0); }, plana: () => { const b = bbul(S.bolum); yap("Plana geri alındı", () => { b.d = "planlaniyor"; }); },
    yayinla: () => { const b = bbul(S.bolum); yap(`Bölüm ${b.no} yayında`, () => { b.d = "yayinda"; }); scrollTo(0, 0); }, yayindanal: () => { const b = bbul(S.bolum); yap("Yayından alındı, dükkânlar sitede gizlendi", () => { b.d = "cekildi"; }); },
    kar: d => { const m = bul(+d.id), k = d.k, v = m.k.includes(k); yap(v ? `${K.bul(k).ad} kaldırıldı` : `${m.ad}: ${K.bul(k).ad}`, () => { m.k = v ? m.k.filter(x => x !== k) : [...m.k, k]; m.kapi = m.kapi.filter(x => m.k.includes(x)); }); },
    kapi: d => { const m = bul(+d.id), k = d.k, v = m.kapi.includes(k); if (!v && m.kapi.length >= 3) return yap("Kapıya en fazla 3 sticker yapışır", () => {}, true); yap(v ? "Kapıdan kaldırıldı" : `Kapıya: ${K.bul(k).ad}`, () => { m.kapi = v ? m.kapi.filter(x => x !== k) : [...m.kapi, k]; }); },
    yerkaydet: () => { const L = $("#ye").value.split("\n").map(s => s.trim()).filter(Boolean), al = $("#yel").checked; if (!L.length) return $("#ye").focus(); kapat(); S.tab = "yer"; S.f = al ? "liste" : "bekleyen"; S.sira = "yeni"; S.yon = -1; S.gor = "liste"; S.q = ""; S.fl = { ...BOS };
      yap(`${L.length} yer eklendi`, () => L.forEach((s, i) => M.push({ id: -(Date.now() + i), ad: url(s) ? "Google'dan gelecek yer" : s, il: null, ilce: null, gp: null, gy: null, lat: null, lng: null, adres: null, ig: null, web: null, kapali: false, kay: "ben", gurl: url(s), not: "", ned: [], n: 1, t: new Date().toISOString(), ele: false, site: true, liste: al, k: [], kapi: [], y: {} }))); }
  };
  document.addEventListener("click", e => {
    if (e.target.closest("[data-kapat]")) return kapat();
    const t = e.target.closest("[data-is],[data-kart],[data-bolum],[data-f],[data-bd],[data-sira],[data-gor],[data-hz],[data-top],[data-vt],[data-fk],[data-sehir],#tabs [data-tab]"); if (!t) return; const d = t.dataset;
    if (d.is) return IS[d.is](d);
    if (d.kart) { e.preventDefault(); return kart(+d.kart); }
    if (d.bolum) return git("bolum", +d.bolum);
    if (d.f) { S.f = d.f; S.n = 40; return ciz(); }
    if (d.sira) { if (S.sira === d.sira) S.yon *= -1; else { S.sira = d.sira; S.yon = d.sira === "ad" ? 1 : -1; } return ciz(); }
    if (d.gor) { S.gor = d.gor; S.ys.clear(); return ciz(); }
    if (d.hz) { const f = { ...BOS, ...HAZIR[+d.hz][1] }; S.fl = JSON.stringify(f) === JSON.stringify(S.fl) ? { ...BOS } : f; return ciz(); }
    if (d.top) return toplu(d.top);
    if (d.vt) { S.vt = d.vt; return ciz(); }
    if (d.fk || d.sehir) { S.fl = { ...BOS, ...(d.fk ? JSON.parse(d.fk) : { il: d.sehir }) }; S.f = "hepsi"; S.q = ""; S.gor = "liste"; return git("yer"); }
    if (d.bd) { S.bolumde = d.bd === "1"; S.sec.clear(); return ciz(); }
    if (d.tab) git(d.tab);
  });
  document.addEventListener("input", e => { if (e.target.id === "q") { S.q = e.target.value; yerTaz(); } });
  document.addEventListener("change", e => {
    const x = e.target, d = x.dataset;
    if (x.id === "sira") { const [a, b] = x.value.split(":"); S.sira = a; S.yon = +b; ciz(); }
    else if (d.fl) { S.fl[d.fl] = x.value; if (d.fl === "il") S.fl.ilce = ""; S.n = 40; ciz(); }
    else if ("hep" in d) { yerSuz().forEach(m => x.checked ? S.ys.add(m.id) : S.ys.delete(m.id)); ciz(); }
    else if (d.ys) { x.checked ? S.ys.add(+d.ys) : S.ys.delete(+d.ys); x.closest(".yp-tr").classList.toggle("on", x.checked); secimCiz(); }
    else if (d.ig) yap("Instagram kaydedildi", () => { const v = x.value.trim(); bul(+d.ig).ig = /^@?[\w.]{1,30}$/.test(v) ? "https://www.instagram.com/" + v.replace("@", "") + "/" : url(v); });
    else if (d.sec) sec(+d.sec, x.checked);
    else if (x.id === "bolekle" && x.value) { const b = bbul(+x.value), n = S.sec.size; yap(`${n} dükkân Bölüm ${b.no}'${ekE(b.no)} eklendi`, () => { S.sec.forEach(i => { if (!b.L.includes(i)) b.L.push(i); }); S.sec.clear(); S.tab = "bolum"; S.bolum = b.id; }); scrollTo(0, 0); }
    else if (d.b) { const b = bbul(S.bolum); yap("Kaydedildi", () => { b[d.b] = d.b === "no" ? (+x.value || b.no) : x.value.trim() || (d.b === "ad" ? b.ad : ""); }); }
    else if (d.y) yap("Yorum kaydedildi", () => { bul(+d.id).y[d.y] = x.value; }, true);
    else if (d.not) yap("Not kaydedildi", () => { bul(+d.not).not = x.value; }, true);
    else if (d.site) yap(x.checked ? "Sitede görünecek" : "Sitede gizlendi", () => { bul(+d.site).site = x.checked; });
  });
  const ekE = n => ({ 0: "a", 1: "e", 2: "ye", 3: "e", 4: "e", 5: "e", 6: "ya", 7: "ye", 8: "e", 9: "a" }[n % 10 || (n % 100 === 20 ? 2 : 0)]);
  document.addEventListener("keydown", e => { if (e.key === "Escape") return kapat(); const a = $("[data-acik]"); if (!a || $("#modal").hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const z = e.key === "ArrowRight" ? sirada(+a.dataset.acik, 1) : e.key === "ArrowLeft" ? sirada(+a.dataset.acik, -1) : null; if (z) kart(z.id); });
  yukle().then(ok => { if (ok) ciz(); }).catch(err => { console.warn(err); el.innerHTML = `<p class="empty">Veriler okunamadı: ${esc(err.message)}. Sayfayı yenilemeyi dene.</p>`; });
})();
