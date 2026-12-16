/**
 * Boya Duy Söyle — Paket 1: Resimli Kitap Tasarım Sistemi & Atmosfer Tokenları
 * Dosya: src/assets-pack/paket-1-sanat-harita/theme-tokens.js
 *
 * Mevcut modül bağlantıları:
 * - zaman.js (sabah / öğle / akşam zaman dilimleri)
 * - sure.js (oyun güneşi fazları: high / low / set / done)
 * - boya-arac.js & boya-doku katmanı (5 sanatsal fırça deseni)
 * - Magic Loop ortak veri birliği (paintedCreations şeması)
 */

export const STORYBOOK_PALETTE = Object.freeze({
  // Temel resimli kitap kimliği
  cream: '#FFF9EE',
  creamDeep: '#F6EBD6',
  paperBorder: '#E8DAC2',
  ink: '#24305E',
  inkSoft: '#495682',
  coral: '#F07468',
  coralDeep: '#D9574B',
  sage: '#7FB685',
  sageDeep: '#589361',
  sky: '#68B5E8',
  skyDeep: '#3F92CC',
  honey: '#F8C957',
  honeyDeep: '#E2A32D',
  lavender: '#A68CE0',
  peach: '#F7B385',
  berry: '#E77AA4',
  cocoa: '#8C5E3C',
});

export const CHILD_COLOR_SWATCHES = Object.freeze([
  { id: 'coral', hex: '#F07468', tr: 'mercan kırmızısı', en: 'red' },
  { id: 'peach', hex: '#F59B56', tr: 'turuncu', en: 'orange' },
  { id: 'honey', hex: '#F8C957', tr: 'bal sarısı', en: 'yellow' },
  { id: 'sage', hex: '#7FB685', tr: 'adaçayı yeşili', en: 'green' },
  { id: 'sky', hex: '#68B5E8', tr: 'gök mavisi', en: 'blue' },
  { id: 'lavender', hex: '#A68CE0', tr: 'lavanta moru', en: 'purple' },
  { id: 'berry', hex: '#E77AA4', tr: 'pembe', en: 'pink' },
  { id: 'cocoa', hex: '#A8744F', tr: 'kahverengi', en: 'brown' },
]);

/**
 * zaman.js (morning / day / evening) ve sure.js (high / low / set / done)
 * fazlarına doğrudan eşlenen 4 resimli kitap atmosferi.
 */
