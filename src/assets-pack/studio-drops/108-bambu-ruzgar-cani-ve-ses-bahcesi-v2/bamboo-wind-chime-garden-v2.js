// Paket 108 — Bambu Rüzgâr Çanı & Ses Bahçesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 bamboo wind chime garden scenes,
// 4 chime materials, 4 wind catcher tags, live swaying pentatonic wind chime stage, WebAudio chime synthesizer & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const WIND_CHIME_SCENES_2 = [
  {
    id: 'sunny_bamboo_courtyard',
    titleTr: 'Güneşli Bambu Rüzgâr Çanı Bahçesi',
    titleEn: 'Sunny Bamboo Wind Chime Garden',
    subtitleTr: 'Çan borularına tek tek dokun ya da sakin bir esinti gönderip rüzgâr melodisini dinle!',
  },
  {
    id: 'golden_sunset_breeze',
    titleTr: 'Altın Gün Batımı Ses Köşesi',
    titleEn: 'Golden Sunset Sound Corner',
    subtitleTr: 'Akşam melteminde sallanan bambu çanları bahçeye huzurlu notalar fısıldıyor.',
  },
];

export const CHIME_MATERIALS_4 = [
  {
    id: 'golden_bamboo',
    nameTr: 'Altın Bambu',
    nameEn: 'Golden Bamboo',
    tubeFill: '#E5C67E',
    tubeShade: '#CCA656',
    topFill: '#B68952',
    noteTr: 'Altın bambu borular esintiyle yumuşacık bir orman melodisi çaldı!',
    noteEn: 'Golden bamboo tubes played a warm forest breeze melody!',
  },
  {
    id: 'pastel_ceramic',
    nameTr: 'Pastel Seramik',
    nameEn: 'Pastel Ceramic',
    tubeFill: '#A7D0E4',
    tubeShade: '#7FB2CC',
    topFill: '#F2B8B0',
    noteTr: 'Pastel seramik çanlar gökyüzü gibi berrak ve sakin çınladı!',
    noteEn: 'Pastel ceramic chimes rang clear and calm like the morning sky!',
  },
  {
    id: 'sea_shell',
    nameTr: 'Sedef Deniz Kabuğu',
    nameEn: 'Pearl Seashell',
    tubeFill: '#F7D6DE',
    tubeShade: '#E6AEBD',
    topFill: '#E7C58B',
    noteTr: 'Deniz kabuğu çanları kıyının ılık meltemini bahçeye taşıdı!',
    noteEn: 'Seashell chimes brought a soft seaside breeze into our garden!',
  },
  {
    id: 'wood_star',
    nameTr: 'Yıldızlı Ahşap',
    nameEn: 'Starry Wood',
    tubeFill: '#B9D6B0',
    tubeShade: '#8FB585',
    topFill: '#D49A64',
    noteTr: 'Yıldızlı ahşap çanlar ksilofon gibi neşeli notalar söyledi!',
    noteEn: 'Starry wooden chimes sang cheerful xylophone notes in the wind!',
  },
];

export const WIND_TAGS_4 = [
  { id: 'paper_crane', nameTr: 'Kâğıt Turna', nameEn: 'Paper Crane', fill: '#FFF4DA' },
  { id: 'green_leaf', nameTr: 'Yeşil Yaprak', nameEn: 'Green Leaf', fill: '#A7D39C' },
  { id: 'cloud_heart', nameTr: 'Bulut Kalp', nameEn: 'Cloud Heart', fill: '#F4B8C4' },
  { id: 'sun_ribbon', nameTr: 'Güneş Kurdelesi', nameEn: 'Sun Ribbon', fill: '#F7D57E' },
];

export const CHIME_TUBES_4 = [
  { idx: 0, labelTr: 'Do', freq: 523.25, height: 158 },
  { idx: 1, labelTr: 'Re', freq: 587.33, height: 140 },
  { idx: 2, labelTr: 'Mi', freq: 659.25, height: 124 },
  { idx: 3, labelTr: 'Sol', freq: 783.99, height: 106 },
];

