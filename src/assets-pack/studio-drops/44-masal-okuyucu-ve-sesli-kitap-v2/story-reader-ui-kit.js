/**
 * Boya · Duy · Söyle — Paket 44: Sinematik Masal Okuyucu, Sesli Kitap & Gece Okuma UI Seti v2
 * Art Bible: #3D322C organik kontur, kâğıt greni filtresi, Calm Tech sulu boya paleti.
 * 10 bağımsız UI SVG (2 Açık Kitap Sahnesi + 6 Dokunsal Okuyucu Kontrolü + 2 Bölüm/Uyku Rozeti)
 * + 4 çift dilli (TR/EN) & yaş uyumlu canlı okuyucu sayfası + Web Audio sayfa çevirme tınısı.
 */

const INK = '#3D322C';

function paperFilter(id) {
  return `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="29" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`;
}

export const READER_SPREADS_2 = [
  {
    id: 'spread_day_storybook',
    tr: 'Gündüz Açık Masal Kitabı',
    en: 'Daytime Open Storybook Spread',
    mode: 'day',
    descTr: 'Keten masa üzerinde bez ciltli, kırmızı ayraçlı sıcak okuma sahnesi',
  },
  {
    id: 'spread_night_lullaby_book',
    tr: 'Akşam Fenerli Uyku Kitabı',
    en: 'Evening Lantern Bedtime Book',
    mode: 'night',
    descTr: 'Kısık amber ışıklı, yıldızlı ve sakinleştirici uyku masalı sahnesi',
  },
];

export const READER_CONTROLS_6 = [
  { id: 'ctrl_audio_play_orb', tr: 'Sesli Dinle', en: 'Audio Play Orb', accent: '#C86D4A' },
  { id: 'ctrl_narrator_voice_wave', tr: 'Masalcı Dalgası', en: 'Narrator Voice Wave', accent: '#73AECF' },
  { id: 'ctrl_bilingual_globe', tr: 'TR / EN Dil Küresi', en: 'Bilingual Globe', accent: '#81B29A' },
  { id: 'ctrl_age_font_lens', tr: '3–4 / 5–7 Yazı Boyutu', en: 'Age Text Lens', accent: '#E8B858' },
  { id: 'ctrl_bedtime_dimmer_moon', tr: 'Uyku Işık Kısıcı', en: 'Bedtime Moon Dimmer', accent: '#9B87C4' },
  { id: 'ctrl_page_curl_arrow', tr: 'Sayfa Çevir', en: 'Page Curl Turn', accent: '#D98A6C' },
];

export const READER_BADGES_2 = [
  { id: 'badge_chapter_star', tr: 'Masal Tamamlandı Yıldızı', en: 'Story Complete Star Badge' },
  { id: 'badge_goodnight_cloud', tr: 'İyi Geceler Uyku Bulutu', en: 'Goodnight Lullaby Cloud Badge' },
];

