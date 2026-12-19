# afi Yapay Zekâ Defteri

**Sürüm 3.0.0.** Ayrıntılar için [DEGISIKLIKLER.md](DEGISIKLIKLER.md).

Yapay zekâyı sıfırdan anlatan, oyunlarla pekiştiren etkileşimli bir defter. Dersler iki bölümdür:

- **Temel: öğren ve pekiştir** (1–6): yapay zekâ nedir, makine öğrenmesi, dil modeli, istem ve bağlam, yanılgı, sorumlu kullanım.
- **Gelişmiş: ileri teknikler** (7–12): araçlar, ajan, MCP, skill, RAG, güvenlik.

Her ders aynı yolu izler: **Anla, Örneklerle, Dene ve oyna, Pekiştir, Üret.** Sınıf seçimi (6, 7–8, lise) her dersteki derin katları açar. Her bölüm bir durakla (eşleştirme oyunu ve yarışma) biter.

- **Oyunlar ve puan:** Her derste bir oyun; puan, seri, yıldız, ders rozetleri ve seviye (Çırak, Kalfa, Usta). Puanlar o tarayıcıda saklanır.
- **Kendini dene:** 50 soruluk bankadan zamana karşı yarışma.
- **Öğretmen menüsü:** Gerçek bir yapay zekâya bağlanan canlı denemeler yalnızca PIN’li öğretmen menüsünden açılır. Kilitliyken canlı bloklar tek satıra iner ve çalışmaz; oyunlar, oyuncak modeller ve MCP sunucuları her zaman çalışır.
- **Çevrimdışı açılış:** Yazı tipleri siteyle birlikte gelir; ilk ziyaretten sonra site internetsiz de açılır.

---

## 1. GitHub Pages'e yükleme

1. GitHub'da **New repository** ile yeni bir depo açın. Örnek ad: `yapay-zeka-defteri`. Ücretsiz hesapta GitHub Pages için depo **Public** olmalıdır.
2. Depo sayfasında **Add file → Upload files**. Zip'i bilgisayarınızda açın ve içindeki **bütün dosya ve klasörleri** (`index.html`, `ayarlar.js`, `assets` klasörü vb.) sürükleyip bırakın. Zip'in kendisini değil, içindekileri yükleyin. **Commit changes**.
3. **Settings → Pages** bölümünde *Source* olarak **Deploy from a branch**, dal olarak **main** ve klasör olarak **/ (root)** seçip **Save**.
4. Bir iki dakika sonra site şu adreste açılır: `https://KULLANICI-ADINIZ.github.io/yapay-zeka-defteri/`

> `.nojekyll` gizli bir dosyadır; Windows'ta görünmeyebilir. Yüklenmese de site çalışır.

## 2. Siteyi kendinize göre ayarlama: `ayarlar.js`

Düzenlemeniz gereken tek dosya budur. GitHub'da dosyayı açıp kalem simgesiyle düzenleyebilirsiniz.

| Alan | Ne işe yarar |
|---|---|
| `kurum`, `siteAdi`, `altBaslik` | Sayfada görünen adlar |
| `varsayilanSeviye` | İlk açılışta seçili sınıf (1, 2, 3) |
| `baglanti.varsayilan` | Bir tarayıcı siteyi ilk kez açtığında seçili bağlantı |
| `baglanti.izinliSaglayicilar` | Panelde hangi seçenekler görünsün (ör. öğrencilere bulutu göstermemek için `["kapali","ollama","uyumlu"]`) |
| `baglanti.uyumluAdresi` | Sınıf sunucusunun `/v1` adresi |
| `baglanti.modeller` | Sağlayıcı başına önerilen model |
| `baglanti.oturumIstekSiniri` | Bir sekmenin gönderebileceği en fazla istek |
| `baglanti.adimSiniri` | Ajan denemelerinde en fazla model çağrısı |
| `ogretmen.menu` | `false` yapılırsa Öğretmen düğmesi görünmez, canlı denemeler hiç açılmaz |
| `ogretmen.pinOzeti` | Öğretmen PIN’inin özeti. Varsayılan PIN: **afi2026**. İlk iş değiştirin. |
| `sinifTalimati` | Modele her istekte verilen sınıf talimatı (sistem istemi) |

