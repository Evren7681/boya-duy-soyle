// Paket 78: Sıcak Hava Balonu & Bulut Postanesi UI Seti v2 (10 Art Bible SVG + Canlı Uçuş Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, pastel gökyüzü guaj paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="78" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

export const BALLOON_SCENES_2 = [
  {
    id: 'scene_pastel_cloud_harbor',
    tr: 'Pastel Bulut Limanı',
    en: 'Pastel Cloud Harbor',
  },
  {
    id: 'scene_sunset_balloon_sky',
    tr: 'Gün Batımı Balon Gökyüzü',
    en: 'Sunset Balloon Sky',
  },
];

export const BALLOON_STYLES_4 = [
  {
    id: 'balloon_coral_stripe',
    tr: 'Mercan Çizgili',
    en: 'Coral Stripe',
    primary: '#E07A5F',
    secondary: '#F7E7CE',
  },
  {
    id: 'balloon_mint_star',
    tr: 'Nane Yıldızlı',
    en: 'Mint Star',
    primary: '#7AB08B',
    secondary: '#F6D884',
  },
  {
    id: 'balloon_honey_sun',
    tr: 'Bal Güneşli',
    en: 'Honey Sun',
    primary: '#E6B64E',
    secondary: '#F5DFC2',
  },
  {
    id: 'balloon_lavender_cloud',
    tr: 'Lavanta Bulutlu',
    en: 'Lavender Cloud',
    primary: '#9882BE',
    secondary: '#EFE7F8',
  },
];

export const CLOUD_ISLANDS_4 = [
  {
    id: 'island_pipo_pine',
    tr: 'Pipo’nun Çam Tepesi',
    en: 'Pipo’s Pine Cloud',
    friendTr: 'Kirpi Pipo',
    letterTr: 'Sevgili Pipo, orman kadar kocaman sevgiler!',
    letterEn: 'Dear Pipo, sending pine-forest hugs to you!',
    stampTitleTr: 'Çam Kozalağı Pulu',
    accent: '#558B65',
  },
  {
    id: 'island_lulu_lantern',
    tr: 'Lulu’nun Fener Kulesi',
    en: 'Lulu’s Lantern Cloud',
    friendTr: 'Baykuş Lulu',
    letterTr: 'Sevgili Lulu, bu akşam masalın yıldız gibi parlasın!',
    letterEn: 'Dear Lulu, may tonight’s story shine like a star!',
    stampTitleTr: 'Altın Fener Pulu',
    accent: '#D98A4E',
  },
  {
    id: 'island_toto_pond',
    tr: 'Toto’nun Gölet Adası',
    en: 'Toto’s Pond Cloud',
    friendTr: 'Kaplumbağa Toto',
    letterTr: 'Sevgili Toto, sakin adımlarla harika bir gün olsun!',
    letterEn: 'Dear Toto, wishing you a calm and sunny day!',
    stampTitleTr: 'Nilüfer Çiçeği Pulu',
    accent: '#5B8BB1',
  },
  {
    id: 'island_bobo_rainbow',
    tr: 'Bobo’nun Gökkuşağı Çayırı',
    en: 'Bobo’s Rainbow Meadow',
    friendTr: 'Ressam Bobo',
    letterTr: 'Sevgili Bobo, tüm renklerinle gülümsemeye devam et!',
    letterEn: 'Dear Bobo, keep painting the world with joy!',
    stampTitleTr: 'Gökkuşağı Mektup Pulu',
    accent: '#C86D4A',
  },
];

export function renderBalloonSceneSvg(sceneId = 'scene_pastel_cloud_harbor', uid = 'bal78_sc') {
  const isSunset = sceneId === 'scene_sunset_balloon_sky';
  const skyTop = isSunset ? '#F3CFA6' : '#CFE6F4';
  const skyBot = isSunset ? '#F9E6CD' : '#EEF5F9';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${skyTop}"/>
      <rect y="180" width="640" height="180" fill="${skyBot}"/>
      <!-- Warm sun -->
      <circle cx="546" cy="76" r="34" fill="${isSunset ? '#E89B5B' : '#F6D884'}" stroke="${INK}" stroke-width="3"/>
      <!-- Soft pastel rainbow arc -->
      <path d="M96 250 A224 190 0 0 1 544 250" fill="none" stroke="#E07A5F" stroke-width="8" opacity="0.35"/>
      <path d="M108 250 A212 178 0 0 1 532 250" fill="none" stroke="#E6B64E" stroke-width="8" opacity="0.38"/>
      <path d="M120 250 A200 166 0 0 1 520 250" fill="none" stroke="#81B29A" stroke-width="8" opacity="0.38"/>
      <!-- Fluffy cloud islands -->
      <path d="M40 278 Q62 246 102 254 Q134 226 178 248 Q214 248 220 278 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <path d="M394 282 Q420 242 468 250 Q506 218 554 246 Q594 248 604 282 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <!-- Wooden cloud postbox on right cloud -->
      <rect x="498" y="218" width="12" height="44" rx="4" fill="#B8875A" stroke="${INK}" stroke-width="2.6"/>
      <rect x="478" y="192" width="52" height="32" rx="10" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      <line x1="488" y1="206" x2="518" y2="206" stroke="#FFFDF9" stroke-width="3.4" stroke-linecap="round"/>
      <!-- Tiny distant cloud birds -->
      <path d="M236 92 Q244 82 252 92 Q260 82 268 92" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M372 118 Q378 110 384 118 Q390 110 396 118" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Bottom rolling cloud deck -->
      <path d="M0 322 Q90 292 180 318 T380 314 T580 318 L640 308 V360 H0 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
    </g>
  </svg>`;
}

export function renderBalloonStyleSvg(balloonId = 'balloon_coral_stripe', uid = 'bal78_b') {
  const b = BALLOON_STYLES_4.find((item) => item.id === balloonId) || BALLOON_STYLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${b.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <!-- Envelope ropes -->
      <line x1="84" y1="128" x2="86" y2="148" stroke="${INK}" stroke-width="2.8"/>
      <line x1="116" y1="128" x2="114" y2="148" stroke="${INK}" stroke-width="2.8"/>
      <!-- Wicker basket -->
      <rect x="80" y="146" width="40" height="24" rx="7" fill="#C99663" stroke="${INK}" stroke-width="3.2"/>
      <line x1="80" y1="158" x2="120" y2="158" stroke="${INK}" stroke-width="2.2"/>
      <!-- Balloon canopy -->
      <path d="M100 32 C62 32 48 64 56 96 C62 114 78 126 84 132 H116 C122 126 138 114 144 96 C152 64 138 32 100 32 Z" fill="${b.primary}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <!-- Center decorative stripe -->
      <path d="M100 32 C84 44 80 86 90 132 H110 C120 86 116 44 100 32 Z" fill="${b.secondary}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="100" cy="78" r="10" fill="${b.primary}" stroke="${INK}" stroke-width="2.2"/>
    </g>
  </svg>`;
}