export const DEMO_READER_PAGES_4 = [
  {
    page: 1,
    chapterTr: 'Bölüm 1 · Sabah Çayırı',
    chapterEn: 'Chapter 1 · Morning Meadow',
    text34Tr: 'Bobo sarı fenerini aldı. Çayırda küçük bir ışık parladı!',
    text57Tr: 'Bobo sabah çiyinin üstünden hoplayarak geçti ve sarı feneriyle gizli bir patika keşfetti.',
    textEn: 'Bobo picked up his warm lantern and spotted a tiny golden glow across the meadow.',
    highlightWordTr: 'Fener',
    highlightWordEn: 'Lantern',
    accent: '#E8B858',
  },
  {
    page: 2,
    chapterTr: 'Bölüm 2 · Kirpi Pipo ile Karşılaşma',
    chapterEn: 'Chapter 2 · Meeting Pipo the Hedgehog',
    text34Tr: 'Kirpi Pipo gülümsedi. Sepetinde üç tatlı böğürtlen vardı.',
    text57Tr: 'Meşe ağacının altında Kirpi Pipo sırt çantasını açtı ve dostlarıyla paylaşmak için böğürtlen ikram etti.',
    textEn: 'Under the oak tree, Pipo smiled and shared sweet berries from his woven picnic basket.',
    highlightWordTr: 'Paylaşmak',
    highlightWordEn: 'Sharing',
    accent: '#81B29A',
  },
  {
    page: 3,
    chapterTr: 'Bölüm 3 · Gökkuşağı Köprüsü',
    chapterEn: 'Chapter 3 · The Rainbow Bridge',
    text34Tr: 'Yağmur dindi. Gökyüzünde yumuşak bir gökkuşağı açtı!',
    text57Tr: 'Dere kenarındaki ince yağmur dinince, bulutların arasından yedi renkli pastel bir köprü uzandı.',
    textEn: 'When the gentle rain stopped, a soft pastel rainbow arched peacefully above the stream.',
    highlightWordTr: 'Gökkuşağı',
    highlightWordEn: 'Rainbow',
    accent: '#73AECF',
  },
  {
    page: 4,
    chapterTr: 'Bölüm 4 · Yıldızlı İyi Geceler',
    chapterEn: 'Chapter 4 · Starry Goodnight',
    text34Tr: 'Ay Dede göz kırptı. Bobo yastığına sarılıp derin nefes aldı.',
    text57Tr: 'Akşam fenerleri kısıldı, ateşböcekleri ninni söyledi ve Bobo tatlı düşler görmek için gözlerini kapadı.',
    textEn: 'The paper lanterns dimmed softly as Bobo took a slow, calm breath and drifted into sweet dreams.',
    highlightWordTr: 'İyi Geceler',
    highlightWordEn: 'Goodnight',
    accent: '#9B87C4',
  },
];

export function renderReaderSpreadSvg(spreadId, uid = 'p44') {
  const fId = `${uid}_${spreadId}_paper`;
  const gBg = `${uid}_${spreadId}_bg`;
  const gPageL = `${uid}_${spreadId}_pagel`;
  const gPageR = `${uid}_${spreadId}_pager`;
  const isNight = spreadId === 'spread_night_lullaby_book';

  const bg1 = isNight ? '#2B314E' : '#F4EBDD';
  const bg2 = isNight ? '#1D2238' : '#E7D8C3';
  const cover = isNight ? '#5C4F7B' : '#C86D4A';
  const pageL1 = isNight ? '#F6ECD8' : '#FFFDF8';
  const pageL2 = isNight ? '#EADBBF' : '#F6ECE0';
  const pageR1 = isNight ? '#F3E7CF' : '#FFFDF8';
  const pageR2 = isNight ? '#E7D6B7' : '#F3E7D7';

  const ambient = isNight
    ? `<circle cx="640" cy="112" r="220" fill="#F8D286" opacity="0.12"/>
       <circle cx="146" cy="112" r="5" fill="#FCE6A6" opacity="0.85"/>
       <circle cx="1142" cy="138" r="6" fill="#FCE6A6" opacity="0.85"/>
       <circle cx="1064" cy="84" r="3.5" fill="#FCE6A6" opacity="0.7"/>
       <path d="M180 86 A22 22 0 1 0 206 112 A17 17 0 1 1 180 86 Z" fill="#F8D98A" stroke="${INK}" stroke-width="3.5"/>`
    : `<circle cx="1146" cy="96" r="54" fill="#F5D78E" opacity="0.32"/>
       <path d="M98 118 C120 96 154 96 168 124 C144 134 114 134 98 118 Z" fill="#81B29A" opacity="0.55" stroke="${INK}" stroke-width="3.5"/>
       <path d="M1120 598 C1146 576 1184 580 1196 608 C1168 620 1138 616 1120 598 Z" fill="#81B29A" opacity="0.5" stroke="${INK}" stroke-width="3.5"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${spreadId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <linearGradient id="${gPageL}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${pageL1}"/>
        <stop offset="100%" stop-color="${pageL2}"/>
      </linearGradient>
      <linearGradient id="${gPageR}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${pageR2}"/>
        <stop offset="100%" stop-color="${pageR1}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gBg})"/>
    <g filter="url(#${fId})">
      ${ambient}
      <!-- Hardcover base -->
      <rect x="116" y="88" width="1048" height="552" rx="34" fill="${cover}" stroke="${INK}" stroke-width="6"/>
      <!-- Page thickness edges -->
      <rect x="136" y="106" width="1008" height="516" rx="22" fill="#E6D5BC" stroke="${INK}" stroke-width="4.5"/>
      <!-- Left Page -->
      <path d="M150 116 Q395 96 640 128 L640 606 Q395 578 150 604 Z" fill="url(#${gPageL})" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Right Page -->
      <path d="M640 128 Q885 96 1130 116 L1130 604 Q885 578 640 606 Z" fill="url(#${gPageR})" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Spine crease -->
      <line x1="640" y1="128" x2="640" y2="606" stroke="${INK}" stroke-width="4" opacity="0.45"/>
      <!-- Bookmark ribbon -->
      <path d="M624 122 L656 122 L656 226 L640 206 L624 226 Z" fill="${isNight ? '#F2CC6B' : '#D96B52'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Subtle illustration frame on Left Page -->
      <rect x="196" y="162" width="400" height="394" rx="22" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="8 8" opacity="0.28"/>
      <!-- Subtle prose guide lines on Right Page -->
      <line x1="704" y1="224" x2="1054" y2="224" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
      <line x1="704" y1="274" x2="1018" y2="274" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
      <line x1="704" y1="324" x2="1044" y2="324" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
      <line x1="704" y1="374" x2="960" y2="374" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
    </g>
  </svg>`;
}

