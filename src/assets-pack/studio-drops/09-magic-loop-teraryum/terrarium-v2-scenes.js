/**
 * Boya · Duy · Söyle — Studio Drop Paket 09: Magic Loop 2.0 (Canlı Teraryum & Bakım Araçları)
 * Dosya: src/assets-pack/studio-drops/09-magic-loop-teraryum/terrarium-v2-scenes.js
 *
 * Sanat İncili (ART_BIBLE.md) %100 uyumlu:
 * - Organik cubic bezier eğrileri, #3D322C round-cap/join konturlar, <filter> kâğıt greni
 * - 16:9 (1280×720) Gündüz ve Akşam Sakin Modu Teraryum sahneleri (sky | meadow | pond)
 * - 3 bağımsız bakım aracı (Sihirli Sulama Kabı, Meyve Sepeti, Rüzgâr Çanı)
 * - Bobo Renk Zarı + Duyusal Parçacık Buketi mikro widget SVG'leri
 */

export const TERRARIUM_V2_VIEWBOX = Object.freeze({
  width: 1280,
  height: 720,
});

export const TERRARIUM_V2_MODES = Object.freeze([
  { id: 'day', trName: 'Güneşli Teraryum', enName: 'Sunny Terrarium' },
  { id: 'twilight', trName: 'Akşam Sakin Teraryum', enName: 'Twilight Terrarium' },
]);

/**
 * Legacy terrarium-config.js (800x500) ile %100 aynı bölge mantığında
 * 16:9 (1280x720) ölçeklenmiş 12 yaşam slotu.
 */
export const TERRARIUM_V2_ZONES = Object.freeze({
  sky: {
    id: 'sky',
    trName: 'Gökyüzü',
    enName: 'Sunny Sky',
    allowedAnimTypes: ['fly', 'float'],
    slots: [
      { id: 'sky_1', x: 245, y: 158, xPct: 19.1, yPct: 21.9, scale: 0.34 },
      { id: 'sky_2', x: 540, y: 132, xPct: 42.2, yPct: 18.3, scale: 0.36 },
      { id: 'sky_3', x: 830, y: 168, xPct: 64.8, yPct: 23.3, scale: 0.33 },
      { id: 'sky_4', x: 1060, y: 205, xPct: 82.8, yPct: 28.5, scale: 0.31 },
    ],
  },
  meadow: {
    id: 'meadow',
    trName: 'Çayır ve Patika',
    enName: 'Meadow & Path',
    allowedAnimTypes: ['hop', 'sway'],
    slots: [
      { id: 'meadow_1', x: 225, y: 458, xPct: 17.6, yPct: 63.6, scale: 0.36 },
      { id: 'meadow_2', x: 455, y: 486, xPct: 35.5, yPct: 67.5, scale: 0.37 },
      { id: 'meadow_3', x: 695, y: 432, xPct: 54.3, yPct: 60.0, scale: 0.34 },
      { id: 'meadow_4', x: 968, y: 456, xPct: 75.6, yPct: 63.3, scale: 0.35 },
      { id: 'meadow_5', x: 328, y: 586, xPct: 25.6, yPct: 81.4, scale: 0.35 },
    ],
  },
  pond: {
    id: 'pond',
    trName: 'Sihirli Gölet',
    enName: 'Magic Pond',
    allowedAnimTypes: ['swim'],
    slots: [
      { id: 'pond_1', x: 778, y: 598, xPct: 60.8, yPct: 83.1, scale: 0.33 },
      { id: 'pond_2', x: 962, y: 616, xPct: 75.2, yPct: 85.6, scale: 0.34 },
      { id: 'pond_3', x: 874, y: 552, xPct: 68.3, yPct: 76.7, scale: 0.30 },
    ],
  },
});