export const ATMOSPHERES = Object.freeze({
  morning: {
    id: 'morning',
    labelTr: 'Sabah',
    labelEn: 'Morning',
    zamanParts: ['morning'],
    surePhases: ['high'],
    skyTop: '#BDE4FF',
    skyMid: '#E6F5FF',
    skyBottom: '#FFF6DC',
    sunColor: '#FFE066',
    sunGlow: '#FFF4B8',
    sunPos: { cx: 230, cy: 118, opacity: 1 },
    moonOpacity: 0,
    starsOpacity: 0,
    firefliesOpacity: 0,
    lanternGlowOpacity: 0.15,
    hillFar: '#B8D9B5',
    hillMid: '#98C794',
    hillNear: '#7FB685',
    ambientTint: 'rgba(255, 245, 205, 0.12)',
    motionScale: 1,
    boboPose: 'idle_wave',
    greetingTr: 'Günaydın! Kasaba uyandı, kuşlar şarkı söylüyor.',
    greetingEn: 'Good morning! The village is awake!',
  },
  day: {
    id: 'day',
    labelTr: 'Öğle',
    labelEn: 'Midday',
    zamanParts: ['day'],
    surePhases: ['high', 'low'],
    skyTop: '#7CC4F2',
    skyMid: '#C7E9FB',
    skyBottom: '#F5FBE8',
    sunColor: '#FFD84D',
    sunGlow: '#FFF2A6',
    sunPos: { cx: 810, cy: 88, opacity: 1 },
    moonOpacity: 0,
    starsOpacity: 0,
    firefliesOpacity: 0,
    lanternGlowOpacity: 0.08,
    hillFar: '#A3CE9F',
    hillMid: '#88BE84',
    hillNear: '#71AC76',
    ambientTint: 'rgba(255, 255, 255, 0)',
    motionScale: 1,
    boboPose: 'happy_jump',
    greetingTr: 'Merhaba arkadaşım! Bugün hangi eve gidelim?',
    greetingEn: 'Hello, my friend! Where shall we play today?',
  },
  sunset: {
    id: 'sunset',
    labelTr: 'Gün Batımı · Oyun Güneşi Azalıyor',
    labelEn: 'Sunset · Play Sun Lowering',
    zamanParts: ['evening'],
    surePhases: ['set'],
    skyTop: '#6A67A8',
    skyMid: '#E89B82',
    skyBottom: '#FAD49B',
    sunColor: '#F58A51',
    sunGlow: '#FFD099',
    sunPos: { cx: 1365, cy: 205, opacity: 0.95 },
    moonOpacity: 0.35,
    starsOpacity: 0.35,
    firefliesOpacity: 0.45,
    lanternGlowOpacity: 0.78,
    hillFar: '#8D84A8',
    hillMid: '#8C9B7C',
    hillNear: '#6F8B6D',
    ambientTint: 'rgba(244, 152, 92, 0.18)',
    motionScale: 0.75,
    boboPose: 'sleepy_yawn',
    greetingTr: 'Oyun güneşi alçalıyor… Sakin bir masal seçelim mi?',
    greetingEn: 'The play sun is setting… Shall we pick a calm story?',
  },
  night: {
    id: 'night',
    labelTr: 'Gece · Uyku Vakti',
    labelEn: 'Night · Bedtime',
    zamanParts: ['evening'],
    surePhases: ['done'],
    skyTop: '#1F2857',
    skyMid: '#313E7A',
    skyBottom: '#515A94',
    sunColor: '#F58A51',
    sunGlow: '#F58A51',
    sunPos: { cx: 1460, cy: 360, opacity: 0 },
    moonOpacity: 1,
    starsOpacity: 0.95,
    firefliesOpacity: 1,
    lanternGlowOpacity: 1,
    hillFar: '#39467A',
    hillMid: '#3B5669',
    hillNear: '#355A5C',
    ambientTint: 'rgba(26, 35, 78, 0.32)',
    motionScale: 0.45,
    boboPose: 'sleeping_blanket',
    greetingTr: 'Ateş böcekleri çıktı… İyi geceler, yarın görüşürüz!',
    greetingEn: 'Fireflies are glowing… Good night, see you tomorrow!',
  },
});

/**
 * zaman.js ve sure.js verilerinden aktif atmosferi belirler.
 * @param {{ timePart?: 'morning'|'day'|'evening', sunPhase?: 'high'|'low'|'set'|'done' }} input
 */
export function resolveAtmosphere({ timePart = 'day', sunPhase = 'high' } = {}) {
  if (sunPhase === 'done') return ATMOSPHERES.night;
  if (sunPhase === 'set') return ATMOSPHERES.sunset;
  if (timePart === 'evening') return ATMOSPHERES.sunset;
  if (timePart === 'morning') return ATMOSPHERES.morning;
  return ATMOSPHERES.day;
}

/**
 * CSS değişkenlerini bir DOM köküne (document.documentElement veya harita konteyneri) uygular.
 */
export function applyAtmosphereVars(el, atmosphereId) {
  const atm = ATMOSPHERES[atmosphereId] || ATMOSPHERES.day;
  if (!el || !el.style) return atm;
  el.style.setProperty('--bds-sky-top', atm.skyTop);
  el.style.setProperty('--bds-sky-mid', atm.skyMid);
  el.style.setProperty('--bds-sky-bottom', atm.skyBottom);
  el.style.setProperty('--bds-hill-far', atm.hillFar);
  el.style.setProperty('--bds-hill-mid', atm.hillMid);
  el.style.setProperty('--bds-hill-near', atm.hillNear);
  el.style.setProperty('--bds-ambient-tint', atm.ambientTint);
  el.style.setProperty('--bds-motion-scale', String(atm.motionScale));
  return atm;
}

