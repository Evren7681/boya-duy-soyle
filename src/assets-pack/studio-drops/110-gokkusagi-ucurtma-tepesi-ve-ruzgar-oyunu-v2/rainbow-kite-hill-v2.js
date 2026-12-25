// Paket 110 — Gökkuşağı Uçurtma Tepesi & Rüzgâr Oyunu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 hilltop breeze scenes,
// 4 storybook kite designs, 4 tail ribbon charms, 3 wind breeze levels,
// live soaring kite stage, WebAudio wind-chime flutter & TR/EN speech narration.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const KITE_SCENES_2 = [
  {
    id: 'sunny_kite_hill',
    titleTr: 'Güneşli Uçurtma Tepesi',
    titleEn: 'Sunny Rainbow Kite Hill',
    subtitleTr: 'Uçurtmanı ve kuyruk süsünü seç, rüzgârla gökyüzünde dans etsin!',
  },
  {
    id: 'golden_breeze_meadow',
    titleTr: 'Altın Meltem Çayırı',
    titleEn: 'Golden Breeze Meadow',
    subtitleTr: 'Akşamüstü rüzgârında rengârenk kurdeleler bulutlara selam verir.',
  },
];

export const KITE_DESIGNS_4 = [
  {
    id: 'diamond_rainbow',
    nameTr: 'Elmas Gökkuşağı',
    nameEn: 'Rainbow Diamond',
    c1: '#F18B7A',
    c2: '#F6CA6E',
    c3: '#87C6A8',
    c4: '#7EB7DC',
    noteTr: 'Elmas gökkuşağı uçurtması dört parlak rengiyle bulutlara yükseldi!',
    noteEn: 'The rainbow diamond kite soared into the clouds with four cheerful colors!',
  },
  {
    id: 'butterfly_wing',
    nameTr: 'Kelebek Kanat',
    nameEn: 'Butterfly Wing',
    c1: '#F2A3B3',
    c2: '#F7D77B',
    c3: '#A9C8E8',
    c4: '#D5B2E3',
    noteTr: 'Kelebek kanatlı uçurtma ılık meltemde süzülerek kanat çırpıyor!',
    noteEn: 'The butterfly wing kite glides gently on the warm hilltop breeze!',
  },
  {
    id: 'koi_fish',
    nameTr: 'Balık Kuyruk',
    nameEn: 'Sky Fish Kite',
    c1: '#72B7D9',
    c2: '#F5B567',
    c3: '#9AD2B6',
    c4: '#F3947E',
    noteTr: 'Gökyüzü balığı uçurtması rüzgâr dalgalarında yüzüyormuş gibi süzülüyor!',
    noteEn: 'The sky fish kite swims happily through the soft wind currents!',
  },
  {
    id: 'star_tail',
    nameTr: 'Yıldız Kuyruklu',
    nameEn: 'Star Tail Kite',
    c1: '#F4CE65',
    c2: '#92B9E6',
    c3: '#F29C85',
    c4: '#A6D1A0',
    noteTr: 'Yıldız uçurtması güneş ışığını yakalayıp tepede neşeyle dönüyor!',
    noteEn: 'The star tail kite catches the sunshine and twirls above the hill!',
  },
];

export const KITE_CHARMS_4 = [
  { id: 'tassel_bow', nameTr: 'Renkli Püskül', nameEn: 'Ribbon Bow', color: '#E8846B' },
  { id: 'daisy_ribbon', nameTr: 'Papatya Süsü', nameEn: 'Daisy Charm', color: '#F4D372' },
  { id: 'cloud_puff', nameTr: 'Pamuk Bulut', nameEn: 'Cloud Puff', color: '#A4CDE3' },
  { id: 'mini_bell', nameTr: 'Minik Çan', nameEn: 'Tiny Wind Bell', color: '#9AC798' },
];

