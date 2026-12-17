/**
 * Boya · Duy · Söyle — Paket 04: Masal Terzisi & Kuaför — Kumaş Dokuları & Boyanabilir Saçlar
 * Klasör: src/assets-pack/studio-drops/04-masal-terzisi-kuafor/
 *
 * - 4 canlı kumaş dokusu: solid | sparkle (sim) | polka (puantiye) | rainbow (pastel gökkuşağı)
 * - 6 boyanabilir saç ve başlık modeli (Paket 01 BOBO_ANCHORS.head = 200,118 uyumlu)
 * - Her saç modelinde dokunulabilir/boyanabilir tutam bölgeleri (`data-dye-region`)
 * - Sanat İncili: #3D322C yuvarlak kontur, Calm Tech pastel palet, cinsiyetçi etiket yok
 */

export const TAILOR_INK = '#3D322C';

export const TAILOR_TEXTURES_4 = Object.freeze([
  { id: 'solid', trName: 'Guaj Düz', enName: 'Soft Gouache' },
  { id: 'sparkle', trName: 'Yıldız Simi', enName: 'Star Sparkle' },
  { id: 'polka', trName: 'Pastel Puantiye', enName: 'Pastel Polka' },
  { id: 'rainbow', trName: 'Gökkuşağı Şerit', enName: 'Pastel Rainbow' },
]);

export const TAILOR_DYE_PALETTE = Object.freeze([
  { id: 'coral', hex: '#E07A5F', trName: 'Mercan' },
  { id: 'honey', hex: '#F2CC8F', trName: 'Bal Sarısı' },
  { id: 'sage', hex: '#81B29A', trName: 'Adaçayı' },
  { id: 'sky', hex: '#6BA3BE', trName: 'Gök Mavisi' },
  { id: 'lavender', hex: '#B8A1D9', trName: 'Lavanta' },
  { id: 'cream', hex: '#FFF4E0', trName: 'Sıcak Krem' },
  { id: 'rose', hex: '#E9A5B2', trName: 'Gül Pembesi' },
  { id: 'cinnamon', hex: '#C98A54', trName: 'Tarçın' },
]);

/**
 * Verilen ana renk için sim, puantiye ve gökkuşağı SVG `<pattern>` tanımlarını üretir.
 * @param {string} u - benzersiz prefix
 * @param {string} [baseColor]
 */
export function renderTailorPatternDefs(u = 'tl04', baseColor = '#B8A1D9') {
  return `
    <pattern id="${u}_tex_sparkle" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="${baseColor}"/>
      <path d="M14 4 L16 11 L23 13 L16 15 L14 22 L12 15 L5 13 L12 11 Z" fill="#FFFDF7" opacity="0.72"/>
      <circle cx="5" cy="5" r="2" fill="#F2CC8F" opacity="0.88"/>
      <circle cx="24" cy="23" r="1.8" fill="#F2CC8F" opacity="0.82"/>
    </pattern>
    <pattern id="${u}_tex_polka" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="${baseColor}"/>
      <circle cx="7" cy="7" r="4.2" fill="#FFFDF7" opacity="0.76"/>
      <circle cx="19" cy="19" r="3.6" fill="#F2CC8F" opacity="0.74"/>
    </pattern>
    <pattern id="${u}_tex_rainbow" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
      <rect x="0" y="0" width="48" height="10" fill="#E07A5F" opacity="0.9"/>
      <rect x="0" y="10" width="48" height="10" fill="#F2CC8F" opacity="0.92"/>
      <rect x="0" y="20" width="48" height="10" fill="#81B29A" opacity="0.9"/>
      <rect x="0" y="30" width="48" height="10" fill="#6BA3BE" opacity="0.9"/>
      <rect x="0" y="40" width="48" height="8" fill="#B8A1D9" opacity="0.92"/>
    </pattern>
  `;
}

export function resolveFabricFill(texture = 'solid', baseColor = '#B8A1D9', u = 'tl04') {
  if (texture === 'sparkle') return `url(#${u}_tex_sparkle)`;
  if (texture === 'polka') return `url(#${u}_tex_polka)`;
  if (texture === 'rainbow') return `url(#${u}_tex_rainbow)`;
  return baseColor;
}

export const TAILOR_HEAD_ITEMS_6 = Object.freeze([
  {
    id: 'hair_wavy_strands',
    slot: 'head',
    assetSlot: 'tailor.hair.wavy_strands',
    trName: 'Dalgalı Boyanabilir Tutamlar',
    enName: 'Wavy Dyeable Locks',
    defaultColor: '#E07A5F',
    defaultAccent: '#F2CC8F',
    dyeRegions: ['strand_left', 'strand_top', 'strand_right'],
  },
  {
    id: 'hair_curly_puffs',
    slot: 'head',
    assetSlot: 'tailor.hair.curly_puffs',
    trName: 'Kıvırcık Bulut Bukleler',
    enName: 'Curly Cloud Puffs',
    defaultColor: '#B8A1D9',
    defaultAccent: '#E9A5B2',
    dyeRegions: ['strand_left', 'strand_top', 'strand_right'],
  },
  {
    id: 'hair_braid_ribbons',
    slot: 'head',
    assetSlot: 'tailor.hair.braid_ribbons',
    trName: 'Kurdeleli Masal Örgüsü',
    enName: 'Ribbon Story Braid',
    defaultColor: '#C98A54',
    defaultAccent: '#6BA3BE',
    dyeRegions: ['strand_top', 'strand_left', 'ribbon'],
  },
  {
    id: 'crown_star_tiara',
    slot: 'head',
    assetSlot: 'tailor.head.crown_star_tiara',
    trName: 'Yıldızlı Masal Tacı',
    enName: 'Starlight Tiara Crown',
    defaultColor: '#F2CC8F',
    defaultAccent: '#E07A5F',
    dyeRegions: ['crown_base', 'crown_gem'],
  },
  {
    id: 'veil_flower_wreath',
    slot: 'head',
    assetSlot: 'tailor.head.veil_flower_wreath',
    trName: 'Çiçekli Masal Duvağı',
    enName: 'Blossom Story Veil',
    defaultColor: '#FFF4E0',
    defaultAccent: '#E9A5B2',
    dyeRegions: ['veil_cloth', 'wreath_flowers'],
  },
  {
    id: 'hat_wizard_stars',
    slot: 'head',
    assetSlot: 'tailor.head.hat_wizard_stars',
    trName: 'Yıldızlı Hayal Şapkası',
    enName: 'Starry Dreamer Hat',
    defaultColor: '#6BA3BE',
    defaultAccent: '#F2CC8F',
    dyeRegions: ['hat_cone', 'hat_band'],
  },
]);

