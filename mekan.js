/* eniyitavukdoner.com — mekân sayfası v13 (karakterler, bölüm videosu, ekip yorumları, Google bilgileri) */
(function () {
  "use strict";
  const C = window.SITE_CONFIG || {};
  const K = window.KARAKTER;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TR = "tr-TR";
  $("#yil").textContent = new Date().getFullYear();
  const main = $("#mk");

  const fmt = p => { if (p == null || p === "") return "–"; const n = Math.round(Number(p) * 10) / 10; return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(".", ","); };
  const guvenli = u => /^https?:\/\/[^\s"'<>]+$/i.test(String(u || "").trim()) ? String(u).trim() : null;
  const insta = v => { const s = String(v || "").trim(); if (!s) return null; if (/^@?[\w.]{1,30}$/.test(s)) return "https://www.instagram.com/" + s.replace(/^@/, "") + "/"; return guvenli(s); };
  const instaAd = u => { const m = String(u || "").match(/instagram\.com\/([\w.]+)/i); return m ? "@" + m[1] : "Instagram"; };
  const bos = (t, p) => { main.innerHTML = `<div class="mk-empty wrap"><h1>${t}</h1><p class="muted">${p}</p><a class="btn btn-o" href="./#harita">Haritaya dön</a></div>`; };
  const ytId = u => { const m = String(u || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/); return m ? m[1] : null; };
  const ytT = u => { const m = String(u || "").match(/[?&#]t=(\d+)/); return m ? +m[1] : 0; };
  const adresTemiz = s => { s = String(s || "").trim(); return s && s === s.toLocaleUpperCase(TR) && /[A-ZÇĞİÖŞÜ]{4}/.test(s) ? s.toLocaleLowerCase(TR).replace(/(^|[\s.\/(-])(\p{L})/gu, (_, a, h) => a + h.toLocaleUpperCase(TR)) : s; };
  const yer = m => [adresTemiz(m.adres), m.ilce, m.il === "Yurt dışı" ? m.ulke : m.il].filter(Boolean).join(", ");
  const maps = m => guvenli(m.maps_url) || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([m.ad, m.ilce, m.il === "Yurt dışı" ? m.ulke : m.il].filter(Boolean).join(" "));
  const yol = m => m.lat != null && m.lng != null ? `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}` : maps(m);
  const tarih = d => { try { return new Date(d + "T12:00:00").toLocaleDateString(TR, { month: "long", year: "numeric" }); } catch (e) { return ""; } };
  const paragraflar = t => String(t || "").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");

  const IKON = {
    yol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8z"/></svg>',
    maps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.6-7-11a7 7 0 0114 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
    izle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    saat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
    g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0012 22z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 000 9.2z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 003.1 7.4L6.4 10c.8-2.3 3-4.1 5.6-4.1z"/></svg>',
  };
  const fotoUrl = yol => `${C.SUPABASE_URL}/storage/v1/object/public/mekan-foto/${String(yol).split("/").map(encodeURIComponent).join("/")}`;
  const yildiz = p => { const n = Math.max(0, Math.min(5, Number(p) || 0)); return `<span class="gy-st" aria-label="5 üzerinden ${fmt(n)}"><i style="width:${n * 20}%"></i></span>`; };

  /* Google çalışma saatleri: "Pazartesi: 11:00–23:00" biçiminde metinler */
  const GUNLER = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"];
  function bugunSaat(s) {
    if (!Array.isArray(s) || !s.length) return null;
    const g = GUNLER[new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Istanbul" })).getDay()];
    const r = s.find(x => String(x).toLocaleLowerCase(TR).startsWith(g + ":"));
    return r ? String(r).replace(/^[^:]+:\s*/, "") : null;
  }
  function acikMi(metin) {
    if (!metin) return null;
    if (/24 saat/i.test(metin)) return true;
    if (/kapal/i.test(metin)) return false;
    const simdi = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Istanbul" })), dk = simdi.getHours() * 60 + simdi.getMinutes();
    const aral = [...metin.matchAll(/(\d{1,2})[:.](\d{2})\s*[–-]\s*(\d{1,2})[:.](\d{2})/g)];
    if (!aral.length) return null;
    return aral.some(a => { const b = +a[1] * 60 + +a[2]; let s = +a[3] * 60 + +a[4]; if (s <= b) s += 1440; return (dk >= b && dk < s) || (dk + 1440 >= b && dk + 1440 < s); });
  }

  function galeriHtml(F, ad) {
    if (!F.length) return "";
    return `<section class="mk2-kart"><h2 class="mk2-h">Fotoğraflar</h2><div class="mk2-galeri">${F.slice(0, 8).map((f, i) => `<button type="button" class="mg2" data-foto="${i}" aria-label="Fotoğraf ${i + 1}"><img src="${esc(fotoUrl(f.yol))}" alt="${esc(f.aciklama || ad)}" loading="lazy" decoding="async" width="${f.genislik || 1200}" height="${f.yukseklik || 900}"></button>`).join("")}</div></section>`;
  }
  function lightbox(F, ad) {
    let i = 0;
    const lb = document.createElement("div"); lb.className = "lb"; lb.hidden = true; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", ad + " fotoğrafları");
    lb.innerHTML = `<button type="button" class="lb-x" aria-label="Kapat">×</button><button type="button" class="lb-n lb-p" aria-label="Önceki">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-n lb-s" aria-label="Sonraki">›</button><span class="lb-c"></span>`;
    document.body.appendChild(lb);
    const img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), cnt = lb.querySelector(".lb-c");
    const goster = n => { i = (n + F.length) % F.length; const f = F[i]; img.src = fotoUrl(f.yol); img.alt = f.aciklama || ad; cap.textContent = f.aciklama || ""; cnt.textContent = `${i + 1} / ${F.length}`; lb.classList.toggle("tek", F.length < 2); };
    const kapat = () => { lb.hidden = true; document.documentElement.style.overflow = ""; };
    lb.addEventListener("click", e => { if (e.target.closest(".lb-x") || e.target === lb) kapat(); else if (e.target.closest(".lb-p")) goster(i - 1); else if (e.target.closest(".lb-s")) goster(i + 1); });
    addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") kapat(); else if (e.key === "ArrowLeft") goster(i - 1); else if (e.key === "ArrowRight") goster(i + 1); });
    return n => { goster(n); lb.hidden = false; document.documentElement.style.overflow = "hidden"; lb.querySelector(".lb-x").focus(); };
  }

  function karakterlerHtml(kl, m) {
    if (!kl.length) return "";
    const kp = K.kapi(m);
    return `<section class="mk2-kart"><div class="mk2-hb"><h2 class="mk2-h"><span class="bant">Biz ne dedik?</span></h2><p>Puan vermiyoruz. Yediğimiz dönere göre dükkâna karakter yakıştırıyoruz.</p></div>
      <div class="mk2-kar">${kl.map(k => { const c = K.bul(k), kapida = kp.includes(k);
        return `<a class="mk2-k${kapida ? " kapida" : ""}" href="./?karakter=${encodeURIComponent(k)}#karakterler" style="--kr:${c.renk}">
          ${K.sticker(k, { w: 120, cls: "mk2-k-stk", alt: "" })}
          <span class="mk2-k-t">${kapida ? `<em>Kapısında</em>` : ""}<b>${esc(c.ad)} <small>Dönerci</small></b><span>${esc(c.uzun)}</span></span></a>`; }).join("")}</div></section>`;
  }

  function yorumlarHtml(Y) {
    if (!Y || !Y.length) return "";
    return `<section class="mk2-kart"><h2 class="mk2-h">${esc(Y.map(y => y.ad).join(" ve "))} ne dedi?</h2>
      <div class="mk2-yor">${Y.map((y, i) => `<figure class="mk2-y y${i % 2}"><blockquote>${paragraflar(y.yorum)}</blockquote>
        <figcaption><span class="mk2-av">${esc((y.ad || "?")[0])}</span><b>${esc(y.ad)}</b></figcaption></figure>`).join("")}</div></section>`;
  }

  function videoHtml(m, bolum) {
    const url = guvenli(m.bolum_url) || (bolum && guvenli(bolum.youtube_url));
    const vid = ytId(url), bas = bolum ? (bolum.no ? `Bölüm ${bolum.no}` : "Bölüm") : "Bölüm";
    if (vid) return `<section class="mk2-kart mk2-video-k"><div class="mk2-hb"><h2 class="mk2-h">${esc(bas)}'de bu dükkân</h2>${bolum && bolum.baslik ? `<p>${esc(bolum.baslik)}</p>` : ""}</div>
      <div class="mk2-video"><iframe src="https://www.youtube-nocookie.com/embed/${vid}${ytT(url) ? "?start=" + ytT(url) : ""}" title="${esc(m.ad)} · ${esc(bas)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></section>`;
    return `<section class="mk2-kart mk2-video-yok"><span class="mk2-vy-i">${IKON.izle}</span><div><h2 class="mk2-h">${esc(bas)} yakında YouTube'da</h2><p>${bolum && bolum.baslik ? esc(bolum.baslik) + ". " : ""}Bu dükkânı denediğimiz bölüm yayınlanınca burada izleyebileceksin.</p></div>
      <a class="btn btn-sm mk2-abone" href="${esc((C.YOUTUBE_URL || "https://www.youtube.com/@Denedik") + "?sub_confirmation=1")}" target="_blank" rel="noopener">Denedik'e abone ol</a></section>`;
  }

  function bilgiHtml(m, G, D) {
    const g = (D && D.google) || {}, saat = bugunSaat(g.saatler), acik = acikMi(saat);
    const puan = G && G.puan != null ? G.puan : g.puan, say = G && G.yorum_sayisi != null ? G.yorum_sayisi : g.yorum_sayisi;
    const gurl = guvenli((G && G.url) || g.url) || maps(m), ig = insta(m.instagram);
    return `<aside class="mk2-bilgi">
      ${puan != null ? `<a class="mk2-g" href="${esc(gurl)}" target="_blank" rel="noopener noreferrer"><span class="gk-logo">${IKON.g}</span><span><small>Google'da</small><span class="mk2-gp"><b>${fmt(puan)}</b>${yildiz(puan)}</span><small>${Number(say || 0).toLocaleString(TR)} yorum</small></span></a>` : ""}
      <ul class="mk2-li">
        ${g.kapali ? `<li class="kapali">${IKON.saat}<span><b>Google'a göre kalıcı olarak kapanmış</b></span></li>`
          : saat ? `<li>${IKON.saat}<span><b class="${acik === true ? "acik" : acik === false ? "kapali-t" : ""}">${acik === true ? "Şu an açık" : acik === false ? "Şu an kapalı" : "Bugün"}</b> · ${esc(saat)}
            ${Array.isArray(g.saatler) && g.saatler.length > 1 ? `<details><summary>Bütün hafta</summary>${g.saatler.map(x => `<div>${esc(x)}</div>`).join("")}</details>` : ""}</span></li>` : ""}
        <li>${IKON.maps}<span>${esc(yer(m))}</span></li>
        ${g.telefon ? `<li>${IKON.tel}<a href="tel:${esc(String(g.telefon).replace(/[^\d+]/g, ""))}">${esc(g.telefon)}</a></li>` : ""}
        ${ig ? `<li>${IKON.insta}<a href="${esc(ig)}" target="_blank" rel="noopener">${esc(instaAd(ig))}</a></li>` : ""}
        ${guvenli(g.web) && !/instagram\.com/i.test(g.web) ? `<li>${IKON.web}<a href="${esc(g.web)}" target="_blank" rel="noopener">${esc(g.web.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").slice(0, 32))}</a></li>` : ""}
      </ul>
      <div class="mk2-acts"><a class="btn btn-o" href="${esc(yol(m))}" target="_blank" rel="noopener">${IKON.yol}Yol tarifi al</a><a class="btn btn-line" href="${esc(maps(m))}" target="_blank" rel="noopener">Google Maps ↗</a></div>
      ${m.lat != null && m.lng != null ? `<div class="mk2-map"><iframe src="https://www.google.com/maps?q=${Number(m.lat)},${Number(m.lng)}&z=16&hl=tr&output=embed" title="${esc(m.ad)} haritada" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : ""}
    </aside>`;
  }

  function gYorumHtml(G, m) {
    const Y = ((G && G.yorumlar) || []).filter(r => r && r.metin).slice(0, 3);
    if (!Y.length) return "";
    const url = guvenli(G.url) || maps(m);
    return `<section class="mk2-kart mk2-gy"><div class="mk2-hb"><h2 class="mk2-h">Google'da ne diyorlar?</h2><a class="kk-l" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Tüm yorumlar ↗</a></div>
      <div class="mk2-gyl">${Y.map(r => { const yu = guvenli(r.yazar_url), uzun = r.metin.length > 220;
        return `<article class="mk2-gyy"><header><b>${yu ? `<a href="${esc(yu)}" target="_blank" rel="noopener noreferrer nofollow">${esc(r.yazar || "Google kullanıcısı")}</a>` : esc(r.yazar || "Google kullanıcısı")}</b>${yildiz(r.puan)}<em>${esc(r.zaman || "")}</em></header>
          <p${uzun ? ' class="kisa"' : ""}>${esc(r.metin)}</p>${uzun ? `<button type="button" class="linkish gy-dev">Devamını oku</button>` : ""}</article>`; }).join("")}</div>
      <p class="mk2-kay">Yorumlar Google kullanıcılarına aittir, Google Haritalar'dan alınmıştır.</p></section>`;
  }

  async function run() {
    const id = parseInt(new URLSearchParams(location.search).get("id"), 10);
    if (!id) return bos("Mekân bulunamadı", "Bağlantı eksik görünüyor. Haritadan bir mekân seçebilirsin.");
    if (!window.supabase || !C.SUPABASE_URL || !K) return bos("Şu an yüklenemedi", "Birazdan tekrar dener misin?");
    const db = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    const [mr, fr, dr] = await Promise.all([
      db.from("mekanlar").select("id,ad,il,ilce,ulke,adres,lat,lng,puan_notu,etiketler,bolum_url,maps_url,instagram,aciklama,ziyaret_tarihi,karakterler,kapi,google_place_id").eq("id", id).eq("yayinda", true).maybeSingle(),
      db.from("mekan_fotolar").select("yol,aciklama,genislik,yukseklik").eq("mekan_id", id).order("sira").order("id").limit(40),
      db.rpc("mekan_detay", { p_mekan: id }),
    ]);
    const F = fr.error ? [] : (fr.data || []), D = dr.error ? null : dr.data;
    const m = mr.data;
    if (mr.error || !m) return bos("Mekân bulunamadı", "Bu mekân henüz yayında değil ya da kaldırılmış.");
    const kl = K.sirali(m), kp = K.kapi(m), ana = K.ana(m) ? K.bul(K.ana(m)) : null, bolum = D && D.bolum;
    const sehir = [m.ilce, m.il === "Yurt dışı" ? m.ulke : m.il].filter(Boolean).join(", ");

    document.title = `${m.ad}${kl.length ? " · " + kl.slice(0, 3).map(k => K.bul(k).ad).join(", ") : ""} | eniyitavukdoner.com`;
    const md = document.querySelector('meta[name=description]');
    md.content = `${m.ad} (${sehir})${kl.length ? ": " + kl.map(k => K.bul(k).ad).join(", ") + " dönerci." : "."} Denedik'in gidip denediği tavuk dönerci: karakterleri, bölümü, ekibin yorumları ve Google puanı.`;
    if (ana) { const r = document.querySelector('meta[name=theme-color]'); if (r) r.content = ana.renk; }
    const stk = kp.length ? kp : (ana ? [ana.k] : []);
    const bolumUrl = guvenli(m.bolum_url) || (bolum && guvenli(bolum.youtube_url));

    main.innerHTML = `
    <section class="mk2-hero"${ana ? ` style="--kr:${ana.renk}"` : ""}><div class="wrap">
      <a class="mk-back" href="./#harita">← Türkiye Tavuk Dönerci Haritası</a>
      <div class="mk2-top">
        <div class="mk2-id">
          <div class="mk-tags"><span class="tag blue">Denedik'te denendi</span>${bolum && bolum.no ? `<span class="tag yel">Bölüm ${esc(bolum.no)}</span>` : ""}${m.ziyaret_tarihi ? `<span class="mk-date">${esc(tarih(m.ziyaret_tarihi))}</span>` : ""}</div>
          <h1>${esc(m.ad)}</h1>
          <p class="mk2-yer">${esc(sehir)}</p>
          ${kl.length ? `<div class="krz-l">${kl.map(k => K.rozet(k)).join("")}</div>` : ""}
          ${m.puan_notu ? `<p class="mk2-alinti">“${esc(m.puan_notu)}”</p>` : ""}
          <div class="mk-links">
            ${bolumUrl ? `<a class="mkl mkl-y" href="${esc(bolumUrl)}" target="_blank" rel="noopener">${IKON.izle}Bölümü izle</a>` : ""}
            <a class="mkl" href="${esc(yol(m))}" target="_blank" rel="noopener">${IKON.yol}Yol tarifi</a>
            <a class="mkl" href="${esc(maps(m))}" target="_blank" rel="noopener">${IKON.maps}Google Maps</a>
          </div>
        </div>
        ${stk.length ? `<figure class="mk-kapi k${stk.length}">${stk.map((k, i) => K.sticker(k, { w: 260, cls: "kapi-stk", eager: !i, alt: K.bul(k).ad + " Dönerci sticker'ı" })).join("")}<figcaption>${kp.length ? (kp.length > 1 ? "Kapısındaki sticker'lar" : "Kapısındaki sticker") : "Karakteri"}</figcaption></figure>` : ""}
      </div>
    </div></section>

    <div class="wrap mk2-grid">
      <div class="mk2-ana">
        ${videoHtml(m, bolum)}
        ${yorumlarHtml(D && D.yorumlar)}
        ${karakterlerHtml(kl, m)}
        ${m.aciklama ? `<section class="mk2-kart mk2-metin"><h2 class="mk2-h">Dükkânın hikâyesi</h2>${paragraflar(m.aciklama)}</section>` : ""}
        ${galeriHtml(F, m.ad)}
        <div id="mk2-gy"></div>
      </div>
      <div class="mk2-yan" id="mk2-yan">${bilgiHtml(m, null, D)}</div>
    </div>
    <div class="wrap"><section class="mk-benzer" id="mk-benzer" hidden></section></div>`;

    if (F.length) { const ac = lightbox(F, m.ad); main.querySelector(".mk2-galeri").addEventListener("click", e => { const b = e.target.closest("[data-foto]"); if (b) ac(+b.dataset.foto); });
      const og = document.createElement("meta"); og.setAttribute("property", "og:image"); og.content = fotoUrl(F[0].yol); const eski = document.querySelector('meta[property="og:image"]'); if (eski) eski.replaceWith(og); }
    // Google: güncel puan ve son yorumlar
    db.functions.invoke("google-mekan", { body: { islem: "google_genel", mekan_id: id } }).then(({ data }) => {
      const G = data && data.google; if (!G) return;
      $("#mk2-yan").innerHTML = bilgiHtml(m, G, D);
      const s = $("#mk2-gy"); s.innerHTML = gYorumHtml(G, m);
      s.addEventListener("click", e => { const b = e.target.closest(".gy-dev"); if (!b) return; b.previousElementSibling.classList.remove("kisa"); b.remove(); });
    }).catch(() => { /* Google kutusu isteğe bağlı */ });
    // Aynı karakterdeki diğer dükkânlar
    if (ana) db.from("mekanlar").select("id,ad,il,ilce,ulke,karakterler,kapi").eq("yayinda", true).overlaps("karakterler", kl.length ? kl : [ana.k]).neq("id", id).limit(8).then(({ data }) => {
      if (!data || !data.length) return;
      const s = document.getElementById("mk-benzer");
      s.innerHTML = `<div class="mk2-hb"><h2 class="mk2-h">Benzer karakterli dükkânlar</h2></div><div class="mb-l">${data.map(d => { const a = K.ana(d) || ana.k;
        return `<a class="mb" href="mekan.html?id=${d.id}" style="--kr:${K.bul(a).renk}">${K.sticker(a, { w: 56, alt: "" })}<span><b>${esc(d.ad)}</b><small>${esc([d.ilce, d.il === "Yurt dışı" ? d.ulke : d.il].filter(Boolean).join(", "))} · ${esc(K.sirali(d).slice(0, 2).map(k => K.bul(k).ad).join(", "))}</small></span></a>`; }).join("")}</div>`;
      s.hidden = false;
    });
  }
  run().catch(e => { console.warn(e); bos("Şu an yüklenemedi", "Birazdan tekrar dener misin?"); });
})();
