/**
 * Boya · Duy · Söyle — Paket 07: Mevsimsel Kasaba & Özel Günler Katman Seti
 * Klasör: src/assets-pack/studio-drops/07-mevsimsel-kasaba-ozel-gunler/
 *
 * - viewBox="0 0 1600 720" (Paket 02 Yaşayan Kasaba haritasının üstüne tam oturan şeffaf katmanlar)
 * - 5 tema: spring_blossoms | summer_festival | autumn_leaves | winter_lanterns | celebration_23_nisan
 * - Sanat İncili: #3D322C organik kontur, Calm Tech pastel palet, prefers-reduced-motion uyumlu
 */

export const SEASON_INK = '#3D322C';
export const SEASON_VIEWBOX = Object.freeze({ width: 1600, height: 720 });

export const SEASONS_5 = Object.freeze([
  {
    id: 'spring_blossoms',
    assetSlot: 'town.season.spring_blossoms',
    fileName: 'svg/season-spring_blossoms.svg',
    trName: 'Bahar Çiçek Yağmuru',
    enName: 'Spring Blossom Drift',
    months: [3, 4, 5],
    hotspot: { id: 'season_spring_daisy', xPercent: 34, yPercent: 78, wordEn: 'spring daisy', wordTr: 'bahar papatyası', reactionTr: 'Pembe bahar yaprakları rüzgârda dans etti!' },
  },
  {
    id: 'summer_festival',
    assetSlot: 'town.season.summer_festival',
    fileName: 'svg/season-summer_festival.svg',
    trName: 'Yaz Şenliği & Köpükler',
    enName: 'Summer Festival & Bubbles',
    months: [6, 7, 8],
    hotspot: { id: 'season_summer_bubble', xPercent: 58, yPercent: 30, wordEn: 'soap bubble', wordTr: 'yaz köpüğü', reactionTr: 'Pıt! Parlak yaz köpüğü gökyüzünde gökkuşağı açtı!' },
  },
  {
    id: 'autumn_leaves',
    assetSlot: 'town.season.autumn_leaves',
    fileName: 'svg/season-autumn_leaves.svg',
    trName: 'Sonbahar Yaprak Dansı',
    enName: 'Autumn Leaf Dance',
    months: [9, 10, 11],
    hotspot: { id: 'season_autumn_pumpkin', xPercent: 74, yPercent: 80, wordEn: 'little pumpkin', wordTr: 'minik balkabağı', reactionTr: 'Turuncu sonbahar yaprakları hışırdayarak uçuştu!' },
  },
  {
    id: 'winter_lanterns',
    assetSlot: 'town.season.winter_lanterns',
    fileName: 'svg/season-winter_lanterns.svg',
    trName: 'Kış Kar Taneleri & Fenerler',
    enName: 'Winter Snow & Warm Lanterns',
    months: [12, 1, 2],
    hotspot: { id: 'season_winter_snowman', xPercent: 22, yPercent: 78, wordEn: 'friendly snowman', wordTr: 'güleryüzlü kardan adam', reactionTr: 'Atkılı kardan adam sıcak fenerle sana el salladı!' },
  },
  {
    id: 'celebration_23_nisan',
    assetSlot: 'town.season.celebration_23_nisan',
    fileName: 'svg/season-celebration_23_nisan.svg',
    trName: 'Çocuk Şenliği & Yıldız Balonları',
    enName: 'Children Festival & Balloons',
    months: [4],
    hotspot: { id: 'season_festival_balloon', xPercent: 50, yPercent: 24, wordEn: 'festival balloon', wordTr: 'şenlik balonu', reactionTr: 'Yaşasın! Pastel balonlar ve yıldız konfetileri yükseldi!' },
  },
]);

/**
 * Takvim tarihine göre otomatik mevsim/özel gün katmanını seçer.
 * @param {Date} [date]
 */
export function resolveSeasonByDate(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 4 && d >= 20 && d <= 25) return SEASONS_5[4];
  if (m >= 3 && m <= 5) return SEASONS_5[0];
  if (m >= 6 && m <= 8) return SEASONS_5[1];
  if (m >= 9 && m <= 11) return SEASONS_5[2];
  return SEASONS_5[3];
}

