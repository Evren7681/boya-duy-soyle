// Paket 102 — Sabun Baloncuğu Bahçesi & Gökkuşağı Çubuğu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 bubble garden scenes,
// 4 bubble wand shapes, 4 iridescent pastel bubble tints, WebAudio bubble pops & TR/EN speech.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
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

export const BUBBLE_SCENES_2 = [
  {
    id: 'daisy_bubble_lawn',
    titleTr: 'Güneşli Papatya Baloncuk Bahçesi',
    titleEn: 'Sunny Daisy Bubble Garden',
    subtitleTr: 'Baloncuk çubuğunu seç, üfle ve gökyüzünde süzülen baloncukları pıt diye patlat!',
  },
  {
    id: 'pastel_twilight_bubbles',
    titleTr: 'Pastel Akşamüstü Baloncuk Çayırı',
    titleEn: 'Pastel Twilight Bubble Lawn',
    subtitleTr: 'Gökkuşağı parıltılı sabun baloncukları bahçede sessizce dans ediyor!',
  },
];

export const BUBBLE_WANDS_4 = [
  {
    id: 'star_wand',
    nameTr: 'Yıldız Çubuğu',
    nameEn: 'Star Wand',
    handleColor: '#E6B64E',
    lineTr: 'Yıldız çubuğundan gökyüzüne parıldayan baloncuklar uçuyor!',
    lineEn: 'Sparkling soap bubbles float into the sky from the star wand!',
  },
  {
    id: 'heart_wand',
    nameTr: 'Kalp Çubuğu',
    nameEn: 'Heart Wand',
    handleColor: '#DC847C',
    lineTr: 'Sevgi dolu kalp çubuğu sıcacık pembe baloncuklar üflüyor!',
    lineEn: 'The sweet heart wand blows gentle rosy bubbles across the lawn!',
  },
  {
    id: 'flower_wand',
    nameTr: 'Çiçek Çubuğu',
    nameEn: 'Flower Wand',
    handleColor: '#79AD83',
    lineTr: 'Papatya çiçek çubuğundan bahar kokulu baloncuklar yükseliyor!',
    lineEn: 'Spring bubbles drift upward from the daisy flower wand!',
  },
  {
    id: 'giant_hoop',
    nameTr: 'Dev Halka',
    nameEn: 'Giant Hoop',
    handleColor: '#5E9EB8',
    lineTr: 'Dev halkadan kocaman, rengârenk gökkuşağı baloncukları çıktı!',
    lineEn: 'Huge rainbow bubbles float gently out of the giant hoop!',
  },
];

export const BUBBLE_TINTS_4 = [
  { id: 'pearl_rainbow', nameTr: 'İnci Gökkuşağı', nameEn: 'Pearl Rainbow', fill: '#DDF1FA', rim: '#F2B8B5' },
  { id: 'lavender_mist', nameTr: 'Lavanta Esintisi', nameEn: 'Lavender Mist', fill: '#EAE2F8', rim: '#A58CD4' },
  { id: 'lemon_glow', nameTr: 'Limon Işıltısı', nameEn: 'Lemon Glow', fill: '#FDF6CC', rim: '#EAB84A' },
  { id: 'coral_shimmer', nameTr: 'Mercan Pırıltısı', nameEn: 'Coral Shimmer', fill: '#FCE7E2', rim: '#DC847C' },
];

