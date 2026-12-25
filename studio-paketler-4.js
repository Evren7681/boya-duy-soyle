// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112)
// ---- 58-sekil-sayi-ve-renk-oyun-parki-v2 (shapes-colors-playground-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const PLAYGROUND_SCENES_2 = [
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

const SHAPE_FRIENDS_4 = [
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

const COLOR_JARS_4 = [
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

const COLOR_MIX_RECIPES = {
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

function resolveColorMix(a, b) {
  return (
    COLOR_MIX_RECIPES[`${a}+${b}`] || {
      tr: 'Yeşil',
      en: 'Green',
      hex: '#81B29A',
      hintTr: 'İki renk harika bir uyumla karıştı!',
    }
  );
}

function renderPlaygroundSceneSvg(sceneId, uid = 'p58') {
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

function renderShapeFriendSvg(shapeId, uid = 'p58s') {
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

function renderColorJarSvg(jarId, customHex = null, uid = 'p58j') {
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

function playPlaygroundMarimbaCue(freq = 523.25) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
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

const PACK58_PLAYGROUND = {
  id: '58-sekil-sayi-ve-renk-oyun-parki-v2',
  title: 'Şekil, Sayı & Renk Karışım Oyun Parkı UI Seti v2',
  scenes: PLAYGROUND_SCENES_2,
  shapes: SHAPE_FRIENDS_4,
  jars: COLOR_JARS_4,
};

if(typeof window!=='undefined')window.BDS_PACK58={PLAYGROUND_SCENES_2,SHAPE_FRIENDS_4,COLOR_JARS_4,COLOR_MIX_RECIPES,resolveColorMix,renderPlaygroundSceneSvg,renderShapeFriendSvg,renderColorJarSvg,playPlaygroundMarimbaCue,PACK58_PLAYGROUND};

})();
// ---- 59-gunluk-rutin-ve-gorev-panosu-v2 (daily-routines-board-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 59
 * Umi'nin Sabah–Akşam Rutin Panosu & Yıldız Ödülleri UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) rutin panosu & yıldız kutlama sahnesi
 * - 6 adet 320x320 dokunsal günlük rutin madalyonu
 * - 2 adet 320x320 Günün Yıldızı ödül rozeti
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sun: '#F2CC6B',
  coral: '#E07A5F',
  sage: '#81B29A',
  sky: '#73AECF',
  lavender: '#9F86C0',
  wood: '#C59A6F',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.12" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

const ROUTINE_SCENES_2 = [
  {
    id: 'scene_morning_routine_board',
    title: 'Güneşli Sabah & Gün İçi Rutin Panosu',
    subtitle: 'Her küçük alışkanlıkta bir yıldız parlar',
  },
  {
    id: 'scene_star_reward_celebration',
    title: 'Günün Yıldızı Kutlama Sahnesi',
    subtitle: 'Tüm rutinler tamamlandığında Umi alkışlar',
  },
];

const DAILY_ROUTINES_6 = [
  {
    id: 'routine_brush_teeth',
    tr: 'Diş Fırçala',
    en: 'Brush Teeth',
    cheerTr: 'Pırıl pırıl gülüşler! Dişler tertemiz oldu!',
    bg: '#EAF5FA',
    accent: '#73AECF',
    noteFreq: 523.25,
  },
  {
    id: 'routine_wash_hands',
    tr: 'Ellerini Yıka',
    en: 'Wash Hands',
    cheerTr: 'Köpük köpük tertemiz eller, harikasın!',
    bg: '#EEF7F0',
    accent: '#81B29A',
    noteFreq: 587.33,
  },
  {
    id: 'routine_tidy_toys',
    tr: 'Oyuncakları Topla',
    en: 'Tidy Toys',
    cheerTr: 'Oyuncaklar sepetine girdi, oda mis gibi oldu!',
    bg: '#FDF4EA',
    accent: '#E07A5F',
    noteFreq: 659.25,
  },
  {
    id: 'routine_drink_water',
    tr: 'Su İç',
    en: 'Drink Water',
    cheerTr: 'Taze suyla enerji dolduk, afiyet olsun!',
    bg: '#ECF6FA',
    accent: '#5B98AD',
    noteFreq: 698.46,
  },
  {
    id: 'routine_read_book',
    tr: 'Masal Dinle',
    en: 'Read a Story',
    cheerTr: 'Bir masal sayfası daha kalbimizi ısıttı!',
    bg: '#F8EFF6',
    accent: '#9F86C0',
    noteFreq: 783.99,
  },
  {
    id: 'routine_say_thanks',
    tr: 'Teşekkür Et',
    en: 'Say Thank You',
    cheerTr: 'Nazik sözler herkesi gülümsetir!',
    bg: '#FDF7E3',
    accent: '#C86D4A',
    noteFreq: 880.0,
  },
];

const ROUTINE_BADGES_2 = [
  {
    id: 'badge_daily_star_crown',
    title: 'Günün Yıldız Tacı',
    bg: '#FDF7E3',
    accent: '#F2CC6B',
  },
  {
    id: 'badge_habit_helper_ribbon',
    title: 'Umi’nin Minik Yardımcısı',
    bg: '#EEF7F0',
    accent: '#81B29A',
  },
];

function renderRoutineSceneSvg(sceneId, uid = 'p59') {
  const f = paperFilter(`${uid}_${sceneId}`);
  if (sceneId === 'scene_star_reward_celebration') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Günün Yıldızı Kutlama Sahnesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_cel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF4D4"/>
      <stop offset="100%" stop-color="#F7DEC1"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cel)"/>
    <!-- Golden Celebration Rays -->
    <circle cx="640" cy="340" r="245" fill="#FFFDF8" opacity="0.65"/>
    <circle cx="640" cy="340" r="185" fill="${C.sun}" opacity="0.32"/>
    <!-- Big Storybook Star -->
    <polygon points="640,120 698,255 842,268 732,364 766,506 640,432 514,506 548,364 438,268 582,255" fill="${C.sun}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="606" cy="322" r="9" fill="${C.ink}"/>
    <circle cx="674" cy="322" r="9" fill="${C.ink}"/>
    <path d="M616 356 Q640 378 664 356" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Floating Confetti Stars & Hearts -->
    <circle cx="240" cy="195" r="20" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1040" cy="185" r="22" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="285" cy="485" r="18" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="995" cy="475" r="20" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M120 610 Q640 530 1160 610 L1280 720 L0 720 Z" fill="#A5CBA8" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Sabah Rutin Panosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDF4E3"/>
      <stop offset="100%" stop-color="#EFE2CB"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Wooden Storybook Bulletin Frame -->
    <rect x="70" y="64" width="1140" height="592" rx="46" fill="#D5AE82" stroke="${C.ink}" stroke-width="8"/>
    <rect x="104" y="98" width="1072" height="524" rx="34" fill="#FAF6EE" stroke="${C.ink}" stroke-width="5"/>
    <!-- Morning Sun & Evening Moon Header Medallions -->
    <circle cx="220" cy="210" r="54" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M1070 165 A48 48 0 1 0 1070 255 A36 36 0 1 1 1070 165 Z" fill="#E8D8A0" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Ribbon Path connecting 6 Routine Spots -->
    <path d="M220 390 Q430 300 640 390 Q850 480 1060 390" fill="none" stroke="${C.sage}" stroke-width="14" stroke-linecap="round" stroke-dasharray="22 18" opacity="0.65"/>
    <circle cx="260" cy="390" r="24" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="450" cy="348" r="24" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="640" cy="390" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="830" cy="432" r="24" fill="${C.sun}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1020" cy="390" r="24" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`;
}

function renderRoutineStepSvg(routineId, uid = 'p59r') {
  const item = DAILY_ROUTINES_6.find((r) => r.id === routineId) || DAILY_ROUTINES_6[0];
  const f = paperFilter(`${uid}_${item.id}`);

  let icon = '';
  if (item.id === 'routine_brush_teeth') {
    icon = `<rect x="74" y="162" width="176" height="32" rx="16" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="196" y="122" width="52" height="42" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <line x1="212" y1="124" x2="212" y2="160" stroke="${C.ink}" stroke-width="4"/>
      <line x1="230" y1="124" x2="230" y2="160" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="106" cy="112" r="16" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="142" cy="96" r="11" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'routine_wash_hands') {
    icon = `<ellipse cx="160" cy="186" rx="76" ry="52" fill="#F6C8B8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="122" cy="126" r="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="168" cy="108" r="30" fill="#E3F4FB" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="212" cy="134" r="20" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="144" cy="186" r="5" fill="${C.ink}"/>
      <circle cx="176" cy="186" r="5" fill="${C.ink}"/>
      <path d="M150 202 Q160 212 170 202" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (item.id === 'routine_tidy_toys') {
    icon = `<path d="M84 156 L236 156 L218 242 L102 242 Z" fill="${C.wood}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="104" y="106" width="52" height="50" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="188,92 222,156 154,156" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>`;
  } else if (item.id === 'routine_drink_water') {
    icon = `<path d="M104 92 L216 92 L200 248 L120 248 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M112 146 Q160 134 208 146 L198 242 L122 242 Z" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="144" cy="194" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="194" r="5.5" fill="${C.ink}"/>
      <path d="M150 208 Q160 218 170 208" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (item.id === 'routine_read_book') {
    icon = `<path d="M72 108 Q116 92 160 112 L160 232 Q116 214 72 228 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M248 108 Q204 92 160 112 L160 232 Q204 214 248 228 Z" fill="#FFF7E6" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="204,132 212,152 232,154 216,168 222,188 204,176 186,188 192,168 176,154 196,152" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    icon = `<path d="M160 242 C102 204 74 166 74 128 C74 96 98 76 126 76 C144 76 154 88 160 100 C166 88 176 76 194 76 C222 76 246 96 246 128 C246 166 218 204 160 242 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="140" cy="144" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="144" r="6" fill="${C.ink}"/>
      <path d="M148 164 Q160 176 172 164" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${icon}
  </g>
</svg>`;
}

function renderRoutineBadgeSvg(badgeId, uid = 'p59b') {
  const item = ROUTINE_BADGES_2.find((b) => b.id === badgeId) || ROUTINE_BADGES_2[0];
  const f = paperFilter(`${uid}_${item.id}`);

  if (item.id === 'badge_habit_helper_ribbon') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="116,184 96,268 142,244 156,274 160,188" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="204,184 224,268 178,244 164,274 160,188" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="160" cy="138" r="74" fill="${C.sage}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="138" r="54" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M132 138 L152 158 L192 118" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Royal Storybook Star Crown -->
    <polygon points="68,224 88,108 134,158 160,84 186,158 232,108 252,224" fill="${C.sun}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="68" y="218" width="184" height="28" rx="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="88" cy="100" r="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="160" cy="76" r="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="232" cy="100" r="12" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`;
}

function playRoutineStarCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [freq, freq * 1.25].forEach((fVal, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.09;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(fVal, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK59_DAILY_ROUTINES = {
  id: '59-gunluk-rutin-ve-gorev-panosu-v2',
  title: 'Umi’nin Sabah–Akşam Rutin Panosu & Yıldız Ödülleri UI Seti v2',
  scenes: ROUTINE_SCENES_2,
  routines: DAILY_ROUTINES_6,
  badges: ROUTINE_BADGES_2,
};

if(typeof window!=='undefined')window.BDS_PACK59={ROUTINE_SCENES_2,DAILY_ROUTINES_6,ROUTINE_BADGES_2,renderRoutineSceneSvg,renderRoutineStepSvg,renderRoutineBadgeSvg,playRoutineStarCue,PACK59_DAILY_ROUTINES};

})();
// ---- 60-masal-kutuphanesi-genis-raf-v2 (story-library-passport-v2.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 60 (60/60 Milestone!)
 * Geniş Masal Rafı: 4 Etkileşimli Kitap & Kâşif Pasaportu UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) Ağaç Ev Masal Rafı ve Kâşif Pasaportu Masası sahnesi
 * - 4 adet 320x400 resimli hikâye kitabı kapağı
 * - 4 adet 320x320 Kâşif Pasaportu damgası
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  sun: '#F2CC6B',
  coral: '#E07A5F',
  sage: '#81B29A',
  sky: '#73AECF',
  lavender: '#9F86C0',
  night: '#2C3052',
  wood: '#B48256',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.12" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

const LIBRARY_SCENES_2 = [
  {
    id: 'scene_cozy_library_bookshelf',
    title: 'Ağaç Ev Masal Rafı',
    subtitle: '4 etkileşimli çift dilli resimli kitap',
  },
  {
    id: 'scene_explorer_passport_desk',
    title: 'Umi’nin Kâşif Pasaportu Masası',
    subtitle: 'Keşfettiğin her dünya için yeni bir pasaport pulu',
  },
];

const STORYBOOKS_4 = [
  {
    id: 'cover_rainbow_bridge',
    titleTr: 'Gökkuşağı Köprüsü',
    titleEn: 'The Rainbow Bridge',
    moodTr: 'Macera & Paylaşma',
    bg: '#EDF6FA',
    accent: '#73AECF',
    nightDefault: false,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Sabah Çayırı',
        chapterEn: 'Chapter 1 · Morning Meadow',
        text34Tr: 'Umi sabah güneşini görünce zıpladı! Çayırda rengârenk bir köprü parlıyordu.',
        text57Tr: 'Umi sabah güneşini selamladı ve çayırın üstünde yedi renkli gökkuşağı köprüsünü fark etti.',
        textEn: 'Umi greeted the morning sun and spotted a glowing seven-color rainbow bridge over the meadow.',
        highlightWordTr: 'Gökkuşağı',
        highlightWordEn: 'Rainbow',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Kirpi Pipo ile Karşılaşma',
        chapterEn: 'Chapter 2 · Meeting Pipo',
        text34Tr: 'Köprüde Kirpi Pipo bekliyordu. Umi ona kırmızı bir çilek uzattı!',
        text57Tr: 'Köprünün ortasında meraklı Kirpi Pipo el sallıyordu. Umi sepetinden en tatlı çileği paylaştı.',
        textEn: 'Curious Pipo the hedgehog waved from the bridge, and Umi shared his sweetest berry.',
        highlightWordTr: 'Arkadaş',
        highlightWordEn: 'Friend',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Mutlu Son',
        chapterEn: 'Chapter 3 · Happy Ending',
        text34Tr: 'Birlikte güldüler, gökyüzüne yıldız çizdiler ve kasabaya döndüler!',
        text57Tr: 'İki dost el ele verince köprü müzik gibi çınladı; paylaşmanın sevinci tüm kasabayı sardı.',
        textEn: 'Hand in hand, the two friends made the bridge chime softly, filling the whole town with joy.',
        highlightWordTr: 'Paylaşmak',
        highlightWordEn: 'Sharing',
      },
    ],
  },
  {
    id: 'cover_sparkle_firetruck',
    titleTr: 'Köpüklü İtfaiye',
    titleEn: 'The Sparkle Firetruck',
    moodTr: 'Yardım & Neşe',
    bg: '#FCEEE9',
    accent: '#E07A5F',
    nightDefault: false,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Çamurlu Tekerlekler',
        chapterEn: 'Chapter 1 · Muddy Wheels',
        text34Tr: 'Kırmızı itfaiye bahçeden geldi! Üstünde komik çamur benekleri vardı.',
        text57Tr: 'Kırmızı itfaiye yağmur sonrası parktan döndü; kapısında minik çamur benekleri gülümsüyordu.',
        textEn: 'The bright red firetruck rolled back from the rainy park covered in funny mud spots.',
        highlightWordTr: 'İtfaiye',
        highlightWordEn: 'Firetruck',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Gökkuşağı Köpükleri',
        chapterEn: 'Chapter 2 · Rainbow Bubbles',
        text34Tr: 'Fışşş! Umi süngerle köpük yaptı, her yer sabun balonlarıyla doldu.',
        text57Tr: 'Umi yumuşacık süngeri ve gökkuşağı hortumuyla köpükler çıkardı; araba ayna gibi parladı.',
        textEn: 'Umi squeezed the soapy sponge and sprayed a rainbow hose until the truck shone like a mirror.',
        highlightWordTr: 'Köpük',
        highlightWordEn: 'Bubble',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Çiçek Sulama Görevi',
        chapterEn: 'Chapter 3 · Flower Watering',
        text34Tr: 'Temiz itfaiye papatyaları suladı! Her çiçek neşeyle sallandı.',
        text57Tr: 'Pırıl pırıl itfaiye bu kez çayırın susayan papatyalarına serin su taşıdı; tüm kasaba alkışladı.',
        textEn: 'The sparkling firetruck gently watered the thirsty daisies, and the whole town cheered.',
        highlightWordTr: 'Çiçek',
        highlightWordEn: 'Flower',
      },
    ],
  },
  {
    id: 'cover_star_train',
    titleTr: 'Yıldız Treni',
    titleEn: 'The Star Train',
    moodTr: 'Merak & Keşif',
    bg: '#EEF7F0',
    accent: '#81B29A',
    nightDefault: false,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Çuf Çuf İstasyon',
        chapterEn: 'Chapter 1 · Choo-Choo Station',
        text34Tr: 'Çuf çuf! Renkli masal treni istasyonda hazır. Biletler elde!',
        text57Tr: 'Çuf çuf! Umi ile Kaplumbağa Toto, altın düdüklü masal treninin ilk vagonuna yerleşti.',
        textEn: 'Choo-choo! Umi and Toto the turtle hopped aboard the colorful storybook train.',
        highlightWordTr: 'Tren',
        highlightWordEn: 'Train',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Bulutların Üstünde',
        chapterEn: 'Chapter 2 · Above the Clouds',
        text34Tr: 'Tren yumuşak bulutların arasından geçti. Yıldızlar göz kırptı!',
        text57Tr: 'Raylar pamuk gibi bulutlara kıvrıldı; Baykuş Lulu pencereden parlayan yıldızları saydı.',
        textEn: 'The tracks curved through cotton clouds as Lulu the owl counted twinkling stars from the window.',
        highlightWordTr: 'Bulut',
        highlightWordEn: 'Cloud',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Kâşif Damgası',
        chapterEn: 'Chapter 3 · Explorer Stamp',
        text34Tr: 'Yolculuk bitti! Herkesin pasaportuna altın yıldız damgası basıldı.',
        text57Tr: 'Tren neşeyle kasabaya döndü ve tüm kâşifler pasaportlarına yeni bir yıldız pulu kazandı.',
        textEn: 'The train glided safely back to town, earning every explorer a bright golden star stamp.',
        highlightWordTr: 'Yıldız',
        highlightWordEn: 'Star',
      },
    ],
  },
  {
    id: 'cover_sleepy_moon',
    titleTr: 'Uykulu Ay Dede',
    titleEn: 'Sleepy Grandpa Moon',
    moodTr: 'Akşam & Sakinlik',
    bg: '#2A2F4F',
    accent: '#F2CC6B',
    nightDefault: true,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Fenerler Yanıyor',
        chapterEn: 'Chapter 1 · Lanterns Glow',
        text34Tr: 'Akşam oldu. Kasabada sarı fenerler yumuşacık parladı.',
        text57Tr: 'Gökyüzü kadife laciverde döndü; Ay Dede bulut yastığını kabartıp kasabaya gülümsedi.',
        textEn: 'The sky turned velvet indigo as Grandpa Moon fluffed his cloud pillow and smiled down.',
        highlightWordTr: 'Ay',
        highlightWordEn: 'Moon',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Derin Nefes',
        chapterEn: 'Chapter 2 · Deep Breath',
        text34Tr: 'Umi derin bir nefes aldı, yavaşça verdi. Pijaması sıcacıktı.',
        text57Tr: 'Ateşböcekleri pencerenin önünde usulca dans ederken Umi üç kez derin ve sakin nefes aldı.',
        textEn: 'As fireflies danced outside the window, Umi took three slow, peaceful breaths.',
        highlightWordTr: 'Sakin',
        highlightWordEn: 'Calm',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Tatlı Rüyalar',
        chapterEn: 'Chapter 3 · Sweet Dreams',
        text34Tr: 'İyi geceler yıldızlar, iyi geceler Umi. Tatlı rüyalar!',
        text57Tr: 'Ninni melodisi yavaşça fısıldadı; yarın yeni renklerle uyanmak üzere herkes huzurla uyudu.',
        textEn: 'A gentle lullaby whispered goodnight as everyone drifted into cozy, colorful dreams.',
        highlightWordTr: 'Rüya',
        highlightWordEn: 'Dream',
      },
    ],
  },
];

const PASSPORT_STAMPS_4 = [
  {
    id: 'stamp_artist_palette',
    title: 'Minik Ressam',
    requirementTr: 'Boyama veya Teraryum',
    bg: '#FCEEE9',
    accent: '#E07A5F',
  },
  {
    id: 'stamp_word_explorer',
    title: 'Kelime Kâşifi',
    requirementTr: '2+ TR/EN Kelime Dinle',
    bg: '#EAF4FA',
    accent: '#73AECF',
  },
  {
    id: 'stamp_habit_hero',
    title: 'Rutin Kahramanı',
    requirementTr: '2+ Günlük Rutin',
    bg: '#EEF7F0',
    accent: '#81B29A',
  },
  {
    id: 'stamp_color_scientist',
    title: 'Renk Bilgini',
    requirementTr: 'Oyun Parkında Renk Karıştır',
    bg: '#FDF7E3',
    accent: '#C86D4A',
  },
];

function renderLibrarySceneSvg(sceneId, uid = 'p60') {
  const f = paperFilter(`${uid}_${sceneId}`);
  if (sceneId === 'scene_explorer_passport_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Umi Kâşif Pasaportu Masası">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="#F5EBDC"/>
    <!-- Open Storybook Passport Book -->
    <rect x="190" y="110" width="900" height="500" rx="34" fill="${C.wood}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="218" y="136" width="414" height="448" rx="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="648" y="136" width="414" height="448" rx="18" fill="#FFF9EE" stroke="${C.ink}" stroke-width="5"/>
    <line x1="640" y1="132" x2="640" y2="588" stroke="${C.ink}" stroke-width="6"/>
    <!-- Left Page Compass Rose -->
    <circle cx="425" cy="340" r="105" fill="#EDF5FA" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 8"/>
    <polygon points="425,250 448,325 515,340 448,355 425,430 402,355 335,340 402,325" fill="${C.sun}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Right Page 4 Stamp Slots -->
    <circle cx="760" cy="260" r="56" fill="none" stroke="${C.coral}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="945" cy="260" r="56" fill="none" stroke="${C.sky}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="760" cy="445" r="56" fill="none" stroke="${C.sage}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="945" cy="445" r="56" fill="none" stroke="${C.lavender}" stroke-width="4" stroke-dasharray="8 8"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ağaç Ev Masal Rafı">
  <defs>
    ${f}
    <linearGradient id="${uid}_lib" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF2E4"/>
      <stop offset="100%" stop-color="#EBDCC6"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_lib)"/>
    <!-- Round Treehouse Window -->
    <circle cx="640" cy="190" r="115" fill="#D9EEF9" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="686" cy="154" r="28" fill="${C.sun}" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="640" y1="75" x2="640" y2="305" stroke="${C.ink}" stroke-width="5"/>
    <line x1="525" y1="190" x2="755" y2="190" stroke="${C.ink}" stroke-width="5"/>
    <!-- Warm Wooden Bookshelves -->
    <rect x="90" y="340" width="1100" height="28" rx="12" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="90" y="575" width="1100" height="32" rx="12" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Decorative Books & Lantern -->
    <rect x="135" y="218" width="44" height="122" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="186" y="236" width="40" height="104" rx="8" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="234" y="210" width="46" height="130" rx="8" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1030" y="228" width="66" height="112" rx="18" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1063" cy="284" r="22" fill="#FFFDF8" opacity="0.85"/>
  </g>
</svg>`;
}

function renderStorybookCoverSvg(bookId, uid = 'p60c') {
  const book = STORYBOOKS_4.find((b) => b.id === bookId) || STORYBOOKS_4[0];
  const f = paperFilter(`${uid}_${book.id}`);
  const isDark = book.nightDefault;

  let art = '';
  if (book.id === 'cover_rainbow_bridge') {
    art = `<path d="M58 250 A102 95 0 0 1 262 250" fill="none" stroke="${C.coral}" stroke-width="18"/>
      <path d="M74 250 A86 80 0 0 1 246 250" fill="none" stroke="${C.sun}" stroke-width="18"/>
      <path d="M90 250 A70 65 0 0 1 230 250" fill="none" stroke="${C.sage}" stroke-width="18"/>
      <circle cx="96" cy="252" r="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="224" cy="252" r="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>`;
  } else if (book.id === 'cover_sparkle_firetruck') {
    art = `<rect x="64" y="168" width="192" height="86" rx="22" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="176" y="182" width="56" height="38" rx="10" fill="#DDF0F9" stroke="${C.ink}" stroke-width="5"/>
      <rect x="86" y="144" width="110" height="24" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="108" cy="258" r="24" fill="${C.ink}" stroke="#FFFDF8" stroke-width="5"/>
      <circle cx="212" cy="258" r="24" fill="${C.ink}" stroke="#FFFDF8" stroke-width="5"/>
      <circle cx="242" cy="118" r="16" fill="#E1F4FC" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (book.id === 'cover_star_train') {
    art = `<rect x="66" y="164" width="186" height="88" rx="20" fill="${C.sage}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="84" y="114" width="52" height="52" rx="12" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="178" y="132" width="54" height="34" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="110" cy="256" r="22" fill="${C.ink}" stroke="${C.sun}" stroke-width="5"/>
      <circle cx="206" cy="256" r="22" fill="${C.ink}" stroke="${C.sun}" stroke-width="5"/>
      <circle cx="204" cy="96" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    art = `<path d="M188 106 A74 74 0 1 0 188 250 A56 56 0 1 1 188 106 Z" fill="${C.sun}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="222" cy="126" r="10" fill="#FFF7D6"/>
      <circle cx="242" cy="176" r="7" fill="#FFF7D6"/>
      <path d="M62 284 Q112 246 164 268 Q216 248 258 284 Z" fill="#4C5280" stroke="${C.ink}" stroke-width="5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400" role="img" aria-label="${book.titleTr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${book.id}_paper)">
    <!-- Hardcover Book Spine & Board -->
    <rect x="18" y="16" width="284" height="368" rx="34" fill="${book.bg}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="18" y="16" width="32" height="368" rx="14" fill="${book.accent}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Illustrated Medallion Frame -->
    <rect x="64" y="48" width="214" height="270" rx="26" fill="${isDark ? '#383E66' : '#FFFDF8'}" stroke="${C.ink}" stroke-width="5"/>
    ${art}
    <!-- Gold Ribbon Bookmark -->
    <polygon points="228,16 258,16 258,64 243,52 228,64" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`;
}

function renderPassportStampSvg(stampId, uid = 'p60s') {
  const item = PASSPORT_STAMPS_4.find((s) => s.id === stampId) || PASSPORT_STAMPS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);

  let emblem = '';
  if (item.id === 'stamp_artist_palette') {
    emblem = `<ellipse cx="160" cy="164" rx="74" ry="56" fill="#EED0A8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="128" cy="144" r="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="164" cy="134" r="12" fill="${C.sun}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="198" cy="150" r="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="186" cy="186" r="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'stamp_word_explorer') {
    emblem = `<circle cx="160" cy="160" r="64" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="160" cy="160" rx="30" ry="64" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="96" y1="160" x2="224" y2="160" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="212" cy="108" r="14" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'stamp_habit_hero') {
    emblem = `<polygon points="160,88 182,138 236,144 196,180 208,234 160,206 112,234 124,180 84,144 138,138" fill="${C.sun}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M138 164 L154 180 L186 146" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else {
    emblem = `<path d="M136 92 L184 92 L184 138 L226 218 A20 20 0 0 1 208 244 L112 244 A20 20 0 0 1 94 218 L136 138 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M116 186 L204 186 L220 218 A14 14 0 0 1 206 236 L114 236 A14 14 0 0 1 100 218 Z" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="152" r="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <circle cx="160" cy="160" r="140" fill="${item.bg}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="160" r="120" fill="none" stroke="${item.accent}" stroke-width="5" stroke-dasharray="12 8"/>
    ${emblem}
  </g>
</svg>`;
}

const PACK60_LIBRARY_PASSPORT = {
  id: '60-masal-kutuphanesi-genis-raf-v2',
  title: 'Geniş Masal Rafı: 4 Etkileşimli Kitap & Kâşif Pasaportu UI Seti v2',
  scenes: LIBRARY_SCENES_2,
  books: STORYBOOKS_4,
  stamps: PASSPORT_STAMPS_4,
};

if(typeof window!=='undefined')window.BDS_PACK60={LIBRARY_SCENES_2,STORYBOOKS_4,PASSPORT_STAMPS_4,renderLibrarySceneSvg,renderStorybookCoverSvg,renderPassportStampSvg,PACK60_LIBRARY_PASSPORT};

})();
// ---- 61-kesif-dunyalari-ciftlik-okyanus-uzay-v2 (explorer-worlds-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const EXPLORER_SCENES_3 = [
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

const EXPLORER_CARDS_6 = [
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

const EXPLORER_BADGES_1 = [
  {
    id: 'badge_world_compass',
    title: 'Üç Dünya Kâşifi Pusulası',
    subtitle: 'Çiftlik, Okyanus ve Uzay dostlarını keşfettin!',
  },
];

function renderExplorerSceneSvg(sceneId, uid = 'p61') {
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

function renderExplorerCardSvg(cardId, uid = 'p61c') {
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

function renderExplorerBadgeSvg(uid = 'p61b') {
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

function playExplorerCue(worldKey = 'farm') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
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

const PACK61_EXPLORER_WORLDS = {
  id: '61-kesif-dunyalari-ciftlik-okyanus-uzay-v2',
  title: 'Keşif Dünyaları: Çiftlik, Okyanus & Uzay UI Seti v2',
  scenes: EXPLORER_SCENES_3,
  cards: EXPLORER_CARDS_6,
  badges: EXPLORER_BADGES_1,
};

if(typeof window!=='undefined')window.BDS_PACK61={EXPLORER_SCENES_3,EXPLORER_CARDS_6,EXPLORER_BADGES_1,renderExplorerSceneSvg,renderExplorerCardSvg,renderExplorerBadgeSvg,playExplorerCue,PACK61_EXPLORER_WORLDS};

})();
// ---- 62-kukla-tiyatrosu-meslek-ve-dogum-gunu-v2 (puppet-theater-party-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 62
 * Kukla Tiyatrosu, Meslekler & Doğum Günü Şenliği UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Kadife Kukla Sahnesi & Bahçe Doğum Günü Şenliği)
 * - 4 adet 320x320 meslek kuklası (Astronot Umi, Şef Umi, Veteriner Pipo, Kaptan Lulu)
 * - 4 adet 320x320 şenlik & tiyatro öğesi (3 Mumlu Pasta, Balon Demeti, Masal Çarkı, Konfeti)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#EFE7DB',
  red: '#C86D4A',
  crimson: '#B85443',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#A97852',
  woodLight: '#D8B38E',
  bobo: '#C68B59',
  pipo: '#F4EAE0',
  lulu: '#D9824C',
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

const THEATER_PARTY_SCENES_2 = [
  {
    id: 'scene_velvet_puppet_stage',
    title: 'Kadife Kukla Tiyatrosu Sahnesi',
    subtitle: 'İki meslek kuklası seç, perdeleri aç ve kendi masalını dinle!',
  },
  {
    id: 'scene_birthday_garden_party',
    title: 'Bahçe Doğum Günü Şenliği',
    subtitle: 'Üç mumu dokunarak yak, dilek tut ve üfleyerek kutla!',
  },
];

const PUPPET_ACTORS_4 = [
  {
    id: 'actor_astronaut_bobo',
    nameTr: 'Astronot Umi',
    roleTr: 'Uzay Kâşifi',
    en: 'Astronaut Umi',
    bg: '#EEF3FA',
    accent: '#73AECF',
    lineTr: 'Merhaba! Kaskımı taktım, bugün yıldızlardan parıltılı taşlar topladım.',
    replyTr: 'Harika fikir! Birlikte uzay gemisine atlayıp yeni gezegenler görelim.',
  },
  {
    id: 'actor_chef_bobo',
    nameTr: 'Şef Umi',
    roleTr: 'Pastacı Şef',
    en: 'Chef Umi',
    bg: '#FDF5E6',
    accent: '#EC9A5B',
    lineTr: 'Fırından mis gibi çilekli kurabiye kokusu geliyor, tatmak ister misin?',
    replyTr: 'Yaşasın! Ben de üzerine renkli şekerlemeler serpmeye yardım edeyim.',
  },
  {
    id: 'actor_vet_pipo',
    nameTr: 'Veteriner Pipo',
    roleTr: 'Hayvan Dostu',
    en: 'Vet Pipo',
    bg: '#EDF6F0',
    accent: '#81B29A',
    lineTr: 'Dinle bak, minik kuşun kalbi tık tık ne kadar sağlıklı atıyor!',
    replyTr: 'Ne kadar naziksin! Şefkatli bakımınla bütün hayvan dostlarımız iyileşiyor.',
  },
  {
    id: 'actor_captain_lulu',
    nameTr: 'Kaptan Lulu',
    roleTr: 'Deniz Kaptanı',
    en: 'Captain Lulu',
    bg: '#FCEEE9',
    accent: '#C86D4A',
    lineTr: 'Dürbünümle baktım, ileride gökkuşağı adası görünüyor! Yelkenler fora!',
    replyTr: 'Hemen geliyorum Kaptan! Pusulamız hazır, neşeli bir yolculuk başlasın!',
  },
];

const PARTY_STAGE_ITEMS_4 = [
  {
    id: 'item_birthday_cake_candles',
    tr: 'Doğum Günü Pastası',
    en: 'Birthday Cake',
    bg: '#FDF3EC',
  },
  {
    id: 'item_party_balloon_bunch',
    tr: 'Şenlik Balonları',
    en: 'Party Balloons',
    bg: '#EEF5FA',
  },
  {
    id: 'item_story_wheel_spinner',
    tr: 'Masal Çarkı',
    en: 'Story Wheel',
    bg: '#F8EFF6',
  },
  {
    id: 'item_celebration_confetti',
    tr: 'Kutlama Konfetisi',
    en: 'Celebration Confetti',
    bg: '#FFF7E4',
  },
];

const STORY_WHEEL_PROMPTS_6 = [
  'Kayıp yıldız haritasını güneşli bahçede buldular!',
  'Fırında pişen dev çilekli pastayı tüm kasabayla paylaştılar!',
  'Yavru kirpinin ayağına sevgiyle yumuşacık bir yara bandı taktılar!',
  'Renkli yelkenliyle gökkuşağının altından şarkı söyleyerek geçtiler!',
  'Yağmur sonrası çıkan su birikintisinde kâğıt gemiler yüzdürdüler!',
  'Doğum günü şenliğinde üç dilek tutup neşeyle dans ettiler!',
];

function renderTheaterPartySceneSvg(sceneId, uid = 'p62') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_birthday_garden_party') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bahçe Doğum Günü Şenliği">
  <defs>
    ${f}
    <linearGradient id="${uid}_gardensky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9EEF8"/>
      <stop offset="68%" stop-color="#FFF7E8"/>
      <stop offset="100%" stop-color="#F8EBD4"/>
    </linearGradient>
    <linearGradient id="${uid}_lawn" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8CFA1"/>
      <stop offset="100%" stop-color="#7EA97E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_gardensky)"/>
    <!-- Garden Bunting Garlands -->
    <path d="M40 86 Q340 170 640 94 Q940 170 1240 86" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="150,108 190,164 226,118" fill="${C.pink}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="285,124 325,180 362,128" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="430,126 468,180 508,118" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="772,118 812,180 850,126" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="918,128 955,180 995,124" fill="${C.orange}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1054,118 1090,164 1130,108" fill="${C.purple}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Floating Pastel Balloons -->
    <line x1="155" y1="305" x2="170" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="155" cy="250" rx="46" ry="56" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1125" y1="305" x2="1110" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="1125" cy="250" rx="46" ry="56" fill="${C.blue}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1045" y1="265" x2="1068" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="1045" cy="215" rx="38" ry="48" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Garden Meadow -->
    <path d="M0 440 Q320 385 640 435 T1280 420 L1280 720 L0 720 Z" fill="url(#${uid}_lawn)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Festive Picnic Table -->
    <rect x="260" y="510" width="760" height="210" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <path d="M260 555 Q315 588 370 555 T480 555 T590 555 T700 555 T810 555 T920 555 T1020 555 L1020 510 L260 510 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Soft Confetti Dots -->
    <circle cx="470" cy="260" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="790" cy="245" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="640" cy="215" r="10" fill="${C.green}" stroke="${C.ink}" stroke-width="2.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kadife Kukla Tiyatrosu Sahnesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_stagebg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2A3356"/>
      <stop offset="100%" stop-color="#484C7A"/>
    </linearGradient>
    <linearGradient id="${uid}_woodstage" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9B186"/>
      <stop offset="100%" stop-color="#B07D56"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <!-- Starry Night Backdrop inside Theater -->
    <rect width="1280" height="720" fill="url(#${uid}_stagebg)"/>
    <circle cx="640" cy="250" r="180" fill="${C.yellow}" opacity="0.14"/>
    <polygon points="460,180 468,198 488,200 473,212 478,230 460,220 442,230 447,212 432,200 452,198" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <polygon points="820,170 828,188 848,190 833,202 838,220 820,210 802,220 807,202 792,190 812,188" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="640" cy="150" r="7" fill="#FFFDF8"/>
    <!-- Warm Wooden Puppet Stage Floor -->
    <rect x="0" y="515" width="1280" height="205" fill="url(#${uid}_woodstage)" stroke="${C.ink}" stroke-width="6"/>
    <line x1="0" y1="560" x2="1280" y2="560" stroke="${C.ink}" stroke-width="4" opacity="0.35"/>
    <!-- Left & Right Velvet Terracotta Curtains -->
    <path d="M0 0 L285 0 C255 180 215 360 155 520 L0 520 Z" fill="${C.crimson}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M1280 0 L995 0 C1025 180 1065 360 1125 520 L1280 520 Z" fill="${C.crimson}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Golden Curtain Ties -->
    <path d="M105 335 Q185 360 220 320" fill="none" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>
    <path d="M1175 335 Q1095 360 1060 320" fill="none" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>
    <!-- Top Scalloped Velvet Valance -->
    <path d="M0 0 L1280 0 L1280 95 Q1170 150 1060 95 Q950 150 840 95 Q740 150 640 95 Q540 150 440 95 Q330 150 220 95 Q110 150 0 95 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Golden Stage Arch Rim -->
    <circle cx="640" cy="82" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

function renderPuppetActorSvg(actorId, uid = 'p62a') {
  const actor = PUPPET_ACTORS_4.find((a) => a.id === actorId) || PUPPET_ACTORS_4[0];
  const f = paperFilter(`${uid}_${actor.id}`);
  let body = '';

  if (actor.id === 'actor_astronaut_bobo') {
    body = `
      <!-- Wooden Puppet Stick -->
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Space Suit Body -->
      <rect x="106" y="182" width="108" height="72" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <rect x="136" y="202" width="48" height="28" rx="8" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="216" r="5" fill="${C.yellow}"/>
      <circle cx="168" cy="216" r="5" fill="${C.red}"/>
      <!-- Bear Ears & Glass Space Helmet -->
      <circle cx="110" cy="88" r="20" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="210" cy="88" r="20" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="128" r="66" fill="#DCEFF9" opacity="0.65" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="130" r="46" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="144" rx="20" ry="15" fill="#F2D7B6"/>
      <circle cx="144" cy="122" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="122" r="5.5" fill="${C.ink}"/>
      <ellipse cx="160" cy="138" rx="6" ry="4.5" fill="${C.ink}"/>
      <path d="M150 150 Q160 158 170 150" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 96 Q130 78 156 76" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>`;
  } else if (actor.id === 'actor_chef_bobo') {
    body = `
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Chef Apron & Scarf -->
      <rect x="108" y="184" width="104" height="70" rx="26" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <path d="M126 186 L160 206 L194 186" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Wooden Spoon -->
      <line x1="226" y1="150" x2="210" y2="226" stroke="${C.wood}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="228" cy="144" rx="14" ry="19" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Umi Head -->
      <circle cx="114" cy="110" r="19" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="110" r="19" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="138" r="48" fill="${C.bobo}" stroke="${C.ink}" stroke-width="6"/>
      <!-- Puffy Chef Hat -->
      <path d="M118 96 Q104 62 134 62 Q146 42 174 56 Q204 52 204 82 Q212 96 198 104 L122 104 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <ellipse cx="160" cy="152" rx="20" ry="14" fill="#F2D7B6"/>
      <circle cx="144" cy="132" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="132" r="5.5" fill="${C.ink}"/>
      <ellipse cx="160" cy="146" rx="6" ry="4.5" fill="${C.ink}"/>
      <path d="M150 158 Q160 166 170 158" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (actor.id === 'actor_vet_pipo') {
    body = `
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Vet Mint Coat & Stethoscope -->
      <rect x="108" y="186" width="104" height="68" rx="26" fill="#E3F4EA" stroke="${C.ink}" stroke-width="6"/>
      <path d="M134 188 C134 224 186 224 186 188" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="160" cy="226" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Tall Bunny Ears -->
      <ellipse cx="134" cy="76" rx="16" ry="38" fill="${C.pipo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="134" cy="78" rx="8" ry="24" fill="${C.pink}"/>
      <ellipse cx="186" cy="76" rx="16" ry="38" fill="${C.pipo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="186" cy="78" rx="8" ry="24" fill="${C.pink}"/>
      <!-- Pipo Head -->
      <circle cx="160" cy="140" r="48" fill="${C.pipo}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="143" cy="132" r="5.5" fill="${C.ink}"/>
      <circle cx="177" cy="132" r="5.5" fill="${C.ink}"/>
      <polygon points="154,144 166,144 160,152" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>
      <path d="M148 160 Q160 169 172 160" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    body = `
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Striped Sailor Coat -->
      <rect x="108" y="186" width="104" height="68" rx="26" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="112" y1="212" x2="208" y2="212" stroke="#FFFDF8" stroke-width="8"/>
      <line x1="112" y1="232" x2="208" y2="232" stroke="#FFFDF8" stroke-width="8"/>
      <!-- Fox Ears & Captain Cap -->
      <polygon points="108,118 118,68 148,104" fill="${C.lulu}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="212,118 202,68 172,104" fill="${C.lulu}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="160" cy="142" r="48" fill="${C.lulu}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M124 148 Q160 182 196 148 L190 176 Q160 192 130 176 Z" fill="#FFFDF8"/>
      <!-- Captain Cap -->
      <path d="M120 100 Q160 72 200 100 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="122" y="96" width="76" height="14" rx="6" fill="#2A395D" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="88" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="143" cy="136" r="5.5" fill="${C.ink}"/>
      <circle cx="177" cy="136" r="5.5" fill="${C.ink}"/>
      <circle cx="160" cy="149" r="5.5" fill="${C.ink}"/>
      <path d="M148 160 Q160 169 172 160" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${actor.nameTr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${actor.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${actor.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${body}
  </g>
</svg>`;
}

function renderPartyStageItemSvg(itemId, litCandles = 3, uid = 'p62i') {
  const item = PARTY_STAGE_ITEMS_4.find((i) => i.id === itemId) || PARTY_STAGE_ITEMS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'item_birthday_cake_candles') {
    const candleXs = [118, 160, 202];
    const candles = candleXs
      .map((cx, i) => {
        const isLit = i < litCandles;
        const flame = isLit
          ? `<path d="M${cx} 60 C${cx + 12} 76 ${cx + 10} 92 ${cx} 96 C${cx - 10} 92 ${cx - 12} 76 ${cx} 60 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
             <circle cx="${cx}" cy="84" r="4.5" fill="${C.orange}"/>`
          : `<path d="M${cx} 84 Q${cx + 6} 72 ${cx - 4} 62" fill="none" stroke="#9B928A" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
        return `${flame}
          <rect x="${cx - 9}" y="98" width="18" height="44" rx="6" fill="${i === 1 ? C.blue : i === 0 ? C.pink : C.green}" stroke="${C.ink}" stroke-width="4.5"/>`;
      })
      .join('');

    art = `
      ${candles}
      <!-- Cake Base & Creamy Frosting -->
      <rect x="74" y="142" width="172" height="98" rx="22" fill="#F8D8B0" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M74 162 Q102 186 130 162 Q160 188 190 162 Q218 186 246 162 L246 146 A16 16 0 0 0 230 138 L90 138 A16 16 0 0 0 74 146 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="118" cy="204" r="7" fill="${C.pink}"/>
      <circle cx="160" cy="212" r="7" fill="${C.yellow}"/>
      <circle cx="202" cy="204" r="7" fill="${C.blue}"/>
      <!-- Cake Plate -->
      <ellipse cx="160" cy="248" rx="108" ry="20" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'item_party_balloon_bunch') {
    art = `
      <path d="M112 186 Q130 232 160 264" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 174 L160 266" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M208 186 Q190 232 160 264" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <ellipse cx="112" cy="138" rx="38" ry="48" fill="${C.pink}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="208" cy="138" rx="38" ry="48" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="160" cy="116" rx="44" ry="54" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M144 90 Q154 78 168 82" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>`;
  } else if (item.id === 'item_story_wheel_spinner') {
    art = `
      <circle cx="160" cy="164" r="92" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
      <path d="M160 164 L160 72 A92 92 0 0 1 252 164 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L252 164 A92 92 0 0 1 160 256 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L160 256 A92 92 0 0 1 68 164 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L68 164 A92 92 0 0 1 160 72 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="164" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="160,52 174,80 146,80" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else {
    art = `
      <!-- Celebration Confetti Burst -->
      <polygon points="104,232 160,132 216,232" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="126" y1="194" x2="194" y2="194" stroke="${C.yellow}" stroke-width="10"/>
      <polygon points="160,64 170,86 194,88 176,104 180,126 160,114 140,126 144,104 126,88 150,86" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="94" cy="108" r="14" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="228" cy="112" r="13" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <rect x="86" y="152" width="22" height="12" rx="5" fill="${C.pink}" stroke="${C.ink}" stroke-width="4" transform="rotate(-24 97 158)"/>
      <rect x="216" y="154" width="22" height="12" rx="5" fill="${C.purple}" stroke="${C.ink}" stroke-width="4" transform="rotate(24 227 160)"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function playStagePartyCue(type = 'curtain') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      type === 'celebrate'
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === 'candle'
          ? [659.25, 587.33]
          : type === 'wheel'
            ? [440, 523.25, 587.33, 659.25]
            : [392.0, 523.25, 659.25];
    seq.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'celebrate' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK62_THEATER_PARTY = {
  id: '62-kukla-tiyatrosu-meslek-ve-dogum-gunu-v2',
  title: 'Kukla Tiyatrosu, Meslekler & Doğum Günü Şenliği UI Seti v2',
  scenes: THEATER_PARTY_SCENES_2,
  actors: PUPPET_ACTORS_4,
  items: PARTY_STAGE_ITEMS_4,
  storyPrompts: STORY_WHEEL_PROMPTS_6,
};

if(typeof window!=='undefined')window.BDS_PACK62={THEATER_PARTY_SCENES_2,PUPPET_ACTORS_4,PARTY_STAGE_ITEMS_4,STORY_WHEEL_PROMPTS_6,renderTheaterPartySceneSvg,renderPuppetActorSvg,renderPartyStageItemSvg,playStagePartyCue,PACK62_THEATER_PARTY};

})();
// ---- 63-serbest-cizim-coklu-profil-rapor-v2 (freedraw-multiprofile-report-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 63
 * Serbest Çizim Tuvali, Çoklu Çocuk Profili & Ebeveyn Gelişim Raporu UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Serbest Çizim Ahşap Masası & Kardeş Profilleri Panosu)
 * - 4 adet 320x320 serbest çizim damgası ve fırça aracı (Yıldız, Kalp, Papatya, Gökkuşağı Fırça)
 * - 4 adet 320x320 çoklu profil & gelişim raporu madalyonu
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#EFE7DB',
  red: '#C86D4A',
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

const FREEDRAW_PROFILE_SCENES_2 = [
  {
    id: 'scene_freedraw_wooden_desk',
    title: 'Serbest Çizim Ahşap Masası',
    subtitle: 'Parmakla veya fareyle çiz, damga bas ve Sergi Duvarına as!',
  },
  {
    id: 'scene_sibling_profiles_board',
    title: 'Kardeş Profilleri & Gelişim Panosu',
    subtitle: 'Her çocuğun kendi masal defteri, çizimleri ve gelişim yıldızları',
  },
];

const FREEDRAW_TOOLS_4 = [
  {
    id: 'stamp_star_magic',
    stampKey: 'star',
    tr: 'Yıldız Damgası',
    en: 'Star Stamp',
    color: '#F2CC6B',
    bg: '#FFF8E5',
  },
  {
    id: 'stamp_warm_heart',
    stampKey: 'heart',
    tr: 'Kalp Damgası',
    en: 'Heart Stamp',
    color: '#E5989B',
    bg: '#FDEFF0',
  },
  {
    id: 'stamp_daisy_flower',
    stampKey: 'flower',
    tr: 'Papatya Damgası',
    en: 'Daisy Stamp',
    color: '#81B29A',
    bg: '#EDF6F0',
  },
  {
    id: 'tool_rainbow_pencil',
    stampKey: 'brush',
    tr: 'Gökkuşağı Fırçası',
    en: 'Soft Brush',
    color: '#73AECF',
    bg: '#EEF5FA',
  },
];

const GROWTH_MEDALS_4 = [
  {
    id: 'medal_sibling_stars',
    domainKey: 'family',
    tr: 'Kardeş Yıldızları',
    en: 'Sibling Profiles',
    bg: '#FFF6E4',
    accent: '#F2CC6B',
  },
  {
    id: 'medal_weekly_chart',
    domainKey: 'explorer',
    tr: 'Keşif & Mantık',
    en: 'Explorer & Logic',
    bg: '#EEF5FA',
    accent: '#73AECF',
  },
  {
    id: 'medal_story_voice',
    domainKey: 'language',
    tr: 'Dil & Masal Sesi',
    en: 'Story & Voice',
    bg: '#F4EFFA',
    accent: '#9F86C0',
  },
  {
    id: 'medal_art_gallery',
    domainKey: 'creativity',
    tr: 'Sanat & Yaratıcılık',
    en: 'Art & Creativity',
    bg: '#FCEEE9',
    accent: '#C86D4A',
  },
];

function renderFreedrawProfileSceneSvg(sceneId, uid = 'p63') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_sibling_profiles_board') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kardeş Profilleri ve Gelişim Panosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_cork" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7ECDC"/>
      <stop offset="100%" stop-color="#EAD8BE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="#FAF7F2"/>
    <!-- Wooden Framed Family Board -->
    <rect x="82" y="62" width="1116" height="596" rx="40" fill="${C.wood}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="114" y="94" width="1052" height="532" rx="28" fill="url(#${uid}_cork)" stroke="${C.ink}" stroke-width="5"/>
    <!-- Three Hanging Sibling Portrait Frames -->
    <rect x="195" y="170" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="310" cy="170" r="14" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="310" cy="276" r="56" fill="#FCEEE9" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="525" y="156" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="640" cy="156" r="14" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="640" cy="262" r="56" fill="#EDF6F0" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="855" y="170" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="970" cy="170" r="14" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="970" cy="276" r="56" fill="#EEF5FA" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Growth Ribbon & Stars -->
    <rect x="250" y="505" width="780" height="58" rx="29" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="272" y="521" width="520" height="26" rx="13" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="860,514 868,530 886,532 872,544 876,560 860,552 844,560 848,544 834,532 852,530" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="930,514 938,530 956,532 942,544 946,560 930,552 914,560 918,544 904,532 922,530" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Serbest Çizim Ahşap Masası">
  <defs>
    ${f}
    <linearGradient id="${uid}_oak" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E8CAA6"/>
      <stop offset="100%" stop-color="#CFA57A"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_oak)"/>
    <!-- Soft Wood Grain Lines -->
    <path d="M0 140 Q420 118 860 148 T1280 132" fill="none" stroke="${C.wood}" stroke-width="4" opacity="0.28"/>
    <path d="M0 595 Q460 572 910 605 T1280 588" fill="none" stroke="${C.wood}" stroke-width="4" opacity="0.28"/>
    <!-- Pinned Watercolor Paper Sheet -->
    <rect x="240" y="88" width="800" height="544" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <!-- Corner Washi Tape Strips -->
    <rect x="212" y="96" width="96" height="28" rx="6" fill="${C.yellow}" opacity="0.85" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-24 260 110)"/>
    <rect x="972" y="96" width="96" height="28" rx="6" fill="${C.green}" opacity="0.85" stroke="${C.ink}" stroke-width="3.5" transform="rotate(24 1020 110)"/>
    <!-- Pastel Pencils Cup Left -->
    <rect x="64" y="340" width="112" height="145" rx="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <rect x="84" y="248" width="18" height="94" rx="6" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="110" y="232" width="18" height="110" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="136" y="252" width="18" height="90" rx="6" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Stamp Palette Right -->
    <circle cx="1160" cy="400" r="64" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="1142" cy="378" r="14" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="1182" cy="382" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="1158" cy="422" r="14" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
}

function renderFreedrawToolSvg(toolId, uid = 'p63t') {
  const tool = FREEDRAW_TOOLS_4.find((t) => t.id === toolId) || FREEDRAW_TOOLS_4[0];
  const f = paperFilter(`${uid}_${tool.id}`);
  let art = '';

  if (tool.id === 'stamp_star_magic') {
    art = `
      <polygon points="160,58 190,122 260,130 208,178 222,248 160,214 98,248 112,178 60,130 130,122" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="142" cy="150" r="6" fill="${C.ink}"/>
      <circle cx="178" cy="150" r="6" fill="${C.ink}"/>
      <path d="M148 168 Q160 180 172 168" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (tool.id === 'stamp_warm_heart') {
    art = `
      <path d="M160 248 C96 202 64 156 64 118 C64 84 92 62 122 62 C142 62 154 74 160 88 C166 74 178 62 198 62 C228 62 256 84 256 118 C256 156 224 202 160 248 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="136" cy="132" r="6" fill="${C.ink}"/>
      <circle cx="184" cy="132" r="6" fill="${C.ink}"/>
      <path d="M146 150 Q160 162 174 150" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (tool.id === 'stamp_daisy_flower') {
    art = `
      <circle cx="160" cy="88" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="232" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="88" cy="160" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="232" cy="160" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="110" cy="110" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="210" cy="110" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="110" cy="210" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="210" cy="210" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="160" r="44" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="146" cy="154" r="5.5" fill="${C.ink}"/>
      <circle cx="174" cy="154" r="5.5" fill="${C.ink}"/>
      <path d="M148 170 Q160 180 172 170" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else {
    art = `
      <!-- Soft Storybook Paintbrush -->
      <path d="M84 236 C74 206 96 184 126 190 L138 202 C142 230 112 248 84 236 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="122" y="168" width="28" height="34" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-45 136 185)"/>
      <path d="M144 156 L222 78 C232 68 248 84 238 94 L160 172 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="96" cy="116" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="222" cy="212" r="16" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${tool.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${tool.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${tool.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderGrowthMedalSvg(medalId, uid = 'p63m') {
  const medal = GROWTH_MEDALS_4.find((m) => m.id === medalId) || GROWTH_MEDALS_4[0];
  const f = paperFilter(`${uid}_${medal.id}`);
  let icon = '';

  if (medal.id === 'medal_sibling_stars') {
    icon = `
      <circle cx="116" cy="156" r="44" fill="${C.pink}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="156" r="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="134" r="50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="144" cy="128" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="128" r="5.5" fill="${C.ink}"/>
      <path d="M148 146 Q160 156 172 146" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (medal.id === 'medal_weekly_chart') {
    icon = `
      <rect x="78" y="182" width="38" height="68" rx="12" fill="${C.green}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="141" y="138" width="38" height="112" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="204" y="96" width="38" height="154" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
      <line x1="62" y1="252" x2="258" y2="252" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  } else if (medal.id === 'medal_story_voice') {
    icon = `
      <path d="M72 108 C108 94 140 100 160 116 C180 100 212 94 248 108 L248 228 C212 214 180 220 160 236 C140 220 108 214 72 228 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="116" x2="160" y2="236" stroke="${C.ink}" stroke-width="5"/>
      <path d="M138 78 Q160 56 182 78" fill="none" stroke="${C.purple}" stroke-width="7" stroke-linecap="round"/>
      <path d="M122 60 Q160 32 198 60" fill="none" stroke="${C.purple}" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    icon = `
      <rect x="74" y="84" width="172" height="152" rx="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="122" cy="134" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M88 216 L142 156 L186 200 L212 174 L236 216 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${medal.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${medal.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${medal.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${icon}
  </g>
</svg>`;
}

function playStampPopCue(kind = 'star') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const base = kind === 'heart' ? 587.33 : kind === 'flower' ? 523.25 : 659.25;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(base * 1.35, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  } catch {
    // Graceful no-op
  }
}

const PACK63_FREEDRAW_MULTIPROFILE = {
  id: '63-serbest-cizim-coklu-profil-rapor-v2',
  title: 'Serbest Çizim, Çoklu Çocuk Profili & Gelişim Raporu UI Seti v2',
  scenes: FREEDRAW_PROFILE_SCENES_2,
  tools: FREEDRAW_TOOLS_4,
  medals: GROWTH_MEDALS_4,
};

if(typeof window!=='undefined')window.BDS_PACK63={FREEDRAW_PROFILE_SCENES_2,FREEDRAW_TOOLS_4,GROWTH_MEDALS_4,renderFreedrawProfileSceneSvg,renderFreedrawToolSvg,renderGrowthMedalSvg,playStampPopCue,PACK63_FREEDRAW_MULTIPROFILE};

})();
// ---- 64-dost-dinozorlar-ve-fosil-kazi-v2 (dino-valley-fossil-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const DINO_SCENES_2 = [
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

const DINO_FRIENDS_3 = [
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

const FOSSIL_TILES_3 = [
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

const DINO_ITEMS_2 = [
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

function renderDinoSceneSvg(sceneId, uid = 'p64') {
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

function renderDinoFriendSvg(dinoId, uid = 'p64d') {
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

function renderFossilTileSvg(fossilId, digLevel = 2, uid = 'p64f') {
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

function renderDinoItemSvg(itemId, hatched = false, uid = 'p64i') {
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

function playDinoCue(kind = 'dig') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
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

const PACK64_DINO_VALLEY = {
  id: '64-dost-dinozorlar-ve-fosil-kazi-v2',
  title: 'Dost Dinozorlar Vadisi & Fosil Kazı Odası UI Seti v2',
  scenes: DINO_SCENES_2,
  dinos: DINO_FRIENDS_3,
  fossils: FOSSIL_TILES_3,
  items: DINO_ITEMS_2,
};

if(typeof window!=='undefined')window.BDS_PACK64={DINO_SCENES_2,DINO_FRIENDS_3,FOSSIL_TILES_3,DINO_ITEMS_2,renderDinoSceneSvg,renderDinoFriendSvg,renderFossilTileSvg,renderDinoItemSvg,playDinoCue,PACK64_DINO_VALLEY};

})();
// ---- 65-masal-treni-ve-doga-kampi-v2 (train-camp-adventure-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const TRAIN_CAMP_SCENES_2 = [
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

const TRAIN_WAGONS_4 = [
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

const CAMP_TREASURES_4 = [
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

function renderTrainCampSceneSvg(sceneId, nightCamp = true, uid = 'p65') {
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

function renderTrainWagonSvg(wagonId, uid = 'p65w') {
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

function renderCampTreasureSvg(treasureId, uid = 'p65c') {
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

function playTrainCampCue(kind = 'couple') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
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

const PACK65_TRAIN_CAMP = {
  id: '65-masal-treni-ve-doga-kampi-v2',
  title: 'Renkli Masal Treni & Yıldızlı Doğa Kampı UI Seti v2',
  scenes: TRAIN_CAMP_SCENES_2,
  wagons: TRAIN_WAGONS_4,
  treasures: CAMP_TREASURES_4,
};

if(typeof window!=='undefined')window.BDS_PACK65={TRAIN_CAMP_SCENES_2,TRAIN_WAGONS_4,CAMP_TREASURES_4,renderTrainCampSceneSvg,renderTrainWagonSvg,renderCampTreasureSvg,playTrainCampCue,PACK65_TRAIN_CAMP};

})();
// ---- 66-bilim-bahcesi-hava-ve-sertifika-v2 (science-weather-certificate-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 66
 * Küçük Bilim Bahçesi, Gökkuşağı Hava Atölyesi & Başarı Sertifikası UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Cam Sera Bilim Bahçesi & Gökkuşağı Hava Tepesi)
 * - 4 adet 320x320 bitki büyüme aşaması (Tohum → Filiz → Tomurcuk → Güneş Çiçeği)
 * - 4 adet 320x320 gülümseyen hava durumu arkadaşı (Güneş, Bulut, Yağmur, Rüzgâr)
 * + Dinamik indirilebilir Başarı Sertifikası üreticisi (buildAchievementCertificateSvg)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  red: '#D96B52',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  greenDark: '#558761',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#B07D56',
  pot: '#C86D4A',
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

const SCIENCE_WEATHER_SCENES_2 = [
  {
    id: 'scene_sunlit_greenhouse_pot',
    title: 'Güneşli Cam Sera & Bilim Bahçesi',
    subtitle: 'Toprağa tohum ek, su ve güneş ver, çiçeğin büyümesini izle!',
  },
  {
    id: 'scene_rainbow_weather_hill',
    title: 'Gökkuşağı Hava Durumu Tepesi',
    subtitle: 'Güneş ile Yağmur dostunu buluştur, gökyüzünde gökkuşağı kur!',
  },
];

const PLANT_STAGES_4 = [
  {
    id: 'stage_0_seed',
    stageIndex: 0,
    tr: 'Minik Tohum',
    en: 'Tiny Seed',
    actionLabel: 'Toprağa Tohum Ek',
    factTr: 'Her kocaman ayçiçeği toprağın altında uyuyan minik bir tohumla başlar.',
    bg: '#FAF2E6',
  },
  {
    id: 'stage_1_sprout',
    stageIndex: 1,
    tr: 'Yeşil Filiz',
    en: 'Green Sprout',
    actionLabel: 'Su Ver & Filizlendir',
    factTr: 'Su içen tohum uyanır ve ilk iki taze yeşil yaprağını güneşe uzatır!',
    bg: '#EFF7F0',
  },
  {
    id: 'stage_2_bud',
    stageIndex: 2,
    tr: 'Büyüyen Tomurcuk',
    en: 'Growing Bud',
    actionLabel: 'Güneş Işığı Ver',
    factTr: 'Güneş ışığıyla güçlenen gövde uzar ve tepesinde altın bir tomurcuk belirir.',
    bg: '#EEF7E9',
  },
  {
    id: 'stage_3_sunflower',
    stageIndex: 3,
    tr: 'Güneş Çiçeği',
    en: 'Sunflower',
    actionLabel: 'Çiçek Açtı! ★',
    factTr: 'Tebrikler! Ayçiçeği güneşe bakarak kocaman açtı ve arılara merhaba dedi!',
    bg: '#FFF8E3',
  },
];

const WEATHER_FRIENDS_4 = [
  {
    id: 'weather_smiling_sun',
    weatherKey: 'sun',
    tr: 'Güneş',
    en: 'Sun',
    cheerTr: 'Sıcacık ışınlarımla çiçekleri ve gökyüzünü ısıtıyorum!',
    bg: '#FFF8E3',
  },
  {
    id: 'weather_fluffy_cloud',
    weatherKey: 'cloud',
    tr: 'Bulut',
    en: 'Cloud',
    cheerTr: 'Pamuk gibi süzülüp gökyüzünde serin gölgeler yapıyorum!',
    bg: '#EFF5FA',
  },
  {
    id: 'weather_gentle_rain',
    weatherKey: 'rain',
    tr: 'Yağmur',
    en: 'Rain',
    cheerTr: 'Şıp şıp şıp! Toprağa ve tohumlara taze su taşıyorum!',
    bg: '#E8F3FA',
  },
  {
    id: 'weather_breezy_wind',
    weatherKey: 'wind',
    tr: 'Rüzgâr',
    en: 'Wind',
    cheerTr: 'Vuuu! Uçurtmaları uçurup yapraklarla fısıldaşıyorum!',
    bg: '#EEF7F2',
  },
];

function renderScienceWeatherSceneSvg(sceneId, rainbowActive = true, uid = 'p66') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_rainbow_weather_hill') {
    const rainbowMarkup = rainbowActive
      ? `<!-- Live 5-Band Pastel Rainbow -->
         <path d="M180 490 A460 320 0 0 1 1100 490" fill="none" stroke="${C.red}" stroke-width="24" opacity="0.72"/>
         <path d="M204 490 A436 298 0 0 1 1076 490" fill="none" stroke="${C.orange}" stroke-width="24" opacity="0.72"/>
         <path d="M228 490 A412 276 0 0 1 1052 490" fill="none" stroke="${C.yellow}" stroke-width="24" opacity="0.78"/>
         <path d="M252 490 A388 254 0 0 1 1028 490" fill="none" stroke="${C.green}" stroke-width="24" opacity="0.72"/>
         <path d="M276 490 A364 232 0 0 1 1004 490" fill="none" stroke="${C.blue}" stroke-width="24" opacity="0.72"/>`
      : '';

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Gökkuşağı Hava Durumu Tepesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_wsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE7F7"/>
      <stop offset="100%" stop-color="#FAF3E4"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wsky)"/>
    ${rainbowMarkup}
    <!-- Fluffy Left & Right Clouds -->
    <path d="M110 215 Q140 165 196 178 Q232 145 282 178 Q326 178 332 218 Q332 248 288 248 L134 248 Q98 248 110 215 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M940 205 Q968 162 1018 174 Q1052 145 1098 176 Q1138 176 1142 212 Q1142 238 1102 238 L964 238 Q928 238 940 205 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Rolling Weather Hill -->
    <path d="M0 490 Q340 415 640 485 T1280 465 L1280 720 L0 720 Z" fill="#9BC996" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Cam Sera ve Bilim Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_ghwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E4F4FA"/>
      <stop offset="100%" stop-color="#FBF5E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_ghwall)"/>
    <!-- Arched Glass Greenhouse Frame -->
    <path d="M120 490 L120 220 A520 190 0 0 1 1160 220 L1160 490 Z" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="6"/>
    <line x1="420" y1="74" x2="420" y2="490" stroke="${C.ink}" stroke-width="4.5" opacity="0.45"/>
    <line x1="860" y1="74" x2="860" y2="490" stroke="${C.ink}" stroke-width="4.5" opacity="0.45"/>
    <circle cx="990" cy="175" r="54" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Wooden Planting Bench -->
    <rect x="0" y="485" width="1280" height="235" fill="#DFBC93" stroke="${C.ink}" stroke-width="6"/>
    <!-- Side Watering Can & Magnifier -->
    <rect x="145" y="405" width="96" height="82" rx="18" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M241 446 L296 410" stroke="${C.blue}" stroke-width="16" stroke-linecap="round"/>
    <path d="M241 446 L296 410" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="1055" cy="462" rx="58" ry="26" fill="${C.pot}" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

function renderPlantStageSvg(stageId, uid = 'p66p') {
  const st = PLANT_STAGES_4.find((p) => p.id === stageId) || PLANT_STAGES_4[0];
  const f = paperFilter(`${uid}_${st.id}`);
  const potMarkup = `
    <polygon points="104,202 216,202 200,272 120,272" fill="${C.pot}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="94" y="184" width="132" height="24" rx="9" fill="#D97E5B" stroke="${C.ink}" stroke-width="5.5"/>
    <ellipse cx="160" cy="184" rx="58" ry="12" fill="#6E5242" stroke="${C.ink}" stroke-width="4"/>`;

  let growth = '';
  if (st.stageIndex === 0) {
    growth = `<ellipse cx="160" cy="178" rx="18" ry="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else if (st.stageIndex === 1) {
    growth = `
      <line x1="160" y1="184" x2="160" y2="128" stroke="${C.greenDark}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="136" cy="132" rx="26" ry="14" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-24 136 132)"/>
      <ellipse cx="184" cy="132" rx="26" ry="14" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(24 184 132)"/>`;
  } else if (st.stageIndex === 2) {
    growth = `
      <line x1="160" y1="184" x2="160" y2="96" stroke="${C.greenDark}" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="130" cy="142" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-22 130 142)"/>
      <ellipse cx="190" cy="142" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(22 190 142)"/>
      <circle cx="160" cy="88" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
      <path d="M138 98 Q160 72 182 98" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    growth = `
      <line x1="160" y1="184" x2="160" y2="102" stroke="${C.greenDark}" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="128" cy="148" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-24 128 148)"/>
      <ellipse cx="192" cy="148" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(24 192 148)"/>
      <!-- Blooming Sunflower Petals -->
      <circle cx="160" cy="56" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="128" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="124" cy="92" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="196" cy="92" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="134" cy="66" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="186" cy="66" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="134" cy="118" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="186" cy="118" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="92" r="28" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="151" cy="88" r="4" fill="#FFFDF8"/>
      <circle cx="169" cy="88" r="4" fill="#FFFDF8"/>
      <path d="M151 99 Q160 107 169 99" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${st.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${st.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${st.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${growth}
    ${potMarkup}
  </g>
</svg>`;
}

function renderWeatherFriendSvg(weatherId, uid = 'p66w') {
  const wf = WEATHER_FRIENDS_4.find((w) => w.id === weatherId) || WEATHER_FRIENDS_4[0];
  const f = paperFilter(`${uid}_${wf.id}`);
  let art = '';

  if (wf.weatherKey === 'sun') {
    art = `
      <circle cx="160" cy="160" r="68" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <g stroke="${C.orange}" stroke-width="10" stroke-linecap="round">
        <line x1="160" y1="54" x2="160" y2="74"/><line x1="160" y1="246" x2="160" y2="266"/>
        <line x1="54" y1="160" x2="74" y2="160"/><line x1="246" y1="160" x2="266" y2="160"/>
        <line x1="86" y1="86" x2="100" y2="100"/><line x1="220" y1="220" x2="234" y2="234"/>
        <line x1="234" y1="86" x2="220" y2="100"/><line x1="100" y1="220" x2="86" y2="234"/>
      </g>
      <circle cx="140" cy="152" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="152" r="6" fill="${C.ink}"/>
      <path d="M146 172 Q160 184 174 172" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (wf.weatherKey === 'cloud') {
    art = `
      <path d="M76 196 Q68 150 112 146 Q128 102 174 114 Q212 104 226 144 Q258 148 254 188 Q252 214 218 214 L102 214 Q74 214 76 196 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="140" cy="166" r="6" fill="${C.ink}"/>
      <circle cx="184" cy="166" r="6" fill="${C.ink}"/>
      <path d="M150 184 Q162 194 174 184" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (wf.weatherKey === 'rain') {
    art = `
      <path d="M78 164 Q72 122 114 118 Q130 78 174 90 Q210 82 222 118 Q252 122 248 158 Q246 180 214 180 L104 180 Q78 180 78 164 Z" fill="#DCEFF9" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="138" r="5.5" fill="${C.ink}"/>
      <circle cx="182" cy="138" r="5.5" fill="${C.ink}"/>
      <path d="M152 154 Q162 162 172 154" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <!-- Smiling Water Drops -->
      <path d="M116 204 C126 222 124 242 116 244 C108 242 106 222 116 204 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M160 212 C170 230 168 250 160 252 C152 250 150 230 160 212 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M204 204 C214 222 212 242 204 244 C196 242 194 222 204 204 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    art = `
      <path d="M72 136 Q152 136 182 114 Q212 92 192 74 Q172 60 158 82" fill="none" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/>
      <path d="M68 176 L216 176 Q250 176 244 148 Q238 124 214 136" fill="none" stroke="${C.green}" stroke-width="14" stroke-linecap="round"/>
      <path d="M96 218 L196 218 Q224 218 220 242 Q216 258 196 250" fill="none" stroke="${C.blue}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="112" cy="108" r="10" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="236" cy="212" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${wf.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${wf.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${wf.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function buildAchievementCertificateSvg({
  childName = 'Defne',
  ageBand = '3–4',
  artworksCount = 1,
  storiesCount = 1,
  fossilsCount = 0,
  wagonsCount = 0,
  plantStage = 0,
  rainbowsCount = 0,
  routinesCount = 1,
} = {}) {
  const safeName = String(childName).replace(/[<>&"]/g, '');
  const f = paperFilter('cert66');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" role="img" aria-label="Boya Duy Söyle Başarı Sertifikası">
  <defs>${f}</defs>
  <g filter="url(#cert66_paper)">
    <rect width="1200" height="850" fill="#FAF7F2"/>
    <rect x="34" y="34" width="1132" height="782" rx="36" fill="#FFFDF8" stroke="${C.ink}" stroke-width="8"/>
    <rect x="56" y="56" width="1088" height="738" rx="26" fill="none" stroke="#E2C89D" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Decorative Rainbow Arc Top -->
    <path d="M430 165 A170 95 0 0 1 770 165" fill="none" stroke="${C.red}" stroke-width="10" opacity="0.75"/>
    <path d="M446 165 A154 84 0 0 1 754 165" fill="none" stroke="${C.yellow}" stroke-width="10" opacity="0.85"/>
    <path d="M462 165 A138 73 0 0 1 738 165" fill="none" stroke="${C.green}" stroke-width="10" opacity="0.75"/>
    <path d="M478 165 A122 62 0 0 1 722 165" fill="none" stroke="${C.blue}" stroke-width="10" opacity="0.75"/>
    <text x="600" y="218" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#8B6A4F">BOYA · DUY · SÖYLE · MASAL KASABASI</text>
    <text x="600" y="286" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${C.ink}">Minik Kâşif Başarı Sertifikası</text>
    <text x="600" y="348" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="#6B5B51">Bu sertifika yaratıcılığı, merakı ve neşeli keşifleri için sevgiyle sunulmuştur:</text>
    <text x="600" y="438" text-anchor="middle" font-family="Georgia, serif" font-size="68" font-weight="700" fill="${C.pot}">${safeName}</text>
    <line x1="340" y1="464" x2="860" y2="464" stroke="${C.ink}" stroke-width="3" opacity="0.35"/>
    <text x="600" y="508" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#6B5B51">${ageBand} Yaş Dünyası · Sanat · Bilim · Doğa · Masal</text>
    <!-- Live Milestone Summary Boxes -->
    <rect x="115" y="555" width="220" height="106" rx="20" fill="#FDF4EE" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="225" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${C.pot}">${artworksCount} Eser</text>
    <text x="225" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${storiesCount} Masal Okundu</text>

    <rect x="365" y="555" width="220" height="106" rx="20" fill="#EEF7F0" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="475" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${C.greenDark}">${fossilsCount}/3 Fosil</text>
    <text x="475" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${wagonsCount}/4 Masal Vagonu</text>

    <rect x="615" y="555" width="220" height="106" rx="20" fill="#EEF5FA" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="725" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#4C89AD">Evre ${plantStage + 1}/4</text>
    <text x="725" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${rainbowsCount} Gökkuşağı Kuruldu</text>

    <rect x="865" y="555" width="220" height="106" rx="20" fill="#FFF7E4" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="975" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#B57B24">${routinesCount}/6 Rutin</text>
    <text x="975" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">Günün Yıldız Kâşifi</text>

    <!-- Golden Ribbon Seal -->
    <polygon points="568,722 552,786 588,768 600,786 612,768 648,786 632,722" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="600" cy="720" r="44" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="600,694 608,712 628,714 613,726 617,744 600,734 583,744 587,726 572,714 592,712" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3"/>
  </g>
</svg>`;
}

function playScienceWeatherCue(kind = 'grow') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'rainbow'
        ? [523.25, 587.33, 659.25, 783.99, 880.0]
        : kind === 'certificate'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [440.0, 523.25, 659.25];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.08 + 0.02);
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

const PACK66_SCIENCE_WEATHER_CERT = {
  id: '66-bilim-bahcesi-hava-ve-sertifika-v2',
  title: 'Küçük Bilim Bahçesi, Gökkuşağı Hava Atölyesi & Başarı Sertifikası UI Seti v2',
  scenes: SCIENCE_WEATHER_SCENES_2,
  plantStages: PLANT_STAGES_4,
  weatherFriends: WEATHER_FRIENDS_4,
};

if(typeof window!=='undefined')window.BDS_PACK66={SCIENCE_WEATHER_SCENES_2,PLANT_STAGES_4,WEATHER_FRIENDS_4,renderScienceWeatherSceneSvg,renderPlantStageSvg,renderWeatherFriendSvg,buildAchievementCertificateSvg,playScienceWeatherCue,PACK66_SCIENCE_WEATHER_CERT};

})();
// ---- 67-kis-harikalar-diyari-ve-kardan-adam-v2 (winter-snowman-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 67
 * Kış Harikalar Diyarı & Kardan Adam Giydirme Atölyesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Kuzey Işıkları Buz Pisti & Sıcacık Kış Kulübesi)
 * - 4 adet 320x320 kardan adam giydirme aksesuarı (Kırmızı Bere, Çizgili Atkı, Havuç Burun, Düğme & Dal Kollar)
 * - 4 adet 320x320 kış ikramı & keşif öğesi (Sıcak Kakao, Zencefilli Kurabiye, Kar Küresi, Buz Pateni)
 * + Canlı katmanlı giydirilebilir kardan adam üreticisi (renderDressableSnowmanSvg)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  ice: '#DFF0FA',
  iceDeep: '#73AECF',
  pine: '#4D7D5B',
  pineLight: '#81B29A',
  red: '#D96B52',
  yellow: '#F2CC6B',
  orange: '#EC9A5B',
  cocoa: '#8C5E3C',
  wood: '#B07D56',
  aurora1: '#7ED7B4',
  aurora2: '#9F86C0',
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

const WINTER_SCENES_2 = [
  {
    id: 'scene_aurora_ice_rink',
    title: 'Kuzey Işıkları & Karlı Buz Pisti',
    subtitle: '4 aksesuarı takıp kardan adamını giydir, kar taneleriyle dans et!',
  },
  {
    id: 'scene_cozy_winter_cabin',
    title: 'Sıcacık Kış Kulübesi & Şömine Köşesi',
    subtitle: 'Sıcak kakao ve zencefilli kurabiyeleri dostlarınla paylaş!',
  },
];

const SNOWMAN_ACCESSORIES_4 = [
  {
    id: 'acc_red_beanie',
    tr: 'Kırmızı Ponponlu Bere',
    en: 'Red Beanie',
    cheerTr: 'Yumuşacık kırmızı bere kardan adamın başını sıcacık tuttu!',
    bg: '#FCEEE9',
  },
  {
    id: 'acc_striped_scarf',
    tr: 'Çizgili Kış Atkısı',
    en: 'Striped Scarf',
    cheerTr: 'Renkli çizgili atkı rüzgârda neşeyle dalgalanıyor!',
    bg: '#EEF7F1',
  },
  {
    id: 'acc_carrot_nose',
    tr: 'Turuncu Havuç Burun',
    en: 'Carrot Nose',
    cheerTr: 'Kıtır turuncu havuç burunla kardan adam kocaman gülümsedi!',
    bg: '#FFF6E6',
  },
  {
    id: 'acc_twig_buttons',
    tr: 'Düğme & Dal Kollar',
    en: 'Buttons & Twig Arms',
    cheerTr: 'İki dal kol ve renkli düğmelerle el sallamaya hazır!',
    bg: '#EEF5FA',
  },
];

const WINTER_TREATS_4 = [
  {
    id: 'treat_hot_cocoa',
    tr: 'Sıcak Kakao Fincanı',
    en: 'Hot Cocoa',
    factTr: 'Marşmelovlu ılık kakao soğuk kış günlerinde içimizi ısıtır!',
    bg: '#FAF0E6',
  },
  {
    id: 'treat_gingerbread_cookie',
    tr: 'Zencefilli Kurabiye',
    en: 'Gingerbread Cookie',
    factTr: 'Tarçın ve zencefil kokulu gülümseyen kurabiyeler fırından çıktı!',
    bg: '#FDF4E3',
  },
  {
    id: 'treat_snow_globe',
    tr: 'Sihirli Kar Küresi',
    en: 'Snow Globe',
    factTr: 'Salladıkça içinde bembeyaz kar taneleri usulca süzülür!',
    bg: '#EDF5FA',
  },
  {
    id: 'treat_ice_skates',
    tr: 'Mavi Buz Pateni',
    en: 'Ice Skates',
    factTr: 'Buz pistinde kuğular gibi kaymak için rengârenk bağcıklı patenler!',
    bg: '#F2EFFA',
  },
];

function renderWinterSceneSvg(sceneId, auroraNight = true, uid = 'p67') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_cozy_winter_cabin') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcacık Kış Kulübesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_cabwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6E6CF"/>
      <stop offset="100%" stop-color="#E5C8A2"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cabwall)"/>
    <!-- Snowy Pine Window Left -->
    <rect x="96" y="102" width="330" height="250" rx="28" fill="#CBE7F7" stroke="${C.ink}" stroke-width="7"/>
    <polygon points="155,352 215,215 275,352" fill="${C.pine}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="170" cy="158" r="7" fill="#FFFDF8"/><circle cx="320" cy="186" r="6" fill="#FFFDF8"/>
    <line x1="261" y1="102" x2="261" y2="352" stroke="${C.wood}" stroke-width="12"/>
    <line x1="96" y1="227" x2="426" y2="227" stroke="${C.wood}" stroke-width="12"/>
    <!-- Warm Stone Fireplace Right -->
    <rect x="820" y="130" width="350" height="390" rx="28" fill="#D9C5B2" stroke="${C.ink}" stroke-width="6.5"/>
    <path d="M895 520 L895 320 A100 95 0 0 1 1095 320 L1095 520 Z" fill="#3A2F2A" stroke="${C.ink}" stroke-width="6"/>
    <path d="M995 365 C1038 415 1030 478 995 485 C960 478 952 415 995 365 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M995 408 C1016 436 1012 472 995 478 C978 472 974 436 995 408 Z" fill="${C.yellow}"/>
    <!-- Cozy Wooden Table Floor -->
    <rect x="0" y="510" width="1280" height="210" fill="#C9986E" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="590" cy="618" rx="240" ry="58" fill="${C.red}" opacity="0.22" stroke="${C.ink}" stroke-width="4" stroke-dasharray="12 10"/>
  </g>
</svg>`;
  }

  const skyTop = auroraNight ? '#1E2A4A' : '#CFEAF8';
  const skyBot = auroraNight ? '#364974' : '#F4FAFD';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kuzey Işıkları ve Karlı Buz Pisti">
  <defs>
    ${f}
    <linearGradient id="${uid}_wsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wsky)"/>
    ${
      auroraNight
        ? `<!-- Soft Pastel Aurora Ribbons -->
           <path d="M-20 205 Q280 95 620 175 T1300 130" fill="none" stroke="${C.aurora1}" stroke-width="58" opacity="0.32" stroke-linecap="round"/>
           <path d="M40 260 Q410 155 760 225 T1290 190" fill="none" stroke="${C.aurora2}" stroke-width="42" opacity="0.28" stroke-linecap="round"/>
           <circle cx="190" cy="108" r="5" fill="#FFFDF8"/><circle cx="980" cy="96" r="6" fill="#FFF4C2"/>`
        : `<circle cx="1070" cy="126" r="58" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`
    }
    <!-- Snowy Pine Trees -->
    <polygon points="88,480 172,240 256,480" fill="${C.pine}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="136,342 172,240 208,342" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1010,485 1105,230 1200,485" fill="${C.pine}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="1066,338 1105,230 1144,338" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <!-- Rolling Snow Hills & Frozen Pond Rink -->
    <path d="M0 465 Q340 400 640 455 T1280 445 L1280 720 L0 720 Z" fill="#F2F8FC" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="600" rx="420" ry="86" fill="${C.ice}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Gentle Snowflakes -->
    <circle cx="340" cy="210" r="8" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="520" cy="145" r="7" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="835" cy="188" r="9" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="940" cy="285" r="7" fill="#FFFDF8" opacity="0.85"/>
  </g>
</svg>`;
}

function renderDressableSnowmanSvg(activeIds = [], uid = 'sm67') {
  const f = paperFilter(`${uid}_snowman`);
  const hasBeanie = activeIds.includes('acc_red_beanie');
  const hasScarf = activeIds.includes('acc_striped_scarf');
  const hasCarrot = activeIds.includes('acc_carrot_nose');
  const hasTwig = activeIds.includes('acc_twig_buttons');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Giydirilebilir Kardan Adam">
  <defs>${f}</defs>
  <g filter="url(#${uid}_snowman_paper)">
    <!-- Soft Ground Shadow -->
    <ellipse cx="160" cy="286" rx="76" ry="16" fill="#B8D4E6" opacity="0.65"/>
    <!-- Twig Arms (behind body edge) -->
    ${
      hasTwig
        ? `<path d="M102 182 L44 148 M68 162 L56 132 M218 182 L276 148 M252 162 L264 132" fill="none" stroke="${C.cocoa}" stroke-width="9" stroke-linecap="round"/>`
        : ''
    }
    <!-- Snowman 3-Tier Cozy Body -->
    <circle cx="160" cy="230" r="60" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="160" cy="166" r="46" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="160" cy="108" r="36" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <!-- Friendly Eyes & Smile -->
    <circle cx="146" cy="100" r="5" fill="${C.ink}"/>
    <circle cx="174" cy="100" r="5" fill="${C.ink}"/>
    <path d="M146 119 Q160 130 174 119" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Buttons -->
    ${
      hasTwig
        ? `<circle cx="160" cy="164" r="7" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
           <circle cx="160" cy="192" r="7" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="3"/>
           <circle cx="160" cy="224" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`
        : ''
    }
    <!-- Carrot Nose -->
    ${
      hasCarrot
        ? `<polygon points="158,106 198,113 158,119" fill="${C.orange}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`
        : ''
    }
    <!-- Striped Winter Scarf -->
    ${
      hasScarf
        ? `<rect x="122" y="133" width="76" height="20" rx="10" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="5"/>
           <path d="M174 148 L194 196 L172 200 L158 150 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
           <line x1="142" y1="134" x2="142" y2="152" stroke="${C.yellow}" stroke-width="6"/>
           <line x1="164" y1="134" x2="164" y2="152" stroke="${C.yellow}" stroke-width="6"/>`
        : ''
    }
    <!-- Red Pom-Pom Beanie -->
    ${
      hasBeanie
        ? `<path d="M124 90 C124 50 196 50 196 90 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
           <rect x="120" y="82" width="80" height="16" rx="8" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
           <circle cx="160" cy="48" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`
        : ''
    }
  </g>
</svg>`;
}

function renderSnowmanAccessorySvg(accId, uid = 'p67a') {
  const item = SNOWMAN_ACCESSORIES_4.find((a) => a.id === accId) || SNOWMAN_ACCESSORIES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'acc_red_beanie') {
    art = `
      <path d="M84 206 C84 108 236 108 236 206 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
      <rect x="74" y="190" width="172" height="34" rx="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="96" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'acc_striped_scarf') {
    art = `
      <rect x="64" y="106" width="192" height="48" rx="20" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="110" y="108" width="22" height="44" fill="${C.yellow}"/>
      <rect x="166" y="108" width="22" height="44" fill="${C.red}"/>
      <path d="M180 150 L216 244 L170 250 L144 152 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`;
  } else if (item.id === 'acc_carrot_nose') {
    art = `
      <polygon points="80,126 250,162 80,198" fill="${C.orange}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M80 150 Q56 124 64 106 M80 162 Q48 162 52 146 M80 176 Q54 198 66 212" fill="none" stroke="${C.pine}" stroke-width="7" stroke-linecap="round"/>`;
  } else {
    art = `
      <path d="M72 226 L142 130 M114 166 L82 132 M248 226 L178 130 M206 166 L238 132" fill="none" stroke="${C.cocoa}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="160" cy="112" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="22" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="232" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderWinterTreatSvg(treatId, uid = 'p67t') {
  const item = WINTER_TREATS_4.find((t) => t.id === treatId) || WINTER_TREATS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'treat_hot_cocoa') {
    art = `
      <path d="M126 96 Q116 74 130 58 M168 92 Q158 70 172 54" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
      <path d="M216 142 C258 142 258 214 216 214" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
      <rect x="84" y="120" width="136" height="128" rx="28" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="152" cy="126" rx="58" ry="16" fill="${C.cocoa}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="118" y="108" width="24" height="18" rx="6" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <rect x="154" y="112" width="24" height="18" rx="6" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'treat_gingerbread_cookie') {
    art = `
      <circle cx="160" cy="108" r="38" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M90 162 L230 162 M160 146 L160 220 M160 212 L116 262 M160 212 L204 262" fill="none" stroke="${C.wood}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="160" cy="108" r="38" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="148" cy="102" r="5" fill="#FFFDF8"/><circle cx="172" cy="102" r="5" fill="#FFFDF8"/>
      <path d="M148 118 Q160 128 172 118" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="160" cy="176" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="160" cy="204" r="8" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="3"/>`;
  } else if (item.id === 'treat_snow_globe') {
    art = `
      <circle cx="160" cy="146" r="82" fill="#DCEFF9" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="124,200 160,118 196,200" fill="${C.pine}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="122" cy="120" r="6" fill="#FFFDF8"/><circle cx="196" cy="112" r="7" fill="#FFFDF8"/><circle cx="190" cy="160" r="5" fill="#FFFDF8"/>
      <rect x="92" y="216" width="136" height="42" rx="14" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>`;
  } else {
    art = `
      <path d="M104 82 L164 82 L164 166 L228 182 C244 188 244 220 220 220 L104 220 Z" fill="${C.iceDeep}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="88" y1="246" x2="246" y2="246" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <line x1="126" y1="220" x2="126" y2="246" stroke="${C.ink}" stroke-width="7"/>
      <line x1="208" y1="220" x2="208" y2="246" stroke="${C.ink}" stroke-width="7"/>
      <circle cx="134" cy="126" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function playWinterCue(kind = 'dress') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'bell'
        ? [783.99, 987.77, 1174.66, 1567.98]
        : kind === 'cocoa'
          ? [523.25, 659.25, 783.99]
          : [659.25, 880.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK67_WINTER_SNOWMAN = {
  id: '67-kis-harikalar-diyari-ve-kardan-adam-v2',
  title: 'Kış Harikalar Diyarı & Kardan Adam Giydirme Atölyesi UI Seti v2',
  scenes: WINTER_SCENES_2,
  accessories: SNOWMAN_ACCESSORIES_4,
  treats: WINTER_TREATS_4,
};

if(typeof window!=='undefined')window.BDS_PACK67={WINTER_SCENES_2,SNOWMAN_ACCESSORIES_4,WINTER_TREATS_4,renderWinterSceneSvg,renderDressableSnowmanSvg,renderSnowmanAccessorySvg,renderWinterTreatSvg,playWinterCue,PACK67_WINTER_SNOWMAN};

})();
// ---- 68-gunesli-plaj-ve-kumdan-kale-v2 (beach-sandcastle-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 68
 * Güneşli Plaj & Kumdan Kale Atölyesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Kum Koyu & Gün Batımı Fener Plajı)
 * - 4 adet 320x320 aşamalı kumdan kale inşa kartı (Kova Temel → İkiz Kuleler → Kemerli Kapı → Bayraklı Büyük Kale)
 * - 4 adet 320x320 plaj dostu & deniz kabuğu koleksiyonu (Yengeç, Denizyıldızı, Sedef Kabuk, Plaj Şemsiyesi)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#F0D3A0',
  sandDark: '#DFB676',
  sea: '#73B8D4',
  seaDeep: '#4C89AD',
  red: '#D96B52',
  orange: '#EC9A5B',
  yellow: '#F2CC6B',
  pink: '#E5989B',
  green: '#81B29A',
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

const BEACH_SCENES_2 = [
  {
    id: 'scene_sunny_sand_cove',
    title: 'Güneşli Altın Kum Koyu',
    subtitle: '4 adımda kendi kumdan kaleni inşa et, bayrağını dik!',
  },
  {
    id: 'scene_sunset_lighthouse_beach',
    title: 'Gün Batımı Fener Plajı',
    subtitle: 'Kıyıdaki gülümseyen plaj dostlarını ve deniz kabuklarını topla!',
  },
];

const SANDCASTLE_STAGES_4 = [
  {
    id: 'castle_0_bucket_base',
    stageIndex: 0,
    tr: 'Kum Kovası Temeli',
    en: 'Sand Bucket Base',
    actionLabel: 'Kovayla Temel Kur',
    factTr: 'Islak kum kovaya doldurulur ve ters çevrilerek sağlam kale temeli kurulur!',
    bg: '#FBF3E2',
  },
  {
    id: 'castle_1_twin_towers',
    stageIndex: 1,
    tr: 'İkiz Kum Kuleleri',
    en: 'Twin Sand Towers',
    actionLabel: 'İkiz Kuleleri Ekle',
    factTr: 'Sağa ve sola iki uzun kule ekleyince kalemiz ufuktan görünmeye başladı!',
    bg: '#FDF5E6',
  },
  {
    id: 'castle_2_arch_bridge',
    stageIndex: 2,
    tr: 'Kemerli Kapı & Köprü',
    en: 'Arch Gate & Bridge',
    actionLabel: 'Kapı & Köprü Yap',
    factTr: 'Minik deniz kabuklarıyla süslenmiş kemerli kapıdan yengeçler bile geçebilir!',
    bg: '#FAF0DC',
  },
  {
    id: 'castle_3_grand_flagged',
    stageIndex: 3,
    tr: 'Bayraklı Büyük Kale',
    en: 'Grand Flagged Castle',
    actionLabel: 'Kırmızı Bayrak Dik! ★',
    factTr: 'Tebrikler! Tepesinde rüzgârda dalgalanan bayrağıyla muhteşem kumdan kale hazır!',
    bg: '#FFF8E3',
  },
];

const BEACH_FRIENDS_4 = [
  {
    id: 'beach_smiling_crab',
    tr: 'Gülümseyen Yengeç',
    en: 'Friendly Crab',
    factTr: 'Kumsalda yan yan yürür ve neşeli kıskaçlarıyla sana el sallar!',
    bg: '#FCEEE9',
  },
  {
    id: 'beach_orange_starfish',
    tr: 'Turuncu Denizyıldızı',
    en: 'Orange Starfish',
    factTr: 'Beş sevimli koluyla deniz dibindeki yıldızlar gibi parlar!',
    bg: '#FFF6E5',
  },
  {
    id: 'beach_pearl_shell',
    tr: 'Sedef Deniz Kabuğu',
    en: 'Sea Shell',
    factTr: 'Kulağına yaklaştırırsan serin deniz dalgalarının fısıltısını duyarsın!',
    bg: '#F7EEF5',
  },
  {
    id: 'beach_striped_umbrella',
    tr: 'Renkli Plaj Şemsiyesi',
    en: 'Beach Umbrella',
    factTr: 'Sıcak güneşin altında serin ve güvenli bir oyun gölgesi oluşturur!',
    bg: '#EEF6FA',
  },
];

function renderBeachSceneSvg(sceneId, uid = 'p68') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_sunset_lighthouse_beach') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Gün Batımı Fener Plajı">
  <defs>
    ${f}
    <linearGradient id="${uid}_sunsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6C29F"/>
      <stop offset="55%" stop-color="#FCE3B9"/>
      <stop offset="100%" stop-color="#FAF2DC"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sunsky)"/>
    <circle cx="640" cy="340" r="88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Calm Sea Horizon -->
    <rect x="0" y="360" width="1280" height="145" fill="${C.sea}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M120 420 Q175 402 230 420 M560 440 Q625 422 690 440 M940 415 Q1000 398 1060 415" fill="none" stroke="#FFFDF8" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Striped Lighthouse Left -->
    <polygon points="150,485 182,210 242,210 274,485" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="166,350 258,350 264,408 160,408" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="175,260 249,260 253,308 171,308" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="174" y="168" width="76" height="44" rx="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <polygon points="166,170 212,126 258,170" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Golden Sand Beach -->
    <path d="M0 485 Q380 450 760 492 T1280 475 L1280 720 L0 720 Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Altın Kum Koyu">
  <defs>
    ${f}
    <linearGradient id="${uid}_bsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE9F9"/>
      <stop offset="100%" stop-color="#FBF6E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bsky)"/>
    <circle cx="1075" cy="128" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Sailboat on Gentle Sea -->
    <rect x="0" y="340" width="1280" height="145" fill="${C.sea}" stroke="${C.ink}" stroke-width="5.5"/>
    <polygon points="240,340 240,215 322,315" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M202 340 L328 340 L306 376 L224 376 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Warm Sandy Shore -->
    <path d="M0 470 Q340 428 660 475 T1280 455 L1280 720 L0 720 Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 475 Q340 438 660 485 T1280 465" fill="none" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round" opacity="0.78"/>
  </g>
</svg>`;
}

function renderSandcastleStageSvg(stageId, uid = 'p68c') {
  const st = SANDCASTLE_STAGES_4.find((s) => s.id === stageId) || SANDCASTLE_STAGES_4[0];
  const f = paperFilter(`${uid}_${st.id}`);
  let art = '';

  if (st.stageIndex === 0) {
    art = `
      <ellipse cx="160" cy="256" rx="92" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <polygon points="96,252 114,174 206,174 224,252" fill="${C.sand}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <rect x="114" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="149" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="184" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>`;
  } else if (st.stageIndex === 1) {
    art = `
      <ellipse cx="160" cy="258" rx="108" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <rect x="104" y="176" width="112" height="78" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="64" y="118" width="52" height="136" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="204" y="118" width="52" height="136" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="58,122 90,78 122,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="198,122 230,78 262,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>`;
  } else if (st.stageIndex === 2) {
    art = `
      <ellipse cx="160" cy="258" rx="112" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <rect x="104" y="152" width="112" height="102" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="64" y="116" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="204" y="116" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="58,120 90,76 122,120" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="198,120 230,76 262,120" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Arched Castle Gate & Shell Accent -->
      <path d="M132 254 L132 206 A28 28 0 0 1 188 206 L188 254 Z" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="11" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>`;
  } else {
    art = `
      <ellipse cx="160" cy="260" rx="116" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <!-- Tall Central Spire -->
      <rect x="132" y="96" width="56" height="84" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="160" y1="96" x2="160" y2="44" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="160,46 206,60 160,74" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="104" y="152" width="112" height="104" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="62" y="118" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="206" y="118" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="56,122 88,78 120,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="200,122 232,78 264,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M132 256 L132 208 A28 28 0 0 1 188 208 L188 256 Z" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${st.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${st.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${st.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderBeachFriendSvg(friendId, uid = 'p68f') {
  const item = BEACH_FRIENDS_4.find((b) => b.id === friendId) || BEACH_FRIENDS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'beach_smiling_crab') {
    art = `
      <path d="M98 158 Q74 114 96 92 M222 158 Q246 114 224 92" fill="none" stroke="${C.red}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="96" cy="92" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="224" cy="92" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="184" rx="74" ry="52" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="136" cy="172" r="7" fill="${C.ink}"/>
      <circle cx="184" cy="172" r="7" fill="${C.ink}"/>
      <path d="M142 198 Q160 212 178 198" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (item.id === 'beach_orange_starfish') {
    art = `
      <polygon points="160,62 188,128 258,136 204,182 220,252 160,214 100,252 116,182 62,136 132,128" fill="${C.orange}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="144" cy="154" r="6" fill="${C.ink}"/>
      <circle cx="176" cy="154" r="6" fill="${C.ink}"/>
      <path d="M146 174 Q160 186 174 174" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (item.id === 'beach_pearl_shell') {
    art = `
      <path d="M74 204 C68 118 112 78 160 78 C208 78 252 118 246 204 L204 236 L116 236 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="84" x2="160" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <line x1="120" y1="96" x2="142" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <line x1="200" y1="96" x2="178" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <circle cx="160" cy="194" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    art = `
      <line x1="160" y1="124" x2="160" y2="256" stroke="#B07D56" stroke-width="11" stroke-linecap="round"/>
      <path d="M62 164 C62 84 258 84 258 164 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M116 164 C118 96 140 86 160 86 C180 86 202 96 204 164 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function playBeachCastleCue(kind = 'build') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'wave'
        ? [392.0, 493.88, 587.33, 783.99]
        : kind === 'shell'
          ? [587.33, 783.99, 987.77]
          : [440.0, 523.25, 659.25];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK68_BEACH_CASTLE = {
  id: '68-gunesli-plaj-ve-kumdan-kale-v2',
  title: 'Güneşli Plaj & Kumdan Kale Atölyesi UI Seti v2',
  scenes: BEACH_SCENES_2,
  castleStages: SANDCASTLE_STAGES_4,
  beachFriends: BEACH_FRIENDS_4,
};

if(typeof window!=='undefined')window.BDS_PACK68={BEACH_SCENES_2,SANDCASTLE_STAGES_4,BEACH_FRIENDS_4,renderBeachSceneSvg,renderSandcastleStageSvg,renderBeachFriendSvg,playBeachCastleCue,PACK68_BEACH_CASTLE};

})();
// ---- 69-pastel-lunapark-ve-dunya-dostlugu-v2 (carnival-world-friends-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 69
 * Pastel Lunapark & Çok Dilli Dünya Dostluk Meydanı UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Pastel Lunapark Dönme Dolabı & Dünya Dostluk Meydanı)
 * - 4 adet 320x320 lunapark oyunu öğesi (Dönme Dolap, Köpük Balonlar, Atlıkarınca, Uçan Balonlar)
 * - 4 adet 320x320 çok dilli Dünya Dostluk selamlama kartı (TR: Merhaba, EN: Hello, ES: Hola, JP: Konnichiwa)
 * + Çok dilli tarayıcı sesli okuma yardımcı fonksiyonu (speakWorldGreeting)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  red: '#D96B52',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  pink: '#E5989B',
  purple: '#9F86C0',
  orange: '#EC9A5B',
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

const CARNIVAL_WORLD_SCENES_2 = [
  {
    id: 'scene_pastel_ferris_carnival',
    title: 'Pastel Lunapark & Dönme Dolap',
    subtitle: 'Dönme dolabı çevir, köpük balonları yakala ve neşeli melodiyi çal!',
  },
  {
    id: 'scene_world_friendship_square',
    title: 'Dünya Dostluk Meydanı',
    subtitle: 'Dünyanın dört bir yanından dostların selamlarını kendi dillerinde dinle!',
  },
];

const CARNIVAL_GAMES_4 = [
  {
    id: 'carnival_ferris_wheel',
    tr: 'Dönme Dolap',
    en: 'Ferris Wheel',
    cheerTr: 'Yavaşça gökyüzüne çıkıyoruz, bütün kasaba rengârenk görünüyor!',
    bg: '#FCEFF1',
  },
  {
    id: 'carnival_bubble_pop',
    tr: 'Köpük Balonlar',
    en: 'Soap Bubbles',
    cheerTr: 'Pıt pıt pıt! Gökkuşağı renkli köpük balonlar havada süzülüyor!',
    bg: '#EEF6FA',
  },
  {
    id: 'carnival_carousel_pony',
    tr: 'Atlıkarınca',
    en: 'Carousel',
    cheerTr: 'Tın tın tın! Neşeli atlıkarınca müziğiyle birlikte dönüyoruz!',
    bg: '#FFF8E5',
  },
  {
    id: 'carnival_flying_balloons',
    tr: 'Uçan Balonlar',
    en: 'Party Balloons',
    cheerTr: 'Üç renkli balon bulutlara doğru dostluk dileklerimizi taşıyor!',
    bg: '#F3EFFA',
  },
];

const WORLD_GREETINGS_4 = [
  {
    id: 'world_tr_merhaba',
    countryTr: 'Türkiye',
    greeting: 'Merhaba!',
    langTag: 'tr-TR',
    phonetic: 'Mer-ha-ba',
    meaningTr: 'Sıcak çay ve dostlukla "Merhaba!" diyoruz.',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'world_en_hello',
    countryTr: 'İngiltere',
    greeting: 'Hello!',
    langTag: 'en-US',
    phonetic: 'He-lo',
    meaningTr: 'İngilizce gülümseyerek "Hello!" yani Merhaba diyoruz.',
    bg: '#EEF5FA',
    accent: '#4C89AD',
  },
  {
    id: 'world_es_hola',
    countryTr: 'İspanya',
    greeting: '¡Hola!',
    langTag: 'es-ES',
    phonetic: 'O-la',
    meaningTr: 'Güneşli İspanya’dan neşeyle "Hola!" yani Merhaba diyoruz.',
    bg: '#FFF7E4',
    accent: '#D98A4E',
  },
  {
    id: 'world_jp_konnichiwa',
    countryTr: 'Japonya',
    greeting: 'Konnichiwa!',
    langTag: 'ja-JP',
    phonetic: 'Kon-ni-çi-va',
    meaningTr: 'Kiraz çiçeklerinin ülkesinden saygıyla "Konnichiwa!" diyoruz.',
    bg: '#FCEFF4',
    accent: '#9F86C0',
  },
];

function renderCarnivalWorldSceneSvg(sceneId, wheelAngle = 0, uid = 'p69') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_world_friendship_square') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dünya Dostluk Meydanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_fsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="100%" stop-color="#FCF3E4"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_fsky)"/>
    <!-- Festive Pennant Garland Across Sky -->
    <path d="M0 108 Q640 210 1280 108" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="180,140 218,196 248,148" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="390,164 426,220 460,168" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="605,174 640,232 675,174" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="820,168 854,220 890,164" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1032,148 1062,196 1100,140" fill="${C.purple}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Friendly Smiling Earth Globe Center -->
    <circle cx="640" cy="405" r="148" fill="${C.blue}" stroke="${C.ink}" stroke-width="7"/>
    <path d="M542 355 Q585 320 622 365 Q610 420 562 430 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M676 335 Q730 340 742 395 Q700 445 668 410 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="614" cy="400" r="6" fill="${C.ink}"/>
    <circle cx="666" cy="400" r="6" fill="${C.ink}"/>
    <path d="M622 424 Q640 440 658 424" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Cobblestone Friendship Plaza -->
    <path d="M0 535 Q640 475 1280 535 L1280 720 L0 720 Z" fill="#F2DEC2" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Pastel Lunapark ve Dönme Dolap">
  <defs>
    ${f}
    <linearGradient id="${uid}_csky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DDF0FA"/>
      <stop offset="65%" stop-color="#FCEFE6"/>
      <stop offset="100%" stop-color="#FBE3D3"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_csky)"/>
    <!-- Circus Tent Left -->
    <polygon points="88,525 224,296 360,525" fill="${C.pink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="160,525 224,296 288,525" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Rotating Pastel Ferris Wheel Right-Center -->
    <line x1="780" y1="310" x2="660" y2="545" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <line x1="780" y1="310" x2="900" y2="545" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <g transform="rotate(${wheelAngle} 780 310)">
      <circle cx="780" cy="310" r="185" fill="none" stroke="${C.ink}" stroke-width="7"/>
      <line x1="595" y1="310" x2="965" y2="310" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="780" y1="125" x2="780" y2="495" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="650" y1="180" x2="910" y2="440" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="910" y1="180" x2="650" y2="440" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="780" cy="125" r="24" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="965" cy="310" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="780" cy="495" r="24" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="595" cy="310" r="24" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="910" cy="180" r="22" fill="${C.purple}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="650" cy="440" r="22" fill="${C.orange}" stroke="${C.ink}" stroke-width="4.5"/>
    </g>
    <circle cx="780" cy="310" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Meadow Festival Ground -->
    <path d="M0 515 Q420 475 840 520 T1280 495 L1280 720 L0 720 Z" fill="#A6CE9C" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
}

function renderCarnivalGameSvg(gameId, uid = 'p69g') {
  const item = CARNIVAL_GAMES_4.find((g) => g.id === gameId) || CARNIVAL_GAMES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'carnival_ferris_wheel') {
    art = `
      <line x1="160" y1="152" x2="108" y2="256" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <line x1="160" y1="152" x2="212" y2="256" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="160" cy="152" r="76" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="76" r="16" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="236" cy="152" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="228" r="16" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="84" cy="152" r="16" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="152" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'carnival_bubble_pop') {
    art = `
      <circle cx="128" cy="140" r="46" fill="#DCEFF9" opacity="0.85" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="112" cy="124" r="10" fill="#FFFDF8"/>
      <circle cx="206" cy="120" r="30" fill="#FCE6EC" opacity="0.85" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="192" cy="206" r="38" fill="#E9F7EE" opacity="0.85" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="180" cy="192" r="8" fill="#FFFDF8"/>`;
  } else if (item.id === 'carnival_carousel_pony') {
    art = `
      <polygon points="74,116 160,64 246,116" fill="${C.pink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="160" y1="116" x2="160" y2="236" stroke="${C.yellow}" stroke-width="9"/>
      <ellipse cx="160" cy="176" rx="52" ry="26" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="154" r="20" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="82" y="226" width="156" height="26" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else {
    art = `
      <path d="M116 184 Q124 226 156 260 M160 174 Q160 220 160 260 M204 184 Q196 226 164 260" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="116" cy="136" rx="34" ry="44" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="204" cy="136" rx="34" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="116" rx="38" ry="48" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderWorldGreetingSvg(worldId, uid = 'p69w') {
  const item = WORLD_GREETINGS_4.find((w) => w.id === worldId) || WORLD_GREETINGS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let emblem = '';

  if (item.id === 'world_tr_merhaba') {
    emblem = `
      <!-- Tulip & Warm Tea Glass Motif -->
      <path d="M160 226 L160 158" stroke="${C.green}" stroke-width="9" stroke-linecap="round"/>
      <path d="M116 124 C116 176 204 176 204 124 L182 142 L160 98 L138 142 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="134" cy="200" rx="22" ry="11" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(-24 134 200)"/>
      <ellipse cx="186" cy="200" rx="22" ry="11" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(24 186 200)"/>`;
  } else if (item.id === 'world_en_hello') {
    emblem = `
      <!-- Friendly Red Double-Decker Bus -->
      <rect x="74" y="106" width="172" height="108" rx="20" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="92" y="122" width="44" height="32" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <rect x="148" y="122" width="44" height="32" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <rect x="92" y="168" width="98" height="28" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="114" cy="222" r="22" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="222" r="22" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else if (item.id === 'world_es_hola') {
    emblem = `
      <!-- Smiling Sun & Spanish Acoustic Guitar -->
      <circle cx="160" cy="156" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="140" cy="148" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="148" r="6" fill="${C.ink}"/>
      <path d="M144 170 Q160 184 176 170" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M160 66 L160 82 M160 230 L160 246 M70 156 L86 156 M234 156 L250 156" stroke="${C.orange}" stroke-width="9" stroke-linecap="round"/>`;
  } else {
    emblem = `
      <!-- Cherry Blossom (Sakura) Flower -->
      <circle cx="160" cy="108" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="208" cy="144" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="190" cy="202" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="130" cy="202" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="112" cy="144" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="160" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.countryTr} ${item.greeting}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${emblem}
  </g>
</svg>`;
}

/* speakWorldGreeting: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function playCarnivalWorldCue(kind = 'carousel') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'pop'
        ? [587.33, 880.0]
        : kind === 'hello'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [523.25, 659.25, 783.99, 659.25, 880.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'pop' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK69_CARNIVAL_WORLD = {
  id: '69-pastel-lunapark-ve-dunya-dostlugu-v2',
  title: 'Pastel Lunapark & Çok Dilli Dünya Dostluk Meydanı UI Seti v2',
  scenes: CARNIVAL_WORLD_SCENES_2,
  games: CARNIVAL_GAMES_4,
  greetings: WORLD_GREETINGS_4,
};

if(typeof window!=='undefined')window.BDS_PACK69={CARNIVAL_WORLD_SCENES_2,CARNIVAL_GAMES_4,WORLD_GREETINGS_4,renderCarnivalWorldSceneSvg,renderCarnivalGameSvg,renderWorldGreetingSvg,playCarnivalWorldCue,PACK69_CARNIVAL_WORLD};

})();
// ---- 70-cayir-bocekleri-ve-kelebek-bahcesi-v2 (meadow-butterfly-garden-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 70
 * Çayır Böcekleri & Kelebek Gözlem Bahçesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Çayır & Kelebek Bahçesi, Alacakaranlık Ateşböceği Bahçesi)
 * - 4 adet 320x320 çayır canlısı (Uğur Böceği, Mavi Kelebek, Bal Arısı, Ateşböceği)
 * - 4 adet 320x320 doğa gözlem aracı & çiçek (Ahşap Büyüteç, Beyaz Papatya, Dört Yapraklı Yonca, Açık Gözlem Feneri)
 * + Canlı büyüteçle gözlemle & doğaya bırak üreticisi (renderMagnifierObservationSvg)
 * + Kanat-arp WebAudio ses ipucu (playMeadowCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  meadowLight: '#D9EED4',
  meadow: '#81B87A',
  meadowDeep: '#4F8B5C',
  skyDayTop: '#C9E9F8',
  skyDayBot: '#F6FBF4',
  skyDuskTop: '#243054',
  skyDuskBot: '#465884',
  red: '#D96B52',
  blue: '#6BAAD8',
  blueDeep: '#4784B5',
  yellow: '#F2CC6B',
  amber: '#E8A849',
  lavender: '#A996D1',
  wood: '#B4825A',
  cream: '#FAF5EB',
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

const MEADOW_SCENES_2 = [
  {
    id: 'scene_sunny_meadow_garden',
    title: 'Güneşli Çayır & Kelebek Bahçesi',
    subtitle: 'Büyüteçle minik çayır dostlarını yakından incele, sonra sevgiyle doğaya bırak!',
  },
  {
    id: 'scene_twilight_firefly_garden',
    title: 'Alacakaranlık Ateşböceği Bahçesi',
    subtitle: 'Akşam serinliğinde ateşböceklerinin yumuşak ışıklarını izle!',
  },
];

const MEADOW_BUGS_4 = [
  {
    id: 'bug_ladybug',
    tr: 'Uğur Böceği',
    en: 'Ladybug',
    factTr: 'Kırmızı kanatlarında minik benekleri vardır ve bahçedeki yaprakları korur!',
    releaseTr: 'Uğur böceği kanatlarını açıp papatyaların üstüne kondu!',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'bug_blue_butterfly',
    tr: 'Mavi Kelebek',
    en: 'Blue Butterfly',
    factTr: 'İki mavi kanadıyla çiçekten çiçeğe dans ederek polen taşır!',
    releaseTr: 'Mavi kelebek gökyüzüne doğru süzülerek çiçeklere selam verdi!',
    bg: '#EAF4FB',
    accent: '#5C98C8',
  },
  {
    id: 'bug_honeybee',
    tr: 'Bal Arısı',
    en: 'Honeybee',
    factTr: 'Vız vız uçarak çiçeklerden nektar toplar ve altın rengi bal yapar!',
    releaseTr: 'Çalışkan bal arısı vızıldayarak kovanına ve yoncalara uçtu!',
    bg: '#FDF6E2',
    accent: '#D99B38',
  },
  {
    id: 'bug_firefly',
    tr: 'Ateşböceği',
    en: 'Firefly',
    factTr: 'Akşam olunca minik fener gibi parlayıp arkadaşlarına yol gösterir!',
    releaseTr: 'Ateşböceği yıldız gibi parlayarak alacakaranlık çayıra karıştı!',
    bg: '#EFEBF8',
    accent: '#7D6AA8',
  },
];

const MEADOW_TOOLS_4 = [
  {
    id: 'tool_magnifying_glass',
    tr: 'Ahşap Büyüteç',
    en: 'Magnifying Glass',
    factTr: 'Canlılara dokunmadan yakından bakmamızı sağlayan en nazik kâşif aracı!',
    bg: '#FAF2E6',
  },
  {
    id: 'tool_daisy_flower',
    tr: 'Beyaz Papatya',
    en: 'Daisy Flower',
    factTr: 'Kelebekler ve uğur böcekleri papatyaların sarı kalbinde dinlenmeyi sever!',
    bg: '#F2F9F1',
  },
  {
    id: 'tool_clover_leaf',
    tr: 'Dört Yapraklı Yonca',
    en: 'Four-Leaf Clover',
    factTr: 'Yemyeşil çayırın altında minik böceklere serin gölge sunar!',
    bg: '#E9F5EB',
  },
  {
    id: 'tool_meadow_jar',
    tr: 'Açık Gözlem Feneri',
    en: 'Open Meadow Lantern',
    factTr: 'Kapağı hep açıktır; böcekler isterse içeri bakar, isterse özgürce uçar!',
    bg: '#F4F1FA',
  },
];

function renderMeadowSceneSvg(sceneId, uid = 'p70') {
  const f = paperFilter(`${uid}_${sceneId}`);
  const isTwilight = sceneId === 'scene_twilight_firefly_garden';

  if (isTwilight) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Alacakaranlık Ateşböceği Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_dusksky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyDuskTop}"/>
      <stop offset="100%" stop-color="${C.skyDuskBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_dusksky)"/>
    <!-- Crescent Moon & Soft Stars -->
    <path d="M1045 86 A56 56 0 1 0 1110 165 A44 44 0 1 1 1045 86 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="220" cy="112" r="5" fill="#FFF8D6"/>
    <circle cx="430" cy="86" r="6" fill="#FFF8D6"/>
    <circle cx="780" cy="120" r="5" fill="#FFF8D6"/>
    <!-- Rolling Twilight Hills -->
    <path d="M0 435 Q330 355 660 430 T1280 410 L1280 720 L0 720 Z" fill="#3B6352" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 520 Q420 450 860 520 T1280 500 L1280 720 L0 720 Z" fill="#2E5142" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Glowing Fireflies -->
    <g opacity="0.92">
      <circle cx="270" cy="340" r="22" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="270" cy="340" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="540" cy="275" r="26" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="540" cy="275" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="890" cy="315" r="24" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="890" cy="315" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="1055" cy="405" r="20" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="1055" cy="405" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
    </g>
    <!-- Night Daisies & Grass Blades -->
    <path d="M160 660 Q175 560 155 510 M195 665 Q215 575 225 535 M1080 665 Q1065 565 1090 520" fill="none" stroke="${C.meadow}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="155" cy="505" r="20" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="155" cy="505" r="8" fill="${C.yellow}"/>
    <circle cx="1090" cy="515" r="20" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="1090" cy="515" r="8" fill="${C.yellow}"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Çayır ve Kelebek Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_daysky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyDayTop}"/>
      <stop offset="100%" stop-color="${C.skyDayBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_daysky)"/>
    <!-- Gentle Sun & Fluffy Clouds -->
    <circle cx="1090" cy="118" r="56" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M170 150 Q190 105 245 112 Q278 82 325 112 Q368 112 372 150 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M740 132 Q760 95 808 102 Q836 78 876 102 Q910 104 912 132 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Rolling Meadow Hills -->
    <path d="M0 430 Q310 340 650 420 T1280 395 L1280 720 L0 720 Z" fill="${C.meadowLight}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 515 Q420 445 860 515 T1280 495 L1280 720 L0 720 Z" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Garden Fence Left -->
    <g stroke="${C.ink}" stroke-width="5" fill="#D5B28C">
      <rect x="74" y="395" width="24" height="115" rx="8"/>
      <rect x="136" y="390" width="24" height="120" rx="8"/>
      <rect x="198" y="398" width="24" height="112" rx="8"/>
      <rect x="62" y="432" width="174" height="16" rx="6"/>
    </g>
    <!-- Meadow Daisies & Butterflies -->
    <g stroke="${C.ink}" stroke-width="4.5">
      <line x1="210" y1="670" x2="210" y2="560" stroke="${C.meadowDeep}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="210" cy="548" r="24" fill="${C.paper}"/>
      <circle cx="210" cy="548" r="10" fill="${C.yellow}"/>
      <line x1="1045" y1="675" x2="1045" y2="555" stroke="${C.meadowDeep}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="1045" cy="544" r="26" fill="#FCE4EC"/>
      <circle cx="1045" cy="544" r="11" fill="${C.yellow}"/>
      <line x1="965" y1="680" x2="965" y2="590" stroke="${C.meadowDeep}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="965" cy="580" r="19" fill="${C.paper}"/>
      <circle cx="965" cy="580" r="8" fill="${C.amber}"/>
    </g>
  </g>
</svg>`;
}

function drawBugArtwork(bugId) {
  if (bugId === 'bug_ladybug') {
    return `
      <!-- Cute Ladybug -->
      <path d="M134 106 Q118 76 100 84 M186 106 Q202 76 220 84" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="160" cy="118" r="32" fill="${C.ink}"/>
      <circle cx="149" cy="112" r="5" fill="${C.paper}"/>
      <circle cx="171" cy="112" r="5" fill="${C.paper}"/>
      <ellipse cx="160" cy="186" rx="66" ry="62" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
      <line x1="160" y1="126" x2="160" y2="246" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="128" cy="166" r="11" fill="${C.ink}"/>
      <circle cx="192" cy="166" r="11" fill="${C.ink}"/>
      <circle cx="132" cy="208" r="10" fill="${C.ink}"/>
      <circle cx="188" cy="208" r="10" fill="${C.ink}"/>
      <circle cx="160" cy="150" r="6" fill="${C.ink}"/>`;
  }
  if (bugId === 'bug_blue_butterfly') {
    return `
      <!-- Blue Butterfly -->
      <path d="M150 110 Q132 76 116 84 M170 110 Q188 76 204 84" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="106" cy="144" rx="54" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="214" cy="144" rx="54" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="118" cy="206" rx="40" ry="34" fill="#9BC8E8" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="202" cy="206" rx="40" ry="34" fill="#9BC8E8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="96" cy="140" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="224" cy="140" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <rect x="148" y="106" width="24" height="122" rx="12" fill="${C.ink}"/>
      <circle cx="155" cy="122" r="3.5" fill="${C.paper}"/>
      <circle cx="165" cy="122" r="3.5" fill="${C.paper}"/>`;
  }
  if (bugId === 'bug_honeybee') {
    return `
      <!-- Friendly Honeybee -->
      <ellipse cx="136" cy="112" rx="34" ry="26" fill="#E6F4FC" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="184" cy="112" rx="34" ry="26" fill="#E6F4FC" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="162" cy="176" rx="70" ry="50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7"/>
      <path d="M136 128 L136 224 M168 126 L168 226 M198 134 L198 218" stroke="${C.ink}" stroke-width="13"/>
      <circle cx="108" cy="166" r="5.5" fill="${C.ink}"/>
      <path d="M98 184 Q112 195 124 184" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M104 134 Q90 108 78 114" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>`;
  }
  return `
    <!-- Glowing Firefly -->
    <circle cx="198" cy="196" r="46" fill="${C.yellow}" opacity="0.34"/>
    <ellipse cx="144" cy="116" rx="34" ry="22" fill="#E6ECF8" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="182" cy="116" rx="34" ry="22" fill="#E6ECF8" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="156" cy="176" rx="56" ry="38" fill="#5F5A82" stroke="${C.ink}" stroke-width="6.5"/>
    <ellipse cx="196" cy="190" rx="28" ry="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="110" cy="160" r="24" fill="#464166" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="103" cy="155" r="4.5" fill="${C.paper}"/>
    <path d="M100 168 Q110 176 120 168" fill="none" stroke="${C.paper}" stroke-width="3.5" stroke-linecap="round"/>`;
}

function renderMeadowBugSvg(bugId, uid = 'p70b') {
  const item = MEADOW_BUGS_4.find((b) => b.id === bugId) || MEADOW_BUGS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${drawBugArtwork(item.id)}
  </g>
</svg>`;
}

function renderMeadowToolSvg(toolId, uid = 'p70t') {
  const item = MEADOW_TOOLS_4.find((t) => t.id === toolId) || MEADOW_TOOLS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'tool_magnifying_glass') {
    art = `
      <line x1="196" y1="196" x2="254" y2="254" stroke="${C.wood}" stroke-width="26" stroke-linecap="round"/>
      <line x1="196" y1="196" x2="254" y2="254" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="142" cy="142" r="74" fill="#E3F4FA" stroke="${C.wood}" stroke-width="18"/>
      <circle cx="142" cy="142" r="82" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="142" r="64" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M106 116 Q120 96 146 96" fill="none" stroke="${C.paper}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (item.id === 'tool_daisy_flower') {
    art = `
      <line x1="160" y1="184" x2="160" y2="268" stroke="${C.meadowDeep}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="96" rx="22" ry="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="204" rx="22" ry="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="106" cy="150" rx="38" ry="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="214" cy="150" rx="38" ry="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="150" r="32" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'tool_clover_leaf') {
    art = `
      <path d="M160 176 Q160 236 138 268" fill="none" stroke="${C.meadowDeep}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="132" cy="124" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="124" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="132" cy="176" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="176" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="150" r="14" fill="${C.meadowDeep}"/>`;
  } else {
    art = `
      <path d="M116 96 Q160 56 204 96" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <rect x="96" y="102" width="128" height="156" rx="30" fill="#E8F4FA" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="108" y="88" width="104" height="22" rx="10" fill="${C.wood}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="145" cy="172" r="18" fill="${C.yellow}" opacity="0.5"/>
      <circle cx="145" cy="172" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="182" cy="144" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderMagnifierObservationSvg(bugId, isReleased = false, uid = 'obs70') {
  const f = paperFilter(`${uid}_obs`);
  const bugTransform = isReleased ? 'translate(54, -46) scale(0.62)' : 'translate(34, 30) scale(0.72)';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Büyüteçle Doğa Gözlemi">
  <defs>${f}</defs>
  <g filter="url(#${uid}_obs_paper)">
    <!-- Handle -->
    <line x1="212" y1="212" x2="282" y2="282" stroke="${C.wood}" stroke-width="28" stroke-linecap="round"/>
    <line x1="212" y1="212" x2="282" y2="282" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <!-- Lens Backdrop -->
    <circle cx="146" cy="146" r="106" fill="${isReleased ? '#EEF8EC' : '#FFFDF8'}" stroke="${C.wood}" stroke-width="18"/>
    <circle cx="146" cy="146" r="115" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="146" cy="146" r="97" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Bug inside lens or fluttering free -->
    <g transform="${bugTransform}">
      ${drawBugArtwork(bugId)}
    </g>
    ${
      isReleased
        ? `<path d="M88 186 Q130 144 184 116" fill="none" stroke="${C.meadowDeep}" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"/>`
        : `<path d="M84 102 Q104 78 134 74" fill="none" stroke="#CFE9F8" stroke-width="9" stroke-linecap="round"/>`
    }
  </g>
</svg>`;
}

function playMeadowCue(kind = 'observe') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'release'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'twilight'
          ? [440.0, 554.37, 659.25]
          : [587.33, 739.99, 880.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.34);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK70_MEADOW_BUTTERFLY = {
  id: '70-cayir-bocekleri-ve-kelebek-bahcesi-v2',
  title: 'Çayır Böcekleri & Kelebek Gözlem Bahçesi UI Seti v2',
  scenes: MEADOW_SCENES_2,
  bugs: MEADOW_BUGS_4,
  tools: MEADOW_TOOLS_4,
};

if(typeof window!=='undefined')window.BDS_PACK70={MEADOW_SCENES_2,MEADOW_BUGS_4,MEADOW_TOOLS_4,renderMeadowSceneSvg,renderMeadowBugSvg,renderMeadowToolSvg,renderMagnifierObservationSvg,playMeadowCue,PACK70_MEADOW_BUTTERFLY};

})();
// ---- 71-gunesli-spor-ve-hareket-olimpiyatlari-v2 (sunny-sports-movement-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 71
 * Güneşli Spor & Hareket Olimpiyatları UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Çimen Spor Alanı, Dostluk Kürsüsü & Kutlama)
 * - 4 adet 320x320 gerçek beden hareket kartı (Kurbağa Zıplayışı, Ağaç Duruşu Dengesi, Gökkuşağı Esnemesi, Çember Koşusu)
 * - 4 adet 320x320 ödül & spor ekipmanı (Dostluk Kupası, Gökkuşağı Madalyası, Pastel Oyun Çemberi, Su Matarası)
 * + Sıcak marimba & alkış WebAudio ipucu (playSportsCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  skyTop: '#CBE8F8',
  skyBot: '#FFF8EB',
  grass: '#88BC7D',
  grassDeep: '#568E5B',
  track: '#E5A37B',
  gold: '#F2C95D',
  amber: '#E59A3B',
  coral: '#D96B52',
  blue: '#5B98C8',
  lavender: '#9B86C4',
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

const SPORTS_SCENES_2 = [
  {
    id: 'scene_sunny_sports_field',
    title: 'Güneşli Çimen Spor Alanı',
    subtitle: 'Bir hareket seç, 10 saniyelik sakin sayacı başlat ve bedeninle oyna!',
  },
  {
    id: 'scene_friendship_podium',
    title: 'Dostluk Kürsüsü & Madalya Şenliği',
    subtitle: 'Hareket eden herkes kazanır! Dostluk Kupası ve Gökkuşağı Madalyası senin!',
  },
];

const SPORTS_MOVES_4 = [
  {
    id: 'move_frog_jump',
    tr: 'Kurbağa Zıplayışı',
    en: 'Frog Jump',
    promptTr: 'Dizlerini bük, ellerini yere yaklaştır ve neşeli bir kurbağa gibi zıpla!',
    cheerTr: 'Harika zıpladın! Bacakların tıpkı göl kenarındaki kurbağa gibi güçlü!',
    bg: '#EDF7EC',
    accent: '#4F8F5B',
  },
  {
    id: 'move_tree_balance',
    tr: 'Ağaç Duruşu Dengesi',
    en: 'Tree Balance',
    promptTr: 'Tek ayağının üstünde dur, kollarını gökyüzüne aç ve sakin bir ağaç ol!',
    cheerTr: 'Müthiş denge! Dalları rüzgârda gülümseyen bir ağaç gibi durdun!',
    bg: '#EEF5FB',
    accent: '#4E89B8',
  },
  {
    id: 'move_rainbow_stretch',
    tr: 'Gökkuşağı Esnemesi',
    en: 'Rainbow Stretch',
    promptTr: 'Kollarını başının üstünden sağa ve sola gökkuşağı gibi uzatıp esne!',
    cheerTr: 'Çok güzel esnedin! Omuzların ve sırtın gökkuşağı gibi ferahladı!',
    bg: '#FDF4E6',
    accent: '#D98A3C',
  },
  {
    id: 'move_circle_jog',
    tr: 'Çember Koşusu',
    en: 'Circle Jog',
    promptTr: 'Olduğun yerde minik adımlarla neşeli bir daire çizerek koş!',
    cheerTr: 'Süper tempo! Kalbin sevinçle attı ve harika ısındın!',
    bg: '#FCEEEB',
    accent: '#CF6852',
  },
];

const SPORTS_REWARDS_4 = [
  {
    id: 'reward_friendship_cup',
    tr: 'Dostluk Kupası',
    en: 'Friendship Cup',
    factTr: 'Birlikte gülümseyerek hareket eden tüm minik sporcuların ortak kupası!',
    bg: '#FDF6E2',
  },
  {
    id: 'reward_rainbow_medal',
    tr: 'Gökkuşağı Madalyası',
    en: 'Rainbow Medal',
    factTr: 'Her 10 saniyelik hareketi tamamladığında parlayan rengârenk madalya!',
    bg: '#F4EFFA',
  },
  {
    id: 'equip_pastel_hoop',
    tr: 'Pastel Oyun Çemberi',
    en: 'Play Hoop',
    factTr: 'İçine zıplayıp çevresinde dönebileceğin neşeli oyun çemberi!',
    bg: '#FCEEEB',
  },
  {
    id: 'equip_water_bottle',
    tr: 'Su Matarası',
    en: 'Water Bottle',
    factTr: 'Hareketten sonra birkaç yudum temiz su içmek bedenimizi tazeler!',
    bg: '#EAF5FA',
  },
];

function renderSportsSceneSvg(sceneId, uid = 'p71') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_friendship_podium') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dostluk Kürsüsü ve Madalya Şenliği">
  <defs>
    ${f}
    <linearGradient id="${uid}_podsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D3ECF9"/>
      <stop offset="100%" stop-color="#FFF7E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_podsky)"/>
    <!-- Pastel Rainbow Arch -->
    <path d="M210 470 A430 340 0 0 1 1070 470" fill="none" stroke="${C.coral}" stroke-width="26" opacity="0.72"/>
    <path d="M240 470 A400 310 0 0 1 1040 470" fill="none" stroke="${C.gold}" stroke-width="26" opacity="0.78"/>
    <path d="M270 470 A370 280 0 0 1 1010 470" fill="none" stroke="${C.grass}" stroke-width="26" opacity="0.75"/>
    <path d="M300 470 A340 250 0 0 1 980 470" fill="none" stroke="${C.blue}" stroke-width="26" opacity="0.72"/>
    <!-- Lawn -->
    <rect x="0" y="470" width="1280" height="250" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Equal Height Warm Friendship Podium -->
    <rect x="360" y="455" width="180" height="175" rx="18" fill="#F8E7C8" stroke="${C.ink}" stroke-width="6"/>
    <rect x="550" y="425" width="180" height="205" rx="18" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="740" y="455" width="180" height="175" rx="18" fill="#DDEFF8" stroke="${C.ink}" stroke-width="6"/>
    <!-- Stars on Podium -->
    <circle cx="450" cy="535" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="640" cy="515" r="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="830" cy="535" r="24" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Pennant Garland -->
    <path d="M60 95 Q640 185 1220 95" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="220,122 252,182 284,132" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="480,150 512,210 544,154" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="736,154 768,210 800,150" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="996,132 1028,182 1060,122" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Çimen Spor Alanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_spsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyTop}"/>
      <stop offset="100%" stop-color="${C.skyBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_spsky)"/>
    <!-- Cheerful Sun -->
    <circle cx="1090" cy="116" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Festival Bunting -->
    <path d="M40 120 Q420 205 840 115" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="150,148 182,202 214,160" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="340,174 372,228 404,178" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="540,164 572,218 604,156" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Green Meadow & Running Track -->
    <path d="M0 420 Q360 365 720 415 T1280 400 L1280 720 L0 720 Z" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="595" rx="520" ry="96" fill="${C.track}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="595" rx="400" ry="56" fill="${C.grass}" stroke="${C.paper}" stroke-width="5" stroke-dasharray="18 14"/>
    <!-- Soft Cones -->
    <polygon points="165,570 192,510 219,570" fill="${C.amber}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="1060,570 1087,510 1114,570" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

function renderSportsMoveSvg(moveId, uid = 'p71m') {
  const item = SPORTS_MOVES_4.find((m) => m.id === moveId) || SPORTS_MOVES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'move_frog_jump') {
    art = `
      <!-- Joyful Jumping Frog -->
      <path d="M74 246 Q160 220 246 246" fill="none" stroke="${C.grassDeep}" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
      <ellipse cx="160" cy="176" rx="64" ry="48" fill="${C.grass}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="132" cy="124" r="22" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="124" r="22" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="132" cy="122" r="8" fill="${C.ink}"/><circle cx="188" cy="122" r="8" fill="${C.ink}"/>
      <path d="M134 166 Q160 184 186 166" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M102 192 Q76 220 96 238 M218 192 Q244 220 224 238" fill="none" stroke="${C.grassDeep}" stroke-width="14" stroke-linecap="round"/>`;
  } else if (item.id === 'move_tree_balance') {
    art = `
      <!-- Calm Tree Pose Silhouette & Canopy -->
      <circle cx="160" cy="98" r="46" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="122" cy="118" r="30" fill="#9ECA92" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="198" cy="118" r="30" fill="#9ECA92" stroke="${C.ink}" stroke-width="5.5"/>
      <line x1="160" y1="142" x2="160" y2="256" stroke="#9F6F49" stroke-width="18" stroke-linecap="round"/>
      <path d="M160 176 L116 142 M160 176 L204 142" stroke="#9F6F49" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="260" rx="54" ry="12" fill="${C.grassDeep}" opacity="0.35"/>`;
  } else if (item.id === 'move_rainbow_stretch') {
    art = `
      <!-- Rainbow Stretch Arc -->
      <path d="M74 224 A86 86 0 0 1 246 224" fill="none" stroke="${C.coral}" stroke-width="20" stroke-linecap="round"/>
      <path d="M96 224 A64 64 0 0 1 224 224" fill="none" stroke="${C.gold}" stroke-width="20" stroke-linecap="round"/>
      <path d="M118 224 A42 42 0 0 1 202 224" fill="none" stroke="${C.blue}" stroke-width="20" stroke-linecap="round"/>
      <circle cx="80" cy="230" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="240" cy="230" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>`;
  } else {
    art = `
      <!-- Circle Jogging Shoes & Dotted Loop -->
      <ellipse cx="160" cy="164" rx="84" ry="62" fill="none" stroke="${C.coral}" stroke-width="8" stroke-dasharray="14 12"/>
      <path d="M110 156 L154 156 L166 178 C172 188 164 198 150 198 L104 198 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M174 120 L218 120 L230 142 C236 152 228 162 214 162 L168 162 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="122" cy="176" r="6" fill="${C.paper}"/><circle cx="186" cy="140" r="6" fill="${C.paper}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderSportsRewardSvg(rewardId, uid = 'p71r') {
  const item = SPORTS_REWARDS_4.find((r) => r.id === rewardId) || SPORTS_REWARDS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'reward_friendship_cup') {
    art = `
      <path d="M98 106 C64 106 64 166 106 168 M222 106 C256 106 256 166 214 168" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M102 88 L218 88 L204 182 C198 206 122 206 116 182 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <rect x="146" y="198" width="28" height="36" fill="${C.amber}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="108" y="232" width="104" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="160,114 168,132 188,134 173,147 177,166 160,156 143,166 147,147 132,134 152,132" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'reward_rainbow_medal') {
    art = `
      <polygon points="116,66 160,156 132,162 88,72" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="204,66 160,156 188,162 232,72" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="160" cy="196" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="196" r="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M138 204 A22 22 0 0 1 182 204" fill="none" stroke="${C.coral}" stroke-width="8" stroke-linecap="round"/>
      <path d="M146 204 A14 14 0 0 1 174 204" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>`;
  } else if (item.id === 'equip_pastel_hoop') {
    art = `
      <circle cx="160" cy="160" r="82" fill="none" stroke="${C.coral}" stroke-width="26"/>
      <circle cx="160" cy="160" r="95" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="160" r="69" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <path d="M110 92 L126 108 M210 92 L194 108 M110 228 L126 212 M210 228 L194 212" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>`;
  } else {
    art = `
      <rect x="134" y="64" width="52" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="108" y="94" width="104" height="162" rx="30" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="116" y="138" width="88" height="44" rx="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 148 C170 162 170 172 160 174 C150 172 150 162 160 148 Z" fill="${C.blue}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function playSportsCue(kind = 'start') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'celebrate'
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : kind === 'tick'
          ? [660.0]
          : [440.0, 587.33];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(kind === 'tick' ? 0.07 : 0.13, now + i * 0.08 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + (kind === 'tick' ? 0.12 : 0.28));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK71_SUNNY_SPORTS = {
  id: '71-gunesli-spor-ve-hareket-olimpiyatlari-v2',
  title: 'Güneşli Spor & Hareket Olimpiyatları UI Seti v2',
  scenes: SPORTS_SCENES_2,
  moves: SPORTS_MOVES_4,
  rewards: SPORTS_REWARDS_4,
};

if(typeof window!=='undefined')window.BDS_PACK71={SPORTS_SCENES_2,SPORTS_MOVES_4,SPORTS_REWARDS_4,renderSportsSceneSvg,renderSportsMoveSvg,renderSportsRewardSvg,playSportsCue,PACK71_SUNNY_SPORTS};

})();
// ---- 72-oyuncakci-sato-ve-aile-kavanozu-v2 (toyshop-castle-starjar-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const TOYCASTLE_SCENES_2 = [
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

const CASTLE_BLOCKS_4 = [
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

const SHOP_TOYS_4 = [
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

function renderToyCastleSceneSvg(sceneId, uid = 'p72') {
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

function renderCastleBlockSvg(blockId, uid = 'p72b') {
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

function renderShopToySvg(toyId, uid = 'p72t') {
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

function renderCastleBlockTowerSvg(stackedCount = 0, bubbleCount = 0, uid = 'tw72') {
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

function renderFamilyStarJarSvg(totalStars = 0, siblingCount = 1, uid = 'jar72') {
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

function playToyCastleCue(kind = 'stack') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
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

const PACK72_TOYSHOP_CASTLE_STARJAR = {
  id: '72-oyuncakci-sato-ve-aile-kavanozu-v2',
  title: 'Oyuncakçı Dükkânı, Bulutlu Masal Şatosu & Aile Ortak Yıldız Kavanozu UI Seti v2',
  scenes: TOYCASTLE_SCENES_2,
  blocks: CASTLE_BLOCKS_4,
  toys: SHOP_TOYS_4,
};

if(typeof window!=='undefined')window.BDS_PACK72={TOYCASTLE_SCENES_2,CASTLE_BLOCKS_4,SHOP_TOYS_4,renderToyCastleSceneSvg,renderCastleBlockSvg,renderShopToySvg,renderCastleBlockTowerSvg,renderFamilyStarJarSvg,playToyCastleCue,PACK72_TOYSHOP_CASTLE_STARJAR};

})();
// ---- 73-masal-mutfagi-ve-gokkusagi-piknik-v2 (story-kitchen-picnic-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const KITCHEN_SCENES_2 = [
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

const KITCHEN_INGREDIENTS_4 = [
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

const PICNIC_TREATS_4 = [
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

function evaluateKitchenMix(selectedIds = []) {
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
      reactionTr: 'Vay canına! Dört meyve ve altın bal birleşti; Umi sevinçten zıpladı!',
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

function renderKitchenPicnicSceneSvg(sceneId, uid = 'p73') {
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

function renderKitchenIngredientSvg(ingId, uid = 'p73i') {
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

function renderPicnicTreatSvg(treatId, uid = 'p73p') {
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

function renderRecipeBowlSvg(selectedIds = [], mixed = false, uid = 'bwl73') {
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

function playKitchenPicnicCue(kind = 'add') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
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

const PACK73_STORY_KITCHEN_PICNIC = {
  id: '73-masal-mutfagi-ve-gokkusagi-piknik-v2',
  title: 'Masal Mutfağı & Gökkuşağı Piknik Sepeti UI Seti v2',
  scenes: KITCHEN_SCENES_2,
  ingredients: KITCHEN_INGREDIENTS_4,
  treats: PICNIC_TREATS_4,
};

if(typeof window!=='undefined')window.BDS_PACK73={KITCHEN_SCENES_2,KITCHEN_INGREDIENTS_4,PICNIC_TREATS_4,evaluateKitchenMix,renderKitchenPicnicSceneSvg,renderKitchenIngredientSvg,renderPicnicTreatSvg,renderRecipeBowlSvg,playKitchenPicnicCue,PACK73_STORY_KITCHEN_PICNIC};

})();
// ---- 74-agac-ev-kutuphanesi-ve-masal-kurucu-v2 (treehouse-story-builder-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 74
 * Ağaç Ev Kütüphanesi & 3 Seçimli Kendi Masalını Kur Atölyesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Sıcak Ağaç Ev Kütüphanesi, Masal Yazarı Masa Lambası)
 * - 4 adet 320x320 masal kahramanı kartı (Umi, Kirpi Pipo, Baykuş Lulu, Kaplumbağa Toto)
 * - 4 adet 320x320 sihirli masal eşyası (Altın Fırça, Uçan Şemsiye, Köpük Feneri, Renkli Pusula)
 * + 4 Mekân × 4 Kahraman × 4 Eşya = 64 kombinasyonlu çift dilli TR/EN masal kurucu (buildCustomStory)
 * + WebAudio kitap sayfası tınısı (playStoryBuilderCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  wood: '#B9855C',
  woodDeep: '#8D5E3C',
  leaf: '#6CA26E',
  leafDeep: '#4B7D54',
  gold: '#F2CC6B',
  coral: '#D96B52',
  sky: '#7AB0D8',
  lavender: '#9B86C4',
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

const STORYBUILDER_SCENES_2 = [
  {
    id: 'scene_treehouse_library',
    title: 'Sıcak Ağaç Ev Kütüphanesi',
    subtitle: 'Kahraman, mekân ve sihirli eşya seç — kendi 3 sayfalık masalını hemen kur!',
  },
  {
    id: 'scene_author_lamp_desk',
    title: 'Minik Yazar Masa Lambası',
    subtitle: 'Yazdığın masalı Türkçe veya İngilizce sesli dinle ve kitap rafına kaydet!',
  },
];

const STORY_HEROES_4 = [
  { id: 'hero_bobo', tr: 'Ressam Umi', en: 'Umi the Painter', bg: '#FCEEE9', color: '#D96B52' },
  { id: 'hero_pipo', tr: 'Kirpi Pipo', en: 'Pipo the Hedgehog', bg: '#FAF2E6', color: '#B4825A' },
  { id: 'hero_lulu', tr: 'Baykuş Lulu', en: 'Lulu the Owl', bg: '#F2EEFA', color: '#8E78B8' },
  { id: 'hero_toto', tr: 'Kaplumbağa Toto', en: 'Toto the Turtle', bg: '#EDF7EE', color: '#5A9666' },
];

const STORY_PLACES_4 = [
  { id: 'place_cloud_castle', tr: 'Bulutlu Şato', en: 'Cloud Castle' },
  { id: 'place_coral_cove', tr: 'Mercan Koyu', en: 'Coral Cove' },
  { id: 'place_star_forest', tr: 'Yıldız Ormanı', en: 'Star Forest' },
  { id: 'place_dino_valley', tr: 'Dinozor Vadisi', en: 'Dino Valley' },
];

const STORY_OBJECTS_4 = [
  { id: 'obj_golden_brush', tr: 'Altın Fırça', en: 'Golden Brush', bg: '#FDF5E2', color: '#E8A842' },
  { id: 'obj_flying_umbrella', tr: 'Uçan Şemsiye', en: 'Flying Umbrella', bg: '#EAF4FB', color: '#5C98C8' },
  { id: 'obj_bubble_lantern', tr: 'Köpük Feneri', en: 'Bubble Lantern', bg: '#F4EFFA', color: '#9B86C4' },
  { id: 'obj_rainbow_compass', tr: 'Renkli Pusula', en: 'Rainbow Compass', bg: '#EDF7EE', color: '#568E5B' },
];

function buildCustomStory(heroId, placeId, objectId) {
  const hero = STORY_HEROES_4.find((h) => h.id === heroId) || STORY_HEROES_4[0];
  const place = STORY_PLACES_4.find((p) => p.id === placeId) || STORY_PLACES_4[0];
  const obj = STORY_OBJECTS_4.find((o) => o.id === objectId) || STORY_OBJECTS_4[0];

  return {
    titleTr: `${hero.tr} ve ${obj.tr}`,
    titleEn: `${hero.en} and the ${obj.en}`,
    pages: [
      {
        labelTr: '1. Başlangıç',
        tr: `Güneşli bir sabah ${hero.tr}, çantasına ${obj.tr} koyup neşeyle ${place.tr} yoluna çıktı.`,
        en: `One sunny morning, ${hero.en} packed the ${obj.en} and set off toward ${place.en}.`,
      },
      {
        labelTr: '2. Sürpriz Macera',
        tr: `${place.tr} girişinde minik bir bulut gülümsedi; ${hero.tr} hemen ${obj.tr} ile rengârenk bir ışık çizdi!`,
        en: `At the gate of ${place.en}, a friendly cloud smiled, and ${hero.en} waved the ${obj.en} to paint a bright rainbow!`,
      },
      {
        labelTr: '3. Mutlu Son',
        tr: `Bütün dostlar alkışladı; ${hero.tr} paylaşmanın mutluluğuyla ${place.tr} hatırasını kalbine sakladı.`,
        en: `All the friends cheered together, and ${hero.en} carried the joyful memory of ${place.en} home.`,
      },
    ],
  };
}

function renderStoryBuilderSceneSvg(sceneId, uid = 'p74') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_author_lamp_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Minik Yazar Masa Lambası">
  <defs>
    ${f}
    <linearGradient id="${uid}_dwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2D3554"/>
      <stop offset="100%" stop-color="#4A4E74"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_dwall)"/>
    <!-- Warm Lamp Glow Cone -->
    <polygon points="1030,235 840,560 1220,560" fill="${C.gold}" opacity="0.22"/>
    <!-- Starry Window Left -->
    <rect x="92" y="98" width="290" height="240" rx="26" fill="#202844" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="176" cy="176" r="24" fill="${C.gold}"/>
    <circle cx="298" cy="148" r="6" fill="#FFFDF8"/><circle cx="268" cy="236" r="5" fill="#FFFDF8"/>
    <!-- Cozy Desk Lamp Right -->
    <rect x="975" y="450" width="110" height="30" rx="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
    <line x1="1030" y1="245" x2="1030" y2="450" stroke="${C.ink}" stroke-width="10"/>
    <path d="M956 248 L1104 248 L1076 176 L984 176 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <!-- Writing Desk -->
    <rect x="0" y="475" width="1280" height="245" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcak Ağaç Ev Kütüphanesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_twall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F7EAD2"/>
      <stop offset="100%" stop-color="#E8CFA8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_twall)"/>
    <!-- Round Treehouse Window -->
    <circle cx="640" cy="240" r="142" fill="#CFEAF8" stroke="${C.woodDeep}" stroke-width="16"/>
    <circle cx="640" cy="240" r="150" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="565" cy="180" r="46" fill="${C.leaf}" opacity="0.85"/>
    <circle cx="718" cy="196" r="52" fill="${C.leaf}" opacity="0.85"/>
    <!-- Left & Right Bookshelves -->
    <rect x="76" y="132" width="290" height="330" rx="22" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="104" y="168" width="44" height="106" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="156" y="182" width="42" height="92" rx="8" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="206" y="162" width="46" height="112" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="260" y="178" width="44" height="96" rx="8" fill="${C.leaf}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="914" y="132" width="290" height="330" rx="22" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="944" y="170" width="48" height="104" rx="8" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1000" y="160" width="44" height="114" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1052" y="182" width="46" height="92" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Reading Cushion Floor -->
    <rect x="0" y="486" width="1280" height="234" fill="#CFA174" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="596" rx="290" ry="62" fill="${C.lavender}" opacity="0.32" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`;
}

function renderStoryHeroSvg(heroId, uid = 'p74h') {
  const item = STORY_HEROES_4.find((h) => h.id === heroId) || STORY_HEROES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'hero_bobo') {
    art = `
      <circle cx="116" cy="108" r="24" fill="#F2D0A4" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="108" r="24" fill="#F2D0A4" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="156" r="64" fill="#F6D9B2" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M104 114 C118 76 206 76 218 114 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="140" cy="152" r="6" fill="${C.ink}"/><circle cx="180" cy="152" r="6" fill="${C.ink}"/>
      <path d="M144 176 Q160 190 176 176" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (item.id === 'hero_pipo') {
    art = `
      <circle cx="160" cy="166" r="76" fill="${C.woodDeep}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="186" rx="56" ry="48" fill="#F5DFC2" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="176" r="5.5" fill="${C.ink}"/><circle cx="178" cy="176" r="5.5" fill="${C.ink}"/>
      <circle cx="160" cy="192" r="8" fill="${C.ink}"/>`;
  } else if (item.id === 'hero_lulu') {
    art = `
      <ellipse cx="160" cy="172" rx="68" ry="74" fill="${C.lavender}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="136" cy="150" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="184" cy="150" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="136" cy="150" r="8" fill="${C.ink}"/><circle cx="184" cy="150" r="8" fill="${C.ink}"/>
      <polygon points="150,170 170,170 160,188" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else {
    art = `
      <path d="M84 206 C84 126 236 126 236 206 Z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="232" cy="178" r="28" fill="#9ECA92" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="240" cy="172" r="5" fill="${C.ink}"/>
      <rect x="80" y="202" width="160" height="24" rx="12" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderStoryObjectSvg(objectId, uid = 'p74o') {
  const item = STORY_OBJECTS_4.find((o) => o.id === objectId) || STORY_OBJECTS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'obj_golden_brush') {
    art = `
      <line x1="94" y1="230" x2="196" y2="128" stroke="${C.gold}" stroke-width="24" stroke-linecap="round"/>
      <line x1="94" y1="230" x2="196" y2="128" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M190 120 C212 90 244 88 242 114 C240 134 214 146 196 138 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'obj_flying_umbrella') {
    art = `
      <path d="M74 162 C88 86 232 86 246 162 Z" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="162" x2="160" y2="236" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M160 236 C160 256 188 256 188 238" fill="none" stroke="${C.coral}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (item.id === 'obj_bubble_lantern') {
    art = `
      <path d="M126 96 Q160 64 194 96" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <rect x="102" y="102" width="116" height="146" rx="34" fill="#EFEAF9" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="176" r="32" fill="${C.gold}" opacity="0.65"/>
      <circle cx="160" cy="176" r="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    art = `
      <circle cx="160" cy="164" r="82" fill="${C.paper}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,104 178,164 160,224 142,164" fill="${C.coral}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="160" cy="164" r="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function playStoryBuilderCue(kind = 'pick') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'save'
        ? [523.25, 659.25, 783.99, 1046.5]
        : [440.0, 587.33];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK74_TREEHOUSE_STORY_BUILDER = {
  id: '74-agac-ev-kutuphanesi-ve-masal-kurucu-v2',
  title: 'Ağaç Ev Kütüphanesi & 3 Seçimli Kendi Masalını Kur Atölyesi UI Seti v2',
  scenes: STORYBUILDER_SCENES_2,
  heroes: STORY_HEROES_4,
  places: STORY_PLACES_4,
  objects: STORY_OBJECTS_4,
};

if(typeof window!=='undefined')window.BDS_PACK74={STORYBUILDER_SCENES_2,STORY_HEROES_4,STORY_PLACES_4,STORY_OBJECTS_4,buildCustomStory,renderStoryBuilderSceneSvg,renderStoryHeroSvg,renderStoryObjectSvg,playStoryBuilderCue,PACK74_TREEHOUSE_STORY_BUILDER};

})();
// ---- 75-buyuk-kasif-atlasi-ve-aferin-zarfi-v2 (grand-explorer-atlas-praise-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Paket 75 (75/75 Kilometre Taşı!)
 * Büyük Kâşif Atlası, Ebeveyn Aferin Zarfı & 75. Paket Büyük Kâşif Diploması UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (75. Paket Yıldız Şenliği Meydanı, Büyük Kâşif Atlası Masası)
 * - 4 adet 320x320 ebeveyn aferin damgası (Yıldız Aferin, Kalp Sarılması, Altın Kâşif, Neşeli Gökkuşağı)
 * - 4 adet 320x320 Büyük Atlas dünya rozeti (Sanat & Masal, Doğa & Bilim, Mevsim & Dostluk, Mutfak & Hareket)
 * + Dinamik Ebeveyn Aferin Zarfı üreticisi (renderPraiseEnvelopeSvg)
 * + Kişiselleştirilebilir 1200x850 75. Paket Büyük Kâşif Diploması SVG (buildGrandExplorerDiplomaSvg)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  cream: '#FAF4E8',
  gold: '#F2C95D',
  amber: '#DF9B3A',
  coral: '#D96B52',
  sage: '#5E9669',
  sky: '#6BAAD8',
  lavender: '#9B86C4',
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

const ATLAS_SCENES_2 = [
  {
    id: 'scene_milestone75_festival',
    title: '75. Paket Yıldız Şenliği Meydanı',
    subtitle: 'Tüm dünyaları keşfet, ebeveyninin Aferin Zarfını aç ve Büyük Kâşif Diplomanı al!',
  },
  {
    id: 'scene_grand_explorer_atlas',
    title: 'Büyük Kâşif Atlası Masası',
    subtitle: 'Sanat, doğa, mevsim, hareket ve yazarlık rozetlerinin hepsi tek atlasta!',
  },
];

const PRAISE_STAMPS_4 = [
  {
    id: 'stamp_star_cheer',
    tr: 'Yıldız Aferin',
    en: 'Star Cheer',
    presetTr: 'Bugün merakla keşfettiğin için seninle çok gurur duyuyorum!',
    bg: '#FDF6E2',
    color: '#E5A13E',
  },
  {
    id: 'stamp_warm_hug',
    tr: 'Kalp Sarılması',
    en: 'Warm Hug',
    presetTr: 'Nezaketin ve güzel kalbin evimizi güneş gibi aydınlatıyor!',
    bg: '#FCEEEB',
    color: '#D96B52',
  },
  {
    id: 'stamp_golden_explorer',
    tr: 'Altın Kâşif',
    en: 'Golden Explorer',
    presetTr: 'Yeni dünyalar keşfeden cesur minik kâşifim, harikasın!',
    bg: '#EDF7EE',
    color: '#5E9669',
  },
  {
    id: 'stamp_happy_rainbow',
    tr: 'Neşeli Gökkuşağı',
    en: 'Happy Rainbow',
    presetTr: 'Renkli hayal gücün ve kurduğun masallara bayıldım!',
    bg: '#F3EEFA',
    color: '#8E78B8',
  },
];

const ATLAS_BADGES_4 = [
  {
    id: 'atlas_art_stories',
    tr: 'Sanat & Masal',
    en: 'Art & Stories',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'atlas_nature_science',
    tr: 'Doğa & Bilim',
    en: 'Nature & Science',
    bg: '#EDF7EE',
    accent: '#5E9669',
  },
  {
    id: 'atlas_seasons_world',
    tr: 'Mevsim & Dostluk',
    en: 'Seasons & World',
    bg: '#EAF4FB',
    accent: '#5C98C8',
  },
  {
    id: 'atlas_kitchen_play',
    tr: 'Mutfak & Hareket',
    en: 'Kitchen & Play',
    bg: '#FDF5E2',
    accent: '#E5A13E',
  },
];

function renderAtlasSceneSvg(sceneId, uid = 'p75') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_grand_explorer_atlas') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Büyük Kâşif Atlası Masası">
  <defs>
    ${f}
    <linearGradient id="${uid}_adesk" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6E8D0"/>
      <stop offset="100%" stop-color="#E3C7A0"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_adesk)"/>
    <!-- Open Storybook World Atlas -->
    <rect x="130" y="96" width="1020" height="530" rx="34" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/>
    <line x1="640" y1="96" x2="640" y2="626" stroke="${C.ink}" stroke-width="5" opacity="0.35"/>
    <!-- Illustrated Continents / Discovery Paths -->
    <path d="M230 250 Q380 170 530 265 T830 255 T1045 390" fill="none" stroke="${C.coral}" stroke-width="7" stroke-dasharray="14 12" stroke-linecap="round"/>
    <circle cx="240" cy="252" r="34" fill="#EDF7EE" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="525" cy="264" r="34" fill="#EAF4FB" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="825" cy="258" r="34" fill="#FDF5E2" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1040" cy="390" r="38" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Compass Rose Corner -->
    <circle cx="230" cy="512" r="54" fill="#FAF4E8" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="230,470 242,512 230,554 218,512" fill="${C.coral}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="75. Paket Yıldız Şenliği Meydanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_fsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE6F8"/>
      <stop offset="60%" stop-color="#F6EFF8"/>
      <stop offset="100%" stop-color="#FFF7E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_fsky)"/>
    <!-- Grand Rainbow Arch -->
    <path d="M160 510 A480 370 0 0 1 1120 510" fill="none" stroke="${C.coral}" stroke-width="26" opacity="0.72"/>
    <path d="M190 510 A450 340 0 0 1 1090 510" fill="none" stroke="${C.gold}" stroke-width="26" opacity="0.78"/>
    <path d="M220 510 A420 310 0 0 1 1060 510" fill="none" stroke="${C.sage}" stroke-width="26" opacity="0.72"/>
    <path d="M250 510 A390 280 0 0 1 1030 510" fill="none" stroke="${C.sky}" stroke-width="26" opacity="0.72"/>
    <!-- Starry Festival Meadow -->
    <path d="M0 490 Q360 440 720 490 T1280 475 L1280 720 L0 720 Z" fill="#8CC084" stroke="${C.ink}" stroke-width="6"/>
    <!-- Floating Celebration Stars & Balloons -->
    <circle cx="215" cy="182" r="40" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="215" y1="222" x2="215" y2="305" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="1065" cy="176" r="42" fill="${C.lavender}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1065" y1="218" x2="1065" y2="302" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="640,126 654,158 688,160 662,182 670,216 640,198 610,216 618,182 592,160 626,158" fill="${C.gold}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

function renderPraiseStampSvg(stampId, uid = 'p75s') {
  const item = PRAISE_STAMPS_4.find((s) => s.id === stampId) || PRAISE_STAMPS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'stamp_star_cheer') {
    art = `<polygon points="160,72 184,126 244,132 198,172 212,232 160,200 108,232 122,172 76,132 136,126" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>`;
  } else if (item.id === 'stamp_warm_hug') {
    art = `<path d="M160 238 C160 238 78 184 78 128 C78 92 108 76 134 86 C148 92 156 106 160 116 C164 106 172 92 186 86 C212 76 242 92 242 128 C242 184 160 238 160 238 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>`;
  } else if (item.id === 'stamp_golden_explorer') {
    art = `
      <circle cx="160" cy="160" r="76" fill="${C.sage}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,104 176,160 160,216 144,160" fill="${C.gold}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
  } else {
    art = `
      <path d="M84 210 A76 76 0 0 1 236 210" fill="none" stroke="${C.coral}" stroke-width="20" stroke-linecap="round"/>
      <path d="M106 210 A54 54 0 0 1 214 210" fill="none" stroke="${C.gold}" stroke-width="20" stroke-linecap="round"/>
      <path d="M128 210 A32 32 0 0 1 192 210" fill="none" stroke="${C.sky}" stroke-width="20" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

function renderAtlasBadgeSvg(badgeId, uid = 'p75b') {
  const item = ATLAS_BADGES_4.find((b) => b.id === badgeId) || ATLAS_BADGES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let glyph = '';

  if (item.id === 'atlas_art_stories') {
    glyph = `<rect x="96" y="102" width="128" height="116" rx="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="160" y1="102" x2="160" y2="218" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="128" cy="158" r="14" fill="${C.coral}"/><circle cx="192" cy="158" r="14" fill="${C.gold}"/>`;
  } else if (item.id === 'atlas_nature_science') {
    glyph = `<path d="M160 226 Q160 156 160 110" stroke="${C.sage}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="124" cy="158" rx="34" ry="20" transform="rotate(-24 124 158)" fill="${C.sage}" stroke="${C.ink}" stroke-width="5"/>
      <ellipse cx="196" cy="158" rx="34" ry="20" transform="rotate(24 196 158)" fill="${C.sage}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="160" cy="108" r="24" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>`;
  } else if (item.id === 'atlas_seasons_world') {
    glyph = `<circle cx="160" cy="160" r="72" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M108 144 Q146 122 178 152 T218 176" fill="none" stroke="${C.sage}" stroke-width="22" stroke-linecap="round"/>`;
  } else {
    glyph = `<path d="M96 164 L224 164 C216 218 192 232 160 232 C128 232 104 218 96 164 Z" fill="${C.amber}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="116" r="28" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${glyph}
  </g>
</svg>`;
}

function renderPraiseEnvelopeSvg(isOpen = false, stampColor = '#D96B52', uid = 'env75') {
  const f = paperFilter(`${uid}_env`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="Ebeveyn Aferin Zarfı">
  <defs>${f}</defs>
  <g filter="url(#${uid}_env_paper)">
    ${
      isOpen
        ? `<rect x="52" y="34" width="216" height="128" rx="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
           <line x1="88" y1="74" x2="232" y2="74" stroke="${C.amber}" stroke-width="8" stroke-linecap="round"/>
           <line x1="104" y1="102" x2="216" y2="102" stroke="${C.ink}" stroke-width="5" opacity="0.35" stroke-linecap="round"/>`
        : ''
    }
    <rect x="34" y="76" width="252" height="140" rx="22" fill="#FDF3DF" stroke="${C.ink}" stroke-width="6.5"/>
    <polygon points="38,80 160,158 282,80" fill="${isOpen ? '#F5E4C3' : '#F8E7C8'}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="160" cy="152" r="24" fill="${stampColor}" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="160,136 165,147 177,148 168,156 170,167 160,161 150,167 152,156 143,148 155,147" fill="${C.paper}"/>
  </g>
</svg>`;
}

function buildGrandExplorerDiplomaSvg(
  {
    childName = 'Minik Kâşif',
    familyStars = 12,
    storiesCount = 1,
    recipesCount = 0,
    customStoriesCount = 0,
    praiseNote = 'Merakla öğrenen harika bir kâşifsin!',
  } = {},
  uid = 'dip75',
) {
  const safeName = String(childName).replace(/[<>&"]/g, '');
  const safePraise = String(praiseNote).slice(0, 74).replace(/[<>&"]/g, '');
  const f = paperFilter(`${uid}_dip`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" role="img" aria-label="75. Paket Büyük Kâşif Diploması">
  <defs>${f}</defs>
  <g filter="url(#${uid}_dip_paper)">
    <rect width="1200" height="850" fill="#FAF4E8"/>
    <rect x="36" y="36" width="1128" height="778" rx="36" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="58" y="58" width="1084" height="734" rx="26" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="16 10"/>
    <!-- Top Ribbon -->
    <rect x="330" y="98" width="540" height="58" rx="29" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>
    <text x="600" y="135" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="${C.paper}">BOYA · DUY · SÖYLE · 75. PAKET BÜYÜK DİPLOMASI</text>
    <!-- Main Title -->
    <text x="600" y="246" text-anchor="middle" font-family="sans-serif" font-size="52" font-weight="800" fill="${C.ink}">Büyük Kâşif Diploması</text>
    <text x="600" y="346" text-anchor="middle" font-family="sans-serif" font-size="60" font-weight="800" fill="${C.coral}">${safeName}</text>
    <line x1="290" y1="376" x2="910" y2="376" stroke="${C.ink}" stroke-width="4" opacity="0.25"/>
    <!-- Praise Quote -->
    <text x="600" y="446" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="600" fill="#5E5147">“${safePraise}”</text>
    <!-- Milestone Counters -->
    <rect x="130" y="510" width="940" height="106" rx="24" fill="#FAF4E8" stroke="${C.ink}" stroke-width="4.5"/>
    <text x="275" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${familyStars} ★</text>
    <text x="275" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Aile Yıldızı</text>
    <text x="495" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${storiesCount}</text>
    <text x="495" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Masal Okundu</text>
    <text x="715" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${customStoriesCount}</text>
    <text x="715" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Kurulan Masal</text>
    <text x="925" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${recipesCount}</text>
    <text x="925" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Mutfak Tarifi</text>
    <!-- Gold Seal -->
    <circle cx="600" cy="706" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="600,668 612,693 639,696 619,715 624,742 600,728 576,742 581,715 561,696 588,693" fill="${C.paper}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
}

function playAtlasMilestoneCue(kind = 'envelope') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'diploma'
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : [587.33, 739.99, 880.0, 1174.66];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.36);
    });
  } catch {
    // Graceful no-op
  }
}

const PACK75_GRAND_ATLAS_PRAISE = {
  id: '75-buyuk-kasif-atlasi-ve-aferin-zarfi-v2',
  title: '75. Paket Büyük Kâşif Atlası, Ebeveyn Aferin Zarfı & Büyük Diploma UI Seti v2',
  scenes: ATLAS_SCENES_2,
  stamps: PRAISE_STAMPS_4,
  badges: ATLAS_BADGES_4,
};

if(typeof window!=='undefined')window.BDS_PACK75={ATLAS_SCENES_2,PRAISE_STAMPS_4,ATLAS_BADGES_4,renderAtlasSceneSvg,renderPraiseStampSvg,renderAtlasBadgeSvg,renderPraiseEnvelopeSvg,buildGrandExplorerDiplomaSvg,playAtlasMilestoneCue,PACK75_GRAND_ATLAS_PRAISE};

})();
// ---- 76-minik-veteriner-ve-hayvan-klinigi-v2 (mini-vet-clinic-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 76: Minik Veteriner & Hayvan Bakım Kliniği UI Seti v2 (10 Art Bible SVG + Canlı Bakım Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sıcak pastel guaj dolgu, sıfır sert neon

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="76" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

const VET_SCENES_2 = [
  {
    id: 'scene_sunny_vet_clinic',
    tr: 'Güneşli Minik Veteriner Kliniği',
    en: 'Sunny Little Vet Clinic',
  },
  {
    id: 'scene_cozy_pet_corner',
    tr: 'Sıcak Pati Dinlenme Köşesi',
    en: 'Cozy Paw Rest Corner',
  },
];

const VET_PATIENTS_4 = [
  {
    id: 'pet_cat_pamuk',
    tr: 'Kedi Pamuk',
    en: 'Cotton the Kitten',
    moodNeedTr: 'Pamuk biraz üşümüş; kalbini dinleyip tüylerini tarayalım!',
    healedTr: 'Miyav! Çok rahatladım, teşekkürler minik veteriner!',
    healedEn: 'Meow! I feel so cozy now, thank you little vet!',
    coat: '#F7E7D4',
    accent: '#E07A5F',
  },
  {
    id: 'pet_dog_findik',
    tr: 'Köpek Fındık',
    en: 'Hazelnut the Puppy',
    moodNeedTr: 'Fındık parkta koşarken patisini incitmiş; yıldızlı yara bandı verelim!',
    healedTr: 'Hav hav! Patim iyileşti, kuyruğum mutlulukla sallanıyor!',
    healedEn: 'Woof! My paw feels all better, my tail is wagging!',
    coat: '#D9A773',
    accent: '#558B65',
  },
  {
    id: 'pet_bird_citir',
    tr: 'Kuş Çıtır',
    en: 'Chirp the Little Bird',
    moodNeedTr: 'Çıtır çok uzun uçmuş; ılık ikram ve yumuşak bakıma ihtiyacı var!',
    healedTr: 'Cik cik! Kanatlarım güçlendi, şimdi şarkı söyleyebilirim!',
    healedEn: 'Chirp chirp! My wings feel strong and happy again!',
    coat: '#89BED4',
    accent: '#E6B64E',
  },
  {
    id: 'pet_bunny_karamel',
    tr: 'Tavşan Karamel',
    en: 'Caramel the Bunny',
    moodNeedTr: 'Karamel’in uzun kulakları taranmak ve çıtır havuç istiyor!',
    healedTr: 'Zıp zıp! Kulaklarım yumuşacık oldu, harika bir bakımdı!',
    healedEn: 'Hop hop! My ears feel so soft, what a gentle checkup!',
    coat: '#EBC8A4',
    accent: '#9A7BB8',
  },
];

const VET_TOOLS_4 = [
  {
    id: 'tool_stethoscope',
    tr: 'Stetoskop',
    en: 'Stethoscope',
    actionTr: 'Güm-güm! Kalbi çok sağlıklı ve sakin atıyor.',
    accent: '#5B84B1',
    cue: 'heartbeat',
  },
  {
    id: 'tool_soft_brush',
    tr: 'Yumuşak Tarak',
    en: 'Soft Brush',
    actionTr: 'Fırç-fırç! Tüyleri bulut gibi yumuşacık oldu.',
    accent: '#D98A4E',
    cue: 'brush',
  },
  {
    id: 'tool_star_bandage',
    tr: 'Yıldız Yara Bandı',
    en: 'Star Bandage',
    actionTr: 'Pıt! Altın yıldızlı bant patisini sıcacık sardı.',
    accent: '#E07A5F',
    cue: 'bandage',
  },
  {
    id: 'tool_warm_treat',
    tr: 'Ilık İkram',
    en: 'Warm Treat',
    actionTr: 'Nefis! Ilık süt ve çıtır havuçla enerjisi yerine geldi.',
    accent: '#558B65',
    cue: 'treat',
  },
];

function renderVetClinicSceneSvg(sceneId = 'scene_sunny_vet_clinic', uid = 'vet76_sc') {
  const isCorner = sceneId === 'scene_cozy_pet_corner';
  const wallTop = isCorner ? '#F5E8D5' : '#FAF3E6';
  const wallBot = isCorner ? '#E8D5BA' : '#EFE2CE';
  const windowSky = isCorner ? '#D9EAF2' : '#CFE7F5';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${wallTop}"/>
      <rect y="220" width="640" height="140" fill="${wallBot}"/>
      <line x1="0" y1="220" x2="640" y2="220" stroke="${INK}" stroke-width="3"/>
      <!-- Arched sunny clinic window -->
      <path d="M70 190 V95 A65 65 0 0 1 200 95 V190 Z" fill="${windowSky}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="156" cy="84" r="20" fill="#F6D472" stroke="${INK}" stroke-width="2.5"/>
      <path d="M84 150 Q112 125 144 148 T196 144 V190 H70 V155 Z" fill="#A6C89B" stroke="${INK}" stroke-width="2.5"/>
      <line x1="135" y1="30" x2="135" y2="190" stroke="${INK}" stroke-width="3"/>
      <line x1="70" y1="125" x2="200" y2="125" stroke="${INK}" stroke-width="3"/>
      <!-- Clinic heart-paw wall plaque -->
      <rect x="260" y="44" width="124" height="72" rx="18" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <path d="M322 96 C304 82 296 72 296 64 C296 56 303 52 310 52 C316 52 320 56 322 60 C324 56 328 52 334 52 C341 52 348 56 348 64 C348 72 340 82 322 96 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="322" cy="74" r="5" fill="#FFFDF9"/>
      <!-- Wooden shelf with jars & folded towels -->
      <rect x="435" y="106" width="150" height="12" rx="6" fill="#C99A6B" stroke="${INK}" stroke-width="3"/>
      <rect x="452" y="64" width="32" height="42" rx="8" fill="#CFE7D5" stroke="${INK}" stroke-width="2.6"/>
      <rect x="458" y="54" width="20" height="10" rx="4" fill="#E6B64E" stroke="${INK}" stroke-width="2.4"/>
      <rect x="498" y="76" width="68" height="30" rx="8" fill="#F2C6B6" stroke="${INK}" stroke-width="2.6"/>
      <line x1="498" y1="91" x2="566" y2="91" stroke="${INK}" stroke-width="2.2"/>
      <!-- Examination / cozy wooden table -->
      <rect x="148" y="218" width="344" height="24" rx="10" fill="#D5A678" stroke="${INK}" stroke-width="3.5"/>
      <rect x="176" y="242" width="24" height="96" rx="8" fill="#B8875A" stroke="${INK}" stroke-width="3.2"/>
      <rect x="440" y="242" width="24" height="96" rx="8" fill="#B8875A" stroke="${INK}" stroke-width="3.2"/>
      <!-- Soft pastel cushion on table -->
      <ellipse cx="320" cy="214" rx="116" ry="20" fill="${isCorner ? '#F6D48A' : '#D9ECE2'}" stroke="${INK}" stroke-width="3.2"/>
      <!-- Potted leaf plant -->
      <path d="M540 278 H592 L584 328 H548 Z" fill="#D47E5B" stroke="${INK}" stroke-width="3"/>
      <path d="M566 278 C550 245 538 232 544 218 C556 226 566 248 566 278 Z" fill="#7AB083" stroke="${INK}" stroke-width="2.6"/>
      <path d="M566 278 C582 242 598 228 594 212 C578 224 568 248 566 278 Z" fill="#5D9669" stroke="${INK}" stroke-width="2.6"/>
      <!-- Warm woven rug -->
      <ellipse cx="320" cy="326" rx="180" ry="22" fill="#E8C69C" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="320" cy="326" rx="132" ry="12" fill="none" stroke="#C86D4A" stroke-width="2.4" stroke-dasharray="10 8"/>
    </g>
  </svg>`;
}

function renderVetPatientSvg(petId = 'pet_cat_pamuk', healed = true, uid = 'vet76_pet') {
  const pet = VET_PATIENTS_4.find((p) => p.id === petId) || VET_PATIENTS_4[0];
  const mouth = healed
    ? `<path d="M88 118 Q100 130 112 118" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`
    : `<path d="M90 124 Q100 117 110 124" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const eyes = healed
    ? `<path d="M74 96 Q81 88 88 96" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
       <path d="M112 96 Q119 88 126 96" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`
    : `<circle cx="81" cy="96" r="5" fill="${INK}"/><circle cx="119" cy="96" r="5" fill="${INK}"/>
       <circle cx="83" cy="94" r="1.7" fill="#FFFDF9"/><circle cx="121" cy="94" r="1.7" fill="#FFFDF9"/>`;

  let animalBody = '';
  if (pet.id === 'pet_cat_pamuk') {
    animalBody = `
      <path d="M58 84 L52 44 L86 64 Z" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M142 84 L148 44 L114 64 Z" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M62 76 L58 54 L78 65 Z" fill="#F2B8A6"/>
      <path d="M138 76 L142 54 L122 65 Z" fill="#F2B8A6"/>
      <ellipse cx="100" cy="148" rx="42" ry="32" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M140 154 C166 152 172 126 156 118" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M140 154 C166 152 172 126 156 118" fill="none" stroke="${pet.coat}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="42" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <polygon points="95,108 105,108 100,114" fill="#E07A5F" stroke="${INK}" stroke-width="2"/>
      <line x1="56" y1="106" x2="72" y2="108" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="58" y1="115" x2="73" y2="114" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="144" y1="106" x2="128" y2="108" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="142" y1="115" x2="127" y2="114" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `;
  } else if (pet.id === 'pet_dog_findik') {
    animalBody = `
      <ellipse cx="56" cy="98" rx="16" ry="30" transform="rotate(14 56 98)" fill="#A87449" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="144" cy="98" rx="16" ry="30" transform="rotate(-14 144 98)" fill="#A87449" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="148" rx="44" ry="32" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="98" r="42" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="114" rx="22" ry="15" fill="#F8E7D2" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="100" cy="107" rx="7" ry="5" fill="${INK}"/>
    `;
  } else if (pet.id === 'pet_bird_citir') {
    animalBody = `
      <path d="M94 56 Q102 36 112 52 Q118 40 122 58" fill="#E6B64E" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="100" cy="118" rx="48" ry="50" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="134" rx="30" ry="26" fill="#F8EEDB"/>
      <path d="M52 114 C36 124 38 148 58 144" fill="#6AA5BD" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M148 114 C164 124 162 148 142 144" fill="#6AA5BD" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="92,108 108,108 100,120" fill="#E69D45" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="88" y1="168" x2="88" y2="182" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="112" y1="168" x2="112" y2="182" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    `;
  } else {
    animalBody = `
      <ellipse cx="78" cy="48" rx="13" ry="34" transform="rotate(-10 78 48)" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="122" cy="48" rx="13" ry="34" transform="rotate(10 122 48)" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="78" cy="50" rx="6" ry="22" transform="rotate(-10 78 50)" fill="#F3C2B4"/>
      <ellipse cx="122" cy="50" rx="6" ry="22" transform="rotate(10 122 50)" fill="#F3C2B4"/>
      <ellipse cx="100" cy="148" rx="42" ry="30" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="102" r="40" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="110" rx="5.5" ry="4" fill="#E07A5F" stroke="${INK}" stroke-width="2"/>
    `;
  }

  const hearts = healed
    ? `<path d="M158 58 C151 52 147 47 147 43 C147 39 150 37 153 37 C155 37 157 39 158 41 C159 39 161 37 163 37 C166 37 169 39 169 43 C169 47 165 52 158 58 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2"/>
       <circle cx="44" cy="64" r="5" fill="#F2C864" stroke="${INK}" stroke-width="2"/>`
    : `<rect x="116" y="136" width="26" height="11" rx="5" transform="rotate(-18 129 141)" fill="#F5D98E" stroke="${INK}" stroke-width="2.2"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${pet.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="104" r="82" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="104" r="72" fill="${pet.accent}" opacity="0.13"/>
      ${animalBody}
      ${eyes}
      <circle cx="72" cy="110" r="6" fill="#F0A393" opacity="0.55"/>
      <circle cx="128" cy="110" r="6" fill="#F0A393" opacity="0.55"/>
      ${pet.id === 'pet_bird_citir' ? '' : mouth}
      ${hearts}
    </g>
  </svg>`;
}

function renderVetToolSvg(toolId = 'tool_stethoscope', uid = 'vet76_tool') {
  const tool = VET_TOOLS_4.find((t) => t.id === toolId) || VET_TOOLS_4[0];
  let glyph = '';
  if (tool.id === 'tool_stethoscope') {
    glyph = `
      <path d="M56 54 V92 A34 34 0 0 0 124 92 V54" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M56 54 V92 A34 34 0 0 0 124 92 V54" fill="none" stroke="#6B98C7" stroke-width="3" stroke-linecap="round"/>
      <circle cx="56" cy="52" r="7" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
      <circle cx="124" cy="52" r="7" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
      <path d="M90 126 V142 C90 156 128 158 136 140" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="140" cy="134" r="18" fill="#E6B64E" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="140" cy="134" r="9" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
    `;
  } else if (tool.id === 'tool_soft_brush') {
    glyph = `
      <rect x="88" y="106" width="24" height="58" rx="11" fill="#D59E6A" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="100" cy="76" rx="38" ry="30" fill="#E07A5F" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="76" rx="26" ry="19" fill="#F8E7D2" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="88" cy="72" r="3" fill="${INK}"/><circle cx="100" cy="68" r="3" fill="${INK}"/><circle cx="112" cy="72" r="3" fill="${INK}"/>
      <circle cx="92" cy="82" r="3" fill="${INK}"/><circle cx="108" cy="82" r="3" fill="${INK}"/>
    `;
  } else if (tool.id === 'tool_star_bandage') {
    glyph = `
      <rect x="38" y="76" width="124" height="48" rx="24" transform="rotate(-18 100 100)" fill="#F3C79B" stroke="${INK}" stroke-width="3.4"/>
      <rect x="76" y="79" width="48" height="42" rx="8" transform="rotate(-18 100 100)" fill="#FFFDF9" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="100,84 104,94 115,94 106,101 109,112 100,105 91,112 94,101 85,94 96,94" fill="#E6B64E" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else {
    glyph = `
      <path d="M52 114 H148 L138 152 H62 Z" fill="#81B29A" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="114" rx="48" ry="12" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <path d="M74 96 L124 78 L116 112 Z" fill="#E68A47" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M124 78 C134 64 148 64 146 76 C138 80 132 82 124 78 Z" fill="#5D9669" stroke="${INK}" stroke-width="2.6"/>
      <path d="M84 62 Q88 52 84 44" fill="none" stroke="#C86D4A" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M100 58 Q104 48 100 40" fill="none" stroke="#C86D4A" stroke-width="2.6" stroke-linecap="round"/>
    `;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${tool.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="14" y="14" width="172" height="172" rx="34" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="66" fill="${tool.accent}" opacity="0.12"/>
      ${glyph}
    </g>
  </svg>`;
}

function renderVetCareStageSvg(petId = 'pet_cat_pamuk', careSteps = 0, uid = 'vet76_stage') {
  const healed = careSteps >= 3;
  const baseScene = renderVetClinicSceneSvg('scene_sunny_vet_clinic', `${uid}_bg`);
  const petSvg = renderVetPatientSvg(petId, healed, `${uid}_pet`);
  const innerPet = petSvg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const progressStars = [0, 1, 2]
    .map((idx) => {
      const filled = idx < careSteps;
      const cx = 278 + idx * 42;
      return `<polygon points="${cx},132 ${cx + 5},144 ${cx + 18},144 ${cx + 8},152 ${cx + 12},164 ${cx},156 ${cx - 12},164 ${cx - 8},152 ${cx - 18},144 ${cx - 5},144" fill="${filled ? '#F2C864' : '#EDE4D6'}" stroke="${INK}" stroke-width="2.4"/>`;
    })
    .join('');

  return baseScene.replace(
    '</svg>',
    `<g transform="translate(232, 124) scale(0.88)">${innerPet}</g>
     <g>${progressStars}</g>
    </svg>`,
  );
}

function playVetClinicCue(kind = 'heartbeat') {
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'heartbeat'
        ? [
            { f: 164.81, t: 0, d: 0.14 },
            { f: 196.0, t: 0.18, d: 0.16 },
          ]
        : kind === 'healed'
          ? [
              { f: 523.25, t: 0, d: 0.18 },
              { f: 659.25, t: 0.14, d: 0.18 },
              { f: 783.99, t: 0.28, d: 0.28 },
              { f: 1046.5, t: 0.44, d: 0.36 },
            ]
          : [
              { f: 440.0, t: 0, d: 0.16 },
              { f: 587.33, t: 0.13, d: 0.22 },
            ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'heartbeat' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.04);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // AudioContext blocked or unavailable
  }
}

if(typeof window!=='undefined')window.BDS_PACK76={VET_SCENES_2,VET_PATIENTS_4,VET_TOOLS_4,renderVetClinicSceneSvg,renderVetPatientSvg,renderVetToolSvg,renderVetCareStageSvg,playVetClinicCue};

})();
// ---- 77-yildiz-gozlemevi-ve-takimyildizlari-v2 (star-observatory-constellations-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 77: Yıldız Gözlemevi & Gece Takımyıldızları UI Seti v2 (10 Art Bible SVG + Yıldız Birleştirme Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sakin gece kadife tonları & altın yıldızlar

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.76" numOctaves="2" seed="77" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.04 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

const OBSERVATORY_SCENES_2 = [
  {
    id: 'scene_brass_telescope_dome',
    tr: 'Pirinç Teleskop Kubbesi',
    en: 'Brass Telescope Dome',
  },
  {
    id: 'scene_velvet_star_meadow',
    tr: 'Kadife Yıldız Çayırı',
    en: 'Velvet Star Meadow',
  },
];

const CONSTELLATIONS_4 = [
  {
    id: 'const_bear',
    tr: 'Büyük Ayı',
    en: 'Great Bear',
    storyTr: 'Dört altın yıldız birleşti; dost ayı gökyüzünde bize el sallıyor!',
    storyEn: 'Four golden stars connect; the friendly bear waves from the sky!',
    accent: '#E6B64E',
    points: [
      { x: 170, y: 126 },
      { x: 245, y: 94 },
      { x: 325, y: 112 },
      { x: 392, y: 80 },
    ],
  },
  {
    id: 'const_whale',
    tr: 'Mavi Balina',
    en: 'Sky Whale',
    storyTr: 'Yıldızlı Mavi Balina bulut denizinde huzurla yüzüyor!',
    storyEn: 'The starry blue whale swims gently across the cloud sea!',
    accent: '#73AECF',
    points: [
      { x: 158, y: 144 },
      { x: 236, y: 96 },
      { x: 328, y: 102 },
      { x: 406, y: 146 },
    ],
  },
  {
    id: 'const_rocket',
    tr: 'Yıldız Roketi',
    en: 'Star Rocket',
    storyTr: 'Üç, iki, bir! Yıldız Roketi ay ışığına doğru süzülüyor!',
    storyEn: 'Three, two, one! The Star Rocket glides toward the moonlight!',
    accent: '#E07A5F',
    points: [
      { x: 200, y: 162 },
      { x: 266, y: 112 },
      { x: 332, y: 74 },
      { x: 374, y: 138 },
    ],
  },
  {
    id: 'const_kite',
    tr: 'Uçan Uçurtma',
    en: 'Night Kite',
    storyTr: 'Işıltılı uçurtma gece rüzgârında tatlı tatlı dans ediyor!',
    storyEn: 'The glowing kite dances gently in the evening breeze!',
    accent: '#9A84C6',
    points: [
      { x: 280, y: 66 },
      { x: 356, y: 114 },
      { x: 280, y: 168 },
      { x: 204, y: 114 },
    ],
  },
];

const MOON_PHASES_4 = [
  {
    id: 'moon_crescent',
    tr: 'Hilal Ay',
    en: 'Crescent Moon',
    factTr: 'İncecik gülümseyen bir ay dilimi!',
  },
  {
    id: 'moon_half',
    tr: 'Yarım Ay',
    en: 'Half Moon',
    factTr: 'Gökyüzünde tam yarısı aydınlanan parlak ay!',
  },
  {
    id: 'moon_full',
    tr: 'Dolunay',
    en: 'Full Moon',
    factTr: 'Yusyuvarlak altın bir fener gibi parlayan dolunay!',
  },
  {
    id: 'moon_new',
    tr: 'Yeni Ay',
    en: 'New Moon',
    factTr: 'Ay dinlenirken yıldızlar daha da parlak görünür!',
  },
];

function renderObservatorySceneSvg(sceneId = 'scene_brass_telescope_dome', uid = 'obs77_sc') {
  const isMeadow = sceneId === 'scene_velvet_star_meadow';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${isMeadow ? '#26294B' : '#222444'}"/>
      <!-- Soft nebula glow -->
      <ellipse cx="320" cy="128" rx="220" ry="94" fill="#3D4178" opacity="0.45"/>
      <!-- Twinkling background stars -->
      <circle cx="88" cy="54" r="3" fill="#F8E39A"/><circle cx="152" cy="84" r="2.2" fill="#FFFDF9"/>
      <circle cx="496" cy="64" r="3.4" fill="#F8E39A"/><circle cx="564" cy="112" r="2.5" fill="#FFFDF9"/>
      <circle cx="118" cy="166" r="2.4" fill="#F8E39A"/><circle cx="448" cy="144" r="2.4" fill="#FFFDF9"/>
      <!-- Rolling midnight hills -->
      <path d="M0 282 Q160 232 330 278 T640 264 V360 H0 Z" fill="#323862" stroke="${INK}" stroke-width="3"/>
      <path d="M0 306 Q200 268 410 308 T640 292 V360 H0 Z" fill="#2A3054" stroke="${INK}" stroke-width="3"/>
      ${
        isMeadow
          ? `<!-- Cozy blanket & lantern on meadow -->
             <ellipse cx="320" cy="318" rx="140" ry="26" fill="#C86D4A" stroke="${INK}" stroke-width="3.2"/>
             <ellipse cx="320" cy="318" rx="108" ry="15" fill="#F5E1C0" stroke="${INK}" stroke-width="2.2"/>
             <rect x="466" y="254" width="32" height="44" rx="10" fill="#F6D472" stroke="${INK}" stroke-width="3"/>
             <path d="M472 254 Q482 238 492 254" fill="none" stroke="${INK}" stroke-width="3"/>`
          : `<!-- Brass telescope silhouette on left -->
             <rect x="64" y="230" width="96" height="24" rx="10" transform="rotate(-26 112 242)" fill="#D9A756" stroke="${INK}" stroke-width="3.2"/>
             <rect x="144" y="210" width="22" height="32" rx="6" transform="rotate(-26 155 226)" fill="#F3D07E" stroke="${INK}" stroke-width="3"/>
             <line x1="112" y1="256" x2="88" y2="334" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
             <line x1="112" y1="256" x2="136" y2="334" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
             <line x1="112" y1="256" x2="112" y2="334" stroke="#B88744" stroke-width="4" stroke-linecap="round"/>`
      }
      <!-- Crescent moon perched at top right -->
      <path d="M542 54 A28 28 0 1 0 568 94 A22 22 0 1 1 542 54 Z" fill="#F6D884" stroke="${INK}" stroke-width="2.8"/>
    </g>
  </svg>`;
}

function renderConstellationCardSvg(constId = 'const_bear', uid = 'obs77_con') {
  const c = CONSTELLATIONS_4.find((item) => item.id === constId) || CONSTELLATIONS_4[0];
  const scaled = c.points.map((p) => ({
    x: Math.round(((p.x - 130) / 310) * 140 + 30),
    y: Math.round(((p.y - 50) / 140) * 100 + 50),
  }));
  const poly = scaled.map((p) => `${p.x},${p.y}`).join(' ');
  const stars = scaled
    .map(
      (p) =>
        `<circle cx="${p.x}" cy="${p.y}" r="8" fill="#F8DD82" stroke="${INK}" stroke-width="2.4"/><circle cx="${p.x}" cy="${p.y}" r="3" fill="#FFFDF9"/>`,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${c.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="14" y="14" width="172" height="172" rx="34" fill="#282B52" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="68" fill="${c.accent}" opacity="0.14"/>
      <polyline points="${poly}" fill="none" stroke="${c.accent}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5"/>
      ${stars}
    </g>
  </svg>`;
}

function renderMoonPhaseSvg(phaseId = 'moon_crescent', uid = 'obs77_moon') {
  const phase = MOON_PHASES_4.find((m) => m.id === phaseId) || MOON_PHASES_4[0];
  let moonArt = '';
  if (phase.id === 'moon_crescent') {
    moonArt = `<path d="M108 46 A54 54 0 1 0 144 134 A42 42 0 1 1 108 46 Z" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>`;
  } else if (phase.id === 'moon_half') {
    moonArt = `<circle cx="100" cy="100" r="52" fill="#3B3F6E" stroke="${INK}" stroke-width="3.2"/>
               <path d="M100 48 A52 52 0 0 0 100 152 Z" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>`;
  } else if (phase.id === 'moon_full') {
    moonArt = `<circle cx="100" cy="100" r="52" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>
               <circle cx="82" cy="86" r="9" fill="#E6C265"/><circle cx="118" cy="112" r="12" fill="#E6C265"/>
               <circle cx="112" cy="78" r="6" fill="#E6C265"/>`;
  } else {
    moonArt = `<circle cx="100" cy="100" r="52" fill="#353963" stroke="#F6D884" stroke-width="3.2" stroke-dasharray="7 6"/>
               <circle cx="62" cy="58" r="4" fill="#F8E39A"/><circle cx="144" cy="68" r="4.5" fill="#F8E39A"/>
               <circle cx="136" cy="142" r="3.5" fill="#FFFDF9"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${phase.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#25284B" stroke="${INK}" stroke-width="3.2"/>
      ${moonArt}
    </g>
  </svg>`;
}

function renderInteractiveSkyCanvasSvg(
  constId = 'const_bear',
  connectedCount = 0,
  moonPhaseId = 'moon_crescent',
  uid = 'obs77_live',
) {
  const c = CONSTELLATIONS_4.find((item) => item.id === constId) || CONSTELLATIONS_4[0];
  const base = renderObservatorySceneSvg('scene_brass_telescope_dome', `${uid}_bg`);
  const activePts = c.points.slice(0, Math.max(0, Math.min(4, connectedCount)));
  const lines =
    activePts.length >= 2
      ? `<polyline points="${activePts.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="${c.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
      : '';
  const closedHalo =
    connectedCount >= 4
      ? `<polygon points="${c.points.map((p) => `${p.x},${p.y}`).join(' ')}" fill="${c.accent}" opacity="0.22" stroke="${c.accent}" stroke-width="3" stroke-dasharray="8 6"/>`
      : '';
  const stars = c.points
    .map((p, idx) => {
      const lit = idx < connectedCount;
      return `<g>
        ${lit ? `<circle cx="${p.x}" cy="${p.y}" r="18" fill="${c.accent}" opacity="0.28"/>` : ''}
        <circle cx="${p.x}" cy="${p.y}" r="${lit ? 11 : 8}" fill="${lit ? '#F8DE7E' : '#8C92BD'}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#FFFDF9"/>
      </g>`;
    })
    .join('');

  const moonMini = renderMoonPhaseSvg(moonPhaseId, `${uid}_m`)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');

  return base.replace(
    '</svg>',
    `${closedHalo}${lines}${stars}
     <g transform="translate(500, 20) scale(0.46)">${moonMini}</g>
    </svg>`,
  );
}

function playObservatoryCue(kind = 'star', stepIdx = 0) {
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0];
    const notes =
      kind === 'complete'
        ? [
            { f: 523.25, t: 0, d: 0.24 },
            { f: 659.25, t: 0.14, d: 0.24 },
            { f: 783.99, t: 0.28, d: 0.28 },
            { f: 1046.5, t: 0.44, d: 0.45 },
          ]
        : kind === 'moon'
          ? [
              { f: 392.0, t: 0, d: 0.28 },
              { f: 493.88, t: 0.16, d: 0.32 },
            ]
          : [{ f: pentatonic[stepIdx % pentatonic.length], t: 0, d: 0.28 }];
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.05);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // AudioContext blocked or unavailable
  }
}

if(typeof window!=='undefined')window.BDS_PACK77={OBSERVATORY_SCENES_2,CONSTELLATIONS_4,MOON_PHASES_4,renderObservatorySceneSvg,renderConstellationCardSvg,renderMoonPhaseSvg,renderInteractiveSkyCanvasSvg,playObservatoryCue};

})();
// ---- 78-sicak-hava-balonu-ve-bulut-postanesi-v2 (balloon-cloud-post-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 78: Sıcak Hava Balonu & Bulut Postanesi UI Seti v2 (10 Art Bible SVG + Canlı Uçuş Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, pastel gökyüzü guaj paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="78" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

const BALLOON_SCENES_2 = [
  {
    id: 'scene_pastel_cloud_harbor',
    tr: 'Pastel Bulut Limanı',
    en: 'Pastel Cloud Harbor',
  },
  {
    id: 'scene_sunset_balloon_sky',
    tr: 'Gün Batımı Balon Gökyüzü',
    en: 'Sunset Balloon Sky',
  },
];

const BALLOON_STYLES_4 = [
  {
    id: 'balloon_coral_stripe',
    tr: 'Mercan Çizgili',
    en: 'Coral Stripe',
    primary: '#E07A5F',
    secondary: '#F7E7CE',
  },
  {
    id: 'balloon_mint_star',
    tr: 'Nane Yıldızlı',
    en: 'Mint Star',
    primary: '#7AB08B',
    secondary: '#F6D884',
  },
  {
    id: 'balloon_honey_sun',
    tr: 'Bal Güneşli',
    en: 'Honey Sun',
    primary: '#E6B64E',
    secondary: '#F5DFC2',
  },
  {
    id: 'balloon_lavender_cloud',
    tr: 'Lavanta Bulutlu',
    en: 'Lavender Cloud',
    primary: '#9882BE',
    secondary: '#EFE7F8',
  },
];

const CLOUD_ISLANDS_4 = [
  {
    id: 'island_pipo_pine',
    tr: 'Pipo’nun Çam Tepesi',
    en: 'Pipo’s Pine Cloud',
    friendTr: 'Kirpi Pipo',
    letterTr: 'Sevgili Pipo, orman kadar kocaman sevgiler!',
    letterEn: 'Dear Pipo, sending pine-forest hugs to you!',
    stampTitleTr: 'Çam Kozalağı Pulu',
    accent: '#558B65',
  },
  {
    id: 'island_lulu_lantern',
    tr: 'Lulu’nun Fener Kulesi',
    en: 'Lulu’s Lantern Cloud',
    friendTr: 'Baykuş Lulu',
    letterTr: 'Sevgili Lulu, bu akşam masalın yıldız gibi parlasın!',
    letterEn: 'Dear Lulu, may tonight’s story shine like a star!',
    stampTitleTr: 'Altın Fener Pulu',
    accent: '#D98A4E',
  },
  {
    id: 'island_toto_pond',
    tr: 'Toto’nun Gölet Adası',
    en: 'Toto’s Pond Cloud',
    friendTr: 'Kaplumbağa Toto',
    letterTr: 'Sevgili Toto, sakin adımlarla harika bir gün olsun!',
    letterEn: 'Dear Toto, wishing you a calm and sunny day!',
    stampTitleTr: 'Nilüfer Çiçeği Pulu',
    accent: '#5B8BB1',
  },
  {
    id: 'island_bobo_rainbow',
    tr: 'Umi’nin Gökkuşağı Çayırı',
    en: 'Umi’s Rainbow Meadow',
    friendTr: 'Ressam Umi',
    letterTr: 'Sevgili Umi, tüm renklerinle gülümsemeye devam et!',
    letterEn: 'Dear Umi, keep painting the world with joy!',
    stampTitleTr: 'Gökkuşağı Mektup Pulu',
    accent: '#C86D4A',
  },
];

function renderBalloonSceneSvg(sceneId = 'scene_pastel_cloud_harbor', uid = 'bal78_sc') {
  const isSunset = sceneId === 'scene_sunset_balloon_sky';
  const skyTop = isSunset ? '#F3CFA6' : '#CFE6F4';
  const skyBot = isSunset ? '#F9E6CD' : '#EEF5F9';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${skyTop}"/>
      <rect y="180" width="640" height="180" fill="${skyBot}"/>
      <!-- Warm sun -->
      <circle cx="546" cy="76" r="34" fill="${isSunset ? '#E89B5B' : '#F6D884'}" stroke="${INK}" stroke-width="3"/>
      <!-- Soft pastel rainbow arc -->
      <path d="M96 250 A224 190 0 0 1 544 250" fill="none" stroke="#E07A5F" stroke-width="8" opacity="0.35"/>
      <path d="M108 250 A212 178 0 0 1 532 250" fill="none" stroke="#E6B64E" stroke-width="8" opacity="0.38"/>
      <path d="M120 250 A200 166 0 0 1 520 250" fill="none" stroke="#81B29A" stroke-width="8" opacity="0.38"/>
      <!-- Fluffy cloud islands -->
      <path d="M40 278 Q62 246 102 254 Q134 226 178 248 Q214 248 220 278 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <path d="M394 282 Q420 242 468 250 Q506 218 554 246 Q594 248 604 282 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <!-- Wooden cloud postbox on right cloud -->
      <rect x="498" y="218" width="12" height="44" rx="4" fill="#B8875A" stroke="${INK}" stroke-width="2.6"/>
      <rect x="478" y="192" width="52" height="32" rx="10" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      <line x1="488" y1="206" x2="518" y2="206" stroke="#FFFDF9" stroke-width="3.4" stroke-linecap="round"/>
      <!-- Tiny distant cloud birds -->
      <path d="M236 92 Q244 82 252 92 Q260 82 268 92" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M372 118 Q378 110 384 118 Q390 110 396 118" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Bottom rolling cloud deck -->
      <path d="M0 322 Q90 292 180 318 T380 314 T580 318 L640 308 V360 H0 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
    </g>
  </svg>`;
}

function renderBalloonStyleSvg(balloonId = 'balloon_coral_stripe', uid = 'bal78_b') {
  const b = BALLOON_STYLES_4.find((item) => item.id === balloonId) || BALLOON_STYLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${b.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <!-- Envelope ropes -->
      <line x1="84" y1="128" x2="86" y2="148" stroke="${INK}" stroke-width="2.8"/>
      <line x1="116" y1="128" x2="114" y2="148" stroke="${INK}" stroke-width="2.8"/>
      <!-- Wicker basket -->
      <rect x="80" y="146" width="40" height="24" rx="7" fill="#C99663" stroke="${INK}" stroke-width="3.2"/>
      <line x1="80" y1="158" x2="120" y2="158" stroke="${INK}" stroke-width="2.2"/>
      <!-- Balloon canopy -->
      <path d="M100 32 C62 32 48 64 56 96 C62 114 78 126 84 132 H116 C122 126 138 114 144 96 C152 64 138 32 100 32 Z" fill="${b.primary}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <!-- Center decorative stripe -->
      <path d="M100 32 C84 44 80 86 90 132 H110 C120 86 116 44 100 32 Z" fill="${b.secondary}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="100" cy="78" r="10" fill="${b.primary}" stroke="${INK}" stroke-width="2.2"/>
    </g>
  </svg>`;
}

function renderCloudStampSvg(islandId = 'island_pipo_pine', uid = 'bal78_st') {
  const isl = CLOUD_ISLANDS_4.find((item) => item.id === islandId) || CLOUD_ISLANDS_4[0];
  let icon = '';
  if (isl.id === 'island_pipo_pine') {
    icon = `<polygon points="100,48 70,110 130,110" fill="#558B65" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="100,72 64,132 136,132" fill="#6AA579" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <rect x="92" y="132" width="16" height="20" rx="4" fill="#A87449" stroke="${INK}" stroke-width="2.8"/>`;
  } else if (isl.id === 'island_lulu_lantern') {
    icon = `<rect x="74" y="70" width="52" height="68" rx="16" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>
            <rect x="82" y="54" width="36" height="16" rx="6" fill="#D98A4E" stroke="${INK}" stroke-width="3"/>
            <circle cx="100" cy="104" r="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>`;
  } else if (isl.id === 'island_toto_pond') {
    icon = `<ellipse cx="100" cy="126" rx="48" ry="20" fill="#73AECF" stroke="${INK}" stroke-width="3"/>
            <path d="M100 72 C84 94 78 112 100 120 C122 112 116 94 100 72 Z" fill="#F2B8A6" stroke="${INK}" stroke-width="2.8"/>
            <path d="M72 96 C78 114 90 120 100 120 C90 104 82 96 72 96 Z" fill="#E89A88" stroke="${INK}" stroke-width="2.6"/>
            <path d="M128 96 C122 114 110 120 100 120 C110 104 118 96 128 96 Z" fill="#E89A88" stroke="${INK}" stroke-width="2.6"/>`;
  } else {
    icon = `<path d="M58 124 A42 42 0 0 1 142 124" fill="none" stroke="#E07A5F" stroke-width="9" stroke-linecap="round"/>
            <path d="M70 124 A30 30 0 0 1 130 124" fill="none" stroke="#E6B64E" stroke-width="8" stroke-linecap="round"/>
            <path d="M82 124 A18 18 0 0 1 118 124" fill="none" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>
            <rect x="78" y="120" width="44" height="28" rx="6" fill="#FFFDF9" stroke="${INK}" stroke-width="2.8"/>
            <polyline points="78,122 100,136 122,122" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${isl.stampTitleTr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="20" y="20" width="160" height="160" rx="22" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2" stroke-dasharray="10 6"/>
      <rect x="32" y="32" width="136" height="136" rx="16" fill="${isl.accent}" opacity="0.14" stroke="${INK}" stroke-width="2.2"/>
      ${icon}
    </g>
  </svg>`;
}

function renderBalloonDeliveryStageSvg(
  balloonId = 'balloon_coral_stripe',
  delivered = false,
  uid = 'bal78_live',
) {
  const base = renderBalloonSceneSvg('scene_pastel_cloud_harbor', `${uid}_bg`);
  const balloonInner = renderBalloonStyleSvg(balloonId, `${uid}_bl`)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
  const bx = delivered ? 324 : 112;
  const by = delivered ? 56 : 92;
  const envelopeSpark = delivered
    ? `<g transform="translate(476, 152)">
         <rect x="0" y="0" width="50" height="32" rx="7" fill="#FFF7E2" stroke="${INK}" stroke-width="2.8"/>
         <polyline points="2,4 25,20 48,4" fill="none" stroke="${INK}" stroke-width="2.6"/>
         <circle cx="25" cy="18" r="5" fill="#E07A5F"/>
       </g>`
    : '';
  return base.replace(
    '</svg>',
    `<g transform="translate(${bx}, ${by}) scale(0.84)">${balloonInner}</g>
     ${envelopeSpark}
    </svg>`,
  );
}

function playBalloonPostCue(kind = 'fly') {
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'deliver'
        ? [
            { f: 587.33, t: 0, d: 0.18 },
            { f: 739.99, t: 0.14, d: 0.18 },
            { f: 880.0, t: 0.28, d: 0.24 },
            { f: 1174.66, t: 0.44, d: 0.36 },
          ]
        : [
            { f: 440.0, t: 0, d: 0.2 },
            { f: 554.37, t: 0.14, d: 0.24 },
          ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.05);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // AudioContext blocked or unavailable
  }
}

if(typeof window!=='undefined')window.BDS_PACK78={BALLOON_SCENES_2,BALLOON_STYLES_4,CLOUD_ISLANDS_4,renderBalloonSceneSvg,renderBalloonStyleSvg,renderCloudStampSvg,renderBalloonDeliveryStageSvg,playBalloonPostCue};

})();
// ---- 79-golge-tiyatrosu-ve-el-feneri-v2 (shadow-lantern-theater-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const SHADOW_SCENES_2 = [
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

const SHADOW_FIGURES_4 = [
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

const LANTERN_FILTERS_4 = [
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

function renderShadowSceneSvg(sceneId = 'scene_amber_shadow_screen', uid = 'shd79_sc') {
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

function renderShadowFigureSvg(figureId = 'fig_hopping_bunny', uid = 'shd79_fig') {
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

function renderLanternFilterSvg(filterId = 'lamp_warm_amber', uid = 'shd79_lamp') {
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

function renderLiveShadowStageSvg(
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

function playShadowTheaterCue(kind = 'play') {
  try {
    const AudioCtx = __bdsSes();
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
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // AudioContext unavailable
  }
}

if(typeof window!=='undefined')window.BDS_PACK79={SHADOW_SCENES_2,SHADOW_FIGURES_4,LANTERN_FILTERS_4,renderShadowSceneSvg,renderShadowFigureSvg,renderLanternFilterSvg,renderLiveShadowStageSvg,playShadowTheaterCue};

})();
// ---- 80-minik-denizalti-ve-mercan-muzesi-v2 (mini-submarine-coral-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 80: Minik Denizaltı & Mercan Müzesi UI Seti v2 (10 Art Bible SVG + Canlı Lomboz Dalış Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sakin lagün ve mercan pastel guaj paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="80" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

const SUB_SCENES_2 = [
  {
    id: 'scene_coral_porthole_sub',
    tr: 'Sarı Denizaltı Mercan Bahçesi',
    en: 'Yellow Submarine Coral Garden',
  },
  {
    id: 'scene_glowing_deep_lagoon',
    tr: 'Işıltılı Derin Lagün',
    en: 'Glowing Deep Lagoon',
  },
];

const OCEAN_WONDERS_4 = [
  {
    id: 'sea_glowing_jelly',
    tr: 'Işıltılı Denizanası',
    en: 'Glowing Jellyfish',
    depthId: 'depth_twilight_glow',
    factTr: 'Işıltılı denizanası derin sularda yumuşak bir fener gibi parlar!',
    factEn: 'The glowing jellyfish floats like a soft lantern in the deep sea!',
    accent: '#9B82C4',
  },
  {
    id: 'sea_smiling_seahorse',
    tr: 'Gülümseyen Denizatı',
    en: 'Smiling Seahorse',
    depthId: 'depth_coral_garden',
    factTr: 'Minik denizatı kıvrık kuyruğuyla mercan dallarına nazikçe tutunur!',
    factEn: 'The tiny seahorse curls its tail gently around coral branches!',
    accent: '#E08B5A',
  },
  {
    id: 'sea_pearl_clam',
    tr: 'İncili İstiridye',
    en: 'Pearl Clam',
    depthId: 'depth_coral_garden',
    factTr: 'İstiridye kabuğunun içinde ay ışığı gibi parlak bir inci saklar!',
    factEn: 'Inside the seashell rests a shiny pearl glowing like moonlight!',
    accent: '#D9A756',
  },
  {
    id: 'sea_gentle_turtle',
    tr: 'Dost Deniz Kaplumbağası',
    en: 'Gentle Sea Turtle',
    depthId: 'depth_sunny_surface',
    factTr: 'Deniz kaplumbağası güneşli dalgalarda sakin sakin yüzer!',
    factEn: 'The friendly sea turtle swims calmly through sunny ocean waves!',
    accent: '#558B65',
  },
];

const SUB_DEPTHS_4 = [
  {
    id: 'depth_sunny_surface',
    tr: 'Güneşli Yüzey',
    en: 'Sunny Surface',
    waterTop: '#8BC4DC',
    waterBot: '#68AAC8',
  },
  {
    id: 'depth_coral_garden',
    tr: 'Mercan Bahçesi',
    en: 'Coral Garden',
    waterTop: '#5E9EBD',
    waterBot: '#467FA0',
  },
  {
    id: 'depth_twilight_glow',
    tr: 'Işıltılı Derinlik',
    en: 'Glowing Deep',
    waterTop: '#3B5F88',
    waterBot: '#294266',
  },
  {
    id: 'depth_museum_log',
    tr: 'Mercan Müzesi',
    en: 'Coral Museum',
    waterTop: '#6BA7BE',
    waterBot: '#4D869E',
  },
];

function renderSubmarineSceneSvg(sceneId = 'scene_coral_porthole_sub', uid = 'sub80_sc') {
  const isDeep = sceneId === 'scene_glowing_deep_lagoon';
  const top = isDeep ? '#3B5F88' : '#7DBBD6';
  const bot = isDeep ? '#284163' : '#5394B5';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${top}"/>
      <rect y="180" width="640" height="180" fill="${bot}"/>
      <!-- Soft bubbles -->
      <circle cx="118" cy="96" r="10" fill="#FFFDF9" opacity="0.45" stroke="${INK}" stroke-width="2"/>
      <circle cx="140" cy="70" r="6" fill="#FFFDF9" opacity="0.55" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="516" cy="88" r="11" fill="#FFFDF9" opacity="0.45" stroke="${INK}" stroke-width="2"/>
      <!-- Sandy sea floor & gentle corals -->
      <path d="M0 296 Q170 264 340 296 T640 282 V360 H0 Z" fill="#E8CFA7" stroke="${INK}" stroke-width="3.2"/>
      <path d="M72 296 C64 258 46 244 54 226 C66 234 74 252 78 272 C84 246 98 232 108 242 C100 260 92 276 92 296 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2.8"/>
      <path d="M530 294 C520 256 508 236 520 222 C532 234 538 254 540 272 C550 244 568 234 574 246 C564 264 556 278 556 294 Z" fill="#7AB08B" stroke="${INK}" stroke-width="2.8"/>
      <!-- Cute yellow wooden-porthole submarine -->
      <rect x="260" y="102" width="44" height="36" rx="12" fill="#E6B64E" stroke="${INK}" stroke-width="3.2"/>
      <path d="M282 102 V80 H304" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="290" cy="176" rx="116" ry="54" fill="#F2C864" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="250" cy="176" r="22" fill="#CFE7F5" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="316" cy="176" r="22" fill="#CFE7F5" stroke="${INK}" stroke-width="3.2"/>
      <rect x="156" y="160" width="20" height="32" rx="8" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      <!-- Warm headlamp cone -->
      <polygon points="404,168 560,118 560,234" fill="#FCE7A2" opacity="${isDeep ? '0.45' : '0.28'}"/>
    </g>
  </svg>`;
}

function renderOceanWonderSvg(wonderId = 'sea_glowing_jelly', uid = 'sub80_w') {
  const w = OCEAN_WONDERS_4.find((item) => item.id === wonderId) || OCEAN_WONDERS_4[0];
  let body = '';
  if (w.id === 'sea_glowing_jelly') {
    body = `
      <path d="M58 104 A42 40 0 0 1 142 104 Z" fill="#C5B0E6" stroke="${INK}" stroke-width="3.4"/>
      <path d="M72 104 Q66 132 74 156" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M92 104 Q98 134 90 162" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M110 104 Q104 134 112 162" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M128 104 Q134 130 126 156" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="86" cy="86" r="4" fill="${INK}"/><circle cx="114" cy="86" r="4" fill="${INK}"/>
      <path d="M94 94 Q100 100 106 94" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    `;
  } else if (w.id === 'sea_smiling_seahorse') {
    body = `
      <path d="M108 54 C84 54 74 74 84 96 C92 114 114 122 108 146 C104 162 84 164 82 150 C80 140 92 138 94 146" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
      <path d="M108 54 C84 54 74 74 84 96 C92 114 114 122 108 146 C104 162 84 164 82 150 C80 140 92 138 94 146" fill="none" stroke="#E89C68" stroke-width="12" stroke-linecap="round"/>
      <circle cx="102" cy="72" r="18" fill="#E89C68" stroke="${INK}" stroke-width="3.2"/>
      <rect x="114" y="70" width="22" height="10" rx="5" fill="#E89C68" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="104" cy="68" r="3.5" fill="${INK}"/>
    `;
  } else if (w.id === 'sea_pearl_clam') {
    body = `
      <path d="M46 116 C54 68 146 68 154 116 Z" fill="#F2C8B6" stroke="${INK}" stroke-width="3.4"/>
      <path d="M46 116 C56 152 144 152 154 116 Z" fill="#E6B29E" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="112" r="20" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
      <circle cx="94" cy="106" r="5" fill="#F6D884" opacity="0.7"/>
    `;
  } else {
    body = `
      <ellipse cx="100" cy="112" rx="44" ry="30" fill="#6DA67B" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="150" cy="104" r="18" fill="#8CC299" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="74" cy="138" rx="18" ry="10" transform="rotate(24 74 138)" fill="#8CC299" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="126" cy="138" rx="18" ry="10" transform="rotate(-24 126 138)" fill="#8CC299" stroke="${INK}" stroke-width="3"/>
      <circle cx="156" cy="100" r="3.5" fill="${INK}"/>
      <path d="M152 110 Q158 114 162 108" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    `;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${w.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#E3F2F8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="68" fill="${w.accent}" opacity="0.14"/>
      ${body}
    </g>
  </svg>`;
}

function renderDepthBadgeSvg(depthId = 'depth_sunny_surface', uid = 'sub80_d') {
  const d = SUB_DEPTHS_4.find((item) => item.id === depthId) || SUB_DEPTHS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${d.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="16" y="16" width="168" height="168" rx="34" fill="${d.waterTop}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M16 108 Q60 92 100 108 T184 108 V150 A34 34 0 0 1 150 184 H50 A34 34 0 0 1 16 150 Z" fill="${d.waterBot}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="100" cy="96" r="36" fill="#F2C864" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="96" r="22" fill="#CFE7F5" stroke="${INK}" stroke-width="2.8"/>
    </g>
  </svg>`;
}

function renderLiveSubmarinePortholeSvg(
  depthId = 'depth_coral_garden',
  lampOn = true,
  wonderId = 'sea_smiling_seahorse',
  uid = 'sub80_live',
) {
  const d = SUB_DEPTHS_4.find((item) => item.id === depthId) || SUB_DEPTHS_4[1];
  const wonderInner = renderOceanWonderSvg(wonderId, `${uid}_w`)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${d.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${d.waterTop}"/>
      <rect y="180" width="640" height="180" fill="${d.waterBot}"/>
      <path d="M0 302 Q180 272 340 302 T640 288 V360 H0 Z" fill="#E6CEA7" stroke="${INK}" stroke-width="3"/>
      <!-- Yellow submarine left side -->
      <ellipse cx="186" cy="184" rx="108" ry="52" fill="#F2C864" stroke="${INK}" stroke-width="3.6"/>
      <rect x="164" y="106" width="42" height="34" rx="10" fill="#E6B64E" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="162" cy="184" r="20" fill="#CFE7F5" stroke="${INK}" stroke-width="3"/>
      <circle cx="222" cy="184" r="20" fill="#CFE7F5" stroke="${INK}" stroke-width="3"/>
      ${lampOn ? `<polygon points="292,172 574,84 574,274" fill="#FCE7A2" opacity="0.34"/>` : ''}
      <g transform="translate(384, 88) scale(0.92)" opacity="${lampOn ? '1' : '0.42'}">${wonderInner}</g>
    </g>
  </svg>`;
}

function playSubmarineCue(kind = 'bubble') {
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'discover'
        ? [
            { f: 493.88, t: 0, d: 0.18 },
            { f: 659.25, t: 0.14, d: 0.2 },
            { f: 880.0, t: 0.28, d: 0.3 },
          ]
        : [
            { f: 349.23, t: 0, d: 0.14 },
            { f: 523.25, t: 0.11, d: 0.18 },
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
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // AudioContext unavailable
  }
}

if(typeof window!=='undefined')window.BDS_PACK80={SUB_SCENES_2,OCEAN_WONDERS_4,SUB_DEPTHS_4,renderSubmarineSceneSvg,renderOceanWonderSvg,renderDepthBadgeSvg,renderLiveSubmarinePortholeSvg,playSubmarineCue};

})();
// ---- 81-bin-svg-altin-festival-ve-macera-carki-v2 (thousand-svg-golden-festival-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 81: 1.000+ SVG Altın Festival Köşkü & Sürpriz Macera Çarkı UI Seti v2 (10 Art Bible SVG + Altın Hatıra Posteri + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, mat altın & sıcak parşömen festival paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="81" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

const FESTIVAL_SCENES_2 = [
  {
    id: 'scene_golden_thousand_pavilion',
    tr: '1.000+ Altın Festival Köşkü',
    en: '1000+ Golden Festival Pavilion',
  },
  {
    id: 'scene_adventure_wheel_square',
    tr: 'Sürpriz Macera Çarkı Meydanı',
    en: 'Surprise Adventure Wheel Square',
  },
];

const GOLDEN_BADGES_4 = [
  {
    id: 'gold_badge_1000_art',
    tr: '1.000+ Sanat Çizimi',
    en: '1000+ Artworks',
    accent: '#D9A234',
  },
  {
    id: 'gold_badge_31_rooms',
    tr: '31 Canlı Keşif Odası',
    en: '31 Live Rooms',
    accent: '#C86D4A',
  },
  {
    id: 'gold_badge_story_heart',
    tr: 'Masal & Şefkat Kalbi',
    en: 'Story & Kindness',
    accent: '#558B65',
  },
  {
    id: 'gold_badge_family_stars',
    tr: 'Aile Yıldız Kavanozu',
    en: 'Family Star Jar',
    accent: '#7C66A6',
  },
];

const WHEEL_SLICES_4 = [
  {
    id: 'slice_art_stories',
    tr: 'Sanat & Masal',
    en: 'Art & Stories',
    color: '#E07A5F',
  },
  {
    id: 'slice_nature_ocean',
    tr: 'Doğa & Denizaltı',
    en: 'Nature & Ocean',
    color: '#5E9EBD',
  },
  {
    id: 'slice_care_sky',
    tr: 'Şefkat & Gökyüzü',
    en: 'Care & Sky',
    color: '#7AB08B',
  },
  {
    id: 'slice_kitchen_play',
    tr: 'Mutfak & Gölge',
    en: 'Kitchen & Shadow',
    color: '#E6B64E',
  },
];

const ADVENTURE_DESTINATIONS = [
  { viewId: 'vetclinic', titleTr: 'Minik Veteriner Kliniği', subtitleTr: 'Bir hayvan dostunu iyileştir!', accent: '#C86D4A' },
  { viewId: 'observatory', titleTr: 'Yıldız Gözlemevi', subtitleTr: '4 yıldızı birleştirip gökyüzünü aydınlat!', accent: '#5B7FC7' },
  { viewId: 'balloonpost', titleTr: 'Balon & Bulut Postanesi', subtitleTr: 'Bir bulut adasına sevgi mektubu uçur!', accent: '#7C66A6' },
  { viewId: 'shadowtheater', titleTr: 'Gölge Tiyatrosu', subtitleTr: 'Feneri aç ve gölge tekerlemesi oyna!', accent: '#D98A3C' },
  { viewId: 'submarine', titleTr: 'Minik Denizaltı', subtitleTr: 'Mercan bahçesinde yeni bir deniz dostu bul!', accent: '#4B8EA8' },
  { viewId: 'storybuilder', titleTr: 'Kendi Masalını Kur', subtitleTr: '3 seçimle yepyeni bir masal yaz!', accent: '#558B65' },
  { viewId: 'kitchen', titleTr: 'Masal Mutfağı & Piknik', subtitleTr: 'Meyveli bir tarif karıştırıp piknik sepeti hazırla!', accent: '#C86D4A' },
  { viewId: 'paint', titleTr: 'Canlı Boyama Atölyesi', subtitleTr: 'Renkli fırçalarla yeni bir eser boya!', accent: '#D99B38' },
];

function renderFestivalSceneSvg(sceneId = 'scene_golden_thousand_pavilion', uid = 'fest81_sc') {
  const isSquare = sceneId === 'scene_adventure_wheel_square';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${isSquare ? '#F8EFE0' : '#FAF3E4'}"/>
      <!-- Festive bunting garland -->
      <path d="M0 44 Q160 98 320 56 T640 44" fill="none" stroke="${INK}" stroke-width="3"/>
      <polygon points="84,64 114,68 98,96" fill="#E07A5F" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="184,74 214,72 200,102" fill="#E6B64E" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="296,60 326,56 312,88" fill="#81B29A" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="414,68 444,72 428,100" fill="#73AECF" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="524,62 554,56 540,86" fill="#9A84C6" stroke="${INK}" stroke-width="2.4"/>
      <!-- Warm meadow ground -->
      <path d="M0 278 Q180 248 360 278 T640 264 V360 H0 Z" fill="#A9CB9E" stroke="${INK}" stroke-width="3.2"/>
      <!-- Golden pavilion arch -->
      <path d="M180 276 V154 C180 96 460 96 460 154 V276 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3.6"/>
      <path d="M164 156 L320 82 L476 156 Z" fill="#E6B64E" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <!-- Big 1000+ golden sun seal -->
      <circle cx="320" cy="204" r="48" fill="#F6D884" stroke="${INK}" stroke-width="3.4"/>
      <text x="320" y="214" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="24" fill="${INK}">1000+</text>
    </g>
  </svg>`;
}

function renderGoldenBadgeSvg(badgeId = 'gold_badge_1000_art', uid = 'fest81_b') {
  const b = GOLDEN_BADGES_4.find((item) => item.id === badgeId) || GOLDEN_BADGES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${b.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <path d="M74 134 L62 182 L100 166 L138 182 L126 134 Z" fill="${b.accent}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="100" cy="92" r="62" fill="#F6D884" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="92" r="48" fill="#FFFDF9" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="100,56 109,80 135,80 114,95 122,120 100,105 78,120 86,95 65,80 91,80" fill="${b.accent}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

function renderWheelSliceSvg(sliceId = 'slice_art_stories', uid = 'fest81_sl') {
  const sl = WHEEL_SLICES_4.find((item) => item.id === sliceId) || WHEEL_SLICES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${sl.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="18" y="18" width="164" height="164" rx="34" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="58" fill="${sl.color}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="20" fill="#FFFDF9" stroke="${INK}" stroke-width="2.8"/>
    </g>
  </svg>`;
}

function renderAdventureWheelSvg(rotationDeg = 0, uid = 'fest81_wheel') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Sürpriz Macera Çarkı">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <!-- Stand -->
      <path d="M126 276 L160 220 L194 276 Z" fill="#C99663" stroke="${INK}" stroke-width="3.2"/>
      <rect x="100" y="274" width="120" height="22" rx="10" fill="#B8875A" stroke="${INK}" stroke-width="3.2"/>
      <!-- Rotating 8-slice wheel -->
      <g transform="rotate(${rotationDeg} 160 154)">
        <circle cx="160" cy="154" r="112" fill="#FFFDF9" stroke="${INK}" stroke-width="4"/>
        <path d="M160 154 L160 42 A112 112 0 0 1 239 75 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L239 75 A112 112 0 0 1 272 154 Z" fill="#73AECF" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L272 154 A112 112 0 0 1 239 233 Z" fill="#9A84C6" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L239 233 A112 112 0 0 1 160 266 Z" fill="#E6B64E" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L160 266 A112 112 0 0 1 81 233 Z" fill="#5E9EBD" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L81 233 A112 112 0 0 1 48 154 Z" fill="#81B29A" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L48 154 A112 112 0 0 1 81 75 Z" fill="#D98A4E" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L81 75 A112 112 0 0 1 160 42 Z" fill="#F2C864" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="160" cy="154" r="24" fill="#FFFDF9" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="160" cy="154" r="9" fill="#C86D4A"/>
      </g>
      <!-- Top pointer -->
      <polygon points="160,54 146,24 174,24" fill="#C86D4A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

function buildGoldenMilestonePosterSvg({
  childName = 'Minik Kâşif',
  familyStarTotal = 12,
  totalDiscoveries = 8,
  wheelSpins = 1,
}) {
  const safeName = String(childName || 'Minik Kâşif')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850">
    ${paperDefs('poster81')}
    <g filter="url(#poster81_paper)">
      <rect width="1200" height="850" fill="#FAF3E4"/>
      <rect x="34" y="34" width="1132" height="782" rx="36" fill="#FFFDF9" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="742" rx="26" fill="none" stroke="#D9A234" stroke-width="3.5" stroke-dasharray="14 10"/>
      <circle cx="600" cy="186" r="88" fill="#F6D884" stroke="${INK}" stroke-width="4.5"/>
      <text x="600" y="198" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="40" fill="${INK}">1.021</text>
      <text x="600" y="232" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="16" fill="${INK}">ART BIBLE SVG</text>
      <text x="600" y="340" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="48" fill="${INK}">1.000+ Masal Sanatı Altın Kâşif Posteri</text>
      <text x="600" y="424" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="60" fill="#C86D4A">${safeName}</text>
      <text x="600" y="492" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="26" fill="#6B5B51">Boya · Duy · Söyle · 81 Paket ve 31 Canlı Keşif Odası Yolculuğu</text>
      <rect x="170" y="554" width="860" height="122" rx="26" fill="#FAF3E4" stroke="${INK}" stroke-width="3.5"/>
      <text x="320" y="610" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="34" fill="${INK}">${familyStarTotal} ★</text>
      <text x="320" y="646" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="19" fill="#6B5B51">Aile Yıldızı</text>
      <text x="600" y="610" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="34" fill="${INK}">${totalDiscoveries}</text>
      <text x="600" y="646" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="19" fill="#6B5B51">Keşif &amp; Şefkat Görevi</text>
      <text x="880" y="610" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="34" fill="${INK}">${wheelSpins}</text>
      <text x="880" y="646" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="19" fill="#6B5B51">Sürpriz Macera</text>
      <text x="600" y="746" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="22" fill="#558B65">Merakla boya, sevgiyle dinle, özgürce keşfet!</text>
    </g>
  </svg>`;
}

function playGoldenFestivalCue(kind = 'spin') {
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'poster'
        ? [
            { f: 523.25, t: 0, d: 0.18 },
            { f: 659.25, t: 0.13, d: 0.18 },
            { f: 783.99, t: 0.26, d: 0.22 },
            { f: 1046.5, t: 0.4, d: 0.4 },
          ]
        : [
            { f: 440.0, t: 0, d: 0.12 },
            { f: 523.25, t: 0.1, d: 0.12 },
            { f: 659.25, t: 0.2, d: 0.14 },
            { f: 783.99, t: 0.3, d: 0.22 },
          ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.04);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // AudioContext unavailable
  }
}

if(typeof window!=='undefined')window.BDS_PACK81={FESTIVAL_SCENES_2,GOLDEN_BADGES_4,WHEEL_SLICES_4,ADVENTURE_DESTINATIONS,renderFestivalSceneSvg,renderGoldenBadgeSvg,renderWheelSliceSvg,renderAdventureWheelSvg,buildGoldenMilestonePosterSvg,playGoldenFestivalCue};

})();
// ---- 82-minik-itfaiye-ve-dost-yardim-v2 (mini-fire-rescue-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 82 — Minik İtfaiye & Dost Yardım Ekibi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, warm gouache pastels, zero scary imagery.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const FIRE_STATION_SCENES_2 = [
  {
    id: 'sunny_station',
    titleTr: 'Güneşli Minik İtfaiye İstasyonu',
    titleEn: 'Sunny Little Fire Station',
    subtitleTr: 'Parlak kırmızı itfaiye aracı ve dostça yardım zili hazır!',
  },
  {
    id: 'meadow_rescue',
    titleTr: 'Çayır Dostluk Kurtarma Alanı',
    titleEn: 'Meadow Friendship Rescue Spot',
    subtitleTr: 'Kedi, ördek ve çiçekler dost yardım ekibini bekliyor.',
  },
];

const RESCUE_MISSIONS_4 = [
  {
    id: 'kitten_tree',
    titleTr: 'Ağaçtaki Minik Kedi',
    titleEn: 'Little Kitten in the Tree',
    requiredTool: 'ladder',
    hintTr: 'Yüksek dala uzanmak için Uzayan Merdiven harika olur!',
    hintEn: 'The Extendable Ladder helps reach the high branch!',
    successTr: 'Miyav! Minik kedi merdivenden güvenle kucağımıza indi!',
    successEn: 'Meow! The little kitten climbed safely down the ladder!',
    badgeColor: '#F5C4A0',
  },
  {
    id: 'thirsty_sunflowers',
    titleTr: 'Susamış Ayçiçekleri',
    titleEn: 'Thirsty Sunflowers',
    requiredTool: 'water_hose',
    hintTr: 'Ayçiçeklerine serin su serpmek için Gökkuşağı Su Hortumunu seç!',
    hintEn: 'Pick the Rainbow Water Hose to shower the thirsty sunflowers!',
    successTr: 'Yaşasın! Gökkuşağı damlalarıyla ayçiçekleri yeniden gülümsedi!',
    successEn: 'Hooray! The sunflowers smiled bright under rainbow water drops!',
    badgeColor: '#F6DB8B',
  },
  {
    id: 'puddle_duckling',
    titleTr: 'Su Birikintisindeki Ördek',
    titleEn: 'Duckling by the Puddle',
    requiredTool: 'bridge_plank',
    hintTr: 'Yavru ördeğin karşıya geçmesi için Dostluk Köprü Tahtasını koy!',
    hintEn: 'Place the Friendship Bridge Plank so the duckling can cross!',
    successTr: 'Vak vak! Minik ördek köprüden neşeyle annesine kavuştu!',
    successEn: 'Quack quack! The little duckling crossed safely to mama duck!',
    badgeColor: '#B5DFEB',
  },
  {
    id: 'kite_squirrel',
    titleTr: 'Uçurtması Takılan Sincap',
    titleEn: 'Squirrel’s Stuck Kite',
    requiredTool: 'soft_cushion',
    hintTr: 'Sincabın güvenle atlayıp uçurtmasını alması için Yumuşak Minderi aç!',
    hintEn: 'Open the Soft Rescue Cushion so the squirrel lands safely!',
    successTr: 'Harika! Sincap pofuduk mindere zıplayıp uçurtmasını kaptı!',
    successEn: 'Awesome! The squirrel bounced on the puffy cushion with its kite!',
    badgeColor: '#F1C6C2',
  },
];

const RESCUE_TOOLS_4 = [
  {
    id: 'ladder',
    titleTr: 'Uzayan Merdiven',
    titleEn: 'Extendable Ladder',
    accent: '#E5A94C',
  },
  {
    id: 'water_hose',
    titleTr: 'Gökkuşağı Su Hortumu',
    titleEn: 'Rainbow Water Hose',
    accent: '#5DA9D6',
  },
  {
    id: 'bridge_plank',
    titleTr: 'Dostluk Köprü Tahtası',
    titleEn: 'Friendship Bridge Plank',
    accent: '#9E7855',
  },
  {
    id: 'soft_cushion',
    titleTr: 'Yumuşak Kurtarma Minderi',
    titleEn: 'Soft Rescue Cushion',
    accent: '#E07460',
  },
];

function drawCozyFireTruck(x = 90, y = 265, scale = 1, bellRung = false) {
  return `<g transform="translate(${x},${y}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- Shadow -->
    <ellipse cx="145" cy="148" rx="132" ry="16" fill="#C9B79E" opacity="0.45" stroke="none"/>
    <!-- Body -->
    <rect x="20" y="34" width="165" height="96" rx="22" fill="#E36552"/>
    <path d="M180 48 H242 Q262 48 268 70 L276 105 Q278 128 256 130 H180 Z" fill="#EB7764"/>
    <!-- Cream stripe -->
    <rect x="24" y="88" width="246" height="16" rx="8" fill="#FAF2E4" stroke-width="3"/>
    <!-- Cabin window -->
    <path d="M196 60 H238 Q250 60 254 74 L257 84 H196 Z" fill="#C7E6F5"/>
    <!-- Friendly smiling headlight eyes -->
    <circle cx="264" cy="108" r="9" fill="#FBE18B"/>
    <path d="M242 117 Q252 125 262 118" fill="none" stroke-width="3"/>
    <!-- Ladder rack on roof -->
    <rect x="34" y="18" width="136" height="14" rx="7" fill="#F2C86B"/>
    <line x1="56" y1="18" x2="56" y2="32" stroke-width="3"/>
    <line x1="84" y1="18" x2="84" y2="32" stroke-width="3"/>
    <line x1="112" y1="18" x2="112" y2="32" stroke-width="3"/>
    <line x1="140" y1="18" x2="140" y2="32" stroke-width="3"/>
    <!-- Brass friendly bell on roof -->
    <path d="M206 46 Q206 24 220 24 Q234 24 234 46 Z" fill="#F4C75C"/>
    <circle cx="220" cy="48" r="5" fill="#D59A32"/>
    ${bellRung ? `<g stroke="#F2B84B" stroke-width="4">
      <path d="M192 22 L180 14"/>
      <path d="M220 12 L220 2"/>
      <path d="M248 22 L260 14"/>
    </g>` : ''}
    <!-- Cozy star emblem -->
    <path d="M98 54 L103 65 L115 66 L106 74 L109 85 L98 79 L87 85 L90 74 L81 66 L93 65 Z" fill="#F9DB82" stroke-width="3"/>
    <!-- Wheels -->
    <circle cx="78" cy="132" r="24" fill="#50443D"/>
    <circle cx="78" cy="132" r="11" fill="#F7EFE2"/>
    <circle cx="222" cy="132" r="24" fill="#50443D"/>
    <circle cx="222" cy="132" r="11" fill="#F7EFE2"/>
  </g>`;
}

function renderFireStationSceneSvg(sceneId = 'sunny_station') {
  const fId = `p82_scene_${sceneId}_paper`;
  if (sceneId === 'meadow_rescue') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Çayır Dostluk Kurtarma Alanı">
      <defs>
        ${paperFilterDef(fId)}
        <linearGradient id="p82_msky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D7EEFA"/>
          <stop offset="100%" stop-color="#FAF6EA"/>
        </linearGradient>
      </defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="url(#p82_msky)"/>
        <!-- Sun -->
        <circle cx="835" cy="92" r="46" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
        <!-- Clouds -->
        <path d="M120 112 Q140 82 176 92 Q205 72 236 96 Q262 96 260 122 Q260 138 232 138 H134 Q112 138 120 112 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <path d="M510 88 Q528 66 558 74 Q584 58 608 78 Q630 82 624 106 H518 Q502 106 510 88 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <!-- Rolling hills -->
        <path d="M0 365 Q240 310 490 355 Q740 398 960 336 V540 H0 Z" fill="#B9D9A4" stroke="${INK}" stroke-width="4"/>
        <path d="M0 420 Q310 385 620 425 Q810 448 960 412 V540 H0 Z" fill="#9BC688" stroke="${INK}" stroke-width="4"/>
        <!-- Cozy rescue tree -->
        <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M712 418 Q724 320 718 232 L762 232 Q756 322 770 418 Z" fill="#A97B55"/>
          <circle cx="742" cy="186" r="78" fill="#82B676"/>
          <circle cx="678" cy="216" r="56" fill="#94C585"/>
          <circle cx="806" cy="218" r="54" fill="#94C585"/>
        </g>
        <!-- Meadow puddle -->
        <ellipse cx="520" cy="466" rx="108" ry="28" fill="#A9DCF2" stroke="${INK}" stroke-width="3.5"/>
        <!-- Sunflowers -->
        <g transform="translate(820,382)" stroke="${INK}" stroke-width="3.5">
          <line x1="0" y1="0" x2="0" y2="62" stroke="#5A8F52" stroke-width="5"/>
          <circle cx="0" cy="-6" r="24" fill="#F8CD5C"/>
          <circle cx="0" cy="-6" r="11" fill="#8B5A3C"/>
        </g>
        ${drawCozyFireTruck(75, 290, 0.96, true)}
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Güneşli Minik İtfaiye İstasyonu">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p82_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DCEEFB"/>
        <stop offset="100%" stop-color="#FDF7EB"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p82_sky)"/>
      <circle cx="122" cy="92" r="44" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
      <path d="M620 94 Q640 70 676 78 Q704 60 732 82 Q756 84 752 108 H632 Q612 108 620 94 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      <!-- Ground -->
      <rect x="0" y="395" width="960" height="145" fill="#E9DEC9" stroke="${INK}" stroke-width="4"/>
      <path d="M0 395 Q240 368 480 395 Q720 420 960 390 V425 H0 Z" fill="#B6D59E" stroke="${INK}" stroke-width="3.5"/>
      <!-- Warm brick fire station house -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="145" y="168" width="380" height="248" rx="18" fill="#F4D7B9"/>
        <path d="M122 180 L335 92 L548 180 Z" fill="#D96B52"/>
        <!-- Bell tower -->
        <rect x="292" y="64" width="86" height="56" rx="12" fill="#F7E5CE"/>
        <path d="M282 68 L335 34 L388 68 Z" fill="#C85D46"/>
        <path d="M322 108 Q322 86 335 86 Q348 86 348 108 Z" fill="#F4C75C"/>
        <!-- Wide arched garage bay -->
        <path d="M210 416 V268 Q210 218 265 218 H405 Q460 218 460 268 V416 Z" fill="#6B584C"/>
        <path d="M225 416 V272 Q225 234 268 234 H402 Q445 234 445 272 V416 Z" fill="#FAF0DE"/>
        <!-- Round station emblem -->
        <circle cx="335" cy="156" r="24" fill="#F9DB82"/>
        <path d="M335 141 L340 151 L351 153 L343 160 L345 171 L335 165 L325 171 L327 160 L319 153 L330 151 Z" fill="#E36552" stroke-width="2.5"/>
      </g>
      <!-- Cozy bush & flowers -->
      <g stroke="${INK}" stroke-width="3.5">
        <circle cx="96" cy="406" r="34" fill="#8CC080"/>
        <circle cx="132" cy="414" r="26" fill="#A1CE93"/>
        <circle cx="566" cy="408" r="30" fill="#8CC080"/>
      </g>
      ${drawCozyFireTruck(548, 286, 1.05, true)}
    </g>
  </svg>`;
}

function renderRescueMissionSvg(missionId = 'kitten_tree') {
  const fId = `p82_m_${missionId}_paper`;
  const inner = {
    kitten_tree: `
      <rect width="320" height="320" rx="36" fill="#FAF2E4"/>
      <!-- Tree branch -->
      <path d="M30 236 Q140 202 285 216" fill="none" stroke="#9C714D" stroke-width="20" stroke-linecap="round"/>
      <path d="M30 236 Q140 202 285 216" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="78" cy="180" r="42" fill="#9BC88C" stroke="${INK}" stroke-width="4"/>
      <circle cx="246" cy="176" r="38" fill="#8BBF7E" stroke="${INK}" stroke-width="4"/>
      <!-- Friendly peach kitten -->
      <g transform="translate(106,96)" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="56" cy="96" rx="38" ry="30" fill="#F5B984"/>
        <circle cx="56" cy="54" r="36" fill="#F7C596"/>
        <path d="M28 32 L22 6 L48 22 Z" fill="#F7C596"/>
        <path d="M84 32 L90 6 L64 22 Z" fill="#F7C596"/>
        <circle cx="42" cy="52" r="4.5" fill="${INK}" stroke="none"/>
        <circle cx="70" cy="52" r="4.5" fill="${INK}" stroke="none"/>
        <path d="M51 62 Q56 68 61 62" fill="none" stroke-width="3.5"/>
        <circle cx="32" cy="62" r="6" fill="#F2938B" opacity="0.55" stroke="none"/>
        <circle cx="80" cy="62" r="6" fill="#F2938B" opacity="0.55" stroke="none"/>
        <path d="M92 98 Q114 82 106 60" fill="none" stroke-width="7"/>
      </g>`,
    thirsty_sunflowers: `
      <rect width="320" height="320" rx="36" fill="#FBF5DF"/>
      <path d="M24 268 Q160 242 296 268 V320 H24 Z" fill="#B8D89E" stroke="${INK}" stroke-width="4"/>
      <!-- Two cute sunflowers -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M116 264 Q112 204 126 154" fill="none" stroke="#629B59" stroke-width="8"/>
        <path d="M204 264 Q212 198 196 138" fill="none" stroke="#629B59" stroke-width="8"/>
        <!-- Flower 1 -->
        <g transform="translate(126,138)">
          <circle cx="0" cy="-28" r="14" fill="#F9CE5C"/>
          <circle cx="26" cy="-10" r="14" fill="#F9CE5C"/>
          <circle cx="18" cy="22" r="14" fill="#F9CE5C"/>
          <circle cx="-18" cy="22" r="14" fill="#F9CE5C"/>
          <circle cx="-26" cy="-10" r="14" fill="#F9CE5C"/>
          <circle cx="0" cy="0" r="24" fill="#9E6A46"/>
          <circle cx="-8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <circle cx="8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <path d="M-7 8 Q0 14 7 8" fill="none" stroke="#FFFDF9" stroke-width="3"/>
        </g>
        <!-- Flower 2 -->
        <g transform="translate(198,118)">
          <circle cx="0" cy="-28" r="14" fill="#FAD771"/>
          <circle cx="26" cy="-10" r="14" fill="#FAD771"/>
          <circle cx="18" cy="22" r="14" fill="#FAD771"/>
          <circle cx="-18" cy="22" r="14" fill="#FAD771"/>
          <circle cx="-26" cy="-10" r="14" fill="#FAD771"/>
          <circle cx="0" cy="0" r="24" fill="#9E6A46"/>
          <circle cx="-8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <circle cx="8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <path d="M-7 8 Q0 14 7 8" fill="none" stroke="#FFFDF9" stroke-width="3"/>
        </g>
        <!-- Little blue droplet wish -->
        <path d="M160 44 Q176 66 160 76 Q144 66 160 44 Z" fill="#8CD0F0"/>
      </g>`,
    puddle_duckling: `
      <rect width="320" height="320" rx="36" fill="#EBF6FC"/>
      <ellipse cx="160" cy="248" rx="116" ry="32" fill="#9FD6EF" stroke="${INK}" stroke-width="4"/>
      <!-- Cute yellow duckling -->
      <g transform="translate(92,98)" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="70" cy="108" rx="52" ry="36" fill="#FAD968"/>
        <circle cx="52" cy="56" r="34" fill="#FBE182"/>
        <path d="M18 58 Q4 62 18 70 Z" fill="#EE8D4E"/>
        <circle cx="42" cy="50" r="4.5" fill="${INK}" stroke="none"/>
        <path d="M62 102 Q86 92 102 108 Q82 122 62 102 Z" fill="#F4C74B"/>
        <circle cx="52" cy="64" r="6" fill="#F49A8E" opacity="0.5" stroke="none"/>
      </g>`,
    kite_squirrel: `
      <rect width="320" height="320" rx="36" fill="#FBF0EC"/>
      <!-- Pastel kite -->
      <g transform="translate(184,48)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <polygon points="44,0 82,42 44,88 6,42" fill="#F29B7E"/>
        <line x1="44" y1="0" x2="44" y2="88" stroke-width="3"/>
        <line x1="6" y1="42" x2="82" y2="42" stroke-width="3"/>
        <path d="M44 88 Q28 122 52 146" fill="none" stroke-width="3"/>
      </g>
      <!-- Cozy squirrel -->
      <g transform="translate(56,126)" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M98 118 Q154 96 144 46 Q134 12 102 32 Q84 44 92 84 Z" fill="#D08C5C"/>
        <ellipse cx="64" cy="108" rx="36" ry="38" fill="#DC9A6B"/>
        <circle cx="64" cy="58" r="32" fill="#E3A77C"/>
        <ellipse cx="44" cy="30" rx="9" ry="15" fill="#E3A77C"/>
        <ellipse cx="82" cy="30" rx="9" ry="15" fill="#E3A77C"/>
        <circle cx="54" cy="56" r="4.2" fill="${INK}" stroke="none"/>
        <circle cx="74" cy="56" r="4.2" fill="${INK}" stroke="none"/>
        <path d="M58 68 Q64 74 70 68" fill="none" stroke-width="3"/>
      </g>`,
  }[missionId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${missionId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">${inner}</g>
  </svg>`;
}

function renderRescueToolSvg(toolId = 'ladder') {
  const fId = `p82_t_${toolId}_paper`;
  const inner = {
    ladder: `
      <rect width="320" height="320" rx="36" fill="#FDF6E7"/>
      <g transform="translate(106,36) rotate(8 54 124)" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="12" y="10" width="18" height="228" rx="9" fill="#F2C663"/>
        <rect x="78" y="10" width="18" height="228" rx="9" fill="#F2C663"/>
        <rect x="26" y="42" width="56" height="14" rx="6" fill="#F9DF9B"/>
        <rect x="26" y="88" width="56" height="14" rx="6" fill="#F9DF9B"/>
        <rect x="26" y="134" width="56" height="14" rx="6" fill="#F9DF9B"/>
        <rect x="26" y="180" width="56" height="14" rx="6" fill="#F9DF9B"/>
      </g>`,
    water_hose: `
      <rect width="320" height="320" rx="36" fill="#EDF7FC"/>
      <g stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M56 248 Q64 152 152 154 Q212 156 226 112" fill="none" stroke="#E06D58" stroke-width="22"/>
        <path d="M56 248 Q64 152 152 154 Q212 156 226 112" fill="none" stroke="${INK}" stroke-width="4"/>
        <rect x="212" y="86" width="44" height="26" rx="8" transform="rotate(-24 234 99)" fill="#F3C962"/>
        <!-- Rainbow water droplets -->
        <path d="M268 72 Q284 86 270 96 Q256 86 268 72 Z" fill="#77C3EC"/>
        <path d="M286 108 Q302 122 288 132 Q274 122 286 108 Z" fill="#9BD79B"/>
        <path d="M250 48 Q264 60 252 70 Q238 60 250 48 Z" fill="#F8CE6E"/>
      </g>`,
    bridge_plank: `
      <rect width="320" height="320" rx="36" fill="#F8F1E7"/>
      <g stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M36 196 Q160 128 284 196 L274 232 Q160 170 46 232 Z" fill="#C9986B"/>
        <line x1="88" y1="168" x2="96" y2="208"/>
        <line x1="160" y1="154" x2="160" y2="196"/>
        <line x1="232" y1="168" x2="224" y2="208"/>
        <path d="M56 154 Q160 98 264 154" fill="none" stroke="#E36552" stroke-width="6"/>
      </g>`,
    soft_cushion: `
      <rect width="320" height="320" rx="36" fill="#FCF0ED"/>
      <g stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="44" y="132" width="232" height="106" rx="44" fill="#EB7B68"/>
        <ellipse cx="160" cy="148" rx="92" ry="26" fill="#F9DF92"/>
        <path d="M160 126 L166 140 L182 142 L170 152 L173 166 L160 158 L147 166 L150 152 L138 142 L154 140 Z" fill="#FFFDF8" stroke-width="3"/>
      </g>`,
  }[toolId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${toolId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">${inner}</g>
  </svg>`;
}

/**
 * @param {{ missionId?: string, selectedToolId?: string | null, bellRung?: boolean, completed?: boolean }} [opts]
 */
function renderFireRescueStageSvg({
  missionId = 'kitten_tree',
  selectedToolId = null,
  bellRung = false,
  completed = false,
} = {}) {
  const fId = `p82_stage_${missionId}_paper`;
  const toolVisual = !selectedToolId
    ? ''
    : selectedToolId === 'ladder'
      ? `<g transform="translate(460,210) rotate(26)" stroke="${INK}" stroke-width="4" stroke-linecap="round">
          <rect x="0" y="0" width="14" height="190" rx="7" fill="#F2C663"/>
          <rect x="42" y="0" width="14" height="190" rx="7" fill="#F2C663"/>
          <line x1="14" y1="30" x2="42" y2="30" stroke-width="6" stroke="#F8DD95"/>
          <line x1="14" y1="68" x2="42" y2="68" stroke-width="6" stroke="#F8DD95"/>
          <line x1="14" y1="106" x2="42" y2="106" stroke-width="6" stroke="#F8DD95"/>
          <line x1="14" y1="144" x2="42" y2="144" stroke-width="6" stroke="#F8DD95"/>
        </g>`
      : selectedToolId === 'water_hose'
        ? `<g stroke-linecap="round">
            <path d="M368 356 Q490 240 690 330" fill="none" stroke="#7AC6ED" stroke-width="16" opacity="0.85"/>
            <path d="M368 356 Q500 264 695 348" fill="none" stroke="#F9D56E" stroke-width="8" opacity="0.8"/>
            <circle cx="675" cy="316" r="9" fill="#8CD4F4" stroke="${INK}" stroke-width="3"/>
            <circle cx="715" cy="330" r="8" fill="#8CD4F4" stroke="${INK}" stroke-width="3"/>
          </g>`
        : selectedToolId === 'bridge_plank'
          ? `<g transform="translate(485,392)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
              <path d="M0 34 Q95 -12 190 34 L182 54 Q95 14 8 54 Z" fill="#C9986B"/>
              <line x1="56" y1="14" x2="60" y2="38"/>
              <line x1="130" y1="14" x2="126" y2="38"/>
            </g>`
          : `<g transform="translate(555,368)" stroke="${INK}" stroke-width="4">
              <rect x="0" y="0" width="164" height="66" rx="30" fill="#EB7B68"/>
              <ellipse cx="82" cy="14" rx="58" ry="14" fill="#F9DF92"/>
            </g>`;

  const targetVisual =
    missionId === 'kitten_tree'
      ? `<g transform="translate(${completed ? 520 : 665},${completed ? 350 : 178})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round">
          <ellipse cx="28" cy="48" rx="22" ry="18" fill="#F5B984"/>
          <circle cx="28" cy="24" r="20" fill="#F7C596"/>
          <path d="M12 12 L10 -2 L24 8 Z" fill="#F7C596"/>
          <path d="M44 12 L46 -2 L32 8 Z" fill="#F7C596"/>
          <circle cx="21" cy="23" r="3" fill="${INK}" stroke="none"/>
          <circle cx="35" cy="23" r="3" fill="${INK}" stroke="none"/>
          <path d="M23 30 Q28 35 33 30" fill="none"/>
        </g>`
      : missionId === 'thirsty_sunflowers'
        ? `<g transform="translate(705,342)" stroke="${INK}" stroke-width="3.5">
            <line x1="0" y1="22" x2="0" y2="96" stroke="#5A8F52" stroke-width="7"/>
            <line x1="64" y1="16" x2="64" y2="96" stroke="#5A8F52" stroke-width="7"/>
            <circle cx="0" cy="${completed ? 8 : 26}" r="26" fill="#F8CD5C"/>
            <circle cx="0" cy="${completed ? 8 : 26}" r="12" fill="#8B5A3C"/>
            <circle cx="64" cy="${completed ? 0 : 20}" r="28" fill="#FAD771"/>
            <circle cx="64" cy="${completed ? 0 : 20}" r="13" fill="#8B5A3C"/>
          </g>`
        : missionId === 'puddle_duckling'
          ? `<g>
              <ellipse cx="585" cy="444" rx="108" ry="26" fill="#A6DCF4" stroke="${INK}" stroke-width="3.5"/>
              <g transform="translate(${completed ? 690 : 482},${completed ? 372 : 386})" stroke="${INK}" stroke-width="3.5">
                <ellipse cx="32" cy="42" rx="24" ry="17" fill="#FAD968"/>
                <circle cx="44" cy="20" r="16" fill="#FBE182"/>
                <polygon points="58,18 70,22 58,26" fill="#EE8D4E"/>
                <circle cx="48" cy="17" r="2.8" fill="${INK}" stroke="none"/>
              </g>
            </g>`
          : `<g>
              <g transform="translate(740,124)" stroke="${INK}" stroke-width="3.5">
                <polygon points="24,0 46,24 24,52 2,24" fill="#F29B7E"/>
              </g>
              <g transform="translate(${completed ? 610 : 684},${completed ? 330 : 210})" stroke="${INK}" stroke-width="3.5">
                <ellipse cx="26" cy="44" rx="18" ry="20" fill="#DC9A6B"/>
                <circle cx="26" cy="20" r="16" fill="#E3A77C"/>
                <circle cx="21" cy="18" r="2.8" fill="${INK}" stroke="none"/>
                <circle cx="31" cy="18" r="2.8" fill="${INK}" stroke="none"/>
              </g>
            </g>`;

  const celebration = completed
    ? `<g stroke="${INK}" stroke-width="3" fill="#F9DA72">
        <path d="M476 116 L484 134 L504 136 L489 148 L493 168 L476 157 L459 168 L463 148 L448 136 L468 134 Z"/>
        <path d="M560 92 L566 104 L579 106 L569 115 L572 128 L560 121 L548 128 L551 115 L541 106 L554 104 Z"/>
        <path d="M402 142 Q402 126 416 126 Q426 126 426 138 Q426 126 436 126 Q450 126 450 142 Q450 158 426 172 Q402 158 402 142 Z" fill="#F2938B"/>
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Minik İtfaiye Canlı Görev Sahnesi">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p82_st_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9EFFC"/>
        <stop offset="100%" stop-color="#FBF6EA"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p82_st_sky)"/>
      <circle cx="848" cy="86" r="42" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
      <path d="M108 98 Q128 72 162 80 Q188 64 214 84 Q238 86 234 110 H116 Q98 110 108 98 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0 375 Q260 330 520 368 Q750 402 960 352 V540 H0 Z" fill="#BBDAA4" stroke="${INK}" stroke-width="4"/>
      <path d="M0 432 Q310 402 640 434 Q820 452 960 422 V540 H0 Z" fill="#9EC78A" stroke="${INK}" stroke-width="4"/>
      <!-- Friendly Meadow Tree -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round">
        <path d="M726 420 Q736 320 732 238 H774 Q768 320 780 420 Z" fill="#A97B55"/>
        <circle cx="754" cy="192" r="76" fill="#82B676"/>
        <circle cx="690" cy="222" r="52" fill="#94C585"/>
        <circle cx="814" cy="222" r="50" fill="#94C585"/>
      </g>
      ${drawCozyFireTruck(78, 286, 1.0, bellRung)}
      ${toolVisual}
      ${targetVisual}
      ${celebration}
    </g>
  </svg>`;
}

function playFireBellCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [880, 1174.66, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.26);
    });
  } catch {
    // ignore audio block
  }
}

function playRescueSuccessCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.11;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    });
  } catch {
    // ignore audio block
  }
}

/* speakRescueLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function getMiniFireRescueAssets() {
  return [
    ...FIRE_STATION_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderFireStationSceneSvg(s.id),
    })),
    ...RESCUE_MISSIONS_4.map((m) => ({
      id: `mission_${m.id}`,
      filename: `mission-${m.id.replace(/_/g, '-')}.svg`,
      title: m.titleTr,
      category: 'mission-card',
      viewBox: '0 0 320 320',
      svg: renderRescueMissionSvg(m.id),
    })),
    ...RESCUE_TOOLS_4.map((t) => ({
      id: `tool_${t.id}`,
      filename: `tool-${t.id.replace(/_/g, '-')}.svg`,
      title: t.titleTr,
      category: 'rescue-tool',
      viewBox: '0 0 320 320',
      svg: renderRescueToolSvg(t.id),
    })),
  ];
}

if(typeof window!=='undefined')window.BDS_PACK82={FIRE_STATION_SCENES_2,RESCUE_MISSIONS_4,RESCUE_TOOLS_4,renderFireStationSceneSvg,renderRescueMissionSvg,renderRescueToolSvg,renderFireRescueStageSvg,playFireBellCue,playRescueSuccessCue,getMiniFireRescueAssets};

})();
// ---- 83-sihirli-comlekci-ve-kil-atolyesi-v2 (magic-pottery-wheel-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 83 — Sihirli Çömlekçi & Kil Atölyesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, warm ceramic glazes.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const POTTERY_SCENES_2 = [
  {
    id: 'pottery_workshop',
    titleTr: 'Güneşli Kil & Çömlek Atölyesi',
    titleEn: 'Sunny Clay & Pottery Studio',
    subtitleTr: 'Ahşap çark döner, yumuşak kil şekil alır!',
  },
  {
    id: 'warm_kiln_shelf',
    titleTr: 'Sıcak Seramik Fırını & Sergi Rafı',
    titleEn: 'Cozy Ceramic Kiln & Display Shelf',
    subtitleTr: 'Pişen kupalar ve kâseler pırıl pırıl parlar.',
  },
];

const POTTERY_SHAPES_4 = [
  { id: 'cozy_mug', titleTr: 'Sıcak Kupa', titleEn: 'Cozy Mug', defaultGlaze: 'terracotta', defaultStamp: 'heart' },
  { id: 'story_bowl', titleTr: 'Masal Kâsesi', titleEn: 'Story Bowl', defaultGlaze: 'sage', defaultStamp: 'leaf' },
  { id: 'flower_pot', titleTr: 'Çiçek Saksısı', titleEn: 'Flower Pot', defaultGlaze: 'honey', defaultStamp: 'polka' },
  { id: 'bird_house', titleTr: 'Minik Kuş Evi', titleEn: 'Tiny Birdhouse', defaultGlaze: 'lavender', defaultStamp: 'star' },
];

const POTTERY_GLAZES_4 = [
  { id: 'terracotta', titleTr: 'Sıcak Terrakota', titleEn: 'Warm Terracotta', hex: '#DA7F5A', light: '#EEAA8B' },
  { id: 'sage', titleTr: 'Adaçayı Yeşili', titleEn: 'Sage Green', hex: '#7FA985', light: '#A8CCA9' },
  { id: 'lavender', titleTr: 'Pastel Lavanta', titleEn: 'Pastel Lavender', hex: '#A790C8', light: '#CAB8E3' },
  { id: 'honey', titleTr: 'Altın Bal', titleEn: 'Golden Honey', hex: '#E8B852', light: '#F6D888' },
];

const POTTERY_STAMPS_4 = [
  { id: 'star', titleTr: 'Yıldız Damgası', titleEn: 'Star Stamp' },
  { id: 'heart', titleTr: 'Kalp Damgası', titleEn: 'Heart Stamp' },
  { id: 'polka', titleTr: 'Puantiye Damgası', titleEn: 'Polka Dot Stamp' },
  { id: 'leaf', titleTr: 'Yaprak Damgası', titleEn: 'Leaf Stamp' },
];

function getGlazePalette(glazeId) {
  return POTTERY_GLAZES_4.find((g) => g.id === glazeId) || POTTERY_GLAZES_4[0];
}

function drawStampOverlay(stampId, cx, cy, scale = 1) {
  const s = scale;
  if (stampId === 'star') {
    return `<g transform="translate(${cx},${cy}) scale(${s})" fill="#FFF8E8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path d="M0 -18 L5 -6 L18 -5 L8 4 L11 17 L0 10 L-11 17 L-8 4 L-18 -5 L-5 -6 Z"/>
    </g>`;
  }
  if (stampId === 'heart') {
    return `<g transform="translate(${cx},${cy}) scale(${s})" fill="#FFF5F0" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path d="M0 16 C-22 2 -22 -16 -8 -16 C-2 -16 0 -10 0 -8 C0 -10 2 -16 8 -16 C22 -16 22 2 0 16 Z"/>
    </g>`;
  }
  if (stampId === 'polka') {
    return `<g transform="translate(${cx},${cy}) scale(${s})" fill="#FFF8E8" stroke="${INK}" stroke-width="2">
      <circle cx="-20" cy="-6" r="6"/>
      <circle cx="0" cy="8" r="7"/>
      <circle cx="20" cy="-6" r="6"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${s})" fill="#EFF7EC" stroke="${INK}" stroke-width="2.5" stroke-linecap="round">
    <path d="M0 16 Q-18 0 0 -18 Q18 0 0 16 Z"/>
    <line x1="0" y1="14" x2="0" y2="-10"/>
  </g>`;
}

function drawCeramicVessel(shapeId, glazeId, stampId, cx, cy, scale = 1, fired = true) {
  const g = getGlazePalette(glazeId);
  const fillMain = g.hex;
  const fillRim = g.light;
  const shine = fired
    ? `<path d="M-28 -24 Q-22 -42 -12 -46" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`
    : '';

  let body = '';
  if (shapeId === 'cozy_mug') {
    body = `
      <path d="M46 -32 Q80 -32 80 0 Q80 32 46 32" fill="none" stroke="${fillMain}" stroke-width="14" stroke-linecap="round"/>
      <path d="M46 -32 Q80 -32 80 0 Q80 32 46 32" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M-52 -48 H52 V24 Q52 56 0 56 Q-52 56 -52 24 Z" fill="${fillMain}"/>
      <ellipse cx="0" cy="-48" rx="52" ry="14" fill="${fillRim}"/>
      ${drawStampOverlay(stampId, 0, 6, 1.0)}
      ${shine}`;
  } else if (shapeId === 'story_bowl') {
    body = `
      <path d="M-74 -24 H74 Q68 54 0 54 Q-68 54 -74 -24 Z" fill="${fillMain}"/>
      <ellipse cx="0" cy="-24" rx="74" ry="16" fill="${fillRim}"/>
      <rect x="-32" y="48" width="64" height="12" rx="6" fill="${fillRim}"/>
      ${drawStampOverlay(stampId, 0, 14, 0.95)}
      ${shine}`;
  } else if (shapeId === 'flower_pot') {
    body = `
      <path d="M-56 -32 H56 L42 56 H-42 Z" fill="${fillMain}"/>
      <rect x="-64" y="-52" width="128" height="24" rx="10" fill="${fillRim}"/>
      ${drawStampOverlay(stampId, 0, 14, 0.95)}
      ${shine}`;
  } else {
    // bird_house
    body = `
      <path d="M-54 -16 Q-54 -66 0 -72 Q54 -66 54 -16 L46 56 H-46 Z" fill="${fillMain}"/>
      <path d="M-64 -18 Q0 -76 64 -18" fill="none" stroke="${fillRim}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="0" cy="-6" r="16" fill="#52433B"/>
      <rect x="-16" y="18" width="32" height="8" rx="4" fill="#F4DCAA"/>
      ${drawStampOverlay(stampId, 0, 38, 0.72)}
      ${shine}`;
  }

  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
}

function renderPotterySceneSvg(sceneId = 'pottery_workshop') {
  const fId = `p83_sc_${sceneId}_paper`;
  if (sceneId === 'warm_kiln_shelf') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Sıcak Seramik Fırını ve Sergi Rafı">
      <defs>${paperFilterDef(fId)}</defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="#F7EFE2"/>
        <rect x="0" y="424" width="960" height="116" fill="#DEC8AB" stroke="${INK}" stroke-width="4"/>
        <!-- Wooden display shelves -->
        <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
          <rect x="64" y="176" width="440" height="22" rx="8" fill="#C79667"/>
          <rect x="64" y="324" width="440" height="22" rx="8" fill="#C79667"/>
        </g>
        ${drawCeramicVessel('cozy_mug', 'terracotta', 'heart', 148, 134, 0.72, true)}
        ${drawCeramicVessel('story_bowl', 'sage', 'leaf', 284, 136, 0.72, true)}
        ${drawCeramicVessel('bird_house', 'lavender', 'star', 422, 134, 0.72, true)}
        ${drawCeramicVessel('flower_pot', 'honey', 'polka', 214, 282, 0.74, true)}
        ${drawCeramicVessel('cozy_mug', 'sage', 'star', 368, 282, 0.72, true)}
        <!-- Cozy arched brick kiln -->
        <g transform="translate(570,118)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
          <path d="M24 306 V136 Q24 22 158 22 Q292 22 292 136 V306 Z" fill="#D57B5A"/>
          <path d="M74 306 V164 Q74 96 158 96 Q242 96 242 164 V306 Z" fill="#FFF3D1"/>
          <ellipse cx="158" cy="242" rx="64" ry="44" fill="#F9BE62" opacity="0.65" stroke="none"/>
          <rect x="128" y="0" width="60" height="36" rx="8" fill="#C46B4C"/>
        </g>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Güneşli Kil ve Çömlek Atölyesi">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="#FAF2E4"/>
      <!-- Sunlit window -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="78" y="54" width="236" height="214" rx="18" fill="#DDF0FB"/>
        <line x1="196" y1="54" x2="196" y2="268"/>
        <line x1="78" y1="162" x2="314" y2="162"/>
        <circle cx="132" cy="108" r="24" fill="#FBE08A"/>
      </g>
      <!-- Studio table -->
      <rect x="0" y="388" width="960" height="152" fill="#D8BC98" stroke="${INK}" stroke-width="4"/>
      <!-- Pottery wheel -->
      <g transform="translate(480,368)" stroke="${INK}" stroke-width="4">
        <rect x="-120" y="22" width="240" height="58" rx="16" fill="#B58559"/>
        <ellipse cx="0" cy="16" rx="134" ry="26" fill="#E3C39C"/>
        <ellipse cx="0" cy="8" rx="112" ry="18" fill="#F0D8B8"/>
      </g>
      ${drawCeramicVessel('cozy_mug', 'terracotta', 'heart', 480, 314, 1.05, false)}
      <!-- Glaze jars on right -->
      <g transform="translate(724,334)" stroke="${INK}" stroke-width="3.5">
        <rect x="0" y="0" width="42" height="54" rx="10" fill="#DA7F5A"/>
        <rect x="54" y="6" width="42" height="48" rx="10" fill="#7FA985"/>
        <rect x="108" y="2" width="42" height="52" rx="10" fill="#A790C8"/>
        <rect x="162" y="8" width="42" height="46" rx="10" fill="#E8B852"/>
      </g>
    </g>
  </svg>`;
}

function renderPotteryShapeSvg(shapeId = 'cozy_mug', glazeId = 'terracotta', stampId = 'heart', fired = true) {
  const fId = `p83_sh_${shapeId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${shapeId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF3E8"/>
      <ellipse cx="160" cy="244" rx="82" ry="18" fill="#DFCEB7"/>
      ${drawCeramicVessel(shapeId, glazeId, stampId, 160, 162, 1.25, fired)}
    </g>
  </svg>`;
}

function renderPotteryStampBadgeSvg(stampId = 'star') {
  const fId = `p83_st_${stampId}_paper`;
  const bg = { star: '#FBF2DC', heart: '#FCEEEB', polka: '#EEF5EC', leaf: '#F1ECF9' }[stampId] || '#FAF3E8';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${stampId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="${bg}"/>
      <circle cx="160" cy="160" r="88" fill="#D99870" stroke="${INK}" stroke-width="5"/>
      <circle cx="160" cy="160" r="70" fill="#E8B490" stroke="${INK}" stroke-width="3"/>
      ${drawStampOverlay(stampId, 160, 160, 2.1)}
    </g>
  </svg>`;
}

/**
 * @param {{ shapeId?: string, glazeId?: string, stampId?: string, wheelSpinning?: boolean, kilnFired?: boolean, shelfItems?: Array<{ shapeId: string, glazeId: string, stampId: string }> }} [opts]
 */
function renderPotteryWheelStageSvg({
  shapeId = 'cozy_mug',
  glazeId = 'terracotta',
  stampId = 'star',
  wheelSpinning = false,
  kilnFired = false,
  shelfItems = [],
} = {}) {
  const fId = `p83_stage_${shapeId}_${glazeId}_paper`;
  const shelfMarkup = shelfItems
    .slice(0, 4)
    .map((item, idx) => drawCeramicVessel(item.shapeId, item.glazeId, item.stampId, 118 + idx * 96, 134, 0.54, true))
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Sihirli Çömlekçi Çarkı Canlı Sahnesi">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="#FAF2E4"/>
      <!-- Top display shelf -->
      <rect x="52" y="166" width="420" height="18" rx="8" fill="#C79667" stroke="${INK}" stroke-width="3.5"/>
      ${shelfMarkup || `<text x="262" y="148" text-anchor="middle" fill="#8B7A6C" font-size="16" font-family="sans-serif">Pişen seramikler bu rafa dizilir</text>`}
      <!-- Warm kiln on right -->
      <g transform="translate(658,136)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <path d="M18 264 V116 Q18 22 126 22 Q234 22 234 116 V264 Z" fill="#D57B5A"/>
        <path d="M56 264 V142 Q56 84 126 84 Q196 84 196 142 V264 Z" fill="${kilnFired ? '#FFE699' : '#6A584C'}"/>
        ${kilnFired ? `<circle cx="126" cy="184" r="44" fill="#F8B44B" opacity="0.6" stroke="none"/>` : ''}
        <text x="126" y="64" text-anchor="middle" fill="#FFFDF8" stroke="none" font-size="15" font-weight="bold" font-family="sans-serif">${kilnFired ? 'SICAK FIRIN AÇIK' : 'SERAMİK FIRINI'}</text>
      </g>
      <!-- Bench -->
      <rect x="0" y="396" width="960" height="144" fill="#DEC4A2" stroke="${INK}" stroke-width="4"/>
      <!-- Pottery wheel -->
      <g transform="translate(362,388)" stroke="${INK}" stroke-width="4">
        <rect x="-126" y="18" width="252" height="56" rx="16" fill="#B58559"/>
        <ellipse cx="0" cy="14" rx="142" ry="26" fill="#E6C7A0"/>
        <ellipse cx="0" cy="6" rx="116" ry="18" fill="#F4DFC2"/>
        ${wheelSpinning ? `<path d="M-158 6 Q-140 -16 -110 -12" fill="none" stroke="#C86D4A" stroke-width="4" stroke-linecap="round"/>
          <path d="M158 6 Q140 -16 110 -12" fill="none" stroke="#C86D4A" stroke-width="4" stroke-linecap="round"/>` : ''}
      </g>
      <!-- Active clay piece on wheel -->
      ${drawCeramicVessel(shapeId, glazeId, stampId, 362, 324, 1.15, kilnFired)}
      ${kilnFired ? `<g fill="#F8D264" stroke="${INK}" stroke-width="2.5">
        <path d="M262 240 L268 252 L280 254 L270 262 L273 274 L262 268 L251 274 L254 262 L244 254 L256 252 Z"/>
        <path d="M466 232 L471 242 L482 244 L474 251 L476 262 L466 256 L456 262 L458 251 L450 244 L461 242 Z"/>
      </g>` : ''}
    </g>
  </svg>`;
}

function playClaySpinCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [293.66, 349.23, 440].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  } catch {
    // ignore
  }
}

function playStampTapCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.13, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    // ignore
  }
}

function playKilnChimeCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [587.33, 739.99, 880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch {
    // ignore
  }
}

function getMagicPotteryAssets() {
  return [
    ...POTTERY_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderPotterySceneSvg(s.id),
    })),
    ...POTTERY_SHAPES_4.map((sh) => ({
      id: `shape_${sh.id}`,
      filename: `shape-${sh.id.replace(/_/g, '-')}.svg`,
      title: sh.titleTr,
      category: 'pottery-shape',
      viewBox: '0 0 320 320',
      svg: renderPotteryShapeSvg(sh.id, sh.defaultGlaze, sh.defaultStamp, true),
    })),
    ...POTTERY_STAMPS_4.map((st) => ({
      id: `stamp_${st.id}`,
      filename: `stamp-${st.id.replace(/_/g, '-')}.svg`,
      title: st.titleTr,
      category: 'pottery-stamp',
      viewBox: '0 0 320 320',
      svg: renderPotteryStampBadgeSvg(st.id),
    })),
  ];
}

if(typeof window!=='undefined')window.BDS_PACK83={POTTERY_SCENES_2,POTTERY_SHAPES_4,POTTERY_GLAZES_4,POTTERY_STAMPS_4,renderPotterySceneSvg,renderPotteryShapeSvg,renderPotteryStampBadgeSvg,renderPotteryWheelStageSvg,playClaySpinCue,playStampTapCue,playKilnChimeCue,getMagicPotteryAssets};

})();
// ---- 84-cicekci-dukkani-ve-sevgi-buketi-v2 (florist-bouquet-studio-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 84 — Çiçekçi Dükkânı & Sevgi Buketi Atölyesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, downloadable 1200x850 Love Bouquet Gift Card (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const FLORIST_SCENES_2 = [
  {
    id: 'sunny_florist_shop',
    titleTr: 'Güneşli Çiçekçi Dükkânı',
    titleEn: 'Sunny Florist Shop',
    subtitleTr: 'Taze mevsim çiçekleri ve kurdeleler masada hazır!',
  },
  {
    id: 'ribbon_wrapping_desk',
    titleTr: 'Kurdeleli Buket Masası',
    titleEn: 'Ribbon Bouquet Wrapping Desk',
    subtitleTr: 'Sevdiklerine özel sevgi buketi ve hediye kartı hazırla.',
  },
];

const SEASONAL_FLOWERS_4 = [
  { id: 'tulip', titleTr: 'Pembe Lale', titleEn: 'Pink Tulip', color: '#E97D90' },
  { id: 'daisy', titleTr: 'Güneş Papatyası', titleEn: 'Sunny Daisy', color: '#F6D258' },
  { id: 'lavender', titleTr: 'Mis Lavanta', titleEn: 'Sweet Lavender', color: '#9F86C9' },
  { id: 'sunflower', titleTr: 'Neşeli Ayçiçeği', titleEn: 'Happy Sunflower', color: '#EDA73B' },
];

const BOUQUET_VASES_4 = [
  { id: 'wicker_basket', titleTr: 'Hasır Sepet', titleEn: 'Wicker Basket', color: '#D8A972' },
  { id: 'cream_pitcher', titleTr: 'Krem Sürahi', titleEn: 'Cream Pitcher', color: '#F4EAE0' },
  { id: 'kraft_wrap', titleTr: 'Kurdeleli Kâğıt', titleEn: 'Ribboned Paper', color: '#E3C39C' },
  { id: 'glass_jar', titleTr: 'Pırıltılı Kavanoz', titleEn: 'Sparkle Jar', color: '#CBE7F4' },
];

const GIFT_RECIPIENTS_4 = [
  {
    id: 'mom',
    titleTr: 'Anneciğime',
    titleEn: 'For Mom',
    noteTr: 'Sana bahçemin en güzel çiçeklerini topladım!',
    noteEn: 'I picked my prettiest garden flowers for you!',
  },
  {
    id: 'dad',
    titleTr: 'Babacığıma',
    titleEn: 'For Dad',
    noteTr: 'Seninle her gün güneş gibi sıcacık!',
    noteEn: 'Every day with you feels warm like sunshine!',
  },
  {
    id: 'grandparents',
    titleTr: 'Büyükanneme & Dedeme',
    titleEn: 'For Grandma & Grandpa',
    noteTr: 'Sizi kocaman seviyorum, mis kokulu buketim sizin!',
    noteEn: 'I love you so much, this fragrant bouquet is for you!',
  },
  {
    id: 'friend',
    titleTr: 'En İyi Arkadaşıma',
    titleEn: 'For My Best Friend',
    noteTr: 'Birlikte oyun oynamak dünyanın en güzel şeyi!',
    noteEn: 'Playing together is the happiest thing in the world!',
  },
];

function drawFlowerHead(flowerId, x, y, scale = 1, angle = 0) {
  let head = '';
  if (flowerId === 'tulip') {
    head = `
      <path d="M0 0 C-24 -6 -28 -36 -14 -50 L0 -34 L14 -50 C28 -36 24 -6 0 0 Z" fill="#E97D90"/>
      <path d="M-12 -36 Q0 -56 12 -36" fill="#F4A0AE"/>`;
  } else if (flowerId === 'daisy') {
    head = `
      <g fill="#FFFDF8">
        <ellipse cx="0" cy="-22" rx="9" ry="16"/>
        <ellipse cx="20" cy="-8" rx="9" ry="16" transform="rotate(72 20 -8)"/>
        <ellipse cx="13" cy="18" rx="9" ry="16" transform="rotate(144 13 18)"/>
        <ellipse cx="-13" cy="18" rx="9" ry="16" transform="rotate(216 -13 18)"/>
        <ellipse cx="-20" cy="-8" rx="9" ry="16" transform="rotate(288 -20 -8)"/>
      </g>
      <circle cx="0" cy="0" r="14" fill="#F6D258"/>`;
  } else if (flowerId === 'lavender') {
    head = `
      <g fill="#A288CC">
        <ellipse cx="0" cy="-42" rx="8" ry="11"/>
        <ellipse cx="-10" cy="-26" rx="8" ry="10"/>
        <ellipse cx="10" cy="-26" rx="8" ry="10"/>
        <ellipse cx="-11" cy="-10" rx="8" ry="10"/>
        <ellipse cx="11" cy="-10" rx="8" ry="10"/>
        <ellipse cx="0" cy="4" rx="9" ry="10"/>
      </g>`;
  } else {
    head = `
      <g fill="#F6C851">
        <circle cx="0" cy="-24" r="12"/>
        <circle cx="22" cy="-12" r="12"/>
        <circle cx="22" cy="12" r="12"/>
        <circle cx="0" cy="24" r="12"/>
        <circle cx="-22" cy="12" r="12"/>
        <circle cx="-22" cy="-12" r="12"/>
      </g>
      <circle cx="0" cy="0" r="18" fill="#8C593B"/>`;
  }

  return `<g transform="translate(${x},${y}) rotate(${angle}) scale(${scale})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="0" y1="0" x2="0" y2="112" stroke="#629B59" stroke-width="7"/>
    <path d="M0 64 Q-26 50 -20 34 Q-4 40 0 64 Z" fill="#88BC7B"/>
    <path d="M0 78 Q26 66 20 50 Q4 54 0 78 Z" fill="#7AB06E"/>
    ${head}
  </g>`;
}

function drawVaseVessel(vaseId, cx, cy, scale = 1) {
  let body = '';
  if (vaseId === 'wicker_basket') {
    body = `
      <path d="M-76 -16 H76 L60 66 Q56 80 0 80 Q-56 80 -60 66 Z" fill="#D8A972"/>
      <rect x="-82" y="-30" width="164" height="20" rx="10" fill="#E6BE8A"/>
      <line x1="-54" y1="8" x2="54" y2="8" stroke-width="3"/>
      <line x1="-48" y1="36" x2="48" y2="36" stroke-width="3"/>
      <line x1="-26" y1="-10" x2="-22" y2="74" stroke-width="3"/>
      <line x1="26" y1="-10" x2="22" y2="74" stroke-width="3"/>`;
  } else if (vaseId === 'cream_pitcher') {
    body = `
      <path d="M54 -28 Q92 -28 92 8 Q92 44 52 44" fill="none" stroke="#F4EAE0" stroke-width="14"/>
      <path d="M54 -28 Q92 -28 92 8 Q92 44 52 44" fill="none" stroke="${INK}" stroke-width="4"/>
      <path d="M-50 -48 H50 L62 46 Q62 80 0 80 Q-62 80 -62 46 Z" fill="#FAF2E8"/>
      <path d="M-48 16 H48" stroke="#E57A6B" stroke-width="8"/>`;
  } else if (vaseId === 'kraft_wrap') {
    body = `
      <polygon points="-78,-36 78,-36 26,82 -26,82" fill="#E3C39C"/>
      <path d="M-38 22 H38" stroke="#E57A6B" stroke-width="12"/>
      <ellipse cx="-16" cy="22" rx="16" ry="10" fill="#EB8C7D"/>
      <ellipse cx="16" cy="22" rx="16" ry="10" fill="#EB8C7D"/>
      <circle cx="0" cy="22" r="8" fill="#F8D87B"/>`;
  } else {
    body = `
      <rect x="-58" y="-32" width="116" height="112" rx="28" fill="#D5EDF8" opacity="0.9"/>
      <rect x="-46" y="-48" width="92" height="18" rx="8" fill="#E6F5FC"/>
      <path d="M-34 -8 V56" stroke="#FFFDF8" stroke-width="6" opacity="0.8"/>
      <path d="M-54 12 H54" stroke="#E89D72" stroke-width="8"/>`;
  }

  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
}

function renderFloristSceneSvg(sceneId = 'sunny_florist_shop') {
  const fId = `p84_sc_${sceneId}_paper`;
  if (sceneId === 'ribbon_wrapping_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Kurdeleli Buket Masası">
      <defs>${paperFilterDef(fId)}</defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="#FAF4EA"/>
        <rect x="0" y="346" width="960" height="194" fill="#DFC5A4" stroke="${INK}" stroke-width="4"/>
        <!-- Ribbon spools -->
        <g transform="translate(112,286)" stroke="${INK}" stroke-width="3.5">
          <rect x="0" y="0" width="44" height="60" rx="8" fill="#EB887A"/>
          <rect x="64" y="8" width="44" height="52" rx="8" fill="#8BBF88"/>
          <rect x="128" y="4" width="44" height="56" rx="8" fill="#F3CC68"/>
        </g>
        <!-- Sample bouquet -->
        ${drawFlowerHead('tulip', 450, 210, 0.9, -18)}
        ${drawFlowerHead('daisy', 482, 186, 0.95, 0)}
        ${drawFlowerHead('sunflower', 518, 212, 0.9, 18)}
        ${drawVaseVessel('kraft_wrap', 484, 336, 1.0)}
        <!-- Gift note card -->
        <g transform="translate(692,286) rotate(6)" stroke="${INK}" stroke-width="3.5">
          <rect x="0" y="0" width="154" height="106" rx="14" fill="#FFFDF8"/>
          <path d="M77 44 C64 32 64 20 72 20 C75 20 77 24 77 25 C77 24 79 20 82 20 C90 20 90 32 77 44 Z" fill="#EB8277"/>
          <line x1="28" y1="68" x2="126" y2="68"/>
          <line x1="42" y1="84" x2="112" y2="84"/>
        </g>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Güneşli Çiçekçi Dükkânı">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="#EFF7EC"/>
      <!-- Striped pastel awning -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <path d="M0 0 H960 V86 Q912 114 864 86 Q816 114 768 86 Q720 114 672 86 Q624 114 576 86 Q528 114 480 86 Q432 114 384 86 Q336 114 288 86 Q240 114 192 86 Q144 114 96 86 Q48 114 0 86 Z" fill="#F29587"/>
        <rect x="96" y="0" width="96" height="86" fill="#FFFDF8"/>
        <rect x="288" y="0" width="96" height="86" fill="#FFFDF8"/>
        <rect x="480" y="0" width="96" height="86" fill="#FFFDF8"/>
        <rect x="672" y="0" width="96" height="86" fill="#FFFDF8"/>
        <rect x="864" y="0" width="96" height="86" fill="#FFFDF8"/>
      </g>
      <!-- Counter -->
      <rect x="0" y="388" width="960" height="152" fill="#DFC39F" stroke="${INK}" stroke-width="4"/>
      ${drawFlowerHead('tulip', 210, 260, 0.9, -10)}
      ${drawFlowerHead('daisy', 260, 252, 0.9, 10)}
      ${drawVaseVessel('wicker_basket', 235, 368, 0.92)}
      ${drawFlowerHead('lavender', 690, 250, 0.9, -12)}
      ${drawFlowerHead('sunflower', 742, 254, 0.9, 12)}
      ${drawVaseVessel('cream_pitcher', 716, 368, 0.92)}
    </g>
  </svg>`;
}

function renderFlowerStemSvg(flowerId = 'tulip') {
  const fId = `p84_fl_${flowerId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${flowerId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF5EA"/>
      ${drawFlowerHead(flowerId, 160, 134, 1.45, 0)}
    </g>
  </svg>`;
}

function renderVaseOptionSvg(vaseId = 'wicker_basket') {
  const fId = `p84_vs_${vaseId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${vaseId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#F8F2E8"/>
      ${drawVaseVessel(vaseId, 160, 174, 1.25)}
    </g>
  </svg>`;
}

const BOUQUET_SLOTS = [
  { x: 480, y: 174, angle: 0 },
  { x: 422, y: 194, angle: -18 },
  { x: 538, y: 194, angle: 18 },
  { x: 374, y: 224, angle: -30 },
  { x: 586, y: 224, angle: 30 },
  { x: 480, y: 136, angle: 4 },
];

function renderBouquetStageSvg({
  vaseId = 'wicker_basket',
  flowerIds = ['tulip', 'daisy', 'sunflower'],
  watered = false,
  recipientId = 'mom',
} = {}) {
  const fId = `p84_stage_${vaseId}_paper`;
  const rec = GIFT_RECIPIENTS_4.find((r) => r.id === recipientId) || GIFT_RECIPIENTS_4[0];
  const flowersMarkup = flowerIds
    .slice(0, 6)
    .map((fl, idx) => {
      const slot = BOUQUET_SLOTS[idx % BOUQUET_SLOTS.length];
      return drawFlowerHead(fl, slot.x, slot.y, 1.0, slot.angle);
    })
    .join('');

  const dropsMarkup = watered
    ? `<g fill="#8AD0F2" stroke="${INK}" stroke-width="2.5">
        <path d="M352 138 Q362 154 352 162 Q342 154 352 138 Z"/>
        <path d="M446 96 Q456 112 446 120 Q436 112 446 96 Z"/>
        <path d="M562 114 Q572 130 562 138 Q552 130 562 114 Z"/>
        <path d="M624 166 Q634 182 624 190 Q614 182 624 166 Z"/>
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Sevgi Buketi Canlı Sahnesi">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="#F4F8EF"/>
      <!-- Soft pastel wall arch -->
      <path d="M180 410 V210 Q180 62 480 62 Q780 62 780 210 V410 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      <!-- Florist wooden bench -->
      <rect x="0" y="402" width="960" height="138" fill="#DFC39F" stroke="${INK}" stroke-width="4"/>
      ${flowersMarkup || `<text x="480" y="250" text-anchor="middle" fill="#8B7A6C" font-size="20" font-family="sans-serif">Buketine çiçek eklemek için aşağıdan seç</text>`}
      ${drawVaseVessel(vaseId, 480, 356, 1.18)}
      ${dropsMarkup}
      <!-- Attached hanging gift tag -->
      <g transform="translate(652,324) rotate(-5)" stroke="${INK}" stroke-width="3.5">
        <rect x="0" y="0" width="218" height="92" rx="16" fill="#FFFDF8"/>
        <circle cx="18" cy="46" r="6" fill="#E57A6B"/>
        <text x="116" y="40" text-anchor="middle" fill="${INK}" stroke="none" font-size="16" font-weight="bold" font-family="sans-serif">${escapeXml(rec.titleTr)}</text>
        <text x="116" y="66" text-anchor="middle" fill="#78685D" stroke="none" font-size="12" font-family="sans-serif">Sevgi Buketi Notu</text>
      </g>
    </g>
  </svg>`;
}

function buildLoveBouquetCardSvg({
  childName = 'Minik Kâşif',
  vaseId = 'wicker_basket',
  flowerIds = ['tulip', 'daisy', 'lavender', 'sunflower'],
  recipientId = 'mom',
  lang = 'tr',
} = {}) {
  const rec = GIFT_RECIPIENTS_4.find((r) => r.id === recipientId) || GIFT_RECIPIENTS_4[0];
  const recipientTitle = lang === 'en' ? rec.titleEn : rec.titleTr;
  const noteText = lang === 'en' ? rec.noteEn : rec.noteTr;
  const safeName = escapeXml(childName || 'Minik Kâşif');
  const subtitle = lang === 'en' ? `Handmade with love by ${safeName}` : `${safeName} tarafından sevgiyle hazırlandı`;
  const footerLine = lang === 'en' ? 'Boya · Duy · Söyle · Love Bouquet Keepsake Card' : 'Boya · Duy · Söyle · Sevgi Buketi Hatıra Kartı';

  const cardSlots = [
    { x: 350, y: 344, angle: 0 },
    { x: 292, y: 364, angle: -18 },
    { x: 408, y: 364, angle: 18 },
    { x: 248, y: 394, angle: -28 },
    { x: 452, y: 394, angle: 28 },
    { x: 350, y: 304, angle: 4 },
  ];

  const flowersMarkup = (flowerIds.length ? flowerIds : ['tulip', 'daisy', 'sunflower'])
    .slice(0, 6)
    .map((fl, idx) => {
      const slot = cardSlots[idx % cardSlots.length];
      return drawFlowerHead(fl, slot.x, slot.y, 1.15, slot.angle);
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-label="Sevgi Buketi Hediye Kartı">
    <defs>${paperFilterDef('p84_giftcard_paper')}</defs>
    <g filter="url(#p84_giftcard_paper)">
      <rect width="1200" height="850" fill="#FAF5EA"/>
      <rect x="34" y="34" width="1132" height="782" rx="36" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="742" rx="26" fill="none" stroke="#DFC8A8" stroke-width="4" stroke-dasharray="14 10"/>
      <!-- Left floral medallion stage -->
      <circle cx="350" cy="435" r="244" fill="#F2F7EE" stroke="#DCE8D6" stroke-width="4"/>
      ${flowersMarkup}
      ${drawVaseVessel(vaseId, 350, 548, 1.38)}
      <!-- Right editorial greeting message -->
      <text x="858" y="210" text-anchor="middle" fill="#6FA07A" font-size="22" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'SEASONAL FLOWER GIFT' : 'MEVSİM ÇİÇEKLERİ HEDİYESİ'}</text>
      <text x="858" y="294" text-anchor="middle" fill="${INK}" font-size="50" font-weight="800" font-family="Georgia, serif">${escapeXml(recipientTitle)}</text>
      <line x1="690" y1="330" x2="1026" y2="330" stroke="#E5D5BE" stroke-width="4" stroke-linecap="round"/>
      <text x="858" y="408" text-anchor="middle" fill="#5A4B42" font-size="26" font-family="sans-serif">${escapeXml(noteText)}</text>
      <!-- Heart seal -->
      <g transform="translate(858,522)" stroke="${INK}" stroke-width="4">
        <circle cx="0" cy="0" r="54" fill="#FBE5A4"/>
        <path d="M0 24 C-30 4 -30 -20 -11 -20 C-3 -20 0 -12 0 -10 C0 -12 3 -20 11 -20 C30 -20 30 4 0 24 Z" fill="#E97D90"/>
      </g>
      <text x="858" y="636" text-anchor="middle" fill="${INK}" font-size="28" font-weight="700" font-family="sans-serif">${subtitle}</text>
      <text x="600" y="756" text-anchor="middle" fill="#8C7B6E" font-size="18" font-family="sans-serif">${footerLine}</text>
    </g>
  </svg>`;
}

function playFlowerPickCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(659.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {
    // ignore
  }
}

function playWaterSprinkleCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [784, 987.77, 1174.66, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.065;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  } catch {
    // ignore
  }
}

function playBouquetGiftChime(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.34);
    });
  } catch {
    // ignore
  }
}

function getFloristBouquetAssets() {
  return [
    ...FLORIST_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderFloristSceneSvg(s.id),
    })),
    ...SEASONAL_FLOWERS_4.map((f) => ({
      id: `flower_${f.id}`,
      filename: `flower-${f.id.replace(/_/g, '-')}.svg`,
      title: f.titleTr,
      category: 'seasonal-flower',
      viewBox: '0 0 320 320',
      svg: renderFlowerStemSvg(f.id),
    })),
    ...BOUQUET_VASES_4.map((v) => ({
      id: `vase_${v.id}`,
      filename: `vase-${v.id.replace(/_/g, '-')}.svg`,
      title: v.titleTr,
      category: 'bouquet-vase',
      viewBox: '0 0 320 320',
      svg: renderVaseOptionSvg(v.id),
    })),
  ];
}

if(typeof window!=='undefined')window.BDS_PACK84={FLORIST_SCENES_2,SEASONAL_FLOWERS_4,BOUQUET_VASES_4,GIFT_RECIPIENTS_4,renderFloristSceneSvg,renderFlowerStemSvg,renderVaseOptionSvg,renderBouquetStageSvg,buildLoveBouquetCardSvg,playFlowerPickCue,playWaterSprinkleCue,playBouquetGiftChime,getFloristBouquetAssets};

})();
// ---- 85-deniz-feneri-ve-minik-kaptan-v2 (lighthouse-harbor-captain-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 85 — Deniz Feneri & Minik Kaptan Limanı UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, warm coastal gouache pastels.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const LIGHTHOUSE_SCENES_2 = [
  {
    id: 'golden_harbor',
    titleTr: 'Gün Batımı Deniz Feneri Limanı',
    titleEn: 'Sunset Lighthouse Harbor',
    subtitleTr: 'Sıcak fener ışığı küçük teknelere güvenle yol gösterir!',
  },
  {
    id: 'starlit_beacon_bay',
    titleTr: 'Yıldızlı Sakin Kaptan Koyu',
    titleEn: 'Starlit Calm Captain Bay',
    subtitleTr: 'Dost yelkenliler dalgalar üzerinde neşeyle süzülür.',
  },
];

const HARBOR_BOATS_4 = [
  {
    id: 'blue_sailboat',
    titleTr: 'Mavi Yelkenli',
    titleEn: 'Blue Sailboat',
    hullColor: '#5B98BD',
    sailColor: '#FFFDF8',
    stampId: 'seagull',
    lineTr: 'Mavi Yelkenli fener ışığını gördü ve güvenle iskeleye yanaştı!',
    lineEn: 'The Blue Sailboat saw the beacon and docked safely at the pier!',
  },
  {
    id: 'yellow_fisher',
    titleTr: 'Sarı Balıkçı',
    titleEn: 'Sunny Fisher Boat',
    hullColor: '#EAB952',
    sailColor: '#FCE8B2',
    stampId: 'lighthouse',
    lineTr: 'Sarı Balıkçı sakin dalgalarla limana ulaştı, aferin kaptan!',
    lineEn: 'The Sunny Fisher Boat sailed gently into harbor, well done captain!',
  },
  {
    id: 'red_tugboat',
    titleTr: 'Kırmızı Römorkör',
    titleEn: 'Friendly Red Tugboat',
    hullColor: '#DF6F59',
    sailColor: '#FAD7CC',
    stampId: 'compass',
    lineTr: 'Kırmızı Römorkör düdüğünü öttürdü ve dostça selam verdi!',
    lineEn: 'The Friendly Red Tugboat tooted its horn and waved hello!',
  },
  {
    id: 'green_explorer',
    titleTr: 'Yeşil Kâşif',
    titleEn: 'Green Explorer Boat',
    hullColor: '#6EA37D',
    sailColor: '#E1F0E4',
    stampId: 'anchor',
    lineTr: 'Yeşil Kâşif pusulasıyla yolunu buldu ve liman damgasını kazandı!',
    lineEn: 'The Green Explorer found its way with the compass and earned a stamp!',
  },
];

const SAIL_EMBLEMS_4 = [
  { id: 'star', titleTr: 'Yıldız Arması', titleEn: 'Star Emblem' },
  { id: 'whale', titleTr: 'Balina Arması', titleEn: 'Whale Emblem' },
  { id: 'sun', titleTr: 'Güneş Arması', titleEn: 'Sun Emblem' },
  { id: 'heart', titleTr: 'Kalp Arması', titleEn: 'Heart Emblem' },
];

const HARBOR_STAMPS_4 = [
  { id: 'seagull', titleTr: 'Martı Damgası', titleEn: 'Seagull Stamp', accent: '#69A4C7' },
  { id: 'lighthouse', titleTr: 'Deniz Feneri Damgası', titleEn: 'Lighthouse Stamp', accent: '#DF6F59' },
  { id: 'compass', titleTr: 'Pusula Damgası', titleEn: 'Compass Stamp', accent: '#E4B24B' },
  { id: 'anchor', titleTr: 'Çapa Damgası', titleEn: 'Anchor Stamp', accent: '#6FA07A' },
];

function drawSailEmblem(emblemId, cx, cy, scale = 1) {
  if (emblemId === 'star') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#F6CA58" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z"/>
    </g>`;
  }
  if (emblemId === 'whale') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#78B4D6" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path d="M-16 4 Q-16 -10 2 -10 Q14 -10 16 2 Q16 10 -4 10 Q-14 10 -16 4 Z"/>
      <path d="M14 2 L22 -6 L20 6 Z"/>
    </g>`;
  }
  if (emblemId === 'sun') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#F6C851" stroke="${INK}" stroke-width="2.5">
      <circle cx="0" cy="0" r="10"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#EB8277" stroke="${INK}" stroke-width="2.5">
    <path d="M0 12 C-16 1 -16 -12 -6 -12 C-2 -12 0 -7 0 -6 C0 -7 2 -12 6 -12 C16 -12 16 1 0 12 Z"/>
  </g>`;
}

function drawBoatFigure(boatId, cx, cy, scale = 1, emblemId = 'star') {
  const b = HARBOR_BOATS_4.find((item) => item.id === boatId) || HARBOR_BOATS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- Mast -->
    <line x1="0" y1="0" x2="0" y2="-104" stroke="#8C623D" stroke-width="6"/>
    <!-- Main sail -->
    <path d="M4 -98 Q64 -62 56 -12 H4 Z" fill="${b.sailColor}"/>
    <!-- Front jib sail -->
    <path d="M-4 -86 L-44 -14 H-4 Z" fill="#FFFDF8"/>
    ${drawSailEmblem(emblemId, 26, -44, 0.9)}
    <!-- Hull -->
    <path d="M-68 -6 H68 L50 32 Q42 40 0 40 Q-42 40 -50 32 Z" fill="${b.hullColor}"/>
    <line x1="-54" y1="12" x2="54" y2="12" stroke="#FAF2E4" stroke-width="5"/>
    <!-- Cozy porthole -->
    <circle cx="-18" cy="22" r="6" fill="#FBE18B" stroke-width="2.5"/>
    <circle cx="18" cy="22" r="6" fill="#FBE18B" stroke-width="2.5"/>
  </g>`;
}

function drawLighthouseTower(x, y, scale = 1, beaconOn = true) {
  return `<g transform="translate(${x},${y}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    ${beaconOn ? `<polygon points="56,74 440,8 440,142" fill="#FBE18B" opacity="0.34" stroke="none"/>
      <polygon points="56,74 360,36 360,114" fill="#FFF3B8" opacity="0.4" stroke="none"/>` : ''}
    <!-- Rocky headland -->
    <path d="M-38 286 Q10 236 58 242 Q108 238 148 286 Z" fill="#9E9489"/>
    <!-- Striped tower -->
    <polygon points="18,248 34,92 78,92 94,248" fill="#FFFDF8"/>
    <polygon points="24,196 29,154 83,154 88,196" fill="#E06D58"/>
    <polygon points="31,126 34,92 78,92 81,126" fill="#E06D58"/>
    <!-- Lantern balcony -->
    <rect x="24" y="84" width="64" height="12" rx="5" fill="#5E524B"/>
    <rect x="34" y="48" width="44" height="36" rx="6" fill="${beaconOn ? '#FCE07E' : '#DCE7EE'}"/>
    <!-- Red dome roof -->
    <path d="M28 50 Q56 16 84 50 Z" fill="#D96B52"/>
    <circle cx="56" cy="22" r="6" fill="#F4C75C"/>
    <!-- Little wooden door -->
    <path d="M44 248 V214 Q44 204 56 204 Q68 204 68 214 V248 Z" fill="#B58152"/>
  </g>`;
}

function renderLighthouseSceneSvg(sceneId = 'golden_harbor') {
  const fId = `p85_sc_${sceneId}_paper`;
  const isNight = sceneId === 'starlit_beacon_bay';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="${sceneId}">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p85_sky_${sceneId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${isNight ? '#354361' : '#FCE0B8'}"/>
        <stop offset="100%" stop-color="${isNight ? '#576C8F' : '#FAF1DE'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p85_sky_${sceneId})"/>
      ${isNight
        ? `<circle cx="788" cy="96" r="36" fill="#FCE59B" stroke="${INK}" stroke-width="3.5"/>
           <circle cx="420" cy="84" r="5" fill="#FFFDF8"/><circle cx="540" cy="64" r="4" fill="#FFFDF8"/><circle cx="640" cy="110" r="5" fill="#FFFDF8"/>`
        : `<circle cx="776" cy="114" r="46" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>`}
      <!-- Calm sea -->
      <rect x="0" y="346" width="960" height="194" fill="${isNight ? '#4E7D9E' : '#85C0DC'}" stroke="${INK}" stroke-width="4"/>
      <path d="M0 398 Q120 378 240 398 T480 398 T720 398 T960 398" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.55" stroke-linecap="round"/>
      <path d="M60 462 Q180 442 300 462 T540 462 T780 462 T960 462" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.45" stroke-linecap="round"/>
      ${drawLighthouseTower(96, 108, 1.05, true)}
      ${drawBoatFigure('blue_sailboat', 590, 386, 1.05, 'star')}
      ${drawBoatFigure('yellow_fisher', 790, 412, 0.85, 'sun')}
    </g>
  </svg>`;
}

function renderHarborBoatSvg(boatId = 'blue_sailboat', emblemId = 'star') {
  const fId = `p85_bt_${boatId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${boatId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#ECF6FB"/>
      <path d="M0 228 Q80 210 160 228 T320 228 V320 H0 Z" fill="#9FD0E8" stroke="${INK}" stroke-width="4"/>
      ${drawBoatFigure(boatId, 160, 206, 1.25, emblemId)}
    </g>
  </svg>`;
}

function renderHarborStampSvg(stampId = 'seagull') {
  const fId = `p85_st_${stampId}_paper`;
  const st = HARBOR_STAMPS_4.find((s) => s.id === stampId) || HARBOR_STAMPS_4[0];
  const motif = {
    seagull: `<path d="M92 162 Q126 120 160 154 Q194 120 228 162" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
              <path d="M118 198 Q140 174 160 192 Q180 174 202 198" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    lighthouse: `<polygon points="140,218 148,128 172,128 180,218" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
                 <rect x="145" y="156" width="30" height="22" fill="#DF6F59" stroke="${INK}" stroke-width="3.5"/>
                 <path d="M142 128 Q160 100 178 128 Z" fill="#DF6F59" stroke="${INK}" stroke-width="4"/>`,
    compass: `<circle cx="160" cy="160" r="54" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
              <polygon points="160,116 172,160 160,204 148,160" fill="#DF6F59" stroke="${INK}" stroke-width="3.5"/>
              <circle cx="160" cy="160" r="8" fill="#F4C75C" stroke="${INK}" stroke-width="3"/>`,
    anchor: `<g stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none">
              <circle cx="160" cy="116" r="12"/>
              <line x1="160" y1="128" x2="160" y2="206"/>
              <line x1="132" y1="150" x2="188" y2="150"/>
              <path d="M118 184 Q160 228 202 184"/>
            </g>`,
  }[stampId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${st.titleTr}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF4E8"/>
      <circle cx="160" cy="160" r="106" fill="${st.accent}" opacity="0.22" stroke="${INK}" stroke-width="4" stroke-dasharray="10 8"/>
      <circle cx="160" cy="160" r="84" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      ${motif}
    </g>
  </svg>`;
}

/**
 * @param {{ beaconOn?: boolean, selectedBoatId?: string, sailEmblemId?: string, dockedBoats?: string[] }} [opts]
 */
function renderLighthouseHarborStageSvg({
  beaconOn = true,
  selectedBoatId = 'blue_sailboat',
  sailEmblemId = 'star',
  dockedBoats = [],
} = {}) {
  const fId = `p85_stage_${selectedBoatId}_paper`;
  const isDocked = dockedBoats.includes(selectedBoatId);
  const boatX = isDocked ? 378 : 698;
  const boatY = isDocked ? 396 : 386;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Deniz Feneri Canlı Liman Sahnesi">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p85_st_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${beaconOn ? '#3C4D6E' : '#DCEEFB'}"/>
        <stop offset="100%" stop-color="${beaconOn ? '#6D85A8' : '#FAF3E4'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p85_st_sky)"/>
      ${beaconOn
        ? `<circle cx="826" cy="92" r="34" fill="#FCE59B" stroke="${INK}" stroke-width="3.5"/>
           <circle cx="490" cy="72" r="4.5" fill="#FFFDF8"/><circle cx="628" cy="112" r="5" fill="#FFFDF8"/><circle cx="712" cy="68" r="4" fill="#FFFDF8"/>`
        : `<circle cx="826" cy="96" r="42" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>`}
      <!-- Sea -->
      <rect x="0" y="346" width="960" height="194" fill="${beaconOn ? '#4B7D9E' : '#85C0DC'}" stroke="${INK}" stroke-width="4"/>
      <!-- Wooden pier -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="210" y="392" width="128" height="20" rx="6" fill="#C49263"/>
        <rect x="234" y="412" width="14" height="56" fill="#9E7147"/>
        <rect x="302" y="412" width="14" height="56" fill="#9E7147"/>
      </g>
      <path d="M0 448 Q120 428 240 448 T480 448 T720 448 T960 448" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.5" stroke-linecap="round"/>
      ${drawLighthouseTower(78, 108, 1.04, beaconOn)}
      ${drawBoatFigure(selectedBoatId, boatX, boatY, 1.08, sailEmblemId)}
      ${isDocked ? `<g fill="#F9DB76" stroke="${INK}" stroke-width="3">
        <path d="M378 232 L385 246 L400 248 L389 258 L392 272 L378 264 L364 272 L367 258 L356 248 L371 246 Z"/>
      </g>` : ''}
    </g>
  </svg>`;
}

function playHarborBellCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [659.25, 987.77].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.16;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch {
    // ignore
  }
}

function playWaveDockCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // ignore
  }
}

/* speakHarborLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function getLighthouseHarborAssets() {
  return [
    ...LIGHTHOUSE_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderLighthouseSceneSvg(s.id),
    })),
    ...HARBOR_BOATS_4.map((b) => ({
      id: `boat_${b.id}`,
      filename: `boat-${b.id.replace(/_/g, '-')}.svg`,
      title: b.titleTr,
      category: 'harbor-boat',
      viewBox: '0 0 320 320',
      svg: renderHarborBoatSvg(b.id, 'star'),
    })),
    ...HARBOR_STAMPS_4.map((st) => ({
      id: `stamp_${st.id}`,
      filename: `stamp-${st.id.replace(/_/g, '-')}.svg`,
      title: st.titleTr,
      category: 'harbor-stamp',
      viewBox: '0 0 320 320',
      svg: renderHarborStampSvg(st.id),
    })),
  ];
}

if(typeof window!=='undefined')window.BDS_PACK85={LIGHTHOUSE_SCENES_2,HARBOR_BOATS_4,SAIL_EMBLEMS_4,HARBOR_STAMPS_4,renderLighthouseSceneSvg,renderHarborBoatSvg,renderHarborStampSvg,renderLighthouseHarborStageSvg,playHarborBellCue,playWaveDockCue,getLighthouseHarborAssets};

})();
// ---- 86-minik-ari-kovani-ve-cicek-bali-v2 (honeybee-hive-meadow-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 86 — Minik Arı Kovanı & Çiçek Balı Bahçesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, warm golden honey pastels, zero fear.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const BEEHIVE_SCENES_2 = [
  {
    id: 'sunny_clover_meadow',
    titleTr: 'Güneşli Kır Çiçeği & Arı Bahçesi',
    titleEn: 'Sunny Clover & Bee Meadow',
    subtitleTr: 'Gülümseyen tüylü arı çiçeklerin açmasına yardım eder!',
  },
  {
    id: 'golden_honey_corner',
    titleTr: 'Altın Çiçek Balı Kovan Köşesi',
    titleEn: 'Golden Flower Honey Hive Corner',
    subtitleTr: 'Toplanan nektarlar mis kokulu altın bala dönüşür.',
  },
];

const MEADOW_BLOSSOMS_4 = [
  {
    id: 'daisy',
    titleTr: 'Beyaz Papatya',
    titleEn: 'White Daisy',
    x: 184,
    y: 344,
    factTr: 'Papatya nektarı toplandı! Arılar polen taşıdıkça yeni papatyalar açar.',
    factEn: 'Daisy nectar collected! As bees carry pollen, new daisies bloom.',
  },
  {
    id: 'lavender',
    titleTr: 'Mor Lavanta',
    titleEn: 'Purple Lavender',
    x: 342,
    y: 326,
    factTr: 'Mis kokulu lavanta ziyaret edildi! Lavanta balı sakinleştirici kokar.',
    factEn: 'Sweet lavender visited! Lavender honey smells wonderfully calm.',
  },
  {
    id: 'linden',
    titleTr: 'Ihlamur Çiçeği',
    titleEn: 'Linden Blossom',
    x: 496,
    y: 342,
    factTr: 'Ihlamur çiçekleri gülümsedi! Minik arımız kovana altın damlalar taşıyor.',
    factEn: 'Linden blossoms smiled! Our little bee brings golden drops to the hive.',
  },
  {
    id: 'clover',
    titleTr: 'Pembe Yonca',
    titleEn: 'Pink Clover',
    x: 644,
    y: 354,
    factTr: 'Pembe yonca en tatlı nektarlardan biridir! Doğa birlikte büyür.',
    factEn: 'Pink clover holds sweet nectar! Nature grows happily together.',
  },
];

const BEE_HONEY_ITEMS_4 = [
  { id: 'fluffy_bee', titleTr: 'Dost Bal Arısı', titleEn: 'Friendly Honeybee' },
  { id: 'wooden_hive', titleTr: 'Ahşap Arı Kovanı', titleEn: 'Wooden Beehive' },
  { id: 'golden_jar', titleTr: 'Altın Bal Kavanozu', titleEn: 'Golden Honey Jar' },
  { id: 'honey_dipper', titleTr: 'Ahşap Bal Kaşığı', titleEn: 'Wooden Honey Dipper' },
];

function drawFriendlyBee(cx, cy, scale = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- Soft translucent wings -->
    <ellipse cx="-12" cy="-26" rx="18" ry="13" transform="rotate(-18 -12 -26)" fill="#FFFDF8" opacity="0.9"/>
    <ellipse cx="14" cy="-26" rx="18" ry="13" transform="rotate(18 14 -26)" fill="#FFFDF8" opacity="0.9"/>
    <!-- Fluffy oval body -->
    <ellipse cx="0" cy="0" rx="34" ry="24" fill="#F8CD56"/>
    <!-- Cozy stripes -->
    <path d="M-10 -22 V22" stroke="${INK}" stroke-width="8"/>
    <path d="M8 -22 V22" stroke="${INK}" stroke-width="8"/>
    <!-- Smiling face -->
    <circle cx="-18" cy="-4" r="3.5" fill="${INK}" stroke="none"/>
    <circle cx="-22" cy="5" r="5" fill="#F29489" opacity="0.6" stroke="none"/>
    <path d="M-24 6 Q-18 12 -12 6" fill="none" stroke-width="3"/>
    <!-- Cute antennae -->
    <path d="M-26 -16 Q-34 -32 -24 -34" fill="none" stroke-width="3"/>
    <circle cx="-24" cy="-34" r="3" fill="${INK}"/>
  </g>`;
}

function drawBlossom(blossomId, cx, cy, scale = 1, bloomed = true) {
  const s = bloomed ? scale * 1.08 : scale;
  let head = '';
  if (blossomId === 'daisy') {
    head = `<g fill="#FFFDF8">
      <ellipse cx="0" cy="-22" rx="9" ry="15"/>
      <ellipse cx="20" cy="-8" rx="9" ry="15" transform="rotate(72 20 -8)"/>
      <ellipse cx="13" cy="18" rx="9" ry="15" transform="rotate(144 13 18)"/>
      <ellipse cx="-13" cy="18" rx="9" ry="15" transform="rotate(216 -13 18)"/>
      <ellipse cx="-20" cy="-8" rx="9" ry="15" transform="rotate(288 -20 -8)"/>
    </g>
    <circle cx="0" cy="0" r="13" fill="#F6D052"/>`;
  } else if (blossomId === 'lavender') {
    head = `<g fill="#A288CC">
      <ellipse cx="0" cy="-38" rx="8" ry="11"/>
      <ellipse cx="-10" cy="-22" rx="8" ry="10"/>
      <ellipse cx="10" cy="-22" rx="8" ry="10"/>
      <ellipse cx="-10" cy="-6" rx="8" ry="10"/>
      <ellipse cx="10" cy="-6" rx="8" ry="10"/>
    </g>`;
  } else if (blossomId === 'linden') {
    head = `<g fill="#F8E28C">
      <circle cx="-14" cy="-6" r="14"/>
      <circle cx="14" cy="-6" r="14"/>
      <circle cx="0" cy="-22" r="14"/>
      <circle cx="0" cy="8" r="14"/>
    </g>
    <circle cx="0" cy="-6" r="9" fill="#9BC98C"/>`;
  } else {
    head = `<g fill="#EA8FA4">
      <circle cx="0" cy="-20" r="12"/>
      <circle cx="-16" cy="-8" r="12"/>
      <circle cx="16" cy="-8" r="12"/>
      <circle cx="-10" cy="8" r="12"/>
      <circle cx="10" cy="8" r="12"/>
      <circle cx="0" cy="-4" r="12" fill="#F5B2C1"/>
    </g>`;
  }

  return `<g transform="translate(${cx},${cy}) scale(${s})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="0" y1="6" x2="0" y2="92" stroke="#629B59" stroke-width="7"/>
    <path d="M0 54 Q-24 44 -18 30 Q-4 36 0 54 Z" fill="#88BC7B"/>
    ${head}
  </g>`;
}

function drawWoodenHive(cx, cy, scale = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <ellipse cx="0" cy="64" rx="68" ry="26" fill="#EBBF5A"/>
    <ellipse cx="0" cy="34" rx="74" ry="28" fill="#F3CD6D"/>
    <ellipse cx="0" cy="4" rx="66" ry="26" fill="#F8D882"/>
    <ellipse cx="0" cy="-26" rx="48" ry="22" fill="#FBE29B"/>
    <path d="M-16 64 V32 Q-16 18 0 18 Q16 18 16 32 V64 Z" fill="#5A463B"/>
  </g>`;
}

function drawHoneyJar(cx, cy, scale = 1, fillLevel = 4) {
  const pct = Math.max(0, Math.min(4, fillLevel)) / 4;
  const fillH = Math.round(78 * pct);
  const fillY = 46 - fillH;
  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <rect x="-46" y="-42" width="92" height="96" rx="28" fill="#FFFDF8"/>
    ${fillH > 0 ? `<rect x="-40" y="${fillY}" width="80" height="${fillH + 4}" rx="18" fill="#F2B844" stroke="none"/>` : ''}
    <rect x="-46" y="-42" width="92" height="96" rx="28" fill="none"/>
    <rect x="-38" y="-60" width="76" height="22" rx="9" fill="#E37B67"/>
    <path d="M-26 -24 V22" stroke="#FFFDF8" stroke-width="5" opacity="0.75"/>
  </g>`;
}

function renderBeehiveSceneSvg(sceneId = 'sunny_clover_meadow') {
  const fId = `p86_sc_${sceneId}_paper`;
  if (sceneId === 'golden_honey_corner') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Altın Çiçek Balı Kovan Köşesi">
      <defs>${paperFilterDef(fId)}</defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="#FBF3DF"/>
        <rect x="0" y="388" width="960" height="152" fill="#DFC39B" stroke="${INK}" stroke-width="4"/>
        ${drawWoodenHive(290, 314, 1.3)}
        ${drawHoneyJar(652, 344, 1.3, 4)}
        ${drawFriendlyBee(478, 174, 1.25)}
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Güneşli Kır Çiçeği ve Arı Bahçesi">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p86_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9EFFC"/>
        <stop offset="100%" stop-color="#FBF6E8"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p86_sky)"/>
      <circle cx="122" cy="88" r="44" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
      <path d="M0 374 Q240 330 480 366 Q720 402 960 350 V540 H0 Z" fill="#B8D99F" stroke="${INK}" stroke-width="4"/>
      ${drawBlossom('daisy', 180, 346, 0.95, true)}
      ${drawBlossom('lavender', 330, 336, 0.95, true)}
      ${drawBlossom('linden', 480, 348, 0.95, true)}
      ${drawWoodenHive(770, 306, 1.15)}
      ${drawFriendlyBee(396, 186, 1.15)}
    </g>
  </svg>`;
}

function renderMeadowBlossomSvg(blossomId = 'daisy') {
  const fId = `p86_bl_${blossomId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${blossomId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF5E8"/>
      ${drawBlossom(blossomId, 160, 146, 1.4, true)}
    </g>
  </svg>`;
}

function renderBeeItemSvg(itemId = 'fluffy_bee') {
  const fId = `p86_it_${itemId}_paper`;
  const inner = {
    fluffy_bee: drawFriendlyBee(160, 164, 1.85),
    wooden_hive: drawWoodenHive(160, 160, 1.3),
    golden_jar: drawHoneyJar(160, 174, 1.4, 4),
    honey_dipper: `<g transform="translate(160,160) rotate(-32)" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
      <rect x="-8" y="-12" width="16" height="122" rx="8" fill="#D4A16A"/>
      <ellipse cx="0" cy="-36" rx="32" ry="38" fill="#E5B46C"/>
      <line x1="-26" y1="-50" x2="26" y2="-50"/>
      <line x1="-30" y1="-36" x2="30" y2="-36"/>
      <line x1="-26" y1="-22" x2="26" y2="-22"/>
      <path d="M0 -82 Q12 -64 0 -54 Q-12 -64 0 -82 Z" fill="#F2B844"/>
    </g>`,
  }[itemId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${itemId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FBF3DF"/>
      ${inner}
    </g>
  </svg>`;
}

/**
 * @param {{ activeFlowerId?: string | null, nectarSteps?: number, visitedFlowers?: string[], jarFilled?: boolean }} [opts]
 */
function renderBeehiveMeadowStageSvg({
  activeFlowerId = null,
  nectarSteps = 0,
  visitedFlowers = [],
  jarFilled = false,
} = {}) {
  const fId = `p86_stage_${activeFlowerId || 'idle'}_paper`;
  const targetFlower = MEADOW_BLOSSOMS_4.find((f) => f.id === activeFlowerId);
  const beeX = targetFlower ? targetFlower.x : 744;
  const beeY = targetFlower ? targetFlower.y - 98 : 196;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Minik Arı Kovanı Canlı Bahçe Sahnesi">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p86_st_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9EFFC"/>
        <stop offset="100%" stop-color="#FBF6E8"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p86_st_sky)"/>
      <circle cx="110" cy="86" r="42" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
      <path d="M0 378 Q240 338 480 372 Q720 406 960 356 V540 H0 Z" fill="#B8D99F" stroke="${INK}" stroke-width="4"/>
      <!-- Dotted flight path -->
      <path d="M744 210 Q560 110 ${beeX} ${beeY}" fill="none" stroke="#E2A83B" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round"/>
      ${MEADOW_BLOSSOMS_4.map((fl) =>
        drawBlossom(fl.id, fl.x, fl.y, 0.96, visitedFlowers.includes(fl.id) || activeFlowerId === fl.id),
      ).join('')}
      ${drawWoodenHive(770, 314, 1.04)}
      ${drawHoneyJar(886, 376, 0.88, nectarSteps)}
      ${drawFriendlyBee(beeX, beeY, 1.15)}
      ${jarFilled ? `<g fill="#F9DB76" stroke="${INK}" stroke-width="3">
        <path d="M886 244 L893 258 L908 260 L897 270 L900 284 L886 276 L872 284 L875 270 L864 260 L879 258 Z"/>
      </g>` : ''}
    </g>
  </svg>`;
}

function playBeeHumChime(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 587.33, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.07;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  } catch {
    // ignore
  }
}

function playHoneyHarvestCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [587.33, 739.99, 880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.34);
    });
  } catch {
    // ignore
  }
}

/* speakBeeFact: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function getHoneybeeHiveAssets() {
  return [
    ...BEEHIVE_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderBeehiveSceneSvg(s.id),
    })),
    ...MEADOW_BLOSSOMS_4.map((b) => ({
      id: `blossom_${b.id}`,
      filename: `blossom-${b.id.replace(/_/g, '-')}.svg`,
      title: b.titleTr,
      category: 'meadow-blossom',
      viewBox: '0 0 320 320',
      svg: renderMeadowBlossomSvg(b.id),
    })),
    ...BEE_HONEY_ITEMS_4.map((it) => ({
      id: `item_${it.id}`,
      filename: `item-${it.id.replace(/_/g, '-')}.svg`,
      title: it.titleTr,
      category: 'beehive-item',
      viewBox: '0 0 320 320',
      svg: renderBeeItemSvg(it.id),
    })),
  ];
}

if(typeof window!=='undefined')window.BDS_PACK86={BEEHIVE_SCENES_2,MEADOW_BLOSSOMS_4,BEE_HONEY_ITEMS_4,renderBeehiveSceneSvg,renderMeadowBlossomSvg,renderBeeItemSvg,renderBeehiveMeadowStageSvg,playBeeHumChime,playHoneyHarvestCue,getHoneybeeHiveAssets};

})();
// ---- 87-acik-hava-masal-sinemasi-v2 (open-air-story-cinema-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 87 — Açık Hava Masal Sineması & Hatıra Bileti UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 3-frame TR/EN mini-films + downloadable 1200x640 Ticket (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const CINEMA_SCENES_2 = [
  {
    id: 'starlit_meadow_screen',
    titleTr: 'Yıldızlı Açık Hava Masal Sineması',
    titleEn: 'Starlit Open-Air Story Cinema',
    subtitleTr: 'Fenerler kısılır, masal perdesinde kısa filmler başlar!',
  },
  {
    id: 'ticket_booth_lanterns',
    titleTr: 'Sıcak Bilet Gişesi & Mısır Tezgâhı',
    titleEn: 'Cozy Ticket Booth & Popcorn Stand',
    subtitleTr: 'Hatıra biletini al ve yıldızlı battaniyeni ser.',
  },
];

const MINI_FILMS_4 = [
  {
    id: 'flying_turtle',
    titleTr: 'Uçan Kaplumbağa',
    titleEn: 'The Flying Turtle',
    accent: '#76AC82',
    frames: [
      {
        tr: 'Kare 1: Minik kaplumbağa Tospik, rengârenk balonları sırtına bağladı.',
        en: 'Frame 1: Little turtle Tospik tied colorful balloons to its cozy shell.',
      },
      {
        tr: 'Kare 2: Yumuşak rüzgârla papatya çayırının üstünde süzülmeye başladı!',
        en: 'Frame 2: A gentle breeze lifted it smoothly above the daisy meadow!',
      },
      {
        tr: 'Kare 3: Kuşlara el sallayıp akşam yemeğine tam zamanında döndü!',
        en: 'Frame 3: It waved to the birds and landed right in time for dinner!',
      },
    ],
  },
  {
    id: 'cloud_kitten',
    titleTr: 'Bulutlu Kedi',
    titleEn: 'The Cloud Kitten',
    accent: '#E9947A',
    frames: [
      {
        tr: 'Kare 1: Pamuk kedi gökyüzündeki pofuduk bir buluta tırmandı.',
        en: 'Frame 1: Cotton kitten climbed onto a fluffy white cloud.',
      },
      {
        tr: 'Kare 2: Bulutun üstünde süt rengi yıldızlarla saklambaç oynadı.',
        en: 'Frame 2: It played hide-and-seek with milky stars on the cloud.',
      },
      {
        tr: 'Kare 3: Gökkuşağı kaydırağından kayarak yumuşak yastığına kondu!',
        en: 'Frame 3: It slid down a rainbow right onto its soft pillow!',
      },
    ],
  },
  {
    id: 'dancing_bear',
    titleTr: 'Dans Eden Ayı',
    titleEn: 'The Dancing Bear',
    accent: '#C98A5B',
    frames: [
      {
        tr: 'Kare 1: Koca ayı Mırıl ormanda neşeli bir ksilofon sesi duydu.',
        en: 'Frame 1: Gentle bear Miril heard a cheerful xylophone in the woods.',
      },
      {
        tr: 'Kare 2: Papatya tacını takıp sincaplarla birlikte vals yaptı!',
        en: 'Frame 2: It wore a daisy crown and danced happily with the squirrels!',
      },
      {
        tr: 'Kare 3: Bütün orman alkışladı ve birlikte bal çayı içtiler.',
        en: 'Frame 3: The whole forest cheered and shared warm honey tea.',
      },
    ],
  },
  {
    id: 'glow_firefly',
    titleTr: 'Işıltılı Ateşböceği',
    titleEn: 'The Glowing Firefly',
    accent: '#E5B44B',
    frames: [
      {
        tr: 'Kare 1: Minik ateşböceği Pırıl akşam olunca küçük fenerini yaktı.',
        en: 'Frame 1: Little firefly Piril lit its tiny lantern at dusk.',
      },
      {
        tr: 'Kare 2: Yolunu şaşıran kirpi dostuna çam ağaçlarının arasından yol gösterdi.',
        en: 'Frame 2: It guided a friendly hedgehog through the pine trees.',
      },
      {
        tr: 'Kare 3: Kirpi sıcak yuvasına ulaştı, Pırıl gökyüzünde bir yıldız gibi parladı!',
        en: 'Frame 3: The hedgehog reached home safely as Piril twinkled bright!',
      },
    ],
  },
];

const CINEMA_SNACKS_4 = [
  { id: 'warm_popcorn', titleTr: 'Patlamış Mısır', titleEn: 'Warm Popcorn' },
  { id: 'apple_slices', titleTr: 'Elma Dilimleri', titleEn: 'Apple Slices' },
  { id: 'berry_juice', titleTr: 'Meyve Suyu', titleEn: 'Berry Juice' },
  { id: 'cozy_blanket', titleTr: 'Yıldızlı Battaniye', titleEn: 'Starry Blanket' },
];

function drawFilmArtwork(filmId, frameIdx = 0, cx = 480, cy = 228, scale = 1) {
  const offsetX = frameIdx === 0 ? -42 : frameIdx === 1 ? 0 : 42;
  const offsetY = frameIdx === 1 ? -18 : 0;

  let subject = '';
  if (filmId === 'flying_turtle') {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <!-- Balloons -->
      <line x1="0" y1="-22" x2="-22" y2="-76"/><circle cx="-24" cy="-86" r="18" fill="#EB7E6E"/>
      <line x1="0" y1="-22" x2="0" y2="-86"/><circle cx="0" cy="-98" r="19" fill="#F6D058"/>
      <line x1="0" y1="-22" x2="24" y2="-76"/><circle cx="26" cy="-86" r="18" fill="#77BBE0"/>
      <!-- Cozy turtle -->
      <path d="M-46 14 Q-46 -32 0 -32 Q46 -32 46 14 Z" fill="#76AC82"/>
      <ellipse cx="0" cy="18" rx="52" ry="14" fill="#A6CF98"/>
      <circle cx="56" cy="8" r="16" fill="#A6CF98"/>
      <circle cx="62" cy="4" r="3" fill="${INK}" stroke="none"/>
      <path d="M54 14 Q60 18 66 13" fill="none" stroke-width="2.5"/>
    </g>`;
  } else if (filmId === 'cloud_kitten') {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-66 28 Q-54 -4 -22 6 Q0 -16 30 4 Q62 -2 68 28 Q68 46 42 46 H-44 Q-68 46 -66 28 Z" fill="#FFFDF8"/>
      <circle cx="0" cy="-20" r="28" fill="#F5BE90"/>
      <path d="M-22 -36 L-26 -58 L-4 -42 Z" fill="#F5BE90"/>
      <path d="M22 -36 L26 -58 L4 -42 Z" fill="#F5BE90"/>
      <circle cx="-10" cy="-22" r="3.5" fill="${INK}" stroke="none"/>
      <circle cx="10" cy="-22" r="3.5" fill="${INK}" stroke="none"/>
      <path d="M-5 -12 Q0 -7 5 -12" fill="none"/>
    </g>`;
  } else if (filmId === 'dancing_bear') {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="24" rx="44" ry="42" fill="#C98A5B"/>
      <circle cx="0" cy="-28" r="32" fill="#D59A6C"/>
      <circle cx="-24" cy="-52" r="11" fill="#D59A6C"/>
      <circle cx="24" cy="-52" r="11" fill="#D59A6C"/>
      <ellipse cx="0" cy="-20" rx="14" ry="10" fill="#F6E2CA"/>
      <circle cx="-11" cy="-32" r="3.5" fill="${INK}" stroke="none"/>
      <circle cx="11" cy="-32" r="3.5" fill="${INK}" stroke="none"/>
      <path d="M-42 6 Q-64 -10 -54 -28" fill="none" stroke-width="12" stroke="#C98A5B"/>
      <path d="M42 6 Q64 -10 54 -28" fill="none" stroke-width="12" stroke="#C98A5B"/>
      <circle cx="-14" cy="-58" r="7" fill="#FFFDF8"/><circle cx="0" cy="-62" r="7" fill="#F8D25C"/><circle cx="14" cy="-58" r="7" fill="#FFFDF8"/>
    </g>`;
  } else {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="26" cy="8" r="34" fill="#FBE07D" opacity="0.45" stroke="none"/>
      <ellipse cx="-14" cy="-24" rx="22" ry="12" transform="rotate(-18 -14 -24)" fill="#FFFDF8"/>
      <ellipse cx="12" cy="-24" rx="22" ry="12" transform="rotate(18 12 -24)" fill="#FFFDF8"/>
      <ellipse cx="0" cy="4" rx="36" ry="22" fill="#6F8C78"/>
      <circle cx="26" cy="6" r="16" fill="#FCE072"/>
      <circle cx="-20" cy="0" r="3.5" fill="#FFFDF8" stroke="none"/>
      <path d="M-24 10 Q-16 16 -10 10" fill="none" stroke="#FFFDF8" stroke-width="2.5"/>
    </g>`;
  }

  return `<g transform="translate(${cx},${cy}) scale(${scale})">${subject}</g>`;
}

function renderCinemaSceneSvg(sceneId = 'starlit_meadow_screen') {
  const fId = `p87_sc_${sceneId}_paper`;
  if (sceneId === 'ticket_booth_lanterns') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Sıcak Bilet Gişesi ve Mısır Tezgâhı">
      <defs>${paperFilterDef(fId)}</defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="#323C56"/>
        <circle cx="140" cy="86" r="36" fill="#FCE49C" stroke="${INK}" stroke-width="3.5"/>
        <rect x="0" y="396" width="960" height="144" fill="#708C69" stroke="${INK}" stroke-width="4"/>
        <!-- Striped cozy ticket booth -->
        <g transform="translate(278,128)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
          <rect x="44" y="80" width="316" height="224" rx="16" fill="#F5E5CC"/>
          <path d="M24 88 L202 18 L380 88 Z" fill="#D96B52"/>
          <rect x="86" y="114" width="232" height="118" rx="14" fill="#FFFDF8"/>
          <rect x="74" y="230" width="256" height="18" rx="8" fill="#C99663"/>
          <text x="202" y="180" text-anchor="middle" fill="${INK}" stroke="none" font-size="26" font-weight="bold" font-family="Georgia, serif">MASAL SİNEMASI</text>
        </g>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Yıldızlı Açık Hava Masal Sineması">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="#2E364E"/>
      <circle cx="116" cy="86" r="34" fill="#FCE49C" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="842" cy="76" r="5" fill="#FFFDF8"/><circle cx="776" cy="112" r="4" fill="#FFFDF8"/><circle cx="242" cy="64" r="4" fill="#FFFDF8"/>
      <!-- Meadow hills -->
      <path d="M0 398 Q240 364 480 394 Q720 424 960 384 V540 H0 Z" fill="#6D8E66" stroke="${INK}" stroke-width="4"/>
      <!-- Wooden outdoor cinema screen -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="206" y="346" width="20" height="74" fill="#9E7147"/>
        <rect x="734" y="346" width="20" height="74" fill="#9E7147"/>
        <rect x="176" y="84" width="608" height="278" rx="22" fill="#C99663"/>
        <rect x="198" y="106" width="564" height="234" rx="14" fill="#FAF4E6"/>
      </g>
      ${drawFilmArtwork('flying_turtle', 1, 480, 232, 0.95)}
    </g>
  </svg>`;
}

function renderFilmPosterSvg(filmId = 'flying_turtle') {
  const fId = `p87_fp_${filmId}_paper`;
  const film = MINI_FILMS_4.find((f) => f.id === filmId) || MINI_FILMS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${film.titleTr}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF3E5"/>
      <rect x="20" y="20" width="280" height="280" rx="26" fill="${film.accent}" opacity="0.18" stroke="${INK}" stroke-width="4"/>
      ${drawFilmArtwork(filmId, 1, 160, 174, 1.02)}
    </g>
  </svg>`;
}

function renderCinemaSnackSvg(snackId = 'warm_popcorn') {
  const fId = `p87_sn_${snackId}_paper`;
  const inner = {
    warm_popcorn: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <circle cx="130" cy="116" r="22" fill="#FFF6D6"/><circle cx="160" cy="102" r="24" fill="#FCE59B"/><circle cx="192" cy="116" r="22" fill="#FFF6D6"/>
      <polygon points="104,132 216,132 198,250 122,250" fill="#FFFDF8"/>
      <polygon points="124,132 146,132 142,250 128,250" fill="#E06D58"/>
      <polygon points="174,132 196,132 190,250 176,250" fill="#E06D58"/>
    </g>`,
    apple_slices: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <path d="M84 184 Q160 256 236 184 Q160 202 84 184 Z" fill="#E26D5A"/>
      <path d="M98 176 Q160 232 222 176 Q160 190 98 176 Z" fill="#FFF8E6"/>
      <path d="M104 128 Q160 184 216 128 Q160 144 104 128 Z" fill="#82B676"/>
      <path d="M114 122 Q160 166 206 122 Q160 134 114 122 Z" fill="#FFF8E6"/>
    </g>`,
    berry_juice: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <line x1="176" y1="68" x2="160" y2="128" stroke="#E06D58" stroke-width="8"/>
      <polygon points="116,120 204,120 192,248 128,248" fill="#E98A9C"/>
      <rect x="110" y="108" width="100" height="18" rx="9" fill="#FFFDF8"/>
    </g>`,
    cozy_blanket: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <rect x="66" y="104" width="188" height="128" rx="22" fill="#86A4C8"/>
      <line x1="66" y1="168" x2="254" y2="168" stroke="#FAF2E4" stroke-width="8"/>
      <line x1="160" y1="104" x2="160" y2="232" stroke="#FAF2E4" stroke-width="8"/>
      <path d="M160 144 L165 158 L180 160 L169 169 L172 183 L160 175 L148 183 L151 169 L140 160 L155 158 Z" fill="#FBE08A" stroke-width="3"/>
    </g>`,
  }[snackId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${snackId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF4E8"/>
      ${inner}
    </g>
  </svg>`;
}

/**
 * @param {{ filmId?: string, frameIdx?: number, lightsDimmed?: boolean, snackId?: string }} [opts]
 */
function renderCinemaScreenStageSvg({
  filmId = 'flying_turtle',
  frameIdx = 0,
  lightsDimmed = true,
  snackId = 'warm_popcorn',
} = {}) {
  const fId = `p87_stage_${filmId}_${frameIdx}_paper`;
  const film = MINI_FILMS_4.find((f) => f.id === filmId) || MINI_FILMS_4[0];
  const skyFill = lightsDimmed ? '#2B334A' : '#4C5B7C';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Açık Hava Masal Sineması Canlı Perde">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="${skyFill}"/>
      <!-- String lanterns -->
      <path d="M0 44 Q240 88 480 48 Q720 88 960 44" fill="none" stroke="${INK}" stroke-width="3"/>
      <circle cx="140" cy="64" r="12" fill="${lightsDimmed ? '#F5C45B' : '#FFF4C2'}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="320" cy="68" r="12" fill="${lightsDimmed ? '#EB8A78' : '#FFD5CC'}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="640" cy="68" r="12" fill="${lightsDimmed ? '#9AD19A' : '#DFF5DF'}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="820" cy="64" r="12" fill="${lightsDimmed ? '#F5C45B' : '#FFF4C2'}" stroke="${INK}" stroke-width="2.5"/>
      <!-- Meadow -->
      <path d="M0 404 Q240 374 480 402 Q720 430 960 392 V540 H0 Z" fill="#698B63" stroke="${INK}" stroke-width="4"/>
      <!-- Outdoor wooden movie screen -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="196" y="344" width="22" height="78" fill="#9E7147"/>
        <rect x="742" y="344" width="22" height="78" fill="#9E7147"/>
        <rect x="166" y="88" width="628" height="274" rx="22" fill="#C99663"/>
        <rect x="188" y="108" width="584" height="234" rx="14" fill="#FAF4E6"/>
      </g>
      <!-- Active film frame -->
      ${drawFilmArtwork(filmId, frameIdx, 480, 232, 1.05)}
      <!-- Frame indicator text inside screen corner -->
      <text x="748" y="136" text-anchor="end" fill="#78685D" font-size="14" font-weight="700" font-family="sans-serif">${escapeXml(film.titleTr)} · ${frameIdx + 1}/3</text>
      <!-- Cozy meadow blanket & snack corner -->
      <rect x="330" y="428" width="300" height="84" rx="18" fill="#89A7CB" stroke="${INK}" stroke-width="3.5"/>
      <text x="480" y="476" text-anchor="middle" fill="#FFFDF8" font-size="16" font-weight="700" font-family="sans-serif">
        İkram: ${escapeXml(CINEMA_SNACKS_4.find((s) => s.id === snackId)?.titleTr || 'Patlamış Mısır')}
      </text>
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, filmId?: string, snackId?: string, seatNo?: string, lang?: 'tr' | 'en' }} [opts]
 */
function buildCinemaTicketSvg({
  childName = 'Minik Kâşif',
  filmId = 'flying_turtle',
  snackId = 'warm_popcorn',
  seatNo = 'A-1',
  lang = 'tr',
} = {}) {
  const film = MINI_FILMS_4.find((f) => f.id === filmId) || MINI_FILMS_4[0];
  const snack = CINEMA_SNACKS_4.find((s) => s.id === snackId) || CINEMA_SNACKS_4[0];
  const safeName = escapeXml(childName || 'Minik Kâşif');
  const filmTitle = escapeXml(lang === 'en' ? film.titleEn : film.titleTr);
  const snackTitle = escapeXml(lang === 'en' ? snack.titleEn : snack.titleTr);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" width="1200" height="640" role="img" aria-label="Masal Sineması Hatıra Bileti">
    <defs>${paperFilterDef('p87_ticket_paper')}</defs>
    <g filter="url(#p87_ticket_paper)">
      <rect width="1200" height="640" fill="#2E364E"/>
      <!-- Ticket body with notched cutouts -->
      <path d="M56 56 H860 A36 36 0 0 0 932 56 H1144 V584 H932 A36 36 0 0 0 860 584 H56 Z" fill="#FAF4E6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="896" y1="104" x2="896" y2="536" stroke="#C8B69E" stroke-width="4" stroke-dasharray="14 12"/>
      <!-- Left artwork circle -->
      <circle cx="246" cy="320" r="148" fill="${film.accent}" opacity="0.22" stroke="${INK}" stroke-width="4"/>
      ${drawFilmArtwork(filmId, 1, 246, 336, 1.1)}
      <!-- Center info -->
      <text x="438" y="152" fill="#C86D4A" font-size="22" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'OPEN-AIR STORY CINEMA TICKET' : 'AÇIK HAVA MASAL SİNEMASI BİLETİ'}</text>
      <text x="438" y="232" fill="${INK}" font-size="48" font-weight="800" font-family="Georgia, serif">${filmTitle}</text>
      <line x1="438" y1="264" x2="836" y2="264" stroke="#E2D5C2" stroke-width="4"/>
      <text x="438" y="330" fill="#5A4B42" font-size="26" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'VIP Guest' : 'Özel İzleyici'}: ${safeName}</text>
      <text x="438" y="386" fill="#6B5B51" font-size="22" font-family="sans-serif">${lang === 'en' ? 'Cozy Treat' : 'Sinema İkramı'}: ${snackTitle}</text>
      <text x="438" y="514" fill="#8C7B6E" font-size="18" font-family="sans-serif">Boya · Duy · Söyle · Paket 87 Hatıra Bileti</text>
      <!-- Right stub -->
      <text x="1020" y="220" text-anchor="middle" fill="#78685D" font-size="20" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'SEAT' : 'KOLTUK'}</text>
      <text x="1020" y="294" text-anchor="middle" fill="${INK}" font-size="54" font-weight="800" font-family="monospace">${escapeXml(seatNo)}</text>
      <path d="M1020 356 L1030 384 L1060 386 L1037 404 L1044 432 L1020 416 L996 432 L1003 404 L980 386 L1010 384 Z" fill="#F6CD58" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <text x="1020" y="492" text-anchor="middle" fill="#C86D4A" font-size="18" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'ADMIT ONE' : 'İYİ SEYİRLER'}</text>
    </g>
  </svg>`;
}

function playCinemaProjectorCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [392, 493.88, 587.33].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } catch {
    // ignore
  }
}

function playTicketChimeCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.085;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    });
  } catch {
    // ignore
  }
}

/* speakCinemaFrame: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function getOpenAirCinemaAssets() {
  return [
    ...CINEMA_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderCinemaSceneSvg(s.id),
    })),
    ...MINI_FILMS_4.map((f) => ({
      id: `film_${f.id}`,
      filename: `film-${f.id.replace(/_/g, '-')}.svg`,
      title: f.titleTr,
      category: 'film-poster',
      viewBox: '0 0 320 320',
      svg: renderFilmPosterSvg(f.id),
    })),
    ...CINEMA_SNACKS_4.map((sn) => ({
      id: `snack_${sn.id}`,
      filename: `snack-${sn.id.replace(/_/g, '-')}.svg`,
      title: sn.titleTr,
      category: 'cinema-snack',
      viewBox: '0 0 320 320',
      svg: renderCinemaSnackSvg(sn.id),
    })),
  ];
}

if(typeof window!=='undefined')window.BDS_PACK87={CINEMA_SCENES_2,MINI_FILMS_4,CINEMA_SNACKS_4,renderCinemaSceneSvg,renderFilmPosterSvg,renderCinemaSnackSvg,renderCinemaScreenStageSvg,buildCinemaTicketSvg,playCinemaProjectorCue,playTicketChimeCue,getOpenAirCinemaAssets};

})();
// ---- 88-minik-ciftci-pazari-ve-meyve-sepeti-v2 (mini-farmers-market-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 88 — Minik Çiftçi Pazarı & Mevsim Meyveleri Sepeti UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 1-4 balance scale counting & polite TR/EN shopping dialogues.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const MARKET_SCENES_2 = [
  {
    id: 'sunny_market_stand',
    titleTr: 'Güneşli Ahşap Pazar Tezgâhı',
    titleEn: 'Sunny Wooden Farmers Stand',
    subtitleTr: 'Mevsim meyvelerini teraziye koy, 1’den 4’e kadar say ve sepeti doldur!',
  },
  {
    id: 'woven_basket_counter',
    titleTr: 'Hasır Sepet & Nezaket Köşesi',
    titleEn: 'Woven Basket & Kindness Counter',
    subtitleTr: 'Her alışveriş güler yüz ve teşekkürle biter.',
  },
];

const MARKET_PRODUCE_4 = [
  {
    id: 'red_apple',
    nameTr: 'Kırmızı Elma',
    nameEn: 'Crisp Red Apple',
    seasonTr: 'Sonbahar',
    seasonEn: 'Autumn',
    fill: '#D96B52',
    accent: '#76AC82',
    politeTr: 'Günaydın! Taze kırmızı elmalardan sepetime koyabilir miyim? Teşekkürler!',
    politeEn: 'Good morning! May I put fresh red apples in my basket? Thank you!',
  },
  {
    id: 'sunny_strawberry',
    nameTr: 'Güneşli Çilek',
    nameEn: 'Sunny Strawberry',
    seasonTr: 'İlkbahar',
    seasonEn: 'Spring',
    fill: '#E57A73',
    accent: '#6FA374',
    politeTr: 'Merhaba! Mis kokulu çileklerden seçtim, ellerinize sağlık!',
    politeEn: 'Hello! I picked sweet strawberries, thank you so much!',
  },
  {
    id: 'golden_pumpkin',
    nameTr: 'Altın Bal Kabağı',
    nameEn: 'Golden Pumpkin',
    seasonTr: 'Sonbahar',
    seasonEn: 'Autumn',
    fill: '#E39A46',
    accent: '#7D9E63',
    politeTr: 'Ne güzel altın bal kabakları! Ailemle çorba yapacağım, teşekkür ederim!',
    politeEn: 'What lovely golden pumpkins! I will cook soup with my family, thank you!',
  },
  {
    id: 'sweet_carrot',
    nameTr: 'Tatlı Havuç',
    nameEn: 'Sweet Carrot',
    seasonTr: 'Yaz',
    seasonEn: 'Summer',
    fill: '#E88A48',
    accent: '#6AA26C',
    politeTr: 'Çıtır çıtır taze havuçlar için çok teşekkür ederim, iyi günler!',
    politeEn: 'Thank you very much for the crunchy fresh carrots, have a lovely day!',
  },
];

const MARKET_TOOLS_4 = [
  { id: 'brass_scale', nameTr: 'Pirinç Terazi', nameEn: 'Brass Balance Scale', fill: '#E2B459' },
  { id: 'woven_basket', nameTr: 'Hasır Pazar Sepeti', nameEn: 'Woven Market Basket', fill: '#C99661' },
  { id: 'wood_crate', nameTr: 'Ahşap Meyve Kasası', nameEn: 'Wooden Produce Crate', fill: '#B98454' },
  { id: 'thank_you_ribbon', nameTr: 'Nezaket Kurdelesi', nameEn: 'Kindness Ribbon', fill: '#76AC82' },
];

function drawProduceGlyph(produceId, cx, cy, scale = 1) {
  const s = scale;
  if (produceId === 'red_apple') {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M-22,-4 C-26,-24 -6,-30 0,-18 C6,-30 26,-24 22,-4 C20,18 8,26 0,22 C-8,26 -20,18 -22,-4 Z" fill="#D96B52" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,-18 C2,-29 8,-33 12,-33" fill="none" stroke="#6E4C36" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M2,-25 C12,-34 22,-30 18,-20 C12,-18 5,-20 2,-25 Z" fill="#76AC82" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="-8" cy="-8" rx="4.5" ry="7.5" fill="#F8D9CC" opacity="0.55" transform="rotate(-18 -8 -8)"/>
      <circle cx="-6" cy="2" r="2.2" fill="${INK}"/>
      <circle cx="6" cy="2" r="2.2" fill="${INK}"/>
      <path d="M-4,8 Q0,13 4,8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  if (produceId === 'sunny_strawberry') {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M-20,-12 C-24,4 -10,25 0,26 C10,25 24,4 20,-12 C16,-22 -16,-22 -20,-12 Z" fill="#E57A73" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-16,-16 L-6,-10 L0,-22 L6,-10 L16,-16 L10,-25 L-10,-25 Z" fill="#6FA374" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="-9" cy="-2" r="1.8" fill="#FCE6B4"/>
      <circle cx="9" cy="-2" r="1.8" fill="#FCE6B4"/>
      <circle cx="0" cy="14" r="1.8" fill="#FCE6B4"/>
      <circle cx="-6" cy="4" r="2.2" fill="${INK}"/>
      <circle cx="6" cy="4" r="2.2" fill="${INK}"/>
      <path d="M-4,10 Q0,14 4,10" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  if (produceId === 'golden_pumpkin') {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <ellipse cx="-12" cy="4" rx="14" ry="19" fill="#DA8938" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="12" cy="4" rx="14" ry="19" fill="#DA8938" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="0" cy="4" rx="15" ry="21" fill="#E8A24D" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-3,-16 C-3,-26 4,-31 10,-28" fill="none" stroke="#6E7C4B" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="-6" cy="2" r="2.2" fill="${INK}"/>
      <circle cx="6" cy="2" r="2.2" fill="${INK}"/>
      <path d="M-4,9 Q0,13 4,9" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-15,-12 C-16,-20 16,-20 15,-12 L4,24 C2,29 -2,29 -4,24 Z" fill="#E88A48" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M-4,-17 C-12,-28 -18,-28 -12,-33 C-6,-32 -2,-25 0,-18 C2,-26 8,-33 14,-31 C16,-25 8,-22 4,-17 Z" fill="#6AA26C" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="-8" y1="-4" x2="-2" y2="-4" stroke="#B55F2A" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="2" y1="8" x2="7" y2="8" stroke="#B55F2A" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="-5" cy="-1" r="2.1" fill="${INK}"/>
    <circle cx="5" cy="-1" r="2.1" fill="${INK}"/>
    <path d="M-3,5 Q0,9 3,5" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  </g>`;
}

function renderMarketProduceSvg(produceId) {
  const item = MARKET_PRODUCE_4.find((p) => p.id === produceId) || MARKET_PRODUCE_4[0];
  const fid = `p88_prod_${item.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${item.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#F2E7D3"/>
      ${drawProduceGlyph(item.id, 110, 114, 1.85)}
    </g>
  </svg>`;
}

function renderMarketToolSvg(toolId) {
  const tool = MARKET_TOOLS_4.find((t) => t.id === toolId) || MARKET_TOOLS_4[0];
  const fid = `p88_tool_${tool.id}_paper`;
  let body = '';
  if (tool.id === 'brass_scale') {
    body = `
      <rect x="74" y="156" width="72" height="16" rx="8" fill="#C48F47" stroke="${INK}" stroke-width="3.5"/>
      <line x1="110" y1="74" x2="110" y2="156" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="56" y1="82" x2="164" y2="82" stroke="#D9A84F" stroke-width="7" stroke-linecap="round"/>
      <line x1="56" y1="82" x2="164" y2="82" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="110" cy="82" r="9" fill="#EED08B" stroke="${INK}" stroke-width="3"/>
      <line x1="62" y1="82" x2="52" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <line x1="62" y1="82" x2="74" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <path d="M44,122 Q63,138 82,122 Z" fill="#E2B459" stroke="${INK}" stroke-width="3"/>
      <line x1="158" y1="82" x2="146" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <line x1="158" y1="82" x2="170" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <path d="M138,122 Q157,138 176,122 Z" fill="#E2B459" stroke="${INK}" stroke-width="3"/>`;
  } else if (tool.id === 'woven_basket') {
    body = `
      <path d="M68,104 C68,54 152,54 152,104" fill="none" stroke="#9D6B3B" stroke-width="8" stroke-linecap="round"/>
      <path d="M68,104 C68,54 152,54 152,104" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M46,104 L174,104 L158,168 C156,174 64,174 62,168 Z" fill="#D4A16B" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="54" y1="126" x2="166" y2="126" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="58" y1="148" x2="162" y2="148" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="84" y1="104" x2="90" y2="170" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="110" y1="104" x2="110" y2="170" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="136" y1="104" x2="130" y2="170" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>`;
  } else if (tool.id === 'wood_crate') {
    body = `
      <rect x="48" y="88" width="124" height="84" rx="12" fill="#C99664" stroke="${INK}" stroke-width="3.8"/>
      <line x1="48" y1="116" x2="172" y2="116" stroke="${INK}" stroke-width="3"/>
      <line x1="48" y1="144" x2="172" y2="144" stroke="${INK}" stroke-width="3"/>
      <rect x="64" y="88" width="16" height="84" fill="#B17D4D" stroke="${INK}" stroke-width="3"/>
      <rect x="140" y="88" width="16" height="84" fill="#B17D4D" stroke="${INK}" stroke-width="3"/>`;
  } else {
    body = `
      <circle cx="110" cy="96" r="42" fill="#76AC82" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="110" cy="96" r="30" fill="#FAF4E8" stroke="${INK}" stroke-width="2.6"/>
      <path d="M90,134 L78,178 L104,164 L110,178" fill="#E39A46" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M130,134 L142,178 L116,164 L110,178" fill="#E39A46" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M110,76 L116,89 L130,91 L120,100 L122,114 L110,107 L98,114 L100,100 L90,91 L104,89 Z" fill="#F2C85B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${tool.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#F2E7D3"/>
      ${body}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 interactive Farmers Market stage with working balance scale & basket.
 * @param {{ selectedProduceId?: string, scaleCount?: number, basketItems?: string[], basketPacked?: boolean, sceneId?: string }} [opts]
 */
function renderFarmersMarketStageSvg(opts = {}) {
  const {
    selectedProduceId = 'red_apple',
    scaleCount = 2,
    basketItems = ['red_apple', 'sunny_strawberry'],
    basketPacked = false,
    sceneId = 'sunny_market_stand',
  } = opts;
  const fid = `p88_stage_${sceneId}_paper`;
  const count = Math.max(0, Math.min(4, Number(scaleCount) || 0));
  const tiltDeg = count === 0 ? 0 : Math.min(12, count * 3);
  const leftDropY = count * 5.5;
  const rightLiftY = -count * 4.5;

  const scaleProduceMarkup = Array.from({ length: count })
    .map((_, idx) => {
      const dx = (idx - (count - 1) / 2) * 32;
      const dy = idx % 2 === 0 ? -4 : -14;
      return drawProduceGlyph(selectedProduceId, 312 + dx, 316 + leftDropY + dy, 0.72);
    })
    .join('');

  const basketMarkup = (basketItems || [])
    .slice(0, 6)
    .map((pid, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      return drawProduceGlyph(pid, 718 + (col - 1) * 34, 344 - row * 18, 0.66);
    })
    .join('');

  const warmBg = sceneId === 'woven_basket_counter' ? '#F7EAD7' : '#EAF4F7';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Minik Çiftçi Pazarı Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p88_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${warmBg}"/>
        <stop offset="100%" stop-color="#FDF7EB"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p88_sky)"/>
      <!-- Soft Sun & Meadow Hills -->
      <circle cx="840" cy="86" r="46" fill="#F9DB83" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0,360 Q240,295 490,348 T960,335 L960,540 L0,540 Z" fill="#C7DFB2" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0,410 Q320,378 640,408 T960,398 L960,540 L0,540 Z" fill="#A9CB93" stroke="${INK}" stroke-width="3.2"/>

      <!-- Wooden Stand Pillars -->
      <rect x="112" y="132" width="24" height="270" rx="6" fill="#B98454" stroke="${INK}" stroke-width="3.5"/>
      <rect x="824" y="132" width="24" height="270" rx="6" fill="#B98454" stroke="${INK}" stroke-width="3.5"/>

      <!-- Striped Market Awning -->
      <g>
        <path d="M78,136 L112,68 L848,68 L882,136 Z" fill="#FAF2E4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M168,68 L152,136 L232,136 L242,68 Z" fill="#D96B52" opacity="0.88"/>
        <path d="M322,68 L314,136 L394,136 L398,68 Z" fill="#76AC82" opacity="0.88"/>
        <path d="M478,68 L478,136 L558,136 L554,68 Z" fill="#D96B52" opacity="0.88"/>
        <path d="M634,68 L642,136 L722,136 L712,68 Z" fill="#76AC82" opacity="0.88"/>
        <path d="M786,68 L802,136 L882,136 L848,68 Z" fill="#E39A46" opacity="0.85"/>
        <path d="M78,136 Q118,162 158,136 Q198,162 238,136 Q278,162 318,136 Q358,162 398,136 Q438,162 478,136 Q518,162 558,136 Q598,162 638,136 Q678,162 718,136 Q758,162 798,136 Q840,162 882,136" fill="#FAF2E4" stroke="${INK}" stroke-width="3.6"/>
      </g>

      <!-- Wooden Counter Table -->
      <rect x="86" y="388" width="788" height="32" rx="10" fill="#D29E6B" stroke="${INK}" stroke-width="3.8"/>
      <rect x="108" y="420" width="744" height="106" rx="10" fill="#BC8755" stroke="${INK}" stroke-width="3.8"/>
      <line x1="108" y1="456" x2="852" y2="456" stroke="${INK}" stroke-width="2.6" opacity="0.45"/>
      <line x1="108" y1="490" x2="852" y2="490" stroke="${INK}" stroke-width="2.6" opacity="0.45"/>

      <!-- Produce Crates Under Display -->
      <g transform="translate(152, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('red_apple', 36, 36, 0.56)}
        ${drawProduceGlyph('red_apple', 88, 36, 0.56)}
      </g>
      <g transform="translate(302, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('sunny_strawberry', 36, 36, 0.56)}
        ${drawProduceGlyph('sunny_strawberry', 88, 36, 0.56)}
      </g>
      <g transform="translate(452, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('golden_pumpkin', 36, 36, 0.54)}
        ${drawProduceGlyph('golden_pumpkin', 88, 36, 0.54)}
      </g>
      <g transform="translate(602, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('sweet_carrot', 36, 36, 0.56)}
        ${drawProduceGlyph('sweet_carrot', 88, 36, 0.56)}
      </g>

      <!-- Brass Balance Scale on Left Counter -->
      <g>
        <rect x="336" y="366" width="112" height="22" rx="10" fill="#C99242" stroke="${INK}" stroke-width="3.5"/>
        <line x1="392" y1="226" x2="392" y2="366" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="392" cy="224" r="14" fill="#F2CE74" stroke="${INK}" stroke-width="3.4"/>
        <!-- Tilting Beam -->
        <g transform="rotate(${-tiltDeg} 392 240)">
          <line x1="296" y1="240" x2="488" y2="240" stroke="#E2B459" stroke-width="10" stroke-linecap="round"/>
          <line x1="296" y1="240" x2="488" y2="240" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
        </g>
        <!-- Left Pan with Produce -->
        <line x1="312" y1="${244 + leftDropY * 0.4}" x2="268" y2="${326 + leftDropY}" stroke="${INK}" stroke-width="2.6"/>
        <line x1="312" y1="${244 + leftDropY * 0.4}" x2="356" y2="${326 + leftDropY}" stroke="${INK}" stroke-width="2.6"/>
        ${scaleProduceMarkup}
        <path d="M254,${324 + leftDropY} Q312,${352 + leftDropY} 370,${324 + leftDropY} Z" fill="#E5B75B" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Right Counterweight Pan -->
        <line x1="472" y1="${238 + rightLiftY * 0.4}" x2="438" y2="${314 + rightLiftY}" stroke="${INK}" stroke-width="2.6"/>
        <line x1="472" y1="${238 + rightLiftY * 0.4}" x2="506" y2="${314 + rightLiftY}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="456" y="${294 + rightLiftY}" width="32" height="22" rx="6" fill="#8C6D4D" stroke="${INK}" stroke-width="2.8"/>
        <path d="M430,${314 + rightLiftY} Q472,${338 + rightLiftY} 514,${314 + rightLiftY} Z" fill="#E5B75B" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Scale Count Chalkboard -->
        <rect x="148" y="210" width="84" height="66" rx="14" fill="#46584D" stroke="${INK}" stroke-width="3.4"/>
        <text x="190" y="253" text-anchor="middle" font-size="34" font-weight="800" fill="#FAF4E8" font-family="ui-rounded, system-ui, sans-serif">${count}/4</text>
      </g>

      <!-- Umi Friendly Market Keeper Behind Counter -->
      <g transform="translate(572, 266)">
        <ellipse cx="0" cy="72" rx="46" ry="52" fill="#E8C299" stroke="${INK}" stroke-width="3.6"/>
        <path d="M-38,66 L38,66 L44,122 L-44,122 Z" fill="#76AC82" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="-30" cy="-28" r="14" fill="#D5A679" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="30" cy="-28" r="14" fill="#D5A679" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="0" r="40" fill="#E8C299" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="10" rx="18" ry="13" fill="#FAF1E2"/>
        <circle cx="-13" cy="-5" r="4" fill="${INK}"/>
        <circle cx="13" cy="-5" r="4" fill="${INK}"/>
        <ellipse cx="0" cy="6" rx="5.5" ry="4" fill="${INK}"/>
        <path d="M-8,15 Q0,22 8,15" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <!-- Straw Market Hat -->
        <ellipse cx="0" cy="-32" rx="46" ry="11" fill="#F2CE74" stroke="${INK}" stroke-width="3.2"/>
        <path d="M-24,-34 C-24,-58 24,-58 24,-34 Z" fill="#E6B956" stroke="${INK}" stroke-width="3.2"/>
      </g>

      <!-- Woven Market Basket on Right Counter -->
      <g>
        <path d="M666,336 C666,264 770,264 770,336" fill="none" stroke="#9D6B3B" stroke-width="10" stroke-linecap="round"/>
        <path d="M666,336 C666,264 770,264 770,336" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
        ${basketMarkup}
        <path d="M640,334 L796,334 L778,392 L658,392 Z" fill="#D4A16B" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <line x1="648" y1="354" x2="788" y2="354" stroke="${INK}" stroke-width="2.4" opacity="0.6"/>
        <line x1="654" y1="374" x2="782" y2="374" stroke="${INK}" stroke-width="2.4" opacity="0.6"/>
        ${basketPacked ? `<g transform="translate(718, 250)">
          <circle cx="0" cy="0" r="22" fill="#F9DB83" stroke="${INK}" stroke-width="3"/>
          <path d="M0,-12 L3.8,-3.5 L13,-2.5 L6,3.8 L8,13 L0,8.2 L-8,13 L-6,3.8 L-13,-2.5 L-3.8,-3.5 Z" fill="#D96B52" stroke="${INK}" stroke-width="2"/>
        </g>` : ''}
      </g>
    </g>
  </svg>`;
}

function renderMarketSceneSvg(sceneId) {
  if (sceneId === 'woven_basket_counter') {
    return renderFarmersMarketStageSvg({
      sceneId: 'woven_basket_counter',
      selectedProduceId: 'sunny_strawberry',
      scaleCount: 4,
      basketItems: ['red_apple', 'sunny_strawberry', 'golden_pumpkin', 'sweet_carrot'],
      basketPacked: true,
    });
  }
  return renderFarmersMarketStageSvg({
    sceneId: 'sunny_market_stand',
    selectedProduceId: 'red_apple',
    scaleCount: 2,
    basketItems: ['red_apple', 'sweet_carrot'],
    basketPacked: false,
  });
}

function playScaleCountCue(count = 1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392.0, 440.0, 523.25, 587.33];
    const freq = notes[Math.max(0, Math.min(3, (count || 1) - 1))];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

function playBasketPackCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.09);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.34);
    });
  } catch {
    // Ignore audio errors
  }
}

/* speakMarketDialogue: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPack88Svgs() {
  const out = {};
  for (const sc of MARKET_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderMarketSceneSvg(sc.id);
  }
  for (const prod of MARKET_PRODUCE_4) {
    out[`produce-${prod.id}.svg`] = renderMarketProduceSvg(prod.id);
  }
  for (const tool of MARKET_TOOLS_4) {
    out[`tool-${tool.id}.svg`] = renderMarketToolSvg(tool.id);
  }
  return out;
}

if(typeof window!=='undefined')window.BDS_PACK88={MARKET_SCENES_2,MARKET_PRODUCE_4,MARKET_TOOLS_4,renderMarketProduceSvg,renderMarketToolSvg,renderFarmersMarketStageSvg,renderMarketSceneSvg,playScaleCountCue,playBasketPackCue,exportAllPack88Svgs};

})();
// ---- 89-gokyuzu-kus-evi-ve-orman-kuslari-v2 (sky-birdhouse-forest-birds-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 89 — Gökyüzü Kuş Evi & Orman Kuşları UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, customizable wooden birdhouse + 4 forest birds with gentle WebAudio chirps.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const BIRDHOUSE_SCENES_2 = [
  {
    id: 'pine_branch_sanctuary',
    titleTr: 'Çam Dalında Kuş Evi Atölyesi',
    titleEn: 'Pine Branch Birdhouse Sanctuary',
    subtitleTr: 'Kuş evini boya, yemliği doldur ve orman kuşlarını tüneğe davet et!',
  },
  {
    id: 'morning_bird_choir',
    titleTr: 'Sabah Ormanı Kuş Korosu',
    titleEn: 'Morning Forest Bird Choir',
    subtitleTr: 'Her kuşun kendine özgü neşeli bir cıvıltısı vardır.',
  },
];

const BIRDHOUSE_ROOFS_4 = [
  { id: 'terracotta', nameTr: 'Sıcak Kiremit', nameEn: 'Warm Terracotta', fill: '#D97B59' },
  { id: 'sky_blue', nameTr: 'Gökyüzü Mavisi', nameEn: 'Sky Blue', fill: '#6FA6CE' },
  { id: 'sun_gold', nameTr: 'Güneş Sarısı', nameEn: 'Sun Gold', fill: '#E7BC5B' },
  { id: 'sage_green', nameTr: 'Çam Yeşili', nameEn: 'Pine Sage', fill: '#79AD83' },
];

const BIRDHOUSE_DECORS_4 = [
  { id: 'star_crest', nameTr: 'Altın Yıldız', nameEn: 'Golden Star', fill: '#F2CA5E' },
  { id: 'flower_wreath', nameTr: 'Papatya Çelengi', nameEn: 'Daisy Wreath', fill: '#F7E7C8' },
  { id: 'heart_window', nameTr: 'Sevgi Kalbi', nameEn: 'Kind Heart', fill: '#E5857C' },
  { id: 'rainbow_perch', nameTr: 'Gökkuşağı Şeridi', nameEn: 'Rainbow Trim', fill: '#88B9D6' },
];

const FOREST_BIRDS_4 = [
  {
    id: 'robin',
    nameTr: 'Kızılgerdan',
    nameEn: 'Friendly Robin',
    bodyFill: '#A67C5B',
    bellyFill: '#E27A53',
    factTr: 'Kızılgerdan sabahın ilk ışığında yumuşak flüt gibi öterek bahçeye merhaba der!',
    factEn: 'The friendly robin greets the morning garden with a soft flute-like song!',
    chirpNotes: [880, 1046.5, 987.77, 1174.66],
  },
  {
    id: 'blue_tit',
    nameTr: 'Mavi Baştankara',
    nameEn: 'Blue Tit',
    bodyFill: '#6BA4CE',
    bellyFill: '#F4D573',
    factTr: 'Mavi Baştankara minik dallarda akrobat gibi sallanıp tohumları çok sever!',
    factEn: 'The Blue Tit swings like a tiny acrobat on branches and loves garden seeds!',
    chirpNotes: [1174.66, 1318.51, 1567.98],
  },
  {
    id: 'goldfinch',
    nameTr: 'Saka Kuşu',
    nameEn: 'Goldfinch',
    bodyFill: '#C59A6B',
    bellyFill: '#F2C94C',
    factTr: 'Saka Kuşu sarı kanatlarıyla güneş gibi parlar ve çıngırak gibi şakır!',
    factEn: 'The Goldfinch shines with golden wings and sings like tiny garden bells!',
    chirpNotes: [987.77, 1174.66, 1318.51, 1046.5],
  },
  {
    id: 'little_owl',
    nameTr: 'Minik Baykuş',
    nameEn: 'Little Owl',
    bodyFill: '#9B7D63',
    bellyFill: '#EFE2CB',
    factTr: 'Minik Baykuş kocaman meraklı gözleriyle yıldızları izler ve usulca huu der!',
    factEn: 'The Little Owl watches the stars with curious eyes and hoots gently!',
    chirpNotes: [523.25, 440.0, 523.25],
  },
];

function drawBirdGlyph(birdId, cx, cy, scale = 1) {
  const b = FOREST_BIRDS_4.find((item) => item.id === birdId) || FOREST_BIRDS_4[0];
  if (b.id === 'little_owl') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="6" rx="28" ry="30" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="0" cy="14" rx="18" ry="18" fill="${b.bellyFill}" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-20,-18 L-10,-28 L-4,-18 Z" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M20,-18 L10,-28 L4,-18 Z" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="-10" cy="-4" r="9" fill="#FAF5EA" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="10" cy="-4" r="9" fill="#FAF5EA" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-10" cy="-4" r="3.6" fill="${INK}"/>
      <circle cx="10" cy="-4" r="3.6" fill="${INK}"/>
      <polygon points="0,0 -5,8 5,8" fill="#E8A94B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-26,6 Q-34,14 -24,22" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8"/>
      <path d="M26,6 Q34,14 24,22" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <!-- Tail -->
    <polygon points="-24,8 -44,-2 -40,14 -22,16" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Body -->
    <ellipse cx="0" cy="8" rx="28" ry="22" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3.2"/>
    <!-- Warm Belly -->
    <path d="M-4,-6 C16,-6 28,6 22,22 C8,28 -10,24 -12,12 C-14,0 -10,-6 -4,-6 Z" fill="${b.bellyFill}"/>
    <!-- Head -->
    <circle cx="14" cy="-12" r="16" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3.2"/>
    ${b.id === 'goldfinch' ? `<circle cx="22" cy="-12" r="7" fill="#E06D58"/>` : ''}
    <circle cx="19" cy="-14" r="3.2" fill="${INK}"/>
    <circle cx="20.2" cy="-15.2" r="1" fill="#FFFFFF"/>
    <polygon points="28,-13 40,-9 28,-4" fill="#E8A94B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Wing -->
    <path d="M-16,4 C-2,-4 10,4 6,16 C-6,20 -18,16 -16,4 Z" fill="${b.id === 'goldfinch' ? '#F2C94C' : b.bodyFill}" stroke="${INK}" stroke-width="2.8"/>
    <!-- Tiny Feet -->
    <line x1="-2" y1="28" x2="-4" y2="38" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="10" y1="28" x2="12" y2="38" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

function renderForestBirdSvg(birdId) {
  const b = FOREST_BIRDS_4.find((item) => item.id === birdId) || FOREST_BIRDS_4[0];
  const fid = `p89_bird_${b.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${b.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#EAF3E8"/>
      ${drawBirdGlyph(b.id, 108, 114, 1.55)}
    </g>
  </svg>`;
}

function renderBirdhouseDecorSvg(decorId) {
  const d = BIRDHOUSE_DECORS_4.find((item) => item.id === decorId) || BIRDHOUSE_DECORS_4[0];
  const fid = `p89_dec_${d.id}_paper`;
  let icon = '';
  if (d.id === 'star_crest') {
    icon = `<path d="M110,56 L124,90 L160,94 L132,118 L140,154 L110,136 L80,154 L88,118 L60,94 L96,90 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else if (d.id === 'flower_wreath') {
    icon = `<g>
      <circle cx="110" cy="72" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="144" cy="106" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="140" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="76" cy="106" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="106" r="20" fill="#F2CA5E" stroke="${INK}" stroke-width="3.5"/>
    </g>`;
  } else if (d.id === 'heart_window') {
    icon = `<path d="M110,154 C64,124 54,84 80,68 C94,60 105,68 110,80 C115,68 126,60 140,68 C166,84 156,124 110,154 Z" fill="#E5857C" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else {
    icon = `<g fill="none" stroke-linecap="round">
      <path d="M56,142 A54,54 0 0,1 164,142" stroke="#E27A66" stroke-width="12"/>
      <path d="M68,142 A42,42 0 0,1 152,142" stroke="#F2CA5E" stroke-width="12"/>
      <path d="M80,142 A30,30 0 0,1 140,142" stroke="#79AD83" stroke-width="12"/>
      <path d="M92,142 A18,18 0 0,1 128,142" stroke="#6FA6CE" stroke-width="12"/>
    </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${d.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="68" fill="#F2E8D5"/>
      ${icon}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 interactive Birdhouse Sanctuary stage.
 * @param {{ roofColorId?: string, decorId?: string, feederFilled?: boolean, activeBirdId?: string | null, metBirds?: string[], sceneId?: string }} [opts]
 */
function renderBirdhouseStageSvg(opts = {}) {
  const {
    roofColorId = 'terracotta',
    decorId = 'star_crest',
    feederFilled = true,
    activeBirdId = 'robin',
    metBirds = ['robin'],
    sceneId = 'pine_branch_sanctuary',
  } = opts;
  const fid = `p89_stage_${sceneId}_paper`;
  const roof = BIRDHOUSE_ROOFS_4.find((r) => r.id === roofColorId) || BIRDHOUSE_ROOFS_4[0];

  let decorOnHouse = '';
  if (decorId === 'star_crest') {
    decorOnHouse = `<path d="M480,164 L487,178 L502,180 L491,190 L494,205 L480,197 L466,205 L469,190 L458,180 L473,178 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else if (decorId === 'flower_wreath') {
    decorOnHouse = `<g>
      <circle cx="446" cy="252" r="10" fill="#FAF5EA" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="514" cy="252" r="10" fill="#FAF5EA" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="480" cy="218" r="10" fill="#FAF5EA" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="446" cy="252" r="4.5" fill="#F2CA5E"/>
      <circle cx="514" cy="252" r="4.5" fill="#F2CA5E"/>
      <circle cx="480" cy="218" r="4.5" fill="#F2CA5E"/>
    </g>`;
  } else if (decorId === 'heart_window') {
    decorOnHouse = `<path d="M480,204 C466,194 462,180 471,175 C476,172 479,176 480,180 C481,176 484,172 489,175 C498,180 494,194 480,204 Z" fill="#E5857C" stroke="${INK}" stroke-width="2.4"/>`;
  } else {
    decorOnHouse = `<g>
      <rect x="404" y="346" width="152" height="8" rx="4" fill="#E27A66"/>
      <rect x="404" y="354" width="152" height="8" rx="4" fill="#F2CA5E"/>
      <rect x="404" y="362" width="152" height="8" rx="4" fill="#79AD83"/>
    </g>`;
  }

  const branchVisitors = (metBirds || [])
    .filter((id) => id !== activeBirdId)
    .slice(0, 3)
    .map((id, idx) => {
      const positions = [
        [204, 186],
        [756, 178],
        [824, 248],
      ];
      const [bx, by] = positions[idx] || [204, 186];
      return drawBirdGlyph(id, bx, by, 0.85);
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Gökyüzü Kuş Evi Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p89_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DDF0F8"/>
        <stop offset="65%" stop-color="#F4F9F0"/>
        <stop offset="100%" stop-color="#E7F1DC"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p89_sky)"/>
      <!-- Soft Morning Clouds & Sun -->
      <circle cx="132" cy="96" r="46" fill="#F9DE8A" stroke="${INK}" stroke-width="3.2"/>
      <g fill="#FFFFFF" stroke="${INK}" stroke-width="2.6" opacity="0.92">
        <path d="M640,98 C640,78 668,74 680,86 C692,68 726,72 732,90 C752,92 756,118 734,120 L646,120 C630,120 628,100 640,98 Z"/>
        <path d="M268,78 C268,62 290,58 300,68 C312,54 338,58 342,74 C358,76 360,96 342,98 L272,98 C258,98 258,80 268,78 Z"/>
      </g>

      <!-- Distant Soft Forest Pines -->
      <path d="M0,432 Q220,374 470,414 T960,398 L960,540 L0,540 Z" fill="#BCD6AC" stroke="${INK}" stroke-width="3.2"/>
      <polygon points="84,424 134,296 184,424" fill="#8BB284" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="790,418 848,284 906,418" fill="#8BB284" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>

      <!-- Sturdy Pine Branch Across Upper Stage -->
      <path d="M-10,126 C180,152 380,136 590,128 C740,122 860,152 970,132" fill="none" stroke="#8C623F" stroke-width="26" stroke-linecap="round"/>
      <path d="M-10,126 C180,152 380,136 590,128 C740,122 860,152 970,132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <!-- Pine Needles -->
      <g fill="#73A378" stroke="${INK}" stroke-width="2.6">
        <ellipse cx="96" cy="116" rx="34" ry="14" transform="rotate(-14 96 116)"/>
        <ellipse cx="294" cy="136" rx="36" ry="14" transform="rotate(10 294 136)"/>
        <ellipse cx="670" cy="118" rx="38" ry="14" transform="rotate(-10 670 118)"/>
        <ellipse cx="860" cy="128" rx="34" ry="14" transform="rotate(14 860 128)"/>
      </g>

      <!-- Rope Holding Birdhouse -->
      <line x1="480" y1="126" x2="480" y2="176" stroke="#C59A5B" stroke-width="7" stroke-linecap="round"/>
      <line x1="480" y1="126" x2="480" y2="176" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Cozy Wooden Birdhouse -->
      <g>
        <polygon points="402,226 480,156 558,226 558,382 402,382" fill="#EED7B4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Roof -->
        <path d="M366,232 L480,138 L594,232 L572,248 L480,172 L388,248 Z" fill="${roof.fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Doorway Circle -->
        <circle cx="480" cy="264" r="32" fill="#4C3B31" stroke="${INK}" stroke-width="4"/>
        <circle cx="480" cy="264" r="24" fill="#3B2D25"/>
        <!-- Decorative Crest -->
        ${decorOnHouse}
        <!-- Wooden Perch Stick -->
        <rect x="444" y="306" width="72" height="12" rx="6" fill="#B57E4E" stroke="${INK}" stroke-width="3"/>
        <!-- Seed & Water Tray at Base -->
        <rect x="378" y="378" width="204" height="22" rx="10" fill="#C48F5C" stroke="${INK}" stroke-width="3.6"/>
        ${feederFilled ? `<g>
          <path d="M398,378 Q432,354 468,378 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="420" cy="368" r="3" fill="#8C623F"/>
          <circle cx="436" cy="364" r="3" fill="#8C623F"/>
          <circle cx="448" cy="371" r="3" fill="#8C623F"/>
          <ellipse cx="526" cy="375" rx="30" ry="8" fill="#8CC5E3" stroke="${INK}" stroke-width="2.6"/>
        </g>` : ''}
      </g>

      <!-- Active Perched Forest Bird -->
      ${activeBirdId ? drawBirdGlyph(activeBirdId, 536, 286, 1.15) : ''}

      <!-- Gentle Music Notes When Bird Sings -->
      ${activeBirdId ? `<g fill="#E27A53" stroke="${INK}" stroke-width="2">
        <circle cx="604" cy="232" r="6"/>
        <line x1="610" y1="232" x2="610" y2="206" stroke="${INK}" stroke-width="2.8"/>
        <path d="M610,206 Q622,202 624,212" fill="none" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="640" cy="196" r="5"/>
        <line x1="645" y1="196" x2="645" y2="174" stroke="${INK}" stroke-width="2.6"/>
      </g>` : ''}

      <!-- Other Met Forest Birds on Branches -->
      ${branchVisitors}

      <!-- Wooden Post Below Sanctuary -->
      <rect x="466" y="400" width="28" height="140" fill="#A6764C" stroke="${INK}" stroke-width="3.6"/>
    </g>
  </svg>`;
}

function renderBirdhouseSceneSvg(sceneId) {
  if (sceneId === 'morning_bird_choir') {
    return renderBirdhouseStageSvg({
      sceneId: 'morning_bird_choir',
      roofColorId: 'sky_blue',
      decorId: 'flower_wreath',
      feederFilled: true,
      activeBirdId: 'goldfinch',
      metBirds: ['robin', 'blue_tit', 'goldfinch', 'little_owl'],
    });
  }
  return renderBirdhouseStageSvg({
    sceneId: 'pine_branch_sanctuary',
    roofColorId: 'terracotta',
    decorId: 'star_crest',
    feederFilled: true,
    activeBirdId: 'robin',
    metBirds: ['robin', 'blue_tit'],
  });
}

function playBirdChirpCue(birdId = 'robin', soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bird = FOREST_BIRDS_4.find((b) => b.id === birdId) || FOREST_BIRDS_4[0];
    const isOwl = bird.id === 'little_owl';
    bird.chirpNotes.forEach((freq, i) => {
      const t = ctx.currentTime + i * (isOwl ? 0.18 : 0.09);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      if (!isOwl) {
        osc.frequency.exponentialRampToValueAtTime(freq * 1.12, t + 0.07);
      }
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (isOwl ? 0.22 : 0.1));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + (isOwl ? 0.24 : 0.12));
    });
  } catch {
    // Ignore audio errors
  }
}

function playSeedPourCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 587.33, 659.25, 783.99].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.05;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    });
  } catch {
    // Ignore audio errors
  }
}

/* speakBirdFact: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPack89Svgs() {
  const out = {};
  for (const sc of BIRDHOUSE_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderBirdhouseSceneSvg(sc.id);
  }
  for (const b of FOREST_BIRDS_4) {
    out[`bird-${b.id}.svg`] = renderForestBirdSvg(b.id);
  }
  for (const d of BIRDHOUSE_DECORS_4) {
    out[`decor-${d.id}.svg`] = renderBirdhouseDecorSvg(d.id);
  }
  return out;
}

if(typeof window!=='undefined')window.BDS_PACK89={BIRDHOUSE_SCENES_2,BIRDHOUSE_ROOFS_4,BIRDHOUSE_DECORS_4,FOREST_BIRDS_4,renderForestBirdSvg,renderBirdhouseDecorSvg,renderBirdhouseStageSvg,renderBirdhouseSceneSvg,playBirdChirpCue,playSeedPourCue,exportAllPack89Svgs};

})();
// ---- 90-kirk-oda-masal-muzesi-ve-yillik-v2 (forty-room-story-museum-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 90 — 40. Oda Büyük Masal Müzesi & Kişisel Yıllık Kapağı UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 90 Packs / 40 Rooms / 1,111 SVG Grand Museum + downloadable 1200x850 Yearbook Cover (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const MUSEUM_SCENES_2 = [
  {
    id: 'sunlit_museum_hall',
    titleTr: 'Güneşli 40. Oda Büyük Masal Müzesi',
    titleEn: 'Sunlit 40-Room Grand Story Museum',
    subtitleTr: '40 odalık serüveninden 4 favori eserini seçip ışıklı kaidelere yerleştir!',
  },
  {
    id: 'golden_evening_gallery',
    titleTr: 'Altın Akşam Sergisi & Yıllık Köşesi',
    titleEn: 'Golden Evening Gallery & Yearbook',
    subtitleTr: '90 Paket ve 1.111 SVG hatıranı kişisel yıllık kapağı olarak indir.',
  },
];

const MUSEUM_MILESTONES_4 = [
  { id: 'badge_90_packs', labelTr: '90 Paket', labelEn: '90 Packs', fill: '#E5B44B' },
  { id: 'badge_40_rooms', labelTr: '40 Canlı Oda', labelEn: '40 Live Rooms', fill: '#6FA6CE' },
  { id: 'badge_1111_svgs', labelTr: '1.111 SVG', labelEn: '1,111 SVGs', fill: '#79AD83' },
  { id: 'badge_grand_curator', labelTr: 'Büyük Küratör', labelEn: 'Grand Curator', fill: '#D97B59' },
];

const MUSEUM_EXHIBIT_POOL_8 = [
  { id: 'palette', nameTr: 'Boya Paleti', nameEn: 'Color Palette', fill: '#E27A66' },
  { id: 'dinosaur', nameTr: 'Dost Dinozor', nameEn: 'Friendly Dino', fill: '#79AD83' },
  { id: 'rocket', nameTr: 'Yıldız Roketi', nameEn: 'Star Rocket', fill: '#6FA6CE' },
  { id: 'pottery', nameTr: 'Kil Kupa', nameEn: 'Ceramic Mug', fill: '#C98A5B' },
  { id: 'bouquet', nameTr: 'Sevgi Buketi', nameEn: 'Love Bouquet', fill: '#E58C9E' },
  { id: 'lighthouse', nameTr: 'Deniz Feneri', nameEn: 'Lighthouse', fill: '#D96B52' },
  { id: 'honeyjar', nameTr: 'Altın Bal', nameEn: 'Golden Honey', fill: '#E8B84B' },
  { id: 'cinema', nameTr: 'Masal Sineması', nameEn: 'Story Cinema', fill: '#6978A8' },
];

const MUSEUM_EXHIBITS_4 = MUSEUM_EXHIBIT_POOL_8.slice(0, 4);

function drawExhibitGlyph(exhibitId, cx, cy, scale = 1) {
  if (exhibitId === 'palette') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-28,0 C-30,-22 -4,-30 16,-24 C32,-18 34,6 22,18 C12,26 4,14 -2,18 C-10,24 -26,18 -28,0 Z" fill="#F0D8B2" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="-12" cy="-10" r="5" fill="#D96B52" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="4" cy="-14" r="5" fill="#F2CA5E" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="16" cy="-4" r="5" fill="#6FA6CE" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="10" cy="8" r="5" fill="#79AD83" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="-10" cy="8" r="5.5" fill="#FAF4E8" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (exhibitId === 'dinosaur') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-24,18 C-26,-2 -8,-6 -4,-18 C-2,-28 14,-28 16,-16 C16,-8 8,-4 8,4 C20,4 28,12 24,22 L-24,22 Z" fill="#79AD83" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="8" cy="-18" r="2.4" fill="${INK}"/>
      <path d="M4,-11 Q8,-8 12,-11" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="-4" cy="10" r="4" fill="#A5CFA8"/>
      <circle cx="8" cy="12" r="3.5" fill="#A5CFA8"/>
    </g>`;
  }
  if (exhibitId === 'rocket') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M0,-30 C14,-16 16,6 12,20 L-12,20 C-16,6 -14,-16 0,-30 Z" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-10,-12 L10,-12 L0,-30 Z" fill="#D96B52" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="0" cy="0" r="7" fill="#7FB5D9" stroke="${INK}" stroke-width="2.6"/>
      <path d="M-12,10 L-22,22 L-10,20 Z" fill="#E8B84B" stroke="${INK}" stroke-width="2.4"/>
      <path d="M12,10 L22,22 L10,20 Z" fill="#E8B84B" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  if (exhibitId === 'pottery') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-18,-14 L18,-14 L15,20 C14,26 -14,26 -15,20 Z" fill="#D4956B" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M18,-6 C30,-6 30,12 16,12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="0" cy="-14" rx="18" ry="5" fill="#FAF1E2" stroke="${INK}" stroke-width="2.8"/>
      <path d="M-12,4 Q0,11 12,4" fill="none" stroke="#FAF1E2" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  if (exhibitId === 'bouquet') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="-14,4 14,4 8,26 -8,26" fill="#EED7B4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="-12" cy="-8" r="10" fill="#E58C9E" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="12" cy="-8" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="-18" r="11" fill="#A68CC8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="-18" r="4" fill="#FAF4E8"/>
    </g>`;
  }
  if (exhibitId === 'lighthouse') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="-12,-14 12,-14 18,24 -18,24" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-14,0 14,0 16,10 -16,10" fill="#D96B52"/>
      <rect x="-10" y="-24" width="20" height="10" rx="3" fill="#F9DB83" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="-14,-24 0,-34 14,-24" fill="#D96B52" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    </g>`;
  }
  if (exhibitId === 'honeyjar') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <rect x="-18" y="-12" width="36" height="36" rx="12" fill="#E8B84B" stroke="${INK}" stroke-width="3.2"/>
      <rect x="-15" y="-22" width="30" height="10" rx="4" fill="#FAF1E2" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="0" cy="6" rx="11" ry="8" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="0" cy="6" r="3" fill="#E8B84B"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-24" y="-16" width="48" height="34" rx="8" fill="#596A96" stroke="${INK}" stroke-width="3.2"/>
    <rect x="-18" y="-10" width="36" height="22" rx="4" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
    <polygon points="-4,-4 8,1 -4,6" fill="#E5B44B" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="-12" cy="-22" r="7" fill="#E5B44B" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="12" cy="-22" r="7" fill="#E5B44B" stroke="${INK}" stroke-width="2.6"/>
  </g>`;
}

function renderMuseumMilestoneSvg(milestoneId) {
  const m = MUSEUM_MILESTONES_4.find((item) => item.id === milestoneId) || MUSEUM_MILESTONES_4[0];
  const fid = `p90_mile_${m.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${m.labelTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="108" r="68" fill="${m.fill}" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="108" r="54" fill="#FAF4E8" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M110,66 L118,84 L138,87 L123,100 L127,120 L110,110 L93,120 L97,100 L82,87 L102,84 Z" fill="${m.fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="110" y="144" text-anchor="middle" font-size="18" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(m.labelTr)}</text>
    </g>
  </svg>`;
}

function renderMuseumExhibitSvg(exhibitId) {
  const ex = MUSEUM_EXHIBIT_POOL_8.find((e) => e.id === exhibitId) || MUSEUM_EXHIBIT_POOL_8[0];
  const fid = `p90_ex_${ex.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${ex.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="102" r="62" fill="#F2E7D3"/>
      <rect x="58" y="146" width="104" height="32" rx="8" fill="#E3D2B8" stroke="${INK}" stroke-width="3.4"/>
      ${drawExhibitGlyph(ex.id, 110, 102, 1.45)}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 40th Room Grand Story Museum hall with 4 curated exhibit pedestals.
 * @param {{ curatedExhibitIds?: string[], eveningMode?: boolean, childName?: string, totalStars?: number, sceneId?: string }} [opts]
 */
function renderMuseumHallStageSvg(opts = {}) {
  const {
    curatedExhibitIds = ['palette', 'dinosaur', 'rocket', 'lighthouse'],
    eveningMode = false,
    childName = 'Defne',
    totalStars = 40,
    sceneId = 'sunlit_museum_hall',
  } = opts;
  const fid = `p90_stage_${sceneId}_${eveningMode ? 'eve' : 'day'}_paper`;
  const wallTop = eveningMode ? '#354566' : '#F6ECDC';
  const wallBot = eveningMode ? '#4A5B7C' : '#FAF5EB';
  const archSky = eveningMode ? '#273552' : '#DCEEF7';
  const floorFill = eveningMode ? '#8C7055' : '#D9BC98';
  const pedX = [180, 380, 580, 780];

  const pedestals = pedX
    .map((px, i) => {
      const exId = (curatedExhibitIds || [])[i];
      const ex = MUSEUM_EXHIBIT_POOL_8.find((e) => e.id === exId);
      return `<g>
        <!-- Spotlight Glow -->
        <polygon points="${px - 18},158 ${px + 18},158 ${px + 66},372 ${px - 66},372" fill="#FBE6A2" opacity="${eveningMode ? '0.26' : '0.18'}"/>
        <!-- Glass Dome Rim -->
        <path d="M${px - 52},364 L${px - 52},284 A52,52 0 0,1 ${px + 52},284 L${px + 52},364 Z" fill="#FFFFFF" opacity="0.22" stroke="${INK}" stroke-width="2.6"/>
        <!-- Pedestal Base -->
        <rect x="${px - 58}" y="364" width="116" height="118" rx="10" fill="#EFE4D2" stroke="${INK}" stroke-width="3.6"/>
        <rect x="${px - 66}" y="354" width="132" height="18" rx="6" fill="#E3CEAE" stroke="${INK}" stroke-width="3.2"/>
        <rect x="${px - 42}" y="402" width="84" height="28" rx="8" fill="#E5B44B" stroke="${INK}" stroke-width="2.4"/>
        <text x="${px}" y="421" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${ex ? escapeXml(ex.nameTr) : 'Boş Kaide'}</text>
        ${ex ? drawExhibitGlyph(ex.id, px, 314, 1.15) : `<circle cx="${px}" cy="314" r="18" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.5"/>`}
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="40. Oda Büyük Masal Müzesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p90_wall_${eveningMode ? 'e' : 'd'}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${wallTop}"/>
        <stop offset="100%" stop-color="${wallBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p90_wall_${eveningMode ? 'e' : 'd'})"/>

      <!-- Grand Skylight Arches -->
      <path d="M120,250 A120,120 0 0,1 360,250 L360,360 L120,360 Z" fill="${archSky}" stroke="${INK}" stroke-width="3.6"/>
      <path d="M360,250 A120,120 0 0,1 600,250 L600,360 L360,360 Z" fill="${archSky}" stroke="${INK}" stroke-width="3.6"/>
      <path d="M600,250 A120,120 0 0,1 840,250 L840,360 L600,360 Z" fill="${archSky}" stroke="${INK}" stroke-width="3.6"/>

      ${eveningMode ? `<g fill="#FBE6A2">
        <circle cx="210" cy="182" r="4"/>
        <circle cx="290" cy="212" r="3"/>
        <circle cx="480" cy="172" r="5"/>
        <circle cx="690" cy="192" r="4"/>
        <circle cx="760" cy="224" r="3"/>
      </g>` : `<circle cx="748" cy="196" r="28" fill="#F9DB83" stroke="${INK}" stroke-width="2.6"/>`}

      <!-- Museum Floor & Velvet Runner -->
      <rect x="0" y="454" width="960" height="86" fill="${floorFill}" stroke="${INK}" stroke-width="3.6"/>
      <polygon points="84,540 160,468 800,468 876,540" fill="#C96453" stroke="${INK}" stroke-width="3"/>

      <!-- 90 Paket / 40 Oda Celebration Banner -->
      <g transform="translate(480, 74)">
        <rect x="-252" y="-38" width="504" height="72" rx="22" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
        <rect x="-240" y="-28" width="480" height="52" rx="14" fill="#F6E5BE" stroke="#D4A23A" stroke-width="2.4"/>
        <text x="0" y="-2" text-anchor="middle" font-size="22" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(childName)}’nin 40. Oda Masal Müzesi</text>
        <text x="0" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#7D5B34" font-family="ui-rounded, system-ui, sans-serif">90 Paket · 40 Oda · 1.111 SVG · ${Number(totalStars) || 0} Yıldız</text>
      </g>

      <!-- 4 Curated Pedestals -->
      ${pedestals}
    </g>
  </svg>`;
}

function renderMuseumSceneSvg(sceneId) {
  if (sceneId === 'golden_evening_gallery') {
    return renderMuseumHallStageSvg({
      sceneId: 'golden_evening_gallery',
      curatedExhibitIds: ['pottery', 'bouquet', 'honeyjar', 'cinema'],
      eveningMode: true,
      childName: 'Defne',
      totalStars: 90,
    });
  }
  return renderMuseumHallStageSvg({
    sceneId: 'sunlit_museum_hall',
    curatedExhibitIds: ['palette', 'dinosaur', 'rocket', 'lighthouse'],
    eveningMode: false,
    childName: 'Defne',
    totalStars: 40,
  });
}

/**
 * Generates a downloadable 1200x850 personalized Storybook Yearbook & 40-Room Museum Cover (.svg).
 * @param {{ childName?: string, curatedExhibitIds?: string[], totalStars?: number, totalRooms?: number, totalSvgs?: number }} [opts]
 */
function buildMuseumYearbookCoverSvg(opts = {}) {
  const {
    childName = 'Defne',
    curatedExhibitIds = ['palette', 'dinosaur', 'rocket', 'lighthouse'],
    totalStars = 40,
    totalRooms = 40,
    totalSvgs = 1111,
  } = opts;
  const fid = 'p90_yearbook_cover_paper';
  const safeName = escapeXml(childName || 'Minik Kâşif');
  const chosen = (curatedExhibitIds && curatedExhibitIds.length > 0 ? curatedExhibitIds : ['palette', 'dinosaur', 'rocket', 'lighthouse']).slice(0, 4);

  const exhibitCards = chosen
    .map((id, idx) => {
      const ex = MUSEUM_EXHIBIT_POOL_8.find((e) => e.id === id) || MUSEUM_EXHIBIT_POOL_8[idx];
      const cx = 240 + idx * 240;
      return `<g>
        <rect x="${cx - 94}" y="454" width="188" height="214" rx="24" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
        <circle cx="${cx}" cy="534" r="56" fill="#F2E6D0"/>
        ${drawExhibitGlyph(ex.id, cx, 534, 1.35)}
        <text x="${cx}" y="636" text-anchor="middle" font-size="20" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(ex.nameTr)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-label="${safeName} Masal Yıllığı Kapağı">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p90_yb_bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FBF5E8"/>
        <stop offset="100%" stop-color="#F1E4CC"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="1200" height="850" fill="url(#p90_yb_bg)"/>
      <!-- Storybook Gold Frame -->
      <rect x="34" y="34" width="1132" height="782" rx="42" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="742" rx="30" fill="none" stroke="#D4A23A" stroke-width="3.5" stroke-dasharray="10 8"/>

      <!-- Top Gold Seal -->
      <g transform="translate(600, 128)">
        <rect x="-250" y="-34" width="500" height="68" rx="34" fill="#F4DC9A" stroke="${INK}" stroke-width="3.6"/>
        <text x="0" y="9" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">BOYA · DUY · SÖYLE · MASAL YILLIĞI</text>
      </g>

      <!-- Child Name Headline -->
      <text x="600" y="256" text-anchor="middle" font-size="56" font-weight="900" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${safeName}</text>
      <text x="600" y="310" text-anchor="middle" font-size="28" font-weight="700" fill="#8C6239" font-family="ui-rounded, system-ui, sans-serif">40. Oda Büyük Masal Müzesi Baş Küratörü</text>

      <!-- Milestone Summary Line -->
      <rect x="190" y="346" width="820" height="66" rx="20" fill="#F4ECDC" stroke="${INK}" stroke-width="3"/>
      <text x="600" y="388" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">90 Paket  ·  ${Number(totalRooms) || 40} Canlı Oda  ·  ${Number(totalSvgs) || 1111} Resimli Kitap SVG  ·  ${Number(totalStars) || 0} Yıldız</text>

      <!-- 4 Curated Favorite Exhibits -->
      ${exhibitCards}

      <!-- Footer Signature -->
      <text x="600" y="746" text-anchor="middle" font-size="21" font-weight="700" fill="#6B5B4F" font-family="ui-rounded, system-ui, sans-serif">Sevgi, merak ve hayal gücüyle büyüyen masal yolculuğumuzun hatırası</text>
    </g>
  </svg>`;
}

function playExhibitPlaceCue(index = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [440, 523.25, 659.25, 783.99];
    const freq = notes[Math.abs(index) % notes.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.34);
  } catch {
    // Ignore audio errors
  }
}

function playYearbookFanfareCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // Ignore audio errors
  }
}

/* speakMuseumGuide: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPack90Svgs() {
  const out = {};
  for (const sc of MUSEUM_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderMuseumSceneSvg(sc.id);
  }
  for (const m of MUSEUM_MILESTONES_4) {
    out[`milestone-${m.id}.svg`] = renderMuseumMilestoneSvg(m.id);
  }
  for (const ex of MUSEUM_EXHIBITS_4) {
    out[`exhibit-${ex.id}.svg`] = renderMuseumExhibitSvg(ex.id);
  }
  return out;
}

if(typeof window!=='undefined')window.BDS_PACK90={MUSEUM_SCENES_2,MUSEUM_MILESTONES_4,MUSEUM_EXHIBIT_POOL_8,MUSEUM_EXHIBITS_4,renderMuseumMilestoneSvg,renderMuseumExhibitSvg,renderMuseumHallStageSvg,renderMuseumSceneSvg,buildMuseumYearbookCoverSvg,playExhibitPlaceCue,playYearbookFanfareCue,exportAllPack90Svgs};

})();
// ---- 91-ahsap-muzik-kutusu-ve-melodi-v2 (wooden-music-box-studio-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 91 — Ahşap Müzik Kutusu & Kurmalı Melodi Atölyesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 spinning figurines, 4 wooden box finishes & 4-step pentatonic WebAudio lullaby cylinder.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const MUSICBOX_SCENES_2 = [
  {
    id: 'cozy_musicbox_bench',
    titleTr: 'Sıcak Ahşap Müzik Kutusu Tezgâhı',
    titleEn: 'Cozy Wooden Music Box Bench',
    subtitleTr: 'Figürünü seç, notaları diz ve altın anahtarı kurup ninniyi dinle!',
  },
  {
    id: 'starlight_lullaby_shelf',
    titleTr: 'Yıldızlı Akşam Melodi Rafı',
    titleEn: 'Starlight Evening Melody Shelf',
    subtitleTr: 'Yumuşak çan tınılarıyla huzurlu bir masal melodisi kur.',
  },
];

const MUSICBOX_FINISHES_4 = [
  { id: 'walnut', nameTr: 'Sıcak Ceviz', nameEn: 'Warm Walnut', fill: '#B67D52', trim: '#E5B44B' },
  { id: 'cherry', nameTr: 'Kiraz Ahşabı', nameEn: 'Cherry Wood', fill: '#CC7A62', trim: '#F4D58D' },
  { id: 'sky_pastel', nameTr: 'Gökyüzü Mavisi', nameEn: 'Sky Pastel', fill: '#7BAED0', trim: '#F8DF95' },
  { id: 'mint_cream', nameTr: 'Adaçayı Yeşili', nameEn: 'Sage Mint', fill: '#84B48E', trim: '#F6E09E' },
];

const MUSICBOX_FIGURINES_4 = [
  {
    id: 'dancing_fox',
    nameTr: 'Dans Eden Tilki',
    nameEn: 'Dancing Fox',
    fill: '#E08253',
    lineTr: 'Minik tilki altın anahtar dönünce yıldızların altında neşeyle vals yapıyor!',
    lineEn: 'The little fox waltzes happily beneath the stars as the golden key turns!',
  },
  {
    id: 'star_bunny',
    nameTr: 'Yıldızlı Tavşan',
    nameEn: 'Star Bunny',
    fill: '#F5E7D3',
    lineTr: 'Yumuşak kulaklı tavşan, müzik kutusunun sakin tınısıyla bulutlara selam veriyor!',
    lineEn: 'The soft-eared bunny waves to the clouds with the gentle music box chime!',
  },
  {
    id: 'floating_whale',
    nameTr: 'Süzülen Balina',
    nameEn: 'Floating Whale',
    fill: '#6FA6CE',
    lineTr: 'Mavi balina gökyüzü dalgalarında usulca süzülürken tatlı çanlar çalıyor!',
    lineEn: 'The blue whale glides gently across sky waves as sweet bells ring!',
  },
  {
    id: 'paper_bird',
    nameTr: 'Kâğıt Kuş',
    nameEn: 'Paper Bird',
    fill: '#E8B84B',
    lineTr: 'Altın kâğıt kuş her notada kanatlarını çırpıp odaya huzur taşıyor!',
    lineEn: 'The golden paper bird flutters on every note and brings calm joy!',
  },
];

const MUSICBOX_NOTES_4 = [
  { id: 'do', labelTr: 'Do', freq: 523.25, color: '#E07A5F' },
  { id: 're', labelTr: 'Re', freq: 587.33, color: '#E8B84B' },
  { id: 'mi', labelTr: 'Mi', freq: 659.25, color: '#79AD83' },
  { id: 'sol', labelTr: 'Sol', freq: 783.99, color: '#6FA6CE' },
];

function drawFigurineGlyph(figId, cx, cy, scale = 1) {
  if (figId === 'dancing_fox') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="18" rx="22" ry="20" fill="#E08253" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="0" cy="22" rx="12" ry="12" fill="#FAF4E8"/>
      <path d="M18,22 C36,24 42,6 28,0 C20,4 18,14 18,22 Z" fill="#E08253" stroke="${INK}" stroke-width="3"/>
      <circle cx="31" cy="5" r="5" fill="#FAF4E8"/>
      <polygon points="-18,-10 -12,-32 -2,-16" fill="#E08253" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="18,-10 12,-32 2,-16" fill="#E08253" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="0" cy="-6" r="20" fill="#E08253" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-16,0 Q0,14 16,0 Q0,4 -16,0 Z" fill="#FAF4E8"/>
      <circle cx="-7" cy="-8" r="2.6" fill="${INK}"/>
      <circle cx="7" cy="-8" r="2.6" fill="${INK}"/>
      <circle cx="0" cy="-1" r="3" fill="${INK}"/>
    </g>`;
  }
  if (figId === 'star_bunny') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="-9" cy="-32" rx="7" ry="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="9" cy="-32" rx="7" ry="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="-9" cy="-32" rx="3.2" ry="11" fill="#F0B5A8"/>
      <ellipse cx="9" cy="-32" rx="3.2" ry="11" fill="#F0B5A8"/>
      <ellipse cx="0" cy="18" rx="20" ry="19" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="0" cy="-6" r="19" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="-7" cy="-8" r="2.5" fill="${INK}"/>
      <circle cx="7" cy="-8" r="2.5" fill="${INK}"/>
      <circle cx="0" cy="-2" r="2.6" fill="#E08276"/>
      <path d="M-5,3 Q0,8 5,3" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M22,-14 L25,-7 L32,-6 L27,-1 L28,6 L22,3 L16,6 L17,-1 L12,-6 L19,-7 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (figId === 'floating_whale') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-30,6 C-30,-16 14,-20 26,-4 C34,6 32,20 18,22 L-18,22 C-28,22 -30,14 -30,6 Z" fill="#6FA6CE" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-24,14 C-10,8 8,8 22,14 L18,22 L-18,22 Z" fill="#EAF4FA"/>
      <path d="M-28,8 L-42,-4 L-38,10 L-44,18 L-26,14 Z" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="12" cy="0" r="2.8" fill="${INK}"/>
      <path d="M4,8 Q10,13 16,8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M2,-18 C0,-28 -8,-30 -10,-24 M2,-18 C4,-28 12,-30 14,-24" fill="none" stroke="#8CC5E3" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="-28,6 0,-12 28,2 8,20 -18,20" fill="#E8B84B" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="-6,-4 -20,-28 10,-12" fill="#F6D77B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="24,2 38,-2 26,10" fill="#D96B52" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="15" cy="1" r="2.6" fill="${INK}"/>
  </g>`;
}

function renderMusicBoxFigurineSvg(figId) {
  const fig = MUSICBOX_FIGURINES_4.find((f) => f.id === figId) || MUSICBOX_FIGURINES_4[0];
  const fid = `p91_fig_${fig.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${fig.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#F1E7D5"/>
      ${drawFigurineGlyph(fig.id, 110, 118, 1.65)}
    </g>
  </svg>`;
}

function renderMusicBoxFinishSvg(finishId) {
  const fin = MUSICBOX_FINISHES_4.find((f) => f.id === finishId) || MUSICBOX_FINISHES_4[0];
  const fid = `p91_fin_${fin.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${fin.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <rect x="46" y="78" width="128" height="84" rx="18" fill="${fin.fill}" stroke="${INK}" stroke-width="4"/>
      <rect x="58" y="92" width="104" height="56" rx="10" fill="none" stroke="${fin.trim}" stroke-width="3.5"/>
      <circle cx="110" cy="120" r="14" fill="${fin.trim}" stroke="${INK}" stroke-width="3"/>
      <path d="M174,116 L194,116 M194,104 C202,104 202,128 194,128" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 wooden music box stage with spinning figurine, cylinder pins, and golden wind-up key.
 * @param {{ finishId?: string, figurineId?: string, activeStep?: number, melodySteps?: number[], isPlaying?: boolean, eveningMode?: boolean, sceneId?: string }} [opts]
 */
function renderMusicBoxStageSvg(opts = {}) {
  const {
    finishId = 'walnut',
    figurineId = 'dancing_fox',
    activeStep = -1,
    melodySteps = [0, 2, 3, 1],
    isPlaying = false,
    eveningMode = false,
    sceneId = 'cozy_musicbox_bench',
  } = opts;
  const fid = `p91_stage_${sceneId}_${eveningMode ? 'e' : 'd'}_paper`;
  const fin = MUSICBOX_FINISHES_4.find((f) => f.id === finishId) || MUSICBOX_FINISHES_4[0];
  const bgTop = eveningMode ? '#303F5E' : '#F4ECDF';
  const bgBot = eveningMode ? '#435578' : '#FAF5EB';
  const figTilt = isPlaying && activeStep >= 0 ? (activeStep % 2 === 0 ? -7 : 7) : 0;

  const pinMarkup = (melodySteps || [0, 2, 3, 1]).slice(0, 4).map((noteIdx, stepIdx) => {
    const note = MUSICBOX_NOTES_4[noteIdx % MUSICBOX_NOTES_4.length];
    const cx = 366 + stepIdx * 76;
    const isHit = activeStep === stepIdx;
    return `<g>
      <circle cx="${cx}" cy="356" r="${isHit ? 22 : 18}" fill="${note.color}" stroke="${INK}" stroke-width="3.4"/>
      <text x="${cx}" y="362" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFDF8" font-family="ui-rounded, system-ui, sans-serif">${note.labelTr}</text>
      ${isHit ? `<circle cx="${cx}" cy="356" r="28" fill="none" stroke="#F9DB83" stroke-width="3.5"/>` : ''}
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Ahşap Müzik Kutusu Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p91_bg_${eveningMode ? 'e' : 'd'}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p91_bg_${eveningMode ? 'e' : 'd'})"/>

      <!-- Soft Window / Starlight Backdrop -->
      <rect x="86" y="48" width="210" height="220" rx="28" fill="${eveningMode ? '#222F4A' : '#DCEEF7'}" stroke="${INK}" stroke-width="3.8"/>
      <line x1="191" y1="48" x2="191" y2="268" stroke="${INK}" stroke-width="3.4"/>
      <line x1="86" y1="158" x2="296" y2="158" stroke="${INK}" stroke-width="3.4"/>
      ${eveningMode ? `<circle cx="144" cy="102" r="22" fill="#F9DB83"/><circle cx="242" cy="96" r="4" fill="#FFFDF8"/><circle cx="256" cy="134" r="3" fill="#FFFDF8"/>` : `<circle cx="238" cy="102" r="24" fill="#F9DB83" stroke="${INK}" stroke-width="2.6"/>`}

      <!-- Warm Wooden Workbench -->
      <rect x="0" y="424" width="960" height="116" fill="#D5B28B" stroke="${INK}" stroke-width="4"/>
      <line x1="0" y1="464" x2="960" y2="464" stroke="${INK}" stroke-width="2.4" opacity="0.35"/>

      <!-- Floating Music Notes When Playing -->
      ${isPlaying ? `<g stroke="${INK}" stroke-width="2.6">
        <circle cx="352" cy="134" r="8" fill="#E07A5F"/>
        <line x1="360" y1="134" x2="360" y2="96"/>
        <circle cx="614" cy="118" r="8" fill="#F2CA5E"/>
        <line x1="622" y1="118" x2="622" y2="80"/>
        <circle cx="672" cy="164" r="7" fill="#79AD83"/>
        <line x1="679" y1="164" x2="679" y2="132"/>
      </g>` : ''}

      <!-- Open Wooden Music Box Body -->
      <g>
        <!-- Open Lid -->
        <path d="M312,248 L352,138 L608,138 L648,248 Z" fill="${fin.fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M342,238 L372,158 L588,158 L618,238 Z" fill="#FAF2E3" stroke="${fin.trim}" stroke-width="3.2"/>
        <!-- Spinning Turntable Disc -->
        <ellipse cx="480" cy="248" rx="94" ry="22" fill="#F4DC9A" stroke="${INK}" stroke-width="3.6"/>
        <!-- Figurine On Turntable -->
        <g transform="rotate(${figTilt} 480 230)">
          ${drawFigurineGlyph(figurineId, 480, 198, 1.32)}
        </g>

        <!-- Front Box Body -->
        <rect x="292" y="256" width="376" height="186" rx="26" fill="${fin.fill}" stroke="${INK}" stroke-width="4.2"/>
        <rect x="316" y="280" width="328" height="138" rx="18" fill="#FAF4E8" stroke="${fin.trim}" stroke-width="3.6"/>
        <!-- Brass Melody Cylinder Window -->
        <rect x="334" y="324" width="292" height="64" rx="16" fill="#EED9B4" stroke="${INK}" stroke-width="3.2"/>
        ${pinMarkup}

        <!-- Golden Wind-Up Key on Right Side -->
        <g transform="translate(668, 348)">
          <rect x="0" y="-8" width="42" height="16" rx="6" fill="#E5B44B" stroke="${INK}" stroke-width="3.2"/>
          <ellipse cx="56" cy="-18" rx="18" ry="14" fill="#F4D378" stroke="${INK}" stroke-width="3.4"/>
          <ellipse cx="56" cy="18" rx="18" ry="14" fill="#F4D378" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="56" cy="0" r="10" fill="#E5B44B" stroke="${INK}" stroke-width="3"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function renderMusicBoxSceneSvg(sceneId) {
  if (sceneId === 'starlight_lullaby_shelf') {
    return renderMusicBoxStageSvg({
      sceneId: 'starlight_lullaby_shelf',
      finishId: 'sky_pastel',
      figurineId: 'floating_whale',
      activeStep: 2,
      melodySteps: [0, 2, 3, 1],
      isPlaying: true,
      eveningMode: true,
    });
  }
  return renderMusicBoxStageSvg({
    sceneId: 'cozy_musicbox_bench',
    finishId: 'walnut',
    figurineId: 'dancing_fox',
    activeStep: 0,
    melodySteps: [0, 2, 3, 1],
    isPlaying: true,
    eveningMode: false,
  });
}

function playMusicBoxNote(noteIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const note = MUSICBOX_NOTES_4[Math.abs(noteIdx) % MUSICBOX_NOTES_4.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.48);
  } catch {
    // Ignore audio errors
  }
}

function playMusicBoxMelody(steps = [0, 2, 3, 1], soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    steps.slice(0, 4).forEach((noteIdx, i) => {
      const note = MUSICBOX_NOTES_4[Math.abs(noteIdx) % MUSICBOX_NOTES_4.length];
      const t = ctx.currentTime + i * 0.34;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // Ignore audio errors
  }
}

/* speakMusicBoxLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPack91Svgs() {
  const out = {};
  for (const sc of MUSICBOX_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderMusicBoxSceneSvg(sc.id);
  }
  for (const fig of MUSICBOX_FIGURINES_4) {
    out[`figurine-${fig.id}.svg`] = renderMusicBoxFigurineSvg(fig.id);
  }
  for (const fin of MUSICBOX_FINISHES_4) {
    out[`finish-${fin.id}.svg`] = renderMusicBoxFinishSvg(fin.id);
  }
  return out;
}

if(typeof window!=='undefined')window.BDS_PACK91={MUSICBOX_SCENES_2,MUSICBOX_FINISHES_4,MUSICBOX_FIGURINES_4,MUSICBOX_NOTES_4,renderMusicBoxFigurineSvg,renderMusicBoxFinishSvg,renderMusicBoxStageSvg,renderMusicBoxSceneSvg,playMusicBoxNote,playMusicBoxMelody,exportAllPack91Svgs};

})();
// ---- 92-gokkusagi-ruzgar-degirmeni-ve-firildak-v2 (rainbow-windmill-pinwheel-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 92 — Gökkuşağı Rüzgâr Değirmeni & Fırıldak Tepesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 pastel pinwheel palettes, 4 center buttons, 3 breeze speeds & clean wind energy facts.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const WINDMILL_SCENES_2 = [
  {
    id: 'breezy_pinwheel_hill',
    titleTr: 'Güneşli Rüzgâr Değirmeni Tepesi',
    titleEn: 'Sunny Windmill & Pinwheel Hill',
    subtitleTr: 'Kâğıt fırıldağını tasarla, esintiyi ayarla ve yel değirmenini döndür!',
  },
  {
    id: 'golden_breeze_meadow',
    titleTr: 'Altın Meltem & Rüzgâr Çanı Çayırı',
    titleEn: 'Golden Breeze & Wind Chime Meadow',
    subtitleTr: 'Temiz rüzgâr enerjisi değirmenleri ve fırıldakları usulca döndürür.',
  },
];

const PINWHEEL_PALETTES_4 = [
  { id: 'rainbow', nameTr: 'Gökkuşağı', nameEn: 'Rainbow', colors: ['#E07A5F', '#F2CA5E', '#79AD83', '#6FA6CE'] },
  { id: 'sunset', nameTr: 'Gün Batımı', nameEn: 'Sunset', colors: ['#E58C7C', '#F4B860', '#E8995E', '#D87A88'] },
  { id: 'meadow', nameTr: 'Bahar Çayırı', nameEn: 'Spring Meadow', colors: ['#79AD83', '#B4D48E', '#F2CA5E', '#88BFC9'] },
  { id: 'sky_cloud', nameTr: 'Bulut Mavisi', nameEn: 'Cloud Sky', colors: ['#6FA6CE', '#9AC5E2', '#F7D98C', '#A695CC'] },
];

const PINWHEEL_CENTERS_4 = [
  { id: 'sun', nameTr: 'Güneş Düğmesi', nameEn: 'Sun Button', fill: '#F2CA5E' },
  { id: 'daisy', nameTr: 'Papatya Düğmesi', nameEn: 'Daisy Button', fill: '#FAF4E8' },
  { id: 'star', nameTr: 'Yıldız Düğmesi', nameEn: 'Star Button', fill: '#E5B44B' },
  { id: 'heart', nameTr: 'Kalp Düğmesi', nameEn: 'Heart Button', fill: '#E5857C' },
];

const BREEZE_LEVELS_3 = [
  {
    level: 1,
    nameTr: 'Hafif Meltem',
    nameEn: 'Gentle Breeze',
    factTr: 'Hafif meltem papatyaları sallar ve kâğıt fırıldağı usulca döndürür!',
    factEn: 'A gentle breeze sways the daisies and turns the paper pinwheel softly!',
  },
  {
    level: 2,
    nameTr: 'Neşeli Rüzgâr',
    nameEn: 'Cheerful Wind',
    factTr: 'Rüzgâr değirmenleri temiz rüzgâr gücüyle doğayı koruyarak elektrik üretir!',
    factEn: 'Windmills turn clean wind power into friendly energy for our planet!',
  },
  {
    level: 3,
    nameTr: 'Gökkuşağı Esintisi',
    nameEn: 'Rainbow Gust',
    factTr: 'Gökkuşağı esintisiyle hem fırıldak hem değirmen kanatları rüzgâr çanlarıyla dans eder!',
    factEn: 'With a rainbow gust, both pinwheel and windmill blades dance with wind chimes!',
  },
];

function drawPinwheelGlyph(paletteId, centerId, cx, cy, scale = 1, angleDeg = 0) {
  const pal = PINWHEEL_PALETTES_4.find((p) => p.id === paletteId) || PINWHEEL_PALETTES_4[0];
  const ctr = PINWHEEL_CENTERS_4.find((c) => c.id === centerId) || PINWHEEL_CENTERS_4[0];
  const blades = [0, 90, 180, 270]
    .map((rot, i) => `<g transform="rotate(${rot})">
      <path d="M0,0 L-12,-46 C4,-54 28,-38 22,-16 Z" fill="${pal.colors[i]}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    </g>`)
    .join('');

  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-5" y="0" width="10" height="84" rx="5" fill="#C48F5C" stroke="${INK}" stroke-width="3"/>
    <g transform="rotate(${angleDeg})">
      ${blades}
      <circle cx="0" cy="0" r="14" fill="${ctr.fill}" stroke="${INK}" stroke-width="3"/>
      <circle cx="0" cy="0" r="4.5" fill="${INK}"/>
    </g>
  </g>`;
}

function renderPinwheelDesignSvg(paletteId) {
  const pal = PINWHEEL_PALETTES_4.find((p) => p.id === paletteId) || PINWHEEL_PALETTES_4[0];
  const fid = `p92_pin_${pal.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${pal.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="100" r="64" fill="#EBF4F8"/>
      ${drawPinwheelGlyph(pal.id, 'sun', 110, 96, 1.15, 18)}
    </g>
  </svg>`;
}

function renderPinwheelCenterSvg(centerId) {
  const ctr = PINWHEEL_CENTERS_4.find((c) => c.id === centerId) || PINWHEEL_CENTERS_4[0];
  const fid = `p92_ctr_${ctr.id}_paper`;
  let shape = `<circle cx="110" cy="110" r="42" fill="${ctr.fill}" stroke="${INK}" stroke-width="4"/>`;
  if (ctr.id === 'star') {
    shape = `<path d="M110,58 L124,90 L160,94 L132,118 L140,152 L110,134 L80,152 L88,118 L60,94 L96,90 Z" fill="${ctr.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else if (ctr.id === 'heart') {
    shape = `<path d="M110,152 C66,122 58,84 82,70 C95,62 105,70 110,82 C115,70 125,62 138,70 C162,84 154,122 110,152 Z" fill="${ctr.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else if (ctr.id === 'daisy') {
    shape = `<g>
      <circle cx="110" cy="74" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="146" cy="110" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="146" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="74" cy="110" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="110" r="20" fill="#F2CA5E" stroke="${INK}" stroke-width="3.4"/>
    </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${ctr.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="66" fill="#F2E8D5"/>
      ${shape}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 hilltop Windmill & Pinwheel meadow stage.
 * @param {{ paletteId?: string, centerId?: string, breezeLevel?: number, spinStep?: number, sceneId?: string }} [opts]
 */
function renderWindmillHillStageSvg(opts = {}) {
  const {
    paletteId = 'rainbow',
    centerId = 'sun',
    breezeLevel = 2,
    spinStep = 0,
    sceneId = 'breezy_pinwheel_hill',
  } = opts;
  const fid = `p92_stage_${sceneId}_paper`;
  const lvl = Math.max(1, Math.min(3, Number(breezeLevel) || 1));
  const bladeAngle = ((Number(spinStep) || 0) * (25 + lvl * 18)) % 360;
  const skyTop = sceneId === 'golden_breeze_meadow' ? '#FBE8C5' : '#D5EEF8';

  const windSwirls = Array.from({ length: lvl })
    .map((_, i) => {
      const y = 108 + i * 52;
      const x = 110 + i * 44;
      return `<path d="M${x},${y} C${x + 65},${y - 14} ${x + 125},${y + 12} ${x + 184},${y - 4} C${x + 206},${y - 10} ${x + 206},${y - 30} ${x + 186},${y - 28}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.88"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Rüzgâr Değirmeni ve Fırıldak Tepesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p92_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="#FAF6EC"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p92_sky)"/>
      <circle cx="144" cy="94" r="46" fill="#F9DB83" stroke="${INK}" stroke-width="3.5"/>
      ${windSwirls}

      <!-- Rolling Green Hills -->
      <path d="M0,360 Q260,268 540,340 T960,316 L960,540 L0,540 Z" fill="#C4DEB0" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0,418 Q360,368 680,418 T960,404 L960,540 L0,540 Z" fill="#9FC589" stroke="${INK}" stroke-width="3.5"/>

      <!-- Storybook Windmill on Left-Center Hill -->
      <g transform="translate(330, 312)">
        <polygon points="-58,86 -36,-116 36,-116 58,86" fill="#FAF2E4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-48,-112 C-48,-168 48,-168 48,-112 Z" fill="#D96B52" stroke="${INK}" stroke-width="4"/>
        <path d="M-20,86 L-20,28 A20,20 0 0,1 20,28 L20,86 Z" fill="#B98454" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-36" r="16" fill="#8CC5E3" stroke="${INK}" stroke-width="3.2"/>
        <!-- Spinning Windmill Sails -->
        <g transform="translate(0, -104) rotate(${bladeAngle})">
          <g>
            <line x1="-138" y1="0" x2="138" y2="0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
            <line x1="0" y1="-138" x2="0" y2="138" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
            <rect x="26" y="-26" width="102" height="24" rx="6" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
            <rect x="-128" y="2" width="102" height="24" rx="6" fill="#79AD83" stroke="${INK}" stroke-width="3"/>
            <rect x="2" y="26" width="24" height="102" rx="6" fill="#6FA6CE" stroke="${INK}" stroke-width="3"/>
            <rect x="-26" y="-128" width="24" height="102" rx="6" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
            <circle cx="0" cy="0" r="16" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
          </g>
        </g>
      </g>

      <!-- Child's Crafted Pinwheel Standing Tall on Right Meadow -->
      ${drawPinwheelGlyph(paletteId, centerId, 682, 294, 1.85, bladeAngle * 1.4)}

      <!-- Meadow Daisies -->
      <g>
        <circle cx="152" cy="462" r="10" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="152" cy="462" r="4" fill="#F2CA5E"/>
        <circle cx="524" cy="474" r="10" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="524" cy="474" r="4" fill="#F2CA5E"/>
        <circle cx="834" cy="456" r="10" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="834" cy="456" r="4" fill="#F2CA5E"/>
      </g>
    </g>
  </svg>`;
}

function renderWindmillSceneSvg(sceneId) {
  if (sceneId === 'golden_breeze_meadow') {
    return renderWindmillHillStageSvg({
      sceneId: 'golden_breeze_meadow',
      paletteId: 'sunset',
      centerId: 'star',
      breezeLevel: 3,
      spinStep: 2,
    });
  }
  return renderWindmillHillStageSvg({
    sceneId: 'breezy_pinwheel_hill',
    paletteId: 'rainbow',
    centerId: 'sun',
    breezeLevel: 2,
    spinStep: 1,
  });
}

function playWindmillBreezeCue(breezeLevel = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const sets = [
      [523.25, 659.25],
      [587.33, 783.99, 880],
      [659.25, 783.99, 1046.5, 1174.66],
    ];
    const notes = sets[Math.max(0, Math.min(2, (breezeLevel || 1) - 1))];
    notes.forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch {
    // Ignore audio errors
  }
}

/* speakWindmillFact: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPack92Svgs() {
  const out = {};
  for (const sc of WINDMILL_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderWindmillSceneSvg(sc.id);
  }
  for (const pal of PINWHEEL_PALETTES_4) {
    out[`pinwheel-${pal.id}.svg`] = renderPinwheelDesignSvg(pal.id);
  }
  for (const ctr of PINWHEEL_CENTERS_4) {
    out[`center-${ctr.id}.svg`] = renderPinwheelCenterSvg(ctr.id);
  }
  return out;
}

if(typeof window!=='undefined')window.BDS_PACK92={WINDMILL_SCENES_2,PINWHEEL_PALETTES_4,PINWHEEL_CENTERS_4,BREEZE_LEVELS_3,renderPinwheelDesignSvg,renderPinwheelCenterSvg,renderWindmillHillStageSvg,renderWindmillSceneSvg,playWindmillBreezeCue,exportAllPack92Svgs};

})();
// ---- 93-minik-posta-pul-ve-mektup-v2 (mini-post-stamp-letter-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 93 — Minik Posta Pul Atölyesi & Mektup Zarfı Stüdyosu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 postage stamps, 4 wax seals & downloadable 1200x800 Love Letter & Stamp Card (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const POSTOFFICE_SCENES_2 = [
  {
    id: 'pastel_letter_desk',
    titleTr: 'Sıcak Posta Pulu & Mektup Masası',
    titleEn: 'Cozy Postage Stamp & Letter Desk',
    subtitleTr: 'Sevdiğin birine özel pul ve mühürle mektup hazırla ve indir!',
  },
  {
    id: 'sunny_mailbox_corner',
    titleTr: 'Güneşli Posta Kutusu Köşesi',
    titleEn: 'Sunny Storybook Mailbox Corner',
    subtitleTr: 'Sevgi dolu her mektup kalpleri sıcacık yapar.',
  },
];

const LETTER_RECIPIENTS_4 = [
  {
    id: 'mom',
    nameTr: 'Canım Annem',
    nameEn: 'Dear Mom',
    noteTr: 'Seni kocaman seviyorum, iyi ki varsın!',
    noteEn: 'I love you so much, thank you for everything!',
  },
  {
    id: 'dad',
    nameTr: 'Canım Babam',
    nameEn: 'Dear Dad',
    noteTr: 'Seninle oyun oynamak en güzel macera!',
    noteEn: 'Playing together with you is the best adventure!',
  },
  {
    id: 'grandparent',
    nameTr: 'Sevgili Büyükanne & Büyükbaba',
    nameEn: 'Dear Grandparents',
    noteTr: 'Sıcacık masallarınız ve sarılmanız için teşekkürler!',
    noteEn: 'Thank you for your warm stories and cozy hugs!',
  },
  {
    id: 'friend',
    nameTr: 'En İyi Arkadaşım',
    nameEn: 'My Best Friend',
    noteTr: 'Birlikte gülmek ve paylaşmak harika!',
    noteEn: 'Laughing and sharing together is wonderful!',
  },
];

const POSTAGE_STAMPS_4 = [
  { id: 'post_butterfly', nameTr: 'Mavi Kelebek Pulu', nameEn: 'Blue Butterfly Stamp', bg: '#E3F1FA', fill: '#6FA6CE' },
  { id: 'post_rainbow', nameTr: 'Gökkuşağı Pulu', nameEn: 'Rainbow Stamp', bg: '#FDF3E1', fill: '#E07A5F' },
  { id: 'post_sailboat', nameTr: 'Yelkenli Pulu', nameEn: 'Sailboat Stamp', bg: '#E5F3EC', fill: '#5C9E6E' },
  { id: 'post_sunflower', nameTr: 'Ayçiçeği Pulu', nameEn: 'Sunflower Stamp', bg: '#FCF2D9', fill: '#E8B84B' },
];

const WAX_SEALS_4 = [
  { id: 'seal_berry', nameTr: 'Çilek Kırmızısı', nameEn: 'Berry Red', fill: '#D96B52' },
  { id: 'seal_gold', nameTr: 'Bal Altını', nameEn: 'Honey Gold', fill: '#E5B44B' },
  { id: 'seal_sage', nameTr: 'Orman Yeşili', nameEn: 'Forest Sage', fill: '#79AD83' },
  { id: 'seal_sky', nameTr: 'Gökyüzü Mavisi', nameEn: 'Sky Blue', fill: '#6FA6CE' },
];

function drawStampArt(stampId, cx, cy, scale = 1) {
  const st = POSTAGE_STAMPS_4.find((s) => s.id === stampId) || POSTAGE_STAMPS_4[0];
  let motif = '';
  if (st.id === 'post_butterfly') {
    motif = `<g>
      <ellipse cx="-16" cy="-8" rx="16" ry="14" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="16" cy="-8" rx="16" ry="14" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="-13" cy="12" rx="12" ry="11" fill="#9AC5E2" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="13" cy="12" rx="12" ry="11" fill="#9AC5E2" stroke="${INK}" stroke-width="2.6"/>
      <rect x="-4" y="-16" width="8" height="36" rx="4" fill="${INK}"/>
    </g>`;
  } else if (st.id === 'post_rainbow') {
    motif = `<g fill="none" stroke-linecap="round">
      <path d="M-28,16 A28,28 0 0,1 28,16" stroke="#E07A5F" stroke-width="7"/>
      <path d="M-21,16 A21,21 0 0,1 21,16" stroke="#F2CA5E" stroke-width="7"/>
      <path d="M-14,16 A14,14 0 0,1 14,16" stroke="#79AD83" stroke-width="7"/>
      <path d="M-7,16 A7,7 0 0,1 7,16" stroke="#6FA6CE" stroke-width="6"/>
    </g>`;
  } else if (st.id === 'post_sailboat') {
    motif = `<g>
      <polygon points="-24,10 24,10 16,24 -16,24" fill="#C98A5B" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <line x1="0" y1="10" x2="0" y2="-24" stroke="${INK}" stroke-width="3.2"/>
      <polygon points="2,-22 24,4 2,4" fill="#FAF4E8" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="-2,-16 -20,4 -2,4" fill="#79AD83" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
  } else {
    motif = `<g>
      <circle cx="0" cy="-16" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="16" cy="0" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="16" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-16" cy="0" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="12" fill="#8C623F" stroke="${INK}" stroke-width="2.8"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-42" y="-48" width="84" height="96" rx="8" fill="#FFFDF8" stroke="${INK}" stroke-width="3.2" stroke-dasharray="6 4"/>
    <rect x="-34" y="-40" width="68" height="80" rx="5" fill="${st.bg}" stroke="${INK}" stroke-width="2.4"/>
    ${motif}
  </g>`;
}

function renderPostageStampSvg(stampId) {
  const st = POSTAGE_STAMPS_4.find((s) => s.id === stampId) || POSTAGE_STAMPS_4[0];
  const fid = `p93_st_${st.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      ${drawStampArt(st.id, 110, 110, 1.48)}
    </g>
  </svg>`;
}

function renderWaxSealSvg(sealId) {
  const sl = WAX_SEALS_4.find((s) => s.id === sealId) || WAX_SEALS_4[0];
  const fid = `p93_sl_${sl.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${sl.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="60" fill="${sl.fill}" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="44" fill="none" stroke="#FAF4E8" stroke-width="3.2" opacity="0.8"/>
      <path d="M110,136 C82,116 78,92 94,82 C102,77 108,82 110,90 C112,82 118,77 126,82 C142,92 138,116 110,136 Z" fill="#FAF4E8" stroke="${INK}" stroke-width="2.6"/>
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 interactive Letter & Postage Stamp Desk stage.
 * @param {{ recipientId?: string, stampId?: string, sealId?: string, childName?: string, stamped?: boolean, sceneId?: string }} [opts]
 */
function renderPostOfficeDeskStageSvg(opts = {}) {
  const {
    recipientId = 'mom',
    stampId = 'post_butterfly',
    sealId = 'seal_berry',
    childName = 'Defne',
    stamped = true,
    sceneId = 'pastel_letter_desk',
  } = opts;
  const fid = `p93_stage_${sceneId}_paper`;
  const rec = LETTER_RECIPIENTS_4.find((r) => r.id === recipientId) || LETTER_RECIPIENTS_4[0];
  const seal = WAX_SEALS_4.find((s) => s.id === sealId) || WAX_SEALS_4[0];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Minik Posta Pul Atölyesi Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p93_desk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F6ECDC"/>
        <stop offset="100%" stop-color="#E7D4BA"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p93_desk)"/>

      <!-- Warm Stationery Desk Accent Mat -->
      <rect x="44" y="40" width="872" height="460" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="3.6"/>

      <!-- Large Tactile Envelope Centerpiece -->
      <g transform="translate(480, 276)">
        <rect x="-320" y="-178" width="640" height="356" rx="26" fill="#FFFDF8" stroke="${INK}" stroke-width="4.2"/>
        <!-- Airmail Trim Bar -->
        <rect x="-302" y="-160" width="604" height="10" rx="5" fill="#7BAED0" opacity="0.55"/>
        <rect x="-302" y="150" width="604" height="10" rx="5" fill="#D96B52" opacity="0.55"/>

        <!-- Envelope Top Flap Lines -->
        <path d="M-312,-168 L0,18 L312,-168" fill="none" stroke="${INK}" stroke-width="3" opacity="0.32"/>

        <!-- Postage Stamp Top Right -->
        ${drawStampArt(stampId, 232, -88, 1.02)}

        <!-- Gentle Postmark Waves if Stamped -->
        ${stamped ? `<g stroke="#8C623F" stroke-width="2.6" fill="none" opacity="0.72">
          <circle cx="144" cy="-90" r="28"/>
          <text x="144" y="-85" text-anchor="middle" font-size="11" font-weight="800" fill="#8C623F" stroke="none" font-family="ui-rounded, system-ui, sans-serif">MASAL POSTA</text>
          <path d="M174,-104 Q194,-112 214,-104"/>
          <path d="M174,-90 Q194,-98 214,-90"/>
          <path d="M174,-76 Q194,-84 214,-76"/>
        </g>` : ''}

        <!-- Address & Warm Message Lines -->
        <text x="-272" y="-76" font-size="18" font-weight="700" fill="#8C6D53" font-family="ui-rounded, system-ui, sans-serif">Kime:</text>
        <text x="-272" y="-36" font-size="30" font-weight="900" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.nameTr)}</text>
        <line x1="-272" y1="-20" x2="72" y2="-20" stroke="#DFD3C3" stroke-width="3"/>

        <text x="-272" y="44" font-size="20" font-weight="700" fill="#5D4E44" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.noteTr)}</text>
        <line x1="-272" y1="62" x2="260" y2="62" stroke="#DFD3C3" stroke-width="2.5"/>

        <text x="-272" y="114" font-size="18" font-weight="800" fill="#8C623F" font-family="ui-rounded, system-ui, sans-serif">Sevgilerle, ${escapeXml(childName)}</text>

        <!-- Center Wax Seal -->
        <g transform="translate(220, 102)">
          <circle cx="0" cy="0" r="34" fill="${seal.fill}" stroke="${INK}" stroke-width="3.6"/>
          <circle cx="0" cy="0" r="24" fill="none" stroke="#FAF4E8" stroke-width="2.4" opacity="0.85"/>
          <path d="M0,14 C-14,4 -16,-8 -8,-13 C-4,-15 -1,-12 0,-8 C1,-12 4,-15 8,-13 C16,-8 14,4 0,14 Z" fill="#FAF4E8"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function renderPostOfficeSceneSvg(sceneId) {
  if (sceneId === 'sunny_mailbox_corner') {
    return renderPostOfficeDeskStageSvg({
      sceneId: 'sunny_mailbox_corner',
      recipientId: 'grandparent',
      stampId: 'post_sunflower',
      sealId: 'seal_gold',
      childName: 'Defne',
      stamped: true,
    });
  }
  return renderPostOfficeDeskStageSvg({
    sceneId: 'pastel_letter_desk',
    recipientId: 'mom',
    stampId: 'post_butterfly',
    sealId: 'seal_berry',
    childName: 'Defne',
    stamped: true,
  });
}

/**
 * Generates a downloadable 1200x800 personalized Storybook Love Letter & Postage Stamp Card (.svg).
 * @param {{ childName?: string, recipientId?: string, stampId?: string, sealId?: string }} [opts]
 */
function buildLoveLetterCardSvg(opts = {}) {
  const {
    childName = 'Defne',
    recipientId = 'mom',
    stampId = 'post_butterfly',
    sealId = 'seal_berry',
  } = opts;
  const fid = 'p93_letter_card_paper';
  const rec = LETTER_RECIPIENTS_4.find((r) => r.id === recipientId) || LETTER_RECIPIENTS_4[0];
  const seal = WAX_SEALS_4.find((s) => s.id === sealId) || WAX_SEALS_4[0];
  const safeName = escapeXml(childName || 'Minik Kâşif');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="${safeName} Sevgi Mektubu">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect width="1200" height="800" fill="#F5EBDC"/>
      <rect x="44" y="44" width="1112" height="712" rx="40" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
      <rect x="70" y="70" width="1060" height="660" rx="28" fill="none" stroke="#E0C9A6" stroke-width="3.5" stroke-dasharray="10 8"/>

      <!-- Postage Stamp & Postmark -->
      ${drawStampArt(stampId, 996, 198, 1.45)}
      <g stroke="#8C623F" stroke-width="3" fill="none" opacity="0.72">
        <circle cx="844" cy="198" r="42"/>
        <text x="844" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#8C623F" stroke="none" font-family="ui-rounded, system-ui, sans-serif">MASAL</text>
        <text x="844" y="212" text-anchor="middle" font-size="14" font-weight="800" fill="#8C623F" stroke="none" font-family="ui-rounded, system-ui, sans-serif">POSTA</text>
      </g>

      <text x="120" y="158" font-size="24" font-weight="800" fill="#8C6D53" font-family="ui-rounded, system-ui, sans-serif">BOYA · DUY · SÖYLE · SEVGİ MEKTUBU</text>
      <text x="120" y="256" font-size="48" font-weight="900" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.nameTr)},</text>
      <line x1="120" y1="286" x2="730" y2="286" stroke="#E2D5C3" stroke-width="4"/>

      <text x="120" y="392" font-size="32" font-weight="700" fill="#4B3E36" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.noteTr)}</text>
      <text x="120" y="454" font-size="24" font-weight="600" fill="#78685D" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.noteEn)}</text>

      <line x1="120" y1="534" x2="960" y2="534" stroke="#E2D5C3" stroke-width="3"/>
      <text x="120" y="624" font-size="34" font-weight="900" fill="#8C623F" font-family="ui-rounded, system-ui, sans-serif">Kocaman sevgilerle, ${safeName}</text>

      <!-- Wax Seal Bottom Right -->
      <g transform="translate(980, 608)">
        <circle cx="0" cy="0" r="62" fill="${seal.fill}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="0" cy="0" r="46" fill="none" stroke="#FAF4E8" stroke-width="3.2" opacity="0.85"/>
        <path d="M0,26 C-26,8 -30,-14 -14,-24 C-6,-28 -1,-22 0,-14 C1,-22 6,-28 14,-24 C30,-14 26,8 0,26 Z" fill="#FAF4E8"/>
      </g>
    </g>
  </svg>`;
}

function playStampThumpCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [330, 523.25].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } catch {
    // Ignore audio errors
  }
}

/* speakPostLetterLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPack93Svgs() {
  const out = {};
  for (const sc of POSTOFFICE_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderPostOfficeSceneSvg(sc.id);
  }
  for (const st of POSTAGE_STAMPS_4) {
    out[`stamp-${st.id}.svg`] = renderPostageStampSvg(st.id);
  }
  for (const sl of WAX_SEALS_4) {
    out[`seal-${sl.id}.svg`] = renderWaxSealSvg(sl.id);
  }
  return out;
}

if(typeof window!=='undefined')window.BDS_PACK93={POSTOFFICE_SCENES_2,LETTER_RECIPIENTS_4,POSTAGE_STAMPS_4,WAX_SEALS_4,renderPostageStampSvg,renderWaxSealSvg,renderPostOfficeDeskStageSvg,renderPostOfficeSceneSvg,buildLoveLetterCardSvg,playStampThumpCue,exportAllPack93Svgs};

})();
// ---- 94-minik-saatci-ve-gunun-saatleri-v2 (mini-clockmaker-hours-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 94 — Minik Saatçi & Günün Neşeli Saatleri UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 daily hours (08:00/12:00/16:00/20:00), 4 wooden cuckoo clock frames & WebAudio cuckoo chime.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const CLOCK_SCENES_2 = [
  {
    id: 'warm_clockmaker_wall',
    titleTr: 'Sıcak Ahşap Saatçi Duvarı',
    titleEn: 'Warm Wooden Clockmaker Wall',
    subtitleTr: 'Saat kollarını çevir, penceredeki gün ışığını ve neşeli guguk kuşunu izle!',
  },
  {
    id: 'storybook_cuckoo_nook',
    titleTr: 'Masal Evinin Guguklu Köşesi',
    titleEn: 'Storybook Cuckoo Clock Nook',
    subtitleTr: 'Sabah, öğle, ikindi ve akşam saatlerini tatlı çanlarla keşfet.',
  },
];

const CLOCK_TIMES_4 = [
  {
    id: 'morning',
    hour: 8,
    clockText: '08:00',
    hourAngle: 240,
    nameTr: 'Sabah · Kahvaltı',
    nameEn: 'Morning · Breakfast',
    shortTr: 'Sabah',
    shortEn: 'Morning',
    skyTop: '#FBE5B8',
    skyBottom: '#FFF6E3',
    accent: '#E8A849',
    lineTr: 'Saat sekiz! Güneş gülümsüyor, sütlü ve ballı kahvaltı vakti geldi!',
    lineEn: 'It is eight o’clock! The sun is smiling and it is breakfast time!',
  },
  {
    id: 'noon',
    hour: 12,
    clockText: '12:00',
    hourAngle: 0,
    nameTr: 'Öğle · Oyun',
    nameEn: 'Noon · Playtime',
    shortTr: 'Öğle',
    shortEn: 'Noon',
    skyTop: '#A8D5EE',
    skyBottom: '#E9F5FB',
    accent: '#6FA6CE',
    lineTr: 'Saat on iki! Gökyüzü masmavi, bahçede neşeli oyun zamanı!',
    lineEn: 'It is twelve o’clock! The sky is bright blue for happy playtime!',
  },
  {
    id: 'afternoon',
    hour: 16,
    clockText: '16:00',
    hourAngle: 120,
    nameTr: 'İkindi · Masal',
    nameEn: 'Afternoon · Storytime',
    shortTr: 'İkindi',
    shortEn: 'Afternoon',
    skyTop: '#F3C59B',
    skyBottom: '#FDECD8',
    accent: '#D97C54',
    lineTr: 'Saat dört! Altın ışık pencerede, sıcacık resimli kitap okuma vakti!',
    lineEn: 'It is four o’clock! Golden light glows at the window for storytime!',
  },
  {
    id: 'evening',
    hour: 20,
    clockText: '20:00',
    hourAngle: 240,
    nameTr: 'Akşam · Uyku',
    nameEn: 'Evening · Bedtime',
    shortTr: 'Akşam',
    shortEn: 'Evening',
    skyTop: '#4A5C82',
    skyBottom: '#7E8FB3',
    accent: '#F2CA5E',
    lineTr: 'Saat sekiz, akşam oldu! Yıldızlar parlıyor, tatlı rüyalara hazırlanma vakti!',
    lineEn: 'It is eight in the evening! Stars are shining and bedtime is near!',
  },
];

const CLOCK_FRAMES_4 = [
  { id: 'oak_cuckoo', nameTr: 'Sıcak Meşe', nameEn: 'Warm Oak', wood: '#B97C4F', roof: '#D96B52', trim: '#F2CA5E' },
  { id: 'honey_pine', nameTr: 'Bal Çamı', nameEn: 'Honey Pine', wood: '#D49E5A', roof: '#79AD83', trim: '#FFF5DC' },
  { id: 'sky_chalet', nameTr: 'Gökyüzü Dağ Evi', nameEn: 'Sky Chalet', wood: '#7EAED0', roof: '#D97C54', trim: '#F6E09E' },
  { id: 'sage_cottage', nameTr: 'Adaçayı Kulübesi', nameEn: 'Sage Cottage', wood: '#84B48E', roof: '#C46D5E', trim: '#F7E7C4' },
];

function drawWindowSky(timeObj, x, y, w, h) {
  let celestial = '';
  if (timeObj.id === 'morning') {
    celestial = `<circle cx="${x + w * 0.35}" cy="${y + h * 0.52}" r="26" fill="#F4C553" stroke="${INK}" stroke-width="2.6"/>
      <path d="M${x + w * 0.14},${y + h * 0.72} Q${x + w * 0.5},${y + h * 0.54} ${x + w * 0.88},${y + h * 0.74} L${x + w},${y + h} L${x},${y + h} Z" fill="#9BC38D" stroke="${INK}" stroke-width="2.4"/>`;
  } else if (timeObj.id === 'noon') {
    celestial = `<circle cx="${x + w * 0.5}" cy="${y + h * 0.28}" r="24" fill="#F7D15C" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="${x + w * 0.25}" cy="${y + h * 0.5}" rx="28" ry="13" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="${x + w * 0.74}" cy="${y + h * 0.44}" rx="24" ry="12" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/>
      <path d="M${x},${y + h * 0.78} Q${x + w * 0.5},${y + h * 0.65} ${x + w},${y + h * 0.78} L${x + w},${y + h} L${x},${y + h} Z" fill="#82B67C" stroke="${INK}" stroke-width="2.4"/>`;
  } else if (timeObj.id === 'afternoon') {
    celestial = `<circle cx="${x + w * 0.72}" cy="${y + h * 0.56}" r="26" fill="#EB955B" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="${x + w * 0.32}" cy="${y + h * 0.35}" rx="30" ry="13" fill="#FCE7CC" stroke="${INK}" stroke-width="2.2"/>
      <path d="M${x},${y + h * 0.76} Q${x + w * 0.45},${y + h * 0.64} ${x + w},${y + h * 0.76} L${x + w},${y + h} L${x},${y + h} Z" fill="#93A870" stroke="${INK}" stroke-width="2.4"/>`;
  } else {
    celestial = `<path d="M${x + w * 0.66},${y + h * 0.24} A24,24 0 1,0 ${x + w * 0.78},${y + h * 0.48} A18,18 0 1,1 ${x + w * 0.66},${y + h * 0.24} Z" fill="#F8DE84" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="${x + w * 0.26}" cy="${y + h * 0.28}" r="4" fill="#FFF5C2"/>
      <circle cx="${x + w * 0.44}" cy="${y + h * 0.2}" r="3.2" fill="#FFF5C2"/>
      <circle cx="${x + w * 0.36}" cy="${y + h * 0.44}" r="3.4" fill="#FFF5C2"/>
      <path d="M${x},${y + h * 0.76} Q${x + w * 0.5},${y + h * 0.64} ${x + w},${y + h * 0.76} L${x + w},${y + h} L${x},${y + h} Z" fill="#4E685C" stroke="${INK}" stroke-width="2.4"/>`;
  }
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${timeObj.skyTop}" stroke="${INK}" stroke-width="3.6"/>
    <rect x="${x + 4}" y="${y + h * 0.45}" width="${w - 8}" height="${h * 0.52}" rx="12" fill="${timeObj.skyBottom}" opacity="0.65"/>
    <clipPath id="winClip_${timeObj.id}_${x}"><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="16"/></clipPath>
    <g clip-path="url(#winClip_${timeObj.id}_${x})">${celestial}</g>
    <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${INK}" stroke-width="3.2"/>
    <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="${INK}" stroke-width="3.2"/>
    <rect x="${x - 10}" y="${y + h - 4}" width="${w + 20}" height="16" rx="8" fill="#D4A373" stroke="${INK}" stroke-width="3"/>
  </g>`;
}

function drawCuckooBird(cx, cy, open = true) {
  if (!open) {
    return `<g transform="translate(${cx},${cy})">
      <rect x="-24" y="-22" width="48" height="44" rx="10" fill="#7D5236" stroke="${INK}" stroke-width="3"/>
      <line x1="0" y1="-22" x2="0" y2="22" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-7" cy="2" r="3" fill="#F2CA5E"/>
      <circle cx="7" cy="2" r="3" fill="#F2CA5E"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy})">
    <rect x="-24" y="-22" width="48" height="44" rx="10" fill="#51382A" stroke="${INK}" stroke-width="3"/>
    <rect x="-44" y="-22" width="20" height="44" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="2.8"/>
    <rect x="24" y="-22" width="20" height="44" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="2.8"/>
    <ellipse cx="0" cy="4" rx="16" ry="13" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="0" cy="-8" r="11" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
    <polygon points="8,-8 20,-4 8,0" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="3" cy="-10" r="2.4" fill="${INK}"/>
    <path d="M-14,2 Q-26,-8 -20,8" fill="#9AC5E2" stroke="${INK}" stroke-width="2.4"/>
    <path d="M24,-22 Q34,-34 44,-28" fill="none" stroke="#F2CA5E" stroke-width="3" stroke-linecap="round"/>
    <circle cx="48" cy="-32" r="5" fill="#F2CA5E" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

function drawClockDial(cx, cy, radius, hourAngle) {
  const rad = ((hourAngle - 90) * Math.PI) / 180;
  const hx = cx + Math.cos(rad) * (radius * 0.52);
  const hy = cy + Math.sin(rad) * (radius * 0.52);
  const mx = cx;
  const my = cy - radius * 0.74;
  const marks = [12, 3, 6, 9]
    .map((num, idx) => {
      const a = ((idx * 90 - 90) * Math.PI) / 180;
      const tx = cx + Math.cos(a) * (radius * 0.76);
      const ty = cy + Math.sin(a) * (radius * 0.76) + 7;
      return `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="${INK}">${num}</text>`;
    })
    .join('');

  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="#FFFDF6" stroke="${INK}" stroke-width="4.2"/>
    <circle cx="${cx}" cy="${cy}" r="${radius - 10}" fill="none" stroke="#E8DAC3" stroke-width="2.5" stroke-dasharray="6 6"/>
    ${marks}
    <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#6FA6CE" stroke-width="6.5" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#D96B52" stroke-width="8.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="9" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
  </g>`;
}

/**
 * @param {{ frameId?: string, timeId?: string, cuckooOut?: boolean, learnedCount?: number, eveningGlow?: boolean }} [opts]
 */
function renderCuckooClockStageSvg(opts = {}) {
  const frame = CLOCK_FRAMES_4.find((f) => f.id === opts.frameId) || CLOCK_FRAMES_4[0];
  const timeObj = CLOCK_TIMES_4.find((t) => t.id === opts.timeId) || CLOCK_TIMES_4[0];
  const cuckooOut = opts.cuckooOut !== false;
  const learnedCount = typeof opts.learnedCount === 'number' ? opts.learnedCount : 1;
  const wallBg = timeObj.id === 'evening' || opts.eveningGlow ? '#ECE3D3' : '#FAF3E6';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Minik Saatçi Guguklu Saat Sahnesi">
    <defs>
      ${paperFilterDef('p94_stage_paper')}
    </defs>
    <g filter="url(#p94_stage_paper)">
      <rect width="1280" height="720" fill="${wallBg}"/>
      <rect x="0" y="545" width="1280" height="175" fill="#DFC8A6" stroke="${INK}" stroke-width="3.6"/>
      <line x1="0" y1="560" x2="1280" y2="560" stroke="#C7AC84" stroke-width="3"/>

      <!-- Left Storybook Window -->
      ${drawWindowSky(timeObj, 95, 115, 290, 290)}

      <!-- Center Wooden Cuckoo Clock -->
      <g transform="translate(640,340)">
        <!-- Chains & Pinecone Weights -->
        <line x1="-58" y1="145" x2="-58" y2="270" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>
        <line x1="58" y1="145" x2="58" y2="250" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>
        <line x1="0" y1="145" x2="14" y2="265" stroke="${INK}" stroke-width="4.2"/>
        <circle cx="16" cy="276" r="24" fill="#F2CA5E" stroke="${INK}" stroke-width="3.4"/>
        <ellipse cx="-58" cy="285" rx="18" ry="26" fill="#A46B43" stroke="${INK}" stroke-width="3.2"/>
        <ellipse cx="58" cy="265" rx="18" ry="26" fill="#A46B43" stroke="${INK}" stroke-width="3.2"/>

        <!-- Chalet Body -->
        <rect x="-150" y="-135" width="300" height="295" rx="22" fill="${frame.wood}" stroke="${INK}" stroke-width="4.4"/>
        <polygon points="-192,-120 0,-260 192,-120 165,-96 0,-218 -165,-96" fill="${frame.roof}" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <circle cx="0" cy="-196" r="14" fill="${frame.trim}" stroke="${INK}" stroke-width="3"/>

        <!-- Cuckoo Door -->
        ${drawCuckooBird(0, -110, cuckooOut)}

        <!-- Main Dial -->
        ${drawClockDial(0, 42, 92, timeObj.hourAngle)}
      </g>

      <!-- Right Shelf & Daily Routine Plaque -->
      <g transform="translate(915,140)">
        <rect x="0" y="0" width="270" height="215" rx="24" fill="#FFFDF7" stroke="${INK}" stroke-width="3.8"/>
        <text x="135" y="56" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="42" font-weight="700" fill="${INK}">${timeObj.clockText}</text>
        <rect x="30" y="76" width="210" height="44" rx="14" fill="${timeObj.accent}" stroke="${INK}" stroke-width="2.8"/>
        <text x="135" y="105" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="21" font-weight="700" fill="#FFFDF8">${timeObj.nameTr}</text>
        <text x="135" y="154" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="18" font-weight="700" fill="#6A5B50">${timeObj.nameEn}</text>
        <text x="135" y="190" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#8A7666">Keşfedilen Saat: ${Math.min(4, learnedCount)} / 4</text>
      </g>

      <!-- Friendly Umi Cub Listening Below -->
      <g transform="translate(1045,515)">
        <ellipse cx="0" cy="48" rx="48" ry="42" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="54" rx="28" ry="26" fill="#F8E7CF"/>
        <circle cx="-32" cy="-24" r="14" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="32" cy="-24" r="14" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-2" r="38" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="8" rx="18" ry="13" fill="#F8E7CF"/>
        <circle cx="-13" cy="-8" r="3.8" fill="${INK}"/>
        <circle cx="13" cy="-8" r="3.8" fill="${INK}"/>
        <circle cx="0" cy="3" r="4.5" fill="${INK}"/>
        <path d="M-7,12 Q0,18 7,12" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`;
}

function renderClockSceneSvg(sceneId) {
  if (sceneId === 'storybook_cuckoo_nook') {
    return renderCuckooClockStageSvg({
      frameId: 'sky_chalet',
      timeId: 'afternoon',
      cuckooOut: true,
      learnedCount: 3,
    });
  }
  return renderCuckooClockStageSvg({
    frameId: 'oak_cuckoo',
    timeId: 'morning',
    cuckooOut: true,
    learnedCount: 1,
  });
}

function renderClockTimeCardSvg(timeId) {
  const timeObj = CLOCK_TIMES_4.find((t) => t.id === timeId) || CLOCK_TIMES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${timeObj.nameTr}">
    <defs>${paperFilterDef(`p94_t_${timeObj.id}_paper`)}</defs>
    <g filter="url(#p94_t_${timeObj.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="${timeObj.skyBottom}" stroke="${INK}" stroke-width="3.6"/>
      ${drawClockDial(110, 92, 62, timeObj.hourAngle)}
      <rect x="34" y="168" width="152" height="32" rx="12" fill="${timeObj.accent}" stroke="${INK}" stroke-width="2.6"/>
      <text x="110" y="190" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="16" font-weight="700" fill="#FFFDF8">${timeObj.clockText} · ${timeObj.shortTr}</text>
    </g>
  </svg>`;
}

function renderClockFrameEmblemSvg(frameId) {
  const frame = CLOCK_FRAMES_4.find((f) => f.id === frameId) || CLOCK_FRAMES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${frame.nameTr}">
    <defs>${paperFilterDef(`p94_f_${frame.id}_paper`)}</defs>
    <g filter="url(#p94_f_${frame.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <g transform="translate(110,122) scale(0.42)">
        <rect x="-130" y="-120" width="260" height="240" rx="20" fill="${frame.wood}" stroke="${INK}" stroke-width="7"/>
        <polygon points="-168,-105 0,-225 168,-105 140,-80 0,-185 -140,-80" fill="${frame.roof}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        ${drawCuckooBird(0, -90, true)}
        ${drawClockDial(0, 32, 68, 240)}
      </g>
    </g>
  </svg>`;
}

function playCuckooChimeCue(hour = 8, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const base = hour === 20 ? 523.25 : hour === 16 ? 587.33 : hour === 12 ? 659.25 : 698.46;
    const notes = [base, base * 0.8, base, base * 0.8];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = ctx.currentTime + i * 0.19;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  } catch {
    // WebAudio blocked or unsupported
  }
}

/* speakClockTimeLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllClockmakerSvgs() {
  const items = [];
  for (const s of CLOCK_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderClockSceneSvg(s.id),
    });
  }
  for (const t of CLOCK_TIMES_4) {
    items.push({
      filename: `time_${t.id}.svg`,
      category: 'time_card',
      label: `${t.clockText} ${t.nameTr}`,
      svg: renderClockTimeCardSvg(t.id),
    });
  }
  for (const f of CLOCK_FRAMES_4) {
    items.push({
      filename: `frame_${f.id}.svg`,
      category: 'clock_frame',
      label: f.nameTr,
      svg: renderClockFrameEmblemSvg(f.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK94={CLOCK_SCENES_2,CLOCK_TIMES_4,CLOCK_FRAMES_4,renderCuckooClockStageSvg,renderClockSceneSvg,renderClockTimeCardSvg,renderClockFrameEmblemSvg,playCuckooChimeCue,exportAllClockmakerSvgs};

})();
// ---- 95-gokkusagi-ucurtma-ve-bulut-tepesi-v2 (rainbow-kite-cloud-hill-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 95 — Gökkuşağı Uçurtma Atölyesi & Bulut Tepesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 kite shapes, 4 tail ribbons, 3 sky altitude tiers & WebAudio wind harp.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const KITE_SCENES_2 = [
  {
    id: 'daisy_kite_hill',
    titleTr: 'Papatyalı Uçurtma Tepesi',
    titleEn: 'Daisy Kite Meadow Hill',
    subtitleTr: 'Uçurtmanı seç, kurdeleleri bağla ve bulutların üstüne yükselt!',
  },
  {
    id: 'cotton_cloud_ridge',
    titleTr: 'Pamuk Bulutlu Gökkuşağı Tepesi',
    titleEn: 'Cotton Cloud Rainbow Ridge',
    subtitleTr: 'Tatlı esintiyle gökyüzünde neşeyle süzülen renkli uçurtmalar.',
  },
];

const KITE_SHAPES_4 = [
  {
    id: 'diamond',
    nameTr: 'Elmas Uçurtma',
    nameEn: 'Diamond Kite',
    fill: '#E5B44B',
    accent: '#E07A5F',
    lineTr: 'Elmas uçurtma rüzgârı yakaladı, kurdeleleri gökyüzünde dans ediyor!',
    lineEn: 'The diamond kite caught the breeze and its ribbons dance in the sky!',
  },
  {
    id: 'butterfly',
    nameTr: 'Kelebek Uçurtma',
    nameEn: 'Butterfly Kite',
    fill: '#8ABCE0',
    accent: '#F2CA5E',
    lineTr: 'Kelebek uçurtma pembe ve mavi kanatlarıyla pamuk bulutlara selam veriyor!',
    lineEn: 'The butterfly kite waves to the cotton clouds with soft blue wings!',
  },
  {
    id: 'fish',
    nameTr: 'Balık Uçurtma',
    nameEn: 'Sky Fish Kite',
    fill: '#E08253',
    accent: '#79AD83',
    lineTr: 'Gökyüzü balığı bulut denizinde usulca yüzüp kuyruğunu sallıyor!',
    lineEn: 'The sky fish swims gently across the sea of clouds waving its tail!',
  },
  {
    id: 'star',
    nameTr: 'Yıldız Uçurtma',
    nameEn: 'Star Kite',
    fill: '#F2CA5E',
    accent: '#9C88C4',
    lineTr: 'Altın yıldız uçurtma gökkuşağının tam üstünde ışıl ışıl süzülüyor!',
    lineEn: 'The golden star kite glides brightly right above the rainbow!',
  },
];

const KITE_RIBBONS_4 = [
  { id: 'ribbon_coral', nameTr: 'Mercan Kurdele', nameEn: 'Coral Ribbon', color: '#E07A5F' },
  { id: 'ribbon_gold', nameTr: 'Güneş Kurdele', nameEn: 'Sun Gold Ribbon', color: '#F2CA5E' },
  { id: 'ribbon_mint', nameTr: 'Nane Kurdele', nameEn: 'Mint Ribbon', color: '#79AD83' },
  { id: 'ribbon_sky', nameTr: 'Gökyüzü Kurdele', nameEn: 'Sky Blue Ribbon', color: '#6FA6CE' },
];

const KITE_ALTITUDES_3 = [
  { level: 1, nameTr: 'Çayır Üstü', nameEn: 'Over the Meadow', kiteX: 540, kiteY: 360, scale: 0.94 },
  { level: 2, nameTr: 'Pamuk Bulutlar', nameEn: 'Cotton Clouds', kiteX: 675, kiteY: 235, scale: 1.0 },
  { level: 3, nameTr: 'Gökkuşağı Tepesi', nameEn: 'Rainbow Crest', kiteX: 810, kiteY: 138, scale: 1.06 },
];

function drawKiteBody(shapeId, cx, cy, scale = 1) {
  const shape = KITE_SHAPES_4.find((s) => s.id === shapeId) || KITE_SHAPES_4[0];
  if (shape.id === 'butterfly') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="-32" cy="-16" rx="34" ry="26" fill="${shape.fill}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="32" cy="-16" rx="34" ry="26" fill="${shape.fill}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="-24" cy="20" rx="24" ry="20" fill="${shape.accent}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="24" cy="20" rx="24" ry="20" fill="${shape.accent}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="-32" cy="-18" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="32" cy="-18" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
      <rect x="-7" y="-34" width="14" height="68" rx="7" fill="${INK}"/>
    </g>`;
  }
  if (shape.id === 'fish') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="-44,4 -74,-22 -64,4 -74,28" fill="${shape.accent}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <ellipse cx="2" cy="4" rx="52" ry="32" fill="${shape.fill}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M-12,-24 Q6,4 -12,32" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
      <path d="M12,-24 Q28,4 12,32" fill="none" stroke="${shape.accent}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="30" cy="-4" r="5" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="31" cy="-4" r="2.2" fill="${INK}"/>
      <path d="M36,10 Q42,16 48,10" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    </g>`;
  }
  if (shape.id === 'star') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="0,-58 17,-18 60,-14 26,12 37,54 0,30 -37,54 -26,12 -60,-14 -17,-18" fill="${shape.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="18" fill="${shape.accent}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-6" cy="-3" r="2.6" fill="#FFFDF8"/>
      <circle cx="6" cy="-3" r="2.6" fill="#FFFDF8"/>
      <path d="M-5,5 Q0,10 5,5" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="0,-60 48,-6 0,62 -48,-6" fill="${shape.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="0,-60 48,-6 0,-6" fill="${shape.accent}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="0,62 -48,-6 0,-6" fill="#6FA6CE" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="0" y1="-60" x2="0" y2="62" stroke="${INK}" stroke-width="3.2"/>
    <line x1="-48" y1="-6" x2="48" y2="-6" stroke="${INK}" stroke-width="3.2"/>
  </g>`;
}

/**
 * @param {{ shapeId?: string, ribbonCount?: number, altitudeLevel?: number, breezyMode?: boolean, flightsCount?: number }} [opts]
 */
function renderKiteHillStageSvg(opts = {}) {
  const shape = KITE_SHAPES_4.find((s) => s.id === opts.shapeId) || KITE_SHAPES_4[0];
  const ribbonCount = Math.max(1, Math.min(4, typeof opts.ribbonCount === 'number' ? opts.ribbonCount : 3));
  const altitudeLevel = Math.max(1, Math.min(3, typeof opts.altitudeLevel === 'number' ? opts.altitudeLevel : 2));
  const alt = KITE_ALTITUDES_3[altitudeLevel - 1] || KITE_ALTITUDES_3[1];
  const breezy = Boolean(opts.breezyMode);

  const tailNodes = KITE_RIBBONS_4.slice(0, ribbonCount)
    .map((rib, idx) => {
      const tx = alt.kiteX - 38 - idx * 34;
      const ty = alt.kiteY + 62 + idx * 24 + (idx % 2 === 0 ? 8 : -8);
      return `<g transform="translate(${tx},${ty}) rotate(${breezy ? -18 : -8})">
        <polygon points="-14,-8 0,0 -14,8" fill="${rib.color}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="14,-8 0,0 14,8" fill="${rib.color}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="4" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Gökkuşağı Uçurtma Tepesi Sahnesi">
    <defs>
      ${paperFilterDef('p95_stage_paper')}
      <linearGradient id="p95_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9BCBE8"/>
        <stop offset="68%" stop-color="#E7F4FB"/>
        <stop offset="100%" stop-color="#FFF7E6"/>
      </linearGradient>
    </defs>
    <g filter="url(#p95_stage_paper)">
      <rect width="1280" height="720" fill="url(#p95_sky)"/>

      <!-- Soft Rainbow Arc -->
      <g fill="none" stroke-linecap="round" opacity="${altitudeLevel === 3 ? 0.92 : 0.65}">
        <path d="M520,510 A360,360 0 0,1 1240,510" stroke="#E07A5F" stroke-width="18"/>
        <path d="M538,510 A342,342 0 0,1 1222,510" stroke="#F2CA5E" stroke-width="18"/>
        <path d="M556,510 A324,324 0 0,1 1204,510" stroke="#79AD83" stroke-width="18"/>
        <path d="M574,510 A306,306 0 0,1 1186,510" stroke="#6FA6CE" stroke-width="16"/>
      </g>

      <!-- Warm Sun & Fluffy Clouds -->
      <circle cx="148" cy="118" r="54" fill="#F6CF65" stroke="${INK}" stroke-width="3.6"/>
      <g fill="#FFFDF8" stroke="${INK}" stroke-width="3.2">
        <path d="M250,185 C250,158 292,148 314,168 C332,144 380,152 384,182 C406,186 406,216 378,218 L266,218 C242,218 238,194 250,185 Z"/>
        <path d="M895,198 C895,172 934,162 956,180 C974,158 1020,166 1024,194 C1044,198 1044,228 1018,230 L910,230 C888,230 884,206 895,198 Z"/>
      </g>

      <!-- Gentle Breeze Swirls -->
      <path d="M360,315 Q430,295 470,320" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="${breezy ? 0.95 : 0.65}"/>
      <path d="M920,300 Q1000,275 1065,295" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="${breezy ? 0.95 : 0.65}"/>

      <!-- Daisy Meadow Hills -->
      <path d="M0,520 Q340,420 710,515 T1280,490 L1280,720 L0,720 Z" fill="#9BC48D" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,580 Q440,510 880,585 T1280,565 L1280,720 L0,720 Z" fill="#7FB176" stroke="${INK}" stroke-width="3.8"/>

      <!-- Daisies -->
      <g>
        <circle cx="150" cy="618" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="150" cy="618" r="4" fill="#F2CA5E"/>
        <circle cx="485" cy="634" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="485" cy="634" r="4" fill="#F2CA5E"/>
        <circle cx="1015" cy="620" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="1015" cy="620" r="4" fill="#F2CA5E"/>
        <circle cx="1145" cy="648" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="1145" cy="648" r="4" fill="#F2CA5E"/>
      </g>

      <!-- Kite String from Umi's Wooden Spool to Kite -->
      <path d="M292,512 Q${(292 + alt.kiteX) / 2 - 40},${(512 + alt.kiteY) / 2 + 55} ${alt.kiteX},${alt.kiteY + 12}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-dasharray="8 6"/>

      <!-- Kite Tail Line & Ribbons -->
      <path d="M${alt.kiteX},${alt.kiteY + 46} Q${alt.kiteX - 85},${alt.kiteY + 95} ${alt.kiteX - 150},${alt.kiteY + 140}" fill="none" stroke="${INK}" stroke-width="3"/>
      ${tailNodes}

      <!-- Active Kite -->
      ${drawKiteBody(shape.id, alt.kiteX, alt.kiteY, alt.scale)}

      <!-- Umi Holding Wooden Spool -->
      <g transform="translate(245,545)">
        <ellipse cx="0" cy="42" rx="44" ry="40" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="48" rx="26" ry="24" fill="#F8E7CF"/>
        <circle cx="-28" cy="-24" r="13" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="28" cy="-24" r="13" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-4" r="34" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="-11" cy="-9" r="3.4" fill="${INK}"/>
        <circle cx="11" cy="-9" r="3.4" fill="${INK}"/>
        <path d="M-6,8 Q0,14 6,8" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="34" y="-44" width="22" height="34" rx="6" fill="#C98A5B" stroke="${INK}" stroke-width="3"/>
      </g>

      <!-- Altitude Tag on Wooden Signpost -->
      <g transform="translate(970,510)">
        <rect x="74" y="64" width="16" height="86" rx="6" fill="#B67D52" stroke="${INK}" stroke-width="3"/>
        <rect x="0" y="0" width="195" height="72" rx="16" fill="#FFFDF6" stroke="${INK}" stroke-width="3.4"/>
        <text x="98" y="30" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${alt.nameTr}</text>
        <text x="98" y="54" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${ribbonCount} Kurdele · İrtifa ${altitudeLevel}/3</text>
      </g>
    </g>
  </svg>`;
}

function renderKiteSceneSvg(sceneId) {
  if (sceneId === 'cotton_cloud_ridge') {
    return renderKiteHillStageSvg({
      shapeId: 'star',
      ribbonCount: 4,
      altitudeLevel: 3,
      breezyMode: true,
    });
  }
  return renderKiteHillStageSvg({
    shapeId: 'diamond',
    ribbonCount: 3,
    altitudeLevel: 2,
    breezyMode: false,
  });
}

function renderKiteShapeSvg(shapeId) {
  const shape = KITE_SHAPES_4.find((s) => s.id === shapeId) || KITE_SHAPES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${shape.nameTr}">
    <defs>${paperFilterDef(`p95_k_${shape.id}_paper`)}</defs>
    <g filter="url(#p95_k_${shape.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#EBF5FC" stroke="${INK}" stroke-width="3.6"/>
      ${drawKiteBody(shape.id, 110, 108, 1.08)}
    </g>
  </svg>`;
}

function renderKiteRibbonSvg(ribbonId) {
  const rib = KITE_RIBBONS_4.find((r) => r.id === ribbonId) || KITE_RIBBONS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${rib.nameTr}">
    <defs>${paperFilterDef(`p95_r_${rib.id}_paper`)}</defs>
    <g filter="url(#p95_r_${rib.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <path d="M40,152 Q105,60 180,92" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>
      <g transform="translate(110,104) rotate(-14)">
        <polygon points="-46,-26 0,0 -46,26" fill="${rib.color}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <polygon points="46,-26 0,0 46,26" fill="${rib.color}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="12" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
      </g>
    </g>
  </svg>`;
}

function playKiteHarpBreezeCue(altitudeLevel = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const scale =
      altitudeLevel === 3
        ? [523.25, 659.25, 783.99, 1046.5]
        : altitudeLevel === 2
          ? [440, 523.25, 659.25, 783.99]
          : [392, 440, 523.25, 587.33];
    scale.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // WebAudio blocked or unsupported
  }
}

/* speakKiteSkyLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllKiteHillSvgs() {
  const items = [];
  for (const s of KITE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderKiteSceneSvg(s.id),
    });
  }
  for (const k of KITE_SHAPES_4) {
    items.push({
      filename: `kite_${k.id}.svg`,
      category: 'kite_shape',
      label: k.nameTr,
      svg: renderKiteShapeSvg(k.id),
    });
  }
  for (const r of KITE_RIBBONS_4) {
    items.push({
      filename: `ribbon_${r.id}.svg`,
      category: 'ribbon',
      label: r.nameTr,
      svg: renderKiteRibbonSvg(r.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK95={KITE_SCENES_2,KITE_SHAPES_4,KITE_RIBBONS_4,KITE_ALTITUDES_3,renderKiteHillStageSvg,renderKiteSceneSvg,renderKiteShapeSvg,renderKiteRibbonSvg,playKiteHarpBreezeCue,exportAllKiteHillSvgs};

})();
// ---- 96-minik-fener-ve-gece-yuruyusu-v2 (starry-lantern-night-walk-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 96 — Minik Fener & Yıldızlı Gece Yürüyüşü UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 gentle night friends, 4 warm paper lanterns & downloadable 1200x800 Goodnight Lantern Card (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const LANTERN_SCENES_2 = [
  {
    id: 'twilight_pine_trail',
    titleTr: 'Sıcak Alacakaranlık Çam Patikası',
    titleEn: 'Warm Twilight Pine Trail',
    subtitleTr: 'Sıcak kâğıt fenerinle gece dostlarına iyi geceler de ve hatıra kartını indir!',
  },
  {
    id: 'moonlight_meadow_path',
    titleTr: 'Ay Işıklı Huzurlu Gece Yolu',
    titleEn: 'Moonlight Peaceful Night Path',
    subtitleTr: 'Yıldızlı gökyüzü altında güven veren yumuşak fener ışığı.',
  },
];

const LANTERN_COLORS_4 = [
  { id: 'honey_gold', nameTr: 'Bal Sarısı', nameEn: 'Honey Gold', fill: '#F4CE6A', glow: '#FFF3BD', trim: '#D98C45' },
  { id: 'peach_blush', nameTr: 'Şeftali Işığı', nameEn: 'Peach Glow', fill: '#F2A98E', glow: '#FFE5D9', trim: '#C96D56' },
  { id: 'lavender_mist', nameTr: 'Lavanta', nameEn: 'Lavender Mist', fill: '#BCA6E0', glow: '#EFE7FC', trim: '#7D6AA6' },
  { id: 'sea_mint', nameTr: 'Deniz Nanesi', nameEn: 'Sea Mint', fill: '#94CEB4', glow: '#E2F8EE', trim: '#5B987D' },
];

const NIGHT_FRIENDS_4 = [
  {
    id: 'sleeping_hedgehog',
    nameTr: 'Uyuyan Kirpi',
    nameEn: 'Sleeping Hedgehog',
    x: 350,
    y: 540,
    lineTr: 'İyi geceler minik kirpi! Yumuşak yaprak yatağında tatlı rüyalar gör.',
    lineEn: 'Goodnight little hedgehog! Have sweet dreams in your leafy bed.',
  },
  {
    id: 'smiling_owl',
    nameTr: 'Gülümseyen Baykuş',
    nameEn: 'Smiling Owl',
    x: 590,
    y: 355,
    lineTr: 'İyi geceler güler yüzlü baykuş! Çam dalından yıldızlara ninni söylüyorsun.',
    lineEn: 'Goodnight smiling owl! You sing soft lullabies to the stars from the pine branch.',
  },
  {
    id: 'glowing_firefly',
    nameTr: 'Işıltılı Ateşböceği',
    nameEn: 'Glowing Firefly',
    x: 845,
    y: 425,
    lineTr: 'İyi geceler minik ateşböceği! Altın ışığın patikayı ne kadar sıcak yapıyor.',
    lineEn: 'Goodnight glowing firefly! Your warm golden light makes the trail so cozy.',
  },
  {
    id: 'moonflower',
    nameTr: 'Ay Çiçeği',
    nameEn: 'Moonflower',
    x: 1055,
    y: 535,
    lineTr: 'İyi geceler ay çiçeği! Yaprakların ay ışığında huzurla dinleniyor.',
    lineEn: 'Goodnight moonflower! Your petals rest peacefully in the soft moonlight.',
  },
];

function drawNightFriendGlyph(friendId, cx, cy, scale = 1, lit = true) {
  const op = lit ? 1 : 0.72;
  if (friendId === 'sleeping_hedgehog') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
      <ellipse cx="0" cy="14" rx="44" ry="26" fill="#9E765B" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="16" cy="20" rx="24" ry="18" fill="#F2DEC4" stroke="${INK}" stroke-width="3"/>
      <path d="M12,16 Q18,22 24,16" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="38" cy="20" r="4.5" fill="${INK}"/>
      <path d="M-24,-10 L-16,-18 L-6,-10 L4,-18 L12,-10" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }
  if (friendId === 'smiling_owl') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
      <ellipse cx="0" cy="10" rx="34" ry="38" fill="#A67E65" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="0" cy="18" rx="20" ry="22" fill="#F5E5CE"/>
      <circle cx="-12" cy="-4" r="11" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="12" cy="-4" r="11" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-12" cy="-4" r="4" fill="${INK}"/>
      <circle cx="12" cy="-4" r="4" fill="${INK}"/>
      <polygon points="-5,6 5,6 0,14" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="-24,-22 -14,-34 -6,-20" fill="#A67E65" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="24,-22 14,-34 6,-20" fill="#A67E65" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    </g>`;
  }
  if (friendId === 'glowing_firefly') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
      <circle cx="0" cy="12" r="${lit ? 38 : 22}" fill="#FCE588" opacity="${lit ? 0.42 : 0.2}"/>
      <ellipse cx="-16" cy="-12" rx="18" ry="11" fill="#E3F2FA" stroke="${INK}" stroke-width="2.6" transform="rotate(-24 -16 -12)"/>
      <ellipse cx="16" cy="-12" rx="18" ry="11" fill="#E3F2FA" stroke="${INK}" stroke-width="2.6" transform="rotate(24 16 -12)"/>
      <ellipse cx="0" cy="6" rx="14" ry="22" fill="#F6D565" stroke="${INK}" stroke-width="3"/>
      <circle cx="0" cy="-14" r="11" fill="#6E5A50" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-4" cy="-15" r="2.2" fill="#FFFDF8"/>
      <circle cx="4" cy="-15" r="2.2" fill="#FFFDF8"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
    <path d="M0,42 L0,8" stroke="#6E9E76" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="-14" cy="24" rx="14" ry="7" fill="#79AD83" stroke="${INK}" stroke-width="2.4" transform="rotate(-22 -14 24)"/>
    <circle cx="0" cy="-20" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="18" cy="-4" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="-18" cy="-4" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="0" cy="8" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="0" cy="-4" r="13" fill="#F6D565" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawPaperLanternGlyph(lanternId, cx, cy, scale = 1) {
  const lan = LANTERN_COLORS_4.find((l) => l.id === lanternId) || LANTERN_COLORS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="0" cy="4" r="56" fill="${lan.glow}" opacity="0.32"/>
    <path d="M-16,-44 Q0,-64 16,-44" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <rect x="-20" y="-44" width="40" height="10" rx="5" fill="${lan.trim}" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="0" cy="4" rx="34" ry="42" fill="${lan.fill}" stroke="${INK}" stroke-width="3.6"/>
    <path d="M-14,-36 Q-24,4 -14,44 M14,-36 Q24,4 14,44" fill="none" stroke="${INK}" stroke-width="2.2" opacity="0.55"/>
    <rect x="-18" y="42" width="36" height="10" rx="5" fill="${lan.trim}" stroke="${INK}" stroke-width="3"/>
    <path d="M0,52 L0,68 M-6,62 L0,70 L6,62" fill="none" stroke="${lan.trim}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

/**
 * @param {{ lanternId?: string, activeFriendId?: string, visitedFriendIds?: string[], warmGlowBoost?: boolean }} [opts]
 */
function renderLanternTrailStageSvg(opts = {}) {
  const lan = LANTERN_COLORS_4.find((l) => l.id === opts.lanternId) || LANTERN_COLORS_4[0];
  const activeFriend = NIGHT_FRIENDS_4.find((f) => f.id === opts.activeFriendId) || NIGHT_FRIENDS_4[0];
  const visitedSet = new Set(Array.isArray(opts.visitedFriendIds) ? opts.visitedFriendIds : [activeFriend.id]);
  const glowR = opts.warmGlowBoost ? 235 : 185;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yıldızlı Gece Feneri Yürüyüşü Sahnesi">
    <defs>
      ${paperFilterDef('p96_stage_paper')}
      <linearGradient id="p96_twilight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3B4D70"/>
        <stop offset="58%" stop-color="#5A6E94"/>
        <stop offset="100%" stop-color="#8A9BB8"/>
      </linearGradient>
    </defs>
    <g filter="url(#p96_stage_paper)">
      <rect width="1280" height="720" fill="url(#p96_twilight)"/>

      <!-- Crescent Moon & Soft Stars -->
      <path d="M1070,84 A44,44 0 1,0 1104,154 A34,34 0 1,1 1070,84 Z" fill="#FBE18C" stroke="${INK}" stroke-width="3.2"/>
      <g fill="#FFF5C8">
        <circle cx="195" cy="96" r="5"/>
        <circle cx="380" cy="72" r="4"/>
        <circle cx="565" cy="112" r="5.5"/>
        <circle cx="775" cy="80" r="4.5"/>
        <circle cx="925" cy="126" r="4"/>
        <circle cx="290" cy="168" r="3.5"/>
      </g>

      <!-- Gentle Pine Silhouette Hills -->
      <polygon points="555,215 628,410 482,410" fill="#46665C" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="105,270 185,480 25,480" fill="#4D6E62" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="1165,245 1255,480 1075,480" fill="#46665C" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>

      <!-- Meadow & Cozy Winding Trail -->
      <path d="M0,475 Q390,415 790,470 T1280,455 L1280,720 L0,720 Z" fill="#527564" stroke="${INK}" stroke-width="3.6"/>
      <path d="M120,720 Q410,575 720,585 T1175,520 L1245,575 Q850,655 510,650 T250,720 Z" fill="#D5BC96" stroke="${INK}" stroke-width="3.2"/>

      <!-- Warm Lantern Halo Around Active Friend -->
      <circle cx="${activeFriend.x}" cy="${activeFriend.y}" r="${glowR}" fill="${lan.glow}" opacity="0.28"/>
      <circle cx="${activeFriend.x}" cy="${activeFriend.y}" r="${Math.round(glowR * 0.56)}" fill="${lan.fill}" opacity="0.22"/>

      <!-- All 4 Gentle Night Friends -->
      ${NIGHT_FRIENDS_4.map((f) => {
        const isLit = f.id === activeFriend.id || visitedSet.has(f.id);
        return drawNightFriendGlyph(f.id, f.x, f.y, f.id === activeFriend.id ? 1.12 : 0.92, isLit);
      }).join('')}

      <!-- Child's Warm Paper Lantern Hanging in Foreground -->
      <g transform="translate(175,455)">
        <line x1="-18" y1="-120" x2="48" y2="-80" stroke="#A46B43" stroke-width="8" stroke-linecap="round"/>
        <line x1="48" y1="-80" x2="48" y2="-44" stroke="${INK}" stroke-width="3"/>
        ${drawPaperLanternGlyph(lan.id, 48, 8, 1.05)}
      </g>

      <!-- Warm Story Plaque -->
      <g transform="translate(32,34)">
        <rect x="0" y="0" width="335" height="82" rx="20" fill="#FFFDF6" fill-opacity="0.92" stroke="${INK}" stroke-width="3.2"/>
        <text x="22" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="21" font-weight="700" fill="${INK}">${activeFriend.nameTr}</text>
        <text x="22" y="63" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#6A5B50">Fener: ${lan.nameTr} · ${visitedSet.size}/4 Dost</text>
      </g>
    </g>
  </svg>`;
}

function renderLanternSceneSvg(sceneId) {
  if (sceneId === 'moonlight_meadow_path') {
    return renderLanternTrailStageSvg({
      lanternId: 'lavender_mist',
      activeFriendId: 'glowing_firefly',
      visitedFriendIds: ['sleeping_hedgehog', 'smiling_owl', 'glowing_firefly', 'moonflower'],
      warmGlowBoost: true,
    });
  }
  return renderLanternTrailStageSvg({
    lanternId: 'honey_gold',
    activeFriendId: 'smiling_owl',
    visitedFriendIds: ['sleeping_hedgehog', 'smiling_owl'],
    warmGlowBoost: false,
  });
}

function renderNightFriendSvg(friendId) {
  const f = NIGHT_FRIENDS_4.find((n) => n.id === friendId) || NIGHT_FRIENDS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${f.nameTr}">
    <defs>${paperFilterDef(`p96_nf_${f.id}_paper`)}</defs>
    <g filter="url(#p96_nf_${f.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#4D6085" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="110" cy="110" r="68" fill="#FFF3BD" opacity="0.24"/>
      ${drawNightFriendGlyph(f.id, 110, 108, 1.25, true)}
    </g>
  </svg>`;
}

function renderPaperLanternSvg(lanternId) {
  const lan = LANTERN_COLORS_4.find((l) => l.id === lanternId) || LANTERN_COLORS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${lan.nameTr}">
    <defs>${paperFilterDef(`p96_lan_${lan.id}_paper`)}</defs>
    <g filter="url(#p96_lan_${lan.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#46597E" stroke="${INK}" stroke-width="3.6"/>
      ${drawPaperLanternGlyph(lan.id, 110, 106, 1.18)}
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, lanternId?: string, visitedFriendIds?: string[], cardsDownloaded?: number }} [opts]
 */
function buildGoodnightLanternCardSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const lan = LANTERN_COLORS_4.find((l) => l.id === opts.lanternId) || LANTERN_COLORS_4[0];
  const visitedIds = Array.isArray(opts.visitedFriendIds) && opts.visitedFriendIds.length > 0
    ? opts.visitedFriendIds
    : ['sleeping_hedgehog', 'smiling_owl'];
  const visitedFriends = NIGHT_FRIENDS_4.filter((f) => visitedIds.includes(f.id));
  const badgeNum = typeof opts.cardsDownloaded === 'number' ? opts.cardsDownloaded + 1 : 1;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="İyi Geceler Fener Kartı">
    <defs>
      ${paperFilterDef('p96_card_paper')}
      <linearGradient id="p96_card_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3D4E73"/>
        <stop offset="100%" stop-color="#61759C"/>
      </linearGradient>
    </defs>
    <g filter="url(#p96_card_paper)">
      <rect width="1200" height="800" fill="#FAF5EA"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="url(#p96_card_sky)" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="692" rx="24" fill="none" stroke="${lan.glow}" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.7"/>

      <!-- Stars & Moon -->
      <path d="M1035,112 A42,42 0 1,0 1068,180 A32,32 0 1,1 1035,112 Z" fill="#FBE18C" stroke="${INK}" stroke-width="3"/>
      <circle cx="155" cy="128" r="5" fill="#FFF5C8"/>
      <circle cx="240" cy="100" r="4" fill="#FFF5C8"/>
      <circle cx="910" cy="116" r="5" fill="#FFF5C8"/>

      <!-- Center Paper Lantern -->
      ${drawPaperLanternGlyph(lan.id, 200, 390, 1.65)}

      <!-- Text Card Block -->
      <g transform="translate(370,130)">
        <rect x="0" y="0" width="710" height="445" rx="28" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
        <text x="355" y="72" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#8A745E">BOYA · DUY · SÖYLE · GECE HATIRASI #${badgeNum}</text>
        <text x="355" y="138" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="48" font-weight="700" fill="${INK}">İyi Geceler, ${childName}!</text>
        <text x="355" y="186" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="23" font-weight="700" fill="#5D4D42">${escapeXml(lan.nameTr)} fenerin yıldızlı patikayı sıcacık aydınlattı.</text>
        <text x="355" y="222" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="20" font-weight="600" fill="#7B6B5F">Sweet dreams under a calm starry sky!</text>

        <!-- Visited Friends Row -->
        <g transform="translate(45,260)">
          <rect x="0" y="0" width="620" height="145" rx="20" fill="#F6EFE2" stroke="#E0D2BD" stroke-width="2.6"/>
          <text x="310" y="34" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">İyi Geceler Dediğin Dostlar (${visitedFriends.length} / 4)</text>
          ${visitedFriends
            .map(
              (f, idx) =>
                `<g transform="translate(${105 + idx * 140}, 92)">
                  ${drawNightFriendGlyph(f.id, 0, -6, 0.56, true)}
                  <text x="0" y="38" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="13" font-weight="700" fill="${INK}">${escapeXml(f.nameTr)}</text>
                </g>`,
            )
            .join('')}
        </g>
      </g>

      <text x="600" y="704" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#FFF7DC">Tatlı rüyalar ve huzurlu uykular dileriz · Paket 96</text>
    </g>
  </svg>`;
}

function playLanternKalimbaCue(stopIndex = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const notes = [392.0, 440.0, 523.25, 587.33];
    const startFreq = notes[stopIndex % notes.length];
    [startFreq, startFreq * 1.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.16;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // WebAudio blocked or unsupported
  }
}

/* speakLanternFriendLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllLanternWalkSvgs() {
  const items = [];
  for (const s of LANTERN_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderLanternSceneSvg(s.id),
    });
  }
  for (const f of NIGHT_FRIENDS_4) {
    items.push({
      filename: `friend_${f.id}.svg`,
      category: 'night_friend',
      label: f.nameTr,
      svg: renderNightFriendSvg(f.id),
    });
  }
  for (const l of LANTERN_COLORS_4) {
    items.push({
      filename: `lantern_${l.id}.svg`,
      category: 'paper_lantern',
      label: l.nameTr,
      svg: renderPaperLanternSvg(l.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK96={LANTERN_SCENES_2,LANTERN_COLORS_4,NIGHT_FRIENDS_4,renderLanternTrailStageSvg,renderLanternSceneSvg,renderNightFriendSvg,renderPaperLanternSvg,buildGoodnightLanternCardSvg,playLanternKalimbaCue,exportAllLanternWalkSvgs};

})();
// ---- 97-yagmur-damlasi-ve-kagit-gemi-deresi-v2 (raindrop-paper-boat-brook-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 97 — Yağmur Damlası & Kâğıt Gemi Deresi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 pastel paper boats, 4 umbrella raindrop notes, 3 brook stops & WebAudio marimba rain melody.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const BROOK_SCENES_2 = [
  {
    id: 'lily_pad_brook',
    titleTr: 'Nilüferli Kâğıt Gemi Deresi',
    titleEn: 'Lily Pad Paper Boat Brook',
    subtitleTr: 'Kâğıt gemini seç, şemsiye damlalarıyla melodi çal ve derede yüzdür!',
  },
  {
    id: 'rainbow_puddle_bridge',
    titleTr: 'Yağmur Sonrası Gökkuşağı Köprüsü',
    titleEn: 'After-Rain Rainbow Stone Bridge',
    subtitleTr: 'Sakin yağmur damlaları nilüfer yapraklarında tatlı tınılar çıkarıyor.',
  },
];

const PAPER_BOATS_4 = [
  {
    id: 'sun_yellow',
    nameTr: 'Sarı Güneş Gemisi',
    nameEn: 'Sun Yellow Boat',
    fill: '#F2CA5E',
    sail: '#FFF8DF',
    lineTr: 'Sarı kâğıt gemi nilüferlerin arasından gülümseyerek süzülüyor!',
    lineEn: 'The yellow paper boat glides happily past the lily pads!',
  },
  {
    id: 'coral_red',
    nameTr: 'Mercan Kırmızı Gemi',
    nameEn: 'Coral Red Boat',
    fill: '#E07A5F',
    sail: '#FDECE5',
    lineTr: 'Mercan kâğıt gemi minik kurbağaya el sallayıp köprüden geçiyor!',
    lineEn: 'The coral paper boat waves to the little frog under the bridge!',
  },
  {
    id: 'sky_blue',
    nameTr: 'Gökyüzü Mavisi Gemi',
    nameEn: 'Sky Blue Boat',
    fill: '#6FA6CE',
    sail: '#EBF5FC',
    lineTr: 'Mavi kâğıt gemi yağmur damlalarının ritmiyle derede dans ediyor!',
    lineEn: 'The sky blue boat dances on the brook to the raindrop rhythm!',
  },
  {
    id: 'mint_green',
    nameTr: 'Nane Yeşili Gemi',
    nameEn: 'Mint Green Boat',
    fill: '#79AD83',
    sail: '#EDF7EE',
    lineTr: 'Nane yeşili gemi gökkuşağı göletine huzurla ulaştı!',
    lineEn: 'The mint green boat arrived peacefully at the rainbow pond!',
  },
];

const RAIN_UMBRELLAS_4 = [
  { id: 'umb_do', nameTr: 'Do · Sarı Şemsiye', nameEn: 'Do · Yellow Umbrella', color: '#F2CA5E', freq: 523.25 },
  { id: 'umb_re', nameTr: 'Re · Mercan Şemsiye', nameEn: 'Re · Coral Umbrella', color: '#E07A5F', freq: 587.33 },
  { id: 'umb_mi', nameTr: 'Mi · Nane Şemsiye', nameEn: 'Mi · Mint Umbrella', color: '#79AD83', freq: 659.25 },
  { id: 'umb_sol', nameTr: 'Sol · Mavi Şemsiye', nameEn: 'Sol · Blue Umbrella', color: '#6FA6CE', freq: 783.99 },
];

const BROOK_STOPS_3 = [
  { level: 1, nameTr: 'Nilüfer İskelesi', nameEn: 'Lily Pad Pier', bx: 280, by: 545 },
  { level: 2, nameTr: 'Taş Köprü', nameEn: 'Stone Bridge', bx: 645, by: 515 },
  { level: 3, nameTr: 'Gökkuşağı Göleti', nameEn: 'Rainbow Pond', bx: 995, by: 535 },
];

function drawPaperBoatGlyph(boatId, cx, cy, scale = 1) {
  const b = PAPER_BOATS_4.find((x) => x.id === boatId) || PAPER_BOATS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="0,-54 -28,6 28,6" fill="${b.sail}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <polygon points="-64,6 64,6 42,38 -42,38" fill="${b.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <line x1="0" y1="-54" x2="0" y2="38" stroke="${INK}" stroke-width="2.6"/>
    <path d="M-54,46 Q-26,38 0,46 T54,46" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function drawUmbrellaGlyph(umbId, cx, cy, scale = 1) {
  const u = RAIN_UMBRELLAS_4.find((x) => x.id === umbId) || RAIN_UMBRELLAS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M0,-8 L0,46 Q0,58 -12,58" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-54,0 A54,46 0 0,1 54,0 Q36,-10 18,0 Q0,-10 -18,0 Q-36,-10 -54,0 Z" fill="${u.color}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <circle cx="0" cy="-48" r="5" fill="${INK}"/>
  </g>`;
}

/**
 * @param {{ boatId?: string, stopLevel?: number, activeUmbrellaIdx?: number, rainRipple?: boolean }} [opts]
 */
function renderPaperBoatStageSvg(opts = {}) {
  const boat = PAPER_BOATS_4.find((b) => b.id === opts.boatId) || PAPER_BOATS_4[0];
  const stopLevel = Math.max(1, Math.min(3, typeof opts.stopLevel === 'number' ? opts.stopLevel : 1));
  const stop = BROOK_STOPS_3[stopLevel - 1] || BROOK_STOPS_3[0];
  const activeUmb = typeof opts.activeUmbrellaIdx === 'number' ? opts.activeUmbrellaIdx : 0;
  const ripple = Boolean(opts.rainRipple);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yağmur Damlası ve Kâğıt Gemi Deresi Sahnesi">
    <defs>
      ${paperFilterDef('p97_stage_paper')}
      <linearGradient id="p97_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CBE3F2"/>
        <stop offset="70%" stop-color="#EDF6FB"/>
        <stop offset="100%" stop-color="#FAF4E6"/>
      </linearGradient>
    </defs>
    <g filter="url(#p97_stage_paper)">
      <rect width="1280" height="720" fill="url(#p97_sky)"/>

      <!-- Soft After-Rain Rainbow -->
      <g fill="none" stroke-linecap="round" opacity="${stopLevel === 3 ? 0.92 : 0.62}">
        <path d="M680,420 A290,290 0 0,1 1260,420" stroke="#E07A5F" stroke-width="14"/>
        <path d="M694,420 A276,276 0 0,1 1246,420" stroke="#F2CA5E" stroke-width="14"/>
        <path d="M708,420 A262,262 0 0,1 1232,420" stroke="#79AD83" stroke-width="14"/>
        <path d="M722,420 A248,248 0 0,1 1218,420" stroke="#6FA6CE" stroke-width="14"/>
      </g>

      <!-- Smiling Rain Cloud & Soft Drops -->
      <g transform="translate(215,112)">
        <path d="M-85,18 C-85,-14 -45,-30 -16,-10 C4,-42 62,-36 68,-2 C98,2 102,42 68,46 L-68,46 C-98,46 -100,24 -85,18 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="-18" cy="12" r="3.4" fill="${INK}"/>
        <circle cx="18" cy="12" r="3.4" fill="${INK}"/>
        <path d="M-8,22 Q0,30 8,22" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <g fill="#7BB6D9" stroke="${INK}" stroke-width="2">
          <path d="M-44,68 C-44,68 -52,84 -44,90 C-36,84 -44,68 -44,68 Z"/>
          <path d="M0,74 C0,74 -8,90 0,96 C8,90 0,74 0,74 Z"/>
          <path d="M44,66 C44,66 36,82 44,88 C52,82 44,66 44,66 Z"/>
        </g>
      </g>

      <!-- Four Musical Umbrellas Along the Bank -->
      ${RAIN_UMBRELLAS_4.map((u, idx) => {
        const ux = 455 + idx * 145;
        const uy = 265 + (idx % 2 === 0 ? 0 : 12);
        const sc = idx === activeUmb ? 0.88 : 0.72;
        return drawUmbrellaGlyph(u.id, ux, uy, sc);
      }).join('')}

      <!-- Meadow Banks -->
      <path d="M0,410 Q380,350 760,405 T1280,385 L1280,720 L0,720 Z" fill="#95C18A" stroke="${INK}" stroke-width="3.8"/>

      <!-- Stone Bridge in Middle -->
      <g transform="translate(645,425)">
        <path d="M-110,45 Q0,-35 110,45 L110,82 Q0,18 -110,82 Z" fill="#D5C1A8" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      </g>

      <!-- Clear Winding Brook -->
      <path d="M0,490 Q360,445 720,485 T1280,468 L1280,650 Q880,685 450,645 T0,665 Z" fill="#82BDD9" stroke="${INK}" stroke-width="3.6"/>
      <path d="M80,565 Q240,545 410,565" fill="none" stroke="#E7F5FC" stroke-width="4" stroke-linecap="round" opacity="${ripple ? 0.95 : 0.65}"/>
      <path d="M740,575 Q920,555 1120,575" fill="none" stroke="#E7F5FC" stroke-width="4" stroke-linecap="round" opacity="${ripple ? 0.95 : 0.65}"/>

      <!-- Lily Pads & Friendly Frog -->
      <ellipse cx="190" cy="605" rx="46" ry="20" fill="#6FA374" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="1115" cy="595" rx="48" ry="21" fill="#6FA374" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(190,582)">
        <ellipse cx="0" cy="10" rx="24" ry="18" fill="#85BC76" stroke="${INK}" stroke-width="3"/>
        <circle cx="-10" cy="-6" r="8" fill="#85BC76" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="10" cy="-6" r="8" fill="#85BC76" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="-10" cy="-6" r="3" fill="${INK}"/>
        <circle cx="10" cy="-6" r="3" fill="${INK}"/>
        <path d="M-8,10 Q0,17 8,10" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      </g>

      <!-- Active Paper Boat -->
      ${drawPaperBoatGlyph(boat.id, stop.bx, stop.by, 1.15)}

      <!-- Stop Plaque -->
      <g transform="translate(960,36)">
        <rect x="0" y="0" width="286" height="84" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.2"/>
        <text x="143" y="36" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${stop.nameTr}</text>
        <text x="143" y="64" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${boat.nameTr} · Durak ${stopLevel}/3</text>
      </g>
    </g>
  </svg>`;
}

function renderBrookSceneSvg(sceneId) {
  if (sceneId === 'rainbow_puddle_bridge') {
    return renderPaperBoatStageSvg({
      boatId: 'sky_blue',
      stopLevel: 3,
      activeUmbrellaIdx: 3,
      rainRipple: true,
    });
  }
  return renderPaperBoatStageSvg({
    boatId: 'sun_yellow',
    stopLevel: 1,
    activeUmbrellaIdx: 0,
    rainRipple: false,
  });
}

function renderPaperBoatCardSvg(boatId) {
  const b = PAPER_BOATS_4.find((x) => x.id === boatId) || PAPER_BOATS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${b.nameTr}">
    <defs>${paperFilterDef(`p97_b_${b.id}_paper`)}</defs>
    <g filter="url(#p97_b_${b.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#E6F4FA" stroke="${INK}" stroke-width="3.6"/>
      ${drawPaperBoatGlyph(b.id, 110, 112, 1.18)}
    </g>
  </svg>`;
}

function renderRainUmbrellaSvg(umbId) {
  const u = RAIN_UMBRELLAS_4.find((x) => x.id === umbId) || RAIN_UMBRELLAS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${u.nameTr}">
    <defs>${paperFilterDef(`p97_u_${u.id}_paper`)}</defs>
    <g filter="url(#p97_u_${u.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      ${drawUmbrellaGlyph(u.id, 110, 108, 1.25)}
    </g>
  </svg>`;
}

function playRainMarimbaCue(noteIndex = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const u = RAIN_UMBRELLAS_4[noteIndex % RAIN_UMBRELLAS_4.length];
    [u.freq, u.freq * 1.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.12;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // WebAudio unavailable
  }
}

/* speakBrookBoatLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllPaperBoatSvgs() {
  const items = [];
  for (const s of BROOK_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderBrookSceneSvg(s.id),
    });
  }
  for (const b of PAPER_BOATS_4) {
    items.push({
      filename: `boat_${b.id}.svg`,
      category: 'paper_boat',
      label: b.nameTr,
      svg: renderPaperBoatCardSvg(b.id),
    });
  }
  for (const u of RAIN_UMBRELLAS_4) {
    items.push({
      filename: `umbrella_${u.id}.svg`,
      category: 'umbrella',
      label: u.nameTr,
      svg: renderRainUmbrellaSvg(u.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK97={BROOK_SCENES_2,PAPER_BOATS_4,RAIN_UMBRELLAS_4,BROOK_STOPS_3,renderPaperBoatStageSvg,renderBrookSceneSvg,renderPaperBoatCardSvg,renderRainUmbrellaSvg,playRainMarimbaCue,exportAllPaperBoatSvgs};

})();
// ---- 98-kurabiye-ve-sicak-cay-saati-v2 (cookie-cutter-tea-party-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 98 — Kurabiye & Sıcak Çay Saati UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 cookie cutter shapes, 4 pastel icings, cozy tea service & WebAudio teacup chime.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const TEA_SCENES_2 = [
  {
    id: 'gingham_tea_table',
    titleTr: 'Pötikareli Kurabiye & Çay Masası',
    titleEn: 'Gingham Cookie & Tea Party Table',
    subtitleTr: 'Kurabiyeni süsle, sıcak çay dök ve orman dostlarınla paylaş!',
  },
  {
    id: 'sunlit_bakery_porch',
    titleTr: 'Güneşli Veranda Çay Saati',
    titleEn: 'Sunlit Porch Afternoon Tea',
    subtitleTr: 'Paylaşılan kurabiyeler ve sıcacık çay kalpleri ısıtır.',
  },
];

const COOKIE_SHAPES_4 = [
  {
    id: 'star',
    nameTr: 'Yıldız Kurabiye',
    nameEn: 'Star Cookie',
    lineTr: 'Altın yıldız kurabiyen mis gibi kokuyor! Dostlarınla paylaşmak ne güzel!',
    lineEn: 'Your golden star cookie smells yummy! Sharing with friends is wonderful!',
  },
  {
    id: 'bear',
    nameTr: 'Ayıcık Kurabiye',
    nameEn: 'Teddy Bear Cookie',
    lineTr: 'Gülümseyen ayıcık kurabiye çay fincanının yanında çok sevimli görünüyor!',
    lineEn: 'The smiling bear cookie looks adorable beside the warm teacup!',
  },
  {
    id: 'heart',
    nameTr: 'Kalp Kurabiye',
    nameEn: 'Heart Cookie',
    lineTr: 'Sevgi dolu kalp kurabiye için teşekkür ederiz, afiyet olsun!',
    lineEn: 'Thank you for the loving heart cookie, enjoy your cozy tea!',
  },
  {
    id: 'leaf',
    nameTr: 'Yaprak Kurabiye',
    nameEn: 'Forest Leaf Cookie',
    lineTr: 'Orman yaprağı kurabiyen çıtır çıtır oldu, çay saatimiz şenlendi!',
    lineEn: 'Your forest leaf cookie is crispy and makes tea time extra joyful!',
  },
];

const COOKIE_ICINGS_4 = [
  { id: 'vanilla', nameTr: 'Vanilya Kreması', nameEn: 'Vanilla Frosting', fill: '#FFF7E4', dot: '#E07A5F' },
  { id: 'strawberry', nameTr: 'Çilek Kreması', nameEn: 'Strawberry Pink', fill: '#F4B4B8', dot: '#FFFDF8' },
  { id: 'pistachio', nameTr: 'Fıstık Yeşili', nameEn: 'Pistachio Mint', fill: '#B5DBB2', dot: '#F2CA5E' },
  { id: 'caramel', nameTr: 'Bal Karamel', nameEn: 'Honey Caramel', fill: '#F2CA68', dot: '#FFFDF8' },
];

function drawCookieGlyph(shapeId, icingId, cx, cy, scale = 1) {
  const ic = COOKIE_ICINGS_4.find((i) => i.id === icingId) || COOKIE_ICINGS_4[0];
  let dough = '';
  let frosting = '';
  if (shapeId === 'bear') {
    dough = `<circle cx="-30" cy="-30" r="18" fill="#D59A62" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="30" cy="-30" r="18" fill="#D59A62" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="0" cy="4" r="46" fill="#D59A62" stroke="${INK}" stroke-width="3.8"/>`;
    frosting = `<circle cx="0" cy="4" r="34" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-11" cy="-3" r="3.2" fill="${INK}"/>
      <circle cx="11" cy="-3" r="3.2" fill="${INK}"/>
      <path d="M-7,10 Q0,16 7,10" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (shapeId === 'heart') {
    dough = `<path d="M0,48 C-62,12 -64,-44 -26,-44 C-8,-44 0,-28 0,-22 C0,-28 8,-44 26,-44 C64,-44 62,12 0,48 Z" fill="#D59A62" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
    frosting = `<path d="M0,34 C-44,6 -46,-32 -20,-32 C-6,-32 0,-20 0,-15 C0,-20 6,-32 20,-32 C46,-32 44,6 0,34 Z" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-14" cy="-12" r="4" fill="${ic.dot}"/>
      <circle cx="14" cy="-12" r="4" fill="${ic.dot}"/>
      <circle cx="0" cy="6" r="4" fill="${ic.dot}"/>`;
  } else if (shapeId === 'leaf') {
    dough = `<path d="M0,-54 C46,-32 54,20 0,52 C-54,20 -46,-32 0,-54 Z" fill="#D59A62" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
    frosting = `<path d="M0,-40 C32,-22 38,14 0,38 C-38,14 -32,-22 0,-40 Z" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4"/>
      <line x1="0" y1="-26" x2="0" y2="26" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="-12" cy="0" r="3.6" fill="${ic.dot}"/>
      <circle cx="12" cy="0" r="3.6" fill="${ic.dot}"/>`;
  } else {
    dough = `<polygon points="0,-58 17,-18 58,-14 26,12 36,54 0,30 -36,54 -26,12 -58,-14 -17,-18" fill="#D59A62" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
    frosting = `<polygon points="0,-42 12,-14 42,-10 18,8 26,38 0,20 -26,38 -18,8 -42,-10 -12,-14" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="5" fill="${ic.dot}"/>
      <circle cx="-16" cy="-4" r="3.5" fill="${ic.dot}"/>
      <circle cx="16" cy="-4" r="3.5" fill="${ic.dot}"/>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${dough}${frosting}</g>`;
}

/**
 * @param {{ shapeId?: string, icingId?: string, teaPoured?: boolean, servedCount?: number }} [opts]
 */
function renderCookieTeaStageSvg(opts = {}) {
  const shape = COOKIE_SHAPES_4.find((s) => s.id === opts.shapeId) || COOKIE_SHAPES_4[0];
  const icing = COOKIE_ICINGS_4.find((i) => i.id === opts.icingId) || COOKIE_ICINGS_4[0];
  const teaPoured = opts.teaPoured !== false;
  const servedCount = typeof opts.servedCount === 'number' ? opts.servedCount : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kurabiye ve Sıcak Çay Saati Sahnesi">
    <defs>
      ${paperFilterDef('p98_stage_paper')}
    </defs>
    <g filter="url(#p98_stage_paper)">
      <rect width="1280" height="720" fill="#FAF2E4"/>

      <!-- Sunny Window Behind Tea Table -->
      <rect x="460" y="55" width="360" height="230" rx="22" fill="#E4F2FA" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="545" cy="122" r="28" fill="#F6CF65" stroke="${INK}" stroke-width="2.8"/>
      <line x1="640" y1="55" x2="640" y2="285" stroke="${INK}" stroke-width="3.2"/>
      <line x1="460" y1="170" x2="820" y2="170" stroke="${INK}" stroke-width="3.2"/>

      <!-- Umi Waiting Happily Behind Table -->
      <g transform="translate(260,315)">
        <ellipse cx="0" cy="70" rx="68" ry="60" fill="#D38C5A" stroke="${INK}" stroke-width="3.8"/>
        <circle cx="-40" cy="-34" r="18" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="40" cy="-34" r="18" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="0" cy="-6" r="50" fill="#D38C5A" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="0" cy="8" rx="22" ry="16" fill="#F8E7CF"/>
        <circle cx="-16" cy="-14" r="4.5" fill="${INK}"/>
        <circle cx="16" cy="-14" r="4.5" fill="${INK}"/>
        <circle cx="0" cy="2" r="5" fill="${INK}"/>
        <path d="M-9,13 Q0,21 9,13" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Warm Gingham Tea Table -->
      <rect x="0" y="385" width="1280" height="335" fill="#F5DFC6" stroke="${INK}" stroke-width="4"/>
      <g opacity="0.22" fill="#D97B66">
        <rect x="0" y="425" width="1280" height="36"/>
        <rect x="0" y="515" width="1280" height="36"/>
        <rect x="0" y="605" width="1280" height="36"/>
        <rect x="110" y="385" width="44" height="335"/>
        <rect x="330" y="385" width="44" height="335"/>
        <rect x="550" y="385" width="44" height="335"/>
        <rect x="770" y="385" width="44" height="335"/>
        <rect x="990" y="385" width="44" height="335"/>
      </g>

      <!-- Ceramic Teapot -->
      <g transform="translate(275,525)">
        <path d="M-80,10 C-115,0 -115,-45 -72,-35" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
        <path d="M-80,10 C-115,0 -115,-45 -72,-35" fill="none" stroke="#85B6D4" stroke-width="4" stroke-linecap="round"/>
        <path d="M68,-12 Q115,-34 118,-56" fill="none" stroke="#85B6D4" stroke-width="18" stroke-linecap="round"/>
        <path d="M68,-12 Q115,-34 118,-56" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        <ellipse cx="0" cy="14" rx="76" ry="64" fill="#85B6D4" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="0" cy="-46" rx="44" ry="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-64" r="11" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="14" r="22" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
        <path d="M-9,14 Q0,24 9,14" fill="none" stroke="#E07A5F" stroke-width="3.2" stroke-linecap="round"/>
      </g>

      <!-- Center Cookie Plate -->
      <g transform="translate(650,555)">
        <ellipse cx="0" cy="24" rx="185" ry="68" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="0" cy="20" rx="146" ry="48" fill="none" stroke="#E6D8C5" stroke-width="3" stroke-dasharray="8 6"/>
        ${drawCookieGlyph(shape.id, icing.id, -58, 6, 0.92)}
        ${drawCookieGlyph(shape.id, icing.id, 62, 12, 0.98)}
      </g>

      <!-- Warm Teacup & Gentle Steam -->
      <g transform="translate(1015,545)">
        <ellipse cx="0" cy="54" rx="88" ry="26" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6"/>
        <path d="M52,-14 C88,-14 88,30 48,30" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
        <path d="M52,-14 C88,-14 88,30 48,30" fill="none" stroke="#F4B4B8" stroke-width="4" stroke-linecap="round"/>
        <path d="M-56,-26 L56,-26 L44,44 C38,56 -38,56 -44,44 Z" fill="#F4B4B8" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-26" rx="56" ry="14" fill="${teaPoured ? '#D49A54' : '#FFFDF8'}" stroke="${INK}" stroke-width="3.4"/>
        ${teaPoured ? `<path d="M-18,-56 Q-26,-78 -12,-96 M14,-54 Q24,-78 10,-98" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` : ''}
      </g>

      <!-- Cozy Menu Plaque -->
      <g transform="translate(925,44)">
        <rect x="0" y="0" width="315" height="86" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.4"/>
        <text x="158" y="36" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${shape.nameTr}</text>
        <text x="158" y="64" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${icing.nameTr} · İkram ${servedCount}</text>
      </g>
    </g>
  </svg>`;
}

function renderCookieTeaSceneSvg(sceneId) {
  if (sceneId === 'sunlit_bakery_porch') {
    return renderCookieTeaStageSvg({
      shapeId: 'heart',
      icingId: 'strawberry',
      teaPoured: true,
      servedCount: 4,
    });
  }
  return renderCookieTeaStageSvg({
    shapeId: 'star',
    icingId: 'vanilla',
    teaPoured: true,
    servedCount: 1,
  });
}

function renderCookieShapeSvg(shapeId, icingId = 'vanilla') {
  const s = COOKIE_SHAPES_4.find((x) => x.id === shapeId) || COOKIE_SHAPES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${s.nameTr}">
    <defs>${paperFilterDef(`p98_c_${s.id}_paper`)}</defs>
    <g filter="url(#p98_c_${s.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FDF3E5" stroke="${INK}" stroke-width="3.6"/>
      ${drawCookieGlyph(s.id, icingId, 110, 112, 1.18)}
    </g>
  </svg>`;
}

function renderIcingSwirlSvg(icingId) {
  const ic = COOKIE_ICINGS_4.find((i) => i.id === icingId) || COOKIE_ICINGS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${ic.nameTr}">
    <defs>${paperFilterDef(`p98_ic_${ic.id}_paper`)}</defs>
    <g filter="url(#p98_ic_${ic.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="110" cy="140" rx="64" ry="28" fill="${ic.fill}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="110" cy="112" rx="48" ry="22" fill="${ic.fill}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M84,96 Q110,44 136,96 Z" fill="${ic.fill}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="90" cy="134" r="5" fill="${ic.dot}"/>
      <circle cx="132" cy="130" r="5" fill="${ic.dot}"/>
      <circle cx="110" cy="108" r="5" fill="${ic.dot}"/>
    </g>
  </svg>`;
}

function playTeacupChimeCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = ctx.currentTime + i * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.095, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // WebAudio unavailable
  }
}

/* speakCookieTeaLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllCookieTeaSvgs() {
  const items = [];
  for (const s of TEA_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderCookieTeaSceneSvg(s.id),
    });
  }
  for (const c of COOKIE_SHAPES_4) {
    items.push({
      filename: `cookie_${c.id}.svg`,
      category: 'cookie_shape',
      label: c.nameTr,
      svg: renderCookieShapeSvg(c.id, 'vanilla'),
    });
  }
  for (const ic of COOKIE_ICINGS_4) {
    items.push({
      filename: `icing_${ic.id}.svg`,
      category: 'icing',
      label: ic.nameTr,
      svg: renderIcingSwirlSvg(ic.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK98={TEA_SCENES_2,COOKIE_SHAPES_4,COOKIE_ICINGS_4,renderCookieTeaStageSvg,renderCookieTeaSceneSvg,renderCookieShapeSvg,renderIcingSwirlSvg,playTeacupChimeCue,exportAllCookieTeaSvgs};

})();
// ---- 99-buyulu-kar-kuresi-ve-mevsim-cami-v2 (magic-snowglobe-season-jar-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 99 — Büyülü Kar Küresi & Mevsim Camı UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 miniature globe worlds, 4 swirling particle styles & downloadable 1200x800 Snowglobe Poster (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const SNOWGLOBE_SCENES_2 = [
  {
    id: 'cozy_globe_shelf',
    titleTr: 'Sıcak Ahşap Kar Küresi Rafı',
    titleEn: 'Cozy Wooden Snowglobe Shelf',
    subtitleTr: 'Minyatür dünyanı seç, cam küreyi çalkala ve hatıra posterini indir!',
  },
  {
    id: 'starlit_glass_window',
    titleTr: 'Yıldızlı Pencere Cam Küresi',
    titleEn: 'Starlit Window Glass Snowglobe',
    subtitleTr: 'Sakin süzülen parıltılarla kendi küçük masal dünyanı izle.',
  },
];

const GLOBE_WORLDS_4 = [
  {
    id: 'pine_cabin',
    nameTr: 'Çam Ormanı Kulübesi',
    nameEn: 'Pine Forest Cabin',
    sky: '#CBE0F2',
    ground: '#F5F7FA',
    lineTr: 'Çam ormanındaki sıcacık kulübenin bacasından huzur yükseliyor!',
    lineEn: 'Warm cozy light glows inside the little pine forest cabin!',
  },
  {
    id: 'rainbow_mill',
    nameTr: 'Gökkuşağı Değirmeni',
    nameEn: 'Rainbow Windmill Hill',
    sky: '#DDF1FB',
    ground: '#97C48B',
    lineTr: 'Cam kürenin içindeki değirmen gökkuşağı altında usulca dönüyor!',
    lineEn: 'The little windmill turns softly beneath a pastel rainbow inside the globe!',
  },
  {
    id: 'moon_hill',
    nameTr: 'Uyuyan Ay Tepesi',
    nameEn: 'Sleeping Moon Hill',
    sky: '#4D6188',
    ground: '#708A7A',
    lineTr: 'Altın hilal cam kürenin tepesinde yıldızlara ninni söylüyor!',
    lineEn: 'The golden crescent moon hums a gentle lullaby to the stars!',
  },
  {
    id: 'spring_bridge',
    nameTr: 'Çiçekli Bahar Köprüsü',
    nameEn: 'Blossom Spring Bridge',
    sky: '#FCEBD8',
    ground: '#8CC084',
    lineTr: 'Pembe bahar çiçekleri minik köprünün üstünden dereye süzülüyor!',
    lineEn: 'Soft pink blossoms drift gently over the little spring bridge!',
  },
];

const GLOBE_PARTICLES_4 = [
  { id: 'snowflakes', nameTr: 'Kar Taneleri', nameEn: 'Snowflakes', color: '#FFFFFF' },
  { id: 'petals', nameTr: 'Bahar Yaprakları', nameEn: 'Spring Petals', color: '#F5B5BF' },
  { id: 'gold_stars', nameTr: 'Altın Yıldızlar', nameEn: 'Golden Stars', color: '#F8D86A' },
  { id: 'daisy_sparkle', nameTr: 'Papatya Tozları', nameEn: 'Daisy Sparkles', color: '#FFF5C4' },
];

function drawMiniatureWorld(worldId, cx, cy, scale = 1) {
  if (worldId === 'rainbow_mill') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-120,40 A120,120 0 0,1 120,40" fill="none" stroke="#E07A5F" stroke-width="10"/>
      <path d="M-110,40 A110,110 0 0,1 110,40" fill="none" stroke="#F2CA5E" stroke-width="10"/>
      <path d="M-100,40 A100,100 0 0,1 100,40" fill="none" stroke="#79AD83" stroke-width="10"/>
      <polygon points="-32,58 -20,-42 20,-42 32,58" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <polygon points="-30,-40 0,-74 30,-40" fill="#D96B52" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="-58" y1="-22" x2="58" y2="-22" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="0" y1="-80" x2="0" y2="36" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="0" cy="-22" r="9" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
    </g>`;
  }
  if (worldId === 'moon_hill') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M44,-95 A34,34 0 1,0 72,-40 A26,26 0 1,1 44,-95 Z" fill="#FBE18C" stroke="${INK}" stroke-width="3"/>
      <polygon points="-78,56 -44,-24 -10,56" fill="#4E7567" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="18,56 54,-16 90,56" fill="#466B5E" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <rect x="-26" y="10" width="52" height="46" rx="8" fill="#F5E5CE" stroke="${INK}" stroke-width="3.4"/>
      <polygon points="-36,12 0,-22 36,12" fill="#D96B52" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <rect x="-10" y="24" width="20" height="20" rx="5" fill="#F8D86A" stroke="${INK}" stroke-width="2.6"/>
    </g>`;
  }
  if (worldId === 'spring_bridge') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="-68" cy="-22" r="36" fill="#F4B4B8" stroke="${INK}" stroke-width="3.4"/>
      <rect x="-74" y="12" width="12" height="46" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
      <circle cx="72" cy="-16" r="32" fill="#F4B4B8" stroke="${INK}" stroke-width="3.4"/>
      <rect x="66" y="14" width="12" height="44" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
      <path d="M-64,58 Q0,8 64,58" fill="none" stroke="#C98A5B" stroke-width="18" stroke-linecap="round"/>
      <path d="M-64,58 Q0,8 64,58" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="-86,58 -52,-32 -18,58" fill="#639671" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="36,58 68,-22 100,58" fill="#639671" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="-42" y="-6" width="84" height="64" rx="8" fill="#C98A5B" stroke="${INK}" stroke-width="3.8"/>
    <polygon points="-56,-4 0,-52 56,-4" fill="#D96B52" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <rect x="-14" y="14" width="28" height="26" rx="6" fill="#FCE283" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawSwirlParticles(particleId, cx, cy, radius, seedOffset = 0) {
  const p = GLOBE_PARTICLES_4.find((x) => x.id === particleId) || GLOBE_PARTICLES_4[0];
  const coords = [
    [-0.58, -0.42],
    [-0.22, -0.66],
    [0.28, -0.58],
    [0.62, -0.25],
    [-0.48, 0.05],
    [0.05, -0.24],
    [0.46, 0.12],
    [-0.18, 0.24],
    [0.24, -0.05],
    [-0.68, -0.14],
    [0.54, -0.48],
    [0.0, -0.78],
  ];
  return coords
    .map(([rx, ry], idx) => {
      const shiftX = ((idx + seedOffset) % 3 - 1) * 10;
      const shiftY = ((idx * 2 + seedOffset) % 3 - 1) * 8;
      const px = cx + rx * radius + shiftX;
      const py = cy + ry * radius + shiftY;
      const r = idx % 2 === 0 ? 7 : 5;
      return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="${p.color}" stroke="${INK}" stroke-width="1.4" opacity="0.92"/>`;
    })
    .join('');
}

/**
 * @param {{ worldId?: string, particleId?: string, shakeTick?: number, shakenCount?: number }} [opts]
 */
function renderSnowglobeStageSvg(opts = {}) {
  const world = GLOBE_WORLDS_4.find((w) => w.id === opts.worldId) || GLOBE_WORLDS_4[0];
  const particle = GLOBE_PARTICLES_4.find((p) => p.id === opts.particleId) || GLOBE_PARTICLES_4[0];
  const shakeTick = typeof opts.shakeTick === 'number' ? opts.shakeTick : 0;
  const shakenCount = typeof opts.shakenCount === 'number' ? opts.shakenCount : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Büyülü Kar Küresi Sahnesi">
    <defs>
      ${paperFilterDef('p99_stage_paper')}
      <clipPath id="p99_globe_clip">
        <circle cx="640" cy="315" r="228"/>
      </clipPath>
    </defs>
    <g filter="url(#p99_stage_paper)">
      <rect width="1280" height="720" fill="#F6EFE3"/>
      <rect x="0" y="575" width="1280" height="145" fill="#D9BC96" stroke="${INK}" stroke-width="3.8"/>

      <!-- Soft Halo Behind Globe -->
      <circle cx="640" cy="315" r="268" fill="#FFFDF8" opacity="0.55"/>

      <!-- Inside Glass Globe -->
      <g clip-path="url(#p99_globe_clip)">
        <rect x="400" y="75" width="480" height="480" fill="${world.sky}"/>
        <ellipse cx="640" cy="485" rx="240" ry="74" fill="${world.ground}" stroke="${INK}" stroke-width="3.4"/>
        ${drawMiniatureWorld(world.id, 640, 380, 1.05)}
        ${drawSwirlParticles(particle.id, 640, 310, 185, shakeTick)}
      </g>

      <!-- Glass Rim & Specular Highlight -->
      <circle cx="640" cy="315" r="228" fill="none" stroke="${INK}" stroke-width="4.6"/>
      <path d="M475,215 A190,190 0 0,1 575,125" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.65"/>

      <!-- Carved Wooden Base -->
      <path d="M470,515 L810,515 L842,605 L438,605 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
      <rect x="545" y="538" width="190" height="46" rx="12" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
      <text x="640" y="568" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${world.nameTr}</text>

      <!-- Side Info Plaque -->
      <g transform="translate(46,46)">
        <rect x="0" y="0" width="320" height="86" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${world.nameTr}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${particle.nameTr} · Çalkalama ${shakenCount}</text>
      </g>
    </g>
  </svg>`;
}

function renderSnowglobeSceneSvg(sceneId) {
  if (sceneId === 'starlit_glass_window') {
    return renderSnowglobeStageSvg({
      worldId: 'moon_hill',
      particleId: 'gold_stars',
      shakeTick: 2,
      shakenCount: 3,
    });
  }
  return renderSnowglobeStageSvg({
    worldId: 'pine_cabin',
    particleId: 'snowflakes',
    shakeTick: 1,
    shakenCount: 1,
  });
}

function renderGlobeWorldCardSvg(worldId) {
  const w = GLOBE_WORLDS_4.find((x) => x.id === worldId) || GLOBE_WORLDS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${w.nameTr}">
    <defs>
      ${paperFilterDef(`p99_w_${w.id}_paper`)}
      <clipPath id="p99_wc_${w.id}"><circle cx="110" cy="102" r="76"/></clipPath>
    </defs>
    <g filter="url(#p99_w_${w.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <g clip-path="url(#p99_wc_${w.id})">
        <rect x="30" y="22" width="160" height="160" fill="${w.sky}"/>
        <ellipse cx="110" cy="158" rx="84" ry="26" fill="${w.ground}" stroke="${INK}" stroke-width="2.4"/>
        ${drawMiniatureWorld(w.id, 110, 122, 0.42)}
      </g>
      <circle cx="110" cy="102" r="76" fill="none" stroke="${INK}" stroke-width="3.4"/>
      <path d="M58,166 L162,166 L172,194 L48,194 Z" fill="#9E6A45" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

function renderGlobeParticleCardSvg(particleId) {
  const p = GLOBE_PARTICLES_4.find((x) => x.id === particleId) || GLOBE_PARTICLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${p.nameTr}">
    <defs>${paperFilterDef(`p99_p_${p.id}_paper`)}</defs>
    <g filter="url(#p99_p_${p.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#4D6188" stroke="${INK}" stroke-width="3.6"/>
      ${drawSwirlParticles(p.id, 110, 110, 74, 1)}
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, worldId?: string, particleId?: string, shakenCount?: number }} [opts]
 */
function buildSnowglobePosterSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const world = GLOBE_WORLDS_4.find((w) => w.id === opts.worldId) || GLOBE_WORLDS_4[0];
  const particle = GLOBE_PARTICLES_4.find((p) => p.id === opts.particleId) || GLOBE_PARTICLES_4[0];
  const shakenCount = typeof opts.shakenCount === 'number' ? opts.shakenCount : 1;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Kar Küresi Hatıra Posteri">
    <defs>
      ${paperFilterDef('p99_poster_paper')}
      <clipPath id="p99_poster_globe"><circle cx="340" cy="370" r="220"/></clipPath>
    </defs>
    <g filter="url(#p99_poster_paper)">
      <rect width="1200" height="800" fill="#FAF5EA"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="#F2E9DA" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="692" rx="24" fill="none" stroke="#C8B49B" stroke-width="2.6" stroke-dasharray="10 8"/>

      <!-- Left Snowglobe Art -->
      <g clip-path="url(#p99_poster_globe)">
        <rect x="110" y="140" width="460" height="460" fill="${world.sky}"/>
        <ellipse cx="340" cy="535" rx="235" ry="70" fill="${world.ground}" stroke="${INK}" stroke-width="3.2"/>
        ${drawMiniatureWorld(world.id, 340, 430, 1.02)}
        ${drawSwirlParticles(particle.id, 340, 360, 180, 2)}
      </g>
      <circle cx="340" cy="370" r="220" fill="none" stroke="${INK}" stroke-width="4.6"/>
      <path d="M180,565 L500,565 L530,655 L150,655 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
      <rect x="245" y="588" width="190" height="44" rx="12" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
      <text x="340" y="617" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${escapeXml(world.nameTr)}</text>

      <!-- Right Poster Plaque -->
      <g transform="translate(610,130)">
        <rect x="0" y="0" width="490" height="525" rx="28" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
        <text x="245" y="72" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="#8A745E">BOYA · DUY · SÖYLE · PAKET 99</text>
        <text x="245" y="140" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="44" font-weight="700" fill="${INK}">${childName}</text>
        <text x="245" y="190" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="26" font-weight="700" fill="#5B7EA6">Büyülü Kar Küresi Hatırası</text>
        <rect x="42" y="232" width="406" height="142" rx="20" fill="#F6EFE2" stroke="#E0D2BD" stroke-width="2.6"/>
        <text x="245" y="278" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">Minyatür Dünya: ${escapeXml(world.nameTr)}</text>
        <text x="245" y="316" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="20" font-weight="700" fill="#5D4D42">Parıltı: ${escapeXml(particle.nameTr)}</text>
        <text x="245" y="352" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#7A6A5F">Toplam Çalkalama: ${shakenCount} Tur</text>
        <text x="245" y="450" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="#C97A57">99 Paket · 1.201 SVG · 49 Canlı Oda</text>
      </g>
    </g>
  </svg>`;
}

function playCrystalGlobeCue(worldIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const bases = [523.25, 587.33, 493.88, 659.25];
    const b = bases[worldIdx % bases.length];
    [b, b * 1.25, b * 1.5, b * 2].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.1;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  } catch {
    // WebAudio unavailable
  }
}

/* speakSnowglobeLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllSnowglobeSvgs() {
  const items = [];
  for (const s of SNOWGLOBE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderSnowglobeSceneSvg(s.id),
    });
  }
  for (const w of GLOBE_WORLDS_4) {
    items.push({
      filename: `world_${w.id}.svg`,
      category: 'globe_world',
      label: w.nameTr,
      svg: renderGlobeWorldCardSvg(w.id),
    });
  }
  for (const p of GLOBE_PARTICLES_4) {
    items.push({
      filename: `particle_${p.id}.svg`,
      category: 'globe_particle',
      label: p.nameTr,
      svg: renderGlobeParticleCardSvg(p.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK99={SNOWGLOBE_SCENES_2,GLOBE_WORLDS_4,GLOBE_PARTICLES_4,renderSnowglobeStageSvg,renderSnowglobeSceneSvg,renderGlobeWorldCardSvg,renderGlobeParticleCardSvg,buildSnowglobePosterSvg,playCrystalGlobeCue,exportAllSnowglobeSvgs};

})();
// ---- 100-yuzuncu-paket-elli-oda-altin-senlik-v2 (hundredth-pack-fifty-room-jubilee-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 100 — 100. Paket & 50. Oda Büyük Altın Şenlik Salonu v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 golden jubilee scenes,
// 4 century milestone medallions, 4 thematic 50-room memory bells & downloadable 1200x850 Golden Diploma (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const JUBILEE_SCENES_2 = [
  {
    id: 'grand_century_hall',
    titleTr: '100. Paket Büyük Altın Şenlik Salonu',
    titleEn: '100th Pack Grand Golden Jubilee Hall',
    subtitleTr: '50 odalık keşif yolculuğunu 4 anı teması, şenlik zilleri ve Altın Diploma ile kutla!',
  },
  {
    id: 'starlight_fifty_arch',
    titleTr: '50. Oda Yıldızlı Altın Kemer Meydanı',
    titleEn: '50th Room Starlight Golden Arch Square',
    subtitleTr: 'Umi, Pipo, Lulu ve Toto fenerler altında seninle birlikte şenlik çanlarını çalıyor!',
  },
];

const CENTURY_MEDALLIONS_4 = [
  {
    id: 'med_100_packs',
    badgeText: '100',
    titleTr: '100 Studio Drop',
    titleEn: '100 Studio Drops',
    accent: '#D9A234',
    ribbon: '#C86D4A',
  },
  {
    id: 'med_50_rooms',
    badgeText: '50',
    titleTr: '50 Canlı Oda',
    titleEn: '50 Live Rooms',
    accent: '#C86D4A',
    ribbon: '#5E9A74',
  },
  {
    id: 'med_1211_svgs',
    badgeText: '1.211',
    titleTr: '1.211 Masal Çizimi',
    titleEn: '1,211 Story Artworks',
    accent: '#5E9A74',
    ribbon: '#D9A234',
  },
  {
    id: 'med_master_explorer',
    badgeText: '★',
    titleTr: 'Büyük Altın Kâşif',
    titleEn: 'Grand Golden Explorer',
    accent: '#6F89B8',
    ribbon: '#D9A234',
  },
];

const JUBILEE_MEMORIES_4 = [
  {
    id: 'art_colors',
    titleTr: 'Sanat & Renkler',
    titleEn: 'Art & Colors',
    bellNameTr: 'Do Altın Zili',
    bellNameEn: 'C Golden Bell',
    freq: 523.25,
    accent: '#D96B52',
    softBg: '#FBE8E1',
    roomsNoteTr: 'Boyama, Çömlekçi, Terzi & Masal Müzesi',
    roomsNoteEn: 'Coloring, Pottery, Tailor & Story Museum',
    lineTr: 'Renkler ve fırçalarla elli odalık masal dünyası ışıl ışıl oldu!',
    lineEn: 'With bright colors and brushes, our fifty-room storybook world shines!',
  },
  {
    id: 'nature_science',
    titleTr: 'Doğa & Bilim',
    titleEn: 'Nature & Science',
    bellNameTr: 'Re Altın Zili',
    bellNameEn: 'D Golden Bell',
    freq: 587.33,
    accent: '#5E9A74',
    softBg: '#E6F2EA',
    roomsNoteTr: 'Denizaltı, Kar Küresi, Kâğıt Gemi & Bahçe',
    roomsNoteEn: 'Submarine, Snowglobe, Paper Boat & Garden',
    lineTr: 'Denizlerden yıldızlara, yağmur damlasından kar küresine harika keşifler yaptın!',
    lineEn: 'From oceans to stars and snowglobes, you explored nature with wonder!',
  },
  {
    id: 'story_language',
    titleTr: 'Masal & Dil',
    titleEn: 'Story & Language',
    bellNameTr: 'Mi Altın Zili',
    bellNameEn: 'E Golden Bell',
    freq: 659.25,
    accent: '#6B86B8',
    softBg: '#E7EEF9',
    roomsNoteTr: 'Gölge Tiyatrosu, Sinema, Posta & Müzik Kutusu',
    roomsNoteEn: 'Shadow Theater, Cinema, Post & Music Box',
    lineTr: 'Her masalda, şarkıda ve yeni kelimede hayal gücün kanatlandı!',
    lineEn: 'Every tale, song, and gentle word gave wings to your imagination!',
  },
  {
    id: 'care_routines',
    titleTr: 'Şefkat & Rutin',
    titleEn: 'Care & Routines',
    bellNameTr: 'Sol Altın Zili',
    bellNameEn: 'G Golden Bell',
    freq: 783.99,
    accent: '#D9A234',
    softBg: '#FBF1DA',
    roomsNoteTr: 'İyilik Ağacı, Kurabiye Çayı, Saatçi & Fener',
    roomsNoteEn: 'Kindness Tree, Cookie Tea, Clockmaker & Lantern',
    lineTr: 'Sevgiyle paylaşmayı, sakinleşmeyi ve dostlarına yardım etmeyi başardın!',
    lineEn: 'You shared with kindness, breathed calmly, and cared for every friend!',
  },
];

function drawJubileeFriend(kind, cx, cy, scale = 1) {
  if (kind === 'pipo') {
    // Kirpi Pipo
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="24" rx="34" ry="26" fill="#9A7456" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="4" cy="28" rx="22" ry="18" fill="#E9D6BE" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-4" cy="22" r="3" fill="${INK}"/>
      <circle cx="12" cy="22" r="3" fill="${INK}"/>
      <circle cx="4" cy="29" r="3.2" fill="${INK}"/>
      <path d="M-2,35 Q4,40 10,35" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="-14,-4 4,-32 22,-4" fill="#D96B52" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="4" cy="-34" r="5" fill="#F8D86A" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (kind === 'lulu') {
    // Baykuş Lulu
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="18" rx="30" ry="34" fill="#8C74A3" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="0" cy="26" rx="18" ry="20" fill="#F3E8D8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-11" cy="6" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="11" cy="6" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-11" cy="6" r="3.6" fill="${INK}"/>
      <circle cx="11" cy="6" r="3.6" fill="${INK}"/>
      <polygon points="-5,14 5,14 0,22" fill="#E6A93B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="-16,-16 0,-42 16,-16" fill="#5E9A74" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="0" cy="-44" r="5" fill="#F8D86A" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (kind === 'toto') {
    // Kaplumbağa Toto
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-34,34 A34,30 0 0,1 34,34 Z" fill="#639671" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="34" cy="22" r="16" fill="#9BC28F" stroke="${INK}" stroke-width="3"/>
      <circle cx="38" cy="19" r="3" fill="${INK}"/>
      <path d="M32,27 Q37,32 43,27" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="-26" y="34" width="12" height="14" rx="5" fill="#9BC28F" stroke="${INK}" stroke-width="2.6"/>
      <rect x="14" y="34" width="12" height="14" rx="5" fill="#9BC28F" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="24,6 34,-18 44,6" fill="#E6B64E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    </g>`;
  }
  // Umi — Hero bear wearing golden 100th jubilee crown
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="-30" cy="-34" r="16" fill="#C98A5B" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="30" cy="-34" r="16" fill="#C98A5B" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="-30" cy="-34" r="8" fill="#F2D7B6"/>
    <circle cx="30" cy="-34" r="8" fill="#F2D7B6"/>
    <ellipse cx="0" cy="48" rx="44" ry="46" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
    <ellipse cx="0" cy="54" rx="28" ry="30" fill="#F6E5CB" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="0" cy="-6" r="38" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
    <ellipse cx="0" cy="4" rx="18" ry="14" fill="#F6E5CB" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="-13" cy="-12" r="4" fill="${INK}"/>
    <circle cx="13" cy="-12" r="4" fill="${INK}"/>
    <circle cx="-23" cy="-2" r="6" fill="#F1A7A0" opacity="0.72"/>
    <circle cx="23" cy="-2" r="6" fill="#F1A7A0" opacity="0.72"/>
    <ellipse cx="0" cy="0" rx="5.5" ry="4" fill="${INK}"/>
    <path d="M-8,8 Q0,16 8,8" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Golden Crown -->
    <polygon points="-24,-40 -28,-66 -10,-52 0,-72 10,-52 28,-66 24,-40" fill="#F2C85B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Red Jubilee Scarf -->
    <path d="M-28,28 Q0,42 28,28 L24,42 Q0,54 -24,42 Z" fill="#D96B52" stroke="${INK}" stroke-width="2.6"/>
    <!-- Celebrating Raised Paws -->
    <ellipse cx="-48" cy="24" rx="12" ry="16" transform="rotate(-30 -48 24)" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
    <ellipse cx="48" cy="24" rx="12" ry="16" transform="rotate(30 48 24)" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
  </g>`;
}

function drawGoldenBell(cx, cy, accent, active, scale = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    ${active ? `<circle cx="0" cy="6" r="46" fill="#FCE79D" opacity="0.48"/>` : ''}
    <line x1="0" y1="-44" x2="0" y2="-22" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="0" cy="-22" r="7" fill="${accent}" stroke="${INK}" stroke-width="2.8"/>
    <path d="M-24,18 C-24,-10 -14,-20 0,-20 C14,-20 24,-10 24,18 L32,30 L-32,30 Z" fill="${active ? '#F6D162' : '#E9C358'}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="-26" y="14" width="52" height="9" rx="4" fill="${accent}" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="0" cy="36" r="8" fill="#C86D4A" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawConfettiStars(tick = 0) {
  const pts = [
    [150, 145, '#F2C85B'],
    [260, 110, '#E07A5F'],
    [410, 92, '#79AD83'],
    [870, 96, '#73AECF'],
    [1015, 118, '#F2C85B'],
    [1125, 152, '#E07A5F'],
    [220, 260, '#9A84C6'],
    [1060, 255, '#79AD83'],
    [340, 190, '#F6D884'],
    [940, 188, '#F6D884'],
  ];
  return pts
    .map(([x, y, col], i) => {
      const dx = (((i + tick) % 3) - 1) * 9;
      const dy = (((i * 2 + tick) % 3) - 1) * 7;
      const r = i % 2 === 0 ? 11 : 8;
      return `<g transform="translate(${x + dx},${y + dy})">
        <polygon points="0,${-r} ${(r * 0.35).toFixed(1)},${(-r * 0.35).toFixed(1)} ${r},0 ${(r * 0.35).toFixed(1)},${(r * 0.35).toFixed(1)} 0,${r} ${(-r * 0.35).toFixed(1)},${(r * 0.35).toFixed(1)} ${-r},0 ${(-r * 0.35).toFixed(1)},${(-r * 0.35).toFixed(1)}" fill="${col}" stroke="${INK}" stroke-width="1.6"/>
      </g>`;
    })
    .join('');
}

/**
 * @param {{
 *   memoryId?: string,
 *   litMemories?: string[],
 *   activeBellIdx?: number,
 *   bellTick?: number,
 *   bellsRungCount?: number,
 *   totalStars?: number,
 *   childName?: string,
 *   nightMode?: boolean
 * }} [opts]
 */
function renderCenturyJubileeStageSvg(opts = {}) {
  const mem = JUBILEE_MEMORIES_4.find((m) => m.id === opts.memoryId) || JUBILEE_MEMORIES_4[0];
  const litMemories = Array.isArray(opts.litMemories) ? opts.litMemories : ['art_colors'];
  const activeBellIdx = typeof opts.activeBellIdx === 'number' ? opts.activeBellIdx : -1;
  const bellTick = typeof opts.bellTick === 'number' ? opts.bellTick : 0;
  const bellsRungCount = typeof opts.bellsRungCount === 'number' ? opts.bellsRungCount : 0;
  const totalStars = typeof opts.totalStars === 'number' ? opts.totalStars : 100;
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const nightMode = Boolean(opts.nightMode);

  const skyFill = nightMode ? '#3D4D70' : '#FAF3E4';
  const hillFill = nightMode ? '#527367' : '#A9CB9E';
  const floorFill = nightMode ? '#C7AE8A' : '#EFE2CC';
  const archStroke = '#D9A234';

  const bellPositions = [
    { x: 425, y: 178 },
    { x: 565, y: 152 },
    { x: 715, y: 152 },
    { x: 855, y: 178 },
  ];

  const bellsMarkup = JUBILEE_MEMORIES_4.map((m, idx) => {
    const pos = bellPositions[idx];
    const isLit = litMemories.includes(m.id) || activeBellIdx === idx;
    return drawGoldenBell(pos.x, pos.y, m.accent, isLit, activeBellIdx === idx ? 1.08 : 0.96);
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="100. Paket ve 50. Oda Büyük Altın Şenlik Salonu">
    <defs>
      ${paperFilterDef('p100_stage_paper')}
    </defs>
    <g filter="url(#p100_stage_paper)">
      <!-- Backdrop Sky -->
      <rect width="1280" height="720" fill="${skyFill}"/>

      <!-- Soft Warm Halo -->
      <circle cx="640" cy="330" r="320" fill="${nightMode ? '#566A91' : '#FFFDF7'}" opacity="0.65"/>

      <!-- Festive Bunting Garland -->
      <path d="M0,74 Q320,165 640,94 T1280,74" fill="none" stroke="${INK}" stroke-width="3.6"/>
      <polygon points="110,98 152,106 128,148" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="225,116 267,120 245,162" fill="#E6B64E" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="340,118 382,116 362,158" fill="#5E9A74" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="898,116 940,118 918,158" fill="#6B86B8" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="1013,120 1055,116 1035,162" fill="#E6B64E" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="1128,106 1170,98 1152,148" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>

      <!-- Confetti Stars -->
      ${drawConfettiStars(bellTick)}

      <!-- Meadow & Festival Stage Floor -->
      <path d="M0,535 Q320,480 640,520 T1280,508 L1280,720 L0,720 Z" fill="${hillFill}" stroke="${INK}" stroke-width="3.8"/>
      <rect x="130" y="555" width="1020" height="165" rx="34" fill="${floorFill}" stroke="${INK}" stroke-width="4.2"/>
      <rect x="180" y="578" width="920" height="18" rx="9" fill="#D9A234" stroke="${INK}" stroke-width="2.6"/>

      <!-- Grand 50-Room Golden Arch -->
      <path d="M275,555 L275,270 C275,86 1005,86 1005,270 L1005,555" fill="#FFFDF7" stroke="${INK}" stroke-width="4.6"/>
      <path d="M304,555 L304,274 C304,118 976,118 976,274 L976,555" fill="${mem.softBg}" stroke="${archStroke}" stroke-width="8"/>

      <!-- Top 100 / 50 Milestone Emblem Crest -->
      <circle cx="640" cy="110" r="64" fill="#F4CC5C" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="640" cy="110" r="50" fill="#FFFDF7" stroke="#D9A234" stroke-width="3"/>
      <text x="640" y="106" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="30" font-weight="800" fill="${INK}">100</text>
      <text x="640" y="132" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="14" font-weight="800" fill="#C86D4A">50 ODA</text>

      <!-- Four Tuned Jubilee Bells Hanging Inside Arch -->
      ${bellsMarkup}

      <!-- Active Memory Banner Plaque -->
      <rect x="405" y="246" width="470" height="92" rx="22" fill="#FFFDF7" stroke="${INK}" stroke-width="3.6"/>
      <rect x="419" y="260" width="14" height="64" rx="7" fill="${mem.accent}"/>
      <text x="450" y="287" font-family="'Fredoka','Nunito',sans-serif" font-size="24" font-weight="700" fill="${INK}">${escapeXml(mem.titleTr)}</text>
      <text x="450" y="317" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#6B5B51">${escapeXml(mem.roomsNoteTr)}</text>

      <!-- Warm Lantern Posts Left & Right -->
      <g transform="translate(185,405)">
        <rect x="-8" y="25" width="16" height="130" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="-6" r="44" fill="#FCE79D" opacity="0.45"/>
        <rect x="-24" y="-34" width="48" height="58" rx="16" fill="#F8D86A" stroke="${INK}" stroke-width="3.4"/>
        <path d="M-28,-32 L0,-54 L28,-32 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      </g>
      <g transform="translate(1095,405)">
        <rect x="-8" y="25" width="16" height="130" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="-6" r="44" fill="#FCE79D" opacity="0.45"/>
        <rect x="-24" y="-34" width="48" height="58" rx="16" fill="#F8D86A" stroke="${INK}" stroke-width="3.4"/>
        <path d="M-28,-32 L0,-54 L28,-32 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      </g>

      <!-- Celebrating Cast: Pipo, Lulu, Umi (Center), Toto -->
      ${drawJubileeFriend('pipo', 410, 502, 1.05)}
      ${drawJubileeFriend('lulu', 515, 492, 1.02)}
      ${drawJubileeFriend('bobo', 640, 478, 1.05)}
      ${drawJubileeFriend('toto', 810, 512, 1.08)}

      <!-- Bottom Ribbon Plaque -->
      <rect x="330" y="614" width="620" height="66" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.4"/>
      <text x="640" y="646" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="${INK}">${childName} · 100 Paket · 50 Oda Altın Şenliği</text>
      <text x="640" y="670" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${totalStars} Yıldız · ${litMemories.length}/4 Anı Işığı · ${bellsRungCount} Şenlik Zili</text>
    </g>
  </svg>`;
}

function renderJubileeSceneSvg(sceneId) {
  if (sceneId === 'starlight_fifty_arch') {
    return renderCenturyJubileeStageSvg({
      memoryId: 'care_routines',
      litMemories: ['art_colors', 'nature_science', 'story_language', 'care_routines'],
      activeBellIdx: 3,
      bellTick: 2,
      bellsRungCount: 4,
      totalStars: 100,
      childName: 'Umi ve Dostları',
      nightMode: true,
    });
  }
  return renderCenturyJubileeStageSvg({
    memoryId: 'art_colors',
    litMemories: ['art_colors', 'nature_science'],
    activeBellIdx: 0,
    bellTick: 1,
    bellsRungCount: 2,
    totalStars: 100,
    childName: 'Minik Kâşif',
    nightMode: false,
  });
}

function renderCenturyMedallionCardSvg(medallionId) {
  const m = CENTURY_MEDALLIONS_4.find((x) => x.id === medallionId) || CENTURY_MEDALLIONS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(m.titleTr)}">
    <defs>${paperFilterDef(`p100_med_${m.id}_paper`)}</defs>
    <g filter="url(#p100_med_${m.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <path d="M82,138 L66,196 L110,178 L154,196 L138,138 Z" fill="${m.ribbon}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="110" cy="96" r="62" fill="#F4CC5C" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="110" cy="96" r="48" fill="#FFFDF7" stroke="${m.accent}" stroke-width="4"/>
      <text x="110" y="109" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="${m.badgeText.length > 3 ? 28 : 38}" font-weight="800" fill="${INK}">${escapeXml(m.badgeText)}</text>
    </g>
  </svg>`;
}

function renderJubileeMemoryBellCardSvg(memoryId) {
  const m = JUBILEE_MEMORIES_4.find((x) => x.id === memoryId) || JUBILEE_MEMORIES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(m.titleTr)}">
    <defs>${paperFilterDef(`p100_bell_${m.id}_paper`)}</defs>
    <g filter="url(#p100_bell_${m.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="${m.softBg}" stroke="${INK}" stroke-width="3.6"/>
      ${drawGoldenBell(110, 100, m.accent, true, 1.38)}
      <text x="110" y="188" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${escapeXml(m.titleTr)}</text>
    </g>
  </svg>`;
}

/**
 * @param {{
 *   childName?: string,
 *   totalStars?: number,
 *   litMemories?: string[],
 *   bellsRungCount?: number
 * }} [opts]
 */
function buildCenturyGoldDiplomaSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const totalStars = typeof opts.totalStars === 'number' ? opts.totalStars : 100;
  const litMemories = Array.isArray(opts.litMemories) && opts.litMemories.length > 0
    ? opts.litMemories
    : JUBILEE_MEMORIES_4.map((m) => m.id);
  const bellsRungCount = typeof opts.bellsRungCount === 'number' ? opts.bellsRungCount : 4;

  const memoryChips = JUBILEE_MEMORIES_4.map((m, i) => {
    const x = 135 + i * 240;
    const isLit = litMemories.includes(m.id);
    return `<g transform="translate(${x},575)">
      <rect x="0" y="0" width="210" height="68" rx="18" fill="${isLit ? m.softBg : '#F6F1E8'}" stroke="${isLit ? m.accent : '#CFC4B5'}" stroke-width="3"/>
      <circle cx="28" cy="34" r="11" fill="${isLit ? m.accent : '#D7CEC1'}" stroke="${INK}" stroke-width="2"/>
      <text x="50" y="39" font-family="'Fredoka','Nunito',sans-serif" font-size="16" font-weight="700" fill="${INK}">${escapeXml(m.titleTr)}</text>
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-label="100 Paket 50 Oda Büyük Altın Başarı Diploması">
    <defs>${paperFilterDef('p100_diploma_paper')}</defs>
    <g filter="url(#p100_diploma_paper)">
      <!-- Parchment Base -->
      <rect width="1200" height="850" fill="#FAF4E6"/>
      <rect x="30" y="30" width="1140" height="790" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
      <rect x="52" y="52" width="1096" height="746" rx="24" fill="none" stroke="#D9A234" stroke-width="4" stroke-dasharray="14 10"/>

      <!-- Corner Golden Stars -->
      <circle cx="96" cy="96" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="1104" cy="96" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="96" cy="754" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="1104" cy="754" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>

      <!-- Top Header -->
      <text x="600" y="114" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#8C745B">BOYA · DUY · SÖYLE · 100. PAKET ÖZEL DÖNÜM NOKTASI</text>
      <text x="600" y="176" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="44" font-weight="800" fill="${INK}">100 Paket · 50 Oda Büyük Altın Başarı Diploması</text>

      <!-- Center Golden Seal & Umi Illustration -->
      <g transform="translate(210,338)">
        ${drawJubileeFriend('bobo', 0, 0, 0.95)}
      </g>

      <g transform="translate(990,320)">
        <path d="M-32,58 L-48,136 L0,114 L48,136 L32,58 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="82" fill="#F4CC5C" stroke="${INK}" stroke-width="4.4"/>
        <circle cx="0" cy="0" r="65" fill="#FFFDF7" stroke="#D9A234" stroke-width="3.2"/>
        <text x="0" y="-8" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="36" font-weight="800" fill="${INK}">100 / 50</text>
        <text x="0" y="24" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="800" fill="#C86D4A">1.211 SVG</text>
        <text x="0" y="44" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="13" font-weight="700" fill="#6A5B50">ALTIN MÜHÜR</text>
      </g>

      <!-- Child Name Highlight -->
      <text x="600" y="264" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="22" font-weight="700" fill="#6A5B50">Bu Büyük Altın Şenlik Diploması gururla takdim edilir:</text>
      <rect x="330" y="286" width="540" height="92" rx="24" fill="#FAF2E0" stroke="${INK}" stroke-width="3.8"/>
      <text x="600" y="348" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="50" font-weight="800" fill="#C86D4A">${childName}</text>

      <!-- Stats Strip -->
      <rect x="275" y="410" width="650" height="114" rx="24" fill="#F8F2E6" stroke="#DFD2BE" stroke-width="3"/>
      <text x="395" y="458" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">${totalStars} ★</text>
      <text x="395" y="494" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#6B5B51">Toplam Yıldız</text>
      <text x="600" y="458" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">50 / 50</text>
      <text x="600" y="494" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#6B5B51">Canlı Keşif Odası</text>
      <text x="805" y="458" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">${bellsRungCount}</text>
      <text x="805" y="494" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#6B5B51">Şenlik Zili</text>

      <!-- Four Lit 50-Room Memory Themes -->
      <text x="600" y="556" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#7D6B5D">50 ODA ANI TEMALARI</text>
      ${memoryChips}

      <!-- Warm Footer Affirmation -->
      <text x="600" y="716" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="24" font-weight="700" fill="#5E9A74">Merakla boya, sevgiyle dinle, elli odalık masal dünyasında özgürce keşfet!</text>
      <text x="600" y="756" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#8C745B">100 Paket · 1.211 Resimli Kitap SVG · 50 Canlı Oda · Umi, Pipo, Lulu &amp; Toto</text>
    </g>
  </svg>`;
}

function playJubileeBellCue(bellIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const mem = JUBILEE_MEMORIES_4[bellIdx % JUBILEE_MEMORIES_4.length] || JUBILEE_MEMORIES_4[0];
    const base = mem.freq;
    const now = ctx.currentTime;
    [base, base * 1.5, base * 2].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0.001, now + i * 0.04);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.11 : 0.055, now + i * 0.04 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.58);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // WebAudio unavailable
  }
}

function playGrandJubileeFanfare(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.1;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (i === notes.length - 1 ? 0.6 : 0.3));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // WebAudio unavailable
  }
}

/* speakJubileeMemoryLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllCenturyJubileeSvgs() {
  const items = [];
  for (const s of JUBILEE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderJubileeSceneSvg(s.id),
    });
  }
  for (const m of CENTURY_MEDALLIONS_4) {
    items.push({
      filename: `medallion_${m.id}.svg`,
      category: 'century_medallion',
      label: m.titleTr,
      svg: renderCenturyMedallionCardSvg(m.id),
    });
  }
  for (const mem of JUBILEE_MEMORIES_4) {
    items.push({
      filename: `memory_bell_${mem.id}.svg`,
      category: 'jubilee_memory_bell',
      label: mem.titleTr,
      svg: renderJubileeMemoryBellCardSvg(mem.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK100={JUBILEE_SCENES_2,CENTURY_MEDALLIONS_4,JUBILEE_MEMORIES_4,renderCenturyJubileeStageSvg,renderJubileeSceneSvg,renderCenturyMedallionCardSvg,renderJubileeMemoryBellCardSvg,buildCenturyGoldDiplomaSvg,playJubileeBellCue,playGrandJubileeFanfare,exportAllCenturyJubileeSvgs};

})();
// ---- 101-agac-evi-salincagi-ve-kus-bakisi-v2 (treehouse-swing-garden-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 101 — Ağaç Evi Salıncağı & Kuş Bakışı Bahçe UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 treehouse scenes,
// 4 swing styles, 4 treetop nature sights, 3 swing heights, WebAudio breeze chimes & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const SWING_SCENES_2 = [
  {
    id: 'sunny_oak_treehouse',
    titleTr: 'Güneşli Meşe Ağaç Evi Salıncağı',
    titleEn: 'Sunny Oak Treehouse Swing',
    subtitleTr: 'Salıncağını seç, rüzgârla yüksel ve yüksek dallardaki dostlara el salla!',
  },
  {
    id: 'golden_leaf_afternoon',
    titleTr: 'Altın Yapraklı İkindi Salıncağı',
    titleEn: 'Golden Leaf Afternoon Swing',
    subtitleTr: 'Sıcak ikindi güneşinde yaprakların arasından bahçeye kuş bakışı bak!',
  },
];

const SWING_STYLES_4 = [
  {
    id: 'wood_rope',
    nameTr: 'Ahşap İp Salıncak',
    nameEn: 'Wooden Rope Swing',
    color: '#C98A5B',
    accent: '#E6B64E',
    lineTr: 'Ahşap salıncakla meşe dallarının altında süzülmek ne kadar keyifli!',
    lineEn: 'Gliding under the oak branches on the wooden rope swing feels wonderful!',
  },
  {
    id: 'daisy_wicker',
    nameTr: 'Papatyalı Hasır Koltuk',
    nameEn: 'Daisy Wicker Seat',
    color: '#E9CFA0',
    accent: '#5E9A74',
    lineTr: 'Papatyalı hasır koltuk yumuşacık esintiyle kuşlara kadar çıkıyor!',
    lineEn: 'The daisy wicker seat rises on a gentle breeze right up to the birds!',
  },
  {
    id: 'rainbow_hammock',
    nameTr: 'Gökkuşağı Hamak',
    nameEn: 'Rainbow Hammock',
    color: '#D96B52',
    accent: '#6FA6CE',
    lineTr: 'Renkli gökkuşağı hamak yaprakların arasında usulca sallanıyor!',
    lineEn: 'The pastel rainbow hammock sways gently among the green leaves!',
  },
  {
    id: 'star_tire',
    nameTr: 'Yıldızlı Tekerlek',
    nameEn: 'Starry Garden Swing',
    color: '#6B86B8',
    accent: '#F2C85B',
    lineTr: 'Yıldızlı bahçe salıncağıyla bulutlara doğru neşeyle yükseliyoruz!',
    lineEn: 'Up toward the cotton clouds we soar on the starry garden swing!',
  },
];

const TREE_SIGHTS_4 = [
  {
    id: 'squirrel_nest',
    nameTr: 'Sincap Yuvası',
    nameEn: 'Squirrel Nest',
    color: '#C87E4F',
    noteTr: 'Pofuduk kuyruklu sincap sana fındık sallıyor!',
    noteEn: 'A fluffy little squirrel waves a hazelnut at you!',
  },
  {
    id: 'kite_cloud',
    nameTr: 'Uçurtma Bulutu',
    nameEn: 'Kite Cloud',
    color: '#73AECF',
    noteTr: 'Pamuk bulutların yanında rengârenk bir uçurtma süzülüyor!',
    noteEn: 'A colorful kite drifts right beside the fluffy clouds!',
  },
  {
    id: 'robin_branch',
    nameTr: 'Kızılgerdan Dalı',
    nameEn: 'Robin Branch',
    color: '#D96B52',
    noteTr: 'Minik kızılgerdan yüksek daldan neşeli bir şarkı söylüyor!',
    noteEn: 'A tiny robin sings a cheerful melody from the high branch!',
  },
  {
    id: 'apple_basket',
    nameTr: 'Elma Sepeti',
    nameEn: 'Apple Basket',
    color: '#5E9A74',
    noteTr: 'Ağaç evinin sepetinde mis kokulu kırmızı elmalar var!',
    noteEn: 'Sweet red apples wait inside the cozy treehouse basket!',
  },
];

const SWING_HEIGHTS_3 = [
  { level: 1, nameTr: 'Yumuşak Esinti', nameEn: 'Gentle Breeze', angle: -8, liftY: 0 },
  { level: 2, nameTr: 'Yapraklara Kadar', nameEn: 'Up to the Leaves', angle: -20, liftY: -26 },
  { level: 3, nameTr: 'Bulutlara Doğru', nameEn: 'Toward the Clouds', angle: -32, liftY: -54 },
];

function drawSwingSeat(styleId, cx, cy, scale = 1) {
  const st = SWING_STYLES_4.find((x) => x.id === styleId) || SWING_STYLES_4[0];
  if (styleId === 'daisy_wicker') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-46,-26 C-46,32 46,32 46,-26 Z" fill="${st.color}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="-26" y1="-24" x2="-18" y2="16" stroke="${INK}" stroke-width="2.2"/>
      <line x1="0" y1="-24" x2="0" y2="20" stroke="${INK}" stroke-width="2.2"/>
      <line x1="26" y1="-24" x2="18" y2="16" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="-32" cy="-22" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="-32" cy="-22" r="4" fill="#F2C85B"/>
      <circle cx="32" cy="-22" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="32" cy="-22" r="4" fill="#F2C85B"/>
    </g>`;
  }
  if (styleId === 'rainbow_hammock') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-58,-18 Q0,44 58,-18 L48,8 Q0,48 -48,8 Z" fill="#D96B52" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M-48,-8 Q0,34 48,-8" fill="none" stroke="#F2C85B" stroke-width="9" stroke-linecap="round"/>
      <path d="M-40,2 Q0,36 40,2" fill="none" stroke="#6FA6CE" stroke-width="8" stroke-linecap="round"/>
    </g>`;
  }
  if (styleId === 'star_tire') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="0" r="38" fill="${st.color}" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="0" cy="0" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3"/>
      <polygon points="0,-32 4,-24 12,-24 6,-19 8,-11 0,-16 -8,-11 -6,-19 -12,-24 -4,-24" fill="${st.accent}" stroke="${INK}" stroke-width="1.6"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-52" y="-12" width="104" height="24" rx="10" fill="${st.color}" stroke="${INK}" stroke-width="3.6"/>
    <circle cx="-36" cy="0" r="5" fill="${st.accent}" stroke="${INK}" stroke-width="2"/>
    <circle cx="36" cy="0" r="5" fill="${st.accent}" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

function drawTreeSight(sightId, cx, cy, scale = 1) {
  if (sightId === 'kite_cloud') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="-26" cy="14" r="24" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <circle cx="8" cy="4" r="30" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <circle cx="36" cy="16" r="22" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <polygon points="10,-52 34,-26 10,0 -14,-26" fill="#E07A5F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M10,0 Q26,24 44,32" fill="none" stroke="${INK}" stroke-width="2.6"/>
    </g>`;
  }
  if (sightId === 'robin_branch') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-56,28 Q0,18 58,24" fill="none" stroke="#8C5D3C" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="28" ry="22" fill="#7D6252" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="8" cy="6" rx="16" ry="14" fill="#D96B52"/>
      <circle cx="14" cy="-6" r="3.4" fill="${INK}"/>
      <polygon points="26,-4 38,0 26,4" fill="#E6B64E" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (sightId === 'apple_basket') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="-18" cy="-14" r="16" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="16" cy="-14" r="16" fill="#E07A5F" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="-24" r="16" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>
      <path d="M-40,-8 L40,-8 L30,36 L-30,36 Z" fill="#D9A76A" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M-32,-8 A32,32 0 0,1 32,-8" fill="none" stroke="${INK}" stroke-width="3.4"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <ellipse cx="0" cy="24" rx="44" ry="18" fill="#B68352" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="-6" cy="-4" r="20" fill="#C87E4F" stroke="${INK}" stroke-width="3.2"/>
    <path d="M-24,14 C-48,-8 -40,-38 -18,-26" fill="#C87E4F" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="2" cy="-8" r="3.2" fill="${INK}"/>
    <circle cx="18" cy="6" r="9" fill="#9E6A45" stroke="${INK}" stroke-width="2.4"/>
  </g>`;
}

/**
 * @param {{ styleId?: string, heightLevel?: number, sightId?: string, pushedCount?: number, afternoon?: boolean }} [opts]
 */
function renderTreehouseSwingStageSvg(opts = {}) {
  const style = SWING_STYLES_4.find((s) => s.id === opts.styleId) || SWING_STYLES_4[0];
  const height = SWING_HEIGHTS_3.find((h) => h.level === opts.heightLevel) || SWING_HEIGHTS_3[0];
  const sight = TREE_SIGHTS_4.find((s) => s.id === opts.sightId) || TREE_SIGHTS_4[0];
  const pushedCount = typeof opts.pushedCount === 'number' ? opts.pushedCount : 0;
  const afternoon = Boolean(opts.afternoon);

  const skyFill = afternoon ? '#FBEAD1' : '#DDF0FA';
  const sunColor = afternoon ? '#F2B85B' : '#F8DA70';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Ağaç Evi Salıncağı Sahnesi">
    <defs>${paperFilterDef('p101_stage_paper')}</defs>
    <g filter="url(#p101_stage_paper)">
      <rect width="1280" height="720" fill="${skyFill}"/>
      <circle cx="1070" cy="126" r="64" fill="${sunColor}" stroke="${INK}" stroke-width="3.6"/>

      <!-- Soft Rolling Garden Hills -->
      <path d="M0,560 Q320,490 640,545 T1280,520 L1280,720 L0,720 Z" fill="#A9CB9E" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,620 Q420,575 840,620 T1280,600 L1280,720 L0,720 Z" fill="#8BB883" stroke="${INK}" stroke-width="3.4"/>

      <!-- Great Oak Trunk & High Branch -->
      <path d="M125,720 L155,210 L275,210 L310,720 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2"/>
      <path d="M235,235 Q540,170 860,215 L855,255 Q540,215 245,280 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>

      <!-- Cozy Wooden Treehouse -->
      <g transform="translate(215,180)">
        <rect x="-86" y="-42" width="172" height="114" rx="14" fill="#C98A5B" stroke="${INK}" stroke-width="4"/>
        <polygon points="-108,-38 0,-116 108,-38" fill="#D96B52" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="0" cy="12" r="28" fill="#FCE283" stroke="${INK}" stroke-width="3.4"/>
        <line x1="-28" y1="12" x2="28" y2="12" stroke="${INK}" stroke-width="2.6"/>
        <line x1="0" y1="-16" x2="0" y2="40" stroke="${INK}" stroke-width="2.6"/>
      </g>

      <!-- Leafy Oak Canopy -->
      <circle cx="155" cy="95" r="88" fill="#6D9F71" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="325" cy="84" r="96" fill="#5E9A74" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="495" cy="98" r="84" fill="#7AB083" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="670" cy="112" r="78" fill="#6D9F71" stroke="${INK}" stroke-width="3.8"/>

      <!-- Pivoting Swing Assembly with Umi -->
      <g transform="rotate(${height.angle} 615 228)">
        <line x1="572" y1="228" x2="572" y2="${478 + height.liftY}" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
        <line x1="658" y1="228" x2="658" y2="${478 + height.liftY}" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>

        <!-- Smiling Umi Riding the Swing -->
        <g transform="translate(615,${425 + height.liftY})">
          <circle cx="-22" cy="-32" r="12" fill="#C98A5B" stroke="${INK}" stroke-width="3"/>
          <circle cx="22" cy="-32" r="12" fill="#C98A5B" stroke="${INK}" stroke-width="3"/>
          <ellipse cx="0" cy="24" rx="28" ry="30" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
          <circle cx="0" cy="-12" r="28" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
          <ellipse cx="0" cy="-5" rx="13" ry="10" fill="#F6E5CB"/>
          <circle cx="-9" cy="-16" r="3.4" fill="${INK}"/>
          <circle cx="9" cy="-16" r="3.4" fill="${INK}"/>
          <circle cx="0" cy="-8" r="3.8" fill="${INK}"/>
          <path d="M-7,0 Q0,7 7,0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M-24,14 L-42,6" stroke="#C98A5B" stroke-width="11" stroke-linecap="round"/>
          <path d="M24,14 L42,6" stroke="#C98A5B" stroke-width="11" stroke-linecap="round"/>
        </g>

        ${drawSwingSeat(style.id, 615, 480 + height.liftY, 1.08)}
      </g>

      <!-- Treetop Nature Sight Card Floating on Right -->
      <g transform="translate(960,315)">
        <circle cx="0" cy="0" r="112" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        ${drawTreeSight(sight.id, 0, -6, 1.15)}
        <rect x="-108" y="88" width="216" height="44" rx="14" fill="#FAF2E0" stroke="${INK}" stroke-width="3"/>
        <text x="0" y="116" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${escapeXml(sight.nameTr)}</text>
      </g>

      <!-- Info Plaque -->
      <g transform="translate(46,590)">
        <rect x="0" y="0" width="380" height="86" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${escapeXml(style.nameTr)}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${escapeXml(height.nameTr)} · Sallama ${pushedCount}</text>
      </g>
    </g>
  </svg>`;
}

function renderSwingSceneSvg(sceneId) {
  if (sceneId === 'golden_leaf_afternoon') {
    return renderTreehouseSwingStageSvg({
      styleId: 'rainbow_hammock',
      heightLevel: 3,
      sightId: 'kite_cloud',
      pushedCount: 3,
      afternoon: true,
    });
  }
  return renderTreehouseSwingStageSvg({
    styleId: 'wood_rope',
    heightLevel: 2,
    sightId: 'squirrel_nest',
    pushedCount: 1,
    afternoon: false,
  });
}

function renderSwingStyleCardSvg(styleId) {
  const st = SWING_STYLES_4.find((x) => x.id === styleId) || SWING_STYLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(st.nameTr)}">
    <defs>${paperFilterDef(`p101_st_${st.id}_paper`)}</defs>
    <g filter="url(#p101_st_${st.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <line x1="74" y1="22" x2="74" y2="124" stroke="${INK}" stroke-width="3.6"/>
      <line x1="146" y1="22" x2="146" y2="124" stroke="${INK}" stroke-width="3.6"/>
      ${drawSwingSeat(st.id, 110, 132, 1.15)}
    </g>
  </svg>`;
}

function renderTreeSightCardSvg(sightId) {
  const sg = TREE_SIGHTS_4.find((x) => x.id === sightId) || TREE_SIGHTS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(sg.nameTr)}">
    <defs>${paperFilterDef(`p101_sg_${sg.id}_paper`)}</defs>
    <g filter="url(#p101_sg_${sg.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#E9F3EC" stroke="${INK}" stroke-width="3.6"/>
      ${drawTreeSight(sg.id, 110, 112, 1.2)}
    </g>
  </svg>`;
}

function playSwingBreezeCue(heightLevel = 1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const base = heightLevel === 3 ? 587.33 : heightLevel === 2 ? 523.25 : 440;
    [base, base * 1.25, base * 1.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // WebAudio unavailable
  }
}

/* speakTreehouseSwingLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllTreehouseSwingSvgs() {
  const items = [];
  for (const s of SWING_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderSwingSceneSvg(s.id),
    });
  }
  for (const st of SWING_STYLES_4) {
    items.push({
      filename: `swing_${st.id}.svg`,
      category: 'swing_style',
      label: st.nameTr,
      svg: renderSwingStyleCardSvg(st.id),
    });
  }
  for (const sg of TREE_SIGHTS_4) {
    items.push({
      filename: `sight_${sg.id}.svg`,
      category: 'treetop_sight',
      label: sg.nameTr,
      svg: renderTreeSightCardSvg(sg.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK101={SWING_SCENES_2,SWING_STYLES_4,TREE_SIGHTS_4,SWING_HEIGHTS_3,renderTreehouseSwingStageSvg,renderSwingSceneSvg,renderSwingStyleCardSvg,renderTreeSightCardSvg,playSwingBreezeCue,exportAllTreehouseSwingSvgs};

})();
// ---- 102-sabun-baloncugu-bahcesi-ve-cubuklar-v2 (soap-bubble-garden-wands-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 102 — Sabun Baloncuğu Bahçesi & Gökkuşağı Çubuğu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 bubble garden scenes,
// 4 bubble wand shapes, 4 iridescent pastel bubble tints, WebAudio bubble pops & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const BUBBLE_SCENES_2 = [
  {
    id: 'daisy_bubble_lawn',
    titleTr: 'Güneşli Papatya Baloncuk Bahçesi',
    titleEn: 'Sunny Daisy Bubble Garden',
    subtitleTr: 'Baloncuk çubuğunu seç, üfle ve gökyüzünde süzülen baloncukları pıt diye patlat!',
  },
  {
    id: 'pastel_twilight_bubbles',
    titleTr: 'Pastel Akşamüstü Baloncuk Çayırı',
    titleEn: 'Pastel Twilight Bubble Lawn',
    subtitleTr: 'Gökkuşağı parıltılı sabun baloncukları bahçede sessizce dans ediyor!',
  },
];

const BUBBLE_WANDS_4 = [
  {
    id: 'star_wand',
    nameTr: 'Yıldız Çubuğu',
    nameEn: 'Star Wand',
    handleColor: '#E6B64E',
    lineTr: 'Yıldız çubuğundan gökyüzüne parıldayan baloncuklar uçuyor!',
    lineEn: 'Sparkling soap bubbles float into the sky from the star wand!',
  },
  {
    id: 'heart_wand',
    nameTr: 'Kalp Çubuğu',
    nameEn: 'Heart Wand',
    handleColor: '#DC847C',
    lineTr: 'Sevgi dolu kalp çubuğu sıcacık pembe baloncuklar üflüyor!',
    lineEn: 'The sweet heart wand blows gentle rosy bubbles across the lawn!',
  },
  {
    id: 'flower_wand',
    nameTr: 'Çiçek Çubuğu',
    nameEn: 'Flower Wand',
    handleColor: '#79AD83',
    lineTr: 'Papatya çiçek çubuğundan bahar kokulu baloncuklar yükseliyor!',
    lineEn: 'Spring bubbles drift upward from the daisy flower wand!',
  },
  {
    id: 'giant_hoop',
    nameTr: 'Dev Halka',
    nameEn: 'Giant Hoop',
    handleColor: '#5E9EB8',
    lineTr: 'Dev halkadan kocaman, rengârenk gökkuşağı baloncukları çıktı!',
    lineEn: 'Huge rainbow bubbles float gently out of the giant hoop!',
  },
];

const BUBBLE_TINTS_4 = [
  { id: 'pearl_rainbow', nameTr: 'İnci Gökkuşağı', nameEn: 'Pearl Rainbow', fill: '#DDF1FA', rim: '#F2B8B5' },
  { id: 'lavender_mist', nameTr: 'Lavanta Esintisi', nameEn: 'Lavender Mist', fill: '#EAE2F8', rim: '#A58CD4' },
  { id: 'lemon_glow', nameTr: 'Limon Işıltısı', nameEn: 'Lemon Glow', fill: '#FDF6CC', rim: '#EAB84A' },
  { id: 'coral_shimmer', nameTr: 'Mercan Pırıltısı', nameEn: 'Coral Shimmer', fill: '#FCE7E2', rim: '#DC847C' },
];

function drawWand(wandId, cx, cy, scale = 1) {
  const w = BUBBLE_WANDS_4.find((x) => x.id === wandId) || BUBBLE_WANDS_4[0];
  let head = `<circle cx="0" cy="-26" r="34" fill="none" stroke="${w.handleColor}" stroke-width="11"/>
              <circle cx="0" cy="-26" r="34" fill="none" stroke="${INK}" stroke-width="3.2"/>`;
  if (wandId === 'star_wand') {
    head = `<polygon points="0,-64 11,-38 38,-36 17,-18 24,8 0,-7 -24,8 -17,-18 -38,-36 -11,-38" fill="#FFFDF8" stroke="${w.handleColor}" stroke-width="8" stroke-linejoin="round"/>
            <polygon points="0,-64 11,-38 38,-36 17,-18 24,8 0,-7 -24,8 -17,-18 -38,-36 -11,-38" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else if (wandId === 'heart_wand') {
    head = `<path d="M0,4 C-44,-22 -44,-60 -16,-60 C-4,-60 0,-46 0,-46 C0,-46 4,-60 16,-60 C44,-60 44,-22 0,4 Z" fill="#FFFDF8" stroke="${w.handleColor}" stroke-width="8" stroke-linejoin="round"/>
            <path d="M0,4 C-44,-22 -44,-60 -16,-60 C-4,-60 0,-46 0,-46 C0,-46 4,-60 16,-60 C44,-60 44,-22 0,4 Z" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  } else if (wandId === 'flower_wand') {
    head = `<circle cx="0" cy="-54" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="24" cy="-34" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="16" cy="-8" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="-16" cy="-8" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="-24" cy="-34" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="0" cy="-28" r="16" fill="${w.handleColor}" stroke="${INK}" stroke-width="2.8"/>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-7" y="4" width="14" height="68" rx="7" fill="${w.handleColor}" stroke="${INK}" stroke-width="3.2"/>
    ${head}
  </g>`;
}

function drawBubbleCluster(tintId, wandId, bubbleTick = 0, popped = false) {
  const tint = BUBBLE_TINTS_4.find((t) => t.id === tintId) || BUBBLE_TINTS_4[0];
  const spots = [
    [435, 310, 44],
    [545, 225, 62],
    [685, 265, 52],
    [790, 175, 74],
    [930, 240, 56],
    [1045, 165, 48],
    [615, 130, 40],
    [875, 350, 38],
  ];
  return spots
    .map(([x, y, r], i) => {
      const dx = (((i + bubbleTick) % 3) - 1) * 14;
      const dy = (((i * 2 + bubbleTick) % 3) - 1) * 12;
      const bx = x + dx;
      const by = y + dy;
      const br = wandId === 'giant_hoop' ? r * 1.15 : r;
      if (popped && i % 2 === 0) {
        return `<g transform="translate(${bx},${by})">
          <circle cx="0" cy="0" r="${(br * 0.65).toFixed(1)}" fill="none" stroke="${tint.rim}" stroke-width="3" stroke-dasharray="7 7"/>
          <circle cx="-16" cy="-14" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>
          <circle cx="18" cy="10" r="4" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>
        </g>`;
      }
      return `<g transform="translate(${bx},${by})">
        <circle cx="0" cy="0" r="${br.toFixed(1)}" fill="${tint.fill}" fill-opacity="0.72" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="0" cy="0" r="${(br - 5).toFixed(1)}" fill="none" stroke="${tint.rim}" stroke-width="3.2" opacity="0.8"/>
        <path d="M${(-br * 0.52).toFixed(1)},${(-br * 0.2).toFixed(1)} A${(br * 0.56).toFixed(1)},${(br * 0.56).toFixed(1)} 0 0,1 ${(-br * 0.1).toFixed(1)},${(-br * 0.56).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
      </g>`;
    })
    .join('');
}

/**
 * @param {{ wandId?: string, tintId?: string, bubbleTick?: number, popped?: boolean, blownCount?: number, twilight?: boolean }} [opts]
 */
function renderBubbleGardenStageSvg(opts = {}) {
  const wand = BUBBLE_WANDS_4.find((w) => w.id === opts.wandId) || BUBBLE_WANDS_4[0];
  const tint = BUBBLE_TINTS_4.find((t) => t.id === opts.tintId) || BUBBLE_TINTS_4[0];
  const bubbleTick = typeof opts.bubbleTick === 'number' ? opts.bubbleTick : 0;
  const popped = Boolean(opts.popped);
  const blownCount = typeof opts.blownCount === 'number' ? opts.blownCount : 0;
  const twilight = Boolean(opts.twilight);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sabun Baloncuğu Bahçesi Sahnesi">
    <defs>${paperFilterDef('p102_stage_paper')}</defs>
    <g filter="url(#p102_stage_paper)">
      <rect width="1280" height="720" fill="${twilight ? '#F5E4EC' : '#E3F3FB'}"/>

      <!-- Soft Garden Meadow & Daisies -->
      <path d="M0,520 Q340,468 680,515 T1280,492 L1280,720 L0,720 Z" fill="#A3C997" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,600 Q440,560 880,605 T1280,588 L1280,720 L0,720 Z" fill="#89B67F" stroke="${INK}" stroke-width="3.4"/>

      <!-- Meadow Daisies -->
      <g transform="translate(860,605)">
        <circle cx="0" cy="0" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="0" cy="0" r="6" fill="#F2C85B"/>
      </g>
      <g transform="translate(1030,575)">
        <circle cx="0" cy="0" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="0" cy="0" r="7" fill="#F2C85B"/>
      </g>
      <g transform="translate(1150,625)">
        <circle cx="0" cy="0" r="13" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="0" cy="0" r="5.5" fill="#F2C85B"/>
      </g>

      <!-- Umi Blowing Bubbles on Left -->
      <g transform="translate(215,495)">
        <circle cx="-26" cy="-58" r="14" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="26" cy="-58" r="14" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
        <ellipse cx="0" cy="24" rx="42" ry="48" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="30" rx="26" ry="30" fill="#F6E5CB"/>
        <circle cx="0" cy="-28" r="36" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="-18" rx="16" ry="12" fill="#F6E5CB"/>
        <circle cx="-11" cy="-34" r="3.8" fill="${INK}"/>
        <circle cx="11" cy="-34" r="3.8" fill="${INK}"/>
        <circle cx="0" cy="-22" r="4.5" fill="${INK}"/>
        <circle cx="8" cy="-12" r="4.5" fill="#DC847C" stroke="${INK}" stroke-width="2"/>
        <!-- Bubble Jar Beside Umi -->
        <rect x="-112" y="12" width="54" height="62" rx="14" fill="#5E9EB8" stroke="${INK}" stroke-width="3.2"/>
        <rect x="-104" y="28" width="38" height="24" rx="8" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
      </g>

      <!-- Active Bubble Wand Held by Umi -->
      ${drawWand(wand.id, 330, 445, 1.05)}

      <!-- Floating Iridescent Soap Bubbles -->
      ${drawBubbleCluster(tint.id, wand.id, bubbleTick, popped)}

      <!-- Info Plaque -->
      <g transform="translate(46,44)">
        <rect x="0" y="0" width="356" height="86" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${escapeXml(wand.nameTr)}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${escapeXml(tint.nameTr)} · Üfleme ${blownCount}</text>
      </g>
    </g>
  </svg>`;
}

function renderBubbleSceneSvg(sceneId) {
  if (sceneId === 'pastel_twilight_bubbles') {
    return renderBubbleGardenStageSvg({
      wandId: 'giant_hoop',
      tintId: 'lavender_mist',
      bubbleTick: 2,
      popped: false,
      blownCount: 4,
      twilight: true,
    });
  }
  return renderBubbleGardenStageSvg({
    wandId: 'star_wand',
    tintId: 'pearl_rainbow',
    bubbleTick: 1,
    popped: false,
    blownCount: 2,
    twilight: false,
  });
}

function renderBubbleWandCardSvg(wandId) {
  const w = BUBBLE_WANDS_4.find((x) => x.id === wandId) || BUBBLE_WANDS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(w.nameTr)}">
    <defs>${paperFilterDef(`p102_w_${w.id}_paper`)}</defs>
    <g filter="url(#p102_w_${w.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      ${drawWand(w.id, 110, 126, 1.15)}
    </g>
  </svg>`;
}

function renderBubbleTintCardSvg(tintId) {
  const t = BUBBLE_TINTS_4.find((x) => x.id === tintId) || BUBBLE_TINTS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(t.nameTr)}">
    <defs>${paperFilterDef(`p102_t_${t.id}_paper`)}</defs>
    <g filter="url(#p102_t_${t.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="96" cy="116" r="56" fill="${t.fill}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="96" cy="116" r="48" fill="none" stroke="${t.rim}" stroke-width="4.5"/>
      <circle cx="154" cy="70" r="24" fill="${t.fill}" stroke="${INK}" stroke-width="3"/>
      <path d="M68,94 A38,38 0 0,1 96,74" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function playBubblePopCue(isPop = false, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = isPop ? [680, 920] : [440, 554.37, 659.25, 880];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.065;
      osc.frequency.setValueAtTime(f, t);
      if (isPop) osc.frequency.exponentialRampToValueAtTime(f * 1.35, t + 0.08);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // WebAudio unavailable
  }
}

/* speakBubbleGardenLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllBubbleGardenSvgs() {
  const items = [];
  for (const s of BUBBLE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderBubbleSceneSvg(s.id),
    });
  }
  for (const w of BUBBLE_WANDS_4) {
    items.push({
      filename: `wand_${w.id}.svg`,
      category: 'bubble_wand',
      label: w.nameTr,
      svg: renderBubbleWandCardSvg(w.id),
    });
  }
  for (const t of BUBBLE_TINTS_4) {
    items.push({
      filename: `tint_${t.id}.svg`,
      category: 'bubble_tint',
      label: t.nameTr,
      svg: renderBubbleTintCardSvg(t.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK102={BUBBLE_SCENES_2,BUBBLE_WANDS_4,BUBBLE_TINTS_4,renderBubbleGardenStageSvg,renderBubbleSceneSvg,renderBubbleWandCardSvg,renderBubbleTintCardSvg,playBubblePopCue,exportAllBubbleGardenSvgs};

})();
// ---- 103-gece-yildiz-treni-ve-yatili-vagon-v2 (night-star-train-sleeper-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 103 — Gece Yıldız Treni & Yatılı Masal Vagonu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 starlight train scenes,
// 4 storybook sleeper cars, 4 calm night stations, WebAudio lullaby bell, TR/EN speech & downloadable 1200x800 Ticket (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const STAR_TRAIN_SCENES_2 = [
  {
    id: 'starlight_cloud_viaduct',
    titleTr: 'Yıldızlı Bulut Viyadüğü Treni',
    titleEn: 'Starlight Cloud Viaduct Train',
    subtitleTr: 'Masal vagonunu seç, sakin gece duraklarını gez ve Yıldız Treni biletini indir!',
  },
  {
    id: 'moonlit_dream_station',
    titleTr: 'Ay Işıklı Tatlı Rüyalar İstasyonu',
    titleEn: 'Moonlit Sweet Dreams Station',
    subtitleTr: 'Sıcak fenerler eşliğinde tatlı rüyalara doğru huzurlu bir yolculuk başlasın.',
  },
];

const TRAIN_CARS_4 = [
  {
    id: 'cozy_sleeper',
    nameTr: 'Yataklı Uyku Vagonu',
    nameEn: 'Cozy Sleeper Car',
    bodyColor: '#5B749E',
    roofColor: '#D9A234',
    lineTr: 'Yumuşacık yorganlı uyku vagonunda yıldızlar bize iyi geceler fısıldıyor.',
    lineEn: 'Inside the cozy sleeper car, soft stars whisper sweet dreams to us.',
  },
  {
    id: 'milk_book_car',
    nameTr: 'Sıcak Süt & Kitap Vagonu',
    nameEn: 'Warm Milk & Story Car',
    bodyColor: '#C97A57',
    roofColor: '#E6B64E',
    lineTr: 'Ilık sütümüz ve resimli masal kitabımızla huzurlu vagon yolculuğu başlıyor.',
    lineEn: 'With warm milk and a picture book, our gentle train ride glides along.',
  },
  {
    id: 'star_dome_car',
    nameTr: 'Cam Tavanlı Yıldız Vagonu',
    nameEn: 'Stargazer Dome Car',
    bodyColor: '#5E8A78',
    roofColor: '#A9CBE0',
    lineTr: 'Cam tavanın üstünden süzülen parıltılı takımyıldızlarını izliyoruz!',
    lineEn: 'Through the glass dome roof, we watch twinkling constellations drift by!',
  },
  {
    id: 'lullaby_music_car',
    nameTr: 'Müzikli Ninni Vagonu',
    nameEn: 'Lullaby Music Car',
    bodyColor: '#8A73A6',
    roofColor: '#F2C85B',
    lineTr: 'Ninni vagonundan yükselen sakin zil notaları bulutlara yayılıyor.',
    lineEn: 'Gentle lullaby chime notes float out from the music car into the clouds.',
  },
];

const NIGHT_STOPS_4 = [
  { id: 'crescent_hill', nameTr: 'Hilal Tepesi', nameEn: 'Crescent Hill', freq: 440, lantern: '#F8D86A' },
  { id: 'lantern_bridge', nameTr: 'Fener Köprüsü', nameEn: 'Lantern Bridge', freq: 493.88, lantern: '#F2B86B' },
  { id: 'cloud_pillow_valley', nameTr: 'Bulut Yastık Vadisi', nameEn: 'Cloud Pillow Valley', freq: 523.25, lantern: '#DCEAF7' },
  { id: 'sweet_dreams_station', nameTr: 'Tatlı Rüyalar İstasyonu', nameEn: 'Sweet Dreams Station', freq: 587.33, lantern: '#FCE283' },
];

function drawTrainCar(carId, cx, cy, scale = 1) {
  const c = TRAIN_CARS_4.find((x) => x.id === carId) || TRAIN_CARS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <!-- Roof -->
    ${
      carId === 'star_dome_car'
        ? `<path d="M-86,-42 C-72,-84 72,-84 86,-42 Z" fill="${c.roofColor}" stroke="${INK}" stroke-width="3.6"/>`
        : `<rect x="-98" y="-58" width="196" height="22" rx="11" fill="${c.roofColor}" stroke="${INK}" stroke-width="3.6"/>`
    }
    <!-- Car Body -->
    <rect x="-92" y="-42" width="184" height="86" rx="16" fill="${c.bodyColor}" stroke="${INK}" stroke-width="3.8"/>
    <!-- Warm Lit Windows -->
    <rect x="-72" y="-22" width="42" height="36" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
    <rect x="-21" y="-22" width="42" height="36" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
    <rect x="30" y="-22" width="42" height="36" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
    <!-- Decorative Gold Stripe -->
    <rect x="-90" y="24" width="180" height="10" fill="#F2C85B" stroke="${INK}" stroke-width="2"/>
    <!-- Wheels -->
    <circle cx="-54" cy="52" r="18" fill="#5A4A42" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="-54" cy="52" r="7" fill="#F2C85B"/>
    <circle cx="54" cy="52" r="18" fill="#5A4A42" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="54" cy="52" r="7" fill="#F2C85B"/>
  </g>`;
}

function drawStopLantern(stopId, cx, cy, scale = 1) {
  const st = NIGHT_STOPS_4.find((x) => x.id === stopId) || NIGHT_STOPS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="0" cy="-28" r="46" fill="${st.lantern}" opacity="0.32"/>
    <rect x="-6" y="4" width="12" height="72" rx="5" fill="#7D5A44" stroke="${INK}" stroke-width="3"/>
    <rect x="-24" y="-56" width="48" height="60" rx="16" fill="${st.lantern}" stroke="${INK}" stroke-width="3.4"/>
    <polygon points="-28,-54 0,-78 28,-54" fill="#C86D4A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

/**
 * @param {{ carId?: string, stopId?: string, visitedCount?: number, trainTick?: number }} [opts]
 */
function renderNightStarTrainStageSvg(opts = {}) {
  const car = TRAIN_CARS_4.find((c) => c.id === opts.carId) || TRAIN_CARS_4[0];
  const stop = NIGHT_STOPS_4.find((s) => s.id === opts.stopId) || NIGHT_STOPS_4[0];
  const visitedCount = typeof opts.visitedCount === 'number' ? opts.visitedCount : 1;
  const trainTick = typeof opts.trainTick === 'number' ? opts.trainTick : 0;
  const shiftX = ((trainTick % 3) - 1) * 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Gece Yıldız Treni Sahnesi">
    <defs>${paperFilterDef('p103_stage_paper')}</defs>
    <g filter="url(#p103_stage_paper)">
      <!-- Calm Indigo Starlight Sky -->
      <rect width="1280" height="720" fill="#3B4B72"/>

      <!-- Crescent Moon & Twinkling Stars -->
      <path d="M1070,96 A58,58 0 1,0 1120,188 A44,44 0 1,1 1070,96 Z" fill="#FCE591" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="195" cy="110" r="6" fill="#FCE591"/>
      <circle cx="385" cy="86" r="5" fill="#FFFDF8"/>
      <circle cx="620" cy="118" r="7" fill="#FCE591"/>
      <circle cx="835" cy="92" r="5" fill="#FFFDF8"/>
      <circle cx="940" cy="175" r="6" fill="#FCE591"/>
      <circle cx="290" cy="215" r="5" fill="#FFFDF8"/>

      <!-- Soft Cloud Pillows Below Viaduct -->
      <circle cx="180" cy="595" r="90" fill="#DCE6F2" opacity="0.88"/>
      <circle cx="360" cy="610" r="100" fill="#EAEFF7" opacity="0.9"/>
      <circle cx="640" cy="620" r="115" fill="#DCE6F2" opacity="0.88"/>
      <circle cx="920" cy="605" r="102" fill="#EAEFF7" opacity="0.9"/>
      <circle cx="1120" cy="595" r="95" fill="#DCE6F2" opacity="0.88"/>

      <!-- Arched Stone Cloud Viaduct -->
      <rect x="0" y="480" width="1280" height="28" fill="#B59B7D" stroke="${INK}" stroke-width="3.6"/>
      <path d="M0,508 L1280,508 L1280,720 L1140,720 L1140,610 A80,80 0 0,0 980,610 L980,720 L820,720 L820,610 A80,80 0 0,0 660,610 L660,720 L500,720 L500,610 A80,80 0 0,0 340,610 L340,720 L180,720 L180,610 A80,80 0 0,0 20,610 L20,720 L0,720 Z" fill="#9E846B" stroke="${INK}" stroke-width="3.6"/>

      <!-- Station Lantern on Right -->
      ${drawStopLantern(stop.id, 1110, 405, 1.15)}

      <!-- Starlight Train: Locomotive + Active Story Car -->
      <g transform="translate(${shiftX},0)">
        <!-- Puffing Star Steam Clouds -->
        <circle cx="810" cy="245" r="24" fill="#FFFDF8" opacity="0.72"/>
        <circle cx="760" cy="210" r="32" fill="#FFFDF8" opacity="0.58"/>
        <circle cx="695" cy="185" r="22" fill="#FCE591" opacity="0.52"/>

        <!-- Connecting Coupling -->
        <rect x="575" y="420" width="54" height="12" rx="5" fill="#D9A234" stroke="${INK}" stroke-width="2.6"/>

        <!-- Active Passenger Car -->
        ${drawTrainCar(car.id, 470, 412, 1.05)}

        <!-- Cozy Golden Star Locomotive -->
        <g transform="translate(745,412)">
          <rect x="-112" y="-36" width="150" height="80" rx="18" fill="#465E8A" stroke="${INK}" stroke-width="3.8"/>
          <rect x="-118" y="-82" width="84" height="126" rx="14" fill="#C86D4A" stroke="${INK}" stroke-width="3.8"/>
          <rect x="-126" y="-96" width="100" height="18" rx="9" fill="#E6B64E" stroke="${INK}" stroke-width="3.4"/>
          <rect x="-100" y="-62" width="48" height="38" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
          <!-- Smokestack -->
          <rect x="44" y="-84" width="28" height="54" rx="8" fill="#D9A234" stroke="${INK}" stroke-width="3.4"/>
          <!-- Warm Front Headlight -->
          <circle cx="52" cy="4" r="16" fill="#FCE591" stroke="${INK}" stroke-width="3"/>
          <polygon points="68,-6 205,-42 205,46 68,16" fill="#FCE591" opacity="0.24"/>
          <!-- Wheels -->
          <circle cx="-74" cy="52" r="22" fill="#5A4A42" stroke="${INK}" stroke-width="3.6"/>
          <circle cx="-74" cy="52" r="8" fill="#F2C85B"/>
          <circle cx="6" cy="52" r="18" fill="#5A4A42" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="6" cy="52" r="7" fill="#F2C85B"/>
        </g>
      </g>

      <!-- Station Info Plaque -->
      <g transform="translate(46,44)">
        <rect x="0" y="0" width="388" height="86" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${escapeXml(stop.nameTr)}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${escapeXml(car.nameTr)} · Durak ${visitedCount}/4</text>
      </g>
    </g>
  </svg>`;
}

function renderStarTrainSceneSvg(sceneId) {
  if (sceneId === 'moonlit_dream_station') {
    return renderNightStarTrainStageSvg({
      carId: 'lullaby_music_car',
      stopId: 'sweet_dreams_station',
      visitedCount: 4,
      trainTick: 2,
    });
  }
  return renderNightStarTrainStageSvg({
    carId: 'cozy_sleeper',
    stopId: 'crescent_hill',
    visitedCount: 1,
    trainTick: 1,
  });
}

function renderTrainCarCardSvg(carId) {
  const c = TRAIN_CARS_4.find((x) => x.id === carId) || TRAIN_CARS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(c.nameTr)}">
    <defs>${paperFilterDef(`p103_car_${c.id}_paper`)}</defs>
    <g filter="url(#p103_car_${c.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#3B4B72" stroke="${INK}" stroke-width="3.6"/>
      ${drawTrainCar(c.id, 110, 114, 0.78)}
    </g>
  </svg>`;
}

function renderNightStopCardSvg(stopId) {
  const st = NIGHT_STOPS_4.find((x) => x.id === stopId) || NIGHT_STOPS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(st.nameTr)}">
    <defs>${paperFilterDef(`p103_st_${st.id}_paper`)}</defs>
    <g filter="url(#p103_st_${st.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#3B4B72" stroke="${INK}" stroke-width="3.6"/>
      ${drawStopLantern(st.id, 110, 126, 1.15)}
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, carId?: string, stopId?: string, visitedCount?: number }} [opts]
 */
function buildStarTrainTicketSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const car = TRAIN_CARS_4.find((c) => c.id === opts.carId) || TRAIN_CARS_4[0];
  const stop = NIGHT_STOPS_4.find((s) => s.id === opts.stopId) || NIGHT_STOPS_4[0];
  const visitedCount = typeof opts.visitedCount === 'number' ? opts.visitedCount : 1;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Gece Yıldız Treni Hatıra Bileti">
    <defs>${paperFilterDef('p103_ticket_paper')}</defs>
    <g filter="url(#p103_ticket_paper)">
      <rect width="1200" height="800" fill="#3B4B72"/>
      <!-- Ticket Card Body -->
      <rect x="44" y="54" width="1112" height="692" rx="36" fill="#FAF4E6" stroke="${INK}" stroke-width="5.5"/>
      <rect x="66" y="76" width="1068" height="648" rx="26" fill="none" stroke="#D9A234" stroke-width="3.5" stroke-dasharray="12 10"/>
      <!-- Ticket Stub Divider -->
      <line x1="820" y1="76" x2="820" y2="724" stroke="#C8B49B" stroke-width="3" stroke-dasharray="10 10"/>

      <!-- Left Main Ticket Area -->
      <text x="112" y="140" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#8C745B">BOYA · DUY · SÖYLE · SEZON 2 · PAKET 103</text>
      <text x="112" y="200" font-family="'Fredoka','Nunito',sans-serif" font-size="44" font-weight="800" fill="${INK}">Gece Yıldız Treni Hatıra Bileti</text>

      <rect x="112" y="236" width="664" height="104" rx="22" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6"/>
      <text x="144" y="274" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#7A6A5F">YOLCU ADI</text>
      <text x="144" y="320" font-family="'Fredoka','Nunito',sans-serif" font-size="40" font-weight="800" fill="#C86D4A">${childName}</text>

      <!-- Mini Train Art Preview -->
      <rect x="112" y="366" width="664" height="214" rx="24" fill="#3B4B72" stroke="${INK}" stroke-width="3.6"/>
      ${drawTrainCar(car.id, 444, 478, 1.1)}

      <text x="112" y="636" font-family="'Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">Vagon: ${escapeXml(car.nameTr)} · Durak: ${escapeXml(stop.nameTr)}</text>
      <text x="112" y="676" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#5E9A74">Tatlı rüyalar ve huzurlu yıldız yolculukları!</text>

      <!-- Right Ticket Stub Seal -->
      <g transform="translate(978,295)">
        <circle cx="0" cy="0" r="96" fill="#F4CC5C" stroke="${INK}" stroke-width="4.2"/>
        <circle cx="0" cy="0" r="76" fill="#FFFDF8" stroke="#D9A234" stroke-width="3"/>
        <text x="0" y="-12" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">103 / 53</text>
        <text x="0" y="22" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="800" fill="#C86D4A">1.241 SVG</text>
        <text x="0" y="48" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="14" font-weight="700" fill="#6A5B50">SEZON 2</text>
      </g>
      <text x="978" y="468" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="${INK}">Gezilen Durak</text>
      <text x="978" y="514" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="40" font-weight="800" fill="#4A5C82">${visitedCount} / 4</text>
      <text x="978" y="654" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#7A6A5F">Oda 53 · Yıldız Treni</text>
    </g>
  </svg>`;
}

function playStarTrainBellCue(stopIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const st = NIGHT_STOPS_4[stopIdx % NIGHT_STOPS_4.length] || NIGHT_STOPS_4[0];
    const b = st.freq;
    const now = ctx.currentTime;
    [b, b * 1.25, b * 1.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.14;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // WebAudio unavailable
  }
}

/* speakStarTrainLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportAllStarTrainSvgs() {
  const items = [];
  for (const s of STAR_TRAIN_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderStarTrainSceneSvg(s.id),
    });
  }
  for (const c of TRAIN_CARS_4) {
    items.push({
      filename: `car_${c.id}.svg`,
      category: 'train_car',
      label: c.nameTr,
      svg: renderTrainCarCardSvg(c.id),
    });
  }
  for (const st of NIGHT_STOPS_4) {
    items.push({
      filename: `stop_${st.id}.svg`,
      category: 'night_stop',
      label: st.nameTr,
      svg: renderNightStopCardSvg(st.id),
    });
  }
  return items;
}

if(typeof window!=='undefined')window.BDS_PACK103={STAR_TRAIN_SCENES_2,TRAIN_CARS_4,NIGHT_STOPS_4,renderNightStarTrainStageSvg,renderStarTrainSceneSvg,renderTrainCarCardSvg,renderNightStopCardSvg,buildStarTrainTicketSvg,playStarTrainBellCue,exportAllStarTrainSvgs};

})();
// ---- 104-pastel-dondurma-arabasi-ve-meyveli-kulah-v2 (pastel-ice-cream-cart-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 104 — Pastel Dondurma Arabası & Meyveli Külah Atölyesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 ice cream cart scenes,
// 4 fruit scoops, 4 cones/toppings/bell cards, live scoop stacking stage, WebAudio bell & TR/EN serving speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const ICE_CREAM_SCENES_2 = [
  {
    id: 'sunny_ice_cream_cart',
    titleTr: 'Güneşli Pastel Dondurma Arabası',
    titleEn: 'Sunny Pastel Ice Cream Cart',
    subtitleTr: 'Külahını seç, meyveli topları üst üste diz ve zilini çalıp ikram et!',
  },
  {
    id: 'evening_lantern_sorbet_stand',
    titleTr: 'Fenerli Akşam Şerbet Tezgâhı',
    titleEn: 'Lantern Evening Sorbet Stand',
    subtitleTr: 'Ilık yaz akşamında yıldız fenerlerinin altında meyveli dondurma paylaşalım.',
  },
];

const ICE_CREAM_FLAVORS_4 = [
  {
    id: 'strawberry',
    nameTr: 'Çilek Bahçesi',
    nameEn: 'Strawberry Garden',
    fill: '#F4A3B4',
    highlight: '#FCD6DF',
    speck: '#C84E68',
    freq: 523.25,
    noteTr: 'Mis kokulu çilekli top pembe bir bulut gibi külaha kondu!',
    noteEn: 'A sweet strawberry scoop landed on the cone like a pink cloud!',
  },
  {
    id: 'vanilla',
    nameTr: 'Sütlü Vanilya',
    nameEn: 'Creamy Vanilla',
    fill: '#FFF4D8',
    highlight: '#FFFDF6',
    speck: '#C59A5A',
    freq: 587.33,
    noteTr: 'Sıcacık sütlü vanilya topu yumuşacık tadıyla gülümsüyor.',
    noteEn: 'The creamy vanilla scoop smiles softly with a sweet warm flavor.',
  },
  {
    id: 'pistachio',
    nameTr: 'Yeşil Fıstık',
    nameEn: 'Sweet Pistachio',
    fill: '#B6DDA8',
    highlight: '#E2F4DA',
    speck: '#5C8D52',
    freq: 659.25,
    noteTr: 'Bahar yeşili fıstıklı top dondurma kulesine neşe kattı!',
    noteEn: 'The spring-green pistachio scoop brought joy to our ice cream tower!',
  },
  {
    id: 'blueberry',
    nameTr: 'Yaban Mersini',
    nameEn: 'Wild Blueberry',
    fill: '#B9B6E8',
    highlight: '#E1DFF8',
    speck: '#5F5B9E',
    freq: 698.46,
    noteTr: 'Lavanta moru yaban mersini topu gökyüzü gibi parlıyor!',
    noteEn: 'The lavender-blue wild berry scoop shines like a twilight sky!',
  },
];

const ICE_CREAM_EXTRAS_4 = [
  {
    id: 'waffle_cone',
    kind: 'vessel',
    nameTr: 'Çıtır Waffle Külah',
    nameEn: 'Crispy Waffle Cone',
    accent: '#E3B275',
  },
  {
    id: 'flower_cup',
    kind: 'vessel',
    nameTr: 'Çiçekli Pastel Kâse',
    nameEn: 'Floral Pastel Cup',
    accent: '#9EC9E2',
  },
  {
    id: 'rainbow_sprinkles',
    kind: 'topping',
    nameTr: 'Gökkuşağı Süsü',
    nameEn: 'Rainbow Sprinkles',
    accent: '#F08C7D',
  },
  {
    id: 'berry_wafer',
    kind: 'topping',
    nameTr: 'Çilek & Gofret Çubuk',
    nameEn: 'Berry & Wafer Stick',
    accent: '#E69F52',
  },
];

function drawScoop(flavorId, cx, cy, r = 54) {
  const fl = ICE_CREAM_FLAVORS_4.find((f) => f.id === flavorId) || ICE_CREAM_FLAVORS_4[0];
  return `<g transform="translate(${cx},${cy})">
    <path d="M-${r},10 C-${r + 6},-40 -${r * 0.45},-${r + 8} 0,-${r + 6} C${r * 0.45},-${r + 8} ${r + 6},-40 ${r},10 C${r * 0.85},24 ${r * 0.55},24 ${r * 0.35},14 C${r * 0.18},26 -${r * 0.18},26 -${r * 0.35},14 C-${r * 0.55},24 -${r * 0.85},24 -${r},10 Z" fill="${fl.fill}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <ellipse cx="-${r * 0.32}" cy="-${r * 0.34}" rx="${r * 0.22}" ry="${r * 0.14}" fill="${fl.highlight}" opacity="0.85" transform="rotate(-18 -${r * 0.32} -${r * 0.34})"/>
    <circle cx="${r * 0.28}" cy="-${r * 0.18}" r="3.4" fill="${fl.speck}" opacity="0.72"/>
    <circle cx="-${r * 0.12}" cy="-${r * 0.04}" r="2.8" fill="${fl.speck}" opacity="0.68"/>
    <circle cx="${r * 0.08}" cy="-${r * 0.46}" r="2.6" fill="${fl.speck}" opacity="0.65"/>
    <circle cx="-13" cy="-8" r="3.2" fill="${INK}"/>
    <circle cx="13" cy="-8" r="3.2" fill="${INK}"/>
    <path d="M-8,2 Q0,10 8,2" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

function drawVessel(vesselId, cx, cy, scale = 1) {
  if (vesselId === 'flower_cup') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-68,0 L-52,82 Q0,96 52,82 L68,0 Z" fill="#A9D3EA" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="-74" y="-12" width="148" height="18" rx="9" fill="#F9E3A6" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="0" cy="44" r="14" fill="#FFF8E8" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="0" cy="44" r="5" fill="#F29B8E"/>
      <circle cx="-36" cy="42" r="7" fill="#F4C7D2" stroke="${INK}" stroke-width="2"/>
      <circle cx="36" cy="42" r="7" fill="#F4C7D2" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M-60,0 L0,136 L60,0 Z" fill="#E6B67A" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <line x1="-42" y1="22" x2="26" y2="62" stroke="#B98247" stroke-width="2.6" opacity="0.72"/>
    <line x1="-28" y1="54" x2="18" y2="86" stroke="#B98247" stroke-width="2.6" opacity="0.72"/>
    <line x1="42" y1="22" x2="-26" y2="62" stroke="#B98247" stroke-width="2.6" opacity="0.72"/>
    <line x1="28" y1="54" x2="-18" y2="86" stroke="#B98247" stroke-width="2.6" opacity="0.72"/>
    <rect x="-66" y="-12" width="132" height="18" rx="9" fill="#F0C78E" stroke="${INK}" stroke-width="3.4"/>
  </g>`;
}

function drawTopping(toppingId, cx, cy) {
  if (toppingId === 'berry_wafer') {
    return `<g transform="translate(${cx},${cy})">
      <rect x="18" y="-76" width="18" height="72" rx="7" fill="#E6AD63" stroke="${INK}" stroke-width="3" transform="rotate(24 27 -40)"/>
      <path d="M-24,-34 C-28,-54 -8,-68 0,-56 C8,-68 28,-54 24,-34 C20,-16 6,-8 0,-6 C-6,-8 -20,-16 -24,-34 Z" fill="#E76A7B" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-12,-56 Q0,-66 12,-56" fill="#77AD6E" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy})">
    <rect x="-34" y="-36" width="14" height="6" rx="3" fill="#F27C88" stroke="${INK}" stroke-width="1.6" transform="rotate(-24 -27 -33)"/>
    <rect x="-6" y="-48" width="14" height="6" rx="3" fill="#F4CA64" stroke="${INK}" stroke-width="1.6" transform="rotate(14 1 -45)"/>
    <rect x="20" y="-34" width="14" height="6" rx="3" fill="#7AC0A4" stroke="${INK}" stroke-width="1.6" transform="rotate(32 27 -31)"/>
    <rect x="-22" y="-18" width="14" height="6" rx="3" fill="#88B5E2" stroke="${INK}" stroke-width="1.6" transform="rotate(18 -15 -15)"/>
    <rect x="10" y="-16" width="14" height="6" rx="3" fill="#B59AD8" stroke="${INK}" stroke-width="1.6" transform="rotate(-20 17 -13)"/>
  </g>`;
}

/**
 * Live 16:9 Pastel Ice Cream Cart Stage SVG
 * @param {{ vesselId?: string, scoops?: string[], toppingId?: string, evening?: boolean, servedCount?: number }} [opts]
 */
function renderIceCreamCartStageSvg(opts = {}) {
  const vesselId = opts.vesselId || 'waffle_cone';
  const scoops = Array.isArray(opts.scoops) && opts.scoops.length > 0 ? opts.scoops.slice(0, 3) : ['strawberry', 'vanilla'];
  const toppingId = opts.toppingId || 'rainbow_sprinkles';
  const evening = Boolean(opts.evening);
  const servedCount = Number(opts.servedCount || 0);

  const skyTop = evening ? '#3B486B' : '#DCEEFB';
  const skyBot = evening ? '#6D7A9C' : '#FFF7E4';
  const groundFill = evening ? '#6D8C6D' : '#CBE2B8';
  const awningA = evening ? '#E69F7C' : '#F49EA7';
  const awningB = '#FFF8EE';

  const baseY = vesselId === 'flower_cup' ? 404 : 384;
  const scoopMarkup = scoops
    .map((fid, idx) => drawScoop(fid, 500, baseY - 22 - idx * 66, 56 - idx * 3))
    .join('\n');
  const topY = baseY - 22 - (scoops.length - 1) * 66;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Pastel Dondurma Arabası Sahnesi">
    <defs>
      ${paperFilterDef('p104_paper')}
      <linearGradient id="p104_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p104_paper)">
      <rect width="1000" height="562" fill="url(#p104_sky)"/>
      ${
        evening
          ? `<circle cx="842" cy="96" r="42" fill="#FCE59B" stroke="${INK}" stroke-width="3.2"/>
             <circle cx="156" cy="92" r="5" fill="#FFF7D6"/><circle cx="242" cy="64" r="4" fill="#FFF7D6"/><circle cx="722" cy="76" r="4.5" fill="#FFF7D6"/>`
          : `<circle cx="844" cy="94" r="46" fill="#FBE082" stroke="${INK}" stroke-width="3.4"/>
             <ellipse cx="192" cy="96" rx="68" ry="26" fill="#FFFFFF" opacity="0.92" stroke="${INK}" stroke-width="2.4"/>
             <ellipse cx="236" cy="84" rx="44" ry="22" fill="#FFFFFF" opacity="0.92" stroke="${INK}" stroke-width="2.4"/>`
      }
      <!-- Soft meadow hill -->
      <path d="M0,432 Q250,396 500,420 T1000,418 L1000,562 L0,562 Z" fill="${groundFill}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Cart Awning & Poles -->
      <rect x="196" y="132" width="14" height="278" rx="6" fill="#C99663" stroke="${INK}" stroke-width="3"/>
      <rect x="790" y="132" width="14" height="278" rx="6" fill="#C99663" stroke="${INK}" stroke-width="3"/>
      <path d="M168,142 Q500,98 832,142 L842,188 Q798,214 756,188 Q712,214 668,188 Q624,214 580,188 Q536,214 492,188 Q448,214 404,188 Q360,214 316,188 Q272,214 228,188 Q186,214 158,188 Z" fill="${awningA}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M242,135 L242,190 M328,128 L328,192 M414,122 L414,192 M500,120 L500,192 M586,122 L586,192 M672,128 L672,192 M758,135 L758,190" stroke="${awningB}" stroke-width="20" opacity="0.82"/>
      <path d="M168,142 Q500,98 832,142" fill="none" stroke="${INK}" stroke-width="3.8"/>
      <!-- Cart Counter Body -->
      <rect x="218" y="396" width="564" height="122" rx="24" fill="#FFF4DE" stroke="${INK}" stroke-width="3.8"/>
      <rect x="204" y="384" width="592" height="26" rx="13" fill="#F2C88B" stroke="${INK}" stroke-width="3.6"/>
      <!-- Cart Wheels -->
      <circle cx="294" cy="516" r="36" fill="#F6D7A7" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="294" cy="516" r="12" fill="#E78A92" stroke="${INK}" stroke-width="3"/>
      <circle cx="706" cy="516" r="36" fill="#F6D7A7" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="706" cy="516" r="12" fill="#E78A92" stroke="${INK}" stroke-width="3"/>
      <!-- Brass Cart Bell on Counter Left -->
      <g transform="translate(292,366)">
        <path d="M-24,18 C-24,-10 24,-10 24,18 Z" fill="#F5CC62" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="0" cy="-10" r="6" fill="#E59852" stroke="${INK}" stroke-width="2.6"/>
        <rect x="-28" y="16" width="56" height="8" rx="4" fill="#C98842" stroke="${INK}" stroke-width="2.8"/>
      </g>
      <!-- Umi Ice Cream Helper on Right -->
      <g transform="translate(716,326)">
        <ellipse cx="0" cy="40" rx="42" ry="38" fill="#E79C63" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="0" cy="-6" r="36" fill="#F0B17E" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="-24" cy="-34" r="12" fill="#E79C63" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="24" cy="-34" r="12" fill="#E79C63" stroke="${INK}" stroke-width="3.2"/>
        <path d="M-24,-34 L-18,-56 L18,-56 L24,-34 Z" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
        <circle cx="-11" cy="-8" r="3.4" fill="${INK}"/>
        <circle cx="11" cy="-8" r="3.4" fill="${INK}"/>
        <path d="M-7,4 Q0,11 7,4" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>
      <!-- Centerpiece Interactive Cone/Cup + Stacked Scoops + Topping -->
      <g transform="translate(0,-10)">
        ${drawVessel(vesselId, 500, baseY, 0.96)}
        ${scoopMarkup}
        ${drawTopping(toppingId, 500, topY)}
      </g>
      <!-- Small served counter wooden plaque -->
      <g transform="translate(500,468)">
        <rect x="-98" y="-22" width="196" height="44" rx="14" fill="#FCE6EC" stroke="${INK}" stroke-width="3"/>
        <text x="0" y="6" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${scoops.length} TOP · ${servedCount} İKRAM</text>
      </g>
    </g>
  </svg>`;
}

/**
 * @param {string} flavorId
 */
function renderIceCreamScoopCardSvg(flavorId) {
  const fl = ICE_CREAM_FLAVORS_4.find((f) => f.id === flavorId) || ICE_CREAM_FLAVORS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${fl.nameTr}">
    <defs>${paperFilterDef(`p104_fl_${fl.id}_paper`)}</defs>
    <g filter="url(#p104_fl_${fl.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFF9F0" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="118" r="78" fill="${fl.highlight}" opacity="0.65"/>
      ${drawScoop(fl.id, 120, 140, 62)}
    </g>
  </svg>`;
}

/**
 * @param {string} extraId
 */
function renderIceCreamExtraCardSvg(extraId) {
  const ex = ICE_CREAM_EXTRAS_4.find((e) => e.id === extraId) || ICE_CREAM_EXTRAS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${ex.nameTr}">
    <defs>${paperFilterDef(`p104_ex_${ex.id}_paper`)}</defs>
    <g filter="url(#p104_ex_${ex.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFF9F0" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="78" fill="${ex.accent}" opacity="0.22"/>
      ${
        ex.kind === 'vessel'
          ? drawVessel(ex.id, 120, ex.id === 'flower_cup' ? 84 : 62, 0.92)
          : drawTopping(ex.id, 120, 148)
      }
    </g>
  </svg>`;
}

/**
 * Gentle ice cream cart chime melody
 * @param {number} [scoopCount]
 * @param {boolean} [soundOn]
 */
function playIceCreamBellCue(scoopCount = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, scoopCount >= 3 ? 1046.5 : 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.11;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN polite serving narration
 * @param {string} flavorId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakIceCreamServingLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack104Bundle() {
  return {
    packId: 104,
    slug: '104-pastel-dondurma-arabasi-ve-meyveli-kulah-v2',
    titleTr: 'Pastel Dondurma Arabası & Meyveli Külah Atölyesi UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_ice_cream_cart.svg', svg: renderIceCreamCartStageSvg({ vesselId: 'waffle_cone', scoops: ['strawberry', 'vanilla', 'pistachio'], toppingId: 'rainbow_sprinkles', evening: false, servedCount: 3 }) },
      { filename: 'scene_02_evening_lantern_sorbet_stand.svg', svg: renderIceCreamCartStageSvg({ vesselId: 'flower_cup', scoops: ['blueberry', 'strawberry'], toppingId: 'berry_wafer', evening: true, servedCount: 5 }) },
      ...ICE_CREAM_FLAVORS_4.map((f, i) => ({ filename: `flavor_0${i + 1}_${f.id}.svg`, svg: renderIceCreamScoopCardSvg(f.id) })),
      ...ICE_CREAM_EXTRAS_4.map((e, i) => ({ filename: `extra_0${i + 1}_${e.id}.svg`, svg: renderIceCreamExtraCardSvg(e.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK104={ICE_CREAM_SCENES_2,ICE_CREAM_FLAVORS_4,ICE_CREAM_EXTRAS_4,renderIceCreamCartStageSvg,renderIceCreamScoopCardSvg,renderIceCreamExtraCardSvg,playIceCreamBellCue,exportPack104Bundle};

})();
// ---- 105-gokkusagi-kaleydoskop-ve-gunes-prizmasi-v2 (rainbow-kaleidoscope-prism-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 105 — Gökkuşağı Kaleydoskop & Güneş Prizması Odası UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 kaleidoscope scenes,
// 4 geometric prism crystals, 4 pastel light palettes, live 6x/8x rotating symmetrical mandala, WebAudio harp & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const KALEIDOSCOPE_SCENES_2 = [
  {
    id: 'sunlit_prism_atelier',
    titleTr: 'Güneşli Prizma & Kaleydoskop Atölyesi',
    titleEn: 'Sunlit Prism & Kaleidoscope Atelier',
    subtitleTr: 'Kristal şeklini ve ışık paletini seç, halkayı çevir ve simetri çiçeğinin açılışını izle!',
  },
  {
    id: 'starry_kaleidoscope_dome',
    titleTr: 'Yıldızlı Kaleydoskop Kubbesi',
    titleEn: 'Starry Kaleidoscope Dome',
    subtitleTr: 'Akşam ışığında yumuşak pastel kristaller sakin bir masal çiçeğine dönüşüyor.',
  },
];

const PRISM_CRYSTALS_4 = [
  {
    id: 'triangle',
    nameTr: 'Üçgen Prizma',
    nameEn: 'Triangle Prism',
    noteTr: 'Üçgen prizmalar dönünce güneş ışığından yıldızlı bir çark ördü!',
    noteEn: 'Spinning triangle prisms wove a sunlit pinwheel of symmetry!',
  },
  {
    id: 'star',
    nameTr: 'Yıldız Kristali',
    nameEn: 'Star Crystal',
    noteTr: 'Parlak yıldız kristalleri aynada çoğalıp çiçek gibi açtı!',
    noteEn: 'Bright star crystals multiplied in the mirror and bloomed!',
  },
  {
    id: 'flower',
    nameTr: 'Papatya Camı',
    nameEn: 'Daisy Glass',
    noteTr: 'Yumuşak papatya yaprakları kaleydoskobun içinde dans ediyor!',
    noteEn: 'Soft daisy petals dance in perfect harmony inside the kaleidoscope!',
  },
  {
    id: 'droplet',
    nameTr: 'Yağmur Damlası',
    nameEn: 'Raindrop Gem',
    noteTr: 'Berrak yağmur damlaları gökkuşağı çemberi kurdu!',
    noteEn: 'Clear raindrop gems formed a calm rainbow ring!',
  },
];

const LIGHT_PALETTES_4 = [
  {
    id: 'sun_gold',
    nameTr: 'Güneş Altını',
    nameEn: 'Sunlit Gold',
    colors: ['#F7D57E', '#F4A688', '#FCEBB6', '#8FC9A3'],
    freq: 523.25,
  },
  {
    id: 'lavender_breeze',
    nameTr: 'Lavanta Esintisi',
    nameEn: 'Lavender Breeze',
    colors: ['#C5B4E8', '#9EC8EA', '#F4C5D6', '#EAE1FB'],
    freq: 587.33,
  },
  {
    id: 'mint_spring',
    nameTr: 'Nane Baharı',
    nameEn: 'Mint Spring',
    colors: ['#9FD8BE', '#C9E7B6', '#A7D6EC', '#F9E59D'],
    freq: 659.25,
  },
  {
    id: 'coral_sunset',
    nameTr: 'Mercan Gün Batımı',
    nameEn: 'Coral Sunset',
    colors: ['#F29E95', '#F7C78C', '#D8B4DE', '#FDE5C6'],
    freq: 698.46,
  },
];

function drawCrystalGlyph(crystalId, fill, scale = 1) {
  if (crystalId === 'star') {
    return `<polygon points="0,-34 9,-11 33,-11 14,4 21,28 0,14 -21,28 -14,4 -33,-11 -9,-11" fill="${fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" transform="scale(${scale})"/>`;
  }
  if (crystalId === 'flower') {
    return `<g transform="scale(${scale})">
      <circle cx="0" cy="-18" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="17" cy="-5" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="11" cy="15" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-11" cy="15" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-17" cy="-5" r="14" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="0" cy="0" r="10" fill="#FFF6D6" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  if (crystalId === 'droplet') {
    return `<path d="M0,-36 C16,-12 24,6 24,16 A24,24 0 1,1 -24,16 C-24,6 -16,-12 0,-36 Z" fill="${fill}" stroke="${INK}" stroke-width="2.8" transform="scale(${scale})"/>`;
  }
  return `<polygon points="0,-36 32,24 -32,24" fill="${fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" transform="scale(${scale})"/>`;
}

/**
 * Live 16:9 Rainbow Kaleidoscope Stage SVG
 * @param {{ crystalId?: string, paletteId?: string, symmetry?: number, angleDeg?: number, nightMode?: boolean, turnsCount?: number }} [opts]
 */
function renderKaleidoscopeStageSvg(opts = {}) {
  const crystalId = opts.crystalId || 'star';
  const palette = LIGHT_PALETTES_4.find((p) => p.id === opts.paletteId) || LIGHT_PALETTES_4[0];
  const symmetry = opts.symmetry === 8 ? 8 : 6;
  const angleDeg = Number(opts.angleDeg || 0);
  const nightMode = Boolean(opts.nightMode);
  const turnsCount = Number(opts.turnsCount || 0);

  const bgTop = nightMode ? '#2E3654' : '#FAF3E7';
  const bgBot = nightMode ? '#47537A' : '#EFE3CF';

  const petals = [];
  for (let i = 0; i < symmetry; i++) {
    const deg = (360 / symmetry) * i + angleDeg;
    const cOuter = palette.colors[i % palette.colors.length];
    const cInner = palette.colors[(i + 1) % palette.colors.length];
    petals.push(`
      <g transform="rotate(${deg})">
        <path d="M0,-28 Q32,-92 0,-168 Q-32,-92 0,-28 Z" fill="${cOuter}" opacity="0.82" stroke="${INK}" stroke-width="2.6"/>
        <g transform="translate(0,-124)">${drawCrystalGlyph(crystalId, cInner, 0.72)}</g>
        <circle cx="0" cy="-64" r="11" fill="#FFFBF0" stroke="${INK}" stroke-width="2.2"/>
      </g>
    `);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Gökkuşağı Kaleydoskop Sahnesi">
    <defs>
      ${paperFilterDef('p105_paper')}
      <linearGradient id="p105_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
      <clipPath id="p105_lens_clip">
        <circle cx="500" cy="281" r="196"/>
      </clipPath>
    </defs>
    <g filter="url(#p105_paper)">
      <rect width="1000" height="562" fill="url(#p105_bg)"/>
      <!-- Soft pastel sunbeam arcs -->
      <path d="M40,510 Q180,320 310,281" fill="none" stroke="${palette.colors[0]}" stroke-width="18" stroke-linecap="round" opacity="0.45"/>
      <path d="M960,510 Q820,320 690,281" fill="none" stroke="${palette.colors[1]}" stroke-width="18" stroke-linecap="round" opacity="0.45"/>
      <!-- Wooden brass kaleidoscope outer ring -->
      <circle cx="500" cy="281" r="228" fill="#E9C88D" stroke="${INK}" stroke-width="4.4"/>
      <circle cx="500" cy="281" r="210" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <!-- Inner kaleidoscope lens -->
      <circle cx="500" cy="281" r="196" fill="${nightMode ? '#242C47' : '#FFFDF8'}" stroke="${INK}" stroke-width="3.4"/>
      <g clip-path="url(#p105_lens_clip)">
        <g transform="translate(500,281)">
          ${petals.join('')}
          <circle cx="0" cy="0" r="32" fill="${palette.colors[2]}" stroke="${INK}" stroke-width="3.2"/>
          <circle cx="0" cy="0" r="14" fill="#FFFDF5" stroke="${INK}" stroke-width="2.4"/>
        </g>
      </g>
      <!-- Decorative turning notches around brass ring -->
      ${[0, 45, 90, 135, 180, 225, 270, 315]
        .map((d) => {
          const rad = ((d + angleDeg) * Math.PI) / 180;
          const x = Math.round(500 + Math.cos(rad) * 219);
          const y = Math.round(281 + Math.sin(rad) * 219);
          return `<circle cx="${x}" cy="${y}" r="6.5" fill="#C97F52" stroke="${INK}" stroke-width="2.2"/>`;
        })
        .join('')}
      <!-- Left & Right quiet brass plaques -->
      <rect x="34" y="42" width="194" height="52" rx="16" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
      <text x="131" y="74" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${symmetry}× SİMETRİ · ${angleDeg % 360}°</text>
      <rect x="772" y="42" width="194" height="52" rx="16" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
      <text x="869" y="74" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${turnsCount} ÇEVİRME</text>
    </g>
  </svg>`;
}

/**
 * @param {string} crystalId
 */
function renderPrismCrystalCardSvg(crystalId) {
  const cr = PRISM_CRYSTALS_4.find((c) => c.id === crystalId) || PRISM_CRYSTALS_4[0];
  const colorMap = { triangle: '#F7D57E', star: '#C5B4E8', flower: '#F4A6B8', droplet: '#9EC8EA' };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${cr.nameTr}">
    <defs>${paperFilterDef(`p105_cr_${cr.id}_paper`)}</defs>
    <g filter="url(#p105_cr_${cr.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="74" fill="${colorMap[cr.id] || '#F7D57E'}" opacity="0.22"/>
      <g transform="translate(120,122)">${drawCrystalGlyph(cr.id, colorMap[cr.id] || '#F7D57E', 1.65)}</g>
    </g>
  </svg>`;
}

/**
 * @param {string} paletteId
 */
function renderLightPaletteCardSvg(paletteId) {
  const pal = LIGHT_PALETTES_4.find((p) => p.id === paletteId) || LIGHT_PALETTES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${pal.nameTr}">
    <defs>${paperFilterDef(`p105_pal_${pal.id}_paper`)}</defs>
    <g filter="url(#p105_pal_${pal.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="88" cy="92" r="38" fill="${pal.colors[0]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="152" cy="92" r="38" fill="${pal.colors[1]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="88" cy="152" r="38" fill="${pal.colors[2]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="152" cy="152" r="38" fill="${pal.colors[3]}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="120" cy="122" r="18" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
    </g>
  </svg>`;
}

/**
 * Crystalline harp chord on kaleidoscope rotation
 * @param {number} [stepIndex]
 * @param {boolean} [soundOn]
 */
function playKaleidoscopeChimeCue(stepIndex = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const base = scale[Math.abs(stepIndex) % scale.length];
    [base, base * 1.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.1, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.44);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN symmetry discovery speech
 * @param {string} crystalId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakKaleidoscopeLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack105Bundle() {
  return {
    packId: 105,
    slug: '105-gokkusagi-kaleydoskop-ve-gunes-prizmasi-v2',
    titleTr: 'Gökkuşağı Kaleydoskop & Güneş Prizması Odası UI Seti v2',
    assets: [
      { filename: 'scene_01_sunlit_prism_atelier.svg', svg: renderKaleidoscopeStageSvg({ crystalId: 'star', paletteId: 'sun_gold', symmetry: 6, angleDeg: 30, nightMode: false, turnsCount: 4 }) },
      { filename: 'scene_02_starry_kaleidoscope_dome.svg', svg: renderKaleidoscopeStageSvg({ crystalId: 'flower', paletteId: 'lavender_breeze', symmetry: 8, angleDeg: 60, nightMode: true, turnsCount: 8 }) },
      ...PRISM_CRYSTALS_4.map((c, i) => ({ filename: `crystal_0${i + 1}_${c.id}.svg`, svg: renderPrismCrystalCardSvg(c.id) })),
      ...LIGHT_PALETTES_4.map((p, i) => ({ filename: `palette_0${i + 1}_${p.id}.svg`, svg: renderLightPaletteCardSvg(p.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK105={KALEIDOSCOPE_SCENES_2,PRISM_CRYSTALS_4,LIGHT_PALETTES_4,renderKaleidoscopeStageSvg,renderPrismCrystalCardSvg,renderLightPaletteCardSvg,playKaleidoscopeChimeCue,exportPack105Bundle};

})();
// ---- 106-minik-marangoz-ve-ahsap-oyuncak-v2 (tiny-carpenter-wooden-toys-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 106 — Minik Marangoz & Ahşap Oyuncak Atölyesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 woodworking scenes,
// 4 safe rounded wooden toys, 4 zero-fear rounded craft tools, live 3-step workbench stage,
// WebAudio wooden marimba chime, TR/EN speech & downloadable 1200x800 Minik Usta Hatıra Kartı (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const CARPENTER_SCENES_2 = [
  {
    id: 'sunny_wood_workbench',
    titleTr: 'Güneşli Ahşap Oyuncak Tezgâhı',
    titleEn: 'Sunny Wooden Toy Workbench',
    subtitleTr: 'Oyuncağını seç, 3 sakin adımda birleştirip boya ve Minik Usta kartını indir!',
  },
  {
    id: 'pastel_toy_display_shelf',
    titleTr: 'Pastel Sergi Rafı Köşesi',
    titleEn: 'Pastel Toy Display Shelf',
    subtitleTr: 'Kendi ellerinle yaptığın yumuşacık ahşap oyuncakları sergi rafında kutlayalım.',
  },
];

const WOODEN_TOYS_4 = [
  {
    id: 'wooden_duck',
    nameTr: 'Tekerlekli Ahşap Ördek',
    nameEn: 'Rolling Wooden Duck',
    noteTr: 'Yuvarlak tekerlekli ahşap ördeğimiz güle oynaya yola çıktı!',
    noteEn: 'Our smooth rolling wooden duck is ready to waddle along!',
  },
  {
    id: 'mini_locomotive',
    nameTr: 'Minik Ahşap Lokomotif',
    nameEn: 'Tiny Wooden Train',
    noteTr: 'Ahşap lokomotifimizin tüm parçaları sımsıkı birleşti, çuf çuf!',
    noteEn: 'All smooth blocks of our tiny wooden train snapped together!',
  },
  {
    id: 'star_rocket',
    nameTr: 'Yıldızlı Ahşap Roket',
    nameEn: 'Starry Wooden Rocket',
    noteTr: 'Pürüzsüz ahşap roketimiz bulutlara doğru hayal yolculuğuna hazır!',
    noteEn: 'Our sanded wooden rocket is ready for a calm cloud journey!',
  },
  {
    id: 'bird_nest_house',
    nameTr: 'Sıcacık Kuş Yuvası',
    nameEn: 'Cozy Birdhouse Toy',
    noteTr: 'Bahçedeki minik kuşlar için sıcacık bir ahşap yuva yaptın!',
    noteEn: 'You crafted a cozy pastel wooden birdhouse for garden friends!',
  },
];

const CRAFT_TOOLS_4 = [
  {
    id: 'soft_mallet',
    step: 1,
    nameTr: 'Yuvarlak Ahşap Çekiç',
    nameEn: 'Rounded Wooden Mallet',
    verbTr: 'Parçaları Birleştir',
    verbEn: 'Join Pieces',
    color: '#E6B778',
  },
  {
    id: 'smooth_sponge',
    step: 2,
    nameTr: 'Yumuşak Zımpara Süngeri',
    nameEn: 'Soft Sanding Sponge',
    verbTr: 'Pürüzsüzleştir',
    verbEn: 'Smooth Surface',
    color: '#F3D999',
  },
  {
    id: 'pastel_brush',
    step: 3,
    nameTr: 'Su Bazlı Pastel Fırça',
    nameEn: 'Pastel Paint Brush',
    verbTr: 'Pastel Boya Sür',
    verbEn: 'Paint Pastel',
    color: '#9EC9E2',
  },
  {
    id: 'master_stamp',
    step: 4,
    nameTr: 'Altın Usta Damgası',
    nameEn: 'Golden Craft Stamp',
    verbTr: 'Kartı Damgala',
    verbEn: 'Stamp Keepsake',
    color: '#F2C96B',
  },
];

const WOOD_GLAZES_4 = [
  { id: 'honey_oak', nameTr: 'Bal Meşesi', nameEn: 'Honey Oak', body: '#EAB875', accent: '#F7DC9F' },
  { id: 'sky_mint', nameTr: 'Nane Gökyüzü', nameEn: 'Mint Sky', body: '#9ED4BE', accent: '#CDECE0' },
  { id: 'berry_blush', nameTr: 'Çilek Pembesi', nameEn: 'Berry Blush', body: '#F0A6B4', accent: '#FAD4DC' },
  { id: 'lavender_sky', nameTr: 'Lavanta Bulutu', nameEn: 'Lavender Cloud', body: '#B9B0E3', accent: '#E0DAF6' },
];

function drawWoodenToy(toyId, glazeId, buildStep = 3, cx = 0, cy = 0, scale = 1) {
  const gl = WOOD_GLAZES_4.find((g) => g.id === glazeId) || WOOD_GLAZES_4[0];
  const rawWood = '#E8CAA0';
  const smoothWood = '#F1D9B5';
  const fillBody = buildStep >= 3 ? gl.body : buildStep === 2 ? smoothWood : rawWood;
  const fillAccent = buildStep >= 3 ? gl.accent : '#DFBA88';
  const sep = buildStep === 0 ? 14 : 0;

  let shape = '';
  if (toyId === 'mini_locomotive') {
    shape = `
      <rect x="-78" y="${-20 - sep}" width="92" height="56" rx="14" fill="${fillBody}" stroke="${INK}" stroke-width="3.6"/>
      <rect x="6" y="${-54 - sep}" width="66" height="90" rx="14" fill="${fillAccent}" stroke="${INK}" stroke-width="3.6"/>
      <rect x="-62" y="${-56 - sep}" width="24" height="38" rx="8" fill="${fillAccent}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="20" y="${-38 - sep}" width="36" height="28" rx="8" fill="#FFF8E8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-46" cy="48" r="19" fill="#C98D59" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="34" cy="48" r="22" fill="#C98D59" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="-46" cy="48" r="7" fill="#FFF7E4"/>
      <circle cx="34" cy="48" r="8" fill="#FFF7E4"/>
    `;
  } else if (toyId === 'star_rocket') {
    shape = `
      <path d="M0,${-88 - sep} C38,-50 46,6 42,46 L-42,46 C-46,6 -38,-50 0,${-88 - sep} Z" fill="${fillBody}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M-42,10 L-70,52 L-36,46 Z" fill="${fillAccent}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M42,10 L70,52 L36,46 Z" fill="${fillAccent}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="0" cy="-14" r="21" fill="#FFF8E8" stroke="${INK}" stroke-width="3.2"/>
      <polygon points="0,-24 4,-16 12,-16 6,-10 8,-2 0,-7 -8,-2 -6,-10 -12,-16 -4,-16" fill="#F2C85B" stroke="${INK}" stroke-width="1.8"/>
    `;
  } else if (toyId === 'bird_nest_house') {
    shape = `
      <rect x="-56" y="${-16}" width="112" height="84" rx="14" fill="${fillBody}" stroke="${INK}" stroke-width="3.8"/>
      <polygon points="-76,${-12 - sep} 0,${-76 - sep} 76,${-12 - sep}" fill="${fillAccent}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="0" cy="18" r="20" fill="#6F5444" stroke="${INK}" stroke-width="3.2"/>
      <rect x="-18" y="44" width="36" height="10" rx="5" fill="#C98D59" stroke="${INK}" stroke-width="2.6"/>
    `;
  } else {
    // wooden_duck
    shape = `
      <ellipse cx="-6" cy="12" rx="68" ry="40" fill="${fillBody}" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="42" cy="${-34 - sep}" r="32" fill="${fillBody}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M68,${-34 - sep} Q92,${-30 - sep} 84,${-18 - sep} Q70,${-18 - sep} 64,${-24 - sep} Z" fill="#F2A75C" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="-12" cy="10" rx="28" ry="16" fill="${fillAccent}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="48" cy="${-40 - sep}" r="4" fill="${INK}"/>
      <circle cx="-32" cy="54" r="18" fill="#C98D59" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="30" cy="54" r="18" fill="#C98D59" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="-32" cy="54" r="6" fill="#FFF7E4"/>
      <circle cx="30" cy="54" r="6" fill="#FFF7E4"/>
    `;
  }

  const sparkles =
    buildStep >= 2
      ? `<circle cx="-86" cy="-54" r="6" fill="#F6D574" stroke="${INK}" stroke-width="2"/>
         <circle cx="88" cy="-42" r="5" fill="#F6D574" stroke="${INK}" stroke-width="2"/>`
      : '';

  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    ${shape}
    ${sparkles}
  </g>`;
}

function drawCraftTool(toolId, cx, cy, scale = 1) {
  if (toolId === 'smooth_sponge') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <rect x="-56" y="-28" width="112" height="56" rx="18" fill="#F5DE9B" stroke="${INK}" stroke-width="3.6"/>
      <rect x="-56" y="4" width="112" height="24" rx="12" fill="#D9B07C" stroke="${INK}" stroke-width="3"/>
      <circle cx="-26" cy="-10" r="4" fill="#D5B265"/><circle cx="8" cy="-12" r="3.5" fill="#D5B265"/><circle cx="32" cy="-6" r="4" fill="#D5B265"/>
    </g>`;
  }
  if (toolId === 'pastel_brush') {
    return `<g transform="translate(${cx},${cy}) scale(${scale}) rotate(-28)">
      <rect x="-12" y="-56" width="24" height="72" rx="10" fill="#E3B37B" stroke="${INK}" stroke-width="3.4"/>
      <rect x="-16" y="10" width="32" height="14" rx="5" fill="#D8D2C8" stroke="${INK}" stroke-width="3"/>
      <path d="M-16,24 L16,24 L20,54 Q0,66 -20,54 Z" fill="#9EC9E2" stroke="${INK}" stroke-width="3.4"/>
    </g>`;
  }
  if (toolId === 'master_stamp') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="0" r="44" fill="#F6D16C" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="0" cy="0" r="32" fill="#FFF7DF" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="0,-20 6,-6 21,-6 9,3 14,18 0,9 -14,18 -9,3 -21,-6 -6,-6" fill="#E59B52" stroke="${INK}" stroke-width="2.2"/>
    </g>`;
  }
  // soft_mallet (rounded wooden toy mallet)
  return `<g transform="translate(${cx},${cy}) scale(${scale}) rotate(-22)">
    <rect x="-10" y="-8" width="20" height="74" rx="10" fill="#E6B778" stroke="${INK}" stroke-width="3.4"/>
    <rect x="-46" y="-44" width="92" height="44" rx="18" fill="#D49A62" stroke="${INK}" stroke-width="3.6"/>
    <rect x="-36" y="-36" width="72" height="12" rx="6" fill="#EAC18C" opacity="0.65"/>
  </g>`;
}

/**
 * Live 16:9 Tiny Carpenter Workbench Stage SVG
 * @param {{ toyId?: string, glazeId?: string, buildStep?: number, shelfView?: boolean, toysBuiltCount?: number }} [opts]
 */
function renderCarpenterWorkbenchStageSvg(opts = {}) {
  const toyId = opts.toyId || 'wooden_duck';
  const glazeId = opts.glazeId || 'honey_oak';
  const buildStep = Math.max(0, Math.min(3, Number(opts.buildStep ?? 0)));
  const shelfView = Boolean(opts.shelfView);
  const toysBuiltCount = Number(opts.toysBuiltCount || 0);

  const stepLabels = ['0/3 Parçalar Hazır', '1/3 Birleştirildi', '2/3 Pürüzsüzleşti', '3/3 Pastel Boyandı!'];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Minik Marangoz Ahşap Oyuncak Atölyesi">
    <defs>
      ${paperFilterDef('p106_paper')}
      <linearGradient id="p106_wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${shelfView ? '#F3ECE0' : '#FAF3E4'}"/>
        <stop offset="100%" stop-color="${shelfView ? '#E6DAC6' : '#EFE2CB'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p106_paper)">
      <rect width="1000" height="562" fill="url(#p106_wall)"/>
      <!-- Sunlit Atelier Window on Left -->
      <rect x="64" y="54" width="174" height="196" rx="22" fill="#DCEEFB" stroke="${INK}" stroke-width="3.8"/>
      <line x1="151" y1="54" x2="151" y2="250" stroke="${INK}" stroke-width="3.2"/>
      <line x1="64" y1="152" x2="238" y2="152" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="102" r="20" fill="#FBE082" stroke="${INK}" stroke-width="2.4"/>
      <!-- Pegboard with Rounded Safe Tools on Top Right -->
      <rect x="744" y="58" width="194" height="184" rx="20" fill="#F6E8D0" stroke="${INK}" stroke-width="3.4"/>
      ${drawCraftTool('soft_mallet', 804, 148, 0.56)}
      ${drawCraftTool('pastel_brush', 882, 148, 0.56)}
      <!-- Warm Wooden Workbench -->
      <rect x="86" y="378" width="828" height="44" rx="16" fill="#D9A36B" stroke="${INK}" stroke-width="4"/>
      <rect x="136" y="422" width="32" height="140" fill="#C28A54" stroke="${INK}" stroke-width="3.6"/>
      <rect x="832" y="422" width="32" height="140" fill="#C28A54" stroke="${INK}" stroke-width="3.6"/>
      <!-- Wooden Shavings / Cute Chips -->
      <path d="M236,374 Q248,360 262,374" fill="none" stroke="#EBC998" stroke-width="6" stroke-linecap="round"/>
      <path d="M726,374 Q742,358 756,374" fill="none" stroke="#EBC998" stroke-width="6" stroke-linecap="round"/>
      <!-- Active Wooden Toy in Center -->
      ${drawWoodenToy(toyId, glazeId, buildStep, 500, 304, 1.18)}
      <!-- Status Plaque -->
      <rect x="336" y="454" width="328" height="52" rx="16" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <text x="500" y="486" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="19" font-weight="800" fill="${INK}">${stepLabels[buildStep]} · ${toysBuiltCount} OYUNCAK</text>
    </g>
  </svg>`;
}

/**
 * @param {string} toyId
 */
function renderWoodenToyCardSvg(toyId) {
  const t = WOODEN_TOYS_4.find((x) => x.id === toyId) || WOODEN_TOYS_4[0];
  const glazeMap = { wooden_duck: 'honey_oak', mini_locomotive: 'sky_mint', star_rocket: 'berry_blush', bird_nest_house: 'lavender_sky' };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${t.nameTr}">
    <defs>${paperFilterDef(`p106_toy_${t.id}_paper`)}</defs>
    <g filter="url(#p106_toy_${t.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFF9F0" stroke="${INK}" stroke-width="4"/>
      ${drawWoodenToy(t.id, glazeMap[t.id] || 'honey_oak', 3, 120, 126, 0.84)}
    </g>
  </svg>`;
}

/**
 * @param {string} toolId
 */
function renderCraftToolCardSvg(toolId) {
  const tl = CRAFT_TOOLS_4.find((x) => x.id === toolId) || CRAFT_TOOLS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${tl.nameTr}">
    <defs>${paperFilterDef(`p106_tool_${tl.id}_paper`)}</defs>
    <g filter="url(#p106_tool_${tl.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFF9F0" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${tl.color}" opacity="0.24"/>
      ${drawCraftTool(tl.id, 120, 122, 1.15)}
    </g>
  </svg>`;
}

/**
 * Personalized 1200x800 Minik Usta Atölye Hatıra Kartı (.svg)
 * @param {{ childName?: string, toyId?: string, glazeId?: string, toysBuiltCount?: number, totalStars?: number, dateLabel?: string }} [opts]
 */
function buildTinyCarpenterCardSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kâşif').trim());
  const toy = WOODEN_TOYS_4.find((t) => t.id === opts.toyId) || WOODEN_TOYS_4[0];
  const glaze = WOOD_GLAZES_4.find((g) => g.id === opts.glazeId) || WOOD_GLAZES_4[0];
  const toysBuiltCount = Number(opts.toysBuiltCount || 1);
  const totalStars = Number(opts.totalStars || 10);
  const dateLabel = escapeXml(opts.dateLabel || new Date().toLocaleDateString('tr-TR'));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Minik Usta Atölye Hatıra Kartı">
    <defs>
      ${paperFilterDef('p106_card_paper')}
      <linearGradient id="p106_card_bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="100%" stop-color="#F6EBD7"/>
      </linearGradient>
    </defs>
    <g filter="url(#p106_card_paper)">
      <rect width="1200" height="800" fill="url(#p106_card_bg)"/>
      <rect x="34" y="34" width="1132" height="732" rx="36" fill="none" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="692" rx="26" fill="none" stroke="#D9A36B" stroke-width="3" stroke-dasharray="14 10"/>
      <!-- Header -->
      <text x="600" y="128" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="22" font-weight="800" fill="#9A6B3F" letter-spacing="2">BOYA · DUY · SÖYLE · SEZON 2 · ODA 56</text>
      <text x="600" y="190" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="48" font-weight="900" fill="${INK}">Minik Usta Atölye Hatıra Kartı</text>
      <!-- Child Name Banner -->
      <rect x="310" y="218" width="580" height="66" rx="20" fill="${glaze.accent}" stroke="${INK}" stroke-width="3.6"/>
      <text x="600" y="262" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="34" font-weight="900" fill="${INK}">${childName}</text>
      <!-- Centerpiece Crafted Wooden Toy -->
      <rect x="370" y="310" width="460" height="256" rx="28" fill="#FFFDF9" stroke="${INK}" stroke-width="3.6"/>
      ${drawWoodenToy(toy.id, glaze.id, 3, 600, 442, 1.15)}
      <!-- Golden Stamp Seal on Right -->
      ${drawCraftTool('master_stamp', 972, 438, 1.32)}
      <!-- Rounded Mallet on Left -->
      ${drawCraftTool('soft_mallet', 228, 438, 1.2)}
      <!-- Bottom Details -->
      <text x="600" y="622" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="26" font-weight="800" fill="${INK}">Eser: ${escapeXml(toy.nameTr)} · Renk: ${escapeXml(glaze.nameTr)}</text>
      <text x="600" y="668" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="21" font-weight="700" fill="#6B584A">Tamamlanan Oyuncak: ${toysBuiltCount} · Toplam Yıldız: ${totalStars} · Tarih: ${dateLabel}</text>
      <text x="600" y="714" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="700" fill="#8C735F">Sabırla birleştirdiğin ve sevgiyle boyadığın her ahşap oyuncak bir masal taşır.</text>
    </g>
  </svg>`;
}

/**
 * Wooden marimba chime cue
 * @param {number} [step]
 * @param {boolean} [soundOn]
 */
function playCarpenterChimeCue(step = 1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const chords = [
      [392.0, 493.88],
      [440.0, 554.37],
      [523.25, 659.25, 783.99],
    ];
    const notes = chords[Math.max(0, Math.min(2, step - 1))];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.34);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN woodworking completion narration
 * @param {string} toyId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakCarpenterLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack106Bundle() {
  return {
    packId: 106,
    slug: '106-minik-marangoz-ve-ahsap-oyuncak-v2',
    titleTr: 'Minik Marangoz & Ahşap Oyuncak Atölyesi UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_wood_workbench.svg', svg: renderCarpenterWorkbenchStageSvg({ toyId: 'wooden_duck', glazeId: 'honey_oak', buildStep: 3, shelfView: false, toysBuiltCount: 2 }) },
      { filename: 'scene_02_pastel_toy_display_shelf.svg', svg: renderCarpenterWorkbenchStageSvg({ toyId: 'star_rocket', glazeId: 'sky_mint', buildStep: 3, shelfView: true, toysBuiltCount: 4 }) },
      ...WOODEN_TOYS_4.map((t, i) => ({ filename: `toy_0${i + 1}_${t.id}.svg`, svg: renderWoodenToyCardSvg(t.id) })),
      ...CRAFT_TOOLS_4.map((tl, i) => ({ filename: `tool_0${i + 1}_${tl.id}.svg`, svg: renderCraftToolCardSvg(tl.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK106={CARPENTER_SCENES_2,WOODEN_TOYS_4,CRAFT_TOOLS_4,WOOD_GLAZES_4,renderCarpenterWorkbenchStageSvg,renderWoodenToyCardSvg,renderCraftToolCardSvg,buildTinyCarpenterCardSvg,playCarpenterChimeCue,exportPack106Bundle};

})();
// ---- 107-selale-ve-ahsap-su-carki-bahcesi-v2 (waterfall-waterwheel-garden-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 107 — Şelale & Ahşap Su Çarkı Bahçesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 waterwheel garden scenes,
// 4 wooden waterwheel designs, 4 brook & flow cards, live rotating 30-deg waterwheel stage, WebAudio brook marimba & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const WATERWHEEL_SCENES_2 = [
  {
    id: 'sunny_brook_waterwheel',
    titleTr: 'Güneşli Şelale & Su Çarkı Bahçesi',
    titleEn: 'Sunny Waterfall & Waterwheel Garden',
    subtitleTr: 'Su akışını seç, ahşap çarkı döndür ve berrak derenin sakin şarkısını dinle!',
  },
  {
    id: 'misty_lantern_creek',
    titleTr: 'Akşam Fenerli Nilüfer Deresi',
    titleEn: 'Evening Lantern Lily Creek',
    subtitleTr: 'Yumuşak akşam ışığında su damlacıkları çarkın kepçelerinde parıldıyor.',
  },
];

const WATERWHEEL_STYLES_4 = [
  {
    id: 'oak_wheel',
    nameTr: 'Sıcak Meşe Çarkı',
    nameEn: 'Warm Oak Wheel',
    rim: '#C88D55',
    paddle: '#E6B982',
    hub: '#F3D27A',
    noteTr: 'Sıcak meşe çarkı berrak suyun gücüyle usulca dönüyor!',
    noteEn: 'The warm oak waterwheel turns gently with clear brook energy!',
  },
  {
    id: 'blossom_wheel',
    nameTr: 'Çiçekli Bahar Çarkı',
    nameEn: 'Blossom Spring Wheel',
    rim: '#D98692',
    paddle: '#F6C5CE',
    hub: '#FCE18D',
    noteTr: 'Pembe bahar çiçekli çark dereye neşeli damlacıklar serpiyor!',
    noteEn: 'The spring blossom wheel splashes gentle sparkles across the stream!',
  },
  {
    id: 'moss_mill',
    nameTr: 'Yosunlu Orman Değirmeni',
    nameEn: 'Mossy Forest Mill',
    rim: '#7AA37D',
    paddle: '#B7D7B2',
    hub: '#E9C679',
    noteTr: 'Yosunlu orman çarkı temiz suyla doğaya dost bir güç üretiyor.',
    noteEn: 'The mossy forest wheel creates clean, nature-friendly motion.',
  },
  {
    id: 'rainbow_bucket',
    nameTr: 'Gökkuşağı Kepçe Çarkı',
    nameEn: 'Rainbow Bucket Wheel',
    rim: '#6D9DC5',
    paddle: '#F2CC6B',
    hub: '#F29A8C',
    noteTr: 'Renkli kepçeler suyu gökyüzüne kaldırıp şelale gibi bırakıyor!',
    noteEn: 'Colorful buckets lift the brook water and pour a playful cascade!',
  },
];

const WATER_FLOWS_4 = [
  {
    id: 'gentle_droplet',
    level: 1,
    nameTr: 'Sakin Damlacık',
    nameEn: 'Gentle Droplet',
    streamWidth: 32,
    accent: '#9ED2E6',
    freq: 440,
  },
  {
    id: 'clear_brook',
    level: 2,
    nameTr: 'Berrak Dere',
    nameEn: 'Clear Brook',
    streamWidth: 48,
    accent: '#78BAD8',
    freq: 523.25,
  },
  {
    id: 'joyful_cascade',
    level: 3,
    nameTr: 'Neşeli Şelale',
    nameEn: 'Joyful Cascade',
    streamWidth: 66,
    accent: '#549EC6',
    freq: 659.25,
  },
  {
    id: 'lily_pebble',
    level: 2,
    nameTr: 'Nilüfer & Çakıl',
    nameEn: 'Lily & River Pebbles',
    streamWidth: 50,
    accent: '#84B889',
    freq: 587.33,
  },
];

function drawWaterwheel(styleId, cx, cy, angleDeg = 0, scale = 1) {
  const st = WATERWHEEL_STYLES_4.find((w) => w.id === styleId) || WATERWHEEL_STYLES_4[0];
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315]
    .map(
      (deg) => `<g transform="rotate(${deg})">
        <rect x="-7" y="-114" width="14" height="114" rx="5" fill="${st.rim}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="-22" y="-134" width="44" height="24" rx="9" fill="${st.paddle}" stroke="${INK}" stroke-width="3"/>
      </g>`,
    )
    .join('');

  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <g transform="rotate(${angleDeg})">
      ${spokes}
      <circle cx="0" cy="0" r="96" fill="none" stroke="${st.rim}" stroke-width="18"/>
      <circle cx="0" cy="0" r="105" fill="none" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="0" cy="0" r="87" fill="none" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="0" cy="0" r="26" fill="${st.hub}" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="0" cy="0" r="9" fill="#FFF8E8" stroke="${INK}" stroke-width="2.4"/>
    </g>
  </g>`;
}

/**
 * Live 16:9 Waterfall & Waterwheel Garden Stage SVG
 * @param {{ wheelStyleId?: string, flowId?: string, angleDeg?: number, evening?: boolean, spunCount?: number }} [opts]
 */
function renderWaterwheelStageSvg(opts = {}) {
  const wheelStyleId = opts.wheelStyleId || 'oak_wheel';
  const flow = WATER_FLOWS_4.find((f) => f.id === opts.flowId) || WATER_FLOWS_4[1];
  const angleDeg = Number(opts.angleDeg || 0);
  const evening = Boolean(opts.evening);
  const spunCount = Number(opts.spunCount || 0);

  const skyTop = evening ? '#3A4A6B' : '#D9EFFC';
  const skyBot = evening ? '#6D7FA1' : '#FFF7E4';
  const hillBack = evening ? '#5B7C65' : '#A9CF9E';
  const hillFront = evening ? '#4A6B56' : '#8FBF86';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Şelale ve Ahşap Su Çarkı Bahçesi Sahnesi">
    <defs>
      ${paperFilterDef('p107_paper')}
      <linearGradient id="p107_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p107_paper)">
      <rect width="1000" height="562" fill="url(#p107_sky)"/>
      ${
        evening
          ? `<circle cx="848" cy="96" r="40" fill="#FCE59B" stroke="${INK}" stroke-width="3.2"/>
             <circle cx="712" cy="74" r="4.5" fill="#FFF7D6"/><circle cx="776" cy="126" r="4" fill="#FFF7D6"/>`
          : `<circle cx="848" cy="92" r="44" fill="#FBE082" stroke="${INK}" stroke-width="3.4"/>
             <ellipse cx="640" cy="96" rx="68" ry="24" fill="#FFFFFF" opacity="0.9" stroke="${INK}" stroke-width="2.4"/>`
      }
      <!-- Layered Hills & Mossy Waterfall Cliff on Left -->
      <path d="M0,340 Q280,270 540,330 T1000,320 L1000,562 L0,562 Z" fill="${hillBack}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M0,154 L268,154 Q306,154 316,204 L344,412 L0,412 Z" fill="#C4B5A0" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,154 Q134,126 276,156 Q244,186 154,180 Q68,192 0,174 Z" fill="${hillFront}" stroke="${INK}" stroke-width="3.2"/>
      <!-- Wooden Water Chute & Flowing Cascade -->
      <path d="M210,164 L424,184 L424,210 L210,192 Z" fill="#B9824E" stroke="${INK}" stroke-width="3.4"/>
      <path d="M216,170 L416,188 C452,194 468,232 468,396 L${468 - flow.streamWidth},396 C${468 - flow.streamWidth},248 430,206 406,200 L216,184 Z" fill="${flow.accent}" opacity="0.86" stroke="${INK}" stroke-width="2.8"/>
      <!-- Calm Brook Pool -->
      <path d="M0,412 Q260,388 520,408 T1000,404 L1000,562 L0,562 Z" fill="#7AC0DC" stroke="${INK}" stroke-width="3.6"/>
      <path d="M180,466 Q260,454 340,466" fill="none" stroke="#E4F5FC" stroke-width="5" stroke-linecap="round"/>
      <path d="M620,458 Q720,444 820,458" fill="none" stroke="#E4F5FC" stroke-width="5" stroke-linecap="round"/>
      <!-- Smooth River Pebbles & Lily Pad -->
      <ellipse cx="148" cy="494" rx="34" ry="18" fill="#D5C8B8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="148" cy="466" rx="24" ry="14" fill="#E6D9C7" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="148" cy="444" rx="15" ry="10" fill="#F2E7D8" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="792" cy="488" rx="46" ry="20" fill="#82B67B" stroke="${INK}" stroke-width="3"/>
      <circle cx="796" cy="480" r="11" fill="#F7C7D4" stroke="${INK}" stroke-width="2.4"/>
      <!-- Wooden Mill Support A-Frame & Rotating Waterwheel -->
      <path d="M510,414 L568,284 L626,414" fill="none" stroke="#8C5F3B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M510,414 L568,284 L626,414" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      ${drawWaterwheel(wheelStyleId, 568, 286, angleDeg, 1.02)}
      <!-- Splash Droplets -->
      <circle cx="448" cy="382" r="9" fill="#E9F8FE" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="486" cy="396" r="7" fill="#E9F8FE" stroke="${INK}" stroke-width="2"/>
      <circle cx="426" cy="398" r="6" fill="#E9F8FE" stroke="${INK}" stroke-width="2"/>
      <!-- Quiet Wooden Counter Plaque -->
      <rect x="356" y="486" width="288" height="48" rx="15" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <text x="500" y="516" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${flow.nameTr.toUpperCase()} · ${spunCount} DÖNÜŞ</text>
    </g>
  </svg>`;
}

/**
 * @param {string} styleId
 */
function renderWaterwheelCardSvg(styleId) {
  const st = WATERWHEEL_STYLES_4.find((w) => w.id === styleId) || WATERWHEEL_STYLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(`p107_w_${st.id}_paper`)}</defs>
    <g filter="url(#p107_w_${st.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="78" fill="${st.paddle}" opacity="0.22"/>
      ${drawWaterwheel(st.id, 120, 120, 15, 0.62)}
    </g>
  </svg>`;
}

/**
 * @param {string} flowId
 */
function renderWaterFlowCardSvg(flowId) {
  const fl = WATER_FLOWS_4.find((f) => f.id === flowId) || WATER_FLOWS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${fl.nameTr}">
    <defs>${paperFilterDef(`p107_fl_${fl.id}_paper`)}</defs>
    <g filter="url(#p107_fl_${fl.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <path d="M120,44 C154,92 172,124 172,146 A52,52 0 1,1 68,146 C68,124 86,92 120,44 Z" fill="${fl.accent}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="102" cy="134" rx="10" ry="18" fill="#FFFFFF" opacity="0.72" transform="rotate(-18 102 134)"/>
    </g>
  </svg>`;
}

/**
 * Gentle brook droplet marimba cue
 * @param {number} [level]
 * @param {boolean} [soundOn]
 */
function playWaterwheelCue(level = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = level >= 3 ? [440, 523.25, 659.25, 783.99] : level === 2 ? [392, 493.88, 587.33] : [392, 440];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN nature brook narration
 * @param {string} styleId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakWaterwheelLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack107Bundle() {
  return {
    packId: 107,
    slug: '107-selale-ve-ahsap-su-carki-bahcesi-v2',
    titleTr: 'Şelale & Ahşap Su Çarkı Bahçesi UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_brook_waterwheel.svg', svg: renderWaterwheelStageSvg({ wheelStyleId: 'oak_wheel', flowId: 'clear_brook', angleDeg: 30, evening: false, spunCount: 4 }) },
      { filename: 'scene_02_misty_lantern_creek.svg', svg: renderWaterwheelStageSvg({ wheelStyleId: 'blossom_wheel', flowId: 'joyful_cascade', angleDeg: 60, evening: true, spunCount: 7 }) },
      ...WATERWHEEL_STYLES_4.map((w, i) => ({ filename: `wheel_0${i + 1}_${w.id}.svg`, svg: renderWaterwheelCardSvg(w.id) })),
      ...WATER_FLOWS_4.map((f, i) => ({ filename: `flow_0${i + 1}_${f.id}.svg`, svg: renderWaterFlowCardSvg(f.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK107={WATERWHEEL_SCENES_2,WATERWHEEL_STYLES_4,WATER_FLOWS_4,renderWaterwheelStageSvg,renderWaterwheelCardSvg,renderWaterFlowCardSvg,playWaterwheelCue,exportPack107Bundle};

})();
// ---- 108-bambu-ruzgar-cani-ve-ses-bahcesi-v2 (bamboo-wind-chime-garden-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 108 — Bambu Rüzgâr Çanı & Ses Bahçesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 bamboo wind chime garden scenes,
// 4 chime materials, 4 wind catcher tags, live swaying pentatonic wind chime stage, WebAudio chime synthesizer & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const WIND_CHIME_SCENES_2 = [
  {
    id: 'sunny_bamboo_courtyard',
    titleTr: 'Güneşli Bambu Rüzgâr Çanı Bahçesi',
    titleEn: 'Sunny Bamboo Wind Chime Garden',
    subtitleTr: 'Çan borularına tek tek dokun ya da sakin bir esinti gönderip rüzgâr melodisini dinle!',
  },
  {
    id: 'golden_sunset_breeze',
    titleTr: 'Altın Gün Batımı Ses Köşesi',
    titleEn: 'Golden Sunset Sound Corner',
    subtitleTr: 'Akşam melteminde sallanan bambu çanları bahçeye huzurlu notalar fısıldıyor.',
  },
];

const CHIME_MATERIALS_4 = [
  {
    id: 'golden_bamboo',
    nameTr: 'Altın Bambu',
    nameEn: 'Golden Bamboo',
    tubeFill: '#E5C67E',
    tubeShade: '#CCA656',
    topFill: '#B68952',
    noteTr: 'Altın bambu borular esintiyle yumuşacık bir orman melodisi çaldı!',
    noteEn: 'Golden bamboo tubes played a warm forest breeze melody!',
  },
  {
    id: 'pastel_ceramic',
    nameTr: 'Pastel Seramik',
    nameEn: 'Pastel Ceramic',
    tubeFill: '#A7D0E4',
    tubeShade: '#7FB2CC',
    topFill: '#F2B8B0',
    noteTr: 'Pastel seramik çanlar gökyüzü gibi berrak ve sakin çınladı!',
    noteEn: 'Pastel ceramic chimes rang clear and calm like the morning sky!',
  },
  {
    id: 'sea_shell',
    nameTr: 'Sedef Deniz Kabuğu',
    nameEn: 'Pearl Seashell',
    tubeFill: '#F7D6DE',
    tubeShade: '#E6AEBD',
    topFill: '#E7C58B',
    noteTr: 'Deniz kabuğu çanları kıyının ılık meltemini bahçeye taşıdı!',
    noteEn: 'Seashell chimes brought a soft seaside breeze into our garden!',
  },
  {
    id: 'wood_star',
    nameTr: 'Yıldızlı Ahşap',
    nameEn: 'Starry Wood',
    tubeFill: '#B9D6B0',
    tubeShade: '#8FB585',
    topFill: '#D49A64',
    noteTr: 'Yıldızlı ahşap çanlar ksilofon gibi neşeli notalar söyledi!',
    noteEn: 'Starry wooden chimes sang cheerful xylophone notes in the wind!',
  },
];

const WIND_TAGS_4 = [
  { id: 'paper_crane', nameTr: 'Kâğıt Turna', nameEn: 'Paper Crane', fill: '#FFF4DA' },
  { id: 'green_leaf', nameTr: 'Yeşil Yaprak', nameEn: 'Green Leaf', fill: '#A7D39C' },
  { id: 'cloud_heart', nameTr: 'Bulut Kalp', nameEn: 'Cloud Heart', fill: '#F4B8C4' },
  { id: 'sun_ribbon', nameTr: 'Güneş Kurdelesi', nameEn: 'Sun Ribbon', fill: '#F7D57E' },
];

const CHIME_TUBES_4 = [
  { idx: 0, labelTr: 'Do', freq: 523.25, height: 158 },
  { idx: 1, labelTr: 'Re', freq: 587.33, height: 140 },
  { idx: 2, labelTr: 'Mi', freq: 659.25, height: 124 },
  { idx: 3, labelTr: 'Sol', freq: 783.99, height: 106 },
];

function drawWindTag(tagId, cx, cy, scale = 1) {
  const tg = WIND_TAGS_4.find((t) => t.id === tagId) || WIND_TAGS_4[0];
  let glyph = '';
  if (tagId === 'green_leaf') {
    glyph = `<path d="M0,-30 C24,-12 24,18 0,34 C-24,18 -24,-12 0,-30 Z" fill="${tg.fill}" stroke="${INK}" stroke-width="3"/>
      <line x1="0" y1="-22" x2="0" y2="30" stroke="${INK}" stroke-width="2.2"/>`;
  } else if (tagId === 'cloud_heart') {
    glyph = `<path d="M0,28 C-30,8 -32,-18 -14,-24 C-4,-27 0,-18 0,-12 C0,-18 4,-27 14,-24 C32,-18 30,8 0,28 Z" fill="${tg.fill}" stroke="${INK}" stroke-width="3"/>`;
  } else if (tagId === 'sun_ribbon') {
    glyph = `<circle cx="0" cy="-4" r="22" fill="${tg.fill}" stroke="${INK}" stroke-width="3"/>
      <path d="M-10,16 L-16,44 L0,36 L16,44 L10,16" fill="#F29E8E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else {
    glyph = `<polygon points="0,-28 28,4 0,16 -28,4" fill="${tg.fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="0,4 16,32 0,22 -16,32" fill="#F6D585" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${glyph}</g>`;
}

/**
 * Live 16:9 Bamboo Wind Chime Garden Stage SVG
 * @param {{ materialId?: string, tagId?: string, activeTube?: number, swayDeg?: number, sunset?: boolean, playedCount?: number }} [opts]
 */
function renderWindChimeStageSvg(opts = {}) {
  const mat = CHIME_MATERIALS_4.find((m) => m.id === opts.materialId) || CHIME_MATERIALS_4[0];
  const tagId = opts.tagId || 'green_leaf';
  const activeTube = typeof opts.activeTube === 'number' ? opts.activeTube : -1;
  const swayDeg = Number(opts.swayDeg || 0);
  const sunset = Boolean(opts.sunset);
  const playedCount = Number(opts.playedCount || 0);

  const skyTop = sunset ? '#F3B88C' : '#D9F0E6';
  const skyBot = sunset ? '#FCE6B8' : '#FFF8E8';

  const tubesMarkup = CHIME_TUBES_4.map((t, i) => {
    const x = -96 + i * 64;
    const isHit = activeTube === i;
    const tilt = swayDeg + (isHit ? (i % 2 === 0 ? -7 : 7) : 0);
    return `<g transform="translate(${x},0) rotate(${tilt})">
      <line x1="0" y1="0" x2="0" y2="34" stroke="${INK}" stroke-width="2.6"/>
      <rect x="-15" y="34" width="30" height="${t.height}" rx="12" fill="${isHit ? '#FFF5C4' : mat.tubeFill}" stroke="${INK}" stroke-width="3.4"/>
      <line x1="-14" y1="${34 + t.height * 0.48}" x2="14" y2="${34 + t.height * 0.48}" stroke="${mat.tubeShade}" stroke-width="4"/>
      <text x="0" y="${34 + t.height - 14}" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="14" font-weight="800" fill="${INK}">${t.labelTr}</text>
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Bambu Rüzgâr Çanı Sahnesi">
    <defs>
      ${paperFilterDef('p108_paper')}
      <linearGradient id="p108_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p108_paper)">
      <rect width="1000" height="562" fill="url(#p108_sky)"/>
      <circle cx="836" cy="108" r="46" fill="${sunset ? '#F5A66E' : '#FBE082'}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Bamboo Stalks on Left & Right -->
      <rect x="64" y="40" width="24" height="522" rx="10" fill="#8DBB82" stroke="${INK}" stroke-width="3.4"/>
      <rect x="104" y="90" width="20" height="472" rx="9" fill="#A8CE9A" stroke="${INK}" stroke-width="3.2"/>
      <rect x="896" y="54" width="24" height="508" rx="10" fill="#8DBB82" stroke="${INK}" stroke-width="3.4"/>
      <!-- Garden Hill -->
      <path d="M0,458 Q280,418 520,446 T1000,438 L1000,562 L0,562 Z" fill="#A9CFA0" stroke="${INK}" stroke-width="3.4"/>
      <!-- Horizontal Wooden Pergola Beam -->
      <rect x="180" y="52" width="640" height="28" rx="12" fill="#C48F59" stroke="${INK}" stroke-width="3.8"/>
      <!-- Hanging Wind Chime Assembly -->
      <g transform="translate(500,80)">
        <line x1="0" y1="0" x2="0" y2="44" stroke="${INK}" stroke-width="3.4"/>
        <ellipse cx="0" cy="54" rx="134" ry="22" fill="${mat.topFill}" stroke="${INK}" stroke-width="3.8"/>
        <g transform="translate(0,68)">
          ${tubesMarkup}
          <!-- Center Striker & Wind Catcher Tag -->
          <g transform="rotate(${swayDeg * 1.4})">
            <line x1="0" y1="0" x2="0" y2="194" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="0" cy="112" r="14" fill="#E8B872" stroke="${INK}" stroke-width="3"/>
            ${drawWindTag(tagId, 0, 224, 1.08)}
          </g>
        </g>
      </g>
      <!-- Soft Breeze Ribbons -->
      <path d="M210,238 Q266,222 314,238" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.78"/>
      <path d="M686,274 Q746,258 798,274" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.78"/>
      <!-- Quiet Counter Plaque -->
      <rect x="352" y="486" width="296" height="48" rx="15" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
      <text x="500" y="516" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${mat.nameTr.toUpperCase()} · ${playedCount} MELODİ</text>
    </g>
  </svg>`;
}

/**
 * @param {string} materialId
 */
function renderChimeMaterialCardSvg(materialId) {
  const mat = CHIME_MATERIALS_4.find((m) => m.id === materialId) || CHIME_MATERIALS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${mat.nameTr}">
    <defs>${paperFilterDef(`p108_m_${mat.id}_paper`)}</defs>
    <g filter="url(#p108_m_${mat.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="120" cy="54" rx="68" ry="14" fill="${mat.topFill}" stroke="${INK}" stroke-width="3.4"/>
      <rect x="68" y="72" width="24" height="114" rx="10" fill="${mat.tubeFill}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="108" y="72" width="24" height="96" rx="10" fill="${mat.tubeFill}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="148" y="72" width="24" height="78" rx="10" fill="${mat.tubeFill}" stroke="${INK}" stroke-width="3.2"/>
    </g>
  </svg>`;
}

/**
 * @param {string} tagId
 */
function renderWindTagCardSvg(tagId) {
  const tg = WIND_TAGS_4.find((t) => t.id === tagId) || WIND_TAGS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${tg.nameTr}">
    <defs>${paperFilterDef(`p108_t_${tg.id}_paper`)}</defs>
    <g filter="url(#p108_t_${tg.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <line x1="120" y1="30" x2="120" y2="86" stroke="${INK}" stroke-width="3"/>
      ${drawWindTag(tg.id, 120, 126, 1.55)}
    </g>
  </svg>`;
}

/**
 * Play a single chime tube or full 4-note gentle breeze arpeggio
 * @param {number} [tubeIdx] - 0..3 for single tube, or -1 for full breeze arpeggio
 * @param {boolean} [soundOn]
 */
function playWindChimeCue(tubeIdx = -1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const list = tubeIdx >= 0 && tubeIdx < CHIME_TUBES_4.length ? [CHIME_TUBES_4[tubeIdx].freq] : CHIME_TUBES_4.map((t) => t.freq);
    list.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.13;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.58);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN wind chime narration
 * @param {string} materialId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakWindChimeLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack108Bundle() {
  return {
    packId: 108,
    slug: '108-bambu-ruzgar-cani-ve-ses-bahcesi-v2',
    titleTr: 'Bambu Rüzgâr Çanı & Ses Bahçesi UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_bamboo_courtyard.svg', svg: renderWindChimeStageSvg({ materialId: 'golden_bamboo', tagId: 'green_leaf', activeTube: 1, swayDeg: 4, sunset: false, playedCount: 5 }) },
      { filename: 'scene_02_golden_sunset_breeze.svg', svg: renderWindChimeStageSvg({ materialId: 'pastel_ceramic', tagId: 'paper_crane', activeTube: 2, swayDeg: -5, sunset: true, playedCount: 8 }) },
      ...CHIME_MATERIALS_4.map((m, i) => ({ filename: `chime_0${i + 1}_${m.id}.svg`, svg: renderChimeMaterialCardSvg(m.id) })),
      ...WIND_TAGS_4.map((t, i) => ({ filename: `tag_0${i + 1}_${t.id}.svg`, svg: renderWindTagCardSvg(t.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK108={WIND_CHIME_SCENES_2,CHIME_MATERIALS_4,WIND_TAGS_4,CHIME_TUBES_4,renderWindChimeStageSvg,renderChimeMaterialCardSvg,renderWindTagCardSvg,playWindChimeCue,exportPack108Bundle};

})();
// ---- 109-kuru-yaprak-defteri-ve-doga-herbaryumu-v2 (pressed-leaf-herbarium-book-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 109 — Kuru Yaprak Defteri & Doğa Herbaryumu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 open herbarium notebook scenes,
// 4 pressed botanical leaves, 4 botanical wax/washi stamps, live pressed notebook stage,
// WebAudio page chime, TR/EN botany speech & downloadable 1200x800 Doğa Herbaryumu Hatıra Sayfası (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const HERBARIUM_SCENES_2 = [
  {
    id: 'sunny_botany_desk',
    titleTr: 'Güneşli Doğa Herbaryumu Masası',
    titleEn: 'Sunny Nature Herbarium Desk',
    subtitleTr: 'Yapraklarını seçip açık defterine presle, damganı bas ve 1200×800 herbaryum sayfanı indir!',
  },
  {
    id: 'autumn_leaf_press_corner',
    titleTr: 'Sonbahar Yaprak Presi Köşesi',
    titleEn: 'Autumn Leaf Press Corner',
    subtitleTr: 'Her kurutulmuş yaprak ormandaki bir mevsimin sıcacık hatırasını saklar.',
  },
];

const BOTANICAL_LEAVES_4 = [
  {
    id: 'maple_leaf',
    nameTr: 'Akçaağaç Yaprağı',
    nameEn: 'Maple Leaf',
    fill: '#E58E65',
    vein: '#A55132',
    noteTr: 'Tarçın rengi akçaağaç yaprağı defterine yıldız gibi yerleşti!',
    noteEn: 'The cinnamon maple leaf pressed onto your page like an autumn star!',
  },
  {
    id: 'oak_leaf',
    nameTr: 'Meşe Yaprağı',
    nameEn: 'Oak Leaf',
    fill: '#D8A85B',
    vein: '#94682A',
    noteTr: 'Dalgalı kenarlı altın meşe yaprağı güçlü ormanların sembolüdür.',
    noteEn: 'The wavy golden oak leaf is a gentle symbol of strong forests.',
  },
  {
    id: 'ginkgo_leaf',
    nameTr: 'Ginkgo Yelpaze Yaprağı',
    nameEn: 'Ginkgo Fan Leaf',
    fill: '#F2D16B',
    vein: '#AE8B2D',
    noteTr: 'Altın yelpaze biçimli ginkgo yaprağı güneş ışığı gibi parlıyor!',
    noteEn: 'The golden fan-shaped ginkgo leaf glows like warm afternoon sun!',
  },
  {
    id: 'fern_leaf',
    nameTr: 'Yeşil Eğrelti Otu',
    nameEn: 'Forest Fern Frond',
    fill: '#89B882',
    vein: '#4A7545',
    noteTr: 'Dantel gibi yeşil eğrelti otu yaprağı herbaryumuna bahar getirdi!',
    noteEn: 'The lacy green fern frond brought fresh spring calm to your book!',
  },
];

const BOTANICAL_STAMPS_4 = [
  { id: 'autumn_seal', nameTr: 'Sonbahar Mührü', nameEn: 'Autumn Seal', color: '#D97B59' },
  { id: 'daisy_tape', nameTr: 'Papatya Bandı', nameEn: 'Daisy Washi Tape', color: '#F3D37A' },
  { id: 'gold_pinecone', nameTr: 'Altın Kozalak', nameEn: 'Golden Pinecone', color: '#C48F59' },
  { id: 'butterfly_tag', nameTr: 'Kelebek Etiketi', nameEn: 'Butterfly Tag', color: '#9AC5DF' },
];

function drawBotanicalLeaf(leafId, cx, cy, scale = 1, rot = 0) {
  const lf = BOTANICAL_LEAVES_4.find((l) => l.id === leafId) || BOTANICAL_LEAVES_4[0];
  let shape = '';
  if (leafId === 'ginkgo_leaf') {
    shape = `
      <path d="M0,48 L0,16 C-48,4 -56,-34 -34,-50 C-18,-58 -6,-42 0,-30 C6,-42 18,-58 34,-50 C56,-34 48,4 0,16 Z" fill="${lf.fill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="16" x2="-22" y2="-36" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="16" x2="22" y2="-36" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="16" x2="0" y2="-28" stroke="${lf.vein}" stroke-width="2"/>
    `;
  } else if (leafId === 'oak_leaf') {
    shape = `
      <path d="M0,54 L0,36 C-26,34 -36,16 -22,6 C-38,-2 -34,-24 -16,-24 C-22,-42 -8,-58 0,-58 C8,-58 22,-42 16,-24 C34,-24 38,-2 22,6 C36,16 26,34 0,36 Z" fill="${lf.fill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="52" x2="0" y2="-46" stroke="${lf.vein}" stroke-width="2.4"/>
      <line x1="0" y1="12" x2="-18" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="12" x2="18" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
    `;
  } else if (leafId === 'fern_leaf') {
    shape = `
      <line x1="0" y1="54" x2="0" y2="-54" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      ${[-38, -20, -2, 16, 32]
        .map((y, idx) => {
          const w = 14 + (4 - Math.abs(idx - 2)) * 8;
          return `<ellipse cx="-${w * 0.72}" cy="${y}" rx="${w * 0.72}" ry="7.5" fill="${lf.fill}" stroke="${INK}" stroke-width="2.2" transform="rotate(-16 -${w * 0.72} ${y})"/>
            <ellipse cx="${w * 0.72}" cy="${y}" rx="${w * 0.72}" ry="7.5" fill="${lf.fill}" stroke="${INK}" stroke-width="2.2" transform="rotate(16 ${w * 0.72} ${y})"/>`;
        })
        .join('')}
    `;
  } else {
    // maple_leaf
    shape = `
      <path d="M0,56 L0,28 L-34,34 L-24,14 L-50,0 L-22,-10 L-32,-34 L-10,-24 L0,-56 L10,-24 L32,-34 L22,-10 L50,0 L24,14 L34,34 L0,28 Z" fill="${lf.fill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="52" x2="0" y2="-42" stroke="${lf.vein}" stroke-width="2.4"/>
      <line x1="0" y1="8" x2="-34" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="8" x2="34" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
    `;
  }
  return `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${scale})">${shape}</g>`;
}

function drawBotanicalStamp(stampId, cx, cy, scale = 1) {
  const st = BOTANICAL_STAMPS_4.find((s) => s.id === stampId) || BOTANICAL_STAMPS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="0" cy="0" r="38" fill="${st.color}" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="0" cy="0" r="28" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2" stroke-dasharray="5 4"/>
    <polygon points="0,-16 5,-5 17,-5 7,3 11,15 0,8 -11,15 -7,3 -17,-5 -5,-5" fill="${st.color}" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

/**
 * Live 16:9 Pressed Leaf Herbarium Notebook Stage SVG
 * @param {{ pressedLeaves?: string[], stampId?: string, autumnDesk?: boolean, pagesDownloaded?: number }} [opts]
 */
function renderHerbariumDeskStageSvg(opts = {}) {
  const pressedLeaves =
    Array.isArray(opts.pressedLeaves) && opts.pressedLeaves.length > 0
      ? opts.pressedLeaves.slice(0, 4)
      : ['maple_leaf', 'ginkgo_leaf'];
  const stampId = opts.stampId || 'autumn_seal';
  const autumnDesk = Boolean(opts.autumnDesk);
  const pagesDownloaded = Number(opts.pagesDownloaded || 0);

  const slots = [
    { x: 300, y: 210, rot: -10 },
    { x: 430, y: 344, rot: 8 },
    { x: 602, y: 214, rot: 12 },
    { x: 710, y: 348, rot: -8 },
  ];

  const leafMarkup = pressedLeaves
    .map((lid, idx) => {
      const sl = slots[idx % slots.length];
      return `<g>
        <rect x="${sl.x - 42}" y="${sl.y + 30}" width="84" height="16" rx="5" fill="#F3D999" opacity="0.88" stroke="${INK}" stroke-width="2" transform="rotate(${sl.rot * 0.4} ${sl.x} ${sl.y + 38})"/>
        ${drawBotanicalLeaf(lid, sl.x, sl.y, 1.05, sl.rot)}
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Kuru Yaprak Defteri ve Doğa Herbaryumu">
    <defs>
      ${paperFilterDef('p109_paper')}
      <linearGradient id="p109_desk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${autumnDesk ? '#E9D4B5' : '#EFE3CE'}"/>
        <stop offset="100%" stop-color="${autumnDesk ? '#D9BA92' : '#E2D0B4'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p109_paper)">
      <rect width="1000" height="562" fill="url(#p109_desk)"/>
      <!-- Open Herbarium Book Cover & Cream Pages -->
      <rect x="134" y="54" width="732" height="444" rx="28" fill="#8C6245" stroke="${INK}" stroke-width="4.2"/>
      <rect x="156" y="72" width="340" height="408" rx="14" fill="#FFFDF6" stroke="${INK}" stroke-width="3.2"/>
      <rect x="504" y="72" width="340" height="408" rx="14" fill="#FFFDF6" stroke="${INK}" stroke-width="3.2"/>
      <line x1="500" y1="72" x2="500" y2="480" stroke="${INK}" stroke-width="3.4"/>
      <!-- Soft Notebook Lines -->
      <line x1="184" y1="430" x2="464" y2="430" stroke="#DDD2C0" stroke-width="2.4"/>
      <line x1="534" y1="430" x2="814" y2="430" stroke="#DDD2C0" stroke-width="2.4"/>
      <!-- Pressed Leaves on Open Pages -->
      ${leafMarkup}
      <!-- Chosen Botanical Stamp -->
      ${drawBotanicalStamp(stampId, 774, 146, 0.96)}
      <!-- Bottom Notebook Label -->
      <rect x="336" y="498" width="328" height="44" rx="14" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${pressedLeaves.length}/4 YAPRAK · ${pagesDownloaded} HERBARYUM SAYFASI</text>
    </g>
  </svg>`;
}

/**
 * @param {string} leafId
 */
function renderBotanicalLeafCardSvg(leafId) {
  const lf = BOTANICAL_LEAVES_4.find((l) => l.id === leafId) || BOTANICAL_LEAVES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${lf.nameTr}">
    <defs>${paperFilterDef(`p109_lf_${lf.id}_paper`)}</defs>
    <g filter="url(#p109_lf_${lf.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${lf.fill}" opacity="0.22"/>
      ${drawBotanicalLeaf(lf.id, 120, 122, 1.32, 0)}
    </g>
  </svg>`;
}

/**
 * @param {string} stampId
 */
function renderBotanicalStampCardSvg(stampId) {
  const st = BOTANICAL_STAMPS_4.find((s) => s.id === stampId) || BOTANICAL_STAMPS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(`p109_st_${st.id}_paper`)}</defs>
    <g filter="url(#p109_st_${st.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      ${drawBotanicalStamp(st.id, 120, 120, 1.65)}
    </g>
  </svg>`;
}

/**
 * Personalized 1200x800 Doğa Herbaryumu Hatıra Sayfası (.svg)
 * @param {{ childName?: string, pressedLeaves?: string[], stampId?: string, totalStars?: number, dateLabel?: string }} [opts]
 */
function buildHerbariumPageSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Doğa Kâşifi').trim());
  const leaves =
    Array.isArray(opts.pressedLeaves) && opts.pressedLeaves.length > 0
      ? opts.pressedLeaves.slice(0, 4)
      : ['maple_leaf', 'oak_leaf', 'ginkgo_leaf', 'fern_leaf'];
  const stamp = BOTANICAL_STAMPS_4.find((s) => s.id === opts.stampId) || BOTANICAL_STAMPS_4[0];
  const totalStars = Number(opts.totalStars || 10);
  const dateLabel = escapeXml(opts.dateLabel || new Date().toLocaleDateString('tr-TR'));

  const leafSlots = [240, 480, 720, 960];
  const leafCards = leaves
    .map((lid, idx) => {
      const lf = BOTANICAL_LEAVES_4.find((l) => l.id === lid) || BOTANICAL_LEAVES_4[0];
      const cx = leafSlots[idx % leafSlots.length];
      return `<g>
        <rect x="${cx - 94}" y="308" width="188" height="244" rx="24" fill="#FFFDF8" stroke="${INK}" stroke-width="3.2"/>
        ${drawBotanicalLeaf(lf.id, cx, 412, 1.15, idx % 2 === 0 ? -6 : 6)}
        <text x="${cx}" y="528" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="16" font-weight="800" fill="${INK}">${escapeXml(lf.nameTr)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Doğa Herbaryumu Hatıra Sayfası">
    <defs>
      ${paperFilterDef('p109_page_paper')}
      <linearGradient id="p109_page_bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="100%" stop-color="#F4EAD7"/>
      </linearGradient>
    </defs>
    <g filter="url(#p109_page_paper)">
      <rect width="1200" height="800" fill="url(#p109_page_bg)"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="none" stroke="${INK}" stroke-width="4.8"/>
      <rect x="54" y="54" width="1092" height="692" rx="24" fill="none" stroke="#B68952" stroke-width="2.6" stroke-dasharray="12 8"/>
      <text x="600" y="124" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="21" font-weight="800" fill="#8C6245" letter-spacing="2">BOYA · DUY · SÖYLE · SEZON 2 · ODA 59 · 1.300+ SVG</text>
      <text x="600" y="186" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="46" font-weight="900" fill="${INK}">Doğa Herbaryumu Hatıra Sayfası</text>
      <rect x="320" y="214" width="560" height="62" rx="18" fill="#F6E5C6" stroke="${INK}" stroke-width="3.4"/>
      <text x="600" y="255" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="32" font-weight="900" fill="${INK}">${childName}</text>
      ${leafCards}
      ${drawBotanicalStamp(stamp.id, 1054, 152, 1.18)}
      <text x="600" y="624" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="24" font-weight="800" fill="${INK}">Preslenen Yaprak: ${leaves.length}/4 · Damga: ${escapeXml(stamp.nameTr)}</text>
      <text x="600" y="670" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="20" font-weight="700" fill="#6B584A">Toplam Yıldız: ${totalStars} · Tarih: ${dateLabel}</text>
      <text x="600" y="714" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="700" fill="#8C735F">Doğanın her yaprağı merakla bakan gözlere sakin bir hikâye anlatır.</text>
    </g>
  </svg>`;
}

/**
 * Soft botanical press chime
 * @param {boolean} [soundOn]
 */
function playHerbariumPressCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [493.88, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.1, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN botanical leaf narration
 * @param {string} leafId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakHerbariumLeafLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack109Bundle() {
  return {
    packId: 109,
    slug: '109-kuru-yaprak-defteri-ve-doga-herbaryumu-v2',
    titleTr: 'Kuru Yaprak Defteri & Doğa Herbaryumu UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_botany_desk.svg', svg: renderHerbariumDeskStageSvg({ pressedLeaves: ['maple_leaf', 'oak_leaf', 'ginkgo_leaf'], stampId: 'autumn_seal', autumnDesk: false, pagesDownloaded: 2 }) },
      { filename: 'scene_02_autumn_leaf_press_corner.svg', svg: renderHerbariumDeskStageSvg({ pressedLeaves: ['maple_leaf', 'oak_leaf', 'ginkgo_leaf', 'fern_leaf'], stampId: 'gold_pinecone', autumnDesk: true, pagesDownloaded: 4 }) },
      ...BOTANICAL_LEAVES_4.map((l, i) => ({ filename: `leaf_0${i + 1}_${l.id}.svg`, svg: renderBotanicalLeafCardSvg(l.id) })),
      ...BOTANICAL_STAMPS_4.map((s, i) => ({ filename: `stamp_0${i + 1}_${s.id}.svg`, svg: renderBotanicalStampCardSvg(s.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK109={HERBARIUM_SCENES_2,BOTANICAL_LEAVES_4,BOTANICAL_STAMPS_4,renderHerbariumDeskStageSvg,renderBotanicalLeafCardSvg,renderBotanicalStampCardSvg,buildHerbariumPageSvg,playHerbariumPressCue,exportPack109Bundle};

})();
// ---- 110-gokkusagi-ucurtma-tepesi-ve-ruzgar-oyunu-v2 (rainbow-kite-hill-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 110 — Gökkuşağı Uçurtma Tepesi & Rüzgâr Oyunu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 hilltop breeze scenes,
// 4 storybook kite designs, 4 tail ribbon charms, 3 wind breeze levels,
// live soaring kite stage, WebAudio wind-chime flutter & TR/EN speech narration.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const KITE_SCENES_2 = [
  {
    id: 'sunny_kite_hill',
    titleTr: 'Güneşli Uçurtma Tepesi',
    titleEn: 'Sunny Rainbow Kite Hill',
    subtitleTr: 'Uçurtmanı ve kuyruk süsünü seç, rüzgârla gökyüzünde dans etsin!',
  },
  {
    id: 'golden_breeze_meadow',
    titleTr: 'Altın Meltem Çayırı',
    titleEn: 'Golden Breeze Meadow',
    subtitleTr: 'Akşamüstü rüzgârında rengârenk kurdeleler bulutlara selam verir.',
  },
];

const KITE_DESIGNS_4 = [
  {
    id: 'diamond_rainbow',
    nameTr: 'Elmas Gökkuşağı',
    nameEn: 'Rainbow Diamond',
    c1: '#F18B7A',
    c2: '#F6CA6E',
    c3: '#87C6A8',
    c4: '#7EB7DC',
    noteTr: 'Elmas gökkuşağı uçurtması dört parlak rengiyle bulutlara yükseldi!',
    noteEn: 'The rainbow diamond kite soared into the clouds with four cheerful colors!',
  },
  {
    id: 'butterfly_wing',
    nameTr: 'Kelebek Kanat',
    nameEn: 'Butterfly Wing',
    c1: '#F2A3B3',
    c2: '#F7D77B',
    c3: '#A9C8E8',
    c4: '#D5B2E3',
    noteTr: 'Kelebek kanatlı uçurtma ılık meltemde süzülerek kanat çırpıyor!',
    noteEn: 'The butterfly wing kite glides gently on the warm hilltop breeze!',
  },
  {
    id: 'koi_fish',
    nameTr: 'Balık Kuyruk',
    nameEn: 'Sky Fish Kite',
    c1: '#72B7D9',
    c2: '#F5B567',
    c3: '#9AD2B6',
    c4: '#F3947E',
    noteTr: 'Gökyüzü balığı uçurtması rüzgâr dalgalarında yüzüyormuş gibi süzülüyor!',
    noteEn: 'The sky fish kite swims happily through the soft wind currents!',
  },
  {
    id: 'star_tail',
    nameTr: 'Yıldız Kuyruklu',
    nameEn: 'Star Tail Kite',
    c1: '#F4CE65',
    c2: '#92B9E6',
    c3: '#F29C85',
    c4: '#A6D1A0',
    noteTr: 'Yıldız uçurtması güneş ışığını yakalayıp tepede neşeyle dönüyor!',
    noteEn: 'The star tail kite catches the sunshine and twirls above the hill!',
  },
];

const KITE_CHARMS_4 = [
  { id: 'tassel_bow', nameTr: 'Renkli Püskül', nameEn: 'Ribbon Bow', color: '#E8846B' },
  { id: 'daisy_ribbon', nameTr: 'Papatya Süsü', nameEn: 'Daisy Charm', color: '#F4D372' },
  { id: 'cloud_puff', nameTr: 'Pamuk Bulut', nameEn: 'Cloud Puff', color: '#A4CDE3' },
  { id: 'mini_bell', nameTr: 'Minik Çan', nameEn: 'Tiny Wind Bell', color: '#9AC798' },
];

const KITE_WINDS_3 = [
  { id: 'gentle_breeze', nameTr: 'Hafif Esinti', nameEn: 'Gentle Breeze', level: 1, liftY: 228, tilt: -6 },
  { id: 'cheerful_gust', nameTr: 'Neşeli Meltem', nameEn: 'Cheerful Gust', level: 2, liftY: 168, tilt: -14 },
  { id: 'high_wind', nameTr: 'Yüksek Rüzgâr', nameEn: 'High Sky Wind', level: 3, liftY: 122, tilt: -22 },
];

function drawKiteBody(kiteId, cx, cy, scale = 1, rot = 0) {
  const kt = KITE_DESIGNS_4.find((k) => k.id === kiteId) || KITE_DESIGNS_4[0];
  let shape = '';
  if (kiteId === 'butterfly_wing') {
    shape = `
      <path d="M0,-6 C-34,-54 -72,-32 -54,4 C-46,20 -18,18 0,6 Z" fill="${kt.c1}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,-6 C34,-54 72,-32 54,4 C46,20 18,18 0,6 Z" fill="${kt.c2}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,6 C-38,14 -52,48 -24,52 C-8,54 -2,32 0,18 Z" fill="${kt.c3}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,6 C38,14 52,48 24,52 C8,54 2,32 0,18 Z" fill="${kt.c4}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <ellipse cx="0" cy="4" rx="7" ry="26" fill="#FFF8E8" stroke="${INK}" stroke-width="3"/>
    `;
  } else if (kiteId === 'koi_fish') {
    shape = `
      <path d="M-56,0 C-36,-42 22,-42 56,-6 C38,0 38,8 56,16 C20,44 -36,40 -56,0 Z" fill="${kt.c1}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-16,-30 C-4,-10 -4,10 -16,30" fill="none" stroke="${INK}" stroke-width="2.6"/>
      <path d="M12,-28 C22,-8 22,12 12,28" fill="none" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-30" cy="-6" r="8" fill="#FFFDF7" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-31" cy="-6" r="3.5" fill="${INK}"/>
      <path d="M46,-6 L70,-22 L62,4 L70,28 L46,14 Z" fill="${kt.c2}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    `;
  } else if (kiteId === 'star_tail') {
    shape = `
      <polygon points="0,-60 17,-18 62,-16 26,12 38,56 0,30 -38,56 -26,12 -62,-16 -17,-18" fill="${kt.c1}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="18" fill="${kt.c2}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="0" r="8" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else {
    // diamond_rainbow
    shape = `
      <polygon points="0,-62 48,-4 0,0" fill="${kt.c1}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,-62 -48,-4 0,0" fill="${kt.c2}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,66 48,-4 0,0" fill="${kt.c3}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,66 -48,-4 0,0" fill="${kt.c4}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="-62" x2="0" y2="66" stroke="${INK}" stroke-width="2.6"/>
      <line x1="-48" y1="-4" x2="48" y2="-4" stroke="${INK}" stroke-width="2.6"/>
    `;
  }
  return `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${scale})">${shape}</g>`;
}

function drawKiteCharm(charmId, cx, cy, scale = 1) {
  const ch = KITE_CHARMS_4.find((c) => c.id === charmId) || KITE_CHARMS_4[0];
  if (charmId === 'daisy_ribbon') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="-14" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="14" cy="0" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="14" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-14" cy="0" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="9" fill="${ch.color}" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  if (charmId === 'cloud_puff') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-20,10 C-28,10 -30,-4 -18,-6 C-16,-20 4,-22 12,-10 C26,-10 30,10 16,10 Z" fill="#FFFDF7" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="0" cy="2" r="5" fill="${ch.color}"/>
    </g>`;
  }
  if (charmId === 'mini_bell') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-16,12 C-16,-14 16,-14 16,12 Z" fill="${ch.color}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="0" cy="15" r="5.5" fill="#F4CE65" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  // tassel_bow
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="0,0 -22,-13 -22,13" fill="${ch.color}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="0,0 22,-13 22,13" fill="${ch.color}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="6" fill="#FFF8E8" stroke="${INK}" stroke-width="2.4"/>
  </g>`;
}

/**
 * Live 16:9 Rainbow Kite Hill Stage SVG
 * @param {{ kiteId?: string, charmId?: string, windId?: string, sunset?: boolean, flownCount?: number }} [opts]
 */
function renderKiteHillStageSvg(opts = {}) {
  const kiteId = opts.kiteId || KITE_DESIGNS_4[0].id;
  const charmId = opts.charmId || KITE_CHARMS_4[0].id;
  const wind = KITE_WINDS_3.find((w) => w.id === opts.windId) || KITE_WINDS_3[1];
  const sunset = Boolean(opts.sunset);
  const flownCount = Number(opts.flownCount || 0);

  const kiteX = 590 + wind.level * 26;
  const kiteY = wind.liftY;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Gökkuşağı Uçurtma Tepesi">
    <defs>
      ${paperFilterDef('p110_paper')}
      <linearGradient id="p110_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sunset ? '#F5C49F' : '#C9E6F7'}"/>
        <stop offset="65%" stop-color="${sunset ? '#FCE4C2' : '#EEF8FD'}"/>
        <stop offset="100%" stop-color="${sunset ? '#FBEFD9' : '#FAF6EC'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p110_paper)">
      <rect width="1000" height="562" fill="url(#p110_sky)"/>
      <!-- Sun & Soft Clouds -->
      <circle cx="${sunset ? 820 : 168}" cy="${sunset ? 132 : 108}" r="48" fill="${sunset ? '#F6B86C' : '#FAE084'}" stroke="${INK}" stroke-width="3.2"/>
      <g opacity="0.92">
        <path d="M130,185 C112,185 110,162 128,158 C134,136 168,134 178,152 C202,150 208,185 186,185 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
        <path d="M740,126 C722,126 720,104 738,100 C744,78 780,76 792,94 C818,92 824,126 802,126 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
      </g>
      <!-- Gentle Wind Lines -->
      <g stroke="${sunset ? '#D98E5C' : '#7EB5D6'}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.65">
        <path d="M210,134 Q290,118 360,134 T460,126"/>
        <path d="M140,224 Q220,210 296,226"/>
        ${wind.level >= 2 ? '<path d="M720,214 Q796,198 876,214"/>' : ''}
        ${wind.level >= 3 ? '<path d="M350,82 Q445,64 530,84"/>' : ''}
      </g>
      <!-- Rolling Green Hills -->
      <path d="M0,418 Q260,336 530,398 T1000,378 L1000,562 L0,562 Z" fill="${sunset ? '#B7C78E' : '#B7D9A4'}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M0,468 Q340,392 670,456 T1000,432 L1000,562 L0,562 Z" fill="${sunset ? '#99B277' : '#96C586'}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Wooden Kite Spool on Hilltop -->
      <g transform="translate(226,456)">
        <rect x="-36" y="-20" width="72" height="40" rx="12" fill="#D9A874" stroke="${INK}" stroke-width="3.2"/>
        <line x1="-18" y1="-20" x2="-18" y2="20" stroke="${INK}" stroke-width="2.6"/>
        <line x1="18" y1="-20" x2="18" y2="20" stroke="${INK}" stroke-width="2.6"/>
        <line x1="-18" y1="-6" x2="18" y2="-6" stroke="#FFFDF7" stroke-width="3.2"/>
        <line x1="-18" y1="6" x2="18" y2="6" stroke="#FFFDF7" stroke-width="3.2"/>
      </g>
      <!-- Kite String -->
      <path d="M236,438 Q390,340 ${kiteX},${kiteY + 12}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-dasharray="6 5"/>
      <!-- Flowing Ribbon Tail & Charms -->
      <path d="M${kiteX},${kiteY + 54} Q${kiteX - 38},${kiteY + 114} ${kiteX + 18},${kiteY + 168} T${kiteX - 18},${kiteY + 244}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      ${drawKiteCharm(charmId, kiteX - 14, kiteY + 106, 0.78)}
      ${drawKiteCharm(charmId, kiteX + 12, kiteY + 166, 0.74)}
      ${drawKiteCharm(charmId, kiteX - 10, kiteY + 224, 0.7)}
      <!-- Main Soaring Kite -->
      ${drawKiteBody(kiteId, kiteX, kiteY, 1.08, wind.tilt)}
      <!-- Wildflowers on Meadow -->
      <circle cx="118" cy="496" r="7" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="118" cy="496" r="3" fill="#F4CE65"/>
      <circle cx="852" cy="482" r="7" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="852" cy="482" r="3" fill="#F18B7A"/>
      <!-- Bottom Ribbon Plaque -->
      <rect x="330" y="498" width="340" height="44" rx="14" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${wind.nameTr.toUpperCase()} · ${flownCount} UÇUŞ</text>
    </g>
  </svg>`;
}

/**
 * @param {string} kiteId
 */
function renderKiteCardSvg(kiteId) {
  const kt = KITE_DESIGNS_4.find((k) => k.id === kiteId) || KITE_DESIGNS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${kt.nameTr}">
    <defs>${paperFilterDef(`p110_kt_${kt.id}_paper`)}</defs>
    <g filter="url(#p110_kt_${kt.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="78" fill="${kt.c1}" opacity="0.18"/>
      ${drawKiteBody(kt.id, 120, 120, 1.15, -10)}
    </g>
  </svg>`;
}

/**
 * @param {string} charmId
 */
function renderKiteCharmCardSvg(charmId) {
  const ch = KITE_CHARMS_4.find((c) => c.id === charmId) || KITE_CHARMS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${ch.nameTr}">
    <defs>${paperFilterDef(`p110_ch_${ch.id}_paper`)}</defs>
    <g filter="url(#p110_ch_${ch.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="72" fill="${ch.color}" opacity="0.2"/>
      ${drawKiteCharm(ch.id, 120, 120, 2.2)}
    </g>
  </svg>`;
}

/**
 * Soft breeze chime audio cue
 * @param {number} [windLevel]
 * @param {boolean} [soundOn]
 */
function playKiteBreezeCue(windLevel = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const base = windLevel === 3 ? 587.33 : windLevel === 2 ? 523.25 : 440;
    [base, base * 1.25, base * 1.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.09, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * TR/EN kite narration
 * @param {string} kiteId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakKiteLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack110Bundle() {
  return {
    packId: 110,
    slug: '110-gokkusagi-ucurtma-tepesi-ve-ruzgar-oyunu-v2',
    titleTr: 'Gökkuşağı Uçurtma Tepesi & Rüzgâr Oyunu UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_kite_hill.svg', svg: renderKiteHillStageSvg({ kiteId: 'diamond_rainbow', charmId: 'tassel_bow', windId: 'cheerful_gust', sunset: false, flownCount: 3 }) },
      { filename: 'scene_02_golden_breeze_meadow.svg', svg: renderKiteHillStageSvg({ kiteId: 'butterfly_wing', charmId: 'daisy_ribbon', windId: 'high_wind', sunset: true, flownCount: 6 }) },
      ...KITE_DESIGNS_4.map((k, i) => ({ filename: `kite_0${i + 1}_${k.id}.svg`, svg: renderKiteCardSvg(k.id) })),
      ...KITE_CHARMS_4.map((c, i) => ({ filename: `charm_0${i + 1}_${c.id}.svg`, svg: renderKiteCharmCardSvg(c.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK110={KITE_SCENES_2,KITE_DESIGNS_4,KITE_CHARMS_4,KITE_WINDS_3,renderKiteHillStageSvg,renderKiteCardSvg,renderKiteCharmCardSvg,playKiteBreezeCue,exportPack110Bundle};

})();
// ---- 111-kagit-tekne-deresi-ve-akinti-yolculugu-v2 (paper-boat-brook-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 111 — Kâğıt Tekne Deresi & Akıntı Yolculuğu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 woodland brook scenes,
// 4 origami paper boats, 4 brook nature waypoints, live sailing stream stage,
// WebAudio water-ripple chimes & TR/EN bilingual storytelling.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

const BROOK_SCENES_2 = [
  {
    id: 'sunny_lily_brook',
    titleTr: 'Güneşli Nilüfer Deresi',
    titleEn: 'Sunny Lily Brook',
    subtitleTr: 'Kâğıt tekneni katlayıp seç, dere durağını belirle ve akıntıyla yola çıkar!',
  },
  {
    id: 'golden_evening_stream',
    titleTr: 'Altın Akşam Deresi',
    titleEn: 'Golden Evening Stream',
    subtitleTr: 'Yumuşak akşam ışığında kâğıt tekneler sakin su halkaları çizerek ilerler.',
  },
];

const PAPER_BOATS_4 = [
  {
    id: 'classic_origami',
    nameTr: 'Klasik Kâğıt Tekne',
    nameEn: 'Classic Paper Boat',
    hull: '#FFFDF7',
    sail: '#9AD0EC',
    accent: '#F18B7A',
    noteTr: 'Klasik origami kâğıt tekne berrak derenin akıntısında pırıl pırıl süzülüyor!',
    noteEn: 'The classic origami paper boat glides smoothly down the clear brook!',
  },
  {
    id: 'lily_raft',
    nameTr: 'Nilüfer Yaprağı Salı',
    nameEn: 'Lily Pad Raft',
    hull: '#8FC48A',
    sail: '#F5C4D1',
    accent: '#F4CE65',
    noteTr: 'Nilüfer yaprağı salı pembe çiçeğiyle derenin sakin kıvrımlarını geziyor!',
    noteEn: 'The lily pad raft drifts past the gentle bends with its pink blossom!',
  },
  {
    id: 'twin_sail',
    nameTr: 'Çift Yelkenli Tekne',
    nameEn: 'Twin Sail Boat',
    hull: '#F6DCA8',
    sail: '#7EB9DA',
    accent: '#E98D6C',
    noteTr: 'Çift yelkenli kâğıt tekne esintiyi yakalayıp köprü altından hızla geçti!',
    noteEn: 'The twin-sail paper boat caught the breeze and glided under the bridge!',
  },
  {
    id: 'golden_ship',
    nameTr: 'Altın Yaldızlı Gemi',
    nameEn: 'Golden Paper Ship',
    hull: '#F4D47A',
    sail: '#FFFDF7',
    accent: '#9EC5E6',
    noteTr: 'Altın yaldızlı kâğıt gemi derede masal kâşifi gibi yolculuk yapıyor!',
    noteEn: 'The golden paper ship sails like a storybook explorer along the stream!',
  },
];

const BROOK_STOPS_4 = [
  { id: 'lily_pad', nameTr: 'Nilüfer Yaprağı', nameEn: 'Lily Pad Cove', bx: 240, by: 360, color: '#8CC48A' },
  { id: 'wood_bridge', nameTr: 'Ahşap Köprücük', nameEn: 'Wooden Footbridge', bx: 458, by: 312, color: '#C79663' },
  { id: 'pebble_cascade', nameTr: 'Çakıl Şelalesi', nameEn: 'Pebble Cascade', bx: 660, by: 356, color: '#7FB7D9' },
  { id: 'frog_reeds', nameTr: 'Kurbağa Sazlığı', nameEn: 'Frog Reed Bank', bx: 816, by: 318, color: '#9AC67A' },
];

function drawPaperBoat(boatId, cx, cy, scale = 1) {
  const bt = PAPER_BOATS_4.find((b) => b.id === boatId) || PAPER_BOATS_4[0];
  let shape = '';
  if (boatId === 'lily_raft') {
    shape = `
      <ellipse cx="0" cy="18" rx="54" ry="18" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M0,18 L-28,6" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-16,10 C-24,-14 -4,-22 0,-4 C4,-22 24,-14 16,10 Z" fill="${bt.sail}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="4" r="7" fill="${bt.accent}" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else if (boatId === 'twin_sail') {
    shape = `
      <polygon points="-58,8 58,8 36,34 -36,34" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-6,8 -6,-46 -42,4" fill="${bt.sail}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="8,8 8,-52 44,4" fill="${bt.accent}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="1" y1="-56" x2="1" y2="8" stroke="${INK}" stroke-width="3"/>
    `;
  } else if (boatId === 'golden_ship') {
    shape = `
      <polygon points="-62,6 62,6 40,36 -40,36" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-32,6 0,-48 32,6" fill="${bt.sail}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="0,-48 24,-38 0,-28" fill="${bt.accent}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="0" cy="21" r="6" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else {
    // classic_origami
    shape = `
      <polygon points="-60,8 60,8 36,34 -36,34" fill="${bt.hull}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-28,8 0,-44 28,8" fill="${bt.sail}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="-44" x2="0" y2="34" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="0,-44 20,-35 0,-26" fill="${bt.accent}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    `;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${shape}</g>`;
}

function drawBrookStopIcon(stopId, cx, cy, scale = 1) {
  const st = BROOK_STOPS_4.find((s) => s.id === stopId) || BROOK_STOPS_4[0];
  if (stopId === 'wood_bridge') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-42,16 Q0,-22 42,16" fill="none" stroke="${st.color}" stroke-width="14" stroke-linecap="round"/>
      <path d="M-42,16 Q0,-22 42,16" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-36,2 Q0,-30 36,2" fill="none" stroke="${INK}" stroke-width="2.8"/>
      <line x1="-22" y1="-6" x2="-22" y2="10" stroke="${INK}" stroke-width="2.6"/>
      <line x1="0" y1="-14" x2="0" y2="2" stroke="${INK}" stroke-width="2.6"/>
      <line x1="22" y1="-6" x2="22" y2="10" stroke="${INK}" stroke-width="2.6"/>
    </g>`;
  }
  if (stopId === 'pebble_cascade') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="-16" cy="14" rx="22" ry="13" fill="#B9B2A8" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="18" cy="16" rx="20" ry="12" fill="#CFC8BE" stroke="${INK}" stroke-width="2.8"/>
      <path d="M-8,-18 Q0,4 -4,24 M6,-20 Q12,4 8,24" fill="none" stroke="${st.color}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  }
  if (stopId === 'frog_reeds') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <line x1="-18" y1="24" x2="-24" y2="-22" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <line x1="0" y1="24" x2="4" y2="-26" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="-24" cy="-14" rx="5.5" ry="12" fill="#9E6E47" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="4" cy="-18" rx="5.5" ry="12" fill="#9E6E47" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="18" cy="14" rx="16" ry="11" fill="${st.color}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="13" cy="6" r="4.5" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="23" cy="6" r="4.5" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  // lily_pad
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M0,0 L34,-12 A36,22 0 1,1 26,-18 Z" fill="${st.color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="-6" cy="-4" r="10" fill="#F5B8C8" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="-6" cy="-4" r="4" fill="#F4CE65"/>
  </g>`;
}

/**
 * Live 16:9 Paper Boat Brook Stage SVG
 * @param {{ boatId?: string, stopId?: string, evening?: boolean, launchedCount?: number }} [opts]
 */
function renderPaperBoatStageSvg(opts = {}) {
  const boatId = opts.boatId || PAPER_BOATS_4[0].id;
  const stop = BROOK_STOPS_4.find((s) => s.id === opts.stopId) || BROOK_STOPS_4[0];
  const evening = Boolean(opts.evening);
  const launchedCount = Number(opts.launchedCount || 0);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Kâğıt Tekne Deresi">
    <defs>
      ${paperFilterDef('p111_paper')}
      <linearGradient id="p111_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${evening ? '#F2C39B' : '#D2EBF7'}"/>
        <stop offset="100%" stop-color="${evening ? '#FAE8CD' : '#F6FBF4'}"/>
      </linearGradient>
      <linearGradient id="p111_water" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${evening ? '#7BAEC7' : '#85CBE8'}"/>
        <stop offset="100%" stop-color="${evening ? '#93C2D6' : '#A9DFF2'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p111_paper)">
      <rect width="1000" height="562" fill="url(#p111_sky)"/>
      <!-- Woodland Meadow Banks -->
      <path d="M0,210 Q280,168 540,206 T1000,190 L1000,562 L0,562 Z" fill="${evening ? '#B9C78E' : '#BCE0A6'}" stroke="${INK}" stroke-width="3.4"/>
      <!-- Winding Brook Ribbon -->
      <path d="M0,334 Q220,276 460,310 T1000,292 L1000,446 Q740,468 480,432 T0,454 Z" fill="url(#p111_water)" stroke="${INK}" stroke-width="3.6"/>
      <!-- Soft Water Ripples -->
      <g stroke="#FFFDF7" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72">
        <path d="M90,378 Q135,368 180,378"/>
        <path d="M350,398 Q405,388 460,398"/>
        <path d="M620,382 Q675,372 730,382"/>
        <path d="M840,402 Q890,392 940,402"/>
      </g>
      <!-- Brook Waypoint Icons -->
      ${BROOK_STOPS_4.map((s) => {
        const active = s.id === stop.id;
        return `<g opacity="${active ? '1' : '0.68'}">
          ${active ? `<ellipse cx="${s.bx}" cy="${s.by + 28}" rx="64" ry="20" fill="#FFFDF7" opacity="0.45" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>` : ''}
          ${drawBrookStopIcon(s.id, s.bx, s.by - 48, 0.72)}
        </g>`;
      }).join('')}
      <!-- Sailing Paper Boat at Selected Waypoint -->
      <ellipse cx="${stop.bx}" cy="${stop.by + 36}" rx="68" ry="15" fill="none" stroke="#FFFDF7" stroke-width="3.2" opacity="0.85"/>
      ${drawPaperBoat(boatId, stop.bx, stop.by, 1.02)}
      <!-- Bottom Plaque -->
      <rect x="312" y="498" width="376" height="44" rx="14" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${stop.nameTr.toUpperCase()} · ${launchedCount} YOLCULUK</text>
    </g>
  </svg>`;
}

/**
 * @param {string} boatId
 */
function renderPaperBoatCardSvg(boatId) {
  const bt = PAPER_BOATS_4.find((b) => b.id === boatId) || PAPER_BOATS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${bt.nameTr}">
    <defs>${paperFilterDef(`p111_bt_${bt.id}_paper`)}</defs>
    <g filter="url(#p111_bt_${bt.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${bt.sail}" opacity="0.22"/>
      ${drawPaperBoat(bt.id, 120, 126, 1.24)}
    </g>
  </svg>`;
}

/**
 * @param {string} stopId
 */
function renderBrookStopCardSvg(stopId) {
  const st = BROOK_STOPS_4.find((s) => s.id === stopId) || BROOK_STOPS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(`p111_st_${st.id}_paper`)}</defs>
    <g filter="url(#p111_st_${st.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="74" fill="${st.color}" opacity="0.2"/>
      ${drawBrookStopIcon(st.id, 120, 124, 1.55)}
    </g>
  </svg>`;
}

/**
 * Gentle water-ripple marimba cue
 * @param {boolean} [soundOn]
 */
function playPaperBoatCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [392.0, 523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.075;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.085, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * TR/EN brook narration
 * @param {string} boatId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakPaperBoatLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack111Bundle() {
  return {
    packId: 111,
    slug: '111-kagit-tekne-deresi-ve-akinti-yolculugu-v2',
    titleTr: 'Kâğıt Tekne Deresi & Akıntı Yolculuğu UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_lily_brook.svg', svg: renderPaperBoatStageSvg({ boatId: 'classic_origami', stopId: 'wood_bridge', evening: false, launchedCount: 4 }) },
      { filename: 'scene_02_golden_evening_stream.svg', svg: renderPaperBoatStageSvg({ boatId: 'golden_ship', stopId: 'frog_reeds', evening: true, launchedCount: 7 }) },
      ...PAPER_BOATS_4.map((b, i) => ({ filename: `boat_0${i + 1}_${b.id}.svg`, svg: renderPaperBoatCardSvg(b.id) })),
      ...BROOK_STOPS_4.map((s, i) => ({ filename: `stop_0${i + 1}_${s.id}.svg`, svg: renderBrookStopCardSvg(s.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK111={BROOK_SCENES_2,PAPER_BOATS_4,BROOK_STOPS_4,renderPaperBoatStageSvg,renderPaperBoatCardSvg,renderBrookStopCardSvg,playPaperBoatCue,exportPack111Bundle};

})();
// ---- 112-yildizli-kamp-cadiri-ve-gece-hatirasi-v2 (starry-camp-tent-v2.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
// Paket 112 — Yıldızlı Kamp Çadırı & Gece Hatırası UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 twilight camp scenes,
// 4 camp gear lanterns/charms, 4 night constellations, live starry meadow stage,
// WebAudio lullaby kalimba cue, TR/EN speech & downloadable 1200x800 Yıldızlı Kamp Hatıra Kartı (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const CAMP_SCENES_2 = [
  {
    id: 'twilight_firefly_camp',
    titleTr: 'Alacakaranlık Ateşböceği Kampı',
    titleEn: 'Twilight Firefly Camp',
    subtitleTr: 'Çadırını fenerle süsle, takımyıldızını seç ve 1200×800 Yıldızlı Kamp Hatıra Kartını indir!',
  },
  {
    id: 'starlit_meadow_night',
    titleTr: 'Yıldızlı Çayır Gecesi',
    titleEn: 'Starlit Meadow Night',
    subtitleTr: '60+ canlı odalık masal yolculuğunu yıldızların altında sıcacık bir hatıra kartıyla kutla.',
  },
];

const CAMP_GEAR_4 = [
  {
    id: 'firefly_lantern',
    nameTr: 'Ateşböceği Feneri',
    nameEn: 'Firefly Lantern',
    color: '#F7D269',
    noteTr: 'Ateşböceği feneri kamp çadırının önünde bal rengi sıcak bir ışık yaktı!',
    noteEn: 'The firefly lantern lit a warm honey glow beside the camp tent!',
  },
  {
    id: 'crescent_banner',
    nameTr: 'Ay Dede Bayrağı',
    nameEn: 'Crescent Banner',
    color: '#A7C7E7',
    noteTr: 'Ay Dede bayrağı gece esintisinde çadır tepesinde neşeyle dalgalanıyor!',
    noteEn: 'The crescent moon banner flutters softly atop the cozy tent!',
  },
  {
    id: 'warm_cocoa',
    nameTr: 'Sıcak Kakao Fincanı',
    nameEn: 'Warm Cocoa Mug',
    color: '#E59C7A',
    noteTr: 'Sıcak kakao fincanından yükselen mis gibi koku kamp akşamını ısıttı!',
    noteEn: 'Warm cocoa steam makes the starlit meadow feel extra cozy!',
  },
  {
    id: 'mini_telescope',
    nameTr: 'Minik Teleskop',
    nameEn: 'Star Telescope',
    color: '#9BC8A4',
    noteTr: 'Minik teleskopla parlayan takımyıldızlarını yakından inceleyebilirsin!',
    noteEn: 'Peek through the mini telescope to spot sparkling constellations!',
  },
];

const CAMP_CONSTELLATIONS_4 = [
  {
    id: 'little_bear',
    nameTr: 'Küçük Ayı',
    nameEn: 'Little Bear',
    color: '#FBE082',
    points: [
      [-46, 8],
      [-20, 4],
      [2, 12],
      [22, 22],
      [44, 14],
      [38, -10],
      [14, -4],
    ],
  },
  {
    id: 'kite_star',
    nameTr: 'Uçurtma Yıldızı',
    nameEn: 'Sky Kite Star',
    color: '#B5E2FA',
    points: [
      [0, -34],
      [28, -4],
      [0, 24],
      [-28, -4],
      [0, -34],
    ],
  },
  {
    id: 'shooting_star',
    nameTr: 'Kayan Yıldız',
    nameEn: 'Wishing Star',
    color: '#FBD2A5',
    points: [
      [-44, 22],
      [-14, 10],
      [14, -4],
      [42, -22],
    ],
  },
  {
    id: 'daisy_cluster',
    nameTr: 'Papatya Yıldızları',
    nameEn: 'Daisy Cluster',
    color: '#D5F0B8',
    points: [
      [0, -28],
      [26, -8],
      [16, 22],
      [-16, 22],
      [-26, -8],
      [0, -28],
    ],
  },
];

function drawCampGear(gearId, cx, cy, scale = 1) {
  const g = CAMP_GEAR_4.find((x) => x.id === gearId) || CAMP_GEAR_4[0];
  if (gearId === 'crescent_banner') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <line x1="-26" y1="34" x2="-26" y2="-34" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <polygon points="-26,-30 34,-12 -26,8" fill="${g.color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-4,-19 A10,10 0 1,0 6,-4 A7,7 0 1,1 -4,-19 Z" fill="#FBE082" stroke="${INK}" stroke-width="1.8"/>
    </g>`;
  }
  if (gearId === 'warm_cocoa') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <rect x="-24" y="-8" width="44" height="36" rx="10" fill="${g.color}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M20,0 C34,0 34,22 20,22" fill="none" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-10,-16 Q-14,-28 -6,-34 M6,-16 Q2,-28 10,-34" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  if (gearId === 'mini_telescope') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <line x1="0" y1="4" x2="-22" y2="34" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="0" y1="4" x2="22" y2="34" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <g transform="rotate(-24)">
        <rect x="-32" y="-12" width="64" height="20" rx="8" fill="${g.color}" stroke="${INK}" stroke-width="3"/>
        <rect x="24" y="-15" width="12" height="26" rx="4" fill="#F7D269" stroke="${INK}" stroke-width="2.6"/>
      </g>
    </g>`;
  }
  // firefly_lantern
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M-12,-28 Q0,-42 12,-28" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="-20" y="-26" width="40" height="10" rx="4" fill="#8C6245" stroke="${INK}" stroke-width="2.8"/>
    <rect x="-18" y="-16" width="36" height="40" rx="10" fill="${g.color}" stroke="${INK}" stroke-width="3"/>
    <circle cx="0" cy="4" r="10" fill="#FFFDF4" opacity="0.88"/>
    <rect x="-22" y="24" width="44" height="10" rx="4" fill="#8C6245" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawConstellation(constId, cx, cy, scale = 1) {
  const c = CAMP_CONSTELLATIONS_4.find((x) => x.id === constId) || CAMP_CONSTELLATIONS_4[0];
  const poly = c.points.map(([x, y]) => `${x},${y}`).join(' ');
  const dots = c.points
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="6" fill="${c.color}" stroke="${INK}" stroke-width="2"/>`,
    )
    .join('');
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polyline points="${poly}" fill="none" stroke="${c.color}" stroke-width="2.8" stroke-dasharray="6 5"/>
    ${dots}
  </g>`;
}

/**
 * Live 16:9 Starry Camp Tent Stage SVG
 * @param {{ gearId?: string, constellationId?: string, deepNight?: boolean, campsBuilt?: number, cardsDownloaded?: number }} [opts]
 */
function renderStarryCampStageSvg(opts = {}) {
  const gearId = opts.gearId || CAMP_GEAR_4[0].id;
  const constId = opts.constellationId || CAMP_CONSTELLATIONS_4[0].id;
  const deepNight = Boolean(opts.deepNight);
  const campsBuilt = Number(opts.campsBuilt || 0);
  const cardsDownloaded = Number(opts.cardsDownloaded || 0);
  const cons = CAMP_CONSTELLATIONS_4.find((c) => c.id === constId) || CAMP_CONSTELLATIONS_4[0];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Yıldızlı Kamp Çadırı">
    <defs>
      ${paperFilterDef('p112_paper')}
      <linearGradient id="p112_night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${deepNight ? '#24314A' : '#324869'}"/>
        <stop offset="65%" stop-color="${deepNight ? '#35496B' : '#536D91'}"/>
        <stop offset="100%" stop-color="${deepNight ? '#495E7E' : '#7A8CA8'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p112_paper)">
      <rect width="1000" height="562" fill="url(#p112_night)"/>
      <!-- Crescent Moon & Soft Stars -->
      <path d="M148,96 A38,38 0 1,0 184,146 A28,28 0 1,1 148,96 Z" fill="#FBE082" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="290" cy="84" r="4" fill="#FFFDF4"/>
      <circle cx="430" cy="64" r="3.5" fill="#FBE082"/>
      <circle cx="840" cy="96" r="4.5" fill="#FFFDF4"/>
      <circle cx="904" cy="154" r="3.5" fill="#FBE082"/>
      <!-- Featured Constellation -->
      ${drawConstellation(constId, 680, 128, 1.38)}
      <!-- Pine Silhouette & Meadow Hill -->
      <polygon points="108,390 156,266 204,390" fill="#4C6D59" stroke="${INK}" stroke-width="3"/>
      <polygon points="810,396 864,258 918,396" fill="#4C6D59" stroke="${INK}" stroke-width="3"/>
      <path d="M0,404 Q320,352 640,394 T1000,374 L1000,562 L0,562 Z" fill="#638564" stroke="${INK}" stroke-width="3.6"/>
      <!-- Cozy Storybook A-Frame Tent -->
      <g transform="translate(470,352)">
        <polygon points="-168,84 0,-138 168,84" fill="#F4D8A8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="0,-138 168,84 90,84" fill="#E6BE82" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Warm Glowing Tent Entrance -->
        <polygon points="-64,84 0,-36 64,84" fill="#FBE295" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="0" cy="24" r="24" fill="#FFFDF2" opacity="0.65"/>
        <!-- Decorative Pennant String -->
        <path d="M-136,42 Q0,10 136,42" fill="none" stroke="${INK}" stroke-width="2.4"/>
        <polygon points="-80,26 -64,23 -72,40" fill="#F18B7A" stroke="${INK}" stroke-width="2"/>
        <polygon points="0,18 16,18 8,35" fill="#8BC4DE" stroke="${INK}" stroke-width="2"/>
        <polygon points="68,24 84,28 74,42" fill="#9AC798" stroke="${INK}" stroke-width="2"/>
      </g>
      <!-- Selected Camp Gear Accent -->
      ${drawCampGear(gearId, 720, 412, 1.15)}
      <!-- Fireflies -->
      <circle cx="256" cy="340" r="6" fill="#FBE082" opacity="0.9"/>
      <circle cx="670" cy="332" r="5.5" fill="#FBE082" opacity="0.9"/>
      <circle cx="770" cy="358" r="5" fill="#FFFDF2" opacity="0.85"/>
      <!-- Bottom Plaque -->
      <rect x="278" y="498" width="444" height="44" rx="14" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${cons.nameTr.toUpperCase()} · ${campsBuilt} KAMP · ${cardsDownloaded} HATIRA KARTI</text>
    </g>
  </svg>`;
}

/**
 * @param {string} gearId
 */
function renderCampGearCardSvg(gearId) {
  const g = CAMP_GEAR_4.find((x) => x.id === gearId) || CAMP_GEAR_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${g.nameTr}">
    <defs>${paperFilterDef(`p112_gr_${g.id}_paper`)}</defs>
    <g filter="url(#p112_gr_${g.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${g.color}" opacity="0.24"/>
      ${drawCampGear(g.id, 120, 122, 1.75)}
    </g>
  </svg>`;
}

/**
 * @param {string} constId
 */
function renderConstellationCardSvg(constId) {
  const c = CAMP_CONSTELLATIONS_4.find((x) => x.id === constId) || CAMP_CONSTELLATIONS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${c.nameTr}">
    <defs>${paperFilterDef(`p112_cn_${c.id}_paper`)}</defs>
    <g filter="url(#p112_cn_${c.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#324869" stroke="${INK}" stroke-width="4"/>
      ${drawConstellation(c.id, 120, 122, 1.6)}
    </g>
  </svg>`;
}

/**
 * Personalized 1200x800 Yıldızlı Kamp Hatıra Kartı (.svg) celebrating 60+ Live Rooms
 * @param {{ childName?: string, gearId?: string, constellationId?: string, totalStars?: number, dateLabel?: string }} [opts]
 */
function buildStarryCampCardSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Yıldız Kâşifi').trim());
  const gear = CAMP_GEAR_4.find((g) => g.id === opts.gearId) || CAMP_GEAR_4[0];
  const cons = CAMP_CONSTELLATIONS_4.find((c) => c.id === opts.constellationId) || CAMP_CONSTELLATIONS_4[0];
  const totalStars = Number(opts.totalStars || 12);
  const dateLabel = escapeXml(opts.dateLabel || new Date().toLocaleDateString('tr-TR'));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Yıldızlı Kamp Hatıra Kartı">
    <defs>
      ${paperFilterDef('p112_card_paper')}
      <linearGradient id="p112_card_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#283A57"/>
        <stop offset="56%" stop-color="#435B80"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#p112_card_paper)">
      <rect width="1200" height="800" fill="#FFFDF7"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="none" stroke="${INK}" stroke-width="4.8"/>
      <rect x="56" y="56" width="1088" height="390" rx="26" fill="url(#p112_card_bg)" stroke="${INK}" stroke-width="3.6"/>
      <!-- Night Sky Banner Details -->
      <path d="M150,126 A34,34 0 1,0 182,170 A24,24 0 1,1 150,126 Z" fill="#FBE082" stroke="${INK}" stroke-width="2.6"/>
      ${drawConstellation(cons.id, 940, 174, 1.55)}
      <!-- Meadow & Cozy Tent -->
      <path d="M56,368 Q360,316 660,358 T1144,344 L1144,446 L56,446 Z" fill="#6D916D" stroke="${INK}" stroke-width="3.2"/>
      <g transform="translate(540,330)">
        <polygon points="-130,74 0,-112 130,74" fill="#F4D8A8" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <polygon points="-48,74 0,-28 48,74" fill="#FBE295" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      </g>
      ${drawCampGear(gear.id, 770, 356, 1.1)}
      <!-- Keepsake Typography Panel -->
      <text x="600" y="510" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="20" font-weight="800" fill="#6E5A4B" letter-spacing="2">BOYA · DUY · SÖYLE · SEZON 2 · 60+ CANLI ODA DÖNÜM NOKTASI</text>
      <text x="600" y="566" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="44" font-weight="900" fill="${INK}">Yıldızlı Kamp Hatıra Kartı</text>
      <rect x="310" y="590" width="580" height="58" rx="18" fill="#F6E8CC" stroke="${INK}" stroke-width="3.2"/>
      <text x="600" y="629" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="30" font-weight="900" fill="${INK}">${childName}</text>
      <text x="600" y="692" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="22" font-weight="800" fill="${INK}">Takımyıldızı: ${escapeXml(cons.nameTr)} · Kamp Süsü: ${escapeXml(gear.nameTr)}</text>
      <text x="600" y="732" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="19" font-weight="700" fill="#6B584A">Toplam Yıldız: ${totalStars} · Tarih: ${dateLabel}</text>
    </g>
  </svg>`;
}

/**
 * Soft lullaby kalimba cue
 * @param {boolean} [soundOn]
 */
function playStarryCampCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = __bdsSes();
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [329.63, 440.0, 523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.11;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.48);
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * TR/EN starry camp narration
 * @param {string} gearId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
/* speakStarryCampLine: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */

function exportPack112Bundle() {
  return {
    packId: 112,
    slug: '112-yildizli-kamp-cadiri-ve-gece-hatirasi-v2',
    titleTr: 'Yıldızlı Kamp Çadırı & Gece Hatırası UI Seti v2',
    assets: [
      { filename: 'scene_01_twilight_firefly_camp.svg', svg: renderStarryCampStageSvg({ gearId: 'firefly_lantern', constellationId: 'little_bear', deepNight: false, campsBuilt: 3, cardsDownloaded: 1 }) },
      { filename: 'scene_02_starlit_meadow_night.svg', svg: renderStarryCampStageSvg({ gearId: 'mini_telescope', constellationId: 'shooting_star', deepNight: true, campsBuilt: 6, cardsDownloaded: 2 }) },
      ...CAMP_GEAR_4.map((g, i) => ({ filename: `gear_0${i + 1}_${g.id}.svg`, svg: renderCampGearCardSvg(g.id) })),
      ...CAMP_CONSTELLATIONS_4.map((c, i) => ({ filename: `constellation_0${i + 1}_${c.id}.svg`, svg: renderConstellationCardSvg(c.id) })),
    ],
  };
}

if(typeof window!=='undefined')window.BDS_PACK112={CAMP_SCENES_2,CAMP_GEAR_4,CAMP_CONSTELLATIONS_4,renderStarryCampStageSvg,renderCampGearCardSvg,renderConstellationCardSvg,buildStarryCampCardSvg,playStarryCampCue,exportPack112Bundle};

})();