function renderSeasonBody(seasonId, u, animated) {
  const fall = animated ? `class="${u}_fall"` : '';
  const floatCls = animated ? `class="${u}_float"` : '';
  const sway = animated ? `class="${u}_sway"` : '';

  switch (seasonId) {
    case 'spring_blossoms': {
      const petals = [[160,140],[340,210],[540,120],[780,190],[1020,130],[1260,220],[1460,150],[440,340],[920,310],[1340,360]];
      return `
        <g data-season-particles="petals" ${fall}>
          ${petals.map(([x, y], i) =>
            `<path d="M${x} ${y} C${x - 10} ${y - 12} ${x + 12} ${y - 14} ${x + 14} ${y} C${x + 10} ${y + 10} ${x - 6} ${y + 10} ${x} ${y} Z"
              fill="${i % 2 === 0 ? '#F2B8C6' : '#FFFDF7'}" stroke="${SEASON_INK}" stroke-width="2" opacity="0.9"/>`,
          ).join('')}
        </g>
        <!-- Spring Daisy Cluster Hotspot -->
        <g transform="translate(544, 562)" data-season-hotspot="season_spring_daisy" ${sway}>
          <circle cx="-22" cy="10" r="12" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="2.6"/>
          <circle cx="-22" cy="10" r="5" fill="#F2CC8F"/>
          <circle cx="8" cy="0" r="15" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="2.8"/>
          <circle cx="8" cy="0" r="6" fill="#F2CC8F"/>
          <circle cx="34" cy="14" r="11" fill="#F2B8C6" stroke="${SEASON_INK}" stroke-width="2.4"/>
          <circle cx="34" cy="14" r="4.5" fill="#FFFDF7"/>
        </g>
      `;
    }

    case 'summer_festival': {
      const bubbles = [[260,240,18],[480,180,22],[740,220,16],[928,216,28],[1180,170,20],[1410,250,18]];
      return `
        <!-- Festive Overhead Bunting -->
        <g ${sway}>
          <path d="M-10 42 Q400 132 800 58 Q1200 132 1610 42" fill="none" stroke="${SEASON_INK}" stroke-width="3.6"/>
          ${[160,320,480,640,960,1120,1280,1440].map((x, i) => {
            const colors = ['#E07A5F', '#F2CC8F', '#81B29A', '#6BA3BE', '#B8A1D9'];
            return `<path d="M${x - 18} ${84 + (i % 2) * 8} L${x + 18} ${84 + (i % 2) * 8} L${x} ${124 + (i % 2) * 8} Z"
              fill="${colors[i % colors.length]}" stroke="${SEASON_INK}" stroke-width="2.8" stroke-linejoin="round"/>`;
          }).join('')}
        </g>
        <g data-season-particles="bubbles" ${floatCls}>
          ${bubbles.map(([x, y, r], i) =>
            `<g ${i === 3 ? 'data-season-hotspot="season_summer_bubble"' : ''}>
              <circle cx="${x}" cy="${y}" r="${r}" fill="#E6F6FA" fill-opacity="0.55" stroke="#6BA3BE" stroke-width="2.8"/>
              <circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.25}" fill="#FFFDF7"/>
            </g>`,
          ).join('')}
        </g>
      `;
    }

    case 'autumn_leaves': {
      const leaves = [[150,150],[380,220],[620,140],[860,210],[1090,150],[1320,230],[1490,140],[510,360],[1010,340]];
      const cols = ['#E07A5F', '#F2CC8F', '#C98A54'];
      return `
        <g data-season-particles="autumn_leaves" ${fall}>
          ${leaves.map(([x, y], i) =>
            `<g transform="translate(${x}, ${y}) rotate(${(i * 35) % 90 - 45})">
              <path d="M0 -16 C12 -8 14 8 0 16 C-14 8 -12 -8 0 -16 Z" fill="${cols[i % cols.length]}" stroke="${SEASON_INK}" stroke-width="2.4"/>
              <path d="M0 -10 L0 18" stroke="${SEASON_INK}" stroke-width="2" stroke-linecap="round"/>
            </g>`,
          ).join('')}
        </g>
        <!-- Little Storybook Pumpkin Hotspot -->
        <g transform="translate(1184, 576)" data-season-hotspot="season_autumn_pumpkin">
          <ellipse cx="-16" cy="8" rx="18" ry="22" fill="#E07A5F" stroke="${SEASON_INK}" stroke-width="3.4"/>
          <ellipse cx="16" cy="8" rx="18" ry="22" fill="#E07A5F" stroke="${SEASON_INK}" stroke-width="3.4"/>
          <ellipse cx="0" cy="8" rx="18" ry="24" fill="#EB8E74" stroke="${SEASON_INK}" stroke-width="3.4"/>
          <path d="M0 -16 C2 -26 10 -28 14 -24" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>
        </g>
      `;
    }

    case 'winter_lanterns': {
      const flakes = [[120,110],[290,190],[470,120],[660,210],[850,100],[1040,180],[1240,120],[1430,200],[380,330],[760,310],[1160,340],[1500,320]];
      return `
        <!-- Soft Snowfall & Cozy Warm Lantern Garlands -->
        <g data-season-particles="snowflakes" ${fall}>
          ${flakes.map(([x, y], i) =>
            `<circle cx="${x}" cy="${y}" r="${5 + (i % 3) * 2}" fill="#FFFDF7" stroke="#6BA3BE" stroke-width="1.4" opacity="0.9"/>`,
          ).join('')}
        </g>
        <!-- Friendly Scarf Snowman Hotspot -->
        <g transform="translate(352, 562)" data-season-hotspot="season_winter_snowman">
          <circle cx="0" cy="24" r="30" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="3.8"/>
          <circle cx="0" cy="-16" r="21" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="3.8"/>
          <path d="M-18 -2 Q0 8 18 -2" fill="none" stroke="#E07A5F" stroke-width="8" stroke-linecap="round"/>
          <path d="M12 0 L18 22" stroke="#E07A5F" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-7" cy="-20" r="3" fill="${SEASON_INK}"/><circle cx="7" cy="-20" r="3" fill="${SEASON_INK}"/>
          <path d="M0 -16 L12 -13 L0 -10 Z" fill="#F2CC8F" stroke="${SEASON_INK}" stroke-width="2"/>
        </g>
        <!-- Warm Winter Glow Lanterns -->
        <g ${floatCls}>
          ${[[560,110],[1040,118],[1410,124]].map(([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="28" fill="#F2CC8F" opacity="0.34"/>
             <rect x="${x - 10}" y="${y - 12}" width="20" height="24" rx="6" fill="#F2CC8F" stroke="${SEASON_INK}" stroke-width="3"/>`,
          ).join('')}
        </g>
      `;
    }

    case 'celebration_23_nisan':
    default: {
      const balloons = [[220,190,'#E07A5F'],[440,140,'#F2CC8F'],[800,172,'#B8A1D9'],[1180,148,'#81B29A'],[1390,188,'#6BA3BE']];
      return `
        <g data-season-particles="balloons" ${floatCls}>
          ${balloons.map(([x, y, col], i) =>
            `<g transform="translate(${x}, ${y})" ${i === 2 ? 'data-season-hotspot="season_festival_balloon"' : ''}>
              <path d="M0 32 C-8 56 8 74 0 96" fill="none" stroke="${SEASON_INK}" stroke-width="2.6" stroke-linecap="round"/>
              <ellipse cx="0" cy="0" rx="26" ry="32" fill="${col}" stroke="${SEASON_INK}" stroke-width="3.6"/>
              <ellipse cx="-8" cy="-10" rx="6" ry="10" fill="#FFFDF7" opacity="0.45"/>
            </g>`,
          ).join('')}
        </g>
        <g ${sway}>
          ${[[310,100],[640,92],[980,96],[1280,104]].map(([x, y]) =>
            `<path d="M${x} ${y - 12} L${x + 4} ${y - 4} L${x + 12} ${y - 3} L${x + 6} ${y + 3} L${x + 8} ${y + 12} L${x} ${y + 7} L${x - 8} ${y + 12} L${x - 6} ${y + 3} L${x - 12} ${y - 3} L${x - 4} ${y - 4} Z"
              fill="#F2CC8F" stroke="${SEASON_INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
          ).join('')}
        </g>
      `;
    }
  }
}

