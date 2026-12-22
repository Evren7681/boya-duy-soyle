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

export const POTTERY_SCENES_2 = [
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

export const POTTERY_SHAPES_4 = [
  { id: 'cozy_mug', titleTr: 'Sıcak Kupa', titleEn: 'Cozy Mug', defaultGlaze: 'terracotta', defaultStamp: 'heart' },
  { id: 'story_bowl', titleTr: 'Masal Kâsesi', titleEn: 'Story Bowl', defaultGlaze: 'sage', defaultStamp: 'leaf' },
  { id: 'flower_pot', titleTr: 'Çiçek Saksısı', titleEn: 'Flower Pot', defaultGlaze: 'honey', defaultStamp: 'polka' },
  { id: 'bird_house', titleTr: 'Minik Kuş Evi', titleEn: 'Tiny Birdhouse', defaultGlaze: 'lavender', defaultStamp: 'star' },
];

export const POTTERY_GLAZES_4 = [
  { id: 'terracotta', titleTr: 'Sıcak Terrakota', titleEn: 'Warm Terracotta', hex: '#DA7F5A', light: '#EEAA8B' },
  { id: 'sage', titleTr: 'Adaçayı Yeşili', titleEn: 'Sage Green', hex: '#7FA985', light: '#A8CCA9' },
  { id: 'lavender', titleTr: 'Pastel Lavanta', titleEn: 'Pastel Lavender', hex: '#A790C8', light: '#CAB8E3' },
  { id: 'honey', titleTr: 'Altın Bal', titleEn: 'Golden Honey', hex: '#E8B852', light: '#F6D888' },
];

export const POTTERY_STAMPS_4 = [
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

export function renderPotterySceneSvg(sceneId = 'pottery_workshop') {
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

export function renderPotteryShapeSvg(shapeId = 'cozy_mug', glazeId = 'terracotta', stampId = 'heart', fired = true) {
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

export function renderPotteryStampBadgeSvg(stampId = 'star') {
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
export function renderPotteryWheelStageSvg({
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

export function playClaySpinCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function playStampTapCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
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

export function playKilnChimeCue(soundOn = true) {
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

export function getMagicPotteryAssets() {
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
