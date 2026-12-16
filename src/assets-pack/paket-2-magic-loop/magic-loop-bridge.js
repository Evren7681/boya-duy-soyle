/**
 * Boya Duy Söyle — Paket 2: Magic Loop Veri ve Hikâye Köprüsü
 * Dosya: src/assets-pack/paket-2-magic-loop/magic-loop-bridge.js
 *
 * Görevleri:
 * 1. Çocuğun boyadığı eseri Paket 1'deki standart `paintedCreations` şemasıyla kaydetmek.
 * 2. bobo-bak.js uyumlu baskın renk analizi çıkarmak.
 * 3. Kullanılan renk ve dokuya göre doğal, sıcak İngilizce + Türkçe kalıplar üretmek.
 * 4. Paket 3 etkileşimli masallarına çocuğun boyadığı SVG eseri kahraman/araç/dost olarak enjekte etmek.
 */

export const PAINTED_CREATIONS_KEY_PREFIX = 'bds_paintedCreations_v1_';

/**
 * bobo-bak.js ile tam uyumlu 9 temel renk referansı (RGB mesafe eşleştirmesi için).
 */
export const BOBO_COLOR_TABLE = Object.freeze([
  { en: 'red', tr: 'kırmızı', rgb: [240, 116, 104] },
  { en: 'orange', tr: 'turuncu', rgb: [245, 155, 86] },
  { en: 'yellow', tr: 'sarı', rgb: [248, 201, 87] },
  { en: 'green', tr: 'yeşil', rgb: [127, 182, 133] },
  { en: 'blue', tr: 'mavi', rgb: [104, 181, 232] },
  { en: 'purple', tr: 'mor', rgb: [166, 140, 224] },
  { en: 'pink', tr: 'pembe', rgb: [231, 122, 164] },
  { en: 'brown', tr: 'kahverengi', rgb: [168, 116, 79] },
  { en: 'black', tr: 'siyah', rgb: [61, 50, 44] },
]);

function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (full.length !== 6) return null;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return null;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function nearestColorName(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return { en: 'colorful', tr: 'renkli' };
  let best = BOBO_COLOR_TABLE[0];
  let bestDist = Infinity;
  for (const c of BOBO_COLOR_TABLE) {
    const d = (c.rgb[0] - rgb[0]) ** 2 + (c.rgb[1] - rgb[1]) ** 2 + (c.rgb[2] - rgb[2]) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return { en: best.en, tr: best.tr };
}

/**
 * Bölge dolgu haritasından ({ [regionId]: { hex, brush } }) en baskın 1-2 rengi çıkarır.
 * bobo-bak.js çıktısıyla birebir uyumlu İngilizce renk adları döndürür.
 */
export function extractDominantColors(fills = {}) {
  const entries = Object.values(fills || {}).filter(Boolean);
  if (entries.length === 0) {
    return { dominantColors: [], dominantColorsTr: [], usedRainbow: false, usedSparkle: false };
  }

  const usedRainbow = entries.some((e) => e.brush === 'rainbow');
  const usedSparkle = entries.some((e) => e.brush === 'sparkle');
  const counts = new Map();

  for (const item of entries) {
    if (item.brush === 'rainbow') {
      counts.set('rainbow', (counts.get('rainbow') || 0) + 1.5);
      continue;
    }
    const named = nearestColorName(item.hex);
    counts.set(named.en, (counts.get(named.en) || 0) + 1);
  }

  const sortedEn = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([k]) => k);

  const trMap = { rainbow: 'gökkuşağı' };
  BOBO_COLOR_TABLE.forEach((c) => {
    trMap[c.en] = c.tr;
  });

  return {
    dominantColors: sortedEn,
    dominantColorsTr: sortedEn.map((en) => trMap[en] || 'renkli'),
    usedRainbow,
    usedSparkle,
  };
}

