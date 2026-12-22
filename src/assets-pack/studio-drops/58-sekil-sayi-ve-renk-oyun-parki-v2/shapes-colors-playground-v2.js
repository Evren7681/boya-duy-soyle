/**
 * Boya · Duy · Söyle — Paket 58
 * Şekil, Sayı & Renk Karışım Oyun Parkı UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) oyun parkı ve renk laboratuvarı sahnesi
 * - 4 adet 320x320 gülümseyen Şekil & Sayı arkadaşı (1-4 sayılabilir nokta destekli)
 * - 4 adet 320x320 ana renk & karışım boya kavanozu
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#EFE7DB',
  red: '#E07A5F',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#B07D56',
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

export const PLAYGROUND_SCENES_2 = [
  {
    id: 'scene_playground_counting_meadow',
    title: 'Güneşli Şekil & Sayı Parkı',
    subtitle: 'Dokunarak şekilleri tanı ve noktaları say',
  },
  {
    id: 'scene_color_mixing_atelier',
    title: 'Sihirli Renk Karışım Masası',
    subtitle: 'İki ana rengi karıştır, yeni rengi keşfet',
  },
];

export const SHAPE_FRIENDS_4 = [
  {
    id: 'friend_circle_sun',
    shapeKey: 'circle',
    tr: 'Daire',
    en: 'Circle',
    count: 1,
    countTr: 'Bir Güneş Noktası',
    bg: '#FFF6E0',
    fill: '#F2CC6B',
    accent: '#E07A5F',
    noteFreq: 523.25,
  },
  {
    id: 'friend_triangle_tent',
    shapeKey: 'triangle',
    tr: 'Üçgen',
    en: 'Triangle',
    count: 3,
    countTr: 'Üç Köşe · Üç Nokta',
    bg: '#EDF6F0',
    fill: '#81B29A',
    accent: '#5D8F69',
    noteFreq: 587.33,
  },
  {
    id: 'friend_square_gift',
    shapeKey: 'square',
    tr: 'Kare',
    en: 'Square',
    count: 4,
    countTr: 'Dört Eşit Kenar',
    bg: '#EEF5FA',
    fill: '#73AECF',
    accent: '#4C89AD',
    noteFreq: 659.25,
  },
  {
    id: 'friend_star_kite',
    shapeKey: 'star',
    tr: 'Yıldız',
    en: 'Star',
    count: 5,
    countTr: 'Beş Parlak Uç',
    bg: '#F8EFF6',
    fill: '#E5989B',
    accent: '#C86D4A',
    noteFreq: 783.99,
  },
];

export const COLOR_JARS_4 = [
  {
    id: 'jar_red_berry',
    colorKey: 'red',
    tr: 'Kırmızı',
    en: 'Red',
    hex: '#E07A5F',
    bg: '#FCEEE9',
    noteFreq: 523.25,
  },
  {
    id: 'jar_yellow_sun',
    colorKey: 'yellow',
    tr: 'Sarı',
    en: 'Yellow',
    hex: '#F2CC6B',
    bg: '#FDF7E3',
    noteFreq: 587.33,
  },
  {
    id: 'jar_blue_sky',
    colorKey: 'blue',
    tr: 'Mavi',
    en: 'Blue',
    hex: '#73AECF',
    bg: '#EAF4FA',
    noteFreq: 659.25,
  },
  {
    id: 'jar_rainbow_mix',
    colorKey: 'mix',
    tr: 'Karışım Kâsesi',
    en: 'Magic Bowl',
    hex: '#81B29A',
    bg: '#EEF7F0',
    noteFreq: 783.99,
  },
];

export const COLOR_MIX_RECIPES = {
  'red+yellow': { tr: 'Turuncu', en: 'Orange', hex: '#EC9A5B', hintTr: 'Kırmızı ile Sarı buluştu, sıcacık Turuncu oldu!' },
  'yellow+red': { tr: 'Turuncu', en: 'Orange', hex: '#EC9A5B', hintTr: 'Sarı ile Kırmızı buluştu, sıcacık Turuncu oldu!' },
  'blue+yellow': { tr: 'Yeşil', en: 'Green', hex: '#81B29A', hintTr: 'Mavi ile Sarı buluştu, taze yaprak Yeşili oldu!' },
  'yellow+blue': { tr: 'Yeşil', en: 'Green', hex: '#81B29A', hintTr: 'Sarı ile Mavi buluştu, taze yaprak Yeşili oldu!' },
  'red+blue': { tr: 'Mor', en: 'Purple', hex: '#9F86C0', hintTr: 'Kırmızı ile Mavi buluştu, lavanta Moru oldu!' },
  'blue+red': { tr: 'Mor', en: 'Purple', hex: '#9F86C0', hintTr: 'Mavi ile Kırmızı buluştu, lavanta Moru oldu!' },
  'red+red': { tr: 'Parlak Kırmızı', en: 'Bright Red', hex: '#D8634B', hintTr: 'Çilek gibi capcanlı Kırmızı!' },
  'yellow+yellow': { tr: 'Güneş Sarısı', en: 'Sunny Yellow', hex: '#F5C443', hintTr: 'Pırıl pırıl Güneş Sarısı!' },
  'blue+blue': { tr: 'Deniz Mavisi', en: 'Ocean Blue', hex: '#5A9EC2', hintTr: 'Sakin bir Deniz Mavisi!' },
};

export function resolveColorMix(a, b) {
  return (
    COLOR_MIX_RECIPES[`${a}+${b}`] || {
      tr: 'Yeşil',
      en: 'Green',
      hex: '#81B29A',
      hintTr: 'İki renk harika bir uyumla karıştı!',
    }
  );
}

export function renderPlaygroundSceneSvg(sceneId, uid = 'p58') {
  const f = paperFilter(`${uid}_${sceneId}`);
  if (sceneId === 'scene_color_mixing_atelier') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sihirli Renk Karışım Masası">
  <defs>
    ${f}
    <linearGradient id="${uid}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF7EA"/>
      <stop offset="100%" stop-color="#F2E4CE"/>
    </linearGradient>
    <linearGradient id="${uid}_desk" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E2BF96"/>
      <stop offset="100%" stop-color="#C89B6E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <!-- Arched Atelier Window -->
    <path d="M440 430 L440 160 A200 130 0 0 1 840 160 L840 430 Z" fill="#DDF0F9" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="740" cy="180" r="46" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <path d="M490 250 Q550 215 610 245 Q660 220 715 255" fill="none" stroke="#FFFDF8" stroke-width="18" stroke-linecap="round"/>
    <line x1="640" y1="30" x2="640" y2="430" stroke="${C.ink}" stroke-width="5"/>
    <line x1="440" y1="260" x2="840" y2="260" stroke="${C.ink}" stroke-width="5"/>
    <!-- Pastel Bunting Pennants -->
    <path d="M70 85 Q640 165 1210 85" fill="none" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="160,96 205,152 240,104" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="295,112 340,168 378,120" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="905,120 945,168 990,112" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1038,104 1075,152 1120,96" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Wooden Paint Shelf Left & Right -->
    <rect x="90" y="290" width="230" height="22" rx="10" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="122" y="220" width="46" height="70" rx="12" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="184" y="210" width="46" height="80" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="246" y="225" width="46" height="65" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="960" y="290" width="230" height="22" rx="10" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1025" cy="252" r="36" fill="${C.purple}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1115" cy="252" r="36" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Large Wooden Craft Table -->
    <path d="M0 445 L1280 445 L1280 720 L0 720 Z" fill="url(#${uid}_desk)" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="565" rx="220" ry="62" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/>
    <!-- Soft Splashes on Table -->
    <circle cx="240" cy="555" r="22" fill="${C.red}" opacity="0.45"/>
    <circle cx="285" cy="590" r="14" fill="${C.yellow}" opacity="0.6"/>
    <circle cx="1020" cy="560" r="24" fill="${C.blue}" opacity="0.45"/>
    <circle cx="980" cy="595" r="15" fill="${C.green}" opacity="0.55"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Şekil ve Sayı Parkı">
  <defs>
    ${f}
    <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="65%" stop-color="#FAF4E6"/>
      <stop offset="100%" stop-color="#F7EBD5"/>
    </linearGradient>
    <linearGradient id="${uid}_hill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8D0A9"/>
      <stop offset="100%" stop-color="#7EA985"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <!-- Warm Smiling Sun -->
    <circle cx="1080" cy="135" r="68" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1062" cy="128" r="5" fill="${C.ink}"/>
    <circle cx="1098" cy="128" r="5" fill="${C.ink}"/>
    <path d="M1066 148 Q1080 162 1094 148" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Fluffy Storybook Clouds -->
    <path d="M135 165 Q160 120 210 132 Q245 102 292 132 Q335 130 342 168 Q342 195 300 195 L155 195 Q122 195 135 165 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M590 125 Q615 90 658 100 Q690 78 730 105 Q765 105 768 135 Q768 156 730 156 L610 156 Q580 156 590 125 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <!-- Soft Rainbow Arch -->
    <path d="M220 430 A420 260 0 0 1 1060 430" fill="none" stroke="${C.red}" stroke-width="22" opacity="0.55"/>
    <path d="M242 430 A398 242 0 0 1 1038 430" fill="none" stroke="${C.yellow}" stroke-width="22" opacity="0.65"/>
    <path d="M264 430 A376 224 0 0 1 1016 430" fill="none" stroke="${C.blue}" stroke-width="22" opacity="0.55"/>
    <!-- Rolling Meadow Hills -->
    <path d="M0 445 Q310 355 640 430 Q970 505 1280 395 L1280 720 L0 720 Z" fill="#C7DEC0" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 500 Q410 435 820 515 Q1060 555 1280 480 L1280 720 L0 720 Z" fill="url(#${uid}_hill)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Number Stepping Stones -->
    <ellipse cx="260" cy="610" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="510" cy="590" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="770" cy="605" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="1020" cy="585" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <!-- Playground Treehouse Left -->
    <rect x="82" y="340" width="46" height="165" rx="14" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="105" cy="300" r="78" fill="#81B29A" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="165" cy="322" r="54" fill="#95C2A9" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

export function renderShapeFriendSvg(shapeId, uid = 'p58s') {
  const item = SHAPE_FRIENDS_4.find((s) => s.id === shapeId) || SHAPE_FRIENDS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);

  let bodyMarkup = '';
  if (item.shapeKey === 'circle') {
    bodyMarkup = `<circle cx="160" cy="148" r="82" fill="${item.fill}" stroke="${C.ink}" stroke-width="7"/>
      <circle cx="160" cy="148" r="64" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="10 8" opacity="0.7"/>`;
  } else if (item.shapeKey === 'triangle') {
    bodyMarkup = `<polygon points="160,54 252,226 68,226" fill="${item.fill}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="160,84 224,208 96,208" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="9 8" opacity="0.65"/>`;
  } else if (item.shapeKey === 'square') {
    bodyMarkup = `<rect x="78" y="68" width="164" height="164" rx="22" fill="${item.fill}" stroke="${C.ink}" stroke-width="7"/>
      <rect x="96" y="86" width="128" height="128" rx="14" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="9 8" opacity="0.65"/>`;
  } else {
    bodyMarkup = `<polygon points="160,48 188,112 256,118 204,164 220,232 160,196 100,232 116,164 64,118 132,112" fill="${item.fill}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`;
  }

  const faceY = item.shapeKey === 'triangle' ? 166 : 150;
  const dots = Array.from({ length: item.count }, (_, idx) => {
    const startX = 160 - ((item.count - 1) * 28) / 2;
    return `<circle cx="${startX + idx * 28}" cy="272" r="10" fill="${item.accent}" stroke="${C.ink}" stroke-width="4"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${bodyMarkup}
    <!-- Smiling Storybook Face -->
    <circle cx="136" cy="${faceY - 8}" r="7.5" fill="${C.ink}"/>
    <circle cx="133" cy="${faceY - 11}" r="2.5" fill="#FFFDF8"/>
    <circle cx="184" cy="${faceY - 8}" r="7.5" fill="${C.ink}"/>
    <circle cx="181" cy="${faceY - 11}" r="2.5" fill="#FFFDF8"/>
    <ellipse cx="118" cy="${faceY + 6}" rx="11" ry="6.5" fill="#F29F95" opacity="0.72"/>
    <ellipse cx="202" cy="${faceY + 6}" rx="11" ry="6.5" fill="#F29F95" opacity="0.72"/>
    <path d="M144 ${faceY + 12} Q160 ${faceY + 28} 176 ${faceY + 12}" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Countable Tactile Dots -->
    ${dots}
  </g>
</svg>`;
}

export function renderColorJarSvg(jarId, customHex = null, uid = 'p58j') {
  const jar = COLOR_JARS_4.find((j) => j.id === jarId) || COLOR_JARS_4[0];
  const fillHex = customHex || jar.hex;
  const f = paperFilter(`${uid}_${jar.id}`);

  if (jar.colorKey === 'mix') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${jar.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${jar.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${jar.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Stirring Spoon -->
    <path d="M214 68 L236 82 L176 172 L156 160 Z" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Mixing Bowl with Live Mixed Liquid -->
    <path d="M62 152 L258 152 C254 228 212 262 160 262 C108 262 66 228 62 152 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
    <ellipse cx="160" cy="152" rx="98" ry="28" fill="${fillHex}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M110 148 Q140 138 175 150" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
    <!-- Smiling Bowl Face -->
    <circle cx="136" cy="204" r="6.5" fill="${C.ink}"/>
    <circle cx="184" cy="204" r="6.5" fill="${C.ink}"/>
    <path d="M146 220 Q160 233 174 220" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Floating Sparkle Drops -->
    <circle cx="96" cy="104" r="10" fill="${fillHex}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="142" cy="84" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${jar.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${jar.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${jar.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Jar Cork Lid -->
    <rect x="108" y="54" width="104" height="36" rx="12" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Glass Paint Jar Body -->
    <rect x="78" y="90" width="164" height="172" rx="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
    <!-- Liquid Paint Fill -->
    <path d="M88 144 Q124 132 160 144 Q196 156 232 144 L232 228 A26 26 0 0 1 206 254 L114 254 A26 26 0 0 1 88 228 Z" fill="${fillHex}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Cute Smiling Paint Face -->
    <circle cx="138" cy="192" r="6.5" fill="${C.ink}"/>
    <circle cx="182" cy="192" r="6.5" fill="${C.ink}"/>
    <path d="M148 208 Q160 220 172 208" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Glass Highlight -->
    <path d="M106 112 L106 218" fill="none" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" opacity="0.65"/>
  </g>
</svg>`;
}

export function playPlaygroundMarimbaCue(freq = 523.25) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Graceful no-op when audio is blocked
  }
}

export const PACK58_PLAYGROUND = {
  id: '58-sekil-sayi-ve-renk-oyun-parki-v2',
  title: 'Şekil, Sayı & Renk Karışım Oyun Parkı UI Seti v2',
  scenes: PLAYGROUND_SCENES_2,
  shapes: SHAPE_FRIENDS_4,
  jars: COLOR_JARS_4,
};
