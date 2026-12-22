// Paket 94 — Minik Saatçi & Günün Neşeli Saatleri UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 daily hours (08:00/12:00/16:00/20:00), 4 wooden cuckoo clock frames & WebAudio cuckoo chime.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const CLOCK_SCENES_2 = [
  {
    id: 'warm_clockmaker_wall',
    titleTr: 'Sıcak Ahşap Saatçi Duvarı',
    titleEn: 'Warm Wooden Clockmaker Wall',
    subtitleTr: 'Saat kollarını çevir, penceredeki gün ışığını ve neşeli guguk kuşunu izle!',
  },
  {
    id: 'storybook_cuckoo_nook',
    titleTr: 'Masal Evinin Guguklu Köşesi',
    titleEn: 'Storybook Cuckoo Clock Nook',
    subtitleTr: 'Sabah, öğle, ikindi ve akşam saatlerini tatlı çanlarla keşfet.',
  },
];

export const CLOCK_TIMES_4 = [
  {
    id: 'morning',
    hour: 8,
    clockText: '08:00',
    hourAngle: 240,
    nameTr: 'Sabah · Kahvaltı',
    nameEn: 'Morning · Breakfast',
    shortTr: 'Sabah',
    shortEn: 'Morning',
    skyTop: '#FBE5B8',
    skyBottom: '#FFF6E3',
    accent: '#E8A849',
    lineTr: 'Saat sekiz! Güneş gülümsüyor, sütlü ve ballı kahvaltı vakti geldi!',
    lineEn: 'It is eight o’clock! The sun is smiling and it is breakfast time!',
  },
  {
    id: 'noon',
    hour: 12,
    clockText: '12:00',
    hourAngle: 0,
    nameTr: 'Öğle · Oyun',
    nameEn: 'Noon · Playtime',
    shortTr: 'Öğle',
    shortEn: 'Noon',
    skyTop: '#A8D5EE',
    skyBottom: '#E9F5FB',
    accent: '#6FA6CE',
    lineTr: 'Saat on iki! Gökyüzü masmavi, bahçede neşeli oyun zamanı!',
    lineEn: 'It is twelve o’clock! The sky is bright blue for happy playtime!',
  },
  {
    id: 'afternoon',
    hour: 16,
    clockText: '16:00',
    hourAngle: 120,
    nameTr: 'İkindi · Masal',
    nameEn: 'Afternoon · Storytime',
    shortTr: 'İkindi',
    shortEn: 'Afternoon',
    skyTop: '#F3C59B',
    skyBottom: '#FDECD8',
    accent: '#D97C54',
    lineTr: 'Saat dört! Altın ışık pencerede, sıcacık resimli kitap okuma vakti!',
    lineEn: 'It is four o’clock! Golden light glows at the window for storytime!',
  },
  {
    id: 'evening',
    hour: 20,
    clockText: '20:00',
    hourAngle: 240,
    nameTr: 'Akşam · Uyku',
    nameEn: 'Evening · Bedtime',
    shortTr: 'Akşam',
    shortEn: 'Evening',
    skyTop: '#4A5C82',
    skyBottom: '#7E8FB3',
    accent: '#F2CA5E',
    lineTr: 'Saat sekiz, akşam oldu! Yıldızlar parlıyor, tatlı rüyalara hazırlanma vakti!',
    lineEn: 'It is eight in the evening! Stars are shining and bedtime is near!',
  },
];

export const CLOCK_FRAMES_4 = [
  { id: 'oak_cuckoo', nameTr: 'Sıcak Meşe', nameEn: 'Warm Oak', wood: '#B97C4F', roof: '#D96B52', trim: '#F2CA5E' },
  { id: 'honey_pine', nameTr: 'Bal Çamı', nameEn: 'Honey Pine', wood: '#D49E5A', roof: '#79AD83', trim: '#FFF5DC' },
  { id: 'sky_chalet', nameTr: 'Gökyüzü Dağ Evi', nameEn: 'Sky Chalet', wood: '#7EAED0', roof: '#D97C54', trim: '#F6E09E' },
  { id: 'sage_cottage', nameTr: 'Adaçayı Kulübesi', nameEn: 'Sage Cottage', wood: '#84B48E', roof: '#C46D5E', trim: '#F7E7C4' },
];

