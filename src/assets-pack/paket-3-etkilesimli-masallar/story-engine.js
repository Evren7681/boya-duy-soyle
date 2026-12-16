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

import { PLAYABLE_TALES_20, getTaleById } from './playable-tales-20.js';
import { pickStoryCreation } from '../paket-2-magic-loop/magic-loop-bridge.js';

/**
 * zaman.js ve sure.js fazına göre önerilen masal listesini döndürür.
 * Gün batımı ('set') veya uyku vakti ('done' / 'evening') iken 5 sakin Uyku Masalı öne çıkar.
 * @param {{ sunPhase?: string, timePart?: string, bedtimeOnly?: boolean }} [options]
 */
export function getRecommendedTales({
  sunPhase = 'high',
  timePart = 'day',
  bedtimeOnly = false,
} = {}) {
  if (bedtimeOnly) {
    return PLAYABLE_TALES_20.filter((t) => t.isBedtime);
  }
  const preferBedtime = sunPhase === 'set' || sunPhase === 'done' || timePart === 'evening';
  if (!preferBedtime) return [...PLAYABLE_TALES_20];

  const bedtime = PLAYABLE_TALES_20.filter((t) => t.isBedtime);
  const daytime = PLAYABLE_TALES_20.filter((t) => !t.isBedtime);
  return [...bedtime, ...daytime];
}

/**
 * yas-uyum.js: Yaşa göre o sayfanın TR/EN metnini döndürür.
 * @param {{ age34Tr: string, age34En: string, age57Tr: string, age57En: string, boboPose: string }} page
 * @param {number} [age]
 */
export function getAgeText(page, age = 5) {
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
export function getAgeHotspots(tale, age = 5) {
  const list = tale?.hotspots || [];
  return age <= 4 ? list.slice(0, 2) : list;
}

/**
 * Masal için çocuğun boyadığı en uygun Magic Loop eserini seçer ve
 * kişiselleştirilmiş karşılama cümlesini üretir.
 * @param {any} tale
 * @param {any[]} [paintedCreations]
 */
export function resolveStoryHero(tale, paintedCreations = []) {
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
export function createStorySession(taleId, { age = 5, paintedCreations = [] } = {}) {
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
export function tapHotspot(session, hotspotId) {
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
export function chooseBranch(session, choiceId) {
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
export function advancePage(session) {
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