export const KITE_WINDS_3 = [
  { id: 'gentle_breeze', nameTr: 'Hafif Esinti', nameEn: 'Gentle Breeze', level: 1, liftY: 228, tilt: -6 },
  { id: 'cheerful_gust', nameTr: 'Neşeli Meltem', nameEn: 'Cheerful Gust', level: 2, liftY: 168, tilt: -14 },
  { id: 'high_wind', nameTr: 'Yüksek Rüzgâr', nameEn: 'High Sky Wind', level: 3, liftY: 122, tilt: -22 },
];

function drawKiteBody(kiteId, cx, cy, scale = 1, rot = 0) {
  const kt = KITE_DESIGNS_4.find((k) => k.id === kiteId) || KITE_DESIGNS_4[0];
  let shape = '';
  if (kiteId === 'butterfly_wing') {
    shape = `
      <path d="M0,-6 C-34,-54 -72,-32 -54,4 C-46,20 -18,18 0,6 Z" fill="${kt.c1}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,-6 C34,-54 72,-32 54,4 C46,20 18,18 0,6 Z" fill="${kt.c2}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,6 C-38,14 -52,48 -24,52 C-8,54 -2,32 0,18 Z" fill="${kt.c3}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,6 C38,14 52,48 24,52 C8,54 2,32 0,18 Z" fill="${kt.c4}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <ellipse cx="0" cy="4" rx="7" ry="26" fill="#FFF8E8" stroke="${INK}" stroke-width="3"/>
    `;
  } else if (kiteId === 'koi_fish') {
    shape = `
      <path d="M-56,0 C-36,-42 22,-42 56,-6 C38,0 38,8 56,16 C20,44 -36,40 -56,0 Z" fill="${kt.c1}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-16,-30 C-4,-10 -4,10 -16,30" fill="none" stroke="${INK}" stroke-width="2.6"/>
      <path d="M12,-28 C22,-8 22,12 12,28" fill="none" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-30" cy="-6" r="8" fill="#FFFDF7" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-31" cy="-6" r="3.5" fill="${INK}"/>
      <path d="M46,-6 L70,-22 L62,4 L70,28 L46,14 Z" fill="${kt.c2}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    `;
  } else if (kiteId === 'star_tail') {
    shape = `
      <polygon points="0,-60 17,-18 62,-16 26,12 38,56 0,30 -38,56 -26,12 -62,-16 -17,-18" fill="${kt.c1}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="18" fill="${kt.c2}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="0" r="8" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else {
    // diamond_rainbow
    shape = `
      <polygon points="0,-62 48,-4 0,0" fill="${kt.c1}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,-62 -48,-4 0,0" fill="${kt.c2}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,66 48,-4 0,0" fill="${kt.c3}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,66 -48,-4 0,0" fill="${kt.c4}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="-62" x2="0" y2="66" stroke="${INK}" stroke-width="2.6"/>
      <line x1="-48" y1="-4" x2="48" y2="-4" stroke="${INK}" stroke-width="2.6"/>
    `;
  }
  return `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${scale})">${shape}</g>`;
}

function drawKiteCharm(charmId, cx, cy, scale = 1) {
  const ch = KITE_CHARMS_4.find((c) => c.id === charmId) || KITE_CHARMS_4[0];
  if (charmId === 'daisy_ribbon') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="-14" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="14" cy="0" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="14" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-14" cy="0" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="9" fill="${ch.color}" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  if (charmId === 'cloud_puff') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-20,10 C-28,10 -30,-4 -18,-6 C-16,-20 4,-22 12,-10 C26,-10 30,10 16,10 Z" fill="#FFFDF7" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="0" cy="2" r="5" fill="${ch.color}"/>
    </g>`;
  }
  if (charmId === 'mini_bell') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-16,12 C-16,-14 16,-14 16,12 Z" fill="${ch.color}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="0" cy="15" r="5.5" fill="#F4CE65" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  // tassel_bow
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="0,0 -22,-13 -22,13" fill="${ch.color}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="0,0 22,-13 22,13" fill="${ch.color}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="6" fill="#FFF8E8" stroke="${INK}" stroke-width="2.4"/>
  </g>`;
}

