# afi Yapay Zekâ Defteri: değişiklik günlüğü

Sürüm numaraları `ANA.ARA.YAMA` biçimindedir. Ana sayı yapı değiştiğinde, ara sayı yeni özellik eklendiğinde, yama sayısı hata düzeltildiğinde artar. Sitede sürüm, sol üstte marka altında, altbilgide ve öğretmen menüsünde görünür.

## 3.0.0 (13 Aralık 2026)

**Yapı**
- Dersler iki bölüme ayrıldı: **Temel: öğren ve pekiştir** (1–6) ve **Gelişmiş: ileri teknikler** (7–12). Her bölüm bir pekiştirme durağıyla biter.
- Sorumlu kullanım, Temel bölümün son dersi (6) oldu.
- Yeni dersler: **11. RAG: bilgiyi masaya getirmek** ve **12. Güvenlik: tuzaklar ve sınamalar**.
- Her derse “Örneklerle” bölümü (günlük hayattan dört örnek ve açıklama) ve “Pekiştir” soruları eklendi.

**Oyunlar ve puan**
- Her derse bir oyun: Yapay zekâ dedektifi, Eğitmen ol (gizli sınav), Model gibi düşün, İstem düellosu, Uydurma avcısı, Ne yapardın?, Araç ustası, Ajan sensin, Mesajı tamamla, Kart kutusu, Kütüphaneci, Tuzağı bul.
- Puan, seri, yıldız, ders rozetleri ve seviye (Çırak, Kalfa, Usta). Puanlar o tarayıcıda saklanır.
- Duraklarda eşleştirme oyunu.
- **Kendini dene** zamana karşı yarışmaya dönüştü: 50 soru, Temel, Gelişmiş ya da karışık; hız puanı, seri ve rekor.

**Öğretmen menüsü**
- Canlı yapay zekâ denemeleri ve bağlantı ayarları PIN’li öğretmen menüsüne taşındı. Varsayılan PIN `afi2026`; `ayarlar.js` içinden değiştirilir.
- Canlı denemeler menüden açılıp kapatılır. Kilitliyken derslerdeki canlı bloklar tek satıra iner ve çalışmaz.
- Menüden 50 soru Kahoot için metin olarak indirilebilir; öğrenci puanları sıfırlanabilir.

**Kaldırılanlar**
- Çalışma kâğıdı olarak yazdırma ve “Bu dersi bitirdim” kutusu (yerini ders rozetleri aldı).

**Düzeltmeler**
- Takvim ve hava aracında “pazar” ile “pazartesi”, “cuma” ile “cumartesi” karışması.

## 2.0.0 (13 Aralık 2026)

- GitHub Pages paketi: ayrı dosyalar, `ayarlar.js`, gömülü yazı tipleri, çevrimdışı açılış, uygulama olarak kurulum, 404 sayfası.
- Yapay zekâ bağlantısı: Ollama, sınıf sunucusu (OpenAI uyumlu), Claude, OpenAI ve Gemini; anahtar yalnızca tarayıcıda.
- Canlı denemeler (3, 4, 5, araç, ajan, skill dersleri) ve serbest atölye.
- Sayfa içi MCP sunucuları ve JSON-RPC mesaj kaydı.
- afi markası: logo, simgeler, paylaşım görseli.

## 1.0.0 (16 Kasım 2026)

- İlk sürüm: tek sayfa, 10 ders, üç sınıf katmanı (6, 7–8, lise), oyuncak modeller, sözlük, 9 soruluk sınav.
