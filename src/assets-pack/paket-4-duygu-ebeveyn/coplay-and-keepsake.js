/**
 * Boya Duy Söyle — Paket 4: Ebeveyn + Çocuk Birlikte (Co-Play) Oyunları & Haftalık Hatıra Kartı
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/coplay-and-keepsake.js
 *
 * - 3 ekran-dışı / birlikte oynanabilir aile oyunu (COPLAY_GAMES)
 * - %100 cihazda üretilen Haftalık Hatıra Kartı (renderWeeklyKeepsakeCanvas -> PNG DataURL)
 *   Paket 2 paintedCreations SVG'lerini, öğrenilen İngilizce kalıpları ve İyilik Ağacı notunu
 *   tek sayfalık resimli kitap kartında birleştirir.
 */

export const COPLAY_GAMES = Object.freeze([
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
export async function renderWeeklyKeepsakeCanvas({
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
