/* afi Yapay Zekâ Defteri — çevrimdışı önbellek
   Önce ağ, olmazsa önbellek: site güncellenince yeni sürüm hemen gelir, internet yoksa son sürüm açılır.
   Yalnızca bu sitenin kendi dosyaları önbelleğe girer; yapay zekâ istekleri asla önbelleğe alınmaz. */
const SURUM = 'afi-yzd-v3.0.0';
const KABUK = [
  './', 'index.html', 'ayarlar.js', 'favicon.svg', 'site.webmanifest',
  'assets/css/fontlar.css', 'assets/css/defter.css',
  'assets/js/yz.js', 'assets/js/mcp.js', 'assets/js/sorular.js', 'assets/js/oyunlar.js', 'assets/js/dersler.js', 'assets/js/canli.js',
  'assets/img/afi-logo.svg', 'assets/img/ikon-192.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(KABUK)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('afi-yzd-') && k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return; // yapay zekâ sağlayıcıları, Ollama: dokunma
  e.respondWith(
    fetch(r).then(cevap => {
      if (cevap.ok && cevap.type === 'basic') { const kopya = cevap.clone(); caches.open(SURUM).then(c => c.put(r, kopya)); }
      return cevap;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(c => c || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
