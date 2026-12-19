/*
  afi Yapay Zekâ Defteri — ayarlar (sürüm 3.0.0)
  =================================
  Siteyi kendi sınıfınıza göre ayarlamak için yalnızca bu dosyayı düzenleyin.

  !!! BURAYA ASLA API ANAHTARI YAZMAYIN !!!
  Bu dosya GitHub Pages'te herkese açık yayımlanır; buraya yazılan her şeyi
  siteyi açan herkes görebilir. API anahtarları yalnızca sitedeki
  "Yapay zekâ bağlantısı" panelinden girilir ve o tarayıcıda kalır.
*/
window.AFI_AYARLAR = {
  // Sayfada görünen adlar
  kurum: "afi",
  siteAdi: "Yapay Zekâ Defteri",
  altBaslik: "6. sınıftan liseye",

  // İlk açılışta seçili sınıf: 1 = 6. sınıf, 2 = 7–8. sınıf, 3 = lise
  varsayilanSeviye: 2,

  baglanti: {
    // Bir tarayıcı siteyi ilk kez açtığında hangi bağlantı seçili gelsin?
    // Not: Canlı denemeler ayrıca öğretmen menüsünden açılmadıkça hiçbir bağlantı kullanılmaz.
    // "kapali"    : Çevrimdışı. Anahtar gerekmez, canlı denemeler kapalı kalır.
    // "ollama"    : Öğrencinin kendi bilgisayarındaki Ollama.
    // "uyumlu"    : Sınıfın yapay zekâ çiftliği ya da OpenAI uyumlu başka bir sunucu.
    // "anthropic" : Claude (bulut, API anahtarı ister)
    // "openai"    : OpenAI (bulut, API anahtarı ister)
    // "gemini"    : Google Gemini (bulut, API anahtarı ister)
    varsayilan: "kapali",

    // Panelde hangi seçenekler görünsün? Öğrencilere bulutu göstermek
    // istemiyorsanız ör. ["kapali", "ollama", "uyumlu"] yazın.
    izinliSaglayicilar: ["kapali", "ollama", "uyumlu", "anthropic", "openai", "gemini"],

    ollamaAdresi: "http://localhost:11434/v1",

    // Sınıf sunucusu (çiftlik). OpenAI uyumlu /v1 adresi olmalı.
    // Örnek: "http://192.168.137.250:11434/v1"  (sunucunun gerçek adresini yazın)
    uyumluAdi: "afi yapay zekâ çiftliği",
    uyumluAdresi: "",

    // Her sağlayıcı için önerilen model. Panelde "Modelleri getir" ile değiştirilebilir.
    modeller: {
      ollama: "qwen3.5:4b",
      uyumlu: "",
      anthropic: "claude-haiku-5-5",
      openai: "gpt-6.2-sol",
      gemini: "gemini-3.5-flash-lite"
    },

    // Bir tarayıcı sekmesinin gönderebileceği en fazla istek (bulut harcamasını sınırlar).
    oturumIstekSiniri: 60,

    // Ajan denemelerinde en fazla kaç adım atılsın?
    adimSiniri: 8,

  },

  // Öğretmen menüsü: canlı yapay zekâ denemeleri yalnızca buradan, PIN ile açılır.
  ogretmen: {
    // false yaparsanız Öğretmen düğmesi hiç görünmez ve canlı denemeler hiç açılmaz.
    menu: true,
    // PIN'in SHA-256 özeti. Varsayılan PIN: afi2026  (İLK İŞ DEĞİŞTİRİN!)
    // Yeni özeti Öğretmen menüsü > "Sayaç, puanlar ve PIN" bölümünden üretip buraya yapıştırın.
    // Not: Bu kilit tarayıcıda çalışır; öğrencilerin yanlışlıkla açmasını önler, gerçek bir güvenlik önlemi değildir.
    pinOzeti: "1eeb52f752179eaf1dae2b33d3ad20f1f20b9b2a3599b512503a266a8f169d25"
  },

  // Canlı denemelerde modele her seferinde verilen sınıf talimatı (sistem istemi).
  // Öğrenciler bunu "Serbest atölye" bölümünde görebilir.
  sinifTalimati:
    "Sen afi Yapay Zekâ Defteri'nde 11–18 yaş arası öğrencilere yardım eden bir öğrenme asistanısın. " +
    "Türkçe, kısa ve yaşa uygun yaz. Emin olmadığın bilgide bunu açıkça söyle; bilgi ya da kaynak uydurma. " +
    "Öğrenciden ad, adres, okul, telefon, fotoğraf gibi kişisel bilgi isteme; paylaşırsa bunun gerekmediğini nazikçe hatırlat. " +
    "Ödevi öğrencinin yerine bitirme; ipucu ve soruyla düşünmesine yardım et. " +
    "Yaşa uygun olmayan konulara girme. Zor bir şey yaşadığını söyleyen öğrenciyi güvendiği bir yetişkinle konuşmaya yönlendir."
};
