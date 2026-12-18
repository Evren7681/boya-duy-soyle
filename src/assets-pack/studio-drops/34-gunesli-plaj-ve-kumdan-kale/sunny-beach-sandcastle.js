/**
 * Paket 34 — Bobo'nun Güneşli Plajı & Kumdan Kale Atölyesi (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

export const SANDCASTLE_PARTS_6 = [
  {
    id: 'main_tower',
    tr: 'Orta Kum Kulesi',
    en: 'Center Sand Tower',
    cheerTr: 'Kocaman yumuşacık orta kum kulemiz yükseldi!',
    accent: '#E8C58E',
    noteFreq: 523.25,
  },
  {
    id: 'shell_gate',
    tr: 'Deniz Kabuğu Kapı',
    en: 'Seashell Gate',
    cheerTr: 'Sedef kabuklu kapı kalemize çok yakıştı!',
    accent: '#EC9DB4',
    noteFreq: 587.33,
  },
  {
    id: 'waving_flag',
    tr: 'Dalgalanan Plaj Bayrağı',
    en: 'Waving Beach Flag',
    cheerTr: 'Rüzgârda neşeyle dalgalanan bayrak en tepeye dikildi!',
    accent: '#E46F61',
    noteFreq: 659.25,
  },
  {
    id: 'star_turret',
    tr: 'Yıldızlı Kule Başlığı',
    en: 'Starry Turret Cap',
    cheerTr: 'Güneş ışığında parlayan kule çatısı hazır!',
    accent: '#78B7DC',
    noteFreq: 698.46,
  },
  {
    id: 'wood_bridge',
    tr: 'Minik Ahşap Köprü',
    en: 'Little Wood Bridge',
    cheerTr: 'Yengeç dostumuz bu minik köprüden geçebilir!',
    accent: '#C98E62',
    noteFreq: 783.99,
  },
  {
    id: 'starfish_badge',
    tr: 'Denizyıldızı Süsü',
    en: 'Starfish Ornament',
    cheerTr: 'Gülümseyen denizyıldızı kalemizin uğur rozeti oldu!',
    accent: '#F29B59',
    noteFreq: 880.0,
  },
];

export const BEACH_ITEMS_6 = [
  {
    id: 'beach_ball',
    tr: 'Çizgili Plaj Topu',
    en: 'Striped Beach Ball',
    soundTr: 'Zıp zıp! Rengârenk top kumda zıplıyor!',
    accent: '#E86F5C',
    noteFreq: 523.25,
  },
  {
    id: 'bucket_spade',
    tr: 'Kova & Kürek Takımı',
    en: 'Bucket & Spade',
    soundTr: 'Kumu doldur, ters çevir, işte harika bir kule!',
    accent: '#F5C451',
    noteFreq: 587.33,
  },
  {
    id: 'friendly_crab',
    tr: 'Gülümseyen Pembe Yengeç',
    en: 'Friendly Pink Crab',
    soundTr: 'Tık tık yan yan yürüyorum, merhaba arkadaşım!',
    accent: '#EA7D7B',
    noteFreq: 659.25,
  },
  {
    id: 'happy_seagull',
    tr: 'Neşeli Martı',
    en: 'Happy Seagull',
    soundTr: 'Viiik viik! Deniz rüzgârında süzülüyorum!',
    accent: '#82B8DC',
    noteFreq: 698.46,
  },
  {
    id: 'beach_umbrella',
    tr: 'Çizgili Plaj Şemsiyesi',
    en: 'Striped Beach Umbrella',
    soundTr: 'Gölgede dinlenip su içmek harika hissettiriyor!',
    accent: '#6FA9DC',
    noteFreq: 783.99,
  },
  {
    id: 'duck_floatie',
    tr: 'Ördekli Yüzme Simidi',
    en: 'Duck Swim Ring',
    soundTr: 'Vak vak! Sığ sularda güvenle yüzüyoruz!',
    accent: '#F7CE68',
    noteFreq: 880.0,
  },
];

export const BEACH_TREATS_2 = [
  {
    id: 'watermelon_slice',
    tr: 'Tatlı Karpuz Dilimi',
    en: 'Sweet Watermelon Slice',
    cheerTr: 'Serin ve sulu yaz karpuzu hepimizi ferahlattı!',
    accent: '#E46A6A',
  },
  {
    id: 'spiral_seashell',
    tr: 'Sarmal Deniz Kabuğu',
    en: 'Spiral Seashell',
    cheerTr: 'Kulağına yaklaştır, denizin fısıltısını duyacaksın!',
    accent: '#F2B9A5',
  },
];

export const BEACH_SCENES_2 = [
  {
    id: 'sunny_sand_bay',
    tr: 'Güneşli Kum Koyu',
    en: 'Sunny Sand Bay',
    mood: 'day',
    descTr: 'Yumuşak altın kumlar ve turkuaz dalgalarla kumdan kale kurma sahnesi.',
  },
  {
    id: 'sunset_lighthouse_beach',
    tr: 'Gün Batımı Fener Plajı',
    en: 'Sunset Lighthouse Beach',
    mood: 'sunset',
    descTr: 'Pembe-turuncu gökyüzünde deniz feneri ışığıyla huzurlu akşam plajı.',
  },
];

/**
 * Web Audio ile yumuşak yaz marimbası / dalga tınısı çalar.
 * @param {number} [freq=587.33]
 */
