// Paket 105 — Gökkuşağı Kaleydoskop & Güneş Prizması Odası UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 kaleidoscope scenes,
// 4 geometric prism crystals, 4 pastel light palettes, live 6x/8x rotating symmetrical mandala, WebAudio harp & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const KALEIDOSCOPE_SCENES_2 = [
  {
    id: 'sunlit_prism_atelier',
    titleTr: 'Güneşli Prizma & Kaleydoskop Atölyesi',
    titleEn: 'Sunlit Prism & Kaleidoscope Atelier',
    subtitleTr: 'Kristal şeklini ve ışık paletini seç, halkayı çevir ve simetri çiçeğinin açılışını izle!',
  },
  {
    id: 'starry_kaleidoscope_dome',
    titleTr: 'Yıldızlı Kaleydoskop Kubbesi',
    titleEn: 'Starry Kaleidoscope Dome',
    subtitleTr: 'Akşam ışığında yumuşak pastel kristaller sakin bir masal çiçeğine dönüşüyor.',
  },
];

export const PRISM_CRYSTALS_4 = [
  {
    id: 'triangle',
    nameTr: 'Üçgen Prizma',
    nameEn: 'Triangle Prism',
    noteTr: 'Üçgen prizmalar dönünce güneş ışığından yıldızlı bir çark ördü!',
    noteEn: 'Spinning triangle prisms wove a sunlit pinwheel of symmetry!',
  },
  {
    id: 'star',
    nameTr: 'Yıldız Kristali',
    nameEn: 'Star Crystal',
    noteTr: 'Parlak yıldız kristalleri aynada çoğalıp çiçek gibi açtı!',
    noteEn: 'Bright star crystals multiplied in the mirror and bloomed!',
  },
  {
    id: 'flower',
    nameTr: 'Papatya Camı',
    nameEn: 'Daisy Glass',
    noteTr: 'Yumuşak papatya yaprakları kaleydoskobun içinde dans ediyor!',
    noteEn: 'Soft daisy petals dance in perfect harmony inside the kaleidoscope!',
  },
  {
    id: 'droplet',
    nameTr: 'Yağmur Damlası',
    nameEn: 'Raindrop Gem',
    noteTr: 'Berrak yağmur damlaları gökkuşağı çemberi kurdu!',
    noteEn: 'Clear raindrop gems formed a calm rainbow ring!',
  },
];

export const LIGHT_PALETTES_4 = [
  {
    id: 'sun_gold',
    nameTr: 'Güneş Altını',
    nameEn: 'Sunlit Gold',
    colors: ['#F7D57E', '#F4A688', '#FCEBB6', '#8FC9A3'],
    freq: 523.25,
  },
  {
    id: 'lavender_breeze',
    nameTr: 'Lavanta Esintisi',
    nameEn: 'Lavender Breeze',
    colors: ['#C5B4E8', '#9EC8EA', '#F4C5D6', '#EAE1FB'],
    freq: 587.33,
  },
  {
    id: 'mint_spring',
    nameTr: 'Nane Baharı',
    nameEn: 'Mint Spring',
    colors: ['#9FD8BE', '#C9E7B6', '#A7D6EC', '#F9E59D'],
    freq: 659.25,
  },
  {
    id: 'coral_sunset',
    nameTr: 'Mercan Gün Batımı',
    nameEn: 'Coral Sunset',
    colors: ['#F29E95', '#F7C78C', '#D8B4DE', '#FDE5C6'],
    freq: 698.46,
  },
];

