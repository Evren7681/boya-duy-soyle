/**
 * Boya · Duy · Söyle — Paket 47: Uyku, Nefes & Akşam Sakinlik Köşesi UI Seti v2
 * Art Bible: #3D322C organik kontur, kâğıt greni filtresi, 5.2sn nefes ritmi ve sıcak gece paleti.
 * 10 bağımsız UI SVG (2 16:9 Sakinlik Sahnesi + 4 Uyku Ritüeli Adımı + 2 Nefes Rehberi + 2 Ninni/Fener Bileşeni).
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" seed="47" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const CALM_BACKDROPS_2 = [
  {
    id: 'calm_starry_bedroom',
    tr: 'Yıldızlı Masal Yatak Odası',
    en: 'Starry Storybook Bedroom',
    descTr: 'Kısık amber abajur, pencereden bakan hilal ve sıcacık yorgan',
  },
  {
    id: 'calm_cloud_sanctuary',
    tr: 'Bulutlu Nefes Bahçesi',
    en: 'Cloud Breathing Sanctuary',
    descTr: 'Yumuşak lavanta bulutları ve ağır ağır süzülen ateşböcekleri',
  },
];

export const BEDTIME_STEPS_4 = [
  { id: 'step_cozy_pajama', tr: 'Pijamaları Giy', en: 'Cozy Pajamas', cueTr: 'Yumuşacık yıldızlı pijama hazır!' },
  { id: 'step_brush_sparkle', tr: 'Dişleri Fırçala', en: 'Brush Teeth', cueTr: 'İnci gibi tertemiz gülümseme!' },
  { id: 'step_dim_lantern', tr: 'Işığı Kıs', en: 'Dim the Lantern', cueTr: 'Oda tatlı bir akşam ışığına büründü.' },
  { id: 'step_goodnight_hug', tr: 'İyi Geceler Sarılması', en: 'Goodnight Hug', cueTr: 'Tatlı düşler seni bekliyor.' },
];

export const BREATH_GUIDES_2 = [
  { id: 'breath_moon_balloon', tr: '5.2sn Nefes Balonu', en: '5.2s Breathing Moon Balloon' },
  { id: 'breath_warm_lantern', tr: 'Sakin Nefes Feneri', en: 'Calm Breathing Lantern' },
];

export const LULLABY_WIDGETS_2 = [
  { id: 'widget_lullaby_music_box', tr: 'Ninni Müzik Kutusu', en: 'Lullaby Music Box' },
  { id: 'widget_firefly_sleep_jar', tr: 'Ateşböceği Uyku Kavanozu', en: 'Firefly Sleep Jar' },
];

export function renderCalmBackdropSvg(backdropId, uid = 'p47') {
  const fId = `${uid}_${backdropId}_paper`;
  const gSky = `${uid}_${backdropId}_sky`;

  if (backdropId === 'calm_starry_bedroom') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${backdropId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gSky}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#292B47"/>
          <stop offset="100%" stop-color="#3E3B63"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#${gSky})"/>
      <g filter="url(#${fId})">
        <!-- Arched Night Window -->
        <path d="M128 370 L128 190 A120 120 0 0 1 368 190 L368 370 Z" fill="#1D2038" stroke="${INK}" stroke-width="6"/>
        <path d="M262 128 A42 42 0 1 0 304 196 A32 32 0 1 1 262 128 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="4"/>
        <circle cx="196" cy="170" r="4.5" fill="#FFF7D6"/>
        <circle cx="218" cy="242" r="3.5" fill="#FFF7D6"/>
        <circle cx="316" cy="248" r="4" fill="#FFF7D6"/>
        <line x1="248" y1="74" x2="248" y2="370" stroke="${INK}" stroke-width="5"/>
        <line x1="128" y1="240" x2="368" y2="240" stroke="${INK}" stroke-width="5"/>
        <!-- Warm Nightstand Lamp (Right) -->
        <circle cx="1060" cy="256" r="144" fill="#F8D286" opacity="0.18"/>
        <path d="M1006 278 L1030 202 L1090 202 L1114 278 Z" fill="#F6D587" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="1048" y="278" width="24" height="104" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
        <rect x="978" y="382" width="164" height="170" rx="20" fill="#9E7354" stroke="${INK}" stroke-width="5.5"/>
        <!-- Cozy Storybook Bed -->
        <rect x="336" y="424" width="596" height="162" rx="34" fill="#B58A63" stroke="${INK}" stroke-width="6"/>
        <rect x="372" y="394" width="156" height="72" rx="28" fill="#FFF7EB" stroke="${INK}" stroke-width="5"/>
        <path d="M472 418 Q686 382 912 424 L912 560 Q686 576 472 560 Z" fill="#8C7EB5" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="576" cy="482" r="10" fill="#F6D884" opacity="0.8"/>
        <circle cx="708" cy="464" r="10" fill="#F6D884" opacity="0.8"/>
        <circle cx="826" cy="496" r="10" fill="#F6D884" opacity="0.8"/>
        <!-- Wooden Floor -->
        <rect x="0" y="576" width="1280" height="144" fill="#634B3D" stroke="${INK}" stroke-width="5"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${backdropId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gSky}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#272A48"/>
        <stop offset="100%" stop-color="#4A4573"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gSky})"/>
    <g filter="url(#${fId})">
      <circle cx="244" cy="134" r="5" fill="#FFF7D6"/>
      <circle cx="520" cy="96" r="4.5" fill="#FFF7D6"/>
      <circle cx="944" cy="118" r="5.5" fill="#FFF7D6"/>
      <circle cx="1120" cy="212" r="4" fill="#FFF7D6"/>
      <circle cx="640" cy="316" r="184" fill="#F8DE8C" opacity="0.1"/>
      <path d="M120 620 C40 620 26 510 112 486 C126 392 246 356 322 414 C382 346 520 364 556 446 C648 450 676 556 602 616 Z" fill="#6D6699" stroke="${INK}" stroke-width="5"/>
      <path d="M680 636 C610 636 594 532 674 510 C686 418 810 384 888 438 C948 374 1094 388 1134 470 C1222 476 1252 576 1180 634 Z" fill="#8177AB" stroke="${INK}" stroke-width="5"/>
    </g>
  </svg>`;
}

export function renderBedtimeStepSvg(stepId, uid = 'p47') {
  const fId = `${uid}_${stepId}_paper`;
  const gBg = `${uid}_${stepId}_bg`;
  let inner = '';

  if (stepId === 'step_cozy_pajama') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F6F2FC"/>
          <stop offset="100%" stop-color="#DDD4F0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M72 68 L94 56 L126 56 L148 68 L170 98 L148 112 L140 98 L140 162 L80 162 L80 98 L72 112 L50 98 Z" fill="#9A8AC4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="110" y1="68" x2="110" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="94" cy="108" r="7" fill="#F8DE8C"/>
        <circle cx="126" cy="132" r="7" fill="#F8DE8C"/>
      </g>`;
  } else if (stepId === 'step_brush_sparkle') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D4EBF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})" transform="translate(110 112) rotate(-28)">
        <rect x="-70" y="-8" width="136" height="18" rx="9" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
        <rect x="24" y="-30" width="42" height="22" rx="7" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        <path d="M22 -30 C30 -44 52 -46 62 -32 Z" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
      </g>
      <circle cx="66" cy="70" r="7" fill="#F8DE8C" stroke="${INK}" stroke-width="2.5"/>`;
  } else if (stepId === 'step_dim_lantern') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF0"/>
          <stop offset="100%" stop-color="#F5DFAC"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M88 54 Q110 34 132 54" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="74" y="54" width="72" height="14" rx="7" fill="#C99663" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="110" cy="114" rx="44" ry="48" fill="#F6D07C" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="110" cy="114" rx="20" ry="44" fill="#FCE8B2" opacity="0.7"/>
        <rect x="78" y="158" width="64" height="14" rx="7" fill="#C99663" stroke="${INK}" stroke-width="4"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF8F5"/>
          <stop offset="100%" stop-color="#F4DFD8"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M110 158 C70 130 52 102 58 80 C64 58 92 56 110 78 C128 56 156 58 162 80 C168 102 150 130 110 158 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M98 92 A18 18 0 1 0 118 118 A13 13 0 1 1 98 92 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="3"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${stepId}">${inner}</svg>`;
}

export function renderBreathGuideSvg(guideId, uid = 'p47') {
  const fId = `${uid}_${guideId}_paper`;
  const gOrb = `${uid}_${guideId}_orb`;

  if (guideId === 'breath_moon_balloon') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360" role="img" aria-label="${guideId}">
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gOrb}" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#FCEBB6"/>
          <stop offset="100%" stop-color="#E7B96E"/>
        </radialGradient>
      </defs>
      <g filter="url(#${fId})">
        <circle cx="160" cy="148" r="118" fill="#F8DE8C" opacity="0.2"/>
        <circle cx="160" cy="148" r="92" fill="url(#${gOrb})" stroke="${INK}" stroke-width="6"/>
        <path d="M130 144 Q142 154 154 144" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M168 144 Q180 154 192 144" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M150 166 Q160 176 170 166" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="122" cy="160" r="8" fill="#EA9AB2" opacity="0.6"/>
        <circle cx="198" cy="160" r="8" fill="#EA9AB2" opacity="0.6"/>
        <path d="M148 240 L172 240 L164 256 L156 256 Z" fill="#C86D4A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M160 256 Q142 296 164 336" fill="none" stroke="#F6E5C5" stroke-width="4.5" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360" role="img" aria-label="${guideId}">
    <defs>
      ${paperFilter(fId)}
      <radialGradient id="${gOrb}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#FCE7A9"/>
        <stop offset="100%" stop-color="#E2A463"/>
      </radialGradient>
    </defs>
    <g filter="url(#${fId})">
      <line x1="160" y1="14" x2="160" y2="74" stroke="#F6E5C5" stroke-width="5" stroke-linecap="round"/>
      <rect x="116" y="72" width="88" height="20" rx="10" fill="#B68557" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="160" cy="186" rx="88" ry="96" fill="url(#${gOrb})" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="160" cy="186" rx="44" ry="92" fill="none" stroke="${INK}" stroke-width="3.5" opacity="0.35"/>
      <rect x="122" y="278" width="76" height="20" rx="10" fill="#B68557" stroke="${INK}" stroke-width="4.5"/>
      <path d="M160 298 L160 338" stroke="#E07A5F" stroke-width="8" stroke-linecap="round"/>
    </g>
  </svg>`;
}

export function renderLullabyWidgetSvg(widgetId, uid = 'p47') {
  const fId = `${uid}_${widgetId}_paper`;
  const gBg = `${uid}_${widgetId}_bg`;

  if (widgetId === 'widget_lullaby_music_box') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#3E3B63"/>
          <stop offset="100%" stop-color="#282646"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="376" height="256" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="96" y="120" width="208" height="106" rx="22" fill="#D5A679" stroke="${INK}" stroke-width="5.5"/>
        <rect x="116" y="138" width="168" height="70" rx="14" fill="#F6E5C5" stroke="${INK}" stroke-width="4"/>
        <circle cx="200" cy="173" r="22" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
        <path d="M304 166 L340 166 L340 144" fill="none" stroke="#F2CC6B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="200" cy="76" r="22" fill="#F8DE8C" stroke="${INK}" stroke-width="4"/>
        <circle cx="144" cy="84" r="6" fill="#FFF7D6"/>
        <circle cx="256" cy="80" r="7" fill="#FFF7D6"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280" role="img" aria-label="${widgetId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#303559"/>
        <stop offset="100%" stop-color="#1E223B"/>
      </linearGradient>
    </defs>
    <rect x="12" y="12" width="376" height="256" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      <rect x="150" y="42" width="100" height="24" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
      <rect x="124" y="66" width="152" height="172" rx="38" fill="#89B4CE" fill-opacity="0.28" stroke="#E8F1F7" stroke-width="5"/>
      <circle cx="176" cy="128" r="14" fill="#FCE59B" opacity="0.85"/>
      <circle cx="226" cy="166" r="12" fill="#FCE59B" opacity="0.85"/>
      <circle cx="186" cy="196" r="10" fill="#FCE59B" opacity="0.75"/>
      <circle cx="218" cy="112" r="8" fill="#FCE59B" opacity="0.75"/>
    </g>
  </svg>`;
}

export function playLullabyChime() {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [392.0, 493.88, 587.33, 493.88].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.24);
      gain.gain.setValueAtTime(0.001, now + i * 0.24);
      gain.gain.linearRampToValueAtTime(0.06, now + i * 0.24 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.24 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.24);
      osc.stop(now + i * 0.24 + 0.58);
    });
    setTimeout(() => ctx.close().catch(() => {}), 1800);
  } catch {
    // Sessiz devam
  }
}

if (typeof window !== 'undefined') {
  window.BDS_BEDTIME_SANCTUARY_PACK47 = {
    CALM_BACKDROPS_2,
    BEDTIME_STEPS_4,
    BREATH_GUIDES_2,
    LULLABY_WIDGETS_2,
    renderCalmBackdropSvg,
    renderBedtimeStepSvg,
    renderBreathGuideSvg,
    renderLullabyWidgetSvg,
    playLullabyChime,
  };
}
