/**
 * Boya · Duy · Söyle — Paket 46: Canlı Müzik & Ritim Sahnesi UI Seti v2
 * Art Bible: #3D322C organik yuvarlak konturlar, kâğıt greni filtresi, Calm Tech sulu boya paleti.
 * 10 bağımsız UI SVG (2 16:9 Konser Sahnesi + 6 Dokunsal Çalınabilir Enstrüman + 2 Ritim/Melodi Kartı)
 * + Web Audio gerçek pentatonik müzik sentezleyici.
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="46" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const MUSIC_STAGES_2 = [
  {
    id: 'stage_sunny_glade_concert',
    tr: 'Güneşli Orman Konser Sahnesi',
    en: 'Sunny Forest Glade Concert Stage',
    mode: 'day',
    descTr: 'Ahşap kütük sahne, renkli bayraklar ve kuşların eşlik ettiği gündüz müzik çayırı',
  },
  {
    id: 'stage_firefly_lullaby_concert',
    tr: 'Ateşböcekli Akşam Ninni Sahnesi',
    en: 'Firefly Evening Lullaby Stage',
    mode: 'night',
    descTr: 'Kâğıt fenerli, yıldızlı ve sakin akşam müzik kutusu sahnesi',
  },
];

export const MUSIC_INSTRUMENTS_6 = [
  {
    id: 'inst_wood_xylophone',
    tr: 'Ahşap Ksilofon',
    en: 'Wooden Xylophone',
    noteFreq: 523.25,
    wave: 'triangle',
    accent: '#E07A5F',
    soundLabel: 'Tın-tın!',
  },
  {
    id: 'inst_forest_drum',
    tr: 'Orman Davulu',
    en: 'Forest Drum',
    noteFreq: 196.0,
    wave: 'sine',
    accent: '#C99663',
    soundLabel: 'Güm-güm!',
  },
  {
    id: 'inst_leaf_harp',
    tr: 'Yaprak Arpı',
    en: 'Leaf Harp',
    noteFreq: 659.25,
    wave: 'sine',
    accent: '#81B29A',
    soundLabel: 'Tring!',
  },
  {
    id: 'inst_sun_tambourine',
    tr: 'Güneş Tefi',
    en: 'Sun Tambourine',
    noteFreq: 783.99,
    wave: 'triangle',
    accent: '#F2CC6B',
    soundLabel: 'Şıkır-şıkır!',
  },
  {
    id: 'inst_bird_flute',
    tr: 'Kuş Flütü',
    en: 'Bird Flute',
    noteFreq: 880.0,
    wave: 'sine',
    accent: '#73AECF',
    soundLabel: 'Füü-füüt!',
  },
  {
    id: 'inst_star_kalimba',
    tr: 'Yıldız Kalimba',
    en: 'Star Kalimba',
    noteFreq: 587.33,
    wave: 'triangle',
    accent: '#B497D6',
    soundLabel: 'Ding-dong!',
  },
];

export const MUSIC_CARDS_2 = [
  {
    id: 'card_happy_rhythm_loop',
    tr: 'Neşeli Orman Ritmi',
    en: 'Happy Forest Rhythm Card',
    notes: [523.25, 659.25, 783.99, 659.25, 880.0],
  },
  {
    id: 'card_sleepy_lullaby_box',
    tr: 'Yıldızlı Ninni Melodisi',
    en: 'Starry Lullaby Melody Card',
    notes: [392.0, 493.88, 587.33, 493.88, 392.0],
  },
];

export function renderMusicStageSvg(stageId, uid = 'p46') {
  const fId = `${uid}_${stageId}_paper`;
  const gSky = `${uid}_${stageId}_sky`;
  const gHill = `${uid}_${stageId}_hill`;
  const isNight = stageId === 'stage_firefly_lullaby_concert';

  const sky1 = isNight ? '#2B3252' : '#D9EFF9';
  const sky2 = isNight ? '#444872' : '#FDF4DF';
  const hill1 = isNight ? '#4A635D' : '#9DC7A4';
  const hill2 = isNight ? '#394D4A' : '#81B29A';

  const skyAccent = isNight
    ? `<path d="M1044 92 A46 46 0 1 0 1094 166 A36 36 0 1 1 1044 92 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="240" cy="112" r="5" fill="#FFF7D6"/>
       <circle cx="480" cy="84" r="4" fill="#FFF7D6"/>
       <circle cx="820" cy="108" r="5" fill="#FFF7D6"/>
       <circle cx="340" cy="340" r="8" fill="#F8DE8C" opacity="0.65"/>
       <circle cx="940" cy="316" r="7" fill="#F8DE8C" opacity="0.65"/>`
    : `<circle cx="1056" cy="120" r="52" fill="#F6D57A" stroke="${INK}" stroke-width="4.5"/>
       <path d="M210 144 Q238 112 276 128 Q304 114 328 142 Q342 158 318 166 L204 166 Q188 160 210 144 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${stageId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gSky}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${sky1}"/>
        <stop offset="100%" stop-color="${sky2}"/>
      </linearGradient>
      <linearGradient id="${gHill}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${hill1}"/>
        <stop offset="100%" stop-color="${hill2}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gSky})"/>
    <g filter="url(#${fId})">
      ${skyAccent}
      <!-- Soft Hills -->
      <path d="M0 444 Q320 352 640 426 T1280 402 L1280 720 L0 720 Z" fill="url(#${gHill})" stroke="${INK}" stroke-width="5"/>
      <!-- Wooden Arch & Lantern Bunting -->
      <path d="M180 540 L180 216 Q640 120 1100 216 L1100 540" fill="none" stroke="#B68557" stroke-width="20" stroke-linecap="round"/>
      <path d="M180 540 L180 216 Q640 120 1100 216 L1100 540" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="340" cy="196" r="22" fill="${isNight ? '#F8D286' : '#E07A5F'}" stroke="${INK}" stroke-width="4"/>
      <circle cx="490" cy="176" r="22" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
      <circle cx="640" cy="168" r="24" fill="${isNight ? '#FCE4A2' : '#81B29A'}" stroke="${INK}" stroke-width="4"/>
      <circle cx="790" cy="176" r="22" fill="#73AECF" stroke="${INK}" stroke-width="4"/>
      <circle cx="940" cy="196" r="22" fill="${isNight ? '#F8D286' : '#B497D6'}" stroke="${INK}" stroke-width="4"/>
      <!-- Wooden Stage Deck -->
      <ellipse cx="640" cy="548" rx="456" ry="96" fill="#DFB684" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="640" cy="534" rx="420" ry="74" fill="#ECD0A8" stroke="${INK}" stroke-width="4"/>
      <!-- Floating Musical Notes -->
      <g transform="translate(274 282)">
        <circle cx="0" cy="24" r="12" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <path d="M10 22 L10 -16 L36 -22 L36 14" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="26" cy="16" r="12" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>
      <g transform="translate(956 266)">
        <circle cx="0" cy="24" r="12" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
        <path d="M10 22 L10 -16 L34 -10" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
  </svg>`;
}

export function renderInstrumentSvg(instId, uid = 'p46') {
  const fId = `${uid}_${instId}_paper`;
  const gBg = `${uid}_${instId}_bg`;
  let inner = '';

  if (instId === 'inst_wood_xylophone') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFBF4"/>
          <stop offset="100%" stop-color="#F6E5D4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="44" y="54" width="24" height="114" rx="10" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/>
        <rect x="74" y="64" width="24" height="94" rx="10" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
        <rect x="104" y="72" width="24" height="78" rx="10" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
        <rect x="134" y="80" width="24" height="62" rx="10" fill="#73AECF" stroke="${INK}" stroke-width="4.5"/>
        <rect x="164" y="88" width="22" height="46" rx="9" fill="#B497D6" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="56" cy="70" r="4" fill="#FFFDF8"/>
        <circle cx="86" cy="78" r="4" fill="#FFFDF8"/>
        <circle cx="116" cy="86" r="4" fill="#FFFDF8"/>
        <circle cx="146" cy="94" r="4" fill="#FFFDF8"/>
      </g>`;
  } else if (instId === 'inst_forest_drum') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF5"/>
          <stop offset="100%" stop-color="#EFE0C8"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M54 90 L54 152 C54 172 166 172 166 152 L166 90 Z" fill="#D9825F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M54 114 L82 150 L110 112 L138 150 L166 114" fill="none" stroke="#F6E5C5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="110" cy="90" rx="56" ry="24" fill="#FFF8EB" stroke="${INK}" stroke-width="5"/>
        <line x1="68" y1="52" x2="104" y2="86" stroke="#C5905B" stroke-width="8" stroke-linecap="round"/>
        <circle cx="64" cy="48" r="9" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <line x1="152" y1="52" x2="116" y2="86" stroke="#C5905B" stroke-width="8" stroke-linecap="round"/>
        <circle cx="156" cy="48" r="9" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
      </g>`;
  } else if (instId === 'inst_leaf_harp') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F5FBF7"/>
          <stop offset="100%" stop-color="#D7EBDD"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M62 164 C52 108 76 54 148 52 C164 52 168 72 156 84 C144 96 144 134 156 164 Z" fill="none" stroke="#C99663" stroke-width="14" stroke-linejoin="round"/>
        <path d="M62 164 C52 108 76 54 148 52 C164 52 168 72 156 84 C144 96 144 134 156 164 Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="86" y1="78" x2="86" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <line x1="106" y1="64" x2="106" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <line x1="126" y1="60" x2="126" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <rect x="54" y="156" width="112" height="18" rx="9" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
      </g>`;
  } else if (instId === 'inst_sun_tambourine') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F8E6BA"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <circle cx="110" cy="110" r="62" fill="#FFFDF8" stroke="#D9A875" stroke-width="18"/>
        <circle cx="110" cy="110" r="71" fill="none" stroke="${INK}" stroke-width="5"/>
        <circle cx="110" cy="110" r="53" fill="none" stroke="${INK}" stroke-width="4"/>
        <circle cx="110" cy="38" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="174" cy="76" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="174" cy="144" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="110" cy="182" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="46" cy="144" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="46" cy="76" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="110" cy="110" r="24" fill="#F6D57A" stroke="${INK}" stroke-width="4"/>
      </g>`;
  } else if (instId === 'inst_bird_flute') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FAFD"/>
          <stop offset="100%" stop-color="#D5EAF4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})" transform="translate(110 110) rotate(-32)">
        <rect x="-78" y="-16" width="156" height="32" rx="14" fill="#73AECF" stroke="${INK}" stroke-width="5"/>
        <rect x="-56" y="-16" width="22" height="32" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
        <circle cx="-12" cy="0" r="7" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="16" cy="0" r="7" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="44" cy="0" r="7" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FAF7FD"/>
          <stop offset="100%" stop-color="#E6DCF4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="54" y="48" width="112" height="128" rx="28" fill="#D5A679" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="110" cy="126" r="24" fill="#6F4F39" stroke="${INK}" stroke-width="4"/>
        <rect x="66" y="64" width="88" height="12" rx="6" fill="#E8B858" stroke="${INK}" stroke-width="3.5"/>
        <line x1="80" y1="68" x2="80" y2="110" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="95" y1="68" x2="95" y2="122" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="110" y1="68" x2="110" y2="130" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="125" y1="68" x2="125" y2="122" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="140" y1="68" x2="140" y2="110" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${instId}">${inner}</svg>`;
}

export function renderMusicCardSvg(cardId, uid = 'p46') {
  const fId = `${uid}_${cardId}_paper`;
  const gBg = `${uid}_${cardId}_bg`;
  const isLullaby = cardId === 'card_sleepy_lullaby_box';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="${cardId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isLullaby ? '#383861' : '#FFFBF0'}"/>
        <stop offset="100%" stop-color="${isLullaby ? '#242443' : '#F4E4C8'}"/>
      </linearGradient>
    </defs>
    <rect x="12" y="12" width="396" height="236" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      <path d="M56 164 Q130 96 210 144 T364 114" fill="none" stroke="${isLullaby ? '#F8DE8C' : '#E07A5F'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 10"/>
      <circle cx="96" cy="136" r="22" fill="${isLullaby ? '#B497D6' : '#F2CC6B'}" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="210" cy="144" r="26" fill="${isLullaby ? '#F8DE8C' : '#81B29A'}" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="324" cy="122" r="22" fill="${isLullaby ? '#73AECF' : '#E07A5F'}" stroke="${INK}" stroke-width="4.5"/>
      <polygon points="198,130 228,144 198,158" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

export function playInstrumentNote(freq = 523.25, wave = 'triangle') {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave === 'sine' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    if (freq < 240) {
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.18);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.44);
    setTimeout(() => ctx.close().catch(() => {}), 550);
  } catch {
    // Sessiz devam
  }
}

export function playMelodySequence(notes = [523.25, 659.25, 783.99]) {
  notes.forEach((f, idx) => {
    setTimeout(() => playInstrumentNote(f, 'triangle'), idx * 240);
  });
}

if (typeof window !== 'undefined') {
  window.BDS_MUSIC_STAGE_PACK46 = {
    MUSIC_STAGES_2,
    MUSIC_INSTRUMENTS_6,
    MUSIC_CARDS_2,
    renderMusicStageSvg,
    renderInstrumentSvg,
    renderMusicCardSvg,
    playInstrumentNote,
    playMelodySequence,
  };
}
