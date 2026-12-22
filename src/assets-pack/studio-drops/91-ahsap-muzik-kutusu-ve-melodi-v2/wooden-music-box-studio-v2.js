// Paket 91 — Ahşap Müzik Kutusu & Kurmalı Melodi Atölyesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 spinning figurines, 4 wooden box finishes & 4-step pentatonic WebAudio lullaby cylinder.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const MUSICBOX_SCENES_2 = [
  {
    id: 'cozy_musicbox_bench',
    titleTr: 'Sıcak Ahşap Müzik Kutusu Tezgâhı',
    titleEn: 'Cozy Wooden Music Box Bench',
    subtitleTr: 'Figürünü seç, notaları diz ve altın anahtarı kurup ninniyi dinle!',
  },
  {
    id: 'starlight_lullaby_shelf',
    titleTr: 'Yıldızlı Akşam Melodi Rafı',
    titleEn: 'Starlight Evening Melody Shelf',
    subtitleTr: 'Yumuşak çan tınılarıyla huzurlu bir masal melodisi kur.',
  },
];

export const MUSICBOX_FINISHES_4 = [
  { id: 'walnut', nameTr: 'Sıcak Ceviz', nameEn: 'Warm Walnut', fill: '#B67D52', trim: '#E5B44B' },
  { id: 'cherry', nameTr: 'Kiraz Ahşabı', nameEn: 'Cherry Wood', fill: '#CC7A62', trim: '#F4D58D' },
  { id: 'sky_pastel', nameTr: 'Gökyüzü Mavisi', nameEn: 'Sky Pastel', fill: '#7BAED0', trim: '#F8DF95' },
  { id: 'mint_cream', nameTr: 'Adaçayı Yeşili', nameEn: 'Sage Mint', fill: '#84B48E', trim: '#F6E09E' },
];

export const MUSICBOX_FIGURINES_4 = [
  {
    id: 'dancing_fox',
    nameTr: 'Dans Eden Tilki',
    nameEn: 'Dancing Fox',
    fill: '#E08253',
    lineTr: 'Minik tilki altın anahtar dönünce yıldızların altında neşeyle vals yapıyor!',
    lineEn: 'The little fox waltzes happily beneath the stars as the golden key turns!',
  },
  {
    id: 'star_bunny',
    nameTr: 'Yıldızlı Tavşan',
    nameEn: 'Star Bunny',
    fill: '#F5E7D3',
    lineTr: 'Yumuşak kulaklı tavşan, müzik kutusunun sakin tınısıyla bulutlara selam veriyor!',
    lineEn: 'The soft-eared bunny waves to the clouds with the gentle music box chime!',
  },
  {
    id: 'floating_whale',
    nameTr: 'Süzülen Balina',
    nameEn: 'Floating Whale',
    fill: '#6FA6CE',
    lineTr: 'Mavi balina gökyüzü dalgalarında usulca süzülürken tatlı çanlar çalıyor!',
    lineEn: 'The blue whale glides gently across sky waves as sweet bells ring!',
  },
  {
    id: 'paper_bird',
    nameTr: 'Kâğıt Kuş',
    nameEn: 'Paper Bird',
    fill: '#E8B84B',
    lineTr: 'Altın kâğıt kuş her notada kanatlarını çırpıp odaya huzur taşıyor!',
    lineEn: 'The golden paper bird flutters on every note and brings calm joy!',
  },
];

export const MUSICBOX_NOTES_4 = [
  { id: 'do', labelTr: 'Do', freq: 523.25, color: '#E07A5F' },
  { id: 're', labelTr: 'Re', freq: 587.33, color: '#E8B84B' },
  { id: 'mi', labelTr: 'Mi', freq: 659.25, color: '#79AD83' },
  { id: 'sol', labelTr: 'Sol', freq: 783.99, color: '#6FA6CE' },
];

