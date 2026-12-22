/**
 * Boya · Duy · Söyle — Paket 72
 * Oyuncakçı Dükkânı, Bulutlu Masal Şatosu & Aile Ortak Yıldız Kavanozu UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Sıcak Ahşap Oyuncakçı Dükkânı, Bulutlu Masal Şatosu)
 * - 4 adet 320x320 ahşap şato bloğu (Temel Kemer, Orta Kule, Yıldızlı Duvar, Şato Çatısı)
 * - 4 adet 320x320 oyuncakçı dostu (Köpük Üfleyen Dost Ejderha, Tahta Lokomotif, Uykulu Peluş Ayı, Renkli Topaç)
 * + Dinamik üst üste dizilen ahşap şato kulesi üreticisi (renderCastleBlockTowerSvg)
 * + Dinamik kardeşler arası Aile Ortak Yıldız Kavanozu üreticisi (renderFamilyStarJarSvg)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  wood: '#C7966B',
  woodDeep: '#9E6E46',
  cream: '#FAF4E8',
  coral: '#D96B52',
  gold: '#F2CC6B',
  sage: '#7FB288',
  sky: '#7AB0D8',
  lavender: '#A08BC7',
  cloud: '#FFFDF8',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

export const TOYCASTLE_SCENES_2 = [
  {
    id: 'scene_wooden_toyshop',
    title: 'Sıcak Ahşap Oyuncakçı Dükkânı',
    subtitle: '4 ahşap bloğu üst üste diz, uykulu oyuncakları düzenli rafa yerleştir!',
  },
  {
    id: 'scene_cloud_fairy_castle',
    title: 'Bulutlu Masal Şatosu & Dost Ejderha',
    subtitle: 'Köpük üfleyen dost ejderhaya dokun ve bulutların üstünde şatonu yükselt!',
  },
];

export const CASTLE_BLOCKS_4 = [
  {
    id: 'castle_block_arch',
    step: 1,
    tr: '1. Temel Kemer Bloğu',
    en: 'Castle Arch Block',
    cheerTr: 'Sağlam ahşap kemer şatonun kapısını oluşturdu!',
    bg: '#FAF2E6',
    color: '#D9A77A',
  },
  {
    id: 'castle_block_tower',
    step: 2,
    tr: '2. Orta Kule Bloğu',
    en: 'Middle Tower Block',
    cheerTr: 'Pastel mavi kule bloğu tam ortaya dengeli yerleşti!',
    bg: '#ECF5FB',
    color: '#88B9DC',
  },
  {
    id: 'castle_block_starwall',
    step: 3,
    tr: '3. Yıldızlı Duvar Bloğu',
    en: 'Star Wall Block',
    cheerTr: 'Altın yıldızlı duvar şatoyu iyice yükseltti!',
    bg: '#F4EFFA',
    color: '#B5A1D6',
  },
  {
    id: 'castle_block_roof',
    step: 4,
    tr: '4. Şato Çatısı & Bayrak',
    en: 'Castle Roof & Flag',
    cheerTr: 'Kırmızı çatı ve masal bayrağıyla ahşap şato tamamlandı!',
    bg: '#FCEEE9',
    color: '#D96B52',
  },
];

export const SHOP_TOYS_4 = [
  {
    id: 'toy_bubble_dragon',
    tr: 'Köpük Üfleyen Ejderha',
    en: 'Bubble Dragon',
    factTr: 'Ateş yerine rengârenk sabun baloncukları üfleyen en yumuşak dost ejderha!',
    bg: '#EDF7EE',
  },
  {
    id: 'toy_wooden_train',
    tr: 'Tahta Lokomotif',
    en: 'Wooden Train',
    factTr: 'Çuf çuf diye masada dolaşıp oyun bitince rafına park eden tahta tren!',
    bg: '#FCEEE9',
  },
  {
    id: 'toy_plush_bear',
    tr: 'Uykulu Peluş Ayı',
    en: 'Sleepy Teddy',
    factTr: 'Yumuşacık kulaklarıyla uyku rafında arkadaşlarını bekleyen peluş ayı!',
    bg: '#FAF2E6',
  },
  {
    id: 'toy_spinning_top',
    tr: 'Renkli Topaç',
    en: 'Spinning Top',
    factTr: 'Döndükçe gökkuşağı çizgileri çıkaran neşeli ahşap topaç!',
    bg: '#EEF5FB',
  },
];

export function renderToyCastleSceneSvg(sceneId, uid = 'p72') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_cloud_fairy_castle') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bulutlu Masal Şatosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_csky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#C8DCF5"/>
      <stop offset="55%" stop-color="#E6E1F6"/>
      <stop offset="100%" stop-color="#FDF4E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_csky)"/>
    <!-- Pastel Sky Rainbow & Stars -->
    <path d="M180 430 A460 320 0 0 1 1100 430" fill="none" stroke="${C.gold}" stroke-width="22" opacity="0.5"/>
    <path d="M210 430 A430 295 0 0 1 1070 430" fill="none" stroke="${C.sky}" stroke-width="22" opacity="0.45"/>
    <circle cx="240" cy="128" r="7" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="1040" cy="112" r="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
    <!-- Fluffy Cloud Kingdom Base -->
    <path d="M-20 560 Q110 465 245 520 Q365 440 520 505 Q645 450 785 510 Q940 440 1075 515 Q1200 470 1300 545 L1300 720 L-20 720 Z" fill="${C.cloud}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Distant Pastel Spires Left & Right -->
    <rect x="135" y="340" width="76" height="175" rx="12" fill="#E8E1F4" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="124,340 173,262 222,340" fill="${C.lavender}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="1065" y="348" width="76" height="168" rx="12" fill="#E2F0FA" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="1054,348 1103,270 1152,348" fill="${C.sky}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcak Ahşap Oyuncakçı Dükkânı">
  <defs>
    ${f}
    <linearGradient id="${uid}_shopwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF0DC"/>
      <stop offset="100%" stop-color="#EFD9B8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_shopwall)"/>
    <!-- Striped Awning Top -->
    <path d="M0 0 L1280 0 L1280 76 Q1200 104 1120 76 Q1040 104 960 76 Q880 104 800 76 Q720 104 640 76 Q560 104 480 76 Q400 104 320 76 Q240 104 160 76 Q80 104 0 76 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Left Wooden Toy Shelves -->
    <rect x="78" y="168" width="290" height="22" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="78" y="302" width="290" height="22" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Right Sunny Shop Window -->
    <rect x="910" y="148" width="292" height="230" rx="26" fill="#D5EDF8" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1120" cy="204" r="32" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="1056" y1="148" x2="1056" y2="378" stroke="${C.woodDeep}" stroke-width="10"/>
    <line x1="910" y1="263" x2="1202" y2="263" stroke="${C.woodDeep}" stroke-width="10"/>
    <!-- Play Table Surface -->
    <rect x="0" y="495" width="1280" height="225" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="190" y="535" width="900" height="145" rx="28" fill="#F8EBD6" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 10"/>
  </g>
</svg>`;
}

export function renderCastleBlockSvg(blockId, uid = 'p72b') {
  const item = CASTLE_BLOCKS_4.find((b) => b.id === blockId) || CASTLE_BLOCKS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'castle_block_arch') {
    art = `
      <rect x="64" y="114" width="192" height="132" rx="18" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M120 246 L120 176 A40 40 0 0 1 200 176 L200 246 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'castle_block_tower') {
    art = `
      <rect x="86" y="96" width="148" height="150" rx="18" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="136" y="138" width="48" height="62" rx="24" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else if (item.id === 'castle_block_starwall') {
    art = `
      <rect x="74" y="112" width="172" height="126" rx="18" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,136 170,158 194,160 176,176 181,200 160,188 139,200 144,176 126,160 150,158" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    art = `
      <line x1="160" y1="62" x2="160" y2="122" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="160,66 218,84 160,102" fill="${C.gold}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="74,234 160,110 246,234" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderShopToySvg(toyId, uid = 'p72t') {
  const item = SHOP_TOYS_4.find((t) => t.id === toyId) || SHOP_TOYS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'toy_bubble_dragon') {
    art = `
      <!-- Cute Friendly Green Bubble Dragon -->
      <ellipse cx="144" cy="196" rx="56" ry="44" fill="${C.sage}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="148" cy="204" rx="32" ry="26" fill="${C.gold}"/>
      <circle cx="132" cy="134" r="38" fill="${C.sage}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="108,100 120,76 134,98" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="144" cy="126" r="5.5" fill="${C.ink}"/>
      <path d="M132 146 Q146 156 160 146" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Pastel Soap Bubbles -->
      <circle cx="204" cy="136" r="15" fill="#DFF2FC" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="236" cy="104" r="22" fill="#F6E6F9" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="230" cy="96" r="5" fill="${C.paper}"/>`;
  } else if (item.id === 'toy_wooden_train') {
    art = `
      <rect x="78" y="130" width="164" height="78" rx="18" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="164" y="88" width="70" height="54" rx="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="96" y="96" width="28" height="38" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="114" cy="218" r="24" fill="${C.woodDeep}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="218" r="24" fill="${C.woodDeep}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="114" cy="218" r="8" fill="${C.gold}"/><circle cx="204" cy="218" r="8" fill="${C.gold}"/>`;
  } else if (item.id === 'toy_plush_bear') {
    art = `
      <circle cx="114" cy="96" r="24" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="96" r="24" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="132" r="50" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="214" rx="54" ry="44" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="144" rx="22" ry="16" fill="#F6E5CE"/>
      <circle cx="144" cy="124" r="5" fill="${C.ink}"/><circle cx="176" cy="124" r="5" fill="${C.ink}"/>
      <circle cx="160" cy="138" r="6" fill="${C.ink}"/>`;
  } else {
    art = `
      <rect x="150" y="68" width="20" height="44" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="82,148 238,148 160,256" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <ellipse cx="160" cy="148" rx="78" ry="26" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="112" y1="188" x2="208" y2="188" stroke="${C.coral}" stroke-width="12" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderCastleBlockTowerSvg(stackedCount = 0, bubbleCount = 0, uid = 'tw72') {
  const f = paperFilter(`${uid}_tower`);
  const clamped = Math.max(0, Math.min(4, stackedCount));
  const bubbles = Math.min(5, bubbleCount);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 320" role="img" aria-label="Ahşap Blok Şato Kulesi">
  <defs>${f}</defs>
  <g filter="url(#${uid}_tower_paper)">
    <!-- Soft Play Mat Base -->
    <ellipse cx="180" cy="292" rx="132" ry="18" fill="#E6D2B5" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Block 1: Arch Base -->
    ${
      clamped >= 1
        ? `<rect x="92" y="218" width="176" height="72" rx="14" fill="#D9A77A" stroke="${C.ink}" stroke-width="6"/>
           <path d="M148 290 L148 250 A32 32 0 0 1 212 250 L212 290 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>`
        : `<rect x="92" y="218" width="176" height="72" rx="14" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8" opacity="0.35"/>`
    }
    <!-- Block 2: Middle Tower -->
    ${
      clamped >= 2
        ? `<rect x="114" y="156" width="132" height="62" rx="12" fill="#88B9DC" stroke="${C.ink}" stroke-width="6"/>
           <rect x="164" y="172" width="32" height="32" rx="16" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`
        : ''
    }
    <!-- Block 3: Star Wall -->
    ${
      clamped >= 3
        ? `<rect x="128" y="102" width="104" height="54" rx="12" fill="#B5A1D6" stroke="${C.ink}" stroke-width="6"/>
           <polygon points="180,112 186,125 200,126 189,135 192,148 180,141 168,148 171,135 160,126 174,125" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>`
        : ''
    }
    <!-- Block 4: Castle Roof & Waving Flag -->
    ${
      clamped >= 4
        ? `<line x1="180" y1="22" x2="180" y2="58" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
           <polygon points="180,24 226,38 180,52" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
           <polygon points="116,102 180,44 244,102" fill="${C.coral}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`
        : ''
    }
    <!-- Floating Dragon Bubbles -->
    ${bubbles >= 1 ? `<circle cx="62" cy="176" r="14" fill="#DFF2FC" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>` : ''}
    ${bubbles >= 2 ? `<circle cx="304" cy="144" r="18" fill="#F6E6F9" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>` : ''}
    ${bubbles >= 3 ? `<circle cx="76" cy="96" r="16" fill="#FEF5D6" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>` : ''}
    ${bubbles >= 4 ? `<circle cx="292" cy="76" r="14" fill="#E3F7EC" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>` : ''}
    ${bubbles >= 5 ? `<circle cx="118" cy="54" r="12" fill="#DFF2FC" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>` : ''}
  </g>
</svg>`;
}

export function renderFamilyStarJarSvg(totalStars = 0, siblingCount = 1, uid = 'jar72') {
  const f = paperFilter(`${uid}_jar`);
  const starPositions = [
    [124, 248, '#F2CC6B'],
    [164, 254, '#E89B5B'],
    [200, 244, '#88B9DC'],
    [142, 224, '#D96B52'],
    [182, 222, '#F2CC6B'],
    [120, 202, '#A08BC7'],
    [160, 198, '#81B87A'],
    [198, 196, '#F2CC6B'],
    [138, 174, '#88B9DC'],
    [178, 172, '#E89B5B'],
    [158, 148, '#F2CC6B'],
    [126, 146, '#D96B52'],
    [192, 144, '#A08BC7'],
    [158, 122, '#F2CC6B'],
  ];
  const visibleStars = Math.min(starPositions.length, Math.max(1, Math.ceil(totalStars / 2)));

  const starMarkup = starPositions
    .slice(0, visibleStars)
    .map(([cx, cy, color]) => {
      return `<polygon points="${cx},${cy - 13} ${cx + 4},${cy - 4} ${cx + 13},${cy - 3} ${cx + 6},${cy + 4} ${cx + 8},${cy + 13} ${cx},${cy + 8} ${cx - 8},${cy + 13} ${cx - 6},${cy + 4} ${cx - 13},${cy - 3} ${cx - 4},${cy - 4}" fill="${color}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Aile Ortak Yıldız Kavanozu">
  <defs>${f}</defs>
  <g filter="url(#${uid}_jar_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="#FFF9EE" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Jar Lid -->
    <rect x="104" y="54" width="112" height="28" rx="10" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="116" y="78" width="88" height="16" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Glass Jar Body -->
    <rect x="86" y="92" width="148" height="184" rx="38" fill="#EFF7FB" stroke="${C.ink}" stroke-width="6.5"/>
    <!-- Accumulated Stars -->
    ${starMarkup}
    <!-- Soft Glass Shine -->
    <path d="M106 124 L106 236" stroke="${C.paper}" stroke-width="8" stroke-linecap="round" opacity="0.75"/>
    <!-- Sibling Heart Tag -->
    <rect x="218" y="218" width="66" height="44" rx="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <text x="251" y="246" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="${C.paper}">${siblingCount}♥</text>
  </g>
</svg>`;
}

export function playToyCastleCue(kind = 'stack') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'fanfare'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'bubble'
          ? [740.0, 987.77, 1174.66]
          : kind === 'tidy'
            ? [440.0, 554.37, 659.25]
            : [392.0, 523.25];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'bubble' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK72_TOYSHOP_CASTLE_STARJAR = {
  id: '72-oyuncakci-sato-ve-aile-kavanozu-v2',
  title: 'Oyuncakçı Dükkânı, Bulutlu Masal Şatosu & Aile Ortak Yıldız Kavanozu UI Seti v2',
  scenes: TOYCASTLE_SCENES_2,
  blocks: CASTLE_BLOCKS_4,
  toys: SHOP_TOYS_4,
};