export function renderReaderControlSvg(ctrlId, uid = 'p44') {
  const fId = `${uid}_${ctrlId}_paper`;
  const gBg = `${uid}_${ctrlId}_bg`;
  let inner = '';

  if (ctrlId === 'ctrl_audio_play_orb') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="45%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#F29E7A"/>
          <stop offset="100%" stop-color="#C86D4A"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M88 70 L152 110 L88 150 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M164 84 A36 36 0 0 1 164 136" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
      </g>`;
  } else if (ctrlId === 'ctrl_narrator_voice_wave') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D5EAF4"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="188" height="188" rx="46" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <line x1="56" y1="92" x2="56" y2="128" stroke="#73AECF" stroke-width="14" stroke-linecap="round"/>
        <line x1="82" y1="68" x2="82" y2="152" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
        <line x1="110" y1="54" x2="110" y2="166" stroke="#E8B858" stroke-width="14" stroke-linecap="round"/>
        <line x1="138" y1="74" x2="138" y2="146" stroke="#81B29A" stroke-width="14" stroke-linecap="round"/>
        <line x1="164" y1="92" x2="164" y2="128" stroke="#9B87C4" stroke-width="14" stroke-linecap="round"/>
        <line x1="56" y1="92" x2="56" y2="128" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="82" y1="68" x2="82" y2="152" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="110" y1="54" x2="110" y2="166" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="138" y1="74" x2="138" y2="146" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="164" y1="92" x2="164" y2="128" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>`;
  } else if (ctrlId === 'ctrl_bilingual_globe') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FBF6"/>
          <stop offset="100%" stop-color="#D7ECE0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <circle cx="110" cy="110" r="62" fill="#89C2DB" stroke="${INK}" stroke-width="5"/>
        <path d="M68 92 C86 84 98 96 92 114 C86 128 70 132 62 120 Z" fill="#81B29A" stroke="${INK}" stroke-width="4"/>
        <path d="M120 74 C140 72 154 90 148 112 C142 128 124 126 120 108 Z" fill="#81B29A" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="110" cy="110" rx="28" ry="62" fill="none" stroke="${INK}" stroke-width="3.5"/>
        <line x1="48" y1="110" x2="172" y2="110" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="164" cy="58" r="14" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
      </g>`;
  } else if (ctrlId === 'ctrl_age_font_lens') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F6E5B8"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="188" height="188" rx="46" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <line x1="138" y1="138" x2="172" y2="172" stroke="#C5905B" stroke-width="18" stroke-linecap="round"/>
        <line x1="138" y1="138" x2="172" y2="172" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="98" cy="98" r="52" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/>
        <path d="M74 114 L92 74 L110 114 M80 102 L104 102" fill="none" stroke="#C86D4A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="122" cy="108" r="7" fill="#81B29A" stroke="${INK}" stroke-width="3"/>
      </g>`;
  } else if (ctrlId === 'ctrl_bedtime_dimmer_moon') {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#4A456D"/>
          <stop offset="100%" stop-color="#2D2A4A"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M126 52 A48 48 0 1 0 162 134 A36 36 0 1 1 126 52 Z" fill="#F8DC88" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="146" y1="112" x2="146" y2="154" stroke="#F8DC88" stroke-width="4" stroke-linecap="round"/>
        <circle cx="146" cy="160" r="9" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="72" cy="68" r="4" fill="#FFF7D6"/>
        <circle cx="152" cy="70" r="5" fill="#FFF7D6"/>
      </g>`;
  } else {
    inner = `
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F2E4D2"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="188" height="188" rx="46" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M56 58 L142 58 L166 96 L166 164 L56 164 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M142 58 L142 96 L166 96 Z" fill="#E9D6BE" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M80 116 L134 116 M114 96 L136 116 L114 136" fill="none" stroke="#C86D4A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${ctrlId}">${inner}</svg>`;
}

