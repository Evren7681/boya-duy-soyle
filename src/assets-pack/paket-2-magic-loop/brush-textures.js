/**
 * Boya Duy Söyle — Paket 2: Dokusal Fırça ve Rulo Desenleri
 * Dosya: src/assets-pack/paket-2-magic-loop/brush-textures.js
 *
 * Paket 1 (theme-tokens.js) renk paletiyle %100 uyumlu 5 sanatsal doku:
 * 1. crayon     — Kağıt pütürlü mum pastel boya
 * 2. watercolor — Yumuşak geçişli yarı saydam suluboya
 * 3. sparkle    — Altın ve gümüş yıldız parıltılı sihirli boya
 * 4. polka      — Sevimli krem puantiye rulosu
 * 5. rainbow    — Sıcak resimli kitap gökkuşağı rulosu
 *
 * Hem tek dokunuşlu SVG boyama (<pattern>/<filter>) hem serbest Canvas çizimi destekler.
 */

export const STORYBOOK_OUTLINE = '#3D322C';

export const BRUSH_TEXTURES = Object.freeze([
  {
    id: 'crayon',
    trName: 'Pastel Boya',
    enName: 'Wax Crayon',
    shortDescTr: 'Kağıt pütürlü mum pastel dokusu',
    minAge: 3,
    kind: 'pattern',
    filterIdSuffix: 'crayon_grain',
  },
  {
    id: 'watercolor',
    trName: 'Suluboya',
    enName: 'Watercolor',
    shortDescTr: 'Yumuşak geçişli yarı saydam suluboya',
    minAge: 3,
    kind: 'pattern',
    filterIdSuffix: 'watercolor_soft',
  },
  {
    id: 'sparkle',
    trName: 'Parıltı / Sim',
    enName: 'Magic Sparkle',
    shortDescTr: 'Altın ve gümüş yıldız parıltılı sihirli boya',
    minAge: 3,
    kind: 'pattern',
    filterIdSuffix: null,
  },
  {
    id: 'polka',
    trName: 'Puantiye Rulo',
    enName: 'Polka Roller',
    shortDescTr: 'Sevimli krem noktalı desen rulosu',
    minAge: 4,
    kind: 'pattern',
    filterIdSuffix: null,
  },
  {
    id: 'rainbow',
    trName: 'Gökkuşağı Rulosu',
    enName: 'Rainbow Roller',
    shortDescTr: 'Mercan, bal sarısı, adaçayı ve gök mavisi geçişi',
    minAge: 4,
    kind: 'gradient',
    filterIdSuffix: null,
  },
]);

export const RAINBOW_STOPS = Object.freeze([
  { offset: '0%', color: '#F07468' },
  { offset: '25%', color: '#F8C957' },
  { offset: '52%', color: '#7FB685' },
  { offset: '77%', color: '#68B5E8' },
  { offset: '100%', color: '#A68CE0' },
]);

function sanitizeHex(hex) {
  return /^#[0-9a-fA-F]{3,8}$/.test(String(hex || '')) ? hex : '#F07468';
}

export function brushFillId(brushId, colorHex, prefix = 'bds_tex') {
  const safeColor = sanitizeHex(colorHex).replace('#', '').toLowerCase();
  return `${prefix}_${brushId}_${safeColor}`;
}

/**
 * Tek bir (colorHex, prefix) kombinasyonu için 5 dokunun SVG <pattern>,
 * <linearGradient> ve <filter> tanımlarını döndürür.
 */