> **`ayarlar.js` dosyasına asla API anahtarı yazmayın.** Bu dosya herkese açık yayımlanır.

## 3. Öğretmen menüsü ve canlı denemeler

Sol çubuğun en altındaki **Öğretmen** düğmesi menüyü açar.

1. PIN’i girin (varsayılan `afi2026`).
2. **Canlı yapay zekâ denemeleri** anahtarını açın. Bağlantı ayarları görünür.
3. Bağlantıyı seçin (aşağıda), **Bağlantıyı dene** ile kontrol edin.
4. Kilit varsayılan olarak sekme kapanınca kendiliğinden kapanır. Öğrencilerin canlı denemeyi kullanacağı bir bilgisayarda **Bu bilgisayarda kilit açık kalsın** işaretlenebilir; dersten sonra **Kilitle**’ye basın.

Canlı denemeler üç koşul birlikte sağlanınca çalışır: kilit açık, canlı denemeler açık, bağlantı ayarı tamam.

**PIN’i değiştirmek:** Menüde *Sayaç, puanlar ve PIN* bölümüne yeni PIN’i yazıp **Özet üret**’e basın; çıkan metni `ayarlar.js` içindeki `ogretmen.pinOzeti` alanına yapıştırıp dosyayı GitHub’a yükleyin. Uzun bir PIN seçin.

> Bu kilit tarayıcıda çalışır. Öğrencilerin yanlışlıkla açmasını önler; tarayıcıyı ve geliştirici araçlarını iyi bilen biri aşabilir. Gerçek bir güvenlik önlemi değildir. Bu yüzden bulut API anahtarını öğrencilerin bilgisayarına girmeyin.

Menüde ayrıca 50 soruyu **Kahoot için metin olarak indirme** ve bu bilgisayardaki **öğrenci puanlarını sıfırlama** düğmeleri vardır.

## 4. Bağlantı seçenekleri

### Çevrimdışı (varsayılan)
Öğretmen menüsünde canlı denemeler kapalıyken site tamamen çevrimdışı çalışır: oyunlar, oyuncak modeller, yarışma, sözlük ve 9. dersteki MCP sunucuları.

### Ollama (öğrencinin kendi bilgisayarı)
Ücretsizdir ve yazılanlar bilgisayardan çıkmaz. Tarayıcıdaki bir site Ollama'ya ancak Ollama o sitenin adresine izin verirse ulaşabilir:

1. Ollama'yı kapatın (sağ alttaki simge → *Quit Ollama*).
2. Öğretmen menüsündeki **“Ollama ya da sınıf sunucusu için kurulum”** bölümündeki PowerShell komutunu kopyalayıp çalıştırın. Komut sitenizin adresini `OLLAMA_ORIGINS` ayarına, **varsa önceki değerleri silmeden** ekler. Elle yapmak isterseniz değer şudur: `https://KULLANICI-ADINIZ.github.io`
3. Ollama'yı yeniden açın. Model yoksa: `ollama pull qwen3.5:4b`
4. Chrome ya da Edge “yerel ağdaki cihazlara bağlan” izni sorarsa **İzin ver**.

Araç ve ajan derslerinde modelin araç çağırabilmesi gerekir; `qwen3.5:4b` gibi araç destekli modelleri seçin.

### Sınıf sunucusu (afi yapay zekâ çiftliği)
`ayarlar.js` içinde `uyumluAdresi` alanına sunucunun OpenAI uyumlu adresini yazın, ör. `http://192.168.137.250:11434/v1`. Site yalnızca sohbet isteği gönderir (`/chat/completions` ve model listesi için `/models`); model indirme, silme ya da sunucu ayarına dokunmaz.

