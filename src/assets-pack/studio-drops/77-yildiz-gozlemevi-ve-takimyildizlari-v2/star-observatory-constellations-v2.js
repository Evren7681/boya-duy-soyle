// Paket 77: Yıldız Gözlemevi & Gece Takımyıldızları UI Seti v2 (10 Art Bible SVG + Yıldız Birleştirme Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sakin gece kadife tonları & altın yıldızlar

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.76" numOctaves="2" seed="77" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.04 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

export const OBSERVATORY_SCENES_2 = [
  {
    id: 'scene_brass_telescope_dome',
    tr: 'Pirinç Teleskop Kubbesi',
    en: 'Brass Telescope Dome',
  },
  {
    id: 'scene_velvet_star_meadow',
    tr: 'Kadife Yıldız Çayırı',
    en: 'Velvet Star Meadow',
  },
];

export const CONSTELLATIONS_4 = [
  {
    id: 'const_bear',
    tr: 'Büyük Ayı',
    en: 'Great Bear',
    storyTr: 'Dört altın yıldız birleşti; dost ayı gökyüzünde bize el sallıyor!',
    storyEn: 'Four golden stars connect; the friendly bear waves from the sky!',
    accent: '#E6B64E',
    points: [
      { x: 170, y: 126 },
      { x: 245, y: 94 },
      { x: 325, y: 112 },
      { x: 392, y: 80 },
    ],
  },
  {
    id: 'const_whale',
    tr: 'Mavi Balina',
    en: 'Sky Whale',
    storyTr: 'Yıldızlı Mavi Balina bulut denizinde huzurla yüzüyor!',
    storyEn: 'The starry blue whale swims gently across the cloud sea!',
    accent: '#73AECF',
    points: [
      { x: 158, y: 144 },
      { x: 236, y: 96 },
      { x: 328, y: 102 },
      { x: 406, y: 146 },
    ],
  },
  {
    id: 'const_rocket',
    tr: 'Yıldız Roketi',
    en: 'Star Rocket',
    storyTr: 'Üç, iki, bir! Yıldız Roketi ay ışığına doğru süzülüyor!',
    storyEn: 'Three, two, one! The Star Rocket glides toward the moonlight!',
    accent: '#E07A5F',
    points: [
      { x: 200, y: 162 },
      { x: 266, y: 112 },
      { x: 332, y: 74 },
      { x: 374, y: 138 },
    ],
  },
  {
    id: 'const_kite',
    tr: 'Uçan Uçurtma',
    en: 'Night Kite',
    storyTr: 'Işıltılı uçurtma gece rüzgârında tatlı tatlı dans ediyor!',
    storyEn: 'The glowing kite dances gently in the evening breeze!',
    accent: '#9A84C6',
    points: [
      { x: 280, y: 66 },
      { x: 356, y: 114 },
      { x: 280, y: 168 },
      { x: 204, y: 114 },
    ],
  },
];

export const MOON_PHASES_4 = [
  {
    id: 'moon_crescent',
    tr: 'Hilal Ay',
    en: 'Crescent Moon',
    factTr: 'İncecik gülümseyen bir ay dilimi!',
  },
  {
    id: 'moon_half',
    tr: 'Yarım Ay',
    en: 'Half Moon',
    factTr: 'Gökyüzünde tam yarısı aydınlanan parlak ay!',
  },
  {
    id: 'moon_full',
    tr: 'Dolunay',
    en: 'Full Moon',
    factTr: 'Yusyuvarlak altın bir fener gibi parlayan dolunay!',
  },
  {
    id: 'moon_new',
    tr: 'Yeni Ay',
    en: 'New Moon',
    factTr: 'Ay dinlenirken yıldızlar daha da parlak görünür!',
  },
];

