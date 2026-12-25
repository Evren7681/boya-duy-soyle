// Paket 111 — Kâğıt Tekne Deresi & Akıntı Yolculuğu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 woodland brook scenes,
// 4 origami paper boats, 4 brook nature waypoints, live sailing stream stage,
// WebAudio water-ripple chimes & TR/EN bilingual storytelling.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const BROOK_SCENES_2 = [
  {
    id: 'sunny_lily_brook',
    titleTr: 'Güneşli Nilüfer Deresi',
    titleEn: 'Sunny Lily Brook',
    subtitleTr: 'Kâğıt tekneni katlayıp seç, dere durağını belirle ve akıntıyla yola çıkar!',
  },
  {
    id: 'golden_evening_stream',
    titleTr: 'Altın Akşam Deresi',
    titleEn: 'Golden Evening Stream',
    subtitleTr: 'Yumuşak akşam ışığında kâğıt tekneler sakin su halkaları çizerek ilerler.',
  },
];

export const PAPER_BOATS_4 = [
  {
    id: 'classic_origami',
    nameTr: 'Klasik Kâğıt Tekne',
    nameEn: 'Classic Paper Boat',
    hull: '#FFFDF7',
    sail: '#9AD0EC',
    accent: '#F18B7A',
    noteTr: 'Klasik origami kâğıt tekne berrak derenin akıntısında pırıl pırıl süzülüyor!',
    noteEn: 'The classic origami paper boat glides smoothly down the clear brook!',
  },
  {
    id: 'lily_raft',
    nameTr: 'Nilüfer Yaprağı Salı',
    nameEn: 'Lily Pad Raft',
    hull: '#8FC48A',
    sail: '#F5C4D1',
    accent: '#F4CE65',
    noteTr: 'Nilüfer yaprağı salı pembe çiçeğiyle derenin sakin kıvrımlarını geziyor!',
    noteEn: 'The lily pad raft drifts past the gentle bends with its pink blossom!',
  },
  {
    id: 'twin_sail',
    nameTr: 'Çift Yelkenli Tekne',
    nameEn: 'Twin Sail Boat',
    hull: '#F6DCA8',
    sail: '#7EB9DA',
    accent: '#E98D6C',
    noteTr: 'Çift yelkenli kâğıt tekne esintiyi yakalayıp köprü altından hızla geçti!',
    noteEn: 'The twin-sail paper boat caught the breeze and glided under the bridge!',
  },
  {
    id: 'golden_ship',
    nameTr: 'Altın Yaldızlı Gemi',
    nameEn: 'Golden Paper Ship',
    hull: '#F4D47A',
    sail: '#FFFDF7',
    accent: '#9EC5E6',
    noteTr: 'Altın yaldızlı kâğıt gemi derede masal kâşifi gibi yolculuk yapıyor!',
    noteEn: 'The golden paper ship sails like a storybook explorer along the stream!',
  },
];

export const BROOK_STOPS_4 = [
  { id: 'lily_pad', nameTr: 'Nilüfer Yaprağı', nameEn: 'Lily Pad Cove', bx: 240, by: 360, color: '#8CC48A' },
  { id: 'wood_bridge', nameTr: 'Ahşap Köprücük', nameEn: 'Wooden Footbridge', bx: 458, by: 312, color: '#C79663' },
  { id: 'pebble_cascade', nameTr: 'Çakıl Şelalesi', nameEn: 'Pebble Cascade', bx: 660, by: 356, color: '#7FB7D9' },
  { id: 'frog_reeds', nameTr: 'Kurbağa Sazlığı', nameEn: 'Frog Reed Bank', bx: 816, by: 318, color: '#9AC67A' },
];