export function buildBrushDefsSvg(colorHex = '#F07468', prefix = 'bds_tex') {
  const hex = sanitizeHex(colorHex);
  const cKey = hex.replace('#', '').toLowerCase();

  return `
    <!-- 1. Kağıt pütürlü pastel boya -->
    <pattern id="${prefix}_crayon_${cKey}" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="${hex}" fill-opacity="0.93"/>
      <path d="M0 4 Q5 2 9 4.5 T18 4" fill="none" stroke="#FFF9EE" stroke-width="1.4" stroke-opacity="0.28"/>
      <path d="M0 10 Q4 12.5 9 10 T18 10.5" fill="none" stroke="#3D322C" stroke-width="1.0" stroke-opacity="0.11"/>
      <path d="M0 15.5 Q6 14 12 16 T18 15" fill="none" stroke="#FFF9EE" stroke-width="1.1" stroke-opacity="0.22"/>
      <circle cx="3" cy="3" r="1.2" fill="#FFF9EE" fill-opacity="0.34"/>
      <circle cx="13" cy="7" r="1.3" fill="#FFF9EE" fill-opacity="0.28"/>
      <circle cx="7" cy="14" r="1.1" fill="#3D322C" fill-opacity="0.10"/>
      <circle cx="15" cy="15" r="0.9" fill="#FFF9EE" fill-opacity="0.32"/>
    </pattern>

    <!-- 2. Yarı saydam katmanlı suluboya -->
    <pattern id="${prefix}_watercolor_${cKey}" width="64" height="64" patternUnits="userSpaceOnUse">
      <rect width="64" height="64" fill="#FFF9EE"/>
      <rect width="64" height="64" fill="${hex}" fill-opacity="0.46"/>
      <circle cx="18" cy="20" r="24" fill="${hex}" fill-opacity="0.26"/>
      <circle cx="50" cy="44" r="22" fill="${hex}" fill-opacity="0.22"/>
      <ellipse cx="42" cy="14" rx="20" ry="12" fill="#FFF9EE" fill-opacity="0.30"/>
      <ellipse cx="14" cy="52" rx="18" ry="11" fill="#FFF9EE" fill-opacity="0.24"/>
      <circle cx="32" cy="34" r="15" fill="${hex}" fill-opacity="0.15"/>
    </pattern>

    <!-- 3. Altın & gümüş yıldız parıltılı sihirli boya -->
    <pattern id="${prefix}_sparkle_${cKey}" width="32" height="32" patternUnits="userSpaceOnUse">
      <rect width="32" height="32" fill="${hex}"/>
      <path d="M8 2 C8.5 5.6 10.4 7.5 14 8 C10.4 8.5 8.5 10.4 8 14 C7.5 10.4 5.6 8.5 2 8 C5.6 7.5 7.5 5.6 8 2 Z" fill="#FFF4B8" fill-opacity="0.96"/>
      <path d="M24 16 C24.4 18.6 25.8 20 28.4 20.4 C25.8 20.8 24.4 22.2 24 24.8 C23.6 22.2 22.2 20.8 19.6 20.4 C22.2 20 23.6 18.6 24 16 Z" fill="#F1F5F9" fill-opacity="0.92"/>
      <circle cx="24" cy="7" r="1.7" fill="#FFE066" fill-opacity="0.90"/>
      <circle cx="10" cy="25" r="1.5" fill="#FFFFFF" fill-opacity="0.86"/>
      <circle cx="17" cy="13" r="1.0" fill="#FFF9EE" fill-opacity="0.78"/>
    </pattern>

    <!-- 4. Sevimli puantiye rulosu -->
    <pattern id="${prefix}_polka_${cKey}" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="${hex}"/>
      <circle cx="6.5" cy="6.5" r="3.6" fill="#FFF9EE" fill-opacity="0.52"/>
      <circle cx="18.5" cy="18.5" r="3.6" fill="#FFF9EE" fill-opacity="0.52"/>
      <circle cx="18.5" cy="6.5" r="1.5" fill="#FFF9EE" fill-opacity="0.30"/>
      <circle cx="6.5" cy="18.5" r="1.5" fill="#FFF9EE" fill-opacity="0.30"/>
    </pattern>

    <!-- 5. Gökkuşağı geçişli rulo -->
    <linearGradient id="${prefix}_rainbow_${cKey}" x1="0%" y1="0%" x2="100%" y2="100%">
      ${RAINBOW_STOPS.map((s) => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('')}
    </linearGradient>
  `;
}

/**
 * Opsiyonel yumuşak kağıt/suluboya SVG <filter> tanımları (serbest çizim & öne çıkan sahneler için).
 */
export function buildBrushFiltersSvg(prefix = 'bds_tex') {
  return `
    <filter id="${prefix}_crayon_grain" x="-4%" y="-4%" width="108%" height="108%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="${prefix}_watercolor_soft" x="-6%" y="-6%" width="112%" height="112%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="soft"/>
      <feMerge>
        <feMergeNode in="soft"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  `;
}

/**
 * SVG bölge dolgusu için fill özniteliği değerini üretir.
 */
export function resolveRegionFill(brushId, colorHex, prefix = 'bds_tex') {
  const safeHex = sanitizeHex(colorHex);
  if (!brushId || brushId === 'flat') return safeHex;
  const valid = BRUSH_TEXTURES.some((b) => b.id === brushId);
  if (!valid) return safeHex;
  return `url(#${brushFillId(brushId, safeHex, prefix)})`;
}

/**
 * Canlı DOM üzerindeki bir SVG boyama şablonunun <defs> bloğuna gereken deseni ekler
 * ve hedef <path> öğesine tek dokunuşla uygular.
 */
export function applyTextureToSvgRegion(svgEl, regionEl, brushId, colorHex, prefix = 'bds_tex') {
  if (!svgEl || !regionEl) return;
  const safeHex = sanitizeHex(colorHex);
  const NS = 'http://www.w3.org/2000/svg';
  let defs = svgEl.querySelector('defs[data-bds-textures]');
  if (!defs) {
    defs = document.createElementNS(NS, 'defs');
    defs.setAttribute('data-bds-textures', '1');
    svgEl.prepend(defs);
  }
  const targetId = brushFillId(brushId, safeHex, prefix);
  if (!defs.querySelector(`#${targetId}`)) {
    defs.insertAdjacentHTML('beforeend', buildBrushDefsSvg(safeHex, prefix));
  }
  regionEl.setAttribute('fill', resolveRegionFill(brushId, safeHex, prefix));
  regionEl.setAttribute('data-fill-hex', safeHex);
  regionEl.setAttribute('data-fill-brush', brushId);
}

