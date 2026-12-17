/**
 * Boya · Duy · Söyle — Paket 04: Masal Terzisi & Kuaför — Kostümler, Ayakkabılar & Kese Eşlikçileri
 * Klasör: src/assets-pack/studio-drops/04-masal-terzisi-kuafor/
 *
 * - Paket 01 BOBO_ANCHORS tam uyumlu (`head`, `neck`, `outfit`, `pouch`, `hand` + `shoes`)
 * - 18 toplam Terzi & Kuaför öğesi (6 baş/saç + 6 kostüm/pelerin + 2 ayakkabı + 2 kese eşlikçisi + 2 el aracı)
 * - Canlı renk ve kumaş dokusu (solid | sparkle | polka | rainbow)
 */

import {
  TAILOR_INK,
  TAILOR_TEXTURES_4,
  TAILOR_DYE_PALETTE,
  TAILOR_HEAD_ITEMS_6,
  renderTailorPatternDefs,
  resolveFabricFill,
  renderHeadItemFragment,
} from './tailor-fabrics-and-hair.js';

export { TAILOR_INK, TAILOR_TEXTURES_4, TAILOR_DYE_PALETTE, renderTailorPatternDefs };

export const TAILOR_BODY_ITEMS_12 = Object.freeze([
  // 4 Outfits (anchor: 200,255)
  { id: 'outfit_sparkle_gown', slot: 'outfit', assetSlot: 'tailor.outfit.sparkle_gown', trName: 'Masal Balo Elbisesi', enName: 'Storybook Gala Dress', defaultColor: '#B8A1D9', defaultAccent: '#F2CC8F' },
  { id: 'outfit_flower_bridal', slot: 'outfit', assetSlot: 'tailor.outfit.flower_bridal', trName: 'Çiçekli Tül Elbise', enName: 'Blossom Tulle Gown', defaultColor: '#FFF4E0', defaultAccent: '#E9A5B2' },
  { id: 'outfit_hero_tunic', slot: 'outfit', assetSlot: 'tailor.outfit.hero_tunic', trName: 'Yıldızlı Kahraman Tuniği', enName: 'Star Hero Tunic', defaultColor: '#6BA3BE', defaultAccent: '#F2CC8F' },
  { id: 'outfit_meadow_overalls', slot: 'outfit', assetSlot: 'tailor.outfit.meadow_overalls', trName: 'Çiçekli Terzi Tulumu', enName: 'Garden Tailor Overalls', defaultColor: '#81B29A', defaultAccent: '#E07A5F' },
  // 2 Capes / Collars (anchor: 200,210)
  { id: 'neck_velvet_cape', slot: 'neck', assetSlot: 'tailor.neck.velvet_cape', trName: 'Sihirli Masal Pelerini', enName: 'Magic Story Cape', defaultColor: '#E07A5F', defaultAccent: '#F2CC8F' },
  { id: 'neck_petal_collar', slot: 'neck', assetSlot: 'tailor.neck.petal_collar', trName: 'Çiçek Yaprağı Yaka', enName: 'Petal Ruffle Collar', defaultColor: '#E9A5B2', defaultAccent: '#81B29A' },
  // 2 Shoes (anchor: 200,342)
  { id: 'shoes_glass_slippers', slot: 'shoes', assetSlot: 'tailor.shoes.glass_slippers', trName: 'Parıltılı Masal Ayakkabısı', enName: 'Sparkle Story Slippers', defaultColor: '#6BA3BE', defaultAccent: '#F2CC8F' },
  { id: 'shoes_rainbow_boots', slot: 'shoes', assetSlot: 'tailor.shoes.rainbow_boots', trName: 'Macera Yağmur Botu', enName: 'Adventure Rainbow Boots', defaultColor: '#E07A5F', defaultAccent: '#F2CC8F' },
  // 2 Pouch Companions (anchor: 200,276 — Bobo kangaroo pouch!)
  { id: 'pouch_mini_dragon', slot: 'pouch', assetSlot: 'tailor.pouch.mini_dragon', trName: 'Kese Dostu Yavru Ejderha', enName: 'Pouch Baby Dragon', defaultColor: '#81B29A', defaultAccent: '#F2CC8F' },
  { id: 'pouch_flower_bouquet', slot: 'pouch', assetSlot: 'tailor.pouch.flower_bouquet', trName: 'Kese Sürprizi Çiçek Buketi', enName: 'Pouch Wildflower Bouquet', defaultColor: '#E9A5B2', defaultAccent: '#81B29A' },
  // 2 Hand Props (anchor: 136,246)
  { id: 'hand_star_wand', slot: 'hand', assetSlot: 'tailor.hand.star_wand', trName: 'Yıldızlı Masal Asası', enName: 'Starlight Magic Wand', defaultColor: '#F2CC8F', defaultAccent: '#B8A1D9' },
  { id: 'hand_tailor_comb', slot: 'hand', assetSlot: 'tailor.hand.tailor_comb', trName: 'Sihirli Kuaför Tarağı', enName: 'Magic Salon Brush', defaultColor: '#E07A5F', defaultAccent: '#FFF4E0' },
]);

