/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 50: SICAK FIRIN & PASTA SÜSLEME ATÖLYESİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 yeni el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Fırın & Tezgâh Sahnesi (1280×720):
 *       scene_warm_stone_oven, scene_cookie_decorating_table
 *   - 4 Pişirilebilir & Süslenebilir Tatlı (220×220):
 *       treat_star_cookie, treat_heart_bun, treat_rainbow_cupcake, treat_berry_tart
 *   - 4 Fırın & Süsleme Aracı (220×220):
 *       btool_strawberry_topping, btool_vanilla_icing, btool_wooden_roller, btool_oven_mitt
 * + Yumuşak WebAudio fırın zili (playOvenDingCue).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const BAKERY_SCENES_2 = [
  {
    id: 'scene_warm_stone_oven',
    title: 'Sıcak Taş Fırın Köşesi',
    subtitle: 'Tarçın kokulu taş fırın, tuğla kemer ve parlayan altın ısı',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_cookie_decorating_table',
    title: 'Kurabiye Süsleme Tezgâhı',
    subtitle: 'Ahşap hamur masası, krema kapları ve çilek sepeti',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const BAKERY_TREATS_4 = [
  {
    id: 'treat_star_cookie',
    title: 'Yıldız Kurabiye',
    flavor: 'Bal & Tarçın',
    icingColor: '#FFF5E1',
    accentColor: '#E59B65',
    width: 220,
    height: 220,
    category: 'treat',
  },
  {
    id: 'treat_heart_bun',
    title: 'Kalp Çörek',
    flavor: 'Vanilya & Çilek',
    icingColor: '#FAD4D8',
    accentColor: '#D97B86',
    width: 220,
    height: 220,
    category: 'treat',
  },
  {
    id: 'treat_rainbow_cupcake',
    title: 'Gökkuşağı Kapkek',
    flavor: 'Limon & Orman Meyvesi',
    icingColor: '#E7D8F6',
    accentColor: '#9E85C9',
    width: 220,
    height: 220,
    category: 'treat',
  },
  {
    id: 'treat_berry_tart',
    title: 'Böğürtlenli Tart',
    flavor: 'Taze Böğürtlen & Krema',
    icingColor: '#D7ECDC',
    accentColor: '#76A989',
    width: 220,
    height: 220,
    category: 'treat',
  },
];

export const BAKERY_TOOLS_4 = [
  {
    id: 'btool_strawberry_topping',
    title: 'Çilek Dilimi',
    actionLabel: 'Çilek Ekle',
    width: 220,
    height: 220,
    category: 'tool',
  },
  {
    id: 'btool_vanilla_icing',
    title: 'Vanilya Kreması',
    actionLabel: 'Krema Sık',
    width: 220,
    height: 220,
    category: 'tool',
  },
  {
    id: 'btool_wooden_roller',
    title: 'Ahşap Oklava',
    actionLabel: 'Hamur Aç',
    width: 220,
    height: 220,
    category: 'tool',
  },
  {
    id: 'btool_oven_mitt',
    title: 'Fırın Eldiveni',
    actionLabel: 'Fırına Ver',
    width: 220,
    height: 220,
    category: 'tool',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.038" numOctaves="3" seed="17" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderBakerySceneSvg(sceneId, uid = 'p50_sc') {
  if (sceneId === 'scene_cookie_decorating_table') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kurabiye Süsleme Tezgâhı">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF8EE"/>
      <stop offset="100%" stop-color="#F5E8D3"/>
    </linearGradient>
    <linearGradient id="${uid}_wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7C6A2"/>
      <stop offset="100%" stop-color="#D2A77C"/>
    </linearGradient>
    <radialGradient id="${uid}_sun" cx="0.5" cy="0.4" r="0.55">
      <stop offset="0%" stop-color="#FFF9E6" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFF9E6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <!-- Warm plaster bakery wall -->
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <circle cx="640" cy="240" r="360" fill="url(#${uid}_sun)"/>
    <!-- Soft pastel gingham bunting -->
    <path d="M 40 72 Q 360 140 640 82 Q 940 145 1240 68" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 140 94 L 185 150 L 222 104 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 285 112 L 328 168 L 368 114 Z" fill="#F7DC94" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 435 110 L 478 164 L 518 104 Z" fill="#C7DFC9" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 755 102 L 798 160 L 838 109 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 905 114 L 948 169 L 988 110 Z" fill="#F7DC94" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 1055 96 L 1098 150 L 1138 88 Z" fill="#D5C8EC" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Left spice & jar shelf -->
    <rect x="64" y="210" width="270" height="22" rx="10" fill="#CFA47A" stroke="${INK}" stroke-width="4"/>
    <rect x="96" y="138" width="58" height="72" rx="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3.8"/>
    <rect x="102" y="164" width="46" height="40" rx="8" fill="#F6D58E"/>
    <rect x="92" y="128" width="66" height="16" rx="7" fill="#D68663" stroke="${INK}" stroke-width="3.5"/>
    <rect x="176" y="148" width="54" height="62" rx="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3.8"/>
    <rect x="182" y="172" width="42" height="32" rx="7" fill="#F0A8AE"/>
    <rect x="172" y="138" width="62" height="15" rx="7" fill="#92B698" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="282" cy="176" r="32" fill="#E8B98D" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 262 174 Q 282 158 302 174" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <!-- Right sunny cottage window -->
    <rect x="975" y="145" width="230" height="240" rx="28" fill="#DCEFF8" stroke="${INK}" stroke-width="5"/>
    <circle cx="1132" cy="210" r="32" fill="#FCE59C" stroke="${INK}" stroke-width="3.5"/>
    <path d="M 975 265 L 1205 265 M 1090 145 L 1090 385" stroke="${INK}" stroke-width="4.5"/>
    <rect x="958" y="380" width="264" height="22" rx="10" fill="#CFA47A" stroke="${INK}" stroke-width="4"/>
    <!-- Wide wooden decorating counter -->
    <rect x="0" y="472" width="1280" height="248" fill="url(#${uid}_wood)" stroke="${INK}" stroke-width="5"/>
    <line x1="0" y1="504" x2="1280" y2="504" stroke="#B78A5E" stroke-width="4" opacity="0.5"/>
    <!-- Center linen baking mat -->
    <rect x="290" y="514" width="700" height="174" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="4.5" stroke-dasharray="14 9"/>
    <!-- Flour dusting & sprinkles accents -->
    <ellipse cx="385" cy="598" rx="48" ry="22" fill="#FFFDF9" opacity="0.8"/>
    <ellipse cx="892" cy="610" rx="42" ry="18" fill="#FFFDF9" opacity="0.8"/>
    <!-- Left bowl of berries -->
    <path d="M 88 560 Q 150 658 212 560 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="128" cy="554" r="16" fill="#D96B72" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="156" cy="548" r="17" fill="#E37C82" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="182" cy="556" r="15" fill="#C95F68" stroke="${INK}" stroke-width="3.5"/>
    <!-- Right whisk & honey pot -->
    <ellipse cx="1115" cy="596" rx="52" ry="44" fill="#F5CA79" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1084" y="544" width="62" height="18" rx="8" fill="#FAF5EB" stroke="${INK}" stroke-width="4"/>
    <path d="M 1094 592 Q 1115 612 1136 592" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sıcak Taş Fırın Köşesi">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCEFE0"/>
      <stop offset="100%" stop-color="#F2DBC2"/>
    </linearGradient>
    <radialGradient id="${uid}_hearth" cx="0.5" cy="0.65" r="0.55">
      <stop offset="0%" stop-color="#FFE7A6"/>
      <stop offset="55%" stop-color="#F5AD6B"/>
      <stop offset="100%" stop-color="#C86D4A"/>
    </radialGradient>
    <linearGradient id="${uid}_counter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E5C19B"/>
      <stop offset="100%" stop-color="#CB9E72"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Cozy chimney & arched stone dome -->
    <rect x="520" y="0" width="240" height="150" fill="#EAD7C3" stroke="${INK}" stroke-width="5"/>
    <path d="M 270 500 Q 270 120 640 120 Q 1010 120 1010 500 Z" fill="#EFE0CE" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Decorative terracotta brick arch -->
    <path d="M 380 500 Q 380 235 640 235 Q 900 235 900 500 Z" fill="#D98A68" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Inner glowing hearth -->
    <path d="M 435 500 Q 435 292 640 292 Q 845 292 845 500 Z" fill="url(#${uid}_hearth)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Soft friendly dancing embers -->
    <path d="M 548 486 Q 560 416 588 450 Q 608 386 640 434 Q 674 388 694 448 Q 724 416 734 486 Z" fill="#FFF2B8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Baking tray inside oven -->
    <rect x="478" y="458" width="324" height="22" rx="11" fill="#8C7B72" stroke="${INK}" stroke-width="4"/>
    <!-- Hanging bakery wooden sign -->
    <rect x="506" y="148" width="268" height="62" rx="20" fill="#FAF5EB" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="534" cy="179" r="10" fill="#F2BE6B" stroke="${INK}" stroke-width="3"/>
    <circle cx="746" cy="179" r="10" fill="#F2BE6B" stroke="${INK}" stroke-width="3"/>
    <path d="M 578 179 Q 640 162 702 179" fill="none" stroke="#C86D4A" stroke-width="5" stroke-linecap="round"/>
    <!-- Left flour sack -->
    <path d="M 74 495 Q 64 385 112 365 L 182 365 Q 232 385 220 495 Z" fill="#FAF4E8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 106 365 L 188 365" stroke="#C86D4A" stroke-width="7" stroke-linecap="round"/>
    <!-- Right loaf basket -->
    <path d="M 1032 495 Q 1054 410 1138 410 Q 1222 410 1244 495 Z" fill="#E3A566" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="1105" cy="410" rx="44" ry="26" fill="#E6B274" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="1175" cy="416" rx="42" ry="24" fill="#DBA162" stroke="${INK}" stroke-width="4"/>
    <!-- Countertop -->
    <rect x="0" y="495" width="1280" height="225" fill="url(#${uid}_counter)" stroke="${INK}" stroke-width="5"/>
    <!-- Cooling wire rack on foreground -->
    <rect x="350" y="544" width="580" height="126" rx="26" fill="#FAF6EE" stroke="${INK}" stroke-width="4.5"/>
    <line x1="382" y1="578" x2="898" y2="578" stroke="#C7B6A5" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="382" y1="608" x2="898" y2="608" stroke="#C7B6A5" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="382" y1="638" x2="898" y2="638" stroke="#C7B6A5" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`;
}

export function renderBakeryTreatSvg(treatId, uid = 'p50_tr') {
  const baseWrap = (label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <ellipse cx="110" cy="186" rx="68" ry="16" fill="#E5D5C0" opacity="0.7"/>
    ${body}
  </g>
</svg>`;

  if (treatId === 'treat_heart_bun') {
    return baseWrap(
      'Kalp Çörek',
      `<path d="M 110 176 C 58 142 36 108 42 74 C 48 44 82 36 110 66 C 138 36 172 44 178 74 C 184 108 162 142 110 176 Z" fill="#E9B882" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <path d="M 110 156 C 72 128 56 102 60 80 C 64 60 86 56 110 80 C 134 56 156 60 160 80 C 164 102 148 128 110 156 Z" fill="#FAD4D8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
       <circle cx="94" cy="102" r="5" fill="${INK}"/>
       <circle cx="126" cy="102" r="5" fill="${INK}"/>
       <path d="M 101 116 Q 110 124 119 116" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
       <circle cx="84" cy="112" r="6" fill="#E8939B" opacity="0.65"/>
       <circle cx="136" cy="112" r="6" fill="#E8939B" opacity="0.65"/>`
    );
  }

  if (treatId === 'treat_rainbow_cupcake') {
    return baseWrap(
      'Gökkuşağı Kapkek',
      `<path d="M 60 118 L 74 180 Q 110 190 146 180 L 160 118 Z" fill="#F2BE86" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <line x1="88" y1="122" x2="94" y2="181" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <line x1="110" y1="122" x2="110" y2="184" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <line x1="132" y1="122" x2="126" y2="181" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <path d="M 48 116 C 48 84 74 74 90 76 C 90 52 132 48 136 74 C 158 72 174 88 172 116 C 170 132 50 132 48 116 Z" fill="#E7D8F6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <circle cx="110" cy="48" r="14" fill="#D96B72" stroke="${INK}" stroke-width="4"/>
       <circle cx="84" cy="96" r="5" fill="#F2BE6B"/>
       <circle cx="114" cy="88" r="5" fill="#88B994"/>
       <circle cx="140" cy="98" r="5" fill="#E58B94"/>`
    );
  }

  if (treatId === 'treat_berry_tart') {
    return baseWrap(
      'Böğürtlenli Tart',
      `<path d="M 42 124 Q 44 176 110 176 Q 176 176 178 124 Z" fill="#E4B074" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <ellipse cx="110" cy="122" rx="70" ry="26" fill="#FFF7E4" stroke="${INK}" stroke-width="5"/>
       <circle cx="84" cy="112" r="16" fill="#8B72A8" stroke="${INK}" stroke-width="4"/>
       <circle cx="112" cy="102" r="18" fill="#D96B72" stroke="${INK}" stroke-width="4"/>
       <circle cx="138" cy="114" r="15" fill="#7D6499" stroke="${INK}" stroke-width="4"/>
       <path d="M 110 86 Q 124 68 140 76 Q 128 92 110 86 Z" fill="#88B68C" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`
    );
  }

  return baseWrap(
    'Yıldız Kurabiye',
    `<path d="M 110 34 L 132 82 L 184 88 L 146 124 L 156 176 L 110 150 L 64 176 L 74 124 L 36 88 L 88 82 Z" fill="#E8B87D" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
     <path d="M 110 54 L 125 88 L 162 92 L 135 117 L 142 153 L 110 135 L 78 153 L 85 117 L 58 92 L 95 88 Z" fill="#FFF5E1" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
     <circle cx="98" cy="108" r="4.8" fill="${INK}"/>
     <circle cx="122" cy="108" r="4.8" fill="${INK}"/>
     <path d="M 103 120 Q 110 127 117 120" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`
  );
}

export function renderBakeryToolSvg(toolId, uid = 'p50_tl') {
  const wrap = (label, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="18" y="18" width="184" height="184" rx="44" fill="${bg}" stroke="${INK}" stroke-width="5"/>
    ${body}
  </g>
</svg>`;

  if (toolId === 'btool_vanilla_icing') {
    return wrap(
      'Vanilya Kreması',
      '#FDF6EC',
      `<path d="M 62 158 L 132 62 Q 146 52 158 64 L 164 72 Q 172 86 158 98 L 88 166 Z" fill="#FAF0DE" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <path d="M 52 168 L 76 146 L 84 156 L 62 176 Z" fill="#D2B59B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
       <path d="M 96 106 Q 118 112 134 94" fill="none" stroke="#E59B65" stroke-width="5" stroke-linecap="round"/>
       <circle cx="52" cy="176" r="8" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>`
    );
  }

  if (toolId === 'btool_wooden_roller') {
    return wrap(
      'Ahşap Oklava',
      '#F8EFE2',
      `<g transform="rotate(-32 110 110)">
         <rect x="52" y="88" width="116" height="44" rx="16" fill="#DDA976" stroke="${INK}" stroke-width="5"/>
         <rect x="24" y="100" width="28" height="20" rx="9" fill="#C48957" stroke="${INK}" stroke-width="4.5"/>
         <rect x="168" y="100" width="28" height="20" rx="9" fill="#C48957" stroke="${INK}" stroke-width="4.5"/>
         <line x1="72" y1="104" x2="146" y2="104" stroke="#FAF2E4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
       </g>`
    );
  }

  if (toolId === 'btool_oven_mitt') {
    return wrap(
      'Fırın Eldiveni',
      '#FBEFE8',
      `<path d="M 74 176 L 74 96 C 74 64 100 50 124 54 C 148 58 158 78 156 106 L 166 102 C 178 98 184 114 174 126 L 152 146 L 150 176 Z" fill="#D98365" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <rect x="68" y="156" width="88" height="22" rx="9" fill="#FAF3E6" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="114" cy="96" r="8" fill="#FCE59C"/>
       <circle cx="102" cy="124" r="6" fill="#FCE59C"/>
       <circle cx="132" cy="122" r="6" fill="#FCE59C"/>`
    );
  }

  return wrap(
    'Çilek Dilimi',
    '#FDF0F1',
    `<path d="M 110 174 C 74 152 54 114 62 84 C 70 58 150 58 158 84 C 166 114 146 152 110 174 Z" fill="#DE6D75" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
     <path d="M 78 72 Q 110 92 142 72 Q 124 52 110 62 Q 96 52 78 72 Z" fill="#82B389" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
     <circle cx="92" cy="108" r="4" fill="#FCE59C"/>
     <circle cx="126" cy="108" r="4" fill="#FCE59C"/>
     <circle cx="110" cy="134" r="4" fill="#FCE59C"/>
     <circle cx="96" cy="144" r="3.5" fill="#FCE59C"/>
     <circle cx="124" cy="144" r="3.5" fill="#FCE59C"/>`
  );
}

export function playOvenDingCue() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [880, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.08 + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.75);
    });
  } catch {
    // Graceful no-op when audio context is blocked
  }
}

export const PACK50_BAKERY_STUDIO = {
  id: '50-firin-mutfak-ve-pasta-susleme-v2',
  title: 'Sıcak Fırın & Pasta Süsleme Atölyesi UI Kiti v2',
  count: 10,
  scenes: BAKERY_SCENES_2,
  treats: BAKERY_TREATS_4,
  tools: BAKERY_TOOLS_4,
  renderBakerySceneSvg,
  renderBakeryTreatSvg,
  renderBakeryToolSvg,
  playOvenDingCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_BAKERY_STUDIO_PACK50 = PACK50_BAKERY_STUDIO;
}
