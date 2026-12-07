(function () {
  "use strict";
  const { B, DK, DUR, esc } = TS, K = window.KARAKTER;
  const S = { b: 6, sheet: null };
  const el = document.getElementById("icerik");

  function kart(x, i) {
    const kl = K.sirali(x);
    return `<article class="ck-kart"><header class="ck-kh"><span class="ck-no">${i + 1}</span><div class="ck-kt"><h3>${esc(x.ad)}</h3><small>${esc(x.ilce)}, İstanbul</small></div>
        ${K.kapi(x).length ? `<span class="ck-kar-minis">${K.kapi(x).map(k => `<img class="ck-kar-mini" src="${K.img(k)}" alt="" width="40" height="40">`).join("")}</span>` : ""}</header>
      <div class="ts-ck-b"><button class="btn ${x.cek ? "ts-on" : "btn-line"}" data-cek="${x.id}">${x.cek ? "✓ Çektik" : "Çektik"}</button><button class="btn" data-kar="${x.id}">Karakter & yorum</button></div>
      <div class="ts-ck-o">${kl.length ? `<div class="krz-l">${kl.map(k => K.rozet(k)).join("")}</div>` : "Karakter seçilmedi. "}${x.yor ? `<p class="ts-ck-y">“${esc(x.yor)}”</p>` : "Yorum yok."}</div>
      <details class="ts-hesap"><summary>Hesap</summary><div class="ts-yt"><input placeholder="Ne yedik"><input placeholder="Tutar ₺" inputmode="decimal"></div><button class="btn btn-line btn-sm" style="width:auto;margin-top:8px" data-toast="Fotoğraf seçilir">+ Menü fotoğrafı</button></details>
    </article>`;
  }

  function ciz() {
    const L = B.filter(b => b.durum !== "yayinda" && b.dk.length), b = B.find(x => x.id === S.b);
    const c = b.dk.filter(x => x.cek).length, y = b.dk.filter(x => x.yor).length;
    el.innerHTML = `<nav class="ck-bolumler">${L.map(x => `<a href="#" class="ck-bt${x.id === S.b ? " on" : ""}" data-b="${x.id}"><b>Bölüm ${x.no}</b><small>${x.dk.length} dükkân</small></a>`).join("")}</nav>
      <div class="ck-bh"><span class="ck-durum d-${b.durum}">${DUR[b.durum]}</span><h2>${esc(b.ad)}</h2>
        <div class="ck-ilerle"><div class="ck-ilerle-u">${b.dk.length} dükkân · ${c} çekildi · ${y} yorumlu</div><div class="ck-ilerle-c"><i style="width:${b.dk.length ? Math.round(c / b.dk.length * 100) : 0}%"></i></div></div></div>
      <div class="ts-ck-l">${b.dk.map(kart).join("")}</div>`;
  }

  function pencere(id) {
    const x = DK[id], s = S.sheet = { id, kar: [...x.kar], kapi: [...x.kapi] };
    TS.modal(x.ad, `<div class="kp"><p class="sm" style="margin:0 0 10px">Dükkâna yakışan karakterlere dokun. Kapıya en fazla 3 sticker.</p>
      <div class="kp-grid">${K.L.map(c => `<div class="kp-h"><button type="button" class="kp-k" data-k="${c.k}" aria-pressed="false" style="--kr:${c.renk}"><img src="${K.img(c.k)}" alt="" width="96" height="96"><b>${esc(c.ad)}</b><small>${esc(c.kisa)}</small></button><button type="button" class="kp-d" data-d="${c.k}" hidden aria-pressed="false">Kapıya yapıştır</button></div>`).join("")}</div>
      <label class="field kp-yorum"><span>Yorumun <small>(Egemen olarak · sitede dükkânın sayfasında görünür)</small></span><textarea id="yor" rows="4" placeholder="Tavuk, ekmek, sos, usta… Kısa ve samimi.">${esc(x.yor)}</textarea></label>
      <div class="kp-alt"><span data-say></span><button type="button" class="btn btn-line btn-sm" data-close>Vazgeç</button><button type="button" class="btn btn-o" data-kaydet>Kaydet</button></div></div>`);
    const m = document.getElementById("modal-body");
    const boya = () => {
      m.querySelectorAll(".kp-k").forEach(b => { const k = b.dataset.k, on = s.kar.includes(k), d = s.kapi.includes(k), kb = b.nextElementSibling;
        b.setAttribute("aria-pressed", String(on)); b.classList.toggle("kapida", d); kb.hidden = !on; kb.setAttribute("aria-pressed", String(d)); kb.textContent = d ? "✓ Kapıya yapışacak" : "Kapıya yapıştır"; kb.disabled = !d && s.kapi.length >= 3; });
      m.querySelector("[data-say]").textContent = s.kar.length ? `${s.kar.length} karakter · ${s.kapi.length} kapıda` : "Seçilmedi";
    };
    m.onclick = e => {
      const d = e.target.closest(".kp-d"); if (d) { const k = d.dataset.d; s.kapi = s.kapi.includes(k) ? s.kapi.filter(z => z !== k) : s.kapi.length < 3 ? [...s.kapi, k] : s.kapi; return boya(); }
      const b = e.target.closest(".kp-k"); if (b) { const k = b.dataset.k; if (s.kar.includes(k)) { s.kar = s.kar.filter(z => z !== k); s.kapi = s.kapi.filter(z => z !== k); } else s.kar = [...s.kar, k]; return boya(); }
      if (e.target.closest("[data-kaydet]")) { x.kar = s.kar; x.kapi = s.kapi; x.yor = document.getElementById("yor").value.trim(); TS.kapat(); TS.toast("Kaydedildi"); ciz(); }
    };
    boya();
  }

  el.addEventListener("click", e => {
    const t = e.target.closest("button,a[data-b]"); if (!t) return; const d = t.dataset;
    if (d.b) { e.preventDefault(); S.b = +d.b; return ciz(); }
    if (d.toast) return TS.toast(d.toast);
    if (d.cek) { const x = DK[d.cek]; x.cek = !x.cek; return ciz(); }
    if (d.kar) return pencere(+d.kar);
  });
  ciz();
})();
