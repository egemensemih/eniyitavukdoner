(function () {
  "use strict";
  const { B, ROTA, YENI, GIZ, EKIP, DUR, esc } = TS, K = window.KARAKTER;
  const S = { tab: "bolum", bol: null, acik: null, ekle: false, q: "" };
  const el = document.getElementById("icerik");
  const tk = (on, t) => `<span class="ts-tk${on ? " on" : ""}">${on ? "✓ " : ""}${t}</span>`;
  const ara = s => (r => !S.q || (r.ad + " " + r.ilce).toLocaleLowerCase("tr").includes(S.q.toLocaleLowerCase("tr")));

  function oneriler() {
    return `<div class="p-head"><h2>Öneriler</h2></div>
      <h3 class="ts-h">Yeni gelenler</h3>
      <div class="ts-liste">${YENI.map(o => `<div class="ts-satir"><div class="nm">${esc(o.ad)}<small>${esc(o.yer)} · ${esc(o.t)}</small></div>
        <button class="btn btn-o btn-sm" data-rota="${o.id}">Rotaya al</button><button class="btn btn-line btn-sm" data-gizle="${o.id}">Gizle</button>
        ${o.neden ? `<p class="neden">“${esc(o.neden)}”</p>` : ""}</div>`).join("") || `<p class="empty">Yeni öneri yok.</p>`}</div>
      <h3 class="ts-h">Rotadakiler <small class="sm" style="color:var(--muted);font-weight:500">(${ROTA.length})</small></h3>
      <div class="toolbar"><input type="search" id="ara" placeholder="Dükkân ya da ilçe ara" value="${esc(S.q)}"></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Dükkân</th><th>Bölüm</th></tr></thead><tbody>
        ${ROTA.filter(ara()).map(r => { const bs = B.filter(b => b.dk.includes(r)); return `<tr><td><div class="nm">${esc(r.ad)}</div><div class="sm">${esc(r.ilce)}</div></td><td>${bs.length ? bs.map(b => `<span class="ts-tk on">Bölüm ${b.no}</span>`).join("") : `<span class="ts-tk">Bölümde değil</span>`}</td></tr>`; }).join("")}
      </tbody></table></div>
      <details style="margin-top:20px"><summary class="sm" style="cursor:pointer;color:var(--muted);font-weight:600">Gizlenenler (${GIZ.length})</summary>
        <div class="ts-liste" style="margin-top:10px">${GIZ.map(g => `<div class="ts-satir"><div class="nm">${esc(g.ad)}<small>${esc(g.yer)}</small></div><button class="btn btn-line btn-sm" data-toast="Geri alındı">Geri al</button></div>`).join("")}</div></details>`;
  }

  function bolumler() {
    return `<div class="p-head"><h2>Bölümler</h2><div class="acts"><button class="btn btn-sm" data-toast="Yeni bölüm: adını yaz, kaydet">+ Yeni bölüm</button></div></div>
      <div class="ts-liste">${B.map(b => { const n = b.dk.length, c = b.dk.filter(x => x.cek).length, k = b.dk.filter(x => x.kar.length).length, y = b.dk.filter(x => x.yor).length;
        return `<button class="ts-satir ts-bol" data-bol="${b.id}"><span class="ts-no">${b.no}</span><span class="nm">${esc(b.ad)}<small>${n ? `${n} dükkân · ${c} çekildi · ${k} karakterli · ${y} yorumlu` : "Henüz dükkân yok"}</small></span><span class="ck-durum d-${b.durum}">${DUR[b.durum]}</span></button>`; }).join("")}</div>`;
  }

  function bolum() {
    const b = B.find(x => x.id === S.bol), nk = b.dk.filter(x => x.kar.length).length;
    const ipucu = { planlaniyor: "Çekim yapılınca “Çekildi” yap.", cekildi: `“Yayında” yapınca karakteri seçilmiş ${nk} dükkân sitede “Denediklerimiz”e çıkar.`, yayinda: `${nk} dükkân sitede görünüyor. Geri alırsan gizlenir, hiçbir şey silinmez.` }[b.durum];
    return `<button class="ts-geri" data-geri>← Bölümler</button>
      <div class="p-head"><h2>Bölüm ${b.no} · ${esc(b.ad)}</h2></div>
      <div class="box" style="display:grid;gap:18px;margin-bottom:22px">
        <div><div class="ts-dur" role="group" aria-label="Durum">${Object.entries(DUR).map(([k, t]) => `<button data-dur="${k}" aria-pressed="${b.durum === k}">${t}</button>`).join("")}</div><p class="hint" style="margin:10px 0 0">${ipucu}</p></div>
        <label class="field" style="margin:0"><span>YouTube linki</span><div class="ts-yt"><input id="yt" placeholder="https://youtu.be/…" value="${esc(b.yt)}"><button class="btn btn-sm" data-yt>Kaydet</button></div></label>
      </div>
      <div class="p-head" style="margin-bottom:10px"><h2 style="font-size:20px">Dükkânlar (${b.dk.length})</h2><div class="acts"><button class="btn btn-line btn-sm" data-ekle-ac>+ Rotadan ekle</button></div></div>
      ${S.ekle ? `<div class="box" style="margin-bottom:14px"><div class="toolbar"><input type="search" id="ara" placeholder="Rotada ara" value="${esc(S.q)}"></div>
        <div class="ts-liste">${ROTA.filter(r => !b.dk.includes(r)).filter(ara()).slice(0, 6).map(r => `<div class="ts-satir"><div class="nm">${esc(r.ad)}<small>${esc(r.ilce)}</small></div><button class="btn btn-sm" data-ekle="${r.id}">Ekle</button></div>`).join("")}</div></div>` : ""}
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Dükkân</th><th>Durum</th></tr></thead><tbody>
      ${b.dk.map(x => `<tr class="row" data-dk="${x.id}"><td><div class="nm">${esc(x.ad)}</div><div class="sm">${esc(x.ilce)}</div></td><td>${tk(x.cek, "Çekildi")}${tk(x.kar.length, "Karakter")}${tk(x.yor, "Yorum")}</td></tr>
        ${S.acik === x.id ? `<tr class="det"><td colspan="2"><div class="ts-det">
          ${x.kar.length ? `<div class="krz-l">${K.sirali(x).map(k => K.rozet(k)).join("")}</div>` : ""}
          <div class="row2"><label class="field"><span>Instagram</span><input value="${esc(x.ig)}" placeholder="@dukkan"></label><label class="field"><span>Fotoğraf</span><button class="btn btn-line btn-sm" type="button" data-toast="Fotoğraf seçilir, dükkân sayfasına eklenir">+ Fotoğraf ekle</button></label></div>
          <label class="field"><span>Dükkânın hikâyesi <small>(sitedeki sayfasında görünür)</small></span><textarea rows="3" placeholder="Usta 30 yıldır…">${esc(x.acik)}</textarea></label>
          <div class="acts"><button class="btn btn-sm" data-kaydet>Kaydet</button><button class="btn btn-line btn-sm" data-cikar="${x.id}">Bölümden çıkar</button></div>
          <p class="hint" style="margin:0">Karakter, kapı sticker'ı ve yorum çekim panelinden girilir.</p></div></td></tr>` : ""}`).join("") || `<tr><td colspan="2" class="empty">Bu bölümde dükkân yok.</td></tr>`}
      </tbody></table></div>`;
  }

  function ekip() {
    return `<div class="p-head"><h2>Ekip</h2><div class="acts"><button class="btn btn-sm" data-toast="Ad, kullanıcı adı ve rol seçilir">+ Kişi ekle</button></div></div>
      <div class="ts-liste">${EKIP.map(e => `<div class="ts-satir"><div class="nm">${esc(e[0])}<small>${esc(e[1])}${e[2] ? " · " + esc(e[2]) : ""}</small></div><button class="btn btn-line btn-sm" data-toast="Yeni şifre gösterilir">Şifre sıfırla</button></div>`).join("")}</div>`;
  }

  function ciz() {
    document.querySelectorAll("#tabs [data-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === S.tab)));
    el.innerHTML = (S.tab === "oneri" ? oneriler() : S.tab === "ekip" ? ekip() : S.bol ? bolum() : bolumler())
      + `<p class="ts-alt">Ara sıra bakılanlar: <button data-toast="Ayrı bir sayfada durur">Özet grafikleri</button>·<button data-toast="Ayrı bir sayfada durur">Bekleme listesi</button>·<button data-toast="Ayrı bir sayfada durur">Tasarlanan dönerler</button></p>`;
    const a = document.getElementById("ara");
    if (a) a.addEventListener("input", e => { S.q = e.target.value; ciz(); const n = document.getElementById("ara"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
  }
  document.getElementById("tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (!b) return; S.tab = b.dataset.tab; S.bol = null; S.q = ""; S.ekle = false; ciz(); });
  el.addEventListener("click", e => {
    const t = e.target.closest("button,tr.row"); if (!t) return; const d = t.dataset;
    if (d.toast) return TS.toast(d.toast);
    if (d.rota) { const i = YENI.findIndex(o => o.id == d.rota), o = YENI.splice(i, 1)[0]; ROTA.unshift(TS.D(o.id, o.ad, o.yer.split(",")[0])); TS.toast("Rotaya alındı"); return ciz(); }
    if (d.gizle) { const i = YENI.findIndex(o => o.id == d.gizle); GIZ.unshift({ ad: YENI[i].ad, yer: YENI[i].yer }); YENI.splice(i, 1); TS.toast("Gizlendi, silinmedi"); return ciz(); }
    if (d.bol) { S.bol = +d.bol; S.acik = null; S.ekle = false; S.q = ""; return ciz(); }
    if ("geri" in d) { S.bol = null; return ciz(); }
    if (d.dur) { B.find(x => x.id === S.bol).durum = d.dur; TS.toast("Durum: " + DUR[d.dur]); return ciz(); }
    if ("yt" in d) { B.find(x => x.id === S.bol).yt = document.getElementById("yt").value; return TS.toast("YouTube linki kaydedildi"); }
    if ("ekleAc" in d) { S.ekle = !S.ekle; S.q = ""; return ciz(); }
    if (d.ekle) { B.find(x => x.id === S.bol).dk.push(TS.DK[d.ekle]); TS.toast("Eklendi"); return ciz(); }
    if (d.cikar) { const b = B.find(x => x.id === S.bol); b.dk = b.dk.filter(x => x.id != d.cikar); S.acik = null; TS.toast("Bölümden çıkarıldı"); return ciz(); }
    if ("kaydet" in d) { S.acik = null; TS.toast("Kaydedildi"); return ciz(); }
    if (d.dk) { S.acik = S.acik === +d.dk ? null : +d.dk; return ciz(); }
  });
  ciz();
})();
