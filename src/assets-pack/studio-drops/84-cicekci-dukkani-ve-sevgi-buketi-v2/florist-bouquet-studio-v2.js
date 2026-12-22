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

export const FLORIST_SCENES_2 = [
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

export const SEASONAL_FLOWERS_4 = [
  { id: 'tulip', titleTr: 'Pembe Lale', titleEn: 'Pink Tulip', color: '#E97D90' },
  { id: 'daisy', titleTr: 'Güneş Papatyası', titleEn: 'Sunny Daisy', color: '#F6D258' },
  { id: 'lavender', titleTr: 'Mis Lavanta', titleEn: 'Sweet Lavender', color: '#9F86C9' },
  { id: 'sunflower', titleTr: 'Neşeli Ayçiçeği', titleEn: 'Happy Sunflower', color: '#EDA73B' },
];

export const BOUQUET_VASES_4 = [
  { id: 'wicker_basket', titleTr: 'Hasır Sepet', titleEn: 'Wicker Basket', color: '#D8A972' },
  { id: 'cream_pitcher', titleTr: 'Krem Sürahi', titleEn: 'Cream Pitcher', color: '#F4EAE0' },
  { id: 'kraft_wrap', titleTr: 'Kurdeleli Kâğıt', titleEn: 'Ribboned Paper', color: '#E3C39C' },
  { id: 'glass_jar', titleTr: 'Pırıltılı Kavanoz', titleEn: 'Sparkle Jar', color: '#CBE7F4' },
];

export const GIFT_RECIPIENTS_4 = [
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

export function renderFloristSceneSvg(sceneId = 'sunny_florist_shop') {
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

export function renderFlowerStemSvg(flowerId = 'tulip') {
  const fId = `p84_fl_${flowerId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${flowerId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF5EA"/>
      ${drawFlowerHead(flowerId, 160, 134, 1.45, 0)}
    </g>
  </svg>`;
}

export function renderVaseOptionSvg(vaseId = 'wicker_basket') {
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

export function renderBouquetStageSvg({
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

export function buildLoveBouquetCardSvg({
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

export function playFlowerPickCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function playWaterSprinkleCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function playBouquetGiftChime(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function getFloristBouquetAssets() {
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
