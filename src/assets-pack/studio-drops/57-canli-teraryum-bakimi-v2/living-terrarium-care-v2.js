/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 57: CANLI TERARYUM BAKIMI (MAGIC LOOP) UI KİTİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Teraryum Sahnesi (1280×720):
 *       scene_terrarium_sunny_dome, scene_terrarium_firefly_dome
 *   - 4 Dokunsal Bakım Aracı (220×220):
 *       care_watering_can, care_berry_treat, care_gentle_brush, care_music_bell
 *   - 4 Mutlulukla Açan Teraryum Süsü (220×220):
 *       decor_sprout_clover, decor_daisy_cluster, decor_glow_mushroom, decor_golden_rainbow
 * + Yumuşak WebAudio bakım tınısı (playTerrariumCareCue).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const TERRARIUM_SCENES_2 = [
  {
    id: 'scene_terrarium_sunny_dome',
    title: 'Güneşli Çayır Teraryumu',
    subtitle: 'Cam fanus, yosun tepeciği ve güneş ışığı alan canlı bahçe',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_terrarium_firefly_dome',
    title: 'Ateşböcekli Gece Teraryumu',
    subtitle: 'Yıldızlı akşam ışığı ve parlayan ateşböcekleriyle sakin bahçe',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const TERRARIUM_TOOLS_4 = [
  {
    id: 'care_watering_can',
    effect: 'water',
    title: 'Sulama Kabı',
    actionLabel: 'Sula',
    cheerTr: 'Şırıl şırıl! Taze su damlalarıyla teraryumun canlandı!',
    bg: '#EAF4FA',
    accent: '#689EC0',
    width: 220,
    height: 220,
    category: 'tool',
  },
  {
    id: 'care_berry_treat',
    effect: 'treat',
    title: 'Çilekli İkram',
    actionLabel: 'Besle',
    cheerTr: 'Nefis! Boyadığın kahraman tatlı çileği çok sevdi!',
    bg: '#FCEEF1',
    accent: '#D97282',
    width: 220,
    height: 220,
    category: 'tool',
  },
  {
    id: 'care_gentle_brush',
    effect: 'pet',
    title: 'Sihirli Fırça',
    actionLabel: 'Okşa',
    cheerTr: 'Yumuşacık! Kahramanın gülümseyip neşeyle zıpladı!',
    bg: '#FFF6E4',
    accent: '#E2A343',
    width: 220,
    height: 220,
    category: 'tool',
  },
  {
    id: 'care_music_bell',
    effect: 'chime',
    title: 'Müzik Zili',
    actionLabel: 'Şarkı Çal',
    cheerTr: 'Çın-çın! Sihirli melodiyle teraryumda dans başladı!',
    bg: '#F3EEFA',
    accent: '#8E77B8',
    width: 220,
    height: 220,
    category: 'tool',
  },
];

export const TERRARIUM_DECOR_4 = [
  {
    id: 'decor_sprout_clover',
    title: 'Filiz Yonca',
    threshold: 25,
    x: '24%',
    y: '72%',
    accent: '#6F9F7D',
    width: 220,
    height: 220,
    category: 'decor',
  },
  {
    id: 'decor_daisy_cluster',
    title: 'Papatya Demeti',
    threshold: 50,
    x: '76%',
    y: '70%',
    accent: '#E2A343',
    width: 220,
    height: 220,
    category: 'decor',
  },
  {
    id: 'decor_glow_mushroom',
    title: 'Işıltılı Mantar',
    threshold: 75,
    x: '32%',
    y: '46%',
    accent: '#C86D4A',
    width: 220,
    height: 220,
    category: 'decor',
  },
  {
    id: 'decor_golden_rainbow',
    title: 'Mutluluk Gökkuşağı',
    threshold: 100,
    x: '68%',
    y: '34%',
    accent: '#8E77B8',
    width: 220,
    height: 220,
    category: 'decor',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="57" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderTerrariumSceneSvg(sceneId, uid = 'p57_sc') {
  if (sceneId === 'scene_terrarium_firefly_dome') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Ateşböcekli Gece Teraryumu">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E233E"/>
      <stop offset="100%" stop-color="#31395E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_night)"/>
    <path d="M 220 620 V 350 A 420 310 0 0 1 1060 350 V 620 Z" fill="#2A3356" stroke="#D8D2EC" stroke-width="6"/>
    <path d="M 220 550 Q 640 460 1060 550 V 620 H 220 Z" fill="#4C7365" stroke="${INK}" stroke-width="5"/>
    <rect x="176" y="616" width="928" height="58" rx="26" fill="#6F5647" stroke="${INK}" stroke-width="5"/>
    <circle cx="380" cy="280" r="10" fill="#FCE5A2"/>
    <circle cx="880" cy="250" r="12" fill="#FCE5A2"/>
    <circle cx="640" cy="180" r="9" fill="#FCE5A2"/>
    <circle cx="940" cy="400" r="8" fill="#FCE5A2"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Güneşli Çayır Teraryumu">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF4E8"/>
      <stop offset="100%" stop-color="#EFE3D0"/>
    </linearGradient>
    <linearGradient id="${uid}_glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EAF7FA"/>
      <stop offset="100%" stop-color="#FAFBF5"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_room)"/>
    <!-- Glass Terrarium Dome -->
    <path d="M 220 620 V 350 A 420 310 0 0 1 1060 350 V 620 Z" fill="url(#${uid}_glass)" stroke="${INK}" stroke-width="6"/>
    <path d="M 278 296 A 360 250 0 0 1 510 120" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.72"/>
    <!-- Soft meadow moss floor inside dome -->
    <path d="M 220 550 Q 640 456 1060 550 V 620 H 220 Z" fill="#9AC59D" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="640" cy="566" rx="190" ry="30" fill="#82B086" opacity="0.55"/>
    <!-- Warm wooden terrarium base -->
    <rect x="176" y="616" width="928" height="58" rx="26" fill="#CFA178" stroke="${INK}" stroke-width="5"/>
  </g>
</svg>`;
}

export function renderTerrariumToolSvg(toolId, uid = 'p57_tl') {
  const item = TERRARIUM_TOOLS_4.find((t) => t.id === toolId) || TERRARIUM_TOOLS_4[0];
  let glyph = '';

  if (toolId === 'care_berry_treat') {
    glyph = `<path d="M 110 166 C 72 146 66 94 110 86 C 154 94 148 146 110 166 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 92 86 L 110 70 L 128 86 L 110 96 Z" fill="#77A984" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="98" cy="116" r="3.5" fill="#FCE5A2"/><circle cx="122" cy="118" r="3.5" fill="#FCE5A2"/><circle cx="110" cy="138" r="3.5" fill="#FCE5A2"/>`;
  } else if (toolId === 'care_gentle_brush') {
    glyph = `<rect x="64" y="102" width="92" height="28" rx="14" fill="#CFA178" stroke="${INK}" stroke-width="5"/>
      <path d="M 74 130 V 158 M 92 130 V 162 M 110 130 V 164 M 128 130 V 162 M 146 130 V 158" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="146" cy="76" r="10" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>`;
  } else if (toolId === 'care_music_bell') {
    glyph = `<path d="M 110 66 C 84 66 74 96 70 136 H 150 C 146 96 136 66 110 66 Z" fill="#FCE08B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="110" cy="148" r="12" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
      <path d="M 52 94 Q 44 110 52 126 M 168 94 Q 176 110 168 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    glyph = `<rect x="66" y="96" width="76" height="62" rx="16" fill="#73AECF" stroke="${INK}" stroke-width="5"/>
      <path d="M 142 124 L 176 94 L 182 108 L 142 142" fill="#73AECF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 80 96 C 80 68 128 68 128 96" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="182" cy="134" r="6" fill="#B9E1EE" stroke="${INK}" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="20" y="20" width="180" height="180" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
    <rect x="32" y="32" width="156" height="156" rx="24" fill="${item.bg}" stroke="${item.accent}" stroke-width="3.5"/>
    ${glyph}
  </g>
</svg>`;
}

export function renderTerrariumDecorSvg(decorId, uid = 'p57_dc') {
  const item = TERRARIUM_DECOR_4.find((d) => d.id === decorId) || TERRARIUM_DECOR_4[0];
  let glyph = '';

  if (decorId === 'decor_daisy_cluster') {
    glyph = `<circle cx="96" cy="98" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="124" cy="98" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="82" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="114" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="98" r="12" fill="#FCE08B" stroke="${INK}" stroke-width="4"/>
      <line x1="110" y1="130" x2="110" y2="174" stroke="#6F9F7D" stroke-width="6" stroke-linecap="round"/>`;
  } else if (decorId === 'decor_glow_mushroom') {
    glyph = `<rect x="94" y="114" width="32" height="54" rx="14" fill="#FAF2E4" stroke="${INK}" stroke-width="5"/>
      <path d="M 56 120 A 54 48 0 0 1 164 120 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="92" cy="96" r="8" fill="#FFFDF8"/><circle cx="128" cy="100" r="9" fill="#FFFDF8"/>`;
  } else if (decorId === 'decor_golden_rainbow') {
    glyph = `<path d="M 48 148 A 62 62 0 0 1 172 148" fill="none" stroke="#E07A5F" stroke-width="12" stroke-linecap="round"/>
      <path d="M 64 148 A 46 46 0 0 1 156 148" fill="none" stroke="#FCE08B" stroke-width="12" stroke-linecap="round"/>
      <path d="M 80 148 A 30 30 0 0 1 140 148" fill="none" stroke="#81B29A" stroke-width="12" stroke-linecap="round"/>
      <circle cx="52" cy="154" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="168" cy="154" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>`;
  } else {
    glyph = `<line x1="110" y1="106" x2="110" y2="170" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 110 124 Q 68 96 64 124 Q 88 144 110 124 Z" fill="#81B29A" stroke="${INK}" stroke-width="4.8"/>
      <path d="M 110 118 Q 152 90 156 118 Q 132 138 110 118 Z" fill="#9AC59D" stroke="${INK}" stroke-width="4.8"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    ${glyph}
  </g>
</svg>`;
}

export function playTerrariumCareCue(effect = 'water') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      effect === 'water'
        ? [523.25, 659.25, 783.99]
        : effect === 'treat'
          ? [587.33, 739.99, 880]
          : effect === 'pet'
            ? [440, 554.37, 659.25]
            : [659.25, 783.99, 1046.5];
    seq.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK57_LIVING_TERRARIUM = {
  id: '57-canli-teraryum-bakimi-v2',
  title: 'Canlı Teraryum Bakımı (Magic Loop) UI Kiti v2',
  count: 10,
  scenes: TERRARIUM_SCENES_2,
  tools: TERRARIUM_TOOLS_4,
  decors: TERRARIUM_DECOR_4,
  renderTerrariumSceneSvg,
  renderTerrariumToolSvg,
  renderTerrariumDecorSvg,
  playTerrariumCareCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_LIVING_TERRARIUM_PACK57 = PACK57_LIVING_TERRARIUM;
}
