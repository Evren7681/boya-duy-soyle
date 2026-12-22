/**
 * Boya · Duy · Söyle — Paket 59
 * Bobo'nun Sabah–Akşam Rutin Panosu & Yıldız Ödülleri UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) rutin panosu & yıldız kutlama sahnesi
 * - 6 adet 320x320 dokunsal günlük rutin madalyonu
 * - 2 adet 320x320 Günün Yıldızı ödül rozeti
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sun: '#F2CC6B',
  coral: '#E07A5F',
  sage: '#81B29A',
  sky: '#73AECF',
  lavender: '#9F86C0',
  wood: '#C59A6F',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.12" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

export const ROUTINE_SCENES_2 = [
  {
    id: 'scene_morning_routine_board',
    title: 'Güneşli Sabah & Gün İçi Rutin Panosu',
    subtitle: 'Her küçük alışkanlıkta bir yıldız parlar',
  },
  {
    id: 'scene_star_reward_celebration',
    title: 'Günün Yıldızı Kutlama Sahnesi',
    subtitle: 'Tüm rutinler tamamlandığında Bobo alkışlar',
  },
];

export const DAILY_ROUTINES_6 = [
  {
    id: 'routine_brush_teeth',
    tr: 'Diş Fırçala',
    en: 'Brush Teeth',
    cheerTr: 'Pırıl pırıl gülüşler! Dişler tertemiz oldu!',
    bg: '#EAF5FA',
    accent: '#73AECF',
    noteFreq: 523.25,
  },
  {
    id: 'routine_wash_hands',
    tr: 'Ellerini Yıka',
    en: 'Wash Hands',
    cheerTr: 'Köpük köpük tertemiz eller, harikasın!',
    bg: '#EEF7F0',
    accent: '#81B29A',
    noteFreq: 587.33,
  },
  {
    id: 'routine_tidy_toys',
    tr: 'Oyuncakları Topla',
    en: 'Tidy Toys',
    cheerTr: 'Oyuncaklar sepetine girdi, oda mis gibi oldu!',
    bg: '#FDF4EA',
    accent: '#E07A5F',
    noteFreq: 659.25,
  },
  {
    id: 'routine_drink_water',
    tr: 'Su İç',
    en: 'Drink Water',
    cheerTr: 'Taze suyla enerji dolduk, afiyet olsun!',
    bg: '#ECF6FA',
    accent: '#5B98AD',
    noteFreq: 698.46,
  },
  {
    id: 'routine_read_book',
    tr: 'Masal Dinle',
    en: 'Read a Story',
    cheerTr: 'Bir masal sayfası daha kalbimizi ısıttı!',
    bg: '#F8EFF6',
    accent: '#9F86C0',
    noteFreq: 783.99,
  },
  {
    id: 'routine_say_thanks',
    tr: 'Teşekkür Et',
    en: 'Say Thank You',
    cheerTr: 'Nazik sözler herkesi gülümsetir!',
    bg: '#FDF7E3',
    accent: '#C86D4A',
    noteFreq: 880.0,
  },
];

export const ROUTINE_BADGES_2 = [
  {
    id: 'badge_daily_star_crown',
    title: 'Günün Yıldız Tacı',
    bg: '#FDF7E3',
    accent: '#F2CC6B',
  },
  {
    id: 'badge_habit_helper_ribbon',
    title: 'Bobo’nun Minik Yardımcısı',
    bg: '#EEF7F0',
    accent: '#81B29A',
  },
];

export function renderRoutineSceneSvg(sceneId, uid = 'p59') {
  const f = paperFilter(`${uid}_${sceneId}`);
  if (sceneId === 'scene_star_reward_celebration') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Günün Yıldızı Kutlama Sahnesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_cel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF4D4"/>
      <stop offset="100%" stop-color="#F7DEC1"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cel)"/>
    <!-- Golden Celebration Rays -->
    <circle cx="640" cy="340" r="245" fill="#FFFDF8" opacity="0.65"/>
    <circle cx="640" cy="340" r="185" fill="${C.sun}" opacity="0.32"/>
    <!-- Big Storybook Star -->
    <polygon points="640,120 698,255 842,268 732,364 766,506 640,432 514,506 548,364 438,268 582,255" fill="${C.sun}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="606" cy="322" r="9" fill="${C.ink}"/>
    <circle cx="674" cy="322" r="9" fill="${C.ink}"/>
    <path d="M616 356 Q640 378 664 356" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Floating Confetti Stars & Hearts -->
    <circle cx="240" cy="195" r="20" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1040" cy="185" r="22" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="285" cy="485" r="18" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="995" cy="475" r="20" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M120 610 Q640 530 1160 610 L1280 720 L0 720 Z" fill="#A5CBA8" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Sabah Rutin Panosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDF4E3"/>
      <stop offset="100%" stop-color="#EFE2CB"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Wooden Storybook Bulletin Frame -->
    <rect x="70" y="64" width="1140" height="592" rx="46" fill="#D5AE82" stroke="${C.ink}" stroke-width="8"/>
    <rect x="104" y="98" width="1072" height="524" rx="34" fill="#FAF6EE" stroke="${C.ink}" stroke-width="5"/>
    <!-- Morning Sun & Evening Moon Header Medallions -->
    <circle cx="220" cy="210" r="54" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M1070 165 A48 48 0 1 0 1070 255 A36 36 0 1 1 1070 165 Z" fill="#E8D8A0" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Ribbon Path connecting 6 Routine Spots -->
    <path d="M220 390 Q430 300 640 390 Q850 480 1060 390" fill="none" stroke="${C.sage}" stroke-width="14" stroke-linecap="round" stroke-dasharray="22 18" opacity="0.65"/>
    <circle cx="260" cy="390" r="24" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="450" cy="348" r="24" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="640" cy="390" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="830" cy="432" r="24" fill="${C.sun}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1020" cy="390" r="24" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`;
}

export function renderRoutineStepSvg(routineId, uid = 'p59r') {
  const item = DAILY_ROUTINES_6.find((r) => r.id === routineId) || DAILY_ROUTINES_6[0];
  const f = paperFilter(`${uid}_${item.id}`);

  let icon = '';
  if (item.id === 'routine_brush_teeth') {
    icon = `<rect x="74" y="162" width="176" height="32" rx="16" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="196" y="122" width="52" height="42" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <line x1="212" y1="124" x2="212" y2="160" stroke="${C.ink}" stroke-width="4"/>
      <line x1="230" y1="124" x2="230" y2="160" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="106" cy="112" r="16" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="142" cy="96" r="11" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'routine_wash_hands') {
    icon = `<ellipse cx="160" cy="186" rx="76" ry="52" fill="#F6C8B8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="122" cy="126" r="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="168" cy="108" r="30" fill="#E3F4FB" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="212" cy="134" r="20" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="144" cy="186" r="5" fill="${C.ink}"/>
      <circle cx="176" cy="186" r="5" fill="${C.ink}"/>
      <path d="M150 202 Q160 212 170 202" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (item.id === 'routine_tidy_toys') {
    icon = `<path d="M84 156 L236 156 L218 242 L102 242 Z" fill="${C.wood}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="104" y="106" width="52" height="50" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="188,92 222,156 154,156" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>`;
  } else if (item.id === 'routine_drink_water') {
    icon = `<path d="M104 92 L216 92 L200 248 L120 248 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M112 146 Q160 134 208 146 L198 242 L122 242 Z" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="144" cy="194" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="194" r="5.5" fill="${C.ink}"/>
      <path d="M150 208 Q160 218 170 208" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (item.id === 'routine_read_book') {
    icon = `<path d="M72 108 Q116 92 160 112 L160 232 Q116 214 72 228 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M248 108 Q204 92 160 112 L160 232 Q204 214 248 228 Z" fill="#FFF7E6" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="204,132 212,152 232,154 216,168 222,188 204,176 186,188 192,168 176,154 196,152" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    icon = `<path d="M160 242 C102 204 74 166 74 128 C74 96 98 76 126 76 C144 76 154 88 160 100 C166 88 176 76 194 76 C222 76 246 96 246 128 C246 166 218 204 160 242 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="140" cy="144" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="144" r="6" fill="${C.ink}"/>
      <path d="M148 164 Q160 176 172 164" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${icon}
  </g>
</svg>`;
}

export function renderRoutineBadgeSvg(badgeId, uid = 'p59b') {
  const item = ROUTINE_BADGES_2.find((b) => b.id === badgeId) || ROUTINE_BADGES_2[0];
  const f = paperFilter(`${uid}_${item.id}`);

  if (item.id === 'badge_habit_helper_ribbon') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="116,184 96,268 142,244 156,274 160,188" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="204,184 224,268 178,244 164,274 160,188" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="160" cy="138" r="74" fill="${C.sage}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="138" r="54" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M132 138 L152 158 L192 118" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Royal Storybook Star Crown -->
    <polygon points="68,224 88,108 134,158 160,84 186,158 232,108 252,224" fill="${C.sun}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="68" y="218" width="184" height="28" rx="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="88" cy="100" r="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="160" cy="76" r="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="232" cy="100" r="12" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`;
}

export function playRoutineStarCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [freq, freq * 1.25].forEach((fVal, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.09;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(fVal, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK59_DAILY_ROUTINES = {
  id: '59-gunluk-rutin-ve-gorev-panosu-v2',
  title: 'Bobo’nun Sabah–Akşam Rutin Panosu & Yıldız Ödülleri UI Seti v2',
  scenes: ROUTINE_SCENES_2,
  routines: DAILY_ROUTINES_6,
  badges: ROUTINE_BADGES_2,
};
