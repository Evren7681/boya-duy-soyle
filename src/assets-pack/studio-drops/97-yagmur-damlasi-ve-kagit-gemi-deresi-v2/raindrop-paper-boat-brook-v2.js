// Paket 97 — Yağmur Damlası & Kâğıt Gemi Deresi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 pastel paper boats, 4 umbrella raindrop notes, 3 brook stops & WebAudio marimba rain melody.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const BROOK_SCENES_2 = [
  {
    id: 'lily_pad_brook',
    titleTr: 'Nilüferli Kâğıt Gemi Deresi',
    titleEn: 'Lily Pad Paper Boat Brook',
    subtitleTr: 'Kâğıt gemini seç, şemsiye damlalarıyla melodi çal ve derede yüzdür!',
  },
  {
    id: 'rainbow_puddle_bridge',
    titleTr: 'Yağmur Sonrası Gökkuşağı Köprüsü',
    titleEn: 'After-Rain Rainbow Stone Bridge',
    subtitleTr: 'Sakin yağmur damlaları nilüfer yapraklarında tatlı tınılar çıkarıyor.',
  },
];

export const PAPER_BOATS_4 = [
  {
    id: 'sun_yellow',
    nameTr: 'Sarı Güneş Gemisi',
    nameEn: 'Sun Yellow Boat',
    fill: '#F2CA5E',
    sail: '#FFF8DF',
    lineTr: 'Sarı kâğıt gemi nilüferlerin arasından gülümseyerek süzülüyor!',
    lineEn: 'The yellow paper boat glides happily past the lily pads!',
  },
  {
    id: 'coral_red',
    nameTr: 'Mercan Kırmızı Gemi',
    nameEn: 'Coral Red Boat',
    fill: '#E07A5F',
    sail: '#FDECE5',
    lineTr: 'Mercan kâğıt gemi minik kurbağaya el sallayıp köprüden geçiyor!',
    lineEn: 'The coral paper boat waves to the little frog under the bridge!',
  },
  {
    id: 'sky_blue',
    nameTr: 'Gökyüzü Mavisi Gemi',
    nameEn: 'Sky Blue Boat',
    fill: '#6FA6CE',
    sail: '#EBF5FC',
    lineTr: 'Mavi kâğıt gemi yağmur damlalarının ritmiyle derede dans ediyor!',
    lineEn: 'The sky blue boat dances on the brook to the raindrop rhythm!',
  },
  {
    id: 'mint_green',
    nameTr: 'Nane Yeşili Gemi',
    nameEn: 'Mint Green Boat',
    fill: '#79AD83',
    sail: '#EDF7EE',
    lineTr: 'Nane yeşili gemi gökkuşağı göletine huzurla ulaştı!',
    lineEn: 'The mint green boat arrived peacefully at the rainbow pond!',
  },
];

export const RAIN_UMBRELLAS_4 = [
  { id: 'umb_do', nameTr: 'Do · Sarı Şemsiye', nameEn: 'Do · Yellow Umbrella', color: '#F2CA5E', freq: 523.25 },
  { id: 'umb_re', nameTr: 'Re · Mercan Şemsiye', nameEn: 'Re · Coral Umbrella', color: '#E07A5F', freq: 587.33 },
  { id: 'umb_mi', nameTr: 'Mi · Nane Şemsiye', nameEn: 'Mi · Mint Umbrella', color: '#79AD83', freq: 659.25 },
  { id: 'umb_sol', nameTr: 'Sol · Mavi Şemsiye', nameEn: 'Sol · Blue Umbrella', color: '#6FA6CE', freq: 783.99 },
];

export const BROOK_STOPS_3 = [
  { level: 1, nameTr: 'Nilüfer İskelesi', nameEn: 'Lily Pad Pier', bx: 280, by: 545 },
  { level: 2, nameTr: 'Taş Köprü', nameEn: 'Stone Bridge', bx: 645, by: 515 },
  { level: 3, nameTr: 'Gökkuşağı Göleti', nameEn: 'Rainbow Pond', bx: 995, by: 535 },
];