/**
 * 5 sanatsal fırça dokusu meta verisi + organik SVG <pattern>/<linearGradient> üreticisi.
 */
export const BRUSH_PATTERNS = Object.freeze([
  {
    id: 'crayon',
    trName: 'Pastel Boya',
    enName: 'Wax Crayon',
    description: 'Kâğıt pütürlü, sıcak el çizimi mum pastel dokusu.',
    minAge: 3,
  },
  {
    id: 'watercolor',
    trName: 'Suluboya',
    enName: 'Watercolor Wash',
    description: 'Yumuşak şeffaf katmanlı, ışık geçiren suluboya yıkaması.',
    minAge: 3,
  },
  {
    id: 'glitter',
    trName: 'Parıltı / Sim',
    enName: 'Sparkle Glitter',
    description: 'Altın yıldızlar ve minik ışık benekleri serpen sihirli boya.',
    minAge: 3,
  },
  {
    id: 'polka',
    trName: 'Puantiye Rulo',
    enName: 'Polka Roller',
    description: 'Neşeli krem ve açık ton benekli resimli kitap deseni.',
    minAge: 4,
  },
  {
    id: 'rainbow',
    trName: 'Gökkuşağı Rulosu',
    enName: 'Rainbow Roller',
    description: 'Pastel mercan, bal sarısı, adaçayı, gök mavisi ve lavanta geçişi.',
    minAge: 4,
  },
]);

/**
 * Verilen hex renk ve tekil önek için 5 fırça deseninin <defs> SVG içeriğini döndürür.
 * Kullanım: fill="url(#${prefix}_crayon)" vb.
 */
export function buildBrushDefsMarkup(colorHex = '#F07468', prefix = 'bds_brush') {
  const safeHex = /^#[0-9a-fA-F]{3,8}$/.test(colorHex) ? colorHex : '#F07468';
  return `
    <pattern id="${prefix}_crayon" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="${safeHex}" fill-opacity="0.93"/>
      <path d="M0 4 Q4 2 8 4 T16 4" stroke="#FFF9EE" stroke-width="1.3" stroke-opacity="0.22" fill="none"/>
      <path d="M0 11 Q5 13 10 11 T16 11" stroke="#24305E" stroke-width="1" stroke-opacity="0.10" fill="none"/>
      <circle cx="3" cy="3" r="1.1" fill="#FFF9EE" fill-opacity="0.34"/>
      <circle cx="11" cy="7" r="1.4" fill="#FFF9EE" fill-opacity="0.25"/>
      <circle cx="6" cy="13" r="1.2" fill="#24305E" fill-opacity="0.11"/>
      <circle cx="14" cy="14" r="0.9" fill="#FFF9EE" fill-opacity="0.30"/>
    </pattern>
    <pattern id="${prefix}_watercolor" width="56" height="56" patternUnits="userSpaceOnUse">
      <rect width="56" height="56" fill="${safeHex}" fill-opacity="0.56"/>
      <circle cx="16" cy="18" r="22" fill="${safeHex}" fill-opacity="0.24"/>
      <circle cx="44" cy="38" r="20" fill="${safeHex}" fill-opacity="0.20"/>
      <ellipse cx="34" cy="14" rx="18" ry="12" fill="#FFF9EE" fill-opacity="0.24"/>
      <ellipse cx="12" cy="46" rx="16" ry="11" fill="#FFF9EE" fill-opacity="0.18"/>
    </pattern>
    <pattern id="${prefix}_glitter" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="${safeHex}"/>
      <path d="M7 2 C7.4 5.2 8.8 6.6 12 7 C8.8 7.4 7.4 8.8 7 12 C6.6 8.8 5.2 7.4 2 7 C5.2 6.6 6.6 5.2 7 2 Z" fill="#FFF7C2" fill-opacity="0.95"/>
      <path d="M21 15 C21.3 17.2 22.3 18.2 24.5 18.5 C22.3 18.8 21.3 19.8 21 22 C20.7 19.8 19.7 18.8 17.5 18.5 C19.7 18.2 20.7 17.2 21 15 Z" fill="#FFFFFF" fill-opacity="0.90"/>
      <circle cx="21" cy="6" r="1.6" fill="#FDE68A" fill-opacity="0.88"/>
      <circle cx="9" cy="22" r="1.4" fill="#FFFFFF" fill-opacity="0.78"/>
    </pattern>
    <pattern id="${prefix}_polka" width="22" height="22" patternUnits="userSpaceOnUse">
      <rect width="22" height="22" fill="${safeHex}"/>
      <circle cx="6" cy="6" r="3.2" fill="#FFF9EE" fill-opacity="0.46"/>
      <circle cx="17" cy="17" r="3.2" fill="#FFF9EE" fill-opacity="0.46"/>
      <circle cx="17" cy="6" r="1.4" fill="#FFF9EE" fill-opacity="0.28"/>
      <circle cx="6" cy="17" r="1.4" fill="#FFF9EE" fill-opacity="0.28"/>
    </pattern>
    <linearGradient id="${prefix}_rainbow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F07468"/>
      <stop offset="25%" stop-color="#F8C957"/>
      <stop offset="52%" stop-color="#7FB685"/>
      <stop offset="76%" stop-color="#68B5E8"/>
      <stop offset="100%" stop-color="#A68CE0"/>
    </linearGradient>
  `;
}

