/**
 * Boya Duy Söyle — Paket 4: Duygu Regülasyonu Motoru
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/emotion-regulation-engine.js
 *
 * - 5 Temel Duygu Pusulası (EMOTION_COMPASS) -> Bobo pozu + somut sakinleşme oyunu eşlemesi
 * - Nefes Balonu (4sn al / 4sn ver, yas-uyum.js ile 3-4 yaş 2 nefes, 5-7 yaş 3 nefes)
 * - Öfke Karalama -> Sihirli Süpürge ile Gökkuşağı (Canvas & SVG)
 */

export const EMOTION_COMPASS = Object.freeze([
  {
    id: 'mutlu',
    trName: 'Mutlu',
    enName: 'Happy',
    colorHex: '#F8C957',
    boboPose: 'happy_jump',
    toolId: 'celebrate',
    boboTr: 'Ne harika! Mutluluğunu resme ya da dansa dökebilirsin!',
    boboEn: 'I am happy! Let us paint or dance!',
  },
  {
    id: 'uzgun',
    trName: 'Üzgün',
    enName: 'Sad',
    colorHex: '#68B5E8',
    boboPose: 'gentle_help',
    toolId: 'breath_balloon',
    boboTr: 'Üzgün hissetmek çok normal. Birlikte sakin bir nefes balonu şişirelim mi?',
    boboEn: 'It is okay to feel sad. Let us breathe together.',
  },
  {
    id: 'kizgin',
    trName: 'Kızgın',
    enName: 'Angry',
    colorHex: '#F07468',
    boboPose: 'gentle_help',
    toolId: 'scribble_rainbow',
    boboTr: 'İçinde bir fırtına var gibi! Önce kağıdı özgürce karala, sonra gökkuşağına çevirelim!',
    boboEn: 'Let the storm out, then sweep it into a rainbow!',
  },
  {
    id: 'korkmus',
    trName: 'Korkmuş',
    enName: 'Scared',
    colorHex: '#A68CE0',
    boboPose: 'gentle_help',
    toolId: 'breath_balloon',
    boboTr: 'Ben yanındayım ve güvendesin. Yavaşça nefes alalım, kalbimiz sakinleşsin.',
    boboEn: 'You are safe with me. Breathe in slowly…',
  },
  {
    id: 'heyecanli',
    trName: 'Çok Heyecanlı',
    enName: 'Excited',
    colorHex: '#F59B56',
    boboPose: 'surprised',
    toolId: 'breath_balloon',
    boboTr: 'Kalbimiz pır pır ediyor! Üç yumuşak nefesle enerjimizi dengeleyelim.',
    boboEn: 'So much energy! Let us take slow balloon breaths.',
  },
]);

export const BREATH_BALLOON_CONFIG = Object.freeze({
  inhaleSeconds: 4,
  exhaleSeconds: 4,
  cyclesByAge: {
    mini: 2, // 3-4 yaş (yas-uyum.js)
    big: 3,  // 5-7 yaş
  },
  triggers: ['uzgun', 'korkmus', 'heyecanli'],
  cues: {
    idleTr: 'Balona basılı tut ve yavaşça nefes al…',
    idleEn: 'Hold the balloon and breathe in slowly…',
    inhaleTr: 'Derin nefes al… Balon kocaman şişiyor…',
    inhaleEn: 'Breathe in slowly… 1, 2, 3, 4…',
    exhaleTr: 'Şimdi yavaşça bırak… Balon gökyüzüne süzülüyor…',
    exhaleEn: 'Breathe out gently… Let it float…',
    doneTr: 'Harika! Kalbin yumuşacık sakinleşti. Bobo sana kocaman sarılıyor!',
    doneEn: 'Wonderful! I feel calm now! Big bear hug!',
  },
});

export const SCRIBBLE_RAINBOW_CONFIG = Object.freeze({
  triggers: ['kizgin'],
  stormColors: ['#F07468', '#D9574B', '#F59B56', '#3D322C'],
  rainbowColors: ['#F07468', '#F59B56', '#F8C957', '#7FB685', '#68B5E8', '#A68CE0'],
  promptTr: 'Öfkeni kâğıda özgürce karala; hazır olunca Sihirli Süpürgeye dokun!',
  promptEn: 'Scribble freely, then tap the magic broom!',
  broomActionTr: 'Sihirli Süpürge (Gökkuşağına Çevir)',
  broomActionEn: 'Turn scribbles into a rainbow!',
  afterSweepTr: 'Fırtına geçti, gökkuşağı açtı! Kalbin artık daha hafif.',
  afterSweepEn: 'The storm has passed — look, a calm rainbow!',
});

/**
 * @param {number} [age]
 */
