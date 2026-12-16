/**
 * Boya Duy Söyle — Paket 3: 6 Resimli Kitap Masal Sahnesi (SVG)
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/story-scenes.js
 *
 * - Tüm sahneler tek oran: viewBox="0 0 800 450"
 * - Sıcak resimli kitap estetiği (#3D322C yumuşak konturlar, pastel/suluboya gradient'ler)
 * - Her sahnede:
 *     <g data-story-hero-slot transform="translate(x, y)">  -> Paket 2 paintedCreations enjeksiyonu
 *     <g data-story-bobo-slot transform="translate(x, y)">  -> Paket 1 Bobo karakter katmanı
 */

export const STORY_SCENE_VIEWBOX = Object.freeze({ width: 800, height: 450 });

export const STORY_SCENES = Object.freeze({
  sunny_meadow: {
    id: 'sunny_meadow',
    trName: 'Güneşli Çayır ve Piknik Tepesi',
    enName: 'Sunny Meadow & Picnic Hill',
    isBedtime: false,
    heroSlot: { x: 545, y: 278, size: 150 },
    boboSlot: { x: 252, y: 292, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#9BD4F7"/>
          <stop offset="55%" stop-color="#DDF2FF"/>
          <stop offset="100%" stop-color="#FFF7DC"/>
        </linearGradient>
        <radialGradient id="${uid}_sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF6B8"/>
          <stop offset="65%" stop-color="#F8C957"/>
          <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}_hill1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6CFA2"/>
          <stop offset="100%" stop-color="#7FB685"/>
        </linearGradient>
        <linearGradient id="${uid}_hill2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8EC48B"/>
          <stop offset="100%" stop-color="#619B6A"/>
        </linearGradient>
        <linearGradient id="${uid}_path" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBE9C6"/>
          <stop offset="100%" stop-color="#EBD1A3"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Sun -->
      <circle cx="678" cy="86" r="66" fill="url(#${uid}_sun)"/>
      <circle cx="678" cy="86" r="34" fill="#FFE066" stroke="#3D322C" stroke-width="2.5" stroke-opacity="0.35"/>
      <!-- Soft storybook clouds -->
      <path d="M92 98 C82 98 76 86 84 78 C88 64 108 58 122 68 C134 54 160 58 166 76 C180 78 184 96 170 98 Z" fill="#FFFDF8" opacity="0.92"/>
      <path d="M402 74 C394 74 390 64 396 58 C402 46 420 44 430 52 C442 44 462 50 464 64 C474 66 476 74 466 74 Z" fill="#FFFDF8" opacity="0.86"/>
      <!-- Far rolling hills -->
      <path d="M-10 302 C140 226 300 240 460 284 C590 318 700 246 810 278 L810 460 L-10 460 Z" fill="url(#${uid}_hill1)"/>
      <!-- Near meadow -->
      <path d="M-10 326 C180 286 350 322 520 306 C650 294 740 314 810 300 L810 460 L-10 460 Z" fill="url(#${uid}_hill2)"/>
      <!-- Winding cream picnic path -->
      <path d="M352 456 C378 394 426 364 476 346 C512 332 544 316 558 300 C510 308 456 322 406 344 C344 370 292 408 266 456 Z" fill="url(#${uid}_path)" opacity="0.92"/>
      <!-- Apple tree on left -->
      <path d="M98 338 C102 284 102 246 94 206 L124 206 C118 248 120 292 128 338 Z" fill="#A8744F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M112 104 C68 104 38 134 46 170 C28 190 42 228 78 230 C96 244 134 244 152 228 C186 226 196 186 174 166 C182 132 152 104 112 104 Z" fill="#7FB685" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="82" cy="166" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="136" cy="154" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="114" cy="198" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Picnic blanket -->
      <path d="M294 368 C338 354 416 356 458 370 L432 414 C382 422 326 420 278 408 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M322 362 L308 412 M368 360 L362 417 M414 364 L412 416 M288 386 L446 388" stroke="#F07468" stroke-width="3" stroke-opacity="0.45"/>
      <!-- Wildflowers -->
      <g>
        <circle cx="158" cy="392" r="7" fill="#F8C957" stroke="#3D322C" stroke-width="2"/>
        <circle cx="188" cy="408" r="6" fill="#E77AA4" stroke="#3D322C" stroke-width="2"/>
        <circle cx="654" cy="384" r="7" fill="#FFF9EE" stroke="#3D322C" stroke-width="2"/>
        <circle cx="654" cy="384" r="3" fill="#F8C957"/>
        <circle cx="696" cy="402" r="6.5" fill="#F07468" stroke="#3D322C" stroke-width="2"/>
      </g>
    `,
  },

  whispering_forest: {
    id: 'whispering_forest',
    trName: 'Fısıldayan Orman ve Mantar Patikası',
    enName: 'Whispering Forest & Mushroom Trail',
    isBedtime: false,
    heroSlot: { x: 540, y: 278, size: 148 },
    boboSlot: { x: 256, y: 294, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BBE3CF"/>
          <stop offset="55%" stop-color="#E7F6E5"/>
          <stop offset="100%" stop-color="#FFF7DE"/>
        </linearGradient>
        <linearGradient id="${uid}_floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#87BA88"/>
          <stop offset="100%" stop-color="#5B8F63"/>
        </linearGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="38%" r="50%">
          <stop offset="0%" stop-color="#FFF6C4" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFF6C4" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <circle cx="400" cy="180" r="220" fill="url(#${uid}_glow)"/>
      <!-- Distant forest silhouettes -->
      <path d="M-10 310 C60 220 130 220 190 296 C250 206 340 212 396 292 C464 202 554 204 614 294 C676 218 746 220 810 302 L810 455 L-10 455 Z" fill="#9BC49C"/>
      <!-- Warm forest clearing -->
      <path d="M-10 318 C170 282 340 314 504 298 C640 284 736 304 810 294 L810 455 L-10 455 Z" fill="url(#${uid}_floor)"/>
      <!-- Curved mossy trail -->
      <path d="M180 454 C244 396 332 362 426 352 C516 342 608 358 670 454 Z" fill="#F2E1BE" opacity="0.86"/>
      <!-- Left storybook oak -->
      <path d="M62 348 C70 264 68 188 54 92 L114 92 C102 186 106 268 118 348 Z" fill="#9A6B47" stroke="#3D322C" stroke-width="3.2"/>
      <ellipse cx="88" cy="236" rx="15" ry="20" fill="#5A3D29" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M-10 116 C38 72 138 66 196 112 C210 154 166 184 114 176 C64 190 4 172 -10 116 Z" fill="#6AA573" stroke="#3D322C" stroke-width="3"/>
      <!-- Right cosy mushroom house -->
      <path d="M652 332 C648 286 658 262 694 262 C730 262 740 286 736 332 Z" fill="#FFF7E5" stroke="#3D322C" stroke-width="3"/>
      <path d="M618 268 C626 212 664 194 694 194 C724 194 762 212 770 268 C734 278 654 278 618 268 Z" fill="#F07468" stroke="#3D322C" stroke-width="3"/>
      <circle cx="662" cy="234" r="10" fill="#FFF9EE"/><circle cx="718" cy="228" r="12" fill="#FFF9EE"/><circle cx="696" cy="252" r="7" fill="#FFF9EE"/>
      <path d="M680 332 L680 296 C680 284 708 284 708 296 L708 332 Z" fill="#B57B4C" stroke="#3D322C" stroke-width="2.6"/>
      <!-- Hanging forest lantern -->
      <path d="M174 162 L174 202" stroke="#3D322C" stroke-width="2.6"/>
      <rect x="162" y="202" width="24" height="30" rx="9" fill="#FFE066" stroke="#3D322C" stroke-width="2.6"/>
      <!-- Little mushrooms -->
      <path d="M148 398 L148 378 M136 380 C138 366 158 366 160 380 Z" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <path d="M612 406 L612 388 M602 390 C604 378 620 378 622 390 Z" fill="#F59B56" stroke="#3D322C" stroke-width="2.4"/>
    `,
  },

  starlight_bedroom: {
    id: 'starlight_bedroom',
    trName: 'Yıldızlı Uyku Odası ve Ay Penceresi',
    enName: 'Starlight Bedroom & Moon Window',
    isBedtime: true,
    heroSlot: { x: 552, y: 274, size: 146 },
    boboSlot: { x: 266, y: 292, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#222C5A"/>
          <stop offset="65%" stop-color="#33407A"/>
          <stop offset="100%" stop-color="#48528C"/>
        </linearGradient>
        <linearGradient id="${uid}_win" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#171E45"/>
          <stop offset="100%" stop-color="#3C4A88"/>
        </linearGradient>
        <radialGradient id="${uid}_lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE699" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFE699" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_wall)"/>
      <!-- Wooden floor -->
      <rect x="0" y="348" width="800" height="102" fill="#5A456B"/>
      <line x1="0" y1="348" x2="800" y2="348" stroke="#2D2340" stroke-width="3"/>
      <!-- Arched moon window -->
      <path d="M312 246 L312 114 C312 58 488 58 488 114 L488 246 Z" fill="url(#${uid}_win)" stroke="#F6EBD6" stroke-width="6" stroke-linejoin="round"/>
      <!-- Crescent moon inside window -->
      <path d="M418 100 C392 106 382 134 396 156 C408 176 436 180 452 164 C432 168 414 156 410 138 C406 122 410 110 418 100 Z" fill="#FFF2B2"/>
      <!-- Twinkling stars -->
      <circle cx="348" cy="116" r="3.5" fill="#FFF6C4"/><circle cx="372" cy="182" r="2.6" fill="#FFF6C4"/>
      <circle cx="456" cy="118" r="3" fill="#FFF6C4"/><circle cx="446" cy="204" r="2.5" fill="#FFF6C4"/>
      <line x1="400" y1="70" x2="400" y2="246" stroke="#F6EBD6" stroke-width="4" opacity="0.65"/>
      <line x1="312" y1="168" x2="488" y2="168" stroke="#F6EBD6" stroke-width="4" opacity="0.65"/>
      <!-- Cozy glowing bedside lamp -->
      <circle cx="136" cy="242" r="88" fill="url(#${uid}_lamp)"/>
      <rect x="92" y="294" width="88" height="66" rx="12" fill="#8C5E3C" stroke="#261C33" stroke-width="3"/>
      <path d="M114 260 L158 260 L148 220 L124 220 Z" fill="#F8C957" stroke="#261C33" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M136 260 L136 294" stroke="#261C33" stroke-width="4"/>
      <!-- Soft starry rug -->
      <ellipse cx="412" cy="398" rx="236" ry="34" fill="#6F74B3" stroke="#261C33" stroke-width="2.8"/>
      <ellipse cx="412" cy="398" rx="196" ry="22" fill="#8D8CC4" opacity="0.55"/>
      <!-- Floating lullaby stars -->
      <path d="M642 104 L646 116 L658 120 L646 124 L642 136 L638 124 L626 120 L638 116 Z" fill="#FFE699"/>
      <path d="M196 108 L199 116 L207 119 L199 122 L196 130 L193 122 L185 119 L193 116 Z" fill="#FFE699" opacity="0.85"/>
    `,
  },

  rainbow_village: {
    id: 'rainbow_village',
    trName: 'Gökkuşağı Kasaba Meydanı',
    enName: 'Rainbow Village Square',
    isBedtime: false,
    heroSlot: { x: 548, y: 280, size: 148 },
    boboSlot: { x: 256, y: 294, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6DAF8"/>
          <stop offset="65%" stop-color="#E7F6FF"/>
          <stop offset="100%" stop-color="#FFF6E2"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Soft Storybook Rainbow Arc -->
      <path d="M120 306 A280 230 0 0 1 680 306" fill="none" stroke="#F07468" stroke-width="18" stroke-linecap="round" opacity="0.72"/>
      <path d="M138 306 A262 212 0 0 1 662 306" fill="none" stroke="#F8C957" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <path d="M156 306 A244 194 0 0 1 644 306" fill="none" stroke="#7FB685" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <path d="M174 306 A226 176 0 0 1 626 306" fill="none" stroke="#68B5E8" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <!-- Village hill -->
      <path d="M-10 318 C200 280 580 280 810 318 L810 456 L-10 456 Z" fill="#8CC18A"/>
      <!-- Cobblestone square -->
      <ellipse cx="400" cy="390" rx="285" ry="52" fill="#F7E7C8" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.35"/>
      <!-- Left Art Cottage -->
      <rect x="64" y="218" width="124" height="104" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M48 228 L126 164 L204 228 Z" fill="#F07468" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="108" y="266" width="36" height="56" rx="16" fill="#A8744F" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="126" cy="206" r="12" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Right Paint Wall / Story Arch -->
      <rect x="614" y="224" width="124" height="98" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M600 232 L676 172 L752 232 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="646" y="254" width="60" height="44" rx="8" fill="#FFF2B2" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Festive bunting flags -->
      <path d="M188 220 Q400 258 614 224" fill="none" stroke="#3D322C" stroke-width="2.2"/>
      <path d="M250 232 L266 254 L280 235 Z" fill="#F07468"/><path d="M340 241 L354 264 L370 242 Z" fill="#F8C957"/>
      <path d="M434 242 L448 264 L464 241 Z" fill="#7FB685"/><path d="M524 235 L538 256 L554 232 Z" fill="#A68CE0"/>
    `,
  },

  ocean_cove: {
    id: 'ocean_cove',
    trName: 'Sakin Deniz Koyu ve Deniz Feneri',
    enName: 'Calm Ocean Cove & Lighthouse',
    isBedtime: false,
    heroSlot: { x: 540, y: 288, size: 148 },
    boboSlot: { x: 244, y: 298, size: 144 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8BCBF0"/>
          <stop offset="65%" stop-color="#D7F1FF"/>
          <stop offset="100%" stop-color="#FFF5D8"/>
        </linearGradient>
        <linearGradient id="${uid}_sea" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#68B5E8"/>
          <stop offset="100%" stop-color="#3F8CC4"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Warm sun -->
      <circle cx="152" cy="94" r="36" fill="#FFE066"/>
      <!-- Ocean horizon -->
      <rect x="0" y="256" width="800" height="194" fill="url(#${uid}_sea)"/>
      <!-- Soft sea ripples -->
      <path d="M60 296 Q110 284 160 296 T260 296 M430 318 Q480 306 530 318 T630 318 M280 364 Q330 352 380 364 T480 364" fill="none" stroke="#FFF9EE" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
      <!-- Sandy shore on left -->
      <path d="M-10 342 C110 316 244 334 344 398 C380 422 396 440 412 456 L-10 456 Z" fill="#F6DCAA" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.35"/>
      <!-- Rocky island & striped lighthouse on right -->
      <path d="M618 282 C644 252 736 250 778 282 Z" fill="#90B78C" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M674 262 L684 134 L716 134 L726 262 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M681 174 L719 174 L721 200 L679 200 Z" fill="#F07468"/>
      <path d="M676 226 L724 226 L726 250 L674 250 Z" fill="#F07468"/>
      <rect x="682" y="106" width="36" height="28" rx="6" fill="#FFE066" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M676 108 L700 84 L724 108 Z" fill="#F07468" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Little sea star on sand -->
      <path d="M126 392 L132 404 L146 406 L136 414 L138 426 L126 420 L114 426 L116 414 L106 406 L120 404 Z" fill="#F59B56" stroke="#3D322C" stroke-width="2.2" stroke-linejoin="round"/>
    `,
  },

  cloud_observatory: {
    id: 'cloud_observatory',
    trName: 'Bulutların Üstündeki Gözlemevi',
    enName: 'Cloudtop Star Observatory',
    isBedtime: true,
    heroSlot: { x: 542, y: 244, size: 150 },
    boboSlot: { x: 256, y: 266, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#28356E"/>
          <stop offset="58%" stop-color="#5A63A6"/>
          <stop offset="100%" stop-color="#E7A895"/>
        </linearGradient>
        <linearGradient id="${uid}_cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#EADFF5"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Twinkling stars & constellations -->
      <circle cx="110" cy="78" r="3.4" fill="#FFF6C4"/><circle cx="220" cy="54" r="2.8" fill="#FFF6C4"/>
      <circle cx="364" cy="84" r="3.6" fill="#FFF6C4"/><circle cx="496" cy="58" r="2.6" fill="#FFF6C4"/>
      <circle cx="662" cy="86" r="3.8" fill="#FFF6C4"/><circle cx="728" cy="136" r="2.8" fill="#FFF6C4"/>
      <path d="M582 78 C554 86 544 114 558 136 C570 156 598 160 614 144 C594 148 576 136 572 118 C568 102 572 90 582 78 Z" fill="#FFE89E"/>
      <!-- Soft pastel cloud floor -->
      <path d="M-20 356 C18 302 98 294 152 328 C196 276 292 276 340 322 C396 272 500 274 554 324 C612 284 708 286 764 334 C792 328 812 342 820 364 L820 460 L-20 460 Z" fill="url(#${uid}_cloud)" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.22"/>
      <!-- Small brass telescope on left cloud -->
      <path d="M126 364 L144 318 L162 364" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M116 306 L176 282 L184 300 L124 322 Z" fill="#F8C957" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
    `,
  },
});

export function getStoryScene(sceneId) {
  return STORY_SCENES[sceneId] || STORY_SCENES.sunny_meadow;
}

/**
 * Verilen sahneyi tek başına veya Magic Loop eseri + Bobo pozu ile birlikte
 * kendi kendine yeten SVG olarak üretir.
 * @param {string} sceneId
 * @param {{ uid?: string, creation?: { id?: string, svgDataUrl?: string, wordTr?: string } | null, boboSvgDataUrl?: string | null }} [options]
 */
export function renderStorySceneSvg(
  sceneId,
  { uid = 'scene', creation = null, boboSvgDataUrl = null } = {},
) {
  const scene = getStoryScene(sceneId);
  const { x: hx, y: hy, size: hs } = scene.heroSlot;
  const { x: bx, y: by, size: bs } = scene.boboSlot;

  const heroInner =
    creation && creation.svgDataUrl
      ? `<image href="${creation.svgDataUrl}" x="${-hs / 2}" y="${-hs / 2}" width="${hs}" height="${hs}" data-creation-id="${creation.id || ''}"/>`
      : '';

  const boboInner = boboSvgDataUrl
    ? `<image href="${boboSvgDataUrl}" x="${-bs / 2}" y="${-bs / 2}" width="${bs}" height="${bs}"/>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" data-story-scene="${scene.id}" role="img" aria-label="${scene.trName}">
    ${scene.buildInnerSvg(uid)}
    <g data-story-bobo-slot transform="translate(${bx}, ${by})">${boboInner}</g>
    <g data-story-hero-slot transform="translate(${hx}, ${hy})">${heroInner}</g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_STORY_SCENES = {
    STORY_SCENE_VIEWBOX,
    STORY_SCENES,
    getStoryScene,
    renderStorySceneSvg,
  };
}