export function renderObservatorySceneSvg(sceneId = 'scene_brass_telescope_dome', uid = 'obs77_sc') {
  const isMeadow = sceneId === 'scene_velvet_star_meadow';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${isMeadow ? '#26294B' : '#222444'}"/>
      <!-- Soft nebula glow -->
      <ellipse cx="320" cy="128" rx="220" ry="94" fill="#3D4178" opacity="0.45"/>
      <!-- Twinkling background stars -->
      <circle cx="88" cy="54" r="3" fill="#F8E39A"/><circle cx="152" cy="84" r="2.2" fill="#FFFDF9"/>
      <circle cx="496" cy="64" r="3.4" fill="#F8E39A"/><circle cx="564" cy="112" r="2.5" fill="#FFFDF9"/>
      <circle cx="118" cy="166" r="2.4" fill="#F8E39A"/><circle cx="448" cy="144" r="2.4" fill="#FFFDF9"/>
      <!-- Rolling midnight hills -->
      <path d="M0 282 Q160 232 330 278 T640 264 V360 H0 Z" fill="#323862" stroke="${INK}" stroke-width="3"/>
      <path d="M0 306 Q200 268 410 308 T640 292 V360 H0 Z" fill="#2A3054" stroke="${INK}" stroke-width="3"/>
      ${
        isMeadow
          ? `<!-- Cozy blanket & lantern on meadow -->
             <ellipse cx="320" cy="318" rx="140" ry="26" fill="#C86D4A" stroke="${INK}" stroke-width="3.2"/>
             <ellipse cx="320" cy="318" rx="108" ry="15" fill="#F5E1C0" stroke="${INK}" stroke-width="2.2"/>
             <rect x="466" y="254" width="32" height="44" rx="10" fill="#F6D472" stroke="${INK}" stroke-width="3"/>
             <path d="M472 254 Q482 238 492 254" fill="none" stroke="${INK}" stroke-width="3"/>`
          : `<!-- Brass telescope silhouette on left -->
             <rect x="64" y="230" width="96" height="24" rx="10" transform="rotate(-26 112 242)" fill="#D9A756" stroke="${INK}" stroke-width="3.2"/>
             <rect x="144" y="210" width="22" height="32" rx="6" transform="rotate(-26 155 226)" fill="#F3D07E" stroke="${INK}" stroke-width="3"/>
             <line x1="112" y1="256" x2="88" y2="334" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
             <line x1="112" y1="256" x2="136" y2="334" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
             <line x1="112" y1="256" x2="112" y2="334" stroke="#B88744" stroke-width="4" stroke-linecap="round"/>`
      }
      <!-- Crescent moon perched at top right -->
      <path d="M542 54 A28 28 0 1 0 568 94 A22 22 0 1 1 542 54 Z" fill="#F6D884" stroke="${INK}" stroke-width="2.8"/>
    </g>
  </svg>`;
}

export function renderConstellationCardSvg(constId = 'const_bear', uid = 'obs77_con') {
  const c = CONSTELLATIONS_4.find((item) => item.id === constId) || CONSTELLATIONS_4[0];
  const scaled = c.points.map((p) => ({
    x: Math.round(((p.x - 130) / 310) * 140 + 30),
    y: Math.round(((p.y - 50) / 140) * 100 + 50),
  }));
  const poly = scaled.map((p) => `${p.x},${p.y}`).join(' ');
  const stars = scaled
    .map(
      (p) =>
        `<circle cx="${p.x}" cy="${p.y}" r="8" fill="#F8DD82" stroke="${INK}" stroke-width="2.4"/><circle cx="${p.x}" cy="${p.y}" r="3" fill="#FFFDF9"/>`,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${c.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="14" y="14" width="172" height="172" rx="34" fill="#282B52" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="68" fill="${c.accent}" opacity="0.14"/>
      <polyline points="${poly}" fill="none" stroke="${c.accent}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5"/>
      ${stars}
    </g>
  </svg>`;
}

