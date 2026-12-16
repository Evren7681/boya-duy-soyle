/**
 * Boya Duy Söyle — Paket 4: Ağlatmayan Ekran Kapanışı ("Bobo'yu Uyut")
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/bedtime-ritual.js
 *
 * sure.js phase === 'done' olduğunda sert kilit ekranı yerine çocuğun
 * 3 şefkatli adımla Bobo'yu uyutup mutlu vedalaşmasını sağlar.
 */

export const BEDTIME_RITUAL_STEPS = Object.freeze([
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

export const BEDTIME_CLOSING_COPY = Object.freeze({
  introTr: 'Oyun güneşi uyudu! Şimdi 3 adımda Bobo’yu mışıl mışıl uyutalım.',
  introEn: 'The play sun is sleeping! Let us tuck Bobo into bed.',
  doneTr: 'Bobo mışıl mışıl uyudu! Harika oynadın, yarın yeni renklerle görüşürüz.',
  doneEn: 'Bobo is fast asleep! Good night, see you tomorrow!',
});

/**
 * @returns {{ completedStepIds: string[], isAllAsleep: boolean, lastMessageTr: string, lastMessageEn: string }}
 */
export function createBedtimeRitualSession() {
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
export function completeRitualStep(session, stepId) {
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
export function applyRitualToSvg(svgRoot, session) {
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
