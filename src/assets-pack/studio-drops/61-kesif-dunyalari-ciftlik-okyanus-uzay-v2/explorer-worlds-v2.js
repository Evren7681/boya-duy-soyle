/**
 * Boya · Duy · Söyle — Paket 61
 * Keşif Dünyaları: Güneşli Çiftlik, Mercan Okyanusu & Yıldızlı Uzay UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 3 adet 16:9 (1280x720) panoramik keşif dünyası sahnesi (Çiftlik, Okyanus, Uzay)
 * - 6 adet 320x320 çift dilli etkileşimli canlı/araç/gezegen keşif kartı (dünya başına 2 adet)
 * - 1 adet 320x320 Dünya Kâşifi Pusula rozeti
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#EFE7DB',
  red: '#D96B52',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  teal: '#56A3A6',
  green: '#81B29A',
  orange: '#EC9A5B',
  purple: '#8D7BB6',
  pink: '#E5989B',
  wood: '#B07D56',
  woodLight: '#D8B38E',
  navy: '#27304F',
  navyDeep: '#1C223B',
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

export const EXPLORER_SCENES_3 = [
  {
    id: 'scene_sunny_farm_barn',
    worldKey: 'farm',
    title: 'Güneşli Çiftlik Bahçesi',
    subtitle: 'Ahır, saman balyaları ve neşeli çiftlik dostları',
    accent: '#C86D4A',
  },
  {
    id: 'scene_coral_ocean_reef',
    worldKey: 'ocean',
    title: 'Mercan Okyanusu Koyu',
    subtitle: 'Berrak sular, renkli mercanlar ve deniz dostları',
    accent: '#4C89AD',
  },
  {
    id: 'scene_twilight_space_sky',
    worldKey: 'space',
    title: 'Yıldızlı Uzay Yolculuğu',
    subtitle: 'Kadife gökyüzü, parlayan gezegenler ve roket macerası',
    accent: '#7D68A8',
  },
];

export const EXPLORER_CARDS_6 = [
  {
    id: 'card_farm_cow',
    worldKey: 'farm',
    tr: 'İnek',
    en: 'Cow',
    soundTr: 'Mööö! Çiftlikte taze çimenleri çok severim.',
    factTr: 'Sıcacık süt verir, çayırda ağır ağır gezer.',
    bg: '#FDF5E6',
    accent: '#C86D4A',
    noteFreq: 392.0,
  },
  {
    id: 'card_farm_tractor',
    worldKey: 'farm',
    tr: 'Traktör',
    en: 'Tractor',
    soundTr: 'Pıt pıt pıt! Altın saman balyalarını taşıyorum.',
    factTr: 'Büyük arka tekerlekleriyle tarlada kolayca ilerler.',
    bg: '#FCEEE9',
    accent: '#D96B52',
    noteFreq: 440.0,
  },
  {
    id: 'card_ocean_dolphin',
    worldKey: 'ocean',
    tr: 'Yunus',
    en: 'Dolphin',
    soundTr: 'Şıp şıp! Mavi dalgaların üstünde neşeyle zıplıyorum.',
    factTr: 'Arkadaşlarıyla ıslık çalarak haberleşen çok akıllı bir dosttur.',
    bg: '#EAF4FA',
    accent: '#4C89AD',
    noteFreq: 587.33,
  },
  {
    id: 'card_ocean_turtle',
    worldKey: 'ocean',
    tr: 'Deniz Kaplumbağası',
    en: 'Sea Turtle',
    soundTr: 'Fışşş! Renkli mercanların arasında sakin sakin yüzüyorum.',
    factTr: 'Desenli kabuğu evi gibidir, çok uzun yolculuklar yapar.',
    bg: '#EBF6F1',
    accent: '#56A3A6',
    noteFreq: 523.25,
  },
  {
    id: 'card_space_rocket',
    worldKey: 'space',
    tr: 'Roket',
    en: 'Rocket',
    soundTr: 'Üç, iki, bir... Yıldızlara doğru süzülüyorum!',
    factTr: 'Astronotları ay ve gezegen keşfine taşıyan uzay aracıdır.',
    bg: '#F3EFFA',
    accent: '#8D7BB6',
    noteFreq: 659.25,
  },
  {
    id: 'card_space_saturn',
    worldKey: 'space',
    tr: 'Satürn',
    en: 'Saturn',
    soundTr: 'Vınnn! Parlak halkalarımla uzayda dans ediyorum.',
    factTr: 'Buz ve parıltılı taşlardan oluşan kocaman halkaları vardır.',
    bg: '#FBF3E4',
    accent: '#D99B4E',
    noteFreq: 783.99,
  },
];

export const EXPLORER_BADGES_1 = [
  {
    id: 'badge_world_compass',
    title: 'Üç Dünya Kâşifi Pusulası',
    subtitle: 'Çiftlik, Okyanus ve Uzay dostlarını keşfettin!',
  },
];

export function renderExplorerSceneSvg(sceneId, uid = 'p61') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_coral_ocean_reef') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Mercan Okyanusu Koyu">
  <defs>
    ${f}
    <linearGradient id="${uid}_water" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#BCE5F2"/>
      <stop offset="55%" stop-color="#7CC2D8"/>
      <stop offset="100%" stop-color="#4A95B0"/>
    </linearGradient>
    <linearGradient id="${uid}_seabed" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F2D7A8"/>
      <stop offset="100%" stop-color="#DEB980"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_water)"/>
    <!-- Soft Sunbeams Underwater -->
    <polygon points="220,0 380,0 510,560 280,560" fill="#FFFDF8" opacity="0.16"/>
    <polygon points="620,0 790,0 890,560 660,560" fill="#FFFDF8" opacity="0.14"/>
    <polygon points="940,0 1070,0 1160,560 980,560" fill="#FFFDF8" opacity="0.12"/>
    <!-- Surface Ripple Wave -->
    <path d="M0 78 Q160 44 320 78 T640 78 T960 78 T1280 78" fill="none" stroke="#FFFDF8" stroke-width="10" opacity="0.65"/>
    <!-- Swaying Kelp Silhouettes -->
    <path d="M110 610 Q85 500 125 410 Q155 340 120 270" fill="none" stroke="#538D74" stroke-width="26" stroke-linecap="round"/>
    <path d="M110 610 Q85 500 125 410 Q155 340 120 270" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M1160 620 Q1190 510 1145 420 Q1115 350 1155 280" fill="none" stroke="#538D74" stroke-width="26" stroke-linecap="round"/>
    <path d="M1160 620 Q1190 510 1145 420 Q1115 350 1155 280" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Rolling Sandy Seabed -->
    <path d="M0 535 Q320 475 640 535 T1280 515 L1280 720 L0 720 Z" fill="url(#${uid}_seabed)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Pastel Coral Reef Left & Right -->
    <path d="M195 560 C175 495 140 485 150 445 C160 412 195 432 205 468 C212 415 250 400 264 436 C276 468 248 492 246 558 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M975 555 C960 495 925 480 940 440 C955 405 992 430 1002 465 C1018 410 1060 408 1068 446 C1074 475 1044 500 1042 555 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Pearly Starfish & Shell -->
    <polygon points="560,595 574,625 606,628 582,648 588,678 560,662 532,678 538,648 514,628 546,625" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M740 652 C740 612 800 612 800 652 Z" fill="#FBE7EB" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Gentle Rising Bubbles -->
    <circle cx="330" cy="310" r="18" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="362" cy="255" r="11" fill="#FFFDF8" opacity="0.6" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="910" cy="260" r="20" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="878" cy="204" r="12" fill="#FFFDF8" opacity="0.6" stroke="${C.ink}" stroke-width="3"/>
    <!-- Little Background Fish School -->
    <ellipse cx="485" cy="220" rx="26" ry="15" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="458,220 440,206 440,234" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="497" cy="217" r="3.5" fill="${C.ink}"/>
    <ellipse cx="785" cy="330" rx="22" ry="13" fill="${C.pink}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="808,330 824,318 824,342" fill="${C.pink}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="775" cy="328" r="3.2" fill="${C.ink}"/>
  </g>
</svg>`;
  }

  if (sceneId === 'scene_twilight_space_sky') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Yıldızlı Uzay Yolculuğu">
  <defs>
    ${f}
    <linearGradient id="${uid}_cosmos" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1E2542"/>
      <stop offset="55%" stop-color="#2D3760"/>
      <stop offset="100%" stop-color="#434778"/>
    </linearGradient>
    <radialGradient id="${uid}_nebula" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#9F86C0" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#9F86C0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cosmos)"/>
    <ellipse cx="420" cy="310" rx="340" ry="210" fill="url(#${uid}_nebula)"/>
    <ellipse cx="920" cy="430" rx="320" ry="180" fill="url(#${uid}_nebula)"/>
    <!-- Warm Smiling Crescent Moon -->
    <path d="M200 110 A95 95 0 1 0 305 245 A76 76 0 1 1 200 110 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="170" cy="186" r="5" fill="${C.ink}"/>
    <path d="M168 206 Q184 218 196 206" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Pastel Ringed Distant Planet -->
    <circle cx="1030" cy="190" r="64" fill="#E5989B" stroke="${C.ink}" stroke-width="5.5"/>
    <ellipse cx="1030" cy="196" rx="112" ry="24" fill="none" stroke="${C.yellow}" stroke-width="11" transform="rotate(-14 1030 196)"/>
    <ellipse cx="1030" cy="196" rx="112" ry="24" fill="none" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-14 1030 196)"/>
    <!-- Gentle Twinkling Stars -->
    <polygon points="480,100 490,124 516,126 496,142 502,168 480,154 458,168 464,142 444,126 470,124" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="740,140 747,158 766,160 752,172 756,190 740,180 724,190 728,172 714,160 733,158" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="340" cy="270" r="6" fill="#FFFDF8"/>
    <circle cx="620" cy="260" r="7" fill="#FFF4C2"/>
    <circle cx="860" cy="110" r="5.5" fill="#FFFDF8"/>
    <circle cx="1170" cy="340" r="6.5" fill="#FFF4C2"/>
    <circle cx="150" cy="385" r="5.5" fill="#FFFDF8"/>
    <!-- Moon Crater Horizon -->
    <path d="M0 570 Q320 500 640 555 T1280 540 L1280 720 L0 720 Z" fill="#D5D2E3" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="260" cy="635" rx="68" ry="22" fill="#B8B3CC" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="890" cy="642" rx="84" ry="26" fill="#B8B3CC" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="585" cy="665" rx="46" ry="15" fill="#B8B3CC" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Çiftlik Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_farmsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D5EEFA"/>
      <stop offset="68%" stop-color="#FBF3E2"/>
      <stop offset="100%" stop-color="#F6E5C5"/>
    </linearGradient>
    <linearGradient id="${uid}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8CE9A"/>
      <stop offset="100%" stop-color="#7CA67B"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_farmsky)"/>
    <!-- Warm Farm Sun -->
    <circle cx="1075" cy="135" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1058" cy="128" r="5" fill="${C.ink}"/>
    <circle cx="1092" cy="128" r="5" fill="${C.ink}"/>
    <path d="M1062 148 Q1075 162 1088 148" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Soft Clouds -->
    <path d="M140 150 Q168 106 218 118 Q254 88 302 120 Q346 118 352 154 Q352 182 308 182 L162 182 Q128 182 140 150 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M620 124 Q648 92 688 102 Q720 80 756 108 Q790 108 794 138 Q794 158 756 158 L640 158 Q610 158 620 124 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <!-- Rolling Farm Hills -->
    <path d="M0 440 Q320 355 660 425 Q980 495 1280 390 L1280 720 L0 720 Z" fill="#CBE0B8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 505 Q390 445 780 515 Q1060 555 1280 485 L1280 720 L0 720 Z" fill="url(#${uid}_meadow)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Classic Storybook Red Barn -->
    <polygon points="150,315 295,215 440,315 440,485 150,485" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M136 322 L295 206 L454 322" fill="none" stroke="#FFFDF8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M136 322 L295 206 L454 322" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Barn X-Door & Loft Window -->
    <rect x="235" y="365" width="120" height="120" rx="8" fill="#B5523D" stroke="#FFFDF8" stroke-width="7"/>
    <line x1="235" y1="365" x2="355" y2="485" stroke="#FFFDF8" stroke-width="6"/>
    <line x1="355" y1="365" x2="235" y2="485" stroke="#FFFDF8" stroke-width="6"/>
    <rect x="235" y="365" width="120" height="120" rx="8" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <rect x="268" y="275" width="54" height="54" rx="10" fill="#FFF4D6" stroke="${C.ink}" stroke-width="5"/>
    <!-- Wooden Pasture Fence -->
    <rect x="490" y="455" width="660" height="16" rx="6" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="490" y="492" width="660" height="16" rx="6" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="520" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="690" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="860" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1030" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Golden Haystack -->
    <ellipse cx="965" cy="595" rx="76" ry="52" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M920 582 Q965 568 1010 582 M912 606 Q965 592 1018 606" fill="none" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/>
    <!-- Meadow Daisies -->
    <circle cx="240" cy="605" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="240" cy="605" r="4.5" fill="${C.yellow}"/>
    <circle cx="620" cy="625" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="620" cy="625" r="4.5" fill="${C.yellow}"/>
  </g>
</svg>`;
}

export function renderExplorerCardSvg(cardId, uid = 'p61c') {
  const card = EXPLORER_CARDS_6.find((c) => c.id === cardId) || EXPLORER_CARDS_6[0];
  const f = paperFilter(`${uid}_${card.id}`);
  let illustration = '';

  if (card.id === 'card_farm_cow') {
    illustration = `
      <!-- Cute Cream & Spot Storybook Cow -->
      <ellipse cx="160" cy="186" rx="78" ry="62" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="122" cy="176" rx="22" ry="16" fill="#6F574A"/>
      <ellipse cx="200" cy="202" rx="18" ry="14" fill="#6F574A"/>
      <!-- Ears & Horns -->
      <ellipse cx="94" cy="108" rx="24" ry="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-22 94 108)"/>
      <ellipse cx="226" cy="108" rx="24" ry="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" transform="rotate(22 226 108)"/>
      <path d="M124 88 Q116 62 134 66" fill="none" stroke="${C.yellow}" stroke-width="11" stroke-linecap="round"/>
      <path d="M196 88 Q204 62 186 66" fill="none" stroke="${C.yellow}" stroke-width="11" stroke-linecap="round"/>
      <!-- Cow Head & Warm Pink Snout -->
      <circle cx="160" cy="128" r="54" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="152" rx="44" ry="28" fill="#F7C7C0" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="140" cy="116" r="6.5" fill="${C.ink}"/>
      <circle cx="180" cy="116" r="6.5" fill="${C.ink}"/>
      <circle cx="146" cy="148" r="4.5" fill="${C.ink}"/>
      <circle cx="174" cy="148" r="4.5" fill="${C.ink}"/>
      <path d="M148 164 Q160 174 172 164" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Bell -->
      <circle cx="160" cy="196" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else if (card.id === 'card_farm_tractor') {
    illustration = `
      <!-- Friendly Red Storybook Tractor -->
      <rect x="148" y="88" width="90" height="72" rx="16" fill="#DCEFF8" stroke="${C.ink}" stroke-width="6"/>
      <rect x="136" y="76" width="112" height="18" rx="9" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="74" y="138" width="166" height="68" rx="20" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <!-- Chimney & Puff -->
      <rect x="96" y="96" width="18" height="44" rx="7" fill="#6F655E" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="102" cy="74" r="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="122" cy="58" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <!-- Smiling Headlight Face -->
      <circle cx="94" cy="166" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="122" cy="166" r="5" fill="${C.ink}"/>
      <!-- Big Back Wheel & Small Front Wheel -->
      <circle cx="204" cy="216" r="44" fill="#4E4641" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="216" r="20" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="104" cy="226" r="30" fill="#4E4641" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="104" cy="226" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else if (card.id === 'card_ocean_dolphin') {
    illustration = `
      <!-- Joyful Leaping Dolphin -->
      <path d="M62 204 Q88 106 178 108 C222 108 250 138 258 164 C236 168 220 176 204 186 C182 168 142 174 114 214 L84 236 L92 202 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M138 112 Q150 74 176 106" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M126 174 Q166 150 212 164" fill="none" stroke="#EAF6FC" stroke-width="11" stroke-linecap="round"/>
      <circle cx="206" cy="136" r="6" fill="${C.ink}"/>
      <path d="M214 152 Q228 158 238 150" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Water Splash Arc -->
      <path d="M66 248 Q112 228 160 248 Q208 268 254 248" fill="none" stroke="#56A3A6" stroke-width="8" stroke-linecap="round"/>
      <circle cx="96" cy="112" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="242" cy="102" r="8" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>`;
  } else if (card.id === 'card_ocean_turtle') {
    illustration = `
      <!-- Gentle Sea Turtle -->
      <ellipse cx="106" cy="126" rx="28" ry="15" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-30 106 126)"/>
      <ellipse cx="214" cy="126" rx="28" ry="15" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(30 214 126)"/>
      <ellipse cx="114" cy="222" rx="22" ry="12" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(25 114 222)"/>
      <ellipse cx="206" cy="222" rx="22" ry="12" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-25 206 222)"/>
      <circle cx="160" cy="86" r="28" fill="#9BC9A9" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="150" cy="80" r="5" fill="${C.ink}"/>
      <circle cx="170" cy="80" r="5" fill="${C.ink}"/>
      <path d="M150 95 Q160 104 170 95" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <!-- Patterned Shell -->
      <ellipse cx="160" cy="176" rx="64" ry="70" fill="#5A9A7F" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,132 192,154 192,198 160,220 128,198 128,154" fill="${C.yellow}" opacity="0.72" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else if (card.id === 'card_space_rocket') {
    illustration = `
      <!-- Storybook Space Rocket -->
      <path d="M116 218 L76 238 L104 174 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M204 218 L244 238 L216 174 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Warm Rocket Flame -->
      <path d="M138 226 Q160 278 182 226 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="5"/>
      <path d="M148 226 Q160 256 172 226 Z" fill="${C.yellow}"/>
      <!-- Rocket Fuselage -->
      <path d="M160 54 C202 88 214 152 204 224 L116 224 C106 152 118 88 160 54 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M160 54 C180 72 192 92 198 112 L122 112 C128 92 140 72 160 54 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <!-- Round Porthole Window -->
      <circle cx="160" cy="156" r="28" fill="#A9DCF0" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="151" cy="152" r="4.5" fill="${C.ink}"/>
      <circle cx="169" cy="152" r="4.5" fill="${C.ink}"/>
      <path d="M152 166 Q160 174 168 166" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="78" cy="94" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="244" cy="108" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
  } else {
    illustration = `
      <!-- Smiling Ringed Saturn -->
      <ellipse cx="160" cy="166" rx="116" ry="30" fill="none" stroke="${C.orange}" stroke-width="18" transform="rotate(-18 160 166)"/>
      <circle cx="160" cy="160" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M100 144 Q160 128 220 144" fill="none" stroke="#E8B454" stroke-width="12" stroke-linecap="round"/>
      <path d="M106 184 Q160 198 214 184" fill="none" stroke="#E8B454" stroke-width="10" stroke-linecap="round"/>
      <!-- Front Ring Arc -->
      <path d="M52 198 C96 226 226 186 268 134" fill="none" stroke="${C.orange}" stroke-width="14" stroke-linecap="round"/>
      <path d="M52 198 C96 226 226 186 268 134" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Cute Planet Face -->
      <circle cx="140" cy="148" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="148" r="6" fill="${C.ink}"/>
      <path d="M148 164 Q160 175 172 164" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="80" cy="86" r="7" fill="${C.purple}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="242" cy="236" r="6" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${card.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${card.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${card.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${illustration}
  </g>
</svg>`;
}

export function renderExplorerBadgeSvg(uid = 'p61b') {
  const f = paperFilter(`${uid}_badge_world_compass`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Üç Dünya Kâşifi Pusulası">
  <defs>${f}</defs>
  <g filter="url(#${uid}_badge_world_compass_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="#FFF7E6" stroke="${C.ink}" stroke-width="6"/>
    <!-- Ribbon Tails -->
    <polygon points="104,224 84,284 128,266 146,284 148,226" fill="${C.red}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="216,224 236,284 192,266 174,284 172,226" fill="${C.blue}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Golden Compass Ring -->
    <circle cx="160" cy="148" r="88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="148" r="68" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Compass Star Needle -->
    <polygon points="160,92 176,148 160,162 144,148" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="160,204 176,148 160,134 144,148" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="160" cy="148" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Top Loop -->
    <circle cx="160" cy="48" r="14" fill="none" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
}

export function playExplorerCue(worldKey = 'farm') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes =
      worldKey === 'ocean'
        ? [440, 554.37, 659.25]
        : worldKey === 'space'
          ? [523.25, 659.25, 987.77]
          : [392.0, 493.88, 587.33];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = worldKey === 'space' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  } catch {
    // Graceful no-op when audio is blocked
  }
}

export const PACK61_EXPLORER_WORLDS = {
  id: '61-kesif-dunyalari-ciftlik-okyanus-uzay-v2',
  title: 'Keşif Dünyaları: Çiftlik, Okyanus & Uzay UI Seti v2',
  scenes: EXPLORER_SCENES_3,
  cards: EXPLORER_CARDS_6,
  badges: EXPLORER_BADGES_1,
};