function drawFigurineGlyph(figId, cx, cy, scale = 1) {
  if (figId === 'dancing_fox') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="0" cy="18" rx="22" ry="20" fill="#E08253" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="0" cy="22" rx="12" ry="12" fill="#FAF4E8"/>
      <path d="M18,22 C36,24 42,6 28,0 C20,4 18,14 18,22 Z" fill="#E08253" stroke="${INK}" stroke-width="3"/>
      <circle cx="31" cy="5" r="5" fill="#FAF4E8"/>
      <polygon points="-18,-10 -12,-32 -2,-16" fill="#E08253" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="18,-10 12,-32 2,-16" fill="#E08253" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="0" cy="-6" r="20" fill="#E08253" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-16,0 Q0,14 16,0 Q0,4 -16,0 Z" fill="#FAF4E8"/>
      <circle cx="-7" cy="-8" r="2.6" fill="${INK}"/>
      <circle cx="7" cy="-8" r="2.6" fill="${INK}"/>
      <circle cx="0" cy="-1" r="3" fill="${INK}"/>
    </g>`;
  }
  if (figId === 'star_bunny') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="-9" cy="-32" rx="7" ry="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="9" cy="-32" rx="7" ry="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="-9" cy="-32" rx="3.2" ry="11" fill="#F0B5A8"/>
      <ellipse cx="9" cy="-32" rx="3.2" ry="11" fill="#F0B5A8"/>
      <ellipse cx="0" cy="18" rx="20" ry="19" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="0" cy="-6" r="19" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="-7" cy="-8" r="2.5" fill="${INK}"/>
      <circle cx="7" cy="-8" r="2.5" fill="${INK}"/>
      <circle cx="0" cy="-2" r="2.6" fill="#E08276"/>
      <path d="M-5,3 Q0,8 5,3" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M22,-14 L25,-7 L32,-6 L27,-1 L28,6 L22,3 L16,6 L17,-1 L12,-6 L19,-7 Z" fill="#F2CA5E" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (figId === 'floating_whale') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-30,6 C-30,-16 14,-20 26,-4 C34,6 32,20 18,22 L-18,22 C-28,22 -30,14 -30,6 Z" fill="#6FA6CE" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-24,14 C-10,8 8,8 22,14 L18,22 L-18,22 Z" fill="#EAF4FA"/>
      <path d="M-28,8 L-42,-4 L-38,10 L-44,18 L-26,14 Z" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="12" cy="0" r="2.8" fill="${INK}"/>
      <path d="M4,8 Q10,13 16,8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M2,-18 C0,-28 -8,-30 -10,-24 M2,-18 C4,-28 12,-30 14,-24" fill="none" stroke="#8CC5E3" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="-28,6 0,-12 28,2 8,20 -18,20" fill="#E8B84B" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="-6,-4 -20,-28 10,-12" fill="#F6D77B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="24,2 38,-2 26,10" fill="#D96B52" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="15" cy="1" r="2.6" fill="${INK}"/>
  </g>`;
}

export function renderMusicBoxFigurineSvg(figId) {
  const fig = MUSICBOX_FIGURINES_4.find((f) => f.id === figId) || MUSICBOX_FIGURINES_4[0];
  const fid = `p91_fig_${fig.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${fig.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#F1E7D5"/>
      ${drawFigurineGlyph(fig.id, 110, 118, 1.65)}
    </g>
  </svg>`;
}

