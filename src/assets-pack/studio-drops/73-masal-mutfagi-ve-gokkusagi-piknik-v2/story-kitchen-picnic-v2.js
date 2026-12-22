/**
 * Boya · Duy · Söyle — Paket 73
 * Masal Mutfağı & Gökkuşağı Piknik Sepeti UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Masal Mutfağı, Çiçekli Gökkuşağı Piknik Örtüsü)
 * - 4 adet 320x320 taze tarif malzemesi (Çilek, Altın Bal, Muz Dilimi, Yaban Mersini)
 * - 4 adet 320x320 piknik sepeti ikramı (Papatya Çayı, Meyveli Sandviç, Çilekli Kek, Hasır Piknik Sepeti)
 * + Dinamik karıştırma kâsesi (renderRecipeBowlSvg) & eğlenceli tadım tepkisi (evaluateKitchenMix)
 * + Sıcak mutfak çırpıcı & zil WebAudio ipucu (playKitchenPicnicCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  cream: '#FAF4E8',
  wood: '#C7966B',
  woodDeep: '#9B6C45',
  coral: '#D96B52',
  berry: '#C95462',
  gold: '#F2C95D',
  honey: '#E5A13E',
  blue: '#6D8EC9',
  sage: '#78AD7A',
  sageDeep: '#4F8457',
  sky: '#CBE8F8',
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

export const KITCHEN_SCENES_2 = [
  {
    id: 'scene_sunny_story_kitchen',
    title: 'Güneşli Masal Mutfağı',
    subtitle: 'Taze malzemeleri kâseye at, karıştır ve neşeli tadım sürprizini keşfet!',
  },
  {
    id: 'scene_rainbow_picnic_blanket',
    title: 'Çiçekli Gökkuşağı Piknik Örtüsü',
    subtitle: '4 lezzetli piknik ikramını hasır sepetten çıkarıp örtüye yerleştir!',
  },
];

export const KITCHEN_INGREDIENTS_4 = [
  {
    id: 'ing_strawberry',
    tr: 'Taze Çilek',
    en: 'Fresh Strawberry',
    noteTr: 'Mis kokulu kırmızı çilekler kâseye tatlı bir renk kattı!',
    color: '#D9626E',
    bg: '#FCEEF0',
  },
  {
    id: 'ing_golden_honey',
    tr: 'Altın Çiçek Balı',
    en: 'Golden Honey',
    noteTr: 'Arı dostlarımızın altın balı tarifi yumuşacık yaptı!',
    color: '#E8A842',
    bg: '#FDF5E2',
  },
  {
    id: 'ing_banana_slice',
    tr: 'Tatlı Muz Dilimi',
    en: 'Banana Slice',
    noteTr: 'Güneş sarısı muz dilimleri kâseye enerji doldurdu!',
    color: '#F2D26B',
    bg: '#FEF9E7',
  },
  {
    id: 'ing_blueberry',
    tr: 'Yaban Mersini',
    en: 'Blueberry',
    noteTr: 'Minik mavi yaban mersinleri kâsede neşeyle zıpladı!',
    color: '#6D8EC9',
    bg: '#EDF3FB',
  },
];

export const PICNIC_TREATS_4 = [
  {
    id: 'picnic_chamomile_tea',
    tr: 'Ilık Papatya Çayı',
    en: 'Chamomile Tea',
    factTr: 'Çayır çiçeklerinin kokusunu taşıyan sıcacık papatya çayı!',
    bg: '#FDF6E6',
  },
  {
    id: 'picnic_fruit_sandwich',
    tr: 'Yıldızlı Sandviç',
    en: 'Star Sandwich',
    factTr: 'Peynirli ve taze yeşillikli gülümseyen piknik sandviçi!',
    bg: '#EEF7EE',
  },
  {
    id: 'picnic_berry_cupcake',
    tr: 'Çilekli Minik Kek',
    en: 'Berry Cupcake',
    factTr: 'Üstünde tek bir taze çilek duran yumuşacık ev keki!',
    bg: '#FCEEEB',
  },
  {
    id: 'picnic_woven_basket',
    tr: 'Hasır Piknik Sepeti',
    en: 'Picnic Basket',
    factTr: 'Tüm dostlarla paylaşılacak ikramları taşıyan neşeli sepet!',
    bg: '#FAF1E4',
  },
];

export function evaluateKitchenMix(selectedIds = []) {
  const count = selectedIds.length;
  if (count === 0) {
    return {
      titleTr: 'Kâse Seni Bekliyor',
      reactionTr: 'Önce en az bir taze malzemeye dokunup kâseye ekle!',
      enTitle: 'Empty Bowl',
    };
  }
  if (count === 4) {
    return {
      titleTr: 'Gökkuşağı Şef Püresi!',
      reactionTr: 'Vay canına! Dört meyve ve altın bal birleşti; Bobo sevinçten zıpladı!',
      enTitle: 'Rainbow Chef Mix',
    };
  }
  if (selectedIds.includes('ing_strawberry') && selectedIds.includes('ing_blueberry')) {
    return {
      titleTr: 'Mor Orman Şöleni!',
      reactionTr: 'Çilek ve yaban mersini harika bir mor karışım oldu, mis gibi kokuyor!',
      enTitle: 'Berry Forest Bowl',
    };
  }
  if (selectedIds.includes('ing_golden_honey') && selectedIds.includes('ing_banana_slice')) {
    return {
      titleTr: 'Güneşli Bal Tatlısı!',
      reactionTr: 'Bal ve muz dilimleri yumuşacık bir güneş tatlısına dönüştü!',
      enTitle: 'Sunny Honey Treat',
    };
  }
  return {
    titleTr: 'Neşeli Meyve Sürprizi!',
    reactionTr: 'Mmmm! Hafif ekşi, bol tatlı ve çok eğlenceli bir masal tarifi oldu!',
    enTitle: 'Happy Fruit Surprise',
  };
}

export function renderKitchenPicnicSceneSvg(sceneId, uid = 'p73') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_rainbow_picnic_blanket') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Çiçekli Gökkuşağı Piknik Örtüsü">
  <defs>
    ${f}
    <linearGradient id="${uid}_psky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.sky}"/>
      <stop offset="100%" stop-color="#F6FBF2"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_psky)"/>
    <circle cx="1080" cy="116" r="54" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Rolling Meadow -->
    <path d="M0 365 Q360 310 720 365 T1280 350 L1280 720 L0 720 Z" fill="#9ECA92" stroke="${C.ink}" stroke-width="6"/>
    <!-- Checkered Warm Picnic Blanket -->
    <polygon points="220,455 1060,455 1170,675 110,675" fill="${C.paper}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="220,455 430,455 375,675 110,675" fill="${C.coral}" opacity="0.22"/>
    <polygon points="640,455 850,455 905,675 640,675" fill="${C.coral}" opacity="0.22"/>
    <line x1="168" y1="560" x2="1112" y2="560" stroke="${C.coral}" stroke-width="26" opacity="0.22"/>
    <!-- Meadow Daisies -->
    <circle cx="148" cy="422" r="20" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="148" cy="422" r="8" fill="${C.gold}"/>
    <circle cx="1142" cy="432" r="22" fill="#FCE4EC" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="1142" cy="432" r="9" fill="${C.gold}"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Masal Mutfağı">
  <defs>
    ${f}
    <linearGradient id="${uid}_kwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDF5E4"/>
      <stop offset="100%" stop-color="#F2DFBE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_kwall)"/>
    <!-- Kitchen Window -->
    <rect x="440" y="96" width="400" height="250" rx="28" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="748" cy="156" r="34" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="640" y1="96" x2="640" y2="346" stroke="${C.woodDeep}" stroke-width="10"/>
    <line x1="440" y1="221" x2="840" y2="221" stroke="${C.woodDeep}" stroke-width="10"/>
    <!-- Hanging Wooden Utensils Left & Shelf Right -->
    <rect x="86" y="182" width="260" height="20" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="934" y="182" width="260" height="20" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="980" y="114" width="52" height="68" rx="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="1064" y="122" width="52" height="60" rx="14" fill="${C.sage}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Warm Wooden Countertop -->
    <rect x="0" y="475" width="1280" height="245" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="0" y="475" width="1280" height="32" fill="#DCAC80" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

export function renderKitchenIngredientSvg(ingId, uid = 'p73i') {
  const item = KITCHEN_INGREDIENTS_4.find((i) => i.id === ingId) || KITCHEN_INGREDIENTS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'ing_strawberry') {
    art = `
      <path d="M160 250 C102 222 86 146 116 106 C140 88 180 88 204 106 C234 146 218 222 160 250 Z" fill="${C.berry}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M126 104 L160 74 L194 104 L172 114 L160 98 L148 114 Z" fill="${C.sage}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="136" cy="148" r="5" fill="${C.gold}"/><circle cx="182" cy="148" r="5" fill="${C.gold}"/>
      <circle cx="158" cy="182" r="5" fill="${C.gold}"/><circle cx="144" cy="212" r="5" fill="${C.gold}"/><circle cx="176" cy="210" r="5" fill="${C.gold}"/>`;
  } else if (item.id === 'ing_golden_honey') {
    art = `
      <rect x="106" y="72" width="108" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="88" y="100" width="144" height="154" rx="44" fill="${C.honey}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M98 116 Q130 144 160 120 Q190 146 222 118 L222 100 L98 100 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="184" r="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="184" r="12" fill="${C.gold}"/>`;
  } else if (item.id === 'ing_banana_slice') {
    art = `
      <path d="M92 206 C126 248 226 212 238 110 C216 144 164 176 92 206 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="116" cy="126" r="32" fill="#FFF3BD" stroke="${C.gold}" stroke-width="10"/>
      <circle cx="116" cy="126" r="37" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="110" cy="122" r="3.5" fill="${C.ink}"/><circle cx="122" cy="122" r="3.5" fill="${C.ink}"/><circle cx="116" cy="133" r="3.5" fill="${C.ink}"/>`;
  } else {
    art = `
      <circle cx="126" cy="176" r="46" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="192" cy="184" r="44" fill="#5B7DBB" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="124" r="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M148 92 L160 80 L172 92" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="146" cy="116" r="7" fill="#C9DCF8"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderPicnicTreatSvg(treatId, uid = 'p73p') {
  const item = PICNIC_TREATS_4.find((t) => t.id === treatId) || PICNIC_TREATS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'picnic_chamomile_tea') {
    art = `
      <path d="M128 96 Q118 72 132 58 M168 92 Q158 68 172 54" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="0.45"/>
      <path d="M214 146 C252 146 252 208 214 208" fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/>
      <rect x="86" y="122" width="132" height="118" rx="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="152" cy="128" rx="54" ry="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="184" r="18" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'picnic_fruit_sandwich') {
    art = `
      <polygon points="78,220 160,96 242,220" fill="#F2D7A8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="92" y1="200" x2="228" y2="200" stroke="${C.sage}" stroke-width="14" stroke-linecap="round"/>
      <line x1="104" y1="184" x2="216" y2="184" stroke="${C.coral}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="160" cy="144" r="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'picnic_berry_cupcake') {
    art = `
      <polygon points="104,174 216,174 200,254 120,254" fill="${C.coral}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M88 174 C88 118 232 118 232 174 Z" fill="#FCE5EA" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="108" r="24" fill="${C.berry}" stroke="${C.ink}" stroke-width="5.5"/>
      <path d="M148 88 L160 76 L172 88" fill="${C.sage}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    art = `
      <path d="M104 148 A56 56 0 0 1 216 148" fill="none" stroke="${C.woodDeep}" stroke-width="14" stroke-linecap="round"/>
      <path d="M74 148 L246 148 L226 248 L94 248 Z" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="88" y1="184" x2="232" y2="184" stroke="${C.ink}" stroke-width="5"/>
      <line x1="94" y1="216" x2="226" y2="216" stroke="${C.ink}" stroke-width="5"/>
      <rect x="70" y="138" width="180" height="22" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderRecipeBowlSvg(selectedIds = [], mixed = false, uid = 'bwl73') {
  const f = paperFilter(`${uid}_bowl`);
  const dots = selectedIds
    .map((id, idx) => {
      const meta = KITCHEN_INGREDIENTS_4.find((i) => i.id === id);
      const cx = 112 + idx * 34;
      const cy = idx % 2 === 0 ? 156 : 144;
      return `<circle cx="${cx}" cy="${cy}" r="20" fill="${meta ? meta.color : C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 280" role="img" aria-label="Masal Mutfağı Karıştırma Kâsesi">
  <defs>${f}</defs>
  <g filter="url(#${uid}_bowl_paper)">
    <!-- Wooden Spoon -->
    <line x1="230" y1="158" x2="294" y2="54" stroke="${C.woodDeep}" stroke-width="16" stroke-linecap="round"/>
    <ellipse cx="298" cy="48" rx="18" ry="24" transform="rotate(30 298 48)" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Sparkle Stars When Mixed -->
    ${
      mixed
        ? `<polygon points="102,70 108,84 122,86 111,95 114,108 102,101 90,108 93,95 82,86 96,84" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>
           <polygon points="184,50 190,64 204,66 193,75 196,88 184,81 172,88 175,75 164,66 178,64" fill="${C.coral}" stroke="${C.ink}" stroke-width="3"/>`
        : ''
    }
    <!-- Ingredients Inside Bowl -->
    ${dots}
    <!-- Pastel Mixing Bowl -->
    <path d="M62 162 L278 162 C270 236 226 256 170 256 C114 256 70 236 62 162 Z" fill="#88B9DC" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
    <rect x="52" y="148" width="236" height="22" rx="11" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="170" cy="208" r="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`;
}

export function playKitchenPicnicCue(kind = 'add') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'mix'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'picnic'
          ? [587.33, 739.99, 880.0]
          : [659.25, 783.99];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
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

export const PACK73_STORY_KITCHEN_PICNIC = {
  id: '73-masal-mutfagi-ve-gokkusagi-piknik-v2',
  title: 'Masal Mutfağı & Gökkuşağı Piknik Sepeti UI Seti v2',
  scenes: KITCHEN_SCENES_2,
  ingredients: KITCHEN_INGREDIENTS_4,
  treats: PICNIC_TREATS_4,
};
