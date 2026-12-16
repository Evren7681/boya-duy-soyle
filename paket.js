// OTOMATİK ÜRETİLDİ: node tools/paket-cevir.mjs. Elle değiştirme; kaynak src/assets-pack/ altında.

// ---- paket-1-sanat-harita/theme-tokens.js ----
(function(){'use strict';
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

const STORYBOOK_PALETTE = Object.freeze({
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

const CHILD_COLOR_SWATCHES = Object.freeze([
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
const ATMOSPHERES = Object.freeze({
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
function resolveAtmosphere({ timePart = 'day', sunPhase = 'high' } = {}) {
  if (sunPhase === 'done') return ATMOSPHERES.night;
  if (sunPhase === 'set') return ATMOSPHERES.sunset;
  if (timePart === 'evening') return ATMOSPHERES.sunset;
  if (timePart === 'morning') return ATMOSPHERES.morning;
  return ATMOSPHERES.day;
}

/**
 * CSS değişkenlerini bir DOM köküne (document.documentElement veya harita konteyneri) uygular.
 */
function applyAtmosphereVars(el, atmosphereId) {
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
const BRUSH_PATTERNS = Object.freeze([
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
function buildBrushDefsMarkup(colorHex = '#F07468', prefix = 'bds_brush') {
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
const PAINTED_CREATION_STORAGE_KEY = 'bds_paintedCreations_v1';

const PAINTED_CREATION_SCHEMA = Object.freeze({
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

function createPaintedCreation({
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

function validatePaintedCreation(item) {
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

})();

// ---- paket-1-sanat-harita/bobo-character.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 1: Yaşayan Bobo SVG Karakter Kütüphanesi
 * Dosya: src/assets-pack/paket-1-sanat-harita/bobo-character.js
 *
 * Standart oran: viewBox="0 0 320 320"
 * Stil: Yumuşak organik cubic-bezier eğriler, sıcak bal/krem suluboya gradyanları,
 *       ifadeli çift parıltılı gözler, resimli kitap mürekkebi (#24305E).
 *
 * - 10 duygu/hareket pozu:
 *   idle_wave, happy_jump, curious_peek, proud_clap, thinking,
 *   surprised, gentle_help, celebrate_dance, sleepy_yawn, sleeping_blanket
 * - 8 koordinat uyumlu giydirilebilir aksesuar (<g id="bobo-accessory-slot">):
 *   artist_beret, astronaut_helmet, sunglasses, yellow_scarf,
 *   flower_crown, wizard_hat, hero_cape, sleep_cap
 */

const INK = '#24305E';

const BOBO_POSES = Object.freeze([
  {
    id: 'idle_wave',
    labelTr: 'El Sallıyor',
    labelEn: 'Waving Hello',
    hook: 'zaman.js · Ana karşılama ve günlük selam',
    sampleTr: 'Merhaba arkadaşım! Bugün hangi rengi keşfedelim?',
    sampleEn: 'Hello, my friend! Let us explore colors today!',
  },
  {
    id: 'happy_jump',
    labelTr: 'Neşeyle Zıplıyor',
    labelEn: 'Happy Jump',
    hook: 'canlan.js · Doğru cevap ve yeni keşif sevinci',
    sampleTr: 'Yaşasın! Harika bir seçim yaptın!',
    sampleEn: 'Hooray! You jumped right into it!',
  },
  {
    id: 'curious_peek',
    labelTr: 'Merakla Bakıyor',
    labelEn: 'Curious Peek',
    hook: 'sir.js · Gizli sürpriz arama ve yeni sahne açılışı',
    sampleTr: 'Hmm… Şu çalının arkasında ne saklanıyor dersin?',
    sampleEn: 'Hmm… What is hiding over there?',
  },
  {
    id: 'proud_clap',
    labelTr: 'Gururla Alkışlıyor',
    labelEn: 'Proud Clap',
    hook: 'bobo-bak.js · Boyama veya çizim tamamlanınca',
    sampleTr: 'Aferin sana! Harika renkler seçmişsin!',
    sampleEn: 'Bravo! I am so proud of your painting!',
  },
  {
    id: 'thinking',
    labelTr: 'Düşünüyor',
    labelEn: 'Thinking',
    hook: 'Oyun sorusu ve masal seçim ekranı',
    sampleTr: 'Acaba hangisini seçsek? Düşünelim bakalım…',
    sampleEn: 'Let me think… Which one shall we choose?',
  },
  {
    id: 'surprised',
    labelTr: 'Şaşkınlık',
    labelEn: 'Surprised',
    hook: 'Renk karıştırma mucizesi ve gizli sürpriz çıkışı',
    sampleTr: 'Vay canına! İki renk birleşip yepyeni bir renk oldu!',
    sampleEn: 'Whoa! Look at that colorful surprise!',
  },
  {
    id: 'gentle_help',
    labelTr: 'Nazik İpucu',
    labelEn: 'Gentle Help',
    hook: 'nazik.js · 2 yanlış deneme sonrası şefkatli yönlendirme',
    sampleTr: 'Hiç sorun değil, şu parlayan yere birlikte bakalım mı?',
    sampleEn: 'No worries! Let us look right here together.',
  },
  {
    id: 'celebrate_dance',
    labelTr: 'Kutlama Dansı',
    labelEn: 'Celebrate Dance',
    hook: 'agac.js & gorev.js · İyilik çiçeği ve görev tamamlanınca',
    sampleTr: 'Tebrikler! İyilik ağacımız çiçek açtı, dans vakti!',
    sampleEn: 'Yay! Let us do a happy little dance!',
  },
  {
    id: 'sleepy_yawn',
    labelTr: 'Uykulu Esneme',
    labelEn: 'Sleepy Yawn',
    hook: 'sure.js · Oyun güneşi batarken (phase: set)',
    sampleTr: 'Haaah… Güneş alçaldı, yavaşlama vakti geldi.',
    sampleEn: 'Yawn… The sun is getting low, time to wind down.',
  },
  {
    id: 'sleeping_blanket',
    labelTr: 'Battaniyede Uyuyor',
    labelEn: 'Sleeping Under Blanket',
    hook: 'sure.js · Ekran kapanışı (phase: done) & Uyku Masalları',
    sampleTr: 'İyi geceler arkadaşım… Yarın yine oynayacağız.',
    sampleEn: 'Good night, friend… Sweet dreams!',
  },
]);

const BOBO_ACCESSORIES = Object.freeze([
  {
    id: 'none',
    labelTr: 'Aksesuar Yok',
    labelEn: 'None',
    slot: 'head',
    unlockHintTr: 'Sade Bobo görünümü',
  },
  {
    id: 'artist_beret',
    labelTr: 'Ressam Beresi',
    labelEn: 'Artist Beret',
    slot: 'head',
    unlockHintTr: 'İlk 3 boyama tamamlanınca açılır',
  },
  {
    id: 'astronaut_helmet',
    labelTr: 'Astronot Kaskı',
    labelEn: 'Astronaut Helmet',
    slot: 'head',
    unlockHintTr: 'Uzay / gökyüzü kategorisinde 3 resim boyayınca',
  },
  {
    id: 'sunglasses',
    labelTr: 'Güneş Gözlüğü',
    labelEn: 'Sunglasses',
    slot: 'eyes',
    unlockHintTr: 'Oyun Meydanında 5 kelime oyunu kazanınca',
  },
  {
    id: 'yellow_scarf',
    labelTr: 'Sarı Fular',
    labelEn: 'Yellow Scarf',
    slot: 'neck',
    unlockHintTr: 'Başlangıç hediyesi',
  },
  {
    id: 'flower_crown',
    labelTr: 'Çiçekli Taç',
    labelEn: 'Flower Crown',
    slot: 'head',
    unlockHintTr: 'İyilik Ağacında 3 çiçek açınca',
  },
  {
    id: 'wizard_hat',
    labelTr: 'Sihirbaz Şapkası',
    labelEn: 'Wizard Hat',
    slot: 'head',
    unlockHintTr: 'Renk Karıştır atölyesinde 5 yeni renk keşfedince',
  },
  {
    id: 'hero_cape',
    labelTr: 'Kahraman Pelerini',
    labelEn: 'Hero Cape',
    slot: 'back',
    unlockHintTr: 'Evde 3 iyilik görevi (gorev.js) tamamlayınca',
  },
  {
    id: 'sleep_cap',
    labelTr: 'Uyku Başlığı',
    labelEn: 'Sleep Cap',
    slot: 'head',
    unlockHintTr: 'İlk Uyku Masalı dinlendiğinde açılır',
  },
]);

function buildBoboDefs(uid) {
  return `
    <defs>
      <radialGradient id="${uid}_fur" cx="42%" cy="34%" r="68%">
        <stop offset="0%" stop-color="#F2BE7E"/>
        <stop offset="56%" stop-color="#DC964F"/>
        <stop offset="100%" stop-color="#B97334"/>
      </radialGradient>
      <radialGradient id="${uid}_furDark" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#D78E48"/>
        <stop offset="100%" stop-color="#A8642B"/>
      </radialGradient>
      <radialGradient id="${uid}_cream" cx="50%" cy="38%" r="64%">
        <stop offset="0%" stop-color="#FFFBF2"/>
        <stop offset="72%" stop-color="#F8E7C8"/>
        <stop offset="100%" stop-color="#EAD0A8"/>
      </radialGradient>
      <radialGradient id="${uid}_earIn" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#F6B9A6"/>
        <stop offset="100%" stop-color="#DF937E"/>
      </radialGradient>
      <radialGradient id="${uid}_cheek" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F27E72" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#F27E72" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}_coral" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F78F82"/>
        <stop offset="100%" stop-color="#D9574B"/>
      </linearGradient>
      <linearGradient id="${uid}_honey" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFE07D"/>
        <stop offset="100%" stop-color="#E5A229"/>
      </linearGradient>
      <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#90CEF7"/>
        <stop offset="100%" stop-color="#4A9BD4"/>
      </linearGradient>
      <linearGradient id="${uid}_sage" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A3D4A8"/>
        <stop offset="100%" stop-color="#5F9968"/>
      </linearGradient>
      <linearGradient id="${uid}_wizard" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#6B5BB5"/>
        <stop offset="100%" stop-color="#362D6E"/>
      </linearGradient>
      <linearGradient id="${uid}_quilt" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#68B5E8"/>
        <stop offset="50%" stop-color="#7D73BA"/>
        <stop offset="100%" stop-color="#43508A"/>
      </linearGradient>
      <radialGradient id="${uid}_glass" cx="35%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
        <stop offset="60%" stop-color="#B9E3FC" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#68B5E8" stop-opacity="0.34"/>
      </radialGradient>
      <radialGradient id="${uid}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#24305E" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#24305E" stop-opacity="0"/>
      </radialGradient>
    </defs>
  `;
}

function renderEyesAndBrows(pose) {
  if (pose === 'sleeping_blanket' || pose === 'sleepy_yawn') {
    const y = pose === 'sleeping_blanket' ? 128 : 124;
    return `
      <path d="M126 ${y} C131 ${y + 8} 141 ${y + 8} 146 ${y}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M174 ${y} C179 ${y + 8} 189 ${y + 8} 194 ${y}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M124 ${y - 14} Q136 ${y - 19} 147 ${y - 13}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
      <path d="M173 ${y - 13} Q184 ${y - 19} 196 ${y - 14}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
    `;
  }
  if (pose === 'happy_jump' || pose === 'proud_clap' || pose === 'celebrate_dance') {
    return `
      <path d="M125 126 C130 116 142 116 147 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M173 126 C178 116 190 116 195 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M124 108 Q136 102 147 108" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
      <path d="M173 108 Q184 102 196 108" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
    `;
  }

  const pupilDx = pose === 'thinking' ? 2.5 : pose === 'curious_peek' ? 2 : pose === 'gentle_help' ? 2.5 : 0;
  const pupilDy = pose === 'thinking' ? -2.5 : 0;
  const rY = pose === 'surprised' ? 11.2 : 9.4;
  const rX = pose === 'surprised' ? 9.4 : 8.2;
  const browLeft =
    pose === 'thinking'
      ? 'M124 109 Q136 102 148 106'
      : pose === 'surprised'
        ? 'M124 103 Q136 95 148 103'
        : pose === 'gentle_help'
          ? 'M124 107 Q136 103 148 109'
          : 'M125 108 Q136 103 147 108';
  const browRight =
    pose === 'thinking'
      ? 'M172 103 Q184 97 196 105'
      : pose === 'surprised'
        ? 'M172 103 Q184 95 196 103'
        : pose === 'gentle_help'
          ? 'M172 109 Q184 103 196 107'
          : 'M173 108 Q184 103 195 108';

  return `
    <ellipse cx="136" cy="124" rx="${rX}" ry="${rY}" fill="${INK}"/>
    <ellipse cx="184" cy="124" rx="${rX}" ry="${rY}" fill="${INK}"/>
    <circle cx="${139 + pupilDx}" cy="${120 + pupilDy}" r="3.4" fill="#FFFFFF"/>
    <circle cx="${187 + pupilDx}" cy="${120 + pupilDy}" r="3.4" fill="#FFFFFF"/>
    <circle cx="${133 + pupilDx}" cy="${128 + pupilDy}" r="1.6" fill="#FFFFFF" opacity="0.85"/>
    <circle cx="${181 + pupilDx}" cy="${128 + pupilDy}" r="1.6" fill="#FFFFFF" opacity="0.85"/>
    <path d="${browLeft}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
    <path d="${browRight}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
  `;
}

function renderMouth(pose) {
  if (pose === 'sleepy_yawn') {
    return `
      <ellipse cx="160" cy="153" rx="10" ry="12" fill="#8C383B" stroke="${INK}" stroke-width="3"/>
      <path d="M153 159 Q160 155 167 159 Q160 165 153 159 Z" fill="#F28A8A"/>
    `;
  }
  if (pose === 'surprised') {
    return `<ellipse cx="160" cy="152" rx="7.5" ry="9" fill="#8C383B" stroke="${INK}" stroke-width="3"/>`;
  }
  if (pose === 'thinking') {
    return `<path d="M152 151 Q161 148 169 152" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  if (pose === 'curious_peek') {
    return `<path d="M151 149 Q160 155 168 148" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  if (pose === 'sleeping_blanket') {
    return `<path d="M152 151 Q160 156 168 151" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (pose === 'happy_jump' || pose === 'celebrate_dance') {
    return `
      <path d="M146 146 Q160 164 174 146 Z" fill="#8C383B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M152 154 Q160 150 168 154 Q160 161 152 154 Z" fill="#F28A8A"/>
    `;
  }
  return `
    <path d="M160 142 L160 149" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M147 148 C152 156 168 156 173 148" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

function renderAccessoryBack(accessory, uid) {
  if (accessory !== 'hero_cape') return '';
  return `
    <g id="bobo-back-accessory-slot">
      <path d="M126 176 C92 188 76 238 82 274 C118 264 146 270 160 272 C174 270 202 264 238 274 C244 238 228 188 194 176 Z"
            fill="url(#${uid}_coral)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M132 184 C112 204 102 238 104 260" fill="none" stroke="#FFF9EE" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
    </g>
  `;
}

function renderAccessoryFront(accessory, uid) {
  switch (accessory) {
    case 'artist_beret':
      return `
        <path d="M108 82 C102 52 138 38 176 44 C208 49 224 68 212 86 C188 76 134 74 108 82 Z"
              fill="url(#${uid}_coral)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M166 44 C170 33 179 31 183 36" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M114 82 C142 75 182 76 207 85" fill="none" stroke="#9F352C" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'astronaut_helmet':
      return `
        <circle cx="160" cy="126" r="76" fill="url(#${uid}_glass)" stroke="${INK}" stroke-width="3.8"/>
        <path d="M102 102 C112 76 138 64 162 66" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
        <path d="M98 172 C122 188 198 188 222 172 C226 182 216 192 160 192 C104 192 94 182 98 172 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="122" cy="182" r="3.5" fill="#F07468"/>
        <circle cx="198" cy="182" r="3.5" fill="#68B5E8"/>
      `;
    case 'sunglasses':
      return `
        <rect x="115" y="112" width="38" height="24" rx="11" fill="#24305E" stroke="#F8C957" stroke-width="3.8"/>
        <rect x="167" y="112" width="38" height="24" rx="11" fill="#24305E" stroke="#F8C957" stroke-width="3.8"/>
        <path d="M153 122 Q160 117 167 122" fill="none" stroke="#F8C957" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M123 118 L131 128 M175 118 L183 128" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>
      `;
    case 'yellow_scarf':
      return `
        <path d="M116 172 C138 186 182 186 204 172 C208 183 196 196 160 196 C124 196 112 183 116 172 Z"
              fill="url(#${uid}_honey)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M156 193 L143 216 L158 212 L166 218 L171 193 Z"
              fill="url(#${uid}_honey)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="160" cy="191" r="6.5" fill="#FFE07D" stroke="${INK}" stroke-width="3"/>
      `;
    case 'flower_crown':
      return `
        <path d="M110 80 C134 68 186 68 210 80" fill="none" stroke="#5F9968" stroke-width="5.5" stroke-linecap="round"/>
        <g transform="translate(126 73)">
          <circle cx="0" cy="-6" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="6" cy="0" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="6" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="-6" cy="0" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#F8C957"/>
        </g>
        <g transform="translate(160 66)">
          <circle cx="0" cy="-7" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="7" cy="0" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="7" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="-7" cy="0" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4.6" fill="#F8C957"/>
        </g>
        <g transform="translate(194 73)">
          <circle cx="0" cy="-6" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="6" cy="0" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="6" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="-6" cy="0" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#F8C957"/>
        </g>
      `;
    case 'wizard_hat':
      return `
        <path d="M98 84 C132 70 188 70 222 84 C196 92 124 92 98 84 Z"
              fill="url(#${uid}_wizard)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M122 80 C132 42 152 14 176 16 C168 38 184 54 198 80 Z"
              fill="url(#${uid}_wizard)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M154 44 L157 52 L165 53 L159 58 L160 66 L154 62 L148 66 L149 58 L143 53 L151 52 Z"
              fill="#FFE07D"/>
        <circle cx="174" cy="40" r="3" fill="#FFF9EE"/>
      `;
    case 'hero_cape':
      return `
        <path d="M122 174 C142 184 178 184 198 174" fill="none" stroke="#F8C957" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="160" cy="183" r="7.5" fill="#F8C957" stroke="${INK}" stroke-width="3"/>
      `;
    case 'sleep_cap':
      return `
        <path d="M108 84 C116 42 176 32 214 58 C226 66 230 82 224 94 C214 82 198 74 176 74 C146 74 124 78 108 84 Z"
              fill="url(#${uid}_sky)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M106 84 C138 74 186 74 214 84 C214 93 106 93 106 84 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="228" cy="96" r="10" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
        <path d="M150 56 L152 61 L157 62 L153 65 L154 70 L150 67 L146 70 L147 65 L143 62 L148 61 Z" fill="#FFE07D"/>
      `;
    default:
      return '';
  }
}

function renderPoseExtras(pose, uid) {
  switch (pose) {
    case 'happy_jump':
      return `
        <path d="M78 96 L82 104 L90 106 L83 111 L85 119 L78 114 L71 119 L73 111 L66 106 L74 104 Z" fill="#F8C957" stroke="${INK}" stroke-width="2.2"/>
        <path d="M242 86 L245 93 L252 94 L247 98 L248 105 L242 101 L236 105 L237 98 L232 94 L239 93 Z" fill="#F07468" stroke="${INK}" stroke-width="2"/>
      `;
    case 'proud_clap':
      return `
        <path d="M150 202 L142 192 M160 198 L160 186 M170 202 L178 192" stroke="#F8C957" stroke-width="3.5" stroke-linecap="round"/>
      `;
    case 'thinking':
      return `
        <circle cx="236" cy="96" r="6" fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="250" cy="78" r="9.5" fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <path d="M254 44 C264 36 284 38 288 52 C298 56 296 74 282 76 C272 82 254 80 250 70 C240 64 244 48 254 44 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <text x="268" y="65" font-family="Outfit, sans-serif" font-size="20" font-weight="700" fill="#24305E">?</text>
      `;
    case 'surprised':
      return `
        <path d="M76 92 L92 102 M72 114 L90 116 M244 92 L228 102 M248 114 L230 116"
              stroke="#F07468" stroke-width="3.6" stroke-linecap="round"/>
      `;
    case 'gentle_help':
      return `
        <circle cx="254" cy="186" r="18" fill="#FFF4B8" opacity="0.85"/>
        <path d="M254 174 L257 183 L266 186 L257 189 L254 198 L251 189 L242 186 L251 183 Z"
              fill="#F8C957" stroke="${INK}" stroke-width="2.2"/>
      `;
    case 'celebrate_dance':
      return `
        <path d="M68 116 C68 102 82 102 82 110 C82 116 74 118 72 114" fill="none" stroke="#68B5E8" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M244 94 L244 74 L258 70 L258 88" fill="none" stroke="#F07468" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="241" cy="95" r="4.5" fill="#F07468"/>
        <circle cx="255" cy="90" r="4.5" fill="#F07468"/>
        <circle cx="88" cy="82" r="5" fill="#7FB685"/>
        <circle cx="232" cy="128" r="4.5" fill="#F8C957"/>
      `;
    case 'sleepy_yawn':
    case 'sleeping_blanket':
      return `
        <text x="224" y="88" font-family="Outfit, sans-serif" font-size="18" font-weight="700" fill="${INK}" opacity="0.65">z</text>
        <text x="242" y="70" font-family="Outfit, sans-serif" font-size="24" font-weight="700" fill="${INK}" opacity="0.52">Z</text>
        <path d="M72 70 C80 62 80 86 72 78 C64 84 62 66 72 70 Z" fill="url(#${uid}_honey)" opacity="0.85"/>
      `;
    default:
      return '';
  }
}

function renderArms(pose, uid) {
  const fur = `url(#${uid}_furDark)`;
  switch (pose) {
    case 'idle_wave':
      return `
        <path d="M110 184 C88 198 84 228 98 238 C108 244 120 232 122 214" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M206 184 C232 174 252 146 244 128 C236 116 218 122 214 138 C210 152 204 164 196 172" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="232" cy="136" r="6" fill="#F8E7C8"/>
      `;
    case 'happy_jump':
      return `
        <path d="M112 182 C84 166 68 140 78 124 C86 112 104 120 110 140" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M208 182 C236 166 252 140 242 124 C234 112 216 120 210 140" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    case 'curious_peek':
      return `
        <path d="M110 186 C96 202 98 228 114 232 C126 234 132 220 128 206" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 186 C222 202 220 228 204 232 C192 234 186 220 190 206" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'proud_clap':
      return `
        <path d="M112 186 C106 206 126 222 146 214 C154 210 154 198 144 194" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 186 C214 206 194 222 174 214 C166 210 166 198 176 194" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'thinking':
      return `
        <path d="M112 186 C94 204 94 230 108 238 C118 242 128 228 126 212" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M206 186 C222 174 216 154 196 156 C182 158 178 168 188 176" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'surprised':
      return `
        <path d="M112 184 C90 172 90 148 106 144 C118 142 124 156 118 168" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 184 C230 172 230 148 214 144 C202 142 196 156 202 168" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'gentle_help':
      return `
        <path d="M112 186 C96 204 98 228 112 234 C122 236 128 224 126 210" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M206 186 C226 190 242 188 244 176 C246 164 230 164 212 172" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'celebrate_dance':
      return `
        <path d="M110 184 C80 182 64 164 74 148 C82 138 100 146 110 162" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 184 C234 164 248 136 238 122 C228 112 214 124 208 144" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'sleepy_yawn':
      return `
        <path d="M112 186 C94 204 96 228 110 234 C120 238 128 224 124 210" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M204 186 C214 166 196 146 178 150 C168 152 166 164 178 170" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    default:
      return '';
  }
}

/**
 * Kendine özgü defs ID'leriyle tam Bobo SVG çıktısı üretir.
 * @param {{ pose?: string, accessory?: string, uid?: string, className?: string }} opts
 */
function renderBoboSvg({
  pose = 'idle_wave',
  accessory = 'yellow_scarf',
  uid = `bobo_${Math.random().toString(36).slice(2, 8)}`,
  className = '',
} = {}) {
  const isSleeping = pose === 'sleeping_blanket';
  const bodyLift = pose === 'happy_jump' ? 'translate(0 -14)' : pose === 'celebrate_dance' ? 'rotate(-3 160 190)' : '';
  const headTilt =
    pose === 'curious_peek'
      ? 'rotate(7 160 128)'
      : pose === 'thinking'
        ? 'rotate(-5 160 128)'
        : pose === 'gentle_help'
          ? 'rotate(4 160 128)'
          : '';

  const legsMarkup = isSleeping
    ? ''
    : pose === 'celebrate_dance'
      ? `
        <ellipse cx="130" cy="264" rx="22" ry="18" transform="rotate(-14 130 264)" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="196" cy="256" rx="22" ry="18" transform="rotate(18 196 256)" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="130" cy="265" rx="11" ry="8" transform="rotate(-14 130 265)" fill="url(#${uid}_cream)"/>
        <ellipse cx="196" cy="257" rx="11" ry="8" transform="rotate(18 196 257)" fill="url(#${uid}_cream)"/>
      `
      : `
        <ellipse cx="132" cy="264" rx="23" ry="17" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="188" cy="264" rx="23" ry="17" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="132" cy="265" rx="11" ry="8" fill="url(#${uid}_cream)"/>
        <ellipse cx="188" cy="265" rx="11" ry="8" fill="url(#${uid}_cream)"/>
      `;

  const blanketMarkup = isSleeping
    ? `
      <!-- Yastık -->
      <rect x="64" y="102" width="192" height="82" rx="30" fill="#FFF9EE" stroke="${INK}" stroke-width="3.6"/>
      <path d="M84 118 Q160 110 236 118" fill="none" stroke="#E8DAC2" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Yıldızlı Yorgan -->
      <path d="M56 196 C106 174 214 174 264 196 C272 228 268 262 254 276 L66 276 C52 262 48 228 56 196 Z"
            fill="url(#${uid}_quilt)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M62 204 C112 184 208 184 258 204" fill="none" stroke="#FFF9EE" stroke-width="9" stroke-linecap="round" opacity="0.88"/>
      <path d="M112 226 L114 232 L120 233 L115 237 L117 243 L112 239 L107 243 L109 237 L104 233 L110 232 Z" fill="#FFE07D"/>
      <path d="M162 242 L164 248 L170 249 L165 253 L167 259 L162 255 L157 259 L159 253 L154 249 L160 248 Z" fill="#FFE07D"/>
      <path d="M212 224 L214 230 L220 231 L215 235 L217 241 L212 237 L207 241 L209 235 L204 231 L210 230 Z" fill="#FFE07D"/>
      <!-- Yorganın üstünde uyuyan pati -->
      <ellipse cx="122" cy="196" rx="18" ry="13" transform="rotate(-12 122 196)" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="198" cy="196" rx="18" ry="13" transform="rotate(12 198 196)" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.4"/>
    `
    : '';

  const bodyMarkup = isSleeping
    ? ''
    : `
      ${renderAccessoryBack(accessory, uid)}
      ${legsMarkup}
      <!-- Organik yumuşak gövde -->
      <path d="M114 176 C96 202 98 258 160 260 C222 258 224 202 206 176 C192 164 128 164 114 176 Z"
            fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Krem karın lekesi -->
      <path d="M128 198 C122 228 134 248 160 248 C186 248 198 228 192 198 C184 186 136 186 128 198 Z"
            fill="url(#${uid}_cream)"/>
      ${renderArms(pose, uid)}
    `;

  const headMarkup = `
    <g transform="${headTilt}">
      <!-- Kulaklar -->
      <circle cx="106" cy="84" r="24" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="106" cy="84" r="13" fill="url(#${uid}_earIn)"/>
      <circle cx="214" cy="84" r="24" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="214" cy="84" r="13" fill="url(#${uid}_earIn)"/>

      <!-- Organik yuvarlak baş -->
      <path d="M160 66 C114 66 90 96 92 132 C94 166 120 184 160 184 C200 184 226 166 228 132 C230 96 206 66 160 66 Z"
            fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Baş üstü yumuşak tüy detayı -->
      <path d="M154 67 C157 59 164 59 166 67" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Krem burun bölgesi -->
      <ellipse cx="160" cy="146" rx="28" ry="22" fill="url(#${uid}_cream)"/>

      <!-- Sıcak pembe yanaklar -->
      <circle cx="114" cy="142" r="14" fill="url(#${uid}_cheek)"/>
      <circle cx="206" cy="142" r="14" fill="url(#${uid}_cheek)"/>

      <!-- İfadeli gözler -->
      ${renderEyesAndBrows(pose)}

      <!-- Yumuşak yuvarlak burun -->
      <path d="M151 135 C151 129 169 129 169 135 C169 141 163 144 160 144 C157 144 151 141 151 135 Z"
            fill="${INK}"/>
      <ellipse cx="157" cy="134" rx="3" ry="1.6" fill="#FFFFFF" opacity="0.55"/>

      <!-- Ağız ifadesi -->
      ${renderMouth(pose)}

      <!-- Giydirilebilir Aksesuar Yuvası (baş/göz/boyun) -->
      <g id="bobo-accessory-slot">
        ${accessory !== 'yellow_scarf' && accessory !== 'hero_cape' ? renderAccessoryFront(accessory, uid) : ''}
      </g>
    </g>
  `;

  // Boyun aksesuarları (sarı fular / pelerin tokası) baş ve gövde birleşiminde durur
  const neckAccessory =
    !isSleeping && (accessory === 'yellow_scarf' || accessory === 'hero_cape')
      ? `<g id="bobo-neck-accessory-slot">${renderAccessoryFront(accessory, uid)}</g>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" class="${className}" role="img" aria-label="Bobo">${buildBoboDefs(uid)}
    <ellipse cx="160" cy="284" rx="${pose === 'happy_jump' ? 54 : 74}" ry="14" fill="url(#${uid}_shadow)"/>
    <g transform="${bodyLift}">
      ${isSleeping ? blanketMarkup.split('<!-- Yıldızlı Yorgan -->')[0] : ''}
      ${bodyMarkup}
      ${headMarkup}
      ${neckAccessory}
      ${isSleeping ? '<!-- Yıldızlı Yorgan -->' + blanketMarkup.split('<!-- Yıldızlı Yorgan -->')[1] : ''}
      ${renderPoseExtras(pose, uid)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_BOBO_CHARACTER = {
    BOBO_POSES,
    BOBO_ACCESSORIES,
    renderBoboSvg,
  };
}

})();

// ---- paket-1-sanat-harita/town-map-config.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 1: Bobo'nun Yaşayan Kasabası Yapılandırması
 * Dosya: src/assets-pack/paket-1-sanat-harita/town-map-config.js
 *
 * town-map.svg (viewBox 1600x720) için:
 * - 5 ana durak (tıklanabilir ekran bağlantıları + yaşa göre görünürlük)
 * - sir.js gizli sürprizleri için 6 saklanma noktası
 * - Magic Loop (paintedCreations) bahçe gezinme koordinat slotları
 */

const TOWN_MAP_VIEWBOX = Object.freeze({
  width: 1600,
  height: 720,
  recommendedMinScrollWidthPx: 1120,
});

const TOWN_LANDMARKS = Object.freeze([
  {
    id: 'atelier',
    svgId: 'landmark-atelier',
    trName: 'Boya Atölyesi',
    enName: 'Paint Atelier',
    targetScreen: 'atelier',
    linkedModules: ['color', 'draw', 'photo', 'mix', 'lines', 'boya-arac.js'],
    x: 205,
    y: 425,
    xPct: 12.8,
    yPct: 59.0,
    boboPose: 'proud_clap',
    boboLineTr: 'Fırçalar hazır! Bugün hangi rengi boyayalım?',
    boboLineEn: 'Brushes ready! What shall we paint today?',
    minAge: 3,
  },
  {
    id: 'treehouse',
    svgId: 'landmark-treehouse',
    trName: 'Masal Ağaç Evi',
    enName: 'Storybook Treehouse',
    targetScreen: 'tales',
    linkedModules: ['tales', 'tale', 'mystory', 'dstory'],
    x: 520,
    y: 300,
    xPct: 32.5,
    yPct: 41.7,
    boboPose: 'curious_peek',
    boboLineTr: 'Fenerler yandı! Yeni bir masal dinleyelim mi?',
    boboLineEn: 'Lanterns are glowing! Let us open a story!',
    minAge: 3,
  },
  {
    id: 'garden',
    svgId: 'landmark-garden',
    trName: 'İyilik Bahçesi',
    enName: 'Kindness Garden',
    targetScreen: 'values',
    linkedModules: ['values', 'feel', 'calm', 'agac.js', 'canlan.js'],
    x: 855,
    y: 410,
    xPct: 53.4,
    yPct: 56.9,
    boboPose: 'celebrate_dance',
    boboLineTr: 'İyilik ağacımız ve boyadığın dostlar seni bekliyor!',
    boboLineEn: 'Our Kindness Tree and painted friends are waiting!',
    minAge: 3,
  },
  {
    id: 'playground',
    svgId: 'landmark-playground',
    trName: 'Oyun Meydanı',
    enName: 'Sunny Playground',
    targetScreen: 'games',
    linkedModules: ['games', 'listen', 'move', 'path', 'hunt'],
    x: 1185,
    y: 390,
    xPct: 74.1,
    yPct: 54.2,
    boboPose: 'happy_jump',
    boboLineTr: 'Zıpla ve oyna! İngilizce kelime oyunları burada!',
    boboLineEn: 'Jump and play! English word games are here!',
    minAge: 3,
  },
  {
    id: 'museum',
    svgId: 'landmark-museum',
    trName: 'Sanat Müzesi',
    enName: 'Art Museum',
    targetScreen: 'album',
    linkedModules: ['album', 'voice', 'ozet.js'],
    x: 1444,
    y: 445,
    xPct: 90.2,
    yPct: 61.8,
    boboPose: 'proud_clap',
    boboLineTr: 'Kendi çizdiğin harika resimler duvarlarda asılı!',
    boboLineEn: 'Your wonderful artworks are hanging on the wall!',
    minAge: 3,
  },
]);

/**
 * sir.js gizli sürpriz modülü için 6 harita saklanma noktası.
 */
const TOWN_SECRET_SPOTS = Object.freeze([
  {
    id: 'secret-cloud',
    svgId: 'secret-cloud',
    trPlace: 'Pofuduk Bulut',
    enPlace: 'Fluffy Cloud',
    x: 830,
    y: 126,
    xPct: 51.9,
    yPct: 17.5,
    surpriseId: 'rain_rainbow',
    trReveal: 'Bulut gıdıklandı! Minik yağmur damlaları yağdı!',
    enReveal: 'Tickly cloud! Little raindrops are falling!',
    sirPool: ['butterfly', 'bird', 'rainbow'],
  },
  {
    id: 'secret-mailbox',
    svgId: 'secret-mailbox',
    trPlace: 'Mercan Posta Kutusu',
    enPlace: 'Coral Mailbox',
    x: 346,
    y: 472,
    xPct: 21.6,
    yPct: 65.6,
    surpriseId: 'letter_word',
    trReveal: 'Tık tık! Posta kutusundan günün gizli İngilizce kelimesi çıktı!',
    enReveal: 'Knock, knock! A secret English word letter arrived!',
    sirPool: ['letter', 'star', 'heart'],
  },
  {
    id: 'secret-hollow',
    svgId: 'secret-hollow',
    trPlace: 'Ağaç Kovuğu',
    enPlace: 'Tree Hollow',
    x: 520,
    y: 348,
    xPct: 32.5,
    yPct: 48.3,
    surpriseId: 'sleepy_owl',
    trReveal: 'Hu-huu! Minik baykuş kovuktan göz kırptı!',
    enReveal: 'Hoo-hoo! Little owl says hello!',
    sirPool: ['owl', 'squirrel'],
  },
  {
    id: 'secret-bush',
    svgId: 'secret-bush',
    trPlace: 'Çiçekli Çalı',
    enPlace: 'Flowery Bush',
    x: 720,
    y: 506,
    xPct: 45.0,
    yPct: 70.3,
    surpriseId: 'ladybug',
    trReveal: 'Pır! Benekli uğur böceği çalıdan çıktı!',
    enReveal: 'Look! A little red ladybug!',
    sirPool: ['ladybug', 'snail', 'hedgehog'],
  },
  {
    id: 'secret-bridge',
    svgId: 'secret-bridge',
    trPlace: 'Gölet Köprüsü Altı',
    enPlace: 'Under the Bridge',
    x: 908,
    y: 536,
    xPct: 56.8,
    yPct: 74.4,
    surpriseId: 'pond_frog',
    trReveal: 'Vrak vrak! Köprünün altından yeşil kurbağa zıpladı!',
    enReveal: 'Ribbit! A happy green frog jumped out!',
    sirPool: ['frog', 'duck', 'fish'],
  },
  {
    id: 'secret-easel',
    svgId: 'secret-easel',
    trPlace: 'Müze Şövalesi',
    enPlace: 'Museum Easel',
    x: 1344,
    y: 510,
    xPct: 84.0,
    yPct: 70.8,
    surpriseId: 'magic_sparkle',
    trReveal: 'Sihirli fırça dokundu! Tuvalde yeni yıldızlar parladı!',
    enReveal: 'Magic brush! Sparkling stars on the canvas!',
    sirPool: ['star', 'sparkle', 'flower'],
  },
]);

/**
 * Magic Loop (`paintedCreations`) için İyilik Bahçesi & çayır gezinme koordinat slotları.
 * Boyanan nesnenin `motion` değerine göre (hop / fly / swim) otomatik slot seçilir.
 */
const GARDEN_CREATURE_SLOTS = Object.freeze([
  { id: 'slot_meadow_1', x: 705, y: 590, scale: 0.72, zone: 'meadow', allowedMotions: ['hop', 'drive', 'grow'] },
  { id: 'slot_meadow_2', x: 1005, y: 525, scale: 0.68, zone: 'meadow', allowedMotions: ['hop', 'drive', 'grow'] },
  { id: 'slot_meadow_3', x: 605, y: 575, scale: 0.70, zone: 'meadow', allowedMotions: ['hop', 'grow'] },
  { id: 'slot_pond_1', x: 825, y: 552, scale: 0.62, zone: 'pond', allowedMotions: ['swim', 'sail'] },
  { id: 'slot_pond_2', x: 902, y: 576, scale: 0.58, zone: 'pond', allowedMotions: ['swim', 'sail'] },
  { id: 'slot_sky_1', x: 765, y: 245, scale: 0.64, zone: 'sky', allowedMotions: ['fly', 'shine'] },
  { id: 'slot_sky_2', x: 965, y: 255, scale: 0.60, zone: 'sky', allowedMotions: ['fly', 'shine'] },
  { id: 'slot_sky_3', x: 645, y: 218, scale: 0.58, zone: 'sky', allowedMotions: ['fly', 'shine'] },
]);

/**
 * yas-uyum.js yaş bandı kuralları:
 * 3–4 yaşta okuma gerektirmeyen büyük görsel dokunma ve sesli yönlendirme;
 * 5–7 yaşta kısa çift dilli tabela etiketleri.
 */
const TOWN_AGE_RULES = Object.freeze({
  mini: {
    ages: [3, 4],
    showTextLabels: false,
    autoSpeakOnTap: true,
    minHitAreaPx: 64,
    initialScrollLandmarkId: 'atelier',
  },
  big: {
    ages: [5, 6, 7],
    showTextLabels: true,
    showEnglishSubtitle: true,
    autoSpeakOnTap: true,
    minHitAreaPx: 56,
    initialScrollLandmarkId: 'garden',
  },
});

/**
 * Bir `paintedCreations` dizisini hareket tipine göre uygun bahçe slotlarına eşler.
 */
function assignCreaturesToSlots(paintedCreations = []) {
  const used = new Set();
  const placed = [];

  for (const creation of paintedCreations) {
    const motion = creation.motion || 'hop';
    const match =
      GARDEN_CREATURE_SLOTS.find((s) => !used.has(s.id) && s.allowedMotions.includes(motion)) ||
      GARDEN_CREATURE_SLOTS.find((s) => !used.has(s.id));
    if (!match) break;
    used.add(match.id);
    placed.push({ creation, slot: match });
  }
  return placed;
}

if (typeof window !== 'undefined') {
  window.BDS_TOWN_MAP_CONFIG = {
    TOWN_MAP_VIEWBOX,
    TOWN_LANDMARKS,
    TOWN_SECRET_SPOTS,
    GARDEN_CREATURE_SLOTS,
    TOWN_AGE_RULES,
    assignCreaturesToSlots,
  };
}

})();

// ---- paket-2-magic-loop/brush-textures.js ----
(function(){'use strict';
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

const STORYBOOK_OUTLINE = '#3D322C';

const BRUSH_TEXTURES = Object.freeze([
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

const RAINBOW_STOPS = Object.freeze([
  { offset: '0%', color: '#F07468' },
  { offset: '25%', color: '#F8C957' },
  { offset: '52%', color: '#7FB685' },
  { offset: '77%', color: '#68B5E8' },
  { offset: '100%', color: '#A68CE0' },
]);

function sanitizeHex(hex) {
  return /^#[0-9a-fA-F]{3,8}$/.test(String(hex || '')) ? hex : '#F07468';
}

function brushFillId(brushId, colorHex, prefix = 'bds_tex') {
  const safeColor = sanitizeHex(colorHex).replace('#', '').toLowerCase();
  return `${prefix}_${brushId}_${safeColor}`;
}

/**
 * Tek bir (colorHex, prefix) kombinasyonu için 5 dokunun SVG <pattern>,
 * <linearGradient> ve <filter> tanımlarını döndürür.
 */
function buildBrushDefsSvg(colorHex = '#F07468', prefix = 'bds_tex') {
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
function buildBrushFiltersSvg(prefix = 'bds_tex') {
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
function resolveRegionFill(brushId, colorHex, prefix = 'bds_tex') {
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
function applyTextureToSvgRegion(svgEl, regionEl, brushId, colorHex, prefix = 'bds_tex') {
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
function createCanvasBrushPattern(ctx, brushId, colorHex = '#F07468') {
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

})();

// ---- paket-2-magic-loop/coloring-templates.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 2: Resimli Kitap Kalitesinde 15 Boyama Şablonu
 * Dosya: src/assets-pack/paket-2-magic-loop/coloring-templates.js
 *
 * - 3 kategoride 15 özgün şablon, tamamı viewBox="0 0 400 400"
 * - Sıcak resimli kitap konturu (#3D322C), yuvarlak uçlar, organik bezier eğrileri
 * - Her boyanabilir <path> ögesinde:
 *     data-region-id, data-label-en, data-label-tr, data-complexity="basic|detail"
 *   (yas-uyum.js 3-4 yaş profilinde "detail" alanları ebeveyn temel bölgeye bağlayabilir)
 * - Her şablonda canlan.js için animType, pivotX, pivotY ve masallar için storyRole bulunur.
 */

const { buildBrushDefsSvg, resolveRegionFill }=window.BDS_BRUSH_TEXTURES;

const TEMPLATE_STROKE = '#3D322C';

const TEMPLATE_CATEGORIES = Object.freeze([
  { id: 'friends', trName: 'Canlı Dostlar', enName: 'Living Friends', count: 6 },
  { id: 'vehicles', trName: 'Araçlar ve Keşif', enName: 'Vehicles & Discovery', count: 5 },
  { id: 'nature', trName: 'Doğa ve Sihirli Yapılar', enName: 'Nature & Magic', count: 4 },
]);

/**
 * 15 özgün resimli kitap şablonu.
 * Not: `mergeInto` alanı 3-4 yaş (yas-uyum.js) sadeleştirme modunda bir detail bölgesinin
 * hangi temel (basic) bölgeyle aynı rengi paylaşacağını belirler.
 */
const COLORING_TEMPLATES = Object.freeze([
  // ==================== 1. CANLI DOSTLAR (6) ====================
  {
    id: 'cat',
    category: 'friends',
    wordEn: 'cat',
    wordTr: 'kedi',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 325,
    storyRole: 'companion',
    regions: [
      { id: 'cat_tail', labelEn: 'tail', labelTr: 'kuyruk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M266 296 C322 294 344 236 318 206 C304 192 288 204 296 220 C308 242 296 268 260 272 Z' },
      { id: 'cat_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M134 224 C118 286 138 334 200 334 C262 334 282 286 266 224 C248 206 152 206 134 224 Z' },
      { id: 'cat_belly', labelEn: 'belly patch', labelTr: 'karın', complexity: 'detail', mergeInto: 'cat_body', defaultFill: '#FFF9EE', d: 'M162 252 C154 294 170 322 200 322 C230 322 246 294 238 252 C226 238 174 238 162 252 Z' },
      { id: 'cat_ear_l', labelEn: 'left ear', labelTr: 'sol kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M122 142 C110 104 114 78 128 74 C146 72 162 94 170 116 Z' },
      { id: 'cat_ear_r', labelEn: 'right ear', labelTr: 'sağ kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M278 142 C290 104 286 78 272 74 C254 72 238 94 230 116 Z' },
      { id: 'cat_head', labelEn: 'head', labelTr: 'baş', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 108 C144 108 114 142 118 184 C122 218 156 234 200 234 C244 234 278 218 282 184 C286 142 256 108 200 108 Z' },
      { id: 'cat_collar', labelEn: 'collar', labelTr: 'tasma', complexity: 'detail', mergeInto: 'cat_body', defaultFill: '#FFF9EE', d: 'M148 224 C178 242 222 242 252 224 L246 244 C218 260 182 260 154 244 Z' },
      { id: 'cat_bell', labelEn: 'bell', labelTr: 'çıngırak', complexity: 'detail', mergeInto: 'cat_collar', defaultFill: '#FFF9EE', d: 'M200 248 C188 248 184 268 200 272 C216 268 212 248 200 248 Z' },
    ],
    detailsSvg: `
      <ellipse cx="172" cy="172" rx="9" ry="11" fill="#3D322C"/><ellipse cx="228" cy="172" rx="9" ry="11" fill="#3D322C"/>
      <circle cx="175" cy="168" r="3.4" fill="#FFF"/><circle cx="231" cy="168" r="3.4" fill="#FFF"/>
      <ellipse cx="146" cy="190" rx="11" ry="7" fill="#F07468" opacity="0.35"/><ellipse cx="254" cy="190" rx="11" ry="7" fill="#F07468" opacity="0.35"/>
      <path d="M192 186 C196 182 204 182 208 186 C206 193 202 196 200 196 C198 196 194 193 192 186 Z" fill="#E77AA4" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M200 196 C196 206 184 208 178 202 M200 196 C204 206 216 208 222 202" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M98 178 C114 180 126 182 138 184 M96 194 C112 194 126 193 138 192 M302 178 C286 180 274 182 262 184 M304 194 C288 194 274 193 262 192" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'elephant',
    category: 'friends',
    wordEn: 'elephant',
    wordTr: 'fil',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 335,
    storyRole: 'hero',
    regions: [
      { id: 'ele_ear_l', labelEn: 'left ear', labelTr: 'sol kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M122 134 C60 112 44 202 86 238 C112 256 138 230 136 182 Z' },
      { id: 'ele_ear_r', labelEn: 'right ear', labelTr: 'sağ kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M278 134 C340 112 356 202 314 238 C288 256 262 230 264 182 Z' },
      { id: 'ele_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M128 214 C112 288 134 340 200 340 C266 340 288 288 272 214 Z' },
      { id: 'ele_head', labelEn: 'head and trunk', labelTr: 'baş ve hortum', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 104 C144 104 120 144 126 190 C130 222 158 236 184 236 C182 272 204 298 232 288 C246 282 244 260 228 260 C216 260 212 248 216 236 C244 234 270 218 274 190 C280 144 256 104 200 104 Z' },
      { id: 'ele_hat', labelEn: 'party hat', labelTr: 'şapka', complexity: 'detail', mergeInto: 'ele_head', defaultFill: '#FFF9EE', d: 'M162 110 C176 74 188 56 200 48 C212 56 224 74 238 110 C214 102 186 102 162 110 Z' },
      { id: 'ele_blanket', labelEn: 'belly heart', labelTr: 'kalp desen', complexity: 'detail', mergeInto: 'ele_body', defaultFill: '#FFF9EE', d: 'M200 308 C178 292 168 274 180 264 C190 256 198 264 200 270 C202 264 210 256 220 264 C232 274 222 292 200 308 Z' },
    ],
    detailsSvg: `
      <ellipse cx="172" cy="174" rx="8.5" ry="10.5" fill="#3D322C"/><ellipse cx="228" cy="174" rx="8.5" ry="10.5" fill="#3D322C"/>
      <circle cx="175" cy="170" r="3.2" fill="#FFF"/><circle cx="231" cy="170" r="3.2" fill="#FFF"/>
      <ellipse cx="152" cy="196" rx="11" ry="7" fill="#F07468" opacity="0.35"/><ellipse cx="248" cy="196" rx="11" ry="7" fill="#F07468" opacity="0.35"/>
      <path d="M192 252 Q204 254 212 248 M198 268 Q210 270 218 264" fill="none" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
      <circle cx="200" cy="44" r="9" fill="#F8C957" stroke="#3D322C" stroke-width="3.2"/>
    `,
  },
  {
    id: 'butterfly',
    category: 'friends',
    wordEn: 'butterfly',
    wordTr: 'kelebek',
    viewBox: '0 0 400 400',
    animType: 'fly',
    pivotX: 200,
    pivotY: 200,
    storyRole: 'companion',
    regions: [
      { id: 'bf_wing_tl', labelEn: 'top left wing', labelTr: 'üst sol kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M190 174 C146 82 54 88 64 176 C70 222 134 220 186 200 Z' },
      { id: 'bf_wing_tr', labelEn: 'top right wing', labelTr: 'üst sağ kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M210 174 C254 82 346 88 336 176 C330 222 266 220 214 200 Z' },
      { id: 'bf_wing_bl', labelEn: 'bottom left wing', labelTr: 'alt sol kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M186 206 C122 214 86 278 124 308 C156 332 186 290 192 238 Z' },
      { id: 'bf_wing_br', labelEn: 'bottom right wing', labelTr: 'alt sağ kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M214 206 C278 214 314 278 276 308 C244 332 214 290 208 238 Z' },
      { id: 'bf_spot_l', labelEn: 'left wing spot', labelTr: 'sol kanat beneği', complexity: 'detail', mergeInto: 'bf_wing_tl', defaultFill: '#FFF9EE', d: 'M122 138 C100 138 96 172 118 178 C140 184 146 142 122 138 Z' },
      { id: 'bf_spot_r', labelEn: 'right wing spot', labelTr: 'sağ kanat beneği', complexity: 'detail', mergeInto: 'bf_wing_tr', defaultFill: '#FFF9EE', d: 'M278 138 C300 138 304 172 282 178 C260 184 254 142 278 138 Z' },
      { id: 'bf_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 116 C214 116 216 158 214 218 C212 276 208 308 200 308 C192 308 188 276 186 218 C184 158 186 116 200 116 Z' },
    ],
    detailsSvg: `
      <path d="M192 122 C178 88 158 76 146 84 M208 122 C222 88 242 76 254 84" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
      <circle cx="146" cy="84" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="3"/><circle cx="254" cy="84" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="3"/>
      <circle cx="194" cy="140" r="3.6" fill="#3D322C"/><circle cx="206" cy="140" r="3.6" fill="#3D322C"/>
      <path d="M194 152 Q200 158 206 152" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'turtle',
    category: 'friends',
    wordEn: 'turtle',
    wordTr: 'kaplumbağa',
    viewBox: '0 0 400 400',
    animType: 'swim',
    pivotX: 200,
    pivotY: 265,
    storyRole: 'companion',
    regions: [
      { id: 'tur_legs', labelEn: 'flippers', labelTr: 'ayaklar', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M110 264 C94 298 112 318 140 314 C156 312 162 290 156 268 Z M234 268 C228 290 234 312 250 314 C278 318 296 298 280 264 Z' },
      { id: 'tur_head', labelEn: 'head', labelTr: 'baş', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M272 216 C298 184 344 186 350 222 C354 252 324 268 286 262 Z' },
      { id: 'tur_shell', labelEn: 'shell', labelTr: 'kabuk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M78 262 C82 162 146 128 200 128 C256 128 308 168 302 262 C256 276 124 276 78 262 Z' },
      { id: 'tur_patch_c', labelEn: 'center shell patch', labelTr: 'orta kabuk deseni', complexity: 'detail', mergeInto: 'tur_shell', defaultFill: '#FFF9EE', d: 'M164 176 C182 160 218 160 236 176 C244 202 238 228 220 238 C196 244 174 238 162 224 C154 208 156 190 164 176 Z' },
      { id: 'tur_rim', labelEn: 'shell rim', labelTr: 'kabuk kenarı', complexity: 'detail', mergeInto: 'tur_shell', defaultFill: '#FFF9EE', d: 'M74 252 C132 264 252 264 306 252 C308 268 294 278 272 280 C216 286 154 286 106 280 C84 278 72 268 74 252 Z' },
    ],
    detailsSvg: `
      <ellipse cx="322" cy="216" rx="7" ry="8.5" fill="#3D322C"/><circle cx="324" cy="213" r="2.6" fill="#FFF"/>
      <ellipse cx="318" cy="234" rx="8" ry="5" fill="#F07468" opacity="0.38"/>
      <path d="M312 242 Q328 250 340 240" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M84 252 C64 250 56 262 68 268" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'bird',
    category: 'friends',
    wordEn: 'bird',
    wordTr: 'kuş',
    viewBox: '0 0 400 400',
    animType: 'fly',
    pivotX: 200,
    pivotY: 220,
    storyRole: 'companion',
    regions: [
      { id: 'bird_tail', labelEn: 'tail feathers', labelTr: 'kuyruk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M122 224 C84 214 58 232 62 254 C74 268 98 268 128 256 Z' },
      { id: 'bird_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M120 222 C116 142 178 108 238 118 C286 126 308 172 296 226 C284 276 230 296 176 290 C138 286 122 260 120 222 Z' },
      { id: 'bird_wing', labelEn: 'wing', labelTr: 'kanat', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M158 196 C194 176 244 188 248 224 C250 254 206 268 164 254 C146 248 144 208 158 196 Z' },
      { id: 'bird_crest', labelEn: 'crest', labelTr: 'tepe tüyü', complexity: 'detail', mergeInto: 'bird_body', defaultFill: '#FFF9EE', d: 'M198 118 C192 88 214 78 224 94 C236 80 252 94 240 118 Z' },
      { id: 'bird_beak', labelEn: 'beak', labelTr: 'gaga', complexity: 'detail', mergeInto: 'bird_wing', defaultFill: '#FFF9EE', d: 'M294 174 C318 174 338 184 342 194 C332 206 312 208 292 202 Z' },
    ],
    detailsSvg: `
      <ellipse cx="262" cy="170" rx="8" ry="9.5" fill="#3D322C"/><circle cx="265" cy="166" r="3" fill="#FFF"/>
      <ellipse cx="250" cy="190" rx="10" ry="6.5" fill="#F07468" opacity="0.38"/>
      <path d="M188 290 L182 328 M182 328 L168 334 M182 328 L194 334 M228 288 L234 328 M234 328 L220 334 M234 328 L248 334" fill="none" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'fox',
    category: 'friends',
    wordEn: 'fox',
    wordTr: 'tilki',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 325,
    storyRole: 'hero',
    regions: [
      { id: 'fox_tail', labelEn: 'fluffy tail', labelTr: 'kabarık kuyruk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M252 292 C318 302 356 246 336 196 C322 172 288 188 278 226 C272 252 260 272 246 278 Z' },
      { id: 'fox_tail_tip', labelEn: 'tail tip', labelTr: 'kuyruk ucu', complexity: 'detail', mergeInto: 'fox_tail', defaultFill: '#FFF9EE', d: 'M316 184 C334 184 346 202 340 226 C322 224 306 214 298 198 C302 188 308 184 316 184 Z' },
      { id: 'fox_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M136 226 C122 284 142 332 200 332 C258 332 278 284 264 226 Z' },
      { id: 'fox_ear_l', labelEn: 'left ear', labelTr: 'sol kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M116 140 C102 96 108 66 126 64 C146 64 166 90 174 116 Z' },
      { id: 'fox_ear_r', labelEn: 'right ear', labelTr: 'sağ kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M284 140 C298 96 292 66 274 64 C254 64 234 90 226 116 Z' },
      { id: 'fox_head', labelEn: 'head', labelTr: 'baş', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 106 C140 106 106 146 114 184 C122 214 166 238 200 238 C234 238 278 214 286 184 C294 146 260 106 200 106 Z' },
      { id: 'fox_cheeks', labelEn: 'cheeks', labelTr: 'yanaklar', complexity: 'detail', mergeInto: 'fox_head', defaultFill: '#FFF9EE', d: 'M116 182 C146 176 174 196 200 236 C162 236 122 214 116 182 Z M284 182 C254 176 226 196 200 236 C238 236 278 214 284 182 Z' },
    ],
    detailsSvg: `
      <ellipse cx="168" cy="172" rx="8" ry="10" fill="#3D322C"/><ellipse cx="232" cy="172" rx="8" ry="10" fill="#3D322C"/>
      <circle cx="171" cy="168" r="3" fill="#FFF"/><circle cx="235" cy="168" r="3" fill="#FFF"/>
      <ellipse cx="200" cy="212" rx="9" ry="7" fill="#3D322C"/>
      <path d="M188 224 Q200 232 212 224" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },

  // ==================== 2. ARAÇLAR & KEŞİF (5) ====================
  {
    id: 'rocket',
    category: 'vehicles',
    wordEn: 'rocket',
    wordTr: 'roket',
    viewBox: '0 0 400 400',
    animType: 'fly',
    pivotX: 200,
    pivotY: 205,
    storyRole: 'vehicle',
    regions: [
      { id: 'rkt_fin_l', labelEn: 'left fin', labelTr: 'sol kanatçık', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M144 236 C104 256 92 292 104 316 C122 308 142 294 154 282 Z' },
      { id: 'rkt_fin_r', labelEn: 'right fin', labelTr: 'sağ kanatçık', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M256 236 C296 256 308 292 296 316 C278 308 258 294 246 282 Z' },
      { id: 'rkt_body', labelEn: 'rocket body', labelTr: 'roket gövdesi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 54 C154 98 140 176 146 284 L254 284 C260 176 246 98 200 54 Z' },
      { id: 'rkt_nose', labelEn: 'nose cone', labelTr: 'burun', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 54 C178 76 164 102 156 128 C184 120 216 120 244 128 C236 102 222 76 200 54 Z' },
      { id: 'rkt_window', labelEn: 'window', labelTr: 'pencere', complexity: 'detail', mergeInto: 'rkt_body', defaultFill: '#FFF9EE', d: 'M200 154 C176 154 166 172 166 188 C166 208 180 222 200 222 C220 222 234 208 234 188 C234 172 224 154 200 154 Z' },
      { id: 'rkt_flame', labelEn: 'flame', labelTr: 'alev', complexity: 'detail', mergeInto: 'rkt_nose', defaultFill: '#FFF9EE', d: 'M168 284 C160 322 182 350 200 364 C218 350 240 322 232 284 Z' },
    ],
    detailsSvg: `
      <circle cx="200" cy="188" r="22" fill="none" stroke="#3D322C" stroke-width="3.2" opacity="0.5"/>
      <path d="M188 182 C192 174 202 172 210 176" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
      <path d="M90 116 L94 126 L104 128 L95 134 L97 144 L90 138 L83 144 L85 134 L76 128 L86 126 Z" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="312" cy="128" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
    `,
  },
  {
    id: 'boat',
    category: 'vehicles',
    wordEn: 'boat',
    wordTr: 'yelkenli tekne',
    viewBox: '0 0 400 400',
    animType: 'swim',
    pivotX: 200,
    pivotY: 285,
    storyRole: 'vehicle',
    regions: [
      { id: 'boat_sail_l', labelEn: 'big sail', labelTr: 'büyük yelken', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M198 76 C142 118 112 184 106 234 C142 226 174 226 198 232 Z' },
      { id: 'boat_sail_r', labelEn: 'small sail', labelTr: 'küçük yelken', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M210 104 C252 138 278 186 286 232 C258 226 232 226 210 232 Z' },
      { id: 'boat_flag', labelEn: 'flag', labelTr: 'bayrak', complexity: 'detail', mergeInto: 'boat_sail_r', defaultFill: '#FFF9EE', d: 'M200 62 C222 56 244 62 254 72 C240 82 220 84 200 82 Z' },
      { id: 'boat_hull', labelEn: 'boat hull', labelTr: 'tekne gövdesi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M72 248 C134 258 266 258 328 248 C316 296 284 324 200 324 C116 324 84 296 72 248 Z' },
      { id: 'boat_stripe', labelEn: 'stripe', labelTr: 'şerit', complexity: 'detail', mergeInto: 'boat_hull', defaultFill: '#FFF9EE', d: 'M82 276 C142 286 258 286 318 276 L312 294 C254 304 146 304 88 294 Z' },
    ],
    detailsSvg: `
      <path d="M204 60 L204 252" stroke="#3D322C" stroke-width="6" stroke-linecap="round"/>
      <circle cx="152" cy="272" r="8" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <circle cx="248" cy="272" r="8" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M62 336 Q96 322 130 336 T198 336 T266 336 T338 336" fill="none" stroke="#68B5E8" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'train',
    category: 'vehicles',
    wordEn: 'train',
    wordTr: 'tren',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 300,
    storyRole: 'vehicle',
    regions: [
      { id: 'trn_chimney', labelEn: 'chimney', labelTr: 'baca', complexity: 'detail', mergeInto: 'trn_boiler', defaultFill: '#FFF9EE', d: 'M252 130 L294 130 L286 184 L260 184 Z' },
      { id: 'trn_cabin', labelEn: 'cabin', labelTr: 'kabin', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M84 144 C84 134 176 134 176 144 L176 286 L84 286 Z' },
      { id: 'trn_roof', labelEn: 'roof', labelTr: 'çatı', complexity: 'detail', mergeInto: 'trn_cabin', defaultFill: '#FFF9EE', d: 'M70 146 C96 122 164 122 190 146 Z' },
      { id: 'trn_boiler', labelEn: 'engine', labelTr: 'lokomotif', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M176 184 L310 184 C326 184 334 202 334 234 L334 286 L176 286 Z' },
      { id: 'trn_wheels', labelEn: 'wheels', labelTr: 'tekerlekler', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M126 266 C100 266 94 316 126 322 C158 316 152 266 126 266 Z M224 274 C202 274 198 316 224 322 C250 316 246 274 224 274 Z M296 274 C274 274 270 316 296 322 C322 316 318 274 296 274 Z' },
    ],
    detailsSvg: `
      <rect x="104" y="166" width="52" height="46" rx="10" fill="#E6F5FF" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M278 118 C272 94 300 84 312 96 C326 84 352 94 344 114 C334 128 296 126 278 118 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <circle cx="126" cy="294" r="10" fill="#3D322C" opacity="0.25"/><circle cx="224" cy="298" r="8" fill="#3D322C" opacity="0.25"/><circle cx="296" cy="298" r="8" fill="#3D322C" opacity="0.25"/>
      <path d="M56 326 L348 326" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hot_air_balloon',
    category: 'vehicles',
    wordEn: 'hot air balloon',
    wordTr: 'sıcak hava balonu',
    viewBox: '0 0 400 400',
    animType: 'float',
    pivotX: 200,
    pivotY: 195,
    storyRole: 'vehicle',
    regions: [
      { id: 'hab_left', labelEn: 'left panel', labelTr: 'sol dilim', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M198 56 C126 56 88 114 96 176 C104 226 144 256 172 272 L182 272 C158 220 152 134 198 56 Z' },
      { id: 'hab_center', labelEn: 'center panel', labelTr: 'orta dilim', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 56 C154 134 160 220 182 272 L218 272 C240 220 246 134 200 56 Z' },
      { id: 'hab_right', labelEn: 'right panel', labelTr: 'sağ dilim', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M202 56 C248 134 242 220 218 272 L228 272 C256 256 296 226 304 176 C312 114 274 56 202 56 Z' },
      { id: 'hab_band', labelEn: 'ribbon band', labelTr: 'kuşak', complexity: 'detail', mergeInto: 'hab_center', defaultFill: '#FFF9EE', d: 'M98 168 C156 182 244 182 302 168 L298 194 C242 208 158 208 102 194 Z' },
      { id: 'hab_basket', labelEn: 'basket', labelTr: 'sepet', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M166 304 L234 304 L226 352 C210 356 190 356 174 352 Z' },
    ],
    detailsSvg: `
      <path d="M174 272 L176 304 M226 272 L224 304 M200 272 L200 304" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M170 320 L230 320 M172 336 L228 336" stroke="#3D322C" stroke-width="2.4" opacity="0.55"/>
    `,
  },
  {
    id: 'submarine',
    category: 'vehicles',
    wordEn: 'submarine',
    wordTr: 'denizaltı',
    viewBox: '0 0 400 400',
    animType: 'swim',
    pivotX: 200,
    pivotY: 235,
    storyRole: 'vehicle',
    regions: [
      { id: 'sub_tower', labelEn: 'tower', labelTr: 'kule', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M164 166 C164 134 226 134 226 166 L226 196 L164 196 Z' },
      { id: 'sub_hull', labelEn: 'hull', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M78 242 C78 194 140 182 214 182 C288 182 332 202 332 242 C332 284 282 302 212 302 C142 302 78 290 78 242 Z' },
      { id: 'sub_prop', labelEn: 'propeller', labelTr: 'pervane', complexity: 'detail', mergeInto: 'sub_tower', defaultFill: '#FFF9EE', d: 'M62 214 C48 214 48 242 66 242 C48 242 48 270 62 270 C74 268 78 254 78 242 C78 230 74 216 62 214 Z' },
      { id: 'sub_win_1', labelEn: 'front window', labelTr: 'ön pencere', complexity: 'detail', mergeInto: 'sub_hull', defaultFill: '#FFF9EE', d: 'M252 220 C234 220 230 258 252 262 C274 258 270 220 252 220 Z' },
      { id: 'sub_win_2', labelEn: 'middle window', labelTr: 'orta pencere', complexity: 'detail', mergeInto: 'sub_hull', defaultFill: '#FFF9EE', d: 'M190 220 C172 220 168 258 190 262 C212 258 208 220 190 220 Z' },
    ],
    detailsSvg: `
      <path d="M196 140 L196 104 C196 92 212 92 224 94" fill="none" stroke="#3D322C" stroke-width="7" stroke-linecap="round"/>
      <circle cx="114" cy="156" r="8" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="96" cy="128" r="12" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="132" cy="112" r="6" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.4"/>
    `,
  },

  // ==================== 3. DOĞA & SİHİRLİ YAPILAR (4) ====================
  {
    id: 'sunflower',
    category: 'nature',
    wordEn: 'sunflower',
    wordTr: 'ayçiçeği',
    viewBox: '0 0 400 400',
    animType: 'sway',
    pivotX: 200,
    pivotY: 355,
    storyRole: 'companion',
    regions: [
      { id: 'sf_stem', labelEn: 'stem and leaves', labelTr: 'gövde ve yapraklar', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M192 232 L208 232 L210 356 L190 356 Z M192 288 C144 268 118 286 126 310 C142 328 176 320 192 308 Z M208 278 C256 258 282 276 274 300 C258 318 224 310 208 298 Z' },
      { id: 'sf_petals_outer', labelEn: 'petals', labelTr: 'yaprak taçları', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 54 C216 54 226 86 222 108 C242 94 274 88 284 102 C292 116 274 142 256 154 C280 156 306 172 302 188 C298 204 270 210 248 206 C264 224 272 252 258 264 C244 274 218 258 204 242 C196 264 176 280 162 272 C148 264 152 234 162 214 C140 220 112 214 106 198 C100 182 122 162 144 156 C126 144 112 118 122 104 C132 90 164 96 182 110 C176 88 184 54 200 54 Z' },
      { id: 'sf_center', labelEn: 'flower face', labelTr: 'çiçek göbeği', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 118 C162 118 142 146 144 176 C146 208 170 228 200 228 C230 228 254 208 256 176 C258 146 238 118 200 118 Z' },
    ],
    detailsSvg: `
      <circle cx="182" cy="168" r="6.5" fill="#3D322C"/><circle cx="218" cy="168" r="6.5" fill="#3D322C"/>
      <circle cx="184" cy="165" r="2.2" fill="#FFF"/><circle cx="220" cy="165" r="2.2" fill="#FFF"/>
      <ellipse cx="166" cy="184" rx="9" ry="5.5" fill="#F07468" opacity="0.38"/><ellipse cx="234" cy="184" rx="9" ry="5.5" fill="#F07468" opacity="0.38"/>
      <path d="M186 190 Q200 202 214 190" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mushroom_house',
    category: 'nature',
    wordEn: 'mushroom house',
    wordTr: 'mantar ev',
    viewBox: '0 0 400 400',
    animType: 'sway',
    pivotX: 200,
    pivotY: 345,
    storyRole: 'hero',
    regions: [
      { id: 'mh_wall', labelEn: 'house wall', labelTr: 'ev duvarı', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M126 206 L274 206 C284 268 292 326 276 344 L124 344 C108 326 116 268 126 206 Z' },
      { id: 'mh_cap', labelEn: 'mushroom roof', labelTr: 'mantar çatı', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M62 212 C72 106 140 66 200 66 C260 66 328 106 338 212 C264 226 136 226 62 212 Z' },
      { id: 'mh_spots', labelEn: 'roof spots', labelTr: 'çatı benekleri', complexity: 'detail', mergeInto: 'mh_cap', defaultFill: '#FFF9EE', d: 'M132 134 C112 134 108 166 130 170 C152 174 154 134 132 134 Z M214 102 C194 102 192 134 214 138 C236 142 236 102 214 102 Z M276 148 C258 148 256 178 276 182 C296 184 296 148 276 148 Z' },
      { id: 'mh_door', labelEn: 'door', labelTr: 'kapı', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M172 344 L172 268 C172 246 228 246 228 268 L228 344 Z' },
      { id: 'mh_window', labelEn: 'round window', labelTr: 'pencere', complexity: 'detail', mergeInto: 'mh_door', defaultFill: '#FFF9EE', d: 'M246 248 C230 248 228 276 246 278 C264 276 262 248 246 248 Z' },
    ],
    detailsSvg: `
      <circle cx="214" cy="302" r="5" fill="#3D322C"/>
      <path d="M246 248 L246 278 M232 263 L260 263" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M90 344 C132 338 268 338 310 344" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'rainbow_cloud',
    category: 'nature',
    wordEn: 'rainbow cloud',
    wordTr: 'gökkuşağı bulutu',
    viewBox: '0 0 400 400',
    animType: 'float',
    pivotX: 200,
    pivotY: 215,
    storyRole: 'companion',
    regions: [
      { id: 'rc_arc_1', labelEn: 'outer rainbow band', labelTr: 'dış gökkuşağı şeridi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M62 246 C62 126 124 72 200 72 C276 72 338 126 338 246 L306 246 C306 148 258 104 200 104 C142 104 94 148 94 246 Z' },
      { id: 'rc_arc_2', labelEn: 'middle rainbow band', labelTr: 'orta gökkuşağı şeridi', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M94 246 C94 148 142 104 200 104 C258 104 306 148 306 246 L274 246 C274 170 240 136 200 136 C160 136 126 170 126 246 Z' },
      { id: 'rc_arc_3', labelEn: 'inner rainbow band', labelTr: 'iç gökkuşağı şeridi', complexity: 'detail', mergeInto: 'rc_arc_2', defaultFill: '#FFFDF7', d: 'M126 246 C126 170 160 136 200 136 C240 136 274 170 274 246 L242 246 C242 192 222 168 200 168 C178 168 158 192 158 246 Z' },
      { id: 'rc_cloud_l', labelEn: 'left cloud', labelTr: 'sol bulut', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M48 264 C44 234 72 216 96 226 C112 204 150 212 156 240 C172 246 172 280 148 286 L68 286 C52 286 48 276 48 264 Z' },
      { id: 'rc_cloud_r', labelEn: 'right cloud', labelTr: 'sağ bulut', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M244 264 C240 234 268 216 292 226 C308 204 346 212 352 240 C368 246 368 280 344 286 L264 286 C248 286 244 276 244 264 Z' },
    ],
    detailsSvg: `
      <circle cx="96" cy="256" r="4.5" fill="#3D322C"/><circle cx="124" cy="256" r="4.5" fill="#3D322C"/>
      <path d="M104 266 Q110 272 116 266" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
      <circle cx="292" cy="256" r="4.5" fill="#3D322C"/><circle cx="320" cy="256" r="4.5" fill="#3D322C"/>
      <path d="M300 266 Q306 272 312 266" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'apple_tree',
    category: 'nature',
    wordEn: 'apple tree',
    wordTr: 'elma ağacı',
    viewBox: '0 0 400 400',
    animType: 'sway',
    pivotX: 200,
    pivotY: 350,
    storyRole: 'companion',
    regions: [
      { id: 'at_trunk', labelEn: 'tree trunk', labelTr: 'ağaç gövdesi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M162 350 C174 308 176 264 172 226 L228 226 C224 264 228 308 242 350 C216 344 184 344 162 350 Z' },
      { id: 'at_canopy', labelEn: 'leaves', labelTr: 'yapraklar', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M86 196 C64 150 100 94 152 104 C172 56 242 52 268 96 C320 94 346 144 324 192 C334 228 296 258 254 252 C226 268 174 268 146 252 C104 256 76 228 86 196 Z' },
      { id: 'at_apple_1', labelEn: 'left apple', labelTr: 'sol elma', complexity: 'detail', mergeInto: 'at_canopy', defaultFill: '#FFF9EE', d: 'M146 154 C128 154 126 188 146 192 C166 188 164 154 146 154 Z' },
      { id: 'at_apple_2', labelEn: 'top apple', labelTr: 'üst elma', complexity: 'detail', mergeInto: 'at_canopy', defaultFill: '#FFF9EE', d: 'M216 112 C198 112 196 146 216 150 C236 146 234 112 216 112 Z' },
      { id: 'at_apple_3', labelEn: 'right apple', labelTr: 'sağ elma', complexity: 'detail', mergeInto: 'at_canopy', defaultFill: '#FFF9EE', d: 'M262 178 C244 178 242 212 262 216 C282 212 280 178 262 178 Z' },
    ],
    detailsSvg: `
      <path d="M146 154 L148 144 M216 112 L218 102 M262 178 L264 168" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="200" cy="284" rx="11" ry="14" fill="#3D322C" opacity="0.22"/>
      <path d="M114 350 C162 342 238 342 286 350" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `,
  },
]);

function getTemplateById(id) {
  return COLORING_TEMPLATES.find((t) => t.id === id) || COLORING_TEMPLATES[0];
}

/**
 * Verilen şablon için tam, kendi kendine yeten SVG metni üretir.
 * - age <= 4 (yas-uyum.js): "detail" bölgeleri kendi ebeveyn "basic" bölgesinin rengini otomatik devralır
 *   ve tek tıklamada ebeveyn bölgeyle birlikte boyanır.
 */
function renderTemplateSvg(
  templateOrId,
  { fills = {}, age = 5, uid = 'tpl', includeDefs = true } = {},
) {
  const tpl = typeof templateOrId === 'string' ? getTemplateById(templateOrId) : templateOrId;
  const simplify = age <= 4;

  const uniqueHexes = new Set();
  Object.values(fills || {}).forEach((f) => {
    if (f && f.hex) uniqueHexes.add(f.hex);
  });

  const defsMarkup = includeDefs
    ? `<defs data-bds-textures="1">${[...uniqueHexes]
        .map((hex) => buildBrushDefsSvg(hex, uid))
        .join('')}</defs>`
    : '';

  const regionsMarkup = tpl.regions
    .map((reg) => {
      const effectiveRegionId = simplify && reg.complexity === 'detail' && reg.mergeInto ? reg.mergeInto : reg.id;
      const fillObj = fills[effectiveRegionId] || fills[reg.id];
      const fillAttr = fillObj ? resolveRegionFill(fillObj.brush, fillObj.hex, uid) : reg.defaultFill;
      return `<path
        d="${reg.d}"
        fill="${fillAttr}"
        stroke="${TEMPLATE_STROKE}"
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-region-id="${reg.id}"
        data-target-region="${effectiveRegionId}"
        data-label-en="${reg.labelEn}"
        data-label-tr="${reg.labelTr}"
        data-complexity="${reg.complexity}"
      />`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tpl.viewBox}" data-template-id="${tpl.id}" data-anim-type="${tpl.animType}" role="img" aria-label="${tpl.wordTr}">${defsMarkup}${regionsMarkup}<g pointer-events="none">${tpl.detailsSvg}</g></svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_COLORING_TEMPLATES = {
    TEMPLATE_STROKE,
    TEMPLATE_CATEGORIES,
    COLORING_TEMPLATES,
    getTemplateById,
    renderTemplateSvg,
  };
}

})();

// ---- paket-2-magic-loop/magic-loop-bridge.js ----
(function(){'use strict';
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

const PAINTED_CREATIONS_KEY_PREFIX = 'bds_paintedCreations_v1_';

/**
 * bobo-bak.js ile tam uyumlu 9 temel renk referansı (RGB mesafe eşleştirmesi için).
 */
const BOBO_COLOR_TABLE = Object.freeze([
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

function nearestColorName(hex) {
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
function extractDominantColors(fills = {}) {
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
function generateNaturalPraise({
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
function serializeSvgToDataUrl(svgMarkup) {
  const clean = String(svgMarkup || '').trim();
  if (!clean) return '';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`;
}

/**
 * Standart Paket 1 + Paket 2 ortak `paintedCreations` kaydı oluşturur.
 */
function buildPaintedCreationRecord({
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
function loadPaintedCreations(profileId = 'default', storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return [];
  try {
    const raw = storage.getItem(PAINTED_CREATIONS_KEY_PREFIX + profileId);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePaintedCreation(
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
function pickStoryCreation(creations = [], { wordEn, storyRole } = {}) {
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
function injectCreationIntoStorySvg(storySvgEl, creation, { slotSelector = '[data-story-hero-slot]', size = 136 } = {}) {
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

})();

// ---- paket-2-magic-loop/terrarium-config.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 2: "Benim Canlı Teraryumum" Yapılandırması
 * Dosya: src/assets-pack/paket-2-magic-loop/terrarium-config.js
 *
 * terrarium-scene.svg (viewBox 800x500) için:
 * - 3 doğal yaşam bölgesi ve koordinat slotları (Gökyüzü, Çayır & Patika, Sihirli Gölet)
 * - 3 etkileşimli bakım öğesi (Sihirli Sulama Kabı, Meyve Sepeti, Rüzgar Çanı)
 * - Boyanan eserlerin animType değerine göre otomatik yerleşim algoritması
 */

const TERRARIUM_VIEWBOX = Object.freeze({
  width: 800,
  height: 500,
});

const TERRARIUM_ZONES = Object.freeze({
  sky: {
    id: 'sky',
    trName: 'Gökyüzü',
    enName: 'Sunny Sky',
    allowedAnimTypes: ['fly', 'float'],
    slots: [
      { id: 'sky_1', x: 175, y: 112, scale: 0.28 },
      { id: 'sky_2', x: 380, y: 92, scale: 0.30 },
      { id: 'sky_3', x: 565, y: 122, scale: 0.27 },
      { id: 'sky_4', x: 690, y: 158, scale: 0.25 },
    ],
  },
  meadow: {
    id: 'meadow',
    trName: 'Çayır ve Patika',
    enName: 'Meadow & Path',
    allowedAnimTypes: ['hop', 'sway'],
    slots: [
      { id: 'meadow_1', x: 155, y: 318, scale: 0.30 },
      { id: 'meadow_2', x: 312, y: 334, scale: 0.31 },
      { id: 'meadow_3', x: 472, y: 294, scale: 0.28 },
      { id: 'meadow_4', x: 642, y: 312, scale: 0.29 },
      { id: 'meadow_5', x: 232, y: 405, scale: 0.29 },
    ],
  },
  pond: {
    id: 'pond',
    trName: 'Sihirli Gölet',
    enName: 'Magic Pond',
    allowedAnimTypes: ['swim'],
    slots: [
      { id: 'pond_1', x: 486, y: 416, scale: 0.27 },
      { id: 'pond_2', x: 610, y: 428, scale: 0.28 },
      { id: 'pond_3', x: 548, y: 382, scale: 0.24 },
    ],
  },
});

const TERRARIUM_CARE_ITEMS = Object.freeze([
  {
    id: 'watering_can',
    svgId: 'care-watering-can',
    trName: 'Sihirli Sulama Kabı',
    enName: 'Magic Watering Can',
    x: 92,
    y: 412,
    xPct: 11.5,
    yPct: 82.4,
    reactionType: 'water_bloom',
    targetZones: ['meadow'],
    trMessage: 'Şırıl şırıl! Çiçekler ve bitkiler neşeyle büyüdü!',
    enMessage: 'Splash, splash! The plants are growing!',
    soundCue: 'water_sparkle',
  },
  {
    id: 'fruit_basket',
    svgId: 'care-fruit-basket',
    trName: 'Meyve Sepeti',
    enName: 'Fruit Basket',
    x: 344,
    y: 432,
    xPct: 43.0,
    yPct: 86.4,
    reactionType: 'feed_bounce',
    targetZones: ['meadow', 'pond', 'sky'],
    trMessage: 'Kıtır kıtır! Boyadığın dostlar meyveleri çok sevdi, zıplıyorlar!',
    enMessage: 'Yummy apples! Your painted friends are jumping for joy!',
    soundCue: 'happy_munch',
  },
  {
    id: 'wind_chime',
    svgId: 'care-wind-chime',
    trName: 'Rüzgar Çanı',
    enName: 'Wind Chime',
    x: 696,
    y: 122,
    xPct: 87.0,
    yPct: 24.4,
    reactionType: 'chime_dance',
    targetZones: ['sky', 'meadow', 'pond'],
    trMessage: 'Çın çın! Rüzgar çanı çaldı, bahçedeki herkes dans ediyor!',
    enMessage: 'Ding-a-ling! Everyone in your world is dancing!',
    soundCue: 'chime_melody',
  },
]);

/**
 * Verilen `paintedCreations` listesini hareket tipine (`animType` / `motion`) göre
 * Gökyüzü, Çayır veya Sihirli Gölet slotlarına yerleştirir.
 */
function placeCreationsInTerrarium(paintedCreations = []) {
  const usedSlots = new Set();
  const placed = [];

  const allZones = [TERRARIUM_ZONES.sky, TERRARIUM_ZONES.meadow, TERRARIUM_ZONES.pond];

  for (const creation of paintedCreations) {
    const anim = creation.animType || creation.motion || 'hop';
    const preferredZone =
      allZones.find((z) => z.allowedAnimTypes.includes(anim)) || TERRARIUM_ZONES.meadow;

    let slot = preferredZone.slots.find((s) => !usedSlots.has(s.id));
    let assignedZone = preferredZone.id;

    if (!slot) {
      for (const fallbackZone of allZones) {
        const candidate = fallbackZone.slots.find((s) => !usedSlots.has(s.id));
        if (candidate) {
          slot = candidate;
          assignedZone = fallbackZone.id;
          break;
        }
      }
    }

    if (!slot) break;
    usedSlots.add(slot.id);
    placed.push({ creation, zone: assignedZone, slot });
  }

  return placed;
}

if (typeof window !== 'undefined') {
  window.BDS_TERRARIUM_CONFIG = {
    TERRARIUM_VIEWBOX,
    TERRARIUM_ZONES,
    TERRARIUM_CARE_ITEMS,
    placeCreationsInTerrarium,
  };
}

})();

// ---- paket-3-etkilesimli-masallar/playable-tales-20.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 3: 20 Oynanabilir Etkileşimli Masal Veri Seti
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/playable-tales-20.js
 *
 * - 4 kategoride 20 tam oynanabilir çift dilli masal:
 *     1. Paylaşma & Dostluk (5)
 *     2. Cesaret, Sabır & Keşif (5)
 *     3. Doğa, Sorumluluk & Nezaket (5)
 *     4. Sakin Uyku Masalları (5, isBedtime: true, sure.js gün batımı/gece uyumlu)
 * - Her masalda:
 *     - 3 etkileşimli sayfa (pages)
 *     - 3 dokunulabilir sıcak nokta (hotspots: xPct, yPct, trLabel, enChunk, reactionTr, boboPose)
 *     - 2 seçenekli çocuk kararı (choices) -> dallanan sıcak Bobo yanıtı
 *     - Magic Loop kahraman kancası (storyRole, preferredWordEn, heroIntroTr, heroIntroEn)
 *     - yas-uyum.js yaş metinleri (age34 vs age57)
 *     - agac.js İyilik Ağacı yaprak ödülü (valueId, valueTr, valueEn, leafColor)
 *     - Gelecekteki seslendirme için audioPrefix + voiceDirection
 */

const TALE_CATEGORIES = Object.freeze([
  { id: 'friendship', trName: 'Paylaşma & Dostluk', enName: 'Sharing & Friendship', count: 5 },
  { id: 'courage', trName: 'Cesaret, Sabır & Keşif', enName: 'Courage, Patience & Discovery', count: 5 },
  { id: 'nature', trName: 'Doğa, Sorumluluk & Nezaket', enName: 'Nature, Care & Kindness', count: 5 },
  { id: 'bedtime', trName: 'Sakin Uyku Masalları', enName: 'Calm Bedtime Tales', count: 5 },
]);

/**
 * 20 özgün, tam oynanabilir masal.
 */
const PLAYABLE_TALES_20 = Object.freeze([
  // ==================== 1. PAYLAŞMA & DOSTLUK (5) ====================
  {
    id: 'bobo_shares_apples',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Bobo’nun Kırmızı Elması',
    titleEn: 'Bobo Shares His Red Apple',
    valueId: 'paylasma',
    valueTr: 'Paylaşma',
    valueEn: 'Sharing',
    leafColor: '#F07468',
    sceneId: 'sunny_meadow',
    storyRole: 'companion',
    preferredWordEn: 'cat',
    heroIntroTr: 'Bak! Senin boyadığın dostun da elma pikniğine geldi!',
    heroIntroEn: 'Look! Your painted friend came to the apple picnic!',
    audioPrefix: 'tale_01_apples',
    voiceDirection: 'sıcak, meraklı, neşeli masal tonu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Bobo ağaçta parlak bir elma gördü. Kırmızı elma!',
        age34En: 'Bobo sees a red apple! Yum!',
        age57Tr: 'Güneşli çayırda Bobo dalda kıpkırmızı bir elma buldu, tam ısıracaktı ki dostu geldi.',
        age57En: 'In the sunny meadow, Bobo finds a bright red apple just as his friend arrives.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'İki arkadaş, bir elma! Ne yapalım?',
        age34En: 'Two friends, one apple! What can we do?',
        age57Tr: 'Sepette yalnızca bir elma vardı. Bobo gülümseyerek düşündü: Elmayı paylaşsak mı?',
        age57En: 'There is only one apple in the basket. Bobo wonders: shall we share it together?',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Elmayı paylaştılar! İkisi de çok mutlu!',
        age34En: 'They share the apple! Both are happy!',
        age57Tr: 'Elmayı ortadan bölüp paylaştılar; paylaşılan elma dünyadaki en tatlı elmaymış!',
        age57En: 'They split the apple in two — a shared apple tastes twice as sweet!',
      },
    ],
    hotspots: [
      { id: 'apple_tree', xPct: 14, yPct: 38, trLabel: 'Elma Ağacı', enChunk: 'Red apple on the tree!', reactionTr: 'Kıtır kıtır parlak bir elma sallandı!', boboPose: 'surprised' },
      { id: 'picnic_mat', xPct: 45, yPct: 84, trLabel: 'Piknik Örtüsü', enChunk: 'Let us sit together!', reactionTr: 'Piknik örtüsü açıldı, herkese yer var!', boboPose: 'idle_wave' },
      { id: 'meadow_sun', xPct: 84, yPct: 20, trLabel: 'Güneş', enChunk: 'Hello, warm sun!', reactionTr: 'Güneş sıcacık gülümsedi!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'split', labelTr: 'Elmayı ikiye bölüp paylaşalım', labelEn: 'Share the apple together', replyTr: 'Harika fikir! Paylaşınca neşe ikiye katlanır!', replyEn: 'Let us share! Sharing doubles our joy!', boboPose: 'celebrate_dance' },
      { id: 'pick_more', labelTr: 'Ağaçtan bir elma daha toplayalım', labelEn: 'Pick one more apple', replyTr: 'Birlikte uzandık ve taptaze bir elma daha topladık!', replyEn: 'We reached together and picked another red apple!', boboPose: 'happy_jump' },
    ],
  },
  {
    id: 'lion_and_tiny_mouse',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Aslan ile Minik Fare',
    titleEn: 'The Lion and the Tiny Mouse',
    valueId: 'yardimseverlik',
    valueTr: 'Yardımseverlik',
    valueEn: 'Helping Others',
    leafColor: '#F8C957',
    sceneId: 'whispering_forest',
    storyRole: 'hero',
    preferredWordEn: 'elephant',
    heroIntroTr: 'Senin boyadığın kahraman da ormana yardıma koştu!',
    heroIntroEn: 'Your painted hero ran into the forest to help!',
    audioPrefix: 'tale_02_lion_mouse',
    voiceDirection: 'yumuşak, güven verici, sevgi dolu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Ormanda minik bir fare uyuyan aslanı gördü.',
        age34En: 'A tiny mouse sees a big sleepy lion.',
        age57Tr: 'Fısıldayan ormanda minik fare yanlışlıkla koca aslanın patisine bastı ama aslan ona nazik davrandı.',
        age57En: 'In the whispering forest, a tiny mouse wakes a big lion, and the lion is gentle and kind.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Aslan dallara takıldı! Minik fare yardıma geldi.',
        age34En: 'Oh no, twigs! The tiny mouse comes to help!',
        age57Tr: 'Ertesi gün aslanın patisi sarmaşığa dolandı. Minik fare hiç korkmadan hemen yardıma koştu!',
        age57En: 'The next day, vines tangle around the lion. The tiny mouse rushes right over to help!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Minik dostlar büyük işler başarır! Teşekkürler!',
        age34En: 'Little friends can be big helpers! Thank you!',
        age57Tr: 'Aslan kurtuldu ve minik fareye kocaman sarıldı: Küçücük bir dost bile kocaman bir kalp taşır.',
        age57En: 'The lion is free and hugs the mouse: even the smallest friend has the biggest heart.',
      },
    ],
    hotspots: [
      { id: 'oak_hollow', xPct: 12, yPct: 52, trLabel: 'Ağaç Kovuğu', enChunk: 'Peek-a-boo, little mouse!', reactionTr: 'Ağaç kovuğundan minik bıyıklar göründü!', boboPose: 'curious_peek' },
      { id: 'forest_lantern', xPct: 22, yPct: 48, trLabel: 'Orman Feneri', enChunk: 'Warm golden light!', reactionTr: 'Fener parladı, orman patikası aydınlandı!', boboPose: 'surprised' },
      { id: 'mushroom_home', xPct: 86, yPct: 60, trLabel: 'Mantar Ev', enChunk: 'A cozy mushroom house!', reactionTr: 'Mantar evin kapısından neşeli bir selam geldi!', boboPose: 'idle_wave' },
    ],
    choices: [
      { id: 'untangle', labelTr: 'Sarmaşığı nazikçe çözelim', labelEn: 'Untangle the vines gently', replyTr: 'Yavaşça ve sevgiyle çözdük! Harika yardımcısın!', replyEn: 'We untangled it gently! You are a great helper!', boboPose: 'proud_clap' },
      { id: 'call_friend', labelTr: 'Boyadığımız dostu da çağıralım', labelEn: 'Call our painted friend too', replyTr: 'Birlikte çekince sarmaşık hemen açıldı!', replyEn: 'Together we are even stronger!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'lost_blue_scarf',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Kayıp Mavi Atkı',
    titleEn: 'The Lost Blue Scarf',
    valueId: 'empati',
    valueTr: 'Empati',
    valueEn: 'Empathy',
    leafColor: '#68B5E8',
    sceneId: 'rainbow_village',
    storyRole: 'companion',
    preferredWordEn: 'fox',
    heroIntroTr: 'Boyadığın arkadaşın atkıyı aramaya eşlik ediyor!',
    heroIntroEn: 'Your painted friend is helping search for the scarf!',
    audioPrefix: 'tale_03_scarf',
    voiceDirection: 'şefkatli, dinleyen, sakin',
    pages: [
      {
        boboPose: 'thinking',
        age34Tr: 'Küçük kirpi üzgün. Mavi atkısı kaybolmuş!',
        age34En: 'Little hedgehog is sad. Where is the blue scarf?',
        age57Tr: 'Kasaba meydanında rüzgâr esince küçük kirpinin en sevdiği mavi atkısı uçup gitmiş.',
        age57En: 'A playful breeze carried away little hedgehog’s favorite blue scarf in the village square.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Bobo kirpiye sarıldı: Birlikte bulacağız!',
        age34En: 'Bobo hugs him: We will find it together!',
        age57Tr: 'Bobo önce kirpinin üzüntüsünü dinledi, sonra elinden tuttu: Üzülme, her yere birlikte bakalım.',
        age57En: 'Bobo listens with care and holds his paw: Do not worry, we will search together.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'İşte mavi atkı! Kirpi yeniden gülümsedi!',
        age34En: 'Here is the blue scarf! Hedgehog smiles again!',
        age57Tr: 'Mavi atkıyı bayrak ipinde sallanırken buldular! Kirpi sıcacık gülümsedi.',
        age57En: 'They spot the blue scarf dancing on the bunting! Hedgehog smiles a warm smile.',
      },
    ],
    hotspots: [
      { id: 'flags', xPct: 48, yPct: 54, trLabel: 'Renkli Bayraklar', enChunk: 'Blue scarf in the wind!', reactionTr: 'Bayrakların arasında yumuşacık mavi atkı sallanıyor!', boboPose: 'surprised' },
      { id: 'cottage', xPct: 16, yPct: 58, trLabel: 'Atölye Evi', enChunk: 'Knock knock on the door!', reactionTr: 'Pencereden sıcak bir gülümseme uzandı!', boboPose: 'idle_wave' },
      { id: 'rainbow_arc', xPct: 50, yPct: 24, trLabel: 'Gökkuşağı', enChunk: 'Look at the bright rainbow!', reactionTr: 'Gökkuşağı renkleriyle meydanı ısıttı!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'hug_first', labelTr: 'Önce kirpiye sıcacık sarılalım', labelEn: 'Give a warm hug first', replyTr: 'Sarılmak üzüntüyü hemen küçülttü!', replyEn: 'A warm hug makes sad feelings smaller!', boboPose: 'gentle_help' },
      { id: 'lend_scarf', labelTr: 'Bulana kadar sarı fularımızı ödünç verelim', labelEn: 'Lend our warm scarf', replyTr: 'Ne düşünceli bir kalp! Kirpi hemen ısındı!', replyEn: 'How thoughtful! Hedgehog feels warm now!', boboPose: 'proud_clap' },
    ],
  },
  {
    id: 'two_little_bridges',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'İki Küçük Köprü',
    titleEn: 'Two Little Bridges',
    valueId: 'is_birligi',
    valueTr: 'İş Birliği',
    valueEn: 'Teamwork',
    leafColor: '#7FB685',
    sceneId: 'ocean_cove',
    storyRole: 'vehicle',
    preferredWordEn: 'boat',
    heroIntroTr: 'Senin boyadığın araç da koyda yardıma hazır!',
    heroIntroEn: 'Your painted vehicle is ready to help in the cove!',
    audioPrefix: 'tale_04_bridges',
    voiceDirection: 'ritmik, enerjik, iş birliği coşkulu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Koyun karşı kıyısında minik fener bekliyor.',
        age34En: 'The little lighthouse waits across the cove.',
        age57Tr: 'Bobo ve dostları karşı adadaki deniz fenerine boya kalemleri götürmek istedi ama dalgalar yüksekti.',
        age57En: 'Bobo and friends want to bring crayons to the lighthouse island, but the waves are splashing.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'Tek başımıza zor, ama birlikte kolay!',
        age34En: 'Hard alone, easy together!',
        age57Tr: 'Biri yelkeni tuttu, biri haritaya baktı, biri de kürekleri ritimle çekti: Bir, iki, üç!',
        age57En: 'One holds the sail, one reads the map, one rows in rhythm: One, two, three!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Başardık! Deniz feneri ışıl ışıl yandı!',
        age34En: 'We did it! The lighthouse shines bright!',
        age57Tr: 'El ele çalışınca adaya güvenle ulaştılar ve deniz feneri gökyüzüne altın ışık saçtı!',
        age57En: 'Working as a team, they reach the island safely and the lighthouse glows gold!',
      },
    ],
    hotspots: [
      { id: 'lighthouse', xPct: 87, yPct: 38, trLabel: 'Deniz Feneri', enChunk: 'Shine, little lighthouse!', reactionTr: 'Deniz feneri sarı ışığıyla göz kırptı!', boboPose: 'surprised' },
      { id: 'sea_star', xPct: 16, yPct: 90, trLabel: 'Deniz Yıldızı', enChunk: 'Hello, orange starfish!', reactionTr: 'Kumdaki deniz yıldızı neşeyle selam verdi!', boboPose: 'idle_wave' },
      { id: 'waves', xPct: 48, yPct: 72, trLabel: 'Mavi Dalgalar', enChunk: 'Splash, splash, blue water!', reactionTr: 'Mavi dalgalar şarkı gibi şırıldadı!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'sail_team', labelTr: 'Yelkeni birlikte açalım', labelEn: 'Open the sail together', replyTr: 'Rüzgâr yelkenimizi doldurdu, uçuyoruz!', replyEn: 'The breeze fills our sail! Teamwork rocks!', boboPose: 'celebrate_dance' },
      { id: 'row_song', labelTr: 'Şarkı söyleyerek kürek çekelim', labelEn: 'Sing a rowing song', replyTr: 'Bir, iki, çek! Şarkıyla yol hemencecik bitti!', replyEn: 'Row, row, row together! That was fun!', boboPose: 'happy_jump' },
    ],
  },
  {
    id: 'picnic_for_everyone',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Herkese Yeten Piknik',
    titleEn: 'A Picnic for Everyone',
    valueId: 'comertlik',
    valueTr: 'Cömertlik',
    valueEn: 'Generosity',
    leafColor: '#F59B56',
    sceneId: 'sunny_meadow',
    storyRole: 'hero',
    preferredWordEn: 'cat',
    heroIntroTr: 'Senin boyadığın dost da piknik sepetini getirdi!',
    heroIntroEn: 'Your painted friend brought a picnic basket too!',
    audioPrefix: 'tale_05_picnic',
    voiceDirection: 'neşeli, davetkâr, sıcak',
    pages: [
      {
        boboPose: 'idle_wave',
        age34Tr: 'Bobo çayıra büyük bir piknik örtüsü serdi.',
        age34En: 'Bobo spreads a big picnic blanket.',
        age57Tr: 'Bobo rengârenk piknik örtüsünü serdi; sepetinde çıtır havuçlar, elmalar ve limonata vardı.',
        age57En: 'Bobo lays out a colorful blanket with crunchy carrots, sweet apples, and cool lemonade.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Kuşlar, tavşan ve arkadaşlarımız geldi! Hoş geldiniz!',
        age34En: 'Birds and friends arrive! Welcome!',
        age57Tr: 'Her gelen arkadaş kendi küçük hediyesini ortaya koyunca sofra kocaman bir şölene dönüştü.',
        age57En: 'Every friend places a small treat in the middle until the blanket becomes a grand feast.',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Herkes doydu, herkes güldü! Ne güzel bir gün!',
        age34En: 'Everyone is happy! What a lovely day!',
        age57Tr: 'Gönülden paylaşınca küçük bir sepet bile bütün kasabaya yetermiş!',
        age57En: 'When we give from the heart, even one small basket is enough for everyone!',
      },
    ],
    hotspots: [
      { id: 'flowers', xPct: 84, yPct: 86, trLabel: 'Çayır Çiçekleri', enChunk: 'Pretty meadow flowers!', reactionTr: 'Papatyalar ve gelincikler mis gibi koktu!', boboPose: 'curious_peek' },
      { id: 'blanket', xPct: 46, yPct: 86, trLabel: 'Piknik Sofrası', enChunk: 'Come and join us!', reactionTr: 'Örtüde herkes için yumuşak bir yer açıldı!', boboPose: 'idle_wave' },
      { id: 'clouds', xPct: 18, yPct: 18, trLabel: 'Pamuk Bulut', enChunk: 'Fluffy white cloud!', reactionTr: 'Pamuk bulut gökyüzünde tavşana benzedi!', boboPose: 'surprised' },
    ],
    choices: [
      { id: 'bird_crumbs', labelTr: 'Kuşlar için de küçük meyve ayıralım', labelEn: 'Save fruit for the birds', replyTr: 'Cik cik! Kuşlar sevinçle şarkı söyledi!', replyEn: 'Tweet tweet! The birds sing thank you!', boboPose: 'proud_clap' },
      { id: 'thank_song', labelTr: 'Birlikte teşekkür alkışı yapalım', labelEn: 'Clap a thank-you rhythm', replyTr: 'Şak şak şak! Herkes birbirine teşekkür etti!', replyEn: 'Clap, clap! Thank you, friends!', boboPose: 'celebrate_dance' },
    ],
  },

  // ==================== 2. CESARET, SABIR & KEŞİF (5) ====================
  {
    id: 'rainbow_wall_studio',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Gökkuşağı Duvarı',
    titleEn: 'The Rainbow Wall',
    valueId: 'azim',
    valueTr: 'Sabır ve Azim',
    valueEn: 'Perseverance',
    leafColor: '#A68CE0',
    sceneId: 'rainbow_village',
    storyRole: 'hero',
    preferredWordEn: 'butterfly',
    heroIntroTr: 'Senin boyadığın eser duvar resmine ilham oldu!',
    heroIntroEn: 'Your painted art inspires the rainbow wall!',
    audioPrefix: 'tale_06_rainbow_wall',
    voiceDirection: 'cesaretlendirici, sıcak, gururlu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Bobo büyük duvara gökkuşağı çizmek istedi.',
        age34En: 'Bobo wants to paint a big rainbow.',
        age57Tr: 'Bobo kasaba duvarına kocaman bir gökkuşağı boyamak istedi ama ilk çizgisi biraz yamuk oldu.',
        age57En: 'Bobo wants to paint a giant rainbow on the village wall, but his first line turns wiggly.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Olsun! Denemek çok güzel! Bir daha çizelim!',
        age34En: 'That is okay! Let us try again!',
        age57Tr: 'Bobo derin bir nefes aldı: Hata yapınca vazgeçmem, yamuk çizgiyi de kelebek yoluna çeviririm!',
        age57En: 'Bobo takes a calm breath: Mistakes help us learn — I can turn a wiggly line into a butterfly path!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Yaşasın! Harika bir gökkuşağı oldu!',
        age34En: 'Hooray! What a wonderful rainbow!',
        age57Tr: 'Sabırla boyamaya devam edince bütün kasabanın hayran kaldığı bir gökkuşağı ortaya çıktı!',
        age57En: 'By keeping at it with patience, Bobo creates a rainbow the whole village cheers for!',
      },
    ],
    hotspots: [
      { id: 'wall_canvas', xPct: 84, yPct: 60, trLabel: 'Resim Duvarı', enChunk: 'Paint a bright stripe!', reactionTr: 'Duvara sıcacık sarı ve mercan rengi eklendi!', boboPose: 'happy_jump' },
      { id: 'rainbow_sky', xPct: 50, yPct: 26, trLabel: 'Büyük Gökkuşağı', enChunk: 'Red, yellow, green, blue!', reactionTr: 'Tüm renkler sırayla parıldadı!', boboPose: 'proud_clap' },
      { id: 'studio_roof', xPct: 16, yPct: 48, trLabel: 'Atölye Çatısı', enChunk: 'Paint brushes are ready!', reactionTr: 'Fırçalar neşeyle dans etmeye başladı!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'keep_trying', labelTr: 'Gülümseyip tekrar deneyelim', labelEn: 'Smile and try again', replyTr: 'Her denemede fırçamız daha da ustalaşıyor!', replyEn: 'Every try makes us stronger artists!', boboPose: 'proud_clap' },
      { id: 'add_sparkles', labelTr: 'Üstüne altın yıldızlar ekleyelim', labelEn: 'Add golden sparkles', replyTr: 'Işıl ışıl yıldızlar resmi sihirli yaptı!', replyEn: 'Golden stars make the painting magical!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'tiny_seed_waits',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Bekleyen Minik Tohum',
    titleEn: 'The Patient Little Seed',
    valueId: 'sabir',
    valueTr: 'Sabır',
    valueEn: 'Patience',
    leafColor: '#7FB685',
    sceneId: 'sunny_meadow',
    storyRole: 'companion',
    preferredWordEn: 'sunflower',
    heroIntroTr: 'Boyadığın doğa dostu bahçeyi izliyor!',
    heroIntroEn: 'Your painted nature friend watches the garden!',
    audioPrefix: 'tale_07_seed',
    voiceDirection: 'sakin, merhametli, doğa ritminde',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Bobo toprağa minik bir tohum ekti. Su verdi.',
        age34En: 'Bobo plants a tiny seed. Splash, splash!',
        age57Tr: 'Bobo toprağa küçücük bir ayçiçeği tohumu ekti ve her sabah hemen açmasını bekledi.',
        age57En: 'Bobo plants a tiny sunflower seed and checks every morning hoping it will bloom right away.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'Henüz çıkmadı… Biraz daha sabır, minik tohum!',
        age34En: 'Not yet… Wait with patience, little seed!',
        age57Tr: 'Toprağın altında tohum köklerini uzatıyordu. Bobo ona her gün su ve tatlı sözler verdi.',
        age57En: 'Under the soil, the seed was busy growing roots. Bobo gave it water and kind words each day.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Bak! Kocaman sarı bir çiçek açtı!',
        age34En: 'Look! A big yellow flower bloomed!',
        age57Tr: 'Bir sabah güneşle birlikte upuzun, sapsarı bir ayçiçeği açtı: Sabırla büyüyen her şey çok güzeldir!',
        age57En: 'One sunny morning, a tall golden sunflower blooms: good things grow with patience!',
      },
    ],
    hotspots: [
      { id: 'sun_rays', xPct: 84, yPct: 19, trLabel: 'Güneş Işığı', enChunk: 'Warm sunshine helps it grow!', reactionTr: 'Sıcacık güneş ışınları toprağı okşadı!', boboPose: 'happy_jump' },
      { id: 'garden_soil', xPct: 48, yPct: 82, trLabel: 'Bahçe Toprağı', enChunk: 'Grow, little seed, grow!', reactionTr: 'Topraktan minicik yeşil bir filiz başını uzattı!', boboPose: 'surprised' },
      { id: 'tree_shade', xPct: 14, yPct: 44, trLabel: 'Yeşil Yapraklar', enChunk: 'Green leaves rustle softly!', reactionTr: 'Yapraklar rüzgârda alkış tutar gibi hışırdadı!', boboPose: 'proud_clap' },
    ],
    choices: [
      { id: 'water_gently', labelTr: 'Yavaşça su verip bekleyelim', labelEn: 'Water gently and wait', replyTr: 'Şırıl şırıl! Minik tohum çok mutlu oldu!', replyEn: 'Splash, splash! The little seed loves water!', boboPose: 'gentle_help' },
      { id: 'sing_grow', labelTr: 'Tohuma büyüme şarkısı söyleyelim', labelEn: 'Sing a growing song', replyTr: 'Tatlı sesini duyan filiz güneşle birlikte uzadı!', replyEn: 'The little sprout stretches toward the sun!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'brave_little_boat',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Cesur Küçük Yelkenli',
    titleEn: 'The Brave Little Sailboat',
    valueId: 'cesaret',
    valueTr: 'Cesaret',
    valueEn: 'Courage',
    leafColor: '#68B5E8',
    sceneId: 'ocean_cove',
    storyRole: 'vehicle',
    preferredWordEn: 'boat',
    heroIntroTr: 'Senin boyadığın tekne deniz macerasına katılıyor!',
    heroIntroEn: 'Your painted boat joins the ocean adventure!',
    audioPrefix: 'tale_08_boat',
    voiceDirection: 'cesur, neşeli, güven dolu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Küçük yelkenli ilk kez mavi denize açılıyor!',
        age34En: 'The little boat sails on the blue sea!',
        age57Tr: 'Küçük yelkenli kıyıdan ilk kez ayrılacağı için biraz heyecanlıydı; dalgalar gözüne büyük göründü.',
        age57En: 'The little sailboat feels butterflies before its first voyage; the waves look big at first.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Derin nefes al! Yapabilirsin küçük yelkenli!',
        age34En: 'Take a deep breath! You can do it!',
        age57Tr: 'Bobo fener ışığını gösterdi: Korkmak çok normal, adım adım ilerleyince deniz dostumuz olur!',
        age57En: 'Bobo points to the lighthouse: Feeling shy is okay — one gentle wave at a time!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Yelkenli süzüldü! Çok cesursun!',
        age34En: 'The boat glides smoothly! So brave!',
        age57Tr: 'Küçük yelkenli rüzgârla dans ederek koyu dolaştı ve gururla kıyıya selam verdi!',
        age57En: 'The little sailboat dances with the breeze across the cove and waves proudly!',
      },
    ],
    hotspots: [
      { id: 'cove_sun', xPct: 19, yPct: 21, trLabel: 'Parlak Güneş', enChunk: 'Bright sun over the sea!', reactionTr: 'Denizin üstünde altın pırıltılar dans etti!', boboPose: 'happy_jump' },
      { id: 'lighthouse_beam', xPct: 87, yPct: 30, trLabel: 'Fener Işığı', enChunk: 'Follow the gentle light!', reactionTr: 'Fener ışığı güvenli yolu gösterdi!', boboPose: 'proud_clap' },
      { id: 'sea_breeze', xPct: 52, yPct: 68, trLabel: 'Deniz Meltemi', enChunk: 'Whoosh goes the wind!', reactionTr: 'Yumuşacık meltem yelkeni şişirdi!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'deep_breath', labelTr: 'Önce birlikte derin bir nefes alalım', labelEn: 'Take a brave breath together', replyTr: 'Huuuh… Kalbimiz sakinleşti, artık hazırız!', replyEn: 'Breathe in, breathe out… Now we feel brave!', boboPose: 'gentle_help' },
      { id: 'wave_fish', labelTr: 'Denizdeki balıklara merhaba diyelim', labelEn: 'Wave hello to the fish', replyTr: 'Küçük balıklar teknemizin yanında neşeyle yüzdü!', replyEn: 'Little fish swim right beside our boat!', boboPose: 'happy_jump' },
    ],
  },
  {
    id: 'honest_acorn',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Dürüst Palamut',
    titleEn: 'The Honest Acorn',
    valueId: 'durustluk',
    valueTr: 'Dürüstlük',
    valueEn: 'Honesty',
    leafColor: '#A8744F',
    sceneId: 'whispering_forest',
    storyRole: 'companion',
    preferredWordEn: 'fox',
    heroIntroTr: 'Senin boyadığın orman dostun da gerçeği alkışlıyor!',
    heroIntroEn: 'Your painted forest friend cheers for honesty!',
    audioPrefix: 'tale_09_acorn',
    voiceDirection: 'içten, sıcak, güven veren',
    pages: [
      {
        boboPose: 'surprised',
        age34Tr: 'Eyvah! Sincabın palamut sepeti devrildi!',
        age34En: 'Oops! The acorn basket tipped over!',
        age57Tr: 'Ormanda top oynarken Bobo’nun topu yanlışlıkla sincabın özenle topladığı palamut sepetini devirdi.',
        age57En: 'While playing ball in the forest, Bobo accidentally tips over the squirrel’s acorn basket.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'Doğruyu söyleyelim ve birlikte toplayalım!',
        age34En: 'Let us tell the truth and pick them up!',
        age57Tr: 'Bobo saklanmak yerine sincabın yanına gitti: Özür dilerim, topum çarptı. Hepsini birlikte toplayalım!',
        age57En: 'Instead of hiding, Bobo tells the truth: I am sorry, my ball bumped it. Let me help!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Doğruyu söylemek çok cesurca! Teşekkürler!',
        age34En: 'Telling the truth is so brave! Thank you!',
        age57Tr: 'Sincap gülümseyip Bobo’ya sarıldı: Doğruyu söylediğin için sana daha da çok güveniyorum!',
        age57En: 'Squirrel smiles and hugs Bobo: Telling the truth makes our friendship even stronger!',
      },
    ],
    hotspots: [
      { id: 'acorn_trail', xPct: 48, yPct: 84, trLabel: 'Palamut Patikası', enChunk: 'One, two, three acorns!', reactionTr: 'Yuvarlanan palamutlar sepete neşeyle zıpladı!', boboPose: 'happy_jump' },
      { id: 'big_oak', xPct: 12, yPct: 36, trLabel: 'Meşe Ağacı', enChunk: 'Tall oak tree!', reactionTr: 'Meşe ağacı yapraklarını gururla salladı!', boboPose: 'proud_clap' },
      { id: 'mushroom_door', xPct: 86, yPct: 68, trLabel: 'Sincabın Kapısı', enChunk: 'I am sorry, my friend!', reactionTr: 'Sincap gülümseyerek kapıyı açtı!', boboPose: 'gentle_help' },
    ],
    choices: [
      { id: 'say_sorry', labelTr: 'Doğruyu söyleyip hemen yardım edelim', labelEn: 'Tell the truth and help', replyTr: 'Dürüst olmak en büyük cesarettir! Harikasın!', replyEn: 'Being honest is the bravest choice!', boboPose: 'proud_clap' },
      { id: 'collect_fast', labelTr: 'En parlak palamutları birlikte bulalım', labelEn: 'Find the shiny acorns together', replyTr: 'Sepet eskisinden bile dolu oldu!', replyEn: 'The basket is even fuller than before!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'rocket_to_kindness_star',
    category: 'courage',
    isBedtime: false,
    titleTr: 'İyilik Yıldızına Yolculuk',
    titleEn: 'Rocket to the Kindness Star',
    valueId: 'merak',
    valueTr: 'Merak ve Keşif',
    valueEn: 'Curiosity',
    leafColor: '#F8C957',
    sceneId: 'cloud_observatory',
    storyRole: 'vehicle',
    preferredWordEn: 'rocket',
    heroIntroTr: 'Senin boyadığın roket bulutların üstüne uçmaya hazır!',
    heroIntroEn: 'Your painted rocket is ready to fly above the clouds!',
    audioPrefix: 'tale_10_rocket',
    voiceDirection: 'heyecanlı, hayal gücü yüksek, neşeli',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Bobo teleskoptan parlak bir yıldız gördü!',
        age34En: 'Bobo sees a shiny star through the telescope!',
        age57Tr: 'Bulut gözlemevinde Bobo gökyüzünde altın gibi parlayan İyilik Yıldızını keşfetti.',
        age57En: 'At the cloud observatory, Bobo spots the glowing Kindness Star twinkling in the sky.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Üç, iki, bir… Havalanıyoruz! Vuuu!',
        age34En: 'Three, two, one… Blast off! Zoom!',
        age57Tr: 'Bobo ve senin boyadığın uzay dostu bulutların arasından süzülerek yıldızlara merhaba dedi!',
        age57En: 'Bobo and your painted space friend zoom softly through the clouds to wave at the stars!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Yıldız parladı! Merak etmek çok eğlenceli!',
        age34En: 'The star shines! Exploring is so much fun!',
        age57Tr: 'İyilik Yıldızı onlara bir sır fısıldadı: Ne zaman yeni bir şey merak etsen gökyüzünde yeni bir ışık yanar!',
        age57En: 'The Kindness Star whispers: Every curious question lights up a brand-new star!',
      },
    ],
    hotspots: [
      { id: 'telescope', xPct: 19, yPct: 70, trLabel: 'Sarı Teleskop', enChunk: 'Look through the telescope!', reactionTr: 'Teleskopta kıpır kıpır yıldızlar parladı!', boboPose: 'curious_peek' },
      { id: 'crescent', xPct: 72, yPct: 26, trLabel: 'Hilal Ay', enChunk: 'Hello, smiling moon!', reactionTr: 'Hilal ay yumuşacık göz kırptı!', boboPose: 'idle_wave' },
      { id: 'fluffy_cloud', xPct: 50, yPct: 78, trLabel: 'Yumuşak Bulut', enChunk: 'Soft fluffy clouds!', reactionTr: 'Bulutlar pamuk yastık gibi kabardı!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'count_stars', labelTr: 'Yıldızları İngilizce sayalım (1-2-3!)', labelEn: 'Count the stars together', replyTr: 'One, two, three, four, five! Parıl parıl yıldızlar!', replyEn: 'One, two, three, four, five shining stars!', boboPose: 'proud_clap' },
      { id: 'send_wave', labelTr: 'Dünyaya yukarıdan el sallayalım', labelEn: 'Wave hello to Earth', replyTr: 'Merhaba güzel dünyamız! Evimiz çok güzel görünüyor!', replyEn: 'Hello, beautiful Earth down below!', boboPose: 'idle_wave' },
    ],
  },

  // ==================== 3. DOĞA, SORUMLULUK & NEZAKET (5) ====================
  {
    id: 'thank_you_garden',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Teşekkür Bahçesi',
    titleEn: 'The Thank-You Garden',
    valueId: 'nezaket',
    valueTr: 'Nezaket ve Şükran',
    valueEn: 'Gratitude',
    leafColor: '#E77AA4',
    sceneId: 'sunny_meadow',
    storyRole: 'companion',
    preferredWordEn: 'bird',
    heroIntroTr: 'Boyadığın arkadaşın da teşekkür sözleriyle çiçek açtırıyor!',
    heroIntroEn: 'Your painted friend blooms flowers with kind words!',
    audioPrefix: 'tale_11_thankyou',
    voiceDirection: 'nazik, yumuşak, gülümseyen',
    pages: [
      {
        boboPose: 'idle_wave',
        age34Tr: 'Bobo çiçeğe dedi ki: Teşekkür ederim!',
        age34En: 'Bobo says: Thank you, little flower!',
        age57Tr: 'Bu sihirli bahçede ne zaman “Lütfen” ya da “Teşekkür ederim” desen yeni bir çiçek açarmış.',
        age57En: 'In this magic garden, whenever someone says “Please” or “Thank you”, a brand-new flower blooms.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Lütfen güneş, ısıt bizi! Teşekkürler!',
        age34En: 'Please shine, sun! Thank you!',
        age57Tr: 'Bobo güneşe, yağmura, kuşlara ve arkadaşlarına tek tek teşekkür edince bahçe renk cümbüşüne döndü!',
        age57En: 'Bobo thanks the sun, the rain, the birds, and his friends — and the whole meadow bursts with color!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Güzel sözler kalpleri çiçek gibi açar!',
        age34En: 'Kind words bloom like flowers!',
        age57Tr: 'Nazik sözler hem söyleyenin hem duyanın kalbini sıcacık yapar!',
        age57En: 'Polite and kind words make every heart feel warm and sunny!',
      },
    ],
    hotspots: [
      { id: 'pink_flower', xPct: 22, yPct: 88, trLabel: 'Pembe Çiçek', enChunk: 'Thank you so much!', reactionTr: 'Pembe çiçek yapraklarını neşeyle açtı!', boboPose: 'happy_jump' },
      { id: 'apple_bough', xPct: 14, yPct: 38, trLabel: 'Elma Dalı', enChunk: 'Please share an apple!', reactionTr: 'Ağaç nazikçe bir elma uzattı!', boboPose: 'gentle_help' },
      { id: 'warm_sun', xPct: 84, yPct: 20, trLabel: 'Güneş', enChunk: 'Thank you, sunny sky!', reactionTr: 'Güneş sıcacık ışınlarıyla gülümsedi!', boboPose: 'proud_clap' },
    ],
    choices: [
      { id: 'say_thanks', labelTr: 'Bahçeye yüksek sesle “Thank you!” diyelim', labelEn: 'Say Thank you to the garden', replyTr: 'Thank you! Bak, üç yeni çiçek birden açtı!', replyEn: 'Thank you! Look, three new flowers bloomed!', boboPose: 'celebrate_dance' },
      { id: 'give_flower', labelTr: 'Bir çiçeği sevdiğimiz birine hediye edelim', labelEn: 'Gift a flower to a friend', replyTr: 'Ne nazik bir hediye! Herkesin yüzü güldü!', replyEn: 'What a kind gift! Everyone is smiling!', boboPose: 'idle_wave' },
    ],
  },
  {
    id: 'tidy_treehouse',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Düzenli Ağaç Ev',
    titleEn: 'The Tidy Treehouse',
    valueId: 'sorumluluk',
    valueTr: 'Sorumluluk',
    valueEn: 'Responsibility',
    leafColor: '#F59B56',
    sceneId: 'rainbow_village',
    storyRole: 'companion',
    preferredWordEn: 'train',
    heroIntroTr: 'Boyadığın oyuncak dostun da yerini bulmaya hazır!',
    heroIntroEn: 'Your painted toy friend is ready to hop back to its shelf!',
    audioPrefix: 'tale_12_tidy',
    voiceDirection: 'ritmik, oyunlaştırıcı, destekleyici',
    pages: [
      {
        boboPose: 'surprised',
        age34Tr: 'Oyun bitti, boyalar ve bloklar her yerde!',
        age34En: 'Playtime is done! Toys are everywhere!',
        age57Tr: 'Bobo harika oyunlar oynadı ama yerde boya kalemleri, kitaplar ve bloklar karışık duruyordu.',
        age57En: 'Bobo had a blast playing, and now crayons, books, and blocks are scattered across the floor.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Toplama oyunu! Renkleri kutusuna koyalım!',
        age34En: 'Clean-up game! Put toys in the box!',
        age57Tr: 'Bobo toplamayı eğlenceli bir oyuna çevirdi: Önce kırmızılar sepete, sonra kitaplar rafa!',
        age57En: 'Bobo turns tidying into a game: red crayons in the cup, picture books back on the shelf!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Tertemiz oldu! Yarın hemen bulabiliriz!',
        age34En: 'All tidy! Ready for tomorrow!',
        age57Tr: 'Oda pırıl pırıl olunca Bobo kendini çok büyümüş ve gururlu hissetti!',
        age57En: 'With everything in its cozy spot, Bobo feels proud and ready for tomorrow’s play!',
      },
    ],
    hotspots: [
      { id: 'art_house', xPct: 16, yPct: 58, trLabel: 'Boya Evi', enChunk: 'Crayons go in the cup!', reactionTr: 'Tüm pastel kalemler düzenli sıraya girdi!', boboPose: 'proud_clap' },
      { id: 'book_window', xPct: 84, yPct: 58, trLabel: 'Kitap Rafı', enChunk: 'Books go on the shelf!', reactionTr: 'Masal kitapları rafa yerleşti!', boboPose: 'happy_jump' },
      { id: 'square_floor', xPct: 50, yPct: 86, trLabel: 'Oyun Meydanı', enChunk: 'Nice and clean!', reactionTr: 'Zemin tertemiz parladı!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'color_sort', labelTr: 'Renklerine göre toplayalım', labelEn: 'Sort by color', replyTr: 'Maviler maviye, sarılar sarıya! Süper hızlı bitti!', replyEn: 'Blue with blue, yellow with yellow! So fast!', boboPose: 'happy_jump' },
      { id: 'tidy_dance', labelTr: 'Dans ederek toplayalım', labelEn: 'Do a tidy-up dance', replyTr: 'Bir sağa, bir sola, oyuncaklar kutuya!', replyEn: 'Step left, step right, toys tucked in tight!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'water_drop_journey',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Minik Su Damlasının Yolculuğu',
    titleEn: 'The Little Water Drop',
    valueId: 'doga_sevgisi',
    valueTr: 'Doğa Sevgisi',
    valueEn: 'Loving Nature',
    leafColor: '#68B5E8',
    sceneId: 'ocean_cove',
    storyRole: 'companion',
    preferredWordEn: 'turtle',
    heroIntroTr: 'Boyadığın su dostun da damlayla yüzüyor!',
    heroIntroEn: 'Your painted water friend swims with the drop!',
    audioPrefix: 'tale_13_water',
    voiceDirection: 'akıcı, meraklı, serin ve ferah',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Pıt pıt! Minik su damlası buluttan düştü!',
        age34En: 'Drip, drop! A little water drop falls!',
        age57Tr: 'Minik mavi bir su damlası pamuk buluttan zıplayıp çiçeklere su verdi, sonra dereyle denize aktı.',
        age57En: 'A tiny blue water drop leaps from a fluffy cloud to water the flowers and dance to the sea.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Su çok değerli! Musluğu kapatalım!',
        age34En: 'Water is precious! Save every drop!',
        age57Tr: 'Bobo su damlasına söz verdi: Ellerimizi yıkarken musluğu boşa akıtmayacağız, doğayı koruyacağız!',
        age57En: 'Bobo makes a promise: We will turn off the tap and protect every precious drop of water!',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Su damlası güneşte parladı! Teşekkürler!',
        age34En: 'The water drop sparkles! Thank you!',
        age57Tr: 'Denizdeki tüm canlılar ve kıyıdaki çiçekler Bobo’ya sevgiyle el salladı!',
        age57En: 'All the sea creatures and flowers along the shore wave warmly to Bobo!',
      },
    ],
    hotspots: [
      { id: 'blue_sea', xPct: 48, yPct: 72, trLabel: 'Mavi Deniz', enChunk: 'Clean blue ocean!', reactionTr: 'Tertemiz deniz ışıl ışıl dalgalandı!', boboPose: 'happy_jump' },
      { id: 'starfish', xPct: 16, yPct: 88, trLabel: 'Kıyıdaki Yıldız', enChunk: 'Happy sea friend!', reactionTr: 'Deniz yıldızı sevinçle zıpladı!', boboPose: 'proud_clap' },
      { id: 'warm_sky', xPct: 19, yPct: 21, trLabel: 'Güneş', enChunk: 'Up to the clouds again!', reactionTr: 'Minik damla buhar olup bulutlara gülümsedi!', boboPose: 'surprised' },
    ],
    choices: [
      { id: 'save_water', labelTr: 'Su koruyucusu rozeti takalım', labelEn: 'Become a water protector', replyTr: 'Harika! Sen artık doğanın su koruyucususun!', replyEn: 'Hooray! You are a nature water protector!', boboPose: 'proud_clap' },
      { id: 'water_flower', labelTr: 'Kıyıdaki çiçeğe su damlası götürelim', labelEn: 'Bring a drop to a flower', replyTr: 'Çiçek hemen canlandı ve mis gibi koktu!', replyEn: 'The flower perks right up!', boboPose: 'gentle_help' },
    ],
  },
  {
    id: 'butterfly_colors',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Kelebeğin Yeni Renkleri',
    titleEn: 'The Butterfly’s Own Colors',
    valueId: 'saygi',
    valueTr: 'Farklılıklara Saygı',
    valueEn: 'Respecting Differences',
    leafColor: '#E77AA4',
    sceneId: 'whispering_forest',
    storyRole: 'hero',
    preferredWordEn: 'butterfly',
    heroIntroTr: 'Senin boyadığın kelebek kendi eşsiz renkleriyle süzülüyor!',
    heroIntroEn: 'Your painted butterfly flutters with its own unique colors!',
    audioPrefix: 'tale_14_butterfly',
    voiceDirection: 'hayran, kapsayıcı, renkli',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Ormanda her kelebeğin rengi farklı! Ne güzel!',
        age34En: 'Every butterfly has different colors! So pretty!',
        age57Tr: 'Minik kelebek kendi kanatlarının diğerlerinden farklı desenli olduğunu görünce biraz çekindi.',
        age57En: 'A little butterfly feels shy because her wings have different patterns from the others.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Senin renklerin çok özel! Hepimiz eşsiziz!',
        age34En: 'Your colors are special! We are all unique!',
        age57Tr: 'Bobo hayranlıkla baktı: Bütün çiçekler aynı renk olsaydı bahçe bu kadar güzel olur muydu?',
        age57En: 'Bobo smiles warmly: Would a garden be as lovely if every flower were the exact same color?',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Farklı renkler bir arada dans ediyor!',
        age34En: 'Different colors dance together!',
        age57Tr: 'Minik kelebek kanatlarını gururla açtı ve tüm arkadaşlarıyla gökyüzünde renkli bir dans yaptı!',
        age57En: 'The butterfly opens her wings proudly and dances in the sky with all her friends!',
      },
    ],
    hotspots: [
      { id: 'lantern_glow', xPct: 22, yPct: 48, trLabel: 'Sihirli Fener', enChunk: 'Shine in your own way!', reactionTr: 'Fener gökkuşağı ışıltıları saçtı!', boboPose: 'surprised' },
      { id: 'forest_mushrooms', xPct: 86, yPct: 58, trLabel: 'Benekli Mantar', enChunk: 'Dots and stripes are fun!', reactionTr: 'Benekli mantar neşeyle sallandı!', boboPose: 'happy_jump' },
      { id: 'clearing_path', xPct: 50, yPct: 82, trLabel: 'Orman Patikası', enChunk: 'Dance together!', reactionTr: 'Renkli yapraklar havada süzüldü!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'compliment', labelTr: 'Kelebeğe “Kanatların harika!” diyelim', labelEn: 'Say Your wings are wonderful', replyTr: 'Kelebek mutlulukla süzüldü: Teşekkür ederim!', replyEn: 'The butterfly flutters happily: Thank you!', boboPose: 'proud_clap' },
      { id: 'wing_dance', labelTr: 'Kollarımızı kanat yapıp uçalım', labelEn: 'Flap our wings and dance', replyTr: 'Pır pır pır! Bütün orman birlikte uçuyor!', replyEn: 'Flutter, flutter! Everyone dances together!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'gentle_fox_melody',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Nazik Tilkinin Melodisi',
    titleEn: 'Gentle Fox’s Melody',
    valueId: 'sevgi',
    valueTr: 'Sevgi ve Şefkat',
    valueEn: 'Kindness & Warmth',
    leafColor: '#F07468',
    sceneId: 'whispering_forest',
    storyRole: 'companion',
    preferredWordEn: 'fox',
    heroIntroTr: 'Boyadığın arkadaşın da orman konserine katıldı!',
    heroIntroEn: 'Your painted friend joins the forest concert!',
    audioPrefix: 'tale_15_fox_melody',
    voiceDirection: 'melodik, neşeli, şefkatli',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Dinle! Ormandan tatlı bir müzik geliyor!',
        age34En: 'Listen! Sweet music in the forest!',
        age57Tr: 'Nazik tilki yapraklardan küçük bir flüt yaptı ama tek başına çalarken sesi biraz cılız kaldı.',
        age57En: 'Gentle Fox crafts a leaf flute, but playing all alone sounds a little quiet.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Bobo alkış tuttu, kuşlar şarkı söyledi!',
        age34En: 'Bobo claps and birds sing along!',
        age57Tr: 'Bobo ritim tuttu, rüzgâr yaprakları hışırdattı ve orman dostları melodiyi birlikte tamamladı!',
        age57En: 'Bobo claps a gentle beat, the wind sways the leaves, and friends join the melody!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'La la la! Birlikte müzik yapmak harika!',
        age34En: 'La la la! Making music together is fun!',
        age57Tr: 'Sevgiyle çalınan melodi bütün ormanda neşe ve huzur dalgası yaydı!',
        age57En: 'Music played with love fills the whole forest with warmth and joy!',
      },
    ],
    hotspots: [
      { id: 'oak_canopy', xPct: 16, yPct: 28, trLabel: 'Şarkı Söyleyen Dallar', enChunk: 'Swish, swish, gentle rhythm!', reactionTr: 'Dallar tatlı bir ritimle sallandı!', boboPose: 'happy_jump' },
      { id: 'lantern_bell', xPct: 22, yPct: 49, trLabel: 'Işıklı Fener', enChunk: 'Ding, ding, music light!', reactionTr: 'Fener müzikle birlikte ışıltı saçtı!', boboPose: 'surprised' },
      { id: 'little_shroom', xPct: 76, yPct: 86, trLabel: 'Mantar Davul', enChunk: 'Tap, tap, soft drum!', reactionTr: 'Tıp tıp tıp! Minik mantar yumuşak bir davul oldu!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'clap_beat', labelTr: 'Yavaş ve mutlu alkış tutalım', labelEn: 'Clap a happy beat', replyTr: 'Şak şak, tıp tıp! Harika bir orkestra olduk!', replyEn: 'Clap, clap! What a wonderful forest band!', boboPose: 'proud_clap' },
      { id: 'hum_tune', labelTr: 'Yumuşacık mırıldanalım (La la la)', labelEn: 'Hum a gentle tune', replyTr: 'Mmm la la la… Bütün orman gülümsedi!', replyEn: 'La la la… The whole forest is smiling!', boboPose: 'gentle_help' },
    ],
  },

  // ==================== 4. 5 SAKİN UYKU MASALI (isBedtime: true) ====================
  {
    id: 'goodnight_moon_blanket',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'İyi Geceler Ay ve Yıldızlar',
    titleEn: 'Good Night, Moon and Stars',
    valueId: 'huzur',
    valueTr: 'Huzur',
    valueEn: 'Peacefulness',
    leafColor: '#A68CE0',
    sceneId: 'starlight_bedroom',
    storyRole: 'companion',
    preferredWordEn: 'cat',
    heroIntroTr: 'Senin boyadığın dostun da yanında mışıl mışıl esniyor…',
    heroIntroEn: 'Your painted friend yawns softly right beside you…',
    audioPrefix: 'tale_16_goodnight_moon',
    voiceDirection: 'fısıltılı, çok yavaş, sakin ninni tonu',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Oyun güneşi uyudu. Gökte ay dede çıktı…',
        age34En: 'The sun went to sleep. Hello, quiet moon…',
        age57Tr: 'Günün bütün renkleri dinlenmeye çekildi. Pencereden gümüş ay ışığı odaya yumuşacık doldu.',
        age57En: 'All the colors of the day are resting now. Soft silver moonlight fills the quiet room.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'İyi geceler oyuncaklar… İyi geceler yıldızlar…',
        age34En: 'Good night, toys… Good night, stars…',
        age57Tr: 'Bobo yumuşacık yorganını örttü, derin ve sakin bir nefes aldı. Her şey güvende ve huzurlu.',
        age57En: 'Bobo pulls up his cozy blanket and takes a slow, calm breath. Everything is safe and peaceful.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'İyi geceler Bobo… Tatlı rüyalar…',
        age34En: 'Good night, Bobo… Sweet dreams…',
        age57Tr: 'Yıldızlar ninni söylerken Bobo gözlerini kapattı. Yarın yeni renklerle uyanacağız…',
        age57En: 'While the stars hum a lullaby, Bobo closes his eyes. See you tomorrow with fresh colors…',
      },
    ],
    hotspots: [
      { id: 'moon_win', xPct: 50, yPct: 32, trLabel: 'Ay Dede', enChunk: 'Good night, gentle moon…', reactionTr: 'Ay dede yumuşacık göz kırptı…', boboPose: 'sleepy_yawn' },
      { id: 'warm_lamp', xPct: 17, yPct: 56, trLabel: 'Gece Lambası', enChunk: 'Soft warm light…', reactionTr: 'Gece lambası usulca kısıldı…', boboPose: 'sleepy_yawn' },
      { id: 'star_rug', xPct: 52, yPct: 88, trLabel: 'Yıldızlı Halı', enChunk: 'Cozy and quiet…', reactionTr: 'Oda sıcacık ve çok sakin…', boboPose: 'sleeping_blanket' },
    ],
    choices: [
      { id: 'tuck_bobo', labelTr: 'Bobo’nun yorganını örtelim', labelEn: 'Tuck Bobo under the blanket', replyTr: 'Mmm sıcacık oldu… İyi geceler arkadaşım…', replyEn: 'So warm and cozy… Good night, friend…', boboPose: 'sleeping_blanket' },
      { id: 'whisper_stars', labelTr: 'Yıldızlara fısıltıyla iyi geceler diyelim', labelEn: 'Whisper good night to stars', replyTr: 'İyi geceler yıldızlar… Tatlı rüyalar…', replyEn: 'Good night, little stars… Sweet dreams…', boboPose: 'sleepy_yawn' },
    ],
  },
  {
    id: 'sleepy_cloud_train',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Uykulu Bulut Treni',
    titleEn: 'The Sleepy Cloud Train',
    valueId: 'guven',
    valueTr: 'Güven',
    valueEn: 'Feeling Safe',
    leafColor: '#68B5E8',
    sceneId: 'cloud_observatory',
    storyRole: 'vehicle',
    preferredWordEn: 'train',
    heroIntroTr: 'Senin boyadığın tren pamuk bulutlarda sessizce süzülüyor…',
    heroIntroEn: 'Your painted train glides softly on fluffy clouds…',
    audioPrefix: 'tale_17_cloud_train',
    voiceDirection: 'yavaş, ritmik, fısıltılı çuf-çuf',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Şşş… Pamuk bulut treni yavaşça geliyor…',
        age34En: 'Shhh… The sleepy cloud train is coming…',
        age57Tr: 'Akşam olunca yumuşacık bulut treni gökyüzünden süzülür, yorulan bütün oyuncakları rüya diyarına taşır.',
        age57En: 'At bedtime, the fluffy cloud train glides quietly across the sky to carry sleepy friends to dreamland.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Çuf… çuf… Çok yavaş, çok sakin…',
        age34En: 'Choo… choo… Slow and calm…',
        age57Tr: 'Bobo yumuşak koltuğuna yerleşti, pencereden parlayan yıldızları izleyerek yavaşça esnedi.',
        age57En: 'Bobo curls up in a soft seat and yawns slowly while watching the quiet stars drift by.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Rüya istasyonuna geldik… İyi uykular…',
        age34En: 'Dream station is here… Sleep tight…',
        age57Tr: 'Bulut treni yumuşacık durdu. Herkes sıcacık yatağında güvenle uykuya daldı…',
        age57En: 'The cloud train comes to a soft stop. Everyone drifts safely into sweet dreams…',
      },
    ],
    hotspots: [
      { id: 'sleepy_moon', xPct: 72, yPct: 26, trLabel: 'Uyuyan Ay', enChunk: 'Sleepy moon smiles softly…', reactionTr: 'Ay ışığı bulutlara ninni fısıldadı…', boboPose: 'sleepy_yawn' },
      { id: 'pillow_cloud', xPct: 48, yPct: 78, trLabel: 'Yastık Bulut', enChunk: 'Soft like a pillow…', reactionTr: 'Bulut yastık gibi yumuşacık kabardı…', boboPose: 'sleeping_blanket' },
      { id: 'star_scope', xPct: 19, yPct: 70, trLabel: 'Gece Teleskobu', enChunk: 'One quiet star…', reactionTr: 'Bir yıldız daha usulca parladı…', boboPose: 'sleepy_yawn' },
    ],
    choices: [
      { id: 'slow_breath', labelTr: 'Tren gibi yavaşça nefes verelim', labelEn: 'Breathe out softly like the train', replyTr: 'Şşşş… Çok sakin ve huzurlu…', replyEn: 'Shhhh… So calm and sleepy…', boboPose: 'sleeping_blanket' },
      { id: 'wave_clouds', labelTr: 'Bulutlara iyi geceler diyelim', labelEn: 'Say good night to the clouds', replyTr: 'İyi geceler pamuk bulutlar…', replyEn: 'Good night, fluffy clouds…', boboPose: 'sleepy_yawn' },
    ],
  },
  {
    id: 'whispering_owl_lullaby',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Fısıldayan Baykuşun Ninnisi',
    titleEn: 'Whispering Owl’s Lullaby',
    valueId: 'sukunet',
    valueTr: 'Sükûnet',
    valueEn: 'Calmness',
    leafColor: '#A68CE0',
    sceneId: 'starlight_bedroom',
    storyRole: 'companion',
    preferredWordEn: 'bird',
    heroIntroTr: 'Senin boyadığın kuş dostun da pencereden ninni dinliyor…',
    heroIntroEn: 'Your painted bird friend listens to the lullaby…',
    audioPrefix: 'tale_18_owl_lullaby',
    voiceDirection: 'yumuşak, fısıltı, çok sakin',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Huuu… Pencerenin dışında nazik bir baykuş var.',
        age34En: 'Hooo… A gentle owl sits outside the window.',
        age57Tr: 'Gece olunca pencerenin önündeki dala tüneyen küçük baykuş en yumuşak ninnisini mırıldanır.',
        age57En: 'When night falls, a gentle little owl perches outside the window and hums the softest lullaby.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Göz kapakları ağırlaşıyor… Çok sakin…',
        age34En: 'Eyes getting sleepy… So calm…',
        age57Tr: 'Bobo baykuşun sakin sesini dinledikçe omuzları gevşedi, kalbi ninni ritminde yavaşladı.',
        age57En: 'As Bobo listens to the calm voice, his shoulders relax and his breath grows slow and gentle.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Teşekkürler küçük baykuş… İyi geceler…',
        age34En: 'Thank you, little owl… Good night…',
        age57Tr: 'Baykuş kanatlarını indirip gülümsedi: İyi uykular minik kâşif, rüyaların yıldızlarla dolsun…',
        age57En: 'The owl folds her wings and smiles: Sleep well, little explorer, may your dreams be starry…',
      },
    ],
    hotspots: [
      { id: 'window_stars', xPct: 48, yPct: 34, trLabel: 'Pencere Yıldızları', enChunk: 'Twinkle, twinkle, softly…', reactionTr: 'Yıldızlar usulca pırıldadı…', boboPose: 'sleepy_yawn' },
      { id: 'night_lamp', xPct: 17, yPct: 58, trLabel: 'Uyku Lambası', enChunk: 'Dim the warm lamp…', reactionTr: 'Lamba sıcacık bir uyku ışığına döndü…', boboPose: 'sleeping_blanket' },
      { id: 'floating_star', xPct: 80, yPct: 28, trLabel: 'Ninni Yıldızı', enChunk: 'Hush, little friend…', reactionTr: 'Yumuşacık bir ninni melodisi yayıldı…', boboPose: 'sleeping_blanket' },
    ],
    choices: [
      { id: 'hum_lullaby', labelTr: 'Baykuşla fısıltı ninnisi mırıldanalım', labelEn: 'Hum the soft lullaby', replyTr: 'Huuu… mmm… Gözlerimiz yavaşça kapanıyor…', replyEn: 'Hooo… mmm… Time for cozy sleep…', boboPose: 'sleeping_blanket' },
      { id: 'thank_day', labelTr: 'Güzel gün için teşekkür edelim', labelEn: 'Thank today for happy play', replyTr: 'Bugün çok güzel oynadık… Şimdi uyku vakti…', replyEn: 'Thank you for a happy day… Now time to rest…', boboPose: 'sleepy_yawn' },
    ],
  },
  {
    id: 'little_star_finds_bed',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Yatağını Bulan Minik Yıldız',
    titleEn: 'The Little Star Finds Its Bed',
    valueId: 'sefkat',
    valueTr: 'Şefkat',
    valueEn: 'Tenderness',
    leafColor: '#F8C957',
    sceneId: 'cloud_observatory',
    storyRole: 'hero',
    preferredWordEn: 'hot_air_balloon',
    heroIntroTr: 'Boyadığın gökyüzü dostu minik yıldıza eşlik ediyor…',
    heroIntroEn: 'Your painted sky friend walks the little star home…',
    audioPrefix: 'tale_19_little_star',
    voiceDirection: 'şefkatli, yavaş, yatıştırıcı',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Minik yıldız esnedi. Bulut yatağını arıyor…',
        age34En: 'Little star yawns. Time for its cloud bed…',
        age57Tr: 'Bütün akşam gökyüzünde ışıldayan minik yıldız çok yorulmuş, yumuşak bulut yatağını arıyormuş.',
        age57En: 'After twinkling all evening, a tiny star feels sleepy and looks for its soft cloud bed.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Bobo ona en yumuşak bulutu gösterdi.',
        age34En: 'Bobo shows the softest cloud.',
        age57Tr: 'Bobo elinden tutup onu en pofuduk bulutun üstüne yatırdı ve üstünü yıldız ışığıyla örttü.',
        age57En: 'Bobo gently guides it to the fluffiest cloud and tucks it in with a blanket of starlight.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Minik yıldız uyudu. Şimdi bizim uyku vaktimiz…',
        age34En: 'Little star is asleep. Good night…',
        age57Tr: 'Minik yıldız huzurla uyuyunca bütün gökyüzü tatlı bir sessizliğe büründü…',
        age57En: 'As the little star drifts off peacefully, the whole night sky grows calm and still…',
      },
    ],
    hotspots: [
      { id: 'moon_friend', xPct: 72, yPct: 26, trLabel: 'Ay Işığı', enChunk: 'Soft moonlight blanket…', reactionTr: 'Ay ışığı yumuşak bir örtü oldu…', boboPose: 'sleepy_yawn' },
      { id: 'cloud_bed', xPct: 52, yPct: 80, trLabel: 'Pofuduk Bulut', enChunk: 'Warm cloud bed…', reactionTr: 'Bulut yatağı pofuduk pofuduk kabardı…', boboPose: 'sleeping_blanket' },
      { id: 'sky_stars', xPct: 45, yPct: 18, trLabel: 'Yıldız Ailesi', enChunk: 'Sleep tight, little star…', reactionTr: 'Yıldızlar sevgiyle göz kırptı…', boboPose: 'sleepy_yawn' },
    ],
    choices: [
      { id: 'soft_blanket', labelTr: 'Minik yıldıza bulut yorganı örtelim', labelEn: 'Cover with a cloud blanket', replyTr: 'Yumuşacık… Minik yıldız hemen uyudu…', replyEn: 'So soft… The little star is fast asleep…', boboPose: 'sleeping_blanket' },
      { id: 'calm_wish', labelTr: 'Tatlı rüyalar dileyelim', labelEn: 'Wish sweet dreams', replyTr: 'Tatlı rüyalar minik yıldız, tatlı rüyalar sana…', replyEn: 'Sweet dreams, little star, sweet dreams to you…', boboPose: 'sleeping_blanket' },
    ],
  },
  {
    id: 'dream_lantern_pond',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Rüya Feneri Göleti',
    titleEn: 'The Dream Lantern Pond',
    valueId: 'dinginlik',
    valueTr: 'Dinginlik',
    valueEn: 'Serenity',
    leafColor: '#7FB685',
    sceneId: 'starlight_bedroom',
    storyRole: 'vehicle',
    preferredWordEn: 'boat',
    heroIntroTr: 'Senin boyadığın küçük tekne rüya ışığıyla süzülüyor…',
    heroIntroEn: 'Your painted little boat floats gently with dreamlight…',
    audioPrefix: 'tale_20_dream_pond',
    voiceDirection: 'dingin, su gibi akıcı, fısıltılı',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Sakin gölette minik sarı fenerler yüzüyor…',
        age34En: 'Tiny warm lanterns float on the calm water…',
        age57Tr: 'Gece masalında her güzel anı küçük bir kâğıt fenere dönüşür ve durgun gölette yavaşça süzülür.',
        age57En: 'In the bedtime tale, every happy memory turns into a tiny paper lantern drifting on still water.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Bir fener senin boyadığın resim için parlıyor…',
        age34En: 'One warm lantern shines for your painting…',
        age57Tr: 'Bobo bugün boyadığın renkleri fenerin içine koydu; yumuşak altın ışık yavaşça salındı.',
        age57En: 'Bobo places the colors you painted today inside a lantern, glowing soft and gold.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Gölet çok sakin… İyi geceler, tatlı uykular…',
        age34En: 'All is still… Good night, sweet dreams…',
        age57Tr: 'Altın ışıklar yavaşça süzülürken Bobo derin bir uykuya daldı. Yarın yeniden oynayacağız…',
        age57En: 'As the golden lights drift gently away, Bobo falls fast asleep. See you tomorrow…',
      },
    ],
    hotspots: [
      { id: 'lantern_glow', xPct: 17, yPct: 56, trLabel: 'Rüya Feneri', enChunk: 'Soft golden dreamlight…', reactionTr: 'Altın fener huzurla salındı…', boboPose: 'sleepy_yawn' },
      { id: 'moon_beam', xPct: 50, yPct: 32, trLabel: 'Gümüş Ay', enChunk: 'Quiet silver moon…', reactionTr: 'Ay ışığı odayı ninni gibi sardı…', boboPose: 'sleeping_blanket' },
      { id: 'star_spark', xPct: 80, yPct: 26, trLabel: 'Gece Yıldızı', enChunk: 'Sweet dreams tonight…', reactionTr: 'Yıldız tatlı rüyalar fısıldadı…', boboPose: 'sleeping_blanket' },
    ],
    choices: [
      { id: 'float_lantern', labelTr: 'Bugünün güzel anısını fenere koyalım', labelEn: 'Place today’s joy in the lantern', replyTr: 'Fener sıcacık parladı ve huzurla süzüldü…', replyEn: 'The lantern glows warm and floats gently…', boboPose: 'sleeping_blanket' },
      { id: 'close_eyes', labelTr: 'Bobo ile gözlerimizi dinlendirelim', labelEn: 'Rest our eyes with Bobo', replyTr: 'İyi geceler canım arkadaşım… Mışıl mışıl uyu…', replyEn: 'Good night, dear friend… Sleep peacefully…', boboPose: 'sleeping_blanket' },
    ],
  },
]);

/**
 * Stüdyo masalları (src/assets-pack/studio-drops/<drop>/*.json → studio-manifest.js): çalışma anında eklenir.
 * Sayfa sayısı serbesttir (3–6); sayfa kendi sahnesini (sceneId), sıcak nokta kendi sahnesini seçebilir.
 */
const DROP_TALES = [];
const REQ = ['id', 'titleTr', 'titleEn', 'valueId', 'valueTr', 'valueEn', 'sceneId', 'pages'];
function validateTale(t) {
  const err = [];
  if (!t || typeof t !== 'object') return ['masal nesnesi değil'];
  REQ.forEach((k) => { if (t[k] == null || t[k] === '') err.push(`eksik alan: ${k}`); });
  if (t.id && !/^[a-z0-9_]+$/.test(t.id)) err.push('id yalnız küçük harf, rakam ve _');
  if (Array.isArray(t.pages)) {
    if (t.pages.length < 3 || t.pages.length > 6) err.push('3–6 sayfa olmalı');
    t.pages.forEach((pg, i) => ['age34Tr', 'age34En', 'age57Tr', 'age57En'].forEach((k) => { if (!pg || !pg[k]) err.push(`sayfa ${i + 1}: ${k} eksik`); }));
  } else if (t.pages != null) err.push('pages dizi olmalı');
  (t.hotspots || []).forEach((h, i) => { if (!h.id || !(h.xPct >= 0 && h.xPct <= 100) || !(h.yPct >= 0 && h.yPct <= 100) || !h.enChunk) err.push(`sıcak nokta ${i + 1} eksik/yanlış`); });
  if ((t.choices || []).length && (t.choices.length !== 2 || t.choices.some((c) => !c.id || !c.labelTr || !c.replyEn))) err.push('2 tam seçenek olmalı');
  return err;
}
function registerTales(list) {
  const added = [];
  (list || []).forEach((t) => {
    if (validateTale(t).length) return;
    if (PLAYABLE_TALES_20.some((x) => x.id === t.id) || DROP_TALES.some((x) => x.id === t.id)) return;
    DROP_TALES.push(Object.freeze({ category: 'courage', isBedtime: false, storyRole: 'hero', hotspots: [], choices: [], ...t }));
    added.push(t.id);
  });
  return added;
}
function allTales() {
  return [...PLAYABLE_TALES_20, ...DROP_TALES];
}
function getTaleById(id) {
  return PLAYABLE_TALES_20.find((t) => t.id === id) || DROP_TALES.find((t) => t.id === id) || PLAYABLE_TALES_20[0];
}

if (typeof window !== 'undefined') {
  window.BDS_PLAYABLE_TALES = {
    TALE_CATEGORIES,
    PLAYABLE_TALES_20,
    DROP_TALES,
    getTaleById,
    registerTales,
    validateTale,
    allTales,
  };
}

})();

// ---- paket-3-etkilesimli-masallar/story-scenes.js ----
(function(){'use strict';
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

const STORY_SCENE_VIEWBOX = Object.freeze({ width: 800, height: 450 });

const STORY_SCENES = Object.freeze({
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

function getStoryScene(sceneId) {
  return STORY_SCENES[sceneId] || STORY_SCENES.sunny_meadow;
}

/**
 * Verilen sahneyi tek başına veya Magic Loop eseri + Bobo pozu ile birlikte
 * kendi kendine yeten SVG olarak üretir.
 * @param {string} sceneId
 * @param {{ uid?: string, creation?: { id?: string, svgDataUrl?: string, wordTr?: string } | null, boboSvgDataUrl?: string | null }} [options]
 */
function renderStorySceneSvg(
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

})();

// ---- paket-3-etkilesimli-masallar/story-engine.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 3: Etkileşimli Masal & Magic Loop Hikâye Motoru
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/story-engine.js
 *
 * Saf (pure) durum ve köprü fonksiyonları:
 * - yas-uyum.js uyumu (age <= 4 kısa ritmik metin & 2 büyük hotspot; age >= 5 zengin metin & 3 hotspot)
 * - sure.js & zaman.js uyumu (gün batımı / gece fazında 5 sakin Uyku Masalını öne çıkarır)
 * - Paket 2 Magic Loop köprüsü (çocuğun boyadığı eseri masala kahraman/araç/dost olarak yerleştirir)
 * - agac.js İyilik Ağacı yaprak ödülü (masal bitince değer yaprağı verisi üretir)
 */

const { allTales, getTaleById }=window.BDS_PLAYABLE_TALES;
const { pickStoryCreation }=window.BDS_MAGIC_LOOP;

/**
 * zaman.js ve sure.js fazına göre önerilen masal listesini döndürür.
 * Gün batımı ('set') veya uyku vakti ('done' / 'evening') iken 5 sakin Uyku Masalı öne çıkar.
 * @param {{ sunPhase?: string, timePart?: string, bedtimeOnly?: boolean }} [options]
 */
function getRecommendedTales({
  sunPhase = 'high',
  timePart = 'day',
  bedtimeOnly = false,
} = {}) {
  if (bedtimeOnly) {
    return allTales().filter((t) => t.isBedtime);
  }
  const preferBedtime = sunPhase === 'set' || sunPhase === 'done' || timePart === 'evening';
  const ALL = allTales();
  if (!preferBedtime) return [...ALL];

  const bedtime = ALL.filter((t) => t.isBedtime);
  const daytime = ALL.filter((t) => !t.isBedtime);
  return [...bedtime, ...daytime];
}

/**
 * yas-uyum.js: Yaşa göre o sayfanın TR/EN metnini döndürür.
 * @param {{ age34Tr: string, age34En: string, age57Tr: string, age57En: string, boboPose: string }} page
 * @param {number} [age]
 */
function getAgeText(page, age = 5) {
  if (!page) return { tr: '', en: '', boboPose: 'idle_wave' };
  const isMini = age <= 4;
  return {
    tr: isMini ? page.age34Tr : page.age57Tr,
    en: isMini ? page.age34En : page.age57En,
    boboPose: page.boboPose || 'idle_wave',
  };
}

/**
 * yas-uyum.js: 3–4 yaş için en belirgin 2 sıcak noktayı, 5–7 yaş için 3'ünü birden verir.
 * @param {any} tale
 * @param {number} [age]
 * @returns {{ id: string, xPct: number, yPct: number, trLabel: string, enChunk: string, reactionTr: string, boboPose: string }[]}
 */
function getAgeHotspots(tale, age = 5) {
  const list = tale?.hotspots || [];
  return age <= 4 ? list.slice(0, 2) : list;
}

/**
 * Masal için çocuğun boyadığı en uygun Magic Loop eserini seçer ve
 * kişiselleştirilmiş karşılama cümlesini üretir.
 * @param {any} tale
 * @param {any[]} [paintedCreations]
 */
function resolveStoryHero(tale, paintedCreations = []) {
  const creation = pickStoryCreation(paintedCreations, {
    wordEn: tale?.preferredWordEn,
    storyRole: tale?.storyRole,
  });

  if (!creation) {
    return {
      creation: null,
      introTr: null,
      introEn: null,
    };
  }

  const mainColorEn = creation.dominantColors?.[0] || 'colorful';
  return {
    creation,
    introTr: `Bak! Senin boyadığın ${creation.wordTr} bu masala geldi!`,
    introEn: `Look! Your ${mainColorEn} ${creation.wordEn} joined the story!`,
  };
}

/**
 * Yeni oynanabilir masal oturumu başlatır.
 * @param {string} taleId
 * @param {{ age?: number, paintedCreations?: any[] }} [options]
 */
function createStorySession(taleId, { age = 5, paintedCreations = [] } = {}) {
  const tale = getTaleById(taleId);
  const hero = resolveStoryHero(tale, paintedCreations);
  const page = tale.pages[0];
  const text = getAgeText(page, age);

  return {
    taleId: tale.id,
    tale,
    age,
    pageIndex: 0,
    totalPages: tale.pages.length,
    heroCreation: hero.creation,
    heroIntroTr: hero.introTr,
    heroIntroEn: hero.introEn,
    boboPose: text.boboPose,
    discoveredHotspots: /** @type {string[]} */ ([]),
    selectedChoiceId: /** @type {string | null} */ (null),
    reactionTr: hero.introTr,
    reactionEn: hero.introEn,
    completed: false,
    kindnessLeaf: /** @type {any} */ (null),
  };
}

/**
 * Sahnedeki bir sıcak noktaya (hotspot) dokunulduğunda oturum durumunu günceller.
 * @param {any} session
 * @param {string} hotspotId
 */
function tapHotspot(session, hotspotId) {
  const hs = (session.tale.hotspots || []).find((h) => h.id === hotspotId);
  if (!hs) return session;

  const discovered = session.discoveredHotspots.includes(hotspotId)
    ? session.discoveredHotspots
    : [...session.discoveredHotspots, hotspotId];

  return {
    ...session,
    discoveredHotspots: discovered,
    boboPose: hs.boboPose || session.boboPose,
    reactionTr: hs.reactionTr,
    reactionEn: hs.enChunk,
  };
}

/**
 * Çocuğun 2 seçenekli masal kararını (choice) işler.
 * @param {any} session
 * @param {string} choiceId
 */
function chooseBranch(session, choiceId) {
  const ch = (session.tale.choices || []).find((c) => c.id === choiceId);
  if (!ch) return session;

  return {
    ...session,
    selectedChoiceId: ch.id,
    boboPose: ch.boboPose || 'proud_clap',
    reactionTr: ch.replyTr,
    reactionEn: ch.replyEn,
  };
}

/**
 * Bir sonraki sayfaya geçer; son sayfada masalı tamamlayıp agac.js için
 * İyilik Ağacı yaprak ödülü (`kindnessLeaf`) üretir.
 * @param {any} session
 */
function advancePage(session) {
  const nextIndex = session.pageIndex + 1;
  if (nextIndex < session.totalPages) {
    const page = session.tale.pages[nextIndex];
    const text = getAgeText(page, session.age);
    return {
      ...session,
      pageIndex: nextIndex,
      boboPose: text.boboPose,
      reactionTr: null,
      reactionEn: null,
    };
  }

  return {
    ...session,
    completed: true,
    boboPose: session.tale.isBedtime ? 'sleeping_blanket' : 'celebrate_dance',
    kindnessLeaf: {
      taleId: session.tale.id,
      valueId: session.tale.valueId,
      valueTr: session.tale.valueTr,
      valueEn: session.tale.valueEn,
      leafColor: session.tale.leafColor,
      earnedAt: Date.now(),
      messageTr: `İyilik Ağacında yeni bir "${session.tale.valueTr}" yaprağı açtı!`,
      messageEn: `A new ${session.tale.valueEn} leaf bloomed on your Kindness Tree!`,
    },
  };
}

if (typeof window !== 'undefined') {
  window.BDS_STORY_ENGINE = {
    getRecommendedTales,
    getAgeText,
    getAgeHotspots,
    resolveStoryHero,
    createStorySession,
    tapHotspot,
    chooseBranch,
    advancePage,
  };
}

})();

// ---- paket-4-duygu-ebeveyn/emotion-regulation-engine.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 4: Duygu Regülasyonu Motoru
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/emotion-regulation-engine.js
 *
 * - 5 Temel Duygu Pusulası (EMOTION_COMPASS) -> Bobo pozu + somut sakinleşme oyunu eşlemesi
 * - Nefes Balonu (4sn al / 4sn ver, yas-uyum.js ile 3-4 yaş 2 nefes, 5-7 yaş 3 nefes)
 * - Öfke Karalama -> Sihirli Süpürge ile Gökkuşağı (Canvas & SVG)
 */

const EMOTION_COMPASS = Object.freeze([
  {
    id: 'mutlu',
    trName: 'Mutlu',
    enName: 'Happy',
    colorHex: '#F8C957',
    boboPose: 'happy_jump',
    toolId: 'celebrate',
    boboTr: 'Ne harika! Mutluluğunu resme ya da dansa dökebilirsin!',
    boboEn: 'I am happy! Let us paint or dance!',
  },
  {
    id: 'uzgun',
    trName: 'Üzgün',
    enName: 'Sad',
    colorHex: '#68B5E8',
    boboPose: 'gentle_help',
    toolId: 'breath_balloon',
    boboTr: 'Üzgün hissetmek çok normal. Birlikte sakin bir nefes balonu şişirelim mi?',
    boboEn: 'It is okay to feel sad. Let us breathe together.',
  },
  {
    id: 'kizgin',
    trName: 'Kızgın',
    enName: 'Angry',
    colorHex: '#F07468',
    boboPose: 'gentle_help',
    toolId: 'scribble_rainbow',
    boboTr: 'İçinde bir fırtına var gibi! Önce kağıdı özgürce karala, sonra gökkuşağına çevirelim!',
    boboEn: 'Let the storm out, then sweep it into a rainbow!',
  },
  {
    id: 'korkmus',
    trName: 'Korkmuş',
    enName: 'Scared',
    colorHex: '#A68CE0',
    boboPose: 'gentle_help',
    toolId: 'breath_balloon',
    boboTr: 'Ben yanındayım ve güvendesin. Yavaşça nefes alalım, kalbimiz sakinleşsin.',
    boboEn: 'You are safe with me. Breathe in slowly…',
  },
  {
    id: 'heyecanli',
    trName: 'Çok Heyecanlı',
    enName: 'Excited',
    colorHex: '#F59B56',
    boboPose: 'surprised',
    toolId: 'breath_balloon',
    boboTr: 'Kalbimiz pır pır ediyor! Üç yumuşak nefesle enerjimizi dengeleyelim.',
    boboEn: 'So much energy! Let us take slow balloon breaths.',
  },
]);

const BREATH_BALLOON_CONFIG = Object.freeze({
  inhaleSeconds: 4,
  exhaleSeconds: 4,
  cyclesByAge: {
    mini: 2, // 3-4 yaş (yas-uyum.js)
    big: 3,  // 5-7 yaş
  },
  triggers: ['uzgun', 'korkmus', 'heyecanli'],
  cues: {
    idleTr: 'Balona basılı tut ve yavaşça nefes al…',
    idleEn: 'Hold the balloon and breathe in slowly…',
    inhaleTr: 'Derin nefes al… Balon kocaman şişiyor…',
    inhaleEn: 'Breathe in slowly… 1, 2, 3, 4…',
    exhaleTr: 'Şimdi yavaşça bırak… Balon gökyüzüne süzülüyor…',
    exhaleEn: 'Breathe out gently… Let it float…',
    doneTr: 'Harika! Kalbin yumuşacık sakinleşti. Bobo sana kocaman sarılıyor!',
    doneEn: 'Wonderful! I feel calm now! Big bear hug!',
  },
});

const SCRIBBLE_RAINBOW_CONFIG = Object.freeze({
  triggers: ['kizgin'],
  stormColors: ['#F07468', '#D9574B', '#F59B56', '#3D322C'],
  rainbowColors: ['#F07468', '#F59B56', '#F8C957', '#7FB685', '#68B5E8', '#A68CE0'],
  promptTr: 'Öfkeni kâğıda özgürce karala; hazır olunca Sihirli Süpürgeye dokun!',
  promptEn: 'Scribble freely, then tap the magic broom!',
  broomActionTr: 'Sihirli Süpürge (Gökkuşağına Çevir)',
  broomActionEn: 'Turn scribbles into a rainbow!',
  afterSweepTr: 'Fırtına geçti, gökkuşağı açtı! Kalbin artık daha hafif.',
  afterSweepEn: 'The storm has passed — look, a calm rainbow!',
});

/**
 * @param {number} [age]
 */
function createBreathSession(age = 5) {
  const totalCycles =
    age <= 4 ? BREATH_BALLOON_CONFIG.cyclesByAge.mini : BREATH_BALLOON_CONFIG.cyclesByAge.big;
  return {
    age,
    completedCycles: 0,
    totalCycles,
    isDone: false,
    boboPose: 'gentle_help',
  };
}

/**
 * @param {{ age: number, completedCycles: number, totalCycles: number, isDone: boolean, boboPose: string }} session
 */
function advanceBreathCycle(session) {
  const next = Math.min(session.totalCycles, session.completedCycles + 1);
  const isDone = next >= session.totalCycles;
  return {
    ...session,
    completedCycles: next,
    isDone,
    boboPose: isDone ? 'proud_clap' : 'gentle_help',
  };
}

/**
 * Sıcak resimli kitap stilinde organik Nefes Balonu SVG üretir (viewBox 0 0 260 280).
 * @param {{ scale?: number, holding?: boolean, uid?: string }} [options]
 */
function renderBreathBalloonSvg({ scale = 0.72, holding = false, uid = 'balloon' } = {}) {
  const clamped = Math.max(0.55, Math.min(1.22, scale));
  const label = holding ? 'Nefes Al…' : 'Yavaşça Bırak';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 280" role="img" aria-label="Bobo Nefes Balonu">
    <defs>
      <radialGradient id="${uid}_bg" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#A8DCFA"/>
        <stop offset="55%" stop-color="#68B5E8"/>
        <stop offset="100%" stop-color="#4A86C8"/>
      </radialGradient>
      <radialGradient id="${uid}_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFF4B8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="130" cy="118" r="108" fill="url(#${uid}_halo)"/>
    <g transform="translate(130, 126) scale(${clamped.toFixed(3)}) translate(-130, -126)">
      <!-- Balloon string -->
      <path d="M130 202 C122 224 140 242 128 266" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Knot -->
      <path d="M122 198 L138 198 L133 207 L127 207 Z" fill="#4A86C8" stroke="#3D322C" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Organic storybook balloon body -->
      <path d="M130 34 C82 34 52 72 56 120 C60 162 94 192 130 198 C166 192 200 162 204 120 C208 72 178 34 130 34 Z" fill="url(#${uid}_bg)" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <!-- Watercolor highlight -->
      <path d="M96 66 C82 78 76 96 78 114" fill="none" stroke="#FFF9EE" stroke-width="7" stroke-linecap="round" opacity="0.65"/>
      <circle cx="84" cy="128" r="4.5" fill="#FFF9EE" opacity="0.65"/>
      <!-- Gentle smiling face on balloon -->
      <circle cx="112" cy="114" r="4.5" fill="#3D322C"/>
      <circle cx="148" cy="114" r="4.5" fill="#3D322C"/>
      <path d="M120 128 Q130 138 140 128" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="98" cy="126" rx="7" ry="4.5" fill="#F07468" opacity="0.38"/>
      <ellipse cx="162" cy="126" rx="7" ry="4.5" fill="#F07468" opacity="0.38"/>
      <text x="130" y="164" text-anchor="middle" font-family="Outfit, sans-serif" font-size="14" font-weight="700" fill="#FFF9EE">${label}</text>
    </g>
  </svg>`;
}

/**
 * Öfke Karalama tuvalini tek dokunuşta yumuşak resimli kitap gökkuşağına dönüştürür.
 * @param {HTMLCanvasElement | null} canvasEl
 */
function sweepCanvasToRainbow(canvasEl) {
  if (!canvasEl) return false;
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return false;

  const w = canvasEl.width;
  const h = canvasEl.height;

  // Warm paper backdrop
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#FFF9EE';
  ctx.fillRect(0, 0, w, h);

  // Soft pastel rainbow arcs
  const baseRadius = Math.min(w * 0.42, h * 0.82);
  SCRIBBLE_RAINBOW_CONFIG.rainbowColors.forEach((col, i) => {
    ctx.beginPath();
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(12, Math.round(h * 0.068));
    ctx.lineCap = 'round';
    ctx.arc(w / 2, h + 16, Math.max(24, baseRadius - i * (h * 0.072)), Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  });

  // Fluffy storybook clouds at both ends
  const drawCloud = (cx, cy) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#3D322C';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx - 22, cy, 18, 0, Math.PI * 2);
    ctx.arc(cx, cy - 10, 22, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy, 18, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(w * 0.2, h - 18);
  drawCloud(w * 0.8, h - 18);

  return true;
}

if (typeof window !== 'undefined') {
  window.BDS_EMOTION_REGULATION = {
    EMOTION_COMPASS,
    BREATH_BALLOON_CONFIG,
    SCRIBBLE_RAINBOW_CONFIG,
    createBreathSession,
    advanceBreathCycle,
    renderBreathBalloonSvg,
    sweepCanvasToRainbow,
  };
}

})();

// ---- paket-4-duygu-ebeveyn/bedtime-ritual.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 4: Ağlatmayan Ekran Kapanışı ("Bobo'yu Uyut")
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/bedtime-ritual.js
 *
 * sure.js phase === 'done' olduğunda sert kilit ekranı yerine çocuğun
 * 3 şefkatli adımla Bobo'yu uyutup mutlu vedalaşmasını sağlar.
 */

const BEDTIME_RITUAL_STEPS = Object.freeze([
  {
    id: 'pajamas',
    stepNo: 1,
    actionTr: 'Yıldızlı pijamasını ve uyku şapkasını giydir',
    actionEn: 'Put on starry pajamas',
    boboSaysTr: 'Mmm, yıldızlı pijamam ve şapkam çok yumuşacık…',
    boboSaysEn: 'My starry pajamas are so soft…',
    svgTargetId: 'ritual-pajama-layer',
  },
  {
    id: 'blanket',
    stepNo: 2,
    actionTr: 'Yıldızlı yorganını üstüne ört',
    actionEn: 'Tuck in the starry blanket',
    boboSaysTr: 'Sıcacık oldu… Teşekkür ederim canım arkadaşım…',
    boboSaysEn: 'So warm and cozy… Thank you, friend…',
    svgTargetId: 'ritual-blanket-layer',
  },
  {
    id: 'dim_lamp',
    stepNo: 3,
    actionTr: 'Gece lambasını kıs ve iyi geceler de',
    actionEn: 'Dim the lamp and say good night',
    boboSaysTr: 'İyi geceler… Yarın yeni renklerle görüşürüz…',
    boboSaysEn: 'Good night! See you tomorrow!',
    svgTargetId: 'ritual-lamp-glow',
  },
]);

const BEDTIME_CLOSING_COPY = Object.freeze({
  introTr: 'Oyun güneşi uyudu! Şimdi 3 adımda Bobo’yu mışıl mışıl uyutalım.',
  introEn: 'The play sun is sleeping! Let us tuck Bobo into bed.',
  doneTr: 'Bobo mışıl mışıl uyudu! Harika oynadın, yarın yeni renklerle görüşürüz.',
  doneEn: 'Bobo is fast asleep! Good night, see you tomorrow!',
});

/**
 * @returns {{ completedStepIds: string[], isAllAsleep: boolean, lastMessageTr: string, lastMessageEn: string }}
 */
function createBedtimeRitualSession() {
  return {
    completedStepIds: /** @type {string[]} */ ([]),
    isAllAsleep: false,
    lastMessageTr: BEDTIME_CLOSING_COPY.introTr,
    lastMessageEn: BEDTIME_CLOSING_COPY.introEn,
  };
}

/**
 * @param {{ completedStepIds: string[], isAllAsleep: boolean, lastMessageTr: string, lastMessageEn: string }} session
 * @param {string} stepId
 */
function completeRitualStep(session, stepId) {
  const step = BEDTIME_RITUAL_STEPS.find((s) => s.id === stepId);
  if (!step) return session;

  const nextIds = session.completedStepIds.includes(stepId)
    ? session.completedStepIds
    : [...session.completedStepIds, stepId];
  const isAllAsleep = nextIds.length >= BEDTIME_RITUAL_STEPS.length;

  return {
    completedStepIds: nextIds,
    isAllAsleep,
    lastMessageTr: isAllAsleep ? BEDTIME_CLOSING_COPY.doneTr : step.boboSaysTr,
    lastMessageEn: isAllAsleep ? BEDTIME_CLOSING_COPY.doneEn : step.boboSaysEn,
  };
}

/**
 * Canlı DOM'daki bedtime-ritual-scene.svg katman opaklıklarını oturum durumuna göre günceller.
 * @param {SVGElement | HTMLElement | null} svgRoot
 * @param {{ completedStepIds: string[], isAllAsleep: boolean }} session
 */
function applyRitualToSvg(svgRoot, session) {
  if (!svgRoot) return;
  const has = (id) => session.completedStepIds.includes(id);

  const setOp = (id, val) => {
    const el = svgRoot.querySelector(`#${id}`);
    if (el) el.setAttribute('opacity', String(val));
  };

  setOp('ritual-pajama-layer', has('pajamas') ? 1 : 0);
  setOp('ritual-blanket-layer', has('blanket') ? 1 : 0.22);
  setOp('ritual-lamp-glow', has('dim_lamp') ? 0.24 : 1);
  setOp('ritual-stars-layer', has('dim_lamp') ? 1 : 0.55);
  setOp('ritual-night-veil', has('dim_lamp') ? 0.28 : 0);
  setOp('ritual-eyes-awake', session.isAllAsleep ? 0 : 1);
  setOp('ritual-eyes-asleep', session.isAllAsleep ? 1 : 0);
  setOp('ritual-zzz-layer', session.isAllAsleep ? 1 : 0);
}

if (typeof window !== 'undefined') {
  window.BDS_BEDTIME_RITUAL = {
    BEDTIME_RITUAL_STEPS,
    BEDTIME_CLOSING_COPY,
    createBedtimeRitualSession,
    completeRitualStep,
    applyRitualToSvg,
  };
}

})();

// ---- paket-4-duygu-ebeveyn/dinner-cards-30.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 4: 30 Günlük Akşam Sofrası Sohbet Kartları
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/dinner-cards-30.js
 *
 * 20 MEB değerine ve günlük İngilizce kalıplara bağlı 30 özgün aile sohbet kartı.
 * Ebeveyn kapısının arkasında günlük öneri ve 1 dakikalık ekran-dışı oyun sunar.
 */

const DINNER_CARDS_30 = Object.freeze([
  { day: 1, valueId: 'paylasma', valueTr: 'Paylaşma', valueEn: 'Sharing', wordEn: 'apple', wordTr: 'elma', tableQuestionTr: 'Bugün sevdiğin bir şeyi biriyle paylaşsan ne seçerdin?', oneMinGameTr: 'Masadaki meyveyi "Let us share!" diyerek bölüşün.', chunkEn: 'Let us share!', parentTipTr: 'Paylaşmanın zorunlu değil keyifli bir seçim olduğunu hissettirin.' },
  { day: 2, valueId: 'yardimseverlik', valueTr: 'Yardımseverlik', valueEn: 'Helping', wordEn: 'help', wordTr: 'yardım', tableQuestionTr: 'Bugün kime küçük bir yardım eli uzattın ya da uzatmak isterdin?', oneMinGameTr: 'Masadan bir kaşığı uzatırken "I can help!" deyin.', chunkEn: 'I can help!', parentTipTr: 'Çocuğun küçük katkılarını fark edip somutça övün.' },
  { day: 3, valueId: 'nezaket', valueTr: 'Nezaket', valueEn: 'Kindness', wordEn: 'please', wordTr: 'lütfen', tableQuestionTr: 'Sence “Lütfen” ve “Teşekkür ederim” deyince insanların kalbi nasıl hisseder?', oneMinGameTr: 'Su isterken gülümseyerek "Water, please!" deneyin.', chunkEn: 'Please and thank you!', parentTipTr: 'Gün içinde çocuğa sık sık teşekkür ederek model olun.' },
  { day: 4, valueId: 'empati', valueTr: 'Empati', valueEn: 'Empathy', wordEn: 'hug', wordTr: 'sarılma', tableQuestionTr: 'Bir arkadaşın oyuncağını kaybetse onu rahatlatmak için ne yapardın?', oneMinGameTr: '10 saniyelik kocaman bir aile ayı sarılması yapın.', chunkEn: 'Are you okay?', parentTipTr: 'Önce duyguyu adlandırmak empati kasını güçlendirir.' },
  { day: 5, valueId: 'sabir', valueTr: 'Sabır', valueEn: 'Patience', wordEn: 'seed', wordTr: 'tohum', tableQuestionTr: 'Beklemek zorunda kaldığında vaktin daha keyifli geçmesi için ne düşünürsün?', oneMinGameTr: 'Birlikte 5’e kadar yavaşça sayıp derin nefes alın.', chunkEn: 'Wait and grow!', parentTipTr: 'Bekleme anlarını küçük hayal oyunlarına çevirin.' },
  { day: 6, valueId: 'cesaret', valueTr: 'Cesaret', valueEn: 'Courage', wordEn: 'brave', wordTr: 'cesur', tableQuestionTr: 'İlk kez denediğinde biraz heyecanlandığın ama başardığın ne var?', oneMinGameTr: 'Süper kahraman duruşu yapıp "I am brave!" deyin.', chunkEn: 'I can try!', parentTipTr: 'Korkusuzluğu değil, korkuya rağmen denemeyi övün.' },
  { day: 7, valueId: 'durustluk', valueTr: 'Dürüstlük', valueEn: 'Honesty', wordEn: 'truth', wordTr: 'doğru', tableQuestionTr: 'Yanlışlıkla bir şey döküldüğünde doğruyu söylemek neden güzeldir?', oneMinGameTr: '“Hata yaptım ama düzeltebilirim” cümlesini gülümseyerek tekrarlayın.', chunkEn: 'I tell the truth!', parentTipTr: 'Doğruyu söylediğinde kızmak yerine dürüstlüğünü takdir edin.' },
  { day: 8, valueId: 'sorumluluk', valueTr: 'Sorumluluk', valueEn: 'Responsibility', wordEn: 'tidy', wordTr: 'düzenli', tableQuestionTr: 'Evde yalnızca senin süper gücün olan küçük görev hangisi olsun?', oneMinGameTr: 'Yemek sonrası 2 tabağı mutfağa "Time to tidy!" diyerek taşıyın.', chunkEn: 'Time to tidy up!', parentTipTr: 'Yaşına uygun tek bir net görev özgüven kazandırır.' },
  { day: 9, valueId: 'doga_sevgisi', valueTr: 'Doğa Sevgisi', valueEn: 'Nature', wordEn: 'tree', wordTr: 'ağaç', tableQuestionTr: 'Bir ağaç ya da çiçek konuşabilse bugün bize ne söylerdi?', oneMinGameTr: 'Pencereden dışarı bakıp 3 doğal şey sayın (tree, cloud, bird).', chunkEn: 'Love our trees!', parentTipTr: 'Evdeki bir bitkiyi sulama sorumluluğunu birlikte paylaşın.' },
  { day: 10, valueId: 'saygi', valueTr: 'Farklılıklara Saygı', valueEn: 'Respect', wordEn: 'rainbow', wordTr: 'gökkuşağı', tableQuestionTr: 'Herkesin en sevdiği renk farklı! Masamızda hangi renkler var?', oneMinGameTr: 'Herkes en sevdiği rengi İngilizce söylesin ("I like green!").', chunkEn: 'We are all special!', parentTipTr: 'Farklı tercihleri zenginlik olarak kutlayın.' },
  { day: 11, valueId: 'is_birligi', valueTr: 'İş Birliği', valueEn: 'Teamwork', wordEn: 'team', wordTr: 'takım', tableQuestionTr: 'Tek başına zor olan ama birlikte yapınca kolaylaşan ne var?', oneMinGameTr: 'İki kişi el ele tutuşup peçeteleri birlikte masaya dizin.', chunkEn: 'We are a great team!', parentTipTr: '“Sen yaptın” kadar “Birlikte başardık” dilini kullanın.' },
  { day: 12, valueId: 'sukran', valueTr: 'Şükran', valueEn: 'Gratitude', wordEn: 'thank you', wordTr: 'teşekkür', tableQuestionTr: 'Bugün seni en çok gülümseten küçük an hangisiydi?', oneMinGameTr: 'Sırayla bugünden 1 güzel şey söyleyip "Thank you, today!" deyin.', chunkEn: 'Thank you for today!', parentTipTr: 'Akşam şükran rutini uykuya geçişi belirgin biçimde yumuşatır.' },
  { day: 13, valueId: 'sevgi', valueTr: 'Sevgi', valueEn: 'Love', wordEn: 'heart', wordTr: 'kalp', tableQuestionTr: 'Sevgini sözsüz olarak nasıl gösterebilirsin?', oneMinGameTr: 'Parmaklarla havada kalp çizip birbirinize gönderin.', chunkEn: 'I love you!', parentTipTr: 'Koşulsuz sevgiyi oyun ve temasla sık sık hatırlatın.' },
  { day: 14, valueId: 'merak', valueTr: 'Merak ve Keşif', valueEn: 'Curiosity', wordEn: 'star', wordTr: 'yıldız', tableQuestionTr: 'Bugün aklına gelen en ilginç “Neden?” sorusu neydi?', oneMinGameTr: 'Masadaki bir nesneye büyüteç gibi bakıp 3 özelliğini bulun.', chunkEn: 'Look and wonder!', parentTipTr: 'Cevabı bilmediğinizde “Birlikte araştıralım” demek merakı besler.' },
  { day: 15, valueId: 'azim', valueTr: 'Azim', valueEn: 'Perseverance', wordEn: 'try', wordTr: 'denemek', tableQuestionTr: 'Bir kule yıkıldığında tekrar yapmak için Bobo sana ne fısıldardı?', oneMinGameTr: '3 bardağı üst üste koyup "Try again!" diyerek gülün.', chunkEn: 'Try, try again!', parentTipTr: 'Sonuçtan çok gösterilen çabayı görünür kılın.' },
  { day: 16, valueId: 'hayvan_sevgisi', valueTr: 'Hayvan Sevgisi', valueEn: 'Animal Care', wordEn: 'cat', wordTr: 'kedi', tableQuestionTr: 'Bugün boyadığın bir hayvan gerçek olsa ona nasıl bakardın?', oneMinGameTr: 'En sevdiğiniz hayvanın sesini ve İngilizcesini tahmin edin.', chunkEn: 'Be gentle with animals!', parentTipTr: 'Canlılara karşı şefkat günlük empatiyi doğrudan artırır.' },
  { day: 17, valueId: 'comertlik', valueTr: 'Cömertlik', valueEn: 'Generosity', wordEn: 'gift', wordTr: 'hediye', tableQuestionTr: 'Para harcamadan birine verebileceğin en güzel hediye nedir? (Resim, şarkı, sarılma…)', oneMinGameTr: 'Birbirinize hayali bir hediye paketi uzatıp içinde ne olduğunu tahmin edin.', chunkEn: 'A gift from my heart!', parentTipTr: 'Çizilen bir resmin hediye edilmesi cömertliği somutlaştırır.' },
  { day: 18, valueId: 'oz_denetim', valueTr: 'Sakinleşme', valueEn: 'Self-Calm', wordEn: 'breathe', wordTr: 'nefes', tableQuestionTr: 'İçin kızgın ya da çok hızlı hissettiğinde nefes balonu nasıl yardımcı olur?', oneMinGameTr: 'Çorba soğutur gibi 3 kez yavaşça üfleyin ("Breathe out…").', chunkEn: 'I feel calm now!', parentTipTr: 'Sakinleşme tekniğini kriz anında değil sakin anlarda prova edin.' },
  { day: 19, valueId: 'adalet', valueTr: 'Adalet', valueEn: 'Fairness', wordEn: 'turn', wordTr: 'sıra', tableQuestionTr: 'Bir oyunda herkesin mutlu olması için sırayla oynamak neden önemlidir?', oneMinGameTr: '“Your turn / My turn” diyerek 4 tur el çırpma ritmi yapın.', chunkEn: 'Your turn, my turn!', parentTipTr: 'Sıra beklerken küçük bir zamanlayıcı veya şarkı kullanın.' },
  { day: 20, valueId: 'temizlik', valueTr: 'Sağlık ve Temizlik', valueEn: 'Clean Hands', wordEn: 'water', wordTr: 'su', tableQuestionTr: 'Ellerimizi yıkarken köpüklerin şarkısı nasıl olurdu?', oneMinGameTr: 'Musluğu boşa akıtmadan 20 saniyelik mini el yıkama şarkısı uydurun.', chunkEn: 'Wash, wash, clean hands!', parentTipTr: 'Öz bakım rutinlerini oyunlaştırmak direnci azaltır.' },
  { day: 21, valueId: 'dostluk', valueTr: 'Dostluk', valueEn: 'Friendship', wordEn: 'friend', wordTr: 'arkadaş', tableQuestionTr: 'İyi bir arkadaş nasıl davranır, sence en önemli özelliği nedir?', oneMinGameTr: '“Hello, my friend!” diyerek komik bir selamlaşma icat edin.', chunkEn: 'Hello, my friend!', parentTipTr: 'Arkadaşlık çatışmalarında çözüm seçeneklerini birlikte canlandırın.' },
  { day: 22, valueId: 'aile_bagi', valueTr: 'Aile Bağı', valueEn: 'Family', wordEn: 'family', wordTr: 'aile', tableQuestionTr: 'Ailemizle birlikte yapmayı en çok sevdiğin aktivite hangisi?', oneMinGameTr: 'Masadaki herkes bir kişinin sevdiği bir özelliğini söylesin.', chunkEn: 'I love my family!', parentTipTr: 'Günde 15 dakikalık telefonsuz oyun bağlanmayı derinleştirir.' },
  { day: 23, valueId: 'tasarruf', valueTr: 'Su ve Kaynak Koruma', valueEn: 'Saving Nature', wordEn: 'drop', wordTr: 'damla', tableQuestionTr: 'Evde ışıkları ve suyu korumak için hangi gizli görevi üstlenebiliriz?', oneMinGameTr: 'Odadan çıkarken ışığı kapatan kişiye "Nature hero!" alkışı yapın.', chunkEn: 'Save every drop!', parentTipTr: 'Çocuklar “doğa koruyucusu” rolünü büyük bir gururla sahiplenir.' },
  { day: 24, valueId: 'dinleme', valueTr: 'İyi Dinleme', valueEn: 'Listening', wordEn: 'listen', wordTr: 'dinle', tableQuestionTr: 'Şu an gözlerimizi kapatsak odada hangi 3 sesi duyarız?', oneMinGameTr: '15 saniye sessiz kalıp duyduğunuz tüm sesleri sayın.', chunkEn: 'Listen closely!', parentTipTr: 'Aktif dinleme oyunu dikkat süresini doğal biçimde uzatır.' },
  { day: 25, valueId: 'hayal_gucu', valueTr: 'Hayal Gücü', valueEn: 'Imagination', wordEn: 'rocket', wordTr: 'roket', tableQuestionTr: 'Yarın bir roketle istediğin renkli bir gezegene uçsan orada neler olurdu?', oneMinGameTr: '3 cümlelik ortak bir aile masalı uydurun (herkes 1 cümle ekler).', chunkEn: 'Let us imagine!', parentTipTr: 'Açık uçlu sorular yaratıcı dil gelişimini hızlandırır.' },
  { day: 26, valueId: 'neseli_olma', valueTr: 'Neşe ve Mizah', valueEn: 'Joy', wordEn: 'smile', wordTr: 'gülümseme', tableQuestionTr: 'Bugün seni en çok güldüren komik şey neydi?', oneMinGameTr: 'En komik şaşkın yüzü yapıp birbirinizi güldürmeye çalışın.', chunkEn: 'Big happy smile!', parentTipTr: 'Birlikte gülmek günün stresini anında dağıtır.' },
  { day: 27, valueId: 'guven', valueTr: 'Güven', valueEn: 'Trust', wordEn: 'safe', wordTr: 'güvende', tableQuestionTr: 'Kendini en huzurlu ve güvende hissettiğin yer neresi?', oneMinGameTr: 'Ellerinizi kalbinizin üstüne koyup 3 kez sakin nefes alın.', chunkEn: 'I feel safe and loved!', parentTipTr: 'Tutarlı akşam rutinleri çocuğa derin bir güven hissi verir.' },
  { day: 28, valueId: 'oz_saygi', valueTr: 'Kendini Sevme', valueEn: 'Self-Love', wordEn: 'proud', wordTr: 'gururlu', tableQuestionTr: 'Bu hafta kendi başına yaptığın ve gurur duyduğun bir şey söyle!', oneMinGameTr: 'Kendi omuzlarınıza hafifçe dokunup "I am proud of me!" deyin.', chunkEn: 'I am proud of me!', parentTipTr: 'Çocuğun kendi emeğini takdir etmesine fırsat tanıyın.' },
  { day: 29, valueId: 'misafirperverlik', valueTr: 'Hoş Geldin Demek', valueEn: 'Welcoming', wordEn: 'welcome', wordTr: 'hoş geldin', tableQuestionTr: 'Oyununa yeni bir arkadaş katılmak istese onu nasıl davet edersin?', oneMinGameTr: 'Gülümseyerek "Come and play with me!" provası yapın.', chunkEn: 'Come and play!', parentTipTr: 'Sosyal cümleleri evde oyunla prova etmek parkta işi kolaylaştırır.' },
  { day: 30, valueId: 'huzur', valueTr: 'Huzur ve Uyku', valueEn: 'Peace', wordEn: 'moon', wordTr: 'ay', tableQuestionTr: 'Bu gece rüyanda Bobo ve boyadığın dostlarınla nereye gitmek istersin?', oneMinGameTr: 'Pencereden gökyüzüne bakıp "Good night, moon!" diye fısıldayın.', chunkEn: 'Good night, sweet dreams!', parentTipTr: 'Uyku öncesi ekranı "Bobo’yu Uyut" ritüeliyle kapatın.' },
]);

/**
 * Tarihe göre (1–30 döngüsüyle) bugünün akşam sofrası kartını döndürür.
 * @param {Date} [date]
 */
function getTodayDinnerCard(date = new Date()) {
  const dayOfMonth = date.getDate();
  const idx = (dayOfMonth - 1) % DINNER_CARDS_30.length;
  return DINNER_CARDS_30[idx];
}

/**
 * Değer adı, İngilizce/Türkçe kelime veya soru içinde filtreleme yapar.
 * @param {string} [query]
 */
function filterDinnerCards(query = '') {
  const q = String(query || '').trim().toLocaleLowerCase('tr');
  if (!q) return [...DINNER_CARDS_30];
  return DINNER_CARDS_30.filter(
    (c) =>
      c.valueTr.toLocaleLowerCase('tr').includes(q) ||
      c.valueEn.toLowerCase().includes(q) ||
      c.wordEn.toLowerCase().includes(q) ||
      c.wordTr.toLocaleLowerCase('tr').includes(q) ||
      c.tableQuestionTr.toLocaleLowerCase('tr').includes(q),
  );
}

if (typeof window !== 'undefined') {
  window.BDS_DINNER_CARDS = {
    DINNER_CARDS_30,
    getTodayDinnerCard,
    filterDinnerCards,
  };
}

})();

// ---- paket-4-duygu-ebeveyn/coplay-and-keepsake.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 4: Ebeveyn + Çocuk Birlikte (Co-Play) Oyunları & Haftalık Hatıra Kartı
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/coplay-and-keepsake.js
 *
 * - 3 ekran-dışı / birlikte oynanabilir aile oyunu (COPLAY_GAMES)
 * - %100 cihazda üretilen Haftalık Hatıra Kartı (renderWeeklyKeepsakeCanvas -> PNG DataURL)
 *   Paket 2 paintedCreations SVG'lerini, öğrenilen İngilizce kalıpları ve İyilik Ağacı notunu
 *   tek sayfalık resimli kitap kartında birleştirir.
 */

const COPLAY_GAMES = Object.freeze([
  {
    id: 'color_detective',
    titleTr: 'Evde Renk Dedektifi',
    titleEn: 'Home Color Detective',
    duration: '5 dk',
    ageRange: '3–7 yaş',
    howToPlayTr: [
      'Ebeveyn bir İngilizce renk ve küçük ipucu söyler (“Find something blue!”).',
      'Çocuk odada o renkte güvenli bir eşya bulup dokunur ve İngilizcesini tekrar eder.',
      'Son turda roller değişir: Çocuk dedektif şefi olur, ebeveyn arar!',
    ],
    samplePrompts: [
      { en: 'Find something yellow!', tr: 'Sarı bir şey bul!' },
      { en: 'Touch something soft and blue!', tr: 'Yumuşak ve mavi bir şeye dokun!' },
      { en: 'Bring something round and green!', tr: 'Yuvarlak ve yeşil bir şey göster!' },
    ],
  },
  {
    id: 'story_bag',
    titleTr: 'Bobo’nun Canlı Hikâye Çantası',
    titleEn: 'Bobo’s Living Story Bag',
    duration: '6 dk',
    ageRange: '4–7 yaş',
    howToPlayTr: [
      'Çocuğun Paket 2’de boyadığı 2 eseri seçin (örneğin mor fil ve sarı denizaltı).',
      'Ebeveyn ilk cümleyi kurar (“Bir gün mor fil gölete gitti…”), çocuk devamını getirir.',
      'Her turda bir İngilizce kelime veya kalıp (“Let us share!”, “Splash!”) masala eklenir.',
    ],
    samplePrompts: [
      { en: 'A purple elephant meets a yellow boat!', tr: 'Mor fil sarı tekneyle tanışır!' },
      { en: 'What happens next?', tr: 'Sence sonra ne oldu?' },
      { en: 'Let us help our friend!', tr: 'Arkadaşımıza yardım edelim!' },
    ],
  },
  {
    id: 'emotion_mirror',
    titleTr: 'Ayna Duygu Oyunu',
    titleEn: 'Emotion Mirror Game',
    duration: '4 dk',
    ageRange: '3–6 yaş',
    howToPlayTr: [
      'Karşılıklı oturun. Ebeveyn bir duyguyu yüz ifadesiyle canlandırır (mutlu, şaşkın, uykulu, cesur).',
      'Çocuk aynadaki gibi taklit eder ve duygunun adını hem Türkçe hem İngilizce söyler.',
      'Bitişte “Bobo ile 3 Nefes Balonu” yaparak oyunu sakinleştirerek kapatın.',
    ],
    samplePrompts: [
      { en: 'I feel happy!', tr: 'Mutlu hissediyorum!' },
      { en: 'I am surprised!', tr: 'Çok şaşırdım!' },
      { en: 'I feel calm now!', tr: 'Şimdi sakinim!' },
    ],
  },
]);

function loadImageSafe(src) {
  return new Promise((resolve) => {
    if (!src || typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * %100 cihazda çalışan 1080×720 Resimli Kitap Haftalık Hatıra Kartı (PNG data URL) üretir.
 * @param {{
 *   childName?: string,
 *   creations?: { wordEn: string, wordTr: string, dominantColors?: string[], svgDataUrl?: string }[],
 *   dinnerCard?: { valueTr: string, tableQuestionTr: string, chunkEn: string },
 *   completedTalesCount?: number,
 *   leavesCount?: number
 * }} [options]
 * @returns {Promise<string | null>}
 */
async function renderWeeklyKeepsakeCanvas({
  childName = 'Minik Sanatçı',
  creations = [],
  dinnerCard = {
    valueTr: 'Paylaşma',
    tableQuestionTr: 'Bugün sevdiğin bir şeyi biriyle paylaşsan ne seçerdin?',
    chunkEn: 'Let us share!',
  },
  completedTalesCount = 3,
  leavesCount = 5,
} = {}) {
  if (typeof document === 'undefined') return null;

  const cv = document.createElement('canvas');
  cv.width = 1080;
  cv.height = 720;
  const ctx = cv.getContext('2d');
  if (!ctx) return null;

  // 1. Warm storybook paper backdrop
  ctx.fillStyle = '#FFF9EE';
  ctx.fillRect(0, 0, 1080, 720);

  // Decorative outer frame
  ctx.strokeStyle = '#3D322C';
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 26, 26, 1028, 668, 28);
  ctx.stroke();

  ctx.strokeStyle = '#E8DAC2';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 40, 40, 1000, 640, 22);
  ctx.stroke();

  // 2. Header band
  ctx.fillStyle = '#24305E';
  ctx.font = '700 36px Outfit, sans-serif';
  ctx.fillText('Boya Duy Söyle · Haftalık Hatıra Kartı', 70, 104);

  ctx.fillStyle = '#6B5B53';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${childName} · ${completedTalesCount} etkileşimli masal · ${leavesCount} İyilik Ağacı yaprağı`,
    70,
    138,
  );

  // 3. Up to 3 painted creations gallery frames (embedded real SVG data URLs!)
  const showcase = creations.slice(0, 3);
  const loadedImgs = await Promise.all(showcase.map((c) => loadImageSafe(c.svgDataUrl)));

  for (let i = 0; i < 3; i++) {
    const bx = 70 + i * 320;
    const by = 170;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, bx, by, 296, 236, 20);
    ctx.fill();
    ctx.strokeStyle = '#E8DAC2';
    ctx.lineWidth = 3;
    ctx.stroke();

    const item = showcase[i];
    const img = loadedImgs[i];
    if (item && img) {
      ctx.drawImage(img, bx + 58, by + 14, 180, 180);
      ctx.fillStyle = '#24305E';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      const label = `${item.wordTr} · ${item.wordEn}`;
      ctx.textAlign = 'center';
      ctx.fillText(label, bx + 148, by + 216);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Yeni boyama eseri burada', bx + 148, by + 124);
      ctx.textAlign = 'left';
    }
  }

  // 4. Learned English Chunks box
  ctx.fillStyle = '#FEF3C7';
  drawRoundedRect(ctx, 70, 430, 940, 96, 18);
  ctx.fill();
  ctx.fillStyle = '#24305E';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Bu Haftanın İngilizce Kalıpları', 96, 466);

  const chunks = [
    dinnerCard.chunkEn,
    'I feel calm now!',
    'Good night, Bobo!',
    ...showcase.map((c) => `${c.dominantColors?.[0] || 'colorful'} ${c.wordEn}`),
  ]
    .filter(Boolean)
    .slice(0, 6)
    .join('   ·   ');
  ctx.fillStyle = '#57463E';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(chunks, 96, 502);

  // 5. Evening Dinner Table Note
  ctx.fillStyle = '#ECFDF5';
  drawRoundedRect(ctx, 70, 544, 940, 96, 18);
  ctx.fill();
  ctx.fillStyle = '#065F46';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Akşam Sofrası Sohbeti · Değer: ${dinnerCard.valueTr}`, 96, 580);
  ctx.fillStyle = '#1E293B';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`“${dinnerCard.tableQuestionTr}”`, 96, 614);

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Reklamsız · %100 cihazda güvenle üretildi · Boya Duy Söyle', 70, 668);

  return cv.toDataURL('image/png');
}

if (typeof window !== 'undefined') {
  window.BDS_COPLAY_KEEPSAKE = {
    COPLAY_GAMES,
    renderWeeklyKeepsakeCanvas,
  };
}

})();

window.BDS_SCENES={"town":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1600 720\" width=\"1600\" height=\"720\" role=\"img\" aria-label=\"Bobo'nun Yaşayan Kasabası Haritası\">\n  <defs>\n    <!-- Gökyüzü (theme-tokens.js CSS değişkenleriyle canlı güncellenir) -->\n    <linearGradient id=\"skyGrad\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-sky-top, #BDE4FF)\"/>\n      <stop offset=\"56%\" style=\"stop-color: var(--bds-sky-mid, #E6F5FF)\"/>\n      <stop offset=\"100%\" style=\"stop-color: var(--bds-sky-bottom, #FFF6DC)\"/>\n    </linearGradient>\n\n    <!-- Güneş ve fener ışıkları -->\n    <radialGradient id=\"sunHalo\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n      <stop offset=\"0%\" stop-color=\"#FFF7C2\" stop-opacity=\"0.95\"/>\n      <stop offset=\"45%\" stop-color=\"#FFE066\" stop-opacity=\"0.45\"/>\n      <stop offset=\"100%\" stop-color=\"#FFE066\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <radialGradient id=\"lanternAura\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n      <stop offset=\"0%\" stop-color=\"#FFE07D\" stop-opacity=\"0.95\"/>\n      <stop offset=\"55%\" stop-color=\"#F8C957\" stop-opacity=\"0.32\"/>\n      <stop offset=\"100%\" stop-color=\"#F8C957\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <radialGradient id=\"fireflyGlow\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n      <stop offset=\"0%\" stop-color=\"#FFF7B2\" stop-opacity=\"1\"/>\n      <stop offset=\"55%\" stop-color=\"#F8C957\" stop-opacity=\"0.5\"/>\n      <stop offset=\"100%\" stop-color=\"#F8C957\" stop-opacity=\"0\"/>\n    </radialGradient>\n\n    <!-- Katmanlı tepeler -->\n    <linearGradient id=\"farHillGrad\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-far, #B8D9B5)\"/>\n      <stop offset=\"100%\" stop-color=\"#8BB88B\"/>\n    </linearGradient>\n    <linearGradient id=\"midHillGrad\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-mid, #98C794)\"/>\n      <stop offset=\"100%\" stop-color=\"#6EA373\"/>\n    </linearGradient>\n    <linearGradient id=\"nearHillGrad\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-near, #7FB685)\"/>\n      <stop offset=\"100%\" stop-color=\"#589361\"/>\n    </linearGradient>\n\n    <!-- Yol, gölet, ahşap ve çatılar -->\n    <linearGradient id=\"pathGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#F7E8CC\"/>\n      <stop offset=\"50%\" stop-color=\"#FFF5E1\"/>\n      <stop offset=\"100%\" stop-color=\"#F3DFBE\"/>\n    </linearGradient>\n    <linearGradient id=\"pondGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#9BD6F7\"/>\n      <stop offset=\"60%\" stop-color=\"#68B5E8\"/>\n      <stop offset=\"100%\" stop-color=\"#4893C8\"/>\n    </linearGradient>\n    <linearGradient id=\"barkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#9A6843\"/>\n      <stop offset=\"48%\" stop-color=\"#B98256\"/>\n      <stop offset=\"100%\" stop-color=\"#7B4E2E\"/>\n    </linearGradient>\n    <linearGradient id=\"canopyGrad\" x1=\"20%\" y1=\"0%\" x2=\"80%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#9CD197\"/>\n      <stop offset=\"55%\" stop-color=\"#71AC76\"/>\n      <stop offset=\"100%\" stop-color=\"#4C8558\"/>\n    </linearGradient>\n    <linearGradient id=\"creamWall\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#FFFDF7\"/>\n      <stop offset=\"100%\" stop-color=\"#F5E6CC\"/>\n    </linearGradient>\n    <linearGradient id=\"coralRoof\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#F79083\"/>\n      <stop offset=\"100%\" stop-color=\"#D9574B\"/>\n    </linearGradient>\n    <linearGradient id=\"rainbowRoof\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#F07468\"/>\n      <stop offset=\"28%\" stop-color=\"#F8C957\"/>\n      <stop offset=\"56%\" stop-color=\"#7FB685\"/>\n      <stop offset=\"82%\" stop-color=\"#68B5E8\"/>\n      <stop offset=\"100%\" stop-color=\"#A68CE0\"/>\n    </linearGradient>\n    <linearGradient id=\"woodWarm\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#DFAA74\"/>\n      <stop offset=\"100%\" stop-color=\"#B87E49\"/>\n    </linearGradient>\n    <radialGradient id=\"cloudSoft\" cx=\"45%\" cy=\"35%\" r=\"65%\">\n      <stop offset=\"0%\" stop-color=\"#FFFFFF\" stop-opacity=\"0.96\"/>\n      <stop offset=\"100%\" stop-color=\"#F5F1E6\" stop-opacity=\"0.88\"/>\n    </radialGradient>\n  </defs>\n\n  <!-- 1. GÖKYÜZÜ KATMANI -->\n  <rect width=\"1600\" height=\"720\" fill=\"url(#skyGrad)\"/>\n\n  <!-- Gece Yıldızları ve Hilal Ay (gece/gün batımında açılır) -->\n  <g id=\"layer-moon-stars\" opacity=\"0\">\n    <path d=\"M1380 84 C1352 94 1344 132 1368 152 C1390 170 1424 162 1436 138 C1412 146 1388 134 1384 112 C1381 101 1382 91 1380 84 Z\"\n          fill=\"#FFE89E\" stroke=\"#24305E\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>\n    <circle cx=\"150\" cy=\"76\" r=\"3\" fill=\"#FFF7C2\"/>\n    <circle cx=\"340\" cy=\"54\" r=\"2.4\" fill=\"#FFF7C2\"/>\n    <circle cx=\"620\" cy=\"68\" r=\"3.2\" fill=\"#FFF7C2\"/>\n    <circle cx=\"940\" cy=\"58\" r=\"2.6\" fill=\"#FFF7C2\"/>\n    <circle cx=\"1140\" cy=\"84\" r=\"3.1\" fill=\"#FFF7C2\"/>\n    <circle cx=\"1265\" cy=\"60\" r=\"2.5\" fill=\"#FFF7C2\"/>\n    <circle cx=\"1495\" cy=\"96\" r=\"3\" fill=\"#FFF7C2\"/>\n  </g>\n\n  <!-- Oyun Güneşi (zaman.js + sure.js ile konumu ve rengi hareket eder) -->\n  <g id=\"layer-sun\">\n    <circle id=\"town-sun-halo\" cx=\"230\" cy=\"118\" r=\"88\" fill=\"url(#sunHalo)\"/>\n    <circle id=\"town-sun-disc\" cx=\"230\" cy=\"118\" r=\"40\" fill=\"#FFE066\" stroke=\"#24305E\" stroke-width=\"2.8\"/>\n    <path d=\"M217 116 Q223 110 229 116 M235 116 Q241 110 247 116\" fill=\"none\" stroke=\"#24305E\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n    <path d=\"M224 126 Q232 132 240 126\" fill=\"none\" stroke=\"#24305E\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n  </g>\n\n  <!-- Yumuşak Resimli Kitap Bulutları -->\n  <g id=\"layer-clouds\">\n    <path d=\"M360 124 C360 104 384 94 402 104 C414 82 454 82 468 104 C488 98 510 112 508 130 C506 144 490 148 474 148 L384 148 C368 148 360 138 360 124 Z\"\n          fill=\"url(#cloudSoft)\" stroke=\"#24305E\" stroke-width=\"2.2\" stroke-opacity=\"0.28\"/>\n\n    <!-- Gizli Sürpriz #1: Pofuduk Bulut (sir.js) -->\n    <g id=\"secret-cloud\" data-secret=\"secret-cloud\" cursor=\"pointer\">\n      <path d=\"M742 132 C742 108 770 96 792 108 C808 80 858 80 874 108 C898 102 924 118 920 138 C918 154 898 158 880 158 L770 158 C752 158 742 148 742 132 Z\"\n            fill=\"url(#cloudSoft)\" stroke=\"#24305E\" stroke-width=\"2.6\" stroke-opacity=\"0.45\"/>\n      <circle cx=\"816\" cy=\"128\" r=\"2.6\" fill=\"#24305E\" opacity=\"0.45\"/>\n      <circle cx=\"844\" cy=\"128\" r=\"2.6\" fill=\"#24305E\" opacity=\"0.45\"/>\n      <path d=\"M825 135 Q830 140 835 135\" fill=\"none\" stroke=\"#24305E\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.45\"/>\n    </g>\n\n    <path d=\"M1110 134 C1110 116 1134 106 1152 116 C1164 96 1200 96 1212 116 C1232 112 1250 124 1248 140 C1246 152 1232 156 1218 156 L1132 156 C1118 156 1110 146 1110 134 Z\"\n          fill=\"url(#cloudSoft)\" stroke=\"#24305E\" stroke-width=\"2.2\" stroke-opacity=\"0.28\"/>\n  </g>\n\n  <!-- 2. UZAK VE ORTA TEPELER (PARALAKS DERİNLİK) -->\n  <path d=\"M0 370 C190 290 360 300 540 355 C730 412 910 295 1130 320 C1310 340 1460 285 1600 330 L1600 720 L0 720 Z\"\n        fill=\"url(#farHillGrad)\"/>\n  <path d=\"M0 430 C220 355 420 385 650 420 C880 455 1070 352 1310 382 C1440 398 1530 380 1600 400 L1600 720 L0 720 Z\"\n        fill=\"url(#midHillGrad)\"/>\n  <path d=\"M0 498 C250 452 490 486 780 472 C1060 458 1310 476 1600 458 L1600 720 L0 720 Z\"\n        fill=\"url(#nearHillGrad)\"/>\n\n  <!-- Arka Plan Organik Ağaç Kümeleri -->\n  <g opacity=\"0.88\">\n    <path d=\"M62 420 L62 355\" stroke=\"#7B4E2E\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n    <path d=\"M32 358 C24 318 62 292 86 314 C104 330 96 368 62 368 C44 368 35 366 32 358 Z\" fill=\"#82B686\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <path d=\"M1010 386 L1010 326\" stroke=\"#7B4E2E\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <path d=\"M982 328 C974 294 1012 274 1034 294 C1050 310 1040 340 1010 340 C992 340 985 336 982 328 Z\" fill=\"#8CC18E\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <path d=\"M1546 410 L1546 340\" stroke=\"#7B4E2E\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n    <path d=\"M1516 346 C1508 308 1546 286 1572 308 C1588 324 1578 358 1546 358 C1528 358 1520 354 1516 346 Z\" fill=\"#7AB37E\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n  </g>\n\n  <!-- 3. KIVRIMLI TAŞLI KASABA YOLU -->\n  <path d=\"M170 540 C285 605 420 572 520 518 C625 462 720 622 870 618 C1010 614 1075 498 1190 502 C1295 506 1350 574 1455 568\"\n        fill=\"none\" stroke=\"#D9C39F\" stroke-width=\"58\" stroke-linecap=\"round\"/>\n  <path d=\"M170 540 C285 605 420 572 520 518 C625 462 720 622 870 618 C1010 614 1075 498 1190 502 C1295 506 1350 574 1455 568\"\n        fill=\"none\" stroke=\"url(#pathGrad)\" stroke-width=\"46\" stroke-linecap=\"round\"/>\n  <!-- Yol taşları -->\n  <g fill=\"#E6D2B2\" opacity=\"0.85\">\n    <ellipse cx=\"265\" cy=\"575\" rx=\"11\" ry=\"6\"/>\n    <ellipse cx=\"362\" cy=\"572\" rx=\"13\" ry=\"6.5\"/>\n    <ellipse cx=\"468\" cy=\"542\" rx=\"10\" ry=\"5.5\"/>\n    <ellipse cx=\"645\" cy=\"545\" rx=\"12\" ry=\"6\"/>\n    <ellipse cx=\"755\" cy=\"605\" rx=\"13\" ry=\"6.5\"/>\n    <ellipse cx=\"965\" cy=\"596\" rx=\"11\" ry=\"6\"/>\n    <ellipse cx=\"1108\" cy=\"518\" rx=\"12\" ry=\"6\"/>\n    <ellipse cx=\"1275\" cy=\"532\" rx=\"13\" ry=\"6\"/>\n    <ellipse cx=\"1378\" cy=\"564\" rx=\"11\" ry=\"6\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- DURAK 1: BOYA ATÖLYESİ (#landmark-atelier)                -->\n  <!-- ========================================================= -->\n  <g id=\"landmark-atelier\" data-landmark=\"atelier\" cursor=\"pointer\">\n    <ellipse cx=\"205\" cy=\"528\" rx=\"118\" ry=\"22\" fill=\"#24305E\" opacity=\"0.14\"/>\n    <!-- Fırça şekilli baca -->\n    <path d=\"M132 330 L132 256 L154 256 L154 330 Z\" fill=\"#DFAA74\" stroke=\"#24305E\" stroke-width=\"3.2\"/>\n    <rect x=\"129\" y=\"246\" width=\"28\" height=\"14\" rx=\"4\" fill=\"#CBD5E1\" stroke=\"#24305E\" stroke-width=\"3\"/>\n    <path d=\"M131 246 C125 224 143 198 152 194 C156 214 162 228 155 246 Z\" fill=\"#68B5E8\" stroke=\"#24305E\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <!-- Fırça ucundan gökyüzüne yumuşak boya bulutu -->\n    <path d=\"M148 188 C138 164 166 150 182 158 C194 144 218 152 212 170 C206 184 176 184 148 188 Z\" fill=\"#9BD6F7\" opacity=\"0.62\"/>\n\n    <!-- Krem ev duvarı -->\n    <path d=\"M114 398 L296 398 L292 522 C292 526 118 526 118 522 Z\" fill=\"url(#creamWall)\" stroke=\"#24305E\" stroke-width=\"3.6\" stroke-linejoin=\"round\"/>\n    <!-- Duvar boya sıçramaları -->\n    <circle cx=\"138\" cy=\"436\" r=\"10\" fill=\"#F07468\" opacity=\"0.82\"/>\n    <circle cx=\"152\" cy=\"452\" r=\"5.5\" fill=\"#F8C957\" opacity=\"0.9\"/>\n    <circle cx=\"272\" cy=\"434\" r=\"9\" fill=\"#68B5E8\" opacity=\"0.82\"/>\n    <circle cx=\"262\" cy=\"454\" r=\"5\" fill=\"#7FB685\" opacity=\"0.85\"/>\n\n    <!-- Gökkuşağı şeritli çatı -->\n    <path d=\"M92 404 C122 350 162 316 205 304 C248 316 288 350 318 404 C260 396 150 396 92 404 Z\"\n          fill=\"url(#rainbowRoof)\" stroke=\"#24305E\" stroke-width=\"3.6\" stroke-linejoin=\"round\"/>\n\n    <!-- Yuvarlak renkli kapı -->\n    <path d=\"M178 522 L178 446 C178 428 232 428 232 446 L232 522 Z\" fill=\"#F8C957\" stroke=\"#24305E\" stroke-width=\"3.4\"/>\n    <circle cx=\"220\" cy=\"482\" r=\"4.5\" fill=\"#24305E\"/>\n\n    <!-- Pencere + sıcak gece ışığı -->\n    <rect x=\"128\" y=\"462\" width=\"34\" height=\"36\" rx=\"10\" fill=\"#FFF3B8\" stroke=\"#24305E\" stroke-width=\"3\"/>\n    <path d=\"M145 462 L145 498 M128 480 L162 480\" stroke=\"#24305E\" stroke-width=\"2.6\"/>\n\n    <!-- Kapı önünde boya kavanozları -->\n    <rect x=\"248\" y=\"492\" width=\"18\" height=\"24\" rx=\"4\" fill=\"#F07468\" stroke=\"#24305E\" stroke-width=\"2.6\"/>\n    <rect x=\"270\" y=\"496\" width=\"18\" height=\"20\" rx=\"4\" fill=\"#68B5E8\" stroke=\"#24305E\" stroke-width=\"2.6\"/>\n    <path d=\"M254 492 L248 468 M278 496 L284 472\" stroke=\"#8C5E3C\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>\n  </g>\n\n  <!-- Gizli Sürpriz #2: Mercan Posta Kutusu (sir.js) -->\n  <g id=\"secret-mailbox\" data-secret=\"secret-mailbox\" cursor=\"pointer\">\n    <path d=\"M342 544 L342 488\" stroke=\"#7B4E2E\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <path d=\"M322 488 L322 466 C322 454 362 454 362 466 L362 488 Z\" fill=\"#F07468\" stroke=\"#24305E\" stroke-width=\"3\"/>\n    <path d=\"M362 474 L376 462 L376 470 L362 478\" fill=\"#F8C957\" stroke=\"#24305E\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- DURAK 2: MASAL AĞAÇ EVİ (#landmark-treehouse)             -->\n  <!-- ========================================================= -->\n  <g id=\"landmark-treehouse\" data-landmark=\"treehouse\" cursor=\"pointer\">\n    <ellipse cx=\"520\" cy=\"472\" rx=\"112\" ry=\"20\" fill=\"#24305E\" opacity=\"0.14\"/>\n    <!-- Gövde ve kökler -->\n    <path d=\"M446 472 C474 446 480 370 474 282 L566 282 C560 370 568 446 598 472 C558 464 486 464 446 472 Z\"\n          fill=\"url(#barkGrad)\" stroke=\"#24305E\" stroke-width=\"3.6\" stroke-linejoin=\"round\"/>\n    <!-- Organik dev yaprak tacı -->\n    <path d=\"M366 246 C344 196 382 140 434 148 C452 94 532 76 584 106 C644 92 700 138 688 194 C714 232 686 290 634 294 C598 318 456 318 416 294 C382 292 362 272 366 246 Z\"\n          fill=\"url(#canopyGrad)\" stroke=\"#24305E\" stroke-width=\"3.6\" stroke-linejoin=\"round\"/>\n    <!-- Taç içi renkli sonbahar/çiçek yaprakları -->\n    <circle cx=\"430\" cy=\"182\" r=\"9\" fill=\"#F8C957\"/>\n    <circle cx=\"614\" cy=\"168\" r=\"10\" fill=\"#F07468\"/>\n    <circle cx=\"545\" cy=\"126\" r=\"8\" fill=\"#FFF9EE\" opacity=\"0.85\"/>\n    <circle cx=\"472\" cy=\"134\" r=\"7\" fill=\"#F7B385\"/>\n\n    <!-- Ağaç üstü ahşap kulübe -->\n    <path d=\"M462 288 L462 208 L578 208 L578 288 Z\" fill=\"url(#woodWarm)\" stroke=\"#24305E\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/>\n    <path d=\"M446 212 C480 176 560 176 594 212 Z\" fill=\"url(#coralRoof)\" stroke=\"#24305E\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/>\n    <!-- Yuvarlak kitaplık penceresi -->\n    <circle cx=\"520\" cy=\"246\" r=\"21\" fill=\"#FFF3B8\" stroke=\"#24305E\" stroke-width=\"3.2\"/>\n    <path d=\"M520 225 L520 267 M499 246 L541 246\" stroke=\"#24305E\" stroke-width=\"2.6\"/>\n\n    <!-- Alt kapı ve kıvrımlı merdiven -->\n    <path d=\"M498 468 L498 408 C498 392 542 392 542 408 L542 468 Z\" fill=\"#F8C957\" stroke=\"#24305E\" stroke-width=\"3.2\"/>\n    <path d=\"M482 404 C446 378 438 326 462 292\" fill=\"none\" stroke=\"#8C5E3C\" stroke-width=\"10\" stroke-linecap=\"round\"/>\n    <path d=\"M482 404 C446 378 438 326 462 292\" fill=\"none\" stroke=\"#DFAA74\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"10 10\"/>\n\n    <!-- Asılı Sıcak Fenerler -->\n    <g id=\"layer-lantern-glow\">\n      <circle cx=\"418\" cy=\"312\" r=\"34\" fill=\"url(#lanternAura)\"/>\n      <circle cx=\"622\" cy=\"314\" r=\"34\" fill=\"url(#lanternAura)\"/>\n    </g>\n    <path d=\"M418 282 L418 300 M622 282 L622 302\" stroke=\"#24305E\" stroke-width=\"2.6\"/>\n    <rect x=\"408\" y=\"300\" width=\"20\" height=\"24\" rx=\"8\" fill=\"#FFE07D\" stroke=\"#24305E\" stroke-width=\"2.8\"/>\n    <rect x=\"612\" y=\"302\" width=\"20\" height=\"24\" rx=\"8\" fill=\"#FFE07D\" stroke=\"#24305E\" stroke-width=\"2.8\"/>\n  </g>\n\n  <!-- Gizli Sürpriz #3: Ağaç Kovuğu (sir.js) -->\n  <g id=\"secret-hollow\" data-secret=\"secret-hollow\" cursor=\"pointer\">\n    <ellipse cx=\"520\" cy=\"348\" rx=\"16\" ry=\"20\" fill=\"#4E311E\" stroke=\"#24305E\" stroke-width=\"2.8\"/>\n    <circle cx=\"514\" cy=\"346\" r=\"2.6\" fill=\"#FFE07D\"/>\n    <circle cx=\"526\" cy=\"346\" r=\"2.6\" fill=\"#FFE07D\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- DURAK 3: İYİLİK BAHÇESİ (#landmark-garden)                -->\n  <!-- ========================================================= -->\n  <g id=\"landmark-garden\" data-landmark=\"garden\" cursor=\"pointer\">\n    <!-- İyilik Ağacı (agac.js ile eşleşir) -->\n    <path d=\"M842 478 C846 432 848 394 844 356 L868 356 C864 394 868 434 876 478 Z\"\n          fill=\"url(#barkGrad)\" stroke=\"#24305E\" stroke-width=\"3.4\"/>\n    <path d=\"M776 346 C762 302 798 258 844 268 C876 238 934 256 936 306 C960 330 942 374 902 376 C874 392 814 390 790 374 C774 368 770 358 776 346 Z\"\n          fill=\"url(#canopyGrad)\" stroke=\"#24305E\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/>\n    <!-- İyilik meyveleri ve çiçekleri -->\n    <circle cx=\"814\" cy=\"322\" r=\"10\" fill=\"#F07468\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <circle cx=\"888\" cy=\"306\" r=\"10\" fill=\"#F07468\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <circle cx=\"852\" cy=\"284\" r=\"9\" fill=\"#F8C957\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <circle cx=\"914\" cy=\"346\" r=\"8.5\" fill=\"#FFF9EE\" stroke=\"#24305E\" stroke-width=\"2.2\"/>\n    <circle cx=\"834\" cy=\"356\" r=\"8.5\" fill=\"#FFF9EE\" stroke=\"#24305E\" stroke-width=\"2.2\"/>\n\n    <!-- Nilüferli Bahçe Göleti -->\n    <path d=\"M744 552 C744 514 824 502 894 514 C964 526 986 566 942 590 C896 614 786 608 756 584 C746 574 744 564 744 552 Z\"\n          fill=\"url(#pondGrad)\" stroke=\"#24305E\" stroke-width=\"3.2\"/>\n    <!-- Nilüfer yaprağı ve çiçeği -->\n    <ellipse cx=\"810\" cy=\"560\" rx=\"22\" ry=\"11\" fill=\"#7FB685\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <path d=\"M802 558 C806 544 814 544 818 558 Z\" fill=\"#F7B385\" stroke=\"#24305E\" stroke-width=\"2\"/>\n  </g>\n\n  <!-- Gizli Sürpriz #4: Ahşap Gölet Köprüsü Altı (sir.js) -->\n  <g id=\"secret-bridge\" data-secret=\"secret-bridge\" cursor=\"pointer\">\n    <path d=\"M862 544 C888 516 926 516 952 544 L944 562 C922 540 892 540 870 562 Z\"\n          fill=\"url(#woodWarm)\" stroke=\"#24305E\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <path d=\"M870 536 C892 514 922 514 944 536\" fill=\"none\" stroke=\"#8C5E3C\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  </g>\n\n  <!-- Gizli Sürpriz #5: Çiçekli Bahçe Çalısı (sir.js) -->\n  <g id=\"secret-bush\" data-secret=\"secret-bush\" cursor=\"pointer\">\n    <path d=\"M674 520 C670 492 698 474 720 488 C734 472 764 484 764 510 C772 522 760 536 742 536 L690 536 C678 536 674 528 674 520 Z\"\n          fill=\"#6FA874\" stroke=\"#24305E\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <circle cx=\"702\" cy=\"508\" r=\"5\" fill=\"#F8C957\"/>\n    <circle cx=\"734\" cy=\"502\" r=\"5.5\" fill=\"#F07468\"/>\n    <circle cx=\"748\" cy=\"522\" r=\"4.5\" fill=\"#FFF9EE\"/>\n  </g>\n\n  <!-- MAGIC LOOP KATMANI: Çocuğun boyadığı canlılar (paintedCreations) burada dolaşır -->\n  <g id=\"garden-creatures-layer\" data-magic-loop=\"paintedCreations\"></g>\n\n  <!-- ========================================================= -->\n  <!-- DURAK 4: OYUN MEYDANI (#landmark-playground)              -->\n  <!-- ========================================================= -->\n  <g id=\"landmark-playground\" data-landmark=\"playground\" cursor=\"pointer\">\n    <ellipse cx=\"1165\" cy=\"466\" rx=\"116\" ry=\"20\" fill=\"#24305E\" opacity=\"0.13\"/>\n    <!-- Ahşap kule ve kaydırak -->\n    <path d=\"M1088 456 L1088 352 L1146 352 L1146 456\" fill=\"none\" stroke=\"#8C5E3C\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n    <rect x=\"1082\" y=\"346\" width=\"70\" height=\"44\" rx=\"8\" fill=\"url(#woodWarm)\" stroke=\"#24305E\" stroke-width=\"3.2\"/>\n    <path d=\"M1072 350 L1117 312 L1162 350 Z\" fill=\"url(#coralRoof)\" stroke=\"#24305E\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n    <!-- Kaydırak -->\n    <path d=\"M1146 382 C1176 386 1190 434 1222 454\" fill=\"none\" stroke=\"#F8C957\" stroke-width=\"14\" stroke-linecap=\"round\"/>\n    <path d=\"M1146 382 C1176 386 1190 434 1222 454\" fill=\"none\" stroke=\"#24305E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n    <!-- Salıncak -->\n    <path d=\"M1230 456 L1254 366 L1278 456 M1254 366 L1312 366 L1330 456\" fill=\"none\" stroke=\"#8C5E3C\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M1274 366 L1274 426 M1294 366 L1294 426\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <rect x=\"1268\" y=\"424\" width=\"32\" height=\"8\" rx=\"4\" fill=\"#68B5E8\" stroke=\"#24305E\" stroke-width=\"2.4\"/>\n    <!-- Şenlik bayrakları -->\n    <path d=\"M1152 346 Q1204 374 1254 366\" fill=\"none\" stroke=\"#24305E\" stroke-width=\"2.2\"/>\n    <polygon points=\"1174,358 1188,364 1178,376\" fill=\"#F07468\"/>\n    <polygon points=\"1202,366 1216,368 1208,382\" fill=\"#F8C957\"/>\n    <polygon points=\"1228,366 1242,366 1236,380\" fill=\"#68B5E8\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- DURAK 5: SANAT MÜZESİ (#landmark-museum)                  -->\n  <!-- ========================================================= -->\n  <g id=\"landmark-museum\" data-landmark=\"museum\" cursor=\"pointer\">\n    <ellipse cx=\"1444\" cy=\"542\" rx=\"108\" ry=\"20\" fill=\"#24305E\" opacity=\"0.14\"/>\n    <!-- Taş ve krem müze evi -->\n    <rect x=\"1364\" y=\"416\" width=\"160\" height=\"118\" rx=\"12\" fill=\"url(#creamWall)\" stroke=\"#24305E\" stroke-width=\"3.6\"/>\n    <!-- Mercan kiremit çatı -->\n    <path d=\"M1344 424 L1444 342 L1544 424 Z\" fill=\"url(#coralRoof)\" stroke=\"#24305E\" stroke-width=\"3.6\" stroke-linejoin=\"round\"/>\n    <circle cx=\"1444\" cy=\"388\" r=\"14\" fill=\"#FFF3B8\" stroke=\"#24305E\" stroke-width=\"2.8\"/>\n    <!-- Kemerli galeri kapısı -->\n    <path d=\"M1422 534 L1422 472 C1422 454 1466 454 1466 472 L1466 534 Z\" fill=\"url(#woodWarm)\" stroke=\"#24305E\" stroke-width=\"3.2\"/>\n    <!-- Duvar çerçeveleri -->\n    <rect x=\"1378\" y=\"446\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#FFF9EE\" stroke=\"#F8C957\" stroke-width=\"4\"/>\n    <circle cx=\"1394\" cy=\"462\" r=\"8\" fill=\"#68B5E8\"/>\n    <rect x=\"1478\" y=\"446\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#FFF9EE\" stroke=\"#F8C957\" stroke-width=\"4\"/>\n    <path d=\"M1484 472 Q1494 452 1504 472 Z\" fill=\"#7FB685\"/>\n  </g>\n\n  <!-- Gizli Sürpriz #6: Müze Önü Şövale (sir.js) -->\n  <g id=\"secret-easel\" data-secret=\"secret-easel\" cursor=\"pointer\">\n    <path d=\"M1332 548 L1344 492 L1356 548 M1324 532 L1364 532\" stroke=\"#8C5E3C\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n    <rect x=\"1326\" y=\"494\" width=\"36\" height=\"30\" rx=\"4\" fill=\"#FFF9EE\" stroke=\"#24305E\" stroke-width=\"2.6\"/>\n    <path d=\"M1332 518 Q1344 502 1356 518\" fill=\"none\" stroke=\"#F07468\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    <circle cx=\"1350\" cy=\"504\" r=\"3.5\" fill=\"#F8C957\"/>\n  </g>\n\n  <!-- 4. GECE ATEŞ BÖCEKLERİ KATMANI (sunset/night fazlarında parlar) -->\n  <g id=\"layer-fireflies\" opacity=\"0\" pointer-events=\"none\">\n    <circle cx=\"430\" cy=\"442\" r=\"10\" fill=\"url(#fireflyGlow)\"/>\n    <circle cx=\"662\" cy=\"422\" r=\"9\" fill=\"url(#fireflyGlow)\"/>\n    <circle cx=\"812\" cy=\"454\" r=\"11\" fill=\"url(#fireflyGlow)\"/>\n    <circle cx=\"944\" cy=\"482\" r=\"9\" fill=\"url(#fireflyGlow)\"/>\n    <circle cx=\"1118\" cy=\"436\" r=\"10\" fill=\"url(#fireflyGlow)\"/>\n    <circle cx=\"1338\" cy=\"448\" r=\"9\" fill=\"url(#fireflyGlow)\"/>\n  </g>\n</svg>","terrarium":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 500\" width=\"800\" height=\"500\" role=\"img\" aria-label=\"Benim Canlı Teraryumum Sahnesi\">\n  <defs>\n    <linearGradient id=\"terSky\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-sky-top, #C2E6FF)\"/>\n      <stop offset=\"60%\" style=\"stop-color: var(--bds-sky-mid, #EAF7FF)\"/>\n      <stop offset=\"100%\" style=\"stop-color: var(--bds-sky-bottom, #FFF9EE)\"/>\n    </linearGradient>\n    <radialGradient id=\"terSun\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n      <stop offset=\"0%\" stop-color=\"#FFF7C2\"/>\n      <stop offset=\"55%\" stop-color=\"#F8C957\" stop-opacity=\"0.45\"/>\n      <stop offset=\"100%\" stop-color=\"#F8C957\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <linearGradient id=\"terHillFar\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-far, #B8D9B5)\"/>\n      <stop offset=\"100%\" stop-color=\"#8AB98D\"/>\n    </linearGradient>\n    <linearGradient id=\"terHillNear\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-near, #88C08E)\"/>\n      <stop offset=\"100%\" stop-color=\"#5E9967\"/>\n    </linearGradient>\n    <linearGradient id=\"terPond\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#A4DCF9\"/>\n      <stop offset=\"55%\" stop-color=\"#68B5E8\"/>\n      <stop offset=\"100%\" stop-color=\"#4893C8\"/>\n    </linearGradient>\n    <linearGradient id=\"terPath\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#F7E8CC\"/>\n      <stop offset=\"50%\" stop-color=\"#FFF7E5\"/>\n      <stop offset=\"100%\" stop-color=\"#F0DBB6\"/>\n    </linearGradient>\n    <linearGradient id=\"terCoral\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#F79386\"/>\n      <stop offset=\"100%\" stop-color=\"#DF5F53\"/>\n    </linearGradient>\n    <linearGradient id=\"terWood\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#DFAA74\"/>\n      <stop offset=\"100%\" stop-color=\"#A8713E\"/>\n    </linearGradient>\n  </defs>\n\n  <!-- 1. GÖKYÜZÜ BÖLGESİ (Sky Zone) -->\n  <rect width=\"800\" height=\"500\" fill=\"url(#terSky)\"/>\n  <circle cx=\"116\" cy=\"84\" r=\"68\" fill=\"url(#terSun)\"/>\n  <circle cx=\"116\" cy=\"84\" r=\"28\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n\n  <!-- Yumuşak bulutlar -->\n  <path d=\"M224 88 C224 72 244 64 258 72 C268 56 298 56 308 72 C324 68 340 78 338 92 C336 104 324 108 310 108 L244 108 C230 108 224 100 224 88 Z\"\n        fill=\"#FFFDF7\" stroke=\"#3D322C\" stroke-width=\"2\" stroke-opacity=\"0.24\"/>\n  <path d=\"M482 76 C482 62 498 54 512 62 C522 48 548 48 558 62 C572 58 584 68 582 80 C580 90 568 94 556 94 L498 94 C488 94 482 86 482 76 Z\"\n        fill=\"#FFFDF7\" stroke=\"#3D322C\" stroke-width=\"2\" stroke-opacity=\"0.24\"/>\n\n  <!-- Sağ üstten sarkan ağaç dalı (Rüzgar Çanı tutucusu) -->\n  <path d=\"M800 38 C744 48 706 64 654 74 C644 76 646 88 660 88 C706 86 752 74 800 66 Z\"\n        fill=\"url(#terWood)\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n  <path d=\"M724 58 C714 34 744 24 756 44 C762 54 744 64 724 58 Z\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n  <path d=\"M674 68 C662 48 688 38 700 54 C706 64 690 72 674 68 Z\" fill=\"#9CD197\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n\n  <!-- 2. ÇAYIR & PATİKA BÖLGESİ (Meadow & Path Zone) -->\n  <path d=\"M0 248 C156 196 310 218 462 238 C608 258 706 206 800 224 L800 500 L0 500 Z\"\n        fill=\"url(#terHillFar)\"/>\n  <path d=\"M0 296 C180 264 352 292 522 276 C654 264 736 278 800 270 L800 500 L0 500 Z\"\n        fill=\"url(#terHillNear)\"/>\n\n  <!-- Kıvrımlı bahçe patikası -->\n  <path d=\"M62 390 C166 362 244 374 328 346 C408 320 472 308 552 320\"\n        fill=\"none\" stroke=\"url(#terPath)\" stroke-width=\"34\" stroke-linecap=\"round\"/>\n  <g fill=\"#E6D2B2\" opacity=\"0.85\">\n    <ellipse cx=\"144\" cy=\"374\" rx=\"9\" ry=\"5\"/>\n    <ellipse cx=\"222\" cy=\"368\" rx=\"10\" ry=\"5\"/>\n    <ellipse cx=\"308\" cy=\"350\" rx=\"9\" ry=\"5\"/>\n    <ellipse cx=\"426\" cy=\"322\" rx=\"10\" ry=\"5\"/>\n  </g>\n\n  <!-- 3. SİHİRLİ GÖLET BÖLGESİ (Magic Pond Zone) -->\n  <path d=\"M402 418 C402 368 492 350 584 362 C674 374 714 422 666 458 C616 492 468 486 422 454 C408 444 402 432 402 418 Z\"\n        fill=\"url(#terPond)\" stroke=\"#3D322C\" stroke-width=\"3.2\"/>\n  <path d=\"M456 410 Q482 402 508 410 M576 446 Q604 438 632 446\" fill=\"none\" stroke=\"#FFF9EE\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n  <!-- Nilüfer yaprakları -->\n  <ellipse cx=\"458\" cy=\"442\" rx=\"22\" ry=\"11\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n  <ellipse cx=\"642\" cy=\"396\" rx=\"18\" ry=\"9\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n\n  <!-- Sihirli Sulama Kabı ile açacak çiçekler (#terrarium-bloom-layer) -->\n  <g id=\"terrarium-bloom-layer\">\n    <g transform=\"translate(152 444)\">\n      <path d=\"M0 16 L0 0\" stroke=\"#589361\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"-6\" cy=\"-2\" r=\"5\" fill=\"#F07468\"/><circle cx=\"6\" cy=\"-2\" r=\"5\" fill=\"#F07468\"/>\n      <circle cx=\"0\" cy=\"-8\" r=\"5\" fill=\"#F07468\"/><circle cx=\"0\" cy=\"4\" r=\"5\" fill=\"#F07468\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"4\" fill=\"#F8C957\"/>\n    </g>\n    <g transform=\"translate(264 452)\">\n      <path d=\"M0 16 L0 0\" stroke=\"#589361\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"-6\" cy=\"-2\" r=\"5\" fill=\"#FFF9EE\"/><circle cx=\"6\" cy=\"-2\" r=\"5\" fill=\"#FFF9EE\"/>\n      <circle cx=\"0\" cy=\"-8\" r=\"5\" fill=\"#FFF9EE\"/><circle cx=\"0\" cy=\"4\" r=\"5\" fill=\"#FFF9EE\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"4\" fill=\"#F8C957\"/>\n    </g>\n    <g transform=\"translate(724 446)\">\n      <path d=\"M0 16 L0 0\" stroke=\"#589361\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"-6\" cy=\"-2\" r=\"5\" fill=\"#A68CE0\"/><circle cx=\"6\" cy=\"-2\" r=\"5\" fill=\"#A68CE0\"/>\n      <circle cx=\"0\" cy=\"-8\" r=\"5\" fill=\"#A68CE0\"/><circle cx=\"0\" cy=\"4\" r=\"5\" fill=\"#A68CE0\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"4\" fill=\"#F8C957\"/>\n    </g>\n  </g>\n\n  <!-- 4. BOYALI ESERLERİN YAŞADIĞI KATMAN -->\n  <g id=\"terrarium-creatures-layer\" data-magic-loop=\"paintedCreations\"></g>\n\n  <!-- ========================================================= -->\n  <!-- BAKIM ÖĞESİ 1: SİHİRLİ SULAMA KABI (#care-watering-can)   -->\n  <!-- ========================================================= -->\n  <g id=\"care-watering-can\" data-care-item=\"watering_can\" cursor=\"pointer\" transform=\"translate(46 376)\">\n    <ellipse cx=\"44\" cy=\"64\" rx=\"34\" ry=\"8\" fill=\"#3D322C\" opacity=\"0.16\"/>\n    <!-- Kulp -->\n    <path d=\"M18 24 C-4 24 -2 54 20 52\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n    <!-- Gövde -->\n    <path d=\"M18 20 L66 20 L62 60 C50 64 34 64 22 60 Z\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n    <!-- Ağızlık -->\n    <path d=\"M64 46 L94 22 L98 28 L66 54 Z\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <ellipse cx=\"98\" cy=\"24\" rx=\"7\" ry=\"10\" transform=\"rotate(-32 98 24)\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <!-- Yıldız detayı -->\n    <path d=\"M42 32 L44 38 L50 39 L45 43 L46 49 L42 45 L38 49 L39 43 L34 39 L40 38 Z\" fill=\"#FFF7C2\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- BAKIM ÖĞESİ 2: MEYVE SEPETİ (#care-fruit-basket)          -->\n  <!-- ========================================================= -->\n  <g id=\"care-fruit-basket\" data-care-item=\"fruit_basket\" cursor=\"pointer\" transform=\"translate(298 392)\">\n    <ellipse cx=\"46\" cy=\"62\" rx=\"40\" ry=\"9\" fill=\"#3D322C\" opacity=\"0.16\"/>\n    <!-- Sepet sapı -->\n    <path d=\"M18 32 C22 2 70 2 74 32\" fill=\"none\" stroke=\"#8C5E3C\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <!-- Meyveler -->\n    <circle cx=\"32\" cy=\"28\" r=\"12\" fill=\"url(#terCoral)\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <circle cx=\"52\" cy=\"24\" r=\"12\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <circle cx=\"64\" cy=\"30\" r=\"10\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <!-- Örgü sepet -->\n    <path d=\"M12 32 L80 32 L72 60 C56 64 36 64 20 60 Z\" fill=\"url(#terWood)\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n    <path d=\"M16 44 L76 44 M20 54 L72 54\" stroke=\"#3D322C\" stroke-width=\"2.2\" opacity=\"0.45\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- BAKIM ÖĞESİ 3: RÜZGAR ÇANI (#care-wind-chime)             -->\n  <!-- ========================================================= -->\n  <g id=\"care-wind-chime\" data-care-item=\"wind_chime\" cursor=\"pointer\" transform=\"translate(662 72)\">\n    <!-- Asma ipi ve ahşap başlık -->\n    <path d=\"M34 0 L34 18\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <path d=\"M8 22 C24 12 44 12 60 22 C44 28 24 28 8 22 Z\" fill=\"url(#terWood)\" stroke=\"#3D322C\" stroke-width=\"2.8\"/>\n    <!-- Renkli çan boruları -->\n    <rect x=\"14\" y=\"28\" width=\"8\" height=\"36\" rx=\"4\" fill=\"#F07468\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <rect x=\"26\" y=\"28\" width=\"8\" height=\"46\" rx=\"4\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <rect x=\"38\" y=\"28\" width=\"8\" height=\"42\" rx=\"4\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <rect x=\"50\" y=\"28\" width=\"8\" height=\"34\" rx=\"4\" fill=\"#A68CE0\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <!-- Alt yıldız sarkaç -->\n    <path d=\"M34 74 L34 86\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <path d=\"M34 84 L36.5 91 L44 92 L38 96.5 L39.5 104 L34 99.5 L28.5 104 L30 96.5 L24 92 L31.5 91 Z\"\n          fill=\"#FFE066\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n  </g>\n</svg>","bedtime":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 480\" role=\"img\" aria-label=\"Bobo'yu Uyut — Ağlatmayan Ekran Kapanışı Sahnesi\">\n  <defs>\n    <linearGradient id=\"br_wall\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#222C5A\"/>\n      <stop offset=\"62%\" stop-color=\"#34417D\"/>\n      <stop offset=\"100%\" stop-color=\"#4A548E\"/>\n    </linearGradient>\n    <linearGradient id=\"br_window_sky\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#141B3D\"/>\n      <stop offset=\"100%\" stop-color=\"#354484\"/>\n    </linearGradient>\n    <radialGradient id=\"br_lamp_aura\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n      <stop offset=\"0%\" stop-color=\"#FFE699\" stop-opacity=\"0.88\"/>\n      <stop offset=\"58%\" stop-color=\"#F8C957\" stop-opacity=\"0.32\"/>\n      <stop offset=\"100%\" stop-color=\"#F8C957\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <linearGradient id=\"br_wood\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#A8744F\"/>\n      <stop offset=\"100%\" stop-color=\"#805334\"/>\n    </linearGradient>\n    <linearGradient id=\"br_quilt\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#8B82D6\"/>\n      <stop offset=\"55%\" stop-color=\"#6E6AA8\"/>\n      <stop offset=\"100%\" stop-color=\"#585492\"/>\n    </linearGradient>\n    <linearGradient id=\"br_bear_fur\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#E7B37E\"/>\n      <stop offset=\"100%\" stop-color=\"#C98D56\"/>\n    </linearGradient>\n  </defs>\n\n  <!-- Cozy bedtime room wall & wooden floor -->\n  <rect width=\"800\" height=\"480\" fill=\"url(#br_wall)\"/>\n  <rect x=\"0\" y=\"368\" width=\"800\" height=\"112\" fill=\"#544267\"/>\n  <line x1=\"0\" y1=\"368\" x2=\"800\" y2=\"368\" stroke=\"#2A203A\" stroke-width=\"3.5\"/>\n\n  <!-- Arched storybook night window -->\n  <path d=\"M510 256 L510 108 C510 52 696 52 696 108 L696 256 Z\" fill=\"url(#br_window_sky)\" stroke=\"#F6EBD6\" stroke-width=\"7\" stroke-linejoin=\"round\"/>\n  <!-- Crescent moon -->\n  <path d=\"M626 98 C598 106 588 134 602 156 C614 176 644 180 660 162 C640 168 620 156 616 138 C612 120 618 108 626 98 Z\" fill=\"#FFF2B2\"/>\n  <g id=\"ritual-stars-layer\" opacity=\"0.55\">\n    <path d=\"M548 112 L552 122 L562 126 L552 130 L548 140 L544 130 L534 126 L544 122 Z\" fill=\"#FFE89E\"/>\n    <circle cx=\"576\" cy=\"184\" r=\"3.4\" fill=\"#FFF6C4\"/>\n    <circle cx=\"662\" cy=\"120\" r=\"3.2\" fill=\"#FFF6C4\"/>\n    <circle cx=\"654\" cy=\"212\" r=\"2.8\" fill=\"#FFF6C4\"/>\n    <circle cx=\"542\" cy=\"214\" r=\"2.6\" fill=\"#FFF6C4\"/>\n  </g>\n  <line x1=\"603\" y1=\"66\" x2=\"603\" y2=\"256\" stroke=\"#F6EBD6\" stroke-width=\"4.5\" opacity=\"0.6\"/>\n  <line x1=\"510\" y1=\"170\" x2=\"696\" y2=\"170\" stroke=\"#F6EBD6\" stroke-width=\"4.5\" opacity=\"0.6\"/>\n\n  <!-- Soft bedside table & interactive glowing lamp -->\n  <g id=\"ritual-lamp-group\">\n    <circle id=\"ritual-lamp-glow\" cx=\"122\" cy=\"232\" r=\"118\" fill=\"url(#br_lamp_aura)\" opacity=\"1\"/>\n    <rect x=\"74\" y=\"302\" width=\"96\" height=\"82\" rx=\"14\" fill=\"url(#br_wood)\" stroke=\"#3D322C\" stroke-width=\"3.2\"/>\n    <circle cx=\"122\" cy=\"342\" r=\"6\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <path d=\"M122 262 L122 302\" stroke=\"#3D322C\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M94 264 L150 264 L138 214 L106 214 Z\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n  </g>\n\n  <!-- Cozy wooden bed frame -->\n  <g id=\"ritual-bed\">\n    <!-- Headboard -->\n    <rect x=\"218\" y=\"216\" width=\"248\" height=\"162\" rx=\"28\" fill=\"url(#br_wood)\" stroke=\"#3D322C\" stroke-width=\"4\"/>\n    <!-- Pillow -->\n    <ellipse cx=\"342\" cy=\"264\" rx=\"92\" ry=\"38\" fill=\"#FFF9EE\" stroke=\"#3D322C\" stroke-width=\"3.4\"/>\n    <!-- Bed base -->\n    <rect x=\"200\" y=\"328\" width=\"286\" height=\"72\" rx=\"18\" fill=\"url(#br_wood)\" stroke=\"#3D322C\" stroke-width=\"4\"/>\n    <!-- Mattress edge -->\n    <rect x=\"210\" y=\"302\" width=\"266\" height=\"36\" rx=\"14\" fill=\"#FFF9EE\" stroke=\"#3D322C\" stroke-width=\"3.2\"/>\n  </g>\n\n  <!-- Bobo sitting/resting in bed -->\n  <g id=\"ritual-bobo-character\">\n    <!-- Ears -->\n    <circle cx=\"294\" cy=\"204\" r=\"24\" fill=\"url(#br_bear_fur)\" stroke=\"#3D322C\" stroke-width=\"3.6\"/>\n    <circle cx=\"294\" cy=\"204\" r=\"12\" fill=\"#F5C6AA\"/>\n    <circle cx=\"390\" cy=\"204\" r=\"24\" fill=\"url(#br_bear_fur)\" stroke=\"#3D322C\" stroke-width=\"3.6\"/>\n    <circle cx=\"390\" cy=\"204\" r=\"12\" fill=\"#F5C6AA\"/>\n    <!-- Torso -->\n    <path d=\"M276 322 C276 276 300 258 342 258 C384 258 408 276 408 322 Z\" fill=\"url(#br_bear_fur)\" stroke=\"#3D322C\" stroke-width=\"3.6\"/>\n    <!-- Pajama shirt (Step 1 toggles opacity from 0 to 1) -->\n    <g id=\"ritual-pajama-layer\" opacity=\"0\">\n      <path d=\"M274 324 C274 276 300 262 342 262 C384 262 410 276 410 324 Z\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"3.4\"/>\n      <circle cx=\"312\" cy=\"292\" r=\"5\" fill=\"#FFF2B2\"/>\n      <circle cx=\"342\" cy=\"304\" r=\"5\" fill=\"#FFF2B2\"/>\n      <circle cx=\"372\" cy=\"292\" r=\"5\" fill=\"#FFF2B2\"/>\n      <!-- Sleep cap -->\n      <path d=\"M294 206 C312 162 374 162 396 206 C370 198 318 198 294 206 Z\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n      <circle cx=\"396\" cy=\"178\" r=\"10\" fill=\"#FFF9EE\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    </g>\n    <!-- Head -->\n    <ellipse cx=\"342\" cy=\"236\" rx=\"58\" ry=\"48\" fill=\"url(#br_bear_fur)\" stroke=\"#3D322C\" stroke-width=\"3.6\"/>\n    <ellipse cx=\"342\" cy=\"252\" rx=\"28\" ry=\"20\" fill=\"#FFF5E4\"/>\n    <ellipse cx=\"342\" cy=\"244\" rx=\"9\" ry=\"6.5\" fill=\"#3D322C\"/>\n    <!-- Rosy cheeks -->\n    <ellipse cx=\"302\" cy=\"248\" rx=\"10\" ry=\"6.5\" fill=\"#F07468\" opacity=\"0.38\"/>\n    <ellipse cx=\"382\" cy=\"248\" rx=\"10\" ry=\"6.5\" fill=\"#F07468\" opacity=\"0.38\"/>\n    <!-- Awake sleepy eyes (visible until lamp dimmed / all asleep) -->\n    <g id=\"ritual-eyes-awake\" opacity=\"1\">\n      <path d=\"M312 232 Q322 224 332 232\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>\n      <path d=\"M352 232 Q362 224 372 232\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>\n      <path d=\"M332 258 Q342 266 352 258\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n    </g>\n    <!-- Deep sleep closed eyes -->\n    <g id=\"ritual-eyes-asleep\" opacity=\"0\">\n      <path d=\"M310 232 Q322 242 334 232\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>\n      <path d=\"M350 232 Q362 242 374 232\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>\n      <path d=\"M334 258 Q342 262 350 258\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    </g>\n  </g>\n\n  <!-- Starry Quilt Blanket (Step 2 pulls blanket smoothly up over Bobo) -->\n  <g id=\"ritual-blanket-layer\" opacity=\"0.22\">\n    <path d=\"M206 312 C258 292 426 292 478 312 L482 384 C418 394 266 394 202 384 Z\" fill=\"url(#br_quilt)\" stroke=\"#3D322C\" stroke-width=\"3.6\" stroke-linejoin=\"round\"/>\n    <!-- Scalloped cream quilt fold -->\n    <path d=\"M208 312 C264 294 420 294 476 312 L476 330 C420 314 264 314 208 330 Z\" fill=\"#FFF9EE\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <!-- Golden stars on quilt -->\n    <path d=\"M276 346 L279 354 L288 356 L279 359 L276 367 L273 359 L264 356 L273 354 Z\" fill=\"#FFE89E\"/>\n    <path d=\"M346 342 L349 351 L358 353 L349 356 L346 364 L343 356 L334 353 L343 351 Z\" fill=\"#FFE89E\"/>\n    <path d=\"M416 348 L419 356 L428 358 L419 361 L416 369 L413 361 L404 358 L413 356 Z\" fill=\"#FFE89E\"/>\n  </g>\n\n  <!-- Soft floating Zzz (appears when all 3 steps complete) -->\n  <g id=\"ritual-zzz-layer\" opacity=\"0\">\n    <text x=\"418\" y=\"194\" font-family=\"Outfit, sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#FFF2B2\">z</text>\n    <text x=\"440\" y=\"168\" font-family=\"Outfit, sans-serif\" font-size=\"28\" font-weight=\"700\" fill=\"#FFF2B2\">z</text>\n    <text x=\"466\" y=\"138\" font-family=\"Outfit, sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#FFE066\">Z</text>\n  </g>\n\n  <!-- Gentle dimming veil when lamp is turned down -->\n  <rect id=\"ritual-night-veil\" width=\"800\" height=\"480\" fill=\"#0F1430\" opacity=\"0\" pointer-events=\"none\"/>\n</svg>"};