function drawCrystalGlyph(crystalId, fill, scale = 1) {
  if (crystalId === 'star') {
    return `<polygon points="0,-34 9,-11 33,-11 14,4 21,28 0,14 -21,28 -14,4 -33,-11 -9,-11" fill="${fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" transform="scale(${scale})"/>`;
  }
  if (crystalId === 'flower') {
    return `<g transform="scale(${scale})">
      <circle cx="0" cy="-18" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="17" cy="-5" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="11" cy="15" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-11" cy="15" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-17" cy="-5" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="0" cy="0" r="10" fill="#FFF6D6" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  if (crystalId === 'droplet') {
    return `<path d="M0,-36 C16,-12 24,6 24,16 A24,24 0 1,1 -24,16 C-24,6 -16,-12 0,-36 Z" fill="${fill}" stroke="${INK}" stroke-width="2.8" transform="scale(${scale})"/>`;
  }
  return `<polygon points="0,-36 32,24 -32,24" fill="${fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" transform="scale(${scale})"/>`;
}

/**
 * Live 16:9 Rainbow Kaleidoscope Stage SVG
 * @param {{ crystalId?: string, paletteId?: string, symmetry?: number, angleDeg?: number, nightMode?: boolean, turnsCount?: number }} [opts]
 */
export function renderKaleidoscopeStageSvg(opts = {}) {
  const crystalId = opts.crystalId || 'star';
  const palette = LIGHT_PALETTES_4.find((p) => p.id === opts.paletteId) || LIGHT_PALETTES_4[0];
  const symmetry = opts.symmetry === 8 ? 8 : 6;
  const angleDeg = Number(opts.angleDeg || 0);
  const nightMode = Boolean(opts.nightMode);
  const turnsCount = Number(opts.turnsCount || 0);

  const bgTop = nightMode ? '#2E3654' : '#FAF3E7';
  const bgBot = nightMode ? '#47537A' : '#EFE3CF';

  const petals = [];
  for (let i = 0; i < symmetry; i++) {
    const deg = (360 / symmetry) * i + angleDeg;
    const cOuter = palette.colors[i % palette.colors.length];
    const cInner = palette.colors[(i + 1) % palette.colors.length];
    petals.push(`
      <g transform="rotate(${deg})">
        <path d="M0,-28 Q32,-92 0,-168 Q-32,-92 0,-28 Z" fill="${cOuter}" opacity="0.82" stroke="${INK}" stroke-width="2.6"/>
        <g transform="translate(0,-124)">${drawCrystalGlyph(crystalId, cInner, 0.72)}</g>
        <circle cx="0" cy="-64" r="11" fill="#FFFBF0" stroke="${INK}" stroke-width="2.2"/>
      </g>
    `);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Gökkuşağı Kaleydoskop Sahnesi">
    <defs>
      ${paperFilterDef('p105_paper')}
      <linearGradient id="p105_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
      <clipPath id="p105_lens_clip">
        <circle cx="500" cy="281" r="196"/>
      </clipPath>
    </defs>
    <g filter="url(#p105_paper)">
      <rect width="1000" height="562" fill="url(#p105_bg)"/>
      <!-- Soft pastel sunbeam arcs -->
      <path d="M40,510 Q180,320 310,281" fill="none" stroke="${palette.colors[0]}" stroke-width="18" stroke-linecap="round" opacity="0.45"/>
      <path d="M960,510 Q820,320 690,281" fill="none" stroke="${palette.colors[1]}" stroke-width="18" stroke-linecap="round" opacity="0.45"/>
      <!-- Wooden brass kaleidoscope outer ring -->
      <circle cx="500" cy="281" r="228" fill="#E9C88D" stroke="${INK}" stroke-width="4.4"/>
      <circle cx="500" cy="281" r="210" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <!-- Inner kaleidoscope lens -->
      <circle cx="500" cy="281" r="196" fill="${nightMode ? '#242C47' : '#FFFDF8'}" stroke="${INK}" stroke-width="3.4"/>
      <g clip-path="url(#p105_lens_clip)">
        <g transform="translate(500,281)">
          ${petals.join('')}
          <circle cx="0" cy="0" r="32" fill="${palette.colors[2]}" stroke="${INK}" stroke-width="3.2"/>
          <circle cx="0" cy="0" r="14" fill="#FFFDF5" stroke="${INK}" stroke-width="2.4"/>
        </g>
      </g>
      <!-- Decorative turning notches around brass ring -->
      ${[0, 45, 90, 135, 180, 225, 270, 315]
        .map((d) => {
          const rad = ((d + angleDeg) * Math.PI) / 180;
          const x = Math.round(500 + Math.cos(rad) * 219);
          const y = Math.round(281 + Math.sin(rad) * 219);
          return `<circle cx="${x}" cy="${y}" r="6.5" fill="#C97F52" stroke="${INK}" stroke-width="2.2"/>`;
        })
        .join('')}
      <!-- Left & Right quiet brass plaques -->
      <rect x="34" y="42" width="194" height="52" rx="16" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
      <text x="131" y="74" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${symmetry}× SİMETRİ · ${angleDeg % 360}°</text>
      <rect x="772" y="42" width="194" height="52" rx="16" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
      <text x="869" y="74" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${turnsCount} ÇEVİRME</text>
    </g>
  </svg>`;
}

/**
 * @param {string} crystalId
 */
export function renderPrismCrystalCardSvg(crystalId) {
  const cr = PRISM_CRYSTALS_4.find((c) => c.id === crystalId) || PRISM_CRYSTALS_4[0];
  const colorMap = { triangle: '#F7D57E', star: '#C5B4E8', flower: '#F4A6B8', droplet: '#9EC8EA' };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${cr.nameTr}">
    <defs>${paperFilterDef(`p105_cr_${cr.id}_paper`)}</defs>
    <g filter="url(#p105_cr_${cr.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="74" fill="${colorMap[cr.id] || '#F7D57E'}" opacity="0.22"/>
      <g transform="translate(120,122)">${drawCrystalGlyph(cr.id, colorMap[cr.id] || '#F7D57E', 1.65)}</g>
    </g>
  </svg>`;
}

/**
 * @param {string} paletteId
 */
export function renderLightPaletteCardSvg(paletteId) {
  const pal = LIGHT_PALETTES_4.find((p) => p.id === paletteId) || LIGHT_PALETTES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${pal.nameTr}">
    <defs>${paperFilterDef(`p105_pal_${pal.id}_paper`)}</defs>
    <g filter="url(#p105_pal_${pal.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="88" cy="92" r="38" fill="${pal.colors[0]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="152" cy="92" r="38" fill="${pal.colors[1]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="88" cy="152" r="38" fill="${pal.colors[2]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="152" cy="152" r="38" fill="${pal.colors[3]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="120" cy="122" r="18" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
    </g>
  </svg>`;
}

/**
 * Crystalline harp chord on kaleidoscope rotation
 * @param {number} [stepIndex]
 * @param {boolean} [soundOn]
 */
export function playKaleidoscopeChimeCue(stepIndex = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const base = scale[Math.abs(stepIndex) % scale.length];
    [base, base * 1.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.1, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.44);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN symmetry discovery speech
 * @param {string} crystalId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakKaleidoscopeLine(crystalId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const cr = PRISM_CRYSTALS_4.find((c) => c.id === crystalId) || PRISM_CRYSTALS_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? cr.noteEn : cr.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack105Bundle() {
  return {
    packId: 105,
    slug: '105-gokkusagi-kaleydoskop-ve-gunes-prizmasi-v2',
    titleTr: 'Gökkuşağı Kaleydoskop & Güneş Prizması Odası UI Seti v2',
    assets: [
      { filename: 'scene_01_sunlit_prism_atelier.svg', svg: renderKaleidoscopeStageSvg({ crystalId: 'star', paletteId: 'sun_gold', symmetry: 6, angleDeg: 30, nightMode: false, turnsCount: 4 }) },
      { filename: 'scene_02_starry_kaleidoscope_dome.svg', svg: renderKaleidoscopeStageSvg({ crystalId: 'flower', paletteId: 'lavender_breeze', symmetry: 8, angleDeg: 60, nightMode: true, turnsCount: 8 }) },
      ...PRISM_CRYSTALS_4.map((c, i) => ({ filename: `crystal_0${i + 1}_${c.id}.svg`, svg: renderPrismCrystalCardSvg(c.id) })),
      ...LIGHT_PALETTES_4.map((p, i) => ({ filename: `palette_0${i + 1}_${p.id}.svg`, svg: renderLightPaletteCardSvg(p.id) })),
    ],
  };
}
