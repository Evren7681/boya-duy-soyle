// Paket 80: Minik Denizaltı & Mercan Müzesi UI Seti v2 (10 Art Bible SVG + Canlı Lomboz Dalış Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sakin lagün ve mercan pastel guaj paleti

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="80" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

export const SUB_SCENES_2 = [
  {
    id: 'scene_coral_porthole_sub',
    tr: 'Sarı Denizaltı Mercan Bahçesi',
    en: 'Yellow Submarine Coral Garden',
  },
  {
    id: 'scene_glowing_deep_lagoon',
    tr: 'Işıltılı Derin Lagün',
    en: 'Glowing Deep Lagoon',
  },
];

export const OCEAN_WONDERS_4 = [
  {
    id: 'sea_glowing_jelly',
    tr: 'Işıltılı Denizanası',
    en: 'Glowing Jellyfish',
    depthId: 'depth_twilight_glow',
    factTr: 'Işıltılı denizanası derin sularda yumuşak bir fener gibi parlar!',
    factEn: 'The glowing jellyfish floats like a soft lantern in the deep sea!',
    accent: '#9B82C4',
  },
  {
    id: 'sea_smiling_seahorse',
    tr: 'Gülümseyen Denizatı',
    en: 'Smiling Seahorse',
    depthId: 'depth_coral_garden',
    factTr: 'Minik denizatı kıvrık kuyruğuyla mercan dallarına nazikçe tutunur!',
    factEn: 'The tiny seahorse curls its tail gently around coral branches!',
    accent: '#E08B5A',
  },
  {
    id: 'sea_pearl_clam',
    tr: 'İncili İstiridye',
    en: 'Pearl Clam',
    depthId: 'depth_coral_garden',
    factTr: 'İstiridye kabuğunun içinde ay ışığı gibi parlak bir inci saklar!',
    factEn: 'Inside the seashell rests a shiny pearl glowing like moonlight!',
    accent: '#D9A756',
  },
  {
    id: 'sea_gentle_turtle',
    tr: 'Dost Deniz Kaplumbağası',
    en: 'Gentle Sea Turtle',
    depthId: 'depth_sunny_surface',
    factTr: 'Deniz kaplumbağası güneşli dalgalarda sakin sakin yüzer!',
    factEn: 'The friendly sea turtle swims calmly through sunny ocean waves!',
    accent: '#558B65',
  },
];

export const SUB_DEPTHS_4 = [
  {
    id: 'depth_sunny_surface',
    tr: 'Güneşli Yüzey',
    en: 'Sunny Surface',
    waterTop: '#8BC4DC',
    waterBot: '#68AAC8',
  },
  {
    id: 'depth_coral_garden',
    tr: 'Mercan Bahçesi',
    en: 'Coral Garden',
    waterTop: '#5E9EBD',
    waterBot: '#467FA0',
  },
  {
    id: 'depth_twilight_glow',
    tr: 'Işıltılı Derinlik',
    en: 'Glowing Deep',
    waterTop: '#3B5F88',
    waterBot: '#294266',
  },
  {
    id: 'depth_museum_log',
    tr: 'Mercan Müzesi',
    en: 'Coral Museum',
    waterTop: '#6BA7BE',
    waterBot: '#4D869E',
  },
];

