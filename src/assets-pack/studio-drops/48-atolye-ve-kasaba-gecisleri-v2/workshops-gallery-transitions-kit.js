/**
 * Boya · Duy · Söyle — Paket 48: Atölyeler Meydanı, Sergi Duvarı & Kutlama Geçişleri UI Seti v2
 * Art Bible: #3D322C organik kontur, kâğıt greni filtresi, Calm Tech sulu boya paleti.
 * 10 bağımsız UI SVG (4 Atölye Kapısı Kartı + 2 Sergi Duvarı Çerçevesi + 4 Kutlama & Sürpriz Geçiş Madalyonu).
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="48" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const WORKSHOP_DOORS_4 = [
  {
    id: 'door_tailor_atelier',
    tr: 'Masal Terzisi',
    en: 'Storybook Tailor Workshop',
    subtitleTr: 'Şapka, pelerin ve neşeli kumaşlar seç',
    accent: '#B497D6',
    actionLabel: 'Yeni Kombin Dene',
    resultText: 'Bobo yıldızlı lavanta pelerinini giydi ve etrafında döndü!',
  },
  {
    id: 'door_magic_garage',
    tr: 'Sihirli Garaj',
    en: 'Magic Car Wash & Garage',
    subtitleTr: 'Çamurlu itfaiyeyi köpüklerle yıka',
    accent: '#73AECF',
    actionLabel: 'Köpükle Yıka',
    resultText: 'Fışşş! İtfaiye kamyonu pırıl pırıl parladı, kornası çaldı!',
  },
  {
    id: 'door_warm_bakery',
    tr: 'Sıcak Fırın',
    en: 'Warm Bakery Kitchen',
    subtitleTr: 'Tarçınlı yıldız kurabiye pişir',
    accent: '#E07A5F',
    actionLabel: 'Kurabiye Pişir',
    resultText: 'Ding! Mis gibi vanilyalı yıldız kurabiyeler fırından çıktı!',
  },
  {
    id: 'door_origami_desk',
    tr: 'Origami Masası',
    en: 'Paper Origami Table',
    subtitleTr: 'Renkli kâğıttan tekne ve kuş katla',
    accent: '#81B29A',
    actionLabel: 'Kâğıt Tekne Katla',
    resultText: 'Kat-kat-kat! Mavi kâğıt teknen derede süzülmeye hazır!',
  },
];

export const GALLERY_FRAMES_2 = [
  { id: 'gallery_wall_banner', tr: 'Çocuk Sanat Sergisi Duvarı', en: 'Child Art Gallery Wall Banner' },
  { id: 'gallery_wooden_frame', tr: 'Ahşap Sergi Çerçevesi', en: 'Wooden Keepsake Frame' },
];

export const CELEBRATION_BADGES_4 = [
  { id: 'celebrate_new_sticker', tr: 'Yeni Çıkartma Kazandın', en: 'New Sticker Earned' },
  { id: 'celebrate_town_secret', tr: 'Kasaba Sürprizi Bulundu', en: 'Town Secret Found' },
  { id: 'celebrate_kindness_leaf', tr: 'İyilik Yaprağı Açtı', en: 'Kindness Leaf Bloomed' },
  { id: 'celebrate_music_encore', tr: 'Orman Alkışı', en: 'Forest Encore' },
];

export function renderWorkshopDoorSvg(doorId, uid = 'p48') {
  const fId = `${uid}_${doorId}_paper`;
  const gBg = `${uid}_${doorId}_bg`;
  let inner = '';

  if (doorId === 'door_tailor_atelier') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FAF6FD"/>
          <stop offset="100%" stop-color="#E7DDF4"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M116 264 L116 140 A94 94 0 0 1 304 140 L304 264 Z" fill="#B497D6" stroke="${INK}" stroke-width="5.5"/>
        <path d="M138 264 L138 144 A72 72 0 0 1 282 144 L282 264 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
        <!-- Tailor Dress & Star Cape -->
        <path d="M188 124 L232 124 L254 226 L166 226 Z" fill="#EA9AB2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M188 124 C196 106 224 106 232 124" fill="none" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="210" cy="172" r="14" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <!-- Spool & Button -->
        <rect x="64" y="176" width="36" height="44" rx="8" fill="#E07A5F" stroke="${INK}" stroke-width="4"/>
        <circle cx="344" cy="196" r="18" fill="#81B29A" stroke="${INK}" stroke-width="4"/>
      </g>`;
  } else if (doorId === 'door_magic_garage') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F2FAFD"/>
          <stop offset="100%" stop-color="#D4EBF4"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M84 120 L210 54 L336 120 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <rect x="102" y="120" width="216" height="142" rx="14" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
        <!-- Cute Firetruck inside Garage -->
        <rect x="136" y="164" width="144" height="64" rx="16" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/>
        <rect x="220" y="174" width="44" height="26" rx="8" fill="#C9E9F6" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="168" cy="232" r="18" fill="#52463F" stroke="${INK}" stroke-width="4"/>
        <circle cx="248" cy="232" r="18" fill="#52463F" stroke="${INK}" stroke-width="4"/>
        <!-- Soap Bubbles -->
        <circle cx="144" cy="144" r="14" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="176" cy="136" r="10" fill="#FFFFFF" stroke="#73AECF" stroke-width="3"/>
        <circle cx="282" cy="148" r="13" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
      </g>`;
  } else if (doorId === 'door_warm_bakery') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFBF2"/>
          <stop offset="100%" stop-color="#F6E3CA"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <!-- Striped Awning -->
        <path d="M84 114 Q115 138 146 114 Q177 138 208 114 Q239 138 270 114 Q301 138 336 114 L326 68 L94 68 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="108" y="122" width="204" height="136" rx="18" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
        <!-- Smiling Cupcake / Cookie -->
        <path d="M164 202 L256 202 L244 246 L176 246 Z" fill="#E6B884" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M156 202 C156 164 190 144 210 148 C230 144 264 164 264 202 Z" fill="#EA9AB2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="210" cy="142" r="12" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="196" cy="184" r="3.5" fill="${INK}"/>
        <circle cx="224" cy="184" r="3.5" fill="${INK}"/>
        <path d="M204 192 Q210 198 216 192" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F5FBF6"/>
          <stop offset="100%" stop-color="#D7EBDD"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M56 226 Q134 202 210 224 T364 218 L364 266 L56 266 Z" fill="#9BD0E6" stroke="${INK}" stroke-width="4.5"/>
        <!-- Origami Paper Boat -->
        <polygon points="122,196 298,196 266,236 154,236" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="210,82 266,196 154,196" fill="#F2CC6B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="210" y1="82" x2="210" y2="196" stroke="${INK}" stroke-width="4"/>
        <!-- Origami Paper Bird -->
        <polygon points="94,104 134,88 122,126" fill="#EA9AB2" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="294,102 336,88 318,128" fill="#81B29A" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${doorId}">${inner}</svg>`;
}

export function renderGalleryFrameSvg(frameId, uid = 'p48') {
  const fId = `${uid}_${frameId}_paper`;
  const gBg = `${uid}_${frameId}_bg`;

  if (frameId === 'gallery_wall_banner') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 320" width="1200" height="320" role="img" aria-label="${frameId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FDF7EC"/>
          <stop offset="100%" stop-color="#F2E4D0"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="1184" height="304" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M44 74 Q600 132 1156 74" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <rect x="148" y="92" width="136" height="156" rx="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" transform="rotate(-4 216 170)"/>
        <circle cx="216" cy="158" r="30" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <rect x="532" y="106" width="136" height="156" rx="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
        <path d="M562 214 Q600 156 638 214 Z" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <rect x="916" y="92" width="136" height="156" rx="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" transform="rotate(4 984 170)"/>
        <path d="M956 176 A28 28 0 0 1 1012 176" fill="none" stroke="#E07A5F" stroke-width="9" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360" role="img" aria-label="${frameId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#E4BA89"/>
        <stop offset="100%" stop-color="#C5935F"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect x="18" y="18" width="324" height="324" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="6"/>
      <rect x="46" y="46" width="268" height="268" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="180" cy="30" r="7" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
    </g>
  </svg>`;
}

export function renderCelebrationBadgeSvg(badgeId, uid = 'p48') {
  const fId = `${uid}_${badgeId}_paper`;
  const gBg = `${uid}_${badgeId}_bg`;
  const palette =
    badgeId === 'celebrate_new_sticker'
      ? ['#FFFDF2', '#F7E3B4', '#E07A5F']
      : badgeId === 'celebrate_town_secret'
        ? ['#F3FAFD', '#D4EBF4', '#73AECF']
        : badgeId === 'celebrate_kindness_leaf'
          ? ['#F4FBF6', '#D6EBDD', '#81B29A']
          : ['#FAF6FD', '#E7DDF4', '#B497D6'];

  const icon =
    badgeId === 'celebrate_new_sticker'
      ? `<path d="M110 52 L126 90 L166 94 L135 120 L144 160 L110 139 L76 160 L85 120 L54 94 L94 90 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      : badgeId === 'celebrate_town_secret'
        ? `<circle cx="110" cy="108" r="46" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/><polygon points="110,72 124,108 110,144 96,108" fill="#E07A5F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
        : badgeId === 'celebrate_kindness_leaf'
          ? `<path d="M68 152 C68 92 108 58 158 60 C158 116 124 156 68 152 Z" fill="#81B29A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M68 152 L134 86" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`
          : `<circle cx="86" cy="138" r="18" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/><path d="M102 134 L102 72 L148 62 L148 122" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="132" cy="126" r="18" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${badgeId}">
    <defs>
      ${paperFilter(fId)}
      <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${palette[0]}"/>
        <stop offset="100%" stop-color="${palette[1]}"/>
      </radialGradient>
    </defs>
    <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      ${icon}
      <circle cx="52" cy="64" r="6" fill="${palette[2]}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="168" cy="156" r="6" fill="#F2CC6B" stroke="${INK}" stroke-width="2.5"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORKSHOPS_GALLERY_PACK48 = {
    WORKSHOP_DOORS_4,
    GALLERY_FRAMES_2,
    CELEBRATION_BADGES_4,
    renderWorkshopDoorSvg,
    renderGalleryFrameSvg,
    renderCelebrationBadgeSvg,
  };
}
