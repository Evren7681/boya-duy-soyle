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

export const EMOTION_WEATHER_6 = Object.freeze([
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

export const DINNER_THEMES_5 = Object.freeze([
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
export function resolveDinnerThemeByValueId(valueId) {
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
export function renderEmotionWeatherSvg(emotionId, { uid = 'emw' } = {}) {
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
export function renderDinnerCardFrameSvg(themeId, { uid = 'dcard' } = {}) {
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