function drawPaperBoat(boatId, cx, cy, scale = 1) {
  const bt = PAPER_BOATS_4.find((b) => b.id === boatId) || PAPER_BOATS_4[0];
  let shape = '';
  if (boatId === 'lily_raft') {
    shape = `
      <ellipse cx="0" cy="18" rx="54" ry="18" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M0,18 L-28,6" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-16,10 C-24,-14 -4,-22 0,-4 C4,-22 24,-14 16,10 Z" fill="${bt.sail}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="4" r="7" fill="${bt.accent}" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else if (boatId === 'twin_sail') {
    shape = `
      <polygon points="-58,8 58,8 36,34 -36,34" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-6,8 -6,-46 -42,4" fill="${bt.sail}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="8,8 8,-52 44,4" fill="${bt.accent}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="1" y1="-56" x2="1" y2="8" stroke="${INK}" stroke-width="3"/>
    `;
  } else if (boatId === 'golden_ship') {
    shape = `
      <polygon points="-62,6 62,6 40,36 -40,36" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-32,6 0,-48 32,6" fill="${bt.sail}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,-48 24,-38 0,-28" fill="${bt.accent}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="0" cy="21" r="6" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else {
    // classic_origami
    shape = `
      <polygon points="-60,8 60,8 36,34 -36,34" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-28,8 0,-44 28,8" fill="${bt.sail}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="-44" x2="0" y2="34" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="0,-44 20,-35 0,-26" fill="${bt.accent}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    `;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${shape}</g>`;
}

function drawBrookStopIcon(stopId, cx, cy, scale = 1) {
  const st = BROOK_STOPS_4.find((s) => s.id === stopId) || BROOK_STOPS_4[0];
  if (stopId === 'wood_bridge') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-42,16 Q0,-22 42,16" fill="none" stroke="${st.color}" stroke-width="14" stroke-linecap="round"/>
      <path d="M-42,16 Q0,-22 42,16" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-36,2 Q0,-30 36,2" fill="none" stroke="${INK}" stroke-width="2.8"/>
      <line x1="-22" y1="-6" x2="-22" y2="10" stroke="${INK}" stroke-width="2.6"/>
      <line x1="0" y1="-14" x2="0" y2="2" stroke="${INK}" stroke-width="2.6"/>
      <line x1="22" y1="-6" x2="22" y2="10" stroke="${INK}" stroke-width="2.6"/>
    </g>`;
  }
  if (stopId === 'pebble_cascade') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="-16" cy="14" rx="22" ry="13" fill="#B9B2A8" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="18" cy="16" rx="20" ry="12" fill="#CFC8BE" stroke="${INK}" stroke-width="2.8"/>
      <path d="M-8,-18 Q0,4 -4,24 M6,-20 Q12,4 8,24" fill="none" stroke="${st.color}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  }
  if (stopId === 'frog_reeds') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <line x1="-18" y1="24" x2="-24" y2="-22" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <line x1="0" y1="24" x2="4" y2="-26" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="-24" cy="-14" rx="5.5" ry="12" fill="#9E6E47" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="4" cy="-18" rx="5.5" ry="12" fill="#9E6E47" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="18" cy="14" rx="16" ry="11" fill="${st.color}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="13" cy="6" r="4.5" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="23" cy="6" r="4.5" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  // lily_pad
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M0,0 L34,-12 A36,22 0 1,1 26,-18 Z" fill="${st.color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="-6" cy="-4" r="10" fill="#F5B8C8" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="-6" cy="-4" r="4" fill="#F4CE65"/>
  </g>`;
}

/**
 * Live 16:9 Paper Boat Brook Stage SVG
 * @param {{ boatId?: string, stopId?: string, evening?: boolean, launchedCount?: number }} [opts]
 */
export function renderPaperBoatStageSvg(opts = {}) {
  const boatId = opts.boatId || PAPER_BOATS_4[0].id;
  const stop = BROOK_STOPS_4.find((s) => s.id === opts.stopId) || BROOK_STOPS_4[0];
  const evening = Boolean(opts.evening);
  const launchedCount = Number(opts.launchedCount || 0);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Kâğıt Tekne Deresi">
    <defs>
      ${paperFilterDef('p111_paper')}
      <linearGradient id="p111_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${evening ? '#F2C39B' : '#D2EBF7'}"/>
        <stop offset="100%" stop-color="${evening ? '#FAE8CD' : '#F6FBF4'}"/>
      </linearGradient>
      <linearGradient id="p111_water" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${evening ? '#7BAEC7' : '#85CBE8'}"/>
        <stop offset="100%" stop-color="${evening ? '#93C2D6' : '#A9DFF2'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p111_paper)">
      <rect width="1000" height="562" fill="url(#p111_sky)"/>
      <!-- Woodland Meadow Banks -->
      <path d="M0,210 Q280,168 540,206 T1000,190 L1000,562 L0,562 Z" fill="${evening ? '#B9C78E' : '#BCE0A6'}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Winding Brook Ribbon -->
      <path d="M0,334 Q220,276 460,310 T1000,292 L1000,446 Q740,468 480,432 T0,454 Z" fill="url(#p111_water)" stroke="${INK}" stroke-width="3.6"/>
      <!-- Soft Water Ripples -->
      <g stroke="#FFFDF7" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72">
        <path d="M90,378 Q135,368 180,378"/>
        <path d="M350,398 Q405,388 460,398"/>
        <path d="M620,382 Q675,372 730,382"/>
        <path d="M840,402 Q890,392 940,402"/>
      </g>
      <!-- Brook Waypoint Icons -->
      ${BROOK_STOPS_4.map((s) => {
        const active = s.id === stop.id;
        return `<g opacity="${active ? '1' : '0.68'}">
          ${active ? `<ellipse cx="${s.bx}" cy="${s.by + 28}" rx="64" ry="20" fill="#FFFDF7" opacity="0.45" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>` : ''}
          ${drawBrookStopIcon(s.id, s.bx, s.by - 48, 0.72)}
        </g>`;
      }).join('')}
      <!-- Sailing Paper Boat at Selected Waypoint -->
      <ellipse cx="${stop.bx}" cy="${stop.by + 36}" rx="68" ry="15" fill="none" stroke="#FFFDF7" stroke-width="3.2" opacity="0.85"/>
      ${drawPaperBoat(boatId, stop.bx, stop.by, 1.02)}
      <!-- Bottom Plaque -->
      <rect x="312" y="498" width="376" height="44" rx="14" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${stop.nameTr.toUpperCase()} · ${launchedCount} YOLCULUK</text>
    </g>
  </svg>`;
}

/**
 * @param {string} boatId
 */
export function renderPaperBoatCardSvg(boatId) {
  const bt = PAPER_BOATS_4.find((b) => b.id === boatId) || PAPER_BOATS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${bt.nameTr}">
    <defs>${paperFilterDef(`p111_bt_${bt.id}_paper`)}</defs>
    <g filter="url(#p111_bt_${bt.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${bt.sail}" opacity="0.22"/>
      ${drawPaperBoat(bt.id, 120, 126, 1.24)}
    </g>
  </svg>`;
}

/**
 * @param {string} stopId
 */
export function renderBrookStopCardSvg(stopId) {
  const st = BROOK_STOPS_4.find((s) => s.id === stopId) || BROOK_STOPS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(`p111_st_${st.id}_paper`)}</defs>
    <g filter="url(#p111_st_${st.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="74" fill="${st.color}" opacity="0.2"/>
      ${drawBrookStopIcon(st.id, 120, 124, 1.55)}
    </g>
  </svg>`;
}

/**
 * Gentle water-ripple marimba cue
 * @param {boolean} [soundOn]
 */
export function playPaperBoatCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [392.0, 523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.075;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.085, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * TR/EN brook narration
 * @param {string} boatId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakPaperBoatLine(boatId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const bt = PAPER_BOATS_4.find((b) => b.id === boatId) || PAPER_BOATS_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? bt.noteEn : bt.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.93;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack111Bundle() {
  return {
    packId: 111,
    slug: '111-kagit-tekne-deresi-ve-akinti-yolculugu-v2',
    titleTr: 'Kâğıt Tekne Deresi & Akıntı Yolculuğu UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_lily_brook.svg', svg: renderPaperBoatStageSvg({ boatId: 'classic_origami', stopId: 'wood_bridge', evening: false, launchedCount: 4 }) },
      { filename: 'scene_02_golden_evening_stream.svg', svg: renderPaperBoatStageSvg({ boatId: 'golden_ship', stopId: 'frog_reeds', evening: true, launchedCount: 7 }) },
      ...PAPER_BOATS_4.map((b, i) => ({ filename: `boat_0${i + 1}_${b.id}.svg`, svg: renderPaperBoatCardSvg(b.id) })),
      ...BROOK_STOPS_4.map((s, i) => ({ filename: `stop_0${i + 1}_${s.id}.svg`, svg: renderBrookStopCardSvg(s.id) })),
    ],
  };
}
