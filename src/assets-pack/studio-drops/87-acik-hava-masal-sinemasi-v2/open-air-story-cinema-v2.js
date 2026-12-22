// Paket 87 — Açık Hava Masal Sineması & Hatıra Bileti UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 3-frame TR/EN mini-films + downloadable 1200x640 Ticket (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const CINEMA_SCENES_2 = [
  {
    id: 'starlit_meadow_screen',
    titleTr: 'Yıldızlı Açık Hava Masal Sineması',
    titleEn: 'Starlit Open-Air Story Cinema',
    subtitleTr: 'Fenerler kısılır, masal perdesinde kısa filmler başlar!',
  },
  {
    id: 'ticket_booth_lanterns',
    titleTr: 'Sıcak Bilet Gişesi & Mısır Tezgâhı',
    titleEn: 'Cozy Ticket Booth & Popcorn Stand',
    subtitleTr: 'Hatıra biletini al ve yıldızlı battaniyeni ser.',
  },
];

export const MINI_FILMS_4 = [
  {
    id: 'flying_turtle',
    titleTr: 'Uçan Kaplumbağa',
    titleEn: 'The Flying Turtle',
    accent: '#76AC82',
    frames: [
      {
        tr: 'Kare 1: Minik kaplumbağa Tospik, rengârenk balonları sırtına bağladı.',
        en: 'Frame 1: Little turtle Tospik tied colorful balloons to its cozy shell.',
      },
      {
        tr: 'Kare 2: Yumuşak rüzgârla papatya çayırının üstünde süzülmeye başladı!',
        en: 'Frame 2: A gentle breeze lifted it smoothly above the daisy meadow!',
      },
      {
        tr: 'Kare 3: Kuşlara el sallayıp akşam yemeğine tam zamanında döndü!',
        en: 'Frame 3: It waved to the birds and landed right in time for dinner!',
      },
    ],
  },
  {
    id: 'cloud_kitten',
    titleTr: 'Bulutlu Kedi',
    titleEn: 'The Cloud Kitten',
    accent: '#E9947A',
    frames: [
      {
        tr: 'Kare 1: Pamuk kedi gökyüzündeki pofuduk bir buluta tırmandı.',
        en: 'Frame 1: Cotton kitten climbed onto a fluffy white cloud.',
      },
      {
        tr: 'Kare 2: Bulutun üstünde süt rengi yıldızlarla saklambaç oynadı.',
        en: 'Frame 2: It played hide-and-seek with milky stars on the cloud.',
      },
      {
        tr: 'Kare 3: Gökkuşağı kaydırağından kayarak yumuşak yastığına kondu!',
        en: 'Frame 3: It slid down a rainbow right onto its soft pillow!',
      },
    ],
  },
  {
    id: 'dancing_bear',
    titleTr: 'Dans Eden Ayı',
    titleEn: 'The Dancing Bear',
    accent: '#C98A5B',
    frames: [
      {
        tr: 'Kare 1: Koca ayı Mırıl ormanda neşeli bir ksilofon sesi duydu.',
        en: 'Frame 1: Gentle bear Miril heard a cheerful xylophone in the woods.',
      },
      {
        tr: 'Kare 2: Papatya tacını takıp sincaplarla birlikte vals yaptı!',
        en: 'Frame 2: It wore a daisy crown and danced happily with the squirrels!',
      },
      {
        tr: 'Kare 3: Bütün orman alkışladı ve birlikte bal çayı içtiler.',
        en: 'Frame 3: The whole forest cheered and shared warm honey tea.',
      },
    ],
  },
  {
    id: 'glow_firefly',
    titleTr: 'Işıltılı Ateşböceği',
    titleEn: 'The Glowing Firefly',
    accent: '#E5B44B',
    frames: [
      {
        tr: 'Kare 1: Minik ateşböceği Pırıl akşam olunca küçük fenerini yaktı.',
        en: 'Frame 1: Little firefly Piril lit its tiny lantern at dusk.',
      },
      {
        tr: 'Kare 2: Yolunu şaşıran kirpi dostuna çam ağaçlarının arasından yol gösterdi.',
        en: 'Frame 2: It guided a friendly hedgehog through the pine trees.',
      },
      {
        tr: 'Kare 3: Kirpi sıcak yuvasına ulaştı, Pırıl gökyüzünde bir yıldız gibi parladı!',
        en: 'Frame 3: The hedgehog reached home safely as Piril twinkled bright!',
      },
    ],
  },
];