/**
 * Live 16:9 Rainbow Kite Hill Stage SVG
 * @param {{ kiteId?: string, charmId?: string, windId?: string, sunset?: boolean, flownCount?: number }} [opts]
 */
export function renderKiteHillStageSvg(opts = {}) {
  const kiteId = opts.kiteId || KITE_DESIGNS_4[0].id;
  const charmId = opts.charmId || KITE_CHARMS_4[0].id;
  const wind = KITE_WINDS_3.find((w) => w.id === opts.windId) || KITE_WINDS_3[1];
  const sunset = Boolean(opts.sunset);
  const flownCount = Number(opts.flownCount || 0);

  const kiteX = 590 + wind.level * 26;
  const kiteY = wind.liftY;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Gökkuşağı Uçurtma Tepesi">
    <defs>
      ${paperFilterDef('p110_paper')}
      <linearGradient id="p110_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sunset ? '#F5C49F' : '#C9E6F7'}"/>
        <stop offset="65%" stop-color="${sunset ? '#FCE4C2' : '#EEF8FD'}"/>
        <stop offset="100%" stop-color="${sunset ? '#FBEFD9' : '#FAF6EC'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p110_paper)">
      <rect width="1000" height="562" fill="url(#p110_sky)"/>
      <!-- Sun & Soft Clouds -->
      <circle cx="${sunset ? 820 : 168}" cy="${sunset ? 132 : 108}" r="48" fill="${sunset ? '#F6B86C' : '#FAE084'}" stroke="${INK}" stroke-width="3.2"/>
      <g opacity="0.92">
        <path d="M130,185 C112,185 110,162 128,158 C134,136 168,134 178,152 C202,150 208,185 186,185 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
        <path d="M740,126 C722,126 720,104 738,100 C744,78 780,76 792,94 C818,92 824,126 802,126 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
      </g>
      <!-- Gentle Wind Lines -->
      <g stroke="${sunset ? '#D98E5C' : '#7EB5D6'}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.65">
        <path d="M210,134 Q290,118 360,134 T460,126"/>
        <path d="M140,224 Q220,210 296,226"/>
        ${wind.level >= 2 ? '<path d="M720,214 Q796,198 876,214"/>' : ''}
        ${wind.level >= 3 ? '<path d="M350,82 Q445,64 530,84"/>' : ''}
      </g>
      <!-- Rolling Green Hills -->
      <path d="M0,418 Q260,336 530,398 T1000,378 L1000,562 L0,562 Z" fill="${sunset ? '#B7C78E' : '#B7D9A4'}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M0,468 Q340,392 670,456 T1000,432 L1000,562 L0,562 Z" fill="${sunset ? '#99B277' : '#96C586'}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Wooden Kite Spool on Hilltop -->
      <g transform="translate(226,456)">
        <rect x="-36" y="-20" width="72" height="40" rx="12" fill="#D9A874" stroke="${INK}" stroke-width="3.2"/>
        <line x1="-18" y1="-20" x2="-18" y2="20" stroke="${INK}" stroke-width="2.6"/>
        <line x1="18" y1="-20" x2="18" y2="20" stroke="${INK}" stroke-width="2.6"/>
        <line x1="-18" y1="-6" x2="18" y2="-6" stroke="#FFFDF7" stroke-width="3.2"/>
        <line x1="-18" y1="6" x2="18" y2="6" stroke="#FFFDF7" stroke-width="3.2"/>
      </g>
      <!-- Kite String -->
      <path d="M236,438 Q390,340 ${kiteX},${kiteY + 12}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-dasharray="6 5"/>
      <!-- Flowing Ribbon Tail & Charms -->
      <path d="M${kiteX},${kiteY + 54} Q${kiteX - 38},${kiteY + 114} ${kiteX + 18},${kiteY + 168} T${kiteX - 18},${kiteY + 244}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      ${drawKiteCharm(charmId, kiteX - 14, kiteY + 106, 0.78)}
      ${drawKiteCharm(charmId, kiteX + 12, kiteY + 166, 0.74)}
      ${drawKiteCharm(charmId, kiteX - 10, kiteY + 224, 0.7)}
      <!-- Main Soaring Kite -->
      ${drawKiteBody(kiteId, kiteX, kiteY, 1.08, wind.tilt)}
      <!-- Wildflowers on Meadow -->
      <circle cx="118" cy="496" r="7" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="118" cy="496" r="3" fill="#F4CE65"/>
      <circle cx="852" cy="482" r="7" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="852" cy="482" r="3" fill="#F18B7A"/>
      <!-- Bottom Ribbon Plaque -->
      <rect x="330" y="498" width="340" height="44" rx="14" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${wind.nameTr.toUpperCase()} · ${flownCount} UÇUŞ</text>
    </g>
  </svg>`;
}

/**
 * @param {string} kiteId
 */
export function renderKiteCardSvg(kiteId) {
  const kt = KITE_DESIGNS_4.find((k) => k.id === kiteId) || KITE_DESIGNS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${kt.nameTr}">
    <defs>${paperFilterDef(`p110_kt_${kt.id}_paper`)}</defs>
    <g filter="url(#p110_kt_${kt.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="78" fill="${kt.c1}" opacity="0.18"/>
      ${drawKiteBody(kt.id, 120, 120, 1.15, -10)}
    </g>
  </svg>`;
}

