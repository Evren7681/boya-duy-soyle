/**
 * Paket 31 — Bobo'nun Kış Harikalar Diyarı & Kardan Adam Atölyesi (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function softFace(cx, cy, r = 4, smileW = 14) {
  return `
    <circle cx="${cx - smileW}" cy="${cy - 4}" r="${r}" fill="${C}"/>
    <circle cx="${cx - smileW + 1.4}" cy="${cy - 5.4}" r="${r * 0.35}" fill="#FFFDF8"/>
    <circle cx="${cx + smileW}" cy="${cy - 4}" r="${r}" fill="${C}"/>
    <circle cx="${cx + smileW + 1.4}" cy="${cy - 5.4}" r="${r * 0.35}" fill="#FFFDF8"/>
    <ellipse cx="${cx - smileW - 7}" cy="${cy + 5}" rx="7" ry="4" fill="#F4A5AE" opacity="0.55"/>
    <ellipse cx="${cx + smileW + 7}" cy="${cy + 5}" rx="7" ry="4" fill="#F4A5AE" opacity="0.55"/>
    <path d="M ${cx - 8} ${cy + 5} Q ${cx} ${cy + 14} ${cx + 8} ${cy + 5}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

/** @type {const} */
export const SNOWMAN_PARTS_6 = [
  {
    id: 'carrot_scarf',
    tr: 'Havuç Burun & Atkı',
    en: 'Carrot Nose & Scarf',
    slot: 'neck',
    cheerTr: 'Havuç burun takıldı, sıcacık kırmızı atkı sarıldı!',
    accent: '#E86F5C',
    noteFreq: 523.25,
  },
  {
    id: 'cozy_beanie',
    tr: 'Ponponlu Mavi Bere',
    en: 'Pom-Pom Beanie',
    slot: 'head',
    cheerTr: 'Yumuşacık ponponlu bere kulakları sıcacık tutuyor!',
    accent: '#6FA9DC',
    noteFreq: 587.33,
  },
  {
    id: 'star_tophat',
    tr: 'Yıldızlı Silindir Şapka',
    en: 'Starry Top Hat',
    slot: 'head',
    cheerTr: 'Masal şapkasıyla kardan adamımız tam bir beyefendi oldu!',
    accent: '#59688A',
    noteFreq: 659.25,
  },
  {
    id: 'twig_mittens',
    tr: 'Dal Kollar & Eldivenler',
    en: 'Twig Arms & Mittens',
    slot: 'arms',
    cheerTr: 'El sallayan neşeli dal kollar ve yün eldivenler hazır!',
    accent: '#E99B58',
    noteFreq: 698.46,
  },
  {
    id: 'heart_sweater',
    tr: 'Kalpli Yün Süveter',
    en: 'Heart Wool Sweater',
    slot: 'body',
    cheerTr: 'Örgü kalpli kazak kardan adama çok yakıştı!',
    accent: '#E48BA4',
    noteFreq: 783.99,
  },
  {
    id: 'star_buttons',
    tr: 'Yıldız Düğmeler & Fener',
    en: 'Star Buttons & Lantern',
    slot: 'body',
    cheerTr: 'Altın yıldız düğmeler kar altında ışıl ışıl parlıyor!',
    accent: '#F5C451',
    noteFreq: 880.0,
  },
];

