/**
 * Boya Duy Söyle — Paket 2: "Benim Canlı Teraryumum" Yapılandırması
 * Dosya: src/assets-pack/paket-2-magic-loop/terrarium-config.js
 *
 * terrarium-scene.svg (viewBox 800x500) için:
 * - 3 doğal yaşam bölgesi ve koordinat slotları (Gökyüzü, Çayır & Patika, Sihirli Gölet)
 * - 3 etkileşimli bakım öğesi (Sihirli Sulama Kabı, Meyve Sepeti, Rüzgar Çanı)
 * - Boyanan eserlerin animType değerine göre otomatik yerleşim algoritması
 */

export const TERRARIUM_VIEWBOX = Object.freeze({
  width: 800,
  height: 500,
});

export const TERRARIUM_ZONES = Object.freeze({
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

export const TERRARIUM_CARE_ITEMS = Object.freeze([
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
export function placeCreationsInTerrarium(paintedCreations = []) {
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