/**
 * @param {string} charmId
 */
export function renderKiteCharmCardSvg(charmId) {
  const ch = KITE_CHARMS_4.find((c) => c.id === charmId) || KITE_CHARMS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${ch.nameTr}">
    <defs>${paperFilterDef(`p110_ch_${ch.id}_paper`)}</defs>
    <g filter="url(#p110_ch_${ch.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="72" fill="${ch.color}" opacity="0.2"/>
      ${drawKiteCharm(ch.id, 120, 120, 2.2)}
    </g>
  </svg>`;
}

/**
 * Soft breeze chime audio cue
 * @param {number} [windLevel]
 * @param {boolean} [soundOn]
 */
export function playKiteBreezeCue(windLevel = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const base = windLevel === 3 ? 587.33 : windLevel === 2 ? 523.25 : 440;
    [base, base * 1.25, base * 1.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.09, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * TR/EN kite narration
 * @param {string} kiteId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakKiteLine(kiteId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const kt = KITE_DESIGNS_4.find((k) => k.id === kiteId) || KITE_DESIGNS_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? kt.noteEn : kt.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.94;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack110Bundle() {
  return {
    packId: 110,
    slug: '110-gokkusagi-ucurtma-tepesi-ve-ruzgar-oyunu-v2',
    titleTr: 'Gökkuşağı Uçurtma Tepesi & Rüzgâr Oyunu UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_kite_hill.svg', svg: renderKiteHillStageSvg({ kiteId: 'diamond_rainbow', charmId: 'tassel_bow', windId: 'cheerful_gust', sunset: false, flownCount: 3 }) },
      { filename: 'scene_02_golden_breeze_meadow.svg', svg: renderKiteHillStageSvg({ kiteId: 'butterfly_wing', charmId: 'daisy_ribbon', windId: 'high_wind', sunset: true, flownCount: 6 }) },
      ...KITE_DESIGNS_4.map((k, i) => ({ filename: `kite_0${i + 1}_${k.id}.svg`, svg: renderKiteCardSvg(k.id) })),
      ...KITE_CHARMS_4.map((c, i) => ({ filename: `charm_0${i + 1}_${c.id}.svg`, svg: renderKiteCharmCardSvg(c.id) })),
    ],
  };
}