export const CINEMA_SNACKS_4 = [
  { id: 'warm_popcorn', titleTr: 'Patlamış Mısır', titleEn: 'Warm Popcorn' },
  { id: 'apple_slices', titleTr: 'Elma Dilimleri', titleEn: 'Apple Slices' },
  { id: 'berry_juice', titleTr: 'Meyve Suyu', titleEn: 'Berry Juice' },
  { id: 'cozy_blanket', titleTr: 'Yıldızlı Battaniye', titleEn: 'Starry Blanket' },
];

function drawFilmArtwork(filmId, frameIdx = 0, cx = 480, cy = 228, scale = 1) {
  const offsetX = frameIdx === 0 ? -42 : frameIdx === 1 ? 0 : 42;
  const offsetY = frameIdx === 1 ? -18 : 0;

  let subject = '';
  if (filmId === 'flying_turtle') {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <!-- Balloons -->
      <line x1="0" y1="-22" x2="-22" y2="-76"/><circle cx="-24" cy="-86" r="18" fill="#EB7E6E"/>
      <line x1="0" y1="-22" x2="0" y2="-86"/><circle cx="0" cy="-98" r="19" fill="#F6D058"/>
      <line x1="0" y1="-22" x2="24" y2="-76"/><circle cx="26" cy="-86" r="18" fill="#77BBE0"/>
      <!-- Cozy turtle -->
      <path d="M-46 14 Q-46 -32 0 -32 Q46 -32 46 14 Z" fill="#76AC82"/>
      <ellipse cx="0" cy="18" rx="52" ry="14" fill="#A6CF98"/>
      <circle cx="56" cy="8" r="16" fill="#A6CF98"/>
      <circle cx="62" cy="4" r="3" fill="${INK}" stroke="none"/>
      <path d="M54 14 Q60 18 66 13" fill="none" stroke-width="2.5"/>
    </g>`;
  } else if (filmId === 'cloud_kitten') {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-66 28 Q-54 -4 -22 6 Q0 -16 30 4 Q62 -2 68 28 Q68 46 42 46 H-44 Q-68 46 -66 28 Z" fill="#FFFDF8"/>
      <circle cx="0" cy="-20" r="28" fill="#F5BE90"/>
      <path d="M-22 -36 L-26 -58 L-4 -42 Z" fill="#F5BE90"/>
      <path d="M22 -36 L26 -58 L4 -42 Z" fill="#F5BE90"/>
      <circle cx="-10" cy="-22" r="3.5" fill="${INK}" stroke="none"/>
      <circle cx="10" cy="-22" r="3.5" fill="${INK}" stroke="none"/>
      <path d="M-5 -12 Q0 -7 5 -12" fill="none"/>
    </g>`;
  } else if (filmId === 'dancing_bear') {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="24" rx="44" ry="42" fill="#C98A5B"/>
      <circle cx="0" cy="-28" r="32" fill="#D59A6C"/>
      <circle cx="-24" cy="-52" r="11" fill="#D59A6C"/>
      <circle cx="24" cy="-52" r="11" fill="#D59A6C"/>
      <ellipse cx="0" cy="-20" rx="14" ry="10" fill="#F6E2CA"/>
      <circle cx="-11" cy="-32" r="3.5" fill="${INK}" stroke="none"/>
      <circle cx="11" cy="-32" r="3.5" fill="${INK}" stroke="none"/>
      <path d="M-42 6 Q-64 -10 -54 -28" fill="none" stroke-width="12" stroke="#C98A5B"/>
      <path d="M42 6 Q64 -10 54 -28" fill="none" stroke-width="12" stroke="#C98A5B"/>
      <circle cx="-14" cy="-58" r="7" fill="#FFFDF8"/><circle cx="0" cy="-62" r="7" fill="#F8D25C"/><circle cx="14" cy="-58" r="7" fill="#FFFDF8"/>
    </g>`;
  } else {
    subject = `<g transform="translate(${offsetX},${offsetY})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="26" cy="8" r="34" fill="#FBE07D" opacity="0.45" stroke="none"/>
      <ellipse cx="-14" cy="-24" rx="22" ry="12" transform="rotate(-18 -14 -24)" fill="#FFFDF8"/>
      <ellipse cx="12" cy="-24" rx="22" ry="12" transform="rotate(18 12 -24)" fill="#FFFDF8"/>
      <ellipse cx="0" cy="4" rx="36" ry="22" fill="#6F8C78"/>
      <circle cx="26" cy="6" r="16" fill="#FCE072"/>
      <circle cx="-20" cy="0" r="3.5" fill="#FFFDF8" stroke="none"/>
      <path d="M-24 10 Q-16 16 -10 10" fill="none" stroke="#FFFDF8" stroke-width="2.5"/>
    </g>`;
  }

  return `<g transform="translate(${cx},${cy}) scale(${scale})">${subject}</g>`;
}

export function renderCinemaSceneSvg(sceneId = 'starlit_meadow_screen') {
  const fId = `p87_sc_${sceneId}_paper`;
  if (sceneId === 'ticket_booth_lanterns') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Sıcak Bilet Gişesi ve Mısır Tezgâhı">
      <defs>${paperFilterDef(fId)}</defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="#323C56"/>
        <circle cx="140" cy="86" r="36" fill="#FCE49C" stroke="${INK}" stroke-width="3.5"/>
        <rect x="0" y="396" width="960" height="144" fill="#708C69" stroke="${INK}" stroke-width="4"/>
        <!-- Striped cozy ticket booth -->
        <g transform="translate(278,128)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
          <rect x="44" y="80" width="316" height="224" rx="16" fill="#F5E5CC"/>
          <path d="M24 88 L202 18 L380 88 Z" fill="#D96B52"/>
          <rect x="86" y="114" width="232" height="118" rx="14" fill="#FFFDF8"/>
          <rect x="74" y="230" width="256" height="18" rx="8" fill="#C99663"/>
          <text x="202" y="180" text-anchor="middle" fill="${INK}" stroke="none" font-size="26" font-weight="bold" font-family="Georgia, serif">MASAL SİNEMASI</text>
        </g>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Yıldızlı Açık Hava Masal Sineması">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="#2E364E"/>
      <circle cx="116" cy="86" r="34" fill="#FCE49C" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="842" cy="76" r="5" fill="#FFFDF8"/><circle cx="776" cy="112" r="4" fill="#FFFDF8"/><circle cx="242" cy="64" r="4" fill="#FFFDF8"/>
      <!-- Meadow hills -->
      <path d="M0 398 Q240 364 480 394 Q720 424 960 384 V540 H0 Z" fill="#6D8E66" stroke="${INK}" stroke-width="4"/>
      <!-- Wooden outdoor cinema screen -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="206" y="346" width="20" height="74" fill="#9E7147"/>
        <rect x="734" y="346" width="20" height="74" fill="#9E7147"/>
        <rect x="176" y="84" width="608" height="278" rx="22" fill="#C99663"/>
        <rect x="198" y="106" width="564" height="234" rx="14" fill="#FAF4E6"/>
      </g>
      ${drawFilmArtwork('flying_turtle', 1, 480, 232, 0.95)}
    </g>
  </svg>`;
}

export function renderFilmPosterSvg(filmId = 'flying_turtle') {
  const fId = `p87_fp_${filmId}_paper`;
  const film = MINI_FILMS_4.find((f) => f.id === filmId) || MINI_FILMS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${film.titleTr}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF3E5"/>
      <rect x="20" y="20" width="280" height="280" rx="26" fill="${film.accent}" opacity="0.18" stroke="${INK}" stroke-width="4"/>
      ${drawFilmArtwork(filmId, 1, 160, 174, 1.02)}
    </g>
  </svg>`;
}

export function renderCinemaSnackSvg(snackId = 'warm_popcorn') {
  const fId = `p87_sn_${snackId}_paper`;
  const inner = {
    warm_popcorn: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <circle cx="130" cy="116" r="22" fill="#FFF6D6"/><circle cx="160" cy="102" r="24" fill="#FCE59B"/><circle cx="192" cy="116" r="22" fill="#FFF6D6"/>
      <polygon points="104,132 216,132 198,250 122,250" fill="#FFFDF8"/>
      <polygon points="124,132 146,132 142,250 128,250" fill="#E06D58"/>
      <polygon points="174,132 196,132 190,250 176,250" fill="#E06D58"/>
    </g>`,
    apple_slices: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <path d="M84 184 Q160 256 236 184 Q160 202 84 184 Z" fill="#E26D5A"/>
      <path d="M98 176 Q160 232 222 176 Q160 190 98 176 Z" fill="#FFF8E6"/>
      <path d="M104 128 Q160 184 216 128 Q160 144 104 128 Z" fill="#82B676"/>
      <path d="M114 122 Q160 166 206 122 Q160 134 114 122 Z" fill="#FFF8E6"/>
    </g>`,
    berry_juice: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <line x1="176" y1="68" x2="160" y2="128" stroke="#E06D58" stroke-width="8"/>
      <polygon points="116,120 204,120 192,248 128,248" fill="#E98A9C"/>
      <rect x="110" y="108" width="100" height="18" rx="9" fill="#FFFDF8"/>
    </g>`,
    cozy_blanket: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <rect x="66" y="104" width="188" height="128" rx="22" fill="#86A4C8"/>
      <line x1="66" y1="168" x2="254" y2="168" stroke="#FAF2E4" stroke-width="8"/>
      <line x1="160" y1="104" x2="160" y2="232" stroke="#FAF2E4" stroke-width="8"/>
      <path d="M160 144 L165 158 L180 160 L169 169 L172 183 L160 175 L148 183 L151 169 L140 160 L155 158 Z" fill="#FBE08A" stroke-width="3"/>
    </g>`,
  }[snackId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${snackId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF4E8"/>
      ${inner}
    </g>
  </svg>`;
}

/**
 * @param {{ filmId?: string, frameIdx?: number, lightsDimmed?: boolean, snackId?: string }} [opts]
 */
export function renderCinemaScreenStageSvg({
  filmId = 'flying_turtle',
  frameIdx = 0,
  lightsDimmed = true,
  snackId = 'warm_popcorn',
} = {}) {
  const fId = `p87_stage_${filmId}_${frameIdx}_paper`;
  const film = MINI_FILMS_4.find((f) => f.id === filmId) || MINI_FILMS_4[0];
  const skyFill = lightsDimmed ? '#2B334A' : '#4C5B7C';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Açık Hava Masal Sineması Canlı Perde">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="${skyFill}"/>
      <!-- String lanterns -->
      <path d="M0 44 Q240 88 480 48 Q720 88 960 44" fill="none" stroke="${INK}" stroke-width="3"/>
      <circle cx="140" cy="64" r="12" fill="${lightsDimmed ? '#F5C45B' : '#FFF4C2'}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="320" cy="68" r="12" fill="${lightsDimmed ? '#EB8A78' : '#FFD5CC'}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="640" cy="68" r="12" fill="${lightsDimmed ? '#9AD19A' : '#DFF5DF'}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="820" cy="64" r="12" fill="${lightsDimmed ? '#F5C45B' : '#FFF4C2'}" stroke="${INK}" stroke-width="2.5"/>
      <!-- Meadow -->
      <path d="M0 404 Q240 374 480 402 Q720 430 960 392 V540 H0 Z" fill="#698B63" stroke="${INK}" stroke-width="4"/>
      <!-- Outdoor wooden movie screen -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="196" y="344" width="22" height="78" fill="#9E7147"/>
        <rect x="742" y="344" width="22" height="78" fill="#9E7147"/>
        <rect x="166" y="88" width="628" height="274" rx="22" fill="#C99663"/>
        <rect x="188" y="108" width="584" height="234" rx="14" fill="#FAF4E6"/>
      </g>
      <!-- Active film frame -->
      ${drawFilmArtwork(filmId, frameIdx, 480, 232, 1.05)}
      <!-- Frame indicator text inside screen corner -->
      <text x="748" y="136" text-anchor="end" fill="#78685D" font-size="14" font-weight="700" font-family="sans-serif">${escapeXml(film.titleTr)} · ${frameIdx + 1}/3</text>
      <!-- Cozy meadow blanket & snack corner -->
      <rect x="330" y="428" width="300" height="84" rx="18" fill="#89A7CB" stroke="${INK}" stroke-width="3.5"/>
      <text x="480" y="476" text-anchor="middle" fill="#FFFDF8" font-size="16" font-weight="700" font-family="sans-serif">
        İkram: ${escapeXml(CINEMA_SNACKS_4.find((s) => s.id === snackId)?.titleTr || 'Patlamış Mısır')}
      </text>
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, filmId?: string, snackId?: string, seatNo?: string, lang?: 'tr' | 'en' }} [opts]
 */