export function renderReaderBadgeSvg(badgeId, uid = 'p44') {
  const fId = `${uid}_${badgeId}_paper`;
  const gBg = `${uid}_${badgeId}_bg`;

  if (badgeId === 'badge_chapter_star') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320" role="img" aria-label="${badgeId}">
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF4"/>
          <stop offset="100%" stop-color="#F5E5C4"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="368" height="288" rx="40" fill="url(#${gBg})" stroke="${INK}" stroke-width="6"/>
      <g filter="url(#${fId})">
        <path d="M150 202 L126 276 L166 254 L190 278 L200 212 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M250 202 L274 276 L234 254 L210 278 L200 212 Z" fill="#81B29A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M200 44 L224 102 L286 108 L238 148 L254 210 L200 176 L146 210 L162 148 L114 108 L176 102 Z" fill="#F4CC6A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="182" cy="130" r="5" fill="${INK}"/>
        <circle cx="218" cy="130" r="5" fill="${INK}"/>
        <path d="M190 144 Q200 154 210 144" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="168" cy="140" r="7" fill="#EA9AB2" opacity="0.65"/>
        <circle cx="232" cy="140" r="7" fill="#EA9AB2" opacity="0.65"/>
        <circle cx="96" cy="84" r="7" fill="#73AECF" stroke="${INK}" stroke-width="3"/>
        <circle cx="308" cy="94" r="6" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320" role="img" aria-label="${badgeId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3C3963"/>
        <stop offset="100%" stop-color="#272545"/>
      </linearGradient>
    </defs>
    <rect x="16" y="16" width="368" height="288" rx="40" fill="url(#${gBg})" stroke="${INK}" stroke-width="6"/>
    <g filter="url(#${fId})">
      <circle cx="96" cy="82" r="4.5" fill="#FFF7D6"/>
      <circle cx="310" cy="74" r="5" fill="#FFF7D6"/>
      <circle cx="284" cy="112" r="3.5" fill="#FFF7D6"/>
      <path d="M222 64 A42 42 0 1 0 258 134 A32 32 0 1 1 222 64 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M98 228 C72 228 66 188 94 176 C94 138 142 122 174 142 C196 116 250 122 264 156 C298 160 310 202 284 226 C272 232 120 232 98 228 Z" fill="#EDE6F7" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M162 184 Q172 192 182 184" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M214 184 Q224 192 234 184" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M190 198 Q198 206 206 198" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="152" cy="196" r="7" fill="#EA9AB2" opacity="0.55"/>
      <circle cx="244" cy="196" r="7" fill="#EA9AB2" opacity="0.55"/>
    </g>
  </svg>`;
}

export function playPageTurnChime(isNight = false) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = isNight ? [392.0, 493.88] : [523.25, 659.25];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.08 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.32);
    });
    setTimeout(() => ctx.close().catch(() => {}), 550);
  } catch {
    // Sessiz devam
  }
}

if (typeof window !== 'undefined') {
  window.BDS_STORY_READER_PACK44 = {
    READER_SPREADS_2,
    READER_CONTROLS_6,
    READER_BADGES_2,
    DEMO_READER_PAGES_4,
    renderReaderSpreadSvg,
    renderReaderControlSvg,
    renderReaderBadgeSvg,
    playPageTurnChime,
  };
}