function drawWindTag(tagId, cx, cy, scale = 1) {
  const tg = WIND_TAGS_4.find((t) => t.id === tagId) || WIND_TAGS_4[0];
  let glyph = '';
  if (tagId === 'green_leaf') {
    glyph = `<path d="M0,-30 C24,-12 24,18 0,34 C-24,18 -24,-12 0,-30 Z" fill="${tg.fill}" stroke="${INK}" stroke-width="3"/>
      <line x1="0" y1="-22" x2="0" y2="30" stroke="${INK}" stroke-width="2.2"/>`;
  } else if (tagId === 'cloud_heart') {
    glyph = `<path d="M0,28 C-30,8 -32,-18 -14,-24 C-4,-27 0,-18 0,-12 C0,-18 4,-27 14,-24 C32,-18 30,8 0,28 Z" fill="${tg.fill}" stroke="${INK}" stroke-width="3"/>`;
  } else if (tagId === 'sun_ribbon') {
    glyph = `<circle cx="0" cy="-4" r="22" fill="${tg.fill}" stroke="${INK}" stroke-width="3"/>
      <path d="M-10,16 L-16,44 L0,36 L16,44 L10,16" fill="#F29E8E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else {
    glyph = `<polygon points="0,-28 28,4 0,16 -28,4" fill="${tg.fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="0,4 16,32 0,22 -16,32" fill="#F6D585" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${glyph}</g>`;
}

/**
 * Live 16:9 Bamboo Wind Chime Garden Stage SVG
 * @param {{ materialId?: string, tagId?: string, activeTube?: number, swayDeg?: number, sunset?: boolean, playedCount?: number }} [opts]
 */
export function renderWindChimeStageSvg(opts = {}) {
  const mat = CHIME_MATERIALS_4.find((m) => m.id === opts.materialId) || CHIME_MATERIALS_4[0];
  const tagId = opts.tagId || 'green_leaf';
  const activeTube = typeof opts.activeTube === 'number' ? opts.activeTube : -1;
  const swayDeg = Number(opts.swayDeg || 0);
  const sunset = Boolean(opts.sunset);
  const playedCount = Number(opts.playedCount || 0);

  const skyTop = sunset ? '#F3B88C' : '#D9F0E6';
  const skyBot = sunset ? '#FCE6B8' : '#FFF8E8';

  const tubesMarkup = CHIME_TUBES_4.map((t, i) => {
    const x = -96 + i * 64;
    const isHit = activeTube === i;
    const tilt = swayDeg + (isHit ? (i % 2 === 0 ? -7 : 7) : 0);
    return `<g transform="translate(${x},0) rotate(${tilt})">
      <line x1="0" y1="0" x2="0" y2="34" stroke="${INK}" stroke-width="2.6"/>
      <rect x="-15" y="34" width="30" height="${t.height}" rx="12" fill="${isHit ? '#FFF5C4' : mat.tubeFill}" stroke="${INK}" stroke-width="3.4"/>
      <line x1="-14" y1="${34 + t.height * 0.48}" x2="14" y2="${34 + t.height * 0.48}" stroke="${mat.tubeShade}" stroke-width="4"/>
      <text x="0" y="${34 + t.height - 14}" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="14" font-weight="800" fill="${INK}">${t.labelTr}</text>
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Bambu Rüzgâr Çanı Sahnesi">
    <defs>
      ${paperFilterDef('p108_paper')}
      <linearGradient id="p108_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p108_paper)">
      <rect width="1000" height="562" fill="url(#p108_sky)"/>
      <circle cx="836" cy="108" r="46" fill="${sunset ? '#F5A66E' : '#FBE082'}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Bamboo Stalks on Left & Right -->
      <rect x="64" y="40" width="24" height="522" rx="10" fill="#8DBB82" stroke="${INK}" stroke-width="3.4"/>
      <rect x="104" y="90" width="20" height="472" rx="9" fill="#A8CE9A" stroke="${INK}" stroke-width="3.2"/>
      <rect x="896" y="54" width="24" height="508" rx="10" fill="#8DBB82" stroke="${INK}" stroke-width="3.4"/>
      <!-- Garden Hill -->
      <path d="M0,458 Q280,418 520,446 T1000,438 L1000,562 L0,562 Z" fill="#A9CFA0" stroke="${INK}" stroke-width="3.4"/>
      <!-- Horizontal Wooden Pergola Beam -->
      <rect x="180" y="52" width="640" height="28" rx="12" fill="#C48F59" stroke="${INK}" stroke-width="3.8"/>
      <!-- Hanging Wind Chime Assembly -->
      <g transform="translate(500,80)">
        <line x1="0" y1="0" x2="0" y2="44" stroke="${INK}" stroke-width="3.4"/>
        <ellipse cx="0" cy="54" rx="134" ry="22" fill="${mat.topFill}" stroke="${INK}" stroke-width="3.8"/>
        <g transform="translate(0,68)">
          ${tubesMarkup}
          <!-- Center Striker & Wind Catcher Tag -->
          <g transform="rotate(${swayDeg * 1.4})">
            <line x1="0" y1="0" x2="0" y2="194" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="0" cy="112" r="14" fill="#E8B872" stroke="${INK}" stroke-width="3"/>
            ${drawWindTag(tagId, 0, 224, 1.08)}
          </g>
        </g>
      </g>
      <!-- Soft Breeze Ribbons -->
      <path d="M210,238 Q266,222 314,238" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.78"/>
      <path d="M686,274 Q746,258 798,274" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.78"/>
      <!-- Quiet Counter Plaque -->
      <rect x="352" y="486" width="296" height="48" rx="15" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <text x="500" y="516" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${mat.nameTr.toUpperCase()} · ${playedCount} MELODİ</text>
    </g>
  </svg>`;
}

/**
 * @param {string} materialId
 */
export function renderChimeMaterialCardSvg(materialId) {
  const mat = CHIME_MATERIALS_4.find((m) => m.id === materialId) || CHIME_MATERIALS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${mat.nameTr}">
    <defs>${paperFilterDef(`p108_m_${mat.id}_paper`)}</defs>
    <g filter="url(#p108_m_${mat.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="120" cy="54" rx="68" ry="14" fill="${mat.topFill}" stroke="${INK}" stroke-width="3.4"/>
      <rect x="68" y="72" width="24" height="114" rx="10" fill="${mat.tubeFill}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="108" y="72" width="24" height="96" rx="10" fill="${mat.tubeFill}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="148" y="72" width="24" height="78" rx="10" fill="${mat.tubeFill}" stroke="${INK}" stroke-width="3.2"/>
    </g>
  </svg>`;
}

/**
 * @param {string} tagId
 */
export function renderWindTagCardSvg(tagId) {
  const tg = WIND_TAGS_4.find((t) => t.id === tagId) || WIND_TAGS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${tg.nameTr}">
    <defs>${paperFilterDef(`p108_t_${tg.id}_paper`)}</defs>
    <g filter="url(#p108_t_${tg.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <line x1="120" y1="30" x2="120" y2="86" stroke="${INK}" stroke-width="3"/>
      ${drawWindTag(tg.id, 120, 126, 1.55)}
    </g>
  </svg>`;
}

/**
 * Play a single chime tube or full 4-note gentle breeze arpeggio
 * @param {number} [tubeIdx] - 0..3 for single tube, or -1 for full breeze arpeggio
 * @param {boolean} [soundOn]
 */
export function playWindChimeCue(tubeIdx = -1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const list = tubeIdx >= 0 && tubeIdx < CHIME_TUBES_4.length ? [CHIME_TUBES_4[tubeIdx].freq] : CHIME_TUBES_4.map((t) => t.freq);
    list.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.13;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.58);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN wind chime narration
 * @param {string} materialId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakWindChimeLine(materialId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const mat = CHIME_MATERIALS_4.find((m) => m.id === materialId) || CHIME_MATERIALS_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? mat.noteEn : mat.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack108Bundle() {
  return {
    packId: 108,
    slug: '108-bambu-ruzgar-cani-ve-ses-bahcesi-v2',
    titleTr: 'Bambu Rüzgâr Çanı & Ses Bahçesi UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_bamboo_courtyard.svg', svg: renderWindChimeStageSvg({ materialId: 'golden_bamboo', tagId: 'green_leaf', activeTube: 1, swayDeg: 4, sunset: false, playedCount: 5 }) },
      { filename: 'scene_02_golden_sunset_breeze.svg', svg: renderWindChimeStageSvg({ materialId: 'pastel_ceramic', tagId: 'paper_crane', activeTube: 2, swayDeg: -5, sunset: true, playedCount: 8 }) },
      ...CHIME_MATERIALS_4.map((m, i) => ({ filename: `chime_0${i + 1}_${m.id}.svg`, svg: renderChimeMaterialCardSvg(m.id) })),
      ...WIND_TAGS_4.map((t, i) => ({ filename: `tag_0${i + 1}_${t.id}.svg`, svg: renderWindTagCardSvg(t.id) })),
    ],
  };
}
