/**
 * Boya · Duy · Söyle — Paket 65
 * Renkli Masal Treni & Yıldızlı Doğa Kampı UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Çayır Demiryolu Köprüsü & Yıldızlı Çamlık Kampı)
 * - 4 adet 320x320 birleştirilebilir masal treni vagonu (Lokomotif, Müzik, Masal, Çiçek)
 * - 4 adet 320x320 orman kampı keşif hazinesi (Kozalak, Ateşböceği, Pusula, Mantar)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  red: '#D96B52',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  greenDark: '#4D7D5B',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#A97852',
  woodLight: '#D8B38E',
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

export const TRAIN_CAMP_SCENES_2 = [
  {
    id: 'scene_meadow_railway_bridge',
    title: 'Güneşli Çayır Demiryolu',
    subtitle: '4 renkli vagonu birleştir, düdüğü çal ve masal yolculuğuna çık!',
  },
  {
    id: 'scene_starry_pine_camp',
    title: 'Yıldızlı Çamlık Doğa Kampı',
    subtitle: 'Sıcacık kamp çadırının çevresindeki 4 gizli orman hazinesini bul!',
  },
];

export const TRAIN_WAGONS_4 = [
  {
    id: 'wagon_red_locomotive',
    tr: 'Kırmızı Lokomotif',
    en: 'Locomotive',
    soundTr: 'Çuf çuf çuuuf! Masal treni istasyondan kalkmaya hazır!',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'wagon_sun_music',
    tr: 'Müzik Vagonu',
    en: 'Music Wagon',
    soundTr: 'Ting tong! Vagonumuzdan neşeli ksilofon melodileri yükseliyor!',
    bg: '#FFF8E3',
    accent: '#F2CC6B',
  },
  {
    id: 'wagon_book_library',
    tr: 'Masal Vagonu',
    en: 'Story Wagon',
    soundTr: 'Sayfa sayfa yeni hikâyeler trenle her kasabaya ulaşıyor!',
    bg: '#EEF5FA',
    accent: '#73AECF',
  },
  {
    id: 'wagon_flower_garden',
    tr: 'Çiçek Vagonu',
    en: 'Garden Wagon',
    soundTr: 'Papatyalar ve rengârenk çiçekler rüzgârla dans ediyor!',
    bg: '#EDF6F0',
    accent: '#81B29A',
  },
];

export const CAMP_TREASURES_4 = [
  {
    id: 'camp_golden_pinecone',
    tr: 'Altın Kozalak',
    en: 'Pinecone',
    factTr: 'Çam ağaçlarının mis kokulu tohum yuvasıdır, sincaplar çok sever.',
    bg: '#FAF1E4',
  },
  {
    id: 'camp_firefly_jar',
    tr: 'Ateşböceği Feneri',
    en: 'Firefly Lantern',
    factTr: 'Akşam karanlığında minik yeşil ışıklarla ormanı aydınlatır.',
    bg: '#EFF2FA',
  },
  {
    id: 'camp_explorer_compass',
    tr: 'Orman Pusulası',
    en: 'Forest Compass',
    factTr: 'Kâşiflere her zaman kuzeyi ve güvenli patikayı gösterir.',
    bg: '#FFF7E5',
  },
  {
    id: 'camp_spotted_mushroom',
    tr: 'Benekli Mantar',
    en: 'Spotted Mushroom',
    factTr: 'Yağmur sonrası nemli yosunların altında şemsiye gibi açar.',
    bg: '#FCEEEB',
  },
];

export function renderTrainCampSceneSvg(sceneId, nightCamp = true, uid = 'p65') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_starry_pine_camp') {
    const skyTop = nightCamp ? '#1F2644' : '#CDE9F7';
    const skyBot = nightCamp ? '#38416E' : '#FAF3E0';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Yıldızlı Çamlık Doğa Kampı">
  <defs>
    ${f}
    <linearGradient id="${uid}_campsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_campsky)"/>
    ${
      nightCamp
        ? `<path d="M180 96 A74 74 0 1 0 264 202 A58 58 0 1 1 180 96 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
           <circle cx="480" cy="110" r="6" fill="#FFF4C2"/><circle cx="710" cy="86" r="5" fill="#FFFDF8"/><circle cx="960" cy="134" r="6.5" fill="#FFF4C2"/>`
        : `<circle cx="1050" cy="130" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`
    }
    <!-- Layered Pine Trees -->
    <polygon points="110,490 190,260 270,490" fill="${C.greenDark}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="990,490 1075,245 1160,490" fill="${C.greenDark}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="880,505 950,310 1020,505" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Forest Clearing Ground -->
    <path d="M0 485 Q340 435 640 480 T1280 465 L1280 720 L0 720 Z" fill="${nightCamp ? '#466B57' : '#8EB98B'}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Cozy Striped Camping Tent -->
    <polygon points="270,550 450,320 630,550" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="392,550 450,412 508,550" fill="#2A2F4A" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Warm Campfire Glow -->
    <circle cx="775" cy="536" r="85" fill="${C.yellow}" opacity="0.22"/>
    <rect x="724" y="556" width="102" height="18" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(-12 775 565)"/>
    <rect x="724" y="556" width="102" height="18" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(12 775 565)"/>
    <path d="M775 462 C812 504 806 552 775 556 C744 552 738 504 775 462 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="5"/>
    <path d="M775 496 C792 520 790 546 775 550 C760 546 758 520 775 496 Z" fill="${C.yellow}"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Çayır Demiryolu">
  <defs>
    ${f}
    <linearGradient id="${uid}_rails" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D5EEFA"/>
      <stop offset="70%" stop-color="#FCF4E4"/>
      <stop offset="100%" stop-color="#F7E9CE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_rails)"/>
    <circle cx="1070" cy="128" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Clouds -->
    <path d="M160 154 Q188 110 236 122 Q270 92 316 122 Q358 122 362 158 Q362 184 322 184 L182 184 Q148 184 160 154 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <!-- Rolling Hills -->
    <path d="M0 430 Q320 345 640 420 Q960 495 1280 390 L1280 720 L0 720 Z" fill="#C6DEB8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 515 Q420 465 840 520 T1280 495 L1280 720 L0 720 Z" fill="#92BE8E" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Railway Track -->
    <rect x="0" y="555" width="1280" height="16" fill="#B8B0A6" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="0" y="592" width="1280" height="16" fill="#B8B0A6" stroke="${C.ink}" stroke-width="4.5"/>
    <g fill="${C.wood}" stroke="${C.ink}" stroke-width="4">
      <rect x="70" y="546" width="24" height="72" rx="6"/>
      <rect x="210" y="546" width="24" height="72" rx="6"/>
      <rect x="350" y="546" width="24" height="72" rx="6"/>
      <rect x="490" y="546" width="24" height="72" rx="6"/>
      <rect x="630" y="546" width="24" height="72" rx="6"/>
      <rect x="770" y="546" width="24" height="72" rx="6"/>
      <rect x="910" y="546" width="24" height="72" rx="6"/>
      <rect x="1050" y="546" width="24" height="72" rx="6"/>
      <rect x="1190" y="546" width="24" height="72" rx="6"/>
    </g>
    <!-- Little Station Signpost -->
    <rect x="118" y="370" width="16" height="150" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="64" y="348" width="126" height="44" rx="12" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

export function renderTrainWagonSvg(wagonId, uid = 'p65w') {
  const w = TRAIN_WAGONS_4.find((x) => x.id === wagonId) || TRAIN_WAGONS_4[0];
  const f = paperFilter(`${uid}_${w.id}`);
  let art = '';

  if (w.id === 'wagon_red_locomotive') {
    art = `
      <!-- Puffing Steam Clouds -->
      <circle cx="96" cy="78" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="122" cy="60" r="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <!-- Chimney & Boiler -->
      <rect x="82" y="106" width="28" height="48" rx="8" fill="#4E4641" stroke="${C.ink}" stroke-width="5"/>
      <rect x="64" y="148" width="126" height="74" rx="18" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <!-- Cabin -->
      <rect x="168" y="96" width="84" height="126" rx="16" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="184" y="114" width="52" height="44" rx="10" fill="#DCEFF9" stroke="${C.ink}" stroke-width="5"/>
      <!-- Yellow Bumper & Wheels -->
      <circle cx="102" cy="232" r="26" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="102" cy="232" r="10" fill="${C.yellow}"/>
      <circle cx="206" cy="228" r="32" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="228" r="13" fill="${C.yellow}"/>`;
  } else if (w.id === 'wagon_sun_music') {
    art = `
      <rect x="62" y="128" width="196" height="96" rx="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="88" y="152" width="144" height="42" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Colorful Xylophone Bars -->
      <rect x="100" y="160" width="20" height="26" rx="5" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
      <rect x="130" y="160" width="20" height="26" rx="5" fill="${C.green}" stroke="${C.ink}" stroke-width="3"/>
      <rect x="160" y="160" width="20" height="26" rx="5" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>
      <rect x="190" y="160" width="20" height="26" rx="5" fill="${C.purple}" stroke="${C.ink}" stroke-width="3"/>
      <!-- Floating Music Note -->
      <circle cx="152" cy="96" r="12" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M164 96 L164 62 L188 56" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="106" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="214" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else if (w.id === 'wagon_book_library') {
    art = `
      <rect x="62" y="114" width="196" height="110" rx="22" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <!-- Open Storybook Roof Emblem -->
      <path d="M108 114 Q134 86 160 104 Q186 86 212 114 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <rect x="92" y="142" width="58" height="48" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <rect x="170" y="142" width="58" height="48" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="106" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="214" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else {
    art = `
      <!-- Blooming Flowers Above Garden Car -->
      <circle cx="116" cy="110" r="24" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="116" cy="110" r="9" fill="${C.yellow}"/>
      <circle cx="164" cy="96" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="164" cy="96" r="10" fill="${C.orange}"/>
      <circle cx="210" cy="112" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="210" cy="112" r="8" fill="${C.yellow}"/>
      <rect x="62" y="136" width="196" height="88" rx="22" fill="${C.green}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="106" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="214" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${w.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${w.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${w.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderCampTreasureSvg(treasureId, uid = 'p65c') {
  const item = CAMP_TREASURES_4.find((t) => t.id === treasureId) || CAMP_TREASURES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'camp_golden_pinecone') {
    art = `
      <ellipse cx="160" cy="170" rx="64" ry="82" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M108 140 Q160 164 212 140 M100 176 Q160 202 220 176 M114 212 Q160 234 206 212" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <path d="M160 88 L160 66" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`;
  } else if (item.id === 'camp_firefly_jar') {
    art = `
      <rect x="116" y="64" width="88" height="28" rx="10" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="88" y="92" width="144" height="162" rx="34" fill="#2A3458" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="144" cy="162" r="22" fill="${C.yellow}" opacity="0.35"/>
      <circle cx="144" cy="162" r="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="186" cy="200" r="18" fill="${C.yellow}" opacity="0.35"/>
      <circle cx="186" cy="200" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
  } else if (item.id === 'camp_explorer_compass') {
    art = `
      <circle cx="160" cy="164" r="84" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="164" r="64" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <polygon points="160,112 174,164 160,176 146,164" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <polygon points="160,216 174,164 160,152 146,164" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="164" r="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    art = `
      <rect x="132" y="164" width="56" height="86" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M68 176 C68 92 252 92 252 176 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="122" cy="136" r="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="188" cy="126" r="16" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="162" cy="158" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playTrainCampCue(kind = 'couple') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'whistle'
        ? [587.33, 440.0, 587.33, 783.99]
        : kind === 'camp'
          ? [523.25, 659.25, 783.99]
          : [440.0, 554.37];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'whistle' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.001, now + i * 0.11);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK65_TRAIN_CAMP = {
  id: '65-masal-treni-ve-doga-kampi-v2',
  title: 'Renkli Masal Treni & Yıldızlı Doğa Kampı UI Seti v2',
  scenes: TRAIN_CAMP_SCENES_2,
  wagons: TRAIN_WAGONS_4,
  treasures: CAMP_TREASURES_4,
};