/**
 * Çocuğun seçtiği renk ve dokuya göre sıcak, doğal çift dilli İngilizce + Türkçe kalıp üretir.
 * Örn: "A purple and yellow elephant! What a happy elephant!"
 * @param {{ wordEn?: string, wordTr?: string, dominantColors?: string[], dominantColorsTr?: string[], usedSparkle?: boolean, age?: number }} [options]
 */
export function generateNaturalPraise({
  wordEn = 'friend',
  wordTr = 'dost',
  dominantColors = [],
  dominantColorsTr = [],
  usedSparkle = false,
  age = 5,
} = {}) {
  const cleanEn = String(wordEn).trim();
  const cleanTr = String(wordTr).trim();

  const colorsEn = dominantColors.filter(Boolean).slice(0, 2);
  const trLookup = {
    red: 'kırmızı',
    orange: 'turuncu',
    yellow: 'sarı',
    green: 'yeşil',
    blue: 'mavi',
    purple: 'mor',
    pink: 'pembe',
    brown: 'kahverengi',
    black: 'siyah',
    rainbow: 'gökkuşağı',
  };
  const colorsTr =
    dominantColorsTr.length > 0
      ? dominantColorsTr.slice(0, 2)
      : colorsEn.map((c) => trLookup[c] || 'renkli');

  if (colorsEn.length === 0) {
    return {
      en: `Let us paint the ${cleanEn} together!`,
      tr: `Hadi ${cleanTr} resmini birlikte boyayalım!`,
      shortEn: cleanEn,
    };
  }

  const adjEn = colorsEn.length === 2 ? `${colorsEn[0]} and ${colorsEn[1]}` : colorsEn[0];
  const adjTr = colorsTr.length === 2 ? `${colorsTr[0]} ve ${colorsTr[1]}` : colorsTr[0];
  const capTr = adjTr[0].toLocaleUpperCase('tr') + adjTr.slice(1);
  const article = /^[aeiou]/i.test(adjEn) ? 'An' : 'A';

  if (age <= 4) {
    return {
      en: `${article} ${adjEn} ${cleanEn}! Yay!`,
      tr: `${capTr} bir ${cleanTr}! Yaşasın!`,
      shortEn: `${adjEn} ${cleanEn}`,
    };
  }

  const tailEn = usedSparkle
    ? `Look how your ${cleanEn} sparkles!`
    : `What a happy ${cleanEn}!`;
  const tailTr = usedSparkle
    ? `Bak, ${cleanTr} ışıl ışıl parlıyor!`
    : `Ne neşeli bir ${cleanTr}!`;

  return {
    en: `${article} ${adjEn} ${cleanEn}! ${tailEn}`,
    tr: `${capTr} bir ${cleanTr}! ${tailTr}`,
    shortEn: `${adjEn} ${cleanEn}`,
  };
}

/**
 * SVG metnini güvenli bir data URL'e dönüştürür (img href / <image> için).
 */
