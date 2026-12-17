/**
 * Boya · Duy · Söyle — Paket 05: Sihirli Garaj — 5 Çamur Katmanlı Araç & Değiştirilebilir Parçalar
 * Klasör: src/assets-pack/studio-drops/05-sihirli-garaj-pist/
 *
 * - 5 resimli kitap aracı (viewBox="0 0 520 340"): firetruck, excavator, rocket_car, monster_truck, race_car
 * - 3 kademeli yıkama: 'muddy' (5 dokunulabilir çamur lekesi data-mud-spot="1..5") | 'soapy' (sabun köpüğü) | 'clean' (yıldız cilası)
 * - Değiştirilebilir tekerlekler (classic | monster | star) ve tavan aksesuarları (none | siren | wings | flag)
 * - Sanat İncili: #3D322C organik kontur, Calm Tech pastel guaj, kâğıt greni
 */

export const GARAGE_INK = '#3D322C';
export const VEHICLE_VIEWBOX = Object.freeze({ width: 520, height: 340 });

export const GARAGE_VEHICLES_5 = Object.freeze([
  {
    id: 'firetruck',
    assetSlot: 'garage.vehicle.firetruck',
    fileName: 'svg/vehicle-firetruck.svg',
    trName: 'İtfaiye Arabası',
    enName: 'Story Firetruck',
    defaultColor: '#E07A5F',
    accentColor: '#F2CC8F',
    wheelL: { x: 148, y: 262 },
    wheelR: { x: 374, y: 262 },
    roofAnchor: { x: 258, y: 94 },
    defaultAddon: 'siren',
    defaultWheel: 'classic',
  },
  {
    id: 'excavator',
    assetSlot: 'garage.vehicle.excavator',
    fileName: 'svg/vehicle-excavator.svg',
    trName: 'Sarı Kepçe',
    enName: 'Friendly Excavator',
    defaultColor: '#F2CC8F',
    accentColor: '#E07A5F',
    wheelL: { x: 162, y: 264 },
    wheelR: { x: 342, y: 264 },
    roofAnchor: { x: 242, y: 98 },
    defaultAddon: 'flag',
    defaultWheel: 'monster',
  },
  {
    id: 'rocket_car',
    assetSlot: 'garage.vehicle.rocket_car',
    fileName: 'svg/vehicle-rocket_car.svg',
    trName: 'Yıldız Roket-Araba',
    enName: 'Star Rocket Car',
    defaultColor: '#B8A1D9',
    accentColor: '#F2CC8F',
    wheelL: { x: 158, y: 262 },
    wheelR: { x: 364, y: 262 },
    roofAnchor: { x: 256, y: 112 },
    defaultAddon: 'wings',
    defaultWheel: 'star',
  },
  {
    id: 'monster_truck',
    assetSlot: 'garage.vehicle.monster_truck',
    fileName: 'svg/vehicle-monster_truck.svg',
    trName: 'Pastel Canavar Kamyon',
    enName: 'Pastel Monster Truck',
    defaultColor: '#81B29A',
    accentColor: '#E07A5F',
    wheelL: { x: 146, y: 252 },
    wheelR: { x: 374, y: 252 },
    roofAnchor: { x: 260, y: 88 },
    defaultAddon: 'flag',
    defaultWheel: 'monster',
  },
  {
    id: 'race_car',
    assetSlot: 'garage.vehicle.race_car',
    fileName: 'svg/vehicle-race_car.svg',
    trName: 'Gökkuşağı Yarış Arabası',
    enName: 'Rainbow Race Car',
    defaultColor: '#6BA3BE',
    accentColor: '#F2CC8F',
    wheelL: { x: 152, y: 264 },
    wheelR: { x: 372, y: 264 },
    roofAnchor: { x: 262, y: 128 },
    defaultAddon: 'wings',
    defaultWheel: 'star',
  },
]);

export const WHEEL_STYLES_3 = Object.freeze([
  { id: 'classic', trName: 'Klasik Tekerlek', enName: 'Classic Wheel' },
  { id: 'monster', trName: 'Dev Tırtıllı Teker', enName: 'Monster Wheel' },
  { id: 'star', trName: 'Yıldız Jant', enName: 'Star Rim Wheel' },
]);

export const TOP_ADDONS_4 = Object.freeze([
  { id: 'none', trName: 'Sade Tavan', enName: 'Clean Roof' },
  { id: 'siren', trName: 'Parlayan Siren', enName: 'Glowing Siren' },
  { id: 'wings', trName: 'Masal Kanadı', enName: 'Story Wings' },
  { id: 'flag', trName: 'Yıldızlı Bayrak', enName: 'Star Flag' },
]);

