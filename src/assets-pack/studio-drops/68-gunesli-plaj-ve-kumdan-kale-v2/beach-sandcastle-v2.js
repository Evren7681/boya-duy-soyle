/**
 * Boya · Duy · Söyle — Paket 68
 * Güneşli Plaj & Kumdan Kale Atölyesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Kum Koyu & Gün Batımı Fener Plajı)
 * - 4 adet 320x320 aşamalı kumdan kale inşa kartı (Kova Temel → İkiz Kuleler → Kemerli Kapı → Bayraklı Büyük Kale)
 * - 4 adet 320x320 plaj dostu & deniz kabuğu koleksiyonu (Yengeç, Denizyıldızı, Sedef Kabuk, Plaj Şemsiyesi)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#F0D3A0',
  sandDark: '#DFB676',
  sea: '#73B8D4',
  seaDeep: '#4C89AD',
  red: '#D96B52',
  orange: '#EC9A5B',
  yellow: '#F2CC6B',
  pink: '#E5989B',
  green: '#81B29A',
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

export const BEACH_SCENES_2 = [
  {
    id: 'scene_sunny_sand_cove',
    title: 'Güneşli Altın Kum Koyu',
    subtitle: '4 adımda kendi kumdan kaleni inşa et, bayrağını dik!',
  },
  {
    id: 'scene_sunset_lighthouse_beach',
    title: 'Gün Batımı Fener Plajı',
    subtitle: 'Kıyıdaki gülümseyen plaj dostlarını ve deniz kabuklarını topla!',
  },
];

export const SANDCASTLE_STAGES_4 = [
  {
    id: 'castle_0_bucket_base',
    stageIndex: 0,
    tr: 'Kum Kovası Temeli',
    en: 'Sand Bucket Base',
    actionLabel: 'Kovayla Temel Kur',
    factTr: 'Islak kum kovaya doldurulur ve ters çevrilerek sağlam kale temeli kurulur!',
    bg: '#FBF3E2',
  },
  {
    id: 'castle_1_twin_towers',
    stageIndex: 1,
    tr: 'İkiz Kum Kuleleri',
    en: 'Twin Sand Towers',
    actionLabel: 'İkiz Kuleleri Ekle',
    factTr: 'Sağa ve sola iki uzun kule ekleyince kalemiz ufuktan görünmeye başladı!',
    bg: '#FDF5E6',
  },
  {
    id: 'castle_2_arch_bridge',
    stageIndex: 2,
    tr: 'Kemerli Kapı & Köprü',
    en: 'Arch Gate & Bridge',
    actionLabel: 'Kapı & Köprü Yap',
    factTr: 'Minik deniz kabuklarıyla süslenmiş kemerli kapıdan yengeçler bile geçebilir!',
    bg: '#FAF0DC',
  },
  {
    id: 'castle_3_grand_flagged',
    stageIndex: 3,
    tr: 'Bayraklı Büyük Kale',
    en: 'Grand Flagged Castle',
    actionLabel: 'Kırmızı Bayrak Dik! ★',
    factTr: 'Tebrikler! Tepesinde rüzgârda dalgalanan bayrağıyla muhteşem kumdan kale hazır!',
    bg: '#FFF8E3',
  },
];

export const BEACH_FRIENDS_4 = [
  {
    id: 'beach_smiling_crab',
    tr: 'Gülümseyen Yengeç',
    en: 'Friendly Crab',
    factTr: 'Kumsalda yan yan yürür ve neşeli kıskaçlarıyla sana el sallar!',
    bg: '#FCEEE9',
  },
  {
    id: 'beach_orange_starfish',
    tr: 'Turuncu Denizyıldızı',
    en: 'Orange Starfish',
    factTr: 'Beş sevimli koluyla deniz dibindeki yıldızlar gibi parlar!',
    bg: '#FFF6E5',
  },
  {
    id: 'beach_pearl_shell',
    tr: 'Sedef Deniz Kabuğu',
    en: 'Sea Shell',
    factTr: 'Kulağına yaklaştırırsan serin deniz dalgalarının fısıltısını duyarsın!',
    bg: '#F7EEF5',
  },
  {
    id: 'beach_striped_umbrella',
    tr: 'Renkli Plaj Şemsiyesi',
    en: 'Beach Umbrella',
    factTr: 'Sıcak güneşin altında serin ve güvenli bir oyun gölgesi oluşturur!',
    bg: '#EEF6FA',
  },
];

export function renderBeachSceneSvg(sceneId, uid = 'p68') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_sunset_lighthouse_beach') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Gün Batımı Fener Plajı">
  <defs>
    ${f}
    <linearGradient id="${uid}_sunsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6C29F"/>
      <stop offset="55%" stop-color="#FCE3B9"/>
      <stop offset="100%" stop-color="#FAF2DC"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sunsky)"/>
    <circle cx="640" cy="340" r="88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Calm Sea Horizon -->
    <rect x="0" y="360" width="1280" height="145" fill="${C.sea}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M120 420 Q175 402 230 420 M560 440 Q625 422 690 440 M940 415 Q1000 398 1060 415" fill="none" stroke="#FFFDF8" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Striped Lighthouse Left -->
    <polygon points="150,485 182,210 242,210 274,485" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="166,350 258,350 264,408 160,408" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="175,260 249,260 253,308 171,308" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="174" y="168" width="76" height="44" rx="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <polygon points="166,170 212,126 258,170" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Golden Sand Beach -->
    <path d="M0 485 Q380 450 760 492 T1280 475 L1280 720 L0 720 Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Altın Kum Koyu">
  <defs>
    ${f}
    <linearGradient id="${uid}_bsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE9F9"/>
      <stop offset="100%" stop-color="#FBF6E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bsky)"/>
    <circle cx="1075" cy="128" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Sailboat on Gentle Sea -->
    <rect x="0" y="340" width="1280" height="145" fill="${C.sea}" stroke="${C.ink}" stroke-width="5.5"/>
    <polygon points="240,340 240,215 322,315" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M202 340 L328 340 L306 376 L224 376 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Warm Sandy Shore -->
    <path d="M0 470 Q340 428 660 475 T1280 455 L1280 720 L0 720 Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 475 Q340 438 660 485 T1280 465" fill="none" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round" opacity="0.78"/>
  </g>
</svg>`;
}

export function renderSandcastleStageSvg(stageId, uid = 'p68c') {
  const st = SANDCASTLE_STAGES_4.find((s) => s.id === stageId) || SANDCASTLE_STAGES_4[0];
  const f = paperFilter(`${uid}_${st.id}`);
  let art = '';

  if (st.stageIndex === 0) {
    art = `
      <ellipse cx="160" cy="256" rx="92" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <polygon points="96,252 114,174 206,174 224,252" fill="${C.sand}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <rect x="114" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="149" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="184" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>`;
  } else if (st.stageIndex === 1) {
    art = `
      <ellipse cx="160" cy="258" rx="108" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <rect x="104" y="176" width="112" height="78" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="64" y="118" width="52" height="136" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="204" y="118" width="52" height="136" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="58,122 90,78 122,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="198,122 230,78 262,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>`;
  } else if (st.stageIndex === 2) {
    art = `
      <ellipse cx="160" cy="258" rx="112" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <rect x="104" y="152" width="112" height="102" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="64" y="116" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="204" y="116" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="58,120 90,76 122,120" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="198,120 230,76 262,120" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Arched Castle Gate & Shell Accent -->
      <path d="M132 254 L132 206 A28 28 0 0 1 188 206 L188 254 Z" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="11" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>`;
  } else {
    art = `
      <ellipse cx="160" cy="260" rx="116" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <!-- Tall Central Spire -->
      <rect x="132" y="96" width="56" height="84" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="160" y1="96" x2="160" y2="44" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="160,46 206,60 160,74" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="104" y="152" width="112" height="104" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="62" y="118" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="206" y="118" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="56,122 88,78 120,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="200,122 232,78 264,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M132 256 L132 208 A28 28 0 0 1 188 208 L188 256 Z" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${st.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${st.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${st.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderBeachFriendSvg(friendId, uid = 'p68f') {
  const item = BEACH_FRIENDS_4.find((b) => b.id === friendId) || BEACH_FRIENDS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'beach_smiling_crab') {
    art = `
      <path d="M98 158 Q74 114 96 92 M222 158 Q246 114 224 92" fill="none" stroke="${C.red}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="96" cy="92" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="224" cy="92" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="184" rx="74" ry="52" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="136" cy="172" r="7" fill="${C.ink}"/>
      <circle cx="184" cy="172" r="7" fill="${C.ink}"/>
      <path d="M142 198 Q160 212 178 198" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (item.id === 'beach_orange_starfish') {
    art = `
      <polygon points="160,62 188,128 258,136 204,182 220,252 160,214 100,252 116,182 62,136 132,128" fill="${C.orange}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="144" cy="154" r="6" fill="${C.ink}"/>
      <circle cx="176" cy="154" r="6" fill="${C.ink}"/>
      <path d="M146 174 Q160 186 174 174" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (item.id === 'beach_pearl_shell') {
    art = `
      <path d="M74 204 C68 118 112 78 160 78 C208 78 252 118 246 204 L204 236 L116 236 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="84" x2="160" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <line x1="120" y1="96" x2="142" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <line x1="200" y1="96" x2="178" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <circle cx="160" cy="194" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>`;
  } else {
    art = `
      <line x1="160" y1="124" x2="160" y2="256" stroke="#B07D56" stroke-width="11" stroke-linecap="round"/>
      <path d="M62 164 C62 84 258 84 258 164 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M116 164 C118 96 140 86 160 86 C180 86 202 96 204 164 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playBeachCastleCue(kind = 'build') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'wave'
        ? [392.0, 493.88, 587.33, 783.99]
        : kind === 'shell'
          ? [587.33, 783.99, 987.77]
          : [440.0, 523.25, 659.25];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.085 + 0.02);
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

export const PACK68_BEACH_CASTLE = {
  id: '68-gunesli-plaj-ve-kumdan-kale-v2',
  title: 'Güneşli Plaj & Kumdan Kale Atölyesi UI Seti v2',
  scenes: BEACH_SCENES_2,
  castleStages: SANDCASTLE_STAGES_4,
  beachFriends: BEACH_FRIENDS_4,
};
