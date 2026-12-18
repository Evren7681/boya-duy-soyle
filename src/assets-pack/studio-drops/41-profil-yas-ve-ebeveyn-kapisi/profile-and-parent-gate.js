/**
 * Boya · Duy · Söyle — Studio Drop Paket 41
 * Çocuk Profili, Yaş Dünyası & Ebeveyn Kapısı UI Kiti (10 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.74" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.042 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="atop"/>
  </filter>
`;

export const PROFILE_AVATARS_4 = [
  {
    id: 'avatar_bobo_painter',
    nameTr: 'Ressam Bobo',
    en: 'Painter Bobo',
    taglineTr: 'Renkleri ve fırçaları çok sever',
    accent: '#E07A5F',
    ringBg: '#FFF4E6',
    noteFreq: 523.25,
    svgFile: 'profile-avatar-bobo-painter.svg',
  },
  {
    id: 'avatar_pipo_explorer',
    nameTr: 'Kâşif Pipo',
    en: 'Explorer Pipo',
    taglineTr: 'Doğada yeni sürprizler arar',
    accent: '#81B29A',
    ringBg: '#EFF8F1',
    noteFreq: 587.33,
    svgFile: 'profile-avatar-pipo-explorer.svg',
  },
  {
    id: 'avatar_lulu_reader',
    nameTr: 'Masalcı Lulu',
    en: 'Storyteller Lulu',
    taglineTr: 'Yıldızlı kitaplara bayılır',
    accent: '#9C8CC9',
    ringBg: '#F4F0FA',
    noteFreq: 659.25,
    svgFile: 'profile-avatar-lulu-reader.svg',
  },
  {
    id: 'avatar_toto_gardener',
    nameTr: 'Bahçıvan Toto',
    en: 'Gardener Toto',
    taglineTr: 'Sakin adımlarla çiçek büyütür',
    accent: '#6FA9C8',
    ringBg: '#EEF7FB',
    noteFreq: 698.46,
    svgFile: 'profile-avatar-toto-gardener.svg',
  },
];

export const AGE_WORLD_CARDS_2 = [
  {
    id: 'age_world_3_4_deluxe',
    ageBand: '3-4',
    titleTr: '3–4 Yaş · Minik Kâşif',
    subtitleTr: 'Büyük dokunuşlar, kısa cümleler ve sürpriz sesler',
    featuresTr: ['Büyük dokunma alanları', 'Kısa ve net masal cümleleri', 'Sakin sesli yönlendirme'],
    accent: '#E07A5F',
    svgFile: 'profile-age-world-3-4-deluxe.svg',
  },
  {
    id: 'age_world_5_7_deluxe',
    ageBand: '5-7',
    titleTr: '5–7 Yaş · Masal Kâşifi',
    subtitleTr: 'Seçimli hikâyeler, yaratıcı atölyeler ve çift dilli keşif',
    featuresTr: ['2 seçimli etkileşimli masallar', 'Detaylı boyama & origami', 'TR / EN kelime keşfi'],
    accent: '#6FA9C8',
    svgFile: 'profile-age-world-5-7-deluxe.svg',
  },
];

export const GATE_AND_STATES_4 = [
  {
    id: 'parent_gate_lantern_lock',
    tr: 'Ebeveyn Kapısı Fener Kilidi',
    en: 'Parent Gate Lantern Lock',
    svgFile: 'parent-gate-lantern-lock.svg',
  },
  {
    id: 'parent_dashboard_banner',
    tr: 'Ebeveyn Köşesi Sakin Başlık',
    en: 'Parent Corner Calm Banner',
    svgFile: 'parent-dashboard-banner.svg',
  },
  {
    id: 'empty_shelf_bobo',
    tr: 'İlk Eserini Bekleyen Raf',
    en: 'Empty Gallery Waiting Bobo',
    svgFile: 'state-empty-shelf-bobo.svg',
  },
  {
    id: 'welcome_back_wreath',
    tr: 'Tekrar Hoş Geldin Çelengi',
    en: 'Welcome Back Botanical Wreath',
    svgFile: 'state-welcome-back-wreath.svg',
  },
];

export function renderProfileAvatarSvg(id, uid = 'av41') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'avatar_bobo_painter':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Ressam Bobo Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#FFF3E4" stroke="#E07A5F" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#F4D7BE" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M80 96 C66 56 88 46 102 82 Z" fill="#E39B5A"/>
          <path d="M160 96 C174 56 152 46 138 82 Z" fill="#E39B5A"/>
          <path d="M78 86 C90 54 152 54 162 86 C138 96 102 96 78 86 Z" fill="#E07A5F"/>
          <path d="M68 136 C68 82 172 82 172 136 C172 178 148 192 120 192 C92 192 68 178 68 136 Z" fill="#E39B5A"/>
          <path d="M94 152 C100 136 140 136 146 152 C148 172 134 182 120 182 C106 182 92 172 94 152 Z" fill="#FFF4E0" stroke-width="4"/>
          <circle cx="98" cy="130" r="8" fill="#3D322C" stroke="none"/><circle cx="95" cy="127" r="2.8" fill="#FFFDF8" stroke="none"/>
          <circle cx="142" cy="130" r="8" fill="#3D322C" stroke="none"/><circle cx="139" cy="127" r="2.8" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="84" cy="146" rx="9" ry="5.5" fill="#EE9A82" opacity="0.55" stroke="none"/>
          <ellipse cx="156" cy="146" rx="9" ry="5.5" fill="#EE9A82" opacity="0.55" stroke="none"/>
          <path d="M114 148 C117 143 123 143 126 148 C123 155 117 155 114 148 Z" fill="#3D322C" stroke="none"/>
          <path d="M108 162 Q120 174 132 162" fill="none" stroke-width="4.5"/>
        </g>
      </svg>`;

    case 'avatar_pipo_explorer':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Kâşif Pipo Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#EEF8F0" stroke="#81B29A" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#C9E2D2" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M56 138 C52 94 84 64 120 64 C156 64 188 94 184 138 C180 174 156 188 120 188 C84 188 60 174 56 138 Z" fill="#B98456"/>
          <path d="M74 146 C74 106 166 106 166 146 C166 178 144 188 120 188 C96 188 74 178 74 146 Z" fill="#F8E7CE"/>
          <circle cx="84" cy="108" r="14" fill="#D5A67B"/><circle cx="156" cy="108" r="14" fill="#D5A67B"/>
          <circle cx="100" cy="138" r="7.5" fill="#3D322C" stroke="none"/><circle cx="97" cy="135" r="2.5" fill="#FFFDF8" stroke="none"/>
          <circle cx="140" cy="138" r="7.5" fill="#3D322C" stroke="none"/><circle cx="137" cy="135" r="2.5" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="86" cy="152" rx="8" ry="5" fill="#EE9A82" opacity="0.5" stroke="none"/>
          <ellipse cx="154" cy="152" rx="8" ry="5" fill="#EE9A82" opacity="0.5" stroke="none"/>
          <circle cx="120" cy="150" r="6" fill="#3D322C" stroke="none"/>
          <path d="M108 164 Q120 174 132 164" fill="none" stroke-width="4.2"/>
          <path d="M114 70 C118 48 142 46 148 64 C136 74 124 76 114 70 Z" fill="#81B29A"/>
        </g>
      </svg>`;

    case 'avatar_lulu_reader':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Masalcı Lulu Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#F4EFFB" stroke="#9C8CC9" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#D9CEEE" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M74 96 L64 62 L98 80 Z M166 96 L176 62 L142 80 Z" fill="#A592CE"/>
          <ellipse cx="120" cy="132" rx="56" ry="58" fill="#B5A1DC"/>
          <ellipse cx="120" cy="152" rx="36" ry="34" fill="#FFF7EB"/>
          <circle cx="98" cy="122" r="20" fill="#FFFDF8"/>
          <circle cx="142" cy="122" r="20" fill="#FFFDF8"/>
          <circle cx="98" cy="122" r="8" fill="#3D322C" stroke="none"/><circle cx="95" cy="119" r="3" fill="#FFFDF8" stroke="none"/>
          <circle cx="142" cy="122" r="8" fill="#3D322C" stroke="none"/><circle cx="139" cy="119" r="3" fill="#FFFDF8" stroke="none"/>
          <polygon points="112,138 128,138 120,152" fill="#F4C264"/>
          <path d="M98 168 Q120 178 142 168" fill="none" stroke="#D8C4EC" stroke-width="4.5"/>
        </g>
      </svg>`;

    case 'avatar_toto_gardener':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Bahçıvan Toto Avatarı">
        <defs>${PAPER_FILTER(u)}</defs>
        <circle cx="120" cy="120" r="108" fill="#EDF7FB" stroke="#6FA9C8" stroke-width="6"/>
        <circle cx="120" cy="120" r="96" fill="none" stroke="#C9E1EE" stroke-width="3" stroke-dasharray="8 7"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M58 170 C58 112 182 112 182 170 Z" fill="#82B696"/>
          <path d="M84 146 L120 124 L156 146 M120 124 L120 170" fill="none" stroke="#5D8F72" stroke-width="4"/>
          <circle cx="120" cy="116" r="42" fill="#A6CFA0"/>
          <circle cx="104" cy="110" r="7.5" fill="#3D322C" stroke="none"/><circle cx="101" cy="107" r="2.5" fill="#FFFDF8" stroke="none"/>
          <circle cx="136" cy="110" r="7.5" fill="#3D322C" stroke="none"/><circle cx="133" cy="107" r="2.5" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="90" cy="124" rx="8" ry="5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <ellipse cx="150" cy="124" rx="8" ry="5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <path d="M108 130 Q120 142 132 130" fill="none" stroke-width="4.5"/>
          <path d="M84 82 C102 58 138 58 156 82 Z" fill="#F4C76E"/>
          <ellipse cx="120" cy="84" rx="44" ry="9" fill="#FBE098"/>
        </g>
      </svg>`;
  }
}

export function renderAgeWorldCardSvg(id, uid = 'aw41') {
  const u = `${uid}_${id}`;
  const isMini = id === 'age_world_3_4_deluxe';
  if (isMini) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 320" width="520" height="320" role="img" aria-label="3-4 Yaş Minik Kâşif Dünyası">
      <defs>
        ${PAPER_FILTER(u)}
        <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE9CC"/>
          <stop offset="100%" stop-color="#FFF9EF"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="8" y="8" width="504" height="304" rx="34" fill="url(#${u}_sky)"/>
        <circle cx="436" cy="74" r="36" fill="#FCE08E"/>
        <path d="M8 228 C156 184 364 190 512 228 L512 278 C512 298 496 312 476 312 L44 312 C24 312 8 298 8 278 Z" fill="#A9CFA6"/>
        <!-- Büyük ahşap bloklar & boya damlaları -->
        <rect x="64" y="182" width="66" height="66" rx="14" fill="#F4A3B3"/>
        <circle cx="97" cy="215" r="14" fill="#FFFDF8"/>
        <rect x="140" y="198" width="56" height="50" rx="12" fill="#FCE08E"/>
        <polygon points="168,144 136,198 200,198" fill="#8BBBD9"/>
        <!-- Gülümseyen Bobo & büyük papatya -->
        <path d="M236 112 C222 66 244 56 258 94 M294 112 C308 66 286 56 272 94" fill="#E39B5A"/>
        <path d="M216 170 C216 108 314 108 314 170 C314 220 288 238 265 238 C242 238 216 220 216 170 Z" fill="#E39B5A"/>
        <path d="M242 184 C248 168 282 168 288 184 C288 206 242 206 242 184 Z" fill="#FFF4E0"/>
        <circle cx="246" cy="160" r="6.5" fill="#3D322C" stroke="none"/><circle cx="284" cy="160" r="6.5" fill="#3D322C" stroke="none"/>
        <path d="M254 192 Q265 202 276 192" fill="none" stroke-width="4"/>
        <!-- Sağda müzikli ksilofon -->
        <rect x="356" y="196" width="108" height="44" rx="12" fill="#FFFDF8"/>
        <rect x="366" y="188" width="16" height="58" rx="6" fill="#E07A5F"/>
        <rect x="390" y="192" width="16" height="52" rx="6" fill="#F4C76E"/>
        <rect x="414" y="196" width="16" height="46" rx="6" fill="#81B29A"/>
        <rect x="438" y="200" width="16" height="40" rx="6" fill="#6FA9C8"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 320" width="520" height="320" role="img" aria-label="5-7 Yaş Masal Kâşifi Dünyası">
    <defs>
      ${PAPER_FILTER(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7EDF8"/>
        <stop offset="100%" stop-color="#F6FBFE"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="8" y="8" width="504" height="304" rx="34" fill="url(#${u}_sky)"/>
      <path d="M8 228 C156 186 364 186 512 228 L512 278 C512 298 496 312 476 312 L44 312 C24 312 8 298 8 278 Z" fill="#99C2D8"/>
      <!-- Açık masal kitabı ve uçan yıldızlar -->
      <path d="M52 212 C86 200 116 206 128 220 C140 206 170 200 204 212 L204 268 C170 256 140 262 128 276 C116 262 86 256 52 268 Z" fill="#FFFDF8"/>
      <line x1="128" y1="220" x2="128" y2="276"/>
      <path d="M128 156 L133 170 L147 174 L133 178 L128 192 L123 178 L109 174 L123 170 Z" fill="#FCE08E"/>
      <!-- Kâşif Bobo atkılı -->
      <path d="M236 108 C222 62 244 52 258 90 M294 108 C308 62 286 52 272 90" fill="#E39B5A"/>
      <path d="M216 166 C216 104 314 104 314 166 C314 216 288 234 265 234 C242 234 216 216 216 166 Z" fill="#E39B5A"/>
      <path d="M242 180 C248 164 282 164 288 180 C288 202 242 202 242 180 Z" fill="#FFF4E0"/>
      <circle cx="246" cy="156" r="6.5" fill="#3D322C" stroke="none"/><circle cx="284" cy="156" r="6.5" fill="#3D322C" stroke="none"/>
      <path d="M254 188 Q265 198 276 188" fill="none" stroke-width="4"/>
      <path d="M226 226 C252 240 278 240 304 226 C304 244 286 254 265 254 C244 254 226 244 226 226 Z" fill="#81B29A"/>
      <!-- Sağda pusula & yıldız roketi -->
      <path d="M394 98 C406 68 418 58 426 52 C434 58 446 68 458 98 C462 122 460 144 454 156 L398 156 C392 144 390 122 394 98 Z" fill="#E07A5F"/>
      <circle cx="426" cy="114" r="12" fill="#FFFDF8"/>
      <circle cx="384" cy="236" r="28" fill="#FCE08E"/>
      <polygon points="384,218 392,236 384,254 376,236" fill="#E07A5F"/>
    </g>
  </svg>`;
}

export function renderGateStateSvg(id, uid = 'gs41') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'parent_gate_lantern_lock':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 240" width="280" height="240" role="img" aria-label="Ebeveyn Kapısı Fener Kilidi">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="256" height="216" rx="38" fill="#F4F8F5" stroke="#CFE0D5" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M104 94 C104 58 176 58 176 94" fill="none" stroke-width="8"/>
          <rect x="86" y="94" width="108" height="96" rx="26" fill="#FFFDF8"/>
          <rect x="102" y="110" width="76" height="64" rx="16" fill="#FCE5A2"/>
          <circle cx="140" cy="136" r="11" fill="#3D322C" stroke="none"/>
          <path d="M135 144 L145 144 L148 162 L132 162 Z" fill="#3D322C" stroke="none"/>
          <path d="M52 178 C52 152 78 144 92 158 C84 178 68 188 52 178 Z" fill="#81B29A"/>
          <path d="M228 178 C228 152 202 144 188 158 C196 178 212 188 228 178 Z" fill="#81B29A"/>
        </g>
      </svg>`;

    case 'parent_dashboard_banner':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 220" width="800" height="220" role="img" aria-label="Ebeveyn Köşesi Başlığı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="10" y="10" width="780" height="200" rx="30" fill="#F4F7F4"/>
          <path d="M10 154 C240 120 560 124 790 156 L790 180 C790 198 776 210 758 210 L42 210 C24 210 10 198 10 180 Z" fill="#DAE8DF" stroke="none"/>
          <!-- Sakin zeytin dalı & saat & kitap -->
          <circle cx="96" cy="110" r="46" fill="#FFFDF8"/>
          <circle cx="96" cy="110" r="34" fill="#FCE08E"/>
          <path d="M96 90 L96 110 L112 118" fill="none" stroke-width="5"/>
          <path d="M648 150 L738 150 L738 90 L648 90 Z" fill="#FFFDF8"/>
          <line x1="693" y1="90" x2="693" y2="150"/>
          <path d="M660 110 L682 110 M660 126 L682 126 M704 110 L726 110 M704 126 L726 126" stroke="#81B29A" stroke-width="4"/>
          <circle cx="606" cy="96" r="18" fill="#E07A5F"/>
          <circle cx="574" cy="128" r="14" fill="#81B29A"/>
        </g>
      </svg>`;

    case 'empty_shelf_bobo':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="İlk Eserini Bekleyen Raf">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="296" height="216" rx="36" fill="#FFF9F0" stroke="#ECDCC6" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="46" y="168" width="228" height="20" rx="9" fill="#DDB081"/>
          <rect x="74" y="88" width="84" height="80" rx="12" fill="#FFFDF8" stroke-dasharray="8 6"/>
          <path d="M116 112 L116 144 M100 128 L132 128" stroke="#C8A98E" stroke-width="5"/>
          <circle cx="212" cy="134" r="34" fill="#E39B5A"/>
          <circle cx="202" cy="128" r="4.5" fill="#3D322C" stroke="none"/><circle cx="222" cy="128" r="4.5" fill="#3D322C" stroke="none"/>
          <path d="M204 144 Q212 152 220 144" fill="none" stroke-width="4"/>
        </g>
      </svg>`;

    case 'welcome_back_wreath':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 240" width="280" height="240" role="img" aria-label="Tekrar Hoş Geldin Çelengi">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="256" height="216" rx="38" fill="#FFFBF2" stroke="#EDE0C8" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="140" cy="120" r="68" fill="none" stroke="#81B29A" stroke-width="14"/>
          <circle cx="140" cy="52" r="14" fill="#F4A3B3"/>
          <circle cx="208" cy="120" r="14" fill="#FCE08E"/>
          <circle cx="140" cy="188" r="14" fill="#8BBBD9"/>
          <circle cx="72" cy="120" r="14" fill="#C4B1DF"/>
          <polygon points="140,86 150,108 174,110 156,126 162,150 140,138 118,150 124,126 106,110 130,108" fill="#F7C96B"/>
        </g>
      </svg>`;
  }
}

export function playGateUnlockCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [freq, freq * 1.25].forEach((n, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.08;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.1, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_PROFILE_GATE_PACK41 = {
    PROFILE_AVATARS_4,
    AGE_WORLD_CARDS_2,
    GATE_AND_STATES_4,
    renderProfileAvatarSvg,
    renderAgeWorldCardSvg,
    renderGateStateSvg,
    playGateUnlockCue,
  };
}
