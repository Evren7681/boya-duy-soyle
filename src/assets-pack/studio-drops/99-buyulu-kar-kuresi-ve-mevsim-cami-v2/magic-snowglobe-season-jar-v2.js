// Paket 99 — Büyülü Kar Küresi & Mevsim Camı UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 miniature globe worlds, 4 swirling particle styles & downloadable 1200x800 Snowglobe Poster (.svg).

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

export const SNOWGLOBE_SCENES_2 = [
  {
    id: 'cozy_globe_shelf',
    titleTr: 'Sıcak Ahşap Kar Küresi Rafı',
    titleEn: 'Cozy Wooden Snowglobe Shelf',
    subtitleTr: 'Minyatür dünyanı seç, cam küreyi çalkala ve hatıra posterini indir!',
  },
  {
    id: 'starlit_glass_window',
    titleTr: 'Yıldızlı Pencere Cam Küresi',
    titleEn: 'Starlit Window Glass Snowglobe',
    subtitleTr: 'Sakin süzülen parıltılarla kendi küçük masal dünyanı izle.',
  },
];

export const GLOBE_WORLDS_4 = [
  {
    id: 'pine_cabin',
    nameTr: 'Çam Ormanı Kulübesi',
    nameEn: 'Pine Forest Cabin',
    sky: '#CBE0F2',
    ground: '#F5F7FA',
    lineTr: 'Çam ormanındaki sıcacık kulübenin bacasından huzur yükseliyor!',
    lineEn: 'Warm cozy light glows inside the little pine forest cabin!',
  },
  {
    id: 'rainbow_mill',
    nameTr: 'Gökkuşağı Değirmeni',
    nameEn: 'Rainbow Windmill Hill',
    sky: '#DDF1FB',
    ground: '#97C48B',
    lineTr: 'Cam kürenin içindeki değirmen gökkuşağı altında usulca dönüyor!',
    lineEn: 'The little windmill turns softly beneath a pastel rainbow inside the globe!',
  },
  {
    id: 'moon_hill',
    nameTr: 'Uyuyan Ay Tepesi',
    nameEn: 'Sleeping Moon Hill',
    sky: '#4D6188',
    ground: '#708A7A',
    lineTr: 'Altın hilal cam kürenin tepesinde yıldızlara ninni söylüyor!',
    lineEn: 'The golden crescent moon hums a gentle lullaby to the stars!',
  },
  {
    id: 'spring_bridge',
    nameTr: 'Çiçekli Bahar Köprüsü',
    nameEn: 'Blossom Spring Bridge',
    sky: '#FCEBD8',
    ground: '#8CC084',
    lineTr: 'Pembe bahar çiçekleri minik köprünün üstünden dereye süzülüyor!',
    lineEn: 'Soft pink blossoms drift gently over the little spring bridge!',
  },
];

export const GLOBE_PARTICLES_4 = [
  { id: 'snowflakes', nameTr: 'Kar Taneleri', nameEn: 'Snowflakes', color: '#FFFFFF' },
  { id: 'petals', nameTr: 'Bahar Yaprakları', nameEn: 'Spring Petals', color: '#F5B5BF' },
  { id: 'gold_stars', nameTr: 'Altın Yıldızlar', nameEn: 'Golden Stars', color: '#F8D86A' },
  { id: 'daisy_sparkle', nameTr: 'Papatya Tozları', nameEn: 'Daisy Sparkles', color: '#FFF5C4' },
];

