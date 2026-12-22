// Paket 107 — Şelale & Ahşap Su Çarkı Bahçesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 waterwheel garden scenes,
// 4 wooden waterwheel designs, 4 brook & flow cards, live rotating 30-deg waterwheel stage, WebAudio brook marimba & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const WATERWHEEL_SCENES_2 = [
  {
    id: 'sunny_brook_waterwheel',
    titleTr: 'Güneşli Şelale & Su Çarkı Bahçesi',
    titleEn: 'Sunny Waterfall & Waterwheel Garden',
    subtitleTr: 'Su akışını seç, ahşap çarkı döndür ve berrak derenin sakin şarkısını dinle!',
  },
  {
    id: 'misty_lantern_creek',
    titleTr: 'Akşam Fenerli Nilüfer Deresi',
    titleEn: 'Evening Lantern Lily Creek',
    subtitleTr: 'Yumuşak akşam ışığında su damlacıkları çarkın kepçelerinde parıldıyor.',
  },
];

export const WATERWHEEL_STYLES_4 = [
  {
    id: 'oak_wheel',
    nameTr: 'Sıcak Meşe Çarkı',
    nameEn: 'Warm Oak Wheel',
    rim: '#C88D55',
    paddle: '#E6B982',
    hub: '#F3D27A',
    noteTr: 'Sıcak meşe çarkı berrak suyun gücüyle usulca dönüyor!',
    noteEn: 'The warm oak waterwheel turns gently with clear brook energy!',
  },
  {
    id: 'blossom_wheel',
    nameTr: 'Çiçekli Bahar Çarkı',
    nameEn: 'Blossom Spring Wheel',
    rim: '#D98692',
    paddle: '#F6C5CE',
    hub: '#FCE18D',
    noteTr: 'Pembe bahar çiçekli çark dereye neşeli damlacıklar serpiyor!',
    noteEn: 'The spring blossom wheel splashes gentle sparkles across the stream!',
  },
  {
    id: 'moss_mill',
    nameTr: 'Yosunlu Orman Değirmeni',
    nameEn: 'Mossy Forest Mill',
    rim: '#7AA37D',
    paddle: '#B7D7B2',
    hub: '#E9C679',
    noteTr: 'Yosunlu orman çarkı temiz suyla doğaya dost bir güç üretiyor.',
    noteEn: 'The mossy forest wheel creates clean, nature-friendly motion.',
  },
  {
    id: 'rainbow_bucket',
    nameTr: 'Gökkuşağı Kepçe Çarkı',
    nameEn: 'Rainbow Bucket Wheel',
    rim: '#6D9DC5',
    paddle: '#F2CC6B',
    hub: '#F29A8C',
    noteTr: 'Renkli kepçeler suyu gökyüzüne kaldırıp şelale gibi bırakıyor!',
    noteEn: 'Colorful buckets lift the brook water and pour a playful cascade!',
  },
];

export const WATER_FLOWS_4 = [
  {
    id: 'gentle_droplet',
    level: 1,
    nameTr: 'Sakin Damlacık',
    nameEn: 'Gentle Droplet',
    streamWidth: 32,
    accent: '#9ED2E6',
    freq: 440,
  },
  {
    id: 'clear_brook',
    level: 2,
    nameTr: 'Berrak Dere',
    nameEn: 'Clear Brook',
    streamWidth: 48,
    accent: '#78BAD8',
    freq: 523.25,
  },
  {
    id: 'joyful_cascade',
    level: 3,
    nameTr: 'Neşeli Şelale',
    nameEn: 'Joyful Cascade',
    streamWidth: 66,
    accent: '#549EC6',
    freq: 659.25,
  },
  {
    id: 'lily_pebble',
    level: 2,
    nameTr: 'Nilüfer & Çakıl',
    nameEn: 'Lily & River Pebbles',
    streamWidth: 50,
    accent: '#84B889',
    freq: 587.33,
  },
];

