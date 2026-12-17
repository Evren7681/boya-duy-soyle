// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (01, 02, 03a, 03b, 04, 05, 06, 07, 08)
// ---- 01-bobo-duygu-ve-pozlar (bobo-accessories.js, bobo-library.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 01: Bobo 5 Slotlu Ankraj Aksesuarları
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
 * Boya · Duy · Söyle — Studio Drop Paket 01: Bobo İfade & Eylem Kütüphanesi (12 Poz)
 * Klasör: src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar/
 *
 * - viewBox="0 0 400 400" · baselineY=352 · centerX=200
 * - Organik cubic bezier eğriler, #3D322C kontur, guaj gradyanlar + kâğıt greni (<filter>)
 * - 5 sabit ankraj slotu: outfit | pouch | neck | head | hand
 * - Yaşayan Bobo mikro-canlılık CSS (nefes, kulak kıpırtısı, göz kırpma; prefers-reduced-motion uyumlu)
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
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-bobo-pose="${pose.id}" role="img" aria-label="Bobo — ${pose.labelTr}">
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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-bobo-pose="${pose.id}" role="img" aria-label="Bobo — ${pose.labelTr}">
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
 * Boya · Duy · Söyle — Paket 02: Bobo'nun Yaşayan Kasabası — 6 Ana Durak & sir.js Sürprizleri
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
 * Boya · Duy · Söyle — Paket 02: Bobo'nun Yaşayan Kasabası (4 Atmosfer + Canlı Parçacıklar)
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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" data-town-atmosphere="${atm.id}" role="img" aria-label="Bobo Yaşayan Kasabası — ${atm.labelTr}">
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
    <!-- Grounded Storybook Slot Beds (Bobo & Magic Loop Child Hero) -->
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
  // 2 Pouch Companions (anchor: 200,276 — Bobo kangaroo pouch!)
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
 * Tek bir Terzi/Kuaför öğesini bağımsız 400×400 (Bobo 5-slot koordinatlı) SVG olarak üretir.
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
 * - Nefes Balonu Sahnesi (5.2sn nefes halkası, 'inhale' | 'hold' | 'exhale', Bobo sepet slotu)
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
        <!-- Bobo Basket Slot -->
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
 * Boya · Duy · Söyle — Paket 08: Bobo'nun Dostları (3 Yan Karakter × 3 Poz = 9 SVG)
 * Klasör: src/assets-pack/studio-drops/08-bobo-dostlari-karakterler/
 *
 * - viewBox="0 0 400 400", baselineY = 352 (Paket 01 Bobo ile %100 aynı oran ve Sanat İncili!)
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