function renderWheel(x, y, style, u, animated) {
  const spin = animated ? `class="${u}_spin"` : '';
  const outerR = style === 'monster' ? 54 : 42;
  const innerR = style === 'monster' ? 24 : 20;
  const treads = style === 'monster'
    ? [0, 45, 90, 135, 180, 225, 270, 315].map((deg) =>
        `<rect x="-7" y="${-outerR - 6}" width="14" height="12" rx="4" transform="rotate(${deg})" fill="#574B44" stroke="${GARAGE_INK}" stroke-width="2.4"/>`,
      ).join('')
    : '';
  const hub = style === 'star'
    ? `<path d="M0 -16 L5 -5 L16 -4 L7 4 L10 15 L0 9 L-10 15 L-7 4 L-16 -4 L-5 -5 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="2.6" stroke-linejoin="round"/>`
    : `<circle cx="0" cy="0" r="${innerR}" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.6"/>
       <circle cx="0" cy="0" r="8" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="2.6"/>`;

  return `<g transform="translate(${x}, ${y})" data-part="wheel" data-wheel-style="${style}">
    <g ${spin}>
      ${treads}
      <circle cx="0" cy="0" r="${outerR}" fill="#5E524B" stroke="${GARAGE_INK}" stroke-width="4.6"/>
      ${hub}
    </g>
  </g>`;
}

