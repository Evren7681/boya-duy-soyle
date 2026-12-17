/**
 * Boya · Duy · Söyle — Paket 02: Bobo'nun Yaşayan Kasabası (4 Atmosfer + Canlı Parçacıklar)
 * Klasör: src/assets-pack/studio-drops/02-yasayan-kasaba-haritasi/
 *
 * - viewBox="0 0 1600 720" panoramik resimli kitap kasaba haritası
 * - 4 Atmosfer (zaman.js & sure.js uyumlu): morning | day | sunset | night
 * - Canlı hava parçacıkları: sabah polenleri, öğle bulut/kuşlar, gün batımı fenerleri, gece ateşböcekleri
 * - 6 Ana Durak + 5 sir.js gizli sürpriz noktası
 */

import { TOWN_INK, TOWN_STOPS_6, TOWN_SECRETS_5, renderStopArtwork, renderStandaloneStopSvg } from './town-landmarks.js';

export { TOWN_INK, TOWN_STOPS_6, TOWN_SECRETS_5, renderStopArtwork, renderStandaloneStopSvg };
export const TOWN_VIEWBOX = Object.freeze({ width: 1600, height: 720 });

export const TOWN_ATMOSPHERES_4 = Object.freeze({
  morning: {
    id: 'morning',
    assetSlot: 'town.map.morning',
    labelTr: 'Sabah — Polen ve Taze Güneş',
    labelEn: 'Morning — Soft Pollen & Sunrise',
    skyTop: '#A8D5E8',
    skyMid: '#E6F4F5',
    skyLow: '#FFF4DA',
    hillFar: '#A3CCB3',
    hillMid: '#8BBF9F',
    hillNear: '#79B190',
    pathFill: '#FBF0DA',
    celestialX: 240,
    celestialY: 126,
    nightGlow: false,
    particleKind: 'pollen',
    boboPose: 'idle_wave',
  },
  day: {
    id: 'day',
    assetSlot: 'town.map.day',
    labelTr: 'Öğle — Süzülen Bulutlar ve Oyun',
    labelEn: 'Daytime — Drifting Clouds & Play',
    skyTop: '#6BA3BE',
    skyMid: '#B9DFEE',
    skyLow: '#FFFDF7',
    hillFar: '#9BC7AB',
    hillMid: '#81B29A',
    hillNear: '#6EA389',
    pathFill: '#F9EBD0',
    celestialX: 790,
    celestialY: 102,
    nightGlow: false,
    particleKind: 'clouds_birds',
    boboPose: 'happy_jump',
  },
  sunset: {
    id: 'sunset',
    assetSlot: 'town.map.sunset',
    labelTr: 'Gün Batımı — Fenerler Yanıyor (sure.js: set)',
    labelEn: 'Sunset — Warm Lanterns Glow',
    skyTop: '#B8A1D9',
    skyMid: '#E8B7A6',
    skyLow: '#F5D69E',
    hillFar: '#8EA89A',
    hillMid: '#769888',
    hillNear: '#628676',
    pathFill: '#F1DEC0',
    celestialX: 1320,
    celestialY: 174,
    nightGlow: true,
    particleKind: 'lantern_glow',
    boboPose: 'sleepy_yawn',
  },
  night: {
    id: 'night',
    assetSlot: 'town.map.night',
    labelTr: 'Gece — Ateşböcekleri ve Uyku (sure.js: done)',
    labelEn: 'Night — Gentle Fireflies & Sleep',
    skyTop: '#6B608C',
    skyMid: '#8A7CB3',
    skyLow: '#557E99',
    hillFar: '#5D7E79',
    hillMid: '#4E706A',
    hillNear: '#42625B',
    pathFill: '#CFC6BA',
    celestialX: 1260,
    celestialY: 118,
    nightGlow: true,
    particleKind: 'fireflies',
    boboPose: 'sleeping_blanket',
  },
});

/**
 * zaman.js ve sure.js fazından doğru kasaba atmosferini seçer.
 * @param {{ timePart?: string, sunPhase?: string }} [ctx]
 */
export function resolveTownAtmosphere({ timePart = 'day', sunPhase = 'high' } = {}) {
  if (sunPhase === 'done' || timePart === 'night') return TOWN_ATMOSPHERES_4.night;
  if (sunPhase === 'set' || timePart === 'evening') return TOWN_ATMOSPHERES_4.sunset;
  if (timePart === 'morning') return TOWN_ATMOSPHERES_4.morning;
  return TOWN_ATMOSPHERES_4.day;
}

