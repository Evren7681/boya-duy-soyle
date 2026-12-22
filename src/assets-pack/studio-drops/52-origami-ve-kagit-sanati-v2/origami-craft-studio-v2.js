/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 52: ORIGAMİ & KÂĞIT SANATI ATÖLYESİ UI KİTİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Atölye & Dere Sahnesi (1280×720):
 *       scene_craft_folding_desk, scene_paper_boat_stream
 *   - 4 Katlanabilir Origami Modeli (220×220):
 *       origami_paper_boat, origami_flutter_butterfly, origami_star_crown, origami_friendly_fox
 *   - 4 Desenli Origami Kâğıdı (220×220):
 *       paper_peach_polka, paper_mint_leaves, paper_sunny_stripes, paper_lavender_stars
 * + Yumuşak WebAudio kâğıt katlama tınısı (playPaperFoldCue).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const ORIGAMI_SCENES_2 = [
  {
    id: 'scene_craft_folding_desk',
    title: 'Güneşli Origami Masası',
    subtitle: 'Pastel desenli kâğıtlar, ahşap çalışma tablası ve yıldızlı bantlar',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_paper_boat_stream',
    title: 'Kâğıt Tekne Deresi',
    subtitle: 'Nilüferli berrak dere ve katlanan kâğıt eserlerin yüzdüğü çayır',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const ORIGAMI_MODELS_4 = [
  {
    id: 'origami_paper_boat',
    title: 'Kâğıt Tekne',
    cheerTr: 'Şıp-şıp! Kâğıt teknen nilüferli derede süzülmeye başladı!',
    defaultFill: '#F4C9A8',
    accentFill: '#E59A73',
    width: 220,
    height: 220,
    category: 'model',
  },
  {
    id: 'origami_flutter_butterfly',
    title: 'Kâğıt Kelebek',
    cheerTr: 'Pır-pır! Desenli kâğıt kelebeğin güneş ışığında kanat çırptı!',
    defaultFill: '#E3D5F5',
    accentFill: '#B69CE0',
    width: 220,
    height: 220,
    category: 'model',
  },
  {
    id: 'origami_star_crown',
    title: 'Kâğıt Yıldız Taç',
    cheerTr: 'Parıl parıl! Kendi katladığın kâğıt tacın hazır!',
    defaultFill: '#FAE19C',
    accentFill: '#E5B457',
    width: 220,
    height: 220,
    category: 'model',
  },
  {
    id: 'origami_friendly_fox',
    title: 'Sevimli Kâğıt Tilki',
    cheerTr: 'Minik kâğıt tilki sivri kulaklarını sallayıp sana gülümsedi!',
    defaultFill: '#F0AE87',
    accentFill: '#D97B56',
    width: 220,
    height: 220,
    category: 'model',
  },
];

export const ORIGAMI_PAPERS_4 = [
  {
    id: 'paper_peach_polka',
    title: 'Şeftali Puantiye',
    baseHex: '#F7C9B6',
    accentHex: '#E07A5F',
    width: 220,
    height: 220,
    category: 'paper',
  },
  {
    id: 'paper_mint_leaves',
    title: 'Nane Yaprak',
    baseHex: '#CDE6D3',
    accentHex: '#6F9F7D',
    width: 220,
    height: 220,
    category: 'paper',
  },
  {
    id: 'paper_sunny_stripes',
    title: 'Güneş Çizgili',
    baseHex: '#FCE6A4',
    accentHex: '#E3A74B',
    width: 220,
    height: 220,
    category: 'paper',
  },
  {
    id: 'paper_lavender_stars',
    title: 'Lavanta Yıldız',
    baseHex: '#DFD4F2',
    accentHex: '#937CC2',
    width: 220,
    height: 220,
    category: 'paper',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="52" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderOrigamiSceneSvg(sceneId, uid = 'p52_sc') {
  if (sceneId === 'scene_paper_boat_stream') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kâğıt Tekne Deresi">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8F5FA"/>
      <stop offset="100%" stop-color="#FDF7EA"/>
    </linearGradient>
    <linearGradient id="${uid}_water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B9E1EE"/>
      <stop offset="100%" stop-color="#89C4DA"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <circle cx="1050" cy="126" r="58" fill="#FCE59C" stroke="${INK}" stroke-width="4.5"/>
    <!-- Soft meadow hills -->
    <path d="M 0 360 Q 320 265 650 340 Q 980 260 1280 345 L 1280 720 L 0 720 Z" fill="#C7E2C2" stroke="${INK}" stroke-width="5"/>
    <!-- Winding gentle storybook stream -->
    <path d="M 0 470 Q 340 420 640 472 Q 940 524 1280 462 L 1280 650 Q 920 695 620 645 Q 310 595 0 658 Z" fill="url(#${uid}_water)" stroke="${INK}" stroke-width="5"/>
    <!-- Gentle water ripples -->
    <path d="M 160 545 Q 230 532 300 545" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <path d="M 860 568 Q 940 554 1020 568" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <path d="M 540 600 Q 620 588 700 600" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <!-- Lily pads & blossoms -->
    <ellipse cx="220" cy="596" rx="54" ry="20" fill="#89B98D" stroke="${INK}" stroke-width="4"/>
    <circle cx="226" cy="586" r="14" fill="#F5B8C0" stroke="${INK}" stroke-width="3.5"/>
    <ellipse cx="1040" cy="592" rx="58" ry="22" fill="#89B98D" stroke="${INK}" stroke-width="4"/>
    <circle cx="1032" cy="580" r="14" fill="#FFF2B8" stroke="${INK}" stroke-width="3.5"/>
    <!-- Meadow reeds & flowers -->
    <circle cx="136" cy="398" r="14" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="188" cy="414" r="12" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="1125" cy="396" r="15" fill="#DFD4F2" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="1175" cy="414" r="12" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Güneşli Origami Masası">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF8EF"/>
      <stop offset="100%" stop-color="#F3E7D4"/>
    </linearGradient>
    <linearGradient id="${uid}_desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E6C6A2"/>
      <stop offset="100%" stop-color="#CCA075"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <!-- Hanging origami cranes garland -->
    <path d="M 80 86 Q 640 164 1200 84" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <polygon points="240,108 272,146 218,142" fill="#F7C9B6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="480,126 514,166 458,162" fill="#CDE6D3" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="790,126 824,164 768,160" fill="#FCE6A4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="1030,106 1062,144 1008,140" fill="#DFD4F2" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Craft desk surface -->
    <rect x="0" y="290" width="1280" height="430" fill="url(#${uid}_desk)" stroke="${INK}" stroke-width="5"/>
    <!-- Center folding cutting mat -->
    <rect x="260" y="330" width="760" height="340" rx="34" fill="#FAF6EE" stroke="${INK}" stroke-width="4.5"/>
    <rect x="292" y="362" width="696" height="276" rx="22" fill="none" stroke="#D5C6B2" stroke-width="3.5" stroke-dasharray="12 10"/>
    <!-- Left stack of colorful origami squares -->
    <rect x="64" y="420" width="126" height="126" rx="14" fill="#CDE6D3" stroke="${INK}" stroke-width="4.2" transform="rotate(-10 127 483)"/>
    <rect x="78" y="432" width="126" height="126" rx="14" fill="#F7C9B6" stroke="${INK}" stroke-width="4.2" transform="rotate(4 141 495)"/>
    <!-- Right washi tape rolls & star sticker jar -->
    <circle cx="1142" cy="456" r="46" fill="#FCE6A4" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="1142" cy="456" r="20" fill="#E6C6A2" stroke="${INK}" stroke-width="4"/>
    <circle cx="1166" cy="566" r="42" fill="#DFD4F2" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="1166" cy="566" r="18" fill="#E6C6A2" stroke="${INK}" stroke-width="4"/>
  </g>
</svg>`;
}

export function renderOrigamiModelSvg(modelId, fillHex, uid = 'p52_md') {
  const model = ORIGAMI_MODELS_4.find((m) => m.id === modelId) || ORIGAMI_MODELS_4[0];
  const base = fillHex || model.defaultFill;
  const foldShade = '#FFFFFF';

  const wrap = (label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <ellipse cx="110" cy="186" rx="68" ry="14" fill="#DFD1BE" opacity="0.7"/>
    ${body}
  </g>
</svg>`;

  if (modelId === 'origami_flutter_butterfly') {
    return wrap(
      'Kâğıt Kelebek',
      `<polygon points="110,108 38,54 54,122 110,124" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,108 182,54 166,122 110,124" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,124 52,130 74,176 110,148" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,124 168,130 146,176 110,148" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,108 182,54 142,102" fill="${foldShade}" opacity="0.32"/>
       <line x1="110" y1="74" x2="110" y2="162" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
       <path d="M 110 74 Q 94 52 84 56 M 110 74 Q 126 52 136 56" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
    );
  }

  if (modelId === 'origami_star_crown') {
    return wrap(
      'Kâğıt Yıldız Taç',
      `<polygon points="36,162 52,74 92,118 110,56 128,118 168,74 184,162" fill="${base}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <polygon points="110,56 128,118 110,162 92,118" fill="${foldShade}" opacity="0.32"/>
       <line x1="36" y1="142" x2="184" y2="142" stroke="${INK}" stroke-width="4.5" stroke-dasharray="8 6"/>
       <circle cx="110" cy="116" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="3.8"/>`
    );
  }

  if (modelId === 'origami_friendly_fox') {
    return wrap(
      'Sevimli Kâğıt Tilki',
      `<polygon points="50,52 94,88 56,126" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="170,52 126,88 164,126" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="56,112 110,74 164,112 110,174" fill="${base}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <polygon points="56,112 110,142 110,174" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
       <polygon points="164,112 110,142 110,174" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
       <circle cx="92" cy="118" r="5" fill="${INK}"/>
       <circle cx="128" cy="118" r="5" fill="${INK}"/>
       <circle cx="110" cy="166" r="8" fill="${INK}"/>`
    );
  }

  return wrap(
    'Kâğıt Tekne',
    `<polygon points="110,44 64,124 156,124" fill="${base}" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
     <polygon points="110,44 110,124 156,124" fill="${foldShade}" opacity="0.35"/>
     <polygon points="32,122 188,122 160,168 60,168" fill="${base}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
     <polygon points="32,122 110,168 60,168" fill="${foldShade}" opacity="0.25"/>
     <line x1="110" y1="48" x2="110" y2="168" stroke="${INK}" stroke-width="4" stroke-dasharray="7 7"/>`
  );
}

export function renderOrigamiPaperSvg(paperId, uid = 'p52_pp') {
  const item = ORIGAMI_PAPERS_4.find((p) => p.id === paperId) || ORIGAMI_PAPERS_4[0];
  let patternMarkup = '';
  if (paperId === 'paper_mint_leaves') {
    patternMarkup = `<path d="M 68 88 Q 86 64 102 88 Q 84 102 68 88 Z" fill="${item.accentHex}" opacity="0.7"/>
      <path d="M 118 134 Q 138 112 154 134 Q 136 148 118 134 Z" fill="${item.accentHex}" opacity="0.7"/>
      <path d="M 74 146 Q 92 126 106 146 Q 90 158 74 146 Z" fill="${item.accentHex}" opacity="0.5"/>`;
  } else if (paperId === 'paper_sunny_stripes') {
    patternMarkup = `<line x1="36" y1="74" x2="184" y2="74" stroke="${item.accentHex}" stroke-width="10" opacity="0.55"/>
      <line x1="36" y1="114" x2="184" y2="114" stroke="${item.accentHex}" stroke-width="10" opacity="0.55"/>
      <line x1="36" y1="154" x2="184" y2="154" stroke="${item.accentHex}" stroke-width="10" opacity="0.55"/>`;
  } else if (paperId === 'paper_lavender_stars') {
    patternMarkup = `<path d="M 82 72 L 88 86 L 102 88 L 91 96 L 94 110 L 82 102 L 70 110 L 73 96 L 62 88 L 76 86 Z" fill="#FFFDF8" stroke="${item.accentHex}" stroke-width="3"/>
      <path d="M 140 124 L 146 138 L 160 140 L 149 148 L 152 162 L 140 154 L 128 162 L 131 148 L 120 140 L 134 138 Z" fill="#FFFDF8" stroke="${item.accentHex}" stroke-width="3"/>`;
  } else {
    patternMarkup = `<circle cx="72" cy="76" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="136" cy="76" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="104" cy="114" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="72" cy="152" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="136" cy="152" r="10" fill="${item.accentHex}" opacity="0.55"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <path d="M 32 32 L 146 32 L 188 74 L 188 188 L 32 188 Z" fill="${item.baseHex}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${patternMarkup}
    <!-- Folded paper corner -->
    <polygon points="146,32 146,74 188,74" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

export function playPaperFoldCue(step = 1) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freq = 440 + step * 110;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  } catch {
    // Graceful no-op
  }
}

export const PACK52_ORIGAMI_STUDIO = {
  id: '52-origami-ve-kagit-sanati-v2',
  title: 'Origami & Kâğıt Sanatı Atölyesi UI Kiti v2',
  count: 10,
  scenes: ORIGAMI_SCENES_2,
  models: ORIGAMI_MODELS_4,
  papers: ORIGAMI_PAPERS_4,
  renderOrigamiSceneSvg,
  renderOrigamiModelSvg,
  renderOrigamiPaperSvg,
  playPaperFoldCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_ORIGAMI_STUDIO_PACK52 = PACK52_ORIGAMI_STUDIO;
}