function renderTopAddon(x, y, addon, u, animated) {
  if (addon === 'none') return '';
  const pulse = animated ? `class="${u}_pulse"` : '';
  if (addon === 'siren') {
    return `<g transform="translate(${x}, ${y})" data-part="addon" data-addon="siren">
      <circle cx="0" cy="-16" r="28" fill="#F2CC8F" opacity="0.34" ${pulse}/>
      <path d="M-18 4 C-18 -24 18 -24 18 4 Z" fill="#6BA3BE" stroke="${GARAGE_INK}" stroke-width="3.8"/>
      <rect x="-22" y="2" width="44" height="10" rx="4" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.2"/>
    </g>`;
  }
  if (addon === 'wings') {
    return `<g transform="translate(${x - 36}, ${y + 24})" data-part="addon" data-addon="wings">
      <path d="M0 0 C-44 -42 -96 -28 -86 6 C-62 0 -46 18 -14 18 Z" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-16 4 C-46 -12 -64 -4 -66 6" fill="none" stroke="#B8A1D9" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x}, ${y})" data-part="addon" data-addon="flag">
    <path d="M0 8 L0 -46" stroke="${GARAGE_INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M0 -44 C22 -52 38 -32 54 -40 L50 -16 C34 -8 18 -26 0 -18 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
  </g>`;
}

function renderVehicleBody(vehicle, bodyColor, accent) {
  switch (vehicle.id) {
    case 'firetruck':
      return `<g data-paint-region="body">
        <!-- Ladder on roof -->
        <path d="M104 114 L318 114 M104 96 L318 96 M136 96 L136 114 M176 96 L176 114 M216 96 L216 114 M256 96 L256 114 M296 96 L296 114"
          stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M84 252 L84 134 C84 116 100 112 122 112 L344 112 C372 112 396 132 414 166 L442 184 C454 192 456 212 452 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M324 128 L384 128 C398 140 408 158 412 174 L324 174 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="108" y="192" width="212" height="22" rx="10" fill="${accent}" stroke="${GARAGE_INK}" stroke-width="3.6"/>
        <circle cx="436" cy="214" r="11" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
      </g>`;

    case 'excavator':
      return `<g data-paint-region="body">
        <!-- Articulated friendly digger arm + scoop -->
        <path d="M332 180 L414 112 L456 178" fill="none" stroke="${accent}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M332 180 L414 112 L456 178" fill="none" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M432 184 L486 170 C494 206 476 238 440 236 Z" fill="#C98A54" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <!-- Cabin & body -->
        <path d="M112 252 L112 178 C112 162 126 154 146 154 L172 154 L182 108 C186 96 202 92 222 92 L292 92 C312 92 326 106 330 130 L346 168 L368 184 L368 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M198 112 L294 112 C304 112 310 124 314 156 L192 156 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
      </g>`;

    case 'rocket_car':
      return `<g data-paint-region="body">
        <!-- Pastel rocket booster flame -->
        <path d="M84 206 C46 196 34 218 56 232 C38 242 54 256 84 242 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Sleek rocket fuselage -->
        <path d="M86 248 C82 174 140 138 240 132 C340 126 426 158 462 204 C446 236 392 252 330 252 L86 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Glass bubble cockpit -->
        <path d="M196 144 C216 96 306 96 326 144 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M132 198 C210 184 318 186 410 202" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      </g>`;

    case 'monster_truck':
      return `<g data-paint-region="body">
        <path d="M90 218 L96 156 C100 138 116 130 144 130 L176 130 L198 92 C210 82 296 82 316 94 L350 132 L416 142 C438 148 448 168 448 218 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M208 102 L306 102 L332 138 L194 138 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M116 184 L424 184" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      </g>`;

    case 'race_car':
    default:
      return `<g data-paint-region="body">
        <!-- Rear pastel spoiler -->
        <path d="M86 196 L72 146 L112 146 L118 192 Z" fill="${accent}" stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M84 252 C84 194 132 164 220 156 C250 124 318 124 348 158 C408 166 450 188 462 224 C464 242 448 252 426 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M236 160 C254 132 308 132 330 160 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="282" cy="206" r="20" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.6"/>
        <path d="M282 192 L286 202 L296 203 L288 210 L290 220 L282 214 L274 220 L276 210 L268 203 L278 202 Z" fill="${accent}"/>
      </g>`;
  }
}

function renderWashOverlays(washStage, u, animated) {
  if (washStage === 'muddy') {
    const spots = [
      [1, 152, 206, 26, 16],
      [2, 232, 184, 30, 18],
      [3, 308, 214, 28, 16],
      [4, 386, 198, 24, 15],
      [5, 266, 234, 22, 13],
    ];
    return `<g data-mud-layer="true">
      ${spots.map(([id, cx, cy, rx, ry]) =>
        `<g data-mud-spot="${id}" transform="translate(${cx}, ${cy})">
          <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#8C6245" opacity="0.88" stroke="${GARAGE_INK}" stroke-width="2.6"/>
          <circle cx="${rx * 0.65}" cy="${-ry * 0.55}" r="6" fill="#8C6245" opacity="0.82"/>
        </g>`,
      ).join('')}
    </g>`;
  }
  if (washStage === 'soapy') {
    const floatCls = animated ? `class="${u}_float"` : '';
    const bubbles = [[148,176,18],[198,144,24],[264,174,22],[334,156,26],[394,186,18],[242,226,20],[310,218,16]];
    return `<g data-bubble-layer="true" ${floatCls}>
      ${bubbles.map(([cx, cy, r]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#E6F5FA" fill-opacity="0.72" stroke="#6BA3BE" stroke-width="2.8"/>
         <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.24}" fill="#FFFDF7"/>`,
      ).join('')}
    </g>`;
  }
  // clean star-shine polish
  const pulse = animated ? `class="${u}_pulse"` : '';
  return `<g data-shine-layer="true" ${pulse}>
    <path d="M138 124 L143 136 L155 141 L143 146 L138 158 L133 146 L121 141 L133 136 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="2"/>
    <path d="M366 108 L372 122 L386 128 L372 134 L366 148 L360 134 L346 128 L360 122 Z" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="2"/>
    <path d="M446 154 L450 163 L459 167 L450 171 L446 180 L442 171 L433 167 L442 163 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="1.8"/>
  </g>`;
}

/**
 * 5 Sihirli Garaj aracından birini yıkama katmanı ve seçili tekerlek/tavan parçalarıyla SVG olarak üretir.
 * @param {'firetruck'|'excavator'|'rocket_car'|'monster_truck'|'race_car'} [vehicleId]
 * @param {{ bodyColor?: string, accentColor?: string, washStage?: 'muddy'|'soapy'|'clean', wheelStyle?: 'classic'|'monster'|'star', topAddon?: 'none'|'siren'|'wings'|'flag', animated?: boolean, uid?: string }} [options]
 */
export function renderGarageVehicleSvg(
  vehicleId = 'firetruck',
  { bodyColor, accentColor, washStage = 'muddy', wheelStyle, topAddon, animated = true, uid = 'gr05' } = {},
) {
  const v = GARAGE_VEHICLES_5.find((x) => x.id === vehicleId) || GARAGE_VEHICLES_5[0];
  const color = bodyColor || v.defaultColor;
  const accent = accentColor || v.accentColor;
  const wStyle = wheelStyle || v.defaultWheel;
  const addon = topAddon !== undefined ? topAddon : v.defaultAddon;
  const u = `${uid}_${v.id}`;

  const css = animated
    ? `<style>
        .${u}_spin{animation:${u}_ksp 3.2s linear infinite}
        .${u}_float{animation:${u}_kf 3.6s ease-in-out infinite}
        .${u}_pulse{animation:${u}_kp 2.8s ease-in-out infinite}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes ${u}_kp{0%,100%{opacity:.65;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}
        @media(prefers-reduced-motion:reduce){.${u}_spin,.${u}_float,.${u}_pulse{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340" data-vehicle-id="${v.id}" data-wash-stage="${washStage}" role="img" aria-label="${v.trName}">
    <defs>
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="264" cy="306" rx="184" ry="18" fill="#3D322C" opacity="0.12"/>
      ${renderTopAddon(v.roofAnchor.x, v.roofAnchor.y, addon, u, animated)}
      ${renderVehicleBody(v, color, accent)}
      ${renderWashOverlays(washStage, u, animated)}
      ${renderWheel(v.wheelL.x, v.wheelL.y, wStyle, u, animated)}
      ${renderWheel(v.wheelR.x, v.wheelR.y, wStyle, u, animated)}
    </g>
  </svg>`;
}