export function renderMusicBoxFinishSvg(finishId) {
  const fin = MUSICBOX_FINISHES_4.find((f) => f.id === finishId) || MUSICBOX_FINISHES_4[0];
  const fid = `p91_fin_${fin.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${fin.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <rect x="46" y="78" width="128" height="84" rx="18" fill="${fin.fill}" stroke="${INK}" stroke-width="4"/>
      <rect x="58" y="92" width="104" height="56" rx="10" fill="none" stroke="${fin.trim}" stroke-width="3.5"/>
      <circle cx="110" cy="120" r="14" fill="${fin.trim}" stroke="${INK}" stroke-width="3"/>
      <path d="M174,116 L194,116 M194,104 C202,104 202,128 194,128" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 wooden music box stage with spinning figurine, cylinder pins, and golden wind-up key.
 * @param {{ finishId?: string, figurineId?: string, activeStep?: number, melodySteps?: number[], isPlaying?: boolean, eveningMode?: boolean, sceneId?: string }} [opts]
 */
export function renderMusicBoxStageSvg(opts = {}) {
  const {
    finishId = 'walnut',
    figurineId = 'dancing_fox',
    activeStep = -1,
    melodySteps = [0, 2, 3, 1],
    isPlaying = false,
    eveningMode = false,
    sceneId = 'cozy_musicbox_bench',
  } = opts;
  const fid = `p91_stage_${sceneId}_${eveningMode ? 'e' : 'd'}_paper`;
  const fin = MUSICBOX_FINISHES_4.find((f) => f.id === finishId) || MUSICBOX_FINISHES_4[0];
  const bgTop = eveningMode ? '#303F5E' : '#F4ECDF';
  const bgBot = eveningMode ? '#435578' : '#FAF5EB';
  const figTilt = isPlaying && activeStep >= 0 ? (activeStep % 2 === 0 ? -7 : 7) : 0;

  const pinMarkup = (melodySteps || [0, 2, 3, 1]).slice(0, 4).map((noteIdx, stepIdx) => {
    const note = MUSICBOX_NOTES_4[noteIdx % MUSICBOX_NOTES_4.length];
    const cx = 366 + stepIdx * 76;
    const isHit = activeStep === stepIdx;
    return `<g>
      <circle cx="${cx}" cy="356" r="${isHit ? 22 : 18}" fill="${note.color}" stroke="${INK}" stroke-width="3.4"/>
      <text x="${cx}" y="362" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFDF8" font-family="ui-rounded, system-ui, sans-serif">${note.labelTr}</text>
      ${isHit ? `<circle cx="${cx}" cy="356" r="28" fill="none" stroke="#F9DB83" stroke-width="3.5"/>` : ''}
    </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Ahşap Müzik Kutusu Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p91_bg_${eveningMode ? 'e' : 'd'}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p91_bg_${eveningMode ? 'e' : 'd'})"/>

      <!-- Soft Window / Starlight Backdrop -->
      <rect x="86" y="48" width="210" height="220" rx="28" fill="${eveningMode ? '#222F4A' : '#DCEEF7'}" stroke="${INK}" stroke-width="3.8"/>
      <line x1="191" y1="48" x2="191" y2="268" stroke="${INK}" stroke-width="3.4"/>
      <line x1="86" y1="158" x2="296" y2="158" stroke="${INK}" stroke-width="3.4"/>
      ${eveningMode ? `<circle cx="144" cy="102" r="22" fill="#F9DB83"/><circle cx="242" cy="96" r="4" fill="#FFFDF8"/><circle cx="256" cy="134" r="3" fill="#FFFDF8"/>` : `<circle cx="238" cy="102" r="24" fill="#F9DB83" stroke="${INK}" stroke-width="2.6"/>`}

      <!-- Warm Wooden Workbench -->
      <rect x="0" y="424" width="960" height="116" fill="#D5B28B" stroke="${INK}" stroke-width="4"/>
      <line x1="0" y1="464" x2="960" y2="464" stroke="${INK}" stroke-width="2.4" opacity="0.35"/>

      <!-- Floating Music Notes When Playing -->
      ${isPlaying ? `<g stroke="${INK}" stroke-width="2.6">
        <circle cx="352" cy="134" r="8" fill="#E07A5F"/>
        <line x1="360" y1="134" x2="360" y2="96"/>
        <circle cx="614" cy="118" r="8" fill="#F2CA5E"/>
        <line x1="622" y1="118" x2="622" y2="80"/>
        <circle cx="672" cy="164" r="7" fill="#79AD83"/>
        <line x1="679" y1="164" x2="679" y2="132"/>
      </g>` : ''}

      <!-- Open Wooden Music Box Body -->
      <g>
        <!-- Open Lid -->
        <path d="M312,248 L352,138 L608,138 L648,248 Z" fill="${fin.fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M342,238 L372,158 L588,158 L618,238 Z" fill="#FAF2E3" stroke="${fin.trim}" stroke-width="3.2"/>
        <!-- Spinning Turntable Disc -->
        <ellipse cx="480" cy="248" rx="94" ry="22" fill="#F4DC9A" stroke="${INK}" stroke-width="3.6"/>
        <!-- Figurine On Turntable -->
        <g transform="rotate(${figTilt} 480 230)">
          ${drawFigurineGlyph(figurineId, 480, 198, 1.32)}
        </g>

        <!-- Front Box Body -->
        <rect x="292" y="256" width="376" height="186" rx="26" fill="${fin.fill}" stroke="${INK}" stroke-width="4.2"/>
        <rect x="316" y="280" width="328" height="138" rx="18" fill="#FAF4E8" stroke="${fin.trim}" stroke-width="3.6"/>
        <!-- Brass Melody Cylinder Window -->
        <rect x="334" y="324" width="292" height="64" rx="16" fill="#EED9B4" stroke="${INK}" stroke-width="3.2"/>
        ${pinMarkup}

        <!-- Golden Wind-Up Key on Right Side -->
        <g transform="translate(668, 348)">
          <rect x="0" y="-8" width="42" height="16" rx="6" fill="#E5B44B" stroke="${INK}" stroke-width="3.2"/>
          <ellipse cx="56" cy="-18" rx="18" ry="14" fill="#F4D378" stroke="${INK}" stroke-width="3.4"/>
          <ellipse cx="56" cy="18" rx="18" ry="14" fill="#F4D378" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="56" cy="0" r="10" fill="#E5B44B" stroke="${INK}" stroke-width="3"/>
        </g>
      </g>
    </g>
  </svg>`;
}

export function renderMusicBoxSceneSvg(sceneId) {
  if (sceneId === 'starlight_lullaby_shelf') {
    return renderMusicBoxStageSvg({
      sceneId: 'starlight_lullaby_shelf',
      finishId: 'sky_pastel',
      figurineId: 'floating_whale',
      activeStep: 2,
      melodySteps: [0, 2, 3, 1],
      isPlaying: true,
      eveningMode: true,
    });
  }
  return renderMusicBoxStageSvg({
    sceneId: 'cozy_musicbox_bench',
    finishId: 'walnut',
    figurineId: 'dancing_fox',
    activeStep: 0,
    melodySteps: [0, 2, 3, 1],
    isPlaying: true,
    eveningMode: false,
  });
}

export function playMusicBoxNote(noteIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const note = MUSICBOX_NOTES_4[Math.abs(noteIdx) % MUSICBOX_NOTES_4.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.48);
  } catch {
    // Ignore audio errors
  }
}

export function playMusicBoxMelody(steps = [0, 2, 3, 1], soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    steps.slice(0, 4).forEach((noteIdx, i) => {
      const note = MUSICBOX_NOTES_4[Math.abs(noteIdx) % MUSICBOX_NOTES_4.length];
      const t = ctx.currentTime + i * 0.34;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // Ignore audio errors
  }
}

export function speakMusicBoxLine(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.9;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function exportAllPack91Svgs() {
  const out = {};
  for (const sc of MUSICBOX_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderMusicBoxSceneSvg(sc.id);
  }
  for (const fig of MUSICBOX_FIGURINES_4) {
    out[`figurine-${fig.id}.svg`] = renderMusicBoxFigurineSvg(fig.id);
  }
  for (const fin of MUSICBOX_FINISHES_4) {
    out[`finish-${fin.id}.svg`] = renderMusicBoxFinishSvg(fin.id);
  }
  return out;
}
