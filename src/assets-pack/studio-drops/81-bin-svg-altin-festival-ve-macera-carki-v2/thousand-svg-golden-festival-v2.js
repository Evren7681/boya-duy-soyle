// Paket 81: 1.000+ SVG Altın Festival Köşkü & Sürpriz Macera Çarkı UI Seti v2 (10 Art Bible SVG + Altın Hatıra Posteri + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, mat altın & sıcak parşömen festival paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="81" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

export const FESTIVAL_SCENES_2 = [
  {
    id: 'scene_golden_thousand_pavilion',
    tr: '1.000+ Altın Festival Köşkü',
    en: '1000+ Golden Festival Pavilion',
  },
  {
    id: 'scene_adventure_wheel_square',
    tr: 'Sürpriz Macera Çarkı Meydanı',
    en: 'Surprise Adventure Wheel Square',
  },
];

export const GOLDEN_BADGES_4 = [
  {
    id: 'gold_badge_1000_art',
    tr: '1.000+ Sanat Çizimi',
    en: '1000+ Artworks',
    accent: '#D9A234',
  },
  {
    id: 'gold_badge_31_rooms',
    tr: '31 Canlı Keşif Odası',
    en: '31 Live Rooms',
    accent: '#C86D4A',
  },
  {
    id: 'gold_badge_story_heart',
    tr: 'Masal & Şefkat Kalbi',
    en: 'Story & Kindness',
    accent: '#558B65',
  },
  {
    id: 'gold_badge_family_stars',
    tr: 'Aile Yıldız Kavanozu',
    en: 'Family Star Jar',
    accent: '#7C66A6',
  },
];

export const WHEEL_SLICES_4 = [
  {
    id: 'slice_art_stories',
    tr: 'Sanat & Masal',
    en: 'Art & Stories',
    color: '#E07A5F',
  },
  {
    id: 'slice_nature_ocean',
    tr: 'Doğa & Denizaltı',
    en: 'Nature & Ocean',
    color: '#5E9EBD',
  },
  {
    id: 'slice_care_sky',
    tr: 'Şefkat & Gökyüzü',
    en: 'Care & Sky',
    color: '#7AB08B',
  },
  {
    id: 'slice_kitchen_play',
    tr: 'Mutfak & Gölge',
    en: 'Kitchen & Shadow',
    color: '#E6B64E',
  },
];

export const ADVENTURE_DESTINATIONS = [
  { viewId: 'vetclinic', titleTr: 'Minik Veteriner Kliniği', subtitleTr: 'Bir hayvan dostunu iyileştir!', accent: '#C86D4A' },
  { viewId: 'observatory', titleTr: 'Yıldız Gözlemevi', subtitleTr: '4 yıldızı birleştirip gökyüzünü aydınlat!', accent: '#5B7FC7' },
  { viewId: 'balloonpost', titleTr: 'Balon & Bulut Postanesi', subtitleTr: 'Bir bulut adasına sevgi mektubu uçur!', accent: '#7C66A6' },
  { viewId: 'shadowtheater', titleTr: 'Gölge Tiyatrosu', subtitleTr: 'Feneri aç ve gölge tekerlemesi oyna!', accent: '#D98A3C' },
  { viewId: 'submarine', titleTr: 'Minik Denizaltı', subtitleTr: 'Mercan bahçesinde yeni bir deniz dostu bul!', accent: '#4B8EA8' },
  { viewId: 'storybuilder', titleTr: 'Kendi Masalını Kur', subtitleTr: '3 seçimle yepyeni bir masal yaz!', accent: '#558B65' },
  { viewId: 'kitchen', titleTr: 'Masal Mutfağı & Piknik', subtitleTr: 'Meyveli bir tarif karıştırıp piknik sepeti hazırla!', accent: '#C86D4A' },
  { viewId: 'paint', titleTr: 'Canlı Boyama Atölyesi', subtitleTr: 'Renkli fırçalarla yeni bir eser boya!', accent: '#D99B38' },
];

export function renderFestivalSceneSvg(sceneId = 'scene_golden_thousand_pavilion', uid = 'fest81_sc') {
  const isSquare = sceneId === 'scene_adventure_wheel_square';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${isSquare ? '#F8EFE0' : '#FAF3E4'}"/>
      <!-- Festive bunting garland -->
      <path d="M0 44 Q160 98 320 56 T640 44" fill="none" stroke="${INK}" stroke-width="3"/>
      <polygon points="84,64 114,68 98,96" fill="#E07A5F" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="184,74 214,72 200,102" fill="#E6B64E" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="296,60 326,56 312,88" fill="#81B29A" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="414,68 444,72 428,100" fill="#73AECF" stroke="${INK}" stroke-width="2.4"/>
      <polygon points="524,62 554,56 540,86" fill="#9A84C6" stroke="${INK}" stroke-width="2.4"/>
      <!-- Warm meadow ground -->
      <path d="M0 278 Q180 248 360 278 T640 264 V360 H0 Z" fill="#A9CB9E" stroke="${INK}" stroke-width="3.2"/>
      <!-- Golden pavilion arch -->
      <path d="M180 276 V154 C180 96 460 96 460 154 V276 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3.6"/>
      <path d="M164 156 L320 82 L476 156 Z" fill="#E6B64E" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <!-- Big 1000+ golden sun seal -->
      <circle cx="320" cy="204" r="48" fill="#F6D884" stroke="${INK}" stroke-width="3.4"/>
      <text x="320" y="214" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="24" fill="${INK}">1000+</text>
    </g>
  </svg>`;
}

export function renderGoldenBadgeSvg(badgeId = 'gold_badge_1000_art', uid = 'fest81_b') {
  const b = GOLDEN_BADGES_4.find((item) => item.id === badgeId) || GOLDEN_BADGES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${b.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <path d="M74 134 L62 182 L100 166 L138 182 L126 134 Z" fill="${b.accent}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="100" cy="92" r="62" fill="#F6D884" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="92" r="48" fill="#FFFDF9" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="100,56 109,80 135,80 114,95 122,120 100,105 78,120 86,95 65,80 91,80" fill="${b.accent}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

export function renderWheelSliceSvg(sliceId = 'slice_art_stories', uid = 'fest81_sl') {
  const sl = WHEEL_SLICES_4.find((item) => item.id === sliceId) || WHEEL_SLICES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${sl.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="18" y="18" width="164" height="164" rx="34" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="58" fill="${sl.color}" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="20" fill="#FFFDF9" stroke="${INK}" stroke-width="2.8"/>
    </g>
  </svg>`;
}

