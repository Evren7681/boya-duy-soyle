/**
 * Boya Duy Söyle — Paket 1: Bobo'nun Yaşayan Kasabası Yapılandırması
 * Dosya: src/assets-pack/paket-1-sanat-harita/town-map-config.js
 *
 * town-map.svg (viewBox 1600x720) için:
 * - 5 ana durak (tıklanabilir ekran bağlantıları + yaşa göre görünürlük)
 * - sir.js gizli sürprizleri için 6 saklanma noktası
 * - Magic Loop (paintedCreations) bahçe gezinme koordinat slotları
 */

export const TOWN_MAP_VIEWBOX = Object.freeze({
  width: 1600,
  height: 720,
  recommendedMinScrollWidthPx: 1120,
});

export const TOWN_LANDMARKS = Object.freeze([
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
export const TOWN_SECRET_SPOTS = Object.freeze([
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
export const GARDEN_CREATURE_SLOTS = Object.freeze([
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
export const TOWN_AGE_RULES = Object.freeze({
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
export function assignCreaturesToSlots(paintedCreations = []) {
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