function buildAtmosphereParticles(atm, u, animated) {
  const clsDrift = animated ? `class="${u}_drift"` : '';
  const clsTwinkle = animated ? `class="${u}_twinkle"` : '';
  const clsFloat = animated ? `class="${u}_float"` : '';

  if (atm.particleKind === 'pollen') {
    const pts = [[180,220],[390,170],[610,240],[860,180],[1080,220],[1310,190],[1460,260]];
    return `<g data-atmosphere-particles="pollen" ${clsFloat}>
      ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3) * 1.5}" fill="#FFFDF7" opacity="0.82"/>
        <circle cx="${x + 28}" cy="${y + 24}" r="3" fill="#F2CC8F" opacity="0.78"/>`).join('')}
    </g>`;
  }

  if (atm.particleKind === 'clouds_birds') {
    return `<g data-atmosphere-particles="clouds_birds" ${clsDrift}>
      <path d="M510 144 Q520 134 530 144 Q540 134 550 144" fill="none" stroke="${TOWN_INK}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
      <path d="M560 122 Q568 114 576 122 Q584 114 592 122" fill="none" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>
      <path d="M1110 148 Q1119 140 1128 148 Q1137 140 1146 148" fill="none" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.5"/>
    </g>`;
  }

  if (atm.particleKind === 'lantern_glow') {
    const lamps = [[220,420],[540,390],[880,410],[1210,430],[1440,390]];
    return `<g data-atmosphere-particles="lantern_glow" ${clsTwinkle}>
      ${lamps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#F2CC8F" opacity="0.32"/>
        <circle cx="${x}" cy="${y}" r="6" fill="#FFFDF7" opacity="0.88"/>`).join('')}
    </g>`;
  }

  // night fireflies + calm stars
  const stars = [[140,86],[320,122],[520,76],[740,118],[960,82],[1120,136],[1450,92]];
  const bugs = [[260,520],[580,550],[820,490],[1090,560],[1350,510],[1490,460]];
  return `<g data-atmosphere-particles="fireflies">
    <g ${clsTwinkle}>
      ${stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 2) * 1.5}" fill="#FFFDF7" opacity="0.85"/>`).join('')}
    </g>
    <g ${clsFloat}>
      ${bugs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#F2CC8F" opacity="0.28"/>
        <circle cx="${x}" cy="${y}" r="4.5" fill="#FFF6C9"/>`).join('')}
    </g>
  </g>`;
}

/**
 * 4 atmosferden birinde 6 duraklı + 5 sürprizli tam panoramik Yaşayan Kasaba SVG'si üretir.
 * @param {'morning' | 'day' | 'sunset' | 'night'} [atmosphereId]
 * @param {{ animated?: boolean, uid?: string }} [options]
 */
