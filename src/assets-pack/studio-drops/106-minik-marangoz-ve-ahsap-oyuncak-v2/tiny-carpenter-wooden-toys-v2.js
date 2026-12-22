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

export const CARPENTER_SCENES_2 = [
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

export const WOODEN_TOYS_4 = [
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

export const CRAFT_TOOLS_4 = [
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

export const WOOD_GLAZES_4 = [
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
export function renderCarpenterWorkbenchStageSvg(opts = {}) {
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
export function renderWoodenToyCardSvg(toyId) {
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
export function renderCraftToolCardSvg(toolId) {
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
export function buildTinyCarpenterCardSvg(opts = {}) {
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
export function playCarpenterChimeCue(step = 1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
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
export function speakCarpenterLine(toyId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const t = WOODEN_TOYS_4.find((x) => x.id === toyId) || WOODEN_TOYS_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? t.noteEn : t.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack106Bundle() {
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