/**
 * Magic Loop Ortak Veri Birliği — Tüm paketlerde (Boyama, İyilik Bahçesi, Etkileşimli Masallar)
 * kullanılacak standart `paintedCreations` nesne modeli ve doğrulama yardımcısı.
 */
export const PAINTED_CREATION_STORAGE_KEY = 'bds_paintedCreations_v1';

export const PAINTED_CREATION_SCHEMA = Object.freeze({
  version: 1,
  storageKey: PAINTED_CREATION_STORAGE_KEY,
  requiredFields: ['id', 'wordEn', 'wordTr', 'dominantColors', 'svgDataUrl', 'createdAt'],
  example: {
    id: 'pc_elephant_1765800000000',
    wordEn: 'elephant',
    wordTr: 'fil',
    dominantColors: ['purple', 'pink'],
    svgDataUrl: 'data:image/svg+xml;charset=utf-8,...',
    createdAt: 1765800000000,
    motion: 'hop',
  },
});

export function createPaintedCreation({
  id,
  wordEn,
  wordTr,
  dominantColors = [],
  svgDataUrl,
  createdAt = Date.now(),
  motion = 'hop',
}) {
  return {
    id: id || `pc_${String(wordEn || 'art').toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${createdAt}`,
    wordEn: String(wordEn || '').trim(),
    wordTr: String(wordTr || '').trim(),
    dominantColors: Array.isArray(dominantColors) ? dominantColors.slice(0, 3) : [],
    svgDataUrl: String(svgDataUrl || ''),
    createdAt: Number(createdAt) || Date.now(),
    motion,
  };
}

export function validatePaintedCreation(item) {
  if (!item || typeof item !== 'object') return false;
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.wordEn === 'string' &&
    typeof item.wordTr === 'string' &&
    Array.isArray(item.dominantColors) &&
    typeof item.svgDataUrl === 'string' &&
    typeof item.createdAt === 'number'
  );
}

if (typeof window !== 'undefined') {
  window.BDS_THEME_TOKENS = {
    STORYBOOK_PALETTE,
    CHILD_COLOR_SWATCHES,
    ATMOSPHERES,
    BRUSH_PATTERNS,
    PAINTED_CREATION_SCHEMA,
    resolveAtmosphere,
    applyAtmosphereVars,
    buildBrushDefsMarkup,
    createPaintedCreation,
    validatePaintedCreation,
  };
}