export function renderAdventureWheelSvg(rotationDeg = 0, uid = 'fest81_wheel') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Sürpriz Macera Çarkı">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <!-- Stand -->
      <path d="M126 276 L160 220 L194 276 Z" fill="#C99663" stroke="${INK}" stroke-width="3.2"/>
      <rect x="100" y="274" width="120" height="22" rx="10" fill="#B8875A" stroke="${INK}" stroke-width="3.2"/>
      <!-- Rotating 8-slice wheel -->
      <g transform="rotate(${rotationDeg} 160 154)">
        <circle cx="160" cy="154" r="112" fill="#FFFDF9" stroke="${INK}" stroke-width="4"/>
        <path d="M160 154 L160 42 A112 112 0 0 1 239 75 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L239 75 A112 112 0 0 1 272 154 Z" fill="#73AECF" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L272 154 A112 112 0 0 1 239 233 Z" fill="#9A84C6" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L239 233 A112 112 0 0 1 160 266 Z" fill="#E6B64E" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L160 266 A112 112 0 0 1 81 233 Z" fill="#5E9EBD" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L81 233 A112 112 0 0 1 48 154 Z" fill="#81B29A" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L48 154 A112 112 0 0 1 81 75 Z" fill="#D98A4E" stroke="${INK}" stroke-width="2.4"/>
        <path d="M160 154 L81 75 A112 112 0 0 1 160 42 Z" fill="#F2C864" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="160" cy="154" r="24" fill="#FFFDF9" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="160" cy="154" r="9" fill="#C86D4A"/>
      </g>
      <!-- Top pointer -->
      <polygon points="160,54 146,24 174,24" fill="#C86D4A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

export function buildGoldenMilestonePosterSvg({
  childName = 'Minik Kâşif',
  familyStarTotal = 12,
  totalDiscoveries = 8,
  wheelSpins = 1,
}) {
  const safeName = String(childName || 'Minik Kâşif')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850">
    ${paperDefs('poster81')}
    <g filter="url(#poster81_paper)">
      <rect width="1200" height="850" fill="#FAF3E4"/>
      <rect x="34" y="34" width="1132" height="782" rx="36" fill="#FFFDF9" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="742" rx="26" fill="none" stroke="#D9A234" stroke-width="3.5" stroke-dasharray="14 10"/>
      <circle cx="600" cy="186" r="88" fill="#F6D884" stroke="${INK}" stroke-width="4.5"/>
      <text x="600" y="198" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="40" fill="${INK}">1.021</text>
      <text x="600" y="232" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="16" fill="${INK}">ART BIBLE SVG</text>
      <text x="600" y="340" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="48" fill="${INK}">1.000+ Masal Sanatı Altın Kâşif Posteri</text>
      <text x="600" y="424" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="60" fill="#C86D4A">${safeName}</text>
      <text x="600" y="492" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="26" fill="#6B5B51">Boya · Duy · Söyle · 81 Paket ve 31 Canlı Keşif Odası Yolculuğu</text>
      <rect x="170" y="554" width="860" height="122" rx="26" fill="#FAF3E4" stroke="${INK}" stroke-width="3.5"/>
      <text x="320" y="610" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="34" fill="${INK}">${familyStarTotal} ★</text>
      <text x="320" y="646" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="19" fill="#6B5B51">Aile Yıldızı</text>
      <text x="600" y="610" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="34" fill="${INK}">${totalDiscoveries}</text>
      <text x="600" y="646" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="19" fill="#6B5B51">Keşif &amp; Şefkat Görevi</text>
      <text x="880" y="610" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="34" fill="${INK}">${wheelSpins}</text>
      <text x="880" y="646" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="19" fill="#6B5B51">Sürpriz Macera</text>
      <text x="600" y="746" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="22" fill="#558B65">Merakla boya, sevgiyle dinle, özgürce keşfet!</text>
    </g>
  </svg>`;
}

export function playGoldenFestivalCue(kind = 'spin') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'poster'
        ? [
            { f: 523.25, t: 0, d: 0.18 },
            { f: 659.25, t: 0.13, d: 0.18 },
            { f: 783.99, t: 0.26, d: 0.22 },
            { f: 1046.5, t: 0.4, d: 0.4 },
          ]
        : [
            { f: 440.0, t: 0, d: 0.12 },
            { f: 523.25, t: 0.1, d: 0.12 },
            { f: 659.25, t: 0.2, d: 0.14 },
            { f: 783.99, t: 0.3, d: 0.22 },
          ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.04);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1100);
  } catch {
    // AudioContext unavailable
  }
}
