/**
 * Boya · Duy · Söyle — Paket 05: Köprülü & Gökkuşağı Rampalı 16:9 Macera Sürüş Pisti
 * Klasör: src/assets-pack/studio-drops/05-sihirli-garaj-pist/
 */

import {
  GARAGE_INK,
  VEHICLE_VIEWBOX,
  GARAGE_VEHICLES_5,
  WHEEL_STYLES_3,
  TOP_ADDONS_4,
  renderGarageVehicleSvg,
} from './garage-vehicles.js';

export {
  GARAGE_INK,
  VEHICLE_VIEWBOX,
  GARAGE_VEHICLES_5,
  WHEEL_STYLES_3,
  TOP_ADDONS_4,
  renderGarageVehicleSvg,
};

export const TRACK_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

export const TRACK_HOTSPOTS_5 = Object.freeze([
  { id: 'track_windmill', xPercent: 14, yPercent: 42, wordEn: 'windmill', wordTr: 'yel değirmeni', reactionTr: 'Yel değirmeni aracına neşeyle rüzgâr verdi!' },
  { id: 'track_bridge', xPercent: 39, yPercent: 66, wordEn: 'wooden bridge', wordTr: 'tahta köprü', reactionTr: 'Takır tukır! Tahta köprüden derenin üstünden geçtin!' },
  { id: 'track_creek', xPercent: 41, yPercent: 84, wordEn: 'sparkling creek', wordTr: 'şırıl şırıl dere', reactionTr: 'Deredeki minik ördek yavrusu korna sesine sevindi!' },
  { id: 'track_rainbow_ramp', xPercent: 68, yPercent: 58, wordEn: 'rainbow ramp', wordTr: 'gökkuşağı rampası', reactionTr: 'Vuuuv! Gökkuşağı rampasından yıldızlara zıpladın!' },
  { id: 'track_finish_arch', xPercent: 89, yPercent: 52, wordEn: 'finish arch', wordTr: 'kutlama takı', reactionTr: 'Yaşasın! Kutlama takından rengârenk konfetiler yağdı!' },
]);

/**
 * 16:9 (1600×900) köprülü ve gökkuşağı rampalı macera sürüş pisti SVG'si üretir.
 * @param {{ animated?: boolean, uid?: string }} [options]
 */