function drawMiniatureWorld(worldId, cx, cy, scale = 1) {
  if (worldId === 'rainbow_mill') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-120,40 A120,120 0 0,1 120,40" fill="none" stroke="#E07A5F" stroke-width="10"/>
      <path d="M-110,40 A110,110 0 0,1 110,40" fill="none" stroke="#F2CA5E" stroke-width="10"/>
      <path d="M-100,40 A100,100 0 0,1 100,40" fill="none" stroke="#79AD83" stroke-width="10"/>
      <polygon points="-32,58 -20,-42 20,-42 32,58" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <polygon points="-30,-40 0,-74 30,-40" fill="#D96B52" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="-58" y1="-22" x2="58" y2="-22" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="0" y1="-80" x2="0" y2="36" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="0" cy="-22" r="9" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
    </g>`;
  }
  if (worldId === 'moon_hill') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M44,-95 A34,34 0 1,0 72,-40 A26,26 0 1,1 44,-95 Z" fill="#FBE18C" stroke="${INK}" stroke-width="3"/>
      <polygon points="-78,56 -44,-24 -10,56" fill="#4E7567" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="18,56 54,-16 90,56" fill="#466B5E" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <rect x="-26" y="10" width="52" height="46" rx="8" fill="#F5E5CE" stroke="${INK}" stroke-width="3.4"/>
      <polygon points="-36,12 0,-22 36,12" fill="#D96B52" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <rect x="-10" y="24" width="20" height="20" rx="5" fill="#F8D86A" stroke="${INK}" stroke-width="2.6"/>
    </g>`;
  }
  if (worldId === 'spring_bridge') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="-68" cy="-22" r="36" fill="#F4B4B8" stroke="${INK}" stroke-width="3.4"/>
      <rect x="-74" y="12" width="12" height="46" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
      <circle cx="72" cy="-16" r="32" fill="#F4B4B8" stroke="${INK}" stroke-width="3.4"/>
      <rect x="66" y="14" width="12" height="44" fill="#9E6A45" stroke="${INK}" stroke-width="3"/>
      <path d="M-64,58 Q0,8 64,58" fill="none" stroke="#C98A5B" stroke-width="18" stroke-linecap="round"/>
      <path d="M-64,58 Q0,8 64,58" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="-86,58 -52,-32 -18,58" fill="#639671" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="36,58 68,-22 100,58" fill="#639671" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="-42" y="-6" width="84" height="64" rx="8" fill="#C98A5B" stroke="${INK}" stroke-width="3.8"/>
    <polygon points="-56,-4 0,-52 56,-4" fill="#D96B52" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <rect x="-14" y="14" width="28" height="26" rx="6" fill="#FCE283" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawSwirlParticles(particleId, cx, cy, radius, seedOffset = 0) {
  const p = GLOBE_PARTICLES_4.find((x) => x.id === particleId) || GLOBE_PARTICLES_4[0];
  const coords = [
    [-0.58, -0.42],
    [-0.22, -0.66],
    [0.28, -0.58],
    [0.62, -0.25],
    [-0.48, 0.05],
    [0.05, -0.24],
    [0.46, 0.12],
    [-0.18, 0.24],
    [0.24, -0.05],
    [-0.68, -0.14],
    [0.54, -0.48],
    [0.0, -0.78],
  ];
  return coords
    .map(([rx, ry], idx) => {
      const shiftX = ((idx + seedOffset) % 3 - 1) * 10;
      const shiftY = ((idx * 2 + seedOffset) % 3 - 1) * 8;
      const px = cx + rx * radius + shiftX;
      const py = cy + ry * radius + shiftY;
      const r = idx % 2 === 0 ? 7 : 5;
      return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="${p.color}" stroke="${INK}" stroke-width="1.4" opacity="0.92"/>`;
    })
    .join('');
}

/**
 * @param {{ worldId?: string, particleId?: string, shakeTick?: number, shakenCount?: number }} [opts]
 */
export function renderSnowglobeStageSvg(opts = {}) {
  const world = GLOBE_WORLDS_4.find((w) => w.id === opts.worldId) || GLOBE_WORLDS_4[0];
  const particle = GLOBE_PARTICLES_4.find((p) => p.id === opts.particleId) || GLOBE_PARTICLES_4[0];
  const shakeTick = typeof opts.shakeTick === 'number' ? opts.shakeTick : 0;
  const shakenCount = typeof opts.shakenCount === 'number' ? opts.shakenCount : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Büyülü Kar Küresi Sahnesi">
    <defs>
      ${paperFilterDef('p99_stage_paper')}
      <clipPath id="p99_globe_clip">
        <circle cx="640" cy="315" r="228"/>
      </clipPath>
    </defs>
    <g filter="url(#p99_stage_paper)">
      <rect width="1280" height="720" fill="#F6EFE3"/>
      <rect x="0" y="575" width="1280" height="145" fill="#D9BC96" stroke="${INK}" stroke-width="3.8"/>

      <!-- Soft Halo Behind Globe -->
      <circle cx="640" cy="315" r="268" fill="#FFFDF8" opacity="0.55"/>

      <!-- Inside Glass Globe -->
      <g clip-path="url(#p99_globe_clip)">
        <rect x="400" y="75" width="480" height="480" fill="${world.sky}"/>
        <ellipse cx="640" cy="485" rx="240" ry="74" fill="${world.ground}" stroke="${INK}" stroke-width="3.4"/>
        ${drawMiniatureWorld(world.id, 640, 380, 1.05)}
        ${drawSwirlParticles(particle.id, 640, 310, 185, shakeTick)}
      </g>

      <!-- Glass Rim & Specular Highlight -->
      <circle cx="640" cy="315" r="228" fill="none" stroke="${INK}" stroke-width="4.6"/>
      <path d="M475,215 A190,190 0 0,1 575,125" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.65"/>

      <!-- Carved Wooden Base -->
      <path d="M470,515 L810,515 L842,605 L438,605 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
      <rect x="545" y="538" width="190" height="46" rx="12" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
      <text x="640" y="568" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${world.nameTr}</text>

      <!-- Side Info Plaque -->
      <g transform="translate(46,46)">
        <rect x="0" y="0" width="320" height="86" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${world.nameTr}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${particle.nameTr} · Çalkalama ${shakenCount}</text>
      </g>
    </g>
  </svg>`;
}

export function renderSnowglobeSceneSvg(sceneId) {
  if (sceneId === 'starlit_glass_window') {
    return renderSnowglobeStageSvg({
      worldId: 'moon_hill',
      particleId: 'gold_stars',
      shakeTick: 2,
      shakenCount: 3,
    });
  }
  return renderSnowglobeStageSvg({
    worldId: 'pine_cabin',
    particleId: 'snowflakes',
    shakeTick: 1,
    shakenCount: 1,
  });
}

export function renderGlobeWorldCardSvg(worldId) {
  const w = GLOBE_WORLDS_4.find((x) => x.id === worldId) || GLOBE_WORLDS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${w.nameTr}">
    <defs>
      ${paperFilterDef(`p99_w_${w.id}_paper`)}
      <clipPath id="p99_wc_${w.id}"><circle cx="110" cy="102" r="76"/></clipPath>
    </defs>
    <g filter="url(#p99_w_${w.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <g clip-path="url(#p99_wc_${w.id})">
        <rect x="30" y="22" width="160" height="160" fill="${w.sky}"/>
        <ellipse cx="110" cy="158" rx="84" ry="26" fill="${w.ground}" stroke="${INK}" stroke-width="2.4"/>
        ${drawMiniatureWorld(w.id, 110, 122, 0.42)}
      </g>
      <circle cx="110" cy="102" r="76" fill="none" stroke="${INK}" stroke-width="3.4"/>
      <path d="M58,166 L162,166 L172,194 L48,194 Z" fill="#9E6A45" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

export function renderGlobeParticleCardSvg(particleId) {
  const p = GLOBE_PARTICLES_4.find((x) => x.id === particleId) || GLOBE_PARTICLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${p.nameTr}">
    <defs>${paperFilterDef(`p99_p_${p.id}_paper`)}</defs>
    <g filter="url(#p99_p_${p.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#4D6188" stroke="${INK}" stroke-width="3.6"/>
      ${drawSwirlParticles(p.id, 110, 110, 74, 1)}
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, worldId?: string, particleId?: string, shakenCount?: number }} [opts]
 */
export function buildSnowglobePosterSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const world = GLOBE_WORLDS_4.find((w) => w.id === opts.worldId) || GLOBE_WORLDS_4[0];
  const particle = GLOBE_PARTICLES_4.find((p) => p.id === opts.particleId) || GLOBE_PARTICLES_4[0];
  const shakenCount = typeof opts.shakenCount === 'number' ? opts.shakenCount : 1;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Kar Küresi Hatıra Posteri">
    <defs>
      ${paperFilterDef('p99_poster_paper')}
      <clipPath id="p99_poster_globe"><circle cx="340" cy="370" r="220"/></clipPath>
    </defs>
    <g filter="url(#p99_poster_paper)">
      <rect width="1200" height="800" fill="#FAF5EA"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="#F2E9DA" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="692" rx="24" fill="none" stroke="#C8B49B" stroke-width="2.6" stroke-dasharray="10 8"/>

      <!-- Left Snowglobe Art -->
      <g clip-path="url(#p99_poster_globe)">
        <rect x="110" y="140" width="460" height="460" fill="${world.sky}"/>
        <ellipse cx="340" cy="535" rx="235" ry="70" fill="${world.ground}" stroke="${INK}" stroke-width="3.2"/>
        ${drawMiniatureWorld(world.id, 340, 430, 1.02)}
        ${drawSwirlParticles(particle.id, 340, 360, 180, 2)}
      </g>
      <circle cx="340" cy="370" r="220" fill="none" stroke="${INK}" stroke-width="4.6"/>
      <path d="M180,565 L500,565 L530,655 L150,655 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
      <rect x="245" y="588" width="190" height="44" rx="12" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
      <text x="340" y="617" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${escapeXml(world.nameTr)}</text>

      <!-- Right Poster Plaque -->
      <g transform="translate(610,130)">
        <rect x="0" y="0" width="490" height="525" rx="28" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
        <text x="245" y="72" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="#8A745E">BOYA · DUY · SÖYLE · PAKET 99</text>
        <text x="245" y="140" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="44" font-weight="700" fill="${INK}">${childName}</text>
        <text x="245" y="190" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="26" font-weight="700" fill="#5B7EA6">Büyülü Kar Küresi Hatırası</text>
        <rect x="42" y="232" width="406" height="142" rx="20" fill="#F6EFE2" stroke="#E0D2BD" stroke-width="2.6"/>
        <text x="245" y="278" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">Minyatür Dünya: ${escapeXml(world.nameTr)}</text>
        <text x="245" y="316" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="20" font-weight="700" fill="#5D4D42">Parıltı: ${escapeXml(particle.nameTr)}</text>
        <text x="245" y="352" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="17" font-weight="700" fill="#7A6A5F">Toplam Çalkalama: ${shakenCount} Tur</text>
        <text x="245" y="450" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="#C97A57">99 Paket · 1.201 SVG · 49 Canlı Oda</text>
      </g>
    </g>
  </svg>`;
}

export function playCrystalGlobeCue(worldIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const bases = [523.25, 587.33, 493.88, 659.25];
    const b = bases[worldIdx % bases.length];
    [b, b * 1.25, b * 1.5, b * 2].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.1;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  } catch {
    // WebAudio unavailable
  }
}

export function speakSnowglobeLine(worldId, particleId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const w = GLOBE_WORLDS_4.find((x) => x.id === worldId) || GLOBE_WORLDS_4[0];
  const p = GLOBE_PARTICLES_4.find((x) => x.id === particleId) || GLOBE_PARTICLES_4[0];
  const text = lang === 'en' ? `${p.nameEn}! ${w.lineEn}` : `${p.nameTr}! ${w.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.9;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllSnowglobeSvgs() {
  const items = [];
  for (const s of SNOWGLOBE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderSnowglobeSceneSvg(s.id),
    });
  }
  for (const w of GLOBE_WORLDS_4) {
    items.push({
      filename: `world_${w.id}.svg`,
      category: 'globe_world',
      label: w.nameTr,
      svg: renderGlobeWorldCardSvg(w.id),
    });
  }
  for (const p of GLOBE_PARTICLES_4) {
    items.push({
      filename: `particle_${p.id}.svg`,
      category: 'globe_particle',
      label: p.nameTr,
      svg: renderGlobeParticleCardSvg(p.id),
    });
  }
  return items;
}
