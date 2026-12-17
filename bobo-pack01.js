// ÜRETİLDİ: node tools/bobo01-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar/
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
