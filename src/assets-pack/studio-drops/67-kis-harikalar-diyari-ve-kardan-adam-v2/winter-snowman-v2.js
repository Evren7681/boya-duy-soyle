/**
 * Boya · Duy · Söyle — Paket 67
 * Kış Harikalar Diyarı & Kardan Adam Giydirme Atölyesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Kuzey Işıkları Buz Pisti & Sıcacık Kış Kulübesi)
 * - 4 adet 320x320 kardan adam giydirme aksesuarı (Kırmızı Bere, Çizgili Atkı, Havuç Burun, Düğme & Dal Kollar)
 * - 4 adet 320x320 kış ikramı & keşif öğesi (Sıcak Kakao, Zencefilli Kurabiye, Kar Küresi, Buz Pateni)
 * + Canlı katmanlı giydirilebilir kardan adam üreticisi (renderDressableSnowmanSvg)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  ice: '#DFF0FA',
  iceDeep: '#73AECF',
  pine: '#4D7D5B',
  pineLight: '#81B29A',
  red: '#D96B52',
  yellow: '#F2CC6B',
  orange: '#EC9A5B',
  cocoa: '#8C5E3C',
  wood: '#B07D56',
  aurora1: '#7ED7B4',
  aurora2: '#9F86C0',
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

export const WINTER_SCENES_2 = [
  {
    id: 'scene_aurora_ice_rink',
    title: 'Kuzey Işıkları & Karlı Buz Pisti',
    subtitle: '4 aksesuarı takıp kardan adamını giydir, kar taneleriyle dans et!',
  },
  {
    id: 'scene_cozy_winter_cabin',
    title: 'Sıcacık Kış Kulübesi & Şömine Köşesi',
    subtitle: 'Sıcak kakao ve zencefilli kurabiyeleri dostlarınla paylaş!',
  },
];

export const SNOWMAN_ACCESSORIES_4 = [
  {
    id: 'acc_red_beanie',
    tr: 'Kırmızı Ponponlu Bere',
    en: 'Red Beanie',
    cheerTr: 'Yumuşacık kırmızı bere kardan adamın başını sıcacık tuttu!',
    bg: '#FCEEE9',
  },
  {
    id: 'acc_striped_scarf',
    tr: 'Çizgili Kış Atkısı',
    en: 'Striped Scarf',
    cheerTr: 'Renkli çizgili atkı rüzgârda neşeyle dalgalanıyor!',
    bg: '#EEF7F1',
  },
  {
    id: 'acc_carrot_nose',
    tr: 'Turuncu Havuç Burun',
    en: 'Carrot Nose',
    cheerTr: 'Kıtır turuncu havuç burunla kardan adam kocaman gülümsedi!',
    bg: '#FFF6E6',
  },
  {
    id: 'acc_twig_buttons',
    tr: 'Düğme & Dal Kollar',
    en: 'Buttons & Twig Arms',
    cheerTr: 'İki dal kol ve renkli düğmelerle el sallamaya hazır!',
    bg: '#EEF5FA',
  },
];

export const WINTER_TREATS_4 = [
  {
    id: 'treat_hot_cocoa',
    tr: 'Sıcak Kakao Fincanı',
    en: 'Hot Cocoa',
    factTr: 'Marşmelovlu ılık kakao soğuk kış günlerinde içimizi ısıtır!',
    bg: '#FAF0E6',
  },
  {
    id: 'treat_gingerbread_cookie',
    tr: 'Zencefilli Kurabiye',
    en: 'Gingerbread Cookie',
    factTr: 'Tarçın ve zencefil kokulu gülümseyen kurabiyeler fırından çıktı!',
    bg: '#FDF4E3',
  },
  {
    id: 'treat_snow_globe',
    tr: 'Sihirli Kar Küresi',
    en: 'Snow Globe',
    factTr: 'Salladıkça içinde bembeyaz kar taneleri usulca süzülür!',
    bg: '#EDF5FA',
  },
  {
    id: 'treat_ice_skates',
    tr: 'Mavi Buz Pateni',
    en: 'Ice Skates',
    factTr: 'Buz pistinde kuğular gibi kaymak için rengârenk bağcıklı patenler!',
    bg: '#F2EFFA',
  },
];

export function renderWinterSceneSvg(sceneId, auroraNight = true, uid = 'p67') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_cozy_winter_cabin') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcacık Kış Kulübesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_cabwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6E6CF"/>
      <stop offset="100%" stop-color="#E5C8A2"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cabwall)"/>
    <!-- Snowy Pine Window Left -->
    <rect x="96" y="102" width="330" height="250" rx="28" fill="#CBE7F7" stroke="${C.ink}" stroke-width="7"/>
    <polygon points="155,352 215,215 275,352" fill="${C.pine}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="170" cy="158" r="7" fill="#FFFDF8"/><circle cx="320" cy="186" r="6" fill="#FFFDF8"/>
    <line x1="261" y1="102" x2="261" y2="352" stroke="${C.wood}" stroke-width="12"/>
    <line x1="96" y1="227" x2="426" y2="227" stroke="${C.wood}" stroke-width="12"/>
    <!-- Warm Stone Fireplace Right -->
    <rect x="820" y="130" width="350" height="390" rx="28" fill="#D9C5B2" stroke="${C.ink}" stroke-width="6.5"/>
    <path d="M895 520 L895 320 A100 95 0 0 1 1095 320 L1095 520 Z" fill="#3A2F2A" stroke="${C.ink}" stroke-width="6"/>
    <path d="M995 365 C1038 415 1030 478 995 485 C960 478 952 415 995 365 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M995 408 C1016 436 1012 472 995 478 C978 472 974 436 995 408 Z" fill="${C.yellow}"/>
    <!-- Cozy Wooden Table Floor -->
    <rect x="0" y="510" width="1280" height="210" fill="#C9986E" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="590" cy="618" rx="240" ry="58" fill="${C.red}" opacity="0.22" stroke="${C.ink}" stroke-width="4" stroke-dasharray="12 10"/>
  </g>
</svg>`;
  }

  const skyTop = auroraNight ? '#1E2A4A' : '#CFEAF8';
  const skyBot = auroraNight ? '#364974' : '#F4FAFD';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kuzey Işıkları ve Karlı Buz Pisti">
  <defs>
    ${f}
    <linearGradient id="${uid}_wsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wsky)"/>
    ${
      auroraNight
        ? `<!-- Soft Pastel Aurora Ribbons -->
           <path d="M-20 205 Q280 95 620 175 T1300 130" fill="none" stroke="${C.aurora1}" stroke-width="58" opacity="0.32" stroke-linecap="round"/>
           <path d="M40 260 Q410 155 760 225 T1290 190" fill="none" stroke="${C.aurora2}" stroke-width="42" opacity="0.28" stroke-linecap="round"/>
           <circle cx="190" cy="108" r="5" fill="#FFFDF8"/><circle cx="980" cy="96" r="6" fill="#FFF4C2"/>`
        : `<circle cx="1070" cy="126" r="58" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`
    }
    <!-- Snowy Pine Trees -->
    <polygon points="88,480 172,240 256,480" fill="${C.pine}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="136,342 172,240 208,342" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1010,485 1105,230 1200,485" fill="${C.pine}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="1066,338 1105,230 1144,338" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <!-- Rolling Snow Hills & Frozen Pond Rink -->
    <path d="M0 465 Q340 400 640 455 T1280 445 L1280 720 L0 720 Z" fill="#F2F8FC" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="600" rx="420" ry="86" fill="${C.ice}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Gentle Snowflakes -->
    <circle cx="340" cy="210" r="8" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="520" cy="145" r="7" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="835" cy="188" r="9" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="940" cy="285" r="7" fill="#FFFDF8" opacity="0.85"/>
  </g>
</svg>`;
}

export function renderDressableSnowmanSvg(activeIds = [], uid = 'sm67') {
  const f = paperFilter(`${uid}_snowman`);
  const hasBeanie = activeIds.includes('acc_red_beanie');
  const hasScarf = activeIds.includes('acc_striped_scarf');
  const hasCarrot = activeIds.includes('acc_carrot_nose');
  const hasTwig = activeIds.includes('acc_twig_buttons');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Giydirilebilir Kardan Adam">
  <defs>${f}</defs>
  <g filter="url(#${uid}_snowman_paper)">
    <!-- Soft Ground Shadow -->
    <ellipse cx="160" cy="286" rx="76" ry="16" fill="#B8D4E6" opacity="0.65"/>
    <!-- Twig Arms (behind body edge) -->
    ${
      hasTwig
        ? `<path d="M102 182 L44 148 M68 162 L56 132 M218 182 L276 148 M252 162 L264 132" fill="none" stroke="${C.cocoa}" stroke-width="9" stroke-linecap="round"/>`
        : ''
    }
    <!-- Snowman 3-Tier Cozy Body -->
    <circle cx="160" cy="230" r="60" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="160" cy="166" r="46" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="160" cy="108" r="36" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <!-- Friendly Eyes & Smile -->
    <circle cx="146" cy="100" r="5" fill="${C.ink}"/>
    <circle cx="174" cy="100" r="5" fill="${C.ink}"/>
    <path d="M146 119 Q160 130 174 119" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Buttons -->
    ${
      hasTwig
        ? `<circle cx="160" cy="164" r="7" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
           <circle cx="160" cy="192" r="7" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="3"/>
           <circle cx="160" cy="224" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`
        : ''
    }
    <!-- Carrot Nose -->
    ${
      hasCarrot
        ? `<polygon points="158,106 198,113 158,119" fill="${C.orange}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`
        : ''
    }
    <!-- Striped Winter Scarf -->
    ${
      hasScarf
        ? `<rect x="122" y="133" width="76" height="20" rx="10" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="5"/>
           <path d="M174 148 L194 196 L172 200 L158 150 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
           <line x1="142" y1="134" x2="142" y2="152" stroke="${C.yellow}" stroke-width="6"/>
           <line x1="164" y1="134" x2="164" y2="152" stroke="${C.yellow}" stroke-width="6"/>`
        : ''
    }
    <!-- Red Pom-Pom Beanie -->
    ${
      hasBeanie
        ? `<path d="M124 90 C124 50 196 50 196 90 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
           <rect x="120" y="82" width="80" height="16" rx="8" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
           <circle cx="160" cy="48" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`
        : ''
    }
  </g>
</svg>`;
}

export function renderSnowmanAccessorySvg(accId, uid = 'p67a') {
  const item = SNOWMAN_ACCESSORIES_4.find((a) => a.id === accId) || SNOWMAN_ACCESSORIES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'acc_red_beanie') {
    art = `
      <path d="M84 206 C84 108 236 108 236 206 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
      <rect x="74" y="190" width="172" height="34" rx="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="96" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'acc_striped_scarf') {
    art = `
      <rect x="64" y="106" width="192" height="48" rx="20" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="110" y="108" width="22" height="44" fill="${C.yellow}"/>
      <rect x="166" y="108" width="22" height="44" fill="${C.red}"/>
      <path d="M180 150 L216 244 L170 250 L144 152 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`;
  } else if (item.id === 'acc_carrot_nose') {
    art = `
      <polygon points="80,126 250,162 80,198" fill="${C.orange}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M80 150 Q56 124 64 106 M80 162 Q48 162 52 146 M80 176 Q54 198 66 212" fill="none" stroke="${C.pine}" stroke-width="7" stroke-linecap="round"/>`;
  } else {
    art = `
      <path d="M72 226 L142 130 M114 166 L82 132 M248 226 L178 130 M206 166 L238 132" fill="none" stroke="${C.cocoa}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="160" cy="112" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="22" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="232" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderWinterTreatSvg(treatId, uid = 'p67t') {
  const item = WINTER_TREATS_4.find((t) => t.id === treatId) || WINTER_TREATS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'treat_hot_cocoa') {
    art = `
      <path d="M126 96 Q116 74 130 58 M168 92 Q158 70 172 54" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
      <path d="M216 142 C258 142 258 214 216 214" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
      <rect x="84" y="120" width="136" height="128" rx="28" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="152" cy="126" rx="58" ry="16" fill="${C.cocoa}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="118" y="108" width="24" height="18" rx="6" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <rect x="154" y="112" width="24" height="18" rx="6" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'treat_gingerbread_cookie') {
    art = `
      <circle cx="160" cy="108" r="38" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M90 162 L230 162 M160 146 L160 220 M160 212 L116 262 M160 212 L204 262" fill="none" stroke="${C.wood}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="160" cy="108" r="38" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="148" cy="102" r="5" fill="#FFFDF8"/><circle cx="172" cy="102" r="5" fill="#FFFDF8"/>
      <path d="M148 118 Q160 128 172 118" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="160" cy="176" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="160" cy="204" r="8" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="3"/>`;
  } else if (item.id === 'treat_snow_globe') {
    art = `
      <circle cx="160" cy="146" r="82" fill="#DCEFF9" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="124,200 160,118 196,200" fill="${C.pine}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="122" cy="120" r="6" fill="#FFFDF8"/><circle cx="196" cy="112" r="7" fill="#FFFDF8"/><circle cx="190" cy="160" r="5" fill="#FFFDF8"/>
      <rect x="92" y="216" width="136" height="42" rx="14" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>`;
  } else {
    art = `
      <path d="M104 82 L164 82 L164 166 L228 182 C244 188 244 220 220 220 L104 220 Z" fill="${C.iceDeep}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="88" y1="246" x2="246" y2="246" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <line x1="126" y1="220" x2="126" y2="246" stroke="${C.ink}" stroke-width="7"/>
      <line x1="208" y1="220" x2="208" y2="246" stroke="${C.ink}" stroke-width="7"/>
      <circle cx="134" cy="126" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playWinterCue(kind = 'dress') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'bell'
        ? [783.99, 987.77, 1174.66, 1567.98]
        : kind === 'cocoa'
          ? [523.25, 659.25, 783.99]
          : [659.25, 880.0];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.13, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK67_WINTER_SNOWMAN = {
  id: '67-kis-harikalar-diyari-ve-kardan-adam-v2',
  title: 'Kış Harikalar Diyarı & Kardan Adam Giydirme Atölyesi UI Seti v2',
  scenes: WINTER_SCENES_2,
  accessories: SNOWMAN_ACCESSORIES_4,
  treats: WINTER_TREATS_4,
};