/**
 * HTML5 Canvas serbest çizim (#draw) ekranı için CanvasPattern veya CanvasGradient üretir.
 * @param {CanvasRenderingContext2D} ctx
 * @param {'crayon'|'watercolor'|'sparkle'|'polka'|'rainbow'} brushId
 * @param {string} colorHex
 */
export function createCanvasBrushPattern(ctx, brushId, colorHex = '#F07468') {
  if (!ctx || typeof document === 'undefined') return sanitizeHex(colorHex);
  const hex = sanitizeHex(colorHex);

  if (brushId === 'rainbow') {
    const g = ctx.createLinearGradient(0, 0, ctx.canvas?.width || 320, ctx.canvas?.height || 320);
    g.addColorStop(0, '#F07468');
    g.addColorStop(0.25, '#F8C957');
    g.addColorStop(0.52, '#7FB685');
    g.addColorStop(0.77, '#68B5E8');
    g.addColorStop(1, '#A68CE0');
    return g;
  }

  const tile = document.createElement('canvas');
  const size = brushId === 'watercolor' ? 48 : brushId === 'sparkle' ? 32 : 20;
  tile.width = size;
  tile.height = size;
  const t = tile.getContext('2d');
  if (!t) return hex;

  if (brushId === 'crayon') {
    t.fillStyle = hex;
    t.globalAlpha = 0.92;
    t.fillRect(0, 0, size, size);
    t.fillStyle = '#FFF9EE';
    t.globalAlpha = 0.28;
    [
      [3, 4, 1.3],
      [11, 2, 1.1],
      [16, 9, 1.4],
      [6, 15, 1.2],
      [14, 17, 1.0],
    ].forEach(([x, y, r]) => {
      t.beginPath();
      t.arc(x, y, r, 0, Math.PI * 2);
      t.fill();
    });
    t.fillStyle = '#3D322C';
    t.globalAlpha = 0.1;
    t.fillRect(0, 9, size, 1.2);
  } else if (brushId === 'watercolor') {
    t.fillStyle = '#FFF9EE';
    t.fillRect(0, 0, size, size);
    t.fillStyle = hex;
    t.globalAlpha = 0.45;
    t.fillRect(0, 0, size, size);
    t.globalAlpha = 0.25;
    t.beginPath();
    t.arc(14, 16, 16, 0, Math.PI * 2);
    t.fill();
    t.beginPath();
    t.arc(38, 34, 15, 0, Math.PI * 2);
    t.fill();
    t.fillStyle = '#FFF9EE';
    t.globalAlpha = 0.26;
    t.beginPath();
    t.ellipse(32, 12, 14, 8, 0, 0, Math.PI * 2);
    t.fill();
  } else if (brushId === 'sparkle') {
    t.fillStyle = hex;
    t.fillRect(0, 0, size, size);
    const drawStar = (cx, cy, r, fill) => {
      t.fillStyle = fill;
      t.beginPath();
      t.moveTo(cx, cy - r);
      t.quadraticCurveTo(cx, cy, cx + r, cy);
      t.quadraticCurveTo(cx, cy, cx, cy + r);
      t.quadraticCurveTo(cx, cy, cx - r, cy);
      t.quadraticCurveTo(cx, cy, cx, cy - r);
      t.fill();
    };
    drawStar(8, 8, 5.5, '#FFF4B8');
    drawStar(23, 21, 4.5, '#F1F5F9');
    t.fillStyle = '#FFE066';
    t.beginPath();
    t.arc(24, 7, 1.6, 0, Math.PI * 2);
    t.fill();
  } else if (brushId === 'polka') {
    t.fillStyle = hex;
    t.fillRect(0, 0, size, size);
    t.fillStyle = '#FFF9EE';
    t.globalAlpha = 0.5;
    t.beginPath();
    t.arc(5, 5, 3, 0, Math.PI * 2);
    t.arc(15, 15, 3, 0, Math.PI * 2);
    t.fill();
  }

  return ctx.createPattern(tile, 'repeat') || hex;
}

if (typeof window !== 'undefined') {
  window.BDS_BRUSH_TEXTURES = {
    STORYBOOK_OUTLINE,
    BRUSH_TEXTURES,
    RAINBOW_STOPS,
    brushFillId,
    buildBrushDefsSvg,
    buildBrushFiltersSvg,
    resolveRegionFill,
    applyTextureToSvgRegion,
    createCanvasBrushPattern,
  };
}