function drawPaperBoatGlyph(boatId, cx, cy, scale = 1) {
  const b = PAPER_BOATS_4.find((x) => x.id === boatId) || PAPER_BOATS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="0,-54 -28,6 28,6" fill="${b.sail}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <polygon points="-64,6 64,6 42,38 -42,38" fill="${b.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <line x1="0" y1="-54" x2="0" y2="38" stroke="${INK}" stroke-width="2.6"/>
    <path d="M-54,46 Q-26,38 0,46 T54,46" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function drawUmbrellaGlyph(umbId, cx, cy, scale = 1) {
  const u = RAIN_UMBRELLAS_4.find((x) => x.id === umbId) || RAIN_UMBRELLAS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M0,-8 L0,46 Q0,58 -12,58" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-54,0 A54,46 0 0,1 54,0 Q36,-10 18,0 Q0,-10 -18,0 Q-36,-10 -54,0 Z" fill="${u.color}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <circle cx="0" cy="-48" r="5" fill="${INK}"/>
  </g>`;
}

/**
 * @param {{ boatId?: string, stopLevel?: number, activeUmbrellaIdx?: number, rainRipple?: boolean }} [opts]
 */
export function renderPaperBoatStageSvg(opts = {}) {
  const boat = PAPER_BOATS_4.find((b) => b.id === opts.boatId) || PAPER_BOATS_4[0];
  const stopLevel = Math.max(1, Math.min(3, typeof opts.stopLevel === 'number' ? opts.stopLevel : 1));
  const stop = BROOK_STOPS_3[stopLevel - 1] || BROOK_STOPS_3[0];
  const activeUmb = typeof opts.activeUmbrellaIdx === 'number' ? opts.activeUmbrellaIdx : 0;
  const ripple = Boolean(opts.rainRipple);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yağmur Damlası ve Kâğıt Gemi Deresi Sahnesi">
    <defs>
      ${paperFilterDef('p97_stage_paper')}
      <linearGradient id="p97_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CBE3F2"/>
        <stop offset="70%" stop-color="#EDF6FB"/>
        <stop offset="100%" stop-color="#FAF4E6"/>
      </linearGradient>
    </defs>
    <g filter="url(#p97_stage_paper)">
      <rect width="1280" height="720" fill="url(#p97_sky)"/>

      <!-- Soft After-Rain Rainbow -->
      <g fill="none" stroke-linecap="round" opacity="${stopLevel === 3 ? 0.92 : 0.62}">
        <path d="M680,420 A290,290 0 0,1 1260,420" stroke="#E07A5F" stroke-width="14"/>
        <path d="M694,420 A276,276 0 0,1 1246,420" stroke="#F2CA5E" stroke-width="14"/>
        <path d="M708,420 A262,262 0 0,1 1232,420" stroke="#79AD83" stroke-width="14"/>
        <path d="M722,420 A248,248 0 0,1 1218,420" stroke="#6FA6CE" stroke-width="14"/>
      </g>

      <!-- Smiling Rain Cloud & Soft Drops -->
      <g transform="translate(215,112)">
        <path d="M-85,18 C-85,-14 -45,-30 -16,-10 C4,-42 62,-36 68,-2 C98,2 102,42 68,46 L-68,46 C-98,46 -100,24 -85,18 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="-18" cy="12" r="3.4" fill="${INK}"/>
        <circle cx="18" cy="12" r="3.4" fill="${INK}"/>
        <path d="M-8,22 Q0,30 8,22" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <g fill="#7BB6D9" stroke="${INK}" stroke-width="2">
          <path d="M-44,68 C-44,68 -52,84 -44,90 C-36,84 -44,68 -44,68 Z"/>
          <path d="M0,74 C0,74 -8,90 0,96 C8,90 0,74 0,74 Z"/>
          <path d="M44,66 C44,66 36,82 44,88 C52,82 44,66 44,66 Z"/>
        </g>
      </g>

      <!-- Four Musical Umbrellas Along the Bank -->
      ${RAIN_UMBRELLAS_4.map((u, idx) => {
        const ux = 455 + idx * 145;
        const uy = 265 + (idx % 2 === 0 ? 0 : 12);
        const sc = idx === activeUmb ? 0.88 : 0.72;
        return drawUmbrellaGlyph(u.id, ux, uy, sc);
      }).join('')}

      <!-- Meadow Banks -->
      <path d="M0,410 Q380,350 760,405 T1280,385 L1280,720 L0,720 Z" fill="#95C18A" stroke="${INK}" stroke-width="3.8"/>

      <!-- Stone Bridge in Middle -->
      <g transform="translate(645,425)">
        <path d="M-110,45 Q0,-35 110,45 L110,82 Q0,18 -110,82 Z" fill="#D5C1A8" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      </g>

      <!-- Clear Winding Brook -->
      <path d="M0,490 Q360,445 720,485 T1280,468 L1280,650 Q880,685 450,645 T0,665 Z" fill="#82BDD9" stroke="${INK}" stroke-width="3.6"/>
      <path d="M80,565 Q240,545 410,565" fill="none" stroke="#E7F5FC" stroke-width="4" stroke-linecap="round" opacity="${ripple ? 0.95 : 0.65}"/>
      <path d="M740,575 Q920,555 1120,575" fill="none" stroke="#E7F5FC" stroke-width="4" stroke-linecap="round" opacity="${ripple ? 0.95 : 0.65}"/>

      <!-- Lily Pads & Friendly Frog -->
      <ellipse cx="190" cy="605" rx="46" ry="20" fill="#6FA374" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="1115" cy="595" rx="48" ry="21" fill="#6FA374" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(190,582)">
        <ellipse cx="0" cy="10" rx="24" ry="18" fill="#85BC76" stroke="${INK}" stroke-width="3"/>
        <circle cx="-10" cy="-6" r="8" fill="#85BC76" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="10" cy="-6" r="8" fill="#85BC76" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="-10" cy="-6" r="3" fill="${INK}"/>
        <circle cx="10" cy="-6" r="3" fill="${INK}"/>
        <path d="M-8,10 Q0,17 8,10" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      </g>

      <!-- Active Paper Boat -->
      ${drawPaperBoatGlyph(boat.id, stop.bx, stop.by, 1.15)}

      <!-- Stop Plaque -->
      <g transform="translate(960,36)">
        <rect x="0" y="0" width="286" height="84" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.2"/>
        <text x="143" y="36" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${stop.nameTr}</text>
        <text x="143" y="64" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${boat.nameTr} · Durak ${stopLevel}/3</text>
      </g>
    </g>
  </svg>`;
}

export function renderBrookSceneSvg(sceneId) {
  if (sceneId === 'rainbow_puddle_bridge') {
    return renderPaperBoatStageSvg({
      boatId: 'sky_blue',
      stopLevel: 3,
      activeUmbrellaIdx: 3,
      rainRipple: true,
    });
  }
  return renderPaperBoatStageSvg({
    boatId: 'sun_yellow',
    stopLevel: 1,
    activeUmbrellaIdx: 0,
    rainRipple: false,
  });
}

export function renderPaperBoatCardSvg(boatId) {
  const b = PAPER_BOATS_4.find((x) => x.id === boatId) || PAPER_BOATS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${b.nameTr}">
    <defs>${paperFilterDef(`p97_b_${b.id}_paper`)}</defs>
    <g filter="url(#p97_b_${b.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#E6F4FA" stroke="${INK}" stroke-width="3.6"/>
      ${drawPaperBoatGlyph(b.id, 110, 112, 1.18)}
    </g>
  </svg>`;
}

export function renderRainUmbrellaSvg(umbId) {
  const u = RAIN_UMBRELLAS_4.find((x) => x.id === umbId) || RAIN_UMBRELLAS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${u.nameTr}">
    <defs>${paperFilterDef(`p97_u_${u.id}_paper`)}</defs>
    <g filter="url(#p97_u_${u.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      ${drawUmbrellaGlyph(u.id, 110, 108, 1.25)}
    </g>
  </svg>`;
}

export function playRainMarimbaCue(noteIndex = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const u = RAIN_UMBRELLAS_4[noteIndex % RAIN_UMBRELLAS_4.length];
    [u.freq, u.freq * 1.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.12;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // WebAudio unavailable
  }
}

export function speakBrookBoatLine(boatId, stopLevel = 1, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const b = PAPER_BOATS_4.find((x) => x.id === boatId) || PAPER_BOATS_4[0];
  const st = BROOK_STOPS_3[Math.max(0, Math.min(2, stopLevel - 1))];
  const text = lang === 'en' ? `${st.nameEn}! ${b.lineEn}` : `${st.nameTr}! ${b.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.92;
    utter.pitch = 1.08;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllPaperBoatSvgs() {
  const items = [];
  for (const s of BROOK_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderBrookSceneSvg(s.id),
    });
  }
  for (const b of PAPER_BOATS_4) {
    items.push({
      filename: `boat_${b.id}.svg`,
      category: 'paper_boat',
      label: b.nameTr,
      svg: renderPaperBoatCardSvg(b.id),
    });
  }
  for (const u of RAIN_UMBRELLAS_4) {
    items.push({
      filename: `umbrella_${u.id}.svg`,
      category: 'umbrella',
      label: u.nameTr,
      svg: renderRainUmbrellaSvg(u.id),
    });
  }
  return items;
}