function drawWindowSky(timeObj, x, y, w, h) {
  let celestial = '';
  if (timeObj.id === 'morning') {
    celestial = `<circle cx="${x + w * 0.35}" cy="${y + h * 0.52}" r="26" fill="#F4C553" stroke="${INK}" stroke-width="2.6"/>
      <path d="M${x + w * 0.14},${y + h * 0.72} Q${x + w * 0.5},${y + h * 0.54} ${x + w * 0.88},${y + h * 0.74} L${x + w},${y + h} L${x},${y + h} Z" fill="#9BC38D" stroke="${INK}" stroke-width="2.4"/>`;
  } else if (timeObj.id === 'noon') {
    celestial = `<circle cx="${x + w * 0.5}" cy="${y + h * 0.28}" r="24" fill="#F7D15C" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="${x + w * 0.25}" cy="${y + h * 0.5}" rx="28" ry="13" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="${x + w * 0.74}" cy="${y + h * 0.44}" rx="24" ry="12" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/>
      <path d="M${x},${y + h * 0.78} Q${x + w * 0.5},${y + h * 0.65} ${x + w},${y + h * 0.78} L${x + w},${y + h} L${x},${y + h} Z" fill="#82B67C" stroke="${INK}" stroke-width="2.4"/>`;
  } else if (timeObj.id === 'afternoon') {
    celestial = `<circle cx="${x + w * 0.72}" cy="${y + h * 0.56}" r="26" fill="#EB955B" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="${x + w * 0.32}" cy="${y + h * 0.35}" rx="30" ry="13" fill="#FCE7CC" stroke="${INK}" stroke-width="2.2"/>
      <path d="M${x},${y + h * 0.76} Q${x + w * 0.45},${y + h * 0.64} ${x + w},${y + h * 0.76} L${x + w},${y + h} L${x},${y + h} Z" fill="#93A870" stroke="${INK}" stroke-width="2.4"/>`;
  } else {
    celestial = `<path d="M${x + w * 0.66},${y + h * 0.24} A24,24 0 1,0 ${x + w * 0.78},${y + h * 0.48} A18,18 0 1,1 ${x + w * 0.66},${y + h * 0.24} Z" fill="#F8DE84" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="${x + w * 0.26}" cy="${y + h * 0.28}" r="4" fill="#FFF5C2"/>
      <circle cx="${x + w * 0.44}" cy="${y + h * 0.2}" r="3.2" fill="#FFF5C2"/>
      <circle cx="${x + w * 0.36}" cy="${y + h * 0.44}" r="3.4" fill="#FFF5C2"/>
      <path d="M${x},${y + h * 0.76} Q${x + w * 0.5},${y + h * 0.64} ${x + w},${y + h * 0.76} L${x + w},${y + h} L${x},${y + h} Z" fill="#4E685C" stroke="${INK}" stroke-width="2.4"/>`;
  }
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${timeObj.skyTop}" stroke="${INK}" stroke-width="3.6"/>
    <rect x="${x + 4}" y="${y + h * 0.45}" width="${w - 8}" height="${h * 0.52}" rx="12" fill="${timeObj.skyBottom}" opacity="0.65"/>
    <clipPath id="winClip_${timeObj.id}_${x}"><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="16"/></clipPath>
    <g clip-path="url(#winClip_${timeObj.id}_${x})">${celestial}</g>
    <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${INK}" stroke-width="3.2"/>
    <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="${INK}" stroke-width="3.2"/>
    <rect x="${x - 10}" y="${y + h - 4}" width="${w + 20}" height="16" rx="8" fill="#D4A373" stroke="${INK}" stroke-width="3"/>
  </g>`;
}

function drawCuckooBird(cx, cy, open = true) {
  if (!open) {
    return `<g transform="translate(${cx},${cy})">
      <rect x="-24" y="-22" width="48" height="44" rx="10" fill="#7D5236" stroke="${INK}" stroke-width="3"/>
      <line x1="0" y1="-22" x2="0" y2="22" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-7" cy="2" r="3" fill="#F2CA5E"/>
      <circle cx="7" cy="2" r="3" fill="#F2CA5E"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy})">
    <rect x="-24" y="-22" width="48" height="44" rx="10" fill="#51382A" stroke="${INK}" stroke-width="3"/>
    <rect x="-44" y="-22" width="20" height="44" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="2.8"/>
    <rect x="24" y="-22" width="20" height="44" rx="6" fill="#9E6A45" stroke="${INK}" stroke-width="2.8"/>
    <ellipse cx="0" cy="4" rx="16" ry="13" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="0" cy="-8" r="11" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
    <polygon points="8,-8 20,-4 8,0" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="3" cy="-10" r="2.4" fill="${INK}"/>
    <path d="M-14,2 Q-26,-8 -20,8" fill="#9AC5E2" stroke="${INK}" stroke-width="2.4"/>
    <path d="M24,-22 Q34,-34 44,-28" fill="none" stroke="#F2CA5E" stroke-width="3" stroke-linecap="round"/>
    <circle cx="48" cy="-32" r="5" fill="#F2CA5E" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

