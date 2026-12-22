// Paket 100 — 100. Paket & 50. Oda Büyük Altın Şenlik Salonu v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 golden jubilee scenes,
// 4 century milestone medallions, 4 thematic 50-room memory bells & downloadable 1200x850 Golden Diploma (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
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

export const JUBILEE_SCENES_2 = [
  {
    id: 'grand_century_hall',
    titleTr: '100. Paket Büyük Altın Şenlik Salonu',
    titleEn: '100th Pack Grand Golden Jubilee Hall',
    subtitleTr: '50 odalık keşif yolculuğunu 4 anı teması, şenlik zilleri ve Altın Diploma ile kutla!',
  },
  {
    id: 'starlight_fifty_arch',
    titleTr: '50. Oda Yıldızlı Altın Kemer Meydanı',
    titleEn: '50th Room Starlight Golden Arch Square',
    subtitleTr: 'Bobo, Pipo, Lulu ve Toto fenerler altında seninle birlikte şenlik çanlarını çalıyor!',
  },
];

export const CENTURY_MEDALLIONS_4 = [
  {
    id: 'med_100_packs',
    badgeText: '100',
    titleTr: '100 Studio Drop',
    titleEn: '100 Studio Drops',
    accent: '#D9A234',
    ribbon: '#C86D4A',
  },
  {
    id: 'med_50_rooms',
    badgeText: '50',
    titleTr: '50 Canlı Oda',
    titleEn: '50 Live Rooms',
    accent: '#C86D4A',
    ribbon: '#5E9A74',
  },
  {
    id: 'med_1211_svgs',
    badgeText: '1.211',
    titleTr: '1.211 Masal Çizimi',
    titleEn: '1,211 Story Artworks',
    accent: '#5E9A74',
    ribbon: '#D9A234',
  },
  {
    id: 'med_master_explorer',
    badgeText: '★',
    titleTr: 'Büyük Altın Kâşif',
    titleEn: 'Grand Golden Explorer',
    accent: '#6F89B8',
    ribbon: '#D9A234',
  },
];

export const JUBILEE_MEMORIES_4 = [
  {
    id: 'art_colors',
    titleTr: 'Sanat & Renkler',
    titleEn: 'Art & Colors',
    bellNameTr: 'Do Altın Zili',
    bellNameEn: 'C Golden Bell',
    freq: 523.25,
    accent: '#D96B52',
    softBg: '#FBE8E1',
    roomsNoteTr: 'Boyama, Çömlekçi, Terzi & Masal Müzesi',
    roomsNoteEn: 'Coloring, Pottery, Tailor & Story Museum',
    lineTr: 'Renkler ve fırçalarla elli odalık masal dünyası ışıl ışıl oldu!',
    lineEn: 'With bright colors and brushes, our fifty-room storybook world shines!',
  },
  {
    id: 'nature_science',
    titleTr: 'Doğa & Bilim',
    titleEn: 'Nature & Science',
    bellNameTr: 'Re Altın Zili',
    bellNameEn: 'D Golden Bell',
    freq: 587.33,
    accent: '#5E9A74',
    softBg: '#E6F2EA',
    roomsNoteTr: 'Denizaltı, Kar Küresi, Kâğıt Gemi & Bahçe',
    roomsNoteEn: 'Submarine, Snowglobe, Paper Boat & Garden',
    lineTr: 'Denizlerden yıldızlara, yağmur damlasından kar küresine harika keşifler yaptın!',
    lineEn: 'From oceans to stars and snowglobes, you explored nature with wonder!',
  },
  {
    id: 'story_language',
    titleTr: 'Masal & Dil',
    titleEn: 'Story & Language',
    bellNameTr: 'Mi Altın Zili',
    bellNameEn: 'E Golden Bell',
    freq: 659.25,
    accent: '#6B86B8',
    softBg: '#E7EEF9',
    roomsNoteTr: 'Gölge Tiyatrosu, Sinema, Posta & Müzik Kutusu',
    roomsNoteEn: 'Shadow Theater, Cinema, Post & Music Box',
    lineTr: 'Her masalda, şarkıda ve yeni kelimede hayal gücün kanatlandı!',
    lineEn: 'Every tale, song, and gentle word gave wings to your imagination!',
  },
  {
    id: 'care_routines',
    titleTr: 'Şefkat & Rutin',
    titleEn: 'Care & Routines',
    bellNameTr: 'Sol Altın Zili',
    bellNameEn: 'G Golden Bell',
    freq: 783.99,
    accent: '#D9A234',
    softBg: '#FBF1DA',
    roomsNoteTr: 'İyilik Ağacı, Kurabiye Çayı, Saatçi & Fener',
    roomsNoteEn: 'Kindness Tree, Cookie Tea, Clockmaker & Lantern',
    lineTr: 'Sevgiyle paylaşmayı, sakinleşmeyi ve dostlarına yardım etmeyi başardın!',
    lineEn: 'You shared with kindness, breathed calmly, and cared for every friend!',
  },
];