export function renderAdventureTrackSvg({ animated = true, uid = 'trk05' } = {}) {
  const u = uid;
  const css = animated
    ? `<style>
        .${u}_spin{animation:${u}_ksp 9s linear infinite}
        .${u}_drift{animation:${u}_kd 14s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4s ease-in-out infinite}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kd{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_spin,.${u}_drift,.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-track-id="adventure_bridge" role="img" aria-label="Sihirli Garaj Macera Pisti">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6BA3BE"/><stop offset="56%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8EC3A8"/><stop offset="100%" stop-color="#6EA389"/>
      </linearGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="1600" height="900" fill="url(#${u}_sky)"/>
      <circle cx="248" cy="136" r="52" fill="#F2CC8F"/>
      <!-- Clouds -->
      <g class="${animated ? `${u}_drift` : ''}">
        <path d="M510 156 C492 156 486 136 502 126 C512 102 548 98 570 112 C590 94 634 102 644 126 C664 128 668 156 646 156 Z" fill="#FFFDF7"/>
        <path d="M1110 144 C1094 144 1088 126 1102 118 C1112 98 1144 96 1164 108 C1182 94 1220 100 1228 120 C1246 122 1248 144 1230 144 Z" fill="#FFFDF7"/>
      </g>
      <!-- Rolling hills -->
      <path d="M-20 470 C280 370 620 440 980 390 C1280 350 1480 395 1620 375 L1620 920 L-20 920 Z" fill="#9EC7B1"/>
      <path d="M-20 570 C360 515 760 580 1180 520 C1420 490 1540 520 1620 505 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>

      <!-- Hotspot 1: Spinning Windmill -->
      <g transform="translate(224, 378)" data-hotspot-id="track_windmill">
        <path d="M-36 144 L-20 0 L20 0 L36 144 Z" fill="#FFF8EA" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M-28 4 L0 -26 L28 4 Z" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <g transform="translate(0, 8)" class="${animated ? `${u}_spin` : ''}">
          <rect x="-8" y="-76" width="16" height="152" rx="6" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
          <rect x="-76" y="-8" width="152" height="16" rx="6" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
          <circle cx="0" cy="0" r="10" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="3"/>
        </g>
      </g>

      <!-- Hotspot 3: Sparkling Creek under Bridge -->
      <path d="M540 620 C590 700 660 760 710 920 L520 920 C490 780 480 690 540 620 Z"
        fill="#6BA3BE" stroke="${GARAGE_INK}" stroke-width="4" data-hotspot-id="track_creek"/>

      <!-- Main Driving Road & Vehicle Motion Path -->
      <path id="${u}_drive_path" d="M-20 710 C190 710 310 680 450 640 C580 596 680 596 810 646 C940 694 1020 536 1120 562 C1230 590 1320 676 1620 664"
        fill="none" stroke="#EEDBB9" stroke-width="96" stroke-linecap="round"/>
      <path d="M-20 710 C190 710 310 680 450 640 C580 596 680 596 810 646 C940 694 1020 536 1120 562 C1230 590 1320 676 1620 664"
        fill="none" stroke="${GARAGE_INK}" stroke-width="4" stroke-dasharray="18 20" stroke-linecap="round" opacity="0.32"/>

      <!-- Hotspot 2: Arched Wooden Bridge -->
      <g data-hotspot-id="track_bridge">
        <path d="M446 618 C578 558 682 558 814 620" fill="none" stroke="#B57E52" stroke-width="18" stroke-linecap="round"/>
        <path d="M466 610 L466 564 M556 580 L556 534 M636 574 L636 528 M716 584 L716 538 M796 610 L796 564"
          stroke="${GARAGE_INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M456 566 C578 518 684 518 806 568" fill="none" stroke="${GARAGE_INK}" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Hotspot 4: Pastel Rainbow Jump Ramp -->
      <g data-hotspot-id="track_rainbow_ramp">
        <path d="M976 620 C1038 524 1110 512 1170 572" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
        <path d="M982 634 C1042 540 1108 528 1166 584" fill="none" stroke="#F2CC8F" stroke-width="14" stroke-linecap="round"/>
        <path d="M988 648 C1046 556 1106 544 1162 596" fill="none" stroke="#B8A1D9" stroke-width="14" stroke-linecap="round"/>
      </g>

      <!-- Hotspot 5: Celebration Finish Arch -->
      <g transform="translate(1420, 470)" data-hotspot-id="track_finish_arch">
        <path d="M-80 230 L-80 18 C-80 -54 80 -54 80 18 L80 230" fill="none" stroke="#E07A5F" stroke-width="20" stroke-linecap="round"/>
        <path d="M-80 230 L-80 18 C-80 -54 80 -54 80 18 L80 230" fill="none" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linecap="round"/>
        <g data-finish-confetti="true" class="${animated ? `${u}_sway` : ''}">
          <circle cx="-42" cy="-22" r="9" fill="#F2CC8F"/><circle cx="0" cy="-34" r="10" fill="#81B29A"/>
          <circle cx="42" cy="-22" r="9" fill="#B8A1D9"/>
        </g>
      </g>

      <!-- Slot anchor where child's painted vehicle drives -->
      <g data-slot="vehicle-track-slot" data-anchor="340,636"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_GARAGE_PACK05 = {
    VEHICLE_VIEWBOX,
    TRACK_VIEWBOX,
    GARAGE_VEHICLES_5,
    WHEEL_STYLES_3,
    TOP_ADDONS_4,
    TRACK_HOTSPOTS_5,
    renderGarageVehicleSvg,
    renderAdventureTrackSvg,
  };
}
