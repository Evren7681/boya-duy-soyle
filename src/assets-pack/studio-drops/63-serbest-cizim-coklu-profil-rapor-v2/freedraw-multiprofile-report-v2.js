/**
 * Boya · Duy · Söyle — Paket 63
 * Serbest Çizim Tuvali, Çoklu Çocuk Profili & Ebeveyn Gelişim Raporu UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Serbest Çizim Ahşap Masası & Kardeş Profilleri Panosu)
 * - 4 adet 320x320 serbest çizim damgası ve fırça aracı (Yıldız, Kalp, Papatya, Gökkuşağı Fırça)
 * - 4 adet 320x320 çoklu profil & gelişim raporu madalyonu
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#EFE7DB',
  red: '#C86D4A',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#B07D56',
  woodLight: '#D8B38E',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

export const FREEDRAW_PROFILE_SCENES_2 = [
  {
    id: 'scene_freedraw_wooden_desk',
    title: 'Serbest Çizim Ahşap Masası',
    subtitle: 'Parmakla veya fareyle çiz, damga bas ve Sergi Duvarına as!',
  },
  {
    id: 'scene_sibling_profiles_board',
    title: 'Kardeş Profilleri & Gelişim Panosu',
    subtitle: 'Her çocuğun kendi masal defteri, çizimleri ve gelişim yıldızları',
  },
];

export const FREEDRAW_TOOLS_4 = [
  {
    id: 'stamp_star_magic',
    stampKey: 'star',
    tr: 'Yıldız Damgası',
    en: 'Star Stamp',
    color: '#F2CC6B',
    bg: '#FFF8E5',
  },
  {
    id: 'stamp_warm_heart',
    stampKey: 'heart',
    tr: 'Kalp Damgası',
    en: 'Heart Stamp',
    color: '#E5989B',
    bg: '#FDEFF0',
  },
  {
    id: 'stamp_daisy_flower',
    stampKey: 'flower',
    tr: 'Papatya Damgası',
    en: 'Daisy Stamp',
    color: '#81B29A',
    bg: '#EDF6F0',
  },
  {
    id: 'tool_rainbow_pencil',
    stampKey: 'brush',
    tr: 'Gökkuşağı Fırçası',
    en: 'Soft Brush',
    color: '#73AECF',
    bg: '#EEF5FA',
  },
];

export const GROWTH_MEDALS_4 = [
  {
    id: 'medal_sibling_stars',
    domainKey: 'family',
    tr: 'Kardeş Yıldızları',
    en: 'Sibling Profiles',
    bg: '#FFF6E4',
    accent: '#F2CC6B',
  },
  {
    id: 'medal_weekly_chart',
    domainKey: 'explorer',
    tr: 'Keşif & Mantık',
    en: 'Explorer & Logic',
    bg: '#EEF5FA',
    accent: '#73AECF',
  },
  {
    id: 'medal_story_voice',
    domainKey: 'language',
    tr: 'Dil & Masal Sesi',
    en: 'Story & Voice',
    bg: '#F4EFFA',
    accent: '#9F86C0',
  },
  {
    id: 'medal_art_gallery',
    domainKey: 'creativity',
    tr: 'Sanat & Yaratıcılık',
    en: 'Art & Creativity',
    bg: '#FCEEE9',
    accent: '#C86D4A',
  },
];

export function renderFreedrawProfileSceneSvg(sceneId, uid = 'p63') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_sibling_profiles_board') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kardeş Profilleri ve Gelişim Panosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_cork" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7ECDC"/>
      <stop offset="100%" stop-color="#EAD8BE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="#FAF7F2"/>
    <!-- Wooden Framed Family Board -->
    <rect x="82" y="62" width="1116" height="596" rx="40" fill="${C.wood}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="114" y="94" width="1052" height="532" rx="28" fill="url(#${uid}_cork)" stroke="${C.ink}" stroke-width="5"/>
    <!-- Three Hanging Sibling Portrait Frames -->
    <rect x="195" y="170" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="310" cy="170" r="14" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="310" cy="276" r="56" fill="#FCEEE9" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="525" y="156" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="640" cy="156" r="14" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="640" cy="262" r="56" fill="#EDF6F0" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="855" y="170" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="970" cy="170" r="14" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="970" cy="276" r="56" fill="#EEF5FA" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Growth Ribbon & Stars -->
    <rect x="250" y="505" width="780" height="58" rx="29" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="272" y="521" width="520" height="26" rx="13" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="860,514 868,530 886,532 872,544 876,560 860,552 844,560 848,544 834,532 852,530" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="930,514 938,530 956,532 942,544 946,560 930,552 914,560 918,544 904,532 922,530" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Serbest Çizim Ahşap Masası">
  <defs>
    ${f}
    <linearGradient id="${uid}_oak" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E8CAA6"/>
      <stop offset="100%" stop-color="#CFA57A"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_oak)"/>
    <!-- Soft Wood Grain Lines -->
    <path d="M0 140 Q420 118 860 148 T1280 132" fill="none" stroke="${C.wood}" stroke-width="4" opacity="0.28"/>
    <path d="M0 595 Q460 572 910 605 T1280 588" fill="none" stroke="${C.wood}" stroke-width="4" opacity="0.28"/>
    <!-- Pinned Watercolor Paper Sheet -->
    <rect x="240" y="88" width="800" height="544" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <!-- Corner Washi Tape Strips -->
    <rect x="212" y="96" width="96" height="28" rx="6" fill="${C.yellow}" opacity="0.85" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-24 260 110)"/>
    <rect x="972" y="96" width="96" height="28" rx="6" fill="${C.green}" opacity="0.85" stroke="${C.ink}" stroke-width="3.5" transform="rotate(24 1020 110)"/>
    <!-- Pastel Pencils Cup Left -->
    <rect x="64" y="340" width="112" height="145" rx="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <rect x="84" y="248" width="18" height="94" rx="6" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="110" y="232" width="18" height="110" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="136" y="252" width="18" height="90" rx="6" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Stamp Palette Right -->
    <circle cx="1160" cy="400" r="64" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="1142" cy="378" r="14" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="1182" cy="382" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="1158" cy="422" r="14" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`;
}

export function renderFreedrawToolSvg(toolId, uid = 'p63t') {
  const tool = FREEDRAW_TOOLS_4.find((t) => t.id === toolId) || FREEDRAW_TOOLS_4[0];
  const f = paperFilter(`${uid}_${tool.id}`);
  let art = '';

  if (tool.id === 'stamp_star_magic') {
    art = `
      <polygon points="160,58 190,122 260,130 208,178 222,248 160,214 98,248 112,178 60,130 130,122" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="142" cy="150" r="6" fill="${C.ink}"/>
      <circle cx="178" cy="150" r="6" fill="${C.ink}"/>
      <path d="M148 168 Q160 180 172 168" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (tool.id === 'stamp_warm_heart') {
    art = `
      <path d="M160 248 C96 202 64 156 64 118 C64 84 92 62 122 62 C142 62 154 74 160 88 C166 74 178 62 198 62 C228 62 256 84 256 118 C256 156 224 202 160 248 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="136" cy="132" r="6" fill="${C.ink}"/>
      <circle cx="184" cy="132" r="6" fill="${C.ink}"/>
      <path d="M146 150 Q160 162 174 150" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (tool.id === 'stamp_daisy_flower') {
    art = `
      <circle cx="160" cy="88" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="232" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="88" cy="160" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="232" cy="160" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="110" cy="110" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="210" cy="110" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="110" cy="210" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="210" cy="210" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="160" r="44" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="146" cy="154" r="5.5" fill="${C.ink}"/>
      <circle cx="174" cy="154" r="5.5" fill="${C.ink}"/>
      <path d="M148 170 Q160 180 172 170" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else {
    art = `
      <!-- Soft Storybook Paintbrush -->
      <path d="M84 236 C74 206 96 184 126 190 L138 202 C142 230 112 248 84 236 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="122" y="168" width="28" height="34" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-45 136 185)"/>
      <path d="M144 156 L222 78 C232 68 248 84 238 94 L160 172 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="96" cy="116" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="222" cy="212" r="16" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${tool.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${tool.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${tool.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderGrowthMedalSvg(medalId, uid = 'p63m') {
  const medal = GROWTH_MEDALS_4.find((m) => m.id === medalId) || GROWTH_MEDALS_4[0];
  const f = paperFilter(`${uid}_${medal.id}`);
  let icon = '';

  if (medal.id === 'medal_sibling_stars') {
    icon = `
      <circle cx="116" cy="156" r="44" fill="${C.pink}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="156" r="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="134" r="50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="144" cy="128" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="128" r="5.5" fill="${C.ink}"/>
      <path d="M148 146 Q160 156 172 146" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (medal.id === 'medal_weekly_chart') {
    icon = `
      <rect x="78" y="182" width="38" height="68" rx="12" fill="${C.green}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="141" y="138" width="38" height="112" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="204" y="96" width="38" height="154" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
      <line x1="62" y1="252" x2="258" y2="252" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  } else if (medal.id === 'medal_story_voice') {
    icon = `
      <path d="M72 108 C108 94 140 100 160 116 C180 100 212 94 248 108 L248 228 C212 214 180 220 160 236 C140 220 108 214 72 228 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="116" x2="160" y2="236" stroke="${C.ink}" stroke-width="5"/>
      <path d="M138 78 Q160 56 182 78" fill="none" stroke="${C.purple}" stroke-width="7" stroke-linecap="round"/>
      <path d="M122 60 Q160 32 198 60" fill="none" stroke="${C.purple}" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    icon = `
      <rect x="74" y="84" width="172" height="152" rx="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="122" cy="134" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M88 216 L142 156 L186 200 L212 174 L236 216 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${medal.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${medal.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${medal.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${icon}
  </g>
</svg>`;
}

export function playStampPopCue(kind = 'star') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const base = kind === 'heart' ? 587.33 : kind === 'flower' ? 523.25 : 659.25;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(base * 1.35, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  } catch {
    // Graceful no-op
  }
}

export const PACK63_FREEDRAW_MULTIPROFILE = {
  id: '63-serbest-cizim-coklu-profil-rapor-v2',
  title: 'Serbest Çizim, Çoklu Çocuk Profili & Gelişim Raporu UI Seti v2',
  scenes: FREEDRAW_PROFILE_SCENES_2,
  tools: FREEDRAW_TOOLS_4,
  medals: GROWTH_MEDALS_4,
};
