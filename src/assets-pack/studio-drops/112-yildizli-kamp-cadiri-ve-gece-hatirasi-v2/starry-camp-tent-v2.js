// Paket 112 — Yıldızlı Kamp Çadırı & Gece Hatırası UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 twilight camp scenes,
// 4 camp gear lanterns/charms, 4 night constellations, live starry meadow stage,
// WebAudio lullaby kalimba cue, TR/EN speech & downloadable 1200x800 Yıldızlı Kamp Hatıra Kartı (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const CAMP_SCENES_2 = [
  {
    id: 'twilight_firefly_camp',
    titleTr: 'Alacakaranlık Ateşböceği Kampı',
    titleEn: 'Twilight Firefly Camp',
    subtitleTr: 'Çadırını fenerle süsle, takımyıldızını seç ve 1200×800 Yıldızlı Kamp Hatıra Kartını indir!',
  },
  {
    id: 'starlit_meadow_night',
    titleTr: 'Yıldızlı Çayır Gecesi',
    titleEn: 'Starlit Meadow Night',
    subtitleTr: '60+ canlı odalık masal yolculuğunu yıldızların altında sıcacık bir hatıra kartıyla kutla.',
  },
];

export const CAMP_GEAR_4 = [
  {
    id: 'firefly_lantern',
    nameTr: 'Ateşböceği Feneri',
    nameEn: 'Firefly Lantern',
    color: '#F7D269',
    noteTr: 'Ateşböceği feneri kamp çadırının önünde bal rengi sıcak bir ışık yaktı!',
    noteEn: 'The firefly lantern lit a warm honey glow beside the camp tent!',
  },
  {
    id: 'crescent_banner',
    nameTr: 'Ay Dede Bayrağı',
    nameEn: 'Crescent Banner',
    color: '#A7C7E7',
    noteTr: 'Ay Dede bayrağı gece esintisinde çadır tepesinde neşeyle dalgalanıyor!',
    noteEn: 'The crescent moon banner flutters softly atop the cozy tent!',
  },
  {
    id: 'warm_cocoa',
    nameTr: 'Sıcak Kakao Fincanı',
    nameEn: 'Warm Cocoa Mug',
    color: '#E59C7A',
    noteTr: 'Sıcak kakao fincanından yükselen mis gibi koku kamp akşamını ısıttı!',
    noteEn: 'Warm cocoa steam makes the starlit meadow feel extra cozy!',
  },
  {
    id: 'mini_telescope',
    nameTr: 'Minik Teleskop',
    nameEn: 'Star Telescope',
    color: '#9BC8A4',
    noteTr: 'Minik teleskopla parlayan takımyıldızlarını yakından inceleyebilirsin!',
    noteEn: 'Peek through the mini telescope to spot sparkling constellations!',
  },
];

export const CAMP_CONSTELLATIONS_4 = [
  {
    id: 'little_bear',
    nameTr: 'Küçük Ayı',
    nameEn: 'Little Bear',
    color: '#FBE082',
    points: [
      [-46, 8],
      [-20, 4],
      [2, 12],
      [22, 22],
      [44, 14],
      [38, -10],
      [14, -4],
    ],
  },
  {
    id: 'kite_star',
    nameTr: 'Uçurtma Yıldızı',
    nameEn: 'Sky Kite Star',
    color: '#B5E2FA',
    points: [
      [0, -34],
      [28, -4],
      [0, 24],
      [-28, -4],
      [0, -34],
    ],
  },
  {
    id: 'shooting_star',
    nameTr: 'Kayan Yıldız',
    nameEn: 'Wishing Star',
    color: '#FBD2A5',
    points: [
      [-44, 22],
      [-14, 10],
      [14, -4],
      [42, -22],
    ],
  },
  {
    id: 'daisy_cluster',
    nameTr: 'Papatya Yıldızları',
    nameEn: 'Daisy Cluster',
    color: '#D5F0B8',
    points: [
      [0, -28],
      [26, -8],
      [16, 22],
      [-16, 22],
      [-26, -8],
      [0, -28],
    ],
  },
];

