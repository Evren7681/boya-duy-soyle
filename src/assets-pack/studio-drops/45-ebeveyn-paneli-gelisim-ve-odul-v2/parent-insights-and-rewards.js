/**
 * Boya · Duy · Söyle — Paket 45: Ebeveyn Gelişim Panosu, Haftalık Takvim & Çocuk Başarı Köşesi UI Seti v2
 * Art Bible: #3D322C organik kontur, kâğıt greni filtresi, sakin ebeveyn editöryal sulu boya paleti.
 * 10 bağımsız UI SVG (2 Ebeveyn Başlık Sahnesi + 4 Gelişim Alanı Madalyonu + 4 Takvim/Ödül/Mola Bileşeni).
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="41" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const PARENT_BANNERS_2 = [
  {
    id: 'banner_weekly_growth_garden',
    tr: 'Haftalık Gelişim Bahçesi',
    en: 'Weekly Growth Garden Banner',
    descTr: 'Ebeveyn panosu üst başlığı: büyüyen iyilik ağacı, masal günlüğü ve huzurlu çay fincanı',
  },
  {
    id: 'banner_calm_timer_shield',
    tr: 'Sakin Ekran Zamanlayıcı Kalkanı',
    en: 'Calm Screen Timer Shield Banner',
    descTr: 'Günlük süre sınırı, reklamsız güvenli alan ve akşam sakin modu başlığı',
  },
];

export const SKILL_MEDALLIONS_4 = [
  {
    id: 'skill_language_stories',
    tr: 'Dil & Hikâye',
    en: 'Language & Stories',
    progress: 86,
    weeklyMetricTr: '5 masal · 18 yeni kelime',
    accent: '#73AECF',
  },
  {
    id: 'skill_creativity_color',
    tr: 'Yaratıcılık & Boyama',
    en: 'Creativity & Painting',
    progress: 92,
    weeklyMetricTr: '7 eser · 4 fırça dokusu',
    accent: '#E07A5F',
  },
  {
    id: 'skill_empathy_feelings',
    tr: 'Duygu & Empati',
    en: 'Empathy & Feelings',
    progress: 78,
    weeklyMetricTr: '4 nefes molası · 6 paylaşım',
    accent: '#81B29A',
  },
  {
    id: 'skill_nature_curiosity',
    tr: 'Doğa & Merak',
    en: 'Nature & Curiosity',
    progress: 84,
    weeklyMetricTr: '9 keşif durağı · 3 mevsim',
    accent: '#E8B858',
  },
];

export const REWARD_FRAMES_4 = [
  {
    id: 'widget_weekly_star_calendar',
    tr: 'Haftalık Yıldız Takvimi',
    en: 'Weekly Star Calendar Board',
    role: 'calendar',
  },
  {
    id: 'widget_sticker_celebration',
    tr: 'Altın Çıkartma Kurdelesi',
    en: 'Golden Sticker Celebration Rosette',
    role: 'celebration',
  },
  {
    id: 'widget_parent_voice_note',
    tr: 'Ebeveyn Sesli Mesaj Kartı',
    en: 'Parent Voice Note Envelope',
    role: 'voice_note',
  },
  {
    id: 'widget_screen_time_rest_cloud',
    tr: 'Sakin Mola & Dinlenme Bulutu',
    en: 'Screen Time Gentle Rest Cloud',
    role: 'rest_cloud',
  },
];

export function renderParentBannerSvg(bannerId, uid = 'p45') {
  const fId = `${uid}_${bannerId}_paper`;
  const gBg = `${uid}_${bannerId}_bg`;

  if (bannerId === 'banner_weekly_growth_garden') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${bannerId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDF8EE"/>
          <stop offset="100%" stop-color="#EFE4D2"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="1184" height="404" rx="36" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <!-- Soft Rolling Hills -->
        <path d="M8 312 Q290 230 610 292 T1192 276 L1192 376 Q1192 412 1156 412 L44 412 Q8 412 8 376 Z" fill="#C9DEC9" stroke="${INK}" stroke-width="4.5"/>
        <path d="M8 348 Q380 302 740 344 T1192 328 L1192 376 Q1192 412 1156 412 L44 412 Q8 412 8 376 Z" fill="#A6C7AA" stroke="${INK}" stroke-width="4"/>
        <!-- Sun -->
        <circle cx="1044" cy="108" r="46" fill="#F5D57C" stroke="${INK}" stroke-width="4.5"/>
        <!-- Kindness Tree (Left) -->
        <path d="M190 326 L190 198" stroke="#A6764E" stroke-width="24" stroke-linecap="round"/>
        <path d="M190 326 L190 198" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="152" cy="176" r="56" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="228" cy="172" r="52" fill="#92BE9F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="192" cy="126" r="58" fill="#77A78F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="172" cy="144" r="10" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
        <circle cx="224" cy="166" r="9" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
        <circle cx="144" cy="186" r="9" fill="#EA9AB2" stroke="${INK}" stroke-width="3"/>
        <!-- Open Parent Journal & Warm Teacup (Right) -->
        <g transform="translate(768 186)">
          <rect x="0" y="54" width="212" height="122" rx="18" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
          <path d="M14 64 Q60 54 106 68 L106 164 Q60 152 14 164 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
          <path d="M106 68 Q152 54 198 64 L198 164 Q152 152 106 164 Z" fill="#F8EFE2" stroke="${INK}" stroke-width="4"/>
          <line x1="34" y1="96" x2="88" y2="96" stroke="${INK}" stroke-width="3" opacity="0.35" stroke-linecap="round"/>
          <line x1="34" y1="118" x2="80" y2="118" stroke="${INK}" stroke-width="3" opacity="0.35" stroke-linecap="round"/>
          <circle cx="152" cy="112" r="22" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
          <!-- Teacup -->
          <path d="M236 108 L302 108 L294 156 C292 168 246 168 244 156 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M300 118 C320 118 320 144 297 144" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M256 88 Q262 76 256 64" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M278 88 Q284 76 278 64" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round"/>
        </g>
        <!-- Fluttering Butterfly -->
        <g transform="translate(520 118)">
          <ellipse cx="-14" cy="-6" rx="16" ry="12" fill="#EA9AB2" stroke="${INK}" stroke-width="3.5"/>
          <ellipse cx="14" cy="-6" rx="16" ry="12" fill="#EA9AB2" stroke="${INK}" stroke-width="3.5"/>
          <line x1="0" y1="-16" x2="0" y2="14" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${bannerId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EEF5F7"/>
        <stop offset="100%" stop-color="#DCEAEF"/>
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="1184" height="404" rx="36" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
    <g filter="url(#${fId})">
      <!-- Protective Shield (Left) -->
      <path d="M196 86 L296 122 L296 220 C296 286 244 330 196 346 C148 330 96 286 96 220 L96 122 Z" fill="#81B29A" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M196 112 L272 140 L272 216 C272 268 232 304 196 318 C160 304 120 268 120 216 L120 140 Z" fill="#F8F3EA" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M162 214 L188 240 L236 184" fill="none" stroke="#C86D4A" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Wooden Hourglass (Center-Right) -->
      <g transform="translate(888 86)">
        <rect x="0" y="0" width="144" height="22" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
        <rect x="0" y="226" width="144" height="22" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
        <path d="M22 22 L122 22 C122 86 86 114 72 124 C86 134 122 162 122 226 L22 226 C22 162 58 134 72 124 C58 114 22 86 22 22 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M36 52 L108 52 C100 84 82 104 72 112 C62 104 44 84 36 52 Z" fill="#F2CC6B"/>
        <path d="M32 222 C44 190 62 178 72 178 C82 178 100 190 112 222 Z" fill="#E8B858"/>
      </g>
      <!-- Calm Stars & Crescent -->
      <path d="M746 118 A34 34 0 1 0 780 176 A26 26 0 1 1 746 118 Z" fill="#F6D884" stroke="${INK}" stroke-width="4"/>
      <circle cx="468" cy="112" r="7" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      <circle cx="534" cy="296" r="8" fill="#EA9AB2" stroke="${INK}" stroke-width="3"/>
      <path d="M402 212 Q560 176 710 220" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="10 10" opacity="0.28"/>
    </g>
  </svg>`;
}

export function renderSkillMedallionSvg(skillId, uid = 'p45') {
  const fId = `${uid}_${skillId}_paper`;
  const gBg = `${uid}_${skillId}_bg`;
  let inner = '';

  if (skillId === 'skill_language_stories') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FAFD"/>
          <stop offset="100%" stop-color="#D4E9F4"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M54 148 Q87 132 120 148 L120 82 Q87 68 54 84 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 148 Q153 132 186 148 L186 84 Q153 68 120 82 Z" fill="#F6ECE0" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 82 L120 154" stroke="${INK}" stroke-width="4.5"/>
        <path d="M110 54 L120 34 L130 54 L150 62 L130 70 L120 90 L110 70 L90 62 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="64" y="160" width="112" height="14" rx="7" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
      </g>`;
  } else if (skillId === 'skill_creativity_color') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF9F5"/>
          <stop offset="100%" stop-color="#F6DFD5"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M122 54 C166 54 190 88 182 126 C176 154 156 144 146 156 C136 168 150 184 122 184 C78 184 54 152 58 112 C62 74 88 54 122 54 Z" fill="#E6C39A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="94" cy="94" r="13" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="132" cy="84" r="13" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="158" cy="112" r="13" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="92" cy="134" r="13" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="126" cy="154" r="11" fill="#FFF9F5" stroke="${INK}" stroke-width="4"/>
      </g>`;
  } else if (skillId === 'skill_empathy_feelings') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FBF6"/>
          <stop offset="100%" stop-color="#D6EBDD"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M62 156 C78 176 112 184 120 184 C128 184 162 176 178 156 C158 152 138 156 120 168 C102 156 82 152 62 156 Z" fill="#81B29A" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 156 C86 130 68 106 72 86 C76 66 102 62 120 82 C138 62 164 66 168 86 C172 106 154 130 120 156 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="102" cy="96" r="7" fill="#F8C2B0" opacity="0.7"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F6E5BA"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <circle cx="120" cy="120" r="64" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="120" cy="120" r="50" fill="none" stroke="#DFC8A6" stroke-width="3" stroke-dasharray="6 6"/>
        <polygon points="120,76 136,120 120,164 104,120" fill="#81B29A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="120,76 136,120 104,120" fill="#E07A5F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="120" cy="120" r="9" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${skillId}">${inner}</svg>`;
}

export function renderRewardFrameSvg(widgetId, uid = 'p45') {
  const fId = `${uid}_${widgetId}_paper`;
  const gBg = `${uid}_${widgetId}_bg`;

  if (widgetId === 'widget_weekly_star_calendar') {
    const stars = [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const cx = 68 + i * 47;
        const filled = i < 5;
        return `<g transform="translate(${cx} 166)">
          <circle cx="0" cy="0" r="19" fill="${filled ? '#F4CC6A' : '#EFE7DB'}" stroke="${INK}" stroke-width="3.5"/>
          <path d="M0 -11 L3.5 -3 L12 -2 L5.5 3.5 L7.5 11.5 L0 7 L-7.5 11.5 L-5.5 3.5 L-12 -2 L-3.5 -3 Z" fill="${filled ? '#FFFDF8' : '#D6C8B6'}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        </g>`;
      })
      .join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F5E9D6"/>
        </linearGradient>
      </defs>
      <rect x="14" y="28" width="392" height="256" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="14" y="28" width="392" height="62" rx="26" fill="#C86D4A" stroke="${INK}" stroke-width="5.5"/>
        <rect x="92" y="14" width="22" height="36" rx="8" fill="#E8B858" stroke="${INK}" stroke-width="4"/>
        <rect x="306" y="14" width="22" height="36" rx="8" fill="#E8B858" stroke="${INK}" stroke-width="4"/>
        <line x1="56" y1="126" x2="364" y2="126" stroke="${INK}" stroke-width="3" opacity="0.2" stroke-linecap="round"/>
        ${stars}
        <rect x="64" y="224" width="292" height="22" rx="11" fill="#E9DEC9" stroke="${INK}" stroke-width="3.5"/>
        <rect x="64" y="224" width="210" height="22" rx="11" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
      </g>
    </svg>`;
  }

  if (widgetId === 'widget_sticker_celebration') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF4"/>
          <stop offset="100%" stop-color="#F7E4BD"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="392" height="272" rx="32" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M168 184 L144 264 L182 242 L204 266 L210 198 Z" fill="#E07A5F" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M252 184 L276 264 L238 242 L216 266 L210 198 Z" fill="#73AECF" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="210" cy="128" r="72" fill="#F2CC6B" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="210" cy="128" r="54" fill="#FFFDF8" stroke="${INK}" stroke-width="4" stroke-dasharray="8 6"/>
        <path d="M210 86 L222 114 L252 116 L229 135 L236 164 L210 148 L184 164 L191 135 L168 116 L198 114 Z" fill="#E07A5F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="96" cy="88" r="9" fill="#81B29A" stroke="${INK}" stroke-width="3"/>
        <circle cx="326" cy="96" r="8" fill="#EA9AB2" stroke="${INK}" stroke-width="3"/>
      </g>
    </svg>`;
  }

  if (widgetId === 'widget_parent_voice_note') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDF8F4"/>
          <stop offset="100%" stop-color="#F2E2D8"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="392" height="272" rx="32" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="66" y="72" width="288" height="170" rx="22" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
        <path d="M70 84 L210 168 L350 84" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="210" cy="166" r="28" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/>
        <path d="M210 179 C197 169 193 160 197 154 C201 149 208 152 210 158 C212 152 219 149 223 154 C227 160 223 169 210 179 Z" fill="#FFFDF8"/>
        <path d="M126 52 Q210 26 294 52" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>
        <path d="M156 64 Q210 46 264 64" fill="none" stroke="#73AECF" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3E3B63"/>
        <stop offset="100%" stop-color="#282646"/>
      </linearGradient>
    </defs>
    <rect x="14" y="14" width="392" height="272" rx="32" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      <circle cx="90" cy="72" r="4.5" fill="#FFF7D6"/>
      <circle cx="332" cy="82" r="5" fill="#FFF7D6"/>
      <circle cx="294" cy="58" r="3.5" fill="#FFF7D6"/>
      <path d="M106 212 C78 212 72 174 102 162 C102 126 150 110 182 130 C206 104 260 110 274 144 C308 148 320 190 294 210 C282 216 128 216 106 212 Z" fill="#EDE6F7" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M168 170 Q178 178 188 170" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M222 170 Q232 178 242 170" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M196 184 Q205 191 214 184" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M276 86 L284 104 L304 106 L289 118 L293 137 L276 127 L259 137 L263 118 L248 106 L268 104 Z" fill="#F6D884" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

export function playGentleBellCue() {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      gain.gain.setValueAtTime(0.001, now + i * 0.09);
      gain.gain.linearRampToValueAtTime(0.08, now + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.09 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.38);
    });
    setTimeout(() => ctx.close().catch(() => {}), 700);
  } catch {
    // Sessiz devam
  }
}

if (typeof window !== 'undefined') {
  window.BDS_PARENT_INSIGHTS_PACK45 = {
    PARENT_BANNERS_2,
    SKILL_MEDALLIONS_4,
    REWARD_FRAMES_4,
    renderParentBannerSvg,
    renderSkillMedallionSvg,
    renderRewardFrameSvg,
    playGentleBellCue,
  };
}
