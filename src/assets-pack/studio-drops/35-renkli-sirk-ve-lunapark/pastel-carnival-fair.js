/**
 * Paket 35 — Bobo'nun Renkli Sirki & Neşeli Lunaparkı (16 SVG)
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

function happyFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

export const CARNIVAL_RIDES_6 = [
  {
    id: 'ferris_wheel',
    tr: 'Pastel Dönme Dolap',
    en: 'Pastel Ferris Wheel',
    cheerTr: 'Yavaşça yukarı çıkıp bütün kasabaya el sallıyoruz!',
    accent: '#6FA9DC',
    noteFreq: 523.25,
  },
  {
    id: 'carousel_pony',
    tr: 'Müzikli Atlıkarınca',
    en: 'Musical Carousel',
    cheerTr: 'Tatlı bir melodiyle yukarı aşağı dönüyoruz!',
    accent: '#EC8BA4',
    noteFreq: 587.33,
  },
  {
    id: 'ring_toss',
    tr: 'Renkli Halka Oyunu',
    en: 'Ring Toss Game',
    cheerTr: 'Halkayı at, alkışlar yükselsin! Harika deneme!',
    accent: '#78B979',
    noteFreq: 659.25,
  },
  {
    id: 'balloon_bunch',
    tr: 'Uçan Balon Demeti',
    en: 'Flying Balloon Bunch',
    cheerTr: 'Rengârenk balonlar gökyüzünde neşeyle süzülüyor!',
    accent: '#F5C451',
    noteFreq: 698.46,
  },
  {
    id: 'juggling_balls',
    tr: 'Jonglör Renkli Toplar',
    en: 'Juggling Balls',
    cheerTr: 'Hop bir, hop iki, hop üç! Ritmi yakaladık!',
    accent: '#E86F5C',
    noteFreq: 783.99,
  },
  {
    id: 'popcorn_cart',
    tr: 'Patlamış Mısır Arabası',
    en: 'Popcorn Cart',
    cheerTr: 'Pat pat pat! Sıcacık mısır kokusu her yeri sardı!',
    accent: '#E46F61',
    noteFreq: 880.0,
  },
];

export const CARNIVAL_PROPS_6 = [
  {
    id: 'unicycle_bear',
    tr: 'Bisikletli Neşeli Ayıcık',
    en: 'Unicycle Bear',
    cheerTr: 'Dengede duruyorum, alkışlarınız bana güç veriyor!',
    accent: '#C98E62',
    noteFreq: 523.25,
  },
  {
    id: 'cotton_candy',
    tr: 'Pofuduk Pamuk Şeker',
    en: 'Fluffy Cotton Candy',
    cheerTr: 'Pembe bulut gibi yumuşacık şenlik ikramı!',
    accent: '#F29EB8',
    noteFreq: 587.33,
  },
  {
    id: 'golden_ticket',
    tr: 'Altın Şenlik Bileti',
    en: 'Golden Fair Ticket',
    cheerTr: 'Biletin hazır! Sırada hangi oyun var?',
    accent: '#F5C451',
    noteFreq: 659.25,
  },
  {
    id: 'star_megaphone',
    tr: 'Yıldızlı Anons Megafonu',
    en: 'Starry Megaphone',
    cheerTr: 'Duyduk duymadık demeyin, neşe şenliği başlıyor!',
    accent: '#78B7DC',
    noteFreq: 698.46,
  },
  {
    id: 'paper_pinwheel',
    tr: 'Rüzgâr Fırıldağı',
    en: 'Paper Pinwheel',
    cheerTr: 'Derin nefes al ve üfle! Fırıldak fırıl fırıl dönsün!',
    accent: '#9D88D6',
    noteFreq: 783.99,
  },
  {
    id: 'confetti_box',
    tr: 'Sürpriz Konfeti Kutusu',
    en: 'Surprise Confetti Box',
    cheerTr: 'Sürpriz! Kutudan rengârenk yıldızlar fırladı!',
    accent: '#78B979',
    noteFreq: 880.0,
  },
];

export const CARNIVAL_PRIZES_2 = [
  {
    id: 'plush_star_prize',
    tr: 'Gülümseyen Peluş Yıldız',
    en: 'Smiling Plush Star',
    cheerTr: 'Şenlik oyunundan sıcacık peluş yıldız kazandın!',
    accent: '#F7CE68',
  },
  {
    id: 'fair_ribbon',
    tr: 'Altın Neşe Kurdelesi',
    en: 'Golden Joy Ribbon',
    cheerTr: 'Katılmak ve eğlenmek en büyük ödül!',
    accent: '#E86F5C',
  },
];

export const CARNIVAL_SCENES_2 = [
  {
    id: 'pastel_fairground_day',
    tr: 'Güneşli Pastel Lunapark',
    en: 'Sunny Pastel Fairground',
    mood: 'day',
    descTr: 'Üçgen bayraklar ve neşeli oyun stantlarıyla ışıl ışıl gündüz lunaparkı.',
  },
  {
    id: 'lantern_circus_evening',
    tr: 'Fenerli Akşam Sirk Çadırı',
    en: 'Lantern Circus Evening',
    mood: 'twilight',
    descTr: 'Sıcak ampullerle aydınlanan çizgili sirk çadırı ve akşam gösterisi.',
  },
];

/**
 * Web Audio ile neşeli atlıkarınca melodisi çalar.
 * @param {number} [freq=587.33]
 */
