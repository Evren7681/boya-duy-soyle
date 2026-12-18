/**
 * Paket 32 — Bobo'nun Çayır Böcekleri & Kelebek Bahçesi (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyEyes(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.6}" cy="${cy - 1.6}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.6}" cy="${cy - 1.6}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

/** @type {const} */
export const MEADOW_BUGS_6 = [
  {
    id: 'ladybug',
    tr: 'Benekli Uğur Böceği',
    en: 'Spotted Ladybug',
    factTr: 'Kırmızı kanatlarımda beneklerimi sayabilir misin?',
    accent: '#E46A5D',
    noteFreq: 523.25,
  },
  {
    id: 'honeybee',
    tr: 'Çizgili Bal Arısı',
    en: 'Friendly Honeybee',
    factTr: 'Vızzz! Çiçeklerden çiçeklere tatlı nektar taşıyorum!',
    accent: '#F5C451',
    noteFreq: 587.33,
  },
  {
    id: 'monarch_butterfly',
    tr: 'Renkli Kral Kelebek',
    en: 'Garden Butterfly',
    factTr: 'Kanatlarımı çırpınca çayırda renkler uçuşur!',
    accent: '#F19B55',
    noteFreq: 659.25,
  },
  {
    id: 'grasshopper',
    tr: 'Zıplayan Çekirge',
    en: 'Bouncy Grasshopper',
    factTr: 'Hop hop! Uzun bacaklarımla yapraktan yaprağa zıplarım!',
    accent: '#78B979',
    noteFreq: 698.46,
  },
  {
    id: 'spiral_snail',
    tr: 'Spiralli Salyangoz',
    en: 'Spiral Snail',
    factTr: 'Evimi sırtımda taşırım, hiç acelem yok!',
    accent: '#C9966B',
    noteFreq: 783.99,
  },
  {
    id: 'glow_firefly',
    tr: 'Altın Ateşböceği',
    en: 'Golden Firefly',
    factTr: 'Akşam olunca minik fenerimle yolu aydınlatırım!',
    accent: '#F7D76E',
    noteFreq: 880.0,
  },
];

/** @type {const} */
export const GARDEN_FINDS_6 = [
  {
    id: 'smiling_daisy',
    tr: 'Gülümseyen Papatya',
    en: 'Smiling Daisy',
    cheerTr: 'Bembeyaz yapraklarım güneşe gülümsüyor!',
    accent: '#F7CE68',
  },
  {
    id: 'spring_tulip',
    tr: 'Pembe Bahar Lalesi',
    en: 'Spring Tulip',
    cheerTr: 'Lale kadehi kelebekler için yumuşak bir durak!',
    accent: '#EC8BA4',
  },
  {
    id: 'leaf_umbrella',
    tr: 'Dev Yaprak Şemsiyesi',
    en: 'Leaf Umbrella',
    cheerTr: 'Yağmur damlalarında uğur böceğinin şemsiyesi!',
    accent: '#6DB378',
  },
  {
    id: 'golden_honeycomb',
    tr: 'Altın Bal Peteği',
    en: 'Golden Honeycomb',
    cheerTr: 'Altıgen odacıklarda mis gibi çiçek balı var!',
    accent: '#F0B64C',
  },
  {
    id: 'mushroom_house',
    tr: 'Benekli Mantar Ev',
    en: 'Spotted Mushroom House',
    cheerTr: 'Minik çayır dostlarının sıcacık oyun evi!',
    accent: '#E27467',
  },
  {
    id: 'morning_dewdrop',
    tr: 'Parlak Çiğ Damlası',
    en: 'Morning Dewdrop',
    cheerTr: 'Sabah güneşinde ayna gibi parlayan su damlası!',
    accent: '#78BEE0',
  },
];

