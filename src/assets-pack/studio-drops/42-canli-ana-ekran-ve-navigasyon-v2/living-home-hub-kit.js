/**
 * Boya · Duy · Söyle — Studio Drop Paket 42
 * Canlı Masal Ana Ekranı & Dokunsal Gezinme UI Kiti v2 (10 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.74" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.042 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="atop"/>
  </filter>
`;

export const HOME_PORTALS_6 = [
  {
    id: 'portal_coloring_studio',
    tr: 'Boyama & Teraryum',
    en: 'Coloring & Living Terrarium',
    subtitleTr: 'Boya, canlandır, bahçene gönder',
    routeHint: 'coloring',
    accent: '#E07A5F',
    surface: '#FFF5EB',
    noteFreq: 523.25,
    svgFile: 'home-portal-coloring-studio.svg',
  },
  {
    id: 'portal_story_library',
    tr: 'Masal Kitaplığı',
    en: 'Interactive Story Library',
    subtitleTr: 'Seçimli, sesli ve sakin masallar',
    routeHint: 'stories',
    accent: '#6FA9C8',
    surface: '#F0F8FC',
    noteFreq: 587.33,
    svgFile: 'home-portal-story-library.svg',
  },
  {
    id: 'portal_living_town',
    tr: 'Yaşayan Kasaba',
    en: 'Living Storybook Town',
    subtitleTr: 'Duraklara dokun, sürprizleri keşfet',
    routeHint: 'town',
    accent: '#7EB38A',
    surface: '#F1FAF3',
    noteFreq: 659.25,
    svgFile: 'home-portal-living-town.svg',
  },
  {
    id: 'portal_workshops_play',
    tr: 'Atölyeler & Meslekler',
    en: 'Workshops & Professions',
    subtitleTr: 'Fırın, terzi, garaj ve origami masası',
    routeHint: 'workshops',
    accent: '#D99B52',
    surface: '#FFF9EC',
    noteFreq: 698.46,
    svgFile: 'home-portal-workshops-play.svg',
  },
  {
    id: 'portal_music_rhythm',
    tr: 'Müzik & Hareket',
    en: 'Music & Sunny Games',
    subtitleTr: 'Orman orkestrası ve spor oyunları',
    routeHint: 'music',
    accent: '#DE8A9C',
    surface: '#FFF3F6',
    noteFreq: 783.99,
    svgFile: 'home-portal-music-rhythm.svg',
  },
  {
    id: 'portal_calm_bedtime',
    tr: 'Uyku & Duygu Bahçesi',
    en: 'Calm & Bedtime Garden',
    subtitleTr: 'Nefes balonu, iyilik ağacı ve ninni',
    routeHint: 'bedtime',
    accent: '#8D86C9',
    surface: '#F4F2FB',
    noteFreq: 440.0,
    svgFile: 'home-portal-calm-bedtime.svg',
  },
];

export const HOME_WIDGETS_4 = [
  {
    id: 'home_daily_banner_ribbon',
    tr: 'Günün Macerası Kurdele Kartı',
    en: 'Daily Adventure Hero Strip',
    svgFile: 'home-widget-daily-banner-ribbon.svg',
  },
  {
    id: 'home_mood_compass_widget',
    tr: 'Hızlı Duygu Pusulası Kartı',
    en: 'Quick Mood Compass Widget',
    svgFile: 'home-widget-mood-compass.svg',
  },
  {
    id: 'home_parent_corner_card',
    tr: 'Ebeveyn Köşesi Giriş Rozeti',
    en: 'Parent Corner Entry Card',
    svgFile: 'home-widget-parent-corner.svg',
  },
  {
    id: 'home_bedtime_moon_dock',
    tr: 'Akşam Sakin Modu Ay İkonu',
    en: 'Evening Calm Mode Moon Dock',
    svgFile: 'home-widget-bedtime-moon-dock.svg',
  },
];

export function renderHomePortalSvg(id, uid = 'hp42') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'portal_coloring_studio':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Boyama ve Teraryum Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#FFF4E6"/>
          <path d="M8 192 C110 162 310 164 412 192 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#B5D8B2" stroke="none"/>
          <!-- Ressam paleti -->
          <path d="M82 142 C72 90 124 58 186 64 C236 68 262 104 252 142 C244 172 212 166 202 182 C192 198 164 206 132 196 C96 186 86 168 82 142 Z" fill="#F8E2C2"/>
          <circle cx="122" cy="108" r="14" fill="#E07A5F"/><circle cx="164" cy="92" r="14" fill="#F4C76E"/>
          <circle cx="206" cy="108" r="14" fill="#81B29A"/><circle cx="216" cy="146" r="13" fill="#6FA9C8"/>
          <circle cx="134" cy="158" r="14" fill="#FFF4E6"/>
          <!-- Fırça -->
          <path d="M234 196 L320 74 L336 86 L250 208 Z" fill="#DFAA74"/>
          <path d="M320 74 C334 46 364 46 366 72 C358 88 344 92 336 86 Z" fill="#E07A5F"/>
          <!-- Mini cam teraryum -->
          <circle cx="332" cy="176" r="40" fill="#EDF8F2" fill-opacity="0.88"/>
          <path d="M300 192 C318 180 346 180 364 192 C354 208 310 208 300 192 Z" fill="#85B89E"/>
          <path d="M332 184 L332 154 M332 164 C320 156 320 144 332 148 C344 144 344 156 332 164 Z" fill="#F4A3B3"/>
        </g>
      </svg>`;

    case 'portal_story_library':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Masal Kitaplığı Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#EDF7FC"/>
          <circle cx="344" cy="64" r="30" fill="#FCE08E"/>
          <path d="M8 198 C130 166 290 166 412 198 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#A9CEE2" stroke="none"/>
          <!-- Büyük açık masal kitabı -->
          <path d="M76 124 C122 106 178 112 210 132 C242 112 298 106 344 124 L344 214 C298 196 242 202 210 222 C178 202 122 196 76 214 Z" fill="#FFFDF8"/>
          <line x1="210" y1="132" x2="210" y2="222"/>
          <path d="M104 150 L182 154 M104 172 L176 176 M238 154 L316 150 M244 176 L316 172" stroke="#C8B9A6" stroke-width="4.5"/>
          <!-- Kitaptan yükselen masal şatosu & yıldızlar -->
          <path d="M174 114 L174 74 L210 50 L246 74 L246 114 Z" fill="#F4C76E"/>
          <path d="M196 114 L196 86 C196 76 224 76 224 86 L224 114 Z" fill="#E07A5F"/>
          <path d="M126 76 L131 88 L143 92 L131 96 L126 108 L121 96 L109 92 L121 88 Z" fill="#FCE08E"/>
          <path d="M294 64 L298 74 L308 78 L298 82 L294 92 L290 82 L280 78 L290 74 Z" fill="#F4A3B3"/>
        </g>
      </svg>`;

    case 'portal_living_town':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Yaşayan Kasaba Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#EFFAF1"/>
          <path d="M8 176 C120 132 280 144 412 174 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#9BC99F" stroke="none"/>
          <path d="M150 252 C178 214 202 188 236 162 C256 162 272 170 284 180 C266 208 286 232 312 252 Z" fill="#F6E5C8"/>
          <!-- 3 sevimli kasaba evi -->
          <path d="M62 132 L110 86 L158 132 Z" fill="#E07A5F"/>
          <rect x="74" y="132" width="72" height="62" rx="8" fill="#FFFDF8"/>
          <rect x="98" y="156" width="24" height="38" rx="10" fill="#81B29A"/>
          <path d="M174 118 L224 68 L274 118 Z" fill="#F4C76E"/>
          <rect x="186" y="118" width="76" height="66" rx="8" fill="#FFFDF8"/>
          <circle cx="224" cy="144" r="14" fill="#A6D0E4"/>
          <path d="M286 136 L332 94 L378 136 Z" fill="#B59AD4"/>
          <rect x="298" y="136" width="68" height="58" rx="8" fill="#FFFDF8"/>
          <rect x="320" y="156" width="24" height="38" rx="10" fill="#E07A5F"/>
        </g>
      </svg>`;

    case 'portal_workshops_play':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Atölyeler ve Meslekler Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#FFF8EB"/>
          <rect x="34" y="176" width="352" height="56" rx="18" fill="#E6BC8E"/>
          <!-- Fırın simidi (sol) -->
          <path d="M108 106 C132 106 150 124 150 148 C150 172 132 190 108 190 C84 190 66 172 66 148 C66 124 84 106 108 106 Z M108 128 C96 128 88 136 88 148 C88 160 96 168 108 168 C120 168 128 160 128 148 C128 136 120 128 108 128 Z" fill="#E3A154" fill-rule="evenodd"/>
          <!-- Origami kağıt tekne (orta) -->
          <polygon points="214,66 180,136 248,136" fill="#FFFDF8"/>
          <polygon points="154,132 274,132 252,172 176,172" fill="#8BBBD9"/>
          <!-- Ahşap oyuncak kamyon (sağ) -->
          <rect x="286" y="122" width="76" height="54" rx="12" fill="#E07A5F"/>
          <rect x="334" y="134" width="20" height="18" rx="4" fill="#FFFDF8"/>
          <circle cx="304" cy="180" r="14" fill="#6F808F"/><circle cx="346" cy="180" r="14" fill="#6F808F"/>
        </g>
      </svg>`;

    case 'portal_music_rhythm':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Müzik ve Hareket Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#FFF3F6"/>
          <!-- Renkli ksilofon -->
          <rect x="66" y="140" width="190" height="70" rx="16" fill="#FFFDF8"/>
          <rect x="80" y="122" width="24" height="96" rx="9" fill="#E07A5F"/>
          <rect x="114" y="130" width="24" height="84" rx="9" fill="#F4C76E"/>
          <rect x="148" y="138" width="24" height="72" rx="9" fill="#81B29A"/>
          <rect x="182" y="144" width="24" height="62" rx="9" fill="#6FA9C8"/>
          <rect x="216" y="150" width="24" height="52" rx="9" fill="#B59AD4"/>
          <!-- Uçuşan notalar & dostluk kupası -->
          <circle cx="122" cy="78" r="12" fill="#E07A5F"/>
          <path d="M134 78 L134 42 L166 36 L166 68" fill="none" stroke-width="5"/>
          <circle cx="154" cy="70" r="12" fill="#6FA9C8"/>
          <path d="M292 108 L364 108 L356 154 C352 170 342 180 328 180 C314 180 304 170 300 154 Z" fill="#F6C96A"/>
          <rect x="302" y="188" width="52" height="18" rx="6" fill="#8C6B54"/>
        </g>
      </svg>`;

    case 'portal_calm_bedtime':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="Uyku ve Duygu Bahçesi Portalı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="404" height="244" rx="30" fill="#46547F"/>
          <path d="M8 188 C130 156 290 156 412 188 L412 222 C412 238 398 252 382 252 L38 252 C22 252 8 238 8 222 Z" fill="#39496B" stroke="none"/>
          <!-- Hilal ay & uyuyan bulut -->
          <path d="M148 58 C102 66 80 116 102 158 C122 194 176 196 202 162 C168 170 132 150 128 116 C124 90 134 72 148 58 Z" fill="#F8E7AF"/>
          <path d="M196 170 C190 144 218 128 248 134 C266 112 314 114 328 140 C356 138 374 162 362 184 C348 200 214 200 196 170 Z" fill="#FFFDF8"/>
          <path d="M254 160 Q264 168 274 160 M294 160 Q304 168 314 160" fill="none" stroke-width="3.8"/>
          <!-- Yıldızlar -->
          <circle cx="256" cy="70" r="5" fill="#FCE08E" stroke="none"/>
          <circle cx="328" cy="88" r="6" fill="#FCE08E" stroke="none"/>
          <path d="M294 52 L299 64 L311 68 L299 72 L294 84 L289 72 L277 68 L289 64 Z" fill="#FCE08E" stroke-width="2.5"/>
        </g>
      </svg>`;
  }
}

export function renderHomeWidgetSvg(id, uid = 'hw42') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'home_daily_banner_ribbon':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" width="640" height="160" role="img" aria-label="Günün Macerası Bandı">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="10" y="14" width="620" height="132" rx="30" fill="#FFF5E6"/>
          <circle cx="88" cy="80" r="42" fill="#FCE08E"/>
          <polygon points="88,52 96,70 116,72 101,85 105,104 88,94 71,104 75,85 60,72 80,70" fill="#E07A5F"/>
          <path d="M510 56 C532 42 566 48 576 74 C586 100 564 126 538 122 C512 118 498 84 510 56 Z" fill="#81B29A"/>
          <circle cx="542" cy="84" r="14" fill="#FFFDF8"/>
        </g>
      </svg>`;

    case 'home_mood_compass_widget':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Duygu Pusulası">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="44" fill="#FFF9EE" stroke="#EEDBC2" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="120" cy="120" r="72" fill="#FFFDF8"/>
          <circle cx="120" cy="68" r="14" fill="#FCE08E"/>
          <circle cx="172" cy="120" r="14" fill="#8BBBD9"/>
          <circle cx="120" cy="172" r="14" fill="#81B29A"/>
          <circle cx="68" cy="120" r="14" fill="#F4A3B3"/>
          <polygon points="120,84 134,120 120,156 106,120" fill="#E07A5F"/>
          <circle cx="120" cy="120" r="8" fill="#FFFDF8"/>
        </g>
      </svg>`;

    case 'home_parent_corner_card':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Ebeveyn Köşesi Rozeti">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="44" fill="#F2F7F3" stroke="#CFE0D3" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="96" cy="96" r="30" fill="#FCE08E"/>
          <circle cx="96" cy="96" r="12" fill="#FFFDF8"/>
          <path d="M118 118 L174 174 M156 156 L172 140 M144 168 L160 152" fill="none" stroke-width="7"/>
        </g>
      </svg>`;

    case 'home_bedtime_moon_dock':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Akşam Sakin Modu">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="44" fill="#46547F" stroke="#6B79A6" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M132 58 C88 64 66 112 88 152 C108 188 160 190 184 156 C152 164 118 144 114 112 C110 88 120 70 132 58 Z" fill="#F8E7AF"/>
          <path d="M168 72 L173 84 L185 88 L173 92 L168 104 L163 92 L151 88 L163 84 Z" fill="#FFF5C8" stroke-width="2.5"/>
        </g>
      </svg>`;
  }
}

export function playPortalTapCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_HOME_HUB_PACK42 = {
    HOME_PORTALS_6,
    HOME_WIDGETS_4,
    renderHomePortalSvg,
    renderHomeWidgetSvg,
    playPortalTapCue,
  };
}
