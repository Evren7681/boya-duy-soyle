// Paket 92 — Gökkuşağı Rüzgâr Değirmeni & Fırıldak Tepesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 pastel pinwheel palettes, 4 center buttons, 3 breeze speeds & clean wind energy facts.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const WINDMILL_SCENES_2 = [
  {
    id: 'breezy_pinwheel_hill',
    titleTr: 'Güneşli Rüzgâr Değirmeni Tepesi',
    titleEn: 'Sunny Windmill & Pinwheel Hill',
    subtitleTr: 'Kâğıt fırıldağını tasarla, esintiyi ayarla ve yel değirmenini döndür!',
  },
  {
    id: 'golden_breeze_meadow',
    titleTr: 'Altın Meltem & Rüzgâr Çanı Çayırı',
    titleEn: 'Golden Breeze & Wind Chime Meadow',
    subtitleTr: 'Temiz rüzgâr enerjisi değirmenleri ve fırıldakları usulca döndürür.',
  },
];

export const PINWHEEL_PALETTES_4 = [
  { id: 'rainbow', nameTr: 'Gökkuşağı', nameEn: 'Rainbow', colors: ['#E07A5F', '#F2CA5E', '#79AD83', '#6FA6CE'] },
  { id: 'sunset', nameTr: 'Gün Batımı', nameEn: 'Sunset', colors: ['#E58C7C', '#F4B860', '#E8995E', '#D87A88'] },
  { id: 'meadow', nameTr: 'Bahar Çayırı', nameEn: 'Spring Meadow', colors: ['#79AD83', '#B4D48E', '#F2CA5E', '#88BFC9'] },
  { id: 'sky_cloud', nameTr: 'Bulut Mavisi', nameEn: 'Cloud Sky', colors: ['#6FA6CE', '#9AC5E2', '#F7D98C', '#A695CC'] },
];

export const PINWHEEL_CENTERS_4 = [
  { id: 'sun', nameTr: 'Güneş Düğmesi', nameEn: 'Sun Button', fill: '#F2CA5E' },
  { id: 'daisy', nameTr: 'Papatya Düğmesi', nameEn: 'Daisy Button', fill: '#FAF4E8' },
  { id: 'star', nameTr: 'Yıldız Düğmesi', nameEn: 'Star Button', fill: '#E5B44B' },
  { id: 'heart', nameTr: 'Kalp Düğmesi', nameEn: 'Heart Button', fill: '#E5857C' },
];

export const BREEZE_LEVELS_3 = [
  {
    level: 1,
    nameTr: 'Hafif Meltem',
    nameEn: 'Gentle Breeze',
    factTr: 'Hafif meltem papatyaları sallar ve kâğıt fırıldağı usulca döndürür!',
    factEn: 'A gentle breeze sways the daisies and turns the paper pinwheel softly!',
  },
  {
    level: 2,
    nameTr: 'Neşeli Rüzgâr',
    nameEn: 'Cheerful Wind',
    factTr: 'Rüzgâr değirmenleri temiz rüzgâr gücüyle doğayı koruyarak elektrik üretir!',
    factEn: 'Windmills turn clean wind power into friendly energy for our planet!',
  },
  {
    level: 3,
    nameTr: 'Gökkuşağı Esintisi',
    nameEn: 'Rainbow Gust',
    factTr: 'Gökkuşağı esintisiyle hem fırıldak hem değirmen kanatları rüzgâr çanlarıyla dans eder!',
    factEn: 'With a rainbow gust, both pinwheel and windmill blades dance with wind chimes!',
  },
];