/**
 * Paket 02 Yaşayan Kasaba haritasının üstüne doğrudan yerleştirilebilen 1600×720 şeffaf mevsim katmanı üretir.
 * @param {'spring_blossoms'|'summer_festival'|'autumn_leaves'|'winter_lanterns'|'celebration_23_nisan'} [seasonId]
 * @param {{ animated?: boolean, uid?: string }} [options]
 */
export function renderSeasonalOverlaySvg(seasonId = 'spring_blossoms', { animated = true, uid = 'sn07' } = {}) {
  const s = SEASONS_5.find((x) => x.id === seasonId) || SEASONS_5[0];
  const u = `${uid}_${s.id}`;
  const css = animated
    ? `<style>
        .${u}_fall{animation:${u}_kf 5.4s ease-in-out infinite}
        .${u}_float{animation:${u}_kfl 4.6s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4.2s ease-in-out infinite}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0) translateX(0)}50%{transform:translateY(16px) translateX(10px)}}
        @keyframes ${u}_kfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_fall,.${u}_float,.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" data-season-overlay="${s.id}" role="img" aria-label="${s.trName}">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      ${renderSeasonBody(s.id, u, animated)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SEASONS_PACK07 = {
    SEASON_VIEWBOX,
    SEASONS_5,
    resolveSeasonByDate,
    renderSeasonalOverlaySvg,
  };
}