export function playBeachWaveCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.25, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.065);
      gain.gain.setValueAtTime(0.001, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.065 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.4);
    });
    setTimeout(() => ctx.close().catch(() => {}), 720);
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'main_tower'|'shell_gate'|'waving_flag'|'star_turret'|'wood_bridge'|'starfish_badge'} partId
 * @param {string} [uid='p34_sc']
 */
export function renderSandcastlePartSvg(partId, uid = 'p34_sc') {
  const id = `${uid}_${partId}`;
  let art = '';

  if (partId === 'main_tower') {
    art = `
      <ellipse cx="200" cy="336" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 106 324 L 122 146 L 278 146 L 294 324 Z" fill="#E8C58E" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kale burçları -->
      <path d="M 110 146 L 110 108 L 146 108 L 146 130 L 182 130 L 182 108 L 218 108 L 218 130 L 254 130 L 254 108 L 290 108 L 290 146 Z" fill="#F0D2A2" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Pencere kemeri -->
      <path d="M 176 238 L 176 196 C 176 176 224 176 224 196 L 224 238 Z" fill="#8A6C52" stroke="${C}" stroke-width="4.5"/>
      <circle cx="148" cy="276" r="5" fill="#C49A62"/>
      <circle cx="252" cy="264" r="6" fill="#C49A62"/>
      <circle cx="238" cy="296" r="4" fill="#C49A62"/>
    `;
  } else if (partId === 'shell_gate') {
    art = `
      <ellipse cx="200" cy="336" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 104 324 L 104 192 C 104 104 296 104 296 192 L 296 324 Z" fill="#F2B9A5" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 134 324 L 134 214 C 134 150 266 150 266 214 L 266 324 Z" fill="#FFF2E6" stroke="${C}" stroke-width="4.5"/>
      <!-- Deniz kabuğu yelpazesi üstte -->
      <path d="M 154 148 C 154 106 246 106 246 148 Z" fill="#EC8BA4" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 116 L 200 148 M 176 122 L 188 148 M 224 122 L 212 148" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="200" cy="256" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (partId === 'waving_flag') {
    art = `
      <ellipse cx="200" cy="336" rx="96" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <line x1="142" y1="88" x2="142" y2="328" stroke="#8C6245" stroke-width="12" stroke-linecap="round"/>
      <line x1="142" y1="88" x2="142" y2="328" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="142" cy="84" r="12" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <path d="M 148 98 C 204 82 246 126 306 106 L 284 152 L 306 196 C 246 216 204 172 148 188 Z" fill="#E46F61" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 218 124 L 225 142 L 244 144 L 230 156 L 234 174 L 218 164 L 202 174 L 206 156 L 192 144 L 211 142 Z" fill="#FFF7DF" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
    `;
  } else if (partId === 'star_turret') {
    art = `
      <ellipse cx="200" cy="334" rx="118" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 122 320 L 122 222 L 278 222 L 278 320 Z" fill="#E8C58E" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="94,228 200,82 306,228" fill="#78B7DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="200" cy="76" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="174" cy="176" r="9" fill="#FFF7DF"/>
      <circle cx="224" cy="186" r="8" fill="#FFF7DF"/>
      <circle cx="200" cy="144" r="7" fill="#FFF7DF"/>
    `;
  } else if (partId === 'wood_bridge') {
    art = `
      <ellipse cx="200" cy="326" rx="142" ry="18" fill="#D5ECF7" opacity="0.8"/>
      <path d="M 64 268 Q 200 184 336 268 L 336 300 Q 200 226 64 300 Z" fill="#C98E62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 80 206 Q 200 132 320 206" fill="none" stroke="#B67A4F" stroke-width="10" stroke-linecap="round"/>
      <path d="M 80 206 Q 200 132 320 206" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <line x1="94" y1="204" x2="94" y2="274" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="164" y1="176" x2="164" y2="242" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="236" y1="176" x2="236" y2="242" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="306" y1="204" x2="306" y2="274" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="336" rx="112" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 200 72 C 216 72 228 134 242 152 C 258 164 322 154 326 172 C 330 190 272 216 264 234 C 258 252 288 308 272 320 C 256 332 216 286 200 286 C 184 286 144 332 128 320 C 112 308 142 252 136 234 C 128 216 70 190 74 172 C 78 154 142 164 158 152 C 172 134 184 72 200 72 Z" fill="#F29B59" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="200" cy="126" r="6" fill="#FCE29C"/>
      <circle cx="136" cy="186" r="6" fill="#FCE29C"/>
      <circle cx="264" cy="186" r="6" fill="#FCE29C"/>
      ${happyFace(200, 206, 15)}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${partId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'beach_ball'|'bucket_spade'|'friendly_crab'|'happy_seagull'|'beach_umbrella'|'duck_floatie'} itemId
 * @param {string} [uid='p34_bi']
 */
export function renderBeachItemSvg(itemId, uid = 'p34_bi') {
  const id = `${uid}_${itemId}`;
  let art = '';

  if (itemId === 'beach_ball') {
    art = `
      <ellipse cx="200" cy="336" rx="104" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <circle cx="200" cy="200" r="118" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 200 82 C 142 124 142 276 200 318 C 122 318 82 262 82 200 C 82 138 122 82 200 82 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 82 C 258 124 258 276 200 318 C 278 318 318 262 318 200 C 318 138 278 82 200 82 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 82 C 166 138 166 262 200 318 C 234 262 234 138 200 82 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="196" r="24" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
    `;
  } else if (itemId === 'bucket_spade') {
    art = `
      <ellipse cx="200" cy="340" rx="118" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <!-- Kürek -->
      <path d="M 262 114 L 296 294" stroke="#6FA9DC" stroke-width="14" stroke-linecap="round"/>
      <path d="M 262 114 L 296 294" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="258" cy="100" r="20" fill="none" stroke="${C}" stroke-width="6"/>
      <path d="M 272 268 L 326 260 L 320 320 C 316 336 286 340 278 324 Z" fill="#6FA9DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kova sapı -->
      <path d="M 102 182 C 102 104 254 104 254 182" fill="none" stroke="${C}" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Kova gövdesi -->
      <path d="M 96 176 L 260 176 L 238 322 C 236 334 120 334 118 322 Z" fill="#F5C451" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="88" y="162" width="180" height="24" rx="12" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <path d="M 178 224 L 186 244 L 206 246 L 190 260 L 194 280 L 178 270 L 162 280 L 166 260 L 150 246 L 170 244 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (itemId === 'friendly_crab') {
    art = `
      <ellipse cx="200" cy="330" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <!-- Kıskaçlar -->
      <path d="M 124 206 L 94 166" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
      <path d="M 94 168 C 66 154 68 114 98 114 C 104 128 96 138 110 144 C 118 134 112 120 122 114 C 140 124 132 162 94 168 Z" fill="#EA7D7B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 276 206 L 306 166" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
      <path d="M 306 168 C 334 154 332 114 302 114 C 296 128 304 138 290 144 C 282 134 288 120 278 114 C 260 124 268 162 306 168 Z" fill="#EA7D7B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Ayaklar -->
      <path d="M 118 264 L 84 286 M 134 286 L 106 312 M 282 264 L 316 286 M 266 286 L 294 312" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <!-- Göz sapları -->
      <line x1="168" y1="184" x2="162" y2="144" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="232" y1="184" x2="238" y2="144" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="162" cy="138" r="16" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="164" cy="138" r="6" fill="${C}"/>
      <circle cx="238" cy="138" r="16" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="236" cy="138" r="6" fill="${C}"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="242" rx="92" ry="64" fill="#EA7D7B" stroke="${C}" stroke-width="5"/>
      <ellipse cx="152" cy="248" rx="9" ry="5" fill="#F8BDC4" opacity="0.7"/>
      <ellipse cx="248" cy="248" rx="9" ry="5" fill="#F8BDC4" opacity="0.7"/>
      <path d="M 180 250 Q 200 268 220 250" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (itemId === 'happy_seagull') {
    art = `
      <ellipse cx="200" cy="340" rx="94" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <!-- Bacaklar -->
      <path d="M 180 278 L 180 326 L 164 330 M 222 278 L 222 326 L 238 330" fill="none" stroke="#F2A44F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Gövde -->
      <path d="M 114 234 C 114 186 156 172 214 176 C 266 180 306 206 314 234 C 284 274 232 288 182 284 C 138 280 114 260 114 234 Z" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <!-- Gri kanat -->
      <path d="M 164 218 C 206 196 266 206 290 236 C 254 256 200 258 164 242 Z" fill="#A6BFD4" stroke="${C}" stroke-width="4.5"/>
      <!-- Baş & Denizci şapkası -->
      <circle cx="156" cy="154" r="46" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 122 120 Q 156 96 190 120 L 184 134 L 128 134 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
      <path d="M 112 152 L 76 164 L 114 172 Z" fill="#F2A44F" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="144" cy="150" r="5.5" fill="${C}"/>
      <ellipse cx="156" cy="166" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    `;
  } else if (itemId === 'beach_umbrella') {
    art = `
      <ellipse cx="200" cy="342" rx="108" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <line x1="200" y1="96" x2="200" y2="338" stroke="#C98E62" stroke-width="12" stroke-linecap="round"/>
      <line x1="200" y1="96" x2="200" y2="338" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Şemsiye kubbesi -->
      <path d="M 64 222 C 74 102 326 102 336 222 Q 290 202 254 222 Q 200 200 146 222 Q 110 202 64 222 Z" fill="#6FA9DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 146 222 C 156 128 184 108 200 108 C 216 108 244 128 254 222 Q 200 200 146 222 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="96" r="10" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="336" rx="122" ry="18" fill="#D5ECF7" opacity="0.8"/>
      <!-- Simit halkası -->
      <ellipse cx="200" cy="254" rx="118" ry="62" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="252" rx="58" ry="26" fill="#DDF3FC" stroke="${C}" stroke-width="4.5"/>
      <!-- Ördek başı & güneş gözlüğü -->
      <circle cx="132" cy="156" r="46" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 88 158 C 64 156 64 180 94 178 Z" fill="#F2944B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="104" y="138" width="26" height="18" rx="7" fill="#5D7FA3" stroke="${C}" stroke-width="4"/>
      <rect x="138" y="138" width="26" height="18" rx="7" fill="#5D7FA3" stroke="${C}" stroke-width="4"/>
      <line x1="130" y1="146" x2="138" y2="146" stroke="${C}" stroke-width="4"/>
      <path d="M 122 174 Q 134 184 146 174" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${itemId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'watermelon_slice'|'spiral_seashell'} treatId
 * @param {string} [uid='p34_bt']
 */
export function renderBeachTreatSvg(treatId, uid = 'p34_bt') {
  const id = `${uid}_${treatId}`;
  const art =
    treatId === 'watermelon_slice'
      ? `
      <ellipse cx="200" cy="322" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 68 184 A 136 136 0 0 0 332 184 Z" fill="#6DB378" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 86 184 A 118 118 0 0 0 314 184 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <path d="M 98 184 A 104 104 0 0 0 302 184 Z" fill="#E86F6A" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="144" cy="218" rx="5" ry="9" transform="rotate(-20 144 218)" fill="${C}"/>
      <ellipse cx="256" cy="218" rx="5" ry="9" transform="rotate(20 256 218)" fill="${C}"/>
      <ellipse cx="170" cy="256" rx="5" ry="8" fill="${C}"/>
      <ellipse cx="230" cy="256" rx="5" ry="8" fill="${C}"/>
      ${happyFace(200, 214, 16)}
    `
      : `
      <ellipse cx="200" cy="330" rx="112" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 96 220 C 96 124 304 124 304 220 C 304 282 252 316 200 316 C 148 316 96 282 96 220 Z" fill="#F5C3B3" stroke="${C}" stroke-width="5"/>
      <path d="M 200 132 L 200 314 M 154 146 L 180 312 M 246 146 L 220 312 M 118 178 L 164 306 M 282 178 L 236 306" stroke="${C}" stroke-width="3.5" opacity="0.55" stroke-linecap="round"/>
      <circle cx="200" cy="224" r="34" fill="#FFF4EC" stroke="${C}" stroke-width="4"/>
      ${happyFace(200, 222, 12)}
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${treatId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'sunny_sand_bay'|'sunset_lighthouse_beach'} sceneId
 * @param {string} [uid='p34_sc']
 */
export function renderBeachSceneSvg(sceneId, uid = 'p34_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'sunny_sand_bay') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Kum Koyu">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#AEE0F8"/>
          <stop offset="100%" stop-color="#EBF8FD"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <circle cx="1090" cy="126" r="62" fill="#FCE29C" stroke="${C}" stroke-width="4.5"/>
        <!-- Turkuaz deniz -->
        <rect x="0" y="344" width="1280" height="190" fill="#74C4DC" stroke="${C}" stroke-width="4"/>
        <path d="M 0 468 Q 160 440 320 468 T 640 468 T 960 468 T 1280 468 L 1280 540 L 0 540 Z" fill="#A5DFEE"/>
        <!-- Minik yelkenli -->
        <path d="M 210 356 L 310 356 L 292 384 L 228 384 Z" fill="#E86F5C" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="260,264 260,350 306,350" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Altın kum plajı -->
        <path d="M 0 486 Q 360 442 740 494 T 1280 476 L 1280 720 L 0 720 Z" fill="#F4DCAD" stroke="${C}" stroke-width="4.5"/>
        <!-- Kumdan kale sahne yuvası -->
        <ellipse cx="640" cy="604" rx="210" ry="38" fill="#E9CB92" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Gün Batımı Fener Plajı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_sun" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4B5E8"/>
        <stop offset="48%" stop-color="#F8C6B8"/>
        <stop offset="100%" stop-color="#FCE5A6"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_sun)"/>
      <circle cx="640" cy="340" r="88" fill="#FFE69A" stroke="${C}" stroke-width="4"/>
      <rect x="0" y="366" width="1280" height="170" fill="#86B4D4" stroke="${C}" stroke-width="4"/>
      <!-- Kayalık & Deniz Feneri -->
      <path d="M 940 440 Q 1080 340 1280 380 L 1280 540 L 900 540 Z" fill="#9E8F84" stroke="${C}" stroke-width="4.5"/>
      <path d="M 1046 392 L 1062 210 L 1118 210 L 1134 392 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="1055" y="264" width="70" height="36" fill="#E46F61" stroke="${C}" stroke-width="3.5"/>
      <rect x="1058" y="176" width="64" height="34" rx="6" fill="#FFE69A" stroke="${C}" stroke-width="4"/>
      <polygon points="1048,176 1090,136 1132,176" fill="#E46F61" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 0 492 Q 360 456 760 502 T 1280 486 L 1280 720 L 0 720 Z" fill="#EED0A2" stroke="${C}" stroke-width="4.5"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_BEACH_PACK34 = {
    SANDCASTLE_PARTS_6,
    BEACH_ITEMS_6,
    BEACH_TREATS_2,
    BEACH_SCENES_2,
    playBeachWaveCue,
    renderSandcastlePartSvg,
    renderBeachItemSvg,
    renderBeachTreatSvg,
    renderBeachSceneSvg,
  };
}
