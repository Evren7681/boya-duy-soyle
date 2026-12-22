/**
 * Boya · Duy · Söyle — Paket 66
 * Küçük Bilim Bahçesi, Gökkuşağı Hava Atölyesi & Başarı Sertifikası UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Cam Sera Bilim Bahçesi & Gökkuşağı Hava Tepesi)
 * - 4 adet 320x320 bitki büyüme aşaması (Tohum → Filiz → Tomurcuk → Güneş Çiçeği)
 * - 4 adet 320x320 gülümseyen hava durumu arkadaşı (Güneş, Bulut, Yağmur, Rüzgâr)
 * + Dinamik indirilebilir Başarı Sertifikası üreticisi (buildAchievementCertificateSvg)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  red: '#D96B52',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  greenDark: '#558761',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#B07D56',
  pot: '#C86D4A',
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

export const SCIENCE_WEATHER_SCENES_2 = [
  {
    id: 'scene_sunlit_greenhouse_pot',
    title: 'Güneşli Cam Sera & Bilim Bahçesi',
    subtitle: 'Toprağa tohum ek, su ve güneş ver, çiçeğin büyümesini izle!',
  },
  {
    id: 'scene_rainbow_weather_hill',
    title: 'Gökkuşağı Hava Durumu Tepesi',
    subtitle: 'Güneş ile Yağmur dostunu buluştur, gökyüzünde gökkuşağı kur!',
  },
];

export const PLANT_STAGES_4 = [
  {
    id: 'stage_0_seed',
    stageIndex: 0,
    tr: 'Minik Tohum',
    en: 'Tiny Seed',
    actionLabel: 'Toprağa Tohum Ek',
    factTr: 'Her kocaman ayçiçeği toprağın altında uyuyan minik bir tohumla başlar.',
    bg: '#FAF2E6',
  },
  {
    id: 'stage_1_sprout',
    stageIndex: 1,
    tr: 'Yeşil Filiz',
    en: 'Green Sprout',
    actionLabel: 'Su Ver & Filizlendir',
    factTr: 'Su içen tohum uyanır ve ilk iki taze yeşil yaprağını güneşe uzatır!',
    bg: '#EFF7F0',
  },
  {
    id: 'stage_2_bud',
    stageIndex: 2,
    tr: 'Büyüyen Tomurcuk',
    en: 'Growing Bud',
    actionLabel: 'Güneş Işığı Ver',
    factTr: 'Güneş ışığıyla güçlenen gövde uzar ve tepesinde altın bir tomurcuk belirir.',
    bg: '#EEF7E9',
  },
  {
    id: 'stage_3_sunflower',
    stageIndex: 3,
    tr: 'Güneş Çiçeği',
    en: 'Sunflower',
    actionLabel: 'Çiçek Açtı! ★',
    factTr: 'Tebrikler! Ayçiçeği güneşe bakarak kocaman açtı ve arılara merhaba dedi!',
    bg: '#FFF8E3',
  },
];

export const WEATHER_FRIENDS_4 = [
  {
    id: 'weather_smiling_sun',
    weatherKey: 'sun',
    tr: 'Güneş',
    en: 'Sun',
    cheerTr: 'Sıcacık ışınlarımla çiçekleri ve gökyüzünü ısıtıyorum!',
    bg: '#FFF8E3',
  },
  {
    id: 'weather_fluffy_cloud',
    weatherKey: 'cloud',
    tr: 'Bulut',
    en: 'Cloud',
    cheerTr: 'Pamuk gibi süzülüp gökyüzünde serin gölgeler yapıyorum!',
    bg: '#EFF5FA',
  },
  {
    id: 'weather_gentle_rain',
    weatherKey: 'rain',
    tr: 'Yağmur',
    en: 'Rain',
    cheerTr: 'Şıp şıp şıp! Toprağa ve tohumlara taze su taşıyorum!',
    bg: '#E8F3FA',
  },
  {
    id: 'weather_breezy_wind',
    weatherKey: 'wind',
    tr: 'Rüzgâr',
    en: 'Wind',
    cheerTr: 'Vuuu! Uçurtmaları uçurup yapraklarla fısıldaşıyorum!',
    bg: '#EEF7F2',
  },
];

export function renderScienceWeatherSceneSvg(sceneId, rainbowActive = true, uid = 'p66') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_rainbow_weather_hill') {
    const rainbowMarkup = rainbowActive
      ? `<!-- Live 5-Band Pastel Rainbow -->
         <path d="M180 490 A460 320 0 0 1 1100 490" fill="none" stroke="${C.red}" stroke-width="24" opacity="0.72"/>
         <path d="M204 490 A436 298 0 0 1 1076 490" fill="none" stroke="${C.orange}" stroke-width="24" opacity="0.72"/>
         <path d="M228 490 A412 276 0 0 1 1052 490" fill="none" stroke="${C.yellow}" stroke-width="24" opacity="0.78"/>
         <path d="M252 490 A388 254 0 0 1 1028 490" fill="none" stroke="${C.green}" stroke-width="24" opacity="0.72"/>
         <path d="M276 490 A364 232 0 0 1 1004 490" fill="none" stroke="${C.blue}" stroke-width="24" opacity="0.72"/>`
      : '';

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Gökkuşağı Hava Durumu Tepesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_wsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE7F7"/>
      <stop offset="100%" stop-color="#FAF3E4"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wsky)"/>
    ${rainbowMarkup}
    <!-- Fluffy Left & Right Clouds -->
    <path d="M110 215 Q140 165 196 178 Q232 145 282 178 Q326 178 332 218 Q332 248 288 248 L134 248 Q98 248 110 215 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M940 205 Q968 162 1018 174 Q1052 145 1098 176 Q1138 176 1142 212 Q1142 238 1102 238 L964 238 Q928 238 940 205 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Rolling Weather Hill -->
    <path d="M0 490 Q340 415 640 485 T1280 465 L1280 720 L0 720 Z" fill="#9BC996" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Cam Sera ve Bilim Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_ghwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E4F4FA"/>
      <stop offset="100%" stop-color="#FBF5E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_ghwall)"/>
    <!-- Arched Glass Greenhouse Frame -->
    <path d="M120 490 L120 220 A520 190 0 0 1 1160 220 L1160 490 Z" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="6"/>
    <line x1="420" y1="74" x2="420" y2="490" stroke="${C.ink}" stroke-width="4.5" opacity="0.45"/>
    <line x1="860" y1="74" x2="860" y2="490" stroke="${C.ink}" stroke-width="4.5" opacity="0.45"/>
    <circle cx="990" cy="175" r="54" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Wooden Planting Bench -->
    <rect x="0" y="485" width="1280" height="235" fill="#DFBC93" stroke="${C.ink}" stroke-width="6"/>
    <!-- Side Watering Can & Magnifier -->
    <rect x="145" y="405" width="96" height="82" rx="18" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M241 446 L296 410" stroke="${C.blue}" stroke-width="16" stroke-linecap="round"/>
    <path d="M241 446 L296 410" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="1055" cy="462" rx="58" ry="26" fill="${C.pot}" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

export function renderPlantStageSvg(stageId, uid = 'p66p') {
  const st = PLANT_STAGES_4.find((p) => p.id === stageId) || PLANT_STAGES_4[0];
  const f = paperFilter(`${uid}_${st.id}`);
  const potMarkup = `
    <polygon points="104,202 216,202 200,272 120,272" fill="${C.pot}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="94" y="184" width="132" height="24" rx="9" fill="#D97E5B" stroke="${C.ink}" stroke-width="5.5"/>
    <ellipse cx="160" cy="184" rx="58" ry="12" fill="#6E5242" stroke="${C.ink}" stroke-width="4"/>`;

  let growth = '';
  if (st.stageIndex === 0) {
    growth = `<ellipse cx="160" cy="178" rx="18" ry="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else if (st.stageIndex === 1) {
    growth = `
      <line x1="160" y1="184" x2="160" y2="128" stroke="${C.greenDark}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="136" cy="132" rx="26" ry="14" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-24 136 132)"/>
      <ellipse cx="184" cy="132" rx="26" ry="14" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(24 184 132)"/>`;
  } else if (st.stageIndex === 2) {
    growth = `
      <line x1="160" y1="184" x2="160" y2="96" stroke="${C.greenDark}" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="130" cy="142" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-22 130 142)"/>
      <ellipse cx="190" cy="142" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(22 190 142)"/>
      <circle cx="160" cy="88" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
      <path d="M138 98 Q160 72 182 98" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    growth = `
      <line x1="160" y1="184" x2="160" y2="102" stroke="${C.greenDark}" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="128" cy="148" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-24 128 148)"/>
      <ellipse cx="192" cy="148" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(24 192 148)"/>
      <!-- Blooming Sunflower Petals -->
      <circle cx="160" cy="56" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="128" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="124" cy="92" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="196" cy="92" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="134" cy="66" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="186" cy="66" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="134" cy="118" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="186" cy="118" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="92" r="28" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="151" cy="88" r="4" fill="#FFFDF8"/>
      <circle cx="169" cy="88" r="4" fill="#FFFDF8"/>
      <path d="M151 99 Q160 107 169 99" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${st.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${st.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${st.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${growth}
    ${potMarkup}
  </g>
</svg>`;
}

export function renderWeatherFriendSvg(weatherId, uid = 'p66w') {
  const wf = WEATHER_FRIENDS_4.find((w) => w.id === weatherId) || WEATHER_FRIENDS_4[0];
  const f = paperFilter(`${uid}_${wf.id}`);
  let art = '';

  if (wf.weatherKey === 'sun') {
    art = `
      <circle cx="160" cy="160" r="68" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <g stroke="${C.orange}" stroke-width="10" stroke-linecap="round">
        <line x1="160" y1="54" x2="160" y2="74"/><line x1="160" y1="246" x2="160" y2="266"/>
        <line x1="54" y1="160" x2="74" y2="160"/><line x1="246" y1="160" x2="266" y2="160"/>
        <line x1="86" y1="86" x2="100" y2="100"/><line x1="220" y1="220" x2="234" y2="234"/>
        <line x1="234" y1="86" x2="220" y2="100"/><line x1="100" y1="220" x2="86" y2="234"/>
      </g>
      <circle cx="140" cy="152" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="152" r="6" fill="${C.ink}"/>
      <path d="M146 172 Q160 184 174 172" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (wf.weatherKey === 'cloud') {
    art = `
      <path d="M76 196 Q68 150 112 146 Q128 102 174 114 Q212 104 226 144 Q258 148 254 188 Q252 214 218 214 L102 214 Q74 214 76 196 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="140" cy="166" r="6" fill="${C.ink}"/>
      <circle cx="184" cy="166" r="6" fill="${C.ink}"/>
      <path d="M150 184 Q162 194 174 184" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (wf.weatherKey === 'rain') {
    art = `
      <path d="M78 164 Q72 122 114 118 Q130 78 174 90 Q210 82 222 118 Q252 122 248 158 Q246 180 214 180 L104 180 Q78 180 78 164 Z" fill="#DCEFF9" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="138" r="5.5" fill="${C.ink}"/>
      <circle cx="182" cy="138" r="5.5" fill="${C.ink}"/>
      <path d="M152 154 Q162 162 172 154" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <!-- Smiling Water Drops -->
      <path d="M116 204 C126 222 124 242 116 244 C108 242 106 222 116 204 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M160 212 C170 230 168 250 160 252 C152 250 150 230 160 212 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M204 204 C214 222 212 242 204 244 C196 242 194 222 204 204 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    art = `
      <path d="M72 136 Q152 136 182 114 Q212 92 192 74 Q172 60 158 82" fill="none" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/>
      <path d="M68 176 L216 176 Q250 176 244 148 Q238 124 214 136" fill="none" stroke="${C.green}" stroke-width="14" stroke-linecap="round"/>
      <path d="M96 218 L196 218 Q224 218 220 242 Q216 258 196 250" fill="none" stroke="${C.blue}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="112" cy="108" r="10" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="236" cy="212" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${wf.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${wf.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${wf.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function buildAchievementCertificateSvg({
  childName = 'Defne',
  ageBand = '3–4',
  artworksCount = 1,
  storiesCount = 1,
  fossilsCount = 0,
  wagonsCount = 0,
  plantStage = 0,
  rainbowsCount = 0,
  routinesCount = 1,
} = {}) {
  const safeName = String(childName).replace(/[<>&"]/g, '');
  const f = paperFilter('cert66');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" role="img" aria-label="Boya Duy Söyle Başarı Sertifikası">
  <defs>${f}</defs>
  <g filter="url(#cert66_paper)">
    <rect width="1200" height="850" fill="#FAF7F2"/>
    <rect x="34" y="34" width="1132" height="782" rx="36" fill="#FFFDF8" stroke="${C.ink}" stroke-width="8"/>
    <rect x="56" y="56" width="1088" height="738" rx="26" fill="none" stroke="#E2C89D" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Decorative Rainbow Arc Top -->
    <path d="M430 165 A170 95 0 0 1 770 165" fill="none" stroke="${C.red}" stroke-width="10" opacity="0.75"/>
    <path d="M446 165 A154 84 0 0 1 754 165" fill="none" stroke="${C.yellow}" stroke-width="10" opacity="0.85"/>
    <path d="M462 165 A138 73 0 0 1 738 165" fill="none" stroke="${C.green}" stroke-width="10" opacity="0.75"/>
    <path d="M478 165 A122 62 0 0 1 722 165" fill="none" stroke="${C.blue}" stroke-width="10" opacity="0.75"/>
    <text x="600" y="218" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#8B6A4F">BOYA · DUY · SÖYLE · MASAL KASABASI</text>
    <text x="600" y="286" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${C.ink}">Minik Kâşif Başarı Sertifikası</text>
    <text x="600" y="348" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="#6B5B51">Bu sertifika yaratıcılığı, merakı ve neşeli keşifleri için sevgiyle sunulmuştur:</text>
    <text x="600" y="438" text-anchor="middle" font-family="Georgia, serif" font-size="68" font-weight="700" fill="${C.pot}">${safeName}</text>
    <line x1="340" y1="464" x2="860" y2="464" stroke="${C.ink}" stroke-width="3" opacity="0.35"/>
    <text x="600" y="508" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#6B5B51">${ageBand} Yaş Dünyası · Sanat · Bilim · Doğa · Masal</text>
    <!-- Live Milestone Summary Boxes -->
    <rect x="115" y="555" width="220" height="106" rx="20" fill="#FDF4EE" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="225" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${C.pot}">${artworksCount} Eser</text>
    <text x="225" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${storiesCount} Masal Okundu</text>

    <rect x="365" y="555" width="220" height="106" rx="20" fill="#EEF7F0" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="475" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${C.greenDark}">${fossilsCount}/3 Fosil</text>
    <text x="475" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${wagonsCount}/4 Masal Vagonu</text>

    <rect x="615" y="555" width="220" height="106" rx="20" fill="#EEF5FA" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="725" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#4C89AD">Evre ${plantStage + 1}/4</text>
    <text x="725" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${rainbowsCount} Gökkuşağı Kuruldu</text>

    <rect x="865" y="555" width="220" height="106" rx="20" fill="#FFF7E4" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="975" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#B57B24">${routinesCount}/6 Rutin</text>
    <text x="975" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">Günün Yıldız Kâşifi</text>

    <!-- Golden Ribbon Seal -->
    <polygon points="568,722 552,786 588,768 600,786 612,768 648,786 632,722" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="600" cy="720" r="44" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="600,694 608,712 628,714 613,726 617,744 600,734 583,744 587,726 572,714 592,712" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3"/>
  </g>
</svg>`;
}

export function playScienceWeatherCue(kind = 'grow') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'rainbow'
        ? [523.25, 587.33, 659.25, 783.99, 880.0]
        : kind === 'certificate'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [440.0, 523.25, 659.25];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK66_SCIENCE_WEATHER_CERT = {
  id: '66-bilim-bahcesi-hava-ve-sertifika-v2',
  title: 'Küçük Bilim Bahçesi, Gökkuşağı Hava Atölyesi & Başarı Sertifikası UI Seti v2',
  scenes: SCIENCE_WEATHER_SCENES_2,
  plantStages: PLANT_STAGES_4,
  weatherFriends: WEATHER_FRIENDS_4,
};