export function renderCloudStampSvg(islandId = 'island_pipo_pine', uid = 'bal78_st') {
  const isl = CLOUD_ISLANDS_4.find((item) => item.id === islandId) || CLOUD_ISLANDS_4[0];
  let icon = '';
  if (isl.id === 'island_pipo_pine') {
    icon = `<polygon points="100,48 70,110 130,110" fill="#558B65" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="100,72 64,132 136,132" fill="#6AA579" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <rect x="92" y="132" width="16" height="20" rx="4" fill="#A87449" stroke="${INK}" stroke-width="2.8"/>`;
  } else if (isl.id === 'island_lulu_lantern') {
    icon = `<rect x="74" y="70" width="52" height="68" rx="16" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>
            <rect x="82" y="54" width="36" height="16" rx="6" fill="#D98A4E" stroke="${INK}" stroke-width="3"/>
            <circle cx="100" cy="104" r="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>`;
  } else if (isl.id === 'island_toto_pond') {
    icon = `<ellipse cx="100" cy="126" rx="48" ry="20" fill="#73AECF" stroke="${INK}" stroke-width="3"/>
            <path d="M100 72 C84 94 78 112 100 120 C122 112 116 94 100 72 Z" fill="#F2B8A6" stroke="${INK}" stroke-width="2.8"/>
            <path d="M72 96 C78 114 90 120 100 120 C90 104 82 96 72 96 Z" fill="#E89A88" stroke="${INK}" stroke-width="2.6"/>
            <path d="M128 96 C122 114 110 120 100 120 C110 104 118 96 128 96 Z" fill="#E89A88" stroke="${INK}" stroke-width="2.6"/>`;
  } else {
    icon = `<path d="M58 124 A42 42 0 0 1 142 124" fill="none" stroke="#E07A5F" stroke-width="9" stroke-linecap="round"/>
            <path d="M70 124 A30 30 0 0 1 130 124" fill="none" stroke="#E6B64E" stroke-width="8" stroke-linecap="round"/>
            <path d="M82 124 A18 18 0 0 1 118 124" fill="none" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>
            <rect x="78" y="120" width="44" height="28" rx="6" fill="#FFFDF9" stroke="${INK}" stroke-width="2.8"/>
            <polyline points="78,122 100,136 122,122" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${isl.stampTitleTr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="20" y="20" width="160" height="160" rx="22" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2" stroke-dasharray="10 6"/>
      <rect x="32" y="32" width="136" height="136" rx="16" fill="${isl.accent}" opacity="0.14" stroke="${INK}" stroke-width="2.2"/>
      ${icon}
    </g>
  </svg>`;
}

export function renderBalloonDeliveryStageSvg(
  balloonId = 'balloon_coral_stripe',
  delivered = false,
  uid = 'bal78_live',
) {
  const base = renderBalloonSceneSvg('scene_pastel_cloud_harbor', `${uid}_bg`);
  const balloonInner = renderBalloonStyleSvg(balloonId, `${uid}_bl`)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
  const bx = delivered ? 324 : 112;
  const by = delivered ? 56 : 92;
  const envelopeSpark = delivered
    ? `<g transform="translate(476, 152)">
         <rect x="0" y="0" width="50" height="32" rx="7" fill="#FFF7E2" stroke="${INK}" stroke-width="2.8"/>
         <polyline points="2,4 25,20 48,4" fill="none" stroke="${INK}" stroke-width="2.6"/>
         <circle cx="25" cy="18" r="5" fill="#E07A5F"/>
       </g>`
    : '';
  return base.replace(
    '</svg>',
    `<g transform="translate(${bx}, ${by}) scale(0.84)">${balloonInner}</g>
     ${envelopeSpark}
    </svg>`,
  );
}

export function playBalloonPostCue(kind = 'fly') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'deliver'
        ? [
            { f: 587.33, t: 0, d: 0.18 },
            { f: 739.99, t: 0.14, d: 0.18 },
            { f: 880.0, t: 0.28, d: 0.24 },
            { f: 1174.66, t: 0.44, d: 0.36 },
          ]
        : [
            { f: 440.0, t: 0, d: 0.2 },
            { f: 554.37, t: 0.14, d: 0.24 },
          ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.05);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1100);
  } catch {
    // AudioContext blocked or unavailable
  }
}