export function playCarouselCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.125, freq * 1.25, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.07);
      gain.gain.setValueAtTime(0.001, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.085, now + idx * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.36);
    });
    setTimeout(() => ctx.close().catch(() => {}), 800);
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'ferris_wheel'|'carousel_pony'|'ring_toss'|'balloon_bunch'|'juggling_balls'|'popcorn_cart'} rideId
 * @param {string} [uid='p35_cr']
 */
export function renderCarnivalRideSvg(rideId, uid = 'p35_cr') {
  const id = `${uid}_${rideId}`;
  let art = '';

  if (rideId === 'ferris_wheel') {
    const cabins = [
      { x: 200, y: 78, fill: '#E86F5C' },
      { x: 292, y: 132, fill: '#F7CE68' },
      { x: 292, y: 238, fill: '#78B979' },
      { x: 200, y: 292, fill: '#6FA9DC' },
      { x: 108, y: 238, fill: '#EC8BA4' },
      { x: 108, y: 132, fill: '#A894DB' },
    ]
      .map(
        (c) => `
      <line x1="200" y1="185" x2="${c.x}" y2="${c.y}" stroke="${C}" stroke-width="4"/>
      <rect x="${c.x - 18}" y="${c.y - 12}" width="36" height="28" rx="10" fill="${c.fill}" stroke="${C}" stroke-width="4"/>
    `,
      )
      .join('');
    art = `
      <ellipse cx="200" cy="348" rx="116" ry="15" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 122 342 L 200 185 L 278 342" fill="none" stroke="#8C6A54" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="200" cy="185" r="106" fill="none" stroke="${C}" stroke-width="6"/>
      ${cabins}
      <circle cx="200" cy="185" r="22" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
    `;
  } else if (rideId === 'carousel_pony') {
    art = `
      <ellipse cx="200" cy="344" rx="124" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <!-- Taban -->
      <rect x="86" y="308" width="228" height="32" rx="14" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <!-- Direkler -->
      <line x1="138" y1="168" x2="138" y2="308" stroke="#E86F5C" stroke-width="8"/>
      <line x1="200" y1="168" x2="200" y2="308" stroke="#6FA9DC" stroke-width="8"/>
      <line x1="262" y1="168" x2="262" y2="308" stroke="#78B979" stroke-width="8"/>
      <!-- Çizgili tente -->
      <polygon points="74,168 200,72 326,168" fill="#EC8BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="148,168 200,72 252,168" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="68" r="12" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <!-- Minik atlıkarınca atı -->
      <ellipse cx="200" cy="248" rx="46" ry="24" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="164" cy="222" r="20" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <path d="M 184 236 Q 200 256 216 236" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
    `;
  } else if (rideId === 'ring_toss') {
    art = `
      <ellipse cx="200" cy="336" rx="124" ry="18" fill="#EDE4D8" opacity="0.8"/>
      <rect x="82" y="294" width="236" height="34" rx="14" fill="#D59B6D" stroke="${C}" stroke-width="5"/>
      <!-- 3 ahşap çubuk -->
      <rect x="122" y="164" width="20" height="132" rx="9" fill="#E8C58E" stroke="${C}" stroke-width="4.5"/>
      <rect x="190" y="138" width="20" height="158" rx="9" fill="#E8C58E" stroke="${C}" stroke-width="4.5"/>
      <rect x="258" y="164" width="20" height="132" rx="9" fill="#E8C58E" stroke="${C}" stroke-width="4.5"/>
      <!-- Renkli halkalar -->
      <ellipse cx="132" cy="272" rx="34" ry="14" fill="none" stroke="#E86F5C" stroke-width="11"/>
      <ellipse cx="200" cy="244" rx="36" ry="14" fill="none" stroke="#6FA9DC" stroke-width="11"/>
      <ellipse cx="200" cy="274" rx="38" ry="14" fill="none" stroke="#78B979" stroke-width="11"/>
      <ellipse cx="268" cy="128" rx="34" ry="14" transform="rotate(-14 268 128)" fill="none" stroke="#F7CE68" stroke-width="11"/>
    `;
  } else if (rideId === 'balloon_bunch') {
    art = `
      <path d="M 134 218 Q 168 276 200 338 M 200 184 L 200 338 M 266 218 Q 232 276 200 338" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="134" cy="158" rx="46" ry="58" fill="#EC8BA4" stroke="${C}" stroke-width="5"/>
      <ellipse cx="266" cy="158" rx="46" ry="58" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="126" rx="50" ry="62" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 180 100 Q 174 114 180 126" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
      <circle cx="200" cy="336" r="10" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
    `;
  } else if (rideId === 'juggling_balls') {
    art = `
      <path d="M 106 236 A 104 104 0 0 1 294 236" fill="none" stroke="#B6C6D6" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
      <circle cx="200" cy="124" r="46" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 164 114 Q 200 140 236 114" fill="none" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="114" cy="244" r="46" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <circle cx="114" cy="244" r="14" fill="#FFFDF8"/>
      <circle cx="286" cy="244" r="46" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <path d="M 286 220 L 292 238 L 310 240 L 296 252 L 300 268 L 286 258 L 272 268 L 276 252 L 262 240 L 280 238 Z" fill="#FFFDF8"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="346" rx="124" ry="15" fill="#EDE4D8" opacity="0.8"/>
      <!-- Tekerlekler -->
      <circle cx="132" cy="316" r="28" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <circle cx="132" cy="316" r="8" fill="${C}"/>
      <circle cx="268" cy="316" r="28" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <circle cx="268" cy="316" r="8" fill="${C}"/>
      <!-- Kırmızı-beyaz çizgili gövde -->
      <rect x="108" y="196" width="184" height="114" rx="16" fill="#E46F61" stroke="${C}" stroke-width="5"/>
      <rect x="148" y="198" width="26" height="110" fill="#FFFDF8"/>
      <rect x="226" y="198" width="26" height="110" fill="#FFFDF8"/>
      <!-- Patlamış mısır bulutları -->
      <circle cx="152" cy="172" r="26" fill="#FFF6D6" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="154" r="30" fill="#FFF9E6" stroke="${C}" stroke-width="4.5"/>
      <circle cx="248" cy="172" r="26" fill="#FFF6D6" stroke="${C}" stroke-width="4.5"/>
      <circle cx="184" cy="184" r="22" fill="#FCE59B" stroke="${C}" stroke-width="4"/>
      <circle cx="222" cy="184" r="22" fill="#FCE59B" stroke="${C}" stroke-width="4"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${rideId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'unicycle_bear'|'cotton_candy'|'golden_ticket'|'star_megaphone'|'paper_pinwheel'|'confetti_box'} propId
 * @param {string} [uid='p35_cp']
 */
export function renderCarnivalPropSvg(propId, uid = 'p35_cp') {
  const id = `${uid}_${propId}`;
  let art = '';

  if (propId === 'unicycle_bear') {
    art = `
      <ellipse cx="200" cy="348" rx="94" ry="15" fill="#EDE4D8" opacity="0.8"/>
      <!-- Tek tekerlek -->
      <circle cx="200" cy="306" r="38" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="306" r="14" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <line x1="200" y1="246" x2="200" y2="306" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <!-- Ayıcık gövdesi & dengedeki kolları -->
      <ellipse cx="200" cy="212" rx="46" ry="50" fill="#C98E62" stroke="${C}" stroke-width="5"/>
      <path d="M 156 198 L 100 184 M 244 198 L 300 184" stroke="#C98E62" stroke-width="20" stroke-linecap="round"/>
      <path d="M 156 198 L 100 184 M 244 198 L 300 184" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Baş & minik parti şapkası -->
      <circle cx="164" cy="108" r="18" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
      <circle cx="236" cy="108" r="18" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="134" r="42" fill="#C98E62" stroke="${C}" stroke-width="5"/>
      <polygon points="180,96 200,56 220,96" fill="#E86F5C" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      ${happyFace(200, 134, 13)}
    `;
  } else if (propId === 'cotton_candy') {
    art = `
      <ellipse cx="200" cy="346" rx="82" ry="14" fill="#EDE4D8" opacity="0.8"/>
      <polygon points="184,236 216,236 206,338 194,338" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="152" cy="186" r="48" fill="#F4A7C1" stroke="${C}" stroke-width="5"/>
      <circle cx="248" cy="186" r="48" fill="#F4A7C1" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="136" r="56" fill="#F8BCD0" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="196" r="52" fill="#F8BCD0"/>
      ${happyFace(200, 174, 16)}
    `;
  } else if (propId === 'golden_ticket') {
    art = `
      <ellipse cx="200" cy="310" rx="134" ry="18" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 68 140 L 332 140 L 332 182 A 22 22 0 0 0 332 226 L 332 268 L 68 268 L 68 226 A 22 22 0 0 0 68 182 Z" fill="#F5C451" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="92" y="160" width="216" height="88" rx="12" fill="none" stroke="#FFF6D6" stroke-width="5" stroke-dasharray="10 8"/>
      <path d="M 200 172 L 210 194 L 234 196 L 216 212 L 220 234 L 200 222 L 180 234 L 184 212 L 166 196 L 190 194 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (propId === 'star_megaphone') {
    art = `
      <ellipse cx="200" cy="336" rx="112" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 142 232 L 164 316 C 168 326 192 324 190 310 L 176 232 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 96 176 L 284 108 L 284 276 L 96 220 Z" fill="#78B7DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="284" cy="192" rx="20" ry="84" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 322 152 L 348 138 M 328 192 L 356 192 M 322 232 L 348 246" stroke="#E86F5C" stroke-width="6" stroke-linecap="round"/>
    `;
  } else if (propId === 'paper_pinwheel') {
    art = `
      <line x1="200" y1="184" x2="200" y2="340" stroke="#C98E62" stroke-width="12" stroke-linecap="round"/>
      <line x1="200" y1="184" x2="200" y2="340" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 200 184 L 200 76 C 248 76 266 132 200 184 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 200 184 L 308 184 C 308 232 252 250 200 184 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 200 184 L 200 292 C 152 292 134 236 200 184 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 200 184 L 92 184 C 92 136 148 118 200 184 Z" fill="#78B979" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="200" cy="184" r="18" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="340" rx="112" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <rect x="114" y="196" width="172" height="134" rx="18" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <rect x="184" y="196" width="32" height="134" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <rect x="100" y="156" width="200" height="44" rx="14" transform="rotate(-8 200 178)" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <!-- Uçuşan yıldız & konfetiler -->
      <circle cx="146" cy="108" r="10" fill="#F7CE68" stroke="${C}" stroke-width="3"/>
      <circle cx="202" cy="84" r="12" fill="#EC8BA4" stroke="${C}" stroke-width="3"/>
      <circle cx="258" cy="112" r="10" fill="#6FA9DC" stroke="${C}" stroke-width="3"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${propId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'plush_star_prize'|'fair_ribbon'} prizeId
 * @param {string} [uid='p35_pr']
 */
export function renderCarnivalPrizeSvg(prizeId, uid = 'p35_pr') {
  const id = `${uid}_${prizeId}`;
  const art =
    prizeId === 'plush_star_prize'
      ? `
      <ellipse cx="200" cy="336" rx="108" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 200 72 L 238 150 L 324 162 L 262 222 L 276 308 L 200 268 L 124 308 L 138 222 L 76 162 L 162 150 Z" fill="#F7CE68" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      ${happyFace(200, 198, 16)}
    `
      : `
      <ellipse cx="200" cy="342" rx="96" ry="14" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 164 238 L 138 334 L 178 312 L 196 338 L 202 240 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 236 238 L 262 334 L 222 312 L 204 338 L 198 240 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="200" cy="176" r="78" fill="#F5C451" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="176" r="56" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <path d="M 200 138 L 210 162 L 236 165 L 216 182 L 222 208 L 200 194 L 178 208 L 184 182 L 164 165 L 190 162 Z" fill="#F5C451" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${prizeId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'pastel_fairground_day'|'lantern_circus_evening'} sceneId
 * @param {string} [uid='p35_sc']
 */
export function renderCarnivalSceneSvg(sceneId, uid = 'p35_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'pastel_fairground_day') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Pastel Lunapark">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#BDE4F9"/>
          <stop offset="100%" stop-color="#FFF7E6"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <!-- Üçgen şenlik bayrakları -->
        <path d="M 0 110 Q 320 180 640 110 T 1280 110" fill="none" stroke="${C}" stroke-width="4"/>
        <polygon points="140,136 184,142 158,184" fill="#E86F5C" stroke="${C}" stroke-width="3.5"/>
        <polygon points="310,148 354,148 332,190" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
        <polygon points="480,136 524,126 508,172" fill="#78B979" stroke="${C}" stroke-width="3.5"/>
        <polygon points="760,126 804,136 774,174" fill="#6FA9DC" stroke="${C}" stroke-width="3.5"/>
        <polygon points="940,148 984,148 962,190" fill="#EC8BA4" stroke="${C}" stroke-width="3.5"/>
        <polygon points="1110,136 1154,124 1138,170" fill="#A894DB" stroke="${C}" stroke-width="3.5"/>
        <!-- Çayır zemini -->
        <path d="M 0 470 Q 340 420 680 476 T 1280 460 L 1280 720 L 0 720 Z" fill="#A7D698" stroke="${C}" stroke-width="4.5"/>
        <!-- Çizgili Sirk Çadırı -->
        <polygon points="820,478 1000,224 1180,478" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="920,478 1000,224 1080,478" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M 964 478 L 964 388 C 964 362 1036 362 1036 388 L 1036 478 Z" fill="#5B4B44" stroke="${C}" stroke-width="4"/>
        <!-- Oyun alanı yuvası -->
        <ellipse cx="460" cy="596" rx="220" ry="38" fill="#FFF3D6" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Fenerli Akşam Sirk Çadırı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_eve" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#35446B"/>
        <stop offset="60%" stop-color="#596696"/>
        <stop offset="100%" stop-color="#8B8BB4"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_eve)"/>
      <circle cx="1080" cy="118" r="46" fill="#FCE7A2" stroke="${C}" stroke-width="4"/>
      <path d="M 0 480 Q 380 436 760 486 T 1280 474 L 1280 720 L 0 720 Z" fill="#567C65" stroke="${C}" stroke-width="4.5"/>
      <!-- Işıklı Sirk Çadırı -->
      <polygon points="400,492 640,192 880,492" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="520,492 640,192 760,492" fill="#FFF5DF" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 588 492 L 588 386 C 588 352 692 352 692 386 L 692 492 Z" fill="#FFE69A" stroke="${C}" stroke-width="4.5"/>
      <!-- Sıcak ışık dizisi -->
      <path d="M 100 220 Q 640 310 1180 220" fill="none" stroke="${C}" stroke-width="3.5"/>
      <circle cx="240" cy="252" r="12" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="440" cy="274" r="12" fill="#F4A5AE" stroke="${C}" stroke-width="3"/>
      <circle cx="640" cy="282" r="12" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="840" cy="274" r="12" fill="#8CE2C4" stroke="${C}" stroke-width="3"/>
      <circle cx="1040" cy="252" r="12" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CARNIVAL_PACK35 = {
    CARNIVAL_RIDES_6,
    CARNIVAL_PROPS_6,
    CARNIVAL_PRIZES_2,
    CARNIVAL_SCENES_2,
    playCarouselCue,
    renderCarnivalRideSvg,
    renderCarnivalPropSvg,
    renderCarnivalPrizeSvg,
    renderCarnivalSceneSvg,
  };
}