export function renderLivingTownMapSvg(atmosphereId = 'day', { animated = true, uid = 'town02' } = {}) {
  const atm = TOWN_ATMOSPHERES_4[atmosphereId] || TOWN_ATMOSPHERES_4.day;
  const u = `${uid}_${atm.id}`;

  const celestial = atm.id === 'night'
    ? `<g transform="translate(${atm.celestialX}, ${atm.celestialY})">
        <circle cx="0" cy="0" r="68" fill="#F2CC8F" opacity="0.18"/>
        <path d="M12 -36 C-24 -36 -42 -4 -30 24 C-18 50 22 52 40 30 C16 36 -4 18 -2 -6 C0 -20 5 -30 12 -36 Z"
          fill="#F9DFAA" stroke="${TOWN_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M-12 6 Q-6 12 0 6" fill="none" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`
    : `<g transform="translate(${atm.celestialX}, ${atm.celestialY})">
        <circle cx="0" cy="0" r="78" fill="url(#${u}_sun_glow)"/>
        <circle cx="0" cy="0" r="40" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.2" stroke-opacity="0.45"/>
      </g>`;

  const css = animated
    ? `<style>
        .${u}_drift{animation:${u}_kd 14s ease-in-out infinite}
        .${u}_float{animation:${u}_kf 4.2s ease-in-out infinite}
        .${u}_twinkle{animation:${u}_kt 3.4s ease-in-out infinite}
        .${u}_sway{transform-origin:center bottom;animation:${u}_ks 4.6s ease-in-out infinite}
        .${u}_lantern{transform-origin:0 0;animation:${u}_kl 3.8s ease-in-out infinite}
        .${u}_spin{animation:${u}_ksp 7s linear infinite}
        .${u}_puff{animation:${u}_kp 4.4s ease-in-out infinite}
        @keyframes ${u}_kd{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ${u}_kt{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-10px) scale(1.06);opacity:.65}}
        @media(prefers-reduced-motion:reduce){.${u}_drift,.${u}_float,.${u}_twinkle,.${u}_sway,.${u}_lantern,.${u}_spin,.${u}_puff{animation:none!important}}
      </style>`
    : '';

  const stopsSvg = TOWN_STOPS_6.map((stop) => {
    const x = Math.round((stop.xPercent / 100) * 1600);
    const y = Math.round((stop.yPercent / 100) * 720);
    return `<g transform="translate(${x}, ${y})">${renderStopArtwork(stop.id, { u, nightGlow: atm.nightGlow, animated })}</g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" data-town-atmosphere="${atm.id}" role="img" aria-label="Bobo Yaşayan Kasabası — ${atm.labelTr}">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${atm.skyTop}"/>
        <stop offset="56%" stop-color="${atm.skyMid}"/>
        <stop offset="100%" stop-color="${atm.skyLow}"/>
      </linearGradient>
      <radialGradient id="${u}_sun_glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.9"/>
        <stop offset="60%" stop-color="#F2CC8F" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/></linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/></linearGradient>
      <linearGradient id="${u}_roof_sky" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/></linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/></linearGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <!-- Sky backdrop -->
      <rect width="1600" height="720" fill="url(#${u}_sky)"/>
      ${celestial}

      <!-- Fluffy storybook clouds -->
      <g class="${animated ? `${u}_drift` : ''}" opacity="${atm.id === 'night' ? 0.36 : 0.9}">
        <path d="M168 158 C154 158 148 144 158 136 C166 118 194 114 212 126 C228 110 264 116 272 136 C288 138 292 158 276 158 Z" fill="#FFFDF7"/>
        <path d="M848 154 C832 154 826 138 838 128 C848 106 882 102 904 116 C924 98 966 106 976 128 C996 130 1000 154 980 154 Z" fill="#FFFDF7" data-secret-id="secret_cloud_rainbow"/>
        <path d="M1370 144 C1358 144 1352 132 1360 124 C1368 110 1392 108 1408 118 C1422 106 1450 112 1456 126 C1468 128 1470 144 1456 144 Z" fill="#FFFDF7"/>
      </g>

      <!-- Far rolling hills -->
      <path d="M-20 390 C220 278 440 318 680 356 C940 398 1180 284 1620 352 L1620 740 L-20 740 Z" fill="${atm.hillFar}"/>
      <!-- Mid hills -->
      <path d="M-20 448 C280 374 520 434 820 398 C1120 362 1360 412 1620 382 L1620 740 L-20 740 Z" fill="${atm.hillMid}"/>
      <!-- Near meadow -->
      <path d="M-20 526 C310 478 620 536 960 494 C1240 462 1440 508 1620 486 L1620 740 L-20 740 Z" fill="${atm.hillNear}"/>

      <!-- Winding warm cream town road linking all 6 stops -->
      <path d="M80 620 C240 568 380 510 540 548 C720 590 920 520 1120 554 C1290 582 1420 548 1560 566"
        fill="none" stroke="${atm.pathFill}" stroke-width="52" stroke-linecap="round"/>
      <path d="M80 620 C240 568 380 510 540 548 C720 590 920 520 1120 554 C1290 582 1420 548 1560 566"
        fill="none" stroke="${TOWN_INK}" stroke-width="3" stroke-dasharray="10 14" stroke-linecap="round" opacity="0.28"/>

      <!-- Quiet lily-pad pond for secret_pond_frog -->
      <g transform="translate(690, 560)" data-secret-id="secret_pond_frog">
        <path d="M-86 8 C-88 -18 -24 -30 34 -24 C86 -18 98 10 66 28 C28 46 -64 42 -86 8 Z"
          fill="#6BA3BE" opacity="${atm.id === 'night' ? 0.65 : 0.85}" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <ellipse cx="-24" cy="4" rx="20" ry="9" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <ellipse cx="28" cy="12" rx="16" ry="7" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.6"/>
      </g>

      <!-- All 6 Storybook Stops -->
      ${stopsSvg}

      <!-- Additional sir.js Secret Spots -->
      <g transform="translate(416, 432)" data-secret-id="secret_hollow_bunny">
        <ellipse cx="0" cy="8" rx="18" ry="11" fill="#5E4534" stroke="${TOWN_INK}" stroke-width="3"/>
        <path d="M-7 4 C-9 -12 -2 -14 0 2 M3 4 C5 -12 12 -10 8 4" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g transform="translate(1152, 547)" data-secret-id="secret_garden_firefly">
        <circle cx="-12" cy="8" r="7" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.4"/>
        <circle cx="8" cy="10" r="6" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.4"/>
        <circle cx="0" cy="-6" r="12" fill="#F2CC8F" opacity="0.4"/>
        <circle cx="0" cy="-6" r="4.5" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2"/>
      </g>
      <g transform="translate(1472, 490)" data-secret-id="secret_garage_horn">
        <circle cx="-10" cy="0" r="9" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.8"/>
        <path d="M-2 -3 L14 -9 L14 9 L-2 3 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>

      <!-- Atmosphere Living Particles -->
      ${buildAtmosphereParticles(atm, u, animated)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TOWN_PACK02 = {
    TOWN_VIEWBOX,
    TOWN_ATMOSPHERES_4,
    TOWN_STOPS_6,
    TOWN_SECRETS_5,
    resolveTownAtmosphere,
    renderLivingTownMapSvg,
    renderStandaloneStopSvg,
  };
}
