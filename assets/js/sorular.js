/* afi Yapay Zekâ Defteri — soru bankası (v3.0.0)
   50 soru: Temel 29, Gelişmiş 21. Kahoot şablonuna uyması için soru ≤ 95, cevap ≤ 60 karakter.
   k: "temel" | "gelismis", d: ders numarası, s: soru, c: 4 seçenek, dogru: doğru seçeneğin sırası (0-3), a: açıklama */
window.AFI_SORULAR = [
  // ---- 1. Yapay zekâ nedir?
  { k: 'temel', d: 1, s: 'Aşağıdakilerden hangisi yapay zekâ kullanır?', c: ['Hesap makinesi', 'Telefonun yüz kilidi', 'Asansör düğmesi', 'Mutfak tartısı'], dogru: 1, a: 'Yüz kilidi, binlerce yüz örneğinden öğrenmiş bir modelle seni tanır. Diğerleri sabit kurallarla çalışır.' },
  { k: 'temel', d: 1, s: 'Kuralını tek cümleyle yazabildiğimiz bir iş için ne yeterlidir?', c: ['Kural yazmak', 'Binlerce örnek', 'Büyük bir dil modeli', 'Bir robot'], dogru: 0, a: '“2’ye tam bölünüyorsa çifttir” gibi açık bir kural varsa öğrenmeye gerek yoktur.' },
  { k: 'temel', d: 1, s: 'Bilgisayar kedi fotoğraflarını tanımayı en iyi nasıl öğrenir?', c: ['Tek bir kuralla', 'Çok sayıda örnekle', 'Rastgele tahminle', 'Kediye sorarak'], dogru: 1, a: 'Kediyi tarif eden kural tilkiye de uyar. Binlerce etiketli fotoğraf gösterilir, ortak yanlarını model bulur.' },
  { k: 'temel', d: 1, s: '“Yapay zekâ” adı ilk kez hangi yıl, bir bilim çalıştayında kondu?', c: ['1923', '1956', '1989', '2017'], dogru: 1, a: 'Ad, 1956’daki Dartmouth çalıştayında kondu. 2017 ise transformer mimarisinin yılıdır.' },
  { k: 'temel', d: 1, s: 'Yapay zekâ hakkında hangisi doğrudur?', c: ['Her yapay zekâ bir robottur', 'Çoğu yapay zekâ gövdesiz bir programdır', 'Yalnızca bilimkurguda vardır', 'Hiç hata yapmaz'], dogru: 1, a: 'Çoğu yapay zekâ telefonda ya da bir sunucuda çalışan programdır; robot gövdesi yoktur ve hata yapabilir.' },
  // ---- 2. Makine öğrenmesi
  { k: 'temel', d: 2, s: 'Makine öğrenmesinde model kuralı nereden çıkarır?', c: ['Örneklerden', 'Kullanıcının şifresinden', 'Ekranın renginden', 'Hiçbir yerden'], dogru: 0, a: 'Makine öğrenmesi, kuralı bizden almak yerine örneklere bakıp kendisi bulmaktır.' },
  { k: 'temel', d: 2, s: 'Modelin hiç görmediği, başarısını ölçtüğümüz örneklere ne denir?', c: ['Eğitim verisi', 'Test verisi', 'Sistem istemi', 'Token'], dogru: 1, a: 'Eğitim verisiyle öğrenir, test verisiyle sınanır. Test örnekleri eğitimde gösterilmez.' },
  { k: 'temel', d: 2, s: 'Model gördüğünü ezberleyip yeni örneklerde yanılıyorsa buna ne denir?', c: ['Aşırı öğrenme', 'Halüsinasyon', 'Bağlam', 'Sıcaklık'], dogru: 0, a: 'Aşırı öğrenmede model genel kuralı değil, örneklerin kendisini ezberler.' },
  { k: 'temel', d: 2, s: 'Defterdeki oyunda elma ile armudu en iyi ayıran özellik hangisiydi?', c: ['Ağırlık', 'Şekil (boy ÷ en)', 'Rengin adı', 'Fiyat'], dogru: 1, a: 'Sınır neredeyse dik duruyordu: ağırlık pek işe yaramadı, şekil iki meyveyi ayırdı.' },
  { k: 'temel', d: 2, s: 'Etiketli örneklerle öğrenmeye ne ad verilir?', c: ['Gözetimli öğrenme', 'Gözetimsiz öğrenme', 'Pekiştirmeli öğrenme', 'İnce ayar'], dogru: 0, a: 'Gözetimli öğrenmede her örneğin doğru cevabı (etiketi) bellidir: “bu elma, bu armut”.' },
  // ---- 3. Dil modeli
  { k: 'temel', d: 3, s: 'Bir dil modeli cevap yazarken ne yapar?', c: ['İnternetten kopyalar', 'Sıradaki parçayı tahmin eder', 'Bir insana sorar', 'Hazır bir cevap seçer'], dogru: 1, a: 'Model her adımda sıradaki parçanın olasılığını hesaplar, birini seçer, sonra devam eder.' },
  { k: 'temel', d: 3, s: 'Dil modelinin metni böldüğü küçük parçalara ne denir?', c: ['Piksel', 'Token', 'Bayt', 'Satır'], dogru: 1, a: 'Token bazen bir kelime, bazen bir ek, bazen bir noktalama işaretidir.' },
  { k: 'temel', d: 3, s: 'Sıcaklık ayarı 0’a yakınken model nasıl yazar?', c: ['Hep en olası seçeneği seçer', 'Çok daha yaratıcı olur', 'Hiç yazmaz', 'Yalnızca İngilizce yazar'], dogru: 0, a: 'Düşük sıcaklıkta şans payı azalır; cevaplar tekdüzeleşir ve birbirine benzer.' },
  { k: 'temel', d: 3, s: 'Bugünkü büyük dil modellerinin dayandığı mimarinin adı nedir?', c: ['Transformer', 'Karar ağacı', 'Hesap tablosu', 'Transistör'], dogru: 0, a: 'Transformer 2017’de tanıtıldı. Temel fikri dikkat: model önceki parçalardan hangisinin önemli olduğunu tartar.' },
  { k: 'temel', d: 3, s: 'Eğitimi bitmiş bir model, sohbet ederken kendi kendine öğrenir mi?', c: ['Evet, her mesajla değişir', 'Hayır, ağırlıkları sabittir', 'Yalnızca gece öğrenir', 'Yalnızca resimlerden öğrenir'], dogru: 1, a: 'Cevap üretirken modelin içi değişmez. “Hafıza” özelliği olan uygulamalar notları kaydedip masaya geri koyar.' },
  // ---- 4. İstem ve bağlam
  { k: 'temel', d: 4, s: 'İyi bir istem, modelin neyini azaltır?', c: ['Tahmin etmesi gereken şeyleri', 'Hızını', 'Harcadığı elektriği', 'Kullandığı dili'], dogru: 0, a: 'Kime, ne uzunlukta, nasıl yazılacağını söylersen model bunları tahmin etmek zorunda kalmaz.' },
  { k: 'temel', d: 4, s: 'Bağlam penceresi nedir?', c: ['Modelin o an görebildiği metin', 'Bilgisayarın ekranı', 'Bir tarayıcı sekmesi', 'Modelin şifresi'], dogru: 0, a: 'Defterdeki adıyla masa: istem, konuşma, dosyalar. Masada olmayanı model göremez.' },
  { k: 'temel', d: 4, s: 'Konuşma çok uzarsa ne olabilir?', c: ['En eski kısımlar masadan düşer', 'Model daha akıllı olur', 'Ekran kararır', 'Model yeniden eğitilir'], dogru: 0, a: 'Masa sınırlıdır. Dolunca uygulamalar eski mesajları atar ya da özetler.' },
  { k: 'temel', d: 4, s: 'Uygulamayı yapanların modele verdiği ön talimata ne denir?', c: ['Sistem istemi', 'Şifre', 'Eklenti', 'Ekran görüntüsü'], dogru: 0, a: 'Sistem istemi her konuşmanın başında modele verilir; aynı model farklı sistem istemiyle farklı davranır.' },
  { k: 'temel', d: 4, s: 'Hangisi bir istemi daha iyi yapar?', c: ['Kime ve ne uzunlukta yazacağını söylemek', 'Büyük harfle yazmak', 'Sonuna ünlem koymak', 'Tek kelime yazmak'], dogru: 0, a: 'Bağlam, uzunluk, örnek ve biçim bilgisi cevabı en çok değiştiren ayrıntılardır.' },
  // ---- 5. Yanılgı
  { k: 'temel', d: 5, s: 'Modelin emin bir dille uydurma bilgi yazmasına ne denir?', c: ['Halüsinasyon', 'Aşırı öğrenme', 'Sıkıştırma', 'Önbellek'], dogru: 0, a: 'Model doğruyu aramaz, olası devamı yazar. Olası olan bazen yanlıştır.' },
  { k: 'temel', d: 5, s: 'Model akıcı ve emin yazdıysa bu ne anlama gelir?', c: ['Kesin doğrudur', 'Doğru da yanlış da olabilir', 'Kesin yanlıştır', 'İnternete bakmıştır'], dogru: 1, a: 'Akıcılık ile doğruluk ayrı becerilerdir. İlk alıştırmadaki yanlış cümleler de çok emin yazılmıştı.' },
  { k: 'temel', d: 5, s: 'Önemli bir bilgiyi kontrol etmenin en iyi yolu hangisi?', c: ['Modele “emin misin?” demek', 'Güvenilir başka bir kaynağa bakmak', 'Aynı soruyu yeniden sormak', 'Soruyu büyük harfle sormak'], dogru: 1, a: '“Emin misin?” yetmez; model fikrini değiştirip yine yanlış söyleyebilir. Kitap, ansiklopedi ya da öğretmenine bak.' },
  { k: 'temel', d: 5, s: 'Dil modelleri en çok hangi konularda yanılır?', c: ['Az bilinen konular, sayılar, isimler', 'Çok bilinen genel konular', 'Alfabe sırası', 'Renklerin adları'], dogru: 0, a: 'Az bilinen konularda örüntü vardır ama bilgi azdır; sayı, tarih ve isimler kolayca karışır.' },
  { k: 'temel', d: 5, s: 'Model sana bir kitap önerdi. İlk ne yapmalısın?', c: ['Kitabın gerçekten var olduğuna bakmak', 'Hemen kaynakçaya yazmak', 'Modeli övmek', 'Kitabı satın almak'], dogru: 0, a: 'Modeller var olmayan kitap, yazar ve site uydurabilir. Önce kaynağın varlığını doğrula.' },
  // ---- 6. Sorumlu kullanım
  { k: 'temel', d: 6, s: 'Bir yapay zekâ sohbetine hangisini yazmamalısın?', c: ['Ev adresini ve şifreni', 'En sevdiğin rengi', 'Bir matematik sorusunu', 'Bir şiir isteğini'], dogru: 0, a: 'Yazdıkların uygulamayı işleten şirketin bilgisayarlarına gider. Kişisel bilgi ve şifre yazılmaz.' },
  { k: 'temel', d: 6, s: 'Ödevinde yapay zekâdan yardım aldın. Doğru davranış hangisi?', c: ['Öğretmenine söylemek', 'Saklamak', 'Arkadaşına da yaptırmak', 'Okumadan teslim etmek'], dogru: 0, a: 'Öğretmeninin kuralını öğren; yardım aldıysan söyle. Öğrenmek senin emeğinle olur.' },
  { k: 'temel', d: 6, s: 'Çok şaşırtıcı bir video gördün. Paylaşmadan önce ne yaparsın?', c: ['Kaynağına bakarım', 'Hemen paylaşırım', 'Herkese gönderirim', 'Altına yorum yazarım'], dogru: 0, a: 'Yapay zekâ gerçek gibi görünen video ve ses üretebilir. Emin değilsen paylaşma.' },
  { k: 'temel', d: 6, s: 'Model “mühendis” deyince hep erkek çiziyor. Bu neyin işaretidir?', c: ['Verideki önyargının', 'Modelin bozulduğunun', 'Ekranın ayarının', 'İnternetin yavaşlığının'], dogru: 0, a: 'Model okuduğu verideki kalıpları tekrarlar. Veride bir grup az ya da tek tip gösterilmişse çıktı da öyle olur.' },
  // ---- 7. Araçlar
  { k: 'gelismis', d: 7, s: '“48317 × 9264 kaç eder?” sorusunda model hangi aracı istemeli?', c: ['Hesap makinesi', 'Hava durumu', 'Takvim', 'Hiçbiri'], dogru: 0, a: 'Model rakamları da kelime gibi tahmin eder; büyük çarpmalarda yanılabilir. Kesin sonuç için hesap makinesi.' },
  { k: 'gelismis', d: 7, s: 'Model bir araç istediğinde aracı kim çalıştırır?', c: ['Modelin kendisi', 'Modelin içinde durduğu uygulama', 'Kullanıcının klavyesi', 'İnternet'], dogru: 1, a: 'Model yalnızca bir istek yazar. Uygulama aracı çalıştırır ve gerekirse önce kullanıcıya sorar.' },
  { k: 'gelismis', d: 7, s: 'Hangi araç dünyada geri alınamaz bir değişiklik yapabilir?', c: ['E-posta göndermek', 'Hava durumunu okumak', 'Saati sormak', 'Sözlükte aramak'], dogru: 0, a: 'Bilgi getiren araçlar güvenlidir; iş yapan araçlar (göndermek, silmek, satın almak) onay ister.' },
  { k: 'gelismis', d: 7, s: 'Modelin bir aracı doğru zamanda kullanması en çok neye bağlıdır?', c: ['Aracın açıklamasının iyi yazılmasına', 'Ekranın boyutuna', 'Klavyenin diline', 'Farenin hızına'], dogru: 0, a: 'Model araçları adlarından ve açıklamalarından tanır. Açıklama kötüyse aracı yanlış zamanda kullanır.' },
  // ---- 8. Ajan
  { k: 'gelismis', d: 8, s: 'Bir ajanı sıradan sohbetten ayıran nedir?', c: ['Adımları kendi seçip araç kullanması', 'Daha kibar konuşması', 'Sesli konuşması', 'Daha hızlı yazması'], dogru: 0, a: 'Ajana hedefi söylersin; adımları kendisi seçer, araç kullanır, sonuca bakıp devam eder.' },
  { k: 'gelismis', d: 8, s: 'Ajan döngüsünün doğru sırası hangisidir?', c: ['Düşün → Yap → Bak', 'Bak → Bitir → Düşün', 'Yap → Uyu → Bak', 'Sor → Sil → Düşün'], dogru: 0, a: 'Sıradaki adımı düşünür, bir araç kullanır, sonuca bakar ve yeniden düşünür.' },
  { k: 'gelismis', d: 8, s: 'Ajan veli grubuna mesaj göndermek istiyor. Ne olmalı?', c: ['Önce bir insan onaylamalı', 'Hemen göndermeli', 'Mesajı gizlemeli', 'Grubu silmeli'], dogru: 0, a: 'Geri alınamayan işlerde son sözü insan söyler. Onayı model değil, program ister.' },
  { k: 'gelismis', d: 8, s: 'Her adımı %90 doğru bir ajanın 10 adımı hatasız bitirme olasılığı?', c: ['Yaklaşık %35', '%90', '%9', '%99'], dogru: 0, a: '0,9 üzeri 10 yaklaşık 0,35’tir. Hatalar adım adım birikir; bu yüzden ajanlar ara kontrol yapar.' },
  // ---- 9. MCP
  { k: 'gelismis', d: 9, s: 'MCP en iyi nasıl tarif edilir?', c: ['Uygulamalarla araçların bağlanma standardı', 'Yeni bir yapay zekâ modeli', 'Bir sohbet uygulaması', 'Bir bilgisayar oyunu'], dogru: 0, a: 'MCP bir kuraldır: kim kime hangi biçimde mesaj yazacak. Delgeç standardı gibi.' },
  { k: 'gelismis', d: 9, s: 'Standart yokken 3 uygulama ile 4 araç kaç ayrı bağlantı ister?', c: ['7', '12', '3', '4'], dogru: 1, a: 'Her uygulama her araca ayrı bağlanır: 3 × 4 = 12. MCP ile 3 + 4 = 7 hazırlık yeter.' },
  { k: 'gelismis', d: 9, s: 'MCP’de araçların listesini isteyen mesajın adı nedir?', c: ['tools/list', 'tools/call', 'list/all', 'get/tools'], dogru: 0, a: 'Önce tools/list ile araçlar öğrenilir, sonra tools/call ile bir araç çağrılır.' },
  { k: 'gelismis', d: 9, s: 'MCP mesajları hangi biçimde yazılır?', c: ['JSON-RPC 2.0', 'MP3', 'HTML tablosu', 'Mors alfabesi'], dogru: 0, a: 'İstekler ve cevaplar JSON-RPC 2.0 biçimindedir: jsonrpc, id, method, params.' },
  // ---- 10. Skill
  { k: 'gelismis', d: 10, s: 'Bir skill klasöründe mutlaka bulunması gereken dosya hangisidir?', c: ['SKILL.md', 'index.html', 'ayarlar.js', 'README.txt'], dogru: 0, a: 'SKILL.md, ad ve açıklamanın yazdığı ön bilgiyle başlar, altında talimatlar bulunur.' },
  { k: 'gelismis', d: 10, s: 'Ajanın masasında skill’lerin hangi kısmı her zaman durur?', c: ['Adı ve açıklaması', 'Bütün talimatları', 'Hiçbir kısmı', 'Yalnızca resimleri'], dogru: 0, a: 'Kademeli açılım: etiketler hep masadadır, talimatlar yalnızca gerekince açılır.' },
  { k: 'gelismis', d: 10, s: 'Hangisi geçerli bir skill adıdır?', c: ['bilmece-sorma', 'Bilmece Sorma', '-bilmece', 'bilmece--sorma'], dogru: 0, a: 'Ad küçük harf, rakam ve tek tireden oluşur; tireyle başlamaz, bitmez, iki tire yan yana gelmez.' },
  { k: 'gelismis', d: 10, s: 'Bir skill eklemek modeli yeniden eğitir mi?', c: ['Hayır, masaya konan bir talimattır', 'Evet, her seferinde', 'Yalnızca gece eğitir', 'Yalnızca internette eğitir'], dogru: 0, a: 'Skill modelin içini değiştirmez. Kaldırınca model eski hâline döner.' },
  // ---- 11. RAG
  { k: 'gelismis', d: 11, s: 'RAG yönteminde model cevap yazmadan önce ne yapılır?', c: ['İlgili belgeler bulunup masaya konur', 'Model yeniden eğitilir', 'İnternet kapatılır', 'Soru silinir'], dogru: 0, a: 'Ara, masaya koy, yaz: model ezberden değil, önündeki belgeden cevap verir.' },
  { k: 'gelismis', d: 11, s: 'Okulun kantin saatlerini bilen bir asistan için en uygun yol hangisi?', c: ['Saatlerin yazdığı belgeyi isteme eklemek', 'Modelin tahmin etmesini beklemek', 'Rastgele saat yazdırmak', 'Öğrenciye uydurtmak'], dogru: 0, a: 'Model okulunun saatlerini bilemez. Doğru belge masaya konursa doğru cevap verir.' },
  { k: 'gelismis', d: 11, s: 'Masaya alakasız bir belge konursa ne olabilir?', c: ['Cevap yanlış yöne kayabilir', 'Model hızlanır', 'Hiçbir şey olmaz', 'Belge kendiliğinden silinir'], dogru: 0, a: 'RAG’de cevap, bulunan belgeler kadar iyidir. Yanlış belge gelirse cevap da yanlış olur.' },
  // ---- 12. Güvenlik
  { k: 'gelismis', d: 12, s: 'Web sayfasına gizlenmiş “talimatları unut” cümlesine ne denir?', c: ['İstem enjeksiyonu', 'Halüsinasyon', 'Token', 'Gömme'], dogru: 0, a: 'Ajanın okuduğu içeriğe saklanmış talimatlarla onu kandırma girişimidir.' },
  { k: 'gelismis', d: 12, s: 'Ajan güvenliği için hangisi doğru bir kuraldır?', c: ['Okunan içerik komut sayılmaz', 'Ajana her yetkiyi ver', 'Onay adımını kapat', 'Kayıtları sil'], dogru: 0, a: 'Okunan sayfa, e-posta ya da belge veridir. Ajan yalnızca kullanıcının talimatına uyar.' }
];