function drawJubileeFriend(kind, cx, cy, scale = 1) {
  if (kind === 'pipo') {
    // Kirpi Pipo
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="24" rx="34" ry="26" fill="#9A7456" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="4" cy="28" rx="22" ry="18" fill="#E9D6BE" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-4" cy="22" r="3" fill="${INK}"/>
      <circle cx="12" cy="22" r="3" fill="${INK}"/>
      <circle cx="4" cy="29" r="3.2" fill="${INK}"/>
      <path d="M-2,35 Q4,40 10,35" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="-14,-4 4,-32 22,-4" fill="#D96B52" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="4" cy="-34" r="5" fill="#F8D86A" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (kind === 'lulu') {
    // Baykuş Lulu
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="18" rx="30" ry="34" fill="#8C74A3" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="0" cy="26" rx="18" ry="20" fill="#F3E8D8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-11" cy="6" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="11" cy="6" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-11" cy="6" r="3.6" fill="${INK}"/>
      <circle cx="11" cy="6" r="3.6" fill="${INK}"/>
      <polygon points="-5,14 5,14 0,22" fill="#E6A93B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="-16,-16 0,-42 16,-16" fill="#5E9A74" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="0" cy="-44" r="5" fill="#F8D86A" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (kind === 'toto') {
    // Kaplumbağa Toto
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-34,34 A34,30 0 0,1 34,34 Z" fill="#639671" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="34" cy="22" r="16" fill="#9BC28F" stroke="${INK}" stroke-width="3"/>
      <circle cx="38" cy="19" r="3" fill="${INK}"/>
      <path d="M32,27 Q37,32 43,27" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="-26" y="34" width="12" height="14" rx="5" fill="#9BC28F" stroke="${INK}" stroke-width="2.6"/>
      <rect x="14" y="34" width="12" height="14" rx="5" fill="#9BC28F" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="24,6 34,-18 44,6" fill="#E6B64E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    </g>`;
  }
  // Bobo — Hero bear wearing golden 100th jubilee crown
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="-30" cy="-34" r="16" fill="#C98A5B" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="30" cy="-34" r="16" fill="#C98A5B" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="-30" cy="-34" r="8" fill="#F2D7B6"/>
    <circle cx="30" cy="-34" r="8" fill="#F2D7B6"/>
    <ellipse cx="0" cy="48" rx="44" ry="46" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
    <ellipse cx="0" cy="54" rx="28" ry="30" fill="#F6E5CB" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="0" cy="-6" r="38" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
    <ellipse cx="0" cy="4" rx="18" ry="14" fill="#F6E5CB" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="-13" cy="-12" r="4" fill="${INK}"/>
    <circle cx="13" cy="-12" r="4" fill="${INK}"/>
    <circle cx="-23" cy="-2" r="6" fill="#F1A7A0" opacity="0.72"/>
    <circle cx="23" cy="-2" r="6" fill="#F1A7A0" opacity="0.72"/>
    <ellipse cx="0" cy="0" rx="5.5" ry="4" fill="${INK}"/>
    <path d="M-8,8 Q0,16 8,8" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Golden Crown -->
    <polygon points="-24,-40 -28,-66 -10,-52 0,-72 10,-52 28,-66 24,-40" fill="#F2C85B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Red Jubilee Scarf -->
    <path d="M-28,28 Q0,42 28,28 L24,42 Q0,54 -24,42 Z" fill="#D96B52" stroke="${INK}" stroke-width="2.6"/>
    <!-- Celebrating Raised Paws -->
    <ellipse cx="-48" cy="24" rx="12" ry="16" transform="rotate(-30 -48 24)" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
    <ellipse cx="48" cy="24" rx="12" ry="16" transform="rotate(30 48 24)" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
  </g>`;
}

function drawGoldenBell(cx, cy, accent, active, scale = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    ${active ? `<circle cx="0" cy="6" r="46" fill="#FCE79D" opacity="0.48"/>` : ''}
    <line x1="0" y1="-44" x2="0" y2="-22" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="0" cy="-22" r="7" fill="${accent}" stroke="${INK}" stroke-width="2.8"/>
    <path d="M-24,18 C-24,-10 -14,-20 0,-20 C14,-20 24,-10 24,18 L32,30 L-32,30 Z" fill="${active ? '#F6D162' : '#E9C358'}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="-26" y="14" width="52" height="9" rx="4" fill="${accent}" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="0" cy="36" r="8" fill="#C86D4A" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawConfettiStars(tick = 0) {
  const pts = [
    [150, 145, '#F2C85B'],
    [260, 110, '#E07A5F'],
    [410, 92, '#79AD83'],
    [870, 96, '#73AECF'],
    [1015, 118, '#F2C85B'],
    [1125, 152, '#E07A5F'],
    [220, 260, '#9A84C6'],
    [1060, 255, '#79AD83'],
    [340, 190, '#F6D884'],
    [940, 188, '#F6D884'],
  ];
  return pts
    .map(([x, y, col], i) => {
      const dx = (((i + tick) % 3) - 1) * 9;
      const dy = (((i * 2 + tick) % 3) - 1) * 7;
      const r = i % 2 === 0 ? 11 : 8;
      return `<g transform="translate(${x + dx},${y + dy})">
        <polygon points="0,${-r} ${(r * 0.35).toFixed(1)},${(-r * 0.35).toFixed(1)} ${r},0 ${(r * 0.35).toFixed(1)},${(r * 0.35).toFixed(1)} 0,${r} ${(-r * 0.35).toFixed(1)},${(r * 0.35).toFixed(1)} ${-r},0 ${(-r * 0.35).toFixed(1)},${(-r * 0.35).toFixed(1)}" fill="${col}" stroke="${INK}" stroke-width="1.6"/>
      </g>`;
    })
    .join('');
}

/**
 * @param {{
 *   memoryId?: string,
 *   litMemories?: string[],
 *   activeBellIdx?: number,
 *   bellTick?: number,
 *   bellsRungCount?: number,
 *   totalStars?: number,
 *   childName?: string,
 *   nightMode?: boolean
 * }} [opts]
 */
export function renderCenturyJubileeStageSvg(opts = {}) {
  const mem = JUBILEE_MEMORIES_4.find((m) => m.id === opts.memoryId) || JUBILEE_MEMORIES_4[0];
  const litMemories = Array.isArray(opts.litMemories) ? opts.litMemories : ['art_colors'];
  const activeBellIdx = typeof opts.activeBellIdx === 'number' ? opts.activeBellIdx : -1;
  const bellTick = typeof opts.bellTick === 'number' ? opts.bellTick : 0;
  const bellsRungCount = typeof opts.bellsRungCount === 'number' ? opts.bellsRungCount : 0;
  const totalStars = typeof opts.totalStars === 'number' ? opts.totalStars : 100;
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const nightMode = Boolean(opts.nightMode);

  const skyFill = nightMode ? '#3D4D70' : '#FAF3E4';
  const hillFill = nightMode ? '#527367' : '#A9CB9E';
  const floorFill = nightMode ? '#C7AE8A' : '#EFE2CC';
  const archStroke = '#D9A234';

  const bellPositions = [
    { x: 425, y: 178 },
    { x: 565, y: 152 },
    { x: 715, y: 152 },
    { x: 855, y: 178 },
  ];

  const bellsMarkup = JUBILEE_MEMORIES_4.map((m, idx) => {
    const pos = bellPositions[idx];
    const isLit = litMemories.includes(m.id) || activeBellIdx === idx;
    return drawGoldenBell(pos.x, pos.y, m.accent, isLit, activeBellIdx === idx ? 1.08 : 0.96);
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="100. Paket ve 50. Oda Büyük Altın Şenlik Salonu">
    <defs>
      ${paperFilterDef('p100_stage_paper')}
    </defs>
    <g filter="url(#p100_stage_paper)">
      <!-- Backdrop Sky -->
      <rect width="1280" height="720" fill="${skyFill}"/>

      <!-- Soft Warm Halo -->
      <circle cx="640" cy="330" r="320" fill="${nightMode ? '#566A91' : '#FFFDF7'}" opacity="0.65"/>

      <!-- Festive Bunting Garland -->
      <path d="M0,74 Q320,165 640,94 T1280,74" fill="none" stroke="${INK}" stroke-width="3.6"/>
      <polygon points="110,98 152,106 128,148" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="225,116 267,120 245,162" fill="#E6B64E" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="340,118 382,116 362,158" fill="#5E9A74" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="898,116 940,118 918,158" fill="#6B86B8" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="1013,120 1055,116 1035,162" fill="#E6B64E" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="1128,106 1170,98 1152,148" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>

      <!-- Confetti Stars -->
      ${drawConfettiStars(bellTick)}

      <!-- Meadow & Festival Stage Floor -->
      <path d="M0,535 Q320,480 640,520 T1280,508 L1280,720 L0,720 Z" fill="${hillFill}" stroke="${INK}" stroke-width="3.8"/>
      <rect x="130" y="555" width="1020" height="165" rx="34" fill="${floorFill}" stroke="${INK}" stroke-width="4.2"/>
      <rect x="180" y="578" width="920" height="18" rx="9" fill="#D9A234" stroke="${INK}" stroke-width="2.6"/>

      <!-- Grand 50-Room Golden Arch -->
      <path d="M275,555 L275,270 C275,86 1005,86 1005,270 L1005,555" fill="#FFFDF7" stroke="${INK}" stroke-width="4.6"/>
      <path d="M304,555 L304,274 C304,118 976,118 976,274 L976,555" fill="${mem.softBg}" stroke="${archStroke}" stroke-width="8"/>

      <!-- Top 100 / 50 Milestone Emblem Crest -->
      <circle cx="640" cy="110" r="64" fill="#F4CC5C" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="640" cy="110" r="50" fill="#FFFDF7" stroke="#D9A234" stroke-width="3"/>
      <text x="640" y="106" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="30" font-weight="800" fill="${INK}">100</text>
      <text x="640" y="132" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="14" font-weight="800" fill="#C86D4A">50 ODA</text>

      <!-- Four Tuned Jubilee Bells Hanging Inside Arch -->
      ${bellsMarkup}

      <!-- Active Memory Banner Plaque -->
      <rect x="405" y="246" width="470" height="92" rx="22" fill="#FFFDF7" stroke="${INK}" stroke-width="3.6"/>
      <rect x="419" y="260" width="14" height="64" rx="7" fill="${mem.accent}"/>
      <text x="450" y="287" font-family="'Fredoka','Nunito',sans-serif" font-size="24" font-weight="700" fill="${INK}">${escapeXml(mem.titleTr)}</text>
      <text x="450" y="317" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#6B5B51">${escapeXml(mem.roomsNoteTr)}</text>

      <!-- Warm Lantern Posts Left & Right -->
      <g transform="translate(185,405)">
        <rect x="-8" y="25" width="16" height="130" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="-6" r="44" fill="#FCE79D" opacity="0.45"/>
        <rect x="-24" y="-34" width="48" height="58" rx="16" fill="#F8D86A" stroke="${INK}" stroke-width="3.4"/>
        <path d="M-28,-32 L0,-54 L28,-32 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      </g>
      <g transform="translate(1095,405)">
        <rect x="-8" y="25" width="16" height="130" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="-6" r="44" fill="#FCE79D" opacity="0.45"/>
        <rect x="-24" y="-34" width="48" height="58" rx="16" fill="#F8D86A" stroke="${INK}" stroke-width="3.4"/>
        <path d="M-28,-32 L0,-54 L28,-32 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      </g>

      <!-- Celebrating Cast: Pipo, Lulu, Bobo (Center), Toto -->
      ${drawJubileeFriend('pipo', 410, 502, 1.05)}
      ${drawJubileeFriend('lulu', 515, 492, 1.02)}
      ${drawJubileeFriend('bobo', 640, 478, 1.05)}
      ${drawJubileeFriend('toto', 810, 512, 1.08)}

      <!-- Bottom Ribbon Plaque -->
      <rect x="330" y="614" width="620" height="66" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.4"/>
      <text x="640" y="646" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="${INK}">${childName} · 100 Paket · 50 Oda Altın Şenliği</text>
      <text x="640" y="670" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${totalStars} Yıldız · ${litMemories.length}/4 Anı Işığı · ${bellsRungCount} Şenlik Zili</text>
    </g>
  </svg>`;
}

export function renderJubileeSceneSvg(sceneId) {
  if (sceneId === 'starlight_fifty_arch') {
    return renderCenturyJubileeStageSvg({
      memoryId: 'care_routines',
      litMemories: ['art_colors', 'nature_science', 'story_language', 'care_routines'],
      activeBellIdx: 3,
      bellTick: 2,
      bellsRungCount: 4,
      totalStars: 100,
      childName: 'Bobo ve Dostları',
      nightMode: true,
    });
  }
  return renderCenturyJubileeStageSvg({
    memoryId: 'art_colors',
    litMemories: ['art_colors', 'nature_science'],
    activeBellIdx: 0,
    bellTick: 1,
    bellsRungCount: 2,
    totalStars: 100,
    childName: 'Minik Kâşif',
    nightMode: false,
  });
}

export function renderCenturyMedallionCardSvg(medallionId) {
  const m = CENTURY_MEDALLIONS_4.find((x) => x.id === medallionId) || CENTURY_MEDALLIONS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(m.titleTr)}">
    <defs>${paperFilterDef(`p100_med_${m.id}_paper`)}</defs>
    <g filter="url(#p100_med_${m.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <path d="M82,138 L66,196 L110,178 L154,196 L138,138 Z" fill="${m.ribbon}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="110" cy="96" r="62" fill="#F4CC5C" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="110" cy="96" r="48" fill="#FFFDF7" stroke="${m.accent}" stroke-width="4"/>
      <text x="110" y="109" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="${m.badgeText.length > 3 ? 28 : 38}" font-weight="800" fill="${INK}">${escapeXml(m.badgeText)}</text>
    </g>
  </svg>`;
}

export function renderJubileeMemoryBellCardSvg(memoryId) {
  const m = JUBILEE_MEMORIES_4.find((x) => x.id === memoryId) || JUBILEE_MEMORIES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(m.titleTr)}">
    <defs>${paperFilterDef(`p100_bell_${m.id}_paper`)}</defs>
    <g filter="url(#p100_bell_${m.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="${m.softBg}" stroke="${INK}" stroke-width="3.6"/>
      ${drawGoldenBell(110, 100, m.accent, true, 1.38)}
      <text x="110" y="188" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${escapeXml(m.titleTr)}</text>
    </g>
  </svg>`;
}

