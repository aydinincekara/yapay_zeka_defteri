/* afi Yapay Zekâ Defteri — sayfa içi MCP sunucuları
   Gerçek MCP'deki gibi istemci, sunuculara JSON-RPC 2.0 mesajları gönderir (tools/list, tools/call).
   Sunucular bu sayfanın içinde çalışır; mesajlar ağa çıkmaz, yalnızca kayda geçer. */
(function () {
  'use strict';
  const SURUM = '2026-07-28';
  const META = {
    'io.modelcontextprotocol/protocolVersion': SURUM,
    'io.modelcontextprotocol/clientInfo': { name: 'afi-yapay-zeka-defteri', version: '2.0.0' },
    'io.modelcontextprotocol/clientCapabilities': {}
  };

  /* ---------- güvenli hesap makinesi (eval yok) ---------- */
  function hesapla(ifade) {
    let s = String(ifade || '').replace(/[×xX]/g, '*').replace(/[÷:]/g, '/').replace(/−/g, '-').replace(/\s+/g, '');
    if (/^[\d.,+\-*/%^()]*$/.test(s) === false && !/karekok|sqrt/i.test(s)) throw new Error('Yalnızca sayılar ve + − × ÷ ^ ( ) kullanılabilir.');
    s = s.replace(/(\d),(\d)/g, '$1.$2');
    let i = 0;
    const bak = () => s[i];
    function sayi() {
      const m = /^\d+(\.\d+)?/.exec(s.slice(i));
      if (!m) throw new Error('Burada sayı bekleniyordu: “' + s.slice(i, i + 8) + '”');
      i += m[0].length; return parseFloat(m[0]);
    }
    function birincil() {
      if (/^(karekok|sqrt)\(/i.test(s.slice(i))) { i = s.indexOf('(', i) + 1; const v = toplam(); if (bak() !== ')') throw new Error('Kapanmayan parantez'); i++; if (v < 0) throw new Error('Negatif sayının karekökü yok'); return Math.sqrt(v); }
      if (bak() === '(') { i++; const v = toplam(); if (bak() !== ')') throw new Error('Kapanmayan parantez'); i++; return v; }
      return sayi();
    }
    function tekli() { if (bak() === '-') { i++; return -tekli(); } if (bak() === '+') { i++; return tekli(); } return us(); }
    function us() { const t = birincil(); if (bak() === '^') { i++; return Math.pow(t, tekli()); } return t; }
    function carpim() {
      let v = tekli();
      while (bak() === '*' || bak() === '/' || bak() === '%') {
        const o = s[i++], r = tekli();
        if ((o === '/' || o === '%') && r === 0) throw new Error('Sıfıra bölünemez');
        v = o === '*' ? v * r : o === '/' ? v / r : v % r;
      }
      return v;
    }
    function toplam() { let v = carpim(); while (bak() === '+' || bak() === '-') { const o = s[i++]; const r = carpim(); v = o === '+' ? v + r : v - r; } return v; }
    if (!s) throw new Error('İfade boş');
    const v = toplam();
    if (i < s.length) throw new Error('Anlaşılamayan kısım: “' + s.slice(i) + '”');
    if (!isFinite(v)) throw new Error('Sonuç çok büyük');
    return Math.round(v * 1e10) / 1e10;
  }

  const trSayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 10 });
  const kucuk = t => String(t || '').toLocaleLowerCase('tr').trim();
  const gunEkle = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }); };
  const GUNLER = ['pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi', 'pazar'];
  function gunBul(g) {
    const k = kucuk(g);
    if (!k || k === 'bugün') return GUNLER[(new Date().getDay() + 6) % 7];
    if (k === 'yarın') return GUNLER[(new Date().getDay()) % 7];
    // Önce tam eşleşme, sonra en uzun gün adı ("pazar" ile "pazartesi", "cuma" ile "cumartesi" karışmasın)
    return GUNLER.find(x => x === k) || GUNLER.filter(x => k.startsWith(x)).sort((a, b) => b.length - a.length)[0] || GUNLER.find(x => x.startsWith(k)) || k;
  }

  const KATALOG = [
    ['Küçük Prens', 'Antoine de Saint-Exupéry', 'roman', 2, 0], ['Martı Jonathan Livingston', 'Richard Bach', 'roman', 0, 5],
    ['Şeker Portakalı', 'José Mauro de Vasconcelos', 'roman', 1, 0], ['Charlie’nin Çikolata Fabrikası', 'Roald Dahl', 'roman', 0, 3],
    ['Momo', 'Michael Ende', 'roman', 0, 9], ['Pal Sokağı Çocukları', 'Ferenc Molnár', 'roman', 2, 0],
    ['Dede Korkut Hikâyeleri', 'Anonim', 'destan', 3, 0], ['Kendime Düşünceler', 'Marcus Aurelius', 'felsefe', 1, 0],
    ['Gezegenler ve Uzay Atlası', 'Okul kütüphanesi', 'bilim', 1, 0], ['Kodlamaya Giriş', 'Okul kütüphanesi', 'bilim', 0, 2],
    ['Robotlar Nasıl Çalışır?', 'Okul kütüphanesi', 'bilim', 2, 0], ['Bilim Çocuk Dergisi Arşivi', 'TÜBİTAK', 'dergi', 1, 0]
  ];

  const sunucular = [
    {
      kimlik: 'okul', ad: 'Okul araçları', bagli: true, aciklama: 'Hesap makinesi, saat ve bu defterin sözlüğü.',
      araclar: [
        {
          name: 'hesapla', title: 'Hesap makinesi',
          description: 'Dört işlem, üs ve karekök hesaplar. Kesin sayısal sonuç gerektiğinde mutlaka kullan. Sayılarda binlik ayırıcı kullanma; ondalık için nokta kullan. Örnek: 48317 * 9264',
          inputSchema: { type: 'object', properties: { ifade: { type: 'string', description: 'Hesaplanacak ifade, ör. (24 * 240) - 6000' } }, required: ['ifade'] },
          calistir: g => { const v = hesapla(g.ifade); return { metin: g.ifade + ' = ' + v + (Math.abs(v) >= 1000 ? '  (' + trSayi(v) + ')' : ''), veri: { ifade: g.ifade, sonuc: v } }; }
        },
        {
          name: 'saat_kac', title: 'Tarih ve saat',
          description: 'Türkiye saatine göre bugünün tarihini, gününü ve saatini verir.',
          inputSchema: { type: 'object', properties: {} },
          calistir: () => { const d = new Date(); const t = d.toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }); return { metin: t, veri: { tarih_saat: t } }; }
        },
        {
          name: 'sozlukte_ara', title: 'Defterin sözlüğü',
          description: 'Bu defterin yapay zekâ sözlüğünde bir terimi arar (token, ajan, MCP, skill, halüsinasyon gibi). Terimin defterdeki tanımını döndürür.',
          inputSchema: { type: 'object', properties: { terim: { type: 'string', description: 'Aranacak terim' } }, required: ['terim'] },
          calistir: g => {
            const k = kucuk(g.terim);
            const bulunan = Array.from(document.querySelectorAll('#sozluk-liste div')).map(d => ({ terim: d.querySelector('dt').textContent.trim(), tanim: d.querySelector('dd').textContent.trim() }))
              .filter(x => kucuk(x.terim).includes(k) || (k.length > 3 && kucuk(x.tanim).includes(k))).slice(0, 3);
            if (!bulunan.length) return { metin: '“' + g.terim + '” sözlükte yok.', veri: { bulunan: [] } };
            return { metin: bulunan.map(x => x.terim + ': ' + x.tanim).join('\n'), veri: { bulunan } };
          }
        }
      ]
    },
    {
      kimlik: 'kutuphane', ad: 'Okul kütüphanesi', bagli: true, aciklama: 'Örnek bir katalog: kitap arar, rafta mı ödünçte mi söyler.',
      araclar: [{
        name: 'kutuphane_ara', title: 'Katalogda ara',
        description: 'Okul kütüphanesinin kataloğunda kitap adı, yazar ya da konuya göre arar. Kitabın rafta olup olmadığını ve ödünçteyse iade tarihini verir.',
        inputSchema: { type: 'object', properties: { aranan: { type: 'string', description: 'Kitap adı, yazar ya da konu (ör. uzay, roman)' } }, required: ['aranan'] },
        calistir: g => {
          const k = kucuk(g.aranan);
          const s = KATALOG.filter(b => kucuk(b[0]).includes(k) || kucuk(b[1]).includes(k) || kucuk(b[2]).includes(k) || k.split(/\s+/).some(p => p.length > 3 && kucuk(b[0]).includes(p))).slice(0, 5)
            .map(b => ({ kitap: b[0], yazar: b[1], tur: b[2], durum: b[3] > 0 ? 'rafta (' + b[3] + ' adet)' : 'ödünçte, iade ' + gunEkle(b[4]) }));
          return { metin: s.length ? s.map(b => b.kitap + ' — ' + b.yazar + ': ' + b.durum).join('\n') : 'Katalogda “' + g.aranan + '” ile eşleşen kitap yok.', veri: { sonuclar: s, not: 'örnek katalog' } };
        }
      }]
    },
    {
      kimlik: 'hava', ad: 'Hava durumu (alıştırma)', bagli: true, aciklama: 'Gerçek veri değil: alıştırma için sabit tahminler.',
      araclar: [{
        name: 'hava_durumu', title: 'Hava durumu',
        description: 'Bir şehir ve gün için hava tahmini verir. Not: Bu bir alıştırma sunucusudur; veriler gerçek değildir, cevabında bunu belirt.',
        inputSchema: { type: 'object', properties: { sehir: { type: 'string', description: 'Şehir adı' }, gun: { type: 'string', description: 'Gün adı (ör. cumartesi) ya da yarın' } }, required: ['gun'] },
        calistir: g => {
          const gun = gunBul(g.gun), sehir = g.sehir || 'İstanbul';
          const sabit = { cumartesi: ['sağanak yağmur', 14], pazar: ['güneşli', 21] };
          let d = sabit[gun];
          if (!d) { const h = Array.from(sehir + gun).reduce((a, c) => a + c.charCodeAt(0), 0); d = [['parçalı bulutlu', 'güneşli', 'hafif yağmurlu', 'rüzgârlı'][h % 4], 8 + (h % 12)]; }
          return { metin: sehir + ', ' + gun + ': ' + d[0] + ', ' + d[1] + ' °C (alıştırma verisi, gerçek değil)', veri: { sehir, gun, durum: d[0], sicaklik_c: d[1], not: 'alıştırma verisi, gerçek değil' } };
        }
      }]
    },
    {
      kimlik: 'sinif', ad: 'Sınıf takvimi ve mesajlar (alıştırma)', bagli: true, aciklama: 'Sınıfın takvimine bakar; veli grubuna mesaj gönderiyormuş gibi yapar.',
      araclar: [
        {
          name: 'takvim_bak', title: 'Sınıf takvimi',
          description: 'Sınıfın takviminde bir günün dolu ve boş saatlerini verir.',
          inputSchema: { type: 'object', properties: { gun: { type: 'string', description: 'Gün adı (ör. pazar)' } }, required: ['gun'] },
          calistir: g => {
            const gun = gunBul(g.gun);
            const T = { cumartesi: '10.00–12.00 deneme sınavı. 13.00 sonrası boş.', pazar: '10.00–13.00 boş. 14.00’te koro provası var.', cuma: '15.00’e kadar ders. Sonrası boş.' };
            return { metin: gun + ': ' + (T[gun] || 'Bütün gün boş.'), veri: { gun, plan: T[gun] || 'Bütün gün boş.' } };
          }
        },
        {
          name: 'mesaj_gonder', title: 'Mesaj gönder', onay: true,
          description: 'Veli grubuna ya da sınıf grubuna mesaj gönderir. Geri alınamaz; uygulama göndermeden önce kullanıcıdan onay ister.',
          inputSchema: { type: 'object', properties: { alici: { type: 'string', description: 'veli grubu ya da sınıf grubu' }, metin: { type: 'string', description: 'Gönderilecek mesaj' } }, required: ['alici', 'metin'] },
          calistir: g => ({ metin: 'Gönderildi gibi yapıldı (alıştırma: gerçekte hiçbir yere gitmedi). Alıcı: ' + g.alici, veri: { durum: 'alıştırma', alici: g.alici } })
        }
      ]
    }
  ];

  /* ---------- JSON-RPC kaydı ---------- */
  const kayit = [];
  const dinleyiciler = [];
  let rpcNo = 0;
  function kaydet(yon, sunucu, mesaj) {
    kayit.push({ yon, sunucu, mesaj, zaman: new Date() });
    if (kayit.length > 80) kayit.shift();
    dinleyiciler.forEach(f => { try { f(kayit); } catch (e) { console.error(e); } });
  }
  const aracTanimi = a => Object.assign({ name: a.name, title: a.title, description: a.description, inputSchema: a.inputSchema }, a.onay ? { annotations: { destructiveHint: true } } : {});

  function listele(kimlik) {
    const s = sunucular.find(x => x.kimlik === kimlik);
    const id = ++rpcNo;
    kaydet('giden', s.kimlik, { jsonrpc: '2.0', id, method: 'tools/list', params: { _meta: META } });
    const sonuc = { jsonrpc: '2.0', id, result: { resultType: 'complete', tools: s.araclar.map(aracTanimi) } };
    kaydet('gelen', s.kimlik, sonuc);
    return sonuc.result.tools;
  }

  async function cagir(ad, girdi) {
    const s = sunucular.find(x => x.bagli && x.araclar.some(a => a.name === ad));
    const id = ++rpcNo;
    const hedef = s ? s.kimlik : '?';
    kaydet('giden', hedef, { jsonrpc: '2.0', id, method: 'tools/call', params: { name: ad, arguments: girdi || {}, _meta: META } });
    if (!s) {
      const h = { jsonrpc: '2.0', id, error: { code: -32602, message: 'Unknown tool: ' + ad } };
      kaydet('gelen', hedef, h);
      return { metin: 'Böyle bir araç yok ya da sunucusu bağlı değil: ' + ad, hata: true };
    }
    const a = s.araclar.find(x => x.name === ad);
    try {
      const r = await a.calistir(girdi || {});
      kaydet('gelen', s.kimlik, { jsonrpc: '2.0', id, result: { resultType: 'complete', content: [{ type: 'text', text: r.metin }], structuredContent: r.veri, isError: false } });
      return { metin: r.metin, veri: r.veri, hata: false };
    } catch (e) {
      kaydet('gelen', s.kimlik, { jsonrpc: '2.0', id, result: { resultType: 'complete', content: [{ type: 'text', text: e.message }], isError: true } });
      return { metin: e.message, hata: true };
    }
  }

  // Modele verilecek araç listesi: bağlı sunuculara tools/list gönderilir.
  function modelAraclari(kimlikler) {
    const liste = [];
    sunucular.filter(s => s.bagli && (!kimlikler || kimlikler.includes(s.kimlik))).forEach(s => {
      listele(s.kimlik).forEach(t => {
        const ic = s.araclar.find(a => a.name === t.name);
        liste.push({ ad: t.name, aciklama: t.description, sema: t.inputSchema, onay: !!ic.onay, sunucu: s.ad, calistir: g => cagir(t.name, g) });
      });
    });
    return liste;
  }

  window.MCP = {
    SURUM, sunucular, kayit, hesapla, listele, cagir, modelAraclari,
    bagla(kimlik, acik) { const s = sunucular.find(x => x.kimlik === kimlik); if (s) { s.bagli = !!acik; dinleyiciler.forEach(f => f(kayit)); } },
    dinle(f) { dinleyiciler.push(f); },
    temizle() { kayit.length = 0; dinleyiciler.forEach(f => f(kayit)); }
  };
})();