function drawCampGear(gearId, cx, cy, scale = 1) {
  const g = CAMP_GEAR_4.find((x) => x.id === gearId) || CAMP_GEAR_4[0];
  if (gearId === 'crescent_banner') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <line x1="-26" y1="34" x2="-26" y2="-34" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <polygon points="-26,-30 34,-12 -26,8" fill="${g.color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-4,-19 A10,10 0 1,0 6,-4 A7,7 0 1,1 -4,-19 Z" fill="#FBE082" stroke="${INK}" stroke-width="1.8"/>
    </g>`;
  }
  if (gearId === 'warm_cocoa') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <rect x="-24" y="-8" width="44" height="36" rx="10" fill="${g.color}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M20,0 C34,0 34,22 20,22" fill="none" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-10,-16 Q-14,-28 -6,-34 M6,-16 Q2,-28 10,-34" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  if (gearId === 'mini_telescope') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <line x1="0" y1="4" x2="-22" y2="34" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="0" y1="4" x2="22" y2="34" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <g transform="rotate(-24)">
        <rect x="-32" y="-12" width="64" height="20" rx="8" fill="${g.color}" stroke="${INK}" stroke-width="3"/>
        <rect x="24" y="-15" width="12" height="26" rx="4" fill="#F7D269" stroke="${INK}" stroke-width="2.6"/>
      </g>
    </g>`;
  }
  // firefly_lantern
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M-12,-28 Q0,-42 12,-28" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="-20" y="-26" width="40" height="10" rx="4" fill="#8C6245" stroke="${INK}" stroke-width="2.8"/>
    <rect x="-18" y="-16" width="36" height="40" rx="10" fill="${g.color}" stroke="${INK}" stroke-width="3"/>
    <circle cx="0" cy="4" r="10" fill="#FFFDF4" opacity="0.88"/>
    <rect x="-22" y="24" width="44" height="10" rx="4" fill="#8C6245" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawConstellation(constId, cx, cy, scale = 1) {
  const c = CAMP_CONSTELLATIONS_4.find((x) => x.id === constId) || CAMP_CONSTELLATIONS_4[0];
  const poly = c.points.map(([x, y]) => `${x},${y}`).join(' ');
  const dots = c.points
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="6" fill="${c.color}" stroke="${INK}" stroke-width="2"/>`,
    )
    .join('');
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polyline points="${poly}" fill="none" stroke="${c.color}" stroke-width="2.8" stroke-dasharray="6 5"/>
    ${dots}
  </g>`;
}

/**
 * Live 16:9 Starry Camp Tent Stage SVG
 * @param {{ gearId?: string, constellationId?: string, deepNight?: boolean, campsBuilt?: number, cardsDownloaded?: number }} [opts]
 */
