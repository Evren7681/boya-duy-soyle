// Boya Duy Söyle - çevrimdışı destek, otomatik güncelleme
// Kurulumda uygulamanın tüm dosyaları önbelleğe alınır: ilk açılıştan sonra internetsiz çalışır.
// Kendi dosyalarımız: önce ağ (her yüklemede en yeni sürüm gelir), internet yoksa önbellek.
// Ses kayıtları (audio/*.mp3): önce önbellek, çünkü içerikleri değişmez.
// Sürüm: tools/build.mjs önbellek adına index.html'deki bds-build sürümünü yazar (her yayında yeni önbellek, tüm dosyalar yeniden alınır);
// yeni önbellek gerçekten dolunca (index.html içinde) eski bds* önbellekleri silinir; kurulum yarıda kalırsa eski önbellek korunur (internetsiz açılış bozulmaz).
const CACHE = 'bds';
const CORE = ['./', 'index.html', 'styles.css', 'styles-ilk.css', 'app.js', 'masal-ekran.js', 'ebeveyn-panel.js', 'oyun-turu.js', 'dunyalar.js', 'studio-paketler-1b.js', 'studio-paketler-3.js', 'studio-paketler-4.js', 'kesif-oyun.js', 'kitler.js', 'meydan.js', 'kabuk.js', 'kayit.js', 'teraryum.js', 'studio-manifest.js', 'varlik.js', 'data.js', 'studio-boyama.js', 'studio-boyama-svg.js', 'studio-kasaba.js', 'studio-kasaba-2.js', 'temalar.js', 'temalar-svg.js', 'tema.js', 'tanima.js', 'kahraman.js', 'studio-kahraman.js', 'kesif.js', 'kesif-svg.js', 'kesif-ekran.js', 'giris.js', 'kukla.js', 'atolye7.js', 'atolye7-svg.js', 'atolye-sozluk.js', 'boya-malzeme.js', 'kelime-rafi.js', 'atolye8.js', 'atolye14.js', 'atolye15.js', 'atolye16.js', 'atolye17.js', 'atolye18.js', 'atolye21.js', 'atolye22.js','atolye23.js','atolye26.js','kahraman-ortak.js', 'atolye27.js', 'atolye29.js', 'atolye31.js', 'atolye32.js', 'atolye33.js', 'atolye34.js','atolye35.js','atolye36.js','atolye37.js','atolye38.js','atolye39.js','flow3d.js', 'flow3d-2.js','atolye40.js','atolye41.js','atolye42.js','atolye43.js', 'atolye8-svg.js', 'atolye14-svg.js', 'atolye15-svg.js', 'atolye16-svg.js', 'kasaba-raf.js', 'gec.js', 'verilerim.js', 'data2.js', 'data3.js', 'data4.js', 'chars.js','haklar.js','tiers.js','bobo-bak.js','bobo-life.js','kelime-dongu.js','yas-uyum.js','ses-efekt.js','boya-arac.js','canlan.js','nazik.js','ozet.js','zaman.js','damga.js','sir.js','sure.js','yol.js','renk-kopru.js','agac.js','gorev.js','sozluk.js','tahmin.js','bakim.js','terzi-kuafor.js','sihirli-garaj.js','paket-acilis.js', 'paket-masal.js','studio-paketler.js','studio-paketler-2.js','studio-baglar.js','kitap.js','platform.js',
  'audio/index.json', 'config.js', 'privacy.html', 'fonts/fredoka-latin.woff2', 'fonts/fredoka-latin-ext.woff2',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

// stüdyo görselleri: dizindeki "pre" işaretli olanlar (Umi pozları) kurulumda önbelleğe girer; adları içerik özetli olduğu için önce önbellek
try { importScripts('studio-manifest.js'); } catch (e) {}
// 3D paket (src/assets-pack/flow-3d-v1): küçük dosyalar (liste, kapaklar, Umi/Babi, kasaba resmi) kurulumda; sahneler ve videolar ilk görüldüklerinde önbelleğe girer.
// Video oynatıcı parça ister (Range): önbellekteki tam dosyadan istenen parça 206 ile verilir (iPhone videoyu ancak böyle açar).
const F3 = 'src/assets-pack/flow-3d-v1/';
const F3_ON = ['manifest.json', 'karakterler/umi.webp', 'karakterler/babi.webp', 'sahneler/masal-kasabasi.webp', 'sahneler/ana-kasaba.webp', 'sahneler/umi-uyuyor.webp', 'zeminler/acilis-dikey.webp', 'zeminler/meydan.webp', 'zeminler/firin.webp'].concat(['ev', 'buyutec', 'palet', 'kitap', 'ay'].map(k => 'kareler/ikon-' + k + '.webp')).concat(
  ['umi-merhaba', 'babi-merhaba', 'firinci-ayi', 'terzi-tavsan', 'garajci-tilki', 'kutuphaneci-baykus', 'pip-kirpi', 'toto-kaplumbaga', 'lulu-baykus'].map(k => 'kapaklar/' + k + '.jpg')).map(x => F3 + x);
async function f3Tam(url) {
  const c = await caches.open(CACHE); let r = await c.match(url);
  if (!r) { const n = await fetch(url); if (!n.ok || n.status !== 200) return null; await c.put(url, n.clone()); r = n; }
  return r;
}
async function f3Aralik(req) {
  let r; try { r = await f3Tam(req.url); } catch (e) { r = null; }
  if (!r) return fetch(req);
  const b = await r.arrayBuffer(), n = b.byteLength, m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  let s = 0, e = n - 1;
  if (m) { if (m[1] !== '') { s = +m[1]; if (m[2] !== '') e = Math.min(+m[2], n - 1); } else if (m[2] !== '') { s = Math.max(0, n - +m[2]); } }
  if (s >= n || s > e) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(s, e + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${s}-${e}/${n}`, 'Content-Length': String(e - s + 1), 'Accept-Ranges': 'bytes' } });
}
const STUDIO = () => { const it = (self.BDS_STUDIO && self.BDS_STUDIO.items) || {}; return Object.keys(it).filter(k => it[k].pre).map(k => it[k].u); };
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.concat(STUDIO()).map(u => new Request(u, { cache: 'reload' }))).then(() => c.addAll(F3_ON).catch(() => {}))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(caches.open(CACHE).then(c => c.match('index.html')).then(hit => hit ? caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && /^bds/.test(k)).map(k => caches.delete(k)))) : null).catch(() => {}).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // ses paketleri (.bin): tarayıcı kendi önbelleğini ve parça indirmeyi (Range) kullanır
  if (/\/audio\/.+\.bin$/.test(url.pathname)) return;

  if (url.pathname.includes('/' + F3)) {
    if (req.headers.get('range')) { e.respondWith(f3Aralik(req)); return; }
    e.respondWith(caches.match(req.url).then(hit => hit || fetch(req).then(r => {
      if (r.ok && r.status === 200) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req.url, c)); }
      return r;
    })));
    return;
  }

  if (/\/audio\/.+\.mp3$/.test(url.pathname) || /\/studio\/.+\.(webp|svg)$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
      return r;
    })));
    return;
  }

  const key = req.mode === 'navigate' ? 'index.html' : req;
  // önce ağ; ama zayıf bağlantıda 3 sn içinde cevap gelmezse önbellekteki sürüm açılır,
  // ağdan gelen yeni sürüm arka planda önbelleğe yazılır (bir sonraki açılışta kullanılır)
  const net = fetch(req, { cache: 'no-store' }).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); }
    return r;
  });
  const cached = () => caches.match(key, { ignoreSearch: true });
  e.respondWith(new Promise(res => {
    let done = false;
    const give = r => { if (!done && r) { done = true; res(r); } };
    const t = setTimeout(() => cached().then(give), 3000);
    net.then(r => { clearTimeout(t); give(r); })
      .catch(() => { clearTimeout(t); cached().then(hit => hit || caches.match('index.html')).then(hit => { if (hit) give(hit); else { done = true; res(Response.error()); } }); });
  }));
  e.waitUntil(net.catch(() => {}));
});
