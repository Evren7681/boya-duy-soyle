'use strict';
// Canlanma büyüsü (window.Alive): çocuk bir çizimi bitirince çizim 2–3 saniye canlanır, yıldızlar yağar, Bobo alkışlar.
// Hareket türü resmin konusuna göre seçilir; "Hareketler: Azaltılmış" ayarında hiçbir şey kıpırdamaz, yalnız yumuşak parlama.
// Bitince çizime dokunmak canlanmayı yeniden oynatır ("Bir daha!").
(function () {
  const MS = 2600, MS_CALM = 1000;
  const FLY = new Set(['birds', 'air', 'sky']), FLY_ID = new Set(['butterfly', 'bee', 'dragonfly', 'ladybug', 'kite', 'balloon', 'hotair', 'cloud', 'comet']);
  const HOP = new Set(['pets', 'farm', 'wild', 'dino', 'bugs', 'family', 'helpers', 'makers', 'explorers', 'toys', 'sports']);
  const DRIVE = new Set(['land', 'emergency']), SAIL = new Set(['water', 'sea']);
  const GROW = new Set(['plants', 'fruits', 'veg']), SHINE = new Set(['weather', 'party', 'shapes', 'numbers']);
  // resim → hareket: zıpla | sür | uç | süzül (su) | büyü | parla | sallan
  function motionFor(p) {
    if (!p) return 'wiggle';
    if (FLY_ID.has(p.id) || FLY.has(p.th)) return 'fly';
    if (DRIVE.has(p.th)) return 'drive';
    if (SAIL.has(p.th)) return p.th === 'sea' && !['whale', 'dolphin', 'octopus', 'jellyfish', 'seahorse', 'starfish', 'crab'].includes(p.id) ? 'hop' : 'sail';
    if (HOP.has(p.th)) return 'hop';
    if (GROW.has(p.th)) return 'grow';
    if (SHINE.has(p.th)) return 'shine';
    return 'wiggle';
  }
  // Sen Çiz, Masal Sürsün: çizilen nesnenin sahnedeki işi
  const DS = { bridge: 'settle', boat: 'sail', star: 'twinkle', moon: 'twinkle', flower: 'grow', tree: 'grow', nest: 'grow', cake: 'hopto', ball: 'hopto', apple: 'hopto', sun: 'rise', rainbow: 'rise', rocket: null, ufo: null };
  const dsMotion = w => (w in DS ? DS[w] : 'wiggle');
  const KINDS = ['hop', 'drive', 'fly', 'sail', 'grow', 'shine', 'wiggle', 'settle', 'twinkle', 'hopto', 'rise'];

  // host: konumlu kutu (çizimin çerçevesi), target: canlanacak öğe (svg/canvas/img)
  // o: {kind, reduced, bobo (svg html), stars (sayı), onEnd, replay (dokununca tekrar)}
  function play(host, target, o = {}) {
    if (!host || !target) return null;
    const T = [].concat(target).filter(Boolean); if (!T.length) return null;
    const kind = KINDS.includes(o.kind) ? o.kind : 'wiggle', calm = !!o.reduced, dur = calm ? MS_CALM : MS;
    stop(host);
    const fx = document.createElement('div'); fx.className = 'alive-fx' + (calm ? ' calm' : ''); fx.setAttribute('aria-hidden', 'true');
    const n = o.stars == null ? (calm ? 5 : 12) : o.stars;
    let h = '';
    for (let i = 0; i < n; i++) h += `<i style="--y:${(i * 53 + 7) % 70 + 8}%;--x:${(i * 37 + 11) % 92 + 4}%;--d:${(i % 5) * 0.14}s;--s:${0.7 + (i % 3) * 0.25}">★</i>`;
    if (o.bobo) h += `<span class="alive-bobo">${o.bobo}<b class="alive-clap">👏</b></span>`;
    fx.innerHTML = h; host.appendChild(fx); host.classList.add('alive-host');
    T.forEach(t => { t.classList.remove('alive-end', ...KINDS.map(k => 'alive-' + k)); void t.getBoundingClientRect(); t.classList.add('alive', 'alive-' + kind); if (calm) t.classList.add('alive-calm'); });
    const st = { host, T, fx, t: null, done: false };
    host._alive = st;
    st.t = setTimeout(() => { st.done = true; fx.classList.add('out'); setTimeout(() => fx.remove(), 400); if (!o.keep) T.forEach(t => t.classList.remove('alive', 'alive-' + kind, 'alive-calm')); else T.forEach(t => t.classList.add('alive-end')); if (o.onEnd) o.onEnd(); }, dur);
    const t0 = T[T.length - 1];
    if (o.replay && !t0._aliveReplay) {
      t0._aliveReplay = true;
      t0.addEventListener('click', () => { const s = host._alive; if (s && !s.done) return; play(host, target, Object.assign({}, o, { onEnd: o.onReplayEnd || null, replay: false })); if (o.onReplay) o.onReplay(); });
    }
    return st;
  }
  function stop(host) { const s = host && host._alive; if (!s || s.done) return; clearTimeout(s.t); s.done = true; s.fx.remove(); s.T.forEach(t => t.classList.remove('alive', 'alive-calm', ...KINDS.map(k => 'alive-' + k))); }

  window.Alive = { MS, MS_CALM, KINDS, motionFor, dsMotion, play, stop };
})();
