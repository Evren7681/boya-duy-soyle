// Paket 89 — Gökyüzü Kuş Evi & Orman Kuşları UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, customizable wooden birdhouse + 4 forest birds with gentle WebAudio chirps.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const BIRDHOUSE_SCENES_2 = [
  {
    id: 'pine_branch_sanctuary',
    titleTr: 'Çam Dalında Kuş Evi Atölyesi',
    titleEn: 'Pine Branch Birdhouse Sanctuary',
    subtitleTr: 'Kuş evini boya, yemliği doldur ve orman kuşlarını tüneğe davet et!',
  },
  {
    id: 'morning_bird_choir',
    titleTr: 'Sabah Ormanı Kuş Korosu',
    titleEn: 'Morning Forest Bird Choir',
    subtitleTr: 'Her kuşun kendine özgü neşeli bir cıvıltısı vardır.',
  },
];

export const BIRDHOUSE_ROOFS_4 = [
  { id: 'terracotta', nameTr: 'Sıcak Kiremit', nameEn: 'Warm Terracotta', fill: '#D97B59' },
  { id: 'sky_blue', nameTr: 'Gökyüzü Mavisi', nameEn: 'Sky Blue', fill: '#6FA6CE' },
  { id: 'sun_gold', nameTr: 'Güneş Sarısı', nameEn: 'Sun Gold', fill: '#E7BC5B' },
  { id: 'sage_green', nameTr: 'Çam Yeşili', nameEn: 'Pine Sage', fill: '#79AD83' },
];

export const BIRDHOUSE_DECORS_4 = [
  { id: 'star_crest', nameTr: 'Altın Yıldız', nameEn: 'Golden Star', fill: '#F2CA5E' },
  { id: 'flower_wreath', nameTr: 'Papatya Çelengi', nameEn: 'Daisy Wreath', fill: '#F7E7C8' },
  { id: 'heart_window', nameTr: 'Sevgi Kalbi', nameEn: 'Kind Heart', fill: '#E5857C' },
  { id: 'rainbow_perch', nameTr: 'Gökkuşağı Şeridi', nameEn: 'Rainbow Trim', fill: '#88B9D6' },
];

export const FOREST_BIRDS_4 = [
  {
    id: 'robin',
    nameTr: 'Kızılgerdan',
    nameEn: 'Friendly Robin',
    bodyFill: '#A67C5B',
    bellyFill: '#E27A53',
    factTr: 'Kızılgerdan sabahın ilk ışığında yumuşak flüt gibi öterek bahçeye merhaba der!',
    factEn: 'The friendly robin greets the morning garden with a soft flute-like song!',
    chirpNotes: [880, 1046.5, 987.77, 1174.66],
  },
  {
    id: 'blue_tit',
    nameTr: 'Mavi Baştankara',
    nameEn: 'Blue Tit',
    bodyFill: '#6BA4CE',
    bellyFill: '#F4D573',
    factTr: 'Mavi Baştankara minik dallarda akrobat gibi sallanıp tohumları çok sever!',
    factEn: 'The Blue Tit swings like a tiny acrobat on branches and loves garden seeds!',
    chirpNotes: [1174.66, 1318.51, 1567.98],
  },
  {
    id: 'goldfinch',
    nameTr: 'Saka Kuşu',
    nameEn: 'Goldfinch',
    bodyFill: '#C59A6B',
    bellyFill: '#F2C94C',
    factTr: 'Saka Kuşu sarı kanatlarıyla güneş gibi parlar ve çıngırak gibi şakır!',
    factEn: 'The Goldfinch shines with golden wings and sings like tiny garden bells!',
    chirpNotes: [987.77, 1174.66, 1318.51, 1046.5],
  },
  {
    id: 'little_owl',
    nameTr: 'Minik Baykuş',
    nameEn: 'Little Owl',
    bodyFill: '#9B7D63',
    bellyFill: '#EFE2CB',
    factTr: 'Minik Baykuş kocaman meraklı gözleriyle yıldızları izler ve usulca huu der!',
    factEn: 'The Little Owl watches the stars with curious eyes and hoots gently!',
    chirpNotes: [523.25, 440.0, 523.25],
  },
];