/** @type {const} */
export const GARDEN_TOOLS_2 = [
  {
    id: 'observation_jar',
    tr: 'Gözlemle & Bırak Kavanozu',
    en: 'Look & Release Jar',
    cheerTr: 'Böcek dostumuza yakından bakıp tekrar çayıra bırakıyoruz!',
    accent: '#82C0DD',
  },
  {
    id: 'flower_basket',
    tr: 'Kelebek Çiçek Sepeti',
    en: 'Butterfly Flower Basket',
    cheerTr: 'Çiçek kokusu kelebek dostlarımızı hemen çağırır!',
    accent: '#D29B67',
  },
];

/** @type {const} */
export const MEADOW_SCENES_2 = [
  {
    id: 'butterfly_flower_meadow',
    tr: 'Güneşli Kelebek Çayırı',
    en: 'Sunny Butterfly Meadow',
    mood: 'day',
    descTr: 'Papatyalar ve laleler arasında minik böcek dostlarıyla keşif zamanı.',
  },
  {
    id: 'firefly_clover_twilight',
    tr: 'Ateşböceği Yonca Akşamı',
    en: 'Firefly Clover Twilight',
    mood: 'twilight',
    descTr: 'Akşam rüzgârında altın fenerli ateşböcekleri yoncaların üstünde süzülüyor.',
  },
];

/**
 * Web Audio ile yumuşak arp / kanat çırpışı tınısı çalar.
 * @param {number} [freq=659.25]
 */
export function playMeadowFlutterCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.25, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.36);
    });
    setTimeout(() => ctx.close().catch(() => {}), 650);
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'ladybug'|'honeybee'|'monarch_butterfly'|'grasshopper'|'spiral_snail'|'glow_firefly'} bugId
 * @param {string} [uid='p32_mb']
 */
