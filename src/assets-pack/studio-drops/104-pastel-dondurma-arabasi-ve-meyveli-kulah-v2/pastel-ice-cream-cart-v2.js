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

export const ICE_CREAM_SCENES_2 = [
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

export const ICE_CREAM_FLAVORS_4 = [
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

export const ICE_CREAM_EXTRAS_4 = [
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
export function renderIceCreamCartStageSvg(opts = {}) {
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
      <!-- Bobo Ice Cream Helper on Right -->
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
export function renderIceCreamScoopCardSvg(flavorId) {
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
export function renderIceCreamExtraCardSvg(extraId) {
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
export function playIceCreamBellCue(scoopCount = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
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
export function speakIceCreamServingLine(flavorId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const fl = ICE_CREAM_FLAVORS_4.find((f) => f.id === flavorId) || ICE_CREAM_FLAVORS_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? fl.noteEn : fl.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.08;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack104Bundle() {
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
