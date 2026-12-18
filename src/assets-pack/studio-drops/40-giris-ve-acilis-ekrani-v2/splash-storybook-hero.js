/**
 * Boya · Duy · Söyle — Studio Drop Paket 40
 * Sinematik Giriş (Splash) & Karşılama Sahnesi UI Kiti v2 (10 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech guaj derinliği
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.042 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="atop"/>
  </filter>
`;

export const SPLASH_BACKDROPS_4 = [
  {
    id: 'splash_morning_meadow',
    tr: 'Sabah Güneşi Açılış',
    en: 'Morning Sun Splash',
    timeOfDay: 'morning',
    greetingTr: 'Günaydın! Yeni bir masal başlıyor.',
    accent: '#E89B62',
    noteFreq: 523.25,
    svgFile: 'splash-backdrop-morning-meadow.svg',
  },
  {
    id: 'splash_day_rainbow',
    tr: 'Gökkuşağı Gündüz Açılış',
    en: 'Daytime Rainbow Splash',
    timeOfDay: 'day',
    greetingTr: 'Hoş geldin! Boyamaya ve keşfetmeye hazır mısın?',
    accent: '#6FA9C8',
    noteFreq: 587.33,
    svgFile: 'splash-backdrop-day-rainbow.svg',
  },
  {
    id: 'splash_sunset_lanterns',
    tr: 'Altın Akşam Fenerleri',
    en: 'Golden Sunset Lanterns',
    timeOfDay: 'sunset',
    greetingTr: 'İyi akşamlar! Sakin bir hikâye seçelim.',
    accent: '#D97C64',
    noteFreq: 659.25,
    svgFile: 'splash-backdrop-sunset-lanterns.svg',
  },
  {
    id: 'splash_night_lullaby',
    tr: 'Yıldızlı Ninni Açılış',
    en: 'Starry Lullaby Splash',
    timeOfDay: 'night',
    greetingTr: 'İyi geceler! Uyku yıldızları bizi bekliyor.',
    accent: '#8D86C9',
    noteFreq: 440.0,
    svgFile: 'splash-backdrop-night-lullaby.svg',
  },
];

export const SPLASH_BRAND_ELEMENTS_6 = [
  {
    id: 'brand_wordmark_emblem',
    tr: 'Boya · Duy · Söyle Masal Amblemi',
    en: 'Storybook Brand Emblem Crest',
    role: 'header_emblem',
    svgFile: 'splash-brand-wordmark-emblem.svg',
  },
  {
    id: 'welcome_bobo_wave',
    tr: 'El Sallayan Karşılama Bobo',
    en: 'Welcoming Waving Bobo',
    role: 'hero_mascot',
    svgFile: 'splash-welcome-bobo-wave.svg',
  },
  {
    id: 'welcome_friends_arch',
    tr: 'Bobo & Dostlar Karşılama Kemeri',
    en: 'Friends Welcome Arch',
    role: 'welcome_vignette',
    svgFile: 'splash-welcome-friends-arch.svg',
  },
  {
    id: 'welcome_cta_ribbon',
    tr: 'Dokunsal Başla Kurdele Çerçevesi',
    en: 'Tactile Start Ribbon Frame',
    role: 'cta_ornament',
    svgFile: 'splash-welcome-cta-ribbon.svg',
  },
  {
    id: 'loading_cloud_balloon',
    tr: 'Yumuşak Yükleme Bulut Balonu',
    en: 'Gentle Loading Cloud Balloon',
    role: 'loading_state',
    svgFile: 'splash-loading-cloud-balloon.svg',
  },
  {
    id: 'sound_chime_crest',
    tr: 'Ses & Müzik Hoş Geldin Rozeti',
    en: 'Warm Audio Chime Crest',
    role: 'audio_hint',
    svgFile: 'splash-sound-chime-crest.svg',
  },
];

export function renderSplashBackdropSvg(id, uid = 'sp40') {
  const u = `${uid}_${id}`;
  const palettes = {
    splash_morning_meadow: {
      sky1: '#BCE3F2',
      sky2: '#F6E8CF',
      sky3: '#FFF7E8',
      orb: '#FBE08C',
      orbGlow: '#FFF5C4',
      hillFar: '#B7D4B2',
      hillMid: '#98C49B',
      hillNear: '#7CAF85',
      path: '#F7E7CD',
      roof1: '#E28164',
      roof2: '#99B8D4',
      windowGlow: '#FFF4C8',
      isNight: false,
      hasRainbow: false,
      hasLanterns: false,
    },
    splash_day_rainbow: {
      sky1: '#8EC6E2',
      sky2: '#CDE9F4',
      sky3: '#FFFBF2',
      orb: '#FDE185',
      orbGlow: '#FFF9D6',
      hillFar: '#A9CFA8',
      hillMid: '#8AB98F',
      hillNear: '#74A97E',
      path: '#F9EBD2',
      roof1: '#E07A5F',
      roof2: '#B59AD4',
      windowGlow: '#FFF7D9',
      isNight: false,
      hasRainbow: true,
      hasLanterns: false,
    },
    splash_sunset_lanterns: {
      sky1: '#9E93C2',
      sky2: '#E7A892',
      sky3: '#F9DFBA',
      orb: '#F7B776',
      orbGlow: '#FDE4BA',
      hillFar: '#9AA89B',
      hillMid: '#7D9685',
      hillNear: '#658071',
      path: '#EBD3B4',
      roof1: '#C96D5A',
      roof2: '#8978A8',
      windowGlow: '#FFE394',
      isNight: false,
      hasRainbow: false,
      hasLanterns: true,
    },
    splash_night_lullaby: {
      sky1: '#354166',
      sky2: '#4E5D8A',
      sky3: '#747FA8',
      orb: '#F8E7AF',
      orbGlow: '#FFF4CC',
      hillFar: '#4E6375',
      hillMid: '#3F5666',
      hillNear: '#334857',
      path: '#7B8B99',
      roof1: '#8D6982',
      roof2: '#64769E',
      windowGlow: '#FFE18C',
      isNight: true,
      hasRainbow: false,
      hasLanterns: true,
    },
  };

  const p = palettes[id] || palettes.splash_day_rainbow;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
    <defs>
      ${PAPER_FILTER(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${p.sky1}"/>
        <stop offset="56%" stop-color="${p.sky2}"/>
        <stop offset="100%" stop-color="${p.sky3}"/>
      </linearGradient>
      <radialGradient id="${u}_orb" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${p.orbGlow}" stop-opacity="0.95"/>
        <stop offset="52%" stop-color="${p.orb}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${p.orb}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${u}_mist" cx="50%" cy="100%" r="72%">
        <stop offset="0%" stop-color="#FFFDF8" stop-opacity="${p.isNight ? '0.08' : '0.42'}"/>
        <stop offset="100%" stop-color="#FFFDF8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke-linecap="round" stroke-linejoin="round">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>

      <!-- Göksel ışık halkası -->
      <circle cx="1010" cy="148" r="185" fill="url(#${u}_orb)"/>
      ${
        p.isNight
          ? `<path d="M1020 96 C978 102 958 148 978 184 C996 216 1044 218 1068 186 C1038 194 1006 176 1002 146 C998 122 1006 106 1020 96 Z" fill="${p.orb}" stroke="#3D322C" stroke-width="4.5"/>
             <g fill="#FFF5CC">
               <circle cx="190" cy="106" r="4.5"/><circle cx="318" cy="76" r="3.2"/><circle cx="484" cy="120" r="4"/>
               <circle cx="712" cy="84" r="3.5"/><circle cx="842" cy="134" r="4.5"/><circle cx="1156" cy="96" r="3.8"/>
               <path d="M254 148 L259 162 L273 166 L259 170 L254 184 L249 170 L235 166 L249 162 Z"/>
               <path d="M778 126 L782 138 L794 142 L782 146 L778 158 L774 146 L762 142 L774 138 Z"/>
             </g>`
          : `<circle cx="1010" cy="148" r="56" fill="${p.orb}" stroke="#3D322C" stroke-width="4.5"/>`
      }

      ${
        p.hasRainbow
          ? `<g fill="none" opacity="0.62">
               <path d="M120 490 C280 140 1000 140 1160 490" stroke="#EA8A74" stroke-width="24"/>
               <path d="M148 498 C300 176 980 176 1132 498" stroke="#F6D082" stroke-width="22"/>
               <path d="M174 506 C318 212 962 212 1106 506" stroke="#8BC29E" stroke-width="20"/>
               <path d="M198 514 C336 246 944 246 1082 514" stroke="#85B8D8" stroke-width="18"/>
             </g>`
          : ''
      }

      <!-- Yumuşak guaj bulutlar -->
      <g fill="${p.isNight ? '#6E7BA3' : '#FFFDF8'}" stroke="#3D322C" stroke-width="4" opacity="${p.isNight ? '0.68' : '0.94'}">
        <path d="M106 168 C98 134 138 112 178 122 C202 92 264 96 282 128 C320 124 344 156 328 184 C312 202 134 202 106 168 Z"/>
        <path d="M518 118 C512 94 542 78 572 86 C590 64 636 66 650 92 C678 88 696 112 684 132 C672 146 538 146 518 118 Z"/>
        <path d="M1086 246 C1080 220 1112 204 1144 212 C1162 190 1208 194 1222 218 C1248 216 1266 240 1252 260 C1238 274 1104 274 1086 246 Z"/>
      </g>

      <!-- Uzak tepeler & masal kasabası silüeti -->
      <path d="M-20 468 C220 356 460 398 710 368 C940 340 1120 392 1300 442 L1300 720 L-20 720 Z" fill="${p.hillFar}" stroke="#3D322C" stroke-width="4.5"/>
      <rect width="1280" height="500" fill="url(#${u}_mist)"/>

      <!-- Sol masal atölye kulübesi -->
      <g stroke="#3D322C" stroke-width="4.5">
        <path d="M148 398 L224 328 L300 398 Z" fill="${p.roof1}"/>
        <rect x="166" y="398" width="116" height="92" rx="10" fill="${p.isNight ? '#C8C5D6' : '#FFF8EC'}"/>
        <rect x="208" y="432" width="32" height="58" rx="14" fill="#81B29A"/>
        <circle cx="224" cy="374" r="14" fill="${p.windowGlow}"/>
        <rect x="256" y="338" width="20" height="36" rx="5" fill="#D5A67E"/>
      </g>

      <!-- Sağ masal kulesi & kitaplık evi -->
      <g stroke="#3D322C" stroke-width="4.5">
        <path d="M976 382 L1054 308 L1132 382 Z" fill="${p.roof2}"/>
        <rect x="996" y="382" width="116" height="104" rx="10" fill="${p.isNight ? '#C5C3D6' : '#FFF8EC'}"/>
        <rect x="1020" y="408" width="28" height="32" rx="8" fill="${p.windowGlow}"/>
        <rect x="1062" y="408" width="28" height="32" rx="8" fill="${p.windowGlow}"/>
        <path d="M1054 274 L1054 310" stroke="#3D322C" stroke-width="4"/>
        <polygon points="1054,274 1094,286 1054,298" fill="#F4C76E"/>
      </g>

      <!-- Orta tepe & ağaçlar -->
      <path d="M-20 524 C280 436 620 462 960 448 C1100 442 1210 472 1300 508 L1300 720 L-20 720 Z" fill="${p.hillMid}" stroke="#3D322C" stroke-width="5"/>

      <!-- Sol & sağ organik masal ağaçları -->
      <g stroke="#3D322C" stroke-width="4.5">
        <path d="M94 548 L94 470" stroke-width="9"/>
        <circle cx="94" cy="442" r="46" fill="${p.isNight ? '#4F7269' : '#7DB38A'}"/>
        <circle cx="62" cy="462" r="30" fill="${p.isNight ? '#43655D' : '#8FC197'}"/>
        <circle cx="126" cy="464" r="28" fill="${p.isNight ? '#597C72' : '#9ACA9E'}"/>

        <path d="M1182 544 L1182 464" stroke-width="9"/>
        <circle cx="1182" cy="436" r="48" fill="${p.isNight ? '#4D6D67' : '#7CB289'}"/>
        <circle cx="1148" cy="458" r="30" fill="${p.isNight ? '#5C7B73' : '#96C79C'}"/>
        <circle cx="1216" cy="460" r="28" fill="${p.isNight ? '#42605A' : '#87BC92'}"/>
      </g>

      <!-- Ön plan çayır & kıvrılan masal patikası -->
      <path d="M-20 578 C320 510 960 510 1300 578 L1300 720 L-20 720 Z" fill="${p.hillNear}" stroke="#3D322C" stroke-width="5"/>
      <path d="M460 720 C510 640 554 584 640 532 C682 532 710 540 732 552 C706 604 756 664 832 720 Z" fill="${p.path}" stroke="#3D322C" stroke-width="4.5"/>

      <!-- Kıyı çiçekleri -->
      <g stroke="#3D322C" stroke-width="3">
        <circle cx="242" cy="618" r="10" fill="#F4A3B3"/><circle cx="242" cy="618" r="4" fill="#FCE08E" stroke="none"/>
        <circle cx="308" cy="648" r="9" fill="#FFFDF8"/><circle cx="308" cy="648" r="4" fill="#F4C76E" stroke="none"/>
        <circle cx="968" cy="624" r="10" fill="#F6D082"/><circle cx="968" cy="624" r="4" fill="#E07A5F" stroke="none"/>
        <circle cx="1044" cy="652" r="9" fill="#C4B1DF"/><circle cx="1044" cy="652" r="4" fill="#FFFDF8" stroke="none"/>
      </g>

      ${
        p.hasLanterns
          ? `<g>
               <path d="M126 426 Q640 520 1154 426" fill="none" stroke="#3D322C" stroke-width="3.5" opacity="0.72"/>
               <circle cx="290" cy="462" r="16" fill="#FFE38E" opacity="0.35"/>
               <circle cx="290" cy="462" r="9" fill="#FCE08E" stroke="#3D322C" stroke-width="3"/>
               <circle cx="480" cy="482" r="16" fill="#F4A3B3" opacity="0.35"/>
               <circle cx="480" cy="482" r="9" fill="#F7B7C2" stroke="#3D322C" stroke-width="3"/>
               <circle cx="800" cy="482" r="16" fill="#FFE38E" opacity="0.35"/>
               <circle cx="800" cy="482" r="9" fill="#FCE08E" stroke="#3D322C" stroke-width="3"/>
               <circle cx="990" cy="462" r="16" fill="#9BC9B8" opacity="0.35"/>
               <circle cx="990" cy="462" r="9" fill="#A9D7C7" stroke="#3D322C" stroke-width="3"/>
             </g>`
          : ''
      }
    </g>
  </svg>`;
}

export function renderSplashBrandElementSvg(id, uid = 'sb40') {
  const u = `${uid}_${id}`;
  switch (id) {
    case 'brand_wordmark_emblem':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" width="640" height="220" role="img" aria-label="Boya Duy Söyle Masal Amblemi">
        <defs>
          ${PAPER_FILTER(u)}
          <linearGradient id="${u}_plaque" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="100%" stop-color="#F7E8D0"/>
          </linearGradient>
        </defs>
        <g filter="url(#${u}_paper)" stroke-linecap="round" stroke-linejoin="round">
          <!-- Arkadaki pastel gökkuşağı tacı -->
          <path d="M170 96 C210 18 430 18 470 96" fill="none" stroke="#E58367" stroke-width="18" opacity="0.85"/>
          <path d="M192 98 C228 38 412 38 448 98" fill="none" stroke="#F4C76E" stroke-width="16" opacity="0.9"/>
          <path d="M214 100 C246 58 394 58 426 100" fill="none" stroke="#82B696" stroke-width="14" opacity="0.9"/>
          <!-- Ana masal plakası -->
          <rect x="44" y="66" width="552" height="122" rx="42" fill="url(#${u}_plaque)" stroke="#3D322C" stroke-width="6"/>
          <rect x="58" y="80" width="524" height="94" rx="32" fill="none" stroke="#E4CEB2" stroke-width="3" stroke-dasharray="10 8"/>
          <!-- Sol boya fırçası -->
          <g transform="translate(86 96)">
            <path d="M12 52 L44 16 L54 26 L22 62 Z" fill="#E8B478" stroke="#3D322C" stroke-width="4"/>
            <path d="M44 16 C52 2 70 2 70 16 C66 26 58 28 54 26 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
          </g>
          <!-- Sağ müzik notası & yıldız -->
          <g transform="translate(500 94)">
            <circle cx="16" cy="48" r="11" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
            <path d="M26 46 L26 12 L52 6 L52 38" fill="none" stroke="#3D322C" stroke-width="4.5"/>
            <circle cx="42" cy="40" r="10" fill="#6FA9C8" stroke="#3D322C" stroke-width="4"/>
          </g>
          <!-- Başlık -->
          <text x="320" y="132" text-anchor="middle" fill="#3D322C" font-family="Outfit, system-ui, sans-serif" font-weight="700" font-size="42" letter-spacing="-0.5">Boya · Duy · Söyle</text>
          <text x="320" y="160" text-anchor="middle" fill="#7C6456" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="600" font-size="16" letter-spacing="1.4">MASAL KASABASI &amp; YARATICI OYUN</text>
        </g>
      </svg>`;

    case 'welcome_bobo_wave':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340" width="320" height="340" role="img" aria-label="Karşılama Bobo">
        <defs>
          ${PAPER_FILTER(u)}
          <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EAA766"/>
            <stop offset="100%" stop-color="#D08244"/>
          </linearGradient>
        </defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="160" cy="310" rx="88" ry="16" fill="#3D322C" opacity="0.14" stroke="none"/>
          <!-- Kulaklar -->
          <path d="M114 96 C92 38 122 24 142 74 Z" fill="url(#${u}_fur)"/>
          <path d="M118 88 C106 54 122 44 134 76 Z" fill="#FFF3DC" stroke-width="4"/>
          <path d="M206 96 C228 38 198 24 178 74 Z" fill="url(#${u}_fur)"/>
          <path d="M202 88 C214 54 198 44 186 76 Z" fill="#FFF3DC" stroke-width="4"/>
          <!-- Ressam beresi -->
          <path d="M112 78 C126 36 206 36 216 78 C186 90 138 90 112 78 Z" fill="#E07A5F"/>
          <path d="M162 46 C164 32 174 30 178 38" fill="none"/>
          <!-- Gövde & önlük -->
          <path d="M98 286 C94 214 118 176 160 176 C202 176 226 214 222 286 C192 302 128 302 98 286 Z" fill="url(#${u}_fur)"/>
          <path d="M122 288 C122 228 136 202 160 202 C184 202 198 228 198 288 C176 298 144 298 122 288 Z" fill="#85B89E"/>
          <rect x="142" y="236" width="36" height="28" rx="10" fill="#FFF5E2" stroke-width="4"/>
          <!-- Sağ el sallayan kol -->
          <path d="M214 212 C248 188 268 156 260 134 C252 118 232 124 226 144 C222 160 208 182 196 192" fill="url(#${u}_fur)"/>
          <!-- Sol elinde fırça -->
          <path d="M106 216 C76 224 62 246 74 260 C86 270 108 256 116 244" fill="url(#${u}_fur)"/>
          <path d="M68 258 L38 198 L48 192 L78 252 Z" fill="#F2CC8F" stroke-width="4.5"/>
          <path d="M38 198 C28 178 44 166 56 178 C58 186 52 194 48 192 Z" fill="#6FA9C8" stroke-width="4.5"/>
          <!-- Baş -->
          <path d="M98 134 C98 76 222 76 222 134 C222 184 194 202 160 202 C126 202 98 184 98 134 Z" fill="url(#${u}_fur)"/>
          <path d="M130 156 C138 136 182 136 190 156 C192 180 176 192 160 192 C144 192 128 180 130 156 Z" fill="#FFF4E0" stroke-width="4.5"/>
          <!-- Gözler, allık ve sıcak gülüş -->
          <circle cx="134" cy="130" r="10" fill="#3D322C" stroke="none"/>
          <circle cx="130" cy="126" r="3.5" fill="#FFFDF8" stroke="none"/>
          <circle cx="186" cy="130" r="10" fill="#3D322C" stroke="none"/>
          <circle cx="182" cy="126" r="3.5" fill="#FFFDF8" stroke="none"/>
          <ellipse cx="116" cy="150" rx="11" ry="6.5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <ellipse cx="204" cy="150" rx="11" ry="6.5" fill="#EE9A82" opacity="0.52" stroke="none"/>
          <path d="M152 152 C156 146 164 146 168 152 C164 160 156 160 152 152 Z" fill="#3D322C" stroke="none"/>
          <path d="M144 168 Q160 184 176 168" fill="none" stroke-width="5.2"/>
          <!-- Pırıltılar -->
          <path d="M276 102 L281 114 L293 118 L281 122 L276 134 L271 122 L259 118 L271 114 Z" fill="#FCE08E" stroke-width="3.5"/>
        </g>
      </svg>`;

    case 'welcome_friends_arch':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240" role="img" aria-label="Bobo ve Dostlar Karşılama Kemeri">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M40 206 C76 58 404 58 440 206" fill="none" stroke="#85B89E" stroke-width="18"/>
          <path d="M58 206 C92 78 388 78 422 206" fill="none" stroke="#F4C76E" stroke-width="12"/>
          <!-- Kirpi Pipo (sol) -->
          <circle cx="116" cy="168" r="36" fill="#C79263"/>
          <circle cx="116" cy="176" r="24" fill="#F8E7CE"/>
          <circle cx="106" cy="172" r="4" fill="#3D322C" stroke="none"/><circle cx="126" cy="172" r="4" fill="#3D322C" stroke="none"/>
          <path d="M110 184 Q116 190 122 184" fill="none" stroke-width="3.5"/>
          <!-- Baykuş Lulu (orta) -->
          <ellipse cx="240" cy="144" rx="38" ry="44" fill="#B59AD4"/>
          <ellipse cx="240" cy="158" rx="24" ry="26" fill="#FFF5E6"/>
          <circle cx="226" cy="136" r="10" fill="#FFFDF8"/><circle cx="226" cy="136" r="4" fill="#3D322C" stroke="none"/>
          <circle cx="254" cy="136" r="10" fill="#FFFDF8"/><circle cx="254" cy="136" r="4" fill="#3D322C" stroke="none"/>
          <polygon points="234,148 246,148 240,158" fill="#F4C264"/>
          <!-- Kaplumbağa Toto (sağ) -->
          <path d="M324 186 C324 140 404 140 404 186 Z" fill="#82B696"/>
          <circle cx="388" cy="166" r="18" fill="#A9CFA2"/>
          <circle cx="394" cy="162" r="3.5" fill="#3D322C" stroke="none"/>
          <path d="M386 172 Q394 178 400 172" fill="none" stroke-width="3"/>
          <!-- Çiçekler -->
          <circle cx="180" cy="84" r="12" fill="#F4A3B3"/><circle cx="300" cy="84" r="12" fill="#FCE08E"/>
        </g>
      </svg>`;

    case 'welcome_cta_ribbon':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 120" width="420" height="120" role="img" aria-label="Başla Kurdele Çerçevesi">
        <defs>${PAPER_FILTER(u)}</defs>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 36 L68 36 L58 62 L68 88 L22 88 L36 62 Z" fill="#E89A68"/>
          <path d="M398 36 L352 36 L362 62 L352 88 L398 88 L384 62 Z" fill="#E89A68"/>
          <rect x="52" y="20" width="316" height="80" rx="34" fill="#E07A5F"/>
          <rect x="64" y="30" width="292" height="54" rx="24" fill="#EC8D73" stroke="none"/>
          <polygon points="94,46 98,55 108,56 100,63 102,73 94,68 86,73 88,63 80,56 90,55" fill="#FFF3C4" stroke-width="2.5"/>
          <polygon points="326,46 330,55 340,56 332,63 334,73 326,68 318,73 320,63 312,56 322,55" fill="#FFF3C4" stroke-width="2.5"/>
        </g>
      </svg>`;

    case 'loading_cloud_balloon':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Yükleme Bulut Balonu">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="46" fill="#F2F9FD" stroke="#D2E5F2" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M120 40 C158 40 182 68 178 106 C174 136 150 156 136 164 L104 164 C90 156 66 136 62 106 C58 68 82 40 120 40 Z" fill="#F4A3B3"/>
          <path d="M120 40 C138 56 142 128 130 164 M120 40 C102 56 98 128 110 164" fill="none" stroke="#FFFDF8" stroke-width="5"/>
          <line x1="108" y1="164" x2="108" y2="180"/><line x1="132" y1="164" x2="132" y2="180"/>
          <rect x="98" y="180" width="44" height="26" rx="8" fill="#E3AD74"/>
          <path d="M44 198 C40 184 56 174 72 178 C82 164 108 166 116 180 C132 178 142 192 134 204 Z" fill="#FFFDF8"/>
        </g>
      </svg>`;

    case 'sound_chime_crest':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Ses ve Müzik Rozeti">
        <defs>${PAPER_FILTER(u)}</defs>
        <rect x="12" y="12" width="216" height="216" rx="46" fill="#FFF7EB" stroke="#F0DBC0" stroke-width="4"/>
        <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="120" cy="120" r="68" fill="#FCE08E"/>
          <circle cx="120" cy="120" r="52" fill="#FFF9EC" stroke="#E5BE74" stroke-width="3.5"/>
          <circle cx="102" cy="142" r="14" fill="#E07A5F"/>
          <circle cx="144" cy="134" r="14" fill="#81B29A"/>
          <path d="M115 140 L115 86 L157 76 L157 132" fill="none" stroke-width="6"/>
          <path d="M115 102 L157 92" fill="none" stroke-width="5"/>
        </g>
      </svg>`;
  }
}

export function playWelcomeArpeggio() {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + idx * 0.085;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  } catch {
    // Web Audio kapalıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_SPLASH_V2_PACK40 = {
    SPLASH_BACKDROPS_4,
    SPLASH_BRAND_ELEMENTS_6,
    renderSplashBackdropSvg,
    renderSplashBrandElementSvg,
    playWelcomeArpeggio,
  };
}