/** @type {const} */
export const WINTER_FRIENDS_6 = [
  {
    id: 'baby_penguin',
    tr: 'Yavru Penguen Pingu',
    en: 'Baby Penguin',
    soundTr: 'Paytak paytak kayıyorum, merhaba!',
    accent: '#6389B5',
    noteFreq: 523.25,
  },
  {
    id: 'snowy_owl',
    tr: 'Pofuduk Kar Baykuşu',
    en: 'Snowy Owl',
    soundTr: 'Hu-huu! Kar taneleri dans ediyor!',
    accent: '#B4C8DC',
    noteFreq: 587.33,
  },
  {
    id: 'red_sled',
    tr: 'Kırmızı Ahşap Kızak',
    en: 'Red Wooden Sled',
    soundTr: 'Vııııjjj! Tepeden aşağı neşeyle kayalım!',
    accent: '#E06B5E',
    noteFreq: 659.25,
  },
  {
    id: 'hot_cocoa',
    tr: 'Marşmelovlu Sıcak Kakao',
    en: 'Hot Cocoa Mug',
    soundTr: 'Mmm! Tarçınlı sıcak kakao ellerimizi ısıtıyor!',
    accent: '#B37A55',
    noteFreq: 698.46,
  },
  {
    id: 'snow_globe',
    tr: 'Sihirli Kar Küresi',
    en: 'Magic Snow Globe',
    soundTr: 'Salla bakalım! Minik çam ağacına kar yağıyor!',
    accent: '#78B7D8',
    noteFreq: 783.99,
  },
  {
    id: 'ice_skates',
    tr: 'Kurdeleli Buz Pateni',
    en: 'Ribbon Ice Skates',
    soundTr: 'Sııızz! Buz üstünde yıldız gibi dönüyoruz!',
    accent: '#86BFE0',
    noteFreq: 880.0,
  },
];

/** @type {const} */
export const WINTER_TREATS_2 = [
  {
    id: 'crystal_snowflake',
    tr: 'Kristal Kar Tanesi',
    en: 'Crystal Snowflake',
    cheerTr: 'Her kar tanesi tıpkı senin gibi eşsiz ve harika!',
    accent: '#7CC0E6',
  },
  {
    id: 'star_cookie',
    tr: 'Tarçınlı Yıldız Kurabiye',
    en: 'Cinnamon Star Cookie',
    cheerTr: 'Fırından yeni çıkmış sıcacık yıldız kurabiye!',
    accent: '#D89A5B',
  },
];

/** @type {const} */
export const WINTER_SCENES_2 = [
  {
    id: 'snowy_cabin_meadow',
    tr: 'Sıcacık Kulübe & Kar Çayırı',
    en: 'Cozy Cabin Snow Meadow',
    mood: 'day',
    descTr: 'Bacasından kalp şeklinde duman tüten ahşap kulübenin önünde kardan adam yapma zamanı.',
  },
  {
    id: 'aurora_ice_rink',
    tr: 'Kuzey Işıkları Buz Pisti',
    en: 'Aurora Glow Ice Rink',
    mood: 'twilight',
    descTr: 'Gökyüzünde pastel yeşil ve mor ışıklar dans ederken buz üstünde keyifli bir akşam.',
  },
];

/**
 * Web Audio ile kristal kış çanı / kızak zili tınısı çalar.
 * @param {number} [freq=659.25]
 */
export function playWinterBellCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [1, 1.5, 2].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * mult, now + idx * 0.06);
      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.09 / (idx + 1), now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.45);
    });
    setTimeout(() => ctx.close().catch(() => {}), 700);
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'carrot_scarf'|'cozy_beanie'|'star_tophat'|'twig_mittens'|'heart_sweater'|'star_buttons'} partId
 * @param {string} [uid='p31_sp']
 */
