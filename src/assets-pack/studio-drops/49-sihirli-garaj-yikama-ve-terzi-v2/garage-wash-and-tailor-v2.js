/**
 * Boya · Duy · Söyle — Paket 49: Canlı Sihirli Garaj Yıkama & Masal Terzisi Aynası UI Seti v2
 * Art Bible: #3D322C organik yuvarlak konturlar, kâğıt greni filtresi, Calm Tech sulu boya paleti.
 * 10 bağımsız UI SVG (2 16:9 Atölye Sahnesi + 4 Etkileşimli Araç + 4 Giysi/Araç Ödül Öğesi).
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="49" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const GARAGE_TAILOR_SCENES_2 = [
  {
    id: 'scene_bubble_wash_bay',
    tr: 'Köpüklü Sihirli Garaj İstasyonu',
    en: 'Bubble Magic Wash Bay',
    descTr: 'Gökkuşağı köpük kemeri, sıcak su damlaları ve parlak yıkama pisti',
  },
  {
    id: 'scene_tailor_mirror_stage',
    tr: 'Kadife Masal Terzisi Aynası',
    en: 'Velvet Storybook Tailor Mirror',
    descTr: 'Yıldızlı ahşap boy aynası, pastel kumaş topları ve kurdeleli giyinme köşesi',
  },
];

export const GARAGE_TAILOR_TOOLS_4 = [
  { id: 'tool_soap_sponge', tr: 'Köpük Süngeri', en: 'Sudsy Sponge', accent: '#F2CC6B', noteFreq: 523.25 },
  { id: 'tool_rainbow_hose', tr: 'Yağmur Hortumu', en: 'Gentle Water Hose', accent: '#73AECF', noteFreq: 587.33 },
  { id: 'tool_golden_scissors', tr: 'Yuvarlak Terzi Makası', en: 'Safe Craft Scissors', accent: '#E07A5F', noteFreq: 659.25 },
  { id: 'tool_star_ribbon_spool', tr: 'Yıldızlı Kurdele', en: 'Star Ribbon Spool', accent: '#B497D6', noteFreq: 783.99 },
];

export const GARAGE_TAILOR_ITEMS_4 = [
  { id: 'item_rainbow_cape', tr: 'Gökkuşağı Pelerini', en: 'Rainbow Cape', slot: 'cape', color: '#E07A5F' },
  { id: 'item_explorer_hat', tr: 'Kâşif Şapkası', en: 'Explorer Hat', slot: 'hat', color: '#81B29A' },
  { id: 'item_star_crown', tr: 'Yıldız Tacı', en: 'Star Crown', slot: 'hat', color: '#F2CC6B' },
  { id: 'item_sparkle_firetruck', tr: 'Pırıl İtfaiye', en: 'Sparkling Firetruck', slot: 'vehicle', color: '#D96B52' },
];

export function renderGarageTailorSceneSvg(sceneId, uid = 'p49') {
  const fId = `${uid}_${sceneId}_paper`;
  const gBg = `${uid}_${sceneId}_bg`;

  if (sceneId === 'scene_bubble_wash_bay') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#E7F5FB"/>
          <stop offset="100%" stop-color="#FDF7EB"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#${gBg})"/>
      <g filter="url(#${fId})">
        <!-- Wash Bay Rainbow Arch -->
        <path d="M180 540 L180 260 A460 220 0 0 1 1100 260 L1100 540" fill="none" stroke="#E07A5F" stroke-width="26" stroke-linecap="round"/>
        <path d="M210 540 L210 266 A430 194 0 0 1 1070 266 L1070 540" fill="none" stroke="#F2CC6B" stroke-width="22" stroke-linecap="round"/>
        <path d="M238 540 L238 272 A402 168 0 0 1 1042 272 L1042 540" fill="none" stroke="#73AECF" stroke-width="20" stroke-linecap="round"/>
        <path d="M168 540 L168 256 A472 232 0 0 1 1112 256 L1112 540" fill="none" stroke="${INK}" stroke-width="5"/>
        <!-- Wet Clean Floor -->
        <path d="M0 536 L1280 536 L1280 720 L0 720 Z" fill="#D5EAEF" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="640" cy="604" rx="340" ry="44" fill="#B6DCE6" opacity="0.65"/>
        <!-- Floating Soap Bubbles -->
        <circle cx="290" cy="212" r="28" fill="#FFFFFF" fill-opacity="0.72" stroke="#73AECF" stroke-width="4"/>
        <circle cx="980" cy="196" r="34" fill="#FFFFFF" fill-opacity="0.72" stroke="#73AECF" stroke-width="4"/>
        <circle cx="348" cy="316" r="18" fill="#FFFFFF" fill-opacity="0.78" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="932" cy="304" r="22" fill="#FFFFFF" fill-opacity="0.78" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="640" cy="140" r="24" fill="#FFFFFF" fill-opacity="0.75" stroke="#73AECF" stroke-width="4"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FBF5FD"/>
        <stop offset="100%" stop-color="#EFE4F4"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gBg})"/>
    <g filter="url(#${fId})">
      <!-- Wooden Floor -->
      <rect x="0" y="544" width="1280" height="176" fill="#DEC099" stroke="${INK}" stroke-width="5"/>
      <!-- Soft Velvet Curtains -->
      <path d="M0 0 L240 0 Q190 290 120 544 L0 544 Z" fill="#C49ED1" stroke="${INK}" stroke-width="5"/>
      <path d="M1280 0 L1040 0 Q1090 290 1160 544 L1280 544 Z" fill="#C49ED1" stroke="${INK}" stroke-width="5"/>
      <!-- Center Arched Storybook Mirror -->
      <path d="M404 568 L404 256 A236 184 0 0 1 876 256 L876 568 Z" fill="#E3BA82" stroke="${INK}" stroke-width="6"/>
      <path d="M434 552 L434 260 A206 154 0 0 1 846 260 L846 552 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
      <!-- Mirror Sparkle Diagonal -->
      <path d="M484 224 L560 156 M484 268 L600 164" stroke="#E7DDF4" stroke-width="10" stroke-linecap="round"/>
      <!-- Pastel Fabric Rolls (Left) -->
      <rect x="196" y="420" width="140" height="44" rx="22" fill="#EA9AB2" stroke="${INK}" stroke-width="4.5"/>
      <rect x="212" y="468" width="140" height="44" rx="22" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
      <rect x="196" y="516" width="140" height="44" rx="22" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
      <!-- Round Rug -->
      <ellipse cx="640" cy="618" rx="276" ry="52" fill="#F4DCE4" stroke="${INK}" stroke-width="4.5"/>
    </g>
  </svg>`;
}

export function renderGarageTailorToolSvg(toolId, uid = 'p49') {
  const fId = `${uid}_${toolId}_paper`;
  const gBg = `${uid}_${toolId}_bg`;
  let inner = '';

  if (toolId === 'tool_soap_sponge') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F7E5B8"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="52" y="72" width="116" height="80" rx="24" fill="#F4CC6A" stroke="${INK}" stroke-width="5"/>
        <circle cx="84" cy="102" r="7" fill="#DDA946"/>
        <circle cx="122" cy="126" r="8" fill="#DDA946"/>
        <circle cx="142" cy="96" r="6" fill="#DDA946"/>
        <circle cx="72" cy="66" r="14" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="96" cy="56" r="10" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="146" cy="64" r="12" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
      </g>`;
  } else if (toolId === 'tool_rainbow_hose') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D4EBF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M56 156 C56 116 96 116 112 94" fill="none" stroke="#81B29A" stroke-width="18" stroke-linecap="round"/>
        <path d="M56 156 C56 116 96 116 112 94" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <rect x="100" y="72" width="38" height="28" rx="10" fill="#E07A5F" stroke="${INK}" stroke-width="4.5" transform="rotate(-35 119 86)"/>
        <path d="M144 68 L168 54 M152 86 L178 82 M146 104 L168 114" stroke="#73AECF" stroke-width="6" stroke-linecap="round"/>
      </g>`;
  } else if (toolId === 'tool_golden_scissors') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF9F5"/>
          <stop offset="100%" stop-color="#F6DFD5"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <line x1="82" y1="126" x2="156" y2="62" stroke="#D9E2E8" stroke-width="14" stroke-linecap="round"/>
        <line x1="82" y1="126" x2="156" y2="62" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="94" y1="138" x2="164" y2="100" stroke="#D9E2E8" stroke-width="14" stroke-linecap="round"/>
        <line x1="94" y1="138" x2="164" y2="100" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="66" cy="134" r="18" fill="none" stroke="#E07A5F" stroke-width="9"/>
        <circle cx="66" cy="134" r="18" fill="none" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="94" cy="160" r="18" fill="none" stroke="#E07A5F" stroke-width="9"/>
        <circle cx="94" cy="160" r="18" fill="none" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="118" cy="104" r="6" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FAF6FD"/>
          <stop offset="100%" stop-color="#E7DDF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="66" y="54" width="88" height="18" rx="9" fill="#D5A679" stroke="${INK}" stroke-width="4.5"/>
        <rect x="66" y="148" width="88" height="18" rx="9" fill="#D5A679" stroke="${INK}" stroke-width="4.5"/>
        <rect x="76" y="72" width="68" height="76" rx="10" fill="#B497D6" stroke="${INK}" stroke-width="4.5"/>
        <path d="M110 88 L116 102 L131 104 L120 114 L123 128 L110 121 L97 128 L100 114 L89 104 L104 102 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${toolId}">${inner}</svg>`;
}

export function renderGarageTailorItemSvg(itemId, uid = 'p49') {
  const fId = `${uid}_${itemId}_paper`;
  const gBg = `${uid}_${itemId}_bg`;
  let inner = '';

  if (itemId === 'item_rainbow_cape') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F6E5D4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M78 62 Q110 78 142 62 L170 166 Q110 184 50 166 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M62 146 Q110 160 158 146" fill="none" stroke="#F2CC6B" stroke-width="9" stroke-linecap="round"/>
        <path d="M66 132 Q110 144 154 132" fill="none" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>
        <circle cx="110" cy="68" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>`;
  } else if (itemId === 'item_explorer_hat') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F5FBF6"/>
          <stop offset="100%" stop-color="#D7EBDD"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <ellipse cx="110" cy="136" rx="74" ry="22" fill="#81B29A" stroke="${INK}" stroke-width="5"/>
        <path d="M64 132 C64 76 156 76 156 132 Z" fill="#92BE9F" stroke="${INK}" stroke-width="5"/>
        <path d="M64 122 Q110 134 156 122" fill="none" stroke="#F2CC6B" stroke-width="10" stroke-linecap="round"/>
      </g>`;
  } else if (itemId === 'item_star_crown') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F7E5B8"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M46 152 L58 84 L92 116 L110 64 L128 116 L162 84 L174 152 Z" fill="#F4CC6A" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <circle cx="110" cy="126" r="10" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="76" cy="132" r="7" fill="#73AECF" stroke="${INK}" stroke-width="3"/>
        <circle cx="144" cy="132" r="7" fill="#81B29A" stroke="${INK}" stroke-width="3"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D7EBF4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <rect x="42" y="90" width="136" height="60" rx="18" fill="#E07A5F" stroke="${INK}" stroke-width="5"/>
        <rect x="118" y="100" width="46" height="28" rx="8" fill="#D5EFFA" stroke="${INK}" stroke-width="4"/>
        <rect x="52" y="76" width="84" height="14" rx="7" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
        <circle cx="76" cy="154" r="18" fill="#52463F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="146" cy="154" r="18" fill="#52463F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="76" cy="154" r="7" fill="#FFFDF8"/>
        <circle cx="146" cy="154" r="7" fill="#FFFDF8"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${itemId}">${inner}</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_GARAGE_TAILOR_PACK49 = {
    GARAGE_TAILOR_SCENES_2,
    GARAGE_TAILOR_TOOLS_4,
    GARAGE_TAILOR_ITEMS_4,
    renderGarageTailorSceneSvg,
    renderGarageTailorToolSvg,
    renderGarageTailorItemSvg,
  };
}
