/* afi Yapay Zekâ Defteri — yapay zekâ bağlantı katmanı
   Dört biçim: Anthropic Messages, OpenAI Responses, Gemini generateContent,
   OpenAI uyumlu Chat Completions (Ollama, çiftlik, LM Studio, vLLM).
   Anahtarlar yalnızca bu tarayıcıda tutulur ve yalnızca seçilen sağlayıcıya gönderilir. */
(function () {
  'use strict';
  const AYAR = window.AFI_AYARLAR || {};
  const B = Object.assign({
    varsayilan: 'kapali', izinliSaglayicilar: ['kapali', 'ollama', 'uyumlu', 'anthropic', 'openai', 'gemini'],
    ollamaAdresi: 'http://localhost:11434/v1', uyumluAdi: 'OpenAI uyumlu sunucu', uyumluAdresi: '',
    modeller: {}, oturumIstekSiniri: 60, adimSiniri: 8
  }, AYAR.baglanti || {});
  const OG = Object.assign({ menu: true, pinOzeti: '' }, AYAR.ogretmen || {});

  const SAGLAYICI = {
    kapali: { ad: 'Çevrimdışı', aciklama: 'Anahtar gerekmez. Oyuncak modeller çalışır, canlı denemeler kapalı kalır.', bicim: null, anahtar: 'yok' },
    ollama: { ad: 'Ollama (bu bilgisayar)', aciklama: 'Bilgisayardaki yerel modeller. Ücretsiz, yazılanlar internete gitmez.', bicim: 'uyumlu', anahtar: 'yok', adres: B.ollamaAdresi },
    uyumlu: { ad: B.uyumluAdi || 'OpenAI uyumlu sunucu', aciklama: 'Sınıfın sunucusu ya da OpenAI uyumlu başka bir sunucu (LM Studio, vLLM).', bicim: 'uyumlu', anahtar: 'istege', adres: B.uyumluAdresi },
    anthropic: { ad: 'Claude (Anthropic)', aciklama: 'Bulut. API anahtarı ve kredi gerekir; yazılanlar Anthropic’e gider.', bicim: 'anthropic', anahtar: 'gerekli', adres: 'https://api.anthropic.com', anahtarSayfasi: 'https://platform.claude.com/' },
    openai: { ad: 'OpenAI', aciklama: 'Bulut. API anahtarı ve kredi gerekir; yazılanlar OpenAI’a gider.', bicim: 'openai', anahtar: 'gerekli', adres: 'https://api.openai.com/v1', anahtarSayfasi: 'https://platform.openai.com/api-keys' },
    gemini: { ad: 'Google Gemini', aciklama: 'Bulut. API anahtarı gerekir; yazılanlar Google’a gider.', bicim: 'gemini', anahtar: 'gerekli', adres: 'https://generativelanguage.googleapis.com/v1beta', anahtarSayfasi: 'https://aistudio.google.com/apikey' }
  };
  const izinli = B.izinliSaglayicilar.filter(k => SAGLAYICI[k]);
  if (!izinli.includes('kapali')) izinli.unshift('kapali');

  /* ---------- depolama (her erişim try/catch: gizli pencere ya da kapalı depolama) ---------- */
  const ANAHTAR_ON = 'afi-yzd-anahtar-';
  const AYAR_ANAHTAR = 'afi-yzd-baglanti';
  const SAYAC = 'afi-yzd-istek';
  const oku = (depo, k) => { try { return window[depo].getItem(k); } catch (e) { return null; } };
  const yaz = (depo, k, v) => { try { window[depo].setItem(k, v); return true; } catch (e) { return false; } };
  const sil = (depo, k) => { try { window[depo].removeItem(k); } catch (e) { /* yok */ } };

  function durumOku() {
    let d = null;
    try { d = JSON.parse(oku('localStorage', AYAR_ANAHTAR) || 'null'); } catch (e) { d = null; }
    if (!d || !SAGLAYICI[d.saglayici] || !izinli.includes(d.saglayici)) d = { saglayici: izinli.includes(B.varsayilan) ? B.varsayilan : 'kapali', modeller: {}, adresler: {} };
    d.modeller = d.modeller || {}; d.adresler = d.adresler || {};
    return d;
  }
  let durum = durumOku();
  function durumYaz() { yaz('localStorage', AYAR_ANAHTAR, JSON.stringify(durum)); }

  function anahtarAl(s) { return oku('sessionStorage', ANAHTAR_ON + s) || oku('localStorage', ANAHTAR_ON + s) || ''; }
  function anahtarHatirlaniyor(s) { return !!oku('localStorage', ANAHTAR_ON + s); }
  function anahtarKoy(s, k, hatirla) {
    sil('sessionStorage', ANAHTAR_ON + s); sil('localStorage', ANAHTAR_ON + s);
    if (!k) return;
    yaz(hatirla ? 'localStorage' : 'sessionStorage', ANAHTAR_ON + s, k);
  }

  function modelAl(s) { return (durum.modeller[s] != null && durum.modeller[s] !== '') ? durum.modeller[s] : ((B.modeller || {})[s] || ''); }
  function adresAl(s) {
    const v = durum.adresler[s];
    return ((v != null && v !== '') ? v : (SAGLAYICI[s].adres || '')).replace(/\/+$/, '');
  }

  /* ---------- öğretmen kilidi ve canlı denemeler ---------- */
  // Canlı denemeler üç koşulla çalışır: öğretmen kilidi açık, canlı denemeler açık, bağlantı ayarı tamam.
  // Not: Bu kilit tarayıcıda çalışır; öğrencilerin yanlışlıkla değiştirmesini önler, gerçek bir güvenlik önlemi değildir.
  const OG_ANAH = 'afi-yzd-ogretmen', CANLI = 'afi-yzd-canli';
  function ogretmenAcik() { return !!OG.menu && (oku('sessionStorage', OG_ANAH) === '1' || oku('localStorage', OG_ANAH) === '1'); }
  function canliAcik() { return oku('localStorage', CANLI) === '1'; }
  function etkin() { return ogretmenAcik() && canliAcik() && bagliMi(); }

  /* ---------- olay yayını ---------- */
  const dinleyiciler = [];
  function yayinla() { dinleyiciler.forEach(f => { try { f(ozet()); } catch (e) { console.error(e); } }); }
  function ozet() {
    const s = durum.saglayici;
    return { saglayici: s, ad: SAGLAYICI[s].ad, model: modelAl(s), adres: adresAl(s), bagli: bagliMi(), ogretmen: ogretmenAcik(), canli: canliAcik(), etkin: etkin(), istek: istekSayisi(), sinir: B.oturumIstekSiniri, bulut: ['anthropic', 'openai', 'gemini'].includes(s) };
  }
  function bagliMi() {
    const s = durum.saglayici, S = SAGLAYICI[s];
    if (!S.bicim) return false;
    if (S.anahtar === 'gerekli' && !anahtarAl(s)) return false;
    if (!adresAl(s)) return false;
    if (!modelAl(s)) return false;
    return true;
  }

  /* ---------- istek sayacı ---------- */
  function istekSayisi() { return Number(oku('sessionStorage', SAYAC) || 0); }
  function istekArttir() { yaz('sessionStorage', SAYAC, String(istekSayisi() + 1)); }

  /* ---------- hatalar ---------- */
  class YZHata extends Error {
    constructor(tur, mesaj, kod) { super(mesaj); this.tur = tur; this.kod = kod || 0; }
  }
  function saglayiciMesaji(veri, ham) {
    if (veri) {
      if (veri.error && typeof veri.error === 'object') return veri.error.message || JSON.stringify(veri.error);
      if (typeof veri.error === 'string') return veri.error;
      if (veri.message) return veri.message;
    }
    return (ham || '').slice(0, 300);
  }
  function hataMetni(e) {
    const s = durum.saglayici;
    const yerel = s === 'ollama' || s === 'uyumlu';
    if (!(e instanceof YZHata)) return 'Beklenmeyen bir hata oldu: ' + (e && e.message ? e.message : String(e));
    switch (e.tur) {
      case 'iptal': return 'Durduruldu.';
      case 'zaman': return 'Model ' + Math.round(ZAMAN_ASIMI / 1000) + ' saniyede cevap vermedi. Yerel modellerde ilk istek modeli belleğe yüklediği için uzun sürebilir; bir kez daha dene.';
      case 'sinir': return 'Bu sekmede ' + B.oturumIstekSiniri + ' istek sınırına ulaşıldı. Öğretmenin bağlantı panelinden sayacı sıfırlayabilir.';
      case 'kilitli': return 'Canlı denemeler kapalı. Öğretmen menüsünden açılır.';
      case 'baglanti-yok': return 'Canlı denemeler açık ama bağlantı ayarı eksik: adres, model ' + (SAGLAYICI[s].anahtar === 'gerekli' ? 've anahtar ' : '') + 'öğretmen menüsünden tamamlanmalı.';
      case 'ag':
        if (yerel) return 'Sunucuya ulaşılamadı (' + adresAl(s) + '). Kontrol et: 1) Ollama ya da sunucu açık mı? 2) OLLAMA_ORIGINS bu sitenin adresini (' + location.origin + ') içeriyor mu? 3) Chrome “yerel ağdaki cihazlara bağlan” izni sorduysa İzin ver’e bastın mı? Ayrıntı: bağlantı panelindeki kurulum yardımı.';
        return 'Sağlayıcıya ulaşılamadı. İnternet bağlantısını ve adresi kontrol et.';
      case 'http':
        if (e.kod === 401 || e.kod === 403) return 'Anahtar kabul edilmedi (' + e.kod + '). Anahtarı yeniden yapıştır; bu modele erişim iznin olduğundan emin ol. Sağlayıcının mesajı: ' + e.message;
        if (e.kod === 404) return 'Model ya da adres bulunamadı (404). Bağlantı panelinde “Modelleri getir” ile listeden bir model seç. Sağlayıcının mesajı: ' + e.message;
        if (e.kod === 429) return 'İstek sınırına ya da kotaya takıldın (429). Biraz bekle; bulut hesabında kredi olduğundan emin ol. Sağlayıcının mesajı: ' + e.message;
        if (e.kod >= 500) return 'Sağlayıcı şu an cevap veremiyor (' + e.kod + '). Biraz sonra yeniden dene.';
        return 'İstek reddedildi (' + e.kod + '): ' + e.message;
      case 'bicim': return 'Cevap beklenen biçimde gelmedi: ' + e.message;
      default: return e.message;
    }
  }

  /* ---------- ağ ---------- */
  const ZAMAN_ASIMI = 180000;
  function adresAlani(url) {
    let h; try { h = new URL(url).hostname; } catch (e) { return null; }
    if (h === 'localhost' || /^127\./.test(h) || h === '[::1]') return 'loopback';
    if (/^10\./.test(h) || /^192\.168\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /\.local$/.test(h) || /^169\.254\./.test(h)) return 'local';
    return null;
  }
  async function istek(url, secenek, sinyal) {
    const kontrol = new AbortController();
    let zamanDoldu = false;
    const sayac = setTimeout(() => { zamanDoldu = true; kontrol.abort(); }, ZAMAN_ASIMI);
    const dis = () => kontrol.abort();
    if (sinyal) { if (sinyal.aborted) kontrol.abort(); else sinyal.addEventListener('abort', dis, { once: true }); }
    const init = Object.assign({}, secenek, { signal: kontrol.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    const alan = adresAlani(url);
    if (alan) init.targetAddressSpace = alan; // Chrome: https sayfadan yerel ağa izinli istek
    let r, ham;
    try {
      r = await fetch(url, init);
      ham = await r.text();
    } catch (e) {
      if (zamanDoldu) throw new YZHata('zaman', 'zaman aşımı');
      if (kontrol.signal.aborted) throw new YZHata('iptal', 'iptal');
      throw new YZHata('ag', e.message);
    } finally {
      clearTimeout(sayac);
      if (sinyal) sinyal.removeEventListener('abort', dis);
    }
    let veri = null;
    try { veri = ham ? JSON.parse(ham) : null; } catch (e) { veri = null; }
    if (!r.ok) throw new YZHata('http', saglayiciMesaji(veri, ham), r.status);
    if (veri === null) throw new YZHata('bicim', 'JSON değil: ' + (ham || '').slice(0, 120));
    return veri;
  }

  // Bazı modeller bazı parametreleri kabul etmez (ör. akıl yürüten modellerde temperature).
  // 400 hatası o parametreyi anıyorsa parametreyi çıkarıp bir kez daha deneriz.
  const DUSURULEBILIR = ['temperature', 'max_output_tokens', 'max_tokens', 'maxOutputTokens'];
  async function dayanikliGonder(gonder, govde, dusen) {
    for (let deneme = 0; deneme < 4; deneme++) {
      try { return await gonder(govde); } catch (e) {
        if (!(e instanceof YZHata) || e.kod !== 400) throw e;
        const anilan = DUSURULEBILIR.find(p => new RegExp(p, 'i').test(e.message) && yolVar(govde, p));
        if (!anilan) throw e;
        govde = yolSil(govde, anilan);
        if (dusen) dusen.push(anilan);
      }
    }
    return gonder(govde);
  }
  function yolVar(o, k) { return k in o || (o.generationConfig && k in o.generationConfig); }
  function yolSil(o, k) {
    const c = JSON.parse(JSON.stringify(o));
    delete c[k]; if (c.generationConfig) delete c.generationConfig[k];
    return c;
  }

  const dusunceTemizle = t => (t || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/^[\s\S]*?<\/think>/, '').trim();
  let kimlikNo = 0;
  const yeniKimlik = () => 'cagri_' + Date.now().toString(36) + '_' + (++kimlikNo);
  const metinYap = v => typeof v === 'string' ? v : JSON.stringify(v);

  /* ---------- bağdaştırıcılar ---------- */
  // Her biri: { kullaniciEkle(metin), sonuclariEkle([{id, ad, sonuc, hata}]), gonder(sinyal) → {metin, araclar:[{id, ad, girdi}], kullanim} }
  function anthropicKonusma(o) {
    const s = 'anthropic', adres = adresAl(s), model = o.model || modelAl(s), mesajlar = [];
    const basliklar = { 'content-type': 'application/json', 'x-api-key': anahtarAl(s), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' };
    return {
      kullaniciEkle(t) { mesajlar.push({ role: 'user', content: t }); },
      sonuclariEkle(l) { mesajlar.push({ role: 'user', content: l.map(r => Object.assign({ type: 'tool_result', tool_use_id: r.id, content: metinYap(r.sonuc) }, r.hata ? { is_error: true } : {})) }); },
      async gonder(sinyal) {
        const govde = { model, max_tokens: o.enFazlaToken || 2000, messages: mesajlar };
        if (o.sistem) govde.system = o.sistem;
        if (o.araclar && o.araclar.length) govde.tools = o.araclar.map(a => ({ name: a.ad, description: a.aciklama, input_schema: a.sema }));
        if (o.sicaklik != null) govde.temperature = Math.min(1, o.sicaklik);
        const dusen = [];
        const v = await dayanikliGonder(g => istek(adres + '/v1/messages', { method: 'POST', headers: basliklar, body: JSON.stringify(g) }, sinyal), govde, dusen);
        if (!Array.isArray(v.content)) throw new YZHata('bicim', 'content dizisi yok');
        mesajlar.push({ role: 'assistant', content: v.content }); // düşünce blokları dahil, değiştirmeden geri gönderilir
        return {
          metin: v.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim(),
          araclar: v.content.filter(b => b.type === 'tool_use').map(b => ({ id: b.id, ad: b.name, girdi: b.input || {} })),
          kullanim: v.usage ? { girdi: v.usage.input_tokens, cikti: v.usage.output_tokens } : null,
          bitis: v.stop_reason, dusenler: dusen
        };
      }
    };
  }

  function openaiKonusma(o) {
    const s = 'openai', adres = adresAl(s), model = o.model || modelAl(s), girdi = [];
    const basliklar = { 'content-type': 'application/json', authorization: 'Bearer ' + anahtarAl(s) };
    return {
      kullaniciEkle(t) { girdi.push({ role: 'user', content: t }); },
      sonuclariEkle(l) { l.forEach(r => girdi.push({ type: 'function_call_output', call_id: r.id, output: metinYap(r.hata ? { hata: r.sonuc } : r.sonuc) })); },
      async gonder(sinyal) {
        const govde = { model, input: girdi, max_output_tokens: o.enFazlaToken ? Math.max(o.enFazlaToken, 2000) : 4000 };
        if (o.sistem) govde.instructions = o.sistem;
        if (o.araclar && o.araclar.length) govde.tools = o.araclar.map(a => ({ type: 'function', name: a.ad, description: a.aciklama, parameters: a.sema }));
        if (o.sicaklik != null) govde.temperature = o.sicaklik;
        const dusen = [];
        const v = await dayanikliGonder(g => istek(adres + '/responses', { method: 'POST', headers: basliklar, body: JSON.stringify(g) }, sinyal), govde, dusen);
        if (!Array.isArray(v.output)) throw new YZHata('bicim', 'output dizisi yok');
        v.output.forEach(x => girdi.push(x)); // akıl yürütme ögeleri dahil, aynen geri gönderilir
        const metin = v.output.filter(x => x.type === 'message').flatMap(x => x.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('\n').trim();
        const araclar = v.output.filter(x => x.type === 'function_call').map(x => {
          let g = {}; try { g = JSON.parse(x.arguments || '{}'); } catch (e) { g = { _cozulemedi: x.arguments }; }
          return { id: x.call_id, ad: x.name, girdi: g };
        });
        return { metin, araclar, kullanim: v.usage ? { girdi: v.usage.input_tokens, cikti: v.usage.output_tokens } : null, bitis: v.status, dusenler: dusen };
      }
    };
  }

  function geminiSema(s) { // Gemini, JSON Schema'nın bir alt kümesini kabul eder
    if (!s || typeof s !== 'object') return s;
    const c = {};
    ['type', 'description', 'enum', 'required', 'format'].forEach(k => { if (s[k] !== undefined) c[k] = s[k]; });
    if (s.properties) { c.properties = {}; Object.keys(s.properties).forEach(k => { c.properties[k] = geminiSema(s.properties[k]); }); }
    if (s.items) c.items = geminiSema(s.items);
    return c;
  }
  function geminiKonusma(o) {
    const s = 'gemini', adres = adresAl(s), model = (o.model || modelAl(s)).replace(/^models\//, ''), icerik = [];
    const basliklar = { 'content-type': 'application/json', 'x-goog-api-key': anahtarAl(s) };
    const gercekIdler = new Set();
    return {
      kullaniciEkle(t) { icerik.push({ role: 'user', parts: [{ text: t }] }); },
      sonuclariEkle(l) {
        icerik.push({ role: 'user', parts: l.map(r => ({ functionResponse: Object.assign({ name: r.ad, response: r.hata ? { error: metinYap(r.sonuc) } : { result: r.sonuc } }, gercekIdler.has(r.id) ? { id: r.id } : {}) })) });
      },
      async gonder(sinyal) {
        const govde = { contents: icerik, generationConfig: { maxOutputTokens: o.enFazlaToken ? Math.max(o.enFazlaToken, 2000) : 4000 } };
        if (o.sistem) govde.systemInstruction = { parts: [{ text: o.sistem }] };
        if (o.araclar && o.araclar.length) govde.tools = [{ functionDeclarations: o.araclar.map(a => Object.assign({ name: a.ad, description: a.aciklama }, a.sema && a.sema.properties && Object.keys(a.sema.properties).length ? { parameters: geminiSema(a.sema) } : {})) }];
        if (o.sicaklik != null) govde.generationConfig.temperature = o.sicaklik;
        const dusen = [];
        const v = await dayanikliGonder(g => istek(adres + '/models/' + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: basliklar, body: JSON.stringify(g) }, sinyal), govde, dusen);
        const aday = v.candidates && v.candidates[0];
        if (!aday) {
          const neden = v.promptFeedback && v.promptFeedback.blockReason;
          throw new YZHata('bicim', neden ? 'İstem engellendi: ' + neden : 'cevap adayı yok');
        }
        const ic = aday.content || { role: 'model', parts: [] };
        if (!ic.role) ic.role = 'model';
        icerik.push(ic); // düşünce imzaları (thoughtSignature) bozulmasın diye aynen geri gönderilir
        const parcalar = ic.parts || [];
        return {
          metin: parcalar.filter(p => p.text && !p.thought).map(p => p.text).join('').trim(),
          araclar: parcalar.filter(p => p.functionCall).map(p => {
            if (p.functionCall.id) gercekIdler.add(p.functionCall.id);
            return { id: p.functionCall.id || yeniKimlik(), ad: p.functionCall.name, girdi: p.functionCall.args || {} };
          }),
          kullanim: v.usageMetadata ? { girdi: v.usageMetadata.promptTokenCount, cikti: v.usageMetadata.candidatesTokenCount } : null,
          bitis: aday.finishReason, dusenler: dusen
        };
      }
    };
  }

  function uyumluKonusma(o) {
    const s = durum.saglayici, adres = adresAl(s), model = o.model || modelAl(s), mesajlar = [];
    const anahtar = anahtarAl(s);
    const basliklar = Object.assign({ 'content-type': 'application/json' }, anahtar ? { authorization: 'Bearer ' + anahtar } : {});
    if (o.sistem) mesajlar.push({ role: 'system', content: o.sistem });
    return {
      kullaniciEkle(t) { mesajlar.push({ role: 'user', content: t }); },
      sonuclariEkle(l) { l.forEach(r => mesajlar.push({ role: 'tool', tool_call_id: r.id, name: r.ad, content: metinYap(r.hata ? { hata: r.sonuc } : r.sonuc) })); },
      async gonder(sinyal) {
        const govde = { model, messages: mesajlar, stream: false };
        if (o.araclar && o.araclar.length) govde.tools = o.araclar.map(a => ({ type: 'function', function: { name: a.ad, description: a.aciklama, parameters: a.sema } }));
        if (o.sicaklik != null) govde.temperature = o.sicaklik;
        const dusen = [];
        const v = await dayanikliGonder(g => istek(adres + '/chat/completions', { method: 'POST', headers: basliklar, body: JSON.stringify(g) }, sinyal), govde, dusen);
        const m = v.choices && v.choices[0] && v.choices[0].message;
        if (!m) throw new YZHata('bicim', 'choices[0].message yok');
        const cagrilar = (m.tool_calls || []).map(t => {
          const f = t.function || {};
          let g = f.arguments;
          if (typeof g === 'string') { try { g = JSON.parse(g || '{}'); } catch (e) { g = { _cozulemedi: f.arguments }; } }
          return { id: t.id || yeniKimlik(), ad: f.name, girdi: g || {} };
        });
        const geri = { role: 'assistant', content: m.content || '' };
        if (cagrilar.length) geri.tool_calls = cagrilar.map(c => ({ id: c.id, type: 'function', function: { name: c.ad, arguments: JSON.stringify(c.girdi) } }));
        mesajlar.push(geri);
        return {
          metin: dusunceTemizle(m.content || ''),
          araclar: cagrilar,
          kullanim: v.usage ? { girdi: v.usage.prompt_tokens, cikti: v.usage.completion_tokens } : null,
          bitis: v.choices[0].finish_reason, dusenler: dusen
        };
      }
    };
  }

  const BICIM = { anthropic: anthropicKonusma, openai: openaiKonusma, gemini: geminiKonusma, uyumlu: uyumluKonusma };

  /* ---------- dışa açılan konuşma ---------- */
  function konusma(o) {
    o = o || {};
    if (!ogretmenAcik() || !canliAcik()) throw new YZHata('kilitli', 'kilitli');
    if (!bagliMi()) throw new YZHata('baglanti-yok', 'bağlantı yok');
    const ic = BICIM[SAGLAYICI[durum.saglayici].bicim](o);
    let kontrol = null;
    async function calistir() {
      if (istekSayisi() >= B.oturumIstekSiniri) throw new YZHata('sinir', 'sınır');
      istekArttir(); yayinla();
      kontrol = new AbortController();
      const bas = performance.now();
      const y = await ic.gonder(kontrol.signal);
      y.sure = Math.round(performance.now() - bas);
      return y;
    }
    return {
      async gonder(metin) { ic.kullaniciEkle(metin); return calistir(); },
      async sonuclar(liste) { ic.sonuclariEkle(liste); return calistir(); },
      iptal() { if (kontrol) kontrol.abort(); }
    };
  }
  async function tekSor(metin, o) { return konusma(o).gonder(metin); }

  async function modelleriGetir() {
    const s = durum.saglayici, S = SAGLAYICI[s], adres = adresAl(s), k = anahtarAl(s);
    if (!ogretmenAcik()) throw new YZHata('kilitli', 'kilitli');
    if (!S.bicim) return [];
    if (S.anahtar === 'gerekli' && !k) throw new YZHata('baglanti-yok', 'Önce anahtarı yapıştır.');
    let v, liste = [];
    if (S.bicim === 'anthropic') {
      v = await istek(adres + '/v1/models?limit=100', { headers: { 'x-api-key': k, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } });
      liste = (v.data || []).map(m => m.id);
    } else if (S.bicim === 'gemini') {
      v = await istek(adres + '/models?pageSize=200', { headers: { 'x-goog-api-key': k } });
      liste = (v.models || []).filter(m => !m.supportedGenerationMethods || m.supportedGenerationMethods.includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
    } else {
      v = await istek(adres + '/models', { headers: k ? { authorization: 'Bearer ' + k } : {} });
      liste = (v.data || v.models || []).map(m => m.id || m.name).filter(Boolean);
    }
    return liste.sort((a, b) => a.localeCompare(b));
  }

  async function sha256(metin) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(metin));
    return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
  }

  const ogr = f => function () { if (!ogretmenAcik()) return; return f.apply(null, arguments); };
  window.YZ = {
    SAGLAYICI, izinli, ayar: B, ogretmenAyar: OG,
    ogretmenAcik, canliAcik, etkin,
    async ogretmenGiris(pin) {
      if (!OG.menu || !OG.pinOzeti) return false;
      let ok = false;
      try { ok = (await sha256(String(pin || '').trim())) === String(OG.pinOzeti).trim().toLowerCase(); } catch (e) { ok = false; }
      if (ok) { yaz('sessionStorage', OG_ANAH, '1'); yayinla(); }
      return ok;
    },
    kilitle() { sil('sessionStorage', OG_ANAH); sil('localStorage', OG_ANAH); yayinla(); },
    kilitKalici: () => oku('localStorage', OG_ANAH) === '1',
    kaliciKoy: ogr(h => { if (h) yaz('localStorage', OG_ANAH, '1'); else sil('localStorage', OG_ANAH); yayinla(); }),
    canliKoy: ogr(a => {
      if (a) { yaz('localStorage', CANLI, '1'); if (durum.saglayici === 'kapali') { durum.saglayici = izinli.find(x => x !== 'kapali') || 'kapali'; durumYaz(); } }
      else sil('localStorage', CANLI);
      yayinla();
    }),
    ozet, bagliMi, konusma, tekSor, modelleriGetir, hataMetni, YZHata,
    dinle(f) { dinleyiciler.push(f); },
    // panelin kullandığı yazma işlevleri
    saglayiciSec(s) { if (!ogretmenAcik()) return; if (SAGLAYICI[s] && izinli.includes(s)) { durum.saglayici = s; durumYaz(); yayinla(); } },
    modelKoy(s, m) { if (!ogretmenAcik()) return; durum.modeller[s] = (m || '').trim(); durumYaz(); yayinla(); },
    adresKoy(s, a) { if (!ogretmenAcik()) return; durum.adresler[s] = (a || '').trim(); durumYaz(); yayinla(); },
    anahtarKoy(s, k, h) { if (!ogretmenAcik()) return; anahtarKoy(s, (k || '').trim(), h); yayinla(); },
    anahtarVar(s) { return !!anahtarAl(s); },
    anahtarHatirlaniyor,
    anahtarTasi(s, h) { const k = anahtarAl(s); if (k) anahtarKoy(s, k, h); yayinla(); },
    anahtarlariSil() { Object.keys(SAGLAYICI).forEach(s => anahtarKoy(s, '', false)); yayinla(); },
    modelAl, adresAl,
    sayaciSifirla() { yaz('sessionStorage', SAYAC, '0'); yayinla(); },
    sha256
  };
})();