export const TAILOR_ITEMS_18 = Object.freeze([
  ...TAILOR_HEAD_ITEMS_6,
  ...TAILOR_BODY_ITEMS_12,
]);

export function renderTailorLayerFragment(
  itemId,
  { color, accent, strandColors, texture = 'solid', u = 'tl04' } = {},
) {
  if (TAILOR_HEAD_ITEMS_6.some((h) => h.id === itemId)) {
    return renderHeadItemFragment(itemId, { color, accent, strandColors, texture, u });
  }

  const item = TAILOR_BODY_ITEMS_12.find((i) => i.id === itemId) || TAILOR_BODY_ITEMS_12[0];
  const c1 = color || item.defaultColor;
  const c2 = accent || item.defaultAccent;
  const fillMain = resolveFabricFill(texture, c1, u);

  switch (item.id) {
    case 'outfit_sparkle_gown':
      return `<g data-tailor-item="outfit_sparkle_gown" transform="translate(200, 255)">
        <path data-dye-region="skirt" d="M-42 -16 L42 -16 C64 22 76 58 68 78 C24 88 -24 88 -68 78 C-76 58 -64 22 -42 -16 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path data-dye-region="bodice" d="M-36 -44 C-18 -34 18 -34 36 -44 L42 -12 L-42 -12 Z"
          fill="${c1}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-44 -14 Q0 -4 44 -14" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="0" cy="-10" r="8" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
      </g>`;

    case 'outfit_flower_bridal':
      return `<g data-tailor-item="outfit_flower_bridal" transform="translate(200, 255)">
        <path data-dye-region="skirt" d="M-44 -14 L44 -14 C70 24 82 62 72 80 C48 72 30 86 0 80 C-30 86 -48 72 -72 80 C-82 62 -70 24 -44 -14 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path data-dye-region="bodice" d="M-36 -44 Q0 -30 36 -44 L42 -12 L-42 -12 Z"
          fill="#FFFDF7" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-18" cy="-12" r="7" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="0" cy="-10" r="8" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="18" cy="-12" r="7" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.4"/>
      </g>`;

    case 'outfit_hero_tunic':
      return `<g data-tailor-item="outfit_hero_tunic" transform="translate(200, 255)">
        <path data-dye-region="bodice" d="M-46 -44 L46 -44 L54 58 C20 68 -20 68 -54 58 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <rect x="-48" y="10" width="96" height="14" rx="6" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.6"/>
        <path d="M0 -30 L6 -14 L22 -12 L10 -2 L13 12 L0 4 L-13 12 L-10 -2 L-22 -12 L-6 -14 Z"
          fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>`;

    case 'outfit_meadow_overalls':
      return `<g data-tailor-item="outfit_meadow_overalls" transform="translate(200, 255)">
        <path d="M-28 -44 L-24 -8 M28 -44 L24 -8" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>
        <path data-dye-region="bodice" d="M-42 -14 L42 -14 L48 64 L10 64 L6 36 L-6 36 L-10 64 L-48 64 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <rect x="-20" y="2" width="40" height="24" rx="8" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.4"/>
        <circle cx="-24" cy="-12" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="24" cy="-12" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
      </g>`;

    case 'neck_velvet_cape':
      return `<g data-tailor-item="neck_velvet_cape" transform="translate(200, 210)">
        <path data-dye-region="cape" d="M-38 0 C-74 28 -88 86 -72 118 C-26 106 26 106 72 118 C88 86 74 28 38 0 C14 14 -14 14 -38 0 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <circle cx="0" cy="8" r="10" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.4"/>
      </g>`;

    case 'neck_petal_collar':
      return `<g data-tailor-item="neck_petal_collar" transform="translate(200, 210)">
        <path data-dye-region="collar" d="M-42 -4 C-44 22 -24 28 -14 14 C-6 30 6 30 14 14 C24 28 44 22 42 -4 Q0 10 -42 -4 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="0" cy="8" r="6" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.6"/>
      </g>`;

    case 'shoes_glass_slippers':
      return `<g data-tailor-item="shoes_glass_slippers" transform="translate(200, 342)">
        <path d="M-56 -8 C-62 12 -24 16 -12 8 C-10 -4 -22 -10 -34 -4 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M56 -8 C62 12 24 16 12 8 C10 -4 22 -10 34 -4 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <circle cx="-36" cy="2" r="5" fill="${c2}"/><circle cx="36" cy="2" r="5" fill="${c2}"/>
      </g>`;

    case 'shoes_rainbow_boots':
      return `<g data-tailor-item="shoes_rainbow_boots" transform="translate(200, 342)">
        <path d="M-46 -26 L-20 -26 L-18 12 L-58 12 C-62 -2 -52 -6 -46 -6 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M46 -26 L20 -26 L18 12 L58 12 C62 -2 52 -6 46 -6 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="-48" y="-26" width="30" height="8" rx="4" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        <rect x="18" y="-26" width="30" height="8" rx="4" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
      </g>`;

    case 'pouch_mini_dragon':
      return `<g data-tailor-item="pouch_mini_dragon" transform="translate(200, 276)">
        <path d="M-16 -22 L-22 -38 L-8 -28 M16 -22 L22 -38 L8 -28" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-10" rx="22" ry="18" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3.6"/>
        <circle cx="-8" cy="-12" r="3.4" fill="${TAILOR_INK}"/><circle cx="8" cy="-12" r="3.4" fill="${TAILOR_INK}"/>
        <path d="M-5 -4 Q0 1 5 -4" fill="none" stroke="${TAILOR_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`;

    case 'pouch_flower_bouquet':
      return `<g data-tailor-item="pouch_flower_bouquet" transform="translate(200, 276)">
        <path d="M-14 0 L-18 -24 M0 0 L0 -30 M14 0 L18 -24" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-18" cy="-24" r="10" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="0" cy="-32" r="11" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="18" cy="-24" r="10" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="3"/>
      </g>`;

    case 'hand_star_wand':
      return `<g data-tailor-item="hand_star_wand" transform="translate(136, 246)">
        <path d="M12 26 L-22 -30" stroke="#C98A54" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M12 26 L-22 -30" stroke="${TAILOR_INK}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-24 -56 L-17 -38 L2 -36 L-12 -24 L-8 -6 L-24 -16 L-40 -6 L-36 -24 L-50 -36 L-31 -38 Z"
          fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="-24" cy="-30" r="6" fill="${c2}"/>
      </g>`;

    case 'hand_tailor_comb':
    default:
      return `<g data-tailor-item="hand_tailor_comb" transform="translate(136, 246)">
        <path d="M8 30 L-6 -4" stroke="${c1}" stroke-width="11" stroke-linecap="round"/>
        <path d="M8 30 L-6 -4" stroke="${TAILOR_INK}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="-14" cy="-24" rx="22" ry="28" transform="rotate(-24 -14 -24)" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="4"/>
        <ellipse cx="-14" cy="-24" rx="13" ry="18" transform="rotate(-24 -14 -24)" fill="${c2}"/>
      </g>`;
  }
}

