/**
 * Boya · Duy · Söyle — Paket 69
 * Pastel Lunapark & Çok Dilli Dünya Dostluk Meydanı UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Pastel Lunapark Dönme Dolabı & Dünya Dostluk Meydanı)
 * - 4 adet 320x320 lunapark oyunu öğesi (Dönme Dolap, Köpük Balonlar, Atlıkarınca, Uçan Balonlar)
 * - 4 adet 320x320 çok dilli Dünya Dostluk selamlama kartı (TR: Merhaba, EN: Hello, ES: Hola, JP: Konnichiwa)
 * + Çok dilli tarayıcı sesli okuma yardımcı fonksiyonu (speakWorldGreeting)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  red: '#D96B52',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  pink: '#E5989B',
  purple: '#9F86C0',
  orange: '#EC9A5B',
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

export const CARNIVAL_WORLD_SCENES_2 = [
  {
    id: 'scene_pastel_ferris_carnival',
    title: 'Pastel Lunapark & Dönme Dolap',
    subtitle: 'Dönme dolabı çevir, köpük balonları yakala ve neşeli melodiyi çal!',
  },
  {
    id: 'scene_world_friendship_square',
    title: 'Dünya Dostluk Meydanı',
    subtitle: 'Dünyanın dört bir yanından dostların selamlarını kendi dillerinde dinle!',
  },
];

export const CARNIVAL_GAMES_4 = [
  {
    id: 'carnival_ferris_wheel',
    tr: 'Dönme Dolap',
    en: 'Ferris Wheel',
    cheerTr: 'Yavaşça gökyüzüne çıkıyoruz, bütün kasaba rengârenk görünüyor!',
    bg: '#FCEFF1',
  },
  {
    id: 'carnival_bubble_pop',
    tr: 'Köpük Balonlar',
    en: 'Soap Bubbles',
    cheerTr: 'Pıt pıt pıt! Gökkuşağı renkli köpük balonlar havada süzülüyor!',
    bg: '#EEF6FA',
  },
  {
    id: 'carnival_carousel_pony',
    tr: 'Atlıkarınca',
    en: 'Carousel',
    cheerTr: 'Tın tın tın! Neşeli atlıkarınca müziğiyle birlikte dönüyoruz!',
    bg: '#FFF8E5',
  },
  {
    id: 'carnival_flying_balloons',
    tr: 'Uçan Balonlar',
    en: 'Party Balloons',
    cheerTr: 'Üç renkli balon bulutlara doğru dostluk dileklerimizi taşıyor!',
    bg: '#F3EFFA',
  },
];

export const WORLD_GREETINGS_4 = [
  {
    id: 'world_tr_merhaba',
    countryTr: 'Türkiye',
    greeting: 'Merhaba!',
    langTag: 'tr-TR',
    phonetic: 'Mer-ha-ba',
    meaningTr: 'Sıcak çay ve dostlukla "Merhaba!" diyoruz.',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'world_en_hello',
    countryTr: 'İngiltere',
    greeting: 'Hello!',
    langTag: 'en-US',
    phonetic: 'He-lo',
    meaningTr: 'İngilizce gülümseyerek "Hello!" yani Merhaba diyoruz.',
    bg: '#EEF5FA',
    accent: '#4C89AD',
  },
  {
    id: 'world_es_hola',
    countryTr: 'İspanya',
    greeting: '¡Hola!',
    langTag: 'es-ES',
    phonetic: 'O-la',
    meaningTr: 'Güneşli İspanya’dan neşeyle "Hola!" yani Merhaba diyoruz.',
    bg: '#FFF7E4',
    accent: '#D98A4E',
  },
  {
    id: 'world_jp_konnichiwa',
    countryTr: 'Japonya',
    greeting: 'Konnichiwa!',
    langTag: 'ja-JP',
    phonetic: 'Kon-ni-çi-va',
    meaningTr: 'Kiraz çiçeklerinin ülkesinden saygıyla "Konnichiwa!" diyoruz.',
    bg: '#FCEFF4',
    accent: '#9F86C0',
  },
];

export function renderCarnivalWorldSceneSvg(sceneId, wheelAngle = 0, uid = 'p69') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_world_friendship_square') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dünya Dostluk Meydanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_fsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="100%" stop-color="#FCF3E4"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_fsky)"/>
    <!-- Festive Pennant Garland Across Sky -->
    <path d="M0 108 Q640 210 1280 108" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="180,140 218,196 248,148" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="390,164 426,220 460,168" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="605,174 640,232 675,174" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="820,168 854,220 890,164" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1032,148 1062,196 1100,140" fill="${C.purple}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Friendly Smiling Earth Globe Center -->
    <circle cx="640" cy="405" r="148" fill="${C.blue}" stroke="${C.ink}" stroke-width="7"/>
    <path d="M542 355 Q585 320 622 365 Q610 420 562 430 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M676 335 Q730 340 742 395 Q700 445 668 410 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="614" cy="400" r="6" fill="${C.ink}"/>
    <circle cx="666" cy="400" r="6" fill="${C.ink}"/>
    <path d="M622 424 Q640 440 658 424" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Cobblestone Friendship Plaza -->
    <path d="M0 535 Q640 475 1280 535 L1280 720 L0 720 Z" fill="#F2DEC2" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Pastel Lunapark ve Dönme Dolap">
  <defs>
    ${f}
    <linearGradient id="${uid}_csky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DDF0FA"/>
      <stop offset="65%" stop-color="#FCEFE6"/>
      <stop offset="100%" stop-color="#FBE3D3"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_csky)"/>
    <!-- Circus Tent Left -->
    <polygon points="88,525 224,296 360,525" fill="${C.pink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="160,525 224,296 288,525" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Rotating Pastel Ferris Wheel Right-Center -->
    <line x1="780" y1="310" x2="660" y2="545" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <line x1="780" y1="310" x2="900" y2="545" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <g transform="rotate(${wheelAngle} 780 310)">
      <circle cx="780" cy="310" r="185" fill="none" stroke="${C.ink}" stroke-width="7"/>
      <line x1="595" y1="310" x2="965" y2="310" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="780" y1="125" x2="780" y2="495" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="650" y1="180" x2="910" y2="440" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="910" y1="180" x2="650" y2="440" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="780" cy="125" r="24" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="965" cy="310" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="780" cy="495" r="24" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="595" cy="310" r="24" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="910" cy="180" r="22" fill="${C.purple}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="650" cy="440" r="22" fill="${C.orange}" stroke="${C.ink}" stroke-width="4.5"/>
    </g>
    <circle cx="780" cy="310" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Meadow Festival Ground -->
    <path d="M0 515 Q420 475 840 520 T1280 495 L1280 720 L0 720 Z" fill="#A6CE9C" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
}

export function renderCarnivalGameSvg(gameId, uid = 'p69g') {
  const item = CARNIVAL_GAMES_4.find((g) => g.id === gameId) || CARNIVAL_GAMES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'carnival_ferris_wheel') {
    art = `
      <line x1="160" y1="152" x2="108" y2="256" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <line x1="160" y1="152" x2="212" y2="256" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="160" cy="152" r="76" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="76" r="16" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="236" cy="152" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="228" r="16" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="84" cy="152" r="16" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="152" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'carnival_bubble_pop') {
    art = `
      <circle cx="128" cy="140" r="46" fill="#DCEFF9" opacity="0.85" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="112" cy="124" r="10" fill="#FFFDF8"/>
      <circle cx="206" cy="120" r="30" fill="#FCE6EC" opacity="0.85" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="192" cy="206" r="38" fill="#E9F7EE" opacity="0.85" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="180" cy="192" r="8" fill="#FFFDF8"/>`;
  } else if (item.id === 'carnival_carousel_pony') {
    art = `
      <polygon points="74,116 160,64 246,116" fill="${C.pink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="160" y1="116" x2="160" y2="236" stroke="${C.yellow}" stroke-width="9"/>
      <ellipse cx="160" cy="176" rx="52" ry="26" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="154" r="20" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="82" y="226" width="156" height="26" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else {
    art = `
      <path d="M116 184 Q124 226 156 260 M160 174 Q160 220 160 260 M204 184 Q196 226 164 260" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="116" cy="136" rx="34" ry="44" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="204" cy="136" rx="34" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="116" rx="38" ry="48" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderWorldGreetingSvg(worldId, uid = 'p69w') {
  const item = WORLD_GREETINGS_4.find((w) => w.id === worldId) || WORLD_GREETINGS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let emblem = '';

  if (item.id === 'world_tr_merhaba') {
    emblem = `
      <!-- Tulip & Warm Tea Glass Motif -->
      <path d="M160 226 L160 158" stroke="${C.green}" stroke-width="9" stroke-linecap="round"/>
      <path d="M116 124 C116 176 204 176 204 124 L182 142 L160 98 L138 142 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="134" cy="200" rx="22" ry="11" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(-24 134 200)"/>
      <ellipse cx="186" cy="200" rx="22" ry="11" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(24 186 200)"/>`;
  } else if (item.id === 'world_en_hello') {
    emblem = `
      <!-- Friendly Red Double-Decker Bus -->
      <rect x="74" y="106" width="172" height="108" rx="20" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="92" y="122" width="44" height="32" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <rect x="148" y="122" width="44" height="32" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <rect x="92" y="168" width="98" height="28" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="114" cy="222" r="22" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="222" r="22" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`;
  } else if (item.id === 'world_es_hola') {
    emblem = `
      <!-- Smiling Sun & Spanish Acoustic Guitar -->
      <circle cx="160" cy="156" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="140" cy="148" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="148" r="6" fill="${C.ink}"/>
      <path d="M144 170 Q160 184 176 170" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M160 66 L160 82 M160 230 L160 246 M70 156 L86 156 M234 156 L250 156" stroke="${C.orange}" stroke-width="9" stroke-linecap="round"/>`;
  } else {
    emblem = `
      <!-- Cherry Blossom (Sakura) Flower -->
      <circle cx="160" cy="108" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="208" cy="144" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="190" cy="202" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="130" cy="202" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="112" cy="144" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="160" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.countryTr} ${item.greeting}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${emblem}
  </g>
</svg>`;
}

export function speakWorldGreeting(text, langTag = 'tr-TR') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langTag;
    utter.rate = 0.88;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function playCarnivalWorldCue(kind = 'carousel') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'pop'
        ? [587.33, 880.0]
        : kind === 'hello'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [523.25, 659.25, 783.99, 659.25, 880.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'pop' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK69_CARNIVAL_WORLD = {
  id: '69-pastel-lunapark-ve-dunya-dostlugu-v2',
  title: 'Pastel Lunapark & Çok Dilli Dünya Dostluk Meydanı UI Seti v2',
  scenes: CARNIVAL_WORLD_SCENES_2,
  games: CARNIVAL_GAMES_4,
  greetings: WORLD_GREETINGS_4,
};