function drawPinwheelGlyph(paletteId, centerId, cx, cy, scale = 1, angleDeg = 0) {
  const pal = PINWHEEL_PALETTES_4.find((p) => p.id === paletteId) || PINWHEEL_PALETTES_4[0];
  const ctr = PINWHEEL_CENTERS_4.find((c) => c.id === centerId) || PINWHEEL_CENTERS_4[0];
  const blades = [0, 90, 180, 270]
    .map((rot, i) => `<g transform="rotate(${rot})">
      <path d="M0,0 L-12,-46 C4,-54 28,-38 22,-16 Z" fill="${pal.colors[i]}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    </g>`)
    .join('');

  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-5" y="0" width="10" height="84" rx="5" fill="#C48F5C" stroke="${INK}" stroke-width="3"/>
    <g transform="rotate(${angleDeg})">
      ${blades}
      <circle cx="0" cy="0" r="14" fill="${ctr.fill}" stroke="${INK}" stroke-width="3"/>
      <circle cx="0" cy="0" r="4.5" fill="${INK}"/>
    </g>
  </g>`;
}

export function renderPinwheelDesignSvg(paletteId) {
  const pal = PINWHEEL_PALETTES_4.find((p) => p.id === paletteId) || PINWHEEL_PALETTES_4[0];
  const fid = `p92_pin_${pal.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${pal.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="100" r="64" fill="#EBF4F8"/>
      ${drawPinwheelGlyph(pal.id, 'sun', 110, 96, 1.15, 18)}
    </g>
  </svg>`;
}

export function renderPinwheelCenterSvg(centerId) {
  const ctr = PINWHEEL_CENTERS_4.find((c) => c.id === centerId) || PINWHEEL_CENTERS_4[0];
  const fid = `p92_ctr_${ctr.id}_paper`;
  let shape = `<circle cx="110" cy="110" r="42" fill="${ctr.fill}" stroke="${INK}" stroke-width="4"/>`;
  if (ctr.id === 'star') {
    shape = `<path d="M110,58 L124,90 L160,94 L132,118 L140,152 L110,134 L80,152 L88,118 L60,94 L96,90 Z" fill="${ctr.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else if (ctr.id === 'heart') {
    shape = `<path d="M110,152 C66,122 58,84 82,70 C95,62 105,70 110,82 C115,70 125,62 138,70 C162,84 154,122 110,152 Z" fill="${ctr.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
  } else if (ctr.id === 'daisy') {
    shape = `<g>
      <circle cx="110" cy="74" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="146" cy="110" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="146" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="74" cy="110" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="110" cy="110" r="20" fill="#F2CA5E" stroke="${INK}" stroke-width="3.4"/>
    </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${ctr.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="66" fill="#F2E8D5"/>
      ${shape}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 hilltop Windmill & Pinwheel meadow stage.
 * @param {{ paletteId?: string, centerId?: string, breezeLevel?: number, spinStep?: number, sceneId?: string }} [opts]
 */
export function renderWindmillHillStageSvg(opts = {}) {
  const {
    paletteId = 'rainbow',
    centerId = 'sun',
    breezeLevel = 2,
    spinStep = 0,
    sceneId = 'breezy_pinwheel_hill',
  } = opts;
  const fid = `p92_stage_${sceneId}_paper`;
  const lvl = Math.max(1, Math.min(3, Number(breezeLevel) || 1));
  const bladeAngle = ((Number(spinStep) || 0) * (25 + lvl * 18)) % 360;
  const skyTop = sceneId === 'golden_breeze_meadow' ? '#FBE8C5' : '#D5EEF8';

  const windSwirls = Array.from({ length: lvl })
    .map((_, i) => {
      const y = 108 + i * 52;
      const x = 110 + i * 44;
      return `<path d="M${x},${y} C${x + 65},${y - 14} ${x + 125},${y + 12} ${x + 184},${y - 4} C${x + 206},${y - 10} ${x + 206},${y - 30} ${x + 186},${y - 28}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.88"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Rüzgâr Değirmeni ve Fırıldak Tepesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p92_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="#FAF6EC"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p92_sky)"/>
      <circle cx="144" cy="94" r="46" fill="#F9DB83" stroke="${INK}" stroke-width="3.5"/>
      ${windSwirls}

      <!-- Rolling Green Hills -->
      <path d="M0,360 Q260,268 540,340 T960,316 L960,540 L0,540 Z" fill="#C4DEB0" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0,418 Q360,368 680,418 T960,404 L960,540 L0,540 Z" fill="#9FC589" stroke="${INK}" stroke-width="3.5"/>

      <!-- Storybook Windmill on Left-Center Hill -->
      <g transform="translate(330, 312)">
        <polygon points="-58,86 -36,-116 36,-116 58,86" fill="#FAF2E4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-48,-112 C-48,-168 48,-168 48,-112 Z" fill="#D96B52" stroke="${INK}" stroke-width="4"/>
        <path d="M-20,86 L-20,28 A20,20 0 0,1 20,28 L20,86 Z" fill="#B98454" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-36" r="16" fill="#8CC5E3" stroke="${INK}" stroke-width="3.2"/>
        <!-- Spinning Windmill Sails -->
        <g transform="translate(0, -104) rotate(${bladeAngle})">
          <g>
            <line x1="-138" y1="0" x2="138" y2="0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
            <line x1="0" y1="-138" x2="0" y2="138" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
            <rect x="26" y="-26" width="102" height="24" rx="6" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
            <rect x="-128" y="2" width="102" height="24" rx="6" fill="#79AD83" stroke="${INK}" stroke-width="3"/>
            <rect x="2" y="26" width="24" height="102" rx="6" fill="#6FA6CE" stroke="${INK}" stroke-width="3"/>
            <rect x="-26" y="-128" width="24" height="102" rx="6" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
            <circle cx="0" cy="0" r="16" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
          </g>
        </g>
      </g>

      <!-- Child's Crafted Pinwheel Standing Tall on Right Meadow -->
      ${drawPinwheelGlyph(paletteId, centerId, 682, 294, 1.85, bladeAngle * 1.4)}

      <!-- Meadow Daisies -->
      <g>
        <circle cx="152" cy="462" r="10" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="152" cy="462" r="4" fill="#F2CA5E"/>
        <circle cx="524" cy="474" r="10" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="524" cy="474" r="4" fill="#F2CA5E"/>
        <circle cx="834" cy="456" r="10" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="834" cy="456" r="4" fill="#F2CA5E"/>
      </g>
    </g>
  </svg>`;
}

export function renderWindmillSceneSvg(sceneId) {
  if (sceneId === 'golden_breeze_meadow') {
    return renderWindmillHillStageSvg({
      sceneId: 'golden_breeze_meadow',
      paletteId: 'sunset',
      centerId: 'star',
      breezeLevel: 3,
      spinStep: 2,
    });
  }
  return renderWindmillHillStageSvg({
    sceneId: 'breezy_pinwheel_hill',
    paletteId: 'rainbow',
    centerId: 'sun',
    breezeLevel: 2,
    spinStep: 1,
  });
}

export function playWindmillBreezeCue(breezeLevel = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const sets = [
      [523.25, 659.25],
      [587.33, 783.99, 880],
      [659.25, 783.99, 1046.5, 1174.66],
    ];
    const notes = sets[Math.max(0, Math.min(2, (breezeLevel || 1) - 1))];
    notes.forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch {
    // Ignore audio errors
  }
}

export function speakWindmillFact(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function exportAllPack92Svgs() {
  const out = {};
  for (const sc of WINDMILL_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderWindmillSceneSvg(sc.id);
  }
  for (const pal of PINWHEEL_PALETTES_4) {
    out[`pinwheel-${pal.id}.svg`] = renderPinwheelDesignSvg(pal.id);
  }
  for (const ctr of PINWHEEL_CENTERS_4) {
    out[`center-${ctr.id}.svg`] = renderPinwheelCenterSvg(ctr.id);
  }
  return out;
}
