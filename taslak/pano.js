/* Taslak: aşama panosu. Gerçek verileri okur, hiçbir şey yazmaz. */
(function () {
  "use strict";
  const C = window.SITE_CONFIG || {}, K = window.KARAKTER, TR = "tr-TR";
  const db = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { persistSession: true, storageKey: "etd-panel" } });
  const $ = s => document.querySelector(s), el = $("#icerik");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lc = s => String(s || "").toLocaleLowerCase(TR);
  const fP = p => p == null ? "–" : String(Math.round(p * 10) / 10).replace(".", ",");
  const nf = n => Number(n || 0).toLocaleString(TR);
  const ASAMA = [["yeni", "Yeni öneri", "#8A91AB"], ["rota", "Rotada", "#FF6A00"], ["bolum", "Bölümde", "#2340B8"], ["cekildi", "Çekildi", "#7B3FBF"], ["yayinda", "Yayında", "#17804A"]];
  const AD = Object.fromEntries(ASAMA.map(a => [a[0], a[1]])), RENK = Object.fromEntries(ASAMA.map(a => [a[0], a[2]]));
  const SONRAKI = { yeni: "Rotaya al", rota: "Bölüme ekle", bolum: "Çekildi işaretle", cekildi: "Bölümü yayına al", yayinda: "Sayfasını aç" };
  const DUR = { planlaniyor: "Planlanıyor", cekildi: "Çekildi", yayinda: "Yayında" };
  const S = { tab: "dukkan", gor: "pano", q: "", il: "", bol: "", sira: "google", ters: true, bolum: null, gizli: false };
  let M = [], B = [], map = null;

  const toast = m => { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200); };
  const taslak = m => toast((m ? m + " · " : "") + "taslak, kaydedilmedi");
  const modal = (t, h) => { $("#modal-title").textContent = t; $("#modal-body").innerHTML = h; $("#modal").hidden = false; };
  document.addEventListener("click", e => { if (e.target.closest("[data-close]")) $("#modal").hidden = true; });

  function asama(m) {
    if (m.yayinda) return "yayinda";
    if (m.cekildi) return "cekildi";
    if (m.bolumler.length) return "bolum";
    if (m.durum === "listede" || m.durum === "gidildi") return "rota";
    return "yeni";
  }

  async function yukle() {
    const { data: { session } } = await db.auth.getSession();
    if (!session) {
      el.innerHTML = `<div class="pn-giris box"><h2 style="font-size:24px;margin-bottom:8px">Önce panele giriş yap</h2><p class="hint" style="margin:0 0 16px">Taslak, bugünkü yönetim panelindeki girişini kullanıp gerçek verilerini okur. Giriş yapıp bu sayfaya geri dön.</p><a class="btn btn-sm" href="/panel.html">Yönetim paneline git</a></div>`;
      return false;
    }
    const q = (t, s) => db.from(t).select(s).limit(2000).then(r => r.data || []);
    const [O, BO, BM, ME, Z, G, P] = await Promise.all([
      q("mekan_onerileri", "id,mekan_adi,google_ad,il,ilce,durum,google_puan,google_yorum,rota_puani,lat,lng,google_adres,adres,instagram,google_place_id,google_url,neden,takma_ad,yonetici_notu,karakterler,kapi,created_at"),
      q("bolumler", "id,no,baslik,durum,youtube_url,cekim_tarihi"),
      q("bolum_mekanlari", "bolum_id,oneri_id,sira"),
      q("mekanlar", "id,oneri_id,yayinda,google_place_id"),
      q("cekim_ziyaret", "oneri_id,cekildi_at"),
      q("google_yerler", "place_id,telefon,saatler"),
      q("cekim_puanlari", "oneri_id,kisi,yorum"),
    ]);
    B = BO.sort((a, b) => a.no - b.no);
    const bolOf = id => BM.filter(x => x.oneri_id === id).map(x => x.bolum_id);
    // Aynı Google yerine gelen önerileri tek dükkân say
    const grup = new Map();
    O.forEach(o => { const k = o.google_place_id || "o" + o.id; (grup.get(k) || grup.set(k, []).get(k)).push(o); });
    M = [...grup.values()].map(L => {
      L.sort((a, b) => (bolOf(b.id).length - bolOf(a.id).length) || a.id - b.id);
      const o = L[0], ids = L.map(x => x.id), g = G.find(x => x.place_id && x.place_id === o.google_place_id) || {};
      const me = ME.find(x => ids.includes(x.oneri_id) || (x.google_place_id && x.google_place_id === o.google_place_id));
      const m = {
        id: o.id, ids, ad: o.google_ad || o.mekan_adi, il: o.il, ilce: o.ilce, durum: L.some(x => x.durum !== "uygun_degil") ? (L.find(x => x.durum !== "uygun_degil") || o).durum : "uygun_degil",
        gp: o.google_puan, gy: o.google_yorum, rp: L.map(x => x.rota_puani).find(x => x != null) ?? null, lat: o.lat, lng: o.lng,
        adres: o.google_adres || o.adres, ig: o.instagram, gurl: o.google_url, not: o.yonetici_notu || "", tel: g.telefon, saat: g.saatler,
        n: L.length, nedenler: L.filter(x => x.neden && x.neden.trim()).map(x => ({ t: x.neden, kim: x.takma_ad })),
        karakterler: o.karakterler || [], kapi: o.kapi || [],
        bolumler: [...new Set(ids.flatMap(bolOf))], cekildi: Z.some(z => ids.includes(z.oneri_id) && z.cekildi_at),
        yayinda: !!(me && me.yayinda), mekanId: me && me.id, yorumlar: P.filter(p => ids.includes(p.oneri_id) && p.yorum),
      };
      m.a = asama(m);
      return m;
    });
    return true;
  }

  const bolAd = id => { const b = B.find(x => x.id === id); return b ? "Bölüm " + b.no : "?"; };
  const gorunen = () => M.filter(m => (S.gizli ? m.durum === "uygun_degil" : m.durum !== "uygun_degil"))
    .filter(m => !S.q || lc(m.ad + " " + m.ilce + " " + m.il).includes(lc(S.q)))
    .filter(m => !S.il || m.il === S.il).filter(m => !S.bol || m.bolumler.includes(+S.bol));
  const siraFn = { google: m => m.gp ?? -1, yorum: m => m.gy ?? -1, oneri: m => m.n, rota: m => m.rp ?? -1, ad: m => lc(m.ad) };
  const sirala = L => L.slice().sort((a, b) => { const x = siraFn[S.sira](a), y = siraFn[S.sira](b); return (x > y ? 1 : x < y ? -1 : 0) * (S.ters ? -1 : 1); });

  function cipler(m) {
    return `<span class="pn-m">${m.gp != null ? `<span class="pn-c g">★ ${fP(m.gp)} · ${nf(m.gy)}</span>` : ""}${m.n > 1 ? `<span class="pn-c r">${m.n} öneri</span>` : ""}${m.rp != null ? `<span class="pn-c">Rota ${fP(m.rp)}</span>` : ""}${m.bolumler.map(b => `<span class="pn-c b">${bolAd(b)}</span>`).join("")}</span>`;
  }
  const kartK = m => `<button class="pn-k" data-m="${m.id}"><b>${esc(m.ad)}</b><small>${esc([m.ilce, m.il].filter(Boolean).join(", "))}</small>${cipler(m)}
    ${m.karakterler.length ? `<span class="pn-m">${K.sirali(m).slice(0, 3).map(k => `<span class="pn-c ok">${esc(K.bul(k).ad)}</span>`).join("")}</span>` : ""}
    <span class="pn-nx" data-nx="${m.id}">${SONRAKI[m.a]} →</span></button>`;

  function arac() {
    const iller = [...new Set(M.map(m => m.il).filter(Boolean))].sort((a, b) => a.localeCompare(b, TR));
    return `<div class="pn-bar">
      <div class="pn-gor" role="group">${[["pano", "Pano"], ["liste", "Liste"], ["harita", "Harita"]].map(([k, t]) => `<button data-gor="${k}" aria-pressed="${S.gor === k}">${t}</button>`).join("")}</div>
      <input type="search" id="q" placeholder="Dükkân, ilçe ara" value="${esc(S.q)}">
      <select id="f-il"><option value="">Tüm iller</option>${iller.map(i => `<option${S.il === i ? " selected" : ""}>${esc(i)}</option>`).join("")}</select>
      <select id="f-bol"><option value="">Tüm bölümler</option>${B.map(b => `<option value="${b.id}"${+S.bol === b.id ? " selected" : ""}>Bölüm ${b.no} · ${esc(b.baslik).slice(0, 40)}</option>`).join("")}</select>
      <select id="f-sira">${[["google", "Sırala: Google puanı"], ["yorum", "Sırala: yorum sayısı"], ["oneri", "Sırala: öneri sayısı"], ["rota", "Sırala: rota puanım"], ["ad", "Sırala: ad"]].map(([k, t]) => `<option value="${k}"${S.sira === k ? " selected" : ""}>${t}</option>`).join("")}</select>
      <button class="btn btn-y btn-sm" data-t="Google Maps linkini yapıştırınca dükkân ‘Yeni’ sütununa düşer">+ Google Maps linkiyle ekle</button>
    </div>`;
  }

  function dukkanlar() {
    const L = sirala(gorunen()), gz = M.filter(m => m.durum === "uygun_degil").length;
    let h = `<div class="p-head"><h2>Dükkânlar</h2><p class="hint" style="margin:0">${S.gizli ? "Uygun değil diye gizlenenler" : "Her dükkân sütunlarda soldan sağa ilerler. Karta tıkla: her şeyi orada."}</p></div>` + arac();
    if (S.gor === "pano") {
      h += `<div class="pn-cols">${ASAMA.map(([k, t, r]) => { const X = L.filter(m => m.a === k); return `<div class="pn-col" data-a="${k}"><h3><span style="color:${r}">● </span>${t}<em>${X.length}</em></h3><div class="pn-l">${X.map(kartK).join("") || `<p class="empty" style="padding:8px">Boş</p>`}</div></div>`; }).join("")}</div>`;
    } else if (S.gor === "liste") {
      const th = (k, t) => `<th class="pn-th${S.sira === k ? " on" : ""}" data-sira="${k}">${t}${S.sira === k ? (S.ters ? " ↓" : " ↑") : ""}</th>`;
      h += `<div class="tbl-wrap"><table class="tbl"><thead><tr>${th("ad", "Dükkân")}<th>Aşama</th>${th("google", "Google")}${th("yorum", "Yorum")}${th("oneri", "Öneri")}${th("rota", "Rota puanım")}<th>Bölüm</th></tr></thead><tbody>
        ${L.map(m => `<tr class="row" data-m="${m.id}"><td><div class="nm">${esc(m.ad)}</div><div class="sm">${esc([m.ilce, m.il].filter(Boolean).join(", "))}</div></td><td><span class="pn-c" style="color:${RENK[m.a]}">● ${AD[m.a]}</span></td><td class="num">${fP(m.gp)}</td><td class="num">${m.gy != null ? nf(m.gy) : "–"}</td><td class="num">${m.n}</td><td class="num">${fP(m.rp)}</td><td>${m.bolumler.map(b => `<span class="pn-c b">${bolAd(b)}</span>`).join(" ")}</td></tr>`).join("")}
      </tbody></table></div>`;
    } else {
      h += `<div class="pn-leg">${ASAMA.map(([, t, r]) => `<span><i style="background:${r}"></i>${t}</span>`).join("")}</div><div class="pn-map" id="pn-map"></div>`;
    }
    h += `<p class="hint" style="margin-top:14px"><button class="linkish" data-gizli style="margin:0">${S.gizli ? "← Dükkânlara dön" : `Uygun değil diye gizlenenler (${gz})`}</button></p>`;
    return h;
  }

  function haritaKur() {
    const box = $("#pn-map"); if (!box) return;
    if (!window.maplibregl) { box.innerHTML = `<p class="empty">Harita yükleniyor…</p>`; return setTimeout(haritaKur, 400); }
    if (map) { map.remove(); map = null; }
    const L = gorunen().filter(m => m.lat != null && m.lng != null);
    map = new maplibregl.Map({ container: box, style: "https://tiles.openfreemap.org/styles/positron", center: [29.0, 41.03], zoom: 10, attributionControl: { compact: true } });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }));
    L.forEach(m => { const d = document.createElement("div"); d.className = "pn-pin"; d.style.background = RENK[m.a]; d.title = m.ad; d.addEventListener("click", () => kart(m.id));
      new maplibregl.Marker({ element: d }).setLngLat([m.lng, m.lat]).addTo(map); });
    if (L.length) { const bb = new maplibregl.LngLatBounds(); L.forEach(m => bb.extend([m.lng, m.lat])); map.fitBounds(bb, { padding: 40, maxZoom: 14, duration: 0 }); }
  }

  function kart(id) {
    const m = M.find(x => x.id === id); if (!m) return;
    const i = ASAMA.findIndex(a => a[0] === m.a);
    const rota = m.lat != null ? `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}` : null;
    const ig = m.ig && /^https?:/.test(m.ig) ? m.ig : null;
    modal(m.ad, `<div class="pn-step">${ASAMA.map(([k, t], j) => `<span class="${j < i ? "done" : j === i ? "now" : ""}">${j < i ? "✓ " : ""}${t}</span>`).join("")}</div>
      <div class="pn-kart">
        <div class="pn-kol">
          <section><h4>Bilgiler</h4>
            <p>${esc(m.adres || [m.ilce, m.il].filter(Boolean).join(", "))}</p>
            <p class="pn-m">${m.gp != null ? `<span class="pn-c g">★ ${fP(m.gp)} · ${nf(m.gy)} yorum</span>` : ""}${m.tel ? `<span class="pn-c">☎ ${esc(m.tel)}</span>` : ""}</p>
            ${Array.isArray(m.saat) && m.saat.length ? `<details><summary class="sm" style="cursor:pointer">Çalışma saatleri</summary>${m.saat.map(s => `<div class="sm">${esc(s)}</div>`).join("")}</details>` : ""}
            <div class="acts" style="margin-top:8px">${m.gurl ? `<a class="btn btn-line btn-sm" href="${esc(m.gurl)}" target="_blank" rel="noopener">Google Maps ↗</a>` : ""}${rota ? `<a class="btn btn-line btn-sm" href="${esc(rota)}" target="_blank" rel="noopener">Yol tarifi ↗</a>` : ""}${ig ? `<a class="btn btn-line btn-sm" href="${esc(ig)}" target="_blank" rel="noopener">Instagram ↗</a>` : ""}<button class="btn btn-line btn-sm" data-t="Google bilgileri yenilenir">Google'ı yenile</button></div>
          </section>
          <section><h4>Neden öneriliyor? <small class="sm">(${m.n} öneri)</small></h4>
            ${m.nedenler.map(n => `<blockquote>${esc(n.t)}${n.kim ? `<br><small class="sm">— ${esc(n.kim)}</small>` : ""}</blockquote>`).join("") || `<p class="sm">Neden yazılmamış.</p>`}
          </section>
          ${m.a === "cekildi" || m.a === "yayinda" || m.karakterler.length ? `<section><h4>Çekim</h4>
            ${m.karakterler.length ? `<div class="krz-l" style="margin:0 0 8px">${K.sirali(m).map(k => K.rozet(k)).join("")}</div>` : `<p class="sm">Karakter seçilmedi.</p>`}
            <p class="sm">Kapı sticker'ı: ${m.kapi.length ? esc(m.kapi.map(k => K.bul(k).ad).join(", ")) : "seçilmedi"}</p>
            ${m.yorumlar.map(y => `<blockquote>“${esc(y.yorum)}”<br><small class="sm">— ${esc(y.kisi)}</small></blockquote>`).join("") || `<p class="sm">Ekip yorumu yok.</p>`}
            <div class="acts"><button class="btn btn-line btn-sm" data-t="Karakter, kapı ve yorum penceresi açılır">Karakter & yorum</button></div></section>` : ""}
        </div>
        <div class="pn-kol">
          <section><h4>Rota</h4>
            <label class="field" style="margin:0 0 10px"><span>Rota puanım (0–10)</span><input type="number" min="0" max="10" step="0.5" value="${m.rp ?? ""}" data-rp="${m.id}"></label>
            <label class="field" style="margin:0"><span>Notum</span><textarea rows="2" placeholder="Kendine not">${esc(m.not)}</textarea></label>
          </section>
          <section><h4>Bölümler</h4>
            <p class="pn-m">${m.bolumler.map(b => `<span class="pn-c b">${bolAd(b)} <button class="linkish" style="margin:0;font-size:12px" data-cikar="${b}" data-mm="${m.id}">×</button></span>`).join("") || `<span class="sm">Henüz bir bölümde değil.</span>`}</p>
            <div class="acts" style="margin-top:8px"><select id="bol-sec" style="width:auto;padding:8px 34px 8px 12px;font-size:14px">${B.filter(b => !m.bolumler.includes(b.id)).map(b => `<option value="${b.id}">Bölüm ${b.no} · ${esc(b.baslik).slice(0, 34)}</option>`).join("")}</select><button class="btn btn-sm" data-ekle="${m.id}">Ekle</button></div>
          </section>
          ${m.a === "yayinda" || m.mekanId ? `<section><h4>Sitedeki sayfası</h4><p class="sm">Açıklama, fotoğraflar ve Instagram burada düzenlenir.</p><div class="acts">${m.mekanId ? `<a class="btn btn-line btn-sm" href="/mekan.html?id=${m.mekanId}&onizleme=denedik-756879cd" target="_blank">Sayfayı aç ↗</a>` : ""}<button class="btn btn-line btn-sm" data-t="Açıklama ve fotoğraf düzenleme açılır">Düzenle</button></div></section>` : ""}
        </div>
      </div>
      <div class="pn-ana"><button class="btn btn-sm${m.a === "yeni" ? " btn-o" : ""}" data-nx="${m.id}">${SONRAKI[m.a]} →</button>${m.durum !== "uygun_degil" ? `<button class="btn btn-line btn-sm" data-uygun="${m.id}">Uygun değil</button>` : `<button class="btn btn-line btn-sm" data-geri="${m.id}">Geri al</button>`}</div>`);
  }

  function ileri(id) {
    const m = M.find(x => x.id === id); if (!m) return;
    if (m.a === "yeni") { m.durum = "listede"; m.a = asama(m); taslak("Rotaya alındı"); }
    else if (m.a === "rota") { return kart(id); }
    else if (m.a === "bolum") { m.cekildi = true; m.a = asama(m); taslak("Çekildi işaretlendi"); }
    else if (m.a === "cekildi") { const b = B.find(x => m.bolumler.includes(x.id) && x.durum !== "yayinda"); if (b) { S.tab = "bolum"; S.bolum = b.id; $("#modal").hidden = true; } return ciz(); }
    else if (m.mekanId) { window.open(`/mekan.html?id=${m.mekanId}&onizleme=denedik-756879cd`, "_blank"); return; }
    $("#modal").hidden = true; ciz();
  }

  function bolumler() {
    return `<div class="p-head"><h2>Bölümler</h2><div class="acts"><button class="btn btn-sm" data-t="Bölüm adı yazılır, boş bölüm oluşur">+ Yeni bölüm</button></div></div>
      <p class="hint">Bir bölüm = bir video. Dükkânlar sekmesinde bir karttan “Bölüme ekle” dediğinde buraya gelir.</p>
      <div class="pn-bol">${B.map(b => { const L = M.filter(m => m.bolumler.includes(b.id)), c = L.filter(m => m.cekildi).length;
        return `<button class="pn-bs" data-bolum="${b.id}"><span class="pn-no">${b.no}</span><span class="nm">${esc(b.baslik)}<small>${L.length ? `${L.length} dükkân · ${c} çekildi` : "Henüz dükkân yok"}${b.cekim_tarihi ? " · çekim " + new Date(b.cekim_tarihi).toLocaleDateString(TR, { day: "numeric", month: "long" }) : ""}</small></span><span class="pn-c ${b.durum === "yayinda" ? "ok" : b.durum === "cekildi" ? "b" : "g"}">${DUR[b.durum]}</span></button>`; }).join("")}</div>`;
  }

  function bolum() {
    const b = B.find(x => x.id === S.bolum), L = M.filter(m => m.bolumler.includes(b.id)), nk = L.filter(m => m.karakterler.length).length;
    const ip = { planlaniyor: "Çekim yapılınca “Çekildi” yap.", cekildi: `“Yayında” yapınca karakteri seçilmiş ${nk} dükkân sitede “Denediklerimiz”e çıkar.`, yayinda: `${nk} dükkân sitede. Geri alırsan gizlenir, hiçbir şey silinmez.` }[b.durum];
    return `<button class="pn-geri" data-geri-bol>← Bölümler</button><div class="p-head"><h2>Bölüm ${b.no} · ${esc(b.baslik)}</h2></div>
      <div class="box" style="display:grid;gap:16px;margin-bottom:18px">
        <div><div class="pn-dur">${Object.entries(DUR).map(([k, t]) => `<button data-dur="${k}" aria-pressed="${b.durum === k}">${t}</button>`).join("")}</div><p class="hint" style="margin:10px 0 0">${ip}</p></div>
        <label class="field" style="margin:0"><span>YouTube linki</span><div class="pn-bar" style="margin:6px 0 0"><input value="${esc(b.youtube_url || "")}" placeholder="https://youtu.be/…"><button class="btn btn-sm" data-t="YouTube linki kaydedilir">Kaydet</button></div></label>
      </div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Dükkân</th><th>Google</th><th>Telefon</th><th>Durum</th></tr></thead><tbody>
      ${L.map(m => `<tr class="row" data-m="${m.id}"><td><div class="nm">${esc(m.ad)}</div><div class="sm">${esc(m.adres || m.ilce || "")}</div></td><td class="num">${m.gp != null ? `★ ${fP(m.gp)}<div class="sm">${nf(m.gy)}</div>` : "–"}</td><td class="sm">${esc(m.tel || "–")}</td>
        <td><span class="pn-m"><span class="pn-c${m.cekildi ? " ok" : ""}">${m.cekildi ? "✓ " : ""}Çekildi</span><span class="pn-c${m.karakterler.length ? " ok" : ""}">${m.karakterler.length ? "✓ " : ""}Karakter</span><span class="pn-c${m.yorumlar.length ? " ok" : ""}">${m.yorumlar.length ? "✓ " : ""}Yorum</span></span></td></tr>`).join("") || `<tr><td colspan="4" class="empty">Bu bölümde dükkân yok. Dükkânlar sekmesinden ekle.</td></tr>`}
      </tbody></table></div>`;
  }

  function diger() {
    return `<div class="p-head"><h2>Diğer</h2></div><p class="hint">Ara sıra bakılanlar. Hepsi bugünkü hâliyle kalır, sadece ana menüden buraya taşınır.</p>
      <div class="pn-dg">${[["Özet", "Grafikler ve sayılar"], ["Bekleme listesi", "Kayıtlar, CSV indir"], ["Reçeteler", "Tasarlanan dönerler"], ["Ekip", "Kişi ekle, roller, şifre"]].map(([t, s]) => `<a href="/panel.html" target="_blank"><b>${t}</b><small>${s} · bugünkü panelde aç ↗</small></a>`).join("")}</div>`;
  }

  function ciz() {
    document.querySelectorAll("#tabs [data-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === S.tab)));
    if (map && !(S.tab === "dukkan" && S.gor === "harita")) { map.remove(); map = null; }
    el.innerHTML = S.tab === "bolum" ? (S.bolum ? bolum() : bolumler()) : S.tab === "diger" ? diger() : dukkanlar();
    const q = $("#q"); if (q) q.addEventListener("input", e => { S.q = e.target.value; ciz(); const n = $("#q"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
    [["#f-il", "il"], ["#f-bol", "bol"], ["#f-sira", "sira"]].forEach(([s, k]) => { const x = $(s); if (x) x.addEventListener("change", e => { S[k] = e.target.value; if (k === "sira") S.ters = k !== "ad"; ciz(); }); });
    if (S.tab === "dukkan" && S.gor === "harita") haritaKur();
  }

  document.getElementById("tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (!b) return; S.tab = b.dataset.tab; S.bolum = null; ciz(); });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-nx],[data-m],[data-sira],button"); if (!t || t.closest("#tabs")) return; const d = t.dataset;
    if (d.nx) { e.stopPropagation(); return ileri(+d.nx); }
    if (d.t) return taslak(d.t);
    if (d.gor) { S.gor = d.gor; return ciz(); }
    if (d.sira) { if (S.sira === d.sira) S.ters = !S.ters; else { S.sira = d.sira; S.ters = d.sira !== "ad"; } return ciz(); }
    if ("gizli" in d) { S.gizli = !S.gizli; return ciz(); }
    if (d.m) return kart(+d.m);
    if (d.bolum) { S.bolum = +d.bolum; return ciz(); }
    if ("geriBol" in d) { S.bolum = null; return ciz(); }
    if (d.dur) { const b = B.find(x => x.id === S.bolum); b.durum = d.dur; M.forEach(m => { if (m.bolumler.includes(b.id) && m.karakterler.length) { m.yayinda = d.dur === "yayinda" || B.some(x => x.durum === "yayinda" && m.bolumler.includes(x.id)); m.a = asama(m); } }); taslak("Durum: " + DUR[d.dur]); return ciz(); }
    if (d.ekle) { const m = M.find(x => x.id === +d.ekle), v = +$("#bol-sec").value; if (v && !m.bolumler.includes(v)) { m.bolumler.push(v); m.a = asama(m); } taslak(bolAd(v) + "'e eklendi"); kart(m.id); return ciz(); }
    if (d.cikar) { const m = M.find(x => x.id === +d.mm); m.bolumler = m.bolumler.filter(b => b !== +d.cikar); m.a = asama(m); taslak("Bölümden çıkarıldı"); kart(m.id); return ciz(); }
    if (d.uygun) { const m = M.find(x => x.id === +d.uygun); m.durum = "uygun_degil"; $("#modal").hidden = true; taslak("Gizlendi, silinmedi"); return ciz(); }
    if (d.geri) { const m = M.find(x => x.id === +d.geri); m.durum = "yeni"; m.a = asama(m); $("#modal").hidden = true; taslak("Geri alındı"); return ciz(); }
  });
  document.addEventListener("change", e => { const r = e.target.closest("[data-rp]"); if (r) { const m = M.find(x => x.id === +r.dataset.rp); m.rp = r.value === "" ? null : +r.value; taslak("Rota puanı " + (r.value || "silindi")); } });

  yukle().then(ok => { if (ok) ciz(); }).catch(err => { console.warn(err); el.innerHTML = `<p class="empty">Veriler okunamadı: ${esc(err.message)}</p>`; });
})();