export function createBreathSession(age = 5) {
  const totalCycles =
    age <= 4 ? BREATH_BALLOON_CONFIG.cyclesByAge.mini : BREATH_BALLOON_CONFIG.cyclesByAge.big;
  return {
    age,
    completedCycles: 0,
    totalCycles,
    isDone: false,
    boboPose: 'gentle_help',
  };
}

/**
 * @param {{ age: number, completedCycles: number, totalCycles: number, isDone: boolean, boboPose: string }} session
 */
export function advanceBreathCycle(session) {
  const next = Math.min(session.totalCycles, session.completedCycles + 1);
  const isDone = next >= session.totalCycles;
  return {
    ...session,
    completedCycles: next,
    isDone,
    boboPose: isDone ? 'proud_clap' : 'gentle_help',
  };
}

/**
 * Sıcak resimli kitap stilinde organik Nefes Balonu SVG üretir (viewBox 0 0 260 280).
 * @param {{ scale?: number, holding?: boolean, uid?: string }} [options]
 */
export function renderBreathBalloonSvg({ scale = 0.72, holding = false, uid = 'balloon' } = {}) {
  const clamped = Math.max(0.55, Math.min(1.22, scale));
  const label = holding ? 'Nefes Al…' : 'Yavaşça Bırak';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 280" role="img" aria-label="Bobo Nefes Balonu">
    <defs>
      <radialGradient id="${uid}_bg" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#A8DCFA"/>
        <stop offset="55%" stop-color="#68B5E8"/>
        <stop offset="100%" stop-color="#4A86C8"/>
      </radialGradient>
      <radialGradient id="${uid}_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFF4B8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="130" cy="118" r="108" fill="url(#${uid}_halo)"/>
    <g transform="translate(130, 126) scale(${clamped.toFixed(3)}) translate(-130, -126)">
      <!-- Balloon string -->
      <path d="M130 202 C122 224 140 242 128 266" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Knot -->
      <path d="M122 198 L138 198 L133 207 L127 207 Z" fill="#4A86C8" stroke="#3D322C" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Organic storybook balloon body -->
      <path d="M130 34 C82 34 52 72 56 120 C60 162 94 192 130 198 C166 192 200 162 204 120 C208 72 178 34 130 34 Z" fill="url(#${uid}_bg)" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <!-- Watercolor highlight -->
      <path d="M96 66 C82 78 76 96 78 114" fill="none" stroke="#FFF9EE" stroke-width="7" stroke-linecap="round" opacity="0.65"/>
      <circle cx="84" cy="128" r="4.5" fill="#FFF9EE" opacity="0.65"/>
      <!-- Gentle smiling face on balloon -->
      <circle cx="112" cy="114" r="4.5" fill="#3D322C"/>
      <circle cx="148" cy="114" r="4.5" fill="#3D322C"/>
      <path d="M120 128 Q130 138 140 128" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="98" cy="126" rx="7" ry="4.5" fill="#F07468" opacity="0.38"/>
      <ellipse cx="162" cy="126" rx="7" ry="4.5" fill="#F07468" opacity="0.38"/>
      <text x="130" y="164" text-anchor="middle" font-family="Outfit, sans-serif" font-size="14" font-weight="700" fill="#FFF9EE">${label}</text>
    </g>
  </svg>`;
}

/**
 * Öfke Karalama tuvalini tek dokunuşta yumuşak resimli kitap gökkuşağına dönüştürür.
 * @param {HTMLCanvasElement | null} canvasEl
 */
export function sweepCanvasToRainbow(canvasEl) {
  if (!canvasEl) return false;
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return false;

  const w = canvasEl.width;
  const h = canvasEl.height;

  // Warm paper backdrop
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#FFF9EE';
  ctx.fillRect(0, 0, w, h);

  // Soft pastel rainbow arcs
  const baseRadius = Math.min(w * 0.42, h * 0.82);
  SCRIBBLE_RAINBOW_CONFIG.rainbowColors.forEach((col, i) => {
    ctx.beginPath();
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(12, Math.round(h * 0.068));
    ctx.lineCap = 'round';
    ctx.arc(w / 2, h + 16, Math.max(24, baseRadius - i * (h * 0.072)), Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  });

  // Fluffy storybook clouds at both ends
  const drawCloud = (cx, cy) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#3D322C';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx - 22, cy, 18, 0, Math.PI * 2);
    ctx.arc(cx, cy - 10, 22, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy, 18, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(w * 0.2, h - 18);
  drawCloud(w * 0.8, h - 18);

  return true;
}

if (typeof window !== 'undefined') {
  window.BDS_EMOTION_REGULATION = {
    EMOTION_COMPASS,
    BREATH_BALLOON_CONFIG,
    SCRIBBLE_RAINBOW_CONFIG,
    createBreathSession,
    advanceBreathCycle,
    renderBreathBalloonSvg,
    sweepCanvasToRainbow,
  };
}
