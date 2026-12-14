'use strict';
// Ses efektleri ve ses listesi (window.SesFx)
//
// 1) Yumuşak efekt paleti: yalnızca sinüs/üçgen dalga ve süzülmüş gürültü; kare ve testere dalga yok.
//    Her efekt bir "tarif"tir: [{f,f2,t,d,v,w,n}] (frekans, kayma, başlangıç, süre, ses, dalga, gürültü).
//    Tarifler saf veridir, böylece testler ses çalmadan ses düzeyini ve dalga türünü denetleyebilir.
//    ahşap tık → dokunma · su damlası → renk seçme · marimba → yıldız/başarı · "pof" → balon ·
//    küçük çan → bölge seçimi · "hımm" → yanlış cevap (azarlamayan, alçak iki nota)
// 2) Renk notaları: her renk pentatonik bir marimba notasıdır; aynı renk hep aynı notayı çalar,
//    çocuk resmi boyarken kendi küçük melodisini yapar (pentatonikte her sıra kulağa hoş gelir).
// 3) Ses listesi (audioManifest): seslendirilecek her cümle için kararlı bir kimlik, metin, karakter ve ton.
(function () {
  // Do majör pentatonik, iki oktav: do re mi sol la
  const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
  const MASTER = 0.55;   // genel efekt düzeyi (eski seslerin yaklaşık yarısı)
  const CALM = 0.5;      // akşam sakin modunda ayrıca yarıya iner
  const VMAX = 0.14;     // tek bir sesin üst sınırı

  // --- temel sesler ---
  const wood = (f = 520, t = 0, v = 0.12) => [{ f, f2: f * 0.7, t, d: 0.06, v, w: 'sine' }, { f: f * 2.4, t, d: 0.03, v: v * 0.35, w: 'triangle' }];
  const drop = (f = 600, t = 0, v = 0.11) => [{ f, f2: f * 2.2, t, d: 0.13, v, w: 'sine' }];
  const marimba = (f, t = 0, v = 0.12, d = 0.38) => [{ f, t, d, v, w: 'sine' }, { f: f * 4, t, d: d * 0.25, v: v * 0.22, w: 'sine' }];
  const chime = (f = 1568, t = 0, v = 0.07) => [{ f, t, d: 0.7, v, w: 'sine' }, { f: f * 2.76, t, d: 0.35, v: v * 0.3, w: 'sine' }];
  const pof = (t = 0, v = 0.12) => [{ n: 1, lp: 900, t, d: 0.09, v: v * 0.7 }, { f: 240, f2: 90, t, d: 0.12, v, w: 'sine' }];
  const swish = (t = 0, v = 0.06) => [{ n: 1, lp: 2400, t, d: 0.16, v }];
  const seq = (fs, step, fn) => fs.flatMap((f, i) => fn(f, i * step));

  const R = {
    tap: () => wood(),
    paint: (note) => [...drop(), ...(note ? marimba(note, 0.05, 0.08, 0.3) : [])],
    pop: () => pof(),
    ok: () => seq([PENTA[0], PENTA[2], PENTA[3]], 0.09, (f, t) => marimba(f, t, 0.11)),
    no: () => [{ f: 330, t: 0, d: 0.16, v: 0.06, w: 'sine' }, { f: 294, t: 0.17, d: 0.24, v: 0.05, w: 'sine' }],
    win: () => seq([PENTA[0], PENTA[2], PENTA[3], PENTA[5], PENTA[4], PENTA[5], PENTA[7]], 0.1, (f, t) => marimba(f, t, 0.11)),
    gift: () => seq([1318.51, 1567.98, 2093], 0.12, (f, t) => chime(f, t, 0.06)),
    flip: () => [...wood(620, 0, 0.08), ...wood(780, 0.05, 0.06)],
    star: () => [...marimba(PENTA[3], 0, 0.1), ...marimba(PENTA[5], 0.08, 0.1), ...chime(2093, 0.14, 0.035)],
    stamp: () => wood(240, 0, 0.13),
    mix: () => seq([523.25, 587.33, 659.25, 783.99], 0.11, (f, t) => drop(f * 0.8, t, 0.08)),
    page: () => swish(),
    chime: () => chime(),
  };
  // Harita bölgeleri: her bölgenin kendi sesi
  const REGION = { tales: 'tap', home: 'marimba', values: 'chime', games: 'drop' };
  const regionRecipe = id => {
    const k = REGION[id] || 'tap';
    return k === 'marimba' ? seq([PENTA[2], PENTA[4]], 0.08, (f, t) => marimba(f, t, 0.1)) :
      k === 'chime' ? chime(1318.51) : k === 'drop' ? [...drop(520), ...drop(780, 0.08, 0.08)] : wood(440);
  };

  // Renk → nota. Paletteki renkler sırasıyla; palette olmayan (kendi karışımı, fotoğraf boyama) renk
  // her zaman aynı notayı alsın diye renk kodundan türetilir.
  const noteFor = (hex, pal) => {
    if (!hex) return 0;
    const h = String(hex).toLowerCase(), i = (pal || []).findIndex(c => String(c).toLowerCase() === h);
    if (i >= 0) return PENTA[i % PENTA.length];
    let s = 0; for (const ch of h) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    return PENTA[s % PENTA.length];
  };

  const recipe = (name, arg) => name === 'region' ? regionRecipe(arg) : (R[name] ? R[name](arg) : []);

  // Tarifi çal: hepsi tek bir ana ses düğmesinden geçer (genel düzey + sakin mod)
  function create(o) {
    let master = null, noise = null, ac0 = null;
    const out = ac => {
      if (!master || ac0 !== ac) { ac0 = ac; master = ac.createGain(); master.connect(ac.destination);
        noise = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.25), ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      master.gain.value = MASTER * (o.calm && o.calm() ? CALM : 1);
      return master;
    };
    function render(list, force) {
      if (!force && o.on && !o.on()) return 0;
      const ac = o.ctx && o.ctx(); if (!ac) return 0;
      try {
        const m = out(ac);
        for (const s of list) {
          const t = ac.currentTime + (s.t || 0), v = Math.min(VMAX, s.v || 0.1), g = ac.createGain();
          g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + s.d);
          let src;
          if (s.n) { src = ac.createBufferSource(); src.buffer = noise; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = s.lp || 1000; src.connect(lp).connect(g); }
          else { src = ac.createOscillator(); src.type = s.w === 'triangle' ? 'triangle' : 'sine'; src.frequency.setValueAtTime(s.f, t); if (s.f2) src.frequency.exponentialRampToValueAtTime(s.f2, t + s.d); src.connect(g); }
          g.connect(m); src.start(t); src.stop(t + s.d + 0.03);
        }
        return list.length;
      } catch (e) { return 0; }
    }
    const api = { play: (name, arg, force) => render(recipe(name, arg), force), region: id => render(regionRecipe(id)), raw: render, out };
    api.sfx = {}; for (const k of Object.keys(R)) api.sfx[k] = arg => render(R[k](arg));
    return api;
  }

  // ---------------- ses listesi (audioManifest) ----------------
  const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h; };
  const fold = t => String(t).toLowerCase().replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[ıİI]/g, 'i').replace(/[öÖ]/g, 'o').replace(/[şŞ]/g, 's').replace(/[üÜ]/g, 'u').replace(/[âÂ]/g, 'a');
  // kararlı, okunur kimlik: karakter_ilk_dört_kelime_özet  (ör. bobo_hehe_that_tickles_3f2a)
  const slug = (character, en, tr) => {
    const base = fold(en || tr || '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).slice(0, 4).join('_') || 'ses';
    return `${character || 'guide'}_${base}_${(fnv((en || '') + '|' + (tr || '')) & 0xffff).toString(16).padStart(4, '0')}`;
  };
  const TONES = ['neşeli', 'meraklı', 'sakin', 'övgü', 'uykulu'];
  const toneOf = (en, tr) => {
    const t = ((en || '') + ' ' + (tr || '')).toLowerCase();
    if (/\b(good ?night|sleep\w*|yawn\w*|tired|dream\w*)\b|uyu|uyku|esne|rüya|iyi geceler|yorul/.test(t)) return 'uykulu';
    if (/\b(great|well done|good job|wonderful|amazing|perfect|bravo|you did it|super|lovely|yes)\b|aferin|harika|bravo|süper|başardın|ne güzel|çok iyi|mükemmel/.test(t)) return 'övgü';
    if (/\b(breathe|slowly|calm|quiet|gently|shh)\b|nefes|yavaş|sakin|sessiz|usulca/.test(t)) return 'sakin';
    if (/\?/.test(t)) return 'meraklı';
    if (/!/.test(t)) return 'neşeli';
    return 'sakin';
  };
  const CHARS = ['bobo', 'mascot', 'narrator', 'guide'];
  const entry = (en, tr, character, tone) => ({
    audio_id: slug(character, en, tr), en_text: en || '', tr_text: tr || '',
    character: CHARS.includes(character) ? character : 'guide', tone: TONES.includes(tone) ? tone : toneOf(en, tr),
  });
  // Yapım sırasında çıkarılan listeye uygulamada toplanan eksik cümleleri ("dil|metin") ekler; aynı cümle iki kez yazılmaz
  const merge = (base, missKeys) => {
    const have = new Set(); (base || []).forEach(e => { if (e.en_text) have.add('en|' + e.en_text); if (e.tr_text) have.add('tr|' + e.tr_text); });
    const out = (base || []).slice();
    for (const k of missKeys || []) { const i = String(k).indexOf('|'); if (i < 1 || have.has(k)) continue; const l = k.slice(0, i), t = k.slice(i + 1);
      have.add(k); out.push(Object.assign(entry(l === 'en' ? t : '', l === 'tr' ? t : '', 'guide'), { source: 'uygulama' })); }
    return out;
  };

  window.SesFx = { PENTA, MASTER, CALM, VMAX, REGION, NAMES: Object.keys(R), recipe, noteFor, create, slug, toneOf, entry, merge, TONES, CHARS };
})();
