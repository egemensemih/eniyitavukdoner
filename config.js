// eniyitavukdoner.com — ayarlar
window.SITE_CONFIG = {
  SUPABASE_URL: "https://glonoumtcfrzjybuslnw.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_8aQzEW5k8xWrFZxtoSrhsQ_FpqOkrao",

  // Serinin başlangıç tarihi (geri sayım bu tarihe göre çalışır)
  SERI_BASLANGIC: "2027-01-01T00:00:00+03:00",

  // Bağlantılar
  // "Seriyi izle" düğmesi bu kanala gider
  YOUTUBE_URL: "https://www.youtube.com/@Denedik",
  // Sayfanın altındaki sosyal medya hesapları
  SOSYAL: [
    { tur: "youtube",   ad: "@denedik",         url: "https://www.youtube.com/@Denedik" },
    { tur: "youtube",   ad: "@eniyitavukdoner", url: "https://www.youtube.com/@eniyitavukdoner" },
    { tur: "instagram", ad: "@denedikco",       url: "https://www.instagram.com/denedikco/" },
    { tur: "instagram", ad: "@eniyitavukdoner", url: "https://www.instagram.com/eniyitavukdoner/" },
    { tur: "tiktok",    ad: "@denedikco",       url: "https://www.tiktok.com/@denedikco" },
    { tur: "tiktok",    ad: "@eniyitavukdoner", url: "https://www.tiktok.com/@eniyitavukdoner" }
  ],

  // İletişim / KVKK başvuru adresi (sitenin altında ve KVKK sayfasında görünür)
  ILETISIM_EPOSTA: "eniyitavukdoner@gmail.com",

  // KVKK: veri sorumlusunun resmî bilgileri (KVKK sayfasında görünür).
  // Şahıs işletmesiyse ad soyad, şirketse ticaret unvanı yazılır.
  VERI_SORUMLUSU: { unvan: "Denedik YouTube Kanalı adına Egemen Semih Sönmez", adres: "Bebek, Beşiktaş / İstanbul, Türkiye", kep: "" },

  // Puanlama: her kişi on kriteri 10 üzerinden puanlar, toplam 100. Mekânın puanı kişilerin ortalaması.
  KISILER: [{ k: "tahsin", ad: "Tahsin" }, { k: "egemen", ad: "Egemen" }],
  KRITERLER: [
    ["et", "Et lezzeti"], ["marinasyon", "Marinasyon"], ["ekmek", "Ekmek / lavaş"], ["sos", "Sos"], ["garnitur", "Garnitür ve çeşit"],
    ["porsiyon", "Porsiyon"], ["fiyat", "Fiyat / performans"], ["hijyen", "Hijyen ve temizlik"], ["hizmet", "Hizmet"], ["ortam", "Ortam"]
  ],

  // Sayaç eşiği: gerçek sayı bu eşiğe ulaşana kadar eşiğin altında, zamanla
  // artan bir sayı gösterilir; eşik geçilince gerçek sayı görünür. Kapatmak için 0 yap.
  SAYAC_ESIK: { recete: 300, bekleyen: 200 }
};