export function renderMeadowBugSvg(bugId, uid = 'p32_mb') {
  const id = `${uid}_${bugId}`;
  let art = '';

  if (bugId === 'ladybug') {
    art = `
      <ellipse cx="200" cy="330" rx="110" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Antenler -->
      <path d="M 176 116 Q 158 84 140 94" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="138" cy="94" r="6" fill="${C}"/>
      <path d="M 224 116 Q 242 84 260 94" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="262" cy="94" r="6" fill="${C}"/>
      <!-- Ayaklar -->
      <path d="M 114 206 L 86 196 M 106 244 L 80 250 M 120 282 L 96 298" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 286 206 L 314 196 M 294 244 L 320 250 M 280 282 L 304 298" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <!-- Kırmızı kabuk -->
      <ellipse cx="200" cy="236" rx="94" ry="84" fill="#E46A5D" stroke="${C}" stroke-width="5"/>
      <line x1="200" y1="158" x2="200" y2="318" stroke="${C}" stroke-width="5"/>
      <!-- Benekler -->
      <circle cx="152" cy="214" r="14" fill="${C}"/>
      <circle cx="164" cy="268" r="12" fill="${C}"/>
      <circle cx="248" cy="214" r="14" fill="${C}"/>
      <circle cx="236" cy="268" r="12" fill="${C}"/>
      <!-- Gülümseyen baş -->
      <ellipse cx="200" cy="144" rx="58" ry="42" fill="#5A4C46" stroke="${C}" stroke-width="5"/>
      <circle cx="182" cy="140" r="6" fill="#FFFDF8"/>
      <circle cx="183" cy="140" r="3" fill="${C}"/>
      <circle cx="218" cy="140" r="6" fill="#FFFDF8"/>
      <circle cx="219" cy="140" r="3" fill="${C}"/>
      <path d="M 188 156 Q 200 166 212 156" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>
    `;
  } else if (bugId === 'honeybee') {
    art = `
      <ellipse cx="200" cy="332" rx="98" ry="16" fill="#DDEBD6" opacity="0.75"/>
      <!-- Şeffaf kanatlar -->
      <ellipse cx="164" cy="138" rx="44" ry="28" transform="rotate(-24 164 138)" fill="#E3F4FC" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="236" cy="138" rx="44" ry="28" transform="rotate(24 236 138)" fill="#E3F4FC" stroke="${C}" stroke-width="4.5"/>
      <!-- Antenler -->
      <path d="M 116 172 Q 94 140 82 148" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="80" cy="148" r="5" fill="${C}"/>
      <path d="M 142 162 Q 130 130 116 134" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="114" cy="134" r="5" fill="${C}"/>
      <!-- Tombul sarı gövde -->
      <ellipse cx="204" cy="224" rx="100" ry="70" fill="#F5C451" stroke="${C}" stroke-width="5"/>
      <!-- Çizgiler -->
      <path d="M 188 156 Q 178 224 188 292" fill="none" stroke="${C}" stroke-width="18" stroke-linecap="round"/>
      <path d="M 236 160 Q 226 224 236 288" fill="none" stroke="${C}" stroke-width="18" stroke-linecap="round"/>
      <path d="M 278 182 Q 272 224 278 266" fill="none" stroke="${C}" stroke-width="14" stroke-linecap="round"/>
      <!-- Gülümseyen yüz -->
      ${happyEyes(142, 214, 15)}
    `;
  } else if (bugId === 'monarch_butterfly') {
    art = `
      <ellipse cx="200" cy="340" rx="108" ry="16" fill="#DDEBD6" opacity="0.75"/>
      <!-- Üst kanatlar -->
      <path d="M 190 198 C 142 96 66 98 68 166 C 70 212 132 230 188 222 Z" fill="#F19B55" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 210 198 C 258 96 334 98 332 166 C 330 212 268 230 212 222 Z" fill="#F19B55" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Alt kanatlar -->
      <path d="M 190 226 C 122 224 88 278 124 306 C 156 328 188 286 194 248 Z" fill="#F6C465" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 210 226 C 278 224 312 278 276 306 C 244 328 212 286 206 248 Z" fill="#F6C465" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kanat benekleri -->
      <circle cx="116" cy="158" r="14" fill="#FFF7DF"/>
      <circle cx="284" cy="158" r="14" fill="#FFF7DF"/>
      <circle cx="144" cy="272" r="10" fill="#FFF7DF"/>
      <circle cx="256" cy="272" r="10" fill="#FFF7DF"/>
      <!-- Antenler -->
      <path d="M 192 146 Q 174 108 156 114" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="154" cy="114" r="5" fill="${C}"/>
      <path d="M 208 146 Q 226 108 244 114" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="246" cy="114" r="5" fill="${C}"/>
      <!-- Gövde & Baş -->
      <rect x="184" y="168" width="32" height="122" rx="16" fill="#6F5B52" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="154" r="24" fill="#8C7468" stroke="${C}" stroke-width="5"/>
      <circle cx="192" cy="152" r="4" fill="#FFFDF8"/>
      <circle cx="208" cy="152" r="4" fill="#FFFDF8"/>
      <path d="M 194 162 Q 200 168 206 162" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (bugId === 'grasshopper') {
    art = `
      <ellipse cx="200" cy="330" rx="120" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Zıplayan arka bacak -->
      <path d="M 214 236 L 268 158 L 314 294 L 336 296" fill="none" stroke="#65A367" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 214 236 L 268 158 L 314 294 L 336 296" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Ön bacaklar -->
      <path d="M 142 258 L 128 302 M 182 262 L 180 302" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <!-- Gövde -->
      <ellipse cx="206" cy="236" rx="88" ry="42" transform="rotate(-10 206 236)" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <ellipse cx="222" cy="222" rx="56" ry="22" transform="rotate(-12 222 222)" fill="#9BD19A" stroke="${C}" stroke-width="4"/>
      <!-- Baş & Antenler -->
      <path d="M 118 164 Q 96 112 72 118" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 138 156 Q 130 108 108 106" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="122" cy="202" r="46" fill="#88C789" stroke="${C}" stroke-width="5"/>
      ${happyEyes(118, 198, 13)}
    `;
  } else if (bugId === 'spiral_snail') {
    art = `
      <ellipse cx="200" cy="328" rx="126" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Yumuşak gövde -->
      <path d="M 76 286 C 76 254 114 246 164 252 L 298 256 C 326 256 330 296 292 302 L 106 302 C 84 302 76 296 76 286 Z" fill="#F5D7A4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Baş & Göz sapları -->
      <path d="M 106 226 L 94 176 M 136 224 L 146 176" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="94" cy="172" r="14" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="96" cy="172" r="5" fill="${C}"/>
      <circle cx="146" cy="172" r="14" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="144" cy="172" r="5" fill="${C}"/>
      <circle cx="118" cy="252" r="36" fill="#F5D7A4" stroke="${C}" stroke-width="5"/>
      <ellipse cx="96" cy="260" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
      <path d="M 104 264 Q 116 274 128 264" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Spiral kabuk -->
      <circle cx="228" cy="204" r="78" fill="#D29A6D" stroke="${C}" stroke-width="5"/>
      <path d="M 228 144 A 60 60 0 1 1 174 224 A 40 40 0 1 1 242 232 A 22 22 0 1 1 214 198" fill="none" stroke="#FFF4DF" stroke-width="7" stroke-linecap="round"/>
      <path d="M 228 144 A 60 60 0 1 1 174 224 A 40 40 0 1 1 242 232 A 22 22 0 1 1 214 198" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <!-- Altın ışık halesi -->
      <circle cx="256" cy="248" r="76" fill="#FCE588" opacity="0.45"/>
      <circle cx="256" cy="248" r="50" fill="#FFF4B8" opacity="0.7"/>
      <!-- Kanatlar -->
      <ellipse cx="184" cy="144" rx="48" ry="26" transform="rotate(-24 184 144)" fill="#DCEEF9" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="242" cy="152" rx="44" ry="24" transform="rotate(20 242 152)" fill="#DCEEF9" stroke="${C}" stroke-width="4.5"/>
      <!-- Gövde & Parlayan Fener kuyruk -->
      <ellipse cx="212" cy="228" rx="84" ry="52" transform="rotate(14 212 228)" fill="#6C627A" stroke="${C}" stroke-width="5"/>
      <path d="M 228 192 C 266 196 296 226 286 256 C 276 284 238 286 214 268 Z" fill="#FBE075" stroke="${C}" stroke-width="4.5"/>
      <!-- Baş -->
      <path d="M 116 172 Q 96 142 82 150 M 142 162 Q 130 132 116 138" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="136" cy="206" r="42" fill="#827792" stroke="${C}" stroke-width="5"/>
      <circle cx="122" cy="200" r="6" fill="#FFFDF8"/>
      <circle cx="123" cy="200" r="3" fill="${C}"/>
      <circle cx="148" cy="200" r="6" fill="#FFFDF8"/>
      <circle cx="149" cy="200" r="3" fill="${C}"/>
      <path d="M 126 218 Q 136 228 146 218" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${bugId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'smiling_daisy'|'spring_tulip'|'leaf_umbrella'|'golden_honeycomb'|'mushroom_house'|'morning_dewdrop'} findId
 * @param {string} [uid='p32_gf']
 */
export function renderGardenFindSvg(findId, uid = 'p32_gf') {
  const id = `${uid}_${findId}`;
  let art = '';

  if (findId === 'smiling_daisy') {
    const petals = Array.from({ length: 10 }, (_, idx) => {
      const angle = idx * 36;
      return `<ellipse cx="200" cy="108" rx="22" ry="44" transform="rotate(${angle} 200 180)" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>`;
    }).join('');
    art = `
      <path d="M 200 220 Q 196 286 202 338" fill="none" stroke="#6DB378" stroke-width="12" stroke-linecap="round"/>
      <path d="M 200 296 C 154 274 142 308 176 320 Z" fill="#7CC087" stroke="${C}" stroke-width="4"/>
      <path d="M 202 284 C 248 262 260 296 226 308 Z" fill="#7CC087" stroke="${C}" stroke-width="4"/>
      ${petals}
      <circle cx="200" cy="180" r="46" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      ${happyEyes(200, 174, 14)}
    `;
  } else if (findId === 'spring_tulip') {
    art = `
      <ellipse cx="200" cy="342" rx="88" ry="15" fill="#DDEBD6" opacity="0.8"/>
      <path d="M 200 224 L 200 338" stroke="#6DB378" stroke-width="12" stroke-linecap="round"/>
      <path d="M 198 326 C 138 290 124 236 154 226 C 176 220 190 272 198 312 Z" fill="#7CC087" stroke="${C}" stroke-width="4.5"/>
      <path d="M 202 326 C 262 290 276 236 246 226 C 224 220 210 272 202 312 Z" fill="#7CC087" stroke="${C}" stroke-width="4.5"/>
      <!-- Lale yaprakları -->
      <path d="M 134 156 C 134 92 174 88 200 132 C 226 88 266 92 266 156 C 266 218 238 238 200 238 C 162 238 134 218 134 156 Z" fill="#EC8BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 164 152 C 164 106 200 84 200 84 C 200 84 236 106 236 152 C 236 204 220 234 200 234 C 180 234 164 204 164 152 Z" fill="#F5A6BA" stroke="${C}" stroke-width="4.5"/>
      ${happyEyes(200, 168, 13)}
    `;
  } else if (findId === 'leaf_umbrella') {
    art = `
      <ellipse cx="200" cy="336" rx="108" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <path d="M 200 176 L 200 314 C 200 334 172 334 172 314" fill="none" stroke="#8C6447" stroke-width="10" stroke-linecap="round"/>
      <path d="M 74 212 C 84 106 316 106 326 212 C 284 196 242 200 200 212 C 158 200 116 196 74 212 Z" fill="#6DB378" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 200 116 L 200 210 M 200 144 L 138 178 M 200 144 L 262 178" fill="none" stroke="#9BD5A2" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Su damlacıkları -->
      <path d="M 118 96 Q 126 112 118 118 Q 110 112 118 96 Z" fill="#7CC0E6" stroke="${C}" stroke-width="3"/>
      <path d="M 278 104 Q 286 120 278 126 Q 270 120 278 104 Z" fill="#7CC0E6" stroke="${C}" stroke-width="3"/>
    `;
  } else if (findId === 'golden_honeycomb') {
    const hex = (cx, cy, r = 38) => {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="#F4C152" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>`;
    };
    art = `
      <ellipse cx="200" cy="336" rx="112" ry="18" fill="#F2E7CF" opacity="0.8"/>
      ${hex(166, 154)}
      ${hex(234, 154)}
      ${hex(132, 212)}
      ${hex(200, 212)}
      ${hex(268, 212)}
      ${hex(166, 270)}
      ${hex(234, 270)}
      <path d="M 192 288 C 192 314 214 328 214 304 C 214 294 206 286 192 288 Z" fill="#F6D575" stroke="${C}" stroke-width="4"/>
    `;
  } else if (findId === 'mushroom_house') {
    art = `
      <ellipse cx="200" cy="336" rx="118" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Gövde -->
      <path d="M 134 216 L 266 216 L 278 320 C 278 332 122 332 122 320 Z" fill="#FFF5E4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kapı & Pencere -->
      <path d="M 168 326 L 168 262 C 168 238 232 238 232 262 L 232 326 Z" fill="#B67C52" stroke="${C}" stroke-width="4.5"/>
      <circle cx="218" cy="288" r="5" fill="#F7CE68"/>
      <!-- Kırmızı benekli şapka -->
      <path d="M 76 220 C 78 106 322 106 324 220 C 266 238 134 238 76 220 Z" fill="#E27467" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="142" cy="166" r="18" fill="#FFFDF8"/>
      <circle cx="206" cy="138" r="15" fill="#FFFDF8"/>
      <circle cx="264" cy="176" r="17" fill="#FFFDF8"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="336" rx="100" ry="16" fill="#D5ECF7" opacity="0.8"/>
      <path d="M 200 78 C 254 156 292 204 292 252 C 292 302 250 332 200 332 C 150 332 108 302 108 252 C 108 204 146 156 200 78 Z" fill="#8CD0EE" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 148 214 C 142 184 162 152 178 136" fill="none" stroke="#FFFDF8" stroke-width="9" stroke-linecap="round" opacity="0.8"/>
      <circle cx="144" cy="238" r="6" fill="#FFFDF8" opacity="0.85"/>
      ${happyEyes(200, 250, 16)}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${findId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'observation_jar'|'flower_basket'} toolId
 * @param {string} [uid='p32_gt']
 */
export function renderGardenToolSvg(toolId, uid = 'p32_gt') {
  const id = `${uid}_${toolId}`;
  const art =
    toolId === 'observation_jar'
      ? `
      <ellipse cx="200" cy="340" rx="102" ry="16" fill="#DDEBD6" opacity="0.8"/>
      <!-- Cam kavanoz -->
      <rect x="114" y="138" width="172" height="192" rx="34" fill="#E3F4FC" stroke="${C}" stroke-width="5"/>
      <!-- Hava delikli kapak -->
      <rect x="130" y="102" width="140" height="38" rx="14" fill="#E8A25C" stroke="${C}" stroke-width="5"/>
      <circle cx="166" cy="120" r="4" fill="${C}"/>
      <circle cx="200" cy="120" r="4" fill="${C}"/>
      <circle cx="234" cy="120" r="4" fill="${C}"/>
      <!-- İçindeki yeşil yaprak & minik uğur böceği -->
      <path d="M 136 300 Q 200 260 264 294" fill="none" stroke="#6DB378" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="200" cy="252" rx="22" ry="18" fill="#E46A5D" stroke="${C}" stroke-width="4"/>
      <circle cx="192" cy="250" r="3" fill="${C}"/>
      <circle cx="208" cy="252" r="3" fill="${C}"/>
      <!-- Büyüteç camı parlaklığı -->
      <path d="M 136 174 L 136 254" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" opacity="0.8"/>
    `
      : `
      <ellipse cx="200" cy="336" rx="120" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Sepet sapı -->
      <path d="M 116 206 C 116 96 284 96 284 206" fill="none" stroke="#C58B55" stroke-width="16" stroke-linecap="round"/>
      <path d="M 116 206 C 116 96 284 96 284 206" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Çiçekler -->
      <circle cx="152" cy="190" r="24" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
      <circle cx="152" cy="190" r="9" fill="#F7CE68"/>
      <circle cx="200" cy="176" r="26" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="176" r="10" fill="#F7CE68"/>
      <circle cx="248" cy="190" r="24" fill="#9AC5EA" stroke="${C}" stroke-width="4"/>
      <circle cx="248" cy="190" r="9" fill="#F7CE68"/>
      <!-- Örgü sepet gövdesi -->
      <path d="M 88 206 L 312 206 L 284 316 C 280 328 120 328 116 316 Z" fill="#D89E64" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="100" y1="244" x2="300" y2="244" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="108" y1="282" x2="292" y2="282" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="154" y1="206" x2="162" y2="322" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="200" y1="206" x2="200" y2="324" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="246" y1="206" x2="238" y2="322" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${toolId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'butterfly_flower_meadow'|'firefly_clover_twilight'} sceneId
 * @param {string} [uid='p32_sc']
 */
export function renderMeadowSceneSvg(sceneId, uid = 'p32_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'butterfly_flower_meadow') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Kelebek Çayırı">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#BDE4F9"/>
          <stop offset="62%" stop-color="#E7F6FD"/>
          <stop offset="100%" stop-color="#FFF9E8"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <circle cx="1080" cy="128" r="58" fill="#FCE29C" stroke="${C}" stroke-width="4.5"/>
        <!-- Bulutlar -->
        <path d="M 160 154 C 160 124 198 112 222 128 C 242 104 294 110 302 142 C 324 146 326 180 296 182 L 176 182 C 154 182 150 164 160 154 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
        <path d="M 620 122 C 620 96 654 88 674 102 C 694 82 742 88 748 116 C 768 120 770 148 744 150 L 634 150 C 614 150 612 132 620 122 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
        <!-- Yumuşak yeşil çayır tepeleri -->
        <path d="M 0 430 Q 340 330 680 410 T 1280 380 L 1280 720 L 0 720 Z" fill="#A9D69A" stroke="${C}" stroke-width="4.5"/>
        <path d="M 0 510 Q 380 440 780 510 T 1280 490 L 1280 720 L 0 720 Z" fill="#8CC57D" stroke="${C}" stroke-width="4.5"/>
        <!-- Dev kır çiçekleri -->
        <g stroke="${C}" stroke-width="4">
          <line x1="210" y1="450" x2="210" y2="570" stroke="#5D9A62" stroke-width="9"/>
          <circle cx="210" cy="442" r="28" fill="#FFFDF8"/>
          <circle cx="210" cy="442" r="12" fill="#F7CE68"/>
          <line x1="1040" y1="436" x2="1040" y2="564" stroke="#5D9A62" stroke-width="9"/>
          <circle cx="1040" cy="428" r="28" fill="#EC8BA4"/>
          <circle cx="1040" cy="428" r="12" fill="#F7CE68"/>
          <line x1="340" y1="530" x2="340" y2="620" stroke="#5D9A62" stroke-width="8"/>
          <circle cx="340" cy="522" r="22" fill="#9AC5EA"/>
          <circle cx="340" cy="522" r="9" fill="#F7CE68"/>
        </g>
        <!-- Keşif alanı -->
        <ellipse cx="640" cy="596" rx="190" ry="34" fill="#B9E1A8" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ateşböceği Yonca Akşamı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_twi" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#35456D"/>
        <stop offset="58%" stop-color="#586996"/>
        <stop offset="100%" stop-color="#8A9AC0"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_twi)"/>
      <circle cx="1040" cy="136" r="46" fill="#FCE7A2" stroke="${C}" stroke-width="4"/>
      <path d="M 0 440 Q 320 370 660 430 T 1280 410 L 1280 720 L 0 720 Z" fill="#517A66" stroke="${C}" stroke-width="4.5"/>
      <path d="M 0 530 Q 400 470 840 530 T 1280 510 L 1280 720 L 0 720 Z" fill="#3E6454" stroke="${C}" stroke-width="4.5"/>
      <!-- Parlayan ateşböceği ışıkları -->
      <g>
        <circle cx="240" cy="310" r="24" fill="#FBE075" opacity="0.32"/>
        <circle cx="240" cy="310" r="8" fill="#FFF4B8"/>
        <circle cx="480" cy="240" r="28" fill="#FBE075" opacity="0.32"/>
        <circle cx="480" cy="240" r="9" fill="#FFF4B8"/>
        <circle cx="760" cy="296" r="26" fill="#FBE075" opacity="0.32"/>
        <circle cx="760" cy="296" r="8" fill="#FFF4B8"/>
        <circle cx="960" cy="350" r="22" fill="#FBE075" opacity="0.32"/>
        <circle cx="960" cy="350" r="7" fill="#FFF4B8"/>
        <circle cx="620" cy="410" r="26" fill="#FBE075" opacity="0.34"/>
        <circle cx="620" cy="410" r="8" fill="#FFF4B8"/>
      </g>
      <!-- Yoncalar -->
      <g fill="#6AA57B" stroke="${C}" stroke-width="4">
        <circle cx="184" cy="548" r="22"/>
        <circle cx="218" cy="548" r="22"/>
        <circle cx="201" cy="522" r="22"/>
        <circle cx="1050" cy="546" r="22"/>
        <circle cx="1084" cy="546" r="22"/>
        <circle cx="1067" cy="520" r="22"/>
      </g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_MEADOW_PACK32 = {
    MEADOW_BUGS_6,
    GARDEN_FINDS_6,
    GARDEN_TOOLS_2,
    MEADOW_SCENES_2,
    playMeadowFlutterCue,
    renderMeadowBugSvg,
    renderGardenFindSvg,
    renderGardenToolSvg,
    renderMeadowSceneSvg,
  };
}