export function buildCinemaTicketSvg({
  childName = 'Minik Kâşif',
  filmId = 'flying_turtle',
  snackId = 'warm_popcorn',
  seatNo = 'A-1',
  lang = 'tr',
} = {}) {
  const film = MINI_FILMS_4.find((f) => f.id === filmId) || MINI_FILMS_4[0];
  const snack = CINEMA_SNACKS_4.find((s) => s.id === snackId) || CINEMA_SNACKS_4[0];
  const safeName = escapeXml(childName || 'Minik Kâşif');
  const filmTitle = escapeXml(lang === 'en' ? film.titleEn : film.titleTr);
  const snackTitle = escapeXml(lang === 'en' ? snack.titleEn : snack.titleTr);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" width="1200" height="640" role="img" aria-label="Masal Sineması Hatıra Bileti">
    <defs>${paperFilterDef('p87_ticket_paper')}</defs>
    <g filter="url(#p87_ticket_paper)">
      <rect width="1200" height="640" fill="#2E364E"/>
      <!-- Ticket body with notched cutouts -->
      <path d="M56 56 H860 A36 36 0 0 0 932 56 H1144 V584 H932 A36 36 0 0 0 860 584 H56 Z" fill="#FAF4E6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="896" y1="104" x2="896" y2="536" stroke="#C8B69E" stroke-width="4" stroke-dasharray="14 12"/>
      <!-- Left artwork circle -->
      <circle cx="246" cy="320" r="148" fill="${film.accent}" opacity="0.22" stroke="${INK}" stroke-width="4"/>
      ${drawFilmArtwork(filmId, 1, 246, 336, 1.1)}
      <!-- Center info -->
      <text x="438" y="152" fill="#C86D4A" font-size="22" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'OPEN-AIR STORY CINEMA TICKET' : 'AÇIK HAVA MASAL SİNEMASI BİLETİ'}</text>
      <text x="438" y="232" fill="${INK}" font-size="48" font-weight="800" font-family="Georgia, serif">${filmTitle}</text>
      <line x1="438" y1="264" x2="836" y2="264" stroke="#E2D5C2" stroke-width="4"/>
      <text x="438" y="330" fill="#5A4B42" font-size="26" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'VIP Guest' : 'Özel İzleyici'}: ${safeName}</text>
      <text x="438" y="386" fill="#6B5B51" font-size="22" font-family="sans-serif">${lang === 'en' ? 'Cozy Treat' : 'Sinema İkramı'}: ${snackTitle}</text>
      <text x="438" y="514" fill="#8C7B6E" font-size="18" font-family="sans-serif">Boya · Duy · Söyle · Paket 87 Hatıra Bileti</text>
      <!-- Right stub -->
      <text x="1020" y="220" text-anchor="middle" fill="#78685D" font-size="20" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'SEAT' : 'KOLTUK'}</text>
      <text x="1020" y="294" text-anchor="middle" fill="${INK}" font-size="54" font-weight="800" font-family="monospace">${escapeXml(seatNo)}</text>
      <path d="M1020 356 L1030 384 L1060 386 L1037 404 L1044 432 L1020 416 L996 432 L1003 404 L980 386 L1010 384 Z" fill="#F6CD58" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <text x="1020" y="492" text-anchor="middle" fill="#C86D4A" font-size="18" font-weight="700" font-family="sans-serif">${lang === 'en' ? 'ADMIT ONE' : 'İYİ SEYİRLER'}</text>
    </g>
  </svg>`;
}

export function playCinemaProjectorCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [392, 493.88, 587.33].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } catch {
    // ignore
  }
}

export function playTicketChimeCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.085;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    });
  } catch {
    // ignore
  }
}

export function speakCinemaFrame(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.93;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore
  }
}

export function getOpenAirCinemaAssets() {
  return [
    ...CINEMA_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderCinemaSceneSvg(s.id),
    })),
    ...MINI_FILMS_4.map((f) => ({
      id: `film_${f.id}`,
      filename: `film-${f.id.replace(/_/g, '-')}.svg`,
      title: f.titleTr,
      category: 'film-poster',
      viewBox: '0 0 320 320',
      svg: renderFilmPosterSvg(f.id),
    })),
    ...CINEMA_SNACKS_4.map((sn) => ({
      id: `snack_${sn.id}`,
      filename: `snack-${sn.id.replace(/_/g, '-')}.svg`,
      title: sn.titleTr,
      category: 'cinema-snack',
      viewBox: '0 0 320 320',
      svg: renderCinemaSnackSvg(sn.id),
    })),
  ];
}