export function renderSnowmanPartSvg(partId, uid = 'p31_sp') {
  const id = `${uid}_${partId}`;
  let art = '';

  if (partId === 'carrot_scarf') {
    art = `
      <ellipse cx="200" cy="332" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <!-- Kırmızı örgü atkı -->
      <path d="M 92 198 C 115 170 285 170 308 198 C 322 216 312 248 286 254 C 242 264 158 264 114 254 C 88 248 78 216 92 198 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 135 186 L 142 256 M 185 182 L 188 260 M 235 184 L 232 258 M 275 190 L 270 254" stroke="#FFF4E6" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
      <path d="M 244 238 L 278 242 L 296 318 C 282 326 258 326 244 316 Z" fill="#D95B4A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 250 318 L 246 334 M 264 322 L 263 338 M 278 322 L 280 338 M 290 318 L 294 334" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Gülümseyen havuç burun -->
      <path d="M 118 124 C 118 104 142 94 166 102 L 284 126 C 296 129 296 141 284 144 L 166 164 C 142 172 118 160 118 140 Z" fill="#F2944B" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 178 112 Q 174 134 178 154 M 214 118 Q 210 134 214 149 M 248 124 Q 246 134 248 144" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round" opacity="0.6"/>
      <path d="M 122 124 C 102 114 96 100 108 94 C 116 90 124 106 126 116 C 110 106 94 114 98 126 C 102 134 116 132 122 130" fill="#7DB57E" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="148" cy="126" r="4" fill="${C}"/>
      <circle cx="164" cy="128" r="4" fill="${C}"/>
      <path d="M 148 140 Q 156 148 164 140" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (partId === 'cozy_beanie') {
    art = `
      <ellipse cx="200" cy="326" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <circle cx="200" cy="96" r="30" fill="#FFF8EE" stroke="${C}" stroke-width="5"/>
      <path d="M 184 86 Q 198 78 214 88 M 182 104 Q 200 112 218 102" fill="none" stroke="#C5D5E4" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 94 252 C 94 146 144 110 200 110 C 256 110 306 146 306 252 Z" fill="#6FA9DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 110 198 Q 140 180 170 198 T 230 198 T 290 198" fill="none" stroke="#FFF8EE" stroke-width="7" stroke-linecap="round"/>
      <circle cx="140" cy="158" r="7" fill="#F8D16C"/>
      <circle cx="200" cy="146" r="8" fill="#F8D16C"/>
      <circle cx="260" cy="158" r="7" fill="#F8D16C"/>
      <rect x="78" y="236" width="244" height="58" rx="26" fill="#E9F2FA" stroke="${C}" stroke-width="5"/>
      <path d="M 118 242 L 118 288 M 158 242 L 158 288 M 200 242 L 200 288 M 242 242 L 242 288 M 282 242 L 282 288" stroke="#9BBCD9" stroke-width="4.5" stroke-linecap="round"/>
    `;
  } else if (partId === 'star_tophat') {
    art = `
      <ellipse cx="200" cy="322" rx="128" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <path d="M 118 264 L 132 102 C 134 86 266 86 268 102 L 282 264 Z" fill="#59688A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 121 224 L 279 224 L 282 262 L 118 262 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="200" cy="272" rx="134" ry="28" fill="#4B5978" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="264" rx="84" ry="12" fill="#59688A"/>
      <path d="M 200 132 L 210 154 L 234 157 L 216 173 L 221 196 L 200 184 L 179 196 L 184 173 L 166 157 L 190 154 Z" fill="#F7CE68" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="152" cy="134" r="6" fill="#FFF4C2"/>
      <circle cx="248" cy="144" r="5" fill="#FFF4C2"/>
    `;
  } else if (partId === 'twig_mittens') {
    art = `
      <ellipse cx="200" cy="330" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <!-- Sol dal kol & turuncu eldiven -->
      <path d="M 62 244 L 154 202" stroke="#8A6146" stroke-width="14" stroke-linecap="round"/>
      <path d="M 62 244 L 154 202" stroke="${C}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M 136 174 C 136 146 174 144 182 172 L 186 210 C 188 228 160 238 144 228 C 128 218 126 196 136 174 Z" fill="#E99B58" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 122 184 C 110 176 116 160 132 168 L 144 180" fill="#E99B58" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="132" y="214" width="54" height="22" rx="10" fill="#FFF6E8" stroke="${C}" stroke-width="4.5"/>
      <!-- Sağ dal kol & yeşil eldiven -->
      <path d="M 338 244 L 246 202" stroke="#8A6146" stroke-width="14" stroke-linecap="round"/>
      <path d="M 264 174 C 264 146 226 144 218 172 L 214 210 C 212 228 240 238 256 228 C 272 218 274 196 264 174 Z" fill="#7AB88A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 278 184 C 290 176 284 160 268 168 L 256 180" fill="#7AB88A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="214" y="214" width="54" height="22" rx="10" fill="#FFF6E8" stroke="${C}" stroke-width="4.5"/>
      <!-- Minik kar tanesi süsü -->
      <circle cx="158" cy="186" r="6" fill="#FFF8EE"/>
      <circle cx="242" cy="186" r="6" fill="#FFF8EE"/>
    `;
  } else if (partId === 'heart_sweater') {
    art = `
      <ellipse cx="200" cy="332" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <path d="M 134 114 L 266 114 L 322 178 L 290 210 L 266 186 L 266 300 C 266 312 134 312 134 300 L 134 186 L 110 210 L 78 178 Z" fill="#E48BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="148" y="102" width="104" height="28" rx="14" fill="#FFF5E8" stroke="${C}" stroke-width="4.5"/>
      <rect x="134" y="280" width="132" height="26" rx="10" fill="#FFF5E8" stroke="${C}" stroke-width="4.5"/>
      <!-- Büyük pastel krem kalp -->
      <path d="M 200 248 C 166 224 154 202 162 184 C 170 168 190 170 200 184 C 210 170 230 168 238 184 C 246 202 234 224 200 248 Z" fill="#FFF5E8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="164" cy="152" r="5" fill="#F8D16C"/>
      <circle cx="236" cy="152" r="5" fill="#F8D16C"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="334" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <!-- 3 Altın Yıldız Düğme -->
      <g>
        <path d="M 134 110 L 144 132 L 168 135 L 150 151 L 155 174 L 134 162 L 113 174 L 118 151 L 100 135 L 124 132 Z" fill="#F5C451" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M 134 190 L 144 212 L 168 215 L 150 231 L 155 254 L 134 242 L 113 254 L 118 231 L 100 215 L 124 212 Z" fill="#F5C451" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="134" cy="144" r="3" fill="${C}"/>
        <circle cx="134" cy="224" r="3" fill="${C}"/>
      </g>
      <!-- Sıcacık Kış Feneri -->
      <path d="M 232 128 C 232 102 288 102 288 128" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 218 152 L 302 152 L 288 128 L 232 128 Z" fill="#59688A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="224" y="152" width="72" height="106" rx="14" fill="#FFF0B8" stroke="${C}" stroke-width="5"/>
      <ellipse cx="260" cy="204" rx="22" ry="30" fill="#FAD266" opacity="0.85"/>
      <path d="M 260 182 C 270 198 270 214 260 222 C 250 214 250 198 260 182 Z" fill="#F2944B" stroke="${C}" stroke-width="3.5"/>
      <rect x="216" y="258" width="88" height="22" rx="10" fill="#59688A" stroke="${C}" stroke-width="5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${partId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'baby_penguin'|'snowy_owl'|'red_sled'|'hot_cocoa'|'snow_globe'|'ice_skates'} friendId
 * @param {string} [uid='p31_wf']
 */
export function renderWinterFriendSvg(friendId, uid = 'p31_wf') {
  const id = `${uid}_${friendId}`;
  let art = '';

  if (friendId === 'baby_penguin') {
    art = `
      <ellipse cx="200" cy="340" rx="95" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Ayaklar -->
      <ellipse cx="166" cy="328" rx="26" ry="14" fill="#F2A44F" stroke="${C}" stroke-width="5"/>
      <ellipse cx="234" cy="328" rx="26" ry="14" fill="#F2A44F" stroke="${C}" stroke-width="5"/>
      <!-- Kanatlar -->
      <path d="M 118 202 C 80 214 78 266 112 276 C 126 280 132 252 132 224 Z" fill="#5B7DA6" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 282 202 C 320 214 322 266 288 276 C 274 280 268 252 268 224 Z" fill="#5B7DA6" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Gövde -->
      <path d="M 118 238 C 118 136 146 92 200 92 C 254 92 282 136 282 238 C 282 308 252 330 200 330 C 148 330 118 308 118 238 Z" fill="#5B7DA6" stroke="${C}" stroke-width="5"/>
      <!-- Krem göbek -->
      <path d="M 142 238 C 142 184 166 154 200 154 C 234 154 258 184 258 238 C 258 292 234 316 200 316 C 166 316 142 292 142 238 Z" fill="#FFFDF7" stroke="${C}" stroke-width="4"/>
      <!-- Kırmızı atkı -->
      <path d="M 134 188 Q 200 208 266 188 L 262 212 Q 200 232 138 212 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 224 208 L 248 208 L 256 254 L 230 250 Z" fill="#D95B4A" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Yüz & Gaga -->
      <circle cx="174" cy="144" r="6" fill="${C}"/>
      <circle cx="176" cy="142" r="2.2" fill="#FFFDF8"/>
      <circle cx="226" cy="144" r="6" fill="${C}"/>
      <circle cx="228" cy="142" r="2.2" fill="#FFFDF8"/>
      <ellipse cx="156" cy="158" rx="9" ry="5" fill="#F4A5AE" opacity="0.6"/>
      <ellipse cx="244" cy="158" rx="9" ry="5" fill="#F4A5AE" opacity="0.6"/>
      <path d="M 186 156 Q 200 148 214 156 Q 200 176 186 156 Z" fill="#F2A44F" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (friendId === 'snowy_owl') {
    art = `
      <ellipse cx="200" cy="340" rx="95" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Dal -->
      <path d="M 88 318 Q 200 304 312 320" fill="none" stroke="#8C6449" stroke-width="14" stroke-linecap="round"/>
      <path d="M 88 318 Q 200 304 312 320" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Gövde -->
      <path d="M 116 214 C 116 122 150 90 200 90 C 250 90 284 122 284 214 C 284 282 250 314 200 314 C 150 314 116 282 116 214 Z" fill="#F5F8FC" stroke="${C}" stroke-width="5"/>
      <!-- Kulak tüyleri -->
      <path d="M 136 118 L 122 84 L 164 102 Z" fill="#E3EDF6" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 264 118 L 278 84 L 236 102 Z" fill="#E3EDF6" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Kanatlar & benekler -->
      <path d="M 116 206 C 96 226 98 268 130 280 C 138 258 136 226 116 206 Z" fill="#DCE8F4" stroke="${C}" stroke-width="4.5"/>
      <path d="M 284 206 C 304 226 302 268 270 280 C 262 258 264 226 284 206 Z" fill="#DCE8F4" stroke="${C}" stroke-width="4.5"/>
      <path d="M 164 236 Q 174 246 184 236 M 216 236 Q 226 246 236 236 M 188 264 Q 200 274 212 264" fill="none" stroke="#9DB4CA" stroke-width="4" stroke-linecap="round"/>
      <!-- Göz halkaları -->
      <circle cx="172" cy="156" r="24" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="228" cy="156" r="24" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="174" cy="156" r="8" fill="${C}"/>
      <circle cx="177" cy="153" r="3" fill="#FFFDF8"/>
      <circle cx="226" cy="156" r="8" fill="${C}"/>
      <circle cx="229" cy="153" r="3" fill="#FFFDF8"/>
      <path d="M 192 168 L 208 168 L 200 184 Z" fill="#F2B450" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Pençeler -->
      <path d="M 176 308 L 170 322 M 184 310 L 184 324 M 216 310 L 216 324 M 224 308 L 230 322" stroke="#E8A14B" stroke-width="6" stroke-linecap="round"/>
    `;
  } else if (friendId === 'red_sled') {
    art = `
      <ellipse cx="200" cy="316" rx="142" ry="20" fill="#D5E6F3" opacity="0.8"/>
      <!-- Kızak ayakları -->
      <path d="M 74 246 C 54 246 48 278 72 292 L 328 292 C 344 292 346 276 332 274" fill="none" stroke="#B6C6D6" stroke-width="11" stroke-linecap="round"/>
      <path d="M 74 246 C 54 246 48 278 72 292 L 328 292 C 344 292 346 276 332 274" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Destekler -->
      <path d="M 122 246 L 122 288 M 200 246 L 200 288 M 280 246 L 280 288" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <!-- Kırmızı gövde -->
      <path d="M 88 214 L 314 214 C 330 214 334 246 314 246 L 88 246 C 72 246 72 214 88 214 Z" fill="#E06B5E" stroke="${C}" stroke-width="5"/>
      <path d="M 244 214 C 244 164 294 146 318 164 L 306 214 Z" fill="#F2944B" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Altın yıldız & şerit -->
      <line x1="102" y1="230" x2="296" y2="230" stroke="#F8D16C" stroke-width="5" stroke-linecap="round"/>
      <!-- Çekme ipi -->
      <path d="M 64 246 Q 94 192 128 214" fill="none" stroke="#C89B62" stroke-width="4.5" stroke-linecap="round"/>
    `;
  } else if (friendId === 'hot_cocoa') {
    art = `
      <ellipse cx="200" cy="336" rx="108" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Buhar -->
      <path d="M 164 114 Q 152 94 166 78 T 164 50" fill="none" stroke="#A6C4DC" stroke-width="5" stroke-linecap="round"/>
      <path d="M 204 106 Q 192 86 206 70 T 204 42" fill="none" stroke="#A6C4DC" stroke-width="5" stroke-linecap="round"/>
      <path d="M 244 116 Q 232 98 246 82" fill="none" stroke="#A6C4DC" stroke-width="5" stroke-linecap="round"/>
      <!-- Kulp -->
      <path d="M 278 184 C 332 184 332 276 278 276" fill="none" stroke="#E86F5C" stroke-width="18" stroke-linecap="round"/>
      <path d="M 278 184 C 332 184 332 276 278 276" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <!-- Kupa -->
      <path d="M 114 164 L 286 164 L 274 304 C 272 322 128 322 126 304 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kakao & Marşmelovlar -->
      <ellipse cx="200" cy="164" rx="86" ry="22" fill="#8D5A3C" stroke="${C}" stroke-width="5"/>
      <rect x="150" y="140" width="28" height="24" rx="9" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <rect x="188" y="132" width="30" height="26" rx="9" fill="#FFF2F6" stroke="${C}" stroke-width="4"/>
      <rect x="226" y="142" width="26" height="22" rx="8" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <!-- Kupa üstü gülen yüz -->
      ${softFace(200, 246, 5, 18)}
    `;
  } else if (friendId === 'snow_globe') {
    art = `
      <ellipse cx="200" cy="346" rx="112" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Küre camı -->
      <circle cx="200" cy="184" r="114" fill="#D9F0FC" stroke="${C}" stroke-width="5"/>
      <!-- İçindeki çam & kar tepesi -->
      <path d="M 102 238 Q 200 206 298 238 C 276 278 240 294 200 294 C 160 294 124 278 102 238 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <path d="M 200 112 L 240 168 L 222 168 L 252 214 L 148 214 L 178 168 L 160 168 Z" fill="#6AA87B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="190" y="214" width="20" height="22" rx="4" fill="#8C6143" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="108" r="9" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
      <!-- Uçuşan kar taneleri -->
      <circle cx="140" cy="144" r="6" fill="#FFFDF8"/>
      <circle cx="256" cy="140" r="7" fill="#FFFDF8"/>
      <circle cx="126" cy="192" r="5" fill="#FFFDF8"/>
      <circle cx="268" cy="186" r="6" fill="#FFFDF8"/>
      <circle cx="168" cy="116" r="5" fill="#FFFDF8"/>
      <path d="M 122 132 A 86 86 0 0 1 166 98" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
      <!-- Ahşap taban -->
      <path d="M 116 280 L 284 280 L 298 332 C 298 340 102 340 102 332 Z" fill="#B67C52" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="156" y="298" width="88" height="20" rx="8" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="340" rx="120" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Bıçak -->
      <path d="M 96 312 L 294 312 C 314 312 324 294 314 282" fill="none" stroke="#B6C8D8" stroke-width="10" stroke-linecap="round"/>
      <path d="M 96 312 L 294 312 C 314 312 324 294 314 282" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <line x1="138" y1="274" x2="138" y2="310" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <line x1="252" y1="274" x2="252" y2="310" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <!-- Paten botu -->
      <path d="M 112 114 L 194 114 L 204 202 C 234 202 292 214 294 252 C 296 270 282 278 260 278 L 116 278 C 102 278 98 264 102 246 Z" fill="#86BFE0" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Beyaz kürk yaka -->
      <rect x="102" y="96" width="102" height="30" rx="14" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <!-- Bağcıklar & pembe kurdele -->
      <path d="M 190 144 L 210 144 M 194 166 L 214 166 M 198 188 L 218 188" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
      <path d="M 206 138 C 228 120 248 134 224 150 C 246 154 236 174 208 152 Z" fill="#F094AA" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="152" cy="236" r="12" fill="#FFFDF8" opacity="0.65"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${friendId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'crystal_snowflake'|'star_cookie'} treatId
 * @param {string} [uid='p31_wt']
 */
export function renderWinterTreatSvg(treatId, uid = 'p31_wt') {
  const id = `${uid}_${treatId}`;
  const art =
    treatId === 'crystal_snowflake'
      ? `
      <circle cx="200" cy="200" r="134" fill="#E6F4FC" opacity="0.65"/>
      <g stroke="${C}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 200 72 L 200 328 M 88 136 L 312 264 M 312 136 L 88 264" stroke="#7CC0E6" stroke-width="14"/>
        <path d="M 200 72 L 200 328 M 88 136 L 312 264 M 312 136 L 88 264" stroke="${C}" stroke-width="4"/>
        <path d="M 176 108 L 200 132 L 224 108 M 176 292 L 200 268 L 224 292" fill="none" stroke="#7CC0E6" stroke-width="10"/>
        <path d="M 176 108 L 200 132 L 224 108 M 176 292 L 200 268 L 224 292" fill="none" stroke="${C}" stroke-width="3.5"/>
      </g>
      <circle cx="200" cy="200" r="44" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      ${softFace(200, 202, 4.2, 13)}
    `
      : `
      <ellipse cx="200" cy="328" rx="112" ry="18" fill="#EADCCF" opacity="0.75"/>
      <path d="M 200 76 L 236 150 L 318 162 L 258 218 L 272 298 L 200 260 L 128 298 L 142 218 L 82 162 L 164 150 Z" fill="#D89A5B" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 200 98 L 228 156 L 292 166 L 244 210 L 256 274 L 200 244 L 144 274 L 156 210 L 108 166 L 172 156 Z" fill="none" stroke="#FFF7EB" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
      <circle cx="200" cy="136" r="6" fill="#E86F5C"/>
      <circle cx="146" cy="182" r="6" fill="#7AB88A"/>
      <circle cx="254" cy="182" r="6" fill="#6FA9DC"/>
      ${softFace(200, 206, 4.5, 14)}
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${treatId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'snowy_cabin_meadow'|'aurora_ice_rink'} sceneId
 * @param {string} [uid='p31_sc']
 */
export function renderWinterSceneSvg(sceneId, uid = 'p31_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'snowy_cabin_meadow') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcacık Kulübe ve Kar Çayırı">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CBE4F7"/>
          <stop offset="65%" stop-color="#EBF5FC"/>
          <stop offset="100%" stop-color="#FFF7EA"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <!-- Yumuşak kış güneşi -->
        <circle cx="206" cy="136" r="56" fill="#FCE29C" stroke="${C}" stroke-width="4"/>
        <!-- Uzak karlı tepeler -->
        <path d="M 0 440 Q 260 310 560 410 T 1280 390 L 1280 720 L 0 720 Z" fill="#DFEEF8" stroke="${C}" stroke-width="4"/>
        <path d="M 0 510 Q 340 430 720 500 T 1280 480 L 1280 720 L 0 720 Z" fill="#F9FCFF" stroke="${C}" stroke-width="4.5"/>
        <!-- Çam ağaçları -->
        <g stroke="${C}" stroke-width="4.5" stroke-linejoin="round">
          <path d="M 164 260 L 228 380 L 198 380 L 246 468 L 82 468 L 130 380 L 100 380 Z" fill="#6CA57D"/>
          <path d="M 164 260 L 196 318 Q 164 334 132 318 Z" fill="#FFFDF8"/>
          <path d="M 1110 270 L 1168 386 L 1142 386 L 1184 468 L 1036 468 L 1078 386 L 1052 386 Z" fill="#6CA57D"/>
          <path d="M 1110 270 L 1138 326 Q 1110 340 1082 326 Z" fill="#FFFDF8"/>
        </g>
        <!-- Sıcacık ahşap kulübe -->
        <rect x="780" y="348" width="220" height="156" rx="12" fill="#C98E63" stroke="${C}" stroke-width="5"/>
        <rect x="936" y="254" width="34" height="72" rx="6" fill="#B56553" stroke="${C}" stroke-width="4.5"/>
        <!-- Kalp duman -->
        <circle cx="956" cy="222" r="16" fill="#FFFDF8" opacity="0.85"/>
        <circle cx="976" cy="192" r="22" fill="#FFFDF8" opacity="0.75"/>
        <path d="M 746 364 L 890 256 L 1034 364 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M 754 364 Q 890 276 1026 364" fill="none" stroke="#FFFDF8" stroke-width="14" stroke-linecap="round"/>
        <!-- Işıklı pencere & kapı -->
        <rect x="810" y="388" width="64" height="58" rx="10" fill="#FFE69A" stroke="${C}" stroke-width="4.5"/>
        <line x1="842" y1="388" x2="842" y2="446" stroke="${C}" stroke-width="3.5"/>
        <line x1="810" y1="417" x2="874" y2="417" stroke="${C}" stroke-width="3.5"/>
        <path d="M 902 504 L 902 406 C 902 386 966 386 966 406 L 966 504 Z" fill="#8C593B" stroke="${C}" stroke-width="4.5"/>
        <circle cx="950" cy="456" r="5" fill="#F8D16C"/>
        <!-- Kardan adam sahne yuvası -->
        <ellipse cx="480" cy="596" rx="150" ry="30" fill="#E3F0FA" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
        <!-- Uçuşan kar taneleri -->
        <circle cx="340" cy="160" r="7" fill="#FFFDF8"/>
        <circle cx="540" cy="120" r="6" fill="#FFFDF8"/>
        <circle cx="690" cy="200" r="8" fill="#FFFDF8"/>
        <circle cx="1040" cy="148" r="7" fill="#FFFDF8"/>
        <circle cx="430" cy="250" r="5" fill="#FFFDF8"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kuzey Işıkları Buz Pisti">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2D3D63"/>
        <stop offset="55%" stop-color="#4A6491"/>
        <stop offset="100%" stop-color="#87AED0"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_night)"/>
      <!-- Pastel Kuzey Işıkları kurdeleleri -->
      <path d="M 0 190 Q 260 90 540 170 T 1280 120 L 1280 230 Q 940 270 620 220 T 0 260 Z" fill="#8CE2C4" opacity="0.34"/>
      <path d="M 80 140 Q 420 50 760 150 T 1280 90 L 1280 180 Q 860 220 500 170 T 80 210 Z" fill="#C9A8F0" opacity="0.28"/>
      <!-- Yıldızlar & Hilal -->
      <path d="M 1060 96 A 42 42 0 1 0 1114 148 A 34 34 0 1 1 1060 96 Z" fill="#FCE7A2" stroke="${C}" stroke-width="3.5"/>
      <circle cx="210" cy="96" r="5" fill="#FFF8D8"/>
      <circle cx="380" cy="74" r="4" fill="#FFF8D8"/>
      <circle cx="660" cy="88" r="5" fill="#FFF8D8"/>
      <circle cx="880" cy="110" r="4" fill="#FFF8D8"/>
      <!-- Karlı kıyılar & parlayan buz pisti -->
      <path d="M 0 430 Q 320 370 640 420 T 1280 400 L 1280 720 L 0 720 Z" fill="#E9F4FC" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="640" cy="566" rx="460" ry="110" fill="#BDE3F7" stroke="${C}" stroke-width="5"/>
      <ellipse cx="640" cy="558" rx="390" ry="82" fill="#D7F0FC" opacity="0.8"/>
      <!-- Sıcak ışık dizisi direkleri -->
      <line x1="164" y1="340" x2="164" y2="510" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <line x1="1116" y1="340" x2="1116" y2="510" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 164 356 Q 640 426 1116 356" fill="none" stroke="${C}" stroke-width="3.5"/>
      <circle cx="310" cy="382" r="10" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="480" cy="396" r="10" fill="#F4A5AE" stroke="${C}" stroke-width="3"/>
      <circle cx="640" cy="402" r="10" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="800" cy="396" r="10" fill="#8CE2C4" stroke="${C}" stroke-width="3"/>
      <circle cx="970" cy="382" r="10" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WINTER_PACK31 = {
    SNOWMAN_PARTS_6,
    WINTER_FRIENDS_6,
    WINTER_TREATS_2,
    WINTER_SCENES_2,
    playWinterBellCue,
    renderSnowmanPartSvg,
    renderWinterFriendSvg,
    renderWinterTreatSvg,
    renderWinterSceneSvg,
  };
}
