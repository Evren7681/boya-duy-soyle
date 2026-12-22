/**
 * Boya · Duy · Söyle — Paket 70
 * Çayır Böcekleri & Kelebek Gözlem Bahçesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Çayır & Kelebek Bahçesi, Alacakaranlık Ateşböceği Bahçesi)
 * - 4 adet 320x320 çayır canlısı (Uğur Böceği, Mavi Kelebek, Bal Arısı, Ateşböceği)
 * - 4 adet 320x320 doğa gözlem aracı & çiçek (Ahşap Büyüteç, Beyaz Papatya, Dört Yapraklı Yonca, Açık Gözlem Feneri)
 * + Canlı büyüteçle gözlemle & doğaya bırak üreticisi (renderMagnifierObservationSvg)
 * + Kanat-arp WebAudio ses ipucu (playMeadowCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  meadowLight: '#D9EED4',
  meadow: '#81B87A',
  meadowDeep: '#4F8B5C',
  skyDayTop: '#C9E9F8',
  skyDayBot: '#F6FBF4',
  skyDuskTop: '#243054',
  skyDuskBot: '#465884',
  red: '#D96B52',
  blue: '#6BAAD8',
  blueDeep: '#4784B5',
  yellow: '#F2CC6B',
  amber: '#E8A849',
  lavender: '#A996D1',
  wood: '#B4825A',
  cream: '#FAF5EB',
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

export const MEADOW_SCENES_2 = [
  {
    id: 'scene_sunny_meadow_garden',
    title: 'Güneşli Çayır & Kelebek Bahçesi',
    subtitle: 'Büyüteçle minik çayır dostlarını yakından incele, sonra sevgiyle doğaya bırak!',
  },
  {
    id: 'scene_twilight_firefly_garden',
    title: 'Alacakaranlık Ateşböceği Bahçesi',
    subtitle: 'Akşam serinliğinde ateşböceklerinin yumuşak ışıklarını izle!',
  },
];

export const MEADOW_BUGS_4 = [
  {
    id: 'bug_ladybug',
    tr: 'Uğur Böceği',
    en: 'Ladybug',
    factTr: 'Kırmızı kanatlarında minik benekleri vardır ve bahçedeki yaprakları korur!',
    releaseTr: 'Uğur böceği kanatlarını açıp papatyaların üstüne kondu!',
    bg: '#FCEEE9',
    accent: '#D96B52',
  },
  {
    id: 'bug_blue_butterfly',
    tr: 'Mavi Kelebek',
    en: 'Blue Butterfly',
    factTr: 'İki mavi kanadıyla çiçekten çiçeğe dans ederek polen taşır!',
    releaseTr: 'Mavi kelebek gökyüzüne doğru süzülerek çiçeklere selam verdi!',
    bg: '#EAF4FB',
    accent: '#5C98C8',
  },
  {
    id: 'bug_honeybee',
    tr: 'Bal Arısı',
    en: 'Honeybee',
    factTr: 'Vız vız uçarak çiçeklerden nektar toplar ve altın rengi bal yapar!',
    releaseTr: 'Çalışkan bal arısı vızıldayarak kovanına ve yoncalara uçtu!',
    bg: '#FDF6E2',
    accent: '#D99B38',
  },
  {
    id: 'bug_firefly',
    tr: 'Ateşböceği',
    en: 'Firefly',
    factTr: 'Akşam olunca minik fener gibi parlayıp arkadaşlarına yol gösterir!',
    releaseTr: 'Ateşböceği yıldız gibi parlayarak alacakaranlık çayıra karıştı!',
    bg: '#EFEBF8',
    accent: '#7D6AA8',
  },
];

export const MEADOW_TOOLS_4 = [
  {
    id: 'tool_magnifying_glass',
    tr: 'Ahşap Büyüteç',
    en: 'Magnifying Glass',
    factTr: 'Canlılara dokunmadan yakından bakmamızı sağlayan en nazik kâşif aracı!',
    bg: '#FAF2E6',
  },
  {
    id: 'tool_daisy_flower',
    tr: 'Beyaz Papatya',
    en: 'Daisy Flower',
    factTr: 'Kelebekler ve uğur böcekleri papatyaların sarı kalbinde dinlenmeyi sever!',
    bg: '#F2F9F1',
  },
  {
    id: 'tool_clover_leaf',
    tr: 'Dört Yapraklı Yonca',
    en: 'Four-Leaf Clover',
    factTr: 'Yemyeşil çayırın altında minik böceklere serin gölge sunar!',
    bg: '#E9F5EB',
  },
  {
    id: 'tool_meadow_jar',
    tr: 'Açık Gözlem Feneri',
    en: 'Open Meadow Lantern',
    factTr: 'Kapağı hep açıktır; böcekler isterse içeri bakar, isterse özgürce uçar!',
    bg: '#F4F1FA',
  },
];

export function renderMeadowSceneSvg(sceneId, uid = 'p70') {
  const f = paperFilter(`${uid}_${sceneId}`);
  const isTwilight = sceneId === 'scene_twilight_firefly_garden';

  if (isTwilight) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Alacakaranlık Ateşböceği Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_dusksky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyDuskTop}"/>
      <stop offset="100%" stop-color="${C.skyDuskBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_dusksky)"/>
    <!-- Crescent Moon & Soft Stars -->
    <path d="M1045 86 A56 56 0 1 0 1110 165 A44 44 0 1 1 1045 86 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="220" cy="112" r="5" fill="#FFF8D6"/>
    <circle cx="430" cy="86" r="6" fill="#FFF8D6"/>
    <circle cx="780" cy="120" r="5" fill="#FFF8D6"/>
    <!-- Rolling Twilight Hills -->
    <path d="M0 435 Q330 355 660 430 T1280 410 L1280 720 L0 720 Z" fill="#3B6352" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 520 Q420 450 860 520 T1280 500 L1280 720 L0 720 Z" fill="#2E5142" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Glowing Fireflies -->
    <g opacity="0.92">
      <circle cx="270" cy="340" r="22" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="270" cy="340" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="540" cy="275" r="26" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="540" cy="275" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="890" cy="315" r="24" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="890" cy="315" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="1055" cy="405" r="20" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="1055" cy="405" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
    </g>
    <!-- Night Daisies & Grass Blades -->
    <path d="M160 660 Q175 560 155 510 M195 665 Q215 575 225 535 M1080 665 Q1065 565 1090 520" fill="none" stroke="${C.meadow}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="155" cy="505" r="20" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="155" cy="505" r="8" fill="${C.yellow}"/>
    <circle cx="1090" cy="515" r="20" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="1090" cy="515" r="8" fill="${C.yellow}"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Çayır ve Kelebek Bahçesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_daysky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyDayTop}"/>
      <stop offset="100%" stop-color="${C.skyDayBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_daysky)"/>
    <!-- Gentle Sun & Fluffy Clouds -->
    <circle cx="1090" cy="118" r="56" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M170 150 Q190 105 245 112 Q278 82 325 112 Q368 112 372 150 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M740 132 Q760 95 808 102 Q836 78 876 102 Q910 104 912 132 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Rolling Meadow Hills -->
    <path d="M0 430 Q310 340 650 420 T1280 395 L1280 720 L0 720 Z" fill="${C.meadowLight}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 515 Q420 445 860 515 T1280 495 L1280 720 L0 720 Z" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Garden Fence Left -->
    <g stroke="${C.ink}" stroke-width="5" fill="#D5B28C">
      <rect x="74" y="395" width="24" height="115" rx="8"/>
      <rect x="136" y="390" width="24" height="120" rx="8"/>
      <rect x="198" y="398" width="24" height="112" rx="8"/>
      <rect x="62" y="432" width="174" height="16" rx="6"/>
    </g>
    <!-- Meadow Daisies & Butterflies -->
    <g stroke="${C.ink}" stroke-width="4.5">
      <line x1="210" y1="670" x2="210" y2="560" stroke="${C.meadowDeep}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="210" cy="548" r="24" fill="${C.paper}"/>
      <circle cx="210" cy="548" r="10" fill="${C.yellow}"/>
      <line x1="1045" y1="675" x2="1045" y2="555" stroke="${C.meadowDeep}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="1045" cy="544" r="26" fill="#FCE4EC"/>
      <circle cx="1045" cy="544" r="11" fill="${C.yellow}"/>
      <line x1="965" y1="680" x2="965" y2="590" stroke="${C.meadowDeep}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="965" cy="580" r="19" fill="${C.paper}"/>
      <circle cx="965" cy="580" r="8" fill="${C.amber}"/>
    </g>
  </g>
</svg>`;
}

function drawBugArtwork(bugId) {
  if (bugId === 'bug_ladybug') {
    return `
      <!-- Cute Ladybug -->
      <path d="M134 106 Q118 76 100 84 M186 106 Q202 76 220 84" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="160" cy="118" r="32" fill="${C.ink}"/>
      <circle cx="149" cy="112" r="5" fill="${C.paper}"/>
      <circle cx="171" cy="112" r="5" fill="${C.paper}"/>
      <ellipse cx="160" cy="186" rx="66" ry="62" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
      <line x1="160" y1="126" x2="160" y2="246" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="128" cy="166" r="11" fill="${C.ink}"/>
      <circle cx="192" cy="166" r="11" fill="${C.ink}"/>
      <circle cx="132" cy="208" r="10" fill="${C.ink}"/>
      <circle cx="188" cy="208" r="10" fill="${C.ink}"/>
      <circle cx="160" cy="150" r="6" fill="${C.ink}"/>`;
  }
  if (bugId === 'bug_blue_butterfly') {
    return `
      <!-- Blue Butterfly -->
      <path d="M150 110 Q132 76 116 84 M170 110 Q188 76 204 84" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="106" cy="144" rx="54" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="214" cy="144" rx="54" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="118" cy="206" rx="40" ry="34" fill="#9BC8E8" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="202" cy="206" rx="40" ry="34" fill="#9BC8E8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="96" cy="140" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="224" cy="140" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <rect x="148" y="106" width="24" height="122" rx="12" fill="${C.ink}"/>
      <circle cx="155" cy="122" r="3.5" fill="${C.paper}"/>
      <circle cx="165" cy="122" r="3.5" fill="${C.paper}"/>`;
  }
  if (bugId === 'bug_honeybee') {
    return `
      <!-- Friendly Honeybee -->
      <ellipse cx="136" cy="112" rx="34" ry="26" fill="#E6F4FC" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="184" cy="112" rx="34" ry="26" fill="#E6F4FC" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="162" cy="176" rx="70" ry="50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7"/>
      <path d="M136 128 L136 224 M168 126 L168 226 M198 134 L198 218" stroke="${C.ink}" stroke-width="13"/>
      <circle cx="108" cy="166" r="5.5" fill="${C.ink}"/>
      <path d="M98 184 Q112 195 124 184" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M104 134 Q90 108 78 114" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>`;
  }
  return `
    <!-- Glowing Firefly -->
    <circle cx="198" cy="196" r="46" fill="${C.yellow}" opacity="0.34"/>
    <ellipse cx="144" cy="116" rx="34" ry="22" fill="#E6ECF8" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="182" cy="116" rx="34" ry="22" fill="#E6ECF8" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="156" cy="176" rx="56" ry="38" fill="#5F5A82" stroke="${C.ink}" stroke-width="6.5"/>
    <ellipse cx="196" cy="190" rx="28" ry="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="110" cy="160" r="24" fill="#464166" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="103" cy="155" r="4.5" fill="${C.paper}"/>
    <path d="M100 168 Q110 176 120 168" fill="none" stroke="${C.paper}" stroke-width="3.5" stroke-linecap="round"/>`;
}

export function renderMeadowBugSvg(bugId, uid = 'p70b') {
  const item = MEADOW_BUGS_4.find((b) => b.id === bugId) || MEADOW_BUGS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${drawBugArtwork(item.id)}
  </g>
</svg>`;
}

export function renderMeadowToolSvg(toolId, uid = 'p70t') {
  const item = MEADOW_TOOLS_4.find((t) => t.id === toolId) || MEADOW_TOOLS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'tool_magnifying_glass') {
    art = `
      <line x1="196" y1="196" x2="254" y2="254" stroke="${C.wood}" stroke-width="26" stroke-linecap="round"/>
      <line x1="196" y1="196" x2="254" y2="254" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="142" cy="142" r="74" fill="#E3F4FA" stroke="${C.wood}" stroke-width="18"/>
      <circle cx="142" cy="142" r="82" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="142" r="64" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M106 116 Q120 96 146 96" fill="none" stroke="${C.paper}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (item.id === 'tool_daisy_flower') {
    art = `
      <line x1="160" y1="184" x2="160" y2="268" stroke="${C.meadowDeep}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="96" rx="22" ry="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="204" rx="22" ry="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="106" cy="150" rx="38" ry="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="214" cy="150" rx="38" ry="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="150" r="32" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'tool_clover_leaf') {
    art = `
      <path d="M160 176 Q160 236 138 268" fill="none" stroke="${C.meadowDeep}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="132" cy="124" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="124" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="132" cy="176" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="176" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="150" r="14" fill="${C.meadowDeep}"/>`;
  } else {
    art = `
      <path d="M116 96 Q160 56 204 96" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <rect x="96" y="102" width="128" height="156" rx="30" fill="#E8F4FA" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="108" y="88" width="104" height="22" rx="10" fill="${C.wood}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="145" cy="172" r="18" fill="${C.yellow}" opacity="0.5"/>
      <circle cx="145" cy="172" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="182" cy="144" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderMagnifierObservationSvg(bugId, isReleased = false, uid = 'obs70') {
  const f = paperFilter(`${uid}_obs`);
  const bugTransform = isReleased ? 'translate(54, -46) scale(0.62)' : 'translate(34, 30) scale(0.72)';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Büyüteçle Doğa Gözlemi">
  <defs>${f}</defs>
  <g filter="url(#${uid}_obs_paper)">
    <!-- Handle -->
    <line x1="212" y1="212" x2="282" y2="282" stroke="${C.wood}" stroke-width="28" stroke-linecap="round"/>
    <line x1="212" y1="212" x2="282" y2="282" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <!-- Lens Backdrop -->
    <circle cx="146" cy="146" r="106" fill="${isReleased ? '#EEF8EC' : '#FFFDF8'}" stroke="${C.wood}" stroke-width="18"/>
    <circle cx="146" cy="146" r="115" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="146" cy="146" r="97" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Bug inside lens or fluttering free -->
    <g transform="${bugTransform}">
      ${drawBugArtwork(bugId)}
    </g>
    ${
      isReleased
        ? `<path d="M88 186 Q130 144 184 116" fill="none" stroke="${C.meadowDeep}" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"/>`
        : `<path d="M84 102 Q104 78 134 74" fill="none" stroke="#CFE9F8" stroke-width="9" stroke-linecap="round"/>`
    }
  </g>
</svg>`;
}

export function playMeadowCue(kind = 'observe') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'release'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'twilight'
          ? [440.0, 554.37, 659.25]
          : [587.33, 739.99, 880.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.34);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK70_MEADOW_BUTTERFLY = {
  id: '70-cayir-bocekleri-ve-kelebek-bahcesi-v2',
  title: 'Çayır Böcekleri & Kelebek Gözlem Bahçesi UI Seti v2',
  scenes: MEADOW_SCENES_2,
  bugs: MEADOW_BUGS_4,
  tools: MEADOW_TOOLS_4,
};
