// Paket 79: Gölge Tiyatrosu & El Feneri Masalları UI Seti v2 (10 Art Bible SVG + Canlı Gölge Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sıcak kehribar & ay ışığı guaj paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="79" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

export const SHADOW_SCENES_2 = [
  {
    id: 'scene_amber_shadow_screen',
    tr: 'Kehribar Gölge Tiyatro Perdesi',
    en: 'Amber Shadow Theater Screen',
  },
  {
    id: 'scene_moonlight_tent_stage',
    tr: 'Ay Işığı Çadır Gölge Sahnesi',
    en: 'Moonlight Tent Shadow Stage',
  },
];

export const SHADOW_FIGURES_4 = [
  {
    id: 'fig_hopping_bunny',
    tr: 'Zıplayan Tavşan',
    en: 'Hopping Bunny',
    rhymeTr: 'Uzun kulak pıtı pıtı, perde üstünde neşeli zıplayış!',
    rhymeEn: 'Long ears bounce softly across the glowing paper screen!',
    accent: '#D98A3C',
  },
  {
    id: 'fig_flutter_butterfly',
    tr: 'Uçan Kelebek',
    en: 'Flutter Butterfly',
    rhymeTr: 'İki kanat açılıp kapanır, sıcak ışıkta sessizce dans eder!',
    rhymeEn: 'Two gentle wings open and dance in the warm lantern glow!',
    accent: '#7C66A6',
  },
  {
    id: 'fig_smiling_elephant',
    tr: 'Gülümseyen Fil',
    en: 'Smiling Elephant',
    rhymeTr: 'Minik fil hortumunu kaldırır, dostlarına yıldızlı selam verir!',
    rhymeEn: 'The little elephant lifts its trunk to wave hello in the light!',
    accent: '#5B84B1',
  },
  {
    id: 'fig_gliding_swan',
    tr: 'Süzülen Kuğu',
    en: 'Gliding Swan',
    rhymeTr: 'Zarif kuğu ay ışığı göletinde huzurla süzülür!',
    rhymeEn: 'The graceful swan glides calmly across the moonlit pond!',
    accent: '#558B65',
  },
];

export const LANTERN_FILTERS_4 = [
  {
    id: 'lamp_warm_amber',
    tr: 'Sıcak Kehribar',
    en: 'Warm Amber',
    screenFill: '#FAE4B4',
    glowFill: '#F4C973',
  },
  {
    id: 'lamp_cool_moonlight',
    tr: 'Ay Işığı',
    en: 'Moonlight',
    screenFill: '#DCEAF7',
    glowFill: '#A9CBE8',
  },
  {
    id: 'lamp_peach_sunset',
    tr: 'Gün Batımı',
    en: 'Peach Sunset',
    screenFill: '#F8D5C4',
    glowFill: '#EDA78A',
  },
  {
    id: 'lamp_star_spark',
    tr: 'Yıldız Parıltısı',
    en: 'Starlight Glow',
    screenFill: '#EFE7FA',
    glowFill: '#CBB8EA',
  },
];

function silhouettePath(figureId) {
  if (figureId === 'fig_hopping_bunny') {
    return `<g fill="${INK}">
      <ellipse cx="86" cy="54" rx="10" ry="30" transform="rotate(-12 86 54)"/>
      <ellipse cx="108" cy="52" rx="10" ry="30" transform="rotate(8 108 52)"/>
      <circle cx="98" cy="96" r="24"/>
      <ellipse cx="110" cy="136" rx="32" ry="24"/>
      <circle cx="144" cy="136" r="11"/>
      <circle cx="88" cy="92" r="3.5" fill="#FFF7E2"/>
    </g>`;
  }
  if (figureId === 'fig_flutter_butterfly') {
    return `<g fill="${INK}">
      <ellipse cx="66" cy="86" rx="34" ry="26" transform="rotate(-22 66 86)"/>
      <ellipse cx="134" cy="86" rx="34" ry="26" transform="rotate(22 134 86)"/>
      <ellipse cx="74" cy="128" rx="24" ry="20" transform="rotate(18 74 128)"/>
      <ellipse cx="126" cy="128" rx="24" ry="20" transform="rotate(-18 126 128)"/>
      <rect x="94" y="68" width="12" height="76" rx="6"/>
      <path d="M97 70 Q86 48 76 50" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M103 70 Q114 48 124 50" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="64" cy="86" r="7" fill="#FFF7E2" opacity="0.65"/>
      <circle cx="136" cy="86" r="7" fill="#FFF7E2" opacity="0.65"/>
    </g>`;
  }
  if (figureId === 'fig_smiling_elephant') {
    return `<g fill="${INK}">
      <ellipse cx="116" cy="116" rx="40" ry="32"/>
      <circle cx="76" cy="96" r="26"/>
      <ellipse cx="96" cy="94" rx="18" ry="24" fill="#52443C"/>
      <path d="M54 96 C38 98 34 124 52 130" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
      <rect x="86" y="138" width="14" height="24" rx="6"/>
      <rect x="124" y="138" width="14" height="24" rx="6"/>
      <circle cx="68" cy="90" r="3.5" fill="#FFF7E2"/>
    </g>`;
  }
  return `<g fill="${INK}">
    <ellipse cx="108" cy="130" rx="44" ry="24"/>
    <path d="M74 124 C66 96 72 60 92 56 C106 54 108 66 98 72" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <polygon points="104,64 118,68 104,74"/>
    <path d="M98 118 C114 96 142 96 150 116 Z"/>
    <circle cx="94" cy="64" r="3" fill="#FFF7E2"/>
  </g>`;
}