function drawWaterwheel(styleId, cx, cy, angleDeg = 0, scale = 1) {
  const st = WATERWHEEL_STYLES_4.find((w) => w.id === styleId) || WATERWHEEL_STYLES_4[0];
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315]
    .map(
      (deg) => `<g transform="rotate(${deg})">
        <rect x="-7" y="-114" width="14" height="114" rx="5" fill="${st.rim}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="-22" y="-134" width="44" height="24" rx="9" fill="${st.paddle}" stroke="${INK}" stroke-width="3"/>
      </g>`,
    )
    .join('');

  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <g transform="rotate(${angleDeg})">
      ${spokes}
      <circle cx="0" cy="0" r="96" fill="none" stroke="${st.rim}" stroke-width="18"/>
      <circle cx="0" cy="0" r="105" fill="none" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="0" cy="0" r="87" fill="none" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="0" cy="0" r="26" fill="${st.hub}" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="0" cy="0" r="9" fill="#FFF8E8" stroke="${INK}" stroke-width="2.4"/>
    </g>
  </g>`;
}

/**
 * Live 16:9 Waterfall & Waterwheel Garden Stage SVG
 * @param {{ wheelStyleId?: string, flowId?: string, angleDeg?: number, evening?: boolean, spunCount?: number }} [opts]
 */
export function renderWaterwheelStageSvg(opts = {}) {
  const wheelStyleId = opts.wheelStyleId || 'oak_wheel';
  const flow = WATER_FLOWS_4.find((f) => f.id === opts.flowId) || WATER_FLOWS_4[1];
  const angleDeg = Number(opts.angleDeg || 0);
  const evening = Boolean(opts.evening);
  const spunCount = Number(opts.spunCount || 0);

  const skyTop = evening ? '#3A4A6B' : '#D9EFFC';
  const skyBot = evening ? '#6D7FA1' : '#FFF7E4';
  const hillBack = evening ? '#5B7C65' : '#A9CF9E';
  const hillFront = evening ? '#4A6B56' : '#8FBF86';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Şelale ve Ahşap Su Çarkı Bahçesi Sahnesi">
    <defs>
      ${paperFilterDef('p107_paper')}
      <linearGradient id="p107_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p107_paper)">
      <rect width="1000" height="562" fill="url(#p107_sky)"/>
      ${
        evening
          ? `<circle cx="848" cy="96" r="40" fill="#FCE59B" stroke="${INK}" stroke-width="3.2"/>
             <circle cx="712" cy="74" r="4.5" fill="#FFF7D6"/><circle cx="776" cy="126" r="4" fill="#FFF7D6"/>`
          : `<circle cx="848" cy="92" r="44" fill="#FBE082" stroke="${INK}" stroke-width="3.4"/>
             <ellipse cx="640" cy="96" rx="68" ry="24" fill="#FFFFFF" opacity="0.9" stroke="${INK}" stroke-width="2.4"/>`
      }
      <!-- Layered Hills & Mossy Waterfall Cliff on Left -->
      <path d="M0,340 Q280,270 540,330 T1000,320 L1000,562 L0,562 Z" fill="${hillBack}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M0,154 L268,154 Q306,154 316,204 L344,412 L0,412 Z" fill="#C4B5A0" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,154 Q134,126 276,156 Q244,186 154,180 Q68,192 0,174 Z" fill="${hillFront}" stroke="${INK}" stroke-width="3.2"/>
      <!-- Wooden Water Chute & Flowing Cascade -->
      <path d="M210,164 L424,184 L424,210 L210,192 Z" fill="#B9824E" stroke="${INK}" stroke-width="3.4"/>
      <path d="M216,170 L416,188 C452,194 468,232 468,396 L${468 - flow.streamWidth},396 C${468 - flow.streamWidth},248 430,206 406,200 L216,184 Z" fill="${flow.accent}" opacity="0.86" stroke="${INK}" stroke-width="2.8"/>
      <!-- Calm Brook Pool -->
      <path d="M0,412 Q260,388 520,408 T1000,404 L1000,562 L0,562 Z" fill="#7AC0DC" stroke="${INK}" stroke-width="3.6"/>
      <path d="M180,466 Q260,454 340,466" fill="none" stroke="#E4F5FC" stroke-width="5" stroke-linecap="round"/>
      <path d="M620,458 Q720,444 820,458" fill="none" stroke="#E4F5FC" stroke-width="5" stroke-linecap="round"/>
      <!-- Smooth River Pebbles & Lily Pad -->
      <ellipse cx="148" cy="494" rx="34" ry="18" fill="#D5C8B8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="148" cy="466" rx="24" ry="14" fill="#E6D9C7" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="148" cy="444" rx="15" ry="10" fill="#F2E7D8" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="792" cy="488" rx="46" ry="20" fill="#82B67B" stroke="${INK}" stroke-width="3"/>
      <circle cx="796" cy="480" r="11" fill="#F7C7D4" stroke="${INK}" stroke-width="2.4"/>
      <!-- Wooden Mill Support A-Frame & Rotating Waterwheel -->
      <path d="M510,414 L568,284 L626,414" fill="none" stroke="#8C5F3B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M510,414 L568,284 L626,414" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      ${drawWaterwheel(wheelStyleId, 568, 286, angleDeg, 1.02)}
      <!-- Splash Droplets -->
      <circle cx="448" cy="382" r="9" fill="#E9F8FE" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="486" cy="396" r="7" fill="#E9F8FE" stroke="${INK}" stroke-width="2"/>
      <circle cx="426" cy="398" r="6" fill="#E9F8FE" stroke="${INK}" stroke-width="2"/>
      <!-- Quiet Wooden Counter Plaque -->
      <rect x="356" y="486" width="288" height="48" rx="15" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <text x="500" y="516" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${flow.nameTr.toUpperCase()} · ${spunCount} DÖNÜŞ</text>
    </g>
  </svg>`;
}