function drawBirdGlyph(birdId, cx, cy, scale = 1) {
  const b = FOREST_BIRDS_4.find((item) => item.id === birdId) || FOREST_BIRDS_4[0];
  if (b.id === 'little_owl') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="6" rx="28" ry="30" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="0" cy="14" rx="18" ry="18" fill="${b.bellyFill}" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-20,-18 L-10,-28 L-4,-18 Z" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M20,-18 L10,-28 L4,-18 Z" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="-10" cy="-4" r="9" fill="#FAF5EA" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="10" cy="-4" r="9" fill="#FAF5EA" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="-10" cy="-4" r="3.6" fill="${INK}"/>
      <circle cx="10" cy="-4" r="3.6" fill="${INK}"/>
      <polygon points="0,0 -5,8 5,8" fill="#E8A94B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-26,6 Q-34,14 -24,22" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8"/>
      <path d="M26,6 Q34,14 24,22" fill="${b.bodyFill}" stroke="${INK}" stroke-width="2.8"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <!-- Tail -->
    <polygon points="-24,8 -44,-2 -40,14 -22,16" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Body -->
    <ellipse cx="0" cy="8" rx="28" ry="22" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3.2"/>
    <!-- Warm Belly -->
    <path d="M-4,-6 C16,-6 28,6 22,22 C8,28 -10,24 -12,12 C-14,0 -10,-6 -4,-6 Z" fill="${b.bellyFill}"/>
    <!-- Head -->
    <circle cx="14" cy="-12" r="16" fill="${b.bodyFill}" stroke="${INK}" stroke-width="3.2"/>
    ${b.id === 'goldfinch' ? `<circle cx="22" cy="-12" r="7" fill="#E06D58"/>` : ''}
    <circle cx="19" cy="-14" r="3.2" fill="${INK}"/>
    <circle cx="20.2" cy="-15.2" r="1" fill="#FFFFFF"/>
    <polygon points="28,-13 40,-9 28,-4" fill="#E8A94B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Wing -->
    <path d="M-16,4 C-2,-4 10,4 6,16 C-6,20 -18,16 -16,4 Z" fill="${b.id === 'goldfinch' ? '#F2C94C' : b.bodyFill}" stroke="${INK}" stroke-width="2.8"/>
    <!-- Tiny Feet -->
    <line x1="-2" y1="28" x2="-4" y2="38" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="10" y1="28" x2="12" y2="38" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

export function renderForestBirdSvg(birdId) {
  const b = FOREST_BIRDS_4.find((item) => item.id === birdId) || FOREST_BIRDS_4[0];
  const fid = `p89_bird_${b.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${b.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#EAF3E8"/>
      ${drawBirdGlyph(b.id, 108, 114, 1.55)}
    </g>
  </svg>`;
}

export function renderBirdhouseDecorSvg(decorId) {
  const d = BIRDHOUSE_DECORS_4.find((item) => item.id === decorId) || BIRDHOUSE_DECORS_4[0];
  const fid = `p89_dec_${d.id}_paper`;
  let icon = '';
  if (d.id === 'star_crest') {
    icon = `<path d="M110,56 L124,90 L160,94 L132,118 L140,154 L110,136 L80,154 L88,118 L60,94 L96,90 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else if (d.id === 'flower_wreath') {
    icon = `<g>
      <circle cx="110" cy="72" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="144" cy="106" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="140" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="76" cy="106" r="18" fill="#FAF5EA" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="106" r="20" fill="#F2CA5E" stroke="${INK}" stroke-width="3.5"/>
    </g>`;
  } else if (d.id === 'heart_window') {
    icon = `<path d="M110,154 C64,124 54,84 80,68 C94,60 105,68 110,80 C115,68 126,60 140,68 C166,84 156,124 110,154 Z" fill="#E5857C" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else {
    icon = `<g fill="none" stroke-linecap="round">
      <path d="M56,142 A54,54 0 0,1 164,142" stroke="#E27A66" stroke-width="12"/>
      <path d="M68,142 A42,42 0 0,1 152,142" stroke="#F2CA5E" stroke-width="12"/>
      <path d="M80,142 A30,30 0 0,1 140,142" stroke="#79AD83" stroke-width="12"/>
      <path d="M92,142 A18,18 0 0,1 128,142" stroke="#6FA6CE" stroke-width="12"/>
    </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${d.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="68" fill="#F2E8D5"/>
      ${icon}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 interactive Birdhouse Sanctuary stage.
 * @param {{ roofColorId?: string, decorId?: string, feederFilled?: boolean, activeBirdId?: string | null, metBirds?: string[], sceneId?: string }} [opts]
 */
export function renderBirdhouseStageSvg(opts = {}) {
  const {
    roofColorId = 'terracotta',
    decorId = 'star_crest',
    feederFilled = true,
    activeBirdId = 'robin',
    metBirds = ['robin'],
    sceneId = 'pine_branch_sanctuary',
  } = opts;
  const fid = `p89_stage_${sceneId}_paper`;
  const roof = BIRDHOUSE_ROOFS_4.find((r) => r.id === roofColorId) || BIRDHOUSE_ROOFS_4[0];

  let decorOnHouse = '';
  if (decorId === 'star_crest') {
    decorOnHouse = `<path d="M480,164 L487,178 L502,180 L491,190 L494,205 L480,197 L466,205 L469,190 L458,180 L473,178 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else if (decorId === 'flower_wreath') {
    decorOnHouse = `<g>
      <circle cx="446" cy="252" r="10" fill="#FAF5EA" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="514" cy="252" r="10" fill="#FAF5EA" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="480" cy="218" r="10" fill="#FAF5EA" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="446" cy="252" r="4.5" fill="#F2CA5E"/>
      <circle cx="514" cy="252" r="4.5" fill="#F2CA5E"/>
      <circle cx="480" cy="218" r="4.5" fill="#F2CA5E"/>
    </g>`;
  } else if (decorId === 'heart_window') {
    decorOnHouse = `<path d="M480,204 C466,194 462,180 471,175 C476,172 479,176 480,180 C481,176 484,172 489,175 C498,180 494,194 480,204 Z" fill="#E5857C" stroke="${INK}" stroke-width="2.4"/>`;
  } else {
    decorOnHouse = `<g>
      <rect x="404" y="346" width="152" height="8" rx="4" fill="#E27A66"/>
      <rect x="404" y="354" width="152" height="8" rx="4" fill="#F2CA5E"/>
      <rect x="404" y="362" width="152" height="8" rx="4" fill="#79AD83"/>
    </g>`;
  }

  const branchVisitors = (metBirds || [])
    .filter((id) => id !== activeBirdId)
    .slice(0, 3)
    .map((id, idx) => {
      const positions = [
        [204, 186],
        [756, 178],
        [824, 248],
      ];
      const [bx, by] = positions[idx] || [204, 186];
      return drawBirdGlyph(id, bx, by, 0.85);
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Gökyüzü Kuş Evi Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p89_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DDF0F8"/>
        <stop offset="65%" stop-color="#F4F9F0"/>
        <stop offset="100%" stop-color="#E7F1DC"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p89_sky)"/>
      <!-- Soft Morning Clouds & Sun -->
      <circle cx="132" cy="96" r="46" fill="#F9DE8A" stroke="${INK}" stroke-width="3.2"/>
      <g fill="#FFFFFF" stroke="${INK}" stroke-width="2.6" opacity="0.92">
        <path d="M640,98 C640,78 668,74 680,86 C692,68 726,72 732,90 C752,92 756,118 734,120 L646,120 C630,120 628,100 640,98 Z"/>
        <path d="M268,78 C268,62 290,58 300,68 C312,54 338,58 342,74 C358,76 360,96 342,98 L272,98 C258,98 258,80 268,78 Z"/>
      </g>

      <!-- Distant Soft Forest Pines -->
      <path d="M0,432 Q220,374 470,414 T960,398 L960,540 L0,540 Z" fill="#BCD6AC" stroke="${INK}" stroke-width="3.2"/>
      <polygon points="84,424 134,296 184,424" fill="#8BB284" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="790,418 848,284 906,418" fill="#8BB284" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>

      <!-- Sturdy Pine Branch Across Upper Stage -->
      <path d="M-10,126 C180,152 380,136 590,128 C740,122 860,152 970,132" fill="none" stroke="#8C623F" stroke-width="26" stroke-linecap="round"/>
      <path d="M-10,126 C180,152 380,136 590,128 C740,122 860,152 970,132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <!-- Pine Needles -->
      <g fill="#73A378" stroke="${INK}" stroke-width="2.6">
        <ellipse cx="96" cy="116" rx="34" ry="14" transform="rotate(-14 96 116)"/>
        <ellipse cx="294" cy="136" rx="36" ry="14" transform="rotate(10 294 136)"/>
        <ellipse cx="670" cy="118" rx="38" ry="14" transform="rotate(-10 670 118)"/>
        <ellipse cx="860" cy="128" rx="34" ry="14" transform="rotate(14 860 128)"/>
      </g>

      <!-- Rope Holding Birdhouse -->
      <line x1="480" y1="126" x2="480" y2="176" stroke="#C59A5B" stroke-width="7" stroke-linecap="round"/>
      <line x1="480" y1="126" x2="480" y2="176" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Cozy Wooden Birdhouse -->
      <g>
        <polygon points="402,226 480,156 558,226 558,382 402,382" fill="#EED7B4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Roof -->
        <path d="M366,232 L480,138 L594,232 L572,248 L480,172 L388,248 Z" fill="${roof.fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Doorway Circle -->
        <circle cx="480" cy="264" r="32" fill="#4C3B31" stroke="${INK}" stroke-width="4"/>
        <circle cx="480" cy="264" r="24" fill="#3B2D25"/>
        <!-- Decorative Crest -->
        ${decorOnHouse}
        <!-- Wooden Perch Stick -->
        <rect x="444" y="306" width="72" height="12" rx="6" fill="#B57E4E" stroke="${INK}" stroke-width="3"/>
        <!-- Seed & Water Tray at Base -->
        <rect x="378" y="378" width="204" height="22" rx="10" fill="#C48F5C" stroke="${INK}" stroke-width="3.6"/>
        ${feederFilled ? `<g>
          <path d="M398,378 Q432,354 468,378 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="420" cy="368" r="3" fill="#8C623F"/>
          <circle cx="436" cy="364" r="3" fill="#8C623F"/>
          <circle cx="448" cy="371" r="3" fill="#8C623F"/>
          <ellipse cx="526" cy="375" rx="30" ry="8" fill="#8CC5E3" stroke="${INK}" stroke-width="2.6"/>
        </g>` : ''}
      </g>

      <!-- Active Perched Forest Bird -->
      ${activeBirdId ? drawBirdGlyph(activeBirdId, 536, 286, 1.15) : ''}

      <!-- Gentle Music Notes When Bird Sings -->
      ${activeBirdId ? `<g fill="#E27A53" stroke="${INK}" stroke-width="2">
        <circle cx="604" cy="232" r="6"/>
        <line x1="610" y1="232" x2="610" y2="206" stroke="${INK}" stroke-width="2.8"/>
        <path d="M610,206 Q622,202 624,212" fill="none" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="640" cy="196" r="5"/>
        <line x1="645" y1="196" x2="645" y2="174" stroke="${INK}" stroke-width="2.6"/>
      </g>` : ''}

      <!-- Other Met Forest Birds on Branches -->
      ${branchVisitors}

      <!-- Wooden Post Below Sanctuary -->
      <rect x="466" y="400" width="28" height="140" fill="#A6764C" stroke="${INK}" stroke-width="3.6"/>
    </g>
  </svg>`;
}

export function renderBirdhouseSceneSvg(sceneId) {
  if (sceneId === 'morning_bird_choir') {
    return renderBirdhouseStageSvg({
      sceneId: 'morning_bird_choir',
      roofColorId: 'sky_blue',
      decorId: 'flower_wreath',
      feederFilled: true,
      activeBirdId: 'goldfinch',
      metBirds: ['robin', 'blue_tit', 'goldfinch', 'little_owl'],
    });
  }
  return renderBirdhouseStageSvg({
    sceneId: 'pine_branch_sanctuary',
    roofColorId: 'terracotta',
    decorId: 'star_crest',
    feederFilled: true,
    activeBirdId: 'robin',
    metBirds: ['robin', 'blue_tit'],
  });
}

export function playBirdChirpCue(birdId = 'robin', soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bird = FOREST_BIRDS_4.find((b) => b.id === birdId) || FOREST_BIRDS_4[0];
    const isOwl = bird.id === 'little_owl';
    bird.chirpNotes.forEach((freq, i) => {
      const t = ctx.currentTime + i * (isOwl ? 0.18 : 0.09);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      if (!isOwl) {
        osc.frequency.exponentialRampToValueAtTime(freq * 1.12, t + 0.07);
      }
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (isOwl ? 0.22 : 0.1));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + (isOwl ? 0.24 : 0.12));
    });
  } catch {
    // Ignore audio errors
  }
}

export function playSeedPourCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 587.33, 659.25, 783.99].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.05;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    });
  } catch {
    // Ignore audio errors
  }
}

export function speakBirdFact(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function exportAllPack89Svgs() {
  const out = {};
  for (const sc of BIRDHOUSE_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderBirdhouseSceneSvg(sc.id);
  }
  for (const b of FOREST_BIRDS_4) {
    out[`bird-${b.id}.svg`] = renderForestBirdSvg(b.id);
  }
  for (const d of BIRDHOUSE_DECORS_4) {
    out[`decor-${d.id}.svg`] = renderBirdhouseDecorSvg(d.id);
  }
  return out;
}