export function renderStarryCampStageSvg(opts = {}) {
  const gearId = opts.gearId || CAMP_GEAR_4[0].id;
  const constId = opts.constellationId || CAMP_CONSTELLATIONS_4[0].id;
  const deepNight = Boolean(opts.deepNight);
  const campsBuilt = Number(opts.campsBuilt || 0);
  const cardsDownloaded = Number(opts.cardsDownloaded || 0);
  const cons = CAMP_CONSTELLATIONS_4.find((c) => c.id === constId) || CAMP_CONSTELLATIONS_4[0];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Yıldızlı Kamp Çadırı">
    <defs>
      ${paperFilterDef('p112_paper')}
      <linearGradient id="p112_night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${deepNight ? '#24314A' : '#324869'}"/>
        <stop offset="65%" stop-color="${deepNight ? '#35496B' : '#536D91'}"/>
        <stop offset="100%" stop-color="${deepNight ? '#495E7E' : '#7A8CA8'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p112_paper)">
      <rect width="1000" height="562" fill="url(#p112_night)"/>
      <!-- Crescent Moon & Soft Stars -->
      <path d="M148,96 A38,38 0 1,0 184,146 A28,28 0 1,1 148,96 Z" fill="#FBE082" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="290" cy="84" r="4" fill="#FFFDF4"/>
      <circle cx="430" cy="64" r="3.5" fill="#FBE082"/>
      <circle cx="840" cy="96" r="4.5" fill="#FFFDF4"/>
      <circle cx="904" cy="154" r="3.5" fill="#FBE082"/>
      <!-- Featured Constellation -->
      ${drawConstellation(constId, 680, 128, 1.38)}
      <!-- Pine Silhouette & Meadow Hill -->
      <polygon points="108,390 156,266 204,390" fill="#4C6D59" stroke="${INK}" stroke-width="3"/>
      <polygon points="810,396 864,258 918,396" fill="#4C6D59" stroke="${INK}" stroke-width="3"/>
      <path d="M0,404 Q320,352 640,394 T1000,374 L1000,562 L0,562 Z" fill="#638564" stroke="${INK}" stroke-width="3.6"/>
      <!-- Cozy Storybook A-Frame Tent -->
      <g transform="translate(470,352)">
        <polygon points="-168,84 0,-138 168,84" fill="#F4D8A8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="0,-138 168,84 90,84" fill="#E6BE82" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Warm Glowing Tent Entrance -->
        <polygon points="-64,84 0,-36 64,84" fill="#FBE295" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="0" cy="24" r="24" fill="#FFFDF2" opacity="0.65"/>
        <!-- Decorative Pennant String -->
        <path d="M-136,42 Q0,10 136,42" fill="none" stroke="${INK}" stroke-width="2.4"/>
        <polygon points="-80,26 -64,23 -72,40" fill="#F18B7A" stroke="${INK}" stroke-width="2"/>
        <polygon points="0,18 16,18 8,35" fill="#8BC4DE" stroke="${INK}" stroke-width="2"/>
        <polygon points="68,24 84,28 74,42" fill="#9AC798" stroke="${INK}" stroke-width="2"/>
      </g>
      <!-- Selected Camp Gear Accent -->
      ${drawCampGear(gearId, 720, 412, 1.15)}
      <!-- Fireflies -->
      <circle cx="256" cy="340" r="6" fill="#FBE082" opacity="0.9"/>
      <circle cx="670" cy="332" r="5.5" fill="#FBE082" opacity="0.9"/>
      <circle cx="770" cy="358" r="5" fill="#FFFDF2" opacity="0.85"/>
      <!-- Bottom Plaque -->
      <rect x="278" y="498" width="444" height="44" rx="14" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${cons.nameTr.toUpperCase()} · ${campsBuilt} KAMP · ${cardsDownloaded} HATIRA KARTI</text>
    </g>
  </svg>`;
}

/**
 * @param {string} gearId
 */
export function renderCampGearCardSvg(gearId) {
  const g = CAMP_GEAR_4.find((x) => x.id === gearId) || CAMP_GEAR_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${g.nameTr}">
    <defs>${paperFilterDef(`p112_gr_${g.id}_paper`)}</defs>
    <g filter="url(#p112_gr_${g.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${g.color}" opacity="0.24"/>
      ${drawCampGear(g.id, 120, 122, 1.75)}
    </g>
  </svg>`;
}

/**
 * @param {string} constId
 */