function drawClockDial(cx, cy, radius, hourAngle) {
  const rad = ((hourAngle - 90) * Math.PI) / 180;
  const hx = cx + Math.cos(rad) * (radius * 0.52);
  const hy = cy + Math.sin(rad) * (radius * 0.52);
  const mx = cx;
  const my = cy - radius * 0.74;
  const marks = [12, 3, 6, 9]
    .map((num, idx) => {
      const a = ((idx * 90 - 90) * Math.PI) / 180;
      const tx = cx + Math.cos(a) * (radius * 0.76);
      const ty = cy + Math.sin(a) * (radius * 0.76) + 7;
      return `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="${INK}">${num}</text>`;
    })
    .join('');

  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="#FFFDF6" stroke="${INK}" stroke-width="4.2"/>
    <circle cx="${cx}" cy="${cy}" r="${radius - 10}" fill="none" stroke="#E8DAC3" stroke-width="2.5" stroke-dasharray="6 6"/>
    ${marks}
    <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#6FA6CE" stroke-width="6.5" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#D96B52" stroke-width="8.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="9" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
  </g>`;
}

/**
 * @param {{ frameId?: string, timeId?: string, cuckooOut?: boolean, learnedCount?: number, eveningGlow?: boolean }} [opts]
 */
export function renderCuckooClockStageSvg(opts = {}) {
  const frame = CLOCK_FRAMES_4.find((f) => f.id === opts.frameId) || CLOCK_FRAMES_4[0];
  const timeObj = CLOCK_TIMES_4.find((t) => t.id === opts.timeId) || CLOCK_TIMES_4[0];
  const cuckooOut = opts.cuckooOut !== false;
  const learnedCount = typeof opts.learnedCount === 'number' ? opts.learnedCount : 1;
  const wallBg = timeObj.id === 'evening' || opts.eveningGlow ? '#ECE3D3' : '#FAF3E6';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Minik Saatçi Guguklu Saat Sahnesi">
    <defs>
      ${paperFilterDef('p94_stage_paper')}
    </defs>
    <g filter="url(#p94_stage_paper)">
      <rect width="1280" height="720" fill="${wallBg}"/>
      <rect x="0" y="545" width="1280" height="175" fill="#DFC8A6" stroke="${INK}" stroke-width="3.6"/>
      <line x1="0" y1="560" x2="1280" y2="560" stroke="#C7AC84" stroke-width="3"/>

      <!-- Left Storybook Window -->
      ${drawWindowSky(timeObj, 95, 115, 290, 290)}

      <!-- Center Wooden Cuckoo Clock -->
      <g transform="translate(640,340)">
        <!-- Chains & Pinecone Weights -->
        <line x1="-58" y1="145" x2="-58" y2="270" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>
        <line x1="58" y1="145" x2="58" y2="250" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>
        <line x1="0" y1="145" x2="14" y2="265" stroke="${INK}" stroke-width="4.2"/>
        <circle cx="16" cy="276" r="24" fill="#F2CA5E" stroke="${INK}" stroke-width="3.4"/>
        <ellipse cx="-58" cy="285" rx="18" ry="26" fill="#A46B43" stroke="${INK}" stroke-width="3.2"/>
        <ellipse cx="58" cy="265" rx="18" ry="26" fill="#A46B43" stroke="${INK}" stroke-width="3.2"/>

        <!-- Chalet Body -->
        <rect x="-150" y="-135" width="300" height="295" rx="22" fill="${frame.wood}" stroke="${INK}" stroke-width="4.4"/>
        <polygon points="-192,-120 0,-260 192,-120 165,-96 0,-218 -165,-96" fill="${frame.roof}" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <circle cx="0" cy="-196" r="14" fill="${frame.trim}" stroke="${INK}" stroke-width="3"/>

        <!-- Cuckoo Door -->
        ${drawCuckooBird(0, -110, cuckooOut)}

        <!-- Main Dial -->
        ${drawClockDial(0, 42, 92, timeObj.hourAngle)}
      </g>

      <!-- Right Shelf & Daily Routine Plaque -->
      <g transform="translate(915,140)">
        <rect x="0" y="0" width="270" height="215" rx="24" fill="#FFFDF7" stroke="${INK}" stroke-width="3.8"/>
        <text x="135" y="56" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="42" font-weight="700" fill="${INK}">${timeObj.clockText}</text>
        <rect x="30" y="76" width="210" height="44" rx="14" fill="${timeObj.accent}" stroke="${INK}" stroke-width="2.8"/>
        <text x="135" y="105" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="21" font-weight="700" fill="#FFFDF8">${timeObj.nameTr}</text>
        <text x="135" y="154" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="18" font-weight="700" fill="#6A5B50">${timeObj.nameEn}</text>
        <text x="135" y="190" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#8A7666">Keşfedilen Saat: ${Math.min(4, learnedCount)} / 4</text>
      </g>

      <!-- Friendly Bobo Cub Listening Below -->
      <g transform="translate(1045,515)">
        <ellipse cx="0" cy="48" rx="48" ry="42" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="54" rx="28" ry="26" fill="#F8E7CF"/>
        <circle cx="-32" cy="-24" r="14" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="32" cy="-24" r="14" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-2" r="38" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="8" rx="18" ry="13" fill="#F8E7CF"/>
        <circle cx="-13" cy="-8" r="3.8" fill="${INK}"/>
        <circle cx="13" cy="-8" r="3.8" fill="${INK}"/>
        <circle cx="0" cy="3" r="4.5" fill="${INK}"/>
        <path d="M-7,12 Q0,18 7,12" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`;
}