export function serializeSvgToDataUrl(svgMarkup) {
  const clean = String(svgMarkup || '').trim();
  if (!clean) return '';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`;
}

/**
 * Standart Paket 1 + Paket 2 ortak `paintedCreations` kaydı oluşturur.
 */
export function buildPaintedCreationRecord({
  template,
  fills,
  svgMarkup,
  age = 5,
  createdAt = Date.now(),
}) {
  const { dominantColors, dominantColorsTr, usedSparkle } = extractDominantColors(fills);
  const praise = generateNaturalPraise({
    wordEn: template.wordEn,
    wordTr: template.wordTr,
    dominantColors,
    dominantColorsTr,
    usedSparkle,
    age,
  });

  return {
    id: `pc_${template.id}_${createdAt}`,
    templateId: template.id,
    wordEn: template.wordEn,
    wordTr: template.wordTr,
    dominantColors,
    svgDataUrl: serializeSvgToDataUrl(svgMarkup),
    createdAt,
    // Magic Loop uzantıları (canlan.js + terrarium + Paket 3 masallar)
    animType: template.animType || 'hop',
    pivotX: template.pivotX ?? 200,
    pivotY: template.pivotY ?? 220,
    storyRole: template.storyRole || 'companion',
    praiseEn: praise.en,
    praiseTr: praise.tr,
  };
}

/**
 * localStorage üzerinden profil bazlı paintedCreations okuma/yazma (saf try/catch korumalı).
 */
export function loadPaintedCreations(profileId = 'default', storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return [];
  try {
    const raw = storage.getItem(PAINTED_CREATIONS_KEY_PREFIX + profileId);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePaintedCreation(
  profileId = 'default',
  record,
  { maxItems = 18, storage = typeof localStorage !== 'undefined' ? localStorage : null } = {},
) {
  const list = loadPaintedCreations(profileId, storage);
  const next = [record, ...list.filter((item) => item.id !== record.id)].slice(0, maxItems);
  if (storage) {
    try {
      storage.setItem(PAINTED_CREATIONS_KEY_PREFIX + profileId, JSON.stringify(next));
    } catch {
      // Depolama kotası dolarsa son kayıtları kısaltarak tekrar dene
      try {
        storage.setItem(PAINTED_CREATIONS_KEY_PREFIX + profileId, JSON.stringify(next.slice(0, 8)));
      } catch {
        // sessiz güvenli düşüş
      }
    }
  }
  return next;
}

/**
 * Paket 3 Masal Köprüsü: Masal sahnesinin istediği role ('hero' | 'vehicle' | 'companion')
 * veya kelimeye göre çocuğun en son boyadığı uygun eseri seçer.
 */
export function pickStoryCreation(creations = [], { wordEn, storyRole } = {}) {
  if (!Array.isArray(creations) || creations.length === 0) return null;
  if (wordEn) {
    const exact = creations.find((c) => String(c.wordEn).toLowerCase() === String(wordEn).toLowerCase());
    if (exact) return exact;
  }
  if (storyRole) {
    const byRole = creations.find((c) => c.storyRole === storyRole);
    if (byRole) return byRole;
  }
  return creations[0];
}

/**
 * Seçilen `paintedCreations` eserini hedef masal sahnesi SVG'si içindeki
 * `<g data-story-hero-slot>` konteynerine güvenle enjekte eder ve Bobo repliğini döndürür.
 */
export function injectCreationIntoStorySvg(storySvgEl, creation, { slotSelector = '[data-story-hero-slot]', size = 136 } = {}) {
  if (!storySvgEl || !creation || !creation.svgDataUrl) return null;
  const slot = storySvgEl.querySelector(slotSelector);
  if (!slot) return null;

  const NS = 'http://www.w3.org/2000/svg';
  while (slot.firstChild) slot.removeChild(slot.firstChild);

  const img = document.createElementNS(NS, 'image');
  img.setAttribute('href', creation.svgDataUrl);
  img.setAttribute('width', String(size));
  img.setAttribute('height', String(size));
  img.setAttribute('x', String(-size / 2));
  img.setAttribute('y', String(-size / 2));
  img.setAttribute('data-creation-id', creation.id);
  slot.appendChild(img);

  const mainColor = creation.dominantColors?.[0] || 'colorful';
  return {
    injectedId: creation.id,
    enLine: `Look! Your ${mainColor} ${creation.wordEn} came to help!`,
    trLine: `Bak! Senin boyadığın ${creation.wordTr} masala yardıma geldi!`,
  };
}

if (typeof window !== 'undefined') {
  window.BDS_MAGIC_LOOP = {
    PAINTED_CREATIONS_KEY_PREFIX,
    BOBO_COLOR_TABLE,
    nearestColorName,
    extractDominantColors,
    generateNaturalPraise,
    serializeSvgToDataUrl,
    buildPaintedCreationRecord,
    loadPaintedCreations,
    savePaintedCreation,
    pickStoryCreation,
    injectCreationIntoStorySvg,
  };
}
