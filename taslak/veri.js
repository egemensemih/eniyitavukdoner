/* Taslak verisi: 7 Aralık 2026'daki gerçek kayıtlardan kopya. Hiçbir yere kaydedilmez. */
(function () {
  "use strict";
  const DK = {};
  const D = (id, ad, ilce, kar, cek) => DK[id] || (DK[id] = Object.defineProperty({ id, ad, ilce, kar: kar || [], kapi: [], cek: !!cek, yor: "", ig: "", acik: "", hesap: "", tutar: "" }, "karakterler", { get() { return this.kar; } }));
  const B = [
    { id: 6, no: 1, ad: "İstanbul'un En İyi Tavuk Dönerini Arıyoruz · Beşiktaş", durum: "cekildi", yt: "", dk: [D(53, "Hisar Büfe", "Beşiktaş", ["sossuz", "klasik"], 1), D(55, "Efes Döner İstanbul", "Beşiktaş", ["sos-canavari", "kitir"], 1), D(54, "Kantin Beşiktaş", "Beşiktaş", ["bol-malzemeli", "klasik"], 1), D(56, "Quaresma Çarşı Döner", "Beşiktaş", ["yeni-nesil", "sos-canavari"], 1)] },
    { id: 7, no: 2, ad: "İstanbul'un En İyi Tavuk Dönerini Arıyoruz · Üsküdar", durum: "planlaniyor", yt: "", dk: [D(16, "Şeker Döner", "Üsküdar"), D(34, "KT Hatay Döner", "Üsküdar"), D(31, "Yılmaz Usta Kilis Usulü Döner Çengelköy", "Üsküdar"), D(71, "Üsküdar Sokak Dönercisi & Kebapçısı", "Üsküdar"), D(69, "Hayn Gemüse Döner", "Üsküdar"), D(73, "Tavuk Fakültesi", "Üsküdar"), D(72, "Berlin Hamza Gemüse Döner", "Üsküdar"), D(74, "Dönerci İlyas Usta", "Üsküdar")] },
    { id: 1, no: 3, ad: "İstanbul'un Alman Dönercileri", durum: "planlaniyor", yt: "", dk: [D(38, "Közberg Döner", "Beylikdüzü"), D(37, "König Döner Haus", "Beyoğlu"), D(28, "Schönster Döner", "Kadıköy"), D(27, "Ufo German Döner Bahçeşehir", "Başakşehir"), D(26, "Das Haus Des Döners", "Beşiktaş"), D(25, "Das Döner Moda", "Kadıköy")] },
    { id: 3, no: 4, ad: "İstanbul Yeni Nesil Dönerciler", durum: "planlaniyor", yt: "", dk: [D(43, "Büfe de Büfe", "Şişli"), D(33, "Mavi Balloon", "Kadıköy"), D(30, "Löpsss Döner Levent", "Şişli"), D(23, "Döner Records Akaretler", "Beşiktaş")] },
    { id: 5, no: 5, ad: "İstanbul Suriye Dönercileri", durum: "planlaniyor", yt: "", dk: [D(22, "Anas Chicken Aksaray Şubesi", "Fatih")] },
    { id: 4, no: 9, ad: "İstanbul Tarihi Yarımada Dönerciler", durum: "planlaniyor", yt: "", dk: [D(20, "Tarihi Mavi Döner & Pide", "Fatih"), D(67, "Tat Sarıoğlu", "Fatih")] },
    { id: 8, no: 10, ad: "Büfe Dönercileri", durum: "planlaniyor", yt: "", dk: [D(61, "Tek Büfe", "Kadıköy"), D(60, "Barış Büfe Şaşkınbakkal", "Kadıköy"), D(64, "Öztürkler Büfe Kozyatağı", "Kadıköy"), D(11, "Erol Büfe", "Gaziosmanpaşa"), D(57, "Morgül Büfe", "Beşiktaş"), D(17, "Kamer Büfe", "Kağıthane")] },
    { id: 9, no: 11, ad: "Maslak Sanayi Dönercileri", durum: "planlaniyor", yt: "", dk: [] },
  ];
  const ROTA = [...Object.values(DK), D(77, "Dönerci Hüseyin Usta", "İzmit"), D(70, "Günay Döner (Mecidiyeköy)", "Şişli"), D(68, "Piltan Döner", "Kadıköy"), D(66, "Gıt Gıt Chicken", "Turgutlu"), D(19, "Dürüm Molası Osmanbey Döner", "Şişli"), D(9, "Dönerci Hakan Usta", "Avcılar"), D(47, "Durak 69", "Kartal"), D(48, "Eşiyok Odun Ateşinde Tavuk Döner", "Avcılar")];
  window.TS = {
    B, DK, ROTA, D,
    YENI: [{ id: 14, ad: "Fırat Cafe", yer: "Seyhan, Adana", neden: "Sütlü, soslu döner", t: "31 Ekim" }, { id: 6, ad: "Dönerci Mehmet Usta", yer: "Bornova, İzmir", neden: "", t: "10 Ekim" }],
    GIZ: [{ ad: "Morgül Burger-Pendik", yer: "Beşiktaş, İstanbul" }, { ad: "Ulutek Maker Atölyesi (deneme kaydı)", yer: "Görükle, Bursa" }],
    EKIP: [["Egemen", "Karakter seçici", "yorumu sitede görünür"], ["Tahsin", "Karakter seçici", "yorumu sitede görünür"], ["Abdullah", "Çekim ekibi", ""], ["Alperen", "Çekim ekibi", ""], ["Semih", "Süper yönetici", ""]],
    DUR: { planlaniyor: "Planlanıyor", cekildi: "Çekildi", yayinda: "Yayında" },
    esc: s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
    toast(m) { const t = document.getElementById("toast"); t.textContent = m; t.hidden = false; clearTimeout(this._t); this._t = setTimeout(() => t.hidden = true, 1800); },
    modal(baslik, html) { document.getElementById("modal-title").textContent = baslik; document.getElementById("modal-body").innerHTML = html; document.getElementById("modal").hidden = false; },
    kapat() { document.getElementById("modal").hidden = true; },
  };
  document.addEventListener("click", e => { if (e.target.closest("[data-close]")) TS.kapat(); });
})();