export function renderShadowSceneSvg(sceneId = 'scene_amber_shadow_screen', uid = 'shd79_sc') {
  const isMoon = sceneId === 'scene_moonlight_tent_stage';
  const curtain = isMoon ? '#555A8A' : '#B95E45';
  const screen = isMoon ? '#DCEAF7' : '#FAE4B4';
  const glow = isMoon ? '#A9CBE8' : '#F4C973';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="#2F2938"/>
      <!-- Glowing paper theater screen -->
      <rect x="76" y="34" width="488" height="270" rx="22" fill="${screen}" stroke="${INK}" stroke-width="4"/>
      <circle cx="320" cy="168" r="118" fill="${glow}" opacity="0.55"/>
      <!-- Wooden theater frame & scalloped top valance -->
      <path d="M0 0 H640 V54 Q580 74 520 54 T400 54 T280 54 T160 54 T40 54 L0 54 Z" fill="${curtain}" stroke="${INK}" stroke-width="3.2"/>
      <!-- Left & right theater curtains -->
      <path d="M0 54 H92 C82 140 84 220 74 304 H0 Z" fill="${curtain}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M640 54 H548 C558 140 556 220 566 304 H640 Z" fill="${curtain}" stroke="${INK}" stroke-width="3.2"/>
      <!-- Wooden stage apron & little brass lantern -->
      <rect x="0" y="302" width="640" height="58" fill="#8C6244" stroke="${INK}" stroke-width="3.4"/>
      <rect x="294" y="274" width="52" height="36" rx="12" fill="#E6B64E" stroke="${INK}" stroke-width="3"/>
      <circle cx="320" cy="292" r="9" fill="#FFFDF9"/>
    </g>
  </svg>`;
}

export function renderShadowFigureSvg(figureId = 'fig_hopping_bunny', uid = 'shd79_fig') {
  const fig = SHADOW_FIGURES_4.find((f) => f.id === figureId) || SHADOW_FIGURES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${fig.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#FAE4B4" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="64" fill="${fig.accent}" opacity="0.22"/>
      ${silhouettePath(fig.id)}
    </g>
  </svg>`;
}

export function renderLanternFilterSvg(filterId = 'lamp_warm_amber', uid = 'shd79_lamp') {
  const flt = LANTERN_FILTERS_4.find((l) => l.id === filterId) || LANTERN_FILTERS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${flt.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="16" y="16" width="168" height="168" rx="34" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="102" r="58" fill="${flt.screenFill}" stroke="${INK}" stroke-width="2.6"/>
      <rect x="74" y="68" width="52" height="68" rx="16" fill="${flt.glowFill}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="82" y="52" width="36" height="16" rx="6" fill="#B8875A" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="100" cy="102" r="14" fill="#FFFDF9" opacity="0.85"/>
    </g>
  </svg>`;
}

export function renderLiveShadowStageSvg(
  figureId = 'fig_hopping_bunny',
  filterId = 'lamp_warm_amber',
  distanceMode = 'near',
  uid = 'shd79_live',
) {
  const flt = LANTERN_FILTERS_4.find((l) => l.id === filterId) || LANTERN_FILTERS_4[0];
  const scale = distanceMode === 'near' ? 1.18 : 0.72;
  const tx = Math.round(320 - 100 * scale);
  const ty = Math.round(166 - 100 * scale);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${figureId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="#2F2938"/>
      <rect x="76" y="34" width="488" height="270" rx="22" fill="${flt.screenFill}" stroke="${INK}" stroke-width="4"/>
      <circle cx="320" cy="168" r="${distanceMode === 'near' ? 136 : 92}" fill="${flt.glowFill}" opacity="0.62"/>
      <g transform="translate(${tx}, ${ty}) scale(${scale})" opacity="0.92">${silhouettePath(figureId)}</g>
      <path d="M0 0 H640 V54 Q580 74 520 54 T400 54 T280 54 T160 54 T40 54 L0 54 Z" fill="#B95E45" stroke="${INK}" stroke-width="3.2"/>
      <path d="M0 54 H92 C82 140 84 220 74 304 H0 Z" fill="#B95E45" stroke="${INK}" stroke-width="3.2"/>
      <path d="M640 54 H548 C558 140 556 220 566 304 H640 Z" fill="#B95E45" stroke="${INK}" stroke-width="3.2"/>
      <rect x="0" y="302" width="640" height="58" fill="#8C6244" stroke="${INK}" stroke-width="3.4"/>
      <rect x="294" y="274" width="52" height="36" rx="12" fill="${flt.glowFill}" stroke="${INK}" stroke-width="3"/>
      <circle cx="320" cy="292" r="9" fill="#FFFDF9"/>
    </g>
  </svg>`;
}

export function playShadowTheaterCue(kind = 'play') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'play'
        ? [
            { f: 440.0, t: 0, d: 0.22 },
            { f: 523.25, t: 0.14, d: 0.22 },
            { f: 659.25, t: 0.28, d: 0.3 },
          ]
        : [
            { f: 392.0, t: 0, d: 0.18 },
            { f: 523.25, t: 0.12, d: 0.22 },
          ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.04);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1000);
  } catch {
    // AudioContext unavailable
  }
}