export const CARE_PROPS_3 = Object.freeze([
  {
    id: 'watering_can',
    trName: 'Sihirli Sulama Kabı',
    enName: 'Magic Watering Can',
    reactionType: 'water_bloom',
    targetZones: ['meadow'],
    xPct: 12,
    yPct: 82,
    wordEn: 'water',
    wordTr: 'sulamak',
  },
  {
    id: 'fruit_basket',
    trName: 'Meyve Sepeti',
    enName: 'Fruit Basket',
    reactionType: 'feed_bounce',
    targetZones: ['meadow', 'pond', 'sky'],
    xPct: 43,
    yPct: 86,
    wordEn: 'fruit',
    wordTr: 'meyve',
  },
  {
    id: 'wind_chime',
    trName: 'Rüzgâr Çanı',
    enName: 'Wind Chime',
    reactionType: 'chime_dance',
    targetZones: ['sky', 'meadow', 'pond'],
    xPct: 87,
    yPct: 26,
    wordEn: 'music',
    wordTr: 'müzik',
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.045 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 16:9 (1280×720) Canlı Teraryum 2.0 sahnesi üretir.
 * @param {'day' | 'twilight'} [mode]
 * @param {{ animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
export function renderTerrariumV2Svg(mode = 'day', { animated = true, showSlotGuides = false, uid = 'tv2' } = {}) {
  const isNight = mode === 'twilight';
  const u = `${uid}_${mode}`;

  const skyTop = isNight ? '#7E6BA8' : '#78B5D1';
  const skyMid = isNight ? '#9C87C2' : '#B9DFEC';
  const skyBot = isNight ? '#D9CBE4' : '#FFF8E8';
  const hillFar = isNight ? '#6B8B83' : '#9DC7A9';
  const hillMid = isNight ? '#5C8574' : '#81B29A';
  const hillNear = isNight ? '#4F7768' : '#6FA489';
  const pathCol = isNight ? '#E7DAC6' : '#F6E7CE';
  const pondTop = isNight ? '#5E88A8' : '#7EC0D8';
  const pondBot = isNight ? '#456A87' : '#5E9EBA';

  const animCss = animated
    ? `<style>
      .${u}_cloud { animation: ${u}_drift 22s ease-in-out infinite alternate; }
      .${u}_glow { animation: ${u}_pulse 5.2s ease-in-out infinite; }
      .${u}_ripple { animation: ${u}_wave 4.8s ease-in-out infinite; transform-origin: 880px 596px; }
      @keyframes ${u}_drift { from { transform: translateX(-14px); } to { transform: translateX(16px); } }
      @keyframes ${u}_pulse { 0%,100% { opacity: 0.62; } 50% { opacity: 0.98; } }
      @keyframes ${u}_wave { 0%,100% { transform: scaleX(0.98); opacity: 0.55; } 50% { transform: scaleX(1.03); opacity: 0.85; } }
      @media (prefers-reduced-motion: reduce) { .${u}_cloud, .${u}_glow, .${u}_ripple { animation: none; } }
    </style>`
    : '';

  const slotGuides = showSlotGuides
    ? `<g data-layer="slot-guides" opacity="0.72">
        ${Object.values(TERRARIUM_V2_ZONES)
          .flatMap((z) =>
            z.slots.map(
              (s) =>
                `<g data-slot-id="${s.id}" data-zone="${z.id}">
                  <circle cx="${s.x}" cy="${s.y}" r="26" fill="#FFFDF7" fill-opacity="0.38" stroke="#3D322C" stroke-width="2" stroke-dasharray="5 5"/>
                  <circle cx="${s.x}" cy="${s.y}" r="4" fill="#E07A5F"/>
                </g>`,
            ),
          )
          .join('')}
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${isNight ? 'Akşam Sakin Teraryum' : 'Güneşli Canlı Teraryum'}">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="56%" stop-color="${skyMid}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
      <radialGradient id="${u}_celestial" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C8" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="#F2CC8F" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}_pond" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pondTop}"/>
        <stop offset="100%" stop-color="${pondBot}"/>
      </linearGradient>
      <linearGradient id="${u}_trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#B07A56"/>
        <stop offset="100%" stop-color="#8C5B3C"/>
      </linearGradient>
    </defs>
    ${animCss}

    <!-- Sky backdrop -->
    <rect width="1280" height="720" fill="url(#${u}_sky)" filter="url(#${u}_paper)"/>

    <!-- Sun or Moon -->
    <g data-zone="sky" class="${u}_glow">
      <circle cx="${isNight ? 1055 : 196}" cy="${isNight ? 132 : 128}" r="112" fill="url(#${u}_celestial)"/>
      ${
        isNight
          ? `<path d="M1070 84 C1034 90 1014 128 1028 164 C1042 194 1082 204 1110 184 C1078 184 1056 164 1056 132 C1056 112 1062 96 1070 84 Z" fill="#FFF4C8" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<path d="M196 76 C226 76 248 98 248 128 C248 158 226 180 196 180 C166 180 144 158 144 128 C144 98 166 76 196 76 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
      }
    </g>

    <!-- Soft drifting storybook clouds -->
    <g class="${u}_cloud" opacity="${isNight ? '0.52' : '0.92'}">
      <path d="M312 142 C304 114 334 96 364 104 C382 82 426 84 440 110 C468 108 486 132 474 154 C464 168 336 170 318 158 C312 154 310 148 312 142 Z" fill="${isNight ? '#EAE0F2' : '#FFFDF7'}" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M726 118 C720 94 748 78 776 86 C794 64 838 66 854 90 C882 88 900 112 888 132 C878 146 750 148 732 136 C726 132 724 124 726 118 Z" fill="${isNight ? '#EAE0F2' : '#FFFDF7'}" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    ${
      isNight
        ? `<g class="${u}_glow" fill="#FFF4C8">
            <path d="M242 96 Q246 84 250 96 Q262 100 250 104 Q246 116 242 104 Q230 100 242 96 Z"/>
            <path d="M518 74 Q521 65 524 74 Q533 77 524 80 Q521 89 518 80 Q509 77 518 74 Z"/>
            <path d="M920 156 Q923 148 926 156 Q934 159 926 162 Q923 170 920 162 Q912 159 920 156 Z"/>
            <path d="M134 198 Q137 190 140 198 Q148 201 140 204 Q137 212 134 204 Q126 201 134 198 Z"/>
          </g>`
        : ''
    }

    <!-- Distant rolling storybook hills -->
    <path d="M-20 412 C180 318 390 330 610 388 C840 442 1050 326 1300 378 L1300 720 L-20 720 Z" fill="${hillFar}" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Midground meadow -->
    <path data-zone="meadow" d="M-20 468 C210 398 460 418 708 468 C928 512 1110 422 1300 458 L1300 720 L-20 720 Z" fill="${hillMid}" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Storybook tree framing right-back (Wind chime perch) -->
    <g id="${u}_tree">
      <path d="M1126 462 C1132 374 1144 294 1140 218 C1154 218 1172 222 1184 222 C1176 306 1188 388 1204 466 Z" fill="url(#${u}_trunk)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Hanging branch for wind chime -->
      <path d="M1142 262 C1086 246 1044 236 1004 244 C1048 256 1094 268 1142 284 Z" fill="url(#${u}_trunk)" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Lush leafy crown -->
      <path d="M1044 224 C1022 162 1068 106 1134 112 C1172 82 1244 96 1266 146 C1304 176 1296 244 1246 266 C1198 286 1068 278 1044 224 Z" fill="${isNight ? '#5C8A78' : '#70A88B'}" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1088 186 C1094 152 1138 134 1176 146 C1214 140 1246 172 1236 206" fill="none" stroke="${isNight ? '#81B29A' : '#A9D4B8'}" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    </g>

    <!-- Foreground gentle meadow & warm pebble path -->
    <path d="M-20 554 C240 500 500 526 730 564 C968 602 1138 548 1300 572 L1300 720 L-20 720 Z" fill="${hillNear}" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 720 C156 640 242 588 362 562 C474 538 552 518 632 478 C674 456 710 462 728 482 C666 534 558 584 446 624 C346 660 278 690 244 720 Z" fill="${pathCol}" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Magic Pond (Sihirli Gölet) -->
    <g data-zone="pond">
      <path d="M642 604 C644 542 752 514 888 522 C1022 530 1136 566 1126 624 C1116 682 992 706 854 700 C724 694 640 660 642 604 Z" fill="url(#${u}_pond)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="${u}_ripple" d="M744 584 C796 572 864 574 918 584 M826 632 C886 622 962 626 1018 638" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
      <!-- Organic lily pads -->
      <path d="M708 622 C692 608 712 588 742 592 C768 596 778 616 762 628 C744 640 722 634 728 622 L718 616 Z" fill="#81B29A" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1018 584 C1004 572 1022 556 1048 560 C1070 564 1078 580 1064 590 C1050 600 1032 594 1036 584 Z" fill="#81B29A" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Tiny lotus blossom -->
      <path d="M736 592 C730 578 738 568 746 578 C752 566 762 574 756 592 Z" fill="#E89A84" stroke="#3D322C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Meadow wildflowers & warm pebbles -->
    <g stroke="#3D322C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M142 592 C140 570 144 556 148 544" fill="none"/>
      <path d="M148 544 C138 534 156 524 158 538 C170 532 172 548 156 550 C162 560 144 562 148 544 Z" fill="#F2CC8F"/>
      <path d="M518 634 C516 614 522 600 526 588" fill="none"/>
      <path d="M526 588 C516 578 534 570 536 582 C548 576 550 592 534 594 C540 604 522 604 526 588 Z" fill="#E07A5F"/>
      <path d="M1176 626 C1174 606 1180 592 1184 580" fill="none"/>
      <path d="M1184 580 C1174 570 1192 562 1194 574 C1206 568 1208 584 1192 586 C1198 596 1180 596 1184 580 Z" fill="#B8A1D9"/>
    </g>

    ${
      isNight
        ? `<g class="${u}_glow">
            <circle cx="290" cy="492" r="14" fill="url(#${u}_celestial)"/>
            <circle cx="290" cy="492" r="3.5" fill="#FFF4C8"/>
            <circle cx="628" cy="442" r="16" fill="url(#${u}_celestial)"/>
            <circle cx="628" cy="442" r="3.8" fill="#FFF4C8"/>
            <circle cx="1018" cy="412" r="14" fill="url(#${u}_celestial)"/>
            <circle cx="1018" cy="412" r="3.4" fill="#FFF4C8"/>
          </g>`
        : ''
    }

    ${slotGuides}
  </svg>`;
}

/**
 * 3 Teraryum Bakım Aracı SVG üretir (viewBox 0 0 240 240).
 * @param {'watering_can' | 'fruit_basket' | 'wind_chime'} propId
 * @param {{ uid?: string }} [options]
 */
export function renderCarePropSvg(propId, { uid = 'care' } = {}) {
  const u = `${uid}_${propId}`;
  let body = '';
  let aria = 'Teraryum Bakım Aracı';

  if (propId === 'watering_can') {
    aria = 'Sihirli Sulama Kabı';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EE9478"/>
          <stop offset="100%" stop-color="#D46A4F"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Rear handle -->
        <path d="M84 96 C46 92 38 156 76 168" fill="none" stroke-width="8" stroke="#3D322C"/>
        <path d="M84 96 C46 92 38 156 76 168" fill="none" stroke-width="4" stroke="#F2CC8F"/>
        <!-- Spout -->
        <path d="M150 144 C178 128 194 106 206 90 L216 102 C198 126 180 150 152 166 Z" fill="url(#${u}_body)"/>
        <!-- Rose sprinkler head -->
        <path d="M202 82 C214 74 226 88 220 102 C212 110 198 96 202 82 Z" fill="#F2CC8F"/>
        <!-- Main rounded pitcher body -->
        <path d="M80 94 C104 86 138 86 154 94 C162 128 164 164 152 186 C132 196 98 196 78 186 C68 164 72 126 80 94 Z" fill="url(#${u}_body)"/>
        <!-- Top rim & flower crest -->
        <path d="M82 94 C104 104 134 104 152 94 C140 84 94 84 82 94 Z" fill="#FFFDF7"/>
        <path d="M116 128 C108 118 124 112 124 124 C134 120 136 134 124 136 C128 146 112 146 116 128 Z" fill="#F2CC8F" stroke-width="2.4"/>
        <!-- Water droplets -->
        <path d="M222 118 C226 126 226 134 220 134 C214 134 216 126 222 118 Z" fill="#6BA3BE" stroke-width="2.4"/>
        <path d="M206 136 C210 144 210 152 204 152 C198 152 200 144 206 136 Z" fill="#6BA3BE" stroke-width="2.4"/>
      </g>`;
  } else if (propId === 'fruit_basket') {
    aria = 'Meyve Sepeti';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_basket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F2CC8F"/>
          <stop offset="100%" stop-color="#D4A362"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Arched handle -->
        <path d="M62 118 C64 46 176 46 178 118" fill="none" stroke-width="9" stroke="#3D322C"/>
        <path d="M62 118 C64 46 176 46 178 118" fill="none" stroke-width="4.5" stroke="#D4A362"/>
        <!-- Fruits peeking out -->
        <path d="M82 116 C70 94 90 76 108 86 C122 80 132 102 118 120 Z" fill="#E07A5F"/>
        <path d="M124 114 C122 86 144 74 156 90 C170 94 166 116 146 122 Z" fill="#81B29A"/>
        <path d="M104 122 C96 100 120 92 132 104 C144 100 148 118 132 126 Z" fill="#F2CC8F"/>
        <!-- Leaf -->
        <path d="M108 84 C114 70 128 70 124 84 C118 88 112 88 108 84 Z" fill="#81B29A" stroke-width="2.6"/>
        <!-- Woven basket body -->
        <path d="M46 118 C82 112 158 112 194 118 C186 162 168 190 120 192 C72 190 54 162 46 118 Z" fill="url(#${u}_basket)"/>
        <path d="M56 142 C96 148 144 148 184 142 M66 168 C98 174 142 174 174 168" fill="none" stroke-width="2.6" opacity="0.65"/>
        <path d="M88 118 L94 188 M120 116 L120 192 M152 118 L146 188" fill="none" stroke-width="2.4" opacity="0.55"/>
      </g>`;
  } else {
    aria = 'Rüzgâr Çanı';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_hoop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E6B87A"/>
          <stop offset="100%" stop-color="#C89353"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <!-- Hanging loop -->
        <path d="M120 26 C106 38 106 54 120 62 C134 54 134 38 120 26 Z" fill="none"/>
        <path d="M120 62 L78 86 M120 62 L162 86 M120 62 L120 82" fill="none" stroke-width="2.6"/>
        <!-- Wooden ring -->
        <path d="M62 86 C86 74 154 74 178 86 C178 100 154 108 120 108 C86 108 62 100 62 86 Z" fill="url(#${u}_hoop)"/>
        <!-- Chime strings -->
        <path d="M82 104 L82 152 M106 108 L106 176 M134 108 L134 166 M158 104 L158 144" fill="none" stroke-width="2.4"/>
        <!-- Ceramic bells & stars -->
        <path d="M74 152 C74 138 90 138 90 152 L94 172 L70 172 Z" fill="#6BA3BE"/>
        <path d="M98 176 C98 162 114 162 114 176 L118 202 L94 202 Z" fill="#E07A5F"/>
        <path d="M126 166 C126 152 142 152 142 166 L146 190 L122 190 Z" fill="#81B29A"/>
        <path d="M158 140 Q162 128 166 140 Q178 144 166 148 Q162 160 158 148 Q146 144 158 140 Z" fill="#F2CC8F"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${aria}">${body}</svg>`;
}

/**
 * Bobo Renk Zarı mikro widget SVG (240×240).
 * @param {{ uid?: string }} [options]
 */
export function renderColorDiceSvg({ uid = 'dice' } = {}) {
  const u = `${uid}_color`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Bobo Renk Zarı">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="100%" stop-color="#F6E9D2"/>
      </linearGradient>
      <linearGradient id="${u}_left" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F4E2C6"/>
        <stop offset="100%" stop-color="#E5CBA6"/>
      </linearGradient>
      <linearGradient id="${u}_right" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E9D3B4"/>
        <stop offset="100%" stop-color="#D4B58D"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Sparkles around dice -->
      <path d="M44 64 Q48 52 52 64 Q64 68 52 72 Q48 84 44 72 Q32 68 44 64 Z" fill="#F2CC8F" stroke-width="2.4"/>
      <path d="M192 54 Q195 44 198 54 Q208 57 198 60 Q195 70 192 60 Q182 57 192 54 Z" fill="#B8A1D9" stroke-width="2.4"/>
      <!-- Soft isometric wooden cube -->
      <path d="M120 46 C148 56 176 70 192 86 C172 104 146 118 120 128 C94 118 68 104 48 86 C64 70 92 56 120 46 Z" fill="url(#${u}_top)"/>
      <path d="M48 86 C72 104 96 118 120 128 C120 156 120 182 118 202 C90 192 64 176 50 156 C46 134 46 108 48 86 Z" fill="url(#${u}_left)"/>
      <path d="M120 128 C144 118 168 104 192 86 C194 108 194 134 190 156 C176 176 150 192 118 202 C120 182 120 156 120 128 Z" fill="url(#${u}_right)"/>
      <!-- Painterly color pips -->
      <path d="M114 78 C122 72 134 78 130 88 C124 96 108 90 114 78 Z" fill="#E07A5F" stroke-width="2.6"/>
      <path d="M72 122 C80 116 90 124 86 134 C80 142 66 134 72 122 Z" fill="#6BA3BE" stroke-width="2.6"/>
      <path d="M90 158 C98 152 108 160 104 170 C98 178 84 170 90 158 Z" fill="#81B29A" stroke-width="2.6"/>
      <path d="M142 138 C150 132 160 140 156 150 C150 158 136 150 142 138 Z" fill="#F2CC8F" stroke-width="2.6"/>
      <path d="M164 118 C172 112 180 120 176 130 C170 136 158 128 164 118 Z" fill="#B8A1D9" stroke-width="2.6"/>
      <path d="M156 164 C164 158 174 166 170 176 C164 182 150 174 156 164 Z" fill="#E07A5F" stroke-width="2.6"/>
    </g>
  </svg>`;
}

/**
 * Duyusal Parçacık Buketi SVG (240×240) — dokunma anında uçuşacak organik şekiller.
 * @param {{ uid?: string }} [options]
 */
export function renderSensoryParticlesSvg({ uid = 'part' } = {}) {
  const u = `${uid}_sensory`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Duyusal Parçacık Buketi">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <!-- Heart -->
      <path d="M74 96 C62 76 36 82 42 104 C48 124 74 138 74 138 C74 138 100 124 106 104 C112 82 86 76 74 96 Z" fill="#E07A5F"/>
      <!-- Star -->
      <path d="M156 54 Q166 84 196 92 Q166 100 156 130 Q146 100 116 92 Q146 84 156 54 Z" fill="#F2CC8F"/>
      <!-- Water drop -->
      <path d="M168 144 C184 168 188 192 168 196 C148 192 152 168 168 144 Z" fill="#6BA3BE"/>
      <!-- Sprout leaf -->
      <path d="M68 194 C64 168 88 152 114 158 C110 184 90 198 68 194 Z" fill="#81B29A"/>
      <path d="M74 190 C88 178 98 170 108 162" fill="none" stroke-width="2.4"/>
      <!-- Tiny sparkle dot -->
      <path d="M124 148 Q128 138 132 148 Q142 152 132 156 Q128 166 124 156 Q114 152 124 148 Z" fill="#B8A1D9" stroke-width="2.4"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TERRARIUM_V2_PACK09 = {
    TERRARIUM_V2_VIEWBOX,
    TERRARIUM_V2_MODES,
    TERRARIUM_V2_ZONES,
    CARE_PROPS_3,
    renderTerrariumV2Svg,
    renderCarePropSvg,
    renderColorDiceSvg,
    renderSensoryParticlesSvg,
  };
}
