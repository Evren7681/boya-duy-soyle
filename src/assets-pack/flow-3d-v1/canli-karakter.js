// Dokununca canlanan karakter. Kullanım:
//   const k = canliKarakter(manifest, 'umi', { kok: './', dil: 'tr' }); kutu.append(k.el); k.oynat('aferin');
// Olmayan bir hareket istenirse 'merhaba' oynar; video açılamazsa kapak resmi kalır ve küçük bir zıplama olur.
let calan = null;
export function canliKarakter(manifest, id, { kok = './', dil = 'tr', dokununca } = {}) {
  const c = manifest.karakterler.find(k => k.id === id);
  if (!c) throw new Error('Karakter yok: ' + id);
  const ilk = c.animasyonlar.merhaba;
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'canli-karakter'; el.setAttribute('aria-label', c[dil]);
  const img = new Image(); img.src = kok + ilk.kapak; img.alt = ''; el.append(img);
  let video = null;
  const sade = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function durdur() { if (video) { video.pause(); video.remove(); video = null; } if (calan === durdur) calan = null; }
  function zipla() { if (!sade()) el.animate([{ transform: 'none' }, { transform: 'translateY(-5%)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }
  async function oynat(hareket = 'merhaba') {
    const a = c.animasyonlar[hareket] || ilk;
    if (calan) calan();                       // aynı anda tek video
    if (sade()) return;
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = kok + a.video; v.poster = kok + a.kapak;
    v.onended = durdur; v.onerror = () => { if (video === v) { durdur(); zipla(); } };
    video = v; calan = durdur; el.append(v);
    try { await v.play(); } catch { if (video === v) { durdur(); zipla(); } }
  }
  el.addEventListener('click', () => { oynat(); dokununca && dokununca(c); });
  return { el, oynat, durdur, karakter: c };
}