export function renderClockSceneSvg(sceneId) {
  if (sceneId === 'storybook_cuckoo_nook') {
    return renderCuckooClockStageSvg({
      frameId: 'sky_chalet',
      timeId: 'afternoon',
      cuckooOut: true,
      learnedCount: 3,
    });
  }
  return renderCuckooClockStageSvg({
    frameId: 'oak_cuckoo',
    timeId: 'morning',
    cuckooOut: true,
    learnedCount: 1,
  });
}

export function renderClockTimeCardSvg(timeId) {
  const timeObj = CLOCK_TIMES_4.find((t) => t.id === timeId) || CLOCK_TIMES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${timeObj.nameTr}">
    <defs>${paperFilterDef(`p94_t_${timeObj.id}_paper`)}</defs>
    <g filter="url(#p94_t_${timeObj.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="${timeObj.skyBottom}" stroke="${INK}" stroke-width="3.6"/>
      ${drawClockDial(110, 92, 62, timeObj.hourAngle)}
      <rect x="34" y="168" width="152" height="32" rx="12" fill="${timeObj.accent}" stroke="${INK}" stroke-width="2.6"/>
      <text x="110" y="190" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="16" font-weight="700" fill="#FFFDF8">${timeObj.clockText} · ${timeObj.shortTr}</text>
    </g>
  </svg>`;
}

export function renderClockFrameEmblemSvg(frameId) {
  const frame = CLOCK_FRAMES_4.find((f) => f.id === frameId) || CLOCK_FRAMES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${frame.nameTr}">
    <defs>${paperFilterDef(`p94_f_${frame.id}_paper`)}</defs>
    <g filter="url(#p94_f_${frame.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <g transform="translate(110,122) scale(0.42)">
        <rect x="-130" y="-120" width="260" height="240" rx="20" fill="${frame.wood}" stroke="${INK}" stroke-width="7"/>
        <polygon points="-168,-105 0,-225 168,-105 140,-80 0,-185 -140,-80" fill="${frame.roof}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        ${drawCuckooBird(0, -90, true)}
        ${drawClockDial(0, 32, 68, 240)}
      </g>
    </g>
  </svg>`;
}

export function playCuckooChimeCue(hour = 8, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const base = hour === 20 ? 523.25 : hour === 16 ? 587.33 : hour === 12 ? 659.25 : 698.46;
    const notes = [base, base * 0.8, base, base * 0.8];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = ctx.currentTime + i * 0.19;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  } catch {
    // WebAudio blocked or unsupported
  }
}

export function speakClockTimeLine(timeId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const timeObj = CLOCK_TIMES_4.find((t) => t.id === timeId) || CLOCK_TIMES_4[0];
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(lang === 'en' ? timeObj.lineEn : timeObj.lineTr);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.92;
    utter.pitch = 1.08;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllClockmakerSvgs() {
  const items = [];
  for (const s of CLOCK_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderClockSceneSvg(s.id),
    });
  }
  for (const t of CLOCK_TIMES_4) {
    items.push({
      filename: `time_${t.id}.svg`,
      category: 'time_card',
      label: `${t.clockText} ${t.nameTr}`,
      svg: renderClockTimeCardSvg(t.id),
    });
  }
  for (const f of CLOCK_FRAMES_4) {
    items.push({
      filename: `frame_${f.id}.svg`,
      category: 'clock_frame',
      label: f.nameTr,
      svg: renderClockFrameEmblemSvg(f.id),
    });
  }
  return items;
}
