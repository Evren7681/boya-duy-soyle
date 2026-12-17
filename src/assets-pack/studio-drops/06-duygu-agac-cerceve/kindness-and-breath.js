/**
 * Boya · Duy · Söyle — Paket 06: Canlı Büyüyen İyilik Ağacı & Nefes Balonu Sahnesi
 * Klasör: src/assets-pack/studio-drops/06-duygu-agac-cerceve/
 *
 * - Canlı Büyüyen İyilik Ağacı (4 büyüme evresi + 5 bağımsız ağaç öğesi: yaprak, çiçek, meyve, kuş, huzur damlası)
 * - Nefes Balonu Sahnesi (5.2sn nefes halkası, 'inhale' | 'hold' | 'exhale', Bobo sepet slotu)
 * - Sanat İncili: #3D322C organik kontur, Calm Tech guaj paleti, kâğıt greni
 */

export const CALM_INK = '#3D322C';

export const TREE_ORNAMENTS_5 = Object.freeze([
  { id: 'leaf', assetSlot: 'tree.ornament.leaf', fileName: 'svg/tree-leaf.svg', trName: 'İyilik Yaprağı', enName: 'Kindness Leaf' },
  { id: 'flower', assetSlot: 'tree.ornament.flower', fileName: 'svg/tree-flower.svg', trName: 'Paylaşma Çiçeği', enName: 'Sharing Blossom' },
  { id: 'fruit', assetSlot: 'tree.ornament.fruit', fileName: 'svg/tree-fruit.svg', trName: 'Cesaret Meyvesi', enName: 'Courage Apple' },
  { id: 'bird', assetSlot: 'tree.ornament.bird', fileName: 'svg/tree-bird.svg', trName: 'Neşe Kuşu', enName: 'Joy Songbird' },
  { id: 'calm_drop', assetSlot: 'tree.ornament.calm_drop', fileName: 'svg/tree-calm_drop.svg', trName: 'Huzur Damlası', enName: 'Calm Dewdrop' },
]);