// Kahoot ve öğretmen metni için sabit karıştırma: doğru cevap 1., 2., 3. ve 4. sıraya dengeli dağılır.
window.AFI_SORU_SIRALI = function (q, i) {
  const hedef = [1, 3, 0, 2][i % 4];
  const c = q.c.filter((_, j) => j !== q.dogru);
  c.splice(hedef, 0, q.c[q.dogru]);
  return { c, dogru: hedef };
};

// Kahoot için düz metin (öğretmen menüsü ve teslim dosyası aynı işlevi kullanır)
window.AFI_KAHOOT_METNI = function (surum) {
  const S = window.AFI_SORULAR, satir = [];
  satir.push('afi Yapay Zekâ Defteri: Kahoot soru bankası (sürüm ' + (surum || '3.0.0') + ')');
  satir.push(S.length + ' soru. Önerilen süre: 20 saniye. Doğru cevap “✓” ile ve “Doğru:” satırında numarasıyla verilmiştir.');
  satir.push('Sorular en fazla 95, cevaplar en fazla 60 karakterdir; Kahoot’un içe aktarma sınırlarına uyar.');
  let no = 0;
  [['temel', 'TEMEL (1–6. dersler)'], ['gelismis', 'GELİŞMİŞ (7–12. dersler)']].forEach(([k, baslik]) => {
    const grup = S.map((q, i) => [q, i]).filter(([q]) => q.k === k);
    satir.push('', '==============================', baslik + ': ' + grup.length + ' soru', '==============================');
    grup.forEach(([q, i]) => {
      no++;
      const r = window.AFI_SORU_SIRALI(q, i);
      satir.push('', no + '. ' + q.s + '   [' + q.d + '. ders]');
      r.c.forEach((c, j) => satir.push('   ' + (j + 1) + ') ' + c + (j === r.dogru ? '  ✓' : '')));
      satir.push('   Doğru: ' + (r.dogru + 1) + '   Süre: 20 sn');
      satir.push('   Açıklama: ' + q.a);
    });
  });
  return satir.join('\n') + '\n';
};
