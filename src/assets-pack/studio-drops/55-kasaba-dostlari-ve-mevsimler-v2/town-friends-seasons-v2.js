/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 55: KASABA DOSTLARI & MEVSİMLER UI KİTİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 el yapımı hikâye kitabı SVG varlığı:
 *   - 4 Şeffaf Mevsim Katmanı (1280×720):
 *       season_spring_blossoms, season_summer_sunbeams,
 *       season_autumn_leaves, season_winter_snowfall
 *   - 3 Etkileşimli Kasaba Dostu (240×240):
 *       friend_pipo_hedgehog, friend_lulu_owl, friend_toto_turtle
 *   - 3 Mevsim & Dostluk Madalyonu (220×220):
 *       badge_season_explorer, badge_town_friendship, badge_meadow_greeting
 * + Yumuşak WebAudio dost selamlama tınısı (playFriendHelloCue).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const TOWN_SEASONS_4 = [
  {
    id: 'season_spring_blossoms',
    seasonKey: 'spring',
    title: 'Bahar',
    subtitle: 'Pembe çiçek yaprakları ve uçuşan kelebekler',
    accent: '#DF8A95',
    bg: '#FCEEF1',
    width: 1280,
    height: 720,
    category: 'season',
  },
  {
    id: 'season_summer_sunbeams',
    seasonKey: 'summer',
    title: 'Yaz',
    subtitle: 'Altın güneş ışınları ve süzülen kırlangıçlar',
    accent: '#E2A343',
    bg: '#FFF6E0',
    width: 1280,
    height: 720,
    category: 'season',
  },
  {
    id: 'season_autumn_leaves',
    seasonKey: 'autumn',
    title: 'Sonbahar',
    subtitle: 'Savrulan kehribar ve tarçın yaprakları',
    accent: '#C86D4A',
    bg: '#FBEFE6',
    width: 1280,
    height: 720,
    category: 'season',
  },
  {
    id: 'season_winter_snowfall',
    seasonKey: 'winter',
    title: 'Kış',
    subtitle: 'Yumuşak kar taneleri ve sıcak fener ışıltısı',
    accent: '#6F9DBB',
    bg: '#EDF5FA',
    width: 1280,
    height: 720,
    category: 'season',
  },
];

export const TOWN_FRIENDS_3 = [
  {
    id: 'friend_pipo_hedgehog',
    name: 'Kirpi Pipo',
    roleTr: 'Meraklı Kâşif',
    greetingTr: 'Merhaba! Ben Kirpi Pipo. Bugün kasabada fındık ve gizli yaprak izleri arıyorum!',
    speechEn: 'Hello! I am Pipo the Hedgehog. Let us explore the living town!',
    x: '24%',
    y: '68%',
    accent: '#C86D4A',
    bg: '#FCEEE6',
    noteFreq: 523.25,
    width: 240,
    height: 240,
    category: 'friend',
  },
  {
    id: 'friend_lulu_owl',
    name: 'Baykuş Lulu',
    roleTr: 'Masalcı Ressam',
    greetingTr: 'Huu-huu! Ben Baykuş Lulu. Yeni kelimeler ve masallar öğrenmek ister misin?',
    speechEn: 'Hoo-hoo! I am Lulu the Owl. Ready for a new story and words?',
    x: '52%',
    y: '46%',
    accent: '#8D77B8',
    bg: '#F3EEFA',
    noteFreq: 659.25,
    width: 240,
    height: 240,
    category: 'friend',
  },
  {
    id: 'friend_toto_turtle',
    name: 'Kaplumbağa Toto',
    roleTr: 'Sakin Bahçıvan',
    greetingTr: 'Yavaş yavaş ama neşeyle! Ben Toto. Çiçekleri ve teraryumunu birlikte sulayalım mı?',
    speechEn: 'Slow and happy! I am Toto the Turtle. Let us water our garden together!',
    x: '76%',
    y: '66%',
    accent: '#6E9F7B',
    bg: '#EAF5EC',
    noteFreq: 587.33,
    width: 240,
    height: 240,
    category: 'friend',
  },
];

