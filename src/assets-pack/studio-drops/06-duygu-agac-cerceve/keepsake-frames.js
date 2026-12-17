/**
 * Boya · Duy · Söyle — Paket 06: Ebeveyn Kartpostalı & Haftalık Hatıra Kartı Çerçeveleri
 * Klasör: src/assets-pack/studio-drops/06-duygu-agac-cerceve/
 *
 * - Ebeveyn Kartpostalı (1080×720, 3:2) — açık `data-slot="child-artwork-slot"` alanlı
 * - Haftalık Hatıra Kartı (1080×1080, 1:1) — 4 eserlik galeri (`data-slot="weekly-slot-1..4"`)
 * - Sanat İncili: Sıfır gömülü bozuk metin; sadece temiz resimli kitap çerçeve ve yuvalar
 */

import {
  CALM_INK,
  TREE_ORNAMENTS_5,
  renderTreeOrnamentFragment,
  renderStandaloneOrnamentSvg,
  renderKindnessTreeSvg,
  renderBreathBalloonSvg,
} from './kindness-and-breath.js';

export {
  CALM_INK,
  TREE_ORNAMENTS_5,
  renderTreeOrnamentFragment,
  renderStandaloneOrnamentSvg,
  renderKindnessTreeSvg,
  renderBreathBalloonSvg,
};

/**
 * 1080×720 (3:2) Ebeveyn Kartpostalı Resimli Kitap Çerçevesi üretir.
 */
export function renderParentPostcardFrameSvg({ uid = 'pc06' } = {}) {
  const u = uid;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 720" data-frame-id="parent_postcard" role="img" aria-label="Ebeveyn Kartpostalı Çerçevesi">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1080" height="720" rx="40" fill="#FFFDF7" stroke="${CALM_INK}" stroke-width="6"/>
      <rect x="26" y="26" width="1028" height="668" rx="30" fill="#FFF8EC" stroke="#E07A5F" stroke-width="4" stroke-dasharray="14 10"/>
      <!-- Open Child Artwork Slot (840×460) -->
      <g data-slot="child-artwork-slot" data-rect="120,86,840,460">
        <rect x="120" y="86" width="840" height="460" rx="26" fill="#FFFFFF" stroke="${CALM_INK}" stroke-width="4.5"/>
      </g>
      <!-- Caption / Stamp Footer Strip -->
      <g data-slot="postcard-caption-slot" data-rect="120,572,660,92">
        <rect x="120" y="572" width="660" height="92" rx="20" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.5"/>
      </g>
      <!-- Postage Stamp Crest -->
      <g transform="translate(888, 616)">
        <rect x="-66" y="-44" width="132" height="88" rx="14" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="3.8" stroke-dasharray="8 6"/>
        ${renderTreeOrnamentFragment('flower', 0, 0, 1.1)}
      </g>
      <!-- Corner Botanicals -->
      ${renderTreeOrnamentFragment('leaf', 74, 86, 1.15)}
      ${renderTreeOrnamentFragment('flower', 1006, 86, 1.1)}
      ${renderTreeOrnamentFragment('bird', 78, 616, 1.05)}
      ${renderTreeOrnamentFragment('calm_drop', 1008, 520, 1.0)}
    </g>
  </svg>`;
}

/**
 * 1080×1080 (1:1) Haftalık 4 Eserlik Hatıra Kartı Çerçevesi üretir.
 */
export function renderWeeklyKeepsakeFrameSvg({ uid = 'wk06' } = {}) {
  const u = uid;
  const slots = [
    [1, 96, 180, 420, 340],
    [2, 564, 180, 420, 340],
    [3, 96, 560, 420, 340],
    [4, 564, 560, 420, 340],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" data-frame-id="weekly_keepsake" role="img" aria-label="Haftalık Hatıra Kartı Çerçevesi">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1080" height="1080" rx="46" fill="#FFFDF7" stroke="${CALM_INK}" stroke-width="6"/>
      <rect x="28" y="28" width="1024" height="1024" rx="34" fill="#FFF8EC" stroke="#81B29A" stroke-width="4.5"/>
      <!-- Header Banner Crest Slot -->
      <g data-slot="weekly-header-slot" data-rect="180,66,720,84">
        <rect x="180" y="66" width="720" height="84" rx="26" fill="#F2CC8F" fill-opacity="0.45" stroke="${CALM_INK}" stroke-width="3.8"/>
      </g>
      <!-- 4 Weekly Artwork Gallery Slots -->
      ${slots.map(([idx, x, y, w, h]) =>
        `<g data-slot="weekly-slot-${idx}" data-rect="${x},${y},${w},${h}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#FFFFFF" stroke="${CALM_INK}" stroke-width="4.2"/>
        </g>`,
      ).join('')}
      <!-- Footer Kindness Ribbon -->
      <g data-slot="weekly-footer-slot" data-rect="180,934,720,86">
        <rect x="180" y="934" width="720" height="86" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
      </g>
      <!-- Botanical & Kindness Badges -->
      ${renderTreeOrnamentFragment('leaf', 102, 108, 1.35)}
      ${renderTreeOrnamentFragment('flower', 978, 108, 1.35)}
      ${renderTreeOrnamentFragment('fruit', 106, 976, 1.25)}
      ${renderTreeOrnamentFragment('bird', 972, 976, 1.25)}
      ${renderTreeOrnamentFragment('calm_drop', 540, 540, 1.15)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CALM_PACK06 = {
    TREE_ORNAMENTS_5,
    renderTreeOrnamentFragment,
    renderStandaloneOrnamentSvg,
    renderKindnessTreeSvg,
    renderBreathBalloonSvg,
    renderParentPostcardFrameSvg,
    renderWeeklyKeepsakeFrameSvg,
  };
}