/**
 * @param {string} styleId
 */
export function renderWaterwheelCardSvg(styleId) {
  const st = WATERWHEEL_STYLES_4.find((w) => w.id === styleId) || WATERWHEEL_STYLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(`p107_w_${st.id}_paper`)}</defs>
    <g filter="url(#p107_w_${st.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="78" fill="${st.paddle}" opacity="0.22"/>
      ${drawWaterwheel(st.id, 120, 120, 15, 0.62)}
    </g>
  </svg>`;
}

/**
 * @param {string} flowId
 */
export function renderWaterFlowCardSvg(flowId) {
  const fl = WATER_FLOWS_4.find((f) => f.id === flowId) || WATER_FLOWS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${fl.nameTr}">
    <defs>${paperFilterDef(`p107_fl_${fl.id}_paper`)}</defs>
    <g filter="url(#p107_fl_${fl.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <path d="M120,44 C154,92 172,124 172,146 A52,52 0 1,1 68,146 C68,124 86,92 120,44 Z" fill="${fl.accent}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="102" cy="134" rx="10" ry="18" fill="#FFFFFF" opacity="0.72" transform="rotate(-18 102 134)"/>
    </g>
  </svg>`;
}

/**
 * Gentle brook droplet marimba cue
 * @param {number} [level]
 * @param {boolean} [soundOn]
 */
export function playWaterwheelCue(level = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = level >= 3 ? [440, 523.25, 659.25, 783.99] : level === 2 ? [392, 493.88, 587.33] : [392, 440];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN nature brook narration
 * @param {string} styleId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakWaterwheelLine(styleId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const st = WATERWHEEL_STYLES_4.find((w) => w.id === styleId) || WATERWHEEL_STYLES_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? st.noteEn : st.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack107Bundle() {
  return {
    packId: 107,
    slug: '107-selale-ve-ahsap-su-carki-bahcesi-v2',
    titleTr: 'Şelale & Ahşap Su Çarkı Bahçesi UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_brook_waterwheel.svg', svg: renderWaterwheelStageSvg({ wheelStyleId: 'oak_wheel', flowId: 'clear_brook', angleDeg: 30, evening: false, spunCount: 4 }) },
      { filename: 'scene_02_misty_lantern_creek.svg', svg: renderWaterwheelStageSvg({ wheelStyleId: 'blossom_wheel', flowId: 'joyful_cascade', angleDeg: 60, evening: true, spunCount: 7 }) },
      ...WATERWHEEL_STYLES_4.map((w, i) => ({ filename: `wheel_0${i + 1}_${w.id}.svg`, svg: renderWaterwheelCardSvg(w.id) })),
      ...WATER_FLOWS_4.map((f, i) => ({ filename: `flow_0${i + 1}_${f.id}.svg`, svg: renderWaterFlowCardSvg(f.id) })),
    ],
  };
}
