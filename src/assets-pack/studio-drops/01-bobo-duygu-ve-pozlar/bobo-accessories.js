/**
 * Boya · Duy · Söyle — Paket 01: Bobo 5 Slotlu Ankraj Aksesuarları
 * Slotlar: head | neck | outfit | hand | pouch (Kanguru kesesi sürpriz yuvası!)
 */

export const BOBO_INK = '#3D322C';

export const BOBO_ANCHORS = Object.freeze({
  outfit: { x: 200, y: 255, zOrder: 1, labelTr: 'Kıyafet', labelEn: 'Outfit' },
  pouch: { x: 200, y: 276, zOrder: 2, labelTr: 'Kanguru Kesesi', labelEn: 'Pouch Friend' },
  neck: { x: 200, y: 210, zOrder: 3, labelTr: 'Boyun', labelEn: 'Neck' },
  head: { x: 200, y: 118, zOrder: 4, labelTr: 'Baş / Şapka', labelEn: 'Head' },
  hand: { x: 136, y: 246, zOrder: 5, labelTr: 'El / Eşya', labelEn: 'Hand Prop' },
});

export const BOBO_ACCESSORIES_12 = Object.freeze([
  {
    id: 'artist_beret',
    slot: 'head',
    assetSlot: 'wardrobe.head.artist_beret',
    labelTr: 'Ressam Beresi',
    labelEn: 'Artist Beret',
    ageMode: 'all',
    wordEn: 'beret',
    wordTr: 'bere',
    renderLocal: (u) => `
      <g transform="translate(0, -10)">
        <path d="M-50 6 C-58 -24 -12 -46 34 -34 C56 -28 62 -4 44 10 C18 20 -26 20 -50 6 Z"
          fill="url(#${u}_coral)" stroke="${BOBO_INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-40 9 C-14 19 20 18 40 9 C36 2 14 0 -10 2 C-24 3 -36 5 -40 9 Z"
          fill="#C56248" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-4 -36 C-8 -47 2 -50 6 -40" fill="none" stroke="${BOBO_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M22 -20 L26 -12 L34 -11 L28 -5 L29 3 L22 -1 L15 3 L16 -5 L10 -11 L18 -12 Z"
          fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6" stroke-linejoin="round"/>
      </g>`,
  },
  {
    id: 'flower_crown',
    slot: 'head',
    assetSlot: 'wardrobe.head.flower_crown',
    labelTr: 'Çiçekli Taç',
    labelEn: 'Wildflower Crown',
    ageMode: 'all',
    wordEn: 'flower crown',
    wordTr: 'çiçekli taç',
    renderLocal: () => `
      <g transform="translate(0, -4)">
        <path d="M-54 6 C-34 -14 34 -14 54 6" fill="none" stroke="#81B29A" stroke-width="9" stroke-linecap="round"/>
        <path d="M-54 6 C-34 -14 34 -14 54 6" fill="none" stroke="${BOBO_INK}" stroke-width="3.6" stroke-linecap="round"/>
        <g transform="translate(-32, -4)">
          <circle cx="-7" cy="0" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="7" cy="0" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="-7" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="7" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="0" r="5" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.2"/>
        </g>
        <g transform="translate(0, -10)">
          <circle cx="-9" cy="0" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="9" cy="0" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="-9" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="9" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="0" r="6" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.4"/>
        </g>
        <g transform="translate(32, -4)">
          <circle cx="-7" cy="0" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="7" cy="0" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="-7" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="7" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="0" r="5" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="2.2"/>
        </g>
      </g>`,
  },
  {
    id: 'astronaut_helmet',
    slot: 'head',
    assetSlot: 'wardrobe.head.astronaut_helmet',
    labelTr: 'Astronot Kaskı',
    labelEn: 'Space Helmet',
    ageMode: 'all',
    wordEn: 'space helmet',
    wordTr: 'astronot kaskı',
    renderLocal: () => `
      <g transform="translate(0, 44)">
        <path d="M-76 16 C-82 -48 -46 -84 0 -84 C46 -84 82 -48 76 16 C72 44 48 56 0 56 C-48 56 -72 44 -76 16 Z"
          fill="#6BA3BE" fill-opacity="0.22" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M-46 -56 C-28 -72 8 -74 28 -62" fill="none" stroke="#FFFDF7" stroke-width="6.5" stroke-linecap="round" opacity="0.82"/>
        <path d="M-60 40 C-26 52 26 52 60 40 L54 56 C22 66 -22 66 -54 56 Z"
          fill="#6BA3BE" stroke="${BOBO_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="-74" cy="4" r="10" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4"/>
        <circle cx="74" cy="4" r="10" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4"/>
      </g>`,
  },
  {
    id: 'sleep_cap',
    slot: 'head',
    assetSlot: 'wardrobe.head.sleep_cap',
    labelTr: 'Uyku Başlığı',
    labelEn: 'Sleep Cap',
    ageMode: 'all',
    wordEn: 'sleep cap',
    wordTr: 'uyku başlığı',
    renderLocal: (u) => `
      <g transform="translate(4, -6)">
        <path d="M-54 14 C-52 -24 -12 -46 32 -32 C62 -22 78 6 72 34 C58 26 54 14 48 8 C22 14 -24 18 -54 14 Z"
          fill="url(#${u}_lavender)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-56 10 C-24 2 22 2 52 10 C56 18 52 24 44 24 C16 18 -20 18 -48 24 C-56 24 -60 18 -56 10 Z"
          fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="72" cy="40" r="13" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="4.5"/>
      </g>`,
  },
  {
    id: 'sage_scarf',
    slot: 'neck',
    assetSlot: 'wardrobe.neck.sage_scarf',
    labelTr: 'Adaçayı Fular',
    labelEn: 'Sage Scarf',
    ageMode: 'all',
    wordEn: 'scarf',
    wordTr: 'fular',
    renderLocal: (u) => `
      <g>
        <path d="M-46 -4 C-18 10 18 10 46 -4 C52 8 48 20 34 22 C10 26 -14 26 -36 22 C-48 20 -52 8 -46 -4 Z"
          fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-38 18 C-56 32 -66 52 -58 66 C-46 70 -30 58 -24 38 C-20 28 -24 20 -38 18 Z"
          fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-30 8 C-8 14 14 14 34 8" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
      </g>`,
  },
  {
    id: 'star_collar',
    slot: 'neck',
    assetSlot: 'wardrobe.neck.star_collar',
    labelTr: 'Yıldızlı Yaka',
    labelEn: 'Star Collar',
    ageMode: 'all',
    wordEn: 'star collar',
    wordTr: 'yıldızlı yaka',
    renderLocal: () => `
      <g>
        <path d="M-44 0 C-22 14 22 14 44 0 L38 18 C16 28 -16 28 -38 18 Z"
          fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M0 10 L5 20 L16 21 L8 28 L10 38 L0 33 L-10 38 L-8 28 L-16 21 L-5 20 Z"
          fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="3.4" stroke-linejoin="round"/>
      </g>`,
  },
  {
    id: 'painter_apron',
    slot: 'outfit',
    assetSlot: 'wardrobe.outfit.painter_apron',
    labelTr: 'Ressam Önlüğü',
    labelEn: 'Painter Apron',
    ageMode: 'all',
    wordEn: 'apron',
    wordTr: 'önlük',
    renderLocal: (u) => `
      <g>
        <path d="M-36 -38 C-42 -2 -48 34 -42 62 C-16 74 16 74 42 62 C48 34 42 -2 36 -38 C16 -30 -16 -30 -36 -38 Z"
          fill="url(#${u}_sky)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-24 12 L24 12 L22 44 C10 52 -10 52 -22 44 Z"
          fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-12" cy="-8" r="5" fill="#E07A5F"/>
        <circle cx="14" cy="-14" r="4.5" fill="#F2CC8F"/>
        <circle cx="6" cy="2" r="4" fill="#81B29A"/>
      </g>`,
  },
  {
    id: 'hero_cape',
    slot: 'outfit',
    assetSlot: 'wardrobe.outfit.hero_cape',
    labelTr: 'İyilik Pelerini',
    labelEn: 'Kindness Cape',
    ageMode: 'all',
    wordEn: 'cape',
    wordTr: 'pelerin',
    renderLocal: (u) => `
      <g>
        <path d="M-46 -40 C-74 2 -92 48 -78 80 C-56 84 -42 66 -36 42 Z"
          fill="url(#${u}_coral)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M46 -40 C74 2 92 48 78 80 C56 84 42 66 36 42 Z"
          fill="url(#${u}_coral)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-44 -42 C-16 -28 16 -28 44 -42" fill="none" stroke="#F2CC8F" stroke-width="6.5" stroke-linecap="round"/>
      </g>`,
  },
  {
    id: 'wooden_paintbrush',
    slot: 'hand',
    assetSlot: 'wardrobe.hand.wooden_paintbrush',
    labelTr: 'Tahta Boya Fırçası',
    labelEn: 'Paintbrush',
    ageMode: 'all',
    wordEn: 'paintbrush',
    wordTr: 'boya fırçası',
    renderLocal: () => `
      <g transform="rotate(24)">
        <path d="M-5 36 L-4 -18 L4 -18 L5 36 C3 42 -3 42 -5 36 Z"
          fill="#C98A54" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <rect x="-5.5" y="-28" width="11" height="12" rx="2" fill="#D9D3C7" stroke="${BOBO_INK}" stroke-width="3.6"/>
        <path d="M-7 -28 C-12 -44 -2 -58 2 -64 C10 -52 14 -38 7 -28 Z"
          fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-2 -56 C2 -60 6 -56 7 -46 C3 -44 -3 -46 -2 -56 Z" fill="#E07A5F"/>
      </g>`,
  },
  {
    id: 'star_pillow',
    slot: 'hand',
    assetSlot: 'wardrobe.hand.star_pillow',
    labelTr: 'Yıldız Uyku Yastığı',
    labelEn: 'Star Pillow',
    ageMode: 'all',
    wordEn: 'star pillow',
    wordTr: 'yıldız yastık',
    renderLocal: (u) => `
      <g transform="translate(8, 2)">
        <path d="M0 -42 C7 -42 13 -22 19 -17 C26 -13 46 -13 48 -5 C50 2 33 13 30 21 C28 28 36 46 29 50 C22 54 7 41 0 41 C-7 41 -22 54 -29 50 C-36 46 -28 28 -30 21 C-33 13 -50 2 -48 -5 C-46 -13 -26 -13 -19 -17 C-13 -22 -7 -42 0 -42 Z"
          fill="url(#${u}_honey)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-11 2 Q-7 7 -3 2 M3 2 Q7 7 11 2" fill="none" stroke="${BOBO_INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M-4 11 Q0 15 4 11" fill="none" stroke="${BOBO_INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>`,
  },
  {
    id: 'pouch_crayon',
    slot: 'pouch',
    assetSlot: 'wardrobe.pouch.crayon_set',
    labelTr: 'Keseden Bakan Boya Kalemi',
    labelEn: 'Pocket Crayon',
    ageMode: 'all',
    wordEn: 'crayon',
    wordTr: 'boya kalemi',
    renderLocal: () => `
      <g transform="translate(0, -10)">
        <g transform="translate(-14, 2) rotate(-14)">
          <path d="M-8 24 L-8 -16 L0 -32 L8 -16 L8 24 Z" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-8 -8 L8 -8 M-8 6 L8 6" stroke="#FFFDF7" stroke-width="3.2"/>
        </g>
        <g transform="translate(14, 4) rotate(12)">
          <path d="M-8 24 L-8 -16 L0 -32 L8 -16 L8 24 Z" fill="#6BA3BE" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-8 -8 L8 -8 M-8 6 L8 6" stroke="#F2CC8F" stroke-width="3.2"/>
        </g>
      </g>`,
  },
  {
    id: 'pouch_star_buddy',
    slot: 'pouch',
    assetSlot: 'wardrobe.pouch.star_buddy',
    labelTr: 'Kese Dostu Minik Yıldız',
    labelEn: 'Pocket Star Buddy',
    ageMode: 'all',
    wordEn: 'little star',
    wordTr: 'minik yıldız',
    renderLocal: (u) => `
      <g transform="translate(0, -14)">
        <path d="M0 -28 L8 -10 L27 -8 L12 5 L17 24 L0 14 L-17 24 L-12 5 L-27 -8 L-8 -10 Z"
          fill="url(#${u}_honey)" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <circle cx="-6" cy="-2" r="2.6" fill="${BOBO_INK}"/>
        <circle cx="6" cy="-2" r="2.6" fill="${BOBO_INK}"/>
        <path d="M-4 6 Q0 10 4 6" fill="none" stroke="${BOBO_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`,
  },
]);

export function findAccessorySvg(accessoryId, uid) {
  if (!accessoryId || accessoryId === 'none') return '';
  const acc = BOBO_ACCESSORIES_12.find((a) => a.id === accessoryId);
  return acc ? acc.renderLocal(uid) : '';
}
