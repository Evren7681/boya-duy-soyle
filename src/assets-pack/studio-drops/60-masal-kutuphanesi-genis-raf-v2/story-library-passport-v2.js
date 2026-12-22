/**
 * Boya · Duy · Söyle — Paket 60 (60/60 Milestone!)
 * Geniş Masal Rafı: 4 Etkileşimli Kitap & Kâşif Pasaportu UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) Ağaç Ev Masal Rafı ve Kâşif Pasaportu Masası sahnesi
 * - 4 adet 320x400 resimli hikâye kitabı kapağı
 * - 4 adet 320x320 Kâşif Pasaportu damgası
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  sun: '#F2CC6B',
  coral: '#E07A5F',
  sage: '#81B29A',
  sky: '#73AECF',
  lavender: '#9F86C0',
  night: '#2C3052',
  wood: '#B48256',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.12" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

export const LIBRARY_SCENES_2 = [
  {
    id: 'scene_cozy_library_bookshelf',
    title: 'Ağaç Ev Masal Rafı',
    subtitle: '4 etkileşimli çift dilli resimli kitap',
  },
  {
    id: 'scene_explorer_passport_desk',
    title: 'Bobo’nun Kâşif Pasaportu Masası',
    subtitle: 'Keşfettiğin her dünya için yeni bir pasaport pulu',
  },
];

export const STORYBOOKS_4 = [
  {
    id: 'cover_rainbow_bridge',
    titleTr: 'Gökkuşağı Köprüsü',
    titleEn: 'The Rainbow Bridge',
    moodTr: 'Macera & Paylaşma',
    bg: '#EDF6FA',
    accent: '#73AECF',
    nightDefault: false,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Sabah Çayırı',
        chapterEn: 'Chapter 1 · Morning Meadow',
        text34Tr: 'Bobo sabah güneşini görünce zıpladı! Çayırda rengârenk bir köprü parlıyordu.',
        text57Tr: 'Bobo sabah güneşini selamladı ve çayırın üstünde yedi renkli gökkuşağı köprüsünü fark etti.',
        textEn: 'Bobo greeted the morning sun and spotted a glowing seven-color rainbow bridge over the meadow.',
        highlightWordTr: 'Gökkuşağı',
        highlightWordEn: 'Rainbow',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Kirpi Pipo ile Karşılaşma',
        chapterEn: 'Chapter 2 · Meeting Pipo',
        text34Tr: 'Köprüde Kirpi Pipo bekliyordu. Bobo ona kırmızı bir çilek uzattı!',
        text57Tr: 'Köprünün ortasında meraklı Kirpi Pipo el sallıyordu. Bobo sepetinden en tatlı çileği paylaştı.',
        textEn: 'Curious Pipo the hedgehog waved from the bridge, and Bobo shared his sweetest berry.',
        highlightWordTr: 'Arkadaş',
        highlightWordEn: 'Friend',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Mutlu Son',
        chapterEn: 'Chapter 3 · Happy Ending',
        text34Tr: 'Birlikte güldüler, gökyüzüne yıldız çizdiler ve kasabaya döndüler!',
        text57Tr: 'İki dost el ele verince köprü müzik gibi çınladı; paylaşmanın sevinci tüm kasabayı sardı.',
        textEn: 'Hand in hand, the two friends made the bridge chime softly, filling the whole town with joy.',
        highlightWordTr: 'Paylaşmak',
        highlightWordEn: 'Sharing',
      },
    ],
  },
  {
    id: 'cover_sparkle_firetruck',
    titleTr: 'Köpüklü İtfaiye',
    titleEn: 'The Sparkle Firetruck',
    moodTr: 'Yardım & Neşe',
    bg: '#FCEEE9',
    accent: '#E07A5F',
    nightDefault: false,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Çamurlu Tekerlekler',
        chapterEn: 'Chapter 1 · Muddy Wheels',
        text34Tr: 'Kırmızı itfaiye bahçeden geldi! Üstünde komik çamur benekleri vardı.',
        text57Tr: 'Kırmızı itfaiye yağmur sonrası parktan döndü; kapısında minik çamur benekleri gülümsüyordu.',
        textEn: 'The bright red firetruck rolled back from the rainy park covered in funny mud spots.',
        highlightWordTr: 'İtfaiye',
        highlightWordEn: 'Firetruck',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Gökkuşağı Köpükleri',
        chapterEn: 'Chapter 2 · Rainbow Bubbles',
        text34Tr: 'Fışşş! Bobo süngerle köpük yaptı, her yer sabun balonlarıyla doldu.',
        text57Tr: 'Bobo yumuşacık süngeri ve gökkuşağı hortumuyla köpükler çıkardı; araba ayna gibi parladı.',
        textEn: 'Bobo squeezed the soapy sponge and sprayed a rainbow hose until the truck shone like a mirror.',
        highlightWordTr: 'Köpük',
        highlightWordEn: 'Bubble',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Çiçek Sulama Görevi',
        chapterEn: 'Chapter 3 · Flower Watering',
        text34Tr: 'Temiz itfaiye papatyaları suladı! Her çiçek neşeyle sallandı.',
        text57Tr: 'Pırıl pırıl itfaiye bu kez çayırın susayan papatyalarına serin su taşıdı; tüm kasaba alkışladı.',
        textEn: 'The sparkling firetruck gently watered the thirsty daisies, and the whole town cheered.',
        highlightWordTr: 'Çiçek',
        highlightWordEn: 'Flower',
      },
    ],
  },
  {
    id: 'cover_star_train',
    titleTr: 'Yıldız Treni',
    titleEn: 'The Star Train',
    moodTr: 'Merak & Keşif',
    bg: '#EEF7F0',
    accent: '#81B29A',
    nightDefault: false,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Çuf Çuf İstasyon',
        chapterEn: 'Chapter 1 · Choo-Choo Station',
        text34Tr: 'Çuf çuf! Renkli masal treni istasyonda hazır. Biletler elde!',
        text57Tr: 'Çuf çuf! Bobo ile Kaplumbağa Toto, altın düdüklü masal treninin ilk vagonuna yerleşti.',
        textEn: 'Choo-choo! Bobo and Toto the turtle hopped aboard the colorful storybook train.',
        highlightWordTr: 'Tren',
        highlightWordEn: 'Train',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Bulutların Üstünde',
        chapterEn: 'Chapter 2 · Above the Clouds',
        text34Tr: 'Tren yumuşak bulutların arasından geçti. Yıldızlar göz kırptı!',
        text57Tr: 'Raylar pamuk gibi bulutlara kıvrıldı; Baykuş Lulu pencereden parlayan yıldızları saydı.',
        textEn: 'The tracks curved through cotton clouds as Lulu the owl counted twinkling stars from the window.',
        highlightWordTr: 'Bulut',
        highlightWordEn: 'Cloud',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Kâşif Damgası',
        chapterEn: 'Chapter 3 · Explorer Stamp',
        text34Tr: 'Yolculuk bitti! Herkesin pasaportuna altın yıldız damgası basıldı.',
        text57Tr: 'Tren neşeyle kasabaya döndü ve tüm kâşifler pasaportlarına yeni bir yıldız pulu kazandı.',
        textEn: 'The train glided safely back to town, earning every explorer a bright golden star stamp.',
        highlightWordTr: 'Yıldız',
        highlightWordEn: 'Star',
      },
    ],
  },
  {
    id: 'cover_sleepy_moon',
    titleTr: 'Uykulu Ay Dede',
    titleEn: 'Sleepy Grandpa Moon',
    moodTr: 'Akşam & Sakinlik',
    bg: '#2A2F4F',
    accent: '#F2CC6B',
    nightDefault: true,
    pages: [
      {
        page: 1,
        chapterTr: 'Bölüm 1 · Fenerler Yanıyor',
        chapterEn: 'Chapter 1 · Lanterns Glow',
        text34Tr: 'Akşam oldu. Kasabada sarı fenerler yumuşacık parladı.',
        text57Tr: 'Gökyüzü kadife laciverde döndü; Ay Dede bulut yastığını kabartıp kasabaya gülümsedi.',
        textEn: 'The sky turned velvet indigo as Grandpa Moon fluffed his cloud pillow and smiled down.',
        highlightWordTr: 'Ay',
        highlightWordEn: 'Moon',
      },
      {
        page: 2,
        chapterTr: 'Bölüm 2 · Derin Nefes',
        chapterEn: 'Chapter 2 · Deep Breath',
        text34Tr: 'Bobo derin bir nefes aldı, yavaşça verdi. Pijaması sıcacıktı.',
        text57Tr: 'Ateşböcekleri pencerenin önünde usulca dans ederken Bobo üç kez derin ve sakin nefes aldı.',
        textEn: 'As fireflies danced outside the window, Bobo took three slow, peaceful breaths.',
        highlightWordTr: 'Sakin',
        highlightWordEn: 'Calm',
      },
      {
        page: 3,
        chapterTr: 'Bölüm 3 · Tatlı Rüyalar',
        chapterEn: 'Chapter 3 · Sweet Dreams',
        text34Tr: 'İyi geceler yıldızlar, iyi geceler Bobo. Tatlı rüyalar!',
        text57Tr: 'Ninni melodisi yavaşça fısıldadı; yarın yeni renklerle uyanmak üzere herkes huzurla uyudu.',
        textEn: 'A gentle lullaby whispered goodnight as everyone drifted into cozy, colorful dreams.',
        highlightWordTr: 'Rüya',
        highlightWordEn: 'Dream',
      },
    ],
  },
];

export const PASSPORT_STAMPS_4 = [
  {
    id: 'stamp_artist_palette',
    title: 'Minik Ressam',
    requirementTr: 'Boyama veya Teraryum',
    bg: '#FCEEE9',
    accent: '#E07A5F',
  },
  {
    id: 'stamp_word_explorer',
    title: 'Kelime Kâşifi',
    requirementTr: '2+ TR/EN Kelime Dinle',
    bg: '#EAF4FA',
    accent: '#73AECF',
  },
  {
    id: 'stamp_habit_hero',
    title: 'Rutin Kahramanı',
    requirementTr: '2+ Günlük Rutin',
    bg: '#EEF7F0',
    accent: '#81B29A',
  },
  {
    id: 'stamp_color_scientist',
    title: 'Renk Bilgini',
    requirementTr: 'Oyun Parkında Renk Karıştır',
    bg: '#FDF7E3',
    accent: '#C86D4A',
  },
];

export function renderLibrarySceneSvg(sceneId, uid = 'p60') {
  const f = paperFilter(`${uid}_${sceneId}`);
  if (sceneId === 'scene_explorer_passport_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bobo Kâşif Pasaportu Masası">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="#F5EBDC"/>
    <!-- Open Storybook Passport Book -->
    <rect x="190" y="110" width="900" height="500" rx="34" fill="${C.wood}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="218" y="136" width="414" height="448" rx="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="648" y="136" width="414" height="448" rx="18" fill="#FFF9EE" stroke="${C.ink}" stroke-width="5"/>
    <line x1="640" y1="132" x2="640" y2="588" stroke="${C.ink}" stroke-width="6"/>
    <!-- Left Page Compass Rose -->
    <circle cx="425" cy="340" r="105" fill="#EDF5FA" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 8"/>
    <polygon points="425,250 448,325 515,340 448,355 425,430 402,355 335,340 402,325" fill="${C.sun}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Right Page 4 Stamp Slots -->
    <circle cx="760" cy="260" r="56" fill="none" stroke="${C.coral}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="945" cy="260" r="56" fill="none" stroke="${C.sky}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="760" cy="445" r="56" fill="none" stroke="${C.sage}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="945" cy="445" r="56" fill="none" stroke="${C.lavender}" stroke-width="4" stroke-dasharray="8 8"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ağaç Ev Masal Rafı">
  <defs>
    ${f}
    <linearGradient id="${uid}_lib" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF2E4"/>
      <stop offset="100%" stop-color="#EBDCC6"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_lib)"/>
    <!-- Round Treehouse Window -->
    <circle cx="640" cy="190" r="115" fill="#D9EEF9" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="686" cy="154" r="28" fill="${C.sun}" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="640" y1="75" x2="640" y2="305" stroke="${C.ink}" stroke-width="5"/>
    <line x1="525" y1="190" x2="755" y2="190" stroke="${C.ink}" stroke-width="5"/>
    <!-- Warm Wooden Bookshelves -->
    <rect x="90" y="340" width="1100" height="28" rx="12" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="90" y="575" width="1100" height="32" rx="12" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Decorative Books & Lantern -->
    <rect x="135" y="218" width="44" height="122" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="186" y="236" width="40" height="104" rx="8" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="234" y="210" width="46" height="130" rx="8" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1030" y="228" width="66" height="112" rx="18" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1063" cy="284" r="22" fill="#FFFDF8" opacity="0.85"/>
  </g>
</svg>`;
}

export function renderStorybookCoverSvg(bookId, uid = 'p60c') {
  const book = STORYBOOKS_4.find((b) => b.id === bookId) || STORYBOOKS_4[0];
  const f = paperFilter(`${uid}_${book.id}`);
  const isDark = book.nightDefault;

  let art = '';
  if (book.id === 'cover_rainbow_bridge') {
    art = `<path d="M58 250 A102 95 0 0 1 262 250" fill="none" stroke="${C.coral}" stroke-width="18"/>
      <path d="M74 250 A86 80 0 0 1 246 250" fill="none" stroke="${C.sun}" stroke-width="18"/>
      <path d="M90 250 A70 65 0 0 1 230 250" fill="none" stroke="${C.sage}" stroke-width="18"/>
      <circle cx="96" cy="252" r="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="224" cy="252" r="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>`;
  } else if (book.id === 'cover_sparkle_firetruck') {
    art = `<rect x="64" y="168" width="192" height="86" rx="22" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="176" y="182" width="56" height="38" rx="10" fill="#DDF0F9" stroke="${C.ink}" stroke-width="5"/>
      <rect x="86" y="144" width="110" height="24" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="108" cy="258" r="24" fill="${C.ink}" stroke="#FFFDF8" stroke-width="5"/>
      <circle cx="212" cy="258" r="24" fill="${C.ink}" stroke="#FFFDF8" stroke-width="5"/>
      <circle cx="242" cy="118" r="16" fill="#E1F4FC" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (book.id === 'cover_star_train') {
    art = `<rect x="66" y="164" width="186" height="88" rx="20" fill="${C.sage}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="84" y="114" width="52" height="52" rx="12" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="178" y="132" width="54" height="34" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="110" cy="256" r="22" fill="${C.ink}" stroke="${C.sun}" stroke-width="5"/>
      <circle cx="206" cy="256" r="22" fill="${C.ink}" stroke="${C.sun}" stroke-width="5"/>
      <circle cx="204" cy="96" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    art = `<path d="M188 106 A74 74 0 1 0 188 250 A56 56 0 1 1 188 106 Z" fill="${C.sun}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="222" cy="126" r="10" fill="#FFF7D6"/>
      <circle cx="242" cy="176" r="7" fill="#FFF7D6"/>
      <path d="M62 284 Q112 246 164 268 Q216 248 258 284 Z" fill="#4C5280" stroke="${C.ink}" stroke-width="5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400" role="img" aria-label="${book.titleTr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${book.id}_paper)">
    <!-- Hardcover Book Spine & Board -->
    <rect x="18" y="16" width="284" height="368" rx="34" fill="${book.bg}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="18" y="16" width="32" height="368" rx="14" fill="${book.accent}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Illustrated Medallion Frame -->
    <rect x="64" y="48" width="214" height="270" rx="26" fill="${isDark ? '#383E66' : '#FFFDF8'}" stroke="${C.ink}" stroke-width="5"/>
    ${art}
    <!-- Gold Ribbon Bookmark -->
    <polygon points="228,16 258,16 258,64 243,52 228,64" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`;
}

export function renderPassportStampSvg(stampId, uid = 'p60s') {
  const item = PASSPORT_STAMPS_4.find((s) => s.id === stampId) || PASSPORT_STAMPS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);

  let emblem = '';
  if (item.id === 'stamp_artist_palette') {
    emblem = `<ellipse cx="160" cy="164" rx="74" ry="56" fill="#EED0A8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="128" cy="144" r="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="164" cy="134" r="12" fill="${C.sun}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="198" cy="150" r="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="186" cy="186" r="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'stamp_word_explorer') {
    emblem = `<circle cx="160" cy="160" r="64" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="160" cy="160" rx="30" ry="64" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="96" y1="160" x2="224" y2="160" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="212" cy="108" r="14" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'stamp_habit_hero') {
    emblem = `<polygon points="160,88 182,138 236,144 196,180 208,234 160,206 112,234 124,180 84,144 138,138" fill="${C.sun}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M138 164 L154 180 L186 146" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else {
    emblem = `<path d="M136 92 L184 92 L184 138 L226 218 A20 20 0 0 1 208 244 L112 244 A20 20 0 0 1 94 218 L136 138 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M116 186 L204 186 L220 218 A14 14 0 0 1 206 236 L114 236 A14 14 0 0 1 100 218 Z" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="152" r="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <circle cx="160" cy="160" r="140" fill="${item.bg}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="160" r="120" fill="none" stroke="${item.accent}" stroke-width="5" stroke-dasharray="12 8"/>
    ${emblem}
  </g>
</svg>`;
}

export const PACK60_LIBRARY_PASSPORT = {
  id: '60-masal-kutuphanesi-genis-raf-v2',
  title: 'Geniş Masal Rafı: 4 Etkileşimli Kitap & Kâşif Pasaportu UI Seti v2',
  scenes: LIBRARY_SCENES_2,
  books: STORYBOOKS_4,
  stamps: PASSPORT_STAMPS_4,
};