/**
 * @param {{
 *   childName?: string,
 *   totalStars?: number,
 *   litMemories?: string[],
 *   bellsRungCount?: number
 * }} [opts]
 */
export function buildCenturyGoldDiplomaSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const totalStars = typeof opts.totalStars === 'number' ? opts.totalStars : 100;
  const litMemories = Array.isArray(opts.litMemories) && opts.litMemories.length > 0
    ? opts.litMemories
    : JUBILEE_MEMORIES_4.map((m) => m.id);
  const bellsRungCount = typeof opts.bellsRungCount === 'number' ? opts.bellsRungCount : 4;

  const memoryChips = JUBILEE_MEMORIES_4.map((m, i) => {
    const x = 135 + i * 240;
    const isLit = litMemories.includes(m.id);
    return `<g transform="translate(${x},575)">
      <rect x="0" y="0" width="210" height="68" rx="18" fill="${isLit ? m.softBg : '#F6F1E8'}" stroke="${isLit ? m.accent : '#CFC4B5'}" stroke-width="3"/>
      <circle cx="28" cy="34" r="11" fill="${isLit ? m.accent : '#D7CEC1'}" stroke="${INK}" stroke-width="2"/>
      <text x="50" y="39" font-family="'Fredoka','Nunito',sans-serif" font-size="16" font-weight="700" fill="${INK}">${escapeXml(m.titleTr)}</text>
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-label="100 Paket 50 Oda Büyük Altın Başarı Diploması">
    <defs>${paperFilterDef('p100_diploma_paper')}</defs>
    <g filter="url(#p100_diploma_paper)">
      <!-- Parchment Base -->
      <rect width="1200" height="850" fill="#FAF4E6"/>
      <rect x="30" y="30" width="1140" height="790" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
      <rect x="52" y="52" width="1096" height="746" rx="24" fill="none" stroke="#D9A234" stroke-width="4" stroke-dasharray="14 10"/>

      <!-- Corner Golden Stars -->
      <circle cx="96" cy="96" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="1104" cy="96" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="96" cy="754" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="1104" cy="754" r="16" fill="#F4CC5C" stroke="${INK}" stroke-width="2.6"/>

      <!-- Top Header -->
      <text x="600" y="114" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#8C745B">BOYA · DUY · SÖYLE · 100. PAKET ÖZEL DÖNÜM NOKTASI</text>
      <text x="600" y="176" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="44" font-weight="800" fill="${INK}">100 Paket · 50 Oda Büyük Altın Başarı Diploması</text>

      <!-- Center Golden Seal & Bobo Illustration -->
      <g transform="translate(210,338)">
        ${drawJubileeFriend('bobo', 0, 0, 0.95)}
      </g>

      <g transform="translate(990,320)">
        <path d="M-32,58 L-48,136 L0,114 L48,136 L32,58 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="82" fill="#F4CC5C" stroke="${INK}" stroke-width="4.4"/>
        <circle cx="0" cy="0" r="65" fill="#FFFDF7" stroke="#D9A234" stroke-width="3.2"/>
        <text x="0" y="-8" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="36" font-weight="800" fill="${INK}">100 / 50</text>
        <text x="0" y="24" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="800" fill="#C86D4A">1.211 SVG</text>
        <text x="0" y="44" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="13" font-weight="700" fill="#6A5B50">ALTIN MÜHÜR</text>
      </g>

      <!-- Child Name Highlight -->
      <text x="600" y="264" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="22" font-weight="700" fill="#6A5B50">Bu Büyük Altın Şenlik Diploması gururla takdim edilir:</text>
      <rect x="330" y="286" width="540" height="92" rx="24" fill="#FAF2E0" stroke="${INK}" stroke-width="3.8"/>
      <text x="600" y="348" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="50" font-weight="800" fill="#C86D4A">${childName}</text>

      <!-- Stats Strip -->
      <rect x="275" y="410" width="650" height="114" rx="24" fill="#F8F2E6" stroke="#DFD2BE" stroke-width="3"/>
      <text x="395" y="458" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">${totalStars} ★</text>
      <text x="395" y="494" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#6B5B51">Toplam Yıldız</text>
      <text x="600" y="458" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">50 / 50</text>
      <text x="600" y="494" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#6B5B51">Canlı Keşif Odası</text>
      <text x="805" y="458" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">${bellsRungCount}</text>
      <text x="805" y="494" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#6B5B51">Şenlik Zili</text>

      <!-- Four Lit 50-Room Memory Themes -->
      <text x="600" y="556" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#7D6B5D">50 ODA ANI TEMALARI</text>
      ${memoryChips}

      <!-- Warm Footer Affirmation -->
      <text x="600" y="716" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="24" font-weight="700" fill="#5E9A74">Merakla boya, sevgiyle dinle, elli odalık masal dünyasında özgürce keşfet!</text>
      <text x="600" y="756" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#8C745B">100 Paket · 1.211 Resimli Kitap SVG · 50 Canlı Oda · Bobo, Pipo, Lulu &amp; Toto</text>
    </g>
  </svg>`;
}

export function playJubileeBellCue(bellIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const mem = JUBILEE_MEMORIES_4[bellIdx % JUBILEE_MEMORIES_4.length] || JUBILEE_MEMORIES_4[0];
    const base = mem.freq;
    const now = ctx.currentTime;
    [base, base * 1.5, base * 2].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0.001, now + i * 0.04);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.11 : 0.055, now + i * 0.04 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.58);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 900);
  } catch {
    // WebAudio unavailable
  }
}

export function playGrandJubileeFanfare(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.1;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (i === notes.length - 1 ? 0.6 : 0.3));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1400);
  } catch {
    // WebAudio unavailable
  }
}

export function speakJubileeMemoryLine(memoryId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const m = JUBILEE_MEMORIES_4.find((x) => x.id === memoryId) || JUBILEE_MEMORIES_4[0];
  const text = lang === 'en' ? `${m.titleEn}! ${m.lineEn}` : `${m.titleTr}! ${m.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.92;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllCenturyJubileeSvgs() {
  const items = [];
  for (const s of JUBILEE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderJubileeSceneSvg(s.id),
    });
  }
  for (const m of CENTURY_MEDALLIONS_4) {
    items.push({
      filename: `medallion_${m.id}.svg`,
      category: 'century_medallion',
      label: m.titleTr,
      svg: renderCenturyMedallionCardSvg(m.id),
    });
  }
  for (const mem of JUBILEE_MEMORIES_4) {
    items.push({
      filename: `memory_bell_${mem.id}.svg`,
      category: 'jubilee_memory_bell',
      label: mem.titleTr,
      svg: renderJubileeMemoryBellCardSvg(mem.id),
    });
  }
  return items;
}