export function renderSubmarineSceneSvg(sceneId = 'scene_coral_porthole_sub', uid = 'sub80_sc') {
  const isDeep = sceneId === 'scene_glowing_deep_lagoon';
  const top = isDeep ? '#3B5F88' : '#7DBBD6';
  const bot = isDeep ? '#284163' : '#5394B5';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${top}"/>
      <rect y="180" width="640" height="180" fill="${bot}"/>
      <!-- Soft bubbles -->
      <circle cx="118" cy="96" r="10" fill="#FFFDF9" opacity="0.45" stroke="${INK}" stroke-width="2"/>
      <circle cx="140" cy="70" r="6" fill="#FFFDF9" opacity="0.55" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="516" cy="88" r="11" fill="#FFFDF9" opacity="0.45" stroke="${INK}" stroke-width="2"/>
      <!-- Sandy sea floor & gentle corals -->
      <path d="M0 296 Q170 264 340 296 T640 282 V360 H0 Z" fill="#E8CFA7" stroke="${INK}" stroke-width="3.2"/>
      <path d="M72 296 C64 258 46 244 54 226 C66 234 74 252 78 272 C84 246 98 232 108 242 C100 260 92 276 92 296 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2.8"/>
      <path d="M530 294 C520 256 508 236 520 222 C532 234 538 254 540 272 C550 244 568 234 574 246 C564 264 556 278 556 294 Z" fill="#7AB08B" stroke="${INK}" stroke-width="2.8"/>
      <!-- Cute yellow wooden-porthole submarine -->
      <rect x="260" y="102" width="44" height="36" rx="12" fill="#E6B64E" stroke="${INK}" stroke-width="3.2"/>
      <path d="M282 102 V80 H304" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="290" cy="176" rx="116" ry="54" fill="#F2C864" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="250" cy="176" r="22" fill="#CFE7F5" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="316" cy="176" r="22" fill="#CFE7F5" stroke="${INK}" stroke-width="3.2"/>
      <rect x="156" y="160" width="20" height="32" rx="8" fill="#C86D4A" stroke="${INK}" stroke-width="3"/>
      <!-- Warm headlamp cone -->
      <polygon points="404,168 560,118 560,234" fill="#FCE7A2" opacity="${isDeep ? '0.45' : '0.28'}"/>
    </g>
  </svg>`;
}

export function renderOceanWonderSvg(wonderId = 'sea_glowing_jelly', uid = 'sub80_w') {
  const w = OCEAN_WONDERS_4.find((item) => item.id === wonderId) || OCEAN_WONDERS_4[0];
  let body = '';
  if (w.id === 'sea_glowing_jelly') {
    body = `
      <path d="M58 104 A42 40 0 0 1 142 104 Z" fill="#C5B0E6" stroke="${INK}" stroke-width="3.4"/>
      <path d="M72 104 Q66 132 74 156" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M92 104 Q98 134 90 162" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M110 104 Q104 134 112 162" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M128 104 Q134 130 126 156" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="86" cy="86" r="4" fill="${INK}"/><circle cx="114" cy="86" r="4" fill="${INK}"/>
      <path d="M94 94 Q100 100 106 94" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    `;
  } else if (w.id === 'sea_smiling_seahorse') {
    body = `
      <path d="M108 54 C84 54 74 74 84 96 C92 114 114 122 108 146 C104 162 84 164 82 150 C80 140 92 138 94 146" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
      <path d="M108 54 C84 54 74 74 84 96 C92 114 114 122 108 146 C104 162 84 164 82 150 C80 140 92 138 94 146" fill="none" stroke="#E89C68" stroke-width="12" stroke-linecap="round"/>
      <circle cx="102" cy="72" r="18" fill="#E89C68" stroke="${INK}" stroke-width="3.2"/>
      <rect x="114" y="70" width="22" height="10" rx="5" fill="#E89C68" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="104" cy="68" r="3.5" fill="${INK}"/>
    `;
  } else if (w.id === 'sea_pearl_clam') {
    body = `
      <path d="M46 116 C54 68 146 68 154 116 Z" fill="#F2C8B6" stroke="${INK}" stroke-width="3.4"/>
      <path d="M46 116 C56 152 144 152 154 116 Z" fill="#E6B29E" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="112" r="20" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
      <circle cx="94" cy="106" r="5" fill="#F6D884" opacity="0.7"/>
    `;
  } else {
    body = `
      <ellipse cx="100" cy="112" rx="44" ry="30" fill="#6DA67B" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="150" cy="104" r="18" fill="#8CC299" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="74" cy="138" rx="18" ry="10" transform="rotate(24 74 138)" fill="#8CC299" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="126" cy="138" rx="18" ry="10" transform="rotate(-24 126 138)" fill="#8CC299" stroke="${INK}" stroke-width="3"/>
      <circle cx="156" cy="100" r="3.5" fill="${INK}"/>
      <path d="M152 110 Q158 114 162 108" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    `;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${w.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="100" r="82" fill="#E3F2F8" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="68" fill="${w.accent}" opacity="0.14"/>
      ${body}
    </g>
  </svg>`;
}

export function renderDepthBadgeSvg(depthId = 'depth_sunny_surface', uid = 'sub80_d') {
  const d = SUB_DEPTHS_4.find((item) => item.id === depthId) || SUB_DEPTHS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${d.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="16" y="16" width="168" height="168" rx="34" fill="${d.waterTop}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M16 108 Q60 92 100 108 T184 108 V150 A34 34 0 0 1 150 184 H50 A34 34 0 0 1 16 150 Z" fill="${d.waterBot}" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="100" cy="96" r="36" fill="#F2C864" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="96" r="22" fill="#CFE7F5" stroke="${INK}" stroke-width="2.8"/>
    </g>
  </svg>`;
}

export function renderLiveSubmarinePortholeSvg(
  depthId = 'depth_coral_garden',
  lampOn = true,
  wonderId = 'sea_smiling_seahorse',
  uid = 'sub80_live',
) {
  const d = SUB_DEPTHS_4.find((item) => item.id === depthId) || SUB_DEPTHS_4[1];
  const wonderInner = renderOceanWonderSvg(wonderId, `${uid}_w`)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${d.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${d.waterTop}"/>
      <rect y="180" width="640" height="180" fill="${d.waterBot}"/>
      <path d="M0 302 Q180 272 340 302 T640 288 V360 H0 Z" fill="#E6CEA7" stroke="${INK}" stroke-width="3"/>
      <!-- Yellow submarine left side -->
      <ellipse cx="186" cy="184" rx="108" ry="52" fill="#F2C864" stroke="${INK}" stroke-width="3.6"/>
      <rect x="164" y="106" width="42" height="34" rx="10" fill="#E6B64E" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="162" cy="184" r="20" fill="#CFE7F5" stroke="${INK}" stroke-width="3"/>
      <circle cx="222" cy="184" r="20" fill="#CFE7F5" stroke="${INK}" stroke-width="3"/>
      ${lampOn ? `<polygon points="292,172 574,84 574,274" fill="#FCE7A2" opacity="0.34"/>` : ''}
      <g transform="translate(384, 88) scale(0.92)" opacity="${lampOn ? '1' : '0.42'}">${wonderInner}</g>
    </g>
  </svg>`;
}

export function playSubmarineCue(kind = 'bubble') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'discover'
        ? [
            { f: 493.88, t: 0, d: 0.18 },
            { f: 659.25, t: 0.14, d: 0.2 },
            { f: 880.0, t: 0.28, d: 0.3 },
          ]
        : [
            { f: 349.23, t: 0, d: 0.14 },
            { f: 523.25, t: 0.11, d: 0.18 },
          ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.04);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1000);
  } catch {
    // AudioContext unavailable
  }
}