export function renderConstellationCardSvg(constId) {
  const c = CAMP_CONSTELLATIONS_4.find((x) => x.id === constId) || CAMP_CONSTELLATIONS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${c.nameTr}">
    <defs>${paperFilterDef(`p112_cn_${c.id}_paper`)}</defs>
    <g filter="url(#p112_cn_${c.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#324869" stroke="${INK}" stroke-width="4"/>
      ${drawConstellation(c.id, 120, 122, 1.6)}
    </g>
  </svg>`;
}

/**
 * Personalized 1200x800 Yıldızlı Kamp Hatıra Kartı (.svg) celebrating 60+ Live Rooms
 * @param {{ childName?: string, gearId?: string, constellationId?: string, totalStars?: number, dateLabel?: string }} [opts]
 */
export function buildStarryCampCardSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Yıldız Kâşifi').trim());
  const gear = CAMP_GEAR_4.find((g) => g.id === opts.gearId) || CAMP_GEAR_4[0];
  const cons = CAMP_CONSTELLATIONS_4.find((c) => c.id === opts.constellationId) || CAMP_CONSTELLATIONS_4[0];
  const totalStars = Number(opts.totalStars || 12);
  const dateLabel = escapeXml(opts.dateLabel || new Date().toLocaleDateString('tr-TR'));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Yıldızlı Kamp Hatıra Kartı">
    <defs>
      ${paperFilterDef('p112_card_paper')}
      <linearGradient id="p112_card_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#283A57"/>
        <stop offset="56%" stop-color="#435B80"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#p112_card_paper)">
      <rect width="1200" height="800" fill="#FFFDF7"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="none" stroke="${INK}" stroke-width="4.8"/>
      <rect x="56" y="56" width="1088" height="390" rx="26" fill="url(#p112_card_bg)" stroke="${INK}" stroke-width="3.6"/>
      <!-- Night Sky Banner Details -->
      <path d="M150,126 A34,34 0 1,0 182,170 A24,24 0 1,1 150,126 Z" fill="#FBE082" stroke="${INK}" stroke-width="2.6"/>
      ${drawConstellation(cons.id, 940, 174, 1.55)}
      <!-- Meadow & Cozy Tent -->
      <path d="M56,368 Q360,316 660,358 T1144,344 L1144,446 L56,446 Z" fill="#6D916D" stroke="${INK}" stroke-width="3.2"/>
      <g transform="translate(540,330)">
        <polygon points="-130,74 0,-112 130,74" fill="#F4D8A8" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <polygon points="-48,74 0,-28 48,74" fill="#FBE295" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      </g>
      ${drawCampGear(gear.id, 770, 356, 1.1)}
      <!-- Keepsake Typography Panel -->
      <text x="600" y="510" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="20" font-weight="800" fill="#6E5A4B" letter-spacing="2">BOYA · DUY · SÖYLE · SEZON 2 · 60+ CANLI ODA DÖNÜM NOKTASI</text>
      <text x="600" y="566" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="44" font-weight="900" fill="${INK}">Yıldızlı Kamp Hatıra Kartı</text>
      <rect x="310" y="590" width="580" height="58" rx="18" fill="#F6E8CC" stroke="${INK}" stroke-width="3.2"/>
      <text x="600" y="629" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="30" font-weight="900" fill="${INK}">${childName}</text>
      <text x="600" y="692" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="22" font-weight="800" fill="${INK}">Takımyıldızı: ${escapeXml(cons.nameTr)} · Kamp Süsü: ${escapeXml(gear.nameTr)}</text>
      <text x="600" y="732" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="19" font-weight="700" fill="#6B584A">Toplam Yıldız: ${totalStars} · Tarih: ${dateLabel}</text>
    </g>
  </svg>`;
}

/**
 * Soft lullaby kalimba cue
 * @param {boolean} [soundOn]
 */
export function playStarryCampCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [329.63, 440.0, 523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.11;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.48);
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * TR/EN starry camp narration
 * @param {string} gearId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakStarryCampLine(gearId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const g = CAMP_GEAR_4.find((x) => x.id === gearId) || CAMP_GEAR_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? g.noteEn : g.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.9;
    u.pitch = 1.03;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack112Bundle() {
  return {
    packId: 112,
    slug: '112-yildizli-kamp-cadiri-ve-gece-hatirasi-v2',
    titleTr: 'Yıldızlı Kamp Çadırı & Gece Hatırası UI Seti v2',
    assets: [
      { filename: 'scene_01_twilight_firefly_camp.svg', svg: renderStarryCampStageSvg({ gearId: 'firefly_lantern', constellationId: 'little_bear', deepNight: false, campsBuilt: 3, cardsDownloaded: 1 }) },
      { filename: 'scene_02_starlit_meadow_night.svg', svg: renderStarryCampStageSvg({ gearId: 'mini_telescope', constellationId: 'shooting_star', deepNight: true, campsBuilt: 6, cardsDownloaded: 2 }) },
      ...CAMP_GEAR_4.map((g, i) => ({ filename: `gear_0${i + 1}_${g.id}.svg`, svg: renderCampGearCardSvg(g.id) })),
      ...CAMP_CONSTELLATIONS_4.map((c, i) => ({ filename: `constellation_0${i + 1}_${c.id}.svg`, svg: renderConstellationCardSvg(c.id) })),
    ],
  };
}
