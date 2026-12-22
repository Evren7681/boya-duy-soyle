/**
 * Boya · Duy · Söyle — Paket 43: Canlı Boyama Atölyesi & Fırça Stüdyosu UI Seti v2
 * Art Bible: #3D322C organik yuvarlak konturlar, kâğıt greni filtresi, Calm Tech sulu boya paleti.
 * 10 bağımsız UI SVG (4 Fırça & Araç + 2 16:9 Şövale Sahnesi + 4 Dokunsal Eylem Madalyonu)
 * + 3 canlı dokun-boya interaktif sahne + Web Audio boya tınısı.
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="17" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const PAINT_TOOLS_4 = [
  {
    id: 'tool_wax_crayon',
    tr: 'Mum Boya',
    en: 'Wax Crayon',
    brushKey: 'crayon',
    accent: '#D97B59',
    noteFreq: 523.25,
    descTr: 'Yumuşak dokulu klasik pastel mum boya',
  },
  {
    id: 'tool_watercolor_brush',
    tr: 'Sulu Boya',
    en: 'Watercolor Brush',
    brushKey: 'watercolor',
    accent: '#68A6B8',
    noteFreq: 587.33,
    descTr: 'Kâğıda yayılan hafif sulu boya fırçası',
  },
  {
    id: 'tool_magic_sparkle_wand',
    tr: 'Simli Kalem',
    en: 'Sparkle Pen',
    brushKey: 'sparkle',
    accent: '#E8B858',
    noteFreq: 659.25,
    descTr: 'Altın yıldız tozlu neşeli ışıltı kalemi',
  },
  {
    id: 'tool_rainbow_stamp',
    tr: 'Gökkuşağı',
    en: 'Rainbow Stamp',
    brushKey: 'rainbow',
    accent: '#9A86C8',
    noteFreq: 783.99,
    descTr: 'Tek dokunuşla pastel gökkuşağı geçişi',
  },
];

export const PAINT_EASELS_2 = [
  {
    id: 'easel_sunny_atelier',
    tr: 'Güneşli Boyama Şövalesi',
    en: 'Sunny Painting Atelier',
    mode: 'day',
    descTr: 'Ahşap sanat masası, fırça kavanozu ve güneşli pencere',
  },
  {
    id: 'easel_evening_glow',
    tr: 'Akşam Fenerli Çizim Masası',
    en: 'Evening Lantern Drawing Desk',
    mode: 'evening',
    descTr: 'Sakin akşam penceresi, sıcak kâğıt fener ve yumuşak ışık',
  },
];

export const PAINT_ACTIONS_4 = [
  {
    id: 'action_undo_feather',
    tr: 'Geri Al',
    en: 'Undo Feather',
    role: 'undo',
    accent: '#6BA3BE',
  },
  {
    id: 'action_magic_wand_fill',
    tr: 'Sürpriz Renk',
    en: 'Surprise Color Die',
    role: 'surprise',
    accent: '#E8B858',
  },
  {
    id: 'action_gallery_frame',
    tr: 'Sergiye As',
    en: 'Save to Gallery',
    role: 'save',
    accent: '#7EA987',
  },
  {
    id: 'action_clear_cloud',
    tr: 'Temiz Sayfa',
    en: 'Clear Cloud',
    role: 'clear',
    accent: '#D98A7A',
  },
];

export const STUDIO_PALETTE_8 = [
  { id: 'terracotta', tr: 'Kiremit Turuncu', hex: '#E07A5F', note: 523.25 },
  { id: 'honey', tr: 'Bal Sarısı', hex: '#F2CC6B', note: 587.33 },
  { id: 'sage', tr: 'Adaçayı Yeşili', hex: '#81B29A', note: 659.25 },
  { id: 'sky', tr: 'Gökyüzü Mavisi', hex: '#73AECF', note: 698.46 },
  { id: 'lavender', tr: 'Masal Lavantası', hex: '#B497D6', note: 783.99 },
  { id: 'blossom', tr: 'Şeftali Pembe', hex: '#EA9AB2', note: 880.0 },
  { id: 'cocoa', tr: 'Fındık Kahve', hex: '#B58463', note: 493.88 },
  { id: 'cream', tr: 'Bulut Kremi', hex: '#FFF6E8', note: 440.0 },
];

export function renderPaintToolSvg(toolId, uid = 'p43') {
  const fId = `${uid}_${toolId}_paper`;
  const gBg = `${uid}_${toolId}_bg`;
  const gBody = `${uid}_${toolId}_body`;

  let bodyMarkup = '';
  if (toolId === 'tool_wax_crayon') {
    bodyMarkup = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#FFF9F0"/>
          <stop offset="100%" stop-color="#F6E5D4"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EB8E6E"/>
          <stop offset="100%" stop-color="#C86346"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})" transform="translate(110 112) rotate(-35)">
        <path d="M-24 -62 L0 -96 L24 -62 Z" fill="#D97254" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="-26" y="-62" width="52" height="126" rx="10" fill="url(#${gBody})" stroke="${INK}" stroke-width="5"/>
        <rect x="-26" y="-34" width="52" height="72" fill="#FFF7EB" stroke="${INK}" stroke-width="4"/>
        <path d="M-26 -20 Q-13 -27 0 -20 T26 -20" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M-26 24 Q-13 17 0 24 T26 24" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 -8 L4 1 L13 2 L6 8 L8 17 L0 12 L-8 17 L-6 8 L-13 2 L-4 1 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <circle cx="52" cy="164" r="7" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      <circle cx="168" cy="54" r="5" fill="#81B29A" stroke="${INK}" stroke-width="2.5"/>`;
  } else if (toolId === 'tool_watercolor_brush') {
    bodyMarkup = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#F6FBFC"/>
          <stop offset="100%" stop-color="#DCECF1"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E7C69C"/>
          <stop offset="100%" stop-color="#C3986B"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})" transform="translate(110 112) rotate(-36)">
        <path d="M-18 -46 C-24 -76 -12 -96 0 -102 C16 -88 24 -70 18 -46 Z" fill="#68A6B8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-5 -84 C0 -76 4 -66 2 -54" fill="none" stroke="#E9F7FA" stroke-width="4" stroke-linecap="round"/>
        <rect x="-18" y="-46" width="36" height="24" rx="5" fill="#E6C36E" stroke="${INK}" stroke-width="4.5"/>
        <line x1="-17" y1="-34" x2="17" y2="-34" stroke="${INK}" stroke-width="3"/>
        <path d="M-15 -22 L15 -22 L11 72 C10 82 -10 82 -11 72 Z" fill="url(#${gBody})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <path d="M46 154 C46 144 57 136 60 128 C63 136 74 144 74 154 C74 162 68 168 60 168 C52 168 46 162 46 154 Z" fill="#73AECF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="166" cy="156" r="8" fill="#81B29A" opacity="0.65"/>`;
  } else if (toolId === 'tool_magic_sparkle_wand') {
    bodyMarkup = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F7E8BD"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FCE08A"/>
          <stop offset="100%" stop-color="#E5AE49"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M56 166 L124 98" stroke="#C5905B" stroke-width="18" stroke-linecap="round"/>
        <path d="M56 166 L124 98" stroke="${INK}" stroke-width="22" stroke-linecap="round" opacity="0.18"/>
        <path d="M52 162 L120 94" stroke="#E0A970" stroke-width="14" stroke-linecap="round"/>
        <path d="M52 162 L120 94" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M132 42 L143 69 L172 72 L150 91 L156 119 L132 104 L108 119 L114 91 L92 72 L121 69 Z" fill="url(#${gBody})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="132" cy="82" r="9" fill="#FFF8E2"/>
        <path d="M62 56 L66 66 L76 70 L66 74 L62 84 L58 74 L48 70 L58 66 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M158 144 L161 151 L168 154 L161 157 L158 164 L155 157 L148 154 L155 151 Z" fill="#EA9AB2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="88" cy="48" r="5" fill="#73AECF" stroke="${INK}" stroke-width="2.5"/>
      </g>`;
  } else {
    bodyMarkup = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#FAF7FD"/>
          <stop offset="100%" stop-color="#E7DEF4"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#E5BC8B"/>
          <stop offset="100%" stop-color="#C1915E"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M88 64 C88 46 132 46 132 64 C132 76 122 86 122 100 L98 100 C98 86 88 76 88 64 Z" fill="url(#${gBody})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="52" y="98" width="116" height="24" rx="11" fill="#D9A875" stroke="${INK}" stroke-width="5"/>
        <rect x="58" y="122" width="104" height="14" rx="6" fill="#B497D6" stroke="${INK}" stroke-width="4.5"/>
        <path d="M60 174 A50 40 0 0 1 160 174" fill="none" stroke="#E07A5F" stroke-width="9" stroke-linecap="round"/>
        <path d="M71 174 A39 30 0 0 1 149 174" fill="none" stroke="#F2CC6B" stroke-width="9" stroke-linecap="round"/>
        <path d="M82 174 A28 21 0 0 1 138 174" fill="none" stroke="#81B29A" stroke-width="9" stroke-linecap="round"/>
        <path d="M93 174 A17 13 0 0 1 127 174" fill="none" stroke="#73AECF" stroke-width="8" stroke-linecap="round"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${toolId}">${bodyMarkup}</svg>`;
}

export function renderPaintEaselSvg(easelId, uid = 'p43') {
  const fId = `${uid}_${easelId}_paper`;
  const gWall = `${uid}_${easelId}_wall`;
  const gDesk = `${uid}_${easelId}_desk`;
  const gWin = `${uid}_${easelId}_win`;
  const isEvening = easelId === 'easel_evening_glow';

  const wallStart = isEvening ? '#394165' : '#FAF3E7';
  const wallEnd = isEvening ? '#29304C' : '#F1E2CC';
  const deskStart = isEvening ? '#8E6B4F' : '#DFB98C';
  const deskEnd = isEvening ? '#6B4F39' : '#C39464';
  const winStart = isEvening ? '#202640' : '#B9E2F5';
  const winEnd = isEvening ? '#4B5580' : '#EBF7FD';

  const windowDetails = isEvening
    ? `<circle cx="152" cy="126" r="28" fill="#FBE39E" stroke="${INK}" stroke-width="4"/>
       <circle cx="164" cy="118" r="24" fill="#2A3254"/>
       <circle cx="222" cy="108" r="4" fill="#FFF7D6"/>
       <circle cx="256" cy="144" r="3.5" fill="#FFF7D6"/>
       <circle cx="110" cy="176" r="3" fill="#FFF7D6"/>`
    : `<circle cx="144" cy="122" r="28" fill="#F6D57A" stroke="${INK}" stroke-width="4"/>
       <path d="M196 154 Q212 136 232 146 Q248 136 262 152 Q272 162 256 168 L194 168 Q184 164 196 154 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3.5"/>`;

  const lampOrBunting = isEvening
    ? `<line x1="1120" y1="0" x2="1120" y2="118" stroke="${INK}" stroke-width="4"/>
       <ellipse cx="1120" cy="166" rx="46" ry="52" fill="#F8D286" stroke="${INK}" stroke-width="4.5"/>
       <ellipse cx="1120" cy="166" rx="22" ry="48" fill="#FCE5AD" opacity="0.65"/>
       <circle cx="1120" cy="166" r="92" fill="#F8D286" opacity="0.16"/>`
    : `<path d="M360 32 Q640 88 920 32" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <polygon points="430,48 468,54 446,96" fill="#E07A5F" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="518,62 558,66 536,108" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="610,68 650,68 630,112" fill="#81B29A" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="702,65 742,61 724,106" fill="#73AECF" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="794,54 832,48 816,94" fill="#B497D6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${easelId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gWall}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${wallStart}"/>
        <stop offset="100%" stop-color="${wallEnd}"/>
      </linearGradient>
      <linearGradient id="${gDesk}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${deskStart}"/>
        <stop offset="100%" stop-color="${deskEnd}"/>
      </linearGradient>
      <linearGradient id="${gWin}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${winStart}"/>
        <stop offset="100%" stop-color="${winEnd}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gWall})"/>
    <g filter="url(#${fId})">
      <!-- Storybook Window -->
      <rect x="74" y="64" width="224" height="210" rx="28" fill="url(#${gWin})" stroke="${INK}" stroke-width="6"/>
      ${windowDetails}
      <line x1="186" y1="64" x2="186" y2="274" stroke="${INK}" stroke-width="5"/>
      <line x1="74" y1="176" x2="298" y2="176" stroke="${INK}" stroke-width="5"/>
      <rect x="62" y="268" width="248" height="22" rx="10" fill="#E8D8C3" stroke="${INK}" stroke-width="5"/>

      ${lampOrBunting}

      <!-- Wooden Art Table -->
      <path d="M0 548 Q640 526 1280 548 L1280 720 L0 720 Z" fill="url(#${gDesk})" stroke="${INK}" stroke-width="6"/>
      <path d="M40 600 Q340 588 640 598 T1240 596" fill="none" stroke="${INK}" stroke-width="3" opacity="0.18"/>

      <!-- Wooden Easel Stand & Main Canvas Slot -->
      <path d="M424 134 L856 134 L886 584 L394 584 Z" fill="#C99663" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="336" y="106" width="608" height="444" rx="28" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/>
      <rect x="356" y="126" width="568" height="404" rx="18" fill="none" stroke="#E8DAC6" stroke-width="3" stroke-dasharray="10 10"/>
      <!-- Wooden clip at top -->
      <rect x="576" y="88" width="128" height="36" rx="12" fill="#E8B858" stroke="${INK}" stroke-width="5"/>
      <circle cx="640" cy="106" r="6" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <!-- Easel ledge -->
      <rect x="316" y="544" width="648" height="28" rx="12" fill="#B5804D" stroke="${INK}" stroke-width="5.5"/>

      <!-- Mason Jar with Brushes (Left) -->
      <g transform="translate(152 444)">
        <line x1="18" y1="-44" x2="28" y2="34" stroke="#E07A5F" stroke-width="11" stroke-linecap="round"/>
        <line x1="42" y1="-56" x2="40" y2="34" stroke="#73AECF" stroke-width="11" stroke-linecap="round"/>
        <line x1="66" y1="-38" x2="54" y2="34" stroke="#F2CC6B" stroke-width="11" stroke-linecap="round"/>
        <rect x="6" y="24" width="76" height="96" rx="20" fill="#E3F2F7" fill-opacity="0.88" stroke="${INK}" stroke-width="5"/>
        <rect x="14" y="12" width="60" height="16" rx="6" fill="#D9C7B0" stroke="${INK}" stroke-width="4.5"/>
        <path d="M12 72 Q44 64 76 72 L76 106 Q76 116 64 116 L24 116 Q12 116 12 106 Z" fill="#8CC5D9" opacity="0.55"/>
      </g>

      <!-- Potted Plant (Right) -->
      <g transform="translate(1038 438)">
        <path d="M48 48 C18 20 12 -18 36 -26 C54 -32 58 6 54 44" fill="#81B29A" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M56 48 C84 14 96 -14 74 -24 C56 -32 52 8 54 44" fill="#6D9D86" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M52 46 C50 6 48 -36 62 -40 C74 -44 68 8 56 46" fill="#9AC4AE" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M16 46 L90 46 L80 120 Q53 128 26 120 Z" fill="#D98261" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="10" y="38" width="86" height="18" rx="8" fill="#E69575" stroke="${INK}" stroke-width="5"/>
      </g>
    </g>
  </svg>`;
}

export function renderPaintActionSvg(actionId, uid = 'p43') {
  const fId = `${uid}_${actionId}_paper`;
  const gBg = `${uid}_${actionId}_bg`;

  let inner = '';
  if (actionId === 'action_undo_feather') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F6FBFE"/>
          <stop offset="100%" stop-color="#DAEBF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M150 132 C154 88 122 66 76 74" fill="none" stroke="#6BA3BE" stroke-width="14" stroke-linecap="round"/>
        <path d="M150 132 C154 88 122 66 76 74" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M90 52 L64 76 L92 98" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M72 152 C92 126 126 118 152 126 C138 152 108 164 72 152 Z" fill="#A5D2E6" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      </g>`;
  } else if (actionId === 'action_magic_wand_fill') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF0"/>
          <stop offset="100%" stop-color="#F7E4B4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="56" y="56" width="108" height="108" rx="26" fill="#FFF8EA" stroke="${INK}" stroke-width="5.5" transform="rotate(-8 110 110)"/>
        <circle cx="86" cy="88" r="12" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="134" cy="84" r="12" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="90" cy="134" r="12" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="136" cy="130" r="12" fill="#B497D6" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="111" cy="110" r="9" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      </g>`;
  } else if (actionId === 'action_gallery_frame') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F5FBF6"/>
          <stop offset="100%" stop-color="#D7EBDC"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M84 56 L110 38 L136 56" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="110" cy="38" r="6" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
        <rect x="54" y="56" width="112" height="106" rx="18" fill="#DFB27D" stroke="${INK}" stroke-width="5.5"/>
        <rect x="68" y="70" width="84" height="78" rx="10" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        <path d="M70 132 Q96 106 116 122 Q134 108 150 132 L150 146 L70 146 Z" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="96" cy="96" r="13" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF8F5"/>
          <stop offset="100%" stop-color="#F4DFD8"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M54 134 C42 134 38 114 52 106 C50 82 76 70 96 82 C108 64 142 66 150 88 C170 90 176 116 160 132 C154 136 66 136 54 134 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="94" cy="108" r="4" fill="${INK}"/>
        <circle cx="126" cy="108" r="4" fill="${INK}"/>
        <path d="M104 116 Q110 123 116 116" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="84" cy="116" r="5" fill="#EA9AB2" opacity="0.65"/>
        <circle cx="136" cy="116" r="5" fill="#EA9AB2" opacity="0.65"/>
        <path d="M74 156 L146 156" stroke="#E07A5F" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 10"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${actionId}">${inner}</svg>`;
}

export const INTERACTIVE_COLORING_SCENES_3 = [
  {
    id: 'rocket_bobo',
    tr: 'Yıldız Roketi',
    ageBand: '3-4',
    regions: [
      { id: 'nose', label: 'Burun', d: 'M180 40 C150 76 136 108 136 132 L224 132 C224 108 210 76 180 40 Z', defaultFill: '#FFF9F0' },
      { id: 'body', label: 'Gövde', d: 'M136 132 L224 132 L224 246 C224 260 136 260 136 246 Z', defaultFill: '#FFFDF8' },
      { id: 'window', label: 'Pencere', d: 'M180 158 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0', defaultFill: '#EBF6FC' },
      { id: 'fin_l', label: 'Sol Kanat', d: 'M136 196 C100 208 86 242 96 264 L136 246 Z', defaultFill: '#FFF5EB' },
      { id: 'fin_r', label: 'Sağ Kanat', d: 'M224 196 C260 208 274 242 264 264 L224 246 Z', defaultFill: '#FFF5EB' },
      { id: 'flame', label: 'Yıldız Alevi', d: 'M152 256 C152 290 170 308 180 318 C190 308 208 290 208 256 Z', defaultFill: '#FFF8E2' },
    ],
  },
  {
    id: 'meadow_butterfly',
    tr: 'Çayır Kelebeği',
    ageBand: '3-4',
    regions: [
      { id: 'wing_tl', label: 'Sol Üst Kanat', d: 'M172 162 C110 80 42 106 58 170 C70 206 136 198 172 180 Z', defaultFill: '#FFF9F0' },
      { id: 'wing_tr', label: 'Sağ Üst Kanat', d: 'M188 162 C250 80 318 106 302 170 C290 206 224 198 188 180 Z', defaultFill: '#FFF9F0' },
      { id: 'wing_bl', label: 'Sol Alt Kanat', d: 'M172 184 C118 194 74 236 102 272 C132 302 166 254 174 214 Z', defaultFill: '#FFFDF8' },
      { id: 'wing_br', label: 'Sağ Alt Kanat', d: 'M188 184 C242 194 286 236 258 272 C228 302 194 254 186 214 Z', defaultFill: '#FFFDF8' },
      { id: 'body', label: 'Gövde', d: 'M170 120 C170 104 190 104 190 120 L190 246 C190 264 170 264 170 246 Z', defaultFill: '#F7EFE4' },
    ],
  },
  {
    id: 'cozy_castle',
    tr: 'Masal Şatosu',
    ageBand: '5-7',
    regions: [
      { id: 'tower_l', label: 'Sol Kule', d: 'M78 148 L138 148 L138 286 L78 286 Z', defaultFill: '#FFFDF8' },
      { id: 'roof_l', label: 'Sol Çatı', d: 'M70 148 L108 82 L146 148 Z', defaultFill: '#FFF5EB' },
      { id: 'tower_r', label: 'Sağ Kule', d: 'M222 148 L282 148 L282 286 L222 286 Z', defaultFill: '#FFFDF8' },
      { id: 'roof_r', label: 'Sağ Çatı', d: 'M214 148 L252 82 L290 148 Z', defaultFill: '#FFF5EB' },
      { id: 'wall', label: 'Orta Duvar', d: 'M138 176 L222 176 L222 286 L138 286 Z', defaultFill: '#FFF9F0' },
      { id: 'door', label: 'Kemere Kapı', d: 'M158 286 L158 232 C158 208 202 208 202 232 L202 286 Z', defaultFill: '#F4E6D5' },
    ],
  },
];

export function playPaintTapCue(freq = 587.33, brushKey = 'crayon') {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = brushKey === 'sparkle' ? 'triangle' : brushKey === 'watercolor' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    if (brushKey === 'rainbow' || brushKey === 'sparkle') {
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.14);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
    setTimeout(() => ctx.close().catch(() => {}), 350);
  } catch {
    // Sessiz devam
  }
}

if (typeof window !== 'undefined') {
  window.BDS_PAINT_STUDIO_PACK43 = {
    PAINT_TOOLS_4,
    PAINT_EASELS_2,
    PAINT_ACTIONS_4,
    STUDIO_PALETTE_8,
    INTERACTIVE_COLORING_SCENES_3,
    renderPaintToolSvg,
    renderPaintEaselSvg,
    renderPaintActionSvg,
    playPaintTapCue,
  };
}