function drawWand(wandId, cx, cy, scale = 1) {
  const w = BUBBLE_WANDS_4.find((x) => x.id === wandId) || BUBBLE_WANDS_4[0];
  let head = `<circle cx="0" cy="-26" r="34" fill="none" stroke="${w.handleColor}" stroke-width="11"/>
              <circle cx="0" cy="-26" r="34" fill="none" stroke="${INK}" stroke-width="3.2"/>`;
  if (wandId === 'star_wand') {
    head = `<polygon points="0,-64 11,-38 38,-36 17,-18 24,8 0,-7 -24,8 -17,-18 -38,-36 -11,-38" fill="#FFFDF8" stroke="${w.handleColor}" stroke-width="8" stroke-linejoin="round"/>
            <polygon points="0,-64 11,-38 38,-36 17,-18 24,8 0,-7 -24,8 -17,-18 -38,-36 -11,-38" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else if (wandId === 'heart_wand') {
    head = `<path d="M0,4 C-44,-22 -44,-60 -16,-60 C-4,-60 0,-46 0,-46 C0,-46 4,-60 16,-60 C44,-60 44,-22 0,4 Z" fill="#FFFDF8" stroke="${w.handleColor}" stroke-width="8" stroke-linejoin="round"/>
            <path d="M0,4 C-44,-22 -44,-60 -16,-60 C-4,-60 0,-46 0,-46 C0,-46 4,-60 16,-60 C44,-60 44,-22 0,4 Z" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  } else if (wandId === 'flower_wand') {
    head = `<circle cx="0" cy="-54" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="24" cy="-34" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="16" cy="-8" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="-16" cy="-8" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="-24" cy="-34" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="0" cy="-28" r="16" fill="${w.handleColor}" stroke="${INK}" stroke-width="2.8"/>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-7" y="4" width="14" height="68" rx="7" fill="${w.handleColor}" stroke="${INK}" stroke-width="3.2"/>
    ${head}
  </g>`;
}

function drawBubbleCluster(tintId, wandId, bubbleTick = 0, popped = false) {
  const tint = BUBBLE_TINTS_4.find((t) => t.id === tintId) || BUBBLE_TINTS_4[0];
  const spots = [
    [435, 310, 44],
    [545, 225, 62],
    [685, 265, 52],
    [790, 175, 74],
    [930, 240, 56],
    [1045, 165, 48],
    [615, 130, 40],
    [875, 350, 38],
  ];
  return spots
    .map(([x, y, r], i) => {
      const dx = (((i + bubbleTick) % 3) - 1) * 14;
      const dy = (((i * 2 + bubbleTick) % 3) - 1) * 12;
      const bx = x + dx;
      const by = y + dy;
      const br = wandId === 'giant_hoop' ? r * 1.15 : r;
      if (popped && i % 2 === 0) {
        return `<g transform="translate(${bx},${by})">
          <circle cx="0" cy="0" r="${(br * 0.65).toFixed(1)}" fill="none" stroke="${tint.rim}" stroke-width="3" stroke-dasharray="7 7"/>
          <circle cx="-16" cy="-14" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>
          <circle cx="18" cy="10" r="4" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>
        </g>`;
      }
      return `<g transform="translate(${bx},${by})">
        <circle cx="0" cy="0" r="${br.toFixed(1)}" fill="${tint.fill}" fill-opacity="0.72" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="0" cy="0" r="${(br - 5).toFixed(1)}" fill="none" stroke="${tint.rim}" stroke-width="3.2" opacity="0.8"/>
        <path d="M${(-br * 0.52).toFixed(1)},${(-br * 0.2).toFixed(1)} A${(br * 0.56).toFixed(1)},${(br * 0.56).toFixed(1)} 0 0,1 ${(-br * 0.1).toFixed(1)},${(-br * 0.56).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
      </g>`;
    })
    .join('');
}

/**
 * @param {{ wandId?: string, tintId?: string, bubbleTick?: number, popped?: boolean, blownCount?: number, twilight?: boolean }} [opts]
 */
export function renderBubbleGardenStageSvg(opts = {}) {
  const wand = BUBBLE_WANDS_4.find((w) => w.id === opts.wandId) || BUBBLE_WANDS_4[0];
  const tint = BUBBLE_TINTS_4.find((t) => t.id === opts.tintId) || BUBBLE_TINTS_4[0];
  const bubbleTick = typeof opts.bubbleTick === 'number' ? opts.bubbleTick : 0;
  const popped = Boolean(opts.popped);
  const blownCount = typeof opts.blownCount === 'number' ? opts.blownCount : 0;
  const twilight = Boolean(opts.twilight);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sabun Baloncuğu Bahçesi Sahnesi">
    <defs>${paperFilterDef('p102_stage_paper')}</defs>
    <g filter="url(#p102_stage_paper)">
      <rect width="1280" height="720" fill="${twilight ? '#F5E4EC' : '#E3F3FB'}"/>

      <!-- Soft Garden Meadow & Daisies -->
      <path d="M0,520 Q340,468 680,515 T1280,492 L1280,720 L0,720 Z" fill="#A3C997" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,600 Q440,560 880,605 T1280,588 L1280,720 L0,720 Z" fill="#89B67F" stroke="${INK}" stroke-width="3.4"/>

      <!-- Meadow Daisies -->
      <g transform="translate(860,605)">
        <circle cx="0" cy="0" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="0" cy="0" r="6" fill="#F2C85B"/>
      </g>
      <g transform="translate(1030,575)">
        <circle cx="0" cy="0" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="0" cy="0" r="7" fill="#F2C85B"/>
      </g>
      <g transform="translate(1150,625)">
        <circle cx="0" cy="0" r="13" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="0" cy="0" r="5.5" fill="#F2C85B"/>
      </g>

      <!-- Bobo Blowing Bubbles on Left -->
      <g transform="translate(215,495)">
        <circle cx="-26" cy="-58" r="14" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="26" cy="-58" r="14" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
        <ellipse cx="0" cy="24" rx="42" ry="48" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="30" rx="26" ry="30" fill="#F6E5CB"/>
        <circle cx="0" cy="-28" r="36" fill="#C98A5B" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="-18" rx="16" ry="12" fill="#F6E5CB"/>
        <circle cx="-11" cy="-34" r="3.8" fill="${INK}"/>
        <circle cx="11" cy="-34" r="3.8" fill="${INK}"/>
        <circle cx="0" cy="-22" r="4.5" fill="${INK}"/>
        <circle cx="8" cy="-12" r="4.5" fill="#DC847C" stroke="${INK}" stroke-width="2"/>
        <!-- Bubble Jar Beside Bobo -->
        <rect x="-112" y="12" width="54" height="62" rx="14" fill="#5E9EB8" stroke="${INK}" stroke-width="3.2"/>
        <rect x="-104" y="28" width="38" height="24" rx="8" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
      </g>

      <!-- Active Bubble Wand Held by Bobo -->
      ${drawWand(wand.id, 330, 445, 1.05)}

      <!-- Floating Iridescent Soap Bubbles -->
      ${drawBubbleCluster(tint.id, wand.id, bubbleTick, popped)}

      <!-- Info Plaque -->
      <g transform="translate(46,44)">
        <rect x="0" y="0" width="356" height="86" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${escapeXml(wand.nameTr)}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${escapeXml(tint.nameTr)} · Üfleme ${blownCount}</text>
      </g>
    </g>
  </svg>`;
}

export function renderBubbleSceneSvg(sceneId) {
  if (sceneId === 'pastel_twilight_bubbles') {
    return renderBubbleGardenStageSvg({
      wandId: 'giant_hoop',
      tintId: 'lavender_mist',
      bubbleTick: 2,
      popped: false,
      blownCount: 4,
      twilight: true,
    });
  }
  return renderBubbleGardenStageSvg({
    wandId: 'star_wand',
    tintId: 'pearl_rainbow',
    bubbleTick: 1,
    popped: false,
    blownCount: 2,
    twilight: false,
  });
}

export function renderBubbleWandCardSvg(wandId) {
  const w = BUBBLE_WANDS_4.find((x) => x.id === wandId) || BUBBLE_WANDS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(w.nameTr)}">
    <defs>${paperFilterDef(`p102_w_${w.id}_paper`)}</defs>
    <g filter="url(#p102_w_${w.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      ${drawWand(w.id, 110, 126, 1.15)}
    </g>
  </svg>`;
}

export function renderBubbleTintCardSvg(tintId) {
  const t = BUBBLE_TINTS_4.find((x) => x.id === tintId) || BUBBLE_TINTS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(t.nameTr)}">
    <defs>${paperFilterDef(`p102_t_${t.id}_paper`)}</defs>
    <g filter="url(#p102_t_${t.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="96" cy="116" r="56" fill="${t.fill}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="96" cy="116" r="48" fill="none" stroke="${t.rim}" stroke-width="4.5"/>
      <circle cx="154" cy="70" r="24" fill="${t.fill}" stroke="${INK}" stroke-width="3"/>
      <path d="M68,94 A38,38 0 0,1 96,74" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    </g>
  </svg>`;
}

export function playBubblePopCue(isPop = false, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = isPop ? [680, 920] : [440, 554.37, 659.25, 880];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.065;
      osc.frequency.setValueAtTime(f, t);
      if (isPop) osc.frequency.exponentialRampToValueAtTime(f * 1.35, t + 0.08);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 800);
  } catch {
    // WebAudio unavailable
  }
}

export function speakBubbleGardenLine(wandId, tintId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const w = BUBBLE_WANDS_4.find((x) => x.id === wandId) || BUBBLE_WANDS_4[0];
  const t = BUBBLE_TINTS_4.find((x) => x.id === tintId) || BUBBLE_TINTS_4[0];
  const text = lang === 'en' ? `${t.nameEn}! ${w.lineEn}` : `${t.nameTr}! ${w.lineTr}`;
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

export function exportAllBubbleGardenSvgs() {
  const items = [];
  for (const s of BUBBLE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderBubbleSceneSvg(s.id),
    });
  }
  for (const w of BUBBLE_WANDS_4) {
    items.push({
      filename: `wand_${w.id}.svg`,
      category: 'bubble_wand',
      label: w.nameTr,
      svg: renderBubbleWandCardSvg(w.id),
    });
  }
  for (const t of BUBBLE_TINTS_4) {
    items.push({
      filename: `tint_${t.id}.svg`,
      category: 'bubble_tint',
      label: t.nameTr,
      svg: renderBubbleTintCardSvg(t.id),
    });
  }
  return items;
}