Sunucu tarafında yalnızca öğretmenin yapacağı ayarlar:
- `OLLAMA_ORIGINS` değerine sitenin adresini, **mevcut değerleri koruyarak** virgülle ekleyin.
- Ollama'nın ağa açık olması gerekir (`OLLAMA_HOST=0.0.0.0`) ve güvenlik duvarında 11434 numaralı bağlantı noktasına izin verilmelidir.
- Çok sayıda öğrenci aynı anda sorarsa istekler sıraya girer. `oturumIstekSiniri` ile yükü sınırlayabilirsiniz.

Tarayıcı notu: Site https ile yayımlandığı için yerel ağdaki `http://` adreslerine Chrome ve Edge izin vererek bağlanır. Firefox ve Safari bu istekleri engelleyebilir.

### Bulut: Claude, OpenAI, Gemini
API anahtarı ve kredi gerekir. Anahtar adresleri: [Claude Console](https://platform.claude.com/), [OpenAI](https://platform.openai.com/api-keys), [Google AI Studio](https://aistudio.google.com/apikey).

- Anahtar öğretmen menüsüne yapıştırılır ve **yalnızca o tarayıcıda** tutulur. *Bu bilgisayarda hatırla* işaretli değilse sekme kapanınca silinir.
- Anahtar yalnızca seçilen sağlayıcının adresine gönderilir; GitHub'a ya da başka bir yere gitmez.
- Sağlayıcının panelinden **aylık harcama sınırı** koyun.
- **Bulut anahtarını öğrencilerle paylaşmayın.** Ortak bilgisayarlarda *hatırla* seçeneğini kullanmayın. Öğrenciler için yerel model ya da sınıf sunucusu önerilir.
- Bulut sağlayıcıların kullanım koşullarında yaş sınırları ve 18 yaş altı kullanıcılara hizmet veren uygulamalar için kurallar bulunur. Sınıfta bulut modeli kullanmadan önce sağlayıcının güncel koşullarını okuyun; en güvenli yol, bulutu öğretmen bilgisayarından projeksiyonla göstermektir.

**Neden anahtar tarayıcıda?** GitHub Pages yalnızca dosya sunar; anahtarı gizleyecek bir sunucu yoktur. Bu yüzden her kullanıcı kendi anahtarını kendi tarayıcısına girer. Okul genelinde tek bir bulut anahtarı paylaşılacaksa, anahtarı tutan küçük bir ara sunucu gerekir; o durumda bu sunucunun adresi “OpenAI uyumlu sunucu” seçeneğine yazılabilir.

## 5. Güvenlik önlemleri

- Sayfa yalnızca kendi dosyalarından betik çalıştırır (içerik güvenlik politikası); dışarıdan betik, yazı tipi ya da izleme kodu yüklenmez.
- Modelden gelen her metin düz metin olarak yazılır, HTML olarak çalıştırılmaz.
- İstekler çerez ve yönlendiren adres bilgisi göndermez.
- Mesaj gönderme gibi geri alınamaz araçlar, model istese bile kullanıcı onayı olmadan çalışmaz; üstelik bu sürümde hiçbir mesaj gerçekten gönderilmez (alıştırma sunucusu).
- Hava durumu, takvim ve kütüphane verileri alıştırma için uydurulmuştur ve sayfada öyle belirtilir.
- Serbest atölye, telefon numarası, e-posta, kimlik numarası ya da adres gibi görünen bilgileri göndermeden önce uyarır.

## 6. Güncelleme ve sürümler

Sürüm numarası sol üstte, altbilgide ve öğretmen menüsünde görünür; her sürümdeki değişiklikler [DEGISIKLIKLER.md](DEGISIKLIKLER.md) dosyasındadır. Yeni bir sürümü yüklerken bütün dosyaları değiştirin (eski `assets` klasörünün üstüne yazın). Site önce ağdan yükler, bu yüzden güncellemeler hemen görünür. Tarayıcı eski sürümü gösterirse sayfayı Ctrl+Shift+R ile yenileyin.

Öğrenci puanları tarayıcıda (`localStorage`) tutulur; yeni sürüm yüklemek puanları silmez.

## 7. Sorun giderme

| Görülen | Olası neden ve çözüm |
|---|---|
| Canlı denemeler tek satır görünüyor, çalışmıyor | Öğretmen menüsünde kilit kapalı ya da canlı denemeler anahtarı kapalı. PIN ile açın, anahtarı açın, bağlantıyı tamamlayın. |
| PIN kabul edilmiyor | `ayarlar.js` içindeki `ogretmen.pinOzeti`, menüdeki “Özet üret” çıktısıyla aynı olmalı. Varsayılan PIN: afi2026. |
| “Sunucuya ulaşılamadı” (Ollama) | Ollama kapalı, `OLLAMA_ORIGINS` sitenin adresini içermiyor ya da Chrome'un yerel ağ izni reddedilmiş. Kurulum adımlarını tekrarlayın; tarayıcının adres çubuğundaki kilit simgesinden izni açın. |
| “Anahtar kabul edilmedi (401/403)” | Anahtar yanlış kopyalanmış ya da iptal edilmiş. Yeniden yapıştırın. |
| “Model ya da adres bulunamadı (404)” | Model adı yanlış. Panelde **Modelleri getir** ile listeden seçin. |
| “İstek sınırına takıldın (429)” | Sağlayıcı kotası ya da kredi bitmiş. Bekleyin ya da hesabı kontrol edin. |
| Araç ve ajan derslerinde model araç çağırmıyor | Seçilen model araç kullanımını desteklemiyor olabilir. Araç destekli bir model seçin. |
| Yerel modelde ilk cevap çok geç geliyor | İlk istek modeli belleğe yükler. İkinci istek daha hızlıdır. |

## 8. Dosyalar

```
index.html            sayfa
ayarlar.js            öğretmenin düzenleyeceği ayarlar
assets/css/           stil ve yazı tipi tanımları
assets/fonts/         Lexend, Caveat, IBM Plex Mono (SIL Open Font License 1.1)
assets/js/sorular.js  50 soruluk banka (pekiştirme, yarışma, Kahoot)
assets/js/oyunlar.js  oyunlar, puan, rozet, yarışma
assets/js/yz.js       yapay zekâ bağlantı katmanı (4 API biçimi) ve öğretmen kilidi
assets/js/mcp.js      sayfa içi MCP sunucuları ve JSON-RPC kaydı
assets/js/dersler.js  oyuncak modeller, alıştırmalar, ilerleme
assets/js/canli.js    öğretmen menüsü ve canlı denemeler
DEGISIKLIKLER.md      sürüm geçmişi
sw.js                 çevrimdışı açılış
site.webmanifest      uygulama olarak kurma
404.html              bulunamayan sayfa
```

## 9. Neler denendi

Dört bağlantı biçimi (Claude Messages API, OpenAI Responses API, Gemini generateContent, OpenAI uyumlu Chat Completions), belgelenmiş biçimlerini taklit eden ve gelen istekleri denetleyen sahte sunuculara karşı Chrome'da uçtan uca denendi. Denenenler: araç çağrıları, çok adımlı ajan, onay ve ret, skill yükleme, RAG ve enjeksiyon denemeleri, model listesi, yanlış anahtar ve desteklenmeyen ayar durumları, öğretmen kilidi (yanlış ve doğru PIN, kilitliyken isteğin engellenmesi). Bütün oyunlar ve yarışma baştan sona oynatılarak denendi. Gerçek sağlayıcılarla, gerçek Ollama ile ve sınıf sunucusuyla denenmedi; ilk kullanımda öğretmen menüsündeki **Bağlantıyı dene** düğmesiyle kontrol edin.

Kaynaklar: [Model Context Protocol belirtimi](https://modelcontextprotocol.io/specification/2026-07-28), [Agent Skills belirtimi](https://agentskills.io/specification), [UNESCO öğrenciler için yapay zekâ yetkinlik çerçevesi](https://unesdoc.unesco.org/ark:/48223/pf0000391105), [MEB Yapay Zekâ Uygulamaları dersi](https://tymm.meb.gov.tr/ogretim-programlari/ortaokul-yapay-zeka-uygulamalari-dersi/18).

Bir afi projesi.