export function renderTreeOrnamentFragment(kind, x = 0, y = 0, scale = 1) {
  switch (kind) {
    case 'leaf':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="leaf">
        <path d="M0 16 C-18 4 -18 -18 0 -24 C18 -18 18 4 0 16 Z" fill="#81B29A" stroke="${CALM_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M0 18 L0 -12" stroke="${CALM_INK}" stroke-width="2.4" stroke-linecap="round"/>
      </g>`;
    case 'flower':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="flower">
        <circle cx="0" cy="-12" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="11" cy="-3" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="7" cy="10" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="-7" cy="10" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="-11" cy="-3" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="0" cy="0" r="7" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="2.6"/>
      </g>`;
    case 'fruit':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="fruit">
        <path d="M0 -14 C-16 -22 -24 0 -14 14 C-6 22 6 22 14 14 C24 0 16 -22 0 -14 Z" fill="#E07A5F" stroke="${CALM_INK}" stroke-width="3.2"/>
        <path d="M0 -14 L3 -24" stroke="${CALM_INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M3 -20 C12 -24 16 -16 8 -14 Z" fill="#81B29A" stroke="${CALM_INK}" stroke-width="2.2"/>
      </g>`;
    case 'bird':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="bird">
        <ellipse cx="0" cy="2" rx="18" ry="13" fill="#6BA3BE" stroke="${CALM_INK}" stroke-width="3.2"/>
        <path d="M-18 2 L-30 -6 L-24 8 Z" fill="#6BA3BE" stroke="${CALM_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M16 -2 L25 1 L16 5 Z" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="2.4"/>
        <circle cx="8" cy="-3" r="2.8" fill="${CALM_INK}"/>
      </g>`;
    case 'calm_drop':
    default:
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="calm_drop">
        <path d="M0 -22 C14 -2 18 14 0 20 C-18 14 -14 -2 0 -22 Z" fill="#B8A1D9" stroke="${CALM_INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="-4" cy="4" r="3.5" fill="#FFFDF7" opacity="0.85"/>
      </g>`;
  }
}

export function renderStandaloneOrnamentSvg(kind, { uid = 'orn06' } = {}) {
  const item = TREE_ORNAMENTS_5.find((o) => o.id === kind) || TREE_ORNAMENTS_5[0];
  const u = `${uid}_${item.id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -48 96 96" data-tree-ornament="${item.id}" role="img" aria-label="${item.trName}">
    <defs>
      <filter id="${u}_paper" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      ${renderTreeOrnamentFragment(item.id, 0, 0, 1.35)}
    </g>
  </svg>`;
}

/**
 * 4 evreli Canlı Büyüyen İyilik Ağacı SVG'si üretir (`agac.js` uyumlu).
 * @param {{ stage?: 1|2|3|4, leaves?: number, flowers?: number, fruits?: number, birds?: number, calmDrops?: number, animated?: boolean, uid?: string }} [options]
 */
export function renderKindnessTreeSvg({
  stage = 4,
  leaves = 5,
  flowers = 4,
  fruits = 3,
  birds = 2,
  calmDrops = 3,
  animated = true,
  uid = 'tree06',
} = {}) {
  const u = `${uid}_s${stage}`;
  const canopyScale = stage === 1 ? 0.45 : stage === 2 ? 0.7 : stage === 3 ? 0.88 : 1;
  const leafPts = [[220,240],[310,170],[410,210],[250,310],[380,295],[320,250]];
  const flowerPts = [[248,196],[366,184],[436,268],[194,284]];
  const fruitPts = [[284,274],[358,246],[316,322]];
  const birdPts = [[206,180],[442,202]];
  const dropPts = [[230,356],[336,350],[414,348]];

  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:320px 540px;animation:${u}_ks 5.2s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" data-kindness-tree="true" data-tree-stage="${stage}" role="img" aria-label="Büyüyen İyilik Ağacı Evre ${stage}">
    <defs>
      <linearGradient id="${u}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#E7F4F6"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_canopy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#98C8B0"/><stop offset="100%" stop-color="#6F9F87"/>
      </linearGradient>
      <filter id="${u}_paper" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="640" height="640" rx="36" fill="url(#${u}_bg)"/>
      <path d="M0 520 C170 486 470 486 640 520 L640 640 L0 640 Z" fill="#9BC7AE"/>
      <g class="${animated ? `${u}_sway` : ''}">
        <!-- Warm Storybook Trunk -->
        <path d="M276 544 C290 454 294 388 286 312 L354 312 C346 388 350 454 366 544 C336 554 306 554 276 544 Z"
          fill="#B57E52" stroke="${CALM_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Growing Canopy -->
        <g transform="translate(320, 270) scale(${canopyScale}) translate(-320, -270)">
          <path d="M148 296 C116 206 196 122 288 134 C338 92 448 118 474 194 C524 224 508 332 430 348 C362 362 278 362 212 348 C172 342 156 322 148 296 Z"
            fill="url(#${u}_canopy)" stroke="${CALM_INK}" stroke-width="5.2" stroke-linejoin="round"/>
          <g data-tree-layer="leaves">${leafPts.slice(0, leaves).map(([x, y]) => renderTreeOrnamentFragment('leaf', x, y, 0.85)).join('')}</g>
          <g data-tree-layer="flowers">${flowerPts.slice(0, flowers).map(([x, y]) => renderTreeOrnamentFragment('flower', x, y, 0.85)).join('')}</g>
          <g data-tree-layer="fruits">${fruitPts.slice(0, fruits).map(([x, y]) => renderTreeOrnamentFragment('fruit', x, y, 0.88)).join('')}</g>
          <g data-tree-layer="birds">${birdPts.slice(0, birds).map(([x, y]) => renderTreeOrnamentFragment('bird', x, y, 0.9)).join('')}</g>
          <g data-tree-layer="calmDrops">${dropPts.slice(0, calmDrops).map(([x, y]) => renderTreeOrnamentFragment('calm_drop', x, y, 0.78)).join('')}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * 5.2sn nefes ritmli Sıcak Hava Nefes Balonu Sahnesi üretir.
 * @param {{ phase?: 'inhale'|'hold'|'exhale', animated?: boolean, uid?: string }} [options]
 */
export function renderBreathBalloonSvg({ phase = 'inhale', animated = true, uid = 'br06' } = {}) {
  const u = `${uid}_${phase}`;
  const scale = phase === 'inhale' ? 1.07 : phase === 'hold' ? 1.04 : 0.94;
  const css = animated
    ? `<style>
        .${u}_breath{transform-origin:300px 260px;animation:${u}_kb 5.2s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{transform:translateY(8px) scale(.94)}50%{transform:translateY(-14px) scale(1.06)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" data-breath-balloon="true" data-breath-phase="${phase}" role="img" aria-label="Nefes Balonu Sahnesi">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#B8A1D9" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="#DDF0F8"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <radialGradient id="${u}_aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F2CC8F" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="600" height="600" rx="36" fill="url(#${u}_sky)"/>
      <!-- Soft drifting clouds -->
      <path d="M56 164 C42 164 38 148 50 140 C58 122 86 118 104 130 C120 116 154 122 162 142 C176 144 178 164 162 164 Z" fill="#FFFDF7" opacity="0.9"/>
      <path d="M430 434 C416 434 412 418 424 410 C432 392 460 388 478 400 C494 386 528 392 536 412 C550 414 552 434 536 434 Z" fill="#FFFDF7" opacity="0.9"/>
      <!-- Breathing Hot-Air Balloon -->
      <g class="${animated ? `${u}_breath` : ''}" transform="translate(300,260) scale(${animated ? 1 : scale}) translate(-300,-260)">
        <circle cx="300" cy="240" r="196" fill="url(#${u}_aura)"/>
        <path d="M300 94 C392 94 446 166 432 250 C420 318 366 364 334 388 L266 388 C234 364 180 318 168 250 C154 166 208 94 300 94 Z"
          fill="#E07A5F" stroke="${CALM_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M300 94 C346 106 368 176 356 260 C348 318 326 364 316 388 L284 388 C274 364 252 318 244 260 C232 176 254 106 300 94 Z"
          fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="4"/>
        <path d="M276 388 L272 444 M324 388 L328 444" stroke="${CALM_INK}" stroke-width="4" stroke-linecap="round"/>
        <!-- Bobo Basket Slot -->
        <g data-slot="bobo-basket-slot" data-anchor="300,446">
          <path d="M258 444 L342 444 L334 504 C312 512 288 512 266 504 Z" fill="#C98A54" stroke="${CALM_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
      </g>
    </g>
  </svg>`;
}
