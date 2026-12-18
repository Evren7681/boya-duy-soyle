// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (01, 02, 03a, 03b, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 40, 41, 42)
// ---- 01-bobo-duygu-ve-pozlar (bobo-accessories.js, bobo-library.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 01: Umi 5 Slotlu Ankraj Aksesuarları
 * Slotlar: head | neck | outfit | hand | pouch (Kanguru kesesi sürpriz yuvası!)
 */

const BOBO_INK = '#3D322C';

const BOBO_ANCHORS = Object.freeze({
  outfit: { x: 200, y: 255, zOrder: 1, labelTr: 'Kıyafet', labelEn: 'Outfit' },
  pouch: { x: 200, y: 276, zOrder: 2, labelTr: 'Kanguru Kesesi', labelEn: 'Pouch Friend' },
  neck: { x: 200, y: 210, zOrder: 3, labelTr: 'Boyun', labelEn: 'Neck' },
  head: { x: 200, y: 118, zOrder: 4, labelTr: 'Baş / Şapka', labelEn: 'Head' },
  hand: { x: 136, y: 246, zOrder: 5, labelTr: 'El / Eşya', labelEn: 'Hand Prop' },
});

const BOBO_ACCESSORIES_12 = Object.freeze([
  {
    id: 'artist_beret',
    slot: 'head',
    assetSlot: 'wardrobe.head.artist_beret',
    labelTr: 'Ressam Beresi',
    labelEn: 'Artist Beret',
    ageMode: 'all',
    wordEn: 'beret',
    wordTr: 'bere',
    renderLocal: (u) => `
      <g transform="translate(0, -10)">
        <path d="M-50 6 C-58 -24 -12 -46 34 -34 C56 -28 62 -4 44 10 C18 20 -26 20 -50 6 Z"
          fill="url(#${u}_coral)" stroke="${BOBO_INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-40 9 C-14 19 20 18 40 9 C36 2 14 0 -10 2 C-24 3 -36 5 -40 9 Z"
          fill="#C56248" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-4 -36 C-8 -47 2 -50 6 -40" fill="none" stroke="${BOBO_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M22 -20 L26 -12 L34 -11 L28 -5 L29 3 L22 -1 L15 3 L16 -5 L10 -11 L18 -12 Z"
          fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6" stroke-linejoin="round"/>
      </g>`,
  },
  {
    id: 'flower_crown',
    slot: 'head',
    assetSlot: 'wardrobe.head.flower_crown',
    labelTr: 'Çiçekli Taç',
    labelEn: 'Wildflower Crown',
    ageMode: 'all',
    wordEn: 'flower crown',
    wordTr: 'çiçekli taç',
    renderLocal: () => `
      <g transform="translate(0, -4)">
        <path d="M-54 6 C-34 -14 34 -14 54 6" fill="none" stroke="#81B29A" stroke-width="9" stroke-linecap="round"/>
        <path d="M-54 6 C-34 -14 34 -14 54 6" fill="none" stroke="${BOBO_INK}" stroke-width="3.6" stroke-linecap="round"/>
        <g transform="translate(-32, -4)">
          <circle cx="-7" cy="0" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="7" cy="0" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="-7" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="7" r="7" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="0" r="5" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.2"/>
        </g>
        <g transform="translate(0, -10)">
          <circle cx="-9" cy="0" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="9" cy="0" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="-9" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="9" r="8.5" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="0" r="6" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.4"/>
        </g>
        <g transform="translate(32, -4)">
          <circle cx="-7" cy="0" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="7" cy="0" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="-7" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="7" r="7" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="2.6"/>
          <circle cx="0" cy="0" r="5" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="2.2"/>
        </g>
      </g>`,
  },
  {
    id: 'astronaut_helmet',
    slot: 'head',
    assetSlot: 'wardrobe.head.astronaut_helmet',
    labelTr: 'Astronot Kaskı',
    labelEn: 'Space Helmet',
    ageMode: 'all',
    wordEn: 'space helmet',
    wordTr: 'astronot kaskı',
    renderLocal: () => `
      <g transform="translate(0, 44)">
        <path d="M-76 16 C-82 -48 -46 -84 0 -84 C46 -84 82 -48 76 16 C72 44 48 56 0 56 C-48 56 -72 44 -76 16 Z"
          fill="#6BA3BE" fill-opacity="0.22" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M-46 -56 C-28 -72 8 -74 28 -62" fill="none" stroke="#FFFDF7" stroke-width="6.5" stroke-linecap="round" opacity="0.82"/>
        <path d="M-60 40 C-26 52 26 52 60 40 L54 56 C22 66 -22 66 -54 56 Z"
          fill="#6BA3BE" stroke="${BOBO_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="-74" cy="4" r="10" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4"/>
        <circle cx="74" cy="4" r="10" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4"/>
      </g>`,
  },
  {
    id: 'sleep_cap',
    slot: 'head',
    assetSlot: 'wardrobe.head.sleep_cap',
    labelTr: 'Uyku Başlığı',
    labelEn: 'Sleep Cap',
    ageMode: 'all',
    wordEn: 'sleep cap',
    wordTr: 'uyku başlığı',
    renderLocal: (u) => `
      <g transform="translate(4, -6)">
        <path d="M-54 14 C-52 -24 -12 -46 32 -32 C62 -22 78 6 72 34 C58 26 54 14 48 8 C22 14 -24 18 -54 14 Z"
          fill="url(#${u}_lavender)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-56 10 C-24 2 22 2 52 10 C56 18 52 24 44 24 C16 18 -20 18 -48 24 C-56 24 -60 18 -56 10 Z"
          fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="72" cy="40" r="13" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="4.5"/>
      </g>`,
  },
  {
    id: 'sage_scarf',
    slot: 'neck',
    assetSlot: 'wardrobe.neck.sage_scarf',
    labelTr: 'Adaçayı Fular',
    labelEn: 'Sage Scarf',
    ageMode: 'all',
    wordEn: 'scarf',
    wordTr: 'fular',
    renderLocal: (u) => `
      <g>
        <path d="M-46 -4 C-18 10 18 10 46 -4 C52 8 48 20 34 22 C10 26 -14 26 -36 22 C-48 20 -52 8 -46 -4 Z"
          fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-38 18 C-56 32 -66 52 -58 66 C-46 70 -30 58 -24 38 C-20 28 -24 20 -38 18 Z"
          fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-30 8 C-8 14 14 14 34 8" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
      </g>`,
  },
  {
    id: 'star_collar',
    slot: 'neck',
    assetSlot: 'wardrobe.neck.star_collar',
    labelTr: 'Yıldızlı Yaka',
    labelEn: 'Star Collar',
    ageMode: 'all',
    wordEn: 'star collar',
    wordTr: 'yıldızlı yaka',
    renderLocal: () => `
      <g>
        <path d="M-44 0 C-22 14 22 14 44 0 L38 18 C16 28 -16 28 -38 18 Z"
          fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M0 10 L5 20 L16 21 L8 28 L10 38 L0 33 L-10 38 L-8 28 L-16 21 L-5 20 Z"
          fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="3.4" stroke-linejoin="round"/>
      </g>`,
  },
  {
    id: 'painter_apron',
    slot: 'outfit',
    assetSlot: 'wardrobe.outfit.painter_apron',
    labelTr: 'Ressam Önlüğü',
    labelEn: 'Painter Apron',
    ageMode: 'all',
    wordEn: 'apron',
    wordTr: 'önlük',
    renderLocal: (u) => `
      <g>
        <path d="M-36 -38 C-42 -2 -48 34 -42 62 C-16 74 16 74 42 62 C48 34 42 -2 36 -38 C16 -30 -16 -30 -36 -38 Z"
          fill="url(#${u}_sky)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-24 12 L24 12 L22 44 C10 52 -10 52 -22 44 Z"
          fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-12" cy="-8" r="5" fill="#E07A5F"/>
        <circle cx="14" cy="-14" r="4.5" fill="#F2CC8F"/>
        <circle cx="6" cy="2" r="4" fill="#81B29A"/>
      </g>`,
  },
  {
    id: 'hero_cape',
    slot: 'outfit',
    assetSlot: 'wardrobe.outfit.hero_cape',
    labelTr: 'İyilik Pelerini',
    labelEn: 'Kindness Cape',
    ageMode: 'all',
    wordEn: 'cape',
    wordTr: 'pelerin',
    renderLocal: (u) => `
      <g>
        <path d="M-46 -40 C-74 2 -92 48 -78 80 C-56 84 -42 66 -36 42 Z"
          fill="url(#${u}_coral)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M46 -40 C74 2 92 48 78 80 C56 84 42 66 36 42 Z"
          fill="url(#${u}_coral)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-44 -42 C-16 -28 16 -28 44 -42" fill="none" stroke="#F2CC8F" stroke-width="6.5" stroke-linecap="round"/>
      </g>`,
  },
  {
    id: 'wooden_paintbrush',
    slot: 'hand',
    assetSlot: 'wardrobe.hand.wooden_paintbrush',
    labelTr: 'Tahta Boya Fırçası',
    labelEn: 'Paintbrush',
    ageMode: 'all',
    wordEn: 'paintbrush',
    wordTr: 'boya fırçası',
    renderLocal: () => `
      <g transform="rotate(24)">
        <path d="M-5 36 L-4 -18 L4 -18 L5 36 C3 42 -3 42 -5 36 Z"
          fill="#C98A54" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <rect x="-5.5" y="-28" width="11" height="12" rx="2" fill="#D9D3C7" stroke="${BOBO_INK}" stroke-width="3.6"/>
        <path d="M-7 -28 C-12 -44 -2 -58 2 -64 C10 -52 14 -38 7 -28 Z"
          fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-2 -56 C2 -60 6 -56 7 -46 C3 -44 -3 -46 -2 -56 Z" fill="#E07A5F"/>
      </g>`,
  },
  {
    id: 'star_pillow',
    slot: 'hand',
    assetSlot: 'wardrobe.hand.star_pillow',
    labelTr: 'Yıldız Uyku Yastığı',
    labelEn: 'Star Pillow',
    ageMode: 'all',
    wordEn: 'star pillow',
    wordTr: 'yıldız yastık',
    renderLocal: (u) => `
      <g transform="translate(8, 2)">
        <path d="M0 -42 C7 -42 13 -22 19 -17 C26 -13 46 -13 48 -5 C50 2 33 13 30 21 C28 28 36 46 29 50 C22 54 7 41 0 41 C-7 41 -22 54 -29 50 C-36 46 -28 28 -30 21 C-33 13 -50 2 -48 -5 C-46 -13 -26 -13 -19 -17 C-13 -22 -7 -42 0 -42 Z"
          fill="url(#${u}_honey)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M-11 2 Q-7 7 -3 2 M3 2 Q7 7 11 2" fill="none" stroke="${BOBO_INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M-4 11 Q0 15 4 11" fill="none" stroke="${BOBO_INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>`,
  },
  {
    id: 'pouch_crayon',
    slot: 'pouch',
    assetSlot: 'wardrobe.pouch.crayon_set',
    labelTr: 'Keseden Bakan Boya Kalemi',
    labelEn: 'Pocket Crayon',
    ageMode: 'all',
    wordEn: 'crayon',
    wordTr: 'boya kalemi',
    renderLocal: () => `
      <g transform="translate(0, -10)">
        <g transform="translate(-14, 2) rotate(-14)">
          <path d="M-8 24 L-8 -16 L0 -32 L8 -16 L8 24 Z" fill="#E07A5F" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-8 -8 L8 -8 M-8 6 L8 6" stroke="#FFFDF7" stroke-width="3.2"/>
        </g>
        <g transform="translate(14, 4) rotate(12)">
          <path d="M-8 24 L-8 -16 L0 -32 L8 -16 L8 24 Z" fill="#6BA3BE" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-8 -8 L8 -8 M-8 6 L8 6" stroke="#F2CC8F" stroke-width="3.2"/>
        </g>
      </g>`,
  },
  {
    id: 'pouch_star_buddy',
    slot: 'pouch',
    assetSlot: 'wardrobe.pouch.star_buddy',
    labelTr: 'Kese Dostu Minik Yıldız',
    labelEn: 'Pocket Star Buddy',
    ageMode: 'all',
    wordEn: 'little star',
    wordTr: 'minik yıldız',
    renderLocal: (u) => `
      <g transform="translate(0, -14)">
        <path d="M0 -28 L8 -10 L27 -8 L12 5 L17 24 L0 14 L-17 24 L-12 5 L-27 -8 L-8 -10 Z"
          fill="url(#${u}_honey)" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <circle cx="-6" cy="-2" r="2.6" fill="${BOBO_INK}"/>
        <circle cx="6" cy="-2" r="2.6" fill="${BOBO_INK}"/>
        <path d="M-4 6 Q0 10 4 6" fill="none" stroke="${BOBO_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`,
  },
]);

function findAccessorySvg(accessoryId, uid) {
  if (!accessoryId || accessoryId === 'none') return '';
  const acc = BOBO_ACCESSORIES_12.find((a) => a.id === accessoryId);
  return acc ? acc.renderLocal(uid) : '';
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 01: Umi İfade & Eylem Kütüphanesi (12 Poz)
 * Klasör: src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar/
 *
 * - viewBox="0 0 400 400" · baselineY=352 · centerX=200
 * - Organik cubic bezier eğriler, #3D322C kontur, guaj gradyanlar + kâğıt greni (<filter>)
 * - 5 sabit ankraj slotu: outfit | pouch | neck | head | hand
 * - Yaşayan Umi mikro-canlılık CSS (nefes, kulak kıpırtısı, göz kırpma; prefers-reduced-motion uyumlu)
 */

const BOBO_VIEWBOX = Object.freeze({ width: 400, height: 400, centerX: 200, baselineY: 352 });

const BOBO_POSES_12 = Object.freeze([
  { id: 'idle_wave', assetSlot: 'bobo.idle_wave', labelTr: 'El Sallıyor', labelEn: 'Waving Hello', ageMode: 'all', hook: 'zaman.js · Ana karşılama', pivot: { xPercent: 50, yPercent: 86 }, sampleTr: 'Merhaba arkadaşım! Bugün hangi rengi keşfedelim?', sampleEn: 'Hello, friend! Which color shall we explore today?' },
  { id: 'happy_jump', assetSlot: 'bobo.happy_jump', labelTr: 'Neşeyle Zıplıyor', labelEn: 'Happy Jump', ageMode: 'all', hook: 'canlan.js · Doğru cevap sevinci', pivot: { xPercent: 50, yPercent: 82 }, sampleTr: 'Yaşasın! Harika bir seçim yaptın!', sampleEn: 'Hooray! What a wonderful choice!' },
  { id: 'curious_peek', assetSlot: 'bobo.curious_peek', labelTr: 'Merakla Bakıyor', labelEn: 'Curious Peek', ageMode: 'all', hook: 'sir.js · Gizli sürpriz arama', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Hmm… Şu çalının arkasında ne saklanıyor?', sampleEn: 'Hmm… What could be hiding over there?' },
  { id: 'proud_clap', assetSlot: 'bobo.proud_clap', labelTr: 'Gururla Alkışlıyor', labelEn: 'Proud Clap', ageMode: 'all', hook: 'bobo-bak.js · Boyama bitince', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Aferin sana! Harika renkler seçmişsin!', sampleEn: 'Bravo! I am so proud of your painting!' },
  { id: 'thinking', assetSlot: 'bobo.thinking', labelTr: 'Düşünüyor', labelEn: 'Thinking', ageMode: 'all', hook: 'Masal karar seçimi ekranı', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Acaba hangisini seçsek? Birlikte düşünelim…', sampleEn: 'Let me think… Which path shall we pick?' },
  { id: 'surprised', assetSlot: 'bobo.surprised', labelTr: 'Şaşkınlık', labelEn: 'Surprised', ageMode: 'all', hook: 'Renk karışımı mucizesi', pivot: { xPercent: 50, yPercent: 86 }, sampleTr: 'Vay canına! Yepyeni bir renk doğdu!', sampleEn: 'Whoa! Look at that magical color surprise!' },
  { id: 'gentle_help', assetSlot: 'bobo.gentle_help', labelTr: 'Nazikçe Yardım', labelEn: 'Gentle Help', ageMode: 'all', hook: 'nazik.js · Şefkatli ipucu', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Hiç sorun değil, şu parlayan yere birlikte bakalım!', sampleEn: 'No worries! Let us look right here together.' },
  { id: 'celebrate_dance', assetSlot: 'bobo.celebrate_dance', labelTr: 'Kutlama Dansı', labelEn: 'Celebrate Dance', ageMode: 'all', hook: 'agac.js & gorev.js · Ödül kutlaması', pivot: { xPercent: 50, yPercent: 86 }, sampleTr: 'Tebrikler! İyilik ağacımız çiçek açtı!', sampleEn: 'Yay! Our kindness tree bloomed!' },
  { id: 'breathing_calm', assetSlot: 'bobo.breathing_calm', labelTr: 'Huzurla Nefes', labelEn: 'Calm Breathing', ageMode: 'all', hook: 'Nefes Balonu · Sakinleşme', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Gözlerini kapat… Çiçek koklar gibi derin nefes al…', sampleEn: 'Close your eyes… Take a gentle flower breath…' },
  { id: 'pajama_ready', assetSlot: 'bobo.pajama_ready', labelTr: 'Pijamalı Hazır', labelEn: 'Pajama Ready', ageMode: 'all', hook: 'bedtime-ritual.js · Uyku 1–2. adım', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Pijamamı giydim, yıldızlara iyi geceler diyelim!', sampleEn: 'My cozy pajamas are on—goodnight stars!' },
  { id: 'sleepy_yawn', assetSlot: 'bobo.sleepy_yawn', labelTr: 'Uykulu Esneme', labelEn: 'Sleepy Yawn', ageMode: 'all', hook: 'sure.js · Oyun güneşi batarken', pivot: { xPercent: 50, yPercent: 88 }, sampleTr: 'Haaah… Güneş alçaldı, yavaşlama vakti.', sampleEn: 'Yaaawn… The sun is dipping low.' },
  { id: 'sleeping_blanket', assetSlot: 'bobo.sleeping_blanket', labelTr: 'Yorganda Uyuyor', labelEn: 'Sleeping Under Quilt', ageMode: 'all', hook: 'sure.js · Ağlatmayan kapanış', pivot: { xPercent: 50, yPercent: 84 }, sampleTr: 'İyi geceler arkadaşım… Yarın yine oynarız.', sampleEn: 'Goodnight, dear friend… Sweet dreams!' },
]);

function buildSharedDefs(u, nightMode) {
  const shadowColor = nightMode ? '#7C679E' : '#81B29A';
  return `
    <defs>
      <linearGradient id="${u}_fur" x1="18%" y1="5%" x2="85%" y2="95%">
        <stop offset="0%" stop-color="#EAA96B"/><stop offset="52%" stop-color="#D98B4C"/><stop offset="100%" stop-color="#C17138"/>
      </linearGradient>
      <linearGradient id="${u}_fur_ear" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ECA96C"/><stop offset="100%" stop-color="#CC7B3F"/>
      </linearGradient>
      <linearGradient id="${u}_cream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF9EC"/><stop offset="100%" stop-color="#F6E2C0"/>
      </linearGradient>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/>
      </linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/>
      </linearGradient>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/>
      </linearGradient>
      <linearGradient id="${u}_honey" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F9DFAA"/><stop offset="100%" stop-color="#EBC075"/>
      </linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/>
      </linearGradient>
      <radialGradient id="${u}_breath_aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#81B29A" stop-opacity="0.34"/>
        <stop offset="65%" stop-color="#B8A1D9" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#B8A1D9" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${u}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${shadowColor}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${shadowColor}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.045 0" in="noise" result="softNoise"/>
        <feComposite in="softNoise" in2="SourceGraphic" operator="atop" result="textured"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="textured"/></feMerge>
      </filter>
    </defs>`;
}

function buildLivingCss(u, animated, poseId) {
  if (!animated) return '';
  const sec = poseId === 'breathing_calm' ? '5.2s' : '3.6s';
  const sc = poseId === 'breathing_calm' ? '1.038' : '1.016';
  return `<style>
    .${u}_breathe{transform-origin:200px 280px;animation:${u}_kb ${sec} ease-in-out infinite}
    .${u}_ear_l{transform-origin:158px 118px;animation:${u}_kel 5.6s ease-in-out infinite}
    .${u}_ear_r{transform-origin:242px 118px;animation:${u}_ker 6.1s ease-in-out infinite}
    .${u}_blink{transform-origin:200px 154px;animation:${u}_kbl 4.8s ease-in-out infinite}
    .${u}_aura{transform-origin:200px 230px;animation:${u}_ka 5.2s ease-in-out infinite}
    .${u}_float{animation:${u}_kf 2.6s ease-in-out infinite}
    @keyframes ${u}_kb{0%,100%{transform:scale(1,1)}50%{transform:scale(${sc},${sc})}}
    @keyframes ${u}_kel{0%,86%,100%{transform:rotate(0deg)}92%{transform:rotate(-5deg)}}
    @keyframes ${u}_ker{0%,82%,100%{transform:rotate(0deg)}88%{transform:rotate(5deg)}}
    @keyframes ${u}_kbl{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.12)}}
    @keyframes ${u}_ka{0%,100%{transform:scale(.88);opacity:.45}50%{transform:scale(1.12);opacity:.92}}
    @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    @media(prefers-reduced-motion:reduce){.${u}_breathe,.${u}_ear_l,.${u}_ear_r,.${u}_blink,.${u}_aura,.${u}_float{animation:none!important}}
  </style>`;
}

function renderFace(poseId, u) {
  const blink = ['breathing_calm', 'sleeping_blanket', 'sleepy_yawn'].includes(poseId) ? '' : `class="${u}_blink"`;
  let eyes = `<g ${blink}>
    <ellipse cx="174" cy="154" rx="12.5" ry="14" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>
    <ellipse cx="226" cy="154" rx="12.5" ry="14" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>
    <ellipse cx="176" cy="155" rx="8.5" ry="10" fill="#4A3528"/><ellipse cx="224" cy="155" rx="8.5" ry="10" fill="#4A3528"/>
    <circle cx="173" cy="150" r="3.4" fill="#FFFDF7"/><circle cx="221" cy="150" r="3.4" fill="#FFFDF7"/>
    <circle cx="179" cy="159" r="1.6" fill="#FFFDF7"/><circle cx="227" cy="159" r="1.6" fill="#FFFDF7"/>
  </g>`;
  let brows = `<path d="M161 135 Q172 129 183 133 M217 133 Q228 129 239 135" fill="none" stroke="${BOBO_INK}" stroke-width="3.6" stroke-linecap="round"/>`;
  let mouth = `<path d="M188 184 Q200 197 212 184" fill="none" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linecap="round"/>`;

  if (['happy_jump', 'celebrate_dance', 'proud_clap'].includes(poseId)) {
    mouth = `<path d="M185 182 Q200 202 215 182 Z" fill="#C95E4F" stroke="${BOBO_INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M192 192 Q200 188 208 192" fill="none" stroke="#F4A594" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (poseId === 'curious_peek') {
    brows = `<path d="M160 132 Q173 122 184 130 M216 135 Q227 133 238 137" fill="none" stroke="${BOBO_INK}" stroke-width="3.6" stroke-linecap="round"/>`;
    mouth = `<path d="M192 186 Q201 191 210 184" fill="none" stroke="${BOBO_INK}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (poseId === 'thinking') {
    eyes = `<g ${blink}>
      <ellipse cx="174" cy="154" rx="12" ry="13.5" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>
      <ellipse cx="226" cy="154" rx="12" ry="13.5" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>
      <ellipse cx="178" cy="150" rx="8" ry="9.5" fill="#4A3528"/><ellipse cx="230" cy="150" rx="8" ry="9.5" fill="#4A3528"/>
      <circle cx="175" cy="146" r="3.2" fill="#FFFDF7"/><circle cx="227" cy="146" r="3.2" fill="#FFFDF7"/>
    </g>`;
    brows = `<path d="M161 134 Q173 128 184 134 M216 128 Q228 121 240 128" fill="none" stroke="${BOBO_INK}" stroke-width="3.6" stroke-linecap="round"/>`;
    mouth = `<path d="M194 187 Q201 184 208 187" fill="none" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (poseId === 'surprised') {
    brows = `<path d="M160 125 Q173 116 185 125 M215 125 Q227 116 240 125" fill="none" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="200" cy="189" rx="9" ry="11" fill="#C95E4F" stroke="${BOBO_INK}" stroke-width="4"/>`;
  } else if (poseId === 'breathing_calm') {
    eyes = `<path d="M162 155 Q174 164 186 155 M214 155 Q226 164 238 155" fill="none" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linecap="round"/>`;
    mouth = `<path d="M192 186 Q200 192 208 186" fill="none" stroke="${BOBO_INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (poseId === 'pajama_ready') {
    eyes = `<g ${blink}>
      <ellipse cx="174" cy="156" rx="11.5" ry="12" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>
      <ellipse cx="226" cy="156" rx="11.5" ry="12" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>
      <ellipse cx="175" cy="157" rx="8" ry="8.8" fill="#4A3528"/><ellipse cx="225" cy="157" rx="8" ry="8.8" fill="#4A3528"/>
      <circle cx="172" cy="153" r="3" fill="#FFFDF7"/><circle cx="222" cy="153" r="3" fill="#FFFDF7"/>
      <path d="M162 151 Q174 146 186 151 M214 151 Q226 146 238 151" fill="none" stroke="${BOBO_INK}" stroke-width="3.2" stroke-linecap="round"/>
    </g>`;
  } else if (poseId === 'sleepy_yawn') {
    eyes = `<path d="M163 156 Q174 149 185 156 M215 156 Q226 149 237 156" fill="none" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="200" cy="189" rx="11" ry="13.5" fill="#C95E4F" stroke="${BOBO_INK}" stroke-width="4"/>
      <ellipse cx="200" cy="197" rx="6" ry="3.5" fill="#F4A594"/>`;
  }

  return `<ellipse cx="200" cy="180" rx="28" ry="20" fill="url(#${u}_cream)"/>
    <ellipse cx="152" cy="174" rx="13" ry="8" fill="#E07A5F" opacity="0.34"/>
    <ellipse cx="248" cy="174" rx="13" ry="8" fill="#E07A5F" opacity="0.34"/>
    ${brows}${eyes}
    <path d="M190 171 C190 165 210 165 210 171 C210 177 204 180 200 180 C196 180 190 177 190 171 Z" fill="${BOBO_INK}"/>
    <ellipse cx="197" cy="170" rx="3.2" ry="1.6" fill="#FFFDF7" opacity="0.5"/>
    ${mouth}`;
}

function renderArms(poseId, u) {
  if (poseId === 'happy_jump' || poseId === 'celebrate_dance') {
    return `<path d="M150 232 C122 214 102 184 114 170 C124 158 142 178 156 206" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M250 232 C278 214 298 184 286 170 C276 158 258 178 244 206" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (poseId === 'proud_clap') {
    return `<path d="M148 232 C136 254 162 262 186 244 C194 238 192 224 180 226 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M252 232 C264 254 238 262 214 244 C206 238 208 224 220 226 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M200 212 L200 200 M188 216 L180 208 M212 216 L220 208" stroke="#F2CC8F" stroke-width="4.2" stroke-linecap="round"/>`;
  }
  if (poseId === 'thinking') {
    return `<path d="M150 232 C124 248 124 274 148 274 C162 274 164 258 160 242" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M248 232 C266 218 250 194 224 196 C214 197 214 210 226 214" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="274" cy="144" r="6" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/><circle cx="292" cy="124" r="9.5" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="3.2"/>`;
  }
  if (poseId === 'surprised') {
    return `<path d="M148 230 C118 224 106 200 120 190 C134 180 148 198 156 212" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M252 230 C282 224 294 200 280 190 C266 180 252 198 244 212" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M104 140 L92 130 M296 140 L308 130 M200 72 L200 58" stroke="#F2CC8F" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  if (poseId === 'gentle_help') {
    return `<path d="M150 232 C124 246 126 270 150 270 C162 270 162 254 158 242" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M248 232 C274 226 298 232 304 244 C308 254 286 260 258 250" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M318 234 L322 226 L326 234 L334 238 L326 242 L322 250 L318 242 L310 238 Z" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  }
  if (poseId === 'breathing_calm') {
    return `<path d="M148 234 C138 258 160 274 186 268 C194 266 194 252 182 248" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M252 234 C262 258 240 274 214 268 C206 266 206 252 218 248" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>`;
  }
  if (poseId === 'sleepy_yawn') {
    return `<path d="M150 232 C126 248 128 274 150 272" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M248 232 C264 212 242 190 218 196 C208 198 210 210 224 214" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>`;
  }
  if (poseId === 'pajama_ready') {
    return `<path d="M148 230 C124 244 128 268 156 266 C168 265 168 250 160 240" fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M252 230 C276 244 272 268 244 266 C232 265 232 250 240 240" fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="5" stroke-linecap="round"/>`;
  }
  if (poseId === 'curious_peek') {
    return `<path d="M150 232 C126 246 124 266 146 270 C158 272 162 256 158 244" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M250 230 C272 242 276 264 254 268 C242 270 238 256 242 244" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>`;
  }
  return `<path d="M150 232 C124 246 126 272 150 270 C162 269 162 254 158 242" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M250 232 C278 214 294 186 280 174 C268 164 254 184 242 212" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function renderSleepingBlanket(u, slots, animated) {
  const headAcc = findAccessorySvg(slots.head, u);
  const pouchAcc = findAccessorySvg(slots.pouch, u);
  return `
    <ellipse cx="200" cy="340" rx="146" ry="22" fill="url(#${u}_shadow)"/>
    <path d="M74 256 C62 224 88 192 146 196 C188 198 202 226 192 266 C166 282 90 282 74 256 Z" fill="#FFFDF7" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
    <g transform="translate(-52, 68) rotate(-18 200 156)">
      <path d="M164 114 C140 66 116 62 126 108 C132 132 150 138 164 128 Z" fill="url(#${u}_fur_ear)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M156 112 C142 82 130 82 135 106 C138 120 148 124 156 118 Z" fill="url(#${u}_cream)"/>
      <path d="M236 114 C260 66 284 62 274 108 C268 132 250 138 236 128 Z" fill="url(#${u}_fur_ear)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M244 112 C258 82 270 82 265 106 C262 120 252 124 244 118 Z" fill="url(#${u}_cream)"/>
      <path d="M144 162 C142 122 168 102 200 102 C232 102 258 122 256 162 C254 196 230 212 200 212 C170 212 146 196 144 162 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <ellipse cx="200" cy="180" rx="26" ry="18" fill="url(#${u}_cream)"/>
      <ellipse cx="156" cy="174" rx="11" ry="7" fill="#E07A5F" opacity="0.32"/><ellipse cx="244" cy="174" rx="11" ry="7" fill="#E07A5F" opacity="0.32"/>
      <path d="M164 156 Q174 164 184 156 M216 156 Q226 164 236 156" fill="none" stroke="${BOBO_INK}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M191 171 C191 166 209 166 209 171 C209 176 204 179 200 179 C196 179 191 176 191 171 Z" fill="${BOBO_INK}"/>
      <path d="M192 186 Q200 191 208 186" fill="none" stroke="${BOBO_INK}" stroke-width="3.6" stroke-linecap="round"/>
      <g data-slot="head" data-anchor="200,118" transform="translate(200, 118)">${headAcc}</g>
    </g>
    <g class="${animated ? `${u}_breathe` : ''}">
      <path d="M134 252 C194 226 286 232 324 274 C338 292 334 328 308 334 L124 334 C104 324 106 270 134 252 Z" fill="url(#${u}_lavender)" stroke="${BOBO_INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M132 254 C156 262 174 288 170 334 L134 334 C112 326 112 278 132 254 Z" fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <path d="M242 268 L248 280 L262 282 L252 291 L254 305 L242 298 L230 305 L232 291 L222 282 L236 280 Z" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <g data-slot="pouch" data-anchor="200,276" transform="translate(206, 260) scale(0.75)">${pouchAcc}</g>
    </g>
    <g class="${animated ? `${u}_float` : ''}">
      <path d="M266 150 L270 160 L280 161 L272 168 L274 178 L266 173 L258 178 L260 168 L252 161 L262 160 Z" fill="#F2CC8F" stroke="${BOBO_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M302 118 L305 125 L312 126 L307 131 L308 138 L302 134 L296 138 L297 131 L292 126 L299 125 Z" fill="#B8A1D9" stroke="${BOBO_INK}" stroke-width="2.5" stroke-linejoin="round"/>
    </g>
    <g data-slot="outfit" data-anchor="200,255" transform="translate(200, 255)"></g>
    <g data-slot="neck" data-anchor="200,210" transform="translate(200, 210)"></g>
    <g data-slot="hand" data-anchor="136,246" transform="translate(136, 246)"></g>`;
}

function renderBoboPose(
  poseId = 'idle_wave',
  { slots = {}, animated = true, nightMode = false, uid = 'bobo01' } = {},
) {
  const pose = BOBO_POSES_12.find((p) => p.id === poseId) || BOBO_POSES_12[0];
  const u = `${uid}_${pose.id}`.replace(/[^a-zA-Z0-9_]/g, '');

  if (pose.id === 'sleeping_blanket') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-bobo-pose="${pose.id}" role="img" aria-label="Umi — ${pose.labelTr}">
      ${buildSharedDefs(u, nightMode)}${buildLivingCss(u, animated, pose.id)}
      <g filter="url(#${u}_paper)">${renderSleepingBlanket(u, slots, animated)}</g>
    </svg>`;
  }

  const liftY = pose.id === 'happy_jump' ? -22 : pose.id === 'celebrate_dance' ? -8 : 0;
  const tilt =
    pose.id === 'curious_peek' ? 'rotate(-8 200 162)' :
    pose.id === 'thinking' ? 'rotate(6 200 162)' :
    pose.id === 'celebrate_dance' ? 'rotate(5 200 162)' :
    pose.id === 'gentle_help' ? 'rotate(-4 200 162)' : '';

  const pajama = pose.id === 'pajama_ready'
    ? `<g><path d="M150 226 C144 268 148 308 164 326 L236 326 C252 308 256 268 250 226 C224 214 176 214 150 226 Z" fill="url(#${u}_sage)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
       <path d="M152 246 Q200 252 248 246 M149 268 Q200 274 251 268 M152 290 Q200 296 248 290 M158 310 Q200 315 242 310" fill="none" stroke="#FFFDF7" stroke-width="5.5" stroke-linecap="round" opacity="0.88"/></g>`
    : '';
  const aura = pose.id === 'breathing_calm'
    ? `<circle cx="200" cy="232" r="136" fill="url(#${u}_breath_aura)" class="${animated ? `${u}_aura` : ''}"/>` : '';
  const legs = pose.id === 'happy_jump'
    ? `<path d="M168 312 C154 330 132 338 128 328 C126 320 144 312 158 302 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
       <path d="M232 312 C246 330 268 338 272 328 C274 320 256 312 242 302 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>`
    : pose.id === 'celebrate_dance'
      ? `<path d="M174 318 C166 340 140 348 134 342 C130 334 148 326 164 316 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
         <path d="M226 316 C244 334 268 332 272 322 C274 314 252 312 238 306 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>`
      : `<path d="M172 318 C164 342 138 352 132 346 C128 338 148 328 164 320 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>
         <path d="M228 318 C236 342 262 352 268 346 C272 338 252 328 236 320 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5" stroke-linejoin="round"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-bobo-pose="${pose.id}" role="img" aria-label="Umi — ${pose.labelTr}">
    ${buildSharedDefs(u, nightMode)}${buildLivingCss(u, animated, pose.id)}
    <g filter="url(#${u}_paper)">
      ${aura}
      <ellipse cx="200" cy="352" rx="${pose.id === 'happy_jump' ? 76 : 96}" ry="16" fill="url(#${u}_shadow)"/>
      <g transform="translate(0, ${liftY})" class="${animated ? `${u}_breathe` : ''}">
        <path d="M150 296 C106 308 82 322 76 310 C72 298 104 282 146 272 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
        ${legs}
        <path d="M148 228 C142 268 148 324 200 326 C252 324 258 268 252 228 C246 208 226 202 200 202 C174 202 154 208 148 228 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M164 236 C160 272 168 314 200 316 C232 314 240 272 236 236 C224 226 176 226 164 236 Z" fill="url(#${u}_cream)"/>
        ${pajama}
        <g data-slot="outfit" data-anchor="200,255" transform="translate(200, 255)">${findAccessorySvg(slots.outfit, u)}</g>
        <g data-slot="pouch" data-anchor="200,276" transform="translate(200, 276)">${findAccessorySvg(slots.pouch, u)}</g>
        ${pose.id !== 'pajama_ready' ? `<path d="M170 276 Q200 288 230 276" fill="none" stroke="${BOBO_INK}" stroke-width="4" stroke-linecap="round" opacity="0.72"/><path d="M172 278 Q200 290 228 278 C226 302 214 314 200 314 C186 314 174 302 172 278 Z" fill="url(#${u}_cream)" opacity="0.92"/>` : ''}
        ${renderArms(pose.id, u)}
        <g data-slot="neck" data-anchor="200,210" transform="translate(200, 210)">${findAccessorySvg(slots.neck, u)}</g>
        <g transform="${tilt}">
          <g class="${animated ? `${u}_ear_l` : ''}">
            <path d="M166 116 C142 62 114 58 124 108 C130 132 148 140 164 130 Z" fill="url(#${u}_fur_ear)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
            <path d="M158 114 C142 80 128 80 134 106 C138 120 148 126 158 120 Z" fill="url(#${u}_cream)"/>
          </g>
          <g class="${animated ? `${u}_ear_r` : ''}">
            <path d="M234 116 C258 62 286 58 276 108 C270 132 252 140 236 130 Z" fill="url(#${u}_fur_ear)" stroke="${BOBO_INK}" stroke-width="5.2" stroke-linejoin="round"/>
            <path d="M242 114 C258 80 272 80 266 106 C262 120 252 126 242 120 Z" fill="url(#${u}_cream)"/>
          </g>
          <path d="M142 162 C138 120 166 100 200 100 C234 100 262 120 258 162 C256 196 232 214 200 214 C168 214 144 196 142 162 Z" fill="url(#${u}_fur)" stroke="${BOBO_INK}" stroke-width="5.5" stroke-linejoin="round"/>
          ${renderFace(pose.id, u)}
          <g data-slot="head" data-anchor="200,118" transform="translate(200, 118)">${findAccessorySvg(slots.head, u)}</g>
        </g>
        <g data-slot="hand" data-anchor="136,246" transform="translate(136, 246)">${findAccessorySvg(slots.hand, u)}</g>
      </g>
    </g>
  </svg>`;
}

function renderAccessoryStandaloneSvg(accessoryId) {
  const acc = BOBO_ACCESSORIES_12.find((a) => a.id === accessoryId);
  if (!acc) return '';
  const u = `acc_${acc.id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" data-accessory="${acc.id}" data-slot="${acc.slot}" role="img" aria-label="${acc.labelTr}">
    ${buildSharedDefs(u, false)}
    <g filter="url(#${u}_paper)" transform="translate(100, 108) scale(1.05)">${acc.renderLocal(u)}</g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_BOBO_PACK01 = { BOBO_VIEWBOX, BOBO_ANCHORS, BOBO_POSES_12, BOBO_ACCESSORIES_12, renderBoboPose, renderAccessoryStandaloneSvg };
}

})();
// ---- 02-yasayan-kasaba-haritasi (town-landmarks.js, town-atmospheres.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 02: Umi'nin Yaşayan Kasabası — 6 Ana Durak & sir.js Sürprizleri
 * Klasör: src/assets-pack/studio-drops/02-yasayan-kasaba-haritasi/
 *
 * Sanat İncili: #3D322C organik kontur, Calm Tech pastel palet, duraklara özel mikro-yaşam işaretleri
 * (Sihirli Garaj baca bulutçukları, Masal Ağaç Evi sallanan fener, İyilik Bahçesi dönen rüzgâr gülü).
 */

const TOWN_INK = '#3D322C';

const TOWN_STOPS_6 = Object.freeze([
  {
    id: 'paint_studio',
    assetSlot: 'town.stop.paint_studio',
    trName: 'Boya Atölyesi',
    enName: 'Paint Studio',
    xPercent: 13,
    yPercent: 56,
    targetScreen: 'boyama',
    ageMode: 'all',
    boboPose: 'idle_wave',
    microLifeTr: 'Çatıdaki renkli fırça rüzgârda hafifçe sallanır',
    lineTr: 'Boya Atölyesi hazır! Bugün hangi rengi seçelim?',
    lineEn: 'The Paint Studio is open! Which color shall we choose?',
  },
  {
    id: 'story_treehouse',
    assetSlot: 'town.stop.story_treehouse',
    trName: 'Masal Ağaç Evi',
    enName: 'Story Treehouse',
    xPercent: 30,
    yPercent: 44,
    targetScreen: 'masal',
    ageMode: 'all',
    boboPose: 'curious_peek',
    microLifeTr: 'Daldan sarkan sıcak fener usulca sallanır',
    lineTr: 'Ağaç evin feneri yanıyor, yeni bir masal dinleyelim mi?',
    lineEn: 'The treehouse lantern is glowing—shall we play a story?',
  },
  {
    id: 'kindness_terrarium',
    assetSlot: 'town.stop.kindness_terrarium',
    trName: 'İyilik Bahçesi & Teraryum',
    enName: 'Kindness Terrarium',
    xPercent: 48,
    yPercent: 58,
    targetScreen: 'teraryum',
    ageMode: 'all',
    boboPose: 'proud_clap',
    microLifeTr: 'Bahçedeki pastel rüzgâr gülü yavaşça döner',
    lineTr: 'Bak! Boyadığın dostlar İyilik Bahçesi’nde seni bekliyor!',
    lineEn: 'Look! Your painted friends are waiting in the garden!',
  },
  {
    id: 'play_square',
    assetSlot: 'town.stop.play_square',
    trName: 'Oyun Meydanı',
    enName: 'Play Square',
    xPercent: 65,
    yPercent: 47,
    targetScreen: 'oyun',
    ageMode: 'all',
    boboPose: 'happy_jump',
    microLifeTr: 'Meydandaki pastel bayraklar esintide dalgalanır',
    lineTr: 'Oyun Meydanı’nda renkli sürprizler ve müzik var!',
    lineEn: 'Playful games and cheerful colors await in the square!',
  },
  {
    id: 'art_museum',
    assetSlot: 'town.stop.art_museum',
    trName: 'Sanat Müzesi',
    enName: 'Art Museum',
    xPercent: 79,
    yPercent: 58,
    targetScreen: 'muze',
    ageMode: 'all',
    boboPose: 'celebrate_dance',
    microLifeTr: 'Kubbe üstündeki yıldız bayrağı parıldar',
    lineTr: 'Senin bütün harika resimlerin Sanat Müzesi’nde parlıyor!',
    lineEn: 'All your wonderful paintings shine in the Art Museum!',
  },
  {
    id: 'magic_garage',
    assetSlot: 'town.stop.magic_garage',
    trName: 'Sihirli Garaj',
    enName: 'Magic Garage',
    xPercent: 91,
    yPercent: 52,
    targetScreen: 'garaj',
    ageMode: 'all',
    boboPose: 'surprised',
    microLifeTr: 'Garaj bacasından minik pastel boya bulutçukları çıkar',
    lineTr: 'Düt düüt! Sihirli Garaj’da araç yıkayıp boyayalım mı?',
    lineEn: 'Beep beep! Ready to wash and paint in the Magic Garage?',
  },
]);

const TOWN_SECRETS_5 = Object.freeze([
  { id: 'secret_hollow_bunny', xPercent: 26, yPercent: 60, wordEn: 'little bunny', wordTr: 'minik tavşan', reactionTr: 'Ağaç kovuğundan utangaç bir tavşan el salladı!' },
  { id: 'secret_pond_frog', xPercent: 43, yPercent: 77, wordEn: 'happy frog', wordTr: 'neşeli kurbağa', reactionTr: 'Vrak! Nilüfer yaprağındaki kurbağa zıpladı!' },
  { id: 'secret_cloud_rainbow', xPercent: 56, yPercent: 20, wordEn: 'rainbow cloud', wordTr: 'gökkuşağı bulutu', reactionTr: 'Buluta dokundun, gökyüzünde mini gökkuşağı açtı!' },
  { id: 'secret_garden_firefly', xPercent: 72, yPercent: 76, wordEn: 'firefly', wordTr: 'ateşböceği', reactionTr: 'Altın ateşböceği çiçeklerin üstünde dans etti!' },
  { id: 'secret_garage_horn', xPercent: 92, yPercent: 68, wordEn: 'horn', wordTr: 'korna', reactionTr: 'Düt düüt! Garajın kapısından neşeli bir korna sesi geldi!' },
]);

function renderStopArtwork(stopId, { u = 't02', nightGlow = false, animated = true } = {}) {
  const winFill = nightGlow ? '#F8DC98' : '#DDF0F8';
  const glowAura = nightGlow
    ? `<circle cx="0" cy="12" r="54" fill="#F2CC8F" opacity="0.22"/>`
    : '';

  switch (stopId) {
    case 'paint_studio':
      return `<g data-town-stop="paint_studio">
        ${glowAura}
        <!-- Cozy terracotta-roofed artist studio -->
        <path d="M-78 44 L-72 -18 L72 -18 L78 44 C78 52 70 56 60 56 L-60 56 C-70 56 -78 52 -78 44 Z"
          fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M-92 -12 C-66 -58 66 -58 92 -12 C94 -4 84 0 74 -4 L-74 -4 C-84 0 -94 -4 -92 -12 Z"
          fill="url(#${u}_coral)" stroke="${TOWN_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <!-- Arched wooden door & sunny window -->
        <path d="M-16 56 L-16 14 C-16 -2 16 -2 16 14 L16 56 Z" fill="#C98A54" stroke="${TOWN_INK}" stroke-width="4"/>
        <circle cx="-46" cy="16" r="15" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="46" cy="16" r="15" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <!-- Palette roof sign + gently swaying brush micro-life -->
        <g transform="translate(0, -48)" class="${animated ? `${u}_sway` : ''}">
          <path d="M-26 2 C-30 -16 8 -26 26 -10 C34 -2 24 14 6 12 C-2 10 -4 18 -14 16 C-24 14 -24 8 -26 2 Z"
            fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <circle cx="-12" cy="-6" r="4.5" fill="#E07A5F"/>
          <circle cx="2" cy="-11" r="4.5" fill="#6BA3BE"/>
          <circle cx="15" cy="-4" r="4.5" fill="#81B29A"/>
          <circle cx="6" cy="4" r="4" fill="#B8A1D9"/>
        </g>
      </g>`;

    case 'story_treehouse':
      return `<g data-town-stop="story_treehouse">
        ${glowAura}
        <!-- Organic storybook oak trunk -->
        <path d="M-26 68 C-20 26 -18 -4 -24 -34 L24 -34 C18 -4 20 26 30 68 Z"
          fill="#B37D52" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Lush sage foliage canopy -->
        <path d="M-86 -34 C-102 -78 -56 -112 -14 -100 C8 -124 58 -118 72 -84 C104 -74 102 -28 68 -16 L-64 -16 C-86 -16 -84 -24 -86 -34 Z"
          fill="url(#${u}_sage)" stroke="${TOWN_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <!-- Cozy wooden cabin tucked inside tree -->
        <path d="M-42 -10 L-38 -58 L38 -58 L42 -10 Z" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-54 -54 L0 -90 L54 -54 Z" fill="url(#${u}_coral)" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-34" r="14" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <!-- Wooden rope ladder -->
        <path d="M-12 -10 L-12 58 M12 -10 L12 58 M-12 6 L12 6 M-12 22 L12 22 M-12 38 L12 38"
          stroke="${TOWN_INK}" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Hanging glowing lantern micro-life -->
        <g transform="translate(66, -16)" class="${animated ? `${u}_lantern` : ''}">
          <path d="M0 0 L0 16" stroke="${TOWN_INK}" stroke-width="3"/>
          <circle cx="0" cy="24" r="16" fill="#F2CC8F" opacity="${nightGlow ? 0.55 : 0.28}"/>
          <path d="M-8 16 L8 16 L10 30 L-10 30 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        </g>
      </g>`;

    case 'kindness_terrarium':
      return `<g data-town-stop="kindness_terrarium">
        ${glowAura}
        <!-- Warm stone garden base -->
        <path d="M-86 48 C-86 32 86 32 86 48 L78 62 C30 70 -30 70 -78 62 Z"
          fill="#EBD6B7" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Glass storybook terrarium dome -->
        <path d="M-76 42 C-76 -46 76 -46 76 42 Z"
          fill="#6BA3BE" fill-opacity="${nightGlow ? 0.26 : 0.18}" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Mini tree & wildflowers inside dome -->
        <path d="M-8 40 L-6 12 L6 12 L8 40 Z" fill="#A8744F" stroke="${TOWN_INK}" stroke-width="3.4"/>
        <path d="M-32 14 C-42 -8 -18 -26 0 -20 C22 -26 42 -6 30 14 Z" fill="url(#${u}_sage)" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="-12" cy="-2" r="5.5" fill="#E07A5F"/><circle cx="14" cy="0" r="5.5" fill="#F2CC8F"/>
        <path d="M-48 -2 C-34 -24 -12 -32 12 -30" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
        <!-- Spinning pastel pinwheel (rüzgâr gülü) micro-life -->
        <g transform="translate(86, 44)">
          <path d="M0 16 L0 -26" stroke="${TOWN_INK}" stroke-width="4" stroke-linecap="round"/>
          <g transform="translate(0, -26)" class="${animated ? `${u}_spin` : ''}">
            <path d="M0 0 C-14 -14 -4 -24 4 -10 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C14 -14 24 -4 10 4 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C14 14 4 24 -4 10 Z" fill="#6BA3BE" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C-14 14 -24 4 -10 -4 Z" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <circle cx="0" cy="0" r="4" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2.4"/>
          </g>
        </g>
      </g>`;

    case 'play_square':
      return `<g data-town-stop="play_square">
        ${glowAura}
        <!-- Festive poles & waving pastel bunting -->
        <path d="M-76 54 L-76 -40 M76 54 L76 -40" stroke="#A8744F" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M-76 -34 Q0 -4 76 -34" fill="none" stroke="${TOWN_INK}" stroke-width="3.4"/>
        <g class="${animated ? `${u}_sway` : ''}">
          <path d="M-56 -24 L-40 -20 L-50 -2 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-24 -16 L-6 -14 L-16 4 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M10 -14 L28 -16 L18 4 Z" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M42 -20 L58 -24 L50 -2 Z" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
        <!-- Friendly curved pastel slide -->
        <path d="M-46 54 L-46 6 L-12 6 L-12 54" fill="none" stroke="${TOWN_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M-12 10 C12 12 22 44 54 48" fill="none" stroke="#E07A5F" stroke-width="11" stroke-linecap="round"/>
        <path d="M-12 10 C12 12 22 44 54 48" fill="none" stroke="${TOWN_INK}" stroke-width="3.6" stroke-linecap="round"/>
        <!-- Music xylophone bench -->
        <rect x="-32" y="34" width="44" height="14" rx="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.6"/>
      </g>`;

    case 'art_museum':
      return `<g data-town-stop="art_museum">
        ${glowAura}
        <!-- Storybook domed museum -->
        <path d="M-62 -16 C-56 -64 56 -64 62 -16 Z" fill="url(#${u}_lavender)" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-76 52 L-72 -16 L72 -16 L76 52 Z" fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Soft classical pillars & frame -->
        <rect x="-56" y="-12" width="14" height="60" rx="5" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <rect x="42" y="-12" width="14" height="60" rx="5" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <rect x="-24" y="-4" width="48" height="34" rx="8" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="-4" cy="12" r="8" fill="#F2CC8F"/>
        <path d="M-20 26 Q0 14 20 26" fill="#81B29A"/>
        <!-- Sparkling star finial -->
        <g transform="translate(0, -64)" class="${animated ? `${u}_twinkle` : ''}">
          <path d="M0 -14 L4 -4 L14 -3 L6 4 L8 14 L0 8 L-8 14 L-6 4 L-14 -3 L-4 -4 Z"
            fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
      </g>`;

    case 'magic_garage':
    default:
      return `<g data-town-stop="magic_garage">
        ${glowAura}
        <!-- Chimney puffing pastel paint-smoke clouds (micro-life!) -->
        <rect x="34" y="-56" width="18" height="34" rx="5" fill="#C98A54" stroke="${TOWN_INK}" stroke-width="4"/>
        <g class="${animated ? `${u}_puff` : ''}">
          <circle cx="44" cy="-68" r="10" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="3" opacity="0.92"/>
          <circle cx="56" cy="-84" r="13" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3" opacity="0.82"/>
          <circle cx="44" cy="-102" r="9" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.6" opacity="0.72"/>
        </g>
        <!-- Rounded vintage Magic Garage -->
        <path d="M-76 54 L-74 -14 C-72 -44 72 -44 74 -14 L76 54 Z"
          fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-84 -10 C-72 -50 72 -50 84 -10 Z"
          fill="url(#${u}_roof_sky)" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Wide arched garage bay with peeking friendly car bumper -->
        <path d="M-46 54 L-46 8 C-46 -12 46 -12 46 8 L46 54 Z"
          fill="#5E5048" stroke="${TOWN_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-34 52 C-32 24 32 24 34 52 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <circle cx="-16" cy="40" r="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <circle cx="16" cy="40" r="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <path d="M-6 43 Q0 48 6 43" fill="none" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>`;
  }
}

/**
 * 6 duraktan birini bağımsız (self-contained) resimli kitap SVG dosyası olarak üretir.
 * @param {string} stopId
 * @param {{ nightGlow?: boolean, animated?: boolean, uid?: string }} [options]
 */
function renderStandaloneStopSvg(stopId, { nightGlow = false, animated = true, uid = 'stop02' } = {}) {
  const stop = TOWN_STOPS_6.find((s) => s.id === stopId) || TOWN_STOPS_6[0];
  const u = `${uid}_${stop.id}`;
  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:center bottom;animation:${u}_ks 4.6s ease-in-out infinite}
        .${u}_lantern{transform-origin:0 0;animation:${u}_kl 3.8s ease-in-out infinite}
        .${u}_spin{animation:${u}_ksp 7s linear infinite}
        .${u}_twinkle{animation:${u}_kt 3.4s ease-in-out infinite}
        .${u}_puff{animation:${u}_kp 4.4s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kt{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes ${u}_kp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-10px) scale(1.06);opacity:.65}}
        @media(prefers-reduced-motion:reduce){.${u}_sway,.${u}_lantern,.${u}_spin,.${u}_twinkle,.${u}_puff{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -140 260 240" data-town-stop-card="${stop.id}" role="img" aria-label="${stop.trName}">
    <defs>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/></linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/></linearGradient>
      <linearGradient id="${u}_roof_sky" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/></linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/></linearGradient>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="0" cy="64" rx="92" ry="18" fill="#81B29A" opacity="0.28"/>
      ${renderStopArtwork(stop.id, { u, nightGlow, animated })}
    </g>
  </svg>`;
}


/**
 * Boya · Duy · Söyle — Paket 02: Umi'nin Yaşayan Kasabası (4 Atmosfer + Canlı Parçacıklar)
 * Klasör: src/assets-pack/studio-drops/02-yasayan-kasaba-haritasi/
 *
 * - viewBox="0 0 1600 720" panoramik resimli kitap kasaba haritası
 * - 4 Atmosfer (zaman.js & sure.js uyumlu): morning | day | sunset | night
 * - Canlı hava parçacıkları: sabah polenleri, öğle bulut/kuşlar, gün batımı fenerleri, gece ateşböcekleri
 * - 6 Ana Durak + 5 sir.js gizli sürpriz noktası
 */

const TOWN_VIEWBOX = Object.freeze({ width: 1600, height: 720 });

const TOWN_ATMOSPHERES_4 = Object.freeze({
  morning: {
    id: 'morning',
    assetSlot: 'town.map.morning',
    labelTr: 'Sabah — Polen ve Taze Güneş',
    labelEn: 'Morning — Soft Pollen & Sunrise',
    skyTop: '#A8D5E8',
    skyMid: '#E6F4F5',
    skyLow: '#FFF4DA',
    hillFar: '#A3CCB3',
    hillMid: '#8BBF9F',
    hillNear: '#79B190',
    pathFill: '#FBF0DA',
    celestialX: 240,
    celestialY: 126,
    nightGlow: false,
    particleKind: 'pollen',
    boboPose: 'idle_wave',
  },
  day: {
    id: 'day',
    assetSlot: 'town.map.day',
    labelTr: 'Öğle — Süzülen Bulutlar ve Oyun',
    labelEn: 'Daytime — Drifting Clouds & Play',
    skyTop: '#6BA3BE',
    skyMid: '#B9DFEE',
    skyLow: '#FFFDF7',
    hillFar: '#9BC7AB',
    hillMid: '#81B29A',
    hillNear: '#6EA389',
    pathFill: '#F9EBD0',
    celestialX: 790,
    celestialY: 102,
    nightGlow: false,
    particleKind: 'clouds_birds',
    boboPose: 'happy_jump',
  },
  sunset: {
    id: 'sunset',
    assetSlot: 'town.map.sunset',
    labelTr: 'Gün Batımı — Fenerler Yanıyor (sure.js: set)',
    labelEn: 'Sunset — Warm Lanterns Glow',
    skyTop: '#B8A1D9',
    skyMid: '#E8B7A6',
    skyLow: '#F5D69E',
    hillFar: '#8EA89A',
    hillMid: '#769888',
    hillNear: '#628676',
    pathFill: '#F1DEC0',
    celestialX: 1320,
    celestialY: 174,
    nightGlow: true,
    particleKind: 'lantern_glow',
    boboPose: 'sleepy_yawn',
  },
  night: {
    id: 'night',
    assetSlot: 'town.map.night',
    labelTr: 'Gece — Ateşböcekleri ve Uyku (sure.js: done)',
    labelEn: 'Night — Gentle Fireflies & Sleep',
    skyTop: '#6B608C',
    skyMid: '#8A7CB3',
    skyLow: '#557E99',
    hillFar: '#5D7E79',
    hillMid: '#4E706A',
    hillNear: '#42625B',
    pathFill: '#CFC6BA',
    celestialX: 1260,
    celestialY: 118,
    nightGlow: true,
    particleKind: 'fireflies',
    boboPose: 'sleeping_blanket',
  },
});

/**
 * zaman.js ve sure.js fazından doğru kasaba atmosferini seçer.
 * @param {{ timePart?: string, sunPhase?: string }} [ctx]
 */
function resolveTownAtmosphere({ timePart = 'day', sunPhase = 'high' } = {}) {
  if (sunPhase === 'done' || timePart === 'night') return TOWN_ATMOSPHERES_4.night;
  if (sunPhase === 'set' || timePart === 'evening') return TOWN_ATMOSPHERES_4.sunset;
  if (timePart === 'morning') return TOWN_ATMOSPHERES_4.morning;
  return TOWN_ATMOSPHERES_4.day;
}

function buildAtmosphereParticles(atm, u, animated) {
  const clsDrift = animated ? `class="${u}_drift"` : '';
  const clsTwinkle = animated ? `class="${u}_twinkle"` : '';
  const clsFloat = animated ? `class="${u}_float"` : '';

  if (atm.particleKind === 'pollen') {
    const pts = [[180,220],[390,170],[610,240],[860,180],[1080,220],[1310,190],[1460,260]];
    return `<g data-atmosphere-particles="pollen" ${clsFloat}>
      ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3) * 1.5}" fill="#FFFDF7" opacity="0.82"/>
        <circle cx="${x + 28}" cy="${y + 24}" r="3" fill="#F2CC8F" opacity="0.78"/>`).join('')}
    </g>`;
  }

  if (atm.particleKind === 'clouds_birds') {
    return `<g data-atmosphere-particles="clouds_birds" ${clsDrift}>
      <path d="M510 144 Q520 134 530 144 Q540 134 550 144" fill="none" stroke="${TOWN_INK}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
      <path d="M560 122 Q568 114 576 122 Q584 114 592 122" fill="none" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>
      <path d="M1110 148 Q1119 140 1128 148 Q1137 140 1146 148" fill="none" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.5"/>
    </g>`;
  }

  if (atm.particleKind === 'lantern_glow') {
    const lamps = [[220,420],[540,390],[880,410],[1210,430],[1440,390]];
    return `<g data-atmosphere-particles="lantern_glow" ${clsTwinkle}>
      ${lamps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#F2CC8F" opacity="0.32"/>
        <circle cx="${x}" cy="${y}" r="6" fill="#FFFDF7" opacity="0.88"/>`).join('')}
    </g>`;
  }

  // night fireflies + calm stars
  const stars = [[140,86],[320,122],[520,76],[740,118],[960,82],[1120,136],[1450,92]];
  const bugs = [[260,520],[580,550],[820,490],[1090,560],[1350,510],[1490,460]];
  return `<g data-atmosphere-particles="fireflies">
    <g ${clsTwinkle}>
      ${stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 2) * 1.5}" fill="#FFFDF7" opacity="0.85"/>`).join('')}
    </g>
    <g ${clsFloat}>
      ${bugs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#F2CC8F" opacity="0.28"/>
        <circle cx="${x}" cy="${y}" r="4.5" fill="#FFF6C9"/>`).join('')}
    </g>
  </g>`;
}

/**
 * 4 atmosferden birinde 6 duraklı + 5 sürprizli tam panoramik Yaşayan Kasaba SVG'si üretir.
 * @param {'morning' | 'day' | 'sunset' | 'night'} [atmosphereId]
 * @param {{ animated?: boolean, uid?: string }} [options]
 */
function renderLivingTownMapSvg(atmosphereId = 'day', { animated = true, uid = 'town02' } = {}) {
  const atm = TOWN_ATMOSPHERES_4[atmosphereId] || TOWN_ATMOSPHERES_4.day;
  const u = `${uid}_${atm.id}`;

  const celestial = atm.id === 'night'
    ? `<g transform="translate(${atm.celestialX}, ${atm.celestialY})">
        <circle cx="0" cy="0" r="68" fill="#F2CC8F" opacity="0.18"/>
        <path d="M12 -36 C-24 -36 -42 -4 -30 24 C-18 50 22 52 40 30 C16 36 -4 18 -2 -6 C0 -20 5 -30 12 -36 Z"
          fill="#F9DFAA" stroke="${TOWN_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M-12 6 Q-6 12 0 6" fill="none" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`
    : `<g transform="translate(${atm.celestialX}, ${atm.celestialY})">
        <circle cx="0" cy="0" r="78" fill="url(#${u}_sun_glow)"/>
        <circle cx="0" cy="0" r="40" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.2" stroke-opacity="0.45"/>
      </g>`;

  const css = animated
    ? `<style>
        .${u}_drift{animation:${u}_kd 14s ease-in-out infinite}
        .${u}_float{animation:${u}_kf 4.2s ease-in-out infinite}
        .${u}_twinkle{animation:${u}_kt 3.4s ease-in-out infinite}
        .${u}_sway{transform-origin:center bottom;animation:${u}_ks 4.6s ease-in-out infinite}
        .${u}_lantern{transform-origin:0 0;animation:${u}_kl 3.8s ease-in-out infinite}
        .${u}_spin{animation:${u}_ksp 7s linear infinite}
        .${u}_puff{animation:${u}_kp 4.4s ease-in-out infinite}
        @keyframes ${u}_kd{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ${u}_kt{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-10px) scale(1.06);opacity:.65}}
        @media(prefers-reduced-motion:reduce){.${u}_drift,.${u}_float,.${u}_twinkle,.${u}_sway,.${u}_lantern,.${u}_spin,.${u}_puff{animation:none!important}}
      </style>`
    : '';

  const stopsSvg = TOWN_STOPS_6.map((stop) => {
    const x = Math.round((stop.xPercent / 100) * 1600);
    const y = Math.round((stop.yPercent / 100) * 720);
    return `<g transform="translate(${x}, ${y})">${renderStopArtwork(stop.id, { u, nightGlow: atm.nightGlow, animated })}</g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" data-town-atmosphere="${atm.id}" role="img" aria-label="Umi Yaşayan Kasabası — ${atm.labelTr}">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${atm.skyTop}"/>
        <stop offset="56%" stop-color="${atm.skyMid}"/>
        <stop offset="100%" stop-color="${atm.skyLow}"/>
      </linearGradient>
      <radialGradient id="${u}_sun_glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.9"/>
        <stop offset="60%" stop-color="#F2CC8F" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/></linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/></linearGradient>
      <linearGradient id="${u}_roof_sky" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/></linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/></linearGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <!-- Sky backdrop -->
      <rect width="1600" height="720" fill="url(#${u}_sky)"/>
      ${celestial}

      <!-- Fluffy storybook clouds -->
      <g class="${animated ? `${u}_drift` : ''}" opacity="${atm.id === 'night' ? 0.36 : 0.9}">
        <path d="M168 158 C154 158 148 144 158 136 C166 118 194 114 212 126 C228 110 264 116 272 136 C288 138 292 158 276 158 Z" fill="#FFFDF7"/>
        <path d="M848 154 C832 154 826 138 838 128 C848 106 882 102 904 116 C924 98 966 106 976 128 C996 130 1000 154 980 154 Z" fill="#FFFDF7" data-secret-id="secret_cloud_rainbow"/>
        <path d="M1370 144 C1358 144 1352 132 1360 124 C1368 110 1392 108 1408 118 C1422 106 1450 112 1456 126 C1468 128 1470 144 1456 144 Z" fill="#FFFDF7"/>
      </g>

      <!-- Far rolling hills -->
      <path d="M-20 390 C220 278 440 318 680 356 C940 398 1180 284 1620 352 L1620 740 L-20 740 Z" fill="${atm.hillFar}"/>
      <!-- Mid hills -->
      <path d="M-20 448 C280 374 520 434 820 398 C1120 362 1360 412 1620 382 L1620 740 L-20 740 Z" fill="${atm.hillMid}"/>
      <!-- Near meadow -->
      <path d="M-20 526 C310 478 620 536 960 494 C1240 462 1440 508 1620 486 L1620 740 L-20 740 Z" fill="${atm.hillNear}"/>

      <!-- Winding warm cream town road linking all 6 stops -->
      <path d="M80 620 C240 568 380 510 540 548 C720 590 920 520 1120 554 C1290 582 1420 548 1560 566"
        fill="none" stroke="${atm.pathFill}" stroke-width="52" stroke-linecap="round"/>
      <path d="M80 620 C240 568 380 510 540 548 C720 590 920 520 1120 554 C1290 582 1420 548 1560 566"
        fill="none" stroke="${TOWN_INK}" stroke-width="3" stroke-dasharray="10 14" stroke-linecap="round" opacity="0.28"/>

      <!-- Quiet lily-pad pond for secret_pond_frog -->
      <g transform="translate(690, 560)" data-secret-id="secret_pond_frog">
        <path d="M-86 8 C-88 -18 -24 -30 34 -24 C86 -18 98 10 66 28 C28 46 -64 42 -86 8 Z"
          fill="#6BA3BE" opacity="${atm.id === 'night' ? 0.65 : 0.85}" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <ellipse cx="-24" cy="4" rx="20" ry="9" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <ellipse cx="28" cy="12" rx="16" ry="7" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.6"/>
      </g>

      <!-- All 6 Storybook Stops -->
      ${stopsSvg}

      <!-- Additional sir.js Secret Spots -->
      <g transform="translate(416, 432)" data-secret-id="secret_hollow_bunny">
        <ellipse cx="0" cy="8" rx="18" ry="11" fill="#5E4534" stroke="${TOWN_INK}" stroke-width="3"/>
        <path d="M-7 4 C-9 -12 -2 -14 0 2 M3 4 C5 -12 12 -10 8 4" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g transform="translate(1152, 547)" data-secret-id="secret_garden_firefly">
        <circle cx="-12" cy="8" r="7" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.4"/>
        <circle cx="8" cy="10" r="6" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.4"/>
        <circle cx="0" cy="-6" r="12" fill="#F2CC8F" opacity="0.4"/>
        <circle cx="0" cy="-6" r="4.5" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2"/>
      </g>
      <g transform="translate(1472, 490)" data-secret-id="secret_garage_horn">
        <circle cx="-10" cy="0" r="9" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.8"/>
        <path d="M-2 -3 L14 -9 L14 9 L-2 3 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>

      <!-- Atmosphere Living Particles -->
      ${buildAtmosphereParticles(atm, u, animated)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TOWN_PACK02 = {
    TOWN_VIEWBOX,
    TOWN_ATMOSPHERES_4,
    TOWN_STOPS_6,
    TOWN_SECRETS_5,
    resolveTownAtmosphere,
    renderLivingTownMapSvg,
    renderStandaloneStopSvg,
  };
}

})();
// ---- 03a-masal-sahneleri-macera (adventure-scenes.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 03a: Etkileşimli Masal Sahneleri (Macera & Değer)
 * Klasör: src/assets-pack/studio-drops/03a-masal-sahneleri-macera/
 *
 * - 4 adet 16:9 (1600×900) Modern Avrupa resimli çocuk kitabı sahnesi
 * - Her sahnede bütünleşik `bobo-slot` ve `magic-loop-hero-slot` sahne yatakları
 * - Her sahnede 4 dokunulabilir (Tap-to-Glow) çift dilli TR/EN hotspot katmanı
 * - Sanat İncili: #3D322C organik bezier kontur, Calm Tech guaj paleti, kâğıt greni
 */

const SCENE_INK = '#3D322C';
const SCENE_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

const ADVENTURE_SCENES_4 = Object.freeze([
  {
    id: 'forest_clearing',
    assetSlot: 'scene.adventure.forest_clearing',
    fileName: 'svg/scene-forest_clearing.svg',
    trName: 'Güneşli Orman Açıklığı',
    enName: 'Sunlit Forest Clearing',
    valueTr: 'Cesaret & Keşif',
    valueEn: 'Courage & Discovery',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.curious_peek',
    slots: {
      bobo: { x: 460, y: 690, xPercent: 28.8, yPercent: 76.7, width: 260, height: 260 },
      hero: { x: 1120, y: 675, xPercent: 70.0, yPercent: 75.0, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'forest_mushroom', xPercent: 14, yPercent: 77, wordEn: 'red mushroom', wordTr: 'benekli mantar', reactionTr: 'Benekli mantarın altından minik bir uğurböceği gülümsedi!' },
      { id: 'forest_birdhouse', xPercent: 21, yPercent: 34, wordEn: 'birdhouse', wordTr: 'kuş evi', reactionTr: 'Cik cik! Mavi kuş ağaçtaki evinden şarkı söyledi!' },
      { id: 'forest_butterfly', xPercent: 56, yPercent: 46, wordEn: 'butterfly', wordTr: 'kelebek', reactionTr: 'Lavanta kanatlı kelebek çiçeklerin üstünde döndü!' },
      { id: 'forest_acorn', xPercent: 86, yPercent: 79, wordEn: 'golden acorn', wordTr: 'meşe palamudu', reactionTr: 'Sincap dostun için tatlı bir meşe palamudu buldun!' },
    ],
  },
  {
    id: 'rainbow_bridge',
    assetSlot: 'scene.adventure.rainbow_bridge',
    fileName: 'svg/scene-rainbow_bridge.svg',
    trName: 'Gökkuşağı Köprüsü Vadisi',
    enName: 'Rainbow Bridge Valley',
    valueTr: 'Yardımlaşma',
    valueEn: 'Helping Together',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.gentle_help',
    slots: {
      bobo: { x: 430, y: 680, xPercent: 26.9, yPercent: 75.6, width: 260, height: 260 },
      hero: { x: 1160, y: 668, xPercent: 72.5, yPercent: 74.2, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'bridge_rainbow', xPercent: 50, yPercent: 22, wordEn: 'rainbow', wordTr: 'gökkuşağı', reactionTr: 'Pastel gökkuşağı parıldadı ve tüm vadi ısındı!' },
      { id: 'bridge_boat', xPercent: 52, yPercent: 79, wordEn: 'paper boat', wordTr: 'kâğıt tekne', reactionTr: 'Sarı kâğıt tekne nehirde nazikçe süzüldü!' },
      { id: 'bridge_cloud', xPercent: 18, yPercent: 22, wordEn: 'fluffy cloud', wordTr: 'pamuk bulut', reactionTr: 'Pamuk bulut hafif bir meltem gönderdi!' },
      { id: 'bridge_lantern', xPercent: 83, yPercent: 53, wordEn: 'bridge lantern', wordTr: 'köprü feneri', reactionTr: 'Köprü başındaki bal sarısı fener neşeyle parladı!' },
    ],
  },
  {
    id: 'lighthouse_cove',
    assetSlot: 'scene.adventure.lighthouse_cove',
    fileName: 'svg/scene-lighthouse_cove.svg',
    trName: 'Deniz Feneri Koyu',
    enName: 'Sunny Lighthouse Cove',
    valueTr: 'Merak & Sabır',
    valueEn: 'Curiosity & Patience',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.happy_jump',
    slots: {
      bobo: { x: 450, y: 710, xPercent: 28.1, yPercent: 78.9, width: 260, height: 260 },
      hero: { x: 1090, y: 695, xPercent: 68.1, yPercent: 77.2, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'cove_lighthouse', xPercent: 84, yPercent: 34, wordEn: 'lighthouse', wordTr: 'deniz feneri', reactionTr: 'Deniz feneri gemilere sıcak bir ışık selamı yolladı!' },
      { id: 'cove_sailboat', xPercent: 48, yPercent: 48, wordEn: 'sailboat', wordTr: 'yelkenli', reactionTr: 'Mercan yelkenli dalgaların üstünde neşeyle sallandı!' },
      { id: 'cove_starfish', xPercent: 18, yPercent: 82, wordEn: 'starfish', wordTr: 'deniz yıldızı', reactionTr: 'Kumsaldaki mercan deniz yıldızı parıldadı!' },
      { id: 'cove_shell', xPercent: 72, yPercent: 84, wordEn: 'seashell', wordTr: 'deniz kabuğu', reactionTr: 'Deniz kabuğunu dinledin: şşş, sakin dalga sesi!' },
    ],
  },
  {
    id: 'sharing_picnic',
    assetSlot: 'scene.adventure.sharing_picnic',
    fileName: 'svg/scene-sharing_picnic.svg',
    trName: 'Paylaşım Pikniği Çayırı',
    enName: 'Sharing Picnic Meadow',
    valueTr: 'Nezaket & Paylaşma',
    valueEn: 'Kindness & Sharing',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.proud_clap',
    slots: {
      bobo: { x: 450, y: 695, xPercent: 28.1, yPercent: 77.2, width: 260, height: 260 },
      hero: { x: 1150, y: 695, xPercent: 71.9, yPercent: 77.2, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'picnic_basket', xPercent: 50, yPercent: 69, wordEn: 'picnic basket', wordTr: 'piknik sepeti', reactionTr: 'Piknik sepetinden paylaşmalık taze elmalar çıktı!' },
      { id: 'picnic_kite', xPercent: 26, yPercent: 24, wordEn: 'kite', wordTr: 'uçurtma', reactionTr: 'Renkli uçurtma rüzgârla gökyüzünde dans etti!' },
      { id: 'picnic_apple_tree', xPercent: 85, yPercent: 38, wordEn: 'apple tree', wordTr: 'elma ağacı', reactionTr: 'Ağaçtaki tatlı elmalar güneşle kızardı!' },
      { id: 'picnic_teapot', xPercent: 61, yPercent: 78, wordEn: 'warm teapot', wordTr: 'çaydanlık', reactionTr: 'Ihlamur çaydanlığından mis gibi çiçek kokusu yükseldi!' },
    ],
  },
]);

function renderSlotBeds(scene, showSlotGuides) {
  const { bobo, hero } = scene.slots;
  const guideStyle = showSlotGuides ? 'opacity="0.72"' : 'opacity="0"';
  return `
    <!-- Grounded Storybook Slot Beds (Umi & Magic Loop Child Hero) -->
    <g data-slot="bobo-slot" data-anchor="${bobo.x},${bobo.y}">
      <ellipse cx="${bobo.x}" cy="${bobo.y + 42}" rx="112" ry="26" fill="#3D322C" opacity="0.1"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="124" ry="30" fill="#FFFDF7" opacity="0.28"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="108" ry="24" fill="none" stroke="#E07A5F" stroke-width="3.5" stroke-dasharray="10 10" ${guideStyle}/>
    </g>
    <g data-slot="magic-loop-hero-slot" data-anchor="${hero.x},${hero.y}">
      <ellipse cx="${hero.x}" cy="${hero.y + 44}" rx="124" ry="28" fill="#3D322C" opacity="0.1"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="138" ry="34" fill="#F2CC8F" opacity="0.26"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="120" ry="26" fill="none" stroke="#6BA3BE" stroke-width="3.5" stroke-dasharray="10 10" ${guideStyle}/>
    </g>
  `;
}

function renderSceneBody(sceneId, u, animated) {
  const sway = animated ? `class="${u}_sway"` : '';
  const floatCls = animated ? `class="${u}_float"` : '';
  const glowCls = animated ? `class="${u}_glow"` : '';

  switch (sceneId) {
    case 'forest_clearing':
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_warm)"/>
        <!-- Sunbeams filtering into clearing -->
        <circle cx="820" cy="140" r="160" fill="url(#${u}_sun_halo)"/>
        <path d="M620 0 L420 900 L660 900 L820 0 Z" fill="#FFFDF7" opacity="0.16"/>
        <path d="M880 0 L960 900 L1200 900 L1040 0 Z" fill="#FFFDF7" opacity="0.14"/>
        <!-- Layered forest hills -->
        <path d="M-20 470 C280 350 610 410 920 380 C1220 350 1440 400 1620 360 L1620 920 L-20 920 Z" fill="#9AC5AE"/>
        <path d="M-20 560 C340 480 720 550 1120 495 C1360 460 1510 500 1620 485 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>
        <!-- Left & Right Storybook Oak Framing Trees -->
        <path d="M60 900 C84 620 96 420 74 220 L184 220 C166 440 176 640 206 900 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="5"/>
        <path d="M-40 250 C-30 80 140 20 260 90 C380 40 480 150 410 260 C360 340 120 350 -40 250 Z" fill="url(#${u}_sage)" stroke="${SCENE_INK}" stroke-width="5"/>
        <path d="M1410 900 C1430 650 1440 440 1420 240 L1534 240 C1514 450 1528 650 1554 900 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="5"/>
        <path d="M1200 240 C1180 100 1330 30 1460 80 C1580 50 1660 170 1620 270 C1520 350 1280 340 1200 240 Z" fill="url(#${u}_sage)" stroke="${SCENE_INK}" stroke-width="5"/>
        <!-- Sunlit clearing path -->
        <path d="M220 900 C420 740 620 690 810 705 C1010 720 1220 745 1410 900 Z" fill="#F8EBD2" opacity="0.65"/>
        <!-- Hotspot 1: Birdhouse -->
        <g transform="translate(336, 306)" data-hotspot-id="forest_birdhouse" ${sway}>
          <path d="M0 -42 L0 0" stroke="${SCENE_INK}" stroke-width="3.6"/>
          <path d="M-34 8 L-30 56 L30 56 L34 8 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-44 12 L0 -20 L44 12 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
          <circle cx="0" cy="30" r="11" fill="#5E4534" stroke="${SCENE_INK}" stroke-width="3"/>
        </g>
        <!-- Hotspot 2: Spotted Mushroom -->
        <g transform="translate(224, 694)" data-hotspot-id="forest_mushroom">
          <path d="M-16 44 C-14 14 -14 -4 -10 -12 L10 -12 C14 -4 14 14 16 44 Z" fill="#FFF8EC" stroke="${SCENE_INK}" stroke-width="4"/>
          <path d="M-48 -6 C-44 -48 44 -48 48 -6 C26 4 -26 4 -48 -6 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <circle cx="-18" cy="-22" r="7" fill="#FFFDF7"/><circle cx="14" cy="-26" r="8" fill="#FFFDF7"/><circle cx="2" cy="-12" r="5.5" fill="#FFFDF7"/>
        </g>
        <!-- Hotspot 3: Lavender Butterfly -->
        <g transform="translate(896, 414)" data-hotspot-id="forest_butterfly" ${floatCls}>
          <path d="M-4 0 C-34 -34 -52 -2 -18 14 C-40 24 -20 44 -4 14 Z" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.4"/>
          <path d="M4 0 C34 -34 52 -2 18 14 C40 24 20 44 4 14 Z" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.4"/>
          <rect x="-4" y="-12" width="8" height="30" rx="4" fill="${SCENE_INK}"/>
        </g>
        <!-- Hotspot 4: Golden Acorn -->
        <g transform="translate(1376, 710)" data-hotspot-id="forest_acorn" ${glowCls}>
          <path d="M-20 4 C-22 30 22 30 20 4 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3.8"/>
          <path d="M-26 6 C-26 -14 26 -14 26 6 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="3.8"/>
          <path d="M0 -10 L4 -22" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linecap="round"/>
        </g>
      `;

    case 'rainbow_bridge':
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_day)"/>
        <!-- Hotspot 1: Pastel Rainbow Arch -->
        <g data-hotspot-id="bridge_rainbow" ${glowCls}>
          <path d="M220 520 C360 110 1240 110 1380 520" fill="none" stroke="#E07A5F" stroke-width="26" stroke-linecap="round" opacity="0.72"/>
          <path d="M250 520 C385 144 1215 144 1350 520" fill="none" stroke="#F2CC8F" stroke-width="24" stroke-linecap="round" opacity="0.78"/>
          <path d="M280 520 C410 178 1190 178 1320 520" fill="none" stroke="#81B29A" stroke-width="22" stroke-linecap="round" opacity="0.72"/>
          <path d="M310 520 C435 212 1165 212 1290 520" fill="none" stroke="#B8A1D9" stroke-width="20" stroke-linecap="round" opacity="0.72"/>
        </g>
        <!-- Hotspot 2: Fluffy Cloud -->
        <g transform="translate(288, 198)" data-hotspot-id="bridge_cloud" ${floatCls}>
          <path d="M-92 22 C-112 22 -118 -2 -100 -14 C-90 -44 -48 -50 -20 -32 C4 -58 58 -48 70 -16 C98 -12 104 22 76 22 Z"
            fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="3.4" stroke-opacity="0.35"/>
        </g>
        <!-- Soft Valley Hills & Gentle River -->
        <path d="M-20 470 C360 390 660 460 1000 410 C1280 370 1480 420 1620 390 L1620 920 L-20 920 Z" fill="#9AC5AE"/>
        <path d="M-20 545 C290 500 540 535 720 580 L610 920 L-20 920 Z" fill="url(#${u}_meadow)"/>
        <path d="M900 575 C1120 525 1380 505 1620 540 L1620 920 L990 920 Z" fill="url(#${u}_meadow)"/>
        <path d="M620 545 C740 545 880 545 990 545 L1030 920 L570 920 Z" fill="url(#${u}_water)"/>
        <!-- Storybook Arched Wooden Bridge -->
        <path d="M510 575 C690 485 910 485 1090 575 L1090 620 C910 535 690 535 510 620 Z"
          fill="#D99B62" stroke="${SCENE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M540 558 L540 512 M660 518 L660 472 M800 500 L800 454 M940 518 L940 472 M1060 558 L1060 512"
          stroke="${SCENE_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M530 516 C700 442 900 442 1070 516" fill="none" stroke="${SCENE_INK}" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Hotspot 3: Paper Boat -->
        <g transform="translate(832, 712)" data-hotspot-id="bridge_boat" ${sway}>
          <path d="M-44 6 L44 6 L28 24 L-28 24 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-26 6 L0 -26 L26 6 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot 4: Bridge Lantern Post -->
        <g transform="translate(1328, 477)" data-hotspot-id="bridge_lantern" ${glowCls}>
          <path d="M0 95 L0 -12 C0 -32 -24 -32 -24 -12" fill="none" stroke="${SCENE_INK}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="-24" cy="4" r="26" fill="#F2CC8F" opacity="0.38"/>
          <path d="M-34 -8 L-14 -8 L-12 14 L-36 14 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
      `;

    case 'lighthouse_cove':
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_day)"/>
        <circle cx="310" cy="146" r="110" fill="url(#${u}_sun_halo)"/>
        <circle cx="310" cy="146" r="52" fill="#F2CC8F"/>
        <!-- Calm Sea Horizon & Gentle Waves -->
        <rect x="0" y="420" width="1600" height="250" fill="url(#${u}_water)"/>
        <path d="M120 490 Q170 474 220 490 Q270 474 320 490" fill="none" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <path d="M880 516 Q930 500 980 516 Q1030 500 1080 516" fill="none" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <!-- Sandy Cove Shoreline -->
        <path d="M-20 620 C380 570 760 650 1160 595 C1380 565 1510 580 1620 555 L1620 920 L-20 920 Z" fill="#F6E5C6"/>
        <path d="M-20 620 C380 570 760 650 1160 595 C1380 565 1510 580 1620 555" fill="none" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
        <!-- Rocky Bluff + Hotspot 1: Lighthouse -->
        <path d="M1190 590 C1230 470 1440 450 1620 500 L1620 630 L1190 630 Z" fill="#9AC5AE" stroke="${SCENE_INK}" stroke-width="4.5"/>
        <g transform="translate(1344, 306)" data-hotspot-id="cove_lighthouse">
          <path d="M-38 200 L-26 -20 L26 -20 L38 200 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="4.6" stroke-linejoin="round"/>
          <path d="M-31 80 L31 80 L34 128 L-34 128 Z" fill="#E07A5F"/>
          <path d="M-28 0 L28 0 L30 42 L-30 42 Z" fill="#E07A5F"/>
          <rect x="-22" y="-56" width="44" height="36" rx="6" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="4"/>
          <path d="M-32 -54 L0 -88 L32 -54 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <circle cx="0" cy="-38" r="56" fill="#F2CC8F" opacity="0.34" ${glowCls}/>
        </g>
        <!-- Hotspot 2: Coral Sailboat -->
        <g transform="translate(768, 432)" data-hotspot-id="cove_sailboat" ${sway}>
          <path d="M-54 24 L54 24 C44 48 -44 48 -54 24 Z" fill="#C98A54" stroke="${SCENE_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-4 24 L-4 -54 L42 16 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-12 18 L-12 -38 L-44 18 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot 3: Starfish -->
        <g transform="translate(288, 738)" data-hotspot-id="cove_starfish">
          <path d="M0 -30 L9 -9 L32 -7 L14 8 L20 30 L0 17 L-20 30 L-14 8 L-32 -7 L-9 -9 Z"
            fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot 4: Seashell -->
        <g transform="translate(1152, 756)" data-hotspot-id="cove_shell" ${glowCls}>
          <path d="M-28 16 C-34 -14 -14 -26 0 -26 C14 -26 34 -14 28 16 Z" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M0 -24 L0 14 M-14 -18 L-8 14 M14 -18 L8 14" stroke="${SCENE_INK}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      `;

    case 'sharing_picnic':
    default:
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_warm)"/>
        <circle cx="1280" cy="136" r="118" fill="url(#${u}_sun_halo)"/>
        <circle cx="1280" cy="136" r="48" fill="#F2CC8F"/>
        <!-- Rolling sunlit picnic meadow -->
        <path d="M-20 450 C340 365 720 435 1120 385 C1360 355 1500 390 1620 375 L1620 920 L-20 920 Z" fill="#9AC5AE"/>
        <path d="M-20 555 C380 495 820 555 1240 505 C1440 480 1550 505 1620 495 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>
        <!-- Cozy Gingham Picnic Blanket in Center -->
        <path d="M510 680 L1090 680 L1210 830 L390 830 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M630 680 L570 830 M800 680 L800 830 M970 680 L1030 830" stroke="#E07A5F" stroke-width="18" opacity="0.24"/>
        <path d="M470 730 L1130 730 M430 784 L1170 784" stroke="#E07A5F" stroke-width="16" opacity="0.22"/>
        <!-- Hotspot 1: Apple Tree -->
        <g transform="translate(1360, 342)" data-hotspot-id="picnic_apple_tree">
          <path d="M-28 240 C-22 140 -22 60 -28 0 L28 0 C22 60 22 140 32 240 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="4.8"/>
          <path d="M-134 10 C-156 -84 -74 -152 0 -132 C84 -158 164 -80 132 14 C102 68 -104 68 -134 10 Z"
            fill="url(#${u}_sage)" stroke="${SCENE_INK}" stroke-width="4.8"/>
          <circle cx="-58" cy="-42" r="14" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.2"/>
          <circle cx="38" cy="-58" r="14" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.2"/>
          <circle cx="62" cy="-6" r="13" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.2"/>
        </g>
        <!-- Hotspot 2: Flying Kite -->
        <g transform="translate(416, 216)" data-hotspot-id="picnic_kite" ${floatCls}>
          <path d="M0 -44 L34 0 L0 48 L-34 0 Z" fill="#6BA3BE" stroke="${SCENE_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M0 -44 L34 0 L0 0 Z" fill="#F2CC8F"/>
          <path d="M0 48 C-16 86 24 114 -10 156" fill="none" stroke="${SCENE_INK}" stroke-width="3.2" stroke-linecap="round"/>
        </g>
        <!-- Hotspot 3: Wicker Picnic Basket -->
        <g transform="translate(800, 622)" data-hotspot-id="picnic_basket">
          <path d="M-46 14 C-46 -32 46 -32 46 14" fill="none" stroke="${SCENE_INK}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M-56 14 L56 14 L46 66 L-46 66 Z" fill="#E6B87A" stroke="${SCENE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <path d="M-60 14 L60 14 L56 26 L-56 26 Z" fill="#C98A54" stroke="${SCENE_INK}" stroke-width="4"/>
          <circle cx="-16" cy="6" r="11" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3"/>
          <circle cx="14" cy="4" r="11" fill="#81B29A" stroke="${SCENE_INK}" stroke-width="3"/>
        </g>
        <!-- Hotspot 4: Warm Teapot -->
        <g transform="translate(976, 702)" data-hotspot-id="picnic_teapot" ${glowCls}>
          <ellipse cx="0" cy="14" rx="28" ry="22" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.8"/>
          <path d="M26 10 C42 4 42 22 24 22" fill="none" stroke="${SCENE_INK}" stroke-width="4" stroke-linecap="round"/>
          <path d="M-24 10 L-42 -2" stroke="${SCENE_INK}" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="0" cy="-10" r="6" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3"/>
        </g>
      `;
  }
}

/**
 * 16:9 (1600×900) Macera & Değer resimli kitap sahnesi üretir.
 * @param {'forest_clearing'|'rainbow_bridge'|'lighthouse_cove'|'sharing_picnic'} [sceneId]
 * @param {{ animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
function renderAdventureSceneSvg(
  sceneId = 'forest_clearing',
  { animated = true, showSlotGuides = false, uid = 'sc03a' } = {},
) {
  const scene = ADVENTURE_SCENES_4.find((s) => s.id === sceneId) || ADVENTURE_SCENES_4[0];
  const u = `${uid}_${scene.id}`;
  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4.4s ease-in-out infinite}
        .${u}_float{animation:${u}_kf 4s ease-in-out infinite}
        .${u}_glow{animation:${u}_kg 3.6s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ${u}_kg{0%,100%{opacity:.78}50%{opacity:1}}
        @media(prefers-reduced-motion:reduce){.${u}_sway,.${u}_float,.${u}_glow{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-scene-id="${scene.id}" data-scene-pack="03a" role="img" aria-label="${scene.trName}">
    <defs>
      <linearGradient id="${u}_sky_warm" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#A8D5E8"/><stop offset="58%" stop-color="#E7F4F2"/><stop offset="100%" stop-color="#FFF5DE"/>
      </linearGradient>
      <linearGradient id="${u}_sky_day" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6BA3BE"/><stop offset="56%" stop-color="#B9DFEE"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8BC0A5"/><stop offset="100%" stop-color="#6EA389"/>
      </linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/>
      </linearGradient>
      <linearGradient id="${u}_water" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#87BDD6"/><stop offset="100%" stop-color="#5B92AD"/>
      </linearGradient>
      <radialGradient id="${u}_sun_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF6CA" stop-opacity="0.92"/>
        <stop offset="62%" stop-color="#F2CC8F" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      ${renderSceneBody(scene.id, u, animated)}
      ${renderSlotBeds(scene, showSlotGuides)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SCENES_03A = {
    SCENE_VIEWBOX,
    ADVENTURE_SCENES_4,
    renderAdventureSceneSvg,
  };
}

})();
// ---- 03b-masal-sahneleri-uyku (bedtime-scenes.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 03b: Uyku Kitabı Sahneleri (Akşam Sakin Mod)
 * Klasör: src/assets-pack/studio-drops/03b-masal-sahneleri-uyku/
 *
 * - 4 adet 16:9 (1600×900) Akşam Sakin Modu uyku masalı arka planı
 * - Aşamalı Işık Kısma (Dim-to-Sleep: 'warm' | 'dim' | 'sleep', sure.js uyumlu)
 * - 5.2 saniyelik sakin nefes ritmine eşzamanlı Ay ışığı halesi ve bulut salınımı
 * - Bütünleşik bobo-slot & magic-loop-hero-slot + 16 çift dilli uyku hotspot'u
 * - Sanat İncili: Korkutucu siyah yok; yumuşak lavanta (#9C87C2), sakin gece mavisi (#557E99),
 *   fener sarısı (#F2CC8F), uyku adaçayı (#6B9982) ve #3D322C kontur.
 */

const BEDTIME_INK = '#3D322C';
const BEDTIME_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

const BEDTIME_SCENES_4 = Object.freeze([
  {
    id: 'moon_cloud_bed',
    assetSlot: 'scene.bedtime.moon_cloud_bed',
    fileName: 'svg/bedtime-moon_cloud_bed.svg',
    trName: 'Ay Dede Bulut Yatağı',
    enName: 'Moon & Cloud Cradle',
    ritualTr: 'Sakinleşme & Esneme',
    ritualEn: 'Winding Down',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.sleepy_yawn',
    slots: {
      bobo: { x: 470, y: 660, xPercent: 29.4, yPercent: 73.3, width: 260, height: 260 },
      hero: { x: 1120, y: 650, xPercent: 70.0, yPercent: 72.2, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'moon_crescent', xPercent: 80, yPercent: 23, wordEn: 'sleepy moon', wordTr: 'uykulu ay dede', reactionTr: 'Ay Dede usulca göz kırptı: iyi geceler minik dost!' },
      { id: 'moon_star_pillow', xPercent: 50, yPercent: 69, wordEn: 'star pillow', wordTr: 'yıldız yastık', reactionTr: 'Yumuşacık yıldız yastık mışıl mışıl esnedi.' },
      { id: 'moon_bell_star', xPercent: 22, yPercent: 26, wordEn: 'lullaby star', wordTr: 'ninni yıldızı', reactionTr: 'Ninni yıldızı hafifçe parlayıp dinlenmeye geçti.' },
      { id: 'moon_blanket_cloud', xPercent: 52, yPercent: 83, wordEn: 'soft cloud', wordTr: 'pamuk bulut', reactionTr: 'Pamuk bulut sıcak bir yorgan gibi sarıldı.' },
    ],
  },
  {
    id: 'lantern_tent',
    assetSlot: 'scene.bedtime.lantern_tent',
    fileName: 'svg/bedtime-lantern_tent.svg',
    trName: 'Fenerli Uyku Çadırı',
    enName: 'Cozy Lantern Tent',
    ritualTr: 'Güven & Huzur',
    ritualEn: 'Warmth & Safety',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.pajama_ready',
    slots: {
      bobo: { x: 460, y: 700, xPercent: 28.8, yPercent: 77.8, width: 260, height: 260 },
      hero: { x: 1130, y: 695, xPercent: 70.6, yPercent: 77.2, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'tent_lantern', xPercent: 50, yPercent: 45, wordEn: 'warm lantern', wordTr: 'sıcak fener', reactionTr: 'Çadır fenerinin ışığı uyku için biraz daha kısıldı.' },
      { id: 'tent_owl', xPercent: 18, yPercent: 39, wordEn: 'sleepy owl', wordTr: 'uykulu baykuş', reactionTr: 'Huu huu… Minik baykuş dalında gözlerini kapattı.' },
      { id: 'tent_constellation', xPercent: 76, yPercent: 22, wordEn: 'twinkle stars', wordTr: 'uyku yıldızları', reactionTr: 'Yıldızlar gökyüzünde yavaşça nefes alıyor.' },
      { id: 'tent_mug', xPercent: 60, yPercent: 79, wordEn: 'warm milk', wordTr: 'ılık süt', reactionTr: 'Ilık süt fincanından huzurlu bir sıcaklık yayıldı.' },
    ],
  },
  {
    id: 'starry_window',
    assetSlot: 'scene.bedtime.starry_window',
    fileName: 'svg/bedtime-starry_window.svg',
    trName: 'Yıldızlı Pencere Odası',
    enName: 'Starry Window Bedroom',
    ritualTr: 'İyi Geceler Ritüeli',
    ritualEn: 'Goodnight Routine',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.sleeping_blanket',
    slots: {
      bobo: { x: 460, y: 705, xPercent: 28.8, yPercent: 78.3, width: 260, height: 260 },
      hero: { x: 1120, y: 700, xPercent: 70.0, yPercent: 77.8, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'room_lamp', xPercent: 18, yPercent: 61, wordEn: 'night lamp', wordTr: 'gece lambası', reactionTr: 'Gece lambası yumuşak bal ışığına geçti.' },
      { id: 'room_window_moon', xPercent: 50, yPercent: 33, wordEn: 'night window', wordTr: 'yıldızlı pencere', reactionTr: 'Pencereden sakin bir ay ışığı odaya süzüldü.' },
      { id: 'room_book', xPercent: 83, yPercent: 65, wordEn: 'storybook', wordTr: 'masal kitabı', reactionTr: 'Bugünün masalı kapandı, yarın yeni macera var!' },
      { id: 'room_mobile', xPercent: 76, yPercent: 22, wordEn: 'star mobile', wordTr: 'yıldız dönence', reactionTr: 'Yıldız dönence usulca dönüp ninni fısıldadı.' },
    ],
  },
  {
    id: 'firefly_meadow',
    assetSlot: 'scene.bedtime.firefly_meadow',
    fileName: 'svg/bedtime-firefly_meadow.svg',
    trName: 'Ateşböceği Uyku Çayırı',
    enName: 'Firefly Lullaby Meadow',
    ritualTr: 'Tatlı Rüyalar',
    ritualEn: 'Sweet Dreams',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.breathing_calm',
    slots: {
      bobo: { x: 470, y: 695, xPercent: 29.4, yPercent: 77.2, width: 260, height: 260 },
      hero: { x: 1120, y: 690, xPercent: 70.0, yPercent: 76.7, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'meadow_firefly', xPercent: 50, yPercent: 52, wordEn: 'firefly', wordTr: 'ateşböceği', reactionTr: 'Altın ateşböceği nefes ritmiyle yavaşça parladı.' },
      { id: 'meadow_flower', xPercent: 19, yPercent: 76, wordEn: 'sleeping flower', wordTr: 'uyuyan çiçek', reactionTr: 'Lavanta çiçeği yapraklarını gece için nazikçe kapattı.' },
      { id: 'meadow_moon_pond', xPercent: 56, yPercent: 79, wordEn: 'moon pond', wordTr: 'ay göleti', reactionTr: 'Göletteki ay yansıması dingin bir halka çizdi.' },
      { id: 'meadow_star_jar', xPercent: 84, yPercent: 71, wordEn: 'lantern jar', wordTr: 'ışık kavanozu', reactionTr: 'Işık kavanozu rüyalara eşlik etmek için hafifçe parladı.' },
    ],
  },
]);

const DIM_STAGES = Object.freeze({
  warm: { lampOpacity: 0.52, veilOpacity: 0.0, starOpacity: 0.85 },
  dim: { lampOpacity: 0.34, veilOpacity: 0.14, starOpacity: 0.94 },
  sleep: { lampOpacity: 0.18, veilOpacity: 0.28, starOpacity: 0.72 },
});

function renderBedtimeSlots(scene, showSlotGuides) {
  const { bobo, hero } = scene.slots;
  const gOp = showSlotGuides ? '0.72' : '0';
  return `
    <g data-slot="bobo-slot" data-anchor="${bobo.x},${bobo.y}">
      <ellipse cx="${bobo.x}" cy="${bobo.y + 42}" rx="112" ry="26" fill="#3D322C" opacity="0.16"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="124" ry="30" fill="#F2CC8F" opacity="0.16"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="108" ry="24" fill="none" stroke="#F2CC8F" stroke-width="3.5" stroke-dasharray="10 10" opacity="${gOp}"/>
    </g>
    <g data-slot="magic-loop-hero-slot" data-anchor="${hero.x},${hero.y}">
      <ellipse cx="${hero.x}" cy="${hero.y + 44}" rx="120" ry="28" fill="#3D322C" opacity="0.16"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="134" ry="32" fill="#F6F0E6" opacity="0.14"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="118" ry="26" fill="none" stroke="#B8A1D9" stroke-width="3.5" stroke-dasharray="10 10" opacity="${gOp}"/>
    </g>
  `;
}

function renderBedtimeBody(sceneId, u, dim, animated) {
  const breath = animated ? `class="${u}_breath"` : '';
  const sway = animated ? `class="${u}_sway"` : '';
  const stars = [[180,120],[390,94],[640,136],[920,88],[1140,142],[1430,108],[760,180],[290,220]];
  const starField = `<g opacity="${dim.starOpacity}" ${breath}>
    ${stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3.5 + (i % 3) * 1.4}" fill="#F6F0E6"/>`).join('')}
  </g>`;

  switch (sceneId) {
    case 'moon_cloud_bed':
      return `
        <rect width="1600" height="900" fill="url(#${u}_twilight)"/>
        ${starField}
        <!-- Hotspot 1: Sleepy Crescent Moon synced with 5.2s breath -->
        <g transform="translate(1280, 206)" data-hotspot-id="moon_crescent" data-dimmable="true">
          <circle cx="0" cy="0" r="142" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M22 -70 C-44 -70 -78 -10 -56 44 C-34 94 42 98 76 56 C30 68 -8 34 -4 -12 C0 -38 10 -58 22 -70 Z"
            fill="#F6DFAC" stroke="${BEDTIME_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <path d="M-24 14 Q-12 24 0 14" fill="none" stroke="${BEDTIME_INK}" stroke-width="3.6" stroke-linecap="round"/>
        </g>
        <!-- Hotspot 2: Lullaby Hanging Star -->
        <g transform="translate(352, 234)" data-hotspot-id="moon_bell_star" data-dimmable="true" ${sway}>
          <path d="M0 -240 L0 -26" stroke="#F6F0E6" stroke-width="3" stroke-dasharray="6 8" opacity="0.65"/>
          <circle cx="0" cy="0" r="52" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}"/>
          <path d="M0 -30 L9 -9 L32 -7 L14 8 L20 30 L0 17 L-20 30 L-14 8 L-32 -7 L-9 -9 Z"
            fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <!-- Layered Soft Cloud Horizon & Cradle -->
        <g ${breath}>
          <path d="M-40 660 C110 540 290 560 440 610 C600 520 880 510 1080 590 C1260 530 1460 550 1640 640 L1640 920 L-40 920 Z"
            fill="#DFD6E8" opacity="0.55"/>
        </g>
        <path d="M-40 720 C160 600 440 620 660 660 C840 610 1120 600 1340 655 C1480 620 1560 640 1640 695 L1640 920 L-40 920 Z"
          fill="#F6F0E6" stroke="${BEDTIME_INK}" stroke-width="4.5" data-hotspot-id="moon_blanket_cloud"/>
        <!-- Hotspot 3: Star Pillow in center -->
        <g transform="translate(800, 622)" data-hotspot-id="moon_star_pillow">
          <path d="M0 -48 L15 -14 L52 -11 L24 13 L33 48 L0 28 L-33 48 L-24 13 L-52 -11 L-15 -14 Z"
            fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-14 4 Q-8 10 -2 4 M2 4 Q8 10 14 4" fill="none" stroke="${BEDTIME_INK}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      `;

    case 'lantern_tent':
      return `
        <rect width="1600" height="900" fill="url(#${u}_twilight)"/>
        ${starField}
        <!-- Constellation hotspot -->
        <g transform="translate(1216, 198)" data-hotspot-id="tent_constellation" opacity="${dim.starOpacity}" ${breath}>
          <path d="M-70 10 L-20 -26 L36 -6 L74 -34" fill="none" stroke="#F6F0E6" stroke-width="2.4" stroke-dasharray="5 6" opacity="0.6"/>
          <circle cx="-70" cy="10" r="6" fill="#F2CC8F"/><circle cx="-20" cy="-26" r="7" fill="#F6F0E6"/>
          <circle cx="36" cy="-6" r="6" fill="#F2CC8F"/><circle cx="74" cy="-34" r="7" fill="#F6F0E6"/>
        </g>
        <!-- Calm Night Hills -->
        <path d="M-20 510 C320 420 680 480 1060 440 C1340 410 1490 450 1620 430 L1620 920 L-20 920 Z" fill="#5D8476"/>
        <path d="M-20 610 C380 550 820 605 1240 560 C1440 540 1540 565 1620 555 L1620 920 L-20 920 Z" fill="url(#${u}_sleep_meadow)"/>
        <!-- Left Pine Branch + Hotspot: Sleepy Owl -->
        <path d="M-20 390 C140 375 260 395 360 425" fill="none" stroke="#8C6245" stroke-width="18" stroke-linecap="round"/>
        <g transform="translate(288, 351)" data-hotspot-id="tent_owl">
          <ellipse cx="0" cy="16" rx="34" ry="42" fill="#B89172" stroke="${BEDTIME_INK}" stroke-width="4"/>
          <ellipse cx="0" cy="24" rx="22" ry="26" fill="#F6F0E6"/>
          <path d="M-16 2 Q-10 8 -4 2 M4 2 Q10 8 16 2" fill="none" stroke="${BEDTIME_INK}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M-4 10 L0 16 L4 10 Z" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="2.4"/>
        </g>
        <!-- Cozy Storybook Camping Tent in Center -->
        <path d="M560 720 L800 310 L1040 720 Z" fill="#D48B76" stroke="${BEDTIME_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M680 720 L800 440 L920 720 Z" fill="#4C4461" stroke="${BEDTIME_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Hotspot: Warm Dim-to-Sleep Tent Lantern -->
        <g transform="translate(800, 405)" data-hotspot-id="tent_lantern" data-dimmable="true" ${sway}>
          <circle cx="0" cy="36" r="110" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M0 -30 L0 14" stroke="${BEDTIME_INK}" stroke-width="3.4"/>
          <path d="M-18 14 L18 14 L22 48 L-22 48 Z" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot: Warm Milk Mug -->
        <g transform="translate(960, 712)" data-hotspot-id="tent_mug">
          <rect x="-22" y="-12" width="44" height="36" rx="10" fill="#F6F0E6" stroke="${BEDTIME_INK}" stroke-width="3.6"/>
          <path d="M22 -4 C36 -4 36 16 22 16" fill="none" stroke="${BEDTIME_INK}" stroke-width="3.8"/>
          <path d="M-6 -22 Q-10 -34 -2 -42 M8 -20 Q4 -32 12 -40" fill="none" stroke="#F6F0E6" stroke-width="2.8" stroke-linecap="round" opacity="0.65" ${breath}/>
        </g>
      `;

    case 'starry_window':
      return `
        <!-- Cozy Lavender-Cream Nursery Wall -->
        <rect width="1600" height="900" fill="#6F658B"/>
        <rect x="0" y="620" width="1600" height="280" fill="#8C7462"/>
        <line x1="0" y1="620" x2="1600" y2="620" stroke="${BEDTIME_INK}" stroke-width="4.5"/>
        <!-- Soft Round Rug -->
        <ellipse cx="800" cy="755" rx="480" ry="92" fill="#B8A1D9" opacity="0.45" stroke="${BEDTIME_INK}" stroke-width="4"/>
        <!-- Hotspot: Big Arched Night Window -->
        <g transform="translate(800, 300)" data-hotspot-id="room_window_moon">
          <path d="M-190 190 L-190 -40 C-190 -180 190 -180 190 -40 L190 190 Z"
            fill="url(#${u}_twilight)" stroke="${BEDTIME_INK}" stroke-width="6"/>
          <circle cx="56" cy="-54" r="68" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M68 -90 C30 -90 10 -52 24 -22 C38 8 82 10 102 -16 C74 -8 52 -28 54 -56 C56 -72 60 -82 68 -90 Z"
            fill="#F6DFAC" stroke="${BEDTIME_INK}" stroke-width="3.4"/>
          <circle cx="-78" cy="-64" r="5" fill="#F6F0E6" opacity="${dim.starOpacity}"/>
          <circle cx="-110" cy="12" r="4" fill="#F6F0E6" opacity="${dim.starOpacity}"/>
          <line x1="0" y1="-150" x2="0" y2="190" stroke="${BEDTIME_INK}" stroke-width="5"/>
          <line x1="-190" y1="36" x2="190" y2="36" stroke="${BEDTIME_INK}" stroke-width="5"/>
          <rect x="-212" y="184" width="424" height="22" rx="10" fill="#EBD6B7" stroke="${BEDTIME_INK}" stroke-width="4.4"/>
        </g>
        <!-- Hotspot: Bedside Dim-to-Sleep Night Lamp -->
        <g transform="translate(288, 548)" data-hotspot-id="room_lamp" data-dimmable="true">
          <rect x="-56" y="72" width="112" height="118" rx="14" fill="#C99A6B" stroke="${BEDTIME_INK}" stroke-width="4.4"/>
          <circle cx="0" cy="-16" r="126" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M-14 72 L-8 14 L8 14 L14 72 Z" fill="#F6F0E6" stroke="${BEDTIME_INK}" stroke-width="3.8"/>
          <path d="M-46 16 L-30 -44 L30 -44 L46 16 Z" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot: Star Mobile -->
        <g transform="translate(1216, 198)" data-hotspot-id="room_mobile" ${sway}>
          <path d="M0 -200 L0 -12 M-52 -12 L52 -12 M-42 -12 L-42 36 M0 -12 L0 52 M42 -12 L42 32"
            stroke="#F6F0E6" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-42" cy="42" r="12" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="60" r="14" fill="#B8A1D9" stroke="${BEDTIME_INK}" stroke-width="2.8"/>
          <circle cx="42" cy="38" r="11" fill="#81B29A" stroke="${BEDTIME_INK}" stroke-width="2.8"/>
        </g>
        <!-- Hotspot: Closed Storybook on Shelf -->
        <g transform="translate(1328, 586)" data-hotspot-id="room_book">
          <rect x="-52" y="-22" width="104" height="72" rx="10" fill="#E07A5F" stroke="${BEDTIME_INK}" stroke-width="4"/>
          <path d="M-36 -8 L36 -8 M-36 10 L20 10" stroke="#F6F0E6" stroke-width="4" stroke-linecap="round"/>
        </g>
      `;

    case 'firefly_meadow':
    default:
      return `
        <rect width="1600" height="900" fill="url(#${u}_twilight)"/>
        ${starField}
        <!-- Calm Moon Glow on Horizon -->
        <circle cx="800" cy="240" r="158" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity * 0.85}" ${breath}/>
        <circle cx="800" cy="240" r="56" fill="#F6DFAC" opacity="0.92"/>
        <!-- Rolling Twilight Meadow Hills -->
        <path d="M-20 490 C310 410 660 470 1020 425 C1300 390 1480 435 1620 415 L1620 920 L-20 920 Z" fill="#5D8476"/>
        <path d="M-20 595 C380 540 800 595 1220 550 C1430 528 1540 552 1620 540 L1620 920 L-20 920 Z" fill="url(#${u}_sleep_meadow)"/>
        <!-- Hotspot: Moonlit Pond -->
        <g transform="translate(896, 712)" data-hotspot-id="meadow_moon_pond">
          <ellipse cx="0" cy="18" rx="164" ry="48" fill="#557E99" stroke="${BEDTIME_INK}" stroke-width="4"/>
          <ellipse cx="-14" cy="14" rx="46" ry="12" fill="#F6DFAC" opacity="0.52" ${breath}/>
        </g>
        <!-- Hotspot: Golden Firefly Center -->
        <g transform="translate(800, 468)" data-hotspot-id="meadow_firefly" data-dimmable="true" ${breath}>
          <circle cx="0" cy="0" r="46" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}"/>
          <circle cx="0" cy="0" r="11" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="2.6"/>
          <circle cx="-130" cy="48" r="24" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity * 0.8}"/>
          <circle cx="-130" cy="48" r="6" fill="#F6F0E6"/>
          <circle cx="146" cy="-30" r="26" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity * 0.8}"/>
          <circle cx="146" cy="-30" r="6" fill="#F6F0E6"/>
        </g>
        <!-- Hotspot: Sleeping Lavender Flower -->
        <g transform="translate(304, 684)" data-hotspot-id="meadow_flower">
          <path d="M0 72 C-4 32 4 12 0 -10" fill="none" stroke="${BEDTIME_INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M0 -8 C-26 -24 -16 -52 0 -38 C16 -52 26 -24 0 -8 Z" fill="#B8A1D9" stroke="${BEDTIME_INK}" stroke-width="3.6"/>
        </g>
        <!-- Hotspot: Star Lantern Jar -->
        <g transform="translate(1344, 639)" data-hotspot-id="meadow_star_jar" data-dimmable="true">
          <circle cx="0" cy="12" r="76" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <rect x="-28" y="-22" width="56" height="68" rx="16" fill="#F6F0E6" fill-opacity="0.32" stroke="${BEDTIME_INK}" stroke-width="3.8"/>
          <rect x="-22" y="-32" width="44" height="12" rx="4" fill="#C99A6B" stroke="${BEDTIME_INK}" stroke-width="3.4"/>
          <circle cx="-6" cy="8" r="7" fill="#F2CC8F"/><circle cx="10" cy="20" r="5.5" fill="#F6F0E6"/>
        </g>
      `;
  }
}

/**
 * 16:9 (1600×900) Akşam Sakin Modu uyku masalı sahnesi üretir.
 * @param {'moon_cloud_bed'|'lantern_tent'|'starry_window'|'firefly_meadow'} [sceneId]
 * @param {{ dimLevel?: 'warm'|'dim'|'sleep', animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
function renderBedtimeSceneSvg(
  sceneId = 'moon_cloud_bed',
  { dimLevel = 'warm', animated = true, showSlotGuides = false, uid = 'sc03b' } = {},
) {
  const scene = BEDTIME_SCENES_4.find((s) => s.id === sceneId) || BEDTIME_SCENES_4[0];
  const dim = DIM_STAGES[dimLevel] || DIM_STAGES.warm;
  const u = `${uid}_${scene.id}`;

  const css = animated
    ? `<style>
        .${u}_breath{animation:${u}_kb 5.2s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 5.2s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{opacity:.72;transform:scale(1)}50%{opacity:1;transform:scale(1.03)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath,.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-scene-id="${scene.id}" data-scene-pack="03b" data-dim-stage="${dimLevel}" role="img" aria-label="${scene.trName}">
    <defs>
      <linearGradient id="${u}_twilight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6B5C8E"/>
        <stop offset="54%" stop-color="#9C87C2"/>
        <stop offset="100%" stop-color="#557E99"/>
      </linearGradient>
      <linearGradient id="${u}_sleep_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6B9982"/><stop offset="100%" stop-color="#4D7565"/>
      </linearGradient>
      <radialGradient id="${u}_lamp_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5CA" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="#F2CC8F" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      ${renderBedtimeBody(scene.id, u, dim, animated)}
      ${renderBedtimeSlots(scene, showSlotGuides)}
      <!-- Dim-to-Sleep soft twilight veil (never harsh black) -->
      <rect width="1600" height="900" fill="#3B3152" opacity="${dim.veilOpacity}" pointer-events="none"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SCENES_03B = {
    BEDTIME_VIEWBOX,
    BEDTIME_SCENES_4,
    renderBedtimeSceneSvg,
  };
}

})();
// ---- 04-masal-terzisi-kuafor (tailor-fabrics-and-hair.js, tailor-costumes-library.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 04: Masal Terzisi & Kuaför — Kumaş Dokuları & Boyanabilir Saçlar
 * Klasör: src/assets-pack/studio-drops/04-masal-terzisi-kuafor/
 *
 * - 4 canlı kumaş dokusu: solid | sparkle (sim) | polka (puantiye) | rainbow (pastel gökkuşağı)
 * - 6 boyanabilir saç ve başlık modeli (Paket 01 BOBO_ANCHORS.head = 200,118 uyumlu)
 * - Her saç modelinde dokunulabilir/boyanabilir tutam bölgeleri (`data-dye-region`)
 * - Sanat İncili: #3D322C yuvarlak kontur, Calm Tech pastel palet, cinsiyetçi etiket yok
 */

const TAILOR_INK = '#3D322C';

const TAILOR_TEXTURES_4 = Object.freeze([
  { id: 'solid', trName: 'Guaj Düz', enName: 'Soft Gouache' },
  { id: 'sparkle', trName: 'Yıldız Simi', enName: 'Star Sparkle' },
  { id: 'polka', trName: 'Pastel Puantiye', enName: 'Pastel Polka' },
  { id: 'rainbow', trName: 'Gökkuşağı Şerit', enName: 'Pastel Rainbow' },
]);

const TAILOR_DYE_PALETTE = Object.freeze([
  { id: 'coral', hex: '#E07A5F', trName: 'Mercan' },
  { id: 'honey', hex: '#F2CC8F', trName: 'Bal Sarısı' },
  { id: 'sage', hex: '#81B29A', trName: 'Adaçayı' },
  { id: 'sky', hex: '#6BA3BE', trName: 'Gök Mavisi' },
  { id: 'lavender', hex: '#B8A1D9', trName: 'Lavanta' },
  { id: 'cream', hex: '#FFF4E0', trName: 'Sıcak Krem' },
  { id: 'rose', hex: '#E9A5B2', trName: 'Gül Pembesi' },
  { id: 'cinnamon', hex: '#C98A54', trName: 'Tarçın' },
]);

/**
 * Verilen ana renk için sim, puantiye ve gökkuşağı SVG `<pattern>` tanımlarını üretir.
 * @param {string} u - benzersiz prefix
 * @param {string} [baseColor]
 */
function renderTailorPatternDefs(u = 'tl04', baseColor = '#B8A1D9') {
  return `
    <pattern id="${u}_tex_sparkle" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="${baseColor}"/>
      <path d="M14 4 L16 11 L23 13 L16 15 L14 22 L12 15 L5 13 L12 11 Z" fill="#FFFDF7" opacity="0.72"/>
      <circle cx="5" cy="5" r="2" fill="#F2CC8F" opacity="0.88"/>
      <circle cx="24" cy="23" r="1.8" fill="#F2CC8F" opacity="0.82"/>
    </pattern>
    <pattern id="${u}_tex_polka" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="${baseColor}"/>
      <circle cx="7" cy="7" r="4.2" fill="#FFFDF7" opacity="0.76"/>
      <circle cx="19" cy="19" r="3.6" fill="#F2CC8F" opacity="0.74"/>
    </pattern>
    <pattern id="${u}_tex_rainbow" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
      <rect x="0" y="0" width="48" height="10" fill="#E07A5F" opacity="0.9"/>
      <rect x="0" y="10" width="48" height="10" fill="#F2CC8F" opacity="0.92"/>
      <rect x="0" y="20" width="48" height="10" fill="#81B29A" opacity="0.9"/>
      <rect x="0" y="30" width="48" height="10" fill="#6BA3BE" opacity="0.9"/>
      <rect x="0" y="40" width="48" height="8" fill="#B8A1D9" opacity="0.92"/>
    </pattern>
  `;
}

function resolveFabricFill(texture = 'solid', baseColor = '#B8A1D9', u = 'tl04') {
  if (texture === 'sparkle') return `url(#${u}_tex_sparkle)`;
  if (texture === 'polka') return `url(#${u}_tex_polka)`;
  if (texture === 'rainbow') return `url(#${u}_tex_rainbow)`;
  return baseColor;
}

const TAILOR_HEAD_ITEMS_6 = Object.freeze([
  {
    id: 'hair_wavy_strands',
    slot: 'head',
    assetSlot: 'tailor.hair.wavy_strands',
    trName: 'Dalgalı Boyanabilir Tutamlar',
    enName: 'Wavy Dyeable Locks',
    defaultColor: '#E07A5F',
    defaultAccent: '#F2CC8F',
    dyeRegions: ['strand_left', 'strand_top', 'strand_right'],
  },
  {
    id: 'hair_curly_puffs',
    slot: 'head',
    assetSlot: 'tailor.hair.curly_puffs',
    trName: 'Kıvırcık Bulut Bukleler',
    enName: 'Curly Cloud Puffs',
    defaultColor: '#B8A1D9',
    defaultAccent: '#E9A5B2',
    dyeRegions: ['strand_left', 'strand_top', 'strand_right'],
  },
  {
    id: 'hair_braid_ribbons',
    slot: 'head',
    assetSlot: 'tailor.hair.braid_ribbons',
    trName: 'Kurdeleli Masal Örgüsü',
    enName: 'Ribbon Story Braid',
    defaultColor: '#C98A54',
    defaultAccent: '#6BA3BE',
    dyeRegions: ['strand_top', 'strand_left', 'ribbon'],
  },
  {
    id: 'crown_star_tiara',
    slot: 'head',
    assetSlot: 'tailor.head.crown_star_tiara',
    trName: 'Yıldızlı Masal Tacı',
    enName: 'Starlight Tiara Crown',
    defaultColor: '#F2CC8F',
    defaultAccent: '#E07A5F',
    dyeRegions: ['crown_base', 'crown_gem'],
  },
  {
    id: 'veil_flower_wreath',
    slot: 'head',
    assetSlot: 'tailor.head.veil_flower_wreath',
    trName: 'Çiçekli Masal Duvağı',
    enName: 'Blossom Story Veil',
    defaultColor: '#FFF4E0',
    defaultAccent: '#E9A5B2',
    dyeRegions: ['veil_cloth', 'wreath_flowers'],
  },
  {
    id: 'hat_wizard_stars',
    slot: 'head',
    assetSlot: 'tailor.head.hat_wizard_stars',
    trName: 'Yıldızlı Hayal Şapkası',
    enName: 'Starry Dreamer Hat',
    defaultColor: '#6BA3BE',
    defaultAccent: '#F2CC8F',
    dyeRegions: ['hat_cone', 'hat_band'],
  },
]);

function renderHeadItemFragment(
  itemId,
  { color, accent, strandColors = {}, texture = 'solid', u = 'tl04' } = {},
) {
  const item = TAILOR_HEAD_ITEMS_6.find((i) => i.id === itemId);
  const c1 = color || item?.defaultColor || '#E07A5F';
  const c2 = accent || item?.defaultAccent || '#F2CC8F';
  const fillMain = resolveFabricFill(texture, c1, u);
  const sL = strandColors.strand_left || c1;
  const sT = strandColors.strand_top || c2;
  const sR = strandColors.strand_right || c1;

  switch (itemId) {
    case 'hair_wavy_strands':
      return `<g data-tailor-item="hair_wavy_strands" transform="translate(200, 118)">
        <path data-dye-region="strand_left" d="M-46 6 C-76 24 -84 72 -58 96 C-42 74 -44 40 -34 18 Z"
          fill="${sL}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="strand_right" d="M46 6 C76 24 84 72 58 96 C42 74 44 40 34 18 Z"
          fill="${sR}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="strand_top" d="M-48 10 C-36 -30 36 -30 48 10 C24 -4 -24 -4 -48 10 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
      </g>`;

    case 'hair_curly_puffs':
      return `<g data-tailor-item="hair_curly_puffs" transform="translate(200, 118)">
        <circle data-dye-region="strand_left" cx="-54" cy="14" r="24" fill="${sL}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <circle data-dye-region="strand_right" cx="54" cy="14" r="24" fill="${sR}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <path data-dye-region="strand_top" d="M-38 2 C-42 -26 -14 -38 0 -26 C16 -40 44 -24 38 2 C18 -6 -18 -6 -38 2 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
      </g>`;

    case 'hair_braid_ribbons':
      return `<g data-tailor-item="hair_braid_ribbons" transform="translate(200, 118)">
        <path data-dye-region="strand_top" d="M-46 8 C-34 -26 34 -26 46 8 C20 -4 -20 -4 -46 8 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <g data-dye-region="strand_left" fill="${sL}" stroke="${TAILOR_INK}" stroke-width="3.8">
          <ellipse cx="-52" cy="28" rx="14" ry="12"/>
          <ellipse cx="-56" cy="48" rx="13" ry="11"/>
          <ellipse cx="-54" cy="68" rx="12" ry="10"/>
        </g>
        <g data-dye-region="ribbon" transform="translate(-54, 80)">
          <path d="M0 0 L-16 -8 L-14 10 Z M0 0 L16 -8 L14 10 Z" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="0" cy="0" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        </g>
      </g>`;

    case 'crown_star_tiara':
      return `<g data-tailor-item="crown_star_tiara" transform="translate(200, 114)">
        <path data-dye-region="crown_base" d="M-36 6 L-42 -22 L-16 -6 L0 -32 L16 -6 L42 -22 L36 6 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <circle data-dye-region="crown_gem" cx="0" cy="-12" r="7.5" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="-24" cy="-6" r="5" fill="#6BA3BE" stroke="${TAILOR_INK}" stroke-width="2.6"/>
        <circle cx="24" cy="-6" r="5" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="2.6"/>
      </g>`;

    case 'veil_flower_wreath':
      return `<g data-tailor-item="veil_flower_wreath" transform="translate(200, 118)">
        <path data-dye-region="veil_cloth" d="M-46 0 C-78 44 -86 112 -64 144 C-26 130 26 130 64 144 C86 112 78 44 46 0 Z"
          fill="${fillMain}" fill-opacity="0.72" stroke="${TAILOR_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <g data-dye-region="wreath_flowers">
          <path d="M-42 2 Q0 -14 42 2" fill="none" stroke="#81B29A" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-26" cy="-4" r="9.5" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="-9" r="11" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.8"/>
          <circle cx="26" cy="-4" r="9.5" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        </g>
      </g>`;

    case 'hat_wizard_stars':
    default:
      return `<g data-tailor-item="hat_wizard_stars" transform="translate(200, 114)">
        <ellipse cx="0" cy="6" rx="54" ry="13" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <path data-dye-region="hat_cone" d="M-34 4 C-22 -36 -6 -66 12 -74 C24 -52 32 -22 34 4 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="hat_band" d="M-32 0 Q0 8 32 0" fill="none" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>
        <path d="M2 -36 L5 -28 L13 -27 L7 -22 L8 -14 L2 -18 L-4 -14 L-3 -22 L-9 -27 L-1 -28 Z"
          fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.2" stroke-linejoin="round"/>
      </g>`;
  }
}

/**
 * Boya · Duy · Söyle — Paket 04: Masal Terzisi & Kuaför — Kostümler, Ayakkabılar & Kese Eşlikçileri
 * Klasör: src/assets-pack/studio-drops/04-masal-terzisi-kuafor/
 *
 * - Paket 01 BOBO_ANCHORS tam uyumlu (`head`, `neck`, `outfit`, `pouch`, `hand` + `shoes`)
 * - 18 toplam Terzi & Kuaför öğesi (6 baş/saç + 6 kostüm/pelerin + 2 ayakkabı + 2 kese eşlikçisi + 2 el aracı)
 * - Canlı renk ve kumaş dokusu (solid | sparkle | polka | rainbow)
 */


const TAILOR_BODY_ITEMS_12 = Object.freeze([
  // 4 Outfits (anchor: 200,255)
  { id: 'outfit_sparkle_gown', slot: 'outfit', assetSlot: 'tailor.outfit.sparkle_gown', trName: 'Masal Balo Elbisesi', enName: 'Storybook Gala Dress', defaultColor: '#B8A1D9', defaultAccent: '#F2CC8F' },
  { id: 'outfit_flower_bridal', slot: 'outfit', assetSlot: 'tailor.outfit.flower_bridal', trName: 'Çiçekli Tül Elbise', enName: 'Blossom Tulle Gown', defaultColor: '#FFF4E0', defaultAccent: '#E9A5B2' },
  { id: 'outfit_hero_tunic', slot: 'outfit', assetSlot: 'tailor.outfit.hero_tunic', trName: 'Yıldızlı Kahraman Tuniği', enName: 'Star Hero Tunic', defaultColor: '#6BA3BE', defaultAccent: '#F2CC8F' },
  { id: 'outfit_meadow_overalls', slot: 'outfit', assetSlot: 'tailor.outfit.meadow_overalls', trName: 'Çiçekli Terzi Tulumu', enName: 'Garden Tailor Overalls', defaultColor: '#81B29A', defaultAccent: '#E07A5F' },
  // 2 Capes / Collars (anchor: 200,210)
  { id: 'neck_velvet_cape', slot: 'neck', assetSlot: 'tailor.neck.velvet_cape', trName: 'Sihirli Masal Pelerini', enName: 'Magic Story Cape', defaultColor: '#E07A5F', defaultAccent: '#F2CC8F' },
  { id: 'neck_petal_collar', slot: 'neck', assetSlot: 'tailor.neck.petal_collar', trName: 'Çiçek Yaprağı Yaka', enName: 'Petal Ruffle Collar', defaultColor: '#E9A5B2', defaultAccent: '#81B29A' },
  // 2 Shoes (anchor: 200,342)
  { id: 'shoes_glass_slippers', slot: 'shoes', assetSlot: 'tailor.shoes.glass_slippers', trName: 'Parıltılı Masal Ayakkabısı', enName: 'Sparkle Story Slippers', defaultColor: '#6BA3BE', defaultAccent: '#F2CC8F' },
  { id: 'shoes_rainbow_boots', slot: 'shoes', assetSlot: 'tailor.shoes.rainbow_boots', trName: 'Macera Yağmur Botu', enName: 'Adventure Rainbow Boots', defaultColor: '#E07A5F', defaultAccent: '#F2CC8F' },
  // 2 Pouch Companions (anchor: 200,276 — Umi kangaroo pouch!)
  { id: 'pouch_mini_dragon', slot: 'pouch', assetSlot: 'tailor.pouch.mini_dragon', trName: 'Kese Dostu Yavru Ejderha', enName: 'Pouch Baby Dragon', defaultColor: '#81B29A', defaultAccent: '#F2CC8F' },
  { id: 'pouch_flower_bouquet', slot: 'pouch', assetSlot: 'tailor.pouch.flower_bouquet', trName: 'Kese Sürprizi Çiçek Buketi', enName: 'Pouch Wildflower Bouquet', defaultColor: '#E9A5B2', defaultAccent: '#81B29A' },
  // 2 Hand Props (anchor: 136,246)
  { id: 'hand_star_wand', slot: 'hand', assetSlot: 'tailor.hand.star_wand', trName: 'Yıldızlı Masal Asası', enName: 'Starlight Magic Wand', defaultColor: '#F2CC8F', defaultAccent: '#B8A1D9' },
  { id: 'hand_tailor_comb', slot: 'hand', assetSlot: 'tailor.hand.tailor_comb', trName: 'Sihirli Kuaför Tarağı', enName: 'Magic Salon Brush', defaultColor: '#E07A5F', defaultAccent: '#FFF4E0' },
]);

const TAILOR_ITEMS_18 = Object.freeze([
  ...TAILOR_HEAD_ITEMS_6,
  ...TAILOR_BODY_ITEMS_12,
]);

function renderTailorLayerFragment(
  itemId,
  { color, accent, strandColors, texture = 'solid', u = 'tl04' } = {},
) {
  if (TAILOR_HEAD_ITEMS_6.some((h) => h.id === itemId)) {
    return renderHeadItemFragment(itemId, { color, accent, strandColors, texture, u });
  }

  const item = TAILOR_BODY_ITEMS_12.find((i) => i.id === itemId) || TAILOR_BODY_ITEMS_12[0];
  const c1 = color || item.defaultColor;
  const c2 = accent || item.defaultAccent;
  const fillMain = resolveFabricFill(texture, c1, u);

  switch (item.id) {
    case 'outfit_sparkle_gown':
      return `<g data-tailor-item="outfit_sparkle_gown" transform="translate(200, 255)">
        <path data-dye-region="skirt" d="M-42 -16 L42 -16 C64 22 76 58 68 78 C24 88 -24 88 -68 78 C-76 58 -64 22 -42 -16 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path data-dye-region="bodice" d="M-36 -44 C-18 -34 18 -34 36 -44 L42 -12 L-42 -12 Z"
          fill="${c1}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-44 -14 Q0 -4 44 -14" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="0" cy="-10" r="8" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
      </g>`;

    case 'outfit_flower_bridal':
      return `<g data-tailor-item="outfit_flower_bridal" transform="translate(200, 255)">
        <path data-dye-region="skirt" d="M-44 -14 L44 -14 C70 24 82 62 72 80 C48 72 30 86 0 80 C-30 86 -48 72 -72 80 C-82 62 -70 24 -44 -14 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path data-dye-region="bodice" d="M-36 -44 Q0 -30 36 -44 L42 -12 L-42 -12 Z"
          fill="#FFFDF7" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-18" cy="-12" r="7" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="0" cy="-10" r="8" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="18" cy="-12" r="7" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.4"/>
      </g>`;

    case 'outfit_hero_tunic':
      return `<g data-tailor-item="outfit_hero_tunic" transform="translate(200, 255)">
        <path data-dye-region="bodice" d="M-46 -44 L46 -44 L54 58 C20 68 -20 68 -54 58 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <rect x="-48" y="10" width="96" height="14" rx="6" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.6"/>
        <path d="M0 -30 L6 -14 L22 -12 L10 -2 L13 12 L0 4 L-13 12 L-10 -2 L-22 -12 L-6 -14 Z"
          fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>`;

    case 'outfit_meadow_overalls':
      return `<g data-tailor-item="outfit_meadow_overalls" transform="translate(200, 255)">
        <path d="M-28 -44 L-24 -8 M28 -44 L24 -8" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>
        <path data-dye-region="bodice" d="M-42 -14 L42 -14 L48 64 L10 64 L6 36 L-6 36 L-10 64 L-48 64 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <rect x="-20" y="2" width="40" height="24" rx="8" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.4"/>
        <circle cx="-24" cy="-12" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="24" cy="-12" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
      </g>`;

    case 'neck_velvet_cape':
      return `<g data-tailor-item="neck_velvet_cape" transform="translate(200, 210)">
        <path data-dye-region="cape" d="M-38 0 C-74 28 -88 86 -72 118 C-26 106 26 106 72 118 C88 86 74 28 38 0 C14 14 -14 14 -38 0 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <circle cx="0" cy="8" r="10" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.4"/>
      </g>`;

    case 'neck_petal_collar':
      return `<g data-tailor-item="neck_petal_collar" transform="translate(200, 210)">
        <path data-dye-region="collar" d="M-42 -4 C-44 22 -24 28 -14 14 C-6 30 6 30 14 14 C24 28 44 22 42 -4 Q0 10 -42 -4 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="0" cy="8" r="6" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.6"/>
      </g>`;

    case 'shoes_glass_slippers':
      return `<g data-tailor-item="shoes_glass_slippers" transform="translate(200, 342)">
        <path d="M-56 -8 C-62 12 -24 16 -12 8 C-10 -4 -22 -10 -34 -4 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M56 -8 C62 12 24 16 12 8 C10 -4 22 -10 34 -4 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <circle cx="-36" cy="2" r="5" fill="${c2}"/><circle cx="36" cy="2" r="5" fill="${c2}"/>
      </g>`;

    case 'shoes_rainbow_boots':
      return `<g data-tailor-item="shoes_rainbow_boots" transform="translate(200, 342)">
        <path d="M-46 -26 L-20 -26 L-18 12 L-58 12 C-62 -2 -52 -6 -46 -6 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M46 -26 L20 -26 L18 12 L58 12 C62 -2 52 -6 46 -6 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="-48" y="-26" width="30" height="8" rx="4" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        <rect x="18" y="-26" width="30" height="8" rx="4" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
      </g>`;

    case 'pouch_mini_dragon':
      return `<g data-tailor-item="pouch_mini_dragon" transform="translate(200, 276)">
        <path d="M-16 -22 L-22 -38 L-8 -28 M16 -22 L22 -38 L8 -28" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-10" rx="22" ry="18" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3.6"/>
        <circle cx="-8" cy="-12" r="3.4" fill="${TAILOR_INK}"/><circle cx="8" cy="-12" r="3.4" fill="${TAILOR_INK}"/>
        <path d="M-5 -4 Q0 1 5 -4" fill="none" stroke="${TAILOR_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`;

    case 'pouch_flower_bouquet':
      return `<g data-tailor-item="pouch_flower_bouquet" transform="translate(200, 276)">
        <path d="M-14 0 L-18 -24 M0 0 L0 -30 M14 0 L18 -24" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-18" cy="-24" r="10" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="0" cy="-32" r="11" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="18" cy="-24" r="10" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="3"/>
      </g>`;

    case 'hand_star_wand':
      return `<g data-tailor-item="hand_star_wand" transform="translate(136, 246)">
        <path d="M12 26 L-22 -30" stroke="#C98A54" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M12 26 L-22 -30" stroke="${TAILOR_INK}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-24 -56 L-17 -38 L2 -36 L-12 -24 L-8 -6 L-24 -16 L-40 -6 L-36 -24 L-50 -36 L-31 -38 Z"
          fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="-24" cy="-30" r="6" fill="${c2}"/>
      </g>`;

    case 'hand_tailor_comb':
    default:
      return `<g data-tailor-item="hand_tailor_comb" transform="translate(136, 246)">
        <path d="M8 30 L-6 -4" stroke="${c1}" stroke-width="11" stroke-linecap="round"/>
        <path d="M8 30 L-6 -4" stroke="${TAILOR_INK}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="-14" cy="-24" rx="22" ry="28" transform="rotate(-24 -14 -24)" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="4"/>
        <ellipse cx="-14" cy="-24" rx="13" ry="18" transform="rotate(-24 -14 -24)" fill="${c2}"/>
      </g>`;
  }
}

/**
 * Tek bir Terzi/Kuaför öğesini bağımsız 400×400 (Umi 5-slot koordinatlı) SVG olarak üretir.
 * @param {string} itemId
 * @param {{ color?: string, accent?: string, strandColors?: Record<string, string>, texture?: 'solid'|'sparkle'|'polka'|'rainbow', uid?: string }} [options]
 */
function renderTailorItemSvg(
  itemId,
  { color, accent, strandColors, texture = 'solid', uid = 'tl04' } = {},
) {
  const item = TAILOR_ITEMS_18.find((i) => i.id === itemId) || TAILOR_ITEMS_18[0];
  const u = `${uid}_${item.id}`;
  const baseColor = color || item.defaultColor;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-tailor-slot="${item.slot}" data-tailor-id="${item.id}" data-texture="${texture}" role="img" aria-label="${item.trName}">
    <defs>
      ${renderTailorPatternDefs(u, baseColor)}
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      ${renderTailorLayerFragment(item.id, { color: baseColor, accent, strandColors, texture, u })}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TAILOR_PACK04 = {
    TAILOR_TEXTURES_4,
    TAILOR_DYE_PALETTE,
    TAILOR_ITEMS_18,
    renderTailorPatternDefs,
    renderTailorLayerFragment,
    renderTailorItemSvg,
  };
}

})();
// ---- 05-sihirli-garaj-pist (garage-vehicles.js, adventure-track.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 05: Sihirli Garaj — 5 Çamur Katmanlı Araç & Değiştirilebilir Parçalar
 * Klasör: src/assets-pack/studio-drops/05-sihirli-garaj-pist/
 *
 * - 5 resimli kitap aracı (viewBox="0 0 520 340"): firetruck, excavator, rocket_car, monster_truck, race_car
 * - 3 kademeli yıkama: 'muddy' (5 dokunulabilir çamur lekesi data-mud-spot="1..5") | 'soapy' (sabun köpüğü) | 'clean' (yıldız cilası)
 * - Değiştirilebilir tekerlekler (classic | monster | star) ve tavan aksesuarları (none | siren | wings | flag)
 * - Sanat İncili: #3D322C organik kontur, Calm Tech pastel guaj, kâğıt greni
 */

const GARAGE_INK = '#3D322C';
const VEHICLE_VIEWBOX = Object.freeze({ width: 520, height: 340 });

const GARAGE_VEHICLES_5 = Object.freeze([
  {
    id: 'firetruck',
    assetSlot: 'garage.vehicle.firetruck',
    fileName: 'svg/vehicle-firetruck.svg',
    trName: 'İtfaiye Arabası',
    enName: 'Story Firetruck',
    defaultColor: '#E07A5F',
    accentColor: '#F2CC8F',
    wheelL: { x: 148, y: 262 },
    wheelR: { x: 374, y: 262 },
    roofAnchor: { x: 258, y: 94 },
    defaultAddon: 'siren',
    defaultWheel: 'classic',
  },
  {
    id: 'excavator',
    assetSlot: 'garage.vehicle.excavator',
    fileName: 'svg/vehicle-excavator.svg',
    trName: 'Sarı Kepçe',
    enName: 'Friendly Excavator',
    defaultColor: '#F2CC8F',
    accentColor: '#E07A5F',
    wheelL: { x: 162, y: 264 },
    wheelR: { x: 342, y: 264 },
    roofAnchor: { x: 242, y: 98 },
    defaultAddon: 'flag',
    defaultWheel: 'monster',
  },
  {
    id: 'rocket_car',
    assetSlot: 'garage.vehicle.rocket_car',
    fileName: 'svg/vehicle-rocket_car.svg',
    trName: 'Yıldız Roket-Araba',
    enName: 'Star Rocket Car',
    defaultColor: '#B8A1D9',
    accentColor: '#F2CC8F',
    wheelL: { x: 158, y: 262 },
    wheelR: { x: 364, y: 262 },
    roofAnchor: { x: 256, y: 112 },
    defaultAddon: 'wings',
    defaultWheel: 'star',
  },
  {
    id: 'monster_truck',
    assetSlot: 'garage.vehicle.monster_truck',
    fileName: 'svg/vehicle-monster_truck.svg',
    trName: 'Pastel Canavar Kamyon',
    enName: 'Pastel Monster Truck',
    defaultColor: '#81B29A',
    accentColor: '#E07A5F',
    wheelL: { x: 146, y: 252 },
    wheelR: { x: 374, y: 252 },
    roofAnchor: { x: 260, y: 88 },
    defaultAddon: 'flag',
    defaultWheel: 'monster',
  },
  {
    id: 'race_car',
    assetSlot: 'garage.vehicle.race_car',
    fileName: 'svg/vehicle-race_car.svg',
    trName: 'Gökkuşağı Yarış Arabası',
    enName: 'Rainbow Race Car',
    defaultColor: '#6BA3BE',
    accentColor: '#F2CC8F',
    wheelL: { x: 152, y: 264 },
    wheelR: { x: 372, y: 264 },
    roofAnchor: { x: 262, y: 128 },
    defaultAddon: 'wings',
    defaultWheel: 'star',
  },
]);

const WHEEL_STYLES_3 = Object.freeze([
  { id: 'classic', trName: 'Klasik Tekerlek', enName: 'Classic Wheel' },
  { id: 'monster', trName: 'Dev Tırtıllı Teker', enName: 'Monster Wheel' },
  { id: 'star', trName: 'Yıldız Jant', enName: 'Star Rim Wheel' },
]);

const TOP_ADDONS_4 = Object.freeze([
  { id: 'none', trName: 'Sade Tavan', enName: 'Clean Roof' },
  { id: 'siren', trName: 'Parlayan Siren', enName: 'Glowing Siren' },
  { id: 'wings', trName: 'Masal Kanadı', enName: 'Story Wings' },
  { id: 'flag', trName: 'Yıldızlı Bayrak', enName: 'Star Flag' },
]);

function renderWheel(x, y, style, u, animated) {
  const spin = animated ? `class="${u}_spin"` : '';
  const outerR = style === 'monster' ? 54 : 42;
  const innerR = style === 'monster' ? 24 : 20;
  const treads = style === 'monster'
    ? [0, 45, 90, 135, 180, 225, 270, 315].map((deg) =>
        `<rect x="-7" y="${-outerR - 6}" width="14" height="12" rx="4" transform="rotate(${deg})" fill="#574B44" stroke="${GARAGE_INK}" stroke-width="2.4"/>`,
      ).join('')
    : '';
  const hub = style === 'star'
    ? `<path d="M0 -16 L5 -5 L16 -4 L7 4 L10 15 L0 9 L-10 15 L-7 4 L-16 -4 L-5 -5 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="2.6" stroke-linejoin="round"/>`
    : `<circle cx="0" cy="0" r="${innerR}" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.6"/>
       <circle cx="0" cy="0" r="8" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="2.6"/>`;

  return `<g transform="translate(${x}, ${y})" data-part="wheel" data-wheel-style="${style}">
    <g ${spin}>
      ${treads}
      <circle cx="0" cy="0" r="${outerR}" fill="#5E524B" stroke="${GARAGE_INK}" stroke-width="4.6"/>
      ${hub}
    </g>
  </g>`;
}

function renderTopAddon(x, y, addon, u, animated) {
  if (addon === 'none') return '';
  const pulse = animated ? `class="${u}_pulse"` : '';
  if (addon === 'siren') {
    return `<g transform="translate(${x}, ${y})" data-part="addon" data-addon="siren">
      <circle cx="0" cy="-16" r="28" fill="#F2CC8F" opacity="0.34" ${pulse}/>
      <path d="M-18 4 C-18 -24 18 -24 18 4 Z" fill="#6BA3BE" stroke="${GARAGE_INK}" stroke-width="3.8"/>
      <rect x="-22" y="2" width="44" height="10" rx="4" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.2"/>
    </g>`;
  }
  if (addon === 'wings') {
    return `<g transform="translate(${x - 36}, ${y + 24})" data-part="addon" data-addon="wings">
      <path d="M0 0 C-44 -42 -96 -28 -86 6 C-62 0 -46 18 -14 18 Z" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-16 4 C-46 -12 -64 -4 -66 6" fill="none" stroke="#B8A1D9" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x}, ${y})" data-part="addon" data-addon="flag">
    <path d="M0 8 L0 -46" stroke="${GARAGE_INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M0 -44 C22 -52 38 -32 54 -40 L50 -16 C34 -8 18 -26 0 -18 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
  </g>`;
}

function renderVehicleBody(vehicle, bodyColor, accent) {
  switch (vehicle.id) {
    case 'firetruck':
      return `<g data-paint-region="body">
        <!-- Ladder on roof -->
        <path d="M104 114 L318 114 M104 96 L318 96 M136 96 L136 114 M176 96 L176 114 M216 96 L216 114 M256 96 L256 114 M296 96 L296 114"
          stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M84 252 L84 134 C84 116 100 112 122 112 L344 112 C372 112 396 132 414 166 L442 184 C454 192 456 212 452 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M324 128 L384 128 C398 140 408 158 412 174 L324 174 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="108" y="192" width="212" height="22" rx="10" fill="${accent}" stroke="${GARAGE_INK}" stroke-width="3.6"/>
        <circle cx="436" cy="214" r="11" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
      </g>`;

    case 'excavator':
      return `<g data-paint-region="body">
        <!-- Articulated friendly digger arm + scoop -->
        <path d="M332 180 L414 112 L456 178" fill="none" stroke="${accent}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M332 180 L414 112 L456 178" fill="none" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M432 184 L486 170 C494 206 476 238 440 236 Z" fill="#C98A54" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <!-- Cabin & body -->
        <path d="M112 252 L112 178 C112 162 126 154 146 154 L172 154 L182 108 C186 96 202 92 222 92 L292 92 C312 92 326 106 330 130 L346 168 L368 184 L368 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M198 112 L294 112 C304 112 310 124 314 156 L192 156 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
      </g>`;

    case 'rocket_car':
      return `<g data-paint-region="body">
        <!-- Pastel rocket booster flame -->
        <path d="M84 206 C46 196 34 218 56 232 C38 242 54 256 84 242 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Sleek rocket fuselage -->
        <path d="M86 248 C82 174 140 138 240 132 C340 126 426 158 462 204 C446 236 392 252 330 252 L86 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Glass bubble cockpit -->
        <path d="M196 144 C216 96 306 96 326 144 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M132 198 C210 184 318 186 410 202" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      </g>`;

    case 'monster_truck':
      return `<g data-paint-region="body">
        <path d="M90 218 L96 156 C100 138 116 130 144 130 L176 130 L198 92 C210 82 296 82 316 94 L350 132 L416 142 C438 148 448 168 448 218 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M208 102 L306 102 L332 138 L194 138 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M116 184 L424 184" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      </g>`;

    case 'race_car':
    default:
      return `<g data-paint-region="body">
        <!-- Rear pastel spoiler -->
        <path d="M86 196 L72 146 L112 146 L118 192 Z" fill="${accent}" stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M84 252 C84 194 132 164 220 156 C250 124 318 124 348 158 C408 166 450 188 462 224 C464 242 448 252 426 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M236 160 C254 132 308 132 330 160 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="282" cy="206" r="20" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.6"/>
        <path d="M282 192 L286 202 L296 203 L288 210 L290 220 L282 214 L274 220 L276 210 L268 203 L278 202 Z" fill="${accent}"/>
      </g>`;
  }
}

function renderWashOverlays(washStage, u, animated) {
  if (washStage === 'muddy') {
    const spots = [
      [1, 152, 206, 26, 16],
      [2, 232, 184, 30, 18],
      [3, 308, 214, 28, 16],
      [4, 386, 198, 24, 15],
      [5, 266, 234, 22, 13],
    ];
    return `<g data-mud-layer="true">
      ${spots.map(([id, cx, cy, rx, ry]) =>
        `<g data-mud-spot="${id}" transform="translate(${cx}, ${cy})">
          <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#8C6245" opacity="0.88" stroke="${GARAGE_INK}" stroke-width="2.6"/>
          <circle cx="${rx * 0.65}" cy="${-ry * 0.55}" r="6" fill="#8C6245" opacity="0.82"/>
        </g>`,
      ).join('')}
    </g>`;
  }
  if (washStage === 'soapy') {
    const floatCls = animated ? `class="${u}_float"` : '';
    const bubbles = [[148,176,18],[198,144,24],[264,174,22],[334,156,26],[394,186,18],[242,226,20],[310,218,16]];
    return `<g data-bubble-layer="true" ${floatCls}>
      ${bubbles.map(([cx, cy, r]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#E6F5FA" fill-opacity="0.72" stroke="#6BA3BE" stroke-width="2.8"/>
         <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.24}" fill="#FFFDF7"/>`,
      ).join('')}
    </g>`;
  }
  // clean star-shine polish
  const pulse = animated ? `class="${u}_pulse"` : '';
  return `<g data-shine-layer="true" ${pulse}>
    <path d="M138 124 L143 136 L155 141 L143 146 L138 158 L133 146 L121 141 L133 136 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="2"/>
    <path d="M366 108 L372 122 L386 128 L372 134 L366 148 L360 134 L346 128 L360 122 Z" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="2"/>
    <path d="M446 154 L450 163 L459 167 L450 171 L446 180 L442 171 L433 167 L442 163 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="1.8"/>
  </g>`;
}

/**
 * 5 Sihirli Garaj aracından birini yıkama katmanı ve seçili tekerlek/tavan parçalarıyla SVG olarak üretir.
 * @param {'firetruck'|'excavator'|'rocket_car'|'monster_truck'|'race_car'} [vehicleId]
 * @param {{ bodyColor?: string, accentColor?: string, washStage?: 'muddy'|'soapy'|'clean', wheelStyle?: 'classic'|'monster'|'star', topAddon?: 'none'|'siren'|'wings'|'flag', animated?: boolean, uid?: string }} [options]
 */
function renderGarageVehicleSvg(
  vehicleId = 'firetruck',
  { bodyColor, accentColor, washStage = 'muddy', wheelStyle, topAddon, animated = true, uid = 'gr05' } = {},
) {
  const v = GARAGE_VEHICLES_5.find((x) => x.id === vehicleId) || GARAGE_VEHICLES_5[0];
  const color = bodyColor || v.defaultColor;
  const accent = accentColor || v.accentColor;
  const wStyle = wheelStyle || v.defaultWheel;
  const addon = topAddon !== undefined ? topAddon : v.defaultAddon;
  const u = `${uid}_${v.id}`;

  const css = animated
    ? `<style>
        .${u}_spin{animation:${u}_ksp 3.2s linear infinite}
        .${u}_float{animation:${u}_kf 3.6s ease-in-out infinite}
        .${u}_pulse{animation:${u}_kp 2.8s ease-in-out infinite}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes ${u}_kp{0%,100%{opacity:.65;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}
        @media(prefers-reduced-motion:reduce){.${u}_spin,.${u}_float,.${u}_pulse{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340" data-vehicle-id="${v.id}" data-wash-stage="${washStage}" role="img" aria-label="${v.trName}">
    <defs>
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="264" cy="306" rx="184" ry="18" fill="#3D322C" opacity="0.12"/>
      ${renderTopAddon(v.roofAnchor.x, v.roofAnchor.y, addon, u, animated)}
      ${renderVehicleBody(v, color, accent)}
      ${renderWashOverlays(washStage, u, animated)}
      ${renderWheel(v.wheelL.x, v.wheelL.y, wStyle, u, animated)}
      ${renderWheel(v.wheelR.x, v.wheelR.y, wStyle, u, animated)}
    </g>
  </svg>`;
}

/**
 * Boya · Duy · Söyle — Paket 05: Köprülü & Gökkuşağı Rampalı 16:9 Macera Sürüş Pisti
 * Klasör: src/assets-pack/studio-drops/05-sihirli-garaj-pist/
 */


const TRACK_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

const TRACK_HOTSPOTS_5 = Object.freeze([
  { id: 'track_windmill', xPercent: 14, yPercent: 42, wordEn: 'windmill', wordTr: 'yel değirmeni', reactionTr: 'Yel değirmeni aracına neşeyle rüzgâr verdi!' },
  { id: 'track_bridge', xPercent: 39, yPercent: 66, wordEn: 'wooden bridge', wordTr: 'tahta köprü', reactionTr: 'Takır tukır! Tahta köprüden derenin üstünden geçtin!' },
  { id: 'track_creek', xPercent: 41, yPercent: 84, wordEn: 'sparkling creek', wordTr: 'şırıl şırıl dere', reactionTr: 'Deredeki minik ördek yavrusu korna sesine sevindi!' },
  { id: 'track_rainbow_ramp', xPercent: 68, yPercent: 58, wordEn: 'rainbow ramp', wordTr: 'gökkuşağı rampası', reactionTr: 'Vuuuv! Gökkuşağı rampasından yıldızlara zıpladın!' },
  { id: 'track_finish_arch', xPercent: 89, yPercent: 52, wordEn: 'finish arch', wordTr: 'kutlama takı', reactionTr: 'Yaşasın! Kutlama takından rengârenk konfetiler yağdı!' },
]);

/**
 * 16:9 (1600×900) köprülü ve gökkuşağı rampalı macera sürüş pisti SVG'si üretir.
 * @param {{ animated?: boolean, uid?: string }} [options]
 */
function renderAdventureTrackSvg({ animated = true, uid = 'trk05' } = {}) {
  const u = uid;
  const css = animated
    ? `<style>
        .${u}_spin{animation:${u}_ksp 9s linear infinite}
        .${u}_drift{animation:${u}_kd 14s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4s ease-in-out infinite}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kd{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_spin,.${u}_drift,.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-track-id="adventure_bridge" role="img" aria-label="Sihirli Garaj Macera Pisti">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6BA3BE"/><stop offset="56%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8EC3A8"/><stop offset="100%" stop-color="#6EA389"/>
      </linearGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="1600" height="900" fill="url(#${u}_sky)"/>
      <circle cx="248" cy="136" r="52" fill="#F2CC8F"/>
      <!-- Clouds -->
      <g class="${animated ? `${u}_drift` : ''}">
        <path d="M510 156 C492 156 486 136 502 126 C512 102 548 98 570 112 C590 94 634 102 644 126 C664 128 668 156 646 156 Z" fill="#FFFDF7"/>
        <path d="M1110 144 C1094 144 1088 126 1102 118 C1112 98 1144 96 1164 108 C1182 94 1220 100 1228 120 C1246 122 1248 144 1230 144 Z" fill="#FFFDF7"/>
      </g>
      <!-- Rolling hills -->
      <path d="M-20 470 C280 370 620 440 980 390 C1280 350 1480 395 1620 375 L1620 920 L-20 920 Z" fill="#9EC7B1"/>
      <path d="M-20 570 C360 515 760 580 1180 520 C1420 490 1540 520 1620 505 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>

      <!-- Hotspot 1: Spinning Windmill -->
      <g transform="translate(224, 378)" data-hotspot-id="track_windmill">
        <path d="M-36 144 L-20 0 L20 0 L36 144 Z" fill="#FFF8EA" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M-28 4 L0 -26 L28 4 Z" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <g transform="translate(0, 8)" class="${animated ? `${u}_spin` : ''}">
          <rect x="-8" y="-76" width="16" height="152" rx="6" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
          <rect x="-76" y="-8" width="152" height="16" rx="6" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
          <circle cx="0" cy="0" r="10" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="3"/>
        </g>
      </g>

      <!-- Hotspot 3: Sparkling Creek under Bridge -->
      <path d="M540 620 C590 700 660 760 710 920 L520 920 C490 780 480 690 540 620 Z"
        fill="#6BA3BE" stroke="${GARAGE_INK}" stroke-width="4" data-hotspot-id="track_creek"/>

      <!-- Main Driving Road & Vehicle Motion Path -->
      <path id="${u}_drive_path" d="M-20 710 C190 710 310 680 450 640 C580 596 680 596 810 646 C940 694 1020 536 1120 562 C1230 590 1320 676 1620 664"
        fill="none" stroke="#EEDBB9" stroke-width="96" stroke-linecap="round"/>
      <path d="M-20 710 C190 710 310 680 450 640 C580 596 680 596 810 646 C940 694 1020 536 1120 562 C1230 590 1320 676 1620 664"
        fill="none" stroke="${GARAGE_INK}" stroke-width="4" stroke-dasharray="18 20" stroke-linecap="round" opacity="0.32"/>

      <!-- Hotspot 2: Arched Wooden Bridge -->
      <g data-hotspot-id="track_bridge">
        <path d="M446 618 C578 558 682 558 814 620" fill="none" stroke="#B57E52" stroke-width="18" stroke-linecap="round"/>
        <path d="M466 610 L466 564 M556 580 L556 534 M636 574 L636 528 M716 584 L716 538 M796 610 L796 564"
          stroke="${GARAGE_INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M456 566 C578 518 684 518 806 568" fill="none" stroke="${GARAGE_INK}" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Hotspot 4: Pastel Rainbow Jump Ramp -->
      <g data-hotspot-id="track_rainbow_ramp">
        <path d="M976 620 C1038 524 1110 512 1170 572" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
        <path d="M982 634 C1042 540 1108 528 1166 584" fill="none" stroke="#F2CC8F" stroke-width="14" stroke-linecap="round"/>
        <path d="M988 648 C1046 556 1106 544 1162 596" fill="none" stroke="#B8A1D9" stroke-width="14" stroke-linecap="round"/>
      </g>

      <!-- Hotspot 5: Celebration Finish Arch -->
      <g transform="translate(1420, 470)" data-hotspot-id="track_finish_arch">
        <path d="M-80 230 L-80 18 C-80 -54 80 -54 80 18 L80 230" fill="none" stroke="#E07A5F" stroke-width="20" stroke-linecap="round"/>
        <path d="M-80 230 L-80 18 C-80 -54 80 -54 80 18 L80 230" fill="none" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linecap="round"/>
        <g data-finish-confetti="true" class="${animated ? `${u}_sway` : ''}">
          <circle cx="-42" cy="-22" r="9" fill="#F2CC8F"/><circle cx="0" cy="-34" r="10" fill="#81B29A"/>
          <circle cx="42" cy="-22" r="9" fill="#B8A1D9"/>
        </g>
      </g>

      <!-- Slot anchor where child's painted vehicle drives -->
      <g data-slot="vehicle-track-slot" data-anchor="340,636"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_GARAGE_PACK05 = {
    VEHICLE_VIEWBOX,
    TRACK_VIEWBOX,
    GARAGE_VEHICLES_5,
    WHEEL_STYLES_3,
    TOP_ADDONS_4,
    TRACK_HOTSPOTS_5,
    renderGarageVehicleSvg,
    renderAdventureTrackSvg,
  };
}

})();
// ---- 06-duygu-agac-cerceve (kindness-and-breath.js, keepsake-frames.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 06: Canlı Büyüyen İyilik Ağacı & Nefes Balonu Sahnesi
 * Klasör: src/assets-pack/studio-drops/06-duygu-agac-cerceve/
 *
 * - Canlı Büyüyen İyilik Ağacı (4 büyüme evresi + 5 bağımsız ağaç öğesi: yaprak, çiçek, meyve, kuş, huzur damlası)
 * - Nefes Balonu Sahnesi (5.2sn nefes halkası, 'inhale' | 'hold' | 'exhale', Umi sepet slotu)
 * - Sanat İncili: #3D322C organik kontur, Calm Tech guaj paleti, kâğıt greni
 */

const CALM_INK = '#3D322C';

const TREE_ORNAMENTS_5 = Object.freeze([
  { id: 'leaf', assetSlot: 'tree.ornament.leaf', fileName: 'svg/tree-leaf.svg', trName: 'İyilik Yaprağı', enName: 'Kindness Leaf' },
  { id: 'flower', assetSlot: 'tree.ornament.flower', fileName: 'svg/tree-flower.svg', trName: 'Paylaşma Çiçeği', enName: 'Sharing Blossom' },
  { id: 'fruit', assetSlot: 'tree.ornament.fruit', fileName: 'svg/tree-fruit.svg', trName: 'Cesaret Meyvesi', enName: 'Courage Apple' },
  { id: 'bird', assetSlot: 'tree.ornament.bird', fileName: 'svg/tree-bird.svg', trName: 'Neşe Kuşu', enName: 'Joy Songbird' },
  { id: 'calm_drop', assetSlot: 'tree.ornament.calm_drop', fileName: 'svg/tree-calm_drop.svg', trName: 'Huzur Damlası', enName: 'Calm Dewdrop' },
]);

function renderTreeOrnamentFragment(kind, x = 0, y = 0, scale = 1) {
  switch (kind) {
    case 'leaf':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="leaf">
        <path d="M0 16 C-18 4 -18 -18 0 -24 C18 -18 18 4 0 16 Z" fill="#81B29A" stroke="${CALM_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M0 18 L0 -12" stroke="${CALM_INK}" stroke-width="2.4" stroke-linecap="round"/>
      </g>`;
    case 'flower':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="flower">
        <circle cx="0" cy="-12" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="11" cy="-3" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="7" cy="10" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="-7" cy="10" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="-11" cy="-3" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="0" cy="0" r="7" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="2.6"/>
      </g>`;
    case 'fruit':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="fruit">
        <path d="M0 -14 C-16 -22 -24 0 -14 14 C-6 22 6 22 14 14 C24 0 16 -22 0 -14 Z" fill="#E07A5F" stroke="${CALM_INK}" stroke-width="3.2"/>
        <path d="M0 -14 L3 -24" stroke="${CALM_INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M3 -20 C12 -24 16 -16 8 -14 Z" fill="#81B29A" stroke="${CALM_INK}" stroke-width="2.2"/>
      </g>`;
    case 'bird':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="bird">
        <ellipse cx="0" cy="2" rx="18" ry="13" fill="#6BA3BE" stroke="${CALM_INK}" stroke-width="3.2"/>
        <path d="M-18 2 L-30 -6 L-24 8 Z" fill="#6BA3BE" stroke="${CALM_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M16 -2 L25 1 L16 5 Z" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="2.4"/>
        <circle cx="8" cy="-3" r="2.8" fill="${CALM_INK}"/>
      </g>`;
    case 'calm_drop':
    default:
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="calm_drop">
        <path d="M0 -22 C14 -2 18 14 0 20 C-18 14 -14 -2 0 -22 Z" fill="#B8A1D9" stroke="${CALM_INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="-4" cy="4" r="3.5" fill="#FFFDF7" opacity="0.85"/>
      </g>`;
  }
}

function renderStandaloneOrnamentSvg(kind, { uid = 'orn06' } = {}) {
  const item = TREE_ORNAMENTS_5.find((o) => o.id === kind) || TREE_ORNAMENTS_5[0];
  const u = `${uid}_${item.id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -48 96 96" data-tree-ornament="${item.id}" role="img" aria-label="${item.trName}">
    <defs>
      <filter id="${u}_paper" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      ${renderTreeOrnamentFragment(item.id, 0, 0, 1.35)}
    </g>
  </svg>`;
}

/**
 * 4 evreli Canlı Büyüyen İyilik Ağacı SVG'si üretir (`agac.js` uyumlu).
 * @param {{ stage?: 1|2|3|4, leaves?: number, flowers?: number, fruits?: number, birds?: number, calmDrops?: number, animated?: boolean, uid?: string }} [options]
 */
function renderKindnessTreeSvg({
  stage = 4,
  leaves = 5,
  flowers = 4,
  fruits = 3,
  birds = 2,
  calmDrops = 3,
  animated = true,
  uid = 'tree06',
} = {}) {
  const u = `${uid}_s${stage}`;
  const canopyScale = stage === 1 ? 0.45 : stage === 2 ? 0.7 : stage === 3 ? 0.88 : 1;
  const leafPts = [[220,240],[310,170],[410,210],[250,310],[380,295],[320,250]];
  const flowerPts = [[248,196],[366,184],[436,268],[194,284]];
  const fruitPts = [[284,274],[358,246],[316,322]];
  const birdPts = [[206,180],[442,202]];
  const dropPts = [[230,356],[336,350],[414,348]];

  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:320px 540px;animation:${u}_ks 5.2s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" data-kindness-tree="true" data-tree-stage="${stage}" role="img" aria-label="Büyüyen İyilik Ağacı Evre ${stage}">
    <defs>
      <linearGradient id="${u}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#E7F4F6"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_canopy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#98C8B0"/><stop offset="100%" stop-color="#6F9F87"/>
      </linearGradient>
      <filter id="${u}_paper" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="640" height="640" rx="36" fill="url(#${u}_bg)"/>
      <path d="M0 520 C170 486 470 486 640 520 L640 640 L0 640 Z" fill="#9BC7AE"/>
      <g class="${animated ? `${u}_sway` : ''}">
        <!-- Warm Storybook Trunk -->
        <path d="M276 544 C290 454 294 388 286 312 L354 312 C346 388 350 454 366 544 C336 554 306 554 276 544 Z"
          fill="#B57E52" stroke="${CALM_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Growing Canopy -->
        <g transform="translate(320, 270) scale(${canopyScale}) translate(-320, -270)">
          <path d="M148 296 C116 206 196 122 288 134 C338 92 448 118 474 194 C524 224 508 332 430 348 C362 362 278 362 212 348 C172 342 156 322 148 296 Z"
            fill="url(#${u}_canopy)" stroke="${CALM_INK}" stroke-width="5.2" stroke-linejoin="round"/>
          <g data-tree-layer="leaves">${leafPts.slice(0, leaves).map(([x, y]) => renderTreeOrnamentFragment('leaf', x, y, 0.85)).join('')}</g>
          <g data-tree-layer="flowers">${flowerPts.slice(0, flowers).map(([x, y]) => renderTreeOrnamentFragment('flower', x, y, 0.85)).join('')}</g>
          <g data-tree-layer="fruits">${fruitPts.slice(0, fruits).map(([x, y]) => renderTreeOrnamentFragment('fruit', x, y, 0.88)).join('')}</g>
          <g data-tree-layer="birds">${birdPts.slice(0, birds).map(([x, y]) => renderTreeOrnamentFragment('bird', x, y, 0.9)).join('')}</g>
          <g data-tree-layer="calmDrops">${dropPts.slice(0, calmDrops).map(([x, y]) => renderTreeOrnamentFragment('calm_drop', x, y, 0.78)).join('')}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * 5.2sn nefes ritmli Sıcak Hava Nefes Balonu Sahnesi üretir.
 * @param {{ phase?: 'inhale'|'hold'|'exhale', animated?: boolean, uid?: string }} [options]
 */
function renderBreathBalloonSvg({ phase = 'inhale', animated = true, uid = 'br06' } = {}) {
  const u = `${uid}_${phase}`;
  const scale = phase === 'inhale' ? 1.07 : phase === 'hold' ? 1.04 : 0.94;
  const css = animated
    ? `<style>
        .${u}_breath{transform-origin:300px 260px;animation:${u}_kb 5.2s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{transform:translateY(8px) scale(.94)}50%{transform:translateY(-14px) scale(1.06)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" data-breath-balloon="true" data-breath-phase="${phase}" role="img" aria-label="Nefes Balonu Sahnesi">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#B8A1D9" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="#DDF0F8"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <radialGradient id="${u}_aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F2CC8F" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="600" height="600" rx="36" fill="url(#${u}_sky)"/>
      <!-- Soft drifting clouds -->
      <path d="M56 164 C42 164 38 148 50 140 C58 122 86 118 104 130 C120 116 154 122 162 142 C176 144 178 164 162 164 Z" fill="#FFFDF7" opacity="0.9"/>
      <path d="M430 434 C416 434 412 418 424 410 C432 392 460 388 478 400 C494 386 528 392 536 412 C550 414 552 434 536 434 Z" fill="#FFFDF7" opacity="0.9"/>
      <!-- Breathing Hot-Air Balloon -->
      <g class="${animated ? `${u}_breath` : ''}" transform="translate(300,260) scale(${animated ? 1 : scale}) translate(-300,-260)">
        <circle cx="300" cy="240" r="196" fill="url(#${u}_aura)"/>
        <path d="M300 94 C392 94 446 166 432 250 C420 318 366 364 334 388 L266 388 C234 364 180 318 168 250 C154 166 208 94 300 94 Z"
          fill="#E07A5F" stroke="${CALM_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M300 94 C346 106 368 176 356 260 C348 318 326 364 316 388 L284 388 C274 364 252 318 244 260 C232 176 254 106 300 94 Z"
          fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="4"/>
        <path d="M276 388 L272 444 M324 388 L328 444" stroke="${CALM_INK}" stroke-width="4" stroke-linecap="round"/>
        <!-- Umi Basket Slot -->
        <g data-slot="bobo-basket-slot" data-anchor="300,446">
          <path d="M258 444 L342 444 L334 504 C312 512 288 512 266 504 Z" fill="#C98A54" stroke="${CALM_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * Boya · Duy · Söyle — Paket 06: Ebeveyn Kartpostalı & Haftalık Hatıra Kartı Çerçeveleri
 * Klasör: src/assets-pack/studio-drops/06-duygu-agac-cerceve/
 *
 * - Ebeveyn Kartpostalı (1080×720, 3:2) — açık `data-slot="child-artwork-slot"` alanlı
 * - Haftalık Hatıra Kartı (1080×1080, 1:1) — 4 eserlik galeri (`data-slot="weekly-slot-1..4"`)
 * - Sanat İncili: Sıfır gömülü bozuk metin; sadece temiz resimli kitap çerçeve ve yuvalar
 */


/**
 * 1080×720 (3:2) Ebeveyn Kartpostalı Resimli Kitap Çerçevesi üretir.
 */
function renderParentPostcardFrameSvg({ uid = 'pc06' } = {}) {
  const u = uid;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 720" data-frame-id="parent_postcard" role="img" aria-label="Ebeveyn Kartpostalı Çerçevesi">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1080" height="720" rx="40" fill="#FFFDF7" stroke="${CALM_INK}" stroke-width="6"/>
      <rect x="26" y="26" width="1028" height="668" rx="30" fill="#FFF8EC" stroke="#E07A5F" stroke-width="4" stroke-dasharray="14 10"/>
      <!-- Open Child Artwork Slot (840×460) -->
      <g data-slot="child-artwork-slot" data-rect="120,86,840,460">
        <rect x="120" y="86" width="840" height="460" rx="26" fill="#FFFFFF" stroke="${CALM_INK}" stroke-width="4.5"/>
      </g>
      <!-- Caption / Stamp Footer Strip -->
      <g data-slot="postcard-caption-slot" data-rect="120,572,660,92">
        <rect x="120" y="572" width="660" height="92" rx="20" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.5"/>
      </g>
      <!-- Postage Stamp Crest -->
      <g transform="translate(888, 616)">
        <rect x="-66" y="-44" width="132" height="88" rx="14" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="3.8" stroke-dasharray="8 6"/>
        ${renderTreeOrnamentFragment('flower', 0, 0, 1.1)}
      </g>
      <!-- Corner Botanicals -->
      ${renderTreeOrnamentFragment('leaf', 74, 86, 1.15)}
      ${renderTreeOrnamentFragment('flower', 1006, 86, 1.1)}
      ${renderTreeOrnamentFragment('bird', 78, 616, 1.05)}
      ${renderTreeOrnamentFragment('calm_drop', 1008, 520, 1.0)}
    </g>
  </svg>`;
}

/**
 * 1080×1080 (1:1) Haftalık 4 Eserlik Hatıra Kartı Çerçevesi üretir.
 */
function renderWeeklyKeepsakeFrameSvg({ uid = 'wk06' } = {}) {
  const u = uid;
  const slots = [
    [1, 96, 180, 420, 340],
    [2, 564, 180, 420, 340],
    [3, 96, 560, 420, 340],
    [4, 564, 560, 420, 340],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" data-frame-id="weekly_keepsake" role="img" aria-label="Haftalık Hatıra Kartı Çerçevesi">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1080" height="1080" rx="46" fill="#FFFDF7" stroke="${CALM_INK}" stroke-width="6"/>
      <rect x="28" y="28" width="1024" height="1024" rx="34" fill="#FFF8EC" stroke="#81B29A" stroke-width="4.5"/>
      <!-- Header Banner Crest Slot -->
      <g data-slot="weekly-header-slot" data-rect="180,66,720,84">
        <rect x="180" y="66" width="720" height="84" rx="26" fill="#F2CC8F" fill-opacity="0.45" stroke="${CALM_INK}" stroke-width="3.8"/>
      </g>
      <!-- 4 Weekly Artwork Gallery Slots -->
      ${slots.map(([idx, x, y, w, h]) =>
        `<g data-slot="weekly-slot-${idx}" data-rect="${x},${y},${w},${h}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#FFFFFF" stroke="${CALM_INK}" stroke-width="4.2"/>
        </g>`,
      ).join('')}
      <!-- Footer Kindness Ribbon -->
      <g data-slot="weekly-footer-slot" data-rect="180,934,720,86">
        <rect x="180" y="934" width="720" height="86" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
      </g>
      <!-- Botanical & Kindness Badges -->
      ${renderTreeOrnamentFragment('leaf', 102, 108, 1.35)}
      ${renderTreeOrnamentFragment('flower', 978, 108, 1.35)}
      ${renderTreeOrnamentFragment('fruit', 106, 976, 1.25)}
      ${renderTreeOrnamentFragment('bird', 972, 976, 1.25)}
      ${renderTreeOrnamentFragment('calm_drop', 540, 540, 1.15)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CALM_PACK06 = {
    TREE_ORNAMENTS_5,
    renderTreeOrnamentFragment,
    renderStandaloneOrnamentSvg,
    renderKindnessTreeSvg,
    renderBreathBalloonSvg,
    renderParentPostcardFrameSvg,
    renderWeeklyKeepsakeFrameSvg,
  };
}

})();
// ---- 07-mevsimsel-kasaba-ozel-gunler (seasonal-overlays.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 07: Mevsimsel Kasaba & Özel Günler Katman Seti
 * Klasör: src/assets-pack/studio-drops/07-mevsimsel-kasaba-ozel-gunler/
 *
 * - viewBox="0 0 1600 720" (Paket 02 Yaşayan Kasaba haritasının üstüne tam oturan şeffaf katmanlar)
 * - 5 tema: spring_blossoms | summer_festival | autumn_leaves | winter_lanterns | celebration_23_nisan
 * - Sanat İncili: #3D322C organik kontur, Calm Tech pastel palet, prefers-reduced-motion uyumlu
 */

const SEASON_INK = '#3D322C';
const SEASON_VIEWBOX = Object.freeze({ width: 1600, height: 720 });

const SEASONS_5 = Object.freeze([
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
function resolveSeasonByDate(date = new Date()) {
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
function renderSeasonalOverlaySvg(seasonId = 'spring_blossoms', { animated = true, uid = 'sn07' } = {}) {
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

})();
// ---- 08-bobo-dostlari-karakterler (friends-library.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 08: Umi'nin Dostları (3 Yan Karakter × 3 Poz = 9 SVG)
 * Klasör: src/assets-pack/studio-drops/08-bobo-dostlari-karakterler/
 *
 * - viewBox="0 0 400 400", baselineY = 352 (Paket 01 Umi ile %100 aynı oran ve Sanat İncili!)
 * - 3 Dost: Meraklı Kirpi Pipo (pip_hedgehog), Ressam Baykuş Lulu (lulu_owl), Neşeli Kaplumbağa Toto (toto_turtle)
 * - 3 İfade/Poz: idle (gülümseyen), happy (neşeli kutlama), sleepy (uykulu akşam modu)
 * - Ortak ankraj katmanları (<g data-slot="head|neck|outfit|hand">) + Living micro-animations
 */

const FRIEND_INK = '#3D322C';

const FRIEND_ANCHORS = Object.freeze({
  head: { x: 200, y: 126 },
  neck: { x: 200, y: 218 },
  outfit: { x: 200, y: 260 },
  hand: { x: 138, y: 252 },
});

const FRIENDS_3 = Object.freeze([
  {
    id: 'pip_hedgehog',
    trName: 'Meraklı Kirpi Pipo',
    enName: 'Curious Hedgehog Pip',
    homeStop: 'story_treehouse',
    roleTr: 'Masal ve Keşif Dostu',
    accent: '#E07A5F',
  },
  {
    id: 'lulu_owl',
    trName: 'Ressam Baykuş Lulu',
    enName: 'Painter Owl Lulu',
    homeStop: 'paint_studio',
    roleTr: 'Boya Atölyesi & Müze Dostu',
    accent: '#B8A1D9',
  },
  {
    id: 'toto_turtle',
    trName: 'Neşeli Kaplumbağa Toto',
    enName: 'Cheerful Turtle Toto',
    homeStop: 'kindness_terrarium',
    roleTr: 'İyilik Bahçesi & Garaj Dostu',
    accent: '#81B29A',
  },
]);

const FRIEND_POSES_3 = Object.freeze([
  { id: 'idle', trName: 'Sıcak Karşılama', enName: 'Warm Greeting' },
  { id: 'happy', trName: 'Neşeli Kutlama', enName: 'Happy Celebration' },
  { id: 'sleepy', trName: 'Uykulu İyi Geceler', enName: 'Sleepy Goodnight' },
]);

function renderEyesAndMouth(cxL, cxR, cy, poseId) {
  if (poseId === 'sleepy') {
    return `
      <path d="M${cxL - 10} ${cy} Q${cxL} ${cy + 9} ${cxL + 10} ${cy}" fill="none" stroke="${FRIEND_INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M${cxR - 10} ${cy} Q${cxR} ${cy + 9} ${cxR + 10} ${cy}" fill="none" stroke="${FRIEND_INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M192 ${cy + 26} Q200 ${cy + 32} 208 ${cy + 26}" fill="none" stroke="${FRIEND_INK}" stroke-width="3.6" stroke-linecap="round"/>
    `;
  }
  const mouth = poseId === 'happy'
    ? `<path d="M186 ${cy + 22} Q200 ${cy + 40} 214 ${cy + 22} Z" fill="#E07A5F" stroke="${FRIEND_INK}" stroke-width="3.4" stroke-linejoin="round"/>`
    : `<path d="M188 ${cy + 24} Q200 ${cy + 34} 212 ${cy + 24}" fill="none" stroke="${FRIEND_INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  return `
    <g>
      <circle cx="${cxL}" cy="${cy}" r="11" fill="#4A3528"/>
      <circle cx="${cxL - 3.5}" cy="${cy - 3.5}" r="3.8" fill="#FFFDF7"/>
      <circle cx="${cxL + 3.5}" cy="${cy + 3}" r="1.8" fill="#FFFDF7"/>
      <circle cx="${cxR}" cy="${cy}" r="11" fill="#4A3528"/>
      <circle cx="${cxR - 3.5}" cy="${cy - 3.5}" r="3.8" fill="#FFFDF7"/>
      <circle cx="${cxR + 3.5}" cy="${cy + 3}" r="1.8" fill="#FFFDF7"/>
    </g>
    ${mouth}
  `;
}

function renderFriendArtwork(friendId, poseId, u) {
  const jumpShift = poseId === 'happy' ? 'translate(0, -14)' : '';
  const armWave = poseId === 'happy' ? 'rotate(-26 146 246)' : '';

  switch (friendId) {
    case 'pip_hedgehog':
      return `<g transform="${jumpShift}">
        <!-- Soft rounded gouache quill crown (cozy, never spiky) -->
        <path d="M98 258 C78 214 96 156 134 126 C158 92 242 92 266 126 C304 156 322 214 302 258 C288 308 112 308 98 258 Z"
          fill="url(#${u}_quill)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Soft cream hedgehog face & round belly -->
        <path d="M126 254 C122 182 154 146 200 146 C246 146 278 182 274 254 C272 316 244 338 200 338 C156 338 128 316 126 254 Z"
          fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Round ears -->
        <circle cx="140" cy="154" r="16" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <circle cx="260" cy="154" r="16" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <!-- Cheeks & little dark button nose -->
        <ellipse cx="152" cy="212" rx="14" ry="8" fill="#EE9A82" opacity="0.45"/>
        <ellipse cx="248" cy="212" rx="14" ry="8" fill="#EE9A82" opacity="0.45"/>
        ${renderEyesAndMouth(172, 198 + 30, 196, poseId)}
        <circle cx="200" cy="210" r="7" fill="${FRIEND_INK}"/>
        <!-- Cozy sage explorer neckerchief -->
        <path d="M150 250 Q200 272 250 250 L236 276 Q200 288 164 276 Z" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Paws -->
        <ellipse cx="148" cy="264" rx="18" ry="12" transform="${armWave}" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="252" cy="264" rx="18" ry="12" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="168" cy="342" rx="22" ry="12" fill="#C98A54" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="232" cy="342" rx="22" ry="12" fill="#C98A54" stroke="${FRIEND_INK}" stroke-width="4"/>
      </g>`;

    case 'lulu_owl':
      return `<g transform="${jumpShift}">
        <!-- Pastel lavender-sage storybook owl body -->
        <path d="M118 242 C116 144 152 106 200 106 C248 106 284 144 282 242 C280 310 246 338 200 338 C154 338 120 310 118 242 Z"
          fill="url(#${u}_owl)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Little feathery ear tufts -->
        <path d="M142 126 L128 94 L166 112 M258 126 L272 94 L234 112" fill="#B8A1D9" stroke="${FRIEND_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <!-- Cream belly feathers -->
        <ellipse cx="200" cy="266" rx="58" ry="56" fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        <path d="M174 252 Q184 260 194 252 M206 252 Q216 260 226 252 M186 278 Q200 288 214 278"
          fill="none" stroke="#B8A1D9" stroke-width="3.4" stroke-linecap="round"/>
        <!-- Soft wings -->
        <path d="M122 204 C90 226 88 276 118 292 C132 272 132 232 122 204 Z" fill="#9E86C4" stroke="${FRIEND_INK}" stroke-width="4.4" transform="${armWave}"/>
        <path d="M278 204 C310 226 312 276 282 292 C268 272 268 232 278 204 Z" fill="#9E86C4" stroke="${FRIEND_INK}" stroke-width="4.4"/>
        <!-- Friendly owl eye discs -->
        <circle cx="170" cy="182" r="26" fill="#FFFDF7" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        <circle cx="230" cy="182" r="26" fill="#FFFDF7" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        ${renderEyesAndMouth(170, 230, 182, poseId)}
        <!-- Warm honey beak -->
        <path d="M190 194 L210 194 L200 212 Z" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Little feet -->
        <ellipse cx="174" cy="342" rx="18" ry="10" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="226" cy="342" rx="18" ry="10" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.8"/>
      </g>`;

    case 'toto_turtle':
    default:
      return `<g transform="${jumpShift}">
        <!-- Cozy storybook patterned shell behind body -->
        <path d="M110 264 C104 166 296 166 290 264 C284 316 116 316 110 264 Z"
          fill="url(#${u}_shell)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M150 228 Q200 202 250 228 M136 270 Q200 250 264 270" fill="none" stroke="#F2CC8F" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
        <!-- Friendly round sage head & warm cream tummy -->
        <ellipse cx="200" cy="274" rx="64" ry="52" fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="4.2"/>
        <circle cx="200" cy="168" r="54" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4.8"/>
        <ellipse cx="164" cy="182" rx="12" ry="7" fill="#EE9A82" opacity="0.45"/>
        <ellipse cx="236" cy="182" rx="12" ry="7" fill="#EE9A82" opacity="0.45"/>
        ${renderEyesAndMouth(178, 222, 166, poseId)}
        <!-- Arms & Sturdy Feet -->
        <ellipse cx="136" cy="264" rx="22" ry="14" transform="${armWave}" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="264" cy="264" rx="22" ry="14" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="166" cy="340" rx="24" ry="13" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="234" cy="340" rx="24" ry="13" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="4"/>
      </g>`;
  }
}

/**
 * 3 yan karakterden birini seçili pozda 400×400 SVG olarak üretir.
 * @param {'pip_hedgehog'|'lulu_owl'|'toto_turtle'} [friendId]
 * @param {'idle'|'happy'|'sleepy'} [poseId]
 * @param {{ animated?: boolean, nightMode?: boolean, uid?: string }} [options]
 */
function renderFriendPose(
  friendId = 'pip_hedgehog',
  poseId = 'idle',
  { animated = true, nightMode = false, uid = 'fr08' } = {},
) {
  const friend = FRIENDS_3.find((f) => f.id === friendId) || FRIENDS_3[0];
  const u = `${uid}_${friend.id}_${poseId}`;
  const css = animated
    ? `<style>
        .${u}_breath{transform-origin:200px 344px;animation:${u}_kb 4.4s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.022)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-friend-id="${friend.id}" data-friend-pose="${poseId}" role="img" aria-label="${friend.trName} — ${poseId}">
    <defs>
      <linearGradient id="${u}_quill" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#C98A54"/><stop offset="100%" stop-color="#9A623C"/></linearGradient>
      <linearGradient id="${u}_owl" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#C8B6E6"/><stop offset="100%" stop-color="#9E86C4"/></linearGradient>
      <linearGradient id="${u}_shell" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#81B29A"/><stop offset="100%" stop-color="#5E8E78"/></linearGradient>
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="200" cy="352" rx="92" ry="16" fill="${nightMode ? '#9C87C2' : '#3D322C'}" opacity="0.14"/>
      <g class="${animated ? `${u}_breath` : ''}">
        ${renderFriendArtwork(friend.id, poseId, u)}
        <!-- Compatible Anchor Slots for Paket 01/04 Accessories -->
        <g data-slot="outfit" data-anchor="200,260"/>
        <g data-slot="neck" data-anchor="200,218"/>
        <g data-slot="head" data-anchor="200,126"/>
        <g data-slot="hand" data-anchor="138,252"/>
      </g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_FRIENDS_PACK08 = {
    FRIEND_ANCHORS,
    FRIENDS_3,
    FRIEND_POSES_3,
    renderFriendPose,
  };
}

})();
// ---- 09-magic-loop-teraryum (coloring-templates-v2.js, terrarium-v2-scenes.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 09: 12 Organik Boyama Şablonu (Magic Loop 2.0)
 * Dosya: src/assets-pack/studio-drops/09-magic-loop-teraryum/coloring-templates-v2.js
 *
 * Sanat İncili %100 uyumlu:
 * - viewBox="0 0 400 400", kalın ve dostça #3D322C round-cap organik bezier konturlar
 * - 3–4 yaş (6 adet, 4–5 büyük kolay boyama bölgesi) + 5–7 yaş (6 adet, 6–7 detaylı bölge)
 * - Her şablon Teraryum'da canlanmak üzere `animType` (fly|float|hop|sway|swim) ve `data-pivot` grubu taşır
 * - `pickBoboColorDiceRoll()` ile tek dokunuşlu "Umi Renk Önersin" zarı
 */

const BOBO_DICE_PALETTE = Object.freeze([
  { hex: '#E07A5F', nameTr: 'Mercan', nameEn: 'coral', brush: 'crayon' },
  { hex: '#81B29A', nameTr: 'Adaçayı Yeşili', nameEn: 'sage green', brush: 'watercolor' },
  { hex: '#6BA3BE', nameTr: 'Gök Mavisi', nameEn: 'sky blue', brush: 'sparkle' },
  { hex: '#F2CC8F', nameTr: 'Bal Sarısı', nameEn: 'honey yellow', brush: 'polka' },
  { hex: '#B8A1D9', nameTr: 'Lavanta', nameEn: 'lavender', brush: 'rainbow' },
  { hex: '#E89A84', nameTr: 'Şeftali', nameEn: 'peach', brush: 'watercolor' },
]);

const COLORING_TEMPLATES_V2_12 = Object.freeze([
  {
    id: 'elephant_balloon',
    trName: 'Balonlu Fil',
    enName: 'Balloon Elephant',
    ageMode: '3-4',
    animType: 'hop',
    pivotName: 'ear_flap',
    regions: [
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'ear', labelTr: 'Kulak', labelEn: 'ear', defaultFill: '#FFFDF7' },
      { id: 'blanket', labelTr: 'Sırt Örtüsü', labelEn: 'blanket', defaultFill: '#FFFDF7' },
      { id: 'balloon', labelTr: 'Balon', labelEn: 'balloon', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'flying_whale',
    trName: 'Uçan Bulut Balinası',
    enName: 'Cloud Whale',
    ageMode: '3-4',
    animType: 'float',
    pivotName: 'tail_swish',
    regions: [
      { id: 'body', labelTr: 'Balina Sırtı', labelEn: 'whale back', defaultFill: '#FFFDF7' },
      { id: 'belly', labelTr: 'Karın', labelEn: 'belly', defaultFill: '#FFFDF7' },
      { id: 'tail', labelTr: 'Kuyruk', labelEn: 'tail', defaultFill: '#FFFDF7' },
      { id: 'cloud', labelTr: 'Bulut', labelEn: 'cloud', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'garden_butterfly',
    trName: 'Bahçe Kelebeği',
    enName: 'Garden Butterfly',
    ageMode: '3-4',
    animType: 'fly',
    pivotName: 'wing_flutter',
    regions: [
      { id: 'wing_top', labelTr: 'Üst Kanatlar', labelEn: 'top wings', defaultFill: '#FFFDF7' },
      { id: 'wing_bot', labelTr: 'Alt Kanatlar', labelEn: 'bottom wings', defaultFill: '#FFFDF7' },
      { id: 'spots', labelTr: 'Benekler', labelEn: 'spots', defaultFill: '#FFFDF7' },
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'star_rocket',
    trName: 'Yıldız Roketi',
    enName: 'Star Rocket',
    ageMode: '3-4',
    animType: 'fly',
    pivotName: 'flame_glow',
    regions: [
      { id: 'hull', labelTr: 'Gövde', labelEn: 'hull', defaultFill: '#FFFDF7' },
      { id: 'nose', labelTr: 'Burun', labelEn: 'nose cone', defaultFill: '#FFFDF7' },
      { id: 'fins', labelTr: 'Kanatçıklar', labelEn: 'fins', defaultFill: '#FFFDF7' },
      { id: 'window', labelTr: 'Pencere', labelEn: 'window', defaultFill: '#FFFDF7' },
      { id: 'flame', labelTr: 'Yıldız Alevi', labelEn: 'star flame', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'happy_turtle',
    trName: 'Neşeli Kaplumbağa',
    enName: 'Happy Turtle',
    ageMode: '3-4',
    animType: 'swim',
    pivotName: 'flipper_paddle',
    regions: [
      { id: 'shell', labelTr: 'Kabuk', labelEn: 'shell', defaultFill: '#FFFDF7' },
      { id: 'patch', labelTr: 'Kabuk Deseni', labelEn: 'shell patch', defaultFill: '#FFFDF7' },
      { id: 'head', labelTr: 'Baş ve Ayaklar', labelEn: 'head and feet', defaultFill: '#FFFDF7' },
      { id: 'flower', labelTr: 'Çiçek', labelEn: 'flower', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'flower_house',
    trName: 'Çiçek Evi',
    enName: 'Flower House',
    ageMode: '3-4',
    animType: 'sway',
    pivotName: 'petal_sway',
    regions: [
      { id: 'roof', labelTr: 'Çiçek Çatı', labelEn: 'flower roof', defaultFill: '#FFFDF7' },
      { id: 'wall', labelTr: 'Duvar', labelEn: 'wall', defaultFill: '#FFFDF7' },
      { id: 'door', labelTr: 'Kapı', labelEn: 'door', defaultFill: '#FFFDF7' },
      { id: 'leaves', labelTr: 'Yapraklar', labelEn: 'leaves', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'rainbow_owl',
    trName: 'Gökkuşağı Baykuşu',
    enName: 'Rainbow Owl',
    ageMode: '5-7',
    animType: 'fly',
    pivotName: 'wing_flutter',
    regions: [
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'belly', labelTr: 'Karın Tüyleri', labelEn: 'belly', defaultFill: '#FFFDF7' },
      { id: 'wing_l', labelTr: 'Sol Kanat', labelEn: 'left wing', defaultFill: '#FFFDF7' },
      { id: 'wing_r', labelTr: 'Sağ Kanat', labelEn: 'right wing', defaultFill: '#FFFDF7' },
      { id: 'scarf', labelTr: 'Fular', labelEn: 'scarf', defaultFill: '#FFFDF7' },
      { id: 'branch', labelTr: 'Dal', labelEn: 'branch', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'submarine_explorer',
    trName: 'Kâşif Denizaltı',
    enName: 'Explorer Submarine',
    ageMode: '5-7',
    animType: 'swim',
    pivotName: 'prop_spin',
    regions: [
      { id: 'hull', labelTr: 'Gövde', labelEn: 'hull', defaultFill: '#FFFDF7' },
      { id: 'stripe', labelTr: 'Şerit', labelEn: 'stripe', defaultFill: '#FFFDF7' },
      { id: 'tower', labelTr: 'Kule', labelEn: 'tower', defaultFill: '#FFFDF7' },
      { id: 'windows', labelTr: 'Lombozlar', labelEn: 'portholes', defaultFill: '#FFFDF7' },
      { id: 'propeller', labelTr: 'Pervane', labelEn: 'propeller', defaultFill: '#FFFDF7' },
      { id: 'periscope', labelTr: 'Periskop', labelEn: 'periscope', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'meadow_fox',
    trName: 'Çayır Tilkisi',
    enName: 'Meadow Fox',
    ageMode: '5-7',
    animType: 'hop',
    pivotName: 'tail_swish',
    regions: [
      { id: 'head', labelTr: 'Baş', labelEn: 'head', defaultFill: '#FFFDF7' },
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'tail', labelTr: 'Kuyruk', labelEn: 'tail', defaultFill: '#FFFDF7' },
      { id: 'tail_tip', labelTr: 'Kuyruk Ucu', labelEn: 'tail tip', defaultFill: '#FFFDF7' },
      { id: 'scarf', labelTr: 'Atkı', labelEn: 'scarf', defaultFill: '#FFFDF7' },
      { id: 'clover', labelTr: 'Yonca', labelEn: 'clover', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'hot_air_balloon',
    trName: 'Masal Balonu',
    enName: 'Storybook Balloon',
    ageMode: '5-7',
    animType: 'float',
    pivotName: 'basket_sway',
    regions: [
      { id: 'band_top', labelTr: 'Üst Kubbe', labelEn: 'top dome', defaultFill: '#FFFDF7' },
      { id: 'band_mid', labelTr: 'Orta Kuşak', labelEn: 'middle band', defaultFill: '#FFFDF7' },
      { id: 'band_bot', labelTr: 'Alt Kuşak', labelEn: 'bottom band', defaultFill: '#FFFDF7' },
      { id: 'stars', labelTr: 'Yıldızlar', labelEn: 'stars', defaultFill: '#FFFDF7' },
      { id: 'basket', labelTr: 'Sepet', labelEn: 'basket', defaultFill: '#FFFDF7' },
      { id: 'flags', labelTr: 'Flama', labelEn: 'pennants', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'friendly_dragon',
    trName: 'Sıcak Ejderha',
    enName: 'Friendly Dragon',
    ageMode: '5-7',
    animType: 'fly',
    pivotName: 'wing_flutter',
    regions: [
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'belly', labelTr: 'Karın', labelEn: 'belly', defaultFill: '#FFFDF7' },
      { id: 'wings', labelTr: 'Kanatlar', labelEn: 'wings', defaultFill: '#FFFDF7' },
      { id: 'crest', labelTr: 'Sırt Tepeleri', labelEn: 'crest', defaultFill: '#FFFDF7' },
      { id: 'tail_heart', labelTr: 'Kuyruk Kalbi', labelEn: 'tail heart', defaultFill: '#FFFDF7' },
      { id: 'star_puff', labelTr: 'Yıldız Nefesi', labelEn: 'star puff', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'mushroom_cottage',
    trName: 'Mantar Kulübesi',
    enName: 'Mushroom Cottage',
    ageMode: '5-7',
    animType: 'sway',
    pivotName: 'chimney_puff',
    regions: [
      { id: 'cap', labelTr: 'Mantar Şapkası', labelEn: 'mushroom cap', defaultFill: '#FFFDF7' },
      { id: 'spots', labelTr: 'Şapka Benekleri', labelEn: 'cap spots', defaultFill: '#FFFDF7' },
      { id: 'stem', labelTr: 'Kulübe Duvarı', labelEn: 'cottage wall', defaultFill: '#FFFDF7' },
      { id: 'door', labelTr: 'Ahşap Kapı', labelEn: 'wooden door', defaultFill: '#FFFDF7' },
      { id: 'window', labelTr: 'Pencere', labelEn: 'window', defaultFill: '#FFFDF7' },
      { id: 'grass', labelTr: 'Çimen ve Çiçek', labelEn: 'grass', defaultFill: '#FFFDF7' },
    ],
  },
]);

/**
 * Umi Renk Önersin Sihirli Zarı: rastgele uyumlu renk + fırça çifti döndürür.
 * @param {number} [seed]
 */
function pickBoboColorDiceRoll(seed) {
  const idx =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % BOBO_DICE_PALETTE.length
      : Math.floor(Math.random() * BOBO_DICE_PALETTE.length);
  const pick = BOBO_DICE_PALETTE[idx];
  return {
    ...pick,
    cueTr: `Umi öneriyor: ${pick.nameTr}!`,
    cueEn: `Let us try ${pick.nameEn}!`,
  };
}

function getFill(fills, regionId, fallback = '#FFFDF7') {
  const val = fills?.[regionId];
  if (!val) return fallback;
  return typeof val === 'string' ? val : val.hex || fallback;
}

/**
 * 12 organik boyama şablonundan birini 400×400 SVG olarak üretir.
 * @param {string} templateId
 * @param {{ fills?: Record<string, string | { hex: string }>, uid?: string }} [options]
 */
function renderColoringTemplateV2Svg(templateId, { fills = {}, uid = 'tpl2' } = {}) {
  const tpl = COLORING_TEMPLATES_V2_12.find((t) => t.id === templateId) || COLORING_TEMPLATES_V2_12[0];
  const u = `${uid}_${tpl.id}`;
  const f = (r) => getFill(fills, r, '#FFFDF7');

  let art = '';
  switch (tpl.id) {
    case 'elephant_balloon':
      art = `
        <path d="M274 202 C286 164 294 142 288 122" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
        <path data-region="balloon" d="M286 42 C250 42 234 72 246 102 C256 120 278 126 288 126 C298 126 320 118 328 96 C338 68 318 42 286 42 Z" fill="${f('balloon')}"/>
        <path data-region="body" d="M108 262 C92 216 116 162 174 156 C228 152 268 186 276 232 C288 224 304 206 312 192 C324 206 314 238 286 254 C272 262 264 264 264 282 L264 334 C264 344 234 344 232 334 L228 296 C204 300 176 300 156 296 L152 334 C150 344 120 344 118 334 L116 286 C100 282 94 274 108 262 Z" fill="${f('body')}"/>
        <path data-region="blanket" d="M150 170 C178 164 214 168 232 186 C228 224 198 242 152 236 C144 214 142 190 150 170 Z" fill="${f('blanket')}"/>
        <g data-pivot="ear_flap" style="transform-origin: 212px 214px;">
          <path data-region="ear" d="M206 172 C176 168 164 210 178 244 C190 270 226 266 236 236 C244 208 232 176 206 172 Z" fill="${f('ear')}"/>
        </g>
        <circle cx="252" cy="204" r="5" fill="#3D322C"/>
        <path d="M266 226 Q278 234 288 222" fill="none" stroke="#3D322C" stroke-width="3.6"/>`;
      break;

    case 'flying_whale':
      art = `
        <path data-region="cloud" d="M62 308 C54 282 82 264 112 272 C132 248 180 250 198 276 C228 272 248 298 234 322 C220 338 82 340 62 308 Z" fill="${f('cloud')}"/>
        <g data-pivot="tail_swish" style="transform-origin: 294px 206px;">
          <path data-region="tail" d="M286 196 C318 184 344 152 358 142 C364 166 352 192 328 206 C352 218 364 242 350 262 C332 248 310 226 286 218 Z" fill="${f('tail')}"/>
        </g>
        <path data-region="body" d="M72 212 C74 134 144 96 220 110 C268 118 296 154 298 206 C272 238 222 252 162 252 C110 252 70 242 72 212 Z" fill="${f('body')}"/>
        <path data-region="belly" d="M84 226 C128 214 196 214 248 228 C222 248 178 256 134 252 C104 248 88 238 84 226 Z" fill="${f('belly')}"/>
        <circle cx="122" cy="184" r="5.5" fill="#3D322C"/>
        <path d="M98 206 Q116 218 138 206" fill="none" stroke="#3D322C" stroke-width="3.6"/>
        <path d="M168 102 C164 78 150 66 140 70 M176 100 C182 76 198 64 208 72" fill="none" stroke="#3D322C" stroke-width="3.6"/>`;
      break;

    case 'garden_butterfly':
      art = `
        <g data-pivot="wing_flutter" style="transform-origin: 200px 206px;">
          <path data-region="wing_top" d="M188 182 C136 96 54 102 62 178 C68 214 128 226 184 214 Z M212 182 C264 96 346 102 338 178 C332 214 272 226 216 214 Z" fill="${f('wing_top')}"/>
          <path data-region="wing_bot" d="M186 218 C126 220 82 254 98 298 C114 334 176 314 190 262 Z M214 218 C274 220 318 254 302 298 C286 334 224 314 210 262 Z" fill="${f('wing_bot')}"/>
          <path data-region="spots" d="M108 162 C118 144 146 154 140 176 C132 192 100 182 108 162 Z M292 162 C282 144 254 154 260 176 C268 192 300 182 292 162 Z" fill="${f('spots')}"/>
        </g>
        <path data-region="body" d="M198 134 C216 134 218 164 214 214 C214 264 210 306 198 308 C186 306 182 264 184 214 C180 164 182 134 198 134 Z" fill="${f('body')}"/>
        <path d="M190 136 C174 106 156 96 146 102 M208 136 C224 106 242 96 252 102" fill="none" stroke="#3D322C" stroke-width="3.6"/>
        <circle cx="192" cy="156" r="3.8" fill="#3D322C"/>
        <circle cx="206" cy="156" r="3.8" fill="#3D322C"/>`;
      break;

    case 'star_rocket':
      art = `
        <g data-pivot="flame_glow" style="transform-origin: 200px 294px;">
          <path data-region="flame" d="M170 286 C164 318 184 344 200 356 C216 344 236 318 230 286 Z" fill="${f('flame')}"/>
        </g>
        <path data-region="fins" d="M142 224 C104 242 92 276 98 304 C122 292 142 284 154 282 Z M258 224 C296 242 308 276 302 304 C278 292 258 284 246 282 Z" fill="${f('fins')}"/>
        <path data-region="hull" d="M150 138 C174 132 226 132 250 138 C266 190 264 246 246 288 C218 296 182 296 154 288 C136 246 134 190 150 138 Z" fill="${f('hull')}"/>
        <path data-region="nose" d="M150 138 C162 94 182 62 200 46 C218 62 238 94 250 138 C222 146 178 146 150 138 Z" fill="${f('nose')}"/>
        <path data-region="window" d="M200 166 C224 166 236 184 236 204 C236 226 220 242 200 242 C180 242 164 226 164 204 C164 184 176 166 200 166 Z" fill="${f('window')}"/>`;
      break;

    case 'happy_turtle':
      art = `
        <g data-pivot="flipper_paddle" style="transform-origin: 200px 266px;">
          <path data-region="head" d="M276 210 C292 184 328 184 338 214 C346 238 320 262 282 258 Z M116 268 C94 286 96 318 124 316 C144 314 152 290 148 272 Z M246 270 C244 294 258 318 282 316 C302 314 298 282 276 268 Z" fill="${f('head')}"/>
        </g>
        <path data-region="shell" d="M88 264 C86 168 146 124 208 132 C266 138 300 192 292 264 C244 278 138 278 88 264 Z" fill="${f('shell')}"/>
        <path data-region="patch" d="M148 228 C142 186 174 162 206 166 C236 170 250 202 236 232 C214 244 168 242 148 228 Z" fill="${f('patch')}"/>
        <path data-region="flower" d="M196 116 C182 100 204 86 212 104 C228 96 236 118 216 124 C224 140 194 140 196 116 Z" fill="${f('flower')}"/>
        <circle cx="316" cy="214" r="4.5" fill="#3D322C"/>
        <path d="M304 234 Q316 244 328 232" fill="none" stroke="#3D322C" stroke-width="3.4"/>`;
      break;

    case 'flower_house':
      art = `
        <path data-region="leaves" d="M74 324 C56 280 96 254 134 278 C126 306 102 326 74 324 Z M326 324 C344 280 304 254 266 278 C274 306 298 326 326 324 Z" fill="${f('leaves')}"/>
        <path data-region="wall" d="M124 196 C168 190 232 190 276 196 C284 246 286 292 276 334 C230 342 170 342 124 334 C114 292 116 246 124 196 Z" fill="${f('wall')}"/>
        <path data-region="door" d="M174 336 L174 262 C174 238 226 238 226 262 L226 336 Z" fill="${f('door')}"/>
        <g data-pivot="petal_sway" style="transform-origin: 200px 186px;">
          <path data-region="roof" d="M84 196 C74 138 122 96 164 114 C178 68 224 68 236 114 C278 96 326 138 316 196 C268 214 132 214 84 196 Z" fill="${f('roof')}"/>
        </g>
        <circle cx="212" cy="296" r="4.5" fill="#3D322C"/>`;
      break;

    case 'rainbow_owl':
      art = `
        <path data-region="branch" d="M62 324 C144 308 256 308 338 328 C334 344 254 338 198 340 C138 342 74 344 62 324 Z" fill="${f('branch')}"/>
        <g data-pivot="wing_flutter" style="transform-origin: 200px 214px;">
          <path data-region="wing_l" d="M132 184 C88 202 82 256 114 288 C134 274 146 238 142 198 Z" fill="${f('wing_l')}"/>
          <path data-region="wing_r" d="M268 184 C312 202 318 256 286 288 C266 274 254 238 258 198 Z" fill="${f('wing_r')}"/>
        </g>
        <path data-region="body" d="M132 126 C126 88 158 84 176 106 C192 98 208 98 224 106 C242 84 274 88 268 126 C284 176 284 258 254 304 C222 322 178 322 146 304 C116 258 116 176 132 126 Z" fill="${f('body')}"/>
        <path data-region="belly" d="M158 216 C182 208 218 208 242 216 C250 258 236 296 200 302 C164 296 150 258 158 216 Z" fill="${f('belly')}"/>
        <path data-region="scarf" d="M142 194 C178 212 222 212 258 194 C260 212 246 226 226 228 L234 256 L208 252 L204 226 C176 226 146 218 142 194 Z" fill="${f('scarf')}"/>
        <circle cx="172" cy="154" r="18" fill="#FFFDF7"/>
        <circle cx="228" cy="154" r="18" fill="#FFFDF7"/>
        <circle cx="174" cy="154" r="6" fill="#3D322C"/>
        <circle cx="226" cy="154" r="6" fill="#3D322C"/>
        <path d="M192 168 L208 168 L200 182 Z" fill="#F2CC8F"/>`;
      break;

    case 'submarine_explorer':
      art = `
        <path data-region="periscope" d="M196 124 L196 78 C196 68 218 68 230 74 L230 92 L212 92 L212 124 Z" fill="${f('periscope')}"/>
        <path data-region="tower" d="M160 166 C162 128 182 118 206 118 C228 118 244 130 246 166 Z" fill="${f('tower')}"/>
        <g data-pivot="prop_spin" style="transform-origin: 76px 232px;">
          <path data-region="propeller" d="M68 220 C44 196 42 226 62 232 C42 238 44 268 68 244 L92 244 L92 220 Z" fill="${f('propeller')}"/>
        </g>
        <path data-region="hull" d="M90 228 C92 168 158 152 226 156 C292 160 342 188 340 232 C338 276 286 298 218 298 C148 298 88 278 90 228 Z" fill="${f('hull')}"/>
        <path data-region="stripe" d="M96 244 C158 256 264 256 334 244 C330 264 314 278 292 284 C236 292 162 292 114 278 C102 268 98 256 96 244 Z" fill="${f('stripe')}"/>
        <path data-region="windows" d="M156 188 C174 188 182 200 182 214 C182 228 170 238 156 238 C142 238 130 228 130 214 C130 200 138 188 156 188 Z M222 188 C240 188 248 200 248 214 C248 228 236 238 222 238 C208 238 196 228 196 214 C196 200 204 188 222 188 Z M286 192 C300 192 308 202 308 214 C308 226 298 236 286 236 C272 236 264 226 264 214 C264 202 272 192 286 192 Z" fill="${f('windows')}"/>`;
      break;

    case 'meadow_fox':
      art = `
        <g data-pivot="tail_swish" style="transform-origin: 246px 282px;">
          <path data-region="tail" d="M236 276 C278 264 328 220 330 182 C348 224 334 294 274 316 C252 322 236 306 236 276 Z" fill="${f('tail')}"/>
          <path data-region="tail_tip" d="M306 218 C318 202 326 190 330 182 C340 206 338 228 326 246 C312 242 304 232 306 218 Z" fill="${f('tail_tip')}"/>
        </g>
        <path data-region="body" d="M144 214 C184 204 228 210 248 236 C260 268 256 308 242 332 L214 332 L210 296 L176 296 L172 332 L144 332 C132 304 130 250 144 214 Z" fill="${f('body')}"/>
        <path data-region="scarf" d="M140 208 C172 224 212 224 242 208 C244 224 230 236 214 238 L220 264 L196 260 L194 236 C168 236 144 228 140 208 Z" fill="${f('scarf')}"/>
        <path data-region="head" d="M126 146 C116 104 134 76 156 106 C178 96 206 96 228 106 C250 76 268 104 258 146 C264 186 228 216 192 216 C156 216 120 186 126 146 Z" fill="${f('head')}"/>
        <path data-region="clover" d="M88 308 C72 292 94 276 102 294 C118 286 124 308 106 314 C112 330 86 330 88 308 Z" fill="${f('clover')}"/>
        <circle cx="166" cy="158" r="5" fill="#3D322C"/>
        <circle cx="218" cy="158" r="5" fill="#3D322C"/>
        <path d="M186 178 Q192 186 198 178 Z" fill="#3D322C"/>`;
      break;

    case 'hot_air_balloon':
      art = `
        <path d="M168 252 L176 294 M232 252 L224 294" fill="none" stroke="#3D322C" stroke-width="3.4"/>
        <g data-pivot="basket_sway" style="transform-origin: 200px 268px;">
          <path data-region="basket" d="M166 294 C188 290 212 290 234 294 C232 326 226 346 200 348 C174 346 168 326 166 294 Z" fill="${f('basket')}"/>
        </g>
        <path data-region="band_top" d="M108 134 C118 76 158 48 200 48 C242 48 282 76 292 134 C244 122 156 122 108 134 Z" fill="${f('band_top')}"/>
        <path data-region="band_mid" d="M108 134 C156 122 244 122 292 134 C296 168 286 196 272 214 C232 224 168 224 128 214 C114 196 104 168 108 134 Z" fill="${f('band_mid')}"/>
        <path data-region="band_bot" d="M128 214 C168 224 232 224 272 214 C260 234 246 248 232 254 C210 258 190 258 168 254 C154 248 140 234 128 214 Z" fill="${f('band_bot')}"/>
        <path data-region="stars" d="M196 152 Q200 138 204 152 Q218 156 204 160 Q200 174 196 160 Q182 156 196 152 Z M142 162 Q145 152 148 162 Q158 165 148 168 Q145 178 142 168 Q132 165 142 162 Z M252 162 Q255 152 258 162 Q268 165 258 168 Q255 178 252 168 Q242 165 252 162 Z" fill="${f('stars')}"/>
        <path data-region="flags" d="M138 220 L156 240 L170 222 L188 242 L202 222 L220 242 L234 222 L252 240 L264 218" fill="${f('flags')}"/>`;
      break;

    case 'friendly_dragon':
      art = `
        <path data-region="crest" d="M134 114 C122 96 144 88 154 106 C158 88 180 90 178 112 C192 98 208 112 198 130 Z" fill="${f('crest')}"/>
        <g data-pivot="wing_flutter" style="transform-origin: 186px 192px;">
          <path data-region="wings" d="M158 184 C104 128 62 152 78 204 C92 224 128 222 156 206 Z" fill="${f('wings')}"/>
        </g>
        <path data-region="body" d="M126 276 C116 226 144 184 184 176 C174 134 202 98 244 104 C284 110 298 148 274 178 C252 198 244 218 248 258 C250 296 246 332 222 336 L196 336 L192 302 L162 302 L158 336 L132 336 C126 320 128 296 126 276 Z M126 278 C96 286 78 274 72 252 C86 254 106 258 128 252" fill="${f('body')}"/>
        <path data-region="belly" d="M196 196 C224 196 240 228 236 272 C226 296 196 300 184 282 C178 248 182 214 196 196 Z" fill="${f('belly')}"/>
        <path data-region="tail_heart" d="M72 250 C60 232 42 246 52 262 C62 272 72 276 72 276 C72 276 86 266 86 252 C86 240 76 238 72 250 Z" fill="${f('tail_heart')}"/>
        <path data-region="star_puff" d="M312 132 Q318 112 324 132 Q344 138 324 144 Q318 164 312 144 Q292 138 312 132 Z" fill="${f('star_puff')}"/>
        <circle cx="248" cy="136" r="5" fill="#3D322C"/>
        <path d="M258 158 Q270 166 280 154" fill="none" stroke="#3D322C" stroke-width="3.4"/>`;
      break;

    case 'mushroom_cottage':
    default:
      art = `
        <path data-region="grass" d="M58 328 C98 302 152 310 200 314 C248 310 302 302 342 328 C334 348 266 354 200 354 C134 354 66 348 58 328 Z" fill="${f('grass')}"/>
        <path data-region="stem" d="M132 198 C176 192 224 192 268 198 C274 246 282 288 276 328 C230 336 170 336 124 328 C118 288 126 246 132 198 Z" fill="${f('stem')}"/>
        <path data-region="door" d="M174 330 L174 256 C174 234 224 234 224 256 L224 330 Z" fill="${f('door')}"/>
        <path data-region="window" d="M242 246 C256 246 264 256 264 268 C264 280 254 288 242 288 C230 288 222 280 222 268 C222 256 230 246 242 246 Z" fill="${f('window')}"/>
        <g data-pivot="chimney_puff" style="transform-origin: 274px 104px;">
          <path d="M266 128 L272 94 L294 98 L288 136 Z" fill="#F2CC8F"/>
        </g>
        <path data-region="cap" d="M68 202 C66 112 132 66 200 66 C268 66 334 112 332 202 C282 224 118 224 68 202 Z" fill="${f('cap')}"/>
        <path data-region="spots" d="M126 134 C138 118 164 128 156 148 C146 164 116 152 126 134 Z M202 104 C216 92 238 106 230 124 C220 138 192 122 202 104 Z M264 148 C276 136 298 148 290 166 C280 178 254 164 264 148 Z" fill="${f('spots')}"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${tpl.trName} Boyama Şablonu" data-template-id="${tpl.id}" data-age-mode="${tpl.ageMode}" data-anim-type="${tpl.animType}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_COLORING_V2_PACK09 = {
    BOBO_DICE_PALETTE,
    COLORING_TEMPLATES_V2_12,
    pickBoboColorDiceRoll,
    renderColoringTemplateV2Svg,
  };
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 09: Magic Loop 2.0 (Canlı Teraryum & Bakım Araçları)
 * Dosya: src/assets-pack/studio-drops/09-magic-loop-teraryum/terrarium-v2-scenes.js
 *
 * Sanat İncili (ART_BIBLE.md) %100 uyumlu:
 * - Organik cubic bezier eğrileri, #3D322C round-cap/join konturlar, <filter> kâğıt greni
 * - 16:9 (1280×720) Gündüz ve Akşam Sakin Modu Teraryum sahneleri (sky | meadow | pond)
 * - 3 bağımsız bakım aracı (Sihirli Sulama Kabı, Meyve Sepeti, Rüzgâr Çanı)
 * - Umi Renk Zarı + Duyusal Parçacık Buketi mikro widget SVG'leri
 */

const TERRARIUM_V2_VIEWBOX = Object.freeze({
  width: 1280,
  height: 720,
});

const TERRARIUM_V2_MODES = Object.freeze([
  { id: 'day', trName: 'Güneşli Teraryum', enName: 'Sunny Terrarium' },
  { id: 'twilight', trName: 'Akşam Sakin Teraryum', enName: 'Twilight Terrarium' },
]);

/**
 * Legacy terrarium-config.js (800x500) ile %100 aynı bölge mantığında
 * 16:9 (1280x720) ölçeklenmiş 12 yaşam slotu.
 */
const TERRARIUM_V2_ZONES = Object.freeze({
  sky: {
    id: 'sky',
    trName: 'Gökyüzü',
    enName: 'Sunny Sky',
    allowedAnimTypes: ['fly', 'float'],
    slots: [
      { id: 'sky_1', x: 245, y: 158, xPct: 19.1, yPct: 21.9, scale: 0.34 },
      { id: 'sky_2', x: 540, y: 132, xPct: 42.2, yPct: 18.3, scale: 0.36 },
      { id: 'sky_3', x: 830, y: 168, xPct: 64.8, yPct: 23.3, scale: 0.33 },
      { id: 'sky_4', x: 1060, y: 205, xPct: 82.8, yPct: 28.5, scale: 0.31 },
    ],
  },
  meadow: {
    id: 'meadow',
    trName: 'Çayır ve Patika',
    enName: 'Meadow & Path',
    allowedAnimTypes: ['hop', 'sway'],
    slots: [
      { id: 'meadow_1', x: 225, y: 458, xPct: 17.6, yPct: 63.6, scale: 0.36 },
      { id: 'meadow_2', x: 455, y: 486, xPct: 35.5, yPct: 67.5, scale: 0.37 },
      { id: 'meadow_3', x: 695, y: 432, xPct: 54.3, yPct: 60.0, scale: 0.34 },
      { id: 'meadow_4', x: 968, y: 456, xPct: 75.6, yPct: 63.3, scale: 0.35 },
      { id: 'meadow_5', x: 328, y: 586, xPct: 25.6, yPct: 81.4, scale: 0.35 },
    ],
  },
  pond: {
    id: 'pond',
    trName: 'Sihirli Gölet',
    enName: 'Magic Pond',
    allowedAnimTypes: ['swim'],
    slots: [
      { id: 'pond_1', x: 778, y: 598, xPct: 60.8, yPct: 83.1, scale: 0.33 },
      { id: 'pond_2', x: 962, y: 616, xPct: 75.2, yPct: 85.6, scale: 0.34 },
      { id: 'pond_3', x: 874, y: 552, xPct: 68.3, yPct: 76.7, scale: 0.30 },
    ],
  },
});

const CARE_PROPS_3 = Object.freeze([
  {
    id: 'watering_can',
    trName: 'Sihirli Sulama Kabı',
    enName: 'Magic Watering Can',
    reactionType: 'water_bloom',
    targetZones: ['meadow'],
    xPct: 12,
    yPct: 82,
    wordEn: 'water',
    wordTr: 'sulamak',
  },
  {
    id: 'fruit_basket',
    trName: 'Meyve Sepeti',
    enName: 'Fruit Basket',
    reactionType: 'feed_bounce',
    targetZones: ['meadow', 'pond', 'sky'],
    xPct: 43,
    yPct: 86,
    wordEn: 'fruit',
    wordTr: 'meyve',
  },
  {
    id: 'wind_chime',
    trName: 'Rüzgâr Çanı',
    enName: 'Wind Chime',
    reactionType: 'chime_dance',
    targetZones: ['sky', 'meadow', 'pond'],
    xPct: 87,
    yPct: 26,
    wordEn: 'music',
    wordTr: 'müzik',
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.045 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 16:9 (1280×720) Canlı Teraryum 2.0 sahnesi üretir.
 * @param {'day' | 'twilight'} [mode]
 * @param {{ animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
function renderTerrariumV2Svg(mode = 'day', { animated = true, showSlotGuides = false, uid = 'tv2' } = {}) {
  const isNight = mode === 'twilight';
  const u = `${uid}_${mode}`;

  const skyTop = isNight ? '#7E6BA8' : '#78B5D1';
  const skyMid = isNight ? '#9C87C2' : '#B9DFEC';
  const skyBot = isNight ? '#D9CBE4' : '#FFF8E8';
  const hillFar = isNight ? '#6B8B83' : '#9DC7A9';
  const hillMid = isNight ? '#5C8574' : '#81B29A';
  const hillNear = isNight ? '#4F7768' : '#6FA489';
  const pathCol = isNight ? '#E7DAC6' : '#F6E7CE';
  const pondTop = isNight ? '#5E88A8' : '#7EC0D8';
  const pondBot = isNight ? '#456A87' : '#5E9EBA';

  const animCss = animated
    ? `<style>
      .${u}_cloud { animation: ${u}_drift 22s ease-in-out infinite alternate; }
      .${u}_glow { animation: ${u}_pulse 5.2s ease-in-out infinite; }
      .${u}_ripple { animation: ${u}_wave 4.8s ease-in-out infinite; transform-origin: 880px 596px; }
      @keyframes ${u}_drift { from { transform: translateX(-14px); } to { transform: translateX(16px); } }
      @keyframes ${u}_pulse { 0%,100% { opacity: 0.62; } 50% { opacity: 0.98; } }
      @keyframes ${u}_wave { 0%,100% { transform: scaleX(0.98); opacity: 0.55; } 50% { transform: scaleX(1.03); opacity: 0.85; } }
      @media (prefers-reduced-motion: reduce) { .${u}_cloud, .${u}_glow, .${u}_ripple { animation: none; } }
    </style>`
    : '';

  const slotGuides = showSlotGuides
    ? `<g data-layer="slot-guides" opacity="0.72">
        ${Object.values(TERRARIUM_V2_ZONES)
          .flatMap((z) =>
            z.slots.map(
              (s) =>
                `<g data-slot-id="${s.id}" data-zone="${z.id}">
                  <circle cx="${s.x}" cy="${s.y}" r="26" fill="#FFFDF7" fill-opacity="0.38" stroke="#3D322C" stroke-width="2" stroke-dasharray="5 5"/>
                  <circle cx="${s.x}" cy="${s.y}" r="4" fill="#E07A5F"/>
                </g>`,
            ),
          )
          .join('')}
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${isNight ? 'Akşam Sakin Teraryum' : 'Güneşli Canlı Teraryum'}">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="56%" stop-color="${skyMid}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
      <radialGradient id="${u}_celestial" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C8" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="#F2CC8F" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}_pond" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pondTop}"/>
        <stop offset="100%" stop-color="${pondBot}"/>
      </linearGradient>
      <linearGradient id="${u}_trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#B07A56"/>
        <stop offset="100%" stop-color="#8C5B3C"/>
      </linearGradient>
    </defs>
    ${animCss}

    <!-- Sky backdrop -->
    <rect width="1280" height="720" fill="url(#${u}_sky)" filter="url(#${u}_paper)"/>

    <!-- Sun or Moon -->
    <g data-zone="sky" class="${u}_glow">
      <circle cx="${isNight ? 1055 : 196}" cy="${isNight ? 132 : 128}" r="112" fill="url(#${u}_celestial)"/>
      ${
        isNight
          ? `<path d="M1070 84 C1034 90 1014 128 1028 164 C1042 194 1082 204 1110 184 C1078 184 1056 164 1056 132 C1056 112 1062 96 1070 84 Z" fill="#FFF4C8" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<path d="M196 76 C226 76 248 98 248 128 C248 158 226 180 196 180 C166 180 144 158 144 128 C144 98 166 76 196 76 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
      }
    </g>

    <!-- Soft drifting storybook clouds -->
    <g class="${u}_cloud" opacity="${isNight ? '0.52' : '0.92'}">
      <path d="M312 142 C304 114 334 96 364 104 C382 82 426 84 440 110 C468 108 486 132 474 154 C464 168 336 170 318 158 C312 154 310 148 312 142 Z" fill="${isNight ? '#EAE0F2' : '#FFFDF7'}" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M726 118 C720 94 748 78 776 86 C794 64 838 66 854 90 C882 88 900 112 888 132 C878 146 750 148 732 136 C726 132 724 124 726 118 Z" fill="${isNight ? '#EAE0F2' : '#FFFDF7'}" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    ${
      isNight
        ? `<g class="${u}_glow" fill="#FFF4C8">
            <path d="M242 96 Q246 84 250 96 Q262 100 250 104 Q246 116 242 104 Q230 100 242 96 Z"/>
            <path d="M518 74 Q521 65 524 74 Q533 77 524 80 Q521 89 518 80 Q509 77 518 74 Z"/>
            <path d="M920 156 Q923 148 926 156 Q934 159 926 162 Q923 170 920 162 Q912 159 920 156 Z"/>
            <path d="M134 198 Q137 190 140 198 Q148 201 140 204 Q137 212 134 204 Q126 201 134 198 Z"/>
          </g>`
        : ''
    }

    <!-- Distant rolling storybook hills -->
    <path d="M-20 412 C180 318 390 330 610 388 C840 442 1050 326 1300 378 L1300 720 L-20 720 Z" fill="${hillFar}" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Midground meadow -->
    <path data-zone="meadow" d="M-20 468 C210 398 460 418 708 468 C928 512 1110 422 1300 458 L1300 720 L-20 720 Z" fill="${hillMid}" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Storybook tree framing right-back (Wind chime perch) -->
    <g id="${u}_tree">
      <path d="M1126 462 C1132 374 1144 294 1140 218 C1154 218 1172 222 1184 222 C1176 306 1188 388 1204 466 Z" fill="url(#${u}_trunk)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Hanging branch for wind chime -->
      <path d="M1142 262 C1086 246 1044 236 1004 244 C1048 256 1094 268 1142 284 Z" fill="url(#${u}_trunk)" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Lush leafy crown -->
      <path d="M1044 224 C1022 162 1068 106 1134 112 C1172 82 1244 96 1266 146 C1304 176 1296 244 1246 266 C1198 286 1068 278 1044 224 Z" fill="${isNight ? '#5C8A78' : '#70A88B'}" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1088 186 C1094 152 1138 134 1176 146 C1214 140 1246 172 1236 206" fill="none" stroke="${isNight ? '#81B29A' : '#A9D4B8'}" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    </g>

    <!-- Foreground gentle meadow & warm pebble path -->
    <path d="M-20 554 C240 500 500 526 730 564 C968 602 1138 548 1300 572 L1300 720 L-20 720 Z" fill="${hillNear}" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 720 C156 640 242 588 362 562 C474 538 552 518 632 478 C674 456 710 462 728 482 C666 534 558 584 446 624 C346 660 278 690 244 720 Z" fill="${pathCol}" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Magic Pond (Sihirli Gölet) -->
    <g data-zone="pond">
      <path d="M642 604 C644 542 752 514 888 522 C1022 530 1136 566 1126 624 C1116 682 992 706 854 700 C724 694 640 660 642 604 Z" fill="url(#${u}_pond)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="${u}_ripple" d="M744 584 C796 572 864 574 918 584 M826 632 C886 622 962 626 1018 638" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
      <!-- Organic lily pads -->
      <path d="M708 622 C692 608 712 588 742 592 C768 596 778 616 762 628 C744 640 722 634 728 622 L718 616 Z" fill="#81B29A" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1018 584 C1004 572 1022 556 1048 560 C1070 564 1078 580 1064 590 C1050 600 1032 594 1036 584 Z" fill="#81B29A" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Tiny lotus blossom -->
      <path d="M736 592 C730 578 738 568 746 578 C752 566 762 574 756 592 Z" fill="#E89A84" stroke="#3D322C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Meadow wildflowers & warm pebbles -->
    <g stroke="#3D322C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M142 592 C140 570 144 556 148 544" fill="none"/>
      <path d="M148 544 C138 534 156 524 158 538 C170 532 172 548 156 550 C162 560 144 562 148 544 Z" fill="#F2CC8F"/>
      <path d="M518 634 C516 614 522 600 526 588" fill="none"/>
      <path d="M526 588 C516 578 534 570 536 582 C548 576 550 592 534 594 C540 604 522 604 526 588 Z" fill="#E07A5F"/>
      <path d="M1176 626 C1174 606 1180 592 1184 580" fill="none"/>
      <path d="M1184 580 C1174 570 1192 562 1194 574 C1206 568 1208 584 1192 586 C1198 596 1180 596 1184 580 Z" fill="#B8A1D9"/>
    </g>

    ${
      isNight
        ? `<g class="${u}_glow">
            <circle cx="290" cy="492" r="14" fill="url(#${u}_celestial)"/>
            <circle cx="290" cy="492" r="3.5" fill="#FFF4C8"/>
            <circle cx="628" cy="442" r="16" fill="url(#${u}_celestial)"/>
            <circle cx="628" cy="442" r="3.8" fill="#FFF4C8"/>
            <circle cx="1018" cy="412" r="14" fill="url(#${u}_celestial)"/>
            <circle cx="1018" cy="412" r="3.4" fill="#FFF4C8"/>
          </g>`
        : ''
    }

    ${slotGuides}
  </svg>`;
}

/**
 * 3 Teraryum Bakım Aracı SVG üretir (viewBox 0 0 240 240).
 * @param {'watering_can' | 'fruit_basket' | 'wind_chime'} propId
 * @param {{ uid?: string }} [options]
 */
function renderCarePropSvg(propId, { uid = 'care' } = {}) {
  const u = `${uid}_${propId}`;
  let body = '';
  let aria = 'Teraryum Bakım Aracı';

  if (propId === 'watering_can') {
    aria = 'Sihirli Sulama Kabı';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EE9478"/>
          <stop offset="100%" stop-color="#D46A4F"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Rear handle -->
        <path d="M84 96 C46 92 38 156 76 168" fill="none" stroke-width="8" stroke="#3D322C"/>
        <path d="M84 96 C46 92 38 156 76 168" fill="none" stroke-width="4" stroke="#F2CC8F"/>
        <!-- Spout -->
        <path d="M150 144 C178 128 194 106 206 90 L216 102 C198 126 180 150 152 166 Z" fill="url(#${u}_body)"/>
        <!-- Rose sprinkler head -->
        <path d="M202 82 C214 74 226 88 220 102 C212 110 198 96 202 82 Z" fill="#F2CC8F"/>
        <!-- Main rounded pitcher body -->
        <path d="M80 94 C104 86 138 86 154 94 C162 128 164 164 152 186 C132 196 98 196 78 186 C68 164 72 126 80 94 Z" fill="url(#${u}_body)"/>
        <!-- Top rim & flower crest -->
        <path d="M82 94 C104 104 134 104 152 94 C140 84 94 84 82 94 Z" fill="#FFFDF7"/>
        <path d="M116 128 C108 118 124 112 124 124 C134 120 136 134 124 136 C128 146 112 146 116 128 Z" fill="#F2CC8F" stroke-width="2.4"/>
        <!-- Water droplets -->
        <path d="M222 118 C226 126 226 134 220 134 C214 134 216 126 222 118 Z" fill="#6BA3BE" stroke-width="2.4"/>
        <path d="M206 136 C210 144 210 152 204 152 C198 152 200 144 206 136 Z" fill="#6BA3BE" stroke-width="2.4"/>
      </g>`;
  } else if (propId === 'fruit_basket') {
    aria = 'Meyve Sepeti';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_basket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F2CC8F"/>
          <stop offset="100%" stop-color="#D4A362"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Arched handle -->
        <path d="M62 118 C64 46 176 46 178 118" fill="none" stroke-width="9" stroke="#3D322C"/>
        <path d="M62 118 C64 46 176 46 178 118" fill="none" stroke-width="4.5" stroke="#D4A362"/>
        <!-- Fruits peeking out -->
        <path d="M82 116 C70 94 90 76 108 86 C122 80 132 102 118 120 Z" fill="#E07A5F"/>
        <path d="M124 114 C122 86 144 74 156 90 C170 94 166 116 146 122 Z" fill="#81B29A"/>
        <path d="M104 122 C96 100 120 92 132 104 C144 100 148 118 132 126 Z" fill="#F2CC8F"/>
        <!-- Leaf -->
        <path d="M108 84 C114 70 128 70 124 84 C118 88 112 88 108 84 Z" fill="#81B29A" stroke-width="2.6"/>
        <!-- Woven basket body -->
        <path d="M46 118 C82 112 158 112 194 118 C186 162 168 190 120 192 C72 190 54 162 46 118 Z" fill="url(#${u}_basket)"/>
        <path d="M56 142 C96 148 144 148 184 142 M66 168 C98 174 142 174 174 168" fill="none" stroke-width="2.6" opacity="0.65"/>
        <path d="M88 118 L94 188 M120 116 L120 192 M152 118 L146 188" fill="none" stroke-width="2.4" opacity="0.55"/>
      </g>`;
  } else {
    aria = 'Rüzgâr Çanı';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_hoop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E6B87A"/>
          <stop offset="100%" stop-color="#C89353"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <!-- Hanging loop -->
        <path d="M120 26 C106 38 106 54 120 62 C134 54 134 38 120 26 Z" fill="none"/>
        <path d="M120 62 L78 86 M120 62 L162 86 M120 62 L120 82" fill="none" stroke-width="2.6"/>
        <!-- Wooden ring -->
        <path d="M62 86 C86 74 154 74 178 86 C178 100 154 108 120 108 C86 108 62 100 62 86 Z" fill="url(#${u}_hoop)"/>
        <!-- Chime strings -->
        <path d="M82 104 L82 152 M106 108 L106 176 M134 108 L134 166 M158 104 L158 144" fill="none" stroke-width="2.4"/>
        <!-- Ceramic bells & stars -->
        <path d="M74 152 C74 138 90 138 90 152 L94 172 L70 172 Z" fill="#6BA3BE"/>
        <path d="M98 176 C98 162 114 162 114 176 L118 202 L94 202 Z" fill="#E07A5F"/>
        <path d="M126 166 C126 152 142 152 142 166 L146 190 L122 190 Z" fill="#81B29A"/>
        <path d="M158 140 Q162 128 166 140 Q178 144 166 148 Q162 160 158 148 Q146 144 158 140 Z" fill="#F2CC8F"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${aria}">${body}</svg>`;
}

/**
 * Umi Renk Zarı mikro widget SVG (240×240).
 * @param {{ uid?: string }} [options]
 */
function renderColorDiceSvg({ uid = 'dice' } = {}) {
  const u = `${uid}_color`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Umi Renk Zarı">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="100%" stop-color="#F6E9D2"/>
      </linearGradient>
      <linearGradient id="${u}_left" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F4E2C6"/>
        <stop offset="100%" stop-color="#E5CBA6"/>
      </linearGradient>
      <linearGradient id="${u}_right" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E9D3B4"/>
        <stop offset="100%" stop-color="#D4B58D"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Sparkles around dice -->
      <path d="M44 64 Q48 52 52 64 Q64 68 52 72 Q48 84 44 72 Q32 68 44 64 Z" fill="#F2CC8F" stroke-width="2.4"/>
      <path d="M192 54 Q195 44 198 54 Q208 57 198 60 Q195 70 192 60 Q182 57 192 54 Z" fill="#B8A1D9" stroke-width="2.4"/>
      <!-- Soft isometric wooden cube -->
      <path d="M120 46 C148 56 176 70 192 86 C172 104 146 118 120 128 C94 118 68 104 48 86 C64 70 92 56 120 46 Z" fill="url(#${u}_top)"/>
      <path d="M48 86 C72 104 96 118 120 128 C120 156 120 182 118 202 C90 192 64 176 50 156 C46 134 46 108 48 86 Z" fill="url(#${u}_left)"/>
      <path d="M120 128 C144 118 168 104 192 86 C194 108 194 134 190 156 C176 176 150 192 118 202 C120 182 120 156 120 128 Z" fill="url(#${u}_right)"/>
      <!-- Painterly color pips -->
      <path d="M114 78 C122 72 134 78 130 88 C124 96 108 90 114 78 Z" fill="#E07A5F" stroke-width="2.6"/>
      <path d="M72 122 C80 116 90 124 86 134 C80 142 66 134 72 122 Z" fill="#6BA3BE" stroke-width="2.6"/>
      <path d="M90 158 C98 152 108 160 104 170 C98 178 84 170 90 158 Z" fill="#81B29A" stroke-width="2.6"/>
      <path d="M142 138 C150 132 160 140 156 150 C150 158 136 150 142 138 Z" fill="#F2CC8F" stroke-width="2.6"/>
      <path d="M164 118 C172 112 180 120 176 130 C170 136 158 128 164 118 Z" fill="#B8A1D9" stroke-width="2.6"/>
      <path d="M156 164 C164 158 174 166 170 176 C164 182 150 174 156 164 Z" fill="#E07A5F" stroke-width="2.6"/>
    </g>
  </svg>`;
}

/**
 * Duyusal Parçacık Buketi SVG (240×240) — dokunma anında uçuşacak organik şekiller.
 * @param {{ uid?: string }} [options]
 */
function renderSensoryParticlesSvg({ uid = 'part' } = {}) {
  const u = `${uid}_sensory`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Duyusal Parçacık Buketi">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <!-- Heart -->
      <path d="M74 96 C62 76 36 82 42 104 C48 124 74 138 74 138 C74 138 100 124 106 104 C112 82 86 76 74 96 Z" fill="#E07A5F"/>
      <!-- Star -->
      <path d="M156 54 Q166 84 196 92 Q166 100 156 130 Q146 100 116 92 Q146 84 156 54 Z" fill="#F2CC8F"/>
      <!-- Water drop -->
      <path d="M168 144 C184 168 188 192 168 196 C148 192 152 168 168 144 Z" fill="#6BA3BE"/>
      <!-- Sprout leaf -->
      <path d="M68 194 C64 168 88 152 114 158 C110 184 90 198 68 194 Z" fill="#81B29A"/>
      <path d="M74 190 C88 178 98 170 108 162" fill="none" stroke-width="2.4"/>
      <!-- Tiny sparkle dot -->
      <path d="M124 148 Q128 138 132 148 Q142 152 132 156 Q128 166 124 156 Q114 152 124 148 Z" fill="#B8A1D9" stroke-width="2.4"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TERRARIUM_V2_PACK09 = {
    TERRARIUM_V2_VIEWBOX,
    TERRARIUM_V2_MODES,
    TERRARIUM_V2_ZONES,
    CARE_PROPS_3,
    renderTerrariumV2Svg,
    renderCarePropSvg,
    renderColorDiceSvg,
    renderSensoryParticlesSvg,
  };
}

})();
// ---- 10-duygu-sofra-ve-ikonografi (emotion-weather-and-dinner.js, storybook-ui-icons.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 10: Duygu Hava Durumu & Akşam Sofrası Kart Çerçeveleri
 * Dosya: src/assets-pack/studio-drops/10-duygu-sofra-ve-ikonografi/emotion-weather-and-dinner.js
 *
 * Sanat İncili %100 uyumlu:
 * - 6 Duygu Hava Durumu Madalyonu (320×320 SVG): mutlu, uzgun, kizgin, korkmus, heyecanli, sakin
 *   (`emotion-regulation-engine.js` EMOTION_COMPASS kimlikleriyle birebir eşleşir)
 * - 5 Akşam Sofrası Resimli Kart Çerçevesi (600×380 SVG): hayal, iyilik, doga, merak, cesaret
 *   (`dinner-cards-30.js` içindeki 30 değerin tamamını `resolveDinnerThemeByValueId` ile eşler)
 */

const EMOTION_WEATHER_6 = Object.freeze([
  {
    id: 'mutlu',
    weatherSlug: 'mutlu_sun',
    trName: 'Mutlu Güneş',
    enName: 'Happy Sun',
    compassId: 'mutlu',
    toolId: 'celebrate',
    boboPose: 'happy_jump',
    accentHex: '#F2CC8F',
  },
  {
    id: 'uzgun',
    weatherSlug: 'uzgun_cloud',
    trName: 'Üzgün Bulut',
    enName: 'Gentle Rain Cloud',
    compassId: 'uzgun',
    toolId: 'breath_balloon',
    boboPose: 'gentle_help',
    accentHex: '#6BA3BE',
  },
  {
    id: 'kizgin',
    weatherSlug: 'kizgin_volcano',
    trName: 'Kızgın Minik Volkan',
    enName: 'Little Steam Volcano',
    compassId: 'kizgin',
    toolId: 'scribble_rainbow',
    boboPose: 'gentle_help',
    accentHex: '#E07A5F',
  },
  {
    id: 'korkmus',
    weatherSlug: 'korkmus_mist',
    trName: 'Çekingen Sisli Orman',
    enName: 'Lantern in the Mist',
    compassId: 'korkmus',
    toolId: 'breath_balloon',
    boboPose: 'gentle_help',
    accentHex: '#B8A1D9',
  },
  {
    id: 'heyecanli',
    weatherSlug: 'heyecanli_star',
    trName: 'Heyecanlı Kayan Yıldız',
    enName: 'Sparkling Shooting Star',
    compassId: 'heyecanli',
    toolId: 'breath_balloon',
    boboPose: 'surprised',
    accentHex: '#E89A84',
  },
  {
    id: 'sakin',
    weatherSlug: 'sakin_pond',
    trName: 'Sakin Gölet',
    enName: 'Calm Lily Pond',
    compassId: 'sakin',
    toolId: 'kindness_tree',
    boboPose: 'calm_smile',
    accentHex: '#81B29A',
  },
]);

const DINNER_THEMES_5 = Object.freeze([
  {
    id: 'iyilik',
    trName: 'İyilik & Paylaşma',
    enName: 'Kindness & Sharing',
    accentHex: '#E07A5F',
    valueIds: ['paylasma', 'yardimseverlik', 'nezaket', 'empati', 'sevgi', 'comertlik', 'dostluk', 'aile_bagi', 'misafirperverlik', 'sukran'],
  },
  {
    id: 'doga',
    trName: 'Doğa & Canlılar',
    enName: 'Nature & Animals',
    accentHex: '#81B29A',
    valueIds: ['doga_sevgisi', 'hayvan_sevgisi', 'tasarruf', 'temizlik', 'sorumluluk'],
  },
  {
    id: 'merak',
    trName: 'Merak & Keşif',
    enName: 'Curiosity & Discovery',
    accentHex: '#6BA3BE',
    valueIds: ['merak', 'dinleme', 'saygi', 'is_birligi', 'adalet'],
  },
  {
    id: 'cesaret',
    trName: 'Cesaret & Sakinlik',
    enName: 'Courage & Calm',
    accentHex: '#F2CC8F',
    valueIds: ['cesaret', 'durustluk', 'sabir', 'azim', 'oz_denetim', 'guven', 'oz_saygi'],
  },
  {
    id: 'hayal',
    trName: 'Hayal & Masal',
    enName: 'Imagination & Dreams',
    accentHex: '#B8A1D9',
    valueIds: ['hayal_gucu', 'neseli_olma', 'huzur'],
  },
]);

/**
 * `dinner-cards-30.js` içindeki herhangi bir `valueId` değerini 5 kart temasından birine eşler.
 * @param {string} valueId
 */
function resolveDinnerThemeByValueId(valueId) {
  const key = String(valueId || '').toLowerCase();
  return DINNER_THEMES_5.find((t) => t.valueIds.includes(key)) || DINNER_THEMES_5[0];
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 6 Duygu Hava Durumu Madalyonundan birini 320×320 SVG olarak üretir.
 * @param {'mutlu' | 'uzgun' | 'kizgin' | 'korkmus' | 'heyecanli' | 'sakin'} emotionId
 * @param {{ uid?: string }} [options]
 */
function renderEmotionWeatherSvg(emotionId, { uid = 'emw' } = {}) {
  const meta = EMOTION_WEATHER_6.find((e) => e.id === emotionId) || EMOTION_WEATHER_6[0];
  const u = `${uid}_${meta.id}`;
  let scene = '';

  switch (meta.id) {
    case 'mutlu':
      scene = `
        <radialGradient id="${u}_bg" cx="50%" cy="45%" r="58%">
          <stop offset="0%" stop-color="#FFF9DF"/>
          <stop offset="100%" stop-color="#F8DFB1"/>
        </radialGradient>
        <g>
          <path d="M160 28 C236 28 292 84 292 160 C292 236 236 292 160 292 C84 292 28 236 28 160 C28 84 84 28 160 28 Z" fill="url(#${u}_bg)" stroke="#3D322C" stroke-width="4.2"/>
          <!-- Sun rays -->
          <g stroke="#E07A5F" stroke-width="5.5" stroke-linecap="round">
            <path d="M160 56 L160 76 M160 244 L160 264 M56 160 L76 160 M244 160 L264 160 M86 86 L102 102 M218 218 L234 234 M234 86 L218 102 M102 218 L86 234"/>
          </g>
          <!-- Smiling warm sun -->
          <path d="M160 94 C198 94 226 122 226 160 C226 198 198 226 160 226 C122 226 94 198 94 160 C94 122 122 94 160 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
          <path d="M132 152 Q140 142 148 152 M172 152 Q180 142 188 152" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
          <path d="M142 174 Q160 192 178 174" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="122" cy="170" rx="10" ry="6" fill="#E07A5F" opacity="0.4"/>
          <ellipse cx="198" cy="170" rx="10" ry="6" fill="#E07A5F" opacity="0.4"/>
        </g>`;
      break;

    case 'uzgun':
      scene = `
        <linearGradient id="${u}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D7EBF4"/>
          <stop offset="100%" stop-color="#EEF6FA"/>
        </linearGradient>
        <g>
          <path d="M160 28 C236 28 292 84 292 160 C292 236 236 292 160 292 C84 292 28 236 28 160 C28 84 84 28 160 28 Z" fill="url(#${u}_bg)" stroke="#3D322C" stroke-width="4.2"/>
          <!-- Tiny comforting rainbow peeking behind cloud -->
          <path d="M174 114 C196 86 238 92 248 124" fill="none" stroke="#F2CC8F" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
          <path d="M184 118 C202 98 232 102 240 126" fill="none" stroke="#81B29A" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
          <!-- Soft storybook rain cloud -->
          <path d="M84 176 C70 150 96 122 126 126 C142 94 192 94 208 124 C242 122 258 154 242 180 C226 196 102 198 84 176 Z" fill="#9AC5DA" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
          <!-- Gentle compassionate face -->
          <circle cx="140" cy="152" r="4.5" fill="#3D322C"/>
          <circle cx="182" cy="152" r="4.5" fill="#3D322C"/>
          <path d="M148 172 Q161 164 174 172" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
          <!-- Soft rain droplets -->
          <path d="M118 208 C124 220 124 232 116 234 C108 232 110 220 118 208 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.8"/>
          <path d="M160 218 C166 232 166 244 158 246 C150 244 152 232 160 218 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.8"/>
          <path d="M202 208 C208 220 208 232 200 234 C192 232 194 220 202 208 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.8"/>
        </g>`;
      break;

    case 'kizgin':
      scene = `
        <linearGradient id="${u}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FCE8DF"/>
          <stop offset="100%" stop-color="#F6D0BF"/>
        </linearGradient>
        <g>
          <path d="M160 28 C236 28 292 84 292 160 C292 236 236 292 160 292 C84 292 28 236 28 160 C28 84 84 28 160 28 Z" fill="url(#${u}_bg)" stroke="#3D322C" stroke-width="4.2"/>
          <!-- Warm steam puff softening into stars -->
          <path d="M142 130 C116 112 126 78 156 84 C172 64 208 76 198 104 C214 116 196 134 176 130 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M214 76 Q218 64 222 76 Q234 80 222 84 Q218 96 214 84 Q202 80 214 76 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.4"/>
          <!-- Non-scary storybook little volcano hill -->
          <path d="M74 246 C96 202 122 162 136 136 C152 142 168 142 184 136 C198 162 224 202 246 246 C194 264 126 264 74 246 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
          <!-- Determined puffing cheeks (cute, safe) -->
          <path d="M134 186 L148 192 M186 186 L172 192" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="142" cy="198" r="4.5" fill="#3D322C"/>
          <circle cx="178" cy="198" r="4.5" fill="#3D322C"/>
          <path d="M150 216 Q160 210 170 216" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
        </g>`;
      break;

    case 'korkmus':
      scene = `
        <linearGradient id="${u}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#DFD5EE"/>
          <stop offset="100%" stop-color="#F2EDF8"/>
        </linearGradient>
        <radialGradient id="${u}_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF4C2" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
        </radialGradient>
        <g>
          <path d="M160 28 C236 28 292 84 292 160 C292 236 236 292 160 292 C84 292 28 236 28 160 C28 84 84 28 160 28 Z" fill="url(#${u}_bg)" stroke="#3D322C" stroke-width="4.2"/>
          <!-- Gentle misty pine silhouettes -->
          <path d="M74 234 L106 144 L138 234 Z" fill="#9C87C2" opacity="0.65" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
          <path d="M184 234 L216 148 L248 234 Z" fill="#9C87C2" opacity="0.65" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
          <!-- Warm guiding lantern in the center -->
          <circle cx="160" cy="176" r="68" fill="url(#${u}_glow)"/>
          <path d="M160 94 L160 126" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M138 134 C150 124 170 124 182 134 L188 198 C172 212 148 212 132 198 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M160 150 C170 162 170 176 160 184 C150 176 150 162 160 150 Z" fill="#FFFDF7" stroke="#E07A5F" stroke-width="2.4"/>
          <!-- Soft mist ribbons -->
          <path d="M88 238 C128 226 192 226 232 238" fill="none" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
        </g>`;
      break;

    case 'heyecanli':
      scene = `
        <radialGradient id="${u}_bg" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#FFF5E1"/>
          <stop offset="100%" stop-color="#F6D8BE"/>
        </radialGradient>
        <g>
          <path d="M160 28 C236 28 292 84 292 160 C292 236 236 292 160 292 C84 292 28 236 28 160 C28 84 84 28 160 28 Z" fill="url(#${u}_bg)" stroke="#3D322C" stroke-width="4.2"/>
          <!-- Rainbow comet tail -->
          <path d="M72 226 C102 204 134 184 166 164" fill="none" stroke="#E07A5F" stroke-width="12" stroke-linecap="round"/>
          <path d="M86 240 C114 218 144 198 176 178" fill="none" stroke="#6BA3BE" stroke-width="10" stroke-linecap="round"/>
          <path d="M68 208 C98 186 128 168 158 152" fill="none" stroke="#81B29A" stroke-width="9" stroke-linecap="round"/>
          <!-- Big joyful star -->
          <path d="M188 86 Q204 132 248 146 Q204 160 188 206 Q172 160 128 146 Q172 132 188 86 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="176" cy="144" r="4.2" fill="#3D322C"/>
          <circle cx="200" cy="144" r="4.2" fill="#3D322C"/>
          <path d="M180 158 Q188 168 196 158" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
          <!-- Sparkles -->
          <path d="M108 112 Q112 100 116 112 Q128 116 116 120 Q112 132 108 120 Q96 116 108 112 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.4"/>
        </g>`;
      break;

    case 'sakin':
    default:
      scene = `
        <linearGradient id="${u}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E4F1E8"/>
          <stop offset="100%" stop-color="#CBE3D3"/>
        </linearGradient>
        <g>
          <path d="M160 28 C236 28 292 84 292 160 C292 236 236 292 160 292 C84 292 28 236 28 160 C28 84 84 28 160 28 Z" fill="url(#${u}_bg)" stroke="#3D322C" stroke-width="4.2"/>
          <!-- Calm pond oval -->
          <path d="M68 192 C72 146 124 132 164 134 C208 136 254 156 250 196 C246 236 196 248 154 246 C108 244 64 226 68 192 Z" fill="#7FB8CE" stroke="#3D322C" stroke-width="3.8"/>
          <!-- Gentle ripple -->
          <path d="M102 216 C138 224 184 224 218 214" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.75"/>
          <!-- Lily pad + blooming lotus -->
          <path d="M116 184 C104 166 132 148 164 152 C194 156 206 178 186 192 C164 206 130 198 138 184 L126 178 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M148 162 C136 138 152 118 162 134 C172 114 188 134 176 162 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M156 160 C152 144 162 132 168 144 C174 136 178 150 168 160 Z" fill="#E89A84" stroke="#3D322C" stroke-width="2.4"/>
        </g>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${meta.trName} Duygu Madalyonu" data-emotion-id="${meta.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)">${scene}</g>
  </svg>`;
}

/**
 * 5 Akşam Sofrası Resimli Kart Çerçevesinden birini 600×380 SVG olarak üretir.
 * Orta alan (`data-slot="dinner-text-safe"`) soru ve 1 dakikalık oyun metni için ferah bırakılır.
 * @param {'iyilik' | 'doga' | 'merak' | 'cesaret' | 'hayal'} themeId
 * @param {{ uid?: string }} [options]
 */
function renderDinnerCardFrameSvg(themeId, { uid = 'dcard' } = {}) {
  const theme = DINNER_THEMES_5.find((t) => t.id === themeId) || DINNER_THEMES_5[0];
  const u = `${uid}_${theme.id}`;

  let emblem = '';
  let borderCol = theme.accentHex;
  if (theme.id === 'iyilik') {
    emblem = `
      <path d="M66 70 C54 50 30 58 38 78 C46 94 66 106 66 106 C66 106 86 94 94 78 C102 58 78 50 66 70 Z" fill="#E07A5F"/>
      <path d="M530 308 C516 286 540 272 554 288 C568 272 586 292 566 312 C552 324 540 322 530 308 Z" fill="#F2CC8F"/>`;
  } else if (theme.id === 'doga') {
    emblem = `
      <path d="M36 92 C34 56 68 40 98 56 C92 86 64 102 36 92 Z" fill="#81B29A"/>
      <path d="M44 86 C62 74 76 66 90 60" fill="none" stroke-width="2.4"/>
      <path d="M522 308 C520 276 550 264 574 278 C568 304 544 316 522 308 Z" fill="#81B29A"/>`;
  } else if (theme.id === 'merak') {
    emblem = `
      <circle cx="62" cy="70" r="24" fill="#A9D3E6"/>
      <path d="M78 88 L98 108" fill="none" stroke-width="6"/>
      <path d="M544 278 Q548 264 552 278 Q566 282 552 286 Q548 300 544 286 Q530 282 544 278 Z" fill="#F2CC8F"/>`;
  } else if (theme.id === 'cesaret') {
    emblem = `
      <path d="M34 94 C44 58 84 54 98 86" fill="none" stroke="#E07A5F" stroke-width="8"/>
      <path d="M42 96 C50 68 80 66 90 90" fill="none" stroke="#F2CC8F" stroke-width="7"/>
      <path d="M50 98 C56 78 76 76 82 94" fill="none" stroke="#81B29A" stroke-width="6"/>
      <path d="M532 306 L552 268 L572 306 Z" fill="#F2CC8F"/>`;
  } else {
    emblem = `
      <path d="M72 48 C48 54 40 82 54 100 C68 114 92 110 100 94 C78 96 64 82 66 64 C66 56 68 52 72 48 Z" fill="#F2CC8F"/>
      <path d="M534 274 Q538 262 542 274 Q554 278 542 282 Q538 294 534 282 Q522 278 534 274 Z" fill="#B8A1D9"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380" role="img" aria-label="Akşam Sofrası Kart Çerçevesi: ${theme.trName}" data-dinner-theme="${theme.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <!-- Outer warm storybook card -->
      <rect x="12" y="12" width="576" height="356" rx="30" fill="#FFFDF7"/>
      <!-- Soft colored inner mat -->
      <rect x="24" y="24" width="552" height="332" rx="22" fill="${borderCol}" fill-opacity="0.18" stroke="${borderCol}" stroke-width="2.6" stroke-dasharray="10 7"/>
      <!-- Clean text-safe cream center panel -->
      <rect data-slot="dinner-text-safe" x="114" y="54" width="372" height="272" rx="20" fill="#FFFDF7" stroke="#EADBC7" stroke-width="2.2"/>
      <!-- Top & bottom corner storybook motifs -->
      ${emblem}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_EMOTION_DINNER_PACK10 = {
    EMOTION_WEATHER_6,
    DINNER_THEMES_5,
    resolveDinnerThemeByValueId,
    renderEmotionWeatherSvg,
    renderDinnerCardFrameSvg,
  };
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 10: 16 Resimli Kitap UI İkonu
 * Dosya: src/assets-pack/studio-drops/10-duygu-sofra-ve-ikonografi/storybook-ui-icons.js
 *
 * Sanat İncili %100 uyumlu:
 * - viewBox="0 0 96 96", 48–56dp dokunmatik hedeflere uygun okunaklı siluetler
 * - Yumuşak koyu kahve (#3D322C) round-cap/join organik bezier çizgiler + Calm Tech pastel dolgular
 * - Uygulamadaki tüm emoji ve düz sistem ikonlarının yerini alacak 16 tek elden çıkmış ikon
 */

const STORYBOOK_ICONS_16 = Object.freeze([
  { id: 'paint', trName: 'Boya Fırçası', enName: 'Paint Brush', accent: '#E07A5F' },
  { id: 'terrarium', trName: 'Canlı Teraryum', enName: 'Terrarium', accent: '#81B29A' },
  { id: 'story', trName: 'Masal Kitabı', enName: 'Storybook', accent: '#6BA3BE' },
  { id: 'garage', trName: 'Sihirli Garaj', enName: 'Magic Garage', accent: '#E07A5F' },
  { id: 'tailor', trName: 'Masal Terzisi', enName: 'Fairy Tailor', accent: '#B8A1D9' },
  { id: 'town', trName: 'Kasaba Haritası', enName: 'Town Map', accent: '#81B29A' },
  { id: 'emotion', trName: 'Duygu Pusulası', enName: 'Emotion Compass', accent: '#F2CC8F' },
  { id: 'tree', trName: 'İyilik Ağacı', enName: 'Kindness Tree', accent: '#81B29A' },
  { id: 'dice', trName: 'Umi Renk Zarı', enName: 'Color Dice', accent: '#F2CC8F' },
  { id: 'sticker', trName: 'Çıkartma Yıldızı', enName: 'Sticker Star', accent: '#F2CC8F' },
  { id: 'night', trName: 'Akşam Sakin Modu', enName: 'Bedtime Mode', accent: '#B8A1D9' },
  { id: 'sound', trName: 'Dinle & Söyle', enName: 'Listen & Speak', accent: '#6BA3BE' },
  { id: 'back', trName: 'Güvenli Geri', enName: 'Safe Back', accent: '#E07A5F' },
  { id: 'parent', trName: 'Ebeveyn Kapısı', enName: 'Parent Gate', accent: '#81B29A' },
  { id: 'camera', trName: 'Hatıra Kartı', enName: 'Keepsake Card', accent: '#6BA3BE' },
  { id: 'sparkle', trName: 'Sihirli Dokunuş', enName: 'Magic Sparkle', accent: '#B8A1D9' },
]);

/**
 * 16 Resimli Kitap UI İkonundan birini 96×96 SVG olarak üretir.
 * @param {'paint'|'terrarium'|'story'|'garage'|'tailor'|'town'|'emotion'|'tree'|'dice'|'sticker'|'night'|'sound'|'back'|'parent'|'camera'|'sparkle'} iconId
 * @param {{ uid?: string, withBadgeBg?: boolean }} [options]
 */
function renderStorybookIconSvg(iconId, { uid = 'sbic', withBadgeBg = true } = {}) {
  const meta = STORYBOOK_ICONS_16.find((i) => i.id === iconId) || STORYBOOK_ICONS_16[0];
  const u = `${uid}_${meta.id}`;

  const badge = withBadgeBg
    ? `<path d="M48 6 C76 6 90 20 90 48 C90 76 76 90 48 90 C20 90 6 76 6 48 C6 20 20 6 48 6 Z" fill="${meta.accent}" fill-opacity="0.22" stroke="#3D322C" stroke-width="2.6"/>`
    : '';

  let glyph = '';
  switch (meta.id) {
    case 'paint':
      glyph = `
        <path d="M68 22 C74 28 74 34 66 42 L44 64 L34 54 L56 32 C62 24 66 20 68 22 Z" fill="#F2CC8F"/>
        <path d="M34 54 L44 64 C38 74 26 76 22 72 C24 64 26 58 34 54 Z" fill="#E07A5F"/>
        <path d="M48 40 L58 50" fill="none"/>`;
      break;
    case 'terrarium':
      glyph = `
        <path d="M22 68 C22 44 34 26 48 26 C62 26 74 44 74 68 C58 74 38 74 22 68 Z" fill="#FFFDF7"/>
        <path d="M24 64 C38 56 58 56 72 64 C60 72 36 72 24 64 Z" fill="#81B29A"/>
        <path d="M48 60 L48 42 M48 48 C38 44 38 34 48 38 C58 34 58 44 48 48 Z" fill="#81B29A"/>`;
      break;
    case 'story':
      glyph = `
        <path d="M20 30 C32 26 44 28 48 34 C52 28 64 26 76 30 L76 68 C64 64 52 66 48 72 C44 66 32 64 20 68 Z" fill="#FFFDF7"/>
        <path d="M48 34 L48 72" fill="none"/>
        <path d="M28 42 L40 42 M28 52 L40 52 M56 42 L68 42 M56 52 L68 52" fill="none" stroke-width="2.6"/>
        <path d="M48 16 Q50 22 56 24 Q50 26 48 32 Q46 26 40 24 Q46 22 48 16 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
    case 'garage':
      glyph = `
        <path d="M20 56 C22 44 32 36 44 36 L60 36 C70 36 76 44 78 56 L78 64 L18 64 Z" fill="#E07A5F"/>
        <path d="M36 42 L58 42 L62 50 L32 50 Z" fill="#FFFDF7"/>
        <circle cx="32" cy="64" r="8" fill="#F2CC8F"/>
        <circle cx="64" cy="64" r="8" fill="#F2CC8F"/>`;
      break;
    case 'tailor':
      glyph = `
        <path d="M36 24 C42 28 54 28 60 24 L66 38 L58 44 L70 72 C56 76 40 76 26 72 L38 44 L30 38 Z" fill="#B8A1D9"/>
        <path d="M38 44 C44 48 52 48 58 44" fill="none"/>
        <path d="M48 54 Q50 58 54 60 Q50 62 48 66 Q46 62 42 60 Q46 58 48 54 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
    case 'town':
      glyph = `
        <path d="M22 48 L48 24 L74 48 Z" fill="#E07A5F"/>
        <path d="M28 48 L68 48 L68 72 L28 72 Z" fill="#FFFDF7"/>
        <path d="M42 72 L42 56 C42 52 54 52 54 56 L54 72 Z" fill="#81B29A"/>`;
      break;
    case 'emotion':
      glyph = `
        <circle cx="48" cy="48" r="24" fill="#F2CC8F"/>
        <path d="M38 44 Q41 40 44 44 M52 44 Q55 40 58 44" fill="none"/>
        <path d="M38 54 Q48 64 58 54" fill="none"/>`;
      break;
    case 'tree':
      glyph = `
        <path d="M44 74 L44 52 L52 52 L52 74 Z" fill="#B07A56"/>
        <path d="M26 48 C24 30 38 22 48 24 C60 20 74 30 70 48 C66 58 30 58 26 48 Z" fill="#81B29A"/>
        <circle cx="40" cy="38" r="4" fill="#E07A5F"/>
        <circle cx="56" cy="42" r="4" fill="#F2CC8F"/>`;
      break;
    case 'dice':
      glyph = `
        <rect x="24" y="24" width="48" height="48" rx="12" fill="#FFFDF7"/>
        <circle cx="38" cy="38" r="4.5" fill="#E07A5F"/>
        <circle cx="58" cy="38" r="4.5" fill="#6BA3BE"/>
        <circle cx="48" cy="48" r="4.5" fill="#F2CC8F"/>
        <circle cx="38" cy="58" r="4.5" fill="#81B29A"/>
        <circle cx="58" cy="58" r="4.5" fill="#B8A1D9"/>`;
      break;
    case 'sticker':
      glyph = `
        <path d="M48 18 L56 36 L76 38 L61 52 L65 72 L48 62 L31 72 L35 52 L20 38 L40 36 Z" fill="#F2CC8F"/>`;
      break;
    case 'night':
      glyph = `
        <path d="M56 22 C36 24 24 42 28 60 C34 74 52 78 68 68 C52 70 42 58 44 42 C44 32 48 26 56 22 Z" fill="#B8A1D9"/>
        <path d="M64 28 Q66 34 72 36 Q66 38 64 44 Q62 38 56 36 Q62 34 64 28 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
    case 'sound':
      glyph = `
        <path d="M24 40 L36 40 L52 26 L52 70 L36 56 L24 56 Z" fill="#6BA3BE"/>
        <path d="M62 38 C68 44 68 52 62 58 M70 30 C80 40 80 56 70 66" fill="none"/>`;
      break;
    case 'back':
      glyph = `
        <path d="M44 26 L22 48 L44 70" fill="none" stroke-width="5.2"/>
        <path d="M24 48 C42 46 58 48 74 54" fill="none" stroke-width="5.2"/>`;
      break;
    case 'parent':
      glyph = `
        <circle cx="40" cy="36" r="10" fill="#81B29A"/>
        <path d="M24 68 C26 54 34 48 40 48 C48 48 54 54 56 68 Z" fill="#81B29A"/>
        <circle cx="62" cy="44" r="7" fill="#F2CC8F"/>
        <path d="M52 68 C54 58 58 54 62 54 C68 54 72 58 74 68 Z" fill="#F2CC8F"/>`;
      break;
    case 'camera':
      glyph = `
        <rect x="20" y="32" width="56" height="40" rx="10" fill="#6BA3BE"/>
        <path d="M36 32 L42 24 L54 24 L60 32 Z" fill="#F2CC8F"/>
        <circle cx="48" cy="52" r="11" fill="#FFFDF7"/>
        <circle cx="48" cy="52" r="5" fill="#F2CC8F"/>`;
      break;
    case 'sparkle':
    default:
      glyph = `
        <path d="M48 16 Q54 40 78 48 Q54 56 48 80 Q42 56 18 48 Q42 40 48 16 Z" fill="#B8A1D9"/>
        <path d="M70 22 Q72 28 78 30 Q72 32 70 38 Q68 32 62 30 Q68 28 70 22 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="${meta.trName}" data-icon-id="${meta.id}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.038 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      ${badge}
      ${glyph}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_UI_ICONS_PACK10 = {
    STORYBOOK_ICONS_16,
    renderStorybookIconSvg,
  };
}

})();
// ---- 11-cikartma-albumu-ve-sozluk (bilingual-word-cards-12.js, sticker-album-24.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 11: 12 Çift Dilli Resimli Kelime Kartı (TR/EN Sözlük)
 * Dosya: src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/bilingual-word-cards-12.js
 *
 * Sanat İncili %100 uyumlu:
 * - 12 adet 320×320 SVG illüstrasyon (görsel içinde metin YOK — TR/EN etiketleri arayüzde net tipografiyle gösterilir)
 * - 20 masal hotspot'ları ve 30 akşam sofrası kartlarıyla birebir uyumlu temel kelime hazinesi
 */

const WORD_CARDS_12 = Object.freeze([
  { id: 'apple', wordTr: 'Elma', wordEn: 'Apple', phraseEn: 'Let us share an apple!', accent: '#E07A5F' },
  { id: 'sun', wordTr: 'Güneş', wordEn: 'Sun', phraseEn: 'Good morning, warm sun!', accent: '#F2CC8F' },
  { id: 'moon', wordTr: 'Ay', wordEn: 'Moon', phraseEn: 'Good night, gentle moon!', accent: '#B8A1D9' },
  { id: 'star', wordTr: 'Yıldız', wordEn: 'Star', phraseEn: 'Look at the bright star!', accent: '#F2CC8F' },
  { id: 'tree', wordTr: 'Ağaç', wordEn: 'Tree', phraseEn: 'Love our kindness tree!', accent: '#81B29A' },
  { id: 'flower', wordTr: 'Çiçek', wordEn: 'Flower', phraseEn: 'The flower is blooming!', accent: '#E89A84' },
  { id: 'cloud', wordTr: 'Bulut', wordEn: 'Cloud', phraseEn: 'A soft fluffy cloud!', accent: '#6BA3BE' },
  { id: 'rainbow', wordTr: 'Gökkuşağı', wordEn: 'Rainbow', phraseEn: 'See the rainbow colors!', accent: '#E07A5F' },
  { id: 'butterfly', wordTr: 'Kelebek', wordEn: 'Butterfly', phraseEn: 'Fly, little butterfly!', accent: '#6BA3BE' },
  { id: 'bird', wordTr: 'Kuş', wordEn: 'Bird', phraseEn: 'Sing a happy song, bird!', accent: '#81B29A' },
  { id: 'rocket', wordTr: 'Roket', wordEn: 'Rocket', phraseEn: 'Up, up goes the rocket!', accent: '#6BA3BE' },
  { id: 'heart', wordTr: 'Kalp', wordEn: 'Heart', phraseEn: 'A gift from my heart!', accent: '#E07A5F' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 12 çift dilli resimli kelime kartı illüstrasyonundan birini 320×320 SVG olarak üretir.
 * @param {'apple'|'sun'|'moon'|'star'|'tree'|'flower'|'cloud'|'rainbow'|'butterfly'|'bird'|'rocket'|'heart'} wordId
 * @param {{ uid?: string }} [options]
 */
function renderWordCardIllustrationSvg(wordId, { uid = 'wcd' } = {}) {
  const meta = WORD_CARDS_12.find((w) => w.id === wordId) || WORD_CARDS_12[0];
  const u = `${uid}_${meta.id}`;

  let art = '';
  switch (meta.id) {
    case 'apple':
      art = `
        <path d="M160 110 C112 94 82 142 98 196 C112 232 146 236 160 224 C174 236 208 232 222 196 C238 142 208 94 160 110 Z" fill="#E07A5F"/>
        <path d="M160 108 C160 84 168 72 178 66" fill="none" stroke-width="5.5"/>
        <path d="M166 90 C186 68 214 78 202 98 C190 106 174 102 166 90 Z" fill="#81B29A"/>
        <path d="M122 138 C114 152 114 168 122 180" fill="none" stroke="#FFFDF7" stroke-width="6" opacity="0.7"/>`;
      break;
    case 'sun':
      art = `
        <g stroke="#E07A5F" stroke-width="6"><path d="M160 56 L160 80 M160 240 L160 264 M56 160 L80 160 M240 160 L264 160 M86 86 L104 104 M216 216 L234 234 M234 86 L216 104 M104 216 L86 234"/></g>
        <circle cx="160" cy="160" r="62" fill="#F2CC8F"/>
        <circle cx="140" cy="152" r="5" fill="#3D322C"/><circle cx="180" cy="152" r="5" fill="#3D322C"/>
        <path d="M142 174 Q160 190 178 174" fill="none"/>`;
      break;
    case 'moon':
      art = `
        <path d="M184 78 C120 84 88 144 108 198 C130 238 194 244 228 212 C180 218 148 186 152 140 C154 112 166 92 184 78 Z" fill="#F2CC8F"/>
        <path d="M204 108 Q210 90 216 108 Q234 114 216 120 Q210 138 204 120 Q186 114 204 108 Z" fill="#B8A1D9"/>`;
      break;
    case 'star':
      art = `
        <path d="M160 66 L186 126 L252 134 L202 178 L216 242 L160 208 L104 242 L118 178 L68 134 L134 126 Z" fill="#F2CC8F"/>
        <circle cx="144" cy="156" r="5" fill="#3D322C"/><circle cx="176" cy="156" r="5" fill="#3D322C"/>
        <path d="M148 174 Q160 184 172 174" fill="none"/>`;
      break;
    case 'tree':
      art = `
        <path d="M142 252 L146 174 L174 174 L178 252 Z" fill="#B07A56"/>
        <path d="M88 174 C76 118 118 76 160 82 C202 76 244 118 232 174 C216 202 104 202 88 174 Z" fill="#81B29A"/>
        <circle cx="132" cy="134" r="10" fill="#E07A5F"/>
        <circle cx="188" cy="144" r="10" fill="#F2CC8F"/>
        <circle cx="160" cy="112" r="9" fill="#E07A5F"/>`;
      break;
    case 'flower':
      art = `
        <path d="M160 166 C158 206 162 232 160 256" fill="none" stroke="#81B29A" stroke-width="7"/>
        <path d="M160 218 C132 204 124 228 156 234 M160 212 C188 198 196 222 164 228" fill="#81B29A"/>
        <path d="M160 132 C132 84 188 84 160 132 C208 104 208 160 160 132 C188 180 132 180 160 132 C112 160 112 104 160 132 Z" fill="#E89A84"/>
        <circle cx="160" cy="132" r="22" fill="#F2CC8F"/>`;
      break;
    case 'cloud':
      art = `
        <path d="M74 196 C58 162 88 128 124 134 C144 96 202 96 222 132 C260 130 278 168 258 200 C238 218 96 220 74 196 Z" fill="#FFFDF7"/>
        <circle cx="142" cy="166" r="4.8" fill="#3D322C"/><circle cx="182" cy="166" r="4.8" fill="#3D322C"/>
        <path d="M150 184 Q162 194 174 184" fill="none"/>`;
      break;
    case 'rainbow':
      art = `
        <path d="M68 212 C78 112 242 112 252 212" fill="none" stroke="#E07A5F" stroke-width="18"/>
        <path d="M84 212 C94 132 226 132 236 212" fill="none" stroke="#F2CC8F" stroke-width="16"/>
        <path d="M100 212 C110 152 210 152 220 212" fill="none" stroke="#81B29A" stroke-width="15"/>
        <path d="M116 212 C124 172 196 172 204 212" fill="none" stroke="#6BA3BE" stroke-width="14"/>
        <path d="M58 214 C56 192 88 188 100 204 C112 218 64 228 58 214 Z M220 204 C232 188 264 192 262 214 C256 228 208 218 220 204 Z" fill="#FFFDF7"/>`;
      break;
    case 'butterfly':
      art = `
        <path d="M152 148 C110 82 64 98 76 154 C84 182 128 184 152 170 Z M168 148 C210 82 256 98 244 154 C236 182 192 184 168 170 Z" fill="#6BA3BE"/>
        <path d="M152 174 C110 176 90 210 110 232 C130 246 154 222 156 188 Z M168 174 C210 176 230 210 210 232 C190 246 166 222 164 188 Z" fill="#F2CC8F"/>
        <path d="M152 122 C160 118 168 122 168 208 C164 224 156 224 152 208 Z" fill="#3D322C"/>`;
      break;
    case 'bird':
      art = `
        <path d="M84 176 C88 122 142 98 196 112 C222 120 236 144 234 174 C228 206 188 222 142 220 C106 218 82 202 84 176 Z" fill="#6BA3BE"/>
        <path d="M126 166 C146 146 184 148 192 172 C176 190 144 188 126 166 Z" fill="#81B29A"/>
        <path d="M230 148 L254 156 L230 168 Z" fill="#F2CC8F"/>
        <circle cx="204" cy="144" r="5" fill="#3D322C"/>
        <path d="M148 220 L146 244 M174 220 L178 244" fill="none" stroke-width="4.5"/>`;
      break;
    case 'rocket':
      art = `
        <path d="M134 210 C130 236 146 254 160 264 C174 254 190 236 186 210 Z" fill="#F2CC8F"/>
        <path d="M126 176 L96 212 L124 214 Z M194 176 L224 212 L196 214 Z" fill="#E07A5F"/>
        <path d="M126 132 C136 92 150 74 160 64 C170 74 184 92 194 132 C204 166 200 198 190 214 L130 214 C120 198 116 166 126 132 Z" fill="#6BA3BE"/>
        <circle cx="160" cy="154" r="22" fill="#FFFDF7"/>`;
      break;
    case 'heart':
    default:
      art = `
        <path d="M160 116 C132 76 74 96 88 148 C102 196 160 242 160 242 C160 242 218 196 232 148 C246 96 188 76 160 116 Z" fill="#E07A5F"/>
        <path d="M118 134 C110 148 114 162 124 174" fill="none" stroke="#FFFDF7" stroke-width="7" opacity="0.72"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Kelime Kartı: ${meta.wordTr} / ${meta.wordEn}" data-word-id="${meta.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="16" y="16" width="288" height="288" rx="34" fill="#FFFDF7"/>
      <rect x="28" y="28" width="264" height="264" rx="26" fill="${meta.accent}" fill-opacity="0.14" stroke="${meta.accent}" stroke-width="2.4" stroke-dasharray="8 6"/>
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORD_CARDS_PACK11 = {
    WORD_CARDS_12,
    renderWordCardIllustrationSvg,
  };
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 11: Umi'nin Çıkartma Albümü (24 Çıkartma + Pano)
 * Dosya: src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/sticker-album-24.js
 *
 * Sanat İncili %100 uyumlu:
 * - 24 adet die-cut krem kenarlı koleksiyon çıkartması (200×200 SVG)
 * - 4 kategori (dostlar | doga | macera | iyilik) — rekabetsiz, merak ve koleksiyon odaklı
 * - 1 adet açık masal albümü çıkartma panosu (1200×800 SVG)
 */

const STICKER_CATEGORIES = Object.freeze([
  { id: 'dostlar', trName: 'Umi ve Dostları', enName: 'Umi & Friends', accent: '#E07A5F' },
  { id: 'doga', trName: 'Doğa ve Gökyüzü', enName: 'Nature & Sky', accent: '#81B29A' },
  { id: 'macera', trName: 'Macera Araçları', enName: 'Adventures', accent: '#6BA3BE' },
  { id: 'iyilik', trName: 'İyilik ve Sihir', enName: 'Kindness & Magic', accent: '#B8A1D9' },
]);

const STICKER_ALBUM_24 = Object.freeze([
  // Dostlar (6)
  { id: 'bobo_wave', category: 'dostlar', trName: 'El Sallayan Umi', enName: 'Waving Umi', unlockHintTr: 'İlk boyamanı tamamladığında açılır' },
  { id: 'pipo_berry', category: 'dostlar', trName: 'Kirpi Pipo', enName: 'Pipo the Hedgehog', unlockHintTr: 'Kasabada Pipo ile tanışınca açılır' },
  { id: 'lulu_brush', category: 'dostlar', trName: 'Ressam Baykuş Lulu', enName: 'Lulu the Owl', unlockHintTr: '3 farklı renk kullandığında açılır' },
  { id: 'toto_shell', category: 'dostlar', trName: 'Kaplumbağa Toto', enName: 'Toto the Turtle', unlockHintTr: 'Sihirli Gölet’i ziyaret edince açılır' },
  { id: 'bobo_sleep', category: 'dostlar', trName: 'Uykulu Umi', enName: 'Sleepy Umi', unlockHintTr: 'Bir uyku masalı dinleyince açılır' },
  { id: 'friend_hug', category: 'dostlar', trName: 'Dostluk Sarılması', enName: 'Warm Hug', unlockHintTr: 'Duygu pusulasında nefes alınca açılır' },
  // Doğa (6)
  { id: 'rainbow_arc', category: 'doga', trName: 'Gökkuşağı Kemeri', enName: 'Rainbow Arc', unlockHintTr: 'Öfke fırtınasını gökkuşağına çevirince açılır' },
  { id: 'smiling_sun', category: 'doga', trName: 'Gülümseyen Güneş', enName: 'Smiling Sun', unlockHintTr: 'Sabah atmosferinde kasabayı açınca açılır' },
  { id: 'crescent_moon', category: 'doga', trName: 'Ay Dede', enName: 'Crescent Moon', unlockHintTr: 'Akşam sakin modunu açınca açılır' },
  { id: 'blue_butterfly', category: 'doga', trName: 'Mavi Kelebek', enName: 'Blue Butterfly', unlockHintTr: 'Teraryumda bir canlı uçurunca açılır' },
  { id: 'clover_leaf', category: 'doga', trName: 'Şans Yoncası', enName: 'Clover Leaf', unlockHintTr: 'Teraryumu suladığında açılır' },
  { id: 'acorn_sprout', category: 'doga', trName: 'Meşe Filizi', enName: 'Acorn Sprout', unlockHintTr: 'İyilik ağacına ilk yaprağı ekleyince açılır' },
  // Macera (6)
  { id: 'red_firetruck', category: 'macera', trName: 'İtfaiye Kahramanı', enName: 'Hero Firetruck', unlockHintTr: 'Sihirli Garaj’da itfaiye yıkayınca açılır' },
  { id: 'star_rocket', category: 'macera', trName: 'Yıldız Roketi', enName: 'Star Rocket', unlockHintTr: 'Roketi boyayıp gökyüzüne yollayınca açılır' },
  { id: 'paper_boat', category: 'macera', trName: 'Kâğıt Gemi', enName: 'Paper Boat', unlockHintTr: 'Deniz Feneri masalını oynayınca açılır' },
  { id: 'hot_balloon', category: 'macera', trName: 'Masal Balonu', enName: 'Story Balloon', unlockHintTr: 'Gökkuşağı Köprüsü masalını açınca açılır' },
  { id: 'lighthouse_glow', category: 'macera', trName: 'Deniz Feneri', enName: 'Lighthouse', unlockHintTr: 'Koyda bir gizli sürpriz bulunca açılır' },
  { id: 'camping_tent', category: 'macera', trName: 'Fenerli Çadır', enName: 'Lantern Tent', unlockHintTr: 'Çadır uyku sahnesini açınca açılır' },
  // İyilik (6)
  { id: 'warm_heart', category: 'iyilik', trName: 'Sıcak Kalp', enName: 'Warm Heart', unlockHintTr: 'Bir akşam sofrası kartı konuşunca açılır' },
  { id: 'golden_star', category: 'iyilik', trName: 'Altın Yıldız', enName: 'Golden Star', unlockHintTr: 'Bir masalı sonuna kadar dinleyince açılır' },
  { id: 'kindness_apple', category: 'iyilik', trName: 'Paylaşılan Elma', enName: 'Shared Apple', unlockHintTr: 'Paylaşma pikniğine katılınca açılır' },
  { id: 'magic_lantern', category: 'iyilik', trName: 'Sihirli Fener', enName: 'Magic Lantern', unlockHintTr: 'Gece modunda fener yakınca açılır' },
  { id: 'music_note', category: 'iyilik', trName: 'Neşeli Nota', enName: 'Happy Note', unlockHintTr: 'Rüzgâr çanını çaldığında açılır' },
  { id: 'story_crown', category: 'iyilik', trName: 'Masal Tacı', enName: 'Story Crown', unlockHintTr: 'Masal Terzisi’nde kıyafet seçince açılır' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 24 die-cut koleksiyon çıkartmasından birini 200×200 SVG olarak üretir.
 * @param {string} stickerId
 * @param {{ uid?: string }} [options]
 */
function renderStickerSvg(stickerId, { uid = 'stk' } = {}) {
  const meta = STICKER_ALBUM_24.find((s) => s.id === stickerId) || STICKER_ALBUM_24[0];
  const cat = STICKER_CATEGORIES.find((c) => c.id === meta.category) || STICKER_CATEGORIES[0];
  const u = `${uid}_${meta.id}`;

  let art = '';
  switch (meta.id) {
    case 'bobo_wave':
      art = `
        <path d="M72 78 C60 44 76 34 88 64 M128 78 C140 44 124 34 112 64" fill="#E39B5A"/>
        <path d="M62 114 C60 76 140 76 138 114 C138 148 62 148 62 114 Z" fill="#E39B5A"/>
        <path d="M82 118 C88 104 112 104 118 118 C116 138 84 138 82 118 Z" fill="#FFF4E0"/>
        <circle cx="86" cy="106" r="4.5" fill="#3D322C"/><circle cx="114" cy="106" r="4.5" fill="#3D322C"/>
        <path d="M94 122 Q100 130 106 122" fill="none"/>
        <path d="M138 102 C154 88 164 98 152 114" fill="#E39B5A"/>`;
      break;
    case 'pipo_berry':
      art = `
        <path d="M52 126 C48 80 86 58 124 72 C148 82 154 116 144 136 C116 146 72 146 52 126 Z" fill="#8C6B54"/>
        <path d="M116 90 C138 88 156 106 148 132 C132 142 114 138 110 120 Z" fill="#F4DFC1"/>
        <circle cx="132" cy="112" r="4" fill="#3D322C"/>
        <circle cx="150" cy="118" r="4.5" fill="#3D322C"/>
        <circle cx="78" cy="76" r="10" fill="#E07A5F"/>
        <path d="M78 66 C82 58 90 60 86 68" fill="#81B29A"/>`;
      break;
    case 'lulu_brush':
      art = `
        <path d="M68 78 C64 56 84 56 92 70 C98 66 102 66 108 70 C116 56 136 56 132 78 C144 106 140 142 100 148 C60 142 56 106 68 78 Z" fill="#B8A1D9"/>
        <circle cx="86" cy="96" r="12" fill="#FFFDF7"/><circle cx="114" cy="96" r="12" fill="#FFFDF7"/>
        <circle cx="88" cy="96" r="4" fill="#3D322C"/><circle cx="112" cy="96" r="4" fill="#3D322C"/>
        <path d="M96 104 L104 104 L100 114 Z" fill="#F2CC8F"/>
        <path d="M132 124 L156 94" fill="none" stroke-width="5"/><circle cx="158" cy="90" r="7" fill="#E07A5F"/>`;
      break;
    case 'toto_shell':
      art = `
        <path d="M56 124 C56 76 92 60 116 66 C140 72 150 96 146 124 C122 134 78 134 56 124 Z" fill="#81B29A"/>
        <path d="M84 108 C82 86 102 78 116 84 C128 90 128 110 112 116 Z" fill="#F2CC8F"/>
        <path d="M142 106 C158 96 168 112 158 126 C150 132 138 126 142 106 Z" fill="#A9CFAF"/>
        <circle cx="154" cy="112" r="3.5" fill="#3D322C"/>`;
      break;
    case 'bobo_sleep':
      art = `
        <path d="M62 126 C56 108 74 96 92 102 C104 88 130 92 136 108 C154 110 156 132 138 140 C112 146 72 146 62 126 Z" fill="#FFFDF7"/>
        <path d="M80 100 C80 72 122 72 122 100 C122 118 80 118 80 100 Z" fill="#E39B5A"/>
        <path d="M88 94 Q92 98 96 94 M106 94 Q110 98 114 94" fill="none"/>
        <path d="M80 78 C92 56 116 56 128 74 Z" fill="#B8A1D9"/>
        <circle cx="132" cy="74" r="6" fill="#F2CC8F"/>`;
      break;
    case 'friend_hug':
      art = `
        <path d="M100 76 C84 52 50 64 58 92 C66 118 100 144 100 144 C100 144 134 118 142 92 C150 64 116 52 100 76 Z" fill="#E89A84"/>
        <circle cx="84" cy="98" r="14" fill="#E39B5A"/>
        <circle cx="116" cy="98" r="14" fill="#81B29A"/>
        <path d="M80 100 Q84 104 88 100 M112 100 Q116 104 120 100" fill="none"/>`;
      break;
    case 'rainbow_arc':
      art = `
        <path d="M50 132 C56 72 144 72 150 132" fill="none" stroke="#E07A5F" stroke-width="11"/>
        <path d="M60 132 C66 84 134 84 140 132" fill="none" stroke="#F2CC8F" stroke-width="10"/>
        <path d="M70 132 C76 96 124 96 130 132" fill="none" stroke="#81B29A" stroke-width="9"/>
        <path d="M80 132 C84 108 116 108 120 132" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <path d="M44 134 C44 120 64 118 72 128 C78 138 48 144 44 134 Z M128 128 C136 118 156 120 156 134 C152 144 122 138 128 128 Z" fill="#FFFDF7"/>`;
      break;
    case 'smiling_sun':
      art = `
        <g stroke="#E07A5F" stroke-width="5"><path d="M100 44 L100 58 M100 142 L100 156 M44 100 L58 100 M142 100 L156 100 M62 62 L72 72 M128 128 L138 138 M138 62 L128 72 M72 128 L62 138"/></g>
        <circle cx="100" cy="100" r="36" fill="#F2CC8F"/>
        <circle cx="88" cy="96" r="3.8" fill="#3D322C"/><circle cx="112" cy="96" r="3.8" fill="#3D322C"/>
        <path d="M88 110 Q100 120 112 110" fill="none"/>`;
      break;
    case 'crescent_moon':
      art = `
        <path d="M114 54 C74 58 54 96 68 128 C82 152 122 156 144 136 C114 140 94 120 96 92 C98 74 104 62 114 54 Z" fill="#F2CC8F"/>
        <path d="M128 74 Q132 62 136 74 Q148 78 136 82 Q132 94 128 82 Q116 78 128 74 Z" fill="#B8A1D9"/>`;
      break;
    case 'blue_butterfly':
      art = `
        <path d="M96 94 C70 54 44 64 52 98 C56 114 82 116 96 108 Z M104 94 C130 54 156 64 148 98 C144 114 118 116 104 108 Z" fill="#6BA3BE"/>
        <path d="M96 110 C70 112 58 132 70 144 C82 152 96 138 98 118 Z M104 110 C130 112 142 132 130 144 C118 152 104 138 102 118 Z" fill="#F2CC8F"/>
        <path d="M96 78 C100 76 104 78 104 128 C102 138 98 138 96 128 Z" fill="#3D322C"/>`;
      break;
    case 'clover_leaf':
      art = `
        <path d="M100 100 C82 70 118 70 100 100 C130 82 130 118 100 100 C118 130 82 130 100 100 C70 118 70 82 100 100 Z" fill="#81B29A"/>
        <path d="M100 102 C100 124 94 142 84 152" fill="none" stroke-width="5"/>`;
      break;
    case 'acorn_sprout':
      art = `
        <path d="M70 96 C74 134 90 150 100 154 C110 150 126 134 130 96 Z" fill="#E39B5A"/>
        <path d="M62 98 C66 72 134 72 138 98 C118 106 82 106 62 98 Z" fill="#8C6B54"/>
        <path d="M100 76 C98 62 112 50 126 56 C122 70 110 78 100 76 Z" fill="#81B29A"/>`;
      break;
    case 'red_firetruck':
      art = `
        <path d="M48 124 L48 92 C48 80 62 76 80 76 L128 76 C142 76 150 86 152 104 L152 124 Z" fill="#E07A5F"/>
        <rect x="114" y="86" width="26" height="18" rx="4" fill="#FFFDF7"/>
        <path d="M56 76 L112 64 L114 72 L58 84 Z" fill="#F2CC8F"/>
        <circle cx="72" cy="128" r="14" fill="#3D322C"/><circle cx="72" cy="128" r="6" fill="#F2CC8F"/>
        <circle cx="132" cy="128" r="14" fill="#3D322C"/><circle cx="132" cy="128" r="6" fill="#F2CC8F"/>`;
      break;
    case 'star_rocket':
      art = `
        <path d="M84 128 C82 144 92 154 100 160 C108 154 118 144 116 128 Z" fill="#F2CC8F"/>
        <path d="M80 108 L62 128 L78 130 Z M120 108 L138 128 L122 130 Z" fill="#E07A5F"/>
        <path d="M80 82 C86 58 94 48 100 42 C106 48 114 58 120 82 C126 102 124 122 118 132 L82 132 C76 122 74 102 80 82 Z" fill="#6BA3BE"/>
        <circle cx="100" cy="96" r="12" fill="#FFFDF7"/>`;
      break;
    case 'paper_boat':
      art = `
        <path d="M52 114 L148 114 L132 142 L68 142 Z" fill="#FFFDF7"/>
        <path d="M100 58 L72 114 L128 114 Z" fill="#6BA3BE"/>
        <path d="M50 144 C76 138 124 150 150 144" fill="none" stroke="#6BA3BE" stroke-width="5"/>`;
      break;
    case 'hot_balloon':
      art = `
        <path d="M68 92 C68 54 132 54 132 92 C132 114 118 124 112 130 L88 130 C82 124 68 114 68 92 Z" fill="#E07A5F"/>
        <path d="M86 58 C92 84 92 110 92 130 M114 58 C108 84 108 110 108 130" fill="none" stroke="#F2CC8F" stroke-width="5"/>
        <rect x="88" y="138" width="24" height="16" rx="4" fill="#F2CC8F"/>`;
      break;
    case 'lighthouse_glow':
      art = `
        <path d="M80 148 L88 76 L112 76 L120 148 Z" fill="#FFFDF7"/>
        <path d="M84 118 L116 118 L114 98 L86 98 Z" fill="#E07A5F"/>
        <path d="M84 76 L100 52 L116 76 Z" fill="#E07A5F"/>
        <circle cx="100" cy="70" r="8" fill="#F2CC8F"/>`;
      break;
    case 'camping_tent':
      art = `
        <path d="M50 142 L100 62 L150 142 Z" fill="#81B29A"/>
        <path d="M86 142 L100 100 L114 142 Z" fill="#F2CC8F"/>
        <path d="M132 62 Q135 52 138 62 Q148 65 138 68 Q135 78 132 68 Q122 65 132 62 Z" fill="#F2CC8F"/>`;
      break;
    case 'warm_heart':
      art = `
        <path d="M100 76 C84 52 50 64 58 94 C66 122 100 148 100 148 C100 148 134 122 142 94 C150 64 116 52 100 76 Z" fill="#E07A5F"/>
        <path d="M76 86 C72 94 74 102 80 108" fill="none" stroke="#FFFDF7" stroke-width="5"/>`;
      break;
    case 'golden_star':
      art = `
        <path d="M100 46 L115 82 L154 86 L124 112 L133 150 L100 130 L67 150 L76 112 L46 86 L85 82 Z" fill="#F2CC8F"/>
        <circle cx="92" cy="98" r="3.5" fill="#3D322C"/><circle cx="108" cy="98" r="3.5" fill="#3D322C"/>
        <path d="M94 108 Q100 114 106 108" fill="none"/>`;
      break;
    case 'kindness_apple':
      art = `
        <path d="M100 78 C72 68 56 96 66 126 C74 146 92 148 100 142 C108 148 126 146 134 126 C144 96 128 68 100 78 Z" fill="#E07A5F"/>
        <path d="M100 76 C100 62 104 54 110 50" fill="none" stroke-width="4.5"/>
        <path d="M104 66 C116 52 132 58 126 70 C118 74 108 72 104 66 Z" fill="#81B29A"/>`;
      break;
    case 'magic_lantern':
      art = `
        <path d="M88 64 C94 52 106 52 112 64" fill="none" stroke-width="4"/>
        <path d="M74 72 C88 64 112 64 126 72 L132 134 C114 146 86 146 68 134 Z" fill="#F2CC8F"/>
        <path d="M100 88 C110 100 110 116 100 124 C90 116 90 100 100 88 Z" fill="#FFFDF7"/>`;
      break;
    case 'music_note':
      art = `
        <path d="M84 126 L84 68 L134 58 L134 114" fill="none" stroke-width="6"/>
        <path d="M84 78 L134 68" fill="none" stroke-width="6"/>
        <circle cx="72" cy="130" r="14" fill="#B8A1D9"/>
        <circle cx="122" cy="118" r="14" fill="#6BA3BE"/>`;
      break;
    case 'story_crown':
    default:
      art = `
        <path d="M56 134 L50 78 L78 102 L100 66 L122 102 L150 78 L144 134 C116 142 84 142 56 134 Z" fill="#F2CC8F"/>
        <circle cx="100" cy="112" r="7" fill="#E07A5F"/>
        <circle cx="74" cy="116" r="5" fill="#6BA3BE"/>
        <circle cx="126" cy="116" r="5" fill="#81B29A"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Çıkartma: ${meta.trName}" data-sticker-id="${meta.id}" data-category="${meta.category}">
    <defs>${paperFilter(u)}</defs>
    <!-- Die-cut cream sticker backing -->
    <g filter="url(#${u}_paper)">
      <path d="M100 14 C152 14 186 48 186 100 C186 152 152 186 100 186 C48 186 14 152 14 100 C14 48 48 14 100 14 Z" fill="#FFFDF7" stroke="#EADBC7" stroke-width="4"/>
      <path d="M100 24 C146 24 176 54 176 100 C176 146 146 176 100 176 C54 176 24 146 24 100 C24 54 54 24 100 24 Z" fill="${cat.accent}" fill-opacity="0.14" stroke="${cat.accent}" stroke-width="2" stroke-dasharray="6 5"/>
      <g stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        ${art}
      </g>
    </g>
  </svg>`;
}

/**
 * Umi'nin Çıkartma Albümü açık sayfa panosu (1200×800 SVG).
 * @param {{ uid?: string }} [options]
 */
function renderStickerBoardSvg({ uid = 'sboard' } = {}) {
  const u = `${uid}_album`;
  const slots = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const idx = row * 6 + col;
      const isRight = col >= 3;
      const x = isRight ? 660 + (col - 3) * 165 : 135 + col * 165;
      const y = 165 + row * 160;
      const st = STICKER_ALBUM_24[idx];
      slots.push(
        `<g data-sticker-slot="${st.id}" transform="translate(${x}, ${y})">
          <circle cx="0" cy="0" r="56" fill="#FFFDF7" fill-opacity="0.7" stroke="#D8C5AE" stroke-width="2.6" stroke-dasharray="7 6"/>
        </g>`,
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Umi Çıkartma Albümü Panosu" data-sticker-board="true">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <!-- Warm wooden table mat -->
      <rect width="1200" height="800" rx="34" fill="#F3E6D3" stroke="none"/>
      <!-- Open storybook hardcover -->
      <rect x="28" y="34" width="1144" height="732" rx="28" fill="#E07A5F"/>
      <!-- Left & right cream pages -->
      <path d="M48 54 C240 44 450 48 600 68 L600 744 C450 726 240 724 48 736 Z" fill="#FFFDF7"/>
      <path d="M1152 54 C960 44 750 48 600 68 L600 744 C750 726 960 724 1152 736 Z" fill="#FFFDF7"/>
      <!-- Soft center spine shadow -->
      <path d="M600 68 L600 744" fill="none" stroke="#CBB59B" stroke-width="4"/>
      <!-- Corner decorative motifs -->
      <path d="M88 94 Q92 80 96 94 Q110 98 96 102 Q92 116 88 102 Q74 98 88 94 Z" fill="#F2CC8F" stroke-width="2.4"/>
      <path d="M1112 94 Q1116 80 1120 94 Q1134 98 1120 102 Q1116 116 1112 102 Q1098 98 1112 94 Z" fill="#81B29A" stroke-width="2.4"/>
      ${slots.join('\n      ')}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_STICKERS_PACK11 = {
    STICKER_CATEGORIES,
    STICKER_ALBUM_24,
    renderStickerSvg,
    renderStickerBoardSvg,
  };
}

})();
// ---- 12-acilis-yas-secimi-ve-vitrin (onboarding-and-store.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 12: İlk Açılış (Onboarding), Yaş Seçimi & Mağaza Vitrin Seti
 * Dosya: src/assets-pack/studio-drops/12-acilis-yas-secimi-ve-vitrin/onboarding-and-store.js
 *
 * Sanat İncili %100 uyumlu:
 * - Uygulama İkonu (1024×1024 SVG, Android Adaptive Icon güvenli bölge uyumlu)
 * - Açılış (Splash) Karşılama Sahnesi (1080×1920 dikey, üst logo ve alt CTA güvenli alanları boş)
 * - 2 Yaş Profili Seçim Kartı İllüstrasyonu (480×360: 3–4 Yaş Minik Kâşifler & 5–7 Yaş Masal Kâşifleri)
 * - 1 Ebeveyn Kapısı (Parent Gate) Sakin Kart Çerçevesi (640×420, orta güvenli alan `data-slot="parent-gate-safe"`)
 */

const ONBOARDING_ASSETS_5 = Object.freeze([
  { id: 'app_icon_1024', fileName: 'svg/app-icon-1024.svg', trName: 'Uygulama İkonu (1024×1024)', enName: 'App Store & Android Icon', aspectRatio: '1:1', ageMode: 'all' },
  { id: 'splash_welcome', fileName: 'svg/splash-welcome-scene.svg', trName: 'Açılış (Splash) Sahnesi', enName: 'Welcome Splash Scene', aspectRatio: '9:16', ageMode: 'all' },
  { id: 'age_card_3_4', fileName: 'svg/age-card-3-4.svg', trName: '3–4 Yaş Profil İllüstrasyonu', enName: 'Age 3-4 Explorer Card', aspectRatio: '4:3', ageMode: '3-4' },
  { id: 'age_card_5_7', fileName: 'svg/age-card-5-7.svg', trName: '5–7 Yaş Profil İllüstrasyonu', enName: 'Age 5-7 Storyteller Card', aspectRatio: '4:3', ageMode: '5-7' },
  { id: 'parent_gate_frame', fileName: 'svg/parent-gate-frame.svg', trName: 'Ebeveyn Kapısı Çerçevesi', enName: 'Parent Gate Frame', aspectRatio: '32:21', ageMode: 'all' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 1024×1024 Android Adaptive Icon / Google Play uyumlu Umi Uygulama İkonu SVG.
 * @param {{ uid?: string }} [options]
 */
function renderAppIcon1024Svg({ uid = 'icon1024' } = {}) {
  const u = `${uid}_app`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="Boya Duy Söyle Uygulama İkonu">
    <defs>
      ${paperFilter(u)}
      <radialGradient id="${u}_bg" cx="50%" cy="42%" r="62%">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="68%" stop-color="#F8E7CA"/>
        <stop offset="100%" stop-color="#F2CC8F"/>
      </radialGradient>
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E8A464"/>
        <stop offset="100%" stop-color="#CC7D40"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">
      <!-- Full bleed warm storybook background (safe for squircle & circle masking) -->
      <rect width="1024" height="1024" rx="220" fill="url(#${u}_bg)" stroke="none"/>
      <!-- Soft pastel rainbow arc behind Umi -->
      <path d="M220 690 C250 320 774 320 804 690" fill="none" stroke="#E07A5F" stroke-width="46" opacity="0.82"/>
      <path d="M276 690 C306 392 718 392 748 690" fill="none" stroke="#81B29A" stroke-width="42" opacity="0.82"/>
      <path d="M330 690 C358 462 666 462 694 690" fill="none" stroke="#6BA3BE" stroke-width="38" opacity="0.82"/>
      <!-- Umi ears -->
      <path d="M396 364 C338 206 410 156 468 296 Z" fill="url(#${u}_fur)"/>
      <path d="M408 344 C374 244 414 214 448 300 Z" fill="#FFF4E0" stroke-width="10"/>
      <path d="M628 364 C686 206 614 156 556 296 Z" fill="url(#${u}_fur)"/>
      <path d="M616 344 C650 244 610 214 576 300 Z" fill="#FFF4E0" stroke-width="10"/>
      <!-- Umi cheerful painter beret -->
      <path d="M398 308 C422 216 612 212 634 306 C570 330 456 330 398 308 Z" fill="#E07A5F"/>
      <path d="M512 238 C516 206 534 198 542 218" fill="none"/>
      <!-- Umi warm face & shoulders -->
      <path d="M352 742 C356 618 416 556 512 556 C608 556 668 618 672 742 C586 780 438 780 352 742 Z" fill="url(#${u}_fur)"/>
      <path d="M424 748 C430 648 468 610 512 610 C556 610 594 648 600 748 C546 768 478 768 424 748 Z" fill="#FFF4E0" stroke-width="12"/>
      <path d="M356 466 C356 332 668 332 668 466 C668 584 596 626 512 626 C428 626 356 584 356 466 Z" fill="url(#${u}_fur)"/>
      <!-- Muzzle -->
      <path d="M438 518 C456 474 568 474 586 518 C590 572 550 598 512 598 C474 598 434 572 438 518 Z" fill="#FFF4E0" stroke-width="10"/>
      <!-- Expressive chestnut eyes with dual highlights -->
      <circle cx="446" cy="456" r="26" fill="#4A3528" stroke="none"/>
      <circle cx="437" cy="446" r="9" fill="#FFFDF7" stroke="none"/>
      <circle cx="454" cy="466" r="4.5" fill="#FFFDF7" stroke="none"/>
      <circle cx="578" cy="456" r="26" fill="#4A3528" stroke="none"/>
      <circle cx="569" cy="446" r="9" fill="#FFFDF7" stroke="none"/>
      <circle cx="586" cy="466" r="4.5" fill="#FFFDF7" stroke="none"/>
      <!-- Blush, nose & warm smile -->
      <ellipse cx="408" cy="508" rx="28" ry="16" fill="#EE9A82" opacity="0.45" stroke="none"/>
      <ellipse cx="616" cy="508" rx="28" ry="16" fill="#EE9A82" opacity="0.45" stroke="none"/>
      <path d="M492 508 C502 496 522 496 532 508 C524 524 500 524 492 508 Z" fill="#3D322C" stroke="none"/>
      <path d="M472 544 Q512 580 552 544" fill="none" stroke-width="14"/>
      <!-- Coral paintbrush held happily -->
      <path d="M686 688 L774 554 L806 576 L718 710 Z" fill="#F2CC8F" stroke-width="14"/>
      <path d="M774 554 C794 506 846 498 852 536 C842 562 820 576 806 576 Z" fill="#E07A5F" stroke-width="14"/>
      <!-- Sparkle stars -->
      <path d="M238 290 Q250 246 262 290 Q306 302 262 314 Q250 358 238 314 Q194 302 238 290 Z" fill="#FFFDF7" stroke-width="12"/>
      <path d="M776 266 Q784 236 792 266 Q822 274 792 282 Q784 312 776 282 Q746 274 776 266 Z" fill="#B8A1D9" stroke-width="12"/>
    </g>
  </svg>`;
}

/**
 * 1080×1920 (9:16) Açılış / Splash Karşılama Sahnesi SVG.
 * Üst alan (`logo-safe-top`) ve alt alan (`cta-safe-bottom`) metin/buton için ferah bırakılmıştır.
 * @param {{ uid?: string }} [options]
 */
function renderSplashSceneSvg({ uid = 'splash' } = {}) {
  const u = `${uid}_wel`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" role="img" aria-label="Boya Duy Söyle Açılış Sahnesi">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#84BCD4"/>
        <stop offset="48%" stop-color="#CDE8F0"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <radialGradient id="${u}_sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF6CE"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <rect width="1080" height="1920" fill="url(#${u}_sky)" stroke="none"/>
      <!-- Warm sun glow -->
      <circle cx="848" cy="312" r="220" fill="url(#${u}_sun)" stroke="none"/>
      <circle cx="848" cy="312" r="78" fill="#F2CC8F"/>
      <!-- Soft drifting clouds -->
      <path d="M120 356 C108 308 156 280 206 292 C236 254 312 258 336 298 C384 294 412 336 392 372 C372 396 154 398 120 356 Z" fill="#FFFDF7"/>
      <path d="M620 500 C610 462 652 440 694 450 C718 420 778 424 798 456 C836 452 858 486 842 514 C826 534 648 536 620 500 Z" fill="#FFFDF7"/>
      <!-- Safe top logo zone marker (invisible) -->
      <g data-slot="logo-safe-top" data-bounds="140,180,800,360"></g>
      <!-- Rainbow bridge arc across midground -->
      <path d="M60 1120 C200 760 880 760 1020 1120" fill="none" stroke="#E07A5F" stroke-width="28" opacity="0.72"/>
      <path d="M98 1134 C228 812 852 812 982 1134" fill="none" stroke="#F2CC8F" stroke-width="24" opacity="0.78"/>
      <path d="M134 1148 C254 862 826 862 946 1148" fill="none" stroke="#81B29A" stroke-width="22" opacity="0.78"/>
      <!-- Distant storybook town cottages on the rolling hills -->
      <path d="M-20 1240 C260 1060 580 1090 1100 1210 L1100 1920 L-20 1920 Z" fill="#A5CEB0"/>
      <g>
        <path d="M170 1140 L238 1076 L306 1140 Z" fill="#E07A5F"/>
        <rect x="188" y="1140" width="100" height="86" rx="10" fill="#FFFDF7"/>
        <rect x="224" y="1174" width="28" height="52" rx="12" fill="#81B29A"/>
        <path d="M770 1126 L844 1058 L918 1126 Z" fill="#B8A1D9"/>
        <rect x="788" y="1126" width="112" height="92" rx="10" fill="#FFFDF7"/>
        <circle cx="844" cy="1166" r="18" fill="#F2CC8F"/>
      </g>
      <!-- Foreground lush hill & cream path -->
      <path d="M-20 1380 C300 1250 740 1270 1100 1390 L1100 1920 L-20 1920 Z" fill="#81B29A"/>
      <path d="M340 1920 C400 1660 460 1520 540 1340 C580 1340 620 1346 650 1360 C620 1540 680 1720 760 1920 Z" fill="#F7E8D0"/>
      <!-- Safe bottom CTA zone marker -->
      <g data-slot="cta-safe-bottom" data-bounds="140,1520,800,280"></g>
      <!-- Center mascot anchor for animated Umi (Paket 01) -->
      <g data-slot="bobo-welcome-slot" data-anchor="540,1290">
        <ellipse cx="540" cy="1340" rx="110" ry="22" fill="#3D322C" opacity="0.14" stroke="none"/>
      </g>
    </g>
  </svg>`;
}

/**
 * 2 Yaş Profili Seçim Kartı İllüstrasyonu (480×360 SVG): '3-4' veya '5-7'.
 * @param {'3-4' | '5-7'} ageMode
 * @param {{ uid?: string }} [options]
 */
function renderAgeProfileCardSvg(ageMode = '3-4', { uid = 'agec' } = {}) {
  const isMini = ageMode === '3-4';
  const u = `${uid}_${isMini ? '34' : '57'}`;

  const content = isMini
    ? `
      <!-- Soft pastel meadow backdrop -->
      <rect x="12" y="12" width="456" height="336" rx="30" fill="#FFF8E8"/>
      <path d="M12 264 C140 228 340 232 468 264 L468 318 C468 336 452 348 436 348 L44 348 C26 348 12 336 12 318 Z" fill="#B5D8BE" stroke="none"/>
      <!-- 3 big friendly tactile paint blobs (3-4 age metaphor) -->
      <path d="M88 188 C66 154 114 134 134 166 C148 192 110 218 88 188 Z" fill="#E07A5F"/>
      <path d="M356 172 C338 140 384 124 402 154 C414 180 376 202 356 172 Z" fill="#6BA3BE"/>
      <path d="M342 264 C324 236 368 222 384 248 C394 270 360 288 342 264 Z" fill="#F2CC8F"/>
      <!-- Cozy smiling Umi portrait -->
      <path d="M206 124 C188 74 212 62 228 104 M274 124 C292 74 268 62 252 104" fill="#E39B5A"/>
      <path d="M188 184 C188 118 292 118 292 184 C292 238 264 256 240 256 C216 256 188 238 188 184 Z" fill="#E39B5A"/>
      <path d="M214 198 C222 180 258 180 266 198 C266 222 214 222 214 198 Z" fill="#FFF4E0"/>
      <circle cx="220" cy="176" r="6" fill="#3D322C"/><circle cx="260" cy="176" r="6" fill="#3D322C"/>
      <path d="M230 206 Q240 216 250 206" fill="none"/>
      <!-- Giant happy daisy flower -->
      <path d="M126 284 L126 242" fill="none" stroke="#81B29A" stroke-width="6"/>
      <path d="M126 232 C108 202 144 202 126 232 C156 214 156 250 126 232 C144 262 108 262 126 232 C96 250 96 214 126 232 Z" fill="#FFFDF7"/>
      <circle cx="126" cy="232" r="10" fill="#F2CC8F"/>`
    : `
      <!-- Soft twilight-sky & storybook adventure backdrop -->
      <rect x="12" y="12" width="456" height="336" rx="30" fill="#EFF6FA"/>
      <path d="M12 264 C140 232 340 226 468 264 L468 318 C468 336 452 348 436 348 L44 348 C26 348 12 336 12 318 Z" fill="#9CC4D8" stroke="none"/>
      <!-- Open storybook & shooting star -->
      <path d="M62 246 C86 238 112 242 120 252 C128 242 154 238 178 246 L178 296 C154 288 128 292 120 302 C112 292 86 288 62 296 Z" fill="#FFFDF7"/>
      <path d="M120 252 L120 302" fill="none"/>
      <!-- Mini star rocket -->
      <path d="M364 114 C374 88 386 78 394 72 C402 78 414 88 424 114 C428 134 426 154 420 164 L368 164 C362 154 360 134 364 114 Z" fill="#E07A5F"/>
      <circle cx="394" cy="128" r="10" fill="#FFFDF7"/>
      <path d="M380 164 C378 180 388 188 394 194 C400 188 410 180 408 164 Z" fill="#F2CC8F"/>
      <!-- Explorer Umi with scarf & magnifying glass -->
      <path d="M206 120 C188 70 212 58 228 100 M274 120 C292 70 268 58 252 100" fill="#E39B5A"/>
      <path d="M188 180 C188 114 292 114 292 180 C292 234 264 252 240 252 C216 252 188 234 188 180 Z" fill="#E39B5A"/>
      <path d="M214 194 C222 176 258 176 266 194 C266 218 214 218 214 194 Z" fill="#FFF4E0"/>
      <circle cx="220" cy="172" r="6" fill="#3D322C"/><circle cx="260" cy="172" r="6" fill="#3D322C"/>
      <path d="M230 202 Q240 212 250 202" fill="none"/>
      <path d="M202 244 C228 258 252 258 278 244 C278 262 262 272 240 272 C218 272 202 262 202 244 Z" fill="#81B29A"/>
      <!-- Magnifying glass & sparkle -->
      <circle cx="332" cy="242" r="24" fill="#FFFDF7" fill-opacity="0.8"/>
      <path d="M350 260 L374 284" fill="none" stroke-width="7"/>
      <path d="M98 118 Q104 96 110 118 Q132 124 110 130 Q104 152 98 130 Q76 124 98 118 Z" fill="#F2CC8F"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" role="img" aria-label="${isMini ? '3-4 Yaş Profil Kartı' : '5-7 Yaş Profil Kartı'}" data-age-mode="${ageMode}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      ${content}
    </g>
  </svg>`;
}

/**
 * 640×420 Ebeveyn Kapısı (Parent Gate) sakin kart çerçevesi SVG.
 * @param {{ uid?: string }} [options]
 */
function renderParentGateFrameSvg({ uid = 'pgate' } = {}) {
  const u = `${uid}_frame`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" role="img" aria-label="Ebeveyn Kapısı Çerçevesi">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <rect x="14" y="14" width="612" height="392" rx="32" fill="#FFFDF7"/>
      <rect x="28" y="28" width="584" height="364" rx="24" fill="#81B29A" fill-opacity="0.14" stroke="#81B29A" stroke-width="2.6" stroke-dasharray="9 7"/>
      <!-- Clean central confirmation safe zone -->
      <rect data-slot="parent-gate-safe" x="116" y="72" width="408" height="276" rx="22" fill="#FFFDF7" stroke="#EADBC7" stroke-width="2.4"/>
      <!-- Friendly storybook brass key motif (top-left) -->
      <circle cx="68" cy="76" r="18" fill="#F2CC8F"/>
      <circle cx="68" cy="76" r="7" fill="#FFFDF7"/>
      <path d="M84 82 L106 104 M98 96 L108 88 M92 102 L100 94" fill="none" stroke-width="4"/>
      <!-- Sage olive leaves motif (bottom-right) -->
      <path d="M542 356 C540 326 572 314 594 330 C586 356 562 368 542 356 Z" fill="#81B29A"/>
      <path d="M554 352 C566 342 578 336 588 332" fill="none" stroke-width="2.4"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_ONBOARDING_PACK12 = {
    ONBOARDING_ASSETS_5,
    renderAppIcon1024Svg,
    renderSplashSceneSvg,
    renderAgeProfileCardSvg,
    renderParentGateFrameSvg,
  };
}

})();
// ---- 13-bobo-meslekler-dunyasi (profession-workshops-4.js, professions-costumes-8.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 13: 4 Etkileşimli Meslek Atölyesi Sahnesi (16:9)
 * Dosya: src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/profession-workshops-4.js
 *
 * 1280×720 resimli kitap atölye sahneleri (`bobo-slot`, `friend-slot` ve dokunulabilir neşeli hotspot'lar).
 */

const WORKSHOPS_4 = Object.freeze([
  {
    id: 'cozy_clinic',
    trName: 'Sevimli Hayvan Kliniği',
    enName: 'Cozy Animal Clinic',
    hotspots: [
      { id: 'bandage_jar', xPct: 22, yPct: 48, wordEn: 'bandage', wordTr: 'yara bandı', funTr: 'Yıldızlı yara bandı pırıldadı!' },
      { id: 'happy_scale', xPct: 78, yPct: 74, wordEn: 'heart', wordTr: 'kalp', funTr: 'Klinik terazisi neşeyle zıpladı!' },
    ],
  },
  {
    id: 'warm_bakery',
    trName: 'Sıcak Masal Fırını',
    enName: 'Warm Storybook Bakery',
    hotspots: [
      { id: 'magic_oven', xPct: 24, yPct: 58, wordEn: 'cake', wordTr: 'pasta', funTr: 'Fırından mis gibi çilek kokusu çıktı!' },
      { id: 'berry_jars', xPct: 80, yPct: 38, wordEn: 'berry', wordTr: 'çilek', funTr: 'Kavanozdaki çilekler kıkırdadı!' },
    ],
  },
  {
    id: 'star_station',
    trName: 'Yıldızlı Uzay İstasyonu',
    enName: 'Starlight Space Station',
    hotspots: [
      { id: 'cheese_moon', xPct: 50, yPct: 32, wordEn: 'moon', wordTr: 'ay', funTr: 'Peynir Ay göz kırptı!' },
      { id: 'control_buttons', xPct: 20, yPct: 72, wordEn: 'rocket', wordTr: 'roket', funTr: 'Bip bop! Yıldız ışıkları dans etti!' },
    ],
  },
  {
    id: 'captain_deck',
    trName: 'Kaptan Köprüsü & Gökkuşağı Denizi',
    enName: 'Captain Deck & Rainbow Sea',
    hotspots: [
      { id: 'ship_wheel', xPct: 26, yPct: 72, wordEn: 'ship', wordTr: 'gemi', funTr: 'Dümen döndü, dalgalar şarkı söyledi!' },
      { id: 'happy_dolphin', xPct: 76, yPct: 48, wordEn: 'dolphin', wordTr: 'yunus', funTr: 'Neşeli yunus gökkuşağına sıçradı!' },
    ],
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 4 adet 16:9 (1280×720) Meslek Atölyesi sahnesinden birini üretir.
 * @param {'cozy_clinic'|'warm_bakery'|'star_station'|'captain_deck'} workshopId
 * @param {{ uid?: string }} [options]
 */
function renderWorkshopSceneSvg(workshopId = 'cozy_clinic', { uid = 'wrk' } = {}) {
  const ws = WORKSHOPS_4.find((w) => w.id === workshopId) || WORKSHOPS_4[0];
  const u = `${uid}_${ws.id}`;
  let scene = '';

  if (ws.id === 'cozy_clinic') {
    scene = `
      <rect width="1280" height="720" fill="#F4F8F6" stroke="none"/>
      <rect x="0" y="510" width="1280" height="210" fill="#E8DAC6" stroke="none"/>
      <path d="M0 510 L1280 510" fill="none"/>
      <!-- Sunny arched window -->
      <path d="M480 420 L480 180 C480 100 800 100 800 180 L800 420 Z" fill="#BFE2EE"/>
      <path d="M480 280 L800 280 M640 120 L640 420" fill="none" stroke-width="5"/>
      <!-- Rainbow shelves with bandage jars -->
      <rect x="110" y="210" width="260" height="24" rx="10" fill="#F2CC8F"/>
      <rect x="144" y="140" width="54" height="70" rx="14" fill="#FFFDF7"/>
      <path d="M171 162 L171 188 M158 175 L184 175" fill="none" stroke="#E07A5F" stroke-width="6"/>
      <rect x="236" y="150" width="58" height="60" rx="14" fill="#E89A84"/>
      <!-- Cozy pastel checkup table -->
      <rect x="850" y="420" width="320" height="44" rx="16" fill="#81B29A"/>
      <rect x="886" y="464" width="24" height="146" rx="8" fill="#B07A56"/>
      <rect x="1110" y="464" width="24" height="146" rx="8" fill="#B07A56"/>
      <path d="M900 420 C900 390 1120 390 1120 420 Z" fill="#FFFDF7"/>`;
  } else if (ws.id === 'warm_bakery') {
    scene = `
      <rect width="1280" height="720" fill="#FFF6E6" stroke="none"/>
      <rect x="0" y="516" width="1280" height="204" fill="#E5CEAF" stroke="none"/>
      <path d="M0 516 L1280 516" fill="none"/>
      <!-- Warm arched storybook oven -->
      <path d="M110 546 L110 296 C110 190 410 190 410 296 L410 546 Z" fill="#E07A5F"/>
      <path d="M176 476 L176 346 C176 286 344 286 344 346 L344 476 Z" fill="#F2CC8F"/>
      <path d="M210 476 C210 426 310 426 310 476 Z" fill="#FFFDF7"/>
      <!-- Pastel bunting flags -->
      <path d="M440 120 C680 184 940 184 1180 110" fill="none" stroke-width="3.6"/>
      <path d="M510 140 L544 190 L578 148 Z" fill="#E07A5F"/>
      <path d="M640 158 L674 208 L708 160 Z" fill="#81B29A"/>
      <path d="M770 160 L804 210 L838 156 Z" fill="#F2CC8F"/>
      <path d="M900 150 L934 200 L968 144 Z" fill="#B8A1D9"/>
      <!-- Bakery wooden island & berry jars -->
      <rect x="860" y="260" width="300" height="22" rx="10" fill="#D4A362"/>
      <circle cx="930" cy="232" r="28" fill="#E07A5F"/>
      <circle cx="1010" cy="232" r="28" fill="#81B29A"/>
      <circle cx="1090" cy="232" r="28" fill="#F2CC8F"/>
      <rect x="840" y="454" width="340" height="166" rx="18" fill="#FFFDF7"/>`;
  } else if (ws.id === 'star_station') {
    scene = `
      <rect width="1280" height="720" fill="#5D517A" stroke="none"/>
      <rect x="0" y="530" width="1280" height="190" fill="#9C87C2" stroke="none"/>
      <path d="M0 530 L1280 530" fill="none"/>
      <!-- Giant panoramic space dome window -->
      <circle cx="640" cy="290" r="228" fill="#3D3659" stroke="#F2CC8F" stroke-width="14"/>
      <!-- Smiling cheese moon & ringed pastel planet -->
      <circle cx="590" cy="226" r="68" fill="#F2CC8F"/>
      <circle cx="566" cy="206" r="14" fill="#E3B46C" stroke="none"/>
      <circle cx="622" cy="242" r="10" fill="#E3B46C" stroke="none"/>
      <circle cx="754" cy="316" r="42" fill="#E07A5F"/>
      <ellipse cx="754" cy="316" rx="78" ry="18" fill="none" stroke="#81B29A" stroke-width="8"/>
      <!-- Control console with playful glowing buttons -->
      <path d="M80 620 L130 468 L370 468 L410 620 Z" fill="#EAE2F5"/>
      <circle cx="182" cy="524" r="20" fill="#E07A5F"/>
      <circle cx="248" cy="524" r="20" fill="#F2CC8F"/>
      <circle cx="314" cy="524" r="20" fill="#81B29A"/>
      <!-- Stars inside dome -->
      <path d="M476 234 Q482 218 488 234 Q504 240 488 246 Q482 262 476 246 Q460 240 476 234 Z" fill="#FFF4C8" stroke="none"/>`;
  } else {
    scene = `
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7EB8D4"/><stop offset="100%" stop-color="#FFF7E6"/>
      </linearGradient>
      <rect width="1280" height="720" fill="url(#${u}_sky)" stroke="none"/>
      <!-- Rainbow over calm ocean -->
      <path d="M420 420 C520 140 1040 140 1160 420" fill="none" stroke="#E07A5F" stroke-width="20" opacity="0.72"/>
      <path d="M452 420 C544 182 1016 182 1128 420" fill="none" stroke="#F2CC8F" stroke-width="18" opacity="0.78"/>
      <path d="M484 420 C568 222 992 222 1096 420" fill="none" stroke="#81B29A" stroke-width="16" opacity="0.78"/>
      <!-- Rolling sea waves -->
      <path d="M0 400 C180 374 360 428 560 400 C760 374 980 428 1280 392 L1280 720 L0 720 Z" fill="#6BA3BE"/>
      <!-- Friendly jumping dolphin -->
      <path d="M900 398 C918 320 1010 318 1036 392 C1000 380 946 382 900 398 Z" fill="#9BC9DE"/>
      <circle cx="998" cy="356" r="4.5" fill="#3D322C"/>
      <!-- Warm wooden ship deck & captain wheel -->
      <path d="M0 510 C320 472 960 472 1280 510 L1280 720 L0 720 Z" fill="#D9A874"/>
      <circle cx="320" cy="520" r="88" fill="none" stroke="#8C5B3C" stroke-width="14"/>
      <circle cx="320" cy="520" r="24" fill="#F2CC8F"/>
      <path d="M320 412 L320 628 M212 520 L428 520 M244 444 L396 596 M396 444 L244 596" fill="none" stroke="#8C5B3C" stroke-width="8"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Meslek Atölyesi: ${ws.trName}" data-workshop-id="${ws.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      ${scene}
      <!-- Umi & Friend live stage slots -->
      <g data-slot="bobo-slot" data-anchor="480,580"><ellipse cx="480" cy="602" rx="92" ry="16" fill="#3D322C" opacity="0.12" stroke="none"/></g>
      <g data-slot="friend-slot" data-anchor="780,580"><ellipse cx="780" cy="602" rx="78" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/></g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORKSHOPS_PACK13 = {
    WORKSHOPS_4,
    renderWorkshopSceneSvg,
  };
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 13: Umi'nin Meslekler Dünyası (8 Meslek + 8 Alet)
 * Dosya: src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/professions-costumes-8.js
 *
 * Sanat İncili %100 uyumlu:
 * - Cinsiyet kalıplarından uzak, sıcak ve eğlenceli 8 tam meslek Umi SVG'si (400×400)
 * - Her SVG'de Paket 14 Canlı Hareket Motoruyla uyumlu `data-rig` grupları (`head`, `ear-l`, `ear-r`, `eyes`, `tail`, `arm-l`, `arm-r`, `tool`, `body`)
 * - 8 bağımsız meslek aleti / rozeti (200×200 SVG)
 */

const PROFESSIONS_8 = Object.freeze([
  {
    id: 'vet_doctor',
    trName: 'Veteriner Umi',
    enName: 'Doctor Umi',
    toolTr: 'Sihirli Stetoskop',
    toolEn: 'Magic Stethoscope',
    workshopId: 'cozy_clinic',
    phraseTr: 'Tık tık! Kalbin çok güzel atıyor!',
    phraseEn: 'Lub-dub! Your heart is happy!',
    accent: '#6BA3BE',
  },
  {
    id: 'chef_baker',
    trName: 'Pastacı Umi',
    enName: 'Chef Umi',
    toolTr: 'Çırpıcı ve Çilekli Kek',
    toolEn: 'Whisk & Berry Cake',
    workshopId: 'warm_bakery',
    phraseTr: 'Karıştır, karıştır! Kekimiz kabarıyor!',
    phraseEn: 'Mix, mix! The cake is rising!',
    accent: '#E07A5F',
  },
  {
    id: 'firefighter',
    trName: 'İtfaiyeci Umi',
    enName: 'Firefighter Umi',
    toolTr: 'Gökkuşağı Su Hortumu',
    toolEn: 'Rainbow Water Hose',
    workshopId: 'captain_deck',
    phraseTr: 'Fışşş! Gökkuşağı köpükleriyle yardıma geldim!',
    phraseEn: 'Whoosh! Rainbow bubbles to the rescue!',
    accent: '#E07A5F',
  },
  {
    id: 'astronaut',
    trName: 'Astronot Umi',
    enName: 'Astronaut Umi',
    toolTr: 'Yıldız Roket Çantası',
    toolEn: 'Star Rocket Pack',
    workshopId: 'star_station',
    phraseTr: '3, 2, 1… Yıldızların arasında süzülüyoruz!',
    phraseEn: '3, 2, 1… Floating among the stars!',
    accent: '#B8A1D9',
  },
  {
    id: 'gardener',
    trName: 'Bahçıvan Umi',
    enName: 'Gardener Umi',
    toolTr: 'Filizli Bahçe Küreği',
    toolEn: 'Sprout Trowel',
    workshopId: 'warm_bakery',
    phraseTr: 'Minik tohum, şarkı söyleyince kocaman açar!',
    phraseEn: 'Little seed, grow tall and bright!',
    accent: '#81B29A',
  },
  {
    id: 'captain',
    trName: 'Kaptan Umi',
    enName: 'Captain Umi',
    toolTr: 'Kâşif Dürbünü',
    toolEn: 'Explorer Spyglass',
    workshopId: 'captain_deck',
    phraseTr: 'Dürbünden bak! İleride neşeli yunuslar var!',
    phraseEn: 'Look ahead! Friendly dolphins are jumping!',
    accent: '#6BA3BE',
  },
  {
    id: 'musician',
    trName: 'Orkestra Şefi Umi',
    enName: 'Conductor Umi',
    toolTr: 'Sihirli Müzik Bageti',
    toolEn: 'Magic Baton',
    workshopId: 'cozy_clinic',
    phraseTr: 'Bir, iki, üç! Orman orkestrası başlasın!',
    phraseEn: 'One, two, three! Let the music play!',
    accent: '#F2CC8F',
  },
  {
    id: 'architect',
    trName: 'Mimar & Mucit Umi',
    enName: 'Inventor Umi',
    toolTr: 'Plan Rulosu & Bloklar',
    toolEn: 'Blueprints & Blocks',
    workshopId: 'star_station',
    phraseTr: 'Ölçelim, çizelim, en sağlam kuleyi kuralım!',
    phraseEn: 'Measure and build a tall, happy tower!',
    accent: '#F2CC8F',
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * Seçili mesleğe göre giyinmiş, tam rig'li (harekete hazır) Umi SVG üretir (400×400).
 * @param {'vet_doctor'|'chef_baker'|'firefighter'|'astronaut'|'gardener'|'captain'|'musician'|'architect'} professionId
 * @param {{ uid?: string, animated?: boolean }} [options]
 */
function renderProfessionBoboSvg(professionId = 'vet_doctor', { uid = 'pbobo', animated = true } = {}) {
  const prof = PROFESSIONS_8.find((p) => p.id === professionId) || PROFESSIONS_8[0];
  const u = `${uid}_${prof.id}`;

  let hat = '';
  let outfit = '';
  let handTool = '';

  switch (prof.id) {
    case 'vet_doctor':
      hat = `
        <path d="M148 118 C178 106 222 106 252 118" fill="none" stroke="#6BA3BE" stroke-width="7"/>
        <circle cx="200" cy="106" r="16" fill="#FFFDF7"/><circle cx="200" cy="106" r="7" fill="#6BA3BE"/>`;
      outfit = `
        <path d="M144 214 C174 206 226 206 256 214 L268 318 C226 330 174 330 132 318 Z" fill="#FFFDF7"/>
        <path d="M200 214 L200 322" fill="none" stroke-width="2.6"/>
        <path d="M170 212 C164 252 182 268 200 268 C218 268 236 252 230 212" fill="none" stroke="#6BA3BE" stroke-width="5"/>
        <circle cx="200" cy="276" r="10" fill="#F2CC8F"/>
        <path d="M226 266 C220 256 208 262 212 272 C216 280 226 286 226 286 C226 286 236 280 240 272 C244 262 232 256 226 266 Z" fill="#E07A5F" stroke-width="2.4"/>`;
      handTool = `
        <rect x="86" y="242" width="52" height="40" rx="10" fill="#FFFDF7"/>
        <path d="M102 242 C102 230 122 230 122 242" fill="none"/>
        <path d="M112 254 L112 272 M103 263 L121 263" fill="none" stroke="#E07A5F" stroke-width="5"/>`;
      break;

    case 'chef_baker':
      hat = `
        <path d="M152 114 C132 82 156 54 182 64 C192 44 214 44 222 64 C248 54 270 82 248 114 Z" fill="#FFFDF7"/>
        <rect x="156" y="106" width="88" height="18" rx="6" fill="#FFFDF7"/>
        <path d="M158 116 L242 116" fill="none" stroke="#E07A5F" stroke-width="3.5"/>`;
      outfit = `
        <path d="M156 222 C180 216 220 216 244 222 L256 318 C220 328 180 328 144 318 Z" fill="#FFFDF7"/>
        <path d="M156 250 L244 250" fill="none" stroke="#E07A5F" stroke-width="4"/>
        <path d="M180 268 L220 268 L216 296 L184 296 Z" fill="#F2CC8F" stroke-width="2.6"/>`;
      handTool = `
        <path d="M116 256 L92 204" fill="none" stroke="#8C5B3C" stroke-width="6"/>
        <path d="M84 184 C74 196 86 212 96 204 C106 196 98 176 84 184 Z" fill="none" stroke="#6BA3BE" stroke-width="3"/>
        <path d="M276 244 C276 226 308 226 308 244 L302 268 L282 268 Z" fill="#E89A84"/>
        <circle cx="292" cy="226" r="6" fill="#E07A5F"/>`;
      break;

    case 'firefighter':
      hat = `
        <path d="M138 122 C148 72 252 72 262 122 C226 130 174 130 138 122 Z" fill="#F2CC8F"/>
        <path d="M188 94 L212 94 L208 114 L192 114 Z" fill="#E07A5F"/>`;
      outfit = `
        <path d="M142 214 C174 206 226 206 258 214 L270 318 C226 330 174 330 130 318 Z" fill="#E07A5F"/>
        <rect x="138" y="256" width="124" height="14" rx="4" fill="#F2CC8F"/>
        <rect x="134" y="294" width="132" height="12" rx="4" fill="#F2CC8F"/>`;
      handTool = `
        <path d="M124 252 C104 252 94 236 84 226" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <path d="M86 224 L68 212 L76 202 L94 214 Z" fill="#F2CC8F"/>
        <path d="M62 204 C44 192 42 176 58 176 M56 214 C36 210 34 198 48 192" fill="none" stroke="#6BA3BE" stroke-width="4"/>`;
      break;

    case 'astronaut':
      hat = `
        <circle cx="200" cy="154" r="68" fill="#6BA3BE" fill-opacity="0.22" stroke="#6BA3BE" stroke-width="4.5"/>
        <path d="M158 120 C168 104 186 98 202 98" fill="none" stroke="#FFFDF7" stroke-width="6" opacity="0.8"/>`;
      outfit = `
        <path d="M140 214 C174 206 226 206 260 214 L272 318 C226 330 174 330 128 318 Z" fill="#FFFDF7"/>
        <rect x="174" y="242" width="52" height="36" rx="8" fill="#B8A1D9"/>
        <circle cx="188" cy="260" r="5" fill="#F2CC8F"/><circle cx="212" cy="260" r="5" fill="#E07A5F"/>`;
      handTool = `
        <path d="M96 226 Q104 206 112 226 Q132 234 112 242 Q104 262 96 242 Q76 234 96 226 Z" fill="#F2CC8F"/>`;
      break;

    case 'gardener':
      hat = `
        <path d="M126 122 C164 110 236 110 274 122 C244 134 156 134 126 122 Z" fill="#F2CC8F"/>
        <path d="M156 118 C164 82 236 82 244 118 Z" fill="#F2CC8F"/>
        <path d="M158 112 L242 112" fill="none" stroke="#81B29A" stroke-width="6"/>
        <circle cx="232" cy="104" r="8" fill="#FFFDF7"/><circle cx="232" cy="104" r="3.5" fill="#E07A5F"/>`;
      outfit = `
        <path d="M150 220 L250 220 L262 320 C222 330 178 330 138 320 Z" fill="#81B29A"/>
        <path d="M164 208 L168 232 M236 208 L232 232" fill="none" stroke="#81B29A" stroke-width="8"/>
        <path d="M180 264 L220 264 L216 294 L184 294 Z" fill="#F2CC8F"/>
        <path d="M200 264 C194 248 206 244 200 264 C214 252 216 264 200 264 Z" fill="#6FA489"/>`;
      handTool = `
        <path d="M114 252 L92 226" fill="none" stroke="#B07A56" stroke-width="6"/>
        <path d="M92 226 L70 202 C62 214 68 230 82 234 Z" fill="#6BA3BE"/>`;
      break;

    case 'captain':
      hat = `
        <path d="M154 116 C160 80 240 80 246 116 Z" fill="#FFFDF7"/>
        <path d="M148 116 L252 116 L246 126 L154 126 Z" fill="#3D322C"/>
        <circle cx="200" cy="98" r="7" fill="#F2CC8F"/>`;
      outfit = `
        <path d="M144 214 C174 206 226 206 256 214 L266 318 C224 330 176 330 134 318 Z" fill="#6BA3BE"/>
        <path d="M168 214 L200 250 L232 214 Z" fill="#FFFDF7"/>
        <path d="M186 236 L200 254 L214 236" fill="none" stroke="#E07A5F" stroke-width="5"/>`;
      handTool = `
        <path d="M126 246 L76 216 L84 202 L134 232 Z" fill="#F2CC8F"/>
        <circle cx="78" cy="208" r="8" fill="#6BA3BE"/>`;
      break;

    case 'musician':
      hat = `
        <path d="M174 96 L174 68 L224 60 L224 88" fill="none" stroke="#B8A1D9" stroke-width="4.5"/>
        <circle cx="168" cy="98" r="7" fill="#B8A1D9"/><circle cx="218" cy="90" r="7" fill="#F2CC8F"/>`;
      outfit = `
        <path d="M146 214 C174 206 226 206 254 214 L264 318 C222 330 178 330 136 318 Z" fill="#B8A1D9"/>
        <path d="M180 218 L200 230 L220 218 L220 238 L200 228 L180 238 Z" fill="#E07A5F"/>
        <circle cx="200" cy="228" r="5" fill="#F2CC8F"/>`;
      handTool = `
        <path d="M126 248 L72 192" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M68 184 Q72 170 76 184 Q90 188 76 192 Q72 206 68 192 Q54 188 68 184 Z" fill="#F2CC8F"/>`;
      break;

    case 'architect':
    default:
      hat = `
        <rect x="160" y="96" width="32" height="22" rx="10" fill="#A9D3E6"/>
        <rect x="208" y="96" width="32" height="22" rx="10" fill="#A9D3E6"/>
        <path d="M192 106 L208 106 M148 112 L160 108 M240 108 L252 112" fill="none" stroke="#3D322C" stroke-width="4"/>`;
      outfit = `
        <path d="M148 214 C174 206 226 206 252 214 L264 318 C222 330 178 330 136 318 Z" fill="#F2CC8F"/>
        <rect x="162" y="266" width="76" height="32" rx="8" fill="#E07A5F"/>
        <path d="M180 266 L180 298 M220 266 L220 298" fill="none" stroke-width="2.6"/>`;
      handTool = `
        <path d="M84 224 L128 210 L134 234 L90 248 Z" fill="#6BA3BE"/>
        <ellipse cx="87" cy="236" rx="6" ry="12" fill="#FFFDF7"/>`;
      break;
  }

  const animCss = animated
    ? `<style>
      .${u}_bob { animation: ${u}_idle 3.4s ease-in-out infinite; transform-origin: 200px 350px; }
      .${u}_tail { animation: ${u}_wag 2.2s ease-in-out infinite; transform-origin: 256px 294px; }
      .${u}_tool { animation: ${u}_wave 2.6s ease-in-out infinite; transform-origin: 136px 248px; }
      @keyframes ${u}_idle { 0%,100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-4px) scaleY(1.015); } }
      @keyframes ${u}_wag { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(9deg); } }
      @keyframes ${u}_wave { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(8deg); } }
      @media (prefers-reduced-motion: reduce) { .${u}_bob, .${u}_tail, .${u}_tool { animation: none; } }
    </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${prof.trName}" data-profession-id="${prof.id}" data-rigged="true">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7A262"/>
        <stop offset="100%" stop-color="#C97A3D"/>
      </linearGradient>
    </defs>
    ${animCss}
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Ground shadow -->
      <ellipse cx="200" cy="354" rx="76" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/>
      <g data-rig="body" class="${u}_bob">
        <!-- Wagging kangaroo tail -->
        <g data-rig="tail" class="${u}_tail">
          <path d="M254 292 C298 294 334 274 342 246 C348 278 318 320 256 318 Z" fill="url(#${u}_fur)"/>
        </g>
        <!-- Feet -->
        <path d="M150 326 C142 348 164 358 184 352 C192 346 188 330 182 324 Z" fill="url(#${u}_fur)"/>
        <path d="M250 326 C258 348 236 358 216 352 C208 346 212 330 218 324 Z" fill="url(#${u}_fur)"/>
        <!-- Body + profession outfit -->
        <path d="M142 216 C132 254 134 304 150 328 C180 338 220 338 250 328 C266 304 268 254 258 216 Z" fill="url(#${u}_fur)"/>
        <g data-slot="outfit" data-anchor="200,255">${outfit}</g>
        <!-- Arms & profession tool -->
        <g data-rig="arm-l" class="${u}_tool">
          <path d="M146 232 C122 238 112 256 126 268 C138 272 152 260 156 246" fill="url(#${u}_fur)"/>
          <g data-rig="tool" data-slot="hand" data-anchor="136,246">${handTool}</g>
        </g>
        <g data-rig="arm-r">
          <path d="M254 232 C278 238 286 258 272 268 C260 272 248 260 244 246" fill="url(#${u}_fur)"/>
        </g>
        <!-- Head, ears & eyes -->
        <g data-rig="head" style="transform-origin: 200px 206px;">
          <g data-rig="ear-l" style="transform-origin: 168px 124px;">
            <path d="M162 128 C142 74 166 56 186 106 Z" fill="url(#${u}_fur)"/>
            <path d="M166 122 C154 88 168 78 180 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <g data-rig="ear-r" style="transform-origin: 232px 124px;">
            <path d="M238 128 C258 74 234 56 214 106 Z" fill="url(#${u}_fur)"/>
            <path d="M234 122 C246 88 232 78 220 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <path d="M144 160 C144 108 256 108 256 160 C256 202 230 218 200 218 C170 218 144 202 144 160 Z" fill="url(#${u}_fur)"/>
          <path d="M172 176 C180 158 220 158 228 176 C230 198 214 208 200 208 C186 208 170 198 172 176 Z" fill="#FFF4E0" stroke-width="2.6"/>
          <g data-rig="eyes">
            <circle cx="176" cy="156" r="9" fill="#4A3528" stroke="none"/>
            <circle cx="173" cy="152" r="3" fill="#FFFDF7" stroke="none"/>
            <circle cx="224" cy="156" r="9" fill="#4A3528" stroke="none"/>
            <circle cx="221" cy="152" r="3" fill="#FFFDF7" stroke="none"/>
          </g>
          <ellipse cx="160" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <ellipse cx="240" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <path d="M194 172 C198 168 202 168 206 172 C204 178 196 178 194 172 Z" fill="#3D322C" stroke="none"/>
          <path d="M188 188 Q200 200 212 188" fill="none" stroke-width="3.2"/>
          <g data-slot="head" data-anchor="200,118">${hat}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * 8 Meslek Aleti / Etkileşim Rozeti SVG (200×200).
 * @param {'vet_doctor'|'chef_baker'|'firefighter'|'astronaut'|'gardener'|'captain'|'musician'|'architect'} professionId
 * @param {{ uid?: string }} [options]
 */
function renderProfessionToolSvg(professionId = 'vet_doctor', { uid = 'ptool' } = {}) {
  const prof = PROFESSIONS_8.find((p) => p.id === professionId) || PROFESSIONS_8[0];
  const u = `${uid}_${prof.id}`;
  let art = '';

  switch (prof.id) {
    case 'vet_doctor':
      art = `
        <path d="M68 62 C64 114 92 132 114 128 C134 124 142 98 136 62" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <circle cx="68" cy="58" r="8" fill="#3D322C"/><circle cx="136" cy="58" r="8" fill="#3D322C"/>
        <path d="M104 128 C104 150 124 154 134 144" fill="none" stroke="#6BA3BE" stroke-width="6"/>
        <circle cx="140" cy="138" r="16" fill="#F2CC8F"/>`;
      break;
    case 'chef_baker':
      art = `
        <path d="M56 126 C56 96 144 96 144 126 L136 154 L64 154 Z" fill="#E89A84"/>
        <path d="M52 122 C64 102 82 114 100 102 C118 114 136 102 148 122 C136 134 64 134 52 122 Z" fill="#FFFDF7"/>
        <circle cx="100" cy="86" r="14" fill="#E07A5F"/>
        <path d="M100 72 C104 62 114 64 110 74" fill="#81B29A"/>`;
      break;
    case 'firefighter':
      art = `
        <path d="M52 144 C78 138 96 116 108 98" fill="none" stroke="#E07A5F" stroke-width="12"/>
        <path d="M98 92 L124 72 L134 86 L108 106 Z" fill="#F2CC8F"/>
        <path d="M132 68 C148 56 164 60 156 76 M140 82 C158 78 168 88 154 96" fill="none" stroke="#6BA3BE" stroke-width="5"/>`;
      break;
    case 'astronaut':
      art = `
        <path d="M78 130 C76 148 88 158 100 164 C112 158 124 148 122 130 Z" fill="#F2CC8F"/>
        <path d="M74 88 C82 58 92 48 100 42 C108 48 118 58 126 88 C132 108 130 124 122 134 L78 134 C70 124 68 108 74 88 Z" fill="#B8A1D9"/>
        <circle cx="100" cy="96" r="14" fill="#FFFDF7"/>`;
      break;
    case 'gardener':
      art = `
        <path d="M68 148 L104 112" fill="none" stroke="#B07A56" stroke-width="10"/>
        <path d="M104 112 L144 62 C154 84 142 114 116 122 Z" fill="#81B29A"/>
        <path d="M126 134 C122 114 142 106 152 120 C144 134 134 138 126 134 Z" fill="#81B29A"/>`;
      break;
    case 'captain':
      art = `
        <path d="M56 124 L132 76 L146 98 L70 146 Z" fill="#F2CC8F"/>
        <circle cx="140" cy="86" r="14" fill="#6BA3BE"/>
        <path d="M88 104 L102 126 M112 88 L126 110" fill="none" stroke-width="3.6"/>`;
      break;
    case 'musician':
      art = `
        <path d="M56 146 L138 64" fill="none" stroke="#3D322C" stroke-width="6"/>
        <path d="M140 52 Q146 36 152 52 Q168 58 152 64 Q146 80 140 64 Q124 58 140 52 Z" fill="#F2CC8F"/>
        <circle cx="82" cy="82" r="10" fill="#B8A1D9"/>
        <path d="M90 80 L90 50 L114 44" fill="none" stroke="#B8A1D9" stroke-width="5"/>`;
      break;
    case 'architect':
    default:
      art = `
        <rect x="52" y="106" width="44" height="44" rx="8" fill="#E07A5F"/>
        <rect x="104" y="106" width="44" height="44" rx="8" fill="#6BA3BE"/>
        <path d="M76 106 L100 62 L124 106 Z" fill="#F2CC8F"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${prof.toolTr}" data-tool-id="${prof.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="84" fill="#FFFDF7"/>
      <circle cx="100" cy="100" r="74" fill="${prof.accent}" fill-opacity="0.16" stroke="${prof.accent}" stroke-width="2.4" stroke-dasharray="7 6"/>
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PROFESSIONS_PACK13 = {
    PROFESSIONS_8,
    renderProfessionBoboSvg,
    renderProfessionToolSvg,
  };
}

})();
// ---- 14-canli-karakter-hareket-motoru (character-motion-kit.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 14: Canlı Karakter Hareket & Duygu Animasyon Motoru
 * Dosya: src/assets-pack/studio-drops/14-canli-karakter-hareket-motoru/character-motion-kit.js
 *
 * Tüm karakterleri (Umi + Kirpi Pipo + Baykuş Lulu + Kaplumbağa Toto) sabit resim olmaktan çıkarıp
 * çizgi film tadında canlandıran rig + CSS keyframes + gıdıklama/dokunma tepki motoru:
 * - 8 Hareket Preset'i: idle_alive, joy_bounce, clap_dance, giggle_wiggle, curious_lean, tool_action, warm_hug, sleepy_yawn
 * - 4 Gıdıklama & Sürpriz Bölgesi: belly, ears, head, tool
 * - Kendi içinde çalışan (<style> gömülü) 8 Umi + 3 Dost = 11 canlı SVG üreticisi
 */

const MOTION_PRESETS_8 = Object.freeze([
  { id: 'idle_alive', trName: 'Canlı Bekleme', enName: 'Alive Idle', descTr: 'Göz kırpma + kulak oynatma + kuyruk sallama' },
  { id: 'joy_bounce', trName: 'Neşeli Zıplama', enName: 'Joy Bounce', descTr: 'Esneyip zıplayan çizgi film sevinci (squash & stretch)' },
  { id: 'clap_dance', trName: 'Ritimli Dans', enName: 'Clap Dance', descTr: 'Sağa sola sallanarak el çırpma ve müzik notaları' },
  { id: 'giggle_wiggle', trName: 'Kıkırdama', enName: 'Giggle Wiggle', descTr: 'Karın gıdıklanınca neşeli titreme ve kalp parıltısı' },
  { id: 'curious_lean', trName: 'Meraklı Bakış', enName: 'Curious Lean', descTr: 'Kafasını yana eğip kulak kabartarak keşfetme' },
  { id: 'tool_action', trName: 'Meslek Aksiyonu', enName: 'Tool Action', descTr: 'Çırpıcı, stetoskop, hortum veya bageti sallama' },
  { id: 'warm_hug', trName: 'Sıcak Sarılma', enName: 'Warm Hug', descTr: 'Kolları açıp yumuşakça kucaklama' },
  { id: 'sleepy_yawn', trName: 'Uykulu Esneme', enName: 'Sleepy Yawn', descTr: '5.2sn nefes ritminde yavaş esneme ve yıldızlar' },
]);

const TICKLE_REACTIONS_4 = Object.freeze([
  { zone: 'belly', motion: 'giggle_wiggle', reactionTr: 'Hihihi! Karnım gıdıklandı!', reactionEn: 'Hehehe! That tickles!', particle: 'heart' },
  { zone: 'ears', motion: 'curious_lean', reactionTr: 'Kulaklarım kıpır kıpır oynadı!', reactionEn: 'My ears are wiggling!', particle: 'star' },
  { zone: 'head', motion: 'joy_bounce', reactionTr: 'Yaşasın! Hadi birlikte zıplayalım!', reactionEn: 'Yay! Let us jump together!', particle: 'sparkle' },
  { zone: 'tool', motion: 'tool_action', reactionTr: 'Sihirli aletimiz göreve hazır!', reactionEn: 'Magic tool ready to play!', particle: 'note' },
]);

/**
 * Herhangi bir `data-rigged="true"` karakter SVG'sine uygulanabilecek ortak CSS animasyon kiti.
 */
const MOTION_KEYFRAMES_CSS = `
.bds-motion-root [data-rig="body"] { transform-origin: 200px 350px; }
.bds-motion-root [data-rig="head"] { transform-origin: 200px 206px; }
.bds-motion-root [data-rig="ear-l"] { transform-origin: 168px 124px; }
.bds-motion-root [data-rig="ear-r"] { transform-origin: 232px 124px; }
.bds-motion-root [data-rig="tail"] { transform-origin: 256px 294px; }
.bds-motion-root [data-rig="arm-l"] { transform-origin: 146px 236px; }
.bds-motion-root [data-rig="arm-r"] { transform-origin: 254px 236px; }
.bds-motion-root [data-rig="eyes"] { transform-origin: 200px 156px; }

.bds-m-idle_alive [data-rig="body"] { animation: bdsBreath 3.4s ease-in-out infinite; }
.bds-m-idle_alive [data-rig="eyes"] { animation: bdsBlink 4.2s ease-in-out infinite; }
.bds-m-idle_alive [data-rig="ear-l"] { animation: bdsEarL 3.8s ease-in-out infinite; }
.bds-m-idle_alive [data-rig="ear-r"] { animation: bdsEarR 3.8s ease-in-out infinite .25s; }
.bds-m-idle_alive [data-rig="tail"] { animation: bdsTail 2.1s ease-in-out infinite; }

.bds-m-joy_bounce [data-rig="body"] { animation: bdsBounce 0.92s cubic-bezier(.34,1.56,.64,1) infinite; }
.bds-m-joy_bounce [data-rig="arm-l"] { animation: bdsArmUpL 0.92s ease-in-out infinite; }
.bds-m-joy_bounce [data-rig="arm-r"] { animation: bdsArmUpR 0.92s ease-in-out infinite; }

.bds-m-clap_dance [data-rig="body"] { animation: bdsDance 1.1s ease-in-out infinite; }
.bds-m-clap_dance [data-rig="head"] { animation: bdsHeadBob 0.55s ease-in-out infinite; }
.bds-m-clap_dance [data-rig="arm-l"] { animation: bdsClapL 0.55s ease-in-out infinite; }
.bds-m-clap_dance [data-rig="arm-r"] { animation: bdsClapR 0.55s ease-in-out infinite; }

.bds-m-giggle_wiggle [data-rig="body"] { animation: bdsGiggle 0.45s ease-in-out infinite; }
.bds-m-giggle_wiggle [data-rig="ear-l"] { animation: bdsEarL 0.45s ease-in-out infinite; }
.bds-m-giggle_wiggle [data-rig="ear-r"] { animation: bdsEarR 0.45s ease-in-out infinite; }

.bds-m-curious_lean [data-rig="head"] { animation: bdsCurious 2.4s ease-in-out infinite; }
.bds-m-curious_lean [data-rig="ear-l"] { animation: bdsEarL 1.2s ease-in-out infinite; }

.bds-m-tool_action [data-rig="body"] { animation: bdsBreath 1.4s ease-in-out infinite; }
.bds-m-tool_action [data-rig="arm-l"] { animation: bdsToolWave 0.72s ease-in-out infinite; }

.bds-m-warm_hug [data-rig="body"] { animation: bdsHugSway 2.4s ease-in-out infinite; }
.bds-m-warm_hug [data-rig="arm-l"] { animation: bdsArmUpL 2.4s ease-in-out infinite; }
.bds-m-warm_hug [data-rig="arm-r"] { animation: bdsArmUpR 2.4s ease-in-out infinite; }

.bds-m-sleepy_yawn [data-rig="body"] { animation: bdsSleepBreath 5.2s ease-in-out infinite; }
.bds-m-sleepy_yawn [data-rig="head"] { animation: bdsSleepNod 5.2s ease-in-out infinite; }

@keyframes bdsBreath { 0%,100% { transform: scale(1,1) translateY(0); } 50% { transform: scale(1.015,0.988) translateY(2px); } }
@keyframes bdsBlink { 0%,44%,48%,100% { transform: scaleY(1); } 46% { transform: scaleY(0.1); } }
@keyframes bdsEarL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-10deg); } }
@keyframes bdsEarR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(10deg); } }
@keyframes bdsTail { 0%,100% { transform: rotate(-7deg); } 50% { transform: rotate(11deg); } }
@keyframes bdsBounce { 0%,100% { transform: translateY(0) scale(1.05,0.93); } 35% { transform: translateY(-28px) scale(0.95,1.06); } 70% { transform: translateY(-4px) scale(1.02,0.98); } }
@keyframes bdsDance { 0%,100% { transform: rotate(-6deg) translateY(0); } 50% { transform: rotate(6deg) translateY(-10px); } }
@keyframes bdsHeadBob { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes bdsArmUpL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(28deg); } }
@keyframes bdsArmUpR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
@keyframes bdsClapL { 0%,100% { transform: rotate(8deg); } 50% { transform: rotate(-22deg); } }
@keyframes bdsClapR { 0%,100% { transform: rotate(-8deg); } 50% { transform: rotate(22deg); } }
@keyframes bdsGiggle { 0%,100% { transform: rotate(-3.5deg) scale(1.03,0.97); } 50% { transform: rotate(3.5deg) scale(0.97,1.03); } }
@keyframes bdsCurious { 0%,100% { transform: rotate(0deg); } 45% { transform: rotate(14deg) translateX(6px); } }
@keyframes bdsToolWave { 0%,100% { transform: rotate(-16deg); } 50% { transform: rotate(24deg); } }
@keyframes bdsHugSway { 0%,100% { transform: rotate(-4deg) scale(1.02); } 50% { transform: rotate(4deg) scale(1.05); } }
@keyframes bdsSleepBreath { 0%,100% { transform: scale(1,1); } 50% { transform: scale(1.02,0.97); } }
@keyframes bdsSleepNod { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(8deg) translateY(5px); } }
@media (prefers-reduced-motion: reduce) { .bds-motion-root * { animation: none !important; } }
`;

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * Bağımsız, kendi içinde hareketli (animasyonlu) Rig'li Umi veya Dost SVG üretir (400×400).
 * @param {'bobo'|'pipo'|'lulu'|'toto'} characterId
 * @param {'idle_alive'|'joy_bounce'|'clap_dance'|'giggle_wiggle'|'curious_lean'|'tool_action'|'warm_hug'|'sleepy_yawn'} [motionId]
 * @param {{ uid?: string }} [options]
 */
function renderAnimatedRiggedCharacterSvg(characterId = 'bobo', motionId = 'idle_alive', { uid = 'anim' } = {}) {
  const u = `${uid}_${characterId}_${motionId}`;
  const isSleepy = motionId === 'sleepy_yawn';
  const isGiggle = motionId === 'giggle_wiggle' || motionId === 'joy_bounce' || motionId === 'clap_dance';

  const floatingDecor =
    motionId === 'clap_dance'
      ? `<g fill="#F2CC8F" stroke="#3D322C" stroke-width="2.4"><circle cx="88" cy="112" r="8"/><path d="M96 110 L96 76 L120 70" fill="none" stroke-width="3.6"/><circle cx="312" cy="100" r="7" fill="#B8A1D9"/></g>`
      : motionId === 'giggle_wiggle' || motionId === 'warm_hug'
        ? `<path d="M94 98 C84 82 64 90 70 106 C76 120 94 132 94 132 C94 132 112 120 118 106 C124 90 104 82 94 98 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="2.6"/><path d="M312 112 Q316 98 320 112 Q334 116 320 120 Q316 134 312 120 Q298 116 312 112 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.2"/>`
        : motionId === 'sleepy_yawn'
          ? `<path d="M294 86 Q298 72 302 86 Q316 90 302 94 Q298 108 294 94 Q280 90 294 86 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.2"/><path d="M96 96 C82 98 78 114 86 124 C94 132 108 130 112 120 C100 122 92 114 94 104 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.4"/>`
          : `<path d="M312 94 Q316 82 320 94 Q332 98 320 102 Q316 114 312 102 Q300 98 312 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.2"/>`;

  let charMarkup = '';
  if (characterId === 'pipo') {
    charMarkup = `
      <g data-rig="body">
        <path d="M104 282 C92 182 158 124 236 144 C296 160 314 232 292 294 C236 318 144 318 104 282 Z" fill="#8C6B54"/>
        <g data-rig="head">
          <path d="M222 186 C268 176 314 212 298 272 C266 296 226 290 214 252 Z" fill="#F4DFC1"/>
          <g data-rig="eyes"><circle cx="256" cy="226" r="7.5" fill="#3D322C" stroke="none"/><circle cx="253" cy="223" r="2.5" fill="#FFFDF7" stroke="none"/></g>
          <circle cx="302" cy="242" r="8" fill="#3D322C" stroke="none"/>
          <path d="M266 258 Q280 268 290 256" fill="none"/>
        </g>
        <g data-rig="arm-l"><circle cx="152" cy="146" r="18" fill="#E07A5F"/></g>
      </g>`;
  } else if (characterId === 'lulu') {
    charMarkup = `
      <g data-rig="body">
        <g data-rig="arm-l"><path d="M134 210 C86 224 82 280 118 308 C138 294 148 258 142 222 Z" fill="#9C87C2"/></g>
        <g data-rig="arm-r"><path d="M266 210 C314 224 318 280 282 308 C262 294 252 258 258 222 Z" fill="#9C87C2"/></g>
        <path d="M132 146 C126 106 160 100 176 124 C192 116 208 116 224 124 C240 100 274 106 268 146 C284 198 284 276 254 316 C222 332 178 332 146 316 C116 276 116 198 132 146 Z" fill="#B8A1D9"/>
        <path d="M160 226 C182 218 218 218 240 226 C248 268 234 306 200 312 C166 306 152 268 160 226 Z" fill="#FFF4E0"/>
        <g data-rig="head">
          <circle cx="172" cy="174" r="22" fill="#FFFDF7"/><circle cx="228" cy="174" r="22" fill="#FFFDF7"/>
          <g data-rig="eyes"><circle cx="174" cy="174" r="7.5" fill="#3D322C" stroke="none"/><circle cx="226" cy="174" r="7.5" fill="#3D322C" stroke="none"/></g>
          <path d="M192 190 L208 190 L200 206 Z" fill="#F2CC8F"/>
        </g>
      </g>`;
  } else if (characterId === 'toto') {
    charMarkup = `
      <g data-rig="body">
        <path d="M96 286 C94 188 156 146 214 154 C272 162 302 212 294 286 C244 302 144 302 96 286 Z" fill="#81B29A"/>
        <path d="M150 248 C144 206 178 182 210 186 C240 190 252 222 238 252 C214 264 170 262 150 248 Z" fill="#F2CC8F"/>
        <g data-rig="head">
          <path d="M278 232 C296 202 336 202 346 234 C354 262 324 284 284 280 Z" fill="#A9CFAF"/>
          <g data-rig="eyes"><circle cx="320" cy="236" r="6" fill="#3D322C" stroke="none"/></g>
          <path d="M306 256 Q320 268 332 254" fill="none"/>
        </g>
        <g data-rig="arm-l"><path d="M124 290 C104 310 108 336 136 334 C154 332 160 310 156 292 Z" fill="#A9CFAF"/></g>
        <g data-rig="arm-r"><path d="M244 290 C242 314 256 336 280 334 C300 332 296 302 274 288 Z" fill="#A9CFAF"/></g>
      </g>`;
  } else {
    const eyeMarkup = isSleepy
      ? `<path d="M166 158 Q176 166 186 158 M214 158 Q224 166 234 158" fill="none" stroke="#3D322C" stroke-width="3.6"/>`
      : isGiggle
        ? `<path d="M166 160 Q176 148 186 160 M214 160 Q224 148 234 160" fill="none" stroke="#3D322C" stroke-width="3.8"/>`
        : `<circle cx="176" cy="156" r="9.5" fill="#4A3528" stroke="none"/><circle cx="173" cy="152" r="3.2" fill="#FFFDF7" stroke="none"/><circle cx="224" cy="156" r="9.5" fill="#4A3528" stroke="none"/><circle cx="221" cy="152" r="3.2" fill="#FFFDF7" stroke="none"/>`;

    charMarkup = `
      <g data-rig="body">
        <g data-rig="tail">
          <path d="M254 292 C298 294 334 274 342 246 C348 278 318 320 256 318 Z" fill="url(#${u}_fur)"/>
        </g>
        <path d="M150 326 C142 348 164 358 184 352 C192 346 188 330 182 324 Z" fill="url(#${u}_fur)"/>
        <path d="M250 326 C258 348 236 358 216 352 C208 346 212 330 218 324 Z" fill="url(#${u}_fur)"/>
        <path d="M142 216 C132 254 134 304 150 328 C180 338 220 338 250 328 C266 304 268 254 258 216 Z" fill="url(#${u}_fur)"/>
        <path data-tap-zone="belly" d="M168 236 C188 226 212 226 232 236 C242 272 238 308 200 314 C162 308 158 272 168 236 Z" fill="#FFF4E0"/>
        <path d="M174 274 C190 284 210 284 226 274" fill="none" stroke-width="2.6"/>
        <g data-rig="arm-l" data-tap-zone="tool">
          <path d="M146 232 C116 236 106 256 122 268 C136 274 152 260 156 246" fill="url(#${u}_fur)"/>
        </g>
        <g data-rig="arm-r">
          <path d="M254 232 C284 236 294 256 278 268 C264 274 248 260 244 246" fill="url(#${u}_fur)"/>
        </g>
        <g data-rig="head" data-tap-zone="head">
          <g data-rig="ear-l" data-tap-zone="ears">
            <path d="M162 128 C142 74 166 56 186 106 Z" fill="url(#${u}_fur)"/>
            <path d="M166 122 C154 88 168 78 180 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <g data-rig="ear-r" data-tap-zone="ears">
            <path d="M238 128 C258 74 234 56 214 106 Z" fill="url(#${u}_fur)"/>
            <path d="M234 122 C246 88 232 78 220 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <path d="M144 160 C144 108 256 108 256 160 C256 202 230 218 200 218 C170 218 144 202 144 160 Z" fill="url(#${u}_fur)"/>
          <path d="M172 176 C180 158 220 158 228 176 C230 198 214 208 200 208 C186 208 170 198 172 176 Z" fill="#FFF4E0" stroke-width="2.6"/>
          <g data-rig="eyes">${eyeMarkup}</g>
          <ellipse cx="160" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <ellipse cx="240" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <path d="M194 172 C198 168 202 168 206 172 C204 178 196 178 194 172 Z" fill="#3D322C" stroke="none"/>
          <path d="${isSleepy ? 'M192 192 C196 184 204 184 208 192 C204 200 196 200 192 192 Z' : 'M186 188 Q200 202 214 188'}" fill="${isSleepy ? '#E07A5F' : 'none'}" stroke-width="3.2"/>
        </g>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="bds-motion-root bds-m-${motionId}" role="img" aria-label="${characterId} — ${motionId}" data-rigged="true" data-motion="${motionId}">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7A262"/><stop offset="100%" stop-color="#C97A3D"/>
      </linearGradient>
    </defs>
    <style>${MOTION_KEYFRAMES_CSS}</style>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="200" cy="354" rx="76" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/>
      ${floatingDecor}
      ${charMarkup}
    </g>
  </svg>`;
}

/**
 * DOM'daki herhangi bir rig'li karakter kapsayıcısına anında hareket sınıfı uygular.
 * @param {HTMLElement | null} el
 * @param {string} motionId
 */
function applyMotionPreset(el, motionId = 'idle_alive') {
  if (!el) return;
  el.classList.add('bds-motion-root');
  MOTION_PRESETS_8.forEach((m) => el.classList.remove(`bds-m-${m.id}`));
  el.classList.add(`bds-m-${motionId}`);
}

if (typeof window !== 'undefined') {
  window.BDS_MOTION_PACK14 = {
    MOTION_PRESETS_8,
    TICKLE_REACTIONS_4,
    MOTION_KEYFRAMES_CSS,
    renderAnimatedRiggedCharacterSvg,
    applyMotionPreset,
  };
}

})();
// ---- 15-neseli-meslek-hikayeleri (profession-tales-8.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 15: 8 Yeni Neşeli Umi & Dostları Meslek Hikâyesi
 * Dosya: src/assets-pack/studio-drops/15-neseli-meslek-hikayeleri/profession-tales-8.js
 *
 * Her hikâye:
 * - Umi (Paket 13 meslek kostümüyle) + Kirpi Pipo / Baykuş Lulu / Kaplumbağa Toto iş birliği
 * - 4 komik, sıcak ve sürprizli sahne + Paket 14 canlı karakter hareketi (`boboMotion`, `friendMotion`)
 * - Her sahnede çocuğun dokunup yapacağı eğlenceli mini-eylem (`interactiveActionTr`)
 * - 2 komik çocuk seçimi (`choices`) + doğal çift dilli (TR/EN) neşeli kalıplar
 */

const PROFESSION_TALES_8 = Object.freeze([
  {
    id: 'chef_bouncing_cake',
    professionId: 'chef_baker',
    workshopId: 'warm_bakery',
    coStarFriendId: 'lulu',
    titleTr: 'Pastacı Umi’nin Zıplayan Çilekli Pastası',
    titleEn: 'Chef Umi’s Bouncing Berry Cake',
    taglineTr: 'Fırındaki pasta kahkaha atıp zıplamaya başlarsa ne olur?',
    valueTr: 'Birlikte Üretme ve Neşe',
    accent: '#E07A5F',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi & Lulu',
        age34Tr: 'Pastacı Umi kocaman bir çilekli pasta karıştırıyor! Çırp, çırp!',
        age34En: 'Chef Umi mixes a berry cake! Mix, mix!',
        age57Tr: 'Sıcak Masal Fırını’nda Pastacı Umi ile Baykuş Lulu doğum günü pastası yapıyor; derken Lulu yanlışlıkla kâseye bir kaşık “gülme tozu” döküyor!',
        age57En: 'Chef Umi and Lulu bake a berry cake, and Lulu accidentally adds a spoon of giggle powder!',
        interactiveActionTr: 'Çırpıcıya dokun ve hamuru köpürt!',
        funnyTwistTr: 'Bloop! Hamur baloncuk çıkarıp şarkı mırıldandı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Lulu',
        age34Tr: 'Aaa! Pasta fırından çıkınca trambolin gibi zıpladı! Boing, boing!',
        age34En: 'Whoa! The cake jumps like a ball! Boing, boing!',
        age57Tr: 'Fırın kapağı açılır açılmaz pembe çilekli pasta “Boing! Boing!” diye mutfakta sekip durmaya başladı!',
        age57En: 'Pop! The strawberry cake bounces around the bakery going boing, boing!',
        interactiveActionTr: 'Zıplayan pastayı havada yakala!',
        funnyTwistTr: 'Pasta Umi’nin aşçı şapkasının üstüne yumuşacık kondu!',
      },
      {
        boboMotion: 'curious_lean',
        friendMotion: 'clap_dance',
        speaker: 'Umi',
        age34Tr: 'Pastamız dans etmek istiyor! Hadi alkışlayalım!',
        age34En: 'Our cake wants to dance! Clap, clap!',
        age57Tr: 'Umi kahkahayla güldü: “Meğer bu pasta sadece dans şarkısı duyunca duruyormuş!”',
        age57En: 'Umi laughs: “This silly cake calms down when we sing a happy song!”',
        interactiveActionTr: 'Pastaya çilek süsü koy ve alkışla!',
        funnyTwistTr: 'Çilekleri takınca pasta pırıl pırıl gülümsedi!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Herkes',
        age34Tr: 'Yaşasın! Dünyanın en komik çilekli pastasını paylaştık!',
        age34En: 'Hooray! Yummy berry cake for everyone!',
        age57Tr: 'Bütün kasaba dostları masaya oturdu; her dilimde minik bir kıkırdama saklıymış!',
        age57En: 'Everyone shares a slice of the giggliest, yummiest berry cake ever!',
        interactiveActionTr: 'Kutlama dansını başlat!',
        funnyTwistTr: 'Umi ve Lulu fırında alkışlarla dans etti!',
      },
    ],
    choices: [
      { id: 'more_berries', labelTr: 'Üstüne çilek ve yıldız serp!', labelEn: 'Add berries and stars!', replyTr: 'Vay canına! Pasta gökkuşağı gibi parladı!', replyEn: 'Sparkly berry cake! Delicious!' },
      { id: 'sing_cake', labelTr: 'Pastaya komik bir ninni söyle!', labelEn: 'Sing a silly song!', replyTr: 'Hihihi! Pasta müziği duyunca usulca tabağa oturdu!', replyEn: 'Hehe! The cake loves your song!' },
    ],
  },
  {
    id: 'vet_sneezing_pipo',
    professionId: 'vet_doctor',
    workshopId: 'cozy_clinic',
    coStarFriendId: 'pipo',
    titleTr: 'Veteriner Umi ve Hapşıran Kirpi Pipo',
    titleEn: 'Doctor Umi & Sneezing Pipo',
    taglineTr: 'Pipo her “Hapşu!” dediğinde klinikte rengârenk çiçekler uçuşuyor!',
    valueTr: 'Şefkat ve İyileştirme',
    accent: '#6BA3BE',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        speaker: 'Pipo',
        age34Tr: 'Kirpi Pipo’nun burnu gıdıklandı… Haaap-şuuu!',
        age34En: 'Pipo has a tickly nose… Achoo!',
        age57Tr: 'Meraklı Kirpi Pipo çiçek koklarken burnuna polen kaçmış; kliniğe gelip kocaman bir “Haaap-şuuu!” dedi.',
        age57En: 'Curious Pipo sniffed a giant dandelion and let out a funny “Achoo!” at the clinic.',
        interactiveActionTr: 'Pipo’ya yumuşak mendil uzat!',
        funnyTwistTr: 'Hapşırıkla birlikte havaya 5 sarı karahindiba uçtu!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'idle_alive',
        speaker: 'Umi',
        age34Tr: 'Veteriner Umi stetoskopla dinliyor: Tık-tık, tık-tık!',
        age34En: 'Doctor Umi listens: Lub-dub, lub-dub!',
        age57Tr: 'Umi sıcak stetoskopunu Pipo’nun minik kalbine dokundurdu; kalbi neşeli bir davul gibi ritim tutuyordu!',
        age57En: 'Doctor Umi listens with her magic stethoscope—Pipo’s heart beats like a happy drum!',
        interactiveActionTr: 'Stetoskopla kalp ritmini dinle!',
        funnyTwistTr: 'Stetoskop gıdıklayınca Pipo kıkır kıkır güldü!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        speaker: 'Umi',
        age34Tr: 'Bir kaşık ılık bal ve yıldızlı yara bandı! İşte geçti!',
        age34En: 'Warm honey tea and a star sticker! All better!',
        age57Tr: 'Ilık ıhlamur çayı ve burnuna minik bir yıldızlı cesaret bandı yapışınca hapşırık hemen uçup gitti.',
        age57En: 'With warm honey tea and a sparkly star badge, Pipo’s tickly sneeze vanished!',
        interactiveActionTr: 'Yıldızlı cesaret bandını yapıştır!',
        funnyTwistTr: 'Pipo’nun dikenleri neşeyle pırıldadı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Pipo & Umi',
        age34Tr: 'Yaşasın! Pipo iyileşti, şimdi oyun zamanı!',
        age34En: 'Yay! Pipo feels great now!',
        age57Tr: 'Pipo “Teşekkürler Doktor Umi!” deyip zıpladı; klinikte kimse korkmaz, herkes gülümsermiş!',
        age57En: '“Thank you, Doctor Umi!” cheers Pipo. The cozy clinic is full of smiles!',
        interactiveActionTr: 'İyileşme alkışı yap!',
        funnyTwistTr: 'İki arkadaş sıcacık kucaklaştı!',
      },
    ],
    choices: [
      { id: 'star_bandage', labelTr: 'Yıldızlı yara bandı seç!', labelEn: 'Pick the star sticker!', replyTr: 'Parlak yıldız bandı Pipo’ya süper yakıştı!', replyEn: 'A bright star for brave Pipo!' },
      { id: 'honey_tea', labelTr: 'Ballı papatya çayı ikram et!', labelEn: 'Serve warm honey tea!', replyTr: 'Mmmm! Sıcak çay boğazını yumuşacık yaptı!', replyEn: 'Mmm! Warm tea feels so cozy!' },
    ],
  },
  {
    id: 'astronaut_cheese_moon',
    professionId: 'astronaut',
    workshopId: 'star_station',
    coStarFriendId: 'toto',
    titleTr: 'Astronot Umi ve Peynir Ay’ı Arayan Toto',
    titleEn: 'Astronaut Umi & Toto’s Cheese Moon',
    taglineTr: 'Kaplumbağa Toto Ay’ı dev bir ballı peynir sanırsa uzayda neler yaşanır?',
    valueTr: 'Merak ve Keşif',
    accent: '#B8A1D9',
    scenes: [
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'curious_lean',
        speaker: 'Toto',
        age34Tr: '3, 2, 1… Roket havalandı! Umi ve Toto uzayda uçuyor!',
        age34En: '3, 2, 1… Blast off! Up to the stars!',
        age57Tr: 'Kaplumbağa Toto elinde minik bir kaşıkla geldi: “Umi, Ay gerçekten ballı peynirden mi?” Astronot Umi gülerek kaskını taktı: “Gidip bakalım!”',
        age57En: 'Toto brings a tiny spoon: “Is the Moon made of honey cheese?” Astronaut Umi smiles: “Let us go check!”',
        interactiveActionTr: 'Roket düğmesine bas ve fırlat!',
        funnyTwistTr: 'Vuuuş! Pencereden kayan yıldızlar el salladı!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        speaker: 'Umi & Toto',
        age34Tr: 'Havada yüzüyoruz! Toto kabuğuyla havada takla attı!',
        age34En: 'We are floating! Wheee!',
        age57Tr: 'Uzay istasyonunda yerçekimi yokmuş! Toto bir anda havada balon gibi süzülüp yavaşça döndü.',
        age57En: 'Zero gravity! Toto floats gently like a happy green balloon and spins in slow motion!',
        interactiveActionTr: 'Süzülen yıldızları yakala!',
        funnyTwistTr: 'Toto’nun kaşığı bile havada vals yaptı!',
      },
      {
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi',
        age34Tr: 'Ay peynir değilmiş ama yumuşacık parlak kumluymuş!',
        age34En: 'The Moon is shiny and sparkly!',
        age57Tr: 'Ay yüzeyine konunca Toto gülümseyerek baktı: “Peynir değilmiş ama ay tozunda dev ayak izleri bırakmak çok eğlenceli!”',
        age57En: 'No cheese—but bouncing in sparkly moon dust and making giant footprints is even better!',
        interactiveActionTr: 'Ay’da dev bir zıplayış yap!',
        funnyTwistTr: 'Umi zıplayınca bulut kadar yükseğe çıktı!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'clap_dance',
        speaker: 'Toto',
        age34Tr: 'Evimize dönelim, akşam sofrasında bu macerayı anlatalım!',
        age34En: 'Time to fly home, space heroes!',
        age57Tr: 'Umi çantasından gerçek peynirli kraker çıkardı; uzay penceresinden Dünya’ya el sallayarak piknik yaptılar.',
        age57En: 'Umi pulls out real cheese crackers from her pack—a space picnic waving at Earth!',
        interactiveActionTr: 'Dünya’ya el salla!',
        funnyTwistTr: 'Ay Dede onlara kocaman göz kırptı!',
      },
    ],
    choices: [
      { id: 'moon_bounce', labelTr: 'Ay’da dev zıplayış yarışı yap!', labelEn: 'Do a giant Moon bounce!', replyTr: 'Hoppala! Gökyüzüne kadar zıpladınız!', replyEn: 'Boing! Highest jump in space!' },
      { id: 'star_picnic', labelTr: 'Yıldızların altında kraker paylaş!', labelEn: 'Share a star picnic!', replyTr: 'Kıtır kıtır! Uzayda en tatlı piknik!', replyEn: 'Yum! Best picnic in the galaxy!' },
    ],
  },
  {
    id: 'firefighter_rainbow_hose',
    professionId: 'firefighter',
    workshopId: 'captain_deck',
    coStarFriendId: 'pipo',
    titleTr: 'İtfaiyeci Umi’nin Gökkuşağı Hortumu',
    titleEn: 'Firefighter Umi’s Rainbow Hose',
    taglineTr: 'Yüksek ağaçta gıdıklanan uçurtmayı köpük gökkuşağıyla kurtaralım!',
    valueTr: 'Cesaret ve Yardımlaşma',
    accent: '#E07A5F',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'joy_bounce',
        speaker: 'Pipo',
        age34Tr: 'Viiiuuu! Rüzgâr uçurtmayı yüksek ağaca çıkardı!',
        age34En: 'Whoosh! The kite is up in the tall tree!',
        age57Tr: 'Pipo’nun renkli uçurtması dev çınar ağacının en üst dalına takıldı; ama hiç korkmaya gerek yok, İtfaiyeci Umi geldi!',
        age57En: 'Pipo’s colorful kite got stuck on the tallest branch—never fear, Firefighter Umi is here!',
        interactiveActionTr: 'İtfaiye zilini çal: Dıngır dıngır!',
        funnyTwistTr: 'Ağaç dalları rüzgârla kıkırdayıp yaprak salladı!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Sarı kaskım tamam! Gökkuşağı köpük hortumu hazır!',
        age34En: 'Yellow helmet on! Rainbow bubbles ready!',
        age57Tr: 'Umi hortumu açınca sıradan su yerine yumuşacık gökkuşağı sabun baloncukları göğe yükseldi!',
        age57En: 'Umi turns on her hose and gentle rainbow soap bubbles float right up to the kite!',
        interactiveActionTr: 'Hortuma dokun, gökkuşağı köpüğü püskürt!',
        funnyTwistTr: 'Köpükler uçurtmayı yastık gibi havalandırdı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Pipo',
        age34Tr: 'İşte iniyor! Uçurtma yumuşacık Pipo’nun eline kondu!',
        age34En: 'Hooray! The kite floats safely down!',
        age57Tr: 'Köpüklerin üstünde süzülen uçurtma hiç yırtılmadan usulca Pipo’nun patilerine indi.',
        age57En: 'Riding the rainbow bubbles, the kite glides gently right back into Pipo’s paws!',
        interactiveActionTr: 'Uçurtmayı yakala!',
        funnyTwistTr: 'Bir köpük Umi’nin burnuna konup “pıt!” diye patladı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Teşekkürler Cesur İtfaiyeci Umi!',
        age34En: 'Thank you, Brave Firefighter Umi!',
        age57Tr: 'Gökyüzünde hem uçurtma hem de gerçek bir gökkuşağı açtı; birlikte başarmak harikaymış!',
        age57En: 'Both the kite and a real rainbow shine in the sky—teamwork saves the day!',
        interactiveActionTr: 'Kahraman alkışı yap!',
        funnyTwistTr: 'Umi kaskını kaldırıp neşeyle selam verdi!',
      },
    ],
    choices: [
      { id: 'big_bubbles', labelTr: 'Dev gökkuşağı baloncukları yap!', labelEn: 'Make giant rainbow bubbles!', replyTr: 'Pıt, pıt! Her yer gökkuşağı rengi oldu!', replyEn: 'Pop, pop! Colorful bubbles everywhere!' },
      { id: 'fly_kite', labelTr: 'Uçurtmayı birlikte uçur!', labelEn: 'Fly the kite together!', replyTr: 'Vuuuş! Uçurtma bulutlara selam verdi!', replyEn: 'Whoosh! Up, up goes the kite!' },
    ],
  },
  {
    id: 'captain_giggle_island',
    professionId: 'captain',
    workshopId: 'captain_deck',
    coStarFriendId: 'toto',
    titleTr: 'Kaptan Umi ve Kıkırdak Adası',
    titleEn: 'Captain Umi & Giggle Island',
    taglineTr: 'Deniz kabuklarının şarkı mırıldandığı gizemli adaya yelken açıyoruz!',
    valueTr: 'Keşif ve Dinleme',
    accent: '#6BA3BE',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Kaptan Umi dürbünden baktı: İleride bir yunus zıplıyor!',
        age34En: 'Captain Umi looks ahead: A jumping dolphin!',
        age57Tr: 'Gökkuşağı Denizi’nde Kaptan Umi dürbününü uzattı; neşeli bir yunus gemilerine yol gösteriyordu.',
        age57En: 'On the Rainbow Sea, Captain Umi spots a playful dolphin guiding their wooden ship!',
        interactiveActionTr: 'Dürbüne dokun ve adayı bul!',
        funnyTwistTr: 'Yunus havada takla atıp su damlalarıyla gülümsedi!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Toto',
        age34Tr: 'Dümeni sağa çevir, sola çevir! Dalgalar şarkı söylüyor!',
        age34En: 'Turn the wheel! The waves are singing!',
        age57Tr: 'Toto kaptan dümenini çevirdikçe gemi yumuşak dalgalarda beşik gibi sallanıyordu.',
        age57En: 'Toto steers the big wheel while gentle waves rock the boat in a happy rhythm.',
        interactiveActionTr: 'Gemi dümenini çevir!',
        funnyTwistTr: 'Yelken rüzgârla şişip “Pufff!” diye gülümsedi!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi & Toto',
        age34Tr: 'Kıkırdak Adası’ndayız! Deniz kabuğu kulağımıza şarkı fısıldadı!',
        age34En: 'Giggle Island! The seashell sings a song!',
        age57Tr: 'Altın kumlu adada kulağa yaklaştırılan her deniz kabuğu komik bir melodi mırıldanıyormuş!',
        age57En: 'On Giggle Island, every seashell hums a silly, cheerful tune when you listen closely!',
        interactiveActionTr: 'Deniz kabuğunu dinle!',
        funnyTwistTr: 'Kabuktan çıkan melodi Toto’yu dansa kaldırdı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'En güzel hazine müzik ve dostlukmuş!',
        age34En: 'The best treasure is friendship!',
        age57Tr: 'Kaptan Umi haritaya kalp çizdi: Kıkırdak Adası’nın hazinesi altın değil, kahkahaymış!',
        age57En: 'Captain Umi draws a heart on the map: the real treasure is laughter with friends!',
        interactiveActionTr: 'Kaptan selamı ver!',
        funnyTwistTr: 'Yunus geminin yanında alkış tuttu!',
      },
    ],
    choices: [
      { id: 'follow_dolphin', labelTr: 'Neşeli yunusu takip et!', labelEn: 'Follow the happy dolphin!', replyTr: 'Yunus bizi doğrudan gökkuşağı koyuna götürdü!', replyEn: 'Straight to Rainbow Cove!' },
      { id: 'shell_song', labelTr: 'Deniz kabuğu korosu kur!', labelEn: 'Start a seashell choir!', replyTr: 'La la la! Bütün plaj şarkı söylüyor!', replyEn: 'La la la! Musical seashells!' },
    ],
  },
  {
    id: 'gardener_giant_sunflower',
    professionId: 'gardener',
    workshopId: 'warm_bakery',
    coStarFriendId: 'lulu',
    titleTr: 'Bahçıvan Umi’nin Göğe Uzanan Ayçiçeği',
    titleEn: 'Gardener Umi’s Giant Sunflower',
    taglineTr: 'Minik bir tohuma şarkı söylersen ne kadar büyüyebilir?',
    valueTr: 'Sabır ve Doğa Sevgisi',
    accent: '#81B29A',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Bahçıvan Umi toprağa minik bir tohum ekti. Şırıl şırıl su!',
        age34En: 'Gardener Umi plants a tiny seed! Splash, water!',
        age57Tr: 'Umi hasır şapkasını taktı, küçücük bir ayçiçeği tohumunu toprağa sevgiyle yerleştirdi.',
        age57En: 'Wearing her straw hat, Gardener Umi tucks a tiny sunflower seed into the warm soil.',
        interactiveActionTr: 'Tohumu sula!',
        funnyTwistTr: 'Topraktan minicik bir yeşil filiz “Merhaba!” diye kafasını uzattı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Lulu',
        age34Tr: 'Şarkı söyledikçe çiçek büyüdü, büyüdü, bulutlara uzandı!',
        age34En: 'Sing a song! Grow, grow, tall flower!',
        age57Tr: 'Baykuş Lulu kanat çırpıp şarkı söyledikçe ayçiçeği “Büyüdü, büyüdü…” fırının çatısını bile geçti!',
        age57En: 'As Lulu sings, the sunflower grows taller and taller—right past the bakery roof!',
        interactiveActionTr: 'Çiçeğe güneş ışığı gönder!',
        funnyTwistTr: 'Ayçiçeğinin yaprakları neşeyle alkış çaldı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi & Lulu',
        age34Tr: 'Kocaman sarı çiçek açtı! Kelebekler dansa geldi!',
        age34En: 'A giant yellow flower! Butterflies are dancing!',
        age57Tr: 'Güneş gibi parlayan dev ayçiçeğinin yapraklarında mavi kelebekler ve uğur böcekleri piknik kurdu.',
        age57En: 'Butterflies and ladybugs gather for a joyful sunny picnic on the giant golden petals!',
        interactiveActionTr: 'Kelebekleri selamla!',
        funnyTwistTr: 'Bir kelebek Umi’nin hasır şapkasına kondu!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        speaker: 'Umi',
        age34Tr: 'Sabırla bakınca en küçük tohum bile mucize olur!',
        age34En: 'Little seeds grow with love and patience!',
        age57Tr: 'Umi gülümsedi: “Su, güneş, sabır ve biraz da şarkı — doğanın en güzel tarifi!”',
        age57En: '“Water, sunshine, patience, and a song—nature’s best recipe!” smiles Umi.',
        interactiveActionTr: 'Doğa kalbini parlat!',
        funnyTwistTr: 'Ayçiçeği güneşe bakıp kocaman gülümsedi!',
      },
    ],
    choices: [
      { id: 'sing_louder', labelTr: 'Tohuma neşeli bir şarkı söyle!', labelEn: 'Sing a happy song!', replyTr: 'Filiz müziği duyunca iki kat hızlı büyüdü!', replyEn: 'The sprout loves your music!' },
      { id: 'butterfly_party', labelTr: 'Kelebekleri bahçeye davet et!', labelEn: 'Invite the butterflies!', replyTr: 'Pır pır! Bahçe rengârenk kanatlarla doldu!', replyEn: 'Flutter, flutter! Colorful garden!' },
    ],
  },
  {
    id: 'musician_forest_band',
    professionId: 'musician',
    workshopId: 'cozy_clinic',
    coStarFriendId: 'pipo',
    titleTr: 'Şef Umi ve Orman Ritim Orkestrası',
    titleEn: 'Conductor Umi’s Forest Band',
    taglineTr: 'Tencere kapağı, yağmur damlası ve Toto’nun kabuğuyla en komik konser!',
    valueTr: 'İş Birliği ve Ritim',
    accent: '#F2CC8F',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Şef Umi bagetini salladı: Bir, iki, üç… Müzik başlasın!',
        age34En: 'Conductor Umi waves the baton: One, two, three!',
        age57Tr: 'Konser başlamak üzereydi ama enstrüman sandığı kayıptı! Şef Umi gülümsedi: “Etrafımızdaki her şey müzik yapabilir!”',
        age57En: 'Oh no, the instrument box is missing! Conductor Umi grins: “Everything around us can make music!”',
        interactiveActionTr: 'Sihirli bageti salla!',
        funnyTwistTr: 'Bagetin ucundan altın müzik notaları fışkırdı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Pipo',
        age34Tr: 'Pipo tahta kaşıkla ritim tuttu: Tık-tak, tık-tak!',
        age34En: 'Pipo taps wooden spoons: Tap-tap, tap-tap!',
        age57Tr: 'Pipo iki tahta kaşıkla “Tık-tak!”, Toto kabuğuna yumuşacık vurup “Dum-dum!”, Lulu ise “Cik-cik!” korosunu başlattı.',
        age57En: 'Pipo taps spoons “Click-clack!”, Toto drums “Boom-boom!”, and Lulu sings the melody!',
        interactiveActionTr: 'Ritim tut: Alkış, alkış!',
        funnyTwistTr: 'Ağaçtaki sincaplar bile ritme uyup zıpladı!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Herkes aynı anda çalınca orman dans pistine döndü!',
        age34En: 'The whole forest is dancing!',
        age57Tr: 'Şef Umi hızlanınca hepsi kıkırdayarak hızlandı, yavaşlayınca fısıltı gibi tatlı bir ninni çaldılar.',
        age57En: 'Fast and giggly, then slow and gentle—the funniest, sweetest forest concert ever!',
        interactiveActionTr: 'Konseri hızlandır!',
        funnyTwistTr: 'Rüzgâr çanı kendi kendine alkış melodisi çaldı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        speaker: 'Umi',
        age34Tr: 'Bravo orkestra! Birlikte müzik yapmak harika!',
        age34En: 'Bravo, band! Music is better together!',
        age57Tr: 'Konser sonunda herkes eğilip selam verdi; en güzel orkestra birlikte gülen dostlarmış!',
        age57En: 'They take a big bow—the best orchestra is friends making music together!',
        interactiveActionTr: 'Büyük final selamı ver!',
        funnyTwistTr: 'Gökyüzünden renkli konfeti yıldızları yağdı!',
      },
    ],
    choices: [
      { id: 'fast_beat', labelTr: 'Hızlı ve zıplatan ritim çal!', labelEn: 'Play a fast bouncy beat!', replyTr: 'Hoppala! Herkes gülerek zıplıyor!', replyEn: 'Bouncy beat! Everyone is jumping!' },
      { id: 'soft_lullaby', labelTr: 'Yumuşacık yıldız melodisi çal!', labelEn: 'Play a gentle star tune!', replyTr: 'Pırıl pırıl, ne kadar huzurlu bir melodi!', replyEn: 'So calm and sparkly!' },
    ],
  },
  {
    id: 'architect_pillow_tower',
    professionId: 'architect',
    workshopId: 'star_station',
    coStarFriendId: 'toto',
    titleTr: 'Mimar Umi’nin Bulut Köprüsü',
    titleEn: 'Inventor Umi’s Cloud Bridge',
    taglineTr: 'Toto’yu Baykuş Lulu’nun ağaç evine çıkaracak en eğlenceli köprü!',
    valueTr: 'Azim ve Problem Çözme',
    accent: '#F2CC8F',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'curious_lean',
        speaker: 'Toto',
        age34Tr: 'Toto ağaç evine çıkmak istiyor ama merdiven çok yüksek!',
        age34En: 'Toto wants to visit the treehouse!',
        age57Tr: 'Baykuş Lulu resim sergisi açmış ama Kaplumbağa Toto yüksek ağaç evine çıkamıyor. Mimar Umi plan rulosunu açtı!',
        age57En: 'Lulu’s art show is up in the treehouse, and Toto needs a clever way up. Inventor Umi unrolls her blueprint!',
        interactiveActionTr: 'Plan rulosunu aç ve çiz!',
        funnyTwistTr: 'Plan kâğıdında yıldızlı bir kaydırak parladı!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi',
        age34Tr: 'Blokları üst üste dizelim… Eyvah, sallandı! Tekrar deneyelim!',
        age34En: 'Stack the blocks… Oops, wobbly! Try again!',
        age57Tr: 'İlk kule biraz yamuk olup “Löp!” diye yumuşacık minderlere devrildi; Umi ile Toto gülüp “Daha sağlamını yaparız!” dedi.',
        age57En: 'The first tower wobbles and tumbles onto soft pillows! Umi and Toto laugh: “Let us try again!”',
        interactiveActionTr: 'Geniş taban bloğunu yerleştir!',
        funnyTwistTr: 'Altı geniş olunca köprü kaya gibi sağlam durdu!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        speaker: 'Toto',
        age34Tr: 'Başardık! Gökkuşağı rampasından Toto rahatça çıktı!',
        age34En: 'We did it! Up goes happy Toto!',
        age57Tr: 'Yumuşak eğimli gökkuşağı rampası bitince Toto ağır ağır ama gururla yukarı çıktı; Lulu kapıda alkışlıyordu!',
        age57En: 'With a gentle rainbow ramp, Toto walks right up to the treehouse while Lulu cheers!',
        interactiveActionTr: 'Toto’yu rampadan yürüt!',
        funnyTwistTr: 'Köprüden geçerken her basamak “Do-Re-Mi!” diye ses çıkardı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Harika Mimar Umi! Deneyince her şeyi başarırız!',
        age34En: 'Great job, Inventor Umi! Try, try again!',
        age57Tr: 'Lulu’nun sergisini birlikte gezdiler; hata yapınca gülüp yeniden denemek en büyük mucit sırrıymış!',
        age57En: 'Laughing at wobbly tries and building again is the greatest inventor secret!',
        interactiveActionTr: 'Mucit alkışı yap!',
        funnyTwistTr: 'Toto aşağı inerken gökkuşağı kaydırağından kaydı!',
      },
    ],
    choices: [
      { id: 'musical_ramp', labelTr: 'Müzikli gökkuşağı rampası yap!', labelEn: 'Build a musical rainbow ramp!', replyTr: 'Do-Re-Mi! Her adımda şarkı çalan köprü!', replyEn: 'A singing rainbow bridge!' },
      { id: 'bubble_lift', labelTr: 'Yumuşak bulut asansörü kur!', labelEn: 'Build a soft cloud lift!', replyTr: 'Vuuuş! Bulut asansörü Toto’yu puf diye çıkardı!', replyEn: 'Floating up on a cozy cloud!' },
    ],
  },
]);

/**
 * ID ile meslek hikâyesi getirir.
 * @param {string} id
 */
function getProfessionTaleById(id) {
  return PROFESSION_TALES_8.find((t) => t.id === id) || PROFESSION_TALES_8[0];
}

/**
 * 8 meslek hikâyesinin her biri için 320×240 kitap kapağı madalyonu SVG üretir (görsel içi metin yok).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderTaleIllustrationBadgeSvg(taleId, { uid = 'tcover' } = {}) {
  const tale = getProfessionTaleById(taleId);
  const u = `${uid}_${tale.id}`;

  let motif = '';
  switch (tale.id) {
    case 'chef_bouncing_cake':
      motif = `<path d="M108 156 C108 118 212 118 212 156 L202 190 L118 190 Z" fill="#E89A84"/><path d="M102 150 C118 128 140 142 160 128 C180 142 202 128 218 150 C200 164 120 164 102 150 Z" fill="#FFFDF7"/><circle cx="160" cy="108" r="16" fill="#E07A5F"/>`;
      break;
    case 'vet_sneezing_pipo':
      motif = `<path d="M112 168 C108 120 156 96 196 112 C220 122 228 152 216 176 C182 188 134 188 112 168 Z" fill="#8C6B54"/><path d="M180 128 C206 126 226 146 218 172 C200 182 180 176 174 158 Z" fill="#F4DFC1"/><circle cx="222" cy="158" r="5" fill="#3D322C"/><path d="M242 116 Q246 102 250 116 Q264 120 250 124 Q246 138 242 124 Q228 120 242 116 Z" fill="#F2CC8F"/>`;
      break;
    case 'astronaut_cheese_moon':
      motif = `<circle cx="160" cy="122" r="58" fill="#F2CC8F"/><circle cx="138" cy="104" r="12" fill="#E3B46C" stroke="none"/><circle cx="184" cy="136" r="9" fill="#E3B46C" stroke="none"/><path d="M72 86 Q76 74 80 86 Q92 90 80 94 Q76 106 72 94 Q60 90 72 86 Z" fill="#B8A1D9"/>`;
      break;
    case 'firefighter_rainbow_hose':
      motif = `<path d="M88 168 C98 96 222 96 232 168" fill="none" stroke="#E07A5F" stroke-width="14"/><path d="M104 168 C112 112 208 112 216 168" fill="none" stroke="#F2CC8F" stroke-width="13"/><path d="M120 168 C126 128 194 128 200 168" fill="none" stroke="#6BA3BE" stroke-width="12"/><path d="M160 64 L182 92 L160 120 L138 92 Z" fill="#81B29A"/>`;
      break;
    case 'captain_giggle_island':
      motif = `<path d="M88 144 L232 144 L208 180 L112 180 Z" fill="#FFFDF7"/><path d="M160 66 L122 144 L198 144 Z" fill="#6BA3BE"/><path d="M76 184 C120 172 200 194 244 182" fill="none" stroke="#6BA3BE" stroke-width="6"/>`;
      break;
    case 'gardener_giant_sunflower':
      motif = `<path d="M160 124 L160 194" fill="none" stroke="#81B29A" stroke-width="8"/><path d="M160 108 C132 62 188 62 160 108 C206 80 206 136 160 108 C188 154 132 154 160 108 C114 136 114 80 160 108 Z" fill="#F2CC8F"/><circle cx="160" cy="108" r="22" fill="#8C5B3C"/>`;
      break;
    case 'musician_forest_band':
      motif = `<path d="M126 160 L126 88 L200 72 L200 144" fill="none" stroke-width="7"/><path d="M126 102 L200 86" fill="none" stroke-width="7"/><circle cx="110" cy="164" r="18" fill="#B8A1D9"/><circle cx="184" cy="148" r="18" fill="#E07A5F"/>`;
      break;
    case 'architect_pillow_tower':
    default:
      motif = `<rect x="100" y="144" width="56" height="44" rx="8" fill="#E07A5F"/><rect x="164" y="144" width="56" height="44" rx="8" fill="#6BA3BE"/><rect x="128" y="102" width="64" height="42" rx="8" fill="#81B29A"/><path d="M132 102 L160 62 L188 102 Z" fill="#F2CC8F"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="Hikâye Kapağı: ${tale.titleTr}" data-tale-id="${tale.id}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="12" y="12" width="296" height="216" rx="28" fill="#FFFDF7"/>
      <rect x="24" y="24" width="272" height="192" rx="20" fill="${tale.accent}" fill-opacity="0.16" stroke="${tale.accent}" stroke-width="2.4" stroke-dasharray="8 6"/>
      ${motif}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PROFESSION_TALES_PACK15 = {
    PROFESSION_TALES_8,
    getProfessionTaleById,
    renderTaleIllustrationBadgeSvg,
  };
}

})();
// ---- 40-giris-ve-acilis-ekrani-v2 (splash-storybook-hero.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 40
 * Sinematik Giriş (Splash) & Karşılama Sahnesi UI Kiti v2 (10 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech guaj derinliği
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.042 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="atop"/>
  </filter>
`;

const SPLASH_BACKDROPS_4 = [
  {
    id: 'splash_morning_meadow',
    tr: 'Sabah Güneşi Açılış',
    en: 'Morning Sun Splash',
    timeOfDay: 'morning',
    greetingTr: 'Günaydın! Yeni bir masal başlıyor.',
    accent: '#E89B62',
    noteFreq: 523.25,
    svgFile: 'splash-backdrop-morning-meadow.svg',
  },
  {
    id: 'splash_day_rainbow',
    tr: 'Gökkuşağı Gündüz Açılış',
    en: 'Daytime Rainbow Splash',
    timeOfDay: 'day',
    greetingTr: 'Hoş geldin! Boyamaya ve keşfetmeye hazır mısın?',
    accent: '#6FA9C8',
    noteFreq: 587.33,
    svgFile: 'splash-backdrop-day-rainbow.svg',
  },
  {
    id: 'splash_sunset_lanterns',
    tr: 'Altın Akşam Fenerleri',
    en: 'Golden Sunset Lanterns',
    timeOfDay: 'sunset',
    greetingTr: 'İyi akşamlar! Sakin bir hikâye seçelim.',
    accent: '#D97C64',
    noteFreq: 659.25,
    svgFile: 'splash-backdrop-sunset-lanterns.svg',
  },
  {
    id: 'splash_night_lullaby',
    tr: 'Yıldızlı Ninni Açılış',
    en: 'Starry Lullaby Splash',
    timeOfDay: 'night',
    greetingTr: 'İyi geceler! Uyku yıldızları bizi bekliyor.',
    accent: '#8D86C9',
    noteFreq: 440.0,
    svgFile: 'splash-backdrop-night-lullaby.svg',
  },
];

const SPLASH_BRAND_ELEMENTS_6 = [
  {
    id: 'brand_wordmark_emblem',
    tr: 'Boya · Duy · Söyle Masal Amblemi',
    en: 'Storybook Brand Emblem Crest',
    role: 'header_emblem',
    svgFile: 'splash-brand-wordmark-emblem.svg',
  },
  {
    id: 'welcome_bobo_wave',
    tr: 'El Sallayan Karşılama Umi',
    en: 'Welcoming Waving Umi',
    role: 'hero_mascot',
    svgFile: 'splash-welcome-bobo-wave.svg',
  },
  {
    id: 'welcome_friends_arch',
    tr: 'Umi & Dostlar Karşılama Kemeri',
    en: 'Friends Welcome Arch',
    role: 'welcome_vignette',
    svgFile: 'splash-welcome-friends-arch.svg',
  },
  {
    id: 'welcome_cta_ribbon',
    tr: 'Dokunsal Başla Kurdele Çerçevesi',
    en: 'Tactile Start Ribbon Frame',
    role: 'cta_ornament',
    svgFile: 'splash-welcome-cta-ribbon.svg',
  },
  {
    id: 'loading_cloud_balloon',
    tr: 'Yumuşak Yükleme Bulut Balonu',
    en: 'Gentle Loading Cloud Balloon',
    role: 'loading_state',
    svgFile: 'splash-loading-cloud-balloon.svg',
  },
  {
    id: 'sound_chime_crest',
    tr: 'Ses & Müzik Hoş Geldin Rozeti',
    en: 'Warm Audio Chime Crest',
    role: 'audio_hint',
    svgFile: 'splash-sound-chime-crest.svg',
  },
];

function renderSplashBackdropSvg(id, uid = 'sp40') {
  const u = `${uid}_${id}`;
  const palettes = {
    splash_morning_meadow: {
      sky1: '#BCE3F2',
      sky2: '#F6E8CF',
      sky3: '#FFF7E8',
      orb: '#FBE08C',
      orbGlow: '#FFF5C4',
      hillFar: '#B7D4B2',
      hillMid: '#98C49B',
      hillNear: '#7CAF85',
      path: '#F7E7CD',
      roof1: '#E28164',
      roof2: '#99B8D4',
      windowGlow: '#FFF4C8',
      isNight: false,
      hasRainbow: false,
      hasLanterns: false,
    },
    splash_day_rainbow: {
      sky1: '#8EC6E2',
      sky2: '#CDE9F4',
      sky3: '#FFFBF2',
      orb: '#FDE185',
      orbGlow: '#FFF9D6',
      hillFar: '#A9CFA8',
      hillMid: '#8AB98F',
      hillNear: '#74A97E',
      path: '#F9EBD2',
      roof1: '#E07A5F',
      roof2: '#B59AD4',
      windowGlow: '#FFF7D9',
      isNight: false,
      hasRainbow: true,
      hasLanterns: false,
    },
    splash_sunset_lanterns: {
      sky1: '#9E93C2',
      sky2: '#E7A892',
      sky3: '#F9DFBA',
      orb: '#F7B776',
      orbGlow: '#FDE4BA',
      hillFar: '#9AA89B',
      hillMid: '#7D9685',
      hillNear: '#658071',
      path: '#EBD3B4',
      roof1: '#C96D5A',
      roof2: '#8978A8',
      windowGlow: '#FFE394',
      isNight: false,
      hasRainbow: false,
      hasLanterns: true,
    },
    splash_night_lullaby: {
      sky1: '#354166',
      sky2: '#4E5D8A',
      sky3: '#747FA8',
      orb: '#F8E7AF',
      orbGlow: '#FFF4CC',
      hillFar: '#4E6375',
      hillMid: '#3F5666',
      hillNear: '#334857',
      path: '#7B8B99',
      roof1: '#8D6982',
      roof2: '#64769E',
      windowGlow: '#FFE18C',
      isNight: true,
      hasRainbow: false,
      hasLanterns: true,
    },
  };

  const p = palettes[id] || palettes.splash_day_rainbow;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
    <defs>
      ${PAPER_FILTER(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${p.sky1}"/>
        <stop offset="56%" stop-color="${p.sky2}"/>
        <stop offset="100%" stop-color="${p.sky3}"/>
      </linearGradient>
      <radialGradient id="${u}_orb" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${p.orbGlow}" stop-opacity="0.95"/>
        <stop offset="52%" stop-color="${p.orb}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${p.orb}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${u}_mist" cx="50%" cy="100%" r="72%">
        <stop offset="0%" stop-color="#FFFDF8" stop-opacity="${p.isNight ? '0.08' : '0.42'}"/>
        <stop offset="100%" stop-color="#FFFDF8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke-linecap="round" stroke-linejoin="round">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>

      <!-- Göksel ışık halkası -->
      <circle cx="1010" cy="148" r="185" fill="url(#${u}_orb)"/>
      ${
        p.isNight
          ? `<path d="M1020 96 C978 102 958 148 978 184 C996 216 1044 218 1068 186 C1038 194 1006 176 1002 146 C998 122 1006 106 1020 96 Z" fill="${p.orb}" stroke="#3D322C" stroke-width="4.5"/>
             <g fill="#FFF5CC">
               <circle cx="190" cy="106" r="4.5"/><circle cx="318" cy="76" r="3.2"/><circle cx="484" cy="120" r="4"/>
               <circle cx="712" cy="84" r="3.5"/><circle cx="842" cy="134" r="4.5"/><circle cx="1156" cy="96" r="3.8"/>
               <path d="M254 148 L259 162 L273 166 L259 170 L254 184 L249 170 L235 166 L249 162 Z"/>
               <path d="M778 126 L782 138 L794 142 L782 146 L778 158 L774 146 L762 142 L774 138 Z"/>
             </g>`
          : `<circle cx="1010" cy="148" r="56" fill="${p.orb}" stroke="#3D322C" stroke-width="4.5"/>`
      }

      ${
        p.hasRainbow
          ? `<g fill="none" opacity="0.62">
               <path d="M120 490 C280 140 1000 140 1160 490" stroke="#EA8A74" stroke-width="24"/>
               <path d="M148 498 C300 176 980 176 1132 498" stroke="#F6D082" stroke-width="22"/>
               <path d="M174 506 C318 212 962 212 1106 506" stroke="#8BC29E" stroke-width="20"/>
               <path d="M198 514 C336 246 944 246 1082 514" stroke="#85B8D8" stroke-width="18"/>
             </g>`
          : ''
      }

      <!-- Yumuşak guaj bulutlar -->
      <g fill="${p.isNight ? '#6E7BA3' : '#FFFDF8'}" stroke="#3D322C" stroke-width="4" opacity="${p.isNight ? '0.68' : '0.94'}">
        <path d="M106 168 C98 134 138 112 178 122 C202 92 264 96 282 128 C320 124 344 156 328 184 C312 202 134 202 106 168 Z"/>
        <path d="M518 118 C512 94 542 78 572 86 C590 64 636 66 650 92 C678 88 696 112 684 132 C672 146 538 146 518 118 Z"/>
        <path d="M1086 246 C1080 220 1112 204 1144 212 C1162 190 1208 194 1222 218 C1248 216 1266 240 1252 260 C1238 274 1104 274 1086 246 Z"/>
      </g>

      <!-- Uzak tepeler & masal kasabası silüeti -->
      <path d="M-20 468 C220 356 460 398 710 368 C940 340 1120 392 1300 442 L1300 720 L-20 720 Z" fill="${p.hillFar}" stroke="#3D322C" stroke-width="4.5"/>
      <rect width="1280" height="500" fill="url(#${u}_mist)"/>

      <!-- Sol masal atölye kulübesi -->
      <g stroke="#3D322C" stroke-width="4.5">
        <path d="M148 398 L224 328 L300 398 Z" fill="${p.roof1}"/>
        <rect x="166" y="398" width="116" height="92" rx="10" fill="${p.isNight ? '#C8C5D6' : '#FFF8EC'}"/>
        <rect x="208" y="432" width="32" height="58" rx="14" fill="#81B29A"/>
        <circle cx="224" cy="374" r="14" fill="${p.windowGlow}"/>
        <rect x="256" y="338" width="20" height="36" rx="5" fill="#D5A67E"/>
      </g>

      <!-- Sağ masal kulesi & kitaplık evi -->
      <g stroke="#3D322C" stroke-width="4.5">
        <path d="M976 382 L1054 308 L1132 382 Z" fill="${p.roof2}"/>
        <rect x="996" y="382" width="116" height="104" rx="10" fill="${p.isNight ? '#C5C3D6' : '#FFF8EC'}"/>
        <rect x="1020" y="408" width="28" height="32" rx="8" fill="${p.windowGlow}"/>
        <rect x="1062" y="408" width="28" height="32" rx="8" fill="${p.windowGlow}"/>
        <path d="M1054 274 L1054 310" stroke="#3D322C" stroke-width="4"/>
        <polygon points="1054,274 1094,286 1054,298" fill="#F4C76E"/>
      </g>

      <!-- Orta tepe & ağaçlar -->
      <path d="M-20 524 C280 436 620 462 960 448 C1100 442 1210 472 1300 508 L1300 720 L-20 720 Z" fill="${p.hillMid}" stroke="#3D322C" stroke-width="5"/>

      <!-- Sol & sağ organik masal ağaçları -->
      <g stroke="#3D322C" stroke-width="4.5">
        <path d="M94 548 L94 470" stroke-width="9"/>
        <circle cx="94" cy="442" r="46" fill="${p.isNight ? '#4F7269' : '#7DB38A'}"/>
        <circle cx="62" cy="462" r="30" fill="${p.isNight ? '#43655D' : '#8FC197'}"/>
        <circle cx="126" cy="464" r="28" fill="${p.isNight ? '#597C72' : '#9ACA9E'}"/>

        <path d="M1182 544 L1182 464" stroke-width="9"/>
        <circle cx="1182" cy="436" r="48" fill="${p.isNight ? '#4D6D67' : '#7CB289'}"/>
        <circle cx="1148" cy="458" r="30" fill="${p.isNight ? '#5C7B73' : '#96C79C'}"/>
        <circle cx="1216" cy="460" r="28" fill="${p.isNight ? '#42605A' : '#87BC92'}"/>
      </g>

      <!-- Ön plan çayır & kıvrılan masal patikası -->
      <path d="M-20 578 C320 510 960 510 1300 578 L1300 720 L-20 720 Z" fill="${p.hillNear}" stroke="#3D322C" stroke-width="5"/>
      <path d="M460 720 C510 640 554 584 640 532 C682 532 710 540 732 552 C706 604 756 664 832 720 Z" fill="${p.path}" stroke="#3D322C" stroke-width="4.5"/>

      <!-- Kıyı çiçekleri -->
      <g stroke="#3D322C" stroke-width="3">
        <circle cx="242" cy="618" r="10" fill="#F4A3B3"/><circle cx="242" cy="618" r="4" fill="#FCE08E" stroke="none"/>
        <circle cx="308" cy="648" r="9" fill="#FFFDF8"/><circle cx="308" cy="648" r="4" fill="#F4C76E" stroke="none"/>
        <circle cx="968" cy="624" r="10" fill="#F6D082"/><circle cx="968" cy="624" r="4" fill="#E07A5F" stroke="none"/>
        <circle cx="1044" cy="652" r="9" fill="#C4B1DF"/><circle cx="1044" cy="652" r="4" fill="#FFFDF8" stroke="none"/>
      </g>

      ${
        p.hasLanterns
          ? `<g>
               <path d="M126 426 Q640 520 1154 426" fill="none" stroke="#3D322C" stroke-width="3.5" opacity="0.72"/>
               <circle cx="290" cy="462" r="16" fill="#FFE38E" opacity="0.35"/>
               <circle cx="290" cy="462" r="9" fill="#FCE08E" stroke="#3D322C" stroke-width="3"/>
               <circle cx="480" cy="482" r="16" fill="#F4A3B3" opacity="0.35"/>
               <circle cx="480" cy="482" r="9" fill="#F7B7C2" stroke="#3D322C" stroke-width="3"/>
               <circle cx="800" cy="482" r="16" fill="#FFE38E" opacity="0.35"/>
               <circle cx="800" cy="482" r="9" fill="#FCE08E" stroke="#3D322C" stroke-width="3"/>
               <circle cx="990" cy="462" r="16" fill="#9BC9B8" opacity="0.35"/>
               <circle cx="990" cy="462" r="9" fill="#A9D7C7" stroke="#3D322C" stroke-width="3"/>
             </g>`
          : ''
      }
    </g>
  </svg>`;
}

function renderSplashBrandElementSvg(id, uid = 'sb40') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'brand_wordmark_emblem':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" width="640" height="220" role="img" aria-label="Boya Duy Söyle Masal Amblemi">
        <defs>
          ${PAPER_FILTER(u)}
          <linearGradient id="${u}_plaque" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="100%" stop-color="#F7E8D0"/>
          </linearGradient>
        </defs>
        <g filter="url(#${u}_paper)" stroke-linecap="round" stroke-linejoin="round">
          <!-- Arkadaki pastel gökkuşağı tacı -->
          <path d="M170 96 C210 18 430 18 470 96" fill="none" stroke="#E58367" stroke-width="18" opacity="0.85"/>
          <path d="M192 98 C228 38 412 38 448 98" fill="none" stroke="#F4C76E" stroke-width="16" opacity="0.9"/>
          <path d="M214 100 C246 58 394 58 426 100" fill="none" stroke="#82B696" stroke-width="14" opacity="0.9"/>
          <!-- Ana masal plakası -->
          <rect x="44" y="66" width="552" height="122" rx="42" fill="url(#${u}_plaque)" stroke="#3D322C" stroke-width="6"/>
          <rect x="58" y="80" width="524" height="94" rx="32" fill="none" stroke="#E4CEB2" stroke-width="3" stroke-dasharray="10 8"/>
          <!-- Sol boya fırçası -->
          <g transform="translate(86 96)">
            <path d="M12 52 L44 16 L54 26 L22 62 Z" fill="#E8B478" stroke="#3D322C" stroke-width="4"/>
            <path d="M44 16 C52 2 70 2 70 16 C66 26 58 28 54 26 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
          </g>
          <!-- Sağ müzik notası & yıldız -->
          <g transform="translate(500 94)">
            <circle cx="16" cy="48" r="11" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
            <path d="M26 46 L26 12 L52 6 L52 38" fill="none" stroke="#3D322C" stroke-width="4.5"/>
            <circle cx="42" cy="40" r="10" fill="#6FA9C8" stroke="#3D322C" stroke-width="4"/>
          </g>
          <!-- Başlık -->
          <text x="320" y="132" text-anchor="middle" fill="#3D322C" font-family="Outfit, system-ui, sans-serif" font-weight="700" font-size="42" letter-spacing="-0.5">Boya · Duy · Söyle</text>
          <text x="320" y="160" text-anchor="middle" fill="#7C6456" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="600" font-size="16" letter-spacing="1.4">MASAL KASABASI &amp; YARATICI OYUN</text>
        </g>
      </svg>`;

    case 'welcome_bobo_wave':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340" width="320" height="340" role="img" aria-label="Karşılama Umi">
        <defs>
          ${PAPER_FILTER(u)}
          <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EAA766"/>
            <stop offset="100%" stop-color="#D08244"/>
          </linearGradient>
        </defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="160" cy="310" rx="88" ry="16" fill="#3D322C" opacity="0.14" stroke="none"/>
          <!-- Kulaklar -->
          <path d="M114 96 C92 38 122 24 142 74 Z" fill="url(#${u}_fur)"/>
          <path d="M118 88 C106 54 122 44 134 76 Z" fill="#FFF3DC" stroke-width="4"/>
          <path d="M206 96 C228 38 198 24 178 74 Z" fill="url(#${u}_fur)"/>
          <path d="M202 88 C214 54 198 44 186 76 Z" fill="#FFF3DC" stroke-width="4"/>
          <!-- Ressam beresi -->
          <path d="M112 78 C126 36 206 36 216 78 C186 90 138 90 112 78 Z" fill="#E07A5F"/>
          <path d="M162 46 C164 32 174 30 178 38" fill="none"/>
          <!-- Gövde & önlük -->
          <path d="M98 286 C94 214 118 176 160 176 C202 176 226 214 222 286 C192 302 128 302 98 286 Z" fill="url(#${u}_fur)"/>
          <path d="M122 288 C122 228 136 202 160 202 C184 202 198 228 198 288 C176 298 144 298 122 288 Z" fill="#85B89E"/>
          <rect x="142" y="236" width="36" height="28" rx="10" fill="#FFF5E2" stroke-width="4"/>
          <!-- Sağ el sallayan kol -->
          <path d="M214 212 C248 188 268 156 260 134 C252 118 232 124 226 144 C222 160 208 182 196 192" fill="url(#${u}_fur)"/>
          <!-- Sol elinde fırça -->
          <path d="M106 216 C76 224 62 246 74 260 C86 270 108 256 116 244" fill="url(#${u}_fur)"/>
          <path d="M68 258 L38 198 L48 192 L78 252 Z" fill="#F2CC8F" stroke-width="4.5"/>
          <path d="M38 198 C28 178 44 166 56 178 C58 186 52 194 48 192 Z" fill="#6FA9C8" stroke-width="4.5"/>
          <!-- Baş -->
          <path d="M98 134 C98 76 222 76 222 134 C222 184 194 202 160 202 C126 202 98 184 98 134 Z" fill="url(#${u}_fur)"/>
          <path d="M130 156 C138 136 182 136 190 156 C192 180 176 192 160 192 C144 192 128 180 130 156 Z" fill="#FFF4E0" stroke-width="4.5"/>
          <!-- Gözler, allık ve sıcak gülüş -->
          <circle cx="134" cy="130" r="10" fill="#3D322C" stroke="none"/>
          <circle cx="130" cy="126" r="3.5" fill="#FFFDF8" stroke="none"/>
          <circle cx="186" cy="130" r="10" fill="#3D322C" stroke="none"/>
          <circle cx="182" cy="126" r="3.5" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="116" cy="150" rx="11" ry="6.5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <ellipse cx="204" cy="150" rx="11" ry="6.5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <path d="M152 152 C156 146 164 146 168 152 C164 160 156 160 152 152 Z" fill="#3D322C" stroke="none"/>
          <path d="M144 168 Q160 184 176 168" fill="none" stroke-width="5.2"/>
          <!-- Pırıltılar -->
          <path d="M276 102 L281 114 L293 118 L281 122 L276 134 L271 122 L259 118 L271 114 Z" fill="#FCE08E" stroke-width="3.5"/>
        </g>
      </svg>`;

    case 'welcome_friends_arch':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240" role="img" aria-label="Umi ve Dostlar Karşılama Kemeri">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M40 206 C76 58 404 58 440 206" fill="none" stroke="#85B89E" stroke-width="18"/>
          <path d="M58 206 C92 78 388 78 422 206" fill="none" stroke="#F4C76E" stroke-width="12"/>
          <!-- Kirpi Pipo (sol) -->
          <circle cx="116" cy="168" r="36" fill="#C79263"/>
          <circle cx="116" cy="176" r="24" fill="#F8E7CE"/>
          <circle cx="106" cy="172" r="4" fill="#3D322C" stroke="none"/><circle cx="126" cy="172" r="4" fill="#3D322C" stroke="none"/>
          <path d="M110 184 Q116 190 122 184" fill="none" stroke-width="3.5"/>
          <!-- Baykuş Lulu (orta) -->
          <ellipse cx="240" cy="144" rx="38" ry="44" fill="#B59AD4"/>
          <ellipse cx="240" cy="158" rx="24" ry="26" fill="#FFF5E6"/>
          <circle cx="226" cy="136" r="10" fill="#FFFDF8"/><circle cx="226" cy="136" r="4" fill="#3D322C" stroke="none"/>
          <circle cx="254" cy="136" r="10" fill="#FFFDF8"/><circle cx="254" cy="136" r="4" fill="#3D322C" stroke="none"/>
          <polygon points="234,148 246,148 240,158" fill="#F4C264"/>
          <!-- Kaplumbağa Toto (sağ) -->
          <path d="M324 186 C324 140 404 140 404 186 Z" fill="#82B696"/>
          <circle cx="388" cy="166" r="18" fill="#A9CFA2"/>
          <circle cx="394" cy="162" r="3.5" fill="#3D322C" stroke="none"/>
          <path d="M386 172 Q394 178 400 172" fill="none" stroke-width="3"/>
          <!-- Çiçekler -->
          <circle cx="180" cy="84" r="12" fill="#F4A3B3"/><circle cx="300" cy="84" r="12" fill="#FCE08E"/>
        </g>
      </svg>`;

    case 'welcome_cta_ribbon':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 120" width="420" height="120" role="img" aria-label="Başla Kurdele Çerçevesi">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 36 L68 36 L58 62 L68 88 L22 88 L36 62 Z" fill="#E89A68"/>
          <path d="M398 36 L352 36 L362 62 L352 88 L398 88 L384 62 Z" fill="#E89A68"/>
          <rect x="52" y="20" width="316" height="80" rx="34" fill="#E07A5F"/>
          <rect x="64" y="30" width="292" height="54" rx="24" fill="#EC8D73" stroke="none"/>
          <polygon points="94,46 98,55 108,56 100,63 102,73 94,68 86,73 88,63 80,56 90,55" fill="#FFF3C4" stroke-width="2.5"/>
          <polygon points="326,46 330,55 340,56 332,63 334,73 326,68 318,73 320,63 312,56 322,55" fill="#FFF3C4" stroke-width="2.5"/>
        </g>
      </svg>`;

    case 'loading_cloud_balloon':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Yükleme Bulut Balonu">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="46" fill="#F2F9FD" stroke="#D2E5F2" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M120 40 C158 40 182 68 178 106 C174 136 150 156 136 164 L104 164 C90 156 66 136 62 106 C58 68 82 40 120 40 Z" fill="#F4A3B3"/>
          <path d="M120 40 C138 56 142 128 130 164 M120 40 C102 56 98 128 110 164" fill="none" stroke="#FFFDF8" stroke-width="5"/>
          <line x1="108" y1="164" x2="108" y2="180"/><line x1="132" y1="164" x2="132" y2="180"/>
          <rect x="98" y="180" width="44" height="26" rx="8" fill="#E3AD74"/>
          <path d="M44 198 C40 184 56 174 72 178 C82 164 108 166 116 180 C132 178 142 192 134 204 Z" fill="#FFFDF8"/>
        </g>
      </svg>`;

    case 'sound_chime_crest':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Ses ve Müzik Rozeti">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="46" fill="#FFF7EB" stroke="#F0DBC0" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="120" cy="120" r="68" fill="#FCE08E"/>
          <circle cx="120" cy="120" r="52" fill="#FFF9EC" stroke="#E5BE74" stroke-width="3.5"/>
          <circle cx="102" cy="142" r="14" fill="#E07A5F"/>
          <circle cx="144" cy="134" r="14" fill="#81B29A"/>
          <path d="M115 140 L115 86 L157 76 L157 132" fill="none" stroke-width="6"/>
          <path d="M115 102 L157 92" fill="none" stroke-width="5"/>
        </g>
      </svg>`;
  }
}

function playWelcomeArpeggio() {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + idx * 0.085;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  } catch {
    // Web Audio kapalıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_SPLASH_V2_PACK40 = {
    SPLASH_BACKDROPS_4,
    SPLASH_BRAND_ELEMENTS_6,
    renderSplashBackdropSvg,
    renderSplashBrandElementSvg,
    playWelcomeArpeggio,
  };
}

})();
// ---- 41-profil-yas-ve-ebeveyn-kapisi (profile-and-parent-gate.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 41
 * Çocuk Profili, Yaş Dünyası & Ebeveyn Kapısı UI Kiti (10 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.74" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.042 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="atop"/>
  </filter>
`;

const PROFILE_AVATARS_4 = [
  {
    id: 'avatar_bobo_painter',
    nameTr: 'Ressam Umi',
    en: 'Painter Umi',
    taglineTr: 'Renkleri ve fırçaları çok sever',
    accent: '#E07A5F',
    ringBg: '#FFF4E6',
    noteFreq: 523.25,
    svgFile: 'profile-avatar-bobo-painter.svg',
  },
  {
    id: 'avatar_pipo_explorer',
    nameTr: 'Kâşif Pipo',
    en: 'Explorer Pipo',
    taglineTr: 'Doğada yeni sürprizler arar',
    accent: '#81B29A',
    ringBg: '#EFF8F1',
    noteFreq: 587.33,
    svgFile: 'profile-avatar-pipo-explorer.svg',
  },
  {
    id: 'avatar_lulu_reader',
    nameTr: 'Masalcı Lulu',
    en: 'Storyteller Lulu',
    taglineTr: 'Yıldızlı kitaplara bayılır',
    accent: '#9C8CC9',
    ringBg: '#F4F0FA',
    noteFreq: 659.25,
    svgFile: 'profile-avatar-lulu-reader.svg',
  },
  {
    id: 'avatar_toto_gardener',
    nameTr: 'Bahçıvan Toto',
    en: 'Gardener Toto',
    taglineTr: 'Sakin adımlarla çiçek büyütür',
    accent: '#6FA9C8',
    ringBg: '#EEF7FB',
    noteFreq: 698.46,
    svgFile: 'profile-avatar-toto-gardener.svg',
  },
];

const AGE_WORLD_CARDS_2 = [
  {
    id: 'age_world_3_4_deluxe',
    ageBand: '3-4',
    titleTr: '3–4 Yaş · Minik Kâşif',
    subtitleTr: 'Büyük dokunuşlar, kısa cümleler ve sürpriz sesler',
    featuresTr: ['Büyük dokunma alanları', 'Kısa ve net masal cümleleri', 'Sakin sesli yönlendirme'],
    accent: '#E07A5F',
    svgFile: 'profile-age-world-3-4-deluxe.svg',
  },
  {
    id: 'age_world_5_7_deluxe',
    ageBand: '5-7',
    titleTr: '5–7 Yaş · Masal Kâşifi',
    subtitleTr: 'Seçimli hikâyeler, yaratıcı atölyeler ve çift dilli keşif',
    featuresTr: ['2 seçimli etkileşimli masallar', 'Detaylı boyama & origami', 'TR / EN kelime keşfi'],
    accent: '#6FA9C8',
    svgFile: 'profile-age-world-5-7-deluxe.svg',
  },
];

const GATE_AND_STATES_4 = [
  {
    id: 'parent_gate_lantern_lock',
    tr: 'Ebeveyn Kapısı Fener Kilidi',
    en: 'Parent Gate Lantern Lock',
    svgFile: 'parent-gate-lantern-lock.svg',
  },
  {
    id: 'parent_dashboard_banner',
    tr: 'Ebeveyn Köşesi Sakin Başlık',
    en: 'Parent Corner Calm Banner',
    svgFile: 'parent-dashboard-banner.svg',
  },
  {
    id: 'empty_shelf_bobo',
    tr: 'İlk Eserini Bekleyen Raf',
    en: 'Empty Gallery Waiting Umi',
    svgFile: 'state-empty-shelf-bobo.svg',
  },
  {
    id: 'welcome_back_wreath',
    tr: 'Tekrar Hoş Geldin Çelengi',
    en: 'Welcome Back Botanical Wreath',
    svgFile: 'state-welcome-back-wreath.svg',
  },
];

function renderProfileAvatarSvg(id, uid = 'av41') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'avatar_bobo_painter':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Ressam Umi Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#FFF3E4" stroke="#E07A5F" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#F4D7BE" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M80 96 C66 56 88 46 102 82 Z" fill="#E39B5A"/>
          <path d="M160 96 C174 56 152 46 138 82 Z" fill="#E39B5A"/>
          <path d="M78 86 C90 54 152 54 162 86 C138 96 102 96 78 86 Z" fill="#E07A5F"/>
          <path d="M68 136 C68 82 172 82 172 136 C172 178 148 192 120 192 C92 192 68 178 68 136 Z" fill="#E39B5A"/>
          <path d="M94 152 C100 136 140 136 146 152 C148 172 134 182 120 182 C106 182 92 172 94 152 Z" fill="#FFF4E0" stroke-width="4"/>
          <circle cx="98" cy="130" r="8" fill="#3D322C" stroke="none"/><circle cx="95" cy="127" r="2.8" fill="#FFFDF8" stroke="none"/>
          <circle cx="142" cy="130" r="8" fill="#3D322C" stroke="none"/><circle cx="139" cy="127" r="2.8" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="84" cy="146" rx="9" ry="5.5" fill="#EE9A82" opacity="0.55" stroke="none"/>
          <ellipse cx="156" cy="146" rx="9" ry="5.5" fill="#EE9A82" opacity="0.55" stroke="none"/>
          <path d="M114 148 C117 143 123 143 126 148 C123 155 117 155 114 148 Z" fill="#3D322C" stroke="none"/>
          <path d="M108 162 Q120 174 132 162" fill="none" stroke-width="4.5"/>
        </g>
      </svg>`;

    case 'avatar_pipo_explorer':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Kâşif Pipo Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#EEF8F0" stroke="#81B29A" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#C9E2D2" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M56 138 C52 94 84 64 120 64 C156 64 188 94 184 138 C180 174 156 188 120 188 C84 188 60 174 56 138 Z" fill="#B98456"/>
          <path d="M74 146 C74 106 166 106 166 146 C166 178 144 188 120 188 C96 188 74 178 74 146 Z" fill="#F8E7CE"/>
          <circle cx="84" cy="108" r="14" fill="#D5A67B"/><circle cx="156" cy="108" r="14" fill="#D5A67B"/>
          <circle cx="100" cy="138" r="7.5" fill="#3D322C" stroke="none"/><circle cx="97" cy="135" r="2.5" fill="#FFFDF8" stroke="none"/>
          <circle cx="140" cy="138" r="7.5" fill="#3D322C" stroke="none"/><circle cx="137" cy="135" r="2.5" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="86" cy="152" rx="8" ry="5" fill="#EE9A82" opacity="0.5" stroke="none"/>
          <ellipse cx="154" cy="152" rx="8" ry="5" fill="#EE9A82" opacity="0.5" stroke="none"/>
          <circle cx="120" cy="150" r="6" fill="#3D322C" stroke="none"/>
          <path d="M108 164 Q120 174 132 164" fill="none" stroke-width="4.2"/>
          <path d="M114 70 C118 48 142 46 148 64 C136 74 124 76 114 70 Z" fill="#81B29A"/>
        </g>
      </svg>`;

    case 'avatar_lulu_reader':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Masalcı Lulu Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#F4EFFB" stroke="#9C8CC9" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#D9CEEE" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M74 96 L64 62 L98 80 Z M166 96 L176 62 L142 80 Z" fill="#A592CE"/>
          <ellipse cx="120" cy="132" rx="56" ry="58" fill="#B5A1DC"/>
          <ellipse cx="120" cy="152" rx="36" ry="34" fill="#FFF7EB"/>
          <circle cx="98" cy="122" r="20" fill="#FFFDF8"/>
          <circle cx="142" cy="122" r="20" fill="#FFFDF8"/>
          <circle cx="98" cy="122" r="8" fill="#3D322C" stroke="none"/><circle cx="95" cy="119" r="3" fill="#FFFDF8" stroke="none"/>
          <circle cx="142" cy="122" r="8" fill="#3D322C" stroke="none"/><circle cx="139" cy="119" r="3" fill="#FFFDF8" stroke="none"/>
          <polygon points="112,138 128,138 120,152" fill="#F4C264"/>
          <path d="M98 168 Q120 178 142 168" fill="none" stroke="#D8C4EC" stroke-width="4.5"/>
        </g>
      </svg>`;

    case 'avatar_toto_gardener':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Bahçıvan Toto Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#EDF7FB" stroke="#6FA9C8" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#C9E1EE" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M58 170 C58 112 182 112 182 170 Z" fill="#82B696"/>
          <path d="M84 146 L120 124 L156 146 M120 124 L120 170" fill="none" stroke="#5D8F72" stroke-width="4"/>
          <circle cx="120" cy="116" r="42" fill="#A6CFA0"/>
          <circle cx="104" cy="110" r="7.5" fill="#3D322C" stroke="none"/><circle cx="101" cy="107" r="2.5" fill="#FFFDF8" stroke="none"/>
          <circle cx="136" cy="110" r="7.5" fill="#3D322C" stroke="none"/><circle cx="133" cy="107" r="2.5" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="90" cy="124" rx="8" ry="5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <ellipse cx="150" cy="124" rx="8" ry="5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <path d="M108 130 Q120 142 132 130" fill="none" stroke-width="4.5"/>
          <path d="M84 82 C102 58 138 58 156 82 Z" fill="#F4C76E"/>
          <ellipse cx="120" cy="84" rx="44" ry="9" fill="#FBE098"/>
        </g>
      </svg>`;
  }
}

function renderAgeWorldCardSvg(id, uid = 'aw41') {
  const u = `${uid}_${id}`;
  const isMini = id === 'age_world_3_4_deluxe';
  if (isMini) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 320" width="520" height="320" role="img" aria-label="3-4 Yaş Minik Kâşif Dünyası">
      <defs>
        ${PAPER_FILTER(u)}
        <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE9CC"/>
          <stop offset="100%" stop-color="#FFF9EF"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="8" y="8" width="504" height="304" rx="34" fill="url(#${u}_sky)"/>
        <circle cx="436" cy="74" r="36" fill="#FCE08E"/>
        <path d="M8 228 C156 184 364 190 512 228 L512 278 C512 298 496 312 476 312 L44 312 C24 312 8 298 8 278 Z" fill="#A9CFA6"/>
        <!-- Büyük ahşap bloklar & boya damlaları -->
        <rect x="64" y="182" width="66" height="66" rx="14" fill="#F4A3B3"/>
        <circle cx="97" cy="215" r="14" fill="#FFFDF8"/>
        <rect x="140" y="198" width="56" height="50" rx="12" fill="#FCE08E"/>
        <polygon points="168,144 136,198 200,198" fill="#8BBBD9"/>
        <!-- Gülümseyen Umi & büyük papatya -->
        <path d="M236 112 C222 66 244 56 258 94 M294 112 C308 66 286 56 272 94" fill="#E39B5A"/>
        <path d="M216 170 C216 108 314 108 314 170 C314 220 288 238 265 238 C242 238 216 220 216 170 Z" fill="#E39B5A"/>
        <path d="M242 184 C248 168 282 168 288 184 C288 206 242 206 242 184 Z" fill="#FFF4E0"/>
        <circle cx="246" cy="160" r="6.5" fill="#3D322C" stroke="none"/><circle cx="284" cy="160" r="6.5" fill="#3D322C" stroke="none"/>
        <path d="M254 192 Q265 202 276 192" fill="none" stroke-width="4"/>
        <!-- Sağda müzikli ksilofon -->
        <rect x="356" y="196" width="108" height="44" rx="12" fill="#FFFDF8"/>
        <rect x="366" y="188" width="16" height="58" rx="6" fill="#E07A5F"/>
        <rect x="390" y="192" width="16" height="52" rx="6" fill="#F4C76E"/>
        <rect x="414" y="196" width="16" height="46" rx="6" fill="#81B29A"/>
        <rect x="438" y="200" width="16" height="40" rx="6" fill="#6FA9C8"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 320" width="520" height="320" role="img" aria-label="5-7 Yaş Masal Kâşifi Dünyası">
    <defs>
      ${PAPER_FILTER(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7EDF8"/>
        <stop offset="100%" stop-color="#F6FBFE"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="8" y="8" width="504" height="304" rx="34" fill="url(#${u}_sky)"/>
      <path d="M8 228 C156 186 364 186 512 228 L512 278 C512 298 496 312 476 312 L44 312 C24 312 8 298 8 278 Z" fill="#99C2D8"/>
      <!-- Açık masal kitabı ve uçan yıldızlar -->
      <path d="M52 212 C86 200 116 206 128 220 C140 206 170 200 204 212 L204 268 C170 256 140 262 128 276 C116 262 86 256 52 268 Z" fill="#FFFDF8"/>
      <line x1="128" y1="220" x2="128" y2="276"/>
      <path d="M128 156 L133 170 L147 174 L133 178 L128 192 L123 178 L109 174 L123 170 Z" fill="#FCE08E"/>
      <!-- Kâşif Umi atkılı -->
      <path d="M236 108 C222 62 244 52 258 90 M294 108 C308 62 286 52 272 90" fill="#E39B5A"/>
      <path d="M216 166 C216 104 314 104 314 166 C314 216 288 234 265 234 C242 234 216 216 216 166 Z" fill="#E39B5A"/>
      <path d="M242 180 C248 164 282 164 288 180 C288 202 242 202 242 180 Z" fill="#FFF4E0"/>
      <circle cx="246" cy="156" r="6.5" fill="#3D322C" stroke="none"/><circle cx="284" cy="156" r="6.5" fill="#3D322C" stroke="none"/>
      <path d="M254 188 Q265 198 276 188" fill="none" stroke-width="4"/>
      <path d="M226 226 C252 240 278 240 304 226 C304 244 286 254 265 254 C244 254 226 244 226 226 Z" fill="#81B29A"/>
      <!-- Sağda pusula & yıldız roketi -->
      <path d="M394 98 C406 68 418 58 426 52 C434 58 446 68 458 98 C462 122 460 144 454 156 L398 156 C392 144 390 122 394 98 Z" fill="#E07A5F"/>
      <circle cx="426" cy="114" r="12" fill="#FFFDF8"/>
      <circle cx="384" cy="236" r="28" fill="#FCE08E"/>
      <polygon points="384,218 392,236 384,254 376,236" fill="#E07A5F"/>
    </g>
  </svg>`;
}

function renderGateStateSvg(id, uid = 'gs41') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'parent_gate_lantern_lock':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 240" width="280" height="240" role="img" aria-label="Ebeveyn Kapısı Fener Kilidi">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="256" height="216" rx="38" fill="#F4F8F5" stroke="#CFE0D5" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M104 94 C104 58 176 58 176 94" fill="none" stroke-width="8"/>
          <rect x="86" y="94" width="108" height="96" rx="26" fill="#FFFDF8"/>
          <rect x="102" y="110" width="76" height="64" rx="16" fill="#FCE5A2"/>
          <circle cx="140" cy="136" r="11" fill="#3D322C" stroke="none"/>
          <path d="M135 144 L145 144 L148 162 L132 162 Z" fill="#3D322C" stroke="none"/>
          <path d="M52 178 C52 152 78 144 92 158 C84 178 68 188 52 178 Z" fill="#81B29A"/>
          <path d="M228 178 C228 152 202 144 188 158 C196 178 212 188 228 178 Z" fill="#81B29A"/>
        </g>
      </svg>`;

    case 'parent_dashboard_banner':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 220" width="800" height="220" role="img" aria-label="Ebeveyn Köşesi Başlığı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="10" y="10" width="780" height="200" rx="30" fill="#F4F7F4"/>
          <path d="M10 154 C240 120 560 124 790 156 L790 180 C790 198 776 210 758 210 L42 210 C24 210 10 198 10 180 Z" fill="#DAE8DF" stroke="none"/>
          <!-- Sakin zeytin dalı & saat & kitap -->
          <circle cx="96" cy="110" r="46" fill="#FFFDF8"/>
          <circle cx="96" cy="110" r="34" fill="#FCE08E"/>
          <path d="M96 90 L96 110 L112 118" fill="none" stroke-width="5"/>
          <path d="M648 150 L738 150 L738 90 L648 90 Z" fill="#FFFDF8"/>
          <line x1="693" y1="90" x2="693" y2="150"/>
          <path d="M660 110 L682 110 M660 126 L682 126 M704 110 L726 110 M704 126 L726 126" stroke="#81B29A" stroke-width="4"/>
          <circle cx="606" cy="96" r="18" fill="#E07A5F"/>
          <circle cx="574" cy="128" r="14" fill="#81B29A"/>
        </g>
      </svg>`;

    case 'empty_shelf_bobo':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="İlk Eserini Bekleyen Raf">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="296" height="216" rx="36" fill="#FFF9F0" stroke="#ECDCC6" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="46" y="168" width="228" height="20" rx="9" fill="#DDB081"/>
          <rect x="74" y="88" width="84" height="80" rx="12" fill="#FFFDF8" stroke-dasharray="8 6"/>
          <path d="M116 112 L116 144 M100 128 L132 128" stroke="#C8A98E" stroke-width="5"/>
          <circle cx="212" cy="134" r="34" fill="#E39B5A"/>
          <circle cx="202" cy="128" r="4.5" fill="#3D322C" stroke="none"/><circle cx="222" cy="128" r="4.5" fill="#3D322C" stroke="none"/>
          <path d="M204 144 Q212 152 220 144" fill="none" stroke-width="4"/>
        </g>
      </svg>`;

    case 'welcome_back_wreath':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 240" width="280" height="240" role="img" aria-label="Tekrar Hoş Geldin Çelengi">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="256" height="216" rx="38" fill="#FFFBF2" stroke="#EDE0C8" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="140" cy="120" r="68" fill="none" stroke="#81B29A" stroke-width="14"/>
          <circle cx="140" cy="52" r="14" fill="#F4A3B3"/>
          <circle cx="208" cy="120" r="14" fill="#FCE08E"/>
          <circle cx="140" cy="188" r="14" fill="#8BBBD9"/>
          <circle cx="72" cy="120" r="14" fill="#C4B1DF"/>
          <polygon points="140,86 150,108 174,110 156,126 162,150 140,138 118,150 124,126 106,110 130,108" fill="#F7C96B"/>
        </g>
      </svg>`;
  }
}

function playGateUnlockCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [freq, freq * 1.25].forEach((n, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.08;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.1, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_PROFILE_GATE_PACK41 = {
    PROFILE_AVATARS_4,
    AGE_WORLD_CARDS_2,
    GATE_AND_STATES_4,
    renderProfileAvatarSvg,
    renderAgeWorldCardSvg,
    renderGateStateSvg,
    playGateUnlockCue,
  };
}

})();
// ---- 42-canli-ana-ekran-ve-navigasyon-v2 (living-home-hub-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 42
 * Canlı Masal Ana Ekranı & Dokunsal Gezinme UI Kiti v2 (10 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.74" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.042 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="atop"/>
  </filter>
`;

const HOME_PORTALS_6 = [
  {
    id: 'portal_coloring_studio',
    tr: 'Boyama & Teraryum',
    en: 'Coloring & Living Terrarium',
    subtitleTr: 'Boya, canlandır, bahçene gönder',
    routeHint: 'coloring',
    accent: '#E07A5F',
    surface: '#FFF5EB',
    noteFreq: 523.25,
    svgFile: 'home-portal-coloring-studio.svg',
  },
  {
    id: 'portal_story_library',
    tr: 'Masal Kitaplığı',
    en: 'Interactive Story Library',
    subtitleTr: 'Seçimli, sesli ve sakin masallar',
    routeHint: 'stories',
    accent: '#6FA9C8',
    surface: '#F0F8FC',
    noteFreq: 587.33,
    svgFile: 'home-portal-story-library.svg',
  },
  {
    id: 'portal_living_town',
    tr: 'Yaşayan Kasaba',
    en: 'Living Storybook Town',
    subtitleTr: 'Duraklara dokun, sürprizleri keşfet',
    routeHint: 'town',
    accent: '#7EB38A',
    surface: '#F1FAF3',
    noteFreq: 659.25,
    svgFile: 'home-portal-living-town.svg',
  },
  {
    id: 'portal_workshops_play',
    tr: 'Atölyeler & Meslekler',
    en: 'Workshops & Professions',
    subtitleTr: 'Fırın, terzi, garaj ve origami masası',
    routeHint: 'workshops',
    accent: '#D99B52',
    surface: '#FFF9EC',
    noteFreq: 698.46,
    svgFile: 'home-portal-workshops-play.svg',
  },
  {
    id: 'portal_music_rhythm',
    tr: 'Müzik & Hareket',
    en: 'Music & Sunny Games',
    subtitleTr: 'Orman orkestrası ve spor oyunları',
    routeHint: 'music',
    accent: '#DE8A9C',
    surface: '#FFF3F6',
    noteFreq: 783.99,
    svgFile: 'home-portal-music-rhythm.svg',
  },
  {
    id: 'portal_calm_bedtime',
    tr: 'Uyku & Duygu Bahçesi',
    en: 'Calm & Bedtime Garden',
    subtitleTr: 'Nefes balonu, iyilik ağacı ve ninni',
    routeHint: 'bedtime',
    accent: '#8D86C9',
    surface: '#F4F2FB',
    noteFreq: 440.0,
    svgFile: 'home-portal-calm-bedtime.svg',
  },
];

const HOME_WIDGETS_4 = [
  {
    id: 'home_daily_banner_ribbon',
    tr: 'Günün Macerası Kurdele Kartı',
    en: 'Daily Adventure Hero Strip',
    svgFile: 'home-widget-daily-banner-ribbon.svg',
  },
  {
    id: 'home_mood_compass_widget',
    tr: 'Hızlı Duygu Pusulası Kartı',
    en: 'Quick Mood Compass Widget',
    svgFile: 'home-widget-mood-compass.svg',
  },
  {
    id: 'home_parent_corner_card',
    tr: 'Ebeveyn Köşesi Giriş Rozeti',
    en: 'Parent Corner Entry Card',
    svgFile: 'home-widget-parent-corner.svg',
  },
  {
    id: 'home_bedtime_moon_dock',
    tr: 'Akşam Sakin Modu Ay İkonu',
    en: 'Evening Calm Mode Moon Dock',
    svgFile: 'home-widget-bedtime-moon-dock.svg',
  },
];

function renderHomePortalSvg(id, uid = 'hp42') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'portal_coloring_studio':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Boyama ve Teraryum Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#FFF4E6"/>
          <path d="M8 192 C110 162 310 164 412 192 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#B5D8B2" stroke="none"/>
          <!-- Ressam paleti -->
          <path d="M82 142 C72 90 124 58 186 64 C236 68 262 104 252 142 C244 172 212 166 202 182 C192 198 164 206 132 196 C96 186 86 168 82 142 Z" fill="#F8E2C2"/>
          <circle cx="122" cy="108" r="14" fill="#E07A5F"/><circle cx="164" cy="92" r="14" fill="#F4C76E"/>
          <circle cx="206" cy="108" r="14" fill="#81B29A"/><circle cx="216" cy="146" r="13" fill="#6FA9C8"/>
          <circle cx="134" cy="158" r="14" fill="#FFF4E6"/>
          <!-- Fırça -->
          <path d="M234 196 L320 74 L336 86 L250 208 Z" fill="#DFAA74"/>
          <path d="M320 74 C334 46 364 46 366 72 C358 88 344 92 336 86 Z" fill="#E07A5F"/>
          <!-- Mini cam teraryum -->
          <circle cx="332" cy="176" r="40" fill="#EDF8F2" fill-opacity="0.88"/>
          <path d="M300 192 C318 180 346 180 364 192 C354 208 310 208 300 192 Z" fill="#85B89E"/>
          <path d="M332 184 L332 154 M332 164 C320 156 320 144 332 148 C344 144 344 156 332 164 Z" fill="#F4A3B3"/>
        </g>
      </svg>`;

    case 'portal_story_library':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Masal Kitaplığı Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#EDF7FC"/>
          <circle cx="344" cy="64" r="30" fill="#FCE08E"/>
          <path d="M8 198 C130 166 290 166 412 198 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#A9CEE2" stroke="none"/>
          <!-- Büyük açık masal kitabı -->
          <path d="M76 124 C122 106 178 112 210 132 C242 112 298 106 344 124 L344 214 C298 196 242 202 210 222 C178 202 122 196 76 214 Z" fill="#FFFDF8"/>
          <line x1="210" y1="132" x2="210" y2="222"/>
          <path d="M104 150 L182 154 M104 172 L176 176 M238 154 L316 150 M244 176 L316 172" stroke="#C8B9A6" stroke-width="4.5"/>
          <!-- Kitaptan yükselen masal şatosu & yıldızlar -->
          <path d="M174 114 L174 74 L210 50 L246 74 L246 114 Z" fill="#F4C76E"/>
          <path d="M196 114 L196 86 C196 76 224 76 224 86 L224 114 Z" fill="#E07A5F"/>
          <path d="M126 76 L131 88 L143 92 L131 96 L126 108 L121 96 L109 92 L121 88 Z" fill="#FCE08E"/>
          <path d="M294 64 L298 74 L308 78 L298 82 L294 92 L290 82 L280 78 L290 74 Z" fill="#F4A3B3"/>
        </g>
      </svg>`;

    case 'portal_living_town':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Yaşayan Kasaba Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#EFFAF1"/>
          <path d="M8 176 C120 132 280 144 412 174 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#9BC99F" stroke="none"/>
          <path d="M150 252 C178 214 202 188 236 162 C256 162 272 170 284 180 C266 208 286 232 312 252 Z" fill="#F6E5C8"/>
          <!-- 3 sevimli kasaba evi -->
          <path d="M62 132 L110 86 L158 132 Z" fill="#E07A5F"/>
          <rect x="74" y="132" width="72" height="62" rx="8" fill="#FFFDF8"/>
          <rect x="98" y="156" width="24" height="38" rx="10" fill="#81B29A"/>
          <path d="M174 118 L224 68 L274 118 Z" fill="#F4C76E"/>
          <rect x="186" y="118" width="76" height="66" rx="8" fill="#FFFDF8"/>
          <circle cx="224" cy="144" r="14" fill="#A6D0E4"/>
          <path d="M286 136 L332 94 L378 136 Z" fill="#B59AD4"/>
          <rect x="298" y="136" width="68" height="58" rx="8" fill="#FFFDF8"/>
          <rect x="320" y="156" width="24" height="38" rx="10" fill="#E07A5F"/>
        </g>
      </svg>`;

    case 'portal_workshops_play':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Atölyeler ve Meslekler Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#FFF8EB"/>
          <rect x="34" y="176" width="352" height="56" rx="18" fill="#E6BC8E"/>
          <!-- Fırın simidi (sol) -->
          <path d="M108 106 C132 106 150 124 150 148 C150 172 132 190 108 190 C84 190 66 172 66 148 C66 124 84 106 108 106 Z M108 128 C96 128 88 136 88 148 C88 160 96 168 108 168 C120 168 128 160 128 148 C128 136 120 128 108 128 Z" fill="#E3A154" fill-rule="evenodd"/>
          <!-- Origami kağıt tekne (orta) -->
          <polygon points="214,66 180,136 248,136" fill="#FFFDF8"/>
          <polygon points="154,132 274,132 252,172 176,172" fill="#8BBBD9"/>
          <!-- Ahşap oyuncak kamyon (sağ) -->
          <rect x="286" y="122" width="76" height="54" rx="12" fill="#E07A5F"/>
          <rect x="334" y="134" width="20" height="18" rx="4" fill="#FFFDF8"/>
          <circle cx="304" cy="180" r="14" fill="#6F808F"/><circle cx="346" cy="180" r="14" fill="#6F808F"/>
        </g>
      </svg>`;

    case 'portal_music_rhythm':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Müzik ve Hareket Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#FFF3F6"/>
          <!-- Renkli ksilofon -->
          <rect x="66" y="140" width="190" height="70" rx="16" fill="#FFFDF8"/>
          <rect x="80" y="122" width="24" height="96" rx="9" fill="#E07A5F"/>
          <rect x="114" y="130" width="24" height="84" rx="9" fill="#F4C76E"/>
          <rect x="148" y="138" width="24" height="72" rx="9" fill="#81B29A"/>
          <rect x="182" y="144" width="24" height="62" rx="9" fill="#6FA9C8"/>
          <rect x="216" y="150" width="24" height="52" rx="9" fill="#B59AD4"/>
          <!-- Uçuşan notalar & dostluk kupası -->
          <circle cx="122" cy="78" r="12" fill="#E07A5F"/>
          <path d="M134 78 L134 42 L166 36 L166 68" fill="none" stroke-width="5"/>
          <circle cx="154" cy="70" r="12" fill="#6FA9C8"/>
          <path d="M292 108 L364 108 L356 154 C352 170 342 180 328 180 C314 180 304 170 300 154 Z" fill="#F6C96A"/>
          <rect x="302" y="188" width="52" height="18" rx="6" fill="#8C6B54"/>
        </g>
      </svg>`;

    case 'portal_calm_bedtime':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Uyku ve Duygu Bahçesi Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#46547F"/>
          <path d="M8 188 C130 156 290 156 412 188 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#39496B" stroke="none"/>
          <!-- Hilal ay & uyuyan bulut -->
          <path d="M148 58 C102 66 80 116 102 158 C122 194 176 196 202 162 C168 170 132 150 128 116 C124 90 134 72 148 58 Z" fill="#F8E7AF"/>
          <path d="M196 170 C190 144 218 128 248 134 C266 112 314 114 328 140 C356 138 374 162 362 184 C348 200 214 200 196 170 Z" fill="#FFFDF8"/>
          <path d="M254 160 Q264 168 274 160 M294 160 Q304 168 314 160" fill="none" stroke-width="3.8"/>
          <!-- Yıldızlar -->
          <circle cx="256" cy="70" r="5" fill="#FCE08E" stroke="none"/>
          <circle cx="328" cy="88" r="6" fill="#FCE08E" stroke="none"/>
          <path d="M294 52 L299 64 L311 68 L299 72 L294 84 L289 72 L277 68 L289 64 Z" fill="#FCE08E" stroke-width="2.5"/>
        </g>
      </svg>`;
  }
}

function renderHomeWidgetSvg(id, uid = 'hw42') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'home_daily_banner_ribbon':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" width="640" height="160" role="img" aria-label="Günün Macerası Bandı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="10" y="14" width="620" height="132" rx="30" fill="#FFF5E6"/>
          <circle cx="88" cy="80" r="42" fill="#FCE08E"/>
          <polygon points="88,52 96,70 116,72 101,85 105,104 88,94 71,104 75,85 60,72 80,70" fill="#E07A5F"/>
          <path d="M510 56 C532 42 566 48 576 74 C586 100 564 126 538 122 C512 118 498 84 510 56 Z" fill="#81B29A"/>
          <circle cx="542" cy="84" r="14" fill="#FFFDF8"/>
        </g>
      </svg>`;

    case 'home_mood_compass_widget':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Duygu Pusulası">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="44" fill="#FFF9EE" stroke="#EEDBC2" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="120" cy="120" r="72" fill="#FFFDF8"/>
          <circle cx="120" cy="68" r="14" fill="#FCE08E"/>
          <circle cx="172" cy="120" r="14" fill="#8BBBD9"/>
          <circle cx="120" cy="172" r="14" fill="#81B29A"/>
          <circle cx="68" cy="120" r="14" fill="#F4A3B3"/>
          <polygon points="120,84 134,120 120,156 106,120" fill="#E07A5F"/>
          <circle cx="120" cy="120" r="8" fill="#FFFDF8"/>
        </g>
      </svg>`;

    case 'home_parent_corner_card':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Ebeveyn Köşesi Rozeti">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="44" fill="#F2F7F3" stroke="#CFE0D3" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="96" cy="96" r="30" fill="#FCE08E"/>
          <circle cx="96" cy="96" r="12" fill="#FFFDF8"/>
          <path d="M118 118 L174 174 M156 156 L172 140 M144 168 L160 152" fill="none" stroke-width="7"/>
        </g>
      </svg>`;

    case 'home_bedtime_moon_dock':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Akşam Sakin Modu">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="44" fill="#46547F" stroke="#6B79A6" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M132 58 C88 64 66 112 88 152 C108 188 160 190 184 156 C152 164 118 144 114 112 C110 88 120 70 132 58 Z" fill="#F8E7AF"/>
          <path d="M168 72 L173 84 L185 88 L173 92 L168 104 L163 92 L151 88 L163 84 Z" fill="#FFF5C8" stroke-width="2.5"/>
        </g>
      </svg>`;
  }
}

function playPortalTapCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_HOME_HUB_PACK42 = {
    HOME_PORTALS_6,
    HOME_WIDGETS_4,
    renderHomePortalSvg,
    renderHomeWidgetSvg,
    playPortalTapCue,
  };
}

})();
