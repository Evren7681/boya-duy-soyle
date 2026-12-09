// Boya Duy Söyle - çevrimdışı destek, otomatik güncelleme
// Kendi dosyalarımız: önce ağ (her yüklemede en yeni sürüm gelir), internet yoksa son kaydedilen sürüm.
// Google Fonts: önce önbellek.
// Bu dosyada sürüm değiştirmeye gerek yok.
const CACHE = 'bds';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // ses paketleri: tarayıcı kendi önbelleğini ve parça indirmeyi (Range) kullanır
  if (url.origin === location.origin && /\/audio\/.+\.bin$/.test(url.pathname)) return;

  if (url.origin === location.origin) {
    const key = req.mode === 'navigate' ? 'index.html' : req;
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(r => {
          if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); }
          return r;
        })
        .catch(() => caches.match(key).then(hit => hit || caches.match('index.html')))
    );
    return;
  }

  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(r => {
        const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r;
      }))
    );
  }
});