export function renderHeadItemFragment(
  itemId,
  { color, accent, strandColors = {}, texture = 'solid', u = 'tl04' } = {},
) {
  const item = TAILOR_HEAD_ITEMS_6.find((i) => i.id === itemId);
  const c1 = color || item?.defaultColor || '#E07A5F';
  const c2 = accent || item?.defaultAccent || '#F2CC8F';
  const fillMain = resolveFabricFill(texture, c1, u);
  const sL = strandColors.strand_left || c1;
  const sT = strandColors.strand_top || c2;
  const sR = strandColors.strand_right || c1;

  switch (itemId) {
    case 'hair_wavy_strands':
      return `<g data-tailor-item="hair_wavy_strands" transform="translate(200, 118)">
        <path data-dye-region="strand_left" d="M-46 6 C-76 24 -84 72 -58 96 C-42 74 -44 40 -34 18 Z"
          fill="${sL}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="strand_right" d="M46 6 C76 24 84 72 58 96 C42 74 44 40 34 18 Z"
          fill="${sR}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="strand_top" d="M-48 10 C-36 -30 36 -30 48 10 C24 -4 -24 -4 -48 10 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
      </g>`;

    case 'hair_curly_puffs':
      return `<g data-tailor-item="hair_curly_puffs" transform="translate(200, 118)">
        <circle data-dye-region="strand_left" cx="-54" cy="14" r="24" fill="${sL}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <circle data-dye-region="strand_right" cx="54" cy="14" r="24" fill="${sR}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <path data-dye-region="strand_top" d="M-38 2 C-42 -26 -14 -38 0 -26 C16 -40 44 -24 38 2 C18 -6 -18 -6 -38 2 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
      </g>`;

    case 'hair_braid_ribbons':
      return `<g data-tailor-item="hair_braid_ribbons" transform="translate(200, 118)">
        <path data-dye-region="strand_top" d="M-46 8 C-34 -26 34 -26 46 8 C20 -4 -20 -4 -46 8 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <g data-dye-region="strand_left" fill="${sL}" stroke="${TAILOR_INK}" stroke-width="3.8">
          <ellipse cx="-52" cy="28" rx="14" ry="12"/>
          <ellipse cx="-56" cy="48" rx="13" ry="11"/>
          <ellipse cx="-54" cy="68" rx="12" ry="10"/>
        </g>
        <g data-dye-region="ribbon" transform="translate(-54, 80)">
          <path d="M0 0 L-16 -8 L-14 10 Z M0 0 L16 -8 L14 10 Z" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="0" cy="0" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        </g>
      </g>`;

    case 'crown_star_tiara':
      return `<g data-tailor-item="crown_star_tiara" transform="translate(200, 114)">
        <path data-dye-region="crown_base" d="M-36 6 L-42 -22 L-16 -6 L0 -32 L16 -6 L42 -22 L36 6 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <circle data-dye-region="crown_gem" cx="0" cy="-12" r="7.5" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="-24" cy="-6" r="5" fill="#6BA3BE" stroke="${TAILOR_INK}" stroke-width="2.6"/>
        <circle cx="24" cy="-6" r="5" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="2.6"/>
      </g>`;

    case 'veil_flower_wreath':
      return `<g data-tailor-item="veil_flower_wreath" transform="translate(200, 118)">
        <path data-dye-region="veil_cloth" d="M-46 0 C-78 44 -86 112 -64 144 C-26 130 26 130 64 144 C86 112 78 44 46 0 Z"
          fill="${fillMain}" fill-opacity="0.72" stroke="${TAILOR_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <g data-dye-region="wreath_flowers">
          <path d="M-42 2 Q0 -14 42 2" fill="none" stroke="#81B29A" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-26" cy="-4" r="9.5" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="-9" r="11" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.8"/>
          <circle cx="26" cy="-4" r="9.5" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        </g>
      </g>`;

    case 'hat_wizard_stars':
    default:
      return `<g data-tailor-item="hat_wizard_stars" transform="translate(200, 114)">
        <ellipse cx="0" cy="6" rx="54" ry="13" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <path data-dye-region="hat_cone" d="M-34 4 C-22 -36 -6 -66 12 -74 C24 -52 32 -22 34 4 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="hat_band" d="M-32 0 Q0 8 32 0" fill="none" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>
        <path d="M2 -36 L5 -28 L13 -27 L7 -22 L8 -14 L2 -18 L-4 -14 L-3 -22 L-9 -27 L-1 -28 Z"
          fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.2" stroke-linejoin="round"/>
      </g>`;
  }
}