/**
 * Tek bir Terzi/Kuaför öğesini bağımsız 400×400 (Bobo 5-slot koordinatlı) SVG olarak üretir.
 * @param {string} itemId
 * @param {{ color?: string, accent?: string, strandColors?: Record<string, string>, texture?: 'solid'|'sparkle'|'polka'|'rainbow', uid?: string }} [options]
 */
export function renderTailorItemSvg(
  itemId,
  { color, accent, strandColors, texture = 'solid', uid = 'tl04' } = {},
) {
  const item = TAILOR_ITEMS_18.find((i) => i.id === itemId) || TAILOR_ITEMS_18[0];
  const u = `${uid}_${item.id}`;
  const baseColor = color || item.defaultColor;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-tailor-slot="${item.slot}" data-tailor-id="${item.id}" data-texture="${texture}" role="img" aria-label="${item.trName}">
    <defs>
      ${renderTailorPatternDefs(u, baseColor)}
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      ${renderTailorLayerFragment(item.id, { color: baseColor, accent, strandColors, texture, u })}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TAILOR_PACK04 = {
    TAILOR_TEXTURES_4,
    TAILOR_DYE_PALETTE,
    TAILOR_ITEMS_18,
    renderTailorPatternDefs,
    renderTailorLayerFragment,
    renderTailorItemSvg,
  };
}