export function renderMoonPhaseSvg(phaseId = 'moon_crescent', uid = 'obs77_moon') {
  const phase = MOON_PHASES_4.find((m) => m.id === phaseId) || MOON_PHASES_4[0];
  let moonArt = '';
  if (phase.id === 'moon_crescent') {
    moonArt = `<path d="M108 46 A54 54 0 1 0 144 134 A42 42 0 1 1 108 46 Z" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>`;
  } else if (phase.id === 'moon_half') {
    moonArt = `<circle cx="100" cy="100" r="52" fill="#3B3F6E" stroke="${INK}" stroke-width="3.2"/>
               <path d="M100 48 A52 52 0 0 0 100 152 Z" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>`;
  } else if (phase.id === 'moon_full') {
    moonArt = `<circle cx="100" cy="100" r="52" fill="#F6D884" stroke="${INK}" stroke-width="3.2"/>
               <circle cx="82" cy="86" r="9" fill="#E6C265"/><circle cx="118" cy="112" r="12" fill="#E6C265"/>
               <circle cx="112" cy="78" r="6" fill="#E6C265"/>`;
  } else {
    moonArt = `<circle cx="100" cy="100" r="52" fill="#353963" stroke="#F6D884" stroke-width="3.2" stroke-dasharray="7 6"/>
               <circle cx="62" cy="58" r="4" fill="#F8E39A"/><circle cx="144" cy="68" r="4.5" fill="#F8E39A"/>
               <circle cx="136" cy="142" r="3.5" fill="#FFFDF9"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${phase.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#25284B" stroke="${INK}" stroke-width="3.2"/>
      ${moonArt}
    </g>
  </svg>`;
}

export function renderInteractiveSkyCanvasSvg(
  constId = 'const_bear',
  connectedCount = 0,
  moonPhaseId = 'moon_crescent',
  uid = 'obs77_live',
) {
  const c = CONSTELLATIONS_4.find((item) => item.id === constId) || CONSTELLATIONS_4[0];
  const base = renderObservatorySceneSvg('scene_brass_telescope_dome', `${uid}_bg`);
  const activePts = c.points.slice(0, Math.max(0, Math.min(4, connectedCount)));
  const lines =
    activePts.length >= 2
      ? `<polyline points="${activePts.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="${c.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
      : '';
  const closedHalo =
    connectedCount >= 4
      ? `<polygon points="${c.points.map((p) => `${p.x},${p.y}`).join(' ')}" fill="${c.accent}" opacity="0.22" stroke="${c.accent}" stroke-width="3" stroke-dasharray="8 6"/>`
      : '';
  const stars = c.points
    .map((p, idx) => {
      const lit = idx < connectedCount;
      return `<g>
        ${lit ? `<circle cx="${p.x}" cy="${p.y}" r="18" fill="${c.accent}" opacity="0.28"/>` : ''}
        <circle cx="${p.x}" cy="${p.y}" r="${lit ? 11 : 8}" fill="${lit ? '#F8DE7E' : '#8C92BD'}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#FFFDF9"/>
      </g>`;
    })
    .join('');

  const moonMini = renderMoonPhaseSvg(moonPhaseId, `${uid}_m`)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');

  return base.replace(
    '</svg>',
    `${closedHalo}${lines}${stars}
     <g transform="translate(500, 20) scale(0.46)">${moonMini}</g>
    </svg>`,
  );
}

export function playObservatoryCue(kind = 'star', stepIdx = 0) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0];
    const notes =
      kind === 'complete'
        ? [
            { f: 523.25, t: 0, d: 0.24 },
            { f: 659.25, t: 0.14, d: 0.24 },
            { f: 783.99, t: 0.28, d: 0.28 },
            { f: 1046.5, t: 0.44, d: 0.45 },
          ]
        : kind === 'moon'
          ? [
              { f: 392.0, t: 0, d: 0.28 },
              { f: 493.88, t: 0.16, d: 0.32 },
            ]
          : [{ f: pentatonic[stepIdx % pentatonic.length], t: 0, d: 0.28 }];
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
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
