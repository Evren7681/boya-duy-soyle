/**
 * Boya · Duy · Söyle — Paket 64
 * Dost Dinozorlar Vadisi & Fosil Kazı Odası UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Dinozor Vadisi & Fosil Kazı Alanı)
 * - 3 adet 320x320 gülümseyen dost dinozor (Bronti, Triki, Stego)
 * - 3 adet 320x320 katmanlı fosil kazı kartı (Ammonit, Ayak İzi, Eğrelti Yaprağı)
 * - 2 adet 320x320 etkileşimli yumurta & yaprak ikramı öğesi
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#E8D5B7',
  sandDark: '#D2B48C',
  green: '#81B29A',
  greenDark: '#5D8F69',
  teal: '#56A3A6',
  yellow: '#F2CC6B',
  orange: '#EC9A5B',
  red: '#D96B52',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#B07D56',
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

export const DINO_SCENES_2 = [
  {
    id: 'scene_sunny_dino_valley',
    title: 'Güneşli Dost Dinozorlar Vadisi',
    subtitle: 'Palmiyeler, sıcak dere ve yaprak seven sevimli dinozor dostları',
  },
  {
    id: 'scene_fossil_dig_pit',
    title: 'Altın Kum Fosil Kazı Alanı',
    subtitle: 'Kum tepelerine dokunarak fırçala, gizli fosilleri ortaya çıkar!',
  },
];

export const DINO_FRIENDS_3 = [
  {
    id: 'dino_bronti_leaf',
    tr: 'Bronti',
    en: 'Brontosaurus',
    traitTr: 'Uzun boynuyla en yüksek ağaçtaki taze yapraklara ulaşır!',
    soundTr: 'Huuuum! Çıtır çıtır yeşil yapraklar çok lezzetli!',
    bg: '#EDF6F0',
    fill: '#81B29A',
    accent: '#F2CC6B',
  },
  {
    id: 'dino_triki_horn',
    tr: 'Triki',
    en: 'Triceratops',
    traitTr: 'Üç minik boynuzu ve kocaman neşeli gülümsemesiyle oyun sever.',
    soundTr: 'Tıp tıp! Çayırda dostlarımla koşturmayı çok seviyorum!',
    bg: '#FDF5E6',
    fill: '#EC9A5B',
    accent: '#F2CC6B',
  },
  {
    id: 'dino_stego_plates',
    tr: 'Stego',
    en: 'Stegosaurus',
    traitTr: 'Sırtındaki güneş renkli yaprak plakalarla kendini ısıtır.',
    soundTr: 'Mmmm! Güneşli vadide çilek yemek harika!',
    bg: '#F3EFFA',
    fill: '#9F86C0',
    accent: '#E5989B',
  },
];

export const FOSSIL_TILES_3 = [
  {
    id: 'fossil_ammonite_spiral',
    tr: 'Ammonit Kabuğu',
    en: 'Ammonite Shell',
    factTr: 'Milyonlarca yıl önce eski denizlerde yaşamış spiral bir kabuk fosili!',
    bg: '#FAF0E0',
  },
  {
    id: 'fossil_dino_footprint',
    tr: 'Dinozor Ayak İzi',
    en: 'Dino Footprint',
    factTr: 'Üç parmaklı kocaman ama dost canlısı bir dinozor buradan geçmiş!',
    bg: '#F8ECE1',
  },
  {
    id: 'fossil_fern_leaf',
    tr: 'Eski Eğrelti Yaprağı',
    en: 'Ancient Fern',
    factTr: 'Dinozor çağındaki dev ormanlardan taş üzerine çıkmış yaprak izi!',
    bg: '#EFF5EC',
  },
];

export const DINO_ITEMS_2 = [
  {
    id: 'item_hatching_dino_egg',
    tr: 'Sürpriz Dinozor Yumurtası',
    en: 'Hatching Dino Egg',
    bg: '#FFF7E8',
  },
  {
    id: 'item_dino_berry_leaf',
    tr: 'Yaprak & Çilek İkramı',
    en: 'Leaf & Berry Treat',
    bg: '#EDF7EE',
  },
];

export function renderDinoSceneSvg(sceneId, uid = 'p64') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_fossil_dig_pit') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Altın Kum Fosil Kazı Alanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_digsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DDF0F9"/>
      <stop offset="100%" stop-color="#FAF1DE"/>
    </linearGradient>
    <linearGradient id="${uid}_sandpit" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F2DEC0"/>
      <stop offset="100%" stop-color="#DCBC90"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_digsky)"/>
    <!-- Gentle Terracotta Mesas in Background -->
    <path d="M0 370 L180 230 L390 230 L510 370 Z" fill="#E3B391" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M760 375 L920 215 L1120 215 L1280 375 Z" fill="#D9A482" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Expedition Tent Canopy Top Left -->
    <polygon points="72,380 225,248 378,380" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="150,380 225,248 300,380" fill="${C.red}" opacity="0.75" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Wooden Framed Golden Sand Dig Pit -->
    <rect x="0" y="370" width="1280" height="350" fill="url(#${uid}_sandpit)" stroke="${C.ink}" stroke-width="6"/>
    <rect x="95" y="425" width="1090" height="245" rx="34" fill="#F6E6CB" stroke="${C.wood}" stroke-width="14"/>
    <rect x="95" y="425" width="1090" height="245" rx="34" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <!-- Subtle Excavation Grid Rope -->
    <line x1="460" y1="432" x2="460" y2="664" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="10 10" opacity="0.4"/>
    <line x1="820" y1="432" x2="820" y2="664" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="10 10" opacity="0.4"/>
    <!-- Explorer Brush & Magnifying Glass Rest -->
    <circle cx="1115" cy="330" r="36" fill="#DCEFF9" stroke="${C.ink}" stroke-width="5.5"/>
    <line x1="1142" y1="358" x2="1186" y2="402" stroke="${C.wood}" stroke-width="12" stroke-linecap="round"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Dost Dinozorlar Vadisi">
  <defs>
    ${f}
    <linearGradient id="${uid}_valsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="70%" stop-color="#FBF3E2"/>
      <stop offset="100%" stop-color="#F5E5C6"/>
    </linearGradient>
    <linearGradient id="${uid}_valhill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A6CE9C"/>
      <stop offset="100%" stop-color="#76A47B"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_valsky)"/>
    <!-- Warm Smiling Sun -->
    <circle cx="1065" cy="135" r="64" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1048" cy="128" r="5" fill="${C.ink}"/>
    <circle cx="1082" cy="128" r="5" fill="${C.ink}"/>
    <path d="M1052 148 Q1065 162 1078 148" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Gentle Storybook Volcano (Puffing Heart Cloud!) -->
    <polygon points="730,450 855,210 925,210 1050,450" fill="#B89B86" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="888" cy="158" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="928" cy="126" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <!-- Rolling Prehistoric Meadow -->
    <path d="M0 435 Q330 365 650 430 Q970 495 1280 410 L1280 720 L0 720 Z" fill="#C5DFB8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 510 Q380 455 770 520 Q1050 560 1280 490 L1280 720 L0 720 Z" fill="url(#${uid}_valhill)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Winding Lagoon Stream -->
    <path d="M470 720 Q560 615 655 585 Q755 555 830 505" fill="none" stroke="#9BD3E6" stroke-width="58" stroke-linecap="round"/>
    <path d="M470 720 Q560 615 655 585 Q755 555 830 505" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round" opacity="0.4"/>
    <!-- Palm Trees Left -->
    <path d="M150 545 Q132 420 165 300" fill="none" stroke="${C.wood}" stroke-width="28" stroke-linecap="round"/>
    <path d="M150 545 Q132 420 165 300" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M165 300 Q80 250 55 315 Q115 322 165 300 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M165 300 Q245 245 280 305 Q220 322 165 300 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M165 300 Q145 215 205 225 Q205 268 165 300 Z" fill="#9AC7A9" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

export function renderDinoFriendSvg(dinoId, uid = 'p64d') {
  const dino = DINO_FRIENDS_3.find((d) => d.id === dinoId) || DINO_FRIENDS_3[0];
  const f = paperFilter(`${uid}_${dino.id}`);
  let body = '';

  if (dino.id === 'dino_bronti_leaf') {
    body = `
      <!-- Long-neck Bronti -->
      <path d="M88 228 Q56 232 54 208 Q74 202 104 198" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="148" cy="196" rx="64" ry="44" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="106" y="218" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="168" y="218" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <!-- Graceful Curved Neck & Head -->
      <path d="M188 186 Q210 132 198 86" fill="none" stroke="${dino.fill}" stroke-width="34" stroke-linecap="round"/>
      <path d="M188 186 Q210 132 198 86" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="212" cy="84" rx="38" ry="28" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="222" cy="78" r="5.5" fill="${C.ink}"/>
      <path d="M214 94 Q228 102 238 92" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Yellow Spots -->
      <circle cx="132" cy="184" r="11" fill="${dino.accent}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="162" cy="176" r="8" fill="${dino.accent}" stroke="${C.ink}" stroke-width="3.5"/>`;
  } else if (dino.id === 'dino_triki_horn') {
    body = `
      <!-- Friendly Triceratops -->
      <ellipse cx="144" cy="192" rx="66" ry="48" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="102" y="220" width="24" height="42" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="166" y="220" width="24" height="42" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <!-- Scalloped Frill -->
      <circle cx="196" cy="136" r="46" fill="${dino.accent}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="150" r="38" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6"/>
      <!-- Two Cute Horns -->
      <path d="M212 118 L236 92 L226 128 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M238 148 L260 138 L242 162 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="216" cy="144" r="5.5" fill="${C.ink}"/>
      <path d="M212 164 Q226 172 236 162" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else {
    body = `
      <!-- Back Plates -->
      <polygon points="104,132 122,94 140,132" fill="${dino.accent}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="140,126 162,82 184,126" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="182,136 202,98 220,136" fill="${dino.accent}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Stego Body & Head -->
      <ellipse cx="162" cy="184" rx="72" ry="48" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="236" cy="176" r="28" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="116" y="216" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="178" y="216" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="244" cy="170" r="5" fill="${C.ink}"/>
      <path d="M236 186 Q248 194 256 186" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${dino.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${dino.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${dino.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${body}
  </g>
</svg>`;
}

export function renderFossilTileSvg(fossilId, digLevel = 2, uid = 'p64f') {
  const item = FOSSIL_TILES_3.find((t) => t.id === fossilId) || FOSSIL_TILES_3[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let fossilArt = '';

  if (item.id === 'fossil_ammonite_spiral') {
    fossilArt = `
      <circle cx="160" cy="160" r="78" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M160 160 m-6 0 a6 6 0 1 0 12 0 a16 16 0 1 0 -32 0 a28 28 0 1 0 56 0 a42 42 0 1 0 -84 0 a56 56 0 1 0 112 0" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>`;
  } else if (item.id === 'fossil_dino_footprint') {
    fossilArt = `
      <ellipse cx="160" cy="196" rx="46" ry="38" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="106" cy="126" rx="20" ry="36" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6" transform="rotate(-18 106 126)"/>
      <ellipse cx="160" cy="108" rx="22" ry="40" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="214" cy="126" rx="20" ry="36" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6" transform="rotate(18 214 126)"/>`;
  } else {
    fossilArt = `
      <line x1="160" y1="252" x2="160" y2="78" stroke="${C.greenDark}" stroke-width="8" stroke-linecap="round"/>
      <path d="M160 220 Q114 210 92 186 M160 220 Q206 210 228 186 M160 182 Q112 170 96 146 M160 182 Q208 170 224 146 M160 144 Q122 132 110 110 M160 144 Q198 132 210 110 M160 108 Q138 98 132 82 M160 108 Q182 98 188 82" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>`;
  }

  const sandOverlay =
    digLevel === 0
      ? `<path d="M36 226 Q98 112 162 128 Q232 104 284 226 L284 276 A26 26 0 0 1 258 296 L62 296 A26 26 0 0 1 36 276 Z" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="5.5"/>
         <circle cx="118" cy="214" r="7" fill="${C.wood}" opacity="0.6"/><circle cx="198" cy="236" r="8" fill="${C.wood}" opacity="0.6"/>`
      : digLevel === 1
        ? `<path d="M46 254 Q112 182 178 216 Q234 196 276 254 L276 286 L46 286 Z" fill="${C.sandDark}" opacity="0.88" stroke="${C.ink}" stroke-width="4.5"/>`
        : `<polygon points="246,72 254,88 272,90 258,102 262,118 246,110 230,118 234,102 220,90 238,88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${fossilArt}
    ${sandOverlay}
  </g>
</svg>`;
}

export function renderDinoItemSvg(itemId, hatched = false, uid = 'p64i') {
  const item = DINO_ITEMS_2.find((i) => i.id === itemId) || DINO_ITEMS_2[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'item_hatching_dino_egg') {
    art = hatched
      ? `<!-- Cute Baby Dino Peeking Out -->
         <circle cx="160" cy="124" r="46" fill="${C.green}" stroke="${C.ink}" stroke-width="6"/>
         <circle cx="144" cy="118" r="6" fill="${C.ink}"/>
         <circle cx="176" cy="118" r="6" fill="${C.ink}"/>
         <path d="M148 136 Q160 146 172 136" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
         <!-- Cracked Bottom Eggshell -->
         <path d="M88 176 L114 152 L138 178 L160 150 L184 178 L208 152 L232 176 C232 238 202 266 160 266 C118 266 88 238 88 176 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
         <circle cx="132" cy="224" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
         <circle cx="192" cy="212" r="10" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>`
      : `<!-- Whole Spotted Dino Egg -->
         <path d="M160 58 C212 58 242 134 242 188 C242 242 208 268 160 268 C112 268 78 242 78 188 C78 134 108 58 160 58 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
         <circle cx="132" cy="146" r="16" fill="${C.green}" opacity="0.7" stroke="${C.ink}" stroke-width="4"/>
         <circle cx="194" cy="192" r="18" fill="${C.yellow}" opacity="0.85" stroke="${C.ink}" stroke-width="4"/>
         <circle cx="130" cy="218" r="12" fill="${C.pink}" opacity="0.75" stroke="${C.ink}" stroke-width="4"/>
         <path d="M114 170 L142 184 L166 166 L194 182" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else {
    art = `
      <!-- Fresh Leaf & Strawberry Snack -->
      <path d="M84 224 C74 146 132 76 234 78 C236 176 172 242 84 224 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M86 224 Q152 156 224 88" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="126" cy="212" r="28" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="118" cy="206" r="3" fill="${C.yellow}"/>
      <circle cx="134" cy="214" r="3" fill="${C.yellow}"/>
      <circle cx="124" cy="222" r="3" fill="${C.yellow}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playDinoCue(kind = 'dig') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'hatch'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'feed'
          ? [392.0, 523.25, 659.25]
          : [329.63, 440.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'dig' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.28);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK64_DINO_VALLEY = {
  id: '64-dost-dinozorlar-ve-fosil-kazi-v2',
  title: 'Dost Dinozorlar Vadisi & Fosil Kazı Odası UI Seti v2',
  scenes: DINO_SCENES_2,
  dinos: DINO_FRIENDS_3,
  fossils: FOSSIL_TILES_3,
  items: DINO_ITEMS_2,
};
