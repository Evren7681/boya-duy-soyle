/**
 * Boya · Duy · Söyle — Paket 75 (75/75 Kilometre Taşı!)
 * Büyük Kâşif Atlası, Ebeveyn Aferin Zarfı & 75. Paket Büyük Kâşif Diploması UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (75. Paket Yıldız Şenliği Meydanı, Büyük Kâşif Atlası Masası)
 * - 4 adet 320x320 ebeveyn aferin damgası (Yıldız Aferin, Kalp Sarılması, Altın Kâşif, Neşeli Gökkuşağı)
 * - 4 adet 320x320 Büyük Atlas dünya rozeti (Sanat & Masal, Doğa & Bilim, Mevsim & Dostluk, Mutfak & Hareket)
 * + Dinamik Ebeveyn Aferin Zarfı üreticisi (renderPraiseEnvelopeSvg)
 * + Kişiselleştirilebilir 1200x850 75. Paket Büyük Kâşif Diploması SVG (buildGrandExplorerDiplomaSvg)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  cream: '#FAF4E8',
  gold: '#F2C95D',
  amber: '#DF9B3A',
  coral: '#D96B52',
  sage: '#5E9669',
  sky: '#6BAAD8',
  lavender: '#9B86C4',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

export const ATLAS_SCENES_2 = [
  {
    id: 'scene_milestone75_festival',
    title: '75. Paket Yıldız Şenliği Meydanı',
    subtitle: 'Tüm dünyaları keşfet, ebeveyninin Aferin Zarfını aç ve Büyük Kâşif Diplomanı al!',
  },
  {
    id: 'scene_grand_explorer_atlas',
    title: 'Büyük Kâşif Atlası Masası',
    subtitle: 'Sanat, doğa, mevsim, hareket ve yazarlık rozetlerinin hepsi tek atlasta!',
  },
];

export const PRAISE_STAMPS_4 = [
  {
    id: 'stamp_star_cheer',
    tr: 'Yıldız Aferin',
    en: 'Star Cheer',
    presetTr: 'Bugün merakla keşfettiğin için seninle çok gurur duyuyorum!',
    bg: '#FDF6E2',
    color: '#E5A13E',
  },
  {
    id: 'stamp_warm_hug',
    tr: 'Kalp Sarılması',
    en: 'Warm Hug',
    presetTr: 'Nezaketin ve güzel kalbin evimizi güneş gibi aydınlatıyor!',
    bg: '#FCEEEB',
    color: '#D96B52',
  },
  {
    id: 'stamp_golden_explorer',
    tr: 'Altın Kâşif',
    en: 'Golden Explorer',
    presetTr: 'Yeni dünyalar keşfeden cesur minik kâşifim, harikasın!',
    bg: '#EDF7EE',
    color: '#5E9669',
  },
  {
    id: 'stamp_happy_rainbow',
    tr: 'Neşeli Gökkuşağı',
    en: 'Happy Rainbow',
    presetTr: 'Renkli hayal gücün ve kurduğun masallara bayıldım!',
    bg: '#F3EEFA',
    color: '#8E78B8',
  },
];

export const ATLAS_BADGES_4 = [
  {
    id: 'atlas_art_stories',
    tr: 'Sanat & Masal',
    en: 'Art & Stories',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'atlas_nature_science',
    tr: 'Doğa & Bilim',
    en: 'Nature & Science',
    bg: '#EDF7EE',
    accent: '#5E9669',
  },
  {
    id: 'atlas_seasons_world',
    tr: 'Mevsim & Dostluk',
    en: 'Seasons & World',
    bg: '#EAF4FB',
    accent: '#5C98C8',
  },
  {
    id: 'atlas_kitchen_play',
    tr: 'Mutfak & Hareket',
    en: 'Kitchen & Play',
    bg: '#FDF5E2',
    accent: '#E5A13E',
  },
];

export function renderAtlasSceneSvg(sceneId, uid = 'p75') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_grand_explorer_atlas') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Büyük Kâşif Atlası Masası">
  <defs>
    ${f}
    <linearGradient id="${uid}_adesk" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6E8D0"/>
      <stop offset="100%" stop-color="#E3C7A0"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_adesk)"/>
    <!-- Open Storybook World Atlas -->
    <rect x="130" y="96" width="1020" height="530" rx="34" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/>
    <line x1="640" y1="96" x2="640" y2="626" stroke="${C.ink}" stroke-width="5" opacity="0.35"/>
    <!-- Illustrated Continents / Discovery Paths -->
    <path d="M230 250 Q380 170 530 265 T830 255 T1045 390" fill="none" stroke="${C.coral}" stroke-width="7" stroke-dasharray="14 12" stroke-linecap="round"/>
    <circle cx="240" cy="252" r="34" fill="#EDF7EE" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="525" cy="264" r="34" fill="#EAF4FB" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="825" cy="258" r="34" fill="#FDF5E2" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1040" cy="390" r="38" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Compass Rose Corner -->
    <circle cx="230" cy="512" r="54" fill="#FAF4E8" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="230,470 242,512 230,554 218,512" fill="${C.coral}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="75. Paket Yıldız Şenliği Meydanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_fsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE6F8"/>
      <stop offset="60%" stop-color="#F6EFF8"/>
      <stop offset="100%" stop-color="#FFF7E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_fsky)"/>
    <!-- Grand Rainbow Arch -->
    <path d="M160 510 A480 370 0 0 1 1120 510" fill="none" stroke="${C.coral}" stroke-width="26" opacity="0.72"/>
    <path d="M190 510 A450 340 0 0 1 1090 510" fill="none" stroke="${C.gold}" stroke-width="26" opacity="0.78"/>
    <path d="M220 510 A420 310 0 0 1 1060 510" fill="none" stroke="${C.sage}" stroke-width="26" opacity="0.72"/>
    <path d="M250 510 A390 280 0 0 1 1030 510" fill="none" stroke="${C.sky}" stroke-width="26" opacity="0.72"/>
    <!-- Starry Festival Meadow -->
    <path d="M0 490 Q360 440 720 490 T1280 475 L1280 720 L0 720 Z" fill="#8CC084" stroke="${C.ink}" stroke-width="6"/>
    <!-- Floating Celebration Stars & Balloons -->
    <circle cx="215" cy="182" r="40" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="215" y1="222" x2="215" y2="305" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="1065" cy="176" r="42" fill="${C.lavender}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1065" y1="218" x2="1065" y2="302" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="640,126 654,158 688,160 662,182 670,216 640,198 610,216 618,182 592,160 626,158" fill="${C.gold}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

export function renderPraiseStampSvg(stampId, uid = 'p75s') {
  const item = PRAISE_STAMPS_4.find((s) => s.id === stampId) || PRAISE_STAMPS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'stamp_star_cheer') {
    art = `<polygon points="160,72 184,126 244,132 198,172 212,232 160,200 108,232 122,172 76,132 136,126" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>`;
  } else if (item.id === 'stamp_warm_hug') {
    art = `<path d="M160 238 C160 238 78 184 78 128 C78 92 108 76 134 86 C148 92 156 106 160 116 C164 106 172 92 186 86 C212 76 242 92 242 128 C242 184 160 238 160 238 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>`;
  } else if (item.id === 'stamp_golden_explorer') {
    art = `
      <circle cx="160" cy="160" r="76" fill="${C.sage}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,104 176,160 160,216 144,160" fill="${C.gold}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
  } else {
    art = `
      <path d="M84 210 A76 76 0 0 1 236 210" fill="none" stroke="${C.coral}" stroke-width="20" stroke-linecap="round"/>
      <path d="M106 210 A54 54 0 0 1 214 210" fill="none" stroke="${C.gold}" stroke-width="20" stroke-linecap="round"/>
      <path d="M128 210 A32 32 0 0 1 192 210" fill="none" stroke="${C.sky}" stroke-width="20" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderAtlasBadgeSvg(badgeId, uid = 'p75b') {
  const item = ATLAS_BADGES_4.find((b) => b.id === badgeId) || ATLAS_BADGES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let glyph = '';

  if (item.id === 'atlas_art_stories') {
    glyph = `<rect x="96" y="102" width="128" height="116" rx="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="160" y1="102" x2="160" y2="218" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="128" cy="158" r="14" fill="${C.coral}"/><circle cx="192" cy="158" r="14" fill="${C.gold}"/>`;
  } else if (item.id === 'atlas_nature_science') {
    glyph = `<path d="M160 226 Q160 156 160 110" stroke="${C.sage}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="124" cy="158" rx="34" ry="20" transform="rotate(-24 124 158)" fill="${C.sage}" stroke="${C.ink}" stroke-width="5"/>
      <ellipse cx="196" cy="158" rx="34" ry="20" transform="rotate(24 196 158)" fill="${C.sage}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="160" cy="108" r="24" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>`;
  } else if (item.id === 'atlas_seasons_world') {
    glyph = `<circle cx="160" cy="160" r="72" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M108 144 Q146 122 178 152 T218 176" fill="none" stroke="${C.sage}" stroke-width="22" stroke-linecap="round"/>`;
  } else {
    glyph = `<path d="M96 164 L224 164 C216 218 192 232 160 232 C128 232 104 218 96 164 Z" fill="${C.amber}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="116" r="28" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${glyph}
  </g>
</svg>`;
}

export function renderPraiseEnvelopeSvg(isOpen = false, stampColor = '#D96B52', uid = 'env75') {
  const f = paperFilter(`${uid}_env`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="Ebeveyn Aferin Zarfı">
  <defs>${f}</defs>
  <g filter="url(#${uid}_env_paper)">
    ${
      isOpen
        ? `<rect x="52" y="34" width="216" height="128" rx="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
           <line x1="88" y1="74" x2="232" y2="74" stroke="${C.amber}" stroke-width="8" stroke-linecap="round"/>
           <line x1="104" y1="102" x2="216" y2="102" stroke="${C.ink}" stroke-width="5" opacity="0.35" stroke-linecap="round"/>`
        : ''
    }
    <rect x="34" y="76" width="252" height="140" rx="22" fill="#FDF3DF" stroke="${C.ink}" stroke-width="6.5"/>
    <polygon points="38,80 160,158 282,80" fill="${isOpen ? '#F5E4C3' : '#F8E7C8'}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="160" cy="152" r="24" fill="${stampColor}" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="160,136 165,147 177,148 168,156 170,167 160,161 150,167 152,156 143,148 155,147" fill="${C.paper}"/>
  </g>
</svg>`;
}

export function buildGrandExplorerDiplomaSvg(
  {
    childName = 'Minik Kâşif',
    familyStars = 12,
    storiesCount = 1,
    recipesCount = 0,
    customStoriesCount = 0,
    praiseNote = 'Merakla öğrenen harika bir kâşifsin!',
  } = {},
  uid = 'dip75',
) {
  const safeName = String(childName).replace(/[<>&"]/g, '');
  const safePraise = String(praiseNote).slice(0, 74).replace(/[<>&"]/g, '');
  const f = paperFilter(`${uid}_dip`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" role="img" aria-label="75. Paket Büyük Kâşif Diploması">
  <defs>${f}</defs>
  <g filter="url(#${uid}_dip_paper)">
    <rect width="1200" height="850" fill="#FAF4E8"/>
    <rect x="36" y="36" width="1128" height="778" rx="36" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="58" y="58" width="1084" height="734" rx="26" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="16 10"/>
    <!-- Top Ribbon -->
    <rect x="330" y="98" width="540" height="58" rx="29" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>
    <text x="600" y="135" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="${C.paper}">BOYA · DUY · SÖYLE · 75. PAKET BÜYÜK DİPLOMASI</text>
    <!-- Main Title -->
    <text x="600" y="246" text-anchor="middle" font-family="sans-serif" font-size="52" font-weight="800" fill="${C.ink}">Büyük Kâşif Diploması</text>
    <text x="600" y="346" text-anchor="middle" font-family="sans-serif" font-size="60" font-weight="800" fill="${C.coral}">${safeName}</text>
    <line x1="290" y1="376" x2="910" y2="376" stroke="${C.ink}" stroke-width="4" opacity="0.25"/>
    <!-- Praise Quote -->
    <text x="600" y="446" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="600" fill="#5E5147">“${safePraise}”</text>
    <!-- Milestone Counters -->
    <rect x="130" y="510" width="940" height="106" rx="24" fill="#FAF4E8" stroke="${C.ink}" stroke-width="4.5"/>
    <text x="275" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${familyStars} ★</text>
    <text x="275" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Aile Yıldızı</text>
    <text x="495" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${storiesCount}</text>
    <text x="495" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Masal Okundu</text>
    <text x="715" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${customStoriesCount}</text>
    <text x="715" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Kurulan Masal</text>
    <text x="925" y="556" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="${C.ink}">${recipesCount}</text>
    <text x="925" y="592" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6B5B51">Mutfak Tarifi</text>
    <!-- Gold Seal -->
    <circle cx="600" cy="706" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="600,668 612,693 639,696 619,715 624,742 600,728 576,742 581,715 561,696 588,693" fill="${C.paper}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
}

export function playAtlasMilestoneCue(kind = 'envelope') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'diploma'
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : [587.33, 739.99, 880.0, 1174.66];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.36);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK75_GRAND_ATLAS_PRAISE = {
  id: '75-buyuk-kasif-atlasi-ve-aferin-zarfi-v2',
  title: '75. Paket Büyük Kâşif Atlası, Ebeveyn Aferin Zarfı & Büyük Diploma UI Seti v2',
  scenes: ATLAS_SCENES_2,
  stamps: PRAISE_STAMPS_4,
  badges: ATLAS_BADGES_4,
};