export const TOWN_WEATHER_BADGES_3 = [
  {
    id: 'badge_season_explorer',
    title: 'Dört Mevsim Kâşifi',
    bg: '#FFF6E4',
    accent: '#E29E4D',
    width: 220,
    height: 220,
    category: 'badge',
  },
  {
    id: 'badge_town_friendship',
    title: 'Kasaba Dostluk Rozeti',
    bg: '#FCEEE6',
    accent: '#C86D4A',
    width: 220,
    height: 220,
    category: 'badge',
  },
  {
    id: 'badge_meadow_greeting',
    title: 'Çayır Selamı Madalyonu',
    bg: '#EAF5EC',
    accent: '#6F9F7D',
    width: 220,
    height: 220,
    category: 'badge',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="55" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderTownSeasonOverlaySvg(seasonId, uid = 'p55_se') {
  if (seasonId === 'season_summer_sunbeams') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yaz Mevsimi Katmanı">
  <defs>
    ${paperFilter(uid)}
    <radialGradient id="${uid}_sun" cx="15%" cy="15%" r="55%">
      <stop offset="0%" stop-color="#FCE694" stop-opacity="0.58"/>
      <stop offset="60%" stop-color="#FCE694" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FCE694" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sun)"/>
    <circle cx="154" cy="112" r="56" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
    <path d="M 154 34 V 16 M 234 112 H 254 M 74 112 H 54 M 212 56 L 228 40 M 96 56 L 80 40 M 212 168 L 228 184" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 410 132 Q 428 112 446 132 Q 464 112 482 132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 880 156 Q 896 138 912 156 Q 928 138 944 156" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="340" cy="240" r="8" fill="#FFF7D6" opacity="0.8"/>
    <circle cx="960" cy="260" r="10" fill="#FFF7D6" opacity="0.75"/>
    <circle cx="660" cy="160" r="7" fill="#FFF7D6" opacity="0.8"/>
  </g>
</svg>`;
  }

  if (seasonId === 'season_autumn_leaves') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sonbahar Mevsimi Katmanı">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="#F2B880" opacity="0.14"/>
    <path d="M 120 176 Q 280 130 430 184" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="14 12" opacity="0.6"/>
    <path d="M 780 144 Q 960 112 1140 166" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="14 12" opacity="0.6"/>
    <path d="M 210 140 Q 246 112 252 158 Q 222 178 210 140 Z" fill="#E07A5F" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 480 218 Q 518 196 516 238 Q 486 254 480 218 Z" fill="#E8A955" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 740 124 Q 778 102 782 146 Q 752 162 740 124 Z" fill="#D5734E" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 1030 226 Q 1068 202 1066 248 Q 1034 260 1030 226 Z" fill="#E8A955" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 330 560 Q 368 542 362 582 Q 332 592 330 560 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 910 580 Q 946 556 948 598 Q 918 612 910 580 Z" fill="#E0944D" stroke="${INK}" stroke-width="3.8"/>
  </g>
</svg>`;
  }

  if (seasonId === 'season_winter_snowfall') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kış Mevsimi Katmanı">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="#BBD9EC" opacity="0.22"/>
    <g fill="#FFFDF9" stroke="${INK}" stroke-width="3">
      <circle cx="164" cy="120" r="10"/>
      <circle cx="352" cy="184" r="12"/>
      <circle cx="548" cy="108" r="9"/>
      <circle cx="764" cy="168" r="13"/>
      <circle cx="984" cy="118" r="10"/>
      <circle cx="1136" cy="212" r="11"/>
      <circle cx="248" cy="340" r="9"/>
      <circle cx="640" cy="290" r="11"/>
      <circle cx="888" cy="340" r="9"/>
      <circle cx="1076" cy="420" r="12"/>
    </g>
    <g stroke="#FFFDF9" stroke-width="4" stroke-linecap="round">
      <path d="M 442 132 V 164 M 426 148 H 458 M 431 137 L 453 159 M 453 137 L 431 159"/>
      <path d="M 862 212 V 244 M 846 228 H 878 M 851 217 L 873 239 M 873 217 L 851 239"/>
    </g>
  </g>
</svg>`;
  }

  // Default: spring blossoms
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Bahar Mevsimi Katmanı">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
      <circle cx="212" cy="146" r="14" fill="#F8C6D0"/>
      <circle cx="232" cy="146" r="14" fill="#F8C6D0"/>
      <circle cx="222" cy="130" r="14" fill="#F8C6D0"/>
      <circle cx="222" cy="142" r="7" fill="#FCE08B"/>

      <circle cx="964" cy="154" r="13" fill="#F8C6D0"/>
      <circle cx="982" cy="154" r="13" fill="#F8C6D0"/>
      <circle cx="973" cy="138" r="13" fill="#F8C6D0"/>
      <circle cx="973" cy="150" r="6" fill="#FCE08B"/>
    </g>
    <path d="M 476 196 Q 498 184 502 208 Q 480 218 476 196 Z" fill="#F8C6D0" stroke="${INK}" stroke-width="3"/>
    <path d="M 730 142 Q 752 130 756 154 Q 734 164 730 142 Z" fill="#CDE6D3" stroke="${INK}" stroke-width="3"/>
    <path d="M 1094 274 Q 1116 262 1120 286 Q 1098 296 1094 274 Z" fill="#F8C6D0" stroke="${INK}" stroke-width="3"/>
    <path d="M 326 266 Q 312 246 334 252 Q 356 246 342 266 Q 354 282 334 274 Q 314 282 326 266 Z" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>
  </g>
</svg>`;
}

export function renderTownFriendSvg(friendId, uid = 'p55_fr') {
  const wrap = (label, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <circle cx="120" cy="120" r="102" fill="${bg}" stroke="${INK}" stroke-width="5.5"/>
    <ellipse cx="120" cy="192" rx="58" ry="12" fill="#DFD1BE" opacity="0.65"/>
    ${body}
  </g>
</svg>`;

  if (friendId === 'friend_lulu_owl') {
    return wrap(
      'Baykuş Lulu',
      '#F3EEFA',
      `<ellipse cx="120" cy="132" rx="54" ry="62" fill="#A68CC8" stroke="${INK}" stroke-width="5"/>
       <path d="M 80 80 L 94 56 L 106 76 M 160 80 L 146 56 L 134 76" fill="#8C71B2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
       <ellipse cx="120" cy="148" rx="34" ry="38" fill="#FAF2E4" stroke="${INK}" stroke-width="4"/>
       <circle cx="100" cy="108" r="18" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="140" cy="108" r="18" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="102" cy="108" r="6" fill="${INK}"/>
       <circle cx="138" cy="108" r="6" fill="${INK}"/>
       <polygon points="112,120 128,120 120,134" fill="#F2B857" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
       <path d="M 66 132 Q 52 152 72 162 M 174 132 Q 188 152 168 162" fill="#8C71B2" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`
    );
  }

  if (friendId === 'friend_toto_turtle') {
    return wrap(
      'Kaplumbağa Toto',
      '#EAF5EC',
      `<path d="M 56 154 Q 112 72 174 154 Z" fill="#77A984" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
       <path d="M 88 152 Q 114 108 142 152" fill="none" stroke="#537E5F" stroke-width="4.5" stroke-linecap="round"/>
       <circle cx="176" cy="126" r="24" fill="#B7D9A6" stroke="${INK}" stroke-width="4.8"/>
       <circle cx="182" cy="120" r="4.8" fill="${INK}"/>
       <path d="M 172 134 Q 182 142 190 134" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
       <rect x="64" y="152" width="114" height="20" rx="10" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
       <rect x="76" y="168" width="22" height="18" rx="8" fill="#B7D9A6" stroke="${INK}" stroke-width="4"/>
       <rect x="142" y="168" width="22" height="18" rx="8" fill="#B7D9A6" stroke="${INK}" stroke-width="4"/>`
    );
  }

  // Default: Kirpi Pipo
  return wrap(
    'Kirpi Pipo',
    '#FCEEE6',
    `<path d="M 56 152 L 46 122 L 70 108 L 70 80 L 100 84 L 122 64 L 146 84 L 174 82 L 172 110 L 194 128 L 182 156 Z" fill="#9E6A4F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
     <ellipse cx="122" cy="144" rx="52" ry="40" fill="#F4DEC6" stroke="${INK}" stroke-width="5"/>
     <circle cx="104" cy="134" r="5.5" fill="${INK}"/>
     <circle cx="140" cy="134" r="5.5" fill="${INK}"/>
     <circle cx="90" cy="146" r="7" fill="#F0A59B" opacity="0.7"/>
     <circle cx="154" cy="146" r="7" fill="#F0A59B" opacity="0.7"/>
     <circle cx="122" cy="148" r="7" fill="${INK}"/>
     <path d="M 112 160 Q 122 170 132 160" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
  );
}

export function renderTownBadgeSvg(badgeId, uid = 'p55_bd') {
  const item = TOWN_WEATHER_BADGES_3.find((b) => b.id === badgeId) || TOWN_WEATHER_BADGES_3[0];
  let glyph = '';
  if (badgeId === 'badge_town_friendship') {
    glyph = `<path d="M 110 156 C 68 128 60 88 86 74 C 102 66 110 82 110 88 C 110 82 118 66 134 74 C 160 88 152 128 110 156 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  } else if (badgeId === 'badge_meadow_greeting') {
    glyph = `<path d="M 74 146 Q 110 74 148 146 Q 110 162 74 146 Z" fill="#77A984" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="110" y1="98" x2="110" y2="164" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else {
    glyph = `<circle cx="110" cy="110" r="32" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <path d="M 110 58 V 70 M 110 150 V 162 M 58 110 H 70 M 150 110 H 162" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <circle cx="110" cy="110" r="90" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
    <circle cx="110" cy="110" r="74" fill="${item.bg}" stroke="${item.accent}" stroke-width="4" stroke-dasharray="10 7"/>
    ${glyph}
  </g>
</svg>`;
}

export function playFriendHelloCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.25].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.11);
      gain.gain.setValueAtTime(0.001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.1, now + idx * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.11 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.26);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK55_TOWN_FRIENDS_SEASONS = {
  id: '55-kasaba-dostlari-ve-mevsimler-v2',
  title: 'Kasaba Dostları & Mevsimler UI Kiti v2',
  count: 10,
  seasons: TOWN_SEASONS_4,
  friends: TOWN_FRIENDS_3,
  badges: TOWN_WEATHER_BADGES_3,
  renderTownSeasonOverlaySvg,
  renderTownFriendSvg,
  renderTownBadgeSvg,
  playFriendHelloCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_TOWN_FRIENDS_SEASONS_PACK55 = PACK55_TOWN_FRIENDS_SEASONS;
}
