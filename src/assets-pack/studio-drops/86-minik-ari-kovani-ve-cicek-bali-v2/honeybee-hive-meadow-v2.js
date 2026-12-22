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

export const BEEHIVE_SCENES_2 = [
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

export const MEADOW_BLOSSOMS_4 = [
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

export const BEE_HONEY_ITEMS_4 = [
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

export function renderBeehiveSceneSvg(sceneId = 'sunny_clover_meadow') {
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

export function renderMeadowBlossomSvg(blossomId = 'daisy') {
  const fId = `p86_bl_${blossomId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${blossomId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF5E8"/>
      ${drawBlossom(blossomId, 160, 146, 1.4, true)}
    </g>
  </svg>`;
}

export function renderBeeItemSvg(itemId = 'fluffy_bee') {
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
export function renderBeehiveMeadowStageSvg({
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

export function playBeeHumChime(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function playHoneyHarvestCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function speakBeeFact(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.94;
    u.pitch = 1.08;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore
  }
}

export function getHoneybeeHiveAssets() {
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
